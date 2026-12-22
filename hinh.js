/* 📐 hinh.js – hình vẽ trong câu hỏi, dùng chung mọi lớp (22/12/2026, anh duyệt theo báo cáo đánh giá chương trình).
   Câu hỏi chỉ mang mã ngắn: HV.m('g','cn','ABCD','c','AB=12 cm') → <i class="hv" data-f="g|cn|ABCD|c|AB=12 cm"></i>.
   Màn hiện xong gọi HV.ve() để vẽ các mã đó ra hình, nhờ vậy Sổ lỗi sai chỉ lưu mã ngắn, không lưu cả hình.
   Thêm loại hình mới: thêm một hàm vào F, trả về {w,h,s,a}: rộng, cao, nét vẽ SVG, lời tả cho máy đọc (hoặc {t,a}: thẻ HTML). */
(function () {
"use strict";
if (window.HV) return;
var INK = '#1c2147', FILL = '#e7f0ff', LINE = '#2f6fe4', RED = '#e03131', OR = '#c2410c', MU = '#5d6390';
var CSS = '.hv{display:block;margin:10px auto 4px;text-align:center;font-style:normal}.hv svg{display:inline-block;max-width:100%;height:auto;vertical-align:middle;overflow:visible}' +
  '.hv svg text{font-family:Nunito,"Be Vietnam Pro",system-ui,sans-serif;font-weight:800}' +
  '.hvds{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.hvds>span{flex:0 0 auto;width:118px;border:2px solid #d5def2;border-radius:14px;background:#fff;padding:6px 4px 4px}.hvds b{display:block;font:800 15px Nunito,"Be Vietnam Pro",system-ui,sans-serif;color:' + MU + '}' +
  '@media(min-width:700px){.hvds>span{width:136px}}';
function r1(x) { return Math.round(x * 10) / 10; }
function pts(P) { return P.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' '); }
function poly(P, o) { o = o || {}; return '<polygon points="' + pts(P) + '" fill="' + (o.f || FILL) + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w == null ? 3 : o.w) + '" stroke-linejoin="round"/>'; }
function ln(a, b, o) { o = o || {}; return '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '" stroke="' + (o.c || INK) + '" stroke-width="' + (o.w || 2.5) + '" stroke-linecap="' + (o.cap || 'round') + '"' + (o.d ? ' stroke-dasharray="' + (o.d === 1 ? '7 6' : o.d) + '"' : '') + '/>'; }
function tx(x, y, s, o) { o = o || {}; return '<text x="' + r1(x) + '" y="' + r1(y) + '" dy=".35em" text-anchor="' + (o.a || 'middle') + '" font-size="' + (o.s || 17) + '" fill="' + (o.c || INK) + '" stroke="#fff" stroke-width="' + (o.h == null ? 5 : o.h) + '" stroke-linejoin="round" paint-order="stroke">' + s + '</text>'; }
function dot(p, c, r) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="' + (r || 4.5) + '" fill="' + (c || INK) + '"/>'; }
function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
function sub(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function add(a, b, k) { k = k == null ? 1 : k; return [a[0] + b[0] * k, a[1] + b[1] * k]; }
function len(a) { return Math.sqrt(a[0] * a[0] + a[1] * a[1]) || 1; }
function uni(a) { var l = len(a); return [a[0] / l, a[1] / l]; }
function ng(n, R, a0) { var P = [], i, t; for (i = 0; i < n; i++) { t = (a0 + i * 360 / n) * Math.PI / 180; P.push([R * Math.cos(t), R * Math.sin(t)]); } return P; }
function sao(n, R, r, a0) { var P = [], i, t; for (i = 0; i < 2 * n; i++) { t = (a0 + i * 180 / n) * Math.PI / 180; P.push([(i % 2 ? r : R) * Math.cos(t), (i % 2 ? r : R) * Math.sin(t)]); } return P; }
function rot(P, g) { var t = g * Math.PI / 180, c = Math.cos(t), s = Math.sin(t); return P.map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }); }
/* dấu góc vuông tại B, hai cạnh BA và BC */
function vg(A, B, C, k, c) { k = k || 13; var u = uni(sub(A, B)), v = uni(sub(C, B)), p = add(B, u, k), q = add(p, v, k), r = add(B, v, k); return '<polyline points="' + pts([p, q, r]) + '" fill="none" stroke="' + (c || INK) + '" stroke-width="2"/>'; }
/* vạch nhỏ trên cạnh: các cạnh cùng số vạch thì bằng nhau */
function vach(a, b, n) { var m = mid(a, b), u = uni(sub(b, a)), v = [-u[1], u[0]], s = '', i; n = n || 1; for (i = 0; i < n; i++) { var c = add(m, u, (i - (n - 1) / 2) * 6); s += ln(add(c, v, 6), add(c, v, -6), { w: 2.5 }); } return s; }

/* ---------- các hình quen thuộc, tâm (0;0), cỡ khoảng 100 ----------
   P: đỉnh (tứ giác, lục giác: từ góc trên bên trái theo chiều kim đồng hồ; tam giác: A trên, B trái, C phải; hình thoi: từ đỉnh bên trái) · d: nét vẽ · ax: góc của các trục đối xứng qua tâm (-1: vô số) · t: 1 nếu có tâm đối xứng · n: tên */
var bh = [[-23, -23], [47, -23], [23, 23], [-47, 23]], nguT = [90, 162, 54, 126, 18], tam30 = [0, 30, 60, 90, 120, 150], bon = [0, 45, 90, 135];
var thx = (function () { var u = [52, 0], v = [17.8, -48.9], c = [34.9, -24.45]; return [sub(v, c), sub(add(u, v), c), sub(u, c), sub([0, 0], c)]; })();
function canh(n, P) { var s = '', i; for (i = 0; i < n; i++) s += poly(rot(P, i * 360 / n), { f: i % 2 ? '#ffd8a8' : '#d0ebff', w: 2.5 }); return s; }
function hoa(n, f) { var s = '', i; for (i = 0; i < n; i++) s += '<ellipse cx="0" cy="-27" rx="' + (n > 4 ? 10 : 15) + '" ry="22" fill="' + f + '" stroke="' + INK + '" stroke-width="2.5" transform="rotate(' + (i * 360 / n) + ')"/>'; return s + '<circle r="8" fill="#ffe066" stroke="' + INK + '" stroke-width="2.5"/>'; }
function chu(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="13" stroke-linejoin="round" stroke-linecap="butt"/>'; }
function kin(d, f) { return '<path d="' + d + '" fill="' + (f || FILL) + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>'; }
var SH = {
  tg: { n: 'tam giác đều', P: [[0, -42], [-41.6, 30], [41.6, 30]], ax: [90, 30, 150], y: 6 },
  tc: { n: 'tam giác cân', P: [[0, -46], [-30, 38], [30, 38]], ax: [90] },
  tvc: { n: 'tam giác vuông cân', P: [[-38, -38], [-38, 38], [38, 38]], ax: [135] },
  tv: { n: 'tam giác vuông', P: [[-42, -34], [-42, 36], [46, 36]], ax: [] },
  tb: { n: 'tam giác thường', P: [[-16, -38], [-46, 34], [46, 34]], ax: [] },
  vu: { n: 'hình vuông', P: [[-38, -38], [38, -38], [38, 38], [-38, 38]], ax: bon, t: 1 },
  vx: { n: 'hình vuông', P: [[-48, 0], [0, -48], [48, 0], [0, 48]], ax: bon, t: 1 },
  cn: { n: 'hình chữ nhật', P: [[-48, -28], [48, -28], [48, 28], [-48, 28]], ax: [0, 90], t: 1 },
  cnx: { n: 'hình chữ nhật', P: rot([[-46, -22], [46, -22], [46, 22], [-46, 22]], -28), ax: [-28, 62], t: 1 },
  th: { n: 'hình thoi', P: [[-50, 0], [0, -30], [50, 0], [0, 30]], ax: [0, 90], t: 1 },
  thx: { n: 'hình thoi', P: thx, ax: [-35, 55], t: 1 },
  bh: { n: 'hình bình hành', P: bh, ax: [], t: 1 },
  tt: { n: 'hình thang cân', P: [[-26, -28], [26, -28], [48, 28], [-48, 28]], ax: [90] },
  tl: { n: 'hình thang', P: [[-34, -28], [14, -28], [48, 28], [-46, 28]], ax: [] },
  tvg: { n: 'hình thang vuông', P: [[-42, -28], [8, -28], [46, 28], [-42, 28]], ax: [] },
  tgk: { n: 'tứ giác', P: [[-36, -26], [30, -38], [46, 30], [-44, 22]], ax: [] },
  lg: { n: 'lục giác đều', P: ng(6, 48, -120), ax: tam30, t: 1 },
  lgx: { n: 'lục giác đều', P: ng(6, 48, -90), ax: tam30, t: 1 },
  lk: { n: 'lục giác', P: [[-24, -40], [30, -30], [48, 4], [20, 38], [-30, 30], [-46, -8]], ax: [] },
  nk: { n: 'ngũ giác đều', P: ng(5, 48, -90), ax: nguT },
  bg: { n: 'bát giác đều', P: ng(8, 48, 22.5), ax: [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5], t: 1 },
  tr: { n: 'hình tròn', d: '<circle r="44" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>', ax: -1, t: 1 },
  el: { n: 'hình bầu dục', d: '<ellipse rx="50" ry="30" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>', ax: [0, 90], t: 1 },
  nt: { n: 'nửa hình tròn', d: kin('M-46 23A46 46 0 0 1 46 23Z'), ax: [90] },
  sa: { n: 'ngôi sao năm cánh', P: sao(5, 50, 20, -90), ax: nguT, f: '#fff3bf' },
  s4: { n: 'ngôi sao bốn cánh', P: sao(4, 50, 18, -90), ax: bon, t: 1, f: '#fff3bf' },
  s6: { n: 'ngôi sao sáu cánh', P: sao(6, 50, 28, -90), ax: tam30, t: 1, f: '#fff3bf' },
  ti: { n: 'trái tim', d: kin('M0 42C-72 -8 -36 -56 0 -22C36 -56 72 -8 0 42Z', '#ffe3e3'), ax: [90] },
  mt: { n: 'mũi tên', P: [[-46, -12], [6, -12], [6, -32], [48, 0], [6, 32], [6, 12], [-46, 12]], ax: [0], f: '#ffe8cc' },
  mh: { n: 'mũi tên hai đầu', P: [[-50, 0], [-18, -28], [-18, -11], [18, -11], [18, -28], [50, 0], [18, 28], [18, 11], [-18, 11], [-18, 28]], ax: [0, 90], t: 1, f: '#ffe8cc' },
  cg: { n: 'dấu cộng', P: [[-15, -45], [15, -45], [15, -15], [45, -15], [45, 15], [15, 15], [15, 45], [-15, 45], [-15, 15], [-45, 15], [-45, -15], [-15, -15]], ax: bon, t: 1, f: '#d3f9d8' },
  gl: { n: 'hình chữ L', P: [[-34, -44], [-6, -44], [-6, 14], [38, 14], [38, 42], [-34, 42]], ax: [], f: '#e5dbff' },
  bz: { n: 'hình bậc thang', P: [[-45, -30], [15, -30], [15, 0], [45, 0], [45, 30], [-15, 30], [-15, 0], [-45, 0]], ax: [], t: 1, f: '#e5dbff' },
  cc4: { n: 'chong chóng bốn cánh', d: canh(4, [[0, 0], [0, -48], [26, -26]]), ax: [], t: 1 },
  cc3: { n: 'chong chóng ba cánh', d: canh(3, [[0, 0], [0, -48], [28, -26]]).replace(/#ffd8a8/g, '#d0ebff'), ax: [] },
  h3: { n: 'cỏ ba lá', d: hoa(3, '#b2f2bb'), ax: [90, 30, 150] },
  h4: { n: 'bông hoa bốn cánh', d: hoa(4, '#ffdeeb'), ax: bon, t: 1 },
  h5: { n: 'bông hoa năm cánh', d: hoa(5, '#ffdeeb'), ax: nguT },
  h6: { n: 'bông hoa sáu cánh', d: hoa(6, '#eebefa'), ax: tam30, t: 1 },
  bu: { n: 'con bướm', d: kin('M0 -12Q-26 -52 -48 -26Q-54 2 -16 6Q-42 14 -32 36Q-14 46 0 14Q14 46 32 36Q42 14 16 6Q54 2 48 -26Q26 -52 0 -12Z', '#ffd8a8') + ln([0, -20], [0, 26], { w: 5 }), ax: [90] },
  A: { d: chu('M-28 40L0 -36L28 40M-18 14H18'), ax: [90] }, B: { d: chu('M2 0A17 17 0 0 0 2 -34H-20V34H2A17 17 0 0 0 2 0H-20'), ax: [0] },
  C: { d: chu('M25 -25A35 35 0 1 0 25 25'), ax: [0] }, D: { d: chu('M-22 -34V34H-4A30 34 0 0 0 -4 -34Z'), ax: [0] },
  E: { d: chu('M24 -34H-20V34H24M-20 0H16'), ax: [0] }, F: { d: chu('M24 -34H-20V40M-20 -2H14'), ax: [] },
  H: { d: chu('M-24 -40V40M24 -40V40M-24 0H24'), ax: [0, 90], t: 1 }, I: { d: chu('M0 -40V40'), ax: [0, 90], t: 1 },
  L: { d: chu('M-18 -40V34H24'), ax: [] }, M: { d: chu('M-30 40V-34L0 10L30 -34V40'), ax: [90] },
  N: { d: chu('M-24 40V-34L24 34V-40'), ax: [], t: 1 }, O: { d: '<ellipse rx="30" ry="35" fill="none" stroke="' + INK + '" stroke-width="13"/>', ax: [0, 90], t: 1 },
  P: { d: chu('M-18 40V-34H2A19 19 0 0 1 2 4H-18'), ax: [] }, S: { d: chu('M23 -24C17 -42 -25 -44 -23 -19C-21 4 21 -4 23 19C25 44 -17 42 -23 24'), ax: [], t: 1 },
  T: { d: chu('M-30 -34H30M0 -34V40'), ax: [90] }, U: { d: chu('M-24 -40V8A24 26 0 0 0 24 8V-40'), ax: [90] },
  V: { d: chu('M-26 -40L0 32L26 -40'), ax: [90] }, X: { d: chu('M-26 -40L26 40M26 -40L-26 40'), ax: [0, 90], t: 1 },
  Y: { d: chu('M-26 -40L0 2L26 -40M0 2V40'), ax: [90] }, Z: { d: chu('M-25 -34H23L-23 34H25'), ax: [], t: 1 }
};
function veHinh(k, w) { var s = SH[k]; return s.P ? poly(s.P, { f: s.f, w: w || 3 }) : s.d; }
function tenHinh(k) { return SH[k].n || 'chữ ' + k; }

/* ---------- các loại hình trong câu hỏi ---------- */
var F = {};
/* dãy hình có đánh số: ds|tg,vu,lg,bh */
F.ds = function (L) {
  L = L.split(',');
  return { t: '<span class="hvds">' + L.map(function (k, i) { return '<span><svg viewBox="-56 -54 112 110" width="104" aria-hidden="true">' + veHinh(k) + '</svg><b>Hình ' + (i + 1) + '</b></span>'; }).join('') + '</span>',
    a: L.map(function (k, i) { return 'hình ' + (i + 1) + ': ' + tenHinh(k); }).join('; ') };
};
/* một hình to: h|bh */
F.h = function (k) { return { w: 150, h: 130, s: '<g transform="translate(75 65) scale(1.15)">' + veHinh(k) + '</g>', m: 190, a: tenHinh(k) }; };
/* hình có tên đỉnh: g|cn|ABCD|c,.O|AB=12 cm;OA=5 cm – tuỳ chọn: c hai đường chéo (hoặc ba đường chéo chính), .O tâm tên O, AC nối hai điểm, r góc vuông, = cạnh bằng nhau, #OAB tô màu */
F.g = function (k, ten, op, nhan, cao) {
  var sh = SH[k], K = 2.35, P = sh.P.map(function (p) { return [p[0] * K, p[1] * K]; }), Q = {}, n = P.length, s = '', i, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9, seg = [];
  P.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); });
  var ox = 34 - minx, oy = 30 - miny, w = maxx - minx + 68, h = maxy - miny + 60;
  P = P.map(function (p) { return [p[0] + ox, p[1] + oy]; }); var O = [ox, oy];
  if (k === 'tg') O[1] = oy + 6 * K;
  (ten || '').split('').forEach(function (c, j) { Q[c] = P[j]; });
  var opt = (op || '').split(',').filter(Boolean), tam = '';
  opt.forEach(function (o) { if (o.charAt(0) === '.') { tam = o.charAt(1); Q[tam] = O; } });
  s += poly(P, { w: 3.5 });
  opt.forEach(function (o) { if (o.charAt(0) === '#') s += poly(o.slice(1).split('').map(function (c) { return Q[c]; }), { f: '#ffe066', w: 0 }); });
  if (opt.some(function (o) { return o.charAt(0) === '#'; })) s += poly(P, { f: 'none', w: 3.5 });
  opt.forEach(function (o) {
    if (o === 'c') for (i = 0; i < n / 2; i++) seg.push([P[i], P[i + n / 2]]);
    else if (/^[A-Z]{2}$/.test(o) && Q[o.charAt(0)] && Q[o.charAt(1)]) seg.push([Q[o.charAt(0)], Q[o.charAt(1)]]);
    else if (o === 'r') for (i = 0; i < n; i++) s += vg(P[(i + n - 1) % n], P[i], P[(i + 1) % n]);
    else if (o === '=') for (i = 0; i < n; i++) s += vach(P[i], P[(i + 1) % n]);
  });
  seg.forEach(function (x) { s += ln(x[0], x[1], { c: LINE, w: 2.5 }); });
  if (tam) s += dot(O, RED, 5) + tx(O[0], O[1] - 17, tam, { c: RED });
  Object.keys(Q).forEach(function (c) { if (c === tam) return; var u = uni(sub(Q[c], O)); s += dot(Q[c], INK, 3.5) + tx(Q[c][0] + u[0] * 17, Q[c][1] + u[1] * 17, c, { s: 19 }); });
  (nhan || '').split(';').filter(Boolean).forEach(function (x) {
    var y = x.split('='), a = Q[y[0].charAt(0)], b = Q[y[0].charAt(1)]; if (!a || !b) return;
    var m = mid(a, b), side = false; for (i = 0; i < n; i++) if ((P[i] === a && P[(i + 1) % n] === b) || (P[i] === b && P[(i + 1) % n] === a)) side = true;
    var u = side ? uni(sub(m, O)) : [0, 0], d = sub(b, a), hz = Math.abs(d[0]) > Math.abs(d[1]) * 1.6;
    if (side) { u = [-d[1], d[0]]; u = uni(u); if (u[0] * (m[0] - O[0]) + u[1] * (m[1] - O[1]) < 0) u = [-u[0], -u[1]]; }
    else if (len(sub(m, O)) < 6) m = add(a, d, .3);
    var wd = y[1].length * 9.4; s += tx(m[0] + u[0] * (hz ? 15 : 10 + wd / 2), m[1] + u[1] * 15, y[1], { c: OR, s: 17 });
    if (side && !hz) { var ex = m[0] + u[0] * (10 + wd / 2); minx = Math.min(minx, ex - wd / 2 - ox - 4); maxx = Math.max(maxx, ex + wd / 2 - ox + 4); }
  });
  var x0 = Math.min(0, minx + ox - 4), w2 = Math.max(w, maxx + ox + 4) - x0;
  return { w: w2, h: h, x: x0, s: s, m: Math.min(360, Math.round(w2 * 1.15)), a: tenHinh(k) + (ten ? ' ' + ten : '') + (nhan ? ', ' + nhan.replace(/;/g, ', ').replace(/=/g, ' dài ') : '') };
};
/* hình có số đo: cn|dài|rộng|đơn vị … */
function ngang(x1, x2, y, s) { return ln([x1, y], [x2, y], { c: OR, w: 1.8 }) + ln([x1, y - 5], [x1, y + 5], { c: OR, w: 1.8 }) + ln([x2, y - 5], [x2, y + 5], { c: OR, w: 1.8 }) + tx((x1 + x2) / 2, y + 15, s, { c: OR }); }
function doc(x, y1, y2, s, trai) { return ln([x, y1], [x, y2], { c: OR, w: 1.8 }) + ln([x - 5, y1], [x + 5, y1], { c: OR, w: 1.8 }) + ln([x - 5, y2], [x + 5, y2], { c: OR, w: 1.8 }) + tx(x + (trai ? -9 : 9), (y1 + y2) / 2, s, { c: OR, a: trai ? 'end' : 'start' }); }
function sd(x, u) { return x + ' ' + (u || 'm'); }
F.cn = function (a, b, u) { var k = Math.max(.4, Math.min(.85, b / a)), W = 210, H = W * k; return { w: W + 90, h: H + 42, s: poly([[12, 8], [12 + W, 8], [12 + W, 8 + H], [12, 8 + H]]) + ngang(12, 12 + W, 20 + H, sd(a, u)) + doc(24 + W, 8, 8 + H, sd(b, u)), a: 'hình chữ nhật dài ' + sd(a, u) + ', rộng ' + sd(b, u) }; };
F.vu = function (a, u) { return { w: 200, h: 172, s: poly([[20, 8], [150, 8], [150, 138], [20, 138]]) + ngang(20, 150, 150, sd(a, u)), a: 'hình vuông cạnh ' + sd(a, u) }; };
F.bh = function (a, h, u, b) { var W = +h > +a ? Math.max(84, 118 * a / h) : 170, H = Math.max(66, Math.min(118, W * h / a)), x = 46, A = [x + 40, 12], B = [x + 40 + W, 12], C = [x + W, 12 + H], D = [x, 12 + H], E = [A[0], 12 + H];
  return { w: W + 132, h: H + 48, x: b ? -14 : 0, s: poly([A, B, C, D]) + ln(A, E, { d: 1, c: RED }) + vg(A, E, C, 12, RED) + tx(A[0] + 10, 12 + H / 2, sd(h, u), { c: RED, a: 'start' }) + ngang(D[0], C[0], 24 + H, sd(a, u)) + (b ? tx(x + 10, 12 + H / 2, sd(b, u), { c: OR, a: 'end' }) : ''), a: 'hình bình hành có đáy ' + sd(a, u) + ', chiều cao ' + sd(h, u) + (b ? ', cạnh bên ' + sd(b, u) : '') }; };
F.thang = function (a, b, h, u, c) { a = +a; b = +b; var mx = Math.max(a, b), W = h > mx * .75 ? Math.max(110, 150 * mx / h) : 200, H = Math.max(66, Math.min(150, W * h / mx)), bt = Math.max(W * .3, W * b / mx), dy = Math.max(W * .3, W * a / mx), x = c ? 60 : 14, x0 = x + (W - dy) / 2, x1 = x + (W - bt) / 2 + (c ? 0 : 14), A = [x1, 36], B = [x1 + bt, 36], C = [x0 + dy, 36 + H], D = [x0, 36 + H], ex = Math.max(A[0], D[0]) + 24, E = [ex, 36], G = [ex, 36 + H];
  return { w: W + (c ? 124 : 46), h: H + 78, s: poly([A, B, C, D]) + ln(E, G, { d: 1, c: RED }) + vg(E, G, C, 12, RED) + tx(ex + 8, 36 + H / 2, sd(h, u), { c: RED, a: 'start' }) + ngang(D[0], C[0], 48 + H, sd(a, u)) + tx((A[0] + B[0]) / 2, 16, sd(b, u), { c: OR }) + (c ? tx((A[0] + D[0]) / 2 - 8, 36 + H / 2, sd(c, u), { c: OR, a: 'end' }) + tx((B[0] + C[0]) / 2 + 8, 36 + H / 2, sd(c, u), { c: OR, a: 'start' }) : ''), a: 'hình thang có hai đáy ' + sd(a, u) + ' và ' + sd(b, u) + ', chiều cao ' + sd(h, u) }; };
F.thoi = function (m, n, u, c) { var W = +n > m * .85 ? Math.max(70, 170 * m / n) : 200, H = Math.max(70, Math.min(170, W * n / m)), x = c && W < 150 ? 48 : 20, y = 22, L = [x, y + H / 2], T = [x + W / 2, y], R = [x + W, y + H / 2], B = [x + W / 2, y + H], O = [x + W / 2, y + H / 2];
  return { w: W + x + 78, h: H + 62, s: poly([L, T, R, B]) + ln(L, R, { c: LINE }) + ln(T, B, { c: LINE }) + vg(T, O, R, 12) + ngang(L[0], R[0], y + H + 12, sd(m, u)) + doc(x + W + 12, y, y + H, sd(n, u)) + (c ? tx((L[0] + T[0]) / 2 - 8, (L[1] + T[1]) / 2 - 12, sd(c, u), { c: OR }) : ''), a: 'hình thoi có hai đường chéo ' + sd(m, u) + ' và ' + sd(n, u) }; };
/* chữ L: L|rộng ngoài|cao ngoài|phần khuyết ngang|phần khuyết dọc|đơn vị */
F.L = function (A, B, c, d, u) { A = +A; B = +B; c = +c; d = +d; var W = 190, k = W / A, H = B * k; if (H > 170) { k = 170 / B; H = 170; W = A * k; } if (H < 96) { H = 96; } var ky = H / B, x = 58, y = 30, cx = Math.max(38, Math.min(W - 38, c * k)), dy = Math.max(30, Math.min(H - 30, d * ky));
  var P = [[x, y], [x + W - cx, y], [x + W - cx, y + dy], [x + W, y + dy], [x + W, y + H], [x, y + H]];
  return { w: W + 118, h: H + 68, s: poly(P) + ngang(x, x + W, y + H + 12, sd(A, u)) + doc(x - 12, y, y + H, sd(B, u), 1) + tx(x + W - cx / 2, y + dy - 12, sd(c, u), { c: OR }) + tx(x + W - cx + 8, y + dy / 2 - 6, sd(d, u), { c: OR, a: 'start' }), a: 'hình chữ L: cạnh dưới ' + sd(A, u) + ', cạnh trái ' + sd(B, u) + ', phần khuyết ở góc ' + sd(c, u) + ' và ' + sd(d, u) }; };
/* vườn có lối đi: loi|dài|rộng|rộng lối đi|kiểu (1: một lối dọc, 2: hai lối cắt nhau)|đơn vị */
F.loi = function (A, B, w, kieu, u) { var W = 220, H = Math.max(110, Math.min(160, W * B / A)), x = 12, y = 26, p = 24, cx = x + W * .56, cy = y + H * .46, s = '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + r1(H) + '" fill="#d3f9d8" stroke="' + INK + '" stroke-width="3"/>';
  s += '<rect x="' + r1(cx) + '" y="' + (y + 1.5) + '" width="' + p + '" height="' + r1(H - 3) + '" fill="#ffe8cc"/>' + ln([cx, y], [cx, y + H], { w: 2 }) + ln([cx + p, y], [cx + p, y + H], { w: 2 });
  if (+kieu === 2) s += '<rect x="' + (x + 1.5) + '" y="' + r1(cy) + '" width="' + (W - 3) + '" height="' + p + '" fill="#ffe8cc"/>' + ln([x, cy], [cx, cy], { w: 2 }) + ln([cx + p, cy], [x + W, cy], { w: 2 }) + ln([x, cy + p], [cx, cy + p], { w: 2 }) + ln([cx + p, cy + p], [x + W, cy + p], { w: 2 });
  return { w: W + 84, h: H + 60, s: s + tx(cx + p / 2, 12, sd(w, u), { c: RED }) + (+kieu === 2 ? tx(x + 22, cy + p / 2, sd(w, u), { c: RED, h: 0, s: 15 }) : '') + ngang(x, x + W, y + H + 12, sd(A, u)) + doc(x + W + 12, y, y + H, sd(B, u)), a: 'khu vườn hình chữ nhật dài ' + sd(A, u) + ', rộng ' + sd(B, u) + (+kieu === 2 ? ', có hai lối đi cắt nhau' : ', có một lối đi') + ' rộng ' + sd(w, u) }; };
/* hình chữ nhật có viền đều bên trong: vien|dài|rộng|rộng viền|đơn vị */
F.vien = function (A, B, w, u) { var W = 220, H = Math.max(120, Math.min(170, W * B / A)), x = 12, y = 8, p = 24;
  return { w: W + 84, h: H + 42, s: '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="' + r1(H) + '" fill="#ffe8cc" stroke="' + INK + '" stroke-width="3"/><rect x="' + (x + p) + '" y="' + (y + p) + '" width="' + (W - 2 * p) + '" height="' + r1(H - 2 * p) + '" fill="#d0ebff" stroke="' + INK + '" stroke-width="2.5"/>' + ln([x + W * .3, y + 2], [x + W * .3, y + p - 1], { c: RED, w: 2 }) + tx(x + W * .3 + 7, y + p / 2, sd(w, u), { c: RED, a: 'start', s: 15 }) + ngang(x, x + W, y + H + 12, sd(A, u)) + doc(x + W + 12, y, y + H, sd(B, u)), a: 'hình chữ nhật dài ' + sd(A, u) + ', rộng ' + sd(B, u) + ', viền đều xung quanh rộng ' + sd(w, u) }; };
/* hình chữ nhật có mái tam giác: nha|dài|cao tường|cao mái|đơn vị */
F.nha = function (a, b, h, u) { var W = 170, H = Math.max(56, Math.min(110, W * b / a)), M = Math.max(48, Math.min(90, W * h / a)), x = 14, y = 10;
  return { w: W + 84, h: H + M + 46, s: poly([[x, y + M], [x + W / 2, y], [x + W, y + M]], { f: '#ffe3e3' }) + poly([[x, y + M], [x + W, y + M], [x + W, y + M + H], [x, y + M + H]]) + ln([x + W / 2, y], [x + W / 2, y + M], { d: 1, c: RED }) + tx(x + W / 2 + 7, y + M * .62, sd(h, u), { c: RED, a: 'start' }) + ngang(x, x + W, y + M + H + 12, sd(a, u)) + doc(x + W + 12, y + M, y + M + H, sd(b, u)), a: 'hình gồm hình chữ nhật dài ' + sd(a, u) + ', rộng ' + sd(b, u) + ' và mái tam giác cao ' + sd(h, u) }; };
/* tam giác đều lớn chia thành các tam giác đều nhỏ: tam|số hàng */
F.tam = function (n) { n = +n; var S = 210, a = S / n, hh = a * .866, x0 = 15, y0 = 10, s = '', i, j, p = function (r, c) { return [x0 + S / 2 + (c - r / 2) * a, y0 + r * hh]; };
  s = poly([p(0, 0), p(n, n), p(n, 0)]); for (i = 1; i < n; i++) { s += ln(p(i, 0), p(i, i)) + ln(p(i, 0), p(n, n - i)) + ln(p(i, i), p(n, i)); }
  return { w: S + 30, h: n * hh + 20, s: s, a: 'tam giác đều lớn chia thành ' + n + ' hàng tam giác đều nhỏ' }; };
/* lưới hình chữ nhật (hoặc bình hành) để đếm: cnl|số cột|số hàng|x: xiên */
F.cnl = function (m, n, x) { m = +m; n = +n; var a = 210 / m, b = n > 1 ? 120 / n : 76, W = m * a, H = n * b, k = x ? 34 / H : 0, p = function (c, r) { return [12 + (H - r * b) * k + c * a, 8 + r * b]; }, s = poly([p(0, 0), p(m, 0), p(m, n), p(0, n)]), i;
  for (i = 1; i < m; i++) s += ln(p(i, 0), p(i, n)); for (i = 1; i < n; i++) s += ln(p(0, i), p(m, i));
  return { w: W + 24 + (x ? 34 : 0), h: H + 16, s: s, a: 'hình lớn chia thành ' + m + ' cột và ' + n + ' hàng' }; };
/* dãy hình xếp bằng que: que|tg,vu,lg|số hình */
F.que = function (k, n) { n = +n; var a = k === 'lg' ? 34 : 50, s = '', w, h, i, R = [], hh = a * .866, qt = function (p, q) { s += ln(p, q, { c: '#d9822b', w: 6 }) + dot(p, RED, 4.5); };
  if (k === 'tg') { for (i = 0; i <= n + 1; i++) R.push([12 + i * a / 2, i % 2 ? 12 : 12 + hh]); for (i = 0; i <= n; i++) { qt(R[i], R[i + 1]); if (i < n) qt(R[i], R[i + 2]); } w = 24 + (n + 1) * a / 2; h = hh + 24; }
  else if (k === 'vu') { for (i = 0; i <= n; i++) { qt([12 + i * a, 12], [12 + i * a, 12 + a]); if (i < n) { qt([12 + i * a, 12], [12 + (i + 1) * a, 12]); qt([12 + i * a, 12 + a], [12 + (i + 1) * a, 12 + a]); } } w = 24 + n * a; h = a + 24; }
  else { hh = a * .866; for (i = 0; i <= n; i++) { var x = 12 + 2 * hh * i; qt([x, 12 + a / 2], [x, 12 + a * 1.5]); if (i < n) { qt([x, 12 + a / 2], [x + hh, 12]); qt([x + hh, 12], [x + 2 * hh, 12 + a / 2]); qt([x, 12 + a * 1.5], [x + hh, 12 + 2 * a]); qt([x + hh, 12 + 2 * a], [x + 2 * hh, 12 + a * 1.5]); } } w = 24 + 2 * hh * n; h = 2 * a + 24; }
  return { w: w, h: h, s: s, m: Math.round(w * 1.2), a: 'dãy ' + n + ' ' + { tg: 'tam giác đều', vu: 'hình vuông', lg: 'lục giác đều' }[k] + ' xếp liền nhau bằng que' }; };
/* hình và một đường thẳng d: tr|hình|góc|lệch ngang|lệch dọc */
F.tr = function (k, g, ox, oy) { g = +g; ox = +(ox || 0); oy = +(oy || 0); var t = g * Math.PI / 180, u = [Math.cos(t), Math.sin(t)], yy = SH[k].y || 0, c = [ox, oy + (k === 'tg' ? yy : 0)], a = add(c, u, 66), b = add(c, u, -66), e = a[1] < b[1] || (a[1] === b[1] && a[0] > b[0]) ? a : b, v = [-u[1], u[0]];
  return { w: 190, h: 168, s: '<g transform="translate(95 84) scale(1.2)">' + veHinh(k, 2.6) + ln(a, b, { c: RED, w: 2.4, d: '8 5' }) + tx(e[0] + v[0] * 11, e[1] + v[1] * 11 + (Math.abs(u[1]) < .3 ? 0 : 4), 'd', { c: RED, s: 16 }) + '</g>', m: 230, a: tenHinh(k) + ' và đường thẳng d' }; };
/* hình và một điểm O: to|hình|x|y|tên điểm */
F.to = function (k, x, y, ten) { x = +(x || 0); y = +(y || 0); return { w: 150, h: 134, s: '<g transform="translate(75 67) scale(1.18)">' + veHinh(k, 2.6) + dot([x, y], RED, 4.2) + tx(x + 12, y - 10, ten || 'O', { c: RED, s: 15 }) + '</g>', m: 210, a: tenHinh(k) + ' và điểm ' + (ten || 'O') }; };
/* lưới ô vuông: o|hàng/hàng/…|trục hoặc tâm – ký hiệu ô: x tô màu, s ngôi sao, . trống; v4 trục đứng sau cột 4, n3 trục ngang sau hàng 3, t4,3 tâm O sau cột 4 hàng 3 */
F.o = function (R, tr, nhan) { R = R.split('/'); var n = R.length, m = R[0].length, a = 30, x0 = nhan ? 26 : 8, y0 = nhan ? 26 : (/^v/.test(tr || '') ? 20 : 8), s = '', i, j, c;
  for (i = 0; i < n; i++) for (j = 0; j < m; j++) { c = R[i].charAt(j); s += '<rect x="' + (x0 + j * a) + '" y="' + (y0 + i * a) + '" width="' + a + '" height="' + a + '" fill="' + (c === 'x' ? '#74c0fc' : c === 'v' ? '#ffe066' : '#fff') + '" stroke="#98a5c7" stroke-width="1.5"/>' + (c === 's' ? tx(x0 + j * a + a / 2, y0 + i * a + a / 2, '★', { c: OR, s: 20, h: 0 }) : ''); }
  if (nhan) { for (j = 0; j < m; j++) s += tx(x0 + j * a + a / 2, 13, String.fromCharCode(65 + j), { s: 15, c: MU }); for (i = 0; i < n; i++) s += tx(12, y0 + i * a + a / 2, i + 1, { s: 15, c: MU }); }
  var W = m * a, H = n * a, k, x;
  if (/^v/.test(tr || '')) { k = x0 + tr.slice(1) * a; s += ln([k, y0 - (nhan ? 4 : 12)], [k, y0 + H + 14], { c: RED, w: 3, d: '8 5' }) + tx(k + 12, y0 + H + 12, 'd', { c: RED }); }
  else if (/^n/.test(tr || '')) { k = y0 + tr.slice(1) * a; s += ln([x0 - (nhan ? 2 : 6), k], [x0 + W + 14, k], { c: RED, w: 3, d: '8 5' }) + tx(x0 + W + 22, k - 2, 'd', { c: RED }); }
  else if (/^t/.test(tr || '')) { x = tr.slice(1).split(','); s += dot([x0 + x[0] * a, y0 + x[1] * a], RED, 5.5) + tx(x0 + x[0] * a + 12, y0 + x[1] * a - 11, 'O', { c: RED }); }
  return { w: x0 + W + (/^n/.test(tr || '') ? 32 : 8), h: y0 + H + (/^v/.test(tr || '') ? 24 : 8), s: s, m: Math.min(400, Math.round((x0 + W + 8) * 1.2)), a: 'lưới ô vuông ' + m + ' cột, ' + n + ' hàng' }; };

/* tia số, trục số: ts|từ|đến|bước vạch|số ghi (0,1,5 hoặc * là ghi hết)|A:3,B:-2 */
F.ts = function (a, b, st, ghi, D) { a = +a; b = +b; st = +st; var n = Math.round((b - a) / st), W = 330, x = function (v) { return 18 + (v - a) / (b - a) * (W - 22); }, s = ln([a === 0 ? 18 : 4, 44], [W + 14, 44], { w: 3 }) + '<path d="M' + (W + 22) + ' 44l-11 -6v12z" fill="' + INK + '"/>', i, v, g = ghi === '*' ? null : (ghi || '').split(',').map(Number);
  for (i = 0; i <= n; i++) { v = Math.round((a + i * st) * 1000) / 1000; s += ln([x(v), 37], [x(v), 51], { w: v === 0 ? 3 : 2 }); if (!g || g.indexOf(v) >= 0) s += tx(x(v), 66, am(v), { s: n > 13 && !g ? 13 : 16, h: 0 }); }
  (D || '').split(',').filter(Boolean).forEach(function (d) { d = d.split(':'); s += dot([x(+d[1]), 44], RED, 5.5) + tx(x(+d[1]), 18, d[0], { c: RED, s: 19 }); });
  return { w: W + 26, h: 80, s: s, m: 430, a: (a < 0 ? 'trục số' : 'tia số') + ' từ ' + am(a) + ' đến ' + am(b) + (D ? ' có các điểm ' + D.replace(/:[^,]*/g, '').replace(/,/g, ', ') : '') }; };
/* tháp số, ô trên bằng tổng hai ô ngay dưới: thap|?|3,-5|1,2,-7 */
F.thap = function () { var R = Array.prototype.slice.call(arguments).map(function (r) { return r.split(','); }), n = R.length, a = 62, b = 40, s = ''; R.forEach(function (r, i) { r.forEach(function (c, j) { var x = 6 + (n - 1 - i) * a / 2 + j * a, y = 6 + i * b; s += '<rect x="' + x + '" y="' + y + '" width="' + a + '" height="' + b + '" fill="' + (c === '?' ? '#fff3bf' : c === '' ? '#fff' : FILL) + '" stroke="' + INK + '" stroke-width="2.5"/>' + tx(x + a / 2, y + b / 2, c === '' ? '' : am(c), { s: 18, h: 0, c: c === '?' ? RED : INK }); }); });
  return { w: n * a + 12, h: n * b + 12, s: s, m: Math.round((n * a + 12) * 1.15), a: 'tháp số ' + n + ' tầng, mỗi ô bằng tổng hai ô ngay bên dưới' }; };
/* nhiệt kế: nhiet|-5|Sáng|8|Trưa – vạch nhỏ 1 độ, ghi số mỗi 5 độ */
F.nhiet = function () { var A = arguments, k = A.length / 2, V = [], i, s = '', lo, hi, H = 190; for (i = 0; i < k; i++) V.push(+A[2 * i]); lo = Math.floor((Math.min.apply(null, V.concat([0])) - 2) / 5) * 5; hi = Math.ceil((Math.max.apply(null, V.concat([0])) + 2) / 5) * 5; var y = function (v) { return 14 + (hi - v) / (hi - lo) * H; };
  V.forEach(function (v, j) { var x = 58 + j * 130, t; s += '<rect x="' + (x - 9) + '" y="6" width="18" height="' + (H + 26) + '" rx="9" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (H + 38) + '" r="16" fill="' + RED + '" stroke="' + INK + '" stroke-width="2.5"/><rect x="' + (x - 4) + '" y="' + r1(y(v)) + '" width="8" height="' + r1(H + 32 - y(v)) + '" fill="' + RED + '"/>';
    for (t = lo; t <= hi; t++) { var big = t % 5 === 0; s += ln([x + 10, y(t)], [x + (big ? 20 : 15), y(t)], { w: big ? 2 : 1.3 }); if (big) s += tx(x + 25, y(t), am(t), { a: 'start', s: 14, h: 0, c: t === 0 ? RED : INK }); }
    s += tx(x - 14, 20, '°C', { a: 'end', s: 14, h: 0, c: MU }) + tx(x, H + 70, A[2 * j + 1] || '', { s: 16, h: 0 }); });
  return { w: k * 130 - 14, h: H + 84, s: s, m: k * 130 - 14, a: 'nhiệt kế, mỗi vạch nhỏ 1 độ C' }; };
/* hai tập hợp vẽ bằng vòng kín: ven|A|B|chỉ thuộc A|thuộc cả hai|chỉ thuộc B */
F.ven = function (a, b, x, y, z) { var el = function (x, t) { return '<ellipse cx="' + x + '" cy="84" rx="98" ry="64" ' + t + '/>'; }, s = el(112, 'fill="#e7f0ff"') + el(212, 'fill="#ffe8cc" fill-opacity=".6"') + el(112, 'fill="none" stroke="' + LINE + '" stroke-width="3"') + el(212, 'fill="none" stroke="' + OR + '" stroke-width="3"') + tx(30, 18, a, { c: LINE, s: 20 }) + tx(294, 18, b, { c: OR, s: 20 }), dat = function (L, cx) { L = (L || '').split(',').filter(Boolean); L.forEach(function (c, i) { var m = Math.ceil(L.length / 2), h = L.length > 2; s += tx(cx + (h ? (i % 2 ? 17 : -17) : 0), 84 + (h ? (Math.floor(i / 2) - (m - 1) / 2) * 30 : (i - (L.length - 1) / 2) * 30), c, { s: 18, h: 0 }); }); };
  dat(x, 62); dat(y, 162); dat(z, 262); return { w: 324, h: 154, s: s, m: 380, a: 'hai tập hợp ' + a + ' và ' + b + ' vẽ bằng hai vòng kín cắt nhau' }; };

function am(x) { return String(x).replace('-', '−').replace('.', ','); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function svg(ma) {
  var a = String(ma).split('|'), f = F[a[0]], r; if (!f) return '';
  try { r = f.apply(null, a.slice(1)); } catch (e) { console.warn('Không vẽ được hình', ma, e); return ''; }
  if (r.t) return '<span role="img" aria-label="' + esc('Hình vẽ: ' + r.a) + '">' + r.t + '</span>';
  return '<svg viewBox="' + r1(r.x || 0) + ' 0 ' + r1(r.w) + ' ' + r1(r.h) + '" width="' + (r.m || Math.min(380, Math.round(r.w * 1.15))) + '" role="img" aria-label="' + esc('Hình vẽ: ' + r.a) + '">' + r.s + '</svg>';
}
function css() { if (document.getElementById('hvCss')) return; var s = document.createElement('style'); s.id = 'hvCss'; s.textContent = CSS; document.head.appendChild(s); }
window.HV = {
  m: function () { return '<i class="hv" data-f="' + esc(Array.prototype.slice.call(arguments).map(function (x) { return x == null ? '' : x; }).join('|')) + '"></i>'; },
  svg: svg, SH: SH,
  ve: function (r) { var L = (r || document).querySelectorAll('.hv[data-f]:empty'); if (!L.length) return; css(); Array.prototype.forEach.call(L, function (e) { e.innerHTML = svg(e.getAttribute('data-f')); }); }
};
})();
