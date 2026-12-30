/* ================================================================
   🖼️🗺️ TRANH VÀ BẢN ĐỒ CHO TỪNG BÀI LỊCH SỬ (lichsu.html đọc tệp này cùng bando.js)
   - Tranh: img/ls/<mã bài>.webp (800×450); t = lời dưới tranh.
   - noi: các nơi trong bài, [tên, ghi chú tỉnh (có thể ''), việc xảy ra ở đó, mức, vĩ độ, kinh độ].
     Mức như lichsu-data.js: 1 lớp 1–2, 2 lớp 3–5, 3 lớp 6–7. Tên tỉnh theo SGK, kèm tỉnh ngày nay nếu đã đổi (từ 7/2025).
   - di: đường đi (nét đứt), [mức, [[vĩ, kinh]…], có mũi tên 1/0, tên đường]; khung: 'bac' = luôn vẽ cả miền Bắc.
   Bài không có noi ở mức của con thì không hiện bản đồ. Mọi bản đồ đều có Hoàng Sa, Trường Sa.
   ================================================================ */
window.LS_TR = {
p01b1: { t: 'Vua Hùng bên chiếc trống đồng, giữa người dân Văn Lang.', khung: 'bac', noi: [
  ['Phong Châu', 'Phú Thọ', 'kinh đô nước Văn Lang, nay có Đền Hùng', 1, 21.368, 105.321],
  ['Đông Sơn', 'Thanh Hoá', 'nơi tìm thấy nhiều trống đồng, đồ đồng cổ', 2, 19.838, 105.79]] },
p01b2: { t: 'Người Văn Lang giã gạo, cấy lúa, ở nhà sàn ven sông.', khung: 'bac', noi: [
  ['Sông Hồng', '', 'đất ven sông màu mỡ, người Văn Lang trồng lúa nước', 1, 21.14, 105.62],
  ['Sông Mã', 'Thanh Hoá', 'cũng có nhiều làng của người Văn Lang', 1, 20.03, 105.63],
  ['Sông Cả', 'Nghệ An', 'vùng phía nam của nước Văn Lang', 1, 18.79, 105.28]] },
p01b3: { t: 'Rùa Vàng giúp An Dương Vương xây thành Cổ Loa hình trôn ốc.', khung: 'bac', noi: [
  ['Cổ Loa', 'Đông Anh, Hà Nội', 'kinh đô nước Âu Lạc, thành hình xoáy trôn ốc', 1, 21.114, 105.871],
  ['Phong Châu', 'Phú Thọ', 'kinh đô cũ thời các Vua Hùng', 3, 21.368, 105.321]] },
p02b1: { t: 'Dân ta phải đi tìm ngà voi, ngọc trai để nộp cho quan đô hộ.', khung: 'bac', noi: [
  ['Luy Lâu', 'Bắc Ninh', 'nơi quan đô hộ đóng trong những thế kỉ đầu', 2, 21.036, 106.041],
  ['Tống Bình', 'Hà Nội', 'nơi quan nhà Đường đóng, sau gọi là thành Đại La', 2, 21.035, 105.83]] },
p02b2: { t: 'Hai Bà Trưng cưỡi voi ra trận, nhân dân đi theo rất đông.', khung: 'bac', noi: [
  ['Mê Linh', 'Hà Nội', 'Hai Bà Trưng phất cờ khởi nghĩa', 1, 21.183, 105.721],
  ['Luy Lâu', 'Bắc Ninh', 'Hai Bà Trưng đánh chiếm nơi quan đô hộ đóng', 2, 21.036, 106.041],
  ['Núi Nưa', 'Thanh Hoá', 'Bà Triệu lập căn cứ đánh quân Ngô', 2, 19.72, 105.63],
  ['Hậu Lộc', 'Thanh Hoá', 'có đền thờ Bà Triệu', 2, 19.929, 105.83]] },
p02b3: { t: 'Ban đêm, nghĩa quân Triệu Quang Phục chèo thuyền trong đầm Dạ Trạch.', khung: 'bac', noi: [
  ['Đầm Dạ Trạch', 'Hưng Yên', 'Triệu Quang Phục dựa vào đầm lầy để đánh giặc', 1, 20.85, 105.95],
  ['Đường Lâm', 'Sơn Tây, Hà Nội', 'Phùng Hưng dựng cờ khởi nghĩa', 2, 21.158, 105.475],
  ['Tống Bình', 'Hà Nội', 'Khúc Thừa Dụ giành quyền tự chủ', 2, 21.035, 105.84],
  ['Vạn An', 'Nghệ An', 'Mai Thúc Loan xây thành chống nhà Đường', 3, 18.697, 105.495]] },
p02b4: { t: 'Thuyền giặc mắc cạn trên bãi cọc nhọn ở sông Bạch Đằng.', khung: 'bac', noi: [
  ['Sông Bạch Đằng', 'Hải Phòng, Quảng Ninh', 'Ngô Quyền đóng cọc nhọn, đánh tan quân Nam Hán', 1, 20.92, 106.78],
  ['Đường Lâm', 'Sơn Tây, Hà Nội', 'quê của Ngô Quyền', 1, 21.158, 105.475],
  ['Ái Châu', 'Thanh Hoá', 'từ đây Ngô Quyền kéo quân ra Bắc', 2, 19.85, 105.77],
  ['Cổ Loa', 'Hà Nội', 'Ngô Quyền xưng vương, đóng đô', 3, 21.114, 105.871]] },
p03b1: { t: 'Cậu bé Đinh Bộ Lĩnh cùng các bạn lấy bông lau làm cờ tập trận.', khung: 'bac', noi: [
  ['Hoa Lư', 'Ninh Bình', 'quê Đinh Bộ Lĩnh, sau là kinh đô nước Đại Cồ Việt', 1, 20.285, 105.907]] },
p03b2: { t: 'Thái hậu Dương Vân Nga khoác áo long bào cho Lê Hoàn.', khung: 'bac', noi: [
  ['Hoa Lư', 'Ninh Bình', 'kinh đô, nơi Lê Hoàn lên ngôi vua', 1, 20.285, 105.907],
  ['Sông Bạch Đằng', 'Hải Phòng, Quảng Ninh', 'quân ta đóng cọc chặn thuyền giặc', 2, 20.92, 106.78],
  ['Chi Lăng', 'Lạng Sơn', 'cửa ải trên đường quân bộ nhà Tống kéo sang', 2, 21.583, 106.533]] },
p04b1: { t: 'Thuyền vua đến dưới thành Đại La thì thấy rồng vàng bay lên.', khung: 'bac', noi: [
  ['Hoa Lư', 'Ninh Bình', 'kinh đô cũ, bốn bề là núi', 1, 20.285, 105.907],
  ['Thăng Long', 'Hà Nội', 'kinh đô mới, trước đó tên là Đại La', 1, 21.035, 105.84],
  ['Cổ Pháp', 'Từ Sơn, Bắc Ninh', 'quê của vua Lý Công Uẩn', 2, 21.107, 105.96]],
  di: [[1, [[20.285, 105.907], [20.6, 105.98], [20.85, 105.93], [21.02, 105.86]], 1, 'đường dời đô']] },
p04b2: { t: 'Chùa Một Cột giống như một bông sen nở trên mặt nước.', khung: 'bac', noi: [
  ['Thăng Long', 'Hà Nội', 'có Văn Miếu – Quốc Tử Giám và chùa Một Cột', 1, 21.035, 105.84],
  ['Vân Đồn', 'Quảng Ninh', 'cảng buôn bán với nước ngoài', 3, 20.98, 107.45]] },
p04b3: { t: 'Lý Thường Kiệt chặn giặc ở phòng tuyến sông Như Nguyệt.', khung: 'bac', noi: [
  ['Sông Như Nguyệt', 'sông Cầu, Bắc Ninh', 'phòng tuyến chặn quân Tống', 1, 21.225, 106.03],
  ['Ung Châu', 'Trung Quốc', 'nơi nhà Tống cất lương thảo, vũ khí', 3, 22.82, 108.32],
  ['Khâm Châu, Liêm Châu', 'Trung Quốc', 'quân ta cũng đánh vào đây năm 1075', 3, 21.8, 108.9]] },
p05b1: { t: 'Vua Trần ra tận nơi xem dân đắp đê, bên đồng lúa chín vàng.', khung: 'bac', noi: [
  ['Thăng Long', 'Hà Nội', 'kinh đô của nhà Trần', 1, 21.035, 105.84],
  ['Chí Linh', 'Hải Dương; nay thuộc TP Hải Phòng', 'Chu Văn An về dạy học', 3, 21.108, 106.389],
  ['Yên Tử', 'Quảng Ninh', 'vua Trần Nhân Tông lập Thiền phái Trúc Lâm', 3, 21.161, 106.715],
  ['Vân Đồn', 'Quảng Ninh', 'thuyền buôn nước ngoài ra vào', 3, 20.98, 107.45]] },
p05b2: { t: 'Trần Quốc Toản bóp nát quả cam vì chưa được bàn việc đánh giặc.', khung: 'bac', noi: [
  ['Thăng Long', 'Hà Nội', 'nhà Trần rút ra để giặc đói, rồi quay lại thắng giặc', 1, 21.035, 105.84],
  ['Chương Dương, Hàm Tử', 'Hà Nội, Hưng Yên', 'hai trận thắng lớn bên sông Hồng', 2, 20.84, 105.91],
  ['Vạn Kiếp', 'Hải Dương; nay thuộc TP Hải Phòng', 'một trận thắng lớn nữa của quân ta', 2, 21.15, 106.32],
  ['Vân Đồn', 'Quảng Ninh', 'Trần Khánh Dư đánh tan đoàn thuyền lương', 2, 20.98, 107.45]] },
p05b3: { t: 'Quân dân nhà Trần đóng cọc gỗ xuống lòng sông Bạch Đằng.', khung: 'bac', noi: [
  ['Sông Bạch Đằng', 'Hải Phòng, Quảng Ninh', 'Trần Hưng Đạo đánh tan đoàn thuyền giặc', 1, 20.92, 106.78],
  ['Kiếp Bạc', 'Hải Dương; nay thuộc TP Hải Phòng', 'có đền thờ Trần Hưng Đạo', 2, 21.15, 106.32],
  ['Lạng Sơn', '', 'quân bộ của Thoát Hoan bị chặn đánh tan tác', 2, 21.857, 106.766]] },
p06b1: { t: 'Dựng thành Tây Đô bằng những khối đá rất to.', khung: 'bac', noi: [
  ['Thành Tây Đô', 'Thanh Hoá', 'còn gọi là thành nhà Hồ, xây bằng đá lớn', 1, 20.078, 105.605]] },
p06b2: { t: 'Giặc Minh tràn vào, người dân phải bỏ làng ra đi.', khung: 'bac', noi: [
  ['Thành Đa Bang', 'Ba Vì, Hà Nội', 'nhà Hồ dựa vào đây chặn giặc nhưng không giữ được', 1, 21.235, 105.38]] },
p07b1: { t: 'Lê Lợi phất cờ khởi nghĩa ở vùng rừng núi Lam Sơn.', khung: 'bac', noi: [
  ['Lam Sơn', 'Thanh Hoá', 'Lê Lợi dựng cờ khởi nghĩa', 1, 19.925, 105.405],
  ['Núi Chí Linh', 'Thanh Hoá', 'nghĩa quân bị vây, thiếu ăn mà không nản', 1, 20.08, 105.17],
  ['Nghệ An', '', 'đất rộng người đông, nghĩa quân mạnh lên', 3, 18.7, 105.55],
  ['Tốt Động – Chúc Động', 'Chương Mỹ, Hà Nội', 'thắng lớn năm 1426', 3, 20.88, 105.69],
  ['Đông Quan', 'Hà Nội', 'giặc phải chạy vào cố thủ trong thành', 3, 21.035, 105.84]],
  di: [[3, [[19.925, 105.405], [19.5, 105.2], [19.0, 105.2], [18.7, 105.55], [19.3, 105.7], [20.0, 105.75], [20.5, 105.72], [20.88, 105.69]], 1, 'đường tiến quân']] },
p07b2: { t: 'Rùa Vàng nổi lên đòi lại gươm thần của vua Lê Lợi.', khung: 'bac', noi: [
  ['Ải Chi Lăng', 'Lạng Sơn', 'quân ta mai phục, giết tướng giặc Liễu Thăng', 1, 21.583, 106.533],
  ['Hồ Gươm', 'Hà Nội', 'vua Lê Lợi trả gươm cho Rùa Vàng', 1, 21.03, 105.852],
  ['Xương Giang', 'Bắc Giang; nay thuộc tỉnh Bắc Ninh', 'vây và diệt hết quân cứu viện', 2, 21.291, 106.215]] },
p07b3: { t: 'Người đỗ đạt được cả làng đón rước trở về.', noi: [
  ['Thăng Long', 'Hà Nội', 'kinh đô, có Văn Miếu ghi tên người đỗ tiến sĩ', 1, 21.035, 105.84],
  ['Quảng Nam', 'nay thuộc TP Đà Nẵng', 'vùng đất mới ở phía nam', 3, 15.6, 108.2]] },
p08b1: { t: 'Thợ gốm Chu Đậu vẽ hoa màu lam, thuyền buôn chờ chở hàng đi xa.', khung: 'bac', noi: [
  ['Thăng Long', 'Hà Nội', 'kinh đô nhà Mạc, gọi là Bắc triều', 1, 21.035, 105.84],
  ['Thanh Hoá', '', 'nhà Lê lập lại, gọi là Nam triều', 1, 19.95, 105.5],
  ['Cổ Trai', 'Hải Phòng', 'quê của Mạc Đăng Dung', 1, 20.735, 106.7],
  ['Chu Đậu', 'Hải Dương; nay thuộc TP Hải Phòng', 'làng gốm nổi tiếng', 1, 21.0, 106.33],
  ['Cao Bằng', '', 'con cháu nhà Mạc rút lên đây', 2, 22.666, 106.256]] },
p09b1: { t: 'Phố cảng Hội An tấp nập thuyền buôn bên Chùa Cầu.', noi: [
  ['Sông Gianh', 'Quảng Bình; nay thuộc tỉnh Quảng Trị', 'ranh giới Đàng Ngoài và Đàng Trong', 1, 17.72, 106.44],
  ['Luỹ Thầy', 'Quảng Bình; nay thuộc tỉnh Quảng Trị', 'tường thành dài chống quân Trịnh', 1, 17.46, 106.6],
  ['Hội An', 'Quảng Nam; nay thuộc TP Đà Nẵng', 'phố cảng của Đàng Trong', 1, 15.883, 108.333],
  ['Thăng Long', 'Hà Nội', 'còn gọi là Kẻ Chợ, buôn bán sầm uất', 2, 21.035, 105.84],
  ['Phố Hiến', 'Hưng Yên', 'phố cảng của Đàng Ngoài', 2, 20.66, 106.064]] },
p09b2: { t: 'Người dân Lý Sơn tiễn đội Hoàng Sa ra khơi.', noi: [
  ['Đảo Lý Sơn', 'Quảng Ngãi', 'quê của những người lính Hoàng Sa', 1, 15.372, 109.119],
  ['Quần đảo Hoàng Sa', 'Đà Nẵng', 'đội Hoàng Sa ra khai thác, trông coi mỗi năm', 1, 16.5, 112.0],
  ['Quần đảo Trường Sa', 'Khánh Hoà', 'chúa Nguyễn cũng cho người ra khai thác', 1, 9.9, 113.9],
  ['Cà Mau', '', 'đất nước mở rộng đến tận đây', 1, 8.95, 105.05],
  ['Gia Định', 'nay là Thành phố Hồ Chí Minh', 'Nguyễn Hữu Cảnh lập phủ năm 1698', 2, 10.78, 106.69],
  ['Hà Tiên', 'Kiên Giang; nay thuộc tỉnh An Giang', 'Mạc Cửu khai phá', 2, 10.38, 104.49]] },
p10b1: { t: 'Nguyễn Huệ chỉ huy trận Rạch Gầm – Xoài Mút trên sông Tiền.', noi: [
  ['Tây Sơn', 'Bình Định; nay thuộc tỉnh Gia Lai', 'ba anh em Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ dựng cờ khởi nghĩa', 1, 13.93, 108.9],
  ['Rạch Gầm – Xoài Mút', 'Tiền Giang; nay thuộc tỉnh Đồng Tháp', 'đánh tan quân Xiêm', 1, 10.335, 106.28],
  ['Sông Gianh', 'Quảng Bình; nay thuộc tỉnh Quảng Trị', 'xoá bỏ ranh giới chia cắt đất nước', 2, 17.72, 106.44]] },
p10b2: { t: 'Vua Quang Trung cưỡi voi ra trận, lính khiêng ván quấn rơm ướt.', noi: [
  ['Phú Xuân', 'Huế', 'Nguyễn Huệ lên ngôi vua, lấy hiệu Quang Trung', 1, 16.47, 107.58],
  ['Ngọc Hồi – Đống Đa', 'Hà Nội', 'đánh tan quân Thanh mùng 5 Tết', 1, 20.97, 105.84],
  ['Nghệ An', '', 'dừng lại tuyển thêm quân', 2, 18.676, 105.677]],
  di: [[1, [[16.47, 107.58], [17.1, 106.95], [17.75, 106.4], [18.3, 105.85], [18.676, 105.677], [19.3, 105.72], [19.8, 105.8], [20.25, 105.95], [20.9, 105.87]], 1, 'đường hành quân thần tốc']] },
p11b1: { t: 'Cổng Ngọ Môn của Kinh thành Huế, phía trước là hồ sen.', noi: [
  ['Huế', 'thời ấy gọi là Phú Xuân', 'kinh đô nhà Nguyễn', 1, 16.47, 107.58],
  ['Kim Sơn, Tiền Hải', 'Ninh Bình, Thái Bình; Thái Bình nay thuộc tỉnh Hưng Yên', 'Nguyễn Công Trứ cho lấn biển, lập làng mới', 2, 20.25, 106.3],
  ['Kênh Vĩnh Tế', 'An Giang', 'con kênh đào dài gần 90 cây số', 2, 10.56, 104.85]] },
p12b1: { t: 'Nghĩa quân Nguyễn Trung Trực đốt tàu Pháp trên sông Nhật Tảo.', noi: [
  ['Đà Nẵng', '', 'quân Pháp nổ súng, mở đầu xâm lược nước ta', 1, 16.1, 108.22],
  ['Gò Công', 'Tiền Giang; nay thuộc tỉnh Đồng Tháp', 'Trương Định lãnh đạo nghĩa quân đánh Pháp', 1, 10.365, 106.67],
  ['Sông Nhật Tảo', 'Long An; nay thuộc tỉnh Tây Ninh', 'Nguyễn Trung Trực đốt tàu Pháp', 1, 10.53, 106.5],
  ['Hà Nội', '', 'quân dân hai lần chống Pháp giữ thành', 2, 21.035, 105.84]] },
p12b2: { t: 'Vua Hàm Nghi lên vùng núi, kêu gọi nhân dân cứu nước.', noi: [
  ['Huế', '', 'vua Hàm Nghi rời kinh thành lên vùng núi', 1, 16.47, 107.58],
  ['Yên Thế', 'Bắc Giang; nay thuộc tỉnh Bắc Ninh', 'Hoàng Hoa Thám đánh Pháp', 1, 21.477, 106.127],
  ['Tân Sở', 'Quảng Trị', 'căn cứ của vua Hàm Nghi', 2, 16.78, 106.95],
  ['Hương Khê', 'Hà Tĩnh', 'Phan Đình Phùng khởi nghĩa hơn 10 năm', 2, 18.176, 105.702],
  ['Ba Đình', 'Thanh Hoá', 'có cuộc khởi nghĩa Ba Đình', 2, 20.01, 105.95]] },
p12b3: { t: 'Chàng thanh niên Nguyễn Tất Thành lên tàu ở bến Nhà Rồng.', noi: [
  ['Bến Nhà Rồng', 'Sài Gòn; nay là Thành phố Hồ Chí Minh', 'Bác Hồ lên tàu ra đi tìm đường cứu nước', 1, 10.768, 106.707],
  ['Hà Nội', '', 'có trường Đông Kinh nghĩa thục', 2, 21.035, 105.84],
  ['Quảng Châu', 'Trung Quốc', 'Nguyễn Ái Quốc mở lớp dạy cán bộ', 3, 23.13, 113.26]] },
p13b1: { t: 'Bàn đá bên suối ở Pác Bó, nơi Bác Hồ ngồi làm việc.', khung: 'bac', noi: [
  ['Pác Bó', 'Cao Bằng', 'Bác Hồ về nước, sống và làm việc trong hang', 1, 22.95, 106.05],
  ['Nghệ An, Hà Tĩnh', '', 'nhân dân lập Xô viết Nghệ – Tĩnh', 2, 18.6, 105.68],
  ['Phay Khắt, Nà Ngần', 'Cao Bằng', 'hai trận thắng đầu tiên của Đội Việt Nam Tuyên truyền Giải phóng quân', 3, 22.595, 106.0]] },
p13b2: { t: 'Quảng trường Ba Đình rợp cờ đỏ sao vàng trong ngày Độc lập.', noi: [
  ['Hà Nội', '', 'giành chính quyền; Bác Hồ đọc Tuyên ngôn Độc lập', 1, 21.035, 105.84],
  ['Tân Trào', 'Tuyên Quang', 'họp bàn, quyết định Tổng khởi nghĩa', 2, 21.777, 105.468],
  ['Huế', '', 'giành chính quyền ngày 23 – 8', 2, 16.47, 107.58],
  ['Sài Gòn', 'nay là Thành phố Hồ Chí Minh', 'giành chính quyền ngày 25 – 8', 2, 10.777, 106.695]] },
p14b1: { t: 'Chiến sĩ Hà Nội canh gác sau bức chắn xếp bằng tủ, giường.', khung: 'bac', noi: [
  ['Hà Nội', '', 'nổ súng mở đầu cuộc kháng chiến', 1, 21.035, 105.84],
  ['Việt Bắc', '', 'chiến khu của ta ở vùng rừng núi phía Bắc', 2, 22.15, 105.75],
  ['Sông Lô', '', 'quân ta chặn đánh giặc trên sông', 2, 21.65, 105.18],
  ['Đông Khê', 'Cao Bằng', 'Bác Hồ ra tận mặt trận', 2, 22.424, 106.44]] },
p14b2: { t: 'Bộ đội kéo pháo, dân công đẩy xe thồ lên Điện Biên Phủ.', khung: 'bac', noi: [
  ['Điện Biên Phủ', 'Điện Biên', 'chiến thắng “lừng lẫy năm châu”', 1, 21.386, 103.017],
  ['Mường Pồn', 'Điện Biên', 'anh Bế Văn Đàn lấy thân mình làm giá súng', 2, 21.56, 103.03]] },
p15b1: { t: 'Đoàn xe vượt Trường Sơn, các cô thanh niên xung phong vẫy chào.', noi: [
  ['Sông Bến Hải', 'Quảng Trị', 'ranh giới tạm thời giữa hai miền Nam, Bắc', 1, 17.004, 107.051],
  ['Ngã ba Đồng Lộc', 'Hà Tĩnh', 'mười cô gái san lấp hố bom cho xe qua', 1, 18.384, 105.73],
  ['Bến Tre', 'nay thuộc tỉnh Vĩnh Long', 'phong trào Đồng khởi, có “đội quân tóc dài”', 2, 10.13, 106.34],
  ['Củ Chi', 'Thành phố Hồ Chí Minh', 'địa đạo dài hơn 200 km dưới lòng đất', 3, 11.1, 106.48],
  ['Vạn Tường', 'Quảng Ngãi', 'mở đầu phong trào “tìm Mỹ mà đánh”', 3, 15.336, 108.834]],
  di: [[1, [[19.05, 105.2], [18.3, 105.5], [17.6, 106.0], [16.9, 106.65], [16.2, 107.2], [15.4, 107.65], [14.6, 107.7], [13.6, 107.65], [12.6, 107.55], [11.85, 106.65]], 0, 'đường Trường Sơn']] },
p15b2: { t: 'Xe tăng tiến vào Dinh Độc Lập, nhân dân vui mừng chào đón.', noi: [
  ['Hà Nội, Hải Phòng', '', 'đánh thắng máy bay B52 trong 12 ngày đêm', 1, 20.98, 106.2],
  ['Sài Gòn', 'nay là Thành phố Hồ Chí Minh', 'giải phóng ngày 30 – 4 – 1975', 1, 10.777, 106.695],
  ['Buôn Ma Thuột', 'Đắk Lắk', 'trận mở màn chiến dịch Tây Nguyên', 2, 12.667, 108.04],
  ['Huế, Đà Nẵng', '', 'chiến dịch giải phóng thứ hai', 2, 16.27, 107.9]] },
p16b1: { t: 'Thời bao cấp, mọi người xếp hàng từ sáng sớm để mua gạo.' },
p16b2: { t: 'Các bạn nhỏ và chú bộ đội hải quân trên một hòn đảo ở Trường Sa.', noi: [
  ['Quần đảo Hoàng Sa', 'Đà Nẵng', 'là của Việt Nam', 1, 16.5, 112.0],
  ['Quần đảo Trường Sa', 'Khánh Hoà', 'là của Việt Nam, có trường học, chùa, đèn biển', 1, 9.9, 113.9],
  ['Nhà giàn DK1', '', 'bộ đội hải quân canh giữ biển quanh năm', 1, 7.85, 110.4],
  ['Vịnh Hạ Long', 'Quảng Ninh', 'di sản thế giới', 2, 20.9, 107.15],
  ['Tràng An', 'Ninh Bình', 'di sản thế giới', 2, 20.257, 105.896],
  ['Cố đô Huế', '', 'di sản thế giới', 2, 16.47, 107.58],
  ['Hội An, Mỹ Sơn', 'Quảng Nam; nay thuộc TP Đà Nẵng', 'di sản thế giới', 2, 15.83, 108.25],
  ['Đảo Gạc Ma', 'Trường Sa', '64 chiến sĩ hải quân hi sinh để giữ đảo', 3, 9.715, 114.287]] }
};
