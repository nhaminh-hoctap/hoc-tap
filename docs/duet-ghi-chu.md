# Ghi chú Duet: đề thi thử học kì 1 (nhánh `duet/de-thi-thu-hk1`)

Ngày làm: 23/12/2026. Việc: soạn 12 đề thi thử cuối học kì 1 để in ra giấy, theo SGK Kết nối tri thức: Toán 2, Tiếng Việt 2, Toán 6, Ngữ văn 6, mỗi môn 3 đề, đáp án để tệp riêng.

**Không sửa tệp nào của app.** Chỉ thêm thư mục mới `docs/de-thi-thu-hk1/` (24 tệp HTML) và tệp ghi chú này. Không đổi số phiên bản, không sửa `sw.js`, `docs/NHAT-KY.md`, không đụng Firebase. Các tệp đề không được app liên kết tới, nên đưa lên trang cũng không ảnh hưởng gì đến các con khi học; muốn in thì mở thẳng tệp HTML rồi In (khổ A4, tỉ lệ 100%).

## 1. Danh sách tệp (trong `docs/de-thi-thu-hk1/`)

| Môn | Đề (in cho con) | Đáp án, lời giải, thang điểm (cho bố mẹ) | Thời gian |
|---|---|---|---|
| Toán 2 | `toan2-de1.html`, `toan2-de2.html`, `toan2-de3.html` | `toan2-de1-dap-an.html`, `toan2-de2-dap-an.html`, `toan2-de3-dap-an.html` | 40 phút |
| Tiếng Việt 2 | `tieng-viet2-de1.html`, `-de2`, `-de3` | `tieng-viet2-de1-dap-an.html`, `-de2-dap-an`, `-de3-dap-an` | 40 phút |
| Toán 6 | `toan6-de1.html`, `-de2`, `-de3` | `toan6-de1-dap-an.html`, `-de2-dap-an`, `-de3-dap-an` | 90 phút |
| Ngữ văn 6 | `ngu-van6-de1.html`, `-de2`, `-de3` | `ngu-van6-de1-dap-an.html`, `-de2-dap-an`, `-de3-dap-an` | 90 phút |

Chung cho mọi tệp: mỗi tệp tự đủ (CSS trong tệp, không JavaScript, không ảnh ngoài, hình vẽ bằng SVG nét đen), in đen trắng khổ A4; lớp 2 chữ 16pt, lớp 6 chữ 14pt; có chỗ làm bài ngay dưới từng câu; đầu đề để trống Trường / Lớp / Họ và tên, có ô Điểm và Lời nhận xét. Không ghi tên các con; các tên trong bài toán, bài đọc đều tránh tên các bé trong `bank.js`.

Mỗi tệp đáp án có: hướng dẫn cho bố mẹ (tổ chức làm bài, cách chấm, làm tròn), bảng ma trận (mỗi câu ghi bài SGK, mức độ, điểm), đáp án và lời giải từng bước, thang điểm chi tiết đến 0,25; bài viết có bảng tiêu chí chấm và bài tham khảo. Tiếng Việt 2: đoạn chính tả chỉ in trong tệp đáp án (mục "Phần bố mẹ đọc cho con viết"), tệp đề chỉ có dòng kẻ để viết.

## 2. Ma trận và tỉ lệ mức độ

Thang 10 điểm; mỗi đề đúng **Nhận biết 4 – Thông hiểu 3 – Vận dụng 2 – Vận dụng cao 1** (đã kiểm bằng máy qua thuộc tính `data-muc`/`data-diem` trong bảng ma trận). Ba đề của một môn dùng cùng một ma trận (cùng số câu, dạng, điểm, mức ở từng vị trí), chỉ khác số liệu, tình huống, ngữ liệu, nên khó tương đương.

| Môn | Cấu trúc mỗi đề |
|---|---|
| Toán 2 | Trắc nghiệm: câu 1–6 khoanh (6 × 0,5, NB), câu 7 Đúng/Sai 4 ý (1đ, NB). Tự luận: câu 8 đặt tính 4 phép có nhớ (2đ, TH), câu 9 tính, điền dấu 4 ý (1đ, TH), câu 10 bài toán có lời văn (1,5đ, VD), câu 11 đường gấp khúc hoặc tờ lịch (0,5đ, VD), câu 12 suy luận (1đ, VDC). |
| Tiếng Việt 2 | A. Đọc hiểu và luyện từ, câu (5đ): bài đọc tự soạn; câu 1–3 khoanh (NB), câu 4 khoanh (TH), câu 5 viết (TH), câu 6 liên hệ (VD), câu 7 xếp từ sự vật/hoạt động/đặc điểm (NB), câu 8 điền dấu câu (TH), câu 9 đặt câu (VD), câu 10 điền chữ/vần (NB), mỗi câu 0,5. B. Viết (5đ): câu 11 chính tả nghe – viết 40–50 chữ (2đ: NB 1,5 + TH 0,5), câu 12 đoạn văn 4–5 câu (3đ: TH 1 + VD 1 + VDC 1). |
| Toán 6 | Phần I: 12 câu trắc nghiệm × 0,25 (3đ, NB), có bảng ghi đáp án. Phần II: Bài 1 (1đ, NB), Bài 2 tính (1,5đ, TH), Bài 3 tìm x (1,5đ, TH), Bài 4 bài toán ƯCLN/BCNN (1đ, VD), Bài 5 chu vi, diện tích tứ giác có hình (1đ, VD), Bài 6 (1đ, VDC). |
| Ngữ văn 6 | Phần I Đọc hiểu (6đ), văn bản tự soạn ngoài SGK: câu 1–6 trắc nghiệm (NB), câu 7–8 trắc nghiệm (TH), mỗi câu 0,5; câu 9 tự luận (1đ, TH), câu 10 (0,5đ, VD), câu 11 đoạn văn ngắn (0,5đ, VDC). Phần II Viết bài văn (4đ: NB 1, TH 1, VD 1,5, VDC 0,5). |

## 3. Phạm vi học kì 1 (đối chiếu tên bài trong app)

- **Toán 2:** `lop2.html` CHAPTERS `hk:1`, chủ đề 1–7, bài 1–36 (số đến 100, cộng trừ qua 10 trong phạm vi 20, ki-lô-gam, lít, cộng trừ có nhớ trong phạm vi 100, hình phẳng, ngày – giờ, giờ – phút, ngày – tháng). Không có phép nhân, chia, số ba chữ số, dm/m/km, tiền.
- **Tiếng Việt 2:** `lop2.html` UNITS `hk:1` (u1–u4, on1, on2), bài 1–32.
- **Toán 6:** `lop6.html` các bài `vol: 1`, Chương I–V, bài 1–22. Không có phân số, số thập phân, góc, thống kê.
- **Ngữ văn 6:** `lop6.html` Bài 1–5 (`vol: 1`).

## 4. Bảng phân bổ kiến thức

### Toán 2 (B = bài trong SGK tập một)
| Câu | Đề 1 | Đề 2 | Đề 3 |
|---|---|---|---|
| 1 | B1 viết số 7 chục 4 đơn vị | B1 số lớn nhất | B1 đọc số |
| 2 | B2 số liền sau | B2 tia số | B2 số liền trước |
| 3 | B3 số trừ | B3 tổng | B3, B5 hiệu |
| 4 | B15 cân đĩa (kg) | B16 lít | B15 cân đĩa (kg) |
| 5 | B26 hình tứ giác | B25 ba điểm thẳng hàng | B25 đường cong |
| 6 | B29 đồng hồ giờ đúng | B29 giờ rưỡi | B29 15 giờ = 3 giờ chiều |
| 7 | B8, B12 bảng cộng, trừ qua 10; B4 hơn kém | như đề 1 | như đề 1 |
| 8 | B19, B20, B22, B23: 47+8, 36+29, 52−7, 81−46 | 68+5, 27+48, 64−9, 90−37 | 39+6, 45+37, 73−8, 62−28 |
| 9 | B21/24, B16, B12 | B21/24, B15, B8/12 | B21/24, B15, B12 |
| 10 | B13 + B20 nhiều hơn (51 kg) | B13 + B23 ít hơn (44 cây) | B9 + B23 bớt (53 l) |
| 11 | B26 đường gấp khúc (36 cm) | B30, B31 tờ lịch tháng 12/2026 | B26 đường gấp khúc (40 cm) |
| 12 | B26 đếm hình tứ giác (5) | B21/24 tìm số bằng suy ngược (38) | B20 điền chữ số (56 + 27 = 83) |

### Tiếng Việt 2
| Câu | Đề 1 | Đề 2 | Đề 3 |
|---|---|---|---|
| Bài đọc (tự soạn) | "Món quà của lớp 2C" – chủ điểm Đi học vui sao | "Đôi thuyền giấy" – Niềm vui tuổi thơ | "Cây bưởi của ông" – Mái ấm gia đình |
| 1–6 | Đọc hiểu | Đọc hiểu | Đọc hiểu |
| 7 | Từ chỉ sự vật, hoạt động, đặc điểm | như đề 1 | như đề 1 |
| 8 | Dấu chấm, dấu chấm hỏi | Dấu chấm than, dấu phẩy | Dấu phẩy, dấu chấm hỏi |
| 9 | Câu nêu đặc điểm | Câu nêu hoạt động | Câu giới thiệu |
| 10 | c/k | g/gh | ai/ay |
| 11 Chính tả (tự soạn) | "Sân trường giờ ra chơi", 48 chữ | "Nhảy lò cò", 50 chữ | "Về quê thăm bà", 48 chữ (tên riêng địa lí) |
| 12 Viết đoạn | Tả một đồ dùng học tập | Kể một hoạt động em đã làm cùng bạn | Kể một việc người thân đã làm cho em |

### Toán 6
| Vị trí | Đề 1 | Đề 2 | Đề 3 |
|---|---|---|---|
| Câu 1 | B1 tập hợp | B1 phần tử của tập hợp (ℕ*) | B1 tập hợp các chữ số |
| Câu 2 | B3 số liền sau | B2 cách ghi số | B2 số La Mã |
| Câu 3 | B6 luỹ thừa | B6 nhân hai luỹ thừa cùng cơ số | B6 chia hai luỹ thừa cùng cơ số |
| Câu 4 | B9 chia hết cho 2 và 5 | B9 chia hết cho 9 | B9 chia hết cho 3, không chia hết cho 9 |
| Câu 5 | B10 số nguyên tố | B10 hợp số | B10 phân tích ra thừa số nguyên tố |
| Câu 6 | B8 tập hợp ước | B12 bội chung | B11 ƯCLN |
| Câu 7–8 | B13 số đối, số nguyên trong khoảng | B13 kí hiệu ∈/∉ với ℕ, ℤ; so sánh | B13 số nguyên âm; so sánh |
| Câu 9 | B14 cộng số nguyên | B16 nhân số nguyên | B14 trừ số nguyên |
| Câu 10 | B18 lục giác đều | B18 hình vuông | B18 tam giác đều |
| Câu 11 | B19 hình chữ nhật | B19 hình bình hành | B19 hình thang cân |
| Câu 12 | B22 tâm đối xứng | B21 trục đối xứng | B21, B22 cả trục và tâm |
| Bài 1 | B1 liệt kê; B13 sắp xếp | B1 liệt kê; B13 số đối | B1 liệt kê; B8 tập hợp ước |
| Bài 2 | B7, B5, B15 | B7, B5, B16 | B7, B5, B15 |
| Bài 3 | B6/B7, B14, B8 | B6/B7, B14, B8 | B6/B7, B14, B8 |
| Bài 4 | B11 ƯCLN (24 thùng quà) | B12 BCNN (vòi phun nước, 8 giờ 30) | B12 bội chung trong khoảng 300–400 (360 cuốn) |
| Bài 5 | B20 HCN trừ hình bình hành, tính tiền | B20 HCN trừ hình thoi, tính tiền | B20 hình thang cân: diện tích, chu vi, tiền rào |
| Bài 6 | B6, B8 chứng tỏ tổng luỹ thừa của 2 chia hết cho 3 | B8 tìm n để (n + 9) chia hết cho (n + 1) | B16, B17 tìm cặp số nguyên (x + 1)(y − 2) = −5 |

### Ngữ văn 6
| Câu | Đề 1 | Đề 2 | Đề 3 |
|---|---|---|---|
| Văn bản (tự soạn) | Truyện đồng thoại "Bài học bên bờ ao", ngôi thứ nhất | Thơ lục bát "Hè về quê ngoại", 16 dòng | Du kí "Buổi sớm ở làng chài", ngôi thứ nhất |
| 1–4 (NB) | Bài 1: thể loại, ngôi kể, chi tiết, nhân vật | Bài 4, Bài 2: thể lục bát, người kể, chi tiết, miêu tả | Bài 5: thể loại, ngôi kể, chi tiết, miêu tả người |
| 5 (NB) | Bài 1 từ láy | Bài 1 từ ghép | Bài 3 cụm danh từ |
| 6 (NB) | Bài 5 so sánh | Bài 5 nhân hoá | Bài 5 dấu ngoặc kép |
| 7 (TH) | Bài 2 nghĩa của từ trong ngữ cảnh | Bài 4 từ đa nghĩa | Bài 4 từ đa nghĩa |
| 8 (TH) | Bài 1 ý nghĩa chi tiết | Bài 4 hoán dụ | Bài 5 tác dụng so sánh, nhân hoá |
| 9 (TH) | Thay đổi của nhân vật | Sự việc và tình cảm trong thơ | Cảm xúc người viết |
| 10 (VD) | Bài học từ truyện | Thông điệp bài thơ | Cách đối xử với thiên nhiên |
| 11 (VDC) | Đoạn văn: chê bai, trêu chọc bạn | Đoạn văn: tình cảm ông bà – cháu | Đoạn văn: trân trọng người lao động |
| Viết | Kể lại một trải nghiệm với bạn | Tả cảnh sinh hoạt (sân trường giờ ra chơi hoặc bữa cơm cuối tuần) | Kể lại một lần em giúp đỡ người khác |

## 5. Văn bản: tất cả đều tự soạn

Không trích văn bản của tác giả nào, không ghi nguồn nào. Mọi bài đọc Tiếng Việt 2, ba đoạn chính tả, ba văn bản đọc hiểu Ngữ văn 6 và các bài tham khảo đều tự viết, có ghi "tự soạn" ngay dưới văn bản. Bài thơ lục bát (Ngữ văn 6 đề 2) đã kiểm đủ 16 dòng: số tiếng, tiếng 2-4-6-8 bằng – trắc – bằng – bằng, vần 6–6 và 8–6, tiếng 6 và 8 dòng tám xen ngang – huyền.

## 6. Tự thử

- `python3 -I tools/hoctap.py kiemtra`: **mọi kiểm tra đều đạt** (v329, không lộ mã gia đình).
- `tools/hoctap.py trinhduyet`: **chưa chạy.** Máy không có Playwright, Chromium; hướng dẫn kho bảo cài Playwright nhưng em không tự cài gói khi chưa có bố mẹ đồng ý. Vì không có trình duyệt nên **chưa xem được bản in thật** (số trang, chỗ ngắt trang). Ước lượng: Toán 2, Tiếng Việt 2 khoảng 3–4 trang; Toán 6, Ngữ văn 6 khoảng 4 trang mỗi đề. Các hình SVG của hai môn Toán đã được dựng ra ảnh để xem bằng công cụ khác (PIL, LibreOffice): nhãn không đè nét.
- Kiểm bằng máy cho cả 24 tệp: thẻ HTML đóng đủ; không có script; tổng điểm các câu trong mỗi đề bằng 10; ma trận mỗi tệp đáp án đúng NB 4, TH 3, VD 2, VDC 1; không có tên các con.
- **Làm lại từng đề:** mỗi đề được một người làm bài khác giải lại từ đầu, chỉ nhìn tệp đề (không xem đáp án). Toàn bộ đáp án trắc nghiệm, kết quả tính, số hình đếm được của cả 12 đề khớp với tệp đáp án; mọi phép tính Toán đã kiểm bằng python (tờ lịch tháng 12/2026 kiểm bằng `datetime`). Sau lần làm lại, em đã sửa 5 chỗ: thêm "(Hình vẽ không theo tỉ lệ)" dưới hình bồn hoa (Toán 6 đề 2 Bài 5); dời nhãn "9 cm" sát đoạn NP (Toán 2 đề 3 Câu 11); viết lại lời câu 6 Ngữ văn 6 đề 3 cho khỏi hai lớp ngoặc kép; viết lại câu 3 Tiếng Việt 2 đề 3 ("quả bưởi nào?"); cân lại độ dài các phương án câu 4 Tiếng Việt 2 đề 1.
- **Không chép câu của app:** so tất cả cụm 7 chữ liên tiếp trong 12 đề với toàn bộ tệp `.html`, `.js`, `.json` của app: chỉ trùng các cụm chung (tên sách, "kể lại một trải nghiệm", "có yếu tố tự sự và miêu tả", dãy số đánh câu 1 2 3…), không trùng câu hỏi nào. Ba đề của một môn không trùng câu nhau.

## 7. Chỗ chưa chắc (nhờ Claude xem, hỏi bố mẹ nếu cần)

1. **Bản in:** cần mở thử một vài tệp và xem trước bản in A4 (nhất là tờ lịch 7 cột ở Toán 2 đề 2, phần Viết 28 dòng của Ngữ văn 6 có thể tràn sang trang sau).
2. **Toán 2:** tờ lịch xếp từ Thứ Hai đến Chủ nhật, không chắc SGK lớp 2 xếp từ thứ nào (câu hỏi đúng với cả hai cách). Câu 6 đề 3 (đổi 3 giờ chiều = 15 giờ) có thể hơi khó hơn câu 6 đề 1, đề 2. Câu 10 đề 3 dùng dạng "bớt" (Bài 9) với số có nhớ trong phạm vi 100. Câu 11, 12 khác dạng giữa các đề (đúng theo ma trận), độ khó tương đương theo nhận định, chưa thử trên học sinh.
3. **Tiếng Việt 2:** số bài trong ma trận ghép theo thứ tự bài và nhãn tuần trong `lop2.html`, chưa đối chiếu với SGK in; kiểu bài viết đoạn chỉ ghi theo chủ điểm. Câu 7 chấm 0,125 điểm mỗi từ (tệp đáp án dặn làm tròn lên 0,25). Câu 9 đề 3 (câu giới thiệu) có thể dễ hơn câu 9 hai đề kia một chút.
4. **Toán 6:** dấu nhân dùng "·" giữa các số như SGK Toán 6 và như app. Câu 10 đề 1 (cạnh lục giác đều khi biết chu vi) xếp vào Bài 18 theo app, chưa chắc SGK đặt ở đâu. Phương án nhiễu câu 11 đề 1 có chữ "vuông góc" (tính chất đường chéo hình thoi ở Bài 19). Bài 6 ba đề khác dạng, độ khó tương đương theo nhận định.
5. **Ngữ văn 6:** so sánh, nhân hoá ghi vào Bài 5, "nghĩa của từ" ghi vào Bài 2 theo cách app xếp, chưa đối chiếu tên mục trong SGK thật. Câu 8 đề 2 coi "mái đầu bạc" là hoán dụ (dấu hiệu chỉ người); có thầy cô có thể chỉ coi là hình ảnh miêu tả, đáp án đã giải thích.
6. **Không đổi cách lưu dữ liệu, không đổi con số sao, xu nào.** Không có đề xuất gì về luật sao.
