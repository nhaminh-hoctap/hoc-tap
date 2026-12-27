/* ===== 🧰 muc-h.js – HÀM VIẾT CÂU DÙNG CHUNG CHO MỨC 2, MỨC 3 (lớp 1, 2, 3, 5, 7; 23/12/2026) =====
   Rút ra từ muc-l2b.js. Tệp câu hỏi của từng lớp nạp sau tệp này rồi lấy hàm từ window.MUC_H.
   Đáp án đúng ghi trước, máy tự xáo. Số từ 1 000 trở lên viết cách lớp nghìn (S). */
(function () {
  if (window.MUC_H) return;
  function S(n) { return typeof N5 === 'function' && Number.isInteger(n) ? N5(n) : String(n); }
  function cl(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function f(s, v) { return String(s).replace(/\{(\w)\}/g, function (m, k) { return v[k] == null ? m : typeof v[k] === 'number' ? S(v[k]) : v[k]; }); }   /* thay {a}, {A}… trong lời văn */
  function so(q, a, u, e, v, o) { return Q_number(Object.assign({ prompt: q, answer: a, unit: u || '', explain: e, visual: v || '', key: q + (v ? '#' + v.replace(/\d+\.\d|[^0-9?a-z]/g, '').slice(-60) + a : '') }, o || {})); }
  /* nút bấm xếp các phần con thành cột: chữ có thẻ <b>, phân số… phải gói trong một thẻ để đọc liền một câu; hình vẽ, bảng thì để nguyên */
  function gom(x) { return /<(svg|img|table|div)/.test(x) || !/</.test(x) ? x : '<span>' + x + '</span>'; }
  function chon(q, dung, sai, e, o) { o = o || {}; var g = o.h ? gom : String; return Q_choice({ prompt: q, correct: g(dung), wrong: uniq(sai).filter(function (x) { return x !== dung; }).map(g), explain: e, visual: o.v || '', layout: o.l || 'grid', optHtml: !!o.h, max: o.max, key: q + '#' + dung + (o.k || '') }); }
  function thu(q, L, i, e, o) { o = o || {}; return Q_choice({ prompt: q, options: o.h ? L.map(gom) : L, answer: i, explain: e, visual: o.v || '', layout: o.l || 'grid', optHtml: !!o.h, key: q + '#' + i + (o.k || '') }); }   /* giữ nguyên thứ tự các ý */
  function nhieu(q, dung, sai, e, o) { o = o || {}; return Q_multi({ prompt: q + ' <small>(chạm hết các ô đúng)</small>', correct: o.h ? dung.map(gom) : dung, wrong: o.h ? sai.map(gom) : sai, explain: e, visual: o.v || '', optHtml: !!o.h, key: q + '#' + dung.join() + (o.k || '') }); }
  function buoc(q, L, e, o) { o = o || {}; return { type: 'steps', prompt: q, visual: o.v || '', lines: L, dau: o.dau || '', comma: o.comma || 0, nam: o.nam || 0, am: o.am || 0, gon: o.gon || 0, explain: e, key: q + '#' + L.join('|') + (o.k || '') }; }   /* dau: các dấu phép tính có trên bàn phím, ví dụ '+−'; nam: có ô ghi năm, không tách nghìn; am: có phím ± để ghi số âm (lớp 7) */
  function dauSo(t, p, c, e) { t = typeof t === 'number' ? S(t) : t; p = typeof p === 'number' ? S(p) : p; return Q_choice({ prompt: 'Chọn dấu thích hợp:<br><span class="cmp">' + t + ' <span class="blank">?</span> ' + p + '</span>', options: ['>', '<', '='], answer: ['>', '<', '='].indexOf(c), layout: 'sym', explain: e, key: t + '_' + p }); }
  function dau3(a, b) { return a > b ? '>' : a < b ? '<' : '='; }
  function xep(q, L, e, o) { L = L.map(String); return Q_order(Object.assign({ prompt: q, tokens: L, accepts: [L], explain: e, key: q + '#' + L.join('|') }, o || {})); }
  /* số và đơn vị đo đứng liền nhau, không để đơn vị rơi xuống dòng dưới (số từ 100 000 thì để ngắt được) */
  function lien(t) { return typeof t === 'string' ? t.replace(/(\d+(?:[ \u00a0]\d{3})*(?:,\d+)?) (?=(?:km|m|dm|cm|mm|kg|g|tấn|tạ|yến|lít|l|ml|ha|giờ|phút|giây|ngày|tuần|tháng|năm)(?![a-zà-ỹđ]))/g, function (m, a) { return a.length > 6 ? m : a + '\u00a0'; }) : t; }
  /* thẻ chữ to: chữ dài quá 5 kí tự thì cỡ vừa (vua) cho khỏi ngắt dòng trên điện thoại, quá 12 thì cỡ thường */
  function coChu(P) { return P.reduce(function (d, x) { return Math.max.apply(null, [d].concat(x.map(function (t) { return String(t).replace(/<svg[\s\S]*?<\/svg>/g, '@').replace(/<[^>]+>/g, '').replace(/(\d[\d ]*)\/(\d[\d ]*)/g, function (m, a, b) { return a.length > b.length ? a : b; }).trim().length; }))); }, 0); }
  function noi(q, P, e, o) { P = P.map(function (x) { return x.map(lien); }); if (o && o.big) { var d = coChu(P); if (d > 5) o = Object.assign({}, o, d > 12 ? { big: false } : { vua: 1 }); } return Q_match(Object.assign({ prompt: q, pairs: o && o.html ? P.map(function (x) { return x.map(gom); }) : P, explain: e, key: q + '#' + P.map(function (x) { return x[0]; }).join('|') }, o || {})); }
  function nhom(q, bins, items, e, o) { return Q_sort(Object.assign({ prompt: q, bins: bins, items: items.map(function (x) { return [lien(x[0]), x[1]]; }), explain: e, key: q + '#' + items.map(function (x) { return x[0]; }).join('|') }, o || {})); }
  function hai(t) { return sample(NAMES.filter(function (n) { return n !== 'Trang' || !/trang/.test(t || ''); }), 2); }   /* bài nói về số trang thì không dùng tên Trang */
  function tinh(a, b, p) { return p === '+' ? a + b : p === '−' ? a - b : p === '×' ? a * b : a / b; } function gtri(s) { s = String(s).replace(/[^\d()+−×:]/g, ''); while (/\(/.test(s)) s = s.replace(/\(([^()]*)\)/, function (y, z) { return gtri(z); }); return s.split('+').reduce(function (A, t) { return A + t.split('−').map(function (u) { return u.split(/(?=[×:])/).reduce(function (P, w) { return w[0] === '×' ? P * w.slice(1) : w[0] === ':' ? P / w.slice(1) : +w; }, 1); }).reduce(function (P, w) { return P - w; }); }, 0); }
  function lay(L, n) { return shuffle(L).slice(0, n); }
  /* các số sai gần đúng: L là các lỗi hay gặp, thiếu thì lấy số lân cận */
  function gan(a, L, n) { var o = []; (L || []).concat([a + 10, a - 10, a + 1, a - 1, a + 2]).forEach(function (x) { if (x !== a && x > 0 && Number.isInteger(x) && o.indexOf(x) < 0 && o.length < (n || 3)) o.push(x); }); return o; }
  function oDuDoan(html) { return '<div class="st-line" style="display:inline-block;font-size:20px;line-height:1.7;border:2px dashed currentColor;padding:10px 16px;text-align:left">' + html + '</div>'; }

  /* ---------- 📝 bài toán có lời văn, một bước tính ----------
     BT: [{ p: phép tính, t: đề cho gì ({a}, {b} là số; {A}, {B} là tên), h: [phần đầu, tên đồ vật] → "Hỏi … bao nhiêu …?" và "… số … là:",
            s: hai câu sai cùng kiểu, u: đơn vị trong ngoặc, v: vì sao chọn phép tính, kho: 1 đề có chữ dễ lừa,
            mn, mx: số thứ nhất nhỏ nhất, lớn nhất hợp với chuyện kể; nb, mb: số thứ hai; a0: số thứ nhất bắt buộc (một tuần có 7 ngày…); g: 1 hai số phải gần nhau }]
     rg: hàm nhận phép tính, trả về [a, b]. */
  function bai1(BT) {
    function hop(T, x) { return x[0] >= (T.mn || 0) && x[0] <= (T.mx || 1e9) && x[1] >= (T.nb || 0) && x[1] <= (T.mb || 1e9) && (!T.a0 || T.a0 === x[0]) && (!T.g || Math.min(x[0], x[1]) * 3 > Math.max(x[0], x[1]) * 2) && (!T.ok || T.ok(x[0], x[1])); }
    function de(p, rg, kho) {
      for (var z = 0; z < 400; z++) {
        var g = pick(p.split('')), x = rg(g), L = BT.filter(function (t) { return t.p === g && (kho == null || !!t.kho === !!kho) && hop(t, x); }); if (!L.length) continue;
        var A0 = L.filter(function (t) { return t.a0; }), T = A0.length && Math.random() < 0.5 ? pick(A0) : pick(L), n = hai(T.t), v = { a: x[0], b: x[1], A: n[0], B: n[1] };
        var cau = function (h) { return ['Hỏi ' + f(h[0], v) + ' bao nhiêu ' + f(h[1], v) + '?', cl(f(h[0], v)) + ' số ' + f(h[1], v) + ' là:']; }, H = cau(T.h), Q = T.s.map(cau);
        return { t: f(T.t, v), hoi: H[0], gi: H[1], hs: Q.map(function (y) { return y[0]; }), gs: Q.map(function (y) { return y[1]; }), a: x[0], b: x[1], r: tinh(x[0], x[1], g), p: g, u: f(T.u, v), v: f(T.v, v) };
      }
      throw new Error('Không tìm được bài toán hợp số: ' + p);
    }
    function dauCua(p) { return /[×:]/.test(p) ? '+−×:' : '+−'; }
    function dung(x) { return S(x.a) + ' ' + x.p + ' ' + S(x.b) + ' = ' + S(x.r) + ' (' + x.u + ')'; }
    return {
      de: de, dung: dung,
      /* con điền dấu và số của phép tính */
      giai: function (p, rg, kho) { return function () { var x = de(p, rg, kho); return buoc(x.t + ' ' + x.hoi, ['<b>' + x.gi + '</b>', S(x.a) + ' {' + x.p + '} {' + x.b + '} = {' + x.r + '} (' + x.u + ')'], x.v + ' ' + dung(x) + '.', { dau: dauCua(p) }); }; },
      dapSo: function (p, rg, kho) { return function () { var x = de(p, rg, kho); return so(x.t + ' ' + x.hoi, x.r, x.u, x.v + ' ' + x.gi + ' ' + dung(x) + '.'); }; },
      loiGiai: function (p, rg, kho) { return function () { var x = de(p, rg, kho); return chon(x.t + ' ' + x.hoi + '<br><b>Câu lời giải nào đúng?</b>', x.gi, x.gs, 'Bài toán hỏi gì thì câu lời giải trả lời đúng điều đó: “' + x.gi + '” Phép tính là ' + dung(x) + '.', { l: 'list' }); }; },
      cauHoi: function (p, rg) { return function () { var x = de(p, rg, 0); return chon('“' + x.t + '”<br>Bài toán này giải bằng phép tính <b>' + S(x.a) + ' ' + x.p + ' ' + S(x.b) + '</b>. Câu hỏi nào hợp với bài toán?', x.hoi, x.hs, x.v + ' Câu hỏi đúng: “' + x.hoi + '”', { l: 'list' }); }; },
      chonPhep: function (p, rg) { return function () { var x = de(p, rg), a = S(x.a), b = S(x.b), L = [a + ' + ' + b, x.a > x.b ? a + ' − ' + b : b + ' − ' + a, a + ' × ' + b]; if (x.b && Number.isInteger(x.a / x.b)) L.push(a + ' : ' + b); return chon(x.t + ' ' + x.hoi + '<br><b>Con chọn phép tính đúng.</b>', a + ' ' + x.p + ' ' + b, L, x.v + ' ' + dung(x) + '.'); }; },
      baiNao: function (p, rg) { return function () {
        var g = pick(p.split('')), Q = [], n = 0; while (Q.length < 3 && n++ < 300) { var x = de(Q.length ? p.replace(g, '') : g, rg, Q.length ? null : 0); if (!Q.some(function (y) { return y.t.replace(/[\d ]+/g, '') === x.t.replace(/[\d ]+/g, ''); })) Q.push(x); }
        var ten = { '+': 'phép cộng', '−': 'phép trừ', '×': 'phép nhân', ':': 'phép chia' };
        return chon('Bài toán nào giải bằng <b>' + ten[g] + '</b>?', Q[0].t + ' ' + Q[0].hoi, Q.slice(1).map(function (y) { return y.t + ' ' + y.hoi; }), Q[0].v + ' ' + dung(Q[0]) + '.', { l: 'list' }); }; },
      choSai: function (p, rg) { return function () {
        var x = de(p, rg, 0), k = rnd(0, 3), nm = pick(NAMES), g = x.gi, ph = x.p, r = x.r;
        if (k === 0) g = x.gs[0];
        if (k === 1) { ph = { '+': '−', '−': '+', '×': '+', ':': '−' }[x.p]; if (ph === '−' && x.a <= x.b) { k = 2; ph = x.p; } else r = tinh(x.a, x.b, ph); }
        if (k === 2) r = x.r + (x.r > 20 && Math.random() < 0.6 ? -10 : 10);
        var L = ['Câu lời giải', 'Dấu của phép tính', 'Kết quả tính', 'Không sai chỗ nào'], E = ['Câu lời giải phải là: “' + x.gi + '”', x.v, 'Tính lại: ' + S(x.a) + ' ' + x.p + ' ' + S(x.b) + ' = ' + S(x.r) + '.', 'Câu lời giải, phép tính và kết quả đều đúng.'];
        return thu(x.t + ' ' + x.hoi + '<br>Bài giải của ' + nm + ' <b>sai ở đâu</b>?', L, k, E[k] + (k < 3 ? ' Bài giải đúng: ' + dung(x) + '.' : ''), { v: oDuDoan(g + '<br>' + S(x.a) + ' ' + ph + ' ' + S(x.b) + ' = ' + S(r) + ' (' + x.u + ')<br>Đáp số: ' + S(r) + ' ' + x.u), k: x.a + '_' + x.b + g }); }; }
    };
  }

  /* ---------- 📝 bài toán hai bước tính ----------
     L: [{ n: hàm trả về {a, b, c…, m, r} (m: kết quả bước 1, r: kết quả bước 2), t: đề bài kèm câu hỏi,
           b1: ['Tìm gì ở bước 1', số, dấu, số], b2: ['Tìm gì ở bước 2', số, dấu, số] (số ghi bằng chữ cái của n), u1, u2: đơn vị, v: gợi ý vì sao, s: một điều không cần tìm trước }] */
  function bai2(L) {
    function de(rg) { var T = pick(L.filter(function (t) { return !rg || !t.rg || t.rg.indexOf(rg) >= 0; })), v = T.n(rg), n = hai(T.t); v.A = n[0]; v.B = n[1];
      var b1 = [f(T.b1[0], v), v[T.b1[1]], T.b1[2], v[T.b1[3]]], b2 = [f(T.b2[0], v), v[T.b2[1]], T.b2[2], v[T.b2[3]]];
      return { t: f(T.t, v), b1: b1, b2: b2, m: v.m, r: v.r, u1: T.u1, u2: T.u2 || T.u1, v: f(T.v, v), s: f(T.s, v), T: T, x: v }; }
    function dong(b, r, u) { return S(b[1]) + ' ' + b[2] + ' ' + S(b[3]) + ' = ' + S(r) + ' (' + u + ')'; }
    function dau(x) { return /[×:]/.test(x.b1[2] + x.b2[2]) ? '+−×:' : '+−'; }
    /* chỗ nào là kết quả bước 1 thì để trống cho con điền */
    function o(b, k, x) { return k === x.m && b === x.b2 ? '{' + k + '}' : S(k); }
    var K = {
      de: de,
      giai: function (rg) { return function () { var x = de(rg);
        return buoc(x.t, [x.b1[0] + ': ' + S(x.b1[1]) + ' {' + x.b1[2] + '} {' + x.b1[3] + '} = {' + x.m + '} (' + x.u1 + ')', x.b2[0] + ': ' + o(x.b2, x.b2[1], x) + ' {' + x.b2[2] + '} ' + (x.b2[1] === x.m ? '{' + x.b2[3] + '}' : o(x.b2, x.b2[3], x)) + ' = {' + x.r + '} (' + x.u2 + ')'],
          x.v + ' ' + dong(x.b1, x.m, x.u1) + '; ' + dong(x.b2, x.r, x.u2) + '.', { dau: dau(x) }); }; },
      dapSo: function (rg) { return function () { var x = de(rg); return so(x.t, x.r, x.u2, x.v + ' ' + x.b1[0] + ': ' + dong(x.b1, x.m, x.u1) + '. ' + x.b2[0] + ': ' + dong(x.b2, x.r, x.u2) + '.'); }; },
      /* phải tìm gì trước */
      truoc: function (rg) { return function () { var x = de(rg); return chon(x.t + '<br><b>Bước thứ nhất con phải tìm gì?</b>', x.b1[0], [x.b2[0], x.s], x.v + ' Bước 1: ' + dong(x.b1, x.m, x.u1) + '. Bước 2: ' + dong(x.b2, x.r, x.u2) + '.', { l: 'list' }); }; },
      /* biểu thức nào cho đáp số */
      gop: function (rg) { return function () { var x = de(rg), a = x.b1, b = x.b2, e1 = S(a[1]) + ' ' + a[2] + ' ' + S(a[3]), nang = /[+−]/.test(a[2]) && /[×:]/.test(b[2]), dung, doi, D = { '+': '−', '−': '+', '×': ':', ':': '×' };
        if (b[1] === x.m) { dung = (nang ? '(' + e1 + ')' : e1) + ' ' + b[2] + ' ' + S(b[3]); doi = (nang ? '(' + e1 + ')' : e1) + ' ' + D[b[2]] + ' ' + S(b[3]); }
        else { dung = S(b[1]) + ' ' + b[2] + ' ' + (nang || b[2] === '−' && /[+−]/.test(a[2]) ? '(' + e1 + ')' : e1); doi = S(b[1]) + ' ' + D[b[2]] + ' ' + (nang ? '(' + e1 + ')' : e1); }
        var sai = [e1, nang && b[1] === x.m ? e1 + ' ' + b[2] + ' ' + S(b[3]) : doi, S(a[1]) + ' ' + D[a[2]] + ' ' + S(a[3]) + (b[1] === x.m ? ' ' + b[2] + ' ' + S(b[3]) : ' ' + b[2] + ' ' + S(b[1]))].filter(function (y) { return gtri(y) !== x.r; });
        return chon(x.t + '<br><b>Biểu thức nào cho đáp số của bài toán?</b>', dung, sai, x.v + ' ' + dung + ' = ' + S(x.r) + ' (' + x.u2 + ').', { l: 'list' }); }; },
      choSai: function (rg) { return function () { var x = de(rg), k = rnd(0, 2), m = x.m, r = x.r, nm = pick(NAMES), b2 = x.b2.slice();
        if (k === 0) { m = x.m + (x.m > 20 ? -10 : 10); if (b2[1] === x.m) b2[1] = m; else b2[3] = m; r = tinh(b2[1], b2[3], b2[2]); if (!Number.isInteger(r) || r < 1) return K.choSai(rg)(); }
        if (k === 1) r = x.r + (x.r > 20 ? -10 : 10);
        return thu(x.t + '<br>Bài làm của ' + nm + ' <b>sai từ bước nào</b>?', ['Sai từ bước 1', 'Sai ở bước 2', 'Đúng cả hai bước'], k, (k === 2 ? 'Cả hai bước đều đúng. ' : '') + 'Tính lại: ' + dong(x.b1, x.m, x.u1) + '; ' + dong(x.b2, x.r, x.u2) + '.', { l: 'list', v: oDuDoan('1. ' + x.b1[0] + ':<br>' + dong(x.b1, m, x.u1) + '<br>2. ' + x.b2[0] + ':<br>' + dong(b2, r, x.u2)), k: m + '_' + r }); }; }
    };
    return K;
  }

  window.MUC_H = { S: S, cl: cl, f: f, so: so, chon: chon, thu: thu, nhieu: nhieu, buoc: buoc, dauSo: dauSo, dau3: dau3, xep: xep, noi: noi, nhom: nhom, hai: hai, tinh: tinh, lay: lay, gan: gan, khung: oDuDoan, bai1: bai1, bai2: bai2 };
})();
