# Kiến trúc Góc học tập

Tài liệu cho người sửa mã (thường là Claude). Cập nhật lần cuối: 16/12/2026 (bản 0245, sau đợt tối ưu lượt đọc 0237–0244). Một số mục bên dưới còn mô tả từ thời bản v19; mục nào có ghi ngày là đã kiểm lại.

## Tóm tắt

- **Trang web tĩnh** trên GitHub Pages: `https://nhaminh-hoctap.github.io/hoc-tap/`. Không có bước build: sửa tệp nào thì trang chạy đúng tệp đó.
- **Dữ liệu học** trên Firebase Firestore, dự án `hoc-tap-c8925`, đăng nhập ẩn danh. Mọi dữ liệu nằm dưới `families/<mã gia đình>/…`.
- **Mã gia đình** chỉ có trong đường link `…/#ma=<mã>` mở một lần trên mỗi máy, được lưu vào `localStorage` (`hoc_family_code`). Mã này **không bao giờ** được ghi vào kho (kho công khai).
- Ba ứng dụng học vốn được viết để chạy trên Claude. `claude-shim.js` giả lập đúng các hàm `claude.use('db' | 'user' | 'downloads')` nên ba ứng dụng chạy trên web mà gần như không phải sửa.
- Hai bé: `anhphong` (Anh Phong, lớp 2, màu cam, linh vật khủng long) và `thanhnghi` (Thanh Nghị, lớp 6, màu xanh lá, linh vật tên lửa).

## Các tệp

| Tệp | Vai trò |
|---|---|
| `index.html` | Trang chính (khung chung): chọn bé, trang của bé, Góc bố mẹ, Cách chơi, báo cáo tuần, sao lưu; tải và "gắn" từng ứng dụng con vào cùng trang; thanh trên cùng chung `#pbar`. |
| `claude-shim.js` | Cầu nối Firebase: đọc mã gia đình từ link, đăng nhập ẩn danh, bọc Firestore để mọi đường dẫn tự thêm tiền tố `families/<mã>/`. `user.id()` luôn trả `gia-dinh`. |
| `giongdoc.js` | `window.GIONG`: giọng đọc chung cho mọi máy (bản 0120). `GIONG.say(chữ | [[chữ,'vi'|'en'],…], {lang, rate, voice:{en}, onend})`, `GIONG.stop()`. Chọn giọng có sẵn đúng ngôn ngữ (giọng tốt trước), không có thì hiện lời nhắc cách cài giọng theo loại máy (đọc qua mạng đã tắt ở bản 0122 vì Chrome chặn). **Từ bản 0165: giọng tải về máy** — bộ giọng Piper trong `giong/` (vi.onnx, enf.onnx cô Lessac, enm.onnx thầy Ryan + onnxruntime-web + piper_phonemize, ~90 MB), tải ngầm sau 3 giây, cất IndexedDB `giong-ai`; có thì ưu tiên (`GIONG.ai.status()`, `GIONG.setEn('enf'|'enm'|'may')`, `say(..., {ai:false})` để dùng giọng máy). sw.js bỏ qua tệp lớn trong `giong/`. Bản thử đặt `window.GIONG_GOI` (tệp .txt base64) trong htc-shim.js. Mọi môn gọi nó khi có; mở riêng lẻ (không qua trang chính) thì dùng mã đọc cũ của từng tệp. **Từ bản 0242 (16/12/2026):** bộ giọng tải về dựng và đọc câu trong Web Worker `giong/doc-nen.js` (nhận `cfg` / `sess` / `say`, đọc tệp giọng từ IndexedDB `giong-ai`, trả âm thanh), trang không khựng; máy không có Worker hay Worker lỗi thì tự quay về đọc ngay trên trang như cũ. Một bộ tách âm piper dùng lại cho mọi câu. |
| `am/` | **Âm thanh từ vựng thu sẵn (bản 0253):** `ds.json` (khoá từ theo thứ tự, 100 từ/gói) và `enf/`, `enm/` (gói `<số>.json`: `{"w":{khoá:[mp3 base64, giây]}}`), thu bằng chính giọng tải về. `giongdoc.js` (khối `AM`) tải gói khi cần (Từ vựng gọi `GIONG.ai.pre`), cất IndexedDB `giong-am` (khoá `p|giọng|từ`), đọc ngay kể cả khi giọng chưa dựng xong; câu đọc bằng giọng tải về cũng được cất (`c|giọng|tốc độ|câu`, tối đa ~40 MB). `sw.js` không lưu `am/`. |
| `bank.js` | `window.BANK`: kho Sao thưởng chung, quy tắc sao Toán / Tiếng Việt / Ngữ văn (`RULES`), khung tên & danh hiệu (`nameplate`), cửa sổ chúc mừng nhận sao, nhật ký toàn diện (`BANK.log`). Danh sách các bé `KIDS`. **Danh mục chỗ lưu tiến độ (bản 0243):** `BANK.PROG = {lop1, lop2, lop3, 'lop3-su', lop5, lop7: [tài liệu dưới data/users/gia-dinh/, khoá máy]}` và `BANK.PROG6` (các `store` lớp 6); `thidua.js`, Theo dõi học tập và Sao lưu đọc từ đây, thêm lớp hay bé dùng chung thì sửa một chỗ này. |
| `thidua.js` | `window.THIDUA`: đấu trường tuần, điểm ngày/tuần, linh vật lớn lên, khiên giữ chuỗi, rương báu, nhiệm vụ hôm nay, cảnh báo bố mẹ, Cách chơi, báo cáo tuần. |
| `monhoc.js` | `window.MONHOC`: huy chương Toán (20) và Tiếng Việt / Ngữ văn (20) cho cả 6 bạn: chặng theo mục lục SGK, điều kiện, đếm từ dữ liệu `THIDUA` (`MONHOC.defs`, `MONHOC.ready`). Từ vựng nối vào `badgeDefs`. |
| `tuvung.html` | Ứng dụng Học từ vựng tiếng Anh (cả 2 bé). Cũng là nơi chạy **Sao thưởng**, **Huy hiệu** và các mục bố mẹ: chấm sao, báo cáo, cài đặt từ vựng. |
| `words.json` | Danh sách 3.000 từ của mỗi bé, đúng thứ tự học. |
| `lop2.html` | "Vở Vui Lớp 2": Toán 2 và Tiếng Việt 2 (SGK Kết nối tri thức), bài giảng, luyện tập, kiểm tra, cộng trừ nhanh, bảng cửu chương. |
| `lop1.html`, `lop3.html`, `lop5.html`, `lop7.html` | Cùng khung với Lớp 2 cho Hưng (lớp 1), Mun và Su (lớp 3), Pi (lớp 5), Khôi (lớp 7); mỗi tệp có bài học, luật thưởng, kì thi riêng của lớp. |
| `gop.js` | **Gộp và gửi bài giữa các máy (bản 0384):** phép gộp của Từ vựng (`mergeKidVal`), năm môn nhỏ (`GOP.NHO.<môn>.gop`), Nuôi thú (`GOP.merge3`), bản chép `mergeDoc` (lop-chung.js) và `merge6` (lop6.html) cho trang chính; `GOP.tx` đọc, gộp, ghi trong một lần chốt; `GOP.may` lưu năm môn nhỏ; `GOP.bu` trang chính gửi bù bài còn nằm trên máy; `GOP.soTom`, `GOP.soLech` đối soát mỗi ngày. |
| `lop-chung.js` | **Phần chung của các môn lớp 1, 2, 3, 5, 7 (bản 0244):** 111 hàm trước đây chép y hệt trong cả năm trang lớp (lưu và đồng bộ tiến độ `lsGet`, `flush`, `syncNow`…, đọc to, làm bài, kiểm tra, tính nhanh, cửa sổ). Nạp bằng `<script src="lop-chung.js?v=N">` trước các khối mã của trang lớp. Hàm ở đây dùng biến riêng của từng lớp (`LS`, `KID2`, `st`, `REG`, `PERIODS`…) nên chỉ gọi được sau khi trang lớp chạy. Sửa hàm ở đây là sửa cho cả năm lớp; hàm cần khác nhau giữa các lớp thì chép về tệp lớp và xoá khỏi đây (tên hàm không được trùng ở hai nơi). |
| `itmc.html` | **Từ 0325 không còn bé nào học (đã thay bằng Toán nâng cao, `toannc.html`); giữ tệp để xem lại tiến độ cũ.** "🏅 Luyện thi Toán ITMC" (app `itmc`, từ 0080 Anh Phong; từ 0134 cả Mun lớp 3, Thanh Nghị lớp 6: trình tải đầu tệp đọc `PORTAL.kid` hoặc `#lop=3|6`, nạp `itmc-l3.js` / `itmc-l6.js` (đặt `window.ITMC_LV`: đề, chủ đề, bộ sinh câu `t3_`/`t6_` qua `window.ITMC_GEN`) rồi gọi `ITMC_BOOT`; bé không có ngày thi và Anh Phong sau 20/12 dùng lộ trình vòng `ROLL` (buổi tự sinh, `S.rc`, `S.rdd`)): luyện đề thi Toán quốc tế ITMC lớp 2 vòng Quốc gia (20/12/2026): 6 đề / phiếu bố mẹ tìm (190 câu), 7 chủ đề × đề sinh tự động, thi thử 90 phút chấm điểm như ITMC, lộ trình 14 ngày, sổ câu sai, từ vựng tiếng Anh của đề. Một tệp duy nhất (mã đề, bộ sinh câu, nội dung gộp sẵn); hình đề trong `img/itmc/`. Thưởng ⭐ và 🪙 riêng (`src: 'itmc'`, xem `SUA-NOI-DUNG.md`). Giọng đọc (từ 0081): khối "Giọng đọc" (`speak`, `spk()` dựng nút 🔊, `qParts`/`solParts`/`fbParts`, `SAYNEXT` đọc tự động sau khi vẽ màn), cài đặt `S.say`, `S.sayEn`; khối "ÂM THANH TRÊN iPAD" ở đầu tệp chép từ `lop2.html`. |
| `toannc.html` | "🧠 Toán nâng cao" (app `toannc`, thay ITMC): theo bé nạp `tnc-l2.js` (Anh Phong), `tnc-l3.js` (Mun, Su), `tnc-l5.js` (Pi), `tnc-l6.js` (Thanh Nghị, Zin), `tnc-l7.js` (Khôi) rồi `tnc-goc.js` (dạng câu dùng chung) và bài giảng `giang-tnc2/3/5/6/7.js`. Số thưởng ở `BANK.TNC`; bạn chỉ có xu thì chỉ nhận xu ở Kiểm tra chuyên đề và đề. Tiến độ: `data/users/gia-dinh/tnc-<bé>`. |
| `lop6.html` | "Vở ôn luyện lớp 6": Toán 6 và Ngữ văn 6 (SGK Kết nối tri thức), bài giảng, Hỏi thầy, luyện tập, sổ lỗi sai, ôn đến hạn, luyện viết, kiểm tra. |
| `muc.js`, `muc-h.js`, `muc-l1.js`, `muc-l2.js`, `muc-l2b.js`, `muc-l2c.js`, `muc-l3.js`, `muc-l3b.js`, `muc-l5.js`, `muc-l6.js`, `muc-l6b.js`, `muc-l6c.js`, `muc-l7.js`, `muc-v7.js`, `muc-tv.js`, `muc-tv2.js`, `muc-tv3.js` | Các mức của bài trên lớp (Mức 1, 2, 3, Kiểm tra bài, đề chặng, đề 30 câu). `muc.js`: phần chạy của lớp 1, 2, 3, 5, 7 (lớp 6 nằm trong `lop6.html`, khối `ml6…`); `muc-h.js`: hàm viết câu dùng chung; các tệp còn lại là câu Mức 2, 3 (`l<lớp>`: Toán, riêng `l1`, `l5` có cả Tiếng Việt; `v7`: Ngữ văn 7; `tv…`: Tiếng Việt 2, 3). |
| `hinh.js` | Vẽ hình cho câu hỏi và bài giảng Toán bằng nét: trong câu ghi `HV.m('cn', 12, 8, 'm')` (hoặc `<i class="hv" data-f="cn\|12\|8\|m"></i>`), `HV.ve()` vẽ khi hiện câu. Danh sách loại hình ở đầu tệp. |
| `giang.js`, `giang-l1.js`, `giang-l2.js`, `giang-l3.js`, `giang-l5.js`, `giang-tv2.js`, `giang-tv3.js`, `giang-l6.js`, `giang-v6.js`, `giang-l7.js`, `giang-v7.js`, `giang-tnc2/3/5/6/7.js` | Bài giảng từng bài (cách viết: Tư liệu 14). |
| `nuoithu.html` | "🐾 Nuôi thú" (app `thu`): chọn trứng, mua thức ăn bằng xu hoặc sao, cho ăn thì thú lớn, đặt tên, lễ nở trứng / lên cấp, 5 trò chơi (chưa xong tiếng Anh hôm nay thì cả Nuôi thú khoá; học xong tiếng Anh mới chơi, 3 lượt/ngày, chỉ tính khi chơi hết ván), 🏰 Thủ thành 20 cửa (ảnh `img/td/`) và ✈️ Phi đội thú (ảnh `img/pd/`), mỗi trò 2 lượt/ngày, phông nền, thăm thú của anh/em, âm thanh. Không cộng sao hay điểm. Mua bằng sao = `BANK.add` dòng sao âm (`k: petfood`). |
| `vuatv.html`, `vuatv-data.js` | "👑 Vua tiếng Việt" (app `vuatv`, từ 0209; bé mầm non thấy tên **Vua nhí**): đố chữ 10 câu mỗi ván (từ 0230: 7 câu chọn chữ đúng chính tả + 2 câu điền thành ngữ / ca dao / thơ, từ 0235 câu 9 là câu thành ngữ ít gặp của mức đó (⭐ Câu khó, danh sách `VT_HARD` trong vuatv.html); câu 10 là câu Vương miện điểm gấp đôi, luôn là câu sắp xếp: lớp 1–2 câu ngắn, lớp 3–4 xếp từ thành câu, lớp 5–7 câu thành ngữ, người lớn xếp chữ cái), 4 mức theo lớp (lớp 1–2, 3–5, 6–7, người lớn; bố mẹ đổi mức ở Góc bố mẹ → 👑), Vua nhí do máy tạo câu (chữ cái, số, đếm, lớn bé, phép cộng trong 10) và đọc to mọi câu. Mở sau khi xong tiếng Anh hôm nay. Xu: dòng `bankx` src `vt` (`BANK.VT`: ván nào cũng cần đúng từ 7/10, ván đạt 1/2/3 trong ngày +8/+6/+6, tối đa 20; mốc 20/60/150/300 ván; Bảng vàng tuần **một bảng chung cả nhà**, hạng 1–10 xu như đua tuần và rương `vtk<hạng>` mở ở Nuôi thú, hạng 1 thêm mảnh rèn `vts<số>`; máy đầu tiên mở từ thứ Hai ghi thưởng cho cả bảng, mỗi key một lần). `thidua.js` `vtXu` cộng vào xu, dòng 👑 trong Quà hôm nay và Cách kiếm xu. Kho câu `vuatv-data.js` (3.000 câu, mã câu `<mức>:<thứ tự>`, **chỉ nối thêm vào cuối mảng**); kiểm bằng `python3 -I tools/vuatv-kiem.py`. |
| `chat.js` | 💬 Nhóm chat (từ 0181, thay Sân chơi chung cũ): đám mây nổi ở mọi màn của bé (không ở màn hình chính) + khung chat (một nhóm chung người lớn và các bé) (Cả nhóm, chat riêng từng bạn), gửi sau bài tiếng Anh chính, 10 câu/ngày chung + riêng, 6:00–22:00, lọc từ, 🎤, 🔊, bản tin tự động. Nạp ở `index.html`, tự gắn lại sau khi mở ứng dụng (`GCHAT`). |
| `sanchoi.html` | Góc bố mẹ → 💬 Quản lý trò chuyện (app `chat`, chế độ parent): mở/đóng, khoá từng bạn, lời nhắn, xem/ẩn/xoá tin nhóm và chat riêng. Các bé mở app `chat` thì chỉ mở khung chat. |
| `img/thu/`, `img/fe/` | Hình thú (4 loài × 9 cấp, `<loài><cấp>.webp`), phông nền (`bg_<mã>.webp`) do bố mẹ tạo bằng Gemini; biểu tượng Fluent Emoji 3D (Microsoft, giấy phép MIT). `sw.js` lưu riêng hình một lần (`hoc-tap-hinh-v1`): đổi hình thì đổi tên tệp. |
| `sw.js` | Service worker: chạy như ứng dụng trên iPad, mở được khi mạng yếu. |
| `manifest.json`, `icon.png` | Thông tin "Thêm vào màn hình chính". |
| `.github/workflows/apply-patches.yml` | Tự áp dụng bản sửa trong `patches/`, xoá tệp patch, commit và yêu cầu GitHub Pages cập nhật. |
| `tools/hoctap.py` | Công cụ kiểm tra, nâng phiên bản, tạo bản sửa, thử trên trình duyệt. Xem `QUY-TRINH-SUA.md`. |

## Trang chạy như thế nào

1. `index.html` nạp Firebase compat 10.14.1 từ `www.gstatic.com`, rồi `claude-shim.js`, `giongdoc.js`, `gop.js`, `bank.js`, `thidua.js`, `monhoc.js` (cùng số `?v=N`).
2. Chưa có mã gia đình trên máy → hiện màn nhập mã (`#pFam`). Có mã → `BANK.ready` kết nối Firestore; trạng thái `BANK.state`: `loading` → `ok` (đã đồng bộ) / `off` (chỉ trên máy này) / `err`.
3. Các màn của trang chính (chỉ một màn hiện, hàm `show(id)`):
   - `#pWho` chọn bé · `#pKid` trang của bé (linh vật, 3 ô: sao / chuỗi ngày / điểm tuần, nhiệm vụ hôm nay, ô vào học, đấu trường)
   - `#pPin` nhập mã bố mẹ · Góc bố mẹ bốn ngăn (28/12/2026, thanh ngăn `#bmNav` do `bmNav()` vẽ, hiện cả khi mở ứng dụng từ đó): `#pPar` Hôm nay (`renderNay()`, thêm Tuần này) · Sao (`tuvung.html` chế độ `parent-sao`) · `#pParBan` Từng bạn (`renderBan()`) · `#pParMg` Quản lý; 5 phút không chạm thì tự khoá (`bmKiem()`) · `#pHow` Cách chơi
4. Bấm vào một ô học → `go(app)` → `mount(app, kid, mode)`:
   - tải tệp ứng dụng bằng `fetch(…, {cache:'no-cache'})`, tách bằng `DOMParser`, chép `<style>` vào `<head>`, thay toàn bộ `<body>`, chạy lại từng `<script>` theo thứ tự; gặp tệp ngoài (`<script src>`, như `lop-chung.js`) thì chờ tải xong mới chạy khối sau (bản 0244);
   - tạm "giả" sự kiện `DOMContentLoaded`/`load` để mã khởi động của ứng dụng chạy ngay;
   - chèn thanh chung `#pbar` lên đầu trang.
5. `window.PORTAL = {kid, app, mode, parent, home(), homeBtnHtml()}` cho ứng dụng con biết đang mở cho bé nào, ở chế độ nào. Về trang chính = `PORTAL.home()`: ghi `portal_nav_v1` rồi tải lại trang (sạch bộ nhớ).

| Ô bấm | Tệp | `PORTAL.mode` |
|---|---|---|
| Học từ vựng | `tuvung.html` | `learn` |
| Lớp 2 / Lớp 6 | `lop2.html` / `lop6.html` | `learn` |
| Sao thưởng | `tuvung.html` | `sao` |
| Huy hiệu | `tuvung.html` | `badges` |
| Bố mẹ: Thưởng · Phạt · Tiêu sao | `tuvung.html` | `parent-sao` |
| Bố mẹ: Báo cáo học từ vựng | `tuvung.html` | `parent-report` |
| Bố mẹ: Cài đặt Học từ vựng | `tuvung.html` | `parent-set` |
| Bố mẹ: Cài đặt Lớp 2 / Lớp 6 | `lop2.html` / `lop6.html` | `parent` |
| Luyện Toán ITMC (từ 0325 không còn bé nào) | `itmc.html` (+ `itmc-l3.js` / `itmc-l6.js`) | `learn` |
| Bố mẹ: Toán ITMC cũ · Anh Phong / Thanh Nghị (`p-itmc`, `p-itmc6`) | `itmc.html` | `parent` (mở thẳng màn Tiến độ) |

### Thanh trên cùng chung và nút Quay lại

- `BAR_CSS` trong `index.html` ẩn những phần trùng của từng ứng dụng (thanh tiêu đề, huy hiệu đồng bộ, nút thoát gốc) bằng bộ chọn `html.pbar …`.
- Nút **⬅ Quay lại** trên thanh chung bấm hộ nút quay lại gốc của ứng dụng. Hàm `backTarget()` liệt kê bộ chọn cho từng ứng dụng (ví dụ `#flash [data-exit]`, `#app .pagehead > .icon-btn:first-child`, `[data-act="quit"]`).
- ⚠️ **Đổi id/class/`data-act` của nút quay lại hay thanh tiêu đề trong một ứng dụng thì phải sửa cả `backTarget()` và `BAR_CSS`**, nếu không nút Quay lại sẽ biến mất hoặc thanh cũ hiện lại.

### Chạy như ứng dụng (sw.js)

- Trang và ứng dụng cùng nguồn (từ bản 0111): đã có bản lưu cùng số phiên bản thì mở ngay, đồng thời tải ngầm bản mới cho lần mở sau (tệp có `?v=N` thì không tải lại); chưa có thì lấy từ mạng, quá 4 giây hoặc mất mạng thì dùng bản đã lưu. Mỗi bản sửa đổi số `V` nên iPad tự lấy trọn bản mới. Trước 0111 luôn chờ mạng trước nên mỗi lần mở trang / về Trang chính chậm 3–5 giây.
- Thư viện Firebase (gstatic): dùng bản đã lưu, cập nhật ngầm. Dữ liệu Firestore không đi qua service worker.
- Chỉ đăng ký khi trang chạy qua `https:`.

## Số phiên bản

Các tệp `claude-shim.js`, `giongdoc.js`, `gop.js`, `bank.js`, `thidua.js`, `monhoc.js` được nạp kèm `?v=N`; `lop-chung.js?v=N` trong năm trang lớp; `giong/doc-nen.js` mang theo số `?v=` của `giongdoc.js`; `sw.js` có `V = 'hoc-tap-vN'` và danh sách `CORE` cùng số đó. **Mỗi bản sửa nâng N lên 1** (lệnh `python3 -I tools/hoctap.py nangban`, nâng cả số trong các trang lớp) để iPad bỏ bản cũ và tải bản mới; `kiemtra` báo lỗi nếu số không khớp. Các tệp `.html` luôn tải `no-cache` nên không cần số phiên bản.

## Bản đồ dữ liệu Firestore (dưới `families/<mã>/`)

| Đường dẫn | Ai ghi | Nội dung |
|---|---|---|
| `sync/<khóa>` hoặc `sync/<khóa>.<bé>` | Từ vựng | Mỗi khóa `localStorage` trong `SYNC_KEYS` là một tài liệu `{v: "<json>", t, d}`. Dữ liệu theo bé tách `.anhphong` / `.thanhnghi`. Quá 60.000 ký tự thì chia mảnh: tài liệu chính `{c: số mảnh}` và các mảnh `sync/<id>~0`, `~1`… `{p: "…"}`. |
| `bankx/<bé>/e/<id>` | `bank.js` | Mỗi lần nhận sao Toán / Tiếng Việt / Ngữ văn / cúp tuần là **một tài liệu riêng** `{id, t, v, r, src, k, key, day, void?}` để nhiều máy ghi cùng lúc không đè nhau. Huỷ một dòng = đặt `void: true` (từ 0241 kèm một dòng đánh dấu huỷ mới để máy chỉ đọc dòng gần vẫn biết). Thưởng có `key` dùng mã cố định suy từ key (0240), hai máy không ghi trùng. |
| `bankx/<bé>` | `bank.js` (bản 0241) | **Bản tóm tắt kho sao** `{v:1, upTo, n, a: chuỗi JSON các dòng, at, dev}`: các dòng trước mốc `upTo` chép gọn vào một tài liệu; máy mở trang đọc tài liệu này (1 lượt) rồi chỉ đọc các dòng có `t >= upTo`. Không xoá dòng nào. Khoảng 10 ngày một máy dựng lại (mốc = dòng mới nhất − 7 ngày). |
| `nhatky/<bé>/e/<id>` | `bank.js` (`BANK.log`) | Nhật ký toàn diện: mỗi việc một dòng `{t, ma, ty, …}` (nhận/tiêu sao, xu, tụt chuỗi…). Đọc ở Góc bố mẹ → Nhật ký (400 dòng mới nhất của một bé, chỉ khi mở), ô cảnh báo (chỉ dòng `ty` ∈ tut, chan, lui, 10 phút một lần, bản 0237), Sao lưu (2 ngày gần nhất, bản 0239), sao lưu Drive (từ đầu hôm qua). Tài liệu đầu `nhatky/<bé>` là mốc nhật ký của `thidua.js`. |
| `loi/<máy>` | `index.html` (bản 0247, Sổ lỗi) | Mỗi máy một tài liệu `{dev, v, at, a:[{m, f, l, a, k, v, n, t0, t, s?}]}`: lỗi trang gặp trên máy đó trong 7 ngày (gộp lỗi trùng, tối đa 30 loại; bỏ lỗi mất mạng). Máy ghi tối đa 10 phút một lần và chỉ khi có lỗi mới (bản đọc tại chỗ: localStorage `loi_v1`). Góc bố mẹ → Nhật ký và cảnh báo → 🐞 Sổ lỗi chỉ đọc khi bấm xem. |
| `chup/kp-<lúc>`, `chup/kp-ds` | `index.html` (bản 0249, Khôi phục từ tệp sao lưu) | Bản các tài liệu sắp bị khôi phục ghi đè, cất ngay trước khi ghi: `chup/kp-<ngày>-<giờphútgiây>` `{c, t, dev, n, size, kind:"kp", mode}` và các phần `~0, ~1…` `{p}` (chuỗi JSON cùng dạng tệp sao lưu, khôi phục lại được bằng chính mục này). `chup/kp-ds` `{a:[{id, t, c, mode, kids}]}` là danh sách, bản cũ hơn 14 ngày tự xoá khi khôi phục lần sau. |
| `league/<thứ Hai yyyy-mm-dd>` | `thidua.js` | Kết quả tuần `{wk, s:{bé: điểm}, win, good, sh, at}`; tự chốt khi mở trang vào tuần sau. |
| `data/users/gia-dinh/sync` | Lớp 2 | Tiến độ Lớp 2 (các lượt luyện, bài kiểm tra, luyện nhanh, cài đặt), lưu dạng `{json: "<chuỗi JSON>", t}` vì Firestore không nhận mảng lồng mảng. `…/progress` là bản cũ. |
| `data/users/gia-dinh/lop3-su` | `lop3.html` (khi bé là Su) | Tiến độ Toán · Tiếng Việt lớp 3 **riêng của Su** (từ 0137), cùng dạng `data/users/gia-dinh/lop3` của Mun. Bé dùng chung một ứng dụng với bạn khác thì có `store` trong `bank.js` KIDS: `lop3.html` đọc `BANK.kid(bé).store` để chọn tài liệu và khoá máy (`vovui-lop3-su-sync-v4`); `thidua.js` (`L2F`, `lxOf`), `monhoc.js` (`lxOf`), `index.html` (Theo dõi, sao lưu) đọc theo `store`. |
| `data/users/gia-dinh/itmc-<bé>` (anhphong, moon, su, thanhnghi) | `itmc.html` | Tiến độ Luyện thi ITMC của từng bé `{upd, json: "<chuỗi>", t}`: từng ngày, từng chủ đề, sổ câu sai, các lần thi thử, việc lộ trình đã xong. Hai máy cùng học thì gộp (không đè). Bản Artifact riêng trên Claude lưu chỗ khác, không chung tiến độ. |
| `data/users/gia-dinh/vuatv-<bé>` (mọi người chơi) | `vuatv.html` | Tiến độ Vua tiếng Việt `{upd, json, t}`: `d[ngày][1..3] = {s điểm, c câu đúng}` (các ván có xu, giữ 70 ngày), `x[ngày][giờ ms] = điểm` (mọi ván chơi hết 10 câu, từ 0363; Bảng vàng cộng 12 ván cao nhất tuần, `BANK.vtWeek`), `seen[mã câu] = ngày` (không lặp câu trong 14 ngày), `best`, `n`. Hai máy thì gộp. Bảng vàng đọc tài liệu của mọi người. `…/vuatv-cfg` `{json: {lv: {bé: 1..4}}, t}` = mức bố mẹ chọn. |
| `tien-do/hoc-sinh` | Lớp 6 | Tiến độ Lớp 6. `data/users/gia-dinh/tien-do` là vị trí cũ, chỉ đọc. |
| `thu-cung/<bé>` | `nuoithu.html` | Nuôi thú `{json: "<chuỗi>", t}`: loài `sp`, tên `name`, cấp đã xem `seen`, điểm lớn `base`+`grow`, xu đã tiêu `xuSpent` (mốc `xu0`), túi thức ăn `inv`, no bụng / vui vẻ, lượt mua bằng sao, lượt chơi, phông nền. `thidua.js` đọc để vẽ linh vật. Thêm (bản 0054): lực chiến `lc`, nhật ký nhặt đồ `dlog` `[lúc, món, nguồn, trùng]`, buff đã dùng `bu`. |
| `thu-cung/_matkhau` | `index.html` (màn mật khẩu `#pKp`, Góc bố mẹ → ⚙️ Quản lý và cài đặt → 🔐 Mật khẩu của các con) | Mật khẩu 4 số từng bạn (bản 0086) `{<bé>: {p, doi, by: be/bm, t}}`, ghi gộp theo từng bé. Chưa có = `1111` và `doi:false` (lần vào tới bắt đổi). Bản trên máy `portal_mk_v1`; bé vừa nhập đúng `portal_kid_ok {k, t}` (60 phút không dùng thì hỏi lại). Khoá cho trẻ nhỏ, không phải bảo mật thật. |
| `thu-cung/_nghi` | `index.html` (màn chính 😴 Các bạn đang nghỉ ngơi, Góc bố mẹ → Theo dõi học tập), `thidua.js` (`restCalc`, `restSet`) | Trạng thái nghỉ ngơi bé bấm / bố mẹ chỉnh `{<bé>: {s: 'nghi'\|'hoc', d: 'YYYY-MM-DD', by: 'be'\|'bm', t}}` (gộp theo từng bé). Danh sách đang nghỉ đã tính lưu ở máy `portal_rest_v1` cho Sân chơi, Nuôi thú đọc (bản 0144) |
| `thu-cung/_admin` | `index.html` (Góc bố mẹ → ⚙️ Quản lý và cài đặt → ⚔️ Quản lý đấu thú) | Cài đặt đấu thú của bố mẹ `{json, t}`: mở/đóng, năng lượng, giờ, `kids` (cho đấu, ⚡ thêm), `buff[bé]` = cân bằng đồ bí mật `{id, n, gift, minR, g, l, fresh}`. `nuoithu.html` đọc khi mở. |
| `tungcau/<bé>/n/<ngày>~<máy>` | `bank.js` (`BANK.cau`) | Từng câu trả lời của Anh Phong, Thanh Nghị (`BANK.CAU_KIDS`) `{k, d, dev, t, n, ok, j}`; `j` = chuỗi các dòng `[giờ, môn, bài, câu hỏi, con trả lời, đáp án, 1/0, (gợi ý)]`. Gom 25 câu hoặc 4 phút mới ghi. Đọc theo ngày ở ngăn Từng câu; KHÔNG nằm trong sao lưu chung (`gatherAll`), có nút sao lưu riêng |
| `thu-cung/_tumoi` | `tuvung.html`, `mamnon.html`, `thidua.js` | Số từ mới mỗi ngày bố mẹ đặt `{<bé>: {n, t}}`, lần chọn mới nhất thắng |
| `nhatky/_bm/e/<id>` | `index.html` (`PORTAL.bmGhi`) | Nhật ký bố mẹ đã đổi gì |
| `sanchoi/cfg_chat`, `sanchoi/nhom_be/m/<mã>`, `sanchoi/nhom_nl/m/<mã>`, `sanchoi/rg/<bé1-bé2>/<mã>`, `sanchoi/hop/<bé nhận>/<bé gửi>`, `sanchoi/demc_<bé>`, `sanchoi/mo/k/<bé>`, `sanchoi/mocc_<bé>` | `chat.js`, `sanchoi.html` | Nhóm chat (0181). Dữ liệu Sân chơi cũ (`sanchoi/_cfg`, `tin`, `on`, `dem_`, `moc_`, `tran`) để nguyên, không dùng. |

Các khóa Từ vựng quan trọng: `vocab_progress_v1` (đã học đến từ số mấy), `vocab_srs_v1` (lịch ôn, **khóa theo số thứ tự từ**), `vocab_daily_v1` (nhật ký từng ngày), `vocab_practice_log_v1` (các bài luyện thêm, nghe nói), `vocab_stars_v1` (sổ sao Từ vựng + sao bố mẹ chấm + `paidB` các khối đã thưởng), `vocab_badges_v1`, `vocab_title_v1` (danh hiệu, khung tên), `vocab_shield_v1` (khiên đã dùng), `vocab_pin` (mã bố mẹ).

**Tổng sao của một bé** = `vocab_stars_v1.<bé>.bal` + tổng các dòng `bankx/<bé>/e` chưa huỷ (`BANK.total(kid)`).

## Dữ liệu trên từng máy (localStorage)

`hoc_family_code` (mã gia đình) · `portal_nav_v1`, `portal_last_kid`, `portal_backup_at` · `bank_ext_cache_v1` (bản sao kho sao) · `thu_cung_v1` / `thu_base_v1` (Nuôi thú: bản trên máy / mốc gộp ba bên) · `title_show_v1` · `lesson_titles_v1` (tên bài để hiện báo cáo) · `vocab_*` (Từ vựng; riêng `vocab_prac_resume_v1` = bài Luyện thêm làm dở, chỉ trên máy đó, không đồng bộ) · `vovui-lop2-sync-v4` (Lớp 2) · `vo-on-luyen-lop6-v1` (Lớp 6). `sessionStorage.portal_pin` nhớ mã bố mẹ trong phiên.

## Quy tắc đồng bộ (bản 0064, sau kiểm thử giả lập 60 ngày)

Firestore bật bộ nhớ đệm trên máy (`enablePersistence`): khi mất mạng hoặc mạng chập chờn, `get()` có thể trả **bản cũ trong máy** (`snap.metadata.fromCache = true`); lệnh ghi xếp hàng trong máy và tự gửi khi có mạng (kể cả sau khi đóng trang).

- **Từ bản 0384, mọi chỗ đọc → gộp → ghi đi qua `GOP.tx`** (gop.js; `claude-shim.js` `tx` = giao dịch Firestore): đọc bản trên máy chủ, gộp rồi ghi trong một lần chốt. Máy khác ghi chen thì tự đọc lại và gộp lại; mất mạng thì báo lỗi, **không xếp hàng ghi**, để lần sau gửi. Hàm đưa vào `GOP.tx` có thể chạy lại: chỉ tính từ bản vừa đọc. Dùng ở Từ vựng (`GOP.tvGui`), môn lớp (`flush`), lớp 6 (`push`), Nuôi thú (`push1`), năm môn nhỏ (`GOP.may`). Bản thử không có `tx` thì `GOP.tx` đọc thẳng máy chủ rồi ghi.
- **Trang chính gửi bù (`GOP.bu`)**: mở trang, có mạng lại, hiện lại trang thì so trên máy (không đọc kho) xem còn phần chưa gửi: Từ vựng so `vocab_sync_lh`, môn lớp xem `S.L`, lớp 6 và năm môn nhỏ so dấu `gop_gui_v1` (lúc sửa của bản đã gửi), Nuôi thú so `thu_base_v1`. Môn nào đang mở thì môn đó tự gửi.
- **Từ vựng**: bản gộp đưa về máy bằng `GOP.tvVe`, gộp tiếp với phần bé vừa làm trong lúc gửi (trước 0384 đè mất bài đó trên cả máy lẫn kho).
- **Nuôi thú gộp ba bên** (`merge3`): mốc `thu_base_v1` (bản trên mạng ở lần đồng bộ trước của máy này) + bản trên máy + bản trên mạng. Số đếm (điểm lớn, xu đã tiêu/thắng, trận, thức ăn, mảnh rèn, cấp rèn, lượt chơi) cộng phần thay đổi của hai bên; thời điểm lấy mới nhất; tên, phông, đồ đang đeo lấy bên vừa đổi; danh sách gộp không trùng. Mỗi lúc chỉ một lần gửi (`PUSHING`). Từ 0384: mỗi lần gửi đóng dấu `gw[máy]` và giữ 3 bản vừa gửi ở `thu_gui_v1` (kho đã nhận mà máy chưa kịp biết thì lấy đúng bản đó làm mốc, không cộng hai lần); `rv` = số lần gửi, bản lưu tạm cũ hơn mốc thì bỏ qua.
- `vocab_daily_v1.<bé>.per` kèm `perAt` (lúc bố mẹ đổi): khi gộp lấy bản có `perAt` mới hơn.
- `thidua.js`: `D.partial` (có tài liệu đọc lỗi hoặc chỉ có bản cũ) → tự tải lại tối đa 3 lần, không báo tụt, không chốt tuần / trao cúp; `D.ahead` (máy này còn phần học chưa gửi lên) → không ghi mốc nhật ký toàn diện.
- `bank.js`: dòng sao (`bkSent`) và dòng nhật ký (`nkSent`) đang gửi dở thì không gửi lại (trước đây mất mạng lâu làm hàng chờ phình to).
- **Đối soát mỗi ngày (0384)**: `autoSnap` chụp xong thì `doiSoat` so với bản chụp gần nhất (con số chỉ có tăng, điểm tuần đã chốt, sao Từ vựng, thưởng trùng), lệch thì ghi nhật ký loại `tut` nên hiện ở "Cần anh xử lý". Phần cất lại: trường `so`, `lech` của `chup/<ngày>`. Không tốn thêm lượt đọc đáng kể.
- Sao lưu và bản chụp tự động: có phần chỉ đọc được bản cũ → không tạo bản thiếu, báo bố mẹ thử lại.

## Đọc Firestore tiết kiệm (gói miễn phí 50.000 lượt đọc/ngày, đặt lại khoảng 15 giờ giờ Việt Nam)

Ngày 15–16/12/2026 trang vượt gói (404.000 lượt một ngày). Các bản 0237–0244 sửa; khi thêm tính năng, giữ các điều sau:

- **Bảng thi đua** (`thidua.js` `load()`, ~50 tài liệu): chỉ đọc lại khi đổi màn hoặc sau 5 phút, giữ 5 phút qua các lần tải lại trang (`sessionStorage` `td_raw_v1`). Màn khác cần tiến độ thì dùng lại `THIDUA.data()` (vd, pl, sh, tc, l2, l6, lx, l6x; `partial`, `cached`) thay vì đọc lại; Theo dõi học tập làm vậy từ 0243 (0 lượt thay vì ~38).
- Không đọc cả bộ `nhatky` hay `bankx/*/e` khi vẽ màn; cần lọc thì dùng `where` và giữ kết quả vài phút. Không đặt lệnh đọc trong vòng lặp hay hàm chạy theo giờ.
- Tiếng Anh (`tuvung.html`, từ 0399): mở từ trang bé thì chỉ nghe tài liệu của bé đó bằng một truy vấn `db.nhom('sync', ids)` (tối đa 30 tên; `SOLO`, `soloQ`); Góc bố mẹ mới nghe cả bộ `sync`. Ở chế độ một bé, phần của bạn khác trong `localStorage` có thể cũ hoặc không có: đừng dùng để hiện hay gửi. Thêm khóa theo bé thì thêm vào `KID_KEY_SET`. Nghe từng tài liệu riêng lẻ chậm hơn nhiều trên máy yếu.
- Bảng vàng Vua tiếng Việt: 5 phút một lần. `nl-cau.json`, `nl-nhieu.json` (đáp án nhiễu: loại từ, từ na ná, bẫy; dựng bằng `/mnt/project-files/nhieu-dap-an/tao.py`), `nhom.json` (nhóm nghĩa, để có đáp án sai cùng nhóm), `dong-nghia.json` (từ gần nghĩa, gõ thì được gõ lại; tải khi vào câu gõ từ), `nl-np/1..11.json` (bài học + kho ~105–200 câu mỗi chủ đề ngữ pháp, tải theo bài; tệp 11 là 8 chủ điểm thêm g61–g68), `nl-doc/1..5.json` (150 bài đọc hiểu, mỗi bậc 30 bài: `p` đoạn, `v` bản dịch, `w` từ khó, `q` câu hỏi; `x` nghĩa từ có trong bài mà kho từ chưa có; danh sách bài ở `nl-hoc.json` mục `doc`), `nl-viet.json` (300 câu dịch + 60 email để viết; cờ `viet` ở `nl-hoc.json`), `lichsu-nl.js` (Lịch sử cho người lớn: lời kể thay đoạn mức 1, câu hỏi vì sao, ý nghĩa; lichsu.html chỉ tải khi người học có `nl`), `nl-the.json` (phiên âm, loại từ, một cụm hay đi kèm của mỗi từ, rút từ `nl-sau.json`), `nl-them.js` (mã phần thêm: ôn trộn, sổ câu sai, đọc hiểu, viết, kiểm tra cuối tháng; nạp khi người lớn vào học) chỉ tải cho người lớn. `sw.js` hỏi lại máy chủ kiểu `no-cache` (tệp không đổi chỉ nhận trả lời 304).
- Xem số lượt đọc: Firebase console → Firestore → Usage.

**Ghi tiết kiệm (bản 0248):** Từ vựng (`__syncDirty`) và Lớp 6 (`schedulePush()` không số) gom thay đổi, tối đa 30 giây gửi một lần; ẩn trang, đóng trang, về Trang chính vẫn gửi ngay, lần mở sau tự gửi phần còn thiếu. Nuôi thú: đồng hồ giờ chơi thêm chỉ gửi 2 phút một lần (`save(true)`). Chấm "đang online" (`chat.js`): ghi 2 phút một lần, coi là online trong 5 phút. Không thêm chỗ nào ghi theo từng câu trả lời.

## Sao lưu

Góc bố mẹ → ⚙️ Quản lý và cài đặt → **Sao lưu** (từ bản 0239: nhật ký chỉ lấy 2 ngày gần nhất, lấy trọn hai kho tiến độ và các tài liệu trong `BANK.PROG`; ~14.000 lượt đọc một lần bấm): gom mọi tài liệu `sync`, `league`, `bankx/*/e`, tiến độ các lớp thành tệp `sao-luu-hoc-tap-YYYY-MM-DD.json` (`{app:'goc-hoc-tap', ver:1, at, docs:{đường dẫn: dữ liệu}}`). Chưa có nút khôi phục toàn bộ; nếu cần, viết công cụ đọc tệp này rồi ghi lại từng `docs[đường dẫn]`.

## An toàn

- Kho là **công khai**. Không đưa vào kho: mã gia đình, đường link có `#ma=`, ảnh hay thông tin riêng ngoài tên và lớp đã có. `tools/hoctap.py kiemtra` tự dò mã gia đình bị lộ.
- `apiKey` Firebase để công khai là bình thường; dữ liệu được bảo vệ bằng luật Firestore (đặt trong Firebase console, không nằm trong kho) và mã gia đình dài.
- Mã bố mẹ chỉ là khoá cho trẻ nhỏ, không phải bảo mật thật. Mã mặc định nằm trong mã nguồn; bố mẹ đổi mã trong Cài đặt Học từ vựng (đồng bộ qua `vocab_pin`).
