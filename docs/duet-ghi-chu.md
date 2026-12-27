# Ghi chú của Duet: soát độc lập bài giảng lớp 1, 2, 3, 5, 6, 7 (27/12/2026)

Nhánh `duet/soat-bai-giang`, tách từ 22a7531. Đã soát mọi bài giảng Toán, Tiếng Việt các lớp 1, 2, 3, 5; Toán và Ngữ văn 6; Toán 7. Không làm lại `giang-v7.js`, `giang-tnc1.js`.

- **Đã sửa 189 chỗ**: 8 nặng, 121 vừa, 60 nhẹ, trong 9 tệp. `giang.js` đọc hết, không có chỗ phải sửa.
- **Tính lại bằng máy**: 1.137 phép tính trong ví dụ và câu thử, không có phép nào sai kết quả. Lỗi nằm ở lời giảng, mẹo, hình minh hoạ và chỗ câu hỏi có hỏi mà bài giảng chưa dạy.
- **kiemtra**: chạy trước mỗi commit, cả 10 lần đều "✅ Mọi kiểm tra đều đạt".
- **Giữ nguyên**: số dòng từng tệp, mã bài, tên bài, thứ tự bài. Mọi bài giảng của sáu trang lớp dựng lại được bằng máy, không thấy thẻ HTML hiện nguyên.

**Việc bên nhận nhánh cần làm:** `giang-l1.js`, `giang-l5.js`, `giang-l7.js` là tệp ghép từ nguồn ở `cong-cu/soat-muc/`. Cần chép các chỗ sửa của ba tệp này ngược về nguồn, không thì lần ghép sau sẽ mất.

**Chưa kiểm được:** máy này không có trình duyệt nên chưa xem trên trang thật; hình và bảng chỉ xem qua bản dựng ra ảnh. Không có SGK in trong tay. Câu hỏi của trang chỉ lấy mẫu để so với bài giảng, không soát câu hỏi.

**So với lượt soát 23/12** (`duet/soat-cau-hoi-lop2-lop6`): các chỗ bài giảng lượt đó sửa đều đã có trong 22a7531, nên lần này không trùng.

## Nên xem trước: 8 chỗ nặng

| Tệp | Mã bài | Trước | Sau | Vì sao |
|---|---|---|---|---|
| giang-l3.js | t6 | 4,4,4,🐾 / 4 × 3 = 12 | 1,1,1,🐕 / 3 con: 4 × 3 = 12 chân | Mỗi biểu tượng 🐾 vẽ hai dấu chân nên mỗi nhóm hiện 8 dấu, ba nhóm 24 dấu, lệch với 4 × 3 = 12. Vẽ ba con chó như kiểu bạch tuộc ở Bài 11. |
| giang-l5.js | t23 | Nhân thì số lớn lên, dấu phẩy chạy sang phải. Chia thì … | Nhân với 10, 100, 1 000 thì số lớn lên, dấu phẩy chạy sang phải. Chia cho 10, 100, 1 000 thì … | Nói “nhân thì số lớn lên” là sai với chính bài này: nhân với 0,1; 0,01 thì số nhỏ đi, dấu phẩy sang trái. |
| giang-l6.js | t12 | … 6 và 8, không có số nào nhỏ hơn. | … 6 và 8. Ngoài số 0 ra, không có số nào nhỏ hơn mà được như vậy. | Sai: số 0 nhỏ hơn 24 và cũng chia hết cho cả 6 và 8. BCNN là số nhỏ nhất KHÁC 0. |
| giang-l6.js | t40 | … được mỗi ngày | … được mỗi tháng | Tên biểu đồ ghi “mỗi ngày” nhưng các cột là T4 đến T7 và lời giải đọc là số que của cả tháng (tháng 6 hơn tháng 5 là 15 que). Đọc tên biểu đồ là hiểu sai số liệu. |
| giang-tv2.js | spell hoi/nga (lop2 w6 w26 w28 w34; lop3 w5 w15 w23 w26 w30 w33) | Từ có hai tiếng na ná nhau thì con nhìn dấu của tiếng kia. Tiếng kia không dấu … dấu huyền hoặc dấu nặng: chọn dấu ngã. | Mẹo này dành cho từ có hai tiếng giống nhau chữ đầu, như vui vẻ, sạch sẽ. Con … cỏ thì không dùng mẹo, con nhớ mặt chữ. | “Na ná nhau” mơ hồ. Câu hỏi cùng tuần có “vẽ tranh, lễ phép, ngõ xóm, bụi cỏ, suy nghĩ”: áp mẹo vào là ra vẻ, lể, ngỏ, cõ, nghỉ, đều sai. Cũng chưa báo ngoại lệ hay gặp: ngoan ngoãn, bền bỉ, khe khẽ. |
| giang-tv2.js | skill Từ chỉ đặc điểm (lop2 w3 w6 w8 w11 w12 w14; lop3 w2 w5 w10 w12) | Con thử thêm chữ rất ở trước, nghe hợp thì đúng. | Con hỏi thế nào?, trả lời được thì đúng. Thêm chữ rất ở trước nghe hợp cũng là … điểm: trắng tinh, đỏ thắm, ngọt lịm. | Mẹo “thêm rất” loại mất chính đáp án câu thử (“rất trắng tinh” nghe không hợp). Kho câu hỏi cũng có đỏ thắm, xanh biếc, nhỏ xíu, tròn xoe, vàng óng, thơm ngát, ngọt lịm. |
| giang-v6.js | v4d | tìm vần ở cuối dòng tám. Vần nằm ở tiếng thứ sáu. | lấy tiếng cuối dòng tám để vần với dòng sáu ngay trên. Tiếng ấy vần với dòng sáu tiếp theo. | Câu cũ trái với bảng luật ở trên và câu hỏi M2 (“Xương” vần với “sương”): tiếng cuối dòng tám cũng gieo vần, với dòng sáu tiếp theo. |
| giang-v6.js | v8t | Bỏ đi mà câu … | Trả lời Khi nào? Ở đâu? Vì sao?… mà bỏ đi câu … | Mẹo cũ sai khi áp rộng: bỏ “đỏ thắm” trong “Những bông hoa đỏ thắm đã nở” câu vẫn đủ ý nhưng đó không phải trạng ngữ. |

## Bảng 1: các chỗ đã sửa

Cột "Trước", "Sau" chỉ trích phần khác nhau, bỏ định dạng. Xem đủ bằng `git diff 22a7531 -- <tệp>`. Mức: N nặng, V vừa, n nhẹ.

### giang-l1.js (5 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t27 | Hộp bút dài … | Bút xanh lá dài … | Hình vẽ một chiếc bút chì xanh lá trên thước, còn câu hỏi lại nói hộp bút: hình lệch lời. | V |
| t27 | … đo bằng gang … | … đo bằng thước, mặt bàn thì đo bằng gang … | Câu nhớ sai khi áp vào vật ngắn thật sự: bút chì, cục tẩy ngắn hơn một gang tay. Câu luyện của bài cũng chọn thước cho bút chì, gang tay cho mặt bàn. Câu này còn hiện lại ở t28. | V |
| t36 | Số to nhất là … | Số to ở giữa là … | “Số to nhất” dễ bị hiểu là số lớn nhất, sẽ sai với tờ lịch như ngày 3 tháng 12. Câu luyện của bài cũng nói “Số to ở giữa tờ lịch là ngày”. | V |
| t36 | … biết ngày. Nhìn … | … biết ngày. Lịch cả tháng: tìm số ngày, rồi nhìn lên đầu cột để biết thứ. Nhìn … | Mức 1 và Mức 3 hỏi trên lịch cả tháng (Ngày 24 là thứ mấy?, tìm các ngày thứ Tư) mà bài giảng chỉ dạy tờ lịch bóc. Câu này còn hiện lại ở t37. | V |
| t25 | 🦒,104,Hươu / 🐕,56,Chó) Hươu cao hơn chó. Chó thấp hơn hươu. | 🦒,104,Hươu cao cổ / 🐕,56,Chó) Hươu cao cổ cao hơn chó. Chó thấp hơn hươu cao cổ. | Hình là hươu cao cổ mà ghi “Hươu”; câu luyện gọi 🦒 là hươu cao cổ, còn “hươu” ở Tiếng Việt tuần 14 đi với hình 🦌. | n |

### giang-l2.js (21 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t1 | … năm mươi mốt), 5 đọc là lăm (55: năm … | … năm mươi mốt). Hàng chục từ 1 trở lên: 5 đọc là lăm (15: mười lăm, 55: năm … | Mẹo nói chỉ hàng chục từ 2 trở lên 5 mới đọc là lăm, bé sẽ đọc sai số 15 (mười lăm). | V |
| t8 | 7 + 4 = 11 / 6 + 5 = 11 / 7 + 5 = 12 / 6 + 6 = 12 / 7 + 6 = 13 / / 7 + 7 = 14 / | 9 + 6 = 15 / 8 + 7 = 15 / 9 + 7 = 16 / 8 + 8 = 16 / 9 + 8 = 17 / 7 + 4 = 11 / 9 … / 7 + 6 = 13 / 6 + 6 = 12 / 7 + 7 = 14 | Bảng cộng qua 10 thiếu 6 phép (9 + 6, 9 + 7, 9 + 8, 9 + 9, 8 + 7, 8 + 8) mà lời nói đây là một nửa cần nhớ; câu Mức 1 hỏi đúng các phép này. Bảng mới đủ 20 phép, không còn ô trống. | V |
| t9 | chỉ nhìn số rồi tính, không đọc chuyện. / Nhiều lên thì cộng. Ít đi … | thấy chữ “thêm” là cộng ngay. Đề hỏi lúc đầu thì làm ngược lại: bỏ phần đã thêm … Hỏi lúc sau: nhiều lên thì cộng, ít đi … | Quy tắc “nhiều lên thì cộng, ít đi thì trừ” sai khi đề hỏi lúc đầu, mà Mức 2, 3 của bài có dạng này (cho bạn 9 viên còn 4 viên, lúc đầu có mấy viên: phải cộng). | V |
| t16 | Rót đầy một chai to rồi đổ ra ca. … | Đổ đầy nước vào can rồi rót ra các ca. … | Lời nói chai to, hình và chú thích lại là can nước rót ra 3 ca. | n |
| t22 | lấy 7 − 2 = 5 cho dễ. Phải lấy số trên trừ số dưới, không đổi chỗ. | tính 52 − 8 mà lấy 8 − 2 = 6 cho dễ. Phải tháo 1 bó rồi lấy 12 − 8 = 4, được 44. | Ví dụ “dễ sai” 7 − 2 = 5 lại ra đúng chữ số 5 như cách đúng 12 − 7 = 5, bé không thấy sai ở đâu. Đổi số để hai kết quả khác nhau. | V |
| t26 | hình vẽ, nhãn cũ | vẽ lại, đặt lại nhãn cho đúng tỉ lệ | Hình vẽ đoạn ghi 4 cm dài hơn đoạn ghi 5 cm. Vẽ lại đúng tỉ lệ 5 : 4 : 6 (đi cùng bốn sửa kế tiếp của t26). | n |
| t26 | hình vẽ, nhãn cũ | vẽ lại, đặt lại nhãn cho đúng tỉ lệ | Dời các điểm theo hình mới. | n |
| t26 | hình vẽ, nhãn cũ | vẽ lại, đặt lại nhãn cho đúng tỉ lệ | Dời chữ theo hình mới. | n |
| t26 | hình vẽ, nhãn cũ | vẽ lại, đặt lại nhãn cho đúng tỉ lệ | Dời chữ theo hình mới. | n |
| t26 | hình vẽ, nhãn cũ | vẽ lại, đặt lại nhãn cho đúng tỉ lệ | Dời chữ theo hình mới. | n |
| t27 | … vẽ đoạn thẳng đều bắt … | … vẽ đoạn thẳng, dễ nhất là bắt … | Nói “đều bắt đầu từ vạch 0” trái với ví dụ thứ hai của chính bài (từ vạch 2 đến vạch 7) và câu Mức 2 (vẽ từ vạch 1). | V |
| t27 | đặt đầu thước (mép nhựa) thay cho vạch 0. Hoặc bắt đầu từ vạch 1. / Luôn tìm vạch 0 trước. | lấy mép nhựa của thước làm vạch 0. Hoặc bắt đầu từ vạch 1 mà vẫn đọc luôn số … từ vạch 0 thì lấy số cuối trừ số đầu. | Bài coi bắt đầu từ vạch 1 là sai, nhưng câu Mức 2 cho vẽ từ vạch 1 đến vạch 5 là đúng 4 cm. Sai là ở chỗ đọc luôn số cuối. | V |
| t29 | … 17 giờ. | … 17 giờ. Đổi ngược lại thì bớt 12: 17 − 12 = 5, là 5 giờ chiều. | Mức 1 hỏi cả chiều ngược (14 giờ là mấy giờ chiều, 22 giờ là mấy giờ đêm) mà bài chỉ dạy cộng 12. | n |
| t40 | … chỉ số 7 là 35 phút, vì 5 × 7 = 35. | … chỉ số 3 là 15 phút, vì 5 × 3 = 15. Chỉ số 6 là 30 phút, vì 5 × 6 = 30. | Lớp 2 chỉ học kim dài chỉ số 12, 3, 6; đọc 35 phút là vượt lớp. Đổi sang hai số bé đã biết. | V |
| t50 | So trăm trước, bằng nhau thì so … | Số có nhiều chữ số hơn thì lớn hơn: 1000 &gt; 800. Cùng ba chữ số thì so trăm trước, bằng nhau mới so … | Mức 1 có câu 800 ? 1000. Áp quy tắc “so trăm trước” thì hàng trăm của 1000 là 0, bé hơn 8, bé sẽ chọn sai. | V |
| t57 | Cái tẩy dài … | Cái bút sáp dài … | Bài tập ước lượng mà lấy cái tẩy dài 8 cm là không hợp lí, tẩy thường chỉ khoảng 3 đến 5 cm. | n |
| t65 | … Tư / 🌼🌼 | … Tư / 🌼🌼Mỗi 🌼 là 1 bông hoa | Bài dặn đọc ghi chú trước nhưng biểu đồ trong bài không có ghi chú nào. | V |
| t65 | … ghi chú. Có khi mỗi hình là 2 hoặc 5 đồ vật. | … ghi chú. Nếu ghi mỗi 🌼 là 2 bông thì 3 hình là 2 × 3 = 6 bông, không phải 3 bông. | Mức 2, 3 đều là dạng mỗi hình là 2, 5, 10 đồ vật, bài chỉ nhắc mà chưa chỉ cách tính. | V |
| t71 | Hỏi tất cả thì nhân, chia ra từng phần thì … | Biết mỗi nhóm có mấy, hỏi tất cả thì nhân. Biết tất cả, đem chia đều thì … | “Hỏi tất cả thì nhân” sai khi áp rộng: gộp hai số khác nhau hỏi tất cả thì phải cộng. | V |
| t72 | Hộp sữa ông Thọ có … | Cục pin tròn dài có … | Câu hỏi của bài 46 xếp “hộp sữa” vào khối hộp chữ nhật, câu thử lại nói hộp sữa là khối trụ nên bé dễ lẫn; lại có tên nhãn hàng. Cục pin là vật đã dùng trong ngân hàng câu (khối trụ). | V |
| t74 | Đếm từng loại, đọc ghi chú, rồi … | Đọc ghi chú trước, đếm từng loại, rồi … | Thứ tự ngược với bài 65 (đọc ghi chú trước rồi mới đếm). | n |

### giang-l3.js (24 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t1 | Làm tròn là … | Làm tròn đến hàng chục là … | Định nghĩa chỉ đúng cho hàng chục, trong khi Mức 1 của bài hỏi cả làm tròn đến hàng trăm. | V |
| t1 | … về 430. | … về 430. Còn làm tròn đến hàng trăm thì nhìn chữ số hàng chục: 3, dưới 5, nên về 400. | Mức 1 hỏi “Làm tròn số 626 đến hàng trăm” mà bài giảng chỉ dạy nhìn chữ số đơn vị, bé dễ nhìn nhầm chữ số. | V |
| t1 | … Làm tròn: dưới 5 thì lùi, từ … | … Làm tròn: nhìn chữ số ngay bên phải hàng cần làm tròn, dưới 5 thì giữ, từ … | “Lùi” làm bé tưởng phải bớt 1 ở hàng chục (432 thành 420), lại không nói nhìn chữ số nào. Nói giống Bài 48. | V |
| t3 | Tìm một phần thì lấy cả thanh trừ phần kia. Tìm cả thanh thì cộng … | Số hạng, số trừ là một phần: lấy cả thanh trừ phần kia. Số bị trừ là cả thanh: cộng … | Câu hỏi của bài gọi tên số hạng, số bị trừ, số trừ (có câu bắt xếp theo tên) mà bài giảng không nhắc tên nào. | V |
| t3 | Tìm một … | Tìm số hạng, tức là tìm một … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t3 | … đó là cả … | … đó là số bị trừ, là cả … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t3 | Cả … | Tìm số trừ. Cả … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t3 | Tìm một phần thì trừ. Tìm cả thanh thì … | Tìm số hạng, số trừ (một phần) thì trừ. Tìm số bị trừ (cả thanh) thì … | Câu nhớ cần có tên gọi như câu hỏi; câu này còn hiện lại ở các bài ôn. | V |
| t6 | 4,4,4,🐾 / 4 × 3 = 12 | 1,1,1,🐕 / 3 con: 4 × 3 = 12 chân | Mỗi biểu tượng 🐾 vẽ hai dấu chân nên mỗi nhóm hiện 8 dấu, ba nhóm 24 dấu, lệch với 4 × 3 = 12. Vẽ ba con chó như kiểu bạch tuộc ở Bài 11. | N |
| t13 | … hàng 6 / tất cả mấy ghế / 3 × 6 = … | … hàng 6 ghế / tất cả mấy ghế / 6 × 3 = … | Mỗi hàng 6 ghế, lấy 3 lần là 6 × 3. Các bài khác và câu hỏi đều viết số của một nhóm trước. | V |
| t13 | … tất cả thì nhân. Tìm một phần thì … | … tất cả (số bị chia) thì nhân. Tìm một phần (thừa số, số chia) thì … | Câu hỏi gọi tên thừa số, số bị chia, số chia (có câu bắt xếp theo tên), bài giảng phải nói tên nào là phần nào. | V |
| t13 | Tất cả là 42. Tìm một … | Tìm thừa số. Tất cả là 42, tìm một … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t13 | … đó là tất … | … đó là số bị chia, là tất … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t13 | Tất … | Tìm số chia. Tất … | Gắn tên gọi vào ví dụ cho khớp câu hỏi. | V |
| t13 | Tìm tất cả thì nhân. Tìm một phần thì … | Tìm số bị chia (tất cả) thì nhân. Tìm thừa số, số chia thì … | Câu nhớ cần có tên gọi như câu hỏi; câu này còn hiện lại ở các bài ôn. | V |
| t19 | … dài bằng nhau, 2 cạnh ngắn bằng nhau | … dài bằng nhau (chiều dài), 2 cạnh ngắn bằng nhau (chiều rộng) | Mức 1, 2 hỏi chiều dài, chiều rộng của hình chữ nhật mà bài giảng chưa giới thiệu hai tên này. | V |
| t20 | 🧭 / … | ⭕ / … | 🧭 là la bàn chỉ hướng, không phải com-pa vẽ hình; bé sẽ nhận sai dụng cụ. | V |
| t23 | Nhân viên lẻ trước, rồi nhân chục. | Nhân phần lẻ trước, rồi nhân phần chục. | “Nhân viên lẻ” đọc dễ thành từ “nhân viên”. | n |
| t31 | 🍚 / … | 🌾 / … | 🍚 là bát cơm, ghi kg bên dưới làm bé tưởng bát cơm nặng tính bằng kg. | n |
| t46 | … nhau. Trăm: 1, 1, 0. Rồi chục: 2 lớn hơn 0. | … nhau. Trăm: 0 bé hơn 1 nên bỏ 6 012. Chục: 2 lớn hơn 0 nên 6 120 lớn nhất. | Máy đảo phương án nên dãy “1, 1, 0” không khớp thứ tự bé nhìn thấy, khó hiểu. | n |
| t47 | XIX | XIX. Còn 20 là hai chữ X: XX | Câu hỏi có số XX ở Mức 1 và Mức 2 nhưng bài giảng chưa cho thấy số này. | n |
| t48 | … bên phải. | … bên phải. Gặp số 9 mà tiến thì thành 10, nhớ 1 sang trái: 2 398 làm tròn đến hàng chục là 2 400. | Mức 1 có câu như 8 998 làm tròn đến hàng chục được 9 000; “tiến” ở chữ số 9 chưa được dạy. | V |
| t61 | … nhầm hàng. Con gạch chân hàng cần làm tròn trước. | … nhầm hàng. Gặp số 9 mà tiến thì nhớ 1 sang trái: 69 835 làm tròn đến hàng nghìn là 70 000. | Câu cũ lặp lại câu nhớ ngay trên; câu hỏi có số như 69 835 mà “tiến” ở chữ số 9 chưa được dạy. | V |
| t66 | hình cũ | đồng hồ 8 giờ 50 phút, chú thích “8 giờ 50 phút còn gọi là 9 giờ kém 10 phút” | Hai đồng hồ nối mũi tên, bên trái 8 giờ 10, bên phải ghi 9 giờ kém 10: bé dễ tưởng 8 giờ 10 đọc là 9 giờ kém 10. | V |

### giang-l5.js (56 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t3 | … thành 4 phần, ăn 2 phần. Bình cắt thành 2 phần, ăn … | … thành 4 phần bằng nhau, ăn 2 phần. Bình cắt thành 2 phần bằng nhau, ăn … | Thiếu “bằng nhau”: chia không đều thì không thể nói An ăn 2/4, Bình ăn 1/2 cái bánh. | n |
| t10 | … phần nguyên với phần lẻ. | … phần nguyên ở bên trái với phần thập phân ở bên phải. | Câu hỏi của bài hỏi “phần thập phân” ngay ở Mức 1, bài giảng lại gọi là “phần lẻ” và chưa nhắc tên đúng. | V |
| t10 | Số 12,345 | Số 12,345 đọc là mười hai phẩy ba trăm bốn mươi lăm | Mức 1 và Mức 2 có câu nối số thập phân với cách đọc nhưng bài giảng chưa dạy đọc. | V |
| t13 | … 45,38 đến số tự nhiên gần nhất | … 45,38 đến hàng đơn vị (số tự nhiên gần nhất) | Câu hỏi Mức 1 của bài hỏi “làm tròn đến hàng đơn vị”, bài giảng chưa nói đó cũng là làm tròn đến số tự nhiên gần nhất. | n |
| t15 | … là 1 ha. / 25 000 : 10 000 = 2,5 … | … là 1 ha, nên 25 000 m² là 2 ha và 5 000 m². / 5 000 m² là 5 000/10 000 ha = 5/10 ha = 0,5 ha. / Gộp lại: 2,5 … | Phép chia có thương là số thập phân đến bài 22, 23 mới học. Đổi qua phân số thập phân như cách đã học ở bài 12. | V |
| t16 | … là 1 dm². / 350 : 100 = 3,5 … | … là 1 dm², nên 350 cm² là 3 dm² và 50 cm². / 50 cm² là 50/100 dm² = 0,50 dm² = 0,5 dm². / Gộp lại: 3,5 … | Như bài 15: phép chia 350 : 100 ra số thập phân chưa học tới (bài 22, 23). | V |
| t19 | cộng ki-lô-gam với ki-lô-gam, phần lẻ với phần lẻ. | cộng phần nguyên với phần nguyên, phần thập phân với phần thập phân. | “Phần lẻ” không phải tên gọi trong bài; bước 2 ngay dưới gọi là “phần thập phân”. Hai số đều là ki-lô-gam nên câu “ki-lô-gam với ki-lô-gam” cũng không rõ. | n |
| t22 | … số với 10: 69 … | … số với 10, được 69 … | Dấu hai chấm đứng sát phép chia, bé dễ đọc thành 10 : 69 : 15. | n |
| t22 | … số với 10: 36 … | … số với 10, được 36 … | Dấu hai chấm đứng sát phép chia, bé dễ đọc thành 10 : 36 : 9. | n |
| t22 | Làm cho số chia hết dấu phẩy: cả hai số cùng nhân với … | Đưa số chia về số tự nhiên: nhân cả hai số với … | “số chia hết dấu phẩy” dễ đọc lầm thành “chia hết”. Câu nhớ này còn hiện lại ở các bài 24, 31, 35, 69, 75. | V |
| t23 | Nhân thì số lớn lên, dấu phẩy chạy sang phải. Chia thì … | Nhân với 10, 100, 1 000 thì số lớn lên, dấu phẩy chạy sang phải. Chia cho 10, 100, 1 000 thì … | Nói “nhân thì số lớn lên” là sai với chính bài này: nhân với 0,1; 0,01 thì số nhỏ đi, dấu phẩy sang trái. | N |
| t23 | Nhân 10, 100, 1 000: dấu phẩy sang phải. Chia: dấu phẩy sang trái. | Nhân với 10, 100, 1 000: dấu phẩy sang phải. Chia: dấu phẩy sang trái. Với 0,1; 0,01; 0,001 thì ngược lại. | Câu nhớ bỏ mất nửa bài. Bé nhớ “chia là sang trái” sẽ làm sai chia cho 0,1; 0,01, dạng hỏi nhiều ở Mức 1 và Mức 2. | V |
| t25 | … với đáy. | … với đáy. Có ba góc nhọn là tam giác nhọn, có một góc vuông là tam giác vuông, có một góc tù là tam giác tù. | Mức 1, Mức 2 có câu xếp tam giác nhọn, vuông, tù theo góc, bài giảng chưa nhắc tới. | V |
| t26 | … như cũ. | … như cũ. Hình thang vuông có một cạnh bên vuông góc với hai đáy, cạnh đó chính là chiều cao. | Mức 1 có câu tính diện tích hình thang vuông mà bài giảng chưa nói cạnh nào là chiều cao. | n |
| t32 | … này ôn cách nhận ra tam giác, hình thang, hình tròn và các đoạn thẳng trong hình. | … này ôn tam giác, hình thang, hình tròn: nhận ra hình, gọi đúng tên các đoạn thẳng và tính chu vi, diện tích. | Lời dặn chỉ nói nhận ra hình, còn câu nhớ, câu thử ngay dưới và câu hỏi của bài đều có tính chu vi, diện tích. | n |
| t39 | … 1 = 4: 20 … | … 1 = 4. Vậy số bé là 20 … | Dấu hai chấm đứng sát phép chia, bé dễ đọc thành 4 : 20 : 4. | n |
| t41 | Tìm số phần trăm của một số thì tìm … | Muốn tìm giá trị phần trăm của một số, con tìm … | “Tìm số phần trăm” lẫn với bài 40 (tìm tỉ số phần trăm). Bài này là tìm giá trị phần trăm của một số. | n |
| t42 | … máy, xoá hết, | … máy, xoá hết / CE / xoá số vừa bấm sai, | Mức 2 hỏi phím CE dùng để làm gì, bảng phím trong bài giảng không có. | n |
| t56 | … / 1 ngày / 24 giờ / 1 giờ / 60 phút / 1 phút / 60 giây0,cot:1 | … / 1 năm thường / 365 ngày / 1 năm nhuận / 366 ngày / 1 tuần lễ / 7 ngày / 1 … như 2028. Năm đó tháng 2 có 29 ngày. | Mức 1 hỏi đổi tuần lễ ra ngày, tìm năm nhuận, số ngày của tháng 2; bảng của bài giảng thiếu cả ba. | V |
| t56 | … 2,5 giờ. | … 2,5 giờ. Năm 1975 thuộc thế kỉ nào? / Thế kỉ 1 từ năm 1 đến năm 100, thế kỉ 2 … không cộng 1: năm 1900 thuộc thế kỉ 19. | Mức 1, Mức 2, Mức 3 đều hỏi một năm thuộc thế kỉ nào, bài giảng chỉ có 1 thế kỉ = 100 năm, chưa dạy cách tìm. | V |
| t58 | nhãn trong hình: 1g25 | nhãn trong hình: 1 giờ 25 | “1g25” là cách viết tắt bé chưa học, g còn là kí hiệu của gam. | n |
| t58 | … đổi nếu quá 60 phút. | … đổi nếu số phút từ 60 trở lên. | Vừa đúng 60 phút (như 20 phút × 3) cũng phải đổi thành 1 giờ, “quá 60” bỏ sót trường hợp này. | V |
| t58 | Nhân thì quá 60 đổi lên. Chia thì còn dư đổi … | Nhân mà đủ 60 thì đổi lên. Chia mà còn dư thì đổi … | Như trên: đủ 60 là phải đổi. Nói giống câu nhớ của bài 57 “Đủ 60 thì đổi lên”. | V |
| t64 | … tròn là cả lớp. Miếng … | … tròn là tất cả các bạn được hỏi. Miếng … | Ví dụ ngay dưới tính trên biểu đồ này với 80 bạn, không thể là một lớp. | n |
| t65 | Mỗi lần ra mặt sấp thì ghi một vạch. | Mỗi lần tung, ra mặt nào thì ghi một vạch vào hàng của mặt đó. | Bảng ghi vạch cho cả mặt sấp và mặt ngửa, lời lại nói chỉ ghi khi ra mặt sấp. | V |
| w1 | người, vật, cây cối, hiện tượng | người, vật, hiện tượng, thời gian | Cây cối đã nằm trong vật; thiếu nhóm chỉ thời gian, mà câu hỏi của tuần 1 nêu “người, vật, hiện tượng, thời gian”. | n |
| w2 | hỏi / ai, gì, nào, đâu, mấy, bao nhiêu | hỏi (đại từ nghi vấn) / ai, gì, nào, đâu, sao, mấy, bao nhiêu, bao giờ | Câu hỏi mức 1 dùng tên “đại từ nghi vấn” và hỏi cả “sao”, “bao giờ”, bài giảng chưa nhắc tới. | V |
| w3 | … xưng một khác: | … xưng một khác. Ngoài đại từ như tớ, mình, cậu, ta còn mượn danh từ như con, em, bố, cô để xưng hô: | Bảng xếp con, em, bố, mẹ, thầy, cô dưới tên “đại từ xưng hô”. Đó là danh từ mượn để xưng hô; câu hỏi “chạm vào đại từ” (Bố dậy sớm, mẹ cũng thế.) không tính bố, mẹ là đại từ nên bé dễ chọn sai. | V |
| w3 | Chọn đại từ … | Chọn từ … | Từ được chọn trong ví dụ là “em”, một danh từ dùng để xưng hô, không phải đại từ. | n |
| w4 | … đá / Minh / em trai | … đá / em trai Minh / môn bóng đá | Đáp án đúng dài hơn hẳn hai câu kia nên bị lộ; phương án mới dài gần bằng và vẫn sai rõ. | V |
| w10 | … chữ cái đầu. Giống … | … chữ cái đầu, không kể dấu thanh. Giống … | Câu hỏi có “ánh sáng”, “cốc nước”, “cơn gió”: phải bỏ dấu thanh rồi mới so chữ. Bài giảng thiếu ý này, bé lại vừa được dặn a, ă, â khác nhau nên dễ rối với á. | V |
| w10 | Đầu trang: nơi viết, ngày … | Đầu trang: quốc hiệu, tiêu ngữ, nơi và ngày … | Phần đầu báo cáo thiếu quốc hiệu, tiêu ngữ, trong khi câu xếp dàn ý của tuần 10 bắt đầu bằng đúng mục đó. | V |
| w12 | phần giải thích thêm / Lan – lớp trưởng lớp em – hát rất hay. / các tên đi cùng nhau / … | phần chú thích, giải thích thêm / Lan – lớp trưởng lớp em – hát rất hay. / các từ ngữ trong một liên danh (các tên đi cùng nhau) / … | Mọi câu hỏi tuần 12 dùng tên gọi “phần chú thích” và “liên danh”, bài giảng không nói tới nên bé không hiểu phương án. | V |
| w12 | … dấu phần giải thích thêm. | … dấu phần chú thích. | Dùng cùng tên gọi với bảng và câu hỏi. | n |
| w12 | … các tên đi cùng nhau / đánh dấu lời nói / đánh dấu phần giải thích / Hai tên đất ghép lại thành tên một chuyến bay. | … các tên trong liên danh / đánh dấu lời nói nhân vật / đánh dấu phần chú thích / … tên một chuyến bay, gọi là liên danh. | Dùng cùng tên gọi với câu hỏi của tuần; ba phương án dài gần bằng nhau. | n |
| w12 | … câu là giải thích. Giữa hai tên là nối tên. | … câu là chú thích. Giữa hai tên là nối liên danh. | Câu nhớ dùng cùng tên gọi với câu hỏi. | n |
| w13 | Phần nói … | Phần chú thích, nói … | Câu hỏi tuần 13 bảo “chạm vào phần chú thích”, bài giảng cần gọi đúng tên ấy. | n |
| w13 | phần giải thích … | phần chú thích … | Thống nhất tên gọi “phần chú thích”. | n |
| w16 | … đích / như / so sánh | … đích / vì / nguyên nhân / bằng / làm từ chất liệu gì / như / so sánh / vì … nên …, tuy … nhưng … / có kết từ đi thành cặp | Câu hỏi mức 1, 2 của tuần 16 có “bằng” (chất liệu), “vì” (nguyên nhân) và nối cặp kết từ, bảng chưa có dòng nào. | V |
| w17 | vì … nên … / ý trước là lí do của ý sau / nếu … thì … / có điều này mới có điều … … / hai ý trái ngược / không những … … | vì (do, nhờ) … nên … / ý trước là lí do của ý sau / nếu (hễ) … thì … / có điều … trái ngược / không những (không chỉ) … … | Câu hỏi tuần 17 dùng cả “do … nên”, “hễ … thì”, “mặc dù … nhưng”, “không chỉ … mà còn”, bài giảng chưa cho biết các từ này cùng cặp. | V |
| w17 | “Tuy” luôn đi với “nhưng”. | “Tuy” đi với “nhưng”, hai ý trái ngược nhau. | “Luôn” là nói quá: có khi viết “tuy … mà …” hoặc “tuy …, …”. Lời mới nêu đúng lí do chọn. | n |
| w20 | nối thẳng bằng … | nối trực tiếp bằng … | Câu hỏi gọi là “nối trực tiếp”, bài giảng gọi khác. | n |
| w20 | … hoặc nối thẳng bằng … | … hoặc nối trực tiếp bằng … | Thống nhất tên gọi “nối trực tiếp” với câu hỏi. | n |
| w20 | Ông làm lồng đèn từ nan tre. | Ông vót nan tre làm lồng đèn. | Bước 1 ghi “vót nan” nhưng đoạn văn không có việc vót nan. Đọc hiểu phải dựa đúng vào bài. | V |
| w21 | … chạy ra. | … chạy ra. / chưa … đã … / Gà chưa gáy, mẹ đã dậy. / sao … vậy … / Cô dạy sao, em làm vậy. | Câu thử hỏi cặp “chưa … đã …” mà bảng không dạy; câu hỏi mức 2 còn có “sao … vậy …”. | V |
| w21 | từng lớp vỏ gỗ cuộn … | từng dải vỏ bào cuộn … | Bào gỗ ra vỏ bào (phoi bào), không phải vỏ gỗ. | n |
| w25 | … (nó, họ, chúng, nơi ấy) hoặc bằng một cách gọi cùng chỉ người, vật đó. | … (nó, họ, chúng) hoặc bằng một cách gọi khác cùng chỉ người, vật, nơi đó (bạn ấy, nơi ấy). | “Nơi ấy” là một cụm từ, không phải đại từ. | V |
| w28 | … xíu mà câu nào cũng cần. | … xíu mà ta dùng hằng ngày. | Không phải câu nào cũng có đại từ, kết từ (ví dụ “Đàn cò bay.”). | n |
| w29 | nhiều từ, cùng một nghĩa | nhiều từ, nghĩa giống hoặc gần giống nhau | Từ đồng nghĩa gồm cả từ gần giống nghĩa; lời cũ thiếu, không khớp lời giải câu hỏi của tuần. | n |
| w29 | … giống nhau: đều mỏng, dẹt. | … giống nhau: lá thư mỏng như lá cây, lá phổi có hình giống chiếc lá. | Lá phổi không mỏng, không dẹt; gọi là “lá” vì có hình giống chiếc lá. | V |
| w29 | … bánh chưng, bánh … | … bánh chưng, giã bánh … | Bánh giầy phải giã, không gói. | n |
| w29 | … một việc: gói bánh, … | … một việc: làm bánh, … | Khớp với đoạn văn vừa sửa (gói bánh chưng, giã bánh giầy). | n |
| w32 | Đọc phỏng theo tiếng nước ngoài / Đọc như … | Phiên âm: đọc phỏng theo tiếng nước ngoài / Âm Hán Việt: đọc như … | Câu hỏi hỏi “phiên âm” hay “đọc theo âm Hán Việt”, bài giảng chưa nhắc hai tên gọi này. | V |
| w32 | … các tiếng có … | … các tiếng trong một bộ phận có … | Lời cũ dễ làm bé đặt gạch nối cả giữa hai bộ phận (Lu-i-Pa-xtơ). | V |
| w33 | … dấu / giải thích thêm / giữa hai tên / nối các tên | … dấu / đánh dấu phần chú thích, giải thích / giữa hai tên / nối các tên trong một liên danh | Câu hỏi tuần 33 dùng “phần chú thích” và “liên danh”. | V |
| w33 | … là ai: giải thích thêm. | … là ai: đó là phần chú thích. | Thống nhất tên gọi với bảng và câu hỏi. | n |

### giang-l6.js (27 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t1 | … vào một chỗ và đặt tên là A, em có một tập hợp. Mỗi món bên trong là một phần tử. | … vào một chỗ, em có một tập hợp. Mỗi món bên trong là một phần tử. Vòng dưới đây là tập hợp A gồm các số chẵn nhỏ hơn 10. | Lời gọi hộp bút là A nhưng hình và dòng ngoặc nhọn ngay dưới lại là A = {0; 2; 4; 6; 8: hình lệch lời, em tưởng cùng một A. | V |
| t1 | … quên số 0 là số tự nhiên. | … quên số 0: ℕ có số 0, còn ℕ* thì không. | Câu Mức 1, Mức 2 hỏi ℕ* (0 ∈ ℕ*, x ∈ ℕ*) mà bài giảng chưa nhắc kí hiệu này. | V |
| t5 | Số chia … | Số bị chia = số chia … | Câu cụt, thiếu vế “số bị chia =”, em không biết tính ra cái gì. | n |
| t8 | Còn 12, 24, 36… là bội của 12. | Còn 0, 12, 24, 36… là bội của 12 (lấy 12 nhân với 0, 1, 2, 3…). | Dãy bội thiếu số 0. Câu Mức 1 hỏi tập hợp bội đều tính cả 0, làm theo bài giảng là sai. Cũng chưa nói cách tìm bội. | V |
| t9 | … được 477. | … được 477. (Nếu các chữ số kia cộng lại đã chia hết cho 9 thì điền được cả 0 và 9.) | Câu Mức 1 có dạng 27* với hai đáp án 0 và 9. Cách “cộng tới số gần nhất” của bài chỉ ra một đáp án. | V |
| t10 | … 3 · 7. Số 1 chỉ có một ước nên không tính. | … 3 · 7 nên là hợp số. Số 1 chỉ có một ước nên không là số nguyên tố, cũng không là hợp số. | “Không tính” là nói mơ hồ. Câu Mức 1 bắt xếp số vào ba nhóm: số nguyên tố, hợp số, không phải cả hai. | V |
| t10 | … chính nó. | … chính nó. Hợp số lớn hơn 1 và có nhiều hơn hai ước. | Bài dùng từ “hợp số” dưới hình mà không giải thích ở đâu, trong khi nhiều câu hỏi thẳng về hợp số. | V |
| t11 | … Được 2/3. | … Được 2/3. / 2 và 3 có ƯCLN bằng 1, gọi là hai số nguyên tố cùng nhau. Khi đó phân số đã tối giản. | Câu Mức 1 và Mức 2 hỏi “hai số nguyên tố cùng nhau”, “phân số tối giản” mà bài giảng chưa nói hai từ này. Thêm một bước, không thêm dòng. | V |
| t12 | … 6 và 8, không có số nào nhỏ hơn. | … 6 và 8. Ngoài số 0 ra, không có số nào nhỏ hơn mà được như vậy. | Sai: số 0 nhỏ hơn 24 và cũng chia hết cho cả 6 và 8. BCNN là số nhỏ nhất KHÁC 0. | N |
| t12 | … nhỏ nhất. | … nhỏ nhất. Hoặc viết các bội chung mà quên số 0. | Câu Mức 1 “viết tất cả các bội chung…” luôn có 0 trong đáp án, bài giảng chưa nhắc. | V |
| t16 | Đếm số … | Có thừa số 0 thì tích bằng 0. Nếu không, đếm số … | Quy tắc sai khi có thừa số 0. Câu Mức 1 có đúng dạng này: (−7) · 0 · (−9), đếm theo mẹo sẽ ra số dương. | V |
| t17 | … ước âm. | … ước âm. Bội cũng vậy, có số âm và cả số 0: bội của 7 là 0; ±7; ±14; … Đó cũng là các bội của −7. | Tên bài là “Ước và bội” và nhiều câu hỏi bội của số âm, nhưng bài giảng không có chữ nào về bội. | V |
| t18 | … giác đều. | … giác đều. Ba đoạn thẳng cắt nhau ở giữa là ba đường chéo chính, chúng dài bằng nhau. | Khoảng một phần ba câu Mức 1 hỏi “đường chéo chính” của lục giác đều mà bài giảng chưa nhắc. Hình của ví dụ này đã vẽ sẵn ba đoạn đó. | V |
| t19 | … cặp cạnh song song. | … cặp cạnh đối song song và bằng nhau. | Câu Mức 1 tính cạnh CD, chu vi bình hành dựa vào “hai cạnh đối bằng nhau”, bài giảng chưa nói tính chất này. | V |
| t20 | … bao quanh rộng 6 · 4 = 24, hình … | … bao quanh có diện tích 6 · 4 = 24 cm², hình … | “Rộng” dễ đọc nhầm thành chiều rộng của hình chữ nhật, thiếu đơn vị. | n |
| t23 | … một số thì … | … một số khác 0 thì … | Thiếu điều kiện khác 0: nhân cả hai với 0 ra 0/0, không phải phân số. | V |
| t24 | 17/5 | Được 17/5. Đổi ngược lại: 17 : 5 được 3, dư 2, nên 17/5 là 3⅖. | Câu Mức 1, Mức 2 có dạng đổi phân số ra hỗn số, bài giảng chỉ dạy chiều hỗn số ra phân số. | V |
| t26 | … thành 10/9. | … thành 10/9. Hai số này gọi là nghịch đảo của nhau, vì nhân lại thì bằng 1. | Nhiều câu Mức 1 hỏi “số nghịch đảo”, bài giảng chỉ nói “lật” nên em không biết từ này. | V |
| t29 | … đúng thì đồng thẳng với đồng, tức … | … đúng thì nghìn phải thẳng với nghìn, tức … | Ví dụ tính theo nghìn đồng, chữ trước dấu phẩy là nghìn, nói “đồng thẳng với đồng” không khớp. | n |
| t30 | … là đã quá nửa đường, đi … | … là đã được nửa đường hoặc hơn, đi … | Chữ số 5 mà phía sau không còn gì (như 4,85) là đúng nửa đường, chưa quá. | n |
| t30 | … 72 000. | … 72 000. Gặp số âm thì làm tròn như số dương rồi đặt lại dấu trừ: −2,38 thành −2,4. | Nhiều câu Mức 1, Mức 2 làm tròn số âm, bài giảng chưa dạy cách làm. | V |
| t31 | … là 35%. | … là 35%. Cách tính: 14/40 · 100% = 35%. | Dạng đầu tiên của Mức 1 là tìm tỉ số phần trăm của hai số (như 9 và 40), bài giảng chưa có cách tính chung. | V |
| t33 | Tia BA và tia BC: chung … | B nằm giữa A và C. Tia BA và tia BC chung … | Tên bài có “Điểm nằm giữa hai điểm” và nhiều câu hỏi về ý này nhưng cả bài giảng không nhắc. | V |
| t37 | … rộng hơn là … | … rộng hơn mà chưa thẳng băng là … | Góc bẹt cũng rộng hơn góc vuông nhưng không phải góc tù. Câu Mức 1 hỏi đúng chỗ này và đáp án là Sai. | V |
| t40 | … được mỗi ngày | … được mỗi tháng | Tên biểu đồ ghi “mỗi ngày” nhưng các cột là T4 đến T7 và lời giải đọc là số que của cả tháng (tháng 6 hơn tháng 5 là 15 que). Đọc tên biểu đồ là hiểu sai số liệu. | N |
| t42 | Câu nói / Là chuyện / Ra số nhỏ hơn 7 / chắc chắn / Ra 6 chấm / có thể / Ra 8 chấm / không thể | Sự kiện / Có xảy ra không? / Số chấm nhỏ hơn 7 / chắc chắn xảy ra / Ra mặt 6 … ra / Ra mặt 8 chấm / không thể xảy ra | Tên bài và mọi câu hỏi dùng từ “sự kiện… chắc chắn/có thể/không thể xảy ra”, bài giảng lại gọi là “câu nói”, “là chuyện”. | V |
| t42 | Gieo xúc xắc được số chẵn là chuyện thế nào? / có thể / chắc chắn / không thể | Gieo xúc xắc. Sự kiện “số chấm là số chẵn” thuộc loại nào? / có thể xảy ra / chắc chắn xảy ra / không thể xảy ra | Đổi từ gọi cho khớp với bảng ở trên và với câu hỏi luyện tập. | V |

### giang-l7.js (20 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| t3 | … số mũ. | … số mũ. Tính 3⁵ : 3², 7⁰ và (2 · 5)³ / Năm thừa số 3 chia cho hai thừa số 3 thì … thừa, của một thương cũng làm như vậy. | Mức 1 hỏi chia hai lũy thừa, số mũ 0, lũy thừa của tích và của thương nhưng bài chưa dạy (phép chia chỉ có ở phần mẹo bị khoá tới Mức 2). Thêm một ví dụ, cùng dòng. | V |
| t5 | Mẫu tối giản chỉ có thừa số 2 và 5 thì chia hết, có … | Phân số tối giản mà mẫu chỉ có thừa số 2 và 5 thì chia hết, mẫu có … | “Mẫu tối giản” nói sai: phân số mới tối giản, không phải mẫu. | n |
| t6 | vuong(56,2 m² … | vuong(40,2 m² … | Ô 3 m vẽ cạnh 84 mà ô √2 m vẽ cạnh 56, tức gần 2 m. Đúng tỉ lệ là 84 · 1,414 : 3 ≈ 40. | n |
| t6 | √a gọi … | √a (với a không âm) gọi … | Thiếu điều kiện a không âm; Mức 1 có hỏi “Số âm không có căn bậc hai số học” đúng hay sai. | V |
| t9 | … như chữ Z, nằm … | … như chữ Z (hoặc Z lật ngược), nằm … | Hình vẽ ra chữ Z lật ngược (đường xiên đi xuống bên phải), lời chỉ nói chữ Z nên hình lệch lời. | n |
| t10 | … vị bằng nhau.), | … vị bằng nhau. Từ tiên đề còn suy ra: hai đường thẳng phân biệt cùng song song với một đường thẳng thứ ba thì song song với nhau.), | Mức 1 có hai dạng câu hỏi về tính chất cùng song song với đường thẳng thứ ba nhưng bài không nhắc tới. | V |
| t11 | … đối đỉnh O₁ và O₃ bằng nhau / Viết GT: O₁ và O₃ đối đỉnh. KL: O₁ = O₃. / O₁ kề … / Hai góc cùng bằng một số nên O₁ = O₃. | … đối đỉnh Ô₁ và Ô₃ bằng nhau / Viết GT: Ô₁ và Ô₃ đối đỉnh. KL: Ô₁ = Ô₃. / Ô₁ kề … / Hai góc cùng bằng một số nên Ô₁ = Ô₃. | Kí hiệu góc phải có dấu mũ; câu hỏi của bài 8 và bài 11 đều viết Ô₁, Ô₃. | n |
| t15 | … vuông / c.g.c / 1 cạnh góc vuông, góc nhọn kề / g.c.g | … vuông / hai cạnh góc vuông (c.g.c) / 1 cạnh góc vuông, góc nhọn kề / cạnh góc vuông – góc nhọn kề (g.c.g) | Câu hỏi gọi tên trường hợp là “Hai cạnh góc vuông”, “Cạnh góc vuông – góc nhọn kề”, bảng chỉ ghi c.g.c, g.c.g nên không khớp tên phương án. | V |
| t16 | … bằng nhau. | … bằng nhau. Ngược lại, tam giác có hai góc bằng nhau là tam giác cân. Ba cạnh bằng nhau thì gọi là tam giác đều, mỗi góc 60°. | Mức 1 hỏi tam giác có hai góc bằng nhau, Mức 1 và Mức 2 hỏi tam giác đều, bài chưa dạy cả hai ý. | V |
| t20 | … = 12. | … = 12. Ngược lại, có 2 · 6 = 3 · 4 thì lập được tỉ lệ thức: hai số trong cùng một tích phải nằm chéo nhau. | Mức 1, Mức 2 có dạng cho đẳng thức tích, lập tỉ lệ thức; bài mới dạy chiều thuận. | V |
| t22 | … = 8x. | … = 8x. Số 8 gọi là hệ số tỉ lệ. | Phần lớn câu hỏi của bài hỏi “hệ số tỉ lệ” mà bài giảng không hề có từ này. | V |
| t23 | … nghịch với x. | … nghịch với x và viết y = 12/x. Số 12 gọi là hệ số tỉ lệ. | Câu hỏi cho công thức y = a/x và hỏi hệ số tỉ lệ, bài giảng thiếu cả công thức lẫn tên gọi. | V |
| t23 | “Cái này tăng thì cái kia tăng hay giảm?” Cùng tăng thì chia (y : x), một tăng một giảm thì nhân (x · y). | “Cái này gấp đôi thì cái kia gấp đôi hay còn một nửa?” Cùng gấp đôi thì chia (y … cả hai thì không dùng được cách nào. | Mẹo sai khi áp rộng: cùng tăng chưa chắc tỉ lệ thuận (tuổi và chiều cao), trái với phần Dễ sai của bài 22; Mức 2 có nhóm “Không phải hai loại đó”. | V |
| t25 | Số … | Mỗi hạng tử như 3x², 2x hay 5 là một đơn thức. Số … | Mức 1 bắt phân loại đơn thức, bài 28 cũng dùng từ “đơn thức”, nhưng chưa bài nào giới thiệu từ này. | V |
| t26 | … = 1. Khớp nhau là yên tâm. | … = 1. Hai số khớp nhau thì khá yên tâm, không khớp thì chắc chắn sai ở đâu đó. | Khớp tại x = 1 chưa bảo đảm đúng (đổi chỗ hai hệ số vẫn khớp); chỉ khi không khớp mới kết luận được. | n |
| t28 | … nhỏ hơn số chia. | … nhỏ hơn bậc của đa thức chia. | Phải so bậc với bậc, không so bậc với “số chia”; câu hỏi của bài cũng nói “bậc của đa thức chia”. | n |
| t30 | Số kết … | Khi các kết quả có khả năng như nhau: lấy số kết … | Câu nhớ thiếu điều kiện “khả năng như nhau”, đọc riêng (trong bài ôn tÔ5, tÔ6) thì sai. | V |
| t31 | … càng dài. | … càng dài. Ngược lại, cạnh càng dài thì góc đối diện càng lớn. | Nhiều câu Mức 1 cho ba cạnh, hỏi so sánh góc; bài mới dạy chiều từ góc sang cạnh. | V |
| t35 | … / trực tâm), | … / trực tâm Trực tâm và điểm cách đều 3 đỉnh nằm bên trong tam giác nhọn, bên … đều 3 đỉnh là trung điểm cạnh huyền.), | Mức 1 có hai dạng nối vị trí trực tâm và giao điểm ba đường trung trực theo loại tam giác, bài chưa dạy. | V |
| t36 | … đỉnh, 12 cạnh. | … đỉnh, 12 cạnh và 4 đường chéo (đoạn nối hai đỉnh đối diện, xuyên qua lòng hộp). | Mức 1, Mức 2 hỏi số đường chéo của hình hộp, bài giảng bỏ sót. | V |

### giang-tv2.js (8 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| spell hoi/nga (lop2 w6 w26 w28 w34; lop3 w5 w15 w23 w26 w30 w33) | Từ có hai tiếng na ná nhau thì con nhìn dấu của tiếng kia. Tiếng kia không dấu … dấu huyền hoặc dấu nặng: chọn dấu ngã. | Mẹo này dành cho từ có hai tiếng giống nhau chữ đầu, như vui vẻ, sạch sẽ. Con … cỏ thì không dùng mẹo, con nhớ mặt chữ. | “Na ná nhau” mơ hồ. Câu hỏi cùng tuần có “vẽ tranh, lễ phép, ngõ xóm, bụi cỏ, suy nghĩ”: áp mẹo vào là ra vẻ, lể, ngỏ, cõ, nghỉ, đều sai. Cũng chưa báo ngoại lệ hay gặp: ngoan ngoãn, bền bỉ, khe khẽ. | N |
| skill Từ chỉ đặc điểm (lop2 w3 w6 w8 w11 w12 w14; lop3 w2 w5 w10 w12) | Con thử thêm chữ rất ở trước, nghe hợp thì đúng. | Con hỏi thế nào?, trả lời được thì đúng. Thêm chữ rất ở trước nghe hợp cũng là … điểm: trắng tinh, đỏ thắm, ngọt lịm. | Mẹo “thêm rất” loại mất chính đáp án câu thử (“rất trắng tinh” nghe không hợp). Kho câu hỏi cũng có đỏ thắm, xanh biếc, nhỏ xíu, tròn xoe, vàng óng, thơm ngát, ngọt lịm. | N |
| skill Bảng chữ cái (lop2 w1 w2 w3) | … x y | … x y Mỗi chữ cái có một tên. Chữ a, e, ê, i, o, ô, ơ, u, ư có tên giống như cách … / t: tê / v: vê / x: ích-xì / y: i dài0 | Câu hỏi Mức 1, 2, 3 của tuần 1, 2, 3 hỏi tên chữ cái (“Chữ cái ă có tên là gì?”, nối chữ với tên) mà bài giảng không dạy tên chữ nào. Tên lấy đúng theo bảng ALPHA trong lop2.html. | V |
| skill Bảng chữ cái (lop2 w1 w2 w3), câu thử | … nào đứng trước? | … nào đứng trước nhất? | Có ba tên: Dũng cũng đứng trước Mai, nên hỏi “đứng trước” thì chưa rõ. | n |
| spell ch/tr (lop2 w5 w12 w16 w19 w28 w32; lop3 w4 w8 w14 w19 w28 w31) | … chị, cháu. | … chị, cháu. Nhớ riêng: bức tranh, em trai viết tr. Từ khác thì con nhìn kĩ và nhớ mặt chữ. | Mẹo “đồ trong nhà, người trong nhà viết ch” gặp ngay ngoại lệ có trong kho câu hỏi: bức tranh, em trai. Cũng chưa nói từ ngoài hai nhóm này thì làm sao. | V |
| spell s/x (lop2 w6 w13 w20 w26 w30; lop3 w5 w12 w16 w20 w25 w30) | … cây sung. Còn lại con … | … cây sung. Nhớ riêng: xoài, xoan, xương rồng viết x. Từ khác thì con … | Mẹo “cây cối viết s” làm bé dễ viết sai “xoài”, loại quả quen và có trong câu hỏi. | V |
| spell ac/at (lop2 w16 w19; lop3 w19) | bác Hồ | Bác Hồ | Tên gọi Bác Hồ phải viết hoa chữ Bác. | n |
| skill Câu nêu đặc điểm (lop2 w3 w6 w8 w12 w14 w22 w24; lop3 w2 w5) | Con gì? Con thỏ. / Con thỏ trông thế nào? Lông trắng, tai dài. / Ghép lại: “Bộ … | Chọn một thứ để tả. Cái gì? Bộ lông của con thỏ. / Bộ lông ấy thế nào? trắng … viết hoa đầu câu, chấm cuối câu: “Bộ … | Các bước không ra câu cuối: bước 1 chọn “con thỏ”, bước 2 nói lông và tai, câu ghép lại tả “bộ lông”. | n |

### giang-tv3.js (6 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| skill Câu hỏi (lop3 w6 w15 w26) | … vì sao | … vì sao / có hay không, rồi hay chưa / không, chưa | Câu hỏi của tuần 6, 15 bắt chạm từ dùng để hỏi “chưa” (Mẹ đi chợ về chưa ạ?) và xếp câu “Bạn có thích chơi cờ không?”, bảng từ để hỏi chưa có. | V |
| skill Câu hỏi (lop3 w6 w15 w26), ví dụ | “Nam đi học bằng xe đạp.” / Phần đó nói về cách đi. Dùng từ hỏi “bằng gì”. / Bỏ phần đó đi, thay từ hỏi vào. / Nam đi học bằng gì? | “Nam đọc truyện tranh.” / Phần đó là một đồ vật. Dùng từ hỏi “gì”. / Bỏ phần đó … Cuối câu đặt dấu chấm hỏi: Nam đọc gì? | Câu hỏi Bằng gì? đến tuần 24 mới học, lại không có trong bảng từ để hỏi ngay phía trên. | V |
| skill So sánh (lop3 w13 w17 w21 w28) | … như, là. | … như, là. Có chữ là chưa chắc đã so sánh. “Mẹ là ngọn gió mát.” ví mẹ với ngọn … kĩ sư.” chỉ giới thiệu: không so sánh. | Mẹo coi “là” là từ so sánh nhưng câu hỏi tuần 13, 28 có phương án nhiễu “Bố em là kĩ sư xây dựng.”: bé làm theo mẹo sẽ chọn sai. | V |
| skill Dấu phẩy (lop3 w32) | (không có) | Phần chỉ thời gian hoặc nơi chốn đứng ở đầu câu, con cũng đặt dấu phẩy ngay sau … mưa to. / Ngoài vườn, hoa nở đầy cành. | Bài chỉ dùng lại phần lớp 2 (ngăn các thứ kể ra), trong khi một nửa số câu dấu phẩy riêng của lớp 3 (muc-tv3.js) là dạng “Mùa hè, hoa phượng nở…”, “Dưới gốc đa, các cụ già…”. | V |
| Vốn từ lễ hội (lop3 w31) | 👘 áo dài | 🎆 pháo hoa | Hình là áo ki-mô-nô của Nhật, không phải áo dài: hình lệch lời. | n |
| skill Câu khiến (lop3 w10 w14 w19 w29) | … / Con đã đội mũ rồi ạ. / Ôi, cái mũ xinh … | … / Con đội mũ khi ra nắng rồi ạ. / Ôi, cái mũ của con xinh … | Câu đúng dài gấp rưỡi hai câu kia nên dễ đoán; kéo dài hai câu sai cho cân. | n |

### giang-v6.js (22 chỗ)

| Mã bài | Trước | Sau | Vì sao | Mức |
|---|---|---|---|---|
| v2t | Có chữ “như” không? … | Có “như”, “là”, “bằng”… không? … | Bảng coi “như” là dấu hiệu duy nhất của so sánh, trong khi câu hỏi của bài có “Bé là bông hoa nhỏ của bà”, “Mẹ là ngọn gió” là so sánh. | V |
| v2t | Tìm chữ “như”: không … | Tìm từ so sánh “như”, “là”, “bằng”…: không … | Không có “như” chưa đủ để loại so sánh (kiểu “A là B”). Làm theo bước cũ em sẽ xếp nhầm “Mẹ là ngọn gió của con” thành ẩn dụ. | V |
| v2t | Có “như” là … | Thấy đủ hai vế, có “như”, “là”… là … | Câu nhớ cho khớp bảng và câu hỏi kiểu “A là B”. | V |
| v2w | Bài thơ rất hay. / Bài thơ có nhiều dòng. | Em rất thích bài thơ này, đọc mãi không chán. / Bài thơ “Mây và sóng” là của Ta-go. | Đáp án đúng dài gấp đôi và là câu duy nhất có dấu ngoặc kép nên lộ. Hai câu mới: một câu chỉ có cảm xúc, một câu chỉ có thông tin. | V |
| v3t | … chưa / chưa có, không có | … chưa / phủ định (việc không, chưa xảy ra) | “không đi”, “chưa làm” không có nghĩa là “không có”. Từ gọi đúng là phủ định, câu hỏi M1 của bài cũng dùng từ này. | V |
| v3w | Bà rất hiền. / Bà là người tốt. | Bà rất hiền và thương em. / Bà là người rất tốt bụng. | Đáp án đúng dài hơn hẳn hai phương án kia nên dễ đoán. | n |
| v4d | tìm vần ở cuối dòng tám. Vần nằm ở tiếng thứ sáu. | lấy tiếng cuối dòng tám để vần với dòng sáu ngay trên. Tiếng ấy vần với dòng sáu tiếp theo. | Câu cũ trái với bảng luật ở trên và câu hỏi M2 (“Xương” vần với “sương”): tiếng cuối dòng tám cũng gieo vần, với dòng sáu tiếp theo. | N |
| v4w | … tiếng nào vần nhau? | … tiếng nào nối vần dòng trên với dòng dưới? | “cày” và “cấy” có vần ay, ây gần nhau nên em có thể cãi là cũng vần. Hỏi rõ vần giữa hai dòng thì chỉ còn sâu, trâu. | V |
| v4w | … tiếng vần ở cuối dòng tám, hoặc | … tiếng vần với dòng sáu ở cuối dòng tám thay vì ở tiếng thứ sáu, hoặc | Câu cũ dễ hiểu là cuối dòng tám không có vần, trái với bài thơ mẫu (hè vần với che) và câu hỏi M2 (trời vần với cười). | V |
| v5d | “Mặt trời tròn trĩnh như lòng đỏ quả trứng” hay … | Nguyễn Tuân tả mặt trời tròn trĩnh như lòng đỏ quả trứng. Tả thế hay … | Đặt trong ngoặc kép như trích nguyên văn nhưng khác câu trích trong câu hỏi M2 của trang (“Tròn trĩnh phúc hậu như lòng đỏ một quả trứng…”). Bỏ ngoặc kép thành lời kể lại. | V |
| v5d | có phép lạ / có vần | có nhiều phép lạ / có vần, có nhịp | Đáp án đúng dài hơn hẳn nên lộ. | n |
| v5d | Kí là chuyện có thật, người viết xưng “tôi” và kể theo đường đi. | Kí ghi chuyện có thật. Du kí kể theo đường đi, người viết thường xưng “tôi”. | “Kể theo đường đi” là của du kí. Cây tre Việt Nam cũng là kí mà không kể theo đường đi, không xưng “tôi”. | V |
| v5t | Trời sinh ra… Trời sinh ra… | Em nhớ con đường, nhớ hàng cây, nhớ tiếng trống trường | Trong Chuyện cổ tích về loài người, “Trời sinh ra” chỉ có một lần, không lặp thành điệp ngữ. Thay bằng câu em gặp ngay trong câu hỏi của bài. | V |
| v6t | … ; ngăn hai vế giống kiểu nhau khi bên trong đã … | … ; ngăn các vế giống kiểu nhau, nhất là khi trong vế đã … | Câu hỏi M3 có “Anh trai em thích bóng đá; chị gái em thích cầu lông; còn em thích bơi lội”: ba vế, trong vế không có dấu phẩy. Câu nhớ cũ làm em tưởng câu ấy sai. | V |
| v7d | vì chim mệt / vì trời mưa | vì chim cố ý bay lạc đường / vì trời tối, không thấy đường | Đáp án đúng dài hơn hẳn. “Vì chim mệt” còn có phần đúng, vì chim chở quá nặng. | V |
| v7t | … học được / học ở trường | … học được trên mạng / học ở trường dạy nghề | Đáp án đúng dài hơn hẳn nên lộ. | n |
| v7w | Tôi vung rìu chém chằn tinh. / Chàng vung rìu chém chằn tinh. / Thạch Sanh vung rìu. | Tôi vung búa đánh chằn tinh. / Chàng vung búa đánh chằn tinh. / Thạch Sanh vung búa đánh chằn tinh. | Trong truyện Thạch Sanh dùng lưỡi búa cha để lại, câu hỏi của trang (v7d, v7w) cũng viết búa. Phương án ba viết cho đủ như hai câu kia. | V |
| v8t | “Trời mưa to. Vì vậy, chúng em ở nhà.” Chữ “vì vậy” nối … | “Em làm xong bài tập. Sau đó, em giúp mẹ nấu cơm.” Chữ “sau đó” chỉ thời gian, lại nối … | “Vì vậy” thường được xếp là từ ngữ nối, không trả lời được câu hỏi nào trong bảng trạng ngữ. “Sau đó” rõ là trạng ngữ chỉ thời gian và có trong câu hỏi của bài. | V |
| v8t | Bỏ đi mà câu … | Trả lời Khi nào? Ở đâu? Vì sao?… mà bỏ đi câu … | Mẹo cũ sai khi áp rộng: bỏ “đỏ thắm” trong “Những bông hoa đỏ thắm đã nở” câu vẫn đủ ý nhưng đó không phải trạng ngữ. | N |
| v9w | Đầu / thời … | Đầu / tên biên bản, thời … | Thiếu tên biên bản, trong khi câu hỏi sắp xếp của bài bắt đầu bằng “Tên biên bản”. | V |
| v9w | … xúc của em / bài thơ | … xúc của người ghi / lời khen các bạn dự họp | “Bài thơ” quá vô lí và ngắn nên đáp án lộ. | V |
| v10d | truyện / người kể giấu mặt, | truyện / chuyện về con người, do nhà văn viết, | “Người kể giấu mặt” là ngôi kể, không phải dấu hiệu thể loại: Thánh Gióng, Thạch Sanh cũng giấu mặt, còn truyện Bức tranh của em gái tôi lại xưng “tôi”. Câu hỏi của bài hỏi đúng chỗ này. | V |

## Bảng 2: chỗ cần so SGK hoặc bố mẹ quyết (28 dòng, chưa sửa)

Bốn dòng đầu nên quyết trước.

| Số | Lớp | Mã bài | Chỗ chưa chắc | Cần làm |
|---|---|---|---|---|
| 1 | lớp 7 | t30 | Bài giảng và câu hỏi tính xác suất bằng tỉ số (2/6 = 1/3). Có thể là nội dung lớp 8. | So Toán 7 tập hai, Bài 30. Nếu sách chỉ tới 1/k thì đổi cả ví dụ và câu Mức 2, 3. |
| 2 | lớp 3 | t1 | Bài 1 dạy và hỏi cả làm tròn số, trong khi Bài 48 mới là bài làm tròn. | So Toán 3 tập một, Bài 1. Nếu sách chưa có thì bỏ ở Bài 1, cả câu hỏi. |
| 3 | lớp 6 | v4d | Bài giảng viết "Trấn Vũ", mọi câu hỏi viết "Trấn Võ". | So Ngữ văn 6 tập một, Chùm ca dao về quê hương, đất nước, rồi dùng một cách. |
| 4 | lớp 6 | v9d | "nước mắt và máu" để trong ngoặc kép như trích thơ Trái Đất; chưa chắc bài thơ có nguyên cụm này. | So Ngữ văn 6 tập hai. Nếu không có thì bỏ ngoặc kép, cả ở câu hỏi Mức 1. |
| 5 | lớp 6 | v5d | Câu tả mặt trời như lòng đỏ quả trứng đang là lời kể lại. | So bài Cô Tô nếu muốn trích nguyên văn. |
| 6 | lớp 6 | v8t | Câu hỏi Mức 1 coi "Vì vậy", "Bên cạnh đó", "Vì thế" là trạng ngữ. | So mục Tri thức ngữ văn Bài 8. Thuộc câu hỏi, chưa sửa. |
| 7 | lớp 2 | w1, w2, w3 | Tên chữ s đang ghi "ét-xì". Có sách ghi "ét-sì". | So bảng chữ cái Tiếng Việt 2 tập một; nếu đổi thì đổi cả câu hỏi. |
| 8 | lớp 2 | w22 | "hoa quỳnh" xếp vào vần uynh, nhưng chữ này là qu + ynh. | So SGK; nếu bỏ thì thay "huynh đệ". |
| 9 | lớp 2 | w29, w33 | Bài luyện dấu câu có hỏi dấu chấm than nhưng bài giảng tuần đó chỉ dạy dấu chấm, dấu phẩy. | Bố mẹ quyết: bỏ câu đó ở hai tuần, hay cho bài giảng hiện thêm dấu chấm than (phải sửa mã). |
| 10 | lớp 2 | t27 | Bài giảng chỉ có đo, vẽ; câu Mức 2, 3 có gấp, cắt, ghép hình. | So SGK rồi quyết có đổi một ví dụ sang gấp, cắt. |
| 11 | lớp 2 | t46 | Cái trống được coi là khối trụ; trống trường phình ở giữa. | So hình trong SGK; sửa thì sửa cả câu hỏi. |
| 12 | lớp 2 | t30 | Tờ lịch có thứ Ba ngày 2, 9, 16; ví dụ dưới lại hỏi thứ Ba ngày 10 (tháng khác). | Không sai. Nếu muốn khớp thì đổi thành ngày 9, 9 + 7 = 16. |
| 13 | lớp 3 | t66 | Lời nói "mỗi vạch nhỏ là 1 phút" nhưng hình đồng hồ không có vạch phút. | Quyết có vẽ thêm vạch trong hàm gio của giang.js không (dùng chung các lớp). |
| 14 | lớp 3 | t26, t37, t57, t71 | Hình chia dọc không ghi dòng tích. | So cách trình bày của Toán 3. |
| 15 | lớp 3 | t20 | Bài giảng viết "com-pa", câu hỏi viết "compa". | Chọn một cách theo SGK. |
| 16 | lớp 3 | t7, t30, t31, t32, t34 | Bài giảng viết 1000, lời giải và các bài sau viết 1 000. | Chọn một cách viết. |
| 17 | lớp 3 | w32 | Dạy dấu phẩy sau phần chỉ thời gian, nơi chốn ở đầu câu vì câu hỏi có hỏi. | So Tiếng Việt 3 tập hai; nếu vượt lớp thì bỏ cả câu hỏi. |
| 18 | lớp 5 | t42, t43 | Thứ tự bấm phím % khác nhau tuỳ máy tính. | So loại máy trong Toán 5, Bài 42. |
| 19 | lớp 5 | w13, w15 | Phần tập viết tuần 13 (đọc lại và sửa bài), tuần 15 (cảm xúc về một câu chuyện) chưa chắc đúng tuần. | So Tiếng Việt 5 tập một. |
| 20 | lớp 5 | w31 | Câu Mức 1 có tên nước ngoài, đến tuần 32 mới giảng. | Dời hai câu sang tuần 32 hoặc để yên. Thuộc câu hỏi. |
| 21 | lớp 6 | t6, t7, t14 | Bài giảng viết "lũy thừa", "xóa"; tên bài và câu hỏi viết "luỹ thừa", "xoá". | Chọn một kiểu đặt dấu. |
| 22 | lớp 6 | t11, t12 | Bài giảng dạy ƯCLN, BCNN bằng cách "tách gạch"; lời giải câu hỏi nói số mũ nhỏ nhất, lớn nhất. | So Toán 6 tập một rồi quyết có thêm câu quy tắc không. |
| 23 | lớp 7 | t10 | Dùng "hai góc trong cùng phía bù nhau" như tính chất đã học. | So Toán 7 tập một, Bài 10. |
| 24 | lớp 1 | t23 | Câu Mức 1 hỏi "số liền sau", "số liền trước"; có thể là từ của lớp 2. | So Toán 1 tập hai; nếu chưa có thì đổi câu hỏi thành "số ngay sau". |
| 25 | lớp 1 | t26 | Câu Mức 1 đo đoạn thẳng AB từ vạch 3 đến 12; bài giảng chỉ đo từ vạch 0. | Quyết có bỏ câu này ở Mức 1 không. Thuộc câu hỏi. |
| 26 | lớp 1 | w1, w3, w5, w10, w11, w12 | Tên bài đọc và vài từ mẫu có chữ, vần chưa học (Bà và bé, Thỏ và rùa, mật ong, cặp sách). | Để yên nếu người lớn đọc giúp; muốn bé tự đọc thì đổi trong lop1.html. |
| 27 | lớp 1 | w16, on2 | Đánh vần uân là u, ân; uyên là u, yên. Có nơi dạy khác. | Hỏi cô giáo hoặc sách giáo viên. |
| 28 | lớp 1 | w19 đến w34 | Mỗi tuần hiện 3 vần. | So Tiếng Việt 1 tập hai xem đủ vần của tuần chưa. |

## Kết quả kiemtra

`python3 -I tools/hoctap.py kiemtra`: "✅ Mọi kiểm tra đều đạt" trước khi sửa, trước từng commit và sau cùng. Không chạy nangban, không đụng `docs/NHAT-KY.md`, `sw.js`, số phiên bản.
