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
  function ord(o) { return Q_order({ prompt: o.prompt || 'Xếp các từ thành câu đúng:', tokens: o.w, accepts: [o.w], finish: sent, big: true, explain: 'Câu đúng: <b>' + sent(o.w) + '</b>', key: 'mo' + o.w.join('|') }); }
  var NAME = ['Lan', 'Minh', 'Hà', 'Nam', 'Mai', 'An', 'Bình', 'Hoa'];

  /* ---------- Toán · Bài 29. Ngày – giờ, giờ – phút ---------- */
  function m29_later() { var nm = pick(NAME), h = rnd(6, 8), k = rnd(1, 3), act = pick(['ăn sáng', 'đến trường', 'đi tập thể dục']);
    return Q_number({ prompt: nm + ' thức dậy lúc ' + h + ' giờ sáng. Sau đó ' + k + ' giờ, ' + nm + ' ' + act + '. Hỏi ' + nm + ' ' + act + ' lúc mấy giờ sáng?', answer: h + k, unit: 'giờ', explain: h + ' giờ thêm ' + k + ' giờ là ' + (h + k) + ' giờ.', key: 'm29l' + h + k + act }); }
  function m29_pm() { var h = rnd(13, 22), ev = pick(['bố đi làm về', 'cả nhà ăn tối', 'em xem phim hoạt hình', 'bà tưới cây']);
    return Q_number({ prompt: 'Lúc ' + (h - 12) + ' giờ ' + (h <= 18 ? 'chiều' : 'tối') + ', ' + ev + '. ' + (h - 12) + ' giờ ' + (h <= 18 ? 'chiều' : 'tối') + ' còn gọi là mấy giờ?', answer: h, unit: 'giờ', explain: 'Buổi chiều, tối: thêm 12. ' + (h - 12) + ' + 12 = ' + h + ', vậy là ' + h + ' giờ.', key: 'm29p' + h + ev }); }
  function m29_dur() { var nm = pick(NAME), a = rnd(7, 8), b = rnd(10, 11);
    return Q_number({ prompt: nm + ' học ở trường từ ' + a + ' giờ đến ' + b + ' giờ sáng. ' + nm + ' học trong mấy giờ?', answer: b - a, unit: 'giờ', explain: 'Từ ' + a + ' giờ đến ' + b + ' giờ: ' + b + ' − ' + a + ' = ' + (b - a) + ' giờ.', key: 'm29d' + a + b }); }
  function m29_half() { var h = rnd(6, 10);
    return Q_number({ prompt: 'Từ ' + h + ' giờ sáng đến ' + h + ' giờ tối là mấy giờ?', answer: 12, unit: 'giờ', explain: h + ' giờ tối là ' + (h + 12) + ' giờ. ' + (h + 12) + ' − ' + h + ' = 12 giờ (nửa ngày).', key: 'm29h' + h }); }
  function m29_min() { var k = pick([1, 2]);
    return Q_choice({ prompt: k === 1 ? 'Em đọc truyện trong 1 giờ. Vậy em đọc truyện trong bao nhiêu phút?' : 'Một trận bóng đá trẻ em gồm 2 hiệp, mỗi hiệp 30 phút. Cả trận dài bao lâu?', correct: k === 1 ? '60 phút' : '1 giờ', wrong: k === 1 ? ['30 phút', '100 phút', '12 phút'] : ['30 phút', '2 giờ', '50 phút'], explain: k === 1 ? '1 giờ = 60 phút.' : '30 phút + 30 phút = 60 phút = 1 giờ.', key: 'm29m' + k }); }
  function m29_sleep() { var a = rnd(8, 10), b = rnd(5, 7), x = 12 - a;
    return steps({ prompt: 'Bé ngủ lúc ' + a + ' giờ tối và thức dậy lúc ' + b + ' giờ sáng hôm sau. Bé ngủ bao nhiêu giờ? Con điền vào ô trống:', lines: ['Từ ' + a + ' giờ tối đến 12 giờ đêm: {' + x + '} giờ.', 'Từ 12 giờ đêm đến ' + b + ' giờ sáng: {' + b + '} giờ.', 'Bé ngủ: ' + x + ' + ' + b + ' = {' + (x + b) + '} giờ.'], explain: 'Chia làm hai đoạn: đến nửa đêm ' + x + ' giờ, sau nửa đêm ' + b + ' giờ. Cộng lại ' + (x + b) + ' giờ.', key: 'm29s' + a + b }); }
  function m29_trip() { var a = rnd(13, 16), k = rnd(2, 4), e = a + k;
    return steps({ prompt: 'Xe khách chạy từ ' + a + ' giờ, đi mất ' + k + ' giờ thì tới nơi. Con điền vào ô trống:', lines: ['Xe tới nơi lúc: ' + a + ' + ' + k + ' = {' + e + '} giờ.', e + ' giờ còn gọi là {' + (e - 12) + '} giờ ' + (e <= 18 ? 'chiều' : 'tối') + '.'], explain: a + ' giờ thêm ' + k + ' giờ là ' + e + ' giờ, tức ' + (e - 12) + ' giờ ' + (e <= 18 ? 'chiều' : 'tối') + '.', key: 'm29t' + a + k }); }
  function m29_cmp() { var a = rnd(14, 17), b = a - 12 + pick([1, -1]);
    return Q_choice({ prompt: 'Lan về nhà lúc ' + a + ' giờ. Hà về nhà lúc ' + b + ' giờ chiều. Ai về nhà muộn hơn?', correct: b > a - 12 ? 'Hà' : 'Lan', wrong: [b > a - 12 ? 'Lan' : 'Hà', 'Hai bạn về cùng lúc'], explain: a + ' giờ là ' + (a - 12) + ' giờ chiều. So ' + (a - 12) + ' giờ với ' + b + ' giờ: ' + (b > a - 12 ? 'Hà' : 'Lan') + ' về muộn hơn.', key: 'm29c' + a + b }); }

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
  function m30_mondays() { var d = rnd(1, 7), w = rnd(1, 6), m = pick(MT);
    return steps({ prompt: 'Tháng ' + m[0] + ', ngày ' + d + ' là ' + THU[w].toLowerCase() + '. Viết tiếp các ngày ' + THU[w].toLowerCase() + ' trong tháng:', lines: ['Ngày ' + d + ', ngày {' + (d + 7) + '}, ngày {' + (d + 14) + '}, ngày {' + (d + 21) + '}.'], explain: 'Mỗi tuần 7 ngày, nên cứ cộng thêm 7: ' + d + ', ' + (d + 7) + ', ' + (d + 14) + ', ' + (d + 21) + '.', key: 'm30m' + d + w + m[0] }); }
  function m30_which() { var w = rnd(1, 5), d = rnd(5, 15), k = rnd(2, 6), w2 = (w + k) % 7;
    return Q_choice({ prompt: 'Hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. Ngày ' + (d + k) + ' cùng tháng là thứ mấy?', correct: THU[w2], wrong: THU.filter(function (x, i) { return i !== w2; }), explain: 'Từ ngày ' + d + ' đến ngày ' + (d + k) + ' là ' + k + ' ngày. Đếm tiếp ' + k + ' ngày từ ' + THU[w].toLowerCase() + ': được ' + THU[w2].toLowerCase() + '.', key: 'm30x' + w + d + k }); }
  function m30_bday() { var d = rnd(3, 10), w = rnd(1, 6), k = 7;
    return steps({ prompt: 'Hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. Đúng 1 tuần nữa là sinh nhật bạn Minh. Con điền vào ô trống:', lines: ['1 tuần có {7} ngày.', 'Sinh nhật Minh là ngày ' + d + ' + 7 = {' + (d + k) + '}.', 'Ngày đó cũng là ' + THU[w].toLowerCase() + '.'], explain: 'Sau đúng 1 tuần (7 ngày) thì lại đến ' + THU[w].toLowerCase() + ': ngày ' + (d + 7) + '.', key: 'm30b' + d + w }); }

  /* ---------- Toán · Bài 31. Thực hành xem đồng hồ, xem lịch ---------- */
  function hm(h, m) { return h + ' giờ' + (m ? ' ' + m + ' phút' : ''); }
  function m31_add() { var h = rnd(6, 10), m = pick([0, 15, 30]), k = m === 30 ? pick([15, 30]) : pick([15, 30]), t = m + k, h2 = h + Math.floor(t / 60), m2 = t % 60;
    var wrong = [hm(h, (m + 15) % 60 === m2 ? (m2 + 15) % 60 : (m + 15) % 60), hm(h2 + 1, m2), hm(h, m)].filter(function (x) { return x !== hm(h2, m2); });
    return Q_choice({ prompt: 'Đồng hồ đang chỉ ' + hm(h, m) + '. Sau ' + k + ' phút nữa, đồng hồ chỉ mấy giờ?', visual: clockSVG(h, m, 170), correct: hm(h2, m2), wrong: wrong, explain: hm(h, m) + ' thêm ' + k + ' phút là ' + hm(h2, m2) + (t >= 60 ? ' (đủ 60 phút thành 1 giờ).' : '.'), key: 'm31a' + h + m + k }); }
  function m31_early() { var nm = pick(NAME), h = 7, k = pick([15, 30]);
    return Q_number({ prompt: 'Lớp học bắt đầu lúc ' + hm(h, k) + '. ' + nm + ' đến lớp lúc ' + h + ' giờ. ' + nm + ' đến sớm bao nhiêu phút?', answer: k, unit: 'phút', explain: 'Từ ' + h + ' giờ đến ' + hm(h, k) + ' là ' + k + ' phút.', key: 'm31e' + k + nm }); }
  function m31_half() { var h = rnd(7, 10);
    return Q_choice({ prompt: '“' + h + ' giờ rưỡi” là mấy giờ?', correct: h + ' giờ 30 phút', wrong: [h + ' giờ 15 phút', (h + 1) + ' giờ 30 phút', h + ' giờ 50 phút'], explain: '“Rưỡi” là nửa giờ = 30 phút. ' + h + ' giờ rưỡi = ' + h + ' giờ 30 phút.', key: 'm31h' + h }); }
  function m31_do() { var nm = pick(NAME), h = rnd(7, 9);
    return steps({ prompt: nm + ' bắt đầu làm bài lúc ' + h + ' giờ 15 phút và làm trong 30 phút. Con điền vào ô trống:', visual: clockSVG(h, 15, 150), lines: [h + ' giờ 15 phút thêm 15 phút là ' + h + ' giờ {30} phút.', 'Thêm 15 phút nữa là ' + h + ' giờ {45} phút.', 'Vậy ' + nm + ' làm xong lúc ' + h + ' giờ {45} phút.'], explain: '30 phút = 15 phút + 15 phút. ' + h + ' giờ 15 phút → ' + h + ' giờ 30 phút → ' + h + ' giờ 45 phút.', key: 'm31d' + h + nm }); }
  function m31_hour() { var h = rnd(6, 9);
    return steps({ prompt: 'Từ ' + h + ' giờ đến ' + (h + 1) + ' giờ là bao nhiêu phút? Con điền vào ô trống:', lines: ['Từ ' + h + ' giờ đến ' + h + ' giờ 30 phút: {30} phút.', 'Từ ' + h + ' giờ 30 phút đến ' + (h + 1) + ' giờ: {30} phút.', 'Tất cả: 30 + 30 = {60} phút = {1} giờ.'], explain: 'Nửa giờ là 30 phút, hai nửa giờ là 60 phút = 1 giờ.', key: 'm31o' + h }); }
  function m31_cal() { var d = rnd(2, 12), w = rnd(1, 6), back = Math.random() < .5, k = rnd(1, 3), d2 = back ? d - k : d + k, w2 = ((w + (back ? -k : k)) % 7 + 7) % 7;
    if (d2 < 1) { back = false; d2 = d + k; w2 = (w + k) % 7; }
    return Q_choice({ prompt: 'Xem lịch: hôm nay là ' + THU[w].toLowerCase() + ' ngày ' + d + '. ' + (back ? k + ' ngày trước' : k + ' ngày nữa') + ' là ngày nào, thứ mấy?', correct: THU[w2] + ', ngày ' + d2, wrong: [THU[w] + ', ngày ' + d2, THU[(w2 + 1) % 7] + ', ngày ' + d2, THU[w2] + ', ngày ' + (back ? d + k : Math.max(1, d - k))], explain: (back ? 'Lùi ' : 'Đếm tiếp ') + k + ' ngày: ngày ' + d2 + ', ' + THU[w2].toLowerCase() + '.', key: 'm31c' + d + w + back + k }); }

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
  var CAU = [['Ông em đang tưới cây.', ['Ông em rất hiền.', 'Ông em là bộ đội.', 'Mái tóc ông bạc trắng.']], ['Bà ngồi khâu áo bên cửa sổ.', ['Bà em năm nay bảy mươi tuổi.', 'Bà rất thương cháu.', 'Đôi mắt bà hiền từ.']], ['Cháu đấm lưng cho ông.', ['Cháu là học sinh lớp 2.', 'Ông là người em yêu nhất.', 'Cánh cửa nhà bà đã cũ.']], ['Em mở cửa đón bà vào nhà.', ['Cánh cửa nhà bà màu xanh.', 'Bà em là giáo viên.', 'Ngôi nhà của bà rất ấm áp.']]];
  function v16_cauHd() { var x = pick(CAU); return Q_choice({ prompt: 'Câu nào là <b>câu nêu hoạt động</b>?', correct: x[0], wrong: x[1], layout: 'list', explain: '“' + x[0] + '” kể việc người đó đang làm, nên là câu nêu hoạt động.', key: 'v16c' + x[0] }); }
  var CT = [['Bà …ải tóc cho em.', 'chải', 'trải'], ['Em …ông em bé giúp mẹ.', 'trông', 'chông'], ['Ông …ồng cây trong vườn.', 'trồng', 'chồng'], ['Cháu …ăm sóc ông khi ông ốm.', 'chăm', 'trăm'], ['Ông che …ở cho cháu.', 'chở', 'trở'], ['Hai ông cháu …ò chuyện vui vẻ.', 'trò', 'chò'], ['Mặt …ăng sáng tròn.', 'trăng', 'chăng']];
  function v16_ct() { return sent3(CT, 'v16t', 'ch/tr'); }
  var AC = [['Bà ru em bằng những câu …', 'hát', 'hác'], ['Ông thích nghe … cổ truyền.', 'nhạc', 'nhạt'], ['Gió thổi … rượi.', 'mát', 'mác'], ['Cháu rửa … giúp bà.', 'bát', 'bác'], ['Em yêu … nông dân.', 'bác', 'bát'], ['Ông đi chân đất trên bãi …', 'cát', 'các']];
  function v16_ac() { return sent3(AC, 'v16a', 'ac/at'); }
  var SAI = [[['Bà', 'em', 'chăm', 'chỉ', 'chồng', 'rau', 'trong', 'vườn'], 4, 'trồng'], [['Em', 'chông', 'em', 'bé', 'giúp', 'mẹ'], 1, 'trông'], [['Cháu', 'rửa', 'bác', 'cho', 'bà'], 2, 'bát'],
    [['Ông', 'thích', 'nghe', 'nhạt', 'cổ'], 3, 'nhạc'], [['Gió', 'thổi', 'mác', 'rượi'], 2, 'mát'], [['Bà', 'ru', 'em', 'bằng', 'câu', 'hác', 'ru'], 5, 'hát'], [['Mẹ', 'tưới', 'cây', 'chong', 'vườn'], 3, 'trong'], [['Ông', 'trải', 'tóc', 'cho', 'cháu'], 1, 'chải']];
  function v16_sai() { var x = pick(SAI); return tap({ prompt: 'Chạm vào <b>từ viết sai chính tả</b> trong câu:', tokens: x[0], correct: [x[1]], explain: 'Từ viết sai là “' + x[0][x[1]] + '”, viết đúng là “<b>' + x[2] + '</b>”.', key: 'v16s' + x[0].join(' ') }); }
  var ORD = [['ông', 'dạy', 'em', 'chơi cờ'], ['bà', 'đứng', 'đợi', 'cháu', 'ở cửa'], ['em', 'pha', 'trà', 'mời ông'], ['cháu', 'kể', 'chuyện', 'cho bà nghe'], ['ông', 'dắt', 'em', 'đi dạo']];
  function v16_ord() { return ord({ w: pick(ORD) }); }
  var DONG = [['đọc, viết, kể', ['bàn, ghế, kể', 'ông, bà, đọc', 'hiền, đẹp, viết']], ['quét, lau, tưới', ['nhà, sân, tưới', 'cao, thấp, quét', 'chổi, khăn, lau']], ['chạy, nhảy, hát', ['bóng, chạy, sân', 'vui, buồn, hát', 'bạn, cô, nhảy']]];
  function v16_dong() { var x = pick(DONG); return Q_choice({ prompt: 'Dòng nào gồm <b>toàn từ chỉ hoạt động</b>?', correct: x[0], wrong: x[1], explain: '“' + x[0] + '” đều là việc làm, nên đều là từ chỉ hoạt động.', key: 'v16d' + x[0] }); }
  D.w16 = { 2: [v16_tapHd, v16_cauHd, v16_ct, v16_ac, v16_tapHd], 3: [v16_ord, v16_sai, v16_dong, v16_sai] };
})();
