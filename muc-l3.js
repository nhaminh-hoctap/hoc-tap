/* ===== 🪜 LỚP 3: CÂU MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO TỪNG BÀI (muc.js) =====
   Cách ghi như muc-l2.js. Chỉ nối thêm bài, thêm hàm vào cuối mảng. 21/12/2026: Toán bài 37–39, Tiếng Việt tuần 16. */
(function () {
  var D = window.MUC_DATA = window.MUC_DATA || {};
  function steps(o) { return { type: 'steps', prompt: o.prompt, visual: o.visual || '', lines: o.lines, explain: o.explain || '', speak: o.speak, key: o.key || o.prompt }; }
  function tap(o) { return { type: 'tap', prompt: o.prompt, tokens: o.tokens, correct: o.correct, end: o.end || '.', explain: o.explain || '', key: o.key || o.prompt + o.tokens.join(' ') }; }
  function sent(ws) { return ws.join(' ').replace(/^./, function (c) { return c.toUpperCase(); }) + '.'; }
  function ord(w) { return Q_order({ prompt: 'Xếp các từ thành câu đúng:', tokens: w, accepts: [w].concat(ORD2[w.join(' ')] || []), finish: sent, big: true, explain: 'Câu đúng: <b>' + sent(w) + '</b>' + (ORD2[w.join(' ')] ? ' (hoặc: ' + sent(ORD2[w.join(' ')][0]) + ')' : ''), key: 'mo' + w.join('|') }); }
  var ORD2 = { 'chú dế mèn kéo đàn trong đám cỏ': [['trong', 'đám cỏ', 'chú dế mèn', 'kéo đàn'], ['chú dế mèn', 'trong', 'đám cỏ', 'kéo đàn']], 'đàn kiến tha mồi về tổ': [['đàn kiến', 'về tổ', 'tha mồi']] };   /* 22/12/2026: các cách xếp khác cũng đúng */
  var NAME = ['Lan', 'Minh', 'Hà', 'Nam', 'Mai', 'An', 'Bình', 'Hoa'];
  var THING = [['quyển vở', 'thùng', 'quyển'], ['cái bánh', 'thùng', 'cái'], ['gói kẹo', 'thùng', 'gói'], ['cây giống', 'vườn', 'cây'], ['quyển truyện', 'tủ', 'quyển'], ['hộp sữa', 'thùng', 'hộp']];   /* mỗi chỗ chứa hàng chục, hàng trăm */
  var NHO = [['cái bánh', 'hộp', 'cái'], ['viên bi', 'túi', 'viên'], ['quả trứng', 'hộp', 'quả'], ['quả cam', 'túi', 'quả'], ['cái bút', 'hộp', 'cái'], ['cái cốc', 'hộp', 'cái']];   /* mỗi chỗ chứa 4 đến 9 */

  /* ---------- Toán · Bài 37. Chia số có ba chữ số cho số có một chữ số ---------- */
  function m37_share() { var t = pick(THING), d = rnd(3, 9), q = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = q * d;
    return Q_number({ prompt: 'Có ' + n + ' ' + t[0] + ' chia đều vào ' + d + ' ' + t[1] + '. Mỗi ' + t[1] + ' có bao nhiêu ' + t[2] + '?', answer: q, unit: t[2], explain: n + ' : ' + d + ' = ' + q + '. Mỗi ' + t[1] + ' có ' + q + ' ' + t[2] + '.', key: 'm37s' + n + d }); }
  function m37_group() { var t = pick(NHO), d = rnd(4, 9), q = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = q * d;
    return Q_number({ prompt: 'Có ' + n + ' ' + t[0] + ', xếp vào các ' + t[1] + ', mỗi ' + t[1] + ' ' + d + ' ' + t[2] + '. Xếp được bao nhiêu ' + t[1] + '?', answer: q, unit: t[1], explain: n + ' : ' + d + ' = ' + q + ' (' + t[1] + ').', key: 'm37g' + n + d }); }
  function m37_rem() { var d = rnd(3, 9), q = rnd(Math.ceil(100 / d), Math.floor(990 / d)), r = rnd(1, d - 1), n = q * d + r;
    return Q_number({ prompt: 'Tính ' + n + ' : ' + d + ' được thương là bao nhiêu? (phép chia có dư)', answer: q, explain: n + ' : ' + d + ' = ' + q + ' (dư ' + r + '). Thử lại: ' + q + ' × ' + d + ' + ' + r + ' = ' + n + '.', key: 'm37r' + n + d }); }
  function m37_box() { var t = pick(NHO), d = rnd(4, 9), q = rnd(Math.ceil(100 / d), Math.floor(990 / d)), r = rnd(1, d - 1), n = q * d + r;
    return steps({ prompt: 'Có ' + n + ' ' + t[0] + ', xếp vào các ' + t[1] + ', mỗi ' + t[1] + ' ' + d + ' ' + t[2] + '. Con điền vào ô trống:', lines: [n + ' : ' + d + ' = {' + q + '} (dư {' + r + '})', 'Xếp được nhiều nhất {' + q + '} ' + t[1] + ', còn thừa {' + r + '} ' + t[2] + '.'], explain: n + ' : ' + d + ' = ' + q + ' dư ' + r + '. Số dư bé hơn số chia (' + r + ' < ' + d + ').', key: 'm37b' + n + d }); }
  function m37_x() { var d = rnd(3, 9), x = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = x * d;
    return steps({ prompt: 'Tìm số còn thiếu: ? × ' + d + ' = ' + n + '. Con điền vào ô trống:', lines: ['Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số kia.', '? = ' + n + ' : ' + d + ' = {' + x + '}'], explain: n + ' : ' + d + ' = ' + x + '. Thử lại: ' + x + ' × ' + d + ' = ' + n + '.', key: 'm37x' + n + d }); }
  function m37_two() { var a = rnd(2, 4), b = rnd(2, 3), q = rnd(Math.ceil(100 / (a * b)), Math.floor(999 / (a * b))), n = q * a * b, m = q * b;
    return steps({ prompt: 'Có ' + n + ' quyển vở xếp đều lên ' + a + ' xe. Trên mỗi xe, vở lại được chia đều vào ' + b + ' thùng. Mỗi thùng có bao nhiêu quyển vở?', lines: ['Mỗi xe có: ' + n + ' : ' + a + ' = {' + m + '} quyển.', 'Mỗi thùng có: {' + m + '} : ' + b + ' = {' + q + '} quyển.'], explain: 'Chia hai lần: ' + n + ' : ' + a + ' = ' + m + ', rồi ' + m + ' : ' + b + ' = ' + q + '.', key: 'm37t' + n + a + b }); }

  /* ---------- Toán · Bài 38. Biểu thức số ---------- */
  function m38_mix() { var a = rnd(100, 300), b = rnd(2, 9), c = rnd(10, 40), k = rnd(0, 1), v = k ? a - b * c : a + b * c;
    if (k && v < 0) { k = 0; v = a + b * c; }
    return Q_number({ prompt: 'Tính giá trị của biểu thức: ' + a + (k ? ' − ' : ' + ') + b + ' × ' + c, answer: v, explain: 'Nhân trước, cộng trừ sau: ' + b + ' × ' + c + ' = ' + (b * c) + '; ' + a + (k ? ' − ' : ' + ') + (b * c) + ' = ' + v + '.', key: 'm38m' + a + b + c + k }); }
  function m38_par() { var a = rnd(12, 60), b = rnd(10, 40), c = rnd(2, 6), v = (a + b) * c;
    return Q_number({ prompt: 'Tính giá trị của biểu thức: (' + a + ' + ' + b + ') × ' + c, answer: v, explain: 'Trong ngoặc trước: ' + a + ' + ' + b + ' = ' + (a + b) + '; ' + (a + b) + ' × ' + c + ' = ' + v + '.', key: 'm38p' + a + b + c }); }
  function m38_div() { var c = rnd(2, 9), q = rnd(10, 40), a = rnd(50, 200), v = a + q;
    return Q_number({ prompt: 'Tính giá trị của biểu thức: ' + a + ' + ' + (q * c) + ' : ' + c, answer: v, explain: 'Chia trước: ' + (q * c) + ' : ' + c + ' = ' + q + '; ' + a + ' + ' + q + ' = ' + v + '.', key: 'm38d' + a + q + c }); }
  function m38_pick() { var a = rnd(20, 60), b = rnd(2, 5), c = rnd(10, 30), r = a + b * c, w = (a + b) * c;
    return Q_choice({ prompt: 'Biểu thức ' + a + ' + ' + b + ' × ' + c + ' có giá trị là:', correct: N5(r), wrong: [N5(w), N5(a + b + c), N5(r + pick([10, -10]))], explain: 'Nhân trước: ' + b + ' × ' + c + ' = ' + (b * c) + ', rồi ' + a + ' + ' + (b * c) + ' = ' + r + '. (' + N5(w) + ' là kết quả sai khi cộng trước.)', key: 'm38k' + a + b + c }); }
  function m38_st() { var a = rnd(12, 50), b = rnd(10, 40), c = rnd(2, 6);
    return steps({ prompt: 'Tính giá trị biểu thức từng bước: (' + a + ' + ' + b + ') × ' + c, lines: ['(' + a + ' + ' + b + ') × ' + c + ' = {' + (a + b) + '} × ' + c, '= {' + ((a + b) * c) + '}'], explain: 'Làm trong ngoặc trước, rồi nhân.', key: 'm38s' + a + b + c }); }
  function m38_word() { var nm = pick(NAME), n = rnd(3, 6), k = rnd(10, 15), g = rnd(5, 9), t = n * k;
    return steps({ prompt: 'Mẹ mua ' + n + ' túi kẹo, mỗi túi ' + k + ' cái. Mẹ cho ' + nm + ' ' + g + ' cái. Mẹ còn lại bao nhiêu cái kẹo?', lines: ['Mẹ mua tất cả: ' + n + ' × ' + k + ' = {' + t + '} cái.', 'Mẹ còn lại: {' + t + '} − ' + g + ' = {' + (t - g) + '} cái.'], explain: 'Viết gộp: ' + n + ' × ' + k + ' − ' + g + ' = ' + t + ' − ' + g + ' = ' + (t - g) + '.', key: 'm38w' + n + k + g }); }
  function m38_cmp() { var a = rnd(20, 45), b = rnd(2, 5), c = rnd(10, 20), k = rnd(0, 2), A = a + ' + ' + b + ' × ' + c, B = '(' + a + ' + ' + b + ') × ' + c, E = b + ' × ' + c + ' + ' + a, L = k === 1 ? B : A, P = k === 0 ? B : k === 1 ? A : E, x = k === 1 ? (a + b) * c : a + b * c, y = k === 0 ? (a + b) * c : a + b * c;
    return Q_choice({ prompt: 'So sánh: ' + L + ' ? ' + P, correct: x < y ? '<' : x > y ? '>' : '=', wrong: ['<', '>', '='], layout: 'sym', explain: L + ' = ' + N5(x) + '; ' + P + ' = ' + N5(y) + '.', key: 'm38c' + a + b + c + k }); }

  /* ---------- Toán · Bài 39. So sánh số lớn gấp mấy lần số bé ---------- */
  /* [vật bé, vật lớn, đơn vị, động từ, số bé từ, đến, số lớn từ, đến] cho hợp đời thường */
  var PAIR = [['con mèo', 'con dê', 'kg', 'nặng', 3, 6, 12, 36], ['can nhỏ', 'can to', 'l', 'đựng được', 2, 9, 6, 30], ['cây cau', 'cây dừa', 'm', 'cao', 2, 9, 4, 20], ['đoạn dây đỏ', 'đoạn dây xanh', 'cm', 'dài', 2, 9, 4, 54]];
  function m39_word() { var p = pick(PAIR), s, k, b; do { s = rnd(p[4], p[5]); k = rnd(2, 6); b = s * k; } while (b < p[6] || b > p[7]);
    return Q_number({ prompt: p[0].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + p[3] + ' ' + s + ' ' + p[2] + ', ' + p[1] + ' ' + p[3] + ' ' + b + ' ' + p[2] + '. ' + p[1].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + p[3] + ' gấp mấy lần ' + p[0] + '?', answer: k, unit: 'lần', explain: 'Lấy số lớn chia số bé: ' + b + ' : ' + s + ' = ' + k + ' (lần).', key: 'm39w' + p[0] + s + k }); }
  function m39_cmp() { var s = rnd(3, 9), k = rnd(2, 8), b = s * k;
    return Q_choice({ prompt: b + ' gấp mấy lần ' + s + '?', correct: k + ' lần', wrong: [b - s].concat(pick([[k + 1, k + 2], [k + 1, k - 1], [k - 1, k - 2 > 0 ? k - 2 : k + 1]])).map(function (z) { return z + ' lần'; }), explain: b + ' : ' + s + ' = ' + k + '. Chú ý: ' + (b - s) + ' là ' + b + ' hơn ' + s + ' bao nhiêu, không phải gấp mấy lần.', key: 'm39c' + s + k }); }
  function m39_girls() { var m = rnd(4, 9), k = rnd(2, 4), more = m * (k - 1), f = m * k;
    return steps({ prompt: 'Câu lạc bộ múa có ' + m + ' bạn nam. Số bạn nữ nhiều hơn số bạn nam ' + more + ' bạn. Hỏi số bạn nữ gấp mấy lần số bạn nam?', lines: ['Số bạn nữ: ' + m + ' + ' + more + ' = {' + f + '} bạn.', 'Số bạn nữ gấp số bạn nam: {' + f + '} : ' + m + ' = {' + k + '} lần.'], explain: 'Tìm số bạn nữ trước (' + f + '), rồi lấy ' + f + ' : ' + m + ' = ' + k + '.', key: 'm39g' + m + k }); }
  function m39_age() { var x = pick([[5, 6], [6, 5], [6, 6], [7, 5], [7, 6], [8, 4], [8, 5], [8, 6], [9, 4], [9, 5]]), c = x[0], k = x[1], d = c * k;
    return steps({ prompt: 'Con ' + c + ' tuổi, bố ' + d + ' tuổi. Con điền vào ô trống:', lines: ['Tuổi bố gấp tuổi con: ' + d + ' : ' + c + ' = {' + k + '} lần.', 'Bố hơn con: ' + d + ' − ' + c + ' = {' + (d - c) + '} tuổi.'], explain: '“Gấp mấy lần” thì chia, “hơn bao nhiêu” thì trừ.', key: 'm39a' + c + k }); }

  D.t37 = { 2: [m37_share, m37_group, m37_rem], 3: [m37_box, m37_x, m37_two] };
  D.t38 = { 2: [m38_mix, m38_par, m38_div, m38_pick], 3: [m38_st, m38_word, m38_cmp] };
  D.t39 = { 2: [m39_word, m39_cmp, m39_word], 3: [m39_girls, m39_age] };

  /* 3 câu cùng cặp chữ: 1 câu đúng + 2 câu sai (hoặc ngược lại), nhiễu là lỗi chính tả thật */
  function sent3(list, key, lb) { var its = sample(list, 3), wr = Math.random() < 0.4, f = function (it, w) { return it[0].replace(/…[^\s.,]*/, w); };
    var ok = function (it) { return f(it, it[1]); }, bad = function (it) { return f(it, it[2]); }, opts = wr ? [bad(its[0]), ok(its[1]), ok(its[2])] : [ok(its[0]), bad(its[1]), bad(its[2])];
    return Q_choice({ prompt: 'Câu nào viết <b>' + (wr ? 'sai' : 'đúng') + '</b> chính tả? <small>(' + lb + ')</small>', correct: opts[0], wrong: opts.slice(1), layout: 'list', explain: 'Viết đúng:<br>' + its.map(function (it) { return f(it, '<b>' + it[1] + '</b>'); }).join('<br>'), key: key + (wr ? 's' : 'd') + its.map(function (x) { return x[0]; }).join('|') }); }
  /* ---------- Tiếng Việt · Tuần 16: Ngôi nhà trong cỏ – Những ngọn hải đăng (s/x, ao/au, từ chỉ sự vật, hoạt động, hỏi – đáp) ---------- */
  var HD = [[['Chú', 'dế', 'mèn', 'kéo', 'đàn'], [3]], [['Bác', 'cào', 'cào', 'nhảy', 'tanh', 'tách'], [3]], [['Chú', 'bộ', 'đội', 'đứng', 'gác', 'trên', 'đảo'], [3, 4]], [['Đàn', 'chim', 'hót', 'líu', 'lo'], [2]], [['Các', 'chú', 'bộ', 'đội', 'canh', 'giữ', 'biển', 'đảo'], [4, 5]], [['Sóng', 'biển', 'vỗ', 'vào', 'bờ', 'cát'], [2]]];
  function v16_hd() { var x = pick(HD); return tap({ prompt: 'Chạm vào <b>từ chỉ hoạt động</b> trong câu' + (x[1].length > 1 ? ' <small>(có ' + x[1].length + ' chỗ)</small>' : '') + ':', tokens: x[0], correct: x[1], explain: 'Từ chỉ hoạt động: <b>' + x[1].map(function (i) { return x[0][i]; }).join(', ') + '</b>.', key: 'v316h' + x[0].join(' ') }); }
  var SX = [['Ngôi nhà nằm … trong đám cỏ.', 'sâu', 'xâu'], ['Ngọn hải đăng … sáng mặt biển.', 'soi', 'xoi'], ['Cánh đồng cỏ … mướt.', 'xanh', 'sanh'], ['Mọi người … sàng giúp đỡ nhau.', 'sẵn', 'xẵn'], ['Đàn chim bay … quanh tổ.', 'xung', 'sung'], ['Bầy … bọ cùng nhau ca hát.', 'sâu', 'xâu']];
  function v16_sx() { return sent3(SX, 'v316s', 's/x'); }
  var AO = [['Những ngôi … lấp lánh trên trời.', 'sao', 'sau'], ['Em chạy thật … về nhà.', 'mau', 'mao'], ['Người gác đèn … vệ tàu thuyền.', 'bảo', 'bảu'], ['Bà bổ quả … để têm trầu.', 'cau', 'cao'], ['Ngọn hải đăng đứng … sừng sững.', 'cao', 'cau']];
  function v16_ao() { return sent3(AO, 'v316a', 'ao/au'); }
  var QA = [['Chú dế đang làm gì?', ['Chú dế là con gì?', 'Chú dế có màu gì?', 'Chú dế ở đâu?']], ['Người gác đèn làm gì mỗi tối?', ['Người gác đèn là ai?', 'Ngọn hải đăng cao bao nhiêu?', 'Ngọn hải đăng ở đâu?']], ['Các bạn nhỏ đang làm gì?', ['Các bạn nhỏ là ai?', 'Các bạn nhỏ có vui không?', 'Các bạn nhỏ ở đâu?']]];
  function v16_qa() { var x = pick(QA); return Q_choice({ prompt: 'Câu hỏi nào <b>hỏi về hoạt động</b>?', correct: x[0], wrong: x[1], layout: 'list', explain: 'Câu hỏi về hoạt động thường có “làm gì”: “' + x[0] + '”', key: 'v316q' + x[0] }); }
  var SAI = [[['Ngọn', 'hải', 'đăng', 'xoi', 'sáng', 'biển', 'đêm'], 3, 'soi'], [['Bầy', 'xâu', 'bọ', 'ca', 'hát'], 1, 'sâu'], [['Ngôi', 'nhà', 'nhỏ', 'nằm', 'xâu', 'trong', 'cỏ'], 4, 'sâu'], [['Những', 'ngôi', 'sau', 'lấp', 'lánh'], 2, 'sao'], [['Em', 'chạy', 'thật', 'mao', 'về', 'nhà'], 3, 'mau'], [['Sóng', 'biển', 'vỗ', 'rì', 'rào', 'xuốt', 'đêm'], 5, 'suốt']];
  function v16_sai() { var x = pick(SAI); return tap({ prompt: 'Chạm vào <b>từ viết sai chính tả</b> trong câu:', tokens: x[0], correct: [x[1]], explain: 'Từ viết sai là “' + x[0][x[1]] + '”, viết đúng là “<b>' + x[2] + '</b>”.', key: 'v316x' + x[0].join(' ') }); }
  var ORD = [['người gác đèn', 'thắp sáng', 'ngọn hải đăng'], ['chú dế mèn', 'kéo đàn', 'trong', 'đám cỏ'], ['những ngọn hải đăng', 'soi đường', 'cho', 'tàu thuyền'], ['đàn kiến', 'tha mồi', 'về tổ']];
  function v16_ord() { return ord(pick(ORD)); }
  var BP = [['Chú dế mèn đang kéo đàn.', 'đang kéo đàn', ['Chú dế mèn', 'dế mèn đang kéo', 'đàn']], ['Người gác đèn lau sạch ngọn đèn.', 'lau sạch ngọn đèn', ['Người gác đèn', 'ngọn đèn', 'gác đèn lau sạch ngọn']], ['Đàn chim bay về tổ.', 'bay về tổ', ['Đàn chim', 'về tổ', 'chim bay về']]];
  function v16_bp() { var x = pick(BP); return Q_choice({ prompt: 'Trong câu “' + x[0] + '”, bộ phận nào trả lời câu hỏi <b>Làm gì?</b>', correct: x[1], wrong: x[2], explain: 'Hỏi: Làm gì? → “' + x[1] + '”.', key: 'v316b' + x[0] }); }
  D.w16 = { 2: [v16_hd, v16_sx, v16_ao, v16_qa], 3: [v16_ord, v16_sai, v16_bp, v16_sai] };

  /* ---------- Toán · Bài 36 (nhân số có ba chữ số với số có một chữ số), 40–44 (luyện tập chung, ôn tập cuối học kì 1) ---------- */
  function m36_word() { var t = pick(THING), b = rnd(2, 4), a = rnd(102, Math.floor(999 / b));
    return Q_number({ prompt: 'Mỗi ' + t[1] + ' có ' + a + ' ' + t[0] + '. Hỏi ' + b + ' ' + t[1] + ' như thế có tất cả bao nhiêu ' + t[0] + '?', answer: a * b, unit: t[2], explain: a + ' × ' + b + ' = ' + (a * b) + ' (' + t[2] + ').', key: 'm36w' + a + b + t[0] }); }
  function m36_x() { var b = rnd(2, 6), q = rnd(102, Math.floor(999 / b));
    return Q_number({ prompt: 'Tìm số thích hợp: <b>? : ' + b + ' = ' + q + '</b>', answer: q * b, explain: 'Số bị chia = thương × số chia: ' + q + ' × ' + b + ' = ' + (q * b) + '.', key: 'm36x' + b + q }); }
  function m36_col() { var b = rnd(2, 4), a = rnd(105, Math.floor(999 / b)), u = (a % 10) * b, t = Math.floor(a / 10) % 10, h = Math.floor(a / 100), c1 = Math.floor(u / 10), tt = t * b + c1, c2 = Math.floor(tt / 10), hh = h * b + c2;
    return steps({ prompt: 'Đặt tính rồi tính <b>' + a + ' × ' + b + '</b>. Con điền từng bước (nhân từ phải sang trái):', lines: [(a % 10) + ' × ' + b + ' = {' + u + '}, viết {' + (u % 10) + '}' + (c1 ? ', nhớ ' + c1 : ''), t + ' × ' + b + (c1 ? ' = ' + (t * b) + ', thêm ' + c1 + ' bằng {' + tt + '}' : ' = {' + tt + '}') + ', viết {' + (tt % 10) + '}' + (c2 ? ', nhớ ' + c2 : ''), h + ' × ' + b + (c2 ? ' = ' + (h * b) + ', thêm ' + c2 + ' bằng {' + hh + '}' : ' = {' + hh + '}'), 'Vậy ' + a + ' × ' + b + ' = {' + (a * b) + '}'], explain: a + ' × ' + b + ' = ' + (a * b) + '.', key: 'm36c' + a + b }); }
  function m36_sell() { var b = rnd(3, 4), a = rnd(110, Math.floor(900 / b)), p = a * b, c = rnd(50, p - 50);
    return steps({ prompt: 'Cửa hàng nhập về ' + b + ' xe gạo, mỗi xe ' + a + ' kg. Cửa hàng đã bán ' + c + ' kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?', lines: ['Cửa hàng có: ' + a + ' × ' + b + ' = {' + p + '} kg.', 'Còn lại: {' + p + '} − ' + c + ' = {' + (p - c) + '} kg.'], explain: a + ' × ' + b + ' = ' + p + '; ' + p + ' − ' + c + ' = ' + (p - c) + ' (kg).', key: 'm36s' + a + b + c }); }
  function m36_side() { var n = pick([3, 4]), a = rnd(105, Math.floor(999 / n));
    return Q_number({ prompt: 'Một khu đất hình ' + (n === 3 ? 'tam giác có ba cạnh' : 'vuông có bốn cạnh') + ' bằng nhau, mỗi cạnh dài ' + a + ' m. Tổng độ dài các cạnh là bao nhiêu mét?', answer: a * n, unit: 'm', explain: a + ' × ' + n + ' = ' + (a * n) + ' (m).', key: 'm36d' + n + a }); }
  function m36_more() { var b = rnd(2, 4), a = rnd(105, Math.floor(950 / b)), c = rnd(10, 49), v = a * b + c;
    return Q_number({ prompt: 'Tính: <b>' + a + ' × ' + b + ' + ' + c + ' = ?</b>', answer: v, explain: 'Tính lần lượt: ' + a + ' × ' + b + ' = ' + (a * b) + '; ' + (a * b) + ' + ' + c + ' = ' + v + '.', key: 'm36m' + a + b + c }); }
  function m41_tbl() { var a = rnd(2, 9), b = rnd(2, 9), k = rnd(0, 2);
    if (k === 2) return Q_number({ prompt: 'Tìm số thích hợp: <b>' + (a * b) + ' : ? = ' + a + '</b>', answer: b, explain: 'Số chia = số bị chia : thương: ' + (a * b) + ' : ' + a + ' = ' + b + '.', key: 'm41t' + a + b + k });
    return Q_number({ prompt: 'Tìm số thích hợp: <b>' + (k ? a + ' × ?' : '? × ' + a) + ' = ' + (a * b) + '</b>', answer: b, explain: 'Thừa số chưa biết = tích : thừa số đã biết: ' + (a * b) + ' : ' + a + ' = ' + b + '.', key: 'm41t' + a + b + k }); }
  function m41_back() { var m = rnd(3, 9), x = rnd(4, 12), c = rnd(5, 30), e = x * m + c;
    return steps({ prompt: 'Nghĩ một số, nhân số đó với ' + m + ' rồi cộng ' + c + ' thì được <b>' + e + '</b>. Tìm số đã nghĩ. Con tính ngược lại:', lines: ['Trước khi cộng ' + c + ': ' + e + ' − ' + c + ' = {' + (x * m) + '}', 'Trước khi nhân ' + m + ': {' + (x * m) + '} : ' + m + ' = {' + x + '}'], explain: 'Tính ngược: ' + e + ' − ' + c + ' = ' + (x * m) + '; ' + (x * m) + ' : ' + m + ' = ' + x + '.', key: 'm41b' + m + x + c }); }
  function m42_val() { var c = rnd(2, 9), q = rnd(12, 60), b = rnd(10, 90), a = q * c + b;
    return Q_number({ prompt: 'Tính giá trị biểu thức: <b>(' + a + ' − ' + b + ') : ' + c + '</b>', answer: q, explain: 'Trong ngoặc trước: ' + a + ' − ' + b + ' = ' + (a - b) + '; rồi ' + (a - b) + ' : ' + c + ' = ' + q + '.', key: 'm42v' + a + b + c }); }
  function m42_left() { var a = rnd(2, 9), b = rnd(10, 60), c = rnd(10, 99), v = c + a * b;
    return Q_number({ prompt: 'Tính giá trị biểu thức: <b>' + c + ' + ' + a + ' × ' + b + '</b>', answer: v, explain: 'Nhân trước, cộng sau: ' + a + ' × ' + b + ' = ' + (a * b) + '; ' + c + ' + ' + (a * b) + ' = ' + v + '.', key: 'm42l' + a + b + c }); }
  function m43_mm() { var a = rnd(2, 15), b = rnd(1, 9);
    return Q_number({ prompt: '<b>' + a + ' cm ' + b + ' mm = ? mm</b>', answer: a * 10 + b, unit: 'mm', explain: '1 cm = 10 mm, nên ' + a + ' cm = ' + (a * 10) + ' mm; ' + (a * 10) + ' + ' + b + ' = ' + (a * 10 + b) + ' mm.', key: 'm43m' + a + b }); }
  function cs(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }   /* 1000 → 1 000 như SGK */
  function m43_g() { var g = pick([120, 150, 200, 250, 300]), n = rnd(2, 3), it = pick(['gói kẹo', 'hộp bánh', 'gói mì']);
    return Q_number({ prompt: 'Mỗi ' + it + ' cân nặng ' + g + ' g. Hỏi ' + n + ' ' + it + ' như thế cân nặng bao nhiêu gam?', answer: g * n, unit: 'g', explain: g + ' × ' + n + ' = ' + cs(g * n) + ' (g).', key: 'm43g' + g + n + it }); }
  function m43_temp() { var a = rnd(15, 25), k = rnd(3, 9), up = Math.random() < 0.6;
    return Q_number({ prompt: 'Buổi ' + (up ? 'sáng' : 'trưa') + ' nhiệt độ là ' + a + ' °C. Đến ' + (up ? 'trưa nhiệt độ tăng thêm' : 'tối nhiệt độ giảm đi') + ' ' + k + ' °C. Buổi ' + (up ? 'trưa' : 'tối') + ' nhiệt độ là bao nhiêu độ C?', answer: up ? a + k : a - k, unit: '°C', explain: (up ? a + ' + ' + k : a + ' − ' + k) + ' = ' + (up ? a + k : a - k) + ' (°C).', key: 'm43t' + a + k + up }); }
  function m43_ml() { var v = pick([500, 750, 1000]), c = pick([100, 150, 200]), n = rnd(2, 3); if (c * n >= v) return m43_ml();
    return steps({ prompt: 'Chai nước có ' + cs(v) + ' ml. Rót ra ' + n + ' cốc, mỗi cốc ' + c + ' ml. Chai còn bao nhiêu mi-li-lít nước?', lines: ['Đã rót ra: ' + c + ' × ' + n + ' = {' + (c * n) + '} ml.', 'Chai còn: ' + cs(v) + ' − {' + (c * n) + '} = {' + (v - c * n) + '} ml.'], explain: c + ' × ' + n + ' = ' + (c * n) + '; ' + cs(v) + ' − ' + (c * n) + ' = ' + (v - c * n) + ' (ml).', key: 'm43l' + v + c + n }); }
  function m43_bal() { var w = pick([100, 200, 300]), W = pick([500, 700, 1000]), it = pick(['quả xoài', 'túi nho', 'túi táo']); if (W <= w) return m43_bal();
    return Q_number({ prompt: 'Cân thăng bằng: đĩa bên trái có ' + it + ' và quả cân ' + w + ' g; đĩa bên phải có quả cân ' + (W === 1000 ? '1 kg' : W + ' g') + '. ' + it.charAt(0).toUpperCase() + it.slice(1) + ' nặng bao nhiêu gam?', answer: W - w, unit: 'g', explain: (W === 1000 ? '1 kg = 1 000 g. ' : '') + cs(W) + ' − ' + w + ' = ' + (W - w) + ' (g).', key: 'm43b' + w + W }); }
  function m43_kg() { var g = pick([150, 250, 350, 450, 600, 750]);
    return Q_number({ prompt: '<b>1 kg − ' + g + ' g = ? g</b>', answer: 1000 - g, unit: 'g', explain: '1 kg = 1 000 g; 1 000 − ' + g + ' = ' + (1000 - g) + ' g.', key: 'm43k' + g }); }
  D.t36 = { 2: [m36_word, m36_x, m36_side, m36_more], 3: [m36_col, m36_sell, m36_more] };
  D.t40 = { 2: [m37_share, m38_mix, m39_word, m37_rem, m36_word], 3: [m37_two, m38_word, m39_age, m38_st, m36_sell] };
  D.t41 = { 2: [m36_word, m37_group, m41_tbl, m36_x], 3: [m36_col, m37_box, m41_back, m37_two] };
  D.t42 = { 2: [m38_mix, m38_par, m38_div, m42_val, m42_left], 3: [m38_st, m38_word, m38_cmp, m42_val] };
  D.t43 = { 2: [m43_mm, m43_g, m43_temp, m43_kg], 3: [m43_ml, m43_bal, m43_kg, m36_side] };
  D.t44 = { 2: [m36_word, m37_rem, m38_par, m43_g, m41_tbl], 3: [m37_two, m38_word, m39_girls, m43_ml, m41_back] };

  /* ---------- Toán · Bài 45, 46. Các số có bốn chữ số, so sánh các số trong phạm vi 10 000 (đầu học kì 2) ---------- */
  function n4() { return rnd(1000, 9999); }
  function m45_place() { var a = rnd(1, 9), b = rnd(0, 9), c = rnd(0, 9), d = rnd(0, 9), n = a * 1000 + b * 100 + c * 10 + d;
    return Q_number({ prompt: 'Số gồm <b>' + a + ' nghìn, ' + b + ' trăm, ' + c + ' chục và ' + d + ' đơn vị</b> viết là:', answer: n, explain: a + ' nghìn, ' + b + ' trăm, ' + c + ' chục, ' + d + ' đơn vị: ' + cs(n) + '.', key: 'm45p' + n }); }
  function m45_digit() { var n = n4(), w = rnd(0, 3), nm = ['nghìn', 'trăm', 'chục', 'đơn vị'][w];
    return Q_number({ prompt: 'Trong số <b>' + cs(n) + '</b>, chữ số hàng ' + nm + ' là chữ số nào?', answer: +String(n)[w], explain: cs(n) + ': hàng nghìn ' + String(n)[0] + ', hàng trăm ' + String(n)[1] + ', hàng chục ' + String(n)[2] + ', hàng đơn vị ' + String(n)[3] + '.', key: 'm45d' + n + w }); }
  function m45_sum() { var n = n4(), d = String(n).split('').map(Number);
    return steps({ prompt: 'Viết số <b>' + cs(n) + '</b> thành tổng các nghìn, trăm, chục, đơn vị:', lines: [cs(n) + ' = {' + d[0] * 1000 + '} + {' + d[1] * 100 + '} + {' + d[2] * 10 + '} + {' + d[3] + '}'], explain: cs(n) + ' = ' + cs(d[0] * 1000) + ' + ' + (d[1] * 100) + ' + ' + (d[2] * 10) + ' + ' + d[3] + '.', key: 'm45s' + n }); }
  function m45_round() { var k = rnd(0, 2), n = k === 0 ? rnd(1, 8) * 1000 + rnd(1, 999) : rnd(1000, 9989), q = ['số tròn nghìn liền sau', 'số liền sau', 'số liền trước'][k], a = k === 0 ? (Math.floor(n / 1000) + 1) * 1000 : k === 1 ? n + 1 : n - 1;
    return Q_number({ prompt: 'Tìm ' + q + ' của số <b>' + cs(n) + '</b>.', answer: a, explain: k === 0 ? 'Các số tròn nghìn: …; ' + cs(Math.floor(n / 1000) * 1000) + '; ' + cs(a) + '; … Số tròn nghìn liền sau ' + cs(n) + ' là ' + cs(a) + '.' : q.charAt(0).toUpperCase() + q.slice(1) + ' của ' + cs(n) + ' là ' + cs(a) + '.', key: 'm45r' + n + k }); }
  function m45_make() { var ds; do { ds = sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 4); } while (ds.filter(function (x) { return x > 0; }).length < 2); var big = Math.random() < 0.5;
    var s = ds.slice().sort(function (a, b) { return big ? b - a : a - b; }); if (!big && s[0] === 0) { var j = s.findIndex(function (x) { return x > 0; }); s.splice(0, 0, s.splice(j, 1)[0]); }
    var n = +s.join('');
    return Q_number({ prompt: 'Từ bốn chữ số <b>' + ds.join(', ') + '</b>, hãy lập số <b>' + (big ? 'lớn nhất' : 'bé nhất') + '</b> có bốn chữ số khác nhau.', answer: n, explain: big ? 'Xếp các chữ số từ lớn đến bé: ' + cs(n) + '.' : 'Xếp các chữ số từ bé đến lớn, chữ số 0 không đứng đầu: ' + cs(n) + '.', key: 'm45m' + ds.join('') + big }); }
  function m46_max() { var L = uniq([n4(), n4(), n4(), n4()]); var base = rnd(1, 9) * 1000 + rnd(0, 9) * 100; L = uniq([base + rnd(0, 99), base + rnd(0, 99), base + rnd(0, 99), n4()]); if (L.length < 4) return m46_max(); var big = Math.random() < 0.5, a = big ? Math.max.apply(null, L) : Math.min.apply(null, L);
    return Q_number({ prompt: 'Số ' + (big ? 'lớn nhất' : 'bé nhất') + ' trong các số <b>' + L.map(cs).join('; ') + '</b> là số nào?', answer: a, explain: 'So sánh từ hàng nghìn, rồi hàng trăm, hàng chục, hàng đơn vị: số ' + (big ? 'lớn nhất' : 'bé nhất') + ' là ' + cs(a) + '.', key: 'm46m' + L.join() }); }
  function m46_ord() { var base = rnd(1, 8) * 1000, L; do { L = uniq([base + rnd(0, 999), base + rnd(0, 999), base + rnd(0, 999), base + 1000 + rnd(0, 999)]); } while (L.length < 4);
    var s = L.slice().sort(function (a, b) { return a - b; }).map(cs);
    return Q_order({ prompt: 'Sắp xếp các số theo thứ tự từ bé đến lớn:', tokens: s, accepts: [s], explain: s.join(' < ') + '.', key: 'm46o' + s.join() }); }
  function m46_between() { var a = rnd(1, 7) * 1000 + rnd(1, 9) * 100 + rnd(1, 99), b = a + rnd(3, 9) * 100, lo = Math.floor(a / 100) + 1, hi = Math.ceil(b / 100) - 1, n = hi - lo + 1;
    return Q_number({ prompt: 'Có bao nhiêu số tròn trăm lớn hơn <b>' + cs(a) + '</b> và bé hơn <b>' + cs(b) + '</b>?', answer: n, explain: 'Các số đó là: ' + Array.from({ length: n }, function (_, i) { return cs((lo + i) * 100); }).join('; ') + ' (' + n + ' số).', key: 'm46b' + a + b }); }
  function m46_x() { var t = rnd(2, 9), a = t * 1000 - rnd(1, 999), b = t * 1000 + rnd(1, 999);
    return Q_number({ prompt: 'Tìm số tròn nghìn thích hợp: <b>' + cs(a) + ' < ? < ' + cs(b) + '</b>.', answer: t * 1000, explain: 'Số tròn nghìn duy nhất nằm giữa ' + cs(a) + ' và ' + cs(b) + ' là ' + cs(t * 1000) + '.', key: 'm46x' + a + b }); }
  D.t45 = { 2: [m45_place, m45_digit, m45_sum, m45_round], 3: [m45_make, m45_round, m45_sum] };
  D.t46 = { 2: [m46_max, m46_ord, m45_digit, m45_place], 3: [m46_between, m46_x, m45_make] };
})();
