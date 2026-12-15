# Ghi chú Duet: soạn câu mới (mục 15, 18, 19 của nhánh duet/15-muc-can-xem)

Nhánh tách từ `main` mới nhất (76ec1a8, sau bản 0218). Commit nội dung: 1f91fcd. Ba tệp: `tuvung.html`, `lop5.html`, `lop7.html`. Không đổi số phiên bản, không sửa `docs/NHAT-KY.md`, không chèn, xoá hay đảo câu hỏi, bài, từ nào; không đổi mã bài, mã bé, cách lưu dữ liệu, sao, xu. Các hàm mới dùng tiền tố khoá câu mới, không trùng khoá cũ.

## Mục 15: câu sắp xếp tiếng Anh nhận nhiều thứ tự đúng (`tuvung.html`)
- Thêm ngay sau `nlWords` (khoảng dòng 3356–3423): bảng `NL_ORD_ALT` (câu gốc và các thứ tự khác cũng đúng), hàm `nlOrdSet(s)` và `nlOrdOK(got, s)`.
- `nlOrdSet` tự nhận câu đảo hai vế khi câu mở đầu bằng If/When/Before/After/Although/Though/Because/Unless/Once/As soon as và có dấu phẩy ("If X, Y." cũng nhận "Y if X."). Chiều ngược lại chỉ ghi tay trong bảng, vì "if" còn có nghĩa "liệu" ("She asked me if…").
- So sánh qua `nlNorm` sẵn có: không phân biệt hoa thường, bỏ qua dấu câu, nên thẻ từ ghép được câu đảo.
- Thay chỗ chấm ở bài ngữ pháp (`nlGQ`) và bài Nâng cao (`ncQ`). Khi sai vẫn hiện câu gốc; màn "Xem lại" giữ nguyên.
- Đã soát cả 209 câu sắp xếp (197 ngữ pháp, 12 Nâng cao); 71 thứ tự thêm, gồm trạng ngữ thời gian lên đầu câu, đổi chỗ trạng từ ("She successfully completed…"), cụm động từ tách được ("Can I try on this shirt?"), vị trí "please".
- Cố ý không thêm: "I'll call you later" (câu "Later I'll call you" gượng), trạng ngữ nơi chốn lên đầu, "I was born in 1990".

## Mục 18: Lớp 5 Bài 63 (`lop5.html`)
- Thêm 3 hàm sau `g5_freq` (khoảng dòng 1146–1188), kèm dữ liệu `SL5_*` và hình vạch kiểm đếm `tallySVG(n)` (mỗi nhóm 4 vạch đứng, 1 vạch chéo = 5); bảng dùng `tableHTML` sẵn có. Tiền tố khoá: `kd`, `xs`, `pl`.
  - `g5_tally`: phiếu kiểm đếm lớp 5A (môn thể thao, loại quả, sách, cách đến trường, môn học): đếm vạch, nhóm nhiều/ít nhất, tổng số bạn, hơn kém bao nhiêu.
  - `g5_sortData`: bảng số liệu 5 bạn (chiều cao, cân nặng có số thập phân, số sách, thời gian chạy 60 m): kéo thẻ sắp xếp tăng/giảm, số đứng thứ k, ai cao nhất, nhẹ nhất, chạy nhanh nhất.
  - `g5_classify`: phân loại theo tiêu chí: kéo câu lạc bộ vào Thể thao / Nghệ thuật, kéo số đo vào hai nhóm theo mốc 135/140/145 cm, đếm số bạn trong một khoảng.
- Bài 63 đổi từ `[g5_pie,g5_percent]` thành `[g5_tally,g5_sortData,g5_classify]`. Bài 64, 74 giữ nguyên (Bài 74 ôn tập nay trộn cả dạng mới).

## Mục 19: Lớp 7 Bài 9, 13, 36 (`lop7.html`)
- Bài 9 (dấu hiệu nhận biết hai đường thẳng song song): thêm hình `par7()` và hai hàm `g7_parSign`, `g7_parPair` (khoảng dòng 1052–1087; tiền tố `dn`, `dq`). Hỏi: cho cặp góc so le trong / đồng vị, a có song song b không; góc phải bằng bao nhiêu thì a // b; gọi tên cặp góc; điều kiện nào cho biết a // b. Bỏ `g7_parallel` (tính chất, Bài 10) và `g7_theorem` (tiên đề, định lí, Bài 10–11) khỏi Bài 9: `[g7_parSign,g7_parPair]`.
- Bài 13: thêm `g7_congr13` (tiền tố `tb`), chỉ định nghĩa hai tam giác bằng nhau và trường hợp c.c.c: `[g7_congr13,g7_congrSide]`.
- Bài 36: thêm `g7_cube` (tiền tố `lp`): diện tích xung quanh, tổng diện tích các mặt, thể tích hình lập phương, tính cạnh từ thể tích, diện tích xung quanh hình hộp chữ nhật, số mặt/đỉnh/cạnh/đường chéo: `[()=>g7_solid(0),g7_cube,g7_cube]`.
- Bài 10, 14, 37 giữ nguyên.

## Đã thử
- `python3 -I tools/hoctap.py kiemtra`: mọi kiểm tra đều đạt.
- Chạy bằng node mỗi hàm mới 6.000–20.000 lần với mã thật: không undefined/NaN/ô trống/phương án trùng, câu chọn có đúng một đáp án; đối chiếu đáp án với bảng, hình. Lớp 5 chạy cả `buildRound`: Bài 63 ra đủ 10 câu chỉ gồm dạng mới. Tiếng Anh: 627.000 lần xáo thẻ, mọi thứ tự thêm ghép được từ đúng bộ thẻ của câu.
- Chưa chạy `trinhduyet` (máy không có Playwright): chưa nhìn bảng, vạch kiểm đếm, hình hai đường thẳng trên iPad và điện thoại. Nhờ kiểm trên bản thử: tuvung (bài ngữ pháp, Nâng cao), lop5 Bài 63, lop7 Bài 9, 13, 36.

## Chỗ chưa chắc (để bố mẹ xem)
- Lớp 5: nội dung bám tên bài và yêu cầu chương trình, tình huống tự đặt, chưa đối chiếu trang SGK. Dạng thời gian chạy: chạy nhanh nhất là ít giây nhất, lời giải có nói rõ nhưng bé có thể nhầm.
- Lớp 7 Bài 9: cách đánh số góc (Â₁ và B̂₃ so le trong) theo hình vẽ kèm câu, nên so với hình SGK. Khi hai góc không bằng nhau, lời giải lập luận "nếu song song thì hai góc phải bằng nhau" (dựa vào tính chất của Bài 10). Câu "hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song" chưa đối chiếu được có trong Bài 9 không.
- Lớp 7 Bài 36: "diện tích toàn phần" ghi kèm "tổng diện tích các mặt", vì SGK có thể chỉ dùng diện tích xung quanh.
- Tiếng Anh: thêm câu ví dụ mới về sau thì phải tự thêm thứ tự khác vào `NL_ORD_ALT` nếu cần.
