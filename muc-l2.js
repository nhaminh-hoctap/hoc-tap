/* ===== 🪜 LỚP 2: CÂU MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO TỪNG BÀI (muc.js) =====
   MUC_DATA[<mã bài>] = {2: [hàm sinh câu], 3: [hàm sinh câu]}. Mức 1 là các câu sẵn có của bài. Bài chưa có ở đây thì chỉ có Mức 1 + Kiểm tra bài.
   Dạng câu: như các bài (Q_choice, Q_number, Q_order) + 'steps' (điền lời giải từng bước: lines với {đáp án}) + 'tap' (chạm từ trong câu: tokens, correct).
   Chỉ nối thêm bài, thêm hàm vào cuối mảng. 21/12/2026: chủ đề 6 Toán (bài 29–32), Tiếng Việt tuần 16. */
(function () {
  var D = window.MUC_DATA = window.MUC_DATA || {};
  var THU = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function steps(o) { return { type: 'steps', prompt: o.prompt, visual: o.visual || '', lines: o.lines, explain: o.explain || '', speak: o.speak, key: o.key || o.prompt }; }
  function tap(o) { return { type: 'tap', prompt: o.prompt, tokens: o.tokens, correct: o.correct, end: o.end || '.', explain: o.explain || '', key: o.key || o.prompt + o.tokens.join(' ') }; }
  function sent(ws) { return ws.join(' ').replace(/^./, function (c) { return c.toUpperCase(); }) + '.'; }
  function ord(o) { return Q_order({ prompt: o.prompt || 'Xếp các từ thành câu đúng:', tokens: o.w, accepts: [o.w].concat(o.a || []), finish: sent, big: true, explain: 'Câu đúng: <b>' + sent(o.w) + '</b>' + (o.a ? ' (hoặc: ' + sent(o.a[0]) + ')' : ''), key: 'mo' + o.w.join('|') }); }   /* a: các cách xếp khác cũng đúng */
  var NAME = ['Lan', 'Minh', 'Hà', 'Nam', 'Mai', 'An', 'Bình', 'Hoa'];

  /* ---------- Toán · Bài 29. Ngày – giờ, giờ – phút ---------- */
  function m29_later() { var nm = pick(NAME), h = rnd(6, 8), k = rnd(1, 2), act = pick(['ăn sáng', 'đến trường', 'đi tập thể dục']);
    return Q_number({ prompt: nm + ' thức dậy lúc ' + h + ' giờ sáng. Sau đó ' + k + ' giờ, ' + nm + ' ' + act + '. Hỏi ' + nm + ' ' + act + ' lúc mấy giờ sáng?', answer: h + k, unit: 'giờ', explain: h + ' giờ thêm ' + k + ' giờ là ' + (h + k) + ' giờ.', key: 'm29l' + h + k + act }); }
  function m29_pm() { var x = pick([['em ngủ trưa dậy', 13, 14], ['bà tưới cây', 16, 17], ['bố đi làm về', 17, 18], ['cả nhà ăn tối', 18, 19], ['em xem phim hoạt hình', 19, 20], ['em đi ngủ', 21, 21], ['lớp em tan học', 16, 17], ['các bạn đá bóng ngoài sân', 16, 17], ['em ngồi vào bàn học bài', 19, 20], ['cửa hàng đóng cửa', 21, 22], ['tàu vào ga', 13, 22]]), h = rnd(x[1], x[2]), ev = x[0], c = h <= 18 ? 'chiều' : h < 22 ? 'tối' : 'đêm';
    return Q_number({ prompt: 'Lúc ' + (h - 12) + ' giờ ' + c + ', ' + ev + '. ' + (h - 12) + ' giờ ' + c + ' còn gọi là mấy giờ?', answer: h, unit: 'giờ', explain: 'Buổi chiều, tối và đêm: thêm 12. ' + (h - 12) + ' + 12 = ' + h + ', vậy là ' + h + ' giờ.', key: 'm29p' + h + ev }); }
  function m29_dur() { var nm = pick(NAME), a = rnd(7, 8), b = rnd(10, 11);
    return Q_number({ prompt: nm + ' học ở trường từ ' + a + ' giờ đến ' + b + ' giờ sáng. ' + nm + ' học trong mấy giờ?', answer: b - a, unit: 'giờ', explain: 'Từ ' + a + ' giờ đến ' + b + ' giờ: ' + b + ' − ' + a + ' = ' + (b - a) + ' giờ.', key: 'm29d' + a + b }); }
  function m29_half() { var h = rnd(7, 9), a, b; if (rnd(0, 2)) { a = rnd(7, 10); b = rnd(13, 17); return Q_number({ prompt: 'Từ ' + a + ' giờ sáng đến ' + (b - 12) + ' giờ chiều cùng ngày là mấy giờ?', answer: b - a, unit: 'giờ', explain: (b - 12) + ' giờ chiều là ' + b + ' giờ. ' + b + ' − ' + a + ' = ' + (b - a) + ' giờ.', key: 'm29h' + a + '_' + b }); }
    return Q_number({ prompt: 'Từ ' + h + ' giờ sáng đến ' + h + ' giờ tối là mấy giờ?', answer: 12, unit: 'giờ', explain: h + ' giờ tối là ' + (h + 12) + ' giờ. ' + (h + 12) + ' − ' + h + ' = 12 giờ (nửa ngày).', key: 'm29h' + h }); }
  function m29_min() { var k = pick([1, 2]), a, x, t; if (rnd(0, 3)) { t = pick([60, 60, 50, 40]); a = 5 * rnd(2, t / 5 - 2); x = pick(['tập đàn', 'đọc sách', 'vẽ tranh', 'nhảy dây']); return Q_choice({ prompt: 'Buổi sáng em ' + x + ' ' + a + ' phút, buổi chiều em ' + x + ' ' + (t - a) + ' phút. Cả hai buổi em ' + x + ' bao lâu?', correct: t < 60 ? t + ' phút' : '1 giờ', wrong: t < 60 ? ['1 giờ', '2 giờ', t - 10 + ' phút'] : ['2 giờ', '100 phút', (a === 30 ? 50 : 60 - a) + ' phút'], explain: a + ' phút + ' + (t - a) + ' phút = ' + (t < 60 ? t + ' phút, chưa đủ 60 phút nên chưa được 1 giờ.' : '60 phút = 1 giờ.'), key: 'm29m' + a + x + (t < 60 ? t : '') }); }
    return Q_choice({ prompt: k === 1 ? 'Em đọc truyện trong 1 giờ. Vậy em đọc truyện trong bao nhiêu phút?' : 'Một trận bóng đá trẻ em gồm 2 hiệp, mỗi hiệp 30 phút. Cả trận dài bao lâu?', correct: k === 1 ? '60 phút' : '1 giờ', wrong: k === 1 ? ['30 phút', '100 phút', '12 phút'] : ['30 phút', '2 giờ', '50 phút'], explain: k === 1 ? '1 giờ = 60 phút.' : '30 phút + 30 phút = 60 phút = 1 giờ.', key: 'm29m' + k }); }
  function m29_sleep() { var a = rnd(8, 10), b = rnd(4, 7), x = 12 - a, c = a > 9 ? ' giờ đêm' : ' giờ tối', T = pick([['Bé ngủ lúc ', ' và thức dậy lúc ', 'Bé ngủ'], ['Tàu đêm rời ga lúc ', ' và đến nơi lúc ', 'Tàu chạy'], ['Chú bảo vệ bắt đầu ca trực lúc ', ' và hết ca lúc ', 'Chú trực']]); if (T[2] === 'Bé ngủ' && b < 5) b = 6;
    return steps({ prompt: T[0] + a + c + T[1] + b + ' giờ sáng hôm sau. ' + T[2] + ' bao nhiêu giờ? Con điền vào ô trống:', lines: ['Từ ' + a + c + ' đến 12 giờ đêm: {' + x + '} giờ.', 'Từ 12 giờ đêm đến ' + b + ' giờ sáng: {' + b + '} giờ.', T[2] + ': {' + x + '} + {' + b + '} = {' + (x + b) + '} giờ.'], explain: 'Chia làm hai đoạn: đến nửa đêm ' + x + ' giờ, sau nửa đêm ' + b + ' giờ. Cộng lại ' + (x + b) + ' giờ.', key: 'm29s' + a + b + T[2] }); }
  function m29_trip() { var a = rnd(13, 18), k = rnd(2, 4), e = a + k, c = e <= 18 ? 'chiều' : e < 22 ? 'tối' : 'đêm', T = pick([['Xe khách chạy từ ', ' giờ, đi mất ', ' giờ thì tới nơi', 'Xe tới nơi lúc'], ['Máy bay cất cánh lúc ', ' giờ, bay ', ' giờ thì hạ cánh', 'Máy bay hạ cánh lúc'], ['Bà bắt đầu ninh nồi xương lúc ', ' giờ, ninh ', ' giờ thì tắt bếp', 'Bà tắt bếp lúc']]);
    return steps({ prompt: T[0] + a + T[1] + k + T[2] + '. Con điền vào ô trống:', lines: [T[3] + ': ' + a + ' + ' + k + ' = {' + e + '} giờ.', '{' + e + '} giờ còn gọi là {' + (e - 12) + '} giờ ' + c + '.'], explain: a + ' giờ thêm ' + k + ' giờ là ' + e + ' giờ, tức ' + (e - 12) + ' giờ ' + c + '.', key: 'm29t' + a + k + T[3] }); }
  function m29_cmp() { var N = sample(NAMES, 2), P = N[0], Q = N[1], a = rnd(14, 17), b = a - 12 + pick([1, 1, -1, -1, 0]), d = b === a - 12, m = b > a - 12 ? Q : P, v = pick([['về nhà', 'Hai bạn về cùng lúc'], ['ra sân bóng', 'Hai bạn ra sân cùng lúc'], ['đến nhà ông bà', 'Hai bạn đến cùng lúc']]);
    return Q_choice({ prompt: P + ' ' + v[0] + ' lúc ' + a + ' giờ. ' + Q + ' ' + v[0] + ' lúc ' + b + ' giờ chiều. Ai ' + v[0] + ' muộn hơn?', correct: d ? v[1] : m, wrong: d ? [P, Q] : [m === P ? Q : P, v[1]], explain: a + ' giờ là ' + (a - 12) + ' giờ chiều. So ' + (a - 12) + ' giờ với ' + b + ' giờ: ' + (d ? 'hai bạn cùng một giờ.' : m + ' muộn hơn.'), key: 'm29c' + a + b + P + Q }); }

  /* ---------- Toán · Bài 30. Ngày – tháng ---------- */
  var MT = [[1, 31], [3, 31], [4, 30], [5, 31], [6, 30], [9, 30], [10, 31], [11, 30], [12, 31]];
  function m30_left() { var m = pick(MT), d = rnd(15, m[1] - 3);
    return Q_number({ prompt: 'Hôm nay là ngày ' + d + ' tháng ' + m[0] + '. Tháng ' + m[0] + ' có ' + m[1] + ' ngày. Còn mấy ngày nữa thì đến ngày cuối tháng (ngày ' + m[1] + ')?', answer: m[1] - d, unit: 'ngày', explain: m[1] + ' − ' + d + ' = ' + (m[1] - d) + ' ngày.', key: 'm30l' + m[0] + d }); }
  function m30_week() { var d = rnd(1, 20), w = rnd(1, 6), back = d > 8 && Math.random() < .4;
    return Q_number({ prompt: THU[w] + ' tuần này là ngày ' + d + '. ' + THU[w] + ' tuần ' + (back ? 'trước' : 'sau') + ' là ngày mấy?', answer: back ? d - 7 : d + 7, explain: 'Một tuần có 7 ngày. ' + d + (back ? ' − 7 = ' + (d - 7) : ' + 7 = ' + (d + 7)) + '.', key: 'm30w' + d + w + back }); }
  function m30_same() { var d = rnd(3, 20), w = rnd(1, 4), k = rnd(1, 2);
    return Q_number({ prompt: THU[w] + ' là ngày ' + d + '. ' + THU[w + k] + ' cùng tuần là ngày mấy?', answer: d + k, explain: 'Từ ' + THU[w] + ' đến ' + THU[w + k] + ' thêm ' + k + ' ngày: ' + d + ' + ' + k + ' = ' + (d + k) + '.', key: 'm30s' + d + w + k }); }
  function m30_days() { var m = pick(MT);
    return Q_choice({ prompt: 'Tháng ' + m[0] + ' có bao nhiêu ngày?', correct: m[1] + ' ngày', wrong: [(m[1] === 31 ? 30 : 31) + ' ngày', '28 ngày', '7 ngày'], explain: 'Con nắm tay đếm: tháng ' + m[0] + ' có ' + m[1] + ' ngày.', key: 'm30d' + m[0] }); }
  function m30_mondays() { var d = rnd(1, 7), w = rnd(1, 6), m = pick(MT), L = []; for (var x = d + 7; x <= m[1]; x += 7) L.push(x);   /* 22/12/2026: ghi đủ mọi ngày của tháng (có tháng 5 ngày cùng thứ) */
    return steps({ prompt: 'Tháng ' + m[0] + ' có ' + m[1] + ' ngày, ngày ' + d + ' là ' + THU[w].toLowerCase() + '. Viết tiếp các ngày ' + THU[w].toLowerCase() + ' trong tháng:', lines: ['Ngày ' + d + L.map(function (x) { return ', ngày {' + x + '}'; }).join('') + '.'], explain: 'Mỗi tuần 7 ngày, nên cứ cộng thêm 7: ' + [d].concat(L).join(', ') + '. Cộng thêm 7 nữa thì quá ' + m[1] + ', sang tháng sau rồi.', key: 'm30m' + d + w + m[0] }); }
  function m30_which() { var w = rnd(1, 5), d = rnd(5, 15), k = rnd(2, 6), w2 = (w + k) % 7;
    return Q_choice({ prompt: 'Hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. Ngày ' + (d + k) + ' cùng tháng là thứ mấy?', correct: THU[w2], wrong: shuffle(THU.filter(function (x, i) { return i !== w2; })), explain: 'Từ ngày ' + d + ' đến ngày ' + (d + k) + ' là ' + k + ' ngày. Đếm tiếp ' + k + ' ngày từ ' + THU[w].toLowerCase() + ': được ' + THU[w2].toLowerCase() + '.', key: 'm30x' + w + d + k }); }
  function m30_bday() { var d = rnd(3, 10), w = rnd(1, 6), k = 7;
    return steps({ prompt: 'Hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. Đúng 1 tuần nữa là sinh nhật bạn Minh. Con điền vào ô trống:', lines: ['1 tuần có {7} ngày.', 'Sinh nhật Minh là ngày ' + d + ' + {7} = {' + (d + k) + '}.', 'Ngày đó cũng là ' + THU[w].toLowerCase() + '.'], explain: 'Sau đúng 1 tuần (7 ngày) thì lại đến ' + THU[w].toLowerCase() + ': ngày ' + (d + 7) + '.', key: 'm30b' + d + w }); }

  /* ---------- Toán · Bài 31. Thực hành xem đồng hồ, xem lịch ---------- */
  function hm(h, m) { return h + ' giờ' + (m ? ' ' + m + ' phút' : ''); }
  function m31_add() { var h = rnd(6, 10), m = pick([0, 15, 30]), k = m === 30 ? pick([15, 30]) : pick([15, 30]), t = m + k, h2 = h + Math.floor(t / 60), m2 = t % 60;
    var wrong = [hm(h, (m + 15) % 60 === m2 ? (m2 + 15) % 60 : (m + 15) % 60), hm(h2 + 1, m2), hm(h, m)].filter(function (x) { return x !== hm(h2, m2); });
    return Q_choice({ prompt: 'Đồng hồ đang chỉ ' + hm(h, m) + '. Sau ' + k + ' phút nữa, đồng hồ chỉ mấy giờ?', visual: clockSVG(h, m, 170), correct: hm(h2, m2), wrong: wrong, explain: hm(h, m) + ' thêm ' + k + ' phút là ' + hm(h2, m2) + (t >= 60 ? ' (đủ 60 phút thành 1 giờ).' : '.'), key: 'm31a' + h + m + k }); }
  function m31_early() { var nm = pick(NAME), h = 7, k = pick([15, 30]);
    return Q_number({ prompt: 'Lớp học bắt đầu lúc ' + hm(h, k) + '. ' + nm + ' đến lớp lúc ' + h + ' giờ. ' + nm + ' đến sớm bao nhiêu phút?', answer: k, unit: 'phút', explain: 'Từ ' + h + ' giờ đến ' + hm(h, k) + ' là ' + k + ' phút.', key: 'm31e' + k + nm }); }
  function m31_half() { var h = rnd(1, 11), p = Math.random() < .5;
    return { type: 'steps', prompt: 'Rưỡi là nửa giờ. Con điền số:', visual: '', dau: '', lines: [h + ' giờ rưỡi là ' + h + ' giờ {30} phút', p ? 'Sau đó nửa giờ nữa là {' + (h + 1) + '} giờ đúng' : 'Trước đó nửa giờ là {' + h + '} giờ đúng'], explain: 'Nửa giờ là 30 phút nên ' + h + ' giờ rưỡi là ' + h + ' giờ 30 phút. ' + (p ? 'Thêm 30 phút nữa là đủ một giờ, đồng hồ chỉ ' + (h + 1) + ' giờ.' : 'Bớt 30 phút thì đồng hồ chỉ ' + h + ' giờ.'), key: 'm31h' + h + p }; }
  function m31_do() { var nm = pick(NAME), h = rnd(1, 10);
    return steps({ prompt: nm + ' bắt đầu làm bài lúc ' + h + ' giờ 15 phút và làm trong 30 phút. Con điền vào ô trống:', visual: clockSVG(h, 15, 150), lines: [h + ' giờ 15 phút thêm 15 phút là ' + h + ' giờ {30} phút.', 'Thêm 15 phút nữa là ' + h + ' giờ {45} phút.', 'Vậy ' + nm + ' làm xong lúc ' + h + ' giờ {45} phút.'], explain: '30 phút = 15 phút + 15 phút. ' + h + ' giờ 15 phút → ' + h + ' giờ 30 phút → ' + h + ' giờ 45 phút.', key: 'm31d' + h + nm }); }
  function m31_hour() { var h = rnd(1, 11);
    return steps({ prompt: 'Từ ' + h + ' giờ đến ' + (h + 1) + ' giờ là bao nhiêu phút? Con điền vào ô trống:', lines: ['Từ ' + h + ' giờ đến ' + h + ' giờ 30 phút: {30} phút.', 'Từ ' + h + ' giờ 30 phút đến ' + (h + 1) + ' giờ: {30} phút.', 'Tất cả: {30} + {30} = {60} phút = {1} giờ.'], explain: 'Nửa giờ là 30 phút, hai nửa giờ là 60 phút = 1 giờ.', key: 'm31o' + h }); }
  function m31_cal() { var d = rnd(2, 12), w = rnd(1, 6), back = Math.random() < .5, k = rnd(1, 3), d2 = back ? d - k : d + k, w2 = ((w + (back ? -k : k)) % 7 + 7) % 7;
    if (d2 < 1) { back = false; d2 = d + k; w2 = (w + k) % 7; }
    return Q_choice({ prompt: 'Xem lịch: hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. ' + (back ? k + ' ngày trước' : k + ' ngày nữa') + ' là ngày nào, thứ mấy?', correct: THU[w2] + ', ngày ' + d2, wrong: [THU[w] + ', ngày ' + d2, THU[back ? (w2 + 6) % 7 : (w2 + 1) % 7] + ', ngày ' + d2, THU[w2] + ', ngày ' + (back ? d + k : Math.max(1, d - k))], explain: (back ? 'Lùi ' : 'Đếm tiếp ') + k + ' ngày: ngày ' + d2 + ', ' + THU[w2].toLowerCase() + '.', key: 'm31c' + d + w + back + k }); }

  D.t29 = { 2: [m29_later, m29_pm, m29_dur, m29_half, m29_min], 3: [m29_sleep, m29_trip, m29_cmp] };
  D.t30 = { 2: [m30_left, m30_week, m30_same, m30_days], 3: [m30_mondays, m30_which, m30_bday] };
  D.t31 = { 2: [m31_add, m31_early, m31_half, m31_cal], 3: [m31_do, m31_hour, m31_add] };
  D.t32 = { 2: [m29_later, m29_dur, m30_left, m30_week, m31_add, m31_early], 3: [m29_sleep, m29_trip, m30_which, m31_do, m31_hour] };

  /* 3 câu cùng cặp chữ: 1 câu đúng + 2 câu sai (hoặc ngược lại), nhiễu là lỗi chính tả thật */
  function sent3(list, key, lb) { var its = sample(list, 3), wr = Math.random() < 0.4, f = function (it, w) { return it[0].replace(/…[^\s.,]*/, w); };
    var ok = function (it) { return f(it, it[1]); }, bad = function (it) { return f(it, it[2]); }, opts = wr ? [bad(its[0]), ok(its[1]), ok(its[2])] : [ok(its[0]), bad(its[1]), bad(its[2])];
    return Q_choice({ prompt: 'Câu nào viết <b>' + (wr ? 'sai' : 'đúng') + '</b> chính tả? <small>(' + lb + ')</small>', correct: opts[0], wrong: opts.slice(1), layout: 'list', explain: 'Viết đúng:<br>' + its.map(function (it) { return f(it, '<b>' + it[1] + '</b>'); }).join('<br>'), key: key + (wr ? 's' : 'd') + its.map(function (x) { return x[0]; }).join('|') }); }
  /* ---------- Tiếng Việt · Tuần 16: Cánh cửa nhớ bà – Thương ông (ch/tr, ac/at, từ chỉ hoạt động, câu nêu hoạt động) ---------- */
  var HD = [[['Ông', 'tưới', 'cây,', 'bà', 'nhặt', 'rau'], [1, 4]], [['Em', 'lau', 'bàn,', 'chị', 'quét', 'sân'], [1, 4]], [['Bố', 'sửa', 'xe,', 'mẹ', 'nấu', 'cơm'], [1, 4]],
    [['Bạn', 'Nam', 'đá', 'bóng', 'ở', 'sân', 'trường'], [2]], [['Ông', 'đeo', 'kính', 'rồi', 'đọc', 'báo'], [1, 4]], [['Cháu', 'bóp', 'chân,', 'đấm', 'lưng', 'cho', 'ông'], [1, 3]],
    [['Bà', 'kể', 'chuyện', 'cổ', 'tích', 'cho', 'em', 'nghe'], [1, 7]], [['Em', 'khép', 'cánh', 'cửa', 'thật', 'nhẹ'], [1]]];
  function v16_tapHd() { var x = pick(HD); return tap({ prompt: 'Chạm vào <b>các từ chỉ hoạt động</b> trong câu:', tokens: x[0], correct: x[1], explain: 'Từ chỉ hoạt động: <b>' + x[1].map(function (i) { return x[0][i].replace(',', ''); }).join(', ') + '</b>.', key: 'v16h' + x[0].join(' ') }); }
  var CAU = [['Ông em đang tưới cây.', ['Ông em rất hiền.', 'Ông em là bộ đội.', 'Mái tóc ông bạc trắng.']], ['Bà ngồi khâu áo bên cửa sổ.', ['Bà em năm nay bảy mươi tuổi.', 'Bà em rất hiền.', 'Đôi mắt bà hiền từ.']], ['Cháu đấm lưng cho ông.', ['Cháu là học sinh lớp 2.', 'Ông là người em yêu nhất.', 'Cánh cửa nhà bà đã cũ.']], ['Em mở cửa đón bà vào nhà.', ['Cánh cửa nhà bà màu xanh.', 'Bà em là giáo viên.', 'Ngôi nhà của bà rất ấm áp.']]];
  function v16_cauHd() { var x = pick(CAU); return Q_choice({ prompt: 'Câu nào là <b>câu nêu hoạt động</b>?', correct: x[0], wrong: x[1], layout: 'list', explain: '“' + x[0] + '” kể việc người đó đang làm, nên là câu nêu hoạt động.', key: 'v16c' + x[0] }); }
  var CT = [['Bà …ải tóc cho em.', 'chải', 'trải'], ['Em …ông em bé giúp mẹ.', 'trông', 'chông'], ['Ông …ồng cây trong vườn.', 'trồng', 'chồng'], ['Cháu …ăm sóc ông khi ông ốm.', 'chăm', 'trăm'], ['Ông che …ở cho cháu.', 'chở', 'trở'], ['Hai ông cháu …ò chuyện vui vẻ.', 'trò', 'chò'], ['Mặt …ăng sáng tròn.', 'trăng', 'chăng']];
  function v16_ct() { return sent3(CT, 'v16t', 'ch/tr'); }
  var AC = [['Bà ru em bằng những câu ….', 'hát', 'hác'], ['Ông thích nghe … cổ truyền.', 'nhạc', 'nhạt'], ['Gió thổi … rượi.', 'mát', 'mác'], ['Cháu rửa … giúp bà.', 'bát', 'bác'], ['Em yêu … nông dân.', 'bác', 'bát'], ['Ông đi chân đất trên bãi ….', 'cát', 'các']];
  function v16_ac() { return sent3(AC, 'v16a', 'ac/at'); }
  var SAI = [[['Bà', 'em', 'chăm', 'chỉ', 'chồng', 'rau', 'trong', 'vườn'], 4, 'trồng'], [['Em', 'chông', 'em', 'bé', 'giúp', 'mẹ'], 1, 'trông'], [['Cháu', 'rửa', 'bác', 'cho', 'bà'], 2, 'bát'],
    [['Ông', 'thích', 'nghe', 'nhạt', 'cổ'], 3, 'nhạc'], [['Gió', 'thổi', 'mác', 'rượi'], 2, 'mát'], [['Bà', 'ru', 'em', 'bằng', 'câu', 'hác', 'ru'], 5, 'hát'], [['Mẹ', 'tưới', 'cây', 'chong', 'vườn'], 3, 'trong'], [['Ông', 'trải', 'tóc', 'cho', 'cháu'], 1, 'chải']];
  function v16_sai() { var x = pick(SAI); return tap({ prompt: 'Chạm vào <b>từ viết sai chính tả</b> trong câu:', tokens: x[0], correct: [x[1]], explain: 'Từ viết sai là “' + x[0][x[1]] + '”, viết đúng là “<b>' + x[2] + '</b>”.', key: 'v16s' + x[0].join(' ') }); }
  var ORD = [{ w: ['ông', 'dạy', 'em', 'chơi cờ'], a: [['em', 'dạy', 'ông', 'chơi cờ']] }, { w: ['bà', 'đứng', 'đợi', 'cháu', 'ở cửa'], a: [['bà', 'đứng', 'ở cửa', 'đợi', 'cháu'], ['cháu', 'đứng', 'đợi', 'bà', 'ở cửa'], ['cháu', 'đứng', 'ở cửa', 'đợi', 'bà'], ['ở cửa', 'bà', 'đứng', 'đợi', 'cháu'], ['ở cửa', 'cháu', 'đứng', 'đợi', 'bà']] },
    { w: ['em', 'pha', 'trà', 'mời ông'], a: [['em', 'mời ông', 'pha', 'trà']] }, { w: ['cháu', 'kể', 'chuyện', 'cho bà nghe'] }, { w: ['ông', 'dắt', 'em', 'đi dạo'], a: [['em', 'dắt', 'ông', 'đi dạo']] }];
  function v16_ord() { return ord(pick(ORD)); }
  var DONG = [['đọc, viết, kể', ['bàn, ghế, kể', 'ông, bà, đọc', 'hiền, đẹp, viết']], ['quét, lau, tưới', ['nhà, sân, tưới', 'cao, thấp, quét', 'chổi, khăn, lau']], ['chạy, nhảy, hát', ['bóng, chạy, sân', 'vui, buồn, hát', 'bạn, cô, nhảy']]];
  function v16_dong() { var x = pick(DONG); return Q_choice({ prompt: 'Dòng nào gồm <b>toàn từ chỉ hoạt động</b>?', correct: x[0], wrong: x[1], explain: '“' + x[0] + '” đều là việc làm, nên đều là từ chỉ hoạt động.', key: 'v16d' + x[0] }); }
  D.w16 = { 2: [v16_tapHd, v16_cauHd, v16_ct, v16_ac, v16_tapHd], 3: [v16_ord, v16_sai, v16_dong, v16_sai] };

  /* ---------- Toán · Bài 33–36. Ôn tập cuối học kì 1 (cộng trừ phạm vi 100, hình phẳng, đo lường, ôn chung) ---------- */
  var OBJ = [['quả cam', 'quả'], ['cái kẹo', 'cái'], ['quyển truyện', 'quyển'], ['bông hoa', 'bông'], ['viên bi', 'viên'], ['con tem', 'con']];
  function m33_more() { var a = rnd(25, 60), more = Math.random() < 0.5, k = more ? rnd(6, Math.min(29, 99 - a)) : rnd(6, a - 10), b = more ? a + k : a - k, cl = pick(['2A', '2B', '2C']);
    return Q_number({ prompt: 'Thư viện lớp ' + cl + ' có <b>' + a + '</b> quyển sách. Thư viện lớp bên cạnh có ' + (more ? 'nhiều hơn' : 'ít hơn') + ' <b>' + k + '</b> quyển. Hỏi thư viện lớp bên cạnh có bao nhiêu quyển sách?', answer: b, unit: 'quyển', explain: (more ? 'Nhiều hơn thì làm phép cộng: ' + a + ' + ' + k : 'Ít hơn thì làm phép trừ: ' + a + ' − ' + k) + ' = ' + b + ' (quyển).', key: 'm33m' + a + k + more }); }
  function m33_miss() { var b = rnd(15, 48), x = rnd(12, 99 - b), c = x + b, k = rnd(0, 1);
    return Q_number({ prompt: k ? 'Tìm số thích hợp: <b>? + ' + b + ' = ' + c + '</b>' : 'Tìm số thích hợp: <b>? − ' + b + ' = ' + x + '</b>', answer: k ? x : c, explain: k ? 'Số hạng chưa biết = tổng − số hạng đã biết: ' + c + ' − ' + b + ' = ' + x + '.' : 'Số bị trừ = hiệu + số trừ: ' + x + ' + ' + b + ' = ' + c + '.', key: 'm33x' + b + x + k }); }
  function m33_calc() { var a = rnd(18, 45), b = rnd(17, 40), c = rnd(9, 30); if (a + b - c < 0 || a + b > 100) return m33_calc(); var s = a + b, r = s - c;
    return steps({ prompt: 'Tính: <b>' + a + ' + ' + b + ' − ' + c + '</b>. Con tính lần lượt từ trái sang phải:', lines: [a + ' + ' + b + ' = {' + s + '}', 'Lấy kết quả trừ đi ' + c + ': {' + r + '}'], explain: a + ' + ' + b + ' = ' + s + '; ' + s + ' − ' + c + ' = ' + r + '.', key: 'm33c' + a + b + c }); }
  function m33_two() { var o = pick(OBJ), a = rnd(25, 50), b = rnd(12, 30), c = rnd(10, a + b - 10), s = a + b, r = s - c, nm = pick(NAME);
    return steps({ prompt: nm + ' có ' + a + ' ' + o[0] + '. Mẹ cho thêm ' + b + ' ' + o[0] + '. ' + nm + ' tặng bạn ' + c + ' ' + o[0] + '. Hỏi ' + nm + ' còn lại bao nhiêu ' + o[0] + '? Con điền vào ô trống:', lines: ['Sau khi mẹ cho, ' + nm + ' có: ' + a + ' + ' + b + ' = {' + s + '} ' + o[1] + '.', nm + ' còn lại: {' + s + '} − ' + c + ' = {' + r + '} ' + o[1] + '.'], explain: a + ' + ' + b + ' = ' + s + '; ' + s + ' − ' + c + ' = ' + r + ' (' + o[1] + ').', key: 'm33t' + a + b + c + o[0] }); }
  function m33_diff() { var a = rnd(20, 50), b = rnd(10, 40), c = rnd(20, 50), d = rnd(10, 40), x = a + b, y = c + d; if (x === y || x > 100 || y > 100) return m33_diff();
    return Q_number({ prompt: 'Tổng của <b>' + a + ' và ' + b + '</b> và tổng của <b>' + c + ' và ' + d + '</b>: tổng lớn hơn thì lớn hơn tổng kia bao nhiêu?', answer: Math.abs(x - y), explain: a + ' + ' + b + ' = ' + x + '; ' + c + ' + ' + d + ' = ' + y + '. ' + Math.max(x, y) + ' − ' + Math.min(x, y) + ' = ' + Math.abs(x - y) + '.', key: 'm33d' + a + b + c + d }); }
  function m33_back() { var b = rnd(8, 25), c = rnd(5, 20), x = rnd(20, 60), e = x + b - c; if (b === c) return m33_back();
    return steps({ prompt: 'Nghĩ một số, đem số đó cộng ' + b + ' rồi trừ ' + c + ' thì được <b>' + e + '</b>. Số đã nghĩ là bao nhiêu? Con tính ngược lại:', lines: ['Trước khi trừ ' + c + ': ' + e + ' + ' + c + ' = {' + (e + c) + '}', 'Trước khi cộng ' + b + ': {' + (e + c) + '} − ' + b + ' = {' + x + '}'], explain: 'Tính ngược: ' + e + ' + ' + c + ' = ' + (e + c) + '; ' + (e + c) + ' − ' + b + ' = ' + x + '. Thử lại: ' + x + ' + ' + b + ' − ' + c + ' = ' + e + '.', key: 'm33b' + b + c + x }); }
  function m34_len() { var a = rnd(3, 9), b = rnd(4, 12), c = rnd(5, 15);
    return Q_number({ prompt: 'Đường gấp khúc ABCD gồm ba đoạn: AB = ' + a + ' cm, BC = ' + b + ' cm, CD = ' + c + ' cm. Độ dài đường gấp khúc ABCD là bao nhiêu xăng-ti-mét?', answer: a + b + c, unit: 'cm', explain: 'Độ dài đường gấp khúc = tổng độ dài các đoạn: ' + a + ' + ' + b + ' + ' + c + ' = ' + (a + b + c) + ' (cm).', key: 'm34l' + a + b + c }); }
  function m34_eq() { var n = rnd(3, 4), a = rnd(2, 9);
    return Q_number({ prompt: 'Một đường gấp khúc gồm ' + n + ' đoạn thẳng, mỗi đoạn dài ' + a + ' cm. Đường gấp khúc đó dài bao nhiêu xăng-ti-mét?', answer: n * a, unit: 'cm', explain: Array(n).fill(a).join(' + ') + ' = ' + (n * a) + ' (cm).', key: 'm34e' + n + a }); }
  function m34_vert() { var t = rnd(1, 3), q = rnd(1, 3), w = pick(['đỉnh', 'cạnh']);
    return Q_number({ prompt: 'Có ' + t + ' hình tam giác và ' + q + ' hình tứ giác (các hình rời nhau). Tất cả có bao nhiêu ' + w + '?', answer: 3 * t + 4 * q, unit: w, explain: 'Mỗi hình tam giác có 3 ' + w + ', mỗi hình tứ giác có 4 ' + w + '. ' + Array(t).fill(3).concat(Array(q).fill(4)).join(' + ') + ' = ' + (3 * t + 4 * q) + '.', key: 'm34v' + t + q + w }); }
  function m34_miss() { var a = rnd(5, 15), b = rnd(5, 15), c = rnd(5, 15), T = a + b + c;
    return Q_number({ prompt: 'Đường gấp khúc MNPQ dài ' + T + ' cm. Đoạn MN dài ' + a + ' cm, đoạn NP dài ' + b + ' cm. Đoạn PQ dài bao nhiêu xăng-ti-mét?', answer: c, unit: 'cm', explain: 'MN và NP dài: ' + a + ' + ' + b + ' = ' + (a + b) + ' cm. PQ dài: ' + T + ' − ' + (a + b) + ' = ' + c + ' (cm).', key: 'm34m' + a + b + c }); }
  function m34_vs() { var a = rnd(8, 20), b = rnd(8, 20), d = rnd(Math.max(a, b) + 1, a + b - 2);
    return steps({ prompt: 'Đường gấp khúc ABC có AB = ' + a + ' cm, BC = ' + b + ' cm. Đoạn thẳng AC dài ' + d + ' cm. Đi theo đường gấp khúc dài hơn đi thẳng bao nhiêu xăng-ti-mét?', lines: ['Đường gấp khúc ABC dài: ' + a + ' + ' + b + ' = {' + (a + b) + '} cm.', 'Dài hơn đoạn thẳng AC: {' + (a + b) + '} − ' + d + ' = {' + (a + b - d) + '} cm.'], explain: (a + b) + ' − ' + d + ' = ' + (a + b - d) + ' cm. Đoạn thẳng AC luôn ngắn hơn đường gấp khúc ABC.', key: 'm34s' + a + b + d }); }
  function m35_kg() { var a = rnd(15, 45), more = Math.random() < 0.5, k = more ? rnd(5, 20) : rnd(5, a - 5), it = pick([['bao gạo', 'bao ngô'], ['thùng táo', 'thùng cam'], ['bao đường', 'bao muối']]);
    return Q_number({ prompt: 'Một ' + it[0] + ' nặng ' + a + ' kg. Một ' + it[1] + ' ' + (more ? 'nặng hơn' : 'nhẹ hơn') + ' ' + it[0] + ' ' + k + ' kg. ' + cap1(it[1]) + ' nặng bao nhiêu ki-lô-gam?', answer: more ? a + k : a - k, unit: 'kg', explain: (more ? a + ' + ' + k : a + ' − ' + k) + ' = ' + (more ? a + k : a - k) + ' (kg).', key: 'm35k' + a + k + more }); }
  function m35_l() { var a = rnd(20, 60), b = rnd(5, 18), it = pick(['Thùng nước', 'Can dầu', 'Bể cá']);
    return Q_number({ prompt: it + ' có ' + a + ' l. Người ta lấy ra ' + b + ' l. Hỏi ' + it.toLowerCase() + ' còn lại bao nhiêu lít?', answer: a - b, unit: 'l', explain: a + ' − ' + b + ' = ' + (a - b) + ' (l).', key: 'm35l' + a + b + it }); }
  function m35_bal() { var w = rnd(1, 3), W = rnd(w + 2, 10), it = pick(['quả bí', 'quả dưa', 'túi cam']);
    return Q_number({ prompt: 'Cân thăng bằng: đĩa bên trái có ' + it + ' và quả cân ' + w + ' kg; đĩa bên phải có quả cân ' + W + ' kg. ' + cap1(it) + ' nặng bao nhiêu ki-lô-gam?', answer: W - w, unit: 'kg', explain: 'Hai đĩa nặng bằng nhau, nên ' + it + ' nặng: ' + W + ' − ' + w + ' = ' + (W - w) + ' (kg).', key: 'm35b' + w + W }); }
  function m35_twice() { var a = rnd(25, 40), b = rnd(4, 9), c = rnd(4, 9);
    return steps({ prompt: 'Thùng có ' + a + ' l nước. Lần đầu lấy ra ' + b + ' l, lần sau lấy ra ' + c + ' l. Thùng còn bao nhiêu lít nước? Con điền vào ô trống:', lines: ['Sau lần đầu còn: ' + a + ' − ' + b + ' = {' + (a - b) + '} l.', 'Sau lần sau còn: {' + (a - b) + '} − ' + c + ' = {' + (a - b - c) + '} l.'], explain: a + ' − ' + b + ' − ' + c + ' = ' + (a - b - c) + ' (l).', key: 'm35t' + a + b + c }); }
  function m35_sum() { var a = rnd(3, 9), k = rnd(2, 6), b = a + k;
    return steps({ prompt: 'Mẹ mua ' + a + ' kg cam. Số táo mẹ mua nhiều hơn cam ' + k + ' kg. Hỏi mẹ mua tất cả bao nhiêu ki-lô-gam cam và táo?', lines: ['Mẹ mua số táo là: ' + a + ' + ' + k + ' = {' + b + '} kg.', 'Cả cam và táo: ' + a + ' + {' + b + '} = {' + (a + b) + '} kg.'], explain: 'Tìm số táo trước (' + b + ' kg), rồi cộng với số cam: ' + a + ' + ' + b + ' = ' + (a + b) + ' (kg).', key: 'm35s' + a + k }); }
  function cap1(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  D.t33 = { 2: [m33_more, m33_miss, m33_calc, m33_diff], 3: [m33_two, m33_back, m33_diff, m33_miss] };
  D.t34 = { 2: [m34_len, m34_eq, m34_vert], 3: [m34_miss, m34_vs, m34_vert] };
  D.t35 = { 2: [m35_kg, m35_l, m29_dur, m30_week], 3: [m35_bal, m35_twice, m35_sum, m29_sleep] };
  D.t36 = { 2: [m33_more, m33_miss, m34_len, m35_kg, m35_l], 3: [m33_two, m33_back, m34_miss, m35_bal, m35_sum] };

  /* ---------- Toán · Bài 37–40. Phép nhân, thừa số – tích, bảng nhân 2, bảng nhân 5 (đầu học kì 2) ---------- */
  var GRP = [['đĩa', 'quả cam', 'quả'], ['hộp', 'cái bút', 'cái'], ['lọ', 'bông hoa', 'bông'], ['túi', 'viên bi', 'viên'], ['bàn', 'bạn', 'bạn']];
  function m37_rep() { var a = rnd(2, 5), k = rnd(3, 5);
    return steps({ prompt: 'Viết tổng thành phép nhân rồi tính: <b>' + Array(k).fill(a).join(' + ') + '</b>', lines: ['Số ' + a + ' được lấy {' + k + '} lần.', a + ' × {' + k + '} = {' + (a * k) + '}'], explain: Array(k).fill(a).join(' + ') + ' = ' + a + ' × ' + k + ' = ' + (a * k) + '.', key: 'm37r' + a + k }); }
  function m37_grp() { var g = pick(GRP), a = pick([2, 5]), k = rnd(2, 6);
    return Q_number({ prompt: 'Có ' + k + ' ' + g[0] + ', mỗi ' + g[0] + ' có ' + a + ' ' + g[1] + '. Hỏi có tất cả bao nhiêu ' + g[1] + '?', answer: a * k, unit: g[2], explain: a + ' được lấy ' + k + ' lần: ' + a + ' × ' + k + ' = ' + (a * k) + ' (' + g[2] + ').', key: 'm37g' + a + k + g[0] }); }
  function m37_grpS() { var g = pick(GRP), a = pick([2, 5]), k = rnd(3, 6);
    return steps({ prompt: 'Có ' + k + ' ' + g[0] + ', mỗi ' + g[0] + ' có ' + a + ' ' + g[1] + '. Con viết phép nhân rồi tính số ' + g[1] + ':', lines: ['Mỗi ' + g[0] + ' có {' + a + '} ' + g[2] + ', có {' + k + '} ' + g[0] + '.', '{' + a + '} × {' + k + '} = {' + (a * k) + '} (' + g[2] + ')'], explain: a + ' được lấy ' + k + ' lần nên viết ' + a + ' × ' + k + ' = ' + (a * k) + '.', key: 'm37s' + a + k + g[0] }); }
  function m38_tp() { var a = rnd(2, 5), b = rnd(2, 9), w = rnd(0, 2), nm = ['thừa số thứ nhất', 'thừa số thứ hai', 'tích'][w];
    return Q_number({ prompt: 'Trong phép nhân <b>' + a + ' × ' + b + ' = ' + (a * b) + '</b>, ' + nm + ' là số nào?', answer: [a, b, a * b][w], explain: a + ' và ' + b + ' là thừa số, ' + (a * b) + ' là tích.', key: 'm38t' + a + b + w }); }
  function m38_prod(a0) { var a = a0 === 2 ? 2 : pick([2, 5]), b = rnd(2, 10);
    return Q_number({ prompt: 'Hai thừa số là <b>' + a + '</b> và <b>' + b + '</b>. Tích là bao nhiêu?', answer: a * b, explain: a + ' × ' + b + ' = ' + (a * b) + '.', key: 'm38p' + a + b }); }
  function m38_sum(a0) { var a = a0 === 2 ? 2 : pick([2, 5]), b = rnd(2, 6), c = rnd(2, 6);
    return steps({ prompt: 'Tính tổng của hai tích: <b>' + a + ' × ' + b + '</b> và <b>' + a + ' × ' + c + '</b>.', lines: [a + ' × ' + b + ' = {' + (a * b) + '}', a + ' × ' + c + ' = {' + (a * c) + '}', 'Tổng: {' + (a * b) + '} + {' + (a * c) + '} = {' + (a * b + a * c) + '}'], explain: (a * b) + ' + ' + (a * c) + ' = ' + (a * b + a * c) + '.', key: 'm38s' + a + b + c }); }
  function m39_legs() { var k = rnd(3, 10), it = pick([['con gà', 'chân'], ['bạn', 'chiếc dép'], ['đôi đũa', 'chiếc đũa'], ['con chim', 'cánh']]);
    return Q_number({ prompt: 'Mỗi ' + it[0] + ' có 2 ' + it[1] + '. Hỏi ' + k + ' ' + it[0] + ' có bao nhiêu ' + it[1] + '?', answer: 2 * k, unit: it[1].split(' ')[0], explain: '2 × ' + k + ' = ' + (2 * k) + ' (' + it[1] + ').', key: 'm39l' + k + it[0] }); }
  function m39_seq(n) { n = n || 2; var s = rnd(1, 6), miss = rnd(2, 4);
    var a = []; for (var i = 0; i < 5; i++) a.push(n * (s + i));
    return Q_number({ prompt: 'Đếm thêm ' + n + ' rồi điền số còn thiếu: <b>' + a.map(function (x, i) { return i === miss ? '?' : x; }).join(', ') + '</b>', answer: a[miss], explain: 'Mỗi số hơn số đứng trước ' + n + ' đơn vị: ' + a.join(', ') + '.', key: 'm39q' + n + s + miss }); }
  function m39_more() { var k = rnd(3, 9), j = rnd(1, 2 * k - 1);
    return steps({ prompt: 'Có ' + k + ' đôi tất, mỗi đôi 2 chiếc. Mẹ đem giặt ' + j + ' chiếc. Còn lại bao nhiêu chiếc tất chưa giặt?', lines: ['Số chiếc tất: 2 × ' + k + ' = {' + (2 * k) + '} chiếc.', 'Còn lại: {' + (2 * k) + '} − ' + j + ' = {' + (2 * k - j) + '} chiếc.'], explain: '2 × ' + k + ' = ' + (2 * k) + '; ' + (2 * k) + ' − ' + j + ' = ' + (2 * k - j) + ' (chiếc).', key: 'm39m' + k + j }); }
  function m40_hand() { var k = rnd(2, 10), it = pick([['bàn tay', 'ngón tay', 'ngón'], ['tuần học', 'ngày đi học', 'ngày'], ['bông hoa', 'cánh hoa', 'cánh'], ['ngôi sao', 'cánh sao', 'cánh']]);
    return Q_number({ prompt: 'Mỗi ' + it[0] + ' có 5 ' + it[1] + '. Hỏi ' + k + ' ' + it[0] + ' có bao nhiêu ' + it[1] + '?', answer: 5 * k, unit: it[2], explain: '5 × ' + k + ' = ' + (5 * k) + ' (' + it[2] + ').', key: 'm40h' + k + it[0] }); }
  function m40_seq() { return m39_seq(5); }
  function m40_cmp() { var a = rnd(2, 10), b = rnd(2, 10); if (2 * a === 5 * b) return m40_cmp();
    return Q_number({ prompt: 'Tích <b>2 × ' + a + '</b> và tích <b>5 × ' + b + '</b>: tích lớn hơn thì lớn hơn tích kia bao nhiêu?', answer: Math.abs(2 * a - 5 * b), explain: '2 × ' + a + ' = ' + (2 * a) + '; 5 × ' + b + ' = ' + (5 * b) + '. Hiệu: ' + Math.abs(2 * a - 5 * b) + '.', key: 'm40c' + a + b }); }
  function m40_two() { var a = rnd(2, 6), b = rnd(2, 8);
    return steps({ prompt: 'Lan có ' + a + ' túi kẹo, mỗi túi 5 cái. Hà có ' + b + ' túi kẹo, mỗi túi 2 cái. Hai bạn có tất cả bao nhiêu cái kẹo?', lines: ['Lan có: 5 × ' + a + ' = {' + (5 * a) + '} cái.', 'Hà có: 2 × ' + b + ' = {' + (2 * b) + '} cái.', 'Cả hai bạn: {' + (5 * a + 2 * b) + '} cái.'], explain: (5 * a) + ' + ' + (2 * b) + ' = ' + (5 * a + 2 * b) + ' (cái).', key: 'm40t' + a + b }); }
  function m40_x(a0) { var k = rnd(2, 10), a = a0 === 2 ? 2 : pick([2, 5]);
    return Q_number({ prompt: 'Tìm số thích hợp: <b>' + a + ' × ? = ' + (a * k) + '</b> <small>(nhớ lại bảng nhân ' + a + ')</small>', answer: k, explain: 'Trong bảng nhân ' + a + ': ' + a + ' × ' + k + ' = ' + (a * k) + '.', key: 'm40x' + a + k }); }
  D.t37 = { 2: [m37_rep, m37_grp], 3: [m37_grpS, m38_sum] };
  D.t38 = { 2: [m38_tp, m38_prod, m37_grp], 3: [m38_sum, m37_grpS] };
  D.t39 = { 2: [m39_legs, m39_seq, function () { return m38_prod(2); }], 3: [m39_more, function () { return m38_sum(2); }, function () { return m40_x(2); }] };   /* 23/12/2026: bài 39 chỉ dùng bảng nhân 2 */
  D.t40 = { 2: [m40_hand, m40_seq, m39_legs], 3: [m40_two, m40_cmp, m40_x] };

  /* ---------- Toán · Bài 41–45, 47. Phép chia, bảng chia 2, bảng chia 5 (22/12/2026) ---------- */
  var CHIA = [['quả cam', 'đĩa'], ['cái kẹo', 'bạn'], ['bông hoa', 'lọ'], ['quyển vở', 'bạn'], ['cái bánh', 'hộp'], ['viên bi', 'túi']];
  function m41_share(n) { n = n || pick([2, 5]); var k = rnd(2, 9), it = pick(CHIA), cho = it[1] === 'bạn' ? 'cho ' : 'vào ';
    return Q_number({ prompt: 'Chia đều ' + (n * k) + ' ' + it[0] + ' ' + cho + n + ' ' + it[1] + '. Mỗi ' + it[1] + ' có mấy ' + it[0] + '?', answer: k, unit: it[0], explain: (n * k) + ' : ' + n + ' = ' + k + ' (' + it[0] + ').', key: 'm41s' + n + k + it[0] }); }
  function m41_group(n) { n = n || pick([2, 5]); var k = rnd(2, 9), it = pick(CHIA), ban = it[1] === 'bạn';
    return Q_number({ prompt: 'Có ' + (n * k) + ' ' + it[0] + ', ' + (ban ? 'chia cho mỗi bạn ' : 'xếp vào mỗi ' + it[1] + ' ') + n + ' ' + it[0] + '. ' + (ban ? 'Chia được cho mấy bạn?' : 'Xếp được mấy ' + it[1] + '?'), answer: k, unit: it[1], explain: (n * k) + ' : ' + n + ' = ' + k + ' (' + it[1] + ').', key: 'm41g' + n + k + it[0] }); }
  function m41_fam() { var n = pick([2, 5]), k = pick([3, 4, 6, 7, 8, 9]), p = n * k;
    return steps({ prompt: 'Từ một phép nhân, con viết hai phép chia:', lines: [n + ' × ' + k + ' = {' + p + '}', '{' + p + '} : ' + n + ' = {' + k + '}', '{' + p + '} : ' + k + ' = {' + n + '}'], explain: 'Lấy tích chia cho thừa số này thì được thừa số kia.', key: 'm41f' + n + k }); }
  function m42_find() { var n = pick([2, 5]), k = rnd(2, 10), p = n * k, w = rnd(0, 1);
    return Q_number({ prompt: w ? 'Phép chia có số chia là ' + n + ' và thương là ' + k + '. Số bị chia là bao nhiêu?' : 'Lấy ' + p + ' chia cho ' + n + '. Thương là bao nhiêu?', answer: w ? p : k, explain: w ? 'Số bị chia = thương × số chia = ' + k + ' × ' + n + ' = ' + p + '.' : p + ' : ' + n + ' = ' + k + '.', key: 'm42' + w + n + k }); }
  function m42_which() { var n = pick([2, 5]), k = pick([3, 4, 6, 7, 8, 9]), p = n * k;
    return Q_choice({ prompt: 'Phép chia nào có số bị chia là <b>' + p + '</b>, số chia là <b>' + n + '</b>, thương là <b>' + k + '</b>?', correct: p + ' : ' + n + ' = ' + k, wrong: [p + ' : ' + k + ' = ' + n, n + ' × ' + k + ' = ' + p, (p + n) + ' : ' + n + ' = ' + (k + 1)], explain: 'Viết theo thứ tự: số bị chia : số chia = thương.', key: 'm42w' + n + k }); }
  function m43_x(n) { var k = rnd(2, 10), p = n * k, w = rnd(0, 1);
    return Q_number({ prompt: 'Tìm số thích hợp: <b>' + (w ? '? : ' + n + ' = ' + k : p + ' : ? = ' + k) + '</b>', answer: w ? p : n, explain: 'Vì ' + n + ' × ' + k + ' = ' + p + ' nên ' + p + ' : ' + n + ' = ' + k + '.', key: 'm43x' + n + k + w }); }
  function m43_chain(n) { var k = rnd(2, 9), b = rnd(3, 20), p = n * k, plus = b > k || Math.random() < 0.5;
    return steps({ prompt: 'Tính theo từng bước: <b>' + p + ' : ' + n + (plus ? ' + ' : ' − ') + b + '</b>', lines: [p + ' : ' + n + ' = {' + k + '}', '{' + k + (plus ? '} + ' : '} − ') + b + ' = {' + (plus ? k + b : k - b) + '}'], explain: 'Làm phép chia trước, rồi ' + (plus ? 'cộng' : 'trừ') + ' sau.', key: 'm43c' + n + k + b + plus }); }
  function m43_left(n) { var k = rnd(2, 9), g = rnd(1, 9), nm = pick(NAME), p = n * k;
    return steps({ prompt: nm + ' có ' + (p + g) + ' cái nhãn vở, cho em ' + g + ' cái. Số còn lại ' + nm + ' chia đều cho ' + n + ' bạn. Mỗi bạn được mấy cái?', lines: ['Số nhãn vở còn lại: ' + (p + g) + ' − ' + g + ' = {' + p + '} (cái)', 'Mỗi bạn được: {' + p + '} : ' + n + ' = {' + k + '} (cái)'], explain: 'Tìm số còn lại trước, rồi mới chia.', key: 'm43l' + n + k + g }); }
  function m43_cmp(n, q) { var a = rnd(2, 10), b = rnd(2, 10); while (b === a) b = rnd(2, 10); q = q || (Math.random() < 0.5 ? (n === 2 ? 5 : 2) : n);
    return Q_number({ prompt: 'Thương của <b>' + (n * a) + ' : ' + n + '</b> và thương của <b>' + (q * b) + ' : ' + q + '</b>: thương lớn hơn thì hơn thương kia bao nhiêu?', answer: Math.abs(a - b), explain: (n * a) + ' : ' + n + ' = ' + a + '; ' + (q * b) + ' : ' + q + ' = ' + b + '. Hiệu là ' + Math.abs(a - b) + '.', key: 'm43p' + n + a + b + q }); }
  function m45_turn() { var a = pick([2, 5]), b = a === 2 ? 5 : 2, k = pick([2, 4, 6, 8, 10]); if (a === 5) k = pick([2, 4]); else k = pick([5, 10]); var p = a * k;
    var t = pick([['Lớp em xếp thành', 'hàng', 'bạn', 'xếp lại', 'Số bạn'], ['Cô có', 'gói kẹo', 'cái', 'chia lại', 'Số cái kẹo'], ['Mẹ cắm được', 'lọ hoa', 'bông', 'cắm lại', 'Số bông hoa'], ['Bác Ba xếp được', 'rổ trứng', 'quả', 'xếp lại', 'Số quả trứng'], ['Bạn Mai có', 'tập nhãn vở', 'cái', 'xếp lại', 'Số nhãn vở']]), g = t[1].split(' ')[0];
    return steps({ prompt: t[0] + ' ' + k + ' ' + t[1] + ', mỗi ' + g + ' ' + a + ' ' + t[2] + '. Nếu ' + t[3] + ' mỗi ' + g + ' ' + b + ' ' + t[2] + ' thì được mấy ' + g + '?', lines: [t[4] + ': ' + a + ' × ' + k + ' = {' + p + '} (' + t[2] + ')', 'Số ' + g + ' mới: {' + p + '} : ' + b + ' = {' + (p / b) + '} (' + g + ')'], explain: 'Tìm tất cả trước (phép nhân), rồi chia đều lại (phép chia): ' + a + ' × ' + k + ' = ' + p + '; ' + p + ' : ' + b + ' = ' + (p / b) + '.', key: 'm45t' + a + k + g }); }
  D.t41 = { 2: [m41_share, m41_group, m41_fam], 3: [m41_fam, function () { return m43_left(pick([2, 5])); }, function () { return m41_group(); }] };   /* 23/12/2026: số bị chia, thương học ở bài 42 */
  D.t42 = { 2: [m42_find, m42_which, m41_fam], 3: [m42_find, function () { return m43_x(pick([2, 5])); }, m41_fam] };
  D.t43 = { 2: [function () { return m43_x(2); }, function () { return m43_chain(2); }, function () { return m41_share(2); }], 3: [function () { return m43_left(2); }, function () { return m43_cmp(2, 2); }, function () { return m43_chain(2); }] };
  D.t44 = { 2: [function () { return m43_x(5); }, function () { return m43_chain(5); }, function () { return m41_group(5); }], 3: [function () { return m43_left(5); }, function () { return m43_cmp(5); }, function () { return m43_chain(5); }] };
  D.t45 = { 2: [m41_share, m41_group, function () { return m43_x(pick([2, 5])); }, m40_hand], 3: [m45_turn, function () { return m43_left(pick([2, 5])); }, m40_two, function () { return m43_cmp(pick([2, 5])); }] };
  D.t47 = { 2: [function () { return m43_chain(pick([2, 5])); }, m41_group, m42_find, m39_legs], 3: [m45_turn, function () { return m43_left(pick([2, 5])); }, function () { return m43_cmp(pick([2, 5])); }] };
})();
