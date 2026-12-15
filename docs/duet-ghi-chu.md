# Ghi chú Duet: nút chọn số từ mới mỗi ngày ra trang học chính

Nhánh: `duet/chon-so-tu-trang-hoc` (tách từ `main` ngày 15/12/2026).

## Anh yêu cầu (15/12/2026)

- Chuyển phần chọn học 5 hay 10 từ mới mỗi ngày ra trang học chính, ngay cạnh nút 🎁 Quà hôm nay.
- Đồng bộ sang các bé: Hưng chọn 3 hoặc 5, Sam và Soo chọn 2 hoặc 5.
- Anh nhắn thêm: tất cả mọi người đều có nút này. Các bạn đang học 5 từ (Anh Phong, Thanh Nghị, Mun, Su, Zin, Pi, Khôi) chọn 5 hoặc 10 như người lớn (em đã báo anh mức này, anh muốn khác thì nhắn).

## Đã làm, tệp nào

- `index.html`: nút 📘 (`#pPer`, hàm `perOpts` / `perInfo` / `perBtn` / `perSet`, gọi trong `renderKid0` ngay trước `giftBtn()`), đứng trước 🎁 trong `.backrow` của trang bé. Điện thoại (≤ 640 px) ẩn chữ "Mỗi ngày", chỉ còn 📘 và 2 nút; `.backrow` được xuống dòng nên điện thoại 360 px thì 📘 và 🎁 sang hàng dưới, canh phải. Nút cao 44 px, `touch-action: manipulation`.
  - Ghi vào đúng chỗ ứng dụng đang đọc trên máy này: Từ vựng `vocab_daily_v1[bé].per/perAt` (cách lưu có sẵn từ 14/12), Vườn ươm `mamnon-v1-<bé>.per/perAt` (trường mới).
  - Lần mở ứng dụng sau, ứng dụng tự gộp với kho (lần chọn mới nhất thắng theo `perAt`, Từ vựng đã có sẵn ở `mergeKidVal`) rồi gửi lên cho các máy khác. Trang chính không ghi thẳng lên Firebase.
  - Hiện mức đang chọn: lấy lần chọn mới nhất giữa máy này và dữ liệu kho (Từ vựng: `THIDUA.data().per/pat`; Vườn ươm: đọc `data/users/gia-dinh/mamnon-<bé>` một lần).
  - Hôm nay đã bắt đầu học từ mới (hoặc người lớn đã chọn Hôm nay bận) thì báo "từ ngày mai", không đổi bài hôm nay.
  - Sam, Soo: bấm nút thì nghe đọc "Mỗi ngày học N từ mới" (aria-label), rồi đọc lời báo (id `pPer-toast` khớp bộ đọc `[id*="toast"]`).
- `tuvung.html`: bỏ nút chọn 5/10 trên thẻ Hôm nay (đã chuyển ra trang chính) và CSS `.nlper` của nó. Góc bố mẹ → Cài đặt vẫn đổi số từ như cũ.
- `mamnon.html`: `enToday` lấy 2 hoặc 5 từ theo `S.per` (mặc định 2); `mergeS` giữ `per/perAt` (lần chọn mới nhất). Trạm Tiếng Anh vẫn 6 câu, đúng 4 câu qua trạm: chọn 5 từ thì mỗi từ mới gặp ít nhất 1 lần (từ đầu gặp 2 lần), không còn câu ôn từ cũ trong trạm. Lời giới thiệu đầu trạm đọc đủ cả 5 từ.
- `thidua.js`: rương, nhiệm vụ "Học N từ mới" lấy số từ đã chọn cho mọi bạn (trước chỉ người lớn); Quà hôm nay và lời thú nhắc của Sam, Soo nói đúng số từ (`mnPer`).

Không sửa số phiên bản, không sửa `docs/NHAT-KY.md` (theo hướng dẫn, Claude làm khi đưa lên).

## Xu, sao, phần thưởng: không đổi con số

- Xu và sao mỗi ngày giữ nguyên như hiện có: sao "Học xong từ mới hôm nay" là một mức cố định, không theo số từ; rương báu vẫn 5–10 xu, chỉ cần học đủ số từ đã chọn; Vườn ươm vẫn +xu mỗi trạm như cũ.
- Lưu ý: các mốc tính theo số từ đã thuộc (Anh Phong, Thanh Nghị "Thuộc chắc 50 từ" có sao; Sam, Soo cứ 10 từ thuộc chắc +40 xu) sẽ đến sớm hơn nếu chọn nhiều từ hơn. Cách tính giữ nguyên, chỉ là đạt nhanh hơn. Cần báo anh khi đưa lên.
- Luật 23/11/2026 "chỉ bố mẹ đổi số từ mới" nay được thay: các con tự chọn nhưng chỉ trong 2 mức anh đặt (không chọn thấp hơn mức cũ của mình).

## Tự thử

- `python3 -I tools/hoctap.py kiemtra`: đạt hết.
- Máy này không có trình duyệt (không tải được Chromium cho Playwright), nên **chưa chạy `trinhduyet` và chưa xem ảnh màn**. Cần thử trên bản thử ở iPad ngang/dọc, iPhone, Android 360 px, máy tính.
- Đã thử logic bằng Node (gắn giả localStorage, THIDUA): mức chọn đúng từng bạn (người lớn 5/10, Hưng 3/5, Sam 2/5, Phong 5/10), mặc định đúng, ghi đúng chỗ không mất ngày đã học và không đụng bạn khác, đã học hôm nay thì báo từ mai, lần chọn mới nhất thắng, bấm lại mức cũ không làm gì. Vườn ươm: 2 từ mặc định, 5 từ khi chọn, hôm nay đã giao thì giữ, `mergeS` giữ lần chọn mới nhất.

## Chỗ chưa chắc, cần soát trên bản thử

1. Bố cục hàng trên cùng trang bé ở iPad dọc: có thể 📘 và 🎁 xuống hàng dưới (đã cho xuống dòng, canh phải). Xem có cần gọn hơn không.
2. Vườn ươm chọn 5 từ: trạm Tiếng Anh vẫn 6 câu như cũ nên không còn câu ôn từ cũ. Nếu anh muốn mỗi từ mới gặp 2 lần thì phải tăng số câu trạm (10 câu), việc này đổi cách qua trạm nên cần anh chốt.
3. Máy chưa từng mở Từ vựng / Vườn ươm của bạn đó: lần chọn chỉ lên kho khi mở ứng dụng trên máy đó (thường mở ngay sau khi chọn).
