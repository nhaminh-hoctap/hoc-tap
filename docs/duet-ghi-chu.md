# Duet ghi chú: soát Lịch sử (30/12/2026)

Nhánh `duet/soat-lich-su`, tách từ `ebc557e`. Chỉ sửa ba tệp `lichsu-data.js`, `lichsu-dk.js`, `lichsu-nl.js`. Giữ nguyên số dòng, mã bài, thứ tự câu, độ khó, vị trí đáp án đúng.

## Đã đọc

Đọc hết 1.276 câu: 551 câu theo bài, 631 câu Đại khảo, 94 câu người lớn. Đọc cả lời giảng, mốc năm, ghi nhớ, tóm tắt và 11 bài lời kể người lớn.

## Số chỗ đã sửa: 230

| Tệp | Nặng | Vừa | Nhẹ | Cộng |
|---|---|---|---|---|
| `lichsu-data.js` (Bài giảng, câu hỏi theo bài, mốc, ghi nhớ) | 13 | 13 | 40 | 66 |
| `lichsu-dk.js` (Đại khảo) | 11 | 20 | 131 | 162 |
| `lichsu-nl.js` (Bản người lớn) | 1 | 0 | 1 | 2 |
| **Cộng** | 25 | 33 | 172 | 230 |

Nặng: sai sự kiện, hai chỗ nói ngược nhau, hai đáp án đúng. Vừa: câu mập mờ, giải thích chưa đúng hẳn. Nhẹ: chữ viết, phương án sai quá lộ.

## Hai chỗ đã biết trước

- Kim Đồng: `p13b1:2`, `dk:c4:15`, `dk:c4:60`, `dk:c4:148` nay đều ghi là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc.
- Đội Hoàng Sa, đội Bắc Hải: `dk:c3:70`, `p09b2:doan1`, ghi nhớ `p09b2` nay đều nói là hai đội.

## Bên nhận cần biết

- Chữ viết đã thống nhất trong ba tệp: hoá, thuỷ, hoà; kí, kì, kỉ (Tết Kỉ Dậu); Mị Châu; Cần vương, Đông du, Duy tân; Chăm-pa, Khơ-me; B52. Tên địa phương Kỳ Anh, Hoa Kỳ giữ nguyên.
- Chưa rõ ba tệp này có nguồn ghép riêng hay không. Nếu có thì phải chép ngược bản sửa về nguồn.
- `tools/hoctap.py kiemtra` đạt trước mỗi commit. Chưa mở thử trên trình duyệt hay iPad.
- Chưa mở được sách giáo khoa. Chỗ nào ở Bảng 1 nhắc tới SGK là dựa vào bài tóm tắt, lời giải trên mạng hoặc cách viết quen dùng, nên những chỗ liên quan có ghi lại ở Bảng 3 để đối chiếu. Vài chỗ sửa dựa vào hiểu biết chung, chưa tra lại được nguồn (vd `p02b4:doan8` về thuỷ triều).

Cách đọc mã: `p05b1:3` là câu thứ 3 của bài p05b1, `p05b1:doan0` là đoạn giảng đầu tiên, `dk:c2:16` là câu 16 của Đại khảo chặng 2, `dk:f` là Đại khảo toàn khoá, `p05b1:n0` và `nl:` là bản người lớn. Số đều đếm từ 0.

## Bảng 2: chỗ chưa chắc, để bố mẹ quyết (chưa sửa)

| Số | Mã câu | Chỗ | Đề nghị | Vì sao |
|---|---|---|---|---|
| 1 | p01b2:doan2 | Họ ăn cơm, rau, cá, thịt, uống nước chè xanh. | Bỏ “uống nước chè xanh”. | Chưa thấy sử liệu hay hiện vật Đông Sơn nói cư dân Văn Lang uống chè xanh; bản người lớn cùng đoạn cũng không nhắc. |
| 2 | p02b3:doan8, p02b3:13, p02b3:14, dk:c1:141 | Gọi Mai Hắc Đế vì da đen; dân phu gánh vải cống nạp theo ông nổi dậy. | Giữ, có thể thêm “tương truyền”. | Đây là chuyện truyền lại. Việt điện u linh giải thích chữ Hắc theo mệnh thuỷ; nhiều nhà nghiên cứu nghi ngờ việc gánh vải cống. |
| 3 | p03b2:doan3, p03b2:doan5, dk:c1:91 | Hầu Nhân Bảo bị giết ở Chi Lăng. | Giữ hoặc chỉ ghi “bị giết”, không nêu nơi. | Sử cũ ghi khác nhau; nghiên cứu gần đây cho là ở vùng sông Bạch Đằng, Bình Lỗ. Tài liệu theo SGK lớp 7 tra được chỉ ghi “bị giết”, “tử trận”. |
| 4 | dk:c1:5, 54, 57, 58, 107, 108, 109, 110, 119, 125 đến 129 | Đại khảo hỏi Thánh Gióng, Mai An Tiêm, Mị Nương, sự tích trầu cau, Chăm-pa, Phù Nam, Óc Eo, quận Giao Chỉ. | Cân nhắc thêm một hai đoạn ngắn vào bài p01b2 và p02b1. | Bài giảng p01, p02 không dạy các nội dung này nên trẻ chỉ có thể đoán. |
| 5 | p07b1:n2, p07b1:doan7 | Lời “Ta cất quân đánh giặc… không chịu làm tôi tớ cho bọn giặc tàn ngược” được coi là lời ở Hội thề Lũng Nhai | p07b1:n2 đổi thành “Lời Lê Lợi nói về việc cất quân đánh giặc cho thấy ông khởi nghĩa vì điều gì?”; ở p07b1:doan7 chèn “thường” (“Lê Lợi thường nói: …”) | Theo hiểu biết chung, Toàn thư chép lời này ở phần khởi nghĩa 1418 (“vua từng bảo mọi người”), không phải lời thề Lũng Nhai; đã tra mạng nhưng chưa tìm được nguyên văn. |
| 6 | dk:c2:15, dk:c2:17, dk:c2:57 | Trần Bình Trọng (3 câu lớp 1–2) không có trong bài giảng | Thêm một câu vào p05b2:doan2 hoặc doan3: “Tướng **Trần Bình Trọng** bị giặc bắt năm 1285, không chịu hàng, nói: “Ta thà làm ma nước Nam chứ không thèm làm vương đất Bắc”.” | Trẻ chỉ học trong bài giảng rồi làm Đại khảo. |
| 7 | dk:c2:125, dk:c2:139, dk:c2:141, dk:c2:146 | An Nam tứ đại khí, Lê Thận kéo lưới được lưỡi gươm, danh nhân văn hoá thế giới, múa rối nước thời Lý đều không có trong bài giảng | Thêm vào bài giảng tương ứng, hoặc chấp nhận là câu mở rộng | Rà ba tệp, không thấy trong bài giảng. |
| 8 | p05b3:doan5 | Sau 1288 quân Nguyên “từ bỏ hẳn” ý định xâm lược nước ta | Có thể ghi “buộc nhà Nguyên phải từ bỏ mộng xâm lược nước ta” | Hốt Tất Liệt còn chuẩn bị đánh tiếp đến khi mất năm 1294; SGK thường viết gọn là từ bỏ mộng xâm lược. |
| 9 | dk:c2:37, dk:c2:116 | Hai câu gần như trùng nhau (trận Như Nguyệt năm 1077) | Có thể đổi dk:c2:116 sang ý khác, như tên tướng Quách Quỳ hoặc ý nghĩa trận đánh | Trùng nội dung, không sai. |
| 10 | p10b2:doan4 | Quân ta đi nhanh như gió nhờ cách ba người khiêng võng thay nhau. | Thêm “Tương truyền” ở đầu câu. | Chuyện hai người khiêng, một người nằm nghỉ là truyền tụng, không thấy trong Hoàng Lê nhất thống chí hay Đại Nam liệt truyện; nhiều sách phổ thông vẫn kể. |
| 11 | p08b1:doan5, p08b1:3, p08b1:22, p08 moc | Năm 1533 Nguyễn Kim lập lại nhà Lê ở Thanh Hoá. | Có thể ghi: năm 1533 lập vua Lê (Lê Trang Tông) ở Ai Lao (Lào), sau đưa về Thanh Hoá. | Đại Việt sử kí toàn thư chép vua Trang Tông lên ngôi ở Ai Lao năm 1533, khoảng 10 năm sau mới về Thanh Hoá. SGK nói gọn “Thanh Hoá”, nên chưa sửa. |
| 12 | p11b1:doan8 | Nửa đầu thế kỉ XIX có khoảng 400 cuộc khởi nghĩa, tiêu biểu … Cao Bá Quát. | Đổi “Nửa đầu thế kỉ XIX” thành “Từ đầu đến giữa thế kỉ XIX”. | Khởi nghĩa Cao Bá Quát 1854 – 1856 đã sang nửa sau thế kỉ; SGK vẫn xếp chung bài nửa đầu thế kỉ XIX. |
| 13 | p09b2:doan1, p09b2:0, dk:c3:70 | Đội Hoàng Sa ra đảo “đo đạc”. | Với thời chúa Nguyễn nên ghi “thu lượm, khai thác sản vật”, để “đo đạc, cắm mốc” cho thời Gia Long, Minh Mạng. | Phủ biên tạp lục chỉ chép việc nhặt hoá vật, đồi mồi, hải sâm; việc đo thuỷ trình chép từ 1816 về sau (Đại Nam thực lục). |
| 14 | p14b2:doan5 | Năm 1955, các anh được truy tặng danh hiệu Anh hùng | Để nguyên hoặc bỏ năm nếu không so được | Tài liệu chép ngày truy tặng của Tô Vĩnh Diện lúc 1955, lúc 1956; Bế Văn Đàn, Phan Đình Giót là 1955. Tra chưa ra nguồn chắc. |
| 15 | dk:f:3 | Hầu Nhân Bảo bị giết ở Chi Lăng | Giữ, vì khớp p03b2 và dk:c1:91 | Toàn thư chép ở Chi Lăng; Tống sử và nhiều nhà nghiên cứu cho là ở vùng sông Bạch Đằng. Nếu đổi p03b2:doan5 thì phải đổi cả dk:c1:91, dk:f:3. |
| 16 | dk:f:16 | Thứ tự Đại Việt → Đại Ngu → Đại Nam → Việt Nam | Có thể đổi phương án cuối thành “Việt Nam Dân chủ Cộng hoà” ở cả bốn phương án | Tên Việt Nam có từ 1804, trước Đại Nam (1838); giải thích đã có lưu ý nên chưa phải lỗi. |
| 17 | dk:c4:74 | Phương án sai “Kiên Giang” | Có thể đổi thành “An Giang” | Từ 1 – 7 – 2025 Kiên Giang nhập vào An Giang; câu hỏi lại dùng tên đặc khu mới. |

## Bảng 3: cần so SGK (chưa sửa theo sách)

Lớp và bài là đoán, vì sách không có trong kho. 75 dòng, xếp theo thứ tự thời gian.

| Số | Mã câu | Nội dung cần so | Lớp | Bài SGK đoán là có |
|---|---|---|---|---|
| 1 | p01b1:doan3, p01 moc, dk:c1:106 | Kho ghi Văn Lang ra đời khoảng thế kỉ VII TCN, 15 bộ, 18 đời Hùng Vương; so cách ghi mốc ở lớp 4, 5 và lớp 6. | 6 | Nhà nước Văn Lang – Âu Lạc |
| 2 | p01b1:doan1, p01b1:4 | Kho ghi kinh đô Phong Châu (Phú Thọ ngày nay); xem sách có ghi rõ Việt Trì không. | 6 | Nhà nước Văn Lang – Âu Lạc |
| 3 | p01b3:doan0, p01b3 nho, p01b3:3, dk:c1:105 | Kho ghi Âu Lạc ra đời năm 208 TCN, chỉ dk:c1:105 nói “khoảng”; xem sách ghi “khoảng năm 208 TCN” hay “cuối thế kỉ III TCN”. | 6 | Nhà nước Văn Lang – Âu Lạc |
| 4 | p01b3:doan3, p01b3:4 | Tên Mị Châu, Trọng Thuỷ và tên truyện; kho đề nghị thống nhất Mị Châu. | 4 | Sự tích, truyền thuyết về nước Âu Lạc |
| 5 | p01b1:doan10, p01b1:15 | Kho ghi ba tầng lớp: quý tộc, nông dân tự do, nô tì, và nói nông dân tự do đông nhất. | 6 | Nhà nước Văn Lang – Âu Lạc |
| 6 | p01b2:doan5 | Kho ghi nam đóng khố, nữ mặc váy, áo yếm, xăm mình tránh thuồng luồng. | 6 | Nhà nước Văn Lang – Âu Lạc |
| 7 | p02b1:doan0, p02b1 nho, p02 giai đoạn | Kho lấy Bắc thuộc từ 179 TCN đến 938 (hơn 1.000 năm); xem sách kết thúc ở đầu thế kỉ X hay năm 938. | 6 | Chính sách cai trị của các triều đại phong kiến phương Bắc |
| 8 | p02b2:doan0, p02b2:doan4, p02b2 nho, dk:c1:59 | Nơi dựng cờ của Hai Bà Trưng: đề nghị thống nhất Hát Môn; số 65 thành; xá thuế hai năm. | 6 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X |
| 9 | p02b2:doan5, p02b2:4, p02b2:14, dk:c1:59, dk:c1:138 | Kho ghi căn cứ Bà Triệu ở núi Nưa; tài liệu theo sách lớp 6 nêu căn cứ Phú Điền (Hậu Lộc, Thanh Hoá). | 6 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X |
| 10 | p02b3:doan3, dk:c1:27 | Kho ghi nước Vạn Xuân tồn tại đến năm 602 (có sách ghi 603). | 6 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X |
| 11 | p02b3:doan4, p02 moc, dk:c1:99, dk:c1:115 | Kho ghi khởi nghĩa Mai Thúc Loan năm 713 đến 722 (SGK cũ ghi năm 722). | 6 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X |
| 12 | p02b3:doan4, p02 moc, dk:c1:100 | Kho ghi Phùng Hưng khoảng 776 đến 791, quê Đường Lâm (Hà Nội). | 6 | Các cuộc khởi nghĩa tiêu biểu giành độc lập trước thế kỉ X |
| 13 | p02b3:doan5, p02b3:doan6, dk:c1:43, dk:c1:87 | Kho ghi Khúc Thừa Dụ chiếm thành Tống Bình năm 905; cải cách do Khúc Thừa Dụ và Khúc Hạo; so tên thành (Tống Bình hay Đại La) và người cải cách. | 6 | Bước ngoặt lịch sử ở đầu thế kỉ X |
| 14 | p02b4:doan0, p02b4:5, dk:c1:89 | Tên tướng Nam Hán: kho dùng cả Hoằng Tháo và Lưu Hoằng Tháo; chỗ khác có thể ghi Hoằng Thao. | 6 | Bước ngoặt lịch sử ở đầu thế kỉ X |
| 15 | p03b1:doan1, p03b1:9, nl:p03b1:doan1 | Kho ghi loạn 12 sứ quân dẹp xong năm 967; bản người lớn ghi bùng ra từ năm 965. | 7 | Công cuộc xây dựng và bảo vệ đất nước thời Ngô – Đinh – Tiền Lê |
| 16 | p03b2:doan3, p03b2:doan5, dk:c1:42, dk:c1:91 | Kho ghi các trận Bạch Đằng, Lục Đầu, Chi Lăng và Hầu Nhân Bảo bị giết ở Chi Lăng; xem sách có nêu Chi Lăng hay Bình Lỗ. | 7 | Đại Cồ Việt thời Đinh và Tiền Lê (968 – 1009) |
| 17 | p03b2:doan1, dk:c1:76, dk:c1:144 | Tên thái hậu: kho gọi Dương Vân Nga; sách có thể ghi “thái hậu họ Dương”. | 7 | Đại Cồ Việt thời Đinh và Tiền Lê (968 – 1009) |
| 18 | p04b1:doan3, p04b1:doan7, p04b1:8, p04b1:n1 | Kho trích “trên kính mệnh trời, dưới theo ý dân… phong tục giàu thịnh”. So câu dịch Chiếu dời đô trong SGK (có bản “trên vâng mệnh trời… phong tục phồn thịnh”). | 7 | Bài 11: Nhà Lý xây dựng và phát triển đất nước (1009 – 1225) |
| 19 | p04b2:doan5, p04b2:11 | Kho: Quốc Tử Giám lúc đầu cho con vua và con các quan, sau mở cho con em thường dân học giỏi. So đối tượng học lúc đầu. | 7 | Bài 11: Nhà Lý xây dựng và phát triển đất nước (1009 – 1225) |
| 20 | p04b2:doan3, p05b1:doan7 | Kho chỉ nói “ngụ binh ư nông” ở nhà Trần. So: SGK có dạy chính sách này từ nhà Lý. | 7 | Bài 11: Nhà Lý xây dựng và phát triển đất nước (1009 – 1225) |
| 21 | p04b3:doan0, p04b3:3 | Kho: “Ngồi yên đợi giặc không bằng đem quân đánh trước để chặn mũi nhọn của giặc”. So chữ “mũi nhọn” hay “thế mạnh”. | 7 | Bài 12: Cuộc kháng chiến chống quân xâm lược Tống (1075 – 1077) |
| 22 | p04b3:doan5, p04b3 nho | Kho: phòng tuyến Như Nguyệt dài gần 100 km, có rào tre dày. So độ dài và cách tả. | 7 | Bài 12: Cuộc kháng chiến chống quân xâm lược Tống (1075 – 1077) |
| 23 | p05b1:doan3, p05b1:3 | Kho viết “Thái Thượng hoàng”. So cách viết hoa và lời giải thích chế độ này. | 7 | Bài 13: Đại Việt thời Trần (1226 – 1400) |
| 24 | p05 moc, p05b1:doan0, dk:c2:40 | Kho: nhà Trần thành lập năm 1226. So: có sách ghi cuối năm 1225, đầu năm 1226. | 7 | Bài 13: Đại Việt thời Trần (1226 – 1400) |
| 25 | p05b3:doan0, p05b3:10 | Kho (sau sửa): Trần Hưng Đạo cầm quân ba lần, tổng chỉ huy lần hai và ba. So lời SGK về Quốc công tiết chế. | 7 | Bài 14: Ba lần kháng chiến chống quân xâm lược Mông – Nguyên |
| 26 | p05b2:doan7, p05b2 nho | Kho: trận Vân Đồn ghi năm 1287. So: cuối năm 1287 hay đầu năm 1288. | 7 | Bài 14: Ba lần kháng chiến chống quân xâm lược Mông – Nguyên |
| 27 | p05b3:doan5 | Kho: trận Bạch Đằng ngày 9 tháng 4 năm 1288. Trang tóm tắt bài 14 ghi “đầu tháng 4/1288”. | 7 | Bài 14: Ba lần kháng chiến chống quân xâm lược Mông – Nguyên |
| 28 | dk:c2:27 | Kho: “Vua tôi đồng lòng, anh em hòa mục”. So: “vua tôi đồng tâm, anh em hoà thuận, cả nước góp sức”. | 7 | Bài 14: Ba lần kháng chiến chống quân xâm lược Mông – Nguyên |
| 29 | p06b1:doan3, p06b1:12, dk:c2:11, dk:c2:85 | Kho nói nhà Hồ phát hành tiền giấy. Theo Toàn thư tiền giấy phát hành năm 1396, thành Tây Đô xây năm 1397, khi Hồ Quý Ly còn là đại thần nhà Trần. So SGK ghi năm nào, của Hồ Quý Ly hay nhà Hồ. | 7 | Bài 15: Nước Đại Ngu thời Hồ (1400 – 1407) |
| 30 | p06b1:doan0, p06b1:10, dk:c2:62 | Kho giải nghĩa Đại Ngu là mong đất nước yên vui, hoà bình. So lời giải nghĩa trong sách. | 7 | Bài 15: Nước Đại Ngu thời Hồ (1400 – 1407) |
| 31 | p06b2:doan3, dk:c2:28, dk:c2:86 | Kho: “Thần không sợ đánh, chỉ sợ lòng dân không theo”. So chữ “sợ” hay “ngại”. | 7 | Bài 15: Nước Đại Ngu thời Hồ (1400 – 1407) |
| 32 | p06b2:doan6, p06b2:6 | Kho: khởi nghĩa Hậu Trần 1407 – 1413. So năm kết thúc: 1413 hay 1414. | 7 | Bài 16: Khởi nghĩa Lam Sơn (1418 – 1427) |
| 33 | p07b2:doan3, p07b2:doan0 | Kho: hơn 10 vạn quân cứu viện. So: 15 vạn viện binh, gồm Liễu Thăng 10 vạn và Mộc Thạnh 5 vạn. | 7 | Bài 16: Khởi nghĩa Lam Sơn (1418 – 1427) |
| 34 | p07b2:doan1, p07b2:5, dk:c2:67 | Kho gọi cả “Lê sơ” và “Hậu Lê”. So tên triều đại dùng ở lớp 5 (Triều Hậu Lê) và lớp 7 (Lê sơ). | 5 | Khởi nghĩa Lam Sơn và Triều Hậu Lê |
| 35 | p07 moc, p07b3:doan3 | Kho: luật Hồng Đức ban hành năm 1483. So năm trong sách. | 7 | Bài 17: Đại Việt thời Lê sơ (1428 – 1527) |
| 36 | p07b3:doan5 | Kho: 12 khoa thi Hội, hơn 500 tiến sĩ trong 38 năm. So số liệu. | 7 | Bài 17: Đại Việt thời Lê sơ (1428 – 1527) |
| 37 | p04b3:6, dk:c2:120, dk:c2:85 | bài giảng viết “chữ quốc ngữ”, Đại khảo viết “chữ Quốc ngữ”. So cách viết hoa rồi thống nhất. | 8 | Bài về văn hoá Việt Nam (chữ Quốc ngữ) |
| 38 | p08b1:doan5, p08 moc, p08b1:7 | Chiến tranh Nam – Bắc triều 1545 – 1592; Nam triều lập 1533 ở Thanh Hoá. Sách có thể ghi 1533 – 1592. | 8 | Xung đột Nam – Bắc triều và Trịnh – Nguyễn |
| 39 | p09b1:doan4, p09 moc, p09b1:6, dk:c3:95 | Trịnh – Nguyễn đánh nhau 7 lần, 1627 – 1672, lấy sông Gianh làm ranh giới. | 8 | Xung đột Nam – Bắc triều và Trịnh – Nguyễn |
| 40 | p09b1:doan1, p09b1:10 | Đất nước bị chia cắt “hơn 100 năm”; có sách cũ ghi “hơn 200 năm”. | 8 | Xung đột Nam – Bắc triều và Trịnh – Nguyễn |
| 41 | p09b2:doan3, p09b2:2 | Năm 1698 Nguyễn Hữu Cảnh lập phủ Gia Định. | 8 | Công cuộc khai phá vùng đất phía Nam từ thế kỉ XVI đến thế kỉ XVIII |
| 42 | p09b2:doan1, p09b2:doan4, p09b2:7 | Đội Hoàng Sa 70 người ra Hoàng Sa, đội Bắc Hải ra Trường Sa. So cách gọi (hải đội, đội) và việc đội làm (đo đạc hay khai thác sản vật, thực thi chủ quyền). | 8 | Công cuộc khai phá vùng đất phía Nam từ thế kỉ XVI đến thế kỉ XVIII |
| 43 | p09b2:doan2, p09b2:9 | Lễ Khao lề thế lính Hoàng Sa ở Lý Sơn; mang lương thực đủ 6 tháng. | 4 | Biển, đảo Việt Nam (vùng Duyên hải miền Trung) |
| 44 | p09b1:doan9, p09b1:13 | Khởi nghĩa nông dân Đàng Ngoài: Nguyễn Danh Phương, Nguyễn Hữu Cầu, Hoàng Công Chất. | 8 | Khởi nghĩa nông dân ở Đàng Ngoài thế kỉ XVIII |
| 45 | p09b1:doan8, p09b1:7 | Chữ Quốc ngữ hình thành thế kỉ XVII, từ điển Việt – Bồ – La 1651; cách phiên tên A-lếc-xăng đơ Rốt, Phran-xi-xcô đờ Pi-na. | 8 | Kinh tế, văn hoá, tôn giáo Đại Việt thế kỉ XVI – XVIII |
| 46 | p10b1:doan1, p10b1:doan8, p10b1:2, p10b1:13, dk:c3:34 | 5 vạn quân Xiêm sang năm 1784, gần 4 vạn bị diệt trong trận Rạch Gầm – Xoài Mút 1/1785. | 8 | Phong trào Tây Sơn |
| 47 | p10b1:doan3, p10 moc, p10b1:4 | Năm 1786 lật đổ chúa Trịnh, khẩu hiệu “phù Lê diệt Trịnh”; kho không ghi năm 1777 lật đổ chúa Nguyễn. | 8 | Phong trào Tây Sơn |
| 48 | p10b1:doan0, p10b1:9 | Khởi nghĩa năm 1771 ở ấp Tây Sơn; Nguyễn Huệ 18 tuổi. | 8 | Phong trào Tây Sơn |
| 49 | p10b2:doan1, p10b2:doan3, p10b2:doan6 | Đêm 30 Tết mở đầu, mùng 5 Tết Kỉ Dậu 1789 thắng Ngọc Hồi – Đống Đa; 29 vạn quân Thanh; Đô đốc Long đánh Khương Thượng; chi tiết khiêng ván (đề nghị 10 người một tấm, 20 người theo sau). | 8 | Phong trào Tây Sơn |
| 50 | p11 moc, p11b1:doan6, p11b1:6, dk:c3:100 | Quốc hiệu Việt Nam 1804; đổi Đại Nam 1838 (có sách ghi 1838, dùng từ 1839). | 8 | Việt Nam nửa đầu thế kỉ XIX |
| 51 | p11b1:doan3, p11b1:3 | Minh Mạng 1831 – 1832 chia 30 tỉnh và 1 phủ Thừa Thiên; lập Nội các, Cơ mật viện. | 8 | Việt Nam nửa đầu thế kỉ XIX |
| 52 | p11b1:doan8, p11b1:13 | Khoảng 400 cuộc khởi nghĩa thời Nguyễn: Phan Bá Vành, Lê Văn Khôi, Cao Bá Quát. | 8 | Việt Nam nửa đầu thế kỉ XIX |
| 53 | p12b1:doan3, p12b1:doan7, dk:c3:39 | Hiệp ước 1862, 1874, 1883 (Hác-măng), 1884 (Pa-tơ-nốt); tên phiên âm và thời điểm Pháp đô hộ cả nước (1884). | 8 | Cuộc kháng chiến chống thực dân Pháp xâm lược 1858 – 1884 |
| 54 | p12b2:doan3, p12 moc, p12b2:7 | Khởi nghĩa Hương Khê 1885 – 1896; sách có thể ghi 1885 – 1895. | 8 | Phong trào chống Pháp cuối thế kỉ XIX |
| 55 | p12b2:doan0, p12b2:9, dk:c3:72 | Vua Hàm Nghi 13 tuổi khi ra Chiếu Cần vương (7/1885). | 8 | Phong trào chống Pháp cuối thế kỉ XIX |
| 56 | p12b2:doan4, dk:c3:30, dk:c3:108 | Khởi nghĩa Yên Thế 1884 – 1913, gần 30 năm; người dân gọi Hoàng Hoa Thám là Hùm thiêng Yên Thế. | 8 | Phong trào chống Pháp cuối thế kỉ XIX |
| 57 | p12b3:doan2, p12 moc, dk:c3:109 | Đông du 1905 – 1909 (sách có thể ghi 1905 – 1908), Đông Kinh nghĩa thục 1907, cuộc vận động Duy tân 1906 – 1908. | 8 | Phong trào yêu nước đầu thế kỉ XX đến năm 1917 |
| 58 | p13 moc, p13b1:doan0, dk:c4:27, dk:c4:39, dk:c4:101 | Kho ghi 3 – 2 – 1930, Hương Cảng; dk:c4:39 ghi “Hội nghị hợp nhất ngày 3/2/1930”. So sách ghi ngày 3 – 2 hay “đầu năm 1930”, “từ 6 – 1 đến 7 – 2 – 1930”. | 5 | Đảng Cộng sản Việt Nam ra đời |
| 59 | p13b1:doan2, p13b1:2, dk:c4:15, dk:c4:60, dk:c4:148 | Kim Đồng: đội trưởng đầu tiên của Đội Nhi đồng cứu quốc, dân tộc Nùng, hi sinh năm 14 tuổi. So cách gọi tên đội. | 5 | Cách mạng tháng Tám năm 1945 (hoặc bài đọc Tiếng Việt về Kim Đồng) |
| 60 | p13b1:doan5, p13b1:11, dk:c4:102 | Kho ghi biểu tình Hưng Nguyên 12 – 9 – 1930 “hàng nghìn nông dân”, tên “Xô viết Nghệ – Tĩnh” (có gạch nối). So tên gọi và số người (8.000). | 5 | Đảng Cộng sản Việt Nam ra đời |
| 61 | p13b1:doan4, p13b1:doan6 | Đội Việt Nam Tuyên truyền Giải phóng quân 22 – 12 – 1944, 34 chiến sĩ; nạn đói khoảng 2 triệu người chết. | 5 | Cách mạng tháng Tám năm 1945 |
| 62 | p13b2:doan0, p13b2:doan3, dk:c4:107 | Hà Nội 19 – 8 (Nhà hát Lớn, Phủ Khâm sai), Huế 23 – 8, Sài Gòn 25 – 8, Bảo Đại thoái vị 30 – 8; “khoảng 15 ngày”. | 5 | Cách mạng tháng Tám năm 1945 |
| 63 | p13b2:doan8 | Kho ghi Tuyên ngôn Nhân quyền và Dân quyền của Pháp (1791) theo đúng lời Tuyên ngôn Độc lập; bản gốc ra năm 1789. So sách có nêu năm không. | 5 | Cách mạng tháng Tám năm 1945 / đọc Tuyên ngôn Độc lập |
| 64 | p14 moc, p14b1:doan0, p14b1:doan2, dk:c4:109 | Kho ghi Lời kêu gọi ngày 19 – 12 – 1946, 20 giờ pháo đài Láng nổ súng. So sách ghi 19 – 12 hay rạng sáng 20 – 12 (lời kêu gọi phát trên đài). | 5 | Chiến dịch Điện Biên Phủ năm 1954 (phần mở đầu kháng chiến) |
| 65 | p14 moc, p14b2:doan9, dk:c4:42, dk:c4:112 | Hiệp định Giơ-ne-vơ kí 21 – 7 – 1954 (có sách ghi 20 – 7); kho nói ngay sau đó “miền Bắc hoàn toàn giải phóng”. | 5 | Chiến dịch Điện Biên Phủ năm 1954 |
| 66 | p14b2:doan0, p14b2:doan2, dk:c4:56 | Tên tướng Pháp kho viết “Đờ Ca-xtơ-ri”; cụm “pháo đài không thể công phá” ở bài giảng, “pháo đài bất khả xâm phạm” ở dk:c4:91. | 5 | Chiến dịch Điện Biên Phủ năm 1954 |
| 67 | p14b2:doan4, p14b2:doan7, p14b2:12 | Ba đợt tấn công, 56 ngày đêm, hơn 26 vạn dân công, hơn 2 vạn xe đạp thồ, 49 cứ điểm. So số liệu. | 5 | Chiến dịch Điện Biên Phủ năm 1954 |
| 68 | p15b1:doan5, dk:c4:36, dk:c4:44 | Đường Trường Sơn mở ngày 19 – 5 – 1959. | 5 | Đường Trường Sơn / Chiến dịch Hồ Chí Minh năm 1975 |
| 69 | p15 moc, p15b1:doan4, dk:c4:33, dk:c4:113 | Đồng khởi: bài giảng ghi 1960 ở Bến Tre, dk:c4:113 ghi 1959 – 1960. So mốc sách dùng. | 5 | Đất nước trong kháng chiến chống Mỹ |
| 70 | p15b2 ten, p15 tom, p15b2:doan3, dk:c4:95 | Kho dùng cả “Đại thắng mùa xuân 1975” và “Chiến dịch Hồ Chí Minh”; Buôn Ma Thuột là trận mở màn, chiến dịch 26 – 4 đến 30 – 4. | 5 | Chiến dịch Hồ Chí Minh năm 1975 |
| 71 | p15b2:doan1, p15b2:doan2, p15b2:doan4 | Kho ghi 10 giờ 45 phút vào Dinh, trưa 30 – 4; xe tăng 390 húc cổng chính, Bùi Quang Thận cắm cờ. So giờ (10 giờ 45 hay 11 giờ 30) và số hiệu xe. | 5 | Chiến dịch Hồ Chí Minh năm 1975 |
| 72 | p15b2:doan5, p15b2:11 | Điện Biên Phủ trên không 18 – 29/12/1972: 81 máy bay, 34 B52. | 5 | Đất nước trong kháng chiến chống Mỹ |
| 73 | p16 moc, p16b1:doan0, p16b1:4 | Thời bao cấp ghi 1976 – 1986; sách có thể ghi “trước Đổi mới” hoặc 1975 – 1986. | 5 | Đất nước Đổi mới |
| 74 | p16b2:doan7, dk:c4:26 | Kho nói “hơn 4.000 năm lịch sử”, trong khi p01 dạy Văn Lang ra đời thế kỉ VII TCN (khoảng 2.700 năm). | 6 | Nhà nước Văn Lang – Âu Lạc |
| 75 | dk:f:34, dk:f:19 | Nam quốc sơn hà gắn năm 1077 và Lý Thường Kiệt; so sách nói “tương truyền”, và cách gọi “tuyên ngôn độc lập”. | 7 | Cuộc kháng chiến chống quân xâm lược Tống (1075 – 1077) |

## Bảng 1: chỗ đã sửa

### `lichsu-data.js`: sai, mập mờ (26)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| p01b2:8 | Lưỡi cày đồng và hình ảnh trên trống đồng cho thấy họ dùng trâu bò kéo cày. | Những lưỡi cày đồng tìm được cho thấy họ dùng trâu bò kéo cày. | Hoa văn trống đồng không có cảnh trâu bò kéo cày; căn cứ là lưỡi cày đồng, đúng như bài giảng p01b2:doan9. | vừa |
| p02b2:doan0 | Năm **40**, ở Mê Linh (Hà Nội), hai chị em **Trưng Trắc, Trưng Nhị** giỏi võ nghệ đã phất cờ khởi nghĩa đánh quân nhà Hán. | Năm **40**, hai chị em **Trưng Trắc, Trưng Nhị** quê ở Mê Linh (Hà Nội), giỏi võ nghệ, đã phất cờ khởi nghĩa ở **Hát Môn** đánh quân nhà Hán. | Nói ngược với p02b2:doan4 và dk:c1:59 (dựng cờ ở Hát Môn); SGK lớp 6 cũng ghi Hát Môn. Mê Linh là quê và kinh đô. | nặng |
| p02b2 nho | Năm 40, Hai Bà Trưng khởi nghĩa ở Mê Linh, Trưng Trắc làm vua. | Năm 40, Hai Bà Trưng khởi nghĩa ở Hát Môn, Trưng Trắc làm vua, đóng đô ở Mê Linh. | Như trên: nơi dựng cờ là Hát Môn, Mê Linh là nơi đóng đô; ghi nhớ cũ làm trẻ trả lời sai dk:c1:59. | nặng |
| p02b2:2 | Sau khởi nghĩa Mê Linh đánh đuổi quân Hán, vị vua | Sau khi quân Hán bị đánh đuổi vào năm 40, vị vua | “Khởi nghĩa Mê Linh” không phải tên gọi, lại lệch với nơi dựng cờ Hát Môn. | vừa |
| p02b4:doan8 | nước lên thì cao, nước rút thì xuống rất nhanh, chỉ cách nhau vài giờ. | mỗi ngày nước dâng lên cao rồi lại rút, lúc rút thì chảy rất nhanh. | Vùng Bạch Đằng, Hải Phòng là nhật triều: nước lớn và nước ròng cách nhau khoảng nửa ngày, không phải vài giờ. | vừa |
| p04b2:7 | 'Đê Yên Phụ' | 'Đê Như Nguyệt' | Đê Yên Phụ cũng là đê sông Hồng ở Hà Nội, thường được coi là một đoạn của tuyến đê Cơ Xá xưa, nên dễ thành đáp án đúng thứ hai. Sông Như Nguyệt là sông Cầu nên chắc chắn sai. | vừa |
| p04b3:doan4 | Trong kháng chiến còn có công lớn của Nguyên phi Ỷ Lan và Thái uý Lý Đạo Thành. | Ở kinh thành, Thái hậu Ỷ Lan (trước là Nguyên phi) và Thái sư Lý Đạo Thành cũng góp công lớn. | Lý Đạo Thành là Thái sư (năm 1074 là Thái phó bình chương quân quốc trọng sự), không phải Thái uý; Thái uý là Lý Thường Kiệt. Lúc kháng chiến 1075–1077 Ỷ Lan đã là Thái hậu của vua Lý Nhân Tông. | nặng |
| p04b3:8 | Ý muốn làm chư hầu của nhà Lý | Ý muốn làm chư hầu cho nhà Tống | Câu sai nghĩa: nhà Lý không thể làm chư hầu của chính mình. | vừa |
| p05b2:doan2 | Cậu bé **Trần Quốc Toản** 16 tuổi không được dự họp bàn việc nước, tức giận bóp nát quả cam vua ban. | Trước đó, năm 1282, vua họp các vương hầu ở **Bình Than** để bàn kế đánh giặc. Cậu bé **Trần Quốc Toản** 16 tuổi không được vào họp, tức giận bóp nát quả cam vua ban. | Đoạn đặt ngay sau Hội nghị Diên Hồng 1285 nên trẻ tưởng chuyện quả cam ở Diên Hồng. Toàn thư chép ở hội nghị Bình Than, năm 1282. Thêm Bình Than cũng để trẻ làm được câu dk:c2:76. | vừa |
| p05b3:doan0 | Ông là vị tướng tài giỏi nhất thời Trần, chỉ huy cả ba cuộc kháng chiến. | Ông là vị tướng tài giỏi nhất thời Trần. Ông cầm quân đánh giặc cả ba lần, và là **tổng chỉ huy** ở lần thứ hai, lần thứ ba. | Trần Quốc Tuấn là Tổng chỉ huy (Quốc công tiết chế) ở lần thứ hai và thứ ba; lần 1258 ông chỉ giữ quân ở biên giới. Căn cứ: Toàn thư, bài 14 Lịch sử và Địa lí 7 và lời giải sách bài tập Kết nối tri thức. | nặng |
| p05b3 nho | chỉ huy ba lần đánh giặc Mông – Nguyên. | cầm quân cả ba lần đánh giặc Mông – Nguyên, là tổng chỉ huy lần thứ hai và thứ ba. | Trần Quốc Tuấn là Tổng chỉ huy (Quốc công tiết chế) ở lần thứ hai và thứ ba; lần 1258 ông chỉ giữ quân ở biên giới. Căn cứ: Toàn thư, bài 14 Lịch sử và Địa lí 7 và lời giải sách bài tập Kết nối tri thức. | nặng |
| p05b3:10 | q: 'Trần Hưng Đạo chỉ huy mấy cuộc kháng chiến chống Mông – Nguyên?', o: ['Cả ba cuộc', 'Một cuộc', 'Không cuộc nào', 'Năm cuộc'], g: 'Ông chỉ huy cả ba cuộc kháng chiến của nhà Trần.' | q: 'Trần Hưng Đạo cầm quân đánh giặc Mông – Nguyên mấy lần?', o: ['Cả ba lần', 'Chỉ một lần', 'Không lần nào', 'Năm lần'], g: 'Ông ra trận cả ba lần, và là tổng chỉ huy ở lần thứ hai, lần thứ ba.' | Đáp án cũ “chỉ huy cả ba cuộc” sai. Trần Quốc Tuấn là Tổng chỉ huy (Quốc công tiết chế) ở lần thứ hai và thứ ba; lần 1258 ông chỉ giữ quân ở biên giới. Căn cứ: Toàn thư, bài 14 Lịch sử và Địa lí 7 và lời giải sách bài tập Kết nối tri thức. Đổi câu hỏi để đáp án đầu vẫn đúng. | nặng |
| p05b3:14 | 'Quân cầm vũ khí ngắn', 'Quân chỉ toàn trẻ em', 'Quân đánh trong thời gian ngắn' | 'Quân chỉ đánh dưới nước', 'Quân mới tuyển, chưa tập luyện', 'Quân chuyên giữ thành luỹ' | “Đoản binh” nghĩa gốc chính là vũ khí ngắn, quân dùng vũ khí ngắn, nên phương án “sai” ấy đúng; “đánh trong thời gian ngắn” trùng với giải thích “đánh nhanh rút nhanh”; “toàn trẻ em” vô lí. | nặng |
| p09b2:doan1 | mỗi năm ra quần đảo **Hoàng Sa** và **Trường Sa** để đo đạc, khai thác sản vật. Đó là | mỗi năm ra quần đảo **Hoàng Sa** để đo đạc, khai thác sản vật. Về sau, chúa lập thêm **đội Bắc Hải** ra quần đảo **Trường Sa**. Đó là | Cùng lỗi với dk:c3:70: gộp việc của đội Bắc Hải vào đội Hoàng Sa, ngược với doan4 và câu p09b2:7. | nặng |
| p09b2 nho | Đội Hoàng Sa ra quản lí quần đảo Hoàng Sa, Trường Sa. | Đội Hoàng Sa ra quần đảo Hoàng Sa, đội Bắc Hải ra quần đảo Trường Sa. | Cùng lỗi: ghi nhớ gộp hai đội làm một, ngược với doan4. | nặng |
| p09b2:1 | Hai quần đảo của Việt Nam ở biển Đông là gì? | Hai quần đảo xa bờ của Việt Nam ở Biển Đông là gì? | Cô Tô, Côn Đảo, Cát Bà cũng là quần đảo; thêm “xa bờ” cho chỉ còn một đáp án. Viết hoa Biển Đông như p09b2:0. | vừa |
| p10b1:doan1 | Năm **1785**, quân **Xiêm** (Thái Lan ngày nay) kéo sang xâm lược. **Nguyễn Huệ** | Quân **Xiêm** (Thái Lan ngày nay) kéo sang xâm lược. Đầu năm **1785**, **Nguyễn Huệ** | Quân Xiêm sang năm 1784 (doan8, câu 12, 13); năm 1785 là năm đánh trận. Bài đang tự nói ngược. | nặng |
| p10b2:doan3 | cứ 20 người khiêng một tấm, tiến lên. Đạn | cứ 10 người khiêng một tấm, 20 người cầm vũ khí theo sau, cùng tiến lên. Đạn | Hoàng Lê nhất thống chí: ghép ba tấm làm một bức, cả thảy 20 bức, cứ mười người khiêng một bức, hai mươi người cầm binh khí theo sau. | nặng |
| p10b2:doan3 | Vua Quang Trung cưỡi **voi** đi đầu chỉ huy. | Vua Quang Trung cưỡi **voi** đốc thúc quân sĩ. | Hoàng Lê nhất thống chí ghi vua cưỡi voi đi đốc thúc; Đại Nam liệt truyện ghi vua thúc voi đốc đằng sau đội khiêng ván, không phải đi đầu. | vừa |
| p10b2:11 | Vua cưỡi voi đi đầu, khích lệ quân sĩ. | Vua cưỡi voi ra trận, đốc thúc quân sĩ xông lên. | Như p10b2:doan3: sử không ghi vua đi đầu. | vừa |
| p13b1:doan5 | ngày này nay là ngày truyền thống của tỉnh Nghệ An | ngày này trở thành ngày kỉ niệm **Xô viết Nghệ – Tĩnh** | 12 – 9 là ngày kỉ niệm Xô viết Nghệ – Tĩnh của cả Nghệ An, Hà Tĩnh, không phải “ngày truyền thống của tỉnh Nghệ An” (bài báo về lễ kỉ niệm 2025 của tỉnh không gọi như vậy). | vừa |
| p13b1:2 | 'Đội Thiếu niên Tiền phong' | 'Đội quân tóc dài' | Đội Nhi đồng cứu quốc là tiền thân của Đội Thiếu niên Tiền phong, nhiều sách gọi Kim Đồng là đội trưởng đầu tiên của Đội này, nên phương án ấy thành đáp án đúng thứ hai. Đổi sang đội khác hẳn. | nặng |
| p13b1:10 | '30 tuổi', '8 tuổi', '50 tuổi' | '10 tuổi', '18 tuổi', '20 tuổi' | Phương án 30, 50 tuổi vô lí với người anh hùng thiếu nhi, lộ đáp án. | vừa |
| p14b1:doan4 | Câu hát “Sông Lô, sóng ngầu…” ra đời từ đó. | Nhạc sĩ Văn Cao viết bài **Trường ca Sông Lô** ca ngợi chiến thắng này. | Trích sai lời: Trường ca Sông Lô của Văn Cao mở đầu là “Sông Lô sóng ngàn…”, không có câu “sóng ngầu”. Nêu tên bài thay vì trích. | nặng |
| p14b2:doan10 | khiến đất nước bị chia cắt thêm 21 năm | khiến đất nước bị chia cắt suốt 21 năm (1954 – 1975) | Câu cũ nói “thêm 21 năm” sau hạn tổng tuyển cử 1956, thành ra 1977. 21 năm là tính từ 1954 đến 1975. | vừa |
| p14b2:14 | 'Tháng 9 – 1945', 'Tháng 12 – 1946' | 'Tháng 12 – 1960', 'Tháng 1 – 1973' | Hai mốc 1945, 1946 có trước Hiệp định (1954) nên loại được ngay; đổi sang mốc sau 1954 đã học. | vừa |

### `lichsu-data.js`: chữ viết, phương án lộ (40)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| p01b1:3 | các vua Hùng | các Vua Hùng | Viết hoa thống nhất “Vua Hùng” như các câu khác. | nhẹ |
| p01b3:doan3 | Mỵ Châu – Trọng | Mị Châu – Trọng | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:doan3 | Mỵ Châu | Mị Châu | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:doan6 | Mỵ Châu ngồi | Mị Châu ngồi | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:doan6 | Mỵ Châu | Mị Châu | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:4 | Mỵ Châu | Mị Châu | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:12 | Mỵ Châu rắc gì | Mị Châu rắc gì | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p01b3:12 | Mỵ Châu | Mị Châu | Thống nhất tên Mị Châu như SGK và Đại khảo. | nhẹ |
| p02b2:doan8 | sau 220 năm bị đô hộ | sau gần 220 năm bị đô hộ | Từ 179 TCN đến năm 40 là 218 năm, chưa đủ 220. | nhẹ |
| p03b1:doan2 | Ông được nhân dân tôn là **Vạn Thắng Vương**. | Trước đó, nhờ đánh đâu thắng đó, ông đã được tôn là **Vạn Thắng Vương**. | Danh hiệu có từ khi dẹp loạn, trước lúc lên ngôi; câu cũ đặt sau năm 968 dễ hiểu là hiệu khi làm vua. | nhẹ |
| p03b1:13 | '20 tuổi', '40 tuổi', '15 tuổi' | '10 tuổi', '12 tuổi', '15 tuổi' | Phương án 40 tuổi, 20 tuổi lộ hẳn vì đề và giải thích đều nói vua còn nhỏ. | nhẹ |
| p04b1:doan2 | theo sông xuôi về phía thành Đại La | theo sông đi về phía thành Đại La | Từ Hoa Lư ra Đại La phải ngược sông Hồng, không phải xuôi. | nhẹ |
| p04b1:13 | 'Súng, tàu chiến' | 'Cung tên, thuyền chiến' | Phương án sai là vật quá muộn so với thời Lý, lộ hẳn với lớp 6–7. | nhẹ |
| p05b3:8 | Mặt sông đóng băng, thuyền không đi được | Sông cạn vì hạn hán, thuyền bị mắc bùn | Sông Bạch Đằng đóng băng là vô lí, lộ hẳn với lớp 6–7. | nhẹ |
| p06b1:3 | 'Điện thoại' | 'Tiền vàng' | Điện thoại ở thời Hồ là vô lí, lộ hẳn với lớp 3–5. | nhẹ |
| p07b2:doan4 | Đạo quân của Mộc Thạnh ở Vân Nam nghe tin | Đạo quân của Mộc Thạnh kéo từ Vân Nam sang nghe tin | Đạo quân Mộc Thạnh đã kéo sang, bị chặn ở ải Lê Hoa vùng biên giới, không còn ở Vân Nam. | nhẹ |
| p07b2:9 | o: ['Rùa vàng' | o: ['Rùa Vàng' | Thống nhất tên “Rùa Vàng” với bài giảng và Đại khảo. | nhẹ |
| p07b2:9 | g: 'Rùa vàng | g: 'Rùa Vàng | Thống nhất tên “Rùa Vàng”. | nhẹ |
| p07b3 nho | lẽ nào lại vứt bỏ | lẽ nào lại nên vứt bỏ | Câu trích thiếu chữ “nên”, khác bài giảng và câu hỏi 7. | nhẹ |
| p08b1:12 | '2 khoa', '100 khoa', 'Không tổ chức khoa nào' | '5 khoa', '12 khoa', '45 khoa' | Phương án sai quá lộ với lớp 6–7. | nhẹ |
| p09b2:5 | Vì họ đóng được tàu ngầm đầu tiên | Vì họ đã mở đường buôn bán với Nhật Bản | Tàu ngầm ở thời chúa Nguyễn là vô lí, lộ với lớp 6–7. | nhẹ |
| p09b2:7 | Đội Thủy binh | Đội Thuỷ binh | Chính tả theo SGK. | nhẹ |
| p10 moc | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| p10b1:9 | '50 tuổi', '8 tuổi', '70 tuổi' | '28 tuổi', '12 tuổi', '38 tuổi' | 50, 8, 70 tuổi quá lộ. | nhẹ |
| p10b2 bài | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| p10b2:doan1 | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| p10b2 nho | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| p10b2:1 | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| p10b2:3 | '2 vạn', '500 người', '1 triệu' | '5 vạn', '10 vạn', '50 vạn' | 500 người, 1 triệu quá lộ với lớp 3–5. | nhẹ |
| p12b2:9 | '40 tuổi', '60 tuổi', '5 tuổi' | '30 tuổi', '20 tuổi', '7 tuổi' | 40, 60 tuổi quá lộ vì câu trước đã nói vua nhỏ tuổi. | nhẹ |
| p12b3:4 | Lý Thụy | Lý Thuỵ | Chính tả theo SGK. | nhẹ |
| p13b1:2 | g: 'Kim Đồng là đội trưởng Đội Nhi đồng cứu quốc.' | g: 'Đội Nhi đồng cứu quốc là tổ chức đi trước của Đội Thiếu niên Tiền phong Hồ Chí Minh ngày nay.' | Giải thích cũ chỉ nhắc lại câu hỏi; bản mới nối với tên Đội mà trẻ biết. | nhẹ |
| p14b1:2 | Hơn 60 ngày đêm, cho | Suốt 60 ngày đêm, để | Khớp đáp án và bài giảng “suốt 60 ngày đêm” (19 – 12 – 1946 đến 17 – 2 – 1947). | nhẹ |
| p15b2:doan8 | Ngụy nhào**” – hoàn thành giải phóng miền Nam, như lời Bác Hồ dặn: “Đánh cho Mỹ cút, đánh cho Ngụy | Nguỵ nhào**” – hoàn thành giải phóng miền Nam, như lời Bác Hồ dặn: “Đánh cho Mỹ cút, đánh cho Nguỵ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| p15b2:5 | 'Pleiku' | 'Plây-ku' | Thống nhất cách viết với Đại khảo dk:c4:96. | nhẹ |
| p15b2:14 | Ngụy nhào” là của ai?', o: ['Bác Hồ', 'Vua Quang Trung', 'Trần Hưng Đạo', 'Lý Thường Kiệt'], g: 'Hiệp định Pa-ri là bước “Mỹ cút”, năm 1975 là “Ngụy | Nguỵ nhào” là của ai?', o: ['Bác Hồ', 'Vua Quang Trung', 'Trần Hưng Đạo', 'Lý Thường Kiệt'], g: 'Hiệp định Pa-ri là bước “Mỹ cút”, năm 1975 là “Nguỵ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| p16b2:doan5 | **Ủy | **Uỷ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| p16b2:0 | trên biển Đông là gì? | trên Biển Đông là gì? | Viết hoa tên riêng, như các câu khác. | nhẹ |
| p16b2:3 | g: 'Năm 2007.' | g: 'Việt Nam vào WTO năm 2007; năm 1995 là năm gia nhập ASEAN.' | Giải thích cũ chỉ lặp đáp án, chưa giúp phân biệt với 1995. | nhẹ |
| p16b2:12 | Ủy | Uỷ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |

### `lichsu-dk.js`: sai, mập mờ (31)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| dk:c1:22 | Ai là người đầu tiên xưng Hoàng đế ở nước ta (Lý Nam Đế)? | Lý Nam Đế, người đầu tiên xưng đế ở nước ta, tên thật là gì? | Câu cũ hỏi “ai” mà trong ngoặc đã ghi sẵn người ấy; đổi thành hỏi tên thật cho rõ, đáp án giữ nguyên. | vừa |
| dk:c1:28 | Giành quyền tự chủ mở đầu thời kì độc lập | Giành quyền tự chủ cho người Việt | Bài giảng p02b4:doan4 và dk:c1:49 nói Ngô Quyền mới là người mở ra thời kì độc lập; họ Khúc giành quyền tự chủ. | vừa |
| dk:c1:65 | Người lãnh đạo nhân dân đánh quân Nam Hán ở sông Bạch Đằng lần đầu tiên là ai? | Ai là người đầu tiên đánh thắng giặc trên sông Bạch Đằng? | Câu cũ dễ hiểu là quân Nam Hán bị đánh ở Bạch Đằng nhiều lần, thực ra chỉ một lần. | vừa |
| dk:c1:65 | Ngô Quyền thắng Bạch Đằng lần đầu. Trần Hưng Đạo thắng Bạch Đằng lần sau, đánh quân Nguyên. | Ngô Quyền thắng quân Nam Hán. Sau này Lê Hoàn đánh quân Tống, Trần Hưng Đạo đánh quân Nguyên cũng trên sông này. | Giải thích cũ bỏ sót trận của Lê Hoàn, lệch với p03b2:4 và dk:c1:69. | vừa |
| dk:c2:16 | 'Vua Thủy Tề' | 'Sơn Tinh' | Gươm là của Long Quân (thần nước), nên “Vua Thuỷ Tề” cũng đúng một phần. | vừa |
| dk:c2:70 | Trần Thái Tông, Trần Thánh Tông, Trần Nhân Tông lãnh đạo các cuộc kháng chiến. | Trần Nhân Tông làm vua khi quân dân ta thắng giặc Nguyên năm 1285 và năm 1288. | Giải thích kể ba vua, không giải đúng câu hỏi. | vừa |
| dk:c2:123 | Lý Công Uẩn được sư Vạn Hạnh nuôi dạy ở chùa. | Lý Công Uẩn được nhà sư Lý Khánh Văn nhận nuôi, rồi theo học nhà sư Vạn Hạnh. | Người nhận nuôi là sư Lý Khánh Văn, sư Vạn Hạnh là thầy dạy (Toàn thư). | vừa |
| dk:c2:125 | Nhà Lý dựng một cái chuông lớn, cùng với tháp Báo Thiên và vạc Phổ Minh gọi là gì? | Bốn báu vật nổi tiếng thời Lý – Trần, như tháp Báo Thiên, vạc Phổ Minh, gọi chung là gì? | Câu cũ lủng củng, thiếu tượng Quỳnh Lâm và làm trẻ tưởng vạc Phổ Minh cũng của nhà Lý (vạc đúc thời Trần). | vừa |
| dk:c3:10 | Tên nước ta thời vua Minh Mạng là gì? | Vua Minh Mạng đổi tên nước ta thành gì? | Từ 1820 đến 1838 nước ta dưới thời Minh Mạng vẫn tên Việt Nam, nên hỏi “thời vua Minh Mạng” là mập mờ. | vừa |
| dk:c3:70 | trông coi các quần đảo ở Biển Đông?', o: ['Đội Hoàng Sa (đội Bắc Hải)' | trông coi các đảo ở Biển Đông?', o: ['Đội Hoàng Sa' | Ghi hai đội như một. Bài p09b2 (doan4, câu 7) dạy đội Bắc Hải là đội lập thêm để ra Trường Sa; Phủ biên tạp lục cũng chép là hai đội. Đổi “các quần đảo” thành “các đảo” cho khớp câu p09b2:0. | nặng |
| dk:c3:70 | đội Hoàng Sa ra đảo đo đạc, cắm mốc.' | đội Hoàng Sa ra đảo đo đạc, cắm mốc. Đội Bắc Hải là đội khác, lập sau để ra Trường Sa.' | Nói rõ hai đội khác nhau, cùng lỗi trên. | nặng |
| dk:c3:72 | o: ['Khoảng 14 tuổi', 'Khoảng 40 tuổi', 'Khoảng 60 tuổi', 'Khoảng 5 tuổi'], g: 'Vua Hàm Nghi mới khoảng 14 tuổi | o: ['Khoảng 13 tuổi', 'Khoảng 30 tuổi', 'Khoảng 20 tuổi', 'Khoảng 7 tuổi'], g: 'Vua Hàm Nghi mới khoảng 13 tuổi | Bài p12b2 (doan0, câu 9) dạy 13 tuổi, Đại khảo ghi 14. Vua sinh 3 – 8 – 1871, ra Chiếu tháng 7 – 1885 thì chưa đủ 14 tuổi. Phương án 40, 60, 5 tuổi cũng quá lộ với “vị vua trẻ”. | nặng |
| dk:c3:127 | Ai đã giúp vua Quang Trung soạn thảo giấy tờ bằng chữ Nôm và được vua rất trọng? | Ai được vua Quang Trung mời đứng đầu việc dịch sách chữ Hán ra chữ Nôm? | Nguyễn Thiếp lo dịch sách ở viện Sùng chính (p10b2 doan9, câu 14). Soạn chiếu, biểu cho vua là Ngô Thì Nhậm, Phan Huy Ích, nên câu hỏi sai việc. | nặng |
| dk:c3:129 | Nguyễn Nhạc là anh cả, Nguyễn Huệ là em thứ hai, Nguyễn Lữ là em út. | Nguyễn Nhạc là anh cả, Nguyễn Huệ và Nguyễn Lữ là hai em. | Thứ tự Huệ, Lữ sử chép khác nhau (Đại Nam liệt truyện: Nhạc, Lữ, Huệ). Câu chỉ hỏi anh cả nên bỏ phần chưa chắc. | vừa |
| dk:c3:139 | Người Pháp gọi Hoàng Hoa Thám là gì vì ông rất mưu trí, khó bắt? | Hoàng Hoa Thám đánh giặc giỏi, mưu trí, khó bắt nên được nhân dân gọi là gì? | Ngược với p12b2 doan1 và câu 8: tên “Hùm thiêng Yên Thế” là nhân dân gọi. | nặng |
| dk:c4:0 | Nguyễn Ái Quốc là tên của Bác Hồ thời trẻ. | Nguyễn Ái Quốc là một tên của Bác Hồ khi hoạt động cách mạng. | Tên thời trẻ là Nguyễn Tất Thành (bài p12). Tên Nguyễn Ái Quốc dùng từ 1919 đến đầu những năm 1940, năm 1930 Bác đã 40 tuổi. | vừa |
| dk:c4:15 | Kim Đồng là đội viên thiếu niên đầu tiên. | Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc. | Theo dặn của bố: Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc (bài p13b1), chỗ này ghi khác. | nặng |
| dk:c4:60 | Kim Đồng là đội viên đầu tiên của Đội Thiếu niên Tiền phong, làm liên lạc. | Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc, làm liên lạc cho cách mạng. | Theo dặn của bố: Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc (bài p13b1), chỗ này ghi khác. | nặng |
| dk:c4:92 | Phong trào Đồng khởi năm 1960 bắt đầu ở tỉnh Bến Tre, với hình ảnh nổi tiếng nào? | Phong trào Đồng khởi ở Bến Tre năm 1960 gắn với hình ảnh nổi tiếng nào? | Đồng khởi không bắt đầu ở Bến Tre: năm 1959 đã nổ ra ở Bác Ái, Trà Bồng, và câu dk:c4:113 ghi 1959 – 1960. Bến Tre là nơi tiêu biểu nhất. | vừa |
| dk:c4:101 | Ngày kỉ niệm thành lập Đảng Cộng sản Việt Nam hằng năm là ngày nào? | Ngày nào được lấy làm ngày thành lập Đảng Cộng sản Việt Nam? | Câu hỏi “hằng năm” nhưng phương án có cả năm 1930, không khớp. | vừa |
| dk:c4:106 | 'Ngày 2 – 9 – 1945' | 'Ngày 6 – 1 – 1946' | 2 – 9 – 1945 là ngày Nhật kí văn kiện đầu hàng Đồng minh, nên phương án này cũng đúng một phần. | vừa |
| dk:c4:126 | Ở Pác Bó, Bác Hồ làm việc ở đâu? | Ở Pác Bó, buổi tối Bác Hồ nghỉ ở đâu? | Bài giảng p13b1 nói Bác ngủ trong hang, làm việc trên bàn đá bên bờ suối; câu cũ lại bảo làm việc trong hang. | vừa |
| dk:c4:140 | Nhạc sĩ Phạm Tuyên viết ngay trong ngày 30/4/1975. | Nhạc sĩ Phạm Tuyên viết đêm 28/4/1975, chiều 30/4 bài hát vang lên trên đài phát thanh. | Sai ngày: ông viết xong từ 21 giờ 30 đến 23 giờ đêm 28/4/1975, Đài Tiếng nói Việt Nam phát chiều 30/4 (VietnamPlus dẫn lời nhạc sĩ). | nặng |
| dk:c4:140 | ra đời vào dịp nào? | mừng sự kiện nào? | Bài viết trước ngày giải phóng hai ngày nên hỏi bài hát mừng sự kiện gì thì chắc hơn. | vừa |
| dk:c4:148 | Kim Đồng là đội viên đầu tiên. | anh Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc, tổ chức đi trước của Đội. | Theo dặn của bố: Kim Đồng là đội trưởng đầu tiên của Đội Nhi đồng cứu quốc (bài p13b1), chỗ này ghi khác. | nặng |
| dk:f:2 | Từ nhà Lý đến nay, Thăng Long – Hà Nội là trung tâm của đất nước. | Nhà Lý, nhà Trần, nhà Lê, nhà Mạc đều đóng đô ở Thăng Long, nay là Hà Nội. | Thời Tây Sơn, nhà Nguyễn kinh đô ở Phú Xuân (Huế), như câu dk:f:7, dk:f:33 đã ghi, nên “từ nhà Lý đến nay” là sai. | vừa |
| dk:f:22 | vị vua nào là phụ nữ duy nhất? | vị nữ hoàng nào nhường ngôi cho chồng? | Trưng Trắc cũng là phụ nữ làm vua (bài p02b2 dạy Trưng Vương), nên “phụ nữ duy nhất” là sai. | nặng |
| dk:f:22 | Lý Chiêu Hoàng là nữ hoàng duy nhất. | Lý Chiêu Hoàng nhường ngôi cho chồng là Trần Cảnh năm 1226. | Theo câu hỏi mới. | vừa |
| dk:f:39 | 938 (ra Cổ Loa), 1802 (vào Huế) | 938 (ra Thăng Long), 1802 (vào Tây Đô) | Phương án cũ gần như đúng: Ngô Quyền đóng đô Cổ Loa sau trận 938, năm 1802 nhà Nguyễn đóng đô ở Huế (p11b1). | vừa |
| dk:f:43 | Bạch Đằng 938, Như Nguyệt 1077, Rạch Gầm – Xoài Mút 1785 | Bạch Đằng 938, Bạch Đằng 1288, Rạch Gầm – Xoài Mút 1785 | Như Nguyệt là trận giữ phòng tuyến trên bờ rồi vượt sông đánh trại giặc, bài p04b3 cũng dạy là phòng tuyến, không phải thuỷ chiến. | nặng |
| dk:f:43 | Bạch Đằng, Như Nguyệt (phòng tuyến trên sông), Rạch Gầm – Xoài Mút đều gắn với sông. | Ngô Quyền, Trần Hưng Đạo thắng trên sông Bạch Đằng; Nguyễn Huệ thắng trên sông Tiền. | Theo đáp án mới. | vừa |

### `lichsu-dk.js`: chữ viết, phương án lộ (131)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| dk:c1:0 | Thủy Tinh | Thuỷ Tinh | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:3 | Thủy lấy | Thuỷ lấy | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:20 | thể hiện tài giỏi của người Việt cổ | cho thấy người Việt cổ đúc đồng rất giỏi | Câu chưa đúng ngữ pháp. | nhẹ |
| dk:c1:26 | người Khmer | người Khơ-me | Tên theo bài giảng: Khơ-me. | nhẹ |
| dk:c1:47 | thủy chiến | thuỷ chiến | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:47 | thủy triều và | thuỷ triều và | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:47 | thủy triều | thuỷ triều | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:53 | Thủy Tinh cho | Thuỷ Tinh cho | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:53 | Thủy Tinh | Thuỷ Tinh | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:59 | ở cửa sông Hát Môn. | ở Hát Môn, tức cửa sông Hát. | “Hát Môn” đã nghĩa là cửa sông Hát, không có sông tên Hát Môn. | nhẹ |
| dk:c1:59 | Nưa (Thanh Hóa | Nưa (Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:59 | Thanh Hóa | Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:66 | Thanh Hóa | Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:67 | Thanh Hóa | Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:74 | Thanh Hóa | Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:77 | Bộ trưởng, Thứ trưởng | Thái thú, Thứ sử | Chức danh hiện đại, lộ hẳn là sai; thay bằng chức quan đô hộ như p01b1:8. | nhẹ |
| dk:c1:77 | Thái úy | Thái uý | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:79 | thủy và | thuỷ và | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:79 | thủy lợi | thuỷ lợi | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:82 | hóa người | hoá người | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:82 | văn hóa | văn hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:82 | hóa, nhưng | hoá, nhưng | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:90 | Dời đô sang một nước khác | Dời đô trở lại Cổ Loa | Phương án cũ vô lí, lộ hẳn. | nhẹ |
| dk:c1:95 | thủy triều | thuỷ triều | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | Văn hóa Phục Hưng | Văn hoá Đồng Nai | Phục Hưng là phong trào văn hoá châu Âu, lộ hẳn; thay bằng một văn hoá khảo cổ ở Nam Bộ. | nhẹ |
| dk:c1:107 | hóa nào | hoá nào | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | o: ['Văn hóa Đông Sơn | o: ['Văn hoá Đông Sơn | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | hóa Sa | hoá Sa | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | hóa Óc | hoá Óc | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | hóa Đông | hoá Đông | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:107 | Champa | Chăm-pa | Tên theo bài giảng: Chăm-pa. | nhẹ |
| dk:c1:108 | o: ['Champa | o: ['Chăm-pa | Tên theo bài giảng: Chăm-pa. | nhẹ |
| dk:c1:108 | Champa | Chăm-pa | Tên theo bài giảng: Chăm-pa. | nhẹ |
| dk:c1:109 | hóa Óc | hoá Óc | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:119 | Hóa, Nghệ | Hoá, Nghệ | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:120 | hóa hoàn | hoá hoàn | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:121 | Tướng giặc viết thư mời đánh ở đó | Ở đó đã có sẵn thành lớn của Ngô Quyền | Phương án cũ buồn cười, lộ hẳn ở lớp 6, 7. | nhẹ |
| dk:c1:121 | Thủy triều | Thuỷ triều | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:121 | thủy triều | thuỷ triều | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:123 | Lạc Long Quân thuộc nòi rồng, Âu Cơ thuộc giống tiên. | Lạc Long Quân là con trai thần Long Nữ nên thuộc nòi rồng, Âu Cơ thuộc giống tiên. | Giải thích cũ không nhắc tới Long Nữ, không giải đúng câu hỏi. | nhẹ |
| dk:c1:125 | Gióng ở làng Phù Đổng (Gia Lâm, Hà Nội), nay có hội Gióng. | Làng Gióng là tên quen gọi của làng Phù Đổng (Hà Nội), nay có hội Gióng. | Đáp án là làng Gióng mà giải thích chỉ nói Phù Đổng, trẻ không hiểu là một nơi. | nhẹ |
| dk:c1:134 | Thủy là con trai | Thuỷ là con trai | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:134 | Thủy là | Thuỷ là | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:138 | o: ['Thanh Hóa | o: ['Thanh Hoá | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:138 | Hóa, khởi | Hoá, khởi | Chính tả theo SGK: dấu thanh đặt ở âm chính (oá, uỷ). | nhẹ |
| dk:c1:143 | vua Hùng | Vua Hùng | Viết hoa thống nhất. | nhẹ |
| dk:c2:10 | tòa thành đá rất kiên cố tên là gì?', o: ['Thành Tây Đô', 'Thành Cổ Loa', 'Hoàng thành Thăng Long', 'Kinh thành Huế'], g: 'Thành Tây Đô ở Thanh Hóa | toà thành đá rất kiên cố tên là gì?', o: ['Thành Tây Đô', 'Thành Cổ Loa', 'Hoàng thành Thăng Long', 'Kinh thành Huế'], g: 'Thành Tây Đô ở Thanh Hoá | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:13 | Hóa | Hoá | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:15 | 'Lê Lợi', 'Nguyễn Trãi' | 'Nguyễn Chích', 'Nguyễn Trãi' | Câu hỏi đã nêu “đóng giả Lê Lợi” nên phương án Lê Lợi vô lí. | nhẹ |
| dk:c2:16 | Thủy | Thuỷ | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:26 | hòa | hoà | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:27 | hòa | hoà | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:28 | lũy | luỹ | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:35 | thủy | thuỷ | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:62 | nghĩa là niềm vui lớn | nghĩa là mong đất nước yên vui | Thống nhất với bài giảng p06b1 và câu dk:c2:41 (“yên vui”). | nhẹ |
| dk:c2:63 | Hóa)', 'Tây Sơn (Bình Định)', 'Hoa Lư (Ninh Bình)', 'Mê Linh'], g: 'Khởi nghĩa Lam Sơn bắt đầu ở núi rừng Lam Sơn, Thanh Hóa | Hoá)', 'Tây Sơn (Bình Định)', 'Hoa Lư (Ninh Bình)', 'Mê Linh'], g: 'Khởi nghĩa Lam Sơn bắt đầu ở núi rừng Lam Sơn, Thanh Hoá | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:68 | Lục tỉnh Nam Kỳ | Lục tỉnh Nam Kì | Chính tả SGK, như bài giảng. | nhẹ |
| dk:c2:77 | Hòa | Hoà | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:78 | Thời vua Lý Thánh Tông đổi tên nước thành Đại Việt. | Năm 1054, vua Lý Thánh Tông đổi tên nước từ Đại Cồ Việt thành Đại Việt. | Giải thích chỉ lặp lại câu hỏi. | nhẹ |
| dk:c2:80 | 'Chiếm hết đất đai để mở rộng nước ta', 'Vua Tống viết thư mời sang đánh' | 'Để chiếm đất đai, mở rộng nước ta', 'Để trả thù cho nhà Tiền Lê' | “Vua Tống viết thư mời sang đánh” buồn cười, lộ hẳn; sửa cho các phương án cùng kiểu “Để…”. | nhẹ |
| dk:c2:81 | hòa', 'Đánh chiếm kinh đô nhà Tống', 'Đầu hàng quân Tống', 'Dời đô về Hoa Lư'], g: 'Lý Thường Kiệt giảng hòa để quân Tống rút về, giữ tình hòa | hoà', 'Đánh chiếm kinh đô nhà Tống', 'Đầu hàng quân Tống', 'Dời đô về Hoa Lư'], g: 'Lý Thường Kiệt giảng hoà để quân Tống rút về, giữ tình hoà | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:91 | hòa | hoà | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:97 | hóa | hoá | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:118 | thủy | thuỷ | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:140 | Thủy | Thuỷ | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c2:141 | hóa | hoá | Chính tả: đặt dấu thanh theo SGK (hoà, hoá, toà, thuỷ, luỹ). | nhẹ |
| dk:c3:5 | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| dk:c3:13 | Hỏa | Hoả | Chính tả, tên gọi thống nhất với bài giảng: Hỏa → Hoả. | nhẹ |
| dk:c3:15 | Cần Vương kêu gọi đánh Pháp là ai?', o: ['Vua Hàm Nghi', 'Vua Gia Long', 'Vua Quang Trung', 'Vua Bảo Đại'], g: 'Tôn Thất Thuyết đưa vua Hàm Nghi ra Tân Sở, ra chiếu Cần Vương | Cần vương kêu gọi đánh Pháp là ai?', o: ['Vua Hàm Nghi', 'Vua Gia Long', 'Vua Quang Trung', 'Vua Bảo Đại'], g: 'Tôn Thất Thuyết đưa vua Hàm Nghi ra Tân Sở, ra chiếu Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:22 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:23 | xóa | xoá | Chính tả, tên gọi thống nhất với bài giảng: xóa → xoá. | nhẹ |
| dk:c3:28 | Cần Vương nghĩa là gì?', o: ['Giúp vua đánh Pháp', 'Giúp dân trồng lúa', 'Học chữ Quốc ngữ', 'Đi buôn bán xa'], g: '“Cần Vương | Cần vương nghĩa là gì?', o: ['Giúp vua đánh Pháp', 'Giúp dân trồng lúa', 'Học chữ Quốc ngữ', 'Đi buôn bán xa'], g: '“Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:35 | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| dk:c3:38 | Cần Vương được ban ra năm nào?', o: ['Năm 1885', 'Năm 1858', 'Năm 1884', 'Năm 1913'], g: 'Sau cuộc phản công ở kinh thành Huế (7/1885), vua Hàm Nghi ra chiếu Cần Vương | Cần vương được ban ra năm nào?', o: ['Năm 1885', 'Năm 1858', 'Năm 1884', 'Năm 1913'], g: 'Sau cuộc phản công ở kinh thành Huế (7/1885), vua Hàm Nghi ra chiếu Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:43 | hóa | hoá | Chính tả, tên gọi thống nhất với bài giảng: hóa → hoá. | nhẹ |
| dk:c3:47 | Kinh Kỳ | Kinh Kì | Chính tả, tên gọi thống nhất với bài giảng: Kinh Kỳ → Kinh Kì. | nhẹ |
| dk:c3:49 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:59 | Cửu Đỉnh ở Huế là gì?', o: ['Chín chiếc vạc đồng lớn', 'Chín ngọn núi quanh kinh thành', 'Chín con sông', 'Chín ngôi chùa'], g: 'Cửu Đỉnh | Cửu đỉnh ở Huế là gì?', o: ['Chín chiếc vạc đồng lớn', 'Chín ngọn núi quanh kinh thành', 'Chín con sông', 'Chín ngôi chùa'], g: 'Cửu đỉnh | Chính tả, tên gọi thống nhất với bài giảng: Cửu Đỉnh → Cửu đỉnh. | nhẹ |
| dk:c3:62 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:64 | Cần Vương cùng vua Hàm Nghi?', o: ['Tôn Thất Thuyết', 'Phan Bội Châu', 'Hoàng Hoa Thám', 'Trương Định'], g: 'Tôn Thất Thuyết phò vua Hàm Nghi ra Tân Sở, ban chiếu Cần Vương | Cần vương cùng vua Hàm Nghi?', o: ['Tôn Thất Thuyết', 'Phan Bội Châu', 'Hoàng Hoa Thám', 'Trương Định'], g: 'Tôn Thất Thuyết phò vua Hàm Nghi ra Tân Sở, ban chiếu Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:65 | Đông Du)?', o: ['Nước Nhật', 'Nước Pháp', 'Nước Mỹ', 'Nước Anh'], g: 'Phong trào Đông Du | Đông du)?', o: ['Nước Nhật', 'Nước Pháp', 'Nước Mỹ', 'Nước Anh'], g: 'Phong trào Đông du | Chính tả, tên gọi thống nhất với bài giảng: Đông Du → Đông du. | nhẹ |
| dk:c3:67 | 'Khoảng 10 tuổi', 'Khoảng 50 tuổi', 'Khoảng 70 tuổi' | 'Khoảng 12 tuổi', 'Khoảng 35 tuổi', 'Khoảng 45 tuổi' | 10, 50, 70 tuổi quá lộ. | nhẹ |
| dk:c3:69 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:72 | Cần Vương | Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:83 | Cần Vương | Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:97 | xóa | xoá | Chính tả, tên gọi thống nhất với bài giảng: xóa → xoá. | nhẹ |
| dk:c3:103 | Nam Kỳ', 'Ba tỉnh miền Tây Nam Kỳ', 'Toàn bộ Bắc Kỳ | Nam Kì', 'Ba tỉnh miền Tây Nam Kì', 'Toàn bộ Bắc Kì | Chính tả, tên gọi thống nhất với bài giảng: Bắc Kỳ → Bắc Kì, Nam Kỳ → Nam Kì. | nhẹ |
| dk:c3:104 | Bắc Kỳ | Bắc Kì | Chính tả, tên gọi thống nhất với bài giảng: Bắc Kỳ → Bắc Kì. | nhẹ |
| dk:c3:106 | Cần Vương | Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:107 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:109 | Đông Du diễn ra trong khoảng thời gian nào?', o: ['1905 – 1909', '1885 – 1896', '1911 – 1920', '1930 – 1931'], g: 'Đông Du | Đông du diễn ra trong khoảng thời gian nào?', o: ['1905 – 1909', '1885 – 1896', '1911 – 1920', '1930 – 1931'], g: 'Đông du | Chính tả, tên gọi thống nhất với bài giảng: Đông Du → Đông du. | nhẹ |
| dk:c3:113 | Cần Vương?', o: ['Do vua Gia Long phát động', 'Hưởng ứng chiếu của vua Hàm Nghi', 'Có khởi nghĩa Hương Khê, Ba Đình, Bãi Sậy', 'Do văn thân, sĩ phu yêu nước lãnh đạo'], g: 'Chiếu Cần Vương | Cần vương?', o: ['Do vua Gia Long phát động', 'Hưởng ứng chiếu của vua Hàm Nghi', 'Có khởi nghĩa Hương Khê, Ba Đình, Bãi Sậy', 'Do văn thân, sĩ phu yêu nước lãnh đạo'], g: 'Chiếu Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:115 | Cần Vương → Bác ra đi tìm đường cứu nước', 'Hiệp ước 1862 → Pháp đánh Đà Nẵng → Bác ra đi tìm đường cứu nước → chiếu Cần Vương', 'Chiếu Cần Vương → Pháp đánh Đà Nẵng → Hiệp ước 1862 → Bác ra đi tìm đường cứu nước', 'Pháp đánh Đà Nẵng → chiếu Cần Vương | Cần vương → Bác ra đi tìm đường cứu nước', 'Hiệp ước 1862 → Pháp đánh Đà Nẵng → Bác ra đi tìm đường cứu nước → chiếu Cần vương', 'Chiếu Cần vương → Pháp đánh Đà Nẵng → Hiệp ước 1862 → Bác ra đi tìm đường cứu nước', 'Pháp đánh Đà Nẵng → chiếu Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:117 | tỏa | toả | Chính tả, tên gọi thống nhất với bài giảng: tỏa → toả. | nhẹ |
| dk:c3:118 | Cần Vương | Cần vương | Chính tả, tên gọi thống nhất với bài giảng: Cần Vương → Cần vương. | nhẹ |
| dk:c3:120 | Hóa | Hoá | Chính tả, tên gọi thống nhất với bài giảng: Hóa → Hoá. | nhẹ |
| dk:c3:127 | Nguyễn Thiếp được mời làm Viện trưởng Sùng chính viện, dịch sách ra chữ Nôm. | Nguyễn Thiếp (La Sơn Phu Tử) đứng đầu viện Sùng chính, lo dịch sách ra chữ Nôm. | Thống nhất tên viện Sùng chính với p10b2:doan9. | nhẹ |
| dk:c3:140 | Duy Tân', 'Mặt trận Việt Minh', 'Đội Giải phóng quân', 'Hội Tao Đàn'], g: 'Hội Duy Tân tổ chức phong trào Đông Du | Duy tân', 'Mặt trận Việt Minh', 'Đội Giải phóng quân', 'Hội Tao Đàn'], g: 'Hội Duy tân tổ chức phong trào Đông du | Chính tả, tên gọi thống nhất với bài giảng: Duy Tân → Duy tân, Đông Du → Đông du. | nhẹ |
| dk:c4:9 | hòa', 'Đại Nam của vua Minh Mạng', 'Đại Cồ Việt của vua Đinh', 'Văn Lang'], g: 'Nước Việt Nam Dân chủ Cộng hòa, nay là Cộng hòa | hoà', 'Đại Nam của vua Minh Mạng', 'Đại Cồ Việt của vua Đinh', 'Văn Lang'], g: 'Nước Việt Nam Dân chủ Cộng hoà, nay là Cộng hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:19 | B-52 | B52 | Thống nhất cách viết B52 trong ba tệp. | nhẹ |
| dk:c4:23 | hóa | hoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:31 | Hòa | Hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:32 | ký | kí | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:45 | ký | kí | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:46 | ký | kí | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:51 | Pác Bó ở Hà Quảng, Cao Bằng | Pác Bó ở xã Trường Hà, Cao Bằng | Từ 1 – 7 – 2025 không còn huyện Hà Quảng; Pác Bó thuộc xã Trường Hà, tỉnh Cao Bằng (VietNamNet). | nhẹ |
| dk:c4:58 | hỏa | hoả | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:65 | tỏa | toả | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:69 | hòa xã hội chủ nghĩa Việt Nam', 'Đại Việt của nhà Lý và nhà Trần', 'Đại Nam của nhà Nguyễn', 'Vạn Xuân của Lý Nam Đế'], g: 'Năm 1976 nước ta mang tên Cộng hòa | hoà xã hội chủ nghĩa Việt Nam', 'Đại Việt của nhà Lý và nhà Trần', 'Đại Nam của nhà Nguyễn', 'Vạn Xuân của Lý Nam Đế'], g: 'Năm 1976 nước ta mang tên Cộng hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:72 | thủy điện lớn được xây trên sông Đà sau chiến tranh là nhà máy nào?', o: ['Thủy điện Hòa Bình', 'Thủy điện Trị An', 'Thủy điện Thác Bà', 'Thủy điện I-a-ly'], g: 'Thủy điện Hòa | thuỷ điện lớn được xây trên sông Đà sau chiến tranh là nhà máy nào?', o: ['Thuỷ điện Hoà Bình', 'Thuỷ điện Trị An', 'Thuỷ điện Thác Bà', 'Thuỷ điện I-a-ly'], g: 'Thuỷ điện Hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:74 | Hòa', 'Đà Nẵng', 'Quảng Ninh', 'Kiên Giang'], g: 'Trường Sa thuộc Khánh Hòa; | Hoà', 'Đà Nẵng', 'Quảng Ninh', 'Kiên Giang'], g: 'Trường Sa thuộc Khánh Hoà; | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:75 | Hòa | Hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:82 | hòa | hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:88 | hòa | hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:93 | 'Phong trào Cần Vương', 'Phong trào Đông Du' | 'Phong trào Cần vương', 'Phong trào Đông du' | Viết hoa thống nhất với bài giảng (Cần vương, Đông du). | nhẹ |
| dk:c4:98 | xóa | xoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:100 | Ra chiếu Cần Vương | Ra chiếu Cần vương | Viết hoa thống nhất với bài giảng. | nhẹ |
| dk:c4:102 | Nam Kỳ khởi nghĩa | Nam Kì khởi nghĩa | Chính tả SGK; bài giảng viết Trung Kì. | nhẹ |
| dk:c4:117 | hòa xã hội chủ nghĩa Việt Nam năm nào?', o: ['Năm 1976', 'Năm 1975', 'Năm 1986', 'Năm 1945'], g: 'Tháng 7/1976 Quốc hội khóa | hoà xã hội chủ nghĩa Việt Nam năm nào?', o: ['Năm 1976', 'Năm 1975', 'Năm 1986', 'Năm 1945'], g: 'Tháng 7/1976 Quốc hội khoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:119 | hóa | hoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:120 | hòa | hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:126 | Bác làm việc bên bàn đá chông chênh. | Ban ngày, Bác làm việc bên bàn đá cạnh bờ suối. | Khớp câu hỏi mới và bài giảng. | nhẹ |
| dk:c4:137 | hòa!” | hoà!” | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:141 | tòa | toà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:c4:144 | hòa | hoà | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:f:9 | Hóa | Hoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:f:10 | Kỷ Dậu | Kỉ Dậu | Chính tả SGK (kỉ, kì, kí), thống nhất với câu người lớn p10b2:n2. | nhẹ |
| dk:f:11 | Thủy Tinh'], g: 'Cổ Loa là thành của An Dương Vương, gắn với nỏ thần và Mị Châu – Trọng Thủy. | Thuỷ Tinh'], g: 'Cổ Loa là thành của An Dương Vương, gắn với nỏ thần và Mị Châu – Trọng Thuỷ. | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:f:23 | hóa | hoá | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:f:39 | Hóa). | Hoá). | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
| dk:f:43 | thủy | thuỷ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |

### `lichsu-nl.js`: sai, mập mờ (1)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| nl:p05b2:doan2 | **Trần Quốc Toản** khi ấy 16 tuổi, vì còn nhỏ nên không được dự bàn việc nước, | Trước đó, tại hội nghị **Bình Than** năm 1282, **Trần Quốc Toản** 16 tuổi, vì còn nhỏ nên không được dự bàn việc nước, | “Khi ấy” nối theo đoạn Diên Hồng đầu năm 1285 là sai: chuyện quả cam ở hội nghị Bình Than năm 1282 (Toàn thư). | nặng |

### `lichsu-nl.js`: chữ viết, phương án lộ (1)

| Mã câu | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|
| p15b2:n0 | Ngụy | Nguỵ | Chính tả SGK, thống nhất với bài giảng (hoà, thuỷ, uỷ, kí…). | nhẹ |
