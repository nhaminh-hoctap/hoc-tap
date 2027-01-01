/* ============================================================
   THI ĐUA: Đấu trường tuần · Linh vật lớn lên · Khiên giữ chuỗi
   - Mỗi bé được chấm theo MỤC TIÊU RIÊNG của mình (tối đa 15 điểm/ngày, 105 điểm/tuần)
   - Tuần chốt vào hết Chủ nhật; trang chính tự chốt khi mở vào tuần sau:
       ghi league/<thứ Hai>, trao cúp (+30 sao) cho bé thắng, +1 khiên cho bé đạt từ 75 điểm
   - Học được xu 🪙 (năng lượng từ các ngày học); xu mua thức ăn trong 🐾 Nuôi thú, cho ăn thì linh vật lớn
   ============================================================ */
(function () {
  'use strict';
  if (window.THIDUA) return;
  var START = '2026-11-16', CUP = 30, WIN_MIN = 50, SHIELD_MIN = 75, SHIELD_MAX = 2, NEWW = 5;
  /* 27/12/2026 anh chốt: từ tuần 28/12 Đấu trường tuần không thưởng sao, chỉ thưởng xu; tuần trước đó vẫn trao như cũ. Kết quả vô địch, làm tốt vẫn ghi để hiện và tính huy hiệu. */
  var CUP_END = '2026-12-28'; function cupSao(wk) { return wk < CUP_END; }
  var GOOD = 15, GOOD_MIN = 60; // bé không vô địch nhưng đạt từ 60 điểm: +15 sao
  var KIDS = (window.BANK && BANK.KIDS ? BANK.KIDS.map(function (k) { return k.id; }) : ['anhphong', 'thanhnghi']);
  /* 🧑 người lớn (bố mẹ chốt 12/12/2026): Đấu trường tuần RIÊNG. Xếp hạng, xu hạng, rương hạng, tiến bộ nhất, mục tiêu cả nhóm chỉ so trong cùng nhóm
     (các bé với nhau, người lớn với nhau). Mục tiêu cả nhóm của người lớn tính theo tỷ lệ số người (teamMinOf). */
  function isNL(k) { try { return !!(window.BANK && BANK.nl && BANK.nl(k)); } catch (e) { return false; } }
  function isBM(k) { try { return !!(window.BANK && BANK.bm && BANK.bm(k)); } catch (e) { return false; } }   /* nhóm thi đua: Bá Chương học như người lớn (isNL) nhưng đua với các bạn nhỏ */
  function grpOf(k) { var a = isBM(k); return KIDS.filter(function (x) { return isBM(x) === a; }); }
  /* 🤝 bố mẹ chốt 13/12/2026: từ tuần 14/12 mục tiêu chung của nhóm các bé tính theo số bạn đang học (400 điểm cho 7 bạn, không quá 400):
     tuần đang chạy đếm bạn không nghỉ ngơi; tuần đã chốt đếm bạn có điểm trong tuần (nên số đã chốt không đổi về sau). Tuần trước 14/12 giữ 400. */
  var TEAM_FROM = '2026-12-14', TEAM_BASE = 7;
  /* 🎯 anh chốt 15/12/2026: từ tuần 14/12 bỏ mục tiêu tổng cả nhóm; mỗi bạn (cả người lớn) được trên 70 điểm cúp một tuần (từ 71) thì +30 xu. Tuần trước 14/12 giữ luật cũ. */
  var PASS_FROM = '2026-12-14', PASS_MIN = 71, PASS_XU = 30;
  function teamMinOf(G, w, sc) { var nk = KIDS.filter(function (x) { return !isNL(x); }).length || 1; if (isNL(G[0])) return Math.round(XU.teamMin * G.length / nk);
    if (!w || w < TEAM_FROM) return XU.teamMin;
    var n = addD(w, 6) < today() ? G.filter(function (k) { return (+(sc || {})[k] || 0) > 0; }).length : G.filter(function (k) { return !(window.BANK && BANK.resting && BANK.resting(k)); }).length;
    return Math.min(XU.teamMin, Math.max(1, Math.round(XU.teamMin * n / TEAM_BASE))); }
  function appOf(kid) { var k = window.BANK && BANK.kid(kid); return k ? k.app || null : null; }
  /* 17/12/2026 anh chốt: bé cấp 1 (lớp 1–5) Luyện thêm 30 câu, đạt từ 27/30; cấp 2 vẫn 50 câu, đạt từ 45/50 */
  function isC1(kid) { var a = appOf(kid); return a === 'lop1' || a === 'lop2' || a === 'lop3' || a === 'lop5'; }
  function prT(kid) { return isC1(kid) ? '27/30' : '45/50'; }
  /* 17/12/2026 anh chốt: bài Luyện thêm đúng dưới 50% không tính là đã làm (không vào cúp, xu, rương, báo cáo), vẫn lưu trong lịch sử. LOW_FROM: ngày bắt đầu (đặt lại đúng ngày lên trang thật) */
  var LOW_FROM = '2026-12-17';
  /* 22/12/2026 anh chốt: bấm bừa (trung bình dưới 3 giây một câu mà đúng dưới 70%) cũng không tính. Khớp FAST_FROM ở tuvung.html */
  var FAST_FROM = '2026-12-22';
  function prLow(e) { return !!e && e.type !== 'ls' && e.type !== 'ng' && e.type !== 'nh' && e.total > 0 && !!e.t && dayOf(e.t) >= LOW_FROM && ((+e.score || 0) * 2 < e.total || dayOf(e.t) >= FAST_FROM && e.done >= e.total && (+e.dur || 0) > 0 && e.dur < 3 * e.total && e.score < 0.7 * e.total); }
  /* các ứng dụng Toán/TV cùng kiểu Vở Vui (lớp 2, lớp 3…): [tên tài liệu trên kho, khoá lưu trên máy] */
  var L2F = (window.BANK && BANK.PROG) || { lop1: ['lop1', 'vovui-lop1-sync-v4'], lop2: ['sync', 'vovui-lop2-sync-v4'], lop3: ['lop3', 'vovui-lop3-sync-v4'], 'lop3-su': ['lop3-su', 'vovui-lop3-su-sync-v4'], lop5: ['lop5', 'vovui-lop5-sync-v4'], lop7: ['lop7', 'vovui-lop7-sync-v4'] };   // danh mục chung ở bank.js (BANK.PROG, 16/12/2026)
  /* chỗ lưu tiến độ của bé: thường trùng tên ứng dụng; bé dùng chung ứng dụng với bạn khác thì có store riêng (Su: 'lop3-su', 12/12/2026) */
  function lxOf(kid) { var k = window.BANK && BANK.kid(kid); return k ? k.store || k.app || null : null; }
  /* 📐 Lớp 6: Thanh Nghị lưu ở tien-do/hoc-sinh (n.l6); bạn lớp 6 khác có store riêng (Zin: tien-do/lop6-zin, khoá máy vo-on-luyen-lop6-zin-v1), 13/12/2026 */
  var L6S = (window.BANK && BANK.PROG6) || (window.BANK && BANK.KIDS ? BANK.KIDS : []).filter(function (k) { return k.app === 'lop6' && k.store; }).map(function (k) { return k.store; });
  function l6Of(kid, n) { n = n || D; if (!n) return null; var a = lxOf(kid); return a === 'lop6' ? n.l6 : (n.l6x || {})[a] || null; }
  function vvDoc(kid, n) { var a = lxOf(kid); return L2F[a] ? (n || D).lx[a] : null; }
  /* tên môn chính theo bé: 0 ngắn, 1 vừa, 2 dài (bạn chưa có ứng dụng lớp: tạm tính theo 4 việc tiếng Anh) */
  function subN(kid, f) { var a = appOf(kid); if (a === 'lop7') return ['Toán/Văn', 'Toán/Ngữ văn', 'Toán và Ngữ văn lớp 7'][f]; if (a === 'lop3' || a === 'lop1' || a === 'lop5') return ['Toán/TV', 'Toán/Tiếng Việt', 'Toán và Tiếng Việt lớp ' + a.slice(3)][f]; if (a === 'lop2') return ['Toán/TV', 'Toán/Tiếng Việt', 'Toán và Tiếng Việt lớp 2'][f]; if (a === 'lop6') return ['Toán/Văn', 'Toán/Ngữ văn', 'Toán và Ngữ văn lớp 6'][f]; return ['4 việc tiếng Anh', 'đủ 4 việc tiếng Anh', 'đủ 4 việc tiếng Anh'][f]; }
  function subIc(kid) { var a = appOf(kid); return a === 'lop1' || a === 'lop2' || a === 'lop3' || a === 'lop5' ? '🧮' : a === 'lop7' ? '📐' : a === 'lop6' ? '📐' : '📘'; }
  function famOf(kid) { return !window.BANK || !BANK.fam || BANK.fam(kid); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parse(s) { var a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2]); }
  function addD(s, n) { var d = parse(s); d.setDate(d.getDate() + n); return ymd(d); }
  function monday(s) { var d = parse(s), w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return ymd(d); }
  function today() { return ymd(new Date()); }
  function dm(s) { var d = parse(s); return d.getDate() + '/' + (d.getMonth() + 1); }
  function dayOf(t) { return ymd(new Date(t)); }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  var dayDone = function (r) { return !!(r && (r.done || (r.newDone && r.reviewDone))); };

  /* Rương báu: đủ số từ mới trong ngày (5; Hưng lớp 1: 3) + ôn tập + 2 bài luyện thêm trọn vẹn + 1 bài luyện nghe trọn vẹn (06/12/2026: bài nói đổi thành bài nghe) */
  function newN(kid) { var b = window.BANK && BANK.kid(kid); return (b && b.nw) || NEWW; }   // số từ mới mỗi ngày (Hưng 3, các bạn khác 5)
  function mnPer(kid) { var S = lsGet('mamnon-v1-' + kid, null), q = lsGet('portal_tumoi', {})[kid]; if (q && +q.t > (+(S || {}).perAt || 0)) return +q.n; return (S && +S.per) || 2; }   // 🌷 Sam, Soo: số từ tiếng Anh mới mỗi ngày (2 hoặc 5, chọn ở nút 📘 trang của bé, 15/12/2026)
  function chestCheck(r, plog, k, kid) {
    var base = kid ? ((D && D.per && +D.per[kid]) || newN(kid)) : NEWW;   /* 🧑 người lớn tự chọn 5 hay 10 từ mới/ngày (14/12/2026); 15/12/2026: mọi bạn tự chọn ở nút 📘 cạnh Quà hôm nay */
    var lg = (plog || []).filter(function (e) { return e && e.t && dayOf(e.t) === k && e.total > 0 && e.done >= e.total && !prLow(e); });
    /* từ mới chỉ tính khi bé học xong cả bước kiểm tra từ mới (có dấu newDone), mở ra học chưa tính */
    var nd = !!(r && (r.newDone || r.done)), nw = nd ? (r.new || []).length : 0, part = !nd && !!(r && r.new && r.new.length), rv = !!(r && (r.reviewDone || r.done));
    var pr = lg.filter(function (e) { return e.type !== 'ls'; }).length, ls = lg.filter(function (e) { return e.type === 'ls'; }).length;
    /* bố mẹ chốt 23/11/2026: tính theo số từ mới được giao hôm nay (học xong bài từ mới là xong phần này) */
    var need = nd ? (nw || base) : ((r && r.new && r.new.length) || base); if (nd) nw = Math.max(nw, need);
    var o = { nw: nw, part: part, rv: rv, pr: pr, ls: ls, need: need, ok: nd && rv && pr >= 2 && ls >= 1 };
    if (kid && isNL(kid) && k >= NL2_FROM) {   /* 🧑 người lớn từ 13/12/2026: buổi học = từ mới + ôn tập + 1 bài ngữ pháp + 1 bài nghe; rương = buổi học + 1 bài Luyện thêm */
      o.ng = lg.filter(function (e) { return e.type === 'ng'; }).length; o.nh = lg.filter(function (e) { return e.type === 'nh'; }).length;
      o.pr = lg.filter(function (e) { return e.type !== 'ls' && e.type !== 'ng' && e.type !== 'nh'; }).length; o.busy = !!(r && r.busy);
      o.buoi = nd && rv && o.ng >= 1 && o.nh >= 1; o.ok = o.buoi && o.pr >= 1; o.nl2 = true;
    }
    return o;
  }
  var NL2_FROM = '2026-12-13';
  function nlDay(kid, k) { return chestCheck(D.vd[kid][k], D.pl[kid], k, kid); }
  function nlBusyOk(kid, k) { if (!isNL(kid) || k < NL2_FROM || cupN5(kid, k)) return false; var c = nlDay(kid, k); return !c.buoi && c.busy && dayDone(D.vd[kid][k]); }   /* 😮‍💨 Hôm nay bận: ôn tập + 5 từ mới → +8 xu, giữ chuỗi, không có rương */

  /* 26/12/2026: vẽ trang của bé, trang chủ gọi điểm ngày, điểm môn, thú của từng bạn hàng chục lần. Trong một lần vẽ (THIDUA.gop) mỗi thứ chỉ tính một lần; ngoài lúc vẽ thì tính như cũ. */
  var MB = null;
  function nho(k, f) { if (!MB) return f(); return k in MB ? MB[k] : (MB[k] = f()); }
  function gop(f) { if (MB) return f(); MB = {}; try { return f(); } finally { MB = null; } }

  /* ---------- đọc dữ liệu ---------- */
  var D = null, AT = 0, LOADING = null, subs = [], WORDS = null, RD_BAD = 0, RETRY_N = 0;   // RD_BAD: số lần đọc lỗi hoặc chỉ có bản cũ trong bộ nhớ máy (sửa 0064)
  async function readDoc(db, path) {
    try {
      var sn = await db.doc(path).get(); if (sn.metadata && sn.metadata.fromCache) RD_BAD++; if (!sn.exists) return null; var x = sn.data() || {};
      if (typeof x.json === 'string') return JSON.parse(x.json);
      if (typeof x.v === 'string') return JSON.parse(x.v);
      if (x.c) { var s = ''; for (var i = 0; i < x.c; i++) { var p = await db.doc(path + '~' + i).get(); s += (p.exists ? (p.data() || {}).p : '') || ''; } return JSON.parse(s); }
      return x;
    } catch (e) { RD_BAD++; return null; }
  }
  /* 16/12/2026 (Đợt 1 tối ưu lượt đọc): giữ kết quả đọc kho 5 phút qua các lần tải lại trang (về trang chủ),
     để mỗi lần về không đọc lại ~85 tài liệu. Phần bé vừa học trên máy này vẫn hiện ngay nhờ mergeLocal;
     ghi vào thú cưng, khiên, bảng tuần, nghỉ ngơi thì claude-shim.js xoá bản giữ này. Bản giữ không dùng để chốt tuần, báo tụt. */
  var TDC = 'td_raw_v1', TDC_MS = 300000;
  function rawGet(nj, uid) {
    try { var c = JSON.parse(sessionStorage.getItem(TDC) || 'null'); if (!c || c.nj !== nj || c.uid !== uid || !(Date.now() - c.t < TDC_MS) || !Array.isArray(c.R)) return null; return c; } catch (e) { return null; }
  }
  function rawSave(R, nj, uid, lq) {
    try { var C = R.slice(0, nj); if (lq >= 0) C[lq] = C[lq] ? C[lq].docs.map(function (d) { return d.data(); }) : null; sessionStorage.setItem(TDC, JSON.stringify({ t: Date.now(), nj: nj, uid: uid, R: C })); } catch (e) { try { sessionStorage.removeItem(TDC); } catch (e2) { } }
  }
  async function load(force, gan) {   /* gan (31/12/2026): vào Nuôi thú ngay sau khi trang chính vừa đọc kho thì dùng bản giữ dưới 5 phút, khỏi đọc lại ~85 tài liệu */
    if (D && !force && Date.now() - AT < 20000) return D;
    if (LOADING) return LOADING;
    var first = (!D || gan) && !force;
    LOADING = (async function () {
      await BANK.ready; var db = BANK.db; var bad0 = RD_BAD, cached = false, lq = -1, uid = 'gia-dinh';
      var per = ['sync/vocab_daily_v1.', 'sync/vocab_practice_log_v1.', 'sync/vocab_shield_v1.', 'thu-cung/'], jobs = [];
      /* uid: cả nhà dùng chung một tài khoản trên trang thật */
      if (db) try { var us = window.claude && claude.use && await claude.use('user'); var u2 = us && await us.id(); if (u2) uid = u2; } catch (e) { }
      var nj = db ? KIDS.length * 4 + 3 + Object.keys(L2F).filter(function (a) { return a !== 'lop2'; }).length + L6S.length + (BANK.REST ? 1 : 0) : 0;
      var CR = db && first ? rawGet(nj, uid) : null;
      if (CR) {   /* dùng bản giữ: không đọc kho */
        cached = true; lq = KIDS.length * 4 + 2;
        jobs = CR.R.map(function (x, i) { return i === lq ? (x ? { metadata: { fromCache: false }, docs: x.map(function (v) { return { data: function () { return v; } }; }) } : null) : x; });
      } else if (db) {
        KIDS.forEach(function (k) { per.forEach(function (p) { jobs.push(readDoc(db, p + k)); }); });
        lq = jobs.length + 2;
        jobs.push(readDoc(db, 'data/users/' + uid + '/sync'), readDoc(db, 'tien-do/hoc-sinh'), db.collection('league').get().catch(function () { return null; }));
        Object.keys(L2F).forEach(function (a) { if (a !== 'lop2') jobs.push(readDoc(db, 'data/users/' + uid + '/' + L2F[a][0])); });
        L6S.forEach(function (a) { jobs.push(readDoc(db, 'tien-do/' + a)); });
      }
      var ngIx = -1; if (db && BANK.REST) { ngIx = nj - 1; if (!cached) jobs.push(readDoc(db, BANK.REST.doc)); }   /* 😴 trạng thái nghỉ ngơi (12/12/2026) */
      jobs.push(WORDS || fetch('words.json').then(function (r) { return r.json(); }).catch(function () { return null; }));
      var R = await Promise.all(jobs), W = R[R.length - 1];
      if (db && !cached && RD_BAD === bad0 && R.length === nj + 1) rawSave(R, nj, uid, lq);
      if (W) WORDS = W;
      var lg = {}, n = { vd: {}, per: {}, pat: {}, pl: {}, sh: {}, tc: {}, l2: null, l6: null, l6x: {}, lx: {}, lg: lg };
      KIDS.forEach(function (k, i) { var o = i * 4; n.vd[k] = (db && R[o] && R[o].days) || {}; n.per[k] = (db && R[o] && R[o].per) || 0; n.pat[k] = (db && R[o] && +R[o].perAt) || 0; n.pl[k] = (db && R[o + 1]) || []; n.sh[k] = (db && R[o + 2]) || {}; n.tc[k] = (db && R[o + 3]) || null; });
      if (db) { var z = KIDS.length * 4; n.l2 = R[z]; n.l6 = R[z + 1]; if (!R[z + 2] || (R[z + 2].metadata && R[z + 2].metadata.fromCache)) RD_BAD++; if (R[z + 2]) R[z + 2].docs.forEach(function (d) { var x = d.data(); if (x && x.wk) lg[x.wk] = x; });
        var z6 = z + 3 + Object.keys(L2F).filter(function (a) { return a !== 'lop2'; }).length;
        Object.keys(L2F).filter(function (a) { return a !== 'lop2'; }).forEach(function (a, i) { n.lx[a] = R[z + 3 + i] || null; });
        L6S.forEach(function (a, i) { n.l6x[a] = R[z6 + i] || null; }); }
      fixLg(lg);
      try { mergeLocal(n); } catch (e) { console.error(e); }
      Object.keys(n.pl).forEach(function (k) { n.pl[k] = vaLt(n.pl[k]); });
      n.sj = {}; n.goal = {};
      KIDS.forEach(function (k) { n.sj[k] = subjDays(k, n); var s6 = appOf(k) === 'lop6' ? l6Of(k, n) : null; n.goal[k] = s6 ? ((s6.cfg && +s6.cfg.goal) || 20) : 20; });
      n.ng = ngIx >= 0 ? (R[ngIx] || {}) : ((BANK.restInfo && BANK.restInfo().ng) || {});
      n.partial = RD_BAD > bad0;   // có tài liệu đọc lỗi / chỉ có bản cũ: số liệu có thể thiếu → không dùng để báo tụt
      n.cached = cached;
      D = n; AT = cached ? CR.t : Date.now(); LOADING = null;
      if (db) try { tcKeep(n); } catch (e) { }
      if (!n.partial) try { restCalc(); } catch (e) { console.error(e); }
      if (n.partial && db && RETRY_N < 3) { RETRY_N++; setTimeout(function () { load(true).catch(function () { }); }, 4000 * RETRY_N); } else if (!n.partial) RETRY_N = 0;   // sửa 0064: tải thiếu thì tự tải lại (số sao, xu hiện đúng như máy khác)
      if (!cached) try { await finalize(); await buXu(); } catch (e) { console.error(e); }
      if (db && !cached) setTimeout(function () { snapLog().catch(function (e) { console.error(e); }); }, 1500);
      subs.forEach(function (f) { try { f(); } catch (e) { console.error(e); } });
      return D;
    })();
    return LOADING;
  }
  /* Gộp thêm phần bé vừa học trên máy này mà có thể chưa kịp gửi lên kho
     (bé bấm về trang chính ngay, hoặc mạng yếu) — để nhiệm vụ, điểm tuần, linh vật cập nhật ngay */
  function dayScore(r) { return r ? (r.new || []).length * 10 + (r.newDone ? 5 : 0) + (r.reviewDone || r.done ? 5 : 0) + (r.chest ? 3 : 0) + (+r.q || 0) / 1000 : -1; }
  /* 28/12/2026 anh đồng ý ghi bù cho Thanh Nghị 2 bài Luyện thêm sáng 28/12 đã làm trọn (sổ sao ghi 45/50, 48/50) nhưng bị dòng "làm dở" đè.
     Theo đúng giờ bắt đầu bài: [số câu đúng, số giây, sao đã nhận]. */
  var VA_LT = { 1798425516772: [45, 427, 1], 1798425968741: [48, 932, 2] };
  function vaLt(l) {
    return Array.isArray(l) ? l.map(function (e) { var v = e && e.type === 'mix' && e.done < e.total && VA_LT[e.t]; return v ? Object.assign({}, e, { done: e.total, score: v[0], clean: v[0], dur: v[1], star: v[2] }) : e; }) : l;
  }
  function mergeLocal(n) {
    var vd = lsGet('vocab_daily_v1', {}), pl = lsGet('vocab_practice_log_v1', {}), tm = lsGet('portal_tumoi', {});
    KIDS.forEach(function (k) {
      var ld = vd && vd[k] && vd[k].days || {}, cd = n.vd[k];
      if (vd && vd[k] && vd[k].per && (+vd[k].perAt || 0) >= (n.pat[k] || 0)) { n.per[k] = vd[k].per; n.pat[k] = +vd[k].perAt || 0; }
      if (tm[k] && +tm[k].t > (n.pat[k] || 0)) { n.per[k] = +tm[k].n; n.pat[k] = +tm[k].t; }   // số từ mới bố mẹ đặt ở Góc bố mẹ (28/12/2026)
      Object.keys(ld).forEach(function (d) { if (dayScore(ld[d]) > dayScore(cd[d])) { cd[d] = ld[d]; n.ahead = true; } });
      var lp = pl && Array.isArray(pl[k]) ? pl[k] : [];
      if (lp.length) {
        var seen = {}, all = [];
        n.pl[k].concat(lp).forEach(function (e) { if (!e || !e.t) return; var id = e.t + '|' + e.type, o = seen[id];
          if (o === undefined) { seen[id] = all.length; all.push(e); } else if ((+e.done || 0) > (+all[o].done || 0)) all[o] = e; });
        if (all.length > n.pl[k].length) n.ahead = true;
        n.pl[k] = all.sort(function (a, b) { return b.t - a.t; });
      }
    });
    /* Lớp 2, Lớp 3…: các lượt chưa gửi + bản kho đã lưu trên máy */
    n.lx.lop2 = n.l2;
    Object.keys(L2F).forEach(function (a) {
      var s2 = lsGet(L2F[a][1], null);
      if (!s2 || typeof s2 !== 'object') return;
      var c2 = n.lx[a] || {}, out = { rounds: [], tests: [] };
      ['rounds', 'tests'].forEach(function (f) {
        var seen = {};
        [].concat(c2[f] || [], (s2.D && s2.D[f]) || [], (s2.L && s2.L[f]) || []).forEach(function (r) {
          if (!Array.isArray(r)) return; var id = r[0] + '|' + r[1]; if (seen[id]) return; seen[id] = 1; out[f].push(r); });
      });
      if (out.rounds.length > (c2.rounds || []).length || out.tests.length > (c2.tests || []).length) n.ahead = true;
      n.lx[a] = Object.assign({}, c2, out);
    });
    n.l2 = n.lx.lop2;
    /* Lớp 6: mỗi ngày, mỗi môn lấy số câu lớn hơn giữa máy này và kho */
    ['lop6'].concat(L6S).forEach(function (st) {
    var s6 = lsGet(st === 'lop6' ? 'vo-on-luyen-lop6-v1' : 'vo-on-luyen-' + st + '-v1', null);
    if (s6 && s6.days) {
      var c6 = st === 'lop6' ? (n.l6 = n.l6 || { days: {} }) : (n.l6x[st] = n.l6x[st] || { days: {} }); c6.days = c6.days || {};
      Object.keys(s6.days).forEach(function (d) {
        var L = s6.days[d] || {}, C = c6.days[d] = c6.days[d] || {};
        Object.keys(L).forEach(function (sb) { var a = L[sb], b = C[sb]; if (a && typeof a === 'object' && (!b || (+a.q || 0) > (+b.q || 0))) { C[sb] = a; n.ahead = true; } });
      });
      if (!c6.cfg && s6.cfg) c6.cfg = s6.cfg;
    }
    });
  }
  /* số câu Toán/TV/Văn mỗi ngày {ngày: {q, c}} */
  function subjDays(kid, n) {
    var o = {};
    function put(k, q, c) { var x = o[k] || (o[k] = { q: 0, c: 0 }); x.q += q; x.c += c; }
    if (L2F[appOf(kid)]) {
      var doc = vvDoc(kid, n); if (!doc) return o;
      (doc.rounds || []).forEach(function (r) { if (Array.isArray(r)) put(dayOf(r[0]), +r[4] || 0, +r[3] || 0); });
      (doc.tests || []).forEach(function (r) { if (Array.isArray(r)) put(dayOf(r[0]), +r[3] || 0, +r[4] || 0); });
    } else if (appOf(kid) === 'lop6') {
      var S = l6Of(kid, n); if (!S || !S.days) return o;
      Object.keys(S.days).forEach(function (k) { var dd = S.days[k] || {}; Object.keys(dd).forEach(function (s) { if (dd[s] && typeof dd[s] === 'object') put(k, +dd[s].q || 0, +dd[s].c || 0); }); });
    }
    return o;
  }

  /* ---------- điểm ngày / tuần ---------- */
  /* 🧑 người lớn từ 15/12/2026 (anh chốt 14/12): 15 điểm cúp chia cho 6 bài, làm đủ cả 6 mới đủ 15:
     học từ mới 3, ôn tập 2, ngữ pháp 2, nghe hiểu 2, Luyện thêm 50 câu 2, Luyện nghe 2; thêm mỗi bài Luyện thêm đúng từ 90% +1 (tối đa 2) */
  var NL3_FROM = '2026-12-15';
  var TODAY_NL = { nw: ['📘', 'Học từ mới', 3], rv: ['🔁', 'Ôn tập', 2], ng: ['📗', '1 bài ngữ pháp', 2], nh: ['👂', '1 bài nghe hiểu', 2], pr: ['🎯', '1 bài Luyện thêm 50 câu', 2], ls: ['🎧', '1 bài Luyện nghe', 2], g90: ['🎯', 'Luyện thêm đúng từ 90% (45/50 câu), mỗi bài +1', 2] };
  /* 14/12/2026 anh chốt: từ 15/12 mọi bạn (trừ Sam, Soo) 2 điểm cuối = mỗi bài Luyện thêm 50 câu đúng ngay (không gợi ý) từ 95% +1, tối đa 2 */
  function nl3(kid, k) { return isNL(kid) && (k || today()) >= NL3_FROM; }
  function acc95(kid, k) { return !isMN(kid) && !isNL(kid) && (k || today()) >= NL3_FROM; }
  /* 🏆 điểm cúp ngày của các bé từ 16/12/2026 (anh chọn A 15/12, ưu tiên tiếng Anh; bỏ mục "rương" và "gấp đôi"):
     từ mới + ôn tập 4 · mỗi bài Luyện thêm 1 (2 bài) · Luyện nghe Dễ 1, Khó 2 · mỗi bài Luyện thêm từ 95% 1 (tối đa 2) · bài Luyện thêm thứ 3 trọn vẹn 1 ·
     môn lớp 4: học trọn 1 lượt (từ 10 câu, đạt từ 1 sao) một bài chưa đạt 3 sao hoặc chưa học (lớp 6: bài chưa thành thạo, từ 10 câu, đúng từ 60%). */
  var CUP3_FROM = '2026-12-15';   // anh dặn 15/12 10:45: áp ngay từ hôm nay
  function cup3(kid, k) { return !isMN(kid) && !isNL(kid) && (k || today()) >= CUP3_FROM; }
  /* 🏆 luật cúp 16/12/2026 tối (anh chốt): bỏ Ôn tập; từ mới 4, Luyện thêm mỗi bài đạt 45/50 +2 (tối đa 2), Luyện nghe 3, Toán 2, Tiếng Việt/Văn 2 = 15.
     Rương hằng ngày tự mở khi đủ 10 cúp, 10–15 xu (cả người lớn). CUP5_FROM: ngày bắt đầu áp dụng (đặt lại đúng ngày lên trang thật). */
  var CUP5_FROM = '2026-12-17', CHEST_MIN = 10, CHEST5 = [10, 15];
  /* 🏷️ luật bài môn lớp (Toán, Tiếng Việt / Ngữ văn) từ CUP5_FROM, MỘT chỗ cho cả nơi tính và nơi ghi chữ (17/12/2026, mục 8):
     mỗi môn mỗi ngày 1 bài chưa đạt tối đa, làm trọn 1 lượt đúng từ pct → +cup cúp, +xu xu. subTV, subXu, cup5Lbl và THIDUA.subRule đọc từ đây (số không đổi). */
  var SUB5 = { cup: 2, xu: 10, pct: 0.8 };
  /* dòng chữ thưởng dùng chung cho thẻ môn (trang của bé) và màn kết quả bài lớp: on = bạn này đang theo luật này */
  function subRule(kid, d) { var rw = '+' + SUB5.cup + ' 🏆 +' + SUB5.xu + ' 🪙', cond = 'đúng từ ' + Math.round(SUB5.pct * 100) + '%'; return { on: !!(cup5(kid, d) && appOf(kid)), cup: SUB5.cup, xu: SUB5.xu, pct: SUB5.pct, rw: rw, cond: cond, txt: rw + ' · ' + cond, day: '1 bài mỗi ngày · ' + rw + ' · ' + cond }; }
  function cup5(kid, k) { return !isMN(kid) && !isNL(kid) && (k || today()) >= CUP5_FROM; }
  function cupN5(kid, k) { return isNL(kid) && (k || today()) >= CUP5_FROM; }   /* 🧑 người lớn (anh duyệt 16/12 20:57): bỏ Ôn tập, rương tự mở khi đủ 10 cúp */
  /* 📖 23/12/2026 (việc 19 đánh giá người lớn): đọc hiểu xen kẽ ngày với nghe hiểu, chung một việc: 2 cúp + 5 xu như cũ. Ngày chẵn (đếm từ 1970) là ngày đọc */
  var RD_FROM = '2026-12-24';
  function nlRead(k) { k = k || today(); return k >= RD_FROM && Math.round(Date.parse(k + 'T00:00:00Z') / 864e5) % 2 === 0; }
  var FI_TXT = 'Mỗi ngày 3 trận đấu thú: thắng thú của bạn +2 🪙 (thú cấp cao hơn +3), thắng quái +2 🪙. Thủ thành 2 lượt, lần đầu đạt ★ / ★★ / ★★★ ở mỗi cửa +2 / +4 / +8 🪙';
  function nhRow() { return nlRead() ? ['📖', '1 bài đọc hiểu'] : ['👂', '1 bài nghe hiểu']; }
  var NL5_LBL = { nw: ['📘', 'Học từ mới', 3], ng: ['📗', '1 bài ngữ pháp', 2], nh: ['👂', '1 bài nghe hiểu', 2], acc: ['🎯', 'Luyện thêm đạt 45/50 (mỗi bài +2)', 4], ls: ['🎧', '1 bài Luyện nghe', 2], p3: ['💪', 'Bài Luyện thêm thứ 3 đạt 45/50', 2] };
  function cup5Lbl(kid) { var a = appOf(kid), v = a === 'lop6' || a === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt'; return { en: ['📘', 'Học từ mới', 4], acc: ['🎯', 'Luyện thêm đạt ' + prT(kid) + ' (mỗi bài +2)', 4], ls: ['🎧', '1 bài Luyện nghe', 3], toan: [subIc(kid), '1 bài Toán', SUB5.cup], tv: ['📖', '1 bài ' + v, SUB5.cup] }; }
  function chestOn(kid, d) { var r = D.vd[kid] && D.vd[kid][d]; if (cup5(kid, d) && appOf(kid) || cupN5(kid, d)) return dayPts(kid, d).t >= CHEST_MIN; return !!(r && r.chest); }
  function subXu(kid, d) { if (cupN5(kid, d)) return 0; if (cup5(kid, d) && appOf(kid)) { var tv = subTV(kid, d); return (tv.t ? SUB5.xu : 0) + (tv.v ? SUB5.xu : 0); } return subOk(kid, d) ? XU.sub : 0; }
  /* 🪙 xu luật 16/12 (anh chốt 20:33): học xong từ mới +10; Luyện thêm đạt 45/50 +5, từ 48/50 +10 mỗi bài (tối đa 4 bài); Luyện nghe làm tốt (từ 80%) +5 (tối đa 2 bài);
     Toán +10, Tiếng Việt/Văn +10 (subXu). Thay cho xu "bài làm tốt" +2 cũ của tiếng Anh, Toán, TV. */
  function enXu(kid, d) { return cup5(kid, d) || cupN5(kid, d) ? 10 * nwX(kid, d) : XU.en; }
  /* ✖️2 xu học từ mới khi chọn học nhiều hơn số từ mặc định (bố mẹ chốt 16/12) */
  function nwBase(kid) { var k = BANK.kid(kid) || {}; return +k.nw || (k.nl ? 10 : 5); }
  function nwX(kid, d) { var r = (D.vd[kid] || {})[d || today()]; return r && r.new && r.new.length > nwBase(kid) ? 2 : 1; }
  function en5Xu(kid, d) { if (!cup5(kid, d) && !cupN5(kid, d)) return 0;
    var A = (D.pl[kid] || []).filter(function (e) { return e && e.t && dayOf(e.t) === d && e.total > 0 && e.done >= e.total && !prLow(e); }), L = A.filter(function (e) { return e.type !== 'ng' && e.type !== 'nh'; }).sort(function (a, b) { return a.t - b.t; });
    var pc = function (e) { return ((e.clean != null ? e.clean : e.score) || 0) / e.total; }, x = 0, np = 0, nl = 0;
    if (cupN5(kid, d)) { var ng = A.some(function (e) { return e.type === 'ng'; }), nh = A.some(function (e) { return e.type === 'nh'; }); x += (ng ? 5 : 0) + (nh ? 5 : 0); }
    L.forEach(function (e) { var v = pc(e); if (e.type === 'ls') { if (v >= 0.8 && nl < 2) { nl++; x += 5; } } else if (v >= 0.9 && np < 4) { np++; x += v >= 0.96 ? 10 : 5; } });
    return x; }
  /* 🏆 15/12/2026 anh chốt quy tắc chung, áp từ 15/12 (anh dặn 19:42: áp luôn từ bây giờ): mỗi bài chưa đạt tối đa trước lượt đó (lớp 1/2/3/5/7 chưa 3 sao, lớp 6 chưa 10 điểm; chưa học cũng tính),
     làm trọn 1 lượt từ 10 câu, đúng từ 70% (từ 16/12/2026: 80%) · môn đã đạt tối đa mọi bài thì làm lại bài nào cũng tính · lên tối đa ngay trong ngày vẫn tính.
     Lớp 6 chọn bài ngay lúc làm (lop6.html record ghi d.l); ở đây chỉ xét từ 10 câu, đúng từ 70%. */
  var CUP4_FROM = '2026-12-15';
  function subAllMax(kid, sj, best) {   /* mọi bài của môn (danh mục MONHOC.CAT) đã đạt 3 sao */
    var M = window.MONHOC, C = M && M.CAT && M.CAT[appOf(kid)], L = C && C[sj] && C[sj].all;
    if (!L || !L.length) return false;
    for (var i = 0; i < L.length; i++) if ((best[L[i]] || 0) < 3) return false;
    return true;
  }
  /* 15/12/2026 anh chốt: ô môn lớp +4 cần CẢ 1 bài Toán VÀ 1 bài Tiếng Việt / Ngữ văn (subCnt = số môn đã đạt trong ngày, 0–2).
     Mã bài: lớp 1/2/3/5/7 Tiếng Việt w…, ru…, on…, còn lại Toán; lớp 6 Ngữ văn v…, Toán t…. */
  function subNew(kid, k, n) { return subCnt(kid, k, n) >= 2; }
  /* 🏆 anh chốt 15/12/2026 ("làm là tính hết", mọi bạn): bài ít hơn 10 câu (Ngữ văn 6 phần Viết, nói 1–4 câu, phần Đọc 9 câu) làm hết các câu của bài là tính.
     lop6.html ghi số câu một lượt của bài vào x[2]; số liệu cũ chưa có thì tra bảng dưới (bài không có câu sinh thêm). */
  var L6_N = { v1w: 4, v2w: 2, v3w: 1, v4w: 1, v5w: 2, v6w: 1, v7w: 2, v8d: 9, v8w: 2, v9d: 9, v9w: 3, v10w: 1 };
  function l6Need(id, x) { return Math.min(10, +x[2] || L6_N[id] || 10); }
  function subCnt(kid, k, n) { var tv = subTV(kid, k, n); return (tv.t ? 1 : 0) + (tv.v ? 1 : 0); }   /* 16/12/2026: trước đây chưa có dữ liệu thì trả false (hiện "false/2") */
  var DE30_FROM = '2026-12-22';   /* 📝 22/12/2026: đề 30 câu (thẻ Bài hôm nay khi gần thi) đúng từ 80% cũng là xong bài hôm nay của môn đó */
  function subTV(kid, k, n) { return n ? subTV0(kid, k, n) : nho('s' + kid + k, function () { return subTV0(kid, k); }); }
  function subTV0(kid, k, n) {
    var tv = {}, cnt = function () { return tv; };
    if (L2F[appOf(kid)]) {
      var doc = vvDoc(kid, n); if (!doc) return tv; var best = {}, tp = (doc.base && doc.base.topics) || {};
      Object.keys(tp).forEach(function (id) { best[id] = +tp[id].best || 0; });
      var rs = (doc.rounds || []).filter(Array.isArray).slice().sort(function (a, b) { return a[0] - b[0]; }), ok = false;
      var c4 = k >= CUP4_FROM;
      var thAt = {};   /* 🪜 21/12/2026 (muc.js): lượt theo mức tính cúp khi bài CHƯA THUỘC (chưa đạt Kiểm tra bài) hoặc là đề chặng; giờ thuộc lấy ở dòng sổ 'ml|<bài>|k' */
      try { BANK.extList(kid).forEach(function (e) { var m = e && /^ml\|((tÔ?|w)\d+)\|k$/.exec(e.key || ''); if (m && !e.void && !(thAt[m[1]] <= e.t)) thAt[m[1]] = e.t; }); } catch (e) { }
      rs.forEach(function (r) { var d = dayOf(r[0]); if (d > k) return; var pre = best[r[2]] || 0, sj = /^(w|r|on)/.test(String(r[2])) ? 'v' : 't', n = +r[4] || 0;
        if (r[6] === 'v') return;   /* 🔧 phần vá: không tính là bài trong ngày */
        if (r[6] != null) { if (d === k && n >= 10 && (+r[3] || 0) >= SUB5.pct * n && (r[6] === 'd' || !(thAt[r[2]] < r[0]))) tv[sj] = 1; best[r[2]] = Math.max(pre, +r[5] || 0); return; }
        if (d === k && n >= (c4 ? 1 : 10) && (c4 ? (+r[3] || 0) >= (k >= CUP5_FROM ? SUB5.pct : 0.7) * n && (pre < 3 || subAllMax(kid, sj === 'v' ? 'tv' : 'toan', best)) : pre < 3 && (+r[5] || 0) >= 1)) tv[sj] = 1;
        best[r[2]] = Math.max(pre, +r[5] || 0); });
      if (k >= DE30_FROM && mlOn(kid)) (doc.tests || []).forEach(function (r) { if (Array.isArray(r) && dayOf(r[0]) === k && (+r[3] || 0) >= 30 && (+r[4] || 0) >= SUB5.pct * r[3]) tv[r[2] === 'toan' ? 't' : 'v'] = 1; });
      return cnt();
    }
    var S = l6Of(kid, n); if (!S || !S.days || !S.days[k]) return tv;
    Object.keys(S.days[k]).forEach(function (dv) { var ok6 = (S.days[k][dv] || {}).ok || {}; if (ok6.t) tv.t = 1; if (ok6.v) tv.v = 1;   /* 22/12/2026: xong theo lượt (lop6.html xongMon) */
      var L = (S.days[k][dv] || {}).l || {}; Object.keys(L).forEach(function (id) { var x = L[id] || []; if ((+x[0] || 0) >= (k >= CUP4_FROM ? l6Need(id, x) : 10) && (+x[1] || 0) >= (k >= CUP5_FROM ? SUB5.pct : k >= CUP4_FROM ? 0.7 : 0.6) * x[0]) tv[/^v/.test(id) ? 'v' : 't'] = 1; }); });
    return cnt();
  }
  function mlOn(kid) { return !!(window.BANK && BANK.mlOn && BANK.mlOn(kid)); }   /* 🪜 21/12/2026: Toán, TV theo các mức (muc.js) */
  function subPair(kid) { var a = appOf(kid), v = a === 'lop6' || a === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt'; return today() >= CUP4_FROM ? '1 bài Toán + 1 bài ' + v + (mlOn(kid) ? ' chưa thuộc' : a === 'lop6' ? ' chưa 10 điểm' : ' chưa 3 sao') + ' (đúng từ ' + (today() >= CUP5_FROM ? 80 : 70) + '%)' : '1 bài Toán + 1 bài ' + v + (a === 'lop6' ? ' chưa thành thạo' : ' chưa đạt 3 sao'); }
  function lblOf(kid, k) { return isMN(kid) ? mnLbl(k) : cupN5(kid, k) ? (nlRead(k) ? Object.assign({}, NL5_LBL, { nh: ['📖', '1 bài đọc hiểu', 2] }) : NL5_LBL) : nl3(kid, k) ? TODAY_NL : cup5(kid, k) && appOf(kid) ? cup5Lbl(kid) : cup3(kid, k) ? cup3Lbl(kid) : acc95(kid, k) ? TODAY_LBL2 : TODAY_LBL; }
  var ACC90_FROM = '2026-12-16';
  function prGood(kid, k) { return nho('p' + kid + k, function () { return prGood0(kid, k); }); }
  function prGood0(kid, k) {   /* bài Luyện thêm xong trong ngày: số bài đúng từ 95%, % bài gần nhất (anh dặn hiện "đang xx%") */
    var pr = (D.pl[kid] || []).filter(function (e) { return e && e.t && dayOf(e.t) === k && e.total > 0 && e.done >= e.total && e.type !== 'ls' && e.type !== 'ng' && e.type !== 'nh' && !prLow(e); }).sort(function (a, b) { return b.t - a.t; });
    var pc = function (e) { return ((e.clean != null ? e.clean : e.score) || 0) / e.total; };
    var th = k >= ACC90_FROM ? 0.9 : 0.95;   /* 16/12/2026 anh chốt: từ 16/12 chỉ cần đúng từ 90% (45/50 câu) */
    return { g: pr.filter(function (e) { return pc(e) >= th; }).length, pct: pr.length ? Math.floor(pc(pr[0]) * 100) : null };
  }
  function nlPts(kid, k) {
    var r = D.vd[kid][k], ch = chestCheck(r, D.pl[kid], k, kid), G = prGood(kid, k), g = G.g;
    var p = { nw: r && (r.newDone || r.done) ? 3 : 0, rv: ch.rv ? 2 : 0, ng: ch.ng >= 1 ? 2 : 0, nh: ch.nh >= 1 ? 2 : 0, pr: ch.pr >= 1 ? 2 : 0, ls: ch.ls >= 1 ? 2 : 0, g90: Math.min(2, g), ch: ch, g90n: g, prPct: G.pct };   /* prPct: bài Luyện thêm gần nhất hôm nay đúng bao nhiêu % (anh dặn hiện "đang xx%") */
    p.t = p.nw + p.rv + p.ng + p.nh + p.pr + p.ls + p.g90;
    if (cupN5(kid, k)) { p.rv = 0; p.pr = 0; p.g90 = 0; p.acc = Math.min(2, g) * 2; p.p3 = g >= 3 ? 2 : 0; p.t = p.nw + p.ng + p.nh + p.acc + p.ls + p.p3; }
    return p;
  }
  /* 🛠️ 30/12/2026 bố mẹ chốt: ngày 29/12 Thanh Nghị học lúc máy mất mạng, bài không ghi đủ → tính ngày đó đủ 15 cúp.
     Đặt đúng 15 chứ không cộng thêm: máy mất mạng gửi bài lên sau cũng không bị tính hai lần. Chỉ cúp, không đổi xu hay sao */
  var CUP_BU = { thanhnghi: ['2026-12-29'] };
  function dayPts(kid, k) { return nho('d' + kid + (k || ''), function () { return dayPts0(kid, k); }); }
  function dayPts0(kid, k) {
    if (isMN(kid)) return mnPts(kid, k);
    if (nl3(kid, k)) return nlPts(kid, k);
    var r = D.vd[kid][k], sj = D.sj[kid][k] || { q: 0, c: 0 }, goal = D.goal[kid], ch = chestCheck(r, D.pl[kid], k, kid);
    var na = !appOf(kid);   // bạn chưa có ứng dụng Toán/TV theo lớp: tạm tính theo tiếng Anh
    var N2 = !!ch.nl2, xtra = N2 ? ch.pr + Math.max(0, ch.ng - 1) + Math.max(0, ch.nh - 1) : 0;   /* 🧑 người lớn: xong buổi +5, học thêm 1 bài +4, học thêm 2 bài +2 */
    var p = { en: (N2 ? ch.buoi : dayDone(r)) ? 5 : 0, sub: N2 ? (ch.buoi && xtra >= 1 ? 4 : 0) : na ? (ch.ok ? 4 : 0) : sj.q >= goal ? 4 : 0, more: N2 ? (ch.buoi && xtra >= 2 ? 2 : 0) : na ? (ch.pr >= 4 ? 2 : 0) : sj.q >= goal * 2 ? 2 : 0, acc: 0, chest: ch.ok || (r && r.chest) ? 2 : 0, sq: sj.q, goal: goal, ch: ch };
    var q = (r && +r.q || 0) + sj.q, c = (r && +r.ok || 0) + sj.c; p.q = q; p.pct = q ? Math.round(c / q * 100) : 0;
    if (acc95(kid, k)) { var G = prGood(kid, k); p.acc = Math.min(2, G.g); p.prPct = G.pct; }
    else if (q >= 20) p.acc = c / q >= 0.9 ? 2 : c / q >= 0.8 ? 1 : 0;
    p.t = p.en + p.sub + p.more + p.acc + p.chest;
    if (cup3(kid, k)) {   /* 🏆 luật mới từ 16/12 */
      var lsH = (D.pl[kid] || []).some(function (e) { return e && e.t && dayOf(e.t) === k && e.type === 'ls' && e.total > 0 && e.done >= e.total && e.level === 'hard'; });
      p.en = dayDone(r) ? 4 : 0; p.pr = Math.min(2, ch.pr); p.ls = ch.ls >= 1 ? (lsH ? 2 : 1) : 0; p.p3 = ch.pr >= 3 ? 1 : 0; p.sub = subNew(kid, k) ? 4 : 0; p.more = 0; p.chest = 0;
      p.t = p.en + p.pr + p.ls + p.acc + p.p3 + p.sub;
    }
    if (cup5(kid, k) && !na) { var G5 = prGood(kid, k), tv5 = subTV(kid, k);
      p.en = r && (r.newDone || r.done) ? 4 : 0; p.acc = Math.min(2, G5.g) * 2; p.prPct = G5.pct; p.ls = ch.ls >= 1 ? 3 : 0; p.toan = tv5.t ? 2 : 0; p.tv = tv5.v ? 2 : 0;
      p.pr = 0; p.p3 = 0; p.sub = p.toan + p.tv; p.more = 0; p.chest = 0; p.t = p.en + p.acc + p.ls + p.toan + p.tv; }
    if ((CUP_BU[kid] || []).indexOf(k) >= 0 && cup5(kid, k) && !na) { p.en = 4; p.acc = 4; p.ls = 3; p.toan = 2; p.tv = 2; p.sub = 4; p.t = 15; }
    return p;
  }
  function weekPts(kid, wk) {
    var t = today(), s = 0;
    for (var i = 0; i < 7; i++) { var k = addD(wk, i); if (k > t) break; s += dayPts(kid, k).t; }
    return s;
  }
  /* 🛠️ bố mẹ chốt 14/12/2026: tuần 7/12–13/12 bị chốt hai lần, lần sau (máy khác, 4 giờ 27 sáng) ghi đè và tính thiếu 7 điểm của Mun (đúng là 91).
     Sửa điểm ở bảng tuần (cúp vẫn chỉ so giữa hai con trong nhà nên không đổi) và tặng Mun 1 rương Sử thi–Huyền thoại bù việc bị xuống hạng 2 (dòng BANK src 'px', k 'pxr30', mở trong Nuôi thú). */
  var LG_FIX = { '2026-12-07': { s: { moon: 91 }, gift: { moon: ['bu-rk-2026-12-07', 'pxr30', '🎁 Bố mẹ thưởng rương Sử thi–Huyền thoại (bù hạng tuần 7/12–13/12)'] } } };
  function fixLg(lg) { Object.keys(LG_FIX).forEach(function (w) { var L = lg[w], F = LG_FIX[w]; if (!L || !L.s) return; Object.keys(F.s).forEach(function (k) { if (L.s[k] !== F.s[k]) { L.s[k] = F.s[k]; L.fixW = 1; } }); }); }
  /* 25/12/2026: sổ sao lúc vừa mở trang có thể là bản cũ trong máy, chưa có dòng cúp máy khác đã ghi; ghi lại cùng mã thì giờ nhận nhảy sang hôm nay.
     Chưa thấy dòng cúp thì hỏi thẳng máy chủ; máy chủ đã có hoặc không hỏi được thì không ghi (lần mở sau xét lại) */
  async function chuaTrao(kid, id) {
    if (BANK.hasId(kid, id)) return false;
    try { var ex = await BANK.db.doc('bankx/' + kid + '/e/' + id).get({ source: 'server' }); return !!ex && !ex.exists && !BANK.hasId(kid, id); } catch (e) { return false; }
  }
  /* 27/12/2026: 20:38 một máy mới mở đọc thiếu, hỏi máy chủ không được mà vẫn chốt lại tuần 16/11 và 23/11, mất xu hạng tuần (Thanh Nghị 70, Mun 40, Phong 20) */
  function thieuTuan(w) { var L = D.lg[w]; return !!L && KIDS.some(function (k) { var c = +(L.s || {})[k] || 0; return c >= 10 && weekPts(k, w) < c / 2; }); }
  /* cúp và sao "làm tốt" là luật riêng của nhà mình: chỉ so giữa các con trong nhà; xu xếp hạng tính cho cả 6 bạn (xpParts) */
  function ketTuan(s) {
    var FK = KIDS.filter(famOf), top = Math.max.apply(null, FK.map(function (k) { return s[k] || 0; }));
    var win = top >= WIN_MIN ? FK.filter(function (k) { return s[k] === top; }) : [];
    return { s: s, win: win, good: FK.filter(function (k) { return win.indexOf(k) < 0 && s[k] >= GOOD_MIN; }), sh: KIDS.filter(function (k) { return s[k] >= SHIELD_MIN; }) };
  }
  /* 31/12/2026 anh chốt: bài làm trong tuần (vd. tối Chủ nhật lúc mất mạng) mà gửi lên sau khi đã chốt thì tính lại điểm, hạng của tuần vừa chốt, cho đến khi chốt tuần kế tiếp.
     Điểm chỉ tăng, không giảm (máy đọc thiếu không làm mất điểm). Từ tuần 28/12, khi cúp tuần không còn trao sao nên không phải thu lại sao của ai. lai: điểm lúc chốt lần đầu */
  var TRE_FROM = '2026-12-28';
  async function tinhLai(wk) {
    var L = D.lg[wk], n = {}, D0 = D; if (!window.GOP || !L || !L.s) return;
    KIDS.forEach(function (k) { var p = weekPts(k, wk); if (p > (+L.s[k] || 0)) n[k] = p; }); if (!Object.keys(n).length) return;
    try {
      var doi = [], x = await GOP.tx(BANK.db, async function (t) {
        doi = []; var sn = await t.get('league/' + wk), o = sn.exists ? sn.data() : null; if (!o || !o.s) return null;
        var s = Object.assign({}, o.s), lai = Object.assign({}, o.lai);
        Object.keys(n).forEach(function (k) { var c = +s[k] || 0; if (n[k] > c) { if (lai[k] == null) lai[k] = c; s[k] = n[k]; doi.push([k, c, n[k]]); } });
        if (!doi.length) return o; o = Object.assign({}, o, ketTuan(s), { lai: lai, lat: Date.now() }); t.set('league/' + wk, o); return o; });
      if (x) { D0.lg[wk] = x; D.lg[wk] = x; }
      doi.forEach(function (d) { BANK.log(d[0], 'doi', '🏆 Tính lại cúp tuần ' + dm(wk) + '–' + dm(addD(wk, 6)) + ': ' + d[1] + ' → ' + d[2] + ' điểm (bài học gửi lên sau khi đã chốt tuần)', { id: 'lai-' + wk + '-' + d[2], v: d[2] - d[1], app: 'tong' }); });
    } catch (e) { }   /* mất mạng: lần mở sau tính lại */
  }
  async function finalize() {
    var db = BANK.db; if (!db || D.partial) return; var cur = monday(today()), ext = null, D0 = D, thieu = false;   // sửa 0064: dữ liệu tải thiếu / bản cũ trong máy thì chưa chốt tuần, chưa trao cúp (tránh chốt sai người thắng)
    for (var wk = START; addD(wk, 7) <= cur; wk = addD(wk, 7)) {
      var doc = D.lg[wk];
      if (doc && doc.fixW) { delete doc.fixW; doc.fix = 1; try { await db.doc('league/' + wk).set({ s: doc.s, fix: 1 }, { merge: true }); } catch (e) { } }
      /* 🛠️ 14/12/2026: chưa thấy kết quả tuần thì hỏi lại thẳng máy chủ trước khi ghi — máy khác đã chốt thì dùng kết quả đó, không ghi đè */
      if (!doc) { try { var ex = await db.doc('league/' + wk).get({ source: 'server' }); if (ex && ex.exists && ex.data() && ex.data().wk) { doc = ex.data(); var tmp = {}; tmp[wk] = doc; fixLg(tmp); delete doc.fixW; D.lg[wk] = doc; thieu = true; } } catch (e) { return; } }   /* 27/12/2026: không hỏi được máy chủ thì không chốt, lần mở sau xét lại */
      if (!doc) {
        if (D !== D0 || thieu || (today() < addD(wk, 9) && thieuTuan(addD(wk, -7))) || KIDS.filter(famOf).some(function (k) { return !Object.keys(D.vd[k] || {}).length; })) return;   /* 27/12/2026: máy đọc thiếu (bảng tuần cũ có trên máy chủ mà lần đọc không thấy, điểm tuần trước tính lại hụt quá nửa (chờ đến hết thứ Ba), hoặc chưa thấy ngày học nào của con) thì không chốt */
        if (Object.keys(D.lg).some(function (w) { return w > wk; })) continue;   /* tuần sau đã chốt mà tuần này trống: không chốt lại tuần cũ, nhưng vẫn xét tiếp các tuần sau (31/12/2026: trước đây dừng hẳn, từ đó về sau không tuần nào được chốt nữa) */
        var gt = BANK.gioThat ? await BANK.gioThat() : null; if (gt && dayOf(gt) < addD(wk, 7) || D !== D0) return;   /* 31/12/2026: máy này chạy nhanh giờ, tuần thật ra chưa hết → không chốt */
        var s = {}; KIDS.forEach(function (k) { s[k] = weekPts(k, wk); });
        doc = Object.assign({ wk: wk, at: Date.now() }, ketTuan(s));
        try { await db.doc('league/' + wk).set(doc); } catch (e) { }
        D.lg[wk] = doc;
      } else if (wk >= TRE_FROM && wk === addD(cur, -7) && !thieu) { await tinhLai(wk); if (D !== D0) return; doc = D.lg[wk]; }
      if (!(doc.win || []).length && !(doc.good || []).length) continue;
      if (ext === null) ext = await BANK.extReady;
      if (!ext) continue; // chưa đọc được kho sao: lần sau trao
      var GF = (LG_FIX[wk] || {}).gift || {};
      for (var gk in GF) if (KIDS.indexOf(gk) >= 0 && await chuaTrao(gk, GF[gk][0])) BANK.add(gk, { id: GF[gk][0], v: 0, r: GF[gk][2], src: 'px', k: GF[gk][1], key: GF[gk][0] });
      if (!cupSao(wk)) continue;
      for (var wi = 0; wi < doc.win.length; wi++) {
        var k = doc.win[wi], id = 'cup-' + wk;
        if (await chuaTrao(k, id)) BANK.add(k, { id: id, v: CUP, r: '🏆 Cúp vô địch tuần ' + dm(wk) + '–' + dm(addD(wk, 6)) + ' (' + doc.s[k] + ' điểm)', src: 'cup', k: 'cup', key: id });
      }
      for (var gi = 0; gi < (doc.good || []).length; gi++) {
        var k2 = doc.good[gi], id2 = 'good-' + wk;
        if (await chuaTrao(k2, id2)) BANK.add(k2, { id: id2, v: GOOD, r: '💪 Làm tốt tuần ' + dm(wk) + '–' + dm(addD(wk, 6)) + ' (' + doc.s[k2] + ' điểm)', src: 'cup', k: 'cup', key: id2 });
      }
    }
  }
  /* 31/12/2026 anh chốt: bù xu hạng hai tuần 16/11, 23/11 đã mất tối 27/12 (Mun 40, Phong 20; Thanh Nghị anh đã cộng ngay hôm đó).
     Mã dòng cố định nên cả nhà chỉ cộng một lần. Sau tối 27/12 anh đã tự cộng khoản này (đúng số xu, hoặc lời ghi có "hạng", "tuần", "bù") thì thôi */
  var BU_XU = { moon: 40, anhphong: 20 }, BU_ID = 'bu-hang-1116', BU_T = Date.parse('2026-12-27T20:38:00+07:00');
  async function buXu() {
    if (D.partial || !BANK.db || !(await BANK.extReady)) return;
    for (var k in BU_XU) {
      if (KIDS.indexOf(k) < 0 || BANK.extList(k).some(function (e) { return e.src === 'px' && !e.void && e.t > BU_T && (e.k === 'px' + BU_XU[k] || /^px\d/.test(e.k || '') && /hạng|tuần|bù/i.test(e.r || '')); })) continue;
      if (await chuaTrao(k, BU_ID)) BANK.add(k, { id: BU_ID, v: 0, r: '🎁 Bố mẹ thưởng ' + BU_XU[k] + ' xu: bù hạng tuần 16/11 và 23/11', src: 'px', k: 'px' + BU_XU[k], key: BU_ID });
    }
  }
  function cupsOf(kid) { return Object.keys(D.lg).filter(function (w) { return (D.lg[w].win || []).indexOf(kid) >= 0; }).length; }
  /* khiên: nhận vào thứ Hai sau tuần đạt ≥75 điểm, giữ tối đa 2; dùng khi lỡ một ngày. 31/12/2026: ngày đã dùng khiên mà sau đó bài học lúc mất mạng về tới thì trả lại khiên */
  function shieldHave(kid) {
    var ev = [];
    Object.keys(D.lg).forEach(function (w) { if ((D.lg[w].sh || []).indexOf(kid) >= 0) ev.push([addD(w, 7), 0]); });
    var used = (D.sh[kid] && D.sh[kid].used) || {}; Object.keys(used).forEach(function (d) { if (!dayDone((D.vd[kid] || {})[d])) ev.push([String(used[d]).length === 10 ? used[d] : d, 1]); });
    ev.sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]; });
    var h = 0; ev.forEach(function (e) { h = e[1] ? Math.max(0, h - 1) : Math.min(SHIELD_MAX, h + 1); }); return h;
  }

  /* ---------- linh vật ---------- */
  /* Các loài linh vật (bé chọn trong 🐾 Nuôi thú). Mốc năng lượng giống nhau cho mọi loài. */
  var STEPS = [0, 30, 80, 160, 300, 500, 800, 1200, 1800];   // bố mẹ chốt 21/11/2026: lớn nhanh lúc đầu, hết cỡ sau ~1 học kỳ
  function mk(L) { return L.map(function (x, i) { return [STEPS[i], x[0], x[1], x[2]]; }); }
  var SPECIES = {
    egg: { n: 'Quả trứng bí ẩn', e: '🥚', L: mk([['🥚', 'Quả trứng bí ẩn', ''], ['🥚', 'Trứng đang ấm lên', '✨'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫'], ['🥚', 'Trứng sắp nở', '💫']]),
      S: ['#FEF3C7,#FDE68A', '#FEF3C7,#FCD34D', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047', '#FEF9C3,#FDE047'] },
    dino: { n: 'Khủng long', e: '🦖', L: mk([['🥚', 'Quả trứng bí ẩn', ''], ['🥚', 'Trứng đang nứt', '💥'], ['🦎', 'Khủng long sơ sinh', '🌱'], ['🦖', 'Khủng long con', '🌿'], ['🦖', 'Khủng long nhanh nhẹn', '💨'], ['🦖', 'Khủng long chiến binh', '🛡️'], ['🦕', 'Khủng long khổng lồ', '🌴'], ['🐉', 'Rồng khủng long', '🔥'], ['🐲', 'Vua khủng long', '👑']]),
      S: ['#FEF3C7,#FDE68A', '#FEF3C7,#FCD34D', '#DCFCE7,#86EFAC', '#D9F99D,#65A30D', '#BEF264,#4D7C0F', '#A7F3D0,#047857', '#6EE7B7,#065F46', '#FDBA74,#9A3412', '#FDE047,#B45309'] },
    dragon: { n: 'Rồng', e: '🐉', L: mk([['🥚', 'Trứng rồng', ''], ['🥚', 'Trứng rồng đang nứt', '💥'], ['🦎', 'Rồng sơ sinh', '💧'], ['🐉', 'Rồng con', '💨'], ['🐉', 'Rồng lửa nhỏ', '🔥'], ['🐉', 'Rồng chiến binh', '🛡️'], ['🐲', 'Rồng mây', '☁️'], ['🐲', 'Rồng thần', '⚡'], ['🐲', 'Long vương', '👑']]),
      S: ['#E0F2FE,#BAE6FD', '#E0F2FE,#7DD3FC', '#CFFAFE,#22D3EE', '#BAE6FD,#0284C7', '#FECACA,#DC2626', '#C7D2FE,#4338CA', '#E0E7FF,#6366F1', '#4C1D95,#1E1B4B', '#7C3AED,#020617'] },
    phoenix: { n: 'Phượng hoàng', e: '🦅', L: mk([['🥚', 'Trứng lửa', ''], ['🥚', 'Trứng lửa đang nứt', '🔥'], ['🐣', 'Chim lửa non', '🔥'], ['🐥', 'Chim lửa con', '🔥'], ['🐦', 'Chim lửa nhanh nhẹn', '💨'], ['🦅', 'Chim lửa dũng mãnh', '🔥'], ['🦚', 'Chim lửa rực rỡ', '✨'], ['🦅', 'Phượng hoàng', '☀️'], ['🦚', 'Phượng hoàng lửa', '👑']]),
      S: ['#FFEDD5,#FDBA74', '#FFEDD5,#FB923C', '#FEF3C7,#F59E0B', '#FED7AA,#EA580C', '#FECACA,#EF4444', '#FDBA74,#C2410C', '#FDE68A,#DC2626', '#F97316,#7C2D12', '#FDE047,#B91C1C'] },
    unicorn: { n: 'Kỳ lân', e: '🦄', L: mk([['🥚', 'Trứng cầu vồng', ''], ['🥚', 'Trứng cầu vồng đang nứt', '🌈'], ['🐴', 'Ngựa thần sơ sinh', '🌸'], ['🦄', 'Kỳ lân con', '🌈'], ['🦄', 'Kỳ lân nhanh nhẹn', '💨'], ['🦄', 'Kỳ lân ánh sao', '⭐'], ['🦄', 'Kỳ lân cầu vồng', '🌈'], ['🦄', 'Kỳ lân thần', '✨'], ['🦄', 'Vua kỳ lân', '👑']]),
      S: ['#FCE7F3,#F9A8D4', '#FCE7F3,#F472B6', '#FAE8FF,#E879F9', '#EDE9FE,#C084FC', '#FCE7F3,#EC4899', '#E0E7FF,#818CF8', '#FDF4FF,#D946EF', '#A78BFA,#6D28D9', '#F0ABFC,#7E22CE'] }
  };
  /* loài bé đã chọn: kho (thu-cung/<bé>) hoặc bản trên máy; chưa chọn thì Anh Phong mặc định khủng long, Thanh Nghị là quả trứng bí ẩn */
  /* tiến độ thú chỉ tăng (giống prog trong nuoithu.html): bản nào cao hơn thì đúng hơn, bằng nhau mới so giờ lưu (sửa 23/11/2026) */
  function tcProg(o) { o = o || {}; var f = o.fw || {}; return (+o.base || 0) + (+o.grow || 0) + (+o.xuSpent || 0) + (+o.xuWin || 0) + (+f.w || 0) + (+f.l || 0) + (+o.adj || 0) * 100000; }
  /* 02/12/2026: thêm bản ghi nhớ thú lấy từ kho lần trước (thu_hien_v1, chỉ để hiện hình, không gửi lên kho)
     → mở trang là thấy ngay thú hiện nay, không hiện thú cũ của máy này 1–2 giây rồi mới đổi */
  function tcPick(a, b) { if (!(a && b)) return a || b || null; var pa = tcProg(a), pb = tcProg(b); return pa !== pb ? (pa > pb ? a : b) : ((+a.t || 0) >= (+b.t || 0) ? a : b); }
  function tcOf(kid) { return nho('c' + kid, function () { return tcOf0(kid); }); }
  function tcOf0(kid) { var a = lsGet('thu_cung_v1', {})[kid] || null, b = D && D.tc && D.tc[kid] || null; if (!b) b = lsGet('thu_hien_v1', {})[kid] || null; return tcPick(a, b) || {}; }
  function tcKeep(n) { var o = {}; KIDS.forEach(function (k) { if (n.tc[k]) o[k] = n.tc[k]; }); if (Object.keys(o).length) lsSet('thu_hien_v1', Object.assign(lsGet('thu_hien_v1', {}), o)); }
  /* Tên các cấp và hình vẽ (img/thu/<loài><cấp>.webp, bố mẹ tạo bằng Gemini 20/11/2026) */
  var PNAMES = { dino: ['Trứng khủng long', 'Khủng long sơ sinh', 'Khủng long tập đi', 'Khủng long chạy nhảy', 'Khủng long khiên lá', 'Khủng long phiêu lưu', 'Khủng long gầm vang', 'Hiệp sĩ khủng long', 'Vua khủng long'],
    dragon: ['Trứng rồng', 'Rồng sơ sinh', 'Rồng con tập bay', 'Rồng con phun lửa', 'Rồng cưỡi mây', 'Rồng giữ ngọc', 'Rồng sấm sét', 'Hiệp sĩ rồng', 'Long vương'],
    phoenix: ['Trứng lửa', 'Chim lửa sơ sinh', 'Chim lửa tập bay', 'Chim lửa nhỏ', 'Chim lửa tung cánh', 'Phượng hoàng trẻ', 'Phượng hoàng rực lửa', 'Hiệp sĩ phượng hoàng', 'Phượng hoàng vương'],
    unicorn: ['Trứng sao trời', 'Kỳ lân sơ sinh', 'Kỳ lân tập đi', 'Kỳ lân chạy nhảy', 'Kỳ lân bờm sao', 'Kỳ lân phi nước đại', 'Kỳ lân sấm sét', 'Hiệp sĩ kỳ lân', 'Vua kỳ lân'] };
  Object.keys(PNAMES).forEach(function (k) { SPECIES[k].L = PNAMES[k].map(function (n, i) { return [STEPS[i], 'sp:' + k + ':' + i, n, '']; }); });
  SPECIES.unicorn.S = ['#E0E7FF,#A5B4FC', '#E0E7FF,#818CF8', '#DBEAFE,#93C5FD', '#E0F2FE,#60A5FA', '#EDE9FE,#8B5CF6', '#C7D2FE,#4F46E5', '#BFDBFE,#1D4ED8', '#312E81,#1E1B4B', '#4C1D95,#0F172A'];
  /* hình của một cấp: mã 'sp:<loài>:<cấp>' thành ảnh, còn lại là biểu tượng chữ */
  function picOf(e, sz) { var m = /^sp:(\w+):(\dg?)$/.exec(String(e)); if (!m) return e; sz = sz || '1em';
    return '<img src="img/thu/' + m[1] + m[2] + '.webp" alt="" draggable="false"' + (m[2].charAt(0) === '9' ? ' onerror="this.onerror=null;this.src=\'img/thu/' + m[1] + '8' + m[2].slice(1) + '.webp\'"' : '') + ' style="width:' + sz + ';height:' + sz + ';object-fit:contain;vertical-align:middle">'; }
  function spOf(kid) { var s = tcOf(kid).sp; return SPECIES[s] ? s : (kid === 'anhphong' ? 'dino' : 'egg'); }
  /* 🌸 bé gái (bố mẹ chốt 12/12/2026, phương án A): tên 3 giai đoạn cuối nữ tính; loài có ảnh riêng (GPIC) dùng ảnh img/thu/<loài>7g, 8g, 9g.webp.
     Mốc điểm lớn, chỉ số, sức mạnh y như các bạn; chỉ đổi tên và hình */
  var GNAMES = { unicorn: ['Kỳ lân cầu vồng', 'Nữ hiệp kỳ lân', 'Nữ hoàng kỳ lân'], dragon: ['Rồng sấm sét', 'Nữ hiệp rồng', 'Long nữ'],
    phoenix: ['Phượng hoàng rực lửa', 'Nữ hiệp phượng hoàng', 'Phượng hậu'], dino: ['Khủng long gầm vang', 'Nữ hiệp khủng long', 'Nữ hoàng khủng long'] };
  var GPIC = { unicorn: 1, dragon: 1, phoenix: 1, dino: 1 }, GL = {};   // 13/12/2026: thêm hình nữ cho rồng, phượng hoàng, khủng long (Gemini, bố mẹ duyệt)
  function isGirl(kid) { try { return !!(window.BANK && BANK.girl && BANK.girl(kid)); } catch (e) { return false; } }
  /* danh sách giai đoạn của loài sp theo bé (bé gái có tên, ảnh riêng) */
  function petsL(kid, sp) { var S = SPECIES[sp]; if (!S) return SPECIES.egg.L; if (!isGirl(kid) || !GNAMES[sp]) return S.L;
    if (!GL[sp]) GL[sp] = S.L.map(function (x, i) { return i < 6 ? x : [x[0], GPIC[sp] && i >= 7 ? 'sp:' + sp + ':' + i + 'g' : x[1], GNAMES[sp][i - 6], x[3]]; });
    return GL[sp]; }
  /* hình Thức tỉnh ★5 của loài sp theo bé */
  function pic9(kid, sp) { return 'sp:' + sp + ':9' + (isGirl(kid) && GPIC[sp] ? 'g' : ''); }
  function petsOf(kid) { return petsL(kid, spOf(kid)); }
  function sceneOf(kid, i) { return SPECIES[spOf(kid)].S[i]; }

  /* Bố mẹ bù năng lượng linh vật: những ngày này tính như đã đạt mục tiêu Toán/TV (+5 ⚡), không cộng trùng nếu dữ liệu sau đó về đủ.
     19/11/2026: bù cho Anh Phong vì bài Toán/TV hôm đó chưa gửi được lên kho (lỗi đã sửa ở bản 0025). */
  var SUB_BU = { anhphong: ['2026-11-19'], thanhnghi: [] };
  /* Bù tương tự cho phần tiếng Anh (+10 ⚡): ngày này tính như đã học đủ bài tiếng Anh, không cộng trùng.
     19/11/2026: Anh Phong đã học 5 từ mới, ôn tập, mở rương báu nhưng phần năng lượng tiếng Anh chưa được ghi nhận; bố mẹ bù +10. */
  var EN_BU = { anhphong: ['2026-11-19'], thanhnghi: [] };
  function enOk(kid, k) { if (isMN(kid)) return !!(mnDays(kid)[k] || {}).en; if (cupN5(kid, k)) { var rn = D.vd[kid][k]; return !!(rn && (rn.newDone || rn.done)); } if (isNL(kid) && k >= NL2_FROM) return nlDay(kid, k).buoi; var r5 = D.vd[kid][k]; if (cup5(kid, k)) return !!(r5 && (r5.newDone || r5.done)) || (EN_BU[kid] || []).indexOf(k) >= 0; return dayDone(r5) || (EN_BU[kid] || []).indexOf(k) >= 0; }
  function subOk(kid, k) { if (isMN(kid)) { var mx = mnDays(kid)[k] || {}; return !!(mx.so && mx.chu); } if (isNL(kid) && k >= NL2_FROM) { var c = nlDay(kid, k); return c.buoi && (c.pr >= 1 || c.ng >= 2 || c.nh >= 2); }   /* 🧑 học thêm 1 bài: Luyện thêm, bài ngữ pháp hoặc bài nghe thứ hai */
    if (!appOf(kid)) return chestCheck(D.vd[kid][k], D.pl[kid], k, kid).ok;
    if (cup5(kid, k)) return subCnt(kid, k) >= 1;   /* 16/12: Toán +5, Tiếng Việt +5 riêng từng môn (subXu) */
    if (cup3(kid, k)) return subNew(kid, k) || (SUB_BU[kid] || []).indexOf(k) >= 0;   /* 🪙 anh chốt 15/12: xu môn lớp = học 1 bài chưa đạt 3 sao (như điểm cúp) */
    var s = D.sj[kid][k]; return (s && s.q >= D.goal[kid]) || (SUB_BU[kid] || []).indexOf(k) >= 0; }
  /* ---- XU nuôi thú (bố mẹ chốt 21/11/2026, chung cho mọi bé) ----
     xong tiếng Anh +15 · đạt mục tiêu Toán/TV/Văn +10 · mở rương báu ngẫu nhiên +5…+10 (cố định theo bé và ngày, máy nào cũng như nhau) · mỗi bài làm tốt +2 (tối đa 5 bài/ngày)
     học liền 7 ngày +20 · xếp hạng tuần (từ 50 điểm) hạng 1→6: +50/+40/+30/+20/+20/+20 · thắng đấu thú (tính trong Nuôi thú) */
  /* bố mẹ chốt lại 21/11 (tối): bài làm tốt tối đa 3 bài tiếng Anh + 2 bài Toán/TV/Văn mỗi ngày; lần đầu làm tốt một bài +2 xu (mọi bé);
     xếp hạng tuần (từ 50 điểm) hạng 1→6: +50/+40/+30/+20/+20/+20 */
  var XU = { en: 15, sub: 10, chest: [5, 10], good: 2, goodEn: 3, goodSub: 2, first: 2, streak: 20, rank: [50, 40, 30, 20, 20, 20, 20, 20, 20, 20], prog: 30, progMin: 10, team: 10, teamMin: 400 };   // 12/12/2026 thêm Su (7 bạn): hạng 7 cũng +20 xu và rương Thường–Hiếm (bố mẹ chọn)   // bố mẹ chốt 21/11 tối: tiến bộ nhất tuần +30, cả nhóm từ 400 điểm mỗi bạn +10   // bố mẹ chốt 21/11 tối: bỏ +10 xu khi tuần đạt từ 60 điểm
  /* 🏆 thưởng hạng tuần mới cho các bé (anh chọn phương án A 15/12/2026, từ tuần 14/12–20/12): +100/+80/+65/+50/+40, hạng 6–10 +30 xu;
     rương (anh sửa 15/12): hạng 1 Huyền thoại (3 mảnh), 2 Sử thi–Huyền thoại (40% HT), 3 Sử thi, 4–6 Hiếm hoặc Sử thi (40% Sử thi), 7–10 Hiếm — nuoithu.html rkRoll.
     Người lớn cũng áp dụng (anh chốt 15/12 10:01). Các tuần trước giữ XU.rank. */
  var RKA_FROM = '2026-12-14'; XU.rankA = [100, 80, 65, 50, 40, 30, 30, 30, 30, 30];
  function rkXu(kid, w) { return w >= RKA_FROM ? XU.rankA : XU.rank; }   // anh chốt 15/12: người lớn cũng theo luật mới
  /* dòng xu tuần ngắn cho các khung giải thích (đúng luật hạng của tuần này) */
  function rkLine(kid) { var a = rkXu(kid, monday(today())).slice(0, 6); while (a.length > 1 && a[a.length - 1] === a[a.length - 2]) a.pop(); return 'xếp hạng tuần +' + a.join('/+') + ', trên 70 điểm/tuần +' + PASS_XU + ', tiến bộ nhất tuần +' + XU.prog; }
  var RKA_TXT = 'hạng 1 <b>Huyền thoại</b>, hạng 2 <b>Sử thi–Huyền thoại</b>, hạng 3 <b>Sử thi</b>, hạng 4–6 <b>Hiếm hoặc Sử thi</b>, hạng 7–10 <b>Hiếm</b>';
  /* 🏆 Thuộc chắc → xu (bố mẹ chốt 22/11/2026): mỗi mốc 50 từ thuộc chắc +150 xu. Bạn học cùng: mọi mốc;
     Anh Phong: mốc từ 401 từ trở đi (450, 500…); Thanh Nghị: từ 601 trở đi (650, 700…). Đọc từ sổ sao Từ vựng ("🏆 Thuộc chắc N từ"). */
  XU.mast = 150; var MAST_XU_FROM = { anhphong: 400, thanhnghi: 600 };
  var MAST_RE = /^🏆 Thuộc chắc (\d+) từ/;
  function mastMiles(kid) {   // [{n, t}] các mốc đã thưởng được tính xu, mỗi mốc một lần
    var from = MAST_XU_FROM[kid] || 0, seen = {}, out = [];
    try { BANK.vocabLed(kid).forEach(function (e) { var m = e && e.v > 0 && MAST_RE.exec(String(e.r)); if (!m) return; var n = +m[1]; if (n > from && !seen[n]) { seen[n] = 1; out.push({ n: n, t: +e.t }); } }); } catch (e) { }
    return out;
  }
  function goodDays(kid) {   // mỗi ngày: số bài làm tốt tiếng Anh (en), Toán/TV/Văn (sub), số bài lần đầu làm tốt (first)
    var m = {}, NLk = isNL(kid);
    function add(e, f) { if (!e || !(e.v > 0)) return; var d = ymdOf(e.t), x = m[d] || (m[d] = { en: 0, sub: 0, first: 0, hard: 0, nl: NLk, c5: cup5(kid, d) || cupN5(kid, d) }); x[f]++; if (f === 'en' && (LS_HARD_RE.test(String(e.r)) || d >= CUP5_FROM && !NLk && /^🎧 Luyện nghe/.test(String(e.r)))) x.hard++; }
    try { BANK.vocabLed(kid).forEach(function (e) { if ((!e.k || e.k === 'auto') && !/^📌/.test(String(e.r)) && !MAST_RE.test(String(e.r))) add(e, 'en'); }); } catch (e) { }
    try { BANK.extList(kid).forEach(function (e) { if (!/^(toan|tv|van)$/.test(e.src) || e.k === 'cup') return; add(e, e.k === 'first' || e.k === 'lesson' ? 'first' : 'sub'); }); } catch (e) { }
    return m;
  }
  function goodN(g) { return g && !g.c5 ? Math.min(g.nl ? XU.goodNL : XU.goodEn, g.en) + Math.min(XU.goodSub, g.sub) : 0; }
  /* 🎧 bài Luyện nghe Khó làm tốt (bố mẹ chốt 08/12/2026): +3 xu thay vì +2 — cộng thêm 1 xu cho mỗi bài Khó nằm trong 3 bài tiếng Anh được tính */
  var LS_HARD_RE = /^🎧 Luyện nghe Khó/; XU.hardLs = 1;
  function goodHardN(g) { return g && !g.c5 ? Math.min(g.hard || 0, g.nl ? XU.goodNL : XU.goodEn, g.en) : 0; }
  XU.goodNL = 5; XU.busy = 8;   /* 🧑 Hôm nay bận +8 (bố mẹ chốt 12/12/2026) */   /* 🧑 người lớn (bố mẹ chốt 12/12/2026): tối đa 5 bài tiếng Anh làm tốt có xu mỗi ngày */
  function chestXu(kid, d) { var h = 2166136261, s = 'ruong|' + kid + '|' + d, C = d >= CUP5_FROM ? CHEST5 : XU.chest; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return C[0] + ((h >>> 0) % (C[1] - C[0] + 1)); }
  function ymdOf(t) { var d = new Date(+t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /* 🎁 rương đồ theo hạng tuần của cả 6 bạn. Tính như xu xếp hạng (từ WIN_MIN điểm, bằng điểm thì cùng hạng), chỉ các tuần đã chốt từ tuần RK_FROM. Nuôi thú đọc để trao rương.
     Bố mẹ chốt 29/11/2026 (từ tuần RK_NEW 23/11–29/11): hạng 1 → 1 món Sử thi–Huyền thoại; hạng 2, 3 → Hiếm–Huyền thoại; hạng 4, 5, 6 → Thường–Hiếm.
     Tuần 16/11–22/11 giữ luật cũ (chốt 22/11): chỉ hạng 1 (từ Hiếm trở lên) và hạng 2 (Thường). */
  var RK_FROM = '2026-11-16', RK_NEW = '2026-11-23';
  function rankChests(kid) {
    if (!D) return []; var out = [];
    Object.keys(D.lg).sort().forEach(function (w) {
      var L = D.lg[w]; if (!L || !L.s || w < RK_FROM) return; var sc = L.s, me = +sc[kid] || 0; if (me < WIN_MIN) return;
      var better = {}; grpOf(kid).forEach(function (k) { var v = +sc[k] || 0; if (v > me) better[v] = 1; }); var r = Object.keys(better).length + 1;
      if (r <= (w < RK_NEW ? 2 : 10)) out.push({ wk: w, r: r, s: me });
    });
    return out;
  }
  /* 🔁 ngày bé học lại (BANK.NEWKID có after): ngày đầu tiên từ after có xong tiếng Anh / môn lớp / bài làm tốt */
  var NKA = { d: null, m: {} };
  if (window.BANK) BANK._nkAuto = function (kid, after) {
    if (!D) return null; if (NKA.d !== D) { NKA.d = D; NKA.m = {}; } if (NKA.m[kid]) return NKA.m[kid];   /* 12/12/2026: chưa có ngày bắt đầu thì tính lại (trước đây nhớ 'chưa có' nên quà chào và xu ×2 chỉ hiện sau khi tải lại trang) */
    var best = null, vd = D.vd[kid] || {}, sj = D.sj[kid] || {}, gd = goodDays(kid);
    function see(d) { if (d >= after && (!best || d < best)) best = d; }
    Object.keys(vd).forEach(function (d) { if (enOk(kid, d)) see(d); });
    Object.keys(sj).forEach(function (d) { if (subOk(kid, d)) see(d); });
    Object.keys(gd).forEach(see);
    if (isMN(kid)) { var md = mnDays(kid); Object.keys(md).forEach(function (d) { var x = md[d]; if (x.so || x.chu || x.en || x.kp) see(d); }); }   /* 🌷 Sam: ngày đầu tiên qua một trạm */
    return (NKA.m[kid] = best);
  };
  function xpParts(kid) {
    var o = { en: 0, sub: 0, chest: 0, good: 0, streak: 0, week: 0 }, vd = D.vd[kid], sj = D.sj[kid];
    o.chestXu = 0; Object.keys(vd).forEach(function (k) { if (chestOn(kid, k)) { o.chest++; o.chestXu += chestXu(kid, k); } });
    var ed = {}; o.enXu = 0; o.en5 = 0; Object.keys(vd).concat(EN_BU[kid] || []).forEach(function (k) { if (!ed[k] && enOk(kid, k)) { ed[k] = 1; o.en++; o.enXu += enXu(kid, k); } });
    Object.keys(vd).forEach(function (k) { o.en5 += en5Xu(kid, k); });
    var bd = {}; o.busy = 0; if (isNL(kid)) Object.keys(vd).forEach(function (k) { if (!ed[k] && nlBusyOk(kid, k)) { bd[k] = 1; o.busy++; } });   /* 😮‍💨 ngày bận của người lớn */
    var sd = {}; o.subXu = 0; Object.keys(sj).concat(SUB_BU[kid] || []).forEach(function (k) { if (!sd[k] && subOk(kid, k)) { sd[k] = 1; o.sub++; o.subXu += subXu(kid, k); } });
    var gd = goodDays(kid); o.first = 0; Object.keys(gd).forEach(function (d) { if (d >= START) { o.good += goodN(gd[d]); o.goodHard = (o.goodHard || 0) + goodHardN(gd[d]); o.first += gd[d].first; } });
    var shd = (D.sh[kid] && D.sh[kid].used) || {};   /* 🛡️ anh chốt 25/12/2026: ngày khiên giữ cũng nối chuỗi xu, như chuỗi sao */
    var days = Object.keys(ed).concat(Object.keys(bd), Object.keys(shd).filter(function (d) { return !ed[d] && !bd[d]; })).sort(), run = 0, prev = null;
    var stD = {}; days.forEach(function (d) { run = prev && addD(prev, 1) === d ? run + 1 : 1; prev = d; if (run % 7 === 0) { o.streak++; stD[d] = 1; } });
    var MUL = window.BANK && BANK.xuMul ? function (d) { return BANK.xuMul(kid, d); } : function () { return 1; };
    var GK = grpOf(kid);   // 🧑 so trong cùng nhóm (bé / người lớn)
    o.nb = 0; var CUPF = (window.BANK && BANK.nbCupFrom) || '9999-12-31';   // 🌱 xu thêm của bạn mới (×2 / ×1,5 trong 14 ngày đầu, bố mẹ chốt 12/12/2026)
    Object.keys(D.lg).forEach(function (w) {
      var L = D.lg[w], sc = (L && L.s) || {}, me = +sc[kid] || 0; if (!L) return; var w0 = o.week;
      var pv = D.lg[addD(w, -7)];   // 🌱 tiến bộ nhất so với tuần trước (tăng từ XU.progMin điểm)
      if (pv && pv.s) { var dl = function (k) { return (+sc[k] || 0) - (+pv.s[k] || 0); }, best = Math.max.apply(null, GK.map(dl)); if (best >= XU.progMin && dl(kid) === best) o.week += XU.prog; }
      if (w >= PASS_FROM) { if (me >= PASS_MIN) o.week += PASS_XU; }   // 🎯 từ tuần 14/12: mỗi bạn trên 70 điểm +30 xu
      else if (GK.reduce(function (a, k) { return a + (+sc[k] || 0); }, 0) >= teamMinOf(GK, w, sc)) o.week += XU.team;   // 🤝 mục tiêu chung cả nhóm (đến tuần 7/12)
      if (me >= WIN_MIN) { var better = {}; GK.forEach(function (k) { var v = +sc[k] || 0; if (v > me) better[v] = 1; }); var r = Object.keys(better).length, RX = rkXu(kid, w); if (r < RX.length) o.week += RX[r]; }
      var mw = MUL(addD(w, 6)); if (mw > 1 && addD(w, 6) < CUPF) o.nb += Math.round((o.week - w0) * (mw - 1));   // xu tuần tính theo ngày chốt tuần (Chủ nhật)
    });
    o.mast = mastMiles(kid).length;
    /* 🏅 xu huy chương Toán, Tiếng Việt / Ngữ văn (bố mẹ chốt 02/12/2026): Đồng 3, Bạc 6, Vàng 12, Kim cương 25, Huyền thoại 50; ứng dụng Từ vựng tính sẵn (mxu), chỉ huy chương đạt từ ngày bật */
    o.mh = 0; try { var tt = window.BANK && BANK.title && BANK.title(kid); o.mh = Math.max(0, +(tt && tt.mxu) || 0); } catch (e) { }
    var hx = 0; try { hx = Math.max(0, +((BANK.title(kid) || {}).hxu) || 0); } catch (e) { }   /* 🏅 xu huy hiệu mới 'hm_…' (26/12/2026), tuvung.html ghi */
    if (isMN(kid)) o.mh = BANK.mnBadgeXu(kid);   /* 🌷 Sam: xu huy hiệu tính thẳng từ sổ, không cần mở Huy hiệu */
    o.mh += hx;
    o.itmc = itmcXu(kid); o.tn = tnXu(kid); o.ls = lsXu(kid); o.vt = vtXu(kid); o.tnc = srcXu(kid, 'tnc', /^tncx(\d+)$/) + srcXu(kid, 'tusach', /^tsx(\d+)$/); o.nc = ncXu(kid) + ncXu(kid, null, 'sau'); o.px = pxXu(kid); o.mn = mnXu(kid); o.ml = mlXu(kid);   /* 🌷 Sam: xu trạm học, rương, chuyên cần, mốc (dòng 'mn') */   /* 🪙 bố mẹ cộng xu (10/12/2026) + xu từ lần đổi sao cũ (đổi sao đã bỏ bản 0112) */   /* 📜 xu Lịch sử Việt Nam: thưởng thêm, ngoài bài học hằng ngày */   /* 🧮 xu tính nhanh (06/12/2026) */   /* 🏅 Luyện thi ITMC (06/12/2026): xu theo từng dòng sao ITMC, luật riêng ở BANK.ITMC */
    var NK = window.BANK && BANK.newKid && BANK.newKid(kid), NF = NK && BANK.nkStart ? BANK.nkStart(kid) : null;
    o.gift = 0; o.nbD = {};   // nbD: phần xu nhân thêm của bạn mới theo từng ngày (để "hôm nay +N" khớp số xu đang có)
    if (NK && NF && today() >= NF) {
      o.gift = NK.gift || 0;   // 🎁 quà chào mừng / bắt đầu lại (một lần)
      for (var i = 0; i < NK.x2 + NK.x15; i++) { var d = addD(NF, i), m = MUL(d) - 1; if (d > today()) break; if (m <= 0) continue;
        var g = gd[d], gx = g && d >= START ? goodN(g) * XU.good + goodHardN(g) * XU.hardLs + g.first * XU.first : 0, x;
        if (d >= CUPF) x = isMN(kid) ? mnNbXu(kid, d) : (ed[d] ? enXu(kid, d) : bd[d] ? XU.busy : 0) + en5Xu(kid, d) + (sd[d] ? subXu(kid, d) : 0) + gx + mlXu(kid, d);   /* 🪜 21/12: xu các mức Toán/TV cũng nhân */   /* 🏆 bố mẹ chốt 13/12: từ CUPF chỉ nhân xu bài học tính cúp đua tuần (không rương, chuỗi, mốc, hạng tuần, ITMC, Lịch sử, tính nhanh, truyện) */
        else { x = (isMN(kid) ? mnXu(kid, d) : (ed[d] ? enXu(kid, d) : bd[d] ? XU.busy : 0) + en5Xu(kid, d) + (sd[d] ? subXu(kid, d) : 0)) + (chestOn(kid, d) ? chestXu(kid, d) : 0) + (stD[d] ? XU.streak : 0) + gx + itmcXu(kid, d) + tnXu(kid, d) + lsXu(kid, d);
          mastMiles(kid).forEach(function (q) { if (ymdOf(q.t) === d) x += XU.mast; }); }
        o.nb += Math.round(x * m); o.nbD[d] = Math.round(x * m); }
    }
    o.xp = (isMN(kid) ? o.mn : o.enXu + o.subXu + o.en5 + (o.busy || 0) * XU.busy) + o.chestXu + o.good * XU.good + (o.goodHard || 0) * XU.hardLs + o.first * XU.first + o.streak * XU.streak + o.week + o.mast * XU.mast + o.mh + o.itmc + o.tn + o.ls + o.vt + (o.tnc || 0) + o.nc + o.px + o.ml + o.nb + o.gift; return o;
  }
  /* 🧮 xu tính nhanh: dòng src 'tn' của BANK; 'tnd<xu>' cộng theo ngày, tối đa BANK.TN.cap/ngày; 'tnm<xu>' mốc một lần (bỏ dòng trùng key) */
  function tnXu(kid, day) {
    var n = 0, seen = {}, dd = {}, cap = (window.BANK && BANK.TN && BANK.TN.cap) || 10;
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === 'tn' && /^tn([dm])(\d+)$/.exec(e.k || ''); if (!m) return; var d = ymdOf(e.t); if (day && d !== day) return;
      if (m[1] === 'm') { if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[2]; } else dd[d] = (dd[d] || 0) + (+m[2]);
    }); } catch (e) { }
    Object.keys(dd).forEach(function (d) { n += Math.min(cap, dd[d]); }); return n;
  }
  /* 🪙 xu bố mẹ cộng (src 'px', k 'px<xu>') và xu đổi từ sao (src 'sx', k 'sx<xu>') — BANK.pxAdd; 'sx' chỉ còn dòng cũ (đổi sao đã bỏ ở bản 0112), vẫn tính để xu đã có không đổi */
  function pxXu(kid, day) {
    var n = 0;
    try { BANK.extList(kid).forEach(function (e) { var m = e && (e.src === 'px' || e.src === 'sx') && /^(?:px|sx)(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return; n += +m[1]; }); } catch (e) { }
    return n;
  }
  /* 🚀 xu Học nâng cao của người lớn (tuvung.html, bố mẹ chốt 15/12/2026): dòng src 'nc', k 'ncx<xu>'; mỗi key chỉ tính một lần; không tính cúp, thi đua */
  function ncXu(kid, day, src) {
    var n = 0, seen = {}; src = src || 'nc';   /* 🔍 Học từ sâu (16/12/2026): cùng cách, dòng src 'sau' */
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === src && /^ncx(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  /* 📜 xu Lịch sử Việt Nam (lichsu.html): dòng src 'ls', k 'lsx<xu>'; mỗi key chỉ tính một lần */
  /* 🧠📚 xu Toán nâng cao (src 'tnc', k 'tncx<xu>') và Tủ sách (src 'tusach', k 'tsx<xu>'), anh chốt 19/12/2026; mỗi key tính một lần */
  function srcXu(kid, src, re, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === src && re.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  function lsXu(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === 'ls' && /^lsx(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  /* 👑 xu Vua tiếng Việt / Vua nhí (vuatv.html, anh chốt 15/12/2026): dòng src 'vt', k 'vtx<xu>'; mỗi key chỉ tính một lần.
     only 'd' = chỉ xu ván chơi trong ngày (key 'vt|d|…', tối đa BANK.VT.cap); không có = mọi xu (ván, mốc, bảng vàng tuần) */
  function vtXu(kid, day, only) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === 'vt' && /^vtx(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (only && String(e.key || '').indexOf('vt|' + only + '|') !== 0) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  /* 🪜 xu Toán, Tiếng Việt / Ngữ văn trên lớp theo các mức (muc.js, anh chốt 20–21/12/2026): dòng src 'toan'/'tv'/'van', k 'mlx<xu>'; mỗi key một lần */
  function mlXu(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && !e.void && /^mlx(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  /* 🌷 Sam (mầm non, mamnon.html, bố mẹ chốt 12/12/2026): mỗi trạm học xong là một dòng sổ src 'mn', key 'mn|t|<ngày>|<so|chu|en|kp>|<đúng>|<số câu>';
     rương báu 'mn|ch|<ngày>'; xu là dòng k 'mnx<xu>' (mỗi key tính một lần). Điểm ngày: trạm tiếng Anh 5, số + chữ cái 4, khám phá 2, đúng từ 90%/80% 2/1, rương 2. */
  function isMN(kid) { try { return !!(window.BANK && BANK.mn && BANK.mn(kid)); } catch (e) { return false; } }
  var MND = { d: null, m: {} };
  function mnDays(kid) {
    var ln = 0; try { ln = BANK.extList(kid).length; } catch (e) { }
    if (MND.d !== D) { MND.d = D; MND.m = {}; } if (MND.m[kid] && MND.m[kid].ln === ln) return MND.m[kid].o;   /* sổ thêm dòng thì tính lại */
    var o = {}, seen = {};
    try { BANK.extList(kid).forEach(function (e) { var k = e && e.src === 'mn' && String(e.key || ''); if (!k || seen[k]) return; seen[k] = 1; var m;
      if ((m = /^mn\|t\|(\d{4}-\d\d-\d\d)\|(so|chu|en|kp)\|(\d+)\|(\d+)$/.exec(k))) { var x = o[m[1]] || (o[m[1]] = {}); x[m[2]] = { c: +m[3], q: +m[4] }; }
      else if ((m = /^mn\|ch\|(\d{4}-\d\d-\d\d)$/.exec(k))) { (o[m[1]] || (o[m[1]] = {})).chest = 1; }
      else if ((m = /^mn\|on\|(\d{4}-\d\d-\d\d)\|(\d+)\|(\d+)$/.exec(k))) { (o[m[1]] || (o[m[1]] = {})).on = { c: +m[2], q: +m[3] }; }   /* 🔁 Ôn tập của bé (14/12/2026) */
    }); } catch (e) { }
    MND.m[kid] = { ln: ln, o: o }; return o;
  }
  function mnXu(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) {
      var m = e && e.src === 'mn' && /^mnx(\d+)$/.exec(e.k || ''); if (!m) return; if (day && ymdOf(e.t) !== day) return;
      if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1];
    }); } catch (e) { }
    return n;
  }
  /* 🌱 Sam: xu được nhân hệ số bạn mới (từ BANK.nbCupFrom): chỉ trạm học, chuyên cần, đủ 4 trạm (không rương, chuỗi, mốc, truyện) */
  function mnNbXu(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) { var k = e && e.src === 'mn' && String(e.key || ''), m = k && /^mn\|(t|cc|a4)\|/.test(k) && /^mnx(\d+)$/.exec(e.k || ''); if (!m || seen[k] || ymdOf(e.t) !== day) return; seen[k] = 1; n += +m[1]; }); } catch (e) { }
    return n;
  }
  /* 📚 Truyện cổ tích của Sam: xu hôm nay từ các dòng key 'mn|tc|', 'mn|tb|' và số truyện có xu hôm nay */
  function mnTcXu(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) { var k = e && e.src === 'mn' && String(e.key || ''), m = k && /^mn\|t[cb]\|/.test(k) && /^mnx(\d+)$/.exec(e.k || ''); if (!m || seen[k]) return; if (day && ymdOf(e.t) !== day) return; seen[k] = 1; n += +m[1]; }); } catch (e) { }
    return n;
  }
  function mnTcN(kid, day) {
    var n = 0, seen = {};
    try { BANK.extList(kid).forEach(function (e) { var k = e && e.src === 'mn' && String(e.key || ''); if (!k || seen[k] || !/^mn\|tc\|/.test(k) || !/^mnx[1-9]/.test(e.k || '') || ymdOf(e.t) !== day) return; seen[k] = 1; n++; }); } catch (e) { }
    return n;
  }
  /* 31/12/2026 anh chốt: nhiệm vụ và cúp "nghe 2 truyện" chỉ tính truyện nghe xong trong ngày (dòng 'mcu|truyen|', ghi lúc nghe xong); xu để dành từ hôm trước vẫn trả như cũ (mnTcN) nhưng không tính vào nhiệm vụ */
  var NGHE_FROM = '2027-01-01';
  function mnNghe(kid, day) {
    if (day < NGHE_FROM) return mnTcN(kid, day); var seen = {};
    try { BANK.extList(kid).forEach(function (e) { var k = e && e.src === 'mc' && String(e.key || ''); if (k && /^mcu\|truyen\|/.test(k) && ymdOf(e.t) === day) seen[k] = 1; }); } catch (e) { }
    return Object.keys(seen).length;
  }
  var MN2_FROM = '2026-12-15';
  function mnPts(kid, k) {
    var x = mnDays(kid)[k] || {}, q = 0, c = 0; ['so', 'chu', 'en', 'kp'].forEach(function (s) { if (x[s]) { q += x[s].q; c += x[s].c; } });
    /* 13/12/2026 bố mẹ chốt: bài học chính tối đa 11 điểm (Tiếng Anh 4, Số + Chữ cái 3, Khám phá 2, đúng từ 80% 1, rương 1), nghe Truyện cổ tích mỗi truyện +2, tối đa 2 truyện → đủ 15 */
    if (k >= MN2_FROM) {   /* 14/12/2026 bố mẹ chọn cách A (từ 15/12): 4 trạm 8 (Tiếng Anh 3, Số + Chữ 3, Khám phá 2), Ôn tập +2, đúng ngay từ 90% +1, rương +1, truyện thứ nhất +2, truyện thứ hai +1 → 15 */
      if (x.on) { q += x.on.q; c += x.on.c; }
      var n = mnNghe(kid, k), p2 = { en: x.en ? 3 : 0, sub: x.so && x.chu ? 3 : 0, more: x.kp ? 2 : 0, on: x.on ? 2 : 0, acc: q >= 12 && c / q >= 0.9 ? 1 : 0, chest: x.chest ? 1 : 0, tc: (n >= 1 ? 2 : 0) + (n >= 2 ? 1 : 0), sq: q, goal: 4, q: q, pct: q ? Math.round(c / q * 100) : 0, mn: x };
      p2.t = p2.en + p2.sub + p2.more + p2.on + p2.acc + p2.chest + p2.tc; return p2;
    }
    var p = { en: x.en ? 4 : 0, sub: x.so && x.chu ? 3 : 0, more: x.kp ? 2 : 0, acc: q >= 12 && c / q >= 0.8 ? 1 : 0, chest: x.chest ? 1 : 0, tc: Math.min(2, mnTcN(kid, k)) * 2, sq: q, goal: 4, q: q, pct: q ? Math.round(c / q * 100) : 0, mn: x };
    p.t = p.en + p.sub + p.more + p.acc + p.chest + p.tc; return p;
  }
  /* 🏅 xu ITMC: từ BANK.ITMC.xuFrom (09/12/2026) xu là dòng riêng k 'ix<xu>' (v = 0); trước đó tính theo xuOld trên dòng sao */
  function itmcXu(kid, day) { var n = 0; try { var I = window.BANK && BANK.ITMC; if (!I) return 0; var X = I.xuOld || I.xu, F = I.xuFrom || '9999-12-31', seen = {};
    BANK.extList(kid).forEach(function (e) { if (!e || e.src !== 'itmc') return; var d = ymdOf(e.t); if (day && d !== day) return;
      var m = /^ix(\d+)$/.exec(e.k || ''); if (m) { if (e.key) { if (seen[e.key]) return; seen[e.key] = 1; } n += +m[1]; return; }
      if (e.v > 0 && d < F) n += +X[e.k] || 0; }); } catch (e) { } return n; }
  /* xu kiếm được hôm nay (Quà hôm nay, dòng thú, "hôm nay +N" ở trang bé, Góc bố mẹ); 17/12/2026: cộng cả phần nhân thêm của bạn mới (xpParts.nbD) cho khớp số xu đang có */
  function xpToday(kid) { var t = today(), r = D.vd[kid][t], g = goodDays(kid)[t]; return mlXu(kid, t) + itmcXu(kid, t) + tnXu(kid, t) + lsXu(kid, t) + vtXu(kid, t) + srcXu(kid, 'tnc', /^tncx(\d+)$/, t) + srcXu(kid, 'tusach', /^tsx(\d+)$/, t) + ncXu(kid, t) + ncXu(kid, t, 'sau') + pxXu(kid, t) + (isMN(kid) ? mnXu(kid, t) : (enOk(kid, t) ? enXu(kid, t) : nlBusyOk(kid, t) ? XU.busy : 0) + en5Xu(kid, t) + subXu(kid, t)) + (chestOn(kid, t) ? chestXu(kid, t) : 0) + goodN(g) * XU.good + goodHardN(g) * XU.hardLs + (g ? g.first : 0) * XU.first + mastMiles(kid).filter(function (x) { return ymdOf(x.t) === t; }).length * XU.mast + (xpParts(kid).nbD[t] || 0); }
  function pet(kid) {
    /* không chờ tải dữ liệu học: vẽ ngay thú đã lưu trên máy, khỏi chớp hình mặc định khi mở trang */
    var tc = tcOf(kid), xp = (+tc.base || 0) + (+tc.grow || 0), L = petsOf(kid), i = 0;  // thú lớn nhờ được cho ăn (🐾 Nuôi thú)
    for (var j = 0; j < L.length; j++) if (xp >= L[j][0]) i = j;
    return { i: i, n: L.length, e: L[i][1], name: L[i][2], acc: L[i][3], xp: xp, from: L[i][0], next: L[i + 1] || null };
  }

  /* ---------- 📋 Nhật ký toàn diện: so số liệu hiện tại của từng bạn với lần ghi trước (nhatky/<bé>.last), có thay đổi thì ghi một dòng
     (mã cố định theo "trường + số cũ + số mới + ngày" nên nhiều máy cùng thấy một thay đổi chỉ thành một dòng).
     Số giảm bất thường (ngày học, bài luyện, câu đã làm, điểm lớn thú giảm; xu giảm hơn 30; sao giảm hơn 60) → dòng ĐỎ "tụt" và báo ở Góc bố mẹ.
     Số giảm phải thấy lại ở lần kiểm tra sau (cách ≥ 1 phút) mới ghi, tránh báo nhầm khi một lần tải dữ liệu bị thiếu. ---------- */
  var SNAP_AT = 0;
  /* 🪙 số xu đang có: MỘT công thức cho mọi nơi (trang chính, trang bé, Góc bố mẹ, thanh trên cùng, Nuôi thú) qua THIDUA.xuBal (17/12/2026, mục 9).
     rec: bản ghi thú cưng muốn dùng (Nuôi thú truyền trạng thái đang mở, Góc bố mẹ truyền bản vừa đọc); bỏ trống thì lấy bản tốt nhất (tcOf). */
  function balXu(kid, rec) { var tc = rec || tcOf(kid) || {}; if (famOf(kid) && !tc.rs1121) return 0; var xp = xpParts(kid).xp; if (tc.xu0 == null) return xp; return Math.max(0, xp - tc.xu0 - (+tc.xuSpent || 0) + (+tc.xuWin || 0)); }
  function snapOf(kid) {
    var vd = D.vd[kid] || {}, pl = D.pl[kid] || [], sj = D.sj[kid] || {}, tc = tcOf(kid) || {}, o = {};
    /* sửa 0062: tách xu kiếm được / xu đã tiêu, sao cộng / sao trừ — tiêu xu mua thức ăn, bố mẹ cho đổi sao là bình thường, không báo tụt */
    o.xu = balXu(kid);
    if (tc.xu0 != null) { o.xuk = xpParts(kid).xp + (+tc.xuWin || 0); o.xut = +tc.xuSpent || 0; }
    if (famOf(kid) && window.BANK && BANK.total && BANK.vocabBal(kid) != null) {
      o.sao = BANK.total(kid);
      var led = (BANK.vocabLed ? BANK.vocabLed(kid) : []).concat(BANK.extList ? BANK.extList(kid) : []);
      o.saoc = led.reduce(function (a, e) { return a + (+e.v > 0 ? +e.v : 0); }, 0); o.saot = led.reduce(function (a, e) { return a + (+e.v < 0 ? -e.v : 0); }, 0);
      /* sửa 0065: dòng sao bố mẹ hủy vẫn tính vào "đã cộng" và thêm vào "đã trừ / đã hủy" — bố mẹ hủy một dòng sao lớn không còn bị báo tụt nhầm */
      (BANK.voidList ? BANK.voidList(kid).map(function (e) { return +e.v || 0; }) : []).concat((BANK.vocabDel ? BANK.vocabDel(kid) : []).map(function (x) { return +String(x).split('|').pop() || 0; }))
        .forEach(function (v) { var a = Math.abs(v); o.saoc += a; o.saot += a; });
    }   // sao Từ vựng chưa tải xong thì bỏ qua, tránh ghi nhầm
    o.en = Object.keys(vd).filter(function (d) { return dayDone(vd[d]); }).length;
    o.lt = pl.filter(function (e) { return e && e.total > 0 && e.done >= e.total && !prLow(e); }).length;
    o.cau = Object.keys(sj).reduce(function (a, d) { return a + (+sj[d].q || 0); }, 0);
    if (tc.sp) o.g = (+tc.base || 0) + (+tc.grow || 0);
    return o;
  }
  var SNAP_F = { xu: ['🪙', 'Xu còn lại', 1e9], xuk: ['🪙', 'Xu đã kiếm được', 30], xut: ['🛒', 'Xu đã tiêu', 0], sao: ['⭐', 'Tổng sao', 1e9], saoc: ['⭐', 'Sao đã cộng', 60], saot: ['➖', 'Sao đã trừ / đã đổi', 60], en: ['📘', 'Ngày học xong tiếng Anh', 0], lt: ['🎯', 'Bài luyện thêm / luyện nghe làm trọn', 0], cau: ['🧮', 'Câu môn lớp đã làm', 0], g: ['🌱', 'Điểm lớn của thú', 0] };
  /* 31/12/2026: mốc vừa so của từng bạn giữ 1 giờ qua các lần tải lại trang; số liệu vẫn y như mốc và không có gì đang chờ xác nhận thì khỏi đọc lại mốc trên kho (trước đây mỗi lần tải bảng đọc đủ 16 mốc) */
  var MOC = 'td_moc_v1';
  function mocNho(kid, cur, last, pend) {
    try { var o = JSON.parse(sessionStorage.getItem(MOC) || '{}') || {}; if (!last) { var x = o[kid]; return !!(x && Date.now() - x.t < 36e5 && Object.keys(cur).every(function (f) { return cur[f] == null || cur[f] === x.l[f]; })); }
      if (Object.keys(pend).length) delete o[kid]; else o[kid] = { t: Date.now(), l: last }; sessionStorage.setItem(MOC, JSON.stringify(o)); } catch (e) { } return false;
  }
  async function snapLog() {
    var db = BANK.db; if (!db || !D || D.partial || D.ahead || !window.BANK || !BANK.log || Date.now() - SNAP_AT < 60000) return; SNAP_AT = Date.now();   // sửa 0064: lần tải thiếu/cũ, hoặc máy này còn phần học chưa gửi lên kho (ahead) thì không so — tránh máy khác thấy "tụt" nhầm
    var day = today();
    for (var i = 0; i < KIDS.length; i++) {
      var kid = KIDS[i], ref = db.doc('nhatky/' + kid), head = {}, cur = snapOf(kid);
      if (mocNho(kid, cur)) continue;
      try { var sn = await ref.get(); if (sn.metadata && sn.metadata.fromCache) continue; if (sn.exists) head = sn.data() || {}; } catch (e) { continue; }
      var last = head.last || null, pend = head.pend || {}, ch = false;
      if (!last) { await ref.set({ last: cur, pend: {}, t: Date.now() }).catch(function () { }); continue; }   // lần đầu: chỉ ghi mốc
      Object.keys(SNAP_F).forEach(function (f) {
        if (cur[f] == null || last[f] == null || cur[f] === last[f]) { if (pend[f]) { delete pend[f]; ch = true; } return; }
        var F = SNAP_F[f], d = cur[f] - last[f], bad = d < 0 && (-d > F[2]);
        if (d < 0) { var p = pend[f]; if (!(p && p.to === cur[f] && Date.now() - p.t >= 60000)) { if (!p || p.to !== cur[f]) { pend[f] = { to: cur[f], t: Date.now() }; ch = true; } return; } delete pend[f]; }
        BANK.log(kid, bad ? 'tut' : 'doi', F[0] + ' ' + F[1] + ': ' + last[f] + ' → ' + cur[f] + ' (' + (d > 0 ? '+' : '') + d + ')' + (bad ? ' ⚠️ giảm bất thường, cần xem lại' : ''),
          { id: ('s' + f + '_' + last[f] + '_' + cur[f] + '_' + day).replace(/[^a-z0-9_\-]/gi, ''), v: d, bal: cur[f], app: 'tong', x: { f: f } });
        last[f] = cur[f]; ch = true;
      });
      Object.keys(cur).forEach(function (f) { if (last[f] == null && cur[f] != null) { last[f] = cur[f]; ch = true; } });
      if (ch) await ref.set({ last: last, pend: pend, t: Date.now() }).then(function () { mocNho(kid, cur, last, pend); }, function () { }); else mocNho(kid, cur, last, pend);
    }
  }

  /* ---------- giao diện ---------- */
  var CSS = '.lg-x{margin:8px 0 2px;display:grid;gap:6px;font-size:14.5px;color:#334155}.lg-x>div{background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:7px 10px}.lg-tb{display:block;height:7px;border-radius:9px;background:#E2E8F0;margin-top:5px;overflow:hidden}.lg-tb i{display:block;height:100%;background:linear-gradient(90deg,#34D399,#059669)}' +
    '.td-card{background:#fff;border:2px solid #E2E8F0;border-radius:22px;padding:14px 16px;margin-top:16px}' +
    '.td-card h3{margin:0 0 8px;font-size:18px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.td-card h3 small{font-weight:600;color:#4F5D73;font-size:13px}' +
    '.lg-rows{display:grid;grid-template-columns:max-content minmax(90px,1fr) auto;gap:10px 14px;align-items:center;margin:8px 0}.lg-row{display:contents}.lg-row .np{max-width:none}.lg-row .np .npB{display:inline}' +
    '.lg-bar{height:16px;border-radius:99px;background:#F1F5F9;overflow:hidden;position:relative}.lg-bar i{display:block;height:100%;border-radius:99px;transition:width .6s}' +
    '.lg-bar i.anhphong{background:linear-gradient(90deg,#FDBA74,#EA580C)}.lg-bar i.thanhnghi{background:linear-gradient(90deg,#86EFAC,#15803D)}' +
    '.lg-pt{font-weight:800;font-size:18px;min-width:64px;text-align:right}.lg-pt small{font-size:12px;color:#4F5D73;font-weight:600}' +
    '.lg-lead{font-size:12px;font-weight:800;color:#B45309;background:#FEF3C7;border-radius:99px;padding:2px 8px;margin-left:4px}' +
    '.lg-meta{font-size:13.5px;color:#475569;margin-top:6px;line-height:1.5}' +
    '.lg-today{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.lg-today span{font-size:13px;border-radius:12px;padding:5px 9px;background:#F8FAFC;border:1.5px solid #E2E8F0;color:#475569}' +
    '.lg-tip{margin-top:8px;font-size:15px;color:#7C2D12;background:#FFF7ED;border:1.5px dashed #FDBA74;border-radius:14px;padding:7px 10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}.lg-tip span{background:#fff;border:1.5px solid #FED7AA;border-radius:10px;padding:3px 8px;font-size:14px}.lg-tip.ok{color:#166534;background:#ECFDF5;border-color:#86EFAC}' +
    '.lg-today span.ok{background:#ECFDF5;border-color:#86EFAC;color:#166534;font-weight:700}' +
    '.lg-last{margin-top:10px;font-size:14px;background:linear-gradient(90deg,#FEF3C7,#FFF7ED);border-radius:14px;padding:8px 12px}' +
    '.td-card details{margin-top:10px;font-size:14px;color:#334155}.td-card summary{cursor:pointer;font-weight:700;min-height:44px;display:flex;align-items:center}.td-card ul{margin:6px 0;padding-left:20px;line-height:1.6}' +
    '.lg-hist{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.lg-hist td,.lg-hist th{border-top:1px solid #F1F5F9;padding:6px 4px;text-align:left}' +
    '.pet{display:flex;gap:14px;align-items:center}.pet-scene{position:relative;width:118px;height:118px;flex:none;border-radius:24px;display:grid;place-items:center;overflow:hidden;box-shadow:inset 0 -10px 20px rgba(0,0,0,.08)}' +
    '.pet-e{line-height:1;animation:petBob 2.4s ease-in-out infinite;filter:drop-shadow(0 4px 4px rgba(0,0,0,.2))}.pet-a{position:absolute;font-size:24px;animation:petTw 2s ease-in-out infinite}' +
    '.pet-scene .pet-e{display:block;text-align:center;width:90%;height:90%;animation-name:petBob2}.pet-scene .pet-e img{display:block;width:100%!important;height:100%!important}@keyframes petBob2{0%,100%{transform:translateY(1%)}50%{transform:translateY(-4%)}}' +
    '.pet-a.a1{top:6px;right:8px}.pet-a.a2{bottom:6px;left:8px;animation-delay:1s}.pet-scene.top{box-shadow:0 0 0 3px #FBBF24,0 0 18px rgba(251,191,36,.8)}' +
    '.pet-info{flex:1;min-width:0}.pet-lv{font-size:13px;color:#4F5D73;font-weight:700}.pet-nm{font-size:20px;font-weight:800;margin:2px 0 6px}' +
    '.pet-bar{height:14px;border-radius:99px;background:#F1F5F9;overflow:hidden}.pet-bar i{display:block;height:100%;background:linear-gradient(90deg,#FDE047,#F59E0B);border-radius:99px}' +
    '.pet-nx{font-size:13.5px;color:#475569;margin-top:5px}.pet-td{display:inline-block;margin-top:6px;font-size:13px;font-weight:700;color:#B45309;background:#FFFBEB;border-radius:99px;padding:2px 10px}' +
    '@keyframes petBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}@keyframes petTw{0%,100%{opacity:.4;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}' +
    '.td-pop{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(15,23,42,.5);padding:20px}' +
    '.td-box{background:#fff;border-radius:26px;max-width:420px;width:100%;padding:24px 20px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3);border:3px solid #F59E0B;position:relative;overflow:hidden}' +
    '.td-box .big{font-size:84px;line-height:1.1;animation:petBob 1.6s ease-in-out infinite}.td-box b.t{display:block;font-size:24px;color:#B45309;margin:8px 0 4px}.td-box p{color:#334155;font-size:16px;margin:6px 0}' +
    '.td-box button{margin-top:14px;font-size:18px;font-weight:700;padding:12px 30px;border-radius:14px;border:0;background:#B45309;color:#fff;cursor:pointer}' +
    '.td-cf{position:fixed;top:-30px;z-index:100000;pointer-events:none;animation:tdFall linear forwards}@keyframes tdFall{to{transform:translateY(110vh) rotate(540deg)}}' +
    '@media (max-width:520px){.lg-rows{display:block}.lg-row{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;margin:10px 0}.lg-row .lg-bar{grid-column:1/-1;grid-row:2}.pet-scene{width:96px;height:96px}}' +
    '.lg-c>summary{list-style:none;cursor:pointer;display:block}.lg-c>summary::-webkit-details-marker{display:none}.lg-sum{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:15px;color:#334155;margin-top:4px}' +
    '.lg-more{font-weight:700;color:#2563EB;font-size:14px;margin-left:auto}.lg-c[open] .lg-more{display:none}.lg-mini h3{margin-bottom:2px}' +
    '.pet-line{margin-top:8px}.pet-line>summary{list-style:none;cursor:pointer;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;min-height:40px}.pet-line>summary::-webkit-details-marker{display:none}' +
    '.pl-n{font-weight:800;font-size:16px}.pl-n small{font-weight:600;opacity:.85}.pl-bar{flex:1;min-width:120px;max-width:260px;height:10px;border-radius:99px;background:rgba(255,255,255,.35);overflow:hidden}.pl-bar i{display:block;height:100%;background:#FDE047;border-radius:99px}' +
    '.pl-aw{flex-basis:100%;font-size:15px;font-weight:800}.pl-aw b{color:#FDE047;letter-spacing:1px;text-shadow:0 1px 2px rgba(0,0,0,.3)}.pl-aw i{font-style:normal;opacity:.55}.pl-aw u{text-decoration:none}.pl-x{font-size:13.5px;opacity:.95}.pl-how{margin-top:8px;background:rgba(255,255,255,.18);border-radius:12px;padding:8px 12px;font-size:14px;line-height:1.6}' +
    '.lg-meta{font-size:15px!important}.lg-today span{font-size:14.5px!important}.lg-self{margin-top:8px;font-size:15px;background:#ECFDF5;border-radius:12px;padding:7px 12px;color:#14532D}' +
    '.pl-x{font-size:15px!important;background:rgba(0,0,0,.22);border-radius:99px;padding:3px 10px}.pl-n{font-size:17px!important;text-shadow:0 1px 2px rgba(0,0,0,.25)}' +
    '.ms{padding:16px 18px}.ms-h{display:flex;align-items:center;gap:14px}.ms-ht{flex:1;min-width:0}.ms-ht h3{margin:0 0 2px;font-size:21px}.ms-sub{font-size:16px;color:#334155}' +
    '.ms-ring{--p:0;width:64px;height:64px;flex:none;border-radius:50%;display:grid;place-items:center;background:conic-gradient(#22C55E calc(var(--p)*1%),#E2E8F0 0)}.ms-ring b{width:50px;height:50px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:17px}' +
    '.ms-say{flex:none;width:56px;height:56px;border-radius:16px;border:2px solid #E2E8F0;background:#fff;font-size:26px;cursor:pointer;box-shadow:0 3px 0 #E2E8F0;touch-action:manipulation}.ms-say:active{transform:translateY(2px);box-shadow:0 1px 0 #E2E8F0}' +
    '.ms-list{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}' +
    '.ms-it{display:flex;align-items:center;gap:10px;min-height:60px;padding:8px 14px;border-radius:16px;border:2px solid #E2E8F0;background:#fff;text-align:left;font-family:inherit;color:#1E293B;cursor:pointer;box-shadow:0 3px 0 #E2E8F0;touch-action:manipulation}' +
    '.ms-it:active{transform:translateY(2px);box-shadow:0 1px 0 #E2E8F0}.ms-ck{width:30px;height:30px;flex:none;border-radius:50%;border:3px solid #CBD5E1;display:grid;place-items:center;font-weight:900;color:#fff;font-size:16px}' +
    '.ms-it.ok{background:#F0FDF4;border-color:#86EFAC;box-shadow:0 3px 0 #86EFAC}.ms-it.ok .ms-ck{background:#22C55E;border-color:#22C55E}.ms-it.ok .ms-t{color:#166534}' +
    '.ms-ic{font-size:26px;flex:none}.ms-t{flex:1;font-size:17px;font-weight:700;line-height:1.25}.ms-t small{display:block;font-weight:600;font-size:13.5px;color:#4F5D73}.ms-n{font-weight:800;font-size:16px;color:#475569;flex:none}' +
    '.ms-cups{display:flex;flex-wrap:wrap;gap:2px 4px;width:100%;min-height:44px;align-items:center;background:none;border:0;padding:2px 0;font:inherit;font-size:22px;line-height:1.2;cursor:pointer;touch-action:manipulation}.ms-cups i{font-style:normal;opacity:.28;filter:grayscale(1)}.ms-cups i.on{opacity:1;filter:drop-shadow(0 1px 1px rgba(146,64,14,.45))}' +
    '.ms-cup{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px;background:linear-gradient(135deg,#FFFBEB,#FEF3C7);border:2px solid #FCD34D;border-radius:16px;padding:8px 10px}.ms-cupt{font-weight:800;color:#92400E;font-size:16px}.ms2 .ms-cup .ms-cupb{display:inline-flex;align-items:center;gap:4px;min-height:44px;font:inherit;font-size:14px;font-weight:700;color:#7C2D12;background:#fff;border:1.5px solid #FDBA74;border-radius:12px;padding:4px 10px;cursor:pointer;touch-action:manipulation;text-align:left;box-shadow:none;width:auto}.ms-cupb b{color:#C2410C}.ms-cup.ok{color:#166534;background:#ECFDF5;border-color:#86EFAC;font-weight:700;font-size:15px}' +
    '.ms-it.bonus{grid-column:1/-1;background:linear-gradient(135deg,#FFFBEB,#FEF3C7);border-color:#FCD34D;box-shadow:0 3px 0 #FCD34D}.ms-it.lock{opacity:.75}.ms2 .ms-go{display:flex;width:100%;margin-top:14px;min-height:76px;padding:12px 18px;gap:14px;border:0;border-radius:20px;background:var(--kid,#EA580C);color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.18)}.ms2 .ms-go:active{box-shadow:0 2px 0 rgba(0,0,0,.18)}.ms-gi{font-size:34px;flex:none}.ms-gt{flex:1;font-size:21px;font-weight:800;line-height:1.25;text-align:left}.ms-gt small{display:block;font-size:14.5px;font-weight:600;margin-top:2px}.ms-ga{flex:none;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.25);display:grid;place-items:center;font-size:20px}.ms-path{display:flex;gap:6px;margin-top:14px;flex-wrap:wrap}.ms2 .ms-st{flex:1 1 0;min-width:84px;flex-direction:column;justify-content:flex-start;gap:6px;min-height:0;padding:8px 4px;border:0;box-shadow:none;background:none;text-align:center}.ms2 .ms-st:active{transform:none;box-shadow:none}.ms-dot{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;font-size:25px;background:#F1F5F9;border:3px solid #E2E8F0;font-weight:900;color:#fff}.ms-lb{font-size:13.5px;font-weight:700;color:#475569;line-height:1.2}.ms-lb i{font-style:normal;color:#5B6B82;display:block}.ms2 .ms-st.ok{background:none}.ms2 .ms-st.ok .ms-dot{background:#22C55E;border-color:#22C55E}.ms2 .ms-st.ok .ms-lb{color:#166534}.ms2 .ms-st.now .ms-dot{background:#fff;border-color:var(--kid,#EA580C);box-shadow:0 0 0 5px rgba(0,0,0,.06)}.ms2 .ms-st.now .ms-lb{color:#0F172A}.ms2 .ms-st.lock .ms-dot{opacity:.65;font-size:20px}.ms2 .ms-st.lock{opacity:1}.ms-it.lock .ms-ck{border:0;font-size:18px}' +
    '.td-box p .pm-row{display:flex;gap:12px;align-items:center;text-align:left;background:#FFFBEB;border-radius:14px;padding:8px 12px}.pm-ic{font-size:34px;flex:none}.td-box p small{font-size:14px;color:#475569}' +
    '@media (max-width:640px){.ms-list{grid-template-columns:1fr}}' +
    '@media (prefers-reduced-motion:reduce){.pet-e,.pet-a,.td-box .big{animation:none}}';
  function css() { if (document.getElementById('tdCss')) return; var st = document.createElement('style'); st.id = 'tdCss'; st.textContent = CSS + LB_CSS; document.head.appendChild(st); }

  function nameOf(kid) { var k = BANK.kid(kid); return k ? k.name : kid; }
  function plate(kid) { return BANK.nameplate ? BANK.nameplate(kid, 'S', null, { av: true }) : esc(nameOf(kid)); }

  function petHtml(kid) {
    var p = D && pet(kid); if (!p) return ''; css();
    var pct = p.next ? Math.round((p.xp - p.from) / (p.next[0] - p.from) * 100) : 100, td = xpToday(kid);
    return '<div class="td-card"><div class="pet"><div class="pet-scene' + (p.i === p.n - 1 ? ' top' : '') + '" style="background:linear-gradient(160deg,' + sceneOf(kid, p.i) + ')">' +
      '<span class="pet-e" style="font-size:' + (46 + p.i * 4) + 'px">' + picOf(p.e, '1.6em') + '</span>' + (p.acc ? '<span class="pet-a a1">' + p.acc + '</span><span class="pet-a a2">' + (p.i >= 6 ? '✨' : '') + '</span>' : '') + '</div>' +
      '<div class="pet-info"><div class="pet-lv">Linh vật · Cấp ' + (p.i + 1) + '/' + p.n + ' · 🌱 ' + p.xp + ' điểm lớn</div><div class="pet-nm">' + esc(p.name) + '</div>' +
      '<div class="pet-bar"><i style="width:' + Math.max(3, pct) + '%"></i></div>' +
      '<div class="pet-nx">' + (p.next ? 'Còn <b>' + (p.next[0] - p.xp) + ' điểm lớn</b> nữa để thành <b>' + esc(p.next[2]) + '</b>' : 'Linh vật đã lớn hết cỡ. Con thật tuyệt vời! 👑') + '</div>' +
      '<span class="pet-td">' + (td ? 'Hôm nay +' + td + ' 🪙 xu' : 'Học hôm nay để có xu mua thức ăn cho thú nhé!') + '</span></div></div>' +
      '<details><summary>🪙 Linh vật lớn lên thế nào?</summary><ul><li>Học đủ bài tiếng Anh: <b>+15 xu</b></li><li>Đạt mục tiêu ' + subN(kid, 1) + ' trong ngày (' + D.goal[kid] + ' câu): <b>+10 xu</b></li><li>Mở rương báu: <b>+5 đến +10 xu</b> (ngẫu nhiên)</li><li>Mỗi bài làm tốt: <b>+2 xu</b> (mỗi ngày tối đa 3 bài tiếng Anh và 2 bài ' + subN(kid, 0) + ')</li><li>Lần đầu làm tốt một bài ' + subN(kid, 0) + ': <b>+2 xu</b></li><li>Học liền 7 ngày: <b>+20 xu</b></li>' + (window.BANK && BANK.TN && BANK.TN.kids.indexOf(kid) >= 0 ? '<li>🧮 Tính nhanh: làm tốt +2, rất tốt +4, phá kỉ lục +2 (tối đa 10/ngày); thuộc chắc một bảng nhân hoặc bảng chia +10, đủ 8 bảng +30; vượt một mức' + (kid !== 'anhphong' && kid !== 'hung' ? ' / chặng' : '') + ' +10</li>' : '') + (window.BANK && BANK.newKid && BANK.newKid(kid) && (!BANK.newKid(kid).until || BANK.nkStart(kid)) ? '<li>' + (BANK.newKid(kid).back ? '🔁 Học lại: từ ngày con học lại' : '🌱 Bạn mới:') + ' 7 ngày đầu xu bài học đua tuần (tiếng Anh, môn lớp, bài làm tốt) <b>×2</b>, 7 ngày sau <b>×1,5</b>; quà ' + (BANK.newKid(kid).back ? 'bắt đầu lại' : 'chào mừng') + ' <b>+' + BANK.newKid(kid).gift + ' xu</b> và 1 rương đồ Hiếm–Sử thi</li>' : '') + '<li>🏆 Thuộc chắc thêm 50 từ tiếng Anh: <b>+150 xu</b>' + (MAST_XU_FROM[kid] ? ' (tính từ từ thứ ' + (MAST_XU_FROM[kid] + 1) + ' trở đi)' : '') + '</li><li>Xếp hạng tuần (từ ' + WIN_MIN + ' điểm), hạng 1 đến 6: <b>+50/+40/+30/+20/+20/+20 xu</b>; đạt từ ' + GOOD_MIN + ' điểm tuần: <b>+10 xu</b></li><li>⚔️ Đấu trường thú (tối đa 5 trận/ngày): thắng thú của bạn <b>+2 xu</b>, thắng quái <b>+2 xu</b></li><li>Vào 🐾 Nuôi thú, dùng xu mua thức ăn, cho thú ăn để thú lớn.</li></ul>' +
      '<div>' + petsOf(kid).map(function (x, i) { return '<span style="opacity:' + (i <= p.i ? 1 : .35) + '">' + (i <= p.i ? picOf(x[1], '1.4em') : '❔') + '</span>'; }).join(' → ') + '</div></details></div>';
  }

  /* ✨ Thức tỉnh: sau 1.800 điểm lớn, mỗi sao cần thêm 500, 1.000, 1.500, 2.000, 2.500 điểm (bố mẹ đổi 11/12/2026; giữ khớp AWK, FIGHT trong nuoithu.html) */
  var AWK = { base: 1800, need: [500, 1000, 1500, 2000, 2500] };
  /* cấp thú: Lv 1–61 mỗi 30 điểm lớn; trong lúc Thức tỉnh lên tiếp Lv 62–100 trải đều trên 7.500 điểm (11/12/2026) */
  function lvOf(g) { g = +g || 0; if (g < AWK.base) return Math.min(61, 1 + Math.floor(g / 30)); var t = AWK.need.reduce(function (a, b) { return a + b; }, 0); return Math.min(100, 61 + Math.floor((g - AWK.base) * 39 / t)); }
  function awOf(g) { g = +g || 0; if (g < AWK.base) return 0; var c = AWK.base; for (var i = 0; i < 5; i++) { if (g >= c + AWK.need[i]) c += AWK.need[i]; else return i; } return 5; }
  function awake(kid) { var o = tcOf(kid) || {}; return awOf((+o.base || 0) + (+o.grow || 0)); }
  function petScene(kid, px) {
    var p = pet(kid); if (!p) return ''; css(); px = px || 140; var aw = awake(kid);
    if (aw >= 5 && p.i >= 8) p = Object.assign({}, p, { e: String(p.e).replace(/:8(g?)$/, ':9$1') });
    return '<div class="pet-scene' + (p.i === p.n - 1 ? ' top' : '') + (aw ? ' paw paw' + aw : '') + '" style="width:' + px + 'px;height:' + px + 'px;background:linear-gradient(160deg,' + sceneOf(kid, p.i) + ')">' +
      '<span class="pet-e" style="font-size:' + Math.round(px * (0.42 + p.i * 0.03)) + 'px">' + picOf(p.e, Math.round(px * 0.86) + 'px') + '</span>' + (p.acc ? '<span class="pet-a a1">' + p.acc + '</span>' + (p.i >= 6 ? '<span class="pet-a a2">✨</span>' : '') : '') + (aw ? '<span class="pet-aw">' + '★'.repeat(aw) + '</span>' : '') + '</div>';
  }
  /* ✨ 16/12/2026 anh yêu cầu: thú cấp tối đa thì thêm dòng Thức tỉnh ★1–★5 ngay dưới dòng cấp độ */
  function awLine(kid, p) {
    if (p.i < p.n - 1) return ''; var o = tcOf(kid) || {}, g = (+o.base || 0) + (+o.grow || 0), aw = awOf(g), nx = AWK.base;
    for (var i = 0; i <= aw && i < 5; i++) nx += AWK.need[i];
    return '<span class="pl-aw">✨ Thức tỉnh <b>' + '★'.repeat(aw) + '<i>' + '☆'.repeat(5 - aw) + '</i></b> <u>' + aw + '/5 · </u>' + (aw < 5 ? '<span style="white-space:nowrap">còn ' + Math.max(0, nx - g) + ' điểm lên ★' + (aw + 1) + '</span>' : 'tối đa 👑') + '</span>';
  }
  /* 🪙 dòng tóm tắt cách kiếm xu mỗi ngày, theo luật đang chạy (enXu, en5Xu, subXu, chestXu, mnXu) */
  function xuTom(kid) { var c = 'Rương hằng ngày +' + CHEST5[0] + '…+' + CHEST5[1];
    if (isMN(kid)) return 'Mỗi trạm +' + MNX.st + ' xu · Đủ 4 trạm +' + MNX.all4 + ' · Ôn tập +' + MNX.on + ' · Rương báu +' + CHEST5[0] + '…+' + CHEST5[1];
    return 'Học xong từ mới +10 xu · ' + (cupN5(kid) ? 'Ngữ pháp +5 · Nghe hiểu hoặc đọc hiểu +5 · ' : '') + 'Luyện thêm đạt ' + prT(kid) + ' +5, từ ' + (isC1(kid) ? '29/30' : '48/50') + ' +10 (tối đa 4 bài) · Luyện nghe làm tốt +5 (tối đa 2 bài) · ' + (cupN5(kid) ? '' : '1 bài Toán +' + SUB5.xu + ' · 1 bài ' + cup5Lbl(kid).tv[1].replace('1 bài ', '') + ' +' + SUB5.xu + ' · ') + c + ' (đủ ' + CHEST_MIN + ' cúp)'; }
  function petLine(kid) {
    var p = D && pet(kid); if (!p) return ''; css();
    var pct = p.next ? Math.round((p.xp - p.from) / (p.next[0] - p.from) * 100) : 100, td = xpToday(kid);
    return '<details class="pet-line"><summary><span class="pl-n">' + picOf(p.e, '1.5em') + ' ' + esc(p.name) + ' <small>· cấp ' + (p.i + 1) + '/' + p.n + '</small></span>' +
      '<span class="pl-bar"><i style="width:' + Math.max(3, pct) + '%"></i></span><span class="pl-x">' + (p.next ? 'còn ' + (p.next[0] - p.xp) + ' điểm nữa để lớn' : 'đã lớn hết cỡ 👑') + (td ? ' · hôm nay +' + td + ' 🪙' : '') + ' ⓘ</span>' + awLine(kid, p) + '</summary>' +
      '<div class="pl-how"><b>Học được xu 🪙, xu mua thức ăn, cho ăn thì thú lớn</b><br>' + xuTom(kid) + ' · Học liền 7 ngày +' + XU.streak + ' · ' + (window.BANK && BANK.TN && BANK.TN.kids.indexOf(kid) >= 0 ? '🧮 Tính nhanh: làm tốt +2, rất tốt +4, phá kỉ lục +2 (tối đa 10/ngày); thuộc chắc một bảng nhân hoặc bảng chia +10, đủ 8 bảng +30; vượt một mức' + (kid !== 'anhphong' && kid !== 'hung' ? ' / chặng' : '') + ' +10 · ' : '') + rkLine(kid).replace(/^x/, 'X').replace(/, /g, ' · ') + ' · Thắng thú của bạn +2, thắng quái +2<br>' +
      petsOf(kid).map(function (x, i) { return '<span style="opacity:' + (i <= p.i ? 1 : .35) + '">' + (i <= p.i ? picOf(x[1], '1.6em') : '❔') + '</span>'; }).join(' → ') + '</div></details>';
  }

  var TODAY_MN1 = { en: ['🐶', 'Qua trạm Tiếng Anh', 4], sub: ['🔢', 'Qua trạm Số và Chữ cái', 3], more: ['🌏', 'Qua trạm Khám phá', 2], acc: ['🎯', 'Đúng ngay từ 80%', 1], chest: ['🎁', 'Mở rương báu', 1], tc: ['📚', 'Nghe 2 truyện cổ tích (mỗi truyện +2)', 4] };   /* 🌷 Sam, đến 14/12/2026 */
  var TODAY_MN2 = { en: ['🐶', 'Qua trạm Tiếng Anh', 3], sub: ['🔢', 'Qua trạm Số và Chữ cái', 3], more: ['🌏', 'Qua trạm Khám phá', 2], on: ['🔁', 'Làm bài Ôn tập (đúng 9/12 câu)', 2], acc: ['🎯', 'Đúng ngay từ 90%', 1], chest: ['🎁', 'Mở rương báu', 1], tc: ['📚', 'Nghe hết 2 truyện cổ tích, đúng từ 4/5 câu (+2, +1)', 3] };   /* 🌷 Sam, Soo từ 15/12/2026 */
  function mnLbl(k) { return (k || today()) >= MN2_FROM ? TODAY_MN2 : TODAY_MN1; }
  var TODAY_LBL = { en: ['📘', 'Học đủ bài tiếng Anh', 5], sub: ['🧮', 'Đạt mục tiêu môn chính', 4], acc: ['🎯', 'Chính xác từ 90%', 2], chest: ['🎁', 'Đủ điều kiện rương báu', 2], more: ['💪', 'Học vượt gấp đôi mục tiêu', 2] };
  function cup3Lbl(kid) { return { en: ['📘', 'Học từ mới + ôn tập', 4], pr: ['🎯', '2 bài Luyện thêm (mỗi bài +1)', 2], ls: ['🎧', '1 bài Luyện nghe (Dễ +1, Khó +2)', 2], acc: ['✨', 'Luyện thêm đúng từ 90% (45/50 câu), mỗi bài +1', 2], p3: ['💪', 'Thêm bài Luyện thêm thứ 3', 1], sub: [subIc(kid), 'Học ' + subPair(kid), 4] }; }
  var TODAY_LBL2 = { en: TODAY_LBL.en, sub: TODAY_LBL.sub, acc: ['🎯', 'Luyện thêm đúng từ 90% (45/50 câu), mỗi bài +1', 2], chest: TODAY_LBL.chest, more: TODAY_LBL.more };   /* từ 15/12 (acc95) */
  /* 💡 nhắc bé việc còn làm được hôm nay để kiếm thêm điểm Đấu trường (bố mẹ dặn 13/12/2026) */
  function cupLeft(kid, k) {
    var p = dayPts(kid, k || today()), M = lblOf(kid, k || today()), out = [];
    Object.keys(M).forEach(function (key) { var L = M[key], miss = L[2] - (p[key] || 0); if (miss > 0) out.push({ k: key, ic: L[0], t: key === 'g90' || (key === 'acc' && acc95(kid, k || today())) ? (p[key] ? '1 bài Luyện thêm nữa đúng từ 90% (45/50 câu)' : L[1]) + (p.prPct != null ? ' · đang ' + p.prPct + '%' : '') : (key === 'sub' || key === 'more') && !isMN(kid) && !isNL(kid) && !cup3(kid, k) && p.goal ? L[1] + ' (' + Math.min(p.sq, key === 'more' ? p.goal * 2 : p.goal) + '/' + (key === 'more' ? p.goal * 2 : p.goal) + ' câu)' : key === 'tc' && p.tc ? 'Nghe thêm 1 truyện cổ tích' : key === 'ls' && p.ls === 1 ? 'Thêm 1 bài Luyện nghe Khó' : key === 'pr' && p.pr === 1 ? 'Thêm 1 bài Luyện thêm' : key === 'acc' && !isMN(kid) ? 'Làm đúng thật cẩn thận (từ 90%' + (p.q >= 20 ? ', đang ' + p.pct + '%' : '') + ')' : L[1], n: miss });   /* 14/12/2026 anh: mục cần đúng 90% thì hiện đang bao nhiêu % */ });
    return out;
  }
  function cupTip(kid, k) {
    var L = cupLeft(kid, k);
    if (!L.length) return '<div class="lg-tip ok">🎉 Hôm nay con đã lấy đủ 15 điểm rồi. Giỏi quá!</div>';
    return '<div class="lg-tip">💡 Con còn kiếm thêm được: ' + L.map(function (x) { return '<span>' + x.ic + ' ' + x.t + ' <b>+' + x.n + '</b></span>'; }).join('') + '</div>';
  }
  function leagueHtml(focus, withHist, mode) {
    if (!D) return ''; css();
    var G = focus === '#nl' ? KIDS.filter(isBM) : focus ? grpOf(focus) : KIDS.filter(function (x) { return !isBM(x); }), NLG = isBM(G[0]); if (focus === '#nl') focus = null;   /* 🧑 Đấu trường bố mẹ riêng */
    var AK = activeIds(); G = G.filter(function (k) { return AK.indexOf(k) >= 0; });   // 😴 bạn đang nghỉ ngơi không hiện trên bảng (bảng các tuần cũ vẫn đủ)
    var t = today(), wk = monday(t), left = 6 - Math.round((parse(t) - parse(wk)) / 864e5);
    var s = {}; G.forEach(function (k) { s[k] = weekPts(k, wk); });
    var top = Math.max.apply(null, G.map(function (k) { return s[k] || 0; })), nTop = G.filter(function (k) { return s[k] === top; }).length;
    var rows = G.slice().sort(function (a, b) { return (s[b] || 0) - (s[a] || 0); }).map(function (k) {
      var kk = BANK.kid(k) || {};
      var lead = top > 0 && s[k] === top;
      return '<div class="lg-row"><div style="min-width:0">' + plate(k) + '</div>' +
        '<div class="lg-bar"><i class="' + k + '" style="width:' + Math.min(100, s[k] / 105 * 100) + '%;background:linear-gradient(90deg,' + (kk.light || '#94A3B8') + ',' + (kk.color || '#475569') + ')"></i></div><div class="lg-pt">' + (lead ? '<span title="' + (nTop > 1 ? 'Ngang điểm' : 'Đang dẫn') + '">👑</span> ' : '') + s[k] + ' <small>/105</small></div></div>';
    }).join('');
    var pw = D.lg[addD(wk, -7)], pg = '';
    if (pw && pw.s) { var dl = function (k) { return (s[k] || 0) - (+pw.s[k] || 0); }, bst = Math.max.apply(null, G.map(dl)), who = G.filter(function (k) { return dl(k) === bst; });
      pg = bst >= XU.progMin ? '🌱 Tiến bộ nhất (so với tuần trước): <b>' + who.map(function (k) { return (BANK.kid(k) || {}).name || k; }).join(', ') + '</b> +' + bst + ' điểm → <b>+' + XU.prog + ' 🪙</b>' : '🌱 Tiến bộ nhất tuần: bạn nào tăng nhiều điểm nhất so với tuần trước (từ ' + XU.progMin + ' điểm) được <b>+' + XU.prog + ' 🪙</b>'; }
    var pOk = G.filter(function (k) { return (s[k] || 0) >= PASS_MIN; }).map(function (k) { return (BANK.kid(k) || {}).name || k; });
    var extra = '<div class="lg-x"><div>🎯 Ai trên 70 điểm trong tuần: <b>+' + PASS_XU + ' 🪙</b>' + (pOk.length ? ' · đã đạt: <b>' + pOk.join(', ') + '</b> ✅' : '') + '</div>' + (pg ? '<div>' + pg + '</div>' : '') + '</div>';
    var head = '<h3>' + (NLG ? '🏆 Đấu trường bố mẹ' : '🏆 Đấu trường tuần') + ' <small>' + dm(wk) + ' – ' + dm(addD(wk, 6)) + '</small></h3><div class="lg-rows">' + rows + '</div>' + extra;
    var RXG = rkXu(G[0], wk);
    var meta = '<div class="lg-meta">' + (left > 0 ? 'Còn <b>' + left + ' ngày</b> nữa (tính cả hôm nay là ' + (left + 1) + ')' : '<b>Hôm nay là ngày cuối!</b>') + ' · Hạng 1–' + Math.min(RXG.length, G.length) + ' (từ ' + WIN_MIN + ' điểm): <b>+' + RXG.slice(0, G.length).join('/+') + ' 🪙</b> · 🎁 Rương đồ: ' + (RXG === XU.rankA ? RKA_TXT : 'hạng 1 <b>Sử thi–Huyền thoại</b>, hạng 2–3 <b>Hiếm–Huyền thoại</b>' + (G.length > 3 ? ', hạng 4–' + G.length + ' <b>Thường–Hiếm</b>' : '')) + (focus && famOf(focus) ? ' · Con nhất nhà: <b>+' + CUP + ' ⭐</b>' : '') + ' · Từ ' + SHIELD_MIN + ' điểm: <b>+1 🛡️</b></div>';
    if (mode === 'mini') return '<div class="td-card lg-mini">' + head + meta + '</div>';
    var h;
    if (mode === 'compact') {
      var tp = focus ? dayPts(focus, t).t : 0;
      h = '<details class="td-card lg-c"><summary>' + head + '<div class="lg-sum"><span>' + (focus ? 'Hôm nay con được <b>' + tp + '/15</b> điểm' : '') + '</span><span class="lg-more">Xem chi tiết ▾</span></div></summary>' + meta;
    } else h = '<div class="td-card">' + head + meta;
    if (focus) {
      var p = dayPts(focus, t);
      h += '<div class="lg-today">' + Object.keys(lblOf(focus, t)).map(function (key) {
        var L = lblOf(focus, t)[key], got = p[key], hint = '';
        var k95 = key === 'g90' || (key === 'acc' && acc95(focus, t));
        if (k95 && got && got < L[2]) { got = 0; hint = ' (đã có 1 bài: +1)'; }
        if (k95 && !got && p.prPct != null) hint += ' (đang ' + p.prPct + '%)';
        if (key === 'tc' && got && got < L[2]) { got = 0; hint = ' (đã nghe 1 truyện: +2)'; }
        if ((key === 'pr' || key === 'ls') && cup3(focus, t) && got && got < L[2]) { got = 0; hint = key === 'ls' ? ' (đã có bài Dễ: +1, thêm bài Khó để đủ +2)' : ' (đã có 1 bài: +1)'; }
        if (!got && !isMN(focus) && !nl3(focus, t) && !k95) {
          if (key === 'sub' && cup3(focus, t)) hint = ' (' + subCnt(focus, t) + '/2 môn)';
          if ((key === 'sub' || key === 'more') && !cup3(focus, t)) hint = ' (' + p.sq + '/' + (key === 'more' ? p.goal * 2 : p.goal) + ' câu)';
          if (key === 'acc') hint = p.q >= 20 ? ' (đang ' + p.pct + '%)' : ' (cần làm từ 20 câu)';
          if (key === 'chest') hint = ' (' + Math.min(p.ch.nw, p.ch.need) + '/' + p.ch.need + ' từ · ' + (p.ch.rv ? 'ôn ✓' : 'chưa ôn') + ' · ' + Math.min(p.ch.pr, 2) + '/2 luyện · ' + Math.min(p.ch.ls, 1) + '/1 nghe)';
        }
        return '<span class="' + (got ? 'ok' : '') + '">' + (got ? '✅ ' : '') + L[0] + ' ' + L[1] + ' <b>' + (got ? '+' + got : '+' + L[2]) + '</b>' + hint + '</span>';
      }).join('') + '</div>' + (mode === 'compact' ? '' : '<div class="lg-meta">Hôm nay con đã được <b>' + p.t + '/15</b> điểm.</div>' + cupTip(focus, t));
      var prev = D.lg[addD(wk, -7)], pv = prev ? (prev.s[focus] || 0) : null;
      if (pv != null) { var nowS = s[focus], diff = nowS - pv; h += '<div class="lg-self">' + (diff >= 0 ? '🔥 Con đã hơn cả tuần trước của chính mình (' + pv + ' điểm) <b>+' + diff + '</b>!' : '📈 Tuần trước con được <b>' + pv + '</b> điểm, còn <b>' + (-diff) + '</b> điểm nữa là bằng.') + '</div>'; }
    }
    var lw = addD(wk, -7), L = D.lg[lw];
    if (L) {
      var w = L.win || [];
      h += '<div class="lg-last">Tuần trước: ' + G.map(function (k) { return esc(nameOf(k)) + ' <b>' + (L.s[k] || 0) + '</b>'; }).join(' – ') + ' · ' +
        (w.length ? '🏆 ' + w.map(nameOf).map(esc).join(' và ') + ' vô địch' + (cupSao(L.wk) ? ' (+' + CUP + ' ⭐)' : '') : 'chưa ai đạt ' + WIN_MIN + ' điểm để nhận cúp') +
        ((L.good || []).length ? ' · 💪 ' + L.good.map(nameOf).map(esc).join(', ') + ' làm tốt' + (cupSao(L.wk) ? ' (+' + GOOD + ' ⭐)' : '') : '') +
        ((L.sh || []).length ? ' · 🛡️ ' + L.sh.map(nameOf).map(esc).join(', ') + ' được 1 khiên' : '') + '</div>';
    }
    h += '<div class="lg-meta">Tủ cúp: ' + G.map(function (k) { return esc(nameOf(k)) + ' ' + (cupsOf(k) ? '🏆×' + cupsOf(k) : '—') + ' · khiên 🛡️ ' + shieldHave(k); }).join(' &nbsp;|&nbsp; ') + '</div>';
    if (withHist) {
      var ws = Object.keys(D.lg).sort().reverse().slice(0, 8);
      if (ws.length) h += '<div style="overflow-x:auto"><table class="lg-hist"><tr><th>Tuần</th>' + G.map(function (k) { return '<th>' + esc(nameOf(k)) + '</th>'; }).join('') + '<th>Kết quả</th></tr>' + ws.map(function (x) {
        var d = D.lg[x]; return '<tr><td>' + dm(x) + '–' + dm(addD(x, 6)) + '</td>' + G.map(function (k) { return '<td>' + (d.s[k] || 0) + '</td>'; }).join('') + '<td>' + ((d.win || []).length ? '🏆 ' + d.win.map(nameOf).map(esc).join(', ') : '—') + ((d.good || []).length ? ' · 💪 ' + d.good.map(nameOf).map(esc).join(', ') : '') + ((d.sh || []).length ? ' · 🛡️ ' + d.sh.map(nameOf).map(esc).join(', ') : '') + '</td></tr>';
      }).join('') + '</table></div>';
    }
    var LB = !NLG && !(focus && isNL(focus)), LN = focus && !NLG ? (isNL(focus) ? [focus] : []) : G.filter(isNL);   /* LB: luật của các bé; LN: người học chương trình người lớn */
    h += '<details><summary>📜 Luật đấu trường</summary><ul>' +
      '<li>Mỗi bạn được chấm theo <b>mục tiêu riêng của mình</b>, nên bạn lớn hay bạn nhỏ đều có cơ hội như nhau.</li>' +
      (LB && today() >= CUP5_FROM ? '<li>Mỗi ngày tối đa <b>15 điểm</b>: 📘 học từ mới +4 · 🎯 Luyện thêm mỗi bài đạt 45/50 câu (bé cấp 1: 27/30 câu) +2 (tối đa 2 bài) · 🎧 1 bài Luyện nghe +3 · 🧮 1 bài Toán +2 · 📖 1 bài Tiếng Việt/Ngữ văn +2. Đủ 10 điểm là mở rương hằng ngày 10–15 xu.</li>' : '') +
      (!NLG && today() >= CUP3_FROM && today() < CUP5_FROM ? '<li>Mỗi ngày tối đa <b>15 điểm</b>: 📘 từ mới + ôn tập +4 · 🎯 Luyện thêm +1 mỗi bài (2 bài) · 🎧 Luyện nghe +1, Khó +2 · ✨ bài từ 90% (45/50 câu) +1 (tối đa 2) · 💪 bài thứ 3 +1 · 🧮 1 bài Toán + 1 bài Tiếng Việt/Văn ' + (today() >= CUP4_FROM ? 'chưa đạt tối đa (chưa 3 sao, lớp 6 chưa 10 điểm), từ 10 câu (bài ít câu thì làm hết bài), đúng từ 70%' : 'chưa đạt 3 sao') + ' +4.</li>' : today() >= CUP5_FROM ? '' : '<li>Mỗi ngày tối đa <b>15 điểm</b>: 📘 học đủ bài tiếng Anh +5 · 🧮 đạt mục tiêu môn chính (Toán/Tiếng Việt hoặc Toán/Ngữ văn ' + D.goal.anhphong + ' câu; bạn chưa có bài Toán/Tiếng Việt thì làm đủ 4 việc tiếng Anh) +4 · 🎯 từ 15/12: mỗi bài Luyện thêm 50 câu đúng ngay từ 90% (từ 16/12; 15/12 là 95%) +1, tối đa 2 (trước đó: đúng từ 90% +2, từ 80% +1) · 🎁 đủ điều kiện rương báu +2 · 💪 làm gấp đôi mục tiêu (hoặc 4 bài luyện thêm tiếng Anh) +2.</li>') +
      (LN.length && today() >= CUP5_FROM ? '<li>' + (NLG ? '🧑 Người lớn' : '🎓 ' + LN.map(nameOf).map(esc).join(', ') + ' (chỉ học tiếng Anh)') + ': 📘 học từ mới +3 · 📗 1 bài ngữ pháp +2 · 👂 1 bài nghe hiểu hoặc 📖 đọc hiểu (xen kẽ từng ngày) +2 · 🎯 Luyện thêm mỗi bài đạt 45/50 +2 (tối đa 2 bài) · 🎧 1 bài Luyện nghe +2 · 💪 bài Luyện thêm thứ 3 đạt 45/50 +2. Đủ 10 điểm là mở rương hằng ngày 10–15 xu.</li>' : '') +
      (NLG && today() < CUP5_FROM ? '<li>🧑 Người lớn (từ 15/12/2026): 📘 học từ mới +3 · 🔁 ôn tập +2 · 📗 1 bài ngữ pháp +2 · 👂 1 bài nghe hiểu +2 · 🎯 1 bài Luyện thêm 50 câu +2 · 🎧 1 bài Luyện nghe +2 · mỗi bài Luyện thêm đúng từ 90% +1 (tối đa 2) → làm đủ 6 bài mới đủ 15.</li>' : '') +
      (focus && isMN(focus) ? '<li>🌷 Riêng ' + ((window.BANK && BANK.kid(focus) || {}).name || 'bé') + ': 🐶 trạm Tiếng Anh +3 · 🔢 trạm Số và Chữ cái +3 · 🌏 trạm Khám phá +2 · 🔁 bài Ôn tập (đúng 9/12 câu) +2 · 🎯 đúng ngay từ 90% +1 · 🎁 mở rương báu +1 · 📚 nghe hết truyện cổ tích và đúng từ 4/5 câu: truyện thứ nhất +2, truyện thứ hai +1 → đủ 15.</li>' : '') +
      '<li>Tuần chốt hết Chủ nhật. Bạn đạt từ ' + WIN_MIN + ' điểm: hạng 1 đến ' + RXG.length + ' lần lượt <b>+' + RXG.join(' / +') + ' xu</b>; mỗi bạn được thêm <b>🎁 1 rương đồ</b> (mở trong 🐾 Nuôi thú): ' + (RXG === XU.rankA ? RKA_TXT + ' (hạng 1 kèm 3 mảnh rèn, các hạng khác 2)' : 'hạng 1 <b>Sử thi đến Huyền thoại</b>, hạng 2 và 3 <b>Hiếm đến Huyền thoại</b>, hạng 4 đến ' + RXG.length + ' <b>Thường đến Hiếm</b>') + '. Bạn tăng điểm nhiều nhất so với tuần trước (từ ' + XU.progMin + ' điểm) được <b>+' + XU.prog + ' xu</b>. Bạn nào được trên 70 điểm trong tuần (từ ' + PASS_MIN + ' điểm) được thêm <b>+' + PASS_XU + ' xu</b>.</li>' +
      (focus && famOf(focus) && cupSao(monday(today())) ? '<li>Riêng trong nhà: con nhiều điểm hơn (từ ' + WIN_MIN + ' điểm) nhận <b>cúp +' + CUP + ' sao</b>; không vô địch nhưng từ ' + GOOD_MIN + ' điểm được <b>+' + GOOD + ' sao</b>.</li>' : '') +
      '<li>Tuần nào đạt từ <b>' + SHIELD_MIN + ' điểm</b> được thưởng <b>1 khiên 🛡️</b> (giữ tối đa ' + SHIELD_MAX + '). Lỡ nghỉ một ngày, khiên tự giữ chuỗi ngày học 🔥.</li></ul></details>' + (mode === 'compact' ? '</details>' : '</div>');
    return h;
  }

  /* ---------- Nhiệm vụ hôm nay ---------- */
  function tasks(kid) {
    if (isMN(kid)) { var mx = mnDays(kid)[today()] || {}, all4 = !!(mx.so && mx.chu && mx.en && mx.kp);   /* 🌷 Sam: 4 trạm của Vườn ươm */
      return [
        { ic: '🔢', t: 'Trạm Số', n: mx.so ? 1 : 0, of: 1, app: 'mamnon', st: 'so' },
        { ic: '🔤', t: 'Trạm Chữ cái', n: mx.chu ? 1 : 0, of: 1, app: 'mamnon', st: 'chu' },
        { ic: '🐶', t: 'Trạm Tiếng Anh', n: mx.en ? 1 : 0, of: 1, app: 'mamnon', st: 'en', en: true },
        { ic: '🌏', t: 'Trạm Khám phá', n: mx.kp ? 1 : 0, of: 1, app: 'mamnon', st: 'kp' },
        { ic: '🔁', t: 'Ôn tập của bé', n: mx.on ? 1 : 0, of: 1, app: 'mamnon', st: 'on', lock: !all4 && !mx.on },   /* 14/12/2026: mở khi xong 4 trạm */
        { ic: '📚', t: 'Nghe 2 truyện cổ tích', lb: 'Truyện cổ tích', n: Math.min(mnNghe(kid, today()), 2), of: 2, app: 'truyen' },   /* 13/12/2026 bố mẹ: truyện cổ tích vào Nhiệm vụ hôm nay, rương vẫn chỉ cần 4 trạm */
        { ic: mx.chest ? '🪙' : '🎁', t: 'Mở rương báu', n: mx.chest ? 1 : 0, of: 1, app: 'mamnon', bonus: true, lock: !all4 && !mx.chest }
      ]; }
    var t = today(), r = D.vd[kid][t] || {}, ch = chestCheck(r, D.pl[kid], t, kid), sj = D.sj[kid][t] || { q: 0 }, g = D.goal[kid];
    if (ch.nl2 && cupN5(kid, t)) { var pn = dayPts(kid, t);   /* 🧑 16/12: 5 việc, rương tự mở khi đủ 10 cúp */
      return [
        { ic: '📘', t: 'Học ' + ch.need + ' từ mới', sub: ch.part ? 'Còn bước kiểm tra từ mới, làm nốt nhé!' : '', n: Math.min(ch.nw, ch.need), of: ch.need, app: 'tuvung' },
        { ic: '📗', t: '1 bài ngữ pháp', n: Math.min(ch.ng, 1), of: 1, app: 'tuvung' },
        { ic: nhRow()[0], t: nhRow()[1], n: Math.min(ch.nh, 1), of: 1, app: 'tuvung' },
        { ic: '🎯', t: '2 bài Luyện thêm', n: Math.min(ch.pr, 2), of: 2, app: 'tuvung' },
        { ic: '🎧', t: '1 bài Luyện nghe', n: Math.min(ch.ls, 1), of: 1, app: 'tuvung' },
        { ic: pn.t >= CHEST_MIN ? '🪙' : '🎁', t: 'Rương hằng ngày', n: pn.t >= CHEST_MIN ? 1 : 0, of: 1, app: 'tuvung', bonus: true, lock: pn.t < CHEST_MIN, auto: 1 }
      ]; }
    if (ch.nl2) { var bz = ch.busy && !ch.buoi;   /* 🧑 người lớn: buổi học 4 việc; ngày bận chỉ cần từ mới + ôn tập (ngữ pháp, nghe thành việc thêm) */
      return [
        { ic: '📘', t: 'Học ' + ch.need + ' từ mới', sub: ch.part ? 'Còn bước kiểm tra từ mới, làm nốt nhé!' : '', n: Math.min(ch.nw, ch.need), of: ch.need, app: 'tuvung' },
        { ic: '🔁', t: 'Ôn tập từ cũ', n: ch.rv ? 1 : 0, of: 1, app: 'tuvung' },
        { ic: '📗', t: '1 bài ngữ pháp', n: Math.min(ch.ng, 1), of: 1, app: 'tuvung', bonus: bz },
        { ic: '👂', t: '1 bài nghe hiểu', n: Math.min(ch.nh, 1), of: 1, app: 'tuvung', bonus: bz },
        { ic: r.chest ? '🪙' : '🎁', t: 'Mở rương báu', n: r.chest ? 1 : 0, of: 1, app: 'tuvung', bonus: true, lock: !ch.ok && !r.chest }
      ]; }
    if (cup5(kid) && appOf(kid)) { var p5 = dayPts(kid, t), tv5 = subTV(kid, t), a5 = appOf(kid), v5 = a5 === 'lop6' || a5 === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt';   /* 🏆 16/12: 5 việc, rương tự mở khi đủ 10 cúp */
      return [
        { ic: '📘', t: 'Học ' + ch.need + ' từ mới', sub: ch.part ? 'Còn bước kiểm tra từ mới, làm nốt nhé!' : '', n: Math.min(ch.nw, ch.need), of: ch.need, app: 'tuvung', k5: 'en' },
        { ic: '🎯', t: '2 bài Luyện thêm', n: Math.min(ch.pr, 2), of: 2, app: 'tuvung', k5: 'acc' },
        { ic: '🎧', t: '1 bài Luyện nghe', n: Math.min(ch.ls, 1), of: 1, app: 'tuvung', k5: 'ls' },
        { ic: subIc(kid), t: '1 bài Toán', n: tv5.t ? 1 : 0, of: 1, app: a5, nb: 1, k5: 'toan' },
        { ic: '📖', t: '1 bài ' + v5, n: tv5.v ? 1 : 0, of: 1, app: a5, nb: 1, k5: 'tv' },
        { ic: p5.t >= CHEST_MIN ? '🪙' : '🎁', t: 'Rương hằng ngày', n: p5.t >= CHEST_MIN ? 1 : 0, of: 1, app: 'tuvung', bonus: true, lock: p5.t < CHEST_MIN, auto: 1 }
      ]; }
    var subApp = appOf(kid), sub = subApp === 'lop2' ? 'Toán / Tiếng Việt lớp 2' : subApp === 'lop3' ? 'Toán / Tiếng Việt lớp 3' : subApp === 'lop1' ? 'Toán / Tiếng Việt lớp 1' : subApp === 'lop5' ? 'Toán / Tiếng Việt lớp 5' : subApp === 'lop7' ? 'Toán / Ngữ văn lớp 7' : 'Toán / Ngữ văn lớp 6';
    return [
      { ic: '📘', t: 'Học ' + ch.need + ' từ mới', sub: ch.part ? 'Còn bước kiểm tra từ mới, làm nốt nhé!' : '', n: Math.min(ch.nw, ch.need), of: ch.need, app: 'tuvung' },
      { ic: '🔁', t: 'Ôn tập từ cũ', n: ch.rv ? 1 : 0, of: 1, app: 'tuvung' },
      { ic: '🎯', t: '2 bài luyện thêm', n: Math.min(ch.pr, 2), of: 2, app: 'tuvung' },
      { ic: '🎧', t: '1 bài luyện nghe', n: Math.min(ch.ls, 1), of: 1, app: 'tuvung' },
      subApp ? (cup3(kid) ? { ic: subIc(kid), t: subPair(kid), n: subCnt(kid, today()), of: 2, app: subApp, nb: 1 } : { ic: subIc(kid), t: g + ' câu ' + sub, n: Math.min(sj.q, g), of: g, app: subApp }) : null,
      { ic: r.chest ? '🪙' : '🎁', t: 'Mở rương báu', n: r.chest ? 1 : 0, of: 1, app: 'tuvung', bonus: true, lock: !ch.ok && !r.chest }
    ].filter(Boolean);
  }
  /* 08/12/2026 bố mẹ chọn phương án A "Con đường hôm nay": nút to "Học tiếp" dẫn vào việc kế tiếp + hàng bước tròn.
     Bước tròn vẫn là .ms-it[data-app] để index.html gắn việc bấm như cũ. */
  var MS_JUMP = { '📘': { sel: '#nGo', click: 1 }, '🔁': { sel: '#rGo', click: 1 }, '🎯': { sel: '#pGo', card: '.part' }, '🎧': { sel: '.part.ls' }, '📗': { sel: '#nlGGo', click: 1 }, '👂': { sel: '#nlHGo', click: 1 }, '📖': { sel: '#nlDGo', click: 1 } };
  function msJ(x) { var j = x.n >= x.of || x.lock ? null : x.app === 'mamnon' ? { sel: x.bonus ? '#mnChest' : '[data-st="' + x.st + '"]', click: 1 } : x.bonus ? { sel: '#chestGo', click: 1, card: '.chestcard' } : x.app === 'tuvung' ? MS_JUMP[x.ic] : null; return j ? ' data-j="' + esc(JSON.stringify(j)) + '"' : ''; }
  function missionHtml(kid) {
    if (!D) return ''; css();
    if (learnOn(kid)) return learnHtml(kid);
    var L = tasks(kid), main = L.filter(function (x) { return !x.bonus; }), done = main.filter(function (x) { return x.n >= x.of; }).length;
    var pct = Math.round(done / main.length * 100), fam = famOf(kid), ch = L.filter(function (x) { return x.bonus; })[0];
    var nx = main.filter(function (x) { return x.n < x.of; })[0], chOpen = ch && !ch.lock && ch.n < ch.of, allDone = !nx && (!ch || ch.n >= ch.of);
    var en = main.filter(function (x) { return (x.app === 'tuvung' || x.app === 'mamnon' && x.st !== 'on') && x.n < x.of; }).length, mnK = isMN(kid);
    var sub = allDone ? 'Con đã làm xong hết! Giỏi quá! 🎉' : !nx ? 'Xong hết rồi! Vào mở rương báu nào 🎁' :
      (done ? 'Giỏi lắm! ' : '') + 'Còn <b>' + (main.length - done) + ' việc</b> nữa' + (ch && ch.lock && en ? (mnK ? ', xong ' + en + ' trạm là mở được rương báu 🎁' : ', xong ' + en + ' việc tiếng Anh là mở được rương báu 🎁') : '') + '.';
    var go = allDone ? { ic: '🐾', t: 'Thăm thú cưng của con', s: 'Hôm nay xong hết rồi, con chơi cùng thú nhé', app: 'thu' }
      : !nx ? { ic: '🎁', t: 'Mở rương báu', s: fam ? 'Vào lấy sao nào!' : 'Vào lấy xu nào!', app: ch.app || 'tuvung', j: msJ(ch) }
      : { ic: nx.ic, t: 'Học tiếp: ' + nx.t, s: (nx.of > 1 ? 'Đã làm ' + nx.n + '/' + nx.of + '. ' : '') + (nx.sub || 'Bấm vào đây để học ngay'), app: nx.app, j: msJ(nx) };
    return '<div class="td-card ms ms2"><div class="ms-h"><div class="ms-ring" style="--p:' + pct + '"><b>' + done + '/' + main.length + '</b></div><div class="ms-ht"><h3>🎯 Nhiệm vụ hôm nay</h3><div class="ms-sub">' + sub + '</div></div>' +
      '<button class="ms-say" type="button" aria-label="Đọc to nhiệm vụ">🔊</button></div>' + cupBand(kid, L) +
      '<button class="ms-it ms-go" type="button" data-app="' + go.app + '"' + (go.j || '') + '><span class="ms-gi">' + go.ic + '</span><span class="ms-gt">' + esc(go.t) + '<small>' + go.s + '</small></span><span class="ms-ga">▶</span></button>' +
      '<div class="ms-path">' + L.map(function (x) {
        var ok = x.n >= x.of, now = !ok && (nx ? x === nx : x.bonus && chOpen);
        var lab = x.lb ? x.lb : x.bonus ? (fam ? 'Rương báu' : 'Rương xu') : x.app === 'tuvung' ? x.t.replace(/^Học /, '').replace(/^1 bài /, '').replace(/^2 bài /, '').replace(/ từ cũ$/, ' từ cũ') : x.t.replace(/ \/ .*$/, '');
        lab = lab.charAt(0).toUpperCase() + lab.slice(1);
        return '<button class="ms-it ms-st' + (ok ? ' ok' : '') + (now ? ' now' : '') + (x.lock ? ' lock' : '') + '" type="button" data-app="' + x.app + '"' + msJ(x) + '><span class="ms-dot">' + (ok ? '✓' : x.lock ? '🔒' : x.ic) + '</span><span class="ms-lb">' + esc(lab) + (x.of > 1 && !ok ? ' <i>' + x.n + '/' + x.of + '</i>' : '') + '</span></button>';
      }).join('') + '</div></div>';
  }
  /* 🏆 Dải "Cúp hôm nay" trong thẻ Nhiệm vụ (14/12/2026, bố mẹ chọn phương án B): chuyển lời nhắc việc còn lấy được điểm cúp
     từ ô Đấu trường tuần lên trên nút Học tiếp; bấm việc nào nhảy vào việc đó (như bước tròn). Chỉ hiển thị, không đổi điểm. */
  function cupGo(kid, key, L) {
    var open = function (x) { return x && x.n < x.of && !x.lock; }, nb = L.filter(function (x) { return !x.bonus; }), f = function (fn) { return nb.filter(function (x) { return open(x) && fn(x); })[0]; };
    var en = function (x) { return x.app === 'tuvung' || x.st === 'en'; }, oth = function (x) { return !en(x); };
    if (key === 'acc' && acc95(kid)) return { app: 'tuvung', ic: '🎯', n: 0, of: 1 };   /* 🎯 2 bài Luyện thêm từ 95% */
    if (nl3(kid)) { var ic = (TODAY_NL[key] || [])[0]; return { app: 'tuvung', ic: ic, n: 0, of: 1 }; }
    if (cup3(kid) && (key === 'pr' || key === 'p3' || key === 'ls')) return { app: 'tuvung', ic: key === 'ls' ? '🎧' : '🎯', n: 0, of: 1 };   /* 🏆 luật cúp 16/12 */   /* 🧑 người lớn: nhảy thẳng tới bài (MS_JUMP) */
    var x = key === 'chest' ? L.filter(function (y) { return y.bonus; })[0]
      : isMN(kid) ? (key === 'en' ? f(function (y) { return y.st === 'en'; }) : key === 'sub' ? f(function (y) { return y.st === 'so' || y.st === 'chu'; }) : key === 'more' ? f(function (y) { return y.st === 'kp'; }) : key === 'on' ? f(function (y) { return y.st === 'on'; }) : key === 'tc' ? f(function (y) { return y.app === 'truyen'; }) : null) || f(function () { return true; })
      : key === 'en' ? f(en) || f(function () { return true; }) : key === 'sub' || key === 'more' ? f(oth) || nb.filter(oth)[0] || f(en) : f(function () { return true; }) || nb.filter(oth)[0];
    return x || nb[0];
  }
  /* 🌷 mầm non chưa biết đọc số (17/12/2026, mục 16): "Cúp hôm nay N/15" thành một hàng 15 chiếc cúp, cúp đã có đậm, chưa có mờ; chạm vào thì nghe đọc */
  function mnCups(got) {
    var say = 'Hôm nay con có ' + got + ' cúp', h = ''; for (var i = 0; i < 15; i++) h += '<i' + (i < got ? ' class="on"' : '') + '>🏆</i>';
    return '<button class="ms-cups" type="button" data-nosay aria-label="' + say + '">' + h + '</button>';
  }
  document.addEventListener('click', function (e) { var b = e.target && e.target.closest && e.target.closest('.ms-cups'); if (b && window.GIONG) try { GIONG.say(b.getAttribute('aria-label'), { lang: 'vi', rate: 0.95 }); } catch (er) { } });
  function cupBand(kid, L) {
    var C = cupLeft(kid), got = dayPts(kid, today()).t, mn = isMN(kid);
    if (!C.length) return mn ? '<div class="ms-cup ok">' + mnCups(got) + '</div>' : '<div class="ms-cup ok">🎉 Hôm nay đã lấy đủ <b>15/15</b> điểm cúp. Giỏi quá!</div>';
    return '<div class="ms-cup">' + (mn ? mnCups(got) : '<span class="ms-cupt">🏆 Cúp hôm nay ' + got + '/15 · còn lấy:</span>') + C.map(function (c) {
      var x = cupGo(kid, c.k, L) || {};
      return '<button class="ms-it ms-cupb" type="button" data-app="' + (x.app || 'tuvung') + '"' + (x.n < x.of ? msJ(x) : '') + '>' + c.ic + ' <b>+' + c.n + '</b> ' + esc(c.t) + '</button>';
    }).join('') + '</div>';
  }
  /* 🧩 16/12/2026 bố mẹ chọn mẫu "Ba khối màu theo môn" (trang-cua-be-gop-nhiem-vu.png): Nhiệm vụ hôm nay thu thành dải gọn,
     việc tiếng Anh, Toán, Tiếng Việt/Ngữ văn thành ba khối, mỗi dòng ghi rõ số điểm cúp. Áp cho các bé có môn lớp (không áp Sam/Soo, người lớn).
     Chỉ hiển thị, không đổi điểm. Bài Toán/TV gợi ý lấy từ trang lớp (lop-chung.js todayCards lưu tc_sug_<bé> trên máy). */
  function learnOn(kid) { return !!(D && (cup3(kid) && appOf(kid) || nl3(kid) && tasks(kid).length >= 5)); }   /* 🧑 người lớn: anh yêu cầu 16/12 thiết kế tương tự */
  function lbRow(o) {
    return '<button class="ms-it lb-it' + (o.ok ? ' ok' : '') + (o.nx ? ' nx' : '') + (o.y ? ' y' : '') + (o.lock ? ' lock' : '') + '" type="button" data-app="' + o.app + '"' + (o.j || '') + '><span class="lb-p">' + (o.ok ? '✅' : o.lock ? '🔒' : o.ic) + '</span><span class="lb-t">' + o.t + '</span>' + (o.c ? '<span class="lb-c' + (o.cok ? ' g' : '') + '">' + o.c + '</span>' : '') + '</button>';
  }
  function lbSum(kid, L, p, you) {
    var main = L.filter(function (x) { return !x.bonus; }), done = main.filter(function (x) { return x.n >= x.of; }).length, ch = L.filter(function (x) { return x.bonus; })[0];
    var enLeft = main.filter(function (x) { return x.n < x.of; }).length, allDone = !enLeft && (!ch || ch.n >= ch.of);
    var sub = allDone ? you + ' đã làm xong hết! Giỏi quá! 🎉' : !enLeft ? 'Xong hết rồi! Vào mở rương báu nào 🎁' : 'Còn <b>' + enLeft + ' việc</b>' + (ch && ch.lock ? ' · xong là mở rương 🎁' : '');
    return '<div class="td-card lb-sum"><div class="ms-ring" style="--p:' + Math.round(done / main.length * 100) + '"><b>' + done + '/' + main.length + '</b></div><div class="lb-st"><h3>🎯 Nhiệm vụ hôm nay</h3><div class="ms-sub">' + sub + '</div>' +
      '<div class="lb-cup">🏆 Cúp <b>' + p.t + '/15</b><span class="lb-bar"><i style="width:' + Math.min(100, Math.round(p.t / 15 * 100)) + '%"></i></span>' + (p.t >= 15 ? ' 🎉' : '') + '</div></div>' +
      '<button class="ms-say" type="button" aria-label="Đọc to nhiệm vụ">🔊</button></div>';
  }
  function learnNL5(kid) {
    var L = tasks(kid), p = dayPts(kid, today()), main = L.filter(function (x) { return !x.bonus; }), done = main.filter(function (x) { return x.n >= x.of; }).length, open5 = p.t >= CHEST_MIN;
    var sub = open5 ? '🎁 Đã mở rương hằng ngày <b>+' + chestXu(kid, today()) + ' 🪙</b>' + (done < main.length ? ' · còn ' + (main.length - done) + ' việc' : ' · xong hết! 🎉') : 'Còn <b>' + (main.length - done) + ' việc</b> · đủ <b>' + CHEST_MIN + ' cúp</b> là mở rương 🎁';
    var h = '<div class="td-card lb-sum"><div class="ms-ring" style="--p:' + Math.round(done / main.length * 100) + '"><b>' + done + '/' + main.length + '</b></div><div class="lb-st"><h3>🎯 Nhiệm vụ hôm nay</h3><div class="ms-sub">' + sub + '</div>' +
      '<div class="lb-cup">🏆 Cúp <b>' + p.t + '/15</b><span class="lb-bar"><i style="width:' + Math.min(100, Math.round(p.t / 15 * 100)) + '%"></i><u style="left:' + Math.round(CHEST_MIN / 15 * 100) + '%">🎁</u></span>' + (p.t >= 15 ? ' 🎉' : '') + '</div></div>' +
      '<button class="ms-say" type="button" aria-label="Đọc to nhiệm vụ">🔊</button></div>';
    var C = [['+3 🏆 +' + 10 * nwX(kid) + ' 🪙', p.nw], ['+2 🏆 +5 🪙', p.ng], ['+2 🏆 +5 🪙', p.nh], ['+4 🏆 đến +20 🪙', p.acc >= 4], ['+2 🏆 +5 🪙', p.ls]], nx = main.filter(function (x) { return x.n < x.of; })[0], accGo = { app: 'tuvung', ic: '🎯', n: 0, of: 1 };
    var gA = Math.min(2, Math.round((p.acc || 0) / 2));   /* 17/12/2026: đủ 2 bài mà chưa đạt 45/50 → nói rõ cần làm thêm bài mới có cúp */
    var rows = main.map(function (x, i) { var aM = x.ic === '🎯' && x.n >= x.of && gA < 2;
      var t = x.ic === '🎯' ? (aM ? 'Luyện thêm 2/2<small>Đã làm đủ bài 👍 Muốn có cúp: làm thêm bài, đúng từ ' + prT(kid) + ' câu' + (p.prPct != null ? ' (vừa rồi ' + p.prPct + '%)' : '') + '</small>' : 'Luyện thêm ' + Math.min(x.n, 2) + '/2' + (x.n < x.of ? '<small>Đúng từ ' + prT(kid) + ' câu mới được cúp</small>' : '')) : x.t + (x.sub ? '<small>' + esc(x.sub) + '</small>' : '');
      return lbRow({ ok: x.n >= x.of, nx: x === nx, ic: x.ic, t: t, c: C[i][0], cok: !!C[i][1], app: 'tuvung', j: msJ(x.ic === '🎯' && x.n >= x.of ? accGo : x) }); }).join('');
    rows += lbRow({ y: 1, ok: !!p.p3, ic: '💪', t: 'Bài Luyện thêm thứ 3 đạt 45/50', c: '+2 🏆', cok: !!p.p3, app: 'tuvung', j: p.p3 ? '' : msJ(accGo) });
    var go = nx ? { t: '▶ Học tiếp: ' + nx.t, j: msJ(nx) } : { t: '▶ Học thêm bài', j: msJ(accGo) }, left = main.length - done;
    return h + '<div class="lb-grid"><section class="lb lb-en lb-nl"><div class="lb-hd"><span class="lb-e">📘</span><div><b>Tiếng Anh</b><small>' + (left ? 'Còn ' + left + ' việc' : 'Xong rồi! 🎉') + '</small></div><span class="lb-ct">' + done + '/' + main.length + '</span></div>' +
      '<div class="lb-its">' + rows + '</div><button class="ms-it lb-go" type="button" data-app="tuvung"' + go.j + '>' + esc(go.t) + '</button></section></div>';
  }
  function learnNL(kid) {
    if (cupN5(kid)) return learnNL5(kid);
    var L = tasks(kid), p = dayPts(kid, today()), M = TODAY_NL, ch = L[4], main = L.slice(0, 4), nxt = main.filter(function (x) { return x.n < x.of; })[0];
    var key = ['nw', 'rv', 'ng', 'nh'], rows = main.map(function (x, i) {
      return lbRow({ ok: x.n >= x.of, nx: x === nxt, ic: x.ic, t: x.t + (x.bonus ? '<small>Hôm nay bận: không bắt buộc</small>' : x.sub ? '<small>' + esc(x.sub) + '</small>' : ''), c: '+' + M[key[i]][2] + ' 🏆', cok: p[key[i]] > 0, app: 'tuvung', j: msJ(x) });
    }).join('');
    rows += lbRow({ ok: ch.n >= ch.of, lock: ch.lock, ic: '🎁', t: 'Mở rương báu', c: '', app: 'tuvung', j: msJ(ch) });
    var J = function (ic) { return msJ({ app: 'tuvung', ic: ic, n: 0, of: 1 }); };
    rows += lbRow({ y: 1, ok: p.pr > 0, ic: '🎯', t: '1 bài Luyện thêm 50 câu', c: '+2 🏆', cok: p.pr > 0, app: 'tuvung', j: p.pr ? '' : J('🎯') });
    rows += lbRow({ y: 1, ok: p.ls > 0, ic: '🎧', t: '1 bài Luyện nghe', c: '+2 🏆', cok: p.ls > 0, app: 'tuvung', j: p.ls ? '' : J('🎧') });
    rows += lbRow({ y: 1, ok: p.g90 >= 2, ic: '✨', t: 'Luyện thêm đúng từ 45/50' + (p.g90 ? ' <i>' + p.g90 + '/2</i>' : ''), c: '+1 🏆 mỗi bài', cok: p.g90 >= 2, app: 'tuvung', j: p.g90 >= 2 ? '' : J('🎯') });
    var go = nxt ? { t: '▶ Học tiếp: ' + nxt.t, j: msJ(nxt) } : ch.n < ch.of && !ch.lock ? { t: '▶ Mở rương báu 🎁', j: msJ(ch) } : { t: '▶ Học thêm bài', j: p.pr ? (p.ls ? J('🎯') : J('🎧')) : J('🎯') };
    var left = main.filter(function (x) { return x.n < x.of; }).length;
    return lbSum(kid, L, p, 'Bạn') + '<div class="lb-grid"><section class="lb lb-en lb-nl"><div class="lb-hd"><span class="lb-e">📘</span><div><b>Tiếng Anh</b><small>' + (left ? 'Còn ' + left + ' việc · xong là mở rương 🎁' : 'Xong buổi học rồi! 🎉') + '</small></div><span class="lb-ct">' + (4 - left) + '/4</span></div>' +
      '<div class="lb-its">' + rows + '</div><button class="ms-it lb-go" type="button" data-app="tuvung"' + go.j + '>' + esc(go.t) + '</button></section></div>';
  }
  /* 🧠 31/12/2026 (anh đồng ý theo khuyến nghị): Toán nâng cao của Anh Phong mời 3 buổi một tuần (thứ Ba, Năm, Bảy) ngay dưới bài Toán; chỉ mời, không tính vào số việc, cúp hay rương */
  var TNC_NGAY = { anhphong: [2, 4, 6] };
  function tncRow(kid) {
    if ((TNC_NGAY[kid] || []).indexOf(new Date(today() + 'T12:00:00').getDay()) < 0) return '';
    var n = 0; try { n = ((JSON.parse(localStorage.getItem('tnc-v1-' + kid) || '{}').days || {})[today()] || [0])[0] || 0; } catch (e) { }
    return lbRow({ ok: n >= 5, ic: '🧠', t: 'Toán nâng cao<small>' + (n >= 5 ? 'Hôm nay làm ' + n + ' câu rồi, giỏi quá!' : 'Khoảng 10 phút, học thêm cho vui') + '</small>', app: 'toannc' });
  }
  function learn5(kid) {   /* 🏆 16/12 tối: ba khối theo luật mới (không còn Ôn tập, rương tự mở khi đủ 10 cúp) */
    var L = tasks(kid), p = dayPts(kid, today()), main = L.filter(function (x) { return !x.bonus; }), done = main.filter(function (x) { return x.n >= x.of; }).length;
    var nw = L[0], pr = L[1], ls = L[2], tT = L[3], tV = L[4], open5 = p.t >= CHEST_MIN, app = appOf(kid), v = app === 'lop6' || app === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt';
    var sub = open5 ? '🎁 Đã mở rương hằng ngày <b>+' + chestXu(kid, today()) + ' 🪙</b>' + (done < main.length ? ' · còn ' + (main.length - done) + ' việc' : ' · xong hết, giỏi quá! 🎉') : 'Còn <b>' + (main.length - done) + ' việc</b> · đủ <b>' + CHEST_MIN + ' cúp</b> là mở rương 🎁';
    var h = '<div class="td-card lb-sum"><div class="ms-ring" style="--p:' + Math.round(done / main.length * 100) + '"><b>' + done + '/' + main.length + '</b></div><div class="lb-st"><h3>🎯 Nhiệm vụ hôm nay</h3><div class="ms-sub">' + sub + '</div>' +
      '<div class="lb-cup">🏆 Cúp <b>' + p.t + '/15</b><span class="lb-bar"><i style="width:' + Math.min(100, Math.round(p.t / 15 * 100)) + '%"></i><u style="left:' + Math.round(CHEST_MIN / 15 * 100) + '%">🎁</u></span>' + (p.t >= 15 ? ' 🎉' : '') + '</div></div>' +
      '<button class="ms-say" type="button" aria-label="Đọc to nhiệm vụ">🔊</button></div>';
    /* 17/12/2026 (anh góp ý): làm đủ 2 bài Luyện thêm mà chưa đúng từ 27/30 (45/50) thì chưa có cúp → dòng Luyện thêm chưa tích xong, nói rõ cần làm thêm bài;
       dưới thanh Cúp gợi ý các việc còn lấy được cúp, bấm vào thẳng việc đó */
    var accGo = { app: 'tuvung', ic: '🎯', n: 0, of: 1 }, T = prT(kid), gA = Math.min(2, Math.round((p.acc || 0) / 2)), accMiss = pr.n >= pr.of && gA < 2;
    var nx = nw.n < nw.of ? nw : pr.n < pr.of || accMiss ? pr : ls.n < ls.of ? ls : null;
    var prT2 = pr.n < pr.of ? 'Luyện thêm ' + Math.min(pr.n, 2) + '/2<small>Đúng từ ' + T + ' câu mới được cúp' + (gA ? ' · đã đạt ' + gA + '/2 bài' : '') + '</small>'
      : accMiss ? 'Luyện thêm 2/2<small>Đã làm đủ bài 👍 Muốn có cúp: làm thêm bài, đúng từ ' + T + ' câu' + (p.prPct != null ? ' (vừa rồi ' + p.prPct + '%)' : '') + '</small>' : 'Luyện thêm 2/2';
    var rows = lbRow({ ok: nw.n >= nw.of, nx: nx === nw, ic: '📘', t: nw.t + (nw.sub ? '<small>' + esc(nw.sub) + '</small>' : ''), c: '+4 🏆 +' + 10 * nwX(kid) + ' 🪙', cok: p.en > 0, app: 'tuvung', j: msJ(nw) }) +
      lbRow({ ok: pr.n >= pr.of, nx: nx === pr && !accMiss, ic: '🎯', t: prT2, c: accMiss ? 'còn +' + (2 - gA) * 2 + ' 🏆' : '+4 🏆 đến +20 🪙', cok: p.acc >= 4, app: 'tuvung', j: msJ(pr.n < pr.of ? pr : accGo) }) +
      lbRow({ ok: ls.n >= ls.of, nx: nx === ls, ic: '🎧', t: 'Luyện nghe 30 câu', c: '+3 🏆 +5 🪙', cok: p.ls > 0, app: 'tuvung', j: msJ(ls) });
    var go = nx ? { t: nx === pr && accMiss ? '▶ Làm thêm bài Luyện thêm' : '▶ Học tiếp: ' + (nx === nw ? 'Học từ mới' : nx === pr ? 'Luyện thêm' : 'Luyện nghe'), j: msJ(nx === pr && accMiss ? accGo : nx) } : { t: '▶ Học thêm bài', j: msJ(accGo) };
    var enL = [nw, pr, ls].filter(function (x) { return x.n < x.of; }).length;
    var jS = function (key) { return ' data-j="' + esc(JSON.stringify({ sel: app === 'lop6' ? (key === 'toan' ? '.tc6.toan .go' : '.tc6.van .go') : key === 'toan' ? '.tc.toan .tc-go' : '.tc:not(.toan) .tc-go', click: 1 })) + '"'; };
    var HN = [];
    if (!p.en) HN.push({ t: '📘 Học từ mới', n: 4, a: 'tuvung', j: msJ(nw) });
    if (gA < 2) HN.push({ t: '🎯 Luyện thêm đúng ' + T + (gA ? '' : ' ×2'), n: (2 - gA) * 2, a: 'tuvung', j: msJ(pr.n < pr.of ? pr : accGo) });
    if (!p.ls) HN.push({ t: '🎧 Luyện nghe', n: 3, a: 'tuvung', j: msJ(ls) });
    if (!p.toan) HN.push({ t: subIc(kid) + ' 1 bài Toán', n: 2, a: app, j: jS('toan') });
    if (!p.tv) HN.push({ t: '📖 1 bài ' + v, n: 2, a: app, j: jS('tv') });
    if (HN.length) h = h.replace('</div></div><button class="ms-say"', '</div><div class="lb-hint"><span>💡 Còn lấy được <b>' + HN.reduce(function (a, x) { return a + x.n; }, 0) + ' 🏆</b>:</span>' +
      HN.map(function (x) { return '<button class="ms-it lb-hc" type="button" data-app="' + x.a + '"' + x.j + '>' + x.t + ' <b>+' + x.n + '</b></button>'; }).join('') + '</div></div><button class="ms-say"');
    h += '<div class="lb-grid"><section class="lb lb-en"><div class="lb-hd"><span class="lb-e">📘</span><div><b>Tiếng Anh</b><small>' + (enL ? 'Còn ' + enL + ' việc' : accMiss ? 'Xong rồi! Còn cúp Luyện thêm chưa lấy' : 'Xong rồi! Giỏi quá 🎉') + '</small></div><span class="lb-ct">' + (3 - enL) + '/3</span></div><div class="lb-its lb-3">' + rows + '</div>' +
      '<button class="ms-it lb-go" type="button" data-app="tuvung"' + go.j + '>' + go.t + '</button></section>';
    var sg = null; try { sg = JSON.parse(localStorage.getItem('tc_sug_' + kid) || 'null'); } catch (e) { }
    var blk = function (cls, ic, name, key, x) {
      var ok = x.n >= x.of, g = sg && sg[key], j = ' data-j="' + esc(JSON.stringify({ sel: app === 'lop6' ? (key === 'toan' ? '.tc6.toan .go' : '.tc6.van .go') : key === 'toan' ? '.tc.toan .tc-go' : '.tc:not(.toan) .tc-go', click: 1 })) + '"';
      var t = g && g.t ? esc(g.t) + (ok || g.s ? '<small>' + (ok ? 'Con làm xong hôm nay rồi, giỏi lắm!' : esc(g.s)) + '</small>' : '') : 'Bài tuần này trên lớp<small>Bấm để vào học</small>', R5 = subRule(kid);
      return '<section class="lb ' + cls + '"><div class="lb-hd"><span class="lb-e">' + ic + '</span><div><b>' + name + '</b><small>' + R5.day + '</small></div><span class="lb-ct">' + (ok ? '✓' : '0/1') + '</span></div>' +
        '<div class="lb-its">' + lbRow({ ok: ok, nx: !ok && !nx, ic: key === 'toan' ? '📐' : '📖', t: t, c: R5.rw, cok: ok, app: app, j: j }) + (key === 'toan' ? tncRow(kid) : '') + '</div>' +
        '<button class="ms-it lb-go' + (ok ? ' lt' : '') + '" type="button" data-app="' + app + '"' + j + '>' + (ok ? '▶ Học thêm bài' : '▶ Học bài ' + name) + '</button></section>';
    };
    return h + blk('lb-toan', subIc(kid), 'Toán', 'toan', tT) + blk('lb-tv', '📖', v, 'tv', tV) + '</div>';
  }
  function learnHtml(kid) {
    if (nl3(kid)) return learnNL(kid);
    if (cup5(kid)) return learn5(kid);
    var L = tasks(kid), main = L.filter(function (x) { return !x.bonus; }), done = main.filter(function (x) { return x.n >= x.of; }).length;
    var ch = L.filter(function (x) { return x.bonus; })[0], p = dayPts(kid, today()), M = lblOf(kid, today());
    var nw = L[0], rv = L[1], pr = L[2], ls = L[3], sb = main.filter(function (x) { return x.nb || x.app !== 'tuvung'; })[0];
    var en = [nw, rv, pr, ls], enLeft = en.filter(function (x) { return x.n < x.of; }), app = appOf(kid), v = app === 'lop6' || app === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt';
    var ring = Math.round(done / main.length * 100), allDone = done === main.length && (!ch || ch.n >= ch.of);
    var sub = allDone ? 'Con đã làm xong hết! Giỏi quá! 🎉' : done === main.length ? 'Xong hết rồi! Vào mở rương báu nào 🎁' : 'Còn <b>' + (main.length - done) + ' việc</b>' + (ch && ch.lock && enLeft.length ? ' · xong tiếng Anh là mở rương 🎁' : '');
    var cupPct = Math.min(100, Math.round(p.t / 15 * 100));
    var h = '<div class="td-card lb-sum"><div class="ms-ring" style="--p:' + ring + '"><b>' + done + '/' + main.length + '</b></div><div class="lb-st"><h3>🎯 Nhiệm vụ hôm nay</h3><div class="ms-sub">' + sub + '</div>' +
      '<div class="lb-cup">🏆 Cúp <b>' + p.t + '/15</b><span class="lb-bar"><i style="width:' + cupPct + '%"></i></span>' + (p.t >= 15 ? ' 🎉' : '') + '</div></div>' +
      '<button class="ms-say" type="button" aria-label="Đọc to nhiệm vụ">🔊</button></div>';
    /* Khối Tiếng Anh */
    var nxt = nw.n < nw.of ? nw : rv.n < rv.of ? rv : pr.n < pr.of ? pr : ls.n < ls.of ? ls : null;
    var rows = [
      { x: nw.n < nw.of ? nw : rv, ok: nw.n >= nw.of && rv.n >= rv.of, ic: '📘', t: 'Học ' + nw.of + ' từ mới + ôn tập' + (nw.sub ? '<small>' + esc(nw.sub) + '</small>' : ''), c: '+' + M.en[2] + ' 🏆', cok: p.en > 0, nx: nxt === nw || nxt === rv },
      { x: pr, ok: pr.n >= pr.of, ic: '🎯', t: 'Luyện thêm ' + Math.min(pr.n, 2) + '/2', c: '+1 🏆 mỗi bài', cok: p.pr >= 2, nx: nxt === pr },
      { x: ls, ok: ls.n >= ls.of, ic: '🎧', t: 'Luyện nghe ' + (window.BANK && BANK.kid(kid) && +String(BANK.kid(kid).grade || '').replace(/\D/g, '') <= 3 ? '15' : '30') + ' câu', c: '+1 🏆 · Khó +2 🏆', cok: p.ls >= 2, nx: nxt === ls }
    ].map(function (r) { return lbRow({ ok: r.ok, nx: r.nx, ic: r.ic, t: r.t, c: r.c, cok: r.cok, app: 'tuvung', j: msJ(r.x) }); }).join('');
    if (ch) rows += lbRow({ ok: ch.n >= ch.of, lock: ch.lock, ic: '🎁', t: 'Mở rương báu', c: '', app: ch.app || 'tuvung', j: msJ(ch) });
    var accGo = { app: 'tuvung', ic: '🎯', n: 0, of: 1 };
    rows += lbRow({ y: 1, ok: (p.acc || 0) >= 2, ic: '✨', t: 'Luyện thêm đúng từ 45/50' + (p.acc ? ' <i>' + p.acc + '/2</i>' : ''), c: '+1 🏆 mỗi bài', cok: (p.acc || 0) >= 2, app: 'tuvung', j: (p.acc || 0) < 2 ? msJ(accGo) : '' });
    rows += lbRow({ y: 1, ok: !!p.p3, ic: '💪', t: 'Thêm bài Luyện thêm thứ 3', c: '+1 🏆', cok: !!p.p3, app: 'tuvung', j: !p.p3 ? msJ(accGo) : '' });
    var enDone = en.length - enLeft.length;
    var go = nxt ? { t: '▶ Học tiếp: ' + (nxt === nw ? 'Học từ mới' : nxt === rv ? 'Ôn tập' : nxt === pr ? 'Luyện thêm' : 'Luyện nghe'), j: msJ(nxt) }
      : ch && ch.n < ch.of && !ch.lock ? { t: '▶ Mở rương báu 🎁', j: msJ(ch) } : { t: '▶ Học thêm bài', j: msJ(accGo) };
    h += '<div class="lb-grid"><section class="lb lb-en"><div class="lb-hd"><span class="lb-e">📘</span><div><b>Tiếng Anh</b><small>' + (enLeft.length ? 'Còn ' + enLeft.length + ' việc' + (ch && ch.lock ? ' · xong là mở rương 🎁' : '') : 'Xong rồi! Giỏi quá 🎉') + '</small></div><span class="lb-ct">' + enDone + '/4</span></div>' +
      '<div class="lb-its">' + rows + '</div><button class="ms-it lb-go" type="button" data-app="tuvung"' + go.j + '>' + go.t + '</button></section>';
    /* Khối Toán, Tiếng Việt / Ngữ văn */
    var tv = subTV(kid, today()), sg = null; try { sg = JSON.parse(localStorage.getItem('tc_sug_' + kid) || 'null'); } catch (e) { }
    var both = '+' + M.sub[2] + ' 🏆 +' + XU.sub + ' 🪙';
    var blk = function (cls, ic, name, key, other, extra) {
      var ok = !!tv[key === 'toan' ? 't' : 'v'], g = sg && sg[key], j = ' data-j="' + esc(JSON.stringify({ sel: app === 'lop6' ? (key === 'toan' ? '.tc6.toan .go' : '.tc6.van .go') : key === 'toan' ? '.tc.toan .tc-go' : '.tc:not(.toan) .tc-go', click: 1 })) + '"';
      var t = g && g.t ? esc(g.t) + (ok || g.s ? '<small>' + (ok ? 'Con làm xong hôm nay rồi, giỏi lắm!' : esc(g.s)) + '</small>' : '') : 'Bài tuần này trên lớp<small>Vào xem bài hôm nay</small>';
      return '<section class="lb ' + cls + '"><div class="lb-hd"><span class="lb-e">' + ic + '</span><div><b>' + name + '</b><small>Xong cả Toán + ' + (v === 'Ngữ văn' ? 'Văn' : 'TV') + ': ' + both + '</small></div><span class="lb-ct">' + (ok ? '✓' : '0/1') + '</span></div>' +
        '<div class="lb-its">' + lbRow({ ok: ok, nx: !ok && !nxt, ic: key === 'toan' ? '📐' : '📖', t: t, c: '+' + M.sub[2] + ' 🏆 cùng ' + other, cok: p.sub > 0, app: app, j: j }) + (extra || '') + '</div>' +
        '<button class="ms-it lb-go' + (ok ? ' lt' : '') + '" type="button" data-app="' + app + '"' + j + '>' + (ok ? '▶ Học thêm bài' : '▶ Học bài ' + (key === 'toan' ? 'Toán' : name)) + '</button></section>';
    };
    if (sb) h += blk('lb-toan', subIc(kid), 'Toán', 'toan', v === 'Ngữ văn' ? 'Văn' : 'TV') + blk('lb-tv', '📖', v, 'tv', 'Toán');
    return h + '</div>';
  }
  var LB_CSS = '@media(max-width:600px){.lb-hint{display:none!important}}.lb-hint{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;font-size:14px;font-weight:700;color:#92400E}.lb-hint>span{width:100%}.lb-sum:has(.lb-hint){align-items:flex-start}.lb-hint .lb-hc{min-height:44px;padding:6px 13px;border-radius:999px;border:2px solid #FCD34D;background:#FFFBEB;color:#92400E;font:inherit;font-size:14px;font-weight:800;cursor:pointer;touch-action:manipulation;width:auto;margin:0}.lb-hint .lb-hc b{color:#B45309}.nu .lb-hint{color:#9D174D}.nu .lb-hint .lb-hc{border-color:#F9A8D4;background:#FDF2F8;color:#9D174D}.nu .lb-hint .lb-hc b{color:#BE185D}' +
    '.lb-sum .ms-ring,.lb-sum .ms-sub{display:none}.lb-sum .lb-cup{margin-top:4px;font-size:17px}.lb-sum{display:flex;align-items:center;gap:14px}.lb-st{flex:1;min-width:0}.lb-st h3{margin:0 0 2px;font-size:20px}' +
    '.lb-cup{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:15px;font-weight:800;color:#B45309}.lb-bar{flex:1;max-width:180px;height:10px;border-radius:9px;background:#FEF3C7;border:1px solid #FCD34D;overflow:hidden}.lb-bar{position:relative;overflow:visible}.lb-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#FBBF24,#F59E0B)}.lb-bar u{position:absolute;top:-9px;transform:translateX(-50%);font-size:15px;text-decoration:none}@media(min-width:720px){.lb-en .lb-its.lb-3{grid-template-columns:1fr 1fr 1fr}}' +
    '.lb-grid{display:grid;gap:14px;margin:14px 0}@media(min-width:720px){.lb-grid{grid-template-columns:1fr 1fr;align-items:start}.lb-en{grid-column:1/3}.lb-en .lb-its{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}}' +
    '.lb{border-radius:24px;padding:14px;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.12)}.lb-en{background:linear-gradient(135deg,#B4380A,#C6430B)}.lb-toan{background:linear-gradient(135deg,#2257C4,#2F6FE4)}.lb-tv{background:linear-gradient(135deg,#A82656,#CC2F66)}' +
    '.lb-hd{display:flex;align-items:center;gap:10px;margin-bottom:10px}.lb-hd>div{flex:1;min-width:0}.lb-hd b{display:block;font-family:"Baloo 2",Nunito,sans-serif;font-size:23px;line-height:1.1}.lb-hd small{font-size:13.5px;font-weight:700}.lb-e{font-size:34px}' +
    '.lb-ct{background:rgba(0,0,0,.24);border-radius:999px;padding:3px 11px;font-weight:900;font-size:15px}' +
    '.lb-it{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;margin:0 0 8px;padding:9px 12px;border:3px solid transparent;border-radius:16px;background:#fff;color:#1E293B;font:800 16px Nunito,sans-serif;text-align:left;cursor:pointer;touch-action:manipulation}' +
    '.lb-it.ok{background:rgba(255,255,255,.86);color:#14632F}.lb-it.nx{border-color:#FCD34D;box-shadow:0 0 0 3px rgba(252,211,77,.45)}.lb-it.y{background:#FFF9DB}.lb-it.y.ok{background:rgba(255,249,219,.75)}.lb-it.lock{opacity:.85}' +
    '.lb-p{font-size:22px;flex:none}.lb-t{flex:1;min-width:0;line-height:1.25}.lb-t small{display:block;font-size:13px;color:#475569;font-weight:700}.lb-t i{font-style:normal;color:#B45309}' +
    '.lb-c{flex:none;background:#FFF3BF;color:#B45309;border-radius:999px;padding:3px 9px;font-size:13px;font-weight:900;white-space:nowrap}.lb-c.g{background:#D3F9D8;color:#1B6B30}@media(min-width:720px){.lb-en .lb-it{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:auto 1fr;gap:4px 10px}.lb-en :is(.lb-p,.lb-t){align-self:start}.lb-en .lb-c{grid-column:2;justify-self:start;align-self:end}}.lb-hd small{display:block;text-wrap-style:balance}' +
    '.lb-go{display:block;width:100%;text-align:center;min-height:54px;border:0;border-radius:16px;background:linear-gradient(180deg,#FFF3A3,#FFD43B);color:#7A4A00;font:900 18px Nunito,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 4px 0 rgba(146,64,14,.35)}.lb-go:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(146,64,14,.35)}.lb-go.lt{background:rgba(255,255,255,.9);color:#1C5FD4}.lb-tv .lb-go.lt{color:#C2255C}' +
    '#pTiles.gon,#pMini.gon{display:flex;gap:10px;flex-wrap:nowrap}#pTiles.gon>*,#pMini.gon>*{flex:1 1 0;min-width:0;max-width:240px}#pMini.gon>*{max-width:none}#pTiles.gon .ln4{grid-column:auto;min-height:88px;padding:10px 4px;gap:2px}#pTiles.gon .ln4 .ic{font-size:32px}#pTiles.gon .ln4 .t{font-size:15px;line-height:1.15}#pTiles.gon .ln4 .s{display:none}' +
    '#pMini.gon{margin-top:10px}#pMini.gon button{flex-direction:column;justify-content:center;text-align:center;gap:4px;min-height:88px;padding:10px 4px}#pMini.gon .mi{font-size:30px}#pMini.gon b{font-size:15px;line-height:1.15}#pMini.gon small{display:none}' +
    /* 🌸 16/12/2026 anh chọn A "Vườn hoa hồng pastel" cho các bé gái (#pKid.nu, index.html) */
    '.nu .lb{border:3px solid #fff;box-shadow:0 6px 18px rgba(236,72,153,.25);position:relative;overflow:hidden}.nu .lb-hd,.nu .lb-ct{position:relative;z-index:1}' +
    '.nu .lb::after{content:"🌸";position:absolute;right:-6px;top:-8px;font-size:64px;opacity:.35;transform:rotate(18deg);pointer-events:none}' +
    '.nu .lb::before{content:"✿ ❀ ✿";position:absolute;left:14px;bottom:-4px;font-size:22px;color:rgba(255,255,255,.55);letter-spacing:6px;pointer-events:none}' +
    '.nu .lb{color:#5A0F35}.nu .lb-ct{background:rgba(255,255,255,.55)}.nu .lb-en{background:linear-gradient(135deg,#F472B6,#FBA4CF)}.nu .lb-toan{background:linear-gradient(135deg,#A78BFA,#C4B5FD)}.nu .lb-tv{background:linear-gradient(135deg,#FB7185,#FDA4AF)}' +
    '.nu .lb-it{border-radius:20px}.nu .lb-it.nx{border-color:#F9A8D4;box-shadow:0 0 0 3px rgba(249,168,212,.5)}.nu .lb-c{background:#FCE7F3;color:#BE185D}.nu .lb-c.g{background:#D3F9D8;color:#1B6B30}.nu .lb-t i{color:#BE185D}' +
    '.nu .lb-go{background:linear-gradient(180deg,#FFE4F1,#F9A8D4);color:#831843;box-shadow:0 4px 0 rgba(190,24,93,.3)}.nu .lb-go.lt{background:rgba(255,255,255,.9);color:#BE185D}' +
    '.nu .lb-cup{color:#BE185D}.nu .lb-bar{background:#FCE7F3;border-color:#F9A8D4}.nu .lb-bar i{background:linear-gradient(90deg,#F9A8D4,#EC4899)}.nu .lb-sum{background:linear-gradient(135deg,#FFF1F7,#F5EDFF);border:2px dashed #F9A8D4}' +
    /* 30/12/2026: điện thoại, nhãn thưởng xuống dưới tên việc, thẳng cột với tên (trước nằm cạnh, ép tên thành 2–3 dòng so le) */
    '@media(max-width:520px){.lb-it{display:grid;grid-template-columns:28px minmax(0,1fr);gap:3px 10px;padding:8px 12px}.lb-c{grid-column:2;justify-self:start}.lb-p{text-align:center}}@media(max-width:400px){.lb-it{font-size:15.5px}.lb-c{font-size:12.5px;padding:2px 9px}}';
  function missionSpeech(kid) {
    var L = tasks(kid).filter(function (x) { return !x.bonus && x.n < x.of; });
    var nm = nameOf(kid);
    var C = cupLeft(kid), cs = C.length ? ' Con còn lấy thêm được ' + C.reduce(function (a, c) { return a + c.n; }, 0) + ' điểm cúp: ' + C.map(function (c) { return c.t.replace(/\s*\(.*\)$/, ''); }).join(', ') + '.' : ' Hôm nay con đã lấy đủ 15 điểm cúp.';   /* 🏆 14/12/2026: đọc cả việc còn lấy được điểm cúp */
    try { if (window.RUONG && isMN(kid)) cs += ' ' + RUONG.MOC.thang(kid).map(function (t) { return RUONG.MOC.doc(kid, t); }).join(' '); } catch (e) {}   /* 🎁 rương học thêm theo mốc */
    if (!L.length) return 'Chào ' + nm + '. Hôm nay con đã làm xong hết nhiệm vụ rồi. Giỏi quá!' + cs;
    return 'Chào ' + nm + '. Hôm nay con còn ' + L.length + ' việc: ' + L.map(function (x) { return x.t.replace('/', ' và '); }).join('. ') + '.' + cs;
  }
  /* ---------- 🎁 Quà hôm nay (07/12/2026, bố mẹ chọn phương án D, làm trên bản thử trước) ----------
     Nút trên trang của bé mở danh sách việc có thưởng; bấm việc nào thì vào thẳng việc đó (index.html → goGift).
     Chỉ HIỂN THỊ các mức thưởng đang có, không đổi con số: STAR trong tuvung.html, RULES / ITMC / TN trong bank.js,
     XU ở trên, FIGHT / TDC trong nuoithu.html. Đổi luật ở các chỗ đó thì sửa lại chữ ở đây cho khớp. */
  function gifts(kid) {
    if (isMN(kid)) return mnGifts(kid);
    if (isNL(kid) && today() >= NL2_FROM) return nlGifts(kid);
    var t = today(), fam = famOf(kid), L = tasks(kid), app = appOf(kid), B = window.BANK || {}, R = (B.RULES && B.RULES[kid]) || null, g = D.goal[kid];
    var S = function (v) { return fam ? { v: v, u: '⭐' } : null; }, X = function (v) { return { v: v, u: '🪙', c: 'xu' }; };
    var nw = L[0], rv = L[1], pr = L[2], ls = L[3], sb = app ? L[4] : null, ch = L[L.length - 1];
    var en4 = enDoneT(kid);   /* 31/12: trước lấy 4 dòng đầu nên từ 17/12 dính cả bài Toán */
    var rs = R && R.round ? R.round.steps.map(function (x) { return x[1]; }) : [2, 1];
    function row(o) { o.pills = (o.pills || []).filter(Boolean); o.ok = o.of ? o.n >= o.of : !!o.ok; return o; }
    var main = [
      row({ k: 'nw', ic: '📘', t: nw.t, n: nw.n, of: nw.of, pills: [S('+2'), X('+' + XU.good)], note: nw.sub || 'Xong cả học từ mới và ôn tập: +' + XU.en + ' 🪙', app: 'tuvung', jump: { sel: '#nGo', click: 1 } }),
      row({ k: 'rv', ic: '🔁', t: 'Ôn tập từ cũ', n: rv.n, of: 1, pills: [S('+1…+2'), X('+' + XU.en)], note: (fam ? 'Ôn xong +1 ⭐, đúng ngay từ 90% thêm +1 ⭐. ' : '') + 'Xong cả học từ mới và ôn tập: +' + XU.en + ' 🪙', app: 'tuvung', jump: { sel: '#rGo', click: 1 } }),
      row({ k: 'pr', ic: '🎯', t: '2 bài luyện thêm', n: pr.n, of: 2, pills: [S('tới +3 mỗi bài'), X('+' + XU.good)], note: (fam ? (kid === 'anhphong' ? 'Mỗi bài 30 câu: 27 câu đúng +1 ⭐, 28 +2 ⭐, 29–30 +3 ⭐. Bài thứ 3, 4 chỉ có sao khi đúng 29–30 câu (+3 ⭐). ' : 'Mỗi bài 50 câu: 45–46 câu đúng +1 ⭐, 47–48 +2 ⭐, 49–50 +3 ⭐. Bài thứ 3, 4 chỉ có sao khi đúng 49–50 câu (+3 ⭐). ') : '') + 'Bài làm tốt +' + XU.good + ' 🪙 (tối đa ' + XU.goodEn + ' bài tiếng Anh mỗi ngày)', app: 'tuvung', jump: { sel: '#pGo', card: '.part' } }),
      row({ k: 'ls', ic: '🎧', t: '1 bài luyện nghe', n: ls.n, of: 1, pills: [S('+1…+4'), X('+' + XU.good + '…+' + (XU.good + XU.hardLs))], note: (fam ? 'Bài Dễ: đúng 80–90% +1 ⭐, từ 91% +2 ⭐. Bài Khó: +2 ⭐ / +4 ⭐. Mỗi ngày tối đa 2 bài nghe có sao. ' : '') + 'Bài làm tốt +' + XU.good + ' 🪙, bài Khó +' + (XU.good + XU.hardLs) + ' 🪙', app: 'tuvung', jump: { sel: '#lsGo', card: '.part' } })
    ];
    if (sb) main.push(row({ k: 'sb', ic: sb.ic, t: sb.t, n: sb.n, of: sb.of, nb: sb.nb, pills: [X('+' + XU.sub), S('+' + Math.min.apply(null, rs) + '…+' + Math.max.apply(null, rs) + ' mỗi bài')],
      note: (sb.nb ? (today() >= CUP4_FROM ? 'Học trọn 1 lượt (từ 10 câu, bài ít câu thì làm hết bài; đúng từ ' + (today() >= CUP5_FROM ? 80 : 70) + '%) 1 bài Toán và 1 bài ' + (appOf(kid) === 'lop6' || appOf(kid) === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt') + (mlOn(kid) ? ' chưa thuộc (chưa đạt Kiểm tra bài), hoặc 1 đề chặng' : appOf(kid) === 'lop6' ? ' chưa đạt 10 điểm' : ' chưa đạt 3 sao') + (mlOn(kid) ? '' : ' hoặc chưa học (môn đã đạt tối đa mọi bài thì bài nào cũng được)') + ': +' : 'Học trọn 1 lượt (đạt từ 1 sao) 1 bài Toán và 1 bài ' + (appOf(kid) === 'lop6' || appOf(kid) === 'lop7' ? 'Ngữ văn' : 'Tiếng Việt') + ' chưa đạt 3 sao hoặc chưa học: +') + XU.sub + ' 🪙. ' : 'Đủ ' + g + ' câu hôm nay: +' + XU.sub + ' 🪙. ') + (fam ? 'Mỗi bài 10 câu đúng từ 90% +1 ⭐, đúng hết +2 ⭐ (tối đa ' + (R && R.round ? R.round.cap : 4) + ' bài). ' : '') + 'Bài làm tốt +' + XU.good + ' 🪙 (tối đa ' + XU.goodSub + ' bài), lần đầu làm tốt một bài thêm +' + XU.first + ' 🪙', app: app }));
    main.push(row({ k: 'ch', ic: '🎁', t: 'Mở rương báu', ok: ch.n >= ch.of, lock: !en4 && !(ch.n >= ch.of), pills: [X('+' + XU.chest[0] + '…+' + XU.chest[1])], note: ch.n >= ch.of ? 'Con đã mở rương hôm nay rồi' : en4 ? 'Rương đã mở được, vào lấy quà nào!' : 'Làm xong 4 việc tiếng Anh ở trên là mở được rương, mở luôn 🐾 Nuôi thú', app: 'tuvung', jump: { sel: '#chestGo', click: 1, card: '.chestcard' } }));
    var extra = [];
    if (B.TN && B.TN.kids.indexOf(kid) >= 0) { var tx = tnXu(kid, t), cap = B.TN.cap;
      extra.push(row({ k: 'tn', tx: tx, cap: cap, ic: '⚡', t: app === 'lop6' ? 'Tính nhanh' : app === 'lop1' ? 'Cộng trừ nhanh' : app === 'lop2' ? 'Cộng trừ nhanh, bảng cửu chương' : 'Tính nhanh, bảng cửu chương', ok: tx >= cap, prog: tx + '/' + cap + ' 🪙',
        pills: [X('tới +' + cap), R && R.drill ? S('kỉ lục +' + R.drill.v) : null], note: 'Lượt làm tốt +' + B.TN.good + ', rất tốt +' + B.TN.great + ', phá kỉ lục +' + B.TN.rec + ' 🪙 (tối đa ' + cap + ' 🪙 mỗi ngày). Thuộc chắc một bảng nhân hoặc bảng chia, vượt một mức: +' + B.TN.table + ' 🪙',
        app: app === 'lop6' ? 'tinhnhanh' : app, jump: app === 'lop6' ? null : { sel: '.tool-card', text: 'nhanh|cửu chương' } })); }
    var lx = lsXu(kid, t);
    extra.push(row({ k: 'hs', ic: '📜', t: 'Lịch sử Việt Nam', prog: lx ? '+' + lx + ' 🪙' : '', pills: [X('+5 mỗi bài')], note: 'Huy chương mỗi thời kỳ: Đồng +20, Bạc +15, Vàng +15 🪙 và 2 mảnh rèn; cứ 10 bài có rương đồ', app: 'lichsu' }));
    if (B.ITMC && (B.itmcOn ? B.itmcOn(kid, t) : kid === 'anhphong' && t <= B.ITMC.end)) { var ix = itmcXu(kid, t), ist = B.itmcStar ? B.itmcStar(kid, t) : fam;   /* mở cho Mun, Thanh Nghị 12/12/2026 */
      extra.push(row({ k: 'it', ic: '🏅', t: kid === 'anhphong' ? 'Luyện thi Toán ITMC' : 'Luyện Toán tư duy ITMC', prog: ix ? '+' + ix + ' 🪙' : '', pills: [ist ? S('tới +2 mỗi lượt') : null, X('tới +' + B.ITMC.xu.ir + ' mỗi lượt')], note: 'Luyện 10 câu: ' + (B.itmcXuTxt ? B.itmcXuTxt('r') : '') + ' (tối đa ' + B.ITMC.xrCap + ' lượt)' + (ist ? '; đúng 9 câu +1 ⭐, đúng hết +2 ⭐' : '') + '. Thi thử: tới +' + B.ITMC.xu.it + ' 🪙' + (ist ? ' và +5 ⭐' : '') + '. Xong lộ trình hôm nay: ' + (ist ? '+2 ⭐ ' : '') + '+' + B.ITMC.xu.ip + ' 🪙', app: 'itmc' })); }
    extra.push(vtRow(kid, t, !en4, 'Mở khi xong các việc tiếng Anh. '));
    extra.push(row({ k: 'fi', ic: '⚔️', t: 'Đấu thú và Thủ thành', lock: !en4, pills: [X('+1…+3 mỗi trận thắng')], note: (en4 ? '' : 'Mở khi xong các việc tiếng Anh. ') + FI_TXT, app: 'thu' }));
    if (cup5(kid, t) && app) {   /* 🏆 16/12: Quà hôm nay theo luật mới (cúp + xu từng việc) */
      var p5 = dayPts(kid, t), T5 = tasks(kid), J5 = { en: { sel: '#nGo', click: 1 }, acc: { sel: '#pGo', card: '.part' }, ls: { sel: '.part.ls' } };
      main = T5.filter(function (x) { return !x.bonus; }).map(function (x) {
        var c = { en: ['+4 🏆', '+' + 10 * nwX(kid, t), 'Học xong cả bước kiểm tra nhanh. Chọn học nhiều từ hơn mặc định (' + nwBase(kid) + ' từ): xu ×2'], acc: ['+2 🏆 mỗi bài', '+5…+10 mỗi bài', 'Mỗi bài đạt ' + prT(kid) + ': +2 cúp, +5 xu; từ ' + (isC1(kid) ? '29/30' : '48/50') + ': +10 xu. Xu tính tối đa 4 bài/ngày. Bài Luyện thêm có cả từ đến hạn ôn'], ls: ['+3 🏆', '+5', 'Làm tốt (đúng từ 80%): +5 xu, tối đa 2 bài/ngày'], toan: ['+' + SUB5.cup + ' 🏆', '+' + SUB5.xu, 'Học trọn 1 lượt, ' + subRule(kid).cond], tv: ['+' + SUB5.cup + ' 🏆', '+' + SUB5.xu, 'Học trọn 1 lượt, ' + subRule(kid).cond] }[x.k5];
        return row({ k: x.k5, ic: x.ic, t: x.t, n: x.n, of: x.of, pills: [{ v: c[0], u: '' }, X(c[1])], note: c[2], app: x.app, jump: x.app === 'tuvung' ? J5[x.k5] : null });
      });
      main.push(row({ k: 'ch', ic: '🎁', t: 'Rương hằng ngày', ok: p5.t >= CHEST_MIN, lock: p5.t < CHEST_MIN, pills: [X('+' + CHEST5[0] + '…+' + CHEST5[1])], note: p5.t >= CHEST_MIN ? 'Đã mở rương hôm nay: +' + chestXu(kid, t) + ' 🪙' : 'Đủ ' + CHEST_MIN + ' cúp là rương tự hiện, chạm để mở (đang ' + p5.t + '/15)', app: 'tuvung' }));
    }
    var st = 0; try { var o = B.todayBySrc(kid); Object.keys(o).forEach(function (k) { if (o[k] > 0) st += o[k]; }); } catch (e) { }
    var left = main.filter(function (x) { return !x.ok; }).length;
    return { fam: fam, main: main, extra: extra, star: st, xu: xpToday(kid), pts: dayPts(kid, t).t, left: left };
  }
  /* 🧑 Quà hôm nay của người lớn (đợt 2, 13/12/2026): buổi học 4 việc +15, học thêm 1 bài +10, rương 5–10, Hôm nay bận +8 */
  function nlGifts(kid) {
    var t = today(), L = tasks(kid), ch = nlDay(kid, t), X = function (v) { return { v: v, u: '🪙', c: 'xu' }; };
    function row(o) { o.pills = (o.pills || []).filter(Boolean); o.ok = o.of ? o.n >= o.of : !!o.ok; return o; }
    var J = { '📘': { sel: '#nGo', click: 1 }, '🔁': { sel: '#rGo', click: 1 }, '📗': { sel: '#nlGGo', click: 1 }, '👂': { sel: '#nlHGo', click: 1 } };
    var NOTE = { '📘': 'Nghe, đọc theo, rồi làm bài kiểm tra nhanh', '🔁': 'Ôn những từ đến hạn hôm nay', '📗': 'Đọc giải thích rồi làm khoảng 20 câu', '👂': 'Nghe hội thoại hoặc bài nói, trả lời câu hỏi' };
    var main = L.slice(0, 4).map(function (x) { return row({ k: x.ic, ic: x.ic, t: x.t, n: x.n, of: x.of, pills: [X('+' + XU.en)], note: NOTE[x.ic] + (x.bonus ? ' (hôm nay bận: không bắt buộc)' : '') + '. Xong cả 4 việc: +' + XU.en + ' 🪙', app: 'tuvung', jump: J[x.ic] }); });
    var xtra = ch.pr + Math.max(0, ch.ng - 1) + Math.max(0, ch.nh - 1);
    main.push(row({ k: 'hx', ic: '🎯', t: 'Học thêm 1 bài', n: Math.min(xtra, 1), of: 1, pills: [X('+' + XU.sub)], note: 'Luyện thêm 50 câu, hoặc bài ngữ pháp, bài nghe thứ hai: +' + XU.sub + ' 🪙. Bài làm tốt (đúng từ 90%) +' + XU.good + ' 🪙, tối đa ' + XU.goodNL + ' bài mỗi ngày', app: 'tuvung', jump: { sel: '#pGo', card: '.part' } }));
    var r = D.vd[kid][t] || {}, op = !!r.chest;
    main.push(row({ k: 'ch', ic: '🎁', t: 'Mở rương báu', ok: op, lock: !ch.ok && !op, pills: [X('+' + XU.chest[0] + '…+' + XU.chest[1])], note: op ? 'Bạn đã mở rương hôm nay rồi' : ch.ok ? 'Rương đã mở được, vào lấy quà nào!' : 'Xong buổi học và 1 bài Luyện thêm 50 câu là mở được rương', app: 'tuvung', jump: { sel: '#chestGo', click: 1, card: '.chestcard' } }));
    if (cupN5(kid, t)) { var pn = dayPts(kid, t), NT5 = ['Nghe, đọc theo, rồi làm bài kiểm tra nhanh', 'Đọc giải thích rồi làm khoảng 20 câu', nlRead(t) ? 'Đọc một bài ngắn, trả lời câu hỏi' : 'Nghe hội thoại hoặc bài nói, trả lời câu hỏi', 'Mỗi bài đạt 45/50: +2 cúp, +5 xu; từ 48/50: +10 xu (xu tối đa 4 bài). Có cả từ đến hạn ôn', 'Làm tốt (từ 80%): +5 xu, tối đa 2 bài'],
        PL5 = [['+3 🏆', '+10'], ['+2 🏆', '+5'], ['+2 🏆', '+5'], ['+2 🏆 mỗi bài', '+5…+10 mỗi bài'], ['+2 🏆', '+5']], J5 = [J['📘'], J['📗'], MS_JUMP[nhRow()[0]], { sel: '#pGo', card: '.part' }, { sel: '.part.ls' }];
      main = L.filter(function (x) { return !x.bonus; }).map(function (x, i) { return row({ k: 'n5' + i, ic: x.ic, t: x.t, n: x.n, of: x.of, pills: [{ v: PL5[i][0], u: '' }, X(PL5[i][1])], note: NT5[i], app: 'tuvung', jump: J5[i] }); });
      main.push(row({ k: 'ch', ic: '🎁', t: 'Rương hằng ngày', ok: pn.t >= CHEST_MIN, lock: pn.t < CHEST_MIN, pills: [X('+' + CHEST5[0] + '…+' + CHEST5[1])], note: pn.t >= CHEST_MIN ? 'Đã mở rương hôm nay: +' + chestXu(kid, t) + ' 🪙' : 'Đủ ' + CHEST_MIN + ' cúp là rương tự hiện (đang ' + pn.t + '/15)', app: 'tuvung' })); }
    var lx = lsXu(kid, t), extra = [];
    if (!cupN5(kid, t)) extra.push(row({ k: 'bz', ic: '😮‍💨', t: 'Hôm nay bận', ok: nlBusyOk(kid, t), pills: [X('+' + XU.busy)], note: 'Chỉ ôn tập và 5 từ mới (khoảng 10 phút): +' + XU.busy + ' 🪙, vẫn giữ chuỗi ngày, không có rương', app: 'tuvung', jump: { sel: '#nlBusy', click: 1 } }));
    var ncx = ncXu(kid, t);
    extra.push(row({ k: 'nc', ic: '🚀', t: 'Học nâng cao', prog: ncx ? '+' + ncx + ' 🪙' : '', pills: [X('+5…+8 mỗi bài')], note: 'Lần làm đầu đúng từ 70% +5 🪙, từ 90% +8 🪙; làm lại đúng từ 90% mới có xu (tối đa 8 mỗi bài); xong cả một mảng +20 🪙', app: 'nangcao' }));
    var sdx = ncXu(kid, t, 'sau');
    extra.push(row({ k: 'sd', ic: '🔍', t: 'Học từ sâu', prog: sdx ? '+' + sdx + ' 🪙' : '', pills: [X('+5 mỗi lượt')], note: 'Lượt 10 câu với từ đã thuộc chắc, đúng từ 80% +5 🪙, tối đa 2 lượt mỗi ngày; không tính cúp', app: 'tusau' }));
    extra.push(row({ k: 'hs', ic: '📜', t: 'Lịch sử Việt Nam', prog: lx ? '+' + lx + ' 🪙' : '', pills: [X('+5 mỗi bài')], note: 'Huy chương mỗi thời kỳ: Đồng +20, Bạc +15, Vàng +15 🪙 và 2 mảnh rèn; cứ 10 bài có rương đồ', app: 'lichsu' }));
    extra.push(vtRow(kid, t, !enDoneT(kid), 'Mở khi xong từ mới, ngữ pháp, nghe hiểu. '));
    extra.push(row({ k: 'fi', ic: '⚔️', t: 'Đấu thú và Thủ thành', lock: !enDoneT(kid), pills: [X('+1…+3 mỗi trận thắng')], note: (enDoneT(kid) ? '' : 'Mở khi xong từ mới, ngữ pháp, nghe hiểu. ') + FI_TXT, app: 'thu' }));
    var left = main.filter(function (x) { return !x.ok; }).length;
    return { fam: false, main: main, extra: extra, star: 0, xu: xpToday(kid), pts: dayPts(kid, t).t, left: left };
  }
  /* 🔓 Các việc phải xong mới mở Nuôi thú (chat = true: mới gửi được tin): bé = các việc tiếng Anh; người lớn = từ mới, ngữ pháp, nghe hiểu (anh chốt 16/12); Sam, Soo = trạm Tiếng Anh, muốn nhắn tin thì đủ 4 trạm. Mọi nơi hỏi hàm này */
  function viecMo(kid, chat) { var L = tasks(kid).filter(function (x) { return !x.bonus && (isMN(kid) ? (chat ? /^(so|chu|en|kp)$/.test(x.st) : x.en) : x.app === 'tuvung'); }); return cupN5(kid) ? L.slice(0, 3) : L; }
  function enDoneT(kid) { var L = viecMo(kid); return !!L.length && L.every(function (x) { return x.n >= x.of; }); }
  /* 🌷 Quà hôm nay của Sam: 4 trạm + rương (số xu khớp MNX trong mamnon.html) */
  var MNX = { on: 5, st: 8, all4: 10, chest: CHEST5, cc: 5, s3: 10 };   /* rương: đúng số chestXu đang trao */
  /* 👑 dòng Vua tiếng Việt / Vua nhí trong Quà hôm nay (cả bé, Sam/Soo, người lớn) */
  function vtRow(kid, t, lock, lockTxt) {
    var V = (window.BANK && BANK.VT) || { day: [8, 6, 6], pass: [7, 7, 7], passMN: 7, cap: 20 }, mn = isMN(kid), x = vtXu(kid, t, 'd'), C = isNL(kid) ? 'Bạn' : 'Con';
    var o = { k: 'vt', ic: '👑', t: mn ? 'Gameshow Vua nhí' : 'Gameshow Vua tiếng Việt', ok: x >= V.cap, lock: lock && x < V.cap, prog: x >= V.cap ? '' : x + '/' + V.cap + ' 🪙', pills: [{ v: 'tới +' + V.cap, u: '🪙', c: 'xu' }],
      note: (lock ? lockTxt : '') + (mn ? 'Mỗi ván 10 câu chữ cái, số, so sánh (đọc to), đúng từ ' + V.passMN + ' câu là đạt: ván 1 +' + V.day[0] + ', ván 2 và 3 mỗi ván +' + V.day[1] + ' 🪙'
        : 'Mỗi ván 10 câu đố chữ: ván 1 đúng từ ' + V.pass[0] + '/10 +' + V.day[0] + ', ván 2 và 3 đúng từ ' + V.pass[1] + '/10 mỗi ván +' + V.day[1] + ' 🪙') + '. ' + C + ' vào Bảng vàng tuần chung với cả nhà', app: 'vuatv' };
    if (o.ok) o.note = C + ' đã nhận đủ ' + V.cap + ' 🪙 hôm nay. Chơi thêm không có xu nhưng vẫn tính điểm Bảng vàng';
    return o;
  }
  function mnGifts(kid) {
    var t = today(), L = tasks(kid), ch = L.filter(function (x) { return x.bonus; })[0], X = function (v) { return { v: v, u: '🪙', c: 'xu' }; };
    function row(o) { o.pills = (o.pills || []).filter(Boolean); o.ok = o.of ? o.n >= o.of : !!o.ok; return o; }
    var NOTE = { so: 'Đếm, so sánh, nhận biết hình: 6 câu, đúng 4 câu là qua trạm', chu: 'Làm quen chữ cái, nghe và chọn đúng chữ', en: 'Học ' + mnPer(kid) + ' từ tiếng Anh mới có hình, ôn lại từ cũ', kp: 'Nghe kể chuyện, khám phá chủ đề của tháng' };
    var main = L.slice(0, 4).map(function (x) { return row({ k: x.st, ic: x.ic, t: x.t, n: x.n, of: 1, pills: [X('+' + MNX.st)], note: NOTE[x.st], app: 'mamnon', jump: { sel: '[data-st="' + x.st + '"]', click: 1 } }); });
    var on = L.filter(function (x) { return x.st === 'on'; })[0];
    main.push(row({ k: 'on', ic: '🔁', t: on.t, n: on.n, of: 1, lock: on.lock, pills: [X('+' + MNX.on)], note: on.lock ? 'Qua đủ 4 trạm là mở bài ôn tập: 12 câu trộn số, chữ cái, tiếng Anh' : 'Ôn lại 12 câu trộn số, chữ cái, tiếng Anh, đúng 9 câu là qua: +' + MNX.on + ' 🪙 và +2 điểm đua tuần', app: 'mamnon', jump: { sel: '[data-st="on"]', click: 1 } }));
    main.push(row({ k: 'ch', ic: '🎁', t: 'Mở rương báu', ok: ch.n >= 1, lock: ch.lock, pills: [X('+' + MNX.all4), X('+' + MNX.chest[0] + '…+' + MNX.chest[1])], note: ch.n >= 1 ? 'Con đã mở rương hôm nay rồi' : ch.lock ? 'Qua đủ 4 trạm: +' + MNX.all4 + ' 🪙 và mở được rương báu' : 'Rương đã mở được, vào lấy quà nào!', app: 'mamnon', jump: { sel: '#mnChest', click: 1 } }));
    var tx = mnTcXu(kid, t);   /* 📚 Truyện cổ tích (13/12/2026): học thêm kiếm xu, ngoài 4 trạm */
    var extra = [row({ k: 'tc', ic: '📚', t: 'Truyện cổ tích', prog: tx ? '+' + tx + ' 🪙' : '', ok: mnTcN(kid, t) >= 3, pills: [X('+5 mỗi truyện')], note: 'Nghe truyện rồi trả lời 5 câu: +5 🪙, mỗi ngày 3 truyện có xu. Huy chương mỗi bộ: Đồng +20, Bạc +15, Vàng +15 🪙; cứ 15 truyện có rương đồ thú', app: 'truyen' }),
      vtRow(kid, t, !enOk(kid, t), 'Mở khi xong trạm Tiếng Anh. '),
      row({ k: 'fi', ic: '⚔️', t: 'Đấu thú và Thủ thành', lock: !enOk(kid, t), pills: [X('+1…+3 mỗi trận thắng')], note: (enOk(kid, t) ? '' : 'Mở khi xong trạm Tiếng Anh. ') + 'Thắng thú của bạn +2 🪙, thắng quái +2 🪙', app: 'thu' })];
    var left = main.filter(function (x) { return !x.ok; }).length;
    return { fam: false, main: main, extra: extra, star: 0, xu: xpToday(kid), pts: dayPts(kid, t).t, left: left };
  }
  /* 🪙 "Cách kiếm xu" trong Nuôi thú (anh chốt 15/12/2026): ghi đúng theo từng nhóm (bé lớn, Sam/Soo, người lớn), chia 4 phần để dễ theo dõi:
     Hôm nay (từng việc, đã xong chưa, lấy từ gifts) · Mỗi tuần · Mốc một lần · Trò chơi. Số lấy thẳng từ luật (XU, MNX, BANK.TN…), không ghi tay. */
  function xuGuide(kid) {
    if (!D) return ''; var g = gifts(kid), NL = isNL(kid), MN = isMN(kid), C = NL ? 'Bạn' : 'Con', B = window.BANK || {};
    var V = B.VT || { rank: [100, 80, 65, 50, 40, 30], miles: [], minR: 5 };   /* 👑 Vua tiếng Việt (15/12/2026) */
    function xuOf(r) { return (r.pills || []).filter(function (p) { return p && p.u === '🪙'; }).map(function (p) { return p.v; }).join(' · '); }
    function li(ic, t, x, st) { return '<li><span class="xg-i">' + ic + '</span><span class="xg-t">' + t + '</span>' + (x ? '<b class="xg-x">' + x + ' 🪙</b>' : '') + (st || '') + '</li>'; }
    var td = g.main.concat(g.extra).filter(function (r) { return r.k !== 'fi'; }).map(function (r) {
      var st = r.ok ? '<span class="xg-s ok">✅</span>' : r.lock ? '<span class="xg-s">🔒</span>' : r.prog ? '<span class="xg-s">' + r.prog + '</span>' : '';
      return li(r.ic, esc(r.t), xuOf(r), st); }).join('');
    var rk = rkXu(kid, monday(today())), wk = (rk === XU.rankA ? li('🏆', (isBM(kid) ? 'Đấu trường bố mẹ' : 'Đấu trường tuần') + ' (từ ' + WIN_MIN + ' điểm): hạng 1 / 2 / 3', '+' + rk.slice(0, 3).join(' / +')) + li('🏆', 'Hạng 4 / 5 / 6–' + rk.length, '+' + rk.slice(3, 6).join(' / +')) : li('🏆', (isBM(kid) ? 'Đấu trường bố mẹ' : 'Đấu trường tuần') + ' (từ ' + WIN_MIN + ' điểm): hạng 1 / 2 / 3 / 4–' + rk.length, '+' + rk[0] + ' / +' + rk[1] + ' / +' + rk[2] + ' / +' + rk[3])) +
      li('🎯', 'Trên 70 điểm cúp trong tuần', '+' + PASS_XU) + li('🌱', 'Tiến bộ nhất so với tuần trước (tăng từ ' + XU.progMin + ' điểm)', '+' + XU.prog) +
      vtWk() +
      li('🔥', 'Học liền 7 ngày', '+' + XU.streak) + (MN ? li('🔥', 'Ngày thứ 3, 10, 17… của chuỗi đủ 4 trạm', '+' + MNX.s3) : '');
    var mf = MAST_XU_FROM[kid], ms = MN ? li('🔤', 'Thuộc một chữ cái', '+10') + li('🔢', 'Thuộc các số 0–10', '+10') + li('🌏', 'Xong một chủ đề Khám phá', '+30') + li('🐶', 'Mỗi 10 từ tiếng Anh thuộc chắc', '+40') + li('📚', 'Xong cả bộ 5 truyện: Đồng / Bạc / Vàng', '+20 / +15 / +15') + li('🏅', 'Huy hiệu mới: Đồng / Bạc / Vàng / Kim cương / Huyền thoại', '+3 / +6 / +12 / +25 / +50')
      : li('🏆', 'Thuộc chắc thêm 50 từ tiếng Anh' + (mf ? ' (mốc đầu có xu: ' + (mf + 50) + ' từ)' : ''), '+' + XU.mast) + (NL ? '' : li('🧠', 'Nhớ lâu thêm 50 từ tiếng Anh (vẫn đúng sau một tháng)', '+100')) + li('🏅', 'Huy chương mới: Đồng / Bạc / Vàng / Kim cương / Huyền thoại', '+3 / +6 / +12 / +25 / +50') +
        (B.TN && B.TN.kids.indexOf(kid) >= 0 ? li('⚡', 'Tính nhanh: thuộc một bảng nhân hoặc chia / đủ 8 bảng / vượt một mức', '+' + B.TN.table + ' / +' + B.TN.all + ' / +' + B.TN.level) : '') +
        li('📜', 'Lịch sử: huy chương Đồng / Bạc / Vàng mỗi thời kỳ', '+20 / +15 / +15') + (NL ? li('🚀', 'Học nâng cao: xong cả một mảng', '+20') : '');
    function vtWk() { var r = V.rank; return li('👑', 'Bảng vàng ' + (MN ? 'Vua nhí' : 'Vua tiếng Việt') + ' (một bảng chung cả nhà, cộng ' + BANK.VT.top + ' ván điểm cao nhất tuần, từ ' + V.minR + ' ván có xu): hạng 1 / 2 / 3', '+' + r.slice(0, 3).join(' / +')) + li('👑', 'Bảng vàng: hạng 4 / 5 / 6–' + r.length + ', kèm rương đồ như đua tuần', '+' + r.slice(3, 6).join(' / +')); }
    ms += li('👑', (MN ? 'Vua nhí' : 'Vua tiếng Việt') + ': ' + V.miles.map(function (m) { return m[0]; }).join(' / ') + ' ván có xu', '+' + V.miles.map(function (m) { return m[1]; }).join(' / +'));
    var gm = li('⚔️', 'Đấu thú: thắng bạn ngang sức / bạn mạnh hơn / bạn kém từ 10 cấp', '+2 / +3 / +1') + li('⚔️', 'Thắng quái · thua bạn hơn ' + (NL ? 'mình' : 'con') + ' từ 10 cấp', '+2 · +1') +
      li('🏰', 'Thủ thành, Phi đội: lần đầu đạt ★ / ★★ / ★★★ ở mỗi cửa', '+2 / +4 / +8') + li('🏰', 'Cửa đã 3 sao, đánh lại được 3 sao', '+3') +
      li('👹', 'Săn boss: lần đầu qua mỗi cấp (cấp 1 đến 100, kèm mảnh rèn, cứ 5 cấp có rương)', '+10 … +90') +
      li('👑', (MN ? 'Vua nhí' : 'Vua tiếng Việt') + ': ván 1 / ván 2 / ván 3 đạt mỗi ngày (tối đa ' + (V.cap || 20) + ' 🪙)', '+' + (V.day || [8, 6, 6]).join(' / +'));
    function box(h, body, note) { return '<div class="xg-b"><h4>' + h + '</h4>' + (note ? '<div class="xg-n">' + note + '</div>' : '') + '<ul>' + body + '</ul></div>'; }
    return '<div class="xg-top">Hôm nay ' + C.toLowerCase() + ' đã kiếm <b>+' + (g.xu || 0) + ' 🪙</b></div>' +
      box('📅 Hôm nay', td, '✅ đã xong · 🔒 chưa mở') + box('🗓️ Mỗi tuần', wk) + box('⭐ Mốc một lần', ms) + box('🎮 Trò chơi', gm, 'Mỗi ngày 3 trận đấu thú (tối đa 2 trận có xu với cùng một bạn); Thủ thành, Phi đội, Săn boss mỗi trò 2 lượt.');
  }
  var GIFT_CSS = '.gf-sh{position:fixed;inset:0;z-index:1200;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));animation:gfIn .18s ease-out}' +
    '.gf-p{background:#fff;border-radius:26px;width:min(680px,100%);max-height:100%;overflow:auto;-webkit-overflow-scrolling:touch;padding:20px 20px 16px;box-shadow:0 20px 60px rgba(15,23,42,.35);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#1E293B;line-height:1.3}' +
    '.gf-h{display:flex;align-items:flex-start;gap:12px}.gf-h h3{margin:0;font-size:24px}.gf-h p{margin:4px 0 0;color:#475569;font-size:16px}.gf-x{margin-left:auto;flex:none;width:48px;height:48px;border-radius:14px;border:2px solid #E2E8F0;background:#fff;font-size:22px;cursor:pointer;touch-action:manipulation}' +
    '.gf-box{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 6px}.gf-box.b2{grid-template-columns:repeat(2,1fr)}.gf-box div{background:#F8FAFC;border:2px solid #E2E8F0;border-radius:16px;padding:10px 6px;text-align:center}.gf-box b{display:block;font-size:26px}.gf-box small{font-size:13px;color:#4F5D73;font-weight:700}' +
    '.gf-sec{font-size:14px;font-weight:900;color:#9A3412;margin:14px 2px 6px;letter-spacing:.03em}' +
    '.gf-it{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:2px solid #E2E8F0;background:#fff;border-radius:18px;padding:12px 14px;margin-bottom:8px;cursor:pointer;font:inherit;color:inherit;min-height:64px;touch-action:manipulation;box-shadow:0 3px 0 #E2E8F0}' +
    '.gf-it:active{transform:translateY(2px);box-shadow:0 1px 0 #E2E8F0}.gf-it .ic{font-size:28px;flex:none;width:36px;text-align:center}.gf-it .tx{flex:1;min-width:0}.gf-it .tx b{font-size:18px;display:block}.gf-it .tx small{display:block;font-size:13.5px;color:#4F5D73;margin-top:3px}' +
    '.gf-it .rw{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}.gf-pl{font-size:13.5px;font-weight:800;border-radius:99px;padding:3px 10px;background:#FEF9C3;color:#A16207;border:1px solid #FDE047;white-space:nowrap}.gf-pl.xu{background:#FFF7ED;color:#C2410C;border-color:#FDBA74}' +
    '.gf-it .go{flex:none;font-weight:800;font-size:15px;color:#fff;background:#EA580C;border-radius:12px;padding:9px 12px;white-space:nowrap}.gf-it .pg{flex:none;font-weight:800;color:#4F5D73;font-size:15px}' +
    '.gf-it.ok{background:#F0FDF4;border-color:#86EFAC;box-shadow:0 3px 0 #BBF7D0}.gf-it.ok .tx b{color:#15803D}.gf-it.ok .gf-pl{opacity:.6}.gf-it.ok .go{background:#22C55E}' +
    '.gf-it.lock{background:#F8FAFC}.gf-it.lock .go{background:#94A3B8}.gf-ft{text-align:center;color:#4F5D73;font-size:13.5px;margin-top:8px}' +
    '@keyframes gfIn{from{opacity:0}to{opacity:1}}@media (max-width:520px){.gf-sh{align-items:flex-end;padding:0}.gf-p{border-radius:24px 24px 0 0;max-height:92vh;padding-bottom:calc(16px + env(safe-area-inset-bottom))}.gf-it .go{display:none}.gf-box b{font-size:22px}}';
  function giftsHtml(kid) {
    var G = gifts(kid), i = 0;
    if (!document.getElementById('gfCss')) { var s = document.createElement('style'); s.id = 'gfCss'; s.textContent = GIFT_CSS; document.head.appendChild(s); }
    function pills(x) { return x.pills.length ? '<span class="rw">' + x.pills.map(function (p) { return '<span class="gf-pl' + (p.c ? ' ' + p.c : '') + '">' + p.v + ' ' + p.u + '</span>'; }).join('') + '</span>' : ''; }
    function it(x) {
      var r = '<button type="button" class="gf-it' + (x.ok ? ' ok' : '') + (x.lock ? ' lock' : '') + '" data-gi="' + (i++) + '"><span class="ic">' + (x.ok ? '✅' : x.lock ? '🔒' : x.ic) + '</span><span class="tx"><b>' + esc(x.t) + '</b>' + pills(x) + '<small>' + esc(x.note || '') + '</small></span>' +
        (x.of > 1 ? '<span class="pg">' + Math.min(x.n, x.of) + '/' + x.of + '</span>' : x.prog ? '<span class="pg">' + x.prog + '</span>' : '') +
        '<span class="go">' + (x.ok ? 'Xem' : x.lock ? 'Xem' : 'Làm →') + '</span></button>';
      return r;
    }
    /* bố mẹ yêu cầu 08/12/2026: việc chưa xong lên trên, việc đang khoá ở giữa, việc đã xong xuống dưới (giữ thứ tự gốc trong từng nhóm) */
    function srt(a) { var w = function (x) { return x.ok ? 2 : x.lock ? 1 : 0; }; return a.map(function (x, k) { return [x, k]; }).sort(function (p, q) { return w(p[0]) - w(q[0]) || p[1] - q[1]; }).map(function (p) { return p[0]; }); }
    var mainS = srt(G.main), extraS = srt(G.extra), all = mainS.concat(extraS);
    var h = '<div class="gf-p" role="dialog" aria-label="Quà hôm nay"><div class="gf-h"><div><h3>🎁 Quà hôm nay</h3><p>' +
      (G.left ? 'Còn <b>' + G.left + ' việc chính</b> đang chờ quà. Bấm vào việc nào là làm ngay việc đó nhé!' : 'Con đã xong hết việc chính rồi, giỏi quá! 🎉 Vẫn còn việc thêm có quà bên dưới.') + '</p></div>' +
      '<button type="button" class="gf-x" data-gx aria-label="Đóng">✕</button></div>' +
      '<div class="gf-box' + (G.fam ? '' : ' b2') + '">' + (G.fam ? '<div><b style="color:#A16207">' + G.star + ' ⭐</b><small>sao hôm nay</small></div>' : '') +
      '<div><b style="color:#C2410C">' + G.xu + ' 🪙</b><small>xu hôm nay</small></div><div><b style="color:#7E22CE">' + G.pts + '/15 🏆</b><small>điểm đấu trường</small></div></div>' +
      '<div class="gf-sec">VIỆC CHÍNH MỖI NGÀY</div>' + mainS.map(it).join('') +
      '<div class="gf-sec">VIỆC THÊM (KHÔNG BẮT BUỘC, VẪN CÓ QUÀ)</div>' + extraS.map(it).join('') +
      '<div class="gf-ft">Sao và xu tự cộng khi con làm xong. Chăm chỉ mỗi ngày để giữ chuỗi 🔥 nhé!</div></div>';
    return { html: h, rows: all, left: G.left };
  }
  /* ---------- 🐾 Thú nhắc việc còn được xu (08/12/2026, bố mẹ yêu cầu) ----------
     Thú cưng nói câu (xưng "tớ") nhắc bé những việc hôm nay CHƯA làm mà còn được xu, việc nhiều xu nhắc trước,
     việc đang khoá xếp sau. Chỉ nói về xu (cả 6 bạn), không đổi con số: lấy đúng mức thưởng như 🎁 Quà hôm nay (gifts).
     Dùng ở bong bóng lời thú trên trang của bé (index.html → petTalk) và trong chuồng Nuôi thú (nuoithu.html). */
  function petNudge(kid) {
    var G = gifts(kid), nm = nameOf(kid), p = pet(kid), B = window.BANK || {}, done = {};
    G.main.concat(G.extra).forEach(function (x) { done[x.k] = x.ok; });
    var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
    var NX = {
      nw: function () { return [XU.good + XU.en, done.rv ? nm + ' ơi, còn học từ mới nữa thôi! Xong là được +' + (XU.en + XU.good) + ' 🪙 cho tớ ăn no đó!' : pick([nm + ' ơi, mình học từ mới nhé! Xong cả từ mới và ôn tập là được +' + XU.en + ' 🪙 đó!', 'Tớ đói bụng rồi… ' + nm + ' học từ mới rồi ôn tập là có +' + XU.en + ' 🪙 mua đồ ăn cho tớ nha! 🥺'])]; },
      rv: function () { return [XU.en, done.nw ? 'Còn ôn tập từ cũ nữa thôi! Ôn xong là +' + XU.en + ' 🪙 ngay, ' + nm + ' cố lên! 💪' : pick(['Ôn lại từ cũ với tớ không? Xong cả từ mới và ôn tập là +' + XU.en + ' 🪙 đó!', nm + ' ôn từ cũ cho nhớ lâu nha, tớ chờ +' + XU.en + ' 🪙 nè!'])]; },
      pr: function (x) { var n = 2 - x.n; return [n * XU.good, pick(['Làm ' + (n > 1 ? '2 bài' : 'thêm 1 bài') + ' luyện thêm nhé! Bài nào làm tốt là +' + XU.good + ' 🪙 đó!', nm + ' ơi, còn ' + n + ' bài luyện thêm, làm tốt mỗi bài +' + XU.good + ' 🪙 cho tớ nha!'])]; },
      ls: function () { if (cup5(kid, today())) return [5, pick(['Mình nghe tiếng Anh một bài nha! Đúng từ 80% là +5 🪙 đó! 🎧', 'Tai tớ vểnh lên rồi nè! ' + nm + ' làm 1 bài luyện nghe, làm tốt là +5 🪙 nhé 🎧'])];
        return [XU.good + XU.hardLs, pick(['Mình nghe tiếng Anh một bài nha! Làm tốt +' + XU.good + ' 🪙, bài Khó tới +' + (XU.good + XU.hardLs) + ' 🪙 lận! 🎧', 'Tai tớ vểnh lên rồi nè! ' + nm + ' làm 1 bài luyện nghe để được xu nhé 🎧'])]; },
      sb: function (x) { if (x.nb) return [XU.sub + XU.good * XU.goodSub, 'Học 1 bài ' + String(x.t).replace(/^1 bài /, '') + ' là được +' + XU.sub + ' 🪙! ' + pick(['Tớ tin ' + nm + ' làm được! 💪', 'Cố lên ' + nm + ' ơi! ✨'])]; return [XU.sub + XU.good * XU.goodSub, 'Còn ' + Math.max(0, x.of - x.n) + ' câu ' + String(x.t).replace(/^\d+ câu /, '').replace(/ lớp \d+$/, '').replace(' / ', ' hoặc ') + ' nữa là đủ mục tiêu, được +' + XU.sub + ' 🪙! ' + pick(['Tớ tin ' + nm + ' làm được! 💪', 'Cố lên ' + nm + ' ơi! ✨'])]; },
      ch: function (x) { if (x.t === 'Rương hằng ngày') return [CHEST5[1], x.lock ? 'Đủ ' + CHEST_MIN + ' cúp là rương hằng ngày tự hiện, tới +' + CHEST5[1] + ' 🪙 đó! 🎁' : 'Rương mở được rồi kìa! Vào lấy +' + CHEST5[0] + ' đến +' + CHEST5[1] + ' 🪙 đi ' + nm + ' ơi! 🎁'];
        if (isMN(kid)) return [MNX.chest[1] + MNX.all4, x.lock ? 'Qua đủ 4 trạm là được +' + MNX.all4 + ' 🪙 và mở rương báu đó! 🎁' : 'Rương báu mở được rồi kìa! Vào lấy xu nào ' + nm + ' ơi! 🎁']; return [XU.chest[1], x.lock ? 'Làm xong 4 việc tiếng Anh là mở được rương báu, tới +' + XU.chest[1] + ' 🪙 đó! 🎁' : pick(['Rương báu mở được rồi kìa! Vào lấy +' + XU.chest[0] + ' đến +' + XU.chest[1] + ' 🪙 đi ' + nm + ' ơi! 🎁', 'Ơ kìa, rương báu đang chờ ' + nm + ' đó! Mở nhanh lấy xu nào! 🎁'])]; },
      acc: function (x) { var n = Math.max(0, x.of - x.n), hi = isC1(kid) ? '29/30' : '48/50'; return [n * 5, pick(['Làm ' + (n > 1 ? '2 bài' : 'thêm 1 bài') + ' Luyện thêm nhé! Bài đạt ' + prT(kid) + ' là +5 🪙, từ ' + hi + ' là +10 🪙 đó! 🎯', nm + ' ơi, còn ' + n + ' bài Luyện thêm, đạt ' + prT(kid) + ' mỗi bài +5 🪙 cho tớ nha!'])]; },
      toan: function (x) { return [10, pick(['Mình học ' + String(x.t).replace(/^1 bài /, 'một bài ') + ' nhé! Học trọn một lượt, đúng từ 80% là +10 🪙 đó! 💪', nm + ' ơi, làm ' + String(x.t).replace(/^1 bài /, 'một bài ') + ' với tớ nha! Đúng từ 80% được +10 🪙 ✨'])]; },
      tn: function (x) { var r = Math.max(0, (x.cap || 0) - (x.tx || 0)); return [r, 'Chơi ' + String(x.t).toLowerCase() + ' với tớ không? Hôm nay còn được tới +' + r + ' 🪙 đó! ⚡']; },
      tc: function () { var r = Math.max(0, 3 - mnTcN(kid, today())); return [r * 5, r ? pick(['Kể tớ nghe một truyện cổ tích đi! Mỗi truyện +5 🪙 đó 📚', nm + ' ơi, mình nghe truyện cổ tích nhé! Nghe xong trả lời câu hỏi là có xu 📚']) : '']; },
      hs: function () { var lx = lsXu(kid, today()); return [lx ? 3 : 5, lx ? 'Kể tớ nghe thêm một chuyện Lịch sử nữa đi! Mỗi bài +5 🪙 đó 📜' : pick(['Hôm nay mình học một bài Lịch sử nha! Mỗi bài +5 🪙 📜', nm + ' kể tớ nghe chuyện ngày xưa đi! Học một bài Lịch sử được +5 🪙 nè 📜'])]; },
      it: function () { var ix = itmcXu(kid, today()), X = (B.ITMC && B.ITMC.xu) || { ir: 10, ip: 20 }; return [ix ? 3 : X.ir + X.ip, ix ? 'Luyện ITMC thêm một lượt nữa nhé, mỗi lượt tới +' + X.ir + ' 🪙! 🏅' : 'Mình luyện Toán ITMC đi! Xong lộ trình hôm nay được +' + X.ip + ' 🪙 đó! 🏅']; },
      so: function () { return [MNX.st, pick(['Mình đi Trạm Số nhé! Đếm giỏi là được +' + MNX.st + ' 🪙 đó! 🔢', nm + ' ơi, tớ thích đếm cùng ' + nm + ' lắm! Trạm Số +' + MNX.st + ' 🪙 nha'])]; },
      chu: function () { return [MNX.st, pick(['Mình học chữ cái với tớ không? Qua trạm là +' + MNX.st + ' 🪙! 🔤', 'Chữ cái xinh lắm đó ' + nm + ' ơi! Trạm Chữ cái +' + MNX.st + ' 🪙'])]; },
      en: function (x) { if (!isMN(kid)) { var ex = 10 * nwX(kid, today()); return [ex, pick([nm + ' ơi, mình học ' + x.of + ' từ mới nhé! Xong cả bước kiểm tra là được +' + ex + ' 🪙 đó! 📘', 'Tớ đói bụng rồi… ' + nm + ' học ' + x.of + ' từ mới là có +' + ex + ' 🪙 mua đồ ăn cho tớ nha! 🥺'])]; }
        return [MNX.st + 1, pick(['Hôm nay có ' + mnPer(kid) + ' từ tiếng Anh mới kìa! Học xong là +' + MNX.st + ' 🪙 và tớ được đi chơi đó! 🐶', nm + ' ơi, học tiếng Anh với tớ nha! +' + MNX.st + ' 🪙'])]; },
      on: function (x) { return [MNX.on, x.lock ? 'Xong 4 trạm là mở bài Ôn tập, thêm +' + MNX.on + ' 🪙 đó! 🔁' : pick(['Mình ôn bài với tớ nhé! Bài Ôn tập +' + MNX.on + ' 🪙 🔁', nm + ' ơi, ôn lại số, chữ và tiếng Anh nha! +' + MNX.on + ' 🪙'])]; },
      kp: function () { return [MNX.st, pick(['Tớ muốn nghe kể chuyện! Trạm Khám phá +' + MNX.st + ' 🪙 nha 🌏', 'Mình đi khám phá điều mới nhé! +' + MNX.st + ' 🪙'])]; },
      fi: function (x) { return [x.lock ? 0 : 4, x.lock ? '' : pick(['Tớ muốn ra đấu trường! Thắng mỗi trận được +2 🪙 đó ⚔️', 'Cho tớ đi đấu với thú của các bạn đi! Thắng là có xu ⚔️'])]; }
    };
    NX.tv = NX.toan;
    var L = [];
    G.main.concat(G.extra).forEach(function (x) {
      if (x.ok || !NX[x.k]) return; var r = NX[x.k](x); if (!r[1] || !(r[0] > 0)) return;
      L.push({ k: x.k, xu: r[0], lock: !!x.lock, text: r[1], app: x.app, jump: x.jump || null, row: x });
    });
    L.sort(function (a, b) { return (a.lock - b.lock) || (b.xu - a.xu); });
    var all = !G.main.some(function (x) { return !x.ok; });
    var hi = all ? pick(['Hôm nay ' + nm + ' làm xong hết việc chính rồi, giỏi quá! 🎉', 'Tớ tự hào về ' + nm + ' lắm! Xong hết việc chính rồi 💖']) : '';
    return { name: p ? p.name : '', list: L, all: all, hi: hi };
  }
  function say(text) {
    if (window.GIONG) { GIONG.say(text, { lang: 'vi', rate: 0.95 }); return; }   // giọng đọc chung cho mọi máy (giongdoc.js)
    try {
      var ss = window.speechSynthesis; if (!ss) return; ss.cancel();
      var v = (ss.getVoices() || []).filter(function (x) { return /^vi(-|_|$)/i.test(x.lang); })[0];
      // chưa có giọng tiếng Việt (iPad mới mở) thì chờ một chút; vẫn không có thì thôi, không đọc bằng giọng tiếng Anh
      if (!v) { if ((say.n = (say.n || 0) + 1) <= 6) setTimeout(function () { say(text); }, 250); else say.n = 0; return; }
      say.n = 0;
      var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = 0.95;
      ss.speak(u);
    } catch (e) { }
  }

  /* ---------- 😴 Các bạn đang nghỉ ngơi (bố mẹ chọn phương án A 12/12/2026, luật ở bank.js REST) ---------- */
  /* ngày học gần nhất: tiếng Anh, luyện thêm/nghe, Toán/TV/Văn, ITMC, Lịch sử, tính nhanh, Vườn ươm (chỉ mở trang, chơi thú không tính) */
  function lastStudy(kid) {
    if (!D) return null; var best = '';
    function see(d) { if (d && d > best) best = d; }
    var vd = D.vd[kid] || {}; Object.keys(vd).forEach(function (d) { var r = vd[d]; if (r && ((r.new && r.new.length) || r.done || r.newDone || r.reviewDone || +r.q > 0)) see(d); });
    (D.pl[kid] || []).forEach(function (e) { if (e && e.t && +e.done > 0) see(ymdOf(e.t)); });
    var sj = D.sj[kid] || {}; Object.keys(sj).forEach(function (d) { if (sj[d] && +sj[d].q > 0) see(d); });
    try { BANK.extList(kid).forEach(function (e) { if (e && e.t && !/^(home|px|sx|cup)$/.test(e.src) && e.k !== 'cup') see(ymdOf(e.t)); }); } catch (e) { }
    try { BANK.vocabLed(kid).forEach(function (e) { if (e && e.t && e.v > 0 && (!e.k || e.k === 'auto') && !/^📌/.test(String(e.r))) see(ymdOf(e.t)); }); } catch (e) { }
    if (isMN(kid)) { var md = mnDays(kid); Object.keys(md).forEach(function (d) { var x = md[d]; if (x && (x.so || x.chu || x.en || x.kp)) see(d); }); }
    return best || null;
  }
  function restCalc() {
    if (!D || !window.BANK || !BANK.REST) return null;
    var R = BANK.REST, ng = D.ng || {}, t = today(), ids = [], why = {};
    KIDS.forEach(function (k) {
      if (R.never.indexOf(k) >= 0) return;
      var r = ng[k] || (R.init[k] ? { s: 'nghi', d: R.init[k], by: 'bm' } : null), last = lastStudy(k);
      if (r && r.s === 'nghi') { if (!last || last <= r.d) { ids.push(k); why[k] = { d: r.d, by: r.by || 'bm', last: last }; } return; }
      var base = [(BANK.kid(k) || {}).tu || R.base, r && r.s === 'hoc' ? r.d : '', last || ''].sort().pop();
      if (Math.round((parse(t) - parse(base)) / 864e5) >= R.days) { ids.push(k); why[k] = { d: addD(base, R.days), by: 'auto', last: last }; }
    });
    var o = { ids: ids, ng: ng, why: why, at: Date.now() }; BANK._restSave(o); return o;
  }
  /* bé bấm "Con học lại!" (s 'hoc') hoặc bố mẹ cho nghỉ / cho quay lại; lưu theo từng bé, không đè bạn khác */
  function restSet(kid, s, by) {
    var r = { s: s, d: today(), by: by || 'be', t: Date.now() }, o = BANK.restInfo();
    o.ng = Object.assign({}, o.ng || {}); o.ng[kid] = r; o.why = o.why || {};
    o.ids = o.ids.filter(function (x) { return x !== kid; }); if (s === 'nghi') { o.ids.push(kid); o.why[kid] = { d: r.d, by: r.by }; }
    BANK._restSave(o);
    if (D) { D.ng = Object.assign({}, D.ng || {}); D.ng[kid] = r; try { restCalc(); } catch (e) { } }
    if (!BANK.db) return Promise.resolve(false);
    var x = {}; x[kid] = r;
    try { return BANK.db.doc(BANK.REST.doc).set(x, { merge: true }).then(function () { return true; }, function () { return false; }); } catch (e) { return Promise.resolve(false); }
  }
  /* 📌 17/12/2026 (mục 22, anh duyệt): bố mẹ "Giao con ôn" một bài hay sai từ Góc bố mẹ. Lưu chung tài liệu trạng thái nghỉ ngơi (thu-cung/_nghi, trường giao)
     mà bảng thi đua vẫn đọc mỗi lần tải → không thêm lượt đọc. Máy vừa giao/bỏ giao giữ bản riêng (portal_giao_v1) để hiện ngay. Con làm xong một lượt bài đó sau lúc giao thì tự ẩn. */
  var GIAO_KEY = 'portal_giao_v1';
  /* 28/12/2026: thêm việc giao "từ hay sai" (mã <bé>_tu, w = số thứ tự các từ; bài Luyện thêm kế tiếp tự đưa vào) và kết quả sau khi con ôn xong (giaoKq) */
  function giaoRaw(kid) {
    var a = D && D.ng && D.ng.giao ? D.ng.giao[kid] : null, b = (lsGet(GIAO_KEY, {}) || {})[kid] || null;
    var g = (b && (!a || (+b.t || 0) >= (+a.t || 0))) ? b : a;
    return g && g.lid ? g : null;
  }
  function giaoDone(kid, g) {
    var t = +g.t || 0;
    if (L2F[appOf(kid)]) { var doc = D ? vvDoc(kid, D) : null; return !!(doc && (doc.rounds || []).some(function (r) { return Array.isArray(r) && +r[0] >= t && r[2] === g.lid && (+r[4] || 0) > 0; })); }
    if (appOf(kid) === 'lop6') {
      var st = lxOf(kid), n = 0, seen = {};
      [D ? l6Of(kid, D) : null, lsGet(st === 'lop6' ? 'vo-on-luyen-lop6-v1' : 'vo-on-luyen-' + st + '-v1', null)].forEach(function (S) {
        var it = S && S.items || {}; Object.keys(it).forEach(function (sid) { if (!seen[sid] && sid.split(':')[0] === g.lid && it[sid] && +it[sid].u >= t) { seen[sid] = 1; n++; } }); });
      return n >= 5;
    }
    return false;
  }
  function tuLam(kid, g) { return D ? (D.pl[kid] || []).filter(function (e) { return e && e.giao && e.t >= +g.t && e.total > 0 && e.done >= e.total; }).sort(function (a, b) { return b.t - a.t; })[0] : null; }
  function giaoOf(kid, tu) { var g = giaoRaw(tu ? kid + '_tu' : kid); return g && !(tu ? tuLam(kid, g) : giaoDone(kid, g)) ? g : null; }
  /* con đã ôn xong bài được giao → {nm, c đúng, n câu, sai: các từ còn sai}; chưa xong hoặc không giao → null */
  function giaoKq(kid, tu) {
    var g = giaoRaw(tu ? kid + '_tu' : kid), t = g ? +g.t || 0 : 0; if (!g) return null;
    if (tu) { var e = tuLam(kid, g), W; if (!e) return null; W = (g.w || []).filter(function (n) { return !Array.isArray(e.giao) || e.giao.indexOf(n) >= 0; }); var sai = W.filter(function (n) { return e.wrong && e.wrong[n]; }); return { g: g, nm: g.nm, n: W.length, c: W.length - sai.length, sai: sai, at: e.t }; }
    if (!giaoDone(kid, g)) return null;
    if (L2F[appOf(kid)]) { var R = (vvDoc(kid, D).rounds || []).filter(function (r) { return Array.isArray(r) && +r[0] >= t && r[2] === g.lid && (+r[4] || 0) > 0; }).sort(function (a, b) { return b[0] - a[0]; }); return { g: g, nm: g.nm, c: +R[0][3] || 0, n: +R[0][4], lan: R.length, at: +R[0][0] }; }
    var S = l6Of(kid, D) || {}, it = S.items || {}, n = 0; Object.keys(it).forEach(function (s) { if (s.split(':')[0] === g.lid && it[s] && +it[s].u >= t) n++; });
    var L = (S.lessons || {})[g.lid], h = L ? String(L.h || '').slice(-Math.min(20, n)) : ''; if (!h) return { g: g, nm: g.nm, c: null, n: n };
    return { g: g, nm: g.nm, c: h.split('1').length - 1, n: h.length, at: +L.u || 0 };
  }
  function giaoSet(kid, g, tu) {
    var v = g ? { lid: g.lid, nm: g.nm, app: appOf(kid), t: Date.now(), by: 'bm' } : { lid: '', t: Date.now(), by: 'bm' }; if (g && g.w) v.w = g.w; if (tu) kid += '_tu';
    var L = lsGet(GIAO_KEY, {}) || {}; L[kid] = v; lsSet(GIAO_KEY, L);
    if (D) { D.ng = Object.assign({}, D.ng || {}); D.ng.giao = Object.assign({}, D.ng.giao || {}); D.ng.giao[kid] = v; }
    if (!window.BANK || !BANK.db) return Promise.resolve(false);
    var x = { giao: {} }; x.giao[kid] = v;
    try { return BANK.db.doc(BANK.REST.doc).set(x, { merge: true }).then(function () { return true; }, function () { return false; }); } catch (e) { return Promise.resolve(false); }
  }
  function activeIds() { return KIDS.filter(function (k) { return !(window.BANK && BANK.resting && BANK.resting(k)); }); }

  /* ---------- Cảnh báo cho bố mẹ ---------- */
  function alerts() {
    if (!D) return []; var out = [], t = today();
    activeIds().forEach(function (k) {   // 😴 bạn đang nghỉ ngơi: không nhắc
      var tu = out.length;
      var nm = nameOf(k), vd = D.vd[k], sj = D.sj[k], sub = subN(k, 1);
      function lastDay(f) { for (var i = 0; i < 30; i++) { var d = addD(t, -i); if (f(d)) return i; } return 30; }
      var en = lastDay(function (d) { return dayDone(vd[d]); }), sb = lastDay(function (d) { return sj[d] && sj[d].q > 0; });
      /* 17/12/2026: bé mầm non nhắc theo trạm học; bé khác gộp tiếng Anh và môn lớp vào một dòng */
      var nd = function (n) { return '<b>' + (n >= 30 ? 'hơn 30' : n) + ' ngày</b>'; }, last = function (n) { return n >= 30 ? '' : ' (lần gần nhất: ' + dm(addD(t, -n)) + ')'; };
      if (isMN(k)) { var md = mnDays(k), mn = lastDay(function (d) { var x = md[d]; return x && (x.so || x.chu || x.en || x.kp); }); if (mn >= 2) out.push(['warn', nm + ' đã ' + nd(mn) + ' chưa học trạm nào ở Mầm non' + last(mn) + '.']); }
      else { var ws = []; if (en >= 2) ws.push(nd(en) + ' chưa học đủ bài tiếng Anh' + last(en)); if (sb >= 3 && /^lop/.test(appOf(k) || '')) ws.push(nd(sb) + ' chưa làm bài ' + sub); if (ws.length) out.push(['warn', nm + ' đã ' + ws.join(', và ') + '.']); }
      // độ chính xác 3 ngày gần nhất
      var q = 0, c = 0; for (var i = 1; i <= 3; i++) { var d = addD(t, -i), r = vd[d] || {}, x = sj[d] || { q: 0, c: 0 }; q += (+r.q || 0) + x.q; c += (+r.ok || 0) + x.c; }
      if (q >= 30 && c / q < 0.8) out.push(['warn', nm + ' làm đúng <b>' + Math.round(c / q * 100) + '%</b> trong 3 ngày qua, thấp hơn mức 80%. Nên cùng con xem lại các câu sai.']);
      // bài làm dở
      var part = (D.pl[k] || []).filter(function (e) { return e && e.t && e.total > 0 && e.done < e.total && (Date.now() - e.t) < 3 * 864e5; }).length;
      if (part >= 2) out.push(['info', nm + ' bỏ dở <b>' + part + ' bài</b> luyện tập trong 3 ngày qua (bài làm dở không được tính).']);
      // từ hay sai 7 ngày
      var wl = WORDS && (WORDS.filter(function (x) { return x.id === k; })[0] || {}).words, cnt = {};
      (D.pl[k] || []).forEach(function (e) { if (e && e.t && (Date.now() - e.t) < 7 * 864e5 && e.wrong) Object.keys(e.wrong).forEach(function (n) { cnt[n] = (cnt[n] || 0) + e.wrong[n]; }); });
      var top = Object.keys(cnt).filter(function (n) { return cnt[n] >= 2; }).sort(function (a, b) { return cnt[b] - cnt[a]; }).slice(0, 6);
      if (top.length && wl) out.push(['info', nm + ' hay sai các từ: ' + top.map(function (n) { var w = wl[n - 1]; return w ? '<b>' + esc(w[0]) + '</b> (' + esc(w[1]) + ') ×' + cnt[n] : ''; }).filter(Boolean).join(', ') + '.', 'tu', top.filter(function (n) { return wl[n - 1]; }).map(Number)]);
      // so tuần trước (cùng số ngày)
      var wk = monday(t), lw = addD(wk, -7), di = Math.round((parse(t) - parse(wk)) / 864e5), a = 0, b = 0;
      for (var j = 0; j <= di; j++) { a += dayPts(k, addD(wk, j)).t; b += dayPts(k, addD(lw, j)).t; }
      if (b >= 10 && a < b * 0.7) out.push(['warn', nm + ' tuần này được <b>' + a + ' điểm</b>, thấp hơn cùng kỳ tuần trước (' + b + ' điểm).']);
      if (en === 0 && lastDay(function (d) { return !dayDone(vd[d]); }) >= 5) out.push(['good', nm + ' học tiếng Anh đều đặn nhiều ngày liền. 👍']);
      for (; tu < out.length; tu++) out[tu].kid = k;   // 28/12/2026: ngăn Hôm nay chia theo từng bạn
    });
    return out;
  }
  /* số ngày từ lần học gần nhất (0 = hôm nay, 30 = hơn 30 ngày), cho danh sách các bạn ở Góc bố mẹ */
  function hocGan(k) {
    if (!D) return null; var md = isMN(k) ? mnDays(k) : {};
    for (var i = 0; i < 30; i++) { var d = addD(today(), -i), r = D.vd[k][d], x = D.sj[k][d], m = md[d]; if (dayDone(r) || (r && r.q > 0) || (x && x.q > 0) || (m && (m.so || m.chu || m.en || m.kp)) || dayPts(k, d).t > 0) return i; }
    return 30;
  }

  /* ---------- chúc mừng ---------- */
  function confetti() { var em = ['🎉', '⭐', '✨', '🎊', '🌟', '🏆']; for (var i = 0; i < 40; i++) { var s = document.createElement('span'); s.className = 'td-cf'; s.textContent = em[i % em.length]; s.style.left = Math.random() * 100 + 'vw'; s.style.fontSize = (16 + Math.random() * 20) + 'px'; s.style.animationDuration = (2 + Math.random() * 1.6) + 's'; s.style.animationDelay = Math.random() * .8 + 's'; document.body.appendChild(s); (function (x) { setTimeout(function () { x.remove(); }, 4600); })(s); } }
  var Q = [];
  /* 🪟 hàng chờ cửa sổ (17/12/2026, mục 7): có window.POPQ (index.html) thì chờ tới màn kết quả / trang chính rồi mới hiện, mỗi lần một cái.
     on: hàm gọi lúc cửa sổ thật sự hiện (đánh dấu đã xem), để bé rời trang trước khi thấy thì lần sau vẫn được báo. */
  function popGo() { if (window.POPQ && POPQ.add) POPQ.add(showPop, 'td-pop'); else showPop(); }
  function pop(big, title, lines, on, kid) { Q.push([big, title, lines, on, kid]); if (Q.length === 1) popGo(); }
  /* nhiều thành tích cùng lúc: một bảng tổng kết duy nhất */
  function popMany(items, on, kid) {
    if (!items.length) return; if (items.length === 1) { pop(items[0][0], items[0][1], items[0][2], on, kid); return; }
    pop('🎉', 'Con vừa đạt được ' + items.length + ' điều tuyệt vời!', items.map(function (x) { return '<span class="pm-row"><span class="pm-ic">' + x[0] + '</span><span><b>' + x[1] + '</b><br><small>' + x[2].join(' ') + '</small></span></span>'; }), on, kid);
  }
  function showPop() {
    while (Q.length && Q[0][4] && window.PORTAL && PORTAL.kid !== Q[0][4]) delete CEL_PEND[Q.shift()[4]];   // đã đổi sang bạn khác: bỏ lời chúc của bạn trước (lần sau vào lại vẫn được báo)
    if (!Q.length || document.querySelector('.td-pop')) return false; css(); var x = Q[0], el = document.createElement('div'); el.className = 'td-pop';
    if (x[3]) try { x[3](); } catch (e) { }
    el.innerHTML = '<div class="td-box"><div class="big">' + x[0] + '</div><b class="t">' + x[1] + '</b>' + x[2].map(function (l) { return '<p>' + l + '</p>'; }).join('') + '<button>Tuyệt vời! 🎉</button></div>';
    el.querySelector('button').onclick = function () { el.remove(); Q.shift(); if (Q.length) setTimeout(popGo, 250); };
    document.body.appendChild(el); confetti();
  }
  /* gọi khi bé vào trang của mình: báo linh vật lớn, cúp/khiên tuần trước */
  var CEL_PEND = {};
  function celebrate(kid) {
    if (!D) return;
    var seen = lsGet('td_seen_v1', {}), me = seen[kid] || (seen[kid] = {}), p = pet(kid), changed = false;
    var items = [];
    if (me.pet == null) { me.pet = p.i; changed = true; }
    else if (p.i !== me.pet) { me.pet = p.i; changed = true; }  // lễ lên cấp đã có trong 🐾 Nuôi thú, không báo lại ở đây
    var lw = addD(monday(today()), -7), L = D.lg[lw];
    if (L && me.wk !== lw && CEL_PEND[kid] !== lw) {
      var won = (L.win || []).indexOf(kid) >= 0, gd = (L.good || []).indexOf(kid) >= 0, sh = (L.sh || []).indexOf(kid) >= 0;
      if (won) items.push(['🏆', 'Con vô địch tuần!', ['Tuần ' + dm(lw) + '–' + dm(addD(lw, 6)) + ': <b>' + L.s[kid] + ' điểm</b>' + (cupSao(lw) ? ', thưởng <b>+' + CUP + ' sao</b>' : '') + '.']]);
      if (gd) items.push(['💪', 'Con làm tốt tuần qua!', ['Con đạt <b>' + L.s[kid] + ' điểm</b>' + (cupSao(lw) ? ', thưởng <b>+' + GOOD + ' sao</b>' : '') + '.']]);
      if (sh) items.push(['🛡️', 'Con nhận được 1 khiên!', ['Khiên tự giữ chuỗi ngày học nếu con lỡ nghỉ một ngày.']]);
      if (!items.length) { me.wk = lw; changed = true; }
      else {   /* có điều để báo: đánh dấu tuần đã xem lúc cửa sổ thật sự hiện (đang chờ trong hàng thì không thêm lần nữa) */
        CEL_PEND[kid] = lw;
        popMany(items, function () { var s2 = lsGet('td_seen_v1', {}); (s2[kid] || (s2[kid] = {})).wk = lw; lsSet('td_seen_v1', s2); }, kid);
      }
    }
    if (changed) { seen[kid] = me; lsSet('td_seen_v1', seen); }
  }

  /* ---------- chuỗi ngày học (tính cả ngày đã dùng khiên) ---------- */
  /* số khiên sắp dùng: sáng sau ngày lỡ nghỉ, khiên chỉ được ghi khi bé mở Từ vựng; trang chính tính trước để không hiện 🔥0 */
  function shieldGap(kid) {
    if (!D) return 0; var vd = D.vd[kid] || {}, u = (D.sh[kid] && D.sh[kid].used) || {};
    var ok = function (d) { return dayDone(vd[d]) || !!u[d]; }, t = today(), y = addD(t, -1);
    if (ok(y)) return 0;
    var gap = [y], d = addD(t, -2);
    while (!ok(d) && gap.length < SHIELD_MAX) { gap.push(d); d = addD(d, -1); }
    return ok(d) && shieldHave(kid) >= gap.length ? gap.length : 0;
  }
  function streak(kid) {
    if (!D) return 0; var vd = D.vd[kid] || {}, u = (D.sh[kid] && D.sh[kid].used) || {}, g = shieldGap(kid), t0 = today();
    var ok = function (d) { return dayDone(vd[d]) || !!u[d] || (g && d < t0 && d >= addD(t0, -g)); }, d = today(), n = 0;
    if (!ok(d)) d = addD(d, -1);
    while (ok(d) && n < 3650) { n++; d = addD(d, -1); }
    return n;
  }

  function leadTxt(kid) {
    if (!D) return ''; var wk = monday(today()), me = weekPts(kid, wk), o = KIDS.filter(function (k) { return k !== kid; })[0], ot = weekPts(o, wk);
    if (!me && !ot) return ''; if (me > ot) return '👑 đang dẫn'; if (me === ot) return 'đang ngang điểm'; return 'kém ' + (ot - me) + ' điểm';
  }

  /* ---------- Cách chơi ---------- */
  var HOW_CSS = '.hw{max-width:980px;margin:0 auto}.hw-h{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:4px 0 6px}.hw-h h1{margin:0;font-size:28px;flex:1}' +
    '.hw-lead{font-size:18px;color:#334155;margin:0 0 14px;line-height:1.5}' +
    '.hw-main{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.hw-c{background:#fff;border:2px solid #E2E8F0;border-radius:22px;padding:16px 18px;box-shadow:0 4px 0 #E2E8F0}' +
    '.hw-c .ic{font-size:48px;line-height:1}.hw-c h3{margin:8px 0 6px;font-size:21px}.hw-c p{margin:4px 0;font-size:16.5px;line-height:1.5;color:#1E293B}' +
    '.hw-c ul{margin:6px 0 0;padding-left:20px;font-size:16px;line-height:1.6;color:#1E293B}.hw-c li b{color:#B45309}' +
    '.hw-c.s1{background:#FFFBEB;border-color:#FCD34D;box-shadow:0 4px 0 #FCD34D}.hw-c.s2{background:#FFF1F2;border-color:#FDA4AF;box-shadow:0 4px 0 #FDA4AF}.hw-c.s3{background:#EFF6FF;border-color:#93C5FD;box-shadow:0 4px 0 #93C5FD}' +
    '.hw-sub{font-size:20px;margin:22px 2px 10px}.hw-ex{display:grid;grid-template-columns:1fr 1fr;gap:12px}.hw-x{display:flex;gap:12px;align-items:flex-start;background:#fff;border:2px solid #E2E8F0;border-radius:18px;padding:12px 14px}' +
    '.hw-x .ic{font-size:36px;line-height:1;flex:none}.hw-x b{display:block;font-size:17.5px;margin-bottom:2px}.hw-x span{font-size:15.5px;line-height:1.5;color:#334155}' +
    '.hw-day{margin-top:16px;background:#ECFDF5;border:2px solid #86EFAC;border-radius:18px;padding:12px 16px;font-size:17px;line-height:1.5;color:#14532D}' +
    '.hw details{margin-top:14px;background:#fff;border:2px solid #E2E8F0;border-radius:18px;padding:10px 16px;font-size:15.5px}.hw summary{cursor:pointer;font-weight:800;font-size:16.5px}' +
    '@media (max-width:860px){.hw-main{grid-template-columns:1fr}.hw-ex{grid-template-columns:1fr}}@media (max-width:480px){.hw-h h1{font-size:23px}.hw-lead{font-size:16.5px}.hw-c{padding:14px}.hw-c .ic{font-size:40px}}';
  function howHtml(kid) {
    css(); if (!document.getElementById('hwCss')) { var st = document.createElement('style'); st.id = 'hwCss'; st.textContent = HOW_CSS; document.head.appendChild(st); }
    var sub = subN(kid, 2), g = D ? D.goal[kid] : 20;
    var SP = SPECIES[spOf(kid)], mas = SP.e, mn = spOf(kid) === 'egg' ? 'Quả trứng' : SP.n;
    return '<div class="hw"><p class="hw-lead">Con chỉ cần nhớ <b>3 điều chính</b> dưới đây. Mỗi ngày làm hết <b>🎯 Nhiệm vụ hôm nay</b> là con có đủ cả ba!</p>' +
      '<div class="hw-main">' +
      '<div class="hw-c s1"><div class="ic">⭐</div><h3>1. Sao thưởng</h3><p>Sao dùng để <b>đổi quà</b> với bố mẹ. Con nhận sao khi:</p><ul>' +
        '<li>Học từ vựng tiếng Anh, làm đúng nhiều</li><li>Làm bài ' + sub + ' đúng từ 90%</li><li>Thuộc chắc thêm 50 từ tiếng Anh: <b>+150 sao</b></li>' +
        (cupSao(monday(today())) ? '<li>Thắng đấu trường tuần: <b>+' + CUP + ' sao</b></li>' : '') + '<li>Làm việc tốt ở nhà: bố mẹ thưởng</li></ul><p style="font-size:15px;color:#4F5D73">Chưa ngoan thì bố mẹ có thể trừ sao.</p></div>' +
      '<div class="hw-c s2"><div class="ic">🔥</div><h3>2. Chuỗi ngày học</h3><p>Mỗi ngày con học <b>đủ bài tiếng Anh</b> (' + newN(kid) + ' từ mới và ôn tập), chuỗi tăng thêm 1 ngày.</p>' +
        '<p>Nghỉ một ngày thì chuỗi về 0, <b>trừ khi con có khiên 🛡️</b>.</p><p>Chuỗi càng dài, con càng giỏi!</p></div>' +
      '<div class="hw-c s3"><div class="ic">🏆</div><h3>3. Đấu trường tuần</h3><p>Mỗi ngày con được tối đa <b>15 điểm</b>:</p><ul>' +
        (cup3(kid) ? '<li>📘 Học từ mới + ôn tập: <b>4</b></li><li>🎯 Mỗi bài Luyện thêm: <b>1</b> (2 bài)</li><li>🎧 Luyện nghe: Dễ <b>1</b>, Khó <b>2</b></li><li>✨ Mỗi bài Luyện thêm đúng từ 90% (45/50 câu): <b>1</b> (tối đa <b>2</b>)</li><li>💪 Thêm bài Luyện thêm thứ 3: <b>1</b></li><li>' + subIc(kid) + ' Học ' + subPair(kid) + ': <b>4</b></li></ul>' :
        '<li>📘 Học đủ bài tiếng Anh: <b>5</b></li><li>' + subIc(kid) + ' Làm ' + g + ' câu ' + subN(kid, 0) + ': <b>4</b> (gấp đôi: thêm <b>2</b>)</li>' +
        '<li>🎯 Mỗi bài Luyện thêm đúng từ 90%: <b>1</b> (tối đa <b>2</b>)</li><li>🎁 Đủ việc mở rương: <b>2</b></li></ul>') +
        (cupSao(monday(today())) ? '<p>Hết Chủ nhật, ai nhiều điểm hơn (từ ' + WIN_MIN + ' điểm) được <b>cúp +' + CUP + ' sao</b>. Không thắng nhưng đạt từ ' + GOOD_MIN + ' điểm vẫn được <b>+' + GOOD + ' sao</b>.</p></div>' : '<p>Hết Chủ nhật, mỗi bạn được thưởng <b>xu 🪙</b> theo hạng tuần và điểm của mình.</p></div>') +
      '</div>' +
      '<h2 class="hw-sub">🎈 Quà thêm cho con chăm chỉ</h2><div class="hw-ex">' +
      '<div class="hw-x"><span class="ic">🎁</span><div><b>Rương báu mỗi ngày</b><span>Làm xong 4 việc tiếng Anh (' + newN(kid) + ' từ mới, ôn tập, 2 bài luyện thêm, 1 bài luyện nghe) thì mở được rương, nhận ngẫu nhiên 5 đến 10 xu 🪙.</span></div></div>' +
      '<div class="hw-x"><span class="ic">🛡️</span><div><b>Khiên giữ chuỗi</b><span>Tuần nào đạt từ ' + SHIELD_MIN + ' điểm, con được 1 khiên (giữ tối đa ' + SHIELD_MAX + '). Lỡ nghỉ một ngày, khiên tự giữ chuỗi ngày học cho con.</span></div></div>' +
      '<div class="hw-x"><span class="ic">' + mas + '</span><div><b>Nuôi thú</b><span>Học được xu 🪙: học đủ tiếng Anh +15, đạt mục tiêu ' + subN(kid, 0) + ' +10, mở rương +5…+10, mỗi bài làm tốt +2, lần đầu làm tốt một bài +2, học liền 7 ngày +20, ' + rkLine(kid) + ', thắng thú của bạn +2, thắng quái +2. Vào 🐾 Nuôi thú dùng xu mua thức ăn, cho ăn thì ' + mn + ' lớn lên (9 cấp). Xong 4 việc tiếng Anh hôm nay là mở trò chơi cùng thú (3 lượt mỗi ngày), đấu thú, Thủ thành, Phi đội.</span></div></div>' +
      '<div class="hw-x"><span class="ic">🏅</span><div><b>Huy hiệu và danh hiệu</b><span>Học chăm tiếng Anh, Toán, Tiếng Việt và Lịch sử sẽ mở khóa huy hiệu, huy chương. Đủ điểm thì con lên cấp danh hiệu (12 cấp) và được trang trí khung tên.</span></div></div>' +
      '</div>' +
      '<div class="hw-day">💡 <b>Mẹo:</b> mỗi ngày mở trang của con, xem <b>🎯 Nhiệm vụ hôm nay</b> và bấm vào từng việc để làm. Xong hết là con có sao, chuỗi ngày và điểm thi đua!</div>' +
      (window.BANK && BANK.rulesHtml ? '<details><summary>⭐ Bảng sao chi tiết của môn ' + sub + '</summary><div style="margin-top:8px">' + BANK.rulesHtml(kid) + '</div></details>' : '') +
      '</div>';
  }
  function howSpeech(kid) {
    return 'Cách chơi. Con chỉ cần nhớ 3 điều. Một: sao thưởng, dùng để đổi quà với bố mẹ. Con nhận sao khi học bài, làm đúng, thuộc chắc từ mới và thắng đấu trường. ' +
      'Hai: chuỗi ngày học. Mỗi ngày học đủ bài tiếng Anh thì chuỗi tăng thêm một ngày. ' +
      'Ba: đấu trường tuần. Mỗi ngày được tối đa 15 điểm. ' + (cupSao(monday(today())) ? 'Hết Chủ nhật, ai nhiều điểm hơn được cúp và 30 sao. ' : 'Hết Chủ nhật, mỗi bạn được thưởng xu theo hạng tuần và điểm của mình. ') +
      'Mỗi ngày con chỉ cần làm hết nhiệm vụ hôm nay là có đủ cả ba.';
  }

  /* ---------- Báo cáo tuần cho bố mẹ ---------- */
  function weekRange(wk) { var t = today(), out = []; for (var i = 0; i < 7; i++) { var k = addD(wk, i); if (k > t) break; out.push(k); } return out; }
  function kidWeek(kid, wk) {
    var days = weekRange(wk), vd = D.vd[kid], sj = D.sj[kid], g = D.goal[kid], inW = function (t) { return t && days.indexOf(dayOf(t)) >= 0; };
    var o = { days: days.length, act: 0, en: 0, newW: [], vq: 0, vc: 0, sec: 0, pr: 0, ls: 0, part: 0, sq: 0, sc: 0, goalDays: 0, wrong: {}, lessons: {}, tests: [], pts: weekPts(kid, wk) };
    var pl = (D.pl[kid] || []).filter(function (e) { return e && inW(e.t); });
    days.forEach(function (k) {
      var r = vd[k], s = sj[k], any = false;
      if (r) { if (dayDone(r)) o.en++; (r.new || []).forEach(function (n) { if (o.newW.indexOf(n) < 0) o.newW.push(n); }); o.vq += +r.q || 0; o.vc += +r.ok || 0; o.sec += +r.sec || 0; if ((r.new || []).length || r.q || r.reviewDone) any = true; }
      if (s && s.q) { o.sq += s.q; o.sc += s.c; any = true; if (cup3(kid, k) ? subOk(kid, k) : s.q >= g) o.goalDays++; }   /* từ 15/12: mục tiêu = 1 bài chưa đạt 3 sao */
      if (pl.some(function (e) { return dayOf(e.t) === k; })) any = true;
      if (any) o.act++;
    });
    pl.forEach(function (e) {
      var full = e.total > 0 && e.done >= e.total;
      if (prLow(e)) o.low = (o.low || 0) + 1; else if (!full && e.total > 0) o.part++; else if (e.type === 'ls') o.ls++; else o.pr++;
      if (e.wrong) Object.keys(e.wrong).forEach(function (n) { o.wrong[n] = (o.wrong[n] || 0) + e.wrong[n]; });
    });
    var vv = vvDoc(kid);
    if (vv) {
      (vv.rounds || []).forEach(function (r) { if (!Array.isArray(r) || !inW(r[0])) return; var x = o.lessons[r[2]] || (o.lessons[r[2]] = { c: 0, n: 0, x: 0 }); x.c += +r[3] || 0; x.n += +r[4] || 0; x.x++; });
      (vv.tests || []).forEach(function (r) { if (Array.isArray(r) && inW(r[0])) o.tests.push({ s: r[2] === 'toan' ? 'Toán' : 'Tiếng Việt', c: +r[4] || 0, n: +r[3] || 0, d: dayOf(r[0]) }); });
    }
    var L6D = appOf(kid) === 'lop6' ? l6Of(kid) : null;
    if (L6D) {
      Object.keys(L6D.items || {}).forEach(function (sid) { var it = L6D.items[sid]; if (!it || !inW(it.u)) return; var lid = sid.split(':')[0], x = o.lessons[lid] || (o.lessons[lid] = { c: 0, n: 0, x: 0 }); x.n++; });
      (L6D.tests || []).forEach(function (t) { if (t && inW(t.at)) o.tests.push({ s: t.subj === 'toan' ? 'Toán' : 'Ngữ văn', c: +t.c || 0, n: +t.n || 0, d: dayOf(t.at) }); });
    }
    // sao trong tuần
    var a = parse(wk).getTime(), b = parse(addD(wk, 7)).getTime(), plus = 0, minus = 0;
    function addS(e) { if (!e || !(e.t >= a && e.t < b) || /^📌/.test(String(e.r))) return; if (e.v > 0) plus += e.v; else if (e.v < 0) minus += e.v; }
    try { BANK.vocabLed(kid).forEach(addS); BANK.extList(kid).forEach(addS); } catch (e) { }
    o.plus = plus; o.minus = minus;
    return o;
  }
  function pctTxt(c, n) { return n ? Math.round(c / n * 100) + '%' : '–'; }
  /* 📈 28/12/2026: bốn tuần gần nhất của một bạn: ngày học, số câu, tỉ lệ đúng, từ mới; câu nhận xét so tuần này với ba tuần trước (chỉ khi đủ 50 câu mỗi bên) */
  var OPENK = {};
  document.addEventListener('toggle', function (e) { var t = e.target; if (t && t.dataset && t.dataset.wrk) OPENK[t.dataset.wrk] = t.open; }, true);
  function weekNum(k, wk) { var o = kidWeek(k, wk); return { wk: wk, act: o.act, days: o.days, q: o.vq + o.sq, c: o.vc + o.sc, nw: o.newW.length }; }
  function tuan4(k, wk, ten) {
    var W = [0, 1, 2, 3].map(function (i) { return weekNum(k, addD(wk, -7 * i)); }), a = W[0], b = { q: 0, c: 0, act: 0, n: 0 };
    W.slice(1).forEach(function (w) { b.q += w.q; b.c += w.c; if (w.q) { b.act += w.act; b.n++; } });
    var tx = 'Chưa đủ số câu để so với các tuần trước.', cl = '';
    if (a.q >= 50 && b.q >= 50) { var x = Math.round(a.c / a.q * 100), y = Math.round(b.c / b.q * 100), d = x - y; cl = d >= 2 ? 'up' : d <= -2 ? 'dn' : ''; tx = cl ? 'Tỉ lệ đúng ' + (d > 0 ? '▲ tăng từ ' + y + '% lên ' : '▼ giảm từ ' + y + '% còn ') + x + '% so với ba tuần trước.' : 'Tỉ lệ đúng giữ vững ở mức ' + x + '%.'; }
    if (a.days >= 7 && b.n && a.act <= b.act / b.n - 2) tx += ' Số ngày học ít hơn các tuần trước.';
    return '<div class="wr-t4">' + (ten ? '<h4>' + esc(nameOf(k)) + ' · 4 tuần</h4>' : '<h4>4 tuần gần đây</h4>') + '<p class="' + cl + '">' + tx + '</p><table><tr><th>Tuần</th><th>Ngày học</th><th>Số câu</th><th>Đúng</th><th>Từ mới</th></tr>' +
      W.map(function (w, i) { return '<tr' + (i ? '' : ' class="now"') + '><td>' + dm(w.wk) + '</td><td>' + w.act + '/' + w.days + '</td><td>' + w.q + '</td><td>' + (w.q ? pctTxt(w.c, w.q) : '–') + '</td><td>' + w.nw + '</td></tr>'; }).join('') + '</table></div>';
  }
  function weekReportHtml(wk, nameFns) {
    if (!D) return ''; css(); nameFns = nameFns || {};
    var cur = monday(today()); wk = wk || cur;
    var isCur = wk === cur, L = D.lg[wk];
    var cards = activeIds().map(function (k) {   // 😴 bạn đang nghỉ ngơi không có thẻ báo cáo
      var o = kidWeek(k, wk), wl = WORDS && (WORDS.filter(function (x) { return x.id === k; })[0] || {}).words, sub = subN(k, 1);
      var words = o.newW.slice().sort(function (x, y) { return x - y; }).map(function (n) { var w = wl && wl[n - 1]; return w ? esc(w[0]) : '#' + n; });
      var wr = Object.keys(o.wrong).sort(function (x, y) { return o.wrong[y] - o.wrong[x]; }).slice(0, 6).map(function (n) { var w = wl && wl[n - 1]; return w ? '<b>' + esc(w[0]) + '</b> (' + esc(w[1]) + ') ×' + o.wrong[n] : ''; }).filter(Boolean);
      var ap = appOf(k), nm = ap === 'lop2' ? nameFns.l2 : ap === 'lop6' ? nameFns.l6 : ap === 'lop3' ? nameFns.l3 : null;
      var les = Object.keys(o.lessons).map(function (id) { var x = o.lessons[id]; return '<li>' + (nm ? nm(id) : esc(id)) + ' <span class="wr-mu">(' + (L2F[ap] ? (x.x > 1 ? x.x + ' lượt, ' : '') + x.c + '/' + x.n : x.n + ' câu') + ')</span></li>'; });
      var res = L ? ((L.win || []).indexOf(k) >= 0 ? '🏆 Vô địch' + (cupSao(L.wk) ? ' (+' + CUP + ' ⭐)' : '') : (L.good || []).indexOf(k) >= 0 ? '💪 Làm tốt' + (cupSao(L.wk) ? ' (+' + GOOD + ' ⭐)' : '') : '') + ((L.sh || []).indexOf(k) >= 0 ? ' · 🛡️ +1 khiên' : '') : '';
      // nhận xét tự động
      var vp = o.vq ? o.vc / o.vq : null, spp = o.sq ? o.sc / o.sq : null, good = [], need = [];
      if (o.en >= Math.max(1, o.days - 1)) good.push('học tiếng Anh đều (' + o.en + '/' + o.days + ' ngày)'); else if (o.days >= 3 && o.en <= o.days / 2) need.push('học tiếng Anh chưa đều (' + o.en + '/' + o.days + ' ngày đủ bài)');
      if (o.goalDays >= Math.max(1, o.days - 1)) good.push('đạt mục tiêu ' + sub + ' ' + o.goalDays + ' ngày'); else if (o.days >= 3 && o.goalDays <= o.days / 2) need.push('làm ' + sub + ' còn ít (' + o.goalDays + '/' + o.days + ' ngày đạt mục tiêu)');
      if (vp != null && o.vq >= 20) { if (vp >= 0.9) good.push('tiếng Anh đúng ' + pctTxt(o.vc, o.vq)); else if (vp < 0.8) need.push('tiếng Anh mới đúng ' + pctTxt(o.vc, o.vq) + ', nên ôn lại các từ hay sai'); }
      if (spp != null && o.sq >= 20) { if (spp >= 0.9) good.push(sub + ' đúng ' + pctTxt(o.sc, o.sq)); else if (spp < 0.8) need.push(sub + ' mới đúng ' + pctTxt(o.sc, o.sq) + ', nên cùng con xem lại câu sai'); }
      if (o.part >= 2) need.push('bỏ dở ' + o.part + ' bài luyện');
      var q = o.vq + o.sq, c = o.vc + o.sc;   /* 28/12/2026: mỗi bạn một dòng, bấm mới mở báo cáo đủ */
      return '<details class="wr-k ' + k + '" data-wrk="' + k + '"' + (OPENK[k] ? ' open' : '') + '><summary><b>' + esc(nameOf(k)) + '</b><span class="wr-pt">' + o.pts + '<small> điểm</small></span><small class="wr-g">' + (o.act ? 'học ' + o.act + '/' + o.days + ' ngày · ' + q + ' câu' + (q ? ', đúng ' + pctTxt(c, q) : '') + (o.newW.length ? ' · ' + o.newW.length + ' từ mới' : '') : 'chưa học ngày nào') + (need.length ? '<br><span class="wr-warn">Cần cố gắng: ' + need[0] + '</span>' : '') + '</small></summary>' + (famOf(k) ? '' : tuan4(k, wk)) +
        (res ? '<div class="wr-res">' + res + '</div>' : '') +
        '<div class="wr-stats"><div><b>' + o.act + '/' + o.days + '</b><small>ngày có học</small></div><div><b>' + o.en + '</b><small>ngày đủ tiếng Anh</small></div><div><b>' + o.newW.length + '</b><small>từ mới</small></div>' +
        '<div><b>' + (o.plus ? '+' + o.plus : 0) + (o.minus ? ' / ' + o.minus : '') + '</b><small>sao trong tuần</small></div></div>' +
        '<h4>📘 Tiếng Anh</h4><ul><li>' + (o.vq ? o.vq + ' câu, đúng <b>' + pctTxt(o.vc, o.vq) + '</b>' + (o.sec ? ', khoảng ' + Math.round(o.sec / 60) + ' phút' : '') : 'Chưa làm câu nào') + '</li>' +
        '<li>Luyện thêm <b>' + o.pr + '</b> bài · Luyện nghe <b>' + o.ls + '</b> bài' + (o.part ? ' · <span class="wr-warn">làm dở ' + o.part + ' bài</span>' : '') + (o.low ? ' · <span class="wr-warn">' + o.low + ' bài đúng dưới 50% không tính</span>' : '') + '</li>' +
        (words.length ? '<li>Từ mới: ' + words.join(', ') + '</li>' : '') + (wr.length ? '<li>Hay sai: ' + wr.join(', ') + '</li>' : '') + '</ul>' +
        '<h4>' + subIc(k) + ' ' + sub + '</h4><ul><li>' + (o.sq ? o.sq + ' câu, đúng <b>' + pctTxt(o.sc, o.sq) + '</b> · đạt mục tiêu ' + (cup3(k) ? '(1 bài Toán + 1 bài ' + (appOf(k) === 'lop6' || appOf(k) === 'lop7' ? 'Văn' : 'TV') + ')' : D.goal[k] + ' câu') + ': <b>' + o.goalDays + '/' + o.days + '</b> ngày' : 'Chưa làm bài') + '</li>' +
        (o.tests.length ? '<li>Kiểm tra: ' + o.tests.map(function (t) { return t.s + ' ' + t.c + '/' + t.n + ' (' + dm(t.d) + ')'; }).join(' · ') + '</li>' : '') + '</ul>' +
        (les.length ? '<details><summary>Các bài đã học (' + les.length + ')</summary><ul>' + les.join('') + '</ul></details>' : '') +
        '<div class="wr-nx">' + (good.length ? '<div class="g">👍 ' + good.join('; ') + '.</div>' : '') + (need.length ? '<div class="n">👉 Cần cố gắng: ' + need.join('; ') + '.</div>' : '') + (!good.length && !need.length ? '<div class="mu">Chưa đủ dữ liệu để nhận xét.</div>' : '') + '</div></details>';
    }).join('');
    var canPrev = addD(wk, -7) >= addD(cur, -56), canNext = !isCur;
    var sm = activeIds().map(function (k) { return '<span class="pc-k">' + esc(nameOf(k)) + ' <b>' + weekPts(k, wk) + '</b> điểm</span>'; }).join('');
    return '<details class="td-card wr pcol" data-k="wr"' + (OPEN.wr ? ' open' : '') + '><summary><h3>📅 Báo cáo tuần <small>' + dm(wk) + ' – ' + dm(addD(wk, 6)) + (isCur ? ' · tuần này, tính đến hôm nay' : '') + '</small></h3><span class="pc-s">' + sm + '<span class="pc-m"></span></span></summary><div class="wr-top">' +
      '<span class="wr-nav"><button type="button" data-wk="' + addD(wk, -7) + '"' + (canPrev ? '' : ' disabled') + '>◀ Tuần trước</button><button type="button" data-wk="' + addD(wk, 7) + '"' + (canNext ? '' : ' disabled') + '>Tuần sau ▶</button></span></div>' +
      '<div class="wr-t4s">' + activeIds().filter(famOf).map(function (k) { return tuan4(k, wk, 1); }).join('') + '</div><h3 class="wr-h">Từng bạn trong tuần</h3><div class="wr-grid">' + cards + '</div></details>';
  }
  /* Góc bố mẹ: các thẻ rút gọn, bấm vào mới mở; nhớ thẻ đang mở khi vẽ lại */
  var OPEN = { al: false, wr: false };
  document.addEventListener('toggle', function (e) { var t = e.target; if (t && t.classList && t.classList.contains('pcol')) OPEN[t.dataset.k] = t.open; }, true);
  CSS += '.pcol>summary{list-style:none;cursor:pointer;display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;min-height:44px;touch-action:manipulation}.pcol>summary::-webkit-details-marker{display:none}' +
    '.pcol>summary h3{margin:0;flex:1 1 220px}.pc-s{display:flex;align-items:center;flex-wrap:wrap;gap:4px 14px;font-size:15px;color:#334155}.pc-k{white-space:nowrap}.pc-m,.pc-w{white-space:nowrap}.pc-w{color:#B45309}' +
    '.pc-m::after{content:"Xem chi tiết ▾";font-weight:700;color:#2563EB;font-size:14px;white-space:nowrap}.pcol[open] .pc-m::after{content:"Thu gọn ▴"}.pcol[open]>summary{margin-bottom:8px}.wr .wr-top{justify-content:flex-end}';
  CSS += '.wr-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.wr-top h3{flex:1 1 240px;margin:0}.wr-nav{display:flex;gap:8px}.wr-nav button{min-height:44px;padding:0 14px;border-radius:12px;border:2px solid #E2E8F0;background:#fff;font-weight:700;font-size:15px;font-family:inherit;color:#1E293B;touch-action:manipulation}.wr-nav button:disabled{opacity:.4}' +
    '.wr-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}.wr-k{border:2px solid #E2E8F0;border-radius:18px;padding:12px 14px;font-size:15px;line-height:1.5}.wr-k.anhphong{border-color:#FDBA74}.wr-k.thanhnghi{border-color:#86EFAC}' +
    '.wr-hd{display:flex;align-items:center;justify-content:space-between;gap:8px}.wr-pt{font-weight:800;font-size:18px;white-space:nowrap}.wr-pt small{font-size:12px;color:#4F5D73;font-weight:600}.wr-res{margin-top:6px;font-weight:700;color:#B45309}' +
    '.wr-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0 4px}.wr-stats div{background:#F8FAFC;border-radius:12px;padding:6px;text-align:center}.wr-stats b{display:block;font-size:19px}.wr-stats small{display:block;font-size:12px;color:#4F5D73;line-height:1.25}' +
    '.wr-k h4{margin:10px 0 2px;font-size:16px}.wr-k ul{margin:2px 0;padding-left:20px}.wr-mu{color:#4F5D73}.wr-warn{color:#B45309;font-weight:700}.wr-k details{margin-top:6px}' +
    '.wr-k>summary{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;min-height:52px;cursor:pointer;list-style:none;touch-action:manipulation}.wr-k>summary::-webkit-details-marker{display:none}.wr-k>summary b{font-size:18px}.wr-k>summary .wr-g{grid-column:1/-1;font-size:15px;color:#475569}.wr-k{align-self:start}.wr-h{margin:18px 0 0;font-size:18px}' +
    '.wr-t4s{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:12px}.wr-t4 h4{margin:4px 0 2px;font-size:17px}.wr-t4 p{margin:0 0 6px;font-size:15px}.wr-t4 p.up{color:#15803D;font-weight:700}.wr-t4 p.dn{color:#B45309;font-weight:700}.wr-t4 table{width:100%;border-collapse:collapse;font-size:15px}.wr-t4 th{font-size:14px;color:#475569;font-weight:700}.wr-t4 th,.wr-t4 td{padding:7px 4px;text-align:right;border-top:1px solid #E2E8F0}.wr-t4 th:first-child,.wr-t4 td:first-child{text-align:left}.wr-t4 tr.now{font-weight:800;background:#F8FAFC}@media (max-width:760px){.wr-t4s{grid-template-columns:1fr}}' +
    '.wr-nx{margin-top:10px}.wr-nx div{border-radius:12px;padding:6px 10px;margin-top:6px}.wr-nx .g{background:#ECFDF5;color:#14532D}.wr-nx .n{background:#FFF7ED;color:#7C2D12}.wr-nx .mu{color:#4F5D73}' +
    '@media (max-width:760px){.wr-grid{grid-template-columns:1fr}}@media (max-width:480px){.wr-nav{width:100%}.wr-nav button{flex:1}.wr-stats b{font-size:17px}.wr-k{padding:10px 12px}}';

  window.THIDUA = { vaLt: vaLt, chest5Ready: function (k) { var t = today(); return D && (cup5(k, t) && appOf(k) || cupN5(k, t)) && dayPts(k, t).t >= CHEST_MIN ? { d: t, xu: chestXu(k, t) } : null; }, learnOn: learnOn, l6Of: l6Of, cupTip: cupTip, cupLeft: cupLeft, dayPts: function (k, d) { return D ? dayPts(k, d || today()) : null; }, cupLbl: function (k, d) { return lblOf(k, d || today()); },
    gop: gop, load: load, onUpdate: function (f) { subs.push(f); }, data: function () { return D; },
    nlRead: nlRead, chestXu: chestXu, rankChests: rankChests, vtXu: vtXu, pet: pet, xu: function (k) { return D ? xpParts(k).xp : 0; }, subRule: subRule,
    /* null = chưa đủ dữ liệu (chưa tải thi đua hoặc chưa có dòng sao/xu của bạn này) → màn hình hiện "…" */
    xuBal: function (k, rec) { if (!D || (window.BANK && BANK.extHas && !BANK.extHas(k))) return null; return balXu(k, rec); }, xuToday: function (k) { return D ? xpToday(k) : null; }, picOf: picOf, SPECIES: SPECIES, spOf: spOf, petsL: petsL, pic9: pic9, girl: isGirl, tcOf: tcOf, awake: awake, awOf: awOf, lvOf: lvOf, tasks: function (k) { return D ? tasks(k) : []; }, petHtml: petHtml, petScene: petScene, petLine: petLine, missionHtml: missionHtml, missionSpeech: missionSpeech, gifts: function (k) { return D ? gifts(k) : null; }, xuGuide: function (k) { return D ? xuGuide(k) : ''; }, giftsHtml: function (k) { return D ? giftsHtml(k) : null; }, petNudge: function (k) { return D ? petNudge(k) : null; }, say: say, alerts: alerts, hocGan: hocGan, leagueHtml: leagueHtml, celebrate: celebrate, shieldHave: function (k) { return D ? shieldHave(k) : 0; },
    weekPts: function (k) { return D ? weekPts(k, monday(today())) : 0; }, chestCheck: chestCheck,
    restCalc: restCalc, restSet: restSet, giaoKq: giaoKq, weekNum: weekNum, giaoOf: giaoOf, giaoSet: giaoSet, lastStudy: function (k) { return lastStudy(k); },
    streak: streak, shieldGap: shieldGap, leadTxt: leadTxt, viecMo: viecMo, howHtml: howHtml, howSpeech: howSpeech, weekReportHtml: weekReportHtml, wordsOf: function (k) { return WORDS ? (WORDS.filter(function (x) { return x.id === k; })[0] || {}).words || null : null; }, monday: function () { return monday(today()); },
    RULE: { RK_FROM: RK_FROM, RK_NEW: RK_NEW, RKA_FROM: RKA_FROM, START: START, CUP: CUP, WIN_MIN: WIN_MIN, SHIELD_MIN: SHIELD_MIN, SHIELD_MAX: SHIELD_MAX, NEWW: NEWW }
  };
})();
/* ✨ Thức tỉnh trên ảnh đại diện thú (trang của bé): viền sáng theo sao (02/12/2026) */
(function () { try { var st = document.createElement('style'); st.textContent =
  '.pet-scene.paw{position:relative;overflow:visible}.pet-scene .pet-aw{position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);font-size:12px;font-weight:900;letter-spacing:1px;white-space:nowrap;padding:0 7px;border-radius:99px;background:#1E1B4B;color:#FDE68A;line-height:1.3}' +
  '.pet-scene.paw1{box-shadow:0 0 0 4px #E2E8F0,0 0 18px 4px #fff!important}.pet-scene.paw2{box-shadow:0 0 0 4px #7DD3FC,0 0 18px 4px #38BDF8!important}.pet-scene.paw3{box-shadow:0 0 0 4px #C084FC,0 0 20px 5px #A855F7!important}' +
  '.pet-scene.paw4{box-shadow:0 0 0 4px #FDE047,0 0 22px 6px #F59E0B!important}.pet-scene.paw5{box-shadow:0 0 0 4px #fff,0 0 0 7px #F0ABFC,0 0 26px 8px #818CF8!important;animation:pawHue 4s linear infinite}' +
  '@keyframes pawHue{50%{box-shadow:0 0 0 4px #fff,0 0 0 7px #67E8F9,0 0 26px 8px #F472B6}}@media (prefers-reduced-motion:reduce){.pet-scene.paw5{animation:none}}';
  (document.head || document.documentElement).appendChild(st); } catch (e) { } })();
