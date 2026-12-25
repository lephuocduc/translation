# Quy Chuẩn Chấm Bài, Ra Đề & Thăng Hạng Trình Độ Chi Tiết (CEFR A1 → C2)

> Tài liệu chuẩn bắt buộc cho hệ thống luyện dịch Việt – Anh (`translation-app`). Mọi lần chấm bài, cập nhật tiến trình (`notes` trong Cloudflare D1) và ra đề mới **phải tuân thủ tuyệt đối** bảng trừ điểm, điều kiện chặn và ma trận 10 bậc dưới đây — không chấm cảm tính, không nâng trình độ ảo, không đẩy độ khó vượt sức học viên.

---

## 1. Bảng chấm điểm định lượng tuyệt đối (Thang 100 điểm)

Mỗi bài dịch bắt đầu ở **100 điểm**, trừ trực tiếp theo từng lỗi thực tế (mỗi mục không trừ quá tổng điểm của mục đó):

### A. Ngữ pháp & Cấu trúc câu — Tối đa **35 điểm**
| Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :--- | :---: | :---: | :--- |
| Thiếu động từ chính / thừa `be` / sai cấu trúc mệnh đề | **Major** | **-5đ / lỗi** | `user upload increasing` (thiếu `is`), `is much be easier` |
| Sai thì hoặc trượt thì trong cùng mạch thời gian | **Major** | **-4đ / lỗi** | Kể quá khứ nhưng viết `want`, `cooperate` |
| Sai từ loại cơ bản (`N / V / Adj / Adv`) | **Major** | **-4đ / lỗi** | `each deploying`, `automation tests`, `manually backup`, `and feedback` (làm V) |
| Sai cấu trúc động từ / bị động / liên từ cốt lõi | **Major** | **-4đ / lỗi** | `update deployed` (thiếu `was`), `prevent issue happening` (thiếu `from`), `Although...but` |
| Sai giới từ đi kèm động từ / danh từ / thời gian | **Minor** | **-2đ / lỗi** | `experience on`, `listen music`, `on last Friday`, `at there` |
| Sai mạo từ (`a / an / the`) hoặc số ít / số nhiều | **Minor** | **-2đ / lỗi** | `at office`, `server system` (thiếu `s`), `the Option 2` |

### B. Độ chính xác & Đầy đủ ý — Tối đa **25 điểm**
| Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :--- | :---: | :---: | :--- |
| Đảo ngược / sai nghĩa làm lệch thông điệp gốc | **Major** | **-6đ / lỗi** | `Last week` thay vì `This weekend`, `me` thay vì `us`, `we` thay vì `I` |
| Bỏ sót 1 vế câu hoặc ý chính quan trọng | **Major** | **-5đ / lỗi** | Sót hẳn "sau mỗi lần cập nhật" hoặc "dành cuối tuần cho..." |
| Bỏ sót từ bổ nghĩa / mức độ phụ | **Minor** | **-2đ / lỗi** | Sót "hơn" (`over 10`), "ban đầu" (`initially`), "nhiều" (`much more`) |

### C. Từ vựng, Collocation & Độ tự nhiên — Tối đa **25 điểm**
| Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :--- | :---: | :---: | :--- |
| Dùng sai từ / dịch sát chữ khiến người bản xứ hiểu sai hoặc rất gượng | **Major** | **-4đ / lỗi** | `occuring to users`, `comfortable` (nhẹ nhõm → `relieved`), `a coffee tea` |
| Sai văn phong / sắc thái ngữ cảnh (Register) | **Minor** | **-3đ / lỗi** | Viết quá suồng sã trong Email chính thức hoặc quá hàn lâm trên Slack |
| Diễn đạt hiểu được nhưng chưa tự nhiên bằng collocation bản xứ | **Minor** | **-2đ / lỗi** | `as S3/R2` → `like S3 or R2`, `the reply of customer` → `customer feedback` |

### D. Chính tả, Dấu câu & Bố cục — Tối đa **15 điểm**
| Loại lỗi | Mức độ | Trừ điểm | Ví dụ thực tế |
| :--- | :---: | :---: | :--- |
| Nối 2 mệnh đề độc lập chỉ bằng dấu phẩy (Comma splice) | **Major** | **-3đ / lỗi** | `... have to back up manually, it's time consuming` |
| Lỗi chính tả từ thông dụng / từ chuyên ngành | **Minor** | **-2đ / lỗi** | `refered`, `interupting`, `completedly`, `prosotion`, `mange` |
| Không tách đoạn / sai bố cục format (Email, Slack, Runbook) | **Minor** | **-2đ / bài** | Dồn cả Email thành 1 khối không xuống dòng |
| Sai viết hoa giữa câu / quên viết hoa `I` hoặc đầu câu / thiếu dấu chấm | **Minor** | **-1đ / lỗi** | `Every Morning`, `Listen`, `good!`, thiếu `.` cuối đoạn |

### E. Phạt lỗi lặp lại (Anti-Habit Penalty)
- Mọi lỗi đang ở trạng thái **🔴 (lặp lại ≥ 2 bài)** nếu tiếp tục tái phạm: **trừ thêm `-2đ`** và **tự động loại bài đó khỏi chuỗi thăng hạng** (dù tổng điểm ≥ 85 vẫn không được cộng `X/5`).

### F. Thang xếp loại bài làm
- **90 – 100đ:** Xuất sắc (gần như hoàn hảo ở bậc hiện tại).
- **85 – 89đ:** Đạt chuẩn thăng hạng *(nếu đồng thời thỏa 0 lỗi Major nghiêm trọng & 0 lỗi 🔴 tái phạm)*.
- **75 – 84đ:** Đạt yêu cầu bậc hiện tại (tiến bộ tốt, tiếp tục luyện ở bậc này).
- **65 – 74đ:** Chưa chắc nền (giữ nguyên bậc, ôn kỹ lại lỗi sai).
- **< 65đ:** Bài đang quá sức (kích hoạt cơ chế giảm tải ở Mục 2B).

---

## 2. Cơ chế Thăng hạng, Khóa bậc & Giảm tải

### A. 5 Điều kiện BẮT BUỘC để lên nửa bậc
Thứ tự bậc cố định (tuyệt đối **không nhảy cóc**):
`A1 → A1+ → A2 → A2+ → B1 → B1+ → B2 → B2+ → C1 → C2`

Một học viên chỉ được nâng **nửa bậc** khi thỏa **ĐỒNG THỜI cả 5 điều kiện**:
1. **Chuỗi ổn định `5/5`:** Đạt **≥ 85/100 điểm liên tiếp 5 bài** ở bậc hiện tại. Nếu 1 bài < 85đ, chuỗi bị cắt (reset về `0/5` nếu < 75đ, hoặc lùi 1 nấc nếu 75–84đ và không có lỗi 🔴).
2. **Sạch lỗi đỏ (`🔴 = 0`):** Không còn bất kỳ lỗi cơ bản nào đang ở trạng thái 🔴.
3. **Không vi phạm Điều kiện chặn (🚫):** Không dính bất kỳ Hard Blocker nào của bậc hiện tại trong ít nhất 3 bài gần nhất.
4. **Đa dạng format (từ A2+ trở lên):** Trong 5 bài đạt chuẩn phải có ít nhất **3 format khác nhau** (không tính 5 bài giống hệt khuôn nhau).
5. **Vượt bài Checkpoint (bài thứ 5 trong chuỗi):** Bài thứ 5 phải là bài tổng hợp gài lại **ít nhất 3 lỗi cũ từng hay sai**, đạt **≥ 85/100đ** và **0 lỗi Major**.

### B. Quy tắc Khóa bậc (Lock) & Giảm tải (Ease-off)
- **Khóa bậc (Lock):** Lặp lại bất kỳ lỗi 🔴 nào ở **2 bài liên tiếp** → khóa bậc ngay lập tức, reset chuỗi thăng hạng về `0/5`, tập trung 2–3 bài tới sửa dứt điểm lỗi đó.
- **Giảm tải (Ease-off):** Nếu đạt **< 70đ trong 2 bài liên tiếp** hoặc **< 65đ ở 1 bài kèm nhiều lỗi nền tảng** → bài kế tiếp tự động **giảm 15–20% độ dài**, bỏ bớt cấu trúc mới (tăng tỷ lệ ôn cũ lên 85%). Nếu **3 bài liên tiếp < 65đ** → tạm lùi nửa bậc để xây lại nền vững, không gây áp lực.

---

## 3. Vòng đời Điểm yếu (Weakness Lifecycle)

Mỗi lỗi trong Mục 4 của `notes` phải gắn rõ bộ đếm tiến độ:
- **🟡 Lỗi mới xuất hiện (`0/2`):**
  - Đúng lần 1 ở bài có gài lại → cập nhật `1/2`.
  - Đúng lần 2 liên tiếp → **tốt nghiệp**, xóa khỏi *Điểm yếu* và chuyển lên *🟢 Đã vững*.
  - Sai lại giữa chừng → nếu lặp ≥ 2 bài sẽ nâng cảnh báo lên **🔴 (`0/3`)**.
- **🔴 Lỗi lặp lại nhiều lần (`0/3`):**
  - Đúng lần 1 → hạ cảnh báo xuống `🟡 (1/3)` (chưa xóa).
  - Đúng lần 2 liên tiếp → `🟡 (2/3)`.
  - Đúng lần 3 liên tiếp ở ngữ cảnh/format khác nhau → **tốt nghiệp**, chuyển lên *🟢 Đã vững*.
  - Sai lại ở bất kỳ bước nào → reset về **🔴 (`0/3`)**.
- **Tái phát lỗi đã 🟢:** Chuyển tạm về **🟡 (`0/2`)** để ôn chắc lại 2 bài.

---

## 4. Ma trận chi tiết 10 bậc (A1 → C2)

### 1. `A1` — Sơ cấp nhập môn
- **Phạm vi đề:** **2–3 câu đơn** (~25–40 từ). Format: giới thiệu bản thân, tin nhắn 3 câu, thói quen sáng/tối.
- **Ngữ pháp bắt buộc:**
  - Hiện tại đơn với `be` (`am / is / are`) và động từ thường cơ bản (`live, drink, eat, listen, want, like, go`).
  - Cụm cố định: `live in`, `listen to`, `want to + V`, `go shopping`, `a cup of coffee / a glass of water`.
  - Thời gian cơ bản: `this weekend`, `every morning`, `today`.
  - Viết hoa đúng quy tắc (đầu câu, `I`, tên riêng, thứ/tháng).
- **Ngưỡng đạt chuỗi `5/5` lên `A1+`:** ≥ 85đ, ≤ 1 lỗi Minor/bài, 0 lỗi viết hoa & 0 lỗi nhầm `this/last`.
- **🚫 Chặn lên `A1+` nếu:** Còn viết hoa từ thường giữa câu, nhầm `this` vs `last`, quên `to` sau `want / listen`, hoặc sai `am / is / are`.
- **🎯 Bài Checkpoint lên `A1+`:** Tin nhắn 3 câu kết hợp giới thiệu thói quen sáng + rủ bạn cuối tuần này (`this weekend`, `a cup of...`, `listen to`).

### 2. `A1+` — Sơ cấp vững (Cầu nối A2)
- **Phạm vi đề:** **3–4 câu ngắn** (~40–55 từ). Format: tin nhắn rủ bạn, nhật ký cuối tuần, mô tả ngày làm việc đơn giản, hội thoại ngắn 2 lượt.
- **Ngữ pháp bắt buộc:**
  - Chia ngôi thứ 3 số ít (`she works`, `he likes`, `it rains`, `it helps`).
  - Nối câu cơ bản với `and, but, so, because`.
  - Câu hỏi & phủ định hiện tại đơn (`Are you free...?`, `Do you like...?`, `I don't...`).
  - Tương lai đơn giản (`will`, `be going to`) & giới từ cơ bản (`on Sunday morning`, `in the evening`, `at home`).
- **Ngưỡng đạt chuỗi `5/5` lên `A2`:** ≥ 85đ, chia đúng ≥ 90% động từ ngôi 3 số ít, 0 lỗi viết hoa.
- **🚫 Chặn lên `A2` nếu:** Còn hay quên `-s/-es` ở ngôi 3 số ít, quên `do/does` trong câu hỏi, hoặc nhầm giới từ cơ bản (`at/in/on`).
- **🎯 Bài Checkpoint lên `A2`:** Hội thoại ngắn 2 lượt có câu hỏi `Are you free / Do you...`, nối câu `because / so`, và 1 động từ ngôi 3 số ít.

### 3. `A2` — Sơ trung cấp
- **Phạm vi đề:** **4–5 câu** (~55–75 từ). Format: kể chuyện cuối tuần, tin nhắn công việc ngắn, mô tả chuyến đi, hỏi thăm đồng nghiệp.
- **Ngữ pháp bắt buộc:**
  - **Quá khứ đơn** thành thạo (quy tắc `-ed` & bất quy tắc phổ biến: `went, met, bought, had, saw, made, sent, felt`).
  - Phân biệt rõ Hiện tại đơn vs Quá khứ đơn vs Tương lai trong cùng đoạn.
  - `spend + time + V-ing`, `like / enjoy + V-ing`, so sánh hơn cơ bản (`bigger than`, `more expensive than`).
  - Bỏ giới từ trước `this / next / last` (`last weekend`, `this morning`, không viết `on last weekend`).
- **Ngưỡng đạt chuỗi `5/5` lên `A2+`:** ≥ 85đ, chia đúng ≥ 90% động từ quá khứ, 0 lỗi `spend time + to V`.
- **🚫 Chặn lên `A2+` nếu:** Còn trượt từ quá khứ sang hiện tại trên ≥ 2 động từ/bài, hoặc thêm giới từ thừa trước `this / last / next`.
- **🎯 Bài Checkpoint lên `A2+`:** Đoạn 4–5 câu kể chuyện đã làm cuối tuần trước (`last weekend`, ≥ 5 động từ quá khứ, `spend time + V-ing`).

### 4. `A2+` — Sơ trung cấp vững (Cầu nối B1)
- **Phạm vi đề:** **4–5 câu mạch lạc** (~70–90 từ). Format: email ngắn, tin nhắn nhóm, nêu ý kiến cá nhân, mô tả thói quen.
- **Ngữ pháp bắt buộc:**
  - Câu điều kiện loại 1 (`If it rains, we will...`), `Although ..., ...` (không lặp `but`), `Because of + N`, `instead of + V-ing`.
  - Chủ ngữ `V-ing` + động từ số ít (`Working from home helps...`).
  - Hiện tại hoàn thành cơ bản (`have lived ... for`, `have just ...`, `haven't ... yet`).
  - Trật tự `V + O + Adv` (`understand the lesson faster`, không chen trạng từ giữa V và O).
- **Ngưỡng đạt chuỗi `5/5` lên `B1`:** ≥ 85đ, 0 lỗi `Although...but`, 0 lỗi chủ ngữ `V-ing`, đủ ≥ 95% ý gốc.
- **🚫 Chặn lên `B1` nếu:** Còn lặp `Although ... but`, chia sai động từ sau chủ ngữ `V-ing`, hoặc chen trạng từ sai chỗ.
- **🎯 Bài Checkpoint lên `B1`:** Đoạn 5 câu kết hợp `Although`, chủ ngữ `V-ing`, điều kiện loại 1 và 1 câu Hiện tại hoàn thành.

### 5. `B1` — Trung cấp
- **Phạm vi đề:** **Đoạn 5 câu** (~85–105 từ). Format: email công việc cơ bản, cập nhật tiến độ, kể sự kiện công việc, trao đổi nhóm.
- **Ngữ pháp bắt buộc:**
  - Mệnh đề quan hệ (`who, which, where`) phân biệt có/không dấu phẩy.
  - Bị động quá khứ & hiện tại hoàn thành (`was deployed`, `has been installed`).
  - Câu điều kiện loại 2 (`If I had..., I would...`), `used to + V`, `not only ... but also`.
  - Collocation thông dụng (`relieve stress`, `make a decision`, `pay attention to`, `in the evening`).
- **Ngưỡng đạt chuỗi `5/5` lên `B1+`:** ≥ 85đ, 0 lỗi bị động thiếu `be`, ≤ 1 lỗi trượt thì/bài.
- **🚫 Chặn lên `B1+` nếu:** Quên `be` trong câu bị động (`update deployed` thay vì `was deployed`), hoặc sai nhất quán thì quá khứ ≥ 2 chỗ/bài.
- **🎯 Bài Checkpoint lên `B1+`:** Email/đoạn 5 câu có mệnh đề quan hệ `who/where`, 2 câu bị động quá khứ/hiện tại hoàn thành và nhất quán thì.

### 6. `B1+` — Trung cấp vững (Cầu nối B2)
- **Phạm vi đề:** **4–6 câu** (~90–125 từ). Format xoay vòng: Email công việc, Hội thoại Slack, Mini-RFC, Runbook nhanh.
- **Ngữ pháp bắt buộc:**
  - Nhất quán thì xuyên suốt đoạn dài (0–1 lỗi trượt thì).
  - Thành thạo cấu trúc cầu nối B2: `Despite / In spite of + N/V-ing` (không lẫn mệnh đề), `prevent + O + from V-ing`, `After + V-ing`, `prefer V-ing to V-ing`, `want + O + to V`, `show/guide sb how to` (không `that`).
  - Chuẩn từ loại: `each / every + danh từ số ít` (KHÔNG `V-ing`), `automated + N` (KHÔNG `automation + N`), `back up` (V) vs `backup` (N), `feedback` (N).
  - Đủ `S + V` ở mọi mệnh đề (không thiếu `is`, không thừa `be`); nối ý bổ sung bằng `, which...` (không comma splice).
  - Nêu ví dụ bằng `like` (không dùng `as`), bỏ `the` trước `Option 2 / Step 3`, dùng `by tomorrow afternoon`, câu nhờ vả lịch sự `Please + V`.
- **Ngưỡng đạt chuỗi `5/5` lên `B2`:** ≥ 85đ trong 5 bài liên tiếp (≥ 3 format khác nhau), **0 lỗi Major**, lỗi Minor ≤ 2 lỗi/100 từ.
- **🚫 Chặn lên `B2` nếu:**
  - Còn lỗi thiếu/thừa `be` hoặc thiếu động từ chính (`... increasing` thiếu `is`, `is much be easier`).
  - Còn lặp lỗi từ loại (`each + V-ing`, `automation + N`, `manually backup`, dùng `feedback` làm động từ).
  - Còn comma splice hoặc dùng `as` thay `like` khi liệt kê ví dụ.
- **🎯 Bài Checkpoint lên `B2`:** 1 bài Mini-RFC hoặc Post-mortem ~115 từ gài lại `each + N`, `back up`, `automated + N`, `, which...`, `like`, và hiện tại hoàn thành — đạt ≥ 85đ, 0 lỗi Major.

### 7. `B2` — Trung cao cấp thực chất
- **Phạm vi đề:** **5–7 câu / nhiều đoạn ngắn** (~115–150 từ). Format xoay vòng: Post-mortem, Mini-RFC, Review PR, Thông báo bảo trì / Release Notes, trao đổi khách hàng, Stand-up.
- **Ngữ pháp bắt buộc:**
  - **0 lỗi ngữ pháp nền tảng** (thì, `S + V`, từ loại, bị động, mệnh đề quan hệ đạt ≥ 95% câu).
  - Mạo từ (`a / an / the`) và số ít/nhiều chuẩn ≥ 90% danh từ.
  - Điều chỉnh **văn phong (Register)** rõ rệt theo ngữ cảnh: Slack gọn nhẹ ≠ Email khách hàng lịch sự ≠ Runbook mệnh lệnh súc tích.
  - Phrasal verbs & collocation công sở tự nhiên (`scale as traffic grows`, `in the long run`, `follow up on`, `roll back`, `narrow down the root cause`, `take a look`).
- **Ngưỡng đạt chuỗi `5/5` lên `B2+`:** ≥ 88đ trong 5 bài liên tiếp, 0 lỗi Major, ≤ 2 lỗi Minor/120 từ.
- **🚫 Chặn lên `B2+` nếu:** Còn dịch sát cấu trúc Việt ở ≥ 2 câu/bài, hoặc lỗi mạo từ/giới từ xuất hiện đều ở mọi bài.
- **🎯 Bài Checkpoint lên `B2+`:** Email giải thích sự cố cho khách hàng ~140 từ yêu cầu văn phong lịch sự, chuẩn bị động + mạo từ + collocation tự nhiên.

### 8. `B2+` — Trung cao cấp vững (Cầu nối C1)
- **Phạm vi đề:** **140–180 từ** có tính thuyết phục, phản biện mềm, so sánh trade-off kỹ thuật hoặc xử lý tình huống nhạy cảm.
- **Ngữ pháp & diễn đạt bắt buộc:**
  - Mệnh đề rút gọn tự nhiên (`Having reviewed the logs, ...`, `Deployed without load testing, ...`).
  - Modal verbs quá khứ chuẩn sắc thái (`should have tested`, `might have caused`, `would have prevented`).
  - Chuyển ý mượt bằng cấu trúc câu (không lạm dụng `Besides`, `However` máy móc ở đầu mọi câu).
  - Phân biệt chính xác từ gần nghĩa (`outage` vs `disruption`, `mitigate` vs `prevent`, `workaround` vs `permanent fix`).
- **Ngưỡng đạt chuỗi `5/5` lên `C1`:** ≥ 90đ trong 5 bài liên tiếp, 0 lỗi ngữ pháp, ≤ 1 góp ý tinh chỉnh sắc thái/150 từ.
- **🚫 Chặn lên `C1` nếu:** Nhịp câu còn đơn điệu, chưa làm chủ sắc thái ngoại giao/thuyết phục trong ngữ cảnh khó.

### 9. `C1` — Cao cấp
- **Phạm vi đề:** **180–250 từ** (RFC kiến trúc hoàn chỉnh, email đàm phán/xử lý khủng hoảng, review thiết kế chuyên sâu, phỏng vấn Senior/Lead).
- **Yêu cầu lên `C2`:** Gần như 0 lỗi ngữ pháp/mạo từ/giới từ; dùng tự nhiên idioms công sở, đảo ngữ nhấn mạnh đúng lúc (`Not only did this cut latency, ...`), lập luận chặt chẽ và súc tích như kỹ sư bản xứ.

### 10. `C2` — Thành thạo như bản xứ
- **Tiêu chí:** Súc tích, tinh tế, linh hoạt mọi thể loại và sắc thái văn hóa (hài hước nhẹ, ẩn ý, ngoại giao khéo léo, viết chuyên sâu) không còn dấu vết dịch từ tiếng Việt.

---

## 5. Quy trình 5 bước bắt buộc khi chấm bài & ra đề

1. **Đọc ngữ cảnh:** Luôn đọc `GRADING_RUBRIC.md` + `notes` của đúng `user_email` trong Cloudflare D1 trước khi chấm hoặc ra đề.
2. **Chấm định lượng:** Tính điểm nội bộ theo bảng 100đ ở Mục 1 (trừ từng lỗi Major/Minor + phạt 🔴 nếu tái phạm).
3. **Cập nhật vòng đời điểm yếu:** Cập nhật bộ đếm `1/2`, `2/2 → 🟢` cho 🟡 và `1/3 → 🟡`, `3/3 → 🟢` cho 🔴.
4. **Cập nhật chuỗi thăng hạng (`X/5`):** Chỉ cộng `+1` vào chuỗi khi bài đạt **≥ 85đ**, **0 lỗi Major**, và **0 lỗi 🔴 tái phạm**. Chỉ nâng nửa bậc khi đạt `5/5` + vượt Checkpoint.
5. **Xuất góp ý & lưu D1:**
   - Góp ý (`feedback`): dòng 1 khen cụ thể; **mỗi ý sửa lỗi 1 dòng riêng** (`<br>- ...`, KHÔNG gộp bằng `;`); dòng cuối `- **Sửa:** *...*` tự nhiên, sạch ký hiệu thô (`[...]`, `/`) để nút **🔊 Nghe (UK Nam)** đọc trôi chảy.
   - Ghi chú (`notes`): giữ **Mục 1 (Tổng quan)** gọn 2 dòng (có kèm trình độ + `Chuỗi lên <bậc kế>: X/5`); cập nhật đầy đủ Mục 4 (kèm ví dụ `❌ / ✅` và mẹo nhớ).

---

## 6. Nguyên tắc ra đề an toàn (Anti-Overload Protocol)
- **Tỷ lệ vàng:** **70% ôn lỗi & cụm đã học + 30% mở rộng 1–3 cụm mới** phù hợp bậc hiện tại.
- **Tăng tối đa 1 biến mỗi bài:** Chỉ tăng **1 thứ** (độ dài, HOẶC format mới, HOẶC 1 cấu trúc ngữ pháp mới) — không tăng dồn cùng lúc.
- **Phong cách tự nhiên:** Đề tiếng Việt và câu sửa tiếng Anh luôn tự nhiên, thực tế kiểu người bản xứ giao tiếp/làm việc hằng ngày — **KHÔNG** hàn lâm hay sách vở.
