# Ghi chú bàn giao: sửa 39 lỗi chuyên môn mức Cao

Nhánh `duet/sua-loi-cao-cac-mon`, tách từ `main` (d886025). Một commit sửa nội dung (2b52c93), không đổi số phiên bản, không sửa `docs/NHAT-KY.md`, không chèn, xoá hay đảo câu hỏi nào, không đổi mã bài hay mã bé. Mọi chỗ sửa là sửa chữ tại chỗ hoặc sửa bộ sinh câu tại chỗ.

Các lỗi lấy từ đợt rà soát chuyên môn (báo cáo "Rà soát chuyên môn Góc học tập"), đã tra SGK Kết nối tri thức và nguồn chính thống trước khi sửa. Phần ITMC đã sửa riêng ở nhánh `duet/sua-loi-itmc`.

## Đã sửa

| Mã | Tệp | Sửa gì |
|---|---|---|
| EN-B-01 | words.json | cheetah: "Báo đốm" → "Báo săn (báo gê-pa)" (cả hai danh sách) |
| EN-B-02 | words.json | product, difference, factor, power, term, square, expression: đưa nghĩa toán lên trước |
| EN-B-03 | words.json | hooked: "(mũi) gãy" → "(mũi) khoằm, cong như móc" |
| EN-B-04 | words.json | hilarious: "vui vẻ" → "cực kỳ buồn cười, rất hài hước" |
| EN-B-05 | words.json | "squared / vuông" → "square / vuông (khuôn mặt)" |
| EN-N-01 | words-nl.json, nl-cau.json | may, march: bỏ nghĩa tháng, sửa nghĩa và câu ví dụ |
| EN-G-01…07 | nl-hoc.json | i08, g33, g45, g38, i09, g30, g19: sửa câu, đáp án, lời giải để chỉ một đáp án đúng |
| MN-01 | mamnon.html | câu "Tiếng … bắt đầu bằng chữ gì?" hỏi đúng tiếng (em, y, xe) |
| L2-01 | lop2.html | bài 64: cách gạch kiểm đếm đúng (4 vạch đứng, vạch thứ 5 gạch chéo) |
| L2-02, L2-03 | lop2.html | `farWords`: bỏ từ có hai cách hiểu khỏi phương án sai |
| L3-01 | lop3.html | `divQ`: phép chia có dư hỏi "được thương là bao nhiêu?" |
| L3-02 | lop3.html | `g3_shape`: hình chữ nhật/vuông chỉ hỏi giữa 2 phương án đó |
| L3-03 | lop3.html | `g3_mm`: mỗi đồ vật có số đo riêng hợp lý |
| L5-01 | lop5.html | `g5_freq`: không sinh trường hợp sấp đúng một nửa |
| L5-02 | lop5.html | `g5_decFrac`: mẫu 10 hay 100 chọn theo chia hết |
| L5-03 | lop5.html | `g5_vol`: đổi dm³ ra l giữ chữ số thập phân |
| L5-04 | lop5.html | `g5_calc`: đáp án phép nhân vừa ô nhập |
| L5-05 | lop5.html | sân bóng đá "khoảng 7 000 m²" |
| L5-06 | lop5.html | bài giảng Bài 1: chữ số 5 thuộc hàng triệu |
| L5-07 | lop5.html | `g5_round`: làm tròn bằng số nguyên |
| L5-08 | lop5.html | 4 câu liên kết câu sửa cho khớp đáp án |
| L5-09 | lop5.html | `hintFor`: gợi ý đúng khi thừa số tròn chục (20 × 20) |
| V6-01 | lop6.html | "lớn nhanh như thổi" là cụm động từ |
| V6-02 | lop6.html | "Bài tập làm văn": bỏ tình tiết bố làm bài bị điểm kém |
| L7-01 | lop7.html | `g7_data`: không có hai ngày cùng nóng nhất |
| L7-02 | lop7.html | `g7_qset`: phương án tách bạch ℤ và ℚ |
| L7-03 | lop7.html | `g7_roundR`: làm tròn bằng số nguyên |
| L7-04 | lop7.html | `hintFor`: gợi ý tách số đúng |
| L7-10 | lop7.html | câu tu từ: in đậm phần cần xét |
| LS-01 | lichsu-data.js | quân Xiêm 1784: 5 vạn quân, gần 4 vạn bị diệt |
| LS-02 | lichsu-dk.js | phương án nhiễu tên nước không còn trùng thứ tự đúng |
| LS-03 | lichsu.html | `mocQs`: câu "sớm nhất" so theo năm thật, chỉ một đáp án đúng |

## Đã thử

- `python3 -I tools/hoctap.py kiemtra`: mọi kiểm tra đều đạt (51 khối JS, v213, không lộ mã gia đình).
- Bốn tệp JSON nạp được; so từng trường với bản gốc chỉ thấy các chỗ sửa ở trên.
- Các bộ sinh câu đã sửa chạy bằng node vài nghìn đến vài chục nghìn lần mỗi bộ: không có undefined/NaN, không phương án trùng, mỗi câu chỉ một đáp án đúng. Cùng bài thử chạy trên bản cũ bắt được lỗi cũ.
- Chưa chạy `trinhduyet` (máy không có Playwright). Nhờ bước kiểm trên bản thử xem các trang lop2, lop3, lop5, lop7, lichsu, mamnon, tuvung.

## Chỗ chưa chắc, để bố mẹ xem

- EN-G-07: phương án sai mới là "Because of" (không dùng "Since" vì có thể hiểu là đúng).
- EN-G-05: sửa thêm phương án "for instance," ở i09 câu 1 thành "for instance of" để khỏi có hai đáp án.
- L3-03: Hà Nội – Hải Phòng ghi khoảng 100 km (đường bộ thực tế khoảng 100–120 km).
- L5-08: câu "Bố đi làm từ sớm. Sau đó, mẹ đưa em đến trường." nối hơi lỏng.
- L7-10: ví dụ điệp ngữ vẫn là "Quê hương là …".
- LS-03: mốc chỉ ghi thế kỉ (ví dụ Văn Lang) không còn vào câu "sớm nhất". Hàm xáo trộn dùng chung lấy hạt giống theo giờ máy nên mỗi đề sinh ít câu mốc năm hơn số định; lỗi có từ trước, chưa sửa.
- Các lỗi mức Trung bình và Thấp trong báo cáo chưa sửa ở nhánh này.
