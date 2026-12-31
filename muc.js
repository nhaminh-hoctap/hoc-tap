/* ===== 🪜 TOÁN, TIẾNG VIỆT TRÊN LỚP: CÁC MỨC CỦA MỘT BÀI, KIỂM TRA BÀI, ĐỀ CHẶNG — CHỈ CÓ XU (anh chốt 20–21/12/2026) =====
   Dùng cho lop1.html, lop2.html, lop3.html, lop5.html, lop7.html (nạp sau lop-chung.js, trang gọi MUC.init('<app>') ngay trước lần render đầu). Số xu ở BANK.ML (bank.js).
   Mỗi bài (Toán t<số>, Tiếng Việt w<tuần>): Mức 1 Hiểu bài (câu sẵn có của bài) → Mức 2 Vận dụng → Mức 3 Thử thách (câu ở MUC_DATA, tệp muc-l2.js / muc-l3.js;
   bài chưa có câu thì bỏ qua mức đó) → Kiểm tra bài (10 câu trộn các mức). Mỗi lượt 10 câu, đúng từ 8 câu là qua; qua mức trước mới mở mức sau.
   Xu chỉ có ở lần đầu qua mỗi mức (10/10 lần đầu thêm xu); Kiểm tra bài đạt → bài "đã thuộc". Bài cũ đã 3 sao coi như đã qua Mức 1 (không có xu Mức 1).
   Cứ thuộc thêm 3 bài một môn thì mở một đề chặng 20 câu; thuộc hết các bài một chủ đề (chủ điểm) thì mở đề cả chủ đề. Đề đạt có xu, tối đa BANK.ML.deWeek lần/tuần/môn, mỗi ngày 1.
   ⏩ Đường tắt (anh chốt 22/12/2026): bài học từ trước ngày có các mức đã đúng từ 90% thì vào thẳng Kiểm tra bài; Mức 2 đúng 10/10 thì được thử Kiểm tra bài luôn.
   📝 Gần thi (3 tuần cuối mỗi giai đoạn, bank.js LICH) Bài hôm nay là đề thi thử 30 câu (kyBuild); đúng từ 80% là xong bài hôm nay.
   Bài kiểm tra theo giai đoạn (đề kì) 30 câu: lần đầu đạt có xu. Lượt học ghi thêm phần tử thứ 7 (mức: 1, 2, 3, 'k' kiểm tra bài, 'd' đề).
   Dòng sổ: BANK.add src 'toan'/'tv', v 0, k 'mlx<xu>', key 'ml|<bài>|<mức>' (+'f' 10/10), 'ml|<bài>|k', 'ml|de|<môn>|<ngày>' (+'|p'), 'ml|ky|<môn>|<đề>'. thidua.js cộng xu (mlXu). */
(function () {
  'use strict';
  var APP = '', LV_NAME = { 1: 'Mức 1 · Hiểu bài', 2: 'Mức 2 · Vận dụng', 3: 'Mức 3 · Thử thách', k: 'Kiểm tra bài' };
  var LV_SUB = { 1: 'Câu cơ bản, làm quen với bài', 2: 'Dùng điều đã học vào bài toán, câu văn mới', 3: 'Câu khó hơn, nghĩ nhiều bước', k: '10 câu trộn các mức · đạt là thuộc bài' };
  var LV_IC = { 1: '1', 2: '2', 3: '3', k: '📝' };
  function ML() { return window.BANK && BANK.ML; }
  function on() { var M = ML(); return !!(M && APP && M.apps.indexOf(APP) >= 0 && BANK.ymd() >= M.from); }
  function isLesson(id) { return /^(tÔ?|w)\d+$/.test(String(id || '')) && !!REG[id]; }
  function isDe(id) { return /^(t|w)d(c\d+|z.+)$/.test(String(id || '')); }
  function lop7() { return APP === 'lop7'; }   /* 23/12/2026: lớp 7 học Ngữ văn theo bài (không theo tuần), Toán theo chương */
  function srcOf(t) { return t && t.subj === 'toan' ? 'toan' : 'tv'; }
  var AUTO = {};
  function data(id) { var d = (window.MUC_DATA || {})[id] || {}; if (!/^w\d+$/.test(id)) return d; var a = AUTO[id] || (AUTO[id] = autoTV(id)); if (!a) return d;
    return { 2: (d[2] || []).concat(a[2]), 3: (d[3] || []).concat(a[3]) }; }
  /* ---- Tiếng Việt: Mức 2, Mức 3 tự sinh từ chính tả của tuần (chạm từ sai, xếp nhóm, xếp câu); ít câu chọn ---- */
  function noTone(w) { return String(w).normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC').toLowerCase(); }
  function spOf(p) { return (typeof SP !== 'undefined' && SP[p]) || null; } function sachLo(S, p) { var L = p === 'hoi/nga' ? ['dấu', 'hỏi', 'ngã'] : p.split('/'), D = L.concat('từ viết sai đúng chính tả câu nào chạm vào'.split(' ')), R = S.filter(function (it) { return it.slice(1).every(function (x) { return D.indexOf(x.toLowerCase()) < 0; }); }); return R.length ? R : S; }
  function lsOf(p) { return (typeof LETTER_SETS !== 'undefined' && LETTER_SETS[p]) || null; }
  function clsOf(p, w) {
    if (p === 'hoi/nga') { var n = String(w).normalize('NFD'); return n.indexOf('\u0309') >= 0 ? 0 : n.indexOf('\u0303') >= 0 ? 1 : -1; }
    var parts = p.split('/'), x = noTone(w), best = -1, bl = 0, tie = false;
    parts.forEach(function (pt, i) { var hit = x.indexOf(pt) === 0 || (/^[aăâeêioôơuưy]/.test(pt) && x.indexOf(pt) > 0); if (!hit) return; if (pt.length > bl) { best = i; bl = pt.length; tie = false; } else if (pt.length === bl) tie = true; });
    return tie ? -1 : best;
  }
  function binName(p, i) { var pt = p.split('/')[i]; if (p === 'hoi/nga') return i ? 'Dấu ngã' : 'Dấu hỏi'; return /^[aăâeêioôơuưy]/.test(pt) ? 'Có vần ' + pt : 'Bắt đầu bằng ' + pt; }
  function splitS(sn) { var m = sn.match(/^(.*?)([.?!…]*)$/); return { toks: m[1].trim().split(/\s+/), end: m[2] || '.' }; }
  function fillOk(it) { return it[0].replace('___', it[1]); }
  function fillBad(it, b) { return it[0].replace('___', b); }
  function tapWrong(pairs, two) {
    var sp = pairs.filter(spOf); if (!sp.length) return null; var p = pick(sp), L = spOf(p), n = two ? 2 : 1;
    var its = sample(sachLo(L.filter(function (it) { return it[1].indexOf(' ') < 0; }), p), n); if (its.length < n) return null;
    var toks = [], cor = [], end = '.', fix = [];
    for (var k = 0; k < n; k++) { var it = its[k], b = pick(it.slice(2)), z = splitS(fillBad(it, b)), j = z.toks.findIndex(function (t) { return t.replace(/[,;:]$/, '') === b; });
      if (j < 0) return null; if (k < n - 1) z.toks[z.toks.length - 1] += z.end; cor.push(toks.length + j); toks = toks.concat(z.toks); end = z.end; fix.push(it[0].replace('___', '<b>' + it[1] + '</b>')); }
    return { type: 'tap', prompt: 'Chạm vào ' + (two ? '<b>2 từ</b>' : '<b>từ</b>') + ' viết sai chính tả <small>(' + (typeof PAIR_LABEL === 'function' ? PAIR_LABEL(p) : p) + ')</small>:', tokens: toks, correct: cor, end: end, explain: 'Viết đúng:<br>' + fix.join('<br>'), key: 'atw' + its.map(function (x) { return x[0]; }).join('|') };
  }
  function tapWrongLS(pairs) {
    var ls = pairs.filter(lsOf); if (!ls.length) return null; var p = pick(ls), L = lsOf(p), its = sample(L[0], 4), pr = L[1];
    var toks = its.map(function (it, i) { return it[0].replace('_', i ? it[1] : (it[1] === pr[0] ? pr[1] : pr[0])); }), sh = shuffle([0, 1, 2, 3]);
    return { type: 'tap', prompt: 'Chạm vào <b>từ</b> viết sai chính tả <small>(' + pr[0] + '/' + pr[1] + ')</small>:', tokens: sh.map(function (i) { return toks[i]; }), correct: [sh.indexOf(0)], end: '\u200b', explain: 'Viết đúng: <b>' + its[0][0].replace('_', its[0][1]) + '</b>. Ghi nhớ: viết ' + L[2] + ' trước i, e, ê; viết ' + L[3] + ' trước các chữ cái khác.', key: 'atl' + its.map(function (x) { return x[0]; }).join('|') };
  }
  function sortSpell(pairs) {   /* xếp nhóm theo chữ cần điền (chỗ trống), không lộ chữ */
    var cand = shuffle(pairs);
    for (var c = 0; c < cand.length; c++) { var p = cand[c], items = null, L = lsOf(p), bins;
      if (L) { bins = ['Điền ' + L[1][0], 'Điền ' + L[1][1]]; items = L[0].map(function (it) { return [it[0].replace('_', '…'), L[1].indexOf(it[1])]; }); }
      else if (spOf(p) && p !== 'hoi/nga') { var parts = p.split('/'); if (parts.some(function (pt) { return /^[aăâeêioôơuưy]/.test(pt); })) continue;
        bins = parts.map(function (pt) { return 'Điền ' + pt; });
        items = spOf(p).map(function (it) { var k = clsOf(p, it[1]); if (k < 0) return null; var rest = it[1].slice(parts[k].length); return [it[0].replace('___', '…' + rest), k]; }).filter(Boolean);
        items = items.filter(function (x, i2) { return items.findIndex(function (y) { return y[0] === x[0]; }) === i2; }); }
      if (!items) continue;
      var bk = bins.map(function (b, i2) { return shuffle(items.filter(function (x) { return x[1] === i2; })); });
      if (bk.filter(function (x) { return x.length >= 1; }).length < 2) continue;
      var per = L ? 3 : 2, pickd = []; bk.forEach(function (x) { pickd = pickd.concat(x.slice(0, per)); }); if (pickd.length < 4) continue;
      var full = L ? function (x) { return x[0].replace('…', L[1][x[1]]); } : function (x) { return x[0].replace('…', p.split('/')[x[1]]); };
      return Q_sort({ prompt: 'Chỗ trống cần điền chữ gì? Xếp vào đúng nhóm:', bins: bins, items: pickd, explain: 'Viết đúng:<br>' + pickd.map(full).join('<br>'), key: 'ass' + pickd.map(function (x) { return x[0]; }).join() });
    }
    return null;
  }
  function sortRW(pairs) {
    var sp = pairs.filter(spOf); if (!sp.length) return null; var p = pick(sp), its = sample(spOf(p), 4); if (its.length < 4) return null;
    var items = its.map(function (it, i) { return [i < 2 ? fillOk(it) : fillBad(it, pick(it.slice(2))), i < 2 ? 0 : 1]; });
    return Q_sort({ prompt: 'Câu nào viết đúng, câu nào viết sai chính tả? Xếp vào đúng nhóm:', bins: ['Viết đúng', 'Viết sai'], items: items, explain: 'Viết đúng:<br>' + its.map(function (it) { return it[0].replace('___', '<b>' + it[1] + '</b>'); }).join('<br>'), key: 'arw' + its.map(function (x) { return x[0]; }).join('|') });
  }
  /* 22/12/2026: câu đổi chỗ các từ vẫn đúng thì nhận hết các cách (câu gốc | cách khác…; dấu ~ là cách ít gặp, vẫn tính đúng nhưng không nêu trong lời giải). Từ đầu câu viết hoa nên luôn đứng đầu. */
  var XEP2 = {}; (
    'Bầu trời đầy sao lấp lánh|Bầu trời lấp lánh đầy sao\n' +
    'Mẹ xào rau muống cho cả nhà|~Mẹ cho cả nhà xào rau muống\n' +
    'Em xâu kim giúp bà|Em giúp bà xâu kim\n' +
    'Em vẽ một bức tranh về trường em|~Em vẽ về trường em một bức tranh\n' +
    'Các bạn chạy nhảy ngoài sân|~Các bạn ngoài sân chạy nhảy\n' +
    'Buổi trưa em ăn cơm ở trường|Buổi trưa em ở trường ăn cơm|~Buổi trưa ở trường em ăn cơm\n' +
    'Cánh đồng lúa chín vàng|~Cánh đồng vàng lúa chín\n' +
    'Mẹ nấu cơm cho cả nhà|~Mẹ cho cả nhà nấu cơm\n' +
    'Chiếc lá vàng rơi xuống sân|~Chiếc lá rơi xuống sân vàng\n' +
    'Cơn gió thổi mát rượi|Cơn gió mát rượi thổi\n' +
    'Em rửa tay sạch sẽ trước khi ăn|~Em trước khi ăn rửa tay sạch sẽ\n' +
    'Mẹ mua cho em đôi giày mới|Mẹ mua đôi giày mới cho em|~Mẹ mới mua cho em đôi giày|~Mẹ mới mua đôi giày cho em\n' +
    'Con dơi bay vào ban đêm|~Con dơi ban đêm bay vào\n' +
    'Bố dẫn em đi chơi công viên|Bố dẫn em đi công viên chơi\n' +
    'Bé ngủ say trên giường|~Bé trên giường ngủ say\n' +
    'Cô giáo dạy em hát|~Cô giáo em dạy hát\n' +
    'Mẹ dỗ dành em bé đang khóc|Mẹ đang dỗ dành em bé khóc\n' +
    'Cả lớp vỗ tay hoan hô|Cả lớp hoan hô vỗ tay\n' +
    'Ông em trồng rau trong vườn|Ông trồng rau trong vườn em|~Ông em trong vườn trồng rau\n' +
    'Em nghĩ ra một trò chơi mới|Em mới nghĩ ra một trò chơi\n' +
    'Bố sửa lại chiếc xe đạp|~Bố lại sửa chiếc xe đạp|~Bố sửa chiếc xe đạp lại\n' +
    'Chiếc áo cũ đã sờn vai|~Chiếc áo đã cũ sờn vai\n' +
    'Chim khướu hót rất hay|Chim khướu rất hay hót\n' +
    'Con hươu chạy trên đồng cỏ|~Con hươu trên đồng cỏ chạy\n' +
    'Hoa sen nở thơm ngát trong đầm|Hoa sen trong đầm nở thơm ngát|~Hoa sen nở trong đầm thơm ngát|~Hoa sen thơm ngát nở trong đầm\n' +
    'Chú bé thổi kèn rất hay|Chú bé rất hay thổi kèn\n' +
    'Cây lựu trong vườn đã ra quả|~Cây lựu đã ra quả trong vườn|~Cây trong vườn đã ra quả lựu\n' +
    'Quả lựu đỏ mọng nhiều hạt|Quả lựu nhiều hạt đỏ mọng|~Quả lựu mọng đỏ nhiều hạt|~Quả lựu nhiều hạt mọng đỏ\n' +
    'Bác tiều phu cầm cái rìu vào rừng|Bác tiều phu vào rừng cầm cái rìu\n' +
    'Đàn chim hót ríu rít|Đàn chim ríu rít hót\n' +
    'Chú bưu tá mang thư đến nhà|~Chú bưu tá đến nhà mang thư\n' +
    'Tiếng chim hót líu lo|~Tiếng chim líu lo hót\n' +
    'Cô khen em siêng năng|~Cô siêng năng khen em\n' +
    'Chiếc chuông reo leng keng|Chiếc chuông leng keng reo\n' +
    'Em muốn học thật giỏi|~Em thật muốn học giỏi\n' +
    'Mẹ hái rau muống ngoài ao|~Mẹ ngoài ao hái rau muống\n' +
    'Giọt sương đọng trên lá cỏ|~Giọt sương trên lá cỏ đọng\n' +
    'Mặt trời mọc ở phương đông|~Mặt trời ở phương đông mọc\n' +
    'Ông trồng rau trong vườn|~Ông trong vườn trồng rau\n' +
    'Chiếc thuyền trôi trên sông|~Chiếc thuyền trên sông trôi\n' +
    'Chim yến làm tổ trên vách đá|~Chim yến trên vách đá làm tổ\n' +
    'Em mượn một quyển truyện ở thư viện|Em ở thư viện mượn một quyển truyện\n' +
    'Quả xoài chín vàng thơm phức|Quả xoài thơm phức chín vàng|~Quả xoài vàng chín thơm phức\n' +
    'Hai bạn chơi với nhau rất vui|~Hai bạn rất vui chơi với nhau\n' +
    'Bé xúc cát chơi ở bãi biển|Bé chơi xúc cát ở bãi biển|~Bé ở bãi biển chơi xúc cát|~Bé ở bãi biển xúc cát chơi|~Bé xúc cát ở bãi biển chơi\n' +
    'Tóc bà đã bạc trắng|~Tóc bà đã trắng bạc\n' +
    'Em giúp mẹ rửa bát|Em rửa bát giúp mẹ\n' +
    'Mẹ cắt rau thành từng khúc|~Mẹ cắt thành từng khúc rau\n' +
    'Em mắc áo lên móc|~Em móc áo lên mắc\n' +
    'Bạn Lan rất chăm học|Bạn Lan học rất chăm\n' +
    'Mẹ mua cho em đôi tất mới|Mẹ mua đôi tất mới cho em|~Mẹ mới mua cho em đôi tất|~Mẹ mới mua đôi tất cho em\n' +
    'Hoa cúc nở vàng rực|Hoa cúc vàng nở rực|~Hoa cúc vàng rực nở\n' +
    'Chiếc bút chì đã được gọt nhọn|~Chiếc bút chì nhọn đã được gọt\n' +
    'Mẹ xúc cơm cho em bé|Mẹ cho em bé xúc cơm\n' +
    'Em thức dậy lúc 6 giờ|~Em lúc 6 giờ thức dậy\n' +
    'Bé ngã đánh huỵch xuống đệm|Bé ngã xuống đệm đánh huỵch\n' +
    'Cô giáo họp phụ huynh cuối tuần|~Cô giáo cuối tuần họp phụ huynh\n' +
    'Quả mít rơi đánh huỵch một cái|Quả mít rơi một cái đánh huỵch\n' +
    'Chú gà con chạy luýnh quýnh|Chú gà con luýnh quýnh chạy\n' +
    'Bé được tặng một chiếc xe đạp mới|Bé mới được tặng một chiếc xe đạp\n' +
    'Thời tiết hôm nay rất đẹp|Thời tiết rất đẹp hôm nay\n' +
    'Đêm khuya bầu trời đầy sao|Đêm khuya sao đầy bầu trời\n' +
    'Đã khuya rồi em đi ngủ thôi|~Đã khuya rồi đi ngủ thôi em|~Đã khuya rồi em ngủ đi thôi|~Đã khuya rồi ngủ đi thôi em\n' +
    'Con đường quanh co khúc khuỷu|Con đường khúc khuỷu quanh co\n' +
    'Bà uống thuốc đúng giờ|~Bà đúng giờ uống thuốc\n' +
    'Em ước mơ trở thành bác sĩ|Em mơ ước trở thành bác sĩ\n' +
    'Áo em bị ướt vì mưa|~Áo em ướt vì bị mưa|~Áo em vì mưa bị ướt\n' +
    'Mẹ tết tóc cho em gọn gàng|Mẹ tết tóc gọn gàng cho em|~Mẹ cho em tết tóc gọn gàng\n' +
    'Bức tranh treo bị lệch|Bức tranh bị treo lệch\n' +
    'Con ếch ngồi trên lá sen|~Con ếch trên lá sen ngồi\n' +
    'Ngày Tết cả nhà sum họp|~Ngày Tết sum họp cả nhà\n' +
    'Chạy mãi em thấy mệt quá|Chạy mãi em thấy quá mệt\n' +
    'Chim oanh hót trong vườn|~Chim oanh trong vườn hót\n' +
    'Bé khoanh tay ngồi ngay ngắn|Bé ngồi khoanh tay ngay ngắn|~Bé ngồi ngay ngắn khoanh tay|~Bé khoanh tay ngay ngắn ngồi\n' +
    'Bé treo áo lên móc|~Bé móc áo treo lên\n' +
    'Con thuyền lênh đênh trên sông|~Con thuyền trên sông lênh đênh\n' +
    'Em đến lớp đúng giờ|~Em đúng giờ đến lớp\n' +
    'Mẹ ngồi bên cạnh em|Mẹ em ngồi bên cạnh\n' +
    'Em gửi thiếp chúc mừng sinh nhật|~Em gửi thiếp sinh nhật chúc mừng\n' +
    'Cả lớp vỗ tay theo nhịp bài hát|~Cả lớp theo nhịp bài hát vỗ tay|~Cả lớp hát bài vỗ tay theo nhịp\n' +
    'Chú chim sẻ nhảy trên cành|~Chú chim sẻ trên cành nhảy\n' +
    'Bà dùng kim khâu áo|~Bà khâu áo dùng kim\n' +
    'Cả lớp im lặng nghe cô giảng|Cả lớp lặng im nghe cô giảng|~Cả lớp nghe cô giảng im lặng\n' +
    'Em được điểm 10 môn Toán|Em được 10 điểm môn Toán|~Em được môn Toán điểm 10\n' +
    'Em thả diều trên đê|~Em trên đê thả diều\n' +
    'Mẹ dìu bà đi dạo|~Mẹ đi dạo dìu bà\n' +
    'Chim hót líu lo|Chim líu lo hót\n' +
    'Anh trai huýt sáo rất hay|Anh trai rất hay huýt sáo\n' +
    'Quả cam đã chín vàng|~Quả cam vàng đã chín|~Quả cam chín đã vàng\n' +
    'Cô giáo dạy chúng em viết chính tả|Cô giáo chúng em dạy viết chính tả\n' +
    'Ánh trăng sáng vằng vặc|~Ánh trăng vằng vặc sáng\n' +
    'Cây bàng trong sân trường tỏa bóng mát|Cây bàng tỏa bóng mát trong sân trường\n' +
    'Em ngồi vào bàn học bài|~Em vào bàn ngồi học bài\n' +
    'Trời nắng chói chang|~Trời chói chang nắng\n' +
    'Con trăn to quấn quanh cành cây|Con trăn quấn quanh cành cây to\n' +
    'Mặt trăng tròn vành vạnh|~Mặt trăng vành vạnh tròn\n' +
    'Em ăn cơm cùng gia đình|Em cùng gia đình ăn cơm\n' +
    'Em đánh răng trước khi ngủ|~Em trước khi ngủ đánh răng\n' +
    'Các bạn chơi đùa trên sân trường|~Các bạn trên sân trường chơi đùa\n' +
    'Em xếp sách vở vào cặp|~Em xếp vào cặp sách vở\n' +
    'Em mở cửa sổ cho thoáng|~Em mở cho thoáng cửa sổ\n' +
    'Em mang cặp đến trường|~Em đến trường mang cặp\n' +
    'Con đường làng em rợp bóng tre|~Con đường rợp bóng tre làng em\n' +
    'Mái tóc mẹ đen mượt|~Mái tóc mẹ mượt đen\n' +
    'Em gật đầu chào cô giáo|~Em chào cô giáo gật đầu\n' +
    'Em bật đèn học bài|~Em học bài bật đèn\n' +
    'Em xin lỗi bạn vì làm rơi bút|~Em xin lỗi vì làm rơi bút bạn\n' +
    'Các bạn đang chơi đá cầu|~Các bạn đang đá cầu chơi\n' +
    'Bà trồng một luống rau cải|~Bà trồng rau cải một luống\n' +
    'Bạn Hoa giơ tay phát biểu|~Bạn Hoa phát biểu giơ tay\n' +
    'Bé uống một cốc nước cam|~Bé uống nước cam một cốc\n' +
    'Bé uống một cốc sữa|~Bé uống sữa một cốc\n' +
    'Bé ăn một miếng bánh|~Bé ăn bánh một miếng\n' +
    'Ông mặt trời mọc đằng đông|~Ông mặt trời đằng đông mọc\n' +
    'Lũy tre xanh rì rào|~Lũy tre rì rào xanh'
  ).split('\n').forEach(function (l) { var a = l.split('|'); XEP2[a[0]] = a.slice(1); });
  function orderSent(pairs) {
    var sp = pairs.filter(spOf); if (!sp.length) return null; var pool = []; sp.forEach(function (p) { pool = pool.concat(spOf(p)); });
    pool = pool.filter(function (it) { var n = splitS(fillOk(it)).toks.length; return n >= 4 && n <= 8; }); if (!pool.length) return null;
    var one = pool.filter(function (it) { return !/ (rất|luôn|trên|trong|dưới|ngoài|khi) /.test(it[0]); }); if (one.length > 2) pool = one;   /* 22/12/2026: bỏ câu đổi chỗ vẫn đúng nghĩa */
    var it = pick(pool), z = splitS(fillOk(it)), toks = z.toks.map(function (t) { return t.replace(/,$/, ''); });
    if (uniq(toks).length < toks.length) return null;
    var k2 = XEP2[toks.join(' ')] || [];
    return Q_order({ prompt: 'Xếp các từ thành câu đúng:', tokens: toks, accepts: [toks].concat(k2.map(function (x) { return x.replace('~', '').split(' '); })), finish: function (a) { return a.join(' ') + z.end; }, explain: 'Câu đúng: <b>' + fillOk(it) + '</b>' + (k2.length && k2[0][0] !== '~' ? ' (hoặc: ' + k2[0] + z.end + ')' : ''), key: 'aos' + it[0] });
  }
  function autoTV(id) {
    if (typeof UNITS === 'undefined' || typeof Q_sort !== 'function' || typeof Q_order !== 'function') return null;
    var w = null; UNITS.forEach(function (u) { (u.weeks || []).forEach(function (x) { if (x.id === id) w = x; }); });
    if (!w || !w.spell || !w.spell.length) return null; var P = w.spell.filter(function (p) { return spOf(p) || lsOf(p); }); if (!P.length) return null;
    var nc = []; (w.gens || []).forEach(function (g) { try { var q = g(); if (q && q.type !== 'choice' && q.type !== 'multi' && !/chữ hoa tương ứng/.test(q.prompt)) nc.push(g); } catch (e) { } });
    if (typeof g_order === 'function' && nc.indexOf(g_order) < 0) nc.unshift(g_order);   /* 22/12/2026: bỏ câu nối chữ hoa (quá dễ) khỏi Mức 2, 3; thêm xếp câu */
    var safe = function (f) { return function () { for (var k = 0; k < 6; k++) { var q = f(); if (q) return q; } return g_spell(P); }; };
    var tw = safe(function () { return Math.random() < 0.5 ? tapWrong(P) || tapWrongLS(P) : tapWrongLS(P) || tapWrong(P); });
    return { 2: [tw, safe(function () { return sortSpell(P) || sortRW(P); }), safe(function () { return orderSent(P); }), tw].concat(nc.slice(0, 3)),
      3: [safe(function () { return tapWrong(P, true) || tapWrongLS(P); }), safe(function () { return sortRW(P) || sortSpell(P); }), safe(function () { return orderSent(P); })].concat(nc.slice(0, 3)) };
  }
  function levels(id) { var d = data(id), L = [1]; if (d[2] && d[2].length) L.push(2); if (d[3] && d[3].length) L.push(3); L.push('k'); return L; }
  function gensOf(id, lv) { if (lv === 1) return (REG[id] && REG[id].gens) || []; return data(id)[lv] || []; }
  function key(id, lv) { return 'ml|' + id + '|' + lv; }
  function ext() { try { return BANK.extList(KID2) || []; } catch (e) { return []; } }
  function has(k) { try { return BANK.has(KID2, k); } catch (e) { return false; } }
  function rounds() { try { return viewDoc().rounds || []; } catch (e) { return []; } }
  function legacy1(id) { return (stat(id).best || 0) >= 3; }   /* bài cũ đã 3 sao: coi như đã qua Mức 1 */
  function passed(id, lv) {
    if (has(key(id, lv))) return true; if (lv === 1 && legacy1(id)) return true;
    var M = ML(); return rounds().some(function (r) { return r[2] === id && r[6] === lv && r[4] >= 10 && r[3] >= M.pass * r[4] - 1e-9; });
  }
  function thuoc(id) { return passed(id, 'k'); }
  /* ⏩ Đường tắt: đọc các lượt đã học một lần rồi nhớ 3 giây (danh sách bài hỏi hàng chục lần). cu: bài cũ đúng từ 90% trong một lượt từ 10 câu;
     m2: Mức 2 đúng hết; kt: đã làm Kiểm tra bài mà chưa đạt (thì gợi ý lại mức còn thiếu, cửa Kiểm tra bài vẫn mở) */
  var TAT = null, tatT = 0;
  function tatMap() {
    if (TAT && Date.now() - tatT < 3000) return TAT;
    var m = {}, D = {}, M = ML(), of = function (id) { return m[id] || (m[id] = {}); }; try { D = viewDoc(); } catch (e) { }
    var B = D.base && (+D.base.at || 0) < new Date(M.from + 'T00:00:00').getTime() ? D.base.topics || {} : {};
    Object.keys(B).forEach(function (id) { var b = B[id] || {}; if ((b.bp == null ? (b.best >= 3 ? 1 : -1) : b.bp) >= 0.9 - 1e-9) of(id).cu = 1; });
    (D.rounds || []).forEach(function (r) { if (r[4] < 10) return; var p = r[3] / r[4]; if (r[6] == null) { if (p >= 0.9 - 1e-9) of(r[2]).cu = 1; } else if (r[6] === 2 && p === 1) of(r[2]).m2 = 1; else if (r[6] === 'k' && p < M.pass - 1e-9) of(r[2]).kt = 1; });
    tatT = Date.now(); return (TAT = m);
  }
  function tat(id) { var x = tatMap()[id] || {}; return x.cu || has(gKey(id) + '|n') ? 1 : x.m2 || has(key(id, 2) + 'f') ? 2 : 0; }
  /* 📖 21/12/2026: lần đầu phải xem hết bài giảng và trả lời đúng 2 câu hỏi nhanh mới mở Mức 1 (bài đã qua Mức 1 thì thôi) */
  function hasLect(id) { try { return typeof lectureFor === 'function' && !!lectureFor(id); } catch (e) { return false; } }
  function gKey(id) { return 'gx|' + id; }
  function seenG(id) { return !hasLect(id) || passed(id, 1) || has(gKey(id)) || tat(id) === 1; }
  function unlocked(id, lv) { var L = levels(id), i = L.indexOf(lv); return (i === 0 && seenG(id)) || (i > 0 && passed(id, L[i - 1])) || (lv === 'k' && tat(id) > 0); }
  function nextLv(id) { var L = levels(id); if (tat(id) && !passed(id, 'k') && !(tatMap()[id] || {}).kt) return 'k'; for (var i = 0; i < L.length; i++) if (!passed(id, L[i])) return L[i]; return 'k'; }
  function xuOf(lv) { var M = ML(); return lv === 'k' ? M.kt : M.lv[lv - 1]; }
  function lessonMax(id) { var M = ML(); return levels(id).reduce(function (a, lv) { return a + (lv === 'k' ? M.kt : M.lv[lv - 1] + M.full); }, 0); }
  function got(id) { var n = 0, seen = {}, pre = 'ml|' + id + '|'; ext().forEach(function (e) { var m = /^mlx(\d+)$/.exec(e.k || ''); if (!m || String(e.key || '').indexOf(pre) !== 0 || seen[e.key] || e.void) return; seen[e.key] = 1; n += +m[1]; }); return n; }
  function lbl(t) { return (t.b ? 'Bài ' + t.b + '. ' : t.tuan ? 'Tuần ' + t.tuan + '. ' : '') + (t.title || (t.titles || []).join(' · ')); }
  function soBai(id) { var b = null; UNITS.forEach(function (u) { (u.weeks || []).forEach(function (w) { if (w.id === id) b = w.b[0]; }); }); return b; }
  function vanB(id) { var t = (REG[id] || {}).title || ''; return (/Đọc thêm:/.test(t) ? 'Đọc ' : /Tập viết:/.test(t) ? 'Viết ' : 'Bài ') + soBai(id); }   /* lớp 7: mỗi bài Văn tách ba (26/12/2026) */
  function ngan(id) { var t = REG[id]; return t.b ? 'Bài ' + t.b : lop7() ? vanB(id) : 'Tuần ' + (t.title.match(/Tuần (\d+)/) || [0, ''])[1]; }
  function tenZ(c) { return lop7() ? 'Đề cả ' + c.title : c.no ? 'Đề cả chủ đề ' + c.no + ': ' + c.title : 'Đề cả chủ điểm: ' + c.title; }
  function add(k, x, r, src) { try { return BANK.add(KID2, { v: 0, r: r + ' (+' + x + ' 🪙)', src: src, k: 'mlx' + x, key: k }); } catch (e) { return null; } }

  /* ---------- dựng câu hỏi ---------- */
  function withGens(id, gens, n) { var t = REG[id], g0 = t.gens; if (!gens || !gens.length) return []; t.gens = gens; try { return buildRound(id, n); } catch (e) { console.error(e); return []; } finally { t.gens = g0; } }
  function mix(id, parts, tran) {   /* parts: [[gens, số câu], …]; bỏ câu trùng, thiếu thì bù bằng phần đầu; tran: giữ mức trần câu chọn */
    var out = [], keys = {}, tu = [];
    parts.forEach(function (p) { withGens(id, p[0], p[1]).forEach(function (q) { if (!keys[q.key] && out.length < 40) { keys[q.key] = 1; out.push(q); tu.push(p[0]); } }); });
    var need = parts.reduce(function (a, p) { return a + p[1]; }, 0), g = 0;
    while (out.length < need && g++ < 5) withGens(id, parts[0][0], need).forEach(function (q) { if (out.length < need && !keys[q.key]) { keys[q.key] = 1; out.push(q); tu.push(parts[0][0]); } });
    out = out.slice(0, need); return tran ? tranChon(id, out, function (i) { return [tu[i]].concat(parts.map(function (p) { return p[0]; }).reverse()); }) : out;
  }
  /* 24/12/2026, theo quy tắc bố mẹ chốt 21/12: mỗi lượt Mức 2, Mức 3, Kiểm tra bài có nhiều nhất 30% câu chọn một đáp án.
     Câu chọn thừa được thay tại chỗ bằng dạng khác của chính bài: cùng mức trước rồi mới sang mức khác, mẫu câu chưa có trong lượt thì lấy trước. nguon(i): các nhóm dạng câu để thay câu thứ i. */
  function tranChon(id, qs, nguon) {
    var thua = shuffle(qs.map(function (_, i) { return i; }).filter(function (i) { return qs[i].type === 'choice'; })).slice(Math.floor(qs.length * 0.3)); if (!thua.length) return qs;
    var keys = {}, dem = {}, nho = new Map(), mau = function (q) { return typeof qTpl === 'function' ? qTpl(q) : q.prompt; };
    qs.forEach(function (q, i) { keys[q.key] = 1; if (thua.indexOf(i) < 0) dem[mau(q)] = (dem[mau(q)] || 0) + 1; });
    function khac(gens) { if (!nho.has(gens)) nho.set(gens, gens.filter(function (g) { for (var k = 0; k < 4; k++) { try { var q = g(); if (q) return q.type !== 'choice'; } catch (e) { } } return false; })); return nho.get(gens); }
    thua.forEach(function (i) {
      nguon(i).some(function (gens) {
        var gia = function (q) { var m = mau(q); return (dem[m] || 0) * 2 + ([qs[i - 1], qs[i + 1]].some(function (x) { return x && mau(x) === m; }) ? 1 : 0); };
        var q = withGens(id, khac(gens), 10).filter(function (x) { return x.type !== 'choice' && !keys[x.key]; }).sort(function (x, y) { return gia(x) - gia(y); })[0]; if (!q) return false;
        keys[q.key] = 1; dem[mau(q)] = (dem[mau(q)] || 0) + 1; qs[i] = q; return true;
      });
    });
    return qs;
  }
  function build(id, lv) {
    var G = gensOf(id, lv === 'k' ? 1 : lv); if (lv === 1) return withGens(id, G, 10);
    if (lv !== 'k') return tranChon(id, withGens(id, G, 10), function () { return [G]; });
    var L = levels(id), h2 = L.indexOf(2) >= 0, h3 = L.indexOf(3) >= 0;
    if (h2 && h3) return mix(id, id.charAt(0) === 'w' ? [[G, 2], [gensOf(id, 2), 4], [gensOf(id, 3), 4]] : [[G, 3], [gensOf(id, 2), 4], [gensOf(id, 3), 3]], 1);
    if (h2) return mix(id, [[G, 5], [gensOf(id, 2), 5]], 1);
    if (h3) return mix(id, [[G, 6], [gensOf(id, 3), 4]], 1);
    return withGens(id, G, 10);
  }
  function deBuild(de) {
    var G = [[], [], []]; de.ids.forEach(function (id) { [1, 2, 3].forEach(function (lv) { G[lv - 1] = G[lv - 1].concat(gensOf(id, lv)); }); });
    var c = [6, 10, 4]; if (!G[2].length) { c[1] += c[2]; c[2] = 0; } if (!G[1].length) { c[0] += c[1]; c[1] = 0; }
    var parts = [[G[0], c[0]]]; if (c[1]) parts.push([G[1], c[1]]); if (c[2]) parts.push([G[2], c[2]]);
    return mix(de.id, parts);
  }

  /* ---------- 📝 đề thi thử 30 câu trong Bài hôm nay (anh chốt 22/12/2026) ----------
     Các bài đã học tới tuần này của học kì (giữa kì 2 chỉ nửa đầu kì 2), mỗi bài một hai câu, đủ ba mức; Tiếng Việt mở đầu bằng đọc hiểu. Làm trong 40 phút như ở trường.
     Hôm nay làm đúng từ 80% là xong bài hôm nay (thidua.js subTV); chưa đạt thì thẻ trở lại bài học thường. Xu như Bài kiểm tra 30 câu, không thêm khoản mới. */
  var KY_N = 30;
  function kyMin() { return lop7() ? 45 : 40; }   /* lớp 7 như lớp 6 */
  function isKy(id) { return /^(t|w)ky$/.test(String(id || '')); }
  function kyP(s) { return BANK.thi && typeof PERIODS !== 'undefined' && kyDu(s) ? BANK.thi(s === 'toan' ? 'toan' : 'tv') : -1; }
  /* 31/12/2026 anh chốt: bé mới, trước hôm nay chưa mở đủ 3 bài của môn thì chưa giao đề 30 câu, học bài trước đã */
  var KY_BAI = 3;
  function kyDu(s) { return Object.keys(moTruoc()).filter(function (id) { return isLesson(id) && REG[id].subj === s; }).length >= KY_BAI; }
  function kyLam(s) {   /* hôm nay: 0 chưa làm, 1 làm rồi mà chưa đạt, 2 đạt */
    var td = BANK.ymd(), x = 0, T = []; try { T = viewDoc().tests || []; } catch (e) { }
    T.forEach(function (r) { if ((r[2] === 'toan') === (s === 'toan') && r[3] >= KY_N && BANK.ymd(r[0]) === td) x = Math.max(x, r[4] >= ML().pass * r[3] - 1e-9 ? 2 : 1); });
    return x;
  }
  function kyIds(s, p) {
    var A = PERIODS.flatMap(function (q, i) { return perItems(s, i).filter(isLesson).map(function (id) { return { id: id, p: i }; }); }), n = denTuan(s, A.map(function (x) { return x.id; }));
    var on = {}; CHAPTERS.forEach(function (c) { if (c.review) c.lessons.forEach(function (l) { on[l.id] = 1; }); });   /* bài Ôn tập học kì trong sách trộn sẵn các bài đã học nên lấy luôn, kể cả khi lớp chưa tới */
    return A.filter(function (x, i) { return (i < n || on[x.id]) && (p === 1 ? x.p < 2 : p === 3 ? x.p > 1 : x.p === p); }).map(function (x) { return x.id; });
  }
  function kyBuild(s, p) {
    var ids = kyIds(s, p), out = [], keys = {}, used = {}, on1 = function (q, id, o) { if (!q || keys[q.key]) return false; keys[q.key] = 1; q.tid = id; q._o = o; out.push(q); return true; };
    if (s !== 'toan') shuffle(UNITS.filter(function (u) { return !u.review && u.weeks.some(function (w) { return ids.indexOf(w.id) >= 0; }); }).flatMap(function (u) { return u.read.map(function (r) { return [r, 'r' + u.id]; }); })).forEach(function (r) {
      var left = 10 - out.length; if (left < 3) return;
      shuffle(STORIES[r[0]].qs.map(function (_, i) { return i; })).slice(0, Math.min(5, left)).sort(function (a, b) { return a - b; }).forEach(function (i) { on1(finalizeQ(readingQ(r[0], i)), r[1], 0); }); });
    var m = KY_N - out.length, cap = Math.ceil(m / Math.max(1, ids.length)), need = { 3: Math.round(m * 0.2), 2: Math.round(m * 0.35), 1: m };
    var otap = {}; if (s === 'toan') CHAPTERS.forEach(function (c) { if (c.review) c.lessons.forEach(function (l) { otap[l.id] = 1; }); });   /* bài ôn tập học kì được thêm một câu */
    [3, 2, 1].forEach(function (lv) {
      for (var c = 1; c <= cap + (lv === 1 ? 8 : 1); c++) shuffle(ids).forEach(function (id) {
        if (out.length >= KY_N || need[lv] <= 0 || (used[id] || 0) >= c || (lv > 1 && c > cap + (otap[id] || 0))) return;
        var g = gensOf(id, lv); if (!g.length) return;
        for (var k = 0; k < 5; k++) if (on1(withGens(id, g, 1)[0], id, lv * 1000 + ids.indexOf(id))) { used[id] = (used[id] || 0) + 1; need[lv]--; return; }
      });
    });
    return out.sort(function (a, b) { return a._o - b._o; });
  }

  /* ---------- đề chặng, đề cả chủ đề ---------- */
  function lessonsOf(subj) { return subj === 'toan' ? CHAPTERS.filter(function (c) { return !c.review; }).flatMap(function (c) { return c.lessons.map(function (l) { return l.id; }); }) : allWeeks().map(function (w) { return w.id; }); }
  function thuocList(subj) {   /* bài đã thuộc theo thứ tự thời gian thuộc */
    var L = [], seen = {};
    ext().forEach(function (e) { var m = /^ml\|((tÔ?|w)\d+)\|k$/.exec(e.key || ''); if (!m || seen[m[1]] || e.void || !REG[m[1]] || REG[m[1]].subj !== subj) return; seen[m[1]] = 1; L.push({ id: m[1], t: e.t }); });
    lessonsOf(subj).forEach(function (id) { if (!seen[id] && REG[id] && thuoc(id)) { seen[id] = 1; L.push({ id: id, t: 9e15 }); } });
    return L.sort(function (a, b) { return a.t - b.t; }).map(function (x) { return x.id; });
  }
  function deList(subj) {
    var T = thuocList(subj), out = [], p = subj === 'toan' ? 't' : 'w', th = {};
    T.forEach(function (id) { th[id] = 1; });
    for (var i = 0; i + 3 <= T.length; i += 3) out.push({ id: p + 'dc' + (i / 3 + 1), ids: T.slice(i, i + 3), kind: 'c', title: 'Đề chặng ' + (i / 3 + 1) });
    if (subj === 'toan') CHAPTERS.forEach(function (c) { if (c.review) return; var ids = c.lessons.map(function (l) { return l.id; }); if (ids.every(function (id) { return th[id]; })) out.push({ id: 'tdz' + c.no, ids: ids, kind: 'z', title: tenZ(c) }); });
    else UNITS.forEach(function (u) { if (u.review) return; var ids = u.weeks.map(function (w) { return w.id; }); if (ids.every(function (id) { return th[id]; })) out.push({ id: 'wdz' + u.id, ids: ids, kind: 'z', title: tenZ(u) }); });
    return { list: out, n: T.length };
  }
  function deFind(id) { var s = id.charAt(0) === 't' ? 'toan' : 'tv'; return deList(s).list.filter(function (d) { return d.id === id; })[0] || null; }
  function monday(d) { d = new Date(d.getFullYear(), d.getMonth(), d.getDate()); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return d; }
  function deUsed(src) {   /* số đề có thưởng tuần này + hôm nay đã có chưa */
    var m = monday(new Date()).getTime(), td = BANK.ymd(), n = 0, today = false, pre = 'ml|de|' + src + '|';
    ext().forEach(function (e) { var k = String(e.key || ''); if (k.indexOf(pre) !== 0 || /\|p$/.test(k) || e.void) return; if (e.t >= m) n++; if (BANK.ymd(new Date(e.t)) === td) today = true; });
    return { n: n, today: today };
  }
  function deLeftTxt(src) { var M = ML(), u = deUsed(src), left = Math.max(0, M.deWeek - u.n); return left ? (u.today ? 'Hôm nay con đã nhận xu đề rồi, mai làm tiếp nhé' : 'Tuần này còn ' + left + '/' + M.deWeek + ' lần có xu (mỗi ngày 1 lần)') : 'Tuần này con đã nhận đủ ' + M.deWeek + ' lần xu đề. Làm thêm để luyện nhé'; }
  function regDe() {   /* đăng ký sẵn mã đề để các bảng tiến độ đọc được tên */
    var mk = function (id, subj, title) { if (!REG[id]) REG[id] = { id: id, subj: subj, title: title, gens: [], de: true }; };
    for (var i = 1; i <= 60; i++) { mk('tdc' + i, 'toan', 'Đề chặng ' + i); mk('wdc' + i, 'tv', 'Đề chặng ' + i); }
    mk('wva', 'tv', '🔧 Phần vá'); mk('tky', 'toan', 'Đề thi thử 30 câu'); mk('wky', 'tv', 'Đề thi thử 30 câu');
    CHAPTERS.forEach(function (c) { if (!c.review) mk('tdz' + c.no, 'toan', tenZ(c)); });
    UNITS.forEach(function (u) { if (!u.review) mk('wdz' + u.id, 'tv', tenZ(u)); });
  }

  /* ---------- thưởng ---------- */
  function award(r, c, n) {
    var M = ML(), out = [], id = r.id, t = REG[id] || {}, src = srcOf(t), ok = n >= 10 && c >= M.pass * n - 1e-9;
    if (r.de) {
      if (n < 20 || c < M.de[0]) return out; var u = deUsed(src); if (u.today || u.n >= M.deWeek) { r.deCap = 1; return out; }
      var k = 'ml|de|' + src + '|' + BANK.ymd(), nm = r.de.title;
      if (add(k, M.de[1], '🏁 ' + nm + ' (' + c + '/' + n + ')', src)) out.push([nm + ' đạt ' + c + '/' + n, M.de[1]]);
      if (out.length && c >= M.de2[0] && add(k + '|p', M.de2[1], '🏁 ' + nm + ' rất giỏi (' + c + '/' + n + ')', src)) out.push(['Đúng từ ' + M.de2[0] + ' câu', M.de2[1]]);
      return out;
    }
    if (!ok || r.mpre || r.on || r.va) return out;
    var x = xuOf(r.lv), nm2 = LV_NAME[r.lv];
    if (add(key(id, r.lv), x, '🪜 ' + lbl(t) + ' · ' + nm2 + ' (' + c + '/' + n + ')', src)) {
      out.push([r.lv === 'k' ? 'Kiểm tra bài đạt · con đã thuộc bài' : 'Qua ' + nm2 + ' lần đầu', x]);
      if (r.lv !== 'k' && c === n && add(key(id, r.lv) + 'f', M.full, '🪜 ' + lbl(t) + ' · ' + nm2 + ' đúng hết', src)) out.push(['Đúng hết 10/10', M.full]);
    }
    return out;
  }
  function testAward(T, c, n) {   /* đề kì: Bài kiểm tra 30 câu, lần đầu đạt mỗi đề */
    var M = ML(), out = []; if (n < 30 || c < M.ky[0] * n / 30 - 1e-9) return out; var src = T.subj === 'toan' ? 'toan' : 'tv';
    if (add('ml|ky|' + src + '|' + T.label, M.ky[1], '📝 Bài kiểm tra ' + T.label + ' (' + c + '/' + n + ')', src)) out.push(['Bài kiểm tra ' + T.label + ' đạt lần đầu', M.ky[1]]);
    return out;
  }
  function tenMon(s) { return s === 'toan' ? 'Toán' : lop7() ? 'Ngữ văn' : 'Tiếng Việt'; }
  function monNay() { var t = round && (round.test ? round.test.subj : (round.topic || {}).subj); return t === 'toan' ? 'toan' : 'tv'; }
  function xongNay(s) { try { return sugDone(s); } catch (e) { return false; } }
  function cupLine() { var R = window.THIDUA && THIDUA.subRule ? THIDUA.subRule(KID2) : null, s = monNay(); return R && R.on ? '<div class="bb-l">' + (on() && xongNay(s) ? '✅ <b>Con xong bài ' + tenMon(s) + ' hôm nay</b> · ' + R.rw : '🏆 ' + R.day) + '</div>' : ''; }
  /* 31/12/2026: nút đi tiếp ở màn kết quả. Chưa xong bài hôm nay của môn thì tới bài đó, xong rồi thì sang môn kia, xong cả hai thì về trang của con */
  function tiepNut(s) { try { tcSave(true); } catch (e) { }   /* trang của con ghi đúng bài kế tiếp */
   
    var k = xongNay(s) ? (s === 'toan' ? 'tv' : 'toan') : s, g; if (k !== s && (xongNay(k) || (typeof HAS_TV !== 'undefined' && !HAS_TV))) return '<button class="btn primary" data-act="home">🏠 Về trang của con</button>';
    try { g = sugGet(k)[0]; } catch (e) { } if (!g) return '<button class="btn primary" data-act="home">🏠 Về trang của con</button>';
    return '<button class="btn primary" data-act="' + (isLesson(g) && (seenG(g) || nhanhOk(g)) ? 'learn' : 'start') + '" data-t="' + g + '">▶ ' + (k !== s ? 'Sang bài ' : 'Vào bài ') + tenMon(k) + ' hôm nay</button>';
  }
  function veNut(h) { return h.indexOf('data-act="home"') < 0 ? '<button class="btn" data-act="home">Trang chủ</button>' : ''; }
  function xuBox(list, note) {
    if (list && list.length) { var tot = list.reduce(function (a, e) { return a + e[1]; }, 0); return '<div class="bank-box"><div class="bb-big">🪙 +' + tot + ' xu</div>' + list.map(function (e) { return '<div class="bb-l">' + esc(e[0]) + ' <b>+' + e[1] + '</b></div>'; }).join('') + cupLine() + '<div class="bb-s">Vào 🐾 Nuôi thú để cho thú ăn, rèn đồ nhé.</div></div>'; }
    return '<div class="bank-box off">' + (note ? '<div class="bb-l">' + note + '</div>' : '') + cupLine() + '</div>';
  }

  /* ---------- ⏩ thử nhanh bài chưa mở, 📌 bài sai ở đề (anh chốt 30/12/2026) ----------
     Mấy tuần sắp thi (BANK.muaThi), bài lớp đã dạy tuần trước mà con chưa mở ở đây: làm thử 10 câu (như Kiểm tra bài, không xu), đúng từ 8 thì vào thẳng Kiểm tra bài (dòng sổ 'gx|<bài>|n');
     chưa đủ thì học bài giảng rồi làm từng mức, không thử lại ('gx|<bài>|x').
     Đề từ 20 câu ghi tối đa 3 bài sai nhiều nhất vào dòng sổ 'ml|yeu|<môn>|<ngày>|<bài,bài>' (không xu); trong 14 ngày các bài ấy vào Bài hôm nay tới khi có một lượt từ 10 câu đúng từ 80%.
     Bài đã thuộc thì ôn bằng lượt 'd' (như đề chặng) nên vẫn tính xong bài hôm nay như mọi bài. */
  var YEU_D = 14, YEU_N = 3;
  function mua() { var p = BANK.muaThi ? BANK.muaThi() : -1; return typeof PERIODS !== 'undefined' && PERIODS[p] ? p : -1; }
  function daDay(s) {   /* bài trong phạm vi thi mà lớp đã dạy từ tuần trước trở về */
    var p = mua(); if (p < 0) return []; var A = PERIODS.flatMap(function (q, i) { return perItems(s, i); }).filter(isLesson), up = A.slice(0, denTuan(s, A)), W = weekIds(s); return kyIds(s, p).filter(function (id) { return up.indexOf(id) >= 0 && W.indexOf(id) < 0; });
  }
  function nhanhOk(id) { return on() && isLesson(id) && !seenG(id) && !has(gKey(id) + '|x') && daDay(REG[id].subj).indexOf(id) >= 0; }
  function moTruoc() {   /* các bài đã mở trước hôm nay */
    var t0 = dayStart(), m = {}, D = {}; try { D = viewDoc(); } catch (e) { }
    Object.keys((D.base && D.base.topics) || {}).forEach(function (id) { m[id] = 1; }); (D.rounds || []).forEach(function (r) { if (r[0] < t0) m[r[2]] = 1; });
    ext().forEach(function (e) { var x = /^gx\|((?:tÔ?|w)\d+)(\|n)?$/.exec(e.key || ''); if (x && !e.void && e.t < t0) m[x[1]] = 1; });
    return m;
  }
  function trongL(s) {   /* bài chưa mở (tính lúc đầu ngày để cả ngày không đổi) */
    var L = daDay(s); if (!L.length) return L; var m = moTruoc();
    return L.filter(function (id) { return !m[id] && hasLect(id); });
  }
  function yeuL(s, nay) {   /* bài sai ở đề còn phải ôn, đề mới nhất trước; nay: tính cả các lượt hôm nay */
    var t0 = dayStart(), t9 = nay ? Infinity : t0, src = s === 'toan' ? 'toan' : 'tv', L = [], rs = rounds();
    ext().filter(function (e) { return !e.void && String(e.key || '').indexOf('ml|yeu|' + src + '|') === 0 && e.t > t0 - YEU_D * 864e5 && (nay || e.t < t0 || kyLam(s) === 1); }).sort(function (a, b) { return b.t - a.t; }).forEach(function (e) {
      e.key.split('|')[4].split(',').forEach(function (id) { if (REG[id] && L.indexOf(id) < 0 && !rs.some(function (r) { return r[2] === id && r[0] > e.t && r[0] < t9 && r[4] >= 10 && r[3] >= ML().pass * r[4] - 1e-9; })) L.push(id); }); });
    return L;
  }
  function yeuGhi(T) {   /* chấm xong đề: bài sai nhiều câu nhất trước, bằng nhau thì bài chưa thuộc, bài các lượt gần đây điểm thấp trước */
    var m = {}, A = PERIODS.flatMap(function (q, i) { return perItems(T.subj, i); }).filter(isLesson), up = A.slice(0, denTuan(T.subj, A)); if (round.qs.length < 20) return [];
    round.qs.forEach(function (q, i) { if (up.indexOf(q.tid) < 0) return; var x = m[q.tid] || (m[q.tid] = [0, 0]); x[1]++; if (!round.results[i].ok) x[0]++; });
    var rs = rounds(), gan = function (id) { var R = rs.filter(function (r) { return r[2] === id && r[4] >= 5; }).slice(-3); return R.length ? R.reduce(function (a, r) { return a + r[3] / r[4]; }, 0) / R.length : 0; };
    var L = Object.keys(m).filter(function (id) { return m[id][0]; }).sort(function (a, b) { return m[b][0] - m[a][0] || m[b][0] / m[b][1] - m[a][0] / m[a][1] || thuoc(a) - thuoc(b) || gan(a) - gan(b); }).slice(0, YEU_N), src = T.subj === 'toan' ? 'toan' : 'tv';
    if (L.length) try { BANK.add(KID2, { v: 0, r: '📌 Bài cần ôn sau đề ' + T.label + ': ' + L.map(function (id) { return ngan(id) + ' (sai ' + m[id][0] + '/' + m[id][1] + ' câu)'; }).join(', '), src: src, k: 'mlx0', key: 'ml|yeu|' + src + '|' + BANK.ymd() + '|' + L.join(',') }); } catch (e) { }
    return L;
  }
  function startNhanh(id) {
    var qs = build(id, 'k'); if (!qs.length) return;
    round = { id: id, topic: Object.assign({}, REG[id], { title: REG[id].title + ' · Thử nhanh 10 câu' }), qs: qs, i: 0, results: [], state: freshState(qs[0]), nhanh: 1 };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function nhanhXong() {
    var r = round, n = r.qs.length, c = r.results.filter(function (x) { return x && x.ok; }).length, ok = c >= ML().pass * n - 1e-9;
    try { BANK.add(KID2, { v: 0, r: '⏩ Thử nhanh ' + lbl(REG[r.id]) + ': đúng ' + c + '/' + n + (ok ? ', vào thẳng Kiểm tra bài' : ', học bài giảng trước'), src: 'gx', k: 'gx', key: gKey(r.id) + (ok ? '|n' : '|x') }); } catch (e) { }
    r.summary = { c: c, n: n, s: 0, ok: ok }; go({ name: 'result' }); if (ok) confetti();
  }
  function startOn(id) {
    var qs = build(id, 'k'); if (!qs.length) return;
    round = { id: id, topic: Object.assign({}, REG[id], { title: REG[id].title + ' · Ôn lại 10 câu' }), qs: qs, i: 0, results: [], state: freshState(qs[0]), lv: 'd', on: 1 };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function rvHTML(wrong) { return wrong.length ? '<div class="review"><h2 style="font-size:26px;font-weight:800">Xem lại câu chưa đúng</h2>' + wrong.map(function (x) { return '<div class="rv"><div class="rq">' + x.prompt + '</div><div class="ra">Con trả lời: ' + esc(x.yours || '—') + ' · Đáp án: <b>' + esc(x.right) + '</b></div><div class="rx">' + (x.explain || '') + '</div></div>'; }).join('') + '</div>' : ''; }
  function renderNhanhXong() {   /* kết quả lượt thử nhanh và lượt ôn bài sai ở đề */
    TAT = null; var r = round, c = r.summary.c, n = r.summary.n, id = r.id, ok = c >= ML().pass * n - 1e-9, g = '<button class="btn' + (ok || r.on ? '' : ' primary') + '" data-act="mucgiang" data-t="' + id + '">📖 ' + (r.on ? 'Xem lại' : 'Vào') + ' bài giảng</button>'; $app.className = 'app s-' + r.topic.subj;
    $app.innerHTML = '<section class="result"><p class="qtopic">' + subjName(r.topic.subj) + ' · ' + esc(lbl(REG[id])) + '</p><h1>' + (r.on ? (ok ? '📌 Con đã sửa được bài này!' : 'Con ôn thêm một lượt nhé!') : ok ? '⏩ Con nắm bài rồi!' : 'Mình học bài này nhé!') + '</h1>' +
      '<div class="res-top"><div style="width:140px;height:140px">' + mascot(ok ? 'happy' : 'think') + '</div><div class="score" aria-label="Đúng ' + c + ' trên ' + n + ' câu">' + c + '<small>/ ' + n + ' câu</small></div></div>' +
      '<div class="bank-box off"><div class="bb-l">' + (r.on ? (ok ? (sugGet('toan')[2] === id ? 'Nền chắc rồi, hôm sau con quay lại bài đang học sẽ dễ hơn.' : 'Bài này ở đề thi thử con còn sai, nay con làm được rồi. Lần thi tới con sẽ chắc hơn.') : 'Con xem lại các câu sai và bài giảng rồi làm lại. Đúng từ 8 câu là xong.') : ok ? 'Con làm tiếp <b>Kiểm tra bài</b> 10 câu nữa là thuộc bài.' : 'Con xem bài giảng rồi làm từng mức. Các câu vừa rồi con sẽ làm được thôi.') + '</div>' + (r.on ? cupLine() : '') + '</div>' +
      '<div class="actions">' + (r.on ? (ok ? tiepNut(monNay()) : '<button class="btn primary" data-act="mucon" data-t="' + id + '">Làm lại 10 câu</button>' + g) : ok ? '<button class="btn primary" data-act="mucgo" data-t="' + id + '" data-l="k">Vào Kiểm tra bài ▶</button>' : g) + (r.on && ok ? veNut(tiepNut(monNay())) : '<button class="btn" data-act="home">Trang chủ</button>') + '</div>' + rvHTML(r.results.filter(function (x) { return x && !x.ok; })) + '</section>';
  }

  /* ---------- giao diện ---------- */
  var CSS = '.match.md{gap:10px 14px;margin-top:8px}.match.md .mbtn{height:100%}.match.md .tagc.md{display:grid;place-items:center;font:800 17px/1 Nunito,sans-serif;color:#1F2937}.md-n{margin:12px 0 0!important}.md-x{color:#C92A2A;font-size:1.1em}' +
    '.mh-nh{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin:0 0 14px;padding:14px 16px;border-radius:18px;background:#FFF9DB;border:2px solid #FFD43B}.mh-nh p{margin:0;flex:1 1 260px;font-size:18px;line-height:1.45}.mh-nh .btn{min-height:54px;flex:0 1 auto}.yeu-n{margin:0 0 10px;font-size:18px;line-height:1.45}.yeu-k{margin-top:12px}.yeu-k summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700}.mh-sum{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.mh-sum .pill{background:#fff;border-radius:999px;padding:8px 14px;font-weight:800;font-size:18px;box-shadow:0 1px 0 rgba(0,0,0,.06)}' +
    '.mh-sum .pill.ok{background:#D3F9D8;color:#1B5E20}.mh-lad{display:grid;gap:12px;margin:0 0 16px}' +
    '.mh-r{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:#fff;border:3px solid #E9ECEF;border-radius:20px;padding:14px 16px;min-height:76px;font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}' +
    '.mh-r .ic{flex:0 0 52px;height:52px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:24px;background:#F1F3F5}' +
    '.mh-r .tx{flex:1;min-width:0}.mh-r .tx b{display:block;font-size:20px}.mh-r .tx small{display:block;font-size:15px;opacity:.75;margin-top:2px}' +
    '.mh-r .xu{flex:0 0 auto;font-weight:900;font-size:17px;text-align:right;max-width:44%}' +
    '.mh-r.open{border-color:#FFC078;box-shadow:0 4px 0 #FFD8A8}.mh-r.open .ic{background:#FFE8CC}.mh-r.done{border-color:#B2F2BB}.mh-r.done .ic{background:#D3F9D8;color:#2B8A3E}' +
    '.mh-r.lock{cursor:default;background:#F8F9FA;color:#868E96}.mh-r.k.open{border-color:#74C0FC;box-shadow:0 4px 0 #A5D8FF}.mh-r.k.open .ic{background:#D0EBFF}' +
    '.mh-note{font-size:15px;opacity:.75;line-height:1.5;margin:6px 2px 0}.mh-soon{font-size:15px;opacity:.7;margin:-4px 4px 6px}' +
    '.mh-tat{margin:0 0 12px;padding:10px 14px;border-radius:16px;background:#E7F5FF;border:2px solid #74C0FC;font-size:17px;line-height:1.45}' +
    '.tc-kd,.tc-va{font-weight:700;margin:0 0 10px;line-height:1.4;overflow-wrap:anywhere}.tc .tc-go.phu{margin-top:10px;min-height:48px;font-size:17px;background:rgba(255,255,255,.9);box-shadow:none;border-width:2px}' +
    '.ky-gt{background:#fff;border-radius:22px;padding:18px;max-width:640px;margin:0 auto;display:grid;gap:12px}.ky-h{display:flex;align-items:center;gap:14px}.ky-h svg{width:84px;height:84px;flex:0 0 84px}.ky-h p{margin:0;font-size:18px;line-height:1.45}.ky-h b{display:block;font-size:21px}' +
    '.ky-gt ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:18px;line-height:1.45}.ky-gt li{background:#F8F9FA;border-radius:14px;padding:10px 12px}.ky-gt .btn{min-height:54px}.ky-gt .ky-go{font-size:21px;min-height:62px}' +
    '.mchip{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#FFF3BF;font-size:13px;font-weight:800;vertical-align:middle}.mchip.ok{background:#D3F9D8;color:#2B8A3E}' +
    '.de-panel{background:#fff;border-radius:20px;padding:14px 16px;margin:0 0 18px;border:3px dashed #FFC078}.de-panel h2{font-size:21px;margin:0 0 4px}.de-panel p{margin:2px 0 8px;font-size:15px;opacity:.8;line-height:1.45}' +
    '.de-panel .de-list{display:flex;flex-wrap:wrap;gap:10px}.de-panel .btn{min-height:48px;white-space:normal;text-align:left;flex-wrap:wrap;gap:0 6px;justify-content:flex-start}' +
    '.sb-d{display:inline-block;margin-left:5px;padding:0 9px;border-radius:9px;background:#DCFCE7;color:#166534;line-height:1.7;font-weight:800}' +   /* 31/12/2026: ô điền sai hiện số đúng ngay bên cạnh */
    '.st-lines{display:grid;gap:10px;margin:8px 0 12px;font-size:21px;line-height:1.9}.st-line{background:#F8F9FA;border-radius:14px;padding:6px 12px}' +
    '.sbox{display:inline-block;min-width:64px;min-height:44px;margin:0 4px;padding:0 8px;border:3px solid #ADB5BD;border-radius:12px;background:#fff;font:inherit;font-weight:900;font-size:22px;vertical-align:middle;cursor:pointer;touch-action:manipulation;color:inherit}' +
    '.sbox.dau{border-radius:50%;min-width:48px;width:48px;height:48px;padding:0}.st-keys .kdau{background:#FFF3BF;font-size:28px}' +
    '.sbox.cur{border-color:#FD7E14;box-shadow:0 0 0 3px #FFE8CC}.sbox.ok{border-color:#40C057;background:#EBFBEE}.sbox.no{border-color:#FA5252;background:#FFF5F5}' +
    '.st-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:420px;margin:0 auto}.st-keys .btn{min-width:0;padding-left:0;padding-right:0;min-height:56px;font-size:24px;font-weight:900}' +
    '@media (max-width:520px){.mh-r{gap:4px 10px;padding:12px;flex-wrap:wrap}.mh-r .xu{flex-basis:100%;max-width:none;text-align:left;padding-left:54px}.mh-r .xu small{display:inline!important;margin-left:6px}.mh-r .ic{flex-basis:44px;height:44px;font-size:20px}.mh-r .tx b{font-size:18px}.mh-r .xu{font-size:15px}.st-lines{font-size:19px}.sbox{min-width:54px}.sbox.dau{min-width:44px;width:44px;height:44px}.fb{display:block}.fb .mascot{float:left;width:54px;height:54px;margin:0 10px 4px 0}.fb .exp{clear:both}}';
  function css() { if (document.getElementById('muc-css')) return; var s = document.createElement('style'); s.id = 'muc-css'; s.textContent = CSS; document.head.appendChild(s); }
  function xuTxt(id, lv) {
    var M = ML(); if (passed(id, lv)) return lv === 1 && legacy1(id) && !has(key(id, 1)) ? '✓ Đã qua từ trước' : '✓ Đã qua';
    if (!unlocked(id, lv)) return lv === 1 ? '🔒 Xem bài giảng trước' : '🔒 Qua mức trên để mở';
    return lv === 'k' ? '+' + M.kt + ' 🪙 · ✓ thuộc' : '+' + M.lv[lv - 1] + ' 🪙 <small style="display:block;font-size:13px;opacity:.75">10/10 thêm +' + M.full + '</small>';
  }
  function renderHub() {
    TAT = null; css(); var id = view.t, t = REG[id], L = levels(id), lect = lectureFor(id), M = ML(), th = thuoc(id), tt = th ? 0 : tat(id), xem = passed(id, 1) || tt === 1, nh = nhanhOk(id), y = yeuL(t.subj, 1).indexOf(id) >= 0, nn = !y && on() && sugGet('toan')[2] === id;
    $app.className = 'app s-' + t.subj;
    var title = (t.b ? 'Bài ' + t.b + '. ' : t.tuan ? 'Tuần ' + t.tuan + '. ' : '') + (t.title.replace(/^Tuần \d+ · /, '') || '');
    var rungs = L.map(function (lv) {
      var p = passed(id, lv), u = unlocked(id, lv), cls = 'mh-r' + (lv === 'k' ? ' k' : '') + (p ? ' done' : u ? ' open' : ' lock');
      return '<button class="' + cls + '" data-act="mucgo" data-t="' + id + '" data-l="' + lv + '"' + (u ? '' : ' disabled aria-disabled="true"') + '><span class="ic">' + (p ? '✓' : LV_IC[lv]) + '</span><span class="tx"><b>' + LV_NAME[lv] + '</b><small>' + LV_SUB[lv] + (p ? ' · làm lại để luyện thêm' : '') + '</small></span><span class="xu">' + xuTxt(id, lv) + '</span></button>';
    }).join('');
    var soon = L.length < 4 ? '<p class="mh-soon">Mức ' + [2, 3].filter(function (x) { return L.indexOf(x) < 0; }).join(', ') + ' của bài này đang soạn, con làm Mức 1 rồi Kiểm tra bài nhé.</p>' : '';
    $app.innerHTML = '<div class="pagehead"><button class="icon-btn" data-act="back-learn" aria-label="Quay lại">' + UI.back + '</button><h1 style="font-size:26px">' + esc(title) + '</h1></div>' +
      '<div class="mh-sum"><span class="pill">🪙 Bài này: ' + got(id) + ' / ' + lessonMax(id) + ' xu</span><span class="pill' + (th ? ' ok' : '') + '">' + (nhoLau(id) ? '🧠 Con nhớ lâu bài này' : th ? '✓ Con đã thuộc bài' : '📌 Chưa thuộc bài') + '</span></div>' +
      (nh ? '<section class="mh-nh"><p><b>⏩ Bài này ở lớp con đã học.</b> Con làm thử 10 câu: đúng từ ' + Math.round(M.pass * 10) + ' câu thì vào thẳng Kiểm tra bài. Chưa đủ thì mình học bài giảng, không sao cả!</p><button class="btn primary" data-act="mucnh" data-t="' + id + '">▶ Thử nhanh 10 câu</button></section>' : '') +
      (y || nn ? '<section class="mh-nh"><p><b>' + (nn ? '🧱 Bài này là nền của bài con đang học.' : '📌 Ở đề thi thử con còn sai bài này.') + '</b> ' + (th ? 'Con xem lại bài giảng rồi làm 10 câu ôn, đúng từ ' + Math.round(M.pass * 10) + ' câu là xong.' : nh ? '' : 'Con xem lại bài giảng rồi làm tiếp mức đang mở nhé.') + '</p>' + (th ? '<button class="btn primary" data-act="mucon" data-t="' + id + '">▶ Ôn lại 10 câu</button>' : '') + '</section>' : '') +
      (th && !y && !nn && on() && !xongNay(t.subj === 'toan' ? 'toan' : 'tv') && sugGet(t.subj === 'toan' ? 'toan' : 'tv')[0] !== id ? '<section class="mh-nh"><p><b>✓ Bài này con thuộc rồi.</b> Bài ' + tenMon(t.subj === 'toan' ? 'toan' : 'tv') + ' hôm nay của con là <b>' + esc(lbl(REG[sugGet(t.subj === 'toan' ? 'toan' : 'tv')[0]])) + '</b>.</p>' + tiepNut(t.subj === 'toan' ? 'toan' : 'tv') + '</section>' : '') +
      (lect ? '<div class="actions" style="justify-content:flex-start;margin:0 0 14px"><button class="btn' + (xem || nh ? '' : ' primary') + '" data-act="mucgiang" data-t="' + id + '">📖 ' + (xem ? 'Xem lại bài giảng' : 'Học bài giảng trước') + '</button></div>' : '') +
      (tt ? '<p class="mh-tat">⏩ ' + (tt === 1 ? (has(gKey(id) + '|n') ? 'Con làm thử 10 câu rất tốt.' : 'Bài này con đã làm tốt từ trước.') + ' Con vào thẳng <b>Kiểm tra bài</b> được rồi!' : 'Mức 2 con đúng hết. Con thử <b>Kiểm tra bài</b> luôn được nhé!') + '</p>' : '') +
      '<div class="mh-lad">' + rungs + '</div>' + soon +
      '<p class="mh-note">Mỗi mức 10 câu, đúng từ ' + Math.round(M.pass * 10) + ' câu là qua và mở mức tiếp theo. Xu chỉ có ở lần đầu qua mỗi mức; làm lại để luyện thêm thì không có xu. Thuộc 3 bài thì mở một đề chặng 20 câu.</p>';
  }
  function dePanel(subj) {
    var M = ML(), D = deList(subj), src = subj === 'toan' ? 'toan' : 'tv', need = 3 - D.n % 3;
    var btns = D.list.filter(function (d) { return d.kind === 'c'; }).slice(-4).concat(D.list.filter(function (d) { return d.kind === 'z'; }).slice(-2)).map(function (d) {
      var sub = d.kind === 'c' ? d.ids.map(ngan).join(', ') : d.ids.length + ' bài';
      return '<button class="btn" data-act="mucde" data-t="' + d.id + '">🏁 ' + esc(d.title) + ' <small style="opacity:.7">· ' + esc(sub) + '</small></button>'; }).join('');
    return '<section class="de-panel"><h2>🏁 Đề chặng · 20 câu</h2><p>Đúng từ ' + M.de[0] + '/20: +' + M.de[1] + ' 🪙 · từ ' + M.de2[0] + '/20 thêm +' + M.de2[1] + ' 🪙. ' + deLeftTxt(src) + '.<br>Con đã thuộc ' + D.n + ' bài' + (D.n ? '' : ' (làm đạt Kiểm tra bài là thuộc)') + ' · thuộc thêm ' + need + ' bài nữa để mở đề chặng mới.</p>' + (btns ? '<div class="de-list">' + btns + '</div>' : '') + '</section>';
  }
  function chips() {
    css(); document.querySelectorAll('#app .lesson[data-act="learn"][data-t], #app .tile[data-act="learn"][data-t]').forEach(function (b) {
      var id = b.dataset.t; if (!isLesson(id) || b.querySelector('.mchip')) return; var L = levels(id), n = L.filter(function (lv) { return passed(id, lv); }).length, th = thuoc(id);
      var c = '<span class="mchip' + (th ? ' ok' : '') + '">' + (nhoLau(id) ? '🧠 Nhớ lâu' : th ? '✓ Thuộc' : '🪜 ' + n + '/' + L.length) + '</span>', host = b.querySelector('.lt') || b.querySelector('.tile-title') || b;
      host.insertAdjacentHTML('beforeend', c);
    });
  }


  /* 📌 Bài hôm nay (anh chốt 21/12/2026): bài tuần này trên lớp chưa thuộc → bài cũ chưa thuộc (gần nhất trước) → đề chặng còn lượt → bài tuần sau → ôn bài thuộc lâu nhất.
     Tính theo tình trạng lúc đầu ngày (bài thuộc hôm nay vẫn coi là chưa thuộc) nên cả ngày không đổi và mọi máy giống nhau. */
  function dayStart() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function thBefore(subj) {
    var t0 = dayStart(), m = {}, any = {};
    ext().forEach(function (e) { var x = /^ml\|((tÔ?|w)\d+)\|k$/.exec(e.key || ''); if (!x || e.void) return; any[x[1]] = 1; if (e.t < t0) m[x[1]] = 1; });
    lessonsOf(subj).forEach(function (id) { if (!any[id] && REG[id] && thuoc(id)) m[id] = 1; });
    return m;
  }
  /* 31/12/2026: máy lâu chưa mở có tiến độ cũ; bản trên mạng tải về thì phải tính lại, không thì cả ngày gợi ý bài con đã thuộc ở máy khác (làm xong cũng không tính là xong bài hôm nay).
     Chỉ đếm các lượt trước hôm nay nên trong ngày gợi ý vẫn giữ nguyên. */
  var SUG = {}, GOC = {};
  function gocNgay() {
    var D = null, E = ext(), t0 = dayStart(); try { D = S.D; } catch (e) { } if (GOC.k && GOC.D === D && GOC.n === E.length && GOC.t0 === t0) return GOC.k;
    var a = rounds().filter(function (r) { return r[0] < t0; }).length, b = E.filter(function (e) { return e.t < t0 && !e.void; }).length;
    GOC = { D: D, n: E.length, t0: t0, k: a + '.' + b }; return GOC.k;
  }
  function denTuan(s, all) {   /* số bài đã học tới hết tuần này; tuần chỉ ôn tập (18, 27, 35) thì tính tới bài gần nhất trước đó (22/12/2026: trước đây lấy cả năm nên gợi ý bài tuần 34) */
    var W = weekIds(s).filter(isLesson), wk = schoolWeek(); if (W.length) return Math.max.apply(null, W.map(function (id) { return all.indexOf(id); })) + 1;
    var T = {}; UNITS.forEach(function (u) { (u.weeks || []).forEach(function (w) { T[w.id] = w.tuan; }); });   /* 30/12/2026: số tuần nằm ở UNITS, REG không có nên trước đây tuần ôn vẫn lấy cả năm */
    return wk ? all.filter(function (id) { return (T[id] || 0) <= wk; }).length : all.length;
  }
  function sugCalc(s) {
    var th = thBefore(s), all = PERIODS.flatMap(function (p, i) { return perItems(s, i); }).filter(function (id) { return REG[id] && isLesson(id); }), W = weekIds(s).filter(isLesson);
    var last = denTuan(s, all) - 1, up = all.slice(0, last + 1), no = function (id) { return !th[id]; }, r;
    /* 30/12/2026: mấy tuần sắp thi, bài chưa mở đi trước (còn nhiều quá thì cách ngày), rồi bài sai ở đề xen kẽ với bài tuần này */
    var T0 = trongL(s), Y = yeuL(s), le = new Date().getDate() % 2, mt = mua() >= 0;
    if (T0.length > 6) T0.reverse();   /* còn nhiều thì bài mới học gần đây trước */
    if (T0.length && (T0.length <= 6 || le)) return [T0[0], 'Bài con chưa mở, sắp thi rồi'];
    if (Y.length && mt && le) return [Y[0], 'Đề thi thử con còn sai bài này'];
    if ((r = W.find(no))) return [r, 'Bài tuần này trên lớp'];
    if (T0.length) return [T0[0], 'Bài con chưa mở, sắp thi rồi'];
    if (Y.length) return [Y[0], 'Đề thi thử con còn sai bài này'];
    if ((r = up.slice().reverse().find(no))) return [r, 'Bài cũ chưa thuộc'];
    var nb = Object.keys(th).filter(function (id) { return REG[id] && REG[id].subj === s; }).length, k = Math.floor(nb / 3), src = s === 'toan' ? 'toan' : 'tv', t0 = dayStart(), m = monday(new Date()).getTime(), used = 0;
    ext().forEach(function (e) { var kk = String(e.key || ''); if (kk.indexOf('ml|de|' + src + '|') === 0 && !/\|p$/.test(kk) && !e.void && e.t >= m && e.t < t0) used++; });
    var dk = (s === 'toan' ? 't' : 'w') + 'dc' + k; if (k > 0 && used < ML().deWeek && REG[dk]) return [dk, 'Đề chặng 20 câu'];
    if ((r = all.slice(last + 1).find(no))) return [r, 'Bài tuần sau, học trước'];
    var T = thuocList(s); if (T.length) return [T[0], 'Ôn bài đã thuộc từ lâu'];
    return [W[0] || all[0], 'Bài tuần này trên lớp'];
  }
  function sugGet(s) {
    var p = kyP(s), kd = (s === 'toan' ? 't' : 'w') + 'ky'; if (p >= 0 && PERIODS[p] && kyLam(s) !== 1) { REG[kd].title = 'Đề thi thử ' + PERIODS[p].short.toLowerCase() + ' · 30 câu'; return [kd, 'Sắp thi, con làm thử cho quen']; }
    var k = s + '|' + BANK.ymd() + '|' + kyLam(s) + '|' + gocNgay(); if (!SUG[k]) { SUG[k] = sugCalc(s); var nn = s === 'toan' && isLesson(SUG[k][0]) ? luiNen(SUG[k][0]) : null; if (nn) SUG[k] = [nn, 'Bài nền, con ôn cho chắc rồi quay lại ' + ngan(SUG[k][0]), nn]; } return SUG[k]; }
  function sugDone(s) {   /* xong bài hôm nay: lượt từ 10 câu, đúng từ 80%, ở bài chưa thuộc (lúc đầu ngày) hoặc đề */
    if (kyLam(s) === 2) return true;
    var td = BANK.ymd(), th = thBefore(s), rs = []; try { rs = viewDoc().rounds || []; } catch (e) { }
    return rs.some(function (r) { var t = REG[r[2]]; return r.length > 6 && r[6] !== 'v' && t && t.subj === s && BANK.ymd(new Date(r[0])) === td && r[4] >= 10 && r[3] >= r[4] * ML().pass && (r[6] === 'd' || !th[r[2]]); });
  }
  /* ---------- 🔧 BÀI CHÍNH + PHẦN VÁ (anh chọn 30/12/2026) ----------
     Mỗi môn vẫn một nút Bài hôm nay. Xong bài chính (hoặc làm hai lượt chưa đạt) thì nút thành "Phần vá · 10 câu", không xu, không tính xong bài hôm nay:
     Toán: bài cũ con làm yếu nhất (3 lượt gần nhất dưới 80%, bài sai ở đề, bài Khởi động sai), ưu tiên bài là nền của nhiều bài sau và nền của bài chính.
     Tiếng Việt, Ngữ văn: kỹ năng yếu nhất (đọc hiểu, chính tả, từ và câu, viết đoạn). Điểm từng kỹ năng ghi ở phần tử thứ 8 của lượt học (knTom: "d3/5,c4/5") và phần tử thứ 9 của bài kiểm tra; chưa đủ số liệu thì làm đọc hiểu trước.
     Không có chỗ yếu, hoặc ngày làm đề 30 câu (đã dài), thì không có phần vá. Bài chính Toán làm hai lượt liền chưa đạt thì hôm sau Bài hôm nay lùi về một bài nền (NEN) chưa vững, làm xong một lượt thì quay lại.
     Lượt vá: r[6] = 'v' (thidua.js subTV và sugDone không tính). Mọi thứ tính theo tình trạng đầu ngày. */
  var NEN = {
    lop1: 't2:1 t3:1,2 t4:2,3 t5:2,4 t6:4,5 t8:7 t9:7 t10:5 t11:5,10 t12:10,11 t13:12 t14:7 t16:14,15 t17:4 t18:12 t19:7,14 t20:4,12 t21:2 t22:4,21 t23:21,22 t24:22,23 t26:21,25 t27:26 t28:26 t29:10,21 t30:29 t31:11,21 t32:31 t33:30,32 t34:2 t36:34,35 t37:34,35 t38:12 t39:30,32 t40:7,26 t41:30,32',
    lop2: 't2:1 t4:3 t5:1,3 t6:4,5 t8:7 t9:8 t10:8,9 t11:8 t12:11 t13:4,12 t14:12,13 t15:5 t16:15 t17:15,16 t18:15,16 t19:5,8 t20:19 t21:9,20 t22:5,12 t23:22 t24:13,23 t26:25 t27:25,26 t28:26 t31:29,30 t32:29,30 t33:20,23 t34:26 t35:17,29 t36:13,20,23 t37:5 t38:37 t39:37 t40:37 t41:37 t42:41 t43:39,41 t44:40,41 t45:43,44 t47:46 t48:1 t49:48 t50:49 t51:48 t52:51 t53:50,51 t54:51,53 t55:48 t56:49 t57:55 t58:55,56 t59:5,52 t60:20,59 t61:5,52 t62:23,61 t63:60,62 t65:64 t67:64,65 t68:51,53 t69:20,23 t70:60,62 t71:43,44 t72:26,46 t73:29,55 t74:64,66 t75:70,71',
    lop3: 't2:1 t3:2 t5:4 t6:4 t8:2,5,6 t9:5,6 t10:9 t11:10 t12:11 t13:3,12 t14:12 t15:12,13 t17:16 t19:18 t20:17,18 t21:19 t22:17,19 t23:2,12 t24:23 t25:12 t26:25 t27:26 t28:3,24,27 t29:23,26 t30:7 t31:7 t32:7 t34:30,31,32 t35:30,31 t36:23 t37:25,26 t38:23,26 t39:26,27 t40:36,37,38 t41:36,37 t42:38 t43:19,30 t44:28,37,38 t45:1 t46:45 t48:45 t49:45,48 t50:19 t52:23,50,51 t53:50,52 t54:2,45 t55:54 t56:36 t57:37 t58:56,57 t59:45 t60:46,59 t61:48,59 t62:60,61 t63:54,59 t64:55,63 t65:63,64 t67:66 t68:63 t69:66,68 t70:56 t71:57 t72:70,71 t75:73 t76:60,61 t77:63,64 t78:70,71 t79:50,52 t80:73,74 t81:77,78',
    lop5: 't2:1 t4:3 t5:3 t6:3,5 t7:4 t9:6,7 t10:4,7 t11:10 t12:10 t13:11 t14:11,12 t15:8 t16:12,15 t17:16 t18:16 t19:2,10 t20:19 t21:2,10 t22:21 t23:21,22 t24:20,22 t25:8,21 t26:25 t27:21 t28:25,27 t29:25,26,27 t30:11,12 t31:20,21,22 t32:25,26 t33:25,26,27 t34:12,16 t35:31,33 t36:3,22 t37:36 t38:36 t39:38 t40:22,36 t41:21,40 t43:40,42 t44:38,40,41 t46:45 t47:46 t48:47 t50:8,49 t51:50 t52:45,47 t53:52 t54:52,53 t55:50,52 t56:12 t57:56 t58:57 t59:22,56 t60:59 t61:60 t62:59,60 t64:40,63 t65:36 t66:63 t67:64,65 t68:3,11 t69:6,22 t70:40,41 t71:33,52 t72:16,47 t73:60 t74:64 t75:22,41,60',
    lop7: 't2:1 t3:2 t4:2,3 t5:1 t6:3,5 t7:6 t9:8 t10:9 t11:10 t12:10 t13:12 t14:13 t15:14 t16:14,15 t18:17 t19:17 tÔ1:4,6,7 tÔ2:10,14,16 tÔ3:4,16 t20:2 t21:20 t22:20,21 t23:22 t24:4 t25:3,24 t26:25 t27:3,26 t28:27 t30:29 t31:12,14 t32:15,31 t33:31 t34:16 t35:16,34 t37:36 tÔ4:21,27 tÔ5:30,33 tÔ6:21,27,33' }, NENM = null, VA = {}, VA_OK = 0.8, KN_OK = 0.85;
  function nen(id) { if (!NENM) { NENM = {}; (NEN[APP] || '').split(' ').forEach(function (x) { var a = x.split(':'); if (a[1]) NENM[a[0]] = a[1].split(',').map(function (n) { return 't' + n; }); }); } return (NENM[id] || []).filter(function (n) { return isLesson(n); }); }
  function luotCu(id) { var t0 = dayStart(); return rounds().filter(function (r) { return r[2] === id && r[0] < t0 && r[4] >= 5; }).sort(function (a, b) { return b[0] - a[0]; }); }   /* mới nhất trước */
  function vung(id) {   /* 0–1: ba lượt gần nhất, lượt mới nặng hơn; chưa học thì -1 */
    var L = luotCu(id).slice(0, 3), a = 0, w = 0; L.forEach(function (r, i) { a += (3 - i) * r[3] / r[4]; w += 3 - i; }); if (w) return a / w;
    var B = {}; try { B = viewDoc().base.topics[id] || {}; } catch (e) { } return B.bp != null && B.bp >= 0 ? B.bp : B.best ? (B.best >= 3 ? 0.95 : B.best >= 2 ? 0.8 : 0.6) : -1;
  }
  function ket(id) {   /* hai lượt mới nhất (trước hôm nay) đều chưa đạt: trả giờ lượt cuối */
    var L = luotCu(id).filter(function (r) { return r[4] >= 10 && r[6] !== 'v'; }); return !thuoc(id) && L.length > 1 && [0, 1].every(function (i) { return L[i][3] < ML().pass * L[i][4] - 1e-9; }) ? L[0][0] : 0;
  }
  function luiNen(id) {
    var t = ket(id); if (!t) return null;
    return nen(id).map(function (n) { return [n, vung(n), (luotCu(n)[0] || [0])[0]]; }).filter(function (x) { return x[1] < 0.9 && x[2] < t; }).sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return x[0]; })[0] || null;
  }
  function onCan(id) { return yeuL(REG[id].subj, 1).indexOf(id) >= 0 || (sugGet('toan')[2] || '') === id; }   /* bài đã thuộc nhưng cần ôn lại 10 câu */
  /* ---- kỹ năng Tiếng Việt, Ngữ văn ---- */
  function knTen(k) { return { d: 'Đọc hiểu', c: APP === 'lop1' ? 'Vần và chính tả' : 'Chính tả', t: lop7() ? 'Kiến thức Ngữ văn' : 'Từ và câu', v: 'Viết đoạn văn' }[k]; }
  function knDs() { return APP === 'lop5' || lop7() ? ['d', 't', 'v'] : ['d', 'c', 't']; }
  function knCua(q) {
    if (!q) return ''; if (q.passage) return 'd'; var p = String(q.prompt || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    if (APP === 'lop5' || lop7()) return /đoạn văn|trong đoạn|của đoạn|mở đầu|kết thúc|viết tiếp|bài văn|dàn ý|lí lẽ|dẫn chứng|bằng chứng|tường trình|tóm tắt|liên kết|lạc giọng|mạch lạc/i.test(p) ? 'v' : 't';
    return /chính tả|viết (đúng|sai|hoa)|chữ hoa|điền (chữ|c |g |ng |s |ch |l )|nghe (cô|câu)|nghe đọc|được viết trước|có vần|ghép thành tiếng|phép ghép|tiếng còn thiếu|bảng chữ cái|tên của nó|chữ cái nào|nhìn tranh, chạm|đổi như lời nhắc|mỗi tiếng/i.test(p) ? 'c' : 't';
  }
  function knTom() {   /* "d3/5,c4/5" của lượt vừa xong */
    var r = round, m = {}; if (!r || !r.qs || (r.test ? r.test.subj : (r.topic || {}).subj) !== 'tv') return '';
    r.qs.forEach(function (q, i) { var k = knCua(q), x; if (!k || !r.results[i]) return; x = m[k] || (m[k] = [0, 0]); x[1]++; if (r.results[i].ok) x[0]++; });
    return Object.keys(m).map(function (k) { return k + m[k][0] + '/' + m[k][1]; }).join(',');
  }
  function knDiem() {   /* mỗi kỹ năng: các câu gần nhất (khoảng 30 câu) trong 45 ngày trước hôm nay */
    var t0 = dayStart(), D = {}, m = {}, A = []; try { D = viewDoc(); } catch (e) { }
    (D.rounds || []).forEach(function (r) { if (r[7]) A.push([r[0], r[7], r[6]]); }); (D.tests || []).forEach(function (r) { if (r[8]) A.push([r[0], r[8]]); });
    A.filter(function (x) { return x[0] < t0 && x[0] > t0 - 45 * 864e5; }).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (x) {
      String(x[1]).split(',').forEach(function (z) { var y = /^([dctv])(\d+)\/(\d+)$/.exec(z); if (!y) return; var o = m[y[1]] || (m[y[1]] = { c: 0, n: 0, va: 0 }); if (o.n < 30) { o.c += +y[2]; o.n += +y[3]; } if (x[2] === 'v' && !o.va) o.va = [x[0], y[2] / y[3]]; }); });
    return m;
  }
  function vaTinh(s) {
    var t0 = dayStart(), rs = rounds().filter(function (r) { return r[0] < t0 && REG[r[2]] && REG[r[2]].subj === s; });
    if (s !== 'toan') {
      if (typeof UNITS === 'undefined' || rs.length < 3) return null; var m = knDiem(), moi = function (k) { return m[k] && m[k].va && t0 - m[k].va[0] < 864e5 && m[k].va[1] >= VA_OK; };   /* hôm qua vừa vá đạt thì để cách ngày */
      var y = knDs().filter(function (k) { return m[k] && m[k].n >= 6 && m[k].c < KN_OK * m[k].n && !moi(k); }).sort(function (a, b) { return m[a].c / m[a].n - m[b].c / m[b].n; })[0] || knDs().filter(function (k) { return !m[k] || m[k].n < 6; })[0];
      return y ? { s: s, id: 'wva', k: y, ten: knTen(y) } : null;
    }
    var all = PERIODS.flatMap(function (p, i) { return perItems(s, i); }).filter(isLesson), up = all.slice(0, denTuan(s, all)), chinh = sugGet(s)[0], ck = sugCalc(s)[0], N = nen(ck), Y = yeuL(s), H = kdHist(), sau = {}, best = null;
    up.forEach(function (id) { nen(id).forEach(function (n) { sau[n] = (sau[n] || 0) + 1; }); });
    up.forEach(function (id) {
      if (id === chinh || id === ck) return; var p = vung(id), L = luotCu(id); if (p < 0) return; if (L[0] && L[0][3] >= VA_OK * L[0][4] && t0 - L[0][0] < 864e5) return;
      if (Y.indexOf(id) >= 0) p = Math.min(p, 0.6); if (H[id] && H[id][0] && H[id][0][0] < t0 && !H[id][0][1] && !(L[0] && L[0][0] > H[id][0][0])) p -= 0.12; if (p >= VA_OK - 1e-9) return;
      var d = VA_OK - p + 0.06 * Math.min(5, sau[id] || 0) + (N.indexOf(id) >= 0 ? 0.3 : 0) - (L[0] && L[0][6] === 'v' && t0 - L[0][0] < 864e5 ? 0.2 : 0); if (!best || d > best.d) best = { s: s, id: id, d: d, ten: lbl(REG[id]) };
    });
    return best;
  }
  function vaGet(s) { if (!on() || (window.PORTAL && PORTAL.parent) || kyLam(s) || /ky$/.test(sugGet(s)[0])) return null; var k = s + '|' + BANK.ymd() + '|' + gocNgay(); if (!(k in VA)) { try { VA[k] = vaTinh(s); } catch (e) { console.warn(e); return null; } } return VA[k]; }
  function vaXong(s) { var t0 = dayStart(); return rounds().some(function (r) { return r[6] === 'v' && r[0] >= t0 && REG[r[2]] && REG[r[2]].subj === s; }); }
  function vaMo(s) {   /* đến lượt phần vá chưa: xong bài chính, hoặc bài chính hôm nay làm hai lượt chưa đạt, hoặc Tiếng Việt đang kẹt ở bài chính */
    if (sugDone(s)) return true; var id = sugGet(s)[0], t0 = dayStart(); return rounds().filter(function (r) { return r[2] === id && r[0] >= t0 && r[4] >= 10; }).length > 1 || (s !== 'toan' && isLesson(id) && !!ket(id));
  }
  function vaBuild(v) {
    if (v.s === 'toan') { var G = gensOf(v.id, 1), G2 = gensOf(v.id, 2); return passed(v.id, 1) && G2.length ? mix(v.id, [[G, 5], [G2, 5]], 1) : withGens(v.id, G, 10); }
    var out = [], keys = {}, them = function (q) { if (q && out.length < 10 && !keys[q.key] && knCua(q) === v.k) { keys[q.key] = 1; out.push(q); } }, W = allWeeks().map(function (w) { return w.id; }).filter(isLesson); W = W.slice(0, denTuan('tv', W));
    if (v.k === 'd') shuffle(UNITS.filter(function (u) { return (u.weeks || []).some(function (w) { return W.indexOf(w.id) >= 0; }) && (u.read || []).length; }).flatMap(function (u) { return u.read; })).forEach(function (r) { if (out.length < 10 && STORIES[r]) STORIES[r].qs.map(function (_, i) { return i; }).slice(0, 5).forEach(function (i) { them(finalizeQ(readingQ(r, i))); }); });
    var gan = shuffle(W.slice(-10)).concat(shuffle(W.slice(0, -10)));
    for (var vong = 0; vong < 4 && out.length < 10; vong++) gan.forEach(function (id) { if (out.length >= 10) return; var n0 = out.length, lv = vong % 2 ? 1 : gensOf(id, 2).length ? 2 : 1; withGens(id, gensOf(id, lv), 8).forEach(function (q) { if (out.length < n0 + 2) them(q); }); });
    return out;
  }
  function startVa(s) {
    var v = vaGet(s); if (!v) return go({ name: 'home' }); var qs = vaBuild(v); if (!qs.length) return;
    round = { id: v.id, topic: Object.assign({}, REG[v.id], { title: '🔧 Phần vá · ' + v.ten }), qs: qs, i: 0, results: [], state: freshState(qs[0]), lv: 'v', va: s };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function renderVaXong() {
    TAT = null; css(); var r = round, c = r.summary.c, n = r.summary.n, ok = c >= VA_OK * n - 1e-9, v = vaGet(r.va) || {}; $app.className = 'app s-' + r.topic.subj;
    $app.innerHTML = '<section class="result"><p class="qtopic">' + subjName(r.topic.subj) + ' · ' + esc(r.topic.title) + '</p><h1>' + (ok ? '🔧 Con vá xong chỗ này rồi!' : 'Con đã cố gắng, mai mình vá tiếp nhé!') + '</h1>' +
      '<div class="res-top"><div style="width:140px;height:140px">' + mascot(ok ? 'happy' : 'think') + '</div><div class="score" aria-label="Đúng ' + c + ' trên ' + n + ' câu">' + c + '<small>/ ' + n + ' câu</small></div></div>' +
      '<div class="bank-box off"><div class="bb-l">' + (ok ? 'Chỗ này chắc thêm thì bài sau con học sẽ dễ hơn.' : 'Con xem lại các câu sai ở dưới. Hôm sau trang lại chọn chỗ này cho con luyện thêm.') + '</div></div>' +
      '<div class="actions">' + tiepNut(r.va) + '<button class="btn" data-act="mucva" data-s="' + r.va + '">Làm thêm 10 câu</button>' + veNut(tiepNut(r.va)) + (isLesson(r.id) && hasLect(r.id) ? '<button class="btn" data-act="mucgiang" data-t="' + r.id + '">📖 Xem lại bài giảng</button>' : '') + '</div>' + rvHTML(r.results.filter(function (x) { return x && !x.ok; })) + '</section>';
  }
  function vaNoi() {   /* trang kết quả bài chính: nút sang phần vá đứng đầu */
    var r = round, s = r && r.topic && r.topic.subj === 'toan' ? 'toan' : 'tv', v = r && !r.kd && !r.gate && !r.nhanh && !r.test ? vaGet(s) : null, a = $app.querySelector('.actions'); if (!v || !a || vaXong(s) || !vaMo(s)) return;
    var p = a.querySelector('.btn.primary'); if (p && !sugDone(s)) p = null; if (p) p.classList.remove('primary');
    a.insertAdjacentHTML('afterbegin', '<button class="btn primary" data-act="mucva" data-s="' + s + '">🔧 Sang phần vá · 10 câu</button>');
    a.insertAdjacentHTML('beforebegin', '<p class="mh-note" style="text-align:center;font-size:17px;opacity:1">🔧 Còn một phần nữa là xong buổi học: <b>' + esc(v.ten) + '</b></p>');
  }
  function vaThe(h) {   /* thẻ Bài hôm nay ở trang chủ của môn */
    return h.replace(/<section class="tc (toan|tv|van)([^"]*)">([^]*?)<\/section>/g, function (m, cls) {
      var s = cls === 'toan' ? 'toan' : 'tv', v = vaGet(s); if (!v) return m; if (vaXong(s)) return m.replace('<button class="tc-go"', '<div class="tc-va">✅ Phần vá: con làm xong rồi</div><button class="tc-go"');
      if (!vaMo(s)) return m.replace('<button class="tc-go"', '<div class="tc-va">🔧 Sau đó vá 10 câu: <b>' + esc(v.ten) + '</b></div><button class="tc-go"');
      return m.replace('XONG HÔM NAY', 'XONG BÀI CHÍNH').replace('<button class="tc-go"', '<div class="tc-va">🔧 Phần vá: <b>' + esc(v.ten) + '</b></div><button class="tc-go" data-act="mucva" data-s="' + s + '">🔧 Phần vá · 10 câu</button><button class="tc-go phu"');
    });
  }
  var gT = null;
  function lectGate() {   /* trang bài giảng: chưa xem thì phải kéo xuống hết + đủ thời gian mới làm 2 câu hỏi nhanh */
    var id = view.t; if (seenG(id)) return; css();
    var top = $app.querySelector('.g-top [data-act="start"]'); if (top) top.remove();
    var act = $app.querySelector('.actions [data-act="start"]'), wrap = $app.querySelector('.g-wrap'); if (!act || !wrap) return;
    var need = view.gfail ? 15 : Math.max(20, Math.min(60, Math.round(wrap.textContent.length / 20))), t0 = Date.now(), bottom = false;
    if (view.gfail) wrap.insertAdjacentHTML('beforebegin', '<p class="mh-soon" style="margin:0 0 12px">Con trả lời đúng ' + esc(view.gfail) + ' câu. Con đọc lại bài giảng thật kĩ rồi thử lại nhé!</p>');
    act.parentNode.insertAdjacentHTML('afterend', '<p class="mh-note" style="text-align:center">Con đọc hết bài giảng (kéo xuống tận cuối), rồi trả lời đúng 2 câu hỏi nhanh để mở Mức 1.</p>');
    act.outerHTML = '<button class="btn primary" data-act="mucgate" data-t="' + id + '" disabled>⬇️ Kéo xuống đọc hết bài giảng</button>';
    function upd() {
      var b = $app.querySelector('[data-act="mucgate"]'); if (!b || !document.body.contains(b)) { clearInterval(gT); return; }
      var r = b.getBoundingClientRect(); if (r.top < (window.innerHeight || 800) && r.bottom > 0) bottom = true;
      var left = need - Math.floor((Date.now() - t0) / 1000), con = window.GI ? GI.conBuoc(wrap) : 0, ok = bottom && left <= 0 && !con;   /* 22/12/2026: bài giảng làm từng bước (giang.js) phải mở hết các bước */
      var mo = bottom && con > 0; if (b.disabled !== !(ok || mo)) b.disabled = !(ok || mo);
      var tx = ok ? '✅ Con đọc xong, trả lời 2 câu hỏi' : mo ? '👆 Còn bước chưa mở, bấm để xem' : bottom ? '⏳ Con đọc kĩ thêm ' + left + ' giây nữa nhé' : '⬇️ Kéo xuống đọc hết bài giảng';
      if (b.textContent !== tx) b.textContent = tx;
    }
    clearInterval(gT); gT = setInterval(upd, 500); upd();
  }
  function startGate(id) {
    var qs = withGens(id, gensOf(id, 1), 2); if (!qs.length) return;
    round = { id: id, topic: Object.assign({}, REG[id], { title: REG[id].title + ' · 2 câu hỏi nhanh' }), qs: qs, i: 0, results: [], state: freshState(qs[0]), gate: true };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function gateDone() {
    var id = round.id, n = round.qs.length, c = round.results.filter(function (r) { return r && r.ok; }).length;
    if (c >= n) { try { BANK.add(KID2, { v: 0, r: 'Đã xem bài giảng: ' + lbl(REG[id] || {}), src: 'gx', k: 'gx', key: gKey(id) }); } catch (e) { } round = null; go({ name: 'learn', t: id }); return; }
    round = null; go({ name: 'learn', t: id, g: 1, gfail: c + '/' + n });
  }
  function startLv(id, lv) {
    var qs = build(id, lv); if (!qs.length) return;
    round = { id: id, topic: Object.assign({}, REG[id], { title: REG[id].title + ' · ' + LV_NAME[lv] }), qs: qs, i: 0, results: [], state: freshState(qs[0]), lv: lv, mpre: passed(id, lv) };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function startDe(id) {
    var de = deFind(id); if (!de) return; var qs = deBuild(de); if (!qs.length) return;
    REG[id].title = de.title;
    round = { id: id, topic: REG[id], qs: qs, i: 0, results: [], state: freshState(qs[0]), lv: 'd', de: de };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  /* đề của môn này đang làm dở (index.html giữ ở portal_giu_v1): nút chính là làm tiếp, kẻo bấm Bắt đầu là mất các câu đã làm */
  function kyDo(s) { return giuDo(function (d) { return d.s === s && d.r.test.ky; }); }
  function giuDo(f) { try { var o = JSON.parse(localStorage.getItem('portal_giu_v1'))[PORTAL.kid + '|' + PORTAL.app]; return Date.now() - o.t < 864e5 && f(JSON.parse(o.d)) ? o.x : null; } catch (e) { return null; } }
  /* bấm lại đúng mức (hay lượt thử nhanh) đang làm dở thì làm tiếp, không ra lượt mới; muốn làm mới thì bấm ✕ ở dải "Bài đang dở" */
  function mucDo(id, lv) { var b = document.querySelector('#pGiu .pg-go'); if (!b || !giuDo(function (d) { return d.r.id === id && (lv ? d.r.lv === lv : d.r.nhanh); })) return false; b.click(); return true; }
  function kyTiep(n) { var b = document.querySelector('#pGiu .pg-go'); if (b) b.click(); else if (kyDo(view.t === 'tky' ? 'toan' : 'tv') && n < 60) setTimeout(function () { kyTiep(n + 1); }, 40); else renderKy(); }
  /* trang giới thiệu trước khi tính giờ (nút Bài hôm nay ở trang của con bấm thẳng vào đây) */
  function renderKy() {
    css(); var id = view.t, s = id === 'tky' ? 'toan' : 'tv', p = kyP(s), d; if (p < 0) p = curPerIdx();
    $app.className = 'app s-' + s;
    $app.innerHTML = '<div class="pagehead"><button class="icon-btn" data-act="back-learn" aria-label="Quay lại">' + UI.back + '</button><h1 style="font-size:26px">📝 Đề thi thử ' + PERIODS[p].short.toLowerCase().replace(/ (\d)/, '&nbsp;$1') + '</h1></div>' +
      '<section class="ky-gt"><div class="ky-h">' + mascot('happy') + '<p><b>' + subjName(s) + ' · ' + KY_N + ' câu · ' + kyMin() + ' phút</b>' + (s === 'toan' ? 'Trộn các bài con đã học trong học kì.' : lop7() ? 'Đọc hiểu trước, rồi đến kiến thức các bài đã học.' : 'Đọc hiểu trước, rồi đến chính tả, từ và câu.') + '</p></div>' +
      '<ul><li>✏️ Con lấy sẵn bút và giấy nháp.</li><li>👉 Câu nào khó thì bỏ qua, làm câu khác trước, cuối giờ quay lại.</li><li>🔍 Làm xong, con xem lại một lượt rồi mới nộp bài.</li><li>' + (xongNay(s) ? '✅ Con xong bài hôm nay rồi. Làm thêm một đề để quen tay nhé.' : '🎯 Đúng từ ' + ML().ky[0] + ' câu là xong bài hôm nay.') + '</li></ul>' +
      ((d = kyDo(s)) ? '<button class="btn primary ky-go" data-act="muckyt">▶ Làm tiếp đề đang dở (' + d.i + '/' + d.n + ')</button><button class="btn" data-act="mucky" data-t="' + id + '">Bỏ đề đó, làm đề mới</button>' : '<button class="btn primary ky-go" data-act="mucky" data-t="' + id + '">▶ Bắt đầu tính giờ</button>') + '<button class="btn" data-act="' + (s === 'toan' ? 'toan' : 'tv') + '">Hôm nay con học bài khác</button></section>';
  }
  function startKy(id) {
    var s = id === 'tky' ? 'toan' : 'tv', p = kyP(s); if (p < 0) p = curPerIdx(); var qs = kyBuild(s, p); if (!qs.length) return;
    var T = { subj: s, label: PERIODS[p].short, states: qs.map(function (q) { return freshState(q); }), limit: kyMin() * 60, t0: Date.now(), deadline: Date.now() + kyMin() * 6e4, done: false, ky: 1 };
    round = { id: 'test', topic: { subj: s, title: 'Bài kiểm tra' }, qs: qs, i: 0, results: [], state: T.states[0], test: T };
    clearInterval(tTimer); tTimer = setInterval(tickTest, 1000); go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  /* 🔥 KHỞI ĐỘNG (anh chốt 22/12/2026 cho Phong, 23/12/2026 cho mọi bạn đã có các mức): làm 5 câu của 5 bài cũ (3 Toán, 2 Tiếng Việt hoặc Ngữ văn) rồi mới vào Toán trong ngày; đủ 5 câu +3 xu, mỗi ngày một lần.
     Chọn bài đến hạn ôn nhất: bài lần trước làm yếu ôn sau 3 ngày, khá 6 ngày, tốt 12 ngày; mỗi lần khởi động đúng thì giãn gấp đôi (tối đa 48 ngày), sai thì hôm sau gặp lại.
     Kết quả từng bài nằm ngay trong dòng sổ 'ml|kd|<ngày>' ("Bài 5 ✓, Tuần 3 ✗"), kdHist đọc lại từ đó. */
  var KD_N = 5, KD_XU = 3, KDP = null;
  /* 🧠 NHỚ LÂU (anh chốt 26/12/2026): không thêm bài nào, dùng chính 5 câu Khởi động. Bài đã thuộc mà Khởi động đúng hai lần liền (hai ngày khác nhau), lần sau cách ngày thuộc từ NHO_D ngày
     thì ghi dòng sổ 'ml|<bài>|n' (không xu, chỉ để hiện nhãn và tính huy hiệu ở monhoc.js). */
  var NHO_D = 30;
  function nhoLau(id) { return has(key(id, 'n')); }
  function nhoGhi(H) {   /* H: kết quả các lần Khởi động trước hôm nay */
    var th = {}, kq = {}, out = [], now = Date.now(); ext().forEach(function (e) { var m = /^ml\|(.+)\|k$/.exec(e.key || ''); if (m && !e.void) th[m[1]] = e.t; });
    round.qs.forEach(function (q, i) { kq[q.kdId] = kq[q.kdId] !== false && !!(round.results[i] && round.results[i].ok); });
    Object.keys(kq).forEach(function (id) { if (!kq[id] || !th[id] || now - th[id] < NHO_D * 864e5 || !H[id] || !H[id][0][1] || nhoLau(id)) return;
      try { if (BANK.add(KID2, { v: 0, r: '🧠 Nhớ lâu: ' + lbl(REG[id]), src: REG[id].subj === 'toan' ? 'toan' : lop7() ? 'van' : 'tv', k: 'mlx0', key: key(id, 'n') })) out.push(id); } catch (e) { } });
    return out;
  }
  function kdKey() { return 'ml|kd|' + BANK.ymd(); }
  function kdOn() { return on() && !(window.PORTAL && PORTAL.parent); }
  function kdHist() {
    var m = {}; ext().forEach(function (e) { if (!/^ml\|kd\|/.test(e.key || '')) return; String(e.r).replace(/(Bài|Tuần|Văn bài|Văn đọc|Văn viết) (Ô?\d+) ([✓✗])/g, function (_, a, n, x) { var id = a === 'Bài' ? 't' + n : a === 'Tuần' ? 'w' + n : lessonsOf('tv').filter(function (w) { return 'Văn ' + vanB(w).toLowerCase() === a + ' ' + n; })[0]; (m[id] = m[id] || []).push([e.t, x === '✓']); return _; }); });
    return m;   /* mới nhất trước */
  }
  function kdPick() {   /* tính một lần mỗi ngày cho cả ngày */
    var td = BANK.ymd(); if (KDP && KDP.d === td) return KDP.L;
    var H = kdHist(), La = {}, A = { toan: [], tv: [] }, L = [], t0 = new Date(td + 'T00:00:00').getTime(), nay = sugGet('toan')[0], D = {}; try { D = viewDoc(); } catch (e) { }
    var B = (D.base && D.base.topics) || {}; Object.keys(B).forEach(function (id) { var b = B[id] || {}; La[id] = [+b.last || +D.base.at || 0, b.bp == null ? ((b.best || 0) >= 3 ? 0.9 : 0.7) : b.bp]; });
    (D.rounds || []).forEach(function (r) { if (r[4] >= 5 && r[0] < t0 && (!La[r[2]] || La[r[2]][0] <= r[0])) La[r[2]] = [r[0], r[3] / r[4]]; });
    Object.keys(La).forEach(function (id) {
      if (!isLesson(id) || !REG[id] || id === nay || !seenG(id) || !gensOf(id, 1).length) return;
      var h = H[id] || [], ok = 0; while (h[ok] && h[ok][1]) ok++;
      var p = La[id][1], sai = h.length && !h[0][1], day = Math.min(48, (p < 0.8 ? 3 : p < 0.9 ? 6 : 12) * Math.pow(2, ok)), last = Math.max(La[id][0], h.length ? h[0][0] : 0);
      if (last < t0) A[REG[id].subj === 'toan' ? 'toan' : 'tv'].push([id, (sai ? 1e3 : 0) + (t0 - last) / 864e5 / day]);
    });
    var take = function (s, n) { A[s].sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); }).slice(0, n).forEach(function (x) { if (L.length < KD_N && L.indexOf(x[0]) < 0) L.push(x[0]); }); };
    take('toan', 3); take('tv', 2); take('toan', KD_N); take('tv', KD_N);
    if (L.length >= KD_N) KDP = { d: td, L: L }; return L;   /* chưa đủ (máy mới, tiến độ chưa tải về) thì lần sau tính lại */
  }
  function kdNeed() { try { return kdOn() && !has(kdKey()) && kdPick().length >= KD_N; } catch (e) { console.warn(e); return false; } }
  function kdLed(id) { return isLesson(id) && REG[id] && REG[id].subj === 'toan' || id === 'tky' || (isDe(id) && /^t/.test(id)); }   /* các chỗ phải khởi động trước: bài Toán, đề Toán */
  function renderKd() {
    css(); $app.className = 'app s-toan';
    $app.innerHTML = '<div class="pagehead"><button class="icon-btn" data-act="home" aria-label="Về trang chủ">' + UI.back + '</button><h1 style="font-size:26px">🔥 Khởi động ' + KD_N + ' câu cũ</h1></div>' +
      '<section class="ky-gt"><div class="ky-h">' + mascot('happy') + '<p><b>' + KD_N + ' câu của các bài đã học</b>Con làm lại cho nhớ lâu rồi mình vào Toán. Chỉ khoảng 2 phút thôi!</p></div>' +
      '<button class="btn primary ky-go" data-act="muckd" data-t="' + view.t + '">▶ Bắt đầu · +' + KD_XU + ' 🪙</button></section>';
  }
  function startKd(to) {
    var qs = [], ks = {}, L = kdPick();
    for (var v = 0; v < 6 && qs.length < KD_N; v++) L.forEach(function (id) { if (qs.length >= KD_N || (v < 3 && ks[id])) return; var lv = passed(id, 2) && gensOf(id, 2).length && Math.random() < 0.5 ? 2 : 1, q = withGens(id, gensOf(id, lv), 1)[0]; if (q && !ks[q.key]) { ks[q.key] = ks[id] = 1; q.kdId = id; qs.push(q); } });
    round = { id: 'kd', topic: { subj: 'toan', title: '🔥 Khởi động ' + KD_N + ' câu cũ' }, qs: qs, i: 0, results: [], state: freshState(qs[0]), kd: 1, kdTo: to };
    go({ name: 'quiz' }); if (P.settings.autoRead) setTimeout(speakCurrent, 300);
  }
  function kdXong() {
    var r = round, n = r.qs.length, ok = function (i) { return !!(r.results[i] && r.results[i].ok); }, c = r.qs.filter(function (q, i) { return ok(i); }).length, xu = [], H = kdHist(), nho = [];
    if (n >= KD_N && add(kdKey(), KD_XU, '🔥 Khởi động ' + KD_N + ' câu cũ (' + c + '/' + n + '): ' + r.qs.map(function (q, i) { return (/^t/.test(q.kdId) ? 'Bài ' + q.kdId.slice(1) : lop7() ? 'Văn ' + vanB(q.kdId).toLowerCase() : 'Tuần ' + q.kdId.slice(1)) + ' ' + (ok(i) ? '✓' : '✗'); }).join(', '), 'toan')) { xu.push(['Khởi động ' + KD_N + ' câu cũ', KD_XU]); nho = nhoGhi(H); }
    r.summary = { c: c, n: n, s: 0, xu: xu, nho: nho }; go({ name: 'result' }); if (c === n) confetti();
  }
  function renderKdXong() {
    var r = round, c = r.summary.c, n = r.summary.n, wrong = r.results.filter(function (x) { return x && !x.ok; }), to = r.kdTo; $app.className = 'app s-toan';
    $app.innerHTML = '<section class="result"><h1>' + (c === n ? '🔥 Khởi động tuyệt vời!' : '🔥 Khởi động xong!') + '</h1>' +
      '<div class="res-top"><div style="width:140px;height:140px">' + mascot('happy') + '</div><div class="score" aria-label="Đúng ' + c + ' trên ' + n + ' câu">' + c + '<small>/ ' + n + ' câu</small></div></div>' +
      '<div class="bank-box"><div class="bb-big">🪙 +' + r.summary.xu.reduce(function (a, e) { return a + e[1]; }, 0) + ' xu</div><div class="bb-l">' + (wrong.length ? 'Câu nào sai, hôm sau con gặp lại bài đó nhé.' : 'Con nhớ bài cũ rất tốt!') + '</div>' + (r.summary.nho.length ? '<div class="bb-l">🧠 Con <b>nhớ lâu</b> thêm: ' + r.summary.nho.map(function (id) { return esc(lbl(REG[id])); }).join('; ') + '</div>' : '') + '</div>' +
      '<div class="actions"><button class="btn primary" data-act="' + (isKy(to) || isDe(to) ? 'start' : 'learn') + '" data-t="' + to + '">▶ Vào ' + (isKy(to) || isDe(to) ? 'làm đề' : 'bài') + ' Toán</button><button class="btn" data-act="home">Trang chủ</button></div>' +
      rvHTML(wrong) + '</section>';
  }
  function renderMucResult() {
    TAT = null; var r = round, S = r.summary, c = S.c, n = S.n, t = r.topic, M = ML(), id = r.id; $app.className = 'app s-' + t.subj;
    var ok = r.de ? c >= M.de[0] : c >= M.pass * n - 1e-9, wrong = r.results.filter(function (x) { return x && !x.ok; });
    var head = r.de ? (ok ? 'Đạt ' + r.de.title + '!' : 'Hoàn thành ' + r.de.title) : ok ? (r.lv === 'k' ? 'Con đã thuộc bài!' : 'Qua ' + LV_NAME[r.lv].split(' · ')[0] + '!') : 'Hoàn thành lượt học!';
    var note = '';
    if (!S.xu.length) {
      if (r.de) note = ok ? (r.deCap ? deLeftTxt(srcOf(t)) + '.' : 'Giỏi lắm!') : 'Cần đúng từ ' + M.de[0] + '/20 câu để nhận +' + M.de[1] + ' 🪙. Ôn lại các câu sai rồi thử lại nhé!';
      else if (r.mpre) note = 'Mức này con đã qua rồi. Làm lại để luyện thêm, không có xu nhé.';
      else note = 'Cần đúng từ ' + Math.round(M.pass * 10) + '/10 câu để qua mức và nhận +' + xuOf(r.lv) + ' 🪙. Thử lại nhé, con làm được!';
    }
    var nx = !r.de && isLesson(id) ? nextLv(id) : null, act = '';
    var sj = monNay(), tn = ok ? tiepNut(sj) : '', cu = !r.de && r.lv !== 'k' && r.mpre && ok && !xongNay(sj);
    if (cu && thBefore(sj)[id]) note = 'Bài này con thuộc từ trước rồi nên không có xu và chưa tính là bài hôm nay.';
    if (r.de) act = tn + '<button class="btn' + (ok ? '' : ' primary') + '" data-act="mucde" data-t="' + id + '">Làm đề mới</button><button class="btn" data-act="' + (t.subj === 'toan' ? 'toan' : 'tv') + '">Về môn học</button>';
    else if (ok && nx && !thuoc(id) && !passed(id, nx) && unlocked(id, nx)) act = '<button class="btn primary" data-act="mucgo" data-t="' + id + '" data-l="' + nx + '">Lên ' + LV_NAME[nx] + ' ▶</button>' + (r.lv === 2 && nx === 'k' && levels(id).indexOf(3) > 0 && !passed(id, 3) ? '<button class="btn" data-act="mucgo" data-t="' + id + '" data-l="3">Làm Mức 3 trước</button>' : '') + '<button class="btn" data-act="learn" data-t="' + id + '">Về bài</button>';
    else act = tn + '<button class="btn' + (ok ? '' : ' primary') + '" data-act="mucgo" data-t="' + id + '" data-l="' + r.lv + '">Làm lại mức này</button>' + (ok ? '' : '<button class="btn" data-act="learn" data-t="' + id + '">Về bài</button>')
    if (!r.de && !ok && hasLect(id)) act += '<button class="btn" data-act="mucgiang" data-t="' + id + '">📖 Xem lại bài giảng</button>';
    var meo = ok && !r.de && !r.mpre && (r.lv === 2 || (r.lv === 'k' && levels(id).indexOf(2) < 0)) && typeof meoCo === 'function' && meoCo(id) ? '<div class="gi-meo" style="max-width:560px;margin:14px auto;text-align:center"><b>⚡ Mở khóa mẹo làm nhanh!</b>Con đã vững cách làm bình thường. Con mở bài giảng, kéo xuống cuối để xem mẹo nhé.<div class="actions" style="justify-content:center;margin-top:10px"><button class="btn" data-act="mucgiang" data-t="' + id + '">⚡ Xem mẹo</button></div></div>' : '';
    var sub = r.de ? r.de.title : lbl(REG[id]) + ' · ' + LV_NAME[r.lv];
    $app.innerHTML = '<section class="result"><p class="qtopic">' + subjName(t.subj) + ' · ' + esc(sub) + '</p><h1>' + esc(head) + '</h1>' +
      '<div class="res-top"><div style="width:140px;height:140px">' + mascot(ok ? 'happy' : 'think') + '</div><div class="score" aria-label="Đúng ' + c + ' trên ' + n + ' câu">' + c + '<small>/ ' + n + ' câu</small></div></div>' +
      xuBox(S.xu, note) + meo + '<div class="actions">' + act + veNut(act) + '</div>' +
      (wrong.length ? '<div class="review"><h2 style="font-size:26px;font-weight:800">Xem lại câu chưa đúng</h2>' + wrong.map(function (x) { return '<div class="rv"><div class="rq">' + (x.passage ? '<span class="muted">Bài “' + esc(x.passage) + '”: </span>' : '') + x.prompt + '</div><div class="ra">' + (window.LC_GOI_CON ? 'Con' : 'Em') + ' trả lời: ' + esc(x.yours || '—') + ' · Đáp án: <b>' + esc(x.right) + '</b></div><div class="rx">' + (x.explain || '') + '</div></div>'; }).join('') + '</div>' : '') + '</section>';
  }

  /* ---------- dạng câu mới: điền lời giải từng bước ('steps'), chạm các từ trong câu ('tap') ---------- */
  function stParts(q) { return q.lines.map(function (ln) { return String(ln).split(/(\{[^}]*\})/); }); }
  function stAns(q) { var a = []; q.lines.forEach(function (ln) { String(ln).replace(/\{([^}]*)\}/g, function (m, x) { a.push(String(x)); return m; }); }); return a; }
  /* 23/12/2026: 2,50 cũng là 2,5 (trừ câu tập viết gọn số thập phân: q.gon) */
  function stGon(v, q) { v = String(v); return q.gon || v.indexOf(',') < 1 ? v : v.replace(/0+$/, '').replace(/,$/, ''); }
  /* 24/12/2026: các ô nối nhau bằng dấu + (và không vướng dấu ×, :, − ở hai đầu) thì viết theo thứ tự nào cũng đúng, vì đổi chỗ các số hạng thì tổng không đổi */
  function stKhop(q, sb) {
    var A = stAns(q), k = 0; sb = sb || [];
    stParts(q).forEach(function (ps) {
      var g = [], dau = 0, xong = function (sau) {
        var gon = function (L) { return L.map(function (v) { return stGon(v || '', q); }).sort().join('|'); };
        if (g.length > 1 && !/([×·−]| :)\s*$/.test(dau || '') && !/^\s*[×·:]/.test(sau || '') && gon(g.map(function (i) { return A[i]; })) === gon(g.map(function (i) { return sb[i]; }))) g.forEach(function (i) { A[i] = sb[i]; });
        g = [];
      };
      ps.forEach(function (p, j) { if (!/^\{/.test(p)) return; if (g.length && !/^\s*\+\s*$/.test(ps[j - 1])) xong(ps[j - 1]); if (!g.length) dau = ps[j - 1]; g.push(k++); });
      xong(ps[ps.length - 1]);
    });
    return A;
  }
  var DAU = /^[+−×·:<>=]$/, DTEN = { '+': 'cộng', '−': 'trừ', '×': 'nhân', '·': 'nhân', ':': 'chia', '<': 'bé hơn', '>': 'lớn hơn', '=': 'bằng' };   /* 22/12/2026: ô tròn điền dấu phép tính, dấu so sánh (câu có q.dau = các dấu trên bàn phím), như ô tròn trong SGK */
  /* q.am (lớp 7): có phím ± để ghi số âm; ô mới có dấu trừ mà chưa có chữ số thì coi như chưa điền */
  function stDu(q, st) { var A = stAns(q); return !!(st && st.sb && st.sb.every(function (v, i) { return v !== '' && (v !== '−' || DAU.test(A[i])); })); }
  function stSo(v, q) { return DAU.test(v) ? esc(v) : /^−?\d{4,}$/.test(v) && !q.nam && typeof N5 === 'function' ? (v[0] === '−' ? '−' + N5(v.slice(1)) : N5(v)) : v; }
  var SAU = /^ ?[^\s<]{1,4}(?=[\s<]|$)/;   /* đơn vị hoặc dấu ngay sau ô trống: giữ cùng dòng với ô */
  var TRC = /[(√|]+$/;   /* ngoặc mở ngay trước ô trống cũng vậy */
  function stHTML(q, st) {
    var A = st.answered ? stKhop(q, st.sb) : stAns(q), done = st.answered, k = -1, TM = !!(round && round.test && !round.test.done); st.sb = st.sb || A.map(function () { return ''; }); if (st.sc == null) st.sc = 0;
    var lines = stParts(q).map(function (ps) { return '<div class="st-line">' + ps.map(function (p, j) { var tr = function (z) { return z ? (ps[z] || '').replace(SAU, '') : ps[0]; }; if (!/^\{/.test(p)) return ps[j + 1] ? tr(j).replace(TRC, '') : tr(j); k++; var v = st.sb[k], c = 'sbox' + (DAU.test(A[k]) ? ' dau' : '') + (done ? (stGon(v, q) === stGon(A[k], q) ? ' ok' : ' no') : st.sc === k ? ' cur' : '');
      return '<span style="white-space:nowrap">' + (tr(j - 1).match(TRC) || [''])[0] + '<button class="' + c + '" data-act="sbox" data-i="' + k + '" aria-label="' + (DAU.test(A[k]) ? 'Ô điền dấu ' : 'Ô trống ') + (k + 1) + '" ' + (done ? 'disabled' : '') + '>' + (stSo(v, q) || '&nbsp;') + '</button>' + (done && / no$/.test(c) ? '<b class="sb-d" aria-label="đáp án đúng">' + stSo(A[k], q) + '</b>' : '') + ((ps[j + 1] || '').match(SAU) || [''])[0] + '</span>'; }).join('') + '</div>'; }).join('');
    if (done) return '<div class="st-lines">' + lines + '</div>';
    var nd = (q.dau || '').length, cd = nd > 0 && A.every(function (a) { return DAU.test(a); });   /* ô nào cũng điền dấu: chỉ hiện phím dấu cho gọn */
    var keys = (q.dau || '').split('').map(function (x, i) { return '<button class="btn kdau" style="grid-column:span ' + (cd ? 1 : nd === 3 ? (i ? 1 : 2) : 4 / nd) + '" data-act="skey" data-k="' + x + '" aria-label="' + DTEN[x] + '">' + esc(x) + '</button>'; }).join('') + (cd ? '<button class="btn" style="grid-column:span ' + (4 - nd || 4) + '" data-act="skey" data-k="del" aria-label="Xóa">⌫</button>' : [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (x) { return '<button class="btn" data-act="skey" data-k="' + x + '">' + x + '</button>'; }).join('') + (q.am ? '<button class="btn" data-act="skey" data-k="±" aria-label="Đổi dấu của số">±</button>' : '') + (q.comma ? '<button class="btn" data-act="skey" data-k=",">,</button>' : '') + '<button class="btn" data-act="skey" data-k="del" aria-label="Xóa">⌫</button><button class="btn" style="grid-column:span ' + [1, 4, 3, 2][(12 + (q.am ? 1 : 0) + (q.comma ? 1 : 0)) % 4] + '" data-act="skey" data-k="nx" aria-label="Sang ô sau">▶</button>');
    return '<div class="st-lines">' + lines + '</div><div class="st-keys" role="group" aria-label="Bàn phím ' + (cd ? 'dấu' : 'số') + '">' + keys + '</div><p class="hint">' + (cd ? 'Chạm vào ô tròn rồi bấm dấu. ' : (q.dau ? 'Ô tròn điền dấu, ô vuông điền số. ' : '') + (q.am ? 'Số âm thì bấm thêm phím ±. ' : '') + 'Chạm vào ô trống rồi bấm số. ') + 'Điền đủ các ô' + (TM ? ' nhé.</p>' : ' rồi bấm Kiểm tra.</p><div class="actions-row"><button class="btn primary" data-act="check" ' + (stDu(q, st) ? '' : 'disabled') + '>Kiểm tra</button></div>');
  }
  function tapChu(q, L) { if (q.van === 1) return L.map(function (i) { return '…' + q.tokens.slice(Math.max(0, i - 1), i + 1).join(' ') + '.'; }).join(' · '); var d = q.tokens.some(function (w) { return w.length > 24; }); return L.map(function (i) { var w = d ? q.tokens[i] : q.tokens[i].replace(/[.,;:!?…]+$/, ''); return q.van === 2 ? w.charAt(0).toUpperCase() + w.slice(1) : w; }).join(d ? ' · ' : ', '); }   /* các từ (câu) đã chạm; từ thì bỏ dấu câu dính ở cuối */
  function tapHTML(q, st) {
    var on2 = new Set(st.on || []), done = st.answered, TM = !!(round && round.test && !round.test.done);
    var hoa = function (i) { var j = q.van === 2 ? i : i - 1; return (q.van === 2 || (q.van === 1 && i)) && (on2.has(j) || (done && q.correct.indexOf(j) >= 0)); };   /* đoạn văn: van 1 đặt dấu chấm, chữ đứng sau dấu chấm thì viết hoa; van 2 chạm chữ nào thì chữ ấy viết hoa; van 3 chạm chữ viết sai, làm xong thì hiện chữ đúng (sua) */
    return '<div class="sentence' + (q.van ? ' van' + (q.van > 1 ? ' soat' : '') : q.tokens.some(function (w) { return w.length > 24; }) ? ' dai' : '') + '">' + q.tokens.map(function (w, i) { var c = 'tok'; if (on2.has(i)) c += ' on'; if (done) { if (q.correct.indexOf(i) >= 0) c += ' correct'; else if (on2.has(i)) c += ' wrong'; } return '<button class="' + c + '" data-act="tog" data-i="' + i + '" ' + (done ? 'disabled' : '') + '>' + esc(done && q.sua && q.sua[i] ? q.sua[i] : hoa(i) ? w.charAt(0).toUpperCase() + w.slice(1) : w) + '</button>'; }).join('') + '<span class="word">' + esc(q.end || '.') + '</span></div>' +
      (done ? '' : '<p class="hint">' + (q.van === 1 ? 'Chạm vào một từ để đặt dấu chấm ngay sau từ đó, chạm lần nữa để bỏ.' : q.van === 2 ? 'Chạm vào chữ nào thì chữ đó được viết hoa, chạm lần nữa để bỏ.' : q.van === 3 ? 'Chạm vào chữ viết sai để chọn, chạm lần nữa để bỏ chọn.' : 'Chạm vào ' + (q.tokens.some(function (w) { return w.length > 24; }) ? 'câu' : 'từ') + ' để chọn, chạm lần nữa để bỏ chọn.') + '</p>' + (TM ? '' : '<div class="actions-row"><button class="btn primary" data-act="check" ' + ((st.on || []).length ? '' : 'disabled') + '>Kiểm tra</button></div>'));
  }
  /* ---------- 31/12/2026: câu nối, câu xếp nhóm làm sai thì hiện hẳn cặp đúng, nhóm đúng (trước đây chỉ có lời giải thích chung, con không biết sai ở đâu) ---------- */
  function dungNoi(q) { return q.left.map(function (_, i) { return q.perm.indexOf(i); }); }
  function chuO(q, x) { x = String(x); if (q.html) { if (/<(svg|img)/i.test(x)) return ''; x = x.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, ''); } return x.replace(/\s+/g, ' ').trim(); }
  function capTxt(q, lk) { var out = [], ok = q.left.every(function (l, i) { var a = chuO(q, l), b = lk[i] == null ? '…' : chuO(q, q.right[lk[i]]); if (!a || !b) return false; out.push(a.replace(/\.$/, '') + ' nối với ' + b.replace(/\.$/, '')); return true; }); return ok && out.join('; ').length < 260 ? out.join('; ') : ''; }
  function nhomTxt(q, pl, max) { if (q.itemHtml && q.items.some(function (it) { return /<(svg|img)/i.test(it.t); })) return ''; var L = q.bins.map(function (b, k) { return b + ': ' + (q.items.filter(function (it, i) { return pl[i] === k; }).map(function (it) { return String(it.t).replace(/<span class="fd">/g, '/').replace(/<[^>]*>/g, '').trim().replace(/\.$/, ''); }).join(', ') || 'chưa có'); }).join('; '); return L.length < (max || 260) ? L : ''; }
  function noiDung(q, st) {   /* hai cột xếp lại cho mỗi hàng là một cặp đúng, cùng màu; ô trái ghi ✓ hay ✗ theo cách con vừa nối */
    var D = dungNoi(q), o = function (x, i, cls, dau) { return '<button class="btn mbtn' + (q.big ? ' bigl' : '') + ' linked' + cls + '" disabled style="--lc:' + LINKC[i % 5] + ';--lcs:' + LINKS[i % 5] + ';opacity:1"><span class="tagc md">' + dau + '</span>' + (q.html ? x : esc(x)) + '</button>'; }, sai = 0;
    var h = q.left.map(function (l, i) { var ok = st.links[i] === D[i]; if (!ok) sai++; return o(l, i, ok ? ' correct' : ' wrong', ok ? '✓' : '✗') + o(q.right[D[i]], i, '', ''); }).join('');
    return '<p class="hint md-n">Các cặp đúng nằm cạnh nhau, cùng màu. Dấu <b>✗</b> là ' + sai + ' cặp con nối chưa đúng.</p><div class="match done md">' + h + '</div>';
  }
  function xepDung(q, st) {   /* thẻ nằm sẵn ở nhóm đúng; ✗ là thẻ con vừa xếp nhầm */
    var sai = q.items.filter(function (it, i) { return st.placed[i] !== it.b; }).length;
    return '<p class="hint md-n">Các thẻ đã được xếp về đúng nhóm. Dấu <b>✗</b> là ' + sai + ' thẻ con xếp chưa đúng.</p><div class="bins" style="--nb:' + q.bins.length + '">' + q.bins.map(function (b, k) {
      return '<div class="bin" style="--bc:' + LINKS[k % 5] + '"><h3>' + esc(b) + '</h3><div class="inner">' + q.items.map(function (it, i) { if (it.b !== k) return ''; var ok = st.placed[i] === k; return '<span class="chip ' + (ok ? 'correct' : 'wrong') + '">' + (ok ? '' : '<b class="md-x">✗</b>') + (q.itemHtml ? it.t : esc(it.t)) + '</span>'; }).join('') + '</div></div>'; }).join('') + '</div>';
  }
  function onClick(e) {
    var b = e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
    if (a === 'mucgo') { var lv = b.dataset.l; lv = lv === 'k' ? 'k' : +lv; if (!mucDo(b.dataset.t, lv)) startLv(b.dataset.t, lv); return; }
    if (a === 'mucde') { startDe(b.dataset.t); return; }
    if (a === 'mucky') { startKy(b.dataset.t); return; }
    if (a === 'muckyt') { kyTiep(0); return; }
    if (a === 'muckd') { startKd(b.dataset.t); return; }
    if (a === 'mucnh') { if (!mucDo(b.dataset.t)) startNhanh(b.dataset.t); return; }
    if (a === 'mucon') { startOn(b.dataset.t); return; }
    if (a === 'mucva') { startVa(b.dataset.s); return; }
    if (a === 'mucgate') { var cb = $app.querySelector('.g-wrap .gi-b.an'); if (cb) cb.closest('.gi-vd').scrollIntoView({ block: 'center', behavior: 'smooth' }); else startGate(b.dataset.t); return; }   /* còn bước chưa mở thì đưa con tới đúng chỗ đó */
    if (a === 'mucgiang') { go({ name: 'learn', t: b.dataset.t, g: 1 }); return; }
    var st = round && round.state; if (!st || st.answered || view.name !== 'quiz') return; var q = curQ();
    if (a === 'sbox' && q.type === 'steps') { st.sc = +b.dataset.i; render(); return; }
    if (a === 'skey' && q.type === 'steps') { var k = b.dataset.k, A = stAns(q), v = st.sb[st.sc] || '';
      if (k === 'del') v = v.slice(0, -1); else if (k === '±') { if (DAU.test(A[st.sc])) return; v = v[0] === '−' ? v.slice(1) : '−' + v; } else if (DAU.test(k) !== DAU.test(A[st.sc]) && k !== 'nx') return; else if (DAU.test(k)) { st.sb[st.sc] = k; if (st.sc < A.length - 1) st.sc++; render(); return; } else if (k === 'nx') { st.sc = (st.sc + 1) % A.length; render(); return; } else if (v.replace('−', '').length < 7) v = (v.replace('−', '') === '0' && k !== ',' && !/^−?0\d/.test(A[st.sc]) ? v.slice(0, -1) : v) + k;   /* đáp án 00, 09 thì gõ được số 0 đứng đầu */
      st.sb[st.sc] = v; render(); }
  }

  /* ⌨️ 31/12/2026: câu điền từng bước gõ được bằng bàn phím máy tính: số, dấu, xoá; Tab, Space hay → sang ô sau; Enter thì sang ô còn trống, đủ ô thì kiểm tra */
  function phimSo(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || view.name !== 'quiz' || !round || round.state.answered || curQ().type !== 'steps' || typeof modal !== 'undefined' && modal || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName)) return;
    var q = curQ(), st = round.state, k = { Backspace: 'del', Delete: 'del', Tab: 'nx', ' ': 'nx', ArrowRight: 'nx', '.': ',', '*': '×', x: '×', '/': ':', '-': '−' }[e.key] || e.key;
    if (k === 'Enter') { var c = document.querySelector('#app [data-act="check"]'); if (c && !c.disabled) { e.preventDefault(); c.click(); return; } var A = stAns(q), i = A.findIndex(function (a, j) { return !st.sb[j]; }); if (i >= 0) { e.preventDefault(); st.sc = i; render(); } return; }
    var ds = [].slice.call(document.querySelectorAll('#app [data-act="skey"]')), b = ds.find(function (x) { return x.dataset.k === k; }) || (k === '×' && ds.find(function (x) { return x.dataset.k === '·'; })) || (k === '−' && ds.find(function (x) { return x.dataset.k === '±' || x.dataset.k === '-'; }));
    if (b) { e.preventDefault(); b.click(); }
  }

  /* ---------- gắn vào trang ---------- */

  /* Chính tả 3 lựa chọn (thay câu "Điền ... hay ...?" chỉ 2 lựa chọn): 3 từ/câu cùng cặp, nhiễu là lỗi chính tả thật */
  function spell3(pairs, old) {
    var p = pick(pairs), L = (typeof LETTER_SETS !== 'undefined') && LETTER_SETS[p], wr = Math.random() < 0.4, its, ok, bad, opts;
    if (L) {
      var pr = L[1]; if (L[0].length < 3) return old(pairs); its = sample(L[0], 3);
      ok = function (it) { return it[0].replace('_', it[1]); }; bad = function (it) { return it[0].replace('_', it[1] === pr[0] ? pr[1] : pr[0]); };
      opts = wr ? [bad(its[0]), ok(its[1]), ok(its[2])] : [ok(its[0]), bad(its[1]), bad(its[2])];
      return Q_choice({ prompt: 'Từ nào viết <b>' + (wr ? 'sai' : 'đúng') + '</b> chính tả? <small>(' + pr[0] + '/' + pr[1] + ')</small>', correct: opts[0], wrong: opts.slice(1), explain: 'Viết đúng: <b>' + its.map(ok).join(', ') + '</b>. Ghi nhớ: viết ' + L[2] + ' trước i, e, ê; viết ' + L[3] + ' trước các chữ cái khác.', key: 'ck3' + (wr ? 's' : 'd') + its.map(function (x) { return x[0]; }).join('|') });
    }
    var S = (typeof SP !== 'undefined') && SP[p]; if (!S || S.length < 3) return old(pairs);
    its = sample(S, 3); if (its[0].length > 3 && Math.random() < 0.5) { var it = its[0]; return Q_choice({ prompt: 'Chọn từ viết đúng (<b>' + (typeof PAIR_LABEL === 'function' ? PAIR_LABEL(p) : p) + '</b>):<br>' + it[0].replace('___', BLE), options: shuffle(it.slice(1)), answer: -1, correctText: it[1], explain: 'Câu viết đúng: ' + it[0].replace('___', '<b>' + it[1] + '</b>'), key: 'sp' + it[0] }); }
    var sl = sachLo(S, p), i0 = pick(sl); if (sl.indexOf(its[0]) < 0) its = [i0].concat(its.filter(function (x) { return x !== i0; })).slice(0, 3); ok = function (it) { return it[0].replace('___', it[1]); }; bad = function (it) { return it[0].replace('___', pick(it.slice(2))); };
    opts = wr ? [bad(its[0]), ok(its[1]), ok(its[2])] : [ok(its[0]), bad(its[1]), bad(its[2])];
    var lb = typeof PAIR_LABEL === 'function' ? PAIR_LABEL(p) : p;
    return Q_choice({ prompt: 'Câu nào viết <b>' + (wr ? 'sai' : 'đúng') + '</b> chính tả? <small>(' + lb + ')</small>', correct: opts[0], wrong: opts.slice(1), layout: 'list', explain: 'Viết đúng:<br>' + its.map(function (it) { return it[0].replace('___', '<b>' + it[1] + '</b>'); }).join('<br>'), key: 'sp3' + (wr ? 's' : 'd') + its.map(function (x) { return x[0]; }).join('|') });
  }
  function init(app) { css();
    APP = app; if (!window.BANK || !BANK.ML) return; regDe(); document.addEventListener('click', onClick);
    document.addEventListener('keydown', phimSo);
    var W = window, o = {};
    if (typeof W.g_spell === 'function') { var gs0 = W.g_spell; W.g_spell = function (pairs) { return on() ? spell3(pairs, gs0) : gs0(pairs); }; }
    ['suggestId', 'sugWhy', 'tcDone', 'finishRound', 'renderLearn', 'learnBack', 'startTopic', 'backTarget', 'renderResult', 'todayCards', 'renderChapter', 'renderTV', 'renderToan', 'starBoxHTML', 'answersHTML', 'evaluate', 'correctLabel', 'isAnswered', 'renderTResult', 'renderQuiz'].forEach(function (f) { o[f] = W[f]; });
    W.suggestId = function (s) { if (!on()) return o.suggestId(s); try { return sugGet(s)[0]; } catch (e) { console.warn(e); return o.suggestId(s); } };
    W.sugWhy = function (s, id) { if (!on()) return o.sugWhy(s, id); var g = sugGet(s); return g[0] === id ? g[1] : o.sugWhy(s, id); };
    W.tcDone = function (s) { if (!on()) return o.tcDone(s); try { return sugDone(s); } catch (e) { return o.tcDone(s); } };
    W.finishRound = function () { if (window.PORTAL && PORTAL.giuXong) PORTAL.giuXong(); if (round && round.kd) return kdXong(); if (round && round.gate) return gateDone(); if (round && round.nhanh) return nhanhXong(); return o.finishRound.apply(this, arguments); };
    W.renderLearn = function () { if (kdLed(view.t) && kdNeed()) return renderKd(); if (on() && isKy(view.t)) return renderKy(); if (on() && isLesson(view.t) && !view.g) return renderHub(); if (on() && isLesson(view.t) && view.g) { var r0 = o.renderLearn(); lectGate(); return r0; } return o.renderLearn(); };
    W.learnBack = function () { if (isKy(view.t)) return { name: 'home' }; if (on() && view.g && isLesson(view.t)) return { name: 'learn', t: view.t }; return o.learnBack(); };
    W.startTopic = function (id) { if (kdLed(id) && kdNeed()) return go({ name: 'learn', t: id }); if (nhanhOk(id) || on() && isLesson(id) && thuoc(id) && onCan(id)) return go({ name: 'learn', t: id }); if (on() && isLesson(id) && !seenG(id)) return go({ name: 'learn', t: id, g: 1 }); if (on() && isLesson(id)) return startLv(id, nextLv(id)); if (on() && isDe(id)) return startDe(id); if (on() && isKy(id)) return go({ name: 'learn', t: id }); return o.startTopic(id); };
    W.backTarget = function () { if (round && round.test && round.test.ky) return { name: 'home' }; if (on() && round && !round.test && (round.lv || round.nhanh)) { if (round.va) return { name: 'home' }; if (round.de) return { name: round.topic.subj === 'toan' ? 'toan' : 'tv' }; return { name: 'learn', t: round.id }; } return o.backTarget(); };
    W.renderResult = function () { if (round && round.kd) return renderKdXong(); if (round && round.va) return renderVaXong(); if (round && (round.nhanh || round.on)) { renderNhanhXong(); return vaNoi(); } if (round && round.summary && round.summary.xu) { renderMucResult(); return vaNoi(); } return o.renderResult(); };
    W.todayCards = function (nm) { var h = o.todayCards(nm); if (!on()) return h; css(); return vaThe(h.replace(/data-act="start" data-t="((tÔ?|w)\d+)">[^<]*/g, function (m, id) { if (nhanhOk(id)) return 'data-act="learn" data-t="' + id + '">⏩ Thử nhanh 10 câu'; if (!seenG(id)) return 'data-act="mucgiang" data-t="' + id + '">📖 Xem bài giảng trước'; return 'data-act="learn" data-t="' + id + '">▶ Vào bài · ' + (thuoc(id) ? '✓ đã thuộc' : esc(LV_NAME[nextLv(id)].split(' · ')[0])); }).replace(/data-act="learn" data-t="((t|w)\d+)">([^<]*)/g, function (m, id, _, tx) { return nhanhOk(id) ? 'data-act="learn" data-t="' + id + '">⏩ Thử nhanh 10 câu' : seenG(id) ? m : 'data-act="mucgiang" data-t="' + id + '">' + tx; })
      .replace(/data-act="start" data-t="((?:t|w)d[cz][^"]*)">[^<]*/g, 'data-act="start" data-t="$1">🏁 Làm đề 20 câu')
      .replace(/(<div class="tc-st"[^>]*>)(?:(?!<\/div>)[^])*(<\/div><button class="tc-go" data-act="start" data-t="(t|w)ky">)[^<]*/g, function (m, a, b, x) { return a + '<small style="margin-left:0">Trộn các bài đã học, làm trong ' + kyMin() + ' phút. Đúng từ ' + ML().ky[0] + ' câu là xong bài hôm nay.</small>' + b + (kyLam(x === 't' ? 'toan' : 'tv') === 2 ? '📝 Làm thêm một đề' : '📝 Làm đề 30 câu'); })
      .replace(/(<section class="tc toan[^>]*>(?:(?!<button)[^])*)(<button class="tc-go")/, function (m, a, b) { return a + (kdNeed() ? '<div class="tc-kd">🔥 Khởi động ' + KD_N + ' câu cũ trước · <b>+' + KD_XU + ' 🪙</b></div>' : '') + b; })); };
    W.renderChapter = function () { o.renderChapter(); if (!on()) return; chips(); var c = CHAPTERS.find(function (x) { return x.no === view.c; }); if (!c || c.review) return;
      var ids = c.lessons.map(function (l) { return l.id; }), n = ids.filter(thuoc).length, band = $app.querySelector('.chap-band'), cd = lop7() ? 'chương' : 'chủ đề';
      var h = n === ids.length ? '<section class="de-panel"><h2>🏁 Đề cả ' + cd + ' · 20 câu</h2><p>Con đã thuộc hết ' + n + ' bài. ' + deLeftTxt('toan') + '.</p><div class="de-list"><button class="btn primary" data-act="mucde" data-t="tdz' + c.no + '">🏁 Làm đề cả ' + cd + '</button></div></section>' : '<section class="de-panel"><h2>🏁 Đề cả ' + cd + '</h2><p>Thuộc hết ' + ids.length + ' bài để mở đề 20 câu (đã thuộc ' + n + '/' + ids.length + '). Nút “Luyện cả ' + cd + '” để luyện thêm, không có xu.</p></section>';
      if (band) band.insertAdjacentHTML('afterend', h); };
    W.renderTV = function () { o.renderTV(); if (!on()) return; chips(); var ph = $app.querySelector('.nx-band') || $app.querySelector('.pagehead'); if (ph) ph.insertAdjacentHTML('afterend', dePanel('tv')); };
    if (o.renderToan) W.renderToan = function () { o.renderToan(); if (!on()) return; chips(); var ph = $app.querySelector('.nx-band') || $app.querySelector('.pagehead'); if (ph) ph.insertAdjacentHTML('afterend', dePanel('toan')); };
    W.starBoxHTML = function (list, note) { if (on() && round && (view.name === 'result' || view.name === 'tresult')) { if (round.test) return xuBox(round.mlXu || [], round.mlXu && round.mlXu.length ? '' : 'Bài kiểm tra 30 câu theo giai đoạn: lần đầu đúng từ ' + ML().ky[0] + ' câu được +' + ML().ky[1] + ' 🪙.'); return xuBox([], 'Phần này để luyện thêm, không có xu. Xu có ở các mức của từng bài.'); } return o.starBoxHTML(list, note); };
    W.answersHTML = function (q, st) { if (q.type === 'steps') return stHTML(q, st); if (q.type === 'tap') return tapHTML(q, st); if (st.answered && !st.ok && q.type === 'match' && Object.keys(st.links || {}).length) return noiDung(q, st); if (st.answered && !st.ok && q.type === 'sort' && Object.keys(st.placed || {}).length) return xepDung(q, st); return o.answersHTML(q, st); };
    W.evaluate = function (q, st) { q = q || curQ(); st = st || round.state;
      if (q.type === 'steps') { var A = stKhop(q, st.sb), sb = st.sb || []; return [A.every(function (x, i) { return stGon(sb[i], q) === stGon(x, q); }), sb.join(' · ')]; }
      if (q.type === 'tap') { var a = (st.on || []).slice().sort(function (x, y) { return x - y; }).join(), b2 = q.correct.slice().sort(function (x, y) { return x - y; }).join(); return [a === b2, tapChu(q, (st.on || []).slice().sort(function (x, y) { return x - y; })) || '(chưa chọn)']; }
      var kq = o.evaluate(q, st); if (q.type === 'match') kq[1] = capTxt(q, st.links || {}) || kq[1]; if (q.type === 'sort') kq[1] = nhomTxt(q, st.placed || {}) || (kq[0] ? 'xếp đúng hết' : q.items.filter(function (it, i) { return (st.placed || {})[i] !== it.b; }).length + ' thẻ chưa đúng nhóm'); return kq; };
    W.correctLabel = function (q) { var x; if (q.type === 'match' && (x = capTxt(q, dungNoi(q)))) return x; if (q.type === 'sort' && (x = nhomTxt(q, q.items.map(function (it) { return it.b; }), 800))) return x; if (q.type === 'multi' && !q.inline && (x = q.correct.map(function (i) { return optLabel(q, i); })).every(function (t) { return !/^hình thứ/.test(t); })) return x.join(', '); if (q.type === 'steps') return stAns(q).join(' · '); if (q.type === 'tap') return tapChu(q, q.correct); return o.correctLabel(q); };
    /* 31/12/2026: xem lại đề, nút chính đi thẳng tới câu sai kế tiếp (trước phải bấm qua đủ 30 câu); câu đúng thì chạm số ở bảng dưới */
    if (o.renderQuiz) W.renderQuiz = function () { o.renderQuiz(); if (!round || !round.test || !round.test.done) return; var b = $app.querySelector('.tnav [data-act="tnextq"]'), j = round.results.findIndex(function (r, i) { return i > round.i && r && !r.ok; }); if (!b || !round.results.some(function (r) { return r && !r.ok; })) return;
      if (j > 0) { b.dataset.act = 'tgo'; b.dataset.i = j; b.textContent = 'Câu sai tiếp ▶'; b.disabled = false; } else { b.dataset.act = 'tresult'; b.textContent = '✅ Xem xong'; b.disabled = false; var v = $app.querySelector('.tnav .btn:not(.primary)[data-act="tresult"]'); if (v) v.remove(); } };
    if (o.renderTResult) W.renderTResult = function () { o.renderTResult(); if (!on() || !round || !round.test || round.qs.length < KY_N) return; var a = $app.querySelector('.actions'), sj = monNay(), h = tiepNut(sj).replace('btn primary', 'btn'); if (!a) return;   /* 31/12/2026: xong hay chưa xong bài hôm nay, và nút đi tiếp */
      if (!xongNay(sj)) { var bn = $app.querySelector('.bank-box'); if (bn) bn.insertAdjacentHTML('beforeend', '<div class="bb-l">Đề này chưa đủ ' + ML().ky[0] + ' câu đúng. Con học <b>' + esc(lbl(REG[sugGet(sj)[0]] || {})) + '</b>, đúng từ 8/10 câu là xong bài ' + tenMon(sj) + ' hôm nay.</div>'); }
      var ve = a.querySelector('[data-act="home"]'); if (/data-act="home"/.test(h)) { if (ve) ve.textContent = '🏠 Về trang của con'; } else if (ve) ve.insertAdjacentHTML('beforebegin', h); };
    if (o.isAnswered) W.isAnswered = function (q, st) { if (q.type === 'steps') return stDu(q, st); if (q.type === 'tap') return !!(st && st.on && st.on.length); return o.isAnswered(q, st); };
  }
  /* trang gọi sau khi chấm xong một lượt / bài kiểm tra; trả về danh sách xu đã ghi (rỗng nếu luật cũ) */
  function finish(r, c, n) { if (!on()) return null; var xu = r.lv ? award(r, c, n) : []; return xu; }
  function finishTest(T, c, n) { if (!on()) return null; round.yeu = yeuGhi(T); return testAward(T, c, n); }
  window.MUC = { init: init, on: on, finish: finish, finishTest: finishTest, levels: levels, passed: passed, thuoc: thuoc, deList: deList, deUsed: deUsed, build: build, deBuild: deBuild, kyBuild: kyBuild, tat: tat, sug: sugGet, kdPick: kdPick, yeu: yeuL, trong: trongL, knTom: knTom, knCua: knCua, va: vaGet, vaBuild: vaBuild, nen: nen, vung: vung };
})();
