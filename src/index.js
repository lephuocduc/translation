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

const DEFAULT_ALLOWED_EMAILS = [
  "leducst1@gmail.com",
  "suongtranst1@gmail.com"
];
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getAllowedEmails(env) {
  const raw = (env.ALLOWED_EMAILS || "").trim();
  const list = raw ? raw.split(",") : DEFAULT_ALLOWED_EMAILS;
  return new Set(list.map(e => e.trim().toLowerCase()).filter(Boolean));
}

function getCookie(request, name) {
  const cookieHeader = request.headers.get("cookie") || "";
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    if (key === name) {
      const rawVal = part.slice(idx + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return "";
}

function toBase64Url(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function getSessionSecret(env) {
  return (env.SESSION_SECRET || env.GOOGLE_CLIENT_SECRET || "").trim();
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`translation-app-session:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signSession(payload, secret) {
  const body = toBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body));
  return `${body}.${toBase64Url(new Uint8Array(sig))}`;
}

async function verifySession(token, secret) {
  if (!token || !secret) return null;
  const dot = token.indexOf(".");
  if (dot === -1) return null;
  const body = token.slice(0, dot);
  const sigStr = token.slice(dot + 1);
  if (!body || !sigStr) return null;
  try {
    const key = await importHmacKey(secret);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      fromBase64Url(sigStr),
      new TextEncoder().encode(body)
    );
    if (!valid) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromBase64Url(body)));
    if (!payload?.email || !payload?.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

async function getCurrentUser(request, env) {
  const secret = getSessionSecret(env);
  if (!secret) return null;
  const token = getCookie(request, "session");
  if (!token) return null;
  const payload = await verifySession(token, secret);
  if (!payload) return null;
  const allowed = getAllowedEmails(env);
  const email = String(payload.email || "").trim().toLowerCase();
  if (!allowed.has(email)) return null;
  return {
    email,
    name: payload.name || email.split("@")[0],
    picture: payload.picture || ""
  };
}

function redirectWithCookies(location, cookies = []) {
  const headers = new Headers({ Location: location });
  for (const c of cookies) {
    headers.append("Set-Cookie", c);
  }
  return new Response(null, { status: 302, headers });
}

const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function computeSm2Schedule(card, rating, now = Date.now()) {
  let reps = Math.max(0, Number(card.reps) || 0);
  let intervalDays = Math.max(0, Number(card.interval_days) || 0);
  let ease = Number(card.ease);
  if (!Number.isFinite(ease) || ease < 1.3) ease = 2.5;
  let lapses = Math.max(0, Number(card.lapses) || 0);
  let dueAt = now;

  const goodDays = reps === 0
    ? 1
    : reps === 1
      ? 6
      : Math.max(intervalDays + 1, Math.round(intervalDays * ease));

  if (rating === "again") {
    reps = 0;
    lapses += 1;
    ease = Math.max(1.3, Number((ease - 0.2).toFixed(2)));
    intervalDays = 0;
    dueAt = now + MINUTE_MS;
  } else if (rating === "hard") {
    if (reps === 0) {
      intervalDays = 0;
      dueAt = now + 10 * MINUTE_MS;
    } else {
      const rawHard = Math.max(1, Math.round(intervalDays * 1.2));
      intervalDays = goodDays > 1 ? Math.min(goodDays - 1, rawHard) : 1;
      ease = Math.max(1.3, Number((ease - 0.15).toFixed(2)));
      dueAt = now + intervalDays * DAY_MS;
    }
  } else if (rating === "good") {
    reps = reps === 0 ? 1 : reps === 1 ? 2 : reps + 1;
    intervalDays = goodDays;
    dueAt = now + intervalDays * DAY_MS;
  } else if (rating === "easy") {
    if (reps === 0) {
      reps = 1;
      intervalDays = 4;
    } else {
      reps += 1;
      intervalDays = Math.max(goodDays + 2, Math.round(intervalDays * ease * 1.3));
    }
    ease = Math.min(3.2, Number((ease + 0.15).toFixed(2)));
    dueAt = now + intervalDays * DAY_MS;
  }

  return { reps, interval_days: intervalDays, ease, lapses, due_at: dueAt, last_rating: rating };
}

function buildFlashcardStats(cards, now = Date.now()) {
  let due = 0;
  let newCount = 0;
  let learningCount = 0;
  let masteredCount = 0;
  for (const c of cards) {
    if ((Number(c.due_at) || 0) <= now) due += 1;
    if ((Number(c.reps) || 0) === 0 && !c.last_rating) newCount += 1;
    else if ((Number(c.interval_days) || 0) >= 7) masteredCount += 1;
    else learningCount += 1;
  }
  return { total: cards.length, due, newCount, learningCount, masteredCount };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const isHttps = url.protocol === "https:";
    const secureAttr = isHttps ? "; Secure" : "";
    const googleConfigured = Boolean((env.GOOGLE_CLIENT_ID || "").trim() && (env.GOOGLE_CLIENT_SECRET || "").trim());

    try {
      // GET /api/auth/me
      if (request.method === "GET" && pathname === "/api/auth/me") {
        const user = await getCurrentUser(request, env);
        return json({
          authenticated: Boolean(user),
          user,
          googleConfigured
        });
      }

      // GET /api/auth/google/login
      if (request.method === "GET" && pathname === "/api/auth/google/login") {
        if (!googleConfigured) {
          return redirectWithCookies(`${url.origin}/?auth_error=not_configured`);
        }
        const state = crypto.randomUUID();
        const redirectUri = `${url.origin}/api/auth/google/callback`;
        const authUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
        authUrl.searchParams.set("client_id", env.GOOGLE_CLIENT_ID.trim());
        authUrl.searchParams.set("redirect_uri", redirectUri);
        authUrl.searchParams.set("response_type", "code");
        authUrl.searchParams.set("scope", "openid email profile");
        authUrl.searchParams.set("state", state);
        authUrl.searchParams.set("prompt", "select_account");

        return redirectWithCookies(authUrl.toString(), [
          `oauth_state=${state}; Path=/; HttpOnly; SameSite=Lax; Max-Age=600${secureAttr}`
        ]);
      }

      // GET /api/auth/google/callback
      if (request.method === "GET" && pathname === "/api/auth/google/callback") {
        const clearStateCookie = `oauth_state=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureAttr}`;
        if (!googleConfigured) {
          return redirectWithCookies(`${url.origin}/?auth_error=not_configured`, [clearStateCookie]);
        }

        const oauthError = url.searchParams.get("error");
        if (oauthError) {
          return redirectWithCookies(`${url.origin}/?auth_error=cancelled`, [clearStateCookie]);
        }

        const code = url.searchParams.get("code") || "";
        const state = url.searchParams.get("state") || "";
        const savedState = getCookie(request, "oauth_state");

        if (!code || !state || !savedState || state !== savedState) {
          return redirectWithCookies(`${url.origin}/?auth_error=invalid_state`, [clearStateCookie]);
        }

        const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code,
            client_id: env.GOOGLE_CLIENT_ID.trim(),
            client_secret: env.GOOGLE_CLIENT_SECRET.trim(),
            redirect_uri: `${url.origin}/api/auth/google/callback`,
            grant_type: "authorization_code"
          })
        });

        if (!tokenRes.ok) {
          return redirectWithCookies(`${url.origin}/?auth_error=token_failed`, [clearStateCookie]);
        }
        const tokenData = await tokenRes.json().catch(() => ({}));
        if (!tokenData.access_token) {
          return redirectWithCookies(`${url.origin}/?auth_error=token_failed`, [clearStateCookie]);
        }

        const userRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
          headers: { Authorization: `Bearer ${tokenData.access_token}` }
        });
        if (!userRes.ok) {
          return redirectWithCookies(`${url.origin}/?auth_error=profile_failed`, [clearStateCookie]);
        }
        const profile = await userRes.json().catch(() => ({}));
        const email = String(profile.email || "").trim().toLowerCase();

        if (!email || profile.email_verified === false) {
          return redirectWithCookies(`${url.origin}/?auth_error=unverified`, [clearStateCookie]);
        }

        const allowed = getAllowedEmails(env);
        if (!allowed.has(email)) {
          return redirectWithCookies(
            `${url.origin}/?auth_error=unauthorized&email=${encodeURIComponent(email)}`,
            [clearStateCookie]
          );
        }

        const sessionToken = await signSession(
          {
            email,
            name: String(profile.name || email.split("@")[0]),
            picture: String(profile.picture || ""),
            exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS
          },
          getSessionSecret(env)
        );

        return redirectWithCookies(`${url.origin}/`, [
          clearStateCookie,
          `session=${sessionToken}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}${secureAttr}`
        ]);
      }

      // POST /api/auth/logout
      if (request.method === "POST" && pathname === "/api/auth/logout") {
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Set-Cookie": `session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secureAttr}`
          }
        });
      }

      // Require authenticated Google user for all other /api/* routes
      let currentUser = null;
      if (pathname.startsWith("/api/")) {
        currentUser = await getCurrentUser(request, env);
        if (!currentUser) {
          return json({ ok: false, error: "Vui lòng đăng nhập bằng Google để tiếp tục.", authRequired: true }, 401);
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

        const whereParts = ["user_email = ?"];
        const filterParams = [currentUser.email];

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

        const whereSql = `WHERE ${whereParts.join(" AND ")}`;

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
        const body = await request.json().catch(() => null);
        if (!body || typeof body !== "object") {
          return json({ ok: false, error: "Dữ liệu gửi lên không hợp lệ." }, 400);
        }
        const en = typeof body.en === "string" ? body.en : "";

        // Only allow editing if feedback is empty (locked once graded)
        const res = await env.DB.prepare(
          "UPDATE items SET en = ?, updated_at = CURRENT_TIMESTAMP WHERE user_email = ? AND num = ? AND TRIM(feedback) = ''"
        ).bind(en, currentUser.email, num).run();

        return json({ ok: true, changes: res.meta?.changes ?? 0 });
      }

      // GET /api/notes
      if (request.method === "GET" && pathname === "/api/notes") {
        const row = await env.DB.prepare(
          "SELECT content FROM notes WHERE user_email = ?"
        ).bind(currentUser.email).first();
        return json({ content: row?.content || "" });
      }

      // GET /api/flashcards
      if (request.method === "GET" && pathname === "/api/flashcards") {
        const { results } = await env.DB.prepare(
          `SELECT id, front, back, example, note, topic, reps, interval_days, ease, lapses, due_at, last_rating
           FROM flashcards
           WHERE user_email = ?
           ORDER BY due_at ASC, id DESC`
        ).bind(currentUser.email).all();
        const cards = results || [];
        return json({ cards, stats: buildFlashcardStats(cards), serverNow: Date.now() });
      }

      // POST /api/flashcards
      if (request.method === "POST" && pathname === "/api/flashcards") {
        const body = await request.json().catch(() => ({}));
        const front = String(body.front || "").trim().replace(/\s+/g, " ");
        const back = String(body.back || "").trim();
        const example = String(body.example || "").trim();
        const note = String(body.note || "").trim();
        const topic = String(body.topic || "").trim();
        if (!front || !back) {
          return json({ ok: false, error: "Vui lòng nhập cả từ tiếng Anh và nghĩa tiếng Việt." }, 400);
        }
        const dup = await env.DB.prepare(
          `SELECT id, front, back, example, note, topic, reps, interval_days, ease, lapses, due_at, last_rating
           FROM flashcards WHERE user_email = ? AND LOWER(TRIM(front)) = LOWER(?)`
        ).bind(currentUser.email, front).first();
        if (dup) {
          return json({ ok: false, error: "Thẻ từ vựng này đã tồn tại.", duplicate: true, card: dup }, 409);
        }
        const res = await env.DB.prepare(
          `INSERT INTO flashcards (user_email, front, back, example, note, topic, due_at)
           VALUES (?, ?, ?, ?, ?, ?, 0)`
        ).bind(currentUser.email, front, back, example, note, topic).run();
        const card = await env.DB.prepare(
          `SELECT id, front, back, example, note, topic, reps, interval_days, ease, lapses, due_at, last_rating
           FROM flashcards WHERE id = ? AND user_email = ?`
        ).bind(res.meta?.last_row_id, currentUser.email).first();
        return json({ ok: true, card }, 201);
      }

      // POST /api/flashcards/:id/review
      const fcReviewMatch = pathname.match(/^\/api\/flashcards\/(\d+)\/review$/);
      if (request.method === "POST" && fcReviewMatch) {
        const id = Number(fcReviewMatch[1]);
        const body = await request.json().catch(() => ({}));
        const rating = String(body.rating || "").trim().toLowerCase();
        if (!["again", "hard", "good", "easy"].includes(rating)) {
          return json({ ok: false, error: "Đánh giá không hợp lệ." }, 400);
        }
        const card = await env.DB.prepare(
          `SELECT id, front, back, example, note, topic, reps, interval_days, ease, lapses, due_at, last_rating
           FROM flashcards WHERE id = ? AND user_email = ?`
        ).bind(id, currentUser.email).first();
        if (!card) {
          return json({ ok: false, error: "Không tìm thấy thẻ từ vựng." }, 404);
        }
        const next = computeSm2Schedule(card, rating, Date.now());
        await env.DB.prepare(
          `UPDATE flashcards
           SET reps = ?, interval_days = ?, ease = ?, lapses = ?, due_at = ?, last_rating = ?, updated_at = CURRENT_TIMESTAMP
           WHERE id = ? AND user_email = ?`
        ).bind(
          next.reps,
          next.interval_days,
          next.ease,
          next.lapses,
          next.due_at,
          next.last_rating,
          id,
          currentUser.email
        ).run();
        return json({ ok: true, card: { ...card, ...next }, serverNow: Date.now() });
      }

      // PUT or DELETE /api/flashcards/:id
      const fcMatch = pathname.match(/^\/api\/flashcards\/(\d+)$/);
      if (fcMatch && request.method === "PUT") {
        const id = Number(fcMatch[1]);
        const body = await request.json().catch(() => ({}));
        const front = String(body.front || "").trim().replace(/\s+/g, " ");
        const back = String(body.back || "").trim();
        const example = String(body.example || "").trim();
        const note = String(body.note || "").trim();
        const topic = String(body.topic || "").trim();
        if (!front || !back) {
          return json({ ok: false, error: "Vui lòng nhập cả từ tiếng Anh và nghĩa tiếng Việt." }, 400);
        }
        const dup = await env.DB.prepare(
          `SELECT id FROM flashcards WHERE user_email = ? AND LOWER(TRIM(front)) = LOWER(?) AND id != ?`
        ).bind(currentUser.email, front, id).first();
        if (dup) {
          return json({ ok: false, error: "Đã có thẻ khác trùng từ tiếng Anh này.", duplicate: true }, 409);
        }
        const res = await env.DB.prepare(
          `UPDATE flashcards
           SET front = ?, back = ?, example = ?, note = ?, topic = ?, updated_at = CURRENT_TIMESTAMP
           WHERE id = ? AND user_email = ?`
        ).bind(front, back, example, note, topic, id, currentUser.email).run();
        if ((res.meta?.changes ?? 0) === 0) {
          return json({ ok: false, error: "Không tìm thấy thẻ từ vựng." }, 404);
        }
        const card = await env.DB.prepare(
          `SELECT id, front, back, example, note, topic, reps, interval_days, ease, lapses, due_at, last_rating
           FROM flashcards WHERE id = ? AND user_email = ?`
        ).bind(id, currentUser.email).first();
        return json({ ok: true, card });
      }

      if (fcMatch && request.method === "DELETE") {
        const id = Number(fcMatch[1]);
        const res = await env.DB.prepare(
          "DELETE FROM flashcards WHERE id = ? AND user_email = ?"
        ).bind(id, currentUser.email).run();
        if ((res.meta?.changes ?? 0) === 0) {
          return json({ ok: false, error: "Không tìm thấy thẻ từ vựng." }, 404);
        }
        return json({ ok: true });
      }

      // POST /api/grade — Grade only translated & ungraded items for current user
      if (request.method === "POST" && pathname === "/api/grade") {
        const { results: ungraded } = await env.DB.prepare(
          "SELECT num, vi, en FROM items WHERE user_email = ? AND TRIM(en) != '' AND TRIM(feedback) = '' ORDER BY num ASC"
        ).bind(currentUser.email).all();

        if (!ungraded.length) {
          return json({ ok: true, graded: 0, message: "Không có câu nào chưa chấm." });
        }

        const noteRow = await env.DB.prepare(
          "SELECT content FROM notes WHERE user_email = ?"
        ).bind(currentUser.email).first();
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
- Trong "feedback": dùng <br> để xuống dòng (mỗi ý 1 dòng riêng, KHÔNG gộp nhiều ý bằng dấu chấm phẩy):
  1) Nếu có điểm làm tốt, khen cụ thể (ví dụ: "- Rất tốt khi bạn dùng đúng..." hoặc "- Dùng ... rất chuẩn!", tuyệt đối KHÔNG viết cụt lủn "- Rất tốt...").
  2) Chỉ ra các lỗi thật sự có trong bản dịch của học viên bằng \`code\` (không bịa lỗi).
  3) Dòng cuối cùng là "- **Sửa:** *câu sửa tự nhiên*".
- Trong "updated_notes": dùng ký tự xuống dòng \\n chuẩn Markdown (KHÔNG dùng <br>), giữ nguyên cấu trúc 5 mục chi tiết để lần sau ra bài chính xác:
  ## 1. Trình độ hiện tại & Tổng quan
  ## 2. Kỹ năng đã thành thạo (Đã vững)
  ## 3. Điểm yếu cần khắc phục (Ưu tiên luyện — ghi kèm ví dụ lỗi cụ thể)
  ## 4. Cụm từ & Collocation đáng nhớ đã học
  ## 5. Lộ trình cho bài tiếp theo.`;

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

        rawResults.forEach((r) => {
          const num = Number(r?.num ?? r?.id);
          if (!validNums.has(num)) return;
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
                "UPDATE items SET feedback = ?, updated_at = CURRENT_TIMESTAMP WHERE user_email = ? AND num = ? AND TRIM(feedback) = ''"
              ).bind(fb, currentUser.email, num)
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
              "INSERT INTO notes (user_email, content, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_email) DO UPDATE SET content = excluded.content, updated_at = CURRENT_TIMESTAMP"
            ).bind(currentUser.email, aiResult.updated_notes)
          );
        }

        if (stmts.length) {
          await env.DB.batch(stmts);
        }

        return json({ ok: true, graded: matchedCount });
      }

      // POST /api/generate — Generate 5 new tailored sentences for current user
      if (request.method === "POST" && pathname === "/api/generate") {
        const unfinished = await env.DB.prepare(
          "SELECT COUNT(*) AS cnt FROM items WHERE user_email = ? AND (TRIM(en) = '' OR TRIM(feedback) = '')"
        ).bind(currentUser.email).first();

        if ((unfinished?.cnt || 0) > 0) {
          return json({
            ok: false,
            error: `Bạn còn ${unfinished.cnt} câu chưa hoàn thành hoặc chưa chấm. Hãy làm và chấm xong hết rồi mới thêm câu mới nhé!`
          }, 400);
        }

        const noteRow = await env.DB.prepare(
          "SELECT content FROM notes WHERE user_email = ?"
        ).bind(currentUser.email).first();
        const currentNotes = noteRow?.content || "";
        const { results: recent } = await env.DB.prepare(
          "SELECT num, vi FROM items WHERE user_email = ? ORDER BY num DESC LIMIT 15"
        ).bind(currentUser.email).all();
        const maxNum = recent.length ? recent[0].num : 0;

        const prompt = `Bạn là giáo viên tiếng Anh ra bài tập dịch Việt -> Anh.
Dựa vào ghi chú điểm yếu/điểm mạnh của học viên:
---
${currentNotes}
---

Các câu gần đây (tránh trùng lặp):
${recent.map(r => `${r.num}. ${r.vi}`).join("\n")}

Hãy tạo đúng 5 câu tiếng Việt mới (ngắn gọn, tự nhiên, thực tế, tập trung vào các điểm yếu cần khắc phục trong ghi chú).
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
          env.DB.prepare("INSERT INTO items (user_email, num, vi, en, feedback) VALUES (?, ?, ?, '', '')")
            .bind(currentUser.email, maxNum + idx + 1, vi)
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

      // Serve static assets with no-cache for HTML, SW, and PWA manifest so updates apply immediately
      const assetRes = await env.ASSETS.fetch(request);
      const headers = new Headers(assetRes.headers);
      if (pathname === "/manifest.webmanifest") {
        headers.set("content-type", "application/manifest+json; charset=utf-8");
        headers.set("cache-control", "no-cache, no-store, must-revalidate");
      } else if (pathname === "/sw.js" || (headers.get("content-type") || "").includes("text/html")) {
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
