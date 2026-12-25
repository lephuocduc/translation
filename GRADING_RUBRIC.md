# Quy Chuẩn Chấm Bài, Ra Đề & Thăng Hạng Trình Độ Chi Tiết (CEFR A1 → C2)

> Tài liệu chuẩn bắt buộc cho hệ thống luyện dịch Việt – Anh (`translation-app`). Mọi lần chấm bài, tính điểm, cập nhật `notes` trong Cloudflare D1 và ra đề mới **phải đối chiếu trực tiếp với tài liệu này** — tuyệt đối không chấm cảm tính, không nâng trình độ ảo, không đẩy độ khó vượt sức học viên.

---

## 1. Bảng chấm điểm định lượng tuyệt đối (Thang 100 điểm)

Mỗi bài dịch bắt đầu ở **100 điểm**, trừ trực tiếp theo từng lỗi thực tế (tổng điểm trừ của mỗi nhóm không vượt quá trọng số tối đa của nhóm đó):

### A. Ngữ pháp & Cấu trúc câu — Tối đa **35 điểm**
| Mã | Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :---: | :--- | :---: | :---: | :--- |
| `G1` | Thiếu động từ chính / thừa `be` / vỡ cấu trúc mệnh đề | **Major** | **-5đ / lỗi** | `user upload increasing` (thiếu `is`), `is much be easier` |
| `G2` | Sai thì hoặc trượt thì trong cùng mạch thời gian | **Major** | **-4đ / lỗi** | Kể quá khứ nhưng viết `want`, `cooperate` |
| `G3` | Sai từ loại cơ bản (`N / V / Adj / Adv`) | **Major** | **-4đ / lỗi** | `each deploying`, `automation tests`, `manually backup`, `and feedback` (làm V) |
| `G4` | Sai cấu trúc động từ / bị động / liên từ cốt lõi | **Major** | **-4đ / lỗi** | `update deployed` (thiếu `was`), `prevent issue happening` (thiếu `from`), `Although...but` |
| `G5` | Sai trật tự từ cốt lõi (đảo vị trí trạng từ/chủ ngữ) | **Minor** | **-2đ / lỗi** | `understand more the lesson`, `still was excited`, `on morning Friday` |
| `G6` | Sai giới từ đi kèm động từ / danh từ / thời gian | **Minor** | **-2đ / lỗi** | `experience on`, `listen music`, `on last Friday`, `at there` |
| `G7` | Sai mạo từ (`a / an / the`) hoặc số ít / số nhiều | **Minor** | **-2đ / lỗi** | `at office`, `server system` (thiếu `s`), `the Option 2` |

### B. Độ chính xác & Đầy đủ ý — Tối đa **25 điểm**
| Mã | Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :---: | :--- | :---: | :---: | :--- |
| `M1` | Đảo ngược / sai nghĩa làm lệch thông điệp gốc | **Major** | **-6đ / lỗi** | `Last week` thay vì `This weekend`, `me` thay vì `us`, `we` thay vì `I` |
| `M2` | Bỏ sót 1 vế câu hoặc ý chính quan trọng | **Major** | **-5đ / lỗi** | Sót hẳn "sau mỗi lần cập nhật" hoặc "dành cuối tuần cho..." |
| `M3` | Bỏ sót từ bổ nghĩa / mức độ phụ | **Minor** | **-2đ / lỗi** | Sót "hơn" (`over 10`), "ban đầu" (`initially`), "nhiều" (`much more`) |

### C. Từ vựng, Collocation & Độ tự nhiên — Tối đa **25 điểm**
| Mã | Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :---: | :--- | :---: | :---: | :--- |
| `V1` | Dùng sai từ / dịch sát chữ gây hiểu nhầm hoặc rất gượng | **Major** | **-4đ / lỗi** | `occuring to users`, `comfortable` (nhẹ nhõm → `relieved`), `a coffee tea` |
| `V2` | Sai văn phong / sắc thái ngữ cảnh (Register) | **Minor** | **-3đ / lỗi** | Quá suồng sã trong Email chính thức hoặc quá hàn lâm trên Slack |
| `V3` | Hiểu được nhưng chưa tự nhiên bằng collocation bản xứ | **Minor** | **-2đ / lỗi** | `as S3/R2` → `like S3 or R2`, `the reply of customer` → `customer feedback` |

### D. Chính tả, Dấu câu & Bố cục — Tối đa **15 điểm**
| Mã | Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :---: | :--- | :---: | :---: | :--- |
| `P1` | Nối 2 mệnh đề độc lập chỉ bằng dấu phẩy (Comma splice) | **Major** | **-3đ / lỗi** | `... have to back up manually, it's time consuming` |
| `P2` | Lỗi chính tả từ thông dụng / từ chuyên ngành | **Minor** | **-2đ / lỗi** | `refered`, `interupting`, `completedly`, `prosotion`, `mange` |
| `P3` | Không tách đoạn / sai bố cục format (Email, Slack, Runbook) | **Minor** | **-2đ / bài** | Dồn cả Email thành 1 khối không xuống dòng |
| `P4` | Sai viết hoa giữa câu / quên viết hoa `I` hoặc đầu câu / thiếu `.` | **Minor** | **-1đ / lỗi** | `Every Morning`, `Listen`, `good!`, thiếu dấu chấm cuối đoạn |

### E. Quy tắc xử lý tình huống biên (Chống trừ điểm oan & chống lách luật)
1. **Phạt lỗi lặp lại (Anti-Habit Penalty):** Mọi lỗi đang ở trạng thái **🔴 (lặp ≥ 2 bài)** nếu tái phạm: **trừ thêm `-2đ`** và **tự động loại bài đó khỏi chuỗi thăng hạng** (dù tổng điểm ≥ 85 vẫn không được cộng `X/5`).
2. **Cùng 1 lỗi xuất hiện nhiều lần trong CÙNG 1 bài:** Trừ 100% ở lần đầu, các lần lặp y hệt trong cùng bài trừ **50%** (làm tròn lên) để tránh trừ âm oan, nhưng vẫn tính đầy đủ khi xét Major / 🔴.
3. **Lỗi kép trên cùng 1 cụm từ:** Chỉ trừ 1 mã lỗi nặng nhất (không trừ đúp 2 mã lỗi cho cùng 1 từ).
4. **Chấp nhận nhiều cách dịch tự nhiên tương đương:** Tuyệt đối **KHÔNG trừ điểm** nếu học viên dùng từ/cấu trúc khác bản mẫu nhưng đúng ngữ pháp và tự nhiên kiểu bản xứ (VD: `keep ... from crashing` = `prevent ... from crashing`; chính tả Anh-Anh `optimise` hay Anh-Mỹ `optimize` đều đúng miễn nhất quán).
5. **Bài làm thiếu quá 30% nội dung gốc:** Tự động `< 60đ`, không tính vào chuỗi thăng hạng.

### F. Thang xếp loại bài làm
- **90 – 100đ:** Xuất sắc (vượt chuẩn bậc hiện tại).
- **85 – 89đ:** Đạt chuẩn thăng hạng *(khi đồng thời thỏa 0 lỗi Major & 0 lỗi 🔴 tái phạm)*.
- **75 – 84đ:** Đạt yêu cầu bậc hiện tại (tiếp tục luyện vững).
- **65 – 74đ:** Chưa chắc nền (giữ bậc, ôn kỹ lại lỗi).
- **< 65đ:** Quá sức (kích hoạt giảm tải ở Mục 2B).

---

## 2. Cơ chế Thăng hạng, Khóa bậc & Giảm tải

### A. 5 Điều kiện BẮT BUỘC để lên nửa bậc
Thứ tự bậc cố định (tuyệt đối **không nhảy cóc**):
`A1 → A1+ → A2 → A2+ → B1 → B1+ → B2 → B2+ → C1 → C2`

Chỉ được nâng **nửa bậc** khi thỏa **ĐỒNG THỜI cả 5 điều kiện**:
1. **Chuỗi ổn định `5/5`:** Đạt **≥ ngưỡng điểm bậc hiện tại** (mặc định ≥ 85đ; riêng `B2 → B2+` là ≥ 88đ; `B2+ → C1` và `C1 → C2` là ≥ 90đ) liên tiếp **5 bài**.
   - Nếu 1 bài đạt `75–84đ` và **0 lỗi 🔴**: lùi chuỗi 1 nấc (VD `3/5 → 2/5`), không reset trắng.
   - Nếu 1 bài `< 75đ` hoặc **dính lỗi 🔴**: reset chuỗi về `0/5`.
2. **Sạch lỗi đỏ (`🔴 = 0`):** Không còn lỗi nào ở trạng thái 🔴.
3. **Không vi phạm Điều kiện chặn (🚫):** 0 vi phạm Hard Blocker của bậc hiện tại trong ít nhất **3 bài gần nhất**.
4. **Đa dạng format (từ `A2+` trở lên):** Trong 5 bài đạt chuẩn phải có ít nhất **3 format khác nhau** (không tính 5 bài cùng một khuôn).
5. **Vượt bài Checkpoint (bài thứ 5 trong chuỗi):** Bài thứ 5 là bài tổng hợp gài lại **ít nhất 3 lỗi cũ từng hay sai**, phải đạt ngưỡng điểm của bậc và **0 lỗi Major**.

### B. Quy tắc Khóa bậc (Lock) & Giảm tải (Ease-off)
- **Khóa bậc (Lock):** Tái phạm bất kỳ lỗi 🔴 nào ở **2 bài liên tiếp** → khóa bậc ngay lập tức, reset chuỗi về `0/5`, dành 2–3 bài kế tiếp sửa dứt điểm lỗi đó.
- **Giảm tải (Ease-off):** Nếu đạt **< 70đ trong 2 bài liên tiếp** hoặc **< 65đ ở 1 bài kèm ≥ 3 lỗi Major** → bài sau tự động **giảm 15–20% độ dài**, tăng tỷ lệ ôn cũ lên **85%** (chỉ mở 15% mới).
- **Lùi nửa bậc (Step-down):** Nếu **3 bài liên tiếp < 65đ** → tạm lùi nửa bậc để xây lại nền vững, giữ tâm lý thoải mái.

---

## 3. Vòng đời Điểm yếu (Weakness Lifecycle)

Mỗi lỗi trong Mục 4 của `notes` phải gắn bộ đếm tiến độ rõ ràng:
- **🟡 Lỗi mới xuất hiện (`0/2`):**
  - Đúng lần 1 ở bài có gài lại → cập nhật `🟡 (1/2)`.
  - Đúng lần 2 liên tiếp → **tốt nghiệp**, xóa khỏi *Điểm yếu* và chuyển lên *🟢 Đã vững*.
  - Sai lại ở bài kế → nâng cảnh báo lên **🔴 (`0/3`)**.
- **🔴 Lỗi lặp lại (sai từ 2 bài trở lên — `0/3`):**
  - Đúng lần 1 → hạ cảnh báo xuống `🟡 (1/3)` (vẫn giữ trong mục Điểm yếu).
  - Đúng lần 2 liên tiếp → `🟡 (2/3)`.
  - Đúng lần 3 liên tiếp ở các ngữ cảnh/format khác nhau → **tốt nghiệp**, chuyển lên *🟢 Đã vững*.
  - Sai lại ở bất kỳ bước nào → reset về **🔴 (`0/3`)**.
- **Tái phát lỗi đã 🟢:** Đưa tạm về **🟡 (`0/2`)** để ôn chắc lại 2 bài liên tiếp.

---

## 4. Bảng tóm tắt nhanh 10 bậc (Tra cứu 3 giây)

| Bậc | Độ dài chuẩn | Điểm đạt chuỗi (`5/5`) | Major tối đa | Minor tối đa | Format tối thiểu / 5 bài |
| :---: | :---: | :---: | :---: | :---: | :---: |
| **A1** | 2–3 câu (25–40 từ) | ≥ 85đ | 0 | ≤ 2 | 2 |
| **A1+** | 3–4 câu (40–55 từ) | ≥ 85đ | 0 | ≤ 2 | 2 |
| **A2** | 4–5 câu (55–75 từ) | ≥ 85đ | 0 | ≤ 2 | 2 |
| **A2+** | 4–5 câu (70–90 từ) | ≥ 85đ | 0 | ≤ 2 | 3 |
| **B1** | 5 câu (85–105 từ) | ≥ 85đ | 0 | ≤ 2 | 3 |
| **B1+** | 4–6 câu (90–125 từ) | ≥ 85đ | 0 | ≤ 2 | 3 |
| **B2** | 5–7 câu (115–150 từ) | ≥ 88đ | 0 | ≤ 2 | 3 |
| **B2+** | 140–180 từ | ≥ 90đ | 0 | ≤ 1 | 3 |
| **C1** | 180–250 từ | ≥ 90đ | 0 | ≤ 1 | 4 |
| **C2** | 200–300+ từ | ≥ 95đ | 0 | 0 | 4 |

---

## 5. Ma trận chi tiết 10 bậc (A1 → C2)

### 1. `A1` — Sơ cấp nhập môn
- **Đề chuẩn:** 2–3 câu đơn (~25–40 từ). Format: giới thiệu bản thân, tin nhắn 3 câu, thói quen sáng/tối.
- **Checklist bắt buộc:**
  - *Thì:* Hiện tại đơn với `be` (`am/is/are`) và động từ thường cơ bản (`live, drink, eat, listen, want, like, go`).
  - *Cấu trúc:* `want to + V`, `listen to + N`, `go shopping / swimming`, `a cup of coffee / a glass of water`.
  - *Thời gian & Viết hoa:* Phân biệt `this` (này) vs `last` (trước); chỉ viết hoa đầu câu, `I`, tên riêng, thứ/tháng.
- **🚫 Điều kiện chặn lên `A1+`:** Viết hoa từ thường giữa câu (`Every Morning`, `Listen`), nhầm `this` vs `last`, quên `to` sau `want/listen`, sai `am/is/are`.
- **Ví dụ:**
  - ✅ *Hello, I'm Suong and I live in Vietnam. Every morning, I drink a cup of coffee and listen to music. This weekend, I want to go shopping with my friends.*
  - ❌ *Every Morning I drink a coffee tea and Listen music. Last Week I want to go shopping.* *(Bị chặn: viết hoa sai, sai lượng từ, nhầm `Last` vs `This`)*
- **🎯 Checkpoint lên `A1+`:** Tin nhắn 3 câu gài lại `this weekend`, `a cup of...`, `listen to` và viết hoa chuẩn.

### 2. `A1+` — Sơ cấp vững (Cầu nối A2)
- **Đề chuẩn:** 3–4 câu ngắn (~40–55 từ). Format: tin nhắn rủ bạn, nhật ký cuối tuần, hội thoại ngắn 2 lượt, mô tả ngày thường.
- **Checklist bắt buộc:**
  - *Thì:* Chia đúng ngôi thứ 3 số ít (`she works`, `he likes`, `it rains`, `it helps`); tương lai đơn giản (`will`, `be going to`).
  - *Cấu trúc:* Nối câu cơ bản (`and, but, so, because`); câu hỏi & phủ định (`Are you free...?`, `Do you like...?`, `I don't...`).
  - *Giới từ:* `on Sunday morning`, `in the evening`, `at home`, `at work`.
- **🚫 Điều kiện chặn lên `A2`:** Quên `-s/-es` ngôi 3 số ít ≥ 2 lần, quên trợ động từ `do/does` trong câu hỏi/phủ định, nhầm `at/in/on` cơ bản.
- **Ví dụ:**
  - ✅ *Hi Lan, are you free this weekend? I want to have a cup of coffee with you because I miss you. We can meet on Sunday morning if it doesn't rain.*
  - ❌ *You free this weekend? She work at Sunday morning.* *(Bị chặn: thiếu `Are`, quên `-s`, sai giới từ)*
- **🎯 Checkpoint lên `A2`:** Hội thoại 2 lượt có câu hỏi `Are you / Do you`, nối câu `because / so`, và ít nhất 2 động từ ngôi 3 số ít.

### 3. `A2` — Sơ trung cấp
- **Đề chuẩn:** 4–5 câu (~55–75 từ). Format: kể chuyện cuối tuần, tin nhắn công việc ngắn, mô tả chuyến đi, hỏi thăm đồng nghiệp.
- **Checklist bắt buộc:**
  - *Thì:* **Quá khứ đơn** (có quy tắc `-ed` & bất quy tắc phổ biến `went, met, bought, had, saw, made, sent, felt`); không trượt thì trong đoạn ngắn.
  - *Cấu trúc:* `spend + time + V-ing`, `like/enjoy + V-ing`, so sánh hơn (`bigger than`, `more expensive than`).
  - *Thời gian:* Bỏ giới từ trước `this / next / last` (`last weekend`, không viết `on last weekend`).
- **🚫 Điều kiện chặn lên `A2+`:** Trượt từ quá khứ sang hiện tại ≥ 2 động từ/bài, viết `spend time + to V`, thêm `on/in` trước `this/last/next`.
- **Ví dụ:**
  - ✅ *Last weekend, I went to a quiet cafe with my friends. We spent two hours talking and drinking iced coffee. It was much more relaxing than staying at home.*
  - ❌ *On last weekend, I go to cafe and spend two hours to talk.* *(Bị chặn: thừa `On`, trượt thì, sai `spend to V`)*
- **🎯 Checkpoint lên `A2+`:** Đoạn 5 câu kể chuyện tuần trước có `last weekend`, ≥ 5 động từ quá khứ, `spend time + V-ing` và 1 câu so sánh hơn.

### 4. `A2+` — Sơ trung cấp vững (Cầu nối B1)
- **Đề chuẩn:** 4–5 câu mạch lạc (~70–90 từ). Format: email ngắn, tin nhắn nhóm, nêu ý kiến cá nhân, mô tả thói quen.
- **Checklist bắt buộc:**
  - *Thì:* Làm quen **Hiện tại hoàn thành** (`have lived ... for`, `have just ...`, `haven't ... yet`).
  - *Cấu trúc:* Câu điều kiện loại 1 (`If it rains, we will...`), `Although ..., ...` (không lặp `but`), `Because of + N`, `instead of + V-ing`, chủ ngữ `V-ing` + động từ số ít (`Working from home helps...`).
  - *Trật tự từ:* `V + O + Adv` (`understand the lesson faster`, không chen trạng từ giữa V và O).
- **🚫 Điều kiện chặn lên `B1`:** Lặp `Although ... but`, chia sai động từ sau chủ ngữ `V-ing`, sai trật tự `V + Adv + O`.
- **🎯 Checkpoint lên `B1`:** Đoạn 5 câu kết hợp `Although`, chủ ngữ `V-ing`, điều kiện loại 1 và 1 câu Hiện tại hoàn thành.

### 5. `B1` — Trung cấp
- **Đề chuẩn:** Đoạn 5 câu (~85–105 từ). Format: email công việc cơ bản, cập nhật tiến độ, kể sự kiện công việc, trao đổi nhóm.
- **Checklist bắt buộc:**
  - *Cấu trúc:* Mệnh đề quan hệ (`who, which, where`) phân biệt có/không dấu phẩy; **bị động** quá khứ & hiện tại hoàn thành (`was deployed`, `has been installed`); câu điều kiện loại 2; `used to + V`; `not only ... but also`.
  - *Từ vựng:* Collocation thông dụng (`relieve stress`, `make a decision`, `pay attention to`, `in the evening`).
- **🚫 Điều kiện chặn lên `B1+`:** Quên `be` trong câu bị động (`update deployed` thay vì `was deployed`), trượt thì quá khứ ≥ 2 chỗ/bài.
- **🎯 Checkpoint lên `B1+`:** Email/đoạn 5 câu có mệnh đề quan hệ `who/where`, 2 câu bị động và nhất quán thì xuyên suốt.

### 6. `B1+` — Trung cấp vững (Cầu nối B2)
- **Đề chuẩn:** 4–6 câu (~90–125 từ). Format xoay vòng: Email công việc, Hội thoại Slack, Mini-RFC, Runbook nhanh.
- **Checklist bắt buộc:**
  - *Thì:* Nhất quán thì xuyên suốt đoạn dài; dùng đúng Hiện tại hoàn thành / tiếp diễn cho sự việc kéo dài tới hiện tại (`has been filling up`, `have temporarily limited`).
  - *Cấu trúc B2:* `Despite / In spite of + N/V-ing` (không lẫn mệnh đề), `prevent + O + from V-ing`, `After + V-ing`, `prefer V-ing to V-ing`, `want + O + to V`, `show/guide sb how to` (không `that`), mệnh đề bổ sung `, which...`.
  - *Từ loại & Độ chính xác:* `each / every + danh từ số ít` (KHÔNG `V-ing`), `automated + N` (KHÔNG `automation + N`), `back up` (V) vs `backup` (N), `feedback` (N), đủ `S + V` (không thiếu `is`, không thừa `be`).
  - *Diễn đạt tự nhiên:* `like` nêu ví dụ (không `as`), bỏ `the` trước `Option 2 / Step 3`, `by tomorrow afternoon`, câu nhờ vả `Please + V`.
- **🚫 Điều kiện chặn lên `B2`:**
  - Thiếu động từ chính hoặc thừa `be` (`... increasing` thiếu `is`, `is much be easier`).
  - Lặp lỗi từ loại (`each + V-ing`, `automation + N`, `manually backup`, `feedback` làm V).
  - Nối 2 mệnh đề độc lập bằng dấu phẩy (comma splice) hoặc dùng `as` thay `like` khi nêu ví dụ.
- **Ví dụ:**
  - ✅ *After each upgrade, we still have to back up manually, which is pretty time-consuming. I'd suggest moving to cloud storage like S3 or R2 because it comes with automated backups.*
  - ❌ *After each expanding we still have to manually backup, it's time consuming. Cloud storage as S3/R2 has automation backup.* *(Bị chặn: `each + V-ing`, `manually backup`, comma splice, `as`, `automation`)*
- **🎯 Checkpoint lên `B2`:** Bài Mini-RFC hoặc Post-mortem ~115 từ gài lại `each + N`, `back up`, `automated + N`, `, which...`, `like` và hiện tại hoàn thành — đạt ≥ 85đ, 0 lỗi Major.

### 7. `B2` — Trung cao cấp thực chất
- **Đề chuẩn:** 5–7 câu / nhiều đoạn ngắn (~115–150 từ). Format xoay vòng: Post-mortem, Mini-RFC, Review PR, Thông báo bảo trì / Release Notes, trao đổi khách hàng, Stand-up.
- **Checklist bắt buộc:**
  - *Ngữ pháp:* **0 lỗi nền tảng** (thì, `S + V`, từ loại, bị động, mệnh đề quan hệ đạt ≥ 95% câu); mạo từ (`a/an/the`) & số ít/nhiều chuẩn ≥ 90% danh từ.
  - *Văn phong (Register):* Phân biệt rõ Slack (ngắn, trực diện) ≠ Email khách hàng (lịch sự, chuyên nghiệp) ≠ Runbook (mệnh lệnh gọn).
  - *Từ vựng:* Phrasal verbs & collocation công sở tự nhiên (`scale as traffic grows`, `in the long run`, `follow up on`, `roll back`, `narrow down the root cause`, `flag an issue`, `keep everyone in the loop`).
- **🚫 Điều kiện chặn lên `B2+`:** Dịch sát cấu trúc tiếng Việt ở ≥ 2 câu/bài, hoặc lỗi mạo từ/giới từ xuất hiện đều ở mọi bài.
- **Ví dụ đạt chuẩn B2:** *Heads-up team: we're rolling back the v2.4 release after spotting a spike in 500 errors on the checkout API. All traffic is now routed to the previous stable build, and we'll share a short post-mortem once we've narrowed down the root cause.*
- **🎯 Checkpoint lên `B2+`:** Email giải thích sự cố cho khách hàng ~140 từ yêu cầu văn phong lịch sự, 0 lỗi Major, mạo từ & collocation tự nhiên.

### 8. `B2+` — Trung cao cấp vững (Cầu nối C1)
- **Đề chuẩn:** 140–180 từ mang tính thuyết phục, phản biện mềm, cân nhắc trade-off kỹ thuật hoặc xử lý tình huống nhạy cảm.
- **Checklist bắt buộc:**
  - *Cấu trúc nâng cao:* Mệnh đề rút gọn tự nhiên (`Having reviewed the logs, ...`, `Deployed without load testing, ...`); modal verbs quá khứ chuẩn sắc thái (`should have tested`, `might have triggered`, `would have prevented`).
  - *Mạch văn:* Chuyển ý bằng cấu trúc câu thay vì lặp từ nối cơ học (`Besides`, `However`) ở đầu mọi câu.
  - *Độ chính xác từ vựng:* Phân biệt sắc thái từ gần nghĩa (`outage` vs `disruption`, `mitigate` vs `prevent`, `workaround` vs `permanent fix`, `degrade` vs `fail`).
- **🚫 Điều kiện chặn lên `C1`:** Nhịp câu đơn điệu, dùng từ nối rập khuôn, chưa kiểm soát được độ mềm/cứng trong tình huống đàm phán hoặc từ chối khéo.
- **🎯 Checkpoint lên `C1`:** Email từ chối khéo yêu cầu gấp của khách hàng + đề xuất phương án thay thế (~160 từ), đạt ≥ 90đ, 0 lỗi ngữ pháp.

### 9. `C1` — Cao cấp
- **Đề chuẩn:** 180–250 từ (RFC kiến trúc hoàn chỉnh, email xử lý khủng hoảng, review thiết kế chuyên sâu, phỏng vấn Senior/Lead).
- **Checklist bắt buộc:**
  - Gần như **0 lỗi ngữ pháp, mạo từ, giới từ, chính tả**.
  - Dùng tự nhiên đảo ngữ nhấn mạnh khi cần (`Not only did this cut latency in half, it also simplified failover.`), câu chẻ (`What really slowed us down was...`), idioms công sở tinh tế (`trade-off`, `bottleneck`, `single point of failure`, `buy us some time`).
  - Lập luận chặt chẽ, súc tích, đúng phong cách kỹ sư/chuyên gia bản xứ.
- **🚫 Điều kiện chặn lên `C2`:** Còn câu dài rườm rà có thể rút gọn sắc hơn, hoặc dùng idiom hơi lạc tông ngữ cảnh.

### 10. `C2` — Thành thạo như bản xứ
- **Tiêu chí:** Diễn đạt súc tích, tinh tế, linh hoạt mọi thể loại và sắc thái (ngoại giao khéo léo, nhấn nhá tự nhiên, ẩn ý nhẹ, viết chuyên sâu) hoàn toàn không còn dấu vết dịch từ tiếng Việt.

---

## 6. Danh mục Format xoay vòng theo nhóm trình độ

- **Nhóm `A1 – A2`:** Giới thiệu bản thân · Tin nhắn cho bạn bè · Nhật ký ngắn · Hội thoại 2–3 lượt · Kế hoạch cuối tuần · Mô tả công việc/thói quen hằng ngày.
- **Nhóm `A2+ – B1+`:** Email công việc ngắn · Hội thoại Slack/Teams · Mini-RFC so sánh 2 phương án · Runbook hướng dẫn từng bước · Cập nhật họp Stand-up · Góp ý ngắn cho đồng nghiệp.
- **Nhóm `B2 – C2`:** Báo cáo Post-mortem · Thông báo bảo trì & Release Notes · Review PR/Thiết kế · Email giải thích sự cố cho khách hàng · Đàm phán deadline / Từ chối khéo · Phỏng vấn kỹ thuật Senior/Lead · Tài liệu kiến trúc RFC.

---

## 7. Quy trình 5 bước bắt buộc & Mẫu xuất kết quả

### Quy trình chấm mỗi bài:
1. **Đọc ngữ cảnh:** Đọc `GRADING_RUBRIC.md` + `notes` của đúng `user_email` trong Cloudflare D1.
2. **Tính điểm định lượng (100đ):** Áp dụng bảng trừ điểm Mục 1 (kèm phạt 🔴 nếu tái phạm) và phân loại Major / Minor.
3. **Cập nhật vòng đời điểm yếu:** Cập nhật bộ đếm `🟡 (0/2 → 1/2 → 🟢)` và `🔴 (0/3 → 🟡 1/3 → 🟡 2/3 → 🟢)`.
4. **Cập nhật chuỗi thăng hạng (`X/5`):** Chỉ cộng `+1` khi đạt đủ ngưỡng điểm bậc hiện tại, `0 Major`, `0 lỗi 🔴 tái phạm`. Chỉ nâng nửa bậc khi đạt `5/5` + vượt Checkpoint.
5. **Lưu D1 theo đúng mẫu chuẩn:**
   - **Mẫu `feedback` (lưu vào `items.feedback`):**
     - Dòng 1: `- Rất tốt! ...` *(khen cụ thể điểm làm đúng, KHÔNG chứa từ báo lỗi để UI tô xanh chuẩn)*.
     - Các dòng lỗi: **mỗi ý sửa lỗi 1 dòng riêng** (`<br>- **Câu/Phần X:** ...`), **KHÔNG** gộp nhiều ý bằng dấu `;`.
     - Dòng cuối: `- **Sửa:** *...*` viết tự nhiên, sạch ký hiệu thô (`[...]`, dấu `/`) để nút **🔊 Nghe (UK Nam)** đọc trôi chảy.
   - **Mẫu `notes` (lưu vào `notes.content`):**
     - **Mục 1 (Tổng quan):** Giữ thật gọn **2 dòng**:
       - `- **Trình độ:** **<Bậc>** *(Chuỗi lên <Bậc kế>: X/5 | Điểm gần nhất: Y/100)* | **Hoàn thành:** N bài.`
       - `- **Định hướng:** <Chủ đề, độ dài, phong cách tự nhiên, xoay vòng format>.`
     - **Mục 4 (Điểm yếu):** Ghi rõ 🔴/🟡 + bộ đếm `(X/2)` hoặc `(X/3)` + `❌` + `✅` + *Mẹo nhớ*.

### Nguyên tắc ra đề an toàn (Anti-Overload Protocol):
- **Tỷ lệ vàng:** **70% ôn lỗi & cụm đã học + 30% mở rộng 1–3 cụm tự nhiên mới**.
- **Chỉ tăng tối đa 1 trục mỗi bài:** Độ dài, HOẶC format mới, HOẶC 1 cấu trúc mới — không tăng dồn cùng lúc.
- **Hồ sơ riêng hiện tại:**
  - **Đức (`leducst1@gmail.com`):** Bậc **`B1+`**, chủ đề IT System, 1 bài/lần (4–6 câu), văn phong công sở tự nhiên (không hàn lâm), giọng UK.
  - **Sương (`suongtranst1@gmail.com`):** Bậc **`A1`**, chủ đề giao tiếp đời thường, 1 bài ngắn/lần (2–3 câu), thân thiện, không gây ngợp.
