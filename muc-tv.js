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
    '.sentence.van.soat .tok::after{content:none!important}.thieu{font-size:21px;line-height:1.65;background:#FFFBEA;border:2px dashed var(--ink2);border-radius:16px;padding:12px 16px;margin:12px 0 4px;text-align:left}.thieu b{white-space:nowrap}.has-passage .match{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:12px 18px}.has-passage .mbtn{font-size:19px;line-height:1.35;min-height:60px;padding:8px 12px 8px 46px;justify-content:flex-start;text-align:left}' +
    '@media (max-width:600px){.thieu{font-size:19px;padding:10px 12px}.has-passage .match{gap:14px 12px}.has-passage .mbtn{font-size:17px;min-height:56px;padding:9px 8px 9px 12px}.has-passage .mbtn .tagc{left:-7px;top:-7px;transform:none;width:24px;height:24px}.slots.doan .chip,.pool.doan .chip{font-size:19px}.sentence.van .tok{font-size:21px;padding:6px 5px}.passage .tho{font-size:19px}.passage .tho .thut{padding-left:2.2em}.ng-nut{gap:12px 8px}.ng-nut .btn{font-size:17px;padding:10px 11px}.ng-cau{font-size:20px}.fb.dai{display:block}.fb.dai .mascot{float:left;width:54px;height:54px;margin:0 10px 4px 0}.fb.dai .exp{clear:both}}';
  function css() { if (document.getElementById('muc-tv-css')) return; var s = document.createElement('style'); s.id = 'muc-tv-css'; s.textContent = CSS; document.head.appendChild(s); }

  /* rút lần lượt, hết túi mới lặp lại: con gặp đủ mọi câu trước khi gặp lại câu cũ */
  function tui(L) { var b = []; return function () { if (!b.length) b = shuffle(L.map(function (_, i) { return i; })); return L[b.pop()]; }; }
  function tron(L, P) { var a = tui(L), b = P && P.length ? tui(P) : null; return function () { return b && Math.random() < .3 ? b() : a(); }; }   /* 24/12/2026: ba phần bảy phần, xen câu ôn P của tuần (chủ điểm) trước để làm lại ít gặp câu cũ */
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
  var NUT = '<div class="ng"><div class="ng-nut"><button class="btn primary" data-act="speak">🔊 Nghe câu</button><button class="btn" data-ng="cham">🐢 Nghe chậm</button><button class="btn nho" data-ng="nhin">👀 Không nghe được?</button></div><div class="ng-cau" aria-live="polite" hidden></div></div>'; function nut() { return window.GIONG && GIONG.has && GIONG.has('vi') ? NUT.replace(/<button class="btn nho".*?<\/button>/, '') : NUT; }
  var DE_NGHE = ['Con nghe câu rồi chạm các thẻ để xếp lại cho đúng.', 'Viết chính tả: con nghe đọc, chọn những thẻ viết đúng rồi xếp thành câu.'];
  function nghe(z, khoa, k) {
    var cau = z.tok.join(' ') + z.end;
    var q = Q_order({ prompt: DE_NGHE[k] + ' <small>(Có ' + z.sai.length + ' thẻ viết sai, con đừng chọn nhé.)</small>', visual: nut(), tokens: z.tok.concat(z.sai), accepts: [z.tok], finish: function (a) { return a.join(' ') + z.end; },
      explain: 'Nhớ viết: ' + z.cap.map(function (c) { return '<b>' + c[0] + '</b> (không viết <s>' + c[1] + '</s>)'; }).join(', ') + '.', speak: cau, key: khoa });
    q.need = z.tok.length; q.nghe = cau; return q;
  }
  function gNghe(L, k, P) { var r = tron(L, P); return function () { var s = r(); return nghe(tach(s), 'ngd' + s, k); }; }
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
  function gDoan(L, P) { var r = tron(L, P); return function () { var x = r(); return xep('Xếp các câu thành một đoạn văn kể về <b>' + x[0] + '</b>:', x.slice(1), 'doan' + x[1], 'Con để ý: câu nào mở đầu, việc nào xảy ra trước, câu nào kết thúc.'); }; }
  function gLac(L) { var r = tui(L); return function () { var x = r(), i = L.indexOf(x), xa = (L.tranh || {})[i] || [], y = pick(L.filter(function (z, j) { return j !== i && xa.indexOf(j) < 0; }));
    return Q_choice({ prompt: 'Ba câu kể về <b>' + x[0] + '</b>, một câu bị lạc vào. Câu nào bị lạc?', correct: y[1], wrong: sample(x.slice(1), 3), max: 4, layout: 'list', explain: 'Câu ấy kể về ' + y[0] + ', không phải ' + x[0] + '.', key: 'lac' + x[1] + y[1] }); }; }
  function gKe(ids, KE) { var r = tui(ids); return function () { if (ids.length < 3 && Math.random() < .5) return null; var id = r(), p = STORIES[id], q = xep('Con đọc bài rồi xếp các việc theo <b>đúng thứ tự</b> trong bài:', KE[id], 'ke' + id, 'Con đọc lại bài “' + p.title + '” từ đầu: việc nào kể trước thì xếp trước.'); q.passage = Object.assign({}, p, { id: id }); return q; }; }
  function gViSao(ids) { var L = []; ids.forEach(function (id) { STORIES[id].qs.forEach(function (q, i) { if (q[3]) L.push([id, i]); }); }); var r = tui(L); return function () { var x = r(); return readingQ(x[0], x[1]); }; }

  /* ---------- 24/12/2026: ngắt đoạn thành câu, đọc bài rồi chọn hết ý đúng (Mức 2, Mức 3) ---------- */
  var RIENG = /^(Nam|Hà|Lan|Bi|Tú|Tùng|Mai|Hai Bà|Rùa Vàng) /, DINH = /^(Sáng nay|Bây giờ|Nay) /;   /* RIENG: tên riêng đầu câu, vẫn viết hoa. DINH: chữ chỉ thời gian không có dấu phẩy, viết liền thì đọc dính vào câu trước được, nên không dùng */
  function gNgat(L, n, P) {   /* n câu liền nhau của một đoạn viết liền, thiếu n − 1 dấu chấm: con chạm từ đứng ngay trước chỗ thiếu */
    var khuc = function (L) { var C = []; (L || []).forEach(function (x) { for (var i = 1; i + n <= x.length; i++) { var c = x.slice(i, i + n); if (c.every(function (s, k) { return /[^”!?]\.$/.test(s) && !(k && DINH.test(s)); })) C.push([x[0], c]); } }); return C; };
    var r = tron(khuc(L), khuc(P));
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

  /* ---------- 24/12/2026: tự soát bài (Mức 2, Mức 3): chạm chữ viết sai trong đoạn văn, chạm chữ cần viết hoa, điền hai câu bị mất, nối câu hỏi với câu trả lời của bài đọc ---------- */
  /* BO: viết theo cách kia đọc lên vẫn xuôi (rửa tay, rửa tai) hoặc là tên người, không đem làm lỗi */
  var BO = ' tay>tai tai>tay hai>hay mai>may bắc>bắt dòng>vòng mào>màu nặng>lặng vở>dở lấp>nấp nghỉ>nghĩ nghĩ>nghỉ kính>kín lên>nên trưa>chưa trả>chả dậy>vậy chuyền>truyền rời>dời lan>lang lang>lan minh>min ';
  /* chữ hay gặp trong đoạn văn, thêm vào bảng chính tả CT (đúng/sai) */
  var HAY = {
    'c/k': 'cây/kây cửa/kửa cắm/kắm cùng/kùng cũ/kũ cốc/kốc cơm/kơm kịp/cịp kêu/cêu kĩ/cĩ kẹt/cẹt kẽ/cẽ',
    'g/gh': 'gọi/ghọi gặp/ghặp góc/ghóc gà/ghà gửi/ghửi gốc/ghốc gật/ghật gỗ/ghỗ gọn/ghọn gối/ghối ghé/gé',
    'ng/ngh': 'người/nghười ngày/nghày ngoài/nghoài ngon/nghon ngắm/nghắm ngắn/nghắn ngõ/nghõ ngoan/nghoan ngẩng/nghẩng nghiêng/ngiêng',
    'ch/tr': 'trường/chường trên/chên trước/chước chạy/trạy chơi/trơi chỉ/trỉ trời/chời trẻ/chẻ chú/trú chim/trim chọn/trọn chậu/trậu chiếc/triếc chưa/trưa trò/chò chồi/trồi chăn/trăn',
    's/x': 'sáng/xáng sách/xách sau/xau xuống/suống xong/song xếp/sếp xem/sem sợ/xợ sửa/xửa suốt/xuốt sâu/xâu xuân/suân sớm/xớm',
    'l/n': 'lớp/nớp lại/nại nước/lước này/lày lúc/núc nào/lào nói/lói nằm/lằm lấy/nấy làm/nàm nở/lở lưng/nưng',
    'r/d/gi': 'rồi/dồi ra/da rửa/dửa rất/dất giờ/dờ giữa/dữa rơi/dơi rủ/dủ reo/deo rộng/dộng dậy/rậy dưới/rưới dài/rài dây/giây dọn/rọn rộn/dộn',
    'hoi/nga': 'cũng/củng của/cũa những/nhửng đã/đả cả/cã hỏi/hõi ở/ỡ để/đễ đỏ/đõ mỗi/mổi vẫn/vẩn bỏ/bõ mở/mỡ sửa/sữa chỉ/chĩ rủ/rũ gỗ/gổ dễ/dể thẳng/thẵng thở/thỡ'
  };
  HAY['tr/ch'] = HAY['ch/tr'];
  function bangLoi(cap, cau) {   /* chữ viết đúng → chữ viết sai, gom từ các cặp chính tả đã học và các câu nghe viết đã luyện */
    var M = {}, nap = function (d, s) { d = d.toLowerCase(); s = s.toLowerCase(); if (!/[ _]/.test(d + s) && BO.indexOf(' ' + d + '>' + s + ' ') < 0 && ' chữ viết sai chính tả đoạn văn có tìm và chạm vào các đó con '.indexOf(' ' + d + ' ') < 0 && !M[d]) M[d] = s; };
    cap.forEach(function (p) { if (CT[p]) CT[p].c.concat(CT[p].t).forEach(function (s) { var z = tachCT(s); nap(z.d, z.s); }); (HAY[p] || '').split(' ').forEach(function (x) { x = x.split('/'); if (x[1]) nap(x[0], x[1]); }); });
    (cau || []).forEach(function (s) { s.replace(/\{([^/}]+)\/([^}]+)\}/g, function (_, d, x) { nap(d, x); }); });
    return M;
  }
  var DAU_NOI = /^(Nhưng|Rồi|Cuối cùng|Sau cùng|Sau đó|Tiếp theo|Tiếp đó|Thế là|Thế rồi|Vì thế|Vì vậy|Từ đó|Từ đây|Từ hôm (đó|ấy)|Nhờ vậy|Nhờ thế|Lúc ấy|Lúc đó|Khi ấy|Khi đó|Đến nay|Nó|Chúng(?! em| mình| ta| tôi)|Họ|Ở đó|Dưới kia|Xong|Ăn xong|Nghe xong|Hôm sau|Một lúc|Bạn ấy|Chú liền|Vài ngày)(?=[ ,])/;   /* câu nối tiếp câu trước: không đứng đầu khúc trích */
  function gSoat(L, M, n, k) {   /* n câu liền nhau của một đoạn (n = 0: cả đoạn), viết sai k chữ; M = [lỗi của tuần này, lỗi các tuần trước] */
    var r = tui(L);
    return function () {
      for (var lan = 0; lan < 8; lan++) {
        var x = r(), D = [1]; for (var m = 2; n && m + n <= x.length; m++) if (!DAU_NOI.test(x[m])) D.push(m);
        var i = pick(D), tok = x.slice(i, n ? i + n : x.length).join(' ').split(' '), cho = [[], []], dau = true;
        tok.forEach(function (w, j) {
          var t = w.replace(/[.,:;!?…]+$/, ''), h = t.toLowerCase(), b = M[0][h] ? 0 : M[1][h] ? 1 : -1;
          if (b >= 0 && (dau || t === h) && !cho[b].some(function (y) { return y.h === h; })) cho[b].push({ i: j, h: h, s: M[b][h], t: t, w: w });
          dau = /[.!?…]$/.test(w);
        });
        var A = shuffle(cho[0]), ch = A.slice(0, 1).concat(shuffle(A.slice(1).concat(cho[1]))).slice(0, k); if (ch.length < k) continue;
        ch.sort(function (a, b) { return a.i - b.i; });
        var sua = {}; ch.forEach(function (y) { var s = y.t === y.h ? y.s : y.s.charAt(0).toUpperCase() + y.s.slice(1); sua[y.i] = y.w; tok[y.i] = s + y.w.slice(y.t.length); });
        return { type: 'tap', van: 3, prompt: 'Đoạn văn về <b>' + x[0] + '</b> có <b>' + k + ' chữ viết sai</b> chính tả. Con tìm và chạm vào các chữ đó nhé!', tokens: tok, sua: sua, correct: ch.map(function (y) { return y.i; }), end: '\u200b',
          explain: 'Viết đúng: ' + ch.map(function (y) { return '<b>' + y.h + '</b> (không viết <s>' + y.s + '</s>)'; }).join(', ') + '.', key: 'soat' + x[1] + ch.map(function (y) { return y.i + i * 100; }).join() };
      }
      return null;
    };
  }
  var TEN = ' Nam Hà Bi Tí Tú Vy Vi Mai Hùng Nâu Mây Tâm Lan Huy Tùng Tuấn Lâm Nga Mướp Thắm Nội Đà Lạt Nẵng Cần Thơ Huế Hải Vân Lang Liêu Hồ Gươm ';   /* tên riêng trong các đoạn văn: chữ hoa không phải tên này thì không lấy câu đó */
  function gHoa(L, ns, ten) {   /* đoạn viết toàn chữ thường: chạm 3 đến 8 chữ cần viết hoa; ten = 1: chỉ lấy khúc có tên riêng giữa câu */
    var C = [], C2 = []; L.forEach(function (x) { ns.forEach(function (n) { for (var i = 1; i + n <= x.length; i++) {
      var c = x.slice(i, i + n), co = 0; if (c.every(function (s) { return !/[“”:"]/.test(s) && s.split(' ').every(function (w, j) { var t = w.replace(/[.,;!?…]+$/, ''), h = t !== t.toLowerCase(); if (!h || !j) return true; co++; return TEN.indexOf(' ' + t + ' ') >= 0; }); }) && (co || !ten) && n + co > 2 && n + co < 9) (i > 1 && DAU_NOI.test(x[i]) ? C2 : C).push([x[0], c]); } }); });
    if (C.length < 12) C = C.concat(C2);   /* ít khúc quá thì lấy cả khúc mở đầu bằng từ nối */
    if (C.length < 4) return null; var r = tui(C);
    return function () {
      var x = r(), tok = x[1].join(' ').split(' '), dung = [], dau = [], rieng = [], d = true, lien = false;   /* lien: chữ trước cũng là tên riêng, đứng liền (Đà Lạt) */
      tok = tok.map(function (w, i) { var t = w.replace(/[.,;!?…]+$/, ''), o = w, h = t !== t.toLowerCase(); if (h) { dung.push(i); if (d) dau.push(t); else if (lien) rieng.push(rieng.pop() + ' ' + t); else rieng.push(t); w = w.toLowerCase(); } lien = h && !d && t === o; d = /[.!?…]$/.test(o); return w; });
      rieng = rieng.filter(function (s, i) { return rieng.indexOf(s) === i; });
      return { type: 'tap', van: 2, prompt: 'Bạn nhỏ viết đoạn văn về <b>' + x[0] + '</b> mà quên viết hoa <b>' + dung.length + ' chữ</b>. Con chạm vào các chữ cần viết hoa nhé!', tokens: tok, correct: dung, end: '\u200b',
        explain: 'Viết hoa chữ đầu câu: <b>' + dau.join(', ') + '</b>.' + (rieng.length ? ' Viết hoa tên riêng: <b>' + rieng.join(', ') + '</b>.' : ''), key: 'hoa' + x[1].join('|') };
    };
  }
  function gThieu(L, dai, n) {   /* điền hai câu bị mất vào đoạn văn; thêm n câu lấy ở đoạn khác để đánh lừa; dai: đoạn 4 câu (4) hay 5 câu trở lên (5) */
    var r = tui(L.filter(function (x) { return dai === 4 ? x.length === 5 : x.length > 5; }));
    return function () {
      var x = r(), i = L.indexOf(x), xa = (L.tranh || {})[i] || [], vt = sample(x.map(function (_, j) { return j; }).slice(2), 2).sort(function (a, b) { return a - b; });
      var thua = sample(L.filter(function (z, j) { return j !== i && xa.indexOf(j) < 0; }), n).map(function (z) { return pick(z.slice(2)); }), dung = [x[vt[0]], x[vt[1]]];
      var q = Q_order({ prompt: 'Đoạn văn về <b>' + x[0] + '</b> bị mất hai câu. Con chọn câu cho chỗ <b>(1)</b> trước, rồi đến chỗ <b>(2)</b>:', visual: '<div class="thieu">' + x.slice(1).map(function (s, j) { var k = vt.indexOf(j + 1); return k < 0 ? s : '<b>(' + (k + 1) + ')</b> ……………………'; }).join(' ') + '</div>',
        tokens: dung.concat(thua), accepts: [dung], finish: function (a) { return a.map(function (s, k) { return '(' + (k + 1) + ') ' + s; }).join(' '); }, explain: 'Cả đoạn là:<br>' + x.slice(1).map(function (s, j) { return vt.indexOf(j + 1) < 0 ? s : '<b>' + s + '</b>'; }).join(' '), key: 'thieu' + x[1] });
      q.need = 2; q.doan = 1; return q;
    };
  }
  var HOIBO = /từ nào|từ ngữ nào|câu nào|tiếng nào|cặp tiếng|tên riêng|tên nước|kiểu câu|là câu|là từ chỉ|câu nêu|nghĩa là gì|dấu gì|hình ảnh gì|trả lời câu hỏi/i;   /* câu hỏi về từ ngữ, không hỏi nội dung bài */
  /* hai câu hỏi của một bài mà câu trả lời đổi chỗ nhau vẫn nghe được: không cho vào cùng một câu nối */
  var GAN = { s5: '4-5', s14: '6-7', s17: '0-1', s19: '6-7', s20: '2-7 4-7', s26: '2-5', k1: '2-5', k6: '3-5', k15: '0-5', k18: '1-4', k35: '1-3', k37: '0-2 0-3', k49: '0-4' };
  function gNoiHoi(ids, kho) {   /* nối 3 câu hỏi với câu trả lời; kho = 1: có ít nhất 1 câu phải suy nghĩ (câu có lời giải thích riêng) */
    var D = {}, L = ids.filter(function (id) { D[id] = STORIES[id].qs.map(function (q, i) { return !HOIBO.test(q[0]) && q[0].length <= 72 && q[1].length <= 62 ? i : -1; }).filter(function (i) { return i >= 0; }); return D[id].length > 3; });
    if (!L.length) return null; var r = tui(L);
    return function () {
      var id = r(), p = STORIES[id], g = ' ' + (GAN[id] || '') + ' ', I = shuffle(D[id]), C = [];
      if (kho) I.sort(function (a, b) { return (p.qs[a][3] ? 0 : 1) - (p.qs[b][3] ? 0 : 1); }), I = I.slice(0, 1).concat(shuffle(I.slice(1)));
      I.forEach(function (i) { if (C.length < 3 && C.every(function (j) { return p.qs[j][1].toLowerCase() !== p.qs[i][1].toLowerCase() && g.indexOf(' ' + Math.min(i, j) + '-' + Math.max(i, j) + ' ') < 0; })) C.push(i); });
      if (C.length < 3) return null; C.sort(function (a, b) { return a - b; });
      var q = Q_match({ prompt: 'Con đọc bài rồi nối mỗi câu hỏi với câu trả lời đúng:', pairs: C.map(function (i) { return [p.qs[i][0], p.qs[i][1]]; }), explain: 'Con tìm lại từng ý trong bài “' + p.title + '” nhé.', key: 'nh' + id + C.join() });
      q.passage = Object.assign({}, p, { id: id }); return q;
    };
  }

  function themBai(id, b) {
    var u = unit(b.u), dong = b.text.split('\n'), chu = b.text.replace(/^[\^>]/gm, '');
    var html = b.tho ? '<div class="tho">' + dong.map(function (x, i) { return x ? '<span' + (b.tho === 2 && x.split(' ').length === 6 ? ' class="thut"' : '') + '>' + x + '</span>' : '<br>'; }).join('') + '</div>' : b.tt ? '<div class="tin">' + dong.map(function (x) { return x[0] === '^' ? '<p class="giua">' + x.slice(1) + '</p>' : x[0] === '>' ? '<p class="phai">' + x.slice(1) + '</p>' : '<p>' + (b.tt === 1 ? x.replace(/^([^:]{1,80}:)(?= )/, '<b>$1</b>') : x) + '</p>'; }).join('') + '</div>' : dong.map(function (x) { return '<p>' + x + '</p>'; }).join('');
    STORIES[id] = { theme: u.title, title: b.title, text: chu, html: html + (b.tu ? '<p class="tu">📖 ' + b.tu + '</p>' : ''), speak: b.title + '. ' + chu.split('\n').filter(Boolean).map(function (x) { return /[.,:!?”]$/.test(x) ? x : x + ','; }).join(' '), qs: b.qs };
    u.read.push(id); UNITS.forEach(function (r) { if (r.review && r.from.indexOf(u.weeks[0].id) >= 0) r.read.push(id); });   /* bài ôn tập gồm chủ điểm này cũng được đọc bài mới */
  }
  /* ---------- 24/12/2026: chính tả Mức 1 sâu thêm cho lớp 2, 3. CT[cặp] = { c: câu có một từ dễ viết sai {đúng/sai}, t: từ ngữ {đúng/sai} } ---------- */
  var CT = {
    'c/k': { c: ['Bé {kéo/céo} rèm cửa cho sáng.', 'Chị {kẻ/cẻ} vở cho em.', 'Cái {cổng/kổng} trường vừa sơn mới.', 'Bà nội {kể/cể} chuyện ngày xưa.', 'Chim non vỗ {cánh/kánh} bay lên.', 'Ông {câu/kâu} được con cá to.', 'Mẹ mua {kem/cem} cho hai chị em.', 'Lá {cờ/kờ} bay trong gió.'],
      t: ['cái {kẹo/cẹo}', '{kiên/ciên} trì', '{kim/cim} khâu', '{kính/cính} cận', 'bánh {cuốn/kuốn}', 'con {cua/kua}', 'cây {cầu/kầu}', '{cần/kần} câu', '{công/kông} viên', '{kì/cì} nghỉ', 'bó {củi/kủi}', '{kéo/céo} co', 'quả {cau/kau}', '{kể/cể} lể', 'đàn {kiến/ciến}', 'cái {cuốc/kuốc}'] },
    'g/gh': { c: ['Bà {gói/ghói} bánh chưng.', 'Thuyền {ghé/gé} vào bến.', 'Em {gấp/ghấp} chăn gọn gàng.', 'Bố đóng chiếc {ghế/gế} gỗ.', 'Mẹ {gội/ghội} đầu cho bé.', 'Cô {ghi/gi} bài lên bảng.', 'Con {gấu/ghấu} ngủ suốt mùa đông.', 'Hai bạn {ghép/gép} hình con voi.'],
      t: ['cái {gương/ghương}', '{ghi/gi} chép', '{gần/ghần} gũi', 'bàn {ghế/gế}', '{ghép/gép} hình', '{gánh/ghánh} lúa', '{gạo/ghạo} nếp', 'chiếc {ghe/ge}', '{gõ/ghõ} cửa', '{ghé/gé} chơi', 'bạn {gái/ghái}', '{ghềnh/gềnh} đá', 'nhà {ga/gha}', 'con {ghẹ/gẹ}', '{ghê/gê} sợ', '{gối/ghối} bông'] },
    'ng/ngh': { c: ['Đàn {ngỗng/nghỗng} kêu vang ngoài ao.', 'Em {nghe/nge} tiếng chim hót.', 'Cả nhà {nghỉ/ngỉ} mát ở biển.', 'Bé {ngủ/nghủ} ngon trên võng.', 'Con {nghé/ngé} chạy theo mẹ.', 'Chị {ngồi/nghồi} học bên cửa sổ.', 'Cây {ngô/nghô} đã trổ cờ.', 'Ông {nghiêng/ngiêng} người nhìn xuống suối.'],
      t: ['{nghề/ngề} nghiệp', 'lắng {nghe/nge}', 'một {nghìn/ngìn}', 'củ {nghệ/ngệ}', 'bỡ {ngỡ/nghỡ}', 'con {ngan/nghan}', '{nghịch/ngịch} đất', '{ngọn/nghọn} cây', '{nghiêm/ngiêm} trang', 'đông {nghịt/ngịt}', '{ngăn/nghăn} nắp', 'suy {nghĩ/ngĩ}', '{ngôi/nghôi} sao', 'con {nghé/ngé}', '{ngọt/nghọt} ngào', '{nghẹn/ngẹn} ngào'] },
    'ch/tr': { c: ['Con {trâu/châu} gặm cỏ bên bờ đê.', 'Bà {chẻ/trẻ} tre đan rổ.', 'Gà {trống/chống} gáy báo sáng.', 'Mẹ mua một {chục/trục} trứng gà.', 'Em {trồng/chồng} cây trong vườn trường.', 'Chiếc {chổi/trổi} dựng ở góc nhà.', 'Bé {trốn/chốn} sau cánh cửa.', 'Chị {chải/trải} tóc cho em.'],
      t: ['cái {trống/chống}', '{chăm/trăm} chỉ', 'quả {trứng/chứng}', 'mái {tranh/chanh}', 'buổi {chiều/triều}', '{trong/chong} veo', 'chú {chó/tró}', 'cây {tre/che}', '{chân/trân} trời', 'vầng {trăng/chăng}', 'bánh {chưng/trưng}', '{trèo/chèo} cây', 'câu {chuyện/truyện}', '{trung/chung} thu', 'quả {chanh/tranh}', '{chào/trào} hỏi'] },
    'v/d': { c: ['Con {voi/doi} có cái vòi dài.', 'Bé {dắt/vắt} em qua đường.', 'Cô {dạy/vạy} chúng em múa.', 'Mẹ {vá/dá} lại chiếc áo rách.', 'Ông {vót/dót} tre làm diều.', 'Cả nhà {về/dề} quê ăn Tết.', 'Gió thổi {dịu/vịu} mát.', 'Đàn {dê/vê} gặm cỏ trên đồi.'],
      t: ['con {vịt/dịt}', '{dòng/vòng} sông', 'cái {võng/dõng}', '{dưa/vưa} hấu', '{vui/dui} vẻ', '{vâng/dâng} lời', 'quả {dừa/vừa}', '{vườn/dườn} cây', 'đôi {dép/vép}', 'đi {dạo/vạo}', '{diều/viều} giấy', 'quyển {vở/dở}', '{dũng/vũng} cảm', '{vỗ/dỗ} tay', 'con {dế/vế}', '{vầng/dầng} trăng'] },
    's/x': { c: ['Đàn {sếu/xếu} bay qua cánh đồng.', 'Bố {xây/sây} bể cá trước nhà.', 'Hoa {súng/xúng} nở tím mặt ao.', 'Chiếc {xe/se} đạp dựng dưới gốc cây.', 'Con {sóc/xóc} chuyền cành rất nhanh.', 'Em {xúc/súc} cát xây lâu đài.', 'Bác thợ {sơn/xơn} lại cánh cổng.', 'Cụ già ngồi {sưởi/xưởi} bên bếp lửa.'],
      t: ['dòng {sông/xông}', 'hoa {sen/xen}', '{xinh/sinh} đẹp', 'quả {xoài/soài}', 'ngôi {sao/xao}', '{xanh/sanh} tươi', 'chim {sẻ/xẻ}', 'cái {xẻng/sẻng}', '{sạch/xạch} đẹp', '{xôi/sôi} gấc', 'đồng {xu/su}', '{sư/xư} tử', '{sân/xân} trường', 'con {sứa/xứa}', 'làng {xóm/sóm}', '{xe/se} buýt'] },
    'hoi/nga': { c: ['Chú {thỏ/thõ} nhảy qua bụi cỏ.', 'Em {gỡ/gở} sợi dây bị rối.', 'Mẹ đặt {đĩa/đỉa} bánh lên bàn.', 'Bé {ngã/ngả} nhưng không khóc.', 'Bà {nhổ/nhỗ} cỏ trong vườn.', 'Con đường {nhỏ/nhõ} chạy quanh đồi.', 'Bạn Hà viết {chữ/chử} rất đẹp.', 'Đàn ong bay ra khỏi {tổ/tỗ}.'],
      t: ['{nghỉ/nghĩ} ngơi', 'suy {nghĩ/nghỉ}', 'vui {vẻ/vẽ}', '{vẽ/vẻ} tranh', 'bụi {cỏ/cõ}', '{giữ/giử} gìn', 'sạch {sẽ/sẻ}', 'chia {sẻ/sẽ}', 'cửa {sổ/sỗ}', '{ngõ/ngỏ} xóm', 'lòng {thảo/thão}', 'bỡ {ngỡ/ngở}', '{lễ/lể} phép', 'quả {bưởi/bưỡi}', 'mạnh {mẽ/mẻ}', '{cổ/cỗ} tích'] },
    'r/d/gi': { c: ['Mẹ {rán/dán} cá trong bếp.', 'Em {dán/rán} tem lên phong bì.', 'Bà {giã/rã} gạo làm bánh.', 'Cô giáo {giảng/dảng} bài rất dễ hiểu.', 'Chú {rùa/dùa} bò chậm chạp.', 'Chiếc {diều/riều} no gió bay cao.', 'Vịt con {rỉa/dỉa} lông bên bờ ao.', 'Bé {giúp/rúp} mẹ nhặt rau.'],
      t: ['{giấc/rấc} mơ', 'quả {dứa/rứa}', '{rì/dì} rào', 'cơn {gió/dó}', 'đôi {dép/giép}', '{rực/dực} rỡ', '{giọt/rọt} sương', 'hàng {rào/dào}', 'con {dế/rế}', '{giỏ/dỏ} hoa', 'cái {rổ/dổ}', 'dạy {dỗ/rỗ}', 'tờ {giấy/dấy}', '{rừng/dừng} cây', 'dịu {dàng/ràng}', '{giặt/rặt} áo'] },
    'an/ang': { c: ['Cây {bàng/bàn} xòe tán rộng.', 'Đàn {ngan/ngang} bơi trên ao.', 'Bố bắc {thang/than} lên mái nhà.', 'Mẹ {rán/ráng} đậu cho cả nhà ăn.', 'Em bé {đang/đan} ngủ say.', 'Chị Hoa {đan/đang} khăn len tặng bà.', 'Đường về {làng/làn} rợp bóng tre.', 'Những hạt ngô {vàng/vàn} óng.'],
      t: ['{bản/bảng} đồ', 'hoa {lan/lang}', 'khoai {lang/lan}', '{sáng/sán} sớm', 'cái {thang/than}', 'hòn {than/thang}', '{làng/làn} quê', '{vang/van} dội', 'con {ngan/ngang}', '{giàn/giàng} mướp', 'hàng {ngang/ngan}', 'dịu {dàng/dàn}', 'quả {nhãn/nhãng}', '{bàn/bàng} học', 'lá {bàng/bàn}', '{sàn/sàng} nhà'] },
    'l/n': { c: ['Chú {lợn/nợn} con ngủ khì.', 'Mẹ đội {nón/lón} đi chợ.', 'Bầy {nai/lai} uống nước bên suối.', 'Em {lau/nau} bàn giúp mẹ.', 'Ông {nặn/lặn} con trâu bằng đất.', 'Cái {lọ/nọ} hoa đặt trên bàn.', 'Ngọn {lửa/nửa} cháy bập bùng.', 'Trời {nóng/lóng} như thiêu.'],
      t: ['hoa {loa/noa} kèn', '{nấu/lấu} cơm', 'quả {na/la}', '{lá/ná} cờ', 'cái {nơ/lơ}', '{làng/nàng} xóm', '{núi/lúi} rừng', '{lấp/nấp} lánh', 'con {nai/lai}', '{lắng/nắng} nghe', '{nắng/lắng} ấm', 'lung {linh/ninh}', '{no/lo} nê', 'gạo {nếp/lếp}', '{lúa/núa} chín', '{nặng/lặng} trĩu'] },
    'ăn/ăng': { c: ['Mẹ nấu canh {măng/măn} rất ngon.', 'Con {trăn/trăng} nằm im trong chuồng.', 'Hai đội đứng {thẳng/thẳn} hàng.', 'Chú bé {chăn/chăng} trâu ngoài bãi cỏ.', 'Hôm nay, lớp em {vắng/vắn} một bạn.', 'Bà {dặn/dặng} em mặc ấm.', 'Chiếc áo mới vừa {vặn/vặng} với bé.', 'Em cố {gắng/gắn} làm hết bài.'],
      t: ['{khăn/khăng} quàng', '{nắng/nắn} sớm', 'cái {chăn/chăng}', 'phẳng {lặng/lặn}', '{lặn/lặng} biển', 'cây {măng/măn}', '{gắn/gắng} bó', '{căn/căng} nhà', 'im {lặng/lặn}', '{ngăn/ngăng} kéo', 'mặt {trăng/trăn}', 'đường {thẳng/thẳn}', '{nặn/nặng} tượng', '{nặng/nặn} nhọc', 'hàm {răng/răn}', '{văn/văng} nghệ'] },
    'ân/âng': { c: ['Nhà em ở {tầng/tần} hai.', 'Em {vâng/vân} lời cô dặn.', 'Chú công {nhân/nhâng} đội mũ bảo hộ.', 'Mẹ {cân/câng} hai lạng thịt.', 'Bé {nâng/nân} chú chim non trên tay.', 'Nước sông {dâng/dân} cao sau trận mưa.', 'Cả nhà quây {quần/quầng} bên mâm cơm.', 'Cô viết bằng {phấn/phấng} trắng.'],
      t: ['bàn {chân/châng}', 'nhà cao {tầng/tần}', '{sân/sâng} bóng', '{vâng/vân} lời', '{cân/câng} nặng', '{nâng/nân} niu', 'người {thân/thâng}', '{gần/gầng} gũi', 'mùa {xuân/xuâng}', 'quả {mận/mậng}', '{dâng/dân} hoa', '{nhân/nhâng} dân', '{bâng/bân} khuâng', 'viên {phấn/phấng}', '{vầng/vần} trăng', 'cái {cân/câng}'] },
    'iêu/ươu': { c: ['Con {hươu/hiêu} có cặp sừng đẹp.', 'Chim {khướu/khiếu} hót vang rừng.', 'Buổi {chiều/chườu} gió mát rượi.', 'Nhà em có {nhiều/nhườu} cây ăn quả.', 'Mẹ nấu canh {riêu/rươu} cua.', 'Em thả {diều/dườu} trên đê.', 'Con lạc đà có cái {bướu/biếu} trên lưng.', 'Bố {biếu/bướu} ông hộp trà.'],
      t: ['{hươu/hiêu} cao cổ', 'chim {khướu/khiếu}', '{chiều/chườu} tối', 'năng {khiếu/khướu}', '{diều/dườu} giấy', 'cái {bướu/biếu}', '{biểu/bưởu} diễn', '{thiếu/thướu} nhi', 'giọng {điệu/đượu}', 'hạt {tiêu/tươu}', '{siêu/sươu} thị', 'đà {điểu/đưởu}', '{kiêu/kươu} ngạo', 'kì {diệu/dượu}', '{nhiều/nhườu} màu', 'canh {riêu/rươu}'] },
    'en/eng': { c: ['Bà {nhen/nheng} bếp từ sáng sớm.', 'Đầm {sen/seng} tỏa hương thơm ngát.', 'Ông mua một chiếc {xẻng/xẻn} mới.', 'Cái {kẻng/kẻn} treo trước sân đình.', 'Bé {len/leng} qua đám đông tìm mẹ.', 'Cô {khen/kheng} em ngoan.', 'Chuông xe kêu leng {keng/ken}.', 'Bạn nhỏ {bẽn/bẽng} lẽn chào khách.'],
      t: ['áo {len/leng}', 'cái {xẻng/xẻn}', 'bóng {đèn/đèng}', 'leng {keng/ken}', 'lời {khen/kheng}', 'hạt {sen/seng}', 'thói {quen/queng}', 'cái {kẻng/kẻn}', 'bẽn {lẽn/lẽng}', '{chen/cheng} chúc', 'dế {mèn/mèng}', 'loa {kèn/kèng}', '{ven/veng} sông', 'màu {đen/đeng}'] },
    'iu/ưu': { c: ['Bà {địu/đựu} bé lên nương.', 'Đàn {cừu/cìu} gặm cỏ trên đồi.', 'Bố dùng {rìu/rừu} bổ củi.', 'Gió {hiu/hưu} hiu thổi qua vườn.', 'Ông em đã nghỉ {hưu/hiu}.', 'Cành cây {trĩu/trữu} quả.', 'Chú lính cứu hỏa {cứu/cíu} em bé.', 'Mẹ {dịu/dựu} dàng ôm bé.'],
      t: ['con {cừu/cìu}', 'cái {rìu/rừu}', 'nghỉ {hưu/hiu}', '{dịu/dựu} dàng', '{bưu/biu} điện', 'quả {lựu/lịu}', '{trĩu/trữu} nặng', '{cứu/cíu} giúp', '{mưu/miu} trí', '{líu/lứu} lo', 'cái {địu/đựu}', '{sưu/siu} tầm', 'bé {xíu/xứu}', '{lưu/liu} luyến', '{ríu/rứu} rít'] },
    'iên/iêng': { c: ['Đàn {kiến/kiếng} tha mồi về tổ.', 'Nước {giếng/giến} trong và mát.', 'Cô {tiên/tiêng} tặng cậu bé cây đàn.', 'Hai anh {khiêng/khiên} bàn ra sân.', 'Con {chiền/chiềng} chiện hót trên trời cao.', 'Bé đánh vần từng {tiếng/tiến} một.', 'Mặt {biển/biểng} hôm nay thật êm.', 'Bà có chiếc {kiềng/kiền} ba chân.'],
      t: ['cô {tiên/tiêng}', '{tiếng/tiến} nói', 'cái {giếng/giến}', '{kiên/kiêng} trì', '{siêng/siên} năng', '{điện/điệng} thoại', 'bay {liệng/liện}', '{miền/miềng} núi', 'bờ {biển/biểng}', 'tháng {giêng/giên}', '{hiền/hiềng} lành', '{riêng/riên} tư', 'cồng {chiêng/chiên}', 'con {kiến/kiếng}', '{viên/viêng} phấn', '{khiêng/khiên} bàn'] },
    'uôn/uông': { c: ['Bà hái rau {muống/muốn} nấu canh.', 'Bố {xuống/xuốn} chợ mua cá.', 'Em {luôn/luông} giúp đỡ bạn.', 'Đàn bò về {chuồng/chuồn} lúc chiều tà.', 'Dòng suối {tuôn/tuông} chảy rì rào.', 'Ông {uống/uốn} trà buổi sáng.', 'Bác {uốn/uống} cây thành hình con hạc.', 'Những {luống/luốn} rau thẳng tắp.'],
      t: ['{chuồn/chuồng} chuồn', 'quả {chuông/chuôn}', 'rau {muống/muốn}', 'mong {muốn/muống}', 'nước {uống/uốn}', '{buồn/buồng} vui', '{buồng/buồn} chuối', '{cuốn/cuống} sách', 'lên {xuống/xuốn}', '{xuồng/xuồn} ba lá', '{luôn/luông} tay', 'cội {nguồn/nguồng}', '{ruộng/ruộn} đồng', '{chuồng/chuồn} trâu', '{cuộn/cuộng} len'] },
    'ươn/ương': { c: ['Mẹ mua tấm {gương/gươn} mới.', 'Con {lươn/lương} chui trong bùn.', 'Đàn kiến bò trên {tường/tườn}.', 'Em {mượn/mượng} bạn cục tẩy.', 'Con đường men theo {sườn/sường} núi.', 'Em bé {trườn/trường} trên chiếu.', 'Mùi {hương/hươn} cốm thoang thoảng.', 'Cây cau {vươn/vương} cao đón nắng.'],
      t: ['con {lươn/lương}', '{sương/sươn} sớm', '{vườn/vường} rau', 'con {đường/đườn}', '{thương/thươn} yêu', '{mượn/mượng} sách', 'sân {trường/trườn}', 'quê {hương/hươn}', '{vươn/vương} vai', 'cái {giường/giườn}', '{lượn/lượng} vòng', 'soi {gương/gươn}', '{sườn/sường} đồi', 'con {vượn/vượng}', '{nhường/nhườn} nhịn'] },
    'ao/au': { c: ['Con {cào/càu} cào nhảy trong cỏ.', 'Hàng {cau/cao} thẳng tắp trước sân.', 'Bé {chào/chàu} ông bà rồi đi học.', 'Chim {sáo/sáu} đậu trên lưng trâu.', 'Mẹ {lau/lao} bàn ghế sạch bóng.', 'Chú {báo/báu} chạy nhanh như gió.', 'Bé bị {đau/đao} chân.', 'Đèn {màu/mào} nhấp nháy.'],
      t: ['luống {rau/rao}', 'ngôi {sao/sau}', '{mào/màu} gà', '{màu/mào} xanh', 'quả {cau/cao}', 'hoa {đào/đàu}', 'tiếng {sáo/sáu}', 'số {sáu/sáo}', 'cơn {bão/bãu}', 'phía {sau/sao}', 'cái {phao/phau}', 'con {cháu/cháo}', 'bát {cháo/cháu}', 'giúp đỡ {nhau/nhao}', 'đồng {bào/bàu}'] },
    'ac/at': { c: ['Gió thổi {mát/mác} rượi.', 'Mẹ mua {bát/bác} đĩa mới.', 'Ông {quạt/quạc} cho em ngủ.', 'Các {bác/bát} nông dân đang gặt.', 'Dòng {thác/thát} đổ xuống trắng xóa.', 'Chú chim non {lạc/lạt} mất đàn.', 'Cả lớp cùng {hát/hác} vang.', 'Đàn vịt kêu quàng {quạc/quạt}.'],
      t: ['bãi {cát/các}', 'củ {lạc/lạt}', 'ca {hát/hác}', 'âm {nhạc/nhạt}', 'cái {quạt/quạc}', '{bác/bát} sĩ', 'bóng {mát/mác}', 'ngọn {thác/thát}', '{ngạc/ngạt} nhiên', '{khác/khát} nhau', 'nước giải {khát/khác}', 'cái {bát/bác}', '{vác/vát} củi', '{hạt/hạc} thóc', 'con {hạc/hạt} giấy'] },
    'ươc/ươt': { c: ['Trời mưa, sân trường {ướt/ước} nhẹp.', 'Chiếc {thước/thướt} dài ba mươi xăng-ti-mét.', 'Em {được/đượt} cô khen.', 'Con thuyền {lướt/lước} nhẹ trên sóng.', 'Vườn rau xanh {mướt/mước}.', 'Bà ngồi {trước/trướt} hiên nhà.', 'Bé thích chơi cầu {trượt/trược}.', 'Chị tặng em chiếc {lược/lượt} nhỏ.'],
      t: ['cây {thước/thướt}', 'ẩm {ướt/ước}', '{nước/nướt} suối', 'xanh {mướt/mước}', '{bước/bướt} chân', 'mơ {ước/ướt}', 'cầu {trượt/trược}', 'lần {lượt/lược}', 'cái {lược/lượt}', 'đất {nước/nướt}', '{trước/trướt} sau', '{vượt/vược} qua', '{rước/rướt} đèn', '{thướt/thước} tha', '{lướt/lước} sóng'] },
    'ât/âc': { c: ['Đĩa xôi {gấc/gất} đỏ tươi.', 'Cậu bé {thật/thậc} thà trả lại chiếc ví.', 'Đàn ong chăm chỉ hút {mật/mậc}.', 'Em ngủ một {giấc/giất} thật ngon.', 'Bà {nhấc/nhất} nồi xuống khỏi bếp.', 'Bố cuốc {đất/đấc} trồng rau.', 'Lá cờ {phất/phấc} phới tung bay.', 'Đôi {tất/tấc} của bé có hình con thỏ.'],
      t: ['quả {gấc/gất}', '{mật/mậc} ong', '{bậc/bật} thang', '{bật/bậc} đèn', 'trái {đất/đấc}', 'giải {nhất/nhấc}', '{giấc/giất} mơ', 'chủ {nhật/nhậc}', 'gió {bấc/bất}', '{vất/vấc} vả', 'sự {thật/thậc}', '{tất/tấc} cả', 'phẩm {chất/chấc}', 'đôi {tất/tấc}', '{nhấc/nhất} bổng', '{gật/gậc} đầu'] },
    'in/inh': { c: ['Bà {nhìn/nhình} em trìu mến.', 'Bé giữ {gìn/gình} sách vở cẩn thận.', 'Em {tính/tín} nhẩm rất nhanh.', 'Chú {lính/lín} đứng gác ngoài đảo xa.', 'Chiếc {bình/bìn} hoa đặt trên bàn.', 'Cả lớp {tin/tinh} Nam sẽ làm được.', 'Đêm rằm, trăng lung {linh/lin}.', 'Vườn cam đã {chín/chính} vàng.'],
      t: ['quả {chín/chính}', '{xinh/xin} xắn', 'máy {tính/tín}', 'bức {hình/hìn}', '{nhìn/nhình} thấy', 'bình {minh/min}', '{tin/tinh} nhắn', 'đôi {kính/kín}', 'gia {đình/đìn}', 'cái {bình/bìn}', '{xin/xinh} phép', 'thông {minh/min}', 'bột {mịn/mịnh}', 'giữ {gìn/gình}', 'lung {linh/lin}'] },
    'im/iêm': { c: ['Con {nhím/nhiếm} có bộ lông gai.', 'Cả nhà đi xem {phim/phiêm}.', 'Bố {tìm/tiềm} chìa khóa khắp nhà.', 'Cô y tá {tiêm/tim} cho bé.', 'Đàn chim tìm {kiếm/kím} thức ăn.', 'Đồng hồ {điểm/đỉm} tám tiếng.', 'Bà ngoại {hiếm/hím} khi đi xa.', 'Hòn đá {chìm/chiềm} xuống đáy ao.'],
      t: ['con {nhím/nhiếm}', 'xem {phim/phiêm}', 'que {diêm/dim}', '{tiêm/tim} phòng', 'trái {tim/tiêm}', 'tìm {kiếm/kím}', '{kim/kiêm} khâu', 'cái {liềm/lìm}', '{nghiêm/nghim} trang', '{điểm/đỉm} mười', 'quý {hiếm/hím}', 'gỗ {lim/liêm}', '{niềm/nìm} vui', 'chúm {chím/chiếm}', 'màu {tím/tiếm}'] },
    'd/gi': { c: ['Bà {giặt/dặt} khăn bên giếng.', 'Em xếp {giày/dày} lên kệ.', 'Em {dắt/giắt} tay bà qua đường.', 'Cây {dừa/giừa} cao vút.', 'Chú công nhân {dọn/giọn} sạch đường phố.', 'Tờ {giấy/dấy} trắng tinh.', 'Con {dê/giê} leo núi rất giỏi.', 'Bé {giơ/dơ} tay xin phát biểu.'],
      t: ['quả {dừa/giừa}', '{giúp/dúp} đỡ', '{dòng/giòng} sông', 'cái {giỏ/dỏ}', '{giọng/dọng} hát', 'con {dế/giế}', '{giàn/dàn} mướp', '{dưa/giưa} hấu', '{giấc/dấc} ngủ', 'đôi {dép/giép}', '{dạy/giạy} học', '{giữ/dữ} gìn', '{dẻo/giẻo} dai', 'cô {giáo/dáo}', 'cái {giường/dường}'] },
    'iên/yên/uyên': { c: ['Con {thuyền/thiền} cập bến.', 'Cô {tiên/tuyên} có phép lạ.', 'Bé nằm {yên/iên} cho mẹ gội đầu.', 'Em {luyện/liện} chữ mỗi tối.', 'Nhà em ở ven {biển/buyển}.', 'Ông kể {chuyện/chiện} ngày xưa.', 'Đàn {kiến/kuyến} đi thành hàng.', 'Đường làng thật {yên/iên} tĩnh.'],
      t: ['con {thuyền/thiền}', '{yên/iên} tĩnh', 'bờ {biển/buyển}', 'kể {chuyện/chiện}', '{khuyên/khiên} bảo', 'cô {tiên/tuyên}', '{yên/iên} ngựa', 'bóng {chuyền/chiền}', '{miền/muyền} Nam', '{quyển/quiển} vở', '{điện/đuyện} thoại', '{hiền/huyền} lành'] },
    'ai/ay': { c: ['Em {hái/háy} rau giúp bà.', 'Máy {bay/bai} lượn trên trời.', 'Bé có hai bàn {tay/tai} xinh.', 'Nhà bà có {cái/cáy} chum to.', 'Cô {dạy/dại} em tập múa.', 'Chú {nai/nay} vàng ngơ ngác.', 'Mẹ {may/mai} áo cho em.', 'Đôi {giày/giài} của bé màu hồng.'],
      t: ['bàn {tay/tai}', 'vành {tai/tay}', 'máy {bay/bai}', 'gà {mái/máy}', '{máy/mái} tính', '{mái/máy} nhà', 'con {nai/nay}', 'quả {vải/vảy}', '{chạy/chại} nhanh', '{bài/bày} hát', 'thứ {hai/hay}', 'con {trai/tray}', 'ngày {mai/may}', 'củ {khoai/khoay}'] },
    'ăt/ăc': { c: ['Bà {nhặt/nhặc} rau bên thềm.', 'Em {mặc/mặt} áo mới.', 'Chú mèo {bắt/bắc} chuột.', 'Đồng hồ kêu tích {tắc/tắt}.', 'Bé {lắc/lắt} chiếc chuông nhỏ.', 'Mẹ {tắt/tắc} đèn khi ra ngoài.', 'Bạn nhỏ {dắt/dắc} em qua đường.', 'Bố {bắc/bắt} thang lên mái nhà.'],
      t: ['đôi {mắt/mắc}', '{mặc/mặt} áo', 'rửa {mặt/mặc}', '{cắt/cắc} giấy', 'phía {bắc/bắt}', '{bắt/bắc} cá', 'cửa {sắt/sắc}', 'màu {sắc/sắt}', '{nhặt/nhặc} rác', '{lắc/lắt} đầu', '{chắc/chắt} chắn', '{thắt/thắc} nơ', '{thắc/thắt} mắc', '{gặt/gặc} lúa'] },
    'uc/ut': { c: ['Bé {đút/đúc} tay vào túi áo.', 'Em {chúc/chút} ông bà mạnh khỏe.', 'Cây {trúc/trút} mọc bên bờ ao.', 'Máy {hút/húc} bụi chạy ro ro.', 'Con bò {húc/hút} vào gốc cây.', 'Chú rùa {thụt/thục} đầu vào mai.', 'Bà {múc/mút} nước tưới cây.', 'Bố đợi em mười {phút/phúc}.'],
      t: ['cây {trúc/trút}', 'hoa {cúc/cút}', 'cái {bút/búc}', '{chúc/chút} mừng', 'một {chút/chúc}', 'mười {phút/phúc}', 'hạnh {phúc/phút}', 'ông {Bụt/Bục}', '{bục/bụt} giảng', 'lũ {lụt/lục}', '{xúc/xút} cơm', '{hút/húc} bụi', 'chim {cút/cúc}'] },
    'ưc/ưt': { c: ['Con {mực/mựt} phun nước đen.', 'Bé làm {đứt/đức} sợi chỉ.', 'Hoa đỏ {rực/rựt} cả góc vườn.', 'Cái bát bị {nứt/nức} một đường.', 'Trời nóng {bức/bứt} suốt cả tuần.', 'Ông có {sức/sứt} khỏe tốt.', 'Em {thức/thứt} dậy lúc sáng sớm.', 'Tổ em {trực/trựt} nhật hôm nay.'],
      t: ['con {mực/mựt}', 'hộp {mứt/mức}', '{sức/sứt} khỏe', 'đỏ {rực/rựt}', '{bức/bứt} tranh', '{vứt/vức} rác', '{thức/thứt} dậy', 'lọ {mực/mựt}', '{nứt/nức} nẻ', 'náo {nức/nứt}', 'đạo {đức/đứt}', 'cắt {đứt/đức}', '{trực/trựt} nhật'] },
    'uynh/uych': { c: ['Phụ {huynh/huych} đến họp lớp.', 'Bao gạo rơi đánh {huỵch/huỵnh}.', 'Bạn ấy {huých/huýnh} nhẹ vào tay em.', 'Bóng đèn {huỳnh/huỳch} quang sáng trưng.', 'Cậu bé ngã {huỵch/huỵnh} xuống cát.', 'Bé đứng {khuỳnh/khuỳch} tay như chú gấu.'],
      t: ['phụ {huynh/huych}', 'ngã {huỵch/huỵnh}', 'đèn {huỳnh/huỳch} quang', '{huých/huýnh} tay', '{luýnh/luých} quýnh', '{khuỳnh/khuỳch} tay', 'rơi đánh {huỵch/huỵnh}'] },
    'iêt/iêc': { c: ['Mẹ em có {việc/việt} phải đi xa.', 'Bé đã {biết/biếc} đọc.', 'Nước hồ xanh {biếc/biết}.', 'Đội em được {chiếc/chiết} cúp vàng.', 'Chị {viết/viếc} thư cho bạn.', 'Mẹ {tiếc/tiết} chiếc bình bị vỡ.', 'Đàn cá {diếc/diết} bơi dưới ao.', 'Cả nhà đi xem {xiếc/xiết}.'],
      t: ['{viết/viếc} chữ', 'làm {việc/việt}', 'xanh {biếc/biết}', 'hiểu {biết/biếc}', 'bữa {tiệc/tiệt}', '{tiết/tiếc} học', '{tiếc/tiết} nuối', '{chiếc/chiết} lá', 'thời {tiết/tiếc}', 'cá {diếc/diết}', 'thân {thiết/thiếc}', 'rạp {xiếc/xiết}', 'mải {miết/miếc}'] },
    'uya/uyu': { c: ['Mẹ thức {khuya/khuyu} làm bánh.', 'Đường lên núi khúc {khuỷu/khuỷa}.', 'Bé chống {khuỷu/khuỷa} tay lên bàn.', 'Trời đã về {khuya/khuyu}.', 'Chú ngựa {khuỵu/khuỵa} chân vì mệt.', 'Đêm {khuya/khuyu}, sương xuống lạnh.'],
      t: ['thức {khuya/khuyu}', '{khuỷu/khuỷa} tay', 'đêm {khuya/khuyu}', 'khúc {khuỷu/khuỷa}', '{khuỵu/khuỵa} chân', 'canh {khuya/khuyu}'] },
    'uôt/uôc': { c: ['Mẹ {buộc/buột} tóc cho em.', 'Bác nông dân {cuốc/cuốt} đất.', 'Con {chuột/chuộc} nhắt trốn trong hang.', 'Bà {luộc/luột} trứng cho cả nhà.', 'Cụ già {vuốt/vuốc} chòm râu bạc.', 'Em đã {thuộc/thuột} bảng cửu chương.', 'Trời lạnh {buốt/buốc} cả bàn tay.', 'Lớp em mở {cuộc/cuột} thi vẽ tranh.'],
      t: ['con {chuột/chuộc}', 'viên {thuốc/thuốt}', 'rau {luộc/luột}', 'cái {cuốc/cuốt}', '{buộc/buột} dây', 'lạnh {buốt/buốc}', 'đọc {thuộc/thuột}', '{vuốt/vuốc} ve', 'ngọn {đuốc/đuốt}', 'dưa {chuột/chuộc}', '{cuộc/cuột} thi', 'trắng {muốt/muốc}', 'đôi {guốc/guốt}'] },
    'êt/êch': { c: ['Bé ngồi {bệt/bệch} xuống sàn.', 'Chú {ếch/ết} xanh kêu ồm ộp.', 'Bà {dệt/dệch} vải rất khéo.', 'Áo bị dính {vết/vếch} mực.', 'Chiếc khung ảnh treo {lệch/lệt}.', 'Bạn nhỏ mặt trắng {bệch/bệt} vì lạnh.', 'Chú lợn có cái mũi {hếch/hết}.', 'Em làm {hết/hếch} bài tập rồi.'],
      t: ['con {ếch/ết}', '{tết/tếch} tóc', 'chênh {lệch/lệt}', 'ngày {Tết/Tếch}', 'mũi {hếch/hết}', 'dấu {vết/vếch}', '{dệt/dệch} vải', '{mệt/mệch} mỏi', 'trắng {bệch/bệt}', '{kết/kếch} bạn', '{hết/hếch} sức', 'xộc {xệch/xệt}'] },
    'oanh/oach': { c: ['Chim {oanh/oach} hót trong vòm lá.', 'Bé {khoanh/khoach} tròn đáp án đúng.', 'Cả nhà lên kế {hoạch/hoạnh} đi biển.', 'Bé trượt chân ngã {oạch/oạnh} một cái.', 'Bà con thu {hoạch/hoạnh} được nhiều cam.', 'Bà {ngoảnh/ngoảch} lại nhìn em.'],
      t: ['chim {oanh/oach}', 'kế {hoạch/hoạnh}', '{khoanh/khoach} tay', 'ngã {oạch/oạnh}', 'thu {hoạch/hoạnh}', '{doanh/doach} trại', 'mới {toanh/toach}', '{khoảnh/khoảch} sân'] },
    'eo/oe': { c: ['Chú {mèo/mòe} vờn cuộn len.', 'Con cáo {khoe/kheo} bộ lông đẹp.', 'Bé {trèo/tròe} lên ghế lấy sách.', 'Mắt bé tròn {xoe/xeo}.', 'Mẹ mua cho em cái {kẹo/kọe}.', 'Bông hoa {xòe/xèo} năm cánh.', 'Ông em vẫn {khỏe/khẻo} mạnh.', 'Con {heo/hoe} đất màu hồng.'],
      t: ['con {mèo/mòe}', '{khoe/kheo} áo', 'mạnh {khỏe/khẻo}', 'cái {kéo/kóe}', 'tròn {xoe/xeo}', 'leo {trèo/tròe}', 'múa {xòe/xèo}', 'bánh {xèo/xòe}', 'sáng {lóe/léo}', 'khéo {léo/lóe}', 'vàng {hoe/heo}', 'chích {chòe/chèo}', '{chèo/chòe} thuyền'] },
    'ên/ênh': { c: ['Con thuyền {lênh/lên} đênh giữa dòng.', 'Bố {lên/lênh} tầng hai lấy sách.', 'Mẹ em là bác sĩ chữa {bệnh/bện}.', 'Dòng {kênh/kên} chảy qua cánh đồng.', 'Bà {bện/bệnh} dây thừng bằng rơm.', 'Em nhớ {tên/tênh} tất cả các bạn.', 'Tấm bảng bị {vênh/vên} một góc.', 'Biển rộng {mênh/mên} mông.'],
      t: ['lênh {đênh/đên}', '{bệnh/bện} viện', '{bên/bênh} cạnh', '{kênh/kên} rạch', 'cái {tên/tênh}', 'ốc {sên/sênh}', 'bập {bênh/bên}', '{đến/đếnh} trường', 'nhẹ {tênh/tên}', '{quên/quênh} mất', '{mênh/mên} mông', 'chăn {mền/mềnh}'] },
    'ip/iêp': { c: ['Nhân {dịp/diệp} sinh nhật, em được tặng sách.', 'Cả đội đi đều theo {nhịp/nhiệp} trống.', 'Bạn tặng em tấm {thiếp/thíp} xinh.', 'Nghề {nghiệp/nghịp} của mẹ là y tá.', 'Em đến {kịp/kiệp} giờ học.', 'Cô {tiếp/típ} tục kể chuyện.', 'Bé cười {híp/hiếp} cả mắt.'],
      t: ['tấm {thiếp/thíp}', 'nghề {nghiệp/nghịp}', '{nhịp/nhiệp} điệu', '{dịp/diệp} hè', '{tiếp/típ} tục', 'bắt {nhịp/nhiệp}', '{hiệp/hịp} sĩ', '{kịp/kiệp} giờ', 'đón {tiếp/típ}', 'cười {híp/hiếp} mắt', 'liên {tiếp/típ}'] },
    'iu/iêu': { c: ['Cánh {diều/dìu} sáo bay cao vút.', 'Bầu trời buổi {chiều/chìu} thật đẹp.', 'Nắng sớm {dịu/diệu} nhẹ.', 'Cành bưởi {trĩu/triễu} quả.', 'Gánh lúa {kĩu/kiễu} kịt trên vai.', 'Em có {nhiều/nhìu} bạn mới.', 'Mẹ {địu/điệu} em lên nương.', 'Bác nấu canh {riêu/riu} cua.'],
      t: ['{dịu/diệu} dàng', 'cánh {diều/dìu}', 'buổi {chiều/chìu}', 'nhỏ {xíu/xiếu}', 'năng {khiếu/khíu}', '{trĩu/triễu} quả', '{nhiều/nhìu} màu', '{líu/liếu} lo', 'cái {địu/điệu}', 'giọng {điệu/địu}', 'hạt {tiêu/tiu}', 'ỉu {xìu/xiều}', '{siêu/siu} thị'] },
    'it/uyt': { c: ['Con {vịt/vuỵt} bơi dưới ao.', 'Anh {huýt/hít} sáo gọi chó.', 'Xe {buýt/bít} dừng ở bến.', 'Bố {xịt/xuỵt} nước rửa xe.', 'Bé {suỵt/sịt} khẽ để em ngủ.', 'Bụi bay mù {mịt/muỵt}.', 'Em {hít/huýt} thở không khí trong lành.', 'Bé {suýt/sít} ngã xuống ao.'],
      t: ['con {vịt/vuỵt}', 'quả {mít/muýt}', 'xe {buýt/bít}', '{huýt/hít} sáo', '{hít/huýt} thở', 'tối {mịt/muỵt}', 'đông {nghịt/nghuỵt}', '{suýt/sít} ngã', '{thịt/thuỵt} gà', 'quả {quýt/quít}'] }
  };
  CT['tr/ch'] = CT['ch/tr']; CT['ươu/iêu'] = CT['iêu/ươu'];
  function tachCT(s) { var m = s.match(/^(.*?)\{([^\/}]+)\/([^}]+)\}(.*)$/); return { a: m[1], d: m[2], s: m[3], z: m[4], dung: m[1] + m[2] + m[4], sai: m[1] + m[3] + m[4], dam: m[1] + '<b>' + m[2] + '</b>' + m[4] }; }
  function nhanCT(p) { return p === 'hoi/nga' ? 'dấu hỏi/dấu ngã' : p; }
  /* chạm từ viết sai trong câu */
  function ctSai(P) { var L = []; P.forEach(function (p) { CT[p].c.forEach(function (s) { var z = tachCT(s), V = p === 'hoi/nga' ? ['dấu', 'hỏi', 'ngã'] : p.split('/'); V.push('viết', 'chính'); if (V.indexOf(z.d) < 0 && V.indexOf(z.s) < 0) L.push([p, s]); }); }); var r = tui(L);
    return function () { var x = r(), z = tachCT(x[1]), end = (z.z.match(/[.!?]$/) || ['.'])[0], T = z.sai.replace(/[.!?]$/, '').split(' '), i = z.a ? z.a.trim().split(' ').length : 0;
      return { type: 'tap', prompt: 'Chạm vào <b>từ</b> viết sai chính tả <small>(' + nhanCT(x[0]) + ')</small>:', tokens: T, correct: [i], end: end, explain: 'Viết đúng: ' + z.dam, key: 'ct1' + z.dung }; }; }
  /* chọn hết các từ ngữ viết đúng */
  function ctDung(P) { var r = tui(P);
    return function () { var p = r(), L = sample(CT[p].t, 5).map(tachCT), n = rnd(2, 3), sua = L.slice(n);
      return Q_multi({ prompt: 'Chạm vào <b>tất cả</b> các từ ngữ viết <b>đúng</b> chính tả <small>(' + nhanCT(p) + ')</small>:', correct: L.slice(0, n).map(function (z) { return z.dung; }), wrong: sua.map(function (z) { return z.sai; }), explain: 'Các từ còn lại sửa thành: ' + sua.map(function (z) { return z.dam; }).join(', ') + '.', key: 'ct2' + L.map(function (z) { return z.dung; }).join('|') + n }); }; }
  /* điền chữ (dấu) còn thiếu rồi xếp nhóm; cặp vần thì xếp viết đúng, viết sai */
  function ctNhom(P) { var r = tui(P);
    return function () { var p = r(), am = p.split('/'), dau = p === 'hoi/nga', van = !dau && /^[aăâeêioôơuưy]/.test(am[0]), L = shuffle(CT[p].t).map(tachCT), B, I;
      if (van) { var n = rnd(2, 3); L = L.slice(0, 5); return Q_sort({ prompt: 'Từ ngữ nào viết đúng, từ ngữ nào viết sai? Xếp vào đúng nhóm:', bins: ['Viết đúng', 'Viết sai'], items: L.map(function (z, i) { return i < n ? [z.dung, 0] : [z.sai, 1]; }), explain: 'Sửa lại: ' + L.slice(n).map(function (z) { return z.dam; }).join(', ') + '.', key: 'ct3' + L.map(function (z) { return z.dung; }).join('|') + n }); }
      var dai = am.slice().sort(function (a, b) { return b.length - a.length; });
      I = L.map(function (z) { if (dau) { var f = z.d.normalize('NFD'); return [z.a + '<b>' + f.replace(/[\u0309\u0303]/g, '').normalize('NFC') + '</b>' + z.z, f.indexOf('\u0309') >= 0 ? 0 : 1, z]; }
        var h = dai.filter(function (x) { return z.d.toLowerCase().indexOf(x) === 0; })[0]; return h ? [z.a + '…' + z.d.slice(h.length) + z.z, am.indexOf(h), z] : null; }).filter(Boolean);
      B = am.map(function (_, i) { return I.filter(function (x) { return x[1] === i; }); }); var K = []; B.forEach(function (b) { K = K.concat(b.slice(0, am.length > 2 ? 2 : 3)); });
      if (B.some(function (b) { return !b.length; })) return null;
      return Q_sort({ prompt: dau ? 'Chữ in đậm cần dấu gì? Xếp vào đúng nhóm:' : 'Chỗ trống cần điền chữ gì? Xếp vào đúng nhóm:', bins: dau ? ['Dấu hỏi', 'Dấu ngã'] : am.map(function (a) { return 'Điền ' + a; }), items: K.map(function (x) { return [x[0], x[1]]; }), itemHtml: dau, explain: 'Viết đúng: ' + K.map(function (x) { return x[2].dam; }).join(', ') + '.', key: 'ct4' + K.map(function (x) { return x[0]; }).join('|') }); }; }
  function ctM1(spell) { var P = (spell || []).filter(function (p) { return CT[p]; }); return P.length ? [ctSai(P), ctDung(P), ctNhom(P)] : []; }

  window.MUC_TV = function (o) {
    css(); var D = window.MUC_DATA = window.MUC_DATA || {}, ngat = o.NGAT || [3, 4];
    Object.keys(o.BAI || {}).forEach(function (id) { themBai(id, o.BAI[id]); });
    Object.keys(o.HOI || {}).forEach(function (id) { if (STORIES[id]) Array.prototype.push.apply(STORIES[id].qs, o.HOI[id]); });
    var ngan = [5], dai = [6, 7, 8], theo = function (L, S) { return (L || []).filter(function (x) { return S.indexOf(x.length) >= 0; }); }, truoc = null, cap = [], cau = [], nghe2 = [];   /* truoc: chủ điểm trước; cap, cau, nghe2: cặp chính tả, câu có chữ dễ sai, câu nghe viết của các tuần đã qua */
    UNITS.forEach(function (u) {
      if (u.review || !o.DOAN[u.id]) return;
      var DU = o.DOAN[u.id], DT = truoc ? o.DOAN[truoc.id] : [], d4 = theo(DU, ngan), d5 = theo(DU, dai), t4 = theo(DT, ngan), t5 = theo(DT, dai), ke = u.read.filter(function (id) { return o.KE[id]; }), keT = truoc ? truoc.read.filter(function (id) { return o.KE[id]; }) : [];
      if (ke.length < 3) ke = ke.concat(keT);
      u.weeks.forEach(function (w) {
        var ng = (o.NGAN || {})[w.id], sp = function (k) { return ng ? gNghe(ng, k) : gNgheSP(w.spell || [], k); }, khac = [], nt = nghe2.slice(-6);
        var moi = (w.spell || []).slice(), cm = (ng || []).concat(o.NGHE[w.id] || []), M = [bangLoi(moi, moi.length ? [] : cm), bangLoi(cap.concat(o.CU || ['c/k', 'g/gh', 'ng/ngh', 'ch/tr', 's/x']), cau.concat(cm))];
        cap = moi.concat(cap); cau = cau.concat(cm); nghe2 = nghe2.concat(o.NGHE[w.id] || []);
        if (!(w.spell || []).length) {   /* tuần chưa có cặp chính tả: thêm các câu không phải chọn đáp án của chính tuần đó */
          (w.gens || []).forEach(function (g) { try { var q = g(); if (q && q.type !== 'choice' && q.type !== 'multi' && !/chữ hoa tương ứng/.test(q.prompt)) khac.push(g); } catch (e) { } });
          if (typeof g_order === 'function' && khac.indexOf(g_order) < 0) khac.unshift(g_order);
        }
        var m = D[w.id] || {}; D[w.id] = {
          2: (m[2] || []).concat([sp(0), sp(1), gDoan(d4, t4), gLac(DU)].filter(Boolean), khac.slice(0, 4), [gNgat(d4, ngat[0], t4), gY(u.read, o.Y, 4)],
            [gSoat(d4.concat(d5), M, 3, 2), gHoa(DU, [2, 3]), gThieu(DU, 4, 1), gNoiHoi(u.read)].filter(Boolean)),
          3: (m[3] || []).concat([gNghe(o.NGHE[w.id], 0, nt), gNghe(o.NGHE[w.id], 1, nt), gDoan(d5, t5), gViSao(u.read), gViSao(u.read), gKe(ke, o.KE)], khac.slice(0, 2), [gNgat(d5, ngat[1], t5), gY(u.read, o.Y, 5)],
            [gSoat(d5.concat(t5), M, 0, 3), gHoa(DU.concat(DT), [3, 4], 1), gThieu(DU, 5, 2), gNoiHoi(u.read, 1)].filter(Boolean)) };
      });
      truoc = u;
    });
    /* Mức 1: câu chính tả mới của tuần và câu mới riêng của lớp (o.M1 = { w1: [hàm…] }); bài ôn tập chép danh sách lúc nạp nên nối riêng */
    UNITS.forEach(function (u) { (u.weeks || []).forEach(function (w) { var g = ctM1(w.spell).concat((o.M1 || {})[w.id] || []); if (!g.length || !REG[w.id]) return; REG[w.id].gens = REG[w.id].gens.concat(g);
      UNITS.forEach(function (r) { if (r.review && r.from.indexOf(w.id) >= 0 && REG[r.id]) REG[r.id].gens = REG[r.id].gens.concat(g); }); }); });
  };
})();
