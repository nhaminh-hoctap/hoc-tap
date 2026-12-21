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
  var NH = [['Chị gió đi qua cánh đồng, vuốt ve những bông lúa.', ['chị', 'vuốt ve'], 'chị'], ['Bác mặt trời đạp xe qua đỉnh núi.', ['bác', 'đạp xe'], 'bác'], ['Những chú gà con đang tung tăng đi học.', ['đi học', 'tung tăng'], 'đi học']];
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
  function t24_lcd() { var b = ri(3, 12), d; do { d = ri(3, 12); } while (d === b); var a = ri(1, b - 1), c = ri(1, d - 1);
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
  function v6_hv2() { var x = pick(HV); return { t: 'i', q: 'Yếu tố Hán Việt nào có nghĩa là “<b>' + x[1] + '</b>” và có mặt trong các từ ' + x[2].replace(new RegExp(x[0], 'g'), '…') + '?', a: [x[0], x[0].replace('ủy', 'uỷ').replace('ỏa', 'oả')], e: '“' + x[0] + '” nghĩa là ' + x[1] + ': ' + x[2] + '.', h: 'Gõ một tiếng' }; }
  var TN = [['Chân cứng đá', 'mềm', 'cứng'], ['Hô mưa gọi', 'gió', 'mưa'], ['Lên thác xuống', 'ghềnh', 'thác'], ['Một nắng hai', 'sương', 'nắng'], ['Mưa thuận gió', 'hòa', 'thuận'], ['Non xanh nước', 'biếc', 'xanh'],
    ['Dời non lấp', 'biển', 'non'], ['Vào sinh ra', 'tử', 'sinh'], ['Chân lấm tay', 'bùn', 'lấm'], ['Đồng cam cộng', 'khổ', 'cam'], ['Uống nước nhớ', 'nguồn', ''], ['Lá lành đùm lá', 'rách', 'lành'], ['Nước chảy đá', 'mòn', ''], ['Nhanh như', 'cắt', '']];
  function v6_tn() { var x = pick(TN); return { t: 'i', q: 'Điền tiếng còn thiếu để hoàn chỉnh thành ngữ, tục ngữ: <b>' + x[0] + ' …</b>', a: [x[1], x[1].replace('òa', 'oà')], e: x[0] + ' ' + x[1] + '.', h: 'Gõ một tiếng' }; }
  function v6_dn() { var L = TN.filter(function (x) { return x[2]; }), x = pick(L); var ws = (x[0] + ' ' + x[1]).split(' ');
    return { t: 'i', q: 'Thành ngữ “<b>' + x[0] + ' ' + x[1] + '</b>” được tạo theo lối đối. Tiếng nào đối với tiếng “<b>' + x[2] + '</b>”?', a: [x[1], x[1].replace('òa', 'oà')], e: '“' + x[2] + '” đối với “' + x[1] + '” (' + ws.join(' ') + ').', h: 'Gõ một tiếng' }; }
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
  function t28_place() { var n = ri(2, 9), m = ri(1, 99), v = r3(-(n + m / 1000));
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
})();
