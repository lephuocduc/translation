# Quy Chuẩn Chấm Bài, Ra Đề & Thăng Hạng Trình Độ Toàn Diện (CEFR A1 → C2)

> **Tài liệu chuẩn bắt buộc (Single Source of Truth)** cho hệ thống luyện dịch Việt – Anh (`translation-app`).
> Mọi phiên chấm bài, tính điểm, cập nhật `notes` trên Cloudflare D1 và ra đề mới **bắt buộc phải đối chiếu trực tiếp với tài liệu này** — đảm bảo 100% minh bạch, định lượng được, kiểm toán lại được từng điểm trừ, tuyệt đối không chấm cảm tính, không nâng trình độ ảo và không đẩy độ khó vượt sức học viên.

---

## Mục lục nhanh
1. [Hệ thống chấm điểm định lượng tuyệt đối (Thang 100 điểm)](#1-hệ-thống-chấm-điểm-định-lượng-tuyệt-đối-thang-100-điểm)
2. [Máy trạng thái Thăng hạng, Khóa bậc, Giảm tải & Chuyển tiếp mượt](#2-máy-trạng-thái-thăng-hạng-khóa-bậc-giảm-tải--chuyển-tiếp-mượt)
3. [Vòng đời Điểm yếu & Nhắc lại ngắt quãng (Weakness Lifecycle)](#3-vòng-đời-điểm-yếu--nhắc-lại-ngắt-quãng-weakness-lifecycle)
4. [Danh mục 36 bẫy dịch Việt → Anh kinh điển (Interference Catalog)](#4-danh-mục-36-bẫy-dịch-việt--anh-kinh-điển-interference-catalog)
5. [Bảng tra cứu nhanh & Lộ trình Từ vựng bắt buộc 10 bậc (`A1 → C2`)](#5-bảng-tra-cứu-nhanh--lộ-trình-từ-vựng-bắt-buộc-10-bậc-a1--c2)
6. [Ma trận giáo trình chuyên sâu đầy đủ 10 bậc (`A1 → C2`)](#6-ma-trận-giáo-trình-chuyên-sâu-đầy-đủ-10-bậc-a1--c2)
7. [5 Ví dụ tính điểm mẫu từng bước cho mọi trạng thái (Full Audit Trails)](#7-5-ví-dụ-tính-điểm-mẫu-từng-bước-cho-mọi-trạng-thái-full-audit-trails)
8. [Quy chuẩn Thiết kế Đề bài, Văn phong Tự nhiên, UI, TTS & Quy trình Vận hành D1](#8-quy-chuẩn-thiết-kế-đề-bài-văn-phong-tự-nhiên-ui-tts--quy-trình-vận-hành-d1)

---

## 1. Hệ thống chấm điểm định lượng tuyệt đối (Thang 100 điểm)

### Công thức tính điểm tường minh
Mỗi bài dịch bắt đầu ở **100 điểm**, trừ trực tiếp theo từng lỗi thực tế phát hiện được:

$$\text{Điểm cuối} = \max\Big(0,\; 100 - \min(35, \Delta_A) - \min(25, \Delta_B) - \min(25, \Delta_C) - \min(15, \Delta_D) - \min(10, P_{\text{🔴}})\Big)$$

Trong đó:
- $\Delta_A$: tổng điểm trừ nhóm **A — Ngữ pháp & Cấu trúc câu** (trần trừ **35đ**).
- $\Delta_B$: tổng điểm trừ nhóm **B — Độ chính xác & Đầy đủ ý** (trần trừ **25đ**).
- $\Delta_C$: tổng điểm trừ nhóm **C — Từ vựng, Collocation & Độ tự nhiên** (trần trừ **25đ**).
- $\Delta_D$: tổng điểm trừ nhóm **D — Chính tả, Dấu câu & Bố cục** (trần trừ **15đ**).
- $P_{\text{🔴}}$: phạt tái phạm điểm yếu đang ở trạng thái **🔴** (**-2đ / mỗi lỗi 🔴 tái phạm**, trần phạt **10đ/bài**).
- **Trần cứng thiếu nội dung:** Nếu bài làm bỏ trống hoặc dịch thiếu **> 30% số ý gốc**, điểm cuối bị giới hạn tối đa là **59/100đ** bất kể phần đã dịch đúng đến đâu.

---

### A. Nhóm Ngữ pháp & Cấu trúc câu (`G1–G8`) — Trần trừ tối đa **35 điểm**

| Mã | Nhóm lỗi & Biểu hiện con chi tiết | Mức độ | Trừ điểm | Ví dụ sai (`❌`) → Đúng (`✅`) | Phân định ranh giới (Disambiguation) |
| :-: | :--- | :-: | :-: | :--- | :--- |
| `G1` | **Vỡ cấu trúc mệnh đề cốt lõi:** Thiếu chủ ngữ, thiếu động từ chính, thiếu `to be` trước tính từ/`V-ing`, thừa `be`, nối 2 câu độc lập không có dấu câu lẫn liên từ (run-on sentence), hoặc lặp chủ ngữ (`My friend he...`). | **Major** | **-5đ** | `files increasing` → `files is growing`; `is much be easier` → `will be much easier`; `I happy` → `I am happy`; `We checked logs it failed` → `We checked the logs, and it failed` | Nếu nối 2 câu bằng **dấu phẩy** → dùng `P1 (-3đ)`. Nếu không có cả dấu phẩy lẫn liên từ → `G1 (-5đ)`. |
| `G2` | **Sai thì hoặc trượt thì:** Chọn sai khung thời gian so với ngữ cảnh (quá khứ/hiện tại/tương lai/hoàn thành), chia sai dạng quá khứ/phân từ (`goed`, `buyed`, `has went`), hoặc đang kể chuyện quá khứ bỗng trượt về hiện tại. | **Major** | **-4đ** | `Yesterday I go to work` → `went`; `It makes me feel relieved` (kể tuần trước) → `made`; `I live here since 2020` → `have lived` | Nếu chọn sai từ chỉ thời gian (`Last week` thay vì `This weekend`) làm đảo nghĩa → dùng `M1 (-6đ)`, không trừ `G2`. |
| `G3` | **Sai từ loại (`N / V / Adj / Adv`):** Dùng `V-ing` thay danh từ sau `each/every`, dùng danh từ làm tính từ hoặc động từ sai chuẩn, dùng tính từ thay trạng từ bổ nghĩa cho động từ, dùng động từ thay danh từ. | **Major** | **-4đ** | `after each deploying` → `after each release`; `automation tests` → `automated tests`; `manually backup` → `back up manually`; `and feedback` → `and give feedback`; `run smooth` → `run smoothly` | Nếu sai hẳn nghĩa của từ (`comfortable` thay vì `relieved`) → dùng `V1 (-4đ)`. Nếu đúng gốc từ nhưng sai loại từ → `G3 (-4đ)`. |
| `G4` | **Sai cấu trúc động từ, Bị động, Liên từ & Mệnh đề quan hệ:** Thiếu `be` trong câu bị động (`update deployed`), sai dạng động từ theo sau (`want + V`, `spend time + to V`, `prevent + O + V-ing` thiếu `from`), lặp cặp liên từ (`Although...but`, `Because...so`), dùng mệnh đề sau `Despite/Because of`, dùng sai đại từ quan hệ (`who/which/where/that`). | **Major** | **-4đ** | `update deployed` → `update was deployed`; `prevent issue happening` → `prevent the issue from happening`; `Although it rained, but...` → bỏ `but`; `Despite it is raining` → `Despite the rain` | Nếu câu bị vỡ hoàn toàn không có động từ chính → `G1 (-5đ)`. Nếu có khung câu nhưng sai công thức mẫu câu → `G4 (-4đ)`. |
| `G5` | **Sai hòa hợp chủ – vị (`S–V agreement`):** Quên `-s/-es` ngôi 3 số ít, chia sai `am/is/are/was/were/has/have`, chia sai động từ sau chủ ngữ `V-ing`, sau `everyone/nobody/each/there is-are`, hoặc chủ ngữ cụm danh từ dài (`The number of files are...`). | **Major** | **-3đ** | `Working from home help` → `helps`; `everyone want` → `wants`; `The number of uploads are growing` → `is growing`; `There is many issues` → `There are` | Chỉ dùng `G5` khi đã chọn đúng thì nhưng sai số ít/số nhiều ở động từ. Nếu sai luôn thì → `G2 (-4đ)`. |
| `G6` | **Sai trật tự từ:** Chen trạng từ giữa động từ và tân ngữ (`V + Adv + O`), đảo `still + be`, đảo thứ–buổi (`morning Friday`), đặt `I` trước người khác (`I and my friends`), đảo vị trí tính từ cơ bản hoặc trạng từ tần suất (`I go always`). | **Minor** | **-2đ** | `understand more the lesson` → `understand the lesson better`; `still was excited` → `was still excited`; `on morning Friday` → `on Friday morning`; `I and some friends` → `some friends and I` | Chỉ tính `G6` nếu người đọc vẫn hiểu ý ngay. Nếu đảo trật tự làm vỡ nghĩa hoàn toàn → `G1 (-5đ)`. |
| `G7` | **Sai giới từ:** Thiếu giới từ bắt buộc (`listen music`), thừa giới từ (`on last Friday`, `at there`, `discuss about`), hoặc chọn sai giới từ đi kèm động từ/tính từ/danh từ/thời gian/nơi chốn (`experience on`, `depend of`, `in Sunday`). | **Minor** | **-2đ** | `listen music` → `listen to music`; `on last Friday` → `Last Friday`; `at there` → `There`; `experience on IT` → `in IT`; `compatible to` → `with` | Nếu thiếu `to` trong cấu trúc `want to V` / thiếu `from` trong `prevent O from V-ing` (mẫu động từ cốt lõi) → `G4 (-4đ)`. |
| `G8` | **Sai mạo từ (`a / an / the / Ø`) hoặc Số ít / Số nhiều:** Thiếu `a/an/the` trước danh từ đếm được số ít, thừa `the` trước nhãn định danh (`the Option 2`, `the Step 3`) hoặc danh từ chung chung, đếm sai danh từ không đếm được (`informations`, `feedbacks`, `experiences` khi chỉ kinh nghiệm nghề). | **Minor** | **-2đ** | `at office` → `at the office`; `the Option 2` → `Option 2`; `many feedbacks` → `a lot of feedback`; `server system` (nói chung) → `server systems`; `a apple` → `an apple` | Nếu sai số ít/nhiều ở danh từ kéo theo động từ chia sai theo danh từ đó → chỉ trừ `G8`, áp dụng **Quy tắc lỗi kéo theo** (không phạt kép `G5`). |

---

### B. Nhóm Độ chính xác & Đầy đủ ý (`M1–M3`) — Trần trừ tối đa **25 điểm**

| Mã | Nhóm lỗi & Biểu hiện con chi tiết | Mức độ | Trừ điểm | Ví dụ sai (`❌`) → Đúng (`✅`) | Phân định ranh giới (Disambiguation) |
| :-: | :--- | :-: | :-: | :--- | :--- |
| `M1` | **Đảo ngược / Sai lệch thông điệp gốc:** Nhầm mốc thời gian (`Last week` ↔ `This weekend`), nhầm đại từ/chủ thể (`I` ↔ `we`, `me` ↔ `us`), đảo chiều phủ định/khẳng định, sai con số/deadline (`by tomorrow morning` ↔ `afternoon`), sai logic liên kết (`By the way` ↔ `However`, `so` ↔ `but`). | **Major** | **-6đ** | `Last week` (đề: cuối tuần này) → `This weekend`; `before next afternoon` → `by tomorrow afternoon`; `By the way` (đề: Tuy nhiên) → `However` | Đây là lỗi nặng nhất vì truyền đạt sai thông tin thực tế (rất nguy hiểm trong công việc). |
| `M2` | **Bỏ sót vế câu / ý chính / để nguyên từ tiếng Việt:** Bỏ mất 1 hành động chính, 1 điều kiện, 1 lý do, 1 đối tượng quan trọng, hoặc để nguyên từ tiếng Việt chưa dịch sang tiếng Anh. | **Major** | **-5đ** | Đề có "sau mỗi lần nâng cấp" nhưng bản dịch bỏ hẳn cụm này; hoặc bỏ sót "xem phim" trong chuỗi hành động. | Nếu sót > 30% tổng số ý của đề → áp dụng thêm trần cứng tối đa `59/100đ`. |
| `M3` | **Bỏ sót hoặc thêm nhẹ chi tiết phụ:** Sót trạng từ mức độ/bổ nghĩa phụ (`hơn` → `over`, `ban đầu` → `initially`, `tạm thời` → `temporarily`, `khá` → `pretty`, `bảo mật` → `security`) nhưng không làm đảo nghĩa câu chính. | **Minor** | **-2đ** | Đề "hơn 10 năm" nhưng chỉ dịch `10 years` (thiếu `over`); đề "lỗi bảo mật" nhưng chỉ dịch `bugs` (thiếu `security`). | Nếu thiếu từ phụ nhưng làm đổi ý cốt lõi (VD: sót `không`, `chưa`, `chỉ`, `tối đa`) → nâng lên `M1 (-6đ)`. |

---

### C. Nhóm Từ vựng, Collocation & Độ tự nhiên (`V1–V3`) — Trần trừ tối đa **25 điểm**

| Mã | Nhóm lỗi & Biểu hiện con chi tiết | Mức độ | Trừ điểm | Ví dụ sai (`❌`) → Đúng (`✅`) | Phân định ranh giới (Disambiguation) |
| :-: | :--- | :-: | :-: | :--- | :--- |
| `V1` | **Dùng sai từ / Dịch sát chữ gây hiểu nhầm hoặc vô nghĩa:** Ghép từ không tồn tại trong tiếng Anh (`a coffee tea`), chọn sai từ vựng cốt lõi (`comfortable` thay vì `relieved`, `occuring to users` thay vì `affecting users`, `introduce us how to` thay vì `show/guide us how to`, `open the light` thay vì `turn on the light`). | **Major** | **-4đ** | `a coffee tea` → `a cup of coffee`; `comfortable` (nhẹ nhõm) → `relieved`; `open the server` → `start / spin up the server`; `make a photo` → `take a photo` | Nếu người bản xứ hiểu ngay nhưng thấy chưa mượt → `V3 (-2đ)`. Nếu gây khựng mạnh, hiểu nhầm hoặc vô nghĩa → `V1 (-4đ)`. |
| `V2` | **Sai văn phong / Sắc thái ngữ cảnh (Register):** Quá suồng sã trong Email khách hàng/sếp (`Hey bro`, `gonna`, `fix it asap plz` trong thông báo chính thức), hoặc quá hàn lâm/cứng nhắc như bài luận học thuật trong tin nhắn Slack/bạn bè (`Furthermore`, `Utilize`, `Commence`, `I hereby inform you`). | **Minor** | **-3đ** | Dùng `Furthermore, we must utilize...` trong tin nhắn Slack nội bộ; hoặc dùng `Gonna rollback now lol` trong Email gửi khách hàng. | Bắt đầu siết nhẹ từ `B1+` và siết chặt từ `B2` trở lên. Ở `A1–A2`, chỉ nhắc nhở (0đ trừ) trừ khi quá lệch nghĩa. |
| `V3` | **Chưa tự nhiên / Lệch Collocation / Lặp nghĩa (Redundancy):** Người bản xứ hiểu được nhưng sẽ không nói như vậy; lặp nghĩa (`cause is due to`, `return back`, `repeat again`); dùng `as` liệt kê thay `like`; dùng sở hữu `of` cồng kềnh thay danh từ ghép (`the reply of customer` → `customer feedback`). | **Minor** | **-2đ** | `root cause is due to` → `root cause was`; `as S3/R2` → `like S3 or R2`; `watch phone` → `scroll on my phone`; `heavy traffic` vs `big traffic` (`big traffic` → `heavy traffic`) | Chỉ trừ `V3` cho lỗi collocation rõ ràng phù hợp bậc hiện tại; không trừ `V3` kiểu "bắt bẻ nâng cấp lên C1" với học viên `A1–B1`. |

---

### D. Nhóm Chính tả, Dấu câu & Bố cục (`P1–P4`) — Trần trừ tối đa **15 điểm**

| Mã | Nhóm lỗi & Biểu hiện con chi tiết | Mức độ | Trừ điểm | Ví dụ sai (`❌`) → Đúng (`✅`) | Phân định ranh giới (Disambiguation) |
| :-: | :--- | :-: | :-: | :--- | :--- |
| `P1` | **Comma Splice (Nối 2 mệnh đề độc lập chỉ bằng dấu phẩy):** Không dùng dấu chấm, dấu chấm phẩy, liên từ (`and/but/so`) hoặc mệnh đề quan hệ (`, which...`). | **Major** | **-3đ** | `We have to back up manually, it's time-consuming.` → `..., which is pretty time-consuming.` hoặc tách 2 câu bằng dấu `.` | Ở bậc `A1–A2`: tính **Minor (-2đ)** (nhắc nhở sửa thói quen). Từ **`B1` trở lên**: bắt buộc tính **Major (-3đ)**. |
| `P2` | **Lỗi chính tả (Spelling / Typo):** Gõ sai mặt chữ từ thông dụng hoặc thuật ngữ chuyên ngành (`refered`, `interupting`, `completedly`, `prosotion`, `mange`, `lession`, `unnecessarry`, `seperate`, `enviroment`, `recieve`). | **Minor** | **-2đ** | `prosotion` → `proposal`; `mange` → `manage`; `lession` → `lesson`; `interupting` → `interrupting` | Nếu gõ sai thành **1 từ khác có nghĩa làm lệch ý** (VD: `from` ↔ `form`, `live` ↔ `life`, `their` ↔ `there`) vẫn chấm `P2 (-2đ)` nếu ngữ cảnh rõ là typo, hoặc `G3/V1` nếu lặp hệ thống. |
| `P3` | **Sai bố cục Format:** Đề yêu cầu Email / Slack nhiều lượt / Mini-RFC có gạch đầu dòng / Runbook theo bước / Hội thoại 2 người nhưng dồn tất cả thành 1 khối văn bản không ngắt dòng/lời chào/kết. | **Minor** | **-2đ** | Dồn cả lời chào `Hi team,`, nội dung chính, danh sách Option 1/2 và `Thanks,` vào chung 1 dòng duy nhất. | Chỉ áp dụng khi đề bài có cấu trúc format nhiều phần rõ ràng. |
| `P4` | **Viết hoa & Dấu câu cơ bản:** Viết hoa từ thường giữa câu (`Every Morning`, `Listen`), quên viết hoa đầu câu / đại từ `I` / tên riêng / thứ-tháng, thiếu dấu `.` / `?` cuối câu, đặt khoảng trắng trước dấu phẩy/chấm (`hello ,`). | **Minor** | **-1đ** | `Every Morning i listen music` → `Every morning, I listen to music.`; thiếu dấu `?` ở câu hỏi. | Nhiều lỗi `P4` cùng loại trong 1 bài áp dụng Quy tắc lặp 50% (xem Audit Rule #2). |

---

### E. 10 Quy tắc xử lý tình huống biên (Audit Rules)

1. **Phạt lỗi lặp lại (`Anti-Habit Penalty`):** Mọi lỗi đang nằm ở trạng thái **🔴 (đã lặp ≥ 2 bài)** nếu tiếp tục sai trong bài mới:
   - Trừ điểm theo mã gốc (`G/M/V/P`) **CỘNG THÊM `-2đ` phạt tái phạm** (tổng phạt tái phạm tối đa `-10đ/bài`).
   - **Tự động reset `streak = 0/5`** và loại bài đó khỏi chuỗi thăng hạng (dù tổng điểm cuối vẫn `≥ 85đ`).
2. **Cùng 1 lỗi lặp nhiều lần trong CÙNG 1 bài:**
   - Lần xuất hiện đầu tiên: trừ **100%** số điểm của mã lỗi.
   - Mỗi lần lặp y hệt tiếp theo trong cùng bài: trừ **50% làm tròn lên** (VD: `-2đ` → `-1đ`; `-3đ` → `-2đ`; `-4đ` → `-2đ`; `-5đ` → `-3đ`), tối đa không vượt quá trần nhóm.
   - Riêng mã `P4` (`-1đ`): lặp cùng 1 kiểu lỗi viết hoa hoặc dấu câu nhiều lần trong cùng 1 bài chỉ trừ tối đa **`-2đ`** để không trừ dồn từng chữ rời rạc.
   - *Lưu ý:* Về mặt phân loại `Major / Hard Blocker`, mọi lần xuất hiện đều được ghi nhận đầy đủ trong phản hồi.
3. **Lỗi kép trên cùng 1 cụm từ (No Double-Counting):**
   - Nếu 1 cụm từ sai đồng thời 2 yếu tố (VD: `after each expanding` vừa sai từ loại `G3`, vừa gượng `V3`), **chỉ trừ 1 mã lỗi nặng nhất** (`G3 -4đ`).
4. **Quy tắc Lỗi kéo theo (Cascading Error Rule):**
   - Nếu 1 lỗi gốc ở từ trước kéo theo biến dạng ở từ ngay sau (VD: học viên viết `a good advices` sai đếm được ở `advices` kéo theo thừa `a`), chỉ tính **1 lỗi gốc `G8 (-2đ)`**, không tách thành 2 lỗi trừ kép.
5. **Chính sách công nhận cách dịch tương đương (Equivalence Policy):**
   - **TUYỆT ĐỐI KHÔNG trừ điểm** khi học viên dịch khác đáp án mẫu nhưng đúng ngữ pháp, đúng nghĩa và tự nhiên kiểu bản xứ:
     - Đồng nghĩa tự nhiên: `keep ... from crashing` = `prevent ... from crashing`; `a bit` = `a little`; `sort out` = `fix / resolve`; `pretty slow` = `quite slow`.
     - Dạng viết tắt tự nhiên: `I'm`, `we're`, `don't`, `won't`, `I'd suggest` hoàn toàn hợp lệ (và được khuyến khích cho phong cách tự nhiên).
     - Chính tả UK vs US: `optimise/optimize`, `colour/color`, `favour/favor`, `organise/organize` đều hợp lệ miễn **nhất quán trong cùng 1 bài** (ưu tiên UK cho giọng đọc Daniel UK, nhưng không trừ điểm nếu học viên dùng nhất quán US).
     - Dấu phẩy Oxford (`A, B, and C` hay `A, B and C`): cả hai đều hợp lệ.
6. **Chưa dịch / Dịch thiếu / Để nguyên tiếng Việt:**
   - Mỗi từ/cụm bỏ trống hoặc để nguyên tiếng Việt = `M2 (-5đ)`.
   - Nếu tổng lượng nội dung bị bỏ sót **> 30% số ý đề bài**: khóa trần điểm tối đa **59/100đ**, không cộng chuỗi.
7. **Thuật ngữ IT, Tên riêng, Số liệu & Viết tắt:**
   - Giữ nguyên chuẩn quốc tế cho viết tắt IT (`API`, `DB`, `SQL`, `CPU`, `RAM`, `PR`, `CI/CD`, `S3`, `R2`, `DNS`, `SSL`, `HTTP 500`, `v2.4`) — không bắt dịch sang chữ dài.
   - Đánh sai chính tả viết hoa thuật ngữ phổ thông (VD: `api` viết thường trong tài liệu chính thức) chỉ nhắc nhẹ ở bậc dưới `B2`, trừ `P4 (-1đ)` từ `B2` trở lên.
8. **Chấm theo đúng bậc hiện tại (Level-Calibrated Strictness):**
   - Không phạt các tiêu chuẩn vượt bậc (VD: không trừ `V2` ở bậc `A1`, không trừ `P1` thành Major ở bậc `A1–A2`, không đòi đảo ngữ C1 ở bậc `B1+`).
   - Ngược lại, các cấu trúc **thuộc bậc thấp hơn hoặc bậc hiện tại** phải chấm nghiêm đúng bảng điểm.
9. **Dấu vết kiểm toán minh bạch:**
   - Mọi điểm số cuối cùng phải khớp chính xác với danh sách lỗi đã liệt kê trong `feedback` (mỗi lỗi ghi rõ nguyên nhân + cách sửa tự nhiên).
10. **Bảng quy đổi thang điểm 6 dải:**
    - **95 – 100đ:** Xuất sắc toàn diện (sát chuẩn bản xứ của bậc hiện tại).
    - **90 – 94đ:** Rất tốt (đủ chuẩn thăng hạng kể cả ở bậc cao `B2+ / C1` nếu `0 Major`, `0 🔴`, `0 🚫`).
    - **85 – 89đ:** Tốt — Đạt chuẩn thăng hạng bậc `A1 – B1+` *(khi đồng thời thỏa `0 Major`, `0 🔴`, `0 🚫`)*.
    - **75 – 84đ:** Đạt yêu cầu cơ bản bậc hiện tại (hiểu đúng ý, giao tiếp được, nhưng chưa đủ chắc để thăng hạng).
    - **65 – 74đ:** Chưa vững nền bậc hiện tại (cần ôn chắc lại, khóa chuỗi).
    - **< 65đ:** Quá sức hoặc mất tập trung nặng (khóa chuỗi, kích hoạt cơ chế theo dõi giảm tải).

---

## 2. Máy trạng thái Thăng hạng, Khóa bậc, Giảm tải & Chuyển tiếp mượt

### A. Thứ tự 10 bậc cố định (Tuyệt đối KHÔNG nhảy cóc)
`A1` → `A1+` → `A2` → `A2+` → `B1` → `B1+` → `B2` → `B2+` → `C1` → `C2`

- **Nguyên tắc chống nâng trình ảo:** Mỗi bước tiến chỉ được tăng **tối đa nửa bậc** (1 nấc trong chuỗi 10 bậc trên) và yêu cầu tối thiểu **5 bài đạt chuẩn liên tiếp** tại bậc hiện tại. Không bao giờ nhảy từ `A1` thẳng lên `A2` hay từ `B1+` thẳng lên `B2+` chỉ vì 1–2 bài làm tốt.

### B. 4 Trạng thái vận hành của học viên (Operational States)
Mỗi học viên tại mọi thời điểm chỉ nằm ở đúng **1 trong 4 trạng thái**:
1. **`NORMAL` (Bình thường):** Tích lũy chuỗi `streak: 0/5 → 4/5`, đề theo đúng tỷ lệ `70% ôn / 30% mới`.
2. **`CHECKPOINT` (Thi cổng thăng hạng):** Tự động kích hoạt ngay khi học viên đạt **`streak = 4/5`**. Bài kế tiếp là **Bài Checkpoint (bài thứ 5)** quyết định lên nửa bậc.
3. **`RAMP_UP` (Chuyển tiếp mượt — 2 bài đầu bậc mới):** Tự động kích hoạt ngay sau khi đậu Checkpoint lên nửa bậc mới. Giúp học viên **không bị sốc độ khó**.
   - **Bài Ramp-up #1:** Độ dài ở cận dưới bậc mới (chỉ nhỉnh hơn bậc cũ tối đa 10–15%), dùng format quen thuộc nhất, tỷ lệ **`80% ôn bậc cũ / 20% mới`** (chỉ đưa vào đúng 1 cấu trúc mới).
   - **Bài Ramp-up #2:** Độ dài chuẩn mức thấp–trung bình của bậc mới, đổi sang format thứ 2, tỷ lệ **`75% ôn / 25% mới`** (đưa thêm 1 cấu trúc mới).
   - Sau 2 bài Ramp-up → tự động chuyển về `NORMAL`. *(Nếu làm đạt chuẩn trong 2 bài Ramp-up vẫn được cộng `streak` bình thường; nếu chỉ đạt `70–84đ` thì giữ `streak = 0/5` nhưng chưa vội đẩy vào `EASE_OFF`.)*
4. **`EASE_OFF` (Giảm tải khẩn cấp):** Bảo vệ tâm lý & nền tảng khi học viên bị quá sức.
   - Đề giảm **15–20% độ dài**, tỷ lệ **`85% ôn cũ / 15% mới`**, giữ format quen thuộc, tạm dừng tăng `streak`.
   - **Điều kiện thoát `EASE_OFF`:** Đạt **2 bài liên tiếp ≥ 78đ và ≤ 1 Major** (0 lỗi 🔴 tái phạm) → quay về `NORMAL` với `streak = 0/5`.

### C. Bảng chuyển trạng thái toàn phần (Full State Transition Matrix)

| Trạng thái hiện tại | Kết quả bài vừa chấm | Cập nhật `streak` | Trạng thái mới | Điều chỉnh đề bài tiếp theo |
| :--- | :--- | :---: | :---: | :--- |
| `NORMAL` (`0/5 → 2/5`) | **Đạt chuẩn bậc** (`≥ ngưỡng`, `0 Major`, `0 🔴`, `0 🚫`) | `streak + 1` | `NORMAL` | Giữ đúng bậc, xoay format, tỷ lệ `70/30`. |
| `NORMAL` (`3/5`) | **Đạt chuẩn bậc** (`≥ ngưỡng`, `0 Major`, `0 🔴`, `0 🚫`) | **`4/5`** | **`CHECKPOINT`** | Soạn **Bài Checkpoint thứ 5** (khác format bài 4, gài ≥ 3 lỗi cũ + đủ tiêu chí bậc). |
| `NORMAL` | **Cận chuẩn:** `75–84đ` (hoặc `≥ ngưỡng` nhưng dính đúng `1 Major` không phải 🔴), `0 🔴`, `0 🚫` | **`max(0, streak - 1)`** | `NORMAL` | Giữ bậc, gài ôn lại đúng loại lỗi vừa mắc (`75/25`). |
| `NORMAL` | **Chưa đạt:** `< 75đ` **HOẶC** `≥ 2 Major` **HOẶC** tái phạm bất kỳ `🔴` **HOẶC** dính `🚫` | **Reset `0/5`** | `NORMAL` *(Khóa bậc)* | Khóa bậc; nếu lặp `🔴` 2 bài liên tiếp thì ưu tiên 2 bài tới sửa dứt điểm lỗi đó. |
| `NORMAL` | **Quá tải cấp 1:** 2 bài liên tiếp `< 70đ` **HOẶC** 1 bài `< 65đ` kèm `≥ 3 Major` | **Reset `0/5`** | **`EASE_OFF`** | Giảm 15–20% độ dài, tỷ lệ `85% ôn / 15% mới`, giữ format dễ. |
| `NORMAL` / `EASE_OFF` | **Quá tải cấp 2:** **3 bài liên tiếp `< 65đ`** **HOẶC** ở `EASE_OFF` quá 3 bài vẫn chưa thoát | **Reset `0/5`** | **Lùi nửa bậc (`STEP_DOWN`) → `NORMAL`** | Lùi 1 nấc (không dưới `A1`) để xây lại nền vững, giữ danh sách `🔴` để xử lý triệt để. |
| `CHECKPOINT` (`4/5`) | **ĐẬU CẢ 8 CỔNG** (xem Mục 2D bên dưới) | **Nâng nửa bậc**, reset `0/5` | **`RAMP_UP` (1/2)** | Sang bậc mới với **Bài Ramp-up #1** (`80/20`, cận dưới độ dài, format quen). |
| `CHECKPOINT` (`4/5`) | **Hụt nhẹ:** `75–84đ` hoặc dính `1 Major` không phải 🔴, `0 🔴`, `0 🚫` | **Lùi `3/5`** | `NORMAL` | Ôn đúng lỗi vừa hụt; đạt lại 1 bài thường lên `4/5` rồi thi Checkpoint format khác. |
| `CHECKPOINT` (`4/5`) | **Rớt nặng:** `< 75đ` hoặc tái phạm `🔴` hoặc dính `🚫` | **Reset `0/5`** | `NORMAL` *(Khóa bậc)* | Khóa bậc hiện tại, xử lý sạch `🔴` và `🚫` trước khi tích lại chuỗi. |
| `RAMP_UP` (`1/2 → 2/2`) | **Đạt chuẩn bậc mới** | `streak + 1` | `RAMP_UP (2/2)` → `NORMAL` | Chuyển dần từ `80/20` → `75/25` → `70/30`. |
| `RAMP_UP` (`1/2 → 2/2`) | **Chưa đạt (`70–84đ`)** | Giữ `0/5` | Tiếp tục `RAMP_UP` / `NORMAL` | Không đẩy ngay vào `EASE_OFF` (cho phép thích nghi), ôn lại điểm yếu bậc mới. |
| `RAMP_UP` (`1/2 → 2/2`) | **Rất yếu (`< 65đ` kèm `≥ 3 Major`) ở cả 2 bài Ramp-up** | Reset `0/5` | **`EASE_OFF`** (hoặc quay lại bậc cũ nếu 3 bài `< 65đ`) | Giảm tải ngay để không bị ngợp. |
| `EASE_OFF` | **Đạt ≥ 78đ và ≤ 1 Major và `0 🔴`** (lần 1 → lần 2 liên tiếp) | `0/5` | Lần 1: giữ `EASE_OFF` · Lần 2: **`NORMAL`** | Khi thoát `EASE_OFF`, quay lại nhịp chuẩn `70/30` của bậc hiện tại. |
| **Nghỉ dài ≥ 14 ngày** | **Bài Khởi động (Warm-up)** | Đạt chuẩn: `+1` · Chưa đạt: giữ nguyên `streak` | Giữ trạng thái trước đó | Bài đầu quay lại giảm 15% độ dài, tập trung nhắc nhớ `🔴/🟡` cũ, không phạt lùi chuỗi. |

### D. 8 Cổng bắt buộc để chính thức NÂNG NỬA BẬC (All 8 MUST Pass)
Chỉ được phép nâng trình độ lên 1 nấc kế tiếp khi thỏa **ĐỒNG THỜI cả 8 cổng sau**:

1. **Cổng 1 — Chuỗi ổn định (`5/5`):** Đạt **5 bài liên tiếp** đạt ngưỡng điểm tối thiểu của bậc hiện tại (`≥ 85đ` cho A1–B1+; `≥ 88đ` cho B2; `≥ 90đ` cho B2+–C1).
2. **Cổng 2 — Điểm trung bình chuỗi:** Trung bình cộng 5 bài trong chuỗi đạt **≥ ngưỡng trung bình của bậc** (xem Mục 5 — VD: `≥ 88đ` cho A1–B1+, `≥ 90đ` cho B2, `≥ 92đ` cho B2+–C1).
3. **Cổng 3 — Sạch lỗi dai dẳng (`0 🔴`):** Tổng số điểm yếu đang ở trạng thái **🔴 = `0`**.
4. **Cổng 4 — Không dính Điều kiện chặn (`0 🚫`):** Tuyệt đối `0` lần vi phạm bất kỳ Hard Blocker nào của bậc hiện tại trong ít nhất **3 bài gần nhất** (và `0` trong bài Checkpoint).
5. **Cổng 5 — Cân bằng 4 nhóm điểm (No Lopsided Promotion):** Không có nhóm điểm nào (`A / B / C / D` trong Mục 5) bị trừ vượt trần cho phép của bậc ở bài đạt chuẩn & bài Checkpoint (VD: không được tính đạt chuẩn nếu tổng 86đ nhưng trừ hết 14đ vào riêng Ngữ pháp `A`).
6. **Cổng 6 — Đa dạng Format:** Trong chuỗi 5 bài phải hoàn thành tối thiểu:
   - **`≥ 2` format khác nhau** đối với `A1, A1+, A2`.
   - **`≥ 3` format khác nhau** đối với `A2+, B1, B1+, B2, B2+`.
   - **`≥ 4` format khác nhau** đối với `C1, C2`.
7. **Cổng 7 — Đậu Bài Checkpoint (bài thứ 5):** Là bài tổng hợp có format khác bài thứ 4, gài chủ đích **≥ 3 lỗi cũ học viên từng mắc** + toàn bộ cấu trúc trọng tâm của bậc, đạt ngưỡng điểm của bậc, **`0 Major`**, **`0 🔴`**, **`0 🚫`**.
8. **Cổng 8 — Độ phủ Từ vựng & Chủ đề (`Lexical Breadth Gate`):** Chuỗi 5 bài **KHÔNG ĐƯỢC** chỉ lặp đi lặp lại cùng 1 nhóm từ vựng/chủ đề quen (VD: cứ xoay quanh `coffee shop, delicious lunch, Saturday morning`). Phải thỏa đồng thời:
   - Phủ tối thiểu **số chủ đề chuyển tiếp mềm** theo bảng Mục 5B (`≥ 2–3 chủ đề` cho A1; `≥ 3 chủ đề` cho A1+–A2; `≥ 4 chủ đề` cho A2+–B2+; `≥ 5 chủ đề` cho C1–C2).
   - Dùng đúng chủ động tối thiểu số từ/cụm mới của bậc hiện tại (`A1: 6–10 từ`, `A1+: 10–12`, `A2: 12–15`, ..., xem Mục 5B), và đạt **0 lỗi `V1` (dùng sai nghĩa từ)** trong 2 bài cuối của chuỗi.

---

## 3. Vòng đời Điểm yếu & Nhắc lại ngắt quãng (Weakness Lifecycle)

### A. Quy tắc định danh & gom nhóm (Canonical Grouping)
- Mỗi dòng trong Mục 4 (*Điểm yếu cần khắc phục*) của `notes` đại diện cho **1 quy tắc gốc hoặc 1 thói quen sai cụ thể**, không tách lẻ vụn vặt cùng 1 quy tắc thành nhiều mục.
  - *Đúng:* Gom `after each expanding` + `before each deploying` thành 1 mục: **`each / every + danh từ số ít (không dùng V-ing)`**.
  - *Sai:* Tách thành 2 mục riêng `each expanding` và `each deploying`.

### B. Vòng đời trạng thái & Quy tắc Active-Test
Mọi điểm yếu bắt buộc ghi kèm nhãn trạng thái và bộ đếm:

1. **🟡 Mới xuất hiện — `🟡 (0/2)`:**
   - Phát sinh khi 1 lỗi xuất hiện lần đầu ở một bài chấm.
   - Đúng lần 1 *(ở bài thực sự có kiểm tra cấu trúc đó)* → **`🟡 (1/2)`**.
   - Đúng lần 2 liên tiếp *(ở bài thực sự có kiểm tra cấu trúc đó)* → **Tốt nghiệp (`🟢`)**: xóa khỏi Mục 4 (*Điểm yếu*) và chuyển lên Mục 3 (*Đã vững*).
   - Sai lại ở bất kỳ bài nào khi đang ở `🟡 (0/2)` hoặc `🟡 (1/2)` → **nâng cảnh báo lên `🔴 (0/3)`**.

2. **🔴 Lỗi lặp lại dai dẳng — `🔴 (0/3)`:**
   - Phát sinh khi sai từ **2 bài trở lên** ở cùng 1 điểm yếu.
   - Khi đang ở **`🔴 (0/3)`**: bị tính **Phạt tái phạm `-2đ`** nếu sai lại và **KHÓA cổng thăng hạng**.
   - Đúng lần 1 *(ở bài có kiểm tra cấu trúc đó)* → hạ nhãn theo dõi xuống **`🟡 (1/3)`** *(vẫn nằm trong Mục Điểm yếu; không còn phạt `-2đ`, nhưng chưa tốt nghiệp)*.
   - Đúng lần 2 liên tiếp *(ở bài có kiểm tra)* → **`🟡 (2/3)`**.
   - Đúng lần 3 liên tiếp *(ở ngữ cảnh / format khác nhau)* → **Tốt nghiệp (`🟢`)**: xóa khỏi Mục 4 và chuyển lên Mục 3.
   - Sai lại ở **bất kỳ bước nào** (`0/3`, `1/3` hay `2/3`) → **reset lập tức về `🔴 (0/3)`** và **reset `streak = 0/5`**.

3. **Quy tắc Không tặng điểm ảo (`Active-Test Requirement`):**
   - **CHỈ ĐƯỢC cộng `+1`** vào `(X/2)` hoặc `(X/3)` nếu đề bài vừa chấm **thực sự có chứa tình huống buộc học viên sử dụng cấu trúc đó** và học viên dịch đúng.
   - Nếu bài vừa chấm không kiểm tra điểm yếu đó → **giữ nguyên bộ đếm** (không cộng, không trừ).

4. **Kiểm tra duy trì ngắt quãng (`Spaced Verification` cho kỹ năng đã `🟢`):**
   - Sau khi 1 lỗi đã tốt nghiệp lên `🟢`, sau **5–8 bài** cần gài ẩn lại 1 lần trong đề mới để kiểm chứng trí nhớ dài hạn.
   - Nếu vẫn làm đúng → giữ `🟢` vững chắc.
   - Nếu tái phát 1 lần → mở lại ở **`🟡 (0/2)`**; nếu tái phát tiếp → nâng lại **`🔴 (0/3)`**.

### C. Giới hạn hàng đợi chống quá tải (Cognitive Load Cap)
- Mục 4 (*Điểm yếu*) hiển thị **tối đa 8 mục đang hoạt động**, luôn sắp xếp theo thứ tự ưu tiên: toàn bộ **`🔴`** đứng trước, theo sau là **`🟡`** mới nhất.
- Mỗi đề bài mới chỉ gài chủ đích tối đa **3–4 mục tiêu ôn tập** (`1–2 🔴` + `1–2 🟡`) để học viên tập trung sửa dứt điểm thay vì bị dàn trải.

---

## 4. Danh mục 36 bẫy dịch Việt → Anh kinh điển (Interference Catalog)

### Nhóm 1: Thì, Thể & Động từ `to be` (#1–#6)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 1 | "Tệp đang tăng lên" (bỏ `be`) | `the number of files increasing` | `the number of files is growing` | `G1` | `A2` |
| 2 | "Trời lạnh / Tôi vui" (bỏ `be`) | `Today very cold` / `I very happy` | `It's really cold today` / `I'm really happy` | `G1` | `A1+` |
| 3 | "Sẽ dễ hơn nhiều" (thừa `be`) | `it is much be easier` | `it will be much easier` | `G1` | `B1` |
| 4 | Kể chuyện quá khứ nhưng không lùi thì | `Last week I go out and meet friends` | `Last week I went out and met some friends` | `G2` | `A2` |
| 5 | "Tôi sống ở đây từ 2020" (dùng hiện tại đơn) | `I live here since 2020` | `I've lived here since 2020` | `G2` | `A2+` |
| 6 | "Gần đây ổ đĩa đang đầy dần" (sai thì) | `Recently the disk fills up` | `Recently, the disk has been filling up` | `G2` | `B1+` |

### Nhóm 2: Cấu trúc động từ, Bị động & Liên từ (#7–#12)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 7 | "Mặc dù... nhưng..." | `Although it rained, but we went out` | `Although it rained, we still went out` | `G4` | `A2+` |
| 8 | "Vì... nên..." | `Because it was slow, so we restarted it` | `Because it was slow, we restarted it` | `G4` | `A2+` |
| 9 | "Mặc dù trời đang mưa" (dùng mệnh đề sau `Despite`) | `Despite it is raining` | `Despite the rain` / `Even though it's raining` | `G4` | `B1+` |
| 10 | "Bản cập nhật đã triển khai" (quên `be` bị động) | `The update deployed last night` | `The update was deployed last night` | `G4` | `B1` |
| 11 | "Dành 2 tiếng để dọn nhà" | `spend 2 hours to clean the house` | `spend 2 hours cleaning the house` | `G4` | `A2` |
| 12 | "Ngăn lỗi xảy ra" (quên `from`) | `prevent the issue happening` | `prevent the issue from happening` | `G4` | `B1+` |

### Nhóm 3: Từ loại, Danh từ đếm được & Mạo từ (#13–#18)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 13 | "Sau mỗi lần triển khai/mở rộng" | `after each deploying / expanding` | `after each release / upgrade` | `G3` | `B1+` |
| 14 | "Kiểm thử tự động" (danh từ làm tính từ) | `automation tests` / `automation backup` | `automated tests` / `automated backups` | `G3` | `B1+` |
| 15 | "Sao lưu thủ công" / "và góp ý" | `manually backup`, `and feedback` | `back up manually`, `and give feedback` | `G3` | `B1+` |
| 16 | Chủ ngữ `V-ing` chia động từ số nhiều | `Working from home help me save time` | `Working from home helps me save time` | `G5` | `A2+` |
| 17 | Thêm `-s` cho danh từ không đếm được | `many informations / advices / feedbacks` | `a lot of information / advice / feedback` | `G8` | `B1` |
| 18 | Thừa `the` trước nhãn đánh số | `the Option 2`, `the Step 3`, `the Solution 1` | `Option 2`, `Step 3`, `Solution 1` | `G8` | `B1+` |

### Nhóm 4: Giới từ & Trật tự từ (#19–#24)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 19 | Thêm `on/in` trước `this / last / next` | `on last Friday`, `in this weekend` | `Last Friday`, `This weekend` | `G7` | `A2` |
| 20 | "Ở đó" | `At there, we had lunch` | `There, we had lunch` | `G7` | `A2+` |
| 21 | "Nghe nhạc" / "Thảo luận về" / "Kinh nghiệm về" | `listen music`, `discuss about`, `experience on` | `listen to music`, `discuss`, `experience in` | `G7` | `A2 / B1` |
| 22 | Đặt `I` trước người khác | `I and some friends went out` | `Some friends and I went out` | `G6` | `B1` |
| 23 | Đảo thứ–buổi / đảo `still + be` | `on morning Friday`, `still was excited` | `on Friday morning`, `was still excited` | `G6` | `B1` |
| 24 | Chen trạng từ giữa `V` và `O` | `understand more the lesson` | `understand the lesson better` | `G6` | `A2+` |

### Nhóm 5: Diễn đạt Việt–Anh / Collocation đời sống & công sở (#25–#30)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 25 | "Một ly cà phê" / "xem điện thoại" | `a coffee tea`, `watch my phone` | `a cup of coffee`, `look at / scroll on my phone` | `V1/V3` | `A1+` |
| 26 | "Cảm thấy nhẹ nhõm" | `I felt very comfortable` | `I felt really relieved` | `V1` | `B1` |
| 27 | "Hướng dẫn chúng tôi cách làm" | `introduced us how to use it` | `showed / guided us how to use it` | `V1` | `B1` |
| 28 | "Phản hồi của khách hàng" (cụm `of` cồng kềnh) | `the reply of customer` | `customer feedback` | `V3` | `B1+` |
| 29 | "Trước chiều mai" (dịch sát `next afternoon`) | `before next afternoon` | `by tomorrow afternoon` | `V1` | `B1+` |
| 30 | "Giải tỏa căng thẳng" / "ra quyết định" | `open stress`, `do a decision` | `relieve / unwind from stress`, `make a decision` | `V3` | `B1` |

### Nhóm 6: Bẫy chuyên ngành IT System, Dấu câu & Văn phong (#31–#36)
| # | Tư duy tiếng Việt gốc | Lỗi sai điển hình (`❌`) | Cách nói bản xứ chuẩn (`✅`) | Mã | Bậc bắt buộc sạch |
| :-: | :--- | :--- | :--- | :-: | :-: |
| 31 | "Nguyên nhân gốc là do..." (lặp nghĩa) | `The root cause is due to...` | `The root cause was...` | `V3` | `B1+` |
| 32 | "Lưu trữ đám mây như S3 hay R2" | `cloud storage as S3/R2` | `cloud storage like S3 or R2` | `V3` | `B1+` |
| 33 | "Lỗi xảy ra cho người dùng" | `errors occurring to users` | `errors affecting users` | `V1` | `B1+` |
| 34 | "Mở server / Đóng ứng dụng" | `open the server`, `close the bug` | `spin up / start the server`, `fix / resolve the bug` | `V1/V3` | `B1+` |
| 35 | Nối 2 mệnh đề độc lập bằng dấu phẩy | `... back up manually, it's slow` | `... back up manually, which is slow` | `P1` | `B1` |
| 36 | "Mở bài / Chuyển ý hàn lâm" trên Slack | `Furthermore, we must utilize...` | `Also, we should use...` / `On top of that, ...` | `V2` | `B2` |

---

## 5. Bảng tra cứu nhanh & Lộ trình Từ vựng bắt buộc 10 bậc (`A1 → C2`)

### A. Chỉ số định lượng tổng quan
| Bậc | Độ dài đề chuẩn | Độ dài Ramp-up (#1) | Điểm tối thiểu từng bài (`5/5`) | Điểm TB 5 bài tối thiểu | Trần Major / bài | Trần Minor / bài | Trần trừ mỗi nhóm A / B / C / D *(bài đạt chuẩn)* | Format tối thiểu / 5 bài |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| **A1** | 2–3 câu (25–40 từ) | — | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `2` |
| **A1+** | 3–4 câu (40–55 từ) | 3 câu (~38 từ) | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `2` |
| **A2** | 4–5 câu (55–75 từ) | 4 câu (~52 từ) | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `2` |
| **A2+** | 4–5 câu (70–90 từ) | 4 câu (~68 từ) | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `3` |
| **B1** | 5 câu (85–105 từ) | 4–5 câu (~82 từ) | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `3` |
| **B1+** | 4–6 câu (90–125 từ) | 4–5 câu (~90 từ) | **≥ 85đ** | **≥ 88đ** | `0` | `≤ 3` | `A≤4 · B≤4 · C≤4 · D≤3` | `3` |
| **B2** | 5–7 câu (115–150 từ) | 5 câu (~110 từ) | **≥ 88đ** | **≥ 90đ** | `0` | `≤ 2` | `A≤4 · B≤2 · C≤4 · D≤2` | `3` |
| **B2+** | 140–180 từ | ~135 từ | **≥ 90đ** | **≥ 92đ** | `0` | `≤ 2` | `A≤2 · B≤2 · C≤4 · D≤2` | `3` |
| **C1** | 180–250 từ | ~175 từ | **≥ 90đ** | **≥ 93đ** | `0` | `≤ 1` | `A≤2 · B≤2 · C≤2 · D≤2` | `4` |
| **C2** | 200–300+ từ | ~200 từ | **≥ 95đ** | **≥ 96đ** | `0` | `0` | `A=0 · B=0 · C≤2 · D=0` | `4` |

### B. Lộ trình Từ vựng, Chủ đề & Hạn mức mở rộng (Chống học tủ 1 nhóm từ)
> **Mục tiêu cốt lõi:** Ngữ pháp đúng nhưng chỉ dùng đi dùng lại ~40 từ quen thuộc thì **KHÔNG ĐƯỢC nâng trình độ**. Mỗi bậc bắt buộc phải mở rộng dần **vốn từ chủ động** theo đúng chủ đề dưới đây.

| Bậc | Vốn từ chủ động mục tiêu | Từ / cụm mới mỗi bài | Chủ đề tối thiểu / chuỗi 5 bài | Từ mới tối thiểu đạt trong chuỗi 5 bài | Kho chủ đề chuyển tiếp mềm (đổi dần qua 2–3 bài) |
| :-: | :-: | :-: | :-: | :-: | :--- |
| **A1** | **~500 từ** | **1–2 từ** | **`2–3` chủ đề** | **6–10 từ** | Gia đình · Nhà cửa & đồ dùng · Ăn uống & đi chợ · Quần áo & màu sắc · Thời tiết · Giờ giấc & lịch trình · Đi lại cơ bản · Sở thích · Cảm xúc đơn giản · Sức khỏe nhẹ |
| **A1+** | **~850 từ** | **2–3 từ** | **`3` chủ đề** | **10–12 từ** | Hẹn gặp & kế hoạch · Mua sắm & giá cả · Hỏi đường & phương tiện · Công việc/học tập thường ngày · Ngoại hình & tính cách · Thể thao · Dọn dẹp nhà cửa · Nhà hàng/quán nước |
| **A2** | **~1.400 từ** | **2–3 cụm** | **`3` chủ đề** | **12–15 cụm** | Du lịch & đặt phòng · Trải nghiệm cuối tuần · Công sở cơ bản · Mua hàng & đổi trả · Sức khỏe & khám bệnh · Sự cố nhỏ hằng ngày · Phim ảnh/sách · So sánh lựa chọn |
| **A2+** | **~2.000 từ** | **3–5 từ/cụm** | **`4` chủ đề** | **16–20 từ/cụm** | Làm việc từ xa · Thói quen sống lành mạnh · Quản lý thời gian · Học kỹ năng mới · Phản hồi dịch vụ · Giao tiếp nhóm · Chi tiêu cá nhân · Môi trường sống |
| **B1** | **~2.800 từ** | **3–5 cụm** | **`4` chủ đề** | **18–22 cụm** | Báo cáo tiến độ · Xử lý phàn nàn · Đề xuất ý tưởng · Hướng dẫn đồng nghiệp · Phối hợp dự án · Quản lý căng thẳng · Đào tạo/họp nhóm · Đời sống đô thị |
| **B1+** | **~3.600 từ** | **4–5 cụm** | **`4` chủ đề** | **20–24 cụm** | IT: Giám sát & cảnh báo · Lưu trữ & sao lưu · Triển khai & kiểm thử · Cơ sở dữ liệu & bộ nhớ đệm · Phân quyền & bảo mật · Hiệu năng API · Tài liệu Runbook/Stand-up |
| **B2** | **~5.000 từ** | **4–6 cụm/phrasal verb** | **`4` chủ đề** | **22–25 cụm** | Post-mortem sự cố · Release notes & bảo trì · Review PR · Trao đổi khách hàng nhạy cảm · Lập kế hoạch mở rộng hệ thống · Theo dõi KPI/SLA · Đánh giá công cụ |
| **B2+** | **~6.500 từ** | **4–6 sắc thái/cụm** | **`4` chủ đề** | **22–25 cụm** | Phản biện kỹ thuật & trade-off · Từ chối khéo deadline · Đàm phán phạm vi (scope) · Đánh giá rủi ro · Phân tích nguyên nhân đa tầng · Tư vấn giải pháp |
| **C1** | **~8.500–10.000 từ** | **4–6 idiom/collocation** | **`5` chủ đề** | **25+ cụm** | Kiến trúc hệ thống quy mô lớn · Khủng hoảng cấp điều hành · Văn hóa kỹ thuật & mentoring · Phỏng vấn Senior/Lead · Chiến lược sản phẩm · Tech debt & refactor |
| **C2** | **12.000+ từ** | **Linh hoạt theo sắc thái** | **`5` chủ đề** | **Độ chính xác bản xứ** | Công bố sự cố công khai · Blog kỹ thuật chuyên sâu · Ngoại giao đối tác · Tranh luận đa góc nhìn · Đời sống/văn hóa giàu ẩn ý |

---

## 6. Ma trận giáo trình chuyên sâu đầy đủ 10 bậc (`A1 → C2`)

> **Quy tắc bắt buộc:** Mọi bậc dưới đây đều quy định rõ **Rào chắn độ khó (`ĐƯỢC PHÉP` vs `CẤM ĐƯA VÀO ĐỀ`)**. Khi ra đề cho học viên ở bậc $N$, tuyệt đối không đưa các cấu trúc nằm trong danh sách **CẤM** của bậc $N$.

---

### Bậc 1: `A1` — Sơ cấp nhập môn
1. **Mục tiêu năng lực (Can-Do):** Tự giới thiệu bản thân, nói về thói quen hằng ngày, sở thích và kế hoạch cực ngắn bằng câu đơn rõ ràng, đúng chính tả và viết hoa cơ bản.
2. **Độ dài đề:** Chuẩn `2–3 câu` (`25–40 từ`) · Ease-off `2 câu` (`20–28 từ`). Format: Giới thiệu bản thân, tin nhắn 3 câu cho bạn, mô tả buổi sáng/tối.
3. **Trục 1 — Thì & Thể:** Hiện tại đơn ngôi `I / you / we / they` với `be` (`am / are`) và động từ thường cơ bản (`live, drink, eat, listen, want, like, go, watch, play, read, cook`); `be` số ít (`is`) ở câu giới thiệu (`My name is...`, `It is...`).
4. **Trục 2 — Cấu trúc câu:** Câu đơn 1 mệnh đề `S + V + O`; ghép 2 hành động bằng `and`; `want to + V`; `like + N / V-ing`; `with + người`.
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** `live in`, `listen to`, `go shopping`, `a cup of coffee / a glass of water`; phân biệt `this` (này) vs `last` (trước); không viết `at` thừa trước nơi chốn đơn giản; sở hữu cơ bản (`my, your`).
6. **Trục 4 — Từ vựng & Văn phong:** Đời sống hằng ngày quen thuộc (tên, nơi ở, ăn uống, mua sắm, bạn bè, gia đình, thời tiết cơ bản). Tự nhiên, thân thiện.
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Viết hoa đúng quy tắc (đầu câu, đại từ `I`, tên riêng, thứ/tháng); kết thúc mỗi câu bằng dấu `.` hoặc `?`; không viết hoa tùy tiện từ thường giữa câu.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Câu đơn 6–12 từ, `and`, `want to`, `every morning`, `this weekend`.
   - *CẤM ĐƯA VÀO ĐỀ:* Quá khứ đơn, Hiện tại hoàn thành, câu bị động, mệnh đề quan hệ, câu điều kiện, cụm từ trừu tượng, phrasal verbs phức tạp.
9. **🚫 Điều kiện chặn lên `A1+` (Hard Blockers):**
   - Viết hoa từ thường giữa câu (`Every Morning`, `Listen`, `Last Week`).
   - Nhầm mốc thời gian cốt lõi (`this` ↔ `last`).
   - Quên `to` sau `want / listen`, hoặc bỏ `am / is / are` trước tính từ/danh từ.
   - Ghép từ vô nghĩa kiểu dịch sát chữ (`a coffee tea`).
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Hello, I'm Suong and I live in Vietnam. Every morning, I drink a cup of coffee and listen to music. This weekend, I want to go shopping with my friends.* *(100đ)*
    - ❌ **Bị chặn:** *Every Morning I drink a coffee tea and Listen music. Last Week I want to go shopping.* *(Dính `M1`, `V1`, `P4` + chặn viết hoa & nhầm `this/last`)*
    - 🎯 **Checkpoint lên `A1+`:** Tin nhắn 3 câu (~38 từ) gài lại `this weekend`, `a cup of...`, `listen to`, `want to`, viết hoa chuẩn 100%, đạt ≥ 85đ, `0 Major`.

---

### Bậc 2: `A1+` — Sơ cấp vững (Cầu nối A2)
1. **Mục tiêu năng lực (Can-Do):** Nhắn tin rủ bạn bè, hỏi–đáp ngắn về lịch trình, miêu tả người thân/bạn bè ở ngôi thứ 3 số ít và nêu lý do đơn giản.
2. **Độ dài đề:** Chuẩn `3–4 câu` (`40–55 từ`) · Ramp-up `3 câu` (`~38 từ`) · Ease-off `3 câu` (`32–40 từ`). Format: Tin nhắn rủ bạn, hội thoại 2 lượt, nhật ký ngắn, mô tả ngày thường.
3. **Trục 1 — Thì & Thể:** Hiện tại đơn chia chuẩn **ngôi thứ 3 số ít** (`she works`, `he likes`, `it rains`, `it helps`); Hiện tại tiếp diễn cho hành động đang làm (`I'm working`, `she is cooking`); Tương lai đơn giản (`will`, `be going to`).
4. **Trục 2 — Cấu trúc câu:** Câu hỏi & phủ định với `be` và `do/does` (`Are you free...?`, `Do you like...?`, `I don't have...`, `It doesn't rain`); nối câu bằng `and, but, so, because`; `can + V`; `if` cực đơn giản (`if it doesn't rain`).
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Giới từ thời gian/nơi chốn cơ bản (`on Sunday morning`, `in the evening`, `at 7 p.m.`, `at home`, `at work`); sở hữu cách (`my friend's house`); `a / an / the` cơ bản.
6. **Trục 4 — Từ vựng & Văn phong:** Hẹn hò bạn bè, quán cà phê, giờ giấc, thời tiết, công việc cơ bản, cảm xúc đơn giản (`tired, excited, busy, free`).
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Dùng đúng dấu `?` cho câu hỏi, dấu phẩy sau lời chào (`Hi Lan,`), tách dòng rõ khi có hội thoại 2 người.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* `Are you / Do you`, `because / so / but`, ngôi 3 số ít, `on Sunday morning`, `can / will`.
   - *CẤM ĐƯA VÀO ĐỀ:* Quá khứ bất quy tắc nhiều động từ, Hiện tại hoàn thành, câu bị động, `Although / Despite`, câu điều kiện loại 2.
9. **🚫 Điều kiện chặn lên `A2` (Hard Blockers):**
   - Quên `-s/-es` ngôi 3 số ít từ 2 lần trở lên trong bài (`she work`, `he like`).
   - Quên trợ động từ `do/does` hoặc `be` trong câu hỏi/phủ định (`You free?`, `I not like`).
   - Sai giới từ thời gian cơ bản (`at Sunday`, `in 7 p.m.`).
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Hi Lan, are you free this weekend? I want to grab a cup of coffee with you because I miss you. My sister works on Saturday, so we can meet on Sunday morning if it doesn't rain.* *(100đ)*
    - ❌ **Bị chặn:** *Hi Lan, you free this weekend? My sister work at Saturday, so we can meet in Sunday morning if it not rain.* *(Dính `G1`, `G5`, `G7`, `G4`)*
    - 🎯 **Checkpoint lên `A2`:** Hội thoại 2 lượt (~50 từ) có ít nhất 2 câu hỏi (`Are you / Do you`), 1 câu phủ định (`don't/doesn't`), 2 động từ ngôi 3 số ít, `because / so` và giới từ `on/in/at`.

---

### Bậc 3: `A2` — Sơ trung cấp
1. **Mục tiêu năng lực (Can-Do):** Kể lại trọn vẹn một sự kiện hoặc cuối tuần đã qua bằng quá khứ đơn, so sánh 2 lựa chọn đơn giản và viết tin nhắn công việc/đời sống ngắn mạch lạc.
2. **Độ dài đề:** Chuẩn `4–5 câu` (`55–75 từ`) · Ramp-up `4 câu` (`~52 từ`) · Ease-off `3–4 câu` (`45–55 từ`). Format: Kể chuyện cuối tuần, mô tả chuyến đi, tin nhắn hỏi thăm đồng nghiệp, đánh giá quán ăn/phim.
3. **Trục 1 — Thì & Thể:** **Quá khứ đơn** thành thạo cả quy tắc (`-ed`) và bất quy tắc thông dụng (`went, met, bought, had, saw, made, sent, felt, took, ate, drank, got, came, told`); chuyển đổi sạch giữa Quá khứ (kể chuyện) và Hiện tại/Tương lai (cảm nghĩ/kế hoạch).
4. **Trục 2 — Cấu trúc câu:** `spend + time/money + V-ing`; `like / love / enjoy + V-ing`; so sánh hơn & so sánh nhất cơ bản (`bigger than`, `more expensive than`, `the best`); `plan / decide / hope + to V`; `should / have to + V`.
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Tuyệt đối bỏ giới từ trước `this / next / last` (`last weekend`, `next Monday`); phân biệt `every day` vs `everyday`, `sometimes` vs `sometime`; `there was / there were`.
6. **Trục 4 — Từ vựng & Văn phong:** Du lịch, ăn uống, mua sắm, phim ảnh, lịch trình công việc hằng ngày; cụm tự nhiên cơ bản (`have a great time`, `take a walk`, `catch up with`, `grab lunch`).
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Chính tả đuôi `-ed` (`stopped`, `tried`, `planned`), không dính lỗi viết hoa cơ bản, biết đặt dấu phẩy sau cụm thời gian đầu câu (`Last weekend, ...`).
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Quá khứ đơn, `spend time + V-ing`, so sánh hơn, `should / have to`, `last/next/this`.
   - *CẤM ĐƯA VÀO ĐỀ:* Hiện tại hoàn thành tiếp diễn, câu bị động phức, mệnh đề phân từ rút gọn, đảo ngữ, `Despite` kèm cụm danh từ dài.
9. **🚫 Điều kiện chặn lên `A2+` (Hard Blockers):**
   - Trượt từ Quá khứ sang Hiện tại ≥ 2 động từ trong cùng đoạn kể chuyện quá khứ.
   - Viết `spend time + to V` thay vì `V-ing`.
   - Thêm `on / in / at` trước `this / last / next`.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Last weekend, I went to Da Lat with my family. We spent two hours walking around the lake and tried some local food. The weather was much colder than in Ho Chi Minh City, so I bought a warm jacket. We had a great time and plan to go back next year.* *(100đ)*
    - ❌ **Bị chặn:** *On last weekend, I go to Da Lat with my family. We spent two hours to walk around the lake and try local food. The weather is colder than Ho Chi Minh City.* *(Dính `G7`, `G2` trượt thì 3 chỗ, `G4` `spend to V`)*
    - 🎯 **Checkpoint lên `A2+`:** Đoạn 5 câu (~70 từ) kể chuyện tuần trước gài `last weekend`, ≥ 5 động từ quá khứ (có bất quy tắc), `spend time + V-ing`, 1 câu so sánh hơn và 1 câu kế hoạch `plan to`.

---

### Bậc 4: `A2+` — Sơ trung cấp vững (Cầu nối B1)
1. **Mục tiêu năng lực (Can-Do):** Trình bày quan điểm cá nhân đơn giản, viết email/tin nhắn nhóm có lập luận lý do – nhượng bộ, làm quen với sự việc kéo dài đến hiện tại.
2. **Độ dài đề:** Chuẩn `4–5 câu` (`70–90 từ`) · Ramp-up `4 câu` (`~68 từ`) · Ease-off `4 câu` (`58–68 từ`). Format: Email ngắn, tin nhắn nhóm, nêu ý kiến cá nhân, mô tả thói quen học tập/làm việc.
3. **Trục 1 — Thì & Thể:** Làm quen **Hiện tại hoàn thành** cơ bản (`have lived ... for/since`, `have just finished`, `haven't ... yet` — không lặp `still ... yet`); phân biệt rõ Quá khứ đơn (có mốc kết thúc) vs Hiện tại hoàn thành (còn liên quan hiện tại).
4. **Trục 2 — Cấu trúc câu:** Điều kiện loại 1 (`If it rains, we'll stay home`); **`Although ..., ...`** (tuyệt đối không lặp `but`); `Because of + N` vs `Because + S + V`; `instead of + V-ing`; **chủ ngữ `V-ing` + động từ số ít** (`Working from home helps...`); `make / help + O + V` (nguyên mẫu không `to`).
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Trật tự **`V + O + Adv`** (không chen trạng từ giữa `V` và `O`); `There,` (không `At there`); `sign up for`, `spend time with`, `good at`, `interested in`.
6. **Trục 4 — Từ vựng & Văn phong:** Học tập, làm việc tại nhà, sức khỏe, quản lý thời gian; nối ý mượt hơn bằng `Although`, `However`, `Instead of`, `That's why`.
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Bắt đầu chú ý dấu phẩy sau mệnh đề `If / Although / Because` đứng đầu câu; định dạng email ngắn có dòng chào & dòng kết riêng.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* `Although`, `Because of`, `instead of + V-ing`, chủ ngữ `V-ing`, Điều kiện loại 1, Hiện tại hoàn thành cơ bản.
   - *CẤM ĐƯA VÀO ĐỀ:* Bị động nâng cao với modal, mệnh đề quan hệ không xác định phức tạp, câu điều kiện loại 3/hỗn hợp, văn phong kỹ thuật quá đặc thù (với học viên đời sống).
9. **🚫 Điều kiện chặn lên `B1` (Hard Blockers):**
   - Lặp `Although ... but` hoặc `Because ... so`.
   - Chia động từ số nhiều sau chủ ngữ `V-ing` (`Working from home help`).
   - Chen trạng từ giữa động từ và tân ngữ (`understand faster the lesson`).
   - Dùng `At there` thay vì `There`.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Although working from home helps me save time, it's sometimes hard to stay focused. I've worked remotely for six months, and I haven't found the perfect routine yet. If I finish my tasks early today, I'll go for a run instead of scrolling on my phone.* *(100đ)*
    - ❌ **Bị chặn:** *Although working from home help me save time, but sometimes hard to focus. I work remotely for six months. At there, I understand better my work.* *(Dính `G4`, `G5`, `G1`, `G2`, `G7`, `G6`)*
    - 🎯 **Checkpoint lên `B1`:** Đoạn/Email 5 câu (~85 từ) kết hợp `Although`, chủ ngữ `V-ing`, `instead of + V-ing`, Điều kiện loại 1 và 1 câu Hiện tại hoàn thành.

---

### Bậc 5: `B1` — Trung cấp
1. **Mục tiêu năng lực (Can-Do):** Xử lý tốt các tình huống trao đổi công việc và đời sống thông thường: báo cáo sự việc đã xảy ra (có bị động), giải thích nguyên nhân – kết quả, tường thuật lại lời đồng nghiệp/bạn bè.
2. **Độ dài đề:** Chuẩn `5 câu` (`85–105 từ`) · Ramp-up `4–5 câu` (`~82 từ`) · Ease-off `4 câu` (`70–80 từ`). Format: Email công việc cơ bản, cập nhật tiến độ, kể sự kiện công việc/cá nhân, trao đổi nhóm.
3. **Trục 1 — Thì & Thể:** **Câu bị động** Quá khứ đơn & Hiện tại hoàn thành (`was deployed`, `were fixed`, `has been installed`); Quá khứ tiếp diễn (`were running smoothly when...`); phân biệt sạch 5 thì cốt lõi (HTĐ, HTTD, QKĐ, QKTD, HTHT).
4. **Trục 2 — Cấu trúc câu:** Mệnh đề quan hệ (`who, which, where, that`); Câu điều kiện loại 2 cơ bản (`If we had more time, we would...`); `used to + V`; `not only ... but also`; câu tường thuật cơ bản (`said that...`, `asked if/whether...`, `told us to...`).
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** `some friends and I` (không đặt `I` trước); `on Friday morning` (thứ trước buổi); `was/were still` (`still` sau `be`); danh từ không đếm được cơ bản (`information, advice, equipment, feedback` — không thêm `-s`).
6. **Trục 4 — Từ vựng & Văn phong:** Giao tiếp công sở & đời sống tự nhiên (`relieve stress`, `make a decision`, `pay attention to`, `show/guide sb how to`, `feel relieved`, `run smoothly`). Không dịch sát chữ ở động từ thông dụng.
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** **Bắt đầu áp dụng `P1` (Comma splice) mức Major (-3đ)**; tách đoạn rõ ràng cho Email/Tin nhắn nhóm.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Bị động QKĐ/HTHT, mệnh đề quan hệ, Điều kiện loại 2, `used to`, câu tường thuật.
   - *CẤM ĐƯA VÀO ĐỀ:* Đảo ngữ, mệnh đề phân từ rút gọn, modal quá khứ (`should have done`), văn bản đàm phán đa tầng hay RFC kiến trúc dài.
9. **🚫 Điều kiện chặn lên `B1+` (Hard Blockers):**
   - Quên `be` trong câu bị động (`The update deployed yesterday`).
   - Trượt thì quá khứ ≥ 2 chỗ trong cùng 1 bài.
   - Sai trật tự kinh điển (`I and...`, `on morning Friday`, `still was`).
   - Comma splice lặp lại trong bài.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Hi team, the new monitoring tool was installed on Friday morning, and everything has been running smoothly since then. Minh, who led the setup, showed us how to check the dashboard. I felt really relieved because we used to spend hours checking logs manually.* *(100đ)*
    - ❌ **Bị chặn:** *Hi team, the new tool installed on morning Friday, everything run smoothly. Minh introduced us how to check logs, I felt very comfortable.* *(Dính `G4`, `G6`, `P1`, `G2`, `V1` x2)*
    - 🎯 **Checkpoint lên `B1+`:** Email/đoạn 5 câu (~100 từ) có 2 câu bị động (`was/has been + V3`), 1 mệnh đề quan hệ (`who / which / where`), 1 trật tự thứ–buổi hoặc `still + be`, nhất quán thì xuyên suốt và 0 comma splice.

---

### Bậc 6: `B1+` — Trung cấp vững (Cầu nối B2)
1. **Mục tiêu năng lực (Can-Do):** Viết mượt các văn bản công việc ngắn đa dạng format (Email, Slack, Mini-RFC, Runbook) với độ chính xác từ loại cao, kiểm soát được câu ghép/phức tự nhiên và bắt đầu dùng collocation chuyên ngành mượt mà.
2. **Độ dài đề:** Chuẩn `4–6 câu` (`90–125 từ`) · Ramp-up `4–5 câu` (`~90 từ`) · Ease-off `4 câu` (`75–90 từ`). Format xoay vòng: Email công việc, Hội thoại Slack, Mini-RFC so sánh phương án, Runbook từng bước, Stand-up.
3. **Trục 1 — Thì & Thể:** Nhất quán thì xuyên suốt văn bản nhiều đoạn; **Hiện tại hoàn thành tiếp diễn** cho tình trạng kéo dài tới hiện tại (`has been filling up`, `have been seeing`); Hiện tại hoàn thành cho hành động vừa xử lý có kết quả hiện tại (`have temporarily limited`).
4. **Trục 2 — Cấu trúc câu:** `Despite / In spite of + N / V-ing` (tuyệt đối không nhầm với mệnh đề); `prevent / keep + O + from V-ing`; `After / Before + V-ing`; `prefer V-ing to V-ing`; `want + O + to V`; mệnh đề quan hệ nối tiếp **`, which...`** để thay cho comma splice; câu đề nghị/nhờ vả tự nhiên (`Please + V`, `I'd suggest + V-ing`).
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Phân biệt tuyệt đối **`each / every + danh từ số ít`** (KHÔNG `V-ing`), **`automated + N`** (KHÔNG `automation + N`), **`back up` (V) vs `backup` (N)**, **`feedback` (N) vs `give feedback` (V)**; bỏ `the` trước `Option 2 / Step 3`; `by tomorrow afternoon` (không `before next afternoon`); đủ `S + V` (không thiếu `is`, không thừa `be`).
6. **Trục 4 — Từ vựng & Văn phong:** `like` khi nêu ví dụ (không `as`); bỏ lặp nghĩa (`the root cause was...`, không `is due to`); collocation công sở & IT tự nhiên (`in the short term / in the long run`, `customer feedback`, `a sudden spike in traffic`, `affecting users`, `pretty time-consuming`, `looks good to me`).
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Chính tả chuẩn từ chuyên ngành (`proposal, manage, interrupt, release, storage, latency`); tách đoạn, gạch đầu dòng rõ ràng theo đúng format Email/Slack/Mini-RFC/Runbook; `0` comma splice.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* HTHT tiếp diễn, `Despite + N`, `prevent O from V-ing`, `, which...`, Mini-RFC 2 phương án, Runbook 3–4 bước.
   - *CẤM ĐƯA VÀO ĐỀ:* Đảo ngữ C1, mệnh đề phân từ phức tạp (`Having been deprecated...`), đàm phán ngoại giao nhiều ẩn ý, RFC dài > 150 từ.
9. **🚫 Điều kiện chặn lên `B2` (Hard Blockers):**
   - Thiếu động từ chính hoặc thừa `be` (`files increasing`, `is much be easier`).
   - Tái phạm lỗi từ loại cốt lõi (`each + V-ing`, `automation + N`, `manually backup`, `feedback` làm động từ).
   - Comma splice (nối 2 mệnh đề độc lập bằng dấu phẩy).
   - Dùng `as` thay `like` khi liệt kê ví dụ hoặc lặp nghĩa `root cause is due to`.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Hi team, our upload storage has been filling up quickly lately. After each upgrade, we still have to back up manually, which is pretty time-consuming. I'd suggest moving to cloud storage like S3 or R2 because it comes with automated backups and is much easier to manage. Please take a look and give your feedback by tomorrow afternoon.* *(100đ)*
    - ❌ **Bị chặn:** *The number of user upload increasing. After each expanding, we still have to manually backup, it's time consuming. Cloud storage as S3/R2 has automation backup and it is much be easier to mange. Please review and feedback before next afternoon.* *(Dính `G1` x2, `G3` x4, `P1`, `V3`, `V1`, `P2`)*
    - 🎯 **Checkpoint lên `B2`:** Bài Mini-RFC hoặc Post-mortem ngắn (~115–125 từ) gài chủ đích `each + N`, `back up`, `automated + N`, `, which...`, `like`, HTHT tiếp diễn và `by [deadline]` — đạt ≥ 85đ, `0 Major`, `0 🔴`, `0 🚫`.

---

### Bậc 7: `B2` — Trung cao cấp thực chất
1. **Mục tiêu năng lực (Can-Do):** Giao tiếp độc lập, chuyên nghiệp và linh hoạt văn phong (Register) trong môi trường làm việc quốc tế: viết Post-mortem, Review PR, Thông báo bảo trì, Email khách hàng, Release Notes một cách tự nhiên như đồng nghiệp bản xứ.
2. **Độ dài đề:** Chuẩn `5–7 câu / nhiều đoạn ngắn` (`115–150 từ`) · Ramp-up `5 câu` (`~110 từ`) · Ease-off `4–5 câu` (`95–110 từ`). Format xoay vòng: Post-mortem, Mini-RFC, Review PR, Release Notes / Thông báo bảo trì, Email sự cố khách hàng, Stand-up chi tiết.
3. **Trục 1 — Thì & Thể:** Hoàn chỉnh toàn bộ các thì thông dụng (bao gồm Quá khứ hoàn thành `had already been cached`); **bị động với động từ khuyết thiếu** (`should be tested`, `can be scaled`, `needs to be updated`, `might be affected`).
4. **Trục 2 — Cấu trúc câu:** Câu phức đa mệnh đề tự nhiên không gượng; `so that` vs `in order to` / `to`; mệnh đề danh từ (`What matters most is...`, `Whether we should... depends on...`); phân biệt rành mạch mệnh đề quan hệ xác định (không phẩy) vs không xác định (có phẩy).
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** **0 lỗi từ loại nền tảng**; độ chính xác mạo từ (`a/an/the/Ø`) và số ít/số nhiều đạt **≥ 90% danh từ**; giới từ đi kèm tính từ/động từ chuyên ngành chính xác (`compatible with`, `responsible for`, `depend on`, `result in`, `lead to`, `switch over to`, `impact on` vs `affect`).
6. **Trục 4 — Từ vựng & Văn phong (Register):** Phân biệt rõ **3 tông giọng**: Slack nội bộ (gọn, trực diện: *Heads-up team*, *Quick update*), Email khách hàng (lịch sự, trấn an, minh bạch: *We apologise for the inconvenience*, *We'll keep you posted*), Runbook/PR Review (mệnh lệnh/góp ý xây dựng: *Could we extract this into...*, *Double-check that...*). Dùng mượt phrasal verbs công sở (`roll back`, `scale up`, `follow up on`, `narrow down`, `flag an issue`, `keep everyone in the loop`, `iron out`, `spin up`).
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Gần như `0` lỗi chính tả; biết dùng dấu gạch nối ở tính từ ghép (`long-term fix`, `time-consuming`, `zero-downtime deployment`, `high-traffic peak`); bố cục chuyên nghiệp đúng chuẩn từng format.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Bị động modal, Quá khứ hoàn thành, phrasal verbs công sở, kiểm soát Register giữa các đối tượng người đọc, Post-mortem & Email khách hàng.
   - *CẤM ĐƯA VÀO ĐỀ:* Đảo ngữ văn chương/nhấn mạnh dày đặc, ẩn dụ văn hóa quá hẹp, văn bản pháp lý/hàn lâm nặng nề.
9. **🚫 Điều kiện chặn lên `B2+` (Hard Blockers):**
   - Còn dấu vết dịch sát cấu trúc tiếng Việt ở **≥ 2 câu/bài**.
   - Lỗi mạo từ (`a/an/the`) hoặc giới từ xuất hiện đều đặn ở mọi bài (`≥ 2 lỗi/bài`).
   - Lẫn lộn văn phong (`V2`: viết Slack như bài luận hàn lâm, hoặc viết Email khách hàng quá cộc lốc).
   - **Ngưỡng điểm:** Đạt `≥ 88đ` từng bài, TB 5 bài `≥ 90đ`, `0 Major`, `≤ 2 Minor`.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Heads-up team: we're rolling back the v2.4 release after spotting a spike in 500 errors on the checkout API. All traffic has been routed back to the previous stable build, so customer impact should be minimal. Once we've narrowed down the root cause, we'll share a short post-mortem and flag any config changes that need to be made before we try deploying again.* *(100đ)*
    - ❌ **Bị chặn:** *Dear team, we are doing rollback for the v2.4 release because we saw big increase of 500 errors on checkout API. All traffic routed to old build so effect to customer is small. When we find root cause, we will send post-mortem report.* *(Dính `V2` quá cứng, `G8` thiếu mạo từ hàng loạt, `G4` thiếu bị động, `V3` dịch sát chữ)*
    - 🎯 **Checkpoint lên `B2+`:** Email giải thích sự cố cho khách hàng (~140–150 từ) yêu cầu văn phong lịch sự minh bạch, dùng bị động modal + HTHT + phrasal verbs tự nhiên, đạt ≥ 88đ, `0 Major`, `≤ 2 Minor`.

---

### Bậc 8: `B2+` — Trung cao cấp vững (Cầu nối C1)
1. **Mục tiêu năng lực (Can-Do):** Viết văn bản thuyết phục, phản biện kỹ thuật mềm mỏng, phân tích đánh đổi (trade-off), từ chối khéo yêu cầu gấp và điều tiết sắc thái câu chữ (hedging & diplomacy).
2. **Độ dài đề:** Chuẩn `140–180 từ` · Ramp-up `~135 từ` · Ease-off `115–130 từ`. Format: Đàm phán/từ chối khéo, So sánh trade-off kiến trúc, Review PR có phản biện mềm, Email xử lý tình huống nhạy cảm.
3. **Trục 1 — Thì & Thể:** **Modal verbs quá khứ** chuẩn sắc thái (`should have load-tested`, `might have triggered`, `would have prevented`, `couldn't have predicted`); **Câu điều kiện hỗn hợp (Mixed conditionals)** (`If we had added rate limiting earlier, the queue wouldn't be backed up right now`).
4. **Trục 2 — Cấu trúc câu:** **Mệnh đề phân từ rút gọn** tự nhiên (`Having reviewed the logs, we realised...`, `Deployed without load testing, the service struggled under peak traffic`); chuyển ý bằng nhịp câu & tham chiếu ngữ nghĩa (`This approach...`, `That said, ...`, `Given these constraints, ...`) thay vì lặp máy móc `Besides / However / Moreover` ở đầu mọi câu.
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Độ chính xác mạo từ & giới từ **≥ 95%**; kiểm soát chính xác cấu trúc bổ ngữ phức (`worth + V-ing`, `prone to + N/V-ing`, `at the expense of`, `on top of`).
6. **Trục 4 — Từ vựng & Văn phong (Nuance & Hedging):** Phân biệt sắc thái cặp từ gần nghĩa (`outage` vs `disruption` vs `degradation`; `mitigate` vs `prevent`; `workaround` vs `permanent fix`; `delay` vs `postpone` vs `push back`); biết dùng **ngôn ngữ làm mềm (hedging)** khi phản biện (`It might be worth...`, `I'm slightly concerned that...`, `That makes sense, though...`).
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Sử dụng tinh tế dấu gạch ngang (`—`), dấu hai chấm (`:`) để nhấn ý; `0` lỗi chính tả, bố cục mạch lạc từng luận điểm.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Modal quá khứ, Mixed conditionals, mệnh đề phân từ rút gọn, hedging/phản biện mềm, so sánh trade-off 2–3 chiều.
   - *CẤM ĐƯA VÀO ĐỀ:* Giọng điệu quá học thuật/lỗi thời; chơi chữ/ẩn dụ văn hóa quá đặc thù không phục vụ giao tiếp thực tế.
9. **🚫 Điều kiện chặn lên `C1` (Hard Blockers):**
   - Nhịp câu đơn điệu (mọi câu đều mở đầu bằng `S + V` hoặc lặp từ nối cơ học `However / Besides`).
   - Phản biện hoặc từ chối nghe quá thẳng thừng/cục cằn (thiếu hedging) hoặc ngược lại quá dài dòng vòng vo.
   - Dùng nhầm sắc thái từ gần nghĩa (`prevent` thay vì `mitigate`, `fail` thay vì `degrade`).
   - **Ngưỡng điểm:** Đạt `≥ 90đ` từng bài, TB 5 bài `≥ 92đ`, `0 Major`, `≤ 2 Minor`.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *Thanks for sharing the timeline. Having reviewed the scope with the backend team, I'm slightly concerned that rushing the migration before Friday would put the checkout service at risk. Had we caught the schema conflict earlier, we could have squeezed it into this sprint, but pushing it live now might degrade performance during peak weekend traffic. As a workaround, we can ship the read-only view this week and schedule the full cutover for Tuesday morning. Would that work on your end?* *(100đ)*
    - ❌ **Bị chặn:** *Thanks for timeline. We reviewed the scope and we cannot do the migration before Friday because it is dangerous. Besides, we didn't catch the schema conflict earlier, so we cannot finish it. However, we can do a temporary fix this week and do the rest on Tuesday. Is that okay?* *(Thiếu hedging, từ nối cơ học `Besides/However`, thiếu sắc thái `degrade / workaround / cutover`, câu phẳng kiểu B1)*
    - 🎯 **Checkpoint lên `C1`:** Email từ chối khéo yêu cầu gấp của khách hàng + đề xuất phương án thay thế (~165 từ), có hedging, mệnh đề phân từ hoặc modal quá khứ, phân biệt sắc thái từ chuẩn, đạt `≥ 90đ`, `0` lỗi ngữ pháp (`ΔA = 0`).

---

### Bậc 9: `C1` — Cao cấp
1. **Mục tiêu năng lực (Can-Do):** Diễn đạt sắc bén, súc tích, thuyết phục và giàu sắc thái như kỹ sư/chuyên gia cấp cao bản xứ ở các tình huống áp lực cao (khủng hoảng hệ thống, RFC kiến trúc, phản biện thiết kế, phỏng vấn Senior/Lead).
2. **Độ dài đề:** Chuẩn `180–250 từ` · Ramp-up `~175 từ` · Ease-off `150–170 từ`. Format xoay vòng: RFC kiến trúc hoàn chỉnh, Email xử lý khủng hoảng cấp lãnh đạo, Review thiết kế chuyên sâu, Phỏng vấn Senior/Lead, Đàm phán ưu tiên lộ trình.
3. **Trục 1 — Thì & Thể:** Điều khiển hoàn hảo mọi thì, thể, bị động và sắc thái giả định mà không cần suy nghĩ cơ học.
4. **Trục 2 — Cấu trúc câu:** Sử dụng **có chọn lọc và hoàn toàn tự nhiên** các cấu trúc nhấn mạnh khi ngữ cảnh cần: đảo ngữ nhẹ (`Not only did this cut p99 latency in half, it also simplified failover`), câu chẻ (`What really slowed us down was...`), mệnh đề nhượng bộ tinh tế (`While this holds up in the short run, ...`; `Much as I'd like to...`), tỉnh lược gọn gàng.
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Gần như **100% không lỗi** ngữ pháp, mạo từ, giới từ (`ΔA ≤ 2đ`).
6. **Trục 4 — Từ vựng & Văn phong:** Sử dụng tự nhiên idioms & collocation chuyên nghiệp đúng liều lượng (`bottleneck`, `single point of failure`, `buy us some time`, `push back on`, `move the needle`, `fall through the cracks`, `bite the bullet`, `at scale`, `pay down tech debt`); biết chọn từ ngắn gọn, lực mạnh thay cho cụm dài dòng.
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** `0` lỗi chính tả/dấu câu; bố cục theo chuẩn Executive Summary → Chi tiết → Hành động (Pyramid Principle) khi viết RFC/khủng hoảng.
8. **Rào chắn độ khó (Ceiling Guardrails):**
   - *ĐƯỢC PHÉP:* Toàn bộ cấu trúc tiếng Anh tự nhiên hiện đại, lập luận đa chiều, ngữ cảnh áp lực cao.
   - *CẤM ĐƯA VÀO ĐỀ:* Nhồi nhét idiom gượng ép cho "có màu C1" khiến văn bản mất tự nhiên.
9. **🚫 Điều kiện chặn lên `C2` (Hard Blockers):**
   - Còn câu rườm rà, dư chữ có thể cô đọng sắc gọn hơn (wordiness).
   - Dùng idiom hơi lạc tông ngữ cảnh hoặc phô trương cấu trúc không cần thiết.
   - Bất kỳ lỗi ngữ pháp nền tảng nào (`G1–G5`) đều chặn lập tức.
   - **Ngưỡng điểm:** Đạt `≥ 90đ` từng bài, TB 5 bài `≥ 93đ`, `0 Major`, `≤ 1 Minor`, ≥ 4 format khác nhau.
10. **Đối chiếu chuẩn & Checkpoint:**
    - ✅ **Đạt chuẩn:** *While keeping media files on local disks got us off the ground quickly, it has quietly turned into a single point of failure. What's really hurting us now isn't just storage cost—it's the manual backup overhead after every release. Moving to object storage like S3 or R2 won't magically eliminate every ops task, yet not only will it automate durability, it'll also buy the team enough breathing room to focus on the core checkout rewrite.* *(100đ)*
    - ❌ **Bị chặn:** *Although the fact that we keep media files on local disks helped us start quickly in the beginning, it is now becoming a very big problem that can cause the whole system to fail. The thing that makes our work slow is not only the cost of storage, but also the fact that we have to do backups manually.* *(Rườm rà `the fact that / in the beginning / very big problem`, thiếu sắc gọn C1)*
    - 🎯 **Checkpoint lên `C2`:** Văn bản ~220 từ (RFC hoặc xử lý khủng hoảng cấp lãnh đạo) đòi hỏi độ cô đọng cao, lập luận sắc bén, chuyển giọng linh hoạt, đạt `≥ 90đ`, `0 Major`, `≤ 1 Minor`.

---

### Bậc 10: `C2` — Thành thạo như bản xứ (Mastery)
1. **Mục tiêu năng lực (Can-Do):** Chuyển ngữ trọn vẹn **ý định, ẩn ý, nhịp điệu và sắc thái văn hóa** sang tiếng Anh tự nhiên như người bản xứ viết gốc — không còn bất kỳ dấu vết nào cho thấy văn bản được dịch từ tiếng Việt.
2. **Độ dài đề:** Chuẩn `200–300+ từ` đa thể loại. Format: Bài luận chuyên môn/blog kỹ thuật đăng công khai, Thông cáo sự cố toàn diện (Public Post-mortem), Email ngoại giao cấp đối tác/điều hành, Tranh luận kiến trúc nhiều tầng, Tản văn/hội thoại giàu sắc thái đời sống.
3. **Trục 1 — Thì & Thể:** Hoàn toàn chuẩn xác và linh hoạt theo mục đích tu từ (tạo cảm giác khẩn trương, khách quan, hoặc khoảng cách ngoại giao).
4. **Trục 2 — Cấu trúc câu:** Kiểm soát trọn vẹn nhịp điệu câu (sentence rhythm & cadence): phối hợp có chủ đích câu ngắn đánh trọng tâm với câu phức mạch lạc; dùng tỉnh lược, câu chẻ, đảo ngữ, cấu trúc song song (parallelism) hoàn toàn vô hình, không phô kỹ thuật.
5. **Trục 3 — Từ loại, Mạo từ, Giới từ & Trật tự:** Tuyệt đối chuẩn xác (**0 lỗi**, `ΔA = 0`).
6. **Trục 4 — Từ vựng & Văn phong:** Chính xác từng sắc thái vi mô (understatement kiểu Anh, diplomacy, độ ấm/lạnh của giọng văn); chuyển hóa thành ngữ/ẩn dụ tiếng Việt sang hình ảnh tương đương tự nhiên trong tiếng Anh thay vì dịch chữ; tuyệt đối tránh mọi cliché sáo rỗng hoặc văn phong AI/hàn lâm.
7. **Trục 5 — Chính tả, Dấu câu & Bố cục:** Tuyệt đối chuẩn xác (`ΔD = 0`), đọc to lên (TTS) nghe mượt như phát thanh viên/chuyên gia bản xứ.
8. **Rào chắn độ khó:** Mở toàn bộ biên độ ngôn ngữ tự nhiên; tiêu chuẩn đánh giá chuyển sang **tính tinh tế, cô đọng và tác động giao tiếp**.
9. **🚫 Điều kiện duy trì chuẩn `C2`:**
   - Bất kỳ lỗi ngữ pháp, chính tả, dấu câu hay dịch sát ý nào đều không đạt chuẩn `C2`.
   - **Ngưỡng điểm duy trì:** `≥ 95đ` từng bài, TB 5 bài `≥ 96đ`, `0 Major`, `0 Minor` ở nhóm A/B/D.
10. **Đối chiếu chuẩn & Duy trì:**
    - ✅ **Đạt chuẩn:** *We dropped the ball on Tuesday's deployment, and there's no point sugarcoating it. A routine schema tweak slipped past staging without a realistic load test, cascading into a twenty-minute checkout outage. We've since rolled back, tightened our pre-release checks, and added automated rollback triggers so a single bad migration can't take the storefront down again. Thank you for bearing with us while we got things back on their feet.* *(100đ — tự nhiên tuyệt đối, có trách nhiệm, sắc gọn, đậm chất bản xứ)*
    - ❌ **Chưa đạt C2:** *We made a serious mistake during Tuesday's deployment and we want to be completely honest about it. A normal schema change was not tested properly in staging and caused a twenty-minute outage on checkout. After that, we rolled back and improved our checks so this will not happen again.* *(Đúng ngữ pháp cỡ B2/C1 nhưng câu phẳng, thiếu sức nặng, nhịp điệu và sắc thái bản xứ của C2)*
    - 🎯 **Đánh giá duy trì `C2`:** Mỗi chu kỳ 5 bài đa thể loại (≥ 4 format) duy trì TB `≥ 96đ` để giữ vững phản xạ bản xứ.

---

## 7. 5 Ví dụ tính điểm mẫu từng bước cho mọi trạng thái (Full Audit Trails)

### Ví dụ 1 — KHÓA BẬC (`streak → 0/5`, tái phạm 🔴): Bài #82 của Đức (`B1+`)
- **Điểm gốc:** `100đ`
- **Bóc tách từng lỗi:**
  1. `after each expanding` → **`G3` (`-4đ`, Major) + Phạt 🔴 tái phạm (`-2đ`)**
  2. `manually backup` → **`G3` (`-4đ`, Major)**
  3. `and feedback` (dùng danh từ làm động từ) → **`G3` (`-4đ`, Major)**
  4. `of user upload increasing` (thiếu `is`) → **`G1` (`-5đ`, Major)**
  5. `it is much be easier` (thừa `be`) → **`G1` (`-5đ`, Major)**
  6. `... manually backup, it's time consuming` (comma splice) → **`P1` (`-3đ`, Major)**
  7. `cloud storage as S3/R2` → **`V3` (`-2đ`, Minor)**
  8. `the solution 2` → **`G8` (`-2đ`, Minor)**
  9. `before next afternoon` → **`V1` (`-4đ`, Major)**
  10. `prosotion`, `mange` (2 lỗi `P2` cùng nhóm: `-2đ` + `-1đ` lặp 50%) → **`P2` (`-3đ`, Minor)**
- **Tính điểm theo công thức:** $\Delta_A = 24 \le 35$, $\Delta_B = 0$, $\Delta_C = 6 \le 25$, $\Delta_D = 6 \le 15$, $P_{\text{🔴}} = 2$.
  - **Tổng điểm:** `100 - 24 - 0 - 6 - 6 - 2 = 62/100đ`.
- **Quyết định theo Máy trạng thái:** Dính `🔴` tái phạm + `7 Major` + `62đ < 65đ` (`≥ 3 Major`) → **Khóa bậc `B1+`, `streak = 0/5`** và **kích hoạt ngay `EASE_OFF`** (giảm nhẹ độ dài 15–20%, nâng tỷ lệ ôn nền lên 85% trong 2 bài tới để sửa dứt điểm lỗi `🔴` trước khi quay lại `NORMAL`).

---

### Ví dụ 2 — GIỮ BẬC DÙ ĐIỂM CAO (`streak → 0/5`, dính Major & 🚫): Bài #1 của Sương (`A1`)
- **Điểm gốc:** `100đ`
- **Bóc tách từng lỗi:**
  1. `Last Week` thay vì `This weekend` → **`M1` (`-6đ`, Major)** + dính 🚫 `A1` (nhầm `this/last`).
  2. `a coffee tea` → **`V1` (`-4đ`, Major)** + dính 🚫 `A1` (ghép từ vô nghĩa).
  3. `Every Morning`, `Listen`, `Last Week` (viết hoa giữa câu — 3 lần cùng 1 kiểu lỗi `P4`, áp dụng trần lặp `-2đ` ở Audit Rule #2) → **`P4` (`-2đ`, Minor)** + dính 🚫 `A1`.
- **Tính điểm:** $\Delta_A = 0$, $\Delta_B = 6$, $\Delta_C = 4$, $\Delta_D = 2$, $P_{\text{🔴}} = 0$.
  - **Tổng điểm:** `100 - 12 = 88/100đ`.
- **Quyết định theo Máy trạng thái:** Dù điểm số `88đ ≥ 85đ`, bài dính `2 Major` và `3` Điều kiện chặn `A1` → **Giữ nguyên bậc `A1`, `streak = 0/5`**, đưa 3 lỗi vào `🟡 (0/2)` và gài ôn lại ngay ở Bài #2.

---

### Ví dụ 3 — CẬN CHUẨN / LÙI 1 NẤC (`streak 3/5 → 2/5`): Bài minh họa `B1+`
- **Tình huống:** Học viên đang ở `B1+`, `NORMAL`, `streak = 3/5`, hiện có `0 🔴`. Bài dịch dài 105 từ nhìn chung rất mượt, nhưng mắc:
  1. `prevent the server crashing` (thiếu `from` — lỗi mới chưa phải 🔴) → **`G4` (`-4đ`, Major)**
  2. `at office` → **`G8` (`-2đ`, Minor)**
  3. `follow up the ticket` (thiếu giới từ `on` sau `follow up`) → **`G7` (`-2đ`, Minor)**
  4. 1 lỗi typo `latancy` → **`P2` (`-2đ`, Minor)**
- **Tính điểm:** `100 - 8 - 0 - 0 - 2 = 90/100đ`.
- **Quyết định theo Máy trạng thái:** Điểm cao (`90đ`) và `0 🔴`, `0 🚫`, nhưng có **`1 Major`** (`G4`) → **không được cộng chuỗi**; áp dụng nhánh **Cận chuẩn**: **`streak` lùi 1 nấc (`3/5 → 2/5`)**, đưa `prevent + O + from V-ing` vào `🟡 (0/2)` để gài ôn ở bài sau.

---

### Ví dụ 4 — ĐẠT CHUẨN TĂNG CHUỖI (`streak 2/5 → 3/5`) & Tốt nghiệp `🟡 → 🟢`: Bài minh họa `A1+`
- **Tình huống:** Học viên đang ở `A1+`, `NORMAL`, `streak = 2/5`, có 1 điểm yếu `🟡 (1/2)` là *chia `-s/-es` ngôi 3 số ít*. Đề bài chủ đích gài 2 động từ ngôi 3 số ít (`works`, `cooks`). Học viên làm đúng cả 2, chỉ mắc:
  1. Sót từ phụ "rất" (`really`) → **`M3` (`-2đ`, Minor)**
  2. Thiếu dấu phẩy sau `Hi Minh` → **`P4` (`-1đ`, Minor)**
- **Tính điểm:** `100 - 0 - 2 - 0 - 1 = 97/100đ` (`0 Major`, `2 Minor`, `0 🔴`, `0 🚫`).
- **Quyết định theo Máy trạng thái:**
  - Thỏa mọi điều kiện bậc `A1+` → **`streak` tăng `2/5 → 3/5`**.
  - Điểm yếu *ngôi 3 số ít* thực sự được kiểm tra (`Active-Test = Yes`) và làm đúng → **`🟡 (1/2) → 🟢 Tốt nghiệp`**, chuyển lên Mục 3 (*Đã vững*).

---

### Ví dụ 5 — ĐẬU CHECKPOINT & NÂNG NỬA BẬC (`B1+ → B2`, kích hoạt `RAMP_UP`)
- **Tình huống:** Học viên đang ở `B1+`, trạng thái `CHECKPOINT` (`4/5`), điểm 4 bài trước: `89, 91, 88, 92` (3 format: Email, Slack, Runbook), hiện `0 🔴`. Bài #5 (Checkpoint) là **Mini-RFC (~120 từ)** gài 3 lỗi từng mắc (`each + N`, `back up`, `, which...`).
- **Bóc tách lỗi Bài #5:**
  1. Sót từ phụ `tạm thời` (`temporarily`) → **`M3` (`-2đ`, Minor)**
  2. Dùng `big spike` thay vì `sharp / sudden spike` → **`V3` (`-2đ`, Minor)**
  3. 1 typo `interupt` → **`P2` (`-2đ`, Minor)**
- **Tính điểm:** `100 - 0 - 2 - 2 - 2 = 94/100đ` (`0 Major`, `3 Minor`, `ΔA=0, ΔB=2, ΔC=2, ΔD=2`).
- **Kiểm tra đủ 8 Cổng:**
  1. `streak` = `5/5` ✅
  2. Trung bình 5 bài = `(89 + 91 + 88 + 92 + 94) / 5 = 90.8đ ≥ 88đ` ✅
  3. Số lỗi `🔴 = 0` ✅
  4. `0` Hard Blocker trong 3 bài gần nhất & bài Checkpoint ✅
  5. Cân bằng 4 nhóm điểm (`A=0, B=2, C=2, D=2`) ✅
  6. 4 format khác nhau (`Email, Slack, Runbook, Mini-RFC` ≥ 3) ✅
  7. Đậu Bài Checkpoint (gài đủ 3 lỗi cũ, làm đúng 100%) ✅
  8. Phủ `4` chủ đề IT khác nhau (giám sát, lưu trữ, kiểm thử, hiệu năng) + dùng đúng `22` cụm mới (`≥ 20`) + `0` lỗi `V1` ở 2 bài cuối ✅
- **Quyết định:** **Chính thức nâng từ `B1+` → `B2`!** Reset `streak = 0/5`, chuyển trạng thái sang **`RAMP_UP (1/2)`** — bài đầu tiên của bậc `B2` sẽ chỉ dài ~110 từ, dùng format quen thuộc (`Slack` hoặc `Email`), tỷ lệ `80% ôn B1+ / 20% mới B2`.

---

## 8. Quy chuẩn Thiết kế Đề bài, Văn phong Tự nhiên, UI, TTS & Quy trình Vận hành D1

### A. Giao thức chống quá tải & Mở rộng Từ vựng (Anti-Overload & Lexical Expansion)
- **Tỷ lệ kiến thức mới theo trạng thái:**
  - `NORMAL`: **70% ôn lỗi & cụm đã học / 30% mở rộng từ vựng & cấu trúc mới**.
  - `RAMP_UP` (#1 / #2): **80% ôn / 20% mới** → **75% ôn / 25% mới**.
  - `EASE_OFF`: **85% ôn chắc nền / 15% mới**.
- **Quy tắc Chuyển tiếp Mềm & Mở rộng Từ vựng (`Smooth Bridge Rule` — 2 bài kế nhau không khác quá nhiều):**
  - **Giữ 70–80% vốn từ & khung câu quen** từ bài ngay trước, chỉ mở thêm **1 nhánh chủ đề nhỏ** và nạp đúng hạn mức **Mục 5B** (`A1: 1–2 từ mới/bài`, `A1+: 2–3`, `A2: 2–3 cụm`, `B1+: 4–5 cụm`).
  - **CẤM nhảy cóc chủ đề kèm 4–6 từ lạ cùng lúc:** Muốn sang chủ đề mới phải **bắc cầu qua 2–3 bài liên tiếp**:
    - *Sai (quá khác):* #19 *ở nhà – gia đình – phòng khách* → #20 *trời lạnh mưa + mặc áo khoác + mang ô* (~6 từ lạ → bị ngợp!).
    - *Đúng (chuyển tiếp mềm):* #19 *ở nhà – phòng khách* → #20 *trời lạnh, có mưa + ở nhà uống trà nóng, đọc sách* (**+2 từ:** `cold`, `rainy`) → #21 *trời lạnh + mặc áo khoác ấm* (**+2 từ:** `wear`, `jacket`) → #22 *trời mưa + mang ô* (**+1 từ:** `umbrella`).
  - **Chống "học tủ" 1 nhóm từ:** Sau 2–3 bài giữ cùng bối cảnh để vững từ mới, bắt buộc bắc cầu sang chủ đề kế tiếp trong kho Mục 5B — **không đứng yên 5–6 bài liên tiếp trên đúng 1 bộ từ cũ**.
  - **CẤM nâng bậc ảo chỉ vì ngữ pháp đúng trên 1 bộ từ lặp lại:** Khi chấm bài, luôn ghi nhận **từ/cụm mới học viên dùng đúng** và kiểm tra **Cổng 8** trước khi cho thi/đậu Checkpoint.
  - **Nhắc lại từ vựng ngắt quãng (`Spaced Lexical Recycling`):** Mỗi bài mới kéo lại tự nhiên **1–2 từ mới đã học từ 3–5 bài trước** để biến từ vựng thụ động thành vốn từ dùng được ngay.
- **Quy tắc tăng 1 trục mỗi bài (One-Axis Rule):** Giữa 2 bài liên tiếp, chỉ được tăng **tối đa 1 trục**: Độ dài, HOẶC Format mới, HOẶC 1 cấu trúc ngữ pháp mới — tuyệt đối không tăng dồn 2–3 trục cùng lúc. *(Từ vựng mới theo hạn mức Mục 5B vẫn được duy trì đều ở mọi bài ở trạng thái `NORMAL`.)*
- **Quy tắc 1 Tình huống – 1 Mạch chuyện (Single-Context Cohesion Rule & Story-First):**
  - **Đảo ngược quy trình soạn đề (`Story-First, Checklist-Second`):** Luôn nghĩ ra **1 tình huống đời thật hoàn chỉnh trước** (như tin nhắn, đoạn hội thoại hoặc cập nhật công việc thật, đọc trơn tru bằng tiếng Việt) — sau đó mới chọn từ mới và lỗi cũ khớp tự nhiên vào tình huống đó. **Nếu mục tiêu ôn nào không lọt vừa tự nhiên thì hoãn sang bài sau**, tuyệt đối không ép câu chuyện uốn theo checklist.
  - **CẤM tuyệt đối** ghép các câu rời rạc không liên quan nhau (VD: câu 1 khen mèo rồi nhảy sang hỏi lịch rảnh, câu 2 lại đáp chuyện uống trà/xem phim) chỉ để cố nhồi cho đủ checklist từ vựng/lỗi cũ.
  - **3 Phép thử cơ học bắt buộc trước khi ghi vào D1 (`Pass/Fail` — trượt 1 phép thử là PHẢI viết lại):**
    1. **Phép thử Tóm tắt 1 câu (`One-Line Test`):** Phải gom được cả bài thành **1 ý duy nhất**, không dùng *"và"* để nối 2 việc khác nhau *(VD Fail: "Lan khen mèo và hỏi rảnh, Sương uống trà và xem phim" · Pass: "Lan hẹn chiều Chủ nhật qua phòng khách chơi với mèo của Sương")*.
    2. **Phép thử Bám ý trực tiếp (cho hội thoại):** Lượt sau **bắt buộc trả lời đúng câu hỏi/lời rủ/nhận xét** của lượt trước và bám cùng đối tượng (hỏi về *mèo* → đáp về *mèo*). Che lượt 1 đi mà lượt 2 đổi hẳn chủ đề → **Fail**.
    3. **Phép thử Cắt / Đảo câu (cho đoạn văn):** Bỏ câu 1 hoặc đảo vị trí 2 câu sau mà đọc vẫn thấy bình thường → các câu chỉ đang xếp cạnh nhau chứ chưa có mạch liên kết (nguyên nhân → mong muốn → hành động/cảm xúc) → **Fail**.
  - **Rà thêm nhất quán mốc thời gian & bối cảnh:** Không nhảy giữa các mốc thời gian rời nhau (`tối Chủ nhật này` → thói quen chung → `hôm nay`) hoặc đổi địa điểm đột ngột không có cầu nối.
  - **Bước duyệt độc lập:** Tách rõ bước viết nháp và bước kiểm duyệt — bắt buộc tự đối chiếu 3 phép thử trên **và ghi rõ câu tóm tắt 1 dòng** trước khi `INSERT` vào D1 (không tự gật đầu ngay trên bản nháp đầu tiên).
- **Mật độ gài Active Recall vừa sức (không nhồi nhét):**
  - **Bậc `A1 – A1+` (2–3 câu):** chỉ gài **tối đa 1 mục tiêu lỗi chính/bài** (ưu tiên `🔴` trước; chỉ thêm mục thứ 2 nếu lọt tự nhiên không cần đổi ý câu chuyện) và **dành ít nhất 1 câu thuần mạch chuyện** không gánh chỉ tiêu.
  - **Bậc `A2 – C2` (≥ 4 câu):** gài **tối đa 2–3 mục tiêu ôn tập** (`1–2 🔴` + `1–2 🟡`) gắn chặt vào cùng 1 bối cảnh.
- **Đề tiếng Việt tự nhiên 100%:** Viết như người Việt nhắn tin hoặc trao đổi công việc thật, đọc trơn tru không bị gượng hay lắp ghép.

### B. Từ điển chống Văn phong Hàn lâm (`❌ CẤM` → `✅ TỰ NHIÊN`)
Bản sửa (`**Sửa:**`) và đề bài bắt buộc dùng tiếng Anh tự nhiên kiểu giao tiếp thật (Anh – Anh / Quốc tế), **KHÔNG** dùng văn phong bài luận IELTS/hàn lâm:

| Văn phong hàn lâm / Cứng nhắc (`❌ CẤM`) | Văn phong tự nhiên công sở / đời thường (`✅ DÙNG`) |
| :--- | :--- |
| `Furthermore, ...` / `Moreover, ...` | `Also, ...` / `On top of that, ...` / `Plus, ...` |
| `Utilize` / `Make use of` | `Use` |
| `Commence` / `Initiate` | `Start` / `Kick off` |
| `Purchase` / `Acquire` | `Buy` / `Pick up` / `Get` |
| `Assist` / `Render assistance` | `Help` / `Give a hand` |
| `Inquire` | `Ask` / `Check` |
| `Prior to` / `Subsequent to` | `Before` / `After` |
| `Sufficient` / `Insufficient` | `Enough` / `Not enough` |
| `In order to` (lạm dụng) | `To` |
| `I would like to inform you that...` | `Just a quick heads-up that...` / `Wanted to let you know...` |
| `Please do not hesitate to contact me` | `Feel free to reach out` / `Let me know if you need anything` |
| `At your earliest convenience` | `When you get a chance` / `By tomorrow afternoon` |
| `Resolve the issue promptly` | `Fix this quickly` / `Get this sorted soon` |
| `Regarding the matter of...` | `About...` / `On...` |
| `In conclusion, ...` / `To sum up, ...` | `Overall, ...` / `So in short, ...` |

### C. Quy chuẩn 12 Format xoay vòng (Không lặp cùng format 2 bài liên tiếp)

| Nhóm | Format | Cấu trúc & Tông giọng chuẩn |
| :-: | :--- | :--- |
| **Đời sống (`A1–A2+`)** | 1. Giới thiệu bản thân | 2–4 câu thân thiện, ngôi `I`, thì hiện tại đơn. |
| | 2. Tin nhắn bạn bè | Mở bằng `Hi/Hey [Tên],`, câu ngắn, tự nhiên, có câu hỏi hoặc lời rủ. |
| | 3. Hội thoại 2–3 lượt | Tách từng lượt trên 1 dòng riêng (`Lan: ...` / `Suong: ...`), ngắn gọn như nói chuyện thật. |
| | 4. Nhật ký / Kể chuyện cuối tuần | Mở bằng mốc thời gian (`Last weekend, ...`), mạch kể tự nhiên, kết bằng cảm nghĩ. |
| | 5. Kế hoạch / Thói quen hằng ngày | Sắp xếp theo trình tự sáng → chiều → tối hoặc thứ tự hành động. |
| **Công sở & IT (`A2+–C2`)** | 6. Email công việc nội bộ | Tách rõ: Lời chào (`Hi team,`) → 1–2 đoạn ngắn → Lời nhờ/deadline → Kết (`Thanks,`). |
| | 7. Hội thoại / Cập nhật Slack | Gọn, trực diện (`Heads-up team:`, `Quick update:`), có thể 2 lượt hỏi–đáp giữa 2 đồng nghiệp. |
| | 8. Mini-RFC so sánh 2 phương án | Bối cảnh 1–2 câu → `Option 1` vs `Option 2` (mỗi ý 1 dòng) → Đề xuất & xin góp ý. |
| | 9. Runbook xử lý nhanh | Tiêu đề tình huống → Các bước đánh số `1. / 2. / 3.` dùng câu mệnh lệnh gọn (`Check...`, `Restart...`). |
| | 10. Cập nhật Stand-up | 3 ý ngắn gọn tách dòng: Hôm qua làm gì · Hôm nay làm gì · Đang vướng gì (Blocker). |
| | 11. Review PR / Góp ý thiết kế | Khen điểm tốt trước → Nêu 1–2 góp ý mềm (`Could we...`, `Might be worth...`) → Chốt. |
| | 12. Post-mortem / Email sự cố khách hàng | Minh bạch, lịch sự: Chuyện gì xảy ra → Đã khắc phục ra sao → Bước phòng ngừa tiếp theo. |

### D. Quy chuẩn kỹ thuật `items.feedback` (Khớp 100% parser `public/index.html`)
Hàm `renderMiniMarkdown` trong `public/index.html` tô màu từng dòng (phân tách bằng `<br>`) theo 2 regex cố định:
- **Dòng xanh (`fb-good`):** phải khớp `hasPraiseWord` (`rất tốt|hoàn hảo|đúng rồi|đúng chuẩn|đúng cách|rất chuẩn|dùng đúng|trôi chảy|ý tốt|chính xác|tốt!|\bđúng[\.,!]`) và **TUYỆT ĐỐI KHÔNG** chứa bất kỳ từ nào trong `hasErrorWord`:
  > `thiếu`, `nhầm`, `sót`, `lỗi`, `sai`, `chưa`, `không đúng`, `thay bằng`, `thay vì`, `đổi`, `bỏ \``, `cần thêm`, `cần viết`, `gõ nhầm`, `nên dùng`, `không dùng`, `không nói`, `thêm \``, `tự nhiên nhất là`, `tự nhiên hơn là`, `chia \``
- **Cấu trúc chuẩn bắt buộc của `items.feedback` (gọn sạch, thân thiện trên màn hình điện thoại):**
  - **CẤM hiển thị** các mã/trạng thái nội bộ trong `items.feedback`: `(1 Major, 1 Minor · 0 🔴 · Chuỗi lên A1+: 0/5)`, mã lỗi (`G1`, `M3`, `V1`, `P2`...), nhãn vòng đời (`mở lại 🟡 0/2`, `nâng lên 🔴`, `dính 🚫`), tên quy tắc tốt nghiệp dài dòng. Toàn bộ thông tin kiểm toán đó **CHỈ lưu trong `notes.content`**.
  1. **Dòng 1 (Tô xanh):** `- Rất tốt! (**XX/100**) [Khen ngắn gọn điểm làm đúng; KHÔNG dùng từ cấm ở trên].`
  2. **Các dòng lỗi (Tô vàng/cam — MỖI Ý 1 DÒNG RIÊNG):**
     - `<br>- **Câu/Lượt X:** \`cụm chưa đúng\` → **\`cụm đúng\`** (giải thích ngắn gọn 1 câu).`
     - **CẤM** gộp nhiều lỗi vào 1 dòng bằng dấu chấm phẩy `;`.
  3. **Dòng cuối (Tô xanh dương + Nút 🔊 Nghe):**
     - `<br>- **Sửa:** *Đoạn tiếng Anh chuẩn tự nhiên...*`

### E. Quy chuẩn sạch TTS cho dòng `**Sửa:**` (ElevenLabs Daniel UK Male)
Hàm `extractFixText` trong `public/index.html` lấy nguyên văn nội dung sau `- **Sửa:**` (chỉ xóa dấu `*` và `` ` ``) rồi gửi thẳng tới API giọng đọc UK Nam. Vì vậy, bên trong dòng `**Sửa:**`:
- **CẤM tuyệt đối:**
  - Thẻ ngoặc vuông đầu dòng: `[Slack #ops-team]`, `[Runbook]`, `[Email]`.
  - Dấu gạch chéo liệt kê/lựa chọn: `S3/R2` → viết **`S3 or R2`**; `upgrade/expansion` → chọn **1 từ tự nhiên nhất** (`upgrade`); `he/she` → chọn 1 ngôi cụ thể.
  - Ghi chú tiếng Việt hoặc giải thích trong ngoặc đơn `(nghĩa là...)`.
  - Ký hiệu mũi tên `→`, `=>`, dấu gạch ngang đôi `--`, dấu hoa thị liệt kê rời rạc.
- **KHUYẾN KHÍCH & BẮT BUỘC VỀ BỐ CỤC:**
  - **Giữ nguyên bố cục xuống dòng giống hệt đề tiếng Việt:** Nếu đề tiếng Việt có xuống dòng, gạch đầu dòng (`- Hôm qua:`, `- Hôm nay:`, `- Đang vướng:`), bước đánh số (`1. / 2. / 3.`), lời chào Email hay hội thoại nhiều lượt, thì trong dòng `- **Sửa:**` **BẮT BUỘC dùng ký tự `\n` để xuống dòng tương ứng** (KHÔNG dùng `<br>` bên trong khối `**Sửa:**` vì `<br>` dùng để tách các dòng góp ý khác nhau). Hàm `renderMiniMarkdown` sẽ hiển thị xuống dòng chuẩn và `extractFixText` sẽ tự gom mượt thành 1 nút 🔊 đọc liền mạch.
  - Dùng dấu chấm `.`, phẩy `,`, hai chấm `:`, hỏi chấm `?` rõ ràng để giọng Daniel UK ngắt nghỉ tự nhiên.
  - Các viết tắt IT chuẩn (`API`, `SQL`, `CPU`, `S3`, `R2`, `v2.4`, `500 errors`) giữ nguyên vì ElevenLabs đọc rất chuẩn.

### F. Quy trình 11 bước bắt buộc cho MỖI phiên Chấm bài & Ra đề mới (SOP)
1. **Xác định đúng học viên** (`leducst1@gmail.com` hay `suongtranst1@gmail.com`) — không bao giờ nhầm lẫn dữ liệu 2 tài khoản.
2. **Đọc D1 trước khi làm:** truy vấn `items` (bài mới nhất + 5 bài gần nhất) và `notes` hiện tại của học viên đó.
3. **Chấm từng lỗi đối chiếu Mục 1:** gán mã (`G1–G8`, `M1–M3`, `V1–V3`, `P1–P4`), kiểm tra 10 Audit Rules và đối chiếu danh sách `🔴`/`🟡` trong `notes`.
4. **Tính điểm chính xác theo công thức** (kiểm tra trần từng nhóm A/B/C/D và phạt `🔴`).
5. **Kiểm tra Điều kiện chặn (`🚫`)** của bậc hiện tại ở Mục 6.
6. **Cập nhật Máy trạng thái (Mục 2):** cập nhật `streak`, xác định trạng thái mới (`NORMAL / CHECKPOINT / RAMP_UP / EASE_OFF / STEP_DOWN`), kiểm tra đủ **8 Cổng** (bao gồm **Cổng 8 — Từ vựng & Chủ đề**) nếu vừa chấm Checkpoint.
7. **Cập nhật Vòng đời Điểm yếu (Mục 3):** chỉ cộng `+1` nếu có `Active-Test`; tốt nghiệp lên `🟢` hoặc nâng lên `🔴 (0/3)` theo đúng quy tắc.
8. **Soạn `items.feedback`** đúng chuẩn UI Highlighting (Mục 8D) + sạch TTS (Mục 8E) rồi ghi vào D1.
9. **Cập nhật `notes.content`** theo đúng Mẫu chuẩn bên dưới (bao gồm chủ đề & từ mới đã nạp ở Mục 5) rồi ghi vào D1.
10. **Tự động cập nhật bảng `flashcards` trên D1 (không dùng chủ đề):** sau mỗi lần chấm bài, nếu học viên **dùng sai, dịch sát chữ, quên hoặc viết sai chính tả từ/cụm từ nào** (không thêm lỗi dấu câu thuần túy như thiếu dấu cách/viết hoa sau `,`, không thêm từ đã làm đúng):
    - Chuẩn hóa `front` (gộp khoảng trắng thừa, ngắn gọn `1 từ` hoặc cụm `2–5 từ`), để trống `topic = ''`, kèm nghĩa tiếng Việt gọn `back`, câu ví dụ sạch TTS `example` (không `/`, `[...]`, tiếng Việt), và mẹo nhớ ngắn `note`.
    - **Nếu chưa có** (kiểm tra trùng không phân biệt hoa/thường `LOWER(TRIM(front))` — D1 đã khóa bằng unique index `idx_flashcards_user_front`): `INSERT` mới với `due_at = 0` để hiện nút **Bắt đầu ôn** ngay.
    - **Nếu đã có nhưng học viên tái phạm trong bài dịch mới:** `UPDATE` đưa thẻ về cần ôn lại ngay theo **FSRS-5 lapse** (không xóa `stability` về `0` — giữ nền trí nhớ cũ `S' = max(0.1, min(S, w11 * D^(-w12) * ((S+1)^w13 - 1) * exp(w14*(1-R))))`, tăng `D`, `lapses = lapses + 1`, `state = 'relearning'`, `reps = 0`, `interval_days = 0`, `due_at = 0`, `last_rating = 'again'`, cập nhật `example`/`note` nếu cần).
11. **Nếu ra bài mới:** kiểm tra Rào chắn độ khó (`ĐƯỢC PHÉP / CẤM`), áp dụng **Chuyển tiếp Mềm** (giữ 70–80% từ/khung quen của bài ngay trước, chỉ đổi dần 1 nhánh chủ đề nhỏ và nạp đúng **hạn mức từ/cụm mới ở Mục 5B**), **soạn theo `Story-First, Checklist-Second`** (nghĩ 1 tình huống đời thật hoàn chỉnh trước rồi mới chọn mục tiêu lọt vừa tự nhiên; mục không hợp thì hoãn sang bài sau), **tách bước duyệt chạy bắt buộc 3 Phép thử cơ học `Pass/Fail` + ghi câu tóm tắt 1 dòng** (*Tóm tắt 1 câu không nối "và"*, *Bám ý trực tiếp cho hội thoại*, *Cắt/Đảo câu cho đoạn văn* + nhất quán mốc thời gian/bối cảnh — trượt 1 phép thử là PHẢI viết lại), gài Active Recall vừa sức (`A1–A1+: tối đa 1 mục tiêu lỗi chính + ≥ 1 câu thuần mạch chuyện`, `A2–C2: 2–3 mục tiêu`) và đúng độ dài theo trạng thái rồi mới insert đúng **1 bài/lần** vào D1.

### G. Mẫu chuẩn `notes.content` trên Cloudflare D1
```markdown
### 1. Tổng quan
- **Trình độ:** **<Bậc>** *(Trạng thái: <NORMAL/CHECKPOINT/RAMP_UP/EASE_OFF> | Chuỗi lên <Bậc kế>: X/5 | Điểm gần nhất: Y/100)* | **Hoàn thành:** N bài.
- **Định hướng:** <Chủ đề>, <độ dài chuẩn>, phong cách tự nhiên (không hàn lâm), xoay vòng format & mở rộng từ vựng theo `GRADING_RUBRIC.md`.

### 2. Nhật ký gần nhất (5 bài)
- **#<num>** (*<Format>* · Chủ đề: *<Topic>* — **<Điểm>/100**, <0 Major / X Minor>): <Tóm tắt điểm đạt, từ mới & điểm sửa>.

### 3. Kỹ năng đã vững (🟢)
- <Kỹ năng đã tốt nghiệp từ 🟡/🔴 hoặc đã chứng minh ổn định>

### 4. Điểm yếu cần khắc phục (Ưu tiên 🔴 trước, 🟡 sau — tối đa 8 mục)
- 🔴 **(0/3)** **<Tên quy tắc gốc>:** ❌ `...` → ✅ `...` · *Mẹo nhớ:* ...
- 🟡 **(1/2)** **<Tên quy tắc gốc>:** ❌ `...` → ✅ `...` · *Mẹo nhớ:* ...

### 5. Từ vựng, Collocation & Chủ đề đã phủ (Cổng 8)
- **Chủ đề chuỗi hiện tại:** <Liệt kê các chủ đề trong 5 bài gần nhất> (`X/3` hoặc `X/4`)
- **Từ/cụm mới đã nạp (`Y/<hạn mức>`):** `...` · `...` · `...`

### 6. Lộ trình 1–2 bài tới
- Bài kế tiếp: <Format dự kiến> · **Chủ đề mới:** <Topic khác bài trước> · **Từ mới mục tiêu:** <2–6 từ/cụm> · gài ôn <danh sách lỗi cụ thể>.
```

### H. Hồ sơ riêng từng học viên
- **Đức (`leducst1@gmail.com`):**
  - Bậc hiện tại: **`B1+`** · Trạng thái: `NORMAL` · `0 🔴` · `streak: 0/5` · Đã hoàn thành: `84` bài (điểm gần nhất `80/100`).
  - Chủ đề: **IT System / Engineering thực tế**, `1 bài/lần` (`4–6 câu`, `90–125 từ`), **4–5 cụm mới/bài**, xoay vòng chủ đề kỹ thuật & format, văn phong công sở tự nhiên (không hàn lâm), giọng UK Nam.
- **Sương (`suongtranst1@gmail.com`):**
  - Bậc hiện tại: **`A1`** · Trạng thái: `NORMAL` · `0 🔴` · `streak: 0/5` · Đã hoàn thành: `19` bài (điểm gần nhất `94/100`, đang làm `#20`).
  - Chủ đề: **Giao tiếp đời thường hằng ngày**, `1 bài ngắn/lần` (`2–3 câu`, `25–40 từ`, 1 mạch chuyện liền mạch), **1–2 từ mới/bài** theo quy tắc **Chuyển tiếp Mềm** (giữ 70–80% từ quen, bắc cầu sang chủ đề mới qua 2–3 bài để không bị ngợp).
