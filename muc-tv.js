/* ===== 🎧 TIẾNG VIỆT: NGHE RỒI XẾP CHỮ, XẾP CÂU THÀNH ĐOẠN, KỂ LẠI, HỎI "VÌ SAO" (22/12/2026, việc 13 trong báo cáo đánh giá) =====
   Phần dùng chung của các trang lớp có mức bài (nạp sau muc.js, muc-l2.js). Nội dung từng lớp ở muc-tv2.js…, gọi MUC_TV({…}):
   NGHE[tuần]: câu nghe viết; {đúng/sai} thêm một thẻ viết sai để đánh lừa, dấu _ gộp hai tiếng vào một thẻ. NGAN[tuần]: câu ngắn cho tuần chưa có cặp chính tả
   (tuần có cặp chính tả thì câu ngắn lấy từ SP). DOAN[chủ điểm]: [nói về gì, câu 1, câu 2, …], đoạn 4 câu cho Mức 2, đoạn 5 câu cho Mức 3; DOAN[chủ điểm].tranh = {đoạn: [các đoạn có ý quá gần, không lấy làm câu lạc]}.
   BAI: bài đọc mới (u: chủ điểm, tho: 1 thơ, 2 lục bát, tu: từ khó, tt: 1 văn bản thông tin, chữ trước dấu hai chấm in đậm, tt: 2 thư; dòng bắt đầu bằng ^ nằm giữa, bằng > nằm bên phải). HOI[bài đọc]: câu hỏi nối vào cuối qs. KE[bài đọc]: 4 việc theo thứ tự trong bài.
   Y[bài đọc]: [3 ý đúng], [[ý sai, câu sửa] × 3]. NGAT: số câu của đoạn viết liền ở Mức 2, Mức 3 (không ghi thì [3, 4]); lấy từ DOAN, chỉ dùng các câu kết thúc bằng dấu chấm.
   Câu đọc có lời giải thích (phần tử thứ 4) là câu phải suy nghĩ, được hỏi lại ở Mức 3 các tuần cùng chủ điểm. Mọi danh sách chỉ nối vào cuối. Không đổi số xu. */
(function () {
  'use strict';
  var CSS = '.ng{width:100%}.ng-nut{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;padding-bottom:4px}.ng-nut .btn.nho{font-size:17px;box-shadow:none;border-style:dashed}.ng-cau{margin:12px auto 0;text-align:center;font-size:22px;line-height:1.5;font-weight:700;padding:10px 14px;border-radius:14px;background:var(--yellow-s)}' +
    '.slots.doan,.pool.doan{flex-direction:column;align-items:stretch;gap:9px;flex-wrap:nowrap}.slots.doan .chip,.pool.doan .chip{font-size:20px;line-height:1.4;min-height:52px;padding:9px 14px;justify-content:flex-start;text-align:left;font-weight:600}' +
    '.pool.doan .chip.used{display:none}.slots.doan{counter-reset:cau}.slots.doan .chip::before{counter-increment:cau;content:counter(cau) ".";font-weight:800;flex:none}.fb ol.dung{margin:4px 0 8px;padding-left:1.4em;font-weight:600}' +
    '.passage .tho{font-size:21px;line-height:1.75;margin:0 0 10px}.passage .tho span{display:block;padding-left:1.4em;text-indent:-1.4em}.passage .tho .thut{padding-left:3em}.passage p.tu{font-size:17px;line-height:1.55;border-top:2px dashed var(--ink2);padding-top:8px;margin-top:4px}.passage .tin{margin:0 0 10px}.passage .tin p{margin:0 0 7px;line-height:1.5}.passage .tin .giua{text-align:center;font-weight:700}.passage .tin .phai{text-align:right}' +
    '.sentence.van{display:block;text-align:left;margin-top:14px}.sentence.van .tok{font-size:24px;line-height:1.4;min-height:48px;padding:6px;border:0;border-radius:10px;background:none;box-shadow:none}.sentence.van .tok.on{background:var(--yellow)}.sentence.van .tok.correct,.sentence.van .tok.wrong{box-shadow:none!important}.sentence.van .tok.on::after,.sentence.van .tok.correct::after{content:".";color:#D62839;font-weight:900}.sentence.van .word{display:none}.sentence.van .tok:last-of-type::after{content:"."}' +
    '@media (max-width:600px){.slots.doan .chip,.pool.doan .chip{font-size:19px}.sentence.van .tok{font-size:21px;padding:6px 5px}.passage .tho{font-size:19px}.passage .tho .thut{padding-left:2.2em}.ng-nut{gap:12px 8px}.ng-nut .btn{font-size:17px;padding:10px 11px}.ng-cau{font-size:20px}.fb.dai{display:block}.fb.dai .mascot{float:left;width:54px;height:54px;margin:0 10px 4px 0}.fb.dai .exp{clear:both}}';
  function css() { if (document.getElementById('muc-tv-css')) return; var s = document.createElement('style'); s.id = 'muc-tv-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* rút lần lượt, hết túi mới lặp lại: con gặp đủ mọi câu trước khi gặp lại câu cũ */
  function tui(L) { var b = []; return function () { if (!b.length) b = shuffle(L.map(function (_, i) { return i; })); return L[b.pop()]; }; }
  function unit(u) { return UNITS.filter(function (x) { return x.id === u; })[0]; }

  /* ---------- nghe rồi xếp chữ ---------- */
  function tach(s) {   /* "Con {trâu/châu} gặm_cỏ." → thẻ đúng, thẻ viết sai, cặp chữ để giải thích */
    var z = { tok: [], sai: [], cap: [], end: (s.match(/[.!?]$/) || ['.'])[0] };
    s.replace(/[.!?]$/, '').split(' ').forEach(function (w) {
      var m = w.match(/^\{([^/}]+)\/([^}]+)\}(.*)$/), g = function (x) { return x.replace(/_/g, ' '); };
      if (m) { z.tok.push(g(m[1]) + m[3]); z.sai.push(g(m[2]) + m[3]); z.cap.push([g(m[1]), g(m[2])]); } else z.tok.push(g(w));
    });
    return z;
  }
  var NUT = '<div class="ng"><div class="ng-nut"><button class="btn primary" data-act="speak">🔊 Nghe câu</button><button class="btn" data-ng="cham">🐢 Nghe chậm</button><button class="btn nho" data-ng="nhin">👀 Không nghe được?</button></div><div class="ng-cau" aria-live="polite" hidden></div></div>';
  var DE_NGHE = ['Con nghe câu rồi chạm các thẻ để xếp lại cho đúng.', 'Viết chính tả: con nghe đọc, chọn những thẻ viết đúng rồi xếp thành câu.'];
  function nghe(z, khoa, k) {
    var cau = z.tok.join(' ') + z.end;
    var q = Q_order({ prompt: DE_NGHE[k] + ' <small>(Có ' + z.sai.length + ' thẻ viết sai, con đừng chọn nhé.)</small>', visual: NUT, tokens: z.tok.concat(z.sai), accepts: [z.tok], finish: function (a) { return a.join(' ') + z.end; },
      explain: 'Nhớ viết: ' + z.cap.map(function (c) { return '<b>' + c[0] + '</b> (không viết <s>' + c[1] + '</s>)'; }).join(', ') + '.', speak: cau, key: khoa });
    q.need = z.tok.length; q.nghe = cau; return q;
  }
  function gNghe(L, k) { var r = tui(L); return function () { var s = r(); return nghe(tach(s), 'ngd' + s, k); }; }
  function gNgheSP(spell, k) {   /* câu ngắn từ kho chính tả của tuần; thẻ thừa là lỗi viết hay gặp */
    var L = []; spell.forEach(function (p) { (typeof SP !== 'undefined' && SP[p] || []).forEach(function (it) { var n = it[0].split(/\s+/).length; if (n >= 4 && n <= 9 && it.slice(1).every(function (x) { return x.indexOf(' ') < 0; })) L.push(it); }); });
    return L.length ? gNghe(L.map(function (it) { return it[0].replace('___', '{' + it[1] + '/' + it[2] + '}'); }), k) : null;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ng]'), q = b && typeof round !== 'undefined' && round ? curQ() : null; if (!q || !q.nghe) return;
    if (b.dataset.ng === 'cham') { if (window.GIONG) GIONG.say(q.nghe, { lang: 'vi', rate: 0.62 }); else speak(q.nghe); return; }
    var o = b.parentNode.nextElementSibling, st = round.state; clearTimeout(o._t); o.hidden = false; st.nhin = (st.nhin || 0) + 1;   /* máy không có giọng đọc: nhìn câu 5 giây rồi nhớ để xếp */
    if (st.nhin > 2 && !st.answered) { o.textContent = 'Con đã nhìn 2 lần. Con nhớ lại rồi xếp nhé!'; return; }
    o.textContent = q.nghe; if (!st.answered) o._t = setTimeout(function () { o.hidden = true; }, 5000);
  });

  /* ---------- xếp câu thành đoạn, tìm câu lạc, kể lại ---------- */
  function xep(de, cau, khoa, giai) { var q = Q_order({ prompt: de, tokens: cau, accepts: [cau], finish: function (a) { return a.join(' '); }, explain: giai, key: khoa }); q.doan = 1; return q; }
  function gDoan(L) { var r = tui(L); return function () { var x = r(); return xep('Xếp các câu thành một đoạn văn kể về <b>' + x[0] + '</b>:', x.slice(1), 'doan' + x[1], 'Con để ý: câu nào mở đầu, việc nào xảy ra trước, câu nào kết thúc.'); }; }
  function gLac(L) { var r = tui(L); return function () { var x = r(), i = L.indexOf(x), xa = (L.tranh || {})[i] || [], y = pick(L.filter(function (z, j) { return j !== i && xa.indexOf(j) < 0; }));
    return Q_choice({ prompt: 'Ba câu kể về <b>' + x[0] + '</b>, một câu bị lạc vào. Câu nào bị lạc?', correct: y[1], wrong: sample(x.slice(1), 3), max: 4, layout: 'list', explain: 'Câu ấy kể về ' + y[0] + ', không phải ' + x[0] + '.', key: 'lac' + x[1] + y[1] }); }; }
  function gKe(ids, KE) { var r = tui(ids); return function () { if (ids.length < 3 && Math.random() < .5) return null; var id = r(), p = STORIES[id], q = xep('Con đọc bài rồi xếp các việc theo <b>đúng thứ tự</b> trong bài:', KE[id], 'ke' + id, 'Con đọc lại bài “' + p.title + '” từ đầu: việc nào kể trước thì xếp trước.'); q.passage = Object.assign({}, p, { id: id }); return q; }; }
  function gViSao(ids) { var L = []; ids.forEach(function (id) { STORIES[id].qs.forEach(function (q, i) { if (q[3]) L.push([id, i]); }); }); var r = tui(L); return function () { var x = r(); return readingQ(x[0], x[1]); }; }

  /* ---------- 24/12/2026: ngắt đoạn thành câu, đọc bài rồi chọn hết ý đúng (Mức 2, Mức 3) ---------- */
  var RIENG = /^(Nam|Hà|Lan|Bi|Tú|Mai|Hai Bà|Rùa Vàng) /, DINH = /^(Sáng nay|Bây giờ|Nay) /;   /* RIENG: tên riêng đầu câu, vẫn viết hoa. DINH: chữ chỉ thời gian không có dấu phẩy, viết liền thì đọc dính vào câu trước được, nên không dùng */
  function gNgat(L, n) {   /* n câu liền nhau của một đoạn viết liền, thiếu n − 1 dấu chấm: con chạm từ đứng ngay trước chỗ thiếu */
    var C = []; L.forEach(function (x) { for (var i = 1; i + n <= x.length; i++) { var c = x.slice(i, i + n); if (c.every(function (s, k) { return /[^”!?]\.$/.test(s) && !(k && DINH.test(s)); })) C.push([x[0], c]); } });
    var r = tui(C);
    return function () {
      var x = r(), tok = [], dung = [];
      x[1].forEach(function (s, k) { s = s.slice(0, -1); if (k && !RIENG.test(s)) s = s.charAt(0).toLowerCase() + s.slice(1); tok = tok.concat(s.split(' ')); if (k < n - 1) dung.push(tok.length - 1); });
      return { type: 'tap', van: 1, prompt: 'Đoạn văn về <b>' + x[0] + '</b> bị thiếu <b>' + (n - 1) + ' dấu chấm</b>. Con đặt lại dấu chấm cho đúng chỗ nhé!', tokens: tok, correct: dung, end: '.', explain: 'Ngắt đúng thành ' + n + ' câu:<br>' + x[1].join('<br>'), key: 'ngat' + x[1][0] };
    };
  }
  function gY(ids, Y, n) {   /* n = 4: có 2 ý đúng, nói trước; n = 5: có 2 hoặc 3 ý đúng, con tự tìm */
    var r = tui(ids);
    return function () {
      var id = r(), k = n === 4 ? 2 : rnd(2, 3), sai = sample(Y[id][1], n - k);
      var q = Q_multi({ prompt: 'Con đọc bài rồi chọn ' + (n === 4 ? '<b>2 ý đúng</b>:' : '<b>tất cả các ý đúng</b>:'), correct: sample(Y[id][0], k), wrong: sai.map(function (x) { return x[0]; }), explain: sai.map(function (x) { return 'Ý “' + x[0].replace(/\.$/, '') + '” chưa đúng: ' + x[1] + '.'; }).join('<br>'), key: 'yd' + id });
      q.passage = Object.assign({}, STORIES[id], { id: id }); return q;
    };
  }

  function themBai(id, b) {
    var u = unit(b.u), dong = b.text.split('\n'), chu = b.text.replace(/^[\^>]/gm, '');
    var html = b.tho ? '<div class="tho">' + dong.map(function (x, i) { return x ? '<span' + (b.tho === 2 && x.split(' ').length === 6 ? ' class="thut"' : '') + '>' + x + '</span>' : '<br>'; }).join('') + '</div>' : b.tt ? '<div class="tin">' + dong.map(function (x) { return x[0] === '^' ? '<p class="giua">' + x.slice(1) + '</p>' : x[0] === '>' ? '<p class="phai">' + x.slice(1) + '</p>' : '<p>' + (b.tt === 1 ? x.replace(/^([^:]{1,80}:)(?= )/, '<b>$1</b>') : x) + '</p>'; }).join('') + '</div>' : dong.map(function (x) { return '<p>' + x + '</p>'; }).join('');
    STORIES[id] = { theme: u.title, title: b.title, text: chu, html: html + (b.tu ? '<p class="tu">📖 ' + b.tu + '</p>' : ''), speak: b.title + '. ' + chu.split('\n').filter(Boolean).map(function (x) { return /[.,:!?”]$/.test(x) ? x : x + ','; }).join(' '), qs: b.qs };
    u.read.push(id); UNITS.forEach(function (r) { if (r.review && r.from.indexOf(u.weeks[0].id) >= 0) r.read.push(id); });   /* bài ôn tập gồm chủ điểm này cũng được đọc bài mới */
  }
  window.MUC_TV = function (o) {
    css(); var D = window.MUC_DATA = window.MUC_DATA || {}, ngat = o.NGAT || [3, 4];
    Object.keys(o.BAI || {}).forEach(function (id) { themBai(id, o.BAI[id]); });
    Object.keys(o.HOI || {}).forEach(function (id) { if (STORIES[id]) Array.prototype.push.apply(STORIES[id].qs, o.HOI[id]); });
    UNITS.forEach(function (u) {
      if (u.review || !o.DOAN[u.id]) return;
      var d4 = o.DOAN[u.id].filter(function (x) { return x.length === 5; }), d5 = o.DOAN[u.id].filter(function (x) { return x.length > 5; }), ke = u.read.filter(function (id) { return o.KE[id]; });
      u.weeks.forEach(function (w) {
        var ng = (o.NGAN || {})[w.id], sp = function (k) { return ng ? gNghe(ng, k) : gNgheSP(w.spell || [], k); }, khac = [];
        if (!(w.spell || []).length) {   /* tuần chưa có cặp chính tả: thêm các câu không phải chọn đáp án của chính tuần đó */
          (w.gens || []).forEach(function (g) { try { var q = g(); if (q && q.type !== 'choice' && q.type !== 'multi' && !/chữ hoa tương ứng/.test(q.prompt)) khac.push(g); } catch (e) { } });
          if (typeof g_order === 'function' && khac.indexOf(g_order) < 0) khac.unshift(g_order);
        }
        var m = D[w.id] || {}; D[w.id] = {
          2: (m[2] || []).concat([sp(0), sp(1), gDoan(d4), gLac(o.DOAN[u.id])].filter(Boolean), khac.slice(0, 4), [gNgat(d4, ngat[0]), gY(u.read, o.Y, 4)]),
          3: (m[3] || []).concat([gNghe(o.NGHE[w.id], 0), gNghe(o.NGHE[w.id], 1), gDoan(d5), gViSao(u.read), gViSao(u.read), gKe(ke, o.KE)], khac.slice(0, 2), [gNgat(d5, ngat[1]), gY(u.read, o.Y, 5)]) };
      });
    });
  };
})();
