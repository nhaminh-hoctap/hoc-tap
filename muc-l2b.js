/* ===== 🪜 LỚP 2: MỨC 2, 3 CHO TOÁN BÀI 46, 48–75; BÀI TOÁN CÓ LỜI VĂN; ƯỚC LƯỢNG THEO NHÓM CHỤC (22/12/2026) =====
   Nối tiếp muc-l2.js (nạp sau tệp đó). MUC_DATA[<mã bài>] = {2: [hàm], 3: [hàm]}; cuối tệp có phần nối thêm câu Mức 1 (THEM1).
   Chỉ nối thêm hàm vào cuối mảng. Cộng, trừ trong phạm vi 1000 chỉ có nhớ một lượt (chương trình lớp 2): dùng add3, sub3 hoặc thử bằng nho(). */
(function () {
  var D = window.MUC_DATA = window.MUC_DATA || {};

  /* ---------- hàm viết câu ---------- */
  function cl(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function f(s, v) { return String(s).replace(/\{(\w)\}/g, function (m, k) { return v[k] == null ? m : v[k]; }); }   /* thay {a}, {A}… trong lời văn */
  function so(q, a, u, e, v) { return Q_number({ prompt: q, answer: a, unit: u || '', explain: e, visual: v || '', key: q + (v ? '#' + v.replace(/\d+\.\d|[^0-9?a-z]/g, '').slice(-60) + a : '') }); }
  function chon(q, dung, sai, e, o) { o = o || {}; return Q_choice({ prompt: q, correct: dung, wrong: sai, explain: e, visual: o.v || '', layout: o.l || 'grid', optHtml: !!o.h, max: o.max, key: q + '#' + dung + (o.k || '') }); }
  function thu(q, L, i, e, o) { o = o || {}; return Q_choice({ prompt: q, options: L, answer: i, explain: e, visual: o.v || '', layout: o.l || 'grid', optHtml: !!o.h, key: q + '#' + i + (o.k || '') }); }   /* giữ nguyên thứ tự các ý */
  function nhieu(q, dung, sai, e, o) { o = o || {}; return Q_multi({ prompt: q + ' <small>(chạm hết các ô đúng)</small>', correct: dung, wrong: sai, explain: e, visual: o.v || '', optHtml: !!o.h, key: q + '#' + dung.join() + (o.k || '') }); }
  function buoc(q, L, e, o) { o = o || {}; return { type: 'steps', prompt: q, visual: o.v || '', lines: L, dau: o.dau || '', explain: e, key: q + '#' + L.join('|') }; }   /* dau: các dấu phép tính có trên bàn phím, ví dụ '+−' */
  /* so sánh hai vế: vế dài thì chữ nhỏ lại cho vừa điện thoại */
  function dauSo(t, p, c, e) { var n = (t + ' ? ' + p).length; return Q_choice({ prompt: 'Chọn dấu thích hợp:<br><span class="cmp"' + (n > 12 ? ' style="font-size:min(46px,' + (112 / n).toFixed(1) + 'vw)"' : '') + '>' + t + ' <span class="blank">?</span> ' + p + '</span>', options: ['>', '<', '='], answer: ['>', '<', '='].indexOf(c), layout: 'sym', explain: e, speak: toSpeech('So sánh ' + t + ' và ' + p + '.'), key: t + '_' + p }); }
  function xep(q, L, e) { return Q_order({ prompt: q, tokens: L, accepts: [L], explain: e, key: q + '#' + L.join('|') }); }
  /* ba dòng so sánh, con chọn dấu: [bên trái, bên phải, số bên trái, số bên phải, lời giải thích] */
  function dauCua3(a, b) { return a > b ? '>' : a < b ? '<' : '='; }
  function soVoi(a, b) { return a === b ? 'bằng nhau' : a + (a > b ? ' lớn hơn ' : ' bé hơn ') + b; }
  function baDau(L, q) { return buoc(q || 'Con chọn dấu <b>&gt;, &lt;, =</b> cho đúng:', L.map(function (x) { return x[0] + ' {' + dauCua3(x[2], x[3]) + '} ' + x[1]; }), L.map(function (x) { return x[4]; }).join(' '), { dau: '<=>' }); }
  function nhomK(q, L, e) { return Q_sort({ prompt: q, bins: ['Chắc chắn', 'Có thể', 'Không thể'], items: shuffle(L), explain: e, key: q + '#' + L.map(function (x) { return x[0]; }).join('|') }); }
  function nho(a, b, p) { var A = digitsR(a), B = digitsR(b), c = 0, n = 0; for (var i = 0; i < 3; i++) { var x = A[i] || 0, y = B[i] || 0; if (p === '+') { c = x + y + c >= 10 ? 1 : 0; } else { c = x - y - c < 0 ? 1 : 0; } n += c; } return n; }   /* số lượt nhớ */
  function hai(t) { return sample(NAMES.filter(function (n) { return n !== 'Trang' || !/trang/.test(t || ''); }), 2); }   /* bài nói về số trang thì không dùng tên Trang */

  /* ---------- hình vẽ thêm ---------- */
  /* phép tính đặt cột có cả kết quả, chữ số chưa biết ghi "?" */
  function cot(a, b, op, r) { return vcalc(a, b, op).replace(/<\/div>$/, '<span></span>' + String(r).padStart(Math.max(String(a).length, String(b).length), ' ').split('').map(function (c) { return '<span>' + (c === ' ' ? '' : c) + '</span>'; }).join('') + '</div>').replace(/<span>\?<\/span>/g, '<span style="color:#E63946">?</span>'); }
  function nhoHon(h, px) { return h.replace('class="vcalc" style="', 'class="vcalc" style="font-size:' + px + 'px;padding:4px 10px;'); }
  /* n đồ vật, 10 cái đầu được khoanh lại; các cái khác rải đều */
  function chucSVG(n, ic) {
    var P = [], i, r, c, o = 48; for (i = 0; i < 10; i++) P.push([i % 5, Math.floor(i / 5)]);
    for (r = 0; P.length < n; r++) for (c = r < 2 ? 6 : 0; c < 8 && P.length < n; c++) P.push([c, r]);
    var H = (P.reduce(function (m, p) { return Math.max(m, p[1]); }, 1) + 1) * o + 16;
    return '<svg viewBox="0 0 400 ' + H + '" style="width:100%;max-width:460px;max-height:48vh" role="img" aria-label="Nhiều đồ vật, 10 cái đầu được khoanh"><rect x="6" y="6" width="250" height="100" rx="26" fill="#FFF3BF" stroke="#E63946" stroke-width="4"/>' +
      P.map(function (p, k) { var j = k < 10 ? 2 : 6; return '<text x="' + (32 + p[0] * o + (k < 10 ? 0 : rnd(-j, j))) + '" y="' + (44 + p[1] * o + rnd(-2, 2) + (k < 10 ? 0 : rnd(-j, j) / 2)) + '" text-anchor="middle" font-size="32">' + ic + '</text>'; }).join('') + '</svg>';
  }
  /* rải các hình nhỏ (chữ hình) trong khung; L: danh sách hình */
  function raiSVG(L) {
    var o = shuffle(Array.from({ length: 24 }, function (_, i) { return i; })).slice(0, L.length);
    return '<svg viewBox="0 0 600 270" class="svg-wide" role="img" aria-label="Các đồ vật lẫn lộn"><rect x="2" y="2" width="596" height="266" rx="16" fill="#fff" stroke="currentColor" stroke-width="2.5"/>' +
      L.map(function (x, i) { var c = o[i], X = 48 + (c % 8) * 72 + rnd(-6, 6), Y = 50 + Math.floor(c / 8) * 84 + rnd(-6, 6); return x[1] ? shapeGlyph(x[0], X, Y, x[1], 23) : '<text x="' + X + '" y="' + (Y + 14) + '" text-anchor="middle" font-size="42">' + x[0] + '</text>'; }).join('') + '</svg>';
  }
  /* vạch kiểm đếm: cứ 5 vạch thành một nhóm */
  function vach(n) {
    var s = '', x = 8; for (var i = 0; i < n; i++) { if (i % 5 === 4) { s += '<path d="M' + (x - 58) + ' 44L' + (x + 2) + ' 12" stroke="#E63946" stroke-width="5" stroke-linecap="round"/>'; x += 16; } else { s += '<path d="M' + x + ' 8v42" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>'; x += 15; } }
    return '<svg viewBox="0 0 ' + (x + 6) + ' 58" height="44" width="' + Math.round((x + 6) * 44 / 58) + '" role="img" aria-label="Các vạch kiểm đếm" style="vertical-align:middle">' + s + '</svg>';
  }
  function tranh(ten, L, ic, k, dv) { return '<div class="picto-wrap"><table class="picto" aria-label="' + ten + '"><caption>' + ten + '</caption>' + L.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="icons">' + ic.repeat(r[1]) + '</td></tr>'; }).join('') + '</table><div class="picto-note">Mỗi ' + ic + ' là <b>' + k + '</b> ' + dv + '.</div></div>'; }

  /* ---------- 📝 bài toán có lời văn ----------
     p: phép tính; r: 1 số có hai chữ số, 2 số có ba chữ số, 3 cả hai; kho: đề có chữ dễ lừa. t: đề cho gì.
     h: [phần đầu, tên đồ vật] → câu hỏi "Hỏi … bao nhiêu …?" và câu lời giải "… số … là:"; s: hai câu sai cùng kiểu; u: đơn vị trong ngoặc; v: vì sao chọn phép tính */
  var BT = [
    { p: '+', r: 1, t: 'Trong vườn có {a} cây cam. Bố trồng thêm {b} cây cam.', h: ['trong vườn có tất cả', 'cây cam'], s: [['bố trồng thêm', 'cây cam'], ['trong vườn còn lại', 'cây cam']], u: 'cây', v: 'Trồng thêm thì số cây nhiều lên, nên làm phép cộng.' },
    { p: '+', r: 3, t: 'Buổi sáng cửa hàng bán được {a} quyển vở, buổi chiều bán được {b} quyển vở.', h: ['cả ngày cửa hàng bán được', 'quyển vở'], s: [['buổi chiều cửa hàng bán được', 'quyển vở'], ['cửa hàng còn lại', 'quyển vở']], u: 'quyển', v: 'Cả ngày gồm buổi sáng và buổi chiều. Gộp lại thì làm phép cộng.' },
    { p: '+', r: 1, t: '{A} có {a} viên bi. {B} có nhiều hơn {A} {b} viên bi.', h: ['{B} có', 'viên bi'], s: [['{A} có', 'viên bi'], ['cả hai bạn có', 'viên bi']], u: 'viên', v: '{B} có nhiều hơn {A}, nên lấy số bi của {A} cộng thêm {b}.' },
    { p: '+', r: 2, gan: 1, t: 'Trường Hòa Bình có {a} học sinh nam và {b} học sinh nữ.', h: ['trường Hòa Bình có tất cả', 'học sinh'], s: [['trường Hòa Bình có', 'học sinh nữ'], ['trường Hòa Bình còn lại', 'học sinh']], u: 'học sinh', v: 'Gộp học sinh nam với học sinh nữ thì làm phép cộng.' },
    { p: '+', r: 2, t: 'Từ nhà {A} đến trường dài {a} m. Từ trường đến nhà ông bà dài {b} m.', h: ['từ nhà {A} đi qua trường đến nhà ông bà dài', 'mét'], s: [['từ trường đến nhà ông bà dài', 'mét'], ['từ nhà {A} đến trường dài', 'mét']], u: 'm', v: 'Đi hết cả hai đoạn đường thì làm phép cộng.' },
    { p: '+', r: 3, t: 'Cửa hàng có {a} kg gạo tẻ và {b} kg gạo nếp.', h: ['cửa hàng có tất cả', 'ki-lô-gam gạo'], s: [['cửa hàng có', 'ki-lô-gam gạo nếp'], ['cửa hàng đã bán', 'ki-lô-gam gạo']], u: 'kg', v: 'Gộp gạo tẻ với gạo nếp thì làm phép cộng.' },
    { p: '+', r: 1, kho: 1, t: 'Cô giáo đã phát {a} cái kẹo cho các bạn. Trong túi còn lại {b} cái kẹo.', h: ['lúc đầu trong túi có', 'cái kẹo'], s: [['trong túi còn lại', 'cái kẹo'], ['cô giáo đã phát', 'cái kẹo']], u: 'cái', v: 'Số kẹo lúc đầu gồm số đã phát và số còn lại, nên làm phép cộng.' },
    { p: '+', r: 3, kho: 1, t: 'Đội Một trồng được {a} cây. Đội Một trồng được ít hơn đội Hai {b} cây.', h: ['đội Hai trồng được', 'cây'], s: [['đội Một trồng được', 'cây'], ['cả hai đội trồng được', 'cây']], u: 'cây', v: 'Đội Một ít hơn, tức là đội Hai nhiều hơn {b} cây, nên làm phép cộng.' },
    { p: '−', r: 3, t: 'Thư viện có {a} quyển truyện. Các bạn đã mượn {b} quyển truyện.', h: ['thư viện còn lại', 'quyển truyện'], s: [['các bạn đã mượn', 'quyển truyện'], ['thư viện có tất cả', 'quyển truyện']], u: 'quyển', v: 'Cho mượn thì số truyện ít đi, nên làm phép trừ.' },
    { p: '−', r: 3, t: 'Trang trại có {a} con gà mái. Số gà trống ít hơn số gà mái {b} con.', h: ['trang trại có', 'con gà trống'], s: [['trang trại có', 'con gà mái'], ['trang trại có tất cả', 'con gà']], u: 'con', v: 'Gà trống ít hơn, nên lấy số gà mái trừ đi {b}.' },
    { p: '−', r: 1, t: '{A} gấp được {a} ngôi sao giấy, {B} gấp được {b} ngôi sao giấy.', h: ['{A} gấp được nhiều hơn {B}', 'ngôi sao giấy'], s: [['{A} gấp được', 'ngôi sao giấy'], ['cả hai bạn gấp được', 'ngôi sao giấy']], u: 'ngôi sao', v: 'Muốn biết nhiều hơn bao nhiêu thì lấy số lớn trừ số bé.' },
    { p: '−', r: 1, n: function () { var b = rnd(13, 21); return [b + rnd(12, 21), b]; }, t: 'Lớp 2A có {a} bạn, trong đó có {b} bạn nữ.', h: ['lớp 2A có', 'bạn nam'], s: [['lớp 2A có', 'bạn nữ'], ['lớp 2A có tất cả', 'bạn']], u: 'bạn', v: 'Cả lớp gồm bạn nam và bạn nữ. Bớt số bạn nữ đi thì còn số bạn nam, nên làm phép trừ.' },
    { p: '−', r: 3, mx: 320, t: 'Cuốn truyện có {a} trang. {A} đã đọc được {b} trang.', h: ['{A} còn phải đọc', 'trang'], s: [['{A} đã đọc được', 'trang'], ['cuốn truyện có tất cả', 'trang']], u: 'trang', v: 'Lấy số trang của cả cuốn bớt đi số trang đã đọc, nên làm phép trừ.' },
    { p: '−', r: 3, t: 'Cuộn dây dài {a} m. Bố cắt đi {b} m.', h: ['cuộn dây còn lại dài', 'mét'], s: [['bố cắt đi', 'mét dây'], ['lúc đầu cuộn dây dài', 'mét']], u: 'm', v: 'Cắt đi thì dây ngắn lại, nên làm phép trừ.' },
    { p: '−', r: 1, kho: 1, t: '{A} có {a} nhãn vở. {A} có nhiều hơn {B} {b} nhãn vở.', h: ['{B} có', 'nhãn vở'], s: [['{A} có', 'nhãn vở'], ['cả hai bạn có', 'nhãn vở']], u: 'nhãn vở', v: '{A} có nhiều hơn, tức là {B} có ít hơn {b} nhãn vở, nên làm phép trừ.' },
    { p: '−', r: 3, kho: 1, t: 'Lúc đầu trong bãi có {b} xe máy. Có thêm một số xe vào bãi thì trong bãi có {a} xe máy.', h: ['đã có thêm', 'xe máy vào bãi'], s: [['trong bãi có tất cả', 'xe máy'], ['lúc đầu trong bãi có', 'xe máy']], u: 'xe', v: 'Lấy số xe lúc sau bớt đi số xe lúc đầu thì được số xe vào thêm, nên làm phép trừ.' },
    { p: '×', t: 'Mỗi đĩa có {a} quả cam. Có {b} đĩa như thế.', h: ['có tất cả', 'quả cam'], s: [['mỗi đĩa có', 'quả cam'], ['có', 'đĩa cam']], u: 'quả', v: '{a} quả được lấy {b} lần, nên làm phép nhân.' },
    { p: '×', t: 'Mỗi ngày {A} đọc {a} trang sách. {A} đọc sách trong {b} ngày.', h: ['{A} đọc được tất cả', 'trang sách'], s: [['mỗi ngày {A} đọc được', 'trang sách'], ['{A} đọc sách trong', 'ngày']], u: 'trang', v: '{a} trang được lấy {b} lần, nên làm phép nhân.' },
    { p: '×', t: 'Mỗi túi gạo nặng {a} kg. Mẹ mua {b} túi như thế.', h: ['mẹ mua tất cả', 'ki-lô-gam gạo'], s: [['mẹ mua', 'túi gạo'], ['mỗi túi nặng', 'ki-lô-gam']], u: 'kg', v: '{a} kg được lấy {b} lần, nên làm phép nhân.' },
    { p: '×', t: 'Mỗi nhóm có {a} bạn. Lớp em có {b} nhóm như thế.', n: function () { return pick([[5, rnd(4, 8)], [2, rnd(8, 10)]]); }, h: ['lớp em có tất cả', 'bạn'], s: [['mỗi nhóm có', 'bạn'], ['lớp em có', 'nhóm']], u: 'bạn', v: '{a} bạn được lấy {b} lần, nên làm phép nhân.' },
    { p: ':', t: 'Cô chia đều {a} cái kẹo cho {b} bạn.', h: ['mỗi bạn được', 'cái kẹo'], s: [['cô có tất cả', 'cái kẹo'], ['cô chia kẹo cho', 'bạn']], u: 'cái', v: 'Chia thành các phần bằng nhau, nên làm phép chia.' },
    { p: ':', t: 'Có {a} bông hoa cắm hết vào các lọ, mỗi lọ {b} bông.', h: ['cắm được', 'lọ hoa'], s: [['mỗi lọ có', 'bông hoa'], ['có tất cả', 'bông hoa']], u: 'lọ', v: 'Cứ {b} bông thành một lọ. Tìm số lọ thì làm phép chia.' },
    { p: ':', t: 'Có {a} bạn xếp thành các hàng, mỗi hàng {b} bạn.', h: ['xếp được', 'hàng'], s: [['mỗi hàng có', 'bạn'], ['có tất cả', 'bạn']], u: 'hàng', v: 'Cứ {b} bạn thành một hàng. Tìm số hàng thì làm phép chia.' },
    { p: ':', t: 'Bác Ba rót hết {a} l dầu vào {b} can, các can có số dầu như nhau.', h: ['mỗi can có', 'lít dầu'], s: [['bác Ba có tất cả', 'lít dầu'], ['bác Ba có', 'cái can']], u: 'l', v: 'Rót đều vào các can là chia đều, nên làm phép chia.' }];
  function tinh(a, b, p) { return p === '+' ? a + b : p === '−' ? a - b : p === '×' ? a * b : a / b; }
  function soBt(T, rg) {   /* rg: 0 phạm vi 20, 1 phạm vi 100, 2 phạm vi 1000 */
    if (T.n && rg) return T.n();
    if (T.p === '×') return [pick([2, 5]), rnd(3, 10)];
    if (T.p === ':') { var n = pick([2, 5]); return [n * rnd(3, 10), n]; }
    if (!rg) return wpNums('20', T.p === '+', 0, true);
    for (;;) { var x = rg === 2 ? (T.p === '+' ? add3(rnd(0, 2)) : sub3(rnd(0, 2))) : (T.p === '+' ? carryAdd2() : borrowSub2()); if (x[1] >= 11 && (T.p === '+' || x[0] - x[1] >= 5) && (!T.gan || Math.min(x[0], x[1]) * 3 > Math.max(x[0], x[1]) * 2) && (!T.mx || x[0] <= T.mx)) return x; }
  }
  /* p: các phép tính cho phép, ví dụ '+−'; kho: 0 đề thường, 1 đề dễ lừa, bỏ trống: cả hai */
  function de(p, rg, kho) {
    var T = pick(BT.filter(function (t) { return p.indexOf(t.p) >= 0 && (!t.r || t.r & (rg || 1)) && (kho == null || !!t.kho === !!kho) && (rg || !t.n); })), x = soBt(T, rg), n = hai(T.t), v = { a: x[0], b: x[1], A: n[0], B: n[1] };
    var cau = function (h) { return ['Hỏi ' + f(h[0], v) + ' bao nhiêu ' + f(h[1], v) + '?', cl(f(h[0], v)) + ' số ' + f(h[1], v) + ' là:']; }, H = cau(T.h), S = T.s.map(cau);
    return { t: f(T.t, v), hoi: H[0], gi: H[1], hs: S.map(function (y) { return y[0]; }), gs: S.map(function (y) { return y[1]; }), a: x[0], b: x[1], r: tinh(x[0], x[1], T.p), p: T.p, u: f(T.u, v), v: f(T.v, v) };
  }
  function dauCua(p) { return /[×:]/.test(p) ? '+−×:' : '+−'; }
  function dung(x) { return x.a + ' ' + x.p + ' ' + x.b + ' = ' + x.r + ' (' + x.u + ')'; }
  function giai(p, rg, kho) { return function () { var x = de(p, rg, kho); return buoc(x.t + ' ' + x.hoi, ['<b>' + x.gi + '</b>', x.a + ' {' + x.p + '} {' + x.b + '} = {' + x.r + '} (' + x.u + ')'], x.v + ' ' + dung(x) + '.', { dau: dauCua(p) }); }; }
  function loiGiai(p, rg, kho) { return function () { var x = de(p, rg, kho); return chon(x.t + ' ' + x.hoi + '<br><b>Câu lời giải nào đúng?</b>', x.gi, x.gs, 'Bài toán hỏi gì thì câu lời giải trả lời đúng điều đó: “' + x.gi + '” Phép tính là ' + dung(x) + '.', { l: 'list' }); }; }
  function cauHoi(p, rg) { return function () { var x = de(p, rg, 0); return chon('“' + x.t + '”<br>Bài toán này giải bằng phép tính <b>' + x.a + ' ' + x.p + ' ' + x.b + '</b>. Câu hỏi nào hợp với bài toán?', x.hoi, x.hs, x.v + ' Câu hỏi đúng: “' + x.hoi + '”', { l: 'list' }); }; }
  function chonPhep(p) { return function () { var x = de(p), S = x.p === '×' ? [x.a + ' + ' + x.b, x.b + ' − ' + x.a, p.indexOf(':') < 0 ? x.a + ' × ' + (x.b + 1) : x.a * x.b + ' : ' + x.a] : [x.a + ' − ' + x.b, x.a + ' + ' + x.b, x.b + ' × ' + x.a]; return chon(x.t + ' ' + x.hoi + '<br><b>Con chọn phép tính đúng.</b>', x.a + ' ' + x.p + ' ' + x.b, S.filter(function (y) { return y.indexOf('−') < 0 || parseInt(y, 10) > +y.split('− ')[1]; }), x.v + ' ' + dung(x) + '.'); }; }
  /* ba bài toán, một bài giải bằng phép tính cho trước */
  function baiNao(p, rg) { return function () {
    var g = pick(p.split('')), Q = [], n = 0; while (Q.length < 3 && n++ < 200) { var x = de(Q.length ? p.replace(g, '') : g, rg); if (!Q.some(function (y) { return y.t.replace(/\d+/g, '') === x.t.replace(/\d+/g, ''); })) Q.push(x); }
    var ten = { '+': 'phép cộng', '−': 'phép trừ', '×': 'phép nhân', ':': 'phép chia' };
    return chon('Bài toán nào giải bằng <b>' + ten[g] + '</b>?', Q[0].t + ' ' + Q[0].hoi, [Q[1].t + ' ' + Q[1].hoi, Q[2].t + ' ' + Q[2].hoi], Q[0].v + ' ' + dung(Q[0]) + '.', { l: 'list' }); }; }
  /* tìm chỗ sai trong bài giải của bạn */
  function choSai(p, rg) { return function () {
    var x = de(p, rg, 0), k = rnd(0, 3), nm = pick(NAMES), g = x.gi, ph = x.p, r = x.r; if (k === 0) g = x.gs[0]; if (k === 1) { ph = x.p === '+' ? '−' : '+'; if (ph === '−' && x.a <= x.b || ph === '+' && x.a + x.b > (rg === 2 ? 1000 : 100)) return choSai(p, rg)(); r = tinh(x.a, x.b, ph); } if (k === 2) r = x.r + (x.r > 20 && (Math.random() < 0.6 || x.r + 10 > (rg === 2 ? 1000 : 100)) ? -10 : 10);
    var L = ['Câu lời giải', 'Dấu của phép tính', 'Kết quả tính', 'Không sai chỗ nào'], E = ['Câu lời giải phải là: “' + x.gi + '”', x.v, 'Tính lại: ' + x.a + ' ' + x.p + ' ' + x.b + ' = ' + x.r + '.', 'Câu lời giải, phép tính và kết quả đều đúng.'];
    return thu(x.t + ' ' + x.hoi + '<br>Bài giải của ' + nm + ' <b>sai ở đâu</b>?', L, k, E[k] + (k < 3 ? ' Bài giải đúng: ' + dung(x) + '.' : ''), { v: '<div class="st-line" style="display:inline-block;font-size:21px;line-height:1.7;border:2px dashed currentColor;padding:10px 18px">' + g + '<br>' + x.a + ' ' + ph + ' ' + x.b + ' = ' + r + ' (' + x.u + ')<br>Đáp số: ' + r + ' ' + x.u + '</div>', k: x.a + '_' + x.b }); }; }
  /* đề thừa một số */
  var THUA = [
    { p: '−', t: 'Thư viện có {a} quyển truyện và {c} tờ báo. Các bạn đã mượn {b} quyển truyện.', h: 'Hỏi thư viện còn lại bao nhiêu quyển truyện?', g: 'Thư viện còn lại số quyển truyện là:', u: 'quyển', k: 'Số tờ báo không dùng tới.' },
    { p: '−', mx: 320, t: 'Cuốn truyện có {a} trang và {c} bức tranh. {A} đã đọc được {b} trang.', h: 'Hỏi {A} còn phải đọc bao nhiêu trang?', g: '{A} còn phải đọc số trang là:', u: 'trang', k: 'Số bức tranh không dùng tới.' },
    { p: '+', t: 'Cửa hàng có {a} quyển vở và {c} cái bút. Cửa hàng nhập thêm {b} quyển vở.', h: 'Hỏi cửa hàng có tất cả bao nhiêu quyển vở?', g: 'Cửa hàng có tất cả số quyển vở là:', u: 'quyển', k: 'Số cái bút không dùng tới.' },
    { p: '+', t: 'Trang trại có {a} con gà, {b} con vịt và {c} cây cam.', h: 'Hỏi trang trại có tất cả bao nhiêu con gà và vịt?', g: 'Trang trại có tất cả số con gà và vịt là:', u: 'con', k: 'Số cây cam không dùng tới.' }];
  function deThua(rg) { return function () { var T = pick(THUA), x = soBt({ p: T.p, mx: T.mx }, rg), c, v = { a: x[0], b: x[1], A: hai(T.t)[0] }; do { c = rg === 2 ? rnd(12, 99) : rnd(11, 40); } while (c === x[0] || c === x[1]); v.c = c; var r = tinh(x[0], x[1], T.p);
    return buoc(f(T.t, v) + ' ' + f(T.h, v), ['<b>' + f(T.g, v) + '</b>', '{' + x[0] + '} {' + T.p + '} {' + x[1] + '} = {' + r + '} (' + T.u + ')'].map(function (s) { return T.p === '+' ? s.replace(/^\{(\d+)\}/, '$1') : s; }), T.k + ' ' + x[0] + ' ' + T.p + ' ' + x[1] + ' = ' + r + ' (' + T.u + ').', { dau: '+−' }); }; }
  /* đề thiếu một số */
  function deThieu() { var n = hai(), a = rnd(15, 60), k = pick([2, 5]), T = pick([
    [n[0] + ' có ' + a + ' viên bi. ' + n[0] + ' cho ' + n[1] + ' một số viên bi. Hỏi ' + n[0] + ' còn lại bao nhiêu viên bi?', n[0] + ' cho ' + n[1] + ' bao nhiêu viên bi', ['Lúc đầu ' + n[0] + ' có bao nhiêu viên bi', n[1] + ' học lớp mấy'], 'Phải biết số bi đã cho thì mới trừ được.'],
    ['Mỗi hộp có ' + k + ' cái bánh. Hỏi có tất cả bao nhiêu cái bánh?', 'Có mấy hộp bánh', ['Mỗi hộp có mấy cái bánh', 'Hộp bánh màu gì'], 'Phải biết số hộp thì mới nhân được.'],
    ['Buổi sáng cửa hàng bán được ' + a + ' kg gạo. Buổi chiều bán được nhiều hơn buổi sáng. Hỏi buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?', 'Buổi chiều bán nhiều hơn buổi sáng bao nhiêu ki-lô-gam', ['Buổi sáng bán được bao nhiêu ki-lô-gam', 'Cửa hàng mở cửa bán buổi chiều lúc mấy giờ'], 'Phải biết nhiều hơn bao nhiêu thì mới cộng được.'],
    ['Có ' + k * rnd(3, 9) + ' quả cam xếp đều vào các đĩa. Hỏi mỗi đĩa có mấy quả cam?', 'Có mấy cái đĩa', ['Có bao nhiêu quả cam', 'Cam ngọt hay chua'], 'Phải biết có mấy đĩa thì mới chia đều được.'],
    ['Lớp 2A có ' + rnd(30, 42) + ' bạn. Hỏi lớp 2A nhiều hơn lớp 2B bao nhiêu bạn?', 'Lớp 2B có bao nhiêu bạn', ['Lớp 2A có bao nhiêu bạn', 'Lớp 2A học ở tầng mấy'], 'Phải biết số bạn của cả hai lớp thì mới so sánh được.']]);
    return chon('“' + T[0] + '”<br>Bài toán này <b>còn thiếu</b> điều gì nên chưa giải được?', T[1], T[2], T[3], { l: 'list' }); }
  /* hai bước tính: con tự chọn dấu ở cả hai bước */
  function haiBuoc(rg) { return function () {
    var n = hai(), k = rnd(0, 3), a, b, c, m, r, S, M = rg === 2 ? 999 : 100, lo = rg === 2 ? 101 : 14, g = 0;
    do { a = rg === 2 ? rnd(120, 480) : rnd(18, 46); b = rg === 2 ? rnd(15, 240) : rnd(6, 28); c = rg === 2 ? rnd(15, 240) : rnd(5, 25);
      S = [['+', '+', a], ['−', '+', a], ['−', '−', 0], ['+', '−', 0]][k]; m = tinh(a, b, S[0]); r = S[2] ? a + m : tinh(m, c, S[1]);
    } while (g++ < 900 && (m < lo || r < 5 || m > M || r > M || nho(a, b, S[0]) > 1 || (S[2] ? nho(a, m, '+') : nho(m, c, S[1])) > 1));
    var T = [
      ['Buổi sáng cửa hàng bán được ' + a + ' kg gạo. Buổi chiều bán được nhiều hơn buổi sáng ' + b + ' kg gạo. Hỏi cả ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?', 'Buổi chiều bán được: ', 'Cả ngày bán được: ', 'kg', 'Tìm số gạo buổi chiều trước, rồi cộng với buổi sáng.'],
      ['Khối Hai trồng được ' + a + ' cây hoa. Khối Một trồng được ít hơn khối Hai ' + b + ' cây hoa. Hỏi cả hai khối trồng được bao nhiêu cây hoa?', 'Khối Một trồng được: ', 'Cả hai khối trồng được: ', 'cây', 'Tìm số cây của khối Một trước, rồi cộng với khối Hai.'],
      ['Thư viện có ' + a + ' quyển truyện. Buổi sáng cho mượn ' + b + ' quyển, buổi chiều cho mượn ' + c + ' quyển. Hỏi thư viện còn lại bao nhiêu quyển truyện?', 'Sau buổi sáng còn: ', 'Sau buổi chiều còn: ', 'quyển', 'Bớt đi hai lần thì trừ hai lần.'],
      rg === 2 ? ['Cửa hàng có ' + a + ' quyển vở. Cô nhập thêm ' + b + ' quyển vở, rồi bán đi ' + c + ' quyển vở. Hỏi cửa hàng còn lại bao nhiêu quyển vở?', 'Sau khi nhập thêm, cửa hàng có: ', 'Sau khi bán, còn: ', 'quyển', 'Nhập thêm thì cộng, bán đi thì trừ.'] : [n[0] + ' có ' + a + ' con tem. Bố cho thêm ' + b + ' con tem. ' + n[0] + ' tặng ' + n[1] + ' ' + c + ' con tem. Hỏi ' + n[0] + ' còn lại bao nhiêu con tem?', 'Sau khi bố cho, ' + n[0] + ' có: ', 'Sau khi tặng bạn, còn: ', 'con', 'Được cho thêm thì cộng, tặng bạn thì trừ.']][k];
    return buoc(T[0], [T[1] + a + ' {' + S[0] + '} {' + b + '} = {' + m + '} (' + T[3] + ')', T[2] + (S[2] || '{' + m + '}') + ' {' + S[1] + '} {' + (S[2] ? m : c) + '} = {' + r + '} (' + T[3] + ')'], T[4] + ' ' + a + ' ' + S[0] + ' ' + b + ' = ' + m + '; ' + (S[2] || m) + ' ' + S[1] + ' ' + (S[2] ? m : c) + ' = ' + r + ' (' + T[3] + ').', { dau: '+−' }); }; }

  /* ---------- 👀 ước lượng theo nhóm chục ---------- */
  var DV = [['⭐', 'ngôi sao'], ['🍓', 'quả dâu'], ['🐞', 'con bọ rùa'], ['🍬', 'cái kẹo'], ['🌼', 'bông hoa'], ['🐟', 'con cá']];
  function uocChuc(lo, hi) { return function () { var k = rnd(lo || 2, hi || 6), n = k * 10 + rnd(-2, 2), x = pick(DV), S = shuffle([k - 2, k - 3, k - 4, k + 2, k + 3, k + 4].filter(function (y) { return y > 0; })).slice(0, 2);
    return chon('Trong khung đỏ có 1 chục ' + x[1] + '. Không cần đếm từng cái, con ước lượng xem cả hình có khoảng mấy chục ' + x[1] + '?', 'Khoảng ' + k + ' chục', S.map(function (y) { return 'Khoảng ' + y + ' chục'; }), 'Nhìn khung đỏ là 1 chục, cả hình có khoảng ' + k + ' phần như thế, nên có khoảng ' + k + ' chục ' + x[1] + '. Đếm kĩ thì được ' + n + '.', { v: chucSVG(n, x[0]), k: n + x[0] }); }; }

  /* ---------- Toán · Bài 46. Khối trụ, khối cầu ---------- */
  function hang(L, px) { return '<div class="groups">' + L.map(function (k) { return k === '?' ? '<div style="width:' + px + 'px;height:' + px + 'px;border:3px dashed #E63946;border-radius:16px;display:grid;place-items:center;font-size:32px;font-weight:800;color:#E63946">?</div>' : solidSVG(k, px); }).join('') + '</div>'; }
  function tenK(k) { return SOLID[k].toLowerCase(); }
  function m46_quy(n) { return function () { var ks = shuffle(['cau', 'tru', 'lp', 'hcn']), u = n === 2 ? [ks[0], ks[1]] : pick([[ks[0], ks[0], ks[1]], [ks[0], ks[1], ks[2]], [ks[0], ks[1], ks[1]]]), dai = n === 2 ? 5 : 7, L = Array.from({ length: dai }, function (_, i) { return u[i % u.length]; }), kq = u[dai % u.length];
    return chon('Các khối xếp theo quy luật. Khối ở ô <b>?</b> là khối gì?', SOLID[kq], ['cau', 'tru', 'lp', 'hcn'].filter(function (k) { return k !== kq; }).map(function (k) { return SOLID[k]; }), 'Các khối lặp lại theo nhóm: ' + u.map(tenK).join(', ') + '. Vậy tiếp theo là ' + tenK(kq) + '.', { v: hang(L.concat('?'), 62), k: L.join('') }); }; }
  function m46_khong() { var g = pick(['cau', 'tru']), t = function (o) { return o[2] + ' ' + o[0]; }, X = sample(OBJ_SOLID.filter(function (o) { return o[1] === g; }), 2), Y = sample(OBJ_SOLID.filter(function (o) { return o[1] !== g; }), 2);
    return nhieu('Những đồ vật nào <b>không</b> có dạng ' + tenK(g) + '?', Y.map(t), X.map(t), Y.map(function (o) { return o[0] + ' có dạng ' + tenK(o[1]); }).join('. ') + '. Hai đồ vật còn lại có dạng ' + tenK(g) + '.'); }
  function m46_lan() { var B, C, t = pick([['Đồ vật nào lăn được về mọi phía?', C = pick(['Viên bi', 'Quả bóng đá', 'Quả bóng rổ', 'Quả bóng ten-nít']), [pick(['Lon sữa', 'Cục pin', 'Cái trống']), 'Hộp quà', 'Con xúc xắc'], C + ' là khối cầu, tròn mọi phía nên lăn đi đâu cũng được.'], ['Đồ vật nào vừa đặt đứng được trên bàn, vừa lăn được khi nằm?', B = pick(['Lon sữa', 'Cục pin', 'Cái trống', 'Cuộn giấy']), ['Viên bi', 'Hộp quà', 'Quả bóng'], B + ' là khối trụ: có hai mặt tròn phẳng để đứng, nằm xuống thì lăn được.'], ['Khối nào có hai mặt là hình tròn?', 'Khối trụ', ['Khối cầu', 'Khối lập phương', 'Khối hộp chữ nhật'], 'Khối trụ có hai mặt đáy là hình tròn. Khối cầu không có mặt phẳng nào.'], ['Khối nào <b>không</b> lăn được?', 'Khối lập phương', ['Khối trụ', 'Khối cầu'], 'Khối lập phương chỉ có các mặt phẳng nên không lăn được.']]);
    return chon(t[0], t[1], t[2], t[3]); }
  function m46_dem() { var a = rnd(3, 6), b = rnd(1, a - 1), c = rnd(1, 3), g = Math.random() < 0.5, A = g ? 'cau' : 'tru', B = g ? 'tru' : 'cau', L = shuffle([].concat(Array(a).fill(A), Array(b).fill(B), Array(c).fill(pick(['lp', 'hcn']))));
    return so(cl(tenK(A)) + ' nhiều hơn ' + tenK(B) + ' mấy khối?', a - b, 'khối', 'Đếm từng loại: có ' + a + ' ' + tenK(A) + ' và ' + b + ' ' + tenK(B) + '. ' + a + ' − ' + b + ' = ' + (a - b) + '.', hang(L, 66)); }
  function m46_robot() { var a = rnd(2, 4), b = rnd(1, 3);
    return so('Rô-bốt có đầu là 1 khối cầu, thân là 1 khối lập phương. Mỗi tay ghép từ ' + a + ' khối trụ, mỗi chân ghép từ ' + b + ' khối trụ. Rô-bốt có 2 tay và 2 chân. Hỏi có tất cả bao nhiêu khối trụ?', 2 * a + 2 * b, 'khối', 'Hai tay: ' + a + ' + ' + a + ' = ' + 2 * a + ' khối. Hai chân: ' + b + ' + ' + b + ' = ' + 2 * b + ' khối. Tất cả: ' + 2 * a + ' + ' + 2 * b + ' = ' + (2 * a + 2 * b) + ' khối trụ.'); }
  function m46_thu() { var ks = shuffle(['cau', 'tru', 'lp']), u = pick([[ks[0], ks[1]], [ks[0], ks[0], ks[1]], [ks[0], ks[1], ks[2]]]), n = rnd(9, 12), kq = u[(n - 1) % u.length], L = Array.from({ length: 6 }, function (_, i) { return u[i % u.length]; });
    return chon('Cứ xếp tiếp như thế này thì khối <b>thứ ' + n + '</b> là khối gì?', SOLID[kq], ['cau', 'tru', 'lp', 'hcn'].filter(function (k) { return k !== kq; }).map(function (k) { return SOLID[k]; }), 'Cứ ' + u.length + ' khối thì lặp lại. Con đếm tiếp đến khối thứ ' + n + ' thì được ' + tenK(kq) + '.', { v: hang(L, 66), k: n + L.join('') }); }
  D.t46 = { 2: [m46_quy(2), m46_khong, m46_lan, m46_dem], 3: [m46_quy(3), m46_robot, m46_thu, m46_dem] };
  if (D.t47) { D.t47[2].push(m46_quy(2), m46_khong, m46_dem); D.t47[3].push(m46_quy(3), m46_thu); }

  /* ---------- Toán · Bài 48. Đơn vị, chục, trăm, nghìn ---------- */
  var DUNG = [['cái bánh', 'thùng', 'hộp'], ['chiếc bút chì', 'thùng', 'hộp'], ['que tính', 'túi', 'bó'], ['quả trứng', 'thùng', 'khay'], ['tờ giấy', 'gói', 'tập']];
  function m48_doi() { var k = rnd(2, 9), t = pick([[k + ' trăm', 'chục', k * 10, '1 trăm = 10 chục, nên ' + k + ' trăm = ' + k * 10 + ' chục.'], [k * 10 + ' chục', 'trăm', k, '10 chục = 1 trăm, nên ' + k * 10 + ' chục = ' + k + ' trăm.'], [k + ' chục', 'đơn vị', k * 10, '1 chục = 10 đơn vị, nên ' + k + ' chục = ' + k * 10 + ' đơn vị.'], [k * 10 + ' đơn vị', 'chục', k, '10 đơn vị = 1 chục, nên ' + k * 10 + ' đơn vị = ' + k + ' chục.'], [k + ' trăm', 'đơn vị', k * 100, '1 trăm = 100 đơn vị, nên ' + k + ' trăm = ' + k * 100 + ' đơn vị.']]);
    return so('Số? <b>' + t[0] + ' = <span class="blank">?</span> ' + t[1] + '</b>', t[2], t[1], t[3]); }
  function m48_gom() { var h = rnd(1, 6), t = rnd(1, 9), x = pick(DUNG);
    return so('Mỗi ' + x[1] + ' có 100 ' + x[0] + ', mỗi ' + x[2] + ' có 10 ' + x[0] + '. Hỏi ' + h + ' ' + x[1] + ' và ' + t + ' ' + x[2] + ' có tất cả bao nhiêu ' + x[0] + '?', h * 100 + t * 10, '', h + ' ' + x[1] + ' là ' + h + ' trăm, ' + t + ' ' + x[2] + ' là ' + t + ' chục. Tất cả có ' + (h * 100 + t * 10) + ' ' + x[0] + '.'); }
  function m48_so() { var h = rnd(2, 5), t = h * 10 + pick([-8, -5, 5, 8, 0]), c = t > h * 10 ? '<' : t < h * 10 ? '>' : '=';
    return dauSo(h + ' trăm', t + ' chục', c, h + ' trăm = ' + h * 10 + ' chục. So sánh ' + h * 10 + ' chục với ' + t + ' chục: điền dấu ' + c + '.'); }
  function m48_nhin() { var h = rnd(1, 4), t = rnd(1, 9), u = rnd(1, 9);
    return buoc('Con nhìn hình rồi điền số vào ô trống:', ['Có {' + h + '} trăm, {' + t + '} chục và {' + u + '} đơn vị.', 'Tất cả có {' + (h * 100 + t * 10 + u) + '} ô vuông.'], h + ' tấm là ' + h * 100 + ', ' + t + ' thanh là ' + t * 10 + ', thêm ' + u + ' ô lẻ: ' + (h * 100 + t * 10 + u) + ' ô vuông.', { v: blocksSVG(h, t, u) }); }
  function m48_dong() { var t = rnd(11, 29), h = Math.floor(t / 10), r = t % 10; if (!r) return m48_dong(); var x = pick(DUNG);
    return buoc('Có ' + t + ' ' + x[2] + ', mỗi ' + x[2] + ' có 10 ' + x[0] + '. Cứ 10 ' + x[2] + ' xếp đầy 1 ' + x[1] + '. Con điền vào ô trống:', ['Xếp đầy được {' + h + '} ' + x[1] + ', còn thừa {' + r + '} ' + x[2] + '.', 'Tất cả có {' + t * 10 + '} ' + x[0] + '.'], '10 ' + x[2] + ' là 1 trăm. ' + t + ' chục gồm ' + h + ' trăm và ' + r + ' chục, tức là ' + t * 10 + '.'); }
  function m48_them() { var k = rnd(3, 9), t = pick([['Có ' + k + ' chục que tính. Cần thêm mấy chục que nữa thì đủ 1 trăm que?', 'chục', '1 trăm = 10 chục. 10 − ' + k + ' = ' + (10 - k) + ' (chục).'], ['Cô giáo cần 1000 tờ giấy. Cô đã có ' + k + ' gói, mỗi gói 100 tờ. Cô cần thêm mấy gói nữa?', 'gói', '1000 = 10 trăm, tức là 10 gói. 10 − ' + k + ' = ' + (10 - k) + ' (gói).']]);
    return so(t[0], 10 - k, t[1], t[2]); }
  function m48_bo() { var h = rnd(1, 5), t = rnd(1, 9), x = pick(DUNG);
    return so('Có ' + h + ' trăm và ' + t + ' chục ' + x[0] + '. Xếp vào mỗi ' + x[2] + ' 10 ' + x[0] + ' thì được bao nhiêu ' + x[2] + '?', h * 10 + t, x[2], h + ' trăm là ' + h * 10 + ' chục. Thêm ' + t + ' chục thành ' + (h * 10 + t) + ' chục, xếp được ' + (h * 10 + t) + ' ' + x[2] + '.'); }
  function m48_ai() { var n = hai(), h = rnd(2, 4), t = h * 10 + pick([-3, 3, 6, -6]), x = pick(DUNG), A = t > h * 10 ? n[1] : n[0];
    return chon(n[0] + ' có ' + h + ' trăm ' + x[0] + '. ' + n[1] + ' có ' + t + ' chục ' + x[0] + '. Ai có nhiều hơn?', A, [A === n[0] ? n[1] : n[0], 'Hai bạn có bằng nhau'], h + ' trăm = ' + h * 10 + ' chục. ' + Math.max(h * 10, t) + ' chục nhiều hơn ' + Math.min(h * 10, t) + ' chục nên ' + A + ' có nhiều hơn.'); }
  D.t48 = { 2: [m48_doi, m48_gom, m48_so, m48_nhin, uocChuc(2, 6)], 3: [m48_dong, m48_them, m48_bo, m48_ai, uocChuc(4, 7)] };

  /* ---------- Toán · Bài 49. Các số tròn trăm, tròn chục ---------- */
  function m49_day() { var tr = Math.random() < 0.4, d = tr ? 100 : 10, xu = Math.random() < 0.4, s = tr ? rnd(1, 5) * 100 : rnd(11, 90) * 10, L = Array.from({ length: 5 }, function (_, i) { return s + i * d; }), i = rnd(1, 4); if (xu) L.reverse();
    return so('Tìm quy luật rồi điền số vào ô trống: <b>' + L.map(function (x, k) { return k === i ? '<span class="blank">?</span>' : x; }).join(', ') + '</b>', L[i], '', 'Mỗi số ' + (xu ? 'bớt' : 'thêm') + ' ' + d + ' thì được số đứng sau: ' + L.join(', ') + '.'); }
  function m49_giua() { var tr = Math.random() < 0.5, x = tr ? rnd(2, 9) * 100 : rnd(12, 98) * 10, d = tr ? 100 : 10;
    return so('Số tròn ' + (tr ? 'trăm' : 'chục') + ' nào lớn hơn <b>' + (x - d) + '</b> và bé hơn <b>' + (x + d) + '</b>?', x, '', 'Các số tròn ' + (tr ? 'trăm' : 'chục') + ' liên tiếp: ' + (x - d) + ', ' + x + ', ' + (x + d) + '. Số ở giữa là ' + x + '.'); }
  function m49_thung() { var h = rnd(2, 9), t = rnd(1, 9), x = pick(DUNG);
    return buoc('Mỗi ' + x[1] + ' có 100 ' + x[0] + ', mỗi ' + x[2] + ' có 10 ' + x[0] + '. Rô-bốt cần lấy đúng <b>' + (h * 100 + t * 10) + '</b> ' + x[0] + ' và lấy ít lượt nhất. Con điền vào ô trống:', ['Rô-bốt lấy {' + h + '} ' + x[1] + ' và {' + t + '} ' + x[2] + '.'], (h * 100 + t * 10) + ' gồm ' + h + ' trăm và ' + t + ' chục, nên lấy ' + h + ' ' + x[1] + ' và ' + t + ' ' + x[2] + '.'); }
  function m49_chon() { var h = rnd(1, 9), t = rnd(1, 9), tr = Math.random() < 0.5, D3 = tr ? [h * 100, (h % 9 + 1) * 100] : [h * 100 + t * 10, (h % 9 + 1) * 100 + (t % 9 + 1) * 10], S = tr ? [h * 100 + t * 10, h * 100 + t, 10 * h + t] : [h * 100 + t, h * 100 + t * 10 + rnd(1, 9), (h % 9 + 1) * 100 + t];
    return nhieu('Những số nào là số tròn ' + (tr ? 'trăm' : 'chục') + '?', D3.map(String), S.map(String), tr ? 'Số tròn trăm có hai chữ số 0 ở cuối: ' + D3.join(', ') + '.' : 'Số tròn chục có chữ số 0 ở cuối: ' + D3.join(', ') + '.'); }
  function m49_dem() { var tr = Math.random() < 0.4, d = tr ? 100 : 10, a = tr ? rnd(1, 4) * 100 : rnd(12, 88) * 10, k = rnd(3, 5), b = a + d * (k + 1), L = Array.from({ length: k }, function (_, i) { return a + d * (i + 1); });
    return so('Có mấy số tròn ' + (tr ? 'trăm' : 'chục') + ' lớn hơn <b>' + a + '</b> và bé hơn <b>' + b + '</b>?', k, 'số', 'Đó là các số: ' + L.join(', ') + '. Có ' + k + ' số.'); }
  function m49_dac() { var x = rnd(2, 9), t = pick([['Số tròn chục lớn nhất bé hơn ' + x * 100, x * 100 - 10, 'Lùi 1 chục từ ' + x * 100 + ' thì được ' + (x * 100 - 10) + '.'], ['Số tròn chục bé nhất lớn hơn ' + x * 100, x * 100 + 10, 'Thêm 1 chục vào ' + x * 100 + ' thì được ' + (x * 100 + 10) + '.'], ['Số tròn chục lớn nhất có ba chữ số', 990, 'Sau 990 là 1000, số này có bốn chữ số.'], ['Số tròn trăm lớn nhất có ba chữ số', 900, 'Sau 900 là 1000, số này có bốn chữ số.'], ['Số tròn chục bé nhất có ba chữ số', 100, 'Số 100 là số bé nhất có ba chữ số và cũng là số tròn chục.'], ['Số tròn trăm bé nhất lớn hơn ' + (x * 100 - pick([30, 50, 70])), x * 100, 'Đi tiếp theo từng chục thì gặp ' + x * 100 + ' đầu tiên.']]);
    return so(t[0] + ' là số nào?', t[1], '', t[2]); }
  function m49_ech() { var s = rnd(11, 40) * 10, a = rnd(2, 4), b = rnd(2, 4), m = s + a * 10, r = m + b * 100;
    return buoc('Chú ếch ngồi ở số ' + s + '. Ếch nhảy ' + a + ' bước ngắn, mỗi bước thêm 10, rồi nhảy ' + b + ' bước dài, mỗi bước thêm 100. Con điền vào ô trống:', ['Sau ' + a + ' bước ngắn, ếch ở số {' + m + '}.', 'Sau ' + b + ' bước dài nữa, ếch ở số {' + r + '}.'], 'Thêm ' + a + ' chục: ' + s + ' + ' + a * 10 + ' = ' + m + '. Thêm ' + b + ' trăm: ' + m + ' + ' + b * 100 + ' = ' + r + '.'); }
  function m49_do() { var h = rnd(1, 6), k = rnd(1, 9 - h), l = Math.random() < 0.5, a = l ? h + k : h, b = l ? h : h + k;
    return so('Tôi là số tròn chục có ba chữ số. Chữ số hàng trăm là ' + a + '. Chữ số hàng chục ' + (l ? 'kém' : 'hơn') + ' chữ số hàng trăm ' + k + ' đơn vị. Tôi là số nào?', a * 100 + b * 10, '', 'Hàng chục: ' + a + (l ? ' − ' : ' + ') + k + ' = ' + b + '. Số tròn chục có hàng đơn vị là 0. Số đó là ' + (a * 100 + b * 10) + '.'); }
  D.t49 = { 2: [m49_day, m49_giua, m49_thung, m49_chon, m48_doi], 3: [m49_dem, m49_dac, m49_ech, m49_do, m48_dong] };

  /* ---------- Toán · Bài 50. So sánh các số tròn trăm, tròn chục ---------- */
  function m50_dau() { var L = []; while (L.length < 3 || !(L[0][2] === L[0][1]) && (L[0][2] > L[0][1]) === (L[1][2] > L[1][1]) && (L[1][2] > L[1][1]) === (L[2][2] > L[2][1])) { if (L.length > 2) L = []; var h = rnd(2, 8), t = rnd(1, 9), a = h * 100 + t * 10, b = pick([a, a - 10, a + 10, (h - 1) * 100 + 90, h * 100, t * 100 + h * 10]); if (b < 990 && !L.some(function (x) { return x[2] === a; })) L.push([h + ' trăm ' + t + ' chục', b, a]); }
    return baDau(L.map(function (x) { return [x[0], x[1], x[2], x[1], x[0] + ' là ' + x[2] + ', ' + soVoi(x[2], x[1]) + '.']; })); }
  function m50_truong() { var L = sample([45, 54, 48, 58, 40, 50, 49, 52], 3).map(function (x) { return x * 10; }), N = sample(['Hòa Bình', 'Kim Đồng', 'Hoa Sen', 'Ban Mai'], 3), mx = Math.random() < 0.5, k = L.indexOf(Math[mx ? 'max' : 'min'].apply(null, L));
    return chon('Trường ' + N[0] + ' có ' + L[0] + ' học sinh, trường ' + N[1] + ' có ' + L[1] + ' học sinh, trường ' + N[2] + ' có ' + L[2] + ' học sinh. Trường nào có <b>' + (mx ? 'nhiều' : 'ít') + '</b> học sinh nhất?', 'Trường ' + N[k], N.filter(function (_, i) { return i !== k; }).map(function (x) { return 'Trường ' + x; }), 'So sánh ' + L.join(', ') + ': số ' + (mx ? 'lớn' : 'bé') + ' nhất là ' + L[k] + '.'); }
  function m50_giua() { var x = rnd(13, 97) * 10;
    return so('Tìm số tròn chục <b>lớn hơn ' + (x - 10) + '</b> và <b>bé hơn ' + (x + 10) + '</b>:', x, '', 'Đếm thêm 10: ' + (x - 10) + ', ' + x + ', ' + (x + 10) + '. Số tròn chục ở giữa là ' + x + '.'); }
  function m50_xep() { var h = rnd(1, 8), L = uniq([h * 100 + rnd(1, 4) * 10, h * 100 + rnd(5, 9) * 10, (h + 1) * 100, h * 100]); if (Math.random() < 0.5) return sortQ(L, false, 'm50g'); return sortQ(L, true, 'm50t'); }
  function m50_chu() { var h = rnd(2, 8), t = rnd(2, 7), lon = Math.random() < 0.5, D1 = [], S = []; for (var i = 0; i < 10; i++) ((lon ? i > t : i < t) ? D1 : S).push(i);
    var d = sample(D1, Math.min(2, D1.length)), s = sample(S, 4 - d.length + 1).slice(0, 3);
    return nhieu('Chữ số nào điền được vào ô trống? <span class="cmp">' + h + '<span class="blank">?</span>0 ' + (lon ? '&gt;' : '&lt;') + ' ' + (h * 100 + t * 10) + '</span>', d.map(String), s.map(String), 'Hàng trăm bằng nhau nên so hàng chục: cần chữ số ' + (lon ? 'lớn' : 'bé') + ' hơn ' + t + '. Trong các ô có ' + d.slice().sort().join(', ') + '.'); }
  function m50_the() { var a = rnd(1, 8), b = rnd(a + 1, 9), lon = Math.random() < 0.5;
    return so('Dùng cả ba thẻ số ' + shuffle([a, b, 0]).join(', ') + ' để lập số tròn chục có ba chữ số. Số <b>' + (lon ? 'lớn' : 'bé') + ' nhất</b> lập được là số nào?', (lon ? b * 100 + a * 10 : a * 100 + b * 10), '', 'Số tròn chục có thẻ 0 ở cuối. Lập được ' + a + b + '0 và ' + b + a + '0. Số ' + (lon ? 'lớn' : 'bé') + ' nhất là ' + (lon ? '' + b + a + '0' : '' + a + b + '0') + '.'); }
  function m50_suy() { var L = sample([25, 52, 32, 23, 35, 53, 20, 50], 3).map(function (x) { return x * 10; }).sort(function (x, y) { return x - y; }), n = sample(NAMES, 3);
    var k = rnd(0, 2), z = [L[1], L[0], L[2]][k]; return so('Ba bạn ' + n[0] + ', ' + n[1] + ', ' + n[2] + ' nhặt được ' + shuffle(L).join(', ') + ' vỏ ốc (chưa biết số nào của bạn nào). ' + n[0] + ' nhặt nhiều hơn ' + n[1] + ' nhưng ít hơn ' + n[2] + '. Hỏi ' + n[k] + ' nhặt được bao nhiêu vỏ ốc?', z, 'vỏ ốc', n[1] + ' ít nhất, ' + n[0] + ' ở giữa, ' + n[2] + ' nhiều nhất. Xếp từ bé đến lớn: ' + L.join(', ') + '. Vậy ' + n[k] + ' nhặt được ' + z + '.'); }
  D.t50 = { 2: [m50_dau, m50_truong, m50_giua, m50_xep, m48_so], 3: [m50_chu, m50_the, m50_suy, m49_dem, m49_dac] };

  /* ---------- Toán · Bài 51. Số có ba chữ số ---------- */
  function m51_ke() { var x = pick([rnd(2, 9) * 100, rnd(2, 9) * 100 - 1, rnd(11, 98) * 10, rnd(11, 98) * 10 - 1, rnd(101, 998)]), sau = Math.random() < 0.5;
    return so('Số liền ' + (sau ? 'sau' : 'trước') + ' của <b>' + x + '</b> là số nào?', sau ? x + 1 : x - 1, '', sau ? 'Thêm 1: ' + x + ' + 1 = ' + (x + 1) + '.' : 'Bớt 1: ' + x + ' − 1 = ' + (x - 1) + '.'); }
  function m51_day() { var x = pick([rnd(2, 9) * 100, rnd(11, 98) * 10]) - rnd(1, 3), L = [0, 1, 2, 3, 4].map(function (i) { return x + i; }), i = rnd(1, 4);
    return so('Điền số còn thiếu: <b>' + L.map(function (y, k) { return k === i ? '<span class="blank">?</span>' : y; }).join(', ') + '</b>', L[i], '', 'Các số liên tiếp, mỗi số thêm 1: ' + L.join(', ') + '.'); }
  function m51_khuyet() { var h = rnd(1, 9), k = rnd(1, 9), t = pick([[h + ' trăm và ' + k + ' đơn vị', h * 100 + k, 'Không có chục nào nên viết 0 ở hàng chục: '], [h + ' trăm và ' + k + ' chục', h * 100 + k * 10, 'Không có đơn vị lẻ nên viết 0 ở hàng đơn vị: '], [k + ' đơn vị, ' + h + ' trăm và ' + (10 - k) + ' chục', h * 100 + (10 - k) * 10 + k, 'Viết theo thứ tự trăm, chục, đơn vị: ']]);
    return so('Số gồm <b>' + t[0] + '</b> viết là số nào?', t[1], '', t[2] + t[1] + '.'); }
  function m51_doc() { var a = rnd(1, 9), b = rnd(1, 9); if (a === b) return m51_doc(); var n = pick([a * 100 + b, a * 100 + b * 10, a * 100 + 10 + b]), T = shuffle(['An', 'Bình', 'Chi']), L = [n].concat(uniq([a * 100 + b, a * 100 + b * 10, a * 100 + 10 + b, a * 10 + b].filter(function (x) { return x !== n; })).slice(0, 2)).map(function (x, i) { return T[i] + ': “' + words(x) + '”'; });
    return chon('Bạn nào đọc đúng số <b>' + n + '</b>?', L[0], L.slice(1), n + ' gồm ' + Math.floor(n / 100) + ' trăm, ' + Math.floor(n / 10) % 10 + ' chục, ' + n % 10 + ' đơn vị, đọc là “' + words(n) + '”.', { l: 'list' }); }
  function m51_hang() { var h = rnd(1, 9), t = rnd(0, 9), u = rnd(0, 9); if (h === t || t === u || h === u) return m51_hang(); var n = h * 100 + t * 10 + u, i = rnd(0, 2), c = [h, t, u][i];
    return thu('Trong số <b>' + n + '</b>, chữ số <b>' + c + '</b> đứng ở hàng nào?', ['Hàng trăm', 'Hàng chục', 'Hàng đơn vị'], i, n + ' gồm ' + h + ' trăm, ' + t + ' chục, ' + u + ' đơn vị. Chữ số ' + c + ' ở hàng ' + ['trăm', 'chục', 'đơn vị'][i] + '.'); }
  function m51_the() { var a = rnd(1, 8), b = rnd(a + 1, 9), L = ['' + a + 0 + b, '' + a + b + 0, '' + b + 0 + a, '' + b + a + 0].map(Number).sort(function (x, y) { return x - y; });
    return buoc('Dùng cả ba thẻ số ' + shuffle([a, b, 0]).join(', ') + ' để lập các số có ba chữ số. Con viết các số lập được từ bé đến lớn:', [L[0] + ', {' + L[1] + '}, {' + L[2] + '}, {' + L[3] + '}'], 'Thẻ 0 không đứng ở hàng trăm. Hàng trăm là ' + a + ': ' + L[0] + ', ' + L[1] + '. Hàng trăm là ' + b + ': ' + L[2] + ', ' + L[3] + '.'); }
  function m51_do() { var h = rnd(1, 7), k = rnd(1, 9 - h), t = pick([['số lớn nhất có một chữ số', 9], ['số bé nhất có một chữ số', 0], ['số liền sau của 6', 7], ['số liền trước của 6', 5]]);
    return so('Đố con tìm số có ba chữ số: hàng trăm là ' + h + ', hàng chục hơn hàng trăm ' + k + ' đơn vị, hàng đơn vị là ' + t[0] + '.', h * 100 + (h + k) * 10 + t[1], '', 'Hàng chục: ' + h + ' + ' + k + ' = ' + (h + k) + '. Hàng đơn vị: ' + t[1] + '. Số đó là ' + (h * 100 + (h + k) * 10 + t[1]) + '.'); }
  function m51_bao() { var x = pick([rnd(2, 9) * 100, rnd(12, 97) * 10]), a = x - rnd(2, 5), n = rnd(6, 9), b = a + n - 1;
    return so('Bạn Mai đánh số trang từ trang <b>' + a + '</b> đến trang <b>' + b + '</b>. Hỏi Mai đánh số bao nhiêu trang?', n, 'trang', 'Đếm lần lượt: ' + Array.from({ length: n }, function (_, i) { return a + i; }).join(', ') + '. Có ' + n + ' trang.'); }
  function m51_dac() { var h = rnd(2, 8), t = pick([['Số bé nhất có ba chữ số', 100, 'Số liền trước của 100 là 99, chỉ có hai chữ số.'], ['Số lớn nhất có ba chữ số', 999, 'Sau 999 là 1000, có bốn chữ số.'], ['Số bé nhất có ba chữ số khác nhau', 102, '100 và 101 có chữ số lặp lại. 102 có ba chữ số khác nhau.'], ['Số lớn nhất có ba chữ số khác nhau', 987, 'Lấy chữ số lớn nhất từ hàng trăm: 9, rồi 8, rồi 7, được số 987.'], ['Số bé nhất có ba chữ số giống nhau', 111, 'Ba chữ số giống nhau bé nhất là 111 (hàng trăm không thể là 0).'], ['Số lớn nhất có ba chữ số mà hàng trăm là ' + h, h * 100 + 99, 'Hàng chục và hàng đơn vị lấy chữ số lớn nhất là 9, được số ' + (h * 100 + 99) + '.']]);
    return so(t[0] + ' là số nào?', t[1], '', t[2]); }
  function m51_doi() { var h = rnd(1, 9), t = rnd(0, 9), u = rnd(1, 9); if (h === u) return m51_doi(); var a = h * 100 + t * 10 + u, b = u * 100 + t * 10 + h;
    return buoc('Đổi chỗ chữ số hàng trăm và chữ số hàng đơn vị của số <b>' + a + '</b>. Con điền vào ô trống:', ['Số mới là {' + b + '}.', 'Trong hai số, số lớn hơn là {' + Math.max(a, b) + '}.'], 'Số ' + a + ' đổi chỗ thành ' + b + '. So hàng trăm: ' + Math.max(h, u) + ' lớn hơn ' + Math.min(h, u) + ' nên ' + Math.max(a, b) + ' lớn hơn.'); }
  D.t51 = { 2: [m51_ke, m51_day, m51_khuyet, m51_doc, m51_hang], 3: [m51_the, m51_do, m51_bao, m51_dac, m51_doi] };

  /* ---------- Toán · Bài 52. Viết số thành tổng các trăm, chục, đơn vị ---------- */
  function m52_gop() { var h = rnd(1, 9), t = rnd(1, 9), u = rnd(1, 9), x = pick([[h * 100, t * 10, u], [t * 10, h * 100, u], [h * 100, u], [h * 100, t * 10], [u, h * 100, t * 10]]), s = x.reduce(function (a, b) { return a + b; }, 0);
    return so('Tính: <b>' + x.join(' + ') + ' = ?</b>', s, '', 'Gộp trăm, chục, đơn vị lại: ' + x.slice().sort(function (a, b) { return b - a; }).join(' + ') + ' = ' + s + '.'); }
  function m52_thieu() { var h = rnd(1, 9), t = rnd(1, 9), u = rnd(1, 9), k = rnd(0, 3), n = [h * 100 + t * 10 + u, h * 100 + u, h * 100 + t * 10, h * 100 + t * 10 + u][k], b = '<span class="blank">?</span>', L = [[h * 100 + ' + ' + b + ' + ' + u, t * 10], [b + ' + ' + u, h * 100], [h * 100 + ' + ' + b, t * 10], [b + ' + ' + t * 10 + ' + ' + u, h * 100]][k];
    return so('Số? <b>' + n + ' = ' + L[0] + '</b>', L[1], '', n + ' gồm ' + h + ' trăm' + (k !== 1 ? ', ' + t + ' chục' : '') + (k !== 2 ? ', ' + u + ' đơn vị' : '') + ', nên số còn thiếu là ' + L[1] + '.'); }
  function m52_hop() { var h = rnd(1, 6), t = rnd(1, 9), u = rnd(1, 9), x = pick(DUNG);
    return so('Mỗi ' + x[1] + ' có 100 ' + x[0] + ', mỗi ' + x[2] + ' có 10 ' + x[0] + '. Có ' + h + ' ' + x[1] + ', ' + t + ' ' + x[2] + ' và ' + u + ' ' + x[0] + ' để ngoài. Hỏi có tất cả bao nhiêu ' + x[0] + '?', h * 100 + t * 10 + u, '', h * 100 + ' + ' + t * 10 + ' + ' + u + ' = ' + (h * 100 + t * 10 + u) + '.'); }
  function m52_noi() { var a = rnd(1, 9), b = rnd(1, 9); if (a === b) return m52_noi(); var L = [[a * 100 + b, a * 100 + ' + ' + b], [a * 100 + b * 10, a * 100 + ' + ' + b * 10], [b * 100 + a, b * 100 + ' + ' + a], [b * 100 + a * 10, b * 100 + ' + ' + a * 10]].map(function (x) { return x.map(String); });
    return Q_match({ prompt: 'Nối mỗi số với tổng đúng:', pairs: L, explain: L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('<br>'), key: 'm52n' + a + b }); }
  function m52_qua() { var h = rnd(1, 7), c = rnd(11, 19), u = rnd(1, 9), n = h * 100 + c * 10 + u;
    return buoc('Có ' + h + ' trăm, ' + c + ' chục và ' + u + ' đơn vị. Con điền vào ô trống:', [c + ' chục gồm {1} trăm và {' + (c - 10) + '} chục.', 'Tất cả là {' + (h + 1) + '} trăm, {' + (c - 10) + '} chục và ' + u + ' đơn vị.', 'Số đó là {' + n + '}.'], c + ' chục là ' + c * 10 + '. ' + h * 100 + ' + ' + c * 10 + ' + ' + u + ' = ' + n + '.'); }
  function m52_sua() { var h = rnd(1, 9), k = rnd(1, 9), nm = pick(NAMES), z = Math.random() < 0.5, n = z ? h * 100 + k : h * 100 + k * 10;
    return so(nm + ' viết: ' + n + ' = ' + h * 100 + ' + ' + (z ? k * 10 : k) + '. ' + nm + ' viết sai rồi! Con sửa giúp bạn: <b>' + n + ' = ' + h * 100 + ' + <span class="blank">?</span></b>', z ? k : k * 10, '', 'Chữ số ' + k + ' đứng ở hàng ' + (z ? 'đơn vị' : 'chục') + ' nên có giá trị là ' + (z ? k : k * 10) + '. ' + n + ' = ' + h * 100 + ' + ' + (z ? k : k * 10) + '.'); }
  function m52_bot() { var h = rnd(1, 9), t = rnd(1, 9), u = rnd(1, 9), n = h * 100 + t * 10 + u, k = rnd(0, 2), m = [n - h * 100, n - t * 10, n - u][k];
    return so('Phải bớt đi bao nhiêu ở số <b>' + n + '</b> để được số <b>' + m + '</b>?', n - m, '', n + ' = ' + h * 100 + ' + ' + t * 10 + ' + ' + u + '. Còn lại ' + m + ' nên đã bớt đi ' + (n - m) + '.'); }
  function m52_ten() { var h = rnd(1, 8), t = rnd(2, 9), u = rnd(1, 9); if (t === u) return m52_ten(); var n = hai(), a = h * 100 + t * 10 + u, b = h * 100 + u * 10 + t, x = a > b ? n[0] : n[1];
    return chon(n[0] + ' có thẻ ghi <b>' + h * 100 + ' + ' + t * 10 + ' + ' + u + '</b>. ' + n[1] + ' có thẻ ghi <b>' + t + ' + ' + h * 100 + ' + ' + u * 10 + '</b>. Số trên thẻ của ai lớn hơn?', x, [x === n[0] ? n[1] : n[0], 'Hai số bằng nhau'], n[0] + ': ' + a + '. ' + n[1] + ': ' + b + '. Số lớn hơn là ' + Math.max(a, b) + '.'); }
  D.t52 = { 2: [m52_gop, m52_thieu, m52_hop, m52_noi], 3: [m52_qua, m52_sua, m52_bot, m52_ten] };

  /* ---------- Toán · Bài 53. So sánh các số có ba chữ số ---------- */
  function baSo() { var h = rnd(1, 8), t = rnd(1, 8), u = rnd(0, 7); return shuffle([h * 100 + t * 10 + u, h * 100 + (t + 1) * 10 + u - pick([0, 1, 2]) + 2, h * 100 + t * 10 + u + 2, (h + 1) * 100 + u, h * 100 + (t - 1) * 10 + 9]); }
  function m53_ai() { var L = baSo().slice(0, 3), n = sample(NAMES, 3), mx = Math.random() < 0.5, k = L.indexOf(Math[mx ? 'max' : 'min'].apply(null, L)), t = pick([['nhảy dây được', 'cái', 'nhảy được'], ['gom được', 'vỏ lon', 'gom được'], ['sưu tầm được', 'con tem', 'có']]);
    return chon(n.map(function (x, i) { return x + ' ' + t[0] + ' ' + L[i] + ' ' + t[1]; }).join(', ') + '. Bạn nào ' + t[2] + ' <b>' + (mx ? 'nhiều' : 'ít') + ' nhất</b>?', n[k], n.filter(function (_, i) { return i !== k; }), 'So từ hàng trăm rồi đến hàng chục, hàng đơn vị. Số ' + (mx ? 'lớn' : 'bé') + ' nhất là ' + L[k] + ', của ' + n[k] + '.'); }
  function m53_giua() { var h = rnd(1, 9), a = rnd(1, 7), b = a + 1 + rnd(0, 1), x = h * 100 + a * 10 + b, y = h * 100 + b * 10 + a; if (y - x < 4) return m53_giua(); var d = rnd(x + 1, y - 1);
    return chon('Số nào lớn hơn <b>' + x + '</b> và bé hơn <b>' + y + '</b>?', String(d), shuffle([String(x - rnd(1, 5)), String(Math.min(y + rnd(1, 5), 999)), String(y), String(x)]).slice(0, 3), x + ' < ' + d + ' < ' + y + '. Các số khác không nằm giữa hai số này.'); }
  function m53_dau() { var L = [], S = {}; while (L.length < 3 || new Set(L.map(function (x) { return dauCua3(x[2], x[1]); })).size < 2) { if (L.length > 2) { L = []; S = {}; } var h = rnd(1, 9), t = rnd(1, 9), u = rnd(1, 9), a = h * 100 + (Math.random() < 0.5 ? t * 10 : u), b = pick([a, h * 100 + u, h * 100 + t * 10, h * 100 + t * 10 + u, h * 100 + 5]); if (!S[a]) { S[a] = 1; L.push([h * 100 + ' + ' + (a - h * 100), b, a]); } }
    return baDau(L.map(function (x) { return [x[0], x[1], x[2], x[1], x[0] + ' = ' + x[2] + ', ' + soVoi(x[2], x[1]) + '.']; })); }
  function m53_xep() { return sortQ(uniq(baSo()).slice(0, 4), Math.random() < 0.5, 'm53'); }
  function m53_chu() { var h = rnd(2, 8), t = rnd(2, 7), u = rnd(1, 8), v = rnd(1, 8); if (u === v) return m53_chu(); var lon = Math.random() < 0.5, ok = function (i) { var x = h * 100 + i * 10 + u, y = h * 100 + t * 10 + v; return lon ? x > y : x < y; }, D1 = [], S = []; for (var i = 0; i < 10; i++) (ok(i) ? D1 : S).push(i);
    var d = uniq([ok(t) ? t : pick(D1), pick(D1)]), s = sample(ok(t) ? S : S.filter(function (x) { return x !== t; }), 2).concat(ok(t) ? [] : [t]);
    return nhieu('Chữ số nào điền được vào ô trống? <span class="cmp">' + h + '<span class="blank">?</span>' + u + ' ' + (lon ? '&gt;' : '&lt;') + ' ' + (h * 100 + t * 10 + v) + '</span>', d.map(String), s.map(String), 'Thử từng chữ số: ' + d.slice().sort().map(function (x) { return '' + h + x + u + (lon ? ' > ' : ' < ') + (h * 100 + t * 10 + v); }).join('; ') + '.'); }
  function m53_the() { var d; do { d = [rnd(0, 9), rnd(1, 9), rnd(1, 9)]; } while (uniq(d).length < 3); var P = []; [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].forEach(function (o) { var x = o.map(function (i) { return d[i]; }).join(''); if (x[0] !== '0') P.push(+x); }); P.sort(function (a, b) { return a - b; });
    return buoc('Dùng cả ba thẻ số ' + d.join(', ') + ' để lập số có ba chữ số. Con điền vào ô trống:', ['Số lớn nhất là {' + P[P.length - 1] + '}.', 'Số bé nhất là {' + P[0] + '}.'], 'Số lớn nhất: đặt chữ số lớn nhất ở hàng trăm, rồi đến hàng chục. Số bé nhất: làm ngược lại' + (d[0] === 0 ? ', nhưng số 0 không đứng ở hàng trăm' : '') + '.'); }
  function m53_suy() { var L = baSo().slice(0, 3).sort(function (a, b) { return a - b; }), n = sample(NAMES, 3); if (uniq(L).length < 3) return m53_suy();
    var k = rnd(0, 2), de1 = [n[0] + ' không ít nhất, cũng không nhiều nhất', n[1] + ' ít hơn ' + n[0] + ', ' + n[0] + ' ít hơn ' + n[2], n[2] + ' nhiều hơn ' + n[0] + ', ' + n[0] + ' nhiều hơn ' + n[1]][k];
    var j = k ? rnd(0, 2) : 0, z = [L[1], L[0], L[2]][j]; return so('Ba bạn ' + n[0] + ', ' + n[1] + ', ' + n[2] + ' gom được ' + shuffle(L).join(', ') + ' vỏ lon (chưa biết số nào của bạn nào). Biết ' + de1 + '. Hỏi ' + n[j] + ' gom được bao nhiêu vỏ lon?', z, 'vỏ lon', (k ? n[1] + ' ít nhất, ' + n[0] + ' ở giữa, ' + n[2] + ' nhiều nhất' : n[0] + ' ở giữa') + '. Xếp từ bé đến lớn: ' + L.join(', ') + '. Vậy ' + n[j] + ' gom được ' + z + '.'); }
  function m53_dem() { var x = pick([rnd(2, 9) * 100, rnd(12, 97) * 10]), a = x - rnd(1, 3), n = rnd(3, 6), b = a + n + 1, k = rnd(0, 2);
    if (k === 1) return so('Có bao nhiêu số có ba chữ số lớn hơn <b>' + (999 - n) + '</b>?', n, 'số', 'Số lớn nhất có ba chữ số là 999. Các số đó là: ' + Array.from({ length: n }, function (_, i) { return 1000 - n + i; }).join(', ') + '. Có ' + n + ' số.');
    if (k === 2) return so('Có bao nhiêu số có ba chữ số bé hơn <b>' + (100 + n) + '</b>?', n, 'số', 'Số bé nhất có ba chữ số là 100. Các số đó là: ' + Array.from({ length: n }, function (_, i) { return 100 + i; }).join(', ') + '. Có ' + n + ' số.');
    return so('Có bao nhiêu số lớn hơn <b>' + a + '</b> và bé hơn <b>' + b + '</b>?', n, 'số', 'Các số đó là: ' + Array.from({ length: n }, function (_, i) { return a + 1 + i; }).join(', ') + '. Có ' + n + ' số.'); }
  D.t53 = { 2: [m53_ai, m53_giua, m53_dau, m53_xep], 3: [m53_chu, m53_the, m53_suy, m53_dem] };
  D.t54 = { 2: [m49_thung, m50_truong, m51_ke, m51_khuyet, m52_thieu, m52_hop, m53_ai, m53_giua], 3: [m48_bo, m49_do, m50_chu, m51_the, m51_do, m52_qua, m53_the, m53_suy] };

  /* ---------- Toán · Bài 55. Đề-xi-mét. Mét. Ki-lô-mét ---------- */
  var UOC = [['Bạn học sinh lớp 2 cao khoảng', '12 dm', ['12 cm', '12 m']], ['Chiếc giường dài khoảng', '2 m', ['2 dm', '2 km']], ['Gang tay của bố dài khoảng', '2 dm', ['2 m', '2 km']], ['Bảng của lớp em dài khoảng', '3 m', ['3 dm', '3 km']], ['Chiếc đũa dài khoảng', '25 cm', ['25 dm', '25 m']], ['Ngôi nhà hai tầng cao khoảng', '7 m', ['7 dm', '7 km']], ['Hộp bút của em dài khoảng', '20 cm', ['20 dm', '20 m']], ['Sân bóng đá dài khoảng', '100 m', ['100 cm', '100 km']], ['Quãng đường từ Hà Nội đến Hải Phòng dài khoảng', '100 km', ['100 m', '100 cm']], ['Cái cặp sách của em cao khoảng', '4 dm', ['4 cm', '4 m']], ['Con cá vàng trong bể dài khoảng', '5 cm', ['5 dm', '5 m']]];
  function m55_uoc() { var x = pick(UOC); return chon(x[0] + ' bao nhiêu?', x[1], x[2], x[0] + ' ' + x[1] + '. Nhớ: 1 dm bằng 10 cm, 1 m dài khoảng bằng sải tay của em, 1 km bằng 1000 m.'); }
  function m55_gop() { var a = rnd(1, 9), b = rnd(1, 9), t = pick([[a + ' dm và ' + b + ' cm', 'cm', a * 10 + b, a + ' dm = ' + a * 10 + ' cm. ' + a * 10 + ' + ' + b + ' = ' + (a * 10 + b) + ' (cm).'], [a + ' m và ' + b + ' dm', 'dm', a * 10 + b, a + ' m = ' + a * 10 + ' dm. ' + a * 10 + ' + ' + b + ' = ' + (a * 10 + b) + ' (dm).'], ['1 m và ' + (b * 5 + 5) + ' cm', 'cm', 105 + b * 5, '1 m = 100 cm. 100 + ' + (b * 5 + 5) + ' = ' + (105 + b * 5) + ' (cm).']]);
    return so('Nối hai đoạn dây dài <b>' + t[0] + '</b> lại với nhau thì được sợi dây dài bao nhiêu ' + (t[1] === 'cm' ? 'xăng-ti-mét' : 'đề-xi-mét') + '? <small>(không tính chỗ nối)</small>', t[2], t[1], t[3]); }
  function m55_so() { var k = rnd(2, 9), j = rnd(2, 9), T = [[k + ' dm', k * 10 + ' cm', 0, k + ' dm = ' + k * 10 + ' cm'], [k + ' dm', k + ' cm', 1, k + ' dm = ' + k * 10 + ' cm, dài hơn ' + k + ' cm'], [j * 10 + ' cm', (j + 1) + ' dm', -1, j * 10 + ' cm = ' + j + ' dm, ngắn hơn ' + (j + 1) + ' dm'], ['1 m', j * 10 + ' cm', 1, '1 m = 100 cm, dài hơn ' + j * 10 + ' cm'], [k + ' m', k * 10 + ' dm', 0, k + ' m = ' + k * 10 + ' dm'], ['1 km', k * 100 + ' m', 1, '1 km = 1000 m, dài hơn ' + k * 100 + ' m'], [j + ' dm', '1 m', -1, '1 m = 10 dm, dài hơn ' + j + ' dm']], L; do { L = sample(T, 3); } while (new Set(L.map(function (x) { return x[2]; })).size < 2);
    return baDau(L.map(function (x) { return [x[0], x[1], x[2], 0, x[3] + '.']; }), 'Con đổi về cùng đơn vị rồi chọn dấu <b>&gt;, &lt;, =</b>:'); }
  function m55_xa() { var a = rnd(2, 9), b = rnd(2, 9), c = rnd(11, 19), n = sample(NAMES, 3), xa = Math.random() < 0.5, L = shuffle([[a + ' km', n[0]], [b * 100 + ' m', n[1]], [c + ' km', n[2]]]);
    return chon(cl(L.map(function (x) { return 'nhà ' + x[1] + ' cách trường ' + x[0]; }).join(', ')) + '. Nhà bạn nào <b>' + (xa ? 'xa' : 'gần') + ' trường nhất</b>?', 'Nhà ' + (xa ? n[2] : n[1]), ['Nhà ' + n[0], 'Nhà ' + (xa ? n[1] : n[2])], b * 100 + ' m chưa đến 1 km (1 km = 1000 m). ' + a + ' km và ' + c + ' km đều dài hơn 1 km. ' + (xa ? 'Xa nhất là nhà ' + n[2] : 'Gần nhất là nhà ' + n[1]) + '.'); }
  function m55_cat() { var k = rnd(2, 8), t = pick([['Tấm vải dài 1 m. Mẹ cắt đi ' + k + ' dm để may túi.', 'Tấm vải còn lại dài', 10, k, 'dm', '1 m'], ['Sợi dây dài 1 m. Bố cắt đi ' + k * 10 + ' cm.', 'Sợi dây còn lại dài', 100, k * 10, 'cm', '1 m'], ['Thanh gỗ dài ' + (k + 1) + ' dm. Bác thợ cưa đi ' + k * 9 + ' cm.', 'Thanh gỗ còn lại dài', (k + 1) * 10, k * 9, 'cm', (k + 1) + ' dm']]), r = t[2] - t[3];
    return buoc(t[0] + ' Hỏi ' + t[1].toLowerCase() + ' bao nhiêu ' + (t[4] === 'dm' ? 'đề-xi-mét' : 'xăng-ti-mét') + '?', ['Đổi: ' + t[5] + ' = {' + t[2] + '} ' + t[4] + '.', t[1] + ': {' + t[2] + '} {−} {' + t[3] + '} = {' + r + '} (' + t[4] + ')'], 'Khác đơn vị thì đổi trước. ' + t[5] + ' = ' + t[2] + ' ' + t[4] + '. ' + t[2] + ' − ' + t[3] + ' = ' + r + ' (' + t[4] + ').', { dau: '+−' }); }
  function m55_cot() { var k = rnd(3, 5), d = pick([5, 10]), t = pick([['cột đèn', 'Bên đường có'], ['cây bàng', 'Trước cổng trường có'], ['lá cờ', 'Dọc sân vận động có']]);
    return so(t[1] + ' ' + (k + 1) + ' ' + t[0] + ' thẳng hàng, hai ' + t[0] + ' cạnh nhau cách nhau ' + d + ' m. Hỏi từ ' + t[0] + ' đầu tiên đến ' + t[0] + ' cuối cùng dài bao nhiêu mét?', k * d, 'm', (k + 1) + ' ' + t[0] + ' chỉ có ' + k + ' khoảng cách ở giữa. ' + Array(k).fill(d).join(' + ') + ' = ' + k * d + ' (m). Con vẽ ra giấy sẽ thấy ngay.'); }
  function m55_rua() { var v = pick([2, 5]), k = rnd(3, 9);
    return buoc('Mỗi phút chú rùa bò được ' + v + ' m. Hỏi trong ' + k + ' phút chú rùa bò được bao nhiêu mét?', ['<b>Trong ' + k + ' phút, chú rùa bò được số mét là:</b>', v + ' {×} {' + k + '} = {' + v * k + '} (m)'], v + ' m được lấy ' + k + ' lần: ' + v + ' × ' + k + ' = ' + v * k + ' (m).', { dau: '+−×:' }); }
  function m55_xep() { var a = rnd(2, 8), b = rnd(1, 9), L = shuffle([[a + ' dm', a * 10], [(a * 10 - b) + ' cm', a * 10 - b], ['1 m', 100], [(a * 10 + b) + ' cm', a * 10 + b]]).slice(0, 4).sort(function (x, y) { return x[1] - y[1]; }).map(function (x) { return x[0]; });
    return xep('Xếp các độ dài từ ngắn nhất đến dài nhất:', L, 'Đổi hết ra xăng-ti-mét: 1 m = 100 cm, ' + a + ' dm = ' + a * 10 + ' cm. Thứ tự đúng: ' + L.join(', ') + '.'); }
  function m55_cao() { var n = hai(), a = rnd(118, 128), k = rnd(1, 2), cao = k > 1 || Math.random() < 0.4, t = k > 1 ? 'chị của ' + n[0] : n[1], T = cl(t), r = cao ? a + k * 10 : a - k * 10;
    return buoc(n[0] + ' cao ' + a + ' cm. ' + T + ' ' + (cao ? 'cao' : 'thấp') + ' hơn ' + n[0] + ' ' + k + ' dm. Hỏi ' + t + ' cao bao nhiêu xăng-ti-mét?', ['Đổi: ' + k + ' dm = {' + k * 10 + '} cm.', T + ' cao: ' + a + ' {' + (cao ? '+' : '−') + '} {' + k * 10 + '} = {' + r + '} (cm)'], k + ' dm = ' + k * 10 + ' cm. ' + a + (cao ? ' + ' : ' − ') + k * 10 + ' = ' + r + ' (cm).', { dau: '+−' }); }
  D.t55 = { 2: [m55_uoc, m55_gop, m55_so, m55_xa], 3: [m55_cat, m55_cot, m55_rua, m55_xep, m55_cao] };

  /* ---------- Toán · Bài 56. Tiền Việt Nam ---------- */
  var HANG = ['cái bút chì', 'cục tẩy', 'cái nhãn vở', 'gói kẹo', 'quả bóng bay', 'cái kẹp tóc', 'viên bi ve'];
  function to(L) { var m = {}; L.forEach(function (x) { m[x] = (m[x] || 0) + 1; }); return Object.keys(m).sort(function (a, b) { return b - a; }).map(function (x) { return m[x] + ' tờ ' + x + ' đồng'; }).join(', ').replace(/, ([^,]*)$/, ' và $1'); }
  function tong(L) { return L.reduce(function (a, b) { return a + b; }, 0); }
  function boTien(lo, hi, n) { for (;;) { var L = Array.from({ length: n || rnd(2, 4) }, function () { return pick([100, 200, 500]); }), s = tong(L); if (s >= lo && s <= hi) return L.sort(function (a, b) { return b - a; }); } }
  function m56_tong() { var L = boTien(400, 1000), nm = pick(NAMES); if (uniq(L).length < 2) return m56_tong();
    return so(nm + ' có ' + to(L) + '. Hỏi ' + nm + ' có tất cả bao nhiêu tiền?', tong(L), 'đồng', L.join(' + ') + ' = ' + tong(L) + ' (đồng).'); }
  function m56_thieu() { var a = pick([200, 500]), k = rnd(1, 4), g = a + k * 100, x = pick(HANG);
    return so('Một ' + x + ' giá ' + g + ' đồng. Em mới có tờ ' + a + ' đồng. Em cần thêm bao nhiêu tiền nữa thì đủ mua?', k * 100, 'đồng', g + ' − ' + a + ' = ' + k * 100 + ' (đồng).'); }
  function m56_doi() { var t = pick([[1000, 500, 2, 1], [1000, 200, 5, 1], [1000, 100, 10, 1], [500, 100, 5, 1], [200, 100, 2, 1], [200, 100, 4, 2], [200, 100, 6, 3], [200, 100, 8, 4], [500, 200, 5, 2], [500, 100, 10, 2]]);
    return so('Đổi ' + t[3] + ' tờ ' + t[0] + ' đồng lấy các tờ ' + t[1] + ' đồng thì được mấy tờ?', t[2], 'tờ', Array(t[2]).fill(t[1]).join(' + ') + ' = ' + t[0] * t[3] + '. Được ' + t[2] + ' tờ.', '<div class="groups">' + Array(t[3]).fill(billSVG(t[0], t[3] > 1 ? 110 : 150)).join('') + '</div>'); }
  function m56_du() { var L = boTien(400, 800), s = tong(L), x = sample(HANG, 3), G = [s - pick([0, 100]), s + 100, s + 200];
    return chon('Em có ' + to(L) + '. Em đủ tiền mua đồ vật nào?', cl(x[0]) + ': ' + G[0] + ' đồng', [cl(x[1]) + ': ' + G[1] + ' đồng', cl(x[2]) + ': ' + G[2] + ' đồng'], 'Em có ' + L.join(' + ') + ' = ' + s + ' đồng. Chỉ có ' + x[0] + ' giá ' + G[0] + ' đồng là đủ tiền mua.'); }
  function m56_lai() { var a = rnd(2, 5), b = rnd(1, 8 - a), x = sample(HANG, 2), s = (a + b) * 100;
    return buoc('Em mua ' + x[0] + ' giá ' + a * 100 + ' đồng và ' + x[1] + ' giá ' + b * 100 + ' đồng. Em đưa cô bán hàng tờ 1000 đồng. Hỏi cô trả lại em bao nhiêu tiền?', ['Em mua hết: ' + a * 100 + ' {+} {' + b * 100 + '} = {' + s + '} (đồng)', 'Cô trả lại em: 1000 {−} {' + s + '} = {' + (1000 - s) + '} (đồng)'], 'Tính tiền mua hai thứ trước, rồi lấy 1000 trừ đi: 1000 − ' + s + ' = ' + (1000 - s) + ' (đồng).', { dau: '+−' }); }
  function m56_it() { var g = pick([[300, 2, '200 + 100'], [400, 2, '200 + 200'], [600, 2, '500 + 100'], [700, 2, '500 + 200'], [800, 3, '500 + 200 + 100'], [900, 3, '500 + 200 + 200']]), x = pick(HANG);
    return so('Trong ví có nhiều tờ 100 đồng, 200 đồng và 500 đồng. Em mua một ' + x + ' giá ' + g[0] + ' đồng và trả đúng số tiền. Em trả <b>ít nhất</b> mấy tờ?', g[1], 'tờ', 'Dùng tờ có giá trị lớn trước: ' + g[2] + ' = ' + g[0] + '. Cần ' + g[1] + ' tờ.'); }
  function m56_cach() { var t = pick([[500, [[200, 200, 100], [200, 100, 100, 100], [100, 100, 100, 100, 100]], [[200, 200, 200], [200, 200, 100, 100], [200, 100, 100]]], [1000, [[500, 500], [500, 200, 200, 100], [200, 200, 200, 200, 200]], [[500, 200, 200], [500, 100, 100, 100], [200, 200, 200, 200]]]]), d = sample(t[1], 2);
    return nhieu('Cách nào đổi đúng 1 tờ ' + t[0] + ' đồng?', d.map(to), sample(t[2], 2).map(to), d.map(function (L) { return to(L) + ': ' + L.join(' + ') + ' = ' + tong(L); }).join('<br>') + '.'); }
  function m56_an() { var h = rnd(1, 3), m = rnd(1, 3), n = h + m, s = h * 200 + m * 100;
    return buoc('Em có ' + n + ' tờ tiền, gồm các tờ 200 đồng và 100 đồng. Tất cả là ' + s + ' đồng. Con thử xem có mấy tờ mỗi loại:', ['Có {' + h + '} tờ 200 đồng và {' + m + '} tờ 100 đồng.'], 'Thử lần lượt: ' + h + ' tờ 200 đồng là ' + h * 200 + ' đồng, ' + m + ' tờ 100 đồng là ' + m * 100 + ' đồng. ' + h * 200 + ' + ' + m * 100 + ' = ' + s + ' đồng, đủ ' + n + ' tờ.'); }
  D.t56 = { 2: [m56_tong, m56_thieu, m56_doi, m56_du, g_pay], 3: [m56_lai, m56_it, m56_cach, m56_an] };

  /* ---------- Toán · Bài 57. Thực hành và trải nghiệm đo độ dài ---------- */
  function m57_gay() { var s = rnd(1, 4), n = rnd(3, 12 - s - 1), v = pick(['Bút sáp', 'Cục tẩy', 'Que kem', 'Chiếc lá']);
    return so('Em đặt một đầu ' + v.toLowerCase() + ' ở vạch ' + s + ' của thước. ' + v + ' là đoạn AB trong hình. Hỏi ' + v.toLowerCase() + ' dài bao nhiêu xăng-ti-mét?', n, 'cm', 'Một đầu ở vạch ' + s + ', đầu kia ở vạch ' + (s + n) + '. Độ dài: ' + (s + n) + ' − ' + s + ' = ' + n + ' (cm).', rulerSVG(s, n)); }
  function m57_dung() { var t = pick([['chiều dài sân trường', 'Thước dây dài 20 m', ['Thước kẻ dài 20 cm', 'Gang tay'], 'Sân trường dài nên dùng thước dây.'], ['chiều dài quyển vở', 'Thước kẻ dài 20 cm', ['Bước chân', 'Thước dây dài 20 m'], 'Quyển vở ngắn nên dùng thước kẻ.'], ['quãng đường từ nhà em về quê', 'Ki-lô-mét', ['Xăng-ti-mét', 'Đề-xi-mét'], 'Quãng đường rất dài nên dùng ki-lô-mét.', 1], ['chiều cao của bạn', 'Thước mét', ['Cái cân', 'Thước kẻ dài 10 cm'], 'Chiều cao của bạn hơn 1 m nên dùng thước mét. Cái cân dùng để cân nặng nhẹ.'], ['chiều dài ngón tay', 'Xăng-ti-mét', ['Mét', 'Ki-lô-mét'], 'Ngón tay ngắn nên dùng xăng-ti-mét.', 1], ['chiều dài lớp học', 'Thước mét', ['Thước kẻ dài 20 cm', 'Cái cân'], 'Lớp học dài nhiều mét nên dùng thước mét. Cái cân dùng để cân nặng nhẹ.'], ['chiều cao cột cờ', 'Mét', ['Xăng-ti-mét', 'Ki-lô-mét'], 'Cột cờ cao khoảng 10 m nên dùng mét.', 1], ['chiều dài cục tẩy', 'Xăng-ti-mét', ['Mét', 'Ki-lô-mét'], 'Cục tẩy ngắn nên dùng xăng-ti-mét.', 1], ['quãng đường từ Hà Nội đến Huế', 'Ki-lô-mét', ['Mét', 'Đề-xi-mét'], 'Quãng đường rất dài nên dùng ki-lô-mét.', 1], ['chiều dài bàn học', 'Thước mét', ['Đồng hồ', 'Cái cân'], 'Đồng hồ xem giờ, cái cân để cân. Đo độ dài thì dùng thước.']]);
    return chon('Muốn đo <b>' + t[0] + '</b>, em nên dùng ' + (t[4] ? 'đơn vị nào' : 'gì') + '?', t[1], t[2], t[3]); }
  function m57_lan() { var l = pick([20, 30]), k = rnd(2, 4), d = rnd(1, l - 1), v = pick(['cạnh bàn', 'tấm bìa', 'sợi dây', 'cành cây']), s = l * k + d;
    return buoc('Em dùng thước ' + l + ' cm để đo ' + v + '. Đo được ' + k + ' lần thước và thêm ' + d + ' cm nữa. Con điền vào ô trống:', [k + ' lần thước dài {' + l * k + '} cm.', cl(v) + ' dài {' + s + '} cm.'], Array(k).fill(l).join(' + ') + ' = ' + l * k + ' (cm). ' + l * k + ' + ' + d + ' = ' + s + ' (cm).'); }
  function m57_dai() { var a = rnd(2, 9), b = rnd(1, 2), c = pick([rnd(15, 95), pick([120, 150, 180])]), v = sample(['Sợi dây', 'Thanh gỗ', 'Cành cây', 'Dải ruy băng', 'Tấm bìa'], 3), t = shuffle([[v[0], a + ' dm', a * 10], [v[1], b + ' m', b * 100], [v[2], c + ' cm', c]]), mx = Math.random() < 0.5; if (c === a * 10) return m57_dai(); var s = t.slice().sort(function (x, y) { return mx ? y[2] - x[2] : x[2] - y[2]; });
    return xep('Kết quả đo: ' + t.map(function (x) { return x[0].toLowerCase() + ' dài ' + x[1]; }).join(', ') + '. Xếp ba vật từ <b>' + (mx ? 'dài nhất đến ngắn nhất' : 'ngắn nhất đến dài nhất') + '</b>:', s.map(function (x) { return x[0]; }), 'Đổi ra xăng-ti-mét: ' + t.map(function (x) { return x[0].toLowerCase() + ' ' + x[2] + ' cm'; }).join(', ') + '.'); }
  function m57_gang() { var n = hai(), a = rnd(6, 9), b = a + rnd(1, 3);
    return chon('Cùng đo một cái bàn, ' + n[0] + ' đo được ' + a + ' gang tay, ' + n[1] + ' đo được ' + b + ' gang tay. Gang tay của ai dài hơn?', 'Gang tay của ' + n[0], ['Gang tay của ' + n[1], 'Hai gang tay dài bằng nhau'], 'Cùng một cái bàn, ai đo được ít gang tay hơn thì gang tay người đó dài hơn. Vì vậy người ta dùng chung thước để đo.'); }
  function m57_doan() { var nm = pick(NAMES), z = pick([['cái bàn học', 7, 12], ['quyển sách to', 2, 4], ['cành cây', 2, 9], ['cái khay', 3, 6]]), v = z[0], a = rnd(z[1], z[2]) * 10, d = rnd(2, 9), it = Math.random() < 0.5, r = it ? a + d : a - d;
    return so(nm + ' đoán ' + v + ' dài ' + a + ' cm. Đo lại thì được ' + r + ' cm. ' + nm + ' đoán lệch bao nhiêu xăng-ti-mét?', d, 'cm', 'Lấy số lớn trừ số bé: ' + Math.max(a, r) + ' − ' + Math.min(a, r) + ' = ' + d + ' (cm).'); }
  function m57_buoc() { var v = pick([5, 2]), k = rnd(4, 9), t = v === 5 ? ['Mỗi bước chân của em dài 5 dm. Em đi từ cửa lớp đến bàn cô giáo hết ' + k + ' bước.', 'Quãng đường', 'đề-xi-mét', 'dm'] : ['Mỗi đoạn hàng rào dài 2 m. Vườn hoa có ' + k + ' đoạn hàng rào nối liền nhau.', 'Hàng rào', 'mét', 'm'];
    return buoc(t[0] + ' Hỏi ' + t[1].toLowerCase() + ' dài bao nhiêu ' + t[2] + '?', ['<b>' + t[1] + ' dài số ' + t[2] + ' là:</b>', v + ' {×} {' + k + '} = {' + v * k + '} (' + t[3] + ')'], v + ' ' + t[3] + ' được lấy ' + k + ' lần: ' + v + ' × ' + k + ' = ' + v * k + ' (' + t[3] + ').', { dau: '+−×:' }); }
  D.t57 = { 2: [m57_gay, m57_dung, m57_dai, m55_uoc, m57_doan], 3: [m57_lan, m57_gang, m57_buoc, m55_cao, m57_gay] };
  D.t58 = { 2: [m55_so, m55_gop, m56_thieu, m56_tong, m56_du, m57_dai, m57_dung], 3: [m55_cat, m55_rua, m55_xep, m56_lai, m56_it, m57_lan, m57_buoc] };

  /* ---------- Toán · Bài 59–63. Cộng, trừ trong phạm vi 1000 (có nhớ không quá một lượt) ---------- */
  function cong(k) { return add3(pick(k)); }
  function tru(k) { return sub3(pick(k)); }
  /* chữ số bị che trong phép tính đặt cột */
  function che(p, k) { return function () { var x = p === '+' ? cong(k) : tru(k), a = '' + x[0], b = '' + x[1], r = '' + tinh(x[0], x[1], p), i = rnd(0, 2), d, A = a, B = b, w = rnd(0, 1); if (w && b.length < 3) w = 0;
    if (w) { d = +b[i]; B = b.slice(0, i) + '?' + b.slice(i + 1); } else { d = +a[i]; A = a.slice(0, i) + '?' + a.slice(i + 1); }
    return so('Một chữ số bị mực che mất. Chữ số ở ô <b>?</b> là số nào?', d, '', 'Tính lại từng hàng từ phải sang trái: ' + a + ' ' + p + ' ' + b + ' = ' + r + '. Chữ số bị che ở hàng ' + ['trăm', 'chục', 'đơn vị'][i] + ' là ' + d + '.', cot(A, B, p === '+' ? '+' : '-', r)); }; }
  /* cách đặt tính nào đúng: số có ba chữ số với số có hai chữ số */
  function datTinh(p) { return function () { var a = p === '+' ? rnd(3, 8) * 100 + rnd(1, 6) * 10 + rnd(1, 5) : rnd(3, 8) * 100 + rnd(4, 9) * 10 + rnd(4, 9), b = rnd(1, 3) * 10 + rnd(1, 4), o = p === '+' ? '+' : '-', G = [vcalc(a, b, o), vcalc(a, b + ' ', o), vcalc(a, b, p === '+' ? '-' : '+')].map(function (h) { return nhoHon(h, 34); }), T = shuffle(G);
    return thu('Muốn tính <b>' + a + ' ' + p + ' ' + b + '</b>, cách đặt tính nào đúng?', T, T.indexOf(G[0]), 'Viết đơn vị thẳng cột với đơn vị, chục thẳng cột với chục, và viết đúng dấu. ' + a + ' ' + p + ' ' + b + ' = ' + tinh(a, b, p) + '.', { h: 1, l: 'pics', k: a + '_' + b }); }; }
  /* kết quả nào đúng: nhiễu là lỗi quên nhớ, nhớ thừa */
  function ketQua(p, k) { return function () { var x = p === '+' ? cong(k) : tru(k), a = x[0], b = x[1], r = tinh(a, b, p), S = [r - 10, r + 10, r - 100, r + 100, r + 1, r - 1].filter(function (y) { return y > 0 && y < 1000; }), nm = nho(a, b, p), u = p === '+' ? digitsR(a)[0] + digitsR(b)[0] >= 10 : digitsR(a)[0] < digitsR(b)[0], s = nm ? (p === '+' ? (u ? r - 10 : r - 100) : (u ? r + 10 : r + 100)) : pick(S), n = hai();
    if (s <= 0 || s >= 1000) s = r + 1; var t = pick(S.filter(function (y) { return y !== s; }));
    return chon('Ba bạn cùng tính <b>' + a + ' ' + p + ' ' + b + '</b> và được ba kết quả khác nhau. Kết quả nào đúng?', String(r), [String(s), String(t)], explainCol(a, b, p === '+' ? '+' : '-', r) + (nm ? '<br>Ai được ' + s + ' là quên nhớ 1.' : '')); }; }
  function tim(p, k) { return function () { var x = cong(k), a = x[0], b = x[1], s = a + b, w = rnd(0, 1), B = '<span class="blank">?</span>';
    if (p === '+') return so('Số? <b>' + (w ? B + ' + ' + b : a + ' + ' + B) + ' = ' + s + '</b>', w ? a : b, '', 'Lấy tổng trừ số hạng đã biết: ' + s + ' − ' + (w ? b : a) + ' = ' + (w ? a : b) + '.');
    return w ? so('Số? <b>' + B + ' − ' + b + ' = ' + a + '</b>', s, '', 'Lấy hiệu cộng số trừ: ' + a + ' + ' + b + ' = ' + s + '.') : so('Số? <b>' + s + ' − ' + B + ' = ' + a + '</b>', b, '', 'Lấy số bị trừ trừ hiệu: ' + s + ' − ' + a + ' = ' + b + '.'); }; }
  function soSanh(p, k) { return function () { var x = p === '+' ? cong(k) : tru(k), r = tinh(x[0], x[1], p), b = pick([r, r - 10, r + 10, r - 1, r + 1, r + 100]); if (b < 1 || b > 999) b = r; var c = r > b ? '>' : r < b ? '<' : '=';
    return dauSo(x[0] + ' ' + p + ' ' + x[1], b, c, x[0] + ' ' + p + ' ' + x[1] + ' = ' + r + '. ' + r + ' ' + c + ' ' + b + '.'); }; }
  function nham(chiCong) { var a = rnd(2, 6), b = rnd(1, 3), c = rnd(1, 9), k = chiCong === true ? 0 : rnd(0, 3), t = [[a * 100 + ' + ' + b * 100 + ' + ' + c * 10, (a + b) * 100 + c * 10, a + ' trăm thêm ' + b + ' trăm là ' + (a + b) + ' trăm, thêm ' + c + ' chục'], [(a + b) * 100 + ' − ' + b * 100 + ' + ' + c * 10, a * 100 + c * 10, (a + b) + ' trăm bớt ' + b + ' trăm còn ' + a + ' trăm, thêm ' + c + ' chục'], ['1000 − ' + a * 100, 1000 - a * 100, '10 trăm bớt ' + a + ' trăm còn ' + (10 - a) + ' trăm'], ['1000 − ' + a * 100 + ' − ' + b * 100, 1000 - a * 100 - b * 100, '10 trăm bớt ' + a + ' trăm, bớt ' + b + ' trăm còn ' + (10 - a - b) + ' trăm']][k];
    return so('Tính nhẩm: <b>' + t[0] + ' = ?</b>', t[1], '', t[2] + ': ' + t[1] + '.'); }
  /* chọn hai số có tổng (hiệu) cho trước */
  function capSo(p) { return function () { for (var g = 0; g < 400; g++) { var x = p === '+' ? cong([0]) : tru([0]); if (x[1] < 100) continue; var r = tinh(x[0], x[1], p), L = [x[0], x[1], x[0] + pick([10, -10, 100]), x[1] + pick([10, -10, 1])], n = 0; if (uniq(L).length < 4 || L.some(function (y) { return y < 100 || y > 899; })) continue;
      for (var i = 0; i < 4; i++) for (var j = 0; j < 4; j++) if (i !== j && (p === '+' ? i < j && L[i] + L[j] === r : L[i] - L[j] === r)) n++; if (n !== 1) continue;
      return nhieu('Chọn hai số có <b>' + (p === '+' ? 'tổng' : 'hiệu') + ' bằng ' + r + '</b>:', [String(x[0]), String(x[1])], [String(L[2]), String(L[3])], x[0] + ' ' + p + ' ' + x[1] + ' = ' + r + '. Con thử nhìn chữ số hàng đơn vị trước, sẽ nhanh hơn.'); } return tim(p, [0])(); }; }
  /* khôi phục phép tính: điền hai chữ số */
  function khoiPhuc(p, k) { return function () { for (;;) { var x = p === '+' ? cong(k) : tru(k); if (x[1] < 100) continue; var a = digitsR(x[0]), b = digitsR(x[1]), r = tinh(x[0], x[1], p), R = digitsR(r); if (r < 100) continue;
      return buoc('Con tìm hai chữ số còn thiếu trong phép tính:<br><b>' + a[2] + '⭐' + a[0] + ' ' + p + ' ' + b[2] + b[1] + '🍎 = ' + r + '</b>', ['🍎 = {' + b[0] + '}', '⭐ = {' + a[1] + '}'], 'Tìm 🍎 ở hàng đơn vị trước, rồi tìm ⭐ ở hàng chục (xem có nhớ 1 không). Phép tính đúng là ' + x[0] + ' ' + p + ' ' + x[1] + ' = ' + r + '.'); } }; }
  function tuSo(p, m) { return function () { var d = pick([['số bé nhất có ba chữ số', 100], ['số bé nhất có ba chữ số khác nhau', 102], ['số tròn trăm liền sau số 100', 200], ['số bé nhất có ba chữ số giống nhau', 111], ['số lớn nhất có một chữ số', 9]]), b, g = 0; do { b = rnd(215, 780); } while (g++ < 500 && nho(p === '+' ? d[1] : b, p === '+' ? b : d[1], p) > (m == null ? 1 : m));
    return so((p === '+' ? 'Tìm tổng của <b>' + b + '</b> và ' : 'Tìm hiệu của <b>' + b + '</b> và ') + d[0] + '.', tinh(b, d[1], p), '', cl(d[0]) + ' là ' + d[1] + '. ' + b + ' ' + p + ' ' + d[1] + ' = ' + tinh(b, d[1], p) + '.'); }; }
  function hieu(k) { return function () { var x = tru(k), n = Math.random() < 0.5;
    return so(n ? 'Số <b>' + x[0] + '</b> hơn số <b>' + x[1] + '</b> bao nhiêu đơn vị?' : 'Số <b>' + x[1] + '</b> kém số <b>' + x[0] + '</b> bao nhiêu đơn vị?', x[0] - x[1], 'đơn vị', 'Lấy số lớn trừ số bé: ' + x[0] + ' − ' + x[1] + ' = ' + (x[0] - x[1]) + '.'); }; }
  function nguoc(k) { return function () { var x = cong(k), a = x[0], b = x[1], s = a + b, c = Math.random() < 0.5, nm = pick(NAMES);
    return c ? so(nm + ' nghĩ một số. Lấy số đó cộng với ' + b + ' thì được ' + s + '. Hỏi ' + nm + ' nghĩ số nào?', a, '', 'Làm ngược lại: ' + s + ' − ' + b + ' = ' + a + '. Thử lại: ' + a + ' + ' + b + ' = ' + s + '.') : so(nm + ' nghĩ một số. Lấy số đó trừ đi ' + b + ' thì được ' + a + '. Hỏi ' + nm + ' nghĩ số nào?', s, '', 'Làm ngược lại: ' + a + ' + ' + b + ' = ' + s + '. Thử lại: ' + s + ' − ' + b + ' = ' + a + '.'); }; }
  D.t59 = { 2: [datTinh('+'), che('+', [0]), soSanh('+', [0]), function () { return nham(true); }, giaiSo('+', 0)], 3: [capSo('+'), khoiPhuc('+', [0]), tuSo('+', 0), nguoc([0]), loiGiai('+', 2)] };
  D.t60 = { 2: [ketQua('+', [1, 2]), che('+', [1, 2]), soSanh('+', [1, 2]), giai('+', 2, 0), loiGiai('+', 2, 0)], 3: [khoiPhuc('+', [1]), giai('+', 2, 1), tuSo('+'), deThua(2), tim('+', [1, 2])] };
  D.t61 = { 2: [datTinh('−'), che('−', [0]), hieu([0]), nham, giaiSo('−', 0)], 3: [capSo('−'), khoiPhuc('−', [0]), tuSo('−', 0), nguoc([0]), loiGiai('−', 2)] };
  D.t62 = { 2: [ketQua('−', [1, 2]), che('−', [1, 2]), hieu([1, 2]), giai('−', 2, 0), loiGiai('−', 2, 0)], 3: [khoiPhuc('−', [1]), giai('−', 2, 1), tim('−', [1, 2]), deThua(2), nguoc([1, 2])] };
  D.t63 = { 2: [giai('+−', 2), loiGiai('+−', 2), cauHoi('+−', 2), ketQua('+', [1, 2]), ketQua('−', [1, 2]), hieu([0, 1, 2])], 3: [haiBuoc(2), choSai('+−', 2), baiNao('+−', 2), deThua(2), giai('+−', 2, 1), nguoc([1, 2])] };
  /* bài toán một bước với số không nhớ (bài 59, 61) */
  function giaiSo(p, k) { return function () { var x, g = 0; do { x = de(p, 2, 0); } while (g++ < 200 && nho(x.a, x.b, p) !== k); return buoc(x.t + ' ' + x.hoi, ['<b>' + x.gi + '</b>', x.a + ' {' + x.p + '} {' + x.b + '} = {' + x.r + '} (' + x.u + ')'], x.v + ' ' + dung(x) + '.', { dau: '+−' }); }; }

  /* ---------- Toán · Bài 64. Thu thập, phân loại, kiểm đếm số liệu ---------- */
  var LOAI = [['🍎', 'táo', 'quả'], ['🍊', 'cam', 'quả'], ['🍌', 'chuối', 'quả'], ['🐟', 'cá', 'con'], ['🐥', 'gà con', 'con'], ['🐞', 'bọ rùa', 'con'], ['⚽', 'bóng', 'quả'], ['🎈', 'bóng bay', 'quả']];
  function ten(x) { return x[2] + ' ' + x[1]; }
  function baLoai() { var g = pick([[0, 1, 2], [3, 4, 5]]).map(function (i) { return LOAI[i]; }), c = sample([2, 3, 4, 5, 6, 7, 8], 3); return { g: g, c: c, L: shuffle([].concat.apply([], g.map(function (x, i) { return Array(c[i]).fill([x[0]]); }))) }; }
  function m64_bang() { var x = baLoai();
    return buoc('Con đếm từng loại rồi điền vào bảng kiểm đếm:', x.g.map(function (y, i) { return y[0] + ' ' + cl(y[1]) + ': {' + x.c[i] + '} ' + y[2]; }), 'Đếm xong mỗi cái thì gạch đi để khỏi sót: ' + x.g.map(function (y, i) { return x.c[i] + ' ' + ten(y); }).join(', ') + '.', { v: raiSVG(x.L) }); }
  function m64_vach() { var a = rnd(6, 19), t = pick(['số xe đạp', 'số bạn thích đọc truyện', 'số chim trên cây', 'số chiếc ô']);
    return so('Bạn Nam kiểm đếm ' + t + ' bằng cách gạch vạch. Bạn đã đếm được bao nhiêu?', a, '', 'Mỗi nhóm có 5 vạch. Có ' + Math.floor(a / 5) + ' nhóm 5 vạch' + (a % 5 ? ' và ' + a % 5 + ' vạch lẻ' : '') + ': ' + a + '.', '<div style="font-size:0">' + vach(a) + '</div>'); }
  var MAU = [['#FA5252', 'đỏ'], ['#339AF0', 'xanh dương'], ['#FCC419', 'vàng']], HINH = [['tron', 'hình tròn'], ['tg', 'hình tam giác'], ['vuong', 'hình vuông']];
  function m64_hai() { var k = sample(HINH, 2), m = sample(MAU, 2), c = [rnd(2, 5), rnd(1, 5), rnd(1, 5), rnd(1, 4)], L = [], i = rnd(0, 3); [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (z, j) { for (var q = 0; q < c[j]; q++) L.push([k[z[0]][0], m[z[1]][0]]); });
    var z = [[0, 0], [0, 1], [1, 0], [1, 1]][i], nm = k[z[0]][1] + ' màu ' + m[z[1]][1];
    return so('Trong hình có bao nhiêu <b>' + nm + '</b>?', c[i], 'hình', 'Phải đúng cả hai điều: là ' + k[z[0]][1] + ' và có màu ' + m[z[1]][1] + '. Có ' + c[i] + ' hình.', raiSVG(shuffle(L))); }
  function m64_hon() { var x = baLoai(), mx = Math.max.apply(null, x.c), mn = Math.min.apply(null, x.c), i = x.c.indexOf(mx), j = x.c.indexOf(mn);
    return buoc('Con đếm các loại trong hình rồi điền vào ô trống:', ['Loại nhiều nhất có {' + mx + '} ' + x.g[i][2] + '.', 'Loại ít nhất có {' + mn + '} ' + x.g[j][2] + '.', 'Loại nhiều nhất hơn loại ít nhất {' + (mx - mn) + '} ' + x.g[i][2] + '.'], 'Nhiều nhất là ' + x.g[i][1] + ' (' + mx + '), ít nhất là ' + x.g[j][1] + ' (' + mn + '). ' + mx + ' − ' + mn + ' = ' + (mx - mn) + '.', { v: raiSVG(x.L) }); }
  function m64_conlai() { var a = rnd(9, 15), b = rnd(6, 12), c = rnd(4, 9), n = a + b + c, t = pick([['đá bóng', 'nhảy dây', 'cờ vua'], ['vẽ tranh', 'hát', 'đọc truyện'], ['bơi', 'cầu lông', 'bóng rổ']]);
    return buoc('Cô hỏi ' + n + ' bạn lớp 2A, mỗi bạn chọn một hoạt động thích nhất. Có ' + a + ' bạn thích ' + t[0] + ', ' + b + ' bạn thích ' + t[1] + ', các bạn còn lại thích ' + t[2] + '. Con điền vào ô trống:', ['Số bạn thích ' + t[0] + ' và ' + t[1] + ': ' + a + ' {+} {' + b + '} = {' + (a + b) + '} (bạn)', 'Số bạn thích ' + t[2] + ': ' + n + ' {−} {' + (a + b) + '} = {' + c + '} (bạn)'], a + ' + ' + b + ' = ' + (a + b) + '. ' + n + ' − ' + (a + b) + ' = ' + c + ' (bạn).', { dau: '+−' }); }
  function m64_ket() { var x = baLoai(), i = x.c.indexOf(Math.max.apply(null, x.c)), j = x.c.indexOf(Math.min.apply(null, x.c)), k = 3 - i - j, g = x.g.map(function (y) { return y[1]; }), n = tong(x.c);
    var D1 = ['Số ' + g[i] + ' nhiều nhất', 'Số ' + g[k] + ' nhiều hơn số ' + g[j], 'Có tất cả ' + n + ' ' + x.g[0][2]], S = ['Số ' + g[j] + ' nhiều nhất', 'Số ' + g[k] + ' ít nhất', 'Số ' + g[i] + ' ít hơn số ' + g[k], 'Có tất cả ' + (n + 2) + ' ' + x.g[0][2]];
    return chon('Bảng kiểm đếm cho biết: ' + x.g.map(function (y, q) { return '<b>' + x.c[q] + '</b> ' + ten(y); }).join(', ') + '. Câu nào <b>đúng</b>?', pick(D1), sample(S, 3), 'So sánh ' + x.c.join(', ') + ': nhiều nhất là ' + g[i] + ', ít nhất là ' + g[j] + ', tất cả là ' + n + '.', { l: 'list' }); }
  D.t64 = { 2: [m64_bang, m64_vach, m64_hai, uocChuc(2, 5)], 3: [m64_hon, m64_conlai, m64_ket, m64_hai, uocChuc(4, 7)] };

  /* ---------- Toán · Bài 65. Biểu đồ tranh (mỗi hình là 2, 5 hoặc 10) ---------- */
  var BDT = [
    ['Số sách các tổ đã đọc', '📕', 'quyển sách', ['Tổ Một', 'Tổ Hai', 'Tổ Ba', 'Tổ Bốn'], 'đọc được', 'quyển'],
    ['Số cây các lớp trồng được', '🌳', 'cây', ['Lớp 2A', 'Lớp 2B', 'Lớp 2C', 'Lớp 2D'], 'trồng được', 'cây'],
    ['Số bông hoa các bạn hái được', '🌼', 'bông hoa', ['Lan', 'Mai', 'Hà', 'Chi'], 'hái được', 'bông'],
    ['Số cá các bác câu được', '🐟', 'con cá', ['Bác An', 'Bác Tư', 'Bác Ba', 'Bác Năm'], 'câu được', 'con'],
    ['Số cốc nước cam bán được', '🧃', 'cốc', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], 'bán được', 'cốc']];
  function bd(k) { var T = pick(BDT), c = sample(k === 10 ? [1, 2, 3, 4, 5, 6] : [2, 3, 4, 5, 6, 7], 4), nx = /^Thứ/.test(T[3][0]) ? function (i) { return T[3][i].replace('Thứ', 'thứ'); } : function (i) { return /^(Tổ|Lớp|Bác)/.test(T[3][i]) ? T[3][i].charAt(0).toLowerCase() + T[3][i].slice(1) : T[3][i]; };
    return { T: T, c: c, k: k, v: tranh(T[0], T[3].map(function (x, i) { return [x, c[i]]; }), T[1], k, T[2]), n: nx, ngay: /^Thứ/.test(T[3][0]) }; }
  function gt(x, i) { return x.k === 10 ? (x.c[i] > 1 ? Array(x.c[i]).fill(10).join(' + ') + ' = ' : '') + 10 * x.c[i] : x.k + ' × ' + x.c[i] + ' = ' + x.k * x.c[i]; }
  function hoiSL(x, i) { return x.ngay ? cl(x.n(i)) + ' bán được bao nhiêu ' + x.T[2] + '?' : cl(x.n(i)) + ' ' + x.T[4] + ' bao nhiêu ' + x.T[2] + '?'; }
  function m65_doc(ks) { return function () { var x = bd(pick(ks || [2, 5])), i = rnd(0, 3);
    return so(hoiSL(x, i), x.k * x.c[i], x.T[5], 'Hàng “' + x.T[3][i] + '” có ' + x.c[i] + ' hình, mỗi hình là ' + x.k + ' ' + x.T[2] + ': ' + gt(x, i) + '.', x.v); }; }
  function m65_hon() { var x = bd(pick([2, 5])), i, j; do { i = rnd(0, 3); j = rnd(0, 3); } while (x.c[i] <= x.c[j]); var d = x.c[i] - x.c[j];
    return so(cl(x.n(i)) + ' ' + x.T[4] + ' nhiều hơn ' + x.n(j) + ' bao nhiêu ' + x.T[2] + '?', d * x.k, x.T[5], cl(x.n(i)) + ' hơn ' + x.n(j) + ' ' + d + ' hình. Mỗi hình là ' + x.k + ' ' + x.T[2] + ', nên hơn ' + x.k + ' × ' + d + ' = ' + d * x.k + '.', x.v); }
  function m65_ai() { var x = bd(pick([2, 5])), i = rnd(0, 3);
    return thu((x.ngay ? 'Ngày nào' : /^(Tổ|Lớp)/.test(x.T[3][0]) ? (/^Tổ/.test(x.T[3][0]) ? 'Tổ nào' : 'Lớp nào') : 'Ai') + ' ' + x.T[4] + ' đúng <b>' + x.k * x.c[i] + '</b> ' + x.T[2] + '?', x.T[3], i, x.k * x.c[i] + ' ' + x.T[2] + ' thì có ' + x.c[i] + ' hình (' + gt(x, i) + '). Đó là hàng “' + x.T[3][i] + '”.', { v: x.v, k: x.c.join() }); }
  function m65_ve() { var x = pick(BDT), k = pick([2, 5]), n = rnd(3, 9), i = rnd(0, 3);
    return so('Trong biểu đồ tranh, mỗi ' + x[1] + ' là <b>' + k + '</b> ' + x[2] + '. Muốn biểu thị <b>' + k * n + '</b> ' + x[2] + ' thì cần vẽ mấy hình ' + x[1] + '?', n, 'hình', k * n + ' : ' + k + ' = ' + n + ' (hình).'); }
  function m65_tong() { var x = bd(pick([5, 10])), i = rnd(0, 3), j = (i + rnd(1, 3)) % 4, a = x.k * x.c[i], b = x.k * x.c[j];
    return buoc('Con đọc biểu đồ rồi điền vào ô trống:', [cl(x.n(i)) + ' ' + x.T[4] + ' {' + a + '} ' + x.T[2] + '.', cl(x.n(j)) + ' ' + x.T[4] + ' {' + b + '} ' + x.T[2] + '.', 'Cả hai ' + (x.ngay ? 'ngày ' : '') + 'được: {' + a + '} {+} {' + b + '} = {' + (a + b) + '} (' + x.T[5] + ')'], 'Mỗi hình là ' + x.k + ' ' + x.T[2] + '. ' + a + ' + ' + b + ' = ' + (a + b) + ' (' + x.T[5] + ').', { v: x.v, dau: '+−' }); }
  function m65_ket() { var x = bd(pick([2, 5, 10])), S = x.c.map(function (_, i) { return i; }).sort(function (a, b) { return x.c[b] - x.c[a]; }), n = x.n, k = x.k;
    var D1 = [cl(n(S[0])) + ' ' + x.T[4] + ' nhiều nhất', cl(n(S[2])) + ' ' + x.T[4] + ' nhiều hơn ' + n(S[3]), cl(n(S[1])) + ' ' + x.T[4] + ' ' + k * x.c[S[1]] + ' ' + x.T[2]], W = [cl(n(S[1])) + ' ' + x.T[4] + ' nhiều nhất', cl(n(S[2])) + ' ' + x.T[4] + ' ít nhất', cl(n(S[0])) + ' ' + x.T[4] + ' ' + x.c[S[0]] + ' ' + x.T[2], cl(n(S[3])) + ' ' + x.T[4] + ' nhiều hơn ' + n(S[2])];
    return chon('Nhìn biểu đồ, câu nào <b>đúng</b>?', pick(D1), sample(W, 3), 'Đếm hình ở mỗi hàng, nhớ mỗi hình là ' + k + ' ' + x.T[2] + ': ' + x.T[3].map(function (t, i) { return n(i) + ' ' + k * x.c[i]; }).join(', ') + '.', { v: x.v, l: 'list', k: x.c.join() }); }
  function m65_them() { var x = bd(pick([2, 5])), S = [0, 1, 2, 3].sort(function (a, b) { return x.c[b] - x.c[a]; }), i = S[0], j = S[rnd(1, 3)], d = x.c[i] - x.c[j];
    return buoc((x.ngay ? cl(x.n(j)) + ' phải bán thêm' : cl(x.n(j)) + ' muốn bằng ' + x.n(i) + ' thì cần thêm') + ' bao nhiêu ' + x.T[2] + (x.ngay ? ' nữa thì bằng ' + x.n(i) : ' nữa') + '?', ['Hai hàng hơn kém nhau {' + d + '} hình.', 'Mỗi hình là {' + x.k + '} ' + x.T[2] + ', nên cần thêm {' + d * x.k + '} ' + x.T[2] + '.'], x.c[i] + ' − ' + x.c[j] + ' = ' + d + ' (hình). ' + x.k + ' × ' + d + ' = ' + d * x.k + ' (' + x.T[5] + ').', { v: x.v }); }
  D.t65 = { 2: [m65_doc(), m65_hon, m65_ai, m65_ve], 3: [m65_tong, m65_ket, m65_them, m65_doc([10])] };

  /* ---------- Toán · Bài 66. Chắc chắn, có thể, không thể ---------- */
  var CKT = ['Chắc chắn', 'Có thể', 'Không thể'];
  function m66_xx() { var k = rnd(1, 6), m = rnd(3, 4), L = [pick([['Được mặt có ít hơn 7 chấm', 0], ['Được mặt có từ 1 chấm trở lên', 0]]), ['Được mặt có ' + k + ' chấm', 1], ['Được mặt có nhiều hơn ' + m + ' chấm', 1], pick([['Được mặt có 7 chấm', 2], ['Được mặt có 0 chấm', 2], ['Được mặt có nhiều hơn 6 chấm', 2]])];
    return nhomK('Gieo một con xúc xắc có các mặt từ 1 đến 6 chấm. Xếp mỗi chuyện vào đúng nhóm:', L, 'Xúc xắc chỉ có các mặt 1, 2, 3, 4, 5, 6 chấm. Mặt nào cũng đúng thì chắc chắn, có mặt đúng có mặt không thì có thể, không mặt nào đúng thì không thể.'); }
  function m66_the() { var s = rnd(1, 4), T = shuffle([0, 1, 2, 3].map(function (i) { return s + i * 2; })), mx = s + 6, L = [pick([['Lấy được số bé hơn ' + (mx + 1), 0], ['Lấy được số lớn hơn 0', 0]]), ['Lấy được số ' + pick(T), 1], ['Lấy được số lớn hơn ' + (s + 2), 1], pick([['Lấy được số lớn hơn ' + (mx + 1), 2], ['Lấy được số ' + (s + 1 + 2 * rnd(0, 2)), 2]])];
    return nhomK('Có bốn thẻ ghi các số ' + T.join(', ') + '. Nhắm mắt lấy một thẻ. Xếp mỗi chuyện vào đúng nhóm:', L, 'Trên thẻ chỉ có các số ' + T.slice().sort(function (x, y) { return x - y; }).join(', ') + '. Thẻ nào cũng đúng thì chắc chắn, có thẻ đúng có thẻ không thì có thể, không thẻ nào đúng thì không thể.'); }
  function hop(a, b, c) { return boxSVG(shuffle([].concat(Array(a).fill('do'), Array(b).fill('xanh'), Array(c || 0).fill('vang')))).replace('width="300"', 'width="150"'); }
  function m66_hopnao() { var k = rnd(0, 2), G = [hop(4, 0), hop(2, 3), hop(0, 5)], o = shuffle([0, 1, 2]), m = pick(['đỏ', 'xanh']), dung1 = m === 'đỏ' ? k : 2 - k;
    return thu('Hộp nào khi nhắm mắt lấy một quả thì <b>' + CKT[k].toLowerCase() + '</b> lấy được bóng màu <b>' + m + '</b>?', o.map(function (i) { return G[i]; }), o.indexOf(dung1), ['Hộp chỉ có bóng ' + m + ' thì chắc chắn lấy được bóng ' + m + '.', 'Hộp có cả bóng đỏ và bóng xanh thì có thể lấy được bóng ' + m + '.', 'Hộp không có bóng ' + m + ' thì không thể lấy được bóng ' + m + '.'][k], { h: 1, l: 'pics', k: o.join('') + m }); }
  function m66_chuyen() { var A = [['Ngày mai mặt trời mọc ở phía đông.', 0], ['Tháng Hai có 31 ngày.', 2], ['Tuần sau trời có mưa.', 1], ['Em tung đồng xu và được mặt sấp.', 1], ['Hôm nay là thứ Sáu thì ngày mai là thứ Bảy.', 0], ['Một ngày có 30 giờ.', 2], ['Em gặp bạn cũ ở công viên.', 1], ['Con cá sống được trên cây như con chim.', 2], ['Năm nay em 8 tuổi thì năm sau em 9 tuổi.', 0], ['Đội em thắng trận kéo co.', 1]], k = rnd(0, 2), d = pick(A.filter(function (x) { return x[1] === k; })), s = sample(A.filter(function (x) { return x[1] !== k && !(k === 1 && x[1] === 0); }), 2);
    return chon('Chuyện nào <b>' + CKT[k].toLowerCase() + '</b> xảy ra?', d[0], s.map(function (x) { return x[0]; }), ['Chuyện này lúc nào cũng đúng nên chắc chắn xảy ra.', 'Chuyện này lúc xảy ra, lúc không, nên là có thể.', 'Chuyện này không bao giờ xảy ra được.'][k], { l: 'list' }); }
  function m66_bo() { var a = rnd(2, 5), b = rnd(2, 5);
    return so('Trong hộp có ' + a + ' quả bóng đỏ và ' + b + ' quả bóng xanh. Phải bỏ ra ngoài ít nhất mấy quả bóng xanh để khi nhắm mắt lấy một quả thì <b>chắc chắn</b> được bóng đỏ?', b, 'quả', 'Còn một quả bóng xanh là vẫn chưa chắc chắn. Phải bỏ ra hết cả ' + b + ' quả bóng xanh.', boxSVG(shuffle([].concat(Array(a).fill('do'), Array(b).fill('xanh'))))); }
  function m66_lay() { var a = rnd(2, 5), b = rnd(2, 4);
    return so('Trong hộp có ' + a + ' quả bóng đỏ và ' + b + ' quả bóng xanh. Nhắm mắt lấy ra, phải lấy <b>ít nhất</b> mấy quả để <b>chắc chắn</b> có một quả bóng đỏ?', b + 1, 'quả', 'Không may nhất thì ' + b + ' quả đầu đều là bóng xanh. Lấy thêm 1 quả nữa chắc chắn là bóng đỏ: ' + b + ' + 1 = ' + (b + 1) + ' (quả).', boxSVG(shuffle([].concat(Array(a).fill('do'), Array(b).fill('xanh'))))); }
  function m66_cau() { var a = rnd(2, 4), b = rnd(1, 3), T = ['Có thể lấy được bóng đỏ', 'Có thể lấy được bóng xanh', 'Không thể lấy được bóng vàng'], F1 = ['Chắc chắn lấy được bóng đỏ', 'Không thể lấy được bóng xanh', 'Chắc chắn lấy được bóng xanh', 'Có thể lấy được bóng vàng'];
    return chon('Nhắm mắt lấy một quả bóng trong hộp này. Câu nào <b>đúng</b>?', pick(T), sample(F1, 3), 'Hộp có bóng đỏ và bóng xanh, không có bóng vàng. Vậy có thể lấy được bóng đỏ hoặc bóng xanh, không thể lấy được bóng vàng.', { v: boxSVG(shuffle([].concat(Array(a).fill('do'), Array(b).fill('xanh')))), l: 'list', k: a + '_' + b }); }
  D.t66 = { 2: [m66_xx, m66_the, m66_hopnao, m66_chuyen], 3: [m66_bo, m66_lay, m66_cau, m66_the] };
  D.t67 = { 2: [m64_bang, m64_vach, m64_hai, m65_doc(), m65_ai, uocChuc(3, 6)], 3: [m64_hon, m64_conlai, m64_ket, m65_tong, m65_ket] };

  /* ---------- Toán · Bài 72. Ôn tập hình học: đếm hình trong một hình ---------- */
  function hv(b) { return '<svg viewBox="0 0 220 150" width="240" role="img" aria-label="Hình cần đếm"><g fill="#E7F5FF" stroke="currentColor" stroke-width="4" stroke-linejoin="round">' + b + '</g></svg>'; }
  var DEM = [
    [2, '<path d="M110 12L205 136H15Z"/><path d="M110 12L95 136"/>', 'hình tam giác', 3, 'Hai hình nhỏ và một hình to ghép từ hai hình nhỏ: 2 + 1 = 3.'],
    [2, '<path d="M14 26H206V126H14Z"/><path d="M90 26V126"/>', 'hình tứ giác', 3, 'Hai hình nhỏ và một hình to bên ngoài: 2 + 1 = 3.'],
    [2, '<path d="M110 12L205 136H15Z"/><path d="M62 74H158"/>', 'hình tam giác', 2, 'Hình tam giác nhỏ ở trên và hình tam giác to bên ngoài: có 2 hình.'],
    [2, '<path d="M50 12H170V132H50Z"/><path d="M50 12L170 132"/>', 'hình tam giác', 2, 'Đoạn thẳng chia hình thành 2 hình tam giác.'],
    [2, '<path d="M14 126L60 26H206V126Z"/><path d="M60 26V126"/>', 'hình tứ giác', 2, 'Hình tứ giác bên phải và hình tứ giác to bên ngoài: có 2 hình. Phần bên trái là hình tam giác.'],
    [3, '<path d="M14 26H206V126H14Z"/><path d="M78 26V126M142 26V126"/>', 'hình tứ giác', 6, 'Có 3 hình nhỏ, 2 hình ghép đôi và 1 hình to: 3 + 2 + 1 = 6.'],
    [3, '<path d="M110 12L205 136H15Z"/><path d="M110 12L80 136M110 12L140 136"/>', 'hình tam giác', 6, 'Có 3 hình nhỏ, 2 hình ghép đôi và 1 hình to: 3 + 2 + 1 = 6.'],
    [3, '<path d="M50 12H170V132H50Z"/><path d="M50 12L170 132M170 12L50 132"/>', 'hình tam giác', 8, 'Có 4 hình nhỏ và 4 hình ghép từ hai hình nhỏ: 4 + 4 = 8.'],
    [3, '<path d="M110 12L205 136H15Z"/><path d="M110 12V136M62 74H158"/>', 'hình tam giác', 6, 'Có 3 hình ở nửa trên (hai hình nhỏ, một hình ghép) và 3 hình to (hai nửa, cả hình): 3 + 3 = 6.'],
    [3, '<path d="M30 16H190V134H30Z"/><path d="M110 16V134M30 75H190"/>', 'hình tứ giác', 9, 'Có 4 hình nhỏ, 4 hình ghép đôi và 1 hình to: 4 + 4 + 1 = 9.'],
    [3, '<path d="M110 12L205 136H15Z"/><path d="M78 54H142M46 95H174"/>', 'hình tam giác', 3, 'Có 1 hình nhỏ, 1 hình vừa và 1 hình to lồng vào nhau: 1 + 1 + 1 = 3.'],
    [2, '<path d="M40 70H180V138H40Z"/><path d="M40 70L110 12L180 70Z"/><path d="M40 70L180 138"/>', 'hình tam giác', 3, 'Mái nhà là 1 hình, đoạn thẳng chia thân nhà thành 2 hình nữa: 1 + 2 = 3.']];
  function demHinh(lv) { return function () { var x = pick(DEM.filter(function (y) { return y[0] === lv; })); return so('Hình vẽ dưới đây có bao nhiêu <b>' + x[2] + '</b>?', x[3], 'hình', x[4] + ' Con đếm hình nhỏ trước, rồi đến hình ghép.', hv(x[1])); }; }
  window.L2_DEMHINH = demHinh;   /* muc-l2c.js dùng cho bài 26 */
  window.L2_TK = { vach: vach, raiSVG: raiSVG, bd: bd, hop: hop, BDT: BDT, HINH: HINH, MAU: MAU };   /* muc-l2c.js dùng cho bài 64–67 */
  function m72_ve() { var a = rnd(12, 30), b = rnd(11, 30), c = rnd(10, 30), n = a + b + c;
    return buoc('Chú kiến bò theo đường gấp khúc ABCD, biết AB = ' + a + ' cm, BC = ' + b + ' cm, CD = ' + c + ' cm. Đến C chú nghỉ một lúc rồi mới bò tiếp đến D. Con điền vào ô trống:', ['Từ A đến C, chú kiến bò: ' + a + ' {+} {' + b + '} = {' + (a + b) + '} (cm)', 'Cả đường gấp khúc dài: {' + (a + b) + '} {+} {' + c + '} = {' + n + '} (cm)'], 'Cộng lần lượt các đoạn: ' + a + ' + ' + b + ' + ' + c + ' = ' + n + ' (cm).', { dau: '+−' }); }
  function goi(id, lv) { return ((D[id] || {})[lv] || []).slice(); }

  /* ---------- Toán · Bài 68–75. Ôn tập cuối năm: trộn dạng của các bài đã học ---------- */
  D.t68 = { 2: [m51_ke, m51_khuyet, m51_doc, m52_thieu, m52_hop, m53_ai, m53_giua, m49_thung, uocChuc(3, 7)], 3: [m51_the, m51_do, m51_dac, m52_qua, m53_chu, m53_the, m53_suy, m53_dem] };
  D.t69 = { 2: goi('t33', 2).concat(giai('+−', 1, 0), loiGiai('+−', 1), cauHoi('+−', 1)), 3: goi('t33', 3).concat(haiBuoc(1), choSai('+−', 1), deThua(1), baiNao('+−', 1)) };
  D.t70 = { 2: [ketQua('+', [1, 2]), ketQua('−', [1, 2]), che('+', [0, 1]), che('−', [0, 1]), giai('+−', 2), soSanh('+', [1, 2]), nham], 3: [khoiPhuc('+', [1]), khoiPhuc('−', [1]), haiBuoc(2), choSai('+−', 2), tim('+', [1, 2]), tim('−', [1, 2]), nguoc([1, 2])] };
  D.t71 = { 2: goi('t45', 2).concat(chonPhep('×:'), giai('×:', 1), loiGiai('×:', 1)), 3: goi('t45', 3).concat(baiNao('×:', 1), cauHoi('×:', 1), deThieu) };
  D.t72 = { 2: goi('t34', 2).concat(demHinh(2), m46_khong, m46_lan, m46_quy(2)), 3: goi('t34', 3).concat(demHinh(3), m72_ve, m46_quy(3), m46_robot) };
  D.t73 = { 2: goi('t35', 2).concat(m55_so, m55_gop, m55_uoc, m56_thieu, m57_dai), 3: goi('t35', 3).concat(m55_cat, m55_xep, m56_lai, m57_lan, m57_gang) };
  D.t74 = { 2: [m64_bang, m64_vach, m65_doc(), m65_hon, m65_ai, m66_xx, m66_the, m66_hopnao], 3: [m64_conlai, m65_tong, m65_ket, m65_them, m66_bo, m66_lay, m66_cau] };
  D.t75 = { 2: [m51_ke, m52_thieu, m53_ai, ketQua('+', [1, 2]), ketQua('−', [1, 2]), giai('+−×:', 1), loiGiai('+−×:', 1), m55_so, m56_thieu, m65_doc(), m66_xx, demHinh(2)], 3: [m51_do, m53_the, haiBuoc(2), haiBuoc(1), choSai('+−', 2), baiNao('+−×:', 1), khoiPhuc('+', [1]), m55_cat, m56_lai, m65_ket, m66_lay, demHinh(3)] };

  /* ---------- Bài đã có Mức 2, 3: nối thêm câu tự chọn phép tính, câu lời giải, đếm hình ---------- */
  function them(id, lv, L) { if (D[id] && D[id][lv]) D[id][lv] = D[id][lv].concat(L); }
  them('t33', 2, [giai('+−', 1, 0), loiGiai('+−', 1)]); them('t33', 3, [cauHoi('+−', 1), giai('+−', 1, 1), choSai('+−', 1), deThua(1)]);
  them('t34', 2, [demHinh(2)]); them('t34', 3, [demHinh(3), m72_ve]);
  them('t36', 2, [giai('+−', 1, 0), loiGiai('+−', 1), demHinh(2)]); them('t36', 3, [haiBuoc(1), choSai('+−', 1), baiNao('+−', 1), deThieu, demHinh(3)]);
  them('t37', 3, [chonPhep('×')]); them('t39', 3, [giai('×', 1)]); them('t40', 3, [giai('×', 1)]);
  them('t41', 3, [loiGiai(':', 1)]); them('t43', 3, [giai(':', 1)]); them('t44', 3, [giai(':', 1)]);
  them('t45', 2, [chonPhep('×:')]); them('t45', 3, [giai('×:', 1), baiNao('×:', 1), loiGiai('×:', 1)]);

  /* ---------- Câu Mức 1 nối thêm (cho bài ít dạng) ---------- */
  function g37_nhin() { var n = pick([2, 3, 4, 5]), k = rnd(2, 5), it = pick(GITEMS); if (n === k) return g37_nhin();
    return chon('Nhìn tranh, phép nhân nào đúng?', n + ' × ' + k + ' = ' + n * k, [n + ' + ' + k + ' = ' + (n + k), n + ' × ' + (k + 1) + ' = ' + n * (k + 1), (n + 1) + ' × ' + k + ' = ' + (n + 1) * k], 'Mỗi ' + it[2] + ' có ' + n + ' ' + it[1] + ', có ' + k + ' ' + it[2] + ': ' + n + ' được lấy ' + k + ' lần, viết ' + n + ' × ' + k + ' = ' + n * k + '.', { v: groupsVis(n, k, it), k: it[1] }); }
  function g37_tong() { var a = rnd(2, 5), k = rnd(3, 4), b = a === 2 ? 3 : a - 1, L = Array(k).fill(a), S = [L.slice(0, k - 1).concat(b), [b].concat(L.slice(1, k - 1), a + 1)];
    return chon('Tổng nào viết được thành phép nhân?', L.join(' + '), S.map(function (x) { return x.join(' + '); }), 'Các số hạng phải bằng nhau: ' + L.join(' + ') + ' = ' + a + ' × ' + k + '.'); }
  function g42_viet() { var n = pick([2, 5]), k = pick([3, 4, 6, 7, 8, 9]), p = n * k;
    return chon('Viết phép chia có số bị chia là <b>' + p + '</b> và số chia là <b>' + n + '</b>:', p + ' : ' + n + ' = ' + k, [n + ' : ' + p + ' = ' + k, p + ' − ' + n + ' = ' + (p - n), n + ' × ' + k + ' = ' + p], 'Số bị chia viết trước, số chia viết sau dấu chia: ' + p + ' : ' + n + ' = ' + k + '.'); }
  function g42_so() { var n = pick([2, 5]), k = pick([3, 4, 6, 7, 8, 9]), p = n * k, i = rnd(0, 2);
    return so('Trong phép chia <b>' + p + ' : ' + n + ' = ' + k + '</b>, ' + ['số bị chia', 'số chia', 'thương'][i] + ' là số nào?', [p, n, k][i], '', p + ' là số bị chia, ' + n + ' là số chia, ' + k + ' là thương.'); }
  var THEM1 = { t1: [uocChuc(2, 6)], t9: [loiGiai('+−', 0, 0)], t13: [loiGiai('+−', 0, 0)], t21: [loiGiai('+', 1), giai('+', 1, 0)], t24: [loiGiai('−', 1), giai('−', 1, 0)], t37: [g37_nhin, g37_tong], t42: [g42_viet, g42_so], t57: [m57_dung, m55_uoc] };
  try { Object.keys(THEM1).forEach(function (id) { if (REG[id] && REG[id].gens) REG[id].gens.push.apply(REG[id].gens, THEM1[id]); }); } catch (e) { }
})();
