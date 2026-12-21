/* ===== 🪜 LỚP 3: CÂU MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO TỪNG BÀI (muc.js) =====
   Cách ghi như muc-l2.js. Chỉ nối thêm bài, thêm hàm vào cuối mảng. 21/12/2026: Toán bài 37–39, Tiếng Việt tuần 16. */
(function () {
  var D = window.MUC_DATA = window.MUC_DATA || {};
  function steps(o) { return { type: 'steps', prompt: o.prompt, visual: o.visual || '', lines: o.lines, explain: o.explain || '', speak: o.speak, key: o.key || o.prompt }; }
  function tap(o) { return { type: 'tap', prompt: o.prompt, tokens: o.tokens, correct: o.correct, end: o.end || '.', explain: o.explain || '', key: o.key || o.prompt + o.tokens.join(' ') }; }
  function sent(ws) { return ws.join(' ').replace(/^./, function (c) { return c.toUpperCase(); }) + '.'; }
  function ord(w) { return Q_order({ prompt: 'Xếp các từ thành câu đúng:', tokens: w, accepts: [w], finish: sent, big: true, explain: 'Câu đúng: <b>' + sent(w) + '</b>', key: 'mo' + w.join('|') }); }
  var NAME = ['Lan', 'Minh', 'Hà', 'Nam', 'Mai', 'An', 'Bình', 'Hoa'];
  var THING = [['quyển vở', 'lớp', 'quyển'], ['cái bánh', 'hộp', 'cái'], ['bông hoa', 'lẵng', 'bông'], ['cây giống', 'hàng', 'cây'], ['viên bi', 'túi', 'viên'], ['quả cam', 'rổ', 'quả']];

  /* ---------- Toán · Bài 37. Chia số có ba chữ số cho số có một chữ số ---------- */
  function m37_share() { var t = pick(THING), d = rnd(3, 9), q = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = q * d;
    return Q_number({ prompt: 'Có ' + n + ' ' + t[0] + ' chia đều vào ' + d + ' ' + t[1] + '. Mỗi ' + t[1] + ' có bao nhiêu ' + t[2] + '?', answer: q, unit: t[2], explain: n + ' : ' + d + ' = ' + q + '. Mỗi ' + t[1] + ' có ' + q + ' ' + t[2] + '.', key: 'm37s' + n + d }); }
  function m37_group() { var t = pick(THING), d = rnd(4, 9), q = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = q * d;
    return Q_number({ prompt: 'Có ' + n + ' ' + t[0] + ', xếp vào các ' + t[1] + ', mỗi ' + t[1] + ' ' + d + ' ' + t[2] + '. Xếp được bao nhiêu ' + t[1] + '?', answer: q, unit: t[1], explain: n + ' : ' + d + ' = ' + q + ' (' + t[1] + ').', key: 'm37g' + n + d }); }
  function m37_rem() { var d = rnd(3, 9), q = rnd(Math.ceil(100 / d), Math.floor(990 / d)), r = rnd(1, d - 1), n = q * d + r;
    return Q_number({ prompt: 'Tính ' + n + ' : ' + d + ' được thương là bao nhiêu? (phép chia có dư)', answer: q, explain: n + ' : ' + d + ' = ' + q + ' (dư ' + r + '). Thử lại: ' + q + ' × ' + d + ' + ' + r + ' = ' + n + '.', key: 'm37r' + n + d }); }
  function m37_box() { var t = pick(THING), d = rnd(4, 9), q = rnd(Math.ceil(100 / d), Math.floor(990 / d)), r = rnd(1, d - 1), n = q * d + r;
    return steps({ prompt: 'Có ' + n + ' ' + t[0] + ', xếp vào các ' + t[1] + ', mỗi ' + t[1] + ' ' + d + ' ' + t[2] + '. Con điền vào ô trống:', lines: [n + ' : ' + d + ' = {' + q + '} (dư {' + r + '})', 'Xếp được nhiều nhất {' + q + '} ' + t[1] + ', còn thừa {' + r + '} ' + t[2] + '.'], explain: n + ' : ' + d + ' = ' + q + ' dư ' + r + '. Số dư bé hơn số chia (' + r + ' < ' + d + ').', key: 'm37b' + n + d }); }
  function m37_x() { var d = rnd(3, 9), x = rnd(Math.ceil(100 / d), Math.floor(999 / d)), n = x * d;
    return steps({ prompt: 'Tìm số còn thiếu: ? × ' + d + ' = ' + n + '. Con điền vào ô trống:', lines: ['Muốn tìm thừa số chưa biết, ta lấy tích chia cho thừa số kia.', '? = ' + n + ' : ' + d + ' = {' + x + '}'], explain: n + ' : ' + d + ' = ' + x + '. Thử lại: ' + x + ' × ' + d + ' = ' + n + '.', key: 'm37x' + n + d }); }
  function m37_two() { var a = rnd(2, 4), b = rnd(2, 3), q = rnd(Math.ceil(100 / (a * b)), Math.floor(999 / (a * b))), n = q * a * b, m = q * b;
    return steps({ prompt: 'Có ' + n + ' bông hoa cắm đều vào ' + a + ' lẵng. Mỗi lẵng lại chia đều thành ' + b + ' bó. Mỗi bó có bao nhiêu bông hoa?', lines: ['Mỗi lẵng có: ' + n + ' : ' + a + ' = {' + m + '} bông.', 'Mỗi bó có: ' + m + ' : ' + b + ' = {' + q + '} bông.'], explain: 'Chia hai lần: ' + n + ' : ' + a + ' = ' + m + ', rồi ' + m + ' : ' + b + ' = ' + q + '.', key: 'm37t' + n + a + b }); }

  /* ---------- Toán · Bài 38. Biểu thức số ---------- */
  function m38_mix() { var a = rnd(100, 300), b = rnd(2, 9), c = rnd(10, 40), k = rnd(0, 1), v = k ? a - b * c : a + b * c;
    if (k && v < 0) { k = 0; v = a + b * c; }
    return Q_number({ prompt: 'Tính giá trị của biểu thức: ' + a + (k ? ' − ' : ' + ') + b + ' × ' + c, answer: v, explain: 'Nhân trước, cộng trừ sau: ' + b + ' × ' + c + ' = ' + (b * c) + '; ' + a + (k ? ' − ' : ' + ') + (b * c) + ' = ' + v + '.', key: 'm38m' + a + b + c + k }); }
  function m38_par() { var a = rnd(12, 60), b = rnd(10, 40), c = rnd(2, 6), v = (a + b) * c;
    return Q_number({ prompt: 'Tính giá trị của biểu thức: (' + a + ' + ' + b + ') × ' + c, answer: v, explain: 'Trong ngoặc trước: ' + a + ' + ' + b + ' = ' + (a + b) + '; ' + (a + b) + ' × ' + c + ' = ' + v + '.', key: 'm38p' + a + b + c }); }
  function m38_div() { var c = rnd(2, 9), q = rnd(10, 40), a = rnd(50, 200), v = a + q;
    return Q_number({ prompt: 'Tính giá trị của biểu thức: ' + a + ' + ' + (q * c) + ' : ' + c, answer: v, explain: 'Chia trước: ' + (q * c) + ' : ' + c + ' = ' + q + '; ' + a + ' + ' + q + ' = ' + v + '.', key: 'm38d' + a + q + c }); }
  function m38_pick() { var a = rnd(20, 60), b = rnd(2, 5), c = rnd(10, 30), r = a + b * c, w = (a + b) * c;
    return Q_choice({ prompt: 'Biểu thức ' + a + ' + ' + b + ' × ' + c + ' có giá trị là:', correct: String(r), wrong: [String(w), String(a + b + c), String(r + 10)], explain: 'Nhân trước: ' + b + ' × ' + c + ' = ' + (b * c) + ', rồi ' + a + ' + ' + (b * c) + ' = ' + r + '. (' + w + ' là kết quả sai khi cộng trước.)', key: 'm38k' + a + b + c }); }
  function m38_st() { var a = rnd(12, 50), b = rnd(10, 40), c = rnd(2, 6);
    return steps({ prompt: 'Tính giá trị biểu thức từng bước: (' + a + ' + ' + b + ') × ' + c, lines: ['(' + a + ' + ' + b + ') × ' + c + ' = {' + (a + b) + '} × ' + c, '= {' + ((a + b) * c) + '}'], explain: 'Làm trong ngoặc trước, rồi nhân.', key: 'm38s' + a + b + c }); }
  function m38_word() { var nm = pick(NAME), n = rnd(3, 6), k = rnd(10, 15), g = rnd(5, 9), t = n * k;
    return steps({ prompt: 'Mẹ mua ' + n + ' túi kẹo, mỗi túi ' + k + ' cái. Mẹ cho ' + nm + ' ' + g + ' cái. Mẹ còn lại bao nhiêu cái kẹo?', lines: ['Mẹ mua tất cả: ' + n + ' × ' + k + ' = {' + t + '} cái.', 'Mẹ còn lại: ' + t + ' − ' + g + ' = {' + (t - g) + '} cái.'], explain: 'Viết gộp: ' + n + ' × ' + k + ' − ' + g + ' = ' + t + ' − ' + g + ' = ' + (t - g) + '.', key: 'm38w' + n + k + g }); }
  function m38_cmp() { var a = rnd(20, 60), b = rnd(2, 5), c = rnd(10, 20), x = a + b * c, y = (a + b) * c;
    return Q_choice({ prompt: 'So sánh: ' + a + ' + ' + b + ' × ' + c + ' ? (' + a + ' + ' + b + ') × ' + c, correct: x < y ? '<' : x > y ? '>' : '=', wrong: ['<', '>', '='], layout: 'sym', explain: a + ' + ' + b + ' × ' + c + ' = ' + x + '; (' + a + ' + ' + b + ') × ' + c + ' = ' + y + '.', key: 'm38c' + a + b + c }); }

  /* ---------- Toán · Bài 39. So sánh số lớn gấp mấy lần số bé ---------- */
  var PAIR = [['con gà', 'con ngỗng', 'kg', 'nặng'], ['thùng nhỏ', 'thùng to', 'l', 'đựng được'], ['cây cau', 'cây dừa', 'm', 'cao'], ['đoạn dây đỏ', 'đoạn dây xanh', 'cm', 'dài']];
  function m39_word() { var p = pick(PAIR), s = rnd(2, 9), k = rnd(2, 6), b = s * k;
    return Q_number({ prompt: p[0].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + p[3] + ' ' + s + ' ' + p[2] + ', ' + p[1] + ' ' + p[3] + ' ' + b + ' ' + p[2] + '. ' + p[1].replace(/^./, function (c) { return c.toUpperCase(); }) + ' ' + p[3] + ' gấp mấy lần ' + p[0] + '?', answer: k, unit: 'lần', explain: 'Lấy số lớn chia số bé: ' + b + ' : ' + s + ' = ' + k + ' (lần).', key: 'm39w' + p[0] + s + k }); }
  function m39_cmp() { var s = rnd(3, 9), k = rnd(2, 8), b = s * k;
    return Q_choice({ prompt: b + ' gấp mấy lần ' + s + '?', correct: k + ' lần', wrong: [(b - s) + ' lần', (k + 1) + ' lần', (k - 1 || k + 2) + ' lần'], explain: b + ' : ' + s + ' = ' + k + '. Chú ý: ' + (b - s) + ' là ' + b + ' hơn ' + s + ' bao nhiêu, không phải gấp mấy lần.', key: 'm39c' + s + k }); }
  function m39_girls() { var m = rnd(4, 9), k = rnd(2, 4), more = m * (k - 1), f = m * k;
    return steps({ prompt: 'Nhóm múa có ' + m + ' bạn nam. Số bạn nữ nhiều hơn số bạn nam ' + more + ' bạn. Hỏi số bạn nữ gấp mấy lần số bạn nam?', lines: ['Số bạn nữ: ' + m + ' + ' + more + ' = {' + f + '} bạn.', 'Số bạn nữ gấp số bạn nam: ' + f + ' : ' + m + ' = {' + k + '} lần.'], explain: 'Tìm số bạn nữ trước (' + f + '), rồi lấy ' + f + ' : ' + m + ' = ' + k + '.', key: 'm39g' + m + k }); }
  function m39_age() { var c = rnd(5, 9), k = rnd(3, 5), d = c * k;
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
  function v16_hd() { var x = pick(HD); return tap({ prompt: 'Chạm vào <b>các từ chỉ hoạt động</b> trong câu:', tokens: x[0], correct: x[1], explain: 'Từ chỉ hoạt động: <b>' + x[1].map(function (i) { return x[0][i]; }).join(', ') + '</b>.', key: 'v316h' + x[0].join(' ') }); }
  var SX = [['Ngôi nhà nằm … trong đám cỏ.', 'sâu', 'xâu'], ['Ngọn hải đăng … sáng mặt biển.', 'soi', 'xoi'], ['Cánh đồng cỏ … mướt.', 'xanh', 'sanh'], ['Mọi người … sàng giúp đỡ nhau.', 'sẵn', 'xẵn'], ['Đàn chim bay … quanh tổ.', 'xung', 'sung'], ['Bầy … bọ cùng nhau ca hát.', 'sâu', 'xâu']];
  function v16_sx() { return sent3(SX, 'v316s', 's/x'); }
  var AO = [['Những ngôi … lấp lánh trên trời.', 'sao', 'sau'], ['Em chạy thật … về nhà.', 'mau', 'mao'], ['Người gác đèn … vệ tàu thuyền.', 'bảo', 'bảu'], ['Hàng … xanh trước ngõ.', 'cau', 'cao'], ['Ngọn hải đăng đứng … sừng sững.', 'cao', 'cau']];
  function v16_ao() { return sent3(AO, 'v316a', 'ao/au'); }
  var QA = [['Chú dế đang làm gì?', ['Chú dế là con gì?', 'Chú dế có màu gì?', 'Chú dế ở đâu?']], ['Người gác đèn làm gì mỗi tối?', ['Người gác đèn là ai?', 'Ngọn hải đăng cao bao nhiêu?', 'Ngọn hải đăng ở đâu?']], ['Các bạn nhỏ đang làm gì?', ['Các bạn nhỏ là ai?', 'Các bạn nhỏ có vui không?', 'Các bạn nhỏ ở đâu?']]];
  function v16_qa() { var x = pick(QA); return Q_choice({ prompt: 'Câu hỏi nào <b>hỏi về hoạt động</b>?', correct: x[0], wrong: x[1], layout: 'list', explain: 'Câu hỏi về hoạt động thường có “làm gì”: “' + x[0] + '”', key: 'v316q' + x[0] }); }
  var SAI = [[['Ngọn', 'hải', 'đăng', 'xoi', 'sáng', 'biển', 'đêm'], 3, 'soi'], [['Bầy', 'xâu', 'bọ', 'ca', 'hát'], 1, 'sâu'], [['Ngôi', 'nhà', 'nhỏ', 'nằm', 'xâu', 'trong', 'cỏ'], 4, 'sâu'], [['Những', 'ngôi', 'sau', 'lấp', 'lánh'], 2, 'sao'], [['Em', 'chạy', 'thật', 'mao', 'về', 'nhà'], 3, 'mau'], [['Sóng', 'biển', 'vỗ', 'rì', 'rào', 'xuốt', 'đêm'], 5, 'suốt']];
  function v16_sai() { var x = pick(SAI); return tap({ prompt: 'Chạm vào <b>từ viết sai chính tả</b> trong câu:', tokens: x[0], correct: [x[1]], explain: 'Từ viết sai là “' + x[0][x[1]] + '”, viết đúng là “<b>' + x[2] + '</b>”.', key: 'v316x' + x[0].join(' ') }); }
  var ORD = [['người gác đèn', 'thắp sáng', 'ngọn hải đăng'], ['chú dế mèn', 'kéo đàn', 'trong', 'đám cỏ'], ['những ngọn hải đăng', 'soi đường', 'cho', 'tàu thuyền'], ['đàn kiến', 'tha mồi', 'về tổ']];
  function v16_ord() { return ord(pick(ORD)); }
  var BP = [['Chú dế mèn đang kéo đàn.', 'đang kéo đàn', ['Chú dế mèn', 'dế mèn đang', 'kéo']], ['Người gác đèn lau sạch ngọn đèn.', 'lau sạch ngọn đèn', ['Người gác đèn', 'ngọn đèn', 'gác đèn lau']], ['Đàn chim bay về tổ.', 'bay về tổ', ['Đàn chim', 'về tổ', 'chim bay']]];
  function v16_bp() { var x = pick(BP); return Q_choice({ prompt: 'Trong câu “' + x[0] + '”, bộ phận nào trả lời câu hỏi <b>Làm gì?</b>', correct: x[1], wrong: x[2], explain: 'Hỏi: Làm gì? → “' + x[1] + '”.', key: 'v316b' + x[0] }); }
  D.w16 = { 2: [v16_hd, v16_sx, v16_ao, v16_qa], 3: [v16_ord, v16_sai, v16_bp, v16_sai] };
})();
