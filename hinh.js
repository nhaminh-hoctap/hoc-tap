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
function sd(x, u) { return String(x).replace('.', ',') + ' ' + (u || 'm'); }
F.cn = function (a, b, u) { var k = Math.max(.4, Math.min(.85, b / a)), W = 210, H = W * k; return { w: W + 90, h: H + 42, s: poly([[12, 8], [12 + W, 8], [12 + W, 8 + H], [12, 8 + H]]) + ngang(12, 12 + W, 20 + H, sd(a, u)) + doc(24 + W, 8, 8 + H, sd(b, u)), a: 'hình chữ nhật dài ' + sd(a, u) + ', rộng ' + sd(b, u) }; };
F.vu = function (a, u) { return { w: 200, h: 172, s: poly([[20, 8], [150, 8], [150, 138], [20, 138]]) + ngang(20, 150, 150, sd(a, u)), a: 'hình vuông cạnh ' + sd(a, u) }; };
F.bh = function (a, h, u, b) { var W = +h > +a ? Math.max(84, 118 * a / h) : 170, H = Math.max(66, Math.min(118, W * h / a)), x = 46, A = [x + 40, 12], B = [x + 40 + W, 12], C = [x + W, 12 + H], D = [x, 12 + H], E = [A[0], 12 + H];
  return { w: W + 132, h: H + 48, x: b ? -14 : 0, s: poly([A, B, C, D]) + ln(A, E, { d: 1, c: RED }) + vg(A, E, C, 12, RED) + tx(A[0] + 10, 12 + H / 2, sd(h, u), { c: RED, a: 'start' }) + ngang(D[0], C[0], 24 + H, sd(a, u)) + (b ? tx(x + 10, 12 + H / 2, sd(b, u), { c: OR, a: 'end' }) : ''), a: 'hình bình hành có đáy ' + sd(a, u) + ', chiều cao ' + sd(h, u) + (b ? ', cạnh bên ' + sd(b, u) : '') }; };
F.thang = function (a, b, h, u, c) { a = +a; b = +b; var mx = Math.max(a, b), W = h > mx * .75 ? Math.max(110, 150 * mx / h) : 200, H = Math.max(66, Math.min(150, W * h / mx)), bt = Math.max(W * .3, W * b / mx), dy = Math.max(W * .3, W * a / mx), x = c ? 60 : 14, x0 = x + (W - dy) / 2, x1 = x + (W - bt) / 2 + (c ? 0 : 14), A = [x1, 36], B = [x1 + bt, 36], C = [x0 + dy, 36 + H], D = [x0, 36 + H], ex = Math.max(A[0], D[0]) + 24, E = [ex, 36], G = [ex, 36 + H];
  return { w: W + (c ? 124 : 46), h: H + 78, s: poly([A, B, C, D]) + ln(E, G, { d: 1, c: RED }) + vg(E, G, C, 12, RED) + tx(ex + 8, 36 + H / 2, sd(h, u), { c: RED, a: 'start' }) + ngang(D[0], C[0], 48 + H, sd(a, u)) + tx((A[0] + B[0]) / 2, 16, sd(b, u), { c: OR }) + (c ? tx((A[0] + D[0]) / 2 - 8, 36 + H / 2, sd(c, u), { c: OR, a: 'end' }) + tx((B[0] + C[0]) / 2 + 8, 36 + H / 2, sd(c, u), { c: OR, a: 'start' }) : ''), a: 'hình thang có hai đáy ' + sd(a, u) + ' và ' + sd(b, u) + ', chiều cao ' + sd(h, u) }; };
F.thoi = function (m, n, u, c) { var W = +n > m * .85 ? Math.max(70, 170 * m / n) : 200, H = Math.max(70, Math.min(170, W * n / m)), x = c && W < 150 ? 48 : 20, y = 22, L = [x, y + H / 2], T = [x + W / 2, y], R = [x + W, y + H / 2], B = [x + W / 2, y + H], O = [x + W / 2, y + H / 2];
  return { w: W + x + 78, h: H + 62, s: poly([L, T, R, B]) + ln(L, R, { c: LINE }) + ln(T, B, { c: LINE }) + vg(T, O, R, 12) + ngang(L[0], R[0], y + H + 12, sd(m, u)) + doc(x + W + 12, y, y + H, sd(n, u)) + (c ? tx((L[0] + T[0]) / 2 - 8, (L[1] + T[1]) / 2 - 12, sd(c, u), { c: OR }) : ''), a: 'hình thoi có hai đường chéo ' + sd(m, u) + ' và ' + sd(n, u) }; };
/* chữ L: L|rộng ngoài|cao ngoài|phần khuyết ngang|phần khuyết dọc|đơn vị */
F.L = function (A, B, c, d, u) { A = +A; B = +B; c = +c; d = +d; var W = 190, k = W / A, H = B * k; if (H > 170) { k = 170 / B; H = 170; W = A * k; } if (H < 96) { H = 96; } var ky = H / B, x = 58 + Math.max(0, String(sd(B, u)).length - 3) * 10, y = 30, cx = Math.max(38, Math.min(W - 38, c * k)), dy = Math.max(30, Math.min(H - 30, d * ky));
  var P = [[x, y], [x + W - cx, y], [x + W - cx, y + dy], [x + W, y + dy], [x + W, y + H], [x, y + H]];
  return { w: W + 60 + x, h: H + 68, s: poly(P) + ngang(x, x + W, y + H + 12, sd(A, u)) + doc(x - 12, y, y + H, sd(B, u), 1) + tx(x + W - cx / 2, y + dy - 12, sd(c, u), { c: OR }) + (dy < 56 && W - cx > 62 ? tx(x + W - cx - 8, y + dy / 2, sd(d, u), { c: OR, a: 'end' }) : tx(x + W - cx + 8, y + dy / 2 - 6, sd(d, u), { c: OR, a: 'start' })), a: 'hình chữ L: cạnh dưới ' + sd(A, u) + ', cạnh trái ' + sd(B, u) + ', phần khuyết ở góc ' + sd(c, u) + ' và ' + sd(d, u) }; };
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
/* lưới ô vuông: o|hàng/hàng/…|trục hoặc tâm – ký hiệu ô: x tô màu, s ngôi sao, c cây, . trống; v4 trục đứng sau cột 4, n3 trục ngang sau hàng 3, t4,3 tâm O sau cột 4 hàng 3 */
F.o = function (R, tr, nhan) { R = R.split('/'); var n = R.length, m = R[0].length, a = 30, x0 = nhan ? 26 : 8, y0 = nhan ? 26 : (/^v/.test(tr || '') ? 20 : 8), s = '', i, j, c;
  for (i = 0; i < n; i++) for (j = 0; j < m; j++) { c = R[i].charAt(j); s += '<rect x="' + (x0 + j * a) + '" y="' + (y0 + i * a) + '" width="' + a + '" height="' + a + '" fill="' + (c === 'x' ? '#74c0fc' : c === 'v' ? '#ffe066' : '#fff') + '" stroke="#98a5c7" stroke-width="1.5"/>' + (c === 's' ? tx(x0 + j * a + a / 2, y0 + i * a + a / 2, '★', { c: OR, s: 20, h: 0 }) : c === 'c' ? tx(x0 + j * a + a / 2, y0 + i * a + a / 2, '🌳', { s: 19, h: 0 }) : ''); }
  if (nhan) { for (j = 0; j < m; j++) s += tx(x0 + j * a + a / 2, 13, String.fromCharCode(65 + j), { s: 15, c: MU }); for (i = 0; i < n; i++) s += tx(12, y0 + i * a + a / 2, i + 1, { s: 15, c: MU }); }
  var W = m * a, H = n * a, k, x;
  if (/^v/.test(tr || '')) { k = x0 + tr.slice(1) * a; s += ln([k, y0 - (nhan ? 4 : 12)], [k, y0 + H + 14], { c: RED, w: 3, d: '8 5' }) + tx(k + 12, y0 + H + 12, 'd', { c: RED }); }
  else if (/^n/.test(tr || '')) { k = y0 + tr.slice(1) * a; s += ln([x0 - (nhan ? 2 : 6), k], [x0 + W + 14, k], { c: RED, w: 3, d: '8 5' }) + tx(x0 + W + 22, k - 2, 'd', { c: RED }); }
  else if (/^t/.test(tr || '')) { x = tr.slice(1).split(','); s += dot([x0 + x[0] * a, y0 + x[1] * a], RED, 5.5) + tx(x0 + x[0] * a + 12, y0 + x[1] * a - 11, 'O', { c: RED }); }
  return { w: x0 + W + (/^n/.test(tr || '') ? 32 : 8), h: y0 + H + (/^v/.test(tr || '') ? 24 : 8), s: s, m: Math.min(400, Math.round((x0 + W + 8) * 1.2)), a: 'lưới ô vuông ' + m + ' cột, ' + n + ' hàng' }; };

/* tia số, trục số: ts|từ|đến|bước vạch|số ghi (0,1,5 hoặc * là ghi hết)|A:3,B:-2 */
F.ts = function (a, b, st, ghi, D) { a = +a; b = +b; st = +st; var n = Math.round((b - a) / st), W = 330, to = Math.abs(a) >= 1000, X0 = Math.abs(a) >= 10000 ? 34 : to ? 28 : 18, x = function (v) { return X0 + (v - a) / (b - a) * (W - 4 - X0); }, s = ln([a === 0 ? 18 : 4, 44], [W + 14, 44], { w: 3 }) + '<path d="M' + (W + 22) + ' 44l-11 -6v12z" fill="' + INK + '"/>', i, v, g = ghi === '*' ? null : (ghi || '').split(',').map(Number);
  for (i = 0; i <= n; i++) { v = Math.round((a + i * st) * 1000) / 1000; s += ln([x(v), 37], [x(v), 51], { w: v === 0 ? 3 : 2 }); if (!g || g.indexOf(v) >= 0) s += tx(x(v), 66, v >= 1000 && v % 1 === 0 && typeof N5 === 'function' ? N5(v) : am(v), { s: n > 13 && !g ? 13 : to && g && g.length < 3 ? 18 : 16, h: 0 }); }   /* từ lớp 3: số từ 1 000 viết cách nghìn */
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

/* ---------- hình học cơ bản và dữ liệu, xác suất (Toán 6 bài 32–43, 22/12/2026) ---------- */
var BLU = '#2f6fe4', CAM = '#e8710a', PHIA = { t: [0, -17], b: [0, 18], l: [-15, 0], r: [15, 0], tl: [-12, -14], tr: [12, -14], bl: [-12, 15], br: [12, 15] };
function rad(g) { return g * Math.PI / 180; }
function huong(O, g, R) { return [O[0] + R * Math.cos(rad(g)), O[1] - R * Math.sin(rad(g))]; }
/* điểm và đường: mp|rộng|cao|A:x:y:phía đặt tên,…|AB:a,C-D,E>F:x – AB là đường thẳng qua A, B (tên a), C-D đoạn thẳng, E>F:x tia gốc E đi qua F (tên đầu tia x); phía 0: điểm ẩn, chỉ để kẻ đường */
F.mp = function (w, h, D, L) {
  var Q = {}, s = '', i, a, b, u, p, q, v, k; w = +w; h = +h;
  (D || '').split(',').filter(Boolean).forEach(function (d) { d = d.split(':'); Q[d[0]] = [+d[1], +d[2], d[3] || 't']; });
  (L || '').split(',').filter(Boolean).forEach(function (l) {
    l = l.split(':'); k = l[0].length > 2 ? l[0].charAt(1) : ''; a = Q[l[0].charAt(0)]; b = Q[l[0].slice(-1)]; u = uni(sub(b, a));
    p = k ? a : add(a, u, -36); q = k === '-' ? b : add(b, u, 36); s += ln(p, q, { w: 3, c: k ? LINE : INK });
    if (l[1]) { v = [-u[1], u[0]]; if (v[1] > 0) v = [-v[0], -v[1]]; i = add(q, v, 13); i = add(i, u, -6); s += tx(i[0], i[1], l[1], { c: BLU, s: 18 }); }
  });
  Object.keys(Q).forEach(function (n) { var d = Q[n], o = PHIA[d[2]]; if (!o) return; s += dot(d, RED, 4.8) + tx(d[0] + o[0], d[1] + o[1], n, { s: 19 }); });
  return { w: w, h: h, s: s, m: Math.round(w * 1.15), a: 'các điểm ' + Object.keys(Q).filter(function (n) { return PHIA[Q[n][2]]; }).join(', ') + (L ? ' và các đường kẻ như hình' : '') };
};
/* các điểm trên một đường: dt|kiểu|A:0,M:3,B:8|A-M=3 cm;A-B=8 cm|x,y|A-M,M-B – kiểu d đường thẳng, t tia (gốc là điểm đầu), n đoạn thẳng; số đo ghi dưới; x,y tên hai đầu; cuối: các đoạn bằng nhau (cùng một vạch) */
F.dt = function (k, D, S, xy, V) {
  var P = {}, T = [], lo = 1e9, hi = -1e9, s = '', y = 40, tang = [], kd = k === 'n' ? 22 : k === 't' ? 22 : 58, W = 300 - kd - (k === 'n' ? 22 : 58), X;
  D.split(',').forEach(function (d) { d = d.split(':'); P[d[0]] = +d[1]; T.push(d[0]); lo = Math.min(lo, +d[1]); hi = Math.max(hi, +d[1]); });
  X = function (n) { return kd + (P[n] - lo) / (hi - lo) * W; }; xy = (xy || ',').split(',');
  s += ln([k === 'd' ? 8 : kd, y], [k === 'n' ? kd + W : 292, y], { w: 3.2, c: k === 'n' ? LINE : INK });
  if (xy[0]) s += tx(12, y - 15, xy[0], { c: BLU, s: 18 }); if (xy[1]) s += tx(290, y - 15, xy[1], { c: BLU, s: 18 });
  (V || '').split(',').filter(Boolean).forEach(function (v) { v = v.split('-'); s += vach([X(v[0]), y], [X(v[1]), y], 1); });
  T.forEach(function (n) { s += dot([X(n), y], RED, 5) + tx(X(n), y - 19, n, { s: 19 }); });
  (S || '').split(';').filter(Boolean).map(function (m) { var e = m.split('='), c = e[0].split('-'), a = X(c[0]), b = X(c[1]); return { a: Math.min(a, b), b: Math.max(a, b), t: e[1] }; }).sort(function (a, b) { return (a.b - a.a) - (b.b - b.a); }).forEach(function (m) {
    var i = 0; while (tang[i] && tang[i].some(function (o) { return m.a < o.b - 2 && o.a < m.b - 2; })) i++; (tang[i] = tang[i] || []).push(m); s += ngang(m.a, m.b, y + 18 + i * 34, m.t); });
  return { w: 300, h: y + 14 + (tang.length ? 6 + tang.length * 34 : 0), s: s, m: 370, a: (k === 'd' ? 'đường thẳng' : k === 't' ? 'tia' : 'đoạn thẳng') + ' có các điểm theo thứ tự ' + T.slice().sort(function (a, b) { return P[a] - P[b]; }).join(', ') + (S ? ', ' + S.replace(/-/g, '').replace(/=/g, ' dài ').replace(/;/g, ', ') : '') };
};
/* góc chung đỉnh: goc|O|x:0,y:50,z:120|xy=50°,yz=?|M:30:80,N:70:60 – tia Ox ở hướng 0 độ, quay ngược chiều kim đồng hồ; tên in hoa là điểm nằm trên tia; số đo r: dấu góc vuông, #: tô màu, .: chỉ vẽ cung; cuối: điểm:hướng:khoảng cách */
F.goc = function (O, T, C, D) {
  var R = 118, H = {}, s = '', nen = '', x0 = -20, x1 = 20, y0 = -20, y1 = 22, G = [0, 0], bo = function (p, m) { x0 = Math.min(x0, p[0] - m); x1 = Math.max(x1, p[0] + m); y0 = Math.min(y0, p[1] - m); y1 = Math.max(y1, p[1] + m); }, vt, tb = 0, n = 0;
  T.split(',').forEach(function (t) { t = t.split(':'); H[t[0]] = +t[1]; });
  (C || '').split(',').filter(Boolean).forEach(function (c, i) {
    c = c.split('='); var a = H[c[0].charAt(0)], b = H[c[0].charAt(1)], l = Math.min(a, b), m = Math.max(a, b), r = 30 + i % 3 * 13, p, q; if (m - l > 180) { p = l + 360; l = m; m = p; }
    if (c[1] === 'r') { nen += vg(huong(G, l, 40), G, huong(G, m, 40), 17, RED); return; }
    p = huong(G, l, c[1] === '#' ? 74 : r); q = huong(G, m, c[1] === '#' ? 74 : r);
    if (c[1] === '#') { nen = '<path d="M0 0L' + r1(p[0]) + ' ' + r1(p[1]) + 'A74 74 0 0 0 ' + r1(q[0]) + ' ' + r1(q[1]) + 'Z" fill="#ffe066" fill-opacity=".75"/>' + nen; return; }
    s += '<path d="M' + r1(p[0]) + ' ' + r1(p[1]) + 'A' + r + ' ' + r + ' 0 0 0 ' + r1(q[0]) + ' ' + r1(q[1]) + '" fill="none" stroke="' + OR + '" stroke-width="2.4"/>';
    if (c[1] !== '.') { vt = huong(G, (l + m) / 2, r + (m - l < 32 ? 34 : 20)); s += tx(vt[0], vt[1], c[1], { c: OR, s: 16 }); bo(vt, 14); }
  });
  Object.keys(H).forEach(function (t) { var e = huong(G, H[t], R), hoa = /[A-Z]/.test(t), p = huong(G, H[t], hoa ? 84 : R - 6), u = [-Math.sin(rad(H[t])), -Math.cos(rad(H[t]))], g = (H[t] % 360 + 360) % 360, f = g > 90 && g <= 270 ? -1 : 1; s += ln(G, e, { w: 3 }) + (hoa ? dot(p, RED, 4.5) : ''); vt = add(p, u, 15 * f); s += tx(vt[0], vt[1], t, { s: 19, c: hoa ? INK : BLU }); bo(e, 5); bo(vt, 11); if (H[t] < 200 && H[t] > -20) { tb += H[t]; n++; } });
  (D || '').split(',').filter(Boolean).forEach(function (d) { d = d.split(':'); var p = huong(G, +d[1], +d[2]); s += dot(p, RED, 4.6) + tx(p[0] + 12, p[1] - 12, d[0], { s: 18 }); bo(p, 20); });
  vt = huong(G, (n ? tb / n : 90) + 180, 18); s = nen + s + dot(G, RED, 4.8) + tx(vt[0], vt[1], O, { s: 19 }); bo(vt, 11);
  return { w: x1 - x0, h: y1 - y0, s: '<g transform="translate(' + r1(-x0) + ' ' + r1(-y0) + ')">' + s + '</g>', m: Math.min(360, Math.round((x1 - x0) * 1.15)), a: 'các tia chung gốc ' + O + ': ' + Object.keys(H).map(function (t) { return O + t; }).join(', ') };
};
/* thước đo góc: do|vạch tia thứ nhất|vạch tia thứ hai|tên hai tia x,y|tên đỉnh – vạch đọc theo vòng số trong (số 0 ở bên phải) */
F.do = function (a, b, ten, O) {
  var C = [184, 186], R = 168, s = '<path d="M' + (C[0] - R) + ' ' + C[1] + 'A' + R + ' ' + R + ' 0 0 1 ' + (C[0] + R) + ' ' + C[1] + 'V' + (C[1] + 9) + 'H' + (C[0] - R) + 'Z" fill="#fff9db" stroke="#98a5c7" stroke-width="2"/>', g, p, t = (ten || 'x,y').split(',');
  s += '<path d="M' + (C[0] - 64) + ' ' + C[1] + 'A64 64 0 0 1 ' + (C[0] + 64) + ' ' + C[1] + 'Z" fill="#fff" stroke="#d5def2" stroke-width="1.5"/>' + ln([C[0] - R, C[1]], [C[0] + R, C[1]], { w: 1.3, c: '#98a5c7' });
  [+a, +b].forEach(function (v, i) { var e = huong(C, v, 178), q = v % 180 ? huong(C, v, 188) : [e[0] - (v ? -4 : 4), e[1] + 22]; s += ln(C, e, { c: RED, w: 3 }) + tx(q[0], q[1], t[i], { c: RED, s: 19 }); });
  for (g = 0; g <= 180; g += 5) { s += ln(huong(C, g, R), huong(C, g, R - (g % 10 ? 7 : 12)), { w: g % 10 ? 1.1 : 1.8, cap: 'butt' }); if (g % 10 === 0) { p = huong(C, g, R - 23); s += tx(p[0], p[1] - (g % 180 ? 0 : 7), 180 - g, { s: 12.5, h: 3.5, c: MU }); p = huong(C, g, R - 45); s += tx(p[0], p[1] - (g % 180 ? 0 : 7), g, { s: 11.5, h: 3.5, c: BLU }); } }
  return { w: 368, h: 218, x: 0, s: '<g transform="translate(0 6)">' + s + dot(C, RED, 5) + tx(C[0], C[1] + 20, O || 'O', { s: 18, c: RED }) + '</g>', m: 440, a: 'thước đo góc, tâm đặt ở đỉnh ' + (O || 'O') };
};
/* đồng hồ kim: dh|giờ|phút */
F.dh = function (h, m) { h = +h; m = +(m || 0); var C = [80, 80], s = '<circle cx="80" cy="80" r="72" fill="#fff" stroke="' + INK + '" stroke-width="4"/>', i, p; for (i = 0; i < 60; i++) s += ln(huong(C, i * 6, 68), huong(C, i * 6, i % 5 ? 65 : 61), { w: i % 5 ? 1.2 : 2.6 }); for (i = 1; i <= 12; i++) { p = huong(C, 90 - 30 * i, 52); s += tx(p[0], p[1], i, { s: 14, h: 0 }); }
  return { w: 160, h: 160, s: s + ln(C, huong(C, 90 - 30 * h - m / 2, 26), { w: 6.5 }) + ln(C, huong(C, 90 - 6 * m, 42), { w: 3.6, c: BLU }) + dot(C, RED, 5.5), m: 190, a: 'đồng hồ kim' }; };
/* thước kẻ và đoạn thẳng: thuoc|A|2|B|7,5|10 – A ở vạch 2, B ở vạch 7,5, thước dài 10 cm */
F.thuoc = function (a, x, b, y, n) { n = +(n || 10); x = +String(x).replace(',', '.'); y = +String(y).replace(',', '.'); var k = 300 / n, X = function (v) { return 18 + v * k; }, s = '<rect x="8" y="48" width="320" height="54" rx="6" fill="#fff3bf" stroke="#98a5c7" stroke-width="2"/>', i; for (i = 0; i <= n * 10; i++) s += ln([X(i / 10), 48], [X(i / 10), i % 10 ? (i % 5 ? 56 : 61) : 66], { w: i % 10 ? 1 : 2, cap: 'butt' }); for (i = 0; i <= n; i++) s += tx(X(i), 78, i, { s: 15, h: 0 });
  return { w: 336, h: 106, s: s + ln([X(x), 34], [X(y), 34], { c: LINE, w: 4 }) + [x, y].map(function (v) { return ln([X(v), 34], [X(v), 48], { c: RED, w: 1.4, d: '3 3' }) + dot([X(v), 34], RED, 5); }).join('') + tx(X(x), 14, a, { s: 19 }) + tx(X(y), 14, b, { s: 19 }) + tx(24, 93, 'cm', { s: 11, h: 0, c: MU }), m: 400, a: 'đoạn thẳng ' + a + b + ' đặt cạnh thước, ' + a + ' ở vạch ' + am(x) + ', ' + b + ' ở vạch ' + am(y) }; };
/* biểu đồ cột: cot|tên biểu đồ|đơn vị|bước giữa hai vạch có số|Nam,Nữ|6A:18:22,6B:20:19|1 – một bộ số liệu thì để trống Nam,Nữ; giá trị ? là cột chưa biết; cuối: 1 ghi số trên cột */
F.cot = function (ten, dv, st, bo, D, ghi) {
  var B = (bo || '').split(',').filter(Boolean), R = D.split(',').map(function (r) { return r.split(':'); }), n = R[0].length - 1, mx = 0, s = '', y0, H = 170, i, g, W, bw = n > 1 ? 24 : 34, y, dg = [], cs = '', x0 = 46, dai = 0, hai = 1; st = +st;
  R.forEach(function (r) { r[0] = r[0].length > 5 && r[0].indexOf(' ') > 0 ? [r[0].slice(0, r[0].lastIndexOf(' ')), r[0].slice(r[0].lastIndexOf(' ') + 1)] : [r[0]]; hai = Math.max(hai, r[0].length); r[0].forEach(function (t) { dai = Math.max(dai, t.length); }); r.slice(1).forEach(function (v) { if (v !== '?') mx = Math.max(mx, +v); }); }); mx = Math.ceil(mx / st) * st; g = Math.max(n * bw + 24, Math.min(84, dai * 8.4 + 10)); W = Math.max(R.length * g + 10, 190);
  String(ten).split(' ').forEach(function (t) { if ((cs + ' ' + t).length > Math.max(24, (W + x0) / 8.4)) { dg.push(cs); cs = t; } else cs = cs ? cs + ' ' + t : t; }); dg.push(cs);
  dg.forEach(function (t, i) { s += tx((x0 + W) / 2 + 6, 12 + i * 20, t, { s: 16, h: 0 }); }); y0 = 18 + dg.length * 20;
  if (B.length > 1) { i = (x0 + W) / 2 + 6 - B.length * 42; B.forEach(function (b, j) { s += '<rect x="' + r1(i + j * 88) + '" y="' + (y0 - 4) + '" width="15" height="15" rx="3" fill="' + (j ? CAM : BLU) + '"/>' + tx(i + j * 88 + 21, y0 + 4, b, { a: 'start', s: 15, h: 0 }); }); y0 += 24; }
  s += tx(x0 - 4, y0 + 2, '(' + dv + ')', { s: 13, h: 0, c: MU, a: 'middle' }); y0 += 18; y = function (v) { return y0 + H - v / mx * H; };
  for (i = 0; i <= mx; i += st / 2) { var chan = Math.abs(i / st - Math.round(i / st)) < 1e-6; s += ln([x0, y(i)], [x0 + W, y(i)], { c: chan ? '#c3cde6' : '#e6ebf7', w: chan ? 1.4 : 1, cap: 'butt' }); if (chan) s += tx(x0 - 8, y(i), Math.round(i * 100) / 100, { a: 'end', s: 14, h: 0 }); }
  R.forEach(function (r, i) { var cx = x0 + (W - R.length * g) / 2 + (i + .5) * g; r.slice(1).forEach(function (v, j) { var x = cx - (n * (bw + 2) - 2) / 2 + j * (bw + 2), h = v === '?' ? H * .55 : +v / mx * H, k = Math.min(4, h);
      s += '<path d="M' + r1(x) + ' ' + r1(y0 + H) + 'v' + r1(-h + k) + 'q0 ' + -k + ' ' + k + ' ' + -k + 'h' + (bw - 2 * k) + 'q' + k + ' 0 ' + k + ' ' + k + 'v' + r1(h - k) + 'z" fill="' + (v === '?' ? '#fff' : j ? CAM : BLU) + '"' + (v === '?' ? ' stroke="' + MU + '" stroke-width="2" stroke-dasharray="5 4"' : '') + '/>'; if (v === '?') s += tx(x + bw / 2, y0 + H - h / 2, '?', { s: 22, c: RED, h: 0 }); else if (+ghi) s += tx(x + bw / 2, y0 + H - h - 10, am(v), { s: 14, h: 3 }); });
    r[0].forEach(function (t, j) { s += tx(cx, y0 + H + 15 + j * 17, t, { s: 14, h: 0 }); }); });
  s += ln([x0, y0 - 6], [x0, y0 + H], { w: 2.4 }) + ln([x0, y0 + H], [x0 + W + 4, y0 + H], { w: 2.4 });
  return { w: x0 + W + 12, h: y0 + H + 13 + hai * 17, s: s, m: Math.min(460, Math.round((x0 + W + 12) * 1.25)), a: 'biểu đồ cột ' + (n > 1 ? 'kép ' : '') + ten };
};
/* biểu đồ tranh: tranh|tên|📚|ghi chú|6A:3,6B:2.5 – nửa biểu tượng: .5 */
F.tranh = function (ten, bt, chu, D) { var R = D.split(','), s = tx(150, 12, ten, { s: 16, h: 0 }), y = 28; R.forEach(function (r, i) { r = r.split(':'); var k, v = +r[1], hinh = ''; for (k = 0; k < Math.ceil(v); k++) { var nua = v - k < 1; hinh += '<svg x="' + (92 + k * 29) + '" y="' + (y + i * 34 + 3) + '" width="' + (nua ? 14 : 28) + '" height="28" style="overflow:hidden"><text x="14" y="15" dy=".35em" text-anchor="middle" font-size="22">' + bt + '</text></svg>'; } s += '<rect x="6" y="' + (y + i * 34) + '" width="288" height="34" fill="' + (i % 2 ? '#fff' : '#f3f7ff') + '" stroke="#c3cde6" stroke-width="1.2"/>' + tx(14, y + i * 34 + 17, r[0], { a: 'start', s: 15, h: 0 }) + hinh; });
  y += R.length * 34; return { w: 300, h: y + 30, s: s + ln([86, 28], [86, y], { c: '#c3cde6', w: 1.2 }) + tx(150, y + 17, chu, { s: 15, h: 0, c: OR }), m: 390, a: 'biểu đồ tranh: ' + ten + '. ' + chu }; };
/* bảng kiểm đếm: kd|Cam:7,Xoài:12 – cứ 5 thành một nhóm gạch chéo */
F.kd = function (D) { var R = D.split(','), s = ''; R.forEach(function (r, i) { r = r.split(':'); var y = 4 + i * 38, x = 104, k; s += '<rect x="6" y="' + y + '" width="288" height="38" fill="' + (i % 2 ? '#fff' : '#f3f7ff') + '" stroke="#c3cde6" stroke-width="1.2"/>' + tx(14, y + 19, r[0], { a: 'start', s: 15, h: 0 }); for (k = 0; k < +r[1]; k++) { if (k % 5 === 4) { s += ln([x - 38, y + 29], [x - 2, y + 9], { w: 2.6, c: RED }); x += 12; } else { s += ln([x, y + 8], [x, y + 30], { w: 2.6 }); x += 9; } } });
  return { w: 300, h: 8 + R.length * 38, s: s + ln([90, 4], [90, 4 + R.length * 38], { c: '#c3cde6', w: 1.2 }), m: 380, a: 'bảng kiểm đếm bằng vạch, mỗi nhóm gạch chéo là 5' }; };
/* vòng quay chia đều: vq|d,x,v,x,d,x|1 – màu từng phần, cuối 1: ghi số từ 1 */
var MAU = { d: ['#ff6b6b', 'đỏ'], x: ['#4c8dff', 'xanh'], v: ['#ffd43b', 'vàng'], l: ['#51cf66', 'xanh lá'], t: ['#ffffff', 'trắng'], p: ['#cc5de8', 'tím'] };
F.vq = function (L, so) { L = L.split(','); var n = L.length, C = [84, 96], R = 74, s = '', i, a, b, p; for (i = 0; i < n; i++) { a = huong(C, 90 - (i - .5) * 360 / n, R); b = huong(C, 90 - (i + .5) * 360 / n, R); s += '<path d="M' + C.join(' ') + 'L' + r1(a[0]) + ' ' + r1(a[1]) + 'A' + R + ' ' + R + ' 0 0 1 ' + r1(b[0]) + ' ' + r1(b[1]) + 'Z" fill="' + MAU[L[i]][0] + '" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>'; if (+so) { p = huong(C, 90 - i * 360 / n, 44); s += tx(p[0], p[1], i + 1, { s: 19 }); } }
  return { w: 168, h: 176, s: s + '<path d="M84 30l-10 -26h20z" fill="' + INK + '"/>' + dot(C, INK, 7), m: 215, a: 'vòng quay chia ' + n + ' phần bằng nhau, các màu: ' + L.map(function (c) { return MAU[c][1]; }).join(', ') }; };
/* hộp bóng: hop|d:3,x:2 (theo màu) hoặc hop|1,2,3,4 (bóng ghi số) */
F.hop = function (L) { var B = [], s = '', m = 6, r, c; L.split(',').forEach(function (x) { x = x.split(':'); if (x.length > 1) for (var i = 0; i < +x[1]; i++) B.push([MAU[x[0]][0], '', i * 7 + x[0].charCodeAt(0)]); else B.push(['#fff3bf', x[0], 0]); }); if (B.some(function (b) { return b[2]; })) B.sort(function (a, b) { return a[2] % 5 - b[2] % 5; });
  r = Math.ceil(B.length / m); c = Math.min(m, B.length); B.forEach(function (b, i) { var x = 34 + (i % m) * 38, y = 30 + Math.floor(i / m) * 38; s += '<circle cx="' + x + '" cy="' + y + '" r="16" fill="' + b[0] + '" stroke="' + INK + '" stroke-width="2.4"/>' + (b[1] ? tx(x, y, b[1], { s: 17, h: 0 }) : ''); });
  return { w: 30 + c * 38, h: 22 + r * 38, s: '<path d="M10 4V' + (r * 38 + 16) + 'H' + (20 + c * 38) + 'V4" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>' + s, m: Math.round((30 + c * 38) * 1.2), a: 'hộp có ' + B.length + ' quả bóng: ' + L.split(',').map(function (x) { x = x.split(':'); return x.length > 1 ? x[1] + ' ' + MAU[x[0]][1] : 'số ' + x[0]; }).join(', ') }; };
/* mặt xúc xắc: xx|3,5 */
F.xx = function (L) { L = L.split(','); var K = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }; return { w: L.length * 76 + 8, h: 80, s: L.map(function (v, i) { return '<rect x="' + (8 + i * 76) + '" y="8" width="64" height="64" rx="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' + K[v].map(function (p) { return dot([40 + i * 76 + p[0] * 17, 40 + p[1] * 17], v === '1' ? RED : INK, 6); }).join(''); }).join(''), a: 'xúc xắc ' + L.join(' chấm và ') + ' chấm' }; };

/* ---------- hình học lớp 5, lớp 7 (23/12/2026) ---------- */
/* hình tổng quát (khung tự vừa hình và chữ): hh|A:x:y:phía,…|ABC*;AB;CD-;EF>:x;GH~:a;AB=5 cm|AB1,DE1,BC2|BAC=60°;ABC=r;ACB=1|x:y:chữ;…
   điểm: phía như mp, thêm dấu . thì chấm điểm (M:10:20:t.), phía 0: điểm ẩn · nét: ABC* miền tô màu (từ 3 điểm), AB đoạn thẳng, CD- nét đứt, EF> tia (:tên tia), GH~ đường thẳng kéo dài hai đầu (:tên), = số đo ghi cạnh đoạn, * không kẻ mà chỉ ghi số đo thì AB_=5 cm
   vạch: AB1 một vạch, BC2 hai vạch · góc (đỉnh là chữ giữa): số đo hoặc ?, r góc vuông, 1 đến 3: số cung, # tô màu */
F.hh = function (D, L, V, G, T) {
  var Q = {}, s = '', nen = '', S = '', n = 0, g0 = [0, 0], ten = [], X0 = 1e9, X1 = -1e9, Y0 = 1e9, Y1 = -1e9;
  function bo(x, y, a, b) { X0 = Math.min(X0, x - a); X1 = Math.max(X1, x + (b == null ? a : b)); Y0 = Math.min(Y0, y - 12); Y1 = Math.max(Y1, y + 12); }
  function chu(x, y, t, o) { var k = String(t).replace(/&[a-z]+;/g, 'x').length * (o.s || 17) * .56 + 4; if (o.a === 'start') bo(x, y, 2, k); else if (o.a === 'end') bo(x, y, k, 2); else bo(x, y, k / 2); return tx(x, y, t, o); }
  (D || '').split(',').filter(Boolean).forEach(function (d) { d = d.split(':'); var p = d[3] || 't'; Q[d[0]] = [+d[1], +d[2], p.replace('.', ''), /\./.test(p)]; if (p.charAt(0) !== '0') bo(+d[1], +d[2], 4); if (p.charAt(0) !== '0') { g0 = add(g0, [+d[1], +d[2]]); n++; ten.push(d[0]); } });
  g0 = [g0[0] / (n || 1), g0[1] / (n || 1)];
  (L || '').split(';').filter(Boolean).forEach(function (l) {
    var m = /^([A-Za-z]+)([*>~_-]?)(?::([^=]+))?(?:=(.+))?$/.exec(l); if (!m) return; var P = m[1].split('').map(function (c) { return Q[c]; }), a = P[0], b = P[1], u, p, q, v, c;
    if (m[2] === '*') { nen += poly(P); P.forEach(function (p) { bo(p[0], p[1], 4); }); return; }
    u = uni(sub(b, a)); p = m[2] === '~' ? add(a, u, -34) : a; q = m[2] === '~' || m[2] === '>' ? add(b, u, 34) : b;
    bo(p[0], p[1], 4); bo(q[0], q[1], 4); if (m[2] !== '_') s += ln(p, q, { w: m[2] === '-' ? 2.4 : 3, d: m[2] === '-' ? 1 : 0, c: m[2] === '-' ? MU : INK });
    if (m[3]) { v = [-u[1], u[0]]; if (v[1] > 0) v = [-v[0], -v[1]]; c = add(add(q, v, 13), u, -8); S += chu(c[0], c[1], m[3], { c: BLU, s: 18 }); }
    if (m[4]) { v = [-u[1], u[0]]; c = mid(a, b); if ((c[0] + v[0] - g0[0]) * v[0] + (c[1] + v[1] - g0[1]) * v[1] < 0) v = [-v[0], -v[1]]; c = add(c, v, Math.abs(v[0]) > .45 ? 9 : 16); S += chu(c[0], c[1], m[4], { c: BLU, s: 16, a: v[0] > .45 ? 'start' : v[0] < -.45 ? 'end' : 'middle' }); }
  });
  (V || '').split(',').filter(Boolean).forEach(function (v) { s += vach(Q[v.charAt(0)], Q[v.charAt(1)], +v.charAt(2) || 1); });
  (G || '').split(';').filter(Boolean).forEach(function (g) {
    g = g.split('='); var A = Q[g[0].charAt(0)], O = Q[g[0].charAt(1)], B = Q[g[0].charAt(2)], u = uni(sub(A, O)), v = uni(sub(B, O)), x = g[1], to = x.charAt(0) === '#', k, r, goc, sw, p, q, c;
    if (x === 'r') { s += vg(A, O, B, 13, RED); return; } if (to) x = x.slice(1);
    goc = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) * 180 / Math.PI; sw = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0; r = goc < 32 ? 36 : goc < 55 ? 28 : 21; k = /^[123]$/.test(x) ? +x : 1;
    if (to) { p = add(O, u, r + 6); q = add(O, v, r + 6); nen += '<path d="M' + r1(O[0]) + ' ' + r1(O[1]) + 'L' + r1(p[0]) + ' ' + r1(p[1]) + 'A' + (r + 6) + ' ' + (r + 6) + ' 0 0 ' + sw + ' ' + r1(q[0]) + ' ' + r1(q[1]) + 'Z" fill="#ffe066" fill-opacity=".8"/>'; }
    for (var i = 0; i < k; i++) { p = add(O, u, r + i * 5); q = add(O, v, r + i * 5); s += '<path d="M' + r1(p[0]) + ' ' + r1(p[1]) + 'A' + (r + i * 5) + ' ' + (r + i * 5) + ' 0 0 ' + sw + ' ' + r1(q[0]) + ' ' + r1(q[1]) + '" fill="none" stroke="' + OR + '" stroke-width="2.4"/>'; }
    if (/^[123]$/.test(x) || !x) return; c = goc > 174 ? [u[1], -u[0]] : uni(add(u, v)); if (goc > 174 && sw) c = [-c[0], -c[1]]; c = add(O, c, r + (goc < 32 ? 24 : 17)); S += chu(c[0], c[1], x, { c: OR, s: 15.5 });
  });
  Object.keys(Q).forEach(function (k) { var d = Q[k], o = PHIA[d[2]]; if (!o) return; if (d[3]) S += dot(d, RED, 4.4); S += chu(d[0] + o[0], d[1] + o[1], k, { s: 19 }); });
  (T || '').split(';').filter(Boolean).forEach(function (t) { t = t.split(':'); S += chu(+t[0], +t[1], t[2], { s: 16, c: t[3] === 'x' ? BLU : INK }); });
  return { w: X1 - X0 + 4, h: Y1 - Y0, s: '<g transform="translate(' + r1(2 - X0) + ' ' + r1(-Y0) + ')">' + nen + s + S + '</g>', m: Math.min(400, Math.round((X1 - X0) * 1.15)), a: 'hình có các điểm ' + ten.join(', ') + ((G || '').replace(/=r/g, ' vuông').replace(/=#?[123]?(?=;|$)/g, '').replace(/=/g, ' bằng ').replace(/;/g, ', ') ? '; góc ' + (G || '').replace(/=r/g, ' vuông').replace(/=#?[123](?=;|$)/g, '').replace(/=/g, ' bằng ').replace(/;/g, ', ') : '') };
};
/* hình hộp chữ nhật, hình lập phương: hhcn|dài|rộng|cao|đơn vị|chữ thay số (a,b,c) */
F.hhcn = function (a, b, c, u, chu) {
  a = +a; b = +b; c = +c; var mx = Math.max(a, b * .8, c), k = 130 / mx, W = Math.max(52, a * k), H = Math.max(46, c * k), d = Math.max(26, Math.min(64, b * k * .5)), dy = d * .62, x = 56, y = 12 + dy, C = (chu || '').split(','), n = function (i, v) { return C[i] || sd(v, u); };
  var A = [x, y + H], B = [x + W, y + H], E = [x + W + d, y + H - dy], K = [x + d, y + H - dy], A1 = [x, y], B1 = [x + W, y], E1 = [x + W + d, y - dy], K1 = [x + d, y - dy];
  var s = poly([A, B, B1, A1]) + poly([B, E, E1, B1], { f: '#cfe0ff' }) + poly([A1, B1, E1, K1], { f: '#f5f9ff' }) + ln(A, K, { d: 1, w: 2, c: MU }) + ln(K, E, { d: 1, w: 2, c: MU }) + ln(K, K1, { d: 1, w: 2, c: MU });
  s += tx(x + W / 2, y + H + 18, n(0, a), { c: BLU, s: 16 }) + tx(x + W + d / 2 + 8, y + H - dy / 2 + 10, n(1, b), { c: BLU, s: 16, a: 'start' }) + tx(x - 8, y + H / 2, n(2, c), { c: BLU, s: 16, a: 'end' });
  return { w: x + W + d + 58, h: y + H + 32, s: s, a: 'hình hộp chữ nhật dài ' + n(0, a) + ', rộng ' + n(1, b) + ', cao ' + n(2, c) };
};
/* hình lăng trụ đứng: lt|3|cạnh trước|cạnh phải|cạnh trái|cao|v: đáy vuông ở góc trái sau · lt|4|đáy lớn|đáy nhỏ|chiều cao đáy|cao (đáy hình thang) – các nhãn là chữ ghi sẵn, trống thì không ghi */
F.lt = function (k, n1, n2, n3, n4, v) {
  v = +v; var x = 62, W = 150, H = 96, y = 56, s, A, B, C, D, up = function (p) { return [p[0], p[1] - H]; }, dd = { d: 1, w: 2, c: MU };
  if (k === '3') { A = [x, y + H]; B = [x + W, y + H - 6]; C = v ? [x + 6, y + H - 48] : [x + 74, y + H - 48]; A[1] += 8;
    s = poly([A, B, up(B), up(A)]) + poly([up(A), up(B), up(C)], { f: '#f5f9ff' }) + ln(A, C, dd) + ln(C, B, dd) + ln(C, up(C), dd);
    if (v) s += vg(up(A), up(C), up(B), 9, RED);
    s += tx(x + W / 2, y + H + 20, n1 || '', { c: BLU, s: 16 }) + tx(mid(up(C), up(B))[0] + 6, mid(up(C), up(B))[1] - 12, n2 || '', { c: BLU, s: 16, a: 'start' }) + tx(mid(up(A), up(C))[0] - 8, mid(up(A), up(C))[1] - 8, n3 || '', { c: BLU, s: 16, a: 'end' }) + tx(x + W + 9, y + H / 2 - 4, n4 || '', { c: BLU, s: 16, a: 'start' });
    return { w: x + W + 66, h: y + H + 36, s: s, a: 'hình lăng trụ đứng tam giác, các số đo: ' + [n1, n2, n3, n4].filter(Boolean).join(', ') }; }
  y += 10; A = [x, y + H + 6]; B = [x + W, y + H + 6]; C = [x + W - 26, y + H - 40]; D = [x + 34, y + H - 40];
  s = poly([A, B, up(B), up(A)]) + poly([up(A), up(B), up(C), up(D)], { f: '#f5f9ff' }) + ln(A, D, dd) + ln(D, C, dd) + ln(C, B, dd) + ln(D, up(D), dd) + ln(C, up(C), dd);
  s += tx(x + W / 2, y + H + 23, n1 || '', { c: BLU, s: 16 }) + tx((D[0] + C[0]) / 2, D[1] - H - 14, n2 || '', { c: BLU, s: 16 }) + tx(x + W + 9, y + H / 2 + 4, n4 || '', { c: BLU, s: 16, a: 'start' });
  if (n3) s += ln(up(D), [D[0], A[1] - H], { d: 1, w: 2, c: RED }) + tx(D[0] + 7, D[1] - H + 24, n3, { c: RED, s: 15, a: 'start' });
  return { w: x + W + 66, h: y + H + 38, s: s, a: 'hình lăng trụ đứng tứ giác, đáy hình thang, các số đo: ' + [n1, n2, n3, n4].filter(Boolean).join(', ') };
};
/* ---------- hình học lớp 5 (23/12/2026) ---------- */
function so1(x, m) { x = parseFloat(x); return x > 0 ? x : m; }   /* số đo ghi "?" thì lấy cỡ hình mặc định */
/* tam giác có đáy và chiều cao: tgd|đáy|cao|đơn vị|kiểu (0 đường cao ở trong, 1 tam giác vuông, 2 đường cao ở ngoài) */
F.tgd = function (a, h, u, kieu) { kieu = +kieu || 0; var r = Math.max(.4, Math.min(.85, so1(h, 6) / so1(a, 10))), W = 200, H = W * r, x = 16, y = 12, B = [x, y + H], C = [x + W, y + H], fx = kieu === 1 ? 0 : kieu === 2 ? -.18 : .36, A, E;
  if (kieu === 2) { x = 60; B[0] += 44; C[0] += 44; } A = [x + W * fx, y]; E = [A[0], y + H];
  return { w: W + (kieu === 2 ? 124 : kieu === 1 ? 80 : 32), h: H + 50, x: kieu ? -48 : 0, s: poly([A, B, C]) + (kieu === 2 ? ln(E, B, { d: 1, w: 2, c: MU }) : '') + (kieu === 1 ? '' : ln(A, E, { d: 1, c: RED })) + vg(A, E, C, 12, RED) + tx(kieu ? E[0] - 9 : E[0] + 8, y + H * .56, sd(h, u), { c: RED, a: kieu ? 'end' : 'start' }) + ngang(B[0], C[0], y + H + 13, sd(a, u)), a: (kieu === 1 ? 'tam giác vuông, hai cạnh góc vuông ' : 'tam giác có đáy ') + sd(a, u) + (kieu === 1 ? ' và ' : ', chiều cao ') + sd(h, u) }; };
/* hình thang vuông: thangv|đáy lớn|đáy bé|chiều cao|đơn vị */
F.thangv = function (a, b, h, u) { var W = 190, k = W / so1(a, 10), H = Math.max(70, Math.min(140, so1(h, 6) * k)), t = Math.max(60, Math.min(W - 30, so1(b, 6) * k)), x = 62, y = 30;
  return { w: x + W + 16, h: H + 72, s: poly([[x, y], [x + t, y], [x + W, y + H], [x, y + H]]) + vg([x, y], [x, y + H], [x + W, y + H], 12, RED) + vg([x + t, y], [x, y], [x, y + H], 12, RED) + tx(x + t / 2, 13, sd(b, u), { c: OR }) + tx(x - 8, y + H / 2, sd(h, u), { c: RED, a: 'end' }) + ngang(x, x + W, y + H + 12, sd(a, u)), a: 'hình thang vuông có hai đáy ' + sd(a, u) + ' và ' + sd(b, u) + ', chiều cao ' + sd(h, u) }; };
/* hình tròn: tron|kiểu|số thứ nhất|số thứ hai|đơn vị · kiểu: p các điểm và đoạn thẳng (tron|p|A:20,B:200|AB;OA: tên điểm và hướng tính bằng độ), r bán kính, d đường kính, nua nửa hình tròn (đường kính), vk vành khuyên (bán kính lớn, bán kính nhỏ), vu hình tròn nằm vừa trong hình vuông (cạnh), san hình chữ nhật có hai nửa hình tròn ở hai đầu (dài, rộng của hình chữ nhật) */
F.tron = function (k, a, b, u) {
  var C = [90, 88], R = 78, vong = function (c, r, f) { return '<circle cx="' + r1(c[0]) + '" cy="' + r1(c[1]) + '" r="' + r1(r) + '" fill="' + f + '" stroke="' + INK + '" stroke-width="3"/>'; }, tam = dot(C, RED, 4) + tx(C[0] - 10, C[1] - 12, 'O', { c: INK, s: 16 });
  if (k === 'r') return { w: 180, h: 176, s: vong(C, R, FILL) + ln(C, [C[0] + R, C[1]], { c: RED, w: 3 }) + tam + tx(C[0] + R / 2 + 3, C[1] + 16, sd(a, u), { c: RED, s: 16 }), a: 'hình tròn tâm O, bán kính ' + sd(a, u) };
  if (k === 'p') { var P = { O: C }, sp = vong(C, R, FILL); String(a).split(',').forEach(function (x) { x = x.split(':'); P[x[0]] = huong(C, +x[1], R); }); String(b).split(';').forEach(function (x) { sp += ln(P[x.charAt(0)], P[x.charAt(1)], { w: 3, c: LINE }); }); String(a).split(',').forEach(function (x) { x = x.split(':'); var q = huong(C, +x[1], R + 17); sp += dot(P[x[0]], INK, 4) + tx(q[0], q[1], x[0], { s: 17 }); }); return { w: 212, h: 212, s: '<g transform="translate(16 18)">' + sp + dot(C, RED, 4) + tx(C[0] - 11, C[1] - 12, 'O', { c: INK, s: 16 }) + '</g>', a: 'hình tròn tâm O và các đoạn thẳng ' + String(b).replace(/;/g, ', ') }; }
  if (k === 'd') return { w: 180, h: 176, s: vong(C, R, FILL) + ln([C[0] - R, C[1]], [C[0] + R, C[1]], { c: RED, w: 3 }) + tam + tx(C[0] + 6, C[1] + 17, sd(a, u), { c: RED, s: 16 }), a: 'hình tròn tâm O, đường kính ' + sd(a, u) };
  if (k === 'nua') return { w: 206, h: 132, s: '<path d="M13 98A90 90 0 0 1 193 98Z" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' + ngang(13, 193, 110, sd(a, u)), a: 'nửa hình tròn đường kính ' + sd(a, u) };
  if (k === 'vk') { var r = R * Math.max(.38, Math.min(.72, so1(b, 1) / so1(a, 2))), g = [C[0] + R * Math.cos(-.9), C[1] + R * Math.sin(-.9)]; return { w: 262, h: 176, s: vong(C, R, '#ffe8cc') + vong(C, r, '#fff') + ln(C, [C[0] + r, C[1]], { c: RED, w: 3 }) + ln(C, g, { c: LINE, w: 3 }) + dot(C, RED, 4) + tx(C[0] + r / 2, C[1] + 15, sd(b, u), { c: RED, s: 15 }) + tx(g[0] + 9, g[1] - 4, sd(a, u), { c: LINE, s: 16, a: 'start' }), a: 'hai hình tròn cùng tâm, bán kính ' + sd(a, u) + ' và ' + sd(b, u) }; }
  if (k === 'vu') return { w: 200, h: 206, s: poly([[12, 8], [172, 8], [172, 168], [12, 168]], { f: '#ffe8cc' }) + vong([92, 88], 80, '#fff') + ngang(12, 172, 180, sd(a, u)), a: 'hình tròn nằm vừa trong hình vuông cạnh ' + sd(a, u) };
  var W = 150, H = Math.max(74, Math.min(120, W * so1(b, 1) / so1(a, 2))), x = 14 + H / 2, y = 10, q = r1(H / 2);
  return { w: W + H + 100, h: H + 56, s: '<path d="M' + r1(x) + ' ' + y + 'H' + r1(x + W) + 'A' + q + ' ' + q + ' 0 0 1 ' + r1(x + W) + ' ' + r1(y + H) + 'H' + r1(x) + 'A' + q + ' ' + q + ' 0 0 1 ' + r1(x) + ' ' + y + 'Z" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/>' + ln([x, y], [x, y + H], { d: 1, w: 2, c: MU }) + ln([x + W, y], [x + W, y + H], { d: 1, w: 2, c: MU }) + ngang(x, x + W, y + H + 12, sd(a, u)) + doc(x + W + H / 2 + 14, y, y + H, sd(b, u)), a: 'hình gồm hình chữ nhật dài ' + sd(a, u) + ', rộng ' + sd(b, u) + ' và hai nửa hình tròn ở hai đầu' };
};
/* hình trụ: tru|bán kính đáy|chiều cao|đơn vị (trống số đo thì không ghi) */
F.tru = function (r, h, u) { var x = 20, W = 120, H = 112, y = 26, m = x + W / 2, e = 20;
  return { w: 230, h: H + 58, s: '<path d="M' + x + ' ' + y + 'V' + (y + H) + 'A' + W / 2 + ' ' + e + ' 0 0 0 ' + (x + W) + ' ' + (y + H) + 'V' + y + '" fill="' + FILL + '" stroke="' + INK + '" stroke-width="3"/><path d="M' + x + ' ' + (y + H) + 'A' + W / 2 + ' ' + e + ' 0 0 1 ' + (x + W) + ' ' + (y + H) + '" fill="none" stroke="' + MU + '" stroke-width="2" stroke-dasharray="7 6"/><ellipse cx="' + m + '" cy="' + y + '" rx="' + W / 2 + '" ry="' + e + '" fill="#f5f9ff" stroke="' + INK + '" stroke-width="3"/>' + (r ? ln([m, y], [x + W, y], { c: RED, w: 3 }) + dot([m, y], RED, 3.5) + tx(m - 30, y, sd(r, u), { c: RED, s: 15, h: 0 }) : '') + (h ? doc(x + W + 14, y, y + H, sd(h, u)) : ''), a: 'hình trụ' + (r ? ', bán kính đáy ' + sd(r, u) : '') + (h ? ', chiều cao ' + sd(h, u) : '') }; };
/* mảnh giấy khai triển ghép bằng các ô vuông: kt|hàng/hàng (. trống, x ô vuông, a–d ô trắng viền đỏ để chọn, ký tự khác thì ghi vào ô) */
F.kt = function (L) { L = L.split('/'); var a = 40, n = Math.max.apply(null, L.map(function (r) { return r.length; })), s = '';
  L.forEach(function (r, i) { r.split('').forEach(function (c, j) { if (c === '.') return; s += poly([[4 + j * a, 4 + i * a], [4 + j * a + a, 4 + i * a], [4 + j * a + a, 4 + i * a + a], [4 + j * a, 4 + i * a + a]], /[a-d]/.test(c) ? { f: '#fff', w: 2, c: RED } : { f: '#fff3bf', w: 2.5 }) + (c === 'x' ? '' : tx(4 + j * a + a / 2, 4 + i * a + a / 2, c.toUpperCase(), { h: 0, c: /[a-d]/.test(c) ? RED : INK })); }); });
  return { w: n * a + 8, h: L.length * a + 8, s: s, m: Math.min(230, n * a + 8), a: 'mảnh giấy ghép bằng các ô vuông bằng nhau, ' + L.length + ' hàng' }; };
/* khối xếp bằng các hình lập phương nhỏ: kh|hàng sau cùng/…/hàng trước (mỗi chữ số là số khối chồng ở ô đó) */
F.kh = function (L) { L = L.split('/').map(function (r) { return r.split('').map(Number); }); var a = 34, dx = 16, dy = 12, n = L.length, m = Math.max.apply(null, L.map(function (r) { return r.length; })), z = Math.max.apply(null, L.map(function (r) { return Math.max.apply(null, r); })), s = '', T = 0, w = { w: 1.8 };
  L.forEach(function (r, i) { var ox = 4 + (n - 1 - i) * dx, oy = 4 + z * a + dy + i * dy; for (var k = 0; k < z; k++) r.forEach(function (h, j) { if (h <= k) return; T++; var x = ox + j * a, y = oy - k * a, P = [x, y], Q = [x + a, y], M = [x + a, y - a], N = [x, y - a], t = [dx, -dy]; s += poly([P, Q, M, N], { f: '#a5d8ff', w: w.w }) + poly([N, M, add(M, t), add(N, t)], { f: '#e7f5ff', w: w.w }) + poly([Q, add(Q, t), add(M, t), M], { f: '#74c0fc', w: w.w }); }); });
  return { w: m * a + n * dx + 8, h: z * a + n * dy + 10, s: s, m: Math.min(300, Math.round((m * a + n * dx + 8) * 1.3)), a: 'khối xếp bằng các hình lập phương nhỏ, ' + n + ' hàng, cao nhất ' + z + ' tầng' }; };
/* biểu đồ hình quạt tròn: quat|Tên:số phần trăm,… (thêm :? thì ghi dấu hỏi thay số) */
F.quat = function (D) { var C = [92, 92], R = 84, M = ['#74c0fc', '#ffc078', '#8ce99a', '#faa2c1', '#ffe066', '#d0bfff'], g = 90, s = '', cu = '', P = D.split(',').map(function (d) { return d.split(':'); }), dai = 0;
  P.forEach(function (p, i) { var v = +p[1], g1 = g - v * 3.6, a = huong(C, g, R), b = huong(C, g1, R), t = huong(C, (g + g1) / 2, R * (v < 12 ? .74 : .6)), nh = p[2] ? '?' : String(p[1]).replace('.', ',') + '%'; s += v >= 100 ? '<circle cx="92" cy="92" r="84" fill="' + M[i] + '" stroke="#fff" stroke-width="2"/>' : '<path d="M92 92L' + r1(a[0]) + ' ' + r1(a[1]) + 'A84 84 0 ' + (v > 50 ? 1 : 0) + ' 1 ' + r1(b[0]) + ' ' + r1(b[1]) + 'Z" fill="' + M[i] + '" stroke="#fff" stroke-width="2.5"/>'; cu += tx(t[0], t[1], nh, { s: v < 8 ? 12 : 15, h: 0 }); g = g1;
    cu += '<rect x="194" y="' + (92 - P.length * 13 + i * 26) + '" width="17" height="17" rx="4" fill="' + M[i] + '"/>' + tx(218, 92 - P.length * 13 + i * 26 + 9, p[0], { a: 'start', s: 15, h: 0 }); dai = Math.max(dai, p[0].length); });
  return { w: 226 + dai * 8.6, h: 184, s: s + cu, m: Math.min(400, Math.round((226 + dai * 8.6) * 1.1)), a: 'biểu đồ hình quạt tròn: ' + P.map(function (p) { return p[0] + (p[2] ? ' chưa biết' : ' ' + String(p[1]).replace('.', ',') + ' phần trăm'); }).join(', ') }; };
/* sơ đồ đoạn thẳng: sd|Tên:số phần:chữ ghi trên đoạn,…|chữ ghi tổng|chữ ghi hiệu (giữa hàng 1 và hàng 2) */
F.sd = function (D, tong, hieu) { var R = D.split(',').map(function (d) { return d.split(':'); }), mx = Math.max.apply(null, R.map(function (r) { return +r[1]; })), u = Math.max(17, Math.min(44, 216 / mx)), x0 = 10 + Math.max.apply(null, R.map(function (r) { return r[0].length; })) * 8.8, s = '', H = 50, X = x0 + mx * u;
  R.forEach(function (r, i) { var y = 30 + i * H, k = +r[1], j; s += tx(4, y, r[0], { a: 'start', s: 16 }) + ln([x0, y], [x0 + k * u, y], { w: 4, c: LINE }); for (j = 0; j <= k; j++) s += ln([x0 + j * u, y - 8], [x0 + j * u, y + 8], { w: 2.5, c: LINE }); if (r[2]) s += tx(x0 + k * u / 2, y - 18, r[2], { c: OR, s: 15 }); });
  if (hieu) { var a = Math.min(+R[0][1], +R[1][1]), b = Math.max(+R[0][1], +R[1][1]), i = +R[0][1] < +R[1][1] ? 0 : 1, y = 30 + i * H; s += ln([x0 + a * u + 3, y], [x0 + b * u, y], { d: 1, w: 2, c: RED }) + ln([x0 + b * u, y - 8], [x0 + b * u, y + 8], { w: 2, c: RED }) + tx(x0 + (a + b) / 2 * u, y - 17, hieu, { c: RED, s: 15 }); }
  if (tong) { var y1 = 22, y2 = 38 + (R.length - 1) * H, m = (y1 + y2) / 2, q = X + 12; s += '<path d="M' + r1(q) + ' ' + y1 + 'q9 0 9 9V' + (m - 8) + 'q0 8 8 8q-8 0 -8 8V' + (y2 - 9) + 'q0 9 -9 9" fill="none" stroke="' + OR + '" stroke-width="2.4"/>' + tx(q + 22, m, tong, { a: 'start', c: OR }); }
  return { w: X + (tong ? 42 + tong.length * 9.6 : 22), h: 24 + R.length * H, s: s, a: 'sơ đồ đoạn thẳng: ' + R.map(function (r) { return r[0] + ' ' + r[1] + ' phần'; }).join(', ') + (tong ? '; tổng ' + tong : '') + (hieu ? '; hiệu ' + hieu : '') }; };
function am(x) { return String(x).replace('-', '−').replace('.', ','); }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
function svg(ma) {
  var a = String(ma).split('|'), f = F[a[0]], r; if (!f) return '';
  try { r = f.apply(null, a.slice(1)); } catch (e) { console.warn('Không vẽ được hình', ma, e); return ''; }
  if (r.t) { css(); return '<span role="img" aria-label="' + esc('Hình vẽ: ' + r.a) + '">' + r.t + '</span>'; }
  return '<svg viewBox="' + r1(r.x || 0) + ' 0 ' + r1(r.w) + ' ' + r1(r.h) + '" width="' + (r.m || Math.min(380, Math.round(r.w * 1.15))) + '" role="img" aria-label="' + esc('Hình vẽ: ' + r.a) + '">' + r.s + '</svg>';
}
function css() { if (document.getElementById('hvCss')) return; var s = document.createElement('style'); s.id = 'hvCss'; s.textContent = CSS; document.head.appendChild(s); }
window.HV = {
  m: function () { return '<i class="hv" data-f="' + esc(Array.prototype.slice.call(arguments).map(function (x) { return x == null ? '' : x; }).join('|')) + '"></i>'; },
  svg: svg, SH: SH,
  ve: function (r) { var L = (r || document).querySelectorAll('.hv[data-f]:empty'); if (!L.length) return; css(); Array.prototype.forEach.call(L, function (e) { e.innerHTML = svg(e.getAttribute('data-f')); }); }
};
})();
