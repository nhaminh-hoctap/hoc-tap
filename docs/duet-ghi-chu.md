# Ghi chú bàn giao: sửa các lỗi chuyên môn mức Trung bình

Nhánh `duet/sua-loi-trung-binh`, tách từ `main` (d886025).

**Thứ tự áp dụng:** nhánh này mang sẵn hai commit sửa của nhánh `duet/sua-loi-itmc` và `duet/sua-loi-cao-cac-mon` (chép nguyên, không kèm ghi chú của hai nhánh đó). Lý do: nhiều chỗ sửa nằm trên cùng một dòng rất dài với lần sửa trước, tách riêng sẽ vướng nhau. Áp nhánh này sau hai nhánh kia, hoặc áp riêng nhánh này cũng đủ cả ba đợt sửa.

Commit sửa nội dung của đợt này: 96cfa9b. Không đổi số phiên bản, không sửa `docs/NHAT-KY.md`, không chèn, xoá hay đảo câu hỏi, thẻ, mục từ nào, không đổi mã bài hay mã bé, không đổi số sao, xu.

## Kết quả: 90 lỗi Trung bình

- Sửa đủ 78 lỗi, sửa một phần 5 lỗi (EN-B-06, EN-G-10, L1-02, L5-18, L7-14), để bố mẹ chọn 7 lỗi (EN-B-08, L5-13, L5-16, V6-05, V6-06, L7-12, LS-08).
- 3 lỗi Trung bình khác (IT-05, IT-06, L5-08) đã sửa ở đợt trước.

## Tệp đã sửa

| Phần | Tệp | Mã lỗi |
|---|---|---|
| Từ vựng các bé | words.json | EN-B-06, 07, 09, 10 |
| Từ vựng người lớn | words-nl.json, nl-cau.json | EN-N-02 đến 11 |
| Ngữ pháp | nl-hoc.json, nl-nangcao.json | EN-G-08, 09, 12 đến 17 |
| Trang từ vựng | tuvung.html | EN-N-11 (khoét chỗ trống bỏ dấu câu cuối), EN-G-10 phần b, EN-G-11 (misspell không ra cách viết Anh/Mỹ đúng) |
| Lớp 1 | lop1.html | L1-01 đến 08 |
| Mầm non | mamnon.html | MN-02 đến 05 |
| Nuôi thú | nuoithu.html | MN-06 (lọc phương án trùng nghĩa) |
| Lớp 2 | lop2.html | L2-04 đến 11 |
| Lớp 3 | lop3.html | L3-04 đến 11 |
| Lớp 5 | lop5.html | L5-10, 11, 12, 14, 15, 17, 18, 19 |
| Lớp 6 | lop6.html | T6-01 đến 06, V6-03, 04, 07 |
| Lớp 7 | lop7.html | L7-05 đến 09, 11, 14, 15 |
| Lịch sử | lichsu.html, lichsu-data.js, lichsu-dk.js | LS-04 đến 07, 09 |

Những thay đổi đáng để ý khi kiểm trên bản thử:
- Lớp 7: ô chương đổi "Chủ đề N" thành "Chương VI" (theo SGK); câu điền số có thể ra số âm nay luôn có nút ±; 4 dạng số thập phân có nút ",".
- Lớp 7 bài 18, 19, 22, 23, 36, 37 và Lớp 5 bài 4, 19, 20, 38 đến 41, 45, 57 đến 60: mỗi bài nay chỉ ra đúng dạng của bài.
- Lớp 1 "Cộng trừ nhanh": mức chọn sẵn đổi từ L2 sang L1; ghi chú mức L2, L4, L5 ghi là nâng cao lớp 2.
- Lớp 3: đáp án các câu chọn trước đây luôn ở ô đầu nay được xáo.
- Lịch sử: mốc Phùng Hưng thành "Khoảng 776 – 791"; câu "Mốc … gắn với" không còn phương án nhiễu trùng năm.

## Đã thử

- `python3 -I tools/hoctap.py kiemtra`: mọi kiểm tra đều đạt (v213, không lộ mã gia đình). Mọi tệp JSON nạp được.
- Mỗi bộ sinh câu đã sửa chạy bằng node từ vài nghìn đến 200 000 lần với mã và dữ liệu thật: không undefined/NaN, không phương án trùng, mỗi câu một đáp án đúng. Cùng bài thử chạy trên bản cũ bắt được lỗi cũ.
- Lớp 2 (133 bài) và Lớp 3 (140 bài): quét mỗi bài 40 lượt, 0 lỗi.
- Chưa chạy `trinhduyet` (máy không có Playwright). Nhờ bước kiểm trên bản thử xem các trang: tuvung, lop1, lop2, lop3, lop5, lop6, lop7, lichsu, mamnon, nuoithu.

## Để bố mẹ chọn (chưa sửa)

- EN-B-08: hình minh hoạ sai nghĩa ở một số từ, cần chọn cách xử lý.
- EN-G-10 phần a: câu sắp xếp có nhiều thứ tự đúng.
- L5-13 ("bạn ấy" có là đại từ xưng hô) và L5-16 ("trên" có là quan hệ từ): sách còn khác nhau.
- V6-05, V6-06: hai câu Ngữ văn 6 còn tranh cãi cách hiểu.
- L7-12: cách sửa đề xuất phải bỏ phương án hoặc câu, quy tắc không cho xoá.
- LS-08: tên tỉnh theo SGK hay theo tên sau sáp nhập 2025 (khoảng 40 chỗ).
- Phần chưa làm của lỗi sửa một phần: L5-18 bài 63, L7-14 bài 9, 13 và câu hình lập phương bài 36 (cần soạn dạng câu mới); EN-B-06 từ "Left"; L1-02 có ẩn hẳn mức L2, L4, L5 với lớp 1 không.

## Chỗ chưa chắc

- EN-G-15: tiền boa ở Anh ghi "khoảng 10%".
- EN-G-16: bài nghe đổi thành "eight hours or more".
- EN-G-09: câu c01 thêm vế "I'm writing to ask about the price list."
- EN-G-08: w04 câu 7 nhận thêm "will open".
- L1-05: tranh thanh sô-cô-la cho khối hộp chữ nhật.
- L2-07: ví dụ vần en dùng "cuộn len".
- L3-05: từ "cô" không làm từ nhiễu của chủ đề nhà trường.
- Lớp 5: sửa lời câu hỏi làm khoá câu đổi, thống kê cũ của đúng các câu đó tính lại từ đầu.
- Ngoài phạm vi, thấy thêm: Lớp 1 mức L3 còn ra 50 + 50; tuvung dạng điền từ còn lộ đáp án ở 5 câu (do, one, her, clock, compute); hàm xáo dùng chung của Lịch sử lấy hạt giống theo giờ máy.
