const AI_MODEL = "@cf/openai/gpt-oss-120b";
const DEFAULT_ELEVENLABS_VOICE_ID = "onwK4e9ZLuTAKqWW03F9"; // Daniel — British Male (Steady Broadcaster)
const DEFAULT_ELEVENLABS_MODEL_ID = "eleven_flash_v2_5";    // ~100ms latency, 50% credit cost
const TTS_FALLBACK_VOICES = [
  { model: "@cf/deepgram/aura-2-en", speaker: "draco" },  // UK Male (warm baritone)
  { model: "@cf/deepgram/aura-1", speaker: "helios" }     // UK Male fallback
];

async function synthesizeElevenLabsStream(env, text) {
  const voiceId = (env.ELEVENLABS_VOICE_ID || DEFAULT_ELEVENLABS_VOICE_ID).trim();
  const modelId = (env.ELEVENLABS_MODEL_ID || DEFAULT_ELEVENLABS_MODEL_ID).trim();
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}/stream?output_format=mp3_44100_128`,
    {
      method: "POST",
      headers: {
        "xi-api-key": env.ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        text,
        model_id: modelId,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75
        }
      })
    }
  );
  if (!res.ok || !res.body) {
    const errText = await res.text().catch(() => "");
    throw new Error(`ElevenLabs HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }
  return { body: res.body, provider: "elevenlabs", speaker: voiceId };
}

async function synthesizeUKMaleStream(env, text) {
  let lastError = "TTS failed";

  if (env.ELEVENLABS_API_KEY) {
    try {
      return await synthesizeElevenLabsStream(env, text);
    } catch (err) {
      lastError = err?.message || String(err);
    }
  }

  if (env.AI) {
    for (const { model, speaker } of TTS_FALLBACK_VOICES) {
      try {
        const resp = await env.AI.run(
          model,
          { text, speaker, encoding: "mp3", bit_rate: 48000 },
          { returnRawResponse: true }
        );
        if (resp && resp.ok && resp.body) {
          const ct = (resp.headers.get("content-type") || "").toLowerCase();
          if (!ct.includes("application/json")) {
            return { body: resp.body, provider: "workers-ai", speaker };
          }
          lastError = await resp.text().catch(() => "Unexpected JSON from TTS");
        } else {
          const errBody = resp ? await resp.text().catch(() => "") : "No response";
          lastError = `HTTP ${resp?.status || 500}: ${errBody.slice(0, 140)}`;
        }
      } catch (err) {
        lastError = err?.message || String(err);
      }
    }
  }

  throw new Error(lastError);
}

function safeParseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    // Escape unescaped control characters inside JSON string literals
    let out = "";
    let inStr = false;
    let escaped = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (escaped) {
        out += ch;
        escaped = false;
        continue;
      }
      if (ch === "\\" && inStr) {
        out += ch;
        escaped = true;
        continue;
      }
      if (ch === '"') {
        inStr = !inStr;
        out += ch;
        continue;
      }
      if (inStr) {
        if (ch === "\n") { out += "\\n"; continue; }
        if (ch === "\r") { out += "\\r"; continue; }
        if (ch === "\t") { out += "\\t"; continue; }
        if (ch.charCodeAt(0) < 32) { continue; }
      }
      out += ch;
    }
    return JSON.parse(out);
  }
}

async function callAI(ai, prompt, jsonSchema) {
  if (!ai) {
    throw new Error("Thiếu binding AI trong wrangler.jsonc");
  }

  const res = await ai.run(AI_MODEL, {
    messages: [
      {
        role: "system",
        content: "Bạn là giáo viên tiếng Anh chuyên chấm bài dịch Việt -> Anh cho người Việt. Luôn trả về đúng JSON theo schema."
      },
      { role: "user", content: prompt }
    ],
    response_format: jsonSchema
      ? { type: "json_schema", json_schema: jsonSchema }
      : { type: "json_object" },
    max_tokens: 4096,
    temperature: 0.3
  });

  const raw = res?.response ?? res?.choices?.[0]?.message?.content;
  if (!raw) {
    throw new Error("Workers AI không trả về nội dung hợp lệ: " + JSON.stringify(res).slice(0, 150));
  }
  if (typeof raw === "object") return raw;

  const cleaned = String(raw)
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("Không phân tích được JSON từ AI: " + cleaned.slice(0, 150));
  }
  return safeParseJson(cleaned.slice(start, end + 1));
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}

async function computePinToken(pin) {
  const data = new TextEncoder().encode(`translation-app-pin:${pin}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get("cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return "";
}

async function isAuthorized(request, env) {
  const pin = (env.APP_PIN || "").trim();
  if (!pin) return true;
  const headerPin = (request.headers.get("x-app-pin") || "").trim();
  if (headerPin && headerPin === pin) return true;
  const cookieToken = getCookie(request, "app_auth");
  if (!cookieToken) return false;
  const expected = await computePinToken(pin);
  return cookieToken === expected;
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    try {
      // GET /api/auth/status
      if (request.method === "GET" && pathname === "/api/auth/status") {
        const required = Boolean((env.APP_PIN || "").trim());
        const authorized = await isAuthorized(request, env);
        return json({ required, authorized });
      }

      // POST /api/auth/verify
      if (request.method === "POST" && pathname === "/api/auth/verify") {
        const expectedPin = (env.APP_PIN || "").trim();
        if (!expectedPin) {
          return json({ ok: true });
        }
        const body = await request.json().catch(() => ({}));
        const submittedPin = typeof body.pin === "string" ? body.pin.trim() : "";
        if (!submittedPin || submittedPin !== expectedPin) {
          return json({ ok: false, error: "Mã PIN không đúng!" }, 401);
        }
        const token = await computePinToken(expectedPin);
        const secureAttr = url.protocol === "https:" ? "; Secure" : "";
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Set-Cookie": `app_auth=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=2592000${secureAttr}`
          }
        });
      }

      // Protect all other /api/* endpoints when APP_PIN secret is configured
      if (pathname.startsWith("/api/")) {
        const ok = await isAuthorized(request, env);
        if (!ok) {
          return json({ ok: false, error: "Vui lòng nhập mã PIN để tiếp tục.", authRequired: true }, 401);
        }
      }

      // GET /api/items?page=1&limit=10&sort=num&dir=desc&q=&status=all
      if (request.method === "GET" && pathname === "/api/items") {
        const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
        const limit = Math.min(50, Math.max(5, Number(url.searchParams.get("limit")) || 10));
        const offset = (page - 1) * limit;

        const allowedSort = { num: "num", vi: "vi", en: "en", feedback: "feedback" };
        const sortCol = allowedSort[url.searchParams.get("sort")] || "num";
        const dir = url.searchParams.get("dir") === "asc" ? "ASC" : "DESC";

        const q = (url.searchParams.get("q") || "").trim();
        const status = url.searchParams.get("status") || "all";

        const whereParts = [];
        const filterParams = [];

        if (status === "ungraded") {
          whereParts.push("TRIM(feedback) = ''");
        } else if (status === "graded") {
          whereParts.push("TRIM(feedback) != ''");
        }

        if (q) {
          const like = `%${q}%`;
          if (/^\d+$/.test(q)) {
            whereParts.push("(num = ? OR vi LIKE ? OR en LIKE ? OR feedback LIKE ?)");
            filterParams.push(Number(q), like, like, like);
          } else {
            whereParts.push("(vi LIKE ? OR en LIKE ? OR feedback LIKE ?)");
            filterParams.push(like, like, like);
          }
        }

        const whereSql = whereParts.length ? `WHERE ${whereParts.join(" AND ")}` : "";

        const [itemsRes, statsRes] = await env.DB.batch([
          env.DB.prepare(
            `SELECT num, vi, en, feedback FROM items ${whereSql} ORDER BY ${sortCol} ${dir} LIMIT ? OFFSET ?`
          ).bind(...filterParams, limit, offset),
          env.DB.prepare(
            `SELECT COUNT(*) AS total, SUM(CASE WHEN TRIM(en) = '' OR TRIM(feedback) = '' THEN 1 ELSE 0 END) AS unfinished FROM items ${whereSql}`
          ).bind(...filterParams)
        ]);

        const total = statsRes.results?.[0]?.total || 0;
        const unfinished = statsRes.results?.[0]?.unfinished || 0;
        return json({
          items: itemsRes.results || [],
          page,
          limit,
          total,
          totalPages: Math.max(1, Math.ceil(total / limit)),
          unfinished
        });
      }

      // PUT /api/items/:num
      const itemMatch = pathname.match(/^\/api\/items\/(\d+)$/);
      if (request.method === "PUT" && itemMatch) {
        const num = Number(itemMatch[1]);
        const body = await request.json();
        const en = typeof body.en === "string" ? body.en : "";

        // Only allow editing if feedback is empty (locked once graded)
        const res = await env.DB.prepare(
          "UPDATE items SET en = ?, updated_at = CURRENT_TIMESTAMP WHERE num = ? AND TRIM(feedback) = ''"
        ).bind(en, num).run();

        return json({ ok: true, changes: res.meta?.changes ?? 0 });
      }

      // GET /api/notes
      if (request.method === "GET" && pathname === "/api/notes") {
        const row = await env.DB.prepare("SELECT content FROM notes WHERE id = 1").first();
        return json({ content: row?.content || "" });
      }

      // POST /api/grade — Grade only translated & ungraded items
      if (request.method === "POST" && pathname === "/api/grade") {
        const { results: ungraded } = await env.DB.prepare(
          "SELECT num, vi, en FROM items WHERE TRIM(en) != '' AND TRIM(feedback) = '' ORDER BY num ASC"
        ).all();

        if (!ungraded.length) {
          return json({ ok: true, graded: 0, message: "Không có câu nào chưa chấm." });
        }

        const noteRow = await env.DB.prepare("SELECT content FROM notes WHERE id = 1").first();
        const currentNotes = noteRow?.content || "";

        const prompt = `Bạn là giáo viên tiếng Anh thân thiện, chấm bài dịch Việt -> Anh cho học viên Việt Nam.
Phong cách chấm: ngắn gọn, đi thẳng vào lỗi quan trọng, tự nhiên như người thật, KHÔNG dài dòng.

Ví dụ mẫu phong cách chấm chuẩn:
- Câu 13 (VI: "Nghe nhạc nhẹ vào buổi tối là một cách hiệu quả để giải tỏa căng thẳng sau một ngày dài." | EN: "listening chill music at night is a good way to relieve stress after a long day")
  feedback: "- Dùng \`relieve stress\` và chia \`is\` sau chủ ngữ \`V-ing\` rất chuẩn!<br>- Thiếu giới từ \`to\` sau \`listen\` → **\`Listening to\`** \`soft/relaxing music\`.<br>- \\"Vào buổi tối\\" là \`in the evening\`; \\"hiệu quả\\" là \`an effective way\`.<br>- **Sửa:** *Listening to soft music in the evening is an effective way to relieve stress after a long day.*"

Ghi chú học tập hiện tại của học viên:
---
${currentNotes}
---

Hãy chấm CHỈ các câu sau đây (GIỮ NGUYÊN số "num" gốc, KHÔNG đánh số lại):
${JSON.stringify(ungraded, null, 2)}

Quy tắc định dạng:
- Trong "feedback": dùng <br> để xuống dòng (tối đa 3–4 gạch đầu dòng):
  1) Nếu có điểm làm tốt, khen cụ thể (ví dụ: "- Rất tốt khi bạn dùng đúng..." hoặc "- Dùng ... rất chuẩn!", tuyệt đối KHÔNG viết cụt lủn "- Rất tốt...").
  2) Chỉ ra các lỗi thật sự có trong bản dịch của học viên bằng \`code\` (không bịa lỗi).
  3) Dòng cuối cùng là "- **Sửa:** *câu sửa tự nhiên*".
- Trong "updated_notes": dùng ký tự xuống dòng \\n chuẩn Markdown (KHÔNG dùng <br>), giữ nguyên cấu trúc 5 mục chi tiết để lần sau ra bài chính xác:
  ## 1. Trình độ hiện tại & Tổng quan
  ## 2. Kỹ năng đã thành thạo (Đã vững)
  ## 3. Điểm yếu cần khắc phục (Ưu tiên luyện — ghi kèm ví dụ lỗi cụ thể)
  ## 4. Cụm từ & Collocation đáng nhớ đã học
  ## 5. Lộ trình cho 5 câu tiếp theo.`;

        const gradeSchema = {
          type: "object",
          properties: {
            results: {
              type: "array",
              minItems: ungraded.length,
              items: {
                type: "object",
                properties: {
                  num: { type: "integer" },
                  feedback: { type: "string" }
                },
                required: ["num", "feedback"]
              }
            },
            updated_notes: { type: "string" }
          },
          required: ["results", "updated_notes"]
        };

        const aiResult = await callAI(env.AI, prompt, gradeSchema);

        const validNums = new Set(ungraded.map(u => u.num));
        const rawResults = Array.isArray(aiResult.results) ? aiResult.results : [];
        const stmts = [];
        let matchedCount = 0;

        rawResults.forEach((r, idx) => {
          let num = Number(r?.num ?? r?.id);
          if (!validNums.has(num) && idx < ungraded.length) {
            num = ungraded[idx].num;
          }
          let fb = "";
          if (typeof r?.feedback === "string") {
            fb = r.feedback.trim();
          } else if (Array.isArray(r?.feedback)) {
            fb = r.feedback.map(s => String(s).trim()).filter(Boolean).join("<br>");
          }
          if (validNums.has(num) && fb) {
            validNums.delete(num);
            matchedCount++;
            stmts.push(
              env.DB.prepare(
                "UPDATE items SET feedback = ?, updated_at = CURRENT_TIMESTAMP WHERE num = ? AND TRIM(feedback) = ''"
              ).bind(fb, num)
            );
          }
        });

        if (matchedCount === 0) {
          return json({
            ok: false,
            error: "AI trả về định dạng chưa khớp: " + JSON.stringify(aiResult).slice(0, 140)
          }, 500);
        }

        if (typeof aiResult.updated_notes === "string" && aiResult.updated_notes.trim()) {
          stmts.push(
            env.DB.prepare(
              "INSERT INTO notes (id, content, updated_at) VALUES (1, ?, CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET content = excluded.content, updated_at = CURRENT_TIMESTAMP"
            ).bind(aiResult.updated_notes)
          );
        }

        if (stmts.length) {
          await env.DB.batch(stmts);
        }

        return json({ ok: true, graded: matchedCount });
      }

      // POST /api/generate — Generate 5 new tailored sentences
      if (request.method === "POST" && pathname === "/api/generate") {
        const unfinished = await env.DB.prepare(
          "SELECT COUNT(*) AS cnt FROM items WHERE TRIM(en) = '' OR TRIM(feedback) = ''"
        ).first();

        if ((unfinished?.cnt || 0) > 0) {
          return json({
            ok: false,
            error: `Bạn còn ${unfinished.cnt} câu chưa hoàn thành hoặc chưa chấm. Hãy làm và chấm xong hết rồi mới thêm câu mới nhé!`
          }, 400);
        }

        const noteRow = await env.DB.prepare("SELECT content FROM notes WHERE id = 1").first();
        const currentNotes = noteRow?.content || "";
        const { results: recent } = await env.DB.prepare(
          "SELECT num, vi FROM items ORDER BY num DESC LIMIT 15"
        ).all();
        const maxNum = recent.length ? recent[0].num : 0;

        const prompt = `Bạn là giáo viên tiếng Anh ra bài tập dịch Việt -> Anh.
Dựa vào ghi chú điểm yếu/điểm mạnh của học viên:
---
${currentNotes}
---

Các câu gần đây (tránh trùng lặp):
${recent.map(r => `${r.num}. ${r.vi}`).join("\n")}

Hãy tạo đúng 5 câu tiếng Việt mới (trình độ A2+ đến B1, ngắn gọn, thực tế, tập trung vào các điểm yếu cần khắc phục trong ghi chú).
Trả về JSON đúng cấu trúc:
{
  "sentences": ["câu 1", "câu 2", "câu 3", "câu 4", "câu 5"]
}`;

        const genSchema = {
          type: "object",
          properties: {
            sentences: {
              type: "array",
              minItems: 5,
              items: { type: "string" }
            }
          },
          required: ["sentences"]
        };

        const aiResult = await callAI(env.AI, prompt, genSchema);
        const sentences = (Array.isArray(aiResult.sentences) ? aiResult.sentences.slice(0, 5) : [])
          .map(s => {
            const clean = String(s).replace(/^[\s,.;:\-•]+/, "").trim();
            return clean ? clean.charAt(0).toUpperCase() + clean.slice(1) : "";
          })
          .filter(Boolean);

        const stmts = sentences.map((vi, idx) =>
          env.DB.prepare("INSERT INTO items (num, vi, en, feedback) VALUES (?, ?, '', '')")
            .bind(maxNum + idx + 1, vi)
        );

        if (stmts.length) {
          await env.DB.batch(stmts);
        }

        return json({ ok: true, added: stmts.length });
      }

      // GET or POST /api/tts — Streaming UK male TTS (ElevenLabs Daniel -> Deepgram Aura-2 Draco)
      if ((request.method === "GET" || request.method === "POST") && pathname === "/api/tts") {
        let text = "";
        if (request.method === "GET") {
          text = (url.searchParams.get("text") || "").trim();
        } else {
          const body = await request.json().catch(() => ({}));
          text = typeof body.text === "string" ? body.text.trim() : "";
        }

        if (!text) {
          return json({ ok: false, error: "Thiếu nội dung cần đọc." }, 400);
        }
        if (text.length > 2000) {
          return json({ ok: false, error: "Đoạn văn quá 2000 ký tự." }, 400);
        }

        const providerTag = env.ELEVENLABS_API_KEY
          ? `el-${env.ELEVENLABS_VOICE_ID || DEFAULT_ELEVENLABS_VOICE_ID}-${env.ELEVENLABS_MODEL_ID || DEFAULT_ELEVENLABS_MODEL_ID}`
          : "cf-draco";
        const cache = typeof caches !== "undefined" ? caches.default : null;
        const cacheKey = new Request(
          `${url.origin}/api/tts?p=${encodeURIComponent(providerTag)}&text=${encodeURIComponent(text)}`,
          { method: "GET" }
        );

        if (cache) {
          const cached = await cache.match(cacheKey);
          if (cached) return cached;
        }

        const { body, provider, speaker } = await synthesizeUKMaleStream(env, text);
        const cacheControl = provider === "elevenlabs"
          ? "public, max-age=2592000, immutable"
          : "public, max-age=300";
        const audioRes = new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "audio/mpeg",
            "X-TTS-Provider": provider,
            "X-TTS-Speaker": speaker,
            "Cache-Control": cacheControl
          }
        });

        if (cache && ctx && typeof ctx.waitUntil === "function") {
          ctx.waitUntil(cache.put(cacheKey, audioRes.clone()));
        }

        return audioRes;
      }

      // Serve static assets (public/index.html) with no-cache so updates show immediately
      const assetRes = await env.ASSETS.fetch(request);
      const headers = new Headers(assetRes.headers);
      if ((headers.get("content-type") || "").includes("text/html")) {
        headers.set("cache-control", "no-cache, no-store, must-revalidate");
      }
      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers
      });
    } catch (err) {
      return json({ ok: false, error: err.message || "Internal Server Error" }, 500);
    }
  }
};
