/* ===== 🪜 TOÁN, TIẾNG VIỆT TRÊN LỚP: CÁC MỨC CỦA MỘT BÀI, KIỂM TRA BÀI, ĐỀ CHẶNG — CHỈ CÓ XU (anh chốt 20–21/12/2026) =====
   Dùng cho lop2.html, lop3.html (nạp sau lop-chung.js, trang gọi MUC.init('<app>') ngay trước lần render đầu). Số xu ở BANK.ML (bank.js).
   Mỗi bài (Toán t<số>, Tiếng Việt w<tuần>): Mức 1 Hiểu bài (câu sẵn có của bài) → Mức 2 Vận dụng → Mức 3 Thử thách (câu ở MUC_DATA, tệp muc-l2.js / muc-l3.js;
   bài chưa có câu thì bỏ qua mức đó) → Kiểm tra bài (10 câu trộn các mức). Mỗi lượt 10 câu, đúng từ 8 câu là qua; qua mức trước mới mở mức sau.
   Xu chỉ có ở lần đầu qua mỗi mức (10/10 lần đầu thêm xu); Kiểm tra bài đạt → bài "đã thuộc". Bài cũ đã 3 sao coi như đã qua Mức 1 (không có xu Mức 1).
   Cứ thuộc thêm 3 bài một môn thì mở một đề chặng 20 câu; thuộc hết các bài một chủ đề (chủ điểm) thì mở đề cả chủ đề. Đề đạt có xu, tối đa BANK.ML.deWeek lần/tuần/môn, mỗi ngày 1.
   Bài kiểm tra theo giai đoạn (đề kì) 30 câu: lần đầu đạt có xu. Lượt học ghi thêm phần tử thứ 7 (mức: 1, 2, 3, 'k' kiểm tra bài, 'd' đề).
   Dòng sổ: BANK.add src 'toan'/'tv', v 0, k 'mlx<xu>', key 'ml|<bài>|<mức>' (+'f' 10/10), 'ml|<bài>|k', 'ml|de|<môn>|<ngày>' (+'|p'), 'ml|ky|<môn>|<đề>'. thidua.js cộng xu (mlXu). */
(function () {
  'use strict';
  var APP = '', LV_NAME = { 1: 'Mức 1 · Hiểu bài', 2: 'Mức 2 · Vận dụng', 3: 'Mức 3 · Thử thách', k: 'Kiểm tra bài' };
  var LV_SUB = { 1: 'Câu cơ bản, làm quen với bài', 2: 'Dùng điều đã học vào bài toán, câu văn mới', 3: 'Câu khó hơn, nghĩ nhiều bước', k: '10 câu trộn các mức · đạt là thuộc bài' };
  var LV_IC = { 1: '1', 2: '2', 3: '3', k: '✓' };
  function ML() { return window.BANK && BANK.ML; }
  function on() { var M = ML(); return !!(M && APP && M.apps.indexOf(APP) >= 0 && BANK.ymd() >= M.from); }
  function isLesson(id) { return /^(t|w)\d+$/.test(String(id || '')) && !!REG[id]; }
  function isDe(id) { return /^(t|w)d(c\d+|z.+)$/.test(String(id || '')); }
  function srcOf(t) { return t && t.subj === 'toan' ? 'toan' : 'tv'; }
  function tvName() { return 'Tiếng Việt'; }
  var AUTO = {};
  function data(id) { var d = (window.MUC_DATA || {})[id] || {}; if (!/^w\d+$/.test(id)) return d; var a = AUTO[id] || (AUTO[id] = autoTV(id)); if (!a) return d;
    return { 2: (d[2] || []).concat(a[2]), 3: (d[3] || []).concat(a[3]) }; }
  /* ---- Tiếng Việt: Mức 2, Mức 3 tự sinh từ chính tả của tuần (chạm từ sai, xếp nhóm, xếp câu); ít câu chọn ---- */
  function noTone(w) { return String(w).normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC').toLowerCase(); }
  function spOf(p) { return (typeof SP !== 'undefined' && SP[p]) || null; }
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
    var its = sample(L.filter(function (it) { return it[1].indexOf(' ') < 0; }), n); if (its.length < n) return null;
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
  function orderSent(pairs) {
    var sp = pairs.filter(spOf); if (!sp.length) return null; var pool = []; sp.forEach(function (p) { pool = pool.concat(spOf(p)); });
    pool = pool.filter(function (it) { var n = splitS(fillOk(it)).toks.length; return n >= 4 && n <= 8; }); if (!pool.length) return null;
    var one = pool.filter(function (it) { return !/ (rất|luôn|trên|trong|dưới|ngoài|khi) /.test(it[0]); }); if (one.length > 2) pool = one;   /* 22/12/2026: bỏ câu đổi chỗ vẫn đúng nghĩa */
    var it = pick(pool), z = splitS(fillOk(it)), toks = z.toks.map(function (t) { return t.replace(/,$/, ''); });
    if (uniq(toks).length < toks.length) return null;
    return Q_order({ prompt: 'Xếp các từ thành câu đúng:', tokens: toks, accepts: [toks], finish: function (a) { return a.join(' ') + z.end; }, explain: 'Câu đúng: <b>' + fillOk(it) + '</b>', key: 'aos' + it[0] });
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
  /* 📖 21/12/2026: lần đầu phải xem hết bài giảng và trả lời đúng 2 câu hỏi nhanh mới mở Mức 1 (bài đã qua Mức 1 thì thôi) */
  function hasLect(id) { try { return typeof lectureFor === 'function' && !!lectureFor(id); } catch (e) { return false; } }
  function gKey(id) { return 'gx|' + id; }
  function seenG(id) { return !hasLect(id) || passed(id, 1) || has(gKey(id)); }
  function unlocked(id, lv) { var L = levels(id), i = L.indexOf(lv); return (i === 0 && seenG(id)) || (i > 0 && passed(id, L[i - 1])); }
  function nextLv(id) { var L = levels(id); for (var i = 0; i < L.length; i++) if (!passed(id, L[i])) return L[i]; return 'k'; }
  function xuOf(lv) { var M = ML(); return lv === 'k' ? M.kt : M.lv[lv - 1]; }
  function lessonMax(id) { var M = ML(); return levels(id).reduce(function (a, lv) { return a + (lv === 'k' ? M.kt : M.lv[lv - 1] + M.full); }, 0); }
  function got(id) { var n = 0, seen = {}, pre = 'ml|' + id + '|'; ext().forEach(function (e) { var m = /^mlx(\d+)$/.exec(e.k || ''); if (!m || String(e.key || '').indexOf(pre) !== 0 || seen[e.key] || e.void) return; seen[e.key] = 1; n += +m[1]; }); return n; }
  function lbl(t) { return (t.b ? 'Bài ' + t.b + '. ' : t.tuan ? 'Tuần ' + t.tuan + '. ' : '') + (t.title || (t.titles || []).join(' · ')); }
  function add(k, x, r, src) { try { return BANK.add(KID2, { v: 0, r: r + ' (+' + x + ' 🪙)', src: src, k: 'mlx' + x, key: k }); } catch (e) { return null; } }

  /* ---------- dựng câu hỏi ---------- */
  function withGens(id, gens, n) { var t = REG[id], g0 = t.gens; if (!gens || !gens.length) return []; t.gens = gens; try { return buildRound(id, n); } catch (e) { console.error(e); return []; } finally { t.gens = g0; } }
  function mix(id, parts) {   /* parts: [[gens, số câu], …]; bỏ câu trùng, thiếu thì bù bằng phần đầu */
    var out = [], keys = {};
    parts.forEach(function (p) { withGens(id, p[0], p[1]).forEach(function (q) { if (!keys[q.key] && out.length < 40) { keys[q.key] = 1; out.push(q); } }); });
    var need = parts.reduce(function (a, p) { return a + p[1]; }, 0), g = 0;
    while (out.length < need && g++ < 5) withGens(id, parts[0][0], need).forEach(function (q) { if (out.length < need && !keys[q.key]) { keys[q.key] = 1; out.push(q); } });
    return out.slice(0, need);
  }
  function build(id, lv) {
    if (lv !== 'k') return withGens(id, gensOf(id, lv), 10);
    var L = levels(id), h2 = L.indexOf(2) >= 0, h3 = L.indexOf(3) >= 0, g1 = gensOf(id, 1);
    if (h2 && h3) return mix(id, id.charAt(0) === 'w' ? [[g1, 2], [gensOf(id, 2), 4], [gensOf(id, 3), 4]] : [[g1, 3], [gensOf(id, 2), 4], [gensOf(id, 3), 3]]);
    if (h2) return mix(id, [[g1, 5], [gensOf(id, 2), 5]]);
    if (h3) return mix(id, [[g1, 6], [gensOf(id, 3), 4]]);
    return withGens(id, g1, 10);
  }
  function deBuild(de) {
    var G = [[], [], []]; de.ids.forEach(function (id) { [1, 2, 3].forEach(function (lv) { G[lv - 1] = G[lv - 1].concat(gensOf(id, lv)); }); });
    var c = [6, 10, 4]; if (!G[2].length) { c[1] += c[2]; c[2] = 0; } if (!G[1].length) { c[0] += c[1]; c[1] = 0; }
    var parts = [[G[0], c[0]]]; if (c[1]) parts.push([G[1], c[1]]); if (c[2]) parts.push([G[2], c[2]]);
    return mix(de.id, parts);
  }

  /* ---------- đề chặng, đề cả chủ đề ---------- */
  function lessonsOf(subj) { return subj === 'toan' ? CHAPTERS.filter(function (c) { return !c.review; }).flatMap(function (c) { return c.lessons.map(function (l) { return l.id; }); }) : allWeeks().map(function (w) { return w.id; }); }
  function thuocList(subj) {   /* bài đã thuộc theo thứ tự thời gian thuộc */
    var L = [], seen = {};
    ext().forEach(function (e) { var m = /^ml\|((t|w)\d+)\|k$/.exec(e.key || ''); if (!m || seen[m[1]] || e.void || !REG[m[1]] || REG[m[1]].subj !== subj) return; seen[m[1]] = 1; L.push({ id: m[1], t: e.t }); });
    lessonsOf(subj).forEach(function (id) { if (!seen[id] && REG[id] && thuoc(id)) { seen[id] = 1; L.push({ id: id, t: 9e15 }); } });
    return L.sort(function (a, b) { return a.t - b.t; }).map(function (x) { return x.id; });
  }
  function deList(subj) {
    var T = thuocList(subj), out = [], p = subj === 'toan' ? 't' : 'w', th = {};
    T.forEach(function (id) { th[id] = 1; });
    for (var i = 0; i + 3 <= T.length; i += 3) out.push({ id: p + 'dc' + (i / 3 + 1), ids: T.slice(i, i + 3), kind: 'c', title: 'Đề chặng ' + (i / 3 + 1) });
    if (subj === 'toan') CHAPTERS.forEach(function (c) { if (c.review) return; var ids = c.lessons.map(function (l) { return l.id; }); if (ids.every(function (id) { return th[id]; })) out.push({ id: 'tdz' + c.no, ids: ids, kind: 'z', title: 'Đề cả chủ đề ' + c.no + ': ' + c.title }); });
    else UNITS.forEach(function (u) { if (u.review) return; var ids = u.weeks.map(function (w) { return w.id; }); if (ids.every(function (id) { return th[id]; })) out.push({ id: 'wdz' + u.id, ids: ids, kind: 'z', title: 'Đề cả chủ điểm: ' + u.title }); });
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
    CHAPTERS.forEach(function (c) { if (!c.review) mk('tdz' + c.no, 'toan', 'Đề cả chủ đề ' + c.no + ': ' + c.title); });
    UNITS.forEach(function (u) { if (!u.review) mk('wdz' + u.id, 'tv', 'Đề cả chủ điểm: ' + u.title); });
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
    if (!ok || r.mpre) return out;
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
  function cupLine() { var R = window.THIDUA && THIDUA.subRule ? THIDUA.subRule(KID2) : null; return R && R.on ? '<div class="bb-l">🏆 ' + R.day + '</div>' : ''; }
  function xuBox(list, note) {
    if (list && list.length) { var tot = list.reduce(function (a, e) { return a + e[1]; }, 0); return '<div class="bank-box"><div class="bb-big">🪙 +' + tot + ' xu</div>' + list.map(function (e) { return '<div class="bb-l">' + esc(e[0]) + ' <b>+' + e[1] + '</b></div>'; }).join('') + cupLine() + '<div class="bb-s">Vào 🐾 Nuôi thú để cho thú ăn, rèn đồ nhé.</div></div>'; }
    return '<div class="bank-box off">' + (note ? '<div class="bb-l">' + note + '</div>' : '') + cupLine() + '</div>';
  }

  /* ---------- giao diện ---------- */
  var CSS = '.mh-sum{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}.mh-sum .pill{background:#fff;border-radius:999px;padding:8px 14px;font-weight:800;font-size:18px;box-shadow:0 1px 0 rgba(0,0,0,.06)}' +
    '.mh-sum .pill.ok{background:#D3F9D8;color:#1B5E20}.mh-lad{display:grid;gap:12px;margin:0 0 16px}' +
    '.mh-r{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:#fff;border:3px solid #E9ECEF;border-radius:20px;padding:14px 16px;min-height:76px;font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}' +
    '.mh-r .ic{flex:0 0 52px;height:52px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:24px;background:#F1F3F5}' +
    '.mh-r .tx{flex:1;min-width:0}.mh-r .tx b{display:block;font-size:20px}.mh-r .tx small{display:block;font-size:15px;opacity:.75;margin-top:2px}' +
    '.mh-r .xu{flex:0 0 auto;font-weight:900;font-size:17px;text-align:right;max-width:44%}' +
    '.mh-r.open{border-color:#FFC078;box-shadow:0 4px 0 #FFD8A8}.mh-r.open .ic{background:#FFE8CC}.mh-r.done{border-color:#B2F2BB}.mh-r.done .ic{background:#D3F9D8;color:#2B8A3E}' +
    '.mh-r.lock{cursor:default;background:#F8F9FA;color:#868E96}.mh-r.k.open{border-color:#74C0FC;box-shadow:0 4px 0 #A5D8FF}.mh-r.k.open .ic{background:#D0EBFF}' +
    '.mh-note{font-size:15px;opacity:.75;line-height:1.5;margin:6px 2px 0}.mh-soon{font-size:15px;opacity:.7;margin:-4px 4px 6px}' +
    '.mchip{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#FFF3BF;font-size:13px;font-weight:800;vertical-align:middle}.mchip.ok{background:#D3F9D8;color:#2B8A3E}' +
    '.de-panel{background:#fff;border-radius:20px;padding:14px 16px;margin:0 0 18px;border:3px dashed #FFC078}.de-panel h2{font-size:21px;margin:0 0 4px}.de-panel p{margin:2px 0 8px;font-size:15px;opacity:.8;line-height:1.45}' +
    '.de-panel .de-list{display:flex;flex-wrap:wrap;gap:10px}.de-panel .btn{min-height:48px;white-space:normal;text-align:left}' +
    '.st-lines{display:grid;gap:10px;margin:8px 0 12px;font-size:21px;line-height:1.9}.st-line{background:#F8F9FA;border-radius:14px;padding:6px 12px}' +
    '.sbox{display:inline-block;min-width:64px;min-height:44px;margin:0 4px;padding:0 8px;border:3px solid #ADB5BD;border-radius:12px;background:#fff;font:inherit;font-weight:900;font-size:22px;vertical-align:middle;cursor:pointer;touch-action:manipulation;color:inherit}' +
    '.sbox.cur{border-color:#FD7E14;box-shadow:0 0 0 3px #FFE8CC}.sbox.ok{border-color:#40C057;background:#EBFBEE}.sbox.no{border-color:#FA5252;background:#FFF5F5}' +
    '.st-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:420px;margin:0 auto}.st-keys .btn{min-width:0;padding-left:0;padding-right:0;min-height:56px;font-size:24px;font-weight:900}' +
    '@media (max-width:520px){.mh-r{gap:4px 10px;padding:12px;flex-wrap:wrap}.mh-r .xu{flex-basis:100%;max-width:none;text-align:left;padding-left:54px}.mh-r .xu small{display:inline!important;margin-left:6px}.mh-r .ic{flex-basis:44px;height:44px;font-size:20px}.mh-r .tx b{font-size:18px}.mh-r .xu{font-size:15px}.st-lines{font-size:19px}.sbox{min-width:54px}}';
  function css() { if (document.getElementById('muc-css')) return; var s = document.createElement('style'); s.id = 'muc-css'; s.textContent = CSS; document.head.appendChild(s); }
  function xuTxt(id, lv) {
    var M = ML(); if (passed(id, lv)) return lv === 1 && legacy1(id) && !has(key(id, 1)) ? '✓ Đã qua từ trước' : '✓ Đã qua';
    if (!unlocked(id, lv)) return lv === 1 ? '🔒 Xem bài giảng trước' : '🔒 Qua mức trên để mở';
    return lv === 'k' ? '+' + M.kt + ' 🪙 · ✓ thuộc' : '+' + M.lv[lv - 1] + ' 🪙 <small style="display:block;font-size:13px;opacity:.75">10/10 thêm +' + M.full + '</small>';
  }
  function renderHub() {
    css(); var id = view.t, t = REG[id], L = levels(id), lect = lectureFor(id), M = ML(), th = thuoc(id);
    $app.className = 'app s-' + t.subj;
    var title = (t.b ? 'Bài ' + t.b + '. ' : t.tuan ? 'Tuần ' + t.tuan + '. ' : '') + (t.title.replace(/^Tuần \d+ · /, '') || '');
    var rungs = L.map(function (lv) {
      var p = passed(id, lv), u = unlocked(id, lv), cls = 'mh-r' + (lv === 'k' ? ' k' : '') + (p ? ' done' : u ? ' open' : ' lock');
      return '<button class="' + cls + '" data-act="mucgo" data-t="' + id + '" data-l="' + lv + '"' + (u ? '' : ' disabled aria-disabled="true"') + '><span class="ic">' + (p ? '✓' : LV_IC[lv]) + '</span><span class="tx"><b>' + LV_NAME[lv] + '</b><small>' + LV_SUB[lv] + (p ? ' · làm lại để luyện thêm' : '') + '</small></span><span class="xu">' + xuTxt(id, lv) + '</span></button>';
    }).join('');
    var soon = L.length < 4 ? '<p class="mh-soon">Mức ' + [2, 3].filter(function (x) { return L.indexOf(x) < 0; }).join(', ') + ' của bài này đang soạn, con làm Mức 1 rồi Kiểm tra bài nhé.</p>' : '';
    $app.innerHTML = '<div class="pagehead"><button class="icon-btn" data-act="back-learn" aria-label="Quay lại">' + UI.back + '</button><h1 style="font-size:26px">' + esc(title) + '</h1></div>' +
      '<div class="mh-sum"><span class="pill">🪙 Bài này: ' + got(id) + ' / ' + lessonMax(id) + ' xu</span><span class="pill' + (th ? ' ok' : '') + '">' + (th ? '✓ Con đã thuộc bài' : '📌 Chưa thuộc bài') + '</span></div>' +
      (lect ? '<div class="actions" style="justify-content:flex-start;margin:0 0 14px"><button class="btn' + (passed(id, 1) ? '' : ' primary') + '" data-act="mucgiang" data-t="' + id + '">📖 ' + (passed(id, 1) ? 'Xem lại bài giảng' : 'Học bài giảng trước') + '</button></div>' : '') +
      '<div class="mh-lad">' + rungs + '</div>' + soon +
      '<p class="mh-note">Mỗi mức 10 câu, đúng từ ' + Math.round(M.pass * 10) + ' câu là qua và mở mức tiếp theo. Xu chỉ có ở lần đầu qua mỗi mức; làm lại để luyện thêm thì không có xu. Thuộc 3 bài thì mở một đề chặng 20 câu.</p>';
  }
  function dePanel(subj) {
    var M = ML(), D = deList(subj), src = subj === 'toan' ? 'toan' : 'tv', need = 3 - D.n % 3;
    var btns = D.list.filter(function (d) { return d.kind === 'c'; }).slice(-4).concat(D.list.filter(function (d) { return d.kind === 'z'; }).slice(-2)).map(function (d) {
      var sub = d.kind === 'c' ? d.ids.map(function (id) { var t = REG[id]; return t.b ? 'Bài ' + t.b : 'Tuần ' + (t.title.match(/Tuần (\d+)/) || [0, ''])[1]; }).join(', ') : d.ids.length + ' bài';
      return '<button class="btn" data-act="mucde" data-t="' + d.id + '">🏁 ' + esc(d.title) + ' <small style="opacity:.7">· ' + esc(sub) + '</small></button>'; }).join('');
    return '<section class="de-panel"><h2>🏁 Đề chặng · 20 câu</h2><p>Đúng từ ' + M.de[0] + '/20: +' + M.de[1] + ' 🪙 · từ ' + M.de2[0] + '/20 thêm +' + M.de2[1] + ' 🪙. ' + deLeftTxt(src) + '.<br>Con đã thuộc ' + D.n + ' bài' + (D.n ? '' : ' (làm đạt Kiểm tra bài là thuộc)') + ' · thuộc thêm ' + need + ' bài nữa để mở đề chặng mới.</p>' + (btns ? '<div class="de-list">' + btns + '</div>' : '') + '</section>';
  }
  function chips() {
    css(); document.querySelectorAll('#app .lesson[data-act="learn"][data-t], #app .tile[data-act="learn"][data-t]').forEach(function (b) {
      var id = b.dataset.t; if (!isLesson(id) || b.querySelector('.mchip')) return; var L = levels(id), n = L.filter(function (lv) { return passed(id, lv); }).length, th = thuoc(id);
      var c = '<span class="mchip' + (th ? ' ok' : '') + '">' + (th ? '✓ Thuộc' : '🪜 ' + n + '/' + L.length) + '</span>', host = b.querySelector('.lt') || b.querySelector('.tile-title') || b;
      host.insertAdjacentHTML('beforeend', c);
    });
  }


  /* 📌 Bài hôm nay (anh chốt 21/12/2026): bài tuần này trên lớp chưa thuộc → bài cũ chưa thuộc (gần nhất trước) → đề chặng còn lượt → bài tuần sau → ôn bài thuộc lâu nhất.
     Tính theo tình trạng lúc đầu ngày (bài thuộc hôm nay vẫn coi là chưa thuộc) nên cả ngày không đổi và mọi máy giống nhau. */
  function dayStart() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(); }
  function thBefore(subj) {
    var t0 = dayStart(), m = {}, any = {};
    ext().forEach(function (e) { var x = /^ml\|((t|w)\d+)\|k$/.exec(e.key || ''); if (!x || e.void) return; any[x[1]] = 1; if (e.t < t0) m[x[1]] = 1; });
    lessonsOf(subj).forEach(function (id) { if (!any[id] && REG[id] && thuoc(id)) m[id] = 1; });
    return m;
  }
  var SUG = {};
  function sugCalc(s) {
    var th = thBefore(s), all = PERIODS.flatMap(function (p, i) { return perItems(s, i); }).filter(function (id) { return REG[id] && isLesson(id); }), W = weekIds(s).filter(isLesson);
    var last = W.length ? Math.max.apply(null, W.map(function (id) { return all.indexOf(id); })) : all.length - 1, up = all.slice(0, last + 1), no = function (id) { return !th[id]; }, r;
    if ((r = W.find(no))) return [r, 'Bài tuần này trên lớp'];
    if ((r = up.slice().reverse().find(no))) return [r, 'Bài cũ chưa thuộc'];
    var nb = Object.keys(th).filter(function (id) { return REG[id] && REG[id].subj === s; }).length, k = Math.floor(nb / 3), src = s === 'toan' ? 'toan' : 'tv', t0 = dayStart(), m = monday(new Date()).getTime(), used = 0;
    ext().forEach(function (e) { var kk = String(e.key || ''); if (kk.indexOf('ml|de|' + src + '|') === 0 && !/\|p$/.test(kk) && !e.void && e.t >= m && e.t < t0) used++; });
    var dk = (s === 'toan' ? 't' : 'w') + 'dc' + k; if (k > 0 && used < ML().deWeek && REG[dk]) return [dk, 'Đề chặng 20 câu'];
    if ((r = all.slice(last + 1).find(no))) return [r, 'Bài tuần sau, học trước'];
    var T = thuocList(s); if (T.length) return [T[0], 'Ôn bài đã thuộc từ lâu'];
    return [W[0] || all[0], 'Bài tuần này trên lớp'];
  }
  function sugGet(s) { var k = s + '|' + BANK.ymd(); if (!SUG[k]) SUG[k] = sugCalc(s); return SUG[k]; }
  function sugDone(s) {   /* xong bài hôm nay: lượt từ 10 câu, đúng từ 80%, ở bài chưa thuộc (lúc đầu ngày) hoặc đề */
    var td = BANK.ymd(), th = thBefore(s), rs = []; try { rs = viewDoc().rounds || []; } catch (e) { }
    return rs.some(function (r) { var t = REG[r[2]]; return r.length > 6 && t && t.subj === s && BANK.ymd(new Date(r[0])) === td && r[4] >= 10 && r[3] >= r[4] * ML().pass && (r[6] === 'd' || !th[r[2]]); });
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
      if (b.disabled !== !ok) b.disabled = !ok;
      var tx = ok ? '✅ Con đọc xong, trả lời 2 câu hỏi' : bottom && con ? '👆 Con bấm mở hết các bước ở trên nhé' : bottom ? '⏳ Con đọc kĩ thêm ' + left + ' giây nữa nhé' : '⬇️ Kéo xuống đọc hết bài giảng';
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
  function renderMucResult() {
    var r = round, S = r.summary, c = S.c, n = S.n, t = r.topic, M = ML(), id = r.id; $app.className = 'app s-' + t.subj;
    var ok = r.de ? c >= M.de[0] : c >= M.pass * n - 1e-9, wrong = r.results.filter(function (x) { return x && !x.ok; });
    var head = r.de ? (ok ? 'Đạt ' + r.de.title + '!' : 'Hoàn thành ' + r.de.title) : ok ? (r.lv === 'k' ? 'Con đã thuộc bài!' : 'Qua ' + LV_NAME[r.lv].split(' · ')[0] + '!') : 'Hoàn thành lượt học!';
    var note = '';
    if (!S.xu.length) {
      if (r.de) note = ok ? (r.deCap ? deLeftTxt(srcOf(t)) + '.' : 'Giỏi lắm!') : 'Cần đúng từ ' + M.de[0] + '/20 câu để nhận +' + M.de[1] + ' 🪙. Ôn lại các câu sai rồi thử lại nhé!';
      else if (r.mpre) note = 'Mức này con đã qua rồi. Làm lại để luyện thêm, không có xu nhé.';
      else note = 'Cần đúng từ ' + Math.round(M.pass * 10) + '/10 câu để qua mức và nhận +' + xuOf(r.lv) + ' 🪙. Thử lại nhé, con làm được!';
    }
    var nx = !r.de && isLesson(id) ? nextLv(id) : null, act = '';
    if (r.de) act = '<button class="btn primary" data-act="mucde" data-t="' + id + '">Làm đề mới</button><button class="btn" data-act="' + (t.subj === 'toan' ? 'toan' : 'tv') + '">Về môn học</button>';
    else if (ok && nx && !passed(id, nx) && unlocked(id, nx)) act = '<button class="btn primary" data-act="mucgo" data-t="' + id + '" data-l="' + nx + '">Lên ' + LV_NAME[nx] + ' ▶</button><button class="btn" data-act="learn" data-t="' + id + '">Về bài</button>';
    else act = '<button class="btn primary" data-act="mucgo" data-t="' + id + '" data-l="' + r.lv + '">Làm lại mức này</button><button class="btn" data-act="learn" data-t="' + id + '">Về bài</button>'
    if (!r.de && !ok && hasLect(id)) act += '<button class="btn" data-act="mucgiang" data-t="' + id + '">📖 Xem lại bài giảng</button>';
    var meo = ok && !r.de && !r.mpre && (r.lv === 2 || (r.lv === 'k' && levels(id).indexOf(2) < 0)) && typeof meoCo === 'function' && meoCo(id) ? '<div class="gi-meo" style="max-width:560px;margin:14px auto;text-align:center"><b>⚡ Mở khóa mẹo làm nhanh!</b>Con đã vững cách làm bình thường. Con mở bài giảng, kéo xuống cuối để xem mẹo nhé.<div class="actions" style="justify-content:center;margin-top:10px"><button class="btn" data-act="mucgiang" data-t="' + id + '">⚡ Xem mẹo</button></div></div>' : '';
    var sub = r.de ? r.de.title : lbl(REG[id]) + ' · ' + LV_NAME[r.lv];
    $app.innerHTML = '<section class="result"><p class="qtopic">' + subjName(t.subj) + ' · ' + esc(sub) + '</p><h1>' + esc(head) + '</h1>' +
      '<div class="res-top"><div style="width:140px;height:140px">' + mascot(ok ? 'happy' : 'think') + '</div><div class="score" aria-label="Đúng ' + c + ' trên ' + n + ' câu">' + c + '<small>/ ' + n + ' câu</small></div></div>' +
      xuBox(S.xu, note) + meo + '<div class="actions">' + act + '<button class="btn" data-act="home">Trang chủ</button></div>' +
      (wrong.length ? '<div class="review"><h2 style="font-size:26px;font-weight:800">Xem lại câu chưa đúng</h2>' + wrong.map(function (x) { return '<div class="rv"><div class="rq">' + (x.passage ? '<span class="muted">Bài “' + esc(x.passage) + '”: </span>' : '') + x.prompt + '</div><div class="ra">' + (window.LC_GOI_CON ? 'Con' : 'Em') + ' trả lời: ' + esc(x.yours || '—') + ' · Đáp án: <b>' + esc(x.right) + '</b></div><div class="rx">' + (x.explain || '') + '</div></div>'; }).join('') + '</div>' : '') + '</section>';
  }

  /* ---------- dạng câu mới: điền lời giải từng bước ('steps'), chạm các từ trong câu ('tap') ---------- */
  function stParts(q) { return q.lines.map(function (ln) { return String(ln).split(/(\{[^}]*\})/); }); }
  function stAns(q) { var a = []; q.lines.forEach(function (ln) { String(ln).replace(/\{([^}]*)\}/g, function (m, x) { a.push(String(x)); return m; }); }); return a; }
  function stHTML(q, st) {
    var A = stAns(q), done = st.answered, k = -1; st.sb = st.sb || A.map(function () { return ''; }); if (st.sc == null) st.sc = 0;
    var lines = stParts(q).map(function (ps) { return '<div class="st-line">' + ps.map(function (p) { if (!/^\{/.test(p)) return p; k++; var v = st.sb[k], c = 'sbox' + (done ? (v === A[k] ? ' ok' : ' no') : st.sc === k ? ' cur' : '');
      return '<button class="' + c + '" data-act="sbox" data-i="' + k + '" aria-label="Ô trống ' + (k + 1) + '" ' + (done ? 'disabled' : '') + '>' + (v || '&nbsp;') + '</button>'; }).join('') + '</div>'; }).join('');
    if (done) return '<div class="st-lines">' + lines + '</div>';
    var keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(function (x) { return '<button class="btn" data-act="skey" data-k="' + x + '">' + x + '</button>'; }).join('') + (q.comma ? '<button class="btn" data-act="skey" data-k=",">,</button>' : '') + '<button class="btn" data-act="skey" data-k="del" aria-label="Xóa">⌫</button><button class="btn" data-act="skey" data-k="nx" aria-label="Sang ô sau">▶</button>';
    return '<div class="st-lines">' + lines + '</div><div class="st-keys" role="group" aria-label="Bàn phím số">' + keys + '</div><p class="hint">Chạm vào ô trống rồi bấm số. Điền đủ các ô rồi bấm Kiểm tra.</p><div class="actions-row"><button class="btn primary" data-act="check" ' + (st.sb.every(function (v) { return v !== ''; }) ? '' : 'disabled') + '>Kiểm tra</button></div>';
  }
  function tapHTML(q, st) {
    var on2 = new Set(st.on || []), done = st.answered;
    return '<div class="sentence">' + q.tokens.map(function (w, i) { var c = 'tok'; if (on2.has(i)) c += ' on'; if (done) { if (q.correct.indexOf(i) >= 0) c += ' correct'; else if (on2.has(i)) c += ' wrong'; } return '<button class="' + c + '" data-act="tog" data-i="' + i + '" ' + (done ? 'disabled' : '') + '>' + esc(w) + '</button>'; }).join('') + '<span class="word">' + esc(q.end || '.') + '</span></div>' +
      (done ? '' : '<p class="hint">Chạm vào từ để chọn, chạm lần nữa để bỏ chọn.</p><div class="actions-row"><button class="btn primary" data-act="check" ' + ((st.on || []).length ? '' : 'disabled') + '>Kiểm tra</button></div>');
  }
  function onClick(e) {
    var b = e.target.closest('[data-act]'); if (!b) return; var a = b.dataset.act;
    if (a === 'mucgo') { var lv = b.dataset.l; startLv(b.dataset.t, lv === 'k' ? 'k' : +lv); return; }
    if (a === 'mucde') { startDe(b.dataset.t); return; }
    if (a === 'mucgate') { startGate(b.dataset.t); return; }
    if (a === 'mucgiang') { go({ name: 'learn', t: b.dataset.t, g: 1 }); return; }
    var st = round && round.state; if (!st || st.answered || view.name !== 'quiz') return; var q = curQ();
    if (a === 'sbox' && q.type === 'steps') { st.sc = +b.dataset.i; render(); return; }
    if (a === 'skey' && q.type === 'steps') { var k = b.dataset.k, A = stAns(q), v = st.sb[st.sc] || '';
      if (k === 'del') v = v.slice(0, -1); else if (k === 'nx') { st.sc = (st.sc + 1) % A.length; render(); return; } else if (v.length < 7) v = (v === '0' && k !== ',' ? '' : v) + k;
      st.sb[st.sc] = v; render(); }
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
    ok = function (it) { return it[0].replace('___', it[1]); }; bad = function (it) { return it[0].replace('___', pick(it.slice(2))); };
    opts = wr ? [bad(its[0]), ok(its[1]), ok(its[2])] : [ok(its[0]), bad(its[1]), bad(its[2])];
    var lb = typeof PAIR_LABEL === 'function' ? PAIR_LABEL(p) : p;
    return Q_choice({ prompt: 'Câu nào viết <b>' + (wr ? 'sai' : 'đúng') + '</b> chính tả? <small>(' + lb + ')</small>', correct: opts[0], wrong: opts.slice(1), layout: 'list', explain: 'Viết đúng:<br>' + its.map(function (it) { return it[0].replace('___', '<b>' + it[1] + '</b>'); }).join('<br>'), key: 'sp3' + (wr ? 's' : 'd') + its.map(function (x) { return x[0]; }).join('|') });
  }
  function init(app) {
    APP = app; if (!window.BANK || !BANK.ML) return; regDe(); document.addEventListener('click', onClick);
    var W = window, o = {};
    if (typeof W.g_spell === 'function') { var gs0 = W.g_spell; W.g_spell = function (pairs) { return on() ? spell3(pairs, gs0) : gs0(pairs); }; }
    ['suggestId', 'sugWhy', 'tcDone', 'finishRound', 'renderLearn', 'learnBack', 'startTopic', 'backTarget', 'renderResult', 'todayCards', 'renderChapter', 'renderTV', 'renderToan', 'starBoxHTML', 'answersHTML', 'evaluate', 'correctLabel', 'isAnswered'].forEach(function (f) { o[f] = W[f]; });
    W.suggestId = function (s) { if (!on()) return o.suggestId(s); try { return sugGet(s)[0]; } catch (e) { console.warn(e); return o.suggestId(s); } };
    W.sugWhy = function (s, id) { if (!on()) return o.sugWhy(s, id); var g = sugGet(s); return g[0] === id ? g[1] : o.sugWhy(s, id); };
    W.tcDone = function (s) { if (!on()) return o.tcDone(s); try { return sugDone(s); } catch (e) { return o.tcDone(s); } };
    W.finishRound = function () { if (round && round.gate) return gateDone(); return o.finishRound.apply(this, arguments); };
    W.renderLearn = function () { if (on() && isLesson(view.t) && !view.g) return renderHub(); if (on() && isLesson(view.t) && view.g) { var r0 = o.renderLearn(); lectGate(); return r0; } return o.renderLearn(); };
    W.learnBack = function () { if (on() && view.g && isLesson(view.t)) return { name: 'learn', t: view.t }; return o.learnBack(); };
    W.startTopic = function (id) { if (on() && isLesson(id) && !seenG(id)) return go({ name: 'learn', t: id, g: 1 }); if (on() && isLesson(id)) return startLv(id, nextLv(id)); if (on() && isDe(id)) return startDe(id); return o.startTopic(id); };
    W.backTarget = function () { if (on() && round && !round.test && round.lv) { if (round.de) return { name: round.topic.subj === 'toan' ? 'toan' : 'tv' }; return { name: 'learn', t: round.id }; } return o.backTarget(); };
    W.renderResult = function () { if (round && round.summary && round.summary.xu) return renderMucResult(); return o.renderResult(); };
    W.todayCards = function (nm) { var h = o.todayCards(nm); if (!on()) return h; return h.replace(/data-act="start" data-t="((t|w)\d+)">[^<]*/g, function (m, id) { if (!seenG(id)) return 'data-act="mucgiang" data-t="' + id + '">📖 Xem bài giảng trước'; return 'data-act="learn" data-t="' + id + '">▶ Vào bài · ' + (thuoc(id) ? '✓ đã thuộc' : esc(LV_NAME[nextLv(id)].split(' · ')[0])); }).replace(/data-act="learn" data-t="((t|w)\d+)">/g, function (m, id) { return seenG(id) ? m : 'data-act="mucgiang" data-t="' + id + '">'; }); };
    W.renderChapter = function () { o.renderChapter(); if (!on()) return; chips(); var c = CHAPTERS.find(function (x) { return x.no === view.c; }); if (!c || c.review) return;
      var ids = c.lessons.map(function (l) { return l.id; }), n = ids.filter(thuoc).length, band = $app.querySelector('.chap-band');
      var h = n === ids.length ? '<section class="de-panel"><h2>🏁 Đề cả chủ đề · 20 câu</h2><p>Con đã thuộc hết ' + n + ' bài. ' + deLeftTxt('toan') + '.</p><div class="de-list"><button class="btn primary" data-act="mucde" data-t="tdz' + c.no + '">🏁 Làm đề cả chủ đề</button></div></section>' : '<section class="de-panel"><h2>🏁 Đề cả chủ đề</h2><p>Thuộc hết ' + ids.length + ' bài để mở đề 20 câu (đã thuộc ' + n + '/' + ids.length + '). Nút “Luyện cả chủ đề” để luyện thêm, không có xu.</p></section>';
      if (band) band.insertAdjacentHTML('afterend', h); };
    W.renderTV = function () { o.renderTV(); if (!on()) return; chips(); var ph = $app.querySelector('.nx-band') || $app.querySelector('.pagehead'); if (ph) ph.insertAdjacentHTML('afterend', dePanel('tv')); };
    if (o.renderToan) W.renderToan = function () { o.renderToan(); if (!on()) return; chips(); var ph = $app.querySelector('.nx-band') || $app.querySelector('.pagehead'); if (ph) ph.insertAdjacentHTML('afterend', dePanel('toan')); };
    W.starBoxHTML = function (list, note) { if (on() && round && (view.name === 'result' || view.name === 'tresult')) { if (round.test) return xuBox(round.mlXu || [], round.mlXu && round.mlXu.length ? '' : 'Bài kiểm tra 30 câu theo giai đoạn: lần đầu đúng từ ' + ML().ky[0] + ' câu được +' + ML().ky[1] + ' 🪙.'); return xuBox([], 'Phần này để luyện thêm, không có xu. Xu có ở các mức của từng bài.'); } return o.starBoxHTML(list, note); };
    W.answersHTML = function (q, st) { if (q.type === 'steps') return stHTML(q, st); if (q.type === 'tap') return tapHTML(q, st); return o.answersHTML(q, st); };
    W.evaluate = function (q, st) { q = q || curQ(); st = st || round.state;
      if (q.type === 'steps') { var A = stAns(q), sb = st.sb || []; return [A.every(function (x, i) { return String(sb[i]) === x; }), sb.join(' · ')]; }
      if (q.type === 'tap') { var a = (st.on || []).slice().sort(function (x, y) { return x - y; }).join(), b2 = q.correct.slice().sort(function (x, y) { return x - y; }).join(); return [a === b2, (st.on || []).slice().sort(function (x, y) { return x - y; }).map(function (i) { return q.tokens[i]; }).join(', ') || '(chưa chọn)']; }
      return o.evaluate(q, st); };
    W.correctLabel = function (q) { if (q.type === 'steps') return stAns(q).join(' · '); if (q.type === 'tap') return q.correct.map(function (i) { return q.tokens[i]; }).join(', '); return o.correctLabel(q); };
    if (o.isAnswered) W.isAnswered = function (q, st) { if (q.type === 'steps') return !!(st && st.sb && st.sb.every(function (v) { return v !== ''; })); if (q.type === 'tap') return !!(st && st.on && st.on.length); return o.isAnswered(q, st); };
  }
  /* trang gọi sau khi chấm xong một lượt / bài kiểm tra; trả về danh sách xu đã ghi (rỗng nếu luật cũ) */
  function finish(r, c, n) { if (!on()) return null; var xu = r.lv ? award(r, c, n) : []; return xu; }
  function finishTest(T, c, n) { if (!on()) return null; return testAward(T, c, n); }
  window.MUC = { init: init, on: on, finish: finish, finishTest: finishTest, levels: levels, passed: passed, thuoc: thuoc, deList: deList, deUsed: deUsed, build: build, deBuild: deBuild, sug: sugCalc };
})();
