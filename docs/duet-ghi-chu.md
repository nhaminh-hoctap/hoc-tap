# Ghi chú bàn giao: Luyện thêm theo phương án anh duyệt ngày 17/12/2026

Nhánh: `duet/luyen-them-30-cau`. Chưa nâng số phiên bản, chưa sửa `docs/NHAT-KY.md` (để lúc đưa lên làm).

## Đã làm

Tệp sửa: `tuvung.html`, `thidua.js`.

1. **Bé cấp 1 (lớp 1–5: Anh Phong, Mun, Su, Hưng, Pi) Luyện thêm 30 câu.**
   Thêm cờ `c1` trong `buildKids`, hàm `pracN(kd)` (30 hay 50) và `prN` dùng `pracN`.
   - Lớp 1–3: 6 chọn cách viết đúng, 12 nghe → nghĩa, 12 nghĩa → từ. Pi: 12, 9, 9 (giữ tỉ lệ cũ).
   - Sao (chỉ Anh Phong có): `pracStars30`: 27 → +1, 28 → +3, 29–30 → +5; từ bài thứ 3 trong ngày chỉ 29–30 → +3.
   - Cúp, xu tính theo % nên tự khớp: 27/30 = 90% (+2 cúp, +5 xu), 29/30 ≥ 96% (+10 xu). Đổi các dòng chữ "45/50" thành "27/30" cho bé cấp 1 (`thidua.js`: `isC1`, `prT`; `tuvung.html`: thẻ Hôm nay, bảng luật sao, huy hiệu, đếm ngược "còn được sai").
2. **Câu điền từ (chọn 1 trong 4) vào câu ví dụ** cho trẻ cấp 2 và người lớn (`czOn`).
   - Chỉ chọn từ có câu ví dụ chứa đúng nguyên dạng từ (`clozeRe`, `clozeSent`).
   - Trước khi chia dạng câu, chờ tải xong `cau-vd.json` hoặc `nl-cau.json`.
   - Cấp 2 (50 câu): 15 chọn cách viết đúng, 15 nghe → nghĩa, 15 nghĩa → từ, 5 điền từ.
   - Người lớn (50 câu): 10 chọn cách viết đúng, 5 nghe rồi viết lại, 5 điền từ, 15 nghe → nghĩa, 15 nghĩa → từ. Bỏ 5 câu nghe chép cũ.
   - Thiếu câu ví dụ đúng dạng thì bớt câu điền từ, phần dư chia cho nghe → nghĩa và nghĩa → từ.
3. **Bài Luyện thêm đúng dưới 50% không tính là đã làm** (`pracLow` ở tuvung, `prLow` ở thidua, cùng mốc `LOW_FROM`).
   - Không vào: số bài hôm nay, cúp, xu, rương, huy hiệu, báo cáo tuần.
   - Lịch sử vẫn hiện, kèm nhãn "không tính (đúng dưới 50%)". Báo cáo tuần ghi số bài không tính.
   - Câu trả lời vẫn cập nhật lịch ôn như cũ.
   - Hết bài thì hiện lời nhắc nhẹ.
4. **Hết bài Luyện thêm**: báo "Bài này thuộc chắc thêm N từ", tổng từ đã thuộc chắc và số từ còn cần ôn tiếp để thuộc chắc (đếm trong lịch ôn, bỏ từ người lớn biết sẵn `k0`).
5. **Chúc mừng khi bé làm đúng** (chỉ trẻ em, chỉ Luyện thêm, không có tiếng):
   - Biểu tượng lớn khoảng 1 giây kèm sao nhỏ (`cheer`).
   - "🔥 N câu đúng liền!" ở 3, 5 và 10 câu.
   - Đúng cả bài thì bắn pháo hoa (`confetti` hai lần).
   - Câu ví dụ và khóa 5 giây giữ nguyên.
6. **Chữ "Hôm nay bận" của người lớn** (`renderNl2`): nút, dòng sau khi chọn và câu hỏi xác nhận đổi theo luật mới (5 từ mới +10 xu, giữ chuỗi; ngữ pháp, nghe hiểu mỗi bài +5 xu).
   - `renderNextNL` cũ còn chữ +8/+15 nhưng chỉ chạy cho ngày trước 17/12, nên để nguyên.

## Tự thử

- `python3 -I tools/hoctap.py kiemtra`: đạt.
- Thử bằng node:
  - Chia dạng câu ra đúng: cấp 1 lớp 2 là 6/12/12, Pi 12/9/9, cấp 2 là 15/15/15 + 5, người lớn 10 + 5 + 5 + 15 + 15.
  - Ít câu ví dụ thì bớt câu điền từ đúng như dự kiến.
  - Bảng sao 30 câu và mức xu theo % đúng.
  - Nhận đúng nguyên dạng từ: "apple" khớp, "apples" không khớp.
- **Chưa chạy được `trinhduyet`**: máy này không tải được Chromium cho Playwright. Cần thử trên bản thử ở iPad, điện thoại, máy tính:
  - màn câu điền từ;
  - hiệu ứng chúc mừng;
  - khung báo thuộc chắc và lời nhắc dưới 50% ở màn kết quả;
  - tiêu đề "Luyện thêm 30 câu".

## Chỗ cần lưu ý khi đưa lên

- `LOW_FROM = '2026-12-18'` ở cả `tuvung.html` và `thidua.js`: đặt lại đúng ngày lên trang thật, để không đổi điểm các ngày đã qua.
- Bài 30 câu của cấp 1 áp dụng ngay khi lên, không có mốc ngày.
- Sam, Soo (mầm non) không đổi: vẫn bài cũ, không có câu điền từ.
