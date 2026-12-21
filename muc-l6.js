/* ===== 🪜 LỚP 6: CÂU MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO TỪNG BÀI (lop6.html, khối "các mức của bài") =====
   MUC6_DATA[<mã bài>] = {2: [hàm], 3: [hàm]}; mỗi hàm trả một câu dạng lớp 6: {t:'i', q, a (số / chữ / mảng chữ), e, h} gõ đáp án,
   {t:'m', q, o:[lựa chọn], a: số thứ tự đúng, e} chọn, {t:'t', q, a: true/false, e} đúng sai. Dùng ri, pick, shuffle, fmt của lop6.html.
   Chỉ nối thêm bài, thêm hàm vào cuối mảng. 21/12/2026: Toán bài 20 (tuần 16), Ngữ văn Bài 5 phần Tiếng Việt. */
(function () {
  var D = window.MUC6_DATA = window.MUC6_DATA || {};
  function num(q, a, e, h) { return { t: 'i', q: q, a: a, e: e, h: h || 'Nhập một số' }; }
  function ch(q, right, wrong, e) { var o = shuffle([right].concat(wrong)); return { t: 'm', q: q, o: o, a: o.indexOf(right), e: e }; }
  function vn(x) { return String(Math.round(x * 100) / 100).replace('.', ','); }

  /* ---------- Toán · Bài 20. Chu vi và diện tích của một số tứ giác đã học ---------- */
  function t20_fence() { var a = ri(12, 30), b = ri(6, a - 2), c = ri(2, 4), p = 2 * (a + b) - c;
    return num('Một mảnh vườn hình chữ nhật dài ' + a + ' m, rộng ' + b + ' m. Người ta rào xung quanh vườn, chừa một lối vào rộng ' + c + ' m. Hàng rào dài bao nhiêu mét?', p, 'Chu vi: 2 × (' + a + ' + ' + b + ') = ' + (2 * (a + b)) + ' m. Bỏ lối vào: ' + (2 * (a + b)) + ' − ' + c + ' = ' + p + ' m.'); }
  function t20_tile() { var a = ri(3, 8), b = ri(3, 6), n = a * b * 4;
    return num('Nền phòng hình chữ nhật dài ' + a + ' m, rộng ' + b + ' m được lát bằng gạch hình vuông cạnh 50 cm. Cần bao nhiêu viên gạch (coi như không có mạch vữa)?', n, 'Diện tích nền: ' + a + ' × ' + b + ' = ' + (a * b) + ' m². Một viên: 0,5 × 0,5 = 0,25 m². Số viên: ' + (a * b) + ' : 0,25 = ' + n + '.'); }
  function t20_rhombus() { var d1 = 2 * ri(3, 12), d2 = 2 * ri(2, 10);
    return num('Một hình thoi có hai đường chéo dài ' + d1 + ' cm và ' + d2 + ' cm. Tính diện tích hình thoi (cm²).', d1 * d2 / 2, 'S = (d₁ × d₂) : 2 = ' + d1 + ' × ' + d2 + ' : 2 = ' + (d1 * d2 / 2) + ' cm².'); }
  function t20_paraH() { var a = ri(6, 20), h = ri(3, 12), s = a * h;
    return num('Một hình bình hành có diện tích ' + s + ' cm² và độ dài đáy ' + a + ' cm. Chiều cao tương ứng với đáy đó dài bao nhiêu xăng-ti-mét?', h, 'S = đáy × chiều cao nên chiều cao = S : đáy = ' + s + ' : ' + a + ' = ' + h + ' cm.'); }
  function t20_trap() { var a = ri(8, 20), b = ri(3, a - 2), h = 2 * ri(2, 8), s = (a + b) * h / 2;
    return num('Một mảnh đất hình thang có hai đáy dài ' + a + ' m và ' + b + ' m, chiều cao ' + h + ' m. Tính diện tích mảnh đất (m²).', s, 'S = (a + b) × h : 2 = (' + a + ' + ' + b + ') × ' + h + ' : 2 = ' + s + ' m².'); }
  function t20_sqP() { var a = ri(4, 25), p = 4 * a;
    return num('Một hình vuông có chu vi ' + p + ' cm. Tính diện tích hình vuông đó (cm²).', a * a, 'Cạnh: ' + p + ' : 4 = ' + a + ' cm. Diện tích: ' + a + ' × ' + a + ' = ' + (a * a) + ' cm².'); }
  function t20_tf() { var k = ri(0, 2);
    var Q = [['Hai hình chữ nhật có chu vi bằng nhau thì diện tích cũng bằng nhau.', false, 'Sai. Ví dụ 6 × 2 và 4 × 4 đều có chu vi 16 nhưng diện tích 12 và 16.'],
      ['Diện tích hình thoi bằng nửa tích hai đường chéo.', true, 'Đúng: S = (d₁ × d₂) : 2.'],
      ['Muốn tính diện tích hình bình hành, ta nhân hai cạnh kề nhau.', false, 'Sai. Diện tích hình bình hành = độ dài đáy × chiều cao tương ứng (không phải cạnh bên).']][k];
    return { t: 't', q: Q[0], a: Q[1], e: Q[2] }; }
  function t20_yield() { var a = 2 * ri(5, 15), b = 2 * ri(2, 4), h = 2 * ri(4, 10), k = ri(2, 5), s = (a + b) * h / 2;
    return num('Thửa ruộng hình thang có hai đáy ' + a + ' m và ' + b + ' m, chiều cao ' + h + ' m. Cứ 1 m² thu được ' + k + ' kg rau. Cả thửa ruộng thu được bao nhiêu ki-lô-gam rau?', s * k, 'Diện tích: (' + a + ' + ' + b + ') × ' + h + ' : 2 = ' + s + ' m². Số rau: ' + s + ' × ' + k + ' = ' + (s * k) + ' kg.'); }
  function t20_rectP() { var w = ri(4, 15), d = ri(2, 10), l = w + d, p = 2 * (l + w);
    return num('Một hình chữ nhật có chu vi ' + p + ' cm, chiều dài hơn chiều rộng ' + d + ' cm. Tính diện tích hình chữ nhật (cm²).', l * w, 'Nửa chu vi: ' + (p / 2) + ' cm. Chiều rộng: (' + (p / 2) + ' − ' + d + ') : 2 = ' + w + ' cm; chiều dài: ' + l + ' cm. Diện tích: ' + l + ' × ' + w + ' = ' + (l * w) + ' cm².'); }
  function t20_frame() { var a = ri(30, 60), x = ri(15, a - 10), y = ri(10, a - 10);
    return num('Một khung tranh hình vuông cạnh ' + a + ' cm, ở giữa dán một bức ảnh hình chữ nhật ' + x + ' cm × ' + y + ' cm. Phần khung còn trống có diện tích bao nhiêu cm²?', a * a - x * y, 'Khung: ' + a + ' × ' + a + ' = ' + (a * a) + ' cm². Ảnh: ' + x + ' × ' + y + ' = ' + (x * y) + ' cm². Còn lại: ' + (a * a - x * y) + ' cm².'); }
  function t20_grow() { var w = ri(4, 12), d = ri(2, 6);
    return num('Nếu tăng chiều dài một hình chữ nhật thêm ' + d + ' m (giữ nguyên chiều rộng) thì diện tích tăng thêm ' + (w * d) + ' m². Chiều rộng hình chữ nhật là bao nhiêu mét?', w, 'Phần tăng thêm là hình chữ nhật ' + d + ' m × chiều rộng. Chiều rộng = ' + (w * d) + ' : ' + d + ' = ' + w + ' m.'); }
  function t20_cmp() { var a = ri(5, 12), h = ri(3, a - 1), side = ri(h + 1, 14), sP = a * h, sW = 2 * (a + side);
    return ch('Hình bình hành có đáy ' + a + ' cm, cạnh bên ' + side + ' cm, chiều cao ứng với đáy là ' + h + ' cm. Chu vi và diện tích của nó là:', 'Chu vi ' + sW + ' cm; diện tích ' + sP + ' cm²',
      ['Chu vi ' + sW + ' cm; diện tích ' + (a * side) + ' cm²', 'Chu vi ' + (2 * (a + h)) + ' cm; diện tích ' + sP + ' cm²', 'Chu vi ' + (a + side) + ' cm; diện tích ' + (sP / 2) + ' cm²'],
      'Chu vi = 2 × (' + a + ' + ' + side + ') = ' + sW + ' cm. Diện tích = đáy × chiều cao = ' + a + ' × ' + h + ' = ' + sP + ' cm² (không nhân với cạnh bên).'); }
  D.t20 = { 2: [t20_fence, t20_tile, t20_rhombus, t20_paraH, t20_trap, t20_sqP, t20_tf], 3: [t20_yield, t20_rectP, t20_frame, t20_grow, t20_cmp] };

  /* ---------- Ngữ văn · Bài 5, phần Tiếng Việt: dấu ngoặc kép, biện pháp tu từ ---------- */
  var NK = [['Bác Hồ dặn: “Các cháu phải chăm học, chăm làm.”', 'Đánh dấu lời dẫn trực tiếp'],
    ['Em vừa đọc xong truyện “Bài học đường đời đầu tiên” của Tô Hoài.', 'Đánh dấu tên tác phẩm'],
    ['Cậu ấy “chăm chỉ” đến mức sáng nào cũng ngủ quên trong giờ học.', 'Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt (mỉa mai)'],
    ['Bà con gọi chiếc thuyền nhỏ ấy là “con ngựa của sông nước”.', 'Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt (cách gọi riêng)'],
    ['Cô giáo nói: “Hôm nay chúng ta học bài mới.”', 'Đánh dấu lời dẫn trực tiếp'],
    ['Bài thơ “Đêm nay Bác không ngủ” rất cảm động.', 'Đánh dấu tên tác phẩm']];
  var NK_ALL = ['Đánh dấu lời dẫn trực tiếp', 'Đánh dấu tên tác phẩm', 'Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt (mỉa mai)', 'Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt (cách gọi riêng)'];
  function v5_nk() { var x = pick(NK); return ch('Dấu ngoặc kép trong câu sau dùng để làm gì?<br><i>' + x[0] + '</i>', x[1], NK_ALL.filter(function (y) { return y !== x[1]; }), 'Trong câu này, dấu ngoặc kép dùng để: ' + x[1].toLowerCase() + '.'); }
  var TT = [['Mặt trời xuống biển như hòn lửa.', 'So sánh', 'Mặt trời được so sánh với “hòn lửa” qua từ “như”.'],
    ['Ông trăng tròn sáng tỏ soi rõ sân nhà em.', 'Nhân hoá', 'Gọi trăng là “ông” như gọi người.'],
    ['Về thăm nhà Bác làng Sen, có hàng râm bụt thắp lên lửa hồng.', 'Ẩn dụ', '“Thắp lên lửa hồng” chỉ hoa râm bụt đỏ rực (dựa trên nét giống nhau).'],
    ['Cả lớp cười ồ lên khi nghe câu chuyện.', 'Hoán dụ', '“Cả lớp” chỉ các bạn học sinh trong lớp (lấy nơi chốn chỉ người).'],
    ['Học, học nữa, học mãi.', 'Điệp ngữ', 'Từ “học” được nhắc lại để nhấn mạnh.'],
    ['Những ngôi sao thức ngoài kia, chẳng bằng mẹ đã thức vì chúng con.', 'So sánh', 'So sánh không ngang bằng (“chẳng bằng”) giữa sao thức và mẹ thức.'],
    ['Cây dừa sải tay bơi giữa trời xanh.', 'Nhân hoá', 'Cây dừa được tả bằng hành động của người: “sải tay bơi”.'],
    ['Áo chàm đưa buổi phân li.', 'Hoán dụ', '“Áo chàm” chỉ người dân Việt Bắc (lấy trang phục chỉ người).']];
  var TT_ALL = ['So sánh', 'Nhân hoá', 'Ẩn dụ', 'Hoán dụ', 'Điệp ngữ'];
  function v5_tt() { var x = pick(TT); return ch('Câu sau dùng biện pháp tu từ nào nổi bật nhất?<br><i>' + x[0] + '</i>', x[1], shuffle(TT_ALL.filter(function (y) { return y !== x[1]; })).slice(0, 3), x[2]); }
  function v5_tf() { var Q = [['Dấu ngoặc kép chỉ được dùng để đánh dấu lời nói trực tiếp của nhân vật.', false, 'Sai. Dấu ngoặc kép còn dùng đánh dấu tên tác phẩm, từ ngữ hiểu theo nghĩa đặc biệt.'],
      ['Nhân hoá là gọi hoặc tả con vật, cây cối, đồ vật bằng những từ ngữ vốn dùng cho người.', true, 'Đúng, đó là khái niệm nhân hoá.'],
      ['Ẩn dụ dựa trên nét tương đồng, còn hoán dụ dựa trên quan hệ gần gũi giữa hai sự vật.', true, 'Đúng. Ẩn dụ: giống nhau; hoán dụ: gần gũi (bộ phận – toàn thể, vật chứa – vật bị chứa…).'],
      ['Trong câu “Thuyền về có nhớ bến chăng”, “thuyền” và “bến” là hoán dụ.', false, 'Sai. Đây là ẩn dụ: “thuyền” chỉ người đi, “bến” chỉ người ở lại, dựa trên nét giống nhau.']][ri(0, 3)];
    return { t: 't', q: Q[0], a: Q[1], e: Q[2] }; }
  var NH = [['Chị gió đi qua cánh đồng, vuốt ve những bông lúa.', ['chị', 'vuốt ve'], 'chị'], ['Bác mặt trời đạp xe qua đỉnh núi.', ['bác', 'đạp xe'], 'bác'], ['Những chú gà con đang tung tăng đi học.', ['đi học', 'tung tăng'], 'đi học']];
  function v5_nhGo() { var x = pick(NH); return { t: 'i', q: 'Gõ một từ ngữ trong câu sau giúp em nhận ra phép nhân hoá:<br><i>' + x[0] + '</i>', a: x[1], e: 'Các từ ngữ vốn dùng cho người: ' + x[1].map(function (w) { return '“' + w + '”'; }).join(', ') + '.', h: 'Gõ từ ngữ, ví dụ: ' + x[2].charAt(0) + '…' }; }
  var HQ = [['Ngoài thềm rơi cái lá đa / Tiếng rơi rất mỏng như là rơi nghiêng.', 'Gợi âm thanh rất khẽ, cho thấy không gian đêm yên tĩnh', ['Cho thấy lá đa rất to và nặng', 'Kể lại việc lá đa rơi xuống đất', 'Nói về mùa thu có nhiều gió to']],
    ['Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng.', 'Ca ngợi em bé là nguồn sống, niềm hạnh phúc lớn lao của mẹ', ['Nói rằng em bé nóng như mặt trời', 'Tả cảnh mặt trời mọc trên đồi bắp', 'Cho biết mẹ địu em khi trời nắng']],
    ['Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm.', 'Khẳng định sức lao động của con người làm ra mọi của cải', ['Tả bàn tay to khoẻ của người nông dân', 'Kể chuyện biến sỏi đá thành cơm', 'Khuyên mọi người rửa tay sạch sẽ']]];
  function v5_hq() { var x = pick(HQ); return ch('Biện pháp tu từ trong câu thơ sau có tác dụng gì?<br><i>' + x[0] + '</i>', x[1], x[2], 'Tác dụng: ' + x[1].charAt(0).toLowerCase() + x[1].slice(1) + '.'); }
  var DU = [['Thầy giáo hỏi: Em đã làm bài tập chưa?', 'Thầy giáo hỏi: “Em đã làm bài tập chưa?”'], ['Mẹ dặn em: Con nhớ mang áo mưa nhé!', 'Mẹ dặn em: “Con nhớ mang áo mưa nhé!”'], ['Em rất thích bài thơ Lượm của Tố Hữu.', 'Em rất thích bài thơ “Lượm” của Tố Hữu.']];
  function v5_dat() { var x = pick(DU), w1 = x[1].replace(/“([^”]+)”/, function (m, a) { var p = a.split(' '); return p.length > 2 ? p[0] + ' “' + p.slice(1).join(' ') + '”' : '“' + a + '”…'; }); return ch('Chọn cách đặt dấu ngoặc kép đúng cho câu:<br><i>' + x[0] + '</i>', x[1], [w1, x[0].replace(/^([^:]*)/, '“$1”'), x[0]].filter(function (y) { return y !== x[1]; }).slice(0, 3), 'Viết đúng: ' + x[1]); }
  D.v5t = { 2: [v5_nk, v5_tt, v5_tf, v5_nhGo], 3: [v5_hq, v5_dat, v5_tt, v5_nhGo] };
})();
