/* ===== 🪜 LỚP 6: CÂU MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO TỪNG BÀI (lop6.html, khối "các mức của bài") =====
   MUC6_DATA[<mã bài>] = {2: [hàm], 3: [hàm]}; mỗi hàm trả một câu dạng lớp 6: {t:'i', q, a (số / chữ / mảng chữ), e, h} gõ đáp án,
   {t:'m', q, o:[lựa chọn], a: số thứ tự đúng, e} chọn, {t:'t', q, a: true/false, e} đúng sai, {t:'s', q, o:[các việc đúng thứ tự], a: chữ, e} sắp xếp; one: 1 chỉ hiện cách gõ đầu tiên. Dùng ri, pick, shuffle, fmt của lop6.html.
   Chỉ nối thêm bài, thêm hàm vào cuối mảng. 21/12/2026: Toán bài 20 (tuần 16), Ngữ văn Bài 5 phần Tiếng Việt. Toán bài 1–19 và câu có hình của bài 20–22: muc-l6b.js. */
(function () {
  var D = window.MUC6_DATA = window.MUC6_DATA || {};
  function num(q, a, e, h) { return { t: 'i', q: q, a: a, e: e, h: h || 'Nhập một số' }; }
  function ch(q, right, wrong, e) { var o = shuffle([right].concat(wrong)); return { t: 'm', q: q, o: o, a: o.indexOf(right), e: e }; }
  function vn(x) { return String(Math.round(x * 100) / 100).replace('.', ','); }

  /* ---------- Toán · Bài 20. Chu vi và diện tích của một số tứ giác đã học ---------- */
  function t20_fence() { var a = ri(12, 30), b = ri(6, a - 2), c = ri(2, 4), p = 2 * (a + b) - c;
    return num('Một mảnh vườn hình chữ nhật dài ' + a + ' m, rộng ' + b + ' m. Người ta rào xung quanh vườn, chừa một lối vào rộng ' + c + ' m. Hàng rào dài bao nhiêu mét?', p, 'Chu vi: 2 × (' + a + ' + ' + b + ') = ' + (2 * (a + b)) + ' m. Bỏ lối vào: ' + (2 * (a + b)) + ' − ' + c + ' = ' + p + ' m.'); }
  function t20_tile() { var b = ri(3, 6), a = b + ri(1, 4), n = a * b * 4;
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
    return num('Thửa ruộng hình thang có hai đáy ' + a + ' m và ' + b + ' m, chiều cao ' + h + ' m. Cứ 1 m² thu được ' + k + ' kg rau. Cả thửa ruộng thu được bao nhiêu ki-lô-gam rau?', s * k, 'Diện tích: (' + a + ' + ' + b + ') × ' + h + ' : 2 = ' + s + ' m². Số rau: ' + s + ' × ' + k + ' = ' + fmt(s * k) + ' kg.'); }
  function t20_rectP() { var w = ri(4, 15), d = ri(2, 10), l = w + d, p = 2 * (l + w);
    return num('Một hình chữ nhật có chu vi ' + p + ' cm, chiều dài hơn chiều rộng ' + d + ' cm. Tính diện tích hình chữ nhật (cm²).', l * w, 'Nửa chu vi: ' + (p / 2) + ' cm. Chiều rộng: (' + (p / 2) + ' − ' + d + ') : 2 = ' + w + ' cm; chiều dài: ' + l + ' cm. Diện tích: ' + l + ' × ' + w + ' = ' + (l * w) + ' cm².'); }
  function t20_frame() { var a = ri(30, 60), x = ri(15, a - 10), y = ri(10, a - 10);
    return num('Một khung tranh hình vuông cạnh ' + a + ' cm, ở giữa dán một bức ảnh hình chữ nhật ' + x + ' cm × ' + y + ' cm. Phần khung còn trống có diện tích bao nhiêu cm²?', a * a - x * y, 'Khung: ' + a + ' × ' + a + ' = ' + fmt(a * a) + ' cm². Ảnh: ' + x + ' × ' + y + ' = ' + fmt(x * y) + ' cm². Còn lại: ' + fmt(a * a - x * y) + ' cm².'); }
  function t20_grow() { var w = ri(4, 12), d = ri(2, 6);
    return num('Nếu tăng chiều dài một hình chữ nhật thêm ' + d + ' m (giữ nguyên chiều rộng) thì diện tích tăng thêm ' + (w * d) + ' m². Chiều rộng hình chữ nhật là bao nhiêu mét?', w, 'Phần tăng thêm là hình chữ nhật ' + d + ' m × chiều rộng. Chiều rộng = ' + (w * d) + ' : ' + d + ' = ' + w + ' m.'); }
  function t20_cmp() { var a = ri(5, 12), h = ri(3, a - 1), side = ri(h + 1, 14), sP = a * h, sW = 2 * (a + side);
    return ch('Hình bình hành có đáy ' + a + ' cm, cạnh bên ' + side + ' cm, chiều cao ứng với đáy là ' + h + ' cm. Chu vi và diện tích của nó là:', 'Chu vi ' + sW + ' cm; diện tích ' + sP + ' cm²',
      ['Chu vi ' + sW + ' cm; diện tích ' + (a * side) + ' cm²', 'Chu vi ' + (2 * (a + h)) + ' cm; diện tích ' + sP + ' cm²', 'Chu vi ' + (a + side) + ' cm; diện tích ' + vn(sP / 2) + ' cm²'],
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
  var NH = [['Chị gió đi qua cánh đồng, vuốt ve những bông lúa.', ['chị', 'vuốt ve'], 'chị'], ['Bác mặt trời đạp xe qua đỉnh núi.', ['bác', 'đạp xe'], 'bác'], ['Những chú gà con đang tung tăng đi học.', ['đi học', 'chú', 'tung tăng'], 'đi học']];
  function v5_nhGo() { var x = pick(NH); return { t: 'i', q: 'Gõ một từ ngữ trong câu sau giúp em nhận ra phép nhân hoá:<br><i>' + x[0] + '</i>', a: x[1], e: 'Các từ ngữ vốn dùng cho người: ' + x[1].map(function (w) { return '“' + w + '”'; }).join(', ') + '.', h: 'Gõ từ ngữ, ví dụ: ' + x[2].charAt(0) + '…' }; }
  var HQ = [['Ngoài thềm rơi cái lá đa / Tiếng rơi rất mỏng như là rơi nghiêng.', 'Gợi âm thanh rất khẽ, cho thấy không gian đêm yên tĩnh', ['Cho thấy lá đa rất to và nặng', 'Kể lại việc lá đa rơi xuống đất', 'Nói về mùa thu có nhiều gió to']],
    ['Mặt trời của bắp thì nằm trên đồi / Mặt trời của mẹ, em nằm trên lưng.', 'Ca ngợi em bé là nguồn sống, niềm hạnh phúc lớn lao của mẹ', ['Nói rằng em bé nóng như mặt trời', 'Tả cảnh mặt trời mọc trên đồi bắp', 'Cho biết mẹ địu em khi trời nắng']],
    ['Bàn tay ta làm nên tất cả / Có sức người sỏi đá cũng thành cơm.', 'Khẳng định sức lao động của con người làm ra mọi của cải', ['Tả bàn tay to khoẻ của người nông dân', 'Kể chuyện biến sỏi đá thành cơm', 'Khuyên mọi người rửa tay sạch sẽ']]];
  function v5_hq() { var x = pick(HQ); return ch('Biện pháp tu từ trong câu thơ sau có tác dụng gì?<br><i>' + x[0] + '</i>', x[1], x[2], 'Tác dụng: ' + x[1].charAt(0).toLowerCase() + x[1].slice(1) + '.'); }
  var DU = [['Thầy giáo hỏi: Em đã làm bài tập chưa?', 'Thầy giáo hỏi: “Em đã làm bài tập chưa?”'], ['Mẹ dặn em: Con nhớ mang áo mưa nhé!', 'Mẹ dặn em: “Con nhớ mang áo mưa nhé!”'], ['Em rất thích bài thơ Lượm của Tố Hữu.', 'Em rất thích bài thơ “Lượm” của Tố Hữu.']];
  function v5_dat() { var x = pick(DU), w1 = x[1].replace(/“([^”]+)”/, function (m, a) { var p = a.split(' '); return p.length > 2 ? p[0] + ' “' + p.slice(1).join(' ') + '”' : '“' + a + '”…'; }); return ch('Chọn cách đặt dấu ngoặc kép đúng cho câu:<br><i>' + x[0] + '</i>', x[1], [w1, x[0].replace(/^([^:]*)/, '“$1”'), x[0]].filter(function (y) { return y !== x[1]; }).slice(0, 3), 'Viết đúng: ' + x[1]); }
  D.v5t = { 2: [v5_nk, v5_tt, v5_tf, v5_nhGo], 3: [v5_hq, v5_dat, v5_tt, v5_nhGo] };

  /* ---------- Toán · Bài 21, 22. Hình có trục đối xứng, hình có tâm đối xứng ---------- */
  var AX = [['hình vuông', 4], ['hình chữ nhật (không phải hình vuông)', 2], ['hình thoi (không phải hình vuông)', 2], ['tam giác đều', 3], ['lục giác đều', 6], ['hình thang cân', 1], ['hình bình hành (không phải hình chữ nhật, hình thoi)', 0]];
  var L_AX = 'AHIMOTUVWXY'.split(''), L_NOAX = 'FGJLNPRSZ'.split(''), L_CT = 'HINOSXZ'.split(''), L_NOCT = 'AFGJLMPRTUVWY'.split('');
  function letters(yes, no) { var k = ri(2, 5), a = sample2(yes, k), b = sample2(no, 6 - k); return { l: shuffle(a.concat(b)), k: k, yes: a }; }
  function sample2(a, n) { return shuffle(a).slice(0, n); }
  function t21_axes() { var x = pick(AX); return num('Hình ' + x[0].replace(/^hình /, '') + ' có bao nhiêu trục đối xứng?', x[1], x[0].charAt(0).toUpperCase() + x[0].slice(1) + ' có ' + x[1] + ' trục đối xứng.'); }
  function t21_let() { var z = letters(L_AX, L_NOAX);
    return num('Trong các chữ cái in hoa <b>' + z.l.join(', ') + '</b>, có bao nhiêu chữ cái có trục đối xứng?', z.k, 'Các chữ có trục đối xứng: ' + z.yes.join(', ') + ' (' + z.k + ' chữ).'); }
  function t21_mirror() { var d = ri(2, 9); return num('Trên giấy kẻ ô vuông, điểm A cách trục đối xứng d một khoảng ' + d + ' ô. Điểm A′ đối xứng với A qua d. Đoạn AA′ dài bao nhiêu ô?', 2 * d, 'A′ cũng cách d ' + d + ' ô, ở phía bên kia, nên AA′ = ' + d + ' + ' + d + ' = ' + (2 * d) + ' ô.'); }
  function t21_fold() { var a = 2 * ri(5, 15), b = ri(4, a / 2 + 3);
    return num('Tờ giấy hình chữ nhật dài ' + a + ' cm, rộng ' + b + ' cm. Gấp đôi tờ giấy theo trục đối xứng song song với chiều rộng (hai nửa chồng khít lên nhau). Hình mới nhận được có chu vi bao nhiêu xăng-ti-mét?', a + 2 * b, 'Gấp đôi thì chiều dài còn ' + a + ' : 2 = ' + (a / 2) + ' cm, chiều rộng vẫn ' + b + ' cm. Chu vi: 2 × (' + (a / 2) + ' + ' + b + ') = ' + (a + 2 * b) + ' cm.'); }
  function t21_sum() { var x = sample2(AX.slice(0, 6), 2); return num('Tổng số trục đối xứng của ' + x[0][0] + ' và ' + x[1][0] + ' là bao nhiêu?', x[0][1] + x[1][1], x[0][0] + ': ' + x[0][1] + ' trục; ' + x[1][0] + ': ' + x[1][1] + ' trục. Tổng: ' + (x[0][1] + x[1][1]) + '.'); }
  function t21_tf() { var Q = pick([['Hình bình hành nào cũng có trục đối xứng.', false, 'Sai. Hình bình hành thông thường (không phải hình chữ nhật, hình thoi) không có trục đối xứng.'], ['Đường thẳng đi qua trung điểm hai đáy của hình thang cân là trục đối xứng của nó.', true, 'Đúng. Hình thang cân có đúng một trục đối xứng là đường thẳng đó.'], ['Mỗi đường chéo của hình thoi là một trục đối xứng của hình thoi.', true, 'Đúng. Hình thoi có hai trục đối xứng là hai đường chéo.'], ['Mỗi đường chéo của hình chữ nhật là một trục đối xứng của nó.', false, 'Sai. Hình chữ nhật (không vuông) có hai trục đối xứng là hai đường thẳng đi qua trung điểm các cặp cạnh đối, không phải đường chéo.']]);
    return { t: 't', q: Q[0], a: Q[1], e: Q[2] }; }
  function t22_let() { var z = letters(L_CT, L_NOCT); return num('Trong các chữ cái in hoa <b>' + z.l.join(', ') + '</b>, có bao nhiêu chữ cái có tâm đối xứng?', z.k, 'Các chữ có tâm đối xứng (quay nửa vòng quanh tâm vẫn trùng khít): ' + z.yes.join(', ') + ' (' + z.k + ' chữ).'); }
  var CT = [['hình vuông', 1], ['hình chữ nhật', 1], ['hình thoi', 1], ['hình bình hành', 1], ['lục giác đều', 1], ['tam giác đều', 0], ['hình thang cân', 0]];
  function t22_shapes() { var x = sample2(CT, 5), k = x.filter(function (y) { return y[1]; }).length;
    return num('Trong các hình: <b>' + x.map(function (y) { return y[0]; }).join(', ') + '</b>, có bao nhiêu hình có tâm đối xứng?', k, 'Có tâm đối xứng: ' + x.filter(function (y) { return y[1]; }).map(function (y) { return y[0]; }).join(', ') + '. Tam giác đều và hình thang cân không có tâm đối xứng.'); }
  function t22_mid() { var a = ri(3, 15); return num('Điểm O là tâm đối xứng của đoạn thẳng AB và OA = ' + a + ' cm. Đoạn thẳng AB dài bao nhiêu xăng-ti-mét?', 2 * a, 'Tâm đối xứng của đoạn thẳng là trung điểm: AB = 2 × OA = ' + (2 * a) + ' cm.'); }
  function t22_para() { var c1 = 2 * ri(4, 12), c2 = 2 * ri(3, 10);
    return num('Hình bình hành ABCD có tâm đối xứng O (giao điểm hai đường chéo). Biết AC = ' + c1 + ' cm, BD = ' + c2 + ' cm. Tính OA + OB (cm).', c1 / 2 + c2 / 2, 'O là trung điểm mỗi đường chéo: OA = ' + (c1 / 2) + ' cm, OB = ' + (c2 / 2) + ' cm. OA + OB = ' + (c1 / 2 + c2 / 2) + ' cm.'); }
  function t22_both() { var all = 'AHIMNOSTXZ'.split(''), l = sample2(all, 6), both = l.filter(function (c) { return 'HIOX'.indexOf(c) >= 0; });
    return num('Trong các chữ cái in hoa <b>' + l.join(', ') + '</b>, có bao nhiêu chữ cái <b>vừa có trục đối xứng vừa có tâm đối xứng</b>?', both.length, 'Vừa có trục vừa có tâm đối xứng: ' + (both.join(', ') || 'không có chữ nào') + '. (N, S, Z chỉ có tâm; A, M, T chỉ có trục.)'); }
  D.t21 = { 2: [t21_axes, t21_let, t21_mirror, t21_tf], 3: [t21_fold, t21_sum, t21_let] };
  D.t22 = { 2: [t22_let, t22_shapes, t22_mid, t21_axes], 3: [t22_para, t22_both, t22_shapes] };

  /* ---------- Toán · Bài 23, 24. Phân số bằng nhau, so sánh phân số, hỗn số ---------- */
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function fr(n, d) { return String(n).replace('-', '−') + '/' + d; }
  function cop() { var d, n; do { d = ri(3, 12); n = ri(1, d - 1); } while (gcd(n, d) !== 1); return [n, d]; }
  function t23_fill() { var x = cop(), k = ri(2, 9), up = Math.random() < 0.5;
    return up ? num('Điền số thích hợp: <b>' + fr(x[0], x[1]) + ' = ?/' + (x[1] * k) + '</b>', x[0] * k, 'Mẫu nhân với ' + k + ' thì tử cũng nhân với ' + k + ': ' + x[0] + ' × ' + k + ' = ' + (x[0] * k) + '.')
      : num('Điền số thích hợp: <b>' + fr(x[0] * k, x[1] * k) + ' = ' + x[0] + '/?</b>', x[1], 'Tử chia cho ' + k + ' thì mẫu cũng chia cho ' + k + ': ' + (x[1] * k) + ' : ' + k + ' = ' + x[1] + '.'); }
  function t23_red() { var x = cop(), k = ri(2, 9), neg = Math.random() < 0.3;
    return { t: 'i', q: 'Rút gọn phân số <b>' + fr((neg ? -1 : 1) * x[0] * k, x[1] * k) + '</b> về phân số tối giản.', a: { f: [(neg ? -1 : 1) * x[0], x[1]], r: true }, e: 'Chia cả tử và mẫu cho ƯCLN = ' + k + ': ' + fr((neg ? -1 : 1) * x[0], x[1]) + '.', h: 'Nhập phân số, ví dụ 2/3' }; }
  function t23_neg() { var x = cop();
    return { t: 'i', q: 'Viết phân số <b>' + x[0] + '/(−' + x[1] + ')</b> thành phân số bằng nó có mẫu dương.', a: { f: [-x[0], x[1]] }, e: 'Nhân cả tử và mẫu với −1: ' + x[0] + '/(−' + x[1] + ') = −' + x[0] + '/' + x[1] + '.', h: 'Nhập phân số, ví dụ −2/3' }; }
  function t23_x() { var x = cop(), k = ri(2, 8), y = x[0] * k;
    return num('Tìm số nguyên x, biết <b>x/' + (x[1] * k) + ' = ' + fr(x[0], x[1]) + '</b>.', y, 'Hai phân số bằng nhau: x × ' + x[1] + ' = ' + x[0] + ' × ' + (x[1] * k) + ', nên x = ' + y + '.'); }
  function t23_cross() { var a = ri(2, 9), b = ri(2, 9), k = ri(2, 6), c = a * k, d = b * k, neg = Math.random() < 0.4;
    return num('Tìm số nguyên x, biết <b>' + (neg ? '−' : '') + a + '/' + b + ' = ' + (neg ? '−' : '') + c + '/x</b>.', d, 'Hai phân số bằng nhau khi tích chéo bằng nhau: ' + a + ' × x = ' + b + ' × ' + c + ' = ' + (b * c) + ', nên x = ' + (b * c) + ' : ' + a + ' = ' + d + '.'); }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function t24_lcd() { var b = ri(3, 12), d; do { d = ri(3, 12); } while (d === b); var a, c; do { a = ri(1, b - 1); } while (gcd(a, b) !== 1); do { c = ri(1, d - 1); } while (gcd(c, d) !== 1);
    return num('Quy đồng mẫu hai phân số <b>' + fr(a, b) + '</b> và <b>' + fr(c, d) + '</b>. Mẫu chung nhỏ nhất là bao nhiêu?', lcm(b, d), 'Mẫu chung nhỏ nhất = BCNN(' + b + ', ' + d + ') = ' + lcm(b, d) + '.'); }
  function t24_cmp() { var x, y; do { x = cop(); y = cop(); } while (x[0] * y[1] === y[0] * x[1] || x[1] === y[1]); var big = x[0] * y[1] > y[0] * x[1] ? x : y, m = lcm(x[1], y[1]);
    return { t: 'i', q: 'Phân số nào lớn hơn: <b>' + fr(x[0], x[1]) + '</b> hay <b>' + fr(y[0], y[1]) + '</b>? Nhập phân số lớn hơn.', a: { f: big }, e: 'Quy đồng mẫu ' + m + ': ' + fr(x[0], x[1]) + ' = ' + fr(x[0] * m / x[1], m) + '; ' + fr(y[0], y[1]) + ' = ' + fr(y[0] * m / y[1], m) + '. Phân số lớn hơn là ' + fr(big[0], big[1]) + '.', h: 'Nhập phân số, ví dụ 2/3' }; }
  function t24_toF() { var w = ri(1, 5), x = cop();
    return { t: 'i', q: 'Viết hỗn số <b>' + w + ' ' + fr(x[0], x[1]) + '</b> dưới dạng phân số.', a: { f: [w * x[1] + x[0], x[1]] }, e: w + ' ' + fr(x[0], x[1]) + ' = (' + w + ' × ' + x[1] + ' + ' + x[0] + ')/' + x[1] + ' = ' + fr(w * x[1] + x[0], x[1]) + '.', h: 'Nhập phân số, ví dụ 7/3' }; }
  function t24_toM() { var w = ri(1, 6), x = cop(), n = w * x[1] + x[0];
    return num('Viết phân số <b>' + fr(n, x[1]) + '</b> dưới dạng hỗn số. Phần nguyên là bao nhiêu?', w, n + ' : ' + x[1] + ' = ' + w + ' dư ' + x[0] + ', nên ' + fr(n, x[1]) + ' = ' + w + ' ' + fr(x[0], x[1]) + '. Phần nguyên là ' + w + '.'); }
  function t24_max() { var L = [], g = 0; while (L.length < 3 && g++ < 50) { var x = cop(); if (!L.some(function (y) { return y[0] * x[1] === x[0] * y[1]; })) L.push(x); }
    var big = L.slice().sort(function (p, q) { return q[0] / q[1] - p[0] / p[1]; })[0];
    return { t: 'i', q: 'Trong các phân số <b>' + L.map(function (x) { return fr(x[0], x[1]); }).join(' ; ') + '</b>, phân số nào lớn nhất?', a: { f: big }, e: 'Quy đồng mẫu rồi so sánh tử (hoặc so sánh từng cặp): phân số lớn nhất là ' + fr(big[0], big[1]) + '.', h: 'Nhập phân số, ví dụ 2/3' }; }
  function t24_between() { var x = ri(1, 6), d1 = ri(3, 9), d2 = ri(3, 9), lo = (x - 1) * d1 + ri(1, d1 - 1), hi = x * d2 + ri(1, d2 - 1);
    return num('Tìm số tự nhiên x, biết <b>' + fr(lo, d1) + ' < x < ' + fr(hi, d2) + '</b>.', x, (x > 1 ? fr(lo, d1) + ' = ' + (x - 1) + ' ' + fr(lo - (x - 1) * d1, d1) : fr(lo, d1) + ' bé hơn 1') + ' và ' + fr(hi, d2) + ' = ' + x + ' ' + fr(hi - x * d2, d2) + '. Số tự nhiên duy nhất ở giữa là ' + x + '.'); }
  D.t23 = { 2: [t23_fill, t23_red, t23_neg, t23_fill], 3: [t23_x, t23_cross, t23_red] };
  D.t24 = { 2: [t24_lcd, t24_cmp, t24_toF, t24_toM], 3: [t24_max, t24_between, t24_cmp] };

  /* ---------- Ngữ văn · Bài 6 phần Tiếng Việt: dấu chấm phẩy, nghĩa của từ (yếu tố Hán Việt), thành ngữ ---------- */
  var HV = [['sơn', 'núi', 'giang sơn, sơn cước'], ['thủy', 'nước', 'thủy sản, thủy điện'], ['hỏa', 'lửa', 'hỏa hoạn, hỏa lực'], ['thiên', 'trời', 'thiên thạch, thiên đường'], ['địa', 'đất', 'địa cầu, địa lí'], ['nhân', 'người', 'nhân loại, nhân dân'],
    ['gia', 'nhà', 'gia đình, gia chủ'], ['hải', 'biển', 'hải quân, hải sản'], ['giang', 'sông', 'giang sơn, trường giang'], ['ngư', 'cá', 'ngư dân, ngư trường'], ['bạch', 'trắng', 'bạch mã, bạch tuyết'], ['lâm', 'rừng', 'lâm nghiệp, lâm sản'],
    ['đại', 'lớn', 'đại dương, đại lộ'], ['nguyệt', 'trăng', 'nguyệt thực, nguyệt quế'], ['mã', 'ngựa', 'bạch mã, mã lực'], ['thư', 'sách', 'thư viện, thư tịch']];
  var SYN = { 'nước': ['nước'], 'trời': ['trời'], 'đất': ['đất'], 'người': ['người'], 'nhà': ['nhà'], 'núi': ['núi'], 'lửa': ['lửa'], 'biển': ['biển'], 'sông': ['sông'], 'cá': ['cá'], 'trắng': ['trắng', 'màu trắng'], 'rừng': ['rừng'], 'lớn': ['lớn', 'to'], 'trăng': ['trăng', 'mặt trăng'], 'ngựa': ['ngựa', 'con ngựa'], 'sách': ['sách'] };
  function v6_hv() { var x = pick(HV); return { t: 'i', q: 'Trong các từ <b>' + x[2] + '</b>, yếu tố Hán Việt “<b>' + x[0] + '</b>” có nghĩa là gì? (gõ một từ)', a: SYN[x[1]] || [x[1]], e: '“' + x[0] + '” nghĩa là ' + x[1] + ' (' + x[2] + ').', h: 'Gõ một từ' }; }
  function v6_hv2() { var x = pick(HV); return { t: 'i', q: 'Yếu tố Hán Việt nào có nghĩa là “<b>' + x[1] + '</b>” và có mặt trong các từ ' + x[2].replace(new RegExp(x[0], 'g'), '…') + '?', a: [x[0], x[0].replace('ủy', 'uỷ').replace('ỏa', 'oả')], one: 1, e: '“' + x[0] + '” nghĩa là ' + x[1] + ': ' + x[2] + '.', h: 'Gõ một tiếng' }; }
  var TN = [['Chân cứng đá', 'mềm', 'cứng'], ['Hô mưa gọi', 'gió', 'mưa'], ['Lên thác xuống', 'ghềnh', 'thác'], ['Một nắng hai', 'sương', 'nắng'], ['Mưa thuận gió', 'hòa', 'thuận'], ['Non xanh nước', 'biếc', 'xanh'],
    ['Dời non lấp', 'biển', 'non'], ['Vào sinh ra', 'tử', 'sinh'], ['Chân lấm tay', 'bùn', 'lấm'], ['Đồng cam cộng', 'khổ', 'cam'], ['Uống nước nhớ', 'nguồn', ''], ['Lá lành đùm lá', 'rách', 'lành'], ['Nước chảy đá', 'mòn', ''], ['Ăn quả nhớ kẻ trồng', 'cây', '']];
  function v6_tn() { var x = pick(TN); return { t: 'i', q: 'Điền tiếng còn thiếu để hoàn chỉnh thành ngữ, tục ngữ: <b>' + x[0] + ' …</b>', a: [x[1], x[1].replace('òa', 'oà')].concat(x[1] === 'biển' ? ['bể'] : []), one: 1, e: x[0] + ' ' + x[1] + '.', h: 'Gõ một tiếng' }; }
  function v6_dn() { var L = TN.filter(function (x) { return x[2]; }), x = pick(L); var ws = (x[0] + ' ' + x[1]).split(' ');
    return { t: 'i', q: 'Thành ngữ “<b>' + x[0] + ' ' + x[1] + '</b>” được tạo theo lối đối. Tiếng nào đối với tiếng “<b>' + x[2] + '</b>”?', a: [x[1], x[1].replace('òa', 'oà')], one: 1, e: '“' + x[2] + '” đối với “' + x[1] + '” (' + ws.join(' ') + ').', h: 'Gõ một tiếng' }; }
  var CP = [['Sơn Tinh vẫy tay về phía đông, phía đông nổi cồn bãi; vẫy tay về phía tây, phía tây mọc lên từng dãy núi đồi.', 'Sơn Tinh vẫy tay về phía đông; phía đông nổi cồn bãi, vẫy tay về phía tây; phía tây mọc lên từng dãy núi đồi.', 'Sơn Tinh vẫy tay; về phía đông, phía đông nổi cồn bãi vẫy tay về phía tây, phía tây mọc lên từng dãy núi đồi.'],
    ['Mùa xuân, cây cối đâm chồi nảy lộc; mùa hạ, hoa phượng đỏ rực sân trường.', 'Mùa xuân; cây cối đâm chồi nảy lộc, mùa hạ; hoa phượng đỏ rực sân trường.', 'Mùa xuân, cây cối đâm chồi; nảy lộc, mùa hạ, hoa phượng đỏ rực; sân trường.'],
    ['Gióng vươn vai thành tráng sĩ; tráng sĩ mặc áo giáp, cầm roi, nhảy lên mình ngựa.', 'Gióng vươn vai; thành tráng sĩ, tráng sĩ mặc áo giáp; cầm roi; nhảy lên mình ngựa.', 'Gióng; vươn vai thành tráng sĩ tráng sĩ mặc áo giáp, cầm roi, nhảy; lên mình ngựa.'],
    ['Anh trai em thích bóng đá; chị gái em thích cầu lông; còn em thích bơi lội.', 'Anh trai em; thích bóng đá, chị gái em; thích cầu lông, còn em; thích bơi lội.', 'Anh trai em thích; bóng đá chị gái em thích; cầu lông còn em thích bơi; lội.']];
  function v6_cp() { var x = pick(CP); return ch('Câu nào dùng <b>dấu chấm phẩy</b> đúng?', x[0], x.slice(1), 'Dấu chấm phẩy dùng để ngăn cách các vế (bộ phận) có cấu tạo giống nhau trong câu: ' + x[0]); }
  function v6_cpN() { var x = pick(CP); var n = (x[0].match(/;/g) || []).length; return num('Câu sau có bao nhiêu dấu chấm phẩy ngăn cách các vế có cấu tạo giống nhau?<br><i>' + x[0] + '</i>', n, 'Có ' + n + ' dấu chấm phẩy, ngăn cách ' + (n + 1) + ' vế.'); }
  D.v6t = { 2: [v6_hv, v6_tn, v6_cp, v6_hv], 3: [v6_dn, v6_hv2, v6_tn, v6_cpN] };

  /* ---------- Toán · Bài 25–28. Cộng, trừ, nhân, chia phân số; hai bài toán về phân số; số thập phân (22/12/2026) ---------- */
  function rf(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return [n / g, d / g]; }
  function fx(f) { return f[1] === 1 ? String(f[0]).replace('-', '−') : fr(f[0], f[1]); }
  function fq(q, f, e, h) { return { t: 'i', q: q, a: { f: f, r: true }, e: e, h: h || 'Nhập phân số tối giản, ví dụ 2/3' }; }
  function t25_x() { var a = cop(), b = cop(), neg = Math.random() < 0.4; if (neg) b = [-b[0], b[1]]; var plus = Math.random() < 0.5, r = plus ? rf(b[0] * a[1] - a[0] * b[1], a[1] * b[1]) : rf(b[0] * a[1] + a[0] * b[1], a[1] * b[1]);
    return fq('Tìm x, biết <b>x ' + (plus ? '+ ' : '− ') + fr(a[0], a[1]) + ' = ' + fr(b[0], b[1]) + '</b>.', r, 'x = ' + fr(b[0], b[1]) + (plus ? ' − ' : ' + ') + fr(a[0], a[1]) + ' = ' + fx(r) + '.'); }
  function t25_rest() { var d = pick([6, 8, 10, 12]), a = ri(1, 3), b = ri(1, d - a - 1), r = rf(d - a - b, d);
    return fq('Một bể nước, giờ đầu vòi chảy được <b>' + fr(a, d) + '</b> bể, giờ thứ hai chảy được <b>' + fr(b, d) + '</b> bể. Còn mấy phần bể chưa có nước (bể lúc đầu cạn)?', r, '1 − ' + fr(a, d) + ' − ' + fr(b, d) + ' = ' + fr(d - a - b, d) + (r[1] !== d ? ' = ' + fx(r) : '') + '.'); }
  function t25_nice() { var x = cop(), y = cop(), r = rf(y[0], y[1]);
    return fq('Tính hợp lí: <b>' + fr(-x[0], x[1]) + ' + ' + fr(y[0], y[1]) + ' + ' + fr(x[0], x[1]) + '</b>.', r, 'Nhóm hai số đối nhau: (' + fr(-x[0], x[1]) + ' + ' + fr(x[0], x[1]) + ') + ' + fr(y[0], y[1]) + ' = 0 + ' + fr(y[0], y[1]) + ' = ' + fx(r) + '.'); }
  function t25_nice2() { var x = cop(), k = ri(1, 5), y = cop(); while (y[1] === x[1]) y = cop(); var r = rf(k * y[1] - y[0], y[1]);
    return fq('Tính hợp lí: <b>' + fr(x[0], x[1]) + ' − ' + fr(y[0], y[1]) + ' + ' + fr(k * x[1] - x[0], x[1]) + '</b>.', r, 'Nhóm hai phân số cùng mẫu: ' + fr(x[0], x[1]) + ' + ' + fr(k * x[1] - x[0], x[1]) + ' = ' + k + '; ' + k + ' − ' + fr(y[0], y[1]) + ' = ' + fx(r) + '.'); }
  function t25_sum() { var n = ri(4, 12), r = [n - 1, n], L = [2, 3, 4].map(function (i) { return '1/(' + (i - 1) + ' · ' + i + ')'; });
    return fq('Tính tổng: <b>' + L.join(' + ') + (n > 5 ? ' + … + ' : n === 5 ? ' + ' : '') + (n > 4 ? '1/(' + (n - 1) + ' · ' + n + ')' : '') + '</b>.', r, 'Mỗi số hạng tách thành hiệu: 1/(1 · 2) = 1 − 1/2; 1/(2 · 3) = 1/2 − 1/3; … Cộng lại chỉ còn 1 − 1/' + n + ' = ' + fx(r) + '.'); }
  function t26_x() { var a = cop(), b = cop(), mul = Math.random() < 0.5, r = mul ? rf(b[0] * a[1], b[1] * a[0]) : rf(b[0] * a[0], b[1] * a[1]);
    return fq('Tìm x, biết <b>x ' + (mul ? '· ' : ': ') + fr(a[0], a[1]) + ' = ' + fr(b[0], b[1]) + '</b>.', r, 'x = ' + fr(b[0], b[1]) + (mul ? ' : ' : ' · ') + fr(a[0], a[1]) + ' = ' + fx(r) + '.'); }
  function t26_dist() { var x = cop(), d = ri(5, 11), a = ri(1, d - 1), r = rf(x[0], x[1]);
    return fq('Tính hợp lí: <b>' + fr(x[0], x[1]) + ' · ' + fr(a, d) + ' + ' + fr(x[0], x[1]) + ' · ' + fr(d - a, d) + '</b>.', r, 'Đặt thừa số chung: ' + fr(x[0], x[1]) + ' · (' + fr(a, d) + ' + ' + fr(d - a, d) + ') = ' + fr(x[0], x[1]) + ' · 1 = ' + fx(r) + '.'); }
  function t26_area() { var a = cop(), b = cop(), t; while (a[0] * b[1] === b[0] * a[1]) b = cop(); if (a[0] * b[1] < b[0] * a[1]) { t = a; a = b; b = t; } var r = rf(a[0] * b[0], a[1] * b[1]);
    return fq('Một tấm bìa hình chữ nhật dài <b>' + fr(a[0], a[1]) + '</b> m, rộng <b>' + fr(b[0], b[1]) + '</b> m. Diện tích tấm bìa là bao nhiêu mét vuông?', r, 'Diện tích = dài · rộng = ' + fr(a[0], a[1]) + ' · ' + fr(b[0], b[1]) + ' = ' + fx(r) + ' (m²).'); }
  function t26_order() { var a = cop(), b = cop(), k = ri(2, 5), r = rf(a[0] * b[1] + b[0] * k * a[1], a[1] * b[1]);
    return fq('Tính: <b>' + fr(a[0], a[1]) + ' + ' + fr(b[0], b[1]) + ' · ' + k + '</b>.', r, 'Nhân trước: ' + fr(b[0], b[1]) + ' · ' + k + ' = ' + fr(b[0] * k, b[1]) + '. Rồi cộng: ' + fr(a[0], a[1]) + ' + ' + fr(b[0] * k, b[1]) + ' = ' + fx(r) + '.'); }
  function t27_left() { var x = cop(), k = ri(3, 12), n = x[1] * k;
    return num('Tấm vải dài ' + n + ' m. Người ta đã cắt đi <b>' + fr(x[0], x[1]) + '</b> tấm vải. Tấm vải còn lại dài bao nhiêu mét?', n - x[0] * k, 'Đã cắt: ' + n + ' · ' + fr(x[0], x[1]) + ' = ' + (x[0] * k) + ' m. Còn lại: ' + n + ' − ' + (x[0] * k) + ' = ' + (n - x[0] * k) + ' m.'); }
  function t27_whole() { var x = cop(), k = ri(3, 12), n = x[1] * k;
    return num('Lớp 6A trồng được ' + (x[0] * k) + ' cây, bằng <b>' + fr(x[0], x[1]) + '</b> số cây cả khối trồng. Cả khối trồng được bao nhiêu cây?', n, 'Biết ' + fr(x[0], x[1]) + ' của số đó là ' + (x[0] * k) + ' nên số đó là ' + (x[0] * k) + ' : ' + fr(x[0], x[1]) + ' = ' + n + ' (cây).'); }
  function t27_rest() { var x = cop(), k = ri(3, 10), n = x[1] * k, l = n - x[0] * k;
    return num('Bạn Nam đọc được <b>' + fr(x[0], x[1]) + '</b> quyển sách thì còn lại ' + l + ' trang. Quyển sách có bao nhiêu trang?', n, 'Phần còn lại: 1 − ' + fr(x[0], x[1]) + ' = ' + fr(x[1] - x[0], x[1]) + ' quyển, ứng với ' + l + ' trang. Cả quyển: ' + l + ' : ' + fr(x[1] - x[0], x[1]) + ' = ' + n + ' trang.'); }
  function t27_two() { var b = pick([3, 4, 5]), a = ri(1, b - 1), d = pick([2, 3, 4]), c = ri(1, d - 1), k = ri(2, 6), n = b * d * k, s1 = n * a / b, r1 = n - s1, s2 = r1 * c / d;
    return num('Một cửa hàng có ' + n + ' kg gạo. Buổi sáng bán <b>' + fr(a, b) + '</b> số gạo, buổi chiều bán <b>' + fr(c, d) + '</b> số gạo <b>còn lại</b>. Cuối ngày cửa hàng còn bao nhiêu ki-lô-gam gạo?', r1 - s2, 'Sáng bán ' + s1 + ' kg, còn ' + r1 + ' kg. Chiều bán ' + r1 + ' · ' + fr(c, d) + ' = ' + s2 + ' kg. Còn ' + r1 + ' − ' + s2 + ' = ' + (r1 - s2) + ' kg.'); }
  function dn(x) { return String(x).replace('-', '−').replace('.', ','); }
  function r3(x) { return Math.round(x * 1000) / 1000; }
  function t28_place() { var n = ri(2, 9), m; do { m = ri(1, 99); } while (m % 10 === 0); var v = r3(-(n + m / 1000));
    return { t: 'i', q: 'Viết phân số thập phân <b>−' + (n * 1000 + m) + '/1000</b> dưới dạng số thập phân.', a: v, e: 'Mẫu 1000 có ba chữ số 0 nên phần thập phân có ba chữ số: ' + dn(v) + '.', h: 'Nhập số thập phân, ví dụ −2,5' }; }
  function t28_toF() { var m; do { m = ri(1, 99); } while (m % 10 === 0); var v = r3(m / 100), r = rf(m, 100);
    return fq('Viết số thập phân <b>' + dn(v) + '</b> dưới dạng phân số tối giản.', r, dn(v) + ' = ' + fr(m, 100) + (r[1] !== 100 ? ' = ' + fx(r) : '') + '.'); }
  function t28_max() { var n = ri(1, 9), L = [r3(-(n + 0.5)), r3(-(n + 0.05)), r3(-(n + 0.55)), r3(-(n + 0.505))], up = Math.random() < 0.5, w = up ? r3(-(n + 0.05)) : r3(-(n + 0.55));
    return ch('Số nào <b>' + (up ? 'lớn' : 'nhỏ') + ' nhất</b> trong các số sau?', dn(w), L.filter(function (x) { return x !== w; }).map(dn), 'Với số âm, số nào có số đối nhỏ hơn thì lớn hơn. Sắp xếp: ' + L.slice().sort(function (a, b) { return a - b; }).map(dn).join(' < ') + '.'); }
  function t28_between() { var n = ri(1, 20), a = ri(1, 9), neg = Math.random() < 0.5, x = r3(n + a / 10), v = neg ? -n : n + 1;
    return num(neg ? 'Tìm số nguyên nhỏ nhất lớn hơn <b>−' + dn(x) + '</b>.' : 'Tìm số nguyên nhỏ nhất lớn hơn <b>' + dn(x) + '</b>.', v, neg ? '−' + dn(x) + ' nằm giữa −' + (n + 1) + ' và −' + n + ', nên số cần tìm là −' + n + '.' : dn(x) + ' nằm giữa ' + n + ' và ' + (n + 1) + ', nên số cần tìm là ' + (n + 1) + '.', 'Nhập số nguyên'); }
  function t28_temp() { var a = ri(11, 49) / 10, b = ri(51, 99) / 10;
    return ch('Nhiệt độ lúc 5 giờ sáng ở Mẫu Sơn là −' + dn(a) + ' °C, ở một thành phố khác là −' + dn(b) + ' °C. Khẳng định nào đúng?', 'Mẫu Sơn ấm hơn', ['Thành phố kia ấm hơn', 'Hai nơi lạnh như nhau', 'Không so sánh được'], 'Vì ' + dn(a) + ' < ' + dn(b) + ' nên −' + dn(a) + ' > −' + dn(b) + ': Mẫu Sơn có nhiệt độ cao hơn, tức là ấm hơn.'); }
  D.t25 = { 2: [t25_x, t25_rest, t25_nice, t25_x], 3: [t25_nice2, t25_sum, t25_x, t25_nice2] };
  D.t26 = { 2: [t26_x, t26_area, t26_order, t26_dist], 3: [t26_dist, t26_order, t26_x, t25_nice2] };
  D.t27 = { 2: [t27_left, t27_whole, t27_left, t27_whole], 3: [t27_rest, t27_two, t27_rest, t27_two] };
  D.t28 = { 2: [t28_place, t28_toF, t28_between, t28_temp], 3: [t28_max, t28_between, t28_toF, t28_place] };

  /* ---------- 📖 Ngữ văn, phần Đọc Bài 1–9: Mức 2, 3 soạn tay (22/12/2026) ----------
     Mỗi dòng một câu: ['i', câu hỏi, [các cách gõ đúng], lời giải, gợi ý] gõ từ · ['s', câu hỏi, [các việc theo đúng thứ tự], lời giải] sắp xếp ·
     ['m', câu hỏi, đáp án đúng, [3 đáp án nhiễu], lời giải] · ['t', câu, đúng/sai, lời giải]. Chỉ nối thêm vào cuối từng mảng. */
  function vq(x) { return function () {
    if (x[0] === 'i') return { t: 'i', q: x[1], a: x[2], one: 1, e: x[3], h: x[4] || 'Gõ chữ có dấu' };
    if (x[0] === 's') return { t: 's', q: x[1], o: x[2].slice(), a: x[2].join(' → '), e: x[3] };
    if (x[0] === 't') return { t: 't', q: x[1], a: x[2], e: x[3] };
    return ch(x[1], x[2], x[3], x[4]); }; }
  function V(id, l2, l3) { D[id] = { 2: l2.map(vq), 3: l3.map(vq) }; }

  V('v1d', [
    ['s', 'Sắp xếp các sự việc trong <i>Bài học đường đời đầu tiên</i> theo đúng thứ tự.', ['Dế Mèn khoe thân hình cường tráng', 'Dế Mèn sang chơi, chê hang của Dế Choắt', 'Dế Mèn trêu chị Cốc rồi chui vào hang', 'Chị Cốc mổ Dế Choắt', 'Dế Mèn đứng lặng trước mộ Dế Choắt'], 'Mèn kiêu căng → coi thường Choắt → trêu chị Cốc → Choắt chết oan → Mèn ân hận.'],
    ['i', 'Con vật nào đã mổ Dế Choắt vì tưởng Choắt trêu mình?', ['chị Cốc', 'Cốc', 'con Cốc'], 'Dế Mèn trêu chị Cốc rồi trốn, chị Cốc trút giận lên Dế Choắt.', 'Gõ tên con vật'],
    ['i', 'Người kể chuyện trong <i>Bài học đường đời đầu tiên</i> xưng là gì?', ['tôi', 'xưng tôi'], 'Dế Mèn xưng “tôi”: người kể chuyện ngôi thứ nhất.', 'Gõ một từ'],
    ['m', 'Dòng nào là <b>lời nhân vật</b>, không phải lời người kể chuyện?', '“Được, chú mình cứ nói thẳng thừng ra nào.”', ['Tôi đi đứng oai vệ.', 'Chị Cốc đi kiếm ăn, đứng rỉa cánh gần hang.', 'Tôi đem xác Dế Choắt đến chôn vào một vùng cỏ.'], 'Lời nhân vật là lời nói trực tiếp của Dế Mèn với Dế Choắt. Các câu còn lại là lời kể.'],
    ['m', 'Khi Dế Choắt nhờ đào giúp một cái ngách sang hang mình, Dế Mèn đã:', 'Khinh khỉnh mắng Choắt rồi bỏ về, không giúp', ['Nhận lời nhưng hẹn sang hôm khác mới đào', 'Đào giúp một đoạn rồi mệt quá nên bỏ dở', 'Khuyên Choắt dọn sang ở chung cho an toàn'], 'Mèn chê Choắt hôi hám rồi về, không chút bận tâm. Chi tiết này cho thấy sự ích kỉ của Mèn.'],
    ['i', 'Điền từ còn thiếu trong lời cáo: “cảm hoá” nghĩa là “làm cho gần gũi hơn”, tạo nên mối ràng …', ['buộc', 'ràng buộc'], 'Cáo giải thích cảm hoá là tạo dựng mối ràng buộc, gắn bó.', 'Gõ một từ'],
    ['m', 'Trước khi được cảm hoá, cuộc sống của cáo thế nào?', 'Đơn điệu, buồn tẻ: cáo săn gà, con người săn cáo', ['Vui vẻ vì ngày nào cũng có thật nhiều bạn mới', 'Yên ổn vì không có người thợ săn nào ở gần', 'Bận rộn vì phải canh giữ cánh đồng lúa mì'], 'Cáo nói cuộc sống của nó đơn điệu; nếu được cảm hoá thì như được chiếu sáng.'],
    ['i', 'Màu vàng của cánh đồng nào khiến cáo nhớ đến mái tóc hoàng tử bé?', ['lúa mì', 'cánh đồng lúa mì', 'đồng lúa mì'], 'Lúa mì vàng óng gợi nhớ mái tóc vàng của hoàng tử bé.', 'Gõ hai từ'],
    ['t', 'Trong bài thơ <i>Bắt nạt</i>, nhân vật “tớ” đứng về phía các bạn bị bắt nạt.', true, '“Tớ” sẵn sàng bênh vực, bảo bạn bị bắt nạt cứ đưa bài thơ này ra.'],
    ['i', 'Bài thơ <i>Bắt nạt</i> mỗi dòng có mấy tiếng?', [5, 'năm', 'năm tiếng', '5 tiếng'], 'Bài thơ viết theo thể thơ năm chữ.', 'Gõ số tiếng']
  ], [
    ['m', 'Vì sao để Dế Mèn tự kể chuyện (ngôi thứ nhất) lại hay?', 'Người đọc thấy rõ suy nghĩ kiêu căng rồi nỗi ân hận của chính Mèn', ['Người đọc biết được mọi suy nghĩ của chị Cốc và của Dế Choắt', 'Câu chuyện trở nên khách quan vì người kể không tham gia vào', 'Câu chuyện ngắn hơn vì không cần tả các nhân vật khác nữa'], 'Ngôi thứ nhất cho phép nhân vật bộc lộ trực tiếp tâm trạng; nhưng chỉ biết điều mình thấy, mình nghĩ.'],
    ['m', 'Lời khuyên cuối cùng của Dế Choắt cho thấy Choắt là người thế nào?', 'Bao dung: sắp chết vẫn khuyên bạn chứ không oán trách', ['Yếu đuối: sợ Dế Mèn nên không dám nói ra sự thật', 'Khôn ngoan: muốn Dế Mèn đi trả thù chị Cốc cho mình', 'Kiêu ngạo: muốn chứng tỏ mình hiểu biết hơn Dế Mèn'], 'Choắt khuyên Mèn bỏ thói hung hăng, bậy bạ kẻo mang vạ vào mình.'],
    ['s', 'Sắp xếp diễn biến tâm trạng của Dế Mèn theo đúng thứ tự.', ['Kiêu hãnh, hung hăng', 'Hả hê vì trêu được chị Cốc', 'Sợ hãi nằm im trong hang', 'Hối hận, thương xót Dế Choắt'], 'Tâm trạng Mèn đổi từ tự đắc, sang sợ hãi, rồi ân hận.'],
    ['m', 'Câu nào dưới đây có thể là lời kể của người kể chuyện <b>ngôi thứ ba</b>?', 'Dế Mèn bước ra khỏi hang, đi đứng oai vệ.', ['Tôi bước ra khỏi hang, đi đứng oai vệ.', 'Chúng tôi bước ra khỏi hang, đi đứng oai vệ.', 'Mình bước ra khỏi hang, đi đứng oai vệ.'], 'Ngôi thứ ba gọi nhân vật bằng tên, không xưng “tôi”, “chúng tôi”, “mình”.'],
    ['m', 'Hoàng tử bé nói bông hồng của mình là duy nhất, dù trong vườn có rất nhiều hoa hồng, vì:', 'Cậu đã dành thời gian chăm sóc và gắn bó với bông hồng ấy', ['Bông hồng ấy đẹp và thơm hơn mọi bông hồng trong vườn', 'Bông hồng ấy là món quà mà cáo đã tặng lúc chia tay', 'Cả vườn hoa hồng trên Trái Đất đều đã héo tàn hết rồi'], 'Chính thời gian và tình cảm bỏ ra khiến bông hồng trở nên quan trọng với cậu.'],
    ['m', 'Điểm chung về bài học của ba văn bản trong Bài 1 là:', 'Biết tôn trọng, yêu thương và có trách nhiệm với bạn', ['Phải khoẻ mạnh thì mới được bạn bè nể trọng, nghe theo', 'Nên chọn những người bạn tài giỏi hơn mình để kết bạn', 'Không nên tin lời người lạ khi đi xa nhà một mình'], 'Mèn thiếu tôn trọng bạn; cáo dạy cách kết bạn; bài thơ kêu gọi không bắt nạt.'],
    ['t', 'Dế Mèn trong truyện vừa có đặc điểm của loài dế (có càng, vuốt, cánh) vừa có tính cách của con người.', true, 'Đó chính là đặc điểm của nhân vật truyện đồng thoại.'],
    ['i', 'Biện pháp tu từ nào khiến Dế Mèn, Dế Choắt biết nói năng, suy nghĩ như người?', ['nhân hoá', 'nhân hóa', 'phép nhân hoá', 'phép nhân hóa'], 'Loài vật được gọi, tả như con người là nhân hoá.', 'Gõ hai từ'],
    ['m', 'Trong câu “Những ngọn cỏ gãy rạp, y như có nhát dao vừa lia qua”, phép so sánh giúp người đọc thấy:', 'Đôi càng, chiếc vuốt của Dế Mèn rất khoẻ và sắc', ['Bãi cỏ gần hang vừa mới được người ta cắt gọn', 'Dế Mèn dùng dao để cắt cỏ, dọn đường vào hang', 'Cỏ ở bãi đất ấy rất mềm nên gió thổi là gãy rạp'], 'Cú đạp của Mèn mạnh và sắc như dao, nhấn mạnh sức khoẻ của Mèn.'],
    ['m', 'Giọng điệu của bài thơ <i>Bắt nạt</i> là:', 'Hồn nhiên, hóm hỉnh mà vẫn thuyết phục', ['Gay gắt, doạ dẫm những bạn hay bắt nạt', 'Buồn bã, than thở về việc bị bắt nạt', 'Trang nghiêm, nặng về lí lẽ và số liệu'], 'Bài thơ trò chuyện nhẹ nhàng, gợi ý học hát, nhảy híp-hóp thay vì đi bắt nạt.']
  ]);

  V('v2d', [
    ['s', 'Theo bài <i>Chuyện cổ tích về loài người</i>, sắp xếp những điều xuất hiện vì trẻ em theo thứ tự trong bài thơ.', ['Mặt trời, cây cỏ, màu sắc', 'Mẹ', 'Bà', 'Bố', 'Trường lớp, thầy giáo'], 'Trẻ con sinh ra trước nhất, rồi thiên nhiên, mẹ, bà, bố, thầy giáo và lớp học lần lượt có mặt.'],
    ['i', 'Theo bài thơ của Xuân Quỳnh, trời sinh ra trước nhất là ai?', ['trẻ con', 'chỉ toàn là trẻ con', 'trẻ em'], '“Trời sinh ra trước nhất / Chỉ toàn là trẻ con”.', 'Gõ hai từ'],
    ['m', 'Trong bài thơ của Xuân Quỳnh, trẻ con cần điều gì nên mẹ được sinh ra?', 'Tình yêu và lời ru', ['Hiểu biết, chữ viết', 'Những câu chuyện cổ', 'Ánh sáng, màu sắc'], '“Nhưng còn cần cho trẻ / Tình yêu và lời ru / Cho nên mẹ sinh ra / Để bế bồng chăm sóc”.'],
    ['i', 'Trong bài thơ của Xuân Quỳnh, ai về ở với trẻ và kể cho nghe bao chuyện cổ?', ['bà', 'người bà'], 'Biết trẻ con khao khát “chuyện ngày xưa, ngày sau”, bà về ở đó, kể cho bao chuyện cổ.', 'Gõ một từ'],
    ['i', 'Trong trò chơi của em bé (<i>Mây và sóng</i>), con là mây thì mẹ là gì?', ['trăng', 'mặt trăng', 'vầng trăng'], 'Con là mây, mẹ là trăng; con là sóng, mẹ là bến bờ.', 'Gõ một từ'],
    ['s', 'Sắp xếp các sự việc trong <i>Bức tranh của em gái tôi</i> theo đúng thứ tự.', ['Người anh thấy em gái tự chế thuốc vẽ', 'Chú Tiến Lê phát hiện tài năng của Kiều Phương', 'Người anh ghen tị, hay gắt gỏng với em', 'Kiều Phương đi thi vẽ và được giải nhất', 'Người anh đứng trước bức tranh, xúc động và xấu hổ'], 'Từ coi thường, đến ghen tị, rồi nhận ra tấm lòng của em.'],
    ['i', 'Bức tranh đoạt giải của Kiều Phương vẽ ai?', ['người anh', 'anh trai', 'anh', 'anh trai em', 'người anh trai'], 'Bức tranh có tên “Anh trai tôi”.', 'Gõ câu trả lời ngắn'],
    ['m', '<i>Bức tranh của em gái tôi</i> do ai kể lại?', 'Người anh trai, xưng “tôi”', ['Kiều Phương, xưng “em”', 'Chú Tiến Lê, bạn của bố', 'Người kể giấu mặt, ngôi thứ ba'], 'Truyện kể theo ngôi thứ nhất, người anh xưng “tôi”.'],
    ['t', 'Trong <i>Mây và sóng</i>, em bé hoàn toàn không thích những trò chơi mà mây và sóng rủ.', false, 'Em có hỏi “làm thế nào mình lên đó được?”, nghĩa là em cũng bị cuốn hút, nhưng tình yêu mẹ lớn hơn.'],
    ['i', 'Ta-go, tác giả <i>Mây và sóng</i>, là nhà thơ nước nào?', ['Ấn Độ', 'nước Ấn Độ'], 'Ra-bin-đơ-ra-nát Ta-go là nhà thơ Ấn Độ.', 'Gõ tên nước']
  ], [
    ['m', 'Việc em bé hỏi “Nhưng làm thế nào mình lên đó được?” trước khi từ chối có ý nghĩa gì?', 'Em cũng ham vui, nên việc chọn ở lại với mẹ càng đáng quý', ['Em không tin những người trên mây có thật nên hỏi thử', 'Em muốn rủ mẹ cùng bay lên mây với mình cho đỡ buồn', 'Em chê trò chơi trên mây không vui bằng trò chơi dưới đất'], 'Có thử thách, có mong muốn thì sự lựa chọn mới cho thấy tình yêu mẹ sâu nặng.'],
    ['m', 'Vì sao người anh “xấu hổ” khi nhìn bức tranh của em gái?', 'Thấy mình không xứng với hình ảnh đẹp mà em vẽ bằng lòng nhân hậu', ['Thấy em vẽ mình chưa giống và làm mình xấu trước mọi người', 'Thấy bố mẹ khen em trước đông người mà không khen mình', 'Thấy mình không biết vẽ nên không thể nhận xét bức tranh'], 'Người anh từng ghen tị, đối xử không tốt, còn em vẫn nhìn anh thật đẹp.'],
    ['s', 'Sắp xếp diễn biến tâm trạng của người anh khi đứng trước bức tranh.', ['Ngỡ ngàng', 'Hãnh diện', 'Xấu hổ'], 'Đúng như lời kể: “Thoạt tiên là sự ngỡ ngàng, rồi đến hãnh diện, sau đó là xấu hổ”.'],
    ['m', 'Cách giải thích loài người trong bài thơ của Xuân Quỳnh có gì đặc biệt?', 'Trẻ em có trước, mọi thứ sinh ra vì trẻ em, để nói lên tình yêu trẻ', ['Bố mẹ có trước, rồi mới sinh ra trẻ em, đúng như khoa học giải thích', 'Các vị thần tạo ra con người từ đất, giống như trong thần thoại', 'Con người tiến hoá dần dần, giống như trong sách khoa học tự nhiên'], 'Thứ tự khác thường ấy cho thấy trẻ em là trung tâm của yêu thương.'],
    ['i', 'Biện pháp tu từ nào nằm trong câu “Cây cao bằng gang tay / Lá cỏ bằng sợi tóc”?', ['so sánh', 'phép so sánh'], 'So sánh ngang bằng, dùng từ “bằng”.', 'Gõ hai từ'],
    ['m', 'Yếu tố tự sự trong bài thơ là:', 'Kể lại sự việc, có nhân vật và diễn biến', ['Dùng nhiều hình ảnh so sánh, ẩn dụ', 'Gieo vần đều đặn ở cuối mỗi dòng thơ', 'Trực tiếp nói ra cảm xúc của nhà thơ'], 'Tự sự là kể; miêu tả là tả; cả hai trong thơ đều phục vụ việc bộc lộ cảm xúc.'],
    ['m', '“Con lăn, lăn, lăn mãi rồi sẽ cười vang vỡ tan vào lòng mẹ.” Hình ảnh này gợi:', 'Niềm hạnh phúc quấn quýt của con khi ở bên mẹ', ['Nỗi sợ hãi của con khi bị sóng lớn cuốn đi xa', 'Sự mệt mỏi của con sau một ngày dài chơi đùa', 'Cảnh biển động dữ dội khi trời sắp có bão lớn'], 'Sóng vỗ vào bờ được ví như con sà vào lòng mẹ.'],
    ['t', 'Kiều Phương trong truyện là cô bé hồn nhiên, có tài và có tấm lòng nhân hậu.', true, 'Dù anh hay cáu gắt, em vẫn vẽ anh bằng tình yêu thương.'],
    ['i', 'Điệp từ nào được nhắc lại để tả sóng trong câu “Con lăn, lăn, lăn mãi”?', ['lăn'], 'Từ “lăn” lặp lại gợi những con sóng nối nhau không dứt.', 'Gõ một từ'],
    ['m', 'Dòng nào nêu đúng nhất về nhân vật người anh?', 'Có lúc ghen tị, ích kỉ nhưng biết nhìn lại mình', ['Luôn yêu quý và giúp đỡ em gái trong mọi việc', 'Tự hào khoe tài vẽ của em với bạn bè ngay từ đầu', 'Ghét em gái và không bao giờ thay đổi thái độ'], 'Nhân vật thay đổi trong suy nghĩ, đó là điểm hay của truyện.']
  ]);

  V('v3d', [
    ['s', 'Sắp xếp những điều cô bé bán diêm thấy sau mỗi lần quẹt diêm theo đúng thứ tự.', ['Lò sưởi', 'Bàn ăn có ngỗng quay', 'Cây thông Nô-en', 'Người bà'], 'Em rét nên thấy lò sưởi, đói nên thấy bàn ăn, thèm đón lễ nên thấy cây thông, thèm yêu thương nên thấy bà.'],
    ['i', 'Câu chuyện <i>Cô bé bán diêm</i> xảy ra vào đêm nào trong năm?', ['đêm giao thừa', 'giao thừa', 'đêm cuối năm'], 'Đêm giao thừa giá rét, nhà nhà sum họp còn em lang thang.', 'Gõ câu trả lời ngắn'],
    ['i', 'An-đéc-xen, tác giả <i>Cô bé bán diêm</i>, là nhà văn nước nào?', ['Đan Mạch', 'nước Đan Mạch'], 'Han Cri-xti-an An-đéc-xen là nhà văn Đan Mạch.', 'Gõ tên nước'],
    ['m', 'Vì sao cô bé quẹt hết cả bao diêm còn lại?', 'Để níu giữ hình ảnh bà ở lại với mình', ['Để người qua đường nhìn thấy em', 'Để tìm đường về nhà trong đêm tối', 'Để thử xem que diêm có cháy tốt không'], 'Em sợ bà biến mất như lò sưởi, ngỗng quay, cây thông.'],
    ['s', 'Sắp xếp các sự việc trong <i>Gió lạnh đầu mùa</i> theo đúng thứ tự.', ['Trời trở lạnh, chị em Sơn mặc áo ấm ra chơi', 'Hai chị em thấy Hiên co ro trong manh áo rách', 'Lan về lấy chiếc áo bông cũ cho Hiên', 'Mẹ Hiên mang áo sang trả', 'Mẹ Sơn cho mẹ Hiên vay tiền may áo'], 'Tình người ấm áp lan từ các em nhỏ đến người lớn.'],
    ['i', 'Chiếc áo bông hai chị em Sơn đem cho Hiên vốn là của ai?', ['em Duyên', 'Duyên', 'bé Duyên'], 'Duyên là em gái đã mất của Sơn, nên chiếc áo là kỉ vật quý.', 'Gõ tên nhân vật'],
    ['m', 'Mẹ của bé Hiên làm nghề gì?', 'Mò cua bắt ốc', ['Bán hàng ở chợ', 'Dệt vải, may áo', 'Làm vú em nhà Sơn'], 'Sơn nhớ ra mẹ Hiên rất nghèo, chỉ có nghề đi mò cua bắt ốc.'],
    ['t', '<i>Gió lạnh đầu mùa</i> được kể theo ngôi thứ nhất, Sơn xưng “tôi”.', false, 'Truyện kể theo ngôi thứ ba, người kể gọi nhân vật là “Sơn”, “chị Lan”.'],
    ['i', 'Tác giả của <i>Gió lạnh đầu mùa</i> là ai?', ['Thạch Lam', 'nhà văn Thạch Lam'], 'Truyện ngắn của nhà văn Thạch Lam.', 'Gõ tên tác giả'],
    ['i', 'Trong bài <i>Con chào mào</i>, điều gì của con chim khiến nhân vật “tôi” say mê và nhớ mãi?', ['tiếng hót', 'tiếng hót của chim', 'tiếng chim hót', 'tiếng hót của nó'], 'Tiếng hót “triu… uýt… huýt… tu hìu…” ở lại trong lòng người.', 'Gõ hai từ']
  ], [
    ['m', 'Hình ảnh em bé chết rét bên phố xá “nhà nào cũng sáng rực ánh đèn” dùng nghệ thuật gì?', 'Tương phản, làm nổi bật nỗi bất hạnh của em', ['Nhân hoá, làm cho phố xá trở nên gần gũi hơn', 'Hoán dụ, dùng ánh đèn để chỉ những người giàu', 'Phóng đại, làm cho đêm giao thừa thêm rực rỡ'], 'Sáng – tối, ấm – lạnh, sum họp – cô đơn đối lập nhau.'],
    ['m', 'Mọi mộng tưởng đều biến mất khi que diêm tắt. Chi tiết đó cho thấy:', 'Hạnh phúc với em chỉ là ảo ảnh, thực tại thật phũ phàng', ['Que diêm của em kém chất lượng nên không ai muốn mua', 'Em bé không thích những thứ mình nhìn thấy trong mơ', 'Em bé đã buồn ngủ nên không nhìn thấy gì nữa'], 'Ánh diêm ngắn ngủi như niềm vui mong manh của em.'],
    ['m', 'Người kể chuyện ngôi thứ ba trong <i>Cô bé bán diêm</i> thể hiện thái độ gì với em bé?', 'Xót thương, cảm thông và trân trọng ước mơ của em', ['Lạnh lùng, chỉ kể lại sự việc mà không bày tỏ gì', 'Trách em đã không nghe lời bố mà đi bán diêm', 'Tò mò, muốn biết vì sao em lại đi chân đất'], 'Lời kể đầy thương cảm; cái chết được tả như chuyến bay cùng bà.'],
    ['m', 'Khi đã cho áo rồi, Sơn lại lo và đi tìm Hiên để đòi áo. Chi tiết này cho thấy Sơn:', 'Là đứa trẻ bình thường, tốt bụng nhưng cũng sợ mẹ mắng', ['Ích kỉ, thật ra không muốn cho Hiên chiếc áo ấy', 'Ghét Hiên vì Hiên không biết nói lời cảm ơn', 'Muốn lấy áo về để đem cho một người bạn khác'], 'Chi tiết rất thật với tâm lí trẻ con, không làm mất đi lòng tốt của Sơn.'],
    ['m', 'Nhan đề <i>Gió lạnh đầu mùa</i> làm nổi bật điều gì?', 'Cái ấm áp của tình người giữa cái lạnh của đất trời', ['Tác hại của gió mùa đông bắc đối với người nông dân', 'Cảnh thiên nhiên đẹp của làng quê vào đầu mùa đông', 'Sự lạnh nhạt của những người giàu với người nghèo'], 'Trời lạnh mà lòng người ấm, đó là ý nghĩa của truyện.'],
    ['i', 'Trong truyện, suy nghĩ thầm kín, cảm xúc của nhân vật được gọi là thế giới nội …', ['tâm', 'nội tâm', 'thế giới nội tâm'], 'Thế giới nội tâm gồm cảm xúc, tình cảm, suy nghĩ của nhân vật.', 'Gõ một từ'],
    ['m', '“Sơn thấy động lòng thương… một ý nghĩ tốt bỗng thoáng qua trong trí.” Câu này miêu tả nhân vật qua:', 'Thế giới nội tâm', ['Ngoại hình', 'Lời đối thoại', 'Hành động'], '“Động lòng thương”, “ý nghĩ” là cảm xúc, suy nghĩ bên trong.'],
    ['t', 'Trong bài <i>Con chào mào</i>, chiếc lồng mà nhân vật “tôi” định vẽ tượng trưng cho ý muốn chiếm giữ vẻ đẹp làm của riêng.', true, 'Rồi “tôi” hiểu: yêu là để chim được tự do.'],
    ['m', 'Điểm khác nhau giữa kết thúc của hai truyện <i>Cô bé bán diêm</i> và <i>Gió lạnh đầu mùa</i> là:', 'Cô bé không được ai giúp, còn Hiên nhận được sự sẻ chia', ['Cô bé được cứu sống, còn Hiên vẫn phải chịu rét', 'Cả hai em đều được sống trong gia đình khá giả', 'Cả hai em đều phải rời xa quê hương của mình'], 'Hai kết thúc cùng nhắc ta: đừng thờ ơ trước người khó khăn.'],
    ['s', 'Sắp xếp các mong ước của cô bé bán diêm từ lần quẹt diêm đầu tiên đến lần cuối.', ['Được sưởi ấm', 'Được ăn no', 'Được vui đón lễ', 'Được ở bên bà mãi mãi'], 'Lò sưởi → ngỗng quay → cây thông → bà.']
  ]);

  V('v4d', [
    ['i', 'Trong cặp lục bát, dòng trên có mấy tiếng?', [6, 'sáu', 'sáu tiếng', '6 tiếng'], 'Lục là sáu, bát là tám: dòng trên 6 tiếng, dòng dưới 8 tiếng.', 'Gõ số tiếng'],
    ['i', 'Gõ tiếng ở dòng 8 vần với tiếng “<b>đà</b>”:<br><i>Gió đưa cành trúc la đà<br>Tiếng chuông Trấn Võ, canh gà Thọ Xương</i>', ['gà'], 'Tiếng thứ sáu của dòng 6 (“đà”) vần với tiếng thứ sáu của dòng 8 (“gà”).', 'Gõ một tiếng'],
    ['i', 'Gõ tiếng ở dòng 6 vần với tiếng “<b>Xương</b>”:<br><i>Tiếng chuông Trấn Võ, canh gà Thọ Xương<br>Mịt mù khói toả ngàn sương</i>', ['sương'], 'Tiếng cuối dòng 8 (“Xương”) vần với tiếng cuối dòng 6 tiếp theo (“sương”).', 'Gõ một tiếng'],
    ['s', 'Sắp xếp bốn dòng của bài ca dao theo đúng thứ tự.', ['Gió đưa cành trúc la đà', 'Tiếng chuông Trấn Võ, canh gà Thọ Xương', 'Mịt mù khói toả ngàn sương', 'Nhịp chày Yên Thái, mặt gương Tây Hồ'], 'Bài ca dao tả vẻ đẹp Thăng Long – Hà Nội lúc sáng sớm.'],
    ['m', '“Mặt gương Tây Hồ” là hình ảnh:', 'Ẩn dụ: mặt nước Hồ Tây phẳng, sáng như gương', ['Hoán dụ: lấy chiếc gương để chỉ người dân ở Hồ Tây', 'Nhân hoá: Hồ Tây biết soi gương như con người', 'Nói quá: Hồ Tây rộng lớn hơn tất cả các hồ khác'], 'Giữa mặt nước và mặt gương có nét giống nhau: phẳng và sáng.'],
    ['m', '“Đường lên xứ Lạng bao xa? / Cách một trái núi với ba quãng đồng.” Hai dòng này có dạng:', 'Hỏi – đáp', ['Lời ru', 'Câu đố', 'Lời than thân'], 'Dòng trên hỏi, dòng dưới trả lời, một cách mời gọi tự nhiên của ca dao.'],
    ['i', 'Điền tiếng còn thiếu: “Đò từ Đông Ba, đò qua Đập Đá / Đò về Vĩ Dạ, thẳng ngã ba …”', ['Sình', 'ngã ba Sình'], '“…thẳng ngã ba Sình / Lờ đờ bóng ngả trăng chênh”.', 'Gõ một địa danh'],
    ['m', 'Trong bài <i>Chuyện cổ nước mình</i>, câu “Ở hiền thì lại gặp hiền” gợi nhớ đến truyện cổ tích nào?', 'Những truyện có người hiền được đền đáp như <i>Tấm Cám</i>, <i>Thạch Sanh</i>', ['Những truyện giải thích thiên tai như <i>Sơn Tinh, Thuỷ Tinh</i>', 'Những truyện kể về loài vật như <i>Dế Mèn phiêu lưu kí</i>', 'Những truyện lịch sử như <i>Lá cờ thêu sáu chữ vàng</i>'], '“Ở hiền gặp lành” là niềm tin của cha ông gửi trong truyện cổ tích.'],
    ['i', 'Tác giả bài <i>Cây tre Việt Nam</i> là ai?', ['Thép Mới', 'nhà báo Thép Mới'], '<i>Cây tre Việt Nam</i> là bài kí của Thép Mới.', 'Gõ tên tác giả'],
    ['t', 'Trong <i>Cây tre Việt Nam</i>, tre gắn bó với người cả trong lao động, sinh hoạt hằng ngày và chiến đấu.', true, 'Tre làm nhà, làm cối xay, làm que chuyền; tre “xung phong vào xe tăng, đại bác”.']
  ], [
    ['m', 'Câu “Gậy tre, chông tre chống lại sắt thép của quân thù” dùng “sắt thép” để chỉ:', 'Vũ khí hiện đại của giặc (hoán dụ)', ['Ý chí cứng rắn của quân giặc (ẩn dụ)', 'Đồ dùng bằng kim loại trong nhà (nghĩa gốc)', 'Sức mạnh của người dân ta (nhân hoá)'], 'Lấy chất liệu (sắt thép) để chỉ vũ khí làm từ chất liệu đó là hoán dụ.'],
    ['i', 'Biện pháp tu từ nào trong câu “Tre xung phong vào xe tăng, đại bác. Tre giữ làng, giữ nước”?', ['nhân hoá', 'nhân hóa', 'phép nhân hoá', 'phép nhân hóa'], 'Tre có hành động của người chiến sĩ: xung phong, giữ làng.', 'Gõ hai từ'],
    ['m', 'Trong dòng tám “Tiếng chuông Trấn Võ, canh gà Thọ Xương”, nhịp thơ hợp lí nhất là:', 'Tiếng chuông Trấn Võ / canh gà Thọ Xương (4/4)', ['Tiếng chuông Trấn / Võ canh gà / Thọ Xương (3/3/2)', 'Tiếng / chuông Trấn Võ canh / gà Thọ Xương (1/4/3)', 'Tiếng chuông Trấn Võ canh / gà Thọ Xương (5/3)'], 'Nhịp chẵn, ngắt đúng cụm từ có nghĩa.'],
    ['m', '“Nhận mặt ông cha của mình” trong <i>Chuyện cổ nước mình</i> nghĩa là:', 'Hiểu tâm hồn, lối sống, lời dạy của cha ông', ['Nhìn ảnh chụp ngày xưa để biết mặt ông bà', 'Gặp lại ông bà trong những giấc mơ cổ tích', 'Biết tên tuổi người đã viết ra truyện cổ'], 'Truyện cổ là chiếc cầu nối con cháu với cha ông.'],
    ['s', 'Sắp xếp bốn dòng thơ lục bát thành đoạn đúng vần.', ['Tôi yêu truyện cổ nước tôi', 'Vừa nhân hậu lại tuyệt vời sâu xa', 'Thương người rồi mới thương ta', 'Yêu nhau dù mấy cách xa cũng tìm'], '“tôi” vần với “vời”, “xa” vần với “ta”, “ta” vần với “xa”.'],
    ['m', 'Chọn tiếng đúng vần, đúng thanh cho dòng tám:<br><i>Ngoài vườn chim hót líu lo<br>Nắng mai lấp loáng con … sang sông</i>', 'đò', ['thuyền', 'đường', 'nước'], 'Tiếng thứ sáu của dòng tám phải vần với “lo” ở cuối dòng sáu: lo – <b>đò</b>, và là thanh bằng.'],
    ['m', 'Vì sao nói cây tre là “tượng trưng cao quý của dân tộc Việt Nam”?', 'Phẩm chất của tre giống phẩm chất con người Việt Nam', ['Tre là loài cây cao nhất trong các loài cây ở nước ta', 'Chỉ ở Việt Nam mới có tre, các nước khác không có', 'Tre là loài cây mang lại nhiều tiền nhất cho nông dân'], 'Ngay thẳng, thuỷ chung, giản dị, can đảm là phẩm chất của tre và người.'],
    ['i', 'Ca dao lục bát thay đổi số tiếng, cách gieo vần, ngắt nhịp so với luật thì gọi là lục bát …', ['biến thể', 'lục bát biến thể'], 'Ví dụ bài “Đò từ Đông Ba, đò qua Đập Đá…”.', 'Gõ hai từ'],
    ['t', 'Trong dòng tám, nếu tiếng thứ sáu là thanh huyền thì tiếng thứ tám thường là thanh ngang.', true, 'Ví dụ “…canh <b>gà</b> Thọ <b>Xương</b>”: gà (huyền), Xương (ngang).'],
    ['m', 'Điểm chung về tình cảm của các văn bản trong Bài 4 là:', 'Yêu quê hương, tự hào về con người và truyền thống', ['Thương nhớ người thân đã đi xa không trở về', 'Phê phán những thói hư, tật xấu trong xã hội', 'Khát khao khám phá những vùng đất xa lạ'], 'Bài 4 có chủ đề “Quê hương yêu dấu”.']
  ]);

  V('v5d', [
    ['s', 'Sắp xếp các cảnh trong bài <i>Cô Tô</i> (đoạn trích trong sách) theo đúng thứ tự.', ['Trận bão dữ dội trên đảo', 'Cảnh Cô Tô trong trẻo sau bão', 'Cảnh mặt trời mọc trên biển', 'Cảnh sinh hoạt quanh giếng nước ngọt'], 'Tác giả kể theo thời gian: trong bão, sau bão, sáng sớm, rồi khi mặt trời đã lên.'],
    ['i', 'Nguyễn Tuân so sánh mặt trời mọc với lòng đỏ của cái gì?', ['quả trứng', 'trứng', 'quả trứng thiên nhiên', 'một quả trứng'], '“Tròn trĩnh phúc hậu như lòng đỏ một quả trứng thiên nhiên đầy đặn.”', 'Gõ hai từ'],
    ['i', 'Tác giả bài kí <i>Cô Tô</i> là ai?', ['Nguyễn Tuân', 'nhà văn Nguyễn Tuân'], 'Nguyễn Tuân viết bài kí sau chuyến ra thăm đảo Cô Tô.', 'Gõ tên tác giả'],
    ['m', 'Để ngắm mặt trời mọc, tác giả đã làm gì?', 'Dậy từ canh tư, ra đầu mũi đảo ngồi rình', ['Leo lên nóc đồn từ tối hôm trước để ngủ', 'Nhờ anh Châu Hoà Mãn chèo thuyền ra khơi', 'Ngồi bên giếng nước ngọt đợi trời sáng'], 'Từ “rình” cho thấy sự háo hức, trân trọng cái đẹp.'],
    ['i', 'Chị Châu Hoà Mãn địu con đứng bên cái gì trên đảo?', ['giếng', 'cái giếng', 'giếng nước', 'giếng nước ngọt', 'cái giếng nước ngọt'], 'Quanh giếng nước ngọt, mọi người gánh nước, múc nước cho thuyền ra khơi.', 'Gõ câu trả lời ngắn'],
    ['m', 'Hà My gọi những chỗ trong hang Én bằng tên “sảnh chờ”, “phòng”… có tác dụng gì?', 'Giúp người đọc hình dung hang rộng như một toà nhà', ['Cho biết trong hang đã xây khách sạn cho du khách', 'Chê hang động bị con người sửa chữa quá nhiều', 'Khẳng định hang do con người đào nên từ lâu đời'], 'Cách gọi quen thuộc giúp ta tưởng tượng được độ lớn của hang.'],
    ['t', 'Trong <i>Hang Én</i>, để đến được hang, đoàn người phải đi bộ xuyên rừng, lội suối.', true, 'Hành trình vượt rừng nguyên sinh cho thấy hang còn hoang sơ.'],
    ['i', 'Thể loại kí ghi chép về những chuyến đi được gọi là gì?', ['du kí', 'du ký', 'thể du kí'], 'Du là đi chơi, đi xa; kí là ghi chép.', 'Gõ hai từ'],
    ['m', 'Trong <i>Cửu Long Giang ta ơi</i>, dòng Mê Kông hiện lên lần đầu với nhân vật “ta” ở đâu?', 'Trên tấm bản đồ trong giờ học ở lớp', ['Trên một chuyến thuyền đi đánh cá', 'Trong câu chuyện bà kể trước giờ ngủ', 'Trên trang báo người cha mang về'], 'Cậu bé mười tuổi say mê tấm bản đồ rực rỡ của thầy giáo.'],
    ['i', 'Tác giả bài thơ <i>Cửu Long Giang ta ơi</i> là ai?', ['Nguyên Hồng', 'nhà văn Nguyên Hồng'], 'Bài thơ của Nguyên Hồng.', 'Gõ tên tác giả']
  ], [
    ['m', 'Nguyễn Tuân tả trận bão bằng nhiều từ của chiến trận (“viên đạn”, “thay băng đạn”, “trận địa”). Cách tả đó giúp:', 'Thấy sức mạnh dữ dội, đáng sợ của trận bão', ['Kể lại một trận đánh có thật từng diễn ra trên đảo', 'Cho biết bộ đội đảo đang tập trận trong cơn bão', 'Làm trận bão trở nên vui nhộn, nhẹ nhàng hơn'], 'Gió, cát như một đạo quân tấn công, thật ấn tượng.'],
    ['m', 'Sau bão, bầu trời “trong trẻo, sáng sủa”, cây “thêm xanh mượt”, nước biển “lam biếc đậm đà hơn”. Các từ “thêm”, “hơn” cho thấy:', 'Bão qua đi, vẻ đẹp của Cô Tô càng rực rỡ hơn trước', ['Cô Tô bị bão tàn phá nên không còn đẹp như trước', 'Tác giả thích ngắm Cô Tô trong bão hơn là sau bão', 'Cô Tô lúc nào cũng giống nhau, bão không ảnh hưởng gì'], 'Đó là sự hồi sinh mạnh mẽ của thiên nhiên.'],
    ['i', 'Biện pháp tu từ nào trong câu “Mặt trời… tròn trĩnh phúc hậu như lòng đỏ một quả trứng”?', ['so sánh', 'phép so sánh'], 'Có từ “như” nối hai sự vật giống nhau.', 'Gõ hai từ'],
    ['m', 'Cảnh giếng nước ngọt “vui như một cái bến và đậm đà mát nhẹ hơn mọi cái chợ trong đất liền” thể hiện:', 'Cuộc sống lao động đông vui mà thanh bình trên đảo', ['Cảnh mua bán ồn ào, chen lấn của người dân đảo', 'Nỗi vất vả vì thiếu nước ngọt của người dân đảo', 'Mong muốn có một khu chợ lớn của người dân đảo'], 'Tác giả yêu mến cuộc sống bình dị của người dân đảo.'],
    ['m', 'Điểm giống nhau giữa <i>Cô Tô</i> và <i>Hang Én</i> là:', 'Người viết kể những điều mình trực tiếp thấy trên chuyến đi', ['Đều kể về những trận bão lớn mà người viết đã trải qua', 'Đều là truyện tưởng tượng về những vùng đất kì ảo', 'Đều được viết bằng thơ, có vần và nhịp rõ ràng'], 'Cả hai là du kí, người viết xưng “tôi” hoặc “chúng tôi”.'],
    ['m', 'Đàn én trong hang không sợ người gợi cho ta suy nghĩ gì?', 'Cần giữ gìn để thiên nhiên mãi hoang sơ, yên bình', ['Cần bắt én về nuôi để én quen với con người hơn', 'Cần xây thêm nhà trong hang cho đàn én trú ngụ', 'Cần xua én đi để hang sạch sẽ, đón nhiều khách'], 'Con người là vị khách, nên biết trân trọng ngôi nhà của muôn loài.'],
    ['t', 'Kí có thể kể theo tưởng tượng, không cần đúng với sự thật.', false, 'Kí chú trọng ghi chép sự thực; tưởng tượng, hư cấu là đặc điểm của truyện.'],
    ['s', 'Khi đọc một bài du kí, em nên làm theo thứ tự nào?', ['Xác định người kể và nơi đến', 'Theo dõi hành trình qua các mốc thời gian, địa điểm', 'Tìm chi tiết tả cảnh, tả người đặc sắc', 'Nêu cảm xúc, thái độ của người viết'], 'Đi từ thông tin chính đến chi tiết, rồi đến cảm xúc của tác giả.'],
    ['m', 'Trong <i>Cửu Long Giang ta ơi</i>, hình ảnh người nông dân Nam Bộ “gối đất nằm sương”, mồ hôi biến bãi lau thành đồng lúa gợi:', 'Sự cần cù, gắn bó bao đời với đất đai, sông nước', ['Sự chậm chạp, thiếu máy móc của người nông dân', 'Niềm vui khi được đi du lịch dọc theo dòng sông', 'Nỗi sợ hãi trước những cơn lũ lớn của dòng sông'], 'Mồ hôi, công sức của bao thế hệ làm nên ruộng đồng trù phú.'],
    ['m', 'Câu nào phù hợp nhất để mở đầu một bài du kí?', 'Năm giờ sáng, chúng tôi khoác ba lô lên xe, bắt đầu chuyến đi Mộc Châu.', ['Ngày xửa ngày xưa, ở một vương quốc nọ có nàng công chúa xinh đẹp.', 'Theo em, mỗi học sinh đều cần rèn luyện thói quen đọc sách hằng ngày.', 'Trăm năm trong cõi người ta, chữ tài chữ mệnh khéo là ghét nhau.'], 'Có người đi (chúng tôi), thời gian, nơi đến: đúng kiểu ghi chép chuyến đi.']
  ]);

  V('v6d', [
    ['s', 'Sắp xếp các sự việc trong truyện <i>Thánh Gióng</i> theo đúng thứ tự.', ['Chú bé lên ba vẫn không biết nói, biết cười', 'Gióng cất tiếng xin đi đánh giặc', 'Bà con góp gạo nuôi Gióng', 'Gióng vươn vai thành tráng sĩ, phi ngựa ra trận', 'Gióng cởi giáp sắt, bay về trời'], 'Ra đời kì lạ → nhận nhiệm vụ → lớn nhanh → thắng giặc → về trời.'],
    ['i', 'Gióng đánh giặc nào?', ['giặc Ân', 'Ân', 'quân Ân'], 'Đời Hùng Vương thứ sáu, giặc Ân xâm phạm bờ cõi nước ta.', 'Gõ tên giặc'],
    ['i', 'Khi roi sắt gãy, Gióng nhổ cây gì bên đường để đánh giặc?', ['tre', 'cây tre', 'cụm tre', 'bụi tre', 'những cụm tre'], 'Cây tre quê hương cũng cùng người đánh giặc.', 'Gõ tên cây'],
    ['m', 'Gióng xin nhà vua sắm cho mình những gì?', 'Ngựa sắt, roi sắt, áo giáp sắt', ['Voi chín ngà, gà chín cựa', 'Cung tên vàng, đàn thần', 'Thuyền lớn, gươm báu, trống đồng'], 'Những vũ khí bằng sắt cho thấy thời ấy cha ông ta đã biết dùng sắt.'],
    ['i', 'Cuối truyện, Gióng cởi giáp, bay về trời từ ngọn núi nào?', ['núi Sóc', 'Sóc', 'Sóc Sơn', 'núi Sóc Sơn'], 'Một mình một ngựa, tráng sĩ lên đỉnh núi Sóc rồi bay về trời.', 'Gõ tên núi'],
    ['s', 'Sắp xếp các sự việc trong <i>Sơn Tinh, Thuỷ Tinh</i> theo đúng thứ tự.', ['Vua Hùng kén rể cho Mị Nương', 'Hai chàng trai tài giỏi đến cầu hôn', 'Vua ra điều kiện về sính lễ', 'Sơn Tinh đến trước, rước được Mị Nương', 'Thuỷ Tinh dâng nước đánh Sơn Tinh, thua phải rút quân'], 'Từ đó năm nào Thuỷ Tinh cũng dâng nước đánh Sơn Tinh.'],
    ['i', 'Con gái vua Hùng trong <i>Sơn Tinh, Thuỷ Tinh</i> tên là gì?', ['Mị Nương', 'Mỵ Nương'], 'Mị Nương “người đẹp như hoa, tính nết hiền dịu”.', 'Gõ tên nhân vật'],
    ['m', 'Trong sính lễ vua Hùng yêu cầu có:', 'Voi chín ngà, gà chín cựa, ngựa chín hồng mao', ['Voi chín ngà, rồng chín đuôi, cá chín vây', 'Trâu chín sừng, gà chín cựa, dê chín móng', 'Ngọc trai, san hô, một trăm con cá quý dưới biển'], 'Đều là sản vật trên cạn, nên Sơn Tinh có lợi hơn.'],
    ['i', 'Hội Gióng ở làng Phù Đổng có chính hội vào mồng mấy tháng 4 âm lịch?', [9, 'mồng 9', 'mùng 9', 'mồng chín'], '“Ai ơi mồng 9 tháng 4…”', 'Gõ một số'],
    ['t', 'Văn bản <i>Ai ơi mồng 9 tháng 4</i> là truyền thuyết có nhiều chi tiết kì ảo.', false, 'Đây là văn bản thông tin, thuật lại một lễ hội có thật theo trình tự thời gian.']
  ], [
    ['m', 'Chi tiết Gióng đánh tan giặc rồi bay về trời, không nhận thưởng có ý nghĩa gì?', 'Người anh hùng vô tư, không màng danh lợi và sống mãi', ['Gióng giận nhà vua vì không giữ lời hứa ban thưởng', 'Gióng sợ giặc Ân sẽ quay trở lại để trả thù làng mình', 'Gióng không còn nhớ đường trở về làng Phù Đổng nữa'], 'Nhân dân muốn hình ảnh người anh hùng trở thành bất tử.'],
    ['m', 'Tiếng nói đầu tiên của Gióng là tiếng đòi đánh giặc. Chi tiết này ca ngợi:', 'Ý thức đánh giặc, cứu nước của người dân từ khi còn nhỏ', ['Tài ăn nói, đối đáp thông minh của trẻ em ngày xưa', 'Tình yêu thương của người mẹ dành cho đứa con nhỏ', 'Sự nghiêm khắc của nhà vua đối với các sứ giả'], 'Khi đất nước lâm nguy, người bình thường nhất cũng đứng lên.'],
    ['m', 'Chi tiết nào <b>không</b> phải là yếu tố kì ảo?', 'Bà con làng xóm vui lòng góp gạo nuôi chú bé', ['Bà mẹ ướm chân vào vết chân to rồi thụ thai', 'Ngựa sắt phun ra lửa, xông thẳng vào quân giặc', 'Chú bé vươn vai một cái, biến thành tráng sĩ'], 'Góp gạo nuôi người đánh giặc là việc có thể có thật.'],
    ['m', 'Truyện <i>Thánh Gióng</i> kể rằng làng Cháy, tre đằng ngà, các ao hồ liên tiếp là dấu tích trận đánh. Cách kể ấy để:', 'Làm câu chuyện như có thật và giải thích sự vật ở địa phương', ['Khuyên mọi người đừng đốt lửa ở gần những bụi tre làng', 'Chứng minh bằng khoa học rằng ngựa sắt biết phun lửa', 'Chê trách Gióng đã làm hư hại làng xóm khi đánh giặc'], 'Đây là đặc điểm quen thuộc ở phần kết của truyền thuyết.'],
    ['m', '“Nước sông dâng lên bao nhiêu, đồi núi cao lên bấy nhiêu” thể hiện:', 'Sức mạnh, ý chí bền bỉ chống lũ lụt của nhân dân', ['Sự tức giận của Thuỷ Tinh khi không cưới được vợ', 'Hiện tượng núi lửa phun trào ở nước ta thời xưa', 'Cảnh sông núi đẹp đẽ trong ngày cưới Mị Nương'], 'Sơn Tinh tượng trưng cho cộng đồng đắp đê, chống lụt.'],
    ['i', 'Trong truyện, Sơn Tinh tượng trưng cho sức mạnh con người chống thiên tai. Thuỷ Tinh tượng trưng cho hiện tượng gì?', ['lũ lụt', 'lụt lội', 'mưa lũ', 'bão lụt', 'lũ', 'lụt', 'mưa bão lũ lụt', 'thiên tai lũ lụt'], 'Thuỷ Tinh hô mưa, gọi gió, dâng nước: hình ảnh của mưa bão, lũ lụt.', 'Gõ hai từ'],
    ['m', 'Truyền thuyết khác truyện đồng thoại ở điểm nào?', 'Liên quan đến lịch sử, thể hiện thái độ của nhân dân', ['Nhân vật là loài vật biết nói năng, suy nghĩ', 'Do một nhà văn có tên tuổi sáng tác cho trẻ em', 'Chỉ kể những việc hoàn toàn có thật trong đời'], 'Truyền thuyết là truyện dân gian về nhân vật, sự kiện ít nhiều có liên quan đến lịch sử.'],
    ['s', 'Sắp xếp ba phần thường gặp của truyền thuyết về người anh hùng.', ['Hoàn cảnh xuất hiện và thân thế', 'Chiến công phi thường', 'Kết cục'], '<i>Thánh Gióng</i> đi đúng ba phần này.'],
    ['t', 'Hội Gióng được tổ chức để tưởng nhớ người anh hùng và giáo dục lòng yêu nước.', true, 'Lễ hội giúp mọi người nhớ về nguồn cội, tinh thần chống giặc của cha ông.'],
    ['m', 'Trong lời kể truyền thuyết, giọng điệu thường là:', 'Trang trọng, ngợi ca', ['Hài hước, chế giễu', 'Thân mật, suồng sã', 'Lạnh lùng, khách quan'], 'Vì truyện tôn vinh người có công với cộng đồng.']
  ]);

  V('v7d', [
    ['s', 'Sắp xếp các chiến công, thử thách của Thạch Sanh theo đúng thứ tự.', ['Diệt chằn tinh', 'Bắn đại bàng, cứu công chúa', 'Cứu thái tử con vua Thuỷ Tề', 'Gảy đàn thần, được minh oan', 'Khiến quân mười tám nước xin hàng'], 'Mỗi thử thách khó hơn trước và làm rõ phẩm chất của chàng.'],
    ['i', 'Người lừa Thạch Sanh đi canh miếu có chằn tinh là ai?', ['Lý Thông', 'Lí Thông', 'mẹ con Lý Thông', 'mẹ con Lí Thông'], 'Lý Thông lừa Thạch Sanh đi nộp mạng thay mình.', 'Gõ tên nhân vật'],
    ['i', 'Vua Thuỷ Tề tặng Thạch Sanh vật gì?', ['cây đàn', 'đàn', 'đàn thần', 'cây đàn thần', 'một cây đàn'], 'Thạch Sanh không lấy vàng bạc, chỉ xin một cây đàn.', 'Gõ tên đồ vật'],
    ['m', 'Vì sao Thạch Sanh bị bắt vào ngục?', 'Hồn chằn tinh và đại bàng lấy của cải vua để vu oan', ['Thạch Sanh lỡ tay làm công chúa bị ngã xuống hang', 'Thạch Sanh lấy trộm cây đàn của vua Thuỷ Tề', 'Thạch Sanh không chịu nộp thuế đốn củi cho vua'], 'Chúng trộm của cải trong kho vua đem giấu ở gốc đa.'],
    ['i', 'Điền từ: “Ăn một quả, trả cục vàng, may túi … gang, mang đi mà đựng.”', ['ba', '3', 'ba gang'], 'Lời chim thần trong truyện <i>Cây khế</i>.', 'Gõ một từ'],
    ['s', 'Sắp xếp các sự việc trong <i>Cây khế</i> theo đúng thứ tự.', ['Người anh chia cho em túp lều và cây khế', 'Chim thần đến ăn khế, hẹn trả vàng', 'Người em may túi ba gang, trở nên giàu có', 'Người anh đổi gia tài lấy cây khế', 'Người anh lấy quá nhiều vàng, rơi xuống biển'], 'Người em biết đủ thì hạnh phúc, người anh tham lam thì mất tất cả.'],
    ['m', 'Người anh trong <i>Cây khế</i> đã may chiếc túi thế nào?', 'To gấp nhiều lần so với lời chim dặn', ['Đúng ba gang như lời chim thần dặn', 'Nhỏ hơn ba gang vì tiết kiệm vải vóc', 'Không may túi mà mang theo một cái hòm'], 'Chim dặn ba gang, người anh may tới mười hai gang.'],
    ['i', 'Trong <i>Vua chích choè</i>, nhà vua gả công chúa cho ai?', ['người hát rong', 'hát rong', 'anh hát rong', 'người hát rong nghèo'], 'Người hát rong chính là vua chích choè cải trang.', 'Gõ câu trả lời ngắn'],
    ['s', 'Sắp xếp những việc xảy ra với công chúa trong <i>Vua chích choè</i>.', ['Chế giễu những người đến cầu hôn', 'Theo người hát rong về túp lều nhỏ', 'Ngồi chợ bán sành sứ', 'Làm phụ bếp trong hoàng cung', 'Nhận ra lỗi lầm, làm đám cưới với vua chích choè'], 'Qua lao động vất vả, nàng bỏ được thói kiêu ngạo.'],
    ['t', 'Truyện cổ tích thường mở đầu bằng thời gian, địa điểm cụ thể, rõ ràng như trong sách lịch sử.', false, 'Cổ tích thường mở đầu “Ngày xửa ngày xưa, ở một làng nọ…”, không xác định.']
  ], [
    ['m', 'Tiếng đàn của Thạch Sanh giúp giải oan. Tiếng đàn tượng trưng cho:', 'Công lí và tiếng nói của người lương thiện', ['Tài năng âm nhạc mà ai học cũng có được', 'Sự giàu sang của vua Thuỷ Tề dưới biển', 'Nỗi buồn của người phải sống xa quê nhà'], 'Kẻ ác bị vạch mặt, người hiền được minh oan.'],
    ['m', 'Niêu cơm thần ăn mãi không hết thể hiện ước mơ và tấm lòng gì của nhân dân?', 'Ước no đủ, yêu hoà bình, rộng lượng với cả kẻ thua', ['Ước có thật nhiều vàng bạc để không phải làm việc', 'Muốn trừng phạt thật nặng quân lính các nước', 'Muốn khoe rằng cơm nước ta ngon hơn nước khác'], 'Đãi cơm quân thua trận để họ rút về trong hoà bình.'],
    ['m', 'Điểm giống nhau giữa kết thúc của <i>Thạch Sanh</i> và <i>Cây khế</i>:', 'Người hiền được hạnh phúc, kẻ tham ác bị trừng phạt', ['Nhân vật chính đều được lên ngôi vua, cưới công chúa', 'Kẻ xấu đều được tha thứ và sống vui vẻ đến cuối đời', 'Nhân vật chính đều bay về trời sau khi hết nhiệm vụ'], 'Đó là ước mơ về lẽ công bằng: ở hiền gặp lành, ác giả ác báo.'],
    ['m', 'Hành động nào thể hiện rõ nhất lòng khoan dung của Thạch Sanh?', 'Tha tội chết cho mẹ con Lý Thông', ['Xuống hang sâu để cứu công chúa', 'Dùng búa đánh nhau với chằn tinh', 'Sống một mình dưới gốc đa cổ thụ'], 'Dù bị hại nhiều lần, chàng vẫn cho họ về quê làm ăn.'],
    ['m', 'Vì sao người em trong <i>Cây khế</i> không gặp nạn dù cũng được chim chở đi?', 'Biết đủ: chỉ may túi ba gang và lấy vừa phải', ['Biết bơi nên không sợ bị rơi xuống biển', 'Được chim thần yêu quý vì có họ hàng với chim', 'Đi vào hôm trời đẹp nên chim bay rất nhẹ nhàng'], 'Bài học: đừng tham lam.'],
    ['m', 'Việc vua chích choè cải trang thành người hát rong nhằm:', 'Giúp công chúa hiểu cuộc sống và bỏ thói kiêu ngạo', ['Trả thù công chúa vì đã chê cái cằm của mình', 'Thử xem công chúa có biết đan sọt, dệt vải không', 'Trốn khỏi hoàng cung vì chán cảnh làm vua'], 'Cuối truyện, chàng nói rõ mọi việc làm là để uốn nắn tính kiêu ngạo của nàng.'],
    ['i', 'Trong truyện cổ tích, Lý Thông thuộc tuyến nhân vật phản …', ['diện', 'phản diện'], 'Nhân vật phản diện là nhân vật xấu, ác; Thạch Sanh là nhân vật chính diện.', 'Gõ một từ'],
    ['i', 'Gõ câu tục ngữ bốn tiếng nói đúng bài học: người tốt sẽ nhận điều tốt.', ['ở hiền gặp lành', 'ở hiền thì gặp lành'], '“Ở hiền gặp lành” là niềm tin trong hầu hết truyện cổ tích.', 'Bắt đầu bằng “Ở hiền…”'],
    ['t', 'Người anh trong <i>Cây khế</i> gặp nạn hoàn toàn do chim thần lừa.', false, 'Chim đã dặn may túi ba gang; chính lòng tham làm người anh mất mạng.'],
    ['m', 'Nếu viết lại <i>Cây khế</i> theo lời người em, câu nào đúng ngôi kể?', 'Tôi chỉ xin nhận túp lều và cây khế trước cửa.', ['Người em chỉ xin nhận túp lều và cây khế.', 'Anh ấy chỉ xin nhận túp lều và cây khế.', 'Em trai chỉ nhận được túp lều và cây khế.'], 'Kể bằng lời nhân vật thì xưng “tôi”: ngôi thứ nhất.']
  ]);

  V('v8d', [
    ['i', 'Trong văn nghị luận, quan điểm của người viết về vấn đề gọi là gì?', ['ý kiến', 'luận điểm'], 'Ý kiến được làm rõ bằng lí lẽ và bằng chứng.', 'Gõ hai từ'],
    ['i', 'Ví dụ lấy từ đời sống để chứng minh cho lí lẽ gọi là gì?', ['bằng chứng', 'dẫn chứng'], 'Bằng chứng làm cho lí lẽ đáng tin.', 'Gõ hai từ'],
    ['m', 'Trong <i>Xem người ta kìa!</i>, điểm chung ở những người “ta” mà mẹ nhắc đến là:', 'Hoàn hảo, mười phân vẹn mười', ['Giàu có, sống ở thành phố', 'Đều là họ hàng của tác giả', 'Hay gây chuyện, nghịch ngợm'], 'Mẹ muốn con noi theo người tốt, người giỏi.'],
    ['s', 'Sắp xếp các ý chính trong <i>Xem người ta kìa!</i> theo trình tự của bài.', ['Mẹ hay bảo “Xem người ta kìa!”', 'Mẹ cũng có lí khi muốn con noi theo người tốt', 'Nhưng mỗi người đều có nét riêng đáng quý', 'Hoà đồng, gần gũi mọi người nhưng vẫn tôn trọng sự khác biệt'], 'Nêu vấn đề → công nhận phần có lí → bàn luận → kết luận.'],
    ['m', 'Trong <i>Hai loại khác biệt</i>, giáo viên giao cho cả lớp bài tập gì?', 'Trong 24 giờ, cố gắng trở nên khác biệt', ['Viết bài văn tả một người bạn khác biệt', 'Mặc đồng phục giống nhau suốt một tuần', 'Phỏng vấn những người thành công nhất'], 'Từ bài tập này tác giả rút ra hai loại khác biệt.'],
    ['i', 'Tác giả chia sự khác biệt thành loại “vô nghĩa” và loại “có …”', ['ý nghĩa', 'có ý nghĩa', 'nghĩa'], 'Khác biệt có ý nghĩa xuất phát từ bản lĩnh, thái độ sống.', 'Gõ hai từ'],
    ['m', 'Phần lớn học sinh trong <i>Hai loại khác biệt</i> đã thể hiện sự khác biệt bằng:', 'Trang phục, kiểu tóc lạ và những trò gây chú ý', ['Cách trả lời câu hỏi lịch sự, bình tĩnh trong giờ học', 'Những việc làm giúp đỡ bạn bè và thầy cô ở trường', 'Kết quả học tập cao hơn hẳn so với mọi ngày'], 'Đó là sự khác biệt vô nghĩa, ai cũng làm được.'],
    ['i', 'Trong <i>Bài tập làm văn</i>, bố hỏi Ni-cô-la: ai là người … thân nhất của con?', ['bạn'], 'Đề bài yêu cầu tả người bạn thân nhất.', 'Gõ một từ'],
    ['m', 'Bố và ông Blê-đúc cãi nhau vì:', 'Ai cũng muốn viết hộ bài theo ý mình', ['Ông Blê-đúc không chịu cho mượn sách', 'Bố không muốn làm bạn với Ni-cô-la', 'Ni-cô-la chép bài của con ông Blê-đúc'], 'Hai người lớn tranh nhau “giúp” khiến bài văn không xong.'],
    ['t', '<i>Hai loại khác biệt</i> nêu câu chuyện trước rồi mới rút ra bài học.', true, 'Cách triển khai từ thực tế đến lí lẽ làm bài viết nhẹ nhàng, dễ thuyết phục.']
  ], [
    ['m', 'Câu nào là <b>ý kiến</b> (không phải bằng chứng)?', 'Mỗi học sinh nên đọc sách ít nhất 20 phút mỗi ngày.', ['Lớp em có 15 bạn mượn sách thư viện trong tháng này.', 'Bạn Lan đọc 20 phút mỗi tối và đã đọc xong bốn cuốn sách.', 'Thư viện trường mở cửa từ 7 giờ đến 16 giờ hằng ngày.'], 'Ý kiến nêu quan điểm, thường có “nên”, “cần”; bằng chứng nêu sự việc, con số cụ thể.'],
    ['m', 'Bằng chứng nào phù hợp nhất cho ý kiến “Cần tiết kiệm nước”?', 'Một vòi nước rỉ giọt có thể làm phí hàng chục lít nước mỗi ngày.', ['Nước biển có vị mặn nên không thể dùng để nấu ăn hằng ngày.', 'Mùa hè, nhiều bạn nhỏ rất thích đi bơi ở bể bơi gần nhà.', 'Em cảm thấy rất vui mỗi khi trời đổ mưa rào vào buổi chiều.'], 'Bằng chứng phải liên quan trực tiếp và cụ thể.'],
    ['s', 'Sắp xếp các câu thành đoạn văn nghị luận hợp lí.', ['Chúng ta nên trồng thêm cây xanh ở trường.', 'Vì cây cho bóng mát và làm không khí trong lành.', 'Chẳng hạn, sân trường em mát hẳn từ khi có hàng phượng.', 'Vậy mỗi lớp hãy cùng trồng và chăm sóc một cây.'], 'Ý kiến → lí lẽ → bằng chứng → kết luận, kêu gọi.'],
    ['m', 'Trong <i>Xem người ta kìa!</i>, việc thừa nhận mẹ “có lí” trước khi nêu ý kiến riêng giúp bài viết:', 'Khách quan, có tình nên dễ thuyết phục', ['Dài hơn để đủ số câu theo yêu cầu đề', 'Khẳng định rằng mẹ luôn luôn sai lầm', 'Chuyển thành một câu chuyện cổ tích'], 'Nhìn vấn đề từ nhiều phía là cách lập luận hay.'],
    ['m', 'Vì sao cuối ngày cả lớp nể phục bạn J?', 'J khác biệt bằng sự tự tin, tôn trọng người khác', ['J mặc bộ quần áo lạ mắt nhất trong cả lớp học', 'J là học sinh đạt điểm cao nhất trong bài tập', 'J đã giúp cả lớp nghĩ ra những trò gây cười'], 'J đứng lên trả lời, bắt tay cảm ơn giáo viên: đơn giản mà cần bản lĩnh.'],
    ['i', 'Từ nào trong câu sau cho biết người viết đang đưa ra ví dụ? “Chẳng hạn, bạn J đứng lên trả lời rất lễ độ.”', ['chẳng hạn'], '“Chẳng hạn”, “ví dụ” dùng để dẫn bằng chứng.', 'Gõ hai từ'],
    ['m', 'Thông điệp rút ra từ <i>Bài tập làm văn</i> là:', 'Tự mình suy nghĩ, trải nghiệm thì bài viết mới thật', ['Người lớn không bao giờ nên hỏi chuyện học của con', 'Bài văn hay nhất là bài văn được nhiều người viết hộ', 'Không nên tả bạn thân vì dễ làm bạn thấy phật ý'], 'Không ai hiểu bạn bè, cảm xúc của ta bằng chính ta.'],
    ['t', 'Tôn trọng sự khác biệt nghĩa là việc gì sai trái cũng nên chấp nhận.', false, 'Ta tôn trọng nét riêng (tính cách, sở thích, ngoại hình…), không ủng hộ việc làm sai, gây hại.'],
    ['m', 'Lí lẽ nào phù hợp với ý kiến “Không nên chế giễu ngoại hình của bạn”?', 'Vì lời chế giễu làm bạn tổn thương, mất tự tin', ['Vì ngoại hình của ai rồi cũng giống nhau cả', 'Vì hôm qua lớp em có hai bạn nghỉ học ốm', 'Vì các bạn cao thường chơi bóng rổ rất giỏi'], 'Lí lẽ phải giải thích được vì sao nên hoặc không nên.'],
    ['i', 'Văn bản dùng để thuyết phục người đọc về một vấn đề gọi là văn bản nghị …', ['luận', 'nghị luận', 'văn bản nghị luận'], 'Yếu tố cơ bản: ý kiến, lí lẽ, bằng chứng.', 'Gõ một từ']
  ]);

  V('v9d', [
    ['i', 'Nước bao phủ gần bao nhiêu phần bề mặt Trái Đất? (gõ phân số)', ['3/4', 'ba phần tư', '3 / 4', 'gần 3/4'], 'Nước bao phủ gần 3/4 bề mặt Trái Đất.', 'Gõ dạng a/b'],
    ['i', 'Hệ Mặt Trời có mấy hành tinh?', [8, 'tám', 'tám hành tinh', '8 hành tinh'], 'Trái Đất là một trong tám hành tinh của hệ Mặt Trời.', 'Gõ một số'],
    ['m', 'Trong <i>Trái Đất – cái nôi của sự sống</i>, “đỉnh cao kì diệu” của sự sống là:', 'Con người', ['Loài khủng long', 'Các loài thực vật', 'Những đại dương'], 'Con người có trí tuệ, biết cải tạo Trái Đất, nhưng cũng đang làm Trái Đất tổn thương.'],
    ['s', 'Sắp xếp các ý trong <i>Trái Đất – cái nôi của sự sống</i> theo trình tự của bài.', ['Trái Đất trong hệ Mặt Trời', '“Vị thần hộ mệnh” của sự sống trên Trái Đất', 'Trái Đất – nơi cư ngụ của muôn loài', 'Con người trên Trái Đất', 'Tình trạng Trái Đất hiện nay ra sao?'], 'Các đề mục dẫn người đọc từ cái chung đến vấn đề cần suy nghĩ.'],
    ['i', 'Đoạn văn ngắn ngay dưới nhan đề, tóm tắt nội dung để thu hút người đọc, gọi là gì?', ['sa-pô', 'sapo', 'sa pô', 'sapô'], 'Sa-pô thường được in đậm hoặc in nghiêng.', 'Gõ câu trả lời ngắn'],
    ['m', 'Theo <i>Các loài chung sống với nhau như thế nào?</i>, đến nay con người đã nhận biết được:', 'Khoảng trên 1,4 triệu loài', ['Toàn bộ các loài sinh vật', 'Khoảng trên 10 triệu loài', 'Khoảng 14 nghìn loài'], 'Trên Trái Đất có thể có trên 10 triệu loài, ta mới biết khoảng trên 1,4 triệu.'],
    ['i', 'Các loài cùng sống trong một khu vực, gắn bó với nhau tạo thành quần …', ['xã', 'quần xã'], 'Mỗi quần xã giống như một “thế giới” riêng.', 'Gõ một từ'],
    ['t', 'Theo văn bản, các loài trong quần xã sống tách biệt, không ảnh hưởng gì đến nhau.', false, 'Các loài phụ thuộc lẫn nhau; một loài mất đi có thể làm mất cân bằng.'],
    ['m', 'Trong bài thơ <i>Trái Đất</i>, nhà thơ trò chuyện với Trái Đất bằng thái độ:', 'Yêu thương, xót xa', ['Giận dữ, trách móc', 'Thờ ơ, xa lạ', 'Vui đùa, bông lơn'], 'Nhà thơ coi Trái Đất như một người đang chịu đau, muốn lau “nước mắt” cho Trái Đất.'],
    ['m', 'Trong văn bản thông tin, đề mục (tên từng phần) có tác dụng:', 'Giúp người đọc nắm nhanh ý chính của từng phần', ['Làm cho văn bản có vần, có nhịp như bài thơ', 'Cho biết tên tuổi và quê quán của người viết', 'Thay cho toàn bộ nội dung nên không cần đọc nữa'], 'Đọc nhan đề, sa-pô, đề mục trước giúp em nắm dàn ý.']
  ], [
    ['m', 'Quan hệ nào giữa hai câu: “Con người chặt phá rừng. Nhiều loài thú mất nơi ở.”?', 'Nguyên nhân – kết quả', ['Thời gian trước – sau', 'So sánh ngang bằng', 'Câu hỏi – câu trả lời'], 'Chặt rừng là nguyên nhân, mất nơi ở là kết quả.'],
    ['s', 'Sắp xếp các câu theo quan hệ nguyên nhân – kết quả.', ['Người ta săn bắt quá nhiều cú mèo và rắn.', 'Chuột không còn bị nhiều kẻ thù săn đuổi.', 'Chuột sinh sôi rất nhanh.', 'Lúa trên đồng bị chuột cắn phá.'], 'Một loài giảm đi kéo theo cả chuỗi thay đổi: sự cân bằng rất dễ bị tổn thương.'],
    ['m', 'Cách gọi nước là “vị thần hộ mệnh” giúp người đọc:', 'Cảm nhận nước vô cùng quan trọng với sự sống', ['Tin rằng dưới biển sâu có một vị thần nước', 'Biết công thức hoá học và nhiệt độ của nước', 'Hiểu vì sao người xưa hay kể chuyện Thuỷ Tinh'], 'Văn bản thông tin vẫn có thể dùng hình ảnh để sinh động hơn.'],
    ['m', 'Kết thúc văn bản bằng câu hỏi “Trái Đất có thể chịu đựng đến bao giờ?” nhằm:', 'Gợi suy nghĩ về trách nhiệm bảo vệ Trái Đất', ['Đố người đọc tính tuổi thọ của Trái Đất', 'Cho thấy tác giả chưa tìm hiểu kĩ vấn đề', 'Giới thiệu một văn bản khác cùng tác giả'], 'Câu hỏi để ngỏ khiến người đọc tự trả lời bằng hành động.'],
    ['m', 'Phương tiện nào <b>không</b> phải là phương tiện phi ngôn ngữ trong văn bản?', 'Đoạn văn mở đầu', ['Bức ảnh minh hoạ', 'Biểu đồ hình cột', 'Sơ đồ mũi tên'], 'Đoạn văn là ngôn ngữ (chữ viết); ảnh, biểu đồ, sơ đồ là phi ngôn ngữ.'],
    ['i', 'Văn bản dùng cả chữ viết, hình ảnh, sơ đồ… gọi là văn bản đa phương …', ['thức', 'đa phương thức'], 'Đa phương thức: phối hợp nhiều cách truyền thông tin.', 'Gõ một từ'],
    ['m', 'Nếu một loài trong quần xã biến mất thì điều gì dễ xảy ra nhất?', 'Các loài liên quan bị ảnh hưởng, mất cân bằng', ['Không có gì thay đổi vì còn rất nhiều loài khác', 'Loài ấy sẽ tự xuất hiện trở lại sau một năm', 'Các loài còn lại đều có nhiều thức ăn hơn trước'], 'Các loài gắn với nhau như mắt xích.'],
    ['t', 'Một văn bản thông tin tốt cần số liệu chính xác, có nguồn đáng tin.', true, 'Thông tin sai làm người đọc hiểu sai vấn đề.'],
    ['m', 'Việc làm nào của em phù hợp nhất với thông điệp Bài 9?', 'Dùng bình nước cá nhân thay chai nhựa dùng một lần', ['Bật điều hoà cả ngày để không khí trong nhà mát mẻ', 'Bắt thú rừng về nuôi để chúng không bị người khác săn', 'Đổ rác xuống sông cho nước cuốn đi, sân trường sạch'], 'Giảm rác nhựa là một cách bảo vệ ngôi nhà chung.'],
    ['i', 'Điền từ còn thiếu cho ba yếu tố cần nhớ khi tóm tắt văn bản thông tin: nhan đề, đề mục và ý …', ['chính', 'ý chính'], 'Tóm tắt là ghi lại các ý chính bằng lời ngắn gọn của mình.', 'Gõ một từ']
  ]);
})();
