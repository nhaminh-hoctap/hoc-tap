/* ===== 🪜 TOÁN 5, TIẾNG VIỆT 5: MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) (23/12/2026) =====
   Nạp sau hinh.js và muc-h.js. MUC_DATA[<mã bài>] = {2: [hàm], 3: [hàm]}. Chỉ nối thêm hàm vào cuối mảng.
   Quy ước: hàm bài nào mang số bài đó (b1_…, b2_…). b(x): ô trống có đáp án x; phân số trong ô luôn tối giản nếu đề yêu cầu. */
(function () {
  var H = window.MUC_H; if (!H) return;
  var NM = window.NAMES = window.NAMES || ['An', 'Bình', 'Chi', 'Dũng', 'Hà', 'Hoa', 'Khôi', 'Lan', 'Mai', 'Minh', 'Nam', 'Ngọc', 'Quân', 'Thảo', 'Tuấn', 'Vy', 'Yến', 'Hùng', 'Linh', 'Phúc'];
  var D = window.MUC_DATA = window.MUC_DATA || {}, S = H.S, cl = H.cl, chon = H.chon, thu = H.thu, nhieu = H.nhieu, xep = H.xep, noi = H.noi, nhom = H.nhom, lay = H.lay, khung = H.khung;
  function V() { return window.HV ? HV.svg(Array.prototype.slice.call(arguments).join('|')) : ''; }   /* hình vẽ trong hinh.js */
  function so(q, a, u, e, v, o) { return H.so(q, r2(a), u, e, v, o); }
  function sd(q, a, u, e, v, o) { return H.so(q, r2(a), u, e, v, Object.assign({ dec: true }, o || {})); }   /* bàn phím luôn có dấu phẩy, không lộ đáp số là số tự nhiên */
  function buoc(q, L, e, o) { return H.buoc(q, L, e, Object.assign({ comma: /\{\d+,/.test(L.join()) ? 1 : 0 }, o || {})); }
  function bd(q, L, e, o) { return H.buoc(q, L, e, Object.assign({ comma: 1 }, o || {})); }   /* luôn có phím dấu phẩy */
  function n(x) { return vn(x); }
  function b(x) { return '{' + String(typeof x === 'number' ? r2(x) : x).replace('.', ',') + '}'; }
  function ps(a, d) { return FR(typeof a === 'number' ? S(a) : a, typeof d === 'number' ? S(d) : d); }
  function op(a, d) { return FR(b(a), b(d)); }          /* hai ô: tử và mẫu */
  function ot(a, d) { return FR(b(a), typeof d === 'number' ? S(d) : d); }   /* một ô ở tử */
  function om(a, d) { return FR(typeof a === 'number' ? S(a) : a, b(d)); }   /* một ô ở mẫu */
  function rg(a, d) { var g = gcd(a, d) || 1; return [a / g, d / g]; }
  function lcm(a, c) { return a * c / gcd(a, c); }
  function tt(a, d) { return S(a) + '/' + S(d); }        /* phân số viết trong thẻ chữ, màn hiện thành phân số */
  function ptg(L) { var d, a; do { d = pick(L); a = rnd(1, d - 1); } while (gcd(a, d) !== 1); return [a, d]; }   /* phân số tối giản bé hơn 1, mẫu lấy trong L */
  function kq(a, d) { var x = rg(a, d); return x[1] === 1 ? b(x[0]) : op(x[0], x[1]); }   /* kết quả rút gọn: một ô nếu là số tự nhiên */
  function kt(a, d) { var x = rg(a, d); return x[1] === 1 ? S(x[0]) : ps(x[0], x[1]); }
  function tp(m, k) { var x; do { x = rnd(1, m * Math.pow(10, k)); } while (x % 10 === 0); return r2(x / Math.pow(10, k)); }   /* số thập phân có đúng k chữ số sau dấu phẩy, bé hơn m */
  function tpk(a, c, k) { var x; do { x = rnd(a * Math.pow(10, k), c * Math.pow(10, k)); } while (x % 10 === 0); return r2(x / Math.pow(10, k)); }   /* như trên, từ a đến c */
  function them(k, m2, m3) { D['t' + k] = { 2: m2, 3: m3 }; }
  function mang(a, c) { var L = [], i; for (i = a; i <= c; i++) L.push(i); return L; }
  function tong(L) { return L.reduce(function (x, y) { return x + y; }, 0); }
  function hai() { return sample(NM, 2); }
  function noiDau(L, d) { return L.map(function (x) { return typeof x === 'number' ? n(x) : x; }).join(' ' + d + ' '); }

  /* ---------- Bài 1. Ôn tập số tự nhiên ---------- */
  var HANG = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu'];
  function soKhac(k) { var c; do { c = shuffle('0123456789'.split('')).slice(0, k); } while (c[0] === '0'); return +c.join(''); }   /* số có k chữ số khác nhau */
  function b1_giaTri() {
    var m = soKhac(rnd(6, 8)), s = String(m), i; do { i = rnd(0, s.length - 2); } while (s[i] === '0'); var h = s.length - 1 - i, g = +s[i] * Math.pow(10, h);
    return so('Trong số <b>' + S(m) + '</b>, chữ số <b>' + s[i] + '</b> có giá trị là bao nhiêu?', g, '', 'Chữ số ' + s[i] + ' đứng ở hàng ' + HANG[h] + ' nên có giá trị là ' + S(g) + '.');
  }
  function b1_viet() {
    var h = [6].concat(lay([1, 2, 3, 4, 5], 2).sort(function (x, y) { return y - x; }), [0]), c = h.map(function () { return rnd(1, 9); }), g = tong(h.map(function (x, i) { return c[i] * Math.pow(10, x); }));
    return so('Viết số gồm ' + h.map(function (x, i) { return c[i] + ' ' + HANG[x]; }).join(', ') + ':', g, '', 'Hàng nào không nhắc đến thì viết chữ số 0. Số đó là ' + S(g) + '.');
  }
  function b1_tong() {
    var c = [rnd(1, 9), rnd(1, 9), 0, rnd(1, 9), rnd(1, 9)], h = [6, 5, 4, 3, 1], L = h.map(function (x, i) { return c[i] * Math.pow(10, x); }), g = tong(L); L = L.filter(function (x) { return x; });
    var o = lay(mang(0, L.length - 1), 2);
    return buoc('Viết số <b>' + S(g) + '</b> thành tổng giá trị các chữ số:', [S(g) + ' = ' + L.map(function (x, i) { return o.indexOf(i) >= 0 ? b(x) : S(x); }).join(' + ')], 'Mỗi chữ số có giá trị theo hàng của nó: ' + S(g) + ' = ' + L.map(S).join(' + ') + '.');
  }
  function b1_lamTron() {
    var h = pick([3, 4, 5]), k = Math.pow(10, h), m; do { m = rnd(121000, 9870000); } while (m % (k / 10) === 0 || Math.round(m / k) * k === 0); var r = Math.round(m / k) * k, c = Math.floor(m / (k / 10)) % 10;
    return so('Làm tròn số <b>' + S(m) + '</b> đến hàng <b>' + HANG[h] + '</b>:', r, '', 'Chữ số hàng ' + HANG[h - 1] + ' là ' + c + (c < 5 ? ', bé hơn 5 nên làm tròn xuống' : ', từ 5 trở lên nên làm tròn lên') + ', được ' + S(r) + '.');
  }
  function b1_xep() {
    var c = String(soKhac(6)).split(''), L = [], z = 0; while (L.length < 4 && z++ < 200) { var d = c.slice(), i = rnd(1, 4), j = rnd(i + 1, 5); var x = d[i]; d[i] = d[j]; d[j] = x; var y = +(L.length ? d : c).join(''); if (L.indexOf(y) < 0) L.push(y); }
    var tang = Math.random() < 0.6; L.sort(function (x, y) { return tang ? x - y : y - x; });
    return xep('Xếp các số theo thứ tự <b>từ ' + (tang ? 'bé đến lớn' : 'lớn đến bé') + '</b>:', L.map(S), 'Các số đều có 6 chữ số, so sánh từng hàng từ trái sang phải: ' + L.map(S).join(tang ? ' < ' : ' > ') + '.');
  }
  function b1_day() {
    var K = pick([[2, 'số chẵn liên tiếp'], [2, 'số lẻ liên tiếp'], [5, 'số cách đều nhau 5 đơn vị'], [50, 'số cách đều nhau 50 đơn vị'], [1000, 'số tròn nghìn liên tiếp']]), k = K[0], a = K[1][3] === 't' ? rnd(95, 398) * 1000 : k === 50 ? rnd(45, 199) * 50 : k === 5 ? rnd(180, 1995) * 5 : rnd(480, 4990) * 2 + (/lẻ/.test(K[1]) ? 1 : 0), L = [0, 1, 2, 3, 4].map(function (i) { return a + i * k; }), o = pick([[1, 3, 4], [0, 2, 4], [2, 3, 4], [1, 2, 4]]);
    return buoc('Viết các số còn thiếu để được năm ' + K[1] + ':', [L.map(function (x, i) { return o.indexOf(i) >= 0 ? b(x) : S(x); }).join('; ')], 'Mỗi số hơn số đứng ngay trước ' + S(k) + ' đơn vị: ' + L.map(S).join('; ') + '.');
  }
  function b1_chuSo() {
    var a = rnd(12, 98), h = rnd(3, 6), u = rnd(11, 88), v; do { v = rnd(11, 88); } while (Math.abs(u - v) < 5); var c = u < v ? h : h - 1, dg = mang(0, c), sg = mang(c + 1, 9);
    return nhieu('Chữ số nào thay được vào dấu <b>?</b> để có <b>' + a + ' ?' + u + ' < ' + a + ' ' + h + v + '</b>', lay(dg, 3).sort().map(String), lay(sg, 3).sort().map(String), 'Các chữ số hàng chục nghìn và hàng nghìn giống nhau nên so sánh từ hàng trăm. Nếu thay bằng ' + h + ' thì so ' + u + ' với ' + v + ': ' + (u < v ? 'vẫn bé hơn nên ' + h + ' thay được' : 'lớn hơn nên ' + h + ' không thay được') + '. Các chữ số thay được: ' + dg.join('; ') + '.');
  }
  function b1_gan() {
    var k = pick([1e5, 1e6]), r = k * rnd(2, 9), d = lay([-3, -2, 2, 3, 4], 1)[0], t = function (e) { return r + e * k / 100 + rnd(1, 9) * k / 1000; }, dung = t(rnd(-4, 4)), sai = [t(pick([-9, -12, 11])), t(pick([18, 24, -21])), t(pick([33, -35]))];
    return chon('Số nào gần số <b>' + S(r) + '</b> nhất?', S(dung), sai.map(S), 'Tìm số có khoảng cách đến ' + S(r) + ' ngắn nhất: ' + S(dung) + ' cách ' + S(r) + ' là ' + S(Math.abs(dung - r)) + ' đơn vị.', { k: d });
  }
  function b1_lap() {
    var c = [0].concat(lay(mang(1, 9), 4)), g = c.slice().sort(function (x, y) { return y - x; }), m = c.slice().sort(function (x, y) { return x - y; }); m[0] = m[1]; m[1] = 0; var l = +g.join(''), z = +m.join('');
    return buoc('Dùng cả năm chữ số ' + shuffle(c).join('; ') + ' để lập các số có năm chữ số khác nhau.', ['Số lớn nhất lập được: ' + b(l), 'Số bé nhất lập được: ' + b(z), 'Hiệu của hai số đó: ' + b(l - z)], 'Số lớn nhất: xếp các chữ số từ lớn đến bé. Số bé nhất: chữ số đầu không thể là 0 nên viết ' + m[0] + ' trước, rồi đến 0. Hiệu: ' + S(l) + ' − ' + S(z) + ' = ' + S(l - z) + '.');
  }
  function b1_danSo() {
    var K = pick([[1000, 'hàng nghìn', 'Số dân của một xã', 'người'], [100, 'hàng trăm', 'Số cây trong một rừng ươm', 'cây'], [10000, 'hàng chục nghìn', 'Số khách thăm bảo tàng trong một tháng', 'khách']]), r = rnd(12, 88) * K[0];
    return buoc(K[2] + ' khi làm tròn đến ' + K[1] + ' là ' + S(r) + ' ' + K[3] + '.', ['Số ' + K[3] + ' ít nhất có thể có: ' + b(r - K[0] / 2), 'Số ' + K[3] + ' nhiều nhất có thể có: ' + b(r + K[0] / 2 - 1)], 'Số bé nhất làm tròn lên thành ' + S(r) + ' là ' + S(r - K[0] / 2) + '. Số lớn nhất làm tròn xuống thành ' + S(r) + ' là ' + S(r + K[0] / 2 - 1) + ', vì ' + S(r + K[0] / 2) + ' đã làm tròn thành ' + S(r + K[0]) + '.');
  }
  function b1_trang() {
    var m = rnd(112, 480), c = m - 99;
    return buoc('Người ta đánh số trang một quyển sách từ trang 1 đến trang ' + m + '. Phải viết bao nhiêu chữ số?', ['Các trang có 1 chữ số: 9 × 1 = 9 (chữ số)', 'Các trang có 2 chữ số: 90 × 2 = ' + b(180) + ' (chữ số)', 'Các trang có 3 chữ số: ' + b(c) + ' × 3 = ' + b(c * 3) + ' (chữ số)', 'Tất cả: ' + b(189 + c * 3) + ' chữ số'], 'Từ trang 100 đến trang ' + m + ' có ' + m + ' − 99 = ' + c + ' trang. Tất cả: 9 + 180 + ' + S(c * 3) + ' = ' + S(189 + c * 3) + ' (chữ số).');
  }
  function b1_tongCS() {
    var k = rnd(4, 6), s = rnd(11, 8 * k - 6), lon = Math.random() < 0.5, c = [], i, t = s; if (lon) { for (i = 0; i < k; i++) { var x = Math.min(9, t); c.push(x); t -= x; } } else { for (i = 0; i < k; i++) { var y = Math.min(9, t - (i === k - 1 ? 0 : 1)); c.unshift(y); t -= y; } }
    var g = +c.join('');
    return so('Tìm số <b>' + (lon ? 'lớn' : 'bé') + ' nhất</b> có ' + k + ' chữ số mà tổng các chữ số bằng <b>' + s + '</b>.', g, '', lon ? 'Muốn số lớn nhất thì các chữ số đứng đầu phải lớn nhất có thể: ' + c.join(' + ') + ' = ' + s + '. Số đó là ' + S(g) + '.' : 'Muốn số bé nhất thì chữ số đứng đầu phải bé nhất có thể (khác 0), dồn các chữ số lớn về bên phải: ' + c.join(' + ') + ' = ' + s + '. Số đó là ' + S(g) + '.');
  }
  function b1_vietThem() {
    var k = rnd(0, 1), c = rnd(1, 9), m = rnd(112, 986);
    if (!k) return so('Viết thêm chữ số <b>' + c + '</b> vào <b>bên trái</b> một số có ba chữ số thì số mới hơn số cũ bao nhiêu đơn vị?', c * 1000, 'đơn vị', 'Chữ số ' + c + ' đứng ở hàng nghìn của số mới nên số mới hơn số cũ ' + S(c * 1000) + ' đơn vị.');
    return buoc('Viết thêm chữ số 0 vào <b>bên phải</b> một số tự nhiên thì được số mới hơn số cũ ' + S(m * 9) + ' đơn vị. Tìm số cũ.', ['Số mới gấp ' + b(10) + ' lần số cũ', 'Số mới hơn số cũ ' + b(9) + ' lần số cũ', 'Số cũ là: ' + S(m * 9) + ' : ' + b(9) + ' = ' + b(m)], 'Viết thêm chữ số 0 vào bên phải thì số đó gấp lên 10 lần, tức là hơn 9 lần số cũ. Số cũ: ' + S(m * 9) + ' : 9 = ' + S(m) + '.');
  }
  function b1_quyLuat() {
    var k = rnd(0, 3), a = rnd(1, 9), d = rnd(2, 4), L = [a], i, e;
    if (k === 0) { for (i = 1; i < 7; i++) L.push(L[i - 1] + i); e = 'Khoảng cách giữa hai số liền nhau tăng dần: 1; 2; 3; 4; 5; 6.'; }
    if (k === 1) { for (i = 1; i < 7; i++) L.push(L[i - 1] * 2 + 1); e = 'Mỗi số bằng số đứng ngay trước nhân 2 rồi cộng 1.'; }
    if (k === 2) { L = [a, a + d]; for (i = 2; i < 7; i++) L.push(L[i - 1] + L[i - 2]); e = 'Từ số thứ ba, mỗi số bằng tổng của hai số đứng ngay trước.'; }
    if (k === 3) { L = []; for (i = 1; i < 8; i++) L.push(i * (i + 1)); e = 'Số thứ nhất là 1 × 2, số thứ hai là 2 × 3, số thứ ba là 3 × 4, cứ như thế.'; }
    return buoc('Tìm quy luật rồi viết tiếp hai số vào dãy:', [L.slice(0, 5).join('; ') + '; ' + b(L[5]) + '; ' + b(L[6])], e + ' Hai số tiếp theo là ' + L[5] + ' và ' + L[6] + '.');
  }
  function b1_dem() {
    var K = pick([[2, 'số chẵn'], [5, 'số chia hết cho 5'], [3, 'số chia hết cho 3']]), k = K[0], a = rnd(12, 60) * k + (k > 1 ? rnd(1, k - 1) : 0), c = rnd(25, 70), d = Math.ceil(a / k) * k, z = d + (c - 1) * k, e = z + rnd(1, k - 1);
    return buoc('Từ ' + S(a) + ' đến ' + S(e) + ' có bao nhiêu ' + K[1] + '?', [cl(K[1]) + ' bé nhất: ' + b(d), cl(K[1]) + ' lớn nhất: ' + b(z), 'Có tất cả: (' + b(z) + ' − ' + b(d) + ') : ' + k + ' + 1 = ' + b(c) + ' (số)'], 'Hai ' + K[1] + ' liền nhau cách nhau ' + k + ' đơn vị. Số các số bằng số khoảng cách cộng 1: (' + S(z) + ' − ' + S(d) + ') : ' + k + ' + 1 = ' + c + ' (số).');
  }
  function b1_timSo() {
    var c = rnd(2, 4), d = rnd(1, 3), h = rnd(1, 3), t = d * c + h, a = [d * c, h, d].join('') * 1; if (d * c > 9) return b1_timSo(); a = d * c * 100 + h * 10 + d;
    return so('Tìm số có ba chữ số, biết chữ số hàng trăm gấp ' + c + ' lần chữ số hàng đơn vị, chữ số hàng chục là ' + h + ' và tổng ba chữ số là ' + (t + d) + '.', a, '', 'Chữ số hàng trăm và hàng đơn vị có tổng là ' + (t + d) + ' − ' + h + ' = ' + (d * c + d) + '. Chữ số hàng đơn vị là ' + (d * c + d) + ' : ' + (c + 1) + ' = ' + d + ', chữ số hàng trăm là ' + d + ' × ' + c + ' = ' + d * c + '. Số đó là ' + a + '.');
  }
  them(1, [b1_giaTri, b1_viet, b1_tong, b1_lamTron, b1_xep, b1_day, b1_chuSo, b1_gan], [b1_lap, b1_danSo, b1_trang, b1_tongCS, b1_vietThem, b1_quyLuat, b1_dem, b1_timSo]);

  /* ---------- Bài 2. Ôn tập các phép tính với số tự nhiên ---------- */
  function b2_bieuThuc() {
    var k = rnd(0, 4), a, c, d, m, r, q, L;
    if (k === 0) { a = rnd(120, 480); c = rnd(15, 95); d = rnd(3, 9); m = a + c; r = m * d; q = '(' + S(a) + ' + ' + c + ') × ' + d; L = [q + ' = ' + b(m) + ' × ' + d, '= ' + b(r)]; }
    if (k === 1) { c = rnd(12, 48); d = rnd(11, 29); m = c * d; a = m + rnd(105, 950); r = a - m; q = S(a) + ' − ' + c + ' × ' + d; L = [q + ' = ' + S(a) + ' − ' + b(m), '= ' + b(r)]; }
    if (k === 2) { d = rnd(12, 36); m = rnd(24, 98); a = m * d; c = rnd(115, 890); r = m + c; q = S(a) + ' : ' + d + ' + ' + c; L = [q + ' = ' + b(m) + ' + ' + c, '= ' + b(r)]; }
    if (k === 3) { c = rnd(40, 90); d = rnd(12, 32); m = c - d; a = rnd(24, 85); r = a * m; q = a + ' × (' + c + ' − ' + d + ')'; L = [q + ' = ' + a + ' × ' + b(m), '= ' + b(r)]; }
    if (k === 4) { c = rnd(3, 9); d = rnd(4, 9); m = c * d; r = rnd(24, 150); a = r * m; q = S(a) + ' : (' + c + ' × ' + d + ')'; L = [q + ' = ' + S(a) + ' : ' + b(m), '= ' + b(r)]; }
    return buoc('Tính giá trị của biểu thức <b>' + q + '</b>:', L, (/\(/.test(q) ? 'Tính trong ngoặc trước' : 'Nhân, chia trước; cộng, trừ sau') + '. Kết quả là ' + S(r) + '.');
  }
  function b2_thuanTien() {
    var k = rnd(0, 3), a, x, y, t;
    if (k === 0) { t = pick([10, 100, 1000]); a = rnd(12, 98); x = t === 10 ? rnd(2, 8) : rnd(t / 10 + 1, t * 0.8 | 0); y = t - x; return buoc('Tính bằng cách thuận tiện: <b>' + a + ' × ' + x + ' + ' + a + ' × ' + y + '</b>', ['= ' + a + ' × (' + x + ' + ' + y + ')', '= ' + a + ' × ' + b(t), '= ' + b(a * t)], 'Hai tích có chung thừa số ' + a + '. ' + x + ' + ' + y + ' = ' + S(t) + ' nên kết quả là ' + a + ' × ' + S(t) + ' = ' + S(a * t) + '.'); }
    if (k === 1) { var c = pick([[25, 4], [125, 8], [50, 2], [5, 20]]); a = rnd(13, 97); t = c[0] * c[1]; return buoc('Tính bằng cách thuận tiện: <b>' + c[0] + ' × ' + a + ' × ' + c[1] + '</b>', ['= (' + c[0] + ' × ' + c[1] + ') × ' + a, '= ' + b(t) + ' × ' + a, '= ' + b(t * a)], 'Đổi chỗ các thừa số để nhân ra số tròn trước: ' + c[0] + ' × ' + c[1] + ' = ' + S(t) + '. Kết quả: ' + S(t * a) + '.'); }
    if (k === 2) { t = pick([1000, 2000, 5000]); x = rnd(213, 787); y = t - x; a = rnd(156, 989); return buoc('Tính bằng cách thuận tiện: <b>' + x + ' + ' + a + ' + ' + S(y) + '</b>', ['= (' + x + ' + ' + S(y) + ') + ' + a, '= ' + b(t) + ' + ' + a, '= ' + b(t + a)], 'Cộng hai số có tổng tròn nghìn trước: ' + x + ' + ' + S(y) + ' = ' + S(t) + '. Kết quả: ' + S(t + a) + '.'); }
    t = pick([10, 100]); a = rnd(23, 96); y = rnd(2, t === 10 ? 9 : 48); x = t + y; return buoc('Tính bằng cách thuận tiện: <b>' + a + ' × ' + x + ' − ' + a + ' × ' + y + '</b>', ['= ' + a + ' × (' + x + ' − ' + y + ')', '= ' + a + ' × ' + b(t), '= ' + b(a * t)], 'Hai tích có chung thừa số ' + a + '. ' + x + ' − ' + y + ' = ' + t + ' nên kết quả là ' + S(a * t) + '.');
  }
  function b2_tim() {
    var k = rnd(0, 3), x = rnd(24, 96), y = rnd(105, 480), t = x * y;
    if (k === 0) return so('Tìm số thích hợp: <span class="blank">?</span> × ' + x + ' = ' + S(t), y, '', 'Muốn tìm thừa số, lấy tích chia cho thừa số kia: ' + S(t) + ' : ' + x + ' = ' + S(y) + '.');
    if (k === 1) return so('Tìm số thích hợp: <span class="blank">?</span> : ' + x + ' = ' + y, t, '', 'Muốn tìm số bị chia, lấy thương nhân với số chia: ' + y + ' × ' + x + ' = ' + S(t) + '.');
    if (k === 2) return so('Tìm số thích hợp: ' + S(t) + ' : <span class="blank">?</span> = ' + y, x, '', 'Muốn tìm số chia, lấy số bị chia chia cho thương: ' + S(t) + ' : ' + y + ' = ' + x + '.');
    var u = rnd(2150, 9870), v = rnd(1105, 7890); return so('Tìm số thích hợp: <span class="blank">?</span> − ' + S(u) + ' = ' + S(v), u + v, '', 'Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: ' + S(v) + ' + ' + S(u) + ' = ' + S(u + v) + '.');
  }
  function b2_tbc() {
    var m = rnd(125, 420), d = rnd(4, 40), e = rnd(3, 30), L = shuffle([m - d, m + d - e, m + e]), K = pick([['Ba đội công nhân lần lượt sửa được', 'm đường', 'Trung bình mỗi đội sửa được'], ['Ba ngày liên tiếp một cửa hàng bán được', 'kg gạo', 'Trung bình mỗi ngày bán được'], ['Ba khu vườn lần lượt thu được', 'kg cam', 'Trung bình mỗi khu vườn thu được']]);
    return buoc(K[0] + ' ' + S(L[0]) + '; ' + S(L[1]) + ' và ' + S(L[2]) + ' ' + K[1] + '.', ['Tổng: ' + L.map(S).join(' + ') + ' = ' + b(3 * m), K[2] + ': ' + b(3 * m) + ' : ' + b(3) + ' = ' + b(m) + ' (' + K[1] + ')'], 'Muốn tìm trung bình cộng, lấy tổng các số chia cho số các số hạng: ' + S(3 * m) + ' : 3 = ' + S(m) + '.');
  }
  function b2_tongHieu() {
    var B = rnd(140, 860), h = rnd(12, 90) * 2, A = B + h, K = pick([['Hai thửa ruộng thu hoạch được {t} kg thóc. Thửa thứ nhất thu nhiều hơn thửa thứ hai {h} kg.', 'Thửa thứ nhất thu được', 'Thửa thứ hai thu được', 'kg'], ['Một trường có {t} học sinh, số học sinh nam nhiều hơn số học sinh nữ {h} bạn.', 'Số học sinh nam', 'Số học sinh nữ', 'học sinh'], ['Hai bể chứa {t} l nước, bể to nhiều hơn bể nhỏ {h} l.', 'Bể to có', 'Bể nhỏ có', 'l']]);
    return buoc(H.f(K[0], { t: A + B, h: h }), [K[1] + ': (' + S(A + B) + ' + ' + h + ') : 2 = ' + b(A) + ' (' + K[3] + ')', K[2] + ': ' + S(A + B) + ' − ' + b(A) + ' = ' + b(B) + ' (' + K[3] + ')'], 'Số lớn = (tổng + hiệu) : 2 = (' + S(A + B) + ' + ' + h + ') : 2 = ' + S(A) + '. Số bé: ' + S(A + B) + ' − ' + S(A) + ' = ' + S(B) + '.');
  }
  function b2_mua() {
    var K = pick([['quyển vở', 'chiếc bút'], ['hộp sữa', 'gói bánh'], ['quyển truyện', 'chiếc thước kẻ']]), a = rnd(3, 8), p = rnd(16, 24) * 500, c = rnd(2, 5), q = rnd(5, 14) * 500, t = a * p + c * q, g = [100000, 200000, 500000].find(function (x) { return x > t; });
    return buoc('Mẹ mua ' + a + ' ' + K[0] + ', mỗi ' + K[0].split(' ')[0] + ' giá ' + S(p) + ' đồng và ' + c + ' ' + K[1] + ', mỗi ' + K[1].split(' ')[0] + ' giá ' + S(q) + ' đồng. Mẹ đưa cô bán hàng ' + S(g) + ' đồng.', ['Tiền mua ' + K[0].replace(/^\S+ /, '') + ': ' + b(a * p) + ' đồng', 'Tiền mua ' + K[1].replace(/^\S+ /, '') + ': ' + b(c * q) + ' đồng', 'Cô bán hàng trả lại mẹ: ' + b(g - t) + ' đồng'], S(p) + ' × ' + a + ' = ' + S(a * p) + ' (đồng); ' + S(q) + ' × ' + c + ' = ' + S(c * q) + ' (đồng). Trả lại: ' + S(g) + ' − ' + S(a * p) + ' − ' + S(c * q) + ' = ' + S(g - t) + ' (đồng).');
  }
  function b2_xe() {
    var k = pick([[45, 'học sinh đi tham quan', 'xe', 'chở được nhiều nhất', 'học sinh'], [24, 'quả trứng cần xếp vào hộp', 'hộp', 'xếp được nhiều nhất', 'quả'], [36, 'quyển sách cần xếp lên giá', 'ngăn', 'xếp được nhiều nhất', 'quyển'], [32, 'học sinh cần chia phòng học', 'phòng', 'ngồi được nhiều nhất', 'học sinh']]), q = rnd(12, 28), r = rnd(3, k[0] - 3), t = k[0] * q + r;
    return buoc('Có ' + S(t) + ' ' + k[1] + '. Mỗi ' + k[2] + ' ' + k[3] + ' ' + k[0] + ' ' + k[4] + '. Cần ít nhất bao nhiêu ' + k[2] + '?', [S(t) + ' : ' + k[0] + ' = ' + b(q) + ' (dư ' + b(r) + ')', 'Cần ít nhất ' + b(q + 1) + ' ' + k[2]], q + ' ' + k[2] + ' thì còn thừa ' + r + ' ' + k[4] + ', phải thêm 1 ' + k[2] + ' nữa: ' + q + ' + 1 = ' + (q + 1) + ' (' + k[2] + ').');
  }
  function b2_bang() {
    var a = rnd(13, 48), c = rnd(3, 8), d = rnd(2, 9);
    return nhieu('Biểu thức nào có giá trị bằng <b>' + a + ' × ' + (c + d) + '</b>?', [a + ' × ' + c + ' + ' + a + ' × ' + d, (c + d) + ' × ' + a, a + ' × (' + (c + d + 2) + ' − 2)'], [a + ' × ' + c + ' + ' + d, a + ' + ' + (c + d), '(' + a + ' + ' + c + ') × ' + d], (c + d) + ' = ' + c + ' + ' + d + ' nên ' + a + ' × ' + (c + d) + ' = ' + a + ' × ' + c + ' + ' + a + ' × ' + d + ' = ' + S(a * (c + d)) + '. Đổi chỗ hai thừa số thì tích không thay đổi.');
  }
  function b2_hcn() {
    var r = rnd(12, 38), h = rnd(4, 18), d = r + h, K = pick([['mảnh vườn', 'm'], ['sân trường', 'm'], ['tấm bìa', 'cm'], ['thửa ruộng', 'm']]);
    return buoc('Một ' + K[0] + ' hình chữ nhật có chu vi ' + S(2 * (r + d)) + ' ' + K[1] + ', chiều dài hơn chiều rộng ' + h + ' ' + K[1] + '. Tính diện tích ' + K[0] + '.', ['Nửa chu vi: ' + b(r + d) + ' ' + K[1], 'Chiều dài: ' + b(d) + ' ' + K[1], 'Chiều rộng: ' + b(r) + ' ' + K[1], 'Diện tích: ' + b(d * r) + ' ' + K[1] + '²'], 'Tổng của chiều dài và chiều rộng là nửa chu vi: ' + S(2 * (r + d)) + ' : 2 = ' + (r + d) + '. Chiều dài: (' + (r + d) + ' + ' + h + ') : 2 = ' + d + '; chiều rộng: ' + (r + d) + ' − ' + d + ' = ' + r + '; diện tích: ' + d + ' × ' + r + ' = ' + S(d * r) + ' (' + K[1] + '²).');
  }
  function b2_nguoi() {
    var c = pick([2, 3, 4, 5, 6, 8]), a, x, t; do { a = rnd(6, 24); x = rnd(4, 15); t = a * x; } while (t % c || c === x || t / c > 60); var K = pick([['công nhân đắp xong một đoạn đường', 'công nhân'], ['người gặt xong một cánh đồng', 'người'], ['thợ lát xong nền một ngôi nhà', 'thợ']]);
    return buoc('Có ' + a + ' ' + K[0] + ' trong ' + x + ' ngày. Muốn làm xong việc đó trong ' + c + ' ngày thì cần bao nhiêu ' + K[1] + '? (Sức làm của mỗi người như nhau)', ['Làm xong trong 1 ngày thì cần: ' + b(t) + ' ' + K[1], 'Làm xong trong ' + c + ' ngày thì cần: ' + b(t) + ' : ' + b(c) + ' = ' + b(t / c) + ' (' + K[1] + ')'], (c < x ? 'Số ngày giảm thì số người phải tăng. ' : 'Số ngày tăng thì số người giảm đi. ') + a + ' × ' + x + ' = ' + S(t) + '; ' + S(t) + ' : ' + c + ' = ' + t / c + ' (' + K[1] + ').');
  }
  function b2_nhanNham() {
    var u = rnd(2, 8), v = rnd(2, 9), m = rnd(112, 480), k = u * 10 + v, nm = pick(NM);
    return buoc('Khi nhân một số tự nhiên với ' + k + ', ' + nm + ' viết các tích riêng thẳng cột như phép cộng nên được kết quả sai là ' + S(m * (u + v)) + '. Tìm tích đúng.', ['Kết quả sai bằng số đó nhân với: ' + u + ' + ' + v + ' = ' + b(u + v), 'Số đó là: ' + S(m * (u + v)) + ' : ' + b(u + v) + ' = ' + b(m), 'Tích đúng: ' + b(m * k)], 'Viết các tích riêng thẳng cột thì chữ số hàng chục cũng chỉ được nhân như hàng đơn vị, nên thành nhân với ' + (u + v) + '. Tích đúng: ' + S(m) + ' × ' + k + ' = ' + S(m * k) + '.');
  }
  function b2_tbcNguoc() {
    var m = rnd(42, 95), a = m + rnd(-12, 12), c = m + rnd(-12, 12), d = m + rnd(-12, 12), x = 4 * m - a - c - d;
    return buoc('Trung bình cộng của bốn số là ' + m + '. Ba số trong đó là ' + a + '; ' + c + ' và ' + d + '. Tìm số còn lại.', ['Tổng của bốn số: ' + m + ' × 4 = ' + b(4 * m), 'Tổng của ba số đã biết: ' + b(a + c + d), 'Số còn lại: ' + b(x)], 'Tổng bằng trung bình cộng nhân với số các số hạng: ' + m + ' × 4 = ' + 4 * m + '. Ba số đã biết: ' + a + ' + ' + c + ' + ' + d + ' = ' + (a + c + d) + '. Số còn lại: ' + 4 * m + ' − ' + (a + c + d) + ' = ' + x + '.');
  }
  function b2_tuoi() {
    var c = rnd(6, 12), h = rnd(24, 30), k = rnd(2, 6), m = c + h, t = m + c;
    return buoc('Mẹ hơn con ' + h + ' tuổi. ' + k + ' năm nữa, tổng số tuổi của hai mẹ con là ' + (t + 2 * k) + ' tuổi. Tính tuổi mỗi người <b>hiện nay</b>.', ['Tổng số tuổi hiện nay: ' + b(t) + ' tuổi', 'Tuổi mẹ hiện nay: ' + b(m) + ' tuổi', 'Tuổi con hiện nay: ' + b(c) + ' tuổi'], 'Sau ' + k + ' năm, mỗi người thêm ' + k + ' tuổi nên tổng thêm ' + 2 * k + ' tuổi. Hiện nay tổng là ' + (t + 2 * k) + ' − ' + 2 * k + ' = ' + t + '. Tuổi mẹ: (' + t + ' + ' + h + ') : 2 = ' + m + '; tuổi con: ' + m + ' − ' + h + ' = ' + c + '.');
  }
  function b2_gauss() {
    var k = pick([1, 2]), m = pick([10, 20, 30, 40, 50, 100]), a = k, z = k * m, c = m / 2, s = (a + z) * c;
    return buoc('Tính tổng: <b>' + [a, 2 * k, 3 * k].join(' + ') + ' + … + ' + (z - k) + ' + ' + z + '</b>', ['Số các số hạng: ' + b(m) + ' số, ghép được ' + b(c) + ' cặp', 'Mỗi cặp có tổng: ' + a + ' + ' + z + ' = ' + b(a + z), 'Tổng cần tìm: ' + b(s)], 'Ghép số đầu với số cuối, số thứ hai với số trước số cuối… mỗi cặp đều có tổng ' + (a + z) + '. Có ' + c + ' cặp nên tổng là ' + (a + z) + ' × ' + c + ' = ' + S(s) + '.');
  }
  function b2_chuyen() {
    var x = rnd(60, 190), k = rnd(6, 28), A = x + k, B = x - k, K = pick([['Hai kho có tất cả {t} tấn gạo. Nếu chuyển {k} tấn từ kho A sang kho B thì hai kho có số gạo bằng nhau.', 'Kho A có', 'Kho B có', 'tấn'], ['Hai lớp trồng được tất cả {t} cây. Nếu lớp 5A bớt đi {k} cây và lớp 5B thêm {k} cây thì số cây hai lớp bằng nhau.', 'Lớp 5A trồng', 'Lớp 5B trồng', 'cây']]);
    return buoc(H.f(K[0], { t: A + B, k: k }), ['Khi bằng nhau, mỗi bên có: ' + b(x) + ' ' + K[3], K[1] + ': ' + b(A) + ' ' + K[3], K[2] + ': ' + b(B) + ' ' + K[3]], 'Khi bằng nhau, mỗi bên có ' + S(A + B) + ' : 2 = ' + x + '. ' + K[1] + ' ' + x + ' + ' + k + ' = ' + A + '; ' + K[2].toLowerCase().replace('5b', '5B').replace('kho b', 'kho B') + ' ' + x + ' − ' + k + ' = ' + B + '.');
  }
  function b2_thuan2() {
    var k = rnd(0, 2), a = rnd(17, 89), x, y;
    if (k === 0) { x = rnd(21, 78); y = 99 - x; return buoc('Tính bằng cách thuận tiện: <b>' + a + ' × ' + x + ' + ' + a + ' × ' + y + ' + ' + a + '</b>', ['= ' + a + ' × (' + x + ' + ' + y + ' + ' + b(1) + ')', '= ' + a + ' × ' + b(100), '= ' + b(a * 100)], 'Viết số hạng cuối thành ' + a + ' × 1 rồi đưa thừa số chung ' + a + ' ra ngoài: ' + a + ' × 100 = ' + S(a * 100) + '.'); }
    if (k === 1) return buoc('Tính bằng cách thuận tiện: <b>' + a + ' × 101 − ' + a + '</b>', ['= ' + a + ' × (101 − ' + b(1) + ')', '= ' + a + ' × ' + b(100), '= ' + b(a * 100)], 'Viết số trừ thành ' + a + ' × 1 rồi đưa thừa số chung ' + a + ' ra ngoài: ' + a + ' × 100 = ' + S(a * 100) + '.');
    x = rnd(3, 9); return buoc('Tính bằng cách thuận tiện: <b>' + a + ' × 99</b>', ['= ' + a + ' × (100 − ' + b(1) + ')', '= ' + S(a * 100) + ' − ' + b(a), '= ' + b(a * 99)], '99 = 100 − 1 nên ' + a + ' × 99 = ' + S(a * 100) + ' − ' + a + ' = ' + S(a * 99) + '.', { k: x });
  }
  them(2, [b2_bieuThuc, b2_thuanTien, b2_tim, b2_tbc, b2_tongHieu, b2_mua, b2_xe, b2_bang], [b2_hcn, b2_nguoi, b2_nhanNham, b2_tbcNguoc, b2_tuoi, b2_gauss, b2_chuyen, b2_thuan2]);

  /* ---------- Bài 3. Ôn tập phân số ---------- */
  function b3_rutGon() {
    var x = ptg([3, 4, 5, 6, 7, 8, 9]), k = pick([4, 6, 8, 9, 12, 15]), a = x[0] * k, d = x[1] * k;
    return buoc('Rút gọn phân số ' + ps(a, d) + ' về phân số tối giản:', [ps(a, d) + ' = ' + op(x[0], x[1])], 'Chia cả tử số và mẫu số cho ' + k + ': ' + a + ' : ' + k + ' = ' + x[0] + '; ' + d + ' : ' + k + ' = ' + x[1] + '. (Có thể chia làm nhiều lần cho đến khi không chia được nữa.)');
  }
  function b3_quyDong() {
    var x = ptg([3, 4, 5, 6, 7, 8]), k = rnd(2, 5), d = x[1] * k, u = x[0] * k, c; do { c = rnd(1, d - 1); } while (c === u || Math.abs(c - u) > 3); var dau = u > c ? '>' : '<';
    return buoc('Quy đồng mẫu số rồi so sánh ' + ps(x[0], x[1]) + ' và ' + ps(c, d) + ':', [ps(x[0], x[1]) + ' = ' + FR(S(x[0]) + ' × ' + b(k), S(x[1]) + ' × ' + b(k)) + ' = ' + ot(u, d), 'Vậy ' + ps(x[0], x[1]) + ' {' + dau + '} ' + ps(c, d)], d + ' : ' + x[1] + ' = ' + k + ' nên nhân cả tử số và mẫu số của ' + ps(x[0], x[1]) + ' với ' + k + '. Vì ' + u + ' ' + dau + ' ' + c + ' nên ' + ps(x[0], x[1]) + ' ' + dau + ' ' + ps(c, d) + '.', { dau: '<=>' });
  }
  function b3_xep() {
    var tu = Math.random() < 0.4, L, e; if (tu) { var a = rnd(3, 7); L = lay(mang(a + 1, 15).filter(function (d) { return gcd(a, d) === 1; }), 4).sort(function (x, y) { return y - x; }).map(function (d) { return [a, d]; }); if (L.length < 4) return b3_xep(); e = 'Các phân số có tử số bằng nhau: mẫu số càng lớn thì phân số càng bé.'; }
    else { var M = pick([12, 18, 20, 24, 30]), z = 0; L = []; while (L.length < 4 && z++ < 300) { var t = rnd(2, M - 1), g = rg(t, M); if (g[1] > 2 && !L.some(function (y) { return y[2] === t || y[1] === g[1]; })) L.push([g[0], g[1], t]); } if (L.length < 4) return b3_xep(); L.sort(function (x, y) { return x[2] - y[2]; }); e = 'Quy đồng về mẫu số ' + M + ' thì các tử số lần lượt là ' + L.map(function (x) { return x[2]; }).join('; ') + '.'; }
    return xep('Xếp các phân số theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return tt(x[0], x[1]); }), e + ' Thứ tự đúng: ' + L.map(function (x) { return ps(x[0], x[1]); }).join(' < ') + '.', { big: true, finish: function (a) { return a.join(' < '); } });
  }
  function b3_bangNhau() {
    var x = ptg([3, 4, 5, 7, 8, 9]), k = rnd(2, 6), m; do { m = rnd(3, 9); } while (m === k);
    return buoc('Viết số thích hợp vào ô trống để được các phân số bằng nhau:', [ps(x[0], x[1]) + ' = ' + ot(x[0] * k, x[1] * k) + ' = ' + om(x[0] * m, x[1] * m)], 'Nhân cả tử số và mẫu số với cùng một số: nhân với ' + k + ' được ' + ps(x[0] * k, x[1] * k) + '; nhân với ' + m + ' được ' + ps(x[0] * m, x[1] * m) + '.');
  }
  function b3_nhom() {
    var L = [], d, z = 0; while (L.length < 6 && z++ < 200) { d = rnd(3, 12); var k = Math.floor(L.length / 2), a = k === 0 ? rnd(1, d - 1) : k === 1 ? d : rnd(d + 1, d + 9), s = ps(a, d); if (!L.some(function (x) { return x[0] === s; })) L.push([s, k]); }
    return nhom('Xếp mỗi phân số vào nhóm thích hợp:', ['Bé hơn 1', 'Bằng 1', 'Lớn hơn 1'], L, 'Tử số bé hơn mẫu số thì phân số bé hơn 1; tử số bằng mẫu số thì phân số bằng 1; tử số lớn hơn mẫu số thì phân số lớn hơn 1.', { itemHtml: true });
  }
  function b3_hinh() {
    var K = pick([[2, 6], [3, 4], [3, 6], [4, 5], [2, 8], [3, 8]]), t = K[0] * K[1], g, a, z = 0; do { a = rnd(2, t - 2); g = rg(a, t); } while ((g[1] === t || g[1] > 12) && z++ < 99);
    var o = shuffle(mang(0, t - 1)).slice(0, a), R = mang(0, K[0] - 1).map(function (r) { return mang(0, K[1] - 1).map(function (c) { return o.indexOf(r * K[1] + c) >= 0 ? 'x' : '.'; }).join(''); }).join('/');
    return buoc('Viết phân số chỉ phần đã tô màu của hình rồi rút gọn về phân số tối giản:', [op(a, t) + ' = ' + op(g[0], g[1])], 'Hình có ' + t + ' ô bằng nhau, tô màu ' + a + ' ô: ' + ps(a, t) + '. Chia cả tử số và mẫu số cho ' + a / g[0] + ' được ' + ps(g[0], g[1]) + '.', { v: V('o', R) });
  }
  function b3_tia() {
    var d = pick([3, 4, 5, 6, 8]), a; do { a = rnd(1, 2 * d - 1); } while (a === d || gcd(a, d) > 1);
    return buoc('Trên tia số, mỗi đơn vị được chia thành các phần bằng nhau. Điểm A ứng với phân số nào?', ['Điểm A ứng với phân số ' + op(a, d)], 'Mỗi đơn vị được chia thành ' + d + ' phần bằng nhau, từ 0 đến A có ' + a + ' phần như thế. Điểm A ứng với phân số ' + ps(a, d) + '.', { v: V('ts', 0, 2, 1 / d, '0,1,2', 'A:' + r2(a / d)) });
  }
  function b3_thuong() {
    var K = pick([['kg gạo', 'túi', 'ki-lô-gam gạo'], ['l sữa', 'chai', 'lít sữa'], ['m vải', 'phần', 'mét vải'], ['cái bánh', 'bạn', 'cái bánh']]), x; do { x = ptg([4, 5, 6, 7, 8, 9]); } while (x[0] < 2);
    return buoc('Chia đều ' + x[0] + ' ' + K[0] + ' cho ' + x[1] + ' ' + K[1] + '. Mỗi ' + K[1] + ' được bao nhiêu ' + K[2] + '? <small>(viết dưới dạng phân số)</small>', [x[0] + ' : ' + x[1] + ' = ' + op(x[0], x[1]) + ' (' + K[2] + ')'], 'Thương của phép chia ' + x[0] + ' : ' + x[1] + ' viết được thành phân số có tử số là số bị chia, mẫu số là số chia: ' + ps(x[0], x[1]) + '.');
  }
  function b3_phanBu() {
    var m = pick([rnd(15, 97), rnd(2023, 2035)]), k = rnd(0, 1), sm = String(m), s1 = String(m + 1), s2 = String(m + 2), P = function (a, d) { return FR(a, d); };
    if (!k) return buoc('Không quy đồng, so sánh ' + P(sm, s1) + ' và ' + P(s1, s2) + ':', ['1 − ' + P(sm, s1) + ' = ' + FR(1, b(m + 1)) + ' ; &nbsp; 1 − ' + P(s1, s2) + ' = ' + FR(1, b(m + 2)), P(1, s1) + ' {>} ' + P(1, s2) + ' nên ' + P(sm, s1) + ' {<} ' + P(s1, s2)], 'So sánh phần còn thiếu để bằng 1: phân số nào thiếu nhiều hơn thì phân số đó bé hơn.', { dau: '<=>', nam: 1 });
    return buoc('Không quy đồng, so sánh ' + P(s1, sm) + ' và ' + P(s2, s1) + ':', [P(s1, sm) + ' − 1 = ' + FR(1, b(m)) + ' ; &nbsp; ' + P(s2, s1) + ' − 1 = ' + FR(1, b(m + 1)), P(1, sm) + ' {>} ' + P(1, s1) + ' nên ' + P(s1, sm) + ' {>} ' + P(s2, s1)], 'So sánh phần hơn 1: phân số nào hơn 1 nhiều hơn thì phân số đó lớn hơn.', { dau: '<=>', nam: 1 });
  }
  function b3_giua() {
    var x, y, M, z = 0; do { x = ptg([2, 3, 4, 5, 6]); y = ptg([2, 3, 4, 5, 6, 8]); M = lcm(x[1], y[1]) * pick([1, 2]); } while ((x[1] === y[1] || M > 48 || x[0] * M / x[1] + 2 !== y[0] * M / y[1]) && z++ < 5000); if (x[0] * M / x[1] + 2 !== y[0] * M / y[1]) return b3_giua(); var u = x[0] * M / x[1];
    return buoc('Tìm số tự nhiên thích hợp: ' + ps(x[0], x[1]) + ' < ' + ps('?', M) + ' < ' + ps(y[0], y[1]), [ps(x[0], x[1]) + ' = ' + ot(u, M) + ' ; &nbsp; ' + ps(y[0], y[1]) + ' = ' + ot(u + 2, M), 'Số cần tìm là ' + b(u + 1)], 'Đưa hai phân số về mẫu số ' + M + '. Số ở giữa ' + u + ' và ' + (u + 2) + ' là ' + (u + 1) + '.');
  }
  function b3_nua() {
    var d = [], s = [], z = 0; while ((d.length < 3 || s.length < 3) && z++ < 400) { var x = ptg([5, 7, 9, 10, 11, 12, 13, 15, 16]), h = Math.abs(2 * x[0] - x[1]); if (h > 3 || h === 0) continue; var t = tt(x[0], x[1]), L = 2 * x[0] > x[1] ? d : s; if (L.length < 3 && L.indexOf(t) < 0) L.push(t); }
    return nhieu('Phân số nào <b>lớn hơn ' + ps(1, 2) + '</b>?', d, s, 'Lấy tử số nhân 2 rồi so với mẫu số: nếu lớn hơn mẫu số thì phân số lớn hơn ' + ps(1, 2) + '. Ví dụ ' + d[0].replace('/', ' phần ') + ': ' + d[0].split('/')[0] + ' × 2 = ' + 2 * d[0].split('/')[0] + ' > ' + d[0].split('/')[1] + '.');
  }
  function b3_themVao() {
    var x, k, a, d, t, z = 0; do { x = ptg([3, 4, 5, 6]); k = rnd(2, 5); a = x[0] * k; d = x[1] * k; t = rnd(2, Math.max(2, a - 1)); } while ((t >= a || gcd(a - t, d - t) > 1) && z++ < 500); if (t >= a) return b3_themVao();
    return buoc('Cộng cùng một số tự nhiên vào cả tử số và mẫu số của ' + ps(a - t, d - t) + ' thì được phân số bằng ' + ps(x[0], x[1]) + '. Tìm số đó.', ['Mẫu số hơn tử số: ' + b(d - a) + ' đơn vị (không thay đổi)', 'Phân số mới là ' + ps(x[0], x[1]) + ' = ' + op(a, d), 'Số đã cộng là ' + b(t)], 'Hiệu của mẫu số và tử số không đổi, bằng ' + (d - a) + '. Phân số bằng ' + ps(x[0], x[1]) + ' có hiệu ' + (d - a) + ' là ' + ps(a, d) + '. Số đã cộng: ' + a + ' − ' + (a - t) + ' = ' + t + '.');
  }
  function b3_tongTuMau() {
    var x = ptg([3, 4, 5, 7, 8]), k = rnd(3, 9), t = (x[0] + x[1]) * k;
    return buoc('Một phân số có tổng của tử số và mẫu số là ' + t + ', rút gọn thì được ' + ps(x[0], x[1]) + '. Tìm phân số đó.', ['Tổng số phần bằng nhau: ' + x[0] + ' + ' + x[1] + ' = ' + b(x[0] + x[1]) + ' (phần)', 'Mỗi phần: ' + t + ' : ' + b(x[0] + x[1]) + ' = ' + b(k), 'Phân số cần tìm là ' + op(x[0] * k, x[1] * k)], 'Coi tử số là ' + x[0] + ' phần, mẫu số là ' + x[1] + ' phần, mỗi phần là ' + k + '. Phân số đó là ' + ps(x[0] * k, x[1] * k) + '.');
  }
  function b3_cungGiaTri() {
    var x = ptg([3, 4, 5, 6, 7]), K = lay(mang(2, 9), 3), dg = K.map(function (k) { return tt(x[0] * k, x[1] * k); }), sg = [tt(x[0] + 2, x[1] + 2), tt(x[0] * 3, x[1] * 2), tt(x[0] * 4 + 1, x[1] * 4)].filter(function (y) { var p = y.split('/'); return p[0] * x[1] !== p[1] * x[0]; });
    return nhieu('Phân số nào bằng ' + ps(x[0], x[1]) + '?', dg, sg, 'Rút gọn từng phân số: ' + K.map(function (k) { return ps(x[0] * k, x[1] * k) + ' chia cả tử và mẫu cho ' + k; }).join('; ') + ' đều được ' + ps(x[0], x[1]) + '. Cộng cùng một số vào tử và mẫu thì phân số thay đổi.');
  }
  function b3_aiNhieu() {
    var M = pick([20, 24, 30, 40]), L = [], z = 0; while (L.length < 3 && z++ < 300) { var t = rnd(Math.ceil(M / 4), M - 2), g = rg(t, M); if (g[1] > 2 && !L.some(function (y) { return y[2] === t || y[1] === g[1]; })) L.push([g[0], g[1], t]); } if (L.length < 3) return b3_aiNhieu();
    var N = sample(NM, 3), K = pick(['Ba bạn cùng đọc một quyển truyện.|đã đọc được {p} quyển truyện|đọc được nhiều nhất|đọc được ít nhất', 'Ba bạn cùng bơi ở một bể bơi dài.|bơi được {p} chiều dài bể|bơi được xa nhất|bơi được gần nhất', 'Ba bạn có ba chai nước giống nhau.|đã uống {p} chai nước|uống nhiều nhất|uống ít nhất']).split('|'), o = L.map(function (x, i) { return [x[2], N[i], x]; }).sort(function (x, y) { return y[0] - x[0]; });
    return xep(K[0] + ' ' + L.map(function (x, i) { return N[i] + ' ' + K[1].replace('{p}', ps(x[0], x[1])); }).join(', ') + '.<br>Xếp tên các bạn từ người <b>' + K[2] + '</b> đến người ' + K[3] + ':', o.map(function (x) { return x[1]; }), 'Quy đồng về mẫu số ' + M + ': ' + o.map(function (x) { return x[1] + ' ' + ps(x[0], M); }).join('; ') + '.', { key: 'b3an' + L.join() + N.join() });
  }
  function b3_demX() {
    var c = pick([12, 18, 20, 24, 30]), x = ptg([3, 4, 5, 6]), k = rnd(1, 2), z = 0; while ((c % x[1] || x[0] * k * c / x[1] < 4) && z++ < 200) { x = ptg([3, 4, 5, 6]); } if (c % x[1]) return b3_demX(); var u = x[0] * c / x[1];
    return buoc('Có bao nhiêu số tự nhiên khác 0 thay được vào dấu <b>?</b> để ' + ps('?', c) + ' < ' + ps(x[0], x[1]) + '?', [ps(x[0], x[1]) + ' = ' + ot(u, c), 'Số lớn nhất thay được là ' + b(u - 1), 'Có tất cả ' + b(u - 1) + ' số thay được'], 'Tử số phải bé hơn ' + u + ' nên thay được các số từ 1 đến ' + (u - 1) + ', có ' + (u - 1) + ' số.', { k: k });
  }
  them(3, [b3_rutGon, b3_quyDong, b3_xep, b3_bangNhau, b3_nhom, b3_hinh, b3_tia, b3_thuong], [b3_phanBu, b3_giua, b3_nua, b3_themVao, b3_tongTuMau, b3_cungGiaTri, b3_aiNhieu, b3_demX]);

  /* ---------- Bài 4. Phân số thập phân ---------- */
  function b4_viet() {
    var x = ptg([4, 5, 20, 25, 50]), k = 100 / x[1];
    return buoc('Viết ' + ps(x[0], x[1]) + ' thành phân số thập phân có mẫu số là 100 và 1 000:', [ps(x[0], x[1]) + ' = ' + ot(x[0] * k, 100) + ' = ' + ot(x[0] * k * 10, 1000)], '100 : ' + x[1] + ' = ' + k + ' nên nhân cả tử số và mẫu số với ' + k + ', được ' + ps(x[0] * k, 100) + '. Nhân tiếp với 10, được ' + ps(x[0] * k * 10, 1000) + '.');
  }
  function b4_thuGon() {
    var M = pick([10, 100, 1000]), k = rnd(2, 9), a; do { a = rnd(3, M === 10 ? 9 : 97); } while (a % 10 === 0);
    return buoc('Viết ' + ps(a * k, M * k) + ' thành phân số thập phân bằng cách <b>chia</b> cả tử số và mẫu số cho cùng một số:', [ps(a * k, M * k) + ' = ' + FR(S(a * k) + ' : ' + b(k), S(M * k) + ' : ' + b(k)) + ' = ' + ot(a, M)], S(M * k) + ' : ' + k + ' = ' + S(M) + ' nên chia cả tử số và mẫu số cho ' + k + ', được ' + ps(a, M) + '.');
  }
  function b4_chon() {
    var dg = [tt(rnd(1, 9), 10), tt(rnd(11, 99), 100), tt(rnd(3, 999), 1000), tt(rnd(11, 29), 10)], sg = [tt(10, rnd(3, 9)), tt(100, rnd(11, 99)), tt(rnd(1, 9), 20), tt(rnd(3, 49), 50), tt(rnd(3, 19), 30), tt(rnd(1, 4), 5)];
    return nhieu('Phân số nào là <b>phân số thập phân</b>?', lay(dg, 3), lay(sg, 3), 'Phân số thập phân có <b>mẫu số</b> là 10; 100; 1 000; … Mẫu số 20, 30, 50 không phải, dù tận cùng là chữ số 0.');
  }
  function b4_tia() {
    var a = rnd(1, 9), c; do { c = rnd(11, 19); } while (c === 10 + a);
    return buoc('Trên tia số, mỗi đơn vị được chia thành 10 phần bằng nhau. Viết phân số thập phân ứng với điểm A và điểm B:', ['A: ' + op(a, 10) + ' ; &nbsp; B: ' + op(c, 10)], 'Mỗi phần là ' + ps(1, 10) + '. Từ 0 đến A có ' + a + ' phần: ' + ps(a, 10) + '; từ 0 đến B có ' + c + ' phần: ' + ps(c, 10) + '.', { v: V('ts', 0, 2, 0.1, '0,1,2', 'A:' + a / 10 + ',B:' + c / 10) });
  }
  function b4_soSanh() {
    var a = rnd(1, 9), M = pick([100, 1000]), k = M / 10, c; do { c = a * k + pick([-1, 1]) * rnd(1, k - 1); } while (c <= 0); var dau = a * k > c ? '>' : '<';
    return buoc('So sánh ' + ps(a, 10) + ' và ' + ps(c, M) + ':', [ps(a, 10) + ' = ' + ot(a * k, M), 'Vậy ' + ps(a, 10) + ' {' + dau + '} ' + ps(c, M)], 'Đưa về cùng mẫu số ' + S(M) + ': ' + S(a * k) + ' ' + dau + ' ' + S(c) + '. ' + (c > a ? 'Tử số ' + c + ' trông lớn hơn ' + a + ' nhưng mẫu' : 'Mẫu') + ' số khác nhau, phải quy đồng rồi mới so sánh.', { dau: '<=>' });
  }
  function b4_xep() {
    var L = [], z = 0; while (L.length < 4 && z++ < 300) { var k = L.length % 2 ? 100 : 10, a = k === 10 ? rnd(2, 9) : rnd(11, 98); if (k === 100 && a % 10 === 0) continue; var v = a * 100 / k; if (!L.some(function (x) { return x[0] === v; })) L.push([v, tt(a, k), ps(a, k)]); } L.sort(function (x, y) { return y[0] - x[0]; });
    return xep('Xếp các phân số thập phân theo thứ tự <b>từ lớn đến bé</b>:', L.map(function (x) { return x[1]; }), 'Quy đồng về mẫu số 100, các tử số lần lượt là ' + L.map(function (x) { return x[0]; }).join('; ') + '. Thứ tự đúng: ' + L.map(function (x) { return x[2]; }).join(' > ') + '.', { big: true, finish: function (a) { return a.join(' > '); } });
  }
  function b4_noi() {
    var L = lay([[1, 2, 5, 10], [3, 5, 6, 10], [2, 5, 4, 10], [3, 4, 75, 100], [1, 4, 25, 100], [7, 20, 35, 100], [9, 25, 36, 100], [11, 50, 22, 100], [1, 8, 125, 1000], [3, 8, 375, 1000], [5, 4, 125, 100], [13, 20, 65, 100]], 4);
    return noi('Nối mỗi phân số với phân số thập phân bằng nó:', L.map(function (x) { return [tt(x[0], x[1]), tt(x[2], x[3])]; }), 'Nhân cả tử số và mẫu số với cùng một số để mẫu số thành 10; 100; 1 000: ' + L.map(function (x) { return ps(x[0], x[1]) + ' = ' + ps(x[2], x[3]); }).join('; ') + '.', { big: true });
  }
  function b4_doi() {
    var K = pick([['cm', 'm', 100], ['dm', 'm', 10], ['mm', 'm', 1000], ['g', 'kg', 1000], ['mm', 'dm', 100], ['ml', 'l', 1000], ['cm', 'dm', 10]]), a = rnd(3, K[2] === 10 ? 9 : K[2] === 100 ? 97 : 989); if (a % 10 === 0) a++;
    return buoc('Viết số đo dưới dạng phân số thập phân:', [a + ' ' + K[0] + ' = ' + op(a, K[2]) + ' ' + K[1]], '1 ' + K[1] + ' = ' + S(K[2]) + ' ' + K[0] + ' nên 1 ' + K[0] + ' = ' + ps(1, K[2]) + ' ' + K[1] + ', ' + a + ' ' + K[0] + ' = ' + ps(a, K[2]) + ' ' + K[1] + '.');
  }
  function b4_duoc() {
    var dg = lay([[3, 8], [7, 40], [9, 12], [6, 15], [11, 25], [21, 28], [3, 16], [9, 20], [12, 30], [13, 50]], 3), sg = lay([[2, 3], [5, 6], [4, 7], [1, 9], [7, 12], [8, 15], [5, 11], [10, 14]], 3);
    return nhieu('Phân số nào viết được thành phân số thập phân?', dg.map(function (x) { return tt(x[0], x[1]); }), sg.map(function (x) { return tt(x[0], x[1]); }), 'Rút gọn về tối giản trước. Mẫu số nhân lên được thành 10; 100; 1 000; … thì viết được: ' + dg.map(function (x) { var g = rg(x[0], x[1]), M = [10, 100, 1000, 10000].find(function (m) { return m % g[1] === 0; }); return ps(x[0], x[1]) + ' = ' + ps(g[0] * M / g[1], M); }).join('; ') + '.');
  }
  function b4_haiBuoc() {
    var x = ptg([4, 5, 20, 25]), k = pick([3, 6, 7, 9, 11, 12]), M = 100;
    return buoc('Rút gọn ' + ps(x[0] * k, x[1] * k) + ' rồi viết thành phân số thập phân có mẫu số 100:', [ps(x[0] * k, x[1] * k) + ' = ' + op(x[0], x[1]) + ' = ' + ot(x[0] * M / x[1], M)], 'Chia cả tử số và mẫu số cho ' + k + ' được phân số tối giản ' + ps(x[0], x[1]) + '. Rồi nhân cả tử số và mẫu số với ' + M / x[1] + ' được ' + ps(x[0] * M / x[1], M) + '.');
  }
  function b4_dem() {
    var y, x, z = 0; do { x = ptg([4, 5, 10, 20, 25]); y = ptg([4, 5, 10, 20, 25]); } while ((x[1] === y[1] || y[0] * 100 / y[1] - x[0] * 100 / x[1] < 3 || y[0] * 100 / y[1] - x[0] * 100 / x[1] > 20) && z++ < 999); var u = x[0] * 100 / x[1], v = y[0] * 100 / y[1]; if (v - u < 3) return b4_dem();
    return buoc('Có bao nhiêu phân số thập phân có mẫu số 100, lớn hơn ' + ps(x[0], x[1]) + ' và bé hơn ' + ps(y[0], y[1]) + '?', [ps(x[0], x[1]) + ' = ' + ot(u, 100) + ' ; &nbsp; ' + ps(y[0], y[1]) + ' = ' + ot(v, 100), 'Có tất cả ' + b(v - u - 1) + ' phân số'], 'Tử số là các số tự nhiên từ ' + (u + 1) + ' đến ' + (v - 1) + ', có ' + (v - u - 1) + ' số.');
  }
  function b4_vuon() {
    var a = pick([[1, 4], [2, 5], [3, 10], [1, 5], [7, 20], [9, 25]]), c = rnd(12, 38), u = a[0] * 100 / a[1], r = 100 - u - c, K = pick([['Một khu vườn dùng {p} diện tích trồng rau, {q} diện tích trồng hoa, phần còn lại làm lối đi.', 'Trồng rau và hoa', 'Làm lối đi'], ['Mẹ dành {p} tiền lương để mua thức ăn, {q} tiền lương cho các con đi học, phần còn lại để tiết kiệm.', 'Mua thức ăn và cho con đi học', 'Để tiết kiệm'], ['Một thư viện có {p} số sách là truyện, {q} số sách là sách khoa học, còn lại là sách tham khảo.', 'Truyện và sách khoa học', 'Sách tham khảo']]);
    return buoc(K[0].replace('{p}', ps(a[0], a[1])).replace('{q}', ps(c, 100)) + ' Viết các phần dưới dạng phân số có mẫu số 100:', [ps(a[0], a[1]) + ' = ' + ot(u, 100), K[1] + ': ' + ot(u, 100) + ' + ' + ps(c, 100) + ' = ' + ot(u + c, 100), K[2] + ': ' + ot(r, 100)], ps(a[0], a[1]) + ' = ' + ps(u, 100) + '. Cả hai phần: ' + ps(u + c, 100) + '. Coi tất cả là ' + ps(100, 100) + ' thì phần còn lại là ' + ps(100, 100) + ' − ' + ps(u + c, 100) + ' = ' + ps(r, 100) + '.');
  }
  function b4_timX() {
    var x = ptg([4, 5, 20, 25, 50]), u = x[0] * 100 / x[1];
    if (Math.random() < 0.5) return so('Tìm số tự nhiên thích hợp: ' + ps('?', x[1]) + ' = ' + ps(u, 100), x[0], '', '100 : ' + x[1] + ' = ' + 100 / x[1] + ' nên chia cả tử số và mẫu số của ' + ps(u, 100) + ' cho ' + 100 / x[1] + ': ' + u + ' : ' + 100 / x[1] + ' = ' + x[0] + '.');
    return so('Tìm số tự nhiên thích hợp: ' + ps(x[0], '?') + ' = ' + ps(u, 100), x[1], '', u + ' : ' + x[0] + ' = ' + u / x[0] + ' nên chia cả tử số và mẫu số của ' + ps(u, 100) + ' cho ' + u / x[0] + ': 100 : ' + u / x[0] + ' = ' + x[1] + '.');
  }
  function b4_xepNguoi() {
    var L = [], z = 0, T = [[1, 2], [3, 4], [4, 5], [3, 5], [7, 10], [13, 20], [17, 25], [9, 10], [31, 50], [71, 100], [69, 100]]; L = lay(T, 4).map(function (x) { return [x[0] * 100 / x[1], x]; }).sort(function (x, y) { return y[0] - x[0]; }); var N = sample(NM, 4), o = lay(mang(0, 3), 4);
    return xep('Bốn bạn cùng làm một bài kiểm tra trên máy. Phần câu trả lời đúng của mỗi bạn là: ' + o.map(function (i) { return N[i] + ' ' + ps(L[i][1][0], L[i][1][1]); }).join('; ') + '.<br>Xếp tên từ bạn làm đúng <b>nhiều nhất</b> đến bạn làm đúng ít nhất:', N, 'Viết các phân số về mẫu số 100: ' + N.map(function (x, i) { return x + ' ' + ps(L[i][0], 100); }).join('; ') + '.', { key: 'b4n' + N.join() + L.join() });
  }
  function b4_saiO() {
    var x = ptg([4, 5, 20, 25]), k = 100 / x[1], K = rnd(0, 2), nm = pick(NM), T = [tt(x[0] * k, 100), tt(x[0], 100), tt(x[0] + 100 - x[1], 100)], L = ['Bạn làm đúng', 'Sai vì chưa nhân tử số', 'Sai vì cộng thêm chứ không nhân'], v = x[0] + '/' + x[1], ok = [0, 1, 2][K];
    return thu(nm + ' viết ' + ps(x[0], x[1]) + ' = ' + ps.apply(null, T[K].split('/')) + '. Bạn làm đúng hay sai?', L, ok, 'Phải nhân cả tử số và mẫu số với cùng một số: 100 : ' + x[1] + ' = ' + k + ' nên ' + ps(x[0], x[1]) + ' = ' + FR(x[0] + ' × ' + k, x[1] + ' × ' + k) + ' = ' + ps(x[0] * k, 100) + '.', { l: 'list', k: v + K });
  }
  function b4_tongTP() {
    var a = rnd(1, 7), c = rnd(3, 99 - a * 10 - 1), M = pick([100, 1000]), k = M / 10; if (M === 1000) c = rnd(11, 999 - a * 100 - 1);
    return buoc('Tính: ' + ps(a, 10) + ' + ' + ps(c, M), ['Đưa về cùng mẫu số: ' + ps(a, 10) + ' = ' + ot(a * k, M), ps(a, 10) + ' + ' + ps(c, M) + ' = ' + ot(a * k + c, M)], ps(a * k, M) + ' + ' + ps(c, M) + ' = ' + ps(a * k + c, M) + '.');
  }
  them(4, [b4_viet, b4_thuGon, b4_chon, b4_tia, b4_soSanh, b4_xep, b4_noi, b4_doi], [b4_duoc, b4_haiBuoc, b4_dem, b4_vuon, b4_timX, b4_xepNguoi, b4_saiO, b4_tongTP]);

  /* ---------- Bài 5. Ôn tập các phép tính với phân số ---------- */
  function b5_cong() {
    var x = ptg([2, 3, 4, 5, 6]), k = rnd(2, 4), d = x[1] * k, u = x[0] * k, c, tru = Math.random() < 0.45, z = 0; do { c = rnd(1, d - 1); } while ((tru ? c >= u : false) && z++ < 60); if (tru && c >= u) return b5_cong(); var r = tru ? u - c : u + c, dau = tru ? ' − ' : ' + ';
    return buoc('Tính rồi rút gọn (nếu được): ' + ps(x[0], x[1]) + dau + ps(c, d), [ps(x[0], x[1]) + dau + ps(c, d) + ' = ' + ot(u, d) + dau + ps(c, d) + ' = ' + kq(r, d)], 'Quy đồng: ' + ps(x[0], x[1]) + ' = ' + ps(u, d) + '. ' + (tru ? 'Trừ' : 'Cộng') + ' hai tử số, giữ nguyên mẫu số: ' + ps(r, d) + (gcd(r, d) > 1 ? ' = ' + kt(r, d) : '') + '.');
  }
  function b5_nhanChia() {
    var x = ptg([3, 4, 5, 6, 7, 8]), y = ptg([2, 3, 4, 5, 6, 9]), chia = Math.random() < 0.5, a, d; if (chia) { a = x[0] * y[1]; d = x[1] * y[0]; } else { a = x[0] * y[0]; d = x[1] * y[1]; } if (gcd(a, d) === 1) return b5_nhanChia();
    return buoc('Tính rồi rút gọn: ' + ps(x[0], x[1]) + (chia ? ' : ' : ' × ') + ps(y[0], y[1]), [ps(x[0], x[1]) + (chia ? ' : ' + ps(y[0], y[1]) + ' = ' + ps(x[0], x[1]) + ' × ' + op(y[1], y[0]) : ' × ' + ps(y[0], y[1]) + ' = ' + op(a, d)), '= ' + (chia ? op(a, d) + ' = ' : '') + kq(a, d)], (chia ? 'Chia cho một phân số là nhân với phân số đó đảo ngược. ' : 'Nhân tử số với tử số, mẫu số với mẫu số. ') + 'Kết quả ' + ps(a, d) + ' rút gọn được ' + kt(a, d) + '.');
  }
  function b5_cua() {
    var x = ptg([3, 4, 5, 6, 8]), k = rnd(6, 24), t = x[1] * k, K = pick([['Một trại hè có {t} bạn, trong đó {p} số bạn là nữ. Hỏi có bao nhiêu bạn nữ?', 'bạn'], ['Bác An thu được {t} kg cà chua và đã bán {p} số đó. Hỏi bác đã bán bao nhiêu ki-lô-gam cà chua?', 'kg'], ['Con đường từ thành phố về quê ngoại dài {t} km, đã trải nhựa {p} con đường. Hỏi đã trải nhựa bao nhiêu ki-lô-mét?', 'km'], ['Một cuộn dây dài {t} m, chú thợ đã dùng {p} cuộn dây. Hỏi chú đã dùng bao nhiêu mét dây?', 'm']]);
    return so(K[0].replace('{t}', t).replace('{p}', ps(x[0], x[1])), x[0] * k, K[1], 'Tìm phân số của một số thì lấy số đó nhân với phân số: ' + t + ' × ' + ps(x[0], x[1]) + ' = ' + x[0] * k + ' (' + K[1] + ').');
  }
  function b5_tim() {
    var x = ptg([2, 3, 4, 5]), k = rnd(2, 3), d = x[1] * k, u = x[0] * k, c, t = rnd(0, 2), r, q, e;
    if (t === 0) { do { c = rnd(u + 1, u + d); } while (c === u); r = rg(c - u, d); q = '<span class="blank">?</span> + ' + ps(x[0], x[1]) + ' = ' + ps(c, d); e = 'Số hạng chưa biết: ' + ps(c, d) + ' − ' + ps(x[0], x[1]) + ' = ' + ps(c, d) + ' − ' + ps(u, d); }
    if (t === 1) { c = rnd(1, d - 1); r = rg(c + u, d); q = '<span class="blank">?</span> − ' + ps(x[0], x[1]) + ' = ' + ps(c, d); e = 'Số bị trừ: ' + ps(c, d) + ' + ' + ps(x[0], x[1]) + ' = ' + ps(c, d) + ' + ' + ps(u, d); }
    if (t === 2) { var y = ptg([3, 4, 5, 7]); r = rg(y[0] * x[1], y[1] * x[0]); q = '<span class="blank">?</span> × ' + ps(x[0], x[1]) + ' = ' + ps(y[0], y[1]); e = 'Thừa số chưa biết: ' + ps(y[0], y[1]) + ' : ' + ps(x[0], x[1]) + ' = ' + ps(y[0], y[1]) + ' × ' + ps(x[1], x[0]); }
    if (r[1] === 1) return b5_tim();
    return buoc('Tìm phân số thích hợp (viết phân số tối giản): ' + q, ['Số cần tìm là ' + op(r[0], r[1])], e + ' = ' + ps(r[0], r[1]) + '.');
  }
  function b5_bieuThuc() {
    var x = ptg([2, 3, 4]), y = ptg([3, 4, 5]), a = x[0] * y[0], d = x[1] * y[1], g = rg(a, d), m = g[1] * pick([1, 2]), c = rnd(1, m - 1), r = rg(g[0] * m / g[1] + c, m);
    return buoc('Tính giá trị của biểu thức: ' + ps(x[0], x[1]) + ' × ' + ps(y[0], y[1]) + ' + ' + ps(c, m) + ' <small>(rút gọn các kết quả)</small>', [ps(x[0], x[1]) + ' × ' + ps(y[0], y[1]) + ' = ' + kq(a, d), kq(a, d) + ' + ' + ps(c, m) + ' = ' + kq(r[0], r[1])], 'Nhân trước, cộng sau. Tích là ' + kt(a, d) + '. Cộng với ' + ps(c, m) + ' được ' + kt(r[0], r[1]) + '.');
  }
  function b5_hcn() {
    var d = pick([2, 3, 4, 5]), k = rnd(1, 3), x = ptg([3, 4, 5]), y = [x[0] * k + 1, x[1] * k]; if (gcd(y[0], y[1]) > 1 || k === 1) return b5_hcn(); var a = rg(x[0] * y[0], x[1] * y[1]), c = rg(2 * (x[0] * k + y[0]), x[1] * k), K = pick(['tấm kính', 'tấm bìa', 'mảnh gỗ']), dai = y[0] * x[1] > x[0] * y[1] ? y : x, rong = dai === y ? x : y;
    return buoc('Một ' + K + ' hình chữ nhật dài ' + ps(dai[0], dai[1]) + ' m, rộng ' + ps(rong[0], rong[1]) + ' m. Tính chu vi và diện tích ' + K + ' <small>(viết phân số tối giản)</small>:', ['Chu vi: ' + kq(c[0], c[1]) + ' m', 'Diện tích: ' + kq(a[0], a[1]) + ' m²'], 'Chu vi: (' + ps(dai[0], dai[1]) + ' + ' + ps(rong[0], rong[1]) + ') × 2 = ' + kt(c[0], c[1]) + ' (m). Diện tích: ' + ps(dai[0], dai[1]) + ' × ' + ps(rong[0], rong[1]) + ' = ' + kt(a[0], a[1]) + ' (m²).', { k: d });
  }
  function b5_noi() {
    var L = [], z = 0; while (L.length < 4 && z++ < 200) { var x = ptg([2, 3, 4, 5, 6]), m = rnd(2, 6), t = L.length, q, r; if (t === 0) { q = tt(x[0], x[1]) + ' × ' + m; r = rg(x[0] * m, x[1]); } if (t === 1) { q = tt(x[0], x[1]) + ' : ' + m; r = rg(x[0], x[1] * m); } if (t === 2) { q = m + ' : ' + tt(x[0], x[1]); r = rg(m * x[1], x[0]); } if (t === 3) { q = m + ' − ' + tt(x[0], x[1]); r = [m * x[1] - x[0], x[1]]; } var s = r[1] === 1 ? String(r[0]) : tt(r[0], r[1]); if (L.some(function (y) { return y[1] === s; })) continue; L.push([q, s]); }
    return noi('Nối mỗi phép tính với kết quả đúng:', L, 'Viết số tự nhiên thành phân số có mẫu số là 1 rồi tính: nhân tử với tử; chia thì nhân với phân số đảo ngược; trừ thì quy đồng.', { big: true });
  }
  function b5_so1() {
    var a = rnd(6, 45), x = ptg([3, 4, 5, 7, 8]), y = [x[1], x[0]], L = [[S(a) + ' × ' + tt(x[0], x[1]), 0], [S(a) + ' × ' + tt(y[0], y[1]), 1], [S(a) + ' : ' + tt(x[0], x[1]), 1], [S(a) + ' : ' + tt(y[0], y[1]), 0]];
    return nhieu('Không cần tính, biểu thức nào có kết quả <b>lớn hơn ' + a + '</b>?', L.filter(function (z) { return z[1]; }).map(function (z) { return z[0]; }), L.filter(function (z) { return !z[1]; }).map(function (z) { return z[0]; }), 'Nhân với phân số lớn hơn 1 thì kết quả lớn hơn ' + a + '; nhân với phân số bé hơn 1 thì kết quả bé hơn. Phép chia thì ngược lại: chia cho phân số bé hơn 1 được kết quả lớn hơn ' + a + '.');
  }
  function b5_conLai() {
    var x = ptg([3, 4, 5]), y = ptg([2, 3, 4]), k = rnd(4, 12), t = x[1] * y[1] * k, c = t - t * x[0] / x[1], e = c * y[0] / y[1], K = pick([['Một quyển truyện dày {t} trang.', 'Ngày thứ nhất Lan đọc {p} số trang, ngày thứ hai đọc {q} số trang còn lại.', 'Ngày thứ nhất đọc', 'Ngày thứ hai đọc', 'Còn lại', 'trang'], ['Một cửa hàng có {t} kg gạo.', 'Buổi sáng bán {p} số gạo, buổi chiều bán {q} số gạo còn lại.', 'Buổi sáng bán', 'Buổi chiều bán', 'Còn lại', 'kg']]);
    return buoc(K[0].replace('{t}', t) + ' ' + K[1].replace('{p}', ps(x[0], x[1])).replace('{q}', ps(y[0], y[1])), [K[2] + ': ' + b(t - c) + ' ' + K[5], K[3] + ': ' + b(e) + ' ' + K[5], K[4] + ': ' + b(c - e) + ' ' + K[5]], K[2] + ': ' + t + ' × ' + ps(x[0], x[1]) + ' = ' + (t - c) + '. Còn ' + t + ' − ' + (t - c) + ' = ' + c + '. ' + K[3] + ': ' + c + ' × ' + ps(y[0], y[1]) + ' = ' + e + ' (phân số của số <b>còn lại</b>, không phải của ' + t + '). Còn lại: ' + c + ' − ' + e + ' = ' + (c - e) + '.');
  }
  function b5_dayTich() {
    var m = rnd(6, 12), k = rnd(0, 1), L = mang(2, 4);
    if (k) return buoc('Tính nhanh: ' + L.map(function (x) { return ps(x - 1, x); }).join(' × ') + ' × … × ' + ps(m - 1, m), ['Các thừa số giống nhau ở tử và mẫu rút gọn hết, còn lại ' + op(1, m)], 'Mẫu số của phân số trước bằng tử số của phân số sau nên rút gọn được hết, chỉ còn tử số đầu tiên là 1 và mẫu số cuối cùng là ' + m + ': ' + ps(1, m) + '.');
    return buoc('Tính nhanh: ' + L.map(function (x) { return '(1 + ' + ps(1, x) + ')'; }).join(' × ') + ' × … × (1 + ' + ps(1, m) + ')', ['1 + ' + ps(1, 2) + ' = ' + ot(3, 2) + ' ; &nbsp; 1 + ' + ps(1, 3) + ' = ' + ot(4, 3), 'Rút gọn các tử và mẫu giống nhau, tích là ' + kq(m + 1, 2)], 'Các thừa số là ' + ps(3, 2) + '; ' + ps(4, 3) + '; ' + ps(5, 4) + '; …; ' + ps(m + 1, m) + '. Rút gọn còn ' + ps(m + 1, 2) + (m % 2 ? ' = ' + (m + 1) / 2 : '') + '.');
  }
  function b5_saiPhan() {
    var m = rnd(6, 12);
    return buoc('Tính nhanh: ' + mang(1, 3).map(function (x) { return FR(1, x + ' × ' + (x + 1)); }).join(' + ') + ' + … + ' + FR(1, (m - 1) + ' × ' + m), [FR(1, '1 × 2') + ' = 1 − ' + om(1, 2) + ' ; &nbsp; ' + FR(1, '2 × 3') + ' = ' + ps(1, 2) + ' − ' + om(1, 3), 'Cộng lại, các số ở giữa hết đi: 1 − ' + om(1, m) + ' = ' + op(m - 1, m)], 'Mỗi phân số viết được thành hiệu của hai phân số có tử số 1. Cộng lại thì các phân số ở giữa trừ hết cho nhau, còn 1 − ' + ps(1, m) + ' = ' + ps(m - 1, m) + '.');
  }
  function b5_thuan() {
    var x = ptg([5, 7, 9, 11]), d = pick([5, 7, 8, 9]), a = rnd(1, d - 1), k = rnd(1, 2), c = d * k - a; if (gcd(a, d) > 1) return b5_thuan();
    return buoc('Tính bằng cách thuận tiện: ' + ps(x[0], x[1]) + ' × ' + ps(a, d) + ' + ' + ps(x[0], x[1]) + ' × ' + ps(c, d), ['= ' + ps(x[0], x[1]) + ' × (' + ps(a, d) + ' + ' + ps(c, d) + ')', '= ' + ps(x[0], x[1]) + ' × ' + b(k), '= ' + kq(x[0] * k, x[1])], ps(a, d) + ' + ' + ps(c, d) + ' = ' + ps(d * k, d) + ' = ' + k + '. Kết quả là ' + kt(x[0] * k, x[1]) + '.');
  }
  function b5_be() {
    var K = pick([[4, 8, 2], [6, 12, 2], [6, 12, 3], [5, 10, 2], [5, 10, 3], [4, 12, 2], [5, 15, 2], [5, 15, 3], [8, 16, 3], [8, 16, 4], [8, 16, 5], [6, 18, 3], [6, 18, 4], [7, 14, 3], [7, 14, 4], [9, 18, 4], [9, 18, 5]]), a = K[0], d = K[1], h = K[2], m = d / a + 1, r = d - m * h;
    return buoc('Một bể không có nước. Vòi thứ nhất mỗi giờ chảy được ' + ps(1, a) + ' bể, vòi thứ hai mỗi giờ chảy được ' + ps(1, d) + ' bể. Mở cả hai vòi trong ' + h + ' giờ. <small>(viết phân số tối giản)</small>', ['Mỗi giờ cả hai vòi chảy được: ' + kq(m, d) + ' bể', 'Trong ' + h + ' giờ chảy được: ' + kq(m * h, d) + ' bể', 'Phần bể chưa có nước: ' + kq(r, d) + ' bể'], ps(1, a) + ' + ' + ps(1, d) + ' = ' + ps(d / a, d) + ' + ' + ps(1, d) + ' = ' + kt(m, d) + ' (bể). Sau ' + h + ' giờ: ' + kt(m, d) + ' × ' + h + ' = ' + kt(m * h, d) + ' (bể). Còn lại: 1 − ' + kt(m * h, d) + ' = ' + kt(r, d) + ' (bể).');
  }
  function b5_timSo() {
    var x = ptg([3, 4, 5, 7, 8]), k = rnd(6, 24), K = pick([['Biết ' + ps(x[0], x[1]) + ' số học sinh khối 5 là {a} bạn.', 'Số học sinh khối 5', 'bạn'], ['Một ô tô đã đi được ' + ps(x[0], x[1]) + ' quãng đường, dài {a} km.', 'Cả quãng đường dài', 'km'], ['Đã bán ' + ps(x[0], x[1]) + ' tấm vải, được {a} m.', 'Cả tấm vải dài', 'm']]); if (x[0] === 1) return b5_timSo();
    return buoc(K[0].replace('{a}', x[0] * k), [ps(1, x[1]) + ' là: ' + x[0] * k + ' : ' + b(x[0]) + ' = ' + b(k) + ' (' + K[2] + ')', K[1] + ': ' + b(k) + ' × ' + x[1] + ' = ' + b(k * x[1]) + ' (' + K[2] + ')'], x[0] + ' phần là ' + x[0] * k + ' nên một phần là ' + k + '; cả ' + x[1] + ' phần là ' + k + ' × ' + x[1] + ' = ' + k * x[1] + ' (' + K[2] + '). Cũng có thể tính ' + x[0] * k + ' : ' + ps(x[0], x[1]) + '.');
  }
  function b5_chiaPhan() {
    var K = pick([['Có {t} l nước mắm rót vào các chai, mỗi chai {p} l.', 'chai', [[3, 4], [1, 2], [2, 3]]], ['Có {t} kg kẹo chia vào các túi, mỗi túi {p} kg.', 'túi', [[1, 4], [2, 5], [3, 10]]], ['Một dải ruy băng dài {t} m được cắt thành các đoạn, mỗi đoạn dài {p} m.', 'đoạn', [[3, 5], [2, 5], [3, 4]]]]), p = pick(K[2]), c = rnd(3, 9) * p[1] , t = c * p[0] / p[1];
    return buoc(K[0].replace('{t}', t).replace('{p}', ps(p[0], p[1])) + ' Hỏi được bao nhiêu ' + K[1] + '?', [t + ' : ' + ps(p[0], p[1]) + ' = ' + t + ' × ' + op(p[1], p[0]) + ' = ' + b(c) + ' (' + K[1] + ')'], 'Tìm xem ' + t + ' gấp bao nhiêu lần ' + ps(p[0], p[1]) + ' thì làm phép chia, tức là nhân với phân số đảo ngược: ' + t + ' × ' + ps(p[1], p[0]) + ' = ' + c + '.');
  }
  function b5_choSai() {
    var x = ptg([3, 4, 5, 7]), y = ptg([2, 3, 5, 6]), k = rnd(0, 3), nm = pick(NM), P = function (a) { return ps(a[0], a[1]); }, q, v, i; if (x[1] === y[1]) return b5_choSai();
    if (k === 0) { q = P(x) + ' + ' + P(y); v = q + ' = ' + ps(x[0] + y[0], x[1] + y[1]); i = 0; }
    if (k === 1) { q = P(x) + ' : ' + P(y); v = q + ' = ' + P([x[1], x[0]]) + ' × ' + P(y) + ' = ' + ps(x[1] * y[0], x[0] * y[1]); i = 1; }
    if (k === 2) { q = P(x) + ' × ' + P(y); v = q + ' = ' + ps(x[0] * y[1], x[1] * y[0]); i = 2; }
    if (k === 3) { q = P(x) + ' : ' + P(y); v = q + ' = ' + P(x) + ' × ' + P([y[1], y[0]]) + ' = ' + ps(x[0] * y[1], x[1] * y[0]); i = 3; }
    var E = ['Khác mẫu số thì phải quy đồng, không được cộng tử với tử, mẫu với mẫu.', 'Phải đảo ngược phân số <b>thứ hai</b> (số chia), giữ nguyên phân số thứ nhất.', 'Nhân hai phân số thì lấy tử nhân tử, mẫu nhân mẫu: ' + ps(x[0] * y[0], x[1] * y[1]) + '.', 'Giữ nguyên phân số thứ nhất, nhân với phân số thứ hai đảo ngược: ' + ps(x[0] * y[1], x[1] * y[0]) + '.'];
    return thu('Xem bài làm của ' + nm + ':<br><b>' + v + '</b><br>Nhận xét nào đúng?', ['Sai, vì chưa quy đồng mẫu số', 'Sai, vì đảo ngược nhầm phân số', 'Sai, vì nhân chéo tử với mẫu', 'Bài làm đúng'], i, E[i], { l: 'list', k: q });
  }
  them(5, [b5_cong, b5_nhanChia, b5_cua, b5_tim, b5_bieuThuc, b5_hcn, b5_noi, b5_so1], [b5_conLai, b5_dayTich, b5_saiPhan, b5_thuan, b5_be, b5_timSo, b5_chiaPhan, b5_choSai]);

  /* ---------- Bài 6. Cộng, trừ hai phân số khác mẫu số ---------- */
  function cap6(max) { var x, y, M; do { x = ptg([2, 3, 4, 5, 6, 7, 8, 9]); y = ptg([2, 3, 4, 5, 6, 7, 8, 9]); M = lcm(x[1], y[1]); } while (M === x[1] || M === y[1] || M > (max || 40)); return [x, y, M]; }   /* hai phân số mà không mẫu nào chia hết cho mẫu kia */
  function b6_quyDong() {
    var c = cap6(), x = c[0], y = c[1], M = c[2], u = x[0] * M / x[1], v = y[0] * M / y[1], tru = u > v && Math.random() < 0.6, r = tru ? u - v : u + v, d = tru ? ' − ' : ' + ';
    return buoc('Quy đồng về mẫu số ' + M + ' rồi tính: ' + ps(x[0], x[1]) + d + ps(y[0], y[1]), [ps(x[0], x[1]) + d + ps(y[0], y[1]) + ' = ' + ot(u, M) + d + ot(v, M), '= ' + ot(r, M)], ps(x[0], x[1]) + ' nhân cả tử và mẫu với ' + M / x[1] + ' được ' + ps(u, M) + '; ' + ps(y[0], y[1]) + ' nhân với ' + M / y[1] + ' được ' + ps(v, M) + '. Kết quả: ' + ps(r, M) + '.');
  }
  function b6_1tru() {
    var x = ptg([5, 7, 8, 9, 10, 12]), a = rnd(2, 6), cong = Math.random() < 0.4, r = cong ? a * x[1] + x[0] : a * x[1] - x[0], d = cong ? ' + ' : ' − ';
    return buoc('Tính: ' + a + d + ps(x[0], x[1]), [a + d + ps(x[0], x[1]) + ' = ' + ot(a * x[1], x[1]) + d + ps(x[0], x[1]) + ' = ' + ot(r, x[1])], 'Viết ' + a + ' thành phân số có mẫu số ' + x[1] + ': ' + a + ' = ' + ps(a * x[1], x[1]) + '. Kết quả: ' + ps(r, x[1]) + '.');
  }
  function b6_rutGon() {
    var c = pick([[6, 10], [6, 15], [10, 15], [6, 14], [12, 20], [15, 20], [10, 14]]), x = ptg([c[0]]), y = ptg([c[1]]), M = lcm(c[0], c[1]), u = x[0] * M / x[1], v = y[0] * M / y[1], tru = u > v && Math.random() < 0.5, r = tru ? u - v : u + v, d = tru ? ' − ' : ' + '; if (gcd(r, M) === 1 || r === M) return b6_rutGon(); var g = gcd(r, M);
    return buoc('Tính rồi rút gọn: ' + ps(x[0], x[1]) + d + ps(y[0], y[1]), [ps(x[0], x[1]) + d + ps(y[0], y[1]) + ' = ' + ot(u, M) + d + ot(v, M), '= ' + ot(r, M) + ' = ' + kq(r, M)], 'Mẫu số chung bé nhất là ' + M + '. ' + ps(r, M) + ' chia cả tử và mẫu cho ' + g + ' được ' + kt(r, M) + '.');
  }
  function b6_tim() {
    var c = cap6(30), x = c[0], y = c[1], M = c[2], u = x[0] * M / x[1], v = y[0] * M / y[1], k = rnd(0, 1), r, q, e; if (k === 0) { r = rg(u + v, M); q = '<span class="blank">?</span> − ' + ps(x[0], x[1]) + ' = ' + ps(y[0], y[1]); e = 'Số bị trừ bằng hiệu cộng số trừ: ' + ps(y[0], y[1]) + ' + ' + ps(x[0], x[1]) + ' = ' + ps(u + v, M); } else { if (u >= v) { var t = x; x = y; y = t; t = u; u = v; v = t; } if (u === v) return b6_tim(); r = rg(v - u, M); q = ps(x[0], x[1]) + ' + <span class="blank">?</span> = ' + ps(y[0], y[1]); e = 'Số hạng chưa biết bằng tổng trừ số hạng đã biết: ' + ps(y[0], y[1]) + ' − ' + ps(x[0], x[1]) + ' = ' + ps(v - u, M); }
    if (r[1] === 1) return b6_tim(); return buoc('Tìm phân số thích hợp (phân số tối giản): ' + q, ['Phân số cần tìm là ' + op(r[0], r[1])], e + (r[1] !== M ? ' = ' + ps(r[0], r[1]) : '') + '.');
  }
  function b6_toan() {
    var c, u, v, z = 0; do { c = cap6(30); u = c[0][0] * c[2] / c[0][1]; v = c[1][0] * c[2] / c[1][1]; } while (u + v >= c[2] && z++ < 999); if (u + v >= c[2]) return b6_toan(); var K = pick([['Một vòi nước giờ thứ nhất chảy được {p} bể, giờ thứ hai chảy được {q} bể.', 'Hai giờ chảy được', 'Còn lại', 'bể'], ['Một đội làm đường ngày thứ nhất sửa được {p} con đường, ngày thứ hai sửa được {q} con đường.', 'Hai ngày sửa được', 'Còn phải sửa', 'con đường'], ['Hoa làm bài tập, buổi sáng làm được {p} số bài, buổi chiều làm được {q} số bài.', 'Cả ngày làm được', 'Còn lại', 'số bài']]);
    return buoc(K[0].replace('{p}', ps(c[0][0], c[0][1])).replace('{q}', ps(c[1][0], c[1][1])) + ' <small>(viết phân số tối giản)</small>', [K[1] + ': ' + kq(u + v, c[2]) + ' ' + K[3], K[2] + ': ' + kq(c[2] - u - v, c[2]) + ' ' + K[3]], ps(c[0][0], c[0][1]) + ' + ' + ps(c[1][0], c[1][1]) + ' = ' + ps(u, c[2]) + ' + ' + ps(v, c[2]) + ' = ' + kt(u + v, c[2]) + '. Còn lại: 1 − ' + kt(u + v, c[2]) + ' = ' + kt(c[2] - u - v, c[2]) + '.');
  }
  function b6_ss() {
    var c, u, v, w, z = 0; do { c = cap6(30); u = c[0][0] * c[2] / c[0][1]; v = c[1][0] * c[2] / c[1][1]; w = c[2]; } while (z++ < 1); var dau = u + v > w ? '>' : u + v < w ? '<' : '=';
    return buoc('So sánh tổng ' + ps(c[0][0], c[0][1]) + ' + ' + ps(c[1][0], c[1][1]) + ' với 1:', [ps(c[0][0], c[0][1]) + ' + ' + ps(c[1][0], c[1][1]) + ' = ' + ot(u + v, w), ps(c[0][0], c[0][1]) + ' + ' + ps(c[1][0], c[1][1]) + ' {' + dau + '} 1'], 'Mẫu số chung là ' + w + ': ' + ps(u, w) + ' + ' + ps(v, w) + ' = ' + ps(u + v, w) + '. So tử số với mẫu số: ' + (u + v) + ' ' + dau + ' ' + w + '.', { dau: '<=>' });
  }
  function b6_hon() {
    var c, u, v, z = 0; do { c = cap6(30); u = c[0][0] * c[2] / c[0][1]; v = c[1][0] * c[2] / c[1][1]; } while (u <= v && z++ < 99); if (u <= v) return b6_hon(); var K = pick([['Sợi dây đỏ dài {p} m, sợi dây xanh dài {q} m. Sợi dây đỏ dài hơn sợi dây xanh', 'm'], ['Túi cam nặng {p} kg, túi táo nặng {q} kg. Túi cam nặng hơn túi táo', 'kg'], ['Nam đi bộ {p} giờ, Hà đi bộ {q} giờ. Nam đi bộ lâu hơn Hà', 'giờ']]), r = rg(u - v, c[2]);
    return buoc(K[0].replace('{p}', ps(c[0][0], c[0][1])).replace('{q}', ps(c[1][0], c[1][1])) + ' bao nhiêu? <small>(phân số tối giản)</small>', ['Đáp số: ' + op(r[0], r[1]) + ' ' + K[1]], ps(c[0][0], c[0][1]) + ' − ' + ps(c[1][0], c[1][1]) + ' = ' + ps(u, c[2]) + ' − ' + ps(v, c[2]) + ' = ' + ps(u - v, c[2]) + (r[1] !== c[2] ? ' = ' + ps(r[0], r[1]) : '') + ' (' + K[1] + ').');
  }
  function b6_noi() {
    var M = pick([12, 20, 30]), DS = mang(2, M / 2).filter(function (x) { return M % x === 0; }), L = [], z = 0; while (L.length < 4 && z++ < 500) { var x = ptg(DS), y = ptg(DS); if (x[1] === y[1] || M % lcm(x[1], y[1]) || lcm(x[1], y[1]) !== M) continue; var s = x[0] * M / x[1] + y[0] * M / y[1], t = tt(s, M); if (L.some(function (w) { return w[1] === t; })) continue; L.push([tt(x[0], x[1]) + ' + ' + tt(y[0], y[1]), t]); } if (L.length < 4) return b6_noi();
    return noi('Nối mỗi phép cộng với kết quả đúng (mẫu số chung là ' + M + '):', L, 'Đưa cả hai phân số về mẫu số ' + M + ' rồi cộng tử số: ' + L.map(function (w) { return w[0].replace(/(\d+)\/(\d+)/g, function (m, a, d) { return ps(+a, +d); }) + ' = ' + w[1].replace(/(\d+)\/(\d+)/, function (m, a, d) { return ps(+a, +d); }); }).join('; ') + '.', { big: true });
  }
  function b6_ba() {
    var M = pick([12, 24, 30]), DS = [2, 3, 4, 5, 6, 8].filter(function (x) { return M % x === 0; }), d = lay(DS, 3), x = d.map(function (k) { return ptg([k]); }), t = x.map(function (y) { return y[0] * M / y[1]; }), r = t[0] + t[1] - t[2]; if (d.reduce(lcm) !== M || r <= 0) return b6_ba();
    return buoc('Tính rồi rút gọn (nếu được): ' + ps(x[0][0], x[0][1]) + ' + ' + ps(x[1][0], x[1][1]) + ' − ' + ps(x[2][0], x[2][1]), ['= ' + ot(t[0], M) + ' + ' + ot(t[1], M) + ' − ' + ot(t[2], M), '= ' + kq(r, M)], 'Mẫu số chung của ba phân số là ' + M + '. ' + t[0] + ' + ' + t[1] + ' − ' + t[2] + ' = ' + r + '. Kết quả: ' + kt(r, M) + '.');
  }
  function b6_ghep() {
    var x = ptg([3, 4, 5, 7]), y = ptg([5, 6, 7, 9]), d = x[1], e = y[1], k = rnd(1, 2), a = [d * k - x[0], d]; if (d === e || a[0] <= 0) return b6_ghep(); var ds = [ps(x[0], d), ps(y[0], e), ps(a[0], d)];
    return buoc('Tính bằng cách thuận tiện: ' + ds.join(' + '), ['= (' + ps(x[0], d) + ' + ' + ps(a[0], d) + ') + ' + ps(y[0], e), '= ' + b(k) + ' + ' + ps(y[0], e), '= ' + ot(k * e + y[0], e)], 'Cộng hai phân số cùng mẫu số trước: ' + ps(x[0], d) + ' + ' + ps(a[0], d) + ' = ' + ps(d * k, d) + ' = ' + k + '. Kết quả: ' + ps(k * e + y[0], e) + '.');
  }
  function b6_nuaDan() {
    var m = rnd(4, 6), M = Math.pow(2, m), L = mang(1, m).map(function (i) { return Math.pow(2, i); });
    return buoc('Tính nhanh: ' + L.map(function (d) { return ps(1, d); }).join(' + '), [ps(1, 2) + ' + ' + ps(1, 4) + ' = ' + ot(3, 4) + ' ; &nbsp; thêm ' + ps(1, 8) + ' được ' + ot(7, 8), 'Cứ như thế, tổng tất cả là ' + op(M - 1, M)], 'Mỗi lần cộng thêm, tổng chỉ còn thiếu một phần cuối cùng để được 1. Tổng bằng 1 − ' + ps(1, M) + ' = ' + ps(M - 1, M) + '.');
  }
  function b6_phanThu3() {
    var c, u, v, z = 0; do { c = cap6(30); u = c[0][0] * c[2] / c[0][1]; v = c[1][0] * c[2] / c[1][1]; } while (u + v >= c[2] && z++ < 999); if (u + v >= c[2]) return b6_phanThu3(); var g = rg(c[2] - u - v, c[2]), k = rnd(3, 8), n3 = g[0] * k, t = g[1] * k, K = pick([['Ba tổ trồng cây. Tổ 1 trồng {p} số cây, tổ 2 trồng {q} số cây, tổ 3 trồng {n} cây.', 'Phân số chỉ số cây tổ 3', 'Cả ba tổ trồng', 'cây'], ['Một thư viện nhận sách mới: {p} số sách là truyện tranh, {q} số sách là sách khoa học, còn lại {n} quyển là từ điển.', 'Phân số chỉ số từ điển', 'Số sách mới có tất cả', 'quyển']]);
    return buoc(K[0].replace('{p}', ps(c[0][0], c[0][1])).replace('{q}', ps(c[1][0], c[1][1])).replace('{n}', n3), [K[1] + ' (tối giản): ' + op(g[0], g[1]), K[2] + ': ' + b(t) + ' ' + K[3]], '1 − ' + ps(c[0][0], c[0][1]) + ' − ' + ps(c[1][0], c[1][1]) + ' = ' + ps(c[2] - u - v, c[2]) + (g[1] !== c[2] ? ' = ' + ps(g[0], g[1]) : '') + '. ' + ps(g[0], g[1]) + ' là ' + n3 + ' nên tất cả là ' + n3 + ' : ' + g[0] + ' × ' + g[1] + ' = ' + t + ' (' + K[3] + ').');
  }
  function b6_congViec() {
    var K = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [6, 3, 2], [12, 6, 4], [20, 30, 12], [15, 10, 6]]), N = hai(), a = K[0], d = K[1], M = lcm(a, d);
    return buoc(N[0] + ' làm một mình xong công việc trong ' + a + ' giờ, ' + N[1] + ' làm một mình xong trong ' + d + ' giờ. Hai người cùng làm thì mấy giờ xong?', ['Mỗi giờ cả hai làm được: ' + ps(1, a) + ' + ' + ps(1, d) + ' = ' + op(1, K[2]) + ' công việc <small>(tối giản)</small>', 'Thời gian làm xong: 1 : ' + op(1, K[2]) + ' = ' + b(K[2]) + ' (giờ)'], 'Mỗi giờ ' + N[0] + ' làm được ' + ps(1, a) + ' công việc, ' + N[1] + ' làm được ' + ps(1, d) + ' công việc. Cả hai: ' + ps(M / a, M) + ' + ' + ps(M / d, M) + ' = ' + ps(1, K[2]) + '. Vậy làm trong ' + K[2] + ' giờ thì xong.');
  }
  function b6_choSai() {
    var c = cap6(30), x = c[0], y = c[1], M = c[2], u = x[0] * M / x[1], v = y[0] * M / y[1], k = rnd(0, 2), nm = pick(NM), B1 = ps(u, M) + ' + ' + ps(v, M), B2 = ps(u + v, M), i = k;
    if (k === 0) B1 = ps(x[0], M) + ' + ' + ps(y[0], M), B2 = ps(x[0] + y[0], M); if (k === 1) B2 = ps(u + v, 2 * M);
    return thu(nm + ' tính ' + ps(x[0], x[1]) + ' + ' + ps(y[0], y[1]) + ' như sau. Bạn sai ở đâu?', ['Sai khi quy đồng', 'Sai khi cộng', 'Không sai chỗ nào'], i, ['Khi quy đồng phải nhân cả tử số: ' + ps(x[0], x[1]) + ' = ' + ps(u, M) + ', ' + ps(y[0], y[1]) + ' = ' + ps(v, M) + '.', 'Cộng hai phân số cùng mẫu số thì giữ nguyên mẫu số ' + M + ', chỉ cộng tử số.', 'Bài làm đúng cả hai bước.'][i] + ' Kết quả đúng là ' + ps(u + v, M) + '.', { l: 'list', v: khung('Bước 1: = ' + B1 + '<br>Bước 2: = ' + B2), k: x.join() + y.join() });
  }
  function b6_tongHieu() {
    var x = ptg([2, 3, 4, 5, 6]), y = ptg([2, 3, 4, 5, 6]), M = lcm(x[1], y[1]), u = x[0] * M / x[1], v = y[0] * M / y[1]; if (u <= v || M > 30 || x[1] === y[1]) return b6_tongHieu(); var t = rg(u + v, M), h = rg(u - v, M); if (t[1] === 1) return b6_tongHieu();
    return buoc('Tổng của hai phân số là ' + ps(t[0], t[1]) + ', hiệu của chúng là ' + ps(h[0], h[1]) + '. Tìm hai phân số đó <small>(viết phân số tối giản)</small>.', ['Phân số lớn: (' + ps(t[0], t[1]) + ' + ' + ps(h[0], h[1]) + ') : 2 = ' + op(x[0], x[1]), 'Phân số bé: ' + op(y[0], y[1])], 'Số lớn = (tổng + hiệu) : 2. ' + ps(t[0], t[1]) + ' + ' + ps(h[0], h[1]) + ' = ' + kt(2 * u, M) + ', chia 2 được ' + ps(x[0], x[1]) + '. Phân số bé: ' + ps(t[0], t[1]) + ' − ' + ps(x[0], x[1]) + ' = ' + ps(y[0], y[1]) + '.');
  }
  function b6_chuVi() {
    var c = cap6(24), M = c[2], u = c[0][0] * M / c[0][1], v = c[1][0] * M / c[1][1], w = rnd(Math.abs(u - v) + 1, u + v - 1), t = u + v + w, P = rg(t, M), r = rg(w, M); if (P[1] === 1 && P[0] > 4 || r[1] === 1) return b6_chuVi();
    return buoc('Một hình tam giác có chu vi ' + kt(t, M) + ' m, hai cạnh dài ' + ps(c[0][0], c[0][1]) + ' m và ' + ps(c[1][0], c[1][1]) + ' m. Tính cạnh còn lại <small>(phân số tối giản)</small>.', ['Tổng hai cạnh đã biết: ' + kq(u + v, M) + ' m', 'Cạnh còn lại: ' + op(r[0], r[1]) + ' m'], ps(c[0][0], c[0][1]) + ' + ' + ps(c[1][0], c[1][1]) + ' = ' + kt(u + v, M) + ' (m). Cạnh còn lại: ' + kt(t, M) + ' − ' + kt(u + v, M) + ' = ' + ps(r[0], r[1]) + ' (m).');
  }
  them(6, [b6_quyDong, b6_1tru, b6_rutGon, b6_tim, b6_toan, b6_ss, b6_hon, b6_noi], [b6_ba, b6_ghep, b6_nuaDan, b6_phanThu3, b6_congViec, b6_choSai, b6_tongHieu, b6_chuVi]);

  /* ---------- Bài 7. Hỗn số ---------- */
  function hs(w, a, d) { return '<b>' + w + '</b>' + ps(a, d); }              /* hỗn số viết trong câu */
  function ho(w, a, d) { return b(w) + FR(b(a), b(d)); }                       /* ba ô: phần nguyên, tử, mẫu */
  function ht(w, a, d) { return w + ' ' + a + '/' + d; }                       /* hỗn số trong thẻ chữ */
  function veHS(w, a, d) {   /* w hình tròn tô hết và một hình tô a/d */
    var s = '', i, k, R = 30, x, p = function (g) { var t = (g - 90) * Math.PI / 180; return [R * Math.cos(t), R * Math.sin(t)]; };
    for (i = 0; i <= w; i++) { x = 36 + i * 72; for (k = 0; k < d; k++) { var A = p(k * 360 / d), B = p((k + 1) * 360 / d); s += '<path d="M' + x + ' 36L' + (x + A[0]).toFixed(1) + ' ' + (36 + A[1]).toFixed(1) + 'A' + R + ' ' + R + ' 0 0 1 ' + (x + B[0]).toFixed(1) + ' ' + (36 + B[1]).toFixed(1) + 'Z" fill="' + (i < w || k < a ? '#ffd43b' : '#fff') + '" stroke="#1c2147" stroke-width="2"/>'; } }
    return '<svg viewBox="0 0 ' + ((w + 1) * 72) + ' 72" style="width:min(' + (w + 1) * 92 + 'px,88vw);height:auto;display:block;margin:8px auto" role="img" aria-label="' + (w + 1) + ' hình tròn, mỗi hình chia ' + d + ' phần bằng nhau; ' + w + ' hình tô màu hết, hình cuối tô ' + a + ' phần">' + s + '</svg>';
  }
  function hstg(L, m) { var x = ptg(L || [2, 3, 4, 5, 6, 8]); return [rnd(1, m || 5), x[0], x[1]]; }
  function b7_hinh() {
    var x = hstg([2, 3, 4, 6, 8], 3);
    return buoc('Viết hỗn số chỉ phần đã tô màu, rồi chuyển thành phân số:', [ho(x[0], x[1], x[2]) + ' = ' + ot(x[0] * x[2] + x[1], x[2])], 'Có ' + x[0] + ' hình tô hết và ' + ps(x[1], x[2]) + ' hình: ' + hs(x[0], x[1], x[2]) + '. Tử số của phân số: ' + x[0] + ' × ' + x[2] + ' + ' + x[1] + ' = ' + (x[0] * x[2] + x[1]) + '.', { v: veHS(x[0], x[1], x[2]) });
  }
  function b7_raHS() {
    var x = hstg([3, 4, 5, 6, 7, 8, 9], 9), t = x[0] * x[2] + x[1];
    return buoc('Chuyển phân số ' + ps(t, x[2]) + ' thành hỗn số:', [t + ' : ' + x[2] + ' = ' + b(x[0]) + ' (dư ' + b(x[1]) + ')', ps(t, x[2]) + ' = ' + b(x[0]) + ot(x[1], x[2])], 'Thương là phần nguyên, số dư là tử số, giữ nguyên mẫu số: ' + ps(t, x[2]) + ' = ' + hs(x[0], x[1], x[2]) + '.');
  }
  function b7_xep() {
    var w = rnd(1, 4), L = [], z = 0; while (L.length < 4 && z++ < 200) { var x = ptg([2, 3, 4, 5, 6, 8]), v = w + (L.length % 2) + x[0] / x[1]; if (L.some(function (y) { return Math.abs(y[0] - v) < 0.02; })) continue; L.push([v, ht(w + (L.length % 2), x[0], x[1]), hs(w + (L.length % 2), x[0], x[1])]); } L.sort(function (x, y) { return x[0] - y[0]; });
    return xep('Xếp các hỗn số theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'So sánh phần nguyên trước; phần nguyên bằng nhau thì so sánh phần phân số. Thứ tự đúng: ' + L.map(function (x) { return x[2]; }).join('; ') + '.', { big: true, finish: function (a) { return a.join(' < '); } });
  }
  function b7_soSanh() {
    var x = hstg([3, 4, 5, 6, 7], 6), t = x[0] * x[2] + x[1], u; do { u = t + rnd(-4, 4); } while (u === t || u % x[2] === 0); var dau = t > u ? '>' : '<';
    return buoc('So sánh ' + hs(x[0], x[1], x[2]) + ' và ' + ps(u, x[2]) + ':', [hs(x[0], x[1], x[2]) + ' = ' + ot(t, x[2]), 'Vậy ' + hs(x[0], x[1], x[2]) + ' {' + dau + '} ' + ps(u, x[2])], x[0] + ' × ' + x[2] + ' + ' + x[1] + ' = ' + t + '. So sánh hai tử số: ' + t + ' ' + dau + ' ' + u + '.', { dau: '<=>' });
  }
  function b7_tp() {
    var M = pick([10, 100, 1000]), w = rnd(2, 19), a = rnd(1, M - 1); if (M > 10 && a % 10 === 0) a++;
    return buoc('Viết số đo thành hỗn số có phần phân số là phân số thập phân:', [M === 10 ? w + ' m ' + a + ' dm = ' + ho(w, a, 10) + ' m' : M === 100 ? w + ' m ' + a + ' cm = ' + ho(w, a, 100) + ' m' : w + ' kg ' + a + ' g = ' + ho(w, a, 1000) + ' kg'], (M === 10 ? '1 dm = ' + ps(1, 10) + ' m' : M === 100 ? '1 cm = ' + ps(1, 100) + ' m' : '1 g = ' + ps(1, 1000) + ' kg') + ' nên phần phân số là ' + ps(a, M) + ' và phần nguyên là ' + w + '.');
  }
  function b7_noi() {
    var L = [], z = 0; while (L.length < 4 && z++ < 200) { var x = hstg([2, 3, 4, 5, 6], 5), a = tt(x[0] * x[2] + x[1], x[2]); if (L.some(function (y) { return y[1] === a; })) continue; L.push([ht(x[0], x[1], x[2]), a]); }
    return noi('Nối mỗi hỗn số với phân số bằng nó:', L, 'Tử số = phần nguyên × mẫu số + tử số; giữ nguyên mẫu số. Ví dụ ' + L[0][0].replace(/(\d+) (\d+)\/(\d+)/, function (m, w, a, d) { return hs(w, a, d) + ' = ' + ps(w * d + +a, +d); }) + '.', { big: true });
  }
  function b7_tia() {
    var d = pick([2, 3, 4, 5]), w = rnd(1, 3), a; do { a = rnd(1, d - 1); } while (gcd(a, d) > 1);
    return buoc('Trên tia số, mỗi đơn vị được chia thành các phần bằng nhau. Điểm M ứng với hỗn số nào?', ['Điểm M ứng với hỗn số ' + ho(w, a, d)], 'M nằm sau vạch ' + w + ' và thêm ' + a + ' phần, mỗi đơn vị chia ' + d + ' phần, nên M ứng với ' + hs(w, a, d) + '.', { v: V('ts', 0, 4, 1 / d, '0,1,2,3,4', 'M:' + r2(w + a / d)) });
  }
  function b7_cong() {
    var d = pick([5, 7, 8, 9]), a = rnd(1, d - 2), c = rnd(1, d - 1 - a), w = rnd(1, 6), v = rnd(1, 6), tru = Math.random() < 0.4;
    if (tru) return buoc('Tính: ' + hs(w + v, a + c, d) + ' − ' + hs(v, c, d) + ' <small>(viết kết quả thành hỗn số, không cần rút gọn)</small>', ['= ' + b(w) + ot(a, d)], 'Hai phần phân số trừ được cho nhau nên lấy phần nguyên trừ phần nguyên, phần phân số trừ phần phân số: ' + (w + v) + ' − ' + v + ' = ' + w + '; ' + ps(a + c, d) + ' − ' + ps(c, d) + ' = ' + ps(a, d) + '.');
    return buoc('Tính: ' + hs(w, a, d) + ' + ' + hs(v, c, d) + ' <small>(viết kết quả thành hỗn số, không cần rút gọn)</small>', ['= ' + b(w + v) + ot(a + c, d)], 'Cộng phần nguyên với phần nguyên, phần phân số với phần phân số: ' + w + ' + ' + v + ' = ' + (w + v) + '; ' + ps(a, d) + ' + ' + ps(c, d) + ' = ' + ps(a + c, d) + '.');
  }
  function b7_tinh() {
    var x = hstg([2, 3, 4, 5], 3), y = hstg([2, 3, 4, 5, 6], 2), M = lcm(x[2], y[2]), u = (x[0] * x[2] + x[1]) * M / x[2], v = (y[0] * y[2] + y[1]) * M / y[2]; if (M > 20 || x[2] === y[2] || M === x[2] && M === y[2]) return b7_tinh(); var g = rg(u + v, M); if (g[1] === 1) return b7_tinh();
    return buoc('Chuyển các hỗn số thành phân số rồi tính: ' + hs(x[0], x[1], x[2]) + ' + ' + hs(y[0], y[1], y[2]), ['= ' + ot(x[0] * x[2] + x[1], x[2]) + ' + ' + ot(y[0] * y[2] + y[1], y[2]), 'Kết quả (phân số tối giản): ' + op(g[0], g[1])], 'Quy đồng về mẫu số ' + M + ': ' + ps(u, M) + ' + ' + ps(v, M) + ' = ' + ps(u + v, M) + (g[1] !== M ? ' = ' + ps(g[0], g[1]) : '') + '.');
  }
  function b7_nhan() {
    var x = hstg([2, 3, 4, 5], 3), k = rnd(2, 6), t = x[0] * x[2] + x[1], K = pick([['Mỗi bộ quần áo may hết {h} m vải. May {k} bộ như thế hết bao nhiêu mét vải?', 'm'], ['Mỗi chai đựng {h} l nước. {k} chai như thế đựng bao nhiêu lít nước?', 'l'], ['Mỗi giờ một người thợ sơn được {h} m² tường. {k} giờ sơn được bao nhiêu mét vuông?', 'm²']]);
    return buoc(K[0].replace('{h}', hs(x[0], x[1], x[2])).replace('{k}', k), [hs(x[0], x[1], x[2]) + ' = ' + ot(t, x[2]), 'Đáp số (phân số tối giản hoặc số tự nhiên): ' + kq(t * k, x[2]) + ' ' + K[1]], 'Chuyển hỗn số thành phân số rồi nhân: ' + ps(t, x[2]) + ' × ' + k + ' = ' + ps(t * k, x[2]) + (gcd(t * k, x[2]) > 1 ? ' = ' + kt(t * k, x[2]) : '') + ' (' + K[1] + ').');
  }
  function b7_giua() {
    var x = hstg([2, 3, 4, 5], 4), k = rnd(2, 5), y = [x[0] + k].concat(ptg([2, 3, 4, 5]));
    return buoc('Có bao nhiêu số tự nhiên lớn hơn ' + hs(x[0], x[1], x[2]) + ' và bé hơn ' + hs(y[0], y[1], y[2]) + '?', ['Số bé nhất là ' + b(x[0] + 1) + ', số lớn nhất là ' + b(y[0]), 'Có ' + b(k) + ' số tự nhiên'], 'Các số đó là: ' + mang(x[0] + 1, y[0]).join('; ') + '. Số ' + y[0] + ' bé hơn ' + hs(y[0], y[1], y[2]) + ' nên vẫn được tính.');
  }
  function b7_gio() {
    var d = pick([2, 3, 4, 5, 6]), a, w = rnd(1, 4), k = pick([['giờ', 'phút', 60], ['phút', 'giây', 60], ['ngày', 'giờ', 24], ['năm', 'tháng', 12]]); do { d = pick([2, 3, 4, 6]); a = rnd(1, d - 1); } while (gcd(a, d) > 1);
    return buoc('Đổi: ' + hs(w, a, d) + ' ' + k[0] + ' = <span class="blank">?</span> ' + k[1], [w + ' ' + k[0] + ' = ' + b(w * k[2]) + ' ' + k[1] + ' ; &nbsp; ' + ps(a, d) + ' ' + k[0] + ' = ' + b(k[2] * a / d) + ' ' + k[1], 'Tất cả: ' + b(w * k[2] + k[2] * a / d) + ' ' + k[1]], '1 ' + k[0] + ' = ' + k[2] + ' ' + k[1] + '. ' + w + ' × ' + k[2] + ' = ' + w * k[2] + '; ' + k[2] + ' × ' + ps(a, d) + ' = ' + k[2] * a / d + '; cộng lại được ' + (w * k[2] + k[2] * a / d) + ' ' + k[1] + '.');
  }
  function b7_lapDay() {
    var d = pick([3, 4, 5, 6, 8]), a = rnd(1, d - 1), w = rnd(2, 9); if (gcd(a, d) > 1) return b7_lapDay();
    return buoc('Cần thêm bao nhiêu nữa để ' + hs(w, a, d) + ' thành số tự nhiên liền sau nó?', ['Số tự nhiên liền sau là ' + b(w + 1), 'Cần thêm ' + op(d - a, d)], (w + 1) + ' − ' + hs(w, a, d) + ' = 1 − ' + ps(a, d) + ' = ' + ps(d - a, d) + '.');
  }
  function b7_banh() {
    var d = pick([4, 6, 8]), k = rnd(2, 4), a, n1 = rnd(2, 3), t; do { a = rnd(d + 1, d * k - 1); } while (a % d === 0 || gcd(a, d) > 1); t = d * k - a; var N = pick(['Mẹ làm {k} cái bánh pizza, mỗi cái cắt thành {d} miếng bằng nhau. Cả nhà đã ăn {a} miếng.', 'Cô có {k} tờ giấy màu, mỗi tờ cắt thành {d} phần bằng nhau. Các bạn đã dùng {a} phần.']); var C = /pizza/.test(N) ? 'cái bánh' : 'tờ giấy';
    return buoc(N.replace('{k}', k).replace('{d}', d).replace('{a}', a), ['Đã dùng: ' + ps(a, d) + ' = ' + ho(Math.floor(a / d), a % d, d) + ' ' + C, 'Còn lại: ' + b(t) + ' phần, tức là ' + kq(t, d) + ' ' + C], a + ' : ' + d + ' = ' + Math.floor(a / d) + ' (dư ' + a % d + ') nên ' + ps(a, d) + ' = ' + hs(Math.floor(a / d), a % d, d) + '. Còn ' + k * d + ' − ' + a + ' = ' + t + ' phần.', { k: n1 });
  }
  function b7_dung() {
    var x = hstg([3, 4, 5], 5), t = x[0] * x[2] + x[1], y = ptg([2, 3, 5, 7]), w = rnd(2, 6);
    return nhieu('Cách viết nào đúng?', [ht(x[0], x[1], x[2]) + ' = ' + tt(t, x[2]), ht(w, y[0], y[1]) + ' = ' + w + ' + ' + tt(y[0], y[1]), ht(w, y[0], y[1]) + ' > ' + w], [ht(x[0], x[1], x[2]) + ' = ' + tt(x[0] * x[1], x[2]), ht(w, y[0], y[1]) + ' = ' + w + ' × ' + tt(y[0], y[1]), ht(w, y[0], y[1]) + ' > ' + (w + 1)], 'Hỗn số gồm phần nguyên cộng với phần phân số bé hơn 1, nên ' + hs(w, y[0], y[1]) + ' lớn hơn ' + w + ' và bé hơn ' + (w + 1) + '. ' + hs(x[0], x[1], x[2]) + ' = ' + ps(t, x[2]) + ' vì ' + x[0] + ' × ' + x[2] + ' + ' + x[1] + ' = ' + t + '.');
  }
  them(7, [b7_hinh, b7_raHS, b7_xep, b7_soSanh, b7_tp, b7_noi, b7_tia, b7_cong], [b7_tinh, b7_nhan, b7_giua, b7_gio, b7_lapDay, b7_banh, b7_dung]);

  /* ---------- Bài 8. Ôn tập hình học và đo lường ---------- */
  function b8_san() {
    var a = rnd(12, 48), c = rnd(6, a - 3), K = pick([['sân trường', 'm'], ['mảnh vườn', 'm'], ['tấm bìa', 'cm'], ['bức tranh', 'cm']]);
    return buoc('Một ' + K[0] + ' hình chữ nhật dài ' + a + ' ' + K[1] + ', rộng ' + c + ' ' + K[1] + '.', ['Chu vi: ' + b(2 * (a + c)) + ' ' + K[1], 'Diện tích: ' + b(a * c) + ' ' + K[1] + '²'], 'Chu vi: (' + a + ' + ' + c + ') × 2 = ' + 2 * (a + c) + ' (' + K[1] + '). Diện tích: ' + a + ' × ' + c + ' = ' + S(a * c) + ' (' + K[1] + '²).', { v: V('cn', a, c, K[1]) });
  }
  function b8_doi() {
    var K = pick([['tấn', 'tạ', 10], ['tấn', 'kg', 1000], ['tạ', 'kg', 100], ['yến', 'kg', 10], ['m', 'cm', 100], ['km', 'm', 1000], ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['m²', 'cm²', 10000], ['phút', 'giây', 60], ['giờ', 'phút', 60], ['thế kỉ', 'năm', 100]]), a = rnd(2, 19), c = rnd(1, Math.min(K[2] - 1, 900));
    return buoc('Viết số thích hợp vào ô trống:', [a + ' ' + K[0] + ' ' + S(c) + ' ' + K[1] + ' = ' + b(a * K[2] + c) + ' ' + K[1]], '1 ' + K[0] + ' = ' + S(K[2]) + ' ' + K[1] + ' nên ' + a + ' ' + K[0] + ' = ' + S(a * K[2]) + ' ' + K[1] + '. Thêm ' + S(c) + ' được ' + S(a * K[2] + c) + ' ' + K[1] + '.');
  }
  function b8_nguoc() {
    var K = pick([['tấn', 'kg', 1000], ['m', 'cm', 100], ['km', 'm', 1000], ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['phút', 'giây', 60], ['giờ', 'phút', 60], ['tạ', 'kg', 100]]), a = rnd(2, 15), c = rnd(1, K[2] - 1);
    return buoc('Viết số thích hợp vào ô trống:', [S(a * K[2] + c) + ' ' + K[1] + ' = ' + b(a) + ' ' + K[0] + ' ' + b(c) + ' ' + K[1]], S(a * K[2] + c) + ' : ' + S(K[2]) + ' = ' + a + ' (dư ' + S(c) + ') nên ' + S(a * K[2] + c) + ' ' + K[1] + ' = ' + a + ' ' + K[0] + ' ' + S(c) + ' ' + K[1] + '.');
  }
  function b8_tuDT() {
    var a = rnd(12, 36), c = rnd(5, a - 2);
    return buoc('Một thửa ruộng hình chữ nhật có diện tích ' + S(a * c) + ' m², chiều dài ' + a + ' m. Tính chiều rộng và chu vi.', ['Chiều rộng: ' + b(c) + ' m', 'Chu vi: ' + b(2 * (a + c)) + ' m'], 'Chiều rộng = diện tích : chiều dài = ' + S(a * c) + ' : ' + a + ' = ' + c + ' (m). Chu vi: (' + a + ' + ' + c + ') × 2 = ' + 2 * (a + c) + ' (m).');
  }
  function b8_canh() {
    var k = pick([['bh', 'ABCD', 'AB và DC', ['AB và BC', 'AD và DC', 'AC và BD'], 'Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau: AB song song với DC, AD song song với BC.'], ['cn', 'MNPQ', 'MN và QP', ['MN và NP', 'NP và PQ', 'MQ và QP'], 'Hình chữ nhật có hai cặp cạnh đối diện song song: MN song song với QP, MQ song song với NP.'], ['th', 'ABCD', 'AB và DC', ['AB và BC', 'BC và CD', 'AC và BD'], 'Hình thoi có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau.']]);
    return chon('Trong hình dưới đây, hai cạnh nào <b>song song</b> với nhau?', k[2], k[3], k[4], { v: V('g', k[0], k[1]) });
  }
  function b8_nang() {
    var a = rnd(2, 8), c = rnd(105, 895), d = rnd(3, 9) * 100 + rnd(1, 9) * 10, t = a * 1000 + c;
    return buoc('Một xe tải chở ' + a + ' tấn ' + c + ' kg gạo. Đến cửa hàng thứ nhất, xe giao ' + S(d) + ' kg.', ['Xe chở tất cả: ' + b(t) + ' kg', 'Trên xe còn lại: ' + b(t - d) + ' kg'], a + ' tấn ' + c + ' kg = ' + S(t) + ' kg. Còn lại: ' + S(t) + ' − ' + S(d) + ' = ' + S(t - d) + ' (kg).');
  }
  function b8_goc() {
    var K = pick([[[25, 80], [55, 70], 'góc nhọn', 'bé hơn 90°'], [[100, 165], [110, 150], 'góc tù', 'lớn hơn 90° và bé hơn 180°']]), dg = lay(mang(K[0][0] / 5, K[0][1] / 5).map(function (x) { return x * 5; }), 3), sg = K[2] === 'góc nhọn' ? [90, 180, pick([105, 120, 135, 150])] : [90, 180, pick([35, 45, 60, 75])];
    return nhieu('Góc có số đo nào là <b>' + K[2] + '</b>?', dg.map(function (x) { return x + '°'; }), sg.map(function (x) { return x + '°'; }), cl(K[2]) + ' có số đo ' + K[3] + '. Góc vuông bằng 90°, góc bẹt bằng 180°.');
  }
  function b8_xepDo() {
    var a = rnd(2, 8), L = [[a * 1000 + 50, a + ' km 50 m'], [a * 1000 + 500, S(a * 1000 + 500) + ' m'], [a * 1000 + 5, a + ' km 5 m'], [(a + 1) * 1000 - rnd(20, 90), '']]; L[3][1] = S(L[3][0]) + ' m'; L.sort(function (x, y) { return x[0] - y[0]; });
    return xep('Xếp các độ dài theo thứ tự <b>từ ngắn đến dài</b>:', L.map(function (x) { return x[1]; }), 'Đổi tất cả ra mét: ' + L.map(function (x) { return x[1] + (/km/.test(x[1]) ? ' = ' + S(x[0]) + ' m' : ''); }).join('; ') + '.');
  }
  function b8_chuL() {
    var A = rnd(12, 20), B = rnd(9, 14), p = rnd(4, A - 5), q = rnd(3, B - 4), S1 = A * (B - q), S2 = (A - p) * q;
    return buoc('Tính diện tích mảnh đất có hình như dưới đây:', ['Nếu không bị khuyết, diện tích là: ' + A + ' × ' + B + ' = ' + b(A * B) + ' (m²)', 'Phần khuyết: ' + p + ' × ' + q + ' = ' + b(p * q) + ' (m²)', 'Diện tích mảnh đất: ' + b(A * B - p * q) + ' m²'], 'Lấy hình chữ nhật lớn trừ phần khuyết: ' + S(A * B) + ' − ' + S(p * q) + ' = ' + S(A * B - p * q) + ' (m²). Cũng có thể chia hình thành hai hình chữ nhật ' + S(S1) + ' m² và ' + S(S2) + ' m² rồi cộng lại.', { v: V('L', A, B, p, q, 'm') });
  }
  function b8_gach() {
    var c = pick([2, 3, 4, 5, 6]) * 10, a, r, n1, n2; do { a = rnd(4, 12); r = rnd(3, a - 1); } while (a * 100 % c || r * 100 % c); n1 = a * 100 / c; n2 = r * 100 / c;
    return buoc('Nền một căn phòng hình chữ nhật dài ' + a + ' m, rộng ' + r + ' m được lát kín bằng các viên gạch vuông cạnh ' + c + ' cm. Cần bao nhiêu viên gạch? (Mạch vữa không đáng kể)', ['Diện tích nền: ' + b(a * r) + ' m² = ' + b(a * r * 10000) + ' cm²', 'Diện tích một viên gạch: ' + b(c * c) + ' cm²', 'Số viên gạch: ' + b(n1 * n2) + ' viên'], a + ' × ' + r + ' = ' + a * r + ' (m²) = ' + S(a * r * 10000) + ' (cm²); ' + c + ' × ' + c + ' = ' + S(c * c) + ' (cm²); ' + S(a * r * 10000) + ' : ' + S(c * c) + ' = ' + S(n1 * n2) + ' (viên).');
  }
  function b8_loi() {
    var A = rnd(20, 40), B = rnd(12, A - 4), w = pick([1, 2]), k = rnd(1, 2), dt = k === 1 ? (A - w) * B : (A - w) * (B - w);
    return buoc('Một mảnh vườn hình chữ nhật dài ' + A + ' m, rộng ' + B + ' m, có ' + (k === 1 ? 'một lối đi rộng ' + w + ' m cắt ngang' : 'hai lối đi rộng ' + w + ' m cắt nhau') + ' (phần màu nhạt). Phần đất còn lại để trồng rau. Tính diện tích trồng rau.', ['Dồn các phần trồng rau lại thành hình chữ nhật dài ' + b(A - w) + ' m, rộng ' + b(k === 1 ? B : B - w) + ' m', 'Diện tích trồng rau: ' + b(dt) + ' m²'], 'Bỏ lối đi rồi dồn các phần lại: chiều dài còn ' + A + ' − ' + w + ' = ' + (A - w) + ' (m)' + (k === 2 ? ', chiều rộng còn ' + B + ' − ' + w + ' = ' + (B - w) + ' (m)' : ', chiều rộng vẫn là ' + B + ' m') + '. Diện tích: ' + S(dt) + ' m².', { v: V('loi', A, B, w, k, 'm') });
  }
  function b8_tang() {
    var r = rnd(8, 24), k = rnd(2, 5), a = r + rnd(4, 16), S0 = a * r;
    return buoc('Một hình chữ nhật có chiều dài ' + a + ' cm. Nếu tăng chiều rộng thêm ' + k + ' cm và giữ nguyên chiều dài thì diện tích là ' + S(a * (r + k)) + ' cm². Tính diện tích hình chữ nhật ban đầu.', ['Diện tích tăng thêm: ' + a + ' × ' + k + ' = ' + b(a * k) + ' (cm²)', 'Diện tích ban đầu: ' + b(S0) + ' cm²'], 'Phần tăng thêm là hình chữ nhật dài ' + a + ' cm, rộng ' + k + ' cm. Diện tích ban đầu: ' + S(a * (r + k)) + ' − ' + a * k + ' = ' + S(S0) + ' (cm²).');
  }
  function b8_cungCV() {
    var p = pick([10, 12, 14, 16, 18, 20]), d = rnd(1, p - 3);
    return buoc('Một sợi dây dài ' + 4 * p + ' cm được uốn thành một hình vuông. Lấy sợi dây đó uốn lại thành hình chữ nhật có chiều dài ' + (p + d) + ' cm. Hình nào có diện tích lớn hơn và lớn hơn bao nhiêu?', ['Diện tích hình vuông: ' + b(p * p) + ' cm²', 'Chiều rộng hình chữ nhật: ' + b(p - d) + ' cm, diện tích: ' + b((p + d) * (p - d)) + ' cm²', 'Hình vuông lớn hơn ' + b(d * d) + ' cm²'], 'Cạnh hình vuông: ' + 4 * p + ' : 4 = ' + p + ' (cm). Nửa chu vi hình chữ nhật: ' + 2 * p + ' cm nên chiều rộng là ' + 2 * p + ' − ' + (p + d) + ' = ' + (p - d) + ' (cm). Hiệu hai diện tích: ' + p * p + ' − ' + (p + d) * (p - d) + ' = ' + d * d + ' (cm²).');
  }
  function b8_rao() {
    var a = rnd(15, 40), c = rnd(8, a - 3), g = pick([1, 2]), h = pick([2, 3, 4]), t = 2 * (a + c) - g; if (t % h) return b8_rao();
    return buoc('Bác Tư rào quanh một khu đất hình chữ nhật dài ' + a + ' m, rộng ' + c + ' m, để cửa ra vào rộng ' + g + ' m. Cứ ' + h + ' m đóng một cọc, ở hai bên cửa đều có cọc. Tính số cọc.', ['Chu vi khu đất: ' + b(2 * (a + c)) + ' m', 'Hàng rào dài: ' + b(t) + ' m', 'Số cọc: ' + b(t) + ' : ' + h + ' + 1 = ' + b(t / h + 1)], '(' + a + ' + ' + c + ') × 2 = ' + 2 * (a + c) + ' (m). Trừ cửa còn ' + t + ' m. Hai đầu hàng rào đều có cọc nên số cọc hơn số khoảng cách là 1: ' + t / h + ' + 1 = ' + (t / h + 1) + ' (cọc).');
  }
  function b8_hvCN() {
    var c = pick([12, 16, 18, 20, 24, 30]), r; do { r = rnd(c / 3 | 0, c - 2); } while (c * c % r); var d = c * c / r; if (d > 60) return b8_hvCN();
    return buoc('Một hình chữ nhật có diện tích bằng diện tích hình vuông cạnh ' + c + ' cm. Chiều rộng hình chữ nhật là ' + r + ' cm. Tính chu vi hình chữ nhật.', ['Diện tích hình vuông: ' + b(c * c) + ' cm²', 'Chiều dài hình chữ nhật: ' + b(d) + ' cm', 'Chu vi hình chữ nhật: ' + b(2 * (d + r)) + ' cm'], c + ' × ' + c + ' = ' + c * c + ' (cm²); chiều dài: ' + c * c + ' : ' + r + ' = ' + d + ' (cm); chu vi: (' + d + ' + ' + r + ') × 2 = ' + 2 * (d + r) + ' (cm).');
  }
  them(8, [b8_san, b8_doi, b8_nguoc, b8_tuDT, b8_canh, b8_nang, b8_goc, b8_xepDo], [b8_chuL, b8_gach, b8_loi, b8_tang, b8_cungCV, b8_rao, b8_hvCN]);

  /* ---------- Bài luyện tập chung, ôn tập: lấy mỗi bài một dạng, thêm vài bài toán tổng hợp ---------- */
  function gop(L, lv) { return L.map(function (k) { return function () { return pick(D['t' + k][lv])(); }; }); }
  function onBai(k, L, m2, m3) { D['t' + k] = { 2: gop(L, 2).concat(m2 || []), 3: gop(L, 3).concat(m3 || []) }; }
  function b9_dienTich() {
    var a = pick([24, 36, 40, 48, 60]), x = ptg([2, 3, 4]), y = ptg([4, 5, 8]), r = a * x[0] / x[1], s = a * r; if (r !== Math.round(r) || s * y[0] % y[1]) return b9_dienTich();
    return buoc('Một thửa ruộng hình chữ nhật có chiều dài ' + a + ' m, chiều rộng bằng ' + ps(x[0], x[1]) + ' chiều dài. Người ta dùng ' + ps(y[0], y[1]) + ' diện tích để trồng lúa.', ['Chiều rộng: ' + b(r) + ' m', 'Diện tích thửa ruộng: ' + b(s) + ' m²', 'Diện tích trồng lúa: ' + b(s * y[0] / y[1]) + ' m²'], a + ' × ' + ps(x[0], x[1]) + ' = ' + r + ' (m); ' + a + ' × ' + r + ' = ' + S(s) + ' (m²); ' + S(s) + ' × ' + ps(y[0], y[1]) + ' = ' + S(s * y[0] / y[1]) + ' (m²).');
  }
  function b9_thocTB() {
    var a = rnd(15, 40), c = rnd(10, a - 2), k = pick([50, 60, 70]), s = a * c; if (s % 10) return b9_thocTB(); var t = s / 100 * k; if (!Number.isInteger(t)) return b9_thocTB();
    return buoc('Một thửa ruộng hình chữ nhật dài ' + a + ' m, rộng ' + c + ' m. Trung bình cứ 100 m² thu được ' + k + ' kg thóc. Cả thửa ruộng thu được bao nhiêu ki-lô-gam thóc?', ['Diện tích: ' + b(s) + ' m²', 'Số thóc thu được: ' + b(t) + ' kg'], a + ' × ' + c + ' = ' + S(s) + ' (m²). ' + S(s) + ' : 100 × ' + k + ' = ' + S(t) + ' (kg).');
  }
  function b9_tuoi() {
    var x = pick([[7, 5], [8, 4], [8, 5], [9, 4], [9, 5], [10, 4], [11, 3], [11, 4], [12, 3], [12, 4], [13, 3]]), c = x[0], k = x[1], m = c * k, t = m + c, n1 = rnd(2, 5);
    return buoc('Hiện nay tổng số tuổi của hai bố con là ' + t + ', tuổi con bằng ' + ps(1, k) + ' tuổi bố.', ['Tuổi con hiện nay: ' + b(c), 'Tuổi bố hiện nay: ' + b(m), n1 + ' năm nữa bố hơn con ' + b(m - c) + ' tuổi'], 'Coi tuổi con là 1 phần, tuổi bố là ' + k + ' phần như thế: ' + t + ' : ' + (k + 1) + ' = ' + c + '. Tuổi bố: ' + c + ' × ' + k + ' = ' + m + '. Số tuổi bố hơn con không bao giờ thay đổi: ' + m + ' − ' + c + ' = ' + (m - c) + '.');
  }
  function b9_soSanh() {
    var x = hstg([2, 4, 5], 4), t = x[0] * x[2] + x[1], M = 100, u = t * M / x[2], c = u + pick([-1, 1]) * rnd(3, 30), dau = u > c ? '>' : '<';
    return buoc('So sánh ' + hs(x[0], x[1], x[2]) + ' và ' + ps(c, 100) + ':', [hs(x[0], x[1], x[2]) + ' = ' + ot(t, x[2]) + ' = ' + ot(u, 100), 'Vậy ' + hs(x[0], x[1], x[2]) + ' {' + dau + '} ' + ps(c, 100)], 'Chuyển hỗn số thành phân số rồi viết về mẫu số 100: ' + ps(t, x[2]) + ' = ' + ps(u, 100) + '. ' + u + ' ' + dau + ' ' + c + '.', { dau: '<=>' });
  }
  onBai(9, [1, 2, 3, 4, 5, 6, 7, 8], [b9_dienTich, b9_soSanh], [b9_thocTB, b9_tuoi]);

  /* ---------- Bài 10. Khái niệm số thập phân ---------- */
  var PH = ['phần mười', 'phần trăm', 'phần nghìn'];
  function doc99(x) { var C = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'], c = Math.floor(x / 10), d = x % 10; if (c === 0) return C[d]; var t = c === 1 ? 'mười' : C[c] + ' mươi'; return d === 0 ? t : t + ' ' + (d === 1 && c > 1 ? 'mốt' : d === 4 && c > 1 ? 'tư' : d === 5 ? 'lăm' : C[d]); }
  function docTP(x) { var p = String(x).split('.'), f = p[1]; return doc99(+p[0]) + ' phẩy ' + (f.length === 2 && f[0] === '0' ? 'không ' + doc99(+f[1]) : doc99(+f)); }   /* phần nguyên dưới 100, nhiều nhất hai chữ số ở phần thập phân */
  function b10_honSo() {
    var k = rnd(1, 3), M = Math.pow(10, k), w = rnd(1, 19), f; do { f = rnd(1, M - 1); } while (f % 10 === 0); var x = r2(w + f / M);
    return buoc('Viết số thập phân <b>' + n(x) + '</b> thành hỗn số rồi thành phân số thập phân:', [n(x) + ' = ' + ho(w, f, M), n(x) + ' = ' + op(w * M + f, M)], 'Phần thập phân có ' + k + ' chữ số nên mẫu số là ' + S(M) + ': ' + n(x) + ' = ' + hs(w, f, M) + ' = ' + ps(w * M + f, M) + '.');
  }
  function b10_giaTri() {
    var c = lay(mang(1, 9), 5), x = +(c[0] + '' + c[1] + '.' + c[2] + c[3] + c[4]), i = rnd(0, 2), M = Math.pow(10, i + 1);
    return buoc('Trong số <b>' + n(x) + '</b>, chữ số ' + c[2 + i] + ' có giá trị là bao nhiêu? <small>(viết dưới dạng phân số thập phân)</small>', ['Chữ số ' + c[2 + i] + ' có giá trị là ' + op(c[2 + i], M)], 'Sau dấu phẩy lần lượt là hàng phần mười, hàng phần trăm, hàng phần nghìn. Chữ số ' + c[2 + i] + ' ở hàng ' + PH[i] + ' nên có giá trị là ' + ps(c[2 + i], M) + '.');
  }
  function b10_viet() {
    var L = [[10, rnd(1, 9), 'chục'], [1, rnd(1, 9), 'đơn vị'], [0.1, rnd(1, 9), PH[0]], [0.01, rnd(1, 9), PH[1]], [0.001, rnd(1, 9), PH[2]]], k = pick([[0, 1, 3], [0, 3, 4], [1, 3, 4], [0, 1, 2, 4], [0, 2, 4], [1, 4]]), x = r2(tong(k.map(function (i) { return L[i][0] * L[i][1]; })));
    return sd('Viết số thập phân gồm <b>' + k.map(function (i) { return L[i][1] + ' ' + L[i][2]; }).join(', ') + '</b>:', x, '', 'Hàng nào không có thì viết chữ số 0. Số đó là ' + n(x) + '.');
  }
  function b10_doc() {
    var L = [], z = 0, a = rnd(2, 48), u = rnd(1, 9); [r2(a + u / 10), r2(a + u / 100), r2(a + (u * 10 + rnd(1, 9)) / 100), r2(a * 10 % 97 + 1 + u / 10)].forEach(function (x) { if (!L.some(function (y) { return y[0] === n(x); })) L.push([n(x), docTP(x)]); }); if (L.length < 4 && z++ < 9) return b10_doc();
    return noi('Nối mỗi số thập phân với cách đọc đúng:', L, 'Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân. ' + L[1][0] + ' đọc là “' + L[1][1] + '”, còn ' + L[0][0] + ' đọc là “' + L[0][1] + '”.');
  }
  function b10_tia() {
    var a = rnd(1, 9), c = rnd(11, 19);
    return buoc('Trên tia số, mỗi đơn vị được chia thành 10 phần bằng nhau. Viết số thập phân ứng với điểm A và điểm B:', ['A: ' + b(a / 10) + ' ; &nbsp; B: ' + b(c / 10)], 'Mỗi phần là ' + ps(1, 10) + ' = 0,1. A cách 0 là ' + a + ' phần: ' + n(a / 10) + '; B cách 0 là ' + c + ' phần: ' + n(c / 10) + '.', { v: V('ts', 0, 2, 0.1, '0,1,2', 'A:' + a / 10 + ',B:' + c / 10) });
  }
  function b10_luoi() {
    var t = rnd(1, 9), d = rnd(1, 9), m = t * 10 + d, R = mang(0, 9).map(function (r) { return mang(0, 9).map(function (c) { return r * 10 + c < m ? 'x' : '.'; }).join(''); }).join('/');
    return buoc('Hình vuông lớn được chia thành 100 ô bằng nhau. Phần đã tô màu là bao nhiêu phần của hình vuông?', ['Phân số thập phân: ' + ot(m, 100), 'Số thập phân: ' + b(m / 100)], 'Tô màu ' + t + ' hàng đầy (mỗi hàng 10 ô) và ' + d + ' ô, tất cả ' + m + ' ô: ' + ps(m, 100) + ' = ' + n(m / 100) + '.', { v: V('o', R), k: m });
  }
  function b10_tong() {
    var w = rnd(2, 48), c = [rnd(1, 9), rnd(1, 9), rnd(1, 9)], bo = rnd(0, 2); c[bo] = 0; if (bo === 2) c[2] = 0; var x = r2(w + c[0] / 10 + c[1] / 100 + c[2] / 1000), L = [0, 1, 2].filter(function (i) { return c[i]; });
    return buoc('Viết số <b>' + n(x) + '</b> thành tổng:', [n(x) + ' = ' + w + L.map(function (i) { return ' + ' + ot(c[i], Math.pow(10, i + 1)); }).join('')], n(x) + ' gồm ' + w + ' đơn vị' + L.map(function (i) { return ', ' + c[i] + ' ' + PH[i]; }).join('') + '.');
  }
  function b10_noi() {
    var a = rnd(2, 9), c = rnd(11, 98), L = [[tt(a, 10), n(a / 10)], [tt(a, 100), n(a / 100)], [tt(a, 1000), n(a / 1000)], [tt(a * 10 + (c % 9) + 1, 10), n((a * 10 + (c % 9) + 1) / 10)]];
    return noi('Nối mỗi phân số thập phân với số thập phân bằng nó:', L, 'Mẫu số có bao nhiêu chữ số 0 thì phần thập phân có bấy nhiêu chữ số: ' + ps(a, 10) + ' = ' + n(a / 10) + '; ' + ps(a, 100) + ' = ' + n(a / 100) + '; ' + ps(a, 1000) + ' = ' + n(a / 1000) + '.', { big: true });
  }
  function b10_lap() {
    var c = lay(mang(1, 9), 2).concat([0]), g = c.slice().sort(function (x, y) { return y - x; }), m = c.slice().sort(function (x, y) { return x - y; }), l = +(g[0] + '.' + g[1] + g[2]), l2 = +(g[0] + '' + g[1] + '.' + g[2]), z = +(m[0] + '.' + m[1] + m[2]);
    return buoc('Dùng cả ba thẻ chữ số ' + shuffle(c).join('; ') + ' và dấu phẩy để lập số thập phân có <b>hai chữ số ở phần thập phân</b>, chữ số cuối cùng khác 0.', ['Số lớn nhất lập được: ' + b(+(g[0] + '.' + '0' + g[1])), 'Số bé nhất lập được: ' + b(z)], 'Chữ số cuối khác 0 nên chữ số 0 ở phần nguyên hoặc hàng phần mười. Số lớn nhất: phần nguyên là ' + g[0] + ', được ' + g[0] + ',0' + g[1] + '. Số bé nhất: phần nguyên là 0, được ' + n(z) + '.', { k: l + l2 });
  }
  function b10_beNhat() {
    var c = rnd(2, 8), t = shuffle([1, 3, 4, 6, 7, 9].filter(function (x) { return x !== c; })), L = [c + ',' + t[0] + t[1], t[1] + ',' + c + t[2], t[2] + ',' + t[0] + c, t[0] + ',' + t[2] + t[1] + c], ten = ['đơn vị', PH[0], PH[1], PH[2]];
    return xep('Xếp các số theo giá trị của <b>chữ số ' + c + '</b> trong mỗi số, từ <b>lớn nhất</b> đến bé nhất:', L, 'Chữ số ' + c + ' lần lượt đứng ở hàng ' + ten.join(', hàng ') + '. Hàng càng xa về bên phải thì giá trị càng bé.', { key: 'b10bn' + L.join() });
  }
  function b10_moTa() {
    var t = rnd(1, 4), h = rnd(1, 9), w = pick([[9, 'số lớn nhất có một chữ số'], [10, 'số bé nhất có hai chữ số'], [99, 'số lớn nhất có hai chữ số'], [100, 'số bé nhất có ba chữ số']]), x = r2(w[0] + 2 * t / 10 + t / 100 + h / 1000);
    return sd('Tìm số thập phân có ba chữ số ở phần thập phân, biết phần nguyên là ' + w[1] + ', chữ số hàng phần trăm là ' + t + ', chữ số hàng phần mười gấp đôi chữ số hàng phần trăm, chữ số hàng phần nghìn là ' + h + '.', x, '', 'Phần nguyên: ' + w[0] + '. Hàng phần mười: ' + t + ' × 2 = ' + 2 * t + '; hàng phần trăm: ' + t + '; hàng phần nghìn: ' + h + '. Số đó là ' + n(x) + '.');
  }
  function b10_phongTo() {
    var w = rnd(1, 8), t = rnd(1, 8), a = rnd(1, 9), lo = r2(w + t / 10), hi = r2(lo + 0.1), x = r2(lo + a / 100);
    return sd('Đoạn tia số từ ' + n(lo) + ' đến ' + n(hi) + ' được chia thành 10 phần bằng nhau. Điểm A cách ' + n(lo) + ' là ' + a + ' phần. Điểm A ứng với số thập phân nào?', x, '', 'Từ ' + n(lo) + ' đến ' + n(hi) + ' là 0,1, chia 10 phần thì mỗi phần là 0,01. A ứng với số ' + n(lo) + ' + ' + n(a / 100) + ' = ' + n(x) + '.');
  }
  function b10_dayCach() {
    var k = pick([0.2, 0.3, 0.5, 0.05, 0.02]), a = r2(rnd(1, 9) * k + pick([0, 1, 2, 3])), L = [0, 1, 2, 3, 4, 5].map(function (i) { return r2(a + i * k); });
    return bd('Viết tiếp vào dãy số cách đều:', [L.slice(0, 3).map(n).join('; ') + '; ' + L.slice(3).map(b).join('; ')], 'Mỗi số hơn số đứng trước ' + n(k) + ': ' + L.map(n).join('; ') + '.');
  }
  function b10_boPhay() {
    var k = rnd(1, 3), x = tpk(1, 20, k), t = r2(x * Math.pow(10, k)), M = Math.pow(10, k);
    return buoc('Bỏ dấu phẩy của số <b>' + n(x) + '</b> thì được một số tự nhiên.', ['Số tự nhiên đó là ' + b(t), n(x) + ' = ' + ot(t, M) + ' nên số mới gấp số cũ ' + b(M) + ' lần'], n(x) + ' có ' + k + ' chữ số ở phần thập phân nên ' + n(x) + ' = ' + ps(t, M) + '. Bỏ dấu phẩy thì số đó gấp lên ' + S(M) + ' lần.');
  }
  function b10_tuPhanSo() {
    var L = lay([[1, 2], [3, 4], [1, 4], [2, 5], [4, 5], [3, 5], [1, 8], [3, 8], [7, 20], [9, 25], [3, 50], [7, 4], [5, 2], [6, 5]], 3);
    return buoc('Viết các phân số dưới dạng số thập phân:', L.map(function (x) { var M = [10, 100, 1000].find(function (m) { return m % x[1] === 0; }); return ps(x[0], x[1]) + ' = ' + ot(x[0] * M / x[1], M) + ' = ' + b(x[0] / x[1]); }), 'Đưa về phân số thập phân trước rồi viết thành số thập phân: ' + L.map(function (x) { return ps(x[0], x[1]) + ' = ' + n(x[0] / x[1]); }).join('; ') + '.');
  }
  function b10_saiO() {
    var w = rnd(2, 9), a = rnd(1, 9), k = rnd(0, 2), nm = pick(NM), Q = [[hs(w, a, 100), [n(r2(w + a / 100)), n(r2(w + a / 10)), n(r2(w + a / 1000))]], [ps(w * 10 + a, 1000), [n((w * 10 + a) / 1000), n((w * 10 + a) / 100), n((w * 10 + a) / 10)]], [hs(w, a, 1000), [n(r2(w + a / 1000)), n(r2(w + a / 100)), n(r2(w + a / 10))]]][k];
    return chon(nm + ' viết ' + Q[0] + ' thành số thập phân. Cách viết nào đúng?', Q[1][0], [Q[1][1], Q[1][2]].concat(k === 1 ? ['0,00' + (w * 10 + a)] : [n(r2(w * 10 + a / (k ? 100 : 10)))]), 'Mẫu số ' + (k ? '1 000 có ba' : '100 có hai') + ' chữ số 0 nên phần thập phân phải có đủ ' + (k ? 'ba' : 'hai') + ' chữ số, thiếu thì viết thêm chữ số 0 ngay sau dấu phẩy: ' + Q[1][0] + '.', { l: 'sym' });
  }
  them(10, [b10_honSo, b10_giaTri, b10_viet, b10_doc, b10_tia, b10_luoi, b10_tong, b10_noi], [b10_lap, b10_beNhat, b10_moTa, b10_phongTo, b10_dayCach, b10_boPhay, b10_tuPhanSo, b10_saiO]);

  /* ---------- Bài 11. So sánh các số thập phân ---------- */
  function b11_dau() {
    var w = rnd(1, 48), t = rnd(1, 8), L = shuffle([[r2(w + t / 10), String(w) + ',' + t + '0', '='], [r2(w + (t + 1) / 10), n(r2(w + (t * 10 + 9) / 100)), '>'], [r2(w + t / 100), n(r2(w + t / 10)), '<'], [r2(w + 0.9), n(w + 1), '<'], [r2(w + t / 10 + 0.001), n(r2(w + t / 10)), '>']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return n(x[0]) + ' {' + x[2] + '} ' + x[1]; }), 'So sánh phần nguyên trước, rồi lần lượt hàng phần mười, phần trăm, phần nghìn. Viết thêm chữ số 0 vào cuối phần thập phân thì giá trị không đổi.', { dau: '<=>' });
  }
  function b11_xep() {
    var w = rnd(2, 60), a = rnd(1, 8), T = [w + a / 10, w + a / 100, w + (a * 10 + rnd(1, 9)) / 100, w + a / 10 + rnd(1, 9) / 1000, w + (a + 1) / 10, w + 1 + a / 100].map(r2), L = lay(uniq(T), 4), g = Math.random() < 0.5; L.sort(function (x, y) { return g ? y - x : x - y; });
    return xep('Xếp các số theo thứ tự <b>từ ' + (g ? 'lớn đến bé' : 'bé đến lớn') + '</b>:', L.map(n), 'So sánh từng hàng từ trái sang phải; số nào có nhiều chữ số hơn ở phần thập phân chưa chắc đã lớn hơn. Thứ tự đúng: ' + L.map(n).join(g ? ' > ' : ' < ') + '.', { big: true, finish: function (x) { return x.join(g ? ' > ' : ' < '); } });
  }
  function b11_bang() {
    var x = tpk(1, 40, rnd(1, 2)), s = n(x), p = s.split(',');
    return nhieu('Số nào bằng <b>' + s + '</b>?', [s + '0', s + '00', s + '000'], [p[0] + ',0' + p[1], p[0] + '0,' + p[1], p[0] + ',' + p[1].split('').reverse().join('') + (p[1].length > 1 && p[1][0] !== p[1][1] ? '' : '5')], 'Viết thêm chữ số 0 vào <b>tận cùng bên phải</b> phần thập phân thì số thập phân không đổi. Viết chữ số 0 vào chỗ khác thì số thay đổi.');
  }
  function b11_gon() {
    var a = tpk(1, 60, 1), c = tpk(1, 60, 2), d = rnd(2, 40);
    return buoc('Bỏ các chữ số 0 ở tận cùng phần thập phân để viết gọn:', [n(a) + '00 = ' + b(a), n(c) + '0 = ' + b(c), d + ',000 = ' + b(d)], 'Chỉ bỏ được các chữ số 0 ở <b>tận cùng bên phải</b> phần thập phân: ' + n(a) + '; ' + n(c) + '; ' + d + '.', { comma: 1, gon: 1 });
  }
  function b11_chuSo() {
    var w = rnd(1, 30), h = rnd(3, 6), u = rnd(1, 9), v; do { v = rnd(1, 9); } while (v === u); var lo = u > v ? h : h + 1, dg = mang(lo, 9), sg = mang(0, lo - 1);
    return nhieu('Chữ số nào thay được vào dấu <b>?</b> để có <b>' + w + ',?' + u + ' > ' + w + ',' + h + v + '</b>', lay(dg, 3).sort().map(String), lay(sg, 3).sort().map(String), 'Phần nguyên bằng nhau nên so sánh hàng phần mười. Nếu thay bằng ' + h + ' thì so tiếp hàng phần trăm: ' + u + (u > v ? ' > ' + v + ' nên ' + h + ' thay được' : ' < ' + v + ' nên ' + h + ' không thay được') + '. Các chữ số thay được: ' + dg.join('; ') + '.');
  }
  function b11_tuNhien() {
    var a = tpk(2, 30, rnd(1, 2)), k = rnd(2, 3), L = mang(Math.floor(a) + 1, Math.floor(a) + k), c = tpk(Math.floor(a) + k, Math.floor(a) + k + 1, 1); if (Number.isInteger(c)) return b11_tuNhien();
    return buoc('Viết các số tự nhiên lớn hơn ' + n(a) + ' và bé hơn ' + n(c) + ' (từ bé đến lớn):', [L.map(b).join(' ; &nbsp; ')], 'Số tự nhiên đầu tiên lớn hơn ' + n(a) + ' là ' + L[0] + '. Các số cần tìm: ' + L.join('; ') + '.');
  }
  function b11_chay() {
    var K = pick([['chạy 60 m hết', 'giây', 'nhanh nhất', 'chậm nhất', 9, 13, 1, 'Ai chạy hết ít thời gian hơn thì nhanh hơn.'], ['nhảy xa được', 'm', 'xa nhất', 'gần nhất', 2, 3, 0, 'Số đo lớn hơn thì nhảy xa hơn.'], ['ném bóng xa', 'm', 'xa nhất', 'gần nhất', 15, 18, 0, 'Số đo lớn hơn thì ném xa hơn.']]), N = sample(NM, 4), w = rnd(K[4], K[5] - 1), L = uniq([w + 0.9, w + 0.89, w + 1.05, w + 1, w + 0.95, w + 0.8, w + 1.1].map(r2)), v = lay(L, 4), o = N.map(function (x, i) { return [v[i], x]; }).sort(function (x, y) { return K[6] ? x[0] - y[0] : y[0] - x[0]; });
    return xep('Kết quả thi của bốn bạn: ' + N.map(function (x, i) { return x + ' ' + K[0] + ' ' + n(v[i]) + ' ' + K[1]; }).join('; ') + '.<br>Xếp tên từ bạn <b>' + K[2] + '</b> đến bạn ' + K[3] + ':', o.map(function (x) { return x[1]; }), K[7] + ' ' + o.map(function (x) { return x[1] + ' ' + n(x[0]); }).join('; ') + ' (' + K[1] + ').', { key: 'b11ch' + N.join() + v.join() });
  }
  function b11_lonNhat() {
    var w = rnd(1, 40), a = rnd(5, 9), T = [w + a / 10 + pick([0, 0.03, 0.005]), w + a / 100, w + (a - 1) / 10 + 0.099, w + a / 100 + 0.007, w + (a - 2) / 10 + 0.08].map(r2);
    return chon('Số nào <b>lớn nhất</b>?', n(T[0]), T.slice(1).map(n), 'Phần nguyên đều là ' + w + '. So sánh hàng phần mười: ' + n(T[0]) + ' có chữ số hàng phần mười lớn nhất là ' + a + '. Phần thập phân dài hơn chưa chắc lớn hơn.', { l: 'sym' });
  }
  function b11_xenGiua() {
    var w = rnd(1, 40), t = rnd(0, 8), lo = r2(w + t / 10), hi = r2(lo + 0.1);
    return buoc('Xét các số thập phân có đúng hai chữ số ở phần thập phân, lớn hơn ' + n(lo) + ' và bé hơn ' + n(hi) + '.', ['Số bé nhất là ' + b(lo + 0.01), 'Số lớn nhất là ' + b(lo + 0.09), 'Có tất cả ' + b(9) + ' số'], 'Viết ' + n(lo) + ' = ' + w + ',' + t + '0 và ' + n(hi) + ' = ' + (t === 9 ? w + 1 : w) + ',' + (t + 1) % 10 + '0. Các số ở giữa: ' + n(r2(lo + 0.01)) + '; ' + n(r2(lo + 0.02)) + '; …; ' + n(r2(lo + 0.09)) + ', có 9 số.');
  }
  function b11_phanSo() {
    var x = pick([[1, 2], [3, 4], [1, 4], [2, 5], [4, 5], [7, 20], [3, 8], [7, 4], [9, 5], [11, 25]]), v = x[0] / x[1], c = r2(v + pick([-1, 1]) * pick([0.01, 0.05, 0.1, 0.02])), dau = v > c ? '>' : '<';
    return buoc('So sánh ' + ps(x[0], x[1]) + ' và ' + n(c) + ':', [ps(x[0], x[1]) + ' = ' + b(v), 'Vậy ' + ps(x[0], x[1]) + ' {' + dau + '} ' + n(c)], 'Viết phân số thành số thập phân: ' + ps(x[0], x[1]) + ' = ' + n(v) + '. So sánh ' + n(v) + ' ' + dau + ' ' + n(c) + '.', { dau: '<=>', comma: 1 });
  }
  function b11_suyLuan() {
    var w = rnd(1, 6), T = [w + 0.25, w + 0.2, w + 0.205, w + 0.052].map(r2), K = pick([['túi', 'nặng', 'nhẹ', 'kg'], ['sợi dây', 'dài', 'ngắn', 'm']]), ten = shuffle(['A', 'B', 'C', 'D']), P = [[ten[0], T[0]], [ten[1], T[2]], [ten[2], T[1]], [ten[3], T[3]]];
    return noi('Bốn ' + K[0] + ' A, B, C, D ' + K[1] + ' ' + T.map(n).sort().join(' ' + K[3] + '; ') + ' ' + K[3] + '. ' + cl(K[0]) + ' ' + ten[3] + ' ' + K[2] + ' nhất. ' + cl(K[0]) + ' ' + ten[1] + ' ' + K[1] + ' hơn ' + K[0] + ' ' + ten[2] + ' nhưng ' + K[2] + ' hơn ' + K[0] + ' ' + ten[0] + '.<br>Nối mỗi ' + K[0] + ' với số đo của nó:', P.slice().sort().map(function (x) { return [cl(K[0]) + ' ' + x[0], n(x[1]) + ' ' + K[3]]; }), 'Xếp các số từ bé đến lớn: ' + T.slice().sort(function (x, y) { return x - y; }).map(n).join(' < ') + '. ' + cl(K[2]) + ' nhất là ' + ten[3] + '; thứ tự ba ' + K[0] + ' còn lại từ ' + K[2] + ' đến ' + K[1] + ' là ' + ten[2] + ', ' + ten[1] + ', ' + ten[0] + '.', { key: 'b11sl' + w + ten.join() + K[0] });
  }
  function b11_viSao() {
    var w = rnd(2, 40), a = rnd(3, 9), c = rnd(11, a * 10 - 11), nm = pick(NM), x = r2(w + a / 10), y = r2(w + c / 100); if (c % 10 === 0) return b11_viSao();
    return chon(nm + ' nói: “' + n(y) + ' > ' + n(x) + ' vì ' + c + ' > ' + a + '.” Con nhận xét thế nào?', 'Sai: phải so hàng phần mười trước', ['Đúng: số có nhiều chữ số hơn thì lớn hơn', 'Đúng: phần thập phân là ' + c + ' lớn hơn ' + a, 'Sai: hai số này bằng nhau'], 'Phần nguyên bằng nhau thì so sánh chữ số hàng phần mười: ' + String(y).split('.')[1][0] + ' < ' + a + ' nên ' + n(y) + ' < ' + n(x) + '.', { l: 'list' });
  }
  function b11_nhomMoc() {
    var m = rnd(1, 9), L = [[m - 0.01, 0], [m - 0.1 - rnd(1, 8) / 100, 0], [m + 0.5 + rnd(1, 4) / 100, 1], [m + 0.05, 1], [m + 1.01, 2], [m + 1 + rnd(1, 9) / 10, 2]].map(function (x) { return [n(r2(x[0])), x[1]]; });
    return nhom('Xếp mỗi số vào nhóm đúng:', ['Bé hơn ' + m, 'Từ ' + m + ' đến ' + (m + 1), 'Lớn hơn ' + (m + 1)], L, 'Nhìn phần nguyên trước: phần nguyên bé hơn ' + m + ' thì số bé hơn ' + m + '; phần nguyên là ' + m + ' thì số nằm giữa ' + m + ' và ' + (m + 1) + '.');
  }
  function b11_timHai() {
    var w = rnd(1, 30), t = rnd(1, 8), h = rnd(1, 8), a = r2(w + t / 10 + h / 100), m = r2(a + 0.001 * rnd(1, 9)), d;
    d = r2(a + 0.01); return chon('Số nào lớn hơn ' + n(a) + ' nhưng bé hơn ' + n(d) + '?', n(m), shuffle([n(r2(a - 0.001)), n(r2(d + 0.001)), n(r2(a + 0.1)), n(r2(a - 0.01))]), 'Viết ' + n(a) + ' = ' + n(a) + '0 và ' + n(d) + ' = ' + n(d) + (String(d).split('.')[1].length === 1 ? '00' : '0') + '. Số ' + n(m) + ' nằm giữa hai số đó.', { l: 'sym' });
  }
  function b11_bonThe() {
    var c = lay(mang(1, 9), 3), g = c.slice().sort(function (x, y) { return y - x; }), l = +(g[0] + '' + g[1] + '.' + g[2]), z = +(g[2] + '.' + g[1] + g[0]);
    return buoc('Có ba thẻ chữ số ' + c.join('; ') + ' và một thẻ dấu phẩy. Ghép cả bốn thẻ thành các số thập phân (dấu phẩy không đứng đầu, không đứng cuối).', ['Số lớn nhất ghép được: ' + b(l), 'Số bé nhất ghép được: ' + b(z)], 'Muốn số lớn nhất thì phần nguyên có hai chữ số và lớn nhất: ' + n(l) + '. Muốn số bé nhất thì phần nguyên có một chữ số bé nhất, rồi xếp các chữ số còn lại từ bé đến lớn: ' + n(+(g[2] + '.' + g[1] + g[0])) + '.');
  }
  them(11, [b11_dau, b11_xep, b11_bang, b11_gon, b11_chuSo, b11_tuNhien, b11_chay, b11_lonNhat], [b11_xenGiua, b11_phanSo, b11_suyLuan, b11_viSao, b11_nhomMoc, b11_timHai, b11_bonThe]);

  /* ---------- Bài 12. Viết số đo đại lượng dưới dạng số thập phân ---------- */
  var DD12 = [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['cm', 'mm', 10], ['m', 'mm', 1000]], KL12 = [['kg', 'g', 1000], ['tấn', 'kg', 1000], ['yến', 'kg', 10], ['tạ', 'kg', 100], ['tấn', 'tạ', 10]], DT12 = [['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['cm²', 'mm²', 100]];
  function f12(D, a, be) { var c = be ? rnd(1, Math.max(1, D[2] / 10 - 1)) : rnd(1, D[2] - 1); if (D[2] >= 100 && c % 10 === 0) c++; return { a: a, c: c, x: r2(a + c / D[2]) }; }   /* a đơn vị lớn và c đơn vị bé */
  function dd12(L, ten) {
    var d = shuffle(L).slice(0, 3), T = d.map(function (D, i) { return f12(D, i === 2 ? 0 : rnd(1, 12), i === 1); });
    return buoc('Viết số thập phân thích hợp vào ô trống:', T.map(function (t, i) { return (t.a ? t.a + ' ' + d[i][0] + ' ' : '') + t.c + ' ' + d[i][1] + ' = ' + b(t.x) + ' ' + d[i][0]; }), 'Đổi phần đơn vị bé ra phân số thập phân của đơn vị lớn: ' + T.map(function (t, i) { return t.c + ' ' + d[i][1] + ' = ' + ps(t.c, d[i][2]) + ' ' + d[i][0]; }).join('; ') + '.', { k: ten });
  }
  function b12_doDai() { return dd12(DD12, 'dd'); }
  function b12_khoiLuong() { return dd12(KL12, 'kl'); }
  function b12_dienTich() { return dd12(DT12, 'dt'); }
  function b12_buoc() {
    var D = pick([DD12[0], DD12[1], KL12[0], KL12[1], DT12[0], ['l', 'ml', 1000]]), t = f12(D, rnd(1, 9), Math.random() < 0.6), d0 = D[0] === 'l' ? 'lít' : D[0];
    return buoc('Đổi <b>' + t.a + ' ' + d0 + ' ' + t.c + ' ' + D[1] + '</b> ra ' + d0 + ':', [t.a + ' ' + d0 + ' ' + t.c + ' ' + D[1] + ' = ' + ho(t.a, t.c, D[2]) + ' ' + d0 + ' = ' + b(t.x) + ' ' + d0], '1 ' + d0 + ' = ' + S(D[2]) + ' ' + D[1] + ' nên ' + t.c + ' ' + D[1] + ' = ' + ps(t.c, D[2]) + ' ' + d0 + '. Mẫu số ' + S(D[2]) + ' có ' + (String(D[2]).length - 1) + ' chữ số 0 nên phần thập phân có ' + (String(D[2]).length - 1) + ' chữ số: ' + n(t.x) + ' ' + d0 + '.');
  }
  function b12_nguoc() {
    var d = shuffle([DD12[1], DD12[0], KL12[0], KL12[1], DT12[0]]).slice(0, 2), T = d.map(function (D, i) { return f12(D, rnd(1, 9), i === 1); });
    return buoc('Viết số thích hợp vào ô trống:', T.map(function (t, i) { return n(t.x) + ' ' + d[i][0] + ' = ' + b(t.a) + ' ' + d[i][0] + ' ' + b(t.c) + ' ' + d[i][1]; }), T.map(function (t, i) { return n(t.x) + ' ' + d[i][0] + ' = ' + hs(t.a, t.c, d[i][2]) + ' ' + d[i][0] + ' = ' + t.a + ' ' + d[i][0] + ' ' + t.c + ' ' + d[i][1]; }).join('; ') + '.');
  }
  function b12_noi() {
    var D = pick([DD12[1], DT12[0]]), a = rnd(1, 9), c = rnd(1, 9), L = [[a + ' ' + D[0] + ' ' + c + '0 ' + D[1], n(r2(a + c / 10)) + ' ' + D[0]], [a + ' ' + D[0] + ' ' + c + ' ' + D[1], n(r2(a + c / 100)) + ' ' + D[0]], [a + '0 ' + D[0] + ' ' + c + ' ' + D[1], n(r2(a * 10 + c / 100)) + ' ' + D[0]], [a * 10 + c + ' ' + D[1], n(r2((a * 10 + c) / 100)) + ' ' + D[0]]];
    return noi('Nối các số đo bằng nhau:', L, '1 ' + D[0] + ' = 100 ' + D[1] + ', nên phần ' + D[1] + ' chiếm hai chữ số sau dấu phẩy: ' + c + ' ' + D[1] + ' viết là 0,0' + c + ' ' + D[0] + ', ' + c + '0 ' + D[1] + ' viết là 0,' + c + ' ' + D[0] + '.');
  }
  function b12_dungTich() {
    var a = rnd(1, 4), c = 5 * rnd(3, 19), d = 5 * rnd(21, 199);
    return buoc('Đổi ra lít (viết số thập phân):', [a + ' lít ' + d + ' ml = ' + b(a + d / 1000) + ' lít', c + ' ml = ' + b(c / 1000) + ' lít'], '1 lít = 1 000 ml. ' + d + ' ml = ' + ps(d, 1000) + ' lít; ' + c + ' ml = ' + ps(c, 1000) + ' lít = ' + n(c / 1000) + ' lít.');
  }
  function b12_thucTe() {
    var K = pick([['Cây cầu dài', 'm', 'km', 1000, 105, 985], ['Bạn ' + pick(NM) + ' cao', 'cm', 'm', 100, 131, 158], ['Con voi con nặng', 'kg', 'tấn', 1000, 105, 960], ['Gói bánh nặng', 'g', 'kg', 1000, 85, 450], ['Mặt bàn có diện tích', 'dm²', 'm²', 100, 45, 98]]), v = rnd(K[4], K[5]); if (v % 10 === 0) v++;
    return sd(K[0] + ' ' + v + ' ' + K[1] + '. Viết số đo đó theo đơn vị ' + K[2] + ':', v / K[3], K[2], '1 ' + K[2] + ' = ' + S(K[3]) + ' ' + K[1] + ' nên ' + v + ' ' + K[1] + ' = ' + ps(v, K[3]) + ' ' + K[2] + ' = ' + n(v / K[3]) + ' ' + K[2] + '.');
  }
  function b12_soSanh() {
    var a = rnd(2, 9), c = rnd(2, 9), L = shuffle([[n(r2(a + c / 10)) + ' m', a + ' m ' + c + ' cm', '>'], [n(r2(a + c / 100)) + ' m²', a + ' m² ' + c + ' dm²', '='], [n(r2(a + c / 10)) + ' tấn', a + ' tấn ' + c + ' tạ', '='], [n(r2(a + c / 100)) + ' kg', a + ' kg ' + c + '0 g', '='], [n(r2(a + c / 1000)) + ' km', a + ' km ' + c + '0 m', '<']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'Đổi về cùng một đơn vị rồi so sánh. Ví dụ ' + a + ' m ' + c + ' cm = ' + n(r2(a + c / 100)) + ' m; ' + a + ' kg ' + c + '0 g = ' + n(r2(a + c / 100)) + ' kg; ' + a + ' km ' + c + '0 m = ' + n(r2(a + c / 100)) + ' km.', { dau: '<=>' });
  }
  function b12_xep() {
    var a = rnd(1, 7), c = rnd(1, 8), K = pick([['m', 'cm', 100], ['m²', 'dm²', 100]]), L = [[a + c / 100, a + ' ' + K[0] + ' ' + c + ' ' + K[1]], [a + c / 10, n(r2(a + c / 10)) + ' ' + K[0]], [a + c / 10 + 0.05, (a * 100 + c * 10 + 5) + ' ' + K[1]], [a - 0.05, n(r2(a - 0.05)) + ' ' + K[0]]].sort(function (x, y) { return x[0] - y[0]; });
    return xep('Xếp các số đo theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'Đổi tất cả ra ' + K[0] + ': ' + L.map(function (x) { return n(r2(x[0])); }).join(' < ') + ' (' + K[0] + ').');
  }
  function b12_nangNhat() {
    var w = pick([1, 2]), F = shuffle(['thịt', 'cá', 'tôm', 'rau']), T = shuffle([[F[0], w + ' kg 5 g', w + 0.005], [F[1], n(w + 0.45) + ' kg', w + 0.45], [F[2], S(w * 1000 + 405) + ' g', w + 0.405], [F[3], w + ' kg 400 g', w + 0.4]]), o = T.slice().sort(function (x, y) { return y[2] - x[2]; });
    return xep('Mẹ mua ' + T.map(function (x) { return x[1] + ' ' + x[0]; }).join('; ') + '. Xếp tên thực phẩm theo khối lượng <b>từ nặng đến nhẹ</b>:', o.map(function (x) { return cl(x[0]); }), 'Đổi ra ki-lô-gam: ' + o.map(function (x) { return x[0] + ' ' + n(r2(x[2])) + ' kg'; }).join('; ') + '.', { key: 'b12nn' + w + T.map(function (x) { return x[0]; }).join() });
  }
  function b12_sai() {
    var a = rnd(2, 9), c = rnd(2, 9), nm = pick(NM), K = pick([['m', 'cm', 'hai', 100], ['kg', 'g', 'ba', 1000], ['m²', 'dm²', 'hai', 100]]), x = r2(a + c / K[3]);
    return chon(nm + ' viết: ' + a + ' ' + K[0] + ' ' + c + ' ' + K[1] + ' = ' + a + ',' + c + ' ' + K[0] + '. Con sửa lại thế nào?', n(x) + ' ' + K[0], [a + ',' + c + '0 ' + K[0], n(r2(a + c / (K[3] === 100 ? 1000 : 100))) + ' ' + K[0], a + '0,' + c + ' ' + K[0]], '1 ' + K[0] + ' = ' + S(K[3]) + ' ' + K[1] + ' nên phần ' + K[1] + ' phải chiếm ' + K[2] + ' chữ số sau dấu phẩy: ' + a + ' ' + K[0] + ' ' + c + ' ' + K[1] + ' = ' + n(x) + ' ' + K[0] + '.', { l: 'sym' });
  }
  function b12_tinhRoiDoi() {
    var K = pick([['Mỗi túi gạo nặng', 'g', 'kg', 1000, 'túi gạo', 25 * rnd(31, 59)], ['Mỗi tấm vải dài', 'cm', 'm', 100, 'tấm vải', 5 * rnd(31, 59)], ['Mỗi chai nước mắm có', 'ml', 'lít', 1000, 'chai nước mắm', 25 * rnd(15, 38)]]), k = rnd(3, 6), t = K[5] * k; if (t % K[3] === 0) return b12_tinhRoiDoi();
    return buoc(K[0] + ' ' + S(K[5]) + ' ' + K[1] + '. Hỏi ' + k + ' ' + K[4] + ' như thế ' + (K[1] === 'cm' ? 'dài' : K[1] === 'g' ? 'nặng' : 'có') + ' bao nhiêu ' + K[2] + '?', [S(K[5]) + ' × ' + k + ' = ' + b(t) + ' (' + K[1] + ')', 'Đổi: ' + b(t) + ' ' + K[1] + ' = ' + b(t / K[3]) + ' ' + K[2]], S(K[5]) + ' × ' + k + ' = ' + S(t) + ' (' + K[1] + '). 1 ' + K[2] + ' = ' + S(K[3]) + ' ' + K[1] + ' nên ' + S(t) + ' ' + K[1] + ' = ' + n(t / K[3]) + ' ' + K[2] + '.');
  }
  function b12_baCach() {
    var a = rnd(1, 9), c = rnd(1, 9), d = rnd(1, 9), t = a * 100 + c * 10 + d;
    return buoc('Viết ' + a + ' m ' + c + ' dm ' + d + ' cm theo ba cách:', ['= ' + b(t / 100) + ' m', '= ' + b(t / 10) + ' dm', '= ' + b(t) + ' cm'], a + ' m ' + c + ' dm ' + d + ' cm = ' + t + ' cm. Đổi ra dm thì chia 10, đổi ra m thì chia 100: ' + n(t / 10) + ' dm; ' + n(t / 100) + ' m.');
  }
  function b12_hinh() {
    var a = 5 * rnd(25, 48), c = 5 * rnd(13, 22); while (a * 2 + c * 2 === 0 || (a + c) % 50 === 0) c += 5; var p = (a + c) * 2;
    return buoc('Tính chu vi tấm bìa hình chữ nhật rồi đổi ra mét:', ['Chu vi: ' + b(p) + ' cm = ' + b(p / 100) + ' m'], '(' + a + ' + ' + c + ') × 2 = ' + p + ' (cm). ' + p + ' cm = ' + n(p / 100) + ' m.', { v: V('cn', a, c, 'cm'), k: p });
  }
  function b12_nhom() {
    var a = rnd(2, 8), c = rnd(1, 9), L = [[a + ' m ' + c + ' dm', 0], [(a * 100 + c * 10) + ' cm', 0], [a + ',' + c + '0 m', 0], [a + ' m ' + c + ' cm', 1], [(a * 100 + c) + ' cm', 1], [a + ',0' + c + ' m', 1]];
    return nhom('Xếp các số đo vào nhóm đúng:', ['Bằng ' + a + ',' + c + ' m', 'Không bằng ' + a + ',' + c + ' m'], L, a + ',' + c + ' m = ' + a + ' m ' + c + ' dm = ' + (a * 100 + c * 10) + ' cm. Còn ' + a + ' m ' + c + ' cm = ' + (a * 100 + c) + ' cm = ' + a + ',0' + c + ' m.');
  }
  them(12, [b12_doDai, b12_khoiLuong, b12_dienTich, b12_buoc, b12_nguoc, b12_noi, b12_dungTich, b12_thucTe], [b12_soSanh, b12_xep, b12_nangNhat, b12_sai, b12_tinhRoiDoi, b12_baCach, b12_hinh, b12_nhom]);

  /* ---------- Bài 13. Làm tròn số thập phân ---------- */
  var HG = ['số tự nhiên gần nhất', 'hàng phần mười', 'hàng phần trăm'], HG2 = [PH[0], PH[1], PH[2]];
  function lt(x, k) { var M = Math.pow(10, k); return r2(Math.floor(r2(x * M) + 0.5) / M); }   /* làm tròn đến k chữ số thập phân */
  function lt13(k, m, d) { var x; do { x = tpk(1, m || 60, d || k + 1); } while (lt(x, k) === x || (k && Number.isInteger(r2(lt(x, k) * Math.pow(10, k - 1))))); return x; }   /* kết quả không tận cùng bằng 0 để khỏi phân vân 4 hay 4,0 */
  function ct13(x, k) { var c = String(x).split('.')[1][k]; return 'chữ số ' + HG2[k].replace('phần', 'hàng phần') + ' là ' + c + (+c < 5 ? ' < 5 nên làm tròn xuống' : ' ≥ 5 nên làm tròn lên'); }
  function lam13(k) {
    var L = [lt13(k, 30), lt13(k, 99), lt13(k, 60, k + 2 > 3 ? 3 : k + 2)];
    return buoc('Làm tròn mỗi số đến <b>' + HG[k] + '</b>:', L.map(function (x) { return n(x) + ' làm tròn thành ' + b(lt(x, k)); }), L.slice(0, 2).map(function (x) { return n(x) + ': ' + ct13(x, k) + ', được ' + n(lt(x, k)); }).join('. ') + '. Còn ' + n(L[2]) + ' được ' + n(lt(L[2], k)) + '.');
  }
  function b13_tuNhien() { return lam13(0); }
  function b13_muoi() { return lam13(1); }
  function b13_tram() { return lam13(2); }
  function b13_baHang() {
    var x; do { x = tpk(2, 90, 3); } while ([1, 2].some(function (k) { return Number.isInteger(r2(lt(x, k) * Math.pow(10, k - 1))); }));
    return buoc('Làm tròn số <b>' + n(x) + '</b>:', ['Đến số tự nhiên gần nhất: ' + b(lt(x, 0)), 'Đến hàng phần mười: ' + b(lt(x, 1)), 'Đến hàng phần trăm: ' + b(lt(x, 2))], 'Muốn làm tròn đến hàng nào thì nhìn chữ số đứng ngay sau hàng đó: ' + [0, 1, 2].map(function (k) { return ct13(x, k); }).join('; ') + '.');
  }
  function b13_tia() {
    var a = rnd(1, 8), t = pick([1, 2, 3, 4, 6, 7, 8, 9]), x = r2(a + t / 10), g = t < 5 ? a : a + 1;
    return buoc('Nhìn tia số, xem ' + n(x) + ' gần số tự nhiên nào hơn:', [n(x) + ' cách ' + a + ' là ' + b(t / 10) + ', cách ' + (a + 1) + ' là ' + b(1 - t / 10), 'Vậy ' + n(x) + ' làm tròn thành ' + b(g)], n(x) + ' gần ' + g + ' hơn nên làm tròn đến số tự nhiên gần nhất được ' + g + '.', { v: V('ts', a, a + 1, 0.1, a + ',' + (a + 1), 'A:' + x), k: x });
  }
  function b13_noi() {
    var w = rnd(2, 40), L = [[w + 0.1 * rnd(1, 4) + 0.03, w], [w + 0.5 + 0.1 * rnd(0, 4), w + 1], [w + 1.5 + 0.1 * rnd(0, 4), w + 2], [w - 0.7 - 0.1 * rnd(0, 1), w - 1]].map(function (x) { return [n(r2(x[0])), String(x[1])]; });
    return noi('Nối mỗi số với kết quả làm tròn đến số tự nhiên gần nhất:', L, 'Chữ số hàng phần mười bé hơn 5 thì giữ nguyên phần nguyên; từ 5 trở lên thì thêm 1 vào phần nguyên. ' + L.map(function (x) { return x[0] + ' thành ' + x[1]; }).join('; ') + '.', { big: true });
  }
  function b13_chonDuoc() {
    var x = tpk(2, 40, 1), u = r2(x), D = lay([-0.05, -0.04, -0.03, -0.02, -0.01, 0.01, 0.02, 0.03, 0.04], 3).map(function (d) { return n(r2(u + d)); }), Z = lay([-0.06, -0.07, -0.08, 0.05, 0.06, 0.07, 0.08], 3).map(function (d) { return n(r2(u + d)); });
    return nhieu('Những số nào làm tròn đến hàng phần mười thì được <b>' + n(x) + '</b>?', D, Z, 'Các số từ ' + n(r2(u - 0.05)) + ' đến dưới ' + n(r2(u + 0.05)) + ' đều làm tròn thành ' + n(u) + '. Vì vậy chọn ' + D.join('; ') + '.');
  }
  function b13_thucTe() {
    var K = pick([[NM[rnd(0, NM.length - 1)] + ' cao ', 1.28, 1.62, 'm', 1, 'chiều cao đó'], ['Một quả dưa hấu nặng ', 2.11, 4.89, 'kg', 1, 'khối lượng đó'], ['Quãng đường từ nhà đến trường dài ', 1.12, 5.88, 'km', 1, 'số đo đó'], ['Một bể cá chứa ', 21.2, 58.7, 'lít nước', 0, 'số lít nước đó']]), x; do { x = K[4] ? tpk(K[1], K[2], 2) : tpk(K[1], K[2], 1); } while (Number.isInteger(r2(lt(x, K[4]) * (K[4] ? 1 : 0.5))) && K[4]);
    return sd(K[0] + n(x) + ' ' + K[3] + '. Làm tròn ' + K[5] + ' đến ' + HG[K[4]] + ' thì được bao nhiêu?', lt(x, K[4]), K[3].split(' ')[0], n(x) + ' có ' + ct13(x, K[4]) + ', được ' + n(lt(x, K[4])) + '.');
  }
  function b13_nguoc() {
    var a = rnd(3, 50);
    return buoc('Các số có <b>một chữ số</b> ở phần thập phân, làm tròn đến số tự nhiên gần nhất thì được ' + a + '.', ['Số bé nhất là ' + b(a - 0.5), 'Số lớn nhất là ' + b(a + 0.4)], 'Từ ' + n(a - 0.5) + ' trở lên thì làm tròn lên thành ' + a + '; đến ' + n(r2(a + 0.4)) + ' vẫn làm tròn xuống thành ' + a + ', còn ' + n(a + 0.5) + ' đã thành ' + (a + 1) + '.');
  }
  function b13_nguoc2() {
    var x = tpk(2, 30, 1);
    return buoc('Các số có <b>hai chữ số</b> ở phần thập phân, làm tròn đến hàng phần mười thì được ' + n(x) + '.', ['Số bé nhất là ' + b(x - 0.05), 'Số lớn nhất là ' + b(x + 0.04), 'Có tất cả ' + b(10) + ' số như vậy'], 'Các số đó là ' + n(r2(x - 0.05)) + '; ' + n(r2(x - 0.04)) + '; …; ' + n(r2(x + 0.04)) + ', có 10 số (kể cả ' + n(x) + '0).');
  }
  function b13_chuSo() {
    var a = rnd(2, 30), u = rnd(1, 9), len = Math.random() < 0.5, D = len ? mang(5, 9) : mang(0, 4), Z = len ? mang(0, 4) : mang(5, 9);
    return nhieu('Số <b>' + a + ',?' + u + '</b> làm tròn đến số tự nhiên gần nhất được <b>' + (len ? a + 1 : a) + '</b>. Dấu ? có thể là chữ số nào?', lay(D, 3).map(String), lay(Z, 3).map(String), 'Chữ số hàng phần mười ' + (len ? 'từ 5 trở lên thì làm tròn lên ' + (a + 1) : 'bé hơn 5 thì làm tròn xuống ' + a) + '. Dấu ? có thể là ' + D.join('; ') + '.');
  }
  function b13_nhom() {
    var a = rnd(2, 20), L = [[a - 0.5, 0], [a + 0.49, 0], [a + 0.5, 1], [a + 1.4, 1], [a + 1.51, 2], [a + 2.05, 2]].map(function (x) { return [n(r2(x[0])), x[1]]; });
    return nhom('Làm tròn mỗi số đến số tự nhiên gần nhất rồi xếp vào nhóm:', ['Được ' + a, 'Được ' + (a + 1), 'Được ' + (a + 2)], L, 'Chỉ nhìn chữ số hàng phần mười. ' + n(r2(a + 0.49)) + ' có chữ số hàng phần mười là 4 nên được ' + a + '; ' + n(a + 0.5) + ' có chữ số hàng phần mười là 5 nên được ' + (a + 1) + '.');
  }
  function b13_saiO() {
    var w = rnd(2, 30), t = rnd(1, 8), h = rnd(5, 9), x = r2(w + t / 10 + h / 100), nm = pick(NM);
    return chon(nm + ' làm tròn ' + n(x) + ' đến hàng phần mười được ' + n(r2(w + t / 10)) + '. Con nhận xét thế nào?', 'Sai, phải được ' + n(r2(w + (t + 1) / 10)), ['Đúng, chỉ cần bỏ chữ số ' + h, 'Sai, phải được ' + (w + 1), 'Sai, phải được ' + n(r2(w + t / 10 + 0.01 * (h + 1) + 0.1 > w + 1 ? w + t / 10 + 0.05 : w + (t + 1) / 10 + 0.05))], 'Chữ số hàng phần trăm là ' + h + ' ≥ 5 nên phải thêm 1 vào hàng phần mười: ' + n(r2(w + (t + 1) / 10)) + '.', { l: 'list' });
  }
  function b13_uocLuong() {
    var K = pick([['bao gạo', 'nặng', 'kg'], ['cuộn dây', 'dài', 'm'], ['can dầu', 'chứa', 'lít']]), x = [tpk(2, 20, 2), tpk(2, 20, 2), tpk(2, 20, 2)], y = x.map(function (v) { return lt(v, 0); });
    return buoc('Ba ' + K[0] + ' ' + K[1] + ' ' + x.map(n).join(' ' + K[2] + '; ') + ' ' + K[2] + '. Làm tròn từng số đo đến số tự nhiên gần nhất rồi ước lượng tổng:', [y.map(b).join(' + ') + ' = ' + b(tong(y)) + ' (' + K[2] + ')'], x.map(function (v, i) { return n(v) + ' thành ' + y[i]; }).join('; ') + '. Tổng khoảng ' + y.join(' + ') + ' = ' + tong(y) + ' (' + K[2] + ').');
  }
  function b13_hieu() {
    var a = rnd(3, 40), t = pick([1, 2, 3, 4, 6, 7, 8, 9]), x = r2(a + t / 10), g = lt(x, 0), h = r2(Math.abs(x - g));
    return buoc('Làm tròn ' + n(x) + ' đến số tự nhiên gần nhất. Số làm tròn hơn hoặc kém số ban đầu bao nhiêu?', ['Số làm tròn: ' + b(g), 'Chênh lệch: ' + b(h)], n(x) + ' làm tròn thành ' + g + '. Từ ' + n(Math.min(x, g)) + ' đến ' + n(Math.max(x, g)) + ' là ' + n(h) + '.');
  }
  them(13, [b13_tuNhien, b13_muoi, b13_tram, b13_baHang, b13_tia, b13_noi, b13_chonDuoc, b13_thucTe], [b13_nguoc, b13_nguoc2, b13_chuSo, b13_nhom, b13_saiO, b13_uocLuong, b13_hieu]);

  /* ---------- Bài 14. Luyện tập chung ---------- */
  function b14_the() {
    var c = lay(mang(1, 9), 3).concat([0]), g = c.slice().sort(function (x, y) { return y - x; }), m = c.slice().sort(function (x, y) { return x - y; }), l = r2(+(g[0] + '' + g[1] + '.0' + g[2])), z = +(m[0] + '.' + m[1] + m[2] + m[3]);
    return buoc('Lập số thập phân từ bốn chữ số ' + shuffle(c).join('; ') + ', mỗi chữ số dùng một lần, chữ số cuối cùng khác 0.', ['Số bé nhất có một chữ số ở phần nguyên: ' + b(z), 'Số lớn nhất có hai chữ số ở phần nguyên: ' + b(l)], 'Bé nhất: phần nguyên là 0, các chữ số sau dấu phẩy xếp từ bé đến lớn: ' + n(z) + '. Lớn nhất: phần nguyên là ' + g[0] + g[1] + '; chữ số cuối khác 0 nên hàng phần mười là 0: ' + n(l) + '.');
  }
  function b14_canNang() {
    var N = sample(NM, 3), w = rnd(28, 40), L = lay([w + 0.05, w + 0.5, w + 0.45, w + 0.55, w + 1.1].map(r2), 3).sort(function (x, y) { return x - y; });
    return buoc('Cân nặng của ' + N.map(function (x, i) { return x + ' là ' + n(L[(i + 1) % 3]) + ' kg'; }).join(', ') + '.', ['Bạn nhẹ nhất nặng ' + b(L[0]) + ' kg', 'Bạn nặng nhất nặng ' + b(L[2]) + ' kg, làm tròn đến số tự nhiên gần nhất là ' + b(lt(L[2], 0)) + ' kg'], 'So sánh: ' + L.map(n).join(' < ') + '. ' + n(L[2]) + ' có ' + ct13(L[2], 0) + ', được ' + lt(L[2], 0) + '.');
  }
  function b14_doiLamTron() {
    var K = pick([['km', 'm', 1000], ['kg', 'g', 1000], ['tấn', 'kg', 1000]]), x; do { x = tpk(1, 9, 3); } while ([1, 2].some(function (k) { return Number.isInteger(r2(lt(x, k) * Math.pow(10, k - 1))); })); var v = r2(x * 1000);
    return buoc('Đổi ' + S(v) + ' ' + K[1] + ' ra ' + K[0] + ' rồi làm tròn:', [S(v) + ' ' + K[1] + ' = ' + b(x) + ' ' + K[0], 'Làm tròn đến hàng phần mười: ' + b(lt(x, 1)) + ' ' + K[0], 'Làm tròn đến số tự nhiên gần nhất: ' + b(lt(x, 0)) + ' ' + K[0]], S(v) + ' ' + K[1] + ' = ' + n(x) + ' ' + K[0] + '. ' + cl(ct13(x, 1)) + ': ' + n(lt(x, 1)) + '. ' + cl(ct13(x, 0)) + ': ' + lt(x, 0) + '.');
  }
  function b14_batKi() {
    var x = tpk(3, 40, 2), a = Math.floor(x), p = String(x).split('.')[1];
    return nhieu('Chọn các câu đúng về số <b>' + n(x) + '</b>:', lay(['Phần nguyên là ' + a, 'Chữ số hàng phần trăm là ' + p[1], n(x) + ' = ' + n(x) + '0', 'Số này nằm giữa ' + a + ' và ' + (a + 1)], 3), [n(x) + ' > ' + (a + 1), 'Chữ số hàng phần mười là ' + (p[0] === p[1] ? (+p[0] + 1) % 10 : p[1]), 'Làm tròn đến số tự nhiên gần nhất được ' + (lt(x, 0) === a ? a + 1 : a)], 'Số ' + n(x) + ' có phần nguyên ' + a + ', hàng phần mười là ' + p[0] + ', hàng phần trăm là ' + p[1] + ', nằm giữa ' + a + ' và ' + (a + 1) + ', làm tròn được ' + lt(x, 0) + '.');
  }
  onBai(14, [10, 11, 12, 13], [b14_canNang, b14_doiLamTron], [b14_the, b14_batKi, b14_doiLamTron]);

  /* ---------- Bài 15. Ki-lô-mét vuông. Héc-ta ---------- */
  function b15_doi() {
    var a = rnd(2, 48), c = rnd(2, 9), d = rnd(2, 38);
    return buoc('Viết số thích hợp vào ô trống:', [a + ' ha = ' + b(a * 10000) + ' m²', c + ' km² = ' + b(c * 100) + ' ha', d + ' km² = ' + b(d * 100) + ' ha'], '1 ha = 10 000 m²; 1 km² = 100 ha. ' + a + ' ha = ' + S(a * 10000) + ' m²; ' + c + ' km² = ' + c * 100 + ' ha.');
  }
  function b15_doiNguoc() {
    var a = rnd(2, 60), c = rnd(2, 40), d = rnd(1, 9);
    return buoc('Viết số thích hợp vào ô trống:', [S(a * 10000) + ' m² = ' + b(a) + ' ha', S(c * 100) + ' ha = ' + b(c) + ' km²', S(d * 1000000) + ' m² = ' + b(d) + ' km²'], 'Cứ 10 000 m² là 1 ha; cứ 100 ha là 1 km²; 1 km² = 1 000 000 m².');
  }
  function b15_hon() {
    var a = rnd(1, 9), c = rnd(11, 99), d = rnd(1, 9), e = rnd(1, 9) * 100;
    return buoc('Viết số thích hợp vào ô trống:', [a + ' km² ' + c + ' ha = ' + b(a * 100 + c) + ' ha', d + ' ha ' + e + ' m² = ' + b(d * 10000 + e) + ' m²'], a + ' km² = ' + a * 100 + ' ha nên ' + a + ' km² ' + c + ' ha = ' + (a * 100 + c) + ' ha. ' + d + ' ha = ' + S(d * 10000) + ' m² nên ' + d + ' ha ' + e + ' m² = ' + S(d * 10000 + e) + ' m².');
  }
  function b15_tp() {
    var a = rnd(1, 9), c = rnd(1, 9), e = rnd(11, 98), u = rnd(1, 9) * 1000 + 500 * rnd(0, 1);
    return bd('Viết số đo dưới dạng số thập phân:', [a + ' km² ' + c + ' ha = ' + b(a + c / 100) + ' km²', e + ' ha = ' + b(e / 100) + ' km²', S(u) + ' m² = ' + b(u / 10000) + ' ha'], '1 ha = ' + ps(1, 100) + ' km²; 1 m² = ' + ps(1, 10000) + ' ha. ' + a + ' km² ' + c + ' ha = ' + n(r2(a + c / 100)) + ' km²; ' + S(u) + ' m² = ' + n(u / 10000) + ' ha.');
  }
  function b15_donVi() {
    return noi('Chọn đơn vị đo diện tích phù hợp cho mỗi vật:', lay([['Một tỉnh', '4 000 km²'], ['Một cánh đồng', '15 ha'], ['Một phòng học', '48 m²'], ['Một tờ giấy', '6 dm²'], ['Một con tem', '8 cm²']], 4), 'Diện tích rất lớn như tỉnh, thành phố thì dùng ki-lô-mét vuông; cánh đồng, khu rừng dùng héc-ta; phòng học dùng mét vuông; vật nhỏ dùng đề-xi-mét vuông, xăng-ti-mét vuông.');
  }
  function b15_canh() {
    var k = pick([1, 2, 3, 4, 5]), c = k * 100;
    return buoc('Một khu đất hình vuông có cạnh ' + c + ' m.', ['Diện tích: ' + b(c * c) + ' m² = ' + b(k * k) + ' ha'], c + ' × ' + c + ' = ' + S(c * c) + ' (m²). Hình vuông cạnh 100 m có diện tích 1 ha, nên ' + S(c * c) + ' m² = ' + k * k + ' ha.', { v: V('vu', c, 'm'), k: c });
  }
  function b15_ruong() {
    var a = rnd(3, 12) * 100, c = pick([50, 100, 150, 200].filter(function (x) { return x < a; })); if (a * c % 10000) return b15_ruong();
    return buoc('Một cánh đồng hình chữ nhật dài ' + S(a) + ' m, rộng ' + c + ' m. Diện tích cánh đồng là bao nhiêu héc-ta?', [S(a) + ' × ' + c + ' = ' + b(a * c) + ' (m²)', b(a * c) + ' m² = ' + b(a * c / 10000) + ' ha'], S(a) + ' × ' + c + ' = ' + S(a * c) + ' (m²). Cứ 10 000 m² là 1 ha: ' + S(a * c) + ' : 10 000 = ' + a * c / 10000 + ' (ha).');
  }
  function b15_ss() {
    var a = rnd(2, 9), L = shuffle([[a + ' km²', a * 10 + ' ha', '>'], [a + ' ha', S(a * 10000) + ' m²', '='], [a + ' km² 5 ha', a * 100 + 50 + ' ha', '<'], [S(a * 1000) + ' m²', a + ' ha', '<'], [a + '00 ha', a + ' km²', '=']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'Đổi về cùng đơn vị rồi so sánh: 1 km² = 100 ha, 1 ha = 10 000 m².', { dau: '<=>' });
  }
  function b15_rung() {
    var t = pick([400, 500, 600, 800]), k = pick([[1, 4], [2, 5], [3, 5], [3, 4], [1, 2], [7, 10]]), d = t * k[0] / k[1]; if (d % 100 === 0 && d === t) return b15_rung();
    return buoc('Một khu rừng rộng ' + t / 100 + ' km², trong đó ' + ps(k[0], k[1]) + ' diện tích là rừng thông, còn lại là rừng tràm.', ['Khu rừng rộng ' + b(t) + ' ha', 'Rừng thông: ' + b(d) + ' ha', 'Rừng tràm: ' + b(t - d) + ' ha'], t / 100 + ' km² = ' + t + ' ha. Rừng thông: ' + t + ' × ' + ps(k[0], k[1]) + ' = ' + d + ' (ha). Rừng tràm: ' + t + ' − ' + d + ' = ' + (t - d) + ' (ha).');
  }
  function b15_vuDua() {
    var a = rnd(2, 9), nm = pick(NM);
    return chon(nm + ' nói: “' + a + ' km² = ' + a * 10 + ' ha vì hai đơn vị liền nhau thì gấp 10 lần.” Con nhận xét thế nào?', 'Sai: 1 km² = 100 ha nên được ' + a * 100 + ' ha', ['Đúng, vì 1 km² = 10 ha', 'Sai: 1 km² = 1 000 ha nên được ' + S(a * 1000) + ' ha', 'Đúng, vì km² lớn hơn ha'], 'Hai đơn vị đo diện tích liền nhau gấp, kém nhau 100 lần: 1 km² = 100 ha.', { l: 'list' });
  }
  function b15_thoc() {
    var a = rnd(3, 9) * 100, c = rnd(2, 5) * 100; if (c >= a) return b15_thoc(); var h = a * c / 10000, k = pick([55, 60, 65, 70]);
    return buoc('Một cánh đồng hình chữ nhật dài ' + a + ' m, rộng ' + c + ' m. Mỗi héc-ta thu được ' + k + ' tạ thóc. Cả cánh đồng thu được bao nhiêu tấn thóc?', ['Diện tích: ' + b(h) + ' ha', 'Thu được: ' + b(h * k) + ' tạ = ' + b(h * k / 10) + ' tấn'], a + ' × ' + c + ' = ' + S(a * c) + ' (m²) = ' + h + ' ha. ' + h + ' × ' + k + ' = ' + S(h * k) + ' (tạ) = ' + n(h * k / 10) + ' tấn.');
  }
  function b15_ngCanh() {
    var h = pick([[2, 100], [3, 100], [6, 200], [8, 200], [12, 300], [10, 250], [15, 300], [20, 400]]), a = h[0] * 10000 / h[1];
    return buoc('Một khu công nghiệp hình chữ nhật rộng ' + h[0] + ' ha, chiều rộng là ' + h[1] + ' m.', [h[0] + ' ha = ' + b(h[0] * 10000) + ' m²', 'Chiều dài: ' + b(a) + ' m', 'Chu vi: ' + b((a + h[1]) * 2) + ' m'], h[0] + ' ha = ' + S(h[0] * 10000) + ' m². Chiều dài: ' + S(h[0] * 10000) + ' : ' + h[1] + ' = ' + a + ' (m). Chu vi: (' + a + ' + ' + h[1] + ') × 2 = ' + S((a + h[1]) * 2) + ' (m).');
  }
  function b15_xep() {
    var a = rnd(2, 8), L = [[a * 10000 - 500, S(a * 10000 - 500) + ' m²'], [a * 10000, a + ' ha'], [a * 10000 + 5000, n(a + 0.5) + ' ha'], [(a + 1) * 100 * 10000, (a + 1) + ' km²']];
    return xep('Xếp các số đo diện tích theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'Đổi ra mét vuông: ' + L.map(function (x) { return S(x[0]); }).join(' < ') + ' (m²).');
  }
  function b15_dan() {
    var s = pick([20, 25, 30, 40, 50]), m = pick([200, 300, 400, 500]), d = s * m;
    return buoc('Một xã rộng ' + s + ' km², trung bình mỗi ki-lô-mét vuông có ' + m + ' người.', ['Số dân của xã: ' + b(d) + ' người', 'Diện tích xã: ' + b(s * 100) + ' ha'], m + ' × ' + s + ' = ' + S(d) + ' (người). ' + s + ' km² = ' + S(s * 100) + ' ha.');
  }
  them(15, [b15_doi, b15_doiNguoc, b15_hon, b15_tp, b15_donVi, b15_canh, b15_ruong, b15_ss], [b15_rung, b15_vuDua, b15_thoc, b15_ngCanh, b15_xep, b15_dan, b15_ss]);

  /* ---------- Bài 16. Các đơn vị đo diện tích ---------- */
  var DVDT = ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²'], GAP = [100, 10000, 100, 100, 100];
  function b16_bang() {
    return buoc('Viết số thích hợp vào ô trống:', shuffle([['1 km² = ' + b(100) + ' ha'], ['1 ha = ' + b(10000) + ' m²'], ['1 m² = ' + b(100) + ' dm²'], ['1 dm² = ' + b(100) + ' cm²'], ['1 cm² = ' + b(100) + ' mm²'], ['1 m² = ' + b(10000) + ' cm²']].map(String)).slice(0, 4), 'Hai đơn vị liền nhau trong dãy m², dm², cm², mm² gấp kém nhau 100 lần. Riêng 1 ha = 10 000 m².');
  }
  function b16_doiXuong() {
    var i = rnd(2, 4), a = rnd(2, 45), c = rnd(2, 9), j = rnd(2, 3);
    return buoc('Viết số thích hợp vào ô trống:', [a + ' ' + DVDT[i] + ' = ' + b(a * 100) + ' ' + DVDT[i + 1], c + ' ' + DVDT[j] + ' = ' + b(c * 10000) + ' ' + DVDT[j + 2]], 'Đổi sang đơn vị bé hơn liền kề thì nhân 100; qua hai bậc thì nhân 10 000. ' + a + ' ' + DVDT[i] + ' = ' + S(a * 100) + ' ' + DVDT[i + 1] + '; ' + c + ' ' + DVDT[j] + ' = ' + S(c * 10000) + ' ' + DVDT[j + 2] + '.');
  }
  function b16_doiLen() {
    var i = rnd(2, 4), a = rnd(2, 75), c = rnd(2, 48), j = rnd(2, 4), d = rnd(101, 989); if (d % 100 === 0) d++;
    return buoc('Viết số thích hợp vào ô trống:', [S(a * 100) + ' ' + DVDT[i + 1] + ' = ' + b(a) + ' ' + DVDT[i], d + ' ' + DVDT[j + 1] + ' = ' + b(Math.floor(d / 100)) + ' ' + DVDT[j] + ' ' + b(d % 100) + ' ' + DVDT[j + 1], c + '0 000 m² = ' + b(c) + ' ha'], 'Đổi sang đơn vị lớn hơn liền kề thì chia 100: ' + d + ' ' + DVDT[j + 1] + ' = ' + Math.floor(d / 100) + ' ' + DVDT[j] + ' ' + d % 100 + ' ' + DVDT[j + 1] + '. Cứ 10 000 m² là 1 ha.');
  }
  function b16_tp() {
    var j = rnd(2, 4), a = rnd(1, 9), c = rnd(1, 9), e = rnd(105, 990); if (e % 10 === 0) e++;
    return bd('Viết số thập phân thích hợp vào ô trống:', [a + ' ' + DVDT[j] + ' ' + c + ' ' + DVDT[j + 1] + ' = ' + b(a + c / 100) + ' ' + DVDT[j], e + ' ' + DVDT[j + 1] + ' = ' + b(e / 100) + ' ' + DVDT[j]], '1 ' + DVDT[j + 1] + ' = ' + ps(1, 100) + ' ' + DVDT[j] + '. ' + a + ' ' + DVDT[j] + ' ' + c + ' ' + DVDT[j + 1] + ' = ' + hs(a, c, 100) + ' ' + DVDT[j] + ' = ' + n(r2(a + c / 100)) + ' ' + DVDT[j] + '; ' + e + ' : 100 = ' + n(e / 100) + '.');
  }
  function b16_ss() {
    var a = rnd(2, 9), c = rnd(1, 9), L = shuffle([[a + ' m² ' + c + ' dm²', a + '' + c + ' dm²', '>'], [a + ' dm² ' + c + ' cm²', a + '0' + c + ' cm²', '='], [a + ' m² ' + c + ' dm²', a + ',' + c + ' m²', '<'], [a + '00 mm²', a + ' cm²', '='], [a + '0 dm²', a + ' m²', '<'], [a + ' ha', a + ' 000 m²', '>']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'Đổi về cùng đơn vị rồi so sánh. ' + a + ' m² ' + c + ' dm² = ' + a + '0' + c + ' dm² = ' + a + ',0' + c + ' m²; ' + a + ' ha = ' + a + '0 000 m².', { dau: '<=>' });
  }
  function b16_gach() {
    var c = pick([20, 30, 40, 50]), s = c * c, d = c === 30 ? pick([6, 9, 12]) : rnd(3, 6) * 2, r = c === 30 ? pick([3, 6]) : rnd(2, 4) * 2; if (r >= d) return b16_gach(); var k = d * r * 10000 / s; if (!Number.isInteger(k)) return b16_gach();
    return buoc('Nền phòng hình chữ nhật dài ' + d + ' m, rộng ' + r + ' m được lát bằng gạch hình vuông cạnh ' + c + ' cm (coi mạch vữa không đáng kể).', ['Diện tích nền: ' + b(d * r) + ' m² = ' + b(d * r * 10000) + ' cm²', 'Diện tích một viên gạch: ' + b(s) + ' cm²', 'Số viên gạch cần dùng: ' + b(k)], d + ' × ' + r + ' = ' + d * r + ' (m²) = ' + S(d * r * 10000) + ' cm². Một viên: ' + c + ' × ' + c + ' = ' + S(s) + ' (cm²). Số viên: ' + S(d * r * 10000) + ' : ' + S(s) + ' = ' + S(k) + '.');
  }
  function b16_noi() {
    var a = rnd(2, 9), D = pick([[2, 3], [3, 4]]), L = [[a + ' ' + DVDT[D[0]], S(a * 100) + ' ' + DVDT[D[1]]], [a + '0 ' + DVDT[D[0]], S(a * 1000) + ' ' + DVDT[D[1]]], [a + ' ' + DVDT[D[1]], n(a / 100) + ' ' + DVDT[D[0]]], [a + '0 ' + DVDT[D[1]], n(a / 10) + ' ' + DVDT[D[0]]]];
    return noi('Nối các số đo diện tích bằng nhau:', L, '1 ' + DVDT[D[0]] + ' = 100 ' + DVDT[D[1]] + '. Đổi ra đơn vị bé thì nhân 100, đổi ra đơn vị lớn thì chia 100.');
  }
  function b16_xep() {
    var a = rnd(2, 9), L = [[a * 100 - 5, (a * 100 - 5) + ' dm²'], [a * 100 + 6, a + ' m² 6 dm²'], [a * 100 + 60, n(a + 0.6) + ' m²'], [(a + 1) * 100, S((a + 1) * 10000) + ' cm²']];
    return xep('Xếp các số đo theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'Đổi ra đề-xi-mét vuông: ' + L.map(function (x) { return S(x[0]); }).join(' < ') + ' (dm²).');
  }
  function b16_catGiay() {
    var a = rnd(6, 12) * 10, c = rnd(4, 9) * 10, u = pick([5, 10, 20]); if (c >= a || a % u || c % u || a * c % 100) return b16_catGiay();
    return buoc('Từ tấm bìa hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm, người ta cắt thành các hình vuông cạnh ' + u + ' cm (không thừa bìa).', ['Diện tích tấm bìa: ' + b(a * c) + ' cm² = ' + b(a * c / 100) + ' dm²', 'Cắt được ' + b(a * c / u / u) + ' hình vuông'], a + ' × ' + c + ' = ' + S(a * c) + ' (cm²) = ' + S(a * c / 100) + ' dm². Mỗi hình vuông: ' + u + ' × ' + u + ' = ' + u * u + ' (cm²). Số hình: ' + S(a * c) + ' : ' + u * u + ' = ' + S(a * c / u / u) + '.');
  }
  function b16_nhom() {
    var a = rnd(2, 8), c = rnd(1, 9), L = [[a + ' m² ' + c + ' dm²', 0], [(a * 100 + c) + ' dm²', 0], [a + ',0' + c + ' m²', 0], [a + ' m² ' + c + '0 dm²', 1], [a + ',' + c + ' m²', 1], [(a * 100 + c * 10) + ' dm²', 1]];
    return nhom('Xếp các số đo vào hai nhóm bằng nhau:', ['Bằng ' + a + ',0' + c + ' m²', 'Bằng ' + a + ',' + c + '0 m²'], L, a + ' m² ' + c + ' dm² = ' + (a * 100 + c) + ' dm² = ' + a + ',0' + c + ' m². ' + a + ' m² ' + c + '0 dm² = ' + (a * 100 + c * 10) + ' dm² = ' + a + ',' + c + '0 m².');
  }
  function b16_sai() {
    var a = rnd(2, 9), c = rnd(2, 9), nm = pick(NM);
    return chon(nm + ' viết: ' + a + ' m² ' + c + ' dm² = ' + a + ',' + c + ' m². Kết quả đúng là bao nhiêu?', a + ',0' + c + ' m²', lay([a + ',00' + c + ' m²', a + '0,' + c + ' m²', a + c + ',0 m²', '0,' + a + c + ' m²'], 3), '1 dm² = ' + ps(1, 100) + ' m² nên ' + c + ' dm² = 0,0' + c + ' m². Vậy ' + a + ' m² ' + c + ' dm² = ' + a + ',0' + c + ' m².', { l: 'sym' });
  }
  function b16_vuon() {
    var a = rnd(12, 30), k = pick([2, 3]), r = a, d = a * k, s = d * r, p = pick([[1, 4], [1, 2], [3, 4], [2, 5]]), x = s * p[0] / p[1]; if (!Number.isInteger(x)) return b16_vuon();
    return buoc('Mảnh vườn hình chữ nhật có chiều rộng ' + r + ' m, chiều dài gấp ' + k + ' lần chiều rộng. ' + ps(p[0], p[1]) + ' diện tích vườn dùng để trồng rau.', ['Chiều dài: ' + b(d) + ' m', 'Diện tích vườn: ' + b(s) + ' m²', 'Diện tích trồng rau: ' + b(x) + ' m²'], r + ' × ' + k + ' = ' + d + ' (m). ' + d + ' × ' + r + ' = ' + S(s) + ' (m²). ' + S(s) + ' × ' + ps(p[0], p[1]) + ' = ' + S(x) + ' (m²).');
  }
  function b16_haiHinh() {
    var a = rnd(6, 12), c = rnd(3, 5), x = rnd(2, a - 3), y = rnd(1, c - 1), s = a * c - x * y;
    return buoc('Tính diện tích phần đất còn lại sau khi cắt đi một góc hình chữ nhật:', ['Diện tích hình chữ nhật lớn: ' + b(a * c) + ' m²', 'Diện tích phần cắt đi: ' + b(x * y) + ' m²', 'Còn lại: ' + b(s) + ' m² = ' + b(s * 100) + ' dm²'], a + ' × ' + c + ' = ' + a * c + ' (m²); ' + x + ' × ' + y + ' = ' + x * y + ' (m²); ' + a * c + ' − ' + x * y + ' = ' + s + ' (m²) = ' + S(s * 100) + ' dm².', { v: V('L', a, c, x, y, 'm'), k: s + '|' + x });
  }
  them(16, [b16_bang, b16_doiXuong, b16_doiLen, b16_tp, b16_ss, b16_noi, b16_vuon], [b16_gach, b16_xep, b16_catGiay, b16_nhom, b16_sai, b16_haiHinh, b16_ss]);

  /* ---------- Bài 17. Thực hành và trải nghiệm với một số đơn vị đo đại lượng ---------- */
  function b17_uoc() {
    var K = lay([['Chiều dài bút chì', '18 cm'], ['Chiều cao cửa lớp', '2 m'], ['Khối lượng quả trứng gà', '50 g'], ['Khối lượng con voi', '4 tấn'], ['Lượng nước trong cốc', '250 ml'], ['Lượng nước trong xô', '10 lít'], ['Diện tích bảng lớp', '4 m²'], ['Khối lượng chiếc cặp sách', '3 kg'], ['Diện tích mặt quyển vở', '4 dm²'], ['Quãng đường đi bộ trong 1 giờ', '4 km']], 4);
    return noi('Nối mỗi đại lượng với số đo hợp lí nhất:', K, 'Hãy nghĩ đến những vật quen thuộc để ước lượng: ' + K.map(function (x) { return x[0].toLowerCase() + ' khoảng ' + x[1]; }).join('; ') + '.');
  }
  function b17_datTen() {
    var K = lay([['m', ['chiều cao cây cau', 'chiều dài sân trường', 'chiều dài bể bơi', 'chiều cao cột cờ', 'độ sâu của giếng']], ['kg', ['cân nặng của con', 'khối lượng bao gạo', 'khối lượng bình ga', 'cân nặng của con lợn', 'khối lượng chiếc xe đạp']], ['lít', ['lượng nước trong thùng', 'lượng xăng trong bình xe', 'lượng sữa trong can', 'lượng nước trong bể cá', 'lượng dầu ăn trong chai']], ['m²', ['diện tích phòng học', 'diện tích mảnh vườn', 'diện tích bức tường cần sơn', 'diện tích sân bóng', 'diện tích nền nhà']]], 3), L = [], T = []; K.forEach(function (k, i) { lay(k[1], 2).forEach(function (x) { L.push([cl(x), i]); }); });
    return nhom('Xếp mỗi đại lượng vào đơn vị đo phù hợp:', K.map(function (k) { return 'Đo bằng ' + k[0]; }), L, 'Độ dài đo bằng mét; khối lượng đo bằng ki-lô-gam; lượng nước, xăng đo bằng lít; diện tích đo bằng mét vuông.');
  }
  function b17_banDo() {
    var a = rnd(4, 9), c = rnd(3, a), k = rnd(2, 4);
    return buoc('Nhóm của ' + pick(NM) + ' đo mảnh vườn trường hình chữ nhật: chiều dài ' + a * 2 + ' m, chiều rộng ' + c + ' m.', ['Chu vi vườn: ' + b((a * 2 + c) * 2) + ' m', 'Diện tích vườn: ' + b(a * 2 * c) + ' m²', 'Chạy ' + k + ' vòng quanh vườn được ' + b((a * 2 + c) * 2 * k) + ' m'], '(' + a * 2 + ' + ' + c + ') × 2 = ' + (a * 2 + c) * 2 + ' (m); ' + a * 2 + ' × ' + c + ' = ' + a * 2 * c + ' (m²); ' + (a * 2 + c) * 2 + ' × ' + k + ' = ' + (a * 2 + c) * 2 * k + ' (m).');
  }
  function b17_giay() {
    var m = pick([12, 15, 18, 20, 24]), k = rnd(3, 6), t = m * k;
    return buoc('Mỗi ki-lô-gam giấy vụn làm được ' + m + ' quyển vở. Lớp 5A gom được ' + k + ' yến giấy vụn.', ['Cả lớp gom được ' + b(k * 10) + ' kg giấy vụn', 'Làm được ' + b(t * 10) + ' quyển vở'], k + ' yến = ' + k * 10 + ' kg. ' + m + ' × ' + k * 10 + ' = ' + S(t * 10) + ' (quyển).');
  }
  function b17_can() {
    var L = lay([1250, 875, 2100, 950, 1500, 1750, 640, 2050, 1080], 3).sort(function (x, y) { return x - y; }), N = sample(['cam', 'táo', 'lê', 'ổi', 'xoài'], 3), T = tong(L);
    return buoc('Cân ba túi quả: ' + N.map(function (x, i) { return 'túi ' + x + ' ' + S(L[i]) + ' g'; }).join(', ') + '.', ['Cả ba túi nặng ' + b(T) + ' g = ' + b(T / 1000) + ' kg', 'Túi nặng nhất hơn túi nhẹ nhất ' + b(L[2] - L[0]) + ' g'], L.map(S).join(' + ') + ' = ' + S(T) + ' (g) = ' + n(T / 1000) + ' kg. ' + S(L[2]) + ' − ' + S(L[0]) + ' = ' + S(L[2] - L[0]) + ' (g).');
  }
  function b17_nuoc() {
    var m = pick([200, 250, 300]), k = rnd(5, 8), d = 30;
    return buoc('Mỗi ngày ' + pick(NM) + ' uống ' + k + ' cốc nước, mỗi cốc ' + m + ' ml.', ['Mỗi ngày uống ' + b(m * k) + ' ml = ' + b(m * k / 1000) + ' lít', 'Tháng có 30 ngày uống hết ' + b(m * k * d / 1000) + ' lít'], m + ' × ' + k + ' = ' + S(m * k) + ' (ml) = ' + n(m * k / 1000) + ' lít. ' + S(m * k) + ' × 30 = ' + S(m * k * d) + ' (ml) = ' + n(m * k * d / 1000) + ' lít.');
  }
  function b17_trongCay() {
    var d = rnd(6, 14) * 5, r = rnd(3, 5) * 5, k = 5, c = (d + r) * 2;
    return buoc('Quanh vườn hình chữ nhật dài ' + d + ' m, rộng ' + r + ' m, người ta trồng cây, hai cây liền nhau cách nhau ' + k + ' m (góc nào cũng có cây).', ['Chu vi vườn: ' + b(c) + ' m', 'Số cây trồng được: ' + b(c / k) + ' cây'], '(' + d + ' + ' + r + ') × 2 = ' + c + ' (m). Trồng kín một vòng thì số cây bằng số khoảng cách: ' + c + ' : ' + k + ' = ' + c / k + ' (cây).');
  }
  function b17_buocChan() {
    var u = pick([50, 55, 60, 65]), k = rnd(12, 38) * 10, s = u * k;
    return buoc('Mỗi bước chân của ' + pick(NM) + ' dài khoảng ' + u + ' cm. Bạn đi từ cổng trường vào lớp hết ' + k + ' bước.', ['Quãng đường đó dài khoảng ' + b(s) + ' cm = ' + b(s / 100) + ' m'], u + ' × ' + k + ' = ' + S(s) + ' (cm). ' + S(s) + ' : 100 = ' + n(s / 100) + ' (m).');
  }
  function b17_saiDonVi() {
    var K = pick([['Chiếc cốc chứa được 250 lít nước', '250 ml', ['250 kg', '250 m²', '25 lít']], ['Quả bóng đá nặng 420 kg', '420 g', ['420 tấn', '420 m', '42 yến']], ['Phòng học rộng 48 dm²', '48 m²', ['48 km²', '48 cm²', '48 ha']], ['Quyển sách dày 15 cm, mỏng như quyển vở', '15 mm', ['15 m', '15 dm', '150 cm']], ['Hồ Hoàn Kiếm rộng khoảng 12 m²', '12 ha', ['12 dm²', '12 cm²', '12 mm²']], ['Xe tải chở được 5 kg hàng mỗi chuyến', '5 tấn', ['5 g', '5 yến', '5 lít']], ['Chiếc bút chì dài 18 m', '18 cm', ['18 km', '18 mm', '18 dm']], ['Bể cá để bàn chứa được 20 ml nước', '20 lít', ['20 m²', '20 tấn', '2 ml']], ['Quả trứng gà nặng 55 kg', '55 g', ['55 tấn', '55 yến', '55 m']], ['Chiếc nhẫn vàng nặng 4 kg', '4 g', ['4 tạ', '4 m', '4 yến']], ['Quãng đường từ Hà Nội đến Nam Định dài khoảng 90 m', '90 km', ['90 cm', '90 dm', '90 mm']], ['Mặt bàn học rộng khoảng 60 m²', '60 dm²', ['60 km²', '60 mm²', '60 ha']], ['Con tem thư rộng khoảng 8 m²', '8 cm²', ['8 dm²', '8 ha', '8 km²']], ['Bạn Minh 10 tuổi cao 140 m', '140 cm', ['140 km', '140 mm', '140 dm']], ['Mỗi lần uống thuốc ho, em uống 5 lít', '5 ml', ['5 m²', '5 kg', '50 lít']], ['Bao xi măng nặng 50 g', '50 kg', ['50 tấn', '50 m', '50 yến']], ['Cánh đồng lúa của xã rộng 45 m²', '45 ha', ['45 cm²', '45 dm²', '45 mm²']], ['Tờ giấy A4 rộng khoảng 6 m²', '6 dm²', ['6 ha', '6 km²', '6 mm²']], ['Bạn Hoa chạy một vòng sân trường hết 2 giờ', '2 phút', ['2 ngày', '2 tuần', '2 giây']]]);
    return chon('Bạn viết: “' + K[0] + '.” Số đo nào hợp lí hơn?', K[1], K[2], 'So với vật thật thì ' + K[1] + ' là hợp lí.', { l: 'sym' });
  }
  function b17_dungCu() {
    return noi('Chọn dụng cụ đo phù hợp cho mỗi việc:', lay([['Đo chiều dài sân trường', 'Thước dây'], ['Đo khối lượng túi gạo', 'Cân đồng hồ'], ['Đo lượng nước mắm', 'Bình chia độ'], ['Đo thời gian chạy 60 m', 'Đồng hồ bấm giây'], ['Đo xem em bé có bị sốt không', 'Nhiệt kế'], ['Vẽ đường tròn', 'Com pa'], ['Kiểm tra góc vuông', 'Ê ke'], ['Đo độ mở của chiếc quạt giấy', 'Thước đo góc']], 4), 'Độ dài đo bằng thước, khối lượng đo bằng cân, chất lỏng đo bằng bình chia độ, thời gian đo bằng đồng hồ, nhiệt độ đo bằng nhiệt kế. Ê ke dùng để kiểm tra góc vuông, thước đo góc dùng để đo góc, com pa dùng để vẽ đường tròn.');
  }
  function b17_son() {
    var a = rnd(4, 8), h = pick([3, 4]), k = pick([4, 5, 8]), cua = rnd(2, 4), s = a * h - cua; if (s % k) return b17_son();
    return buoc('Một bức tường hình chữ nhật dài ' + a + ' m, cao ' + h + ' m, có một cửa sổ rộng ' + cua + ' m² không sơn. Mỗi lít sơn sơn được ' + k + ' m².', ['Diện tích cần sơn: ' + b(s) + ' m²', 'Số lít sơn cần dùng: ' + b(s / k)], a + ' × ' + h + ' − ' + cua + ' = ' + s + ' (m²). ' + s + ' : ' + k + ' = ' + s / k + ' (lít).');
  }
  function b17_haiCan() {
    var t = rnd(41, 79) * 2, k = pick([100, 150, 200, 250]);
    return buoc('Một cửa hàng nhập ' + t + ' yến gạo, đã bán ' + k + ' kg.', ['Cửa hàng nhập ' + b(t * 10) + ' kg', 'Còn lại ' + b(t * 10 - k) + ' kg = ' + b((t * 10 - k) / 1000) + ' tấn'], t + ' yến = ' + S(t * 10) + ' kg. ' + S(t * 10) + ' − ' + k + ' = ' + S(t * 10 - k) + ' (kg) = ' + n((t * 10 - k) / 1000) + ' tấn.');
  }
  them(17, [b17_uoc, b17_datTen, b17_banDo, b17_can, b17_nuoc, b17_giay, b17_dungCu], [b17_trongCay, b17_buocChan, b17_saiDonVi, b17_son, b17_haiCan, b16_gach, b17_uoc]);

  /* ---------- Bài 18. Luyện tập chung ---------- */
  function b18_daiRong() {
    var k = pick([[1, 2], [2, 3], [3, 4], [3, 5]]), u = pick([20, 40, 50, 100]), d = u * k[1], r = u * k[0]; if (d * r % 100) return b18_daiRong();
    return buoc('Khu đất hình chữ nhật có nửa chu vi ' + (d + r) + ' m, chiều rộng bằng ' + ps(k[0], k[1]) + ' chiều dài.', ['Chiều rộng: ' + b(r) + ' m, chiều dài: ' + b(d) + ' m', 'Diện tích: ' + b(d * r) + ' m² = ' + b(d * r / 10000) + ' ha'], 'Tổng số phần bằng nhau: ' + k[0] + ' + ' + k[1] + ' = ' + (k[0] + k[1]) + '. Mỗi phần: ' + (d + r) + ' : ' + (k[0] + k[1]) + ' = ' + u + ' (m). Chiều rộng ' + r + ' m, chiều dài ' + d + ' m. ' + d + ' × ' + r + ' = ' + S(d * r) + ' (m²) = ' + n(d * r / 10000) + ' ha.');
  }
  function b18_doi() {
    var a = rnd(1, 9), c = rnd(1, 9), d = rnd(11, 98);
    return bd('Viết số thập phân thích hợp vào ô trống:', [a + ' km ' + d + ' m = ' + b(a + d / 1000) + ' km', a + ' tấn ' + c + ' kg = ' + b(a + c / 1000) + ' tấn', c + ' m² ' + a + ' dm² = ' + b(c + a / 100) + ' m²'], '1 km = 1 000 m, 1 tấn = 1 000 kg nên phần thập phân có 3 chữ số; 1 m² = 100 dm² nên phần thập phân có 2 chữ số.');
  }
  function b18_xe() {
    var k = rnd(4, 8), m = pick([1250, 1500, 1750, 2250, 2500]), k2 = rnd(2, 3);
    return buoc('Một đoàn có ' + k + ' xe, mỗi xe chở ' + S(m) + ' kg hàng. ' + k2 + ' xe đã trả hàng.', ['Cả đoàn chở ' + b(m * k) + ' kg = ' + b(m * k / 1000) + ' tấn', 'Còn phải trả ' + b(m * (k - k2) / 1000) + ' tấn hàng'], S(m) + ' × ' + k + ' = ' + S(m * k) + ' (kg) = ' + n(m * k / 1000) + ' tấn. Còn ' + (k - k2) + ' xe: ' + S(m) + ' × ' + (k - k2) + ' = ' + S(m * (k - k2)) + ' (kg) = ' + n(m * (k - k2) / 1000) + ' tấn.');
  }
  function b18_dungSai() {
    var a = rnd(2, 9);
    return nhieu('Chọn các phép đổi đúng:', lay([a + ' ha = ' + a + '0 000 m²', a + ' km² = ' + a + '00 ha', a + ' dm² = 0,0' + a + ' m²', a + ' kg = 0,00' + a + ' tấn', a + ' m 5 cm = ' + a + ',05 m'], 3), lay([a + ' ha = ' + a + ' 000 m²', a + ' dm² = 0,' + a + ' m²', a + ' m 5 cm = ' + a + ',5 m', a + ' kg = 0,0' + a + ' tấn', a + ' km² = ' + a + '0 ha'], 3), '1 ha = 10 000 m²; 1 km² = 100 ha; 1 dm² = 0,01 m²; 1 kg = 0,001 tấn; 1 cm = 0,01 m.');
  }
  onBai(18, [15, 16, 17, 12], [b18_doi, b18_xe], [b18_daiRong, b18_dungSai, b18_xe]);

  /* ---------- phép tính đặt theo cột (bài 19 đến 24): dấu phẩy thẳng cột (phai: 1 = canh phải, 2 = canh trái); chữ cái in hoa là chữ số bị che ---------- */
  function cot5(dau, L, phai) {
    var P = L.map(function (s) { return String(s).split(','); }), I = Math.max.apply(0, P.map(function (p) { return p[0].length; })), F = Math.max.apply(0, P.map(function (p) { return p[1] ? p[1].length + 1 : 0; })), W = I + F;
    var o = function (c, k) { return '<span style="display:inline-block;width:' + (c === ',' ? 12 : 24) + 'px;margin:' + (/[A-Z]/.test(c) ? '0 1px;background:#FFE066;border-radius:6px;font-size:20px;line-height:30px' : '0') + ';text-align:center">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; };
    var row = function (s, i) { var p = P[i], z; z = phai ? s : p[0] + (p[1] ? ',' + p[1] : ''); var l = phai ? '' : F ? Array(F - (p[1] ? p[1].length + 1 : 0) + 1).join(' ') : ''; if (!phai && F && !p[1]) l = '\u0001' + Array(F).join(' '); return '<div style="text-align:' + (phai === 2 ? 'left' : 'right') + ';white-space:nowrap' + (i === L.length - 2 ? ';border-bottom:3px solid #1c2147' : '') + '">' + (z + l).split('').map(function (c) { return c === '\u0001' ? '<span style="display:inline-block;width:12px"></span>' : o(c); }).join('') + '</div>'; };
    return '<div role="img" aria-label="Phép tính đặt theo cột' + (phai ? ', kiểu ' + phai : '') + '" style="display:inline-flex;align-items:center;gap:6px;background:#fff;border:2px solid #e3e8f5;border-radius:14px;padding:8px 16px;font-weight:800;font-size:24px;line-height:1.35"><span style="font-size:26px;align-self:' + (L.length > 2 ? 'flex-start;margin-top:18px' : 'center') + '">' + dau + '</span><div>' + L.map(row).join('') + '</div></div>';
  }
  var KE5 = [['Thùng thứ nhất đựng', 'thùng thứ hai đựng', 'lít dầu', 'lít', 8, 40, 'Cả hai thùng đựng'], ['Đoạn dây xanh dài', 'đoạn dây đỏ dài', 'm', 'm', 2, 30, 'Cả hai đoạn dài'], ['Bao gạo nếp nặng', 'bao gạo tẻ nặng', 'kg', 'kg', 10, 45, 'Cả hai bao nặng'], ['Buổi sáng đội công nhân làm được', 'buổi chiều làm được', 'm đường', 'm', 20, 90, 'Cả hai buổi làm được'], ['Quả dưa thứ nhất nặng', 'quả dưa thứ hai nặng', 'kg', 'kg', 2, 7, 'Cả hai quả nặng']];

  /* ---------- Bài 19. Phép cộng số thập phân ---------- */
  function b19_tinh() {
    var a = tpk(3, 60, 1), c = tpk(2, 40, 2), d = tpk(1, 30, 2), e = rnd(3, 40);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(a) + ' + ' + n(c) + ' = ' + b(a + c), n(d) + ' + ' + e + ' = ' + b(d + e)], 'Đặt các dấu phẩy thẳng cột. Viết ' + n(a) + ' = ' + n(a) + '0 rồi cộng: ' + n(r2(a + c)) + '. ' + e + ' = ' + e + ',00 nên ' + n(d) + ' + ' + e + ' = ' + n(r2(d + e)) + '.');
  }
  function b19_ba() {
    var a = tpk(1, 20, 1), c = tpk(1, 20, 1), d = tpk(1, 20, 2);
    return sd('Tính: ' + n(a) + ' + ' + n(c) + ' + ' + n(d) + ' = ?', a + c + d, '', n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) + '; ' + n(r2(a + c)) + ' + ' + n(d) + ' = ' + n(r2(a + c + d)) + '.');
  }
  function b19_thuanTien() {
    var a = tpk(1, 9, 1), t = pick([10, 20]), c = tpk(1, 9, 1), u = pick([10, 5]), x = r2(t - a), y = r2(u + 5 - c), v = u + 5; if (Number.isInteger(x) || Number.isInteger(r2(a - c)) || Number.isInteger(y) || y <= 0) return b19_thuanTien();
    return buoc('Tính bằng cách thuận tiện:', [n(a) + ' + ' + n(c) + ' + ' + n(x) + ' + ' + n(y), '= (' + n(a) + ' + ' + b(x) + ') + (' + n(c) + ' + ' + b(y) + ')', '= ' + b(t) + ' + ' + b(v) + ' = ' + b(t + v)], 'Ghép những số có tổng là số tự nhiên: ' + n(a) + ' + ' + n(x) + ' = ' + t + '; ' + n(c) + ' + ' + n(y) + ' = ' + v + '. Kết quả: ' + (t + v) + '.');
  }
  function b19_bt() {
    var K = pick(KE5), a = tpk(K[4], K[5], 1), c = tpk(K[4], K[5], 2);
    return sd(K[0] + ' ' + n(a) + ' ' + K[2] + ', ' + K[1] + ' ' + n(c) + ' ' + K[2] + '. ' + K[6] + ' bao nhiêu ' + K[2] + '?', a + c, K[3], n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) + ' (' + K[3] + ').');
  }
  function b19_chuVi() {
    var a = tpk(3, 9, 1), c = tpk(2, a - 0.2, 1), d = tpk(Math.max(a - c + 0.3, 2), a, 1); if (!(c + d > a && d <= a)) return b19_chuVi();
    if (Math.random() < 0.5) return sd('Tính chu vi hình chữ nhật:', (a + c) * 2, 'm', '(' + n(a) + ' + ' + n(c) + ') + (' + n(a) + ' + ' + n(c) + ') = ' + n(r2((a + c) * 2)) + ' (m).', V('cn', a, c, 'm'), { k: a + '|' + c });
    return sd('Một mảnh đất hình tam giác có ba cạnh dài ' + n(a) + ' m; ' + n(c) + ' m và ' + n(d) + ' m. Tính chu vi mảnh đất.', a + c + d, 'm', n(a) + ' + ' + n(c) + ' + ' + n(d) + ' = ' + n(r2(a + c + d)) + ' (m).');
  }
  function b19_giaoHoan() {
    var a = tpk(1, 40, 1), c = tpk(1, 40, 2), d = tpk(1, 9, 1);
    return bd('Không tính, điền số thích hợp:', [n(a) + ' + ' + n(c) + ' = ' + n(c) + ' + ' + b(a), '(' + n(c) + ' + ' + n(d) + ') + ' + n(a) + ' = ' + n(c) + ' + (' + n(d) + ' + ' + b(a) + ')', n(c) + ' + 0 = ' + b(c)], 'Phép cộng số thập phân cũng có tính chất giao hoán, kết hợp như số tự nhiên. Số nào cộng với 0 cũng bằng chính nó.');
  }
  function b19_doi() {
    var a = tpk(2, 20, 1), c = rnd(11, 98), K = pick([['m', 'cm', 100], ['m²', 'dm²', 100], ['kg', 'g', 1000]]), v = K[2] === 1000 ? c * 10 : c; if (v / K[2] * 100 % 10 === 0) v++;
    return buoc('Đổi về cùng đơn vị rồi tính:', [n(a) + ' ' + K[0] + ' + ' + v + ' ' + K[1] + ' = ' + n(a) + ' ' + K[0] + ' + ' + b(v / K[2]) + ' ' + K[0], '= ' + b(a + v / K[2]) + ' ' + K[0]], v + ' ' + K[1] + ' = ' + n(v / K[2]) + ' ' + K[0] + '. ' + n(a) + ' + ' + n(v / K[2]) + ' = ' + n(r2(a + v / K[2])) + ' (' + K[0] + ').');
  }
  function b19_dat() {
    var a = tpk(101, 400, 1), c = tpk(2, 9, 2), f = function (x) { return cot5('+', [n(a), n(c)], x); };
    return chon('Muốn tính ' + n(a) + ' + ' + n(c) + ', cách đặt tính nào đúng?', f(0), [f(1), f(2)], 'Các chữ số cùng hàng phải thẳng cột với nhau, nên dấu phẩy phải thẳng cột với dấu phẩy.', { l: 'pics', h: 1 });
  }
  function b19_che() {
    var x = rnd(11, 58), y = rnd(11, 39), p = rnd(11, 89), q = rnd(11, 89); if (p % 10 === 0 || q % 10 === 0 || (p + q) % 10 === 0) return b19_che(); var a = x * 100 + p, c = y * 100 + q, s = a + c, A = String(a), C = String(c), R = String(s); if (R.length !== 4) return b19_che();
    return buoc('Mỗi chữ cái che một chữ số. Tìm các chữ số đó:', ['A = ' + b(+A[1]) + ' ; &nbsp; B = ' + b(+C[2]) + ' ; &nbsp; C = ' + b(+R[3])], 'Cộng từ phải sang trái, nhớ sang hàng bên trái. Phép tính đầy đủ: ' + n(a / 100) + ' + ' + n(c / 100) + ' = ' + n(s / 100) + '.', { v: cot5('+', [A[0] + 'A,' + A[2] + A[3], C[0] + C[1] + ',B' + C[3], R[0] + R[1] + ',' + R[2] + 'C']), k: a + '|' + c });
  }
  function b19_thap() {
    var a = tpk(1, 9, 1), c = tpk(1, 9, 1), d = tpk(1, 9, 1), o = function (t, m) { return '<span style="display:inline-block;min-width:74px;padding:7px 4px;margin:2px;border:2px solid #1c2147;border-radius:8px;background:' + (m || '#fff') + ';font-weight:800;font-size:22px;text-align:center">' + t + '</span>'; };
    return bd('Tháp số: mỗi ô bằng tổng hai ô ngay dưới nó. Tìm A, B, C:', ['A = ' + b(a + c) + ' ; &nbsp; B = ' + b(c + d) + ' ; &nbsp; C = ' + b(a + c + c + d)], 'A = ' + n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) + '; B = ' + n(c) + ' + ' + n(d) + ' = ' + n(r2(c + d)) + '; C = A + B = ' + n(r2(a + c + c + d)) + '.', { v: '<div role="img" aria-label="Tháp số ba tầng, tầng dưới ghi ' + [a, c, d].map(n).join('; ') + '" style="text-align:center">' + o('C', '#FFE066') + '<br>' + o('A', '#FFF3BF') + o('B', '#FFF3BF') + '<br>' + o(n(a)) + o(n(c)) + o(n(d)) + '</div>', k: [a, c, d].join() });
  }
  function b19_haiNgay() {
    var K = pick([['Ngày thứ nhất cửa hàng bán được', 'm vải', 'm', 'ngày thứ hai', 'ngày thứ nhất'], ['Tuần đầu quán cơm dùng hết', 'kg gạo', 'kg', 'tuần thứ hai', 'tuần đầu'], ['Giờ đầu ô tô đi được', 'km', 'km', 'giờ thứ hai', 'giờ đầu']]), a = tpk(12, 50, 1), k = tpk(1, 9, 2);
    return buoc(K[0] + ' ' + n(a) + ' ' + K[1] + ', ' + K[3] + ' nhiều hơn ' + K[4] + ' ' + n(k) + ' ' + K[2] + '.', [cl(K[3]) + ': ' + b(a + k) + ' ' + K[2], 'Cả hai ' + K[3].split(' ')[0] + ': ' + b(a + a + k) + ' ' + K[2]], n(a) + ' + ' + n(k) + ' = ' + n(r2(a + k)) + ' (' + K[2] + '). ' + n(a) + ' + ' + n(r2(a + k)) + ' = ' + n(r2(2 * a + k)) + ' (' + K[2] + ').');
  }
  function b19_chonHai() {
    var x = tpk(2, 9, 1), t = pick([10, 12, 15, 20]), y = r2(t - x), z = uniq([r2(x + 0.1), r2(y + 1), r2(y - 0.3), r2(x - 1.2), r2(x + 0.7)]).filter(function (v) { return v > 0 && v !== x && v !== y && !Number.isInteger(v); }); if (Number.isInteger(y) || x === y) return b19_chonHai();
    var L = []; z.forEach(function (v) { if (L.length < 4 && !L.concat([x, y]).some(function (w) { return r2(w + v) === t; })) L.push(v); }); if (L.length < 3) return b19_chonHai();
    return nhieu('Chọn <b>hai số</b> có tổng bằng ' + t + ':', [n(x), n(y)], L.map(n), n(x) + ' + ' + n(y) + ' = ' + t + '. Nhìn chữ số hàng phần mười: hai chữ số đó phải có tổng tận cùng bằng 0.');
  }
  function b19_ss() {
    var a = tpk(3, 30, 1), c = tpk(3, 30, 1), k = r2(rnd(1, 9) / 10), L = shuffle([[n(a) + ' + ' + n(c), n(c) + ' + ' + n(r2(a + k)), '<'], [n(r2(a + k)) + ' + ' + n(c), n(r2(c + k)) + ' + ' + n(a), '='], [n(a) + ' + ' + n(c), n(a) + ' + ' + n(r2(c - 0.1 * 1)), '>']]);
    return buoc('Không tính tổng, điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'So sánh từng số hạng: một số hạng giữ nguyên, số hạng kia tăng thì tổng tăng. Nếu số này tăng bao nhiêu, số kia giảm bấy nhiêu thì tổng không đổi.', { dau: '<=>' });
  }
  function b19_gapKhuc() {
    var L = [tpk(1, 6, 1), tpk(1, 6, 2), tpk(1, 6, 1), tpk(1, 6, 2)], T = r2(tong(L));
    return buoc('Con kiến bò theo đường gấp khúc gồm bốn đoạn dài ' + L.map(n).join(' dm; ') + ' dm.', ['Con kiến bò được ' + b(T) + ' dm', 'Đổi: ' + b(T * 10) + ' cm'], L.map(n).join(' + ') + ' = ' + n(T) + ' (dm). 1 dm = 10 cm nên ' + n(T) + ' dm = ' + n(r2(T * 10)) + ' cm.', { comma: 1 });
  }
  them(19, [b19_tinh, b19_ba, b19_thuanTien, b19_bt, b19_chuVi, b19_giaoHoan, b19_doi, b19_dat], [b19_che, b19_thap, b19_haiNgay, b19_chonHai, b19_ss, b19_gapKhuc, b19_thuanTien]);

  /* ---------- Bài 20. Phép trừ số thập phân ---------- */
  function b20_tinh() {
    var a = tpk(20, 90, 1), c = tpk(2, 18, 2), e = rnd(5, 30), d = tpk(1, 4, 2);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(a) + ' − ' + n(c) + ' = ' + b(a - c), e + ' − ' + n(d) + ' = ' + b(e - d)], 'Đặt các dấu phẩy thẳng cột, viết thêm chữ số 0 cho đủ hàng. ' + n(a) + ' = ' + n(a) + '0 nên ' + n(a) + ' − ' + n(c) + ' = ' + n(r2(a - c)) + '; ' + e + ' = ' + e + ',00 nên ' + e + ' − ' + n(d) + ' = ' + n(r2(e - d)) + '.');
  }
  function b20_timX() {
    var x = tpk(2, 30, 1), a = tpk(1, 20, 2), y = tpk(2, 20, 2), c = tpk(1, 9, 1);
    return bd('Tìm số thích hợp:', [b(x) + ' + ' + n(a) + ' = ' + n(r2(x + a)), b(y + c) + ' − ' + n(c) + ' = ' + n(y)], 'Số hạng chưa biết bằng tổng trừ số hạng đã biết: ' + n(r2(x + a)) + ' − ' + n(a) + ' = ' + n(x) + '. Số bị trừ bằng hiệu cộng số trừ: ' + n(y) + ' + ' + n(c) + ' = ' + n(r2(y + c)) + '.');
  }
  function b20_bt() {
    var K = pick([['Một cuộn dây dài', 'm', 'người ta cắt đi', 'Cuộn dây còn lại', 20, 60], ['Một thùng có', 'lít dầu', 'đã lấy ra', 'Trong thùng còn lại', 20, 50], ['Một bao có', 'kg gạo', 'đã bán', 'Trong bao còn lại', 25, 60], ['Một tấm vải dài', 'm', 'may quần áo hết', 'Tấm vải còn lại', 15, 40]]), a = tpk(K[4], K[5], 1), c = tpk(3, K[4] - 2, 2), u = K[1].split(' ')[0];
    return sd(K[0] + ' ' + n(a) + ' ' + K[1] + ', ' + K[2] + ' ' + n(c) + ' ' + u + '. ' + K[3] + ' bao nhiêu ' + K[1] + '?', a - c, u, n(a) + ' − ' + n(c) + ' = ' + n(r2(a - c)) + ' (' + u + ').');
  }
  function b20_haiCach() {
    var a = tpk(20, 50, 1), c = tpk(1, 9, 1), t = pick([5, 10, 12]), d = r2(t - c); if (d <= 0 || Number.isInteger(d)) return b20_haiCach();
    return buoc('Tính bằng cách thuận tiện:', [n(a) + ' − ' + n(c) + ' − ' + n(d), '= ' + n(a) + ' − (' + n(c) + ' + ' + b(d) + ')', '= ' + n(a) + ' − ' + b(t) + ' = ' + b(a - t)], 'Trừ đi lần lượt hai số cũng bằng trừ đi tổng của hai số đó: ' + n(c) + ' + ' + n(d) + ' = ' + t + '; ' + n(a) + ' − ' + t + ' = ' + n(r2(a - t)) + '.');
  }
  function b20_hon() {
    var K = pick([['cao', 'm', 'Cây dừa', 'cây cau', 6, 12], ['nặng', 'kg', 'Con chó', 'con mèo', 3, 14], ['dài', 'm', 'Con thuyền', 'chiếc ca nô', 4, 13]]), c = tpk(K[4], K[4] + 3, 1), a = tpk(K[4] + 3, K[5], 2);
    return sd(K[2] + ' ' + K[0] + ' ' + n(a) + ' ' + K[1] + ', ' + K[3] + ' ' + K[0] + ' ' + n(c) + ' ' + K[1] + '. ' + K[2] + ' ' + K[0] + ' hơn ' + K[3] + ' bao nhiêu?', a - c, K[1], n(a) + ' − ' + n(c) + ' = ' + n(r2(a - c)) + ' (' + K[1] + ').');
  }
  function b20_canh() {
    var a = tpk(3, 9, 1), c = tpk(3, 9, 1), d = tpk(Math.abs(a - c) + 0.5, a + c - 0.5, 1); if (d > 12) return b20_canh();
    return buoc('Hình tam giác có chu vi ' + n(r2(a + c + d)) + ' cm, hai cạnh dài ' + n(a) + ' cm và ' + n(c) + ' cm.', ['Tổng hai cạnh đã biết: ' + b(a + c) + ' cm', 'Cạnh thứ ba: ' + b(d) + ' cm'], n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) + ' (cm); ' + n(r2(a + c + d)) + ' − ' + n(r2(a + c)) + ' = ' + n(d) + ' (cm).', { comma: 1 });
  }
  function b20_thu() {
    var a = tpk(10, 40, 1), c = tpk(2, 9, 2), d = r2(a - c);
    return bd('Tính rồi thử lại bằng phép cộng:', [n(a) + ' − ' + n(c) + ' = ' + b(d), 'Thử lại: ' + b(d) + ' + ' + n(c) + ' = ' + b(a)], n(a) + ' − ' + n(c) + ' = ' + n(d) + '. Hiệu cộng với số trừ phải bằng số bị trừ: ' + n(d) + ' + ' + n(c) + ' = ' + n(a) + '.');
  }
  function b20_bieuThuc() {
    var a = tpk(20, 40, 1), c = tpk(2, 9, 1), d = tpk(2, 9, 1), e = r2(a - (c + d));
    return bd('Tính giá trị biểu thức:', [n(a) + ' − (' + n(c) + ' + ' + n(d) + ') = ' + n(a) + ' − ' + b(c + d) + ' = ' + b(e), n(a) + ' − ' + n(c) + ' + ' + n(d) + ' = ' + b(a - c) + ' + ' + n(d) + ' = ' + b(a - c + d)], 'Có ngoặc thì tính trong ngoặc trước. Không có ngoặc thì tính từ trái sang phải. Hai biểu thức khác nhau ở dấu ngoặc nên kết quả khác nhau.');
  }
  function b20_che() {
    var a = rnd(3100, 9899), c = rnd(1100, a - 1000), d = a - c, A = String(a), C = String(c), R = String(d); if (R.length !== 4 || a % 10 === 0 || c % 10 === 0 || d % 10 === 0) return b20_che();
    return buoc('Mỗi chữ cái che một chữ số. Tìm các chữ số đó:', ['A = ' + b(+A[2]) + ' ; &nbsp; B = ' + b(+C[3]) + ' ; &nbsp; C = ' + b(+R[1])], 'Có thể tìm từ phải sang trái, hoặc dùng phép cộng để thử lại: ' + n(d / 100) + ' + ' + n(c / 100) + ' = ' + n(a / 100) + '. Vậy ' + n(a / 100) + ' − ' + n(c / 100) + ' = ' + n(d / 100) + '.', { v: cot5('−', [A[0] + A[1] + ',A' + A[3], C[0] + C[1] + ',' + C[2] + 'B', R[0] + 'C,' + R[2] + R[3]]), k: a + '|' + c });
  }
  function b20_sai() {
    var a = rnd(5, 30), c = tpk(1, 4, 2), p = String(c).split('.'), f = +p[1], w = r2(a - (+p[0]) + f / 100), nm = pick(NM);
    return chon(nm + ' tính ' + a + ' − ' + n(c) + ' = ' + n(w) + ' (hạ luôn ' + p[1] + ' xuống). Kết quả đúng là bao nhiêu?', n(r2(a - c)), [n(r2(a - c + 1)), n(r2(a - c - 0.1)), n(r2(a - (+p[0]) - 1 + f / 100))].filter(function (x) { return x !== n(r2(a - c)); }), 'Viết ' + a + ' thành ' + a + ',00 rồi mới trừ, có mượn: ' + a + ',00 − ' + n(c) + ' = ' + n(r2(a - c)) + '.', { l: 'sym' });
  }
  function b20_haiLan() {
    var a = tpk(30, 60, 1), c = tpk(5, 12, 1), k = tpk(1, 4, 1);
    return buoc('Một thùng có ' + n(a) + ' lít nước mắm. Lần đầu lấy ra ' + n(c) + ' lít, lần sau lấy ra nhiều hơn lần đầu ' + n(k) + ' lít.', ['Lần sau lấy ra ' + b(c + k) + ' lít', 'Cả hai lần lấy ra ' + b(2 * c + k) + ' lít', 'Trong thùng còn lại ' + b(a - 2 * c - k) + ' lít'], n(c) + ' + ' + n(k) + ' = ' + n(r2(c + k)) + ' (lít); ' + n(c) + ' + ' + n(r2(c + k)) + ' = ' + n(r2(2 * c + k)) + ' (lít); ' + n(a) + ' − ' + n(r2(2 * c + k)) + ' = ' + n(r2(a - 2 * c - k)) + ' (lít).', { comma: 1 });
  }
  function b20_baBan() {
    var N = sample(NM, 3), a = tpk(30, 40, 1), k = tpk(1, 4, 1), h = tpk(1, 5, 1), c = r2(a - k), d = r2(c + h);
    return buoc(N[0] + ' nặng ' + n(a) + ' kg. ' + N[1] + ' nhẹ hơn ' + N[0] + ' ' + n(k) + ' kg và nhẹ hơn ' + N[2] + ' ' + n(h) + ' kg.', [N[1] + ' nặng ' + b(c) + ' kg', N[2] + ' nặng ' + b(d) + ' kg', 'Cả ba bạn nặng ' + b(a + c + d) + ' kg'], N[1] + ': ' + n(a) + ' − ' + n(k) + ' = ' + n(c) + ' (kg). ' + N[2] + ': ' + n(c) + ' + ' + n(h) + ' = ' + n(d) + ' (kg). Tổng: ' + n(a) + ' + ' + n(c) + ' + ' + n(d) + ' = ' + n(r2(a + c + d)) + ' (kg).', { comma: 1 });
  }
  function b20_dich() {
    var a = tpk(12, 40, 1), c = tpk(2, 9, 1), k = pick([0.5, 1.5, 0.2, 2]);
    return buoc('Biết <b>' + n(a) + ' − ' + n(c) + ' = ' + n(r2(a - c)) + '</b>. Không đặt tính, tính nhanh:', ['Số bị trừ thêm ' + n(k) + ' thì hiệu là ' + b(a - c + k), 'Số trừ thêm ' + n(k) + ' thì hiệu là ' + b(a - c - k), 'Cả hai số cùng thêm ' + n(k) + ' thì hiệu là ' + b(a - c)], 'Số bị trừ tăng thì hiệu tăng theo; số trừ tăng thì hiệu giảm đi; cả hai cùng tăng như nhau thì hiệu không đổi.', { comma: 1 });
  }
  function b20_xep() {
    var T = [], g = 0; while (T.length < 4 && g++ < 60) { var a = tpk(8, 20, 1), c = tpk(1, 7, 1), v = r2(a - c); if (!T.some(function (t) { return Math.abs(t[0] - v) < 0.3; })) T.push([v, n(a) + ' − ' + n(c)]); } T.sort(function (x, y) { return x[0] - y[0]; });
    return xep('Tính rồi xếp các phép tính theo kết quả <b>từ bé đến lớn</b>:', T.map(function (t) { return t[1]; }), 'Kết quả lần lượt là ' + T.map(function (t) { return n(t[0]); }).join(' < ') + '.', { key: 'b20x' + T.join() });
  }
  function b20_anh() {
    var t = pick([100000, 200000, 50000]) / 1000, a = pick([12.5, 15.5, 17.5, 22.5, 8.5]), c = pick([6.5, 9.5, 12, 14.5, 4.5]); if (a + c >= t) return b20_anh();
    return buoc('Coi 1 nghìn đồng là 1 đơn vị. ' + pick(NM) + ' có ' + t + ' nghìn đồng, mua quyển vở hết ' + n(a) + ' nghìn đồng và chiếc bút hết ' + n(c) + ' nghìn đồng.', ['Mua cả hai thứ hết ' + b(a + c) + ' nghìn đồng', 'Còn lại ' + b(t - a - c) + ' nghìn đồng, tức là ' + b((t - a - c) * 1000) + ' đồng'], n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) + '; ' + t + ' − ' + n(r2(a + c)) + ' = ' + n(r2(t - a - c)) + ' (nghìn đồng) = ' + S((t - a - c) * 1000) + ' đồng.', { comma: 1 });
  }
  them(20, [b20_tinh, b20_timX, b20_bt, b20_haiCach, b20_hon, b20_canh, b20_thu, b20_bieuThuc], [b20_che, b20_sai, b20_haiLan, b20_baBan, b20_dich, b20_xep, b20_anh]);

  /* ---------- Bài 21. Phép nhân số thập phân ---------- */
  function b21_soTN() {
    var a = tpk(1, 20, 2), c = rnd(3, 9), d = tpk(2, 30, 1), e = rnd(11, 25);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(a) + ' × ' + c + ' = ' + b(a * c), n(d) + ' × ' + e + ' = ' + b(d * e)], 'Nhân như số tự nhiên rồi tách ở tích ra bấy nhiêu chữ số thập phân như ở thừa số: ' + n(a) + ' × ' + c + ' = ' + n(r2(a * c)) + '; ' + n(d) + ' × ' + e + ' = ' + n(r2(d * e)) + '.');
  }
  function b21_hai() {
    var a = tpk(1, 15, 1), c = tpk(1, 9, 1), d = tpk(1, 6, 2), e = tpk(1, 5, 1);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(a) + ' × ' + n(c) + ' = ' + b(a * c), n(d) + ' × ' + n(e) + ' = ' + b(d * e)], 'Nhân như số tự nhiên. Hai thừa số có tất cả bao nhiêu chữ số ở phần thập phân thì tích tách ra bấy nhiêu chữ số: ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (tách 2 chữ số); ' + n(d) + ' × ' + n(e) + ' = ' + n(r2(d * e)) + ' (tách 3 chữ số). Chữ số 0 ở tận cùng phần thập phân thì bỏ đi.');
  }
  function b21_dauPhay() {
    var a = rnd(12, 48), c = rnd(3, 9), t = a * c; if (t % 10 === 0) return b21_dauPhay();
    return bd('Biết <b>' + a + ' × ' + c + ' = ' + t + '</b>. Không đặt tính, điền kết quả:', [n(a / 10) + ' × ' + c + ' = ' + b(t / 10), n(a / 10) + ' × ' + n(c / 10) + ' = ' + b(t / 100), n(a / 100) + ' × ' + n(c / 10) + ' = ' + b(t / 1000)], 'Các chữ số của tích vẫn là ' + t + ', chỉ đổi chỗ dấu phẩy. Đếm số chữ số thập phân ở cả hai thừa số: 1 chữ số được ' + n(t / 10) + '; 2 chữ số được ' + n(t / 100) + '; 3 chữ số được ' + n(t / 1000) + '.');
  }
  function b21_dienTich() {
    var a = tpk(3, 12, 1), c = tpk(2, a - 0.3 > 2.2 ? a - 0.3 : 2.5, 1), v = Math.random() < 0.35; if (c >= a) return b21_dienTich();
    return v ? sd('Tính diện tích hình vuông:', a * a, 'cm²', n(a) + ' × ' + n(a) + ' = ' + n(r2(a * a)) + ' (cm²).', V('vu', a, 'cm'), { k: a }) : sd('Tính diện tích hình chữ nhật:', a * c, 'm²', n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (m²).', V('cn', a, c, 'm'), { k: a + '|' + c });
  }
  function b21_bt() {
    var K = pick([['Mỗi lít dầu hoả cân nặng 0,8 kg', 0.8, 'lít dầu hoả', 'kg', 'nặng'], ['Mỗi bước chân dài 0,55 m', 0.55, 'bước chân', 'm', 'dài'], ['Mỗi bộ quần áo may hết 2,75 m vải', 2.75, 'bộ quần áo', 'm', 'may hết'], ['Mỗi giờ người đi bộ đi được 4,5 km', 4.5, 'giờ', 'km', 'đi được'], ['Mỗi bao xi măng nặng 0,05 tấn', 0.05, 'bao xi măng', 'tấn', 'nặng'], ['Mỗi chai nước mắm có 0,75 lít', 0.75, 'chai', 'lít', 'có']]), k = K[2] === 'giờ' ? pick([1.5, 2.4, 3.5, 2.5, 3.2]) : K[2] === 'lít dầu hoả' ? tpk(2, 20, 1) : rnd(6, 45);
    return sd(K[0] + '. Hỏi ' + n(k) + ' ' + K[2] + ' như thế ' + K[4] + ' bao nhiêu ' + K[3] + '?', K[1] * k, K[3], n(K[1]) + ' × ' + n(k) + ' = ' + n(r2(K[1] * k)) + ' (' + K[3] + ').');
  }
  function b21_tinhChat() {
    var a = tpk(1, 9, 1), c = tpk(1, 9, 1), d = tpk(1, 9, 1);
    return bd('Điền số thích hợp:', [n(a) + ' × ' + n(c) + ' = ' + n(c) + ' × ' + b(a), '(' + n(a) + ' × ' + n(c) + ') × ' + n(d) + ' = ' + n(a) + ' × (' + n(c) + ' × ' + b(d) + ')', '(' + n(a) + ' + ' + n(c) + ') × ' + n(d) + ' = ' + n(a) + ' × ' + n(d) + ' + ' + n(c) + ' × ' + b(d)], 'Phép nhân số thập phân có tính chất giao hoán, kết hợp và nhân một tổng với một số như số tự nhiên.');
  }
  function b21_soVoiThuaSo() {
    var a = tpk(3, 40, 1), L = shuffle([[n(a) + ' × ' + n(pick([0.7, 0.9, 0.35, 0.5])), n(a), '<'], [n(a) + ' × ' + n(pick([1.2, 1.05, 2.5])), n(a), '>'], [n(a) + ' × 1', n(a), '='], [n(a) + ' × 0,9', n(a) + ' × 1,1', '<']]).slice(0, 3);
    return buoc('Không tính, điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'Nhân với số lớn hơn 1 thì tích lớn hơn số đó; nhân với số bé hơn 1 thì tích bé hơn số đó; nhân với 1 thì không đổi.', { dau: '<=>' });
  }
  function b21_noi() {
    var a = tpk(1, 5, 1), c = rnd(2, 4), L = [[n(a) + ' × ' + c, a * c], [n(a) + ' × ' + n(c / 10), a * c / 10], [n(a / 10) + ' × ' + n(c / 10), a * c / 100], [n(a) + ' × ' + (c * 10 + c), a * c * 11]].map(function (x) { return [x[0], n(r2(x[1]))]; }); if (uniq(L.map(function (x) { return x[1]; })).length < 4) return b21_noi();
    return noi('Nối mỗi phép nhân với kết quả đúng:', L, 'Tính ' + n(a) + ' × ' + c + ' = ' + n(r2(a * c)) + ' rồi xét số chữ số ở phần thập phân của các thừa số.', { big: true });
  }
  function b21_thuanTien() {
    var a = tpk(2, 30, 1), K = pick([[0.25, 4], [0.5, 2], [1.25, 8], [2.5, 4], [0.2, 5], [0.4, 2.5]]), k = pick([0, 1]), c = r2(10 - a);
    if (k && a < 9.5) return buoc('Tính bằng cách thuận tiện:', [n(a) + ' × ' + n(K[0] * 10 % 7 + 1.4) + ' + ' + n(c) + ' × ' + n(K[0] * 10 % 7 + 1.4), '= (' + n(a) + ' + ' + b(c) + ') × ' + n(K[0] * 10 % 7 + 1.4), '= ' + b(10) + ' × ' + n(K[0] * 10 % 7 + 1.4) + ' = ' + b((K[0] * 10 % 7 + 1.4) * 10)], 'Hai tích có chung thừa số ' + n(r2(K[0] * 10 % 7 + 1.4)) + ' nên cộng hai thừa số còn lại: ' + n(a) + ' + ' + n(c) + ' = 10.', { comma: 1 });
    return buoc('Tính bằng cách thuận tiện:', [n(K[0]) + ' × ' + n(a) + ' × ' + n(K[1]), '= (' + n(K[0]) + ' × ' + b(K[1]) + ') × ' + n(a), '= ' + b(K[0] * K[1]) + ' × ' + n(a) + ' = ' + b(K[0] * K[1] * a)], 'Đổi chỗ để nhân hai số có tích tròn: ' + n(K[0]) + ' × ' + n(K[1]) + ' = ' + n(r2(K[0] * K[1])) + '.', { comma: 1 });
  }
  function b21_haiBuoc() {
    var a = tpk(4, 12, 1), k = tpk(1, 3, 1), c = r2(a - k);
    return buoc('Mảnh vườn hình chữ nhật có chiều dài ' + n(a) + ' m, chiều rộng kém chiều dài ' + n(k) + ' m.', ['Chiều rộng: ' + b(c) + ' m', 'Chu vi: ' + b((a + c) * 2) + ' m', 'Diện tích: ' + b(a * c) + ' m²'], n(a) + ' − ' + n(k) + ' = ' + n(c) + ' (m). (' + n(a) + ' + ' + n(c) + ') × 2 = ' + n(r2((a + c) * 2)) + ' (m). ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (m²).', { comma: 1 });
  }
  function b21_muaHang() {
    var a = tpk(1, 4, 1), p = rnd(12, 30), c = tpk(1, 3, 1), q = rnd(32, 60), t = r2(a * p + c * q);
    return buoc('Coi 1 nghìn đồng là 1 đơn vị. Mẹ mua ' + n(a) + ' kg cam giá ' + p + ' nghìn đồng một ki-lô-gam và ' + n(c) + ' kg nho giá ' + q + ' nghìn đồng một ki-lô-gam.', ['Tiền cam: ' + b(a * p) + ' nghìn đồng', 'Tiền nho: ' + b(c * q) + ' nghìn đồng', 'Tất cả: ' + b(t) + ' nghìn đồng'], p + ' × ' + n(a) + ' = ' + n(r2(a * p)) + '; ' + q + ' × ' + n(c) + ' = ' + n(r2(c * q)) + '; ' + n(r2(a * p)) + ' + ' + n(r2(c * q)) + ' = ' + n(t) + ' (nghìn đồng).', { comma: 1 });
  }
  function b21_saiDau() {
    var a = tpk(1, 9, 1), c = tpk(1, 9, 1), t = r2(a * c), nm = pick(NM); if (Math.round(t * 100) % 10 === 0) return b21_saiDau();
    return chon(nm + ' tính ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(t * 10)) + '. Con chọn cách sửa đúng:', n(t) + ', vì phải tách 2 chữ số thập phân', [n(r2(t / 10)) + ', vì phải tách 3 chữ số thập phân', n(r2(t * 100)) + ', vì không cần dấu phẩy', 'Không phải sửa, vì mỗi số có 1 chữ số thập phân'], 'Mỗi thừa số có 1 chữ số thập phân, cả hai có 2 chữ số nên tích tách ra 2 chữ số: ' + n(t) + '. Có thể ước lượng: ' + Math.round(a) + ' × ' + Math.round(c) + ' = ' + Math.round(a) * Math.round(c) + '.', { l: 'list' });
  }
  function b21_uocLuong() {
    var a = tpk(3, 9, 1), c = tpk(3, 9, 1), x = Math.floor(a), y = Math.floor(c); if (r2(a - x) > 0.4 && 0) return null;
    return buoc('Ước lượng rồi tính đúng <b>' + n(a) + ' × ' + n(c) + '</b>:', ['Tích lớn hơn ' + x + ' × ' + y + ' = ' + b(x * y), 'Tích bé hơn ' + (x + 1) + ' × ' + (y + 1) + ' = ' + b((x + 1) * (y + 1)), n(a) + ' × ' + n(c) + ' = ' + b(a * c)], x + ' < ' + n(a) + ' < ' + (x + 1) + ' và ' + y + ' < ' + n(c) + ' < ' + (y + 1) + ' nên tích nằm giữa ' + x * y + ' và ' + (x + 1) * (y + 1) + '. Tính đúng: ' + n(r2(a * c)) + '.', { comma: 1 });
  }
  function b21_ghepHinh() {
    var a = tpk(5, 9, 1), c = tpk(3, 5, 1), x = tpk(1, a - 2, 1), y = tpk(1, c - 1, 1);
    return buoc('Tính diện tích hình còn lại sau khi cắt đi một góc hình chữ nhật:', ['Hình chữ nhật lớn: ' + b(a * c) + ' m²', 'Phần cắt đi: ' + b(x * y) + ' m²', 'Còn lại: ' + b(a * c - x * y) + ' m²'], n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (m²); ' + n(x) + ' × ' + n(y) + ' = ' + n(r2(x * y)) + ' (m²); ' + n(r2(a * c)) + ' − ' + n(r2(x * y)) + ' = ' + n(r2(a * c - x * y)) + ' (m²).', { v: V('L', a, c, x, y, 'm'), k: [a, c, x, y].join(), comma: 1 });
  }
  them(21, [b21_soTN, b21_hai, b21_dauPhay, b21_dienTich, b21_bt, b21_tinhChat, b21_soVoiThuaSo, b21_noi], [b21_thuanTien, b21_haiBuoc, b21_muaHang, b21_saiDau, b21_uocLuong, b21_ghepHinh, b21_thuanTien]);

  /* ---------- Bài 22. Phép chia số thập phân ---------- */
  function b22_choTN() {
    var k = rnd(3, 9), q = tpk(1, 15, 1), m = rnd(11, 25), r = tpk(1, 6, 2);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(r2(q * k)) + ' : ' + k + ' = ' + b(q), n(r2(r * m)) + ' : ' + m + ' = ' + b(r)], 'Chia phần nguyên trước, viết dấu phẩy vào thương rồi chia tiếp phần thập phân. Thử lại: ' + n(q) + ' × ' + k + ' = ' + n(r2(q * k)) + '; ' + n(r) + ' × ' + m + ' = ' + n(r2(r * m)) + '.');
  }
  function b22_tnTN() {
    var d = pick([4, 5, 8, 20, 25, 16, 12, 15]), q = pick([0.5, 0.25, 0.75, 0.2, 0.4, 0.6, 1.5, 2.25, 3.75, 1.2, 4.6, 2.5]), s = r2(d * q); if (!Number.isInteger(s) || Number.isInteger(q)) return b22_tnTN(); var e = pick([[7, 2], [9, 4], [13, 5], [27, 4], [31, 2], [45, 6]]);
    return bd('Đặt tính vào nháp rồi điền kết quả:', [s + ' : ' + d + ' = ' + b(q), e[0] + ' : ' + e[1] + ' = ' + b(e[0] / e[1])], 'Chia còn dư thì viết dấu phẩy vào bên phải thương, thêm chữ số 0 vào bên phải số dư rồi chia tiếp: ' + s + ' : ' + d + ' = ' + n(q) + '; ' + e[0] + ' : ' + e[1] + ' = ' + n(e[0] / e[1]) + '.');
  }
  function b22_tnTP() {
    var c = pick([0.5, 1.5, 2.5, 0.4, 1.2, 0.8, 0.25, 7.5]), q = rnd(2, 30), s = r2(c * q), k = String(c).split('.')[1].length; if (!Number.isInteger(s)) return b22_tnTP(); var M = Math.pow(10, k);
    return buoc('Tính <b>' + s + ' : ' + n(c) + '</b>:', [s + ' : ' + n(c) + ' = (' + s + ' × ' + M + ') : (' + n(c) + ' × ' + M + ')', '= ' + b(s * M) + ' : ' + b(c * M) + ' = ' + b(q)], 'Nhân cả số bị chia và số chia với ' + M + ' để số chia thành số tự nhiên, thương không đổi: ' + S(s * M) + ' : ' + S(r2(c * M)) + ' = ' + q + '.');
  }
  function b22_tpTP() {
    var c = tpk(1, 6, 1), q = tpk(1, 12, 1), s = r2(c * q), d = tpk(0, 0.9, 1) || 0.4, r = tpk(2, 15, 1); if (Number.isInteger(s)) return b22_tpTP();
    return bd('Đặt tính vào nháp rồi điền kết quả:', [n(s) + ' : ' + n(c) + ' = ' + b(q), n(r2(d * r)) + ' : ' + n(d) + ' = ' + b(r)], 'Chuyển dấu phẩy ở số bị chia và số chia sang bên phải cùng một số chữ số để số chia thành số tự nhiên: ' + n(s) + ' : ' + n(c) + ' = ' + n(r2(s * 10)) + ' : ' + n(r2(c * 10)) + ' = ' + n(q) + '.');
  }
  function b22_timX() {
    var x = tpk(1, 9, 1), a = tpk(2, 6, 1), y = tpk(2, 9, 1), c = tpk(1, 5, 1);
    return bd('Tìm số thích hợp:', [b(x) + ' × ' + n(a) + ' = ' + n(r2(x * a)), b(y * c) + ' : ' + n(c) + ' = ' + n(y)], 'Thừa số chưa biết bằng tích chia cho thừa số đã biết: ' + n(r2(x * a)) + ' : ' + n(a) + ' = ' + n(x) + '. Số bị chia bằng thương nhân số chia: ' + n(y) + ' × ' + n(c) + ' = ' + n(r2(y * c)) + '.');
  }
  function b22_bt() {
    var K = pick([['bộ quần áo hết', 'm vải', 'm', 'Trung bình mỗi bộ hết', 1.5, 3], ['bao gạo nặng', 'kg', 'kg', 'Trung bình mỗi bao nặng', 12, 40], ['lít mật ong rót đều vào các chai. Có tất cả', '', '', '', 0, 0], ['can đựng', 'lít nước mắm', 'lít', 'Mỗi can đựng', 2, 9]].filter(function (k) { return k[1]; })), k = rnd(4, 12), q = tpk(K[4], K[5], rnd(1, 2));
    return sd(k + ' ' + K[0] + ' ' + n(r2(q * k)) + ' ' + K[1] + ' (chia đều). ' + K[3] + ' bao nhiêu ' + K[1] + '?', q, K[2], n(r2(q * k)) + ' : ' + k + ' = ' + n(q) + ' (' + K[2] + ').');
  }
  function b22_trungBinh() {
    var q = tpk(30, 42, 1), d = tpk(1, 4, 1), e = tpk(1, 4, 1), L = shuffle([r2(q + d), r2(q - e), r2(q + e - d)]);
    return buoc('Ba bạn cân nặng ' + L.map(n).join(' kg; ') + ' kg.', ['Tổng cân nặng: ' + b(3 * q) + ' kg', 'Trung bình mỗi bạn: ' + b(q) + ' kg'], L.map(n).join(' + ') + ' = ' + n(r2(3 * q)) + ' (kg). ' + n(r2(3 * q)) + ' : 3 = ' + n(q) + ' (kg).', { comma: 1 });
  }
  function b22_rutVe() {
    var K = pick([['lít dầu cân nặng', 'kg', 0.8], ['m vải may hết', 'nghìn đồng', 62.5], ['kg gạo giá', 'nghìn đồng', 18.5], ['giờ bè gỗ trôi được', 'km', 4.5], ['lít xăng chạy được', 'km', 12.5]].filter(function (k) { return k[0] !== 'm vải may hết'; })), a = rnd(2, 6), c = rnd(7, 12), u = K[2];
    return buoc('Cứ ' + a + ' ' + K[0] + ' ' + n(r2(u * a)) + ' ' + K[1] + '. Hỏi ' + c + ' ' + K[0].replace(' giá', ' như thế giá').replace(' cân nặng', ' như thế cân nặng') + ' bao nhiêu ' + K[1] + '?', ['1 ' + K[0].split(' ')[0] + ': ' + n(r2(u * a)) + ' : ' + a + ' = ' + b(u) + ' (' + K[1] + ')', c + ' ' + K[0].split(' ')[0] + ': ' + b(u) + ' × ' + c + ' = ' + b(u * c) + ' (' + K[1] + ')'], n(r2(u * a)) + ' : ' + a + ' = ' + n(u) + '; ' + n(u) + ' × ' + c + ' = ' + n(r2(u * c)) + ' (' + K[1] + ').');
  }
  function b22_du() {
    var c = tpk(2, 4, 1), k = rnd(8, 20), r = tpk(0, c - 0.1, 1); if (!(r > 0 && r < c)) return b22_du(); var s = r2(c * k + r);
    return buoc('Có ' + n(s) + ' m vải, mỗi bộ quần áo may hết ' + n(c) + ' m. May được nhiều nhất bao nhiêu bộ và còn thừa bao nhiêu mét vải?', ['May được nhiều nhất ' + b(k) + ' bộ', 'Còn thừa ' + b(r) + ' m vải'], n(c) + ' × ' + k + ' = ' + n(r2(c * k)) + '; ' + n(s) + ' − ' + n(r2(c * k)) + ' = ' + n(r) + ' (m), không đủ may thêm một bộ.', { comma: 1 });
  }
  function b22_soDu() {
    var d = pick([12, 14, 15, 18, 21, 23]), q = tpk(1, 4, 2), r = rnd(1, d - 1), s = r2(q * d + r / 100); if (Math.round(s * 100) % 10 === 0) return b22_soDu();
    return buoc('Phép chia ' + n(s) + ' : ' + d + ' được thương là ' + n(q) + '. Số dư là bao nhiêu?', ['Số dư: ' + n(s) + ' − ' + n(q) + ' × ' + d + ' = ' + b(r / 100)], n(q) + ' × ' + d + ' = ' + n(r2(q * d)) + '; ' + n(s) + ' − ' + n(r2(q * d)) + ' = ' + n(r / 100) + '. Chú ý: số dư là ' + n(r / 100) + ', không phải ' + r + '.');
  }
  function b22_nhanh() {
    var a = rnd(3, 48), c = tpk(2, 9, 1);
    return bd('Tính nhanh (chia cho 0,5 là nhân với 2; chia cho 0,25 là nhân với 4; chia cho 0,2 là nhân với 5):', [a + ' : 0,5 = ' + a + ' × ' + b(2) + ' = ' + b(a * 2), a + ' : 0,25 = ' + a + ' × ' + b(4) + ' = ' + b(a * 4), n(c) + ' : 0,2 = ' + n(c) + ' × ' + b(5) + ' = ' + b(c * 5)], '0,5 = ' + ps(1, 2) + ' nên chia cho 0,5 cũng là nhân với 2. 0,25 = ' + ps(1, 4) + ', 0,2 = ' + ps(1, 5) + ' cũng làm như vậy.');
  }
  function b22_ss() {
    var a = tpk(3, 40, 1), L = shuffle([[n(a) + ' : ' + n(pick([0.5, 0.8, 0.25])), n(a), '>'], [n(a) + ' : ' + n(pick([1.5, 2.5, 1.2])), n(a), '<'], [n(a) + ' : 1', n(a), '='], [n(a) + ' : 0,5', n(a) + ' × 2', '=']]).slice(0, 3);
    return buoc('Không đặt tính, điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + x[1]; }), 'Chia cho số lớn hơn 1 thì thương bé hơn số bị chia; chia cho số bé hơn 1 thì thương lớn hơn số bị chia. Ví dụ ' + n(a) + ' : 0,5 = ' + n(r2(a * 2)) + '.', { dau: '<=>' });
  }
  function b22_canh() {
    var a = tpk(2, 9, 1), c = tpk(a + 0.3, a + 6, 1), s = r2(a * c);
    return buoc('Hình chữ nhật có diện tích ' + n(s) + ' m², chiều rộng ' + n(a) + ' m.', ['Chiều dài: ' + b(c) + ' m', 'Chu vi: ' + b((a + c) * 2) + ' m'], n(s) + ' : ' + n(a) + ' = ' + n(c) + ' (m). (' + n(c) + ' + ' + n(a) + ') × 2 = ' + n(r2((a + c) * 2)) + ' (m).', { comma: 1 });
  }
  function b22_tongHieu() {
    var a = tpk(3, 20, 1), k = tpk(1, 6, 1), c = r2(a + k);
    return buoc('Hai số có tổng là ' + n(r2(a + c)) + ' và hiệu là ' + n(k) + '. Tìm hai số đó.', ['Số bé: (' + n(r2(a + c)) + ' − ' + n(k) + ') : 2 = ' + b(a), 'Số lớn: ' + b(a) + ' + ' + n(k) + ' = ' + b(c)], '(' + n(r2(a + c)) + ' − ' + n(k) + ') : 2 = ' + n(a) + '; ' + n(a) + ' + ' + n(k) + ' = ' + n(c) + '.', { comma: 1 });
  }
  function b22_saiCho() {
    var c = pick([0.6, 0.8, 0.4, 1.2, 1.5]), q = rnd(3, 9) * 5, s = r2(c * q), nm = pick(NM);
    return chon(nm + ' tính ' + n(s) + ' : ' + n(c) + ' = ' + n(q / 10) + '. Kết quả đúng là bao nhiêu?', String(q), pick([[q * 10, q * 100, q * 1000], [q / 100, q * 10, q * 100], [q / 100, q / 1000, q * 10]]).map(n), 'Số chia là số thập phân thì phải nhân cả hai số với 10: ' + n(s) + ' : ' + n(c) + ' = ' + n(r2(s * 10)) + ' : ' + n(r2(c * 10)) + ' = ' + q + '. Thử lại: ' + q + ' × ' + n(c) + ' = ' + n(s) + '.', { l: 'sym' });
  }
  them(22, [b22_choTN, b22_tnTN, b22_tnTP, b22_tpTP, b22_timX, b22_bt, b22_trungBinh, b22_rutVe], [b22_du, b22_soDu, b22_nhanh, b22_ss, b22_canh, b22_tongHieu, b22_saiCho]);

  /* ---------- Bài 23. Nhân, chia với 10; 100; 1 000;… hoặc với 0,1; 0,01; 0,001;… ---------- */
  var LT5 = [[10, '10'], [100, '100'], [1000, '1 000']], LT6 = [[0.1, '0,1'], [0.01, '0,01'], [0.001, '0,001']];
  function nh23(kieu) {
    var P = kieu === 1 ? LT5.map(function (t) { return ['×', t[1], t[0]]; }) : kieu === 2 ? LT5.map(function (t) { return [':', t[1], 1 / t[0]]; }) : kieu === 3 ? LT6.map(function (t) { return ['×', t[1], t[0]]; }) : LT6.map(function (t) { return [':', t[1], 1 / t[0]]; });
    var L = P.map(function (p, i) { var x = kieu === 2 || kieu === 3 ? tpk(10, 900, i === 2 ? 0 + 1 : 1) : tpk(1, 60, pick([2, 3])); return [n(x) + ' ' + p[0] + ' ' + p[1], r2(x * p[2])]; });
    return bd('Tính nhẩm:', L.map(function (l) { return l[0] + ' = ' + b(l[1]); }), ['', 'Nhân với 10; 100; 1 000 thì chuyển dấu phẩy sang <b>bên phải</b> một, hai, ba chữ số.', 'Chia cho 10; 100; 1 000 thì chuyển dấu phẩy sang <b>bên trái</b> một, hai, ba chữ số.', 'Nhân với 0,1; 0,01; 0,001 thì chuyển dấu phẩy sang <b>bên trái</b> một, hai, ba chữ số (giống chia cho 10; 100; 1 000).', 'Chia cho 0,1; 0,01; 0,001 thì chuyển dấu phẩy sang <b>bên phải</b> một, hai, ba chữ số (giống nhân với 10; 100; 1 000).'][kieu] + ' ' + L.map(function (l) { return l[0] + ' = ' + n(l[1]); }).join('; ') + '.', { k: kieu });
  }
  function b23_nhan10() { return nh23(1); }
  function b23_chia10() { return nh23(2); }
  function b23_nhan01() { return nh23(3); }
  function b23_chia01() { return nh23(4); }
  function b23_noi() {
    var x = tpk(2, 90, 1), L = [[n(x) + ' × 10', n(x) + ' : 0,1'], [n(x) + ' × 100', n(x) + ' : 0,01'], [n(x) + ' : 10', n(x) + ' × 0,1'], [n(x) + ' : 100', n(x) + ' × 0,01']];
    return noi('Nối hai phép tính có kết quả bằng nhau:', L, 'Nhân với 10 cũng như chia cho 0,1; chia cho 10 cũng như nhân với 0,1; nhân với 100 cũng như chia cho 0,01.', { big: true });
  }
  function b23_timSo() {
    var x = tpk(1, 40, 2), k = lay([[10, '10'], [100, '100'], [1000, '1 000']], 2), y = tpk(12, 900, 1), m = pick([[10, 10], [100, 100]]);
    return bd('Điền số thích hợp:', [n(x) + ' × ' + b(k[0][0]) + ' = ' + n(r2(x * k[0][0])), n(y) + ' : ' + b(m[0]) + ' = ' + n(r2(y / m[0]))], 'Xem dấu phẩy chuyển sang bên phải hay bên trái mấy chữ số: chuyển một chữ số là 10, hai chữ số là 100, ba chữ số là 1 000.');
  }
  function b23_doi() {
    var a = tpk(1, 9, 2), c = tpk(10, 90, 1), d = tpk(1, 9, 2);
    return bd('Viết số thích hợp vào ô trống:', [n(a) + ' m = ' + b(a * 100) + ' cm', n(c) + ' cm = ' + b(c / 100) + ' m', n(d) + ' tạ = ' + b(d * 100) + ' kg = ' + b(d / 10) + ' tấn'], 'Đổi ra đơn vị bé thì nhân, đổi ra đơn vị lớn thì chia: 1 m = 100 cm; 1 tạ = 100 kg; 10 tạ = 1 tấn.');
  }
  function b23_bt() {
    var K = pick([['Một bao gạo nặng', pick([25.5, 10.5, 12.5, 50.2]), 'kg', 'bao', 'nặng'], ['Một thùng dầu có', pick([18.5, 20.5, 16.8]), 'lít', 'thùng', 'có'], ['Một tập giấy dày', pick([4.8, 5.2, 3.6]), 'mm', 'tập', 'dày'], ['Mỗi viên gạch nặng', pick([1.65, 2.05, 1.8]), 'kg', 'viên', 'nặng'], ['Một cuộn dây dài', pick([12.75, 8.25, 15.4]), 'm', 'cuộn', 'dài'], ['Một chai nước mắm có', pick([0.65, 0.75, 0.9]), 'lít', 'chai', 'có'], ['Mỗi quyển truyện nặng', pick([0.35, 0.42, 0.28]), 'kg', 'quyển', 'nặng'], ['Mỗi hộp sữa có', pick([0.18, 0.11, 0.22]), 'lít', 'hộp', 'có']]), k = pick([10, 100, 1000]);
    return sd(K[0] + ' ' + n(K[1]) + ' ' + K[2] + '. Hỏi ' + S(k) + ' ' + K[3] + ' như thế ' + K[4] + ' bao nhiêu ' + K[2] + '?', K[1] * k, K[2], n(K[1]) + ' × ' + S(k) + ' = ' + n(r2(K[1] * k)) + ' (' + K[2] + '): chuyển dấu phẩy sang bên phải ' + (String(k).length - 1) + ' chữ số.');
  }
  function b23_hieuPhay() {
    var x = tpk(1, 30, 1), up = Math.random() < 0.5;
    if (up) return buoc('Chuyển dấu phẩy của số A sang bên phải một chữ số thì được số mới hơn A là ' + n(r2(x * 9)) + '.', ['Số mới gấp ' + b(10) + ' lần số A, nên hơn A ' + b(9) + ' lần số A', 'Số A là ' + b(x)], 'Số mới gấp 10 lần số A nên hiệu bằng 9 lần số A: ' + n(r2(x * 9)) + ' : 9 = ' + n(x) + '.', { comma: 1 });
    return buoc('Chuyển dấu phẩy của số A sang bên phải một chữ số được số B. Biết A + B = ' + n(r2(x * 11)) + '.', ['B gấp ' + b(10) + ' lần A, nên A + B bằng ' + b(11) + ' lần A', 'Số A là ' + b(x)], 'B gấp 10 lần A nên tổng bằng 11 lần A: ' + n(r2(x * 11)) + ' : 11 = ' + n(x) + '.', { comma: 1 });
  }
  function b23_thuanTien() {
    var x = tpk(1, 30, 1), t = pick([[25, 4, 100], [5, 2, 10], [125, 8, 1000], [50, 2, 100]]);
    return buoc('Tính nhẩm bằng cách thuận tiện:', [t[0] + ' × ' + n(x) + ' × ' + t[1] + ' = ' + b(t[2]) + ' × ' + n(x) + ' = ' + b(t[2] * x), n(x) + ' × 9 + ' + n(x) + ' = ' + n(x) + ' × ' + b(10) + ' = ' + b(x * 10)], t[0] + ' × ' + t[1] + ' = ' + S(t[2]) + '. Còn ' + n(x) + ' × 9 + ' + n(x) + ' là 10 lần ' + n(x) + '.', { comma: 1 });
  }
  function b23_ss() {
    var x = tpk(2, 90, 1), L = shuffle([[n(x) + ' × 0,1', n(x) + ' : 10', '='], [n(x) + ' : 0,1', n(x) + ' × 0,1', '>'], [n(x) + ' × 0,01', n(x) + ' × 0,1', '<'], [n(x) + ' : 0,01', n(x) + ' × 100', '='], [n(x) + ' : 100', n(x) + ' : 0,01', '<']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (l) { return l[0] + ' {' + l[2] + '} ' + l[1]; }), 'Nhân với 0,1 hay chia cho 10 đều làm số bé đi 10 lần; chia cho 0,1 hay nhân với 10 đều làm số gấp lên 10 lần.', { dau: '<=>' });
  }
  function b23_nhom() {
    var x = tpk(2, 90, 1), L = [[n(x) + ' × 10', 0], [n(x) + ' : 0,1', 0], [n(x) + ' × 0,1', 1], [n(x) + ' : 10', 1], [n(x) + ' × 100', 2], [n(x) + ' : 0,01', 2]];
    return nhom('Xếp mỗi phép tính vào nhóm có kết quả đúng:', [n(r2(x * 10)), n(r2(x / 10)), n(r2(x * 100))], L, n(x) + ' × 10 = ' + n(x) + ' : 0,1 = ' + n(r2(x * 10)) + '; ' + n(x) + ' × 0,1 = ' + n(x) + ' : 10 = ' + n(r2(x / 10)) + '; ' + n(x) + ' × 100 = ' + n(x) + ' : 0,01 = ' + n(r2(x * 100)) + '.');
  }
  function b23_haiBuoc() {
    var x = tpk(1, 9, 2), k = rnd(2, 9), t = r2(x * 10);
    return buoc('10 quyển sổ như nhau nặng ' + n(r2(x)) + ' kg.', ['Mỗi quyển nặng ' + b(x / 10) + ' kg', k * 100 + ' quyển nặng ' + b(x * 10 * k) + ' kg'], n(x) + ' : 10 = ' + n(r2(x / 10)) + ' (kg). ' + n(r2(x / 10)) + ' × ' + k * 100 + ' = ' + n(r2(x * 10 * k)) + ' (kg).', { comma: 1 });
  }
  function b23_nham() {
    var a = rnd(2, 9), x = tpk(1, 12, 1), y; do { y = tpk(1, 12, 1); } while (y === x);
    return bd('Tính nhẩm bằng cách tách số tròn chục, tròn trăm:', [n(x) + ' × ' + a * 10 + ' = ' + n(x) + ' × 10 × ' + a + ' = ' + b(x * 10) + ' × ' + a + ' = ' + b(x * 10 * a), n(r2(y * a)) + ' : ' + a * 10 + ' = ' + n(r2(y * a)) + ' : ' + a + ' : 10 = ' + b(y) + ' : 10 = ' + b(y / 10)], a * 10 + ' = 10 × ' + a + ' nên nhân (chia) với 10 trước hoặc sau đều được.');
  }
  function b23_sai() {
    var x = tpk(2, 90, 1), nm = pick(NM), K = pick([['×', '0,01', x / 100, 'trái', x * 100, 'hai'], [':', '0,01', x * 100, 'phải', x / 100, 'hai'], ['×', '0,1', x / 10, 'trái', x * 10, 'một'], [':', '0,1', x * 10, 'phải', x / 10, 'một']]);
    return chon(nm + ' tính ' + n(x) + ' ' + K[0] + ' ' + K[1] + ' = ' + n(r2(K[4])) + '. Kết quả đúng là bao nhiêu?', n(r2(K[2])), pick([[1, 3, 4], [-1, 1, 3], [-2, -1, 1]]).map(function (e) { return n(r2(K[2] * Math.pow(10, K[0] === '×' ? e : -e))); }), (K[0] === '×' ? 'Nhân với ' : 'Chia cho ') + K[1] + ' thì chuyển dấu phẩy sang bên ' + K[3] + ' ' + K[5] + ' chữ số: ' + n(r2(K[2])) + '.', { l: 'sym' });
  }
  them(23, [b23_nhan10, b23_chia10, b23_nhan01, b23_chia01, b23_noi, b23_timSo, b23_doi, b23_bt], [b23_hieuPhay, b23_thuanTien, b23_ss, b23_nhom, b23_haiBuoc, b23_nham, b23_sai]);

  /* ---------- Bài 24. Luyện tập chung ---------- */
  function b24_bieuThuc() {
    var a = tpk(2, 9, 1), c = tpk(1, 4, 1), k = pick([2, 4, 5]), q = tpk(1, 6, 1), s = r2(q * k), e = r2(s / k + a * c);
    return bd('Tính giá trị biểu thức:', [n(s) + ' : ' + k + ' + ' + n(a) + ' × ' + n(c), '= ' + b(q) + ' + ' + b(a * c) + ' = ' + b(e)], 'Nhân, chia trước, cộng sau: ' + n(s) + ' : ' + k + ' = ' + n(q) + '; ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + '; tổng là ' + n(e) + '.');
  }
  function b24_xang() {
    var u = pick([6.5, 7.5, 8, 5.5, 9.5]), k = rnd(2, 5), p = pick([20.5, 21.5, 22, 23.5]), t = r2(u * k);
    return buoc('Một ô tô cứ đi 100 km thì hết ' + n(u) + ' lít xăng. Mỗi lít xăng giá ' + n(p) + ' nghìn đồng.', ['Đi ' + k * 100 + ' km hết ' + b(t) + ' lít xăng', 'Tiền xăng: ' + b(t * p) + ' nghìn đồng'], k * 100 + ' km gấp 100 km ' + k + ' lần: ' + n(u) + ' × ' + k + ' = ' + n(t) + ' (lít). ' + n(p) + ' × ' + n(t) + ' = ' + n(r2(t * p)) + ' (nghìn đồng).', { comma: 1 });
  }
  function b24_raoVuon() {
    var c = tpk(10, 20, 1), k = pick([1.5, 2, 2.5]), a = r2(c * k); if (Number.isInteger(c)) return b24_raoVuon();
    return buoc('Mảnh vườn hình chữ nhật có chiều rộng ' + n(c) + ' m, chiều dài gấp ' + n(k) + ' lần chiều rộng.', ['Chiều dài: ' + b(a) + ' m', 'Chu vi: ' + b((a + c) * 2) + ' m', 'Diện tích: ' + b(a * c) + ' m²'], n(c) + ' × ' + n(k) + ' = ' + n(a) + ' (m). (' + n(a) + ' + ' + n(c) + ') × 2 = ' + n(r2((a + c) * 2)) + ' (m). ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (m²).', { comma: 1 });
  }
  function b24_soSanhGia() {
    var u = pick([12.5, 14.5, 15.5, 18.5]), a = pick([2, 4]), k = pick([5, 8]), d = pick([0.5, 1, 1.5]), v = r2(u - d);
    return buoc('Cùng một loại gạo, cửa hàng A bán túi ' + a + ' kg giá ' + n(r2(u * a)) + ' nghìn đồng, cửa hàng B bán túi ' + k + ' kg giá ' + n(r2(v * k)) + ' nghìn đồng.', ['Ở cửa hàng A, 1 kg giá ' + b(u) + ' nghìn đồng', 'Ở cửa hàng B, 1 kg giá ' + b(v) + ' nghìn đồng', 'Mua ở B rẻ hơn, mỗi ki-lô-gam rẻ hơn ' + b(d) + ' nghìn đồng'], n(r2(u * a)) + ' : ' + a + ' = ' + n(u) + '; ' + n(r2(v * k)) + ' : ' + k + ' = ' + n(v) + '; ' + n(u) + ' − ' + n(v) + ' = ' + n(d) + ' (nghìn đồng).', { comma: 1 });
  }
  function b24_vuiHon() {
    var x = tpk(2, 20, 1), a = tpk(1, 6, 1), k = pick([2, 4, 5]), y = r2((x + a) * k);
    return buoc('Nghĩ một số, cộng với ' + n(a) + ' rồi nhân với ' + k + ' thì được ' + n(y) + '. Tìm số đã nghĩ.', ['Trước khi nhân với ' + k + ': ' + n(y) + ' : ' + k + ' = ' + b(x + a), 'Số đã nghĩ: ' + b(x + a) + ' − ' + n(a) + ' = ' + b(x)], 'Làm ngược từ cuối lên: ' + n(y) + ' : ' + k + ' = ' + n(r2(x + a)) + '; ' + n(r2(x + a)) + ' − ' + n(a) + ' = ' + n(x) + '.', { comma: 1 });
  }
  onBai(24, [19, 20, 21, 22, 23], [b24_bieuThuc, b24_raoVuon], [b24_xang, b24_soSanhGia, b24_vuiHon]);

  /* ---------- Bài 25. Hình tam giác. Diện tích hình tam giác ---------- */
  function hh(D, L, vach, G, T) { return V('hh', D.replace(/:d(?=,|$)/g, ':b').replace(/:p(?=,|$)/g, ':r'), L, vach || '', G || '', T || ''); }
  function chan2(a, h) { return Number.isInteger(r2(a * h / 2 * 100)); }
  function b25_dt() {
    var k = rnd(0, 2), tpP = Math.random() < 0.5, a = tpP ? tpk(3, 15, 1) : rnd(6, 28), h = tpP ? tpk(3, 9, 1) : rnd(4, 18); if (!chan2(a, h) || h > a * 0.95) return b25_dt();
    return sd('Tính diện tích hình tam giác:', a * h / 2, 'cm²', 'Diện tích tam giác bằng độ dài đáy nhân với chiều cao rồi chia cho 2: ' + n(a) + ' × ' + n(h) + ' : 2 = ' + n(r2(a * h / 2)) + ' (cm²).', V('tgd', a, h, 'cm', k), { k: a + '|' + h + k });
  }
  function b25_buoc() {
    var a = rnd(12, 48) / 10, h = rnd(12, 95); if (Number.isInteger(a) || h % 10 === 0 || !Number.isInteger(r2(a * h / 2 * 100))) return b25_buoc();
    return buoc('Hình tam giác có độ dài đáy ' + n(a) + ' m và chiều cao ' + h + ' cm.', ['Đổi: ' + h + ' cm = ' + b(h / 100) + ' m', 'Diện tích: ' + n(a) + ' × ' + b(h / 100) + ' : 2 = ' + b(a * h / 200) + ' (m²)'], 'Đáy và chiều cao phải cùng đơn vị đo. ' + h + ' cm = ' + n(h / 100) + ' m; ' + n(a) + ' × ' + n(h / 100) + ' : 2 = ' + n(r2(a * h / 200)) + ' (m²).');
  }
  function b25_tim() {
    var a = rnd(5, 24), h = rnd(4, 20), s = a * h / 2, k = Math.random() < 0.5;
    return buoc('Hình tam giác có diện tích ' + n(s) + ' dm², ' + (k ? 'độ dài đáy ' + a : 'chiều cao ' + h) + ' dm. Tính ' + (k ? 'chiều cao' : 'độ dài đáy') + '.', [n(s) + ' × 2 : ' + (k ? a : h) + ' = ' + b(k ? h : a) + ' (dm)'], 'Diện tích nhân 2 thì được tích của đáy và chiều cao: ' + n(s) + ' × 2 = ' + a * h + '. ' + a * h + ' : ' + (k ? a : h) + ' = ' + (k ? h : a) + ' (dm).');
  }
  function b25_loai() {
    var L = [['Có ba góc 60°; 60°; 60°', 0], ['Có ba góc 50°; 60°; 70°', 0], ['Có một góc 90°', 1], ['Có ba góc 30°; 60°; 90°', 1], ['Có một góc 120°', 2], ['Có ba góc 25°; 35°; 120°', 2], ['Có một góc 100°', 2], ['Có ba góc 80°; 55°; 45°', 0], ['Có ba góc 90°; 45°; 45°', 1]], P = [0, 1, 2].map(function (i) { return lay(L.filter(function (x) { return x[1] === i; }), 2); });
    return nhom('Xếp mỗi hình tam giác vào đúng loại:', ['Tam giác nhọn', 'Tam giác vuông', 'Tam giác tù'], P[0].concat(P[1], P[2]), 'Tam giác nhọn có ba góc đều bé hơn 90°. Tam giác vuông có một góc 90°. Tam giác tù có một góc lớn hơn 90°.');
  }
  function b25_duongCao() {
    var x = rnd(50, 90), T = shuffle(['H', 'K', 'D', 'M']).slice(0, 3), px = [x, x + rnd(36, 48), x + rnd(78, 95)], i;
    return chon('Đoạn thẳng nào là <b>chiều cao</b> ứng với đáy BC của tam giác ABC?', 'A' + T[0], ['A' + T[1], 'A' + T[2], 'AB'], 'Chiều cao là đoạn thẳng kẻ từ đỉnh A và <b>vuông góc</b> với đáy BC. Trong hình, A' + T[0] + ' vuông góc với BC.', { v: hh('A:' + x + ':0:t,B:0:120:d,C:220:120:d,' + T.map(function (t, j) { return t + ':' + px[j] + ':120:d'; }).join(','), 'ABC*;AB;BC;CA;' + T.map(function (t) { return 'A' + t; }).join(';'), '', 'A' + T[0] + 'C=r'), l: 'sym', k: T.join() + x });
  }
  function b25_nuaHCN() {
    var a = rnd(7, 24), c = rnd(4, a - 1), H = Math.round(Math.max(70, Math.min(130, 200 * c / a))), e = rnd(30, 170), k = Math.random() < 0.5;
    return buoc(k ? 'ABCD là hình chữ nhật. Tính diện tích hình tam giác ABC.' : 'ABCD là hình chữ nhật, điểm E nằm trên cạnh AB. Tính diện tích hình tam giác EDC.', ['Diện tích hình chữ nhật: ' + b(a * c) + ' cm²', 'Diện tích hình tam giác: ' + b(a * c / 2) + ' cm²'], (k ? 'Đường chéo AC chia hình chữ nhật thành hai tam giác bằng nhau' : 'Tam giác EDC có đáy bằng chiều dài và chiều cao bằng chiều rộng hình chữ nhật') + ', nên diện tích tam giác bằng một nửa: ' + a + ' × ' + c + ' : 2 = ' + n(a * c / 2) + ' (cm²).', { v: hh('A:0:0:t,B:200:0:t,C:200:' + H + ':d,D:0:' + H + ':d' + (k ? '' : ',E:' + e + ':0:t'), (k ? 'ABC*;AB;BC=' + c + ' cm;CD=' + a + ' cm;DA;AC' : 'EDC*;AB;BC=' + c + ' cm;CD=' + a + ' cm;DA;ED;EC')), k: a + '|' + c + k });
  }
  function b25_thucTe() {
    var K = pick([['Một cánh buồm hình tam giác', 'm', 'm²', 3, 8, 1], ['Một mảnh đất hình tam giác', 'm', 'm²', 12, 40, 0], ['Một chiếc khăn quàng hình tam giác', 'cm', 'cm²', 28, 90, 0], ['Một tấm biển báo hình tam giác', 'cm', 'cm²', 40, 80, 0]]), a = K[5] ? tpk(K[3], K[4], 1) : rnd(K[3], K[4]), h = K[5] ? tpk(K[3], K[4], 1) : rnd(Math.round(K[3] * 0.7), Math.round(K[4] * 0.6));
    return sd(K[0] + ' có độ dài đáy ' + n(a) + ' ' + K[1] + ', chiều cao ' + n(h) + ' ' + K[1] + '. Tính diện tích.', a * h / 2, K[2], n(a) + ' × ' + n(h) + ' : 2 = ' + n(r2(a * h / 2)) + ' (' + K[2] + ').');
  }
  function b25_vuong() {
    var a = rnd(5, 20), c = rnd(5, 20);
    return sd('Tam giác vuông có hai cạnh góc vuông dài ' + a + ' cm và ' + c + ' cm. Tính diện tích.', a * c / 2, 'cm²', 'Trong tam giác vuông, coi một cạnh góc vuông là đáy thì cạnh góc vuông kia là chiều cao: ' + a + ' × ' + c + ' : 2 = ' + n(a * c / 2) + ' (cm²).', V('tgd', Math.max(a, c), Math.min(a, c), 'cm', 1), { k: a + '|' + c });
  }
  function b25_moRong() {
    var h = rnd(6, 20), k = rnd(2, 6), a = rnd(10, 30), s = h * k / 2; if (!Number.isInteger(s) || a * h % 2) return b25_moRong();
    return buoc('Hình tam giác có đáy ' + a + ' m. Nếu kéo dài đáy thêm ' + k + ' m thì diện tích tăng thêm ' + s + ' m².', ['Chiều cao: ' + s + ' × 2 : ' + k + ' = ' + b(h) + ' (m)', 'Diện tích ban đầu: ' + b(a * h / 2) + ' m²'], 'Phần tăng thêm là tam giác có đáy ' + k + ' m và cùng chiều cao: ' + s + ' × 2 : ' + k + ' = ' + h + ' (m). Diện tích ban đầu: ' + a + ' × ' + h + ' : 2 = ' + a * h / 2 + ' (m²).');
  }
  function b25_nha() {
    var a = rnd(6, 14), c = rnd(4, 9), h = rnd(2, 5); if (a * h % 2) return b25_nha();
    return buoc('Mặt trước ngôi nhà gồm một hình chữ nhật và một hình tam giác. Tính diện tích.', ['Phần hình chữ nhật: ' + b(a * c) + ' m²', 'Phần hình tam giác: ' + b(a * h / 2) + ' m²', 'Cả mặt trước: ' + b(a * c + a * h / 2) + ' m²'], a + ' × ' + c + ' = ' + a * c + '; ' + a + ' × ' + h + ' : 2 = ' + a * h / 2 + '; ' + a * c + ' + ' + a * h / 2 + ' = ' + (a * c + a * h / 2) + ' (m²).', { v: V('nha', a, c, h, 'm'), k: a + '|' + c + '|' + h });
  }
  function b25_toMau() {
    var a = rnd(10, 20), c = rnd(6, a - 2), x = rnd(3, a - 3), H = Math.round(Math.max(80, Math.min(140, 200 * c / a))), px = Math.max(62, Math.round(200 * x / a)); if (x * c % 2) return b25_toMau();
    return buoc('Từ tờ giấy hình chữ nhật ABCD, người ta cắt bỏ hình tam giác vuông ADE. Tính diện tích phần còn lại.', ['Diện tích tờ giấy: ' + b(a * c) + ' cm²', 'Diện tích phần cắt bỏ: ' + b(x * c / 2) + ' cm²', 'Diện tích phần còn lại: ' + b(a * c - x * c / 2) + ' cm²'], a + ' × ' + c + ' = ' + a * c + '; ' + x + ' × ' + c + ' : 2 = ' + x * c / 2 + '; ' + a * c + ' − ' + x * c / 2 + ' = ' + (a * c - x * c / 2) + ' (cm²).', { v: hh('A:0:0:t,B:200:0:t,C:200:' + H + ':d,D:0:' + H + ':d,E:' + px + ':' + H + ':d', 'ABCE*;AB=' + a + ' cm;BC=' + c + ' cm;CD;DA-;AE;DE_=' + x + ' cm', '', 'ADE=r'), k: a + '|' + c + '|' + x });
  }
  function b25_soSanh() {
    var k = rnd(2, 5), s = rnd(4, 15) * 2, H = rnd(90, 120), p = Math.round(220 / (k + 1));
    return buoc('Điểm M nằm trên cạnh BC của tam giác ABC, MC gấp ' + k + ' lần BM. Diện tích tam giác ABM là ' + s + ' cm².', ['Diện tích tam giác AMC: ' + b(s * k) + ' cm²', 'Diện tích tam giác ABC: ' + b(s * (k + 1)) + ' cm²'], 'Hai tam giác ABM và AMC có chung chiều cao kẻ từ A. Đáy MC gấp ' + k + ' lần đáy BM nên diện tích cũng gấp ' + k + ' lần: ' + s + ' × ' + k + ' = ' + s * k + ' (cm²). Tổng: ' + s + ' + ' + s * k + ' = ' + s * (k + 1) + ' (cm²).', { v: hh('A:' + rnd(70, 130) + ':0:t,B:0:' + H + ':d,C:220:' + H + ':d,M:' + p + ':' + H + ':d', 'ABM*;AB;BC;CA;AM'), k: k + '|' + s });
  }
  function b25_gapLen() {
    var a = rnd(3, 9) * 2, h = rnd(3, 9) * 2, i = rnd(0, 3), s = a * h / 2, K = [['đáy gấp lên 2 lần, giữ nguyên chiều cao', 2, 1], ['cả đáy và chiều cao đều gấp lên 2 lần', 2, 2], ['đáy gấp lên 3 lần, giữ nguyên chiều cao', 3, 1], ['đáy gấp lên 2 lần, chiều cao giảm đi 2 lần', 2, 0.5]][i];
    return buoc('Hình tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm. Nếu ' + K[0] + ' thì diện tích thay đổi thế nào?', ['Diện tích ban đầu: ' + b(s) + ' cm²', 'Diện tích mới: ' + b(s * K[1] * K[2]) + ' cm²', 'Diện tích mới gấp ' + b(K[1] * K[2]) + ' lần diện tích ban đầu'], a + ' × ' + h + ' : 2 = ' + s + '; ' + a * K[1] + ' × ' + h * K[2] + ' : 2 = ' + s * K[1] * K[2] + ' (cm²). ' + (i === 3 ? 'Diện tích không đổi, tức là gấp 1 lần.' : ''));
  }
  function b25_sai() {
    var a = rnd(6, 18), h = rnd(4, 14), nm = pick(NM);
    return chon(nm + ' tính diện tích tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm là ' + a + ' × ' + h + ' = ' + a * h + ' (cm²). Kết quả đúng là bao nhiêu?', n(a * h / 2) + ' cm²', [n((a + h) / 2) + ' cm²', (a + h) * 2 + ' cm²', a * h * 2 + ' cm²'], 'Bạn quên chia cho 2. Diện tích tam giác: ' + a + ' × ' + h + ' : 2 = ' + n(a * h / 2) + ' (cm²).', { l: 'sym' });
  }
  them(25, [b25_dt, b25_buoc, b25_tim, b25_loai, b25_duongCao, b25_nuaHCN, b25_thucTe, b25_vuong], [b25_moRong, b25_nha, b25_toMau, b25_soSanh, b25_gapLen, b25_sai, b25_tim]);

  /* ---------- Bài 26. Hình thang. Diện tích hình thang ---------- */
  function b26_dt() {
    var tpP = Math.random() < 0.4, a = tpP ? tpk(6, 15, 1) : rnd(9, 26), c = tpP ? tpk(3, a - 1.2, 1) : rnd(4, a - 3), h = tpP ? tpk(3, 8, 1) : rnd(4, 14), v = Math.random() < 0.5; if (!Number.isInteger(r2((a + c) * h / 2 * 100)) || h > a) return b26_dt();
    return sd('Tính diện tích hình thang:', (a + c) * h / 2, 'cm²', 'Lấy tổng hai đáy nhân với chiều cao rồi chia cho 2: (' + n(a) + ' + ' + n(c) + ') × ' + n(h) + ' : 2 = ' + n(r2((a + c) * h / 2)) + ' (cm²).', V(v ? 'thangv' : 'thang', a, c, h, 'cm'), { k: [a, c, h, v].join() });
  }
  function b26_buoc() {
    var a = rnd(12, 40), c = rnd(6, a - 4), h = rnd(5, 20); if ((a + c) * h % 2) return b26_buoc();
    return buoc('Hình thang có đáy lớn ' + a + ' m, đáy bé ' + c + ' m, chiều cao ' + h + ' m.', ['Tổng hai đáy: ' + b(a + c) + ' m', 'Diện tích: ' + b(a + c) + ' × ' + h + ' : 2 = ' + b((a + c) * h / 2) + ' (m²)'], a + ' + ' + c + ' = ' + (a + c) + ' (m). ' + (a + c) + ' × ' + h + ' : 2 = ' + (a + c) * h / 2 + ' (m²).');
  }
  function b26_doi() {
    var a = tpk(1, 4, 1), c = rnd(5, 9), h = rnd(3, 9), A = Math.round(a * 10); if (c >= A || (A + c) * h % 2) return b26_doi();
    return buoc('Hình thang có hai đáy dài ' + n(a) + ' m và ' + c + ' dm, chiều cao ' + h + ' dm. Tính diện tích theo đề-xi-mét vuông.', ['Đổi: ' + n(a) + ' m = ' + b(A) + ' dm', 'Diện tích: (' + b(A) + ' + ' + c + ') × ' + h + ' : 2 = ' + b((A + c) * h / 2) + ' (dm²)'], 'Đổi về cùng đơn vị trước khi tính: ' + n(a) + ' m = ' + A + ' dm. (' + A + ' + ' + c + ') × ' + h + ' : 2 = ' + (A + c) * h / 2 + ' (dm²).');
  }
  function b26_timCao() {
    var a = rnd(8, 24), c = rnd(4, a - 2), h = rnd(4, 15), s = (a + c) * h / 2;
    return buoc('Hình thang có diện tích ' + n(s) + ' cm², hai đáy dài ' + a + ' cm và ' + c + ' cm. Tính chiều cao.', ['Tổng hai đáy: ' + b(a + c) + ' cm', 'Chiều cao: ' + n(s) + ' × 2 : ' + b(a + c) + ' = ' + b(h) + ' (cm)'], a + ' + ' + c + ' = ' + (a + c) + '; ' + n(s) + ' × 2 = ' + (a + c) * h + '; ' + (a + c) * h + ' : ' + (a + c) + ' = ' + h + ' (cm).');
  }
  function b26_nhan() {
    var P = shuffle([['AB', 'Đáy bé'], ['DC', 'Đáy lớn'], ['AH', 'Chiều cao'], ['AD', 'Cạnh bên']]), x = rnd(40, 70), y = rnd(130, 165);
    return noi('Hình thang ABCD có AB song song với DC. Nối mỗi đoạn thẳng với tên gọi đúng:', P, 'Hai cạnh song song AB và DC là hai đáy, AB ngắn hơn nên là đáy bé. AH vuông góc với hai đáy nên là chiều cao. AD, BC là hai cạnh bên.', { visual: hh('A:' + x + ':0:t,B:' + y + ':0:t,C:220:110:d,D:0:110:d,H:' + x + ':110:d', 'ABCD*;AB;BC;CD;DA;AH-', '', 'AHC=r'), key: 'b26n' + x + y });
  }
  function b26_laHinhThang() {
    var L = [['Hình bình hành', 1], ['Hình chữ nhật', 1], ['Hình thoi', 1], ['Hình vuông', 1], ['Hình thang vuông', 1], ['Hình tam giác', 0], ['Hình tròn', 0], ['Tứ giác không có cặp cạnh nào song song', 0], ['Hình tam giác đều', 0]];
    return nhieu('Hình nào có <b>ít nhất một cặp cạnh đối diện song song</b>?', lay(L.filter(function (x) { return x[1]; }), 3).map(function (x) { return x[0]; }), lay(L.filter(function (x) { return !x[1]; }), 2).map(function (x) { return x[0]; }), 'Hình thang là tứ giác có một cặp cạnh đối diện song song. Hình bình hành, hình chữ nhật, hình thoi, hình vuông đều có cặp cạnh đối diện song song.');
  }
  function b26_ruong() {
    var c = rnd(20, 45), k = rnd(5, 20), h = rnd(12, 30), a = c + k; if ((a + c) * h % 2) return b26_ruong();
    return buoc('Thửa ruộng hình thang có đáy bé ' + c + ' m, đáy lớn hơn đáy bé ' + k + ' m, chiều cao ' + h + ' m.', ['Đáy lớn: ' + b(a) + ' m', 'Diện tích: ' + b((a + c) * h / 2) + ' m²'], c + ' + ' + k + ' = ' + a + ' (m). (' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + S((a + c) * h / 2) + ' (m²).');
  }
  function b26_trungBinh() {
    var m = rnd(8, 24), d = rnd(2, m - 4), h = rnd(5, 15);
    return buoc('Hình thang có trung bình cộng hai đáy là ' + m + ' cm, chiều cao ' + h + ' cm.', ['Tổng hai đáy: ' + b(2 * m) + ' cm', 'Diện tích: ' + b(m * h) + ' cm²'], 'Tổng hai đáy: ' + m + ' × 2 = ' + 2 * m + ' (cm). Diện tích: ' + 2 * m + ' × ' + h + ' : 2 = ' + m * h + ' (cm²), cũng bằng ' + m + ' × ' + h + '.');
  }
  function b26_tiSo() {
    var k = pick([[2, 3], [3, 4], [1, 2], [3, 5], [2, 5]]), u = rnd(3, 9), c = k[0] * u, a = k[1] * u, h = rnd(6, 20); if ((a + c) * h % 2) return b26_tiSo();
    return buoc('Hình thang có đáy lớn ' + a + ' m, đáy bé bằng ' + ps(k[0], k[1]) + ' đáy lớn, chiều cao bằng trung bình cộng của ' + (h - 2) + ' m và ' + (h + 2) + ' m.', ['Đáy bé: ' + b(c) + ' m', 'Chiều cao: ' + b(h) + ' m', 'Diện tích: ' + b((a + c) * h / 2) + ' m²'], a + ' × ' + ps(k[0], k[1]) + ' = ' + c + ' (m); (' + (h - 2) + ' + ' + (h + 2) + ') : 2 = ' + h + ' (m); (' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + (a + c) * h / 2 + ' (m²).');
  }
  function b26_thuHoach() {
    var a = rnd(4, 9) * 10, c = rnd(2, 6) * 10, h = rnd(2, 4) * 10, s = (a + c) * h / 2, m = pick([60, 65, 70, 55]); if (c >= a || s / 100 * m % 1) return b26_thuHoach();
    return buoc('Thửa ruộng hình thang có hai đáy ' + a + ' m và ' + c + ' m, chiều cao ' + h + ' m. Trung bình cứ 100 m² thu được ' + m + ' kg thóc.', ['Diện tích: ' + b(s) + ' m²', 'Cả thửa ruộng thu được: ' + b(s / 100 * m) + ' kg = ' + b(s * m / 100000) + ' tấn'], '(' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + S(s) + ' (m²). ' + S(s) + ' : 100 × ' + m + ' = ' + S(s / 100 * m) + ' (kg) = ' + n(s * m / 100000) + ' tấn.');
  }
  function b26_moRong() {
    var h = rnd(5, 16), k = rnd(2, 6), s = h * k / 2, a = rnd(14, 26), c = rnd(6, a - 3); if (!Number.isInteger(s) || (a + c) * h % 2) return b26_moRong();
    return buoc('Hình thang có hai đáy ' + a + ' m và ' + c + ' m. Nếu kéo dài đáy lớn thêm ' + k + ' m thì diện tích tăng thêm ' + s + ' m².', ['Chiều cao: ' + b(h) + ' m', 'Diện tích hình thang ban đầu: ' + b((a + c) * h / 2) + ' m²'], 'Phần tăng thêm là hình tam giác có đáy ' + k + ' m, cùng chiều cao với hình thang: ' + s + ' × 2 : ' + k + ' = ' + h + ' (m). (' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + (a + c) * h / 2 + ' (m²).');
  }
  function b26_timDay() {
    var a = rnd(9, 24), c = rnd(4, a - 2), h = rnd(4, 14), s = (a + c) * h / 2; if (!Number.isInteger(s)) return b26_timDay();
    return buoc('Hình thang có diện tích ' + s + ' m², chiều cao ' + h + ' m, đáy bé ' + c + ' m. Tính đáy lớn.', ['Tổng hai đáy: ' + s + ' × 2 : ' + h + ' = ' + b(a + c) + ' (m)', 'Đáy lớn: ' + b(a) + ' m'], s + ' × 2 : ' + h + ' = ' + (a + c) + ' (m); ' + (a + c) + ' − ' + c + ' = ' + a + ' (m).');
  }
  function b26_chiaHinh() {
    var a = rnd(12, 22), c = rnd(5, a - 5), h = rnd(4, 10), x = a - c, W = 210, H = Math.round(Math.max(80, Math.min(130, W * h / a))), q = Math.min(W - 62, Math.round(W * c / a)); if (x * h % 2) return b26_chiaHinh();
    return buoc('Hình thang vuông ABCD được chia thành hình chữ nhật ABED và hình tam giác BEC. Tính diện tích từng phần:', ['Hình chữ nhật ABED: ' + b(c * h) + ' cm²', 'Hình tam giác BEC: ' + b(x * h / 2) + ' cm²', 'Hình thang ABCD: ' + b(c * h + x * h / 2) + ' cm²'], c + ' × ' + h + ' = ' + c * h + '; ' + x + ' × ' + h + ' : 2 = ' + x * h / 2 + '; ' + c * h + ' + ' + x * h / 2 + ' = ' + (c * h + x * h / 2) + ' (cm²). Tính bằng công thức cũng được (' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + (a + c) * h / 2 + ' (cm²).', { v: hh('A:0:0:t,B:' + q + ':0:t,C:' + W + ':' + H + ':d,D:0:' + H + ':d,E:' + q + ':' + H + ':d', 'BEC*;AB=' + c + ' cm;BC;DE;EC=' + x + ' cm;DA=' + h + ' cm;BE-', '', 'ADE=r;BEC=r'), k: [a, c, h].join() });
  }
  function b26_sai() {
    var a = rnd(8, 18), c = rnd(4, a - 2), h = rnd(4, 10), s = (a + c) * h / 2, nm = pick(NM);
    return chon(nm + ' tính diện tích hình thang có hai đáy ' + a + ' cm; ' + c + ' cm và chiều cao ' + h + ' cm như sau: ' + a + ' + ' + c + ' × ' + h + ' : 2. Con sửa lại thế nào?', '(' + a + ' + ' + c + ') × ' + h + ' : 2', ['(' + a + ' + ' + c + ') × ' + h, a + ' × ' + c + ' × ' + h + ' : 2', '(' + a + ' + ' + c + ' + ' + h + ') : 2'], 'Phải cộng hai đáy trước nên cần dấu ngoặc: (' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + n(s) + ' (cm²).', { l: 'sym' });
  }
  them(26, [b26_dt, b26_buoc, b26_doi, b26_timCao, b26_nhan, b26_laHinhThang, b26_ruong, b26_trungBinh], [b26_tiSo, b26_thuHoach, b26_moRong, b26_timDay, b26_chiaHinh, b26_sai, b26_dt]);

  /* ---------- Bài 27. Đường tròn. Chu vi và diện tích hình tròn (số pi lấy 3,14) ---------- */
  var PI5 = 3.14;
  function bk() { return Math.random() < 0.6 ? rnd(2, 12) : pick([0.5, 1.5, 2.5, 3.5, 4.5, 0.4, 0.6, 1.2]); }
  function b27_cv() {
    var r = bk(), k = Math.random() < 0.5, d = r2(2 * r);
    return sd('Tính chu vi hình tròn (lấy số pi là 3,14):', d * PI5, 'cm', k ? 'Chu vi = đường kính × 3,14: ' + n(d) + ' × 3,14 = ' + n(r2(d * PI5)) + ' (cm).' : 'Chu vi = bán kính × 2 × 3,14: ' + n(r) + ' × 2 × 3,14 = ' + n(r2(d * PI5)) + ' (cm).', V('tron', k ? 'd' : 'r', k ? d : r, '', 'cm'), { k: r + '' + k });
  }
  function b27_dt() {
    var r = bk();
    return sd('Tính diện tích hình tròn (lấy số pi là 3,14):', r * r * PI5, 'cm²', 'Diện tích = bán kính × bán kính × 3,14: ' + n(r) + ' × ' + n(r) + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (cm²).', V('tron', 'r', r, '', 'cm'), { k: r });
  }
  function b27_dtd() {
    var r = bk(), d = r2(2 * r);
    return buoc('Hình tròn có đường kính ' + n(d) + ' dm.', ['Bán kính: ' + b(r) + ' dm', 'Diện tích: ' + b(r) + ' × ' + b(r) + ' × 3,14 = ' + b(r * r * PI5) + ' (dm²)'], 'Muốn tính diện tích phải có bán kính: ' + n(d) + ' : 2 = ' + n(r) + ' (dm). ' + n(r) + ' × ' + n(r) + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (dm²).', { comma: 1 });
  }
  function b27_bang() {
    var r = rnd(2, 12), R = bk();
    return bd('Điền số thích hợp:', ['Bán kính ' + r + ' cm thì đường kính ' + b(2 * r) + ' cm, chu vi ' + b(2 * r * PI5) + ' cm', 'Đường kính ' + n(r2(2 * R)) + ' m thì bán kính ' + b(R) + ' m, chu vi ' + b(2 * R * PI5) + ' m'], 'Đường kính gấp đôi bán kính. Chu vi bằng đường kính nhân với 3,14.');
  }
  function b27_nguoc() {
    var d = rnd(2, 20), k = Math.random() < 0.5;
    return buoc('Hình tròn có chu vi ' + n(r2(d * PI5)) + ' cm. Tính ' + (k ? 'đường kính' : 'bán kính') + '.', ['Đường kính: ' + n(r2(d * PI5)) + ' : 3,14 = ' + b(d) + ' (cm)'].concat(k ? [] : ['Bán kính: ' + b(d) + ' : 2 = ' + b(d / 2) + ' (cm)']), n(r2(d * PI5)) + ' : 3,14 = ' + d + ' (cm)' + (k ? '.' : '; ' + d + ' : 2 = ' + n(d / 2) + ' (cm).'), { comma: 1 });
  }
  function b27_vat() {
    var K = pick([['Một bánh xe đạp có đường kính', 0.65, 'm', 0], ['Mặt bàn hình tròn có đường kính', 1.2, 'm', 1], ['Miệng giếng hình tròn có bán kính', 0.7, 'm', 2], ['Biển báo giao thông hình tròn có đường kính', 40, 'cm', 1], ['Bồn hoa hình tròn có bán kính', 3, 'm', 3], ['Mâm đồng hình tròn có đường kính', 60, 'cm', 1], ['Mặt đồng hồ hình tròn có bán kính', 15, 'cm', 3]]), cv = K[3] === 0 || K[3] === 2, r = K[3] < 2 ? K[1] / 2 : K[1];
    return cv ? sd(K[0] + ' ' + n(K[1]) + ' ' + K[2] + '. Tính chu vi (lấy số pi là 3,14).', 2 * r * PI5, K[2], n(r2(2 * r)) + ' × 3,14 = ' + n(r2(2 * r * PI5)) + ' (' + K[2] + ').') : sd(K[0] + ' ' + n(K[1]) + ' ' + K[2] + '. Tính diện tích (lấy số pi là 3,14).', r * r * PI5, K[2] + '²', (K[3] < 2 ? 'Bán kính: ' + n(K[1]) + ' : 2 = ' + n(r) + ' (' + K[2] + '). ' : '') + n(r) + ' × ' + n(r) + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (' + K[2] + '²).');
  }
  function b27_dungSai() {
    var r = rnd(3, 9);
    return nhieu('Hình tròn tâm O có bán kính ' + r + ' cm. Chọn các câu đúng:', lay(['Đường kính dài ' + 2 * r + ' cm', 'Mọi bán kính đều dài ' + r + ' cm', 'Chu vi là ' + n(r2(2 * r * PI5)) + ' cm', 'Tâm O là trung điểm của đường kính'], 3), lay(['Đường kính dài ' + n(r / 2) + ' cm', 'Diện tích là ' + n(r2(2 * r * PI5)) + ' cm²', 'Chu vi là ' + n(r2(r * PI5)) + ' cm', 'Có đúng hai bán kính'], 2), 'Đường kính: ' + r + ' × 2 = ' + 2 * r + ' (cm). Chu vi: ' + 2 * r + ' × 3,14 = ' + n(r2(2 * r * PI5)) + ' (cm). Diện tích: ' + r + ' × ' + r + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (cm²).');
  }
  function b27_congThuc() {
    return noi('Nối mỗi đại lượng với cách tính đúng (r là bán kính, d là đường kính, C là chu vi):', lay([['Chu vi, khi biết đường kính', 'd × 3,14'], ['Chu vi, khi biết bán kính', 'r × 2 × 3,14'], ['Diện tích hình tròn', 'r × r × 3,14'], ['Đường kính, khi biết bán kính', 'r × 2'], ['Đường kính, khi biết chu vi', 'C : 3,14'], ['Bán kính, khi biết chu vi', 'C : 3,14 : 2']], 4), 'Chu vi dùng đường kính (hoặc r × 2) nhân 3,14. Diện tích dùng bán kính nhân bán kính nhân 3,14. Biết chu vi thì chia cho 3,14 để tìm đường kính.');
  }
  function b27_nua() {
    var d = pick([2, 4, 6, 8, 10, 12, 20]);
    return buoc('Một nửa hình tròn có đường kính ' + d + ' cm (gồm nửa đường tròn và đường kính).', ['Nửa đường tròn dài ' + b(d * PI5 / 2) + ' cm', 'Chu vi cả hình: ' + b(d * PI5 / 2 + d) + ' cm'], d + ' × 3,14 : 2 = ' + n(r2(d * PI5 / 2)) + ' (cm). Phải cộng thêm đường kính: ' + n(r2(d * PI5 / 2)) + ' + ' + d + ' = ' + n(r2(d * PI5 / 2 + d)) + ' (cm).', { v: V('tron', 'nua', d, '', 'cm'), k: d, comma: 1 });
  }
  function b27_vanhKhuyen() {
    var R = rnd(4, 10), r = rnd(Math.max(2, R - 3), R - 1), s1 = r2(R * R * PI5), s2 = r2(r * r * PI5);
    return buoc('Một cái hồ hình tròn bán kính ' + r + ' m, xung quanh có lối đi. Cả hồ và lối đi là hình tròn bán kính ' + R + ' m. Tính diện tích lối đi.', ['Diện tích hình tròn lớn: ' + b(s1) + ' m²', 'Diện tích mặt hồ: ' + b(s2) + ' m²', 'Diện tích lối đi: ' + b(s1 - s2) + ' m²'], R + ' × ' + R + ' × 3,14 = ' + n(s1) + '; ' + r + ' × ' + r + ' × 3,14 = ' + n(s2) + '; ' + n(s1) + ' − ' + n(s2) + ' = ' + n(r2(s1 - s2)) + ' (m²).', { v: V('tron', 'vk', R, r, 'm'), k: R + '|' + r, comma: 1 });
  }
  function b27_vuong() {
    var a = 2 * rnd(1, 10), u = pick(['cm', 'dm', 'm']), s = r2(a * a / 4 * PI5);
    return buoc('Hình tròn nằm vừa trong hình vuông cạnh ' + a + ' ' + u + '. Tính diện tích phần tô màu.', ['Diện tích hình vuông: ' + b(a * a) + ' ' + u + '²', 'Bán kính hình tròn: ' + b(a / 2) + ' ' + u, 'Diện tích phần tô màu: ' + b(a * a - s) + ' ' + u + '²'], a + ' × ' + a + ' = ' + a * a + '; bán kính ' + a + ' : 2 = ' + a / 2 + ' (' + u + '); hình tròn: ' + a / 2 + ' × ' + a / 2 + ' × 3,14 = ' + n(s) + '; ' + a * a + ' − ' + n(s) + ' = ' + n(r2(a * a - s)) + ' (' + u + '²).', { v: V('tron', 'vu', a, '', u), k: a + u, comma: 1 });
  }
  function b27_san() {
    var a = rnd(6, 12) * 10, d = pick([20, 30, 40, 50, 60]); if (d >= a) return b27_san(); var c = r2(d * PI5), k = Math.random() < 0.5, s = r2(a * d + d * d / 4 * PI5);
    return k ? buoc('Sân vận động gồm một hình chữ nhật và hai nửa hình tròn ở hai đầu. Tính chu vi sân.', ['Hai nửa đường tròn dài: ' + b(c) + ' m', 'Hai cạnh thẳng dài: ' + b(2 * a) + ' m', 'Chu vi sân: ' + b(c + 2 * a) + ' m'], 'Hai nửa đường tròn ghép thành một đường tròn: ' + d + ' × 3,14 = ' + n(c) + ' (m). ' + a + ' × 2 = ' + 2 * a + ' (m). Chu vi: ' + n(c) + ' + ' + 2 * a + ' = ' + n(r2(c + 2 * a)) + ' (m).', { v: V('tron', 'san', a, d, 'm'), k: a + '|' + d, comma: 1 }) : buoc('Sân vận động gồm một hình chữ nhật và hai nửa hình tròn ở hai đầu. Tính diện tích sân.', ['Phần hình chữ nhật: ' + b(a * d) + ' m²', 'Hai nửa hình tròn: ' + b(d * d / 4 * PI5) + ' m²', 'Cả sân: ' + b(s) + ' m²'], a + ' × ' + d + ' = ' + S(a * d) + ' (m²). Hai nửa hình tròn ghép thành hình tròn bán kính ' + d / 2 + ' m: ' + d / 2 + ' × ' + d / 2 + ' × 3,14 = ' + n(r2(d * d / 4 * PI5)) + ' (m²). Tổng: ' + n(s) + ' (m²).', { v: V('tron', 'san', a, d, 'm'), k: 's' + a + '|' + d, comma: 1 });
  }
  function b27_banhXe() {
    var d = pick([0.5, 0.6, 0.65, 0.7, 0.8, 1.2]), k = pick([10, 100, 200, 500, 1000]), c = r2(d * PI5);
    return buoc('Bánh xe có đường kính ' + n(d) + ' m. Khi bánh xe lăn ' + S(k) + ' vòng trên đường thẳng thì xe đi được bao nhiêu mét?', ['Một vòng: ' + b(c) + ' m', S(k) + ' vòng: ' + b(c * k) + ' m'], 'Lăn một vòng thì xe đi được đúng bằng chu vi bánh xe: ' + n(d) + ' × 3,14 = ' + n(c) + ' (m). ' + n(c) + ' × ' + S(k) + ' = ' + n(r2(c * k)) + ' (m).', { comma: 1 });
  }
  function b27_gap() {
    var r = rnd(2, 6), k = rnd(2, 3);
    return buoc('Hình tròn A có bán kính ' + r + ' cm, hình tròn B có bán kính ' + r * k + ' cm.', ['Chu vi hình B gấp ' + b(k) + ' lần chu vi hình A', 'Diện tích hình B gấp ' + b(k * k) + ' lần diện tích hình A'], 'Bán kính gấp ' + k + ' lần thì chu vi gấp ' + k + ' lần, còn diện tích gấp ' + k + ' × ' + k + ' = ' + k * k + ' lần: ' + n(r2(r * r * k * k * PI5)) + ' : ' + n(r2(r * r * PI5)) + ' = ' + k * k + '.');
  }
  function b27_cvRaDt() {
    var r = rnd(1, 10);
    return buoc('Một bồn cây hình tròn có chu vi ' + n(r2(2 * r * PI5)) + ' m. Tính diện tích bồn cây.', ['Đường kính: ' + b(2 * r) + ' m, bán kính: ' + b(r) + ' m', 'Diện tích: ' + b(r * r * PI5) + ' m²'], n(r2(2 * r * PI5)) + ' : 3,14 = ' + 2 * r + ' (m); ' + 2 * r + ' : 2 = ' + r + ' (m); ' + r + ' × ' + r + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (m²).', { comma: 1 });
  }
  them(27, [b27_cv, b27_dt, b27_dtd, b27_bang, b27_nguoc, b27_vat, b27_dungSai, b27_congThuc], [b27_nua, b27_vanhKhuyen, b27_vuong, b27_san, b27_banhXe, b27_gap, b27_cvRaDt]);

  /* ---------- Bài 28. Thực hành và trải nghiệm đo, vẽ, lắp ghép, tạo hình ---------- */
  function b28_veTron() {
    var r = rnd(4, 20) / 2;
    return xep('Xếp các bước vẽ đường tròn tâm O, <b>đường kính ' + 2 * r + ' cm</b> bằng com pa:', ['Tính bán kính: ' + 2 * r + ' : 2 = ' + n(r) + ' (cm)', 'Mở com pa ' + n(r) + ' cm trên thước', 'Đặt đầu nhọn com pa vào điểm O', 'Quay đầu bút một vòng quanh O'], 'Khoảng cách giữa hai đầu com pa phải bằng <b>bán kính</b>, nên cần tính bán kính trước.', { doan: 1 });
  }
  function b28_veCao() {
    var x = rnd(6, 10), y = rnd(3, x - 2), h = rnd(2, 5);
    if (Math.random() < 0.6) return xep('Xếp các bước vẽ hình thang ABCD có đáy lớn DC = ' + x + ' cm, đáy bé AB = ' + y + ' cm, chiều cao ' + h + ' cm:', ['Vẽ đoạn thẳng DC dài ' + x + ' cm', 'Lấy H trên DC, dùng ê ke vẽ đoạn HA dài ' + h + ' cm vuông góc với DC', 'Qua A vẽ đường thẳng song song với DC, trên đó lấy AB dài ' + y + ' cm', 'Nối A với D, nối B với C'], 'Vẽ đáy trước, rồi vẽ chiều cao vuông góc với đáy, sau đó vẽ đáy kia song song với đáy đã vẽ, cuối cùng nối hai cạnh bên.', { doan: 1 });
    return xep('Xếp các bước vẽ chiều cao từ đỉnh A xuống đáy BC của tam giác ABC:', ['Đặt một cạnh góc vuông của ê ke trùng với BC', 'Trượt ê ke dọc theo BC đến khi cạnh kia đi qua A', 'Kẻ đoạn thẳng từ A xuống BC theo cạnh ê ke', 'Ghi chữ H và kí hiệu góc vuông tại H'], 'Dùng ê ke để chiều cao vuông góc với đáy: một cạnh góc vuông của ê ke trùng với đáy, cạnh kia đi qua đỉnh A.', { doan: 1 });
  }
  function b28_dem() {
    var k = rnd(1, 3), T = ['D', 'E', 'G'].slice(0, k), P = k === 1 ? [100] : k === 2 ? [70, 140] : [55, 110, 165], s = (k + 1) * (k + 2) / 2;
    return so('Trong hình có tất cả bao nhiêu hình tam giác?', s, 'hình', 'Đếm theo các đoạn trên đáy BC: có ' + (k + 1) + ' tam giác nhỏ và các tam giác ghép từ những tam giác nhỏ liền nhau. Tổng cộng ' + mang(1, k + 1).reverse().join(' + ') + ' = ' + s + ' (hình).', hh('A:' + rnd(70, 140) + ':0:t,B:0:120:d,C:220:120:d,' + T.map(function (t, i) { return t + ':' + P[i] + ':120:d'; }).join(','), 'ABC*;AB;BC;CA;' + T.map(function (t) { return 'A' + t; }).join(';')), { k: k });
  }
  function b28_ghepThang() {
    var a = rnd(7, 15), c = rnd(3, a - 2), h = rnd(4, 10); if ((a + c) * h % 2) return b28_ghepThang();
    return buoc('Hình thang ABCD có chiều cao ' + h + ' cm, M là trung điểm của cạnh BC. Cắt hình tam giác ABM rồi ghép lại thì được hình tam giác ADK (như hình vẽ).', ['Đáy DK của tam giác: ' + c + ' + ' + a + ' = ' + b(a + c) + ' (cm)', 'Diện tích tam giác ADK, cũng là diện tích hình thang: ' + b((a + c) * h / 2) + ' cm²'], 'Mảnh cắt ra được ghép nối vào đáy lớn, nên đáy tam giác bằng tổng hai đáy hình thang, chiều cao giữ nguyên ' + h + ' cm: ' + (a + c) + ' × ' + h + ' : 2 = ' + (a + c) * h / 2 + ' (cm²).', { v: hh('A:40:0:t,B:110:0:t,C:170:110:d,D:0:110:d,M:140:55:p,K:240:110:d', 'AMCD*;AB-;BM-;AM;MC;MK;DC;CK;DA;AB_=' + c + ' cm;DC_=' + a + ' cm'), k: [a, c, h].join() });
  }
  function b28_haiTamGiac() {
    var a = rnd(6, 15), c = rnd(4, a - 1);
    return chon('Ghép hai tam giác vuông bằng nhau (hai cạnh góc vuông dài ' + a + ' cm và ' + c + ' cm) theo cạnh dài nhất thì được hình chữ nhật. Diện tích hình chữ nhật đó là:', a * c + ' cm²', [n(a * c / 2) + ' cm²', (a + c) * 2 + ' cm²', pick([a * c * 2, a + c]) + ' cm²'], 'Hình chữ nhật có chiều dài ' + a + ' cm, chiều rộng ' + c + ' cm: ' + a + ' × ' + c + ' = ' + a * c + ' (cm²), bằng hai lần diện tích một tam giác.', { l: 'sym', v: hh('A:0:0:t,B:200:0:t,C:200:120:d,D:0:120:d', 'ABC*;AB;BC;CD=' + a + ' cm;DA=' + c + ' cm;AC') , k: a + '|' + c });
  }
  function b28_xepHinh() {
    var a = rnd(3, 9), k = rnd(3, 6), s = a * a / 2;
    return buoc('Mỗi miếng bìa là tam giác vuông có hai cạnh góc vuông đều dài ' + a + ' cm. Dùng ' + 2 * k + ' miếng ghép thành một hình.', ['Diện tích một miếng: ' + b(s) + ' cm²', 'Diện tích hình ghép: ' + b(s * 2 * k) + ' cm²'], a + ' × ' + a + ' : 2 = ' + n(s) + ' (cm²); ' + n(s) + ' × ' + 2 * k + ' = ' + n(s * 2 * k) + ' (cm²).', { comma: 1 });
  }
  function b28_vuonTruong() {
    var a = rnd(8, 16), c = rnd(6, a - 1), h = rnd(2, c - 2), x = rnd(4, a - 2); if (x * h % 2) return b28_vuonTruong();
    return buoc('Vườn trường hình chữ nhật dài ' + a + ' m, rộng ' + c + ' m, trong đó có bồn hoa hình tam giác đáy ' + x + ' m, chiều cao ' + h + ' m. Phần còn lại trồng cỏ.', ['Bồn hoa: ' + b(x * h / 2) + ' m²', 'Phần trồng cỏ: ' + b(a * c - x * h / 2) + ' m²'], x + ' × ' + h + ' : 2 = ' + x * h / 2 + '; ' + a + ' × ' + c + ' = ' + a * c + '; ' + a * c + ' − ' + x * h / 2 + ' = ' + (a * c - x * h / 2) + ' (m²).');
  }
  function b28_doVe() {
    var tl = pick([100, 200, 500]), x = rnd(3, 9), y = rnd(2, x - 1);
    return buoc('Trên giấy, ' + pick(NM) + ' vẽ mảnh đất hình chữ nhật dài ' + x + ' cm, rộng ' + y + ' cm. Biết 1 cm trên giấy ứng với ' + tl / 100 + ' m ngoài thực tế.', ['Chiều dài thật: ' + b(x * tl / 100) + ' m', 'Chiều rộng thật: ' + b(y * tl / 100) + ' m', 'Diện tích thật: ' + b(x * y * tl / 100 * tl / 100) + ' m²'], x + ' × ' + tl / 100 + ' = ' + x * tl / 100 + ' (m); ' + y + ' × ' + tl / 100 + ' = ' + y * tl / 100 + ' (m); ' + x * tl / 100 + ' × ' + y * tl / 100 + ' = ' + S(x * y * tl / 100 * tl / 100) + ' (m²).');
  }
  them(28, [b28_veTron, b28_veCao, b28_dem, b28_haiTamGiac, b28_xepHinh, b28_vuonTruong, b28_doVe], [b28_ghepThang, b28_vuonTruong, b28_dem, b25_toMau, b26_chiaHinh, b27_vuong, b28_doVe]);

  /* ---------- Bài 29. Luyện tập chung ---------- */
  function b29_soSanh() {
    var a = rnd(3, 8) * 2, h = rnd(3, 9), r = rnd(2, 4), T = [['Tam giác đáy ' + a + ' cm, cao ' + h + ' cm', a * h / 2], ['Hình tròn bán kính ' + r + ' cm', r2(r * r * PI5)], ['Hình thang đáy ' + a + ' cm và ' + (a - 2) + ' cm, cao ' + h + ' cm', (2 * a - 2) * h / 2]].sort(function (x, y) { return x[1] - y[1]; }); if (T[1][1] - T[0][1] < 1 || T[2][1] - T[1][1] < 1) return b29_soSanh();
    return xep('Tính diện tích rồi xếp các hình theo thứ tự <b>từ bé đến lớn</b>:', T.map(function (t) { return t[0]; }), T.map(function (t) { return t[0] + ': ' + n(t[1]) + ' cm²'; }).join('. ') + '.', { doan: 1 });
  }
  function b29_tamGiacThang() {
    var a = rnd(10, 24), c = rnd(4, a - 3), h = rnd(4, 12); if (a * h % 2 || c * h % 2) return b29_tamGiacThang();
    return buoc('Đường chéo BD chia hình thang ABCD (đáy bé AB = ' + c + ' cm, đáy lớn DC = ' + a + ' cm, chiều cao ' + h + ' cm) thành hai hình tam giác.', ['Diện tích tam giác ABD: ' + b(c * h / 2) + ' cm²', 'Diện tích tam giác BDC: ' + b(a * h / 2) + ' cm²', 'Diện tích hình thang: ' + b((a + c) * h / 2) + ' cm²'], 'Hai tam giác cùng có chiều cao ' + h + ' cm: ' + c + ' × ' + h + ' : 2 = ' + c * h / 2 + '; ' + a + ' × ' + h + ' : 2 = ' + a * h / 2 + '. Tổng: ' + (a + c) * h / 2 + ' (cm²).', { v: hh('A:50:0:t,B:140:0:t,C:220:110:d,D:0:110:d', 'ABD*;AB;BC;CD;DA;BD'), k: [a, c, h].join() });
  }
  function b29_noi() {
    var a = rnd(4, 9) * 2, h = rnd(3, 8), c = rnd(3, 9), d = rnd(c + 1, 14), k = rnd(3, 8), r = rnd(2, 5), x = rnd(5, 12), y = rnd(3, x - 1), T;
    T = [['Tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm', a * h / 2, a + ' × ' + h + ' : 2'], ['Hình thang có hai đáy ' + d + ' cm và ' + c + ' cm, chiều cao ' + k + ' cm', (c + d) * k / 2, '(' + d + ' + ' + c + ') × ' + k + ' : 2'], ['Hình tròn có bán kính ' + r + ' cm', r2(r * r * PI5), r + ' × ' + r + ' × 3,14'], ['Hình chữ nhật dài ' + x + ' cm, rộng ' + y + ' cm', x * y, x + ' × ' + y]];
    if (new Set(T.map(function (t) { return t[1]; })).size < 4) return b29_noi();
    return noi('Nối mỗi hình với diện tích của hình đó:', T.map(function (t) { return [t[0], n(t[1]) + ' cm²']; }), T.map(function (t) { return t[2] + ' = ' + n(t[1]); }).join('; ') + ' (cm²).', { key: [a, h, c, d, k, r, x, y].join() });
  }
  function b29_ao() {
    var K = pick([['Một mảnh vườn', 'Ở giữa vườn có một cái ao hình tròn', 'Diện tích mảnh vườn', 'Diện tích mặt ao', 'Diện tích phần đất còn lại'], ['Một bãi cỏ', 'Ở giữa bãi cỏ có một bồn hoa hình tròn', 'Diện tích bãi cỏ và bồn hoa', 'Diện tích bồn hoa', 'Diện tích phần trồng cỏ']]), a = rnd(20, 40), c = rnd(12, a - 4), h = rnd(12, 24), r = rnd(2, 5), s = (a + c) * h / 2, t = r2(r * r * PI5); if (s % 1) return b29_ao();
    return buoc(K[0] + ' hình thang có hai đáy ' + a + ' m và ' + c + ' m, chiều cao ' + h + ' m. ' + K[1] + ' bán kính ' + r + ' m.', [K[2] + ': ' + b(s) + ' m²', K[3] + ': ' + b(t) + ' m²', K[4] + ': ' + b(s - t) + ' m²'], '(' + a + ' + ' + c + ') × ' + h + ' : 2 = ' + s + '; ' + r + ' × ' + r + ' × 3,14 = ' + n(t) + '; ' + s + ' − ' + n(t) + ' = ' + n(r2(s - t)) + ' (m²).', { k: [a, c, h, r].join(), comma: 1 });
  }
  function b29_dung() {
    var a = rnd(3, 9) * 2, h = rnd(3, 9), c = rnd(3, 8), d = rnd(c + 2, 15), k = rnd(2, 6) * 2, r = rnd(3, 9), D, W;
    D = [['Tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm thì diện tích là ' + a * h / 2 + ' cm²', 0], ['Hình thang có hai đáy ' + d + ' cm; ' + c + ' cm và chiều cao ' + k + ' cm thì diện tích là ' + (c + d) * k / 2 + ' cm²', 1], ['Hình tròn có đường kính ' + 2 * r + ' cm thì chu vi là ' + n(r2(2 * r * PI5)) + ' cm', 2], ['Hình tròn có bán kính ' + r + ' cm thì diện tích là ' + n(r2(r * r * PI5)) + ' cm²', 3]];
    W = ['Tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm thì diện tích là ' + a * h + ' cm²', 'Hình thang có hai đáy ' + d + ' cm; ' + c + ' cm và chiều cao ' + k + ' cm thì diện tích là ' + (c + d) * k + ' cm²', 'Hình tròn có đường kính ' + 2 * r + ' cm thì chu vi là ' + n(r2(4 * r * PI5)) + ' cm', 'Hình tròn có bán kính ' + r + ' cm thì diện tích là ' + n(r2(2 * r * PI5)) + ' cm²'];
    var I = shuffle([0, 1, 2, 3]), GT = [a + ' × ' + h + ' : 2 = ' + a * h / 2 + ' (cm²)', '(' + d + ' + ' + c + ') × ' + k + ' : 2 = ' + (c + d) * k / 2 + ' (cm²)', 2 * r + ' × 3,14 = ' + n(r2(2 * r * PI5)) + ' (cm)', r + ' × ' + r + ' × 3,14 = ' + n(r2(r * r * PI5)) + ' (cm²)'], m = rnd(2, 3); if (r * r === 2 * r) return b29_dung();
    return nhieu('Chọn tất cả các câu đúng:', I.slice(0, m).map(function (i) { return D[i][0]; }), I.slice(m).map(function (i) { return W[i]; }), 'Tính lại từng câu: ' + GT.join('; ') + '.', { k: [a, h, c, d, k, r, I.join('')].join() });
  }
  function b29_cua() {
    var d = pick([6, 8, 10, 12, 14, 16, 20]), h = rnd(d < 12 ? 12 : 15, 25), s = d * h, t = r2(d * d / 8 * PI5), W = 90, H = Math.round(Math.max(70, Math.min(130, W * h / d)));
    return buoc('Khung cửa gồm một hình chữ nhật cao ' + n(h) + ' dm, rộng ' + n(d) + ' dm và một nửa hình tròn ở phía trên. Tính diện tích khung cửa.', ['Phần hình chữ nhật: ' + b(s) + ' dm²', 'Bán kính nửa hình tròn: ' + b(d / 2) + ' dm', 'Phần nửa hình tròn: ' + b(t) + ' dm²', 'Cả khung cửa: ' + b(s + t) + ' dm²'], n(d) + ' × ' + n(h) + ' = ' + n(s) + ' (dm²). Bán kính: ' + n(d) + ' : 2 = ' + n(r2(d / 2)) + ' (dm). ' + n(r2(d / 2)) + ' × ' + n(r2(d / 2)) + ' × 3,14 : 2 = ' + n(t) + ' (dm²). ' + n(s) + ' + ' + n(t) + ' = ' + n(r2(s + t)) + ' (dm²).', { v: '<svg viewBox="0 0 220 ' + (H + 78) + '" style="max-width:220px;width:60%;height:auto" role="img" aria-label="Khung cửa có nửa hình tròn ở trên"><path d="M45 ' + (H + 50) + 'V50A45 45 0 0 1 135 50V' + (H + 50) + 'Z" fill="#DCEBFF" stroke="#2F5DA8" stroke-width="2.5"/><path d="M45 50H135" stroke="#2F5DA8" stroke-width="1.6" stroke-dasharray="5 4"/><text x="90" y="' + (H + 70) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#1E2A44">' + n(d) + ' dm</text><text x="143" y="' + (H / 2 + 55) + '" font-size="15" font-weight="700" fill="#1E2A44">' + n(h) + ' dm</text></svg>', k: d + '|' + h, comma: 1 });
  }
  function b29_bang() {
    var x = rnd(3, 9) * 2, k = rnd(0, 1), s = x * x, a = rnd(4, 40), h = 2 * s / a, c = rnd(3, 12), d = 2 * x - c; if (!Number.isInteger(h) || h > 4 * a || a > 4 * h || d <= c) return b29_bang();
    return k ? buoc('Hình thang có chiều cao ' + x + ' cm, đáy bé ' + c + ' cm và có diện tích bằng diện tích hình vuông cạnh ' + x + ' cm. Tính đáy lớn.', ['Diện tích hình vuông: ' + b(s) + ' cm²', 'Tổng hai đáy: ' + b(c + d) + ' cm', 'Đáy lớn: ' + b(d) + ' cm'], x + ' × ' + x + ' = ' + s + ' (cm²). ' + s + ' × 2 : ' + x + ' = ' + (c + d) + ' (cm). ' + (c + d) + ' − ' + c + ' = ' + d + ' (cm).', { k: 'h' + x + '|' + c })
      : buoc('Hình tam giác có đáy ' + a + ' cm và có diện tích bằng diện tích hình vuông cạnh ' + x + ' cm. Tính chiều cao của tam giác.', ['Diện tích hình vuông: ' + b(s) + ' cm²', 'Chiều cao của tam giác: ' + b(h) + ' cm'], x + ' × ' + x + ' = ' + s + ' (cm²). ' + s + ' × 2 : ' + a + ' = ' + h + ' (cm).', { k: 't' + x + '|' + a });
  }
  onBai(29, [25, 26, 27, 28], [b29_tamGiacThang, b29_noi, b29_ao, b29_dung], [b29_soSanh, b29_tamGiacThang, b29_cua, b29_bang]);

  /* ---------- Bài 30 đến 35. Ôn tập học kì 1 ---------- */
  function b30_dien() {
    var x = tpk(10, 90, 3), p = String(x).split('.');
    return buoc('Điền vào ô trống về số <b>' + n(x) + '</b>:', ['Phần nguyên là ' + b(+p[0]) + ', chữ số hàng phần trăm là ' + b(+p[1][1]), 'Gồm ' + b(Math.round(x * 1000)) + ' phần nghìn', 'Làm tròn đến hàng phần trăm được ' + b(lt(x, 2))], n(x) + ' = ' + ps(Math.round(x * 1000), 1000) + '. ' + cl(ct13(x, 2)) + ', được ' + n(lt(x, 2)) + '.', { comma: 1 });
  }
  function b30_chonSo() {
    var a = rnd(3, 20), L = [[a + 0.45, 'bé hơn ' + n(a + 0.5) + ' và lớn hơn ' + n(a + 0.4)]], x = r2(a + 0.4 + rnd(1, 9) / 100);
    return nhieu('Số nào lớn hơn ' + n(r2(a + 0.4)) + ' và bé hơn ' + n(r2(a + 0.5)) + '?', lay(mang(1, 9), 3).map(function (k) { return n(r2(a + 0.4 + k / 100)); }), lay([a + 0.04, a + 0.54, a + 0.39, a + 0.05, a + 0.51], 3).map(function (v) { return n(r2(v)); }), 'Viết ' + n(r2(a + 0.4)) + ' = ' + a + ',40 và ' + n(r2(a + 0.5)) + ' = ' + a + ',50. Các số ở giữa là ' + a + ',41; ' + a + ',42; …; ' + a + ',49.');
  }
  onBai(30, [10, 11, 12, 13], [b30_dien, b30_chonSo], [b30_dien, b14_the, b14_doiLamTron]);

  function b31_bieuThuc() {
    var c = tpk(1, 5, 1), k = rnd(2, 5), q = tpk(1, 8, 1), a = r2(q * k + c), e = tpk(1, 4, 1), h = tpk(2, 9, 1);
    return bd('Tính giá trị biểu thức:', ['(' + n(a) + ' − ' + n(c) + ') : ' + k + ' + ' + n(e) + ' × ' + n(h), '= ' + b(q * k) + ' : ' + k + ' + ' + b(e * h), '= ' + b(q) + ' + ' + b(e * h) + ' = ' + b(q + e * h)], 'Trong ngoặc trước: ' + n(a) + ' − ' + n(c) + ' = ' + n(r2(q * k)) + '. Rồi nhân, chia: ' + n(r2(q * k)) + ' : ' + k + ' = ' + n(q) + '; ' + n(e) + ' × ' + n(h) + ' = ' + n(r2(e * h)) + '. Cuối cùng cộng.');
  }
  function b31_timX() {
    var x = tpk(1, 9, 1), a = tpk(1, 5, 1), c = tpk(1, 9, 1), t = r2(x * a);
    return bd('Tìm số thích hợp thay cho dấu ?:', ['? × ' + n(a) + ' + ' + n(c) + ' = ' + n(r2(t + c)), '? × ' + n(a) + ' = ' + b(t), '? = ' + b(x)], 'Bớt ' + n(c) + ' trước: ' + n(r2(t + c)) + ' − ' + n(c) + ' = ' + n(t) + '. Rồi chia: ' + n(t) + ' : ' + n(a) + ' = ' + n(x) + '.');
  }
  function b31_mua() {
    var p = pick([18.5, 21.5, 24.5, 32.5]), a = tpk(1, 4, 1), t = pick([100, 200]), m = r2(p * a); if (m >= t) return b31_mua();
    return buoc('Coi 1 nghìn đồng là 1 đơn vị. Bác Lan mua ' + n(a) + ' kg gạo nếp, giá ' + n(p) + ' nghìn đồng một ki-lô-gam, đưa cô bán hàng ' + t + ' nghìn đồng.', ['Tiền gạo: ' + b(m) + ' nghìn đồng', 'Tiền trả lại: ' + b(t - m) + ' nghìn đồng'], n(p) + ' × ' + n(a) + ' = ' + n(m) + '; ' + t + ' − ' + n(m) + ' = ' + n(r2(t - m)) + ' (nghìn đồng).', { comma: 1 });
  }
  onBai(31, [19, 20, 21, 22, 23], [b31_timX, b31_mua], [b31_bieuThuc, b31_mua, b24_xang]);

  function b32_nhanBiet() {
    var L = lay([['Hình tam giác tù', 'Có một góc lớn hơn 90°'], ['Hình thang', 'Có một cặp cạnh đối diện song song'], ['Hình tròn', 'Mọi điểm trên đường viền cách đều tâm'], ['Hình tam giác đều', 'Có ba cạnh bằng nhau'], ['Hình thang vuông', 'Có hai đáy và một cạnh bên tạo với đáy góc 90°'], ['Hình tam giác vuông', 'Có một góc 90°']], 4);
    return noi('Nối mỗi hình với đặc điểm của hình đó:', L, L.map(function (x) { return x[0] + ': ' + x[1].toLowerCase(); }).join('. ') + '.');
  }
  onBai(32, [25, 26, 27, 28], [b32_nhanBiet, b29_tamGiacThang], [b32_nhanBiet, b29_soSanh]);

  function b33_cungChuVi() {
    var a = rnd(6, 14), c = rnd(3, a - 1), s = a + c; if (s % 2) return b33_cungChuVi();
    return buoc('Hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm có cùng chu vi với một hình vuông.', ['Chu vi: ' + b(2 * s) + ' cm', 'Cạnh hình vuông: ' + b(s / 2) + ' cm', 'Diện tích hình vuông hơn diện tích hình chữ nhật ' + b(s * s / 4 - a * c) + ' cm²'], '(' + a + ' + ' + c + ') × 2 = ' + 2 * s + '; ' + 2 * s + ' : 4 = ' + s / 2 + '; ' + s / 2 + ' × ' + s / 2 + ' − ' + a + ' × ' + c + ' = ' + (s * s / 4 - a * c) + ' (cm²).');
  }
  function b33_boSung() {
    var c = tpk(4, 9, 1), a = r2(c + tpk(1, 5, 1)), g = pick([35, 42, 28, 50]);
    return buoc('Vườn hoa hình chữ nhật dài ' + n(a) + ' m, rộng ' + n(c) + ' m, được rào xung quanh, chừa cửa ra vào rộng 1,2 m.', ['Chu vi vườn: ' + b((a + c) * 2) + ' m', 'Chiều dài hàng rào: ' + b((a + c) * 2 - 1.2) + ' m', 'Diện tích vườn: ' + b(a * c) + ' m²'], '(' + n(a) + ' + ' + n(c) + ') × 2 = ' + n(r2((a + c) * 2)) + ' (m); trừ cửa: ' + n(r2((a + c) * 2)) + ' − 1,2 = ' + n(r2((a + c) * 2 - 1.2)) + ' (m); ' + n(a) + ' × ' + n(c) + ' = ' + n(r2(a * c)) + ' (m²).', { comma: 1 });
  }
  onBai(33, [8, 25, 26, 27], [b33_boSung, b21_dienTich], [b33_cungChuVi, b33_boSung, b29_soSanh]);

  function b34_xepHon() {
    var K = pick([['kg', 'tạ', 'tấn', 100, 1000], ['m', 'km', 'cm', 1000, 0.01], ['m²', 'ha', 'dm²', 10000, 0.01]]), a = rnd(2, 8), L = [[a * K[3], a + ' ' + K[1]], [a * K[3] * 1.5, S(a * K[3] * 1.5) + ' ' + K[0]], [a * K[3] * 0.5, S(a * K[3] * 0.5) + ' ' + K[0]], [a * K[3] * 1.2, n(r2(a * 1.2)) + ' ' + K[1]]].sort(function (x, y) { return x[0] - y[0]; });
    return xep('Xếp các số đo theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'Đổi ra ' + K[0] + ': ' + L.map(function (x) { return S(Math.round(x[0])); }).join(' < ') + ' (' + K[0] + ').');
  }
  function b34_xeTai() {
    var t = pick([2.5, 3.5, 1.5, 4.5]), g = pick([50, 25]), k = rnd(12, 28);
    return buoc('Xe tải chở được nhiều nhất ' + n(t) + ' tấn. Trên xe đã có ' + k + ' bao gạo, mỗi bao ' + g + ' kg.', ['Xe chở được nhiều nhất ' + b(t * 1000) + ' kg', 'Số gạo đã xếp: ' + b(k * g) + ' kg', 'Xếp thêm được nhiều nhất ' + b((t * 1000 - k * g) / g) + ' bao nữa'], n(t) + ' tấn = ' + S(t * 1000) + ' kg. ' + g + ' × ' + k + ' = ' + S(k * g) + ' (kg). (' + S(t * 1000) + ' − ' + S(k * g) + ') : ' + g + ' = ' + (t * 1000 - k * g) / g + ' (bao).');
  }
  onBai(34, [12, 15, 16, 17], [b34_xeTai, b18_doi], [b34_xepHon, b34_xeTai, b18_dungSai]);
  onBai(35, [2, 5, 11, 12, 16, 20, 21, 22, 25, 26, 27], [], []);

  /* ================= HỌC KÌ 2 ================= */
  function pt(x) { return n(r2(x)) + '%'; }
  function bpt(x) { return b(x) + '%'; }
  function sdd(L, t, h) { return V('sd', L, t || '', h || ''); }   /* sơ đồ đoạn thẳng */

  /* ---------- Bài 36. Tỉ số. Tỉ số phần trăm ---------- */
  function b36_tiSo() {
    var K = pick([['bạn nữ', 'bạn nam', 'Tổ Một', 'cả tổ'], ['bi xanh', 'bi đỏ', 'Hộp bi', 'cả hộp'], ['cây cam', 'cây bưởi', 'Khu vườn', 'cả vườn'], ['con gà', 'con vịt', 'Đàn gia cầm', 'cả đàn']]), a = rnd(3, 9), c = rnd(4, 11); if (gcd(a, c) > 1 || gcd(a, a + c) > 1) return b36_tiSo();
    return buoc(K[2] + ' có ' + a + ' ' + K[0] + ' và ' + c + ' ' + K[1] + '. Viết các tỉ số dưới dạng phân số:', ['Số ' + K[0] + ' và số ' + K[1] + ': ' + op(a, c), 'Số ' + K[1] + ' và số ' + K[0] + ': ' + op(c, a), 'Số ' + K[0] + ' và ' + K[3] + ': ' + op(a, a + c)], 'Tỉ số của a và b là a : b, viết là phân số có tử số a, mẫu số b. Nhắc tên nào trước thì viết số đó ở tử số. ' + cl(K[3]) + ' có ' + a + ' + ' + c + ' = ' + (a + c) + '.');
  }
  function b36_ps2pt() {
    var L = lay([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [3, 10], [7, 10], [7, 20], [9, 20], [11, 25], [13, 50], [6, 25], [27, 50]], 2);
    return buoc('Viết phân số dưới dạng tỉ số phần trăm:', L.map(function (x) { return ps(x[0], x[1]) + ' = ' + ot(x[0] * 100 / x[1], 100) + ' = ' + bpt(x[0] * 100 / x[1]); }), 'Đưa về phân số có mẫu số 100: ' + L.map(function (x) { return ps(x[0], x[1]) + ' = ' + ps(x[0] * 100 / x[1], 100) + ' = ' + pt(x[0] * 100 / x[1]); }).join('; ') + '.');
  }
  function b36_pt2ps() {
    var L = lay([20, 25, 40, 50, 60, 75, 80, 35, 45, 15, 12, 24, 36, 64, 5, 8], 2);
    return buoc('Viết tỉ số phần trăm dưới dạng phân số tối giản:', L.map(function (x) { var g = rg(x, 100); return x + '% = ' + ps(x, 100) + ' = ' + op(g[0], g[1]); }), 'Viết thành phân số có mẫu số 100 rồi rút gọn: ' + L.map(function (x) { return x + '% = ' + ps(x, 100) + ' = ' + kt(x, 100); }).join('; ') + '.');
  }
  function b36_tp() {
    var a = rnd(11, 98), c = rnd(2, 9), d = rnd(101, 180), e = rnd(11, 98); if (a % 10 === 0) a++;
    return bd('Viết số thích hợp:', [n(a / 100) + ' = ' + bpt(a) + ' ; &nbsp; ' + n(d / 100) + ' = ' + bpt(d), c + '% = ' + b(c / 100) + ' ; &nbsp; ' + e + '% = ' + b(e / 100)], 'Từ số thập phân sang phần trăm thì nhân với 100: ' + n(a / 100) + ' = ' + a + '%. Từ phần trăm sang số thập phân thì chia cho 100: ' + c + '% = ' + n(c / 100) + '.');
  }
  function b36_luoi() {
    var m = rnd(13, 88), R = mang(0, 9).map(function (r) { return mang(0, 9).map(function (c) { return r * 10 + c < m ? 'x' : '.'; }).join(''); }).join('/');
    return buoc('Hình vuông được chia thành 100 ô bằng nhau.', ['Đã tô màu ' + bpt(m) + ' hình vuông', 'Chưa tô màu ' + bpt(100 - m) + ' hình vuông'], 'Mỗi ô là 1% hình vuông. Có ' + m + ' ô đã tô: ' + ps(m, 100) + ' = ' + m + '%. Chưa tô: 100% − ' + m + '% = ' + (100 - m) + '%.', { v: V('o', R), k: m });
  }
  function b36_noi() {
    var L = lay([['1/2', '50%'], ['1/4', '25%'], ['3/4', '75%'], ['1/5', '20%'], ['2/5', '40%'], ['1/10', '10%'], ['3/10', '30%'], ['4/5', '80%'], ['1/20', '5%'], ['1/25', '4%']], 4);
    return noi('Nối mỗi phân số với tỉ số phần trăm bằng nó:', L, 'Đưa phân số về mẫu số 100. ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.', { big: true });
  }
  function b36_yNghia() {
    var K = pick([['học sinh của trường đi học bằng xe đạp', 'học sinh', 'đi học bằng xe đạp'], ['số cây trong vườn là cây xoài', 'cây', 'là cây xoài'], ['số sách trong thư viện là truyện', 'quyển sách', 'là truyện']]), p = pick([15, 25, 30, 35, 45, 60]), k = rnd(2, 6);
    return buoc(p + '% ' + K[0] + '.', ['Cứ 100 ' + K[1] + ' thì có ' + b(p) + ' ' + K[1] + ' ' + K[2], 'Có ' + k * 100 + ' ' + K[1] + ' thì có ' + b(p * k) + ' ' + K[1] + ' ' + K[2]], p + '% = ' + ps(p, 100) + ': cứ 100 phần thì có ' + p + ' phần. ' + k * 100 + ' gấp 100 là ' + k + ' lần nên có ' + p + ' × ' + k + ' = ' + p * k + '.');
  }
  function b36_ss() {
    var L = shuffle([['45%', '0,5', '<'], ['3/4', '70%', '>'], ['0,06', '6%', '='], ['1/5', '25%', '<'], ['120%', '1', '>'], ['2/5', '40%', '='], ['0,8', '8%', '>'], ['9%', '0,9', '<']]).slice(0, 3), f = function (x) { return x.indexOf('/') > 0 ? ps(x.split('/')[0], x.split('/')[1]) : x; };
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return f(x[0]) + ' {' + x[2] + '} ' + f(x[1]); }), 'Đổi tất cả ra phần trăm rồi so sánh, ví dụ ' + ps(3, 4) + ' = 75%; 0,5 = 50%; 0,06 = 6%.', { dau: '<=>' });
  }
  function b36_conLai() {
    var a = 5 * rnd(4, 9), c = 5 * rnd(3, 8), K = pick([['Vườn cây', 'cam', 'bưởi', 'chanh'], ['Thư viện', 'truyện', 'sách khoa học', 'báo'], ['Lễ hội hoa', 'hoa hồng', 'hoa cúc', 'hoa lan']]);
    return buoc(K[0] + ' có ' + a + '% là ' + K[1] + ', ' + c + '% là ' + K[2] + ', còn lại là ' + K[3] + '.', [cl(K[3]) + ' chiếm ' + bpt(100 - a - c), 'Số ' + K[1] + ' nhiều hơn số ' + K[3] + ' là ' + (a > 100 - a - c ? bpt(2 * a + c - 100) : bpt(0)) + ' cả ' + (K[0] === 'Vườn cây' ? 'vườn' : K[0] === 'Thư viện' ? 'thư viện' : 'lễ hội')].slice(0, a > 100 - a - c ? 2 : 1), 'Tất cả là 100%: 100% − ' + a + '% − ' + c + '% = ' + (100 - a - c) + '%.' + (a > 100 - a - c ? ' ' + a + '% − ' + (100 - a - c) + '% = ' + (2 * a + c - 100) + '%.' : ''));
  }
  function b36_xep() {
    var L = lay([['2/5', 40], ['0,45', 45], ['48%', 48], ['1/2', 50], ['0,55', 55], ['3/5', 60], ['62%', 62], ['0,7', 70], ['3/4', 75], ['8%', 8], ['0,09', 9], ['1/10', 10], ['4/5', 80]], 4).sort(function (x, y) { return x[1] - y[1]; });
    return xep('Xếp các số theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[0]; }), 'Đổi ra phần trăm: ' + L.map(function (x) { return x[0] + (x[0] === x[1] + '%' ? '' : ' = ' + x[1] + '%'); }).join('; ') + '.', { big: true });
  }
  function b36_phanChia() {
    var a = rnd(2, 5), c = rnd(a + 1, 9); if (gcd(a, c) > 1 || gcd(a, a + c) > 1 || gcd(c, a + c) > 1) return b36_phanChia();
    return buoc('Số bi xanh bằng ' + ps(a, c) + ' số bi đỏ. Hộp chỉ có hai loại bi đó.', ['Bi xanh ' + b(a) + ' phần, bi đỏ ' + b(c) + ' phần, cả hộp ' + b(a + c) + ' phần', 'Tỉ số của số bi xanh và số bi cả hộp là ' + op(a, a + c)], 'Coi số bi xanh là ' + a + ' phần bằng nhau thì số bi đỏ là ' + c + ' phần như thế, cả hộp ' + (a + c) + ' phần. Tỉ số cần tìm là ' + ps(a, a + c) + '.', { v: sdd('Bi xanh:' + a + ',Bi đỏ:' + c), k: a + '|' + c });
  }
  function b36_toThem() {
    var t = pick([[3, 4, 75], [2, 5, 40], [4, 5, 80], [1, 2, 50], [7, 10, 70]]), m = rnd(11, t[2] - 9), R = mang(0, 9).map(function (r) { return mang(0, 9).map(function (c) { return r * 10 + c < m ? 'x' : '.'; }).join(''); }).join('/');
    return buoc('Hình vuông có 100 ô bằng nhau, đã tô màu một số ô. Phải tô thêm bao nhiêu ô để được ' + ps(t[0], t[1]) + ' hình vuông?', [ps(t[0], t[1]) + ' hình vuông = ' + bpt(t[2]) + ' hình vuông, tức là ' + b(t[2]) + ' ô', 'Đã tô ' + b(m) + ' ô, phải tô thêm ' + b(t[2] - m) + ' ô'], ps(t[0], t[1]) + ' = ' + ps(t[2], 100) + ' = ' + t[2] + '%, tức là ' + t[2] + ' ô. ' + t[2] + ' − ' + m + ' = ' + (t[2] - m) + ' (ô).', { v: V('o', R), k: m + '|' + t[2] });
  }
  function b36_haiLop() {
    var K = pick([[20, 25], [20, 40], [25, 50], [40, 50]]), p = 5 * rnd(8, 16), q = p + pick([-10, -5, 5, 10]), a = K[0] * p / 100, c = K[1] * q / 100; if (!Number.isInteger(a) || !Number.isInteger(c)) return b36_haiLop();
    return buoc('Bạn A làm đúng ' + a + ' câu trong ' + K[0] + ' câu, bạn B làm đúng ' + c + ' câu trong ' + K[1] + ' câu.', ['Bạn A đúng ' + bpt(p) + ', bạn B đúng ' + bpt(q), 'So sánh: ' + b(p) + '% {' + (p < q ? '<' : '>') + '} ' + b(q) + '%'], ps(a, K[0]) + ' = ' + ps(p, 100) + ' = ' + p + '%; ' + ps(c, K[1]) + ' = ' + ps(q, 100) + ' = ' + q + '%. Vậy bạn ' + (p < q ? 'B' : 'A') + ' có tỉ lệ đúng cao hơn.', { dau: '<>' });
  }
  function b36_dung() {
    var a = rnd(2, 9);
    return nhieu('Chọn các câu đúng:', lay(['0,0' + a + ' = ' + a + '%', '0,' + a + ' = ' + a + '0%', '1,' + a + ' = 1' + a + '0%', '1 = 100%', '1/4 = 25%'], 3), lay(['0,' + a + ' = ' + a + '%', '0,0' + a + ' = ' + a + '0%', '1 = 10%', '1/4 = 40%', '1,' + a + ' = 1' + a + '%'], 3), 'Muốn đổi số thập phân ra phần trăm thì nhân với 100: 0,0' + a + ' = ' + a + '%; 0,' + a + ' = ' + a + '0%; 1 = 100%; ' + ps(1, 4) + ' = ' + ps(25, 100) + ' = 25%.');
  }
  them(36, [b36_tiSo, b36_ps2pt, b36_pt2ps, b36_tp, b36_luoi, b36_noi, b36_yNghia, b36_ss], [b36_conLai, b36_xep, b36_phanChia, b36_toThem, b36_haiLop, b36_dung, b36_ss]);

  /* ---------- Bài 37. Tỉ lệ bản đồ và ứng dụng ---------- */
  var TLBD = [100, 200, 500, 1000, 2000, 5000, 10000, 50000, 100000, 1000000];
  function b37_nghia() {
    var t = pick([1000, 2000, 5000, 10000, 50000]), t2 = pick([100000, 200000, 500000]);
    return buoc('Trên bản đồ, 1 cm ứng với bao nhiêu ngoài thực tế?', ['Tỉ lệ 1 : ' + S(t) + ': 1 cm ứng với ' + b(t) + ' cm = ' + b(t / 100) + ' m', 'Tỉ lệ 1 : ' + S(t2) + ': 1 cm ứng với ' + b(t2) + ' cm = ' + b(t2 / 100000) + ' km'], 'Tỉ lệ 1 : ' + S(t) + ' nghĩa là độ dài thật gấp ' + S(t) + ' lần độ dài trên bản đồ. 100 cm = 1 m; 100 000 cm = 1 km.');
  }
  function b37_that() {
    var t = pick([5000, 10000, 20000]), x = rnd(2, 15);
    return buoc('Trên bản đồ tỉ lệ 1 : ' + S(t) + ', quãng đường từ nhà đến trường dài ' + x + ' cm. Tính độ dài thật.', [x + ' × ' + S(t) + ' = ' + b(x * t) + ' (cm)', b(x * t) + ' cm = ' + b(x * t / 100) + ' m'], x + ' × ' + S(t) + ' = ' + S(x * t) + ' (cm) = ' + S(x * t / 100) + ' m.');
  }
  function b37_banDo() {
    var t = pick([100, 200, 500, 1000]), x = rnd(3, 12), m = x * t / 100, K = m >= 20 ? ['Sân trường', 'sân'] : m >= 12 ? ['Nhà đa năng', 'nhà'] : m >= 6 ? ['Phòng học', 'phòng'] : ['Phòng ngủ', 'phòng'];
    return buoc(K[0] + ' dài ' + m + ' m. Trên bản vẽ tỉ lệ 1 : ' + S(t) + ', chiều dài ' + K[1] + ' là bao nhiêu xăng-ti-mét?', ['Đổi: ' + m + ' m = ' + b(m * 100) + ' cm', 'Trên bản vẽ: ' + b(m * 100) + ' : ' + S(t) + ' = ' + b(x) + ' (cm)'], m + ' m = ' + S(m * 100) + ' cm. ' + S(m * 100) + ' : ' + S(t) + ' = ' + x + ' (cm).');
  }
  function b37_km() {
    var t = pick([100000, 200000, 500000, 1000000]), x = tpk(2, 9, 1);
    return sd('Trên bản đồ tỉ lệ 1 : ' + S(t) + ', khoảng cách giữa hai địa điểm là ' + n(x) + ' cm. Khoảng cách thật là bao nhiêu ki-lô-mét?', x * t / 100000, 'km', '1 cm trên bản đồ ứng với ' + S(t) + ' cm = ' + t / 100000 + ' km. ' + n(x) + ' × ' + t / 100000 + ' = ' + n(r2(x * t / 100000)) + ' (km).');
  }
  function b37_noi() {
    var L = lay([['1 : 100', '1 m'], ['1 : 500', '5 m'], ['1 : 1 000', '10 m'], ['1 : 2 000', '20 m'], ['1 : 10 000', '100 m'], ['1 : 100 000', '1 km'], ['1 : 500 000', '5 km'], ['1 : 1 000 000', '10 km']], 4);
    return noi('Nối mỗi tỉ lệ bản đồ với độ dài thật ứng với <b>1 cm</b> trên bản đồ:', L, L.map(function (x) { return 'Tỉ lệ ' + x[0] + ': 1 cm ứng với ' + x[1]; }).join('; ') + '.');
  }
  function b37_bang() {
    var t = pick([500, 1000, 2000]), a = rnd(2, 9), c = rnd(2, 12);
    return buoc('Bản đồ tỉ lệ 1 : ' + S(t) + '. Điền số thích hợp:', ['Trên bản đồ ' + a + ' cm, ngoài thực tế ' + b(a * t / 100) + ' m', 'Trên bản đồ ' + b(c) + ' cm, ngoài thực tế ' + c * t / 100 + ' m'], '1 cm trên bản đồ ứng với ' + t / 100 + ' m. ' + a + ' × ' + t / 100 + ' = ' + a * t / 100 + ' (m); ' + c * t / 100 + ' : ' + t / 100 + ' = ' + c + ' (cm).');
  }
  function b37_vuon() {
    var t = pick([200, 500, 1000]), a = rnd(4, 9), c = rnd(2, a - 1), A = a * t / 100, C = c * t / 100;
    return buoc('Trên bản vẽ tỉ lệ 1 : ' + S(t) + ', mảnh vườn hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm.', ['Chiều dài thật: ' + b(A) + ' m, chiều rộng thật: ' + b(C) + ' m', 'Chu vi thật: ' + b((A + C) * 2) + ' m'], a + ' × ' + S(t) + ' = ' + S(a * t) + ' (cm) = ' + A + ' m; ' + c + ' × ' + S(t) + ' = ' + S(c * t) + ' (cm) = ' + C + ' m. (' + A + ' + ' + C + ') × 2 = ' + (A + C) * 2 + ' (m).');
  }
  function b37_timTiLe() {
    var t = pick([500, 1000, 2000, 5000, 10000, 50000]), x = rnd(2, 9), m = x * t / 100, km = m >= 1000 && m % 100 === 0;
    return buoc('Quãng đường thật dài ' + (km ? n(m / 1000) + ' km' : S(m) + ' m') + ', trên bản đồ đo được ' + x + ' cm. Bản đồ vẽ theo tỉ lệ nào?', ['Đổi: ' + (km ? n(m / 1000) + ' km' : S(m) + ' m') + ' = ' + b(m * 100) + ' cm', 'Tỉ lệ bản đồ là 1 : ' + b(t)], S(m * 100) + ' : ' + x + ' = ' + S(t) + ', tức là 1 cm trên bản đồ ứng với ' + S(t) + ' cm ngoài thực tế. Tỉ lệ 1 : ' + S(t) + '.');
  }
  function b37_dienTich() {
    var t = pick([100, 200, 500, 1000]), a = rnd(3, 8), A = a * t / 100;
    return buoc('Trên bản vẽ tỉ lệ 1 : ' + S(t) + ', sân chơi hình vuông có cạnh ' + a + ' cm. Tính diện tích thật của sân.', ['Cạnh thật: ' + b(A) + ' m', 'Diện tích thật: ' + b(A * A) + ' m²'], 'Tính cạnh thật trước: ' + a + ' × ' + S(t) + ' = ' + S(a * t) + ' (cm) = ' + A + ' m. ' + A + ' × ' + A + ' = ' + S(A * A) + ' (m²). Không được lấy diện tích trên bản vẽ nhân với ' + S(t) + '.');
  }
  function b37_haiBanDo() {
    var K = pick([[1000, 2000], [1000, 500], [5000, 10000], [2000, 500], [50000, 100000], [10000, 50000]]), x = rnd(2, 6) * 10, y = x * K[0] / K[1]; if (!Number.isInteger(y) || y > 90) return b37_haiBanDo();
    return buoc('Con đường dài ' + x + ' cm trên bản đồ tỉ lệ 1 : ' + S(K[0]) + '. Trên bản đồ tỉ lệ 1 : ' + S(K[1]) + ', con đường đó dài bao nhiêu?', ['Độ dài thật: ' + b(x * K[0] / 100) + ' m', 'Trên bản đồ thứ hai: ' + b(y) + ' cm'], x + ' × ' + S(K[0]) + ' = ' + S(x * K[0]) + ' (cm) = ' + S(x * K[0] / 100) + ' m. ' + S(x * K[0]) + ' : ' + S(K[1]) + ' = ' + y + ' (cm).');
  }
  function b37_xep() {
    var L = lay(TLBD, 4).sort(function (x, y) { return y - x; });
    return xep('Cùng một con đường được vẽ trên bốn bản đồ có tỉ lệ khác nhau. Xếp các tỉ lệ để độ dài con đường trên bản đồ <b>từ ngắn đến dài</b>:', L.map(function (t) { return '1 : ' + S(t); }), 'Số bị thu nhỏ càng nhiều lần thì con đường vẽ càng ngắn. Tỉ lệ 1 : ' + S(L[0]) + ' thu nhỏ nhiều nhất nên ngắn nhất.');
  }
  function b37_sai() {
    var t = pick([2000, 5000, 10000]), x = rnd(3, 9), nm = pick(NM), m = x * t / 100;
    return chon('Bản đồ tỉ lệ 1 : ' + S(t) + ', đoạn đường dài ' + x + ' cm. ' + nm + ' nói đoạn đường thật dài ' + S(x * t) + ' m. Kết quả đúng là:', S(m) + ' m', pick([[S(m * 10) + ' m', n(m / 10) + ' m', S(x * t) + ' km'], [S(m * 10) + ' m', S(m) + ' km', S(x * t) + ' km'], [n(m / 10) + ' m', n(m / 100) + ' m', S(m * 10) + ' m']]), x + ' × ' + S(t) + ' = ' + S(x * t) + ' là số <b>xăng-ti-mét</b>. Đổi ra mét phải chia cho 100: ' + S(m) + ' m.', { l: 'sym' });
  }
  function b37_doanDuong() {
    var t = pick([10000, 20000, 50000]), L = [rnd(2, 6), rnd(2, 6), rnd(2, 6)], s = tong(L), km = s * t / 100000;
    return buoc('Trên bản đồ tỉ lệ 1 : ' + S(t) + ', đường từ nhà đến hồ gồm ba đoạn dài ' + L.join(' cm; ') + ' cm.', ['Trên bản đồ, cả đường dài ' + b(s) + ' cm', 'Độ dài thật: ' + b(s * t) + ' cm = ' + b(km) + ' km'], L.join(' + ') + ' = ' + s + ' (cm). ' + s + ' × ' + S(t) + ' = ' + S(s * t) + ' (cm) = ' + n(km) + ' km.');
  }
  them(37, [b37_nghia, b37_that, b37_banDo, b37_km, b37_noi, b37_bang, b37_vuon], [b37_timTiLe, b37_dienTich, b37_haiBanDo, b37_xep, b37_sai, b37_doanDuong, b37_vuon]);

  /* ---------- Bài 38. Tìm hai số khi biết tổng và tỉ số ---------- */
  function ha(x) { return x.charAt(0).toLowerCase() + x.slice(1); }
  var TT38 = [['Lớp 5A', 'Lớp 5B', 'trồng được', 'cây', 'Số cây lớp 5A trồng', 'số cây lớp 5B trồng'], ['Thùng bé', 'Thùng to', 'chứa', 'lít dầu', 'Số dầu ở thùng bé', 'số dầu ở thùng to'], ['Ngày đầu', 'Ngày sau', 'bán được', 'kg gạo', 'Số gạo bán ngày đầu', 'số gạo bán ngày sau'], ['Đàn vịt', 'Đàn gà', 'có', 'con', 'Số vịt', 'số gà']];
  function cap38() { return pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [3, 5], [2, 7], [3, 7], [4, 5], [5, 7]]); }
  function b38_soDo() {
    var K = pick(TT38), c = cap38(), u = rnd(3, 25), t = (c[0] + c[1]) * u, d = K[3].split(' ')[0];
    return buoc(K[0] + ' và ' + ha(K[1]) + ' ' + K[2] + ' tất cả ' + t + ' ' + K[3] + '. ' + K[4] + ' bằng ' + ps(c[0], c[1]) + ' ' + K[5] + '.', ['Tổng số phần bằng nhau: ' + b(c[0]) + ' + ' + b(c[1]) + ' = ' + b(c[0] + c[1]) + ' (phần)', K[0] + ': ' + t + ' : ' + b(c[0] + c[1]) + ' × ' + b(c[0]) + ' = ' + b(u * c[0]) + ' (' + d + ')', K[1] + ': ' + b(u * c[1]) + ' ' + d], 'Giá trị một phần: ' + t + ' : ' + (c[0] + c[1]) + ' = ' + u + '. ' + K[0] + ': ' + u + ' × ' + c[0] + ' = ' + u * c[0] + '; ' + ha(K[1]) + ': ' + u + ' × ' + c[1] + ' = ' + u * c[1] + ' (' + d + ').', { v: sdd(K[0] + ':' + c[0] + ',' + K[1] + ':' + c[1], t + ' ' + d), k: t + '|' + c });
  }
  function b38_so() {
    var c = cap38(), u = rnd(4, 40), k = c[0] === 1;
    return buoc('Hai số có tổng là ' + (c[0] + c[1]) * u + (k ? ', số lớn gấp ' + c[1] + ' lần số bé.' : ', tỉ số của hai số là ' + ps(c[0], c[1]) + '.'), ['Tổng số phần bằng nhau: ' + b(c[0] + c[1]), 'Số bé: ' + b(c[0] * u), 'Số lớn: ' + b(c[1] * u)], (c[0] + c[1]) * u + ' : ' + (c[0] + c[1]) + ' = ' + u + '. Số bé: ' + u + ' × ' + c[0] + ' = ' + c[0] * u + '. Số lớn: ' + u + ' × ' + c[1] + ' = ' + c[1] * u + '.', { v: sdd('Số bé:' + c[0] + ',Số lớn:' + c[1], String((c[0] + c[1]) * u)), k: u + '|' + c });
  }
  function b38_tuoi() {
    var c = pick([[1, 4], [1, 5], [2, 7], [1, 3], [3, 11], [2, 9]]), u = rnd(c[0] === 1 ? 7 : 3, c[0] === 1 ? 11 : 5), t = (c[0] + c[1]) * u, N = pick(['bố', 'mẹ']); if (c[1] * u < 26 || c[1] * u > 50) return b38_tuoi();
    return buoc('Tổng số tuổi của ' + N + ' và con là ' + t + ' tuổi. Tuổi con bằng ' + ps(c[0], c[1]) + ' tuổi ' + N + '.', ['Tuổi con: ' + b(c[0] * u) + ' tuổi', 'Tuổi ' + N + ': ' + b(c[1] * u) + ' tuổi'], 'Tổng số phần: ' + c[0] + ' + ' + c[1] + ' = ' + (c[0] + c[1]) + '. Một phần: ' + t + ' : ' + (c[0] + c[1]) + ' = ' + u + '. Tuổi con: ' + u + ' × ' + c[0] + ' = ' + c[0] * u + '. Tuổi ' + N + ': ' + u + ' × ' + c[1] + ' = ' + c[1] * u + '.');
  }
  function b38_chuVi() {
    var c = pick([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5]]), u = rnd(2, 12), a = c[1] * u, r = c[0] * u;
    return buoc('Hình chữ nhật có <b>chu vi</b> ' + (a + r) * 2 + ' m, chiều rộng bằng ' + ps(c[0], c[1]) + ' chiều dài.', ['Nửa chu vi: ' + b(a + r) + ' m', 'Chiều rộng: ' + b(r) + ' m, chiều dài: ' + b(a) + ' m', 'Diện tích: ' + b(a * r) + ' m²'], 'Tổng của chiều dài và chiều rộng là nửa chu vi: ' + (a + r) * 2 + ' : 2 = ' + (a + r) + ' (m). Một phần: ' + (a + r) + ' : ' + (c[0] + c[1]) + ' = ' + u + ' (m). Diện tích: ' + a + ' × ' + r + ' = ' + S(a * r) + ' (m²).');
  }
  function b38_gap() {
    var k = rnd(2, 6), u = rnd(8, 45), K = pick([['Cửa hàng nhập táo và cam', 'kg', 'Số táo', 'số cam'], ['Trong hồ có cá vàng và cá đen', 'con', 'Số cá vàng', 'số cá đen'], ['Thư viện mua truyện và báo', 'quyển', 'Số truyện', 'số báo']]);
    return buoc(K[0] + ', tất cả ' + (k + 1) * u + ' ' + K[1] + '. ' + K[2] + ' gấp ' + k + ' lần ' + K[3] + '.', [cl(K[3]) + ': ' + (k + 1) * u + ' : ' + b(k + 1) + ' = ' + b(u) + ' (' + K[1] + ')', K[2] + ': ' + b(k * u) + ' ' + K[1]], 'Coi ' + K[3] + ' là 1 phần thì ' + ha(K[2]) + ' là ' + k + ' phần, tổng ' + (k + 1) + ' phần: ' + (k + 1) * u + ' : ' + (k + 1) + ' = ' + u + '; ' + u + ' × ' + k + ' = ' + k * u + ' (' + K[1] + ').');
  }
  function b38_chonSoDo() {
    var c = pick([[2, 3], [2, 5], [3, 4], [3, 5]]), u = rnd(5, 20), t = (c[0] + c[1]) * u;
    return chon('Hai số có tổng là ' + t + ', số thứ nhất bằng ' + ps(c[0], c[1]) + ' số thứ hai. Phép tính nào tìm đúng <b>giá trị một phần</b>?', t + ' : ' + (c[0] + c[1]), [t + ' : ' + c[1], t + ' : ' + c[0], t + ' × ' + (c[0] + c[1])], 'Tổng số phần bằng nhau: ' + c[0] + ' + ' + c[1] + ' = ' + (c[0] + c[1]) + ' nên một phần là ' + t + ' : ' + (c[0] + c[1]) + ' = ' + u + '.', { l: 'sym' });
  }
  function b38_tp() {
    var c = pick([[1, 2], [2, 3], [1, 3], [1, 4]]), u = tpk(1, 5, 1);
    return buoc('Hai đoạn dây dài tất cả ' + n(r2((c[0] + c[1]) * u)) + ' m. Đoạn ngắn bằng ' + ps(c[0], c[1]) + ' đoạn dài.', ['Giá trị một phần: ' + b(u) + ' m', 'Đoạn ngắn: ' + b(c[0] * u) + ' m, đoạn dài: ' + b(c[1] * u) + ' m'], n(r2((c[0] + c[1]) * u)) + ' : ' + (c[0] + c[1]) + ' = ' + n(u) + ' (m). Đoạn ngắn: ' + n(u) + ' × ' + c[0] + ' = ' + n(r2(c[0] * u)) + ' (m); đoạn dài: ' + n(u) + ' × ' + c[1] + ' = ' + n(r2(c[1] * u)) + ' (m).', { comma: 1 });
  }
  function b38_trungBinh() {
    var c = cap38(), u = rnd(4, 20), t = (c[0] + c[1]) * u; if (t % 2) return b38_trungBinh();
    return buoc('<b>Trung bình cộng</b> của hai số là ' + t / 2 + ', số bé bằng ' + ps(c[0], c[1]) + ' số lớn.', ['Tổng hai số: ' + b(t), 'Số bé: ' + b(c[0] * u), 'Số lớn: ' + b(c[1] * u)], 'Tổng: ' + t / 2 + ' × 2 = ' + t + '. Một phần: ' + t + ' : ' + (c[0] + c[1]) + ' = ' + u + '. Số bé: ' + c[0] * u + '; số lớn: ' + c[1] * u + '.');
  }
  function b38_anTiSo() {
    var a = rnd(2, 5), c = rnd(a + 1, 7), u = rnd(3, 15); if (gcd(a, c) > 1) return b38_anTiSo();
    return buoc('Hai kho có tất cả ' + (a + c) * u + ' tấn thóc. ' + ps(1, a) + ' số thóc kho A bằng ' + ps(1, c) + ' số thóc kho B.', ['Kho A có ' + b(a) + ' phần, kho B có ' + b(c) + ' phần như thế', 'Kho A có ' + b(a * u) + ' tấn, kho B có ' + b(c * u) + ' tấn'], ps(1, a) + ' kho A bằng ' + ps(1, c) + ' kho B, nghĩa là chia kho A thành ' + a + ' phần, kho B thành ' + c + ' phần thì các phần bằng nhau. Một phần: ' + (a + c) * u + ' : ' + (a + c) + ' = ' + u + ' (tấn).');
  }
  function b38_baSo() {
    var c = [1, rnd(2, 3), rnd(4, 5)], u = rnd(5, 20), N = sample(NM, 3), t = tong(c) * u;
    return buoc('Ba bạn góp được ' + t + ' quyển vở. Số vở của ' + N[1] + ' gấp ' + c[1] + ' lần số vở của ' + N[0] + ', số vở của ' + N[2] + ' gấp ' + c[2] + ' lần số vở của ' + N[0] + '.', ['Tổng số phần: ' + b(tong(c)), N[0] + ': ' + b(u) + ' quyển; ' + N[1] + ': ' + b(c[1] * u) + ' quyển; ' + N[2] + ': ' + b(c[2] * u) + ' quyển'], 'Coi số vở của ' + N[0] + ' là 1 phần: 1 + ' + c[1] + ' + ' + c[2] + ' = ' + tong(c) + ' (phần). ' + t + ' : ' + tong(c) + ' = ' + u + ' (quyển).', { v: sdd(N.map(function (x, i) { return x + ':' + c[i]; }).join(','), t + ' quyển'), k: t + N.join() });
  }
  function b38_chuyen() {
    var c = pick([[1, 2], [2, 3], [1, 3], [3, 5]]), u = rnd(5, 12), m = rnd(2, 9), a = c[0] * u + m, d = c[1] * u - m;
    return buoc('Hai ngăn có tất cả ' + (c[0] + c[1]) * u + ' quyển sách. Nếu chuyển ' + m + ' quyển từ ngăn trên xuống ngăn dưới thì số sách ngăn trên bằng ' + ps(c[0], c[1]) + ' số sách ngăn dưới.', ['Sau khi chuyển, ngăn trên có ' + b(c[0] * u) + ' quyển', 'Lúc đầu, ngăn trên có ' + b(a) + ' quyển, ngăn dưới có ' + b(d) + ' quyển'], 'Chuyển sách thì tổng không đổi: ' + (c[0] + c[1]) * u + ' : ' + (c[0] + c[1]) + ' × ' + c[0] + ' = ' + c[0] * u + '. Lúc đầu ngăn trên: ' + c[0] * u + ' + ' + m + ' = ' + a + '; ngăn dưới: ' + (c[0] + c[1]) * u + ' − ' + a + ' = ' + d + ' (quyển).');
  }
  them(38, [b38_soDo, b38_so, b38_tuoi, b38_chuVi, b38_gap, b38_chonSoDo, b38_tp], [b38_trungBinh, b38_anTiSo, b38_baSo, b38_chuyen, b38_chuVi, b38_tp, b38_soDo]);

  /* ---------- Bài 39. Tìm hai số khi biết hiệu và tỉ số ---------- */
  function b39_soDo() {
    var K = pick(TT38), c = cap38(), u = rnd(3, 25), h = (c[1] - c[0]) * u, d = K[3].split(' ')[0];
    return buoc(K[0] + ' ' + K[2] + ' ít hơn ' + ha(K[1]) + ' ' + h + ' ' + K[3] + '. ' + K[4] + ' bằng ' + ps(c[0], c[1]) + ' ' + K[5] + '.', ['Hiệu số phần bằng nhau: ' + b(c[1]) + ' − ' + b(c[0]) + ' = ' + b(c[1] - c[0]) + ' (phần)', K[0] + ': ' + b(c[0] * u) + ' ' + d, K[1] + ': ' + b(c[1] * u) + ' ' + d], 'Giá trị một phần: ' + h + ' : ' + (c[1] - c[0]) + ' = ' + u + '. ' + K[0] + ': ' + u + ' × ' + c[0] + ' = ' + c[0] * u + '; ' + ha(K[1]) + ': ' + u + ' × ' + c[1] + ' = ' + c[1] * u + ' (' + d + ').', { v: sdd(K[0] + ':' + c[0] + ',' + K[1] + ':' + c[1], '', h + ' ' + d), k: h + '|' + c });
  }
  function b39_so() {
    var c = cap38(), u = rnd(4, 40), k = c[0] === 1;
    return buoc('Hai số có hiệu là ' + (c[1] - c[0]) * u + (k ? ', số lớn gấp ' + c[1] + ' lần số bé.' : ', tỉ số của số bé và số lớn là ' + ps(c[0], c[1]) + '.'), ['Hiệu số phần bằng nhau: ' + b(c[1] - c[0]), 'Số bé: ' + b(c[0] * u), 'Số lớn: ' + b(c[1] * u)], (c[1] - c[0]) * u + ' : ' + (c[1] - c[0]) + ' = ' + u + '. Số bé: ' + u + ' × ' + c[0] + ' = ' + c[0] * u + '. Số lớn: ' + u + ' × ' + c[1] + ' = ' + c[1] * u + '.', { v: sdd('Số bé:' + c[0] + ',Số lớn:' + c[1], '', String((c[1] - c[0]) * u)), k: u + '|' + c });
  }
  function b39_tuoi() {
    var c = pick([[1, 4], [1, 5], [2, 7], [1, 3], [2, 9]]), u = rnd(c[0] === 1 ? 6 : 3, c[0] === 1 ? 11 : 5), N = pick(['Bố', 'Mẹ']), h = (c[1] - c[0]) * u; if (h < 22 || h > 38) return b39_tuoi();
    return buoc(N + ' hơn con ' + h + ' tuổi. Tuổi con bằng ' + ps(c[0], c[1]) + ' tuổi ' + N.toLowerCase() + '.', ['Tuổi con: ' + b(c[0] * u) + ' tuổi', 'Tuổi ' + N.toLowerCase() + ': ' + b(c[1] * u) + ' tuổi'], 'Hiệu số phần: ' + c[1] + ' − ' + c[0] + ' = ' + (c[1] - c[0]) + '. Một phần: ' + h + ' : ' + (c[1] - c[0]) + ' = ' + u + '. Tuổi con: ' + c[0] * u + '. Tuổi ' + N.toLowerCase() + ': ' + c[0] * u + ' + ' + h + ' = ' + c[1] * u + '.');
  }
  function b39_hcn() {
    var c = pick([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5]]), u = rnd(3, 14), a = c[1] * u, r = c[0] * u;
    return buoc('Hình chữ nhật có chiều dài hơn chiều rộng ' + (a - r) + ' m, chiều rộng bằng ' + ps(c[0], c[1]) + ' chiều dài.', ['Chiều rộng: ' + b(r) + ' m, chiều dài: ' + b(a) + ' m', 'Chu vi: ' + b((a + r) * 2) + ' m'], 'Một phần: ' + (a - r) + ' : ' + (c[1] - c[0]) + ' = ' + u + ' (m). Chiều rộng: ' + r + ' m; chiều dài: ' + a + ' m. Chu vi: (' + a + ' + ' + r + ') × 2 = ' + (a + r) * 2 + ' (m).');
  }
  function b39_phanBiet() {
    var c = pick([[2, 5], [1, 4], [3, 5], [2, 7]]), u = rnd(5, 15), h = Math.random() < 0.5, v = (h ? c[1] - c[0] : c[1] + c[0]) * u;
    return chon('Hai số có ' + (h ? 'hiệu' : 'tổng') + ' là ' + v + ', số bé bằng ' + ps(c[0], c[1]) + ' số lớn. Giá trị một phần là:', String(u), uniq([n(r2(v / (h ? c[1] + c[0] : c[1] - c[0]))), n(r2(v / c[1])), n(r2(v / c[0]))]).filter(function (x) { return x !== String(u) && x.length < 6; }).concat([String(u + 2), String(u * 2)]).slice(0, 3), 'Biết ' + (h ? 'hiệu thì chia cho <b>hiệu</b>' : 'tổng thì chia cho <b>tổng</b>') + ' số phần: ' + v + ' : ' + (h ? c[1] - c[0] : c[1] + c[0]) + ' = ' + u + '.', { l: 'sym' });
  }
  function b39_tp() {
    var c = pick([[1, 2], [2, 3], [1, 3], [1, 4], [3, 5]]), u = tpk(1, 5, 1);
    return buoc('Túi to nặng hơn túi nhỏ ' + n(r2((c[1] - c[0]) * u)) + ' kg. Túi nhỏ nặng bằng ' + ps(c[0], c[1]) + ' túi to.', ['Giá trị một phần: ' + b(u) + ' kg', 'Túi nhỏ: ' + b(c[0] * u) + ' kg, túi to: ' + b(c[1] * u) + ' kg'], n(r2((c[1] - c[0]) * u)) + ' : ' + (c[1] - c[0]) + ' = ' + n(u) + ' (kg). Túi nhỏ: ' + n(r2(c[0] * u)) + ' kg; túi to: ' + n(r2(c[1] * u)) + ' kg.', { comma: 1 });
  }
  function b39_tuoiSau() {
    var con = rnd(4, 10), h = rnd(22, 30), k = pick([2, 3, 4]), s = h / (k - 1); if (!Number.isInteger(s) || s <= con) return b39_tuoiSau();
    return buoc('Hiện nay con ' + con + ' tuổi, mẹ ' + (con + h) + ' tuổi. Sau mấy năm nữa tuổi mẹ gấp ' + k + ' lần tuổi con?', ['Mẹ luôn hơn con ' + b(h) + ' tuổi', 'Khi đó tuổi con là ' + b(s) + ' tuổi', 'Sau ' + b(s - con) + ' năm nữa'], 'Hiệu số tuổi không đổi: ' + (con + h) + ' − ' + con + ' = ' + h + '. Khi mẹ gấp ' + k + ' lần con, hiệu số phần là ' + (k - 1) + ': ' + h + ' : ' + (k - 1) + ' = ' + s + ' (tuổi). ' + s + ' − ' + con + ' = ' + (s - con) + ' (năm).');
  }
  function b39_them() {
    var c = pick([[1, 2], [2, 3], [3, 4], [2, 5]]), u = rnd(4, 15), h = (c[1] - c[0]) * u, m = rnd(3, 9); if (c[0] * u - m < 3) return b39_them();
    return buoc('Lan có nhiều hơn Mai ' + h + ' nhãn vở. Nếu mỗi bạn được cho thêm ' + m + ' nhãn vở thì số nhãn vở của Mai bằng ' + ps(c[0], c[1]) + ' số nhãn vở của Lan.', ['Sau khi được cho thêm, Lan vẫn hơn Mai ' + b(h) + ' nhãn vở', 'Khi đó Mai có ' + b(c[0] * u) + ' nhãn vở', 'Lúc đầu Mai có ' + b(c[0] * u - m) + ' nhãn vở'], 'Hai bạn cùng thêm ' + m + ' nên hiệu không đổi. Một phần: ' + h + ' : ' + (c[1] - c[0]) + ' = ' + u + '. Mai khi đó: ' + u + ' × ' + c[0] + ' = ' + c[0] * u + '; lúc đầu: ' + c[0] * u + ' − ' + m + ' = ' + (c[0] * u - m) + '.');
  }
  function b39_anTiSo() {
    var a = rnd(2, 5), c = rnd(a + 1, 7), u = rnd(3, 15); if (gcd(a, c) > 1) return b39_anTiSo();
    return buoc('Kho B nhiều hơn kho A ' + (c - a) * u + ' tấn thóc. ' + ps(1, a) + ' số thóc kho A bằng ' + ps(1, c) + ' số thóc kho B.', ['Kho A có ' + b(a) + ' phần, kho B có ' + b(c) + ' phần như thế', 'Kho A có ' + b(a * u) + ' tấn, kho B có ' + b(c * u) + ' tấn'], 'Các phần bằng nhau nên hiệu số phần là ' + c + ' − ' + a + ' = ' + (c - a) + '. Một phần: ' + (c - a) * u + ' : ' + (c - a) + ' = ' + u + ' (tấn).');
  }
  function b39_gap() {
    var k = rnd(3, 7), u = rnd(6, 35), h = (k - 1) * u, K = pick([['Trong vườn có cây cam và cây bưởi', 'cây', 'Số cây cam', 'số cây bưởi'], ['Cửa hàng có gạo tẻ và gạo nếp', 'kg', 'Khối lượng gạo tẻ', 'khối lượng gạo nếp'], ['Một trại nuôi gà và vịt', 'con', 'Số gà', 'số vịt'], ['Tủ sách có truyện và từ điển', 'quyển', 'Số truyện', 'số từ điển']]);
    return buoc(K[0] + '. ' + K[2] + ' gấp ' + k + ' lần ' + K[3] + ' và nhiều hơn ' + h + ' ' + K[1] + '.', [cl(K[3]) + ': ' + h + ' : ' + b(k - 1) + ' = ' + b(u) + ' (' + K[1] + ')', K[2] + ': ' + b(k * u) + ' ' + K[1]], 'Coi ' + K[3] + ' là 1 phần thì ' + ha(K[2]) + ' là ' + k + ' phần, hiệu số phần là ' + (k - 1) + ': ' + h + ' : ' + (k - 1) + ' = ' + u + '; ' + u + ' × ' + k + ' = ' + k * u + ' (' + K[1] + ').');
  }
  them(39, [b39_soDo, b39_so, b39_tuoi, b39_hcn, b39_phanBiet, b39_tp, b39_gap], [b39_tuoiSau, b39_them, b39_anTiSo, b39_hcn, b39_phanBiet, b39_tp, b39_soDo]);

  /* ---------- Bài 40. Tìm tỉ số phần trăm của hai số ---------- */
  function cpt(ds, ps0) { var a = pick(ds), p = pick(ps0 || [5, 10, 12.5, 15, 20, 25, 30, 35, 37.5, 40, 45, 60, 62.5, 65, 75, 80, 85, 90]), x = r2(a * p / 100); return Number.isInteger(x) && x > 0 ? { a: a, p: p, x: x } : cpt(ds, ps0); }   /* x bằng p% của a */
  function b40_buoc() {
    var t = cpt([8, 16, 20, 24, 25, 32, 40, 48, 50, 60, 80, 120, 200]);
    return buoc('Tìm tỉ số phần trăm của ' + t.x + ' và ' + t.a + ':', [t.x + ' : ' + t.a + ' = ' + b(t.p / 100), b(t.p / 100) + ' = ' + bpt(t.p)], 'Chia ' + t.x + ' cho ' + t.a + ' được ' + n(t.p / 100) + '. Nhân thương đó với 100 rồi viết thêm kí hiệu %: ' + pt(t.p) + '.', { comma: 1 });
  }
  function b40_bt() {
    var K = pick([['Lớp 5A có %a học sinh, trong đó có %x bạn nữ.', 'Số bạn nữ chiếm bao nhiêu phần trăm số học sinh cả lớp?', [25, 30, 32, 35, 40, 48]], ['Vườn nhà bác Tư có %a cây, trong đó có %x cây cam.', 'Số cây cam chiếm bao nhiêu phần trăm số cây trong vườn?', [40, 60, 80, 120, 200]], ['Đội bóng rổ đấu %a trận, thắng %x trận.', 'Số trận thắng chiếm bao nhiêu phần trăm số trận đã đấu?', [16, 20, 24, 25, 40]], ['Gieo %a hạt đậu thì có %x hạt nảy mầm.', 'Số hạt nảy mầm chiếm bao nhiêu phần trăm số hạt đã gieo?', [40, 50, 80, 120, 200]]]), t = cpt(K[2], [40, 45, 50, 55, 60, 62.5, 65, 70, 75, 80, 85, 90, 95]);
    return sd(K[0].replace('%a', t.a).replace('%x', t.x) + ' ' + K[1], t.p, '%', t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '.');
  }
  function b40_tp() {
    var p = pick([20, 25, 40, 50, 60, 75, 80, 120, 150]), a = tpk(2, 9, 1), x = r2(a * p / 100);
    return buoc('Tìm tỉ số phần trăm của ' + n(x) + ' và ' + n(a) + ':', [n(x) + ' : ' + n(a) + ' = ' + b(p / 100) + ' = ' + bpt(p)], 'Chia như chia số thập phân: ' + n(x) + ' : ' + n(a) + ' = ' + n(p / 100) + '. Nhân với 100: ' + p + '%.', { comma: 1 });
  }
  function b40_haiPhan() {
    var t = cpt([20, 25, 30, 40, 50, 60, 80], [30, 35, 40, 45, 60, 65, 70, 75, 80]), K = pick([['Hộp có', 'viên bi, gồm bi xanh và bi đỏ', 'bi xanh', 'bi đỏ', 'cả hộp'], ['Đàn gia cầm có', 'con, gồm gà và vịt', 'gà', 'vịt', 'cả đàn'], ['Tủ sách có', 'quyển, gồm truyện và sách khoa học', 'truyện', 'sách khoa học', 'cả tủ']]);
    return buoc(K[0] + ' ' + t.a + ' ' + K[1] + ', trong đó có ' + t.x + ' ' + K[2] + '.', ['Số ' + K[2] + ' chiếm ' + bpt(t.p) + ' ' + K[4], 'Số ' + K[3] + ' chiếm ' + bpt(100 - t.p) + ' ' + K[4]], t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '. Còn lại: 100% − ' + pt(t.p) + ' = ' + pt(100 - t.p) + '.');
  }
  function b40_tong() {
    var t = cpt([20, 25, 40, 50, 60, 80], [20, 25, 30, 35, 40, 45, 60, 65, 70, 75, 80]), y = t.a - t.x, K = pick([['Thùng có', 'quả cam', 'quả quýt', 'số quả trong thùng', 'Số cam'], ['Câu lạc bộ có', 'bạn nữ', 'bạn nam', 'số bạn trong câu lạc bộ', 'Số bạn nữ'], ['Bãi xe có', 'xe đạp', 'xe máy', 'số xe trong bãi', 'Số xe đạp']]);
    return buoc(K[0] + ' ' + t.x + ' ' + K[1] + ' và ' + y + ' ' + K[2] + '.', ['Tất cả có ' + b(t.a) + ' ' + (K[0] === 'Thùng có' ? 'quả' : K[0] === 'Bãi xe có' ? 'xe' : 'bạn'), K[4] + ' chiếm ' + bpt(t.p) + ' ' + K[3]], 'Tổng: ' + t.x + ' + ' + y + ' = ' + t.a + '. ' + t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '. Phải so với <b>tổng</b>, không so với số ' + K[2] + '.');
  }
  function b40_noi() {
    var a = pick([20, 40, 80, 200]), L = lay([10, 20, 25, 40, 50, 60, 75, 80], 4).map(function (p) { return [a * p / 100 + ' và ' + a, p + '%']; });
    return noi('Nối mỗi cặp số với tỉ số phần trăm của chúng:', L, 'Chia số thứ nhất cho số thứ hai rồi nhân với 100. ' + L.map(function (x) { return x[0].replace(' và ', ' : ') + ' = ' + x[1]; }).join('; ') + '.');
  }
  function b40_vuot() {
    var t = cpt([40, 50, 80, 120, 200, 400], [105, 110, 115, 120, 125, 140]);
    return buoc('Theo kế hoạch, tổ may phải may ' + t.a + ' bộ quần áo. Tổ đã may được ' + t.x + ' bộ.', ['Tổ đã thực hiện được ' + bpt(t.p) + ' kế hoạch', 'Tổ vượt mức ' + bpt(t.p - 100) + ' kế hoạch'], t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '. Kế hoạch là 100% nên vượt mức ' + pt(t.p) + ' − 100% = ' + pt(t.p - 100) + '.');
  }
  function b40_tang() {
    var t = cpt([20, 25, 40, 50, 60, 80, 200], [5, 10, 15, 20, 25, 30]), g = Math.random() < 0.5, K = pick([['Giá một quyển sách', 'nghìn đồng'], ['Số học sinh câu lạc bộ', 'bạn'], ['Lượng nước dùng trong tháng', 'm³']]), m = g ? t.a - t.x : t.a + t.x;
    return buoc(K[0] + ' trước đây là ' + t.a + ' ' + K[1] + ', nay là ' + m + ' ' + K[1] + '.', [(g ? 'Giảm' : 'Tăng') + ' ' + b(t.x) + ' ' + K[1], (g ? 'Giảm' : 'Tăng') + ' ' + bpt(t.p) + ' so với trước'], (g ? t.a + ' − ' + m : m + ' − ' + t.a) + ' = ' + t.x + '. So với số trước đây: ' + t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '.');
  }
  function b40_muoi() {
    var K = pick([[20, 380], [15, 285], [30, 270], [12, 288], [40, 460], [36, 364], [24, 276], [50, 450]]), t = K[0] + K[1], p = K[0] / t * 100;
    return buoc('Hoà ' + K[0] + ' g muối vào ' + K[1] + ' g nước được nước muối.', ['Khối lượng nước muối: ' + b(t) + ' g', 'Muối chiếm ' + bpt(p) + ' khối lượng nước muối'], K[0] + ' + ' + K[1] + ' = ' + t + ' (g). ' + K[0] + ' : ' + t + ' = ' + n(p / 100) + ' = ' + pt(p) + '.', { comma: 1 });
  }
  function b40_soSanh() {
    var t = cpt([20, 25, 40, 50], [40, 45, 50, 60, 65, 70, 75, 80]), u = cpt([20, 25, 40, 50, 80], [44, 48, 55, 62.5, 64, 72, 78, 85]); if (t.p === u.p || t.a === u.a) return b40_soSanh();
    return buoc('Nhóm A có ' + t.x + ' bạn biết bơi trong ' + t.a + ' bạn, nhóm B có ' + u.x + ' bạn biết bơi trong ' + u.a + ' bạn.', ['Nhóm A: ' + bpt(t.p) + ', nhóm B: ' + bpt(u.p), 'Tỉ lệ biết bơi của nhóm ' + (t.p > u.p ? 'A' : 'B') + ' cao hơn ' + bpt(Math.abs(t.p - u.p))], t.x + ' : ' + t.a + ' = ' + pt(t.p) + '; ' + u.x + ' : ' + u.a + ' = ' + pt(u.p) + '. Hiệu: ' + pt(Math.max(t.p, u.p)) + ' − ' + pt(Math.min(t.p, u.p)) + ' = ' + pt(Math.abs(t.p - u.p)) + '.', { comma: 1 });
  }
  function b40_dtTang() {
    var c = pick([10, 20]), p = pick([10, 20, 30, 40, 50]), m = c + c * p / 100, q = r2((m * m - c * c) / (c * c) * 100);
    return buoc('Hình vuông có cạnh ' + c + ' cm. Tăng cạnh thêm ' + p + '% thì diện tích tăng thêm bao nhiêu phần trăm?', ['Cạnh mới: ' + b(m) + ' cm', 'Diện tích cũ: ' + b(c * c) + ' cm², diện tích mới: ' + b(m * m) + ' cm²', 'Diện tích tăng thêm ' + bpt(q)], 'Cạnh tăng ' + c * p / 100 + ' cm thành ' + m + ' cm. ' + m + ' × ' + m + ' = ' + m * m + '; ' + m * m + ' − ' + c * c + ' = ' + (m * m - c * c) + '; ' + (m * m - c * c) + ' : ' + c * c + ' = ' + n(q / 100) + ' = ' + pt(q) + '.');
  }
  function b40_sai() {
    var t = cpt([20, 25, 40, 50], [20, 30, 40, 60, 70, 80]), y = t.a - t.x, w = r2(t.x / y * 100), nm = pick(NM); if (!Number.isInteger(r2(w * 10))) return b40_sai();
    return chon('Câu lạc bộ cờ vua có ' + t.x + ' bạn nữ và ' + y + ' bạn nam. ' + nm + ' tính: số bạn nữ chiếm ' + t.x + ' : ' + y + ' = ' + pt(w) + ' số bạn cả câu lạc bộ. Kết quả đúng là:', pt(t.p), uniq([pt(100 - t.p), pt(t.p / 10), pt(t.p + pick([-5, 5])), pt(t.p + 10)]).filter(function (x) { return x !== pt(t.p) && x !== pt(w); }).slice(0, 3), 'Cả câu lạc bộ có ' + t.x + ' + ' + y + ' = ' + t.a + ' bạn. ' + t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '. Bạn đã so với số bạn nam, không phải với cả câu lạc bộ.', { l: 'sym' });
  }
  them(40, [b40_buoc, b40_bt, b40_tp, b40_haiPhan, b40_tong, b40_noi, b36_ps2pt], [b40_vuot, b40_tang, b40_muoi, b40_soSanh, b40_dtTang, b40_sai, b40_tong]);

  /* ---------- Bài 41. Tìm giá trị phần trăm của một số ---------- */
  function b41_buoc() {
    var p = rnd(3, 95), a = pick([40, 60, 80, 120, 200, 250, 300, 450, 600]), k = Math.random() < 0.5;
    return buoc('Tìm ' + p + '% của ' + a + ':', [k ? a + ' : 100 × ' + p + ' = ' + b(a / 100) + ' × ' + p + ' = ' + b(a * p / 100) : a + ' × ' + p + ' : 100 = ' + b(a * p) + ' : 100 = ' + b(a * p / 100)], 'Muốn tìm ' + p + '% của ' + a + ', lấy ' + a + ' chia cho 100 rồi nhân với ' + p + ', hoặc nhân trước chia sau: ' + n(r2(a * p / 100)) + '.', { comma: 1 });
  }
  function b41_bt() {
    var K = pick([['Trường có %a học sinh, trong đó %p% là học sinh nữ.', 'Trường có bao nhiêu học sinh nữ?', 'học sinh', [300, 400, 500, 600, 800], [48, 52, 45, 55, 51, 49]], ['Một thửa ruộng rộng %a m², %p% diện tích trồng rau.', 'Diện tích trồng rau là bao nhiêu?', 'm²', [200, 450, 600, 850], [20, 30, 35, 40, 15]], ['Thư viện có %a quyển sách, %p% là truyện.', 'Thư viện có bao nhiêu quyển truyện?', 'quyển', [800, 1200, 1500, 2000], [25, 35, 45, 60]], ['Trong %a g gạo có %p% là chất bột đường.', 'Khối lượng chất bột đường là bao nhiêu?', 'g', [200, 500, 300, 1000], [76, 75, 78]]]), a = pick(K[3]), p = pick(K[4]);
    return sd(K[0].replace('%a', S(a)).replace('%p', p) + ' ' + K[1], a * p / 100, K[2], S(a) + ' : 100 × ' + p + ' = ' + n(r2(a * p / 100)) + ' (' + K[2] + ').');
  }
  function b41_nham() {
    var a = pick([40, 60, 80, 120, 160, 200, 240, 360]);
    return bd('Tính nhẩm:', ['50% của ' + a + ' là ' + b(a / 2) + ' ; &nbsp; 25% của ' + a + ' là ' + b(a / 4), '10% của ' + a + ' là ' + b(a / 10) + ' ; &nbsp; 1% của ' + a + ' là ' + b(a / 100)], '50% là một nửa (chia 2); 25% là một phần tư (chia 4); 10% là một phần mười (chia 10); 1% là một phần trăm (chia 100).');
  }
  function b41_haiPhan() {
    var a = pick([40, 60, 80, 120, 200, 300, 500]), p = pick([15, 20, 30, 35, 40, 45, 60, 65]), x = a * p / 100; if (!Number.isInteger(x)) return b41_haiPhan(); var K = pick([['Cửa hàng có %a kg gạo, đã bán %p%.', 'Đã bán', 'Còn lại', 'kg'], ['Đường dài %a km, ô tô đã đi %p% quãng đường.', 'Đã đi', 'Còn phải đi', 'km'], ['Quyển truyện dày %a trang, ' + pick(NM) + ' đã đọc %p% số trang.', 'Đã đọc', 'Còn phải đọc', 'trang']]);
    return buoc(K[0].replace('%a', a).replace('%p', p), [K[1] + ': ' + b(x) + ' ' + K[3], K[2] + ': ' + b(a - x) + ' ' + K[3]], a + ' : 100 × ' + p + ' = ' + x + '; ' + a + ' − ' + x + ' = ' + (a - x) + ' (' + K[3] + ').');
  }
  function b41_giam() {
    var g = pick([80, 120, 150, 200, 240, 250, 300, 400]), p = pick([5, 10, 15, 20, 25, 30, 40]), x = g * p / 100;
    return buoc('Một ' + pick(['đôi giày', 'chiếc cặp', 'bộ quần áo', 'chiếc mũ bảo hiểm', 'quả bóng rổ']) + ' giá ' + g + ' nghìn đồng, được giảm giá ' + p + '%.', ['Số tiền được giảm: ' + b(x) + ' nghìn đồng', 'Số tiền phải trả: ' + b(g - x) + ' nghìn đồng'], g + ' : 100 × ' + p + ' = ' + n(x) + '; ' + g + ' − ' + n(x) + ' = ' + n(g - x) + ' (nghìn đồng).', { comma: 1 });
  }
  function b41_lai() {
    var v = pick([10, 20, 30, 50, 60, 80]), p = pick([5, 6, 5.5, 4.5, 6.5]), l = r2(v * p / 100);
    return buoc('Bác Ba gửi tiết kiệm ' + v + ' triệu đồng, lãi suất ' + n(p) + '% một năm.', ['Sau một năm, tiền lãi là ' + b(l) + ' triệu đồng', 'Cả tiền gửi và tiền lãi là ' + b(v + l) + ' triệu đồng'], 'Tiền lãi: ' + v + ' : 100 × ' + n(p) + ' = ' + n(l) + ' (triệu đồng). Tổng: ' + v + ' + ' + n(l) + ' = ' + n(r2(v + l)) + ' (triệu đồng).', { comma: 1 });
  }
  function b41_ss() {
    var a = pick([40, 60, 80, 120, 200]), L = shuffle([['10% của ' + a, '20% của ' + a / 2, '='], ['25% của ' + a, a / 4, '='], ['50% của ' + a, a / 2 + 5, '<'], ['30% của ' + a, a / 4, '>'], ['5% của ' + a, a / 10, '<']]).slice(0, 3);
    return buoc('Tính nhẩm rồi điền dấu &lt;, &gt; hoặc = :', L.map(function (x) { return x[0] + ' {' + x[2] + '} ' + (typeof x[1] === 'number' ? n(x[1]) : x[1]); }), '10% của ' + a + ' là ' + a / 10 + '; 25% của ' + a + ' là ' + a / 4 + '; 50% của ' + a + ' là ' + a / 2 + '; 30% gấp 3 lần 10%; 5% là một nửa của 10%.', { dau: '<=>' });
  }
  function b41_baLoai() {
    var a = pick([200, 400, 500, 600, 800]), p = 5 * rnd(6, 10), q = 5 * rnd(3, 7), r = 100 - p - q, K = pick([['Trường trồng %a cây', 'phượng', 'bàng', 'xà cừ', 'cây'], ['Kho có %a tấn hàng', 'gạo', 'ngô', 'đậu', 'tấn']]);
    return buoc(K[0].replace('%a', a) + ', trong đó ' + p + '% là ' + K[1] + ', ' + q + '% là ' + K[2] + ', còn lại là ' + K[3] + '.', [cl(K[3]) + ' chiếm ' + bpt(r), 'Có ' + b(a * p / 100) + ' ' + K[4] + ' ' + K[1] + ', ' + b(a * q / 100) + ' ' + K[4] + ' ' + K[2] + ' và ' + b(a * r / 100) + ' ' + K[4] + ' ' + K[3]], '100% − ' + p + '% − ' + q + '% = ' + r + '%. ' + a + ' : 100 = ' + a / 100 + ', nhân lần lượt với ' + p + '; ' + q + '; ' + r + ': ' + a * p / 100 + '; ' + a * q / 100 + '; ' + a * r / 100 + ' (' + K[4] + ').');
  }
  function b41_haiLan() {
    var g = pick([400, 500, 600, 800, 900]), p = pick([10, 20]), q = 10, x = g - g * p / 100, y = x - x * q / 100;
    return buoc('Chiếc ' + pick(['máy giặt', 'tủ lạnh', 'ti vi']) + ' giá ' + S(g * 10) + ' nghìn đồng, giảm ' + p + '%, sau đó giảm tiếp ' + q + '% của giá mới.', ['Giá sau lần giảm thứ nhất: ' + b(x * 10) + ' nghìn đồng', 'Giá sau lần giảm thứ hai: ' + b(y * 10) + ' nghìn đồng'], 'Lần một giảm ' + S(g * 10 * p / 100) + ', còn ' + S(x * 10) + '. Lần hai giảm ' + q + '% của ' + S(x * 10) + ' là ' + S(x * 10 * q / 100) + ', còn ' + S(y * 10) + ' (nghìn đồng). Hai lần giảm không bằng giảm ' + (p + q) + '% giá ban đầu.');
  }
  function b41_danSo() {
    var d = pick([5000, 8000, 10000, 12000, 20000]), p = pick([1, 1.5, 2, 0.5]), x = d * p / 100;
    return buoc('Một phường có ' + S(d) + ' người. Sau một năm số dân tăng thêm ' + n(p) + '%.', ['Số người tăng thêm: ' + b(x), 'Số dân sau một năm: ' + b(d + x) + ' người'], S(d) + ' : 100 × ' + n(p) + ' = ' + S(x) + ' (người). ' + S(d) + ' + ' + S(x) + ' = ' + S(d + x) + ' (người).');
  }
  function b41_sai() {
    var a = pick([200, 300, 400, 500]), p = pick([5, 6, 8, 15, 25]), nm = pick(NM), x = a * p / 100;
    return chon(nm + ' tính ' + p + '% của ' + a + ' bằng cách lấy ' + a + ' : ' + p + '. Cách làm đúng là:', a + ' : 100 × ' + p + ' = ' + n(x), lay([a + ' : 10 × ' + p + ' = ' + S(a * p / 10), a + ' × ' + p + ' = ' + S(a * p), a + ' : 1 000 × ' + p + ' = ' + n(a * p / 1000), a + ' : 10 000 × ' + p + ' = ' + n(a * p / 10000)], 3), p + '% của ' + a + ' nghĩa là chia ' + a + ' thành 100 phần bằng nhau rồi lấy ' + p + ' phần.', { l: 'list' });
  }
  function b41_uocLuong() {
    var a = pick([201, 398, 602, 797, 1005]), g = Math.round(a / 100) * 100, p = pick([10, 20, 25, 50]);
    return buoc('Ước lượng ' + p + '% của ' + S(a) + ' bằng cách làm tròn đến hàng trăm:', [S(a) + ' làm tròn thành ' + b(g), p + '% của ' + b(g) + ' là ' + b(g * p / 100)], S(a) + ' gần ' + S(g) + '. ' + S(g) + ' : 100 × ' + p + ' = ' + g * p / 100 + '. Vậy ' + p + '% của ' + S(a) + ' khoảng ' + g * p / 100 + '.');
  }
  them(41, [b41_buoc, b41_bt, b41_nham, b41_haiPhan, b41_giam, b41_lai, b41_ss], [b41_baLoai, b41_haiLan, b41_danSo, b41_sai, b41_uocLuong, b41_giam, b41_lai]);

  /* ---------- Bài 42. Máy tính cầm tay ---------- */
  function b42_phim() {
    var L = lay([['ON/C', 'Bật máy, xoá để tính lại'], ['OFF', 'Tắt máy'], ['=', 'Hiện kết quả'], ['.', 'Ghi dấu phẩy của số thập phân'], ['%', 'Tính phần trăm'], ['CE', 'Xoá số vừa bấm sai'], ['÷', 'Làm phép chia'], ['×', 'Làm phép nhân']], 4);
    return noi('Nối mỗi phím trên máy tính cầm tay với việc phím đó làm:', L, L.map(function (x) { return 'Phím ' + x[0] + ': ' + x[1].toLowerCase(); }).join('. ') + '.');
  }
  function b42_thuTu() {
    var a = tpk(11, 60, 1), c = rnd(2, 9), o = pick([['+', '+'], ['−', '−'], ['×', '×'], [':', '÷']]), p = String(a).split('.'); if (p[1] === String(c) || p[0] === String(c) || p[0] === p[1]) return b42_thuTu();
    return xep('Xếp các phím theo đúng thứ tự bấm để tính <b>' + n(a) + ' ' + o[0] + ' ' + c + '</b>:', [p[0], '.', p[1], o[1], String(c), '='], 'Bấm số thứ nhất (dấu phẩy là phím chấm), rồi phím phép tính, số thứ hai, cuối cùng là phím =.', { big: true, key: 'b42tt' + a + o[0] + c });
  }
  function b42_manHinh() {
    var L = lay([[3.75, '3.75'], [0.125, '0.125'], [12.5, '12.5'], [1250, '1250'], [0.5, '0.5'], [40.08, '40.08'], [4008, '4008'], [125.4, '125.4']], 4).map(function (x) { return [x[1], n(x[0])]; });
    return noi('Màn hình máy tính dùng dấu chấm thay cho dấu phẩy. Nối số trên màn hình với cách viết của mình:', L, 'Dấu chấm trên màn hình chính là dấu phẩy của số thập phân: 3.75 đọc là 3,75.', { big: true });
  }
  function b42_tinh() {
    var a = tpk(20, 200, 2), c = tpk(10, 90, 2), d = tpk(2, 20, 1), e = tpk(2, 20, 1);
    return bd('Dùng máy tính cầm tay để tính (không có máy thì đặt tính):', [n(a) + ' + ' + n(c) + ' = ' + b(a + c), n(d) + ' × ' + n(e) + ' = ' + b(d * e)], 'Bấm lần lượt các chữ số, dấu chấm thay cho dấu phẩy, phím phép tính rồi phím =. Kết quả: ' + n(r2(a + c)) + ' và ' + n(r2(d * e)) + '.');
  }
  function b42_phanTram() {
    var t = cpt([40, 80, 25, 200, 125, 250], [6, 8, 12, 15, 24, 32, 45, 64]), k = Math.random() < 0.5;
    return k ? sd('Bấm máy tính: ' + t.x + ' ÷ ' + t.a + ' rồi phím %. Màn hình hiện số nào?', t.p, '', 'Bấm như vậy là tìm tỉ số phần trăm của ' + t.x + ' và ' + t.a + ': ' + t.x + ' : ' + t.a + ' × 100 = ' + n(t.p) + '. Vậy ' + t.x + ' bằng ' + pt(t.p) + ' của ' + t.a + '.') : sd('Bấm máy tính: ' + t.a + ' × ' + n(t.p) + ' rồi phím %. Màn hình hiện số nào?', t.x, '', 'Bấm như vậy là tìm ' + pt(t.p) + ' của ' + t.a + ': ' + t.a + ' × ' + n(t.p) + ' : 100 = ' + t.x + '.');
  }
  function b42_dungSai() {
    return nhieu('Khi dùng máy tính cầm tay, việc nào nên làm?', lay(['Ước lượng trước để biết kết quả có hợp lí không', 'Kiểm tra lại số trên màn hình trước khi bấm =', 'Bấm phím xoá rồi làm lại khi bấm nhầm', 'Tắt máy khi dùng xong'], 3), lay(['Bấm thật nhanh, không cần nhìn màn hình', 'Dùng máy tính cả khi thi không được phép', 'Tin kết quả dù thấy vô lí', 'Dùng máy tính để làm phép tính 5 + 3'], 2), 'Máy tính chỉ làm đúng theo những phím đã bấm. Vì thế phải ước lượng, kiểm tra lại và chỉ dùng khi được phép.');
  }
  function b42_bamNham() {
    var a = rnd(12, 48), c = rnd(3, 9), t = a * c, k = rnd(2, 9);
    return buoc('Muốn tính ' + a + ' × ' + c + ', ' + pick(NM) + ' bấm nhầm thành ' + a + ' × ' + (c + 1) + ' và được ' + a * (c + 1) + '. Không bấm lại từ đầu, sửa thế nào?', ['Kết quả bị thừa một lần ' + b(a), 'Bấm tiếp phím trừ, số ' + b(a) + ', phím = thì được ' + b(t)], a + ' × ' + (c + 1) + ' nhiều hơn ' + a + ' × ' + c + ' đúng một lần ' + a + '. ' + a * (c + 1) + ' − ' + a + ' = ' + t + '.');
  }
  function b42_hopLi() {
    var a = pick([18.9, 19.1, 19.8, 20.2, 20.9, 21.1, 29.8, 30.1]), c = pick([3.9, 4.1, 4.9, 5.1, 5.2, 5.9, 6.1]), t = r2(a * c), g = Math.round(a) * Math.round(c);
    return chon('Tính ' + n(a) + ' × ' + n(c) + ' trên máy tính. Kết quả nào hợp lí?', n(t), lay([n(r2(t * 10)), n(r2(t / 10)), n(r2(a + c)), n(r2(t * 100))], 3), 'Ước lượng: ' + Math.round(a) + ' × ' + Math.round(c) + ' = ' + g + '. Kết quả phải gần ' + g + ' nên là ' + n(t) + '.', { l: 'sym' });
  }
  function b42_phimHong() {
    var a = pick([25, 35, 15, 75, 55]), c = pick([4, 6, 8]), t = a * c;
    return buoc('Phím ' + c + ' của máy tính bị hỏng. Muốn tính ' + a + ' × ' + c + ', có thể bấm ' + a + ' × 2 × ' + c / 2 + '.', [a + ' × 2 = ' + b(a * 2), b(a * 2) + ' × ' + c / 2 + ' = ' + b(t)], c + ' = 2 × ' + c / 2 + ' nên ' + a + ' × ' + c + ' = ' + a + ' × 2 × ' + c / 2 + ' = ' + t + '.');
  }
  function b42_bieuThuc() {
    var a = rnd(12, 30), c = rnd(3, 9), d = rnd(2, 8);
    return buoc('Máy tính đơn giản bấm đến đâu tính đến đó. Bấm lần lượt ' + a + ' + ' + c + ' × ' + d + ' = thì:', ['Màn hình hiện (' + a + ' + ' + c + ') × ' + d + ' = ' + b((a + c) * d), 'Kết quả đúng của biểu thức ' + a + ' + ' + c + ' × ' + d + ' là ' + b(a + c * d)], 'Phải nhân trước: ' + c + ' × ' + d + ' = ' + c * d + ', rồi cộng ' + a + ' được ' + (a + c * d) + '. Vì thế khi dùng máy đơn giản, bấm ' + c + ' × ' + d + ' + ' + a + '.');
  }
  them(42, [b42_phim, b42_thuTu, b42_manHinh, b42_tinh, b42_phanTram, b42_dungSai], [b42_bamNham, b42_hopLi, b42_phimHong, b42_bieuThuc, b42_phanTram, b42_thuTu, b42_tinh]);

  /* ---------- Bài 43. Thực hành và trải nghiệm sử dụng máy tính cầm tay ---------- */
  function b43_diCho() {
    var L = lay([['kg gạo', 18.5], ['kg cam', 32.5], ['kg thịt', 145], ['chai dầu ăn', 47.5], ['hộp sữa', 34.8], ['kg đường', 24.6]], 2), a = rnd(2, 5), c = rnd(2, 4), x = r2(a * L[0][1]), y = r2(c * L[1][1]);
    return buoc('Dùng máy tính cầm tay. Mẹ mua ' + a + ' ' + L[0][0] + ', giá ' + n(L[0][1]) + ' nghìn đồng một ' + L[0][0].split(' ')[0] + '; ' + c + ' ' + L[1][0] + ', giá ' + n(L[1][1]) + ' nghìn đồng một ' + L[1][0].split(' ')[0] + '.', ['Tiền ' + L[0][0].replace(/^\S+ /, '') + ': ' + b(x) + ' nghìn đồng', 'Tiền ' + L[1][0].replace(/^\S+ /, '') + ': ' + b(y) + ' nghìn đồng', 'Tất cả: ' + b(x + y) + ' nghìn đồng'], n(L[0][1]) + ' × ' + a + ' = ' + n(x) + '; ' + n(L[1][1]) + ' × ' + c + ' = ' + n(y) + '; ' + n(x) + ' + ' + n(y) + ' = ' + n(r2(x + y)) + ' (nghìn đồng).', { comma: 1 });
  }
  function b43_vat() {
    var g = pick([125, 180, 240, 360, 450]), x = r2(g * 0.08);
    return buoc('Một món hàng giá ' + g + ' nghìn đồng, chưa tính thuế 8%.', ['Tiền thuế: ' + b(x) + ' nghìn đồng', 'Phải trả tất cả: ' + b(g + x) + ' nghìn đồng'], g + ' : 100 × 8 = ' + n(x) + '; ' + g + ' + ' + n(x) + ' = ' + n(r2(g + x)) + ' (nghìn đồng).', { comma: 1 });
  }
  function b43_dien() {
    var a = rnd(35, 90) * 10, c = a + rnd(12, 30) * 5, k = c - a, g = pick([2, 2.5]);
    return buoc('Công tơ điện tháng trước chỉ số ' + a + ', tháng này chỉ số ' + c + '. Coi mỗi số điện giá ' + n(g) + ' nghìn đồng.', ['Số điện đã dùng: ' + b(k), 'Tiền điện: ' + b(k * g) + ' nghìn đồng'], c + ' − ' + a + ' = ' + k + '; ' + n(g) + ' × ' + k + ' = ' + n(k * g) + ' (nghìn đồng).', { comma: 1 });
  }
  function b43_trungBinh() {
    var q = tpk(7, 9, 1), L = [r2(q + 0.5), r2(q - 0.8), r2(q + 0.7), r2(q - 0.4)]; if (L.some(function (x) { return x > 10; })) return b43_trungBinh();
    return buoc('Bốn lần kiểm tra, ' + pick(NM) + ' được ' + L.map(n).join('; ') + ' điểm. Dùng máy tính cầm tay để tính điểm trung bình.', ['Tổng: ' + b(tong(L)) + ' điểm', 'Trung bình: ' + b(tong(L)) + ' : 4 = ' + b(q) + ' (điểm)'], L.map(n).join(' + ') + ' = ' + n(r2(tong(L))) + '; ' + n(r2(tong(L))) + ' : 4 = ' + n(q) + ' (điểm).', { comma: 1 });
  }
  function b43_sinhNhat() {
    var d = pick([[30, 31], [28, 31]]), k = rnd(3, 9);
    return buoc('Dùng máy tính cầm tay để tính:', ['Một năm có 365 ngày, tức là ' + b(365 * 24) + ' giờ', k + ' năm (mỗi năm 365 ngày) có ' + b(365 * k) + ' ngày'], '24 × 365 = ' + S(8760) + ' (giờ); 365 × ' + k + ' = ' + S(365 * k) + ' (ngày).');
  }
  function b43_timSai() {
    var a = tpk(10, 40, 1), c = tpk(10, 40, 1), d = tpk(10, 40, 1), s = r2(a + c + d);
    return chon('Hoá đơn ghi: ' + n(a) + ' + ' + n(c) + ' + ' + n(d) + ' (nghìn đồng). Dùng máy tính kiểm tra, tổng đúng là:', n(s), [n(r2(s + pick([-10, 10]))), n(r2(s + pick([-1, 1]))), n(r2(s + pick([-0.9, 0.9])))], n(a) + ' + ' + n(c) + ' + ' + n(d) + ' = ' + n(s) + ' (nghìn đồng).', { l: 'sym' });
  }
  them(43, [b43_diCho, b43_vat, b43_dien, b43_trungBinh, b43_sinhNhat, b42_phanTram], [b43_diCho, b43_timSai, b43_vat, b42_bieuThuc, b42_bamNham, b41_lai, b40_vuot]);

  /* ---------- Bài 44. Luyện tập chung ---------- */
  function b44_vuon() {
    var c = pick([[1, 2], [2, 3], [3, 5], [1, 4]]), u = pick([4, 5, 8, 10]), a = c[1] * u, r = c[0] * u, p = pick([20, 25, 30, 40, 60]), s = a * r, x = s * p / 100; if (!Number.isInteger(x)) return b44_vuon();
    return buoc('Vườn hình chữ nhật có nửa chu vi ' + (a + r) + ' m, chiều rộng bằng ' + ps(c[0], c[1]) + ' chiều dài. ' + p + '% diện tích trồng rau.', ['Chiều rộng: ' + b(r) + ' m, chiều dài: ' + b(a) + ' m', 'Diện tích vườn: ' + b(s) + ' m²', 'Diện tích trồng rau: ' + b(x) + ' m²'], 'Một phần: ' + (a + r) + ' : ' + (c[0] + c[1]) + ' = ' + u + ' (m). ' + a + ' × ' + r + ' = ' + S(s) + ' (m²). ' + S(s) + ' : 100 × ' + p + ' = ' + S(x) + ' (m²).');
  }
  function b44_loi() {
    var v = pick([40, 60, 80, 120, 200]), p = pick([10, 15, 20, 25, 30]), x = v * p / 100;
    return buoc('Cửa hàng nhập một món hàng giá ' + v + ' nghìn đồng, bán ra được lãi ' + p + '% giá nhập.', ['Tiền lãi: ' + b(x) + ' nghìn đồng', 'Giá bán: ' + b(v + x) + ' nghìn đồng', 'Giá bán bằng ' + bpt(100 + p) + ' giá nhập'], v + ' : 100 × ' + p + ' = ' + x + '; ' + v + ' + ' + x + ' = ' + (v + x) + ' (nghìn đồng); 100% + ' + p + '% = ' + (100 + p) + '%.');
  }
  onBai(44, [36, 37, 38, 39, 40, 41], [b44_loi], [b44_vuon, b44_loi]);

  /* ---------- Bài 45. Thể tích của một hình ---------- */
  /* khối xếp thấp dần ra phía trước và sang phải nên nhìn hình đếm được hết: [mã hình, số khối, số khối mỗi tầng, hàng, cột, tầng] */
  function kx(r, c, z, it, nh) {
    var M = [], i, j, t, L; for (i = 0; i < r; i++) { M.push([]); for (j = 0; j < c; j++) { t = Math.min(i ? M[i - 1][j] : z, j ? M[i][j - 1] : z); M[i].push(i || j ? rnd(Math.max(0, t - 2), t) : z); } }
    t = M.reduce(function (x, y) { return x + tong(y); }, 0); if (t < (it || 5) || t > (nh || 18) || t === r * c * z || !tong(M[r - 1]) || !M.some(function (y) { return y[c - 1]; })) return kx(r, c, z, it, nh);
    L = mang(1, z).map(function (k) { return M.reduce(function (x, y) { return x + y.filter(function (h) { return h >= k; }).length; }, 0); });
    return [M.map(function (y) { return y.join(''); }).join('/'), t, L, r, c, z];
  }
  function khoiDay(r, c, z) { return mang(1, r).map(function () { return new Array(c + 1).join(z); }).join('/'); }   /* hộp xếp đầy: r hàng, c cột, z lớp */
  function noiTang(L) { return L.map(function (x, i) { return 'tầng ' + (i + 1) + ' có ' + x; }).join(', ') + '. Tất cả: ' + L.join(' + ') + ' = ' + tong(L); }
  var CM1 = 'Hình được xếp từ các hình lập phương nhỏ, mỗi hình có thể tích 1 cm³. ';
  function b45_dem() { var K = kx(pick([2, 3]), 3, pick([2, 3])); return so(CM1 + 'Thể tích của cả hình là bao nhiêu?', K[1], 'cm³', 'Đếm từng tầng, tính cả các khối bị che ở dưới: ' + noiTang(K[2]) + ' (cm³).', V('kh', K[0])); }
  function b45_tang() { var K = kx(pick([2, 3]), pick([3, 4]), pick([2, 3]), 7, 20); return buoc(CM1 + 'Đếm theo từng tầng, từ dưới lên:', K[2].map(function (x, i) { return 'Tầng ' + (i + 1) + ': ' + b(x) + ' hình'; }).concat('Thể tích: ' + b(K[1]) + ' cm³'), 'Khối ở trên phải có khối ở dưới đỡ. ' + cl(noiTang(K[2])) + ' (cm³).', { v: V('kh', K[0]) }); }
  function b45_hop() { var c = rnd(3, 5), r = rnd(2, 3), z = rnd(2, 4); return buoc('Hình hộp chữ nhật được xếp đầy bởi các hình lập phương 1 cm³.', ['Mỗi lớp có ' + b(c * r) + ' hình', 'Có ' + b(z) + ' lớp nên thể tích là ' + b(c * r * z) + ' cm³'], 'Mỗi lớp có ' + r + ' hàng, mỗi hàng ' + c + ' hình: ' + c + ' × ' + r + ' = ' + c * r + ' (hình). ' + z + ' lớp: ' + c * r + ' × ' + z + ' = ' + c * r * z + ' (cm³).', { v: V('kh', khoiDay(r, c, z)), nam: 0 }); }
  function hinhDoi(K, L) { return '<span style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap">' + [K, L].map(function (x, i) { return '<span style="text-align:center">' + V('kh', x[0]) + '<br><b>Hình ' + 'AB'[i] + '</b></span>'; }).join('') + '</span>'; }
  function b45_soSanh() {
    var K = kx(2, 3, 2, 4, 11), L = kx(2, 3, 3, 5, 14); if (K[1] === L[1]) return b45_soSanh(); if (Math.random() < 0.5) { var t = K; K = L; L = t; }
    return buoc('Hai hình được xếp từ các hình lập phương nhỏ bằng nhau, mỗi hình nhỏ 1 cm³.', ['Hình A: ' + b(K[1]) + ' cm³, hình B: ' + b(L[1]) + ' cm³', 'Thể tích hình ' + (K[1] > L[1] ? 'A lớn hơn hình B ' : 'B lớn hơn hình A ') + b(Math.abs(K[1] - L[1])) + ' cm³'], 'Hình A: ' + K[2].join(' + ') + ' = ' + K[1] + '. Hình B: ' + L[2].join(' + ') + ' = ' + L[1] + '. Hiệu: ' + Math.max(K[1], L[1]) + ' − ' + Math.min(K[1], L[1]) + ' = ' + Math.abs(K[1] - L[1]) + ' (cm³).', { v: hinhDoi(K, L) });
  }
  function b45_ghep() {
    var a = rnd(12, 36), c = rnd(8, 30), d = rnd(3, 9), g = Math.random() < 0.5; if (a === c) c++;
    return g ? buoc('Hình A có thể tích ' + a + ' cm³, hình B có thể tích ' + c + ' cm³. Ghép hai hình được hình C.', ['Thể tích hình C: ' + b(a + c) + ' cm³', 'Lấy bớt ' + d + ' hình lập phương 1 cm³ thì còn ' + b(a + c - d) + ' cm³'], 'Ghép lại thì thể tích bằng tổng: ' + a + ' + ' + c + ' = ' + (a + c) + '. Bớt đi: ' + (a + c) + ' − ' + d + ' = ' + (a + c - d) + ' (cm³).') : buoc('Hình H được cắt thành hai hình P và Q. Hình H có thể tích ' + (a + c) + ' cm³, hình P có thể tích ' + a + ' cm³.', ['Thể tích hình Q: ' + b(c) + ' cm³', 'Hình ' + (a > c ? 'P' : 'Q') + ' lớn hơn hình ' + (a > c ? 'Q' : 'P') + ' là ' + b(Math.abs(a - c)) + ' cm³'], 'Thể tích hình H bằng tổng thể tích hai hình P và Q: ' + (a + c) + ' − ' + a + ' = ' + c + '. Hiệu: ' + Math.max(a, c) + ' − ' + Math.min(a, c) + ' = ' + Math.abs(a - c) + ' (cm³).');
  }
  function b45_noi() { var L = [], z = 0; while (L.length < 3 && z++ < 300) { var K = kx(2, 3, pick([1, 2, 3]), 3, 13); if (!L.some(function (x) { return x[1] === K[1]; })) L.push(K); } L.sort(function (x, y) { return x[1] - y[1]; }); return noi('Nối mỗi hình với thể tích của nó (mỗi hình lập phương nhỏ là 1 cm³):', L.map(function (K) { return [V('kh', K[0]), K[1] + ' cm³']; }), 'Đếm từng tầng: ' + L.map(function (K) { return K[2].join(' + ') + ' = ' + K[1]; }).join('; ') + ' (cm³).', { html: true, key: 'b45noi' + L.map(function (K) { return K[0]; }).join() }); }
  function b45_xepLop() { var c = rnd(3, 6), r = rnd(2, 5), z = rnd(2, 5); return buoc('Xếp các hình lập phương 1 cm³ thành hình hộp chữ nhật. Mỗi lớp có ' + r + ' hàng, mỗi hàng ' + c + ' hình.', ['Mỗi lớp có thể tích ' + b(c * r) + ' cm³', 'Xếp ' + z + ' lớp thì được ' + b(c * r * z) + ' cm³', 'Muốn được ' + c * r * (z + 2) + ' cm³ thì xếp ' + b(z + 2) + ' lớp'], c + ' × ' + r + ' = ' + c * r + '; ' + c * r + ' × ' + z + ' = ' + c * r * z + '; ' + c * r * (z + 2) + ' : ' + c * r + ' = ' + (z + 2) + '.'); }
  function b45_them() {
    var r = pick([2, 3]), c = 3, z = pick([2, 3]), K = kx(r, c, z, 6, r * c * z - 2), T = r * c * z;
    return buoc('Hình được xếp từ các hình lập phương nhỏ. Muốn xếp thêm thành một hình hộp chữ nhật có ' + r + ' hàng, mỗi hàng ' + c + ' hình và cao ' + z + ' tầng:', ['Hình hộp đầy đủ có ' + b(T) + ' hình', 'Đã có ' + b(K[1]) + ' hình', 'Cần thêm ' + b(T - K[1]) + ' hình'], c + ' × ' + r + ' × ' + z + ' = ' + T + '. Đã có: ' + K[2].join(' + ') + ' = ' + K[1] + '. Cần thêm: ' + T + ' − ' + K[1] + ' = ' + (T - K[1]) + ' (hình).', { v: V('kh', K[0]) });
  }
  function b45_son() {
    var m = pick([3, 3, 4, 4, 5]), t = m - 2, L = [['được sơn 3 mặt', 8, 'nằm ở 8 đỉnh'], ['được sơn 2 mặt', 12 * t, 'nằm ở 12 cạnh, mỗi cạnh ' + t + ' hình'], ['được sơn 1 mặt', 6 * t * t, 'nằm giữa 6 mặt, mỗi mặt ' + t * t + ' hình'], ['không được sơn mặt nào', t * t * t, 'nằm bên trong']], o = lay([0, 1, 2, 3], 2).sort(), M = pick(['đỏ', 'xanh', 'vàng']);
    return buoc('Khối lập phương lớn xếp từ ' + m * m * m + ' hình lập phương nhỏ, mỗi cạnh ' + m + ' hình. Người ta sơn ' + M + ' cả 6 mặt ngoài của khối lớn. Có bao nhiêu hình nhỏ:', o.map(function (i) { return cl(L[i][0]) + ': ' + b(L[i][1]) + ' hình'; }), o.map(function (i) { return 'Hình ' + L[i][0] + ' ' + L[i][2] + ' (' + L[i][1] + ' hình)'; }).join('. ') + '.', { v: V('kh', khoiDay(m, m, m)) });
  }
  function b45_khoet() {
    var c = rnd(3, 5), r = 3, z = rnd(2, 4), K = pick([[4, 'lấy đi 4 hình nhỏ ở 4 góc trên cùng', '4 hình'], [z, 'lấy đi một cột ở góc, từ trên xuống dưới', 'một cột có ' + z + ' hình'], [c, 'lấy đi một hàng dài ở mép trên', 'một hàng dài có ' + c + ' hình'], [2 * z, 'lấy đi hai cột ở hai góc, từ trên xuống dưới', 'hai cột có 2 × ' + z + ' = ' + 2 * z + ' hình']]), T = c * r * z;
    return buoc('Hình hộp chữ nhật xếp đầy các hình lập phương 1 cm³. Sau đó ' + K[1] + '.', ['Lúc đầu thể tích là ' + b(T) + ' cm³', 'Số hình bị lấy đi: ' + b(K[0]), 'Thể tích còn lại: ' + b(T - K[0]) + ' cm³'], c + ' × ' + r + ' × ' + z + ' = ' + T + ' (cm³). Lấy đi ' + K[2] + '. Còn: ' + T + ' − ' + K[0] + ' = ' + (T - K[0]) + ' (cm³).', { v: V('kh', khoiDay(r, c, z)) });
  }
  function b45_xepLai() {
    var T, P, K, p, q; do { T = pick([24, 30, 36, 40, 42, 48, 54, 56, 60, 64, 72, 80, 84, 90, 96, 100, 108, 120]); P = []; for (p = 3; p <= 10; p++) for (q = 2; q <= p; q++) if (T % (p * q) === 0 && T / (p * q) > 1 && T / (p * q) < 9) P.push([p, q]); K = lay(P, 2); } while (K.length < 2 || K[0][0] * K[0][1] === K[1][0] * K[1][1]);
    var t = function (x) { return x[0] + ' × ' + x[1] + ' = ' + x[0] * x[1] + ', ' + T + ' : ' + x[0] * x[1] + ' = ' + T / x[0] / x[1]; };
    return buoc('Có ' + T + ' hình lập phương 1 cm³, xếp hết thành hình hộp chữ nhật.', K.map(function (x) { return 'Mỗi lớp ' + x[0] + ' × ' + x[1] + ' hình thì xếp được ' + b(T / x[0] / x[1]) + ' lớp'; }), K.map(t).join('. ') + '. Xếp cách nào thì thể tích cũng là ' + T + ' cm³.');
  }
  function b45_thap() {
    var k = rnd(4, 6), g = rnd(0, 3), F = [[function (i) { return i * i; }, 'Tầng thứ mấy thì số hình bằng số đó nhân với chính nó: '], [function (i) { return i * (i + 1) / 2; }, 'Tầng sau hơn tầng trước lần lượt 2, 3, 4, … hình: '], [function (i) { return 2 * i - 1; }, 'Tầng sau hơn tầng trước 2 hình: '], [function (i) { return 4 * i - 3; }, 'Tầng sau hơn tầng trước 4 hình: ']][g], L = mang(1, k).map(F[0]), T = tong(L);
    return buoc('Một cái tháp xếp từ các hình lập phương nhỏ. Từ trên xuống, tầng 1 có 1 hình, tầng 2 có ' + L[1] + ' hình, tầng 3 có ' + L[2] + ' hình, tầng 4 có ' + L[3] + ' hình.' + (k > 4 ? ' Cứ như thế, tháp có ' + k + ' tầng.' : ''), (k > 4 ? [mang(5, k).map(function (i) { return 'Tầng ' + i + ': ' + b(L[i - 1]) + ' hình'; }).join('; ')] : []).concat('Cả tháp ' + k + ' tầng có ' + b(T) + ' hình'), F[1] + L.join(' + ') + ' = ' + T + '.');
  }
  function b45_bangNhau() {
    var a, k, c, T; do { a = rnd(6, 20); k = rnd(3, 8); T = a * k; c = rnd(5, 30); } while (T % c || c === a || T / c < 2 || T / c > 12 || T > 120);
    return buoc('Hai hình hộp xếp từ các hình lập phương 1 cm³ có thể tích bằng nhau. Hình thứ nhất có ' + k + ' lớp, mỗi lớp ' + a + ' hình. Hình thứ hai mỗi lớp ' + c + ' hình.', ['Thể tích hình thứ nhất: ' + b(T) + ' cm³', 'Hình thứ hai có ' + b(T / c) + ' lớp'], a + ' × ' + k + ' = ' + T + ' (cm³). Hình thứ hai cũng ' + T + ' cm³: ' + T + ' : ' + c + ' = ' + T / c + ' (lớp).');
  }
  them(45, [b45_dem, b45_tang, b45_hop, b45_soSanh, b45_ghep, b45_noi, b45_xepLop], [b45_them, b45_son, b45_khoet, b45_xepLai, b45_thap, b45_bangNhau]);

  /* ---------- Bài 46. Xăng-ti-mét khối. Đề-xi-mét khối ---------- */
  function doiV(q, U, u, k, L) { return bd(q, L.map(function (x) { return x[1] ? n(x[0]) + ' ' + U + ' = ' + b(x[0] * k) + ' ' + u : n(x[0]) + ' ' + u + ' = ' + b(x[0] / k) + ' ' + U; }), '1 ' + U + ' = ' + S(k) + ' ' + u + '. Đổi ra ' + u + ' thì nhân với ' + S(k) + ', đổi ra ' + U + ' thì chia cho ' + S(k) + ': ' + L.map(function (x) { return x[1] ? n(x[0]) + ' ' + U + ' = ' + n(r2(x[0] * k)) + ' ' + u : n(x[0]) + ' ' + u + ' = ' + n(r2(x[0] / k)) + ' ' + U; }).join('; ') + '.'); }
  function b46_doi() { return doiV('Đổi đơn vị:', 'dm³', 'cm³', 1000, [pick([[rnd(2, 95), 1], [tpk(1, 9, 1), 1], [tpk(0, 3, 3), 1]]), pick([[rnd(2, 60) * 1000, 0], [rnd(11, 99) * 100, 0], [rnd(101, 989), 0]])]); }
  function b46_ss() {
    var x = tpk(1, 9, 1), L = shuffle([[n(x) + ' dm³', S(r2(x * 1000)) + ' cm³', '='], [n(x) + ' dm³', S(r2(x * 100)) + ' cm³', '>'], [S(rnd(11, 99) * 10) + ' cm³', '1 dm³', '<'], ['1 dm³ 50 cm³', S(1500) + ' cm³', '<'], ['1 dm³ 5 cm³', S(1005) + ' cm³', '='], [ps(1, 2) + ' dm³', S(500) + ' cm³', '='], ['2 dm³', S(1999) + ' cm³', '>']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (y) { return y[0] + ' {' + y[2] + '} ' + y[1]; }), 'Đổi về cùng đơn vị rồi so sánh, nhớ 1 dm³ = 1 000 cm³.', { dau: '<=>' });
  }
  function tinhV(u) {
    var t = rnd(0, 1), a = tpk(5, 40, 1), c = tpk(1, a - 1, 1), k = rnd(2, 9), g = tpk(2, 15, 1);
    return bd('Tính:', [t ? n(a) + ' ' + u + ' + ' + n(c) + ' ' + u + ' = ' + b(a + c) + ' ' + u : n(a) + ' ' + u + ' − ' + n(c) + ' ' + u + ' = ' + b(a - c) + ' ' + u, Math.random() < 0.5 ? n(g) + ' ' + u + ' × ' + k + ' = ' + b(g * k) + ' ' + u : n(r2(g * k)) + ' ' + u + ' : ' + k + ' = ' + b(g) + ' ' + u], 'Tính như với số thập phân rồi viết kèm đơn vị ' + u + ': ' + (t ? n(a) + ' + ' + n(c) + ' = ' + n(r2(a + c)) : n(a) + ' − ' + n(c) + ' = ' + n(r2(a - c))) + '; ' + n(g) + ' × ' + k + ' = ' + n(r2(g * k)) + '.');
  }
  function b46_tinh() { return tinhV(pick(['cm³', 'dm³'])); }
  function b46_bt() {
    var K = pick([['Mỗi viên gạch có thể tích 1,2 dm³. Một chồng gạch có %k viên.', 1.2, 'dm³', [20, 50, 100, 150]], ['Mỗi bánh xà phòng có thể tích 90 cm³. Một hộp có %k bánh.', 90, 'cm³', [4, 6, 12]], ['Mỗi quyển từ điển có thể tích 2,5 dm³. Trên giá có %k quyển.', 2.5, 'dm³', [4, 8, 12, 20]], ['Mỗi hộp phấn có thể tích 250 cm³. Một thùng có %k hộp.', 250, 'cm³', [8, 12, 20, 24]], ['Mỗi khối rubik có thể tích 185 cm³. Một thùng có %k khối.', 185, 'cm³', [10, 12, 20, 40]], ['Mỗi hộp sữa có thể tích 180 cm³. Một thùng có %k hộp.', 180, 'cm³', [12, 24, 48]], ['Mỗi hộp quà có thể tích 3,5 dm³. Trên kệ có %k hộp.', 3.5, 'dm³', [4, 6, 10, 12]], ['Mỗi khối gỗ có thể tích 0,75 dm³. Một thùng có %k khối.', 0.75, 'dm³', [8, 12, 20, 40]]]), k = pick(K[3]), t = r2(K[1] * k), d = K[2] === 'dm³';
    return buoc(K[0].replace('%k', k), ['Thể tích tất cả: ' + b(t) + ' ' + K[2], 'Đổi: ' + n(t) + ' ' + K[2] + ' = ' + b(d ? t * 1000 : t / 1000) + ' ' + (d ? 'cm³' : 'dm³')].map(function (x, i) { return i ? 'Viết theo ' + (d ? 'cm³' : 'dm³') + ': ' + b(d ? t * 1000 : t / 1000) + ' ' + (d ? 'cm³' : 'dm³') : x; }), n(K[1]) + ' × ' + k + ' = ' + n(t) + ' (' + K[2] + '). 1 dm³ = 1 000 cm³ nên ' + n(t) + ' ' + K[2] + ' = ' + n(r2(d ? t * 1000 : t / 1000)) + ' ' + (d ? 'cm³' : 'dm³') + '.', { comma: 1 });
  }
  function b46_lit() { var x = pick([1.5, 0.5, 0.33, 0.25, 0.75, 1.25, 2.5, 5, 1.8, 0.18]), k = rnd(3, 8); return bd('Biết 1 lít = 1 dm³. Một chai nước có ' + n(x) + ' lít nước.', ['Một chai có ' + b(x) + ' dm³ = ' + b(x * 1000) + ' cm³ nước', k + ' chai có ' + b(x * k) + ' lít nước'], n(x) + ' lít = ' + n(x) + ' dm³ = ' + n(r2(x * 1000)) + ' cm³. ' + n(x) + ' × ' + k + ' = ' + n(r2(x * k)) + ' (lít).'); }
  function b46_donVi() {
    var A = lay(['Viên xúc xắc: khoảng 4 …', 'Cục tẩy: khoảng 12 …', 'Bao diêm: khoảng 25 …', 'Hộp sữa nhỏ: khoảng 180 …', 'Quả trứng gà: khoảng 50 …'], 3), B = lay(['Thùng mì tôm: khoảng 20 …', 'Can nước: khoảng 5 …', 'Chiếc ba lô: khoảng 18 …', 'Chiếc vali: khoảng 40 …', 'Nồi cơm điện: khoảng 2 …'], 3);
    return nhom('Đơn vị nào hợp với chỗ chấm?', ['cm³', 'dm³'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; })), '1 cm³ bằng hình lập phương cạnh 1 cm, nhỏ như một viên xúc xắc bé. 1 dm³ bằng hình lập phương cạnh 1 dm, chứa được 1 lít nước.');
  }
  function b46_doc() {
    var L = lay([['85 cm³', 'tám mươi lăm xăng-ti-mét khối'], ['85 dm³', 'tám mươi lăm đề-xi-mét khối'], ['1,5 dm³', 'một phẩy năm đề-xi-mét khối'], ['1,5 cm³', 'một phẩy năm xăng-ti-mét khối'], ['105 cm³', 'một trăm linh năm xăng-ti-mét khối'], ['0,25 dm³', 'không phẩy hai mươi lăm đề-xi-mét khối'], ['2,04 dm³', 'hai phẩy không bốn đề-xi-mét khối'], ['2,4 dm³', 'hai phẩy bốn đề-xi-mét khối'], ['310 cm³', 'ba trăm mười xăng-ti-mét khối'], ['310 dm³', 'ba trăm mười đề-xi-mét khối']], 4);
    return noi('Nối số đo với cách đọc:', L, 'cm³ đọc là xăng-ti-mét khối, dm³ đọc là đề-xi-mét khối.');
  }
  function haiDV(U, u, k) { var a = rnd(2, 12), c = pick([rnd(1, 9), rnd(11, 99), rnd(101, 950)]); return bd('Viết số thích hợp:', [a + ' ' + U + ' ' + c + ' ' + u + ' = ' + b(a * k + c) + ' ' + u, a + ' ' + U + ' ' + c + ' ' + u + ' = ' + b(a + c / k) + ' ' + U], a + ' ' + U + ' = ' + S(a * k) + ' ' + u + ', thêm ' + c + ' ' + u + ' là ' + S(a * k + c) + ' ' + u + '. ' + c + ' ' + u + ' = ' + n(c / k) + ' ' + U + ' nên được ' + n(r2(a + c / k)) + ' ' + U + '.'); }
  function b46_haiDonVi() { return haiDV('dm³', 'cm³', 1000); }
  function psV(U, u) { var x = lay([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8]], 2); return buoc('Viết số thích hợp:', x.map(function (y) { return ps(y[0], y[1]) + ' ' + U + ' = ' + b(1000 * y[0] / y[1]) + ' ' + u; }), '1 ' + U + ' = 1 000 ' + u + '. ' + x.map(function (y) { return ps(y[0], y[1]) + ' ' + U + ' = 1 000 : ' + y[1] + (y[0] > 1 ? ' × ' + y[0] : '') + ' = ' + 1000 * y[0] / y[1] + ' ' + u; }).join('; ') + '.'); }
  function b46_phanSo() { return psV('dm³', 'cm³'); }
  function xepV(U, u) {
    var g = rnd(2, 8), L = [[n(g + 0.05) + ' ' + U, g + 0.05], [n(g + 0.5) + ' ' + U, g + 0.5], [S(g * 1000 + 5) + ' ' + u, g + 0.005], [g + ' ' + U + ' 300 ' + u, g + 0.3], [S(g * 1000 + 700) + ' ' + u, g + 0.7], [n(g - 0.2) + ' ' + U, g - 0.2]]; L = lay(L, 4).sort(function (x, y) { return x[1] - y[1]; });
    return xep('Xếp các thể tích theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[0]; }), 'Đổi tất cả ra ' + U + ' rồi so sánh: ' + L.map(function (x) { return n(r2(x[1])); }).join(' < ') + ' (' + U + ').', { big: true });
  }
  function b46_xep() { return xepV('dm³', 'cm³'); }
  function b46_dong() { var k = pick([250, 500, 200, 125]), h = pick([8, 12, 16, 20, 24, 40]), t = k * h / 1000; if (!Number.isInteger(r2(t * 10))) return b46_dong(); return buoc('Người ta rót hết ' + n(t) + ' dm³ mật ong vào các lọ ' + k + ' cm³.', [n(t) + ' dm³ = ' + b(t * 1000) + ' cm³', 'Rót được ' + b(h) + ' lọ đầy'], n(t) + ' dm³ = ' + S(t * 1000) + ' cm³. ' + S(t * 1000) + ' : ' + k + ' = ' + h + ' (lọ).'); }
  function b46_conLai() { var t = pick([2, 3, 1.5, 2.5, 5]), k = rnd(3, 6), g = pick([150, 200, 250, 180]); if (t * 1000 - k * g < 100) return b46_conLai(); var c = t * 1000 - k * g; return bd('Một bình có ' + n(t) + ' lít nước cam (1 lít = 1 dm³). Rót ra ' + k + ' cốc, mỗi cốc ' + g + ' cm³.', ['Đã rót ' + b(k * g) + ' cm³', 'Trong bình còn ' + b(c) + ' cm³ = ' + b(c / 1000) + ' dm³'], g + ' × ' + k + ' = ' + S(k * g) + ' (cm³). ' + n(t) + ' dm³ = ' + S(t * 1000) + ' cm³. ' + S(t * 1000) + ' − ' + S(k * g) + ' = ' + S(c) + ' (cm³) = ' + n(r2(c / 1000)) + ' dm³.'); }
  function b46_hangDai() { var k = rnd(1, 18) / 2; return buoc('Cắt một khối gỗ có thể tích ' + n(k) + ' dm³ thành các hình lập phương cạnh 1 cm rồi xếp chúng nối tiếp nhau thành một hàng dài.', [n(k) + ' dm³ = ' + b(k * 1000) + ' cm³ nên cắt được ' + b(k * 1000) + ' hình', 'Hàng dài ' + b(k * 1000) + ' cm = ' + b(k * 10) + ' m'], n(k) + ' dm³ = ' + S(k * 1000) + ' cm³ nên cắt được ' + S(k * 1000) + ' hình (coi như không hao hụt). Mỗi hình dài 1 cm, cả hàng dài ' + S(k * 1000) + ' cm = ' + k * 10 + ' m.'); }
  function saiV(U, u) {
    var x = tpk(1, 9, 1), nm = pick(NM);
    return chon(nm + ' viết: ' + n(x) + ' ' + U + ' = ' + S(r2(x * 100)) + ' ' + u + '. Viết đúng phải là:', S(r2(x * 1000)) + ' ' + u, lay([S(r2(x * 10)) + ' ' + u, S(r2(x * 10000)) + ' ' + u, n(r2(x / 1000)) + ' ' + u, S(r2(x * 100000)) + ' ' + u], 3), 'Hai đơn vị đo thể tích liền nhau hơn kém nhau 1 000 lần (100 lần là của đơn vị đo diện tích). ' + n(x) + ' × 1 000 = ' + S(r2(x * 1000)) + ' (' + u + ').', { l: 'sym' });
  }
  function b46_sai() { return saiV('dm³', 'cm³'); }
  them(46, [b46_doi, b46_ss, b46_tinh, b46_bt, b46_lit, b46_donVi, b46_doc], [b46_haiDonVi, b46_phanSo, b46_xep, b46_dong, b46_conLai, b46_hangDai, b46_sai]);

  /* ---------- Bài 47. Mét khối ---------- */
  function b47_doi() { return Math.random() < 0.6 ? doiV('Đổi đơn vị:', 'm³', 'dm³', 1000, [pick([[rnd(2, 45), 1], [tpk(1, 9, 1), 1], [tpk(0, 3, 3), 1]]), pick([[rnd(2, 60) * 1000, 0], [rnd(11, 99) * 100, 0], [rnd(101, 989), 0]])]) : buoc('Đổi đơn vị:', (function () { var x = rnd(2, 9), y = pick([0.5, 0.2, 0.1, 0.25, 0.4]); return [x + ' m³ = ' + b(x * 1e6) + ' cm³', n(y) + ' m³ = ' + b(y * 1e6) + ' cm³']; })(), '1 m³ = 1 000 dm³ = 1 000 000 cm³, nên đổi từ m³ ra cm³ thì nhân với 1 000 000.'); }
  function b47_ss() {
    var x = tpk(1, 9, 1), L = shuffle([[n(x) + ' m³', S(r2(x * 1000)) + ' dm³', '='], [n(x) + ' m³', S(r2(x * 100)) + ' dm³', '>'], [S(rnd(11, 99) * 10) + ' dm³', '1 m³', '<'], ['2 m³ 5 dm³', S(2050) + ' dm³', '<'], ['3 m³ 40 dm³', n(3.04) + ' m³', '='], [ps(1, 4) + ' m³', S(250) + ' dm³', '='], ['1 m³', S(100000) + ' cm³', '>']]).slice(0, 3);
    return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (y) { return y[0] + ' {' + y[2] + '} ' + y[1]; }), 'Đổi về cùng đơn vị rồi so sánh: 1 m³ = 1 000 dm³ = 1 000 000 cm³.', { dau: '<=>' });
  }
  function b47_tinh() { return tinhV('m³'); }
  function b47_donVi() {
    var A = lay(['Viên phấn: khoảng 8 …', 'Cục pin: khoảng 7 …', 'Hộp sữa nhỏ: khoảng 180 …'], 2), B = lay(['Ấm nước: khoảng 2 …', 'Lò vi sóng: khoảng 45 …', 'Chiếc ba lô: khoảng 18 …'], 2), C = lay(['Phòng học: khoảng 160 …', 'Thùng xe tải: khoảng 15 …', 'Bể bơi: khoảng 400 …', 'Nước một gia đình dùng trong tháng: khoảng 12 …'], 2);
    return nhom('Đơn vị nào hợp với chỗ chấm?', ['cm³', 'dm³', 'm³'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; }), C.map(function (x) { return [x, 2]; })), 'Vật nhỏ dùng cm³, đồ dùng vừa tay dùng dm³, phòng, bể, thùng xe dùng m³.');
  }
  function b47_nuoc() { var a = rnd(210, 480), k = rnd(8, 24), g = pick([8, 9, 8.5, 9.5, 10]); return bd('Đồng hồ nước nhà Minh tháng trước chỉ ' + a + ' m³, tháng này chỉ ' + (a + k) + ' m³. Coi mỗi mét khối nước giá ' + n(g) + ' nghìn đồng.', ['Tháng này nhà Minh dùng ' + b(k) + ' m³ nước', 'Tiền nước: ' + b(k * g) + ' nghìn đồng'], (a + k) + ' − ' + a + ' = ' + k + ' (m³). ' + n(g) + ' × ' + k + ' = ' + n(r2(k * g)) + ' (nghìn đồng).'); }
  function b47_noi() { var g = rnd(2, 9), L = lay([[g + ' m³', S(g * 1000) + ' dm³'], [n(g / 10) + ' m³', S(g * 100) + ' dm³'], [n(g / 100) + ' m³', S(g * 10) + ' dm³'], [n(g / 1000) + ' m³', g + ' dm³'], [g + ' m³ ' + g + ' dm³', S(g * 1000 + g) + ' dm³']], 4); return noi('Nối hai số đo bằng nhau:', L, '1 m³ = 1 000 dm³: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.', { big: true }); }
  function b47_lit() { var x = tpk(1, 6, 1), y = pick([10, 20, 25, 50]), t = r2(x * 1000); if (t % y) return b47_lit(); return buoc('Một bể chứa ' + n(x) + ' m³ nước. Biết 1 lít = 1 dm³.', [n(x) + ' m³ = ' + b(t) + ' dm³ = ' + b(t) + ' lít', 'Múc đầy các thùng ' + y + ' lít thì được ' + b(t / y) + ' thùng'], n(x) + ' m³ = ' + S(t) + ' dm³ = ' + S(t) + ' lít. ' + S(t) + ' : ' + y + ' = ' + t / y + ' (thùng).'); }
  function b47_haiDonVi() { return haiDV('m³', 'dm³', 1000); }
  function b47_phanSo() { return psV('m³', 'dm³'); }
  function b47_xep() { return xepV('m³', 'dm³'); }
  function b47_chuyen() { var t = rnd(22, 70), k = pick([4, 5, 6, 8]), h = Math.ceil(t / k), d = t - (h - 1) * k; if (t % k === 0) return b47_chuyen(); return buoc('Cần chở ' + t + ' m³ cát. Mỗi chuyến xe chở được nhiều nhất ' + k + ' m³.', ['Cần ít nhất ' + b(h) + ' chuyến xe', 'Nếu các chuyến đầu đều chở đầy thì chuyến cuối chở ' + b(d) + ' m³'], t + ' : ' + k + ' = ' + (h - 1) + ' (dư ' + d + '). ' + (h - 1) + ' chuyến đầy chưa hết cát nên cần thêm 1 chuyến: ' + h + ' chuyến. Chuyến cuối chở ' + d + ' m³.'); }
  function b47_be() { var v = pick([4, 5, 6, 8, 10, 12]), p = pick([25, 40, 60, 75, 80, 45]), x = r2(v * p / 100); return bd('Bể nước chứa đầy được ' + v + ' m³. Hiện nay ' + p + '% bể có nước.', ['Trong bể có ' + b(x) + ' m³ nước', 'Cần đổ thêm ' + b(v - x) + ' m³ = ' + b((v - x) * 1000) + ' lít nữa thì đầy (1 lít = 1 dm³)'], v + ' : 100 × ' + p + ' = ' + n(x) + ' (m³). ' + v + ' − ' + n(x) + ' = ' + n(r2(v - x)) + ' (m³) = ' + S(r2((v - x) * 1000)) + ' dm³ = ' + S(r2((v - x) * 1000)) + ' lít.'); }
  function b47_go() { var w = pick([600, 700, 750, 800]), v = pick([0.2, 0.4, 0.5, 1.2, 1.5, 0.8]), k = w * v, g = rnd(2, 6); return bd('Một mét khối gỗ cân nặng ' + w + ' kg.', ['Khối gỗ ' + n(v) + ' m³ cân nặng ' + b(k) + ' kg', 'Đống gỗ nặng ' + S(w * g) + ' kg có thể tích ' + b(g) + ' m³'], w + ' × ' + n(v) + ' = ' + n(r2(k)) + ' (kg). ' + S(w * g) + ' : ' + w + ' = ' + g + ' (m³).'); }
  function b47_sai() { return saiV('m³', 'dm³'); }
  them(47, [b47_doi, b47_ss, b47_tinh, b47_donVi, b47_nuoc, b47_noi, b47_lit], [b47_haiDonVi, b47_phanSo, b47_xep, b47_chuyen, b47_be, b47_go, b47_sai]);

  /* ---------- Bài 48. Luyện tập chung ---------- */
  function b48_bang() {
    var K = pick([['m³', 'dm³', 1000], ['dm³', 'cm³', 1000], ['m³', 'cm³', 1e6]]), x = tpk(1, 9, 1), y = rnd(2, 9);
    return bd('Hoàn thành:', ['1 ' + K[0] + ' = ' + b(K[2]) + ' ' + K[1], n(x) + ' ' + K[0] + ' = ' + b(x * K[2]) + ' ' + K[1], S(y * K[2] / 10) + ' ' + K[1] + ' = ' + b(y / 10) + ' ' + K[0]], 'Mỗi đơn vị đo thể tích gấp 1 000 lần đơn vị bé hơn liền sau. 1 ' + K[0] + ' = ' + S(K[2]) + ' ' + K[1] + '.');
  }
  function b48_hon() {
    var a = rnd(2, 9), k = pick([rnd(2, 9) * 100, rnd(11, 95) * 10]);
    return bd('Khối đá thứ nhất ' + a + ' dm³. Khối đá thứ hai bé hơn khối thứ nhất ' + k + ' cm³.', ['Khối thứ hai: ' + b(a * 1000 - k) + ' cm³ = ' + b(a - k / 1000) + ' dm³', 'Cả hai khối: ' + b(2 * a - k / 1000) + ' dm³'], a + ' dm³ = ' + S(a * 1000) + ' cm³. ' + S(a * 1000) + ' − ' + k + ' = ' + S(a * 1000 - k) + ' (cm³) = ' + n(r2(a - k / 1000)) + ' dm³. ' + a + ' + ' + n(r2(a - k / 1000)) + ' = ' + n(r2(2 * a - k / 1000)) + ' (dm³).');
  }
  function b48_khoiLon() {
    var m = pick([2, 3]), K = kx(2, 3, m, 5, 13), u = pick([1, 2, 5]);
    return buoc('Hình được xếp từ các hình lập phương nhỏ, mỗi hình có thể tích ' + u + ' dm³.', ['Có tất cả ' + b(K[1]) + ' hình nhỏ', 'Thể tích cả hình: ' + b(K[1] * u) + ' dm³ = ' + b(K[1] * u * 1000) + ' cm³'], 'Đếm từng tầng: ' + K[2].join(' + ') + ' = ' + K[1] + ' (hình). ' + u + ' × ' + K[1] + ' = ' + K[1] * u + ' (dm³) = ' + S(K[1] * u * 1000) + ' cm³.', { v: V('kh', K[0]) });
  }
  onBai(48, [45, 46, 47, 46, 47], [b48_bang, b48_khoiLon], [b48_hon, b48_khoiLon, b45_them]);

  /* ---------- Bài 49. Hình khai triển của hình lập phương, hình hộp chữ nhật và hình trụ ---------- */
  var KTD = ['x.../xxxx/.x..', '.x../xxxx/.x..', '.x../xxxx/..x.', 'x.../xxxx/..x.', 'xx../.xxx/..x.', 'xx../.xxx/.x..', 'x.../xxxx/x...', 'x.../xxxx/...x', 'xx../.xxx/...x', 'xxx../..xxx', 'xx../.xx./..xx'];   /* 11 mảnh gấp được hình lập phương */
  var KTS = ['xxxx/.xx.', 'xxx./.xxx', 'xxxxx/..x..', 'xxxxx/.x...', 'xxxx/x.x.', 'xxx./..xx/..x.', 'xxx./x.xx', 'xxxx/x..x', 'xxx/x.x/x..', 'xxxx/.x../.x..', 'xxx./..x./..xx', 'xxxx/xx..'];   /* 6 ô vuông nhưng không gấp được */
  function latO(L) { var M = L.split('/').map(function (r) { return r.split(''); }); if (Math.random() < 0.5) M = M.map(function (r) { return r.slice().reverse(); }); if (Math.random() < 0.5) M.reverse(); if (Math.random() < 0.4) M = M[0].map(function (_, j) { return M.map(function (r) { return r[j]; }); }); return M.map(function (r) { return r.join(''); }).join('/'); }
  /* lăn khối lập phương trên mảnh giấy: trả về {ô: mặt 0–5} (hai mặt đối diện cộng lại bằng 5); đủ 6 mặt khác nhau là gấp được */
  function gapO(L) {
    var C = [], m = {}, Q; L.forEach(function (r, i) { r.forEach(function (c, j) { if (c !== '.') C.push(i + ',' + j); }); }); Q = [[C[0], [0, 5, 1, 4, 2, 3]]]; m[C[0]] = 0;   /* dưới, trên, bắc, nam, tây, đông */
    while (Q.length) { var q = Q.shift(), p = q[0].split(',').map(Number), d = q[1]; [[0, 1, [5, 4, 2, 3, 0, 1]], [0, -1, [4, 5, 2, 3, 1, 0]], [1, 0, [3, 2, 0, 1, 4, 5]], [-1, 0, [2, 3, 1, 0, 4, 5]]].forEach(function (h) { var k = (p[0] + h[0]) + ',' + (p[1] + h[1]); if (C.indexOf(k) < 0 || k in m) return; var z = h[2].map(function (i) { return d[i]; }); m[k] = z[0]; Q.push([k, z]); }); }
    return m;
  }
  function duoc(L) { var m = gapO(L), v = Object.keys(m).map(function (k) { return m[k]; }); return v.length === 6 && uniq(v).length === 6; }
  function chuO(L, C) { var i = 0; return L.split('').map(function (c) { return c === 'x' ? C[i++] : c; }).join(''); }   /* ghi chữ vào từng ô */
  function hop3(m) { var a = rnd(4, m || 12), r = rnd(2, a - 1), c = rnd(2, m || 12); return c === a || c === r ? hop3(m) : [a, r, c]; }
  function hinhHop(K, u) { return V('hhcn', K[0], K[1], K[2], u || 'cm'); }

  function b49_chon() { var A = lay(KTD, 2).map(latO), B = lay(KTS, 2).map(latO); return nhieu('Mảnh giấy nào gấp được thành hình lập phương?', A.map(function (x) { return V('kt', x); }), B.map(function (x) { return V('kt', x); }), 'Thử gấp trong đầu: chọn một ô làm đáy rồi dựng các ô bên cạnh lên. Mảnh nào có hai ô chồng lên nhau thì hộp bị hở một mặt, không thành hình lập phương.', { h: 1, k: A.concat(B).join() }); }
  function b49_dem() { var a = rnd(3, 12); return buoc('Mảnh giấy gấp vừa kín một hình lập phương cạnh ' + a + ' cm.', ['Mảnh giấy gồm ' + b(6) + ' hình vuông bằng nhau', 'Diện tích một hình vuông: ' + b(a * a) + ' cm²', 'Diện tích cả mảnh giấy: ' + b(6 * a * a) + ' cm²'], 'Hình lập phương có 6 mặt là hình vuông cạnh ' + a + ' cm. ' + a + ' × ' + a + ' = ' + a * a + '; ' + a * a + ' × 6 = ' + 6 * a * a + ' (cm²).', { v: V('kt', latO(pick(KTD))) }); }
  function b49_hop() { var K = hop3(12); return buoc('Trải phẳng hình hộp chữ nhật này ra được 6 hình chữ nhật. Mỗi mặt là hình chữ nhật có kích thước nào?', ['Mặt đáy: ' + K[0] + ' cm và ' + b(K[1]) + ' cm', 'Mặt trước: ' + b(K[0]) + ' cm và ' + K[2] + ' cm', 'Mặt bên phải: ' + K[1] + ' cm và ' + b(K[2]) + ' cm'], 'Mặt đáy: chiều dài và chiều rộng. Mặt trước: chiều dài và chiều cao. Mặt bên: chiều rộng và chiều cao.', { v: hinhHop(K) }); }
  function b49_noi() {
    var L = lay([['Hình lập phương', '6 hình vuông bằng nhau'], ['Hình hộp chữ nhật có ba kích thước khác nhau', '3 cặp hình chữ nhật bằng nhau'], ['Hình trụ', '2 hình tròn và 1 hình chữ nhật'], ['Hộp lập phương không có nắp', '5 hình vuông bằng nhau'], ['Hình hộp chữ nhật có đáy là hình vuông', '2 hình vuông và 4 hình chữ nhật bằng nhau']], 4);
    return noi('Nối mỗi hình với các phần khi trải phẳng ra:', L, L.map(function (x) { return x[0] + ': ' + x[1]; }).join('. ') + '.');
  }
  function b49_tru() { var r = rnd(2, 8), h = rnd(5, 20); return buoc('Trải phẳng hình trụ này ra được hai hình tròn và một hình chữ nhật.', ['Mỗi hình tròn có bán kính ' + b(r) + ' cm, đường kính ' + b(2 * r) + ' cm', 'Hình chữ nhật có một cạnh bằng chiều cao hình trụ: ' + b(h) + ' cm'], 'Hai hình tròn là hai mặt đáy, bán kính ' + r + ' cm. Hình chữ nhật là mặt xung quanh: một cạnh bằng chiều cao ' + h + ' cm, cạnh kia bằng chu vi đáy.', { v: V('tru', r, h, 'cm') }); }
  function b49_soMat() {
    var K = hop3(10), t = rnd(0, 1); if (t) K = [K[1], K[1], K[2]];
    return t ? buoc('Hình hộp có đáy là hình vuông cạnh ' + K[0] + ' cm và cao ' + K[2] + ' cm. Trải phẳng ra được:', [b(2) + ' hình vuông cạnh ' + b(K[0]) + ' cm', b(4) + ' hình chữ nhật có hai cạnh ' + K[0] + ' cm và ' + b(K[2]) + ' cm'], 'Hai đáy là hình vuông. Bốn mặt xung quanh là hình chữ nhật có hai cạnh ' + K[0] + ' cm và ' + K[2] + ' cm.') : buoc('Hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm. Trong 6 mặt:', ['Có ' + b(2) + ' mặt diện tích ' + b(K[0] * K[1]) + ' cm² (mặt đáy)', 'Hai mặt trước, sau: mỗi mặt ' + b(K[0] * K[2]) + ' cm²', 'Hai mặt bên: mỗi mặt ' + b(K[1] * K[2]) + ' cm²'], 'Đáy: ' + K[0] + ' × ' + K[1] + ' = ' + K[0] * K[1] + '. Mặt trước: ' + K[0] + ' × ' + K[2] + ' = ' + K[0] * K[2] + '. Mặt bên: ' + K[1] + ' × ' + K[2] + ' = ' + K[1] * K[2] + ' (cm²).', { v: hinhHop(K) });
  }
  function capDoi(L) { var m = gapO(L.split('/').map(function (r) { return r.split(''); })), T = {}, R = []; L.split('/').forEach(function (r, i) { r.split('').forEach(function (c, j) { if (c !== '.') T[m[i + ',' + j]] = c; }); }); [0, 1, 2].forEach(function (f) { R.push([T[f], T[5 - f]].sort()); }); return R; }   /* ba cặp mặt đối diện */
  function b49_doiDien() { var L = chuO(latO(pick(KTD)), 'ABCDEF'), P = capDoi(L), c = pick(P), i = rnd(0, 1); return Math.random() < 0.5 ? chon('Gấp mảnh giấy thành hình lập phương. Mặt nào nằm đối diện với mặt ' + c[i] + '?', 'Mặt ' + c[1 - i], sample('ABCDEF'.split('').filter(function (x) { return x !== c[0] && x !== c[1]; }), 3).map(function (x) { return 'Mặt ' + x; }), 'Khi gấp lại, các cặp mặt đối diện là ' + P.map(function (x) { return x.join(' và '); }).join('; ') + '. Mẹo nhìn: hai mặt cách nhau đúng một ô trên cùng một hàng ngang hoặc hàng dọc thì đối diện nhau.', { l: 'sym', v: V('kt', L) }) : noi('Gấp mảnh giấy thành hình lập phương. Nối mỗi mặt với mặt đối diện của nó:', P.map(function (x) { return x.map(function (y) { return 'Mặt ' + y; }); }), 'Hai mặt cách nhau đúng một ô trên cùng một hàng ngang hoặc hàng dọc thì đối diện nhau. Các cặp: ' + P.map(function (x) { return x.join(' và '); }).join('; ') + '.', { visual: V('kt', L), big: true }); }
  function b49_xucXac() {
    var L = latO(pick(KTD)), P = capDoi(chuO(L, 'ABCDEF')), s = shuffle([1, 2, 3]), G = {}, H1 = {}, z = {}; P.forEach(function (x, i) { var d = Math.random() < 0.5 ? s[i] : 7 - s[i]; G[x[0]] = d; H1[x[1]] = 7 - d; z[x[1]] = 1; });
    var A = Object.keys(z).sort(), T = {}; A.forEach(function (x, i) { T[x] = 'ABC'[i]; }); var K = chuO(L, 'ABCDEF'.split('').map(function (x) { return z[x] ? T[x] : String(G[x]); }));
    return buoc('Mảnh giấy gấp thành một viên xúc xắc. Tổng số chấm ở hai mặt đối diện luôn bằng 7. Tìm số chấm ở các mặt A, B, C:', ['A = ' + b(H1[A[0]]) + ' ; &nbsp; B = ' + b(H1[A[1]]) + ' ; &nbsp; C = ' + b(H1[A[2]])], 'Tìm mặt đối diện rồi lấy 7 trừ đi: ' + A.map(function (x, i) { return 'mặt ' + 'ABC'[i] + ' đối diện mặt ' + (7 - H1[x]) + ' nên bằng 7 − ' + (7 - H1[x]) + ' = ' + H1[x]; }).join('; ') + '.', { v: V('kt', K) });
  }
  function b49_thieu() {
    var M = latO(pick(KTD)).split('/').map(function (r) { return r.split(''); }), O = [], z, R, D1 = [], S1 = [];
    M.forEach(function (r, i) { r.forEach(function (c, j) { if (c === 'x') { var k = [[0, 1], [1, 0], [0, -1], [-1, 0]].filter(function (d) { return M[i + d[0]] && M[i + d[0]][j + d[1]] === 'x'; }).length; if (k === 1) O.push([i, j]); } }); }); z = pick(O); M[z[0]][z[1]] = '.';
    var w = M[0].length; R = [new Array(w + 2).fill('.')].concat(M.map(function (r) { return ['.'].concat(r, ['.']); }), [new Array(w + 2).fill('.')]);
    R.forEach(function (r, i) { r.forEach(function (c, j) { if (c === 'x' || ![[0, 1], [1, 0], [0, -1], [-1, 0]].some(function (d) { return R[i + d[0]] && R[i + d[0]][j + d[1]] === 'x'; })) return; var X = R.map(function (y) { return y.slice(); }); X[i][j] = 'x'; (duoc(X) ? D1 : S1).push([i, j]); }); });
    if (!D1.length || S1.length < 2) return b49_thieu(); var d = pick(D1), L = [d].concat(sample(S1, Math.min(3, S1.length))).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; }); L.forEach(function (x, i) { R[x[0]][x[1]] = 'abcd'[i]; });
    R = R.filter(function (r) { return r.some(function (c) { return c !== '.'; }); }); var co = R[0].map(function (_, j) { return R.some(function (r) { return r[j] !== '.'; }); }); R = R.map(function (r) { return r.filter(function (_, j) { return co[j]; }); });
    return thu('Mảnh giấy còn thiếu một ô vuông. Dán thêm ô ở chỗ nào thì gấp được hình lập phương?', L.map(function (_, i) { return 'Chỗ ' + 'ABCD'[i]; }), L.indexOf(d), 'Gấp 5 ô vàng lại thì còn hở một mặt. Ô dán ở chỗ ' + 'ABCD'[L.indexOf(d)] + ' đậy vừa mặt đó, các chỗ khác bị chồng lên mặt đã có.', { l: 'sym', v: V('kt', R.map(function (r) { return r.join(''); }).join('/')), k: R.join() });
  }
  function b49_truDai() { var r = rnd(4, 10), h = rnd(6, 20); return bd('Dán kín mặt xung quanh của hộp hình trụ bằng một tờ giấy hình chữ nhật, mép giấy vừa khít nhau. Bán kính đáy ' + r + ' cm, chiều cao ' + h + ' cm.', ['Chiều rộng tờ giấy bằng chiều cao: ' + b(h) + ' cm', 'Chiều dài tờ giấy bằng chu vi đáy: ' + b(r * 2 * 3.14) + ' cm'], 'Chu vi đáy: ' + r + ' × 2 × 3,14 = ' + n(r2(r * 6.28)) + ' (cm). Tờ giấy quấn đúng một vòng nên dài bằng chu vi đáy.', { v: V('tru', r, h, 'cm') }); }
  function b49_dayBuoc() { var K = hop3(30).map(function (x) { return x + 6; }), t = pick([20, 25, 30, 40]), x = 2 * (K[0] + K[2]), y = 2 * (K[1] + K[2]); return buoc('Một hộp quà dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm. Buộc dây một vòng theo chiều dài và một vòng theo chiều rộng, thắt nơ hết ' + t + ' cm.', ['Vòng theo chiều dài: ' + b(x) + ' cm', 'Vòng theo chiều rộng: ' + b(y) + ' cm', 'Cả sợi dây dài ' + b(x + y + t) + ' cm'], 'Vòng theo chiều dài đi qua mặt trên, mặt dưới và hai mặt bên: (' + K[0] + ' + ' + K[2] + ') × 2 = ' + x + '. Vòng theo chiều rộng: (' + K[1] + ' + ' + K[2] + ') × 2 = ' + y + '. ' + x + ' + ' + y + ' + ' + t + ' = ' + (x + y + t) + ' (cm).', { v: hinhHop(K) }); }
  function b49_hopGiay() { var c = rnd(2, 5), a = 2 * c + rnd(8, 24), r = 2 * c + rnd(5, 16); if (r >= a) return b49_hopGiay(); return buoc('Tấm bìa hình chữ nhật dài ' + a + ' cm, rộng ' + r + ' cm. Cắt bỏ ở bốn góc bốn hình vuông cạnh ' + c + ' cm rồi gấp lên thành cái hộp không nắp.', ['Hộp dài ' + b(a - 2 * c) + ' cm, rộng ' + b(r - 2 * c) + ' cm', 'Hộp cao ' + b(c) + ' cm'], 'Mỗi chiều bị bớt đi hai lần cạnh hình vuông: ' + a + ' − 2 × ' + c + ' = ' + (a - 2 * c) + '; ' + r + ' − 2 × ' + c + ' = ' + (r - 2 * c) + '. Phần gấp lên cao ' + c + ' cm.'); }
  them(49, [b49_chon, b49_dem, b49_hop, b49_noi, b49_tru, b49_soMat], [b49_doiDien, b49_xucXac, b49_thieu, b49_truDai, b49_dayBuoc, b49_hopGiay]);

  /* ---------- Bài 50. Diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật ---------- */
  function sxq(K) { return r2(2 * (K[0] + K[1]) * K[2]); }
  function stp(K) { return r2(sxq(K) + 2 * K[0] * K[1]); }
  function gXq(K, u) { return '(' + n(K[0]) + ' + ' + n(K[1]) + ') × 2 × ' + n(K[2]) + ' = ' + n(sxq(K)) + (u ? ' (' + u + ')' : ''); }
  function b50_buoc() { var K = hop3(12); return buoc('Tính diện tích xung quanh và diện tích toàn phần của hình hộp chữ nhật:', ['Chu vi đáy: ' + b(2 * (K[0] + K[1])) + ' cm', 'Diện tích xung quanh: ' + b(sxq(K)) + ' cm²', 'Diện tích một đáy: ' + b(K[0] * K[1]) + ' cm²', 'Diện tích toàn phần: ' + b(stp(K)) + ' cm²'], '(' + K[0] + ' + ' + K[1] + ') × 2 = ' + 2 * (K[0] + K[1]) + '; ' + 2 * (K[0] + K[1]) + ' × ' + K[2] + ' = ' + sxq(K) + '; ' + K[0] + ' × ' + K[1] + ' = ' + K[0] * K[1] + '; ' + sxq(K) + ' + ' + K[0] * K[1] + ' × 2 = ' + stp(K) + ' (cm²).', { v: hinhHop(K) }); }
  function hopTP() { var K = [tpk(3, 9, 1), rnd(2, 6), tpk(2, 8, 1)]; return K[0] <= K[1] ? hopTP() : K; }
  function b50_tp() { var K = hopTP(), t = Math.random() < 0.6, u = pick(['cm', 'dm', 'm']); return sd('Tính diện tích ' + (t ? 'xung quanh' : 'toàn phần') + ' của hình hộp chữ nhật:', t ? sxq(K) : stp(K), u + '²', 'Diện tích xung quanh: ' + gXq(K) + '.' + (t ? '' : ' Hai đáy: ' + n(K[0]) + ' × ' + K[1] + ' × 2 = ' + n(r2(2 * K[0] * K[1])) + '. Toàn phần: ' + n(sxq(K)) + ' + ' + n(r2(2 * K[0] * K[1])) + ' = ' + n(stp(K)) + ' (' + u + '²).'), hinhHop(K, u)); }
  function b50_bt() {
    var X = pick([['Hộp bánh dạng hình hộp chữ nhật', 'cm', 'dán giấy màu', 'xung quanh hộp', 'kín cả hộp', [20, 36], [12, 19], [5, 12]], ['Chiếc thùng tôn có nắp dạng hình hộp chữ nhật', 'dm', 'sơn', 'xung quanh thùng', 'kín cả mặt ngoài thùng', [8, 15], [5, 7], [6, 12]]]), K = [rnd(X[5][0], X[5][1]), rnd(X[6][0], X[6][1]), rnd(X[7][0], X[7][1])];
    return buoc(X[0] + ' dài ' + K[0] + ' ' + X[1] + ', rộng ' + K[1] + ' ' + X[1] + ', cao ' + K[2] + ' ' + X[1] + '.', [cl(X[2]) + ' ' + X[3] + ' thì diện tích là ' + b(sxq(K)) + ' ' + X[1] + '²', cl(X[2]) + ' ' + X[4] + ' thì diện tích là ' + b(stp(K)) + ' ' + X[1] + '²'], 'Xung quanh: ' + gXq(K) + '. Cả sáu mặt: ' + S(sxq(K)) + ' + ' + K[0] + ' × ' + K[1] + ' × 2 = ' + S(stp(K)) + ' (' + X[1] + '²).');
  }
  function b50_khongNap() { var K = [rnd(6, 15), rnd(3, 5), rnd(4, 10)], x = K[0] * K[1]; return buoc('Người thợ gò một cái thùng <b>không có nắp</b> dạng hình hộp chữ nhật.', ['Diện tích xung quanh: ' + b(sxq(K)) + ' dm²', 'Diện tích đáy: ' + b(x) + ' dm²', 'Diện tích tôn cần dùng: ' + b(sxq(K) + x) + ' dm²'], 'Thùng không nắp chỉ có một đáy. ' + gXq(K) + '; ' + K[0] + ' × ' + K[1] + ' = ' + x + '; ' + sxq(K) + ' + ' + x + ' = ' + (sxq(K) + x) + ' (dm²).', { v: hinhHop(K, 'dm') }); }
  function b50_doiDv() { var a = tpk(1, 3, 1), r = rnd(4, 9), c = rnd(3, 9) * 10, K = [r2(a * 10), r, c / 10]; if (K[0] <= r) return b50_doiDv(); return buoc('Hình hộp chữ nhật dài ' + n(a) + ' m, rộng ' + r + ' dm, cao ' + c + ' cm.', ['Đổi: ' + n(a) + ' m = ' + b(K[0]) + ' dm, ' + c + ' cm = ' + b(K[2]) + ' dm', 'Diện tích xung quanh: ' + b(sxq(K)) + ' dm²'], 'Phải đổi về cùng đơn vị trước. ' + gXq(K, 'dm²') + '.'); }
  function b50_noi() { var L = [], z = 0; while (L.length < 3 && z++ < 200) { var K = hop3(9); if (!L.some(function (x) { return sxq(x) === sxq(K); })) L.push(K); } return noi('Nối mỗi hình hộp chữ nhật với diện tích xung quanh của nó:', L.map(function (K) { return ['Dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm', sxq(K) + ' cm²']; }), L.map(function (K) { return gXq(K); }).join('; ') + '.'); }
  function b50_khung() { var K = hop3(12), T = 4 * (K[0] + K[1] + K[2]); return buoc('Dùng dây thép làm khung một hình hộp chữ nhật (chỉ làm các cạnh).', ['Có ' + b(4) + ' cạnh dài ' + K[0] + ' cm, ' + b(4) + ' cạnh dài ' + K[1] + ' cm, ' + b(4) + ' cạnh dài ' + K[2] + ' cm', 'Dây thép cần dùng dài ' + b(T) + ' cm'], 'Hình hộp chữ nhật có 12 cạnh, chia thành ba nhóm, mỗi nhóm 4 cạnh bằng nhau. (' + K.join(' + ') + ') × 4 = ' + T + ' (cm).', { v: hinhHop(K) }); }
  function b50_tim() { var K = hop3(14), P = 2 * (K[0] + K[1]); return Math.random() < 0.5 ? buoc('Hình hộp chữ nhật có diện tích xung quanh ' + sxq(K) + ' cm², chiều dài ' + K[0] + ' cm, chiều rộng ' + K[1] + ' cm.', ['Chu vi đáy: ' + b(P) + ' cm', 'Chiều cao: ' + b(K[2]) + ' cm'], '(' + K[0] + ' + ' + K[1] + ') × 2 = ' + P + '. Chiều cao = diện tích xung quanh : chu vi đáy = ' + sxq(K) + ' : ' + P + ' = ' + K[2] + ' (cm).') : buoc('Hình hộp chữ nhật có diện tích xung quanh ' + sxq(K) + ' cm², chiều cao ' + K[2] + ' cm, chiều dài ' + K[0] + ' cm.', ['Chu vi đáy: ' + b(P) + ' cm', 'Chiều dài và chiều rộng cộng lại: ' + b(P / 2) + ' cm', 'Chiều rộng: ' + b(K[1]) + ' cm'], 'Chu vi đáy: ' + sxq(K) + ' : ' + K[2] + ' = ' + P + '. Nửa chu vi: ' + P + ' : 2 = ' + P / 2 + '. Chiều rộng: ' + P / 2 + ' − ' + K[0] + ' = ' + K[1] + ' (cm).'); }
  function b50_phong() { var K = [rnd(6, 9), rnd(4, 5), pick([3, 3.5, 4])], c = tpk(5, 11, 1), t = K[0] * K[1], T = r2(sxq(K) + t - c); return bd('Phòng học dạng hình hộp chữ nhật dài ' + K[0] + ' m, rộng ' + K[1] + ' m, cao ' + n(K[2]) + ' m. Người ta quét vôi bốn bức tường và trần nhà. Các cửa rộng tất cả ' + n(c) + ' m² thì không quét.', ['Bốn bức tường: ' + b(sxq(K)) + ' m²', 'Trần nhà: ' + b(t) + ' m²', 'Diện tích cần quét vôi: ' + b(T) + ' m²'], 'Tường: ' + gXq(K) + '. Trần: ' + K[0] + ' × ' + K[1] + ' = ' + t + '. Cần quét: ' + n(sxq(K)) + ' + ' + t + ' − ' + n(c) + ' = ' + n(T) + ' (m²).'); }
  function b50_ghep() { var K = hop3(10), g = K[0] * K[1], T = 2 * stp(K) - 2 * g; return buoc('Hai hình hộp chữ nhật giống nhau, dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm. Chồng hình này lên hình kia, mặt đáy trùng khít.', ['Hình mới cao ' + b(2 * K[2]) + ' cm', 'Diện tích xung quanh hình mới: ' + b(2 * sxq(K)) + ' cm²', 'Diện tích toàn phần hình mới: ' + b(T) + ' cm²'], 'Hình mới dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + 2 * K[2] + ' cm. (' + K[0] + ' + ' + K[1] + ') × 2 × ' + 2 * K[2] + ' = ' + 2 * sxq(K) + '; ' + 2 * sxq(K) + ' + ' + K[0] + ' × ' + K[1] + ' × 2 = ' + T + ' (cm²). Hai mặt dính vào nhau không còn nằm ở ngoài.'); }
  function b50_beCa() { var K = [rnd(8, 14), rnd(4, 6), rnd(4, 7)], x = K[0] * K[1], T = sxq(K) + x, g = pick([2, 3, 5]); return buoc('Làm một bể cá bằng kính không có nắp, dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. Mỗi đề-xi-mét vuông kính giá ' + g + ' nghìn đồng.', ['Diện tích kính cần dùng: ' + b(T) + ' dm²', 'Tiền mua kính: ' + b(T * g) + ' nghìn đồng'], 'Bể không nắp có 4 mặt xung quanh và 1 đáy: ' + sxq(K) + ' + ' + x + ' = ' + T + ' (dm²). ' + g + ' × ' + T + ' = ' + S(T * g) + ' (nghìn đồng).', { v: hinhHop(K, 'dm') }); }
  function b50_gap() { var K = hop3(7), k = pick([2, 3]), t = Math.random() < 0.5, M = t ? [K[0], K[1], K[2] * k] : K.map(function (x) { return x * k; }), g = t ? k : k * k; return buoc('Hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm. ' + (t ? 'Gấp chiều cao lên ' + k + ' lần, giữ nguyên đáy.' : 'Gấp cả ba kích thước lên ' + k + ' lần.'), ['Diện tích xung quanh lúc đầu: ' + b(sxq(K)) + ' cm²', 'Diện tích xung quanh lúc sau: ' + b(sxq(M)) + ' cm²', 'Diện tích xung quanh gấp lên ' + b(g) + ' lần'], gXq(K) + '; ' + gXq(M) + '; ' + S(sxq(M)) + ' : ' + S(sxq(K)) + ' = ' + g + '.'); }
  function b50_sai() { var K = hop3(9), nm = pick(NM), u = 'cm²'; return chon(nm + ' tính diện tích xung quanh của hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm là (' + K[0] + ' + ' + K[1] + ') × ' + K[2] + ' = ' + (K[0] + K[1]) * K[2] + ' (cm²). Kết quả đúng là:', sxq(K) + ' ' + u, uniq([stp(K), K[0] * K[1] * K[2], K[0] * K[1] * 2, (K[0] + K[1]) * 4 * K[2], sxq(K) + K[0] * K[1]]).filter(function (x) { return x !== sxq(K) && x !== (K[0] + K[1]) * K[2]; }).slice(0, 3).map(function (x) { return x + ' ' + u; }), 'Bạn quên nhân 2 khi tính chu vi đáy. ' + gXq(K, 'cm²') + '.', { l: 'sym' }); }
  function b50_bia() { var K = [rnd(8, 14), rnd(5, 7), rnd(3, 8)], T = stp(K), a = pick([20, 25, 30, 32]), r = Math.ceil((T + rnd(20, 120)) / a), s = a * r; if (r >= a || s <= T) return b50_bia(); return buoc('Tờ bìa hình chữ nhật dài ' + a + ' cm, rộng ' + r + ' cm. Dùng tờ bìa làm một hộp có nắp dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm (không tính mép dán).', ['Diện tích tờ bìa: ' + b(s) + ' cm²', 'Diện tích toàn phần của hộp: ' + b(T) + ' cm²', 'Phần bìa thừa: ' + b(s - T) + ' cm²'], a + ' × ' + r + ' = ' + s + '. ' + gXq(K) + '; ' + sxq(K) + ' + ' + K[0] + ' × ' + K[1] + ' × 2 = ' + T + '. ' + s + ' − ' + T + ' = ' + (s - T) + ' (cm²).'); }
  them(50, [b50_buoc, b50_tp, b50_bt, b50_khongNap, b50_doiDv, b50_noi, b50_khung], [b50_tim, b50_phong, b50_ghep, b50_beCa, b50_gap, b50_sai, b50_bia]);

  /* ---------- Bài 51. Diện tích xung quanh và diện tích toàn phần của hình lập phương ---------- */
  function hinhLP(a, u) { return V('hhcn', a, a, a, u || 'cm'); }
  function b51_buoc() { var a = rnd(3, 15); return buoc('Tính diện tích xung quanh và diện tích toàn phần của hình lập phương cạnh ' + a + ' cm:', ['Một mặt: ' + b(a * a) + ' cm²', 'Xung quanh: ' + b(4 * a * a) + ' cm²', 'Toàn phần: ' + b(6 * a * a) + ' cm²'], a + ' × ' + a + ' = ' + a * a + '; ' + a * a + ' × 4 = ' + 4 * a * a + '; ' + a * a + ' × 6 = ' + S(6 * a * a) + ' (cm²).', { v: hinhLP(a) }); }
  function b51_tp() { var a = tpk(1, 9, 1), t = Math.random() < 0.5, k = t ? 4 : 6, u = pick(['cm', 'dm', 'm']); return sd('Hình lập phương cạnh ' + n(a) + ' ' + u + '. Tính diện tích ' + (t ? 'xung quanh' : 'toàn phần') + ':', a * a * k, u + '²', n(a) + ' × ' + n(a) + ' × ' + k + ' = ' + n(r2(a * a * k)) + ' (' + u + '²).', hinhLP(a, u)); }
  function b51_bt() { var K = pick([['Bạn Mai làm %k chiếc hộp có nắp dạng hình lập phương cạnh %a cm bằng bìa.', 'cm²', 6, [5, 12], 'bìa'], ['Bác thợ sơn mặt ngoài %k khối gỗ hình lập phương cạnh %a dm.', 'dm²', 6, [2, 6], 'cần sơn'], ['Người ta dán giấy màu xung quanh (không dán hai đáy) %k hộp hình lập phương cạnh %a cm.', 'cm²', 4, [6, 15], 'giấy màu']]), a = rnd(K[3][0], K[3][1]), k = rnd(3, 8); return buoc(K[0].replace('%k', k).replace('%a', a), ['Mỗi chiếc: ' + b(K[2] * a * a) + ' ' + K[1], 'Diện tích ' + K[4] + ' tất cả: ' + b(K[2] * a * a * k) + ' ' + K[1]], a + ' × ' + a + ' × ' + K[2] + ' = ' + K[2] * a * a + '; ' + K[2] * a * a + ' × ' + k + ' = ' + S(K[2] * a * a * k) + ' (' + K[1] + ').'); }
  function b51_khongNap() { var a = rnd(3, 12); return buoc('Một cái hộp hình lập phương <b>không có nắp</b>, cạnh ' + a + ' dm.', ['Hộp có ' + b(5) + ' mặt', 'Diện tích bìa để làm hộp: ' + b(5 * a * a) + ' dm²'], 'Không có nắp thì còn 6 − 1 = 5 mặt. ' + a + ' × ' + a + ' × 5 = ' + 5 * a * a + ' (dm²).', { v: hinhLP(a, 'dm') }); }
  function b51_noi() { var L = lay(mang(2, 12), 4), t = Math.random() < 0.5, k = t ? 4 : 6; return noi('Nối mỗi hình lập phương với diện tích ' + (t ? 'xung quanh' : 'toàn phần') + ' của nó:', L.map(function (a) { return ['Cạnh ' + a + ' cm', k * a * a + ' cm²']; }), L.map(function (a) { return a + ' × ' + a + ' × ' + k + ' = ' + k * a * a; }).join('; ') + ' (cm²).', { big: true }); }
  function b51_soSanh() { var a = rnd(4, 9), c = a + rnd(1, 3); return buoc('Hộp A hình lập phương cạnh ' + a + ' cm, hộp B hình lập phương cạnh ' + c + ' cm.', ['Diện tích toàn phần hộp A: ' + b(6 * a * a) + ' cm²', 'Diện tích toàn phần hộp B: ' + b(6 * c * c) + ' cm²', 'Hộp B hơn hộp A ' + b(6 * c * c - 6 * a * a) + ' cm²'], a + ' × ' + a + ' × 6 = ' + 6 * a * a + '; ' + c + ' × ' + c + ' × 6 = ' + 6 * c * c + '; ' + 6 * c * c + ' − ' + 6 * a * a + ' = ' + (6 * c * c - 6 * a * a) + ' (cm²).'); }
  function b51_khung() { var a = tpk(2, 15, 1); return bd('Dùng dây thép làm khung một hình lập phương cạnh ' + n(a) + ' cm.', ['Hình lập phương có ' + b(12) + ' cạnh bằng nhau', 'Dây thép dài ' + b(12 * a) + ' cm'], n(a) + ' × 12 = ' + n(r2(12 * a)) + ' (cm).', { v: hinhLP(a) }); }
  function b51_timCanh() { var a = rnd(3, 12), t = Math.random() < 0.5, k = t ? 4 : 6; return buoc('Hình lập phương có diện tích ' + (t ? 'xung quanh' : 'toàn phần') + ' là ' + k * a * a + ' cm².', ['Diện tích một mặt: ' + b(a * a) + ' cm²', 'Cạnh hình lập phương: ' + b(a) + ' cm', 'Diện tích ' + (t ? 'toàn phần' : 'xung quanh') + ': ' + b((10 - k) * a * a) + ' cm²'], k * a * a + ' : ' + k + ' = ' + a * a + '. Vì ' + a + ' × ' + a + ' = ' + a * a + ' nên cạnh là ' + a + ' cm. ' + a * a + ' × ' + (10 - k) + ' = ' + (10 - k) * a * a + ' (cm²).'); }
  function b51_gap() { var a = rnd(2, 6), k = pick([2, 3]), t = Math.random() < 0.5, h = t ? 4 : 6; return buoc('Hình lập phương A cạnh ' + a + ' cm. Hình lập phương B có cạnh gấp ' + k + ' lần cạnh hình A.', ['Cạnh hình B: ' + b(a * k) + ' cm', 'Diện tích ' + (t ? 'xung quanh' : 'toàn phần') + ' hình A: ' + b(h * a * a) + ' cm², hình B: ' + b(h * a * a * k * k) + ' cm²', 'Diện tích hình B gấp ' + b(k * k) + ' lần diện tích hình A'], a + ' × ' + k + ' = ' + a * k + '; ' + a + ' × ' + a + ' × ' + h + ' = ' + h * a * a + '; ' + a * k + ' × ' + a * k + ' × ' + h + ' = ' + S(h * a * a * k * k) + '. Cạnh gấp ' + k + ' lần thì diện tích gấp ' + k + ' × ' + k + ' = ' + k * k + ' lần.'); }
  function b51_ghep() { var a = rnd(2, 8), m = rnd(2, 4), T = (4 * m + 2) * a * a; return buoc('Xếp ' + m + ' hình lập phương cạnh ' + a + ' cm sát nhau thành một hàng, được một hình hộp chữ nhật.', ['Hình hộp dài ' + b(m * a) + ' cm, rộng ' + b(a) + ' cm, cao ' + b(a) + ' cm', 'Diện tích toàn phần của hình hộp: ' + b(T) + ' cm²'], 'Xung quanh: (' + m * a + ' + ' + a + ') × 2 × ' + a + ' = ' + 2 * (m * a + a) * a + '. Hai đáy: ' + m * a + ' × ' + a + ' × 2 = ' + 2 * m * a * a + '. Toàn phần: ' + 2 * (m * a + a) * a + ' + ' + 2 * m * a * a + ' = ' + S(T) + ' (cm²).', { v: V('kh', new Array(m + 1).join('1')) }); }
  function b51_soSanhHop() { var a = rnd(4, 9), h = [a + rnd(1, 3), a - rnd(1, 2), a + rnd(-1, 2)], x = 6 * a * a, y = stp(h); if (x === y || h[2] < 2) return b51_soSanhHop(); return buoc('Hộp lập phương cạnh ' + a + ' cm. Hộp chữ nhật dài ' + h[0] + ' cm, rộng ' + h[1] + ' cm, cao ' + h[2] + ' cm.', ['Diện tích toàn phần hộp lập phương: ' + b(x) + ' cm²', 'Diện tích toàn phần hộp chữ nhật: ' + b(y) + ' cm²', 'Làm hộp ' + (x > y ? 'lập phương' : 'chữ nhật') + ' tốn nhiều bìa hơn ' + b(Math.abs(x - y)) + ' cm²'], a + ' × ' + a + ' × 6 = ' + x + '. ' + gXq(h) + '; ' + sxq(h) + ' + ' + h[0] + ' × ' + h[1] + ' × 2 = ' + y + '. Hiệu: ' + Math.max(x, y) + ' − ' + Math.min(x, y) + ' = ' + Math.abs(x - y) + ' (cm²).'); }
  function b51_khoet() { var a = rnd(4, 10), c = rnd(1, 3); if (c * 2 >= a) c = 1; return buoc('Khối gỗ hình lập phương cạnh ' + a + ' cm. Người ta cắt bỏ ở một đỉnh một hình lập phương nhỏ cạnh ' + c + ' cm.', ['Diện tích toàn phần của khối gỗ lúc đầu: ' + b(6 * a * a) + ' cm²', 'Mất đi 3 mặt nhỏ: ' + b(3 * c * c) + ' cm², lộ ra 3 mặt nhỏ mới: ' + b(3 * c * c) + ' cm²', 'Diện tích mặt ngoài khối gỗ còn lại: ' + b(6 * a * a) + ' cm²'], 'Cắt ở đỉnh thì mất 3 mặt nhỏ nhưng lại lộ ra đúng 3 mặt nhỏ bằng thế, nên diện tích mặt ngoài không đổi: ' + a + ' × ' + a + ' × 6 = ' + 6 * a * a + ' (cm²).'); }
  function b51_sai() { var a = rnd(3, 9), nm = pick(NM); if (a === 4 || a === 6) a = 5; return chon('Hình lập phương cạnh ' + a + ' cm. ' + nm + ' tính diện tích toàn phần là ' + a + ' × ' + a + ' × 4 = ' + 4 * a * a + ' (cm²). Kết quả đúng là:', 6 * a * a + ' cm²', uniq([a * a * a, 6 * a, 12 * a, 5 * a * a, 8 * a * a]).filter(function (x) { return x !== 6 * a * a && x !== 4 * a * a; }).slice(0, 3).map(function (x) { return x + ' cm²'; }), 'Bạn mới tính 4 mặt xung quanh. Toàn phần có 6 mặt: ' + a + ' × ' + a + ' × 6 = ' + 6 * a * a + ' (cm²).', { l: 'sym' }); }
  them(51, [b51_buoc, b51_tp, b51_bt, b51_khongNap, b51_noi, b51_soSanh, b51_khung], [b51_timCanh, b51_gap, b51_ghep, b51_soSanhHop, b51_khoet, b51_sai]);

  /* ---------- Bài 52. Thể tích của hình hộp chữ nhật ---------- */
  function vh(K) { return r2(K[0] * K[1] * K[2]); }
  function gV(K, u) { return K.map(n).join(' × ') + ' = ' + n(vh(K)) + (u ? ' (' + u + ')' : ''); }
  function b52_tinh() { var K = hop3(12), u = pick(['cm', 'dm', 'm']); return buoc('Tính thể tích hình hộp chữ nhật:', ['Diện tích đáy: ' + b(K[0] * K[1]) + ' ' + u + '²', 'Thể tích: ' + b(vh(K)) + ' ' + u + '³'], 'Thể tích = dài × rộng × cao = ' + gV(K, u + '³') + '.', { v: hinhHop(K, u) }); }
  function b52_tp() { var K = hopTP(), u = pick(['cm', 'dm', 'm']); return sd('Tính thể tích hình hộp chữ nhật:', vh(K), u + '³', gV(K, u + '³') + '.', hinhHop(K, u)); }
  function b52_be() { var K = [rnd(8, 15), rnd(4, 7), rnd(4, 9)]; return buoc('Bể cá dạng hình hộp chữ nhật, đo ở trong lòng bể dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. Biết 1 lít = 1 dm³.', ['Thể tích bể: ' + b(vh(K)) + ' dm³', 'Bể chứa được nhiều nhất ' + b(vh(K)) + ' lít nước'], gV(K, 'dm³') + ' = ' + vh(K) + ' lít.'); }
  function b52_tim() { var K = hop3(12), v = vh(K), s = K[0] * K[1]; return buoc('Hình hộp chữ nhật có thể tích ' + S(v) + ' cm³, chiều dài ' + K[0] + ' cm, chiều rộng ' + K[1] + ' cm.', ['Diện tích đáy: ' + b(s) + ' cm²', 'Chiều cao: ' + b(K[2]) + ' cm'], K[0] + ' × ' + K[1] + ' = ' + s + '. Chiều cao = thể tích : diện tích đáy = ' + S(v) + ' : ' + s + ' = ' + K[2] + ' (cm).'); }
  function b52_doiDv() { var a = tpk(1, 2, 1), K = [r2(a * 10), rnd(3, 9), rnd(3, 9)]; return buoc('Hình hộp chữ nhật dài ' + n(a) + ' m, rộng ' + K[1] * 10 + ' cm, cao ' + K[2] + ' dm.', ['Đổi: ' + n(a) + ' m = ' + b(K[0]) + ' dm, ' + K[1] * 10 + ' cm = ' + b(K[1]) + ' dm', 'Thể tích: ' + b(vh(K)) + ' dm³'], 'Đổi về cùng đơn vị rồi mới nhân: ' + gV(K, 'dm³') + '.'); }
  function b52_noi() { var L = [], z = 0; while (L.length < 4 && z++ < 300) { var K = hop3(9); if (!L.some(function (x) { return vh(x) === vh(K); })) L.push(K); } return noi('Nối ba kích thước của hình hộp chữ nhật với thể tích của nó:', L.map(function (K) { return [K.join(' cm; ') + ' cm', vh(K) + ' cm³']; }), 'Nhân ba kích thước với nhau: ' + L.map(function (K) { return gV(K); }).join('; ') + '.', { big: true }); }
  function b52_bt() { var X = pick([['Một viên gạch hình hộp chữ nhật', 'cm', [20, 22], [10, 11], [5, 6], 'viên gạch', [10, 20, 50]], ['Một thỏi sô-cô-la hình hộp chữ nhật', 'cm', [12, 15], [6, 8], [1, 2], 'thỏi', [4, 5, 6]], ['Một kiện hàng hình hộp chữ nhật', 'dm', [6, 10], [4, 5], [2, 4], 'kiện', [5, 8, 10]]]), K = [rnd(X[2][0], X[2][1]), rnd(X[3][0], X[3][1]), rnd(X[4][0], X[4][1])], k = pick(X[6]); return buoc(X[0] + ' dài ' + K[0] + ' ' + X[1] + ', rộng ' + K[1] + ' ' + X[1] + ', cao ' + K[2] + ' ' + X[1] + '.', ['Thể tích một ' + X[5] + ': ' + b(vh(K)) + ' ' + X[1] + '³', 'Thể tích ' + k + ' ' + X[5] + ': ' + b(vh(K) * k) + ' ' + X[1] + '³'], gV(K) + '; ' + S(vh(K)) + ' × ' + k + ' = ' + S(vh(K) * k) + ' (' + X[1] + '³).'); }
  function b52_da() { var K = [rnd(3, 6) * 10, rnd(2, 3) * 10, 0], h = rnd(12, 20), d = rnd(1, 4), s = K[0] * K[1]; if (K[1] >= K[0]) return b52_da(); return buoc('Bể kính dạng hình hộp chữ nhật, đáy dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, mực nước cao ' + h + ' cm. Thả chìm một hòn đá vào thì mực nước cao ' + (h + d) + ' cm.', ['Mực nước dâng thêm ' + b(d) + ' cm', 'Thể tích hòn đá: ' + b(s * d) + ' cm³ = ' + b(s * d / 1000) + ' dm³'], (h + d) + ' − ' + h + ' = ' + d + ' (cm). Phần nước dâng lên có thể tích đúng bằng hòn đá: ' + K[0] + ' × ' + K[1] + ' × ' + d + ' = ' + S(s * d) + ' (cm³) = ' + n(s * d / 1000) + ' dm³.', { comma: 1 }); }
  function b52_phanTram() { var K = [rnd(8, 15), rnd(4, 8), rnd(5, 10)], p = pick([25, 40, 50, 60, 75, 80]), v = vh(K), x = v * p / 100; if (K[1] >= K[0] || !Number.isInteger(x)) return b52_phanTram(); return buoc('Bể nước dạng hình hộp chữ nhật, trong lòng bể dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. ' + p + '% thể tích bể đang có nước (1 lít = 1 dm³).', ['Thể tích bể: ' + b(v) + ' dm³', 'Trong bể có ' + b(x) + ' lít nước', 'Cần đổ thêm ' + b(v - x) + ' lít thì đầy bể'], gV(K) + '; ' + S(v) + ' : 100 × ' + p + ' = ' + S(x) + '; ' + S(v) + ' − ' + S(x) + ' = ' + S(v - x) + ' (lít).'); }
  function b52_khoiL() { var a = rnd(8, 15), r = rnd(3, 6), c = rnd(6, 12), x = rnd(3, a - 3), y = rnd(2, c - 2), T = a * r * c, z = x * r * y; return buoc('Khối gỗ hình hộp chữ nhật dài ' + a + ' cm, rộng ' + r + ' cm, cao ' + c + ' cm. Cưa bỏ ở góc trên một khối hình hộp dài ' + x + ' cm, rộng ' + r + ' cm, cao ' + y + ' cm.', ['Thể tích khối gỗ lúc đầu: ' + b(T) + ' cm³', 'Thể tích phần cưa bỏ: ' + b(z) + ' cm³', 'Thể tích còn lại: ' + b(T - z) + ' cm³'], a + ' × ' + r + ' × ' + c + ' = ' + T + '; ' + x + ' × ' + r + ' × ' + y + ' = ' + z + '; ' + T + ' − ' + z + ' = ' + (T - z) + ' (cm³).'); }
  function b52_xepHop() { var h = [rnd(2, 5), rnd(2, 4), rnd(2, 4)], k = [rnd(3, 6), rnd(2, 5), rnd(2, 4)], K = [h[0] * k[0], h[1] * k[1], h[2] * k[2]]; if (h[0] <= h[1] || K[0] <= K[1]) return b52_xepHop(); return buoc('Xếp các hộp nhỏ dài ' + h[0] + ' dm, rộng ' + h[1] + ' dm, cao ' + h[2] + ' dm vào đầy một thùng dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm, hộp nhỏ đặt cùng chiều với thùng.', ['Theo chiều dài xếp được ' + b(k[0]) + ' hộp, theo chiều rộng ' + b(k[1]) + ' hộp', 'Xếp được ' + b(k[2]) + ' lớp', 'Thùng chứa được ' + b(k[0] * k[1] * k[2]) + ' hộp nhỏ'], K[0] + ' : ' + h[0] + ' = ' + k[0] + '; ' + K[1] + ' : ' + h[1] + ' = ' + k[1] + '; ' + K[2] + ' : ' + h[2] + ' = ' + k[2] + '. Tất cả: ' + k[0] + ' × ' + k[1] + ' × ' + k[2] + ' = ' + k[0] * k[1] * k[2] + ' (hộp).'); }
  function b52_voi() { var K = [pick([10, 12, 15, 20]), pick([5, 6, 8]), pick([5, 10])], v = vh(K), q = pick([10, 15, 20, 25, 30]); if (v % q) return b52_voi(); return buoc('Bể không có nước, trong lòng dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. Vòi nước mỗi phút chảy vào bể ' + q + ' lít (1 lít = 1 dm³).', ['Thể tích bể: ' + b(v) + ' dm³ = ' + b(v) + ' lít', 'Sau ' + b(v / q) + ' phút thì đầy bể'], gV(K, 'dm³') + '. ' + S(v) + ' : ' + q + ' = ' + v / q + ' (phút).'); }
  function b52_doDay() { var a = rnd(6, 12), r = rnd(3, 5), h = pick([0.2, 0.1, 0.3, 0.5]), v = r2(a * r * h), k = pick([4, 5]); if (v <= k) return b52_doDay(); return bd('Một sân hình chữ nhật dài ' + a + ' m, rộng ' + r + ' m. Người ta đổ cát lên sân thành lớp dày ' + n(h * 10) + ' dm. Mỗi xe chở ' + k + ' m³ cát.', ['Lớp cát dày ' + b(h) + ' m', 'Thể tích cát: ' + b(v) + ' m³', 'Cần ít nhất ' + b(Math.ceil(v / k)) + ' chuyến xe'], n(r2(h * 10)) + ' dm = ' + n(h) + ' m. ' + a + ' × ' + r + ' × ' + n(h) + ' = ' + n(v) + ' (m³). ' + n(v) + ' : ' + k + (v % k ? ' được ' + Math.floor(v / k) + ' và còn dư nên cần ' + Math.ceil(v / k) : ' = ' + v / k) + ' chuyến.'); }
  function b52_sai() { var a = tpk(1, 2, 1), K = [r2(a * 10), rnd(4, 8), rnd(3, 6)], nm = pick(NM), t = r2(a * K[1] * K[2]); return chon(nm + ' tính thể tích hình hộp chữ nhật dài ' + n(a) + ' m, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm là ' + n(a) + ' × ' + K[1] + ' × ' + K[2] + ' = ' + n(t) + ' (dm³). Kết quả đúng là:', S(vh(K)) + ' dm³', lay([S(sxq(K)) + ' dm³', S(r2(vh(K) * 10)) + ' dm³', n(r2(t / 10)) + ' dm³', S(r2(vh(K) * 100)) + ' dm³'], 3), 'Ba kích thước chưa cùng đơn vị. ' + n(a) + ' m = ' + K[0] + ' dm nên thể tích là ' + gV(K, 'dm³') + '.', { l: 'sym' }); }
  them(52, [b52_tinh, b52_tp, b52_be, b52_tim, b52_doiDv, b52_noi, b52_bt], [b52_da, b52_phanTram, b52_khoiL, b52_xepHop, b52_voi, b52_doDay, b52_sai]);

  /* ---------- Bài 53. Thể tích của hình lập phương ---------- */
  function b53_tinh() { var a = rnd(2, 12), u = pick(['cm', 'dm', 'm']); return so('Tính thể tích hình lập phương:', a * a * a, u + '³', 'Thể tích = cạnh × cạnh × cạnh = ' + a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a) + ' (' + u + '³).', hinhLP(a, u)); }
  function b53_tp() { var a = pick([0.5, 0.4, 0.8, 1.2, 1.5, 2.5, 3.5, 0.6, 1.1]), u = pick(['dm', 'm']); return bd('Hình lập phương cạnh ' + n(a) + ' ' + u + '.', ['Diện tích một mặt: ' + b(a * a) + ' ' + u + '²', 'Thể tích: ' + b(a * a * a) + ' ' + u + '³'], n(a) + ' × ' + n(a) + ' = ' + n(r2(a * a)) + '; ' + n(r2(a * a)) + ' × ' + n(a) + ' = ' + n(r2(a * a * a)) + ' (' + u + '³).', { v: hinhLP(a, u) }); }
  function b53_nang() { var K = pick([['Khối sắt', 7.8, 'g', 'cm', [2, 3, 5, 10]], ['Khối nhôm', 2.7, 'g', 'cm', [2, 3, 4, 5, 10]], ['Khối đồng', 8.9, 'g', 'cm', [2, 3, 5, 10]], ['Khối gỗ', 0.7, 'kg', 'dm', [2, 3, 5]], ['Khối đá', 2.7, 'kg', 'dm', [2, 3, 5]], ['Khối bê tông', 2.4, 'kg', 'dm', [2, 3, 5]], ['Khối nước đá', 0.9, 'kg', 'dm', [2, 3, 4]]]), a = pick(K[4]), v = a * a * a; return bd(K[0] + ' hình lập phương cạnh ' + a + ' ' + K[3] + '. Mỗi ' + (K[3] === 'cm' ? 'xăng-ti-mét' : 'đề-xi-mét') + ' khối nặng ' + n(K[1]) + ' ' + K[2] + '.', ['Thể tích: ' + b(v) + ' ' + K[3] + '³', K[0] + ' nặng ' + b(v * K[1]) + ' ' + K[2]], a + ' × ' + a + ' × ' + a + ' = ' + S(v) + '; ' + n(K[1]) + ' × ' + S(v) + ' = ' + n(r2(v * K[1])) + ' (' + K[2] + ').'); }
  function b53_noi() { var L = lay(mang(1, 10), 4); return noi('Nối mỗi hình lập phương với thể tích của nó:', L.map(function (a) { return ['Cạnh ' + a + ' dm', S(a * a * a) + ' dm³']; }), L.map(function (a) { return a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a); }).join('; ') + ' (dm³).', { big: true }); }
  function b53_be() { var a = rnd(3, 9), p = pick([50, 25, 75, 20]); return bd('Bể nước hình lập phương, cạnh trong lòng bể ' + a + ' dm. Mực nước cao bằng ' + (p === 100 ? 'cả' : p + '%') + ' chiều cao của bể (1 lít = 1 dm³).', ['Bể đầy thì chứa ' + b(a * a * a) + ' lít', 'Trong bể đang có ' + b(a * a * a * p / 100) + ' lít nước'], a + ' × ' + a + ' × ' + a + ' = ' + a * a * a + ' (dm³) = ' + a * a * a + ' lít. ' + (p === 100 ? 'Bể đang đầy.' : a * a * a + ' : 100 × ' + p + ' = ' + n(a * a * a * p / 100) + ' (lít).')); }
  function b53_soSanh() { var a = rnd(2, 9), c = a + rnd(1, 3), u = pick(['cm', 'dm']); if (c > 10) return b53_soSanh(); return buoc('Hộp A hình lập phương cạnh ' + a + ' ' + u + ', hộp B hình lập phương cạnh ' + c + ' ' + u + '.', ['Thể tích hộp A: ' + b(a * a * a) + ' ' + u + '³', 'Thể tích hộp B: ' + b(c * c * c) + ' ' + u + '³', 'Hộp B hơn hộp A ' + b(c * c * c - a * a * a) + ' ' + u + '³'], a + ' × ' + a + ' × ' + a + ' = ' + a * a * a + '; ' + c + ' × ' + c + ' × ' + c + ' = ' + S(c * c * c) + '; ' + S(c * c * c) + ' − ' + a * a * a + ' = ' + (c * c * c - a * a * a) + ' (' + u + '³).'); }
  function b53_khung() { var a = rnd(2, 10), T = pick([['Người ta dùng ', ' cm dây thép vừa đủ làm khung một hình lập phương.', 'cm'], ['Bạn An dùng hết ', ' cm ống hút để ghép khung một hình lập phương.', 'cm'], ['Bác thợ hàn dùng hết ', ' dm thanh sắt để làm khung một hình lập phương.', 'dm']]), u = T[2]; return buoc(T[0] + 12 * a + T[1], ['Mỗi cạnh dài ' + b(a) + ' ' + u, 'Thể tích hình lập phương đó: ' + b(a * a * a) + ' ' + u + '³'], 'Hình lập phương có 12 cạnh bằng nhau: ' + 12 * a + ' : 12 = ' + a + ' (' + u + '). ' + a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a) + ' (' + u + '³).'); }
  function b53_timCanh() { var a = rnd(2, 10), u = pick(['cm', 'dm']), g = rnd(0, 1); return buoc((g ? 'Chiếc hộp hình lập phương' : 'Hình lập phương') + ' có thể tích ' + S(a * a * a) + ' ' + u + '³.', ['Vì ' + b(a) + ' × ' + b(a) + ' × ' + b(a) + ' = ' + S(a * a * a) + ' nên cạnh dài ' + b(a) + ' ' + u, g ? 'Diện tích xung quanh: ' + b(4 * a * a) + ' ' + u + '²' : 'Diện tích toàn phần: ' + b(6 * a * a) + ' ' + u + '²'], 'Thử các số 2, 3, 4, 5, …: ' + a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a) + '. Diện tích ' + (g ? 'xung quanh' : 'toàn phần') + ': ' + a + ' × ' + a + ' × ' + (g ? 4 : 6) + ' = ' + (g ? 4 : 6) * a * a + ' (' + u + '²).'); }
  function b53_tuStp() { var a = rnd(2, 10), u = pick(['cm', 'dm', 'm']), k = pick([4, 6]); return buoc('Hình lập phương có diện tích ' + (k === 4 ? 'xung quanh' : 'toàn phần') + ' ' + k * a * a + ' ' + u + '².', ['Diện tích một mặt: ' + b(a * a) + ' ' + u + '²', 'Cạnh: ' + b(a) + ' ' + u, 'Thể tích: ' + b(a * a * a) + ' ' + u + '³'], (k === 4 ? 'Diện tích xung quanh là 4 mặt: ' : 'Diện tích toàn phần là 6 mặt: ') + k * a * a + ' : ' + k + ' = ' + a * a + ' = ' + a + ' × ' + a + '. Thể tích: ' + a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a) + ' (' + u + '³).'); }
  function b53_gap() { var a = rnd(2, 6), k = pick([2, 2, 3, 4]), u = pick(['cm', 'dm']), v = a * a * a; if (a * k > 15) return b53_gap(); return buoc('Hình lập phương A cạnh ' + a + ' ' + u + '. Hình lập phương B có cạnh gấp ' + k + ' lần cạnh hình A.', ['Thể tích hình A: ' + b(v) + ' ' + u + '³', 'Thể tích hình B: ' + b(v * k * k * k) + ' ' + u + '³', 'Thể tích hình B gấp ' + b(k * k * k) + ' lần thể tích hình A'], a + ' × ' + a + ' × ' + a + ' = ' + v + '; ' + a * k + ' × ' + a * k + ' × ' + a * k + ' = ' + S(v * k * k * k) + '. Cạnh gấp ' + k + ' lần thì thể tích gấp ' + k + ' × ' + k + ' × ' + k + ' = ' + k * k * k + ' lần.'); }
  function b53_trungBinh() { var m = rnd(5, 9), d = rnd(1, 3), K = [m + d, m - rnd(0, 1), 0]; K[2] = 3 * m - K[0] - K[1]; if (K[2] < 2 || (K[0] === m && K[1] === m)) return b53_trungBinh(); return buoc('Hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm. Hình lập phương có cạnh bằng trung bình cộng ba kích thước đó.', ['Cạnh hình lập phương: ' + b(m) + ' cm', 'Thể tích hình hộp chữ nhật: ' + b(vh(K)) + ' cm³', 'Thể tích hình lập phương: ' + b(m * m * m) + ' cm³'], '(' + K.join(' + ') + ') : 3 = ' + m + '. ' + gV(K) + '; ' + m + ' × ' + m + ' × ' + m + ' = ' + m * m * m + ' (cm³).'); }
  function b53_xep() { var c = pick([2, 3, 4, 5, 10]), k = rnd(2, 6), a = c * k; return buoc('Xếp các hộp nhỏ hình lập phương cạnh ' + c + ' cm vào đầy một thùng hình lập phương cạnh ' + (a % 10 ? a + ' cm' : a / 10 + ' dm') + '.', ['Mỗi cạnh thùng xếp được ' + b(k) + ' hộp', 'Thùng chứa được ' + b(k * k * k) + ' hộp'], (a % 10 ? '' : a / 10 + ' dm = ' + a + ' cm. ') + a + ' : ' + c + ' = ' + k + '. ' + k + ' × ' + k + ' × ' + k + ' = ' + k * k * k + ' (hộp).'); }
  function b53_duc() { var X = pick([[[9, 8, 3], 6], [[16, 4, 1], 4], [[9, 3, 1], 3], [[25, 10, 4], 10], [[16, 8, 4], 8], [[12, 6, 3], 6], [[32, 4, 4], 8], [[8, 4, 2], 4], [[16, 2, 2], 4], [[25, 5, 1], 5], [[18, 4, 3], 6], [[9, 6, 4], 6], [[12, 9, 2], 6], [[16, 16, 2], 8], [[32, 8, 2], 8], [[20, 10, 5], 10], [[25, 20, 2], 10], [[50, 5, 4], 10], [[27, 9, 3], 9], [[24, 12, 6], 12], [[18, 12, 8], 12], [[49, 7, 1], 7]]), K = X[0], a = X[1]; return buoc('Nấu chảy một thanh kim loại dạng hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm rồi đúc thành một khối lập phương (không hao hụt).', ['Thể tích thanh kim loại: ' + b(vh(K)) + ' cm³', 'Cạnh khối lập phương: ' + b(a) + ' cm'], gV(K, 'cm³') + '. Khối mới cũng có thể tích ' + S(vh(K)) + ' cm³. Vì ' + a + ' × ' + a + ' × ' + a + ' = ' + S(a * a * a) + ' nên cạnh là ' + a + ' cm.'); }
  function b53_sai() { var a = rnd(4, 9), nm = pick(NM); return chon(nm + ' tính thể tích hình lập phương cạnh ' + a + ' cm là ' + a + ' × 3 = ' + 3 * a + ' (cm³). Kết quả đúng là:', a * a * a + ' cm³', uniq([a * a, 6 * a * a, 12 * a, a * a * 4]).filter(function (x) { return x !== a * a * a; }).slice(0, 3).map(function (x) { return x + ' cm³'; }), 'Phải nhân cạnh với chính nó: ' + a + ' × ' + a + ' × ' + a + ' = ' + a * a * a + ' (cm³), không phải lấy cạnh nhân 3.', { l: 'sym' }); }
  them(53, [b53_tinh, b53_tp, b53_nang, b53_noi, b53_be, b53_soSanh, b53_khung], [b53_timCanh, b53_tuStp, b53_gap, b53_trungBinh, b53_xep, b53_duc, b53_sai]);

  /* ---------- Bài 54. Thực hành tính toán và ước lượng thể tích một số hình khối ---------- */
  function b54_uoc() { var A = [pick([20, 30, 40, 50]), 10, pick([5, 10, 20])], K = [r2(A[0] + pick([-0.2, 0.3, -0.4, 0.2])), r2(A[1] + pick([-0.1, 0.2, -0.3])), r2(A[2] + pick([0.1, -0.2, 0.3]))]; return buoc('Chiếc hộp dài ' + n(K[0]) + ' cm, rộng ' + n(K[1]) + ' cm, cao ' + n(K[2]) + ' cm. Ước lượng thể tích bằng cách làm tròn mỗi số đo đến hàng đơn vị:', ['Coi hộp dài ' + b(A[0]) + ' cm, rộng ' + b(A[1]) + ' cm, cao ' + b(A[2]) + ' cm', 'Thể tích khoảng ' + b(vh(A)) + ' cm³'], K.map(function (x, i) { return n(x) + ' gần ' + A[i]; }).join('; ') + '. ' + gV(A, 'cm³') + '.'); }
  function b54_vat() { var L = lay([['Viên xúc xắc', '4 cm³'], ['Hộp sữa nhỏ', '180 cm³'], ['Hộp phấn', '1 dm³'], ['Thùng mì tôm', '20 dm³'], ['Tủ quần áo', '2 m³'], ['Phòng học', '160 m³']], 4); return noi('Nối mỗi đồ vật với thể tích hợp lí của nó:', L, 'So với đồ vật quen thuộc: 1 cm³ nhỏ như viên xúc xắc bé, 1 dm³ chứa được 1 lít nước, 1 m³ bằng một cái hộp mỗi chiều dài 1 m.', { big: true }); }
  function b54_da() { var a = rnd(20, 60) * 10, d = rnd(3, 18) * 10; return buoc('Bình chia độ đang có ' + a + ' ml nước. Thả chìm một hòn đá vào thì mực nước chỉ ' + (a + d) + ' ml. Biết 1 ml = 1 cm³.', ['Nước dâng thêm ' + b(d) + ' ml', 'Thể tích hòn đá: ' + b(d) + ' cm³'], (a + d) + ' − ' + a + ' = ' + d + ' (ml). Hòn đá chiếm chỗ của nước nên thể tích của nó bằng ' + d + ' cm³.'); }
  function b54_do() { var K = [rnd(14, 25), rnd(8, 13), rnd(4, 9)]; return bd(pick(NM) + ' đo hộp bút dạng hình hộp chữ nhật: dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm.', ['Thể tích hộp bút: ' + b(vh(K)) + ' cm³', 'Viết theo đề-xi-mét khối: ' + b(vh(K) / 1000) + ' dm³'], gV(K, 'cm³') + '. ' + S(vh(K)) + ' : 1 000 = ' + n(vh(K) / 1000) + ' (dm³).', { v: hinhHop(K) }); }
  function b54_chonUoc() { var x = pick([['Bể cá nhỏ để bàn', '24 dm³', ['24 cm³', '24 m³', '2 400 dm³']], ['Hộp khăn giấy', '2 dm³', ['2 cm³', '2 m³', '200 dm³']], ['Cục tẩy', '12 cm³', ['12 dm³', '12 m³', '1 200 cm³']], ['Phòng ngủ', '40 m³', ['40 dm³', '40 cm³', '4 m³']], ['Quả bóng bàn', '33 cm³', ['33 dm³', '3 300 cm³', '33 m³']], ['Chiếc vali du lịch', '60 dm³', ['60 cm³', '60 m³', '6 cm³']]]); return chon(x[0] + ' có thể tích khoảng bao nhiêu?', x[1], x[2], 'Hình dung bằng vật quen thuộc: 1 cm³ như viên xúc xắc bé, 1 dm³ như hộp sữa 1 lít, 1 m³ như một cái hộp mỗi chiều dài 1 m. ' + x[0] + ' khoảng ' + x[1] + '.', { l: 'sym' }); }
  function b54_bi() { var k = pick([5, 8, 10, 20]), v = rnd(3, 9), a = rnd(20, 40) * 10; return buoc('Một bình có ' + a + ' ml nước. Thả ' + k + ' viên bi giống nhau vào thì mực nước chỉ ' + (a + k * v) + ' ml (1 ml = 1 cm³).', ['Cả ' + k + ' viên bi có thể tích ' + b(k * v) + ' cm³', 'Mỗi viên bi có thể tích ' + b(v) + ' cm³', 'Thả thêm ' + k + ' viên nữa thì mực nước chỉ ' + b(a + 2 * k * v) + ' ml'], (a + k * v) + ' − ' + a + ' = ' + k * v + '; ' + k * v + ' : ' + k + ' = ' + v + '; ' + (a + k * v) + ' + ' + k * v + ' = ' + (a + 2 * k * v) + '.'); }
  function b54_phong() { var K = [rnd(7, 10), rnd(5, 6), pick([3, 4])], h = pick([28, 30, 32, 35, 36, 40]), v = vh(K), t = Math.floor(v / 4); return buoc('Phòng học dài ' + K[0] + ' m, rộng ' + K[1] + ' m, cao ' + K[2] + ' m. Mỗi người trong phòng cần ít nhất 4 m³ không khí.', ['Thể tích phòng: ' + b(v) + ' m³', 'Phòng có nhiều nhất ' + b(t) + ' người'], gV(K, 'm³') + '. ' + v + ' : 4 = ' + t + (v % 4 ? ' (dư ' + v % 4 + ')' : '') + ', vậy nhiều nhất ' + t + ' người.'); }
  function b54_binh() { var k = pick([180, 200, 250, 150]), K = [rnd(2, 3) * 10, 10, rnd(1, 3) * 10], v = vh(K); if (K[0] <= 10 || v % k) return b54_binh(); return buoc('Bình nước dạng hình hộp chữ nhật, trong lòng dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm, đang đầy nước. Rót ra các cốc ' + k + ' ml (1 ml = 1 cm³).', ['Trong bình có ' + b(v) + ' cm³ nước', 'Rót được đầy ' + b(v / k) + ' cốc'], gV(K, 'cm³') + '. ' + S(v) + ' : ' + k + ' = ' + v / k + ' (cốc).'); }
  them(54, [b54_uoc, b54_vat, b54_da, b54_do, b54_chonUoc, b52_bt, b46_donVi], [b54_bi, b54_phong, b54_binh, b52_da, b52_xepHop, b52_doDay, b53_xep]);

  /* ---------- Bài 55. Luyện tập chung ---------- */
  function b55_du() { var K = hop3(9), t = Math.random() < 0.5; if (t) { var a = rnd(3, 9); K = [a, a, a]; } return buoc((t ? 'Hình lập phương cạnh ' + K[0] + ' cm' : 'Hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm') + '. Tính:', ['Diện tích xung quanh: ' + b(sxq(K)) + ' cm²', 'Diện tích toàn phần: ' + b(stp(K)) + ' cm²', 'Thể tích: ' + b(vh(K)) + ' cm³'], gXq(K) + '; ' + S(sxq(K)) + ' + ' + K[0] + ' × ' + K[1] + ' × 2 = ' + S(stp(K)) + '; ' + gV(K) + '.', { v: hinhHop(K) }); }
  function b55_beKinh() { var K = [rnd(8, 14), rnd(4, 7), rnd(5, 8)], x = K[0] * K[1], h = rnd(2, K[2] - 1); return buoc('Bể cá bằng kính không có nắp dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. Mực nước trong bể cao ' + h + ' dm (1 lít = 1 dm³).', ['Diện tích kính làm bể: ' + b(sxq(K) + x) + ' dm²', 'Trong bể có ' + b(x * h) + ' lít nước', 'Đổ thêm ' + b(x * (K[2] - h)) + ' lít nữa thì đầy bể'], gXq(K) + '; ' + sxq(K) + ' + ' + x + ' = ' + (sxq(K) + x) + '. Nước: ' + K[0] + ' × ' + K[1] + ' × ' + h + ' = ' + x * h + ' (lít). Còn thiếu ' + K[0] + ' × ' + K[1] + ' × ' + (K[2] - h) + ' = ' + x * (K[2] - h) + ' (lít).'); }
  onBai(55, [49, 50, 51, 52, 53, 54], [b55_du, b48_bang], [b55_beKinh, b55_du]);

  /* ---------- Bài 56. Các đơn vị đo thời gian ---------- */
  function gp(p, a, c) { var h = Math.floor(p / 60), m = p % 60; a = a || 'giờ'; c = c || 'phút'; return h ? h + ' ' + a + (m ? ' ' + m + ' ' + c : '') : m + ' ' + c; }   /* 135 → 2 giờ 15 phút */
  function bgp(p, a, c) { return b(Math.floor(p / 60)) + ' ' + (a || 'giờ') + (p % 60 ? ' ' + b(p % 60) + ' ' + (c || 'phút') : ''); }
  var TG60 = [['giờ', 'phút'], ['phút', 'giây']];
  function b56_doi() {
    var g = pick(TG60), x = pick([1.5, 2.5, 0.5, 1.2, 3.5, 0.2, 0.4, 2.4, 0.75, 1.25]), y = pick([[1, 2], [1, 3], [1, 4], [3, 4], [2, 3], [1, 5], [2, 5], [5, 6], [1, 6]]), z = rnd(2, 12);
    var L = lay([[S(z), z], [n(x), x], [ps(y[0], y[1]), y[0] / y[1]]], 2);
    return bd('Đổi đơn vị:', L.map(function (v) { return v[0] + ' ' + g[0] + ' = ' + b(Math.round(v[1] * 60)) + ' ' + g[1]; }), '1 ' + g[0] + ' = 60 ' + g[1] + ' nên lấy số ' + g[0] + ' nhân với 60: ' + L.map(function (v) { return v[0] + ' × 60 = ' + Math.round(v[1] * 60); }).join('; ') + '.');
  }
  function b56_nguoc() {
    var K = pick([['phút', 'giờ', 60, [90, 150, 30, 72, 45, 210, 15, 108]], ['giây', 'phút', 60, [90, 45, 30, 150, 72, 24]], ['giờ', 'ngày', 24, [36, 12, 60, 6, 84, 18]], ['tháng', 'năm', 12, [18, 6, 30, 42, 9]]]), L = lay(K[3], 2);
    return bd('Viết số thập phân thích hợp:', L.map(function (x) { return x + ' ' + K[0] + ' = ' + b(x / K[2]) + ' ' + K[1]; }), '1 ' + K[1] + ' = ' + K[2] + ' ' + K[0] + ' nên lấy số ' + K[0] + ' chia cho ' + K[2] + ': ' + L.map(function (x) { return x + ' : ' + K[2] + ' = ' + n(x / K[2]); }).join('; ') + '.');
  }
  function b56_haiDv() { var g = pick(TG60), x = rnd(65, 290), y = rnd(65, 290); if (x % 60 === 0 || y % 60 === 0) return b56_haiDv(); return buoc('Đổi đơn vị:', [gp(x, g[0], g[1]) + ' = ' + b(x) + ' ' + g[1], y + ' ' + g[1] + ' = ' + bgp(y, g[0], g[1])], Math.floor(x / 60) + ' × 60 + ' + x % 60 + ' = ' + x + '. ' + y + ' : 60 = ' + Math.floor(y / 60) + ' (dư ' + y % 60 + ').'); }
  var SK = [['Năm 40: Hai Bà Trưng khởi nghĩa', 'I'], ['Năm 938: Ngô Quyền chiến thắng Bạch Đằng', 'X'], ['Năm 1010: Lý Thái Tổ dời đô ra Thăng Long', 'XI'], ['Năm 1288: nhà Trần chiến thắng Bạch Đằng', 'XIII'], ['Năm 1428: Lê Lợi lên ngôi vua', 'XV'], ['Năm 1789: vua Quang Trung đại phá quân Thanh', 'XVIII'], ['Năm 1945: Bác Hồ đọc Tuyên ngôn Độc lập', 'XX'], ['Năm 2025: kỉ niệm 80 năm Quốc khánh', 'XXI']];
  function b56_theKi() { var L = lay(SK, 4); return noi('Nối mỗi sự kiện với thế kỉ của nó:', L.map(function (x) { return [x[0], 'Thế kỉ ' + x[1]]; }), 'Thế kỉ I từ năm 1 đến năm 100, thế kỉ II từ năm 101 đến năm 200, … Năm 1945 thuộc thế kỉ XX vì từ năm 1901 đến năm 2000 là thế kỉ XX.'); }
  function b56_nhuan() { var a = pick([2016, 2020, 2024, 2028, 2032]), L = shuffle([a, a + 4]), M = lay([a + 1, a + 2, a + 3, a - 1, a + 6], 3), t = rnd(0, 1); return t ? nhieu('Năm nào là năm nhuận (có 366 ngày)?', L.map(String), M.map(String), 'Cứ 4 năm liền thì có 1 năm nhuận. Các năm ' + L.slice().sort().join(', ') + ' chia hết cho 4 nên là năm nhuận.') : buoc('Năm ' + a + ' là năm nhuận.', ['Tháng 2 năm ' + a + ' có ' + b(29) + ' ngày, cả năm có ' + b(366) + ' ngày', 'Năm nhuận tiếp theo là năm {' + (a + 4) + '}'], 'Năm nhuận có 366 ngày, tháng 2 có 29 ngày. Cứ 4 năm lại có một năm nhuận: ' + a + ' + 4 = ' + (a + 4) + '.', { nam: 1 }); }
  function b56_ss() { var L = shuffle([['1,5 giờ', '1 giờ 5 phút', '>'], ['1,5 giờ', '90 phút', '='], ['2 phút 10 giây', '130 giây', '='], ['0,5 ngày', '10 giờ', '>'], ['2,5 phút', '200 giây', '<'], ['1 giờ 15 phút', '1,25 giờ', '='], ['3 tuần', '20 ngày', '>'], ['2 năm', '20 tháng', '>'], [ps(1, 3) + ' giờ', '30 phút', '<'], ['nửa thế kỉ', '50 năm', '=']]).slice(0, 3); return buoc('Điền dấu &lt;, &gt; hoặc = :', L.map(function (y) { return y[0] + ' {' + y[2] + '} ' + y[1]; }), 'Đổi về cùng đơn vị rồi so sánh. Chú ý 1,5 giờ = 90 phút = 1 giờ 30 phút.', { dau: '<=>' }); }
  function b56_thang() { var A = lay([1, 3, 5, 7, 8, 10, 12], 3), B = lay([4, 6, 9, 11], 3); return nhom('Tháng nào có 31 ngày, tháng nào có 30 ngày?', ['31 ngày', '30 ngày'], A.map(function (x) { return ['Tháng ' + x, 0]; }).concat(B.map(function (x) { return ['Tháng ' + x, 1]; })), 'Các tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Các tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 ngày, năm nhuận có 29 ngày.'); }
  var NG = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function b56_haiNgay() { var t = pick([1, 3, 4, 5, 6, 7, 8, 9, 10, 11]), a = rnd(12, 26), c = rnd(3, 20), d = NG[t] - a + c; return buoc('Từ ngày ' + a + ' tháng ' + t + ' đến ngày ' + c + ' tháng ' + (t + 1) + ' cùng năm là bao nhiêu ngày? (Không tính ngày ' + a + ' tháng ' + t + '.)', ['Tháng ' + t + ' có ' + b(NG[t]) + ' ngày nên còn ' + b(NG[t] - a) + ' ngày', 'Tất cả là ' + b(d) + ' ngày'], NG[t] + ' − ' + a + ' = ' + (NG[t] - a) + '; ' + (NG[t] - a) + ' + ' + c + ' = ' + d + ' (ngày).'); }
  var THU5 = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
  function b56_thu() { var i = rnd(0, 6), k = pick([10, 15, 17, 20, 25, 30, 50, 100]), d = k % 7, j = (i + d) % 7; if (!d) return b56_thu(); return chon('Hôm nay là ' + THU5[i] + '. Sau ' + k + ' ngày nữa là thứ mấy?', cl(THU5[j]), sample(THU5.filter(function (_, x) { return x !== j; }), 3).map(cl), k + ' : 7 = ' + Math.floor(k / 7) + ' (dư ' + d + '). Cứ đủ 7 ngày lại về ' + THU5[i] + ', nên chỉ cần đếm tiếp ' + d + ' ngày: ' + THU5[j] + '.', { l: 'sym' }); }
  function b56_dongHo() { var k = pick([1, 2, 3, 5]), h = rnd(4, 9), g = rnd(6, 9), nh = Math.random() < 0.5, p = (g + h) * 60 + (nh ? k * h : -k * h); return buoc('Lúc ' + g + ' giờ, ' + pick(NM) + ' chỉnh đồng hồ đúng giờ. Mỗi giờ đồng hồ chạy ' + (nh ? 'nhanh' : 'chậm') + ' ' + k + ' phút.', ['Sau ' + h + ' giờ, đồng hồ ' + (nh ? 'nhanh' : 'chậm') + ' ' + b(k * h) + ' phút', 'Lúc ' + (g + h) + ' giờ đúng, đồng hồ đó chỉ ' + bgp(p)], k + ' × ' + h + ' = ' + k * h + ' (phút). ' + (nh ? (g + h) + ' giờ + ' + k * h + ' phút' : (g + h) + ' giờ − ' + k * h + ' phút') + ' = ' + gp(p) + '.'); }
  function b56_xep() { var h = rnd(1, 3), L = lay([[h + ' giờ 5 phút', h * 60 + 5], [n(h + 0.5) + ' giờ', h * 60 + 30], [h * 60 + 12 + ' phút', h * 60 + 12], [ps(3, 4) + ' giờ', 45], [n(h + 0.25) + ' giờ', h * 60 + 15], [h + ' giờ 50 phút', h * 60 + 50]].map(function (x) { return x[0].indexOf('<') >= 0 ? ['3/4 giờ', 45] : x; }), 4).sort(function (x, y) { return x[1] - y[1]; }); return xep('Xếp các khoảng thời gian <b>từ ngắn đến dài</b>:', L.map(function (x) { return x[0]; }), 'Đổi tất cả ra phút: ' + L.map(function (x) { return x[1]; }).join(' < ') + ' (phút).', { big: true }); }
  function b56_sai() { var x = pick([[1.5, 90, '1 giờ 30 phút', ['1 giờ 5 phút', '1 giờ 50 phút', '15 phút']], [2.25, 135, '2 giờ 15 phút', ['2 giờ 25 phút', '2 giờ 5 phút', '22 giờ 5 phút']], [3.2, 192, '3 giờ 12 phút', ['3 giờ 2 phút', '3 giờ 20 phút', '32 phút']], [1.75, 105, '1 giờ 45 phút', ['1 giờ 75 phút', '1 giờ 15 phút', '2 giờ 15 phút']], [2.1, 126, '2 giờ 6 phút', ['2 giờ 1 phút', '2 giờ 10 phút', '21 phút']]]), r = r2(x[0] % 1); return chon(n(x[0]) + ' giờ bằng bao nhiêu giờ và phút?', x[2], x[3], 'Phần sau dấu phẩy là ' + n(r) + ' giờ: ' + n(r) + ' × 60 = ' + r2(r * 60) + ' (phút). Vậy ' + n(x[0]) + ' giờ = ' + x[2] + '.', { l: 'sym' }); }
  function b56_theKiNam() { var a = pick([1010, 1428, 1789, 1802, 1890, 1911, 1930, 1954, 1975]), c = Math.ceil(a / 100); return buoc('Viết bằng chữ số thường (ví dụ thế kỉ XX viết là 20):', ['Năm ' + a + ' thuộc thế kỉ ' + b(c), 'Thế kỉ đó bắt đầu từ năm {' + ((c - 1) * 100 + 1) + '} và kết thúc vào năm {' + c * 100 + '}'], 'Thế kỉ ' + c + ' gồm các năm từ ' + ((c - 1) * 100 + 1) + ' đến ' + c * 100 + ', năm ' + a + ' nằm trong khoảng đó.', { nam: 1 }); }
  them(56, [b56_doi, b56_nguoc, b56_haiDv, b56_theKi, b56_nhuan, b56_ss, b56_thang], [b56_haiNgay, b56_thu, b56_dongHo, b56_xep, b56_sai, b56_theKiNam]);

  /* ---------- Bài 57. Cộng, trừ số đo thời gian ---------- */
  function thoiG() { return rnd(1, 7) * 60 + rnd(12, 58); }
  function b57_cong() { var x = thoiG(), y = thoiG(), g = pick(TG60), h = Math.floor(x / 60) + Math.floor(y / 60), m = x % 60 + y % 60; if (m <= 60) return b57_cong(); return buoc('Tính:', [gp(x, g[0], g[1]) + ' + ' + gp(y, g[0], g[1]) + ' = ' + b(h) + ' ' + g[0] + ' ' + b(m) + ' ' + g[1], 'Đổi lại: ' + bgp(x + y, g[0], g[1])], 'Cộng ' + g[0] + ' với ' + g[0] + ', ' + g[1] + ' với ' + g[1] + ': ' + h + ' ' + g[0] + ' ' + m + ' ' + g[1] + '. Vì ' + m + ' ' + g[1] + ' = 1 ' + g[0] + ' ' + (m - 60) + ' ' + g[1] + ' nên được ' + gp(x + y, g[0], g[1]) + '.'); }
  function b57_tru() { var x = thoiG(), y = thoiG(), g = pick(TG60), h = Math.floor(x / 60), m = x % 60; if (x - y < 65 || m >= y % 60 || (x - y) % 60 === 0) return b57_tru(); return buoc('Tính ' + gp(x, g[0], g[1]) + ' − ' + gp(y, g[0], g[1]) + ':', ['Đổi: ' + gp(x, g[0], g[1]) + ' = ' + b(h - 1) + ' ' + g[0] + ' ' + b(m + 60) + ' ' + g[1], 'Kết quả: ' + bgp(x - y, g[0], g[1])], m + ' ' + g[1] + ' không trừ được ' + y % 60 + ' ' + g[1] + ' nên mượn 1 ' + g[0] + ' = 60 ' + g[1] + '. ' + (h - 1) + ' ' + g[0] + ' ' + (m + 60) + ' ' + g[1] + ' − ' + gp(y, g[0], g[1]) + ' = ' + gp(x - y, g[0], g[1]) + '.'); }
  function b57_den() { var a = rnd(6, 14) * 60 + rnd(1, 11) * 5, t = rnd(1, 4) * 60 + rnd(1, 11) * 5, X = pick(['Ô tô', 'Tàu hoả', 'Xe khách']); return buoc(X + ' khởi hành lúc ' + gp(a) + ' và đi hết ' + gp(t) + ' thì đến nơi.', [X + ' đến nơi lúc ' + bgp(a + t)], gp(a) + ' + ' + gp(t) + ' = ' + (a % 60 + t % 60 >= 60 ? (Math.floor(a / 60) + Math.floor(t / 60)) + ' giờ ' + (a % 60 + t % 60) + ' phút = ' : '') + gp(a + t) + '.'); }
  function b57_lau() { var a = rnd(7, 13) * 60 + rnd(1, 11) * 5, t = rnd(1, 4) * 60 + rnd(1, 11) * 5, X = pick([['Buổi biểu diễn bắt đầu', 'kết thúc', 'kéo dài'], ['Đoàn tham quan xuất phát', 'đến nơi', 'đi hết'], ['Cô thợ may làm việc từ', 'nghỉ', 'làm trong'], ['Trận đấu cờ bắt đầu', 'kết thúc', 'kéo dài']]); return buoc(X[0] + ' lúc ' + gp(a) + ' và ' + X[1] + ' lúc ' + gp(a + t) + '.', [cl(X[2]) + ' ' + bgp(t)], gp(a + t) + ' − ' + gp(a) + ' = ' + gp(t) + '.' + ((a + t) % 60 < a % 60 ? ' Phải mượn 1 giờ = 60 phút.' : '')); }
  function b57_khac() {
    var K = pick([['ngày', 'giờ', 24], ['năm', 'tháng', 12], ['tuần', 'ngày', 7]]), x = [rnd(4, 9), rnd(1, K[2] - 2)], y = [rnd(1, 3), rnd(x[1] + 1, K[2] - 1)], s = x[1] + y[1], c = s >= K[2];
    return buoc('Tính:', [x[0] + ' ' + K[0] + ' ' + x[1] + ' ' + K[1] + ' + ' + y[0] + ' ' + K[0] + ' ' + y[1] + ' ' + K[1] + ' = ' + b(x[0] + y[0] + (c ? 1 : 0)) + ' ' + K[0] + ' ' + b(c ? s - K[2] : s) + ' ' + K[1], x[0] + ' ' + K[0] + ' ' + x[1] + ' ' + K[1] + ' − ' + y[0] + ' ' + K[0] + ' ' + y[1] + ' ' + K[1] + ' = ' + b(x[0] - y[0] - 1) + ' ' + K[0] + ' ' + b(x[1] + K[2] - y[1]) + ' ' + K[1]], '1 ' + K[0] + ' = ' + K[2] + ' ' + K[1] + '. Cộng: ' + x[1] + ' + ' + y[1] + ' = ' + s + ' ' + K[1] + (c ? ', đổi thành 1 ' + K[0] + ' ' + (s - K[2]) + ' ' + K[1] : '') + '. Trừ: mượn 1 ' + K[0] + ' = ' + K[2] + ' ' + K[1] + ' được ' + (x[1] + K[2]) + ' − ' + y[1] + ' = ' + (x[1] + K[2] - y[1]) + ' ' + K[1] + '.');
  }
  function b57_noi() { var L = [], z = 0; while (L.length < 3 && z++ < 200) { var a = rnd(1, 4) * 60 + rnd(2, 11) * 5, c = rnd(1, 3) * 60 + rnd(2, 11) * 5; if ((a % 60) + (c % 60) >= 60 && !L.some(function (x) { return x[2] === a + c; })) L.push([a, c, a + c]); } return noi('Nối phép tính với kết quả:', L.map(function (x) { return [gp(x[0]) + ' + ' + gp(x[1]), gp(x[2])]; }), 'Cộng giờ với giờ, phút với phút; đủ 60 phút thì đổi thành 1 giờ. ' + L.map(function (x) { return gp(x[0]) + ' + ' + gp(x[1]) + ' = ' + gp(x[2]); }).join('; ') + '.'); }
  function b57_vong() { var x = rnd(1, 3) * 60 + rnd(31, 58), y = x - rnd(3, 25), nm = pick(NM); return buoc(nm + ' chạy hai vòng quanh hồ. Vòng thứ nhất hết ' + gp(x, 'phút', 'giây') + ', vòng thứ hai hết ' + gp(y, 'phút', 'giây') + '.', ['Cả hai vòng hết ' + bgp(x + y, 'phút', 'giây'), 'Vòng thứ hai nhanh hơn vòng thứ nhất ' + b(x - y) + ' giây'], gp(x, 'phút', 'giây') + ' + ' + gp(y, 'phút', 'giây') + ' = ' + gp(x + y, 'phút', 'giây') + '. ' + gp(x, 'phút', 'giây') + ' − ' + gp(y, 'phút', 'giây') + ' = ' + (x - y) + ' giây.'); }
  function b57_nghi() { var a = rnd(6, 8) * 60 + rnd(1, 11) * 5, t = rnd(3, 6) * 60 + rnd(1, 11) * 5, g = rnd(2, 7) * 5; return buoc('Ô tô khởi hành lúc ' + gp(a) + ', đến nơi lúc ' + gp(a + t) + '. Dọc đường xe nghỉ ' + g + ' phút.', ['Từ lúc đi đến lúc tới nơi: ' + bgp(t), 'Thời gian xe chạy (không tính lúc nghỉ): ' + bgp(t - g)], gp(a + t) + ' − ' + gp(a) + ' = ' + gp(t) + '. ' + gp(t) + ' − ' + g + ' phút = ' + gp(t - g) + '.'); }
  function b57_khoiHanh() { var d = rnd(9, 16) * 60 + rnd(0, 5) * 10, t = rnd(1, 3) * 60 + rnd(1, 11) * 5, s = pick([10, 15, 20]); return buoc('Cả nhà ' + pick(NM) + ' cần có mặt ở sân bay lúc ' + gp(d) + '. Đi từ nhà ra sân bay hết ' + gp(t) + '.', ['Phải xuất phát muộn nhất lúc ' + bgp(d - t), 'Muốn đến sớm ' + s + ' phút thì xuất phát lúc ' + bgp(d - t - s)], gp(d) + ' − ' + gp(t) + ' = ' + gp(d - t) + '. ' + gp(d - t) + ' − ' + s + ' phút = ' + gp(d - t - s) + '.'); }
  function b57_quaDem() { var a = rnd(19, 22) * 60 + rnd(1, 11) * 5, c = rnd(4, 9) * 60 + rnd(1, 11) * 5, t = 1440 - a + c; return buoc('Tàu hoả rời ga lúc ' + gp(a) + ' hôm trước và đến ga cuối lúc ' + gp(c) + ' hôm sau.', ['Từ ' + gp(a) + ' đến 24 giờ: ' + bgp(1440 - a), 'Tàu đi hết ' + bgp(t)], '24 giờ − ' + gp(a) + ' = ' + gp(1440 - a) + '. Sang ngày hôm sau đi thêm ' + gp(c) + '. ' + gp(1440 - a) + ' + ' + gp(c) + ' = ' + gp(t) + '.'); }
  function b57_bang() {
    var t = 7 * 60 + rnd(0, 6) * 5, L = [['Tiếng Việt', pick([35, 40])], ['Toán', pick([35, 40])], ['Ra chơi', pick([15, 20, 25, 30])], ['Khoa học', pick([35, 40])]], R = [], i, x = t; for (i = 0; i < 4; i++) { R.push([L[i][0], gp(x), gp(x + L[i][1])]); x += L[i][1] + (i === 0 ? 5 : 0); } var k = pick([1, 2, 3]);
    return buoc('Đọc thời gian biểu buổi sáng của lớp 5A rồi trả lời:', ['Hoạt động ' + L[k][0] + ' kéo dài ' + b(L[k][1]) + ' phút', 'Từ lúc bắt đầu tiết Tiếng Việt đến lúc hết tiết Khoa học là ' + bgp(x - t)], R[k][2] + ' − ' + R[k][1] + ' = ' + L[k][1] + ' phút. ' + R[3][2] + ' − ' + R[0][1] + ' = ' + gp(x - t) + '.', { v: tableHTML([['Hoạt động', 'Bắt đầu', 'Kết thúc']].concat(R)), k: R.join() });
  }
  function b57_ba() { var x = rnd(1, 3) * 60 + rnd(15, 55), k = rnd(10, 40), y = x - k, z = y + rnd(5, 9), T = x + y + z; return buoc('Hoa làm bài tập trong ba ngày. Ngày thứ nhất ' + gp(x) + ', ngày thứ hai ít hơn ngày thứ nhất ' + k + ' phút, ngày thứ ba nhiều hơn ngày thứ hai ' + (z - y) + ' phút.', ['Ngày thứ hai: ' + (y >= 60 ? bgp(y) : b(y) + ' phút'), 'Ngày thứ ba: ' + (z >= 60 ? bgp(z) : b(z) + ' phút'), 'Cả ba ngày: ' + bgp(T)], gp(x) + ' − ' + k + ' phút = ' + gp(y) + '; ' + gp(y) + ' + ' + (z - y) + ' phút = ' + gp(z) + '; tổng: ' + gp(T) + '.'); }
  function b57_sai() { var x = rnd(5, 9), a = rnd(5, 25), y = rnd(1, 3), c = rnd(a + 5, 55), t = x * 60 + a - y * 60 - c, nm = pick(NM); return chon(nm + ' tính: ' + x + ' giờ ' + a + ' phút − ' + y + ' giờ ' + c + ' phút = ' + (x - y) + ' giờ ' + (c - a) + ' phút. Kết quả đúng là:', gp(t), lay(uniq([gp(t + 60), (x - y - 1) + ' giờ ' + (100 + a - c) + ' phút', gp(t - 60), (x - y - 1) + ' giờ ' + (c - a) + ' phút']).filter(function (z) { return z !== gp(t); }), 3), 'Không được lấy số lớn trừ số bé tuỳ ý. Mượn 1 giờ = 60 phút: ' + (x - 1) + ' giờ ' + (a + 60) + ' phút − ' + y + ' giờ ' + c + ' phút = ' + gp(t) + '.', { l: 'sym' }); }
  them(57, [b57_cong, b57_tru, b57_den, b57_lau, b57_khac, b57_noi, b57_vong], [b57_nghi, b57_khoiHanh, b57_quaDem, b57_bang, b57_ba, b57_sai]);

  /* ---------- Bài 58. Nhân, chia số đo thời gian với một số ---------- */
  function b58_nhan() { var h = rnd(1, 4), m = rnd(12, 38), k = rnd(2, 6), g = pick(TG60); if (m * k < 61) return b58_nhan(); return buoc('Tính ' + h + ' ' + g[0] + ' ' + m + ' ' + g[1] + ' × ' + k + ':', ['Nhân từng số đo: ' + b(h * k) + ' ' + g[0] + ' ' + b(m * k) + ' ' + g[1], 'Đổi lại: ' + bgp((h * 60 + m) * k, g[0], g[1])], h + ' × ' + k + ' = ' + h * k + ' (' + g[0] + '); ' + m + ' × ' + k + ' = ' + m * k + ' (' + g[1] + '). Đổi ' + m * k + ' ' + g[1] + ' = ' + gp(m * k, g[0], g[1]) + ' nên được ' + gp((h * 60 + m) * k, g[0], g[1]) + '.'); }
  function b58_chia() { var k = rnd(2, 7), h = rnd(1, 4), m = rnd(3, Math.floor(58 / k)), g = pick(TG60); return buoc('Tính:', [h * k + ' ' + g[0] + ' ' + m * k + ' ' + g[1] + ' : ' + k + ' = ' + b(h) + ' ' + g[0] + ' ' + b(m) + ' ' + g[1]], 'Chia từng số đo: ' + h * k + ' : ' + k + ' = ' + h + '; ' + m * k + ' : ' + k + ' = ' + m + '. Vậy được ' + h + ' ' + g[0] + ' ' + m + ' ' + g[1] + '.'); }
  function b58_chiaDoi() { var k = rnd(3, 6), q = rnd(62, 150), T = q * k, h = Math.floor(T / 60), m = T % 60, r = h % k; if (!r || !m || q % 60 === 0) return b58_chiaDoi(); return buoc('Tính ' + h + ' giờ ' + m + ' phút : ' + k + ':', [h + ' giờ : ' + k + ' = ' + b(Math.floor(h / k)) + ' giờ (dư ' + b(r) + ' giờ)', 'Đổi phần dư: ' + b(r) + ' giờ ' + m + ' phút = ' + b(r * 60 + m) + ' phút', b(r * 60 + m) + ' phút : ' + k + ' = ' + b((r * 60 + m) / k) + ' phút'], h + ' : ' + k + ' = ' + Math.floor(h / k) + ' (dư ' + r + '). ' + r + ' giờ = ' + r * 60 + ' phút, thêm ' + m + ' phút là ' + (r * 60 + m) + ' phút. ' + (r * 60 + m) + ' : ' + k + ' = ' + (r * 60 + m) / k + '. Kết quả: ' + gp(q) + '.'); }
  function b58_bt() { var X = pick([['Một người thợ làm một chiếc ghế hết', 'chiếc ghế', 'giờ', 'phút'], ['Máy in một quyển sách hết', 'quyển sách', 'phút', 'giây'], ['Vòi nước chảy đầy một thùng hết', 'thùng', 'phút', 'giây'], ['Mai chạy một vòng sân hết', 'vòng', 'phút', 'giây']]), t = rnd(1, 3) * 60 + rnd(15, 50), k = rnd(3, 6); return buoc(X[0] + ' ' + gp(t, X[2], X[3]) + '.', [(X[1] === 'vòng' ? 'Chạy ' : 'Với ') + k + ' ' + X[1] + ' như thế thì hết ' + bgp(t * k, X[2], X[3])], gp(t, X[2], X[3]) + ' × ' + k + ' = ' + Math.floor(t / 60) * k + ' ' + X[2] + ' ' + t % 60 * k + ' ' + X[3] + (t % 60 * k >= 60 ? ' = ' + gp(t * k, X[2], X[3]) : '') + '.'); }
  function b58_tuan() { var m = pick([35, 40, 45, 50, 25]), h = rnd(0, 1), t = h * 60 + m, k = pick([5, 6, 7]); return buoc('Mỗi ngày ' + pick(NM) + ' tự học ' + gp(t) + '.', [k + ' ngày bạn ấy tự học ' + bgp(t * k)], gp(t) + ' × ' + k + ' = ' + (h ? k + ' giờ ' : '') + m * k + ' phút = ' + gp(t * k) + '.'); }
  function b58_tb() { var q = rnd(65, 170), d = lay([3, 5, 8, 10], 1)[0], L = shuffle([q, q - d, q + d]); return buoc('Ba bạn chạy cùng một quãng đường hết lần lượt ' + L.map(function (x) { return gp(x, 'phút', 'giây'); }).join('; ') + '.', ['Cả ba bạn hết ' + bgp(3 * q, 'phút', 'giây'), 'Trung bình mỗi bạn hết ' + bgp(q, 'phút', 'giây')], 'Tổng: ' + gp(3 * q, 'phút', 'giây') + '. Chia đều cho 3: ' + gp(q, 'phút', 'giây') + '.'); }
  function b58_noi() { var L = [], z = 0; while (L.length < 3 && z++ < 200) { var a = rnd(1, 3) * 60 + rnd(2, 9) * 5, k = rnd(2, 4); if (!L.some(function (x) { return x[2] === a * k; })) L.push([a, k, a * k]); } return noi('Nối phép tính với kết quả:', L.map(function (x) { return [gp(x[0]) + ' × ' + x[1], gp(x[2])]; }), 'Nhân giờ và phút riêng, đủ 60 phút thì đổi thành 1 giờ: ' + L.map(function (x) { return gp(x[0]) + ' × ' + x[1] + ' = ' + gp(x[2]); }).join('; ') + '.'); }
  function b58_haiBuoc() { var a = rnd(1, 2) * 60 + rnd(2, 9) * 5, c = rnd(1, 2) * 60 + rnd(2, 9) * 5, k = rnd(2, 4); if (a === c || (a + c) % 60 === 0) return b58_haiBuoc(); return buoc('Tính (' + gp(a) + ' + ' + gp(c) + ') × ' + k + ':', ['Trong ngoặc: ' + bgp(a + c), 'Kết quả: ' + bgp((a + c) * k)], gp(a) + ' + ' + gp(c) + ' = ' + gp(a + c) + '. ' + gp(a + c) + ' × ' + k + ' = ' + gp((a + c) * k) + '.'); }
  function b58_rutVe() { var q = rnd(9, 19) * 5, k = rnd(3, 5), m = k + rnd(1, 4), X = pick(['cái bàn', 'chiếc áo', 'chiếc giỏ', 'mô hình tàu']); return buoc('Làm ' + k + ' ' + X + ' hết ' + gp(q * k) + '. Hỏi làm ' + m + ' ' + X + ' như thế hết bao lâu?', ['Làm 1 ' + X + ' hết ' + (q >= 60 ? bgp(q) : b(q) + ' phút'), 'Làm ' + m + ' ' + X + ' hết ' + bgp(q * m)], gp(q * k) + ' : ' + k + ' = ' + gp(q) + '. ' + gp(q) + ' × ' + m + ' = ' + gp(q * m) + '.'); }
  function b58_may() { var q = pick([40, 45, 50, 75, 80, 90]), k = rnd(4, 9), X = pick(['chiếc ghế', 'bộ quần áo', 'cái giỏ']); return buoc('Làm mỗi ' + X + ' hết ' + gp(q) + '. Trong ' + gp(q * k) + ' thì làm được mấy ' + X + '?', ['Đổi: ' + gp(q * k) + ' = ' + b(q * k) + ' phút' + (q > 60 ? ', ' + gp(q) + ' = ' + b(q) + ' phút' : ''), 'Làm được ' + b(k) + ' ' + X], q * k + ' : ' + q + ' = ' + k + ' (' + X + ').'); }
  function b58_ca() { var a = 7 * 60 + 30, t = pick([225, 240, 210, 255]), q = pick([15, 25, 30, 35]), k = Math.floor(t / q); if (t % q) return b58_ca(); return buoc('Một người thợ làm từ ' + gp(a) + ' đến ' + gp(a + t) + ' thì xong ' + k + ' sản phẩm.', ['Thời gian làm việc: ' + bgp(t), 'Trung bình làm một sản phẩm hết ' + b(q) + ' phút'], gp(a + t) + ' − ' + gp(a) + ' = ' + gp(t) + ' = ' + t + ' phút. ' + t + ' : ' + k + ' = ' + q + ' (phút).'); }
  function b58_timX() { var q = rnd(70, 170), k = rnd(2, 5), t = Math.random() < 0.5; if (q % 60 === 0 || q * k % 60 === 0) return b58_timX(); return t ? buoc('Tìm số đo thời gian còn thiếu:', ['? × ' + k + ' = ' + gp(q * k), '? = ' + bgp(q)], 'Tìm thừa số: ' + gp(q * k) + ' : ' + k + ' = ' + gp(q) + '.') : buoc('Tìm số đo thời gian còn thiếu:', ['? : ' + k + ' = ' + gp(q), '? = ' + bgp(q * k)], 'Tìm số bị chia: ' + gp(q) + ' × ' + k + ' = ' + gp(q * k) + '.'); }
  function b58_sai() { var h = rnd(2, 4), m = rnd(4, 9) * 5, k = rnd(3, 5), T = (h * 60 + m) * k, nm = pick(NM); if (m * k < 100 || m * k > 195 || T % 60 === 0) return b58_sai(); var w = m * k - 100; return chon(nm + ' tính ' + h + ' giờ ' + m + ' phút × ' + k + ' = ' + h * k + ' giờ ' + m * k + ' phút = ' + (h * k + 1) + ' giờ ' + (w < 10 ? '0' + w : w) + ' phút. Kết quả đúng là:', gp(T), lay(uniq([gp(T + 60), gp(T - 60), h * k + ' giờ ' + (m + k) + ' phút', gp(T + Math.floor(m * k / 60) * 60 * (k - 1))]).filter(function (x) { return x !== gp(T); }), 3), '1 giờ = 60 phút, không phải 100 phút. ' + m * k + ' phút = ' + gp(m * k) + ' nên kết quả là ' + gp(T) + '.', { l: 'sym' }); }
  them(58, [b58_nhan, b58_chia, b58_chiaDoi, b58_bt, b58_tuan, b58_tb, b58_noi], [b58_haiBuoc, b58_rutVe, b58_may, b58_ca, b58_timX, b58_sai]);

  /* ---------- Bài 59. Vận tốc của một chuyển động đều ---------- */
  var DI = [['Một người đi bộ', 'người đó', [4, 5]], ['Một người đi xe đạp', 'người đó', [10, 12, 14, 15]], ['Một xe máy', 'xe máy', [32, 35, 36, 40, 42]], ['Một ô tô', 'ô tô', [45, 48, 50, 54, 60, 64]], ['Một tàu hoả', 'tàu hoả', [50, 55, 60, 70, 80]]];
  function gioT(L) { return pick(L || [[1.5, '1 giờ 30 phút'], [2.5, '2 giờ 30 phút'], [0.5, '30 phút'], [1.25, '1 giờ 15 phút'], [0.75, '45 phút'], [2.25, '2 giờ 15 phút'], [1.2, '1 giờ 12 phút'], [0.2, '12 phút'], [0.4, '24 phút'], [1.75, '1 giờ 45 phút']]); }
  function b59_tinh() { var K = pick(DI), v = pick(K[2]), t = rnd(2, 5); return so(K[0] + ' đi được ' + v * t + ' km trong ' + t + ' giờ. Tính vận tốc của ' + K[1] + ':', v, 'km/h', 'Vận tốc = quãng đường : thời gian = ' + v * t + ' : ' + t + ' = ' + v + ' (km/h).'); }
  function b59_doiGio() { var K = pick(DI), v = pick(K[2]), t = gioT(), s = r2(v * t[0]); return bd(K[0] + ' đi quãng đường ' + n(s) + ' km hết ' + t[1] + '.', ['Đổi: ' + t[1] + ' = ' + b(t[0]) + ' giờ', 'Vận tốc của ' + K[1] + ': ' + b(v) + ' km/h'], 'Phải đổi thời gian ra giờ trước: ' + t[1] + ' = ' + n(t[0]) + ' giờ. ' + n(s) + ' : ' + n(t[0]) + ' = ' + v + ' (km/h).'); }
  function b59_ms() { var X = pick([['Một vận động viên chạy', [5, 6, 7, 8, 7.5], 'm'], ['Một bạn học sinh chạy', [3, 4, 4.5, 5], 'm'], ['Một con đà điểu chạy', [18, 20, 21], 'm'], ['Một người đi bộ đi', [1, 1.2, 1.5], 'm']]), v = pick(X[1]), t = pick([20, 30, 40, 50, 60, 80]); return sd(X[0] + ' được ' + n(r2(v * t)) + ' m trong ' + t + ' giây. Tính vận tốc (m/s):', v, 'm/s', n(r2(v * t)) + ' : ' + t + ' = ' + n(v) + ' (m/s). Nghĩa là mỗi giây đi được ' + n(v) + ' m.'); }
  function b59_bang() { var L = lay([[4, 2.5], [35, 3], [50, 1.5], [12, 2], [60, 0.5], [45, 4], [800, 2]], 3), z = r2; return buoc('Tính vận tốc để hoàn thành bảng:', L.map(function (x, i) { return 'Cột ' + (i + 1) + ': ' + b(x[0]) + ' km/h'; }), 'Lấy quãng đường chia cho thời gian: ' + L.map(function (x) { return n(z(x[0] * x[1])) + ' : ' + n(x[1]) + ' = ' + x[0]; }).join('; ') + ' (km/h).', { v: tableHTML([['', 'Cột 1', 'Cột 2', 'Cột 3'], ['Quãng đường (km)'].concat(L.map(function (x) { return n(z(x[0] * x[1])); })), ['Thời gian (giờ)'].concat(L.map(function (x) { return n(x[1]); }))]), k: L.join() }); }
  function b59_hopLi() { var L = lay([['Người đi bộ', '5 km/h'], ['Xe đạp', '14 km/h'], ['Xe máy trong phố', '35 km/h'], ['Ô tô trên đường cao tốc', '100 km/h'], ['Máy bay chở khách', '850 km/h'], ['Con ốc sên', '4 m/h']], 4); return noi('Nối mỗi chuyển động với vận tốc hợp lí:', L, 'Sắp theo thứ tự nhanh dần: ốc sên, người đi bộ, xe đạp, xe máy, ô tô, máy bay.', { big: true }); }
  function b59_soSanh() { var a = pick([36, 40, 42, 45]), c = a + pick([5, 6, 8, 10, 12]), x = rnd(2, 4), y = rnd(2, 4); return buoc('Xe A đi ' + a * x + ' km trong ' + x + ' giờ. Xe B đi ' + c * y + ' km trong ' + y + ' giờ.', ['Vận tốc xe A: ' + b(a) + ' km/h', 'Vận tốc xe B: ' + b(c) + ' km/h', 'Mỗi giờ xe B đi hơn xe A ' + b(c - a) + ' km'], a * x + ' : ' + x + ' = ' + a + '; ' + c * y + ' : ' + y + ' = ' + c + '; ' + c + ' − ' + a + ' = ' + (c - a) + '.'); }
  function b59_yNghia() { var K = pick(DI.slice(1)), v = pick(K[2]); return nhieu('Vận tốc của ' + K[1] + ' là ' + v + ' km/h. Câu nào đúng?', ['Mỗi giờ ' + K[1] + ' đi được ' + v + ' km', 'Trong 2 giờ ' + K[1] + ' đi được ' + 2 * v + ' km'], lay(['Mỗi phút ' + K[1] + ' đi được ' + v + ' km', 'Đi 1 km hết ' + v + ' giờ', 'Trong nửa giờ ' + K[1] + ' đi được ' + 2 * v + ' km', 'Mỗi giây ' + K[1] + ' đi được ' + v + ' km'], 2), v + ' km/h đọc là ' + v + ' ki-lô-mét trên giờ: cứ 1 giờ đi được ' + v + ' km, 2 giờ đi được ' + 2 * v + ' km.'); }
  function b59_gioDiDen() { var K = pick(DI.slice(1)), v = pick(K[2]), t = pick([[1.5, 90], [2.5, 150], [2, 120], [1.25, 75], [0.5, 30], [2.25, 135]]), a = rnd(6, 9) * 60 + rnd(1, 11) * 5, s = r2(v * t[0]); return bd(K[0] + ' đi từ A lúc ' + gp(a) + ', đến B lúc ' + gp(a + t[1]) + '. Quãng đường AB dài ' + n(s) + ' km.', ['Thời gian đi: ' + bgp0(t[1]) + ' = ' + b(t[0]) + ' giờ', 'Vận tốc: ' + b(v) + ' km/h'], gp(a + t[1]) + ' − ' + gp(a) + ' = ' + gp(t[1]) + ' = ' + n(t[0]) + ' giờ. ' + n(s) + ' : ' + n(t[0]) + ' = ' + v + ' (km/h).'); }
  function bgp0(p) { return p < 60 ? b(p) + ' phút' : bgp(p); }
  function b59_nghi() { var v = pick([40, 45, 48, 50, 60]), t = pick([[2, 120], [2.5, 150], [3, 180], [1.5, 90]]), g = pick([10, 15, 20, 30]), a = rnd(6, 8) * 60 + rnd(0, 5) * 10, s = v * t[0]; return bd('Ô tô đi từ A lúc ' + gp(a) + ', đến B lúc ' + gp(a + t[1] + g) + ', dọc đường nghỉ ' + g + ' phút. Quãng đường AB dài ' + n(s) + ' km.', ['Thời gian ô tô chạy (đã trừ lúc nghỉ): ' + b(t[0]) + ' giờ', 'Vận tốc của ô tô: ' + b(v) + ' km/h'], gp(a + t[1] + g) + ' − ' + gp(a) + ' − ' + g + ' phút = ' + gp(t[1]) + ' = ' + n(t[0]) + ' giờ. ' + n(s) + ' : ' + n(t[0]) + ' = ' + v + ' (km/h).'); }
  function b59_doiDv() { var k = pick([1, 2, 3, 4, 5, 10, 15, 20]), t = rnd(0, 1); return t ? bd('Một con vật chạy với vận tốc ' + k + ' m/s.', ['Mỗi phút chạy được ' + b(k * 60) + ' m', 'Mỗi giờ chạy được ' + b(k * 3600) + ' m = ' + b(k * 3.6) + ' km'], k + ' × 60 = ' + S(k * 60) + ' (m); ' + S(k * 60) + ' × 60 = ' + S(k * 3600) + ' (m) = ' + n(r2(k * 3.6)) + ' km. Vậy ' + k + ' m/s = ' + n(r2(k * 3.6)) + ' km/h.') : (function (v) { return bd('Một ô tô chạy với vận tốc ' + v + ' km/h.', ['Mỗi giờ chạy được ' + b(v * 1000) + ' m', 'Mỗi phút chạy được ' + b(v * 1000 / 60) + ' m'], v + ' km = ' + S(v * 1000) + ' m. ' + S(v * 1000) + ' : 60 = ' + S(v * 1000 / 60) + ' (m).'); })(pick([36, 42, 48, 54, 60, 72, 90])); }
  function b59_haiDoan() { var a = pick([1, 2]), c = pick([1, 2, 3]), x = pick([40, 42, 45, 50]), y = pick([48, 50, 54, 60]), s = a * x + c * y, t = a + c; if (x === y || s % t) return b59_haiDoan(); return buoc('Ô tô đi ' + a + ' giờ đầu được ' + a * x + ' km, đi ' + c + ' giờ sau được ' + c * y + ' km.', ['Cả quãng đường: ' + b(s) + ' km', 'Tổng thời gian: ' + b(t) + ' giờ', 'Trung bình mỗi giờ đi được ' + b(s / t) + ' km'], a * x + ' + ' + c * y + ' = ' + s + '; ' + a + ' + ' + c + ' = ' + t + '; ' + s + ' : ' + t + ' = ' + s / t + ' (km).'); }
  function b59_sai() { var x = pick([[1.5, '1 giờ 30 phút', 1.3], [2.5, '2 giờ 30 phút', 2.3]]), v = pick([40, 42, 48, 50, 60]), s = v * x[0], nm = pick(NM); return chon('Xe máy đi ' + s + ' km hết ' + x[1] + '. ' + nm + ' tính vận tốc bằng ' + s + ' : ' + n(x[2]) + '. Cách tính đúng là:', s + ' : ' + n(x[0]) + ' = ' + v + ' (km/h)', [s + ' × ' + n(x[0]) + ' = ' + n(r2(s * x[0])) + ' (km/h)', s + ' : ' + x[0] * 60 + ' = ' + n(r2(Math.round(s / x[0] / 60 * 100) / 100)) + ' (km/h)', s + ' × ' + n(x[2]) + ' = ' + n(r2(s * x[2])) + ' (km/h)'], x[1] + ' = ' + n(x[0]) + ' giờ, không phải ' + n(x[2]) + ' giờ. ' + s + ' : ' + n(x[0]) + ' = ' + v + ' (km/h).', { l: 'list' }); }
  function b59_dua() { var v = lay([[100, 20, 5], [100, 16, 6.25], [200, 40, 5], [200, 32, 6.25], [400, 80, 5], [60, 15, 4], [90, 20, 4.5]], 2), nm = hai(); if (v[0][2] === v[1][2]) return b59_dua(); var f = v[0][2] > v[1][2] ? 0 : 1; return bd(nm[0] + ' chạy ' + v[0][0] + ' m hết ' + v[0][1] + ' giây, ' + nm[1] + ' chạy ' + v[1][0] + ' m hết ' + v[1][1] + ' giây.', ['Vận tốc của ' + nm[0] + ': ' + b(v[0][2]) + ' m/s', 'Vận tốc của ' + nm[1] + ': ' + b(v[1][2]) + ' m/s', nm[f] + ' chạy nhanh hơn, mỗi giây hơn ' + b(Math.abs(v[0][2] - v[1][2])) + ' m'], v[0][0] + ' : ' + v[0][1] + ' = ' + n(v[0][2]) + '; ' + v[1][0] + ' : ' + v[1][1] + ' = ' + n(v[1][2]) + ' (m/s).'); }
  them(59, [b59_tinh, b59_doiGio, b59_ms, b59_bang, b59_hopLi, b59_soSanh, b59_yNghia], [b59_gioDiDen, b59_nghi, b59_doiDv, b59_haiDoan, b59_sai, b59_dua]);

  /* ---------- Bài 60. Quãng đường, thời gian của một chuyển động đều ---------- */
  function b60_s() { var K = pick(DI), v = pick(K[2]), t = pick([2, 3, 4, 1.5, 2.5, 0.5]); return sd(K[0] + ' đi với vận tốc ' + v + ' km/h trong ' + n(t) + ' giờ. Tính quãng đường đi được:', v * t, 'km', 'Quãng đường = vận tốc × thời gian = ' + v + ' × ' + n(t) + ' = ' + n(r2(v * t)) + ' (km).'); }
  function b60_t() { var K = pick(DI), v = pick(K[2]), t = pick([2, 3, 4, 1.5, 2.5, 0.5]); return sd(K[0] + ' đi quãng đường ' + n(r2(v * t)) + ' km với vận tốc ' + v + ' km/h. Tính thời gian đi (giờ):', t, 'giờ', 'Thời gian = quãng đường : vận tốc = ' + n(r2(v * t)) + ' : ' + v + ' = ' + n(t) + ' (giờ).'); }
  function b60_doi() { var K = pick(DI.slice(1)), v = pick(K[2]), t = gioT(); return bd(K[0] + ' đi trong ' + t[1] + ' với vận tốc ' + v + ' km/h.', ['Đổi: ' + t[1] + ' = ' + b(t[0]) + ' giờ', 'Quãng đường đi được: ' + b(v * t[0]) + ' km'], t[1] + ' = ' + n(t[0]) + ' giờ. ' + v + ' × ' + n(t[0]) + ' = ' + n(r2(v * t[0])) + ' (km).'); }
  function b60_raPhut() { var K = pick([[4, 3], [5, 2], [12, 3], [12, 5], [15, 3], [15, 10], [40, 10], [40, 30], [60, 25], [48, 12], [36, 21], [50, 10]]), t = r2(K[1] / K[0]); if (t * 60 !== Math.round(t * 60)) return b60_raPhut(); return bd('Đi quãng đường ' + K[1] + ' km với vận tốc ' + K[0] + ' km/h.', ['Thời gian đi (phân số tối giản): ' + op(K[1] / gcd(K[1], K[0]), K[0] / gcd(K[1], K[0])) + ' giờ', 'Đổi ra phút: ' + b(K[1] * 60 / K[0]) + ' phút'], K[1] + ' : ' + K[0] + ' = ' + kt(K[1], K[0]) + ' (giờ). ' + kt(K[1], K[0]) + ' × 60 = ' + K[1] * 60 / K[0] + ' (phút).', { comma: 0 }); }
  function b60_bang() { var L = [[pick([4, 5]), pick([1.5, 2.5, 3])], [pick([12, 15]), pick([2, 0.5, 1.5])], [pick([40, 45, 50, 60]), pick([2, 3, 2.5, 4])]]; return buoc('Tìm số còn thiếu trong bảng (chỗ có chữ A, B, C):', ['A = ' + b(L[0][0] * L[0][1]) + ' km', 'B = ' + b(L[1][1]) + ' giờ', 'C = ' + b(L[2][0]) + ' km/h'], 'A: ' + L[0][0] + ' × ' + n(L[0][1]) + ' = ' + n(r2(L[0][0] * L[0][1])) + ' (km). B: ' + n(r2(L[1][0] * L[1][1])) + ' : ' + L[1][0] + ' = ' + n(L[1][1]) + ' (giờ). C: ' + n(r2(L[2][0] * L[2][1])) + ' : ' + n(L[2][1]) + ' = ' + L[2][0] + ' (km/h).', { v: tableHTML([['', 'Bạn An', 'Bác Tư', 'Ô tô'], ['Vận tốc', L[0][0] + ' km/h', L[1][0] + ' km/h', '<b>C</b>'], ['Thời gian', n(L[0][1]) + ' giờ', '<b>B</b>', n(L[2][1]) + ' giờ'], ['Quãng đường', '<b>A</b>', n(r2(L[1][0] * L[1][1])) + ' km', n(r2(L[2][0] * L[2][1])) + ' km']]), comma: 1, k: L.join() }); }
  function b60_congThuc() { var v = pick([40, 45, 50, 60]), t = rnd(2, 4), w = pick([4, 5]), x = pick([36, 42, 48]), y = rnd(2, 3), z = pick([12, 15]), L = lay([['Đi ' + v * t + ' km trong ' + t + ' giờ. Vận tốc là', v * t + ' : ' + t, v], ['Đi ' + x + ' km/h trong ' + y + ' giờ. Quãng đường là', x + ' × ' + y, x * y], ['Đi ' + z * 2 + ' km với vận tốc ' + z + ' km/h. Thời gian là', z * 2 + ' : ' + z, 2], ['Đi bộ ' + w + ' km/h trong 3 giờ. Quãng đường là', w + ' × 3', w * 3]], 3); return noi('Nối mỗi bài toán với phép tính đúng:', L.map(function (k) { return [k[0], k[1]]; }), 'Vận tốc = quãng đường : thời gian. Quãng đường = vận tốc × thời gian. Thời gian = quãng đường : vận tốc. ' + L.map(function (k) { return k[1] + ' = ' + k[2]; }).join('; ') + '.'); }
  function b60_haiChang() { var a = pick([4, 5]), x = pick([0.5, 1, 1.5]), c = pick([12, 15]), y = pick([0.5, 1, 2]); return bd('Bạn ' + pick(NM) + ' đi bộ ' + n(x) + ' giờ với vận tốc ' + a + ' km/h rồi đi xe đạp ' + n(y) + ' giờ với vận tốc ' + c + ' km/h.', ['Quãng đường đi bộ: ' + b(a * x) + ' km', 'Quãng đường đi xe đạp: ' + b(c * y) + ' km', 'Cả hai chặng: ' + b(a * x + c * y) + ' km'], a + ' × ' + n(x) + ' = ' + n(r2(a * x)) + '; ' + c + ' × ' + n(y) + ' = ' + n(r2(c * y)) + '; tổng ' + n(r2(a * x + c * y)) + ' (km).'); }
  function b60_den() { var v = pick([40, 45, 50, 60]), t = pick([[1.5, 90], [2, 120], [2.5, 150], [0.5, 30], [3, 180]]), a = rnd(6, 9) * 60 + rnd(1, 11) * 5; return bd('Ô tô đi từ A lúc ' + gp(a) + ' với vận tốc ' + v + ' km/h. Quãng đường AB dài ' + n(v * t[0]) + ' km.', ['Thời gian đi: ' + b(t[0]) + ' giờ', 'Ô tô đến B lúc ' + bgp(a + t[1])], n(v * t[0]) + ' : ' + v + ' = ' + n(t[0]) + ' (giờ) = ' + gp(t[1]) + '. ' + gp(a) + ' + ' + gp(t[1]) + ' = ' + gp(a + t[1]) + '.'); }
  function b60_conLai() { var v = pick([40, 45, 48, 50]), t = pick([1.5, 2, 2.5]), c = pick([0.5, 1, 1.5]), s = v * (t + c); return bd('Quãng đường từ nhà về quê dài ' + n(s) + ' km. Xe đi với vận tốc ' + v + ' km/h trong ' + n(t) + ' giờ rồi dừng nghỉ.', ['Xe đã đi được ' + b(v * t) + ' km', 'Còn cách quê ' + b(v * c) + ' km', 'Đi tiếp với vận tốc cũ thì mất ' + b(c) + ' giờ nữa'], v + ' × ' + n(t) + ' = ' + n(v * t) + '; ' + n(s) + ' − ' + n(v * t) + ' = ' + n(v * c) + '; ' + n(v * c) + ' : ' + v + ' = ' + n(c) + '.'); }
  function b60_nguoc() { var a = pick([36, 40, 42, 45]), c = pick([44, 48, 50, 54, 60]), t = rnd(2, 4), s = (a + c) * t; if (a === c) return b60_nguoc(); return buoc('Hai thành phố cách nhau ' + s + ' km. Cùng lúc, xe máy đi từ thành phố A với vận tốc ' + a + ' km/h và ô tô đi từ thành phố B với vận tốc ' + c + ' km/h, ngược chiều nhau.', ['Sau 1 giờ, hai xe đi được tất cả ' + b(a + c) + ' km', 'Hai xe gặp nhau sau ' + b(t) + ' giờ', 'Lúc gặp nhau, xe máy đã đi ' + b(a * t) + ' km'], a + ' + ' + c + ' = ' + (a + c) + ' (km). ' + s + ' : ' + (a + c) + ' = ' + t + ' (giờ). ' + a + ' × ' + t + ' = ' + a * t + ' (km).'); }
  function b60_duoi() { var a = pick([10, 12, 15]), c = a + pick([20, 24, 25, 30]), h = c - a, t = pick([1, 2, 0.5]), s = r2(h * t); return bd('Xe đạp đi trước, cách xe máy ' + n(s) + ' km. Xe đạp đi ' + a + ' km/h, xe máy đuổi theo với vận tốc ' + c + ' km/h, cùng chiều.', ['Mỗi giờ xe máy lại gần xe đạp thêm ' + b(h) + ' km', 'Xe máy đuổi kịp sau ' + b(t) + ' giờ'], c + ' − ' + a + ' = ' + h + ' (km). ' + n(s) + ' : ' + h + ' = ' + n(t) + ' (giờ).'); }
  function b60_tau() { var v = pick([10, 12, 15, 20]), t = pick([8, 10, 12, 15]), l = v * t, c = v * rnd(10, 30); return buoc('Đoàn tàu chạy với vận tốc ' + v + ' m/s, đi qua một cột đèn hết ' + t + ' giây (từ đầu tàu đến đuôi tàu).', ['Đoàn tàu dài ' + b(l) + ' m', 'Tàu đi hết cây cầu dài ' + c + ' m (tính từ lúc đầu tàu lên cầu đến lúc đuôi tàu ra khỏi cầu): quãng đường ' + b(l + c) + ' m, hết ' + b((l + c) / v) + ' giây'], 'Qua cột đèn, tàu đi được đúng chiều dài của nó: ' + v + ' × ' + t + ' = ' + l + ' (m). Qua cầu, tàu đi ' + c + ' + ' + l + ' = ' + (c + l) + ' (m); ' + (c + l) + ' : ' + v + ' = ' + (l + c) / v + ' (giây).'); }
  function b60_muonSom() { var v = pick([12, 15]), t = pick([20, 24, 30, 40]), s = r2(v * t / 60), w = v === 12 ? 15 : 12, u = r2(s / w * 60); if (!Number.isInteger(u)) return b60_muonSom(); return bd(pick(NM) + ' đi xe đạp từ nhà đến trường với vận tốc ' + v + ' km/h thì hết ' + t + ' phút.', ['Quãng đường từ nhà đến trường: ' + b(s) + ' km', 'Nếu đi với vận tốc ' + w + ' km/h thì hết ' + b(u) + ' phút'], t + ' phút = ' + kt(t, 60) + ' giờ. ' + v + ' × ' + kt(t, 60) + ' = ' + n(s) + ' (km). Số phút: ' + n(s) + ' × 60 : ' + w + ' = ' + u + ' (phút).'); }
  function b60_sai() { var v = pick([12, 15, 40, 45]), t = pick([20, 30, 40]), s = r2(v * t / 60), nm = pick(NM); if (!Number.isInteger(s * 2)) return b60_sai(); return chon('Một người đi với vận tốc ' + v + ' km/h trong ' + t + ' phút. ' + nm + ' tính quãng đường là ' + v + ' × ' + t + ' = ' + S(v * t) + ' (km). Quãng đường đúng là:', n(s) + ' km', uniq(shuffle([n(r2(v * t / 100)) + ' km', n(r2(v * t / 10)) + ' km', n(r2(v / 60)) + ' km', n(v + t) + ' km'])).filter(function (x) { return x !== n(s) + ' km' && !/,\d{4}/.test(x); }).slice(0, 3), 'Vận tốc tính theo giờ nên phải đổi ' + t + ' phút = ' + kt(t, 60) + ' giờ. ' + v + ' × ' + kt(t, 60) + ' = ' + n(s) + ' (km).', { l: 'sym' }); }
  them(60, [b60_s, b60_t, b60_doi, b60_raPhut, b60_bang, b60_congThuc, b60_haiChang], [b60_den, b60_conLai, b60_nguoc, b60_duoi, b60_tau, b60_muonSom, b60_sai]);

  /* ---------- Bài 61. Thực hành tính toán và ước lượng về vận tốc, quãng đường, thời gian ---------- */
  function b61_buocChan() { var c = pick([0.4, 0.5, 0.6]), k = pick([80, 90, 100, 110, 120]), t = rnd(5, 15); return bd('Mỗi bước chân của ' + pick(NM) + ' dài khoảng ' + n(c) + ' m. Mỗi phút bạn ấy bước được ' + k + ' bước.', ['Mỗi phút đi được khoảng ' + b(c * k) + ' m', 'Đi ' + t + ' phút được khoảng ' + b(c * k * t) + ' m'], n(c) + ' × ' + k + ' = ' + n(r2(c * k)) + ' (m); ' + n(r2(c * k)) + ' × ' + t + ' = ' + n(r2(c * k * t)) + ' (m).'); }
  function b61_uoc() { var v = pick([39, 41, 51, 59, 48]), g = Math.round(v / 10) * 10, t = rnd(2, 5); return buoc('Ô tô đi với vận tốc ' + v + ' km/h. Ước lượng quãng đường đi được trong ' + t + ' giờ bằng cách làm tròn vận tốc đến hàng chục:', [v + ' km/h làm tròn thành ' + b(g) + ' km/h', 'Quãng đường khoảng ' + b(g * t) + ' km'], v + ' gần ' + g + '. ' + g + ' × ' + t + ' = ' + g * t + ' (km). Tính đúng là ' + v * t + ' km, rất gần kết quả ước lượng.'); }
  function b61_coTheKhong() { var A = [['Người đi bộ đi 5 km trong 1 giờ', 1], ['Xe đạp đi 24 km trong 2 giờ', 1], ['Ô tô đi 150 km trong 3 giờ', 1], ['Tàu hoả đi 120 km trong 2 giờ', 1], ['Máy bay đi 1 600 km trong 2 giờ', 1]], B = [['Người đi bộ đi 40 km trong 2 giờ', 0], ['Xe đạp đi 60 km trong 1 giờ', 0], ['Ô tô đi 900 km trong 2 giờ', 0], ['Máy bay đi 80 km trong 4 giờ', 0]]; return nhom('Việc nào hợp lí trong thực tế, việc nào không?', ['Hợp lí', 'Không hợp lí'], lay(A, 3).map(function (x) { return [x[0], 0]; }).concat(lay(B, 2).map(function (x) { return [x[0], 1]; })), 'Tính vận tốc rồi so với thực tế: đi bộ khoảng 5 km/h, xe đạp khoảng 12 đến 15 km/h, ô tô khoảng 50 đến 100 km/h, máy bay khoảng 800 đến 900 km/h.'); }
  function b61_banDo() { var k = pick([[1, 100000, 1], [1, 1000000, 10], [1, 500000, 5]]), d = rnd(6, 18), v = pick([40, 50, 60]), s = d * k[2], t = s / v; if (!Number.isInteger(r2(t * 60)) || t > 5) return b61_banDo(); return bd('Trên bản đồ tỉ lệ 1 : ' + S(k[1]) + ', quãng đường AB dài ' + d + ' cm. Ô tô đi với vận tốc ' + v + ' km/h.', ['Quãng đường AB thật dài ' + b(s) + ' km', 'Ô tô đi hết ' + b(s * 60 / v) + ' phút'], d + ' × ' + S(k[1]) + ' = ' + S(d * k[1]) + ' (cm) = ' + s + ' km. ' + s + ' × 60 : ' + v + ' = ' + s * 60 / v + ' (phút).'); }
  function b61_sam() { var t = rnd(3, 9), v = 340; return bd('Âm thanh truyền trong không khí với vận tốc khoảng 340 m/s. Nhìn thấy chớp rồi ' + t + ' giây sau mới nghe tiếng sấm.', ['Nơi có sét cách mình khoảng ' + b(v * t) + ' m', 'Viết theo ki-lô-mét: ' + b(v * t / 1000) + ' km'], '340 × ' + t + ' = ' + S(v * t) + ' (m) = ' + n(v * t / 1000) + ' km. Ánh sáng đến gần như ngay lập tức nên thời gian chờ là thời gian âm thanh truyền đi.'); }
  function b61_haiCach() { var s = pick([12, 18, 24, 30]), a = 12, c = pick([36, 24, 30]), x = s / a * 60, y = s / c * 60; if (!Number.isInteger(y) || x === y) return b61_haiCach(); return buoc('Từ nhà đến bảo tàng dài ' + s + ' km. Đi xe đạp vận tốc ' + a + ' km/h, đi xe máy vận tốc ' + c + ' km/h.', ['Đi xe đạp hết ' + b(x) + ' phút', 'Đi xe máy hết ' + b(y) + ' phút', 'Đi xe máy nhanh hơn ' + b(x - y) + ' phút'], s + ' × 60 : ' + a + ' = ' + x + '; ' + s + ' × 60 : ' + c + ' = ' + y + '; ' + x + ' − ' + y + ' = ' + (x - y) + ' (phút).'); }
  them(61, [b61_buocChan, b61_uoc, b61_coTheKhong, b59_hopLi, b59_ms, b60_s, b60_t], [b61_banDo, b61_sam, b61_haiCach, b59_dua, b60_den, b60_conLai, b59_doiDv]);

  /* ---------- Bài 62. Luyện tập chung ---------- */
  function b62_viec() { var a = rnd(7, 8) * 60 + rnd(0, 5) * 10, x = pick([25, 35, 40, 45]), y = pick([50, 55, 70, 80]); return buoc(pick(NM) + ' bắt đầu dọn nhà lúc ' + gp(a) + ', dọn phòng khách hết ' + x + ' phút, dọn bếp hết ' + gp(y) + '.', ['Cả hai việc hết ' + bgp0(x + y), 'Dọn xong lúc ' + bgp(a + x + y)], x + ' phút + ' + gp(y) + ' = ' + gp(x + y) + '. ' + gp(a) + ' + ' + gp(x + y) + ' = ' + gp(a + x + y) + '.'); }
  onBai(62, [56, 57, 58, 59, 60], [b62_viec, b58_tuan], [b62_viec, b61_haiCach, b60_den]);

  /* ---------- Bài 63. Thu thập, phân loại, sắp xếp các số liệu ---------- */
  var TL5 = [['Môn thể thao', 'thích', ['Bóng đá', 'Bơi', 'Cờ vua', 'Đá cầu', 'Cầu lông']], ['Loại quả', 'thích ăn', ['Xoài', 'Cam', 'Chuối', 'Nho', 'Dưa hấu']], ['Loại sách', 'thích đọc', ['Truyện', 'Khoa học', 'Lịch sử', 'Thơ']], ['Con vật', 'nuôi', ['Chó', 'Mèo', 'Cá', 'Chim']]];
  function khacNhau(k, a, c) { var L; do { L = mang(1, k).map(function () { return rnd(a, c); }); } while (uniq(L).length < k); return L; }
  function b63_vach() { var T = pick(TL5), k = rnd(3, 4), C = sample(T[2], k), L = khacNhau(k, 4, 17), i = L.indexOf(Math.max.apply(null, L)), j = L.indexOf(Math.min.apply(null, L)); return buoc('Bảng kiểm đếm số bạn ' + T[1] + ' mỗi loại (mỗi nhóm vạch có gạch chéo là 5 bạn):', [C[0] + ': ' + b(L[0]) + ' bạn, ' + C[1] + ': ' + b(L[1]) + ' bạn', 'Loại nhiều nhất hơn loại ít nhất ' + b(L[i] - L[j]) + ' bạn', 'Tất cả có ' + b(tong(L)) + ' bạn'], C.map(function (x, y) { return x + ': ' + L[y]; }).join('; ') + '. ' + L[i] + ' − ' + L[j] + ' = ' + (L[i] - L[j]) + '. Tổng: ' + L.join(' + ') + ' = ' + tong(L) + '.', { v: V('kd', C.map(function (x, y) { return x + ':' + L[y]; }).join(',')), k: C.join() + L.join() }); }
  function b63_xep() { var K = pick([['Chiều cao của năm bạn (cm)', 130, 155], ['Cân nặng của năm bạn (kg)', 27, 46], ['Số trang sách năm bạn đọc trong tuần', 20, 95]]), L = khacNhau(5, K[1], K[2]), t = Math.random() < 0.5; L.sort(function (x, y) { return t ? x - y : y - x; }); return xep(K[0] + ': sắp xếp số liệu theo thứ tự <b>từ ' + (t ? 'bé đến lớn' : 'lớn đến bé') + '</b>:', L.map(S), 'Tìm số ' + (t ? 'bé' : 'lớn') + ' nhất trước, rồi tìm tiếp trong các số còn lại: ' + L.join(t ? ' < ' : ' > ') + '.'); }
  function b63_day() { var K = pick([['Nhiệt độ buổi trưa trong 5 ngày', '°C', 24, 35], ['Số ki-lô-gam giấy vụn 5 tổ góp được', 'kg', 12, 40], ['Số điểm 10 của 5 bạn trong tháng', 'điểm 10', 3, 18]]), L = khacNhau(5, K[2], K[3]), T = tong(L); if (T % 5) return b63_day(); return buoc(K[0] + ': ' + L.join('; ') + ' (' + K[1] + ').', ['Lớn nhất: ' + b(Math.max.apply(null, L)) + ', bé nhất: ' + b(Math.min.apply(null, L)), 'Trung bình: ' + b(T / 5)], 'Trung bình: (' + L.join(' + ') + ') : 5 = ' + T + ' : 5 = ' + T / 5 + '.'); }
  function b63_loai() { var X = pick([['Phân loại đồ dùng của lớp:', ['Đồ dùng học tập', 'Đồ dùng thể thao'], ['Bút mực', 'Thước kẻ', 'Vở', 'Com pa', 'Tẩy'], ['Quả bóng', 'Vợt cầu lông', 'Dây nhảy', 'Quả cầu', 'Áo đấu']], ['Phân loại rác của lớp:', ['Tái chế được', 'Rác hữu cơ'], ['Vỏ hộp giấy', 'Chai nhựa', 'Lon nước', 'Giấy vụn'], ['Vỏ chuối', 'Lá cây', 'Cơm thừa', 'Vỏ cam']], ['Phân loại các số liệu:', ['Đo được bằng số', 'Không phải số'], ['Chiều cao (cm)', 'Cân nặng (kg)', 'Số anh chị em', 'Điểm kiểm tra'], ['Màu yêu thích', 'Tên môn học', 'Tháng sinh nhật', 'Con vật nuôi']]]); if (X[2][0] === 'Chiều cao (cm)') X = [X[0], X[1], X[2], ['Màu yêu thích', 'Môn học yêu thích', 'Con vật yêu thích', 'Món ăn yêu thích']]; return nhom(X[0], X[1], lay(X[2], 3).map(function (x) { return [x, 0]; }).concat(lay(X[3], 3).map(function (x) { return [x, 1]; })), 'Muốn phân loại thì chọn một dấu hiệu chung rồi xếp từng thứ vào đúng nhóm.'); }
  function b63_bang() { var A = [rnd(12, 20), rnd(12, 20), rnd(12, 20)], B = [rnd(12, 20), rnd(12, 20), rnd(12, 20)], i = rnd(0, 2), T = ['5A', '5B', '5C']; return buoc('Số học sinh nam, nữ của ba lớp:', ['Lớp ' + T[i] + ' có ' + b(A[i] + B[i]) + ' học sinh', 'Cả ba lớp có ' + b(tong(A)) + ' học sinh nam', 'Cả ba lớp có ' + b(tong(A) + tong(B)) + ' học sinh'], 'Lớp ' + T[i] + ': ' + A[i] + ' + ' + B[i] + ' = ' + (A[i] + B[i]) + '. Nam: ' + A.join(' + ') + ' = ' + tong(A) + '. Nữ: ' + B.join(' + ') + ' = ' + tong(B) + '. Tất cả: ' + (tong(A) + tong(B)) + '.', { v: tableHTML([['', 'Nam', 'Nữ']].concat(T.map(function (x, j) { return ['Lớp ' + x, A[j], B[j]]; }))), k: A.join() + B.join() }); }
  function b63_cot() { var N = pick([['Số cây các lớp đã trồng', 'cây', ['5A', '5B', '5C', '5D']], ['Số sách các tổ quyên góp', 'quyển', ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4']]]), L = khacNhau(4, 3, 12).map(function (x) { return x * 5; }), i = L.indexOf(Math.max.apply(null, L)), T = tong(L); if (T % 4) return b63_cot(); return buoc('Đọc biểu đồ cột rồi trả lời:', ['Nhiều nhất là ' + N[2][i] + ' với ' + b(L[i]) + ' ' + N[1], 'Tất cả có ' + b(T) + ' ' + N[1], 'Trung bình mỗi ' + (N[2][0] === '5A' ? 'lớp' : 'tổ') + ' có ' + b(T / 4) + ' ' + N[1]], L.join(' + ') + ' = ' + T + '; ' + T + ' : 4 = ' + n(T / 4) + '.', { v: V('cot', N[0], N[1], 10, '', N[2].map(function (x, j) { return x + ':' + L[j]; }).join(','), 1), comma: 1, k: L.join() }); }
  function b63_dem() { var C = lay(['Đỏ', 'Xanh', 'Vàng', 'Tím'], 3), L = khacNhau(3, 2, 7), D = shuffle(C.reduce(function (a, x, i) { return a.concat(new Array(L[i]).fill(x)); }, [])); return buoc('Bình ghi lại màu yêu thích của các bạn: ' + D.join(', ') + '. Đếm rồi điền số bạn chọn mỗi màu:', C.map(function (x, i) { return x + ': ' + b(L[i]); }), 'Đếm đến đâu gạch vạch đến đó để không sót: ' + C.map(function (x, i) { return x + ' ' + L[i]; }).join(', ') + '. Tất cả ' + tong(L) + ' bạn.'); }
  function b63_thieu() { var C = ['Tốt', 'Khá', 'Đạt'], T = pick([32, 35, 36, 40]), a = rnd(10, 18), c = rnd(8, 14), d = T - a - c; if (d < 3 || a <= c) return b63_thieu(); return buoc('Lớp 5A có ' + T + ' học sinh. Cô giáo làm bảng thống kê xếp loại nhưng một ô bị nhoè (ghi dấu ?).', ['Số học sinh loại Đạt: ' + b(d), 'Loại Tốt nhiều hơn loại Khá ' + b(a - c) + ' học sinh'], T + ' − ' + a + ' − ' + c + ' = ' + d + '. ' + a + ' − ' + c + ' = ' + (a - c) + '.', { v: tableHTML([['Xếp loại', 'Số học sinh'], ['Tốt', a], ['Khá', c], ['Đạt', '?']]), k: T + a + c + '' }); }
  function b63_khoang() { var L = [], i; for (i = 0; i < 10; i++) L.push(rnd(130, 149)); var a = L.filter(function (x) { return x < 135; }).length, c = L.filter(function (x) { return x >= 135 && x < 140; }).length, d = L.filter(function (x) { return x >= 140; }).length; if (!a || !c || !d) return b63_khoang(); return buoc('Chiều cao (cm) của 10 bạn: ' + L.join('; ') + '. Chia thành ba nhóm rồi đếm:', ['Từ 130 đến 134 cm: ' + b(a) + ' bạn', 'Từ 135 đến 139 cm: ' + b(c) + ' bạn', 'Từ 140 cm trở lên: ' + b(d) + ' bạn'], 'Đếm từng nhóm rồi kiểm tra lại tổng: ' + a + ' + ' + c + ' + ' + d + ' = 10.'); }
  function b63_tbThieu() { var m = rnd(18, 34), L = khacNhau(3, m - 7, m + 7), d = 4 * m - tong(L); if (d < 5 || d > 60 || L.indexOf(d) >= 0) return b63_tbThieu(); return buoc('Bốn tổ góp được trung bình mỗi tổ ' + m + ' kg giấy vụn. Tổ 1 góp ' + L[0] + ' kg, tổ 2 góp ' + L[1] + ' kg, tổ 3 góp ' + L[2] + ' kg.', ['Cả bốn tổ góp ' + b(4 * m) + ' kg', 'Tổ 4 góp ' + b(d) + ' kg'], m + ' × 4 = ' + 4 * m + '. ' + 4 * m + ' − (' + L.join(' + ') + ') = ' + d + ' (kg).'); }
  function b63_cachThu() { var x = pick([['biết món ăn các bạn trong lớp thích nhất', 'Hỏi từng bạn rồi ghi vào bảng kiểm đếm', ['Hỏi một bạn thân rồi suy ra cho cả lớp', 'Tự đoán theo món mà mình thích ăn nhất', 'Đếm số món ăn đang bán ở căng tin trường']], ['biết nhiệt độ buổi trưa mỗi ngày trong tuần', 'Đo bằng nhiệt kế lúc 12 giờ mỗi ngày', ['Đo một ngày rồi ghi số đó cho cả tuần', 'Mỗi ngày đo vào một giờ khác nhau', 'Hỏi một bạn xem hôm đó trời có nóng không']], ['biết số xe đi qua cổng trường trong 10 phút', 'Đứng xem và gạch vạch mỗi khi có xe qua', ['Ước chừng rồi viết một số cho nhanh', 'Đếm số xe đang đỗ ở trong sân trường', 'Hỏi bác bảo vệ xem có thấy đông xe không']], ['biết chiều cao của các bạn trong tổ', 'Dùng thước đo từng bạn rồi ghi lại', ['Nhìn từng bạn rồi đoán chiều cao', 'Chỉ đo bạn cao nhất và bạn thấp nhất', 'Lấy số tuổi của từng bạn thay vào']], ['biết loại sách nào được mượn nhiều nhất', 'Đếm số lượt mượn từng loại sách trong sổ', ['Xem loại sách nào có bìa đẹp nhất trên giá', 'Hỏi bạn ngồi cạnh xem đang đọc sách gì', 'Đếm số sách còn lại trên giá sách']],
    ['biết cân nặng của các bạn trong lớp', 'Cho từng bạn lên cân rồi ghi ngay số đo', ['Nhìn các bạn rồi đoán cân nặng', 'Chỉ cân ba bạn rồi ghi cho cả lớp', 'Hỏi chiều cao rồi suy ra cân nặng']],
    ['biết thời gian tự học buổi tối của cả lớp', 'Phát phiếu cho mỗi bạn tự ghi số phút', ['Hỏi lớp trưởng rồi ghi cho mọi bạn', 'Ghi số phút mà mình tự học vào bảng', 'Đếm số bài tập cô giao về nhà']],
    ['biết hạt đậu nảy mầm sau mấy ngày', 'Gieo hạt rồi quan sát, ghi chép mỗi ngày', ['Đoán số ngày theo độ to của hạt', 'Chỉ đến xem một lần vào ngày cuối', 'Hỏi bạn xem năm ngoái trời mưa nhiều không']],
    ['biết số lần ra mặt sấp khi tung đồng xu 50 lần', 'Tung thật 50 lần và gạch vạch từng lần', ['Tung 5 lần rồi nhân kết quả với 10', 'Ghi luôn 25 lần vì chỉ có hai mặt', 'Tung nhiều lần rồi nhớ lại để ghi sau']],
    ['biết lượng nước nhà em dùng mỗi tháng', 'Xem số mét khối ghi trên hoá đơn nước', ['Đếm số vòi nước trong nhà', 'Đoán theo số người đang ở nhà', 'Nhìn bể nước xem đầy hay vơi']],
    ['biết dân số của các tỉnh, thành phố', 'Tra số liệu do cơ quan thống kê công bố', ['Hỏi các bạn trong lớp rồi cộng lại', 'Đoán theo diện tích của từng tỉnh', 'Đếm số xã được ghi trên bản đồ']]]); return chon('Muốn ' + x[0] + ', cách thu thập số liệu nào tốt nhất?', x[1], x[2], 'Số liệu phải lấy đầy đủ, đo hoặc đếm thật và ghi lại ngay.', { l: 'list' }); }
  function b63_haiBuoi() { var K = khacNhau(3, 12, 40), M = K.map(function (x) { return x + pick([-6, -4, 5, 7, 9, 12]); }), D = M.map(function (x, i) { return x - K[i]; }), i = D.indexOf(Math.max.apply(null, D)), T = ['Truyện', 'Khoa học', 'Lịch sử']; if (D.filter(function (x) { return x === D[i]; }).length > 1 || D[i] <= 0) return b63_haiBuoi(); return buoc('Số sách mượn ở thư viện trong hai tuần:', ['Tuần 1 mượn tất cả ' + b(tong(K)) + ' quyển, tuần 2 mượn ' + b(tong(M)) + ' quyển', 'Loại sách tăng nhiều nhất tăng thêm ' + b(D[i]) + ' quyển'], 'Tuần 1: ' + K.join(' + ') + ' = ' + tong(K) + '. Tuần 2: ' + M.join(' + ') + ' = ' + tong(M) + '. Tăng nhiều nhất là ' + T[i] + ': ' + M[i] + ' − ' + K[i] + ' = ' + D[i] + '.', { v: tableHTML([['', 'Tuần 1', 'Tuần 2']].concat(T.map(function (x, j) { return [x, K[j], M[j]]; }))), k: K.join() + M.join() }); }
  them(63, [b63_vach, b63_xep, b63_day, b63_loai, b63_bang, b63_cot, b63_dem], [b63_thieu, b63_khoang, b63_tbThieu, b63_cachThu, b63_haiBuoi, b63_cot]);

  /* ---------- Bài 64. Biểu đồ hình quạt tròn ---------- */
  function chia100(k) { var L; do { L = mang(1, k - 1).map(function () { return 5 * rnd(2, 10); }); L.push(100 - tong(L)); } while (L[k - 1] < 5 || uniq(L).length < k); return L; }
  function quat(C, L, an) { return V('quat', C.map(function (x, i) { return x + ':' + L[i] + (i === an ? ':?' : ''); }).join(',')); }
  var QT = [['Môn thể thao yêu thích của học sinh khối 5', 'học sinh', ['Bóng đá', 'Bơi', 'Cờ vua', 'Đá cầu'], 'thích'], ['Cách đến trường của học sinh', 'học sinh', ['Đi bộ', 'Xe đạp', 'Xe máy', 'Xe buýt'], 'đi bằng cách'], ['Các loại cây trong vườn', 'cây', ['Cam', 'Bưởi', 'Xoài', 'Ổi'], 'loại'], ['Các loại sách trong thư viện', 'quyển', ['Truyện', 'Khoa học', 'Lịch sử', 'Khác'], 'loại']];
  function b64_doc() { var Q = pick(QT), k = rnd(3, 4), C = Q[2].slice(0, k), L = chia100(k), i = L.indexOf(Math.max.apply(null, L)), j = L.indexOf(Math.min.apply(null, L)); return buoc(Q[0] + ':', ['Phần lớn nhất chiếm ' + b(L[i]) + '%, phần bé nhất chiếm ' + b(L[j]) + '%', C[0] + ' và ' + C[1] + ' chiếm tất cả ' + b(L[0] + L[1]) + '%'], 'Lớn nhất: ' + C[i] + ' (' + L[i] + '%). Bé nhất: ' + C[j] + ' (' + L[j] + '%). ' + L[0] + '% + ' + L[1] + '% = ' + (L[0] + L[1]) + '%.', { v: quat(C, L), k: L.join() }); }
  function b64_so() { var Q = pick(QT), k = rnd(3, 4), C = Q[2].slice(0, k), L = chia100(k), T = pick([60, 80, 100, 120, 200, 240, 400, 500]), o = lay(mang(0, k - 1), 2); if (o.some(function (i) { return T * L[i] % 100; })) return b64_so(); return buoc(Q[0] + ' (tất cả có ' + T + ' ' + Q[1] + '):', o.map(function (i) { return C[i] + ': ' + b(T * L[i] / 100) + ' ' + Q[1]; }), o.map(function (i) { return T + ' : 100 × ' + L[i] + ' = ' + T * L[i] / 100; }).join('; ') + '.', { v: quat(C, L), k: T + L.join() }); }
  function b64_con() { var Q = pick(QT), k = rnd(3, 4), C = Q[2].slice(0, k), L = chia100(k), i = rnd(0, k - 1); return so(Q[0] + ': phần ' + C[i] + ' (có dấu ?) chiếm bao nhiêu phần trăm?', L[i], '%', 'Cả hình tròn là 100%: 100% − ' + L.filter(function (_, j) { return j !== i; }).join('% − ') + '% = ' + L[i] + '%.', quat(C, L, i), { k: L.join() }); }
  function b64_ptram() { var C = ['Đỏ', 'Xanh', 'Vàng'], L = chia100(3), T = pick([20, 40, 60, 80]), N = L.map(function (x) { return T * x / 100; }); if (N.some(function (x) { return !Number.isInteger(x); })) return b64_ptram(); return buoc('Hỏi ' + T + ' bạn về màu yêu thích: ' + C.map(function (x, i) { return x + ' ' + N[i] + ' bạn'; }).join(', ') + '. Tính tỉ số phần trăm để vẽ biểu đồ hình quạt tròn:', C.map(function (x, i) { return x + ': ' + b(L[i]) + '%'; }), N.map(function (x, i) { return x + ' : ' + T + ' = ' + pt(L[i]); }).join('; ') + '. Cộng lại vừa đủ 100%.'); }
  function b64_phan() { var L = lay([['Nửa hình tròn', '50%'], ['Một phần tư hình tròn', '25%'], ['Ba phần tư hình tròn', '75%'], ['Cả hình tròn', '100%'], ['Một phần mười hình tròn', '10%'], ['Một phần năm hình tròn', '20%']], 4); return noi('Nối phần hình tròn với tỉ số phần trăm:', L, 'Cả hình tròn là 100%. Một nửa: 100% : 2 = 50%. Một phần tư: 100% : 4 = 25%.', { big: true }); }
  function b64_bieuDo() { var L = chia100(3), C = ['Cam', 'Nho', 'Táo'], S1 = [[L[1], L[0], L[2]], [L[2], L[1], L[0]], [L[0], L[2], L[1]]].filter(function (x) { return x.join() !== L.join(); }); return chon('Biểu đồ nào đúng với số liệu: ' + C.map(function (x, i) { return x + ' ' + L[i] + '%'; }).join(', ') + '?', quat(C, L), S1.map(function (x) { return quat(C, x); }), 'So từng màu trong chú thích với số ghi trên phần đó: ' + C.map(function (x, i) { return x + ' ' + L[i] + '%'; }).join(', ') + '.', { h: 1, l: 'pics', max: 3 }); }
  function b64_dung() { var Q = pick(QT), C = Q[2].slice(0, 3), L = chia100(3), A = [[0, 1], [1, 2], [0, 2]].map(function (p) { var t = L[p[0]] > L[p[1]]; return ['Phần ' + C[p[0]] + ' lớn hơn phần ' + C[p[1]], t]; }).concat([['Phần ' + C[0] + ' chiếm một phần tư hình tròn', L[0] === 25], ['Phần ' + C[1] + ' và ' + C[2] + ' chiếm ' + (100 - L[0]) + '%', true], ['Có phần chiếm hơn một nửa hình tròn', L.some(function (x) { return x > 50; })]]), D1 = A.filter(function (x) { return x[1]; }), S1 = A.filter(function (x) { return !x[1]; }); if (S1.length < 2) return b64_dung(); return nhieu(Q[0] + '. Câu nào đúng?', lay(D1, 2).map(function (x) { return x[0]; }), lay(S1, 2).map(function (x) { return x[0]; }), C.map(function (x, i) { return x + ' ' + L[i] + '%'; }).join(', ') + '. So các số phần trăm với nhau rồi kết luận.', { v: quat(C, L), k: L.join() }); }
  function b64_hon() { var Q = pick(QT), C = Q[2].slice(0, 4), L = chia100(4), T = pick([80, 120, 200, 240, 400]), i, j; i = L.indexOf(Math.max.apply(null, L)); j = L.indexOf(Math.min.apply(null, L)); var d = L[i] - L[j]; if (T * d % 100) return b64_hon(); return buoc(Q[0] + ' (tất cả có ' + T + ' ' + Q[1] + '):', ['Phần nhiều nhất hơn phần ít nhất ' + b(d) + '%', 'Tức là hơn ' + b(T * d / 100) + ' ' + Q[1]], C[i] + ' ' + L[i] + '%, ' + C[j] + ' ' + L[j] + '%. ' + L[i] + '% − ' + L[j] + '% = ' + d + '%. ' + T + ' : 100 × ' + d + ' = ' + T * d / 100 + ' (' + Q[1] + ').', { v: quat(C, L), k: T + L.join() }); }
  function b64_haiTruong() { var a = pick([200, 300, 400]), c = pick([500, 600, 800]), p = 5 * rnd(7, 12), q = 5 * rnd(3, 6), x = a * p / 100, y = c * q / 100; if (x === y || !Number.isInteger(x) || !Number.isInteger(y)) return b64_haiTruong(); return buoc('Trường A có ' + a + ' học sinh, ' + p + '% thích bóng đá. Trường B có ' + c + ' học sinh, ' + q + '% thích bóng đá.', ['Trường A có ' + b(x) + ' bạn thích bóng đá', 'Trường B có ' + b(y) + ' bạn thích bóng đá', 'Trường ' + (x > y ? 'A' : 'B') + ' có nhiều hơn ' + b(Math.abs(x - y)) + ' bạn'], a + ' : 100 × ' + p + ' = ' + x + '; ' + c + ' : 100 × ' + q + ' = ' + y + '. ' + (x < y ? 'Tỉ số phần trăm bé hơn nhưng số bạn lại nhiều hơn vì trường B đông hơn.' : 'Hiệu: ' + x + ' − ' + y + ' = ' + (x - y) + '.')); }
  function b64_gap() { var u = pick([10, 15, 20]), k = pick([2, 3]), c = 100 - u - u * k; if (c <= 0 || c === u || c === u * k) return b64_gap(); return buoc('Biểu đồ hình quạt tròn có ba phần: phần A chiếm ' + u + '%, phần B gấp ' + k + ' lần phần A, còn lại là phần C.', ['Phần B chiếm ' + b(u * k) + '%', 'Phần C chiếm ' + b(c) + '%'], u + '% × ' + k + ' = ' + u * k + '%. 100% − ' + u + '% − ' + u * k + '% = ' + c + '%.'); }
  function b64_bangQuat() { var L = chia100(4), T = pick([40, 80, 200]), C = ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], N = L.map(function (x) { return T * x / 100; }); if (N.some(function (x) { return !Number.isInteger(x); })) return b64_bangQuat(); return buoc('Số quyển vở các tổ quyên góp:', ['Tất cả có ' + b(T) + ' quyển', 'Tổ 1 chiếm ' + b(L[0]) + '%, tổ 2 chiếm ' + b(L[1]) + '%', 'Tổ 3 và tổ 4 chiếm ' + b(L[2] + L[3]) + '%'], N.join(' + ') + ' = ' + T + '. ' + N[0] + ' : ' + T + ' = ' + pt(L[0]) + '; ' + N[1] + ' : ' + T + ' = ' + pt(L[1]) + '; còn lại ' + (L[2] + L[3]) + '%.', { v: tableHTML([['Tổ', 'Số quyển']].concat(C.map(function (x, i) { return [x, N[i]]; }))), k: T + L.join() }); }
  them(64, [b64_doc, b64_so, b64_con, b64_ptram, b64_phan, b64_bieuDo, b64_dung], [b64_hon, b64_haiTruong, b64_gap, b64_bangQuat, b64_so, b64_dung]);

  /* ---------- Bài 65. Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện sự kiện đó ---------- */
  function b65_dongXu() { var T = pick([20, 25, 30, 40, 50]), k = rnd(Math.round(T * 0.3), Math.round(T * 0.7)), g = Math.random() < 0.5; if (k * 2 === T) return b65_dongXu(); return buoc('Tung một đồng xu ' + T + ' lần, có ' + k + ' lần xuất hiện mặt sấp.', ['Số lần xuất hiện mặt ngửa: ' + b(T - k), 'Tỉ số của số lần xuất hiện mặt ' + (g ? 'sấp' : 'ngửa') + ' và tổng số lần tung (không rút gọn): ' + op(g ? k : T - k, T)], T + ' − ' + k + ' = ' + (T - k) + '. Tỉ số phải so với tổng số lần tung là ' + T + ', không so với mặt kia.'); }
  function b65_xucXac() { var L = khacNhau(6, 3, 12), T = tong(L), i = rnd(1, 6); if (T % 5) return b65_xucXac(); return buoc('Gieo một xúc xắc nhiều lần, kết quả ghi trong bảng:', ['Tổng số lần gieo: ' + b(T), 'Tỉ số của số lần xuất hiện mặt ' + i + ' chấm và tổng số lần gieo (không rút gọn): ' + op(L[i - 1], T)], L.join(' + ') + ' = ' + T + '. Mặt ' + i + ' chấm xuất hiện ' + L[i - 1] + ' lần nên tỉ số là ' + ps(L[i - 1], T) + '.', { v: tableHTML([['Số chấm', 1, 2, 3, 4, 5, 6], ['Số lần'].concat(L)]), k: L.join() }); }
  function b65_rutGon() { var d = pick([4, 5, 10, 20]), a = rnd(1, d - 1), m = pick([5, 10, 4, 2]), T = d * m, k = a * m; if (gcd(a, d) !== 1 || T < 10) return b65_rutGon(); return buoc('Bốc một quả bóng rồi bỏ lại vào túi, làm ' + T + ' lần. Có ' + k + ' lần bốc được bóng đỏ.', ['Tỉ số của số lần bốc được bóng đỏ và tổng số lần bốc, viết gọn nhất: ' + op(a, d), 'Viết dưới dạng tỉ số phần trăm: ' + bpt(a / d * 100)], ps(k, T) + ' = ' + ps(a, d) + ' = ' + pt(a / d * 100) + '.'); }
  function b65_nem() { var t = cpt([10, 20, 25, 40, 50], [40, 48, 55, 60, 65, 70, 72, 75, 80]); return buoc(pick(NM) + ' ném bóng vào rổ ' + t.a + ' lần, có ' + t.x + ' lần bóng vào rổ.', ['Số lần ném trượt: ' + b(t.a - t.x), 'Tỉ số phần trăm của số lần bóng vào rổ và tổng số lần ném: ' + bpt(t.p)], t.a + ' − ' + t.x + ' = ' + (t.a - t.x) + '. ' + t.x + ' : ' + t.a + ' = ' + n(t.p / 100) + ' = ' + pt(t.p) + '.'); }
  function b65_vach() { var L = khacNhau(3, 5, 16), C = ['Đỏ', 'Xanh', 'Vàng'], T = tong(L), i = rnd(0, 2); return buoc('Quay bánh xe có ba màu, mỗi lần quay gạch một vạch vào bảng:', ['Số lần quay: ' + b(T), 'Tỉ số của số lần dừng ở màu ' + C[i].toLowerCase() + ' và tổng số lần quay (không rút gọn): ' + op(L[i], T)], 'Mỗi nhóm có gạch chéo là 5: ' + C.map(function (x, j) { return x + ' ' + L[j]; }).join(', ') + '. ' + L.join(' + ') + ' = ' + T + '. Tỉ số: ' + ps(L[i], T) + '.', { v: V('kd', C.map(function (x, j) { return x + ':' + L[j]; }).join(',')), k: L.join() }); }
  function b65_noi() { var T = pick([20, 40]), P = lay([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90], 4), L = P.map(function (p) { return [T * p / 100 + ' lần trong ' + T + ' lần', p + '%']; }); return noi('Nối kết quả với tỉ số phần trăm:', L, 'Lấy số lần xảy ra chia cho tổng số lần rồi nhân với 100: ' + P.map(function (p) { return T * p / 100 + ' : ' + T + ' = ' + p + '%'; }).join('; ') + '.', { big: true }); }
  function b65_chan() { var L = khacNhau(6, 3, 13), T = tong(L), c = L[1] + L[3] + L[5], g = Math.random() < 0.5, x = g ? c : L[4] + L[5]; return buoc('Gieo một xúc xắc nhiều lần, kết quả ghi trong bảng:', ['Tổng số lần gieo: ' + b(T), 'Số lần xuất hiện mặt có số chấm ' + (g ? 'chẵn' : 'lớn hơn 4') + ': ' + b(x), 'Tỉ số của số lần đó và tổng số lần gieo (không rút gọn): ' + op(x, T)], (g ? 'Mặt 2, 4, 6 chấm: ' + [L[1], L[3], L[5]].join(' + ') : 'Mặt 5, 6 chấm: ' + L[4] + ' + ' + L[5]) + ' = ' + x + '. Tổng: ' + L.join(' + ') + ' = ' + T + '.', { v: tableHTML([['Số chấm', 1, 2, 3, 4, 5, 6], ['Số lần'].concat(L)]), k: L.join() + g }); }
  function b65_nguoc() { var x = ptg([3, 4, 5, 8, 10]), T = x[1] * rnd(3, 9), k = T / x[1] * x[0]; return buoc('Tung đồng xu ' + T + ' lần. Tỉ số của số lần xuất hiện mặt sấp và tổng số lần tung là ' + ps(x[0], x[1]) + '.', ['Số lần xuất hiện mặt sấp: ' + b(k), 'Số lần xuất hiện mặt ngửa: ' + b(T - k)], T + ' × ' + ps(x[0], x[1]) + ' = ' + k + '. ' + T + ' − ' + k + ' = ' + (T - k) + '.'); }
  function b65_aiHon() { var a = cpt([20, 25, 40], [60, 64, 65, 70, 72, 75, 80]), c = cpt([20, 25, 40, 50], [50, 55, 60, 66, 68, 75, 84, 85]), nm = hai(); if (a.p === c.p || a.a === c.a) return b65_aiHon(); var f = a.p > c.p ? 0 : 1; return buoc(nm[0] + ' ném ' + a.a + ' lần, trúng ' + a.x + ' lần. ' + nm[1] + ' ném ' + c.a + ' lần, trúng ' + c.x + ' lần.', ['Tỉ số phần trăm ném trúng của ' + nm[0] + ': ' + bpt(a.p), 'Tỉ số phần trăm ném trúng của ' + nm[1] + ': ' + bpt(c.p), nm[f] + ' ném giỏi hơn, hơn ' + bpt(Math.abs(a.p - c.p))], a.x + ' : ' + a.a + ' = ' + pt(a.p) + '; ' + c.x + ' : ' + c.a + ' = ' + pt(c.p) + '. So tỉ số phần trăm chứ không so số lần trúng, vì hai bạn ném số lần khác nhau.'); }
  function b65_tuiNao() {
    var k = pick([3, 3, 2, 1]), p = pick({ 3: [72, 75, 78, 81], 2: [46, 48, 52, 53], 1: [21, 24, 26, 28] }[k]), S = ['3 quả đỏ, 1 quả xanh', '2 quả đỏ, 2 quả xanh', '1 quả đỏ, 3 quả xanh', '4 quả xanh'], ly = { 3: 'gần bằng 3/4 số lần bốc nên quả đỏ có lẽ là 3 trong 4 quả', 2: 'gần một nửa số lần bốc nên số quả đỏ và số quả xanh có lẽ bằng nhau', 1: 'gần bằng 1/4 số lần bốc nên quả đỏ có lẽ là 1 trong 4 quả' }[k];
    return thu('Túi kín có 4 quả bóng đỏ và xanh. Bốc một quả rồi bỏ lại, làm 100 lần thì có ' + p + ' lần được bóng đỏ. Có thể đoán trong túi có những quả nào?', S, 3 - k, p + ' lần trong 100 lần là ' + ly + '. Đã bốc được bóng đỏ nên túi không thể có 4 quả xanh.', { l: 'list', k: p });
  }
  function b65_themLan() { var T = pick([20, 30, 40]), k = rnd(8, T - 6), m = 10, h = rnd(3, 8); return buoc('Tung đồng xu ' + T + ' lần được ' + k + ' lần mặt sấp. Tung thêm ' + m + ' lần được ' + h + ' lần mặt sấp nữa.', ['Tổng số lần tung: ' + b(T + m), 'Tổng số lần mặt sấp: ' + b(k + h), 'Tỉ số của số lần mặt sấp và tổng số lần tung (không rút gọn): ' + op(k + h, T + m)], T + ' + ' + m + ' = ' + (T + m) + '; ' + k + ' + ' + h + ' = ' + (k + h) + '. Tỉ số là ' + ps(k + h, T + m) + '.'); }
  function b65_sai() { var T = pick([20, 30, 40, 50]), k = rnd(7, T - 7), nm = pick(NM); if (2 * k === T) return b65_sai(); return chon('Tung đồng xu ' + T + ' lần, có ' + k + ' lần mặt sấp. ' + nm + ' viết tỉ số của số lần mặt sấp và tổng số lần tung là ' + tt(k, T - k) + '. Viết đúng là:', tt(k, T), [tt(T - k, T), tt(T, k), tt(T - k, k)], 'Phải so với tổng số lần tung (' + T + ' lần), không so với số lần mặt ngửa (' + (T - k) + ' lần).', { l: 'sym' }); }
  them(65, [b65_dongXu, b65_xucXac, b65_rutGon, b65_nem, b65_vach, b65_noi], [b65_chan, b65_nguoc, b65_aiHon, b65_tuiNao, b65_themLan, b65_sai]);

  /* ---------- Bài 66. Thực hành và trải nghiệm thu thập, phân tích, biểu diễn các số liệu thống kê ---------- */
  function b66_khaoSat() { var L = chia100(3), T = pick([20, 40]), N = L.map(function (x) { return T * x / 100; }), C = sample(pick(TL5)[2], 3); if (N.some(function (x) { return !Number.isInteger(x); })) return b66_khaoSat(); return buoc('Lớp 5A hỏi ý kiến các bạn và ghi bảng kiểm đếm. Tính tỉ số phần trăm của mỗi loại:', ['Tổng số bạn được hỏi: ' + b(T), C[0] + ': ' + b(N[0]) + ' bạn, chiếm ' + b(L[0]) + '%', C[1] + ': ' + b(N[1]) + ' bạn, chiếm ' + b(L[1]) + '%'], 'Đếm vạch: ' + N.join(' + ') + ' = ' + T + '. ' + N[0] + ' : ' + T + ' = ' + L[0] + '%; ' + N[1] + ' : ' + T + ' = ' + L[1] + '%; ' + C[2] + ' ' + L[2] + '%.', { v: V('kd', C.map(function (x, i) { return x + ':' + N[i]; }).join(',')), k: C.join() + L.join() }); }
  function b66_quyTrinh() {
    var x = pick([['môn thể thao các bạn lớp 5A thích nhất', 'Hỏi từng bạn, gạch vạch vào bảng kiểm đếm'], ['cách đến trường của các bạn khối 5', 'Hỏi từng bạn, gạch vạch vào bảng kiểm đếm'], ['số xe đạp, xe máy, ô tô đi qua cổng trường', 'Đứng quan sát, gạch vạch khi có xe đi qua'], ['loại sách được mượn nhiều nhất ở thư viện', 'Xem sổ mượn sách, gạch vạch cho từng loại'], ['số phút tự học mỗi tối của các bạn', 'Phát phiếu, thu lại rồi gạch vạch cho từng mức'], ['loại rác mỗi lớp nhặt được trong tuần', 'Phân loại rác rồi đếm và gạch vạch'], ['món ăn sáng các bạn hay ăn', 'Hỏi từng bạn, gạch vạch vào bảng kiểm đếm']]), g = pick(['biểu đồ cột', 'biểu đồ hình quạt tròn']);
    return xep('Nhóm em muốn tìm hiểu ' + x[0] + '. Xếp các bước theo thứ tự hợp lí:', ['Thống nhất điều cần tìm hiểu', x[1], 'Đếm các vạch rồi ghi số liệu vào bảng', 'Vẽ ' + g + ' từ bảng số liệu', 'Nhìn biểu đồ rồi rút ra nhận xét'], 'Phải biết cần tìm hiểu điều gì trước, sau đó thu thập, ghi số liệu, vẽ biểu đồ và cuối cùng mới nhận xét.', { doan: true });
  }
  function b66_chonBD() { var x = pick([['mỗi loại chiếm bao nhiêu phần trăm của cả lớp', 'Biểu đồ hình quạt tròn'], ['số cây trồng được của từng lớp để so sánh', 'Biểu đồ cột'], ['phần tiền ăn, tiền học chiếm bao nhiêu phần trăm số tiền cả tháng', 'Biểu đồ hình quạt tròn'], ['số học sinh của bốn khối lớp để so sánh', 'Biểu đồ cột'], ['mỗi loại cây chiếm bao nhiêu phần trăm diện tích khu vườn', 'Biểu đồ hình quạt tròn'], ['số giờ nắng của từng tháng để so sánh', 'Biểu đồ cột'], ['mỗi loại sách chiếm bao nhiêu phần trăm số sách của thư viện', 'Biểu đồ hình quạt tròn'], ['số huy chương của năm đội để so sánh', 'Biểu đồ cột'], ['nước mặn, nước ngọt chiếm bao nhiêu phần trăm lượng nước trên Trái Đất', 'Biểu đồ hình quạt tròn'], ['chiều cao của năm ngọn núi để so sánh', 'Biểu đồ cột']]); return chon('Muốn cho thấy rõ ' + x[0] + ' thì nên dùng loại nào?', x[1], ['Biểu đồ hình quạt tròn', 'Biểu đồ cột', 'Bảng cộng', 'Tia số'].filter(function (y) { return y !== x[1]; }), 'Biểu đồ hình quạt tròn cho thấy mỗi phần chiếm bao nhiêu so với cả hình. Biểu đồ cột giúp so sánh các số lượng với nhau.', { l: 'grid' }); }
  them(66, [b66_khaoSat, b63_vach, b64_ptram, b64_doc, b63_day, b66_quyTrinh], [b66_khaoSat, b66_chonBD, b64_bangQuat, b63_khoang, b64_hon, b63_haiBuoi, b65_aiHon]);

  /* ---------- Bài 67. Luyện tập chung ---------- */
  onBai(67, [63, 64, 65, 64, 63], [b66_khaoSat, b64_so], [b66_chonBD, b64_hon, b65_nguoc]);

  /* ---------- Bài 68 đến 75. Ôn tập cuối năm ---------- */
  function b69_dienKho() { var a = rnd(2, 9), m = [2, 4, 5, 8], d = pick(m), t = rnd(1, d - 1); if (gcd(t, d) > 1) return b69_dienKho(); var x = a + t / d; return bd('Viết ' + S(a) + ps(t, d) + ' dưới dạng số thập phân rồi tính:', [S(a) + ps(t, d) + ' = ' + b(x), S(a) + ps(t, d) + ' × 4 = ' + b(x * 4)], ps(t, d) + ' = ' + t + ' : ' + d + ' = ' + n(t / d) + ' nên hỗn số bằng ' + n(x) + '. ' + n(x) + ' × 4 = ' + n(r2(x * 4)) + '.'); }
  onBai(68, [1, 3, 4, 7, 10, 11, 13], [b14_canNang], [b14_doiLamTron]);
  onBai(69, [2, 5, 6, 19, 21, 22, 23], [b69_dienKho], [b69_dienKho]);
  onBai(70, [36, 37, 38, 39, 40, 41], [b44_loi], [b44_vuon, b44_loi]);
  onBai(71, [25, 26, 27, 50, 51, 52, 53], [b55_du], [b55_beKinh]);
  onBai(72, [12, 15, 16, 46, 47, 56], [b48_bang, b18_doi], [b48_hon, b18_dungSai]);
  onBai(73, [59, 60, 57, 58, 59, 60], [b61_buocChan], [b61_haiCach, b61_banDo]);
  onBai(74, [63, 64, 65, 64, 63, 65], [b66_khaoSat], [b66_chonBD, b66_khaoSat]);
  onBai(75, [5, 11, 21, 22, 27, 38, 41, 47, 52, 57, 60, 64], [], []);

  /* =====================================================================================================
     TIẾNG VIỆT 5: kho câu theo từng kiến thức luyện từ và câu (TVC), bài đọc mới, đoạn văn, thành ngữ, phần viết.
     Câu đánh nhãn: các từ cách nhau bằng dấu cách, từ nhiều tiếng nối bằng _, nhãn sau dấu / (d danh từ, đ động từ, t tính từ…).
     Mọi danh sách chỉ nối vào cuối. Ghép vào 31 tuần ở cuối phần Tiếng Việt.
     ===================================================================================================== */
  var TVC = {};
  function tui(L) { var q = []; return function () { if (!q.length) q = shuffle(L.map(function (_, i) { return i; })); return L[q.pop()]; }; }   /* rút lần lượt, hết túi mới lặp lại */
  function dongs(s) { return s.trim().split('\n').map(function (x) { return x.trim().split('|').map(function (y) { return y.trim(); }); }); }
  function tokTV(s) { return s.trim().split(/\s+/).map(function (x) { var m = x.match(/^([“"(]?)(.+?)(?:\/([a-zđ]+))?([,;:.!?…”"]*)$/); return { w: m[1] + m[2].replace(/_/g, ' '), g: m[3] || '', p: m[4] }; }); }
  function sach(s) { return tokTV(s).map(function (x) { return x.w + x.p; }).join(' '); }   /* câu sạch, bỏ nhãn */
  function tuNhan(s, g) { return tokTV(s).filter(function (x) { return x.g === g; }).map(function (x) { return x.w; }); }
  function nho1(w) { return w.charAt(0).toLowerCase() + w.slice(1); }
  function nho1ten(w) { return /^(Nam|Lan|Mai|Hải|Hà Nội|Hà|Minh|Tuấn|Hùng|Hồ Gươm|Sa Pa|Huế|Đà Lạt|Hội An|Đền Hùng)(?![^\s,.\/_])/.test(w) ? w : nho1(w); }   /* chữ đầu thành chữ thường, trừ tên riêng */
  function caSo(k) { return k > 2 ? 'tất cả ' + k + ' ' : k === 2 ? 'cả 2 ' : ''; }
  function bo(L) { var r = tui(L); return function (n) { var o = [], g = 0; while (o.length < n && g++ < 60) { var x = r(); if (o.indexOf(x) < 0) o.push(x); } return o; }; }   /* rút n phần tử khác nhau */
  function cham(de, s, nhan, giai, k) {   /* chạm các từ mang một trong các nhãn */
    var T = tokTV(s), z = T.length - 1;
    return { type: 'tap', prompt: de, tokens: T.map(function (x, j) { return x.w + (j < z ? x.p : x.p || '.'); }), correct: T.map(function (x, j) { return x.g && nhan.indexOf(x.g) >= 0 ? j : -1; }).filter(function (j) { return j >= 0; }), end: '\u200b', explain: giai, key: 'ch' + (k || '') + nhan + s };
  }
  function ke(L) { return '<b>' + L.join('</b>, <b>') + '</b>'; }
  function eg(s) { return '<div class="g-eg" style="text-align:left">' + s + '</div>'; }
  function trong(s) { return s.replace(/___/g, BLE); }

  /* ---------- 1. Danh từ, động từ, tính từ ---------- */
  var TL_TEN = { d: 'danh từ', 'đ': 'động từ', t: 'tính từ' }, TL_NHO = { d: 'chỉ người, vật, hiện tượng hoặc thời gian', 'đ': 'chỉ hoạt động, trạng thái', t: 'chỉ đặc điểm, tính chất' };
  var TL_CAU = [
    'Lũ_trẻ/d reo_hò/đ trên triền_đê/d xanh_mướt/t.', 'Cánh_diều/d chao_lượn/đ giữa bầu_trời/d trong_xanh/t.', 'Bà/d kể/đ những câu_chuyện/d thú_vị/t.', 'Chú_dế/d cất/đ tiếng_gáy/d trên bờ_ruộng/d ẩm_ướt/t.',
    'Minh/d thả/đ chiếc_thuyền_giấy/d theo dòng_suối/d trong_veo/t.', 'Dòng_suối/d mát_lạnh/t chảy/đ qua khu_rừng/d yên_tĩnh/t.', 'Đàn_voi/d to_lớn/t tìm/đ hồ_nước/d giữa rừng_già/d.', 'Sương/d trắng/t bao_phủ/đ cả thung_lũng/d.',
    'Gió/d mạnh/t cuốn/đ những chiếc_lá/d khô/t.', 'Bầy_ong/d chăm_chỉ/t hút/đ mật/d trong vườn_nhãn/d.', 'Cô_giáo/d khen/đ bài_văn/d hay/t của Lan/d.', 'Học_sinh/d chăm_chú/t nghe/đ câu_chuyện/d về nhà_bác_học/d.',
    'Cuốn_sách/d cũ/t dẫn/đ Nam/d vào một thế_giới/d kì_diệu/t.', 'Hà/d kiên_nhẫn/t giải/đ bài_toán/d khó/t.', 'Thư_viện/d yên_tĩnh/t chào_đón/đ những bạn_đọc/d nhỏ/t.', 'Nghệ_nhân/d khéo_léo/t nặn/đ những con_tò_he/d sặc_sỡ/t.',
    'Hoạ_sĩ/d vẽ/đ dòng_sông/d hiền_hoà/t bằng bút_lông/d.', 'Khán_giả/d vỗ_tay/đ khen/đ giọng_hát/d trong_trẻo/t.', 'Bác_nông_dân/d gặt/đ lúa/d trên cánh_đồng/d vàng_óng/t.', 'Mẹ/d nấu/đ nồi_canh/d thơm_phức/t cho cả nhà/d.',
    'Cô_lao_công/d quét/đ con_phố/d dài/t.', 'Chiếc_ghe/d chở/đ dưa_hấu/d và xoài/d chín/t.', 'Phiên_chợ/d đông_vui/t họp/đ dưới chân_núi/d.', 'Người_lính/d dũng_cảm/t canh_giữ/đ hòn_đảo/d xa_xôi/t.',
    'Nhân_dân/d xây/đ ngôi_đền/d để tưởng_nhớ/đ vị_tướng/d.', 'Con_tàu/d khổng_lồ/t bay/đ vào vũ_trụ/d bao_la/t.', 'Các bạn_nhỏ/d trồng/đ cây/d và nhặt/đ rác/d ở công_viên/d.', 'Cơn_mưa/d lớn/t gột_rửa/đ những mái_nhà/d đỏ/t.'];
  /* câu không có tính từ */
  var TL_KT = ['Em viết thư gửi ông bà ngoại ở quê.', 'Nam đá bóng cùng các bạn trong xóm.', 'Bố sửa chiếc xe đạp của em ngoài sân.', 'Lớp em trồng cây trước cổng trường.', 'Chim hót trên cành cây bên cửa sổ.', 'Bà bán hoa và rau ở chợ đầu làng.', 'Cả nhà ngồi quanh mâm cơm trò chuyện.', 'Thuyền rời bến ra khơi lúc bình minh.', 'Chúng em xếp hàng vào lớp sau tiếng trống.', 'Mẹ gấp quần áo cho cả nhà vào buổi tối.', 'Đàn chim bay về tổ trên ngọn tre.', 'Ông pha trà mời khách ngoài hiên nhà.', 'Cô thủ thư đặt những cuốn sách lên giá.', 'Các chú công nhân xây cầu qua sông.'];
  /* một từ, hai từ loại: [từ, loại 1, câu 1, loại 2, câu 2] */
  var TL_HAI = dongs(`
kỉ niệm|d|Cuốn sổ giữ nhiều * của lớp em.|đ|Trường em * mười năm thành lập.
suy nghĩ|d|Em kể cho mẹ nghe những * của mình.|đ|Nam * rất lâu trước bài toán khó.
ước mơ|d|Những * của Hà rất đẹp.|đ|Hà * trở thành phi công.
hi vọng|d|Thầy đặt nhiều * vào lớp em.|đ|Thầy * lớp em sẽ tiến bộ.
yêu cầu|d|Con hãy đọc kĩ * của bài tập.|đ|Cô * cả lớp giữ trật tự.
cày|d|Con trâu kéo chiếc * nặng.|đ|Bác Ba * xong thửa ruộng.
cân|d|Mẹ đặt túi gạo lên chiếc *.|đ|Cô bán hàng * hai ki-lô-gam táo.
quạt|d|Chiếc * nan treo trên vách.|đ|Bà * cho em ngủ.
cưa|d|Bố mài lại chiếc * cùn.|đ|Bố * thanh gỗ làm đôi.
nhận xét|d|Em đọc những * của cô ở cuối bài.|đ|Cô * bài làm của từng bạn.
đề nghị|d|Cả lớp đồng ý với * của bạn Lan.|đ|Bạn Lan * cả lớp cùng quyên góp sách.
khó khăn|d|Cả nhà cùng vượt qua mọi *.|t|Đường lên bản rất *.
thành công|d|Mọi * đều cần sự chăm chỉ.|t|Buổi biểu diễn rất *.
hạnh phúc|d|Mẹ luôn tìm thấy * trong những việc nhỏ.|t|Cả nhà em sống rất *.
anh hùng|d|Kim Đồng là một * nhỏ tuổi.|t|Dân tộc ta là một dân tộc rất *.`);
  function tlDien(s, w) { var x = s.replace('*', '<b>' + w + '</b>'); return s.charAt(0) === '*' ? '<b>' + cl(w) + '</b>' + s.slice(1) : x; }
  /* bốn từ, từ thứ nhất khác từ loại: [từ lạc, loại lạc, loại chung, ba từ còn lại] */
  var TL_LAC = dongs(`
vui vẻ|t|d|niềm vui, nỗi buồn, tình thương
buồn bã|t|d|nỗi buồn, sự thật, cuộc sống
yêu thương|đ|d|tình yêu, tình bạn, lòng biết ơn
niềm tin|d|đ|tin tưởng, trông mong, chờ đợi
nỗi nhớ|d|đ|nhớ, quên, ghi nhớ
cái đẹp|d|t|đẹp đẽ, xinh xắn, duyên dáng
chạy nhảy|đ|t|nhanh nhẹn, nhanh nhảu, lanh lợi
màu xanh|d|t|xanh biếc, xanh rì, xanh mướt
xanh um|t|d|màu xanh, bầu trời, cây cối
học tập|đ|d|học sinh, học phí, học kì
bài học|d|đ|học hỏi, học tập, tự học
sự hi sinh|d|đ|hi sinh, chiến đấu, bảo vệ
dũng cảm|t|d|lòng dũng cảm, người anh hùng, ý chí
sáng tác|đ|d|bài thơ, bản nhạc, bức tranh
cơn giận|d|đ|giận dỗi, trách móc, la mắng
bay lượn|đ|t|cao vút, bao la, mênh mông`);
  var TL_LOAI = [['danh từ chỉ người', 'thợ mỏ, bác sĩ, hàng xóm, du khách, cô thủ thư'], ['danh từ chỉ đồ vật', 'cái cuốc, chiếc đèn, quyển lịch, bộ bàn ghế'], ['danh từ chỉ hiện tượng tự nhiên', 'sấm chớp, cầu vồng, động đất, sương mù'], ['danh từ chỉ thời gian', 'buổi trưa, mùa thu, thế kỉ, tuần lễ'],
    ['động từ chỉ hoạt động', 'gieo trồng, khiêng vác, nô đùa, nhảy múa'], ['động từ chỉ trạng thái', 'lo sợ, nhớ nhung, giận dỗi, yêu mến'], ['tính từ chỉ màu sắc', 'đỏ thắm, tím biếc, vàng hoe, trắng ngà'], ['tính từ chỉ hình dáng', 'cao vút, tròn xoe, mảnh mai, cong cong'], ['tính từ chỉ phẩm chất của người', 'thật thà, khiêm tốn, dũng cảm, nhân hậu']];
  var TL_TAO = [['niềm', ['vui', 'tự hào', 'tin yêu', 'hi vọng']], ['nỗi', ['buồn', 'nhớ', 'lo', 'vất vả']], ['sự', ['im lặng', 'hi sinh', 'chăm chỉ', 'giúp đỡ']], ['cuộc', ['thi', 'họp', 'dạo chơi', 'thám hiểm']], ['cái', ['đẹp', 'xấu', 'ác', 'hay']]];
  var rTL = tui(TL_CAU), rTL2 = tui(TL_CAU), rLac = tui(TL_LAC), rHai = tui(TL_HAI);
  function tlGiai(s) { return ['d', 'đ', 't'].map(function (g) { var L = tuNhan(s, g).map(nho1ten); return L.length ? cl(TL_TEN[g]) + ': ' + ke(L) : ''; }).filter(Boolean).join('. ') + '.'; }
  function tl_cham() { var s = rTL(), G = ['d', 'đ', 't'].filter(function (g) { return tuNhan(s, g).length; }), g = pick(G), k = tuNhan(s, g).length; return cham('Chạm vào <b>' + caSo(k) + TL_TEN[g] + '</b> trong câu <small>(' + TL_NHO[g] + ')</small>:', s, g, tlGiai(s), 'tl'); }
  function tl_nhom() {
    var s = rTL2(), L = [], co = {}, ten = ['d', 'đ', 't'], g = 0;
    while (g++ < 12) { ten.forEach(function (k, i) { tuNhan(s, k).map(nho1ten).forEach(function (w) { if (!co[w] && L.filter(function (x) { return x[1] === i; }).length < 2) { co[w] = 1; L.push([w, i]); } }); }); if (ten.every(function (_, i) { return L.filter(function (x) { return x[1] === i; }).length === 2; })) break; s = pick(TL_CAU); }
    return nhom('Xếp các từ vào đúng nhóm từ loại:', ['Danh từ', 'Động từ', 'Tính từ'], L, ten.map(function (k, i) { return cl(TL_TEN[k]) + ' ' + TL_NHO[k] + ': ' + ke(L.filter(function (x) { return x[1] === i; }).map(function (x) { return x[0]; })); }).join('<br>') + '.');
  }
  function tl_loai() { var L = lay(TL_LOAI, 4).map(function (x) { return [pick(x[1].split(', ')), x[0]]; }); return noi('Nối mỗi từ với nhóm của nó:', L, L.map(function (x) { return '<b>' + x[0] + '</b>: ' + x[1]; }).join('; ') + '.'); }
  function tlDoi() { var a = pick(TL_CAU), c; do { c = pick(TL_CAU); } while (c === a); return a.replace(/\.$/, ',') + ' còn ' + nho1ten(c); }   /* câu dài hơn: hai vế */
  function tl_dem() { var s = Math.random() < 0.5 ? pick(TL_CAU) : tlDoi(), g = pick(['đ', 't'].filter(function (g) { return tuNhan(s, g).length; })), L = tuNhan(s, g).map(nho1ten); return so('Câu sau có mấy <b>' + TL_TEN[g] + '</b>?' + eg(sach(s)), L.length, '', 'Có ' + L.length + ' ' + TL_TEN[g] + ' trong câu: ' + ke(L) + '.'); }
  function tl_tao() { var L = lay(TL_TAO, 4).map(function (x) { return [x[0], pick(x[1])]; }); return noi('Ghép hai cột để tạo thành <b>danh từ</b>:', L, 'Thêm ' + L.map(function (x) { return '“' + x[0] + '”'; }).join(', ') + ' vào trước động từ, tính từ thì được danh từ: ' + ke(L.map(function (x) { return x.join(' '); })) + '.'); }
  function tl_hai() {
    var L = lay(TL_HAI.filter(function (x) { return x[3] === 'đ'; }), 3), I = []; L.forEach(function (x) { I.push([tlDien(x[2], x[0]), 0], [tlDien(x[4], x[0]), 1]); }); var bo = rnd(0, 5); I.splice(bo, 1);
    return nhom('Từ in đậm là danh từ hay động từ? Xếp các câu vào đúng nhóm:', ['Danh từ', 'Động từ'], I, 'Cùng một từ nhưng có câu là danh từ (chỉ sự vật, đứng được sau “những, chiếc, một”), có câu là động từ (chỉ hoạt động, trạng thái).', { itemHtml: true });
  }
  function tl_hai2() { var x = rHai(), k = rnd(0, 1), c = k ? x[4] : x[2], g = k ? x[3] : x[1]; return thu('Từ in đậm trong câu sau là từ loại gì?' + eg(tlDien(c, x[0])), ['Danh từ', 'Động từ', 'Tính từ'], ['d', 'đ', 't'].indexOf(g), '“' + cl(x[0]) + '” trong câu này là ' + TL_TEN[g] + ', ' + (g === 'd' ? 'gọi tên sự vật' : TL_NHO[g]) + '. Ở câu “' + (k ? x[2] : x[4]).replace('*', x[0]) + '” thì nó lại là ' + TL_TEN[k ? x[1] : x[3]] + '.', { l: 'sym' }); }
  function tl_lac() { var x = rLac(), T = x[3].split(', '); return chon('Từ nào <b>không cùng từ loại</b> với ba từ còn lại?', x[0], T, '“' + cl(x[0]) + '” là ' + TL_TEN[x[1]] + '. Ba từ ' + T.join(', ') + ' đều là ' + TL_TEN[x[2]] + '.', { max: 4 }); }
  function tl_co() { var A = lay(TL_CAU.filter(function (s) { return tuNhan(s, 't').length; }), 2); return nhieu('Những câu nào <b>có tính từ</b>?', A.map(sach), lay(TL_KT, 2), A.map(function (s) { return 'Câu “' + sach(s) + '” có tính từ ' + ke(tuNhan(s, 't')) + '.'; }).join(' ') + ' Hai câu kia không có từ nào chỉ đặc điểm, tính chất.', {}); }
  function tl_cham2() { var s, G; do { s = tlDoi(); G = ['d', 'đ', 't'].filter(function (g) { var k = tuNhan(s, g).length; return k > 1 && k < 6; }); } while (!G.length); var g = pick(G); return cham('Chạm vào <b>' + caSo(tuNhan(s, g).length) + TL_TEN[g] + '</b> trong câu:', s, g, tlGiai(s), 'tl2'); }
  TVC.tl = { 2: [tl_cham, tl_nhom, tl_loai, tl_dem, tl_hai2], 3: [tl_cham2, tl_hai, tl_tao, tl_lac, tl_co] };

  /* ---------- 2. Đại từ ---------- */
  var DT_TEN = { x: 'đại từ xưng hô', h: 'đại từ dùng để hỏi', t: 'đại từ thay thế' };
  var DT_CAU = ['Tớ/x cho cậu/x mượn quyển truyện nhé!', 'Chúng_tôi/x trồng cây, còn họ/x tưới nước.', 'Ai/h gọi tôi/x từ ngoài cổng?', 'Cậu/x thích đọc gì/h?', 'Chúng_ta/x sẽ đi đâu/h vào cuối tuần?', 'Nó/x trốn ở đâu/h mà tớ/x tìm mãi không thấy?',
    'Con mèo nằm sưởi nắng, nó/x lim dim đôi mắt.', 'Tôi/x vẽ tranh, họ/x tô màu, chúng_tôi/x cùng treo lên tường.', 'Lan thích múa, tôi/x cũng vậy/t.', 'Bố dậy sớm, mẹ cũng thế/t.', 'Quê tôi/x ở Huế, đó/t là một nơi yên bình.', 'Bao_nhiêu/h người đã giúp chúng_ta/x?',
    'Sao/h cậu/x buồn?', 'Cậu/x chọn bức tranh nào/h?', 'Ai/h biết nó/x ở đâu/h?', 'Đàn chim sà xuống, chúng/x nhặt từng hạt thóc.', 'Chúng_mình/x cùng làm báo tường nhé!', 'Các bác thợ xây rất vất vả, tôi/x biết ơn họ/x.', 'Tớ/x quên áo mưa, cậu/x cho tớ/x đi cùng nhé!', 'Hùng bơi giỏi, em trai Hùng cũng thế/t.',
    'Cậu/x mua cái mũ bao_nhiêu/h tiền?', 'Chúng_tôi/x đến Đà Lạt, đó/t là thành phố của hoa.', 'Cái gì/h làm cậu/x cười?', 'Cậu/x định rủ ai/h đi cùng?'];
  /* đại từ thay cho từ ngữ nào: [hai câu (đại từ in đậm), đại từ, được thay, các từ ngữ khác trong câu] */
  var DT_THAY = dongs(`
Chú gà trống vươn cổ gáy vang. *Nó* đánh thức cả xóm.|Nó|chú gà trống|cả xóm; tiếng gáy
Nam và Hải rất mê bóng đá. Chiều nào *họ* cũng ra sân tập.|họ|Nam và Hải|bóng đá; sân tập
Đà Lạt có rất nhiều hoa. *Đó* là thành phố em muốn đến nhất.|Đó|Đà Lạt|nhiều hoa; em
Cây bàng đầu ngõ đã già. Lũ trẻ vẫn thích chơi dưới gốc của *nó*.|nó|cây bàng đầu ngõ|lũ trẻ; cái gốc
Các bác thợ xây đến từ sáng sớm. *Họ* đang xây những bức tường cuối cùng.|Họ|các bác thợ xây|những bức tường; sáng sớm
Đàn kiến khiêng một mẩu bánh lớn. *Chúng* đi thành hàng dài về tổ.|Chúng|đàn kiến|mẩu bánh; hàng dài
Vịnh Hạ Long đón hàng triệu du khách. Ai đến *đây* cũng muốn ngắm hang động.|đây|Vịnh Hạ Long|du khách; hang động
Hoa sen nở khắp mặt hồ. Hương thơm của *chúng* lan xa theo gió.|chúng|hoa sen|mặt hồ; gió
Bà kể cho em nghe về cô Tấm. *Cô ấy* hiền lành, chăm chỉ.|Cô ấy|cô Tấm|bà; em
Quyển từ điển nằm trên giá cao. Em phải bắc ghế mới lấy được *nó*.|nó|quyển từ điển|giá cao; cái ghế`);
  var DT_THAY2 = dongs(`
Chị em thích đọc truyện cổ tích. Em cũng *vậy*.|vậy|thích đọc truyện cổ tích|chị em; truyện cổ tích
Ông ngoại dậy từ năm giờ sáng. Bà ngoại cũng *thế*.|thế|dậy từ năm giờ sáng|ông ngoại; năm giờ sáng
Minh nói dối mẹ rồi thấy rất ân hận. Cậu tự hứa sẽ không bao giờ làm *thế* nữa.|thế|nói dối mẹ|thấy rất ân hận; cậu tự hứa
Lớp em nhặt rác trên bãi biển. Việc *đó* làm ai cũng vui.|đó|nhặt rác trên bãi biển|lớp em trên bãi biển; làm ai cũng vui
Hà tập đàn mỗi ngày một giờ. Nhờ *vậy*, tiếng đàn của Hà ngày càng hay.|vậy|tập đàn mỗi ngày một giờ|tiếng đàn của Hà ngày càng hay; tiếng đàn
Lan rất chăm tưới cây. Hoa cũng *thế*.|thế|rất chăm tưới cây|Lan; cây
Trời đang nắng bỗng đổ mưa to. *Điều đó* làm đoàn tham quan bất ngờ.|Điều đó|trời đang nắng bỗng đổ mưa to|làm đoàn tham quan bất ngờ; đoàn tham quan
Nam nhường ghế cho cụ già trên xe buýt. Ai cũng khen việc làm *đó*.|đó|nhường ghế cho cụ già|ai cũng khen việc làm; trên xe buýt
Tuấn xin lỗi bạn trước cả lớp. Làm được *như thế* là rất dũng cảm.|như thế|xin lỗi bạn trước cả lớp|rất dũng cảm; cả lớp
Mẹ em làm nghề may, dì em cũng *vậy*.|vậy|làm nghề may|mẹ em; dì em`);
  function dtHTML(s) { return s.replace(/\*([^*]+)\*/, '<b>$1</b>'); }
  /* câu lặp từ, thay bằng đại từ nào cho hợp */
  var DT_LAP = [['Con mèo nhà Lan rất khôn. [Con mèo] biết tự mở cửa bếp.', 'Nó'], ['Các chú công nhân làm việc suốt đêm. [Các chú công nhân] sửa xong con đường trước khi trời sáng.', 'Họ'], ['Đàn chim én bay về phương nam. [Đàn chim én] sẽ trở lại khi mùa xuân đến.', 'Chúng'], ['Sa Pa có nhiều núi cao và sương mù. [Sa Pa] là nơi em muốn trở lại.', 'Đó'], ['Lan được giải Nhất cuộc thi vẽ. [Lan] cười rạng rỡ khi nhận giấy khen.', 'Bạn ấy'],
    ['Chiếc xe đạp của Nam đã cũ. [Chiếc xe đạp] vẫn chạy rất êm.', 'Nó'], ['Các nghệ sĩ xiếc bước ra sân khấu. [Các nghệ sĩ xiếc] cúi chào khán giả.', 'Họ'], ['Những chú ong bay khắp vườn. [Những chú ong] chăm chỉ tìm mật.', 'Chúng'], ['Hồ Gươm nằm giữa Thủ đô. [Hồ Gươm] là nơi người Hà Nội thích dạo chơi.', 'Đó'], ['Tuấn học bơi từ năm sáu tuổi. [Tuấn] bơi giỏi nhất lớp.', 'Bạn ấy']];
  var DT_HOI = [['ai', 'người'], ['đâu', 'nơi chốn'], ['bao nhiêu', 'số lượng'], ['sao', 'nguyên nhân'], ['gì', 'sự vật, sự việc'], ['bao giờ', 'thời gian']];
  var DT_LS = [['Tớ mượn cậu cái thước được không?', 0], ['Bác ơi, cháu hỏi đường ra bến xe ạ.', 0], ['Thưa cô, em xin phép vào lớp ạ.', 0], ['Bài này cậu nhầm một chỗ, tớ chỉ cho nhé.', 0], ['Ông ơi, cháu mời ông xơi cơm ạ.', 0], ['Chúng mình cùng làm cho nhanh nhé!', 0], ['Chị ơi, chị xem giúp em bài toán này với ạ.', 0],
    ['Đưa tao cái thước!', 1], ['Ê, bến xe ở đâu?', 1], ['Cho vào lớp cái!', 1], ['Mày làm sai rồi, dốt thế!', 1], ['Này, ra ăn cơm!', 1], ['Tránh ra cho tao làm!', 1], ['Bài toán này làm thế nào, nói mau!', 1]];
  /* bốn lời thoại theo đúng thứ tự */
  var DT_THOAI = [
    ['– Cậu ơi, cậu có thấy cái bút của tớ đâu không?', '– Bút của cậu màu gì?', '– Nó màu xanh, có dán hình con cá.', '– À, nó nằm dưới gầm bàn kia kìa!'],
    ['– Bác ơi, đây có phải nhà bạn Hoa không ạ?', '– Đúng rồi, cháu là ai thế?', '– Cháu là Mai, bạn cùng lớp của Hoa ạ.', '– Mai đấy à, cháu vào đi, Hoa đang ở trong vườn.'],
    ['– Bố ơi, ai đã trồng cây khế này ạ?', '– Ông nội con trồng nó từ hồi bố còn bé.', '– Thế là nó còn nhiều tuổi hơn con ạ?', '– Ừ, nó hơn con đến hai chục tuổi đấy.'],
    ['– Cuối tuần này chúng ta đi đâu?', '– Chúng mình đi bảo tàng nhé!', '– Hay đấy, ở đó có những gì?', '– Có cả một bộ xương khủng long to bằng nửa sân trường!'],
    ['– Sao hôm nay cậu đến muộn thế?', '– Xe đạp của tớ bị thủng lốp giữa đường.', '– Thế cậu làm thế nào?', '– May có bác thợ gần đó vá giúp tớ.'],
    ['– Cô ơi, thư viện mở cửa đến mấy giờ ạ?', '– Đến năm giờ chiều em nhé.', '– Dạ, thế em mượn được mấy quyển một lần ạ?', '– Mỗi lần hai quyển, và em nhớ trả đúng hẹn.'],
    ['– Con mèo của cậu tên là gì?', '– Nó tên là Mướp.', '– Sao cậu lại đặt tên ấy cho nó?', '– Vì lông nó vằn vện như quả mướp già.']];
  /* viết lại cho khỏi lặp: [đoạn lặp, câu hay, các câu chưa đúng] */
  var DT_SUA = [
    ['Bà em trồng hoa hồng. Bà em chăm hoa hồng như chăm con.', 'Bà em trồng hoa hồng. Bà chăm chúng như chăm con.', ['Bà em trồng hoa hồng. Họ chăm nó như chăm con.', 'Bà em trồng hoa hồng. Chúng chăm bà như chăm con.']],
    ['Nam có một chú chó. Ngày nào Nam cũng tắm cho chú chó.', 'Nam có một chú chó. Ngày nào cậu cũng tắm cho nó.', ['Nam có một chú chó. Ngày nào nó cũng tắm cho cậu.', 'Nam có một chú chó. Ngày nào họ cũng tắm cho chúng.']],
    ['Các bạn lớp 5A tập kịch. Các bạn lớp 5A diễn vở kịch vào thứ Sáu.', 'Các bạn lớp 5A tập kịch. Họ diễn vở kịch ấy vào thứ Sáu.', ['Các bạn lớp 5A tập kịch. Nó diễn vở kịch ấy vào thứ Sáu.', 'Các bạn lớp 5A tập kịch. Cậu ấy diễn vở kịch ấy vào thứ Sáu.']],
    ['Hội An có phố cổ. Du khách đến Hội An để ngắm đèn lồng.', 'Hội An có phố cổ. Du khách đến đó để ngắm đèn lồng.', ['Hội An có phố cổ. Du khách đến họ để ngắm đèn lồng.', 'Hội An có phố cổ. Du khách đến nó để ngắm đèn lồng.']],
    ['Lan thích học vẽ. Hà cũng thích học vẽ.', 'Lan thích học vẽ. Hà cũng vậy.', ['Lan thích học vẽ. Họ cũng vậy.', 'Lan cũng vậy. Hà thích học vẽ.']],
    ['Đàn trâu về làng. Trên lưng đàn trâu là mấy chú bé.', 'Đàn trâu về làng. Trên lưng chúng là mấy chú bé.', ['Đàn trâu về làng. Trên lưng họ là mấy chú bé.', 'Đàn trâu về làng. Trên lưng đó là mấy chú bé.']]];
  var rDT = tui(DT_CAU), rDTx = tui(DT_CAU.filter(function (s) { return tuNhan(s, 'x').length && (tuNhan(s, 'h').length || tuNhan(s, 't').length); })), rThay = tui(DT_THAY), rThoai = tui(DT_THOAI), rSua = tui(DT_SUA);
  function dtGiai(s) { return ['x', 'h', 't'].map(function (g) { var L = uniq(tuNhan(s, g).map(nho1ten)); return L.length ? cl(DT_TEN[g]) + ': ' + ke(L) : ''; }).filter(Boolean).join('. ') + '.'; }
  function dt_cham() { var s = rDT(), k = tokTV(s).filter(function (x) { return x.g; }).length; return cham('Chạm vào <b>' + caSo(k) + 'đại từ</b> trong câu:', s, 'xht', dtGiai(s), 'dt'); }
  function dt_cham2() { var s = rDTx(), g = pick(['x', 'h', 't'].filter(function (g) { return tuNhan(s, g).length; })), k = tuNhan(s, g).length; return cham('Chỉ chạm vào <b>' + DT_TEN[g] + '</b> trong câu <small>(có ' + k + ' từ)</small>:', s, g, dtGiai(s), 'dt2'); }
  function dtThay(x) { return chon('Từ in đậm thay cho từ ngữ nào?' + eg(dtHTML(x[0])), x[2], x[3].split('; '), '“' + x[1] + '” thay cho “' + x[2] + '” ở câu trước để khỏi lặp từ.', { l: 'list' }); }
  function dt_thay() { return dtThay(rThay()); }
  function dt_thay2() { return dtThay(pick(DT_THAY2)); }
  function dt_hoi() { var L = lay(DT_HOI, 4); return noi('Mỗi đại từ sau dùng để hỏi về điều gì?', L, L.map(function (x) { return '“' + x[0] + '” hỏi về ' + x[1]; }).join('; ') + '.'); }
  function dt_nhom() {
    var W = { x: ['tôi', 'chúng tớ', 'họ', 'nó', 'chúng ta', 'mình', 'chúng nó'], h: ['ai', 'gì', 'đâu', 'bao nhiêu', 'nào', 'bao giờ'], t: ['vậy', 'thế', 'đó', 'như thế', 'như vậy'] }, I = []; ['x', 'h', 't'].forEach(function (g, i) { lay(W[g], 2).forEach(function (w) { I.push([w, i]); }); });
    return nhom('Xếp các đại từ vào đúng nhóm:', ['Để xưng hô', 'Để hỏi', 'Để thay thế'], I, ['x', 'h', 't'].map(function (g, i) { return cl(DT_TEN[g]) + ': ' + ke(I.filter(function (x) { return x[1] === i; }).map(function (x) { return x[0]; })); }).join('<br>') + '.');
  }
  function dt_lap() { var co = {}, L = shuffle(DT_LAP).filter(function (x) { return co[x[1]] ? 0 : (co[x[1]] = 1); }).slice(0, 4); return noi('Nối mỗi câu với đại từ thay được cho phần <b>in đậm</b>:', L.map(function (x) { return [x[0].replace(/\[(.+?)\]/, '<b>$1</b>'), x[1]]; }), L.map(function (x) { return '<b>' + x[1] + '</b> thay cho “' + nho1ten(x[0].match(/\[(.+?)\]/)[1]) + '”'; }).join('; ') + '. Thay như vậy câu văn khỏi lặp từ.', { html: true }); }
  function dt_ls() { var I = lay(DT_LS.filter(function (x) { return !x[1]; }), 3).concat(lay(DT_LS.filter(function (x) { return x[1]; }), 3)); return nhom('Cách xưng hô nào lịch sự? Xếp các lời nói vào đúng nhóm:', ['Lịch sự', 'Chưa lịch sự'], I, 'Lời nói lịch sự có xưng hô đúng vai (tớ, cậu, cháu, em…), có từ “ạ, nhé”. Xưng “tao, mày” hoặc nói trống không là chưa lịch sự.'); }
  function dt_thoai() { var x = rThoai(); return xep('Xếp các lời thoại thành một cuộc trò chuyện hợp lí:', x, 'Con để ý lời hỏi, lời đáp và các đại từ: “nó”, “đó”, “thế” nhắc lại điều vừa nói ở lời trước.', { doan: 1, finish: function (a) { return a.join('<br>'); } }); }
  function dt_sua() { var x = rSua(); return chon('Cách nào viết lại đoạn sau cho khỏi lặp từ mà <b>vẫn đúng nghĩa</b>?' + eg(x[0]), x[1], x[2], 'Đại từ phải hợp với từ nó thay: một con vật, một đồ vật dùng “nó”; nhiều con vật, đồ vật dùng “chúng”; nhiều người dùng “họ”; nơi chốn dùng “đó”; nhắc lại việc làm, sở thích dùng “vậy”.', { l: 'list' }); }
  TVC.dt = { 2: [dt_cham, dt_thay, dt_hoi, dt_nhom, dt_lap], 3: [dt_cham2, dt_thay2, dt_ls, dt_thoai, dt_sua, dt_lap] };

  /* ---------- 3. Từ đồng nghĩa ---------- */
  var DN_NHOM = dongs(`
chăm chỉ|siêng năng|cần cù|chuyên cần
to lớn|khổng lồ|đồ sộ|to tướng
bao la|mênh mông|bát ngát|thênh thang
vui vẻ|vui tươi|phấn khởi|hớn hở
đất nước|Tổ quốc|non sông|giang sơn
dũng cảm|gan dạ|can đảm|anh dũng
xinh đẹp|xinh xắn|đẹp đẽ|xinh tươi
yên tĩnh|yên ắng|tĩnh lặng|tĩnh mịch
giúp đỡ|hỗ trợ|trợ giúp|đỡ đần
nhân hậu|nhân ái|nhân từ|hiền hậu
trẻ em|trẻ con|con trẻ|thiếu nhi
nhanh nhẹn|hoạt bát|lanh lợi|lanh lẹ
lấp lánh|lóng lánh|lấp loáng|long lanh
biết ơn|nhớ ơn|mang ơn|hàm ơn
kiên trì|bền bỉ|kiên nhẫn|nhẫn nại
tấp nập|nhộn nhịp|sầm uất|náo nhiệt
nóng nực|oi bức|oi ả|nóng bức
lạnh lẽo|lạnh giá|giá rét|rét buốt
thật thà|trung thực|chân thật|ngay thẳng
thong thả|chậm rãi|từ tốn|khoan thai
mong đợi|mong chờ|trông đợi|trông chờ
giữ gìn|gìn giữ|bảo vệ
máy bay|phi cơ|tàu bay|
gọn gàng|ngăn nắp|gọn ghẽ|`).map(function (x) { return x.filter(Boolean); });
  var DN_LAC = dongs(`
nhân dân|nhân hậu, nhân ái, nhân từ|có tiếng “nhân” nhưng chỉ đông đảo người dân, không nói về lòng thương người
nhân vật|nhân ái, nhân đức, nhân từ|chỉ người trong truyện, trong phim, không nói về lòng thương người
vui tính|vui vẻ, hớn hở, phấn khởi|nói về tính nết hay pha trò, không phải cảm xúc vui lúc ấy
nóng tính|nóng nực, oi bức, oi ả|nói về tính người dễ cáu, không nói về thời tiết
lạnh lùng|lạnh giá, rét buốt, giá rét|nói về thái độ thiếu thân thiện, không nói về thời tiết
thông minh|chăm chỉ, siêng năng, cần cù|chỉ sự sáng dạ, không phải sự chăm làm
cao vút|bao la, mênh mông, bát ngát|tả chiều cao, ba từ kia tả bề rộng
khiêm tốn|dũng cảm, gan dạ, can đảm|là không khoe khoang, ba từ kia nói về lòng gan góc
êm ái|yên tĩnh, tĩnh lặng, yên ắng|là mềm mại, dễ chịu, ba từ kia tả nơi không có tiếng ồn
nhờ vả|giúp đỡ, hỗ trợ, trợ giúp|là xin người khác giúp mình
nặng nề|to lớn, khổng lồ, đồ sộ|nói về sức nặng, ba từ kia nói về độ lớn
nóng vội|kiên trì, bền bỉ, nhẫn nại|trái nghĩa với sự kiên trì
thân thiết|thật thà, trung thực, chân thật|nói về tình cảm gần gũi
đồng ruộng|đất nước, non sông, giang sơn|chỉ nơi trồng lúa, không chỉ cả đất nước
phụ huynh|trẻ em, thiếu nhi, con trẻ|chỉ cha mẹ học sinh
vô ơn|biết ơn, nhớ ơn, mang ơn|trái nghĩa với biết ơn
vội vàng|thong thả, chậm rãi, từ tốn|trái nghĩa với thong thả
đông đúc|vắng vẻ, vắng ngắt, vắng tanh|trái nghĩa với vắng vẻ`);
  var DN_DIEN = dongs(`
Cánh đồng lúa ___ trải dài đến tận chân trời.|mênh mông|khổng lồ; đồ sộ|“Mênh mông” tả bề rộng. “Khổng lồ, đồ sộ” tả vật có hình khối lớn.
Toà tháp ___ vươn lên giữa thành phố.|đồ sộ|mênh mông; bát ngát|“Đồ sộ” tả vật có hình khối lớn. “Mênh mông, bát ngát” tả bề rộng.
Bà ơi, cháu mời bà ___ cơm ạ!|xơi|chén; ngốn|“Xơi” là cách nói lễ phép với người lớn tuổi. “Chén, ngốn” là cách nói suồng sã.
Các chú bộ đội đã ___ để bảo vệ Tổ quốc.|hi sinh|chết; tắt thở|“Hi sinh” là chết vì việc lớn, tỏ lòng kính trọng, biết ơn.
Nhân ngày mừng thọ, em ___ bà chiếc khăn len.|biếu|cho; phát|“Biếu” dùng khi tặng quà cho người trên, tỏ ý kính trọng.
Cô giáo ___ vở mới cho từng bạn.|phát|biếu; dâng|“Phát” là đưa cho từng người trong nhiều người. “Biếu, dâng” chỉ dùng với người trên.
Nhân dân ___ hương hoa lên các vị anh hùng.|dâng|cho; phát|“Dâng” là đưa lên một cách cung kính.
Bác tiều phu ___ bó củi to trên vai.|vác|xách; đeo|“Vác” là mang vật nặng trên vai.
Hai chú công nhân ___ chiếc tủ lên tầng hai.|khiêng|xách; vác|“Khiêng” là hai hay nhiều người cùng nâng một vật nặng để chuyển đi.
Mẹ ___ chiếc làn nhỏ đi chợ.|xách|vác; khiêng|“Xách” là cầm quai bằng một tay, vật buông thẳng xuống.
Chị ___ mâm cơm từ bếp lên.|bưng|vác; đeo|“Bưng” là cầm bằng hai tay, đưa ngang trước ngực.
Mặt hồ ___ dưới ánh trăng.|lấp loáng|chói chang; sáng choang|“Lấp loáng” tả ánh sáng lúc ẩn lúc hiện trên mặt nước.
Đôi mắt em bé ___ như hai hòn bi ve.|long lanh|lấp loáng; chói chang|“Long lanh” tả vẻ trong và sáng của đôi mắt.
Trưa hè ___, đàn trâu đằm mình dưới ao.|oi ả|ấm áp; ấm cúng|“Oi ả” tả trời nóng, lặng gió, rất khó chịu.
Đêm đông, cả nhà quây quần trong căn bếp ___.|ấm cúng|oi bức; nóng nực|“Ấm cúng” là ấm áp, thân mật. “Oi bức, nóng nực” là nóng khó chịu.
Người bệnh cần một nơi ___ để nghỉ ngơi.|yên tĩnh|vắng ngắt; hiu quạnh|“Yên tĩnh” là không có tiếng ồn. “Vắng ngắt, hiu quạnh” gợi sự buồn, cô đơn.
Khu nhà bỏ hoang ___, không một bóng người.|vắng ngắt|yên bình; êm đềm|“Vắng ngắt” là vắng đến mức lạnh lẽo. “Yên bình, êm đềm” gợi cảm giác dễ chịu.
Lan ___ nhanh sang đồng hồ rồi làm bài tiếp.|liếc|ngắm; chiêm ngưỡng|“Liếc” là đưa mắt nhìn rất nhanh. “Ngắm, chiêm ngưỡng” là nhìn lâu.
Khách tham quan say mê ___ những bức tranh quý.|chiêm ngưỡng|liếc; ngó|“Chiêm ngưỡng” là nhìn ngắm với lòng khâm phục.
Cụ già ___ chống gậy đi dạo trong vườn.|thong thả|lề mề; ì ạch|“Thong thả” là chậm rãi, ung dung. “Lề mề” là chậm chạp, đáng chê.
Suốt mùa đông ___, đàn cò vẫn kiếm ăn trên đồng.|giá rét|lạnh lùng; mát mẻ|“Giá rét” tả thời tiết. “Lạnh lùng” thường tả thái độ của người.
Người chiến sĩ ___ xông vào đám cháy cứu em bé.|dũng cảm|liều lĩnh; hung hăng|“Dũng cảm” là không sợ nguy hiểm để làm việc tốt. “Liều lĩnh” là làm bừa, không nghĩ đến hậu quả.`);
  var DN_TN = dongs(`
Ở hiền/a gặp lành/a.|ăn ở tốt thì sẽ gặp điều tốt
Cày sâu/a cuốc bẫm/a.|chăm chỉ, làm kĩ việc đồng áng
Ngăn/a sông cấm/a chợ.|cản trở việc đi lại, buôn bán
Non xanh/a nước biếc/a.|cảnh thiên nhiên tươi đẹp
Mưa to/a gió lớn/a.|thời tiết rất xấu
Đao to/a búa lớn/a.|nói những lời to tát, quá mức cần thiết
Thuận/a buồm xuôi/a gió.|mọi việc trôi chảy, thuận lợi
Cha sinh/a mẹ đẻ/a.|công ơn sinh thành của cha mẹ
Đổi/a trắng thay/a đen.|làm sai lệch hẳn sự thật
Yêu/a nước thương/a nòi.|yêu đất nước, thương đồng bào
Ngày lành/a tháng tốt/a.|thời gian thuận lợi để làm việc lớn
Mồm/a năm miệng/a mười.|nói nhiều, tranh nhau nói
Kề/a vai sát/a cánh.|luôn ở bên nhau, giúp nhau làm việc
Ăn to/a nói lớn/a.|nói năng mạnh bạo, không e dè
Chân yếu/a tay mềm/a.|không có sức khoẻ để làm việc nặng
Đi đến nơi/a, về đến chốn/a.|đi đâu cũng an toàn, làm gì cũng trọn vẹn`);
  var DN_CAU = ['Ông gọi là phi_cơ/a, bố gọi là máy_bay/a, còn bé gọi là tàu_bay/a.', 'Mẹ em rất chăm_chỉ/a, bà em cũng siêng_năng/a như thế.', 'Cánh đồng bao_la/a nối liền với bầu trời mênh_mông/a.', 'Chú Tư là thầy_thuốc/a giỏi, cả làng kính trọng vị lương_y/a ấy.', 'Bạn Hoa hiền_lành/a, ai cũng bảo bạn hiền_hậu/a giống bà.',
    'Em yêu Tổ_quốc/a, yêu từng tấc đất của non_sông/a.', 'Cả lớp phấn_khởi/a, gương mặt ai cũng hớn_hở/a.', 'Ngõ nhỏ yên_tĩnh/a, về đêm càng tĩnh_lặng/a.', 'Hôm trước Nam giúp_đỡ/a bạn, hôm nay bạn lại hỗ_trợ/a Nam.', 'Có nơi gọi là bố/a, có nơi gọi là ba/a, có nơi lại gọi là tía/a.', 'Bà bảo đi xe_lửa/a, còn em quen gọi là tàu_hoả/a.',
    'Trưa nay trời oi_bức/a, căn phòng nhỏ càng nóng_nực/a.', 'Thầy giảng bài thong_thả/a, giọng thầy từ_tốn/a và ấm.', 'Muốn giỏi phải kiên_trì/a, nhẫn_nại/a luyện tập mỗi ngày.', 'Chợ hoa ngày Tết tấp_nập/a, phố xá nhộn_nhịp/a từ sáng sớm.', 'Người lính cứu hoả dũng_cảm/a, đồng đội của anh cũng gan_dạ/a.'];
  var DN_VUNG = [['quả', 'trái'], ['lợn', 'heo'], ['bố', 'ba'], ['hoa', 'bông'], ['thìa', 'muỗng'], ['ô', 'dù'], ['ngô', 'bắp'], ['lạc', 'đậu phộng'], ['dứa', 'khóm'], ['bát', 'chén'], ['cốc', 'ly'], ['tất', 'vớ'], ['sắn', 'khoai mì'], ['na', 'mãng cầu']];
  var DN_MUC = [['se lạnh', 'lạnh', 'rét', 'rét cắt da cắt thịt'], ['hơi ấm', 'ấm', 'nóng', 'nóng bỏng'], ['mưa lất phất', 'mưa nặng hạt', 'mưa như trút nước'], ['thì thầm', 'nói', 'gọi to', 'hét toáng'], ['đi thong thả', 'rảo bước', 'chạy', 'lao vun vút'], ['trăng trắng', 'trắng', 'trắng xoá'], ['đo đỏ', 'đỏ', 'đỏ rực'], ['hơi buồn', 'buồn', 'đau khổ'], ['mỉm cười', 'cười khúc khích', 'cười vang', 'cười nghiêng ngả'], ['hơi to', 'to', 'khổng lồ'], ['gió hiu hiu', 'gió thổi mạnh', 'gió giật ầm ầm'], ['hơi đói', 'đói', 'đói cồn cào', 'đói lả']];
  var rDNc = tui(DN_CAU), rDNl = tui(DN_LAC), rDNd = tui(DN_DIEN), rDNt = tui(DN_TN), rDNm = tui(DN_MUC); function dnTr(a, c) { c = c.toLowerCase().split(' '); return a.toLowerCase().split(' ').some(function (w) { return c.indexOf(w) >= 0; }); } function dnDau(g, k) { var r = null; g.some(function (h) { var T = g.filter(function (w) { return w !== h && !dnTr(w, h); }); if (T.length >= k) r = [h].concat(T); return r; }); return r; } function dnL(k) { return DN_NHOM.map(function (g) { return dnDau(g, k); }).filter(Boolean); }   /* từ đứng đầu và ít nhất k từ đồng nghĩa không trùng tiếng nào */
  function dn_noi() { var L = lay(dnL(1), 4).map(function (g) { g = dnDau(shuffle(g), 1); return [g[0], pick(g.slice(1))]; }); return noi('Nối các cặp <b>từ đồng nghĩa</b>:', L, L.map(function (x) { return ke(x); }).join('; ') + ' là các cặp từ có nghĩa giống nhau hoặc gần giống nhau.'); }
  function dn_nhom() { var G = lay(dnL(2), 3), I = []; G.forEach(function (g, i) { lay(g.slice(1), 2).forEach(function (w) { I.push([w, i]); }); }); return nhom('Xếp mỗi từ vào nhóm đồng nghĩa với từ đã cho:', G.map(function (g) { return cl(g[0]); }), I, G.map(function (g) { return ke(g); }).join('<br>') + '.'); }
  function dn_cham() { var s = rDNc(), L = tuNhan(s, 'a'); return cham('Chạm vào <b>' + L.length + ' từ đồng nghĩa</b> với nhau trong câu:', s, 'a', ke(L) + ' có nghĩa giống nhau hoặc gần giống nhau.', 'dn'); }
  function dn_lac() { var x = rDNl(), T = x[1].split(', '); return chon('Từ nào <b>không đồng nghĩa</b> với ba từ còn lại?', x[0], T, '“' + cl(x[0]) + '” ' + x[2] + '. Ba từ ' + T.join(', ') + ' đồng nghĩa với nhau.', { max: 4 }); }
  function dn_vung() { var L = lay(DN_VUNG, 4); return noi('Cùng một vật, mỗi miền gọi một khác. Nối từ thường dùng ở <b>miền Bắc</b> với từ ở <b>miền Nam</b>:', L, L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '. Đó cũng là những từ đồng nghĩa.'); }
  function dn_dien() { var x = rDNd(); return chon('Chọn từ <b>hợp nhất</b> với câu:<br>' + trong(x[0]), x[1], x[2].split('; '), x[3], { l: 'sym' }); }
  function dn_tn() { var x = rDNt(), L = tuNhan(x[0], 'a'); return cham('Chạm vào <b>hai từ đồng nghĩa</b> trong thành ngữ, tục ngữ:', x[0], 'a', ke(L) + ' cùng nghĩa với nhau. Cả câu ý nói: ' + x[1] + '.', 'dnt'); }
  function dn_muc() { var x = rDNm(); return xep('Xếp các từ ngữ theo mức độ <b>tăng dần</b>:', x, 'Các từ ngữ gần nghĩa nhưng khác nhau về mức độ: ' + x.join(' → ') + '.', { big: 1, finish: function (a) { return a.join(' → '); } }); }
  function dn_nhieu() { var o = pick(DN_NHOM.filter(function (x) { return x.length === 4 && dnDau(x, 2); })), g = dnDau(o, 2), k = lay(DN_NHOM.filter(function (x) { return x !== o && !(/^(to lớn|bao la)$/.test(x[0]) && /^(to lớn|bao la)$/.test(g[0])); }), 3).map(function (x) { return pick(x); }); return nhieu('Những từ nào đồng nghĩa với <b>“' + g[0] + '”</b>?', g.slice(1), k, 'Cùng nhóm nghĩa: ' + ke(g) + '.'); }
  TVC.dn = { 2: [dn_noi, dn_nhom, dn_cham, dn_lac, dn_vung], 3: [dn_dien, dn_tn, dn_muc, dn_nhieu, dn_nhom] };

  /* ---------- 4. Từ đa nghĩa ---------- */
  /* từ | nghĩa gốc | câu nghĩa gốc; câu nghĩa gốc | nghĩa chuyển = câu | nghĩa chuyển = câu … (dấu * là chỗ của từ) */
  var DG = dongs(`
chân|bộ phận dưới cùng của cơ thể, dùng để đi, đứng|Bé tập đi, đôi * còn chưa vững.; Đi bộ cả ngày, * em mỏi nhừ.|phần dưới của đồ vật, giúp vật đứng vững = Chiếc bàn bị gãy một *.|phần thấp nhất, tiếp giáp với mặt đất = Đoàn người nghỉ dưới * núi.
mắt|bộ phận trên mặt dùng để nhìn|Đôi * bé tròn xoe.; Bà đeo kính vì * đã kém.|chỗ lồi ra, nơi mọc cành lá = Thân tre có nhiều *.|phần lồi trên vỏ của một số quả = Mẹ gọt kĩ từng * dứa.
đầu|phần trên cùng của cơ thể người|Em đội mũ lên *.; Bà xoa * em, khen em ngoan.|chỗ tới trước tiên của một nơi = Nhà em ở * làng.|vị trí thứ nhất = Bạn Hà dẫn * cuộc thi chạy.
miệng|bộ phận trên mặt dùng để ăn, nói|Bé cười, * chúm chím.; Em che * khi ho.|phần mở ra ở trên cùng của đồ vật = Chiếc bát có viền hoa quanh *.|lối vào của một nơi sâu và tối = Chú hướng dẫn viên đứng chờ ở * hang.
lưỡi|bộ phận mềm trong miệng, dùng để nếm|Con mèo thè * liếm lông.; Ăn ớt cay, * em rát bỏng.|phần mỏng và sắc của dụng cụ để cắt = Bố mài lại * dao.|bộ phận bằng sắt để xới ruộng = Đất được lật lên theo * cày.
mũi|bộ phận trên mặt dùng để thở và ngửi|Trời lạnh, * bé đỏ ửng.; Chú chó hít hít cái *.|phần nhô ra phía trước của phương tiện đi trên nước = Sóng vỗ vào * thuyền.|phần nhọn của đồ vật = Chị xâu chỉ rồi cắm * kim vào vải.
cổ|phần nối đầu với thân|Hươu có cái * rất dài.; Em quàng khăn vào *.|phần may ôm quanh gáy = Mẹ là phẳng chiếc * áo.|phần thắt lại ở gần trên cùng của đồ đựng = Chú buộc sợi dây vào * chai.
lưng|phần phía sau của thân người|Bé ngủ ngon trên * mẹ.; Ông còng * gánh thóc.|phần để dựa vào khi ngồi = Chiếc ghế có * bằng mây.|khoảng ở giữa chân và đỉnh = Bản nhỏ nằm ở * đồi.
răng|phần cứng trong miệng dùng để cắn, nhai|Bé mới mọc hai chiếc *.; Tối nào em cũng đánh *.|phần nhọn xếp thành hàng của đồ vật = Chiếc lược bị gãy mấy cái *.|phần sắc của dụng cụ xẻ gỗ = Bác thợ giũa từng cái * cưa.
tay|bộ phận của cơ thể dùng để cầm, nắm|Em rửa * trước khi ăn.; Hai chị em nắm * nhau qua đường.|phần may nối từ vai xuống = Mẹ vá lại * áo bị sờn.|người giỏi một việc nào đó = Chú Hùng là một * bơi cừ khôi.
chạy|di chuyển nhanh bằng chân|Bé lon ton * trên sân.; Đàn ngựa * trên đồng cỏ.|(máy móc) hoạt động = Chiếc đồng hồ cũ vẫn * tốt.|(phương tiện giao thông) di chuyển = Đoàn tàu * suốt đêm về phương nam.|nằm trải dài = Con đường đất * qua giữa cánh đồng.
ăn|đưa thực phẩm vào miệng rồi nhai, nuốt|Cả nhà đang * cơm.; Đàn gà * thóc ngoài sân.|vui chơi, nghỉ ngơi trong dịp vui lớn = Nhà em về quê * Tết.|(máy móc) tiêu hao nhiều nhiên liệu = Chiếc xe cũ này rất * xăng.|giành phần thắng = Đội em * liền hai ván cờ.
đi|di chuyển bằng chân|Em * bộ đến trường.; Cụ già * chậm rãi trên hè phố.|mang vào chân = Trời lạnh, em nhớ * tất cho ấm.|di chuyển bằng xe, tàu… = Cả nhà * máy bay vào Đà Nẵng.
đứng|ở tư thế thẳng người trên đôi chân|Cả lớp * dậy chào cô.; Chú bảo vệ * bên cổng trường.|ở vào một thứ bậc = Lớp em * thứ nhất về phong trào đọc sách.|ngừng chuyển động = Trưa hè, trời * gió.
ngọt|có vị như đường, mật|Quả xoài chín rất *.; Bát chè hơi * so với em.|(cách trò chuyện) nhẹ nhàng, khéo léo = Chị nói * nên bé chịu uống thuốc.|(âm thanh) êm dịu = Tiếng sáo của chú nghe rất *.
chín|(quả, hạt) già, ăn được|Vườn cam đã * vàng.; Mùa lúa *, cả làng ra đồng.|(thức ăn) đã được nấu kĩ = Nồi cơm vừa *, thơm lừng.|kĩ càng, đầy đủ = Em nghĩ thật * rồi mới trả lời.
nặng|có trọng lượng lớn|Bao gạo này rất *.; Chiếc cặp * trĩu vai em.|ở mức độ trầm trọng = Bà bị ốm *, phải nằm viện.|gay gắt, làm người khác buồn lòng = Bố không bao giờ nói * lời với em.
cao|có khoảng cách lớn từ dưới lên trên|Toà nhà * chọc trời.; Cây cau * vút trước sân.|hơn mức bình thường về số lượng, chất lượng = Năm nay, lúa cho năng suất rất *.|(âm thanh) thanh và vang = Cô ca sĩ hát được những nốt rất *.
sâu|có khoảng cách lớn từ mặt xuống đáy|Cái giếng làng rất *.; Hồ này *, em không được bơi.|ở mức độ khó quên = Câu chuyện để lại ấn tượng * trong lòng em.|rất say, khó đánh thức = Đi chơi về mệt, bé ngủ thật *.
tươi|(rau, quả, cá…) còn mới, chưa héo, chưa khô|Mẹ mua mớ rau còn *.; Lọ hoa hồng vẫn * sau ba ngày.|vui vẻ, rạng rỡ = Cô bé có nụ cười rất *.|sáng, đậm, trông rất nổi = Chiếc khăn có màu đỏ *.
xuân|mùa đầu tiên trong năm|Hoa đào nở báo tin * về.; Mưa * lất phất bay.|tuổi (của người già) = Bà em đã bảy mươi *.|trẻ trung, đầy sức sống = Ông tuổi cao mà lòng vẫn còn *.
ấm|có nhiệt độ vừa phải, hơi nóng, dễ chịu|Em uống một cốc nước *.; Nắng lên, trời * dần.|(âm thanh) trầm và dễ nghe = Thầy có giọng đọc rất *.|vui vì được yêu thương = Lời chúc của bạn làm em * lòng.
bay|di chuyển trên không bằng cánh|Đàn chim * về tổ.; Con bướm * quanh khóm hoa.|chuyển động theo gió = Lá cờ * phấp phới trên đỉnh cột.|phai mất, biến mất = Phơi nắng nhiều, áo em * hết màu.
mở|làm cho không còn đóng kín|Em * cửa sổ đón gió.; Nam * nắp hộp bánh.|tổ chức, bắt đầu một việc = Nhà trường * lớp dạy bơi.|làm cho máy hoạt động = Bố * ti vi xem bóng đá.`).map(function (x) { return { w: x[0], g: x[1], c: x[2].split(/;\s*(?=[^;]*\*)/), ch: x.slice(3).map(function (y) { return y.split(' = '); }) }; });
  var DG_CHUNG = dongs(`
cổ|áo, chai, tay
mũi|thuyền, kim, tên
chân|bàn, núi, trời
lưỡi|cày, dao, câu
đầu|làng, tuần, ngõ
răng|cưa, lược, bừa
tay|áo, ghế, lái
miệng|giếng, bát, hố
mắt|tre, lưới, dứa
sườn|núi, đồi, dốc
lưng|ghế, đồi, đèo
lòng|sông, đường, chảo
ruột|bút, bánh mì, quả bầu
cánh|quạt, cửa, buồm
thân|cây, tàu, áo
mặt|bàn, trống, đồng hồ
ngọn|núi, đèn, lửa
lá|phổi, thư, cờ`);
  function dgCau(s, w) { return s.charAt(0) === '*' ? '<b>' + cl(w) + '</b>' + s.slice(1) : s.replace('*', '<b>' + w + '</b>'); }
  var rDG = tui(DG), rDG2 = tui(DG), rDG3 = tui(DG), rDG4 = tui(DG);
  function dg_goc() { var x = rDG(), L = lay(x.ch, 2).map(function (y) { return dgCau(y[1], x.w); }); return chon('Trong câu nào, từ <b>“' + x.w + '”</b> mang <b>nghĩa gốc</b>?', dgCau(pick(x.c), x.w), L, 'Nghĩa gốc của “' + x.w + '” là: ' + x.g + '. Hai câu kia dùng nghĩa chuyển.', { l: 'list', h: 1 }); }
  function dg_noi() { var x = rDG2(), P = [[dgCau(pick(x.c), x.w), x.g]].concat(x.ch.map(function (y) { return [dgCau(y[1], x.w), y[0]]; })); return noi('Nối mỗi câu với nghĩa của từ <b>“' + x.w + '”</b> trong câu ấy:', P, 'Nghĩa gốc: ' + x.g + '. Nghĩa chuyển: ' + x.ch.map(function (y) { return y[0]; }).join('; ') + '.', { html: true }); }
  function dg_nhom() {
    var G = lay(DG, 3), I = []; G.forEach(function (x, i) { I.push([dgCau(pick(x.c), x.w), 0]); if (i < 2) I.push([dgCau(pick(x.ch)[1], x.w), 1]); else I[I.length - 1] = Math.random() < 0.5 ? I[I.length - 1] : [dgCau(pick(x.ch)[1], x.w), 1]; });
    return nhom('Từ in đậm mang nghĩa gốc hay nghĩa chuyển? Xếp các câu vào đúng nhóm:', ['Nghĩa gốc', 'Nghĩa chuyển'], I, G.map(function (x) { return 'Nghĩa gốc của <b>' + x.w + '</b>: ' + x.g; }).join('<br>') + '.', { itemHtml: true });
  }
  function dg_chung() { var L = lay(DG_CHUNG, 4).map(function (x) { return [x[1].split(', ').map(function (y) { return '… ' + y; }).join(', '), x[0]]; }); return noi('Mỗi hàng bên trái thiếu cùng một từ. Nối với từ còn thiếu:', L, L.map(function (x) { return x[0].replace(/…/g, x[1]); }).join('; ') + '. Mỗi từ ấy có một nghĩa gốc và nhiều nghĩa chuyển.'); }
  function dg_cung() { var x = rDG3(), c = shuffle(x.c.slice()); return chon('Từ <b>“' + x.w + '”</b> trong câu nào <b>cùng nghĩa</b> với câu sau?' + eg(dgCau(c[0], x.w)), dgCau(c[1], x.w), lay(x.ch, 2).map(function (y) { return dgCau(y[1], x.w); }), 'Hai câu ấy đều dùng nghĩa gốc của “' + x.w + '”: ' + x.g + '.', { l: 'list', h: 1 }); }
  function dg_nghia() { var x = rDG4(), k = rnd(0, x.ch.length - 1), T = [x.g].concat(x.ch.map(function (y) { return y[0]; })), d = x.ch[k]; return chon('Trong câu sau, từ in đậm có nghĩa là gì?' + eg(dgCau(d[1], x.w)), d[0], T.filter(function (y) { return y !== d[0]; }), 'Trong câu này, “' + x.w + '” là nghĩa chuyển: ' + d[0] + '. Nghĩa gốc là: ' + x.g + '.', { l: 'list' }); }
  function dg_lien() { var G = lay(DG, 4).map(function (x) { return [dgCau(pick(x.ch)[1], x.w), x]; }); return noi('Nối câu dùng nghĩa chuyển với <b>nghĩa gốc</b> của từ in đậm:', G.map(function (y) { return [y[0], y[1].g]; }), 'Nghĩa chuyển nào cũng có liên hệ với nghĩa gốc: ' + G.map(function (y) { return '<b>' + y[1].w + '</b> (' + y[1].g + ')'; }).join('; ') + '.', { html: true }); }
  function dg_dem() { var x = pick(DG), A = x.c.map(function (s) { return [s, 0]; }).concat(x.ch.map(function (y) { return [y[1], 1]; })), B = lay(A, Math.min(A.length, 4)); return nhieu('Những câu nào dùng từ <b>“' + x.w + '”</b> với <b>nghĩa chuyển</b>?', B.filter(function (y) { return y[1]; }).map(function (y) { return dgCau(y[0], x.w); }), B.filter(function (y) { return !y[1]; }).map(function (y) { return dgCau(y[0], x.w); }), 'Nghĩa gốc của “' + x.w + '” là: ' + x.g + '. Câu nào khác nghĩa ấy là dùng nghĩa chuyển.', { h: 1 }); }
  /* một câu có hai lần cùng một từ: g nghĩa gốc, c nghĩa chuyển */
  var DG_HAI = ['Em rửa chân/g rồi ra ngồi dưới chân/c cầu_thang.', 'Đến chân/c núi, ông dừng lại xoa đôi chân/g mỏi.', 'Mẹ cầm tay/g em, ngắm tay/c áo vừa vá xong.', 'Cổ/c áo của bé dính sữa, mẹ lau luôn cả cổ/g cho bé.', 'Bé há miệng/g ngạc_nhiên khi nhìn vào miệng/c giếng sâu.', 'Ngồi ở đầu/c thuyền, chú Ba đội nón lên đầu/g.',
    'Chú thuỷ_thủ quệt mồ_hôi trên mũi/g, đứng ở mũi/c thuyền nhìn ra khơi.', 'Giữa lưng/c đồi, chú trâu nằm cho bé tựa lưng/g.', 'Bố cõng em trên lưng/g, đi một mạch đến lưng/c đèo.', 'Chiếc xe chạy/c chậm lại vì có đàn bò chạy/g qua đường.', 'Bà đội nón lên đầu/g, đứng đón em ở đầu/c ngõ.', 'Năm nay nhà em ăn/c Tết ở quê, được ăn/g bánh chưng bà gói.',
    'Mắt/g bà tinh, nhìn rõ từng mắt/c lưới bị rách.', 'Chị nói ngọt/c mãi, bé mới chịu nếm miếng mít rất ngọt/g.', 'Bé ăn/g cơm, còn chiếc xe cũ của bố ăn/c rất nhiều xăng.', 'Chú Ba nghĩ thật chín/c rồi mới bán vườn xoài sắp chín/g.', 'Lan chạy/g ra cổng, chiếc đồng_hồ vẫn chạy/c tích_tắc trên tường.', 'Chú Tư vác bao thóc nặng/g, lòng nặng/c nỗi lo mất mùa.'], rDGh = tui(DG_HAI);
  function dg_hai() { var s = rDGh(), g = pick(['g', 'c']), w = tuNhan(s, 'g')[0].toLowerCase(), x = DG.filter(function (y) { return y.w === w; })[0], G = tokTV(s).filter(function (y) { return y.g; }).map(function (y) { return y.g === 'g' ? 'nghĩa gốc' : 'nghĩa chuyển'; }); return cham('Câu sau có hai từ <b>“' + w + '”</b>. Chạm vào từ mang <b>nghĩa ' + (g === 'g' ? 'gốc' : 'chuyển') + '</b>:', s, g, 'Nghĩa gốc của “' + w + '” là: ' + x.g + '. Trong câu này, từ “' + w + '” thứ nhất mang ' + G[0] + ', từ “' + w + '” thứ hai mang ' + G[1] + '.', 'dgh'); }
  TVC.dg = { 2: [dg_goc, dg_noi, dg_nhom, dg_chung, dg_dem, dg_nghia], 3: [dg_cung, dg_hai, dg_lien, dg_nhom, dg_noi] };

  /* ---------- 5. Từ điển ---------- */
  var TD_TU = { a: 'an toàn, ao cá, áo mưa, ánh sáng, ăn ý, ấm áp, âm nhạc', b: 'ba lô, bạn bè, băng giá, bầu trời, bền bỉ, biển cả, bông hoa, bơi lội, búp bê, bức tranh', c: 'ca hát, cánh diều, căn nhà, cầu vồng, cây cối, cốc nước, cơn gió, cuốn sách, cửa sổ', d: 'da dẻ, dãy núi, dấu chân, dịu dàng, dòng sông, du lịch, dưa hấu', 'đ': 'đàn chim, đắn đo, đất nước, đèn lồng, đêm trăng, đỉnh núi, đôi mắt, đu đủ, đường phố', g: 'gà trống, gấu bông, ghế đá, giếng nước, gốc cây, gương soi', h: 'hạt giống, hăng hái, hè phố, hiền hoà, hoa sen, hồ nước, hương thơm', l: 'lá cờ, lấp lánh, lễ hội, lịch sự, lon ton, lời ru, lúa chín, lửa trại', m: 'mái nhà, mặt trời, mây trắng, mênh mông, miền núi, mong chờ, mồ hôi, mưa rào', n: 'nắng mai, nấm rơm, nền nhà, niềm vui, nón lá, nông dân, nụ cười, nước biển', s: 'sách vở, sân trường, siêng năng, sóng biển, sông ngòi, sư tử', t: 'tài năng, tắm biển, tấm lòng, tem thư, tiếng hát, tổ tiên, tuổi thơ, tự tin', v: 'vàng óng, văn nghệ, vâng lời, vẽ tranh, viên bi, vỏ sò, vui vẻ, vườn cây', x: 'xa xôi, xâu kim, xe đạp, xinh đẹp, xóm làng, xúc động, xưa cũ' };
  Object.keys(TD_TU).forEach(function (k) { TD_TU[k] = TD_TU[k].split(', '); });
  var ABC = 'aăâbcdđeêghiklmnoôơpqrstuưvxy', THANH = '\u0300\u0309\u0303\u0301\u0323';   /* huyền, hỏi, ngã, sắc, nặng */
  function tdKhoa(w) { return w.toLowerCase().split(' ').map(function (t) { var th = 0, c = t.normalize('NFD').replace(/[\u0300\u0309\u0303\u0301\u0323]/g, function (m) { th = THANH.indexOf(m) + 1; return ''; }).normalize('NFC').split('').map(function (x) { return String.fromCharCode(65 + ABC.indexOf(x)); }).join(''); return c + '!' + th; }).join(' '); }
  function tdSx(L) { return L.slice().sort(function (x, y) { return tdKhoa(x) < tdKhoa(y) ? -1 : 1; }); }
  var TD_KH = [['d.', 'danh từ'], ['đg.', 'động từ'], ['t.', 'tính từ'], ['đ.', 'đại từ'], ['k.', 'kết từ']];
  var TD_BUOC = ['Chọn quyển từ điển hợp với điều cần tra.', 'Tìm phần có chữ cái đầu của từ cần tra.', 'Dò theo thứ tự bảng chữ cái để tìm đúng từ ấy.', 'Đọc lần lượt các nghĩa và ví dụ của từ.', 'Chọn nghĩa hợp với câu văn mình đang đọc.'];
  var TD_LOAI = [['Từ điển tiếng Việt', ['“Thung lũng” nghĩa là gì?', '“Kì vĩ” nghĩa là gì?', 'Từ “chạy” có những nghĩa nào?']], ['Từ điển chính tả', ['Viết “sum suê” hay “xum xuê”?', 'Viết “dành dụm” hay “giành giụm”?', 'Viết “chỉn chu” hay “chỉnh chu”?']], ['Từ điển thành ngữ, tục ngữ', ['“Nước chảy đá mòn” ý nói gì?', '“Lá lành đùm lá rách” ý nói gì?', '“Chân cứng đá mềm” ý nói gì?']], ['Từ điển từ đồng nghĩa', ['Có từ nào thay được cho “chăm chỉ”?', 'Ngoài “mênh mông” còn từ nào giống nghĩa?', 'Từ nào gần nghĩa với “biết ơn”?']], ['Từ điển Việt – Anh', ['Bạn người Mỹ gọi “con bướm” là gì?', 'Bạn người Mỹ gọi “cầu vồng” là gì?', 'Bạn người Mỹ gọi “mặt trăng” là gì?']]];
  function tdMuc(x, L) { return khung('<b style="font-size:1.15em">' + x.w + '</b> <i>' + (DGL[x.w] || 'd.') + '</i><br>' + L.map(function (y, i) { return '<b>' + (i + 1) + '.</b> ' + cl(y) + (/…$/.test(y) ? '' : '.'); }).join('<br>')); }
  var DGL = { 'chạy': 'đg.', 'ăn': 'đg.', 'đi': 'đg.', 'đứng': 'đg.', bay: 'đg.', 'mở': 'đg.', 'ngọt': 't.', 'chín': 't.', 'nặng': 't.', cao: 't.', 'sâu': 't.', 'tươi': 't.', 'ấm': 't.' };
  function td_xep() { var K = lay(Object.keys(TD_TU), 4), L = tdSx(K.map(function (k) { return pick(TD_TU[k]); })); return xep('Xếp các từ theo thứ tự trong <b>từ điển</b>:', L, 'So chữ cái đầu theo bảng chữ cái (a, ă, â, b, c, d, đ, e, ê, g, h…): ' + L.join(' → ') + '.', { finish: function (a) { return a.join(' → '); } }); }
  function td_xep2() { var k = pick(Object.keys(TD_TU).filter(function (k) { return k !== 'a' && TD_TU[k].length >= 6; })), L = tdSx(lay(TD_TU[k], 4)); return xep('Các từ đều bắt đầu bằng chữ <b>' + k + '</b>. Xếp theo thứ tự trong <b>từ điển</b>:', L, 'Chữ cái đầu giống nhau thì so đến chữ cái thứ hai, rồi thứ ba (không kể dấu thanh): ' + L.join(' → ') + '.', { finish: function (a) { return a.join(' → '); }, visual: khung('a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y') }); }
  function td_kh() { var L = lay(TD_KH, 4); return noi('Trong từ điển, từ loại hay được viết tắt. Nối kí hiệu với từ loại:', L, L.map(function (x) { return '<b>' + x[0] + '</b> là ' + x[1]; }).join('; ') + '.'); }
  function td_buoc() { var i = rnd(0, 4), L = TD_BUOC.filter(function (_, j) { return j !== i; }); return xep('Xếp các việc tra từ điển theo thứ tự hợp lí:', L, 'Chọn đúng sách, tìm chữ cái đầu, dò đến từ, đọc các nghĩa rồi mới chọn nghĩa hợp với câu.', { doan: 1, finish: function (a) { return a.map(function (x, j) { return (j + 1) + '. ' + x; }).join('<br>'); } }); }
  function td_loai() { var L = lay(TD_LOAI, 4).map(function (x) { return [pick(x[1]), x[0]]; }); return noi('Muốn biết điều này thì nên tra quyển từ điển nào?', L, L.map(function (x) { return x[0] + ' → ' + x[1]; }).join('<br>')); }
  function td_so() { var x = pick(DG), T = [[x.g, pick(x.c)]].concat(x.ch), k = rnd(0, T.length - 1); return thu('Trong câu sau, từ in đậm được dùng với <b>nghĩa số mấy</b>?' + eg(dgCau(T[k][1], x.w)), T.map(function (_, i) { return 'Nghĩa ' + (i + 1); }), k, 'Con thay từng nghĩa vào câu xem nghĩa nào hợp: ' + T[k][0] + ' (nghĩa ' + (k + 1) + ').', { v: tdMuc(x, T.map(function (y) { return y[0]; })), l: 'sym', k: T[k][1] }); }
  function td_ds() {
    var x = pick(DG), T = [x.g].concat(x.ch.map(function (y) { return y[0]; })), lo = { 'd.': 'danh từ', 'đg.': 'động từ', 't.': 'tính từ' }, l = lo[DGL[x.w] || 'd.'], sai = pick(['danh từ', 'động từ', 'tính từ'].filter(function (y) { return y !== l; }));
    var I = [Math.random() < 0.5 ? ['“' + cl(x.w) + '” là ' + l + '.', 0] : ['“' + cl(x.w) + '” là ' + sai + '.', 1], Math.random() < 0.5 ? ['Mục từ có ' + T.length + ' nghĩa.', 0] : ['Mục từ có ' + (T.length + 1) + ' nghĩa.', 1], ['Nghĩa 1 là nghĩa gốc.', 0], ['“' + cl(x.w) + '” là từ đa nghĩa.', 0], ['Nghĩa 2 là nghĩa gốc.', 1]];
    if (I.every(function (y) { return !y[1]; })) I.push(['Nghĩa 2 là nghĩa gốc.', 1]);
    return nhom('Con đọc mục từ điển rồi xếp các câu vào đúng nhóm:', ['Đúng', 'Sai'], lay(I.slice(0, 4), 4).concat([I[4]]), 'Kí hiệu d. là danh từ, đg. là động từ, t. là tính từ. Mục từ có ' + T.length + ' nghĩa, nghĩa 1 là nghĩa gốc nên “' + x.w + '” là từ đa nghĩa.', { visual: tdMuc(x, T), key: 'tdds' + x.w + I.map(function (y) { return y[1]; }).join('') });
  }
  function td_thu() { var k = pick(Object.keys(TD_TU).filter(function (k) { return k !== 'a' && TD_TU[k].length >= 6; })), L = lay(TD_TU[k], 5), T = tdSx(L), i = rnd(0, 4); return so('Xếp năm từ sau theo thứ tự trong từ điển thì từ <b>“' + T[i] + '”</b> đứng thứ mấy?', i + 1, '', 'Thứ tự đúng: ' + T.join(' → ') + '. Từ “' + T[i] + '” đứng thứ ' + (i + 1) + '.', khung(L.join(' · ')), {}); }
  TVC.td = { 2: [td_xep, td_kh, td_buoc, td_loai, td_ds], 3: [td_xep2, td_so, td_thu, td_ds, td_loai] };

  /* ---------- 6. Dấu gạch ngang ---------- */
  var GN_TEN = { t: 'Đánh dấu lời nói của nhân vật', c: 'Đánh dấu phần chú thích', l: 'Đánh dấu các ý liệt kê', n: 'Nối các từ ngữ trong liên danh' };
  var GN_CAU = dongs(`
t|Bà hỏi:/– Cháu ăn cơm chưa?
t|– Mẹ ơi, con được cô khen!/– Con giỏi quá!
t|Thầy hiệu trưởng nói:/– Thầy chúc các em nghỉ hè vui vẻ!
t|Nam reo lên:/– A, mưa rồi!
t|– Cậu có nhìn thấy cầu vồng không?/– Có, đẹp quá!
t|Chú lái đò gọi to:/– Ai sang sông nào?
c|Lan – bạn thân của em – vừa chuyển trường.
c|Sông Hồng – con sông lớn nhất miền Bắc – đỏ nặng phù sa.
c|Bác Tâm – người trồng hoa đầu làng – tặng em một bó cúc.
c|Chú mèo Mun – con vật em yêu nhất – đang nằm sưởi nắng.
c|Chiếc bút máy – món quà của ông – luôn nằm trong cặp em.
c|Đỉnh Phan-xi-păng – nóc nhà Đông Dương – quanh năm mây phủ.
l|Để trồng cây, lớp em cần:/– xẻng;/– bình tưới;/– cây giống.
l|Nội quy thư viện:/– Giữ trật tự;/– Giữ sách sạch đẹp;/– Trả sách đúng hẹn.
l|Buổi sáng, em làm ba việc:/– gấp chăn màn;/– tập thể dục;/– ăn sáng.
l|Món nộm gồm có:/– đu đủ;/– cà rốt;/– lạc rang.
l|Chương trình văn nghệ:/– hát tốp ca;/– múa nón;/– kịch ngắn.
n|Chuyến bay Hà Nội – Đà Nẵng cất cánh lúc bảy giờ.
n|Tàu hoả chạy trên tuyến Hà Nội – Lào Cai.
n|Triển lãm tranh thiếu nhi Việt – Nhật khai mạc sáng nay.
n|Trận chung kết 5A – 5C diễn ra chiều thứ Sáu.
n|Cầu truyền hình Hà Nội – Huế – Cần Thơ bắt đầu lúc tám giờ tối.
n|Tuyến xe khách Vinh – Đồng Hới chạy hai chuyến mỗi ngày.`).map(function (x) { return [x[0], x[1].replace(/\//g, '<br>')]; });
  /* câu có phần chú thích, chưa có dấu: [phần câu…], số thứ tự phần chú thích */
  var GN_CHU = dongs(`
Cô Hạnh|huấn luyện viên bơi|dạy em|bơi ếch.|1
Bạn Hải|lớp trưởng lớp 5A|vừa đạt giải Nhất|cuộc thi cờ vua.|1
Bà ngoại em|một nghệ nhân dệt lụa|đã dệt hàng nghìn|tấm lụa đẹp.|1
Em rất quý|chú Bình|người đưa thư của xã|vì chú luôn vui vẻ.|2
Hồ Gươm|trái tim của Thủ đô|lung linh|trong ánh đèn đêm.|1
Chiều nay|anh Tú|thủ môn của đội|bị đau chân.|2
Cây đa cổ thụ|chỗ hẹn của lũ trẻ|toả bóng mát|xuống sân đình.|1
Cả nhà em yêu|Vện|chú chó giữ nhà rất khôn|như một người bạn.|2
Bác Năm|người gác rừng già|thuộc từng lối mòn|trong khu rừng này.|1
Sáng Chủ nhật|em đến thăm|cô Thu|cô giáo dạy em hồi lớp Một.|3
Quyển sổ nhỏ|nơi em ghi những điều hay|đã gần kín|hết các trang.|1
Đàn trâu|tài sản quý của bản|thong thả|gặm cỏ bên suối.|1`).map(function (x) { return { p: x.slice(0, 4), i: +x[4] }; });
  function gnViet(z) { return z.p.map(function (y, j) { return j === z.i ? '– ' + (j === 3 ? y : y + ' –') : y; }); }
  /* đoạn có nhiều dấu gạch ngang: [đoạn, số dấu đánh dấu lời nói, số dấu đánh dấu phần chú thích, số dấu đánh dấu ý liệt kê] */
  var GN_DOAN = [
    ['Bác Hùng – người bảo vệ của trường – cười hiền:<br>– Cháu quên mũ à?<br>– Vâng ạ, cháu cảm ơn bác!', 2, 2, 0], ['– Mẹ ơi, đi chợ mua gì ạ?<br>– Con mua giúp mẹ:<br>– rau cải;<br>– cà chua;<br>– trứng gà.', 2, 0, 3], ['Na – em gái tôi – chạy ào ra cổng:<br>– A, bố về!', 1, 2, 0], ['Cô giáo dặn cả lớp mang theo:<br>– mũ;<br>– bình nước.<br>Nam giơ tay hỏi:<br>– Thưa cô, có cần mang áo mưa không ạ?', 1, 0, 2],
    ['Ông Sáu – thuyền trưởng già – gọi to:<br>– Nhổ neo!<br>Đoàn thuyền – niềm tự hào của làng chài – lướt ra khơi.', 1, 4, 0], ['– Cậu thích con vật nào?<br>– Tớ thích Vàng – chú chó của ông tớ – nhất.<br>– Vì sao thế?', 3, 2, 0], ['Bà dặn:<br>– Cháu nhớ tưới cây nhé!<br>Tôi ghi vào sổ:<br>– tưới giàn mướp;<br>– tưới luống rau;<br>– tưới chậu cúc.', 1, 0, 3]];
  var GN_NOI = [['Chuyến tàu Hà Nội – Hải Phòng', 0], ['Quan hệ hữu nghị Việt – Lào', 0], ['Trận đấu 5A – 5B', 0], ['Đường bay Huế – Đà Lạt', 0], ['Cầu truyền hình Hà Nội – Cần Thơ', 0], ['Nhà bác học Ê-đi-xơn', 1], ['Thành phố Mát-xcơ-va', 1], ['Nhà văn An-đéc-xen', 1], ['Đất nước I-ta-li-a', 1], ['Đỉnh Phan-xi-păng', 1], ['Nhạc sĩ Bét-tô-ven', 1]];
  var GN_SAI = ['Em – rất thích ăn kem dâu vào những buổi trưa hè.', 'Bố em sửa – chiếc xe đạp cũ của chị Hà ở ngoài sân.', 'Mùa hè, hoa phượng – nở đỏ rực khắp sân trường em.', 'Hôm nay trời – mưa to từ sáng sớm đến tận chiều tối.', 'Bạn Lan hát – rất hay trong buổi liên hoan cuối năm.', 'Chúng em trồng cây ở – sân trường vào ngày đầu xuân.'];
  var rGNc = tui(GN_CHU), rGNx = tui(GN_CHU), rGNd = tui(GN_DOAN);
  function gn_noi() { var L = ['t', 'c', 'l', 'n'].map(function (g) { var x = pick(GN_CAU.filter(function (y) { return y[0] === g; })); return [x[1], GN_TEN[g]]; }); return noi('Dấu gạch ngang trong mỗi câu dùng để làm gì?', L, 'Đầu lời thoại: đánh dấu lời nói. Ở giữa câu, kèm lời giải thích: đánh dấu phần chú thích. Đầu mỗi ý: đánh dấu các ý liệt kê. Giữa hai tên: nối liên danh.', { html: true }); }
  function gn_nhom() { var G = lay(['t', 'c', 'l', 'n'], 2), I = []; G.forEach(function (g, i) { lay(GN_CAU.filter(function (y) { return y[0] === g; }), 2 + (i === 0 ? 1 : 0)).forEach(function (y) { I.push([y[1], i]); }); }); return nhom('Dấu gạch ngang trong mỗi câu dùng để làm gì? Xếp vào đúng nhóm:', G.map(function (g) { return GN_TEN[g]; }), I, G.map(function (g) { return '<b>' + GN_TEN[g] + '</b>: ' + { t: 'dấu đứng đầu dòng, ngay trước lời nói', c: 'dấu đứng giữa câu, hai bên lời giải thích thêm', l: 'dấu đứng đầu mỗi ý trong một danh sách', n: 'dấu đứng giữa các tên đi liền nhau' }[g]; }).join('.<br>') + '.', { itemHtml: true }); }
  function gn_chu() { var z = rGNc(); return { type: 'tap', prompt: 'Chạm vào <b>phần chú thích</b> trong câu <small>(phần cần đặt sau dấu gạch ngang)</small>:', tokens: z.p.map(function (x) { return x.replace(/\.$/, ''); }), correct: [z.i], end: '.', explain: 'Câu viết đủ dấu: <b>' + gnViet(z).join(' ') + '</b>', key: 'gnc' + z.p[0] + z.i }; }
  function gn_viet() {
    var z = pick(GN_CHU.filter(function (y) { return y.i < 3; })), p = z.p, i = z.i; var s1 = p.map(function (y, j) { return j === i + 1 ? '– ' + y : y; }).join(' '), s2 = p.map(function (y, j) { return j === 0 ? y + (i === 1 ? '' : ' –') : j === i ? y.replace(/^(\S+)/, '$1 –') : y; }).join(' ');
    return chon('Câu nào đặt dấu gạch ngang <b>đúng</b>?', gnViet(z).join(' '), [s1, s2], 'Phần chú thích “' + p[i] + '” nằm giữa câu nên có dấu gạch ngang ở cả hai bên.', { l: 'list' });
  }
  function gn_nhieu() {
    var Z = lay(GN_CHU.filter(function (y) { return y.i < 3; }), 3), z = Z[2], s = z.p.map(function (y, j) { return j === z.i + 1 ? '– ' + y : y; }).join(' ');
    return nhieu('Những câu nào đặt dấu gạch ngang <b>đúng</b>?', Z.slice(0, 2).map(function (y) { return gnViet(y).join(' '); }), [s, pick(GN_SAI)], 'Phần chú thích nằm giữa câu cần dấu gạch ngang ở <b>cả hai bên</b>: ' + gnViet(z).join(' ') + ' Câu không có phần chú thích thì không cần dấu gạch ngang.', {});
  }
  function gn_xep() { var z = rGNx(), L = gnViet(z); return xep('Xếp các thẻ thành câu có <b>phần chú thích</b> đặt đúng chỗ:', L, 'Phần chú thích đứng ngay sau từ ngữ mà nó giải thích: <b>' + L.join(' ') + '</b>', { finish: function (a) { return a.join(' '); }, accepts: [L] }); }
  function gn_dem() { var x = rGNd(), T = [['lời nói của nhân vật', x[1]], ['phần chú thích', x[2]], ['các ý liệt kê', x[3]]].filter(function (y) { return y[1]; }); return buoc('Đếm số dấu gạch ngang theo từng công dụng:' + eg(x[0]), T.map(function (y) { return 'Đánh dấu ' + y[0] + ': ' + b(y[1]) + ' dấu'; }), 'Trong đoạn có ' + T.map(function (y) { return y[1] + ' dấu đánh dấu ' + y[0]; }).join(', ') + '. Một phần chú thích ở giữa câu cần hai dấu.'); }
  function gn_noi2() { return nhom('Dấu gạch ngang hay dấu gạch nối? Xếp vào đúng nhóm:', ['Gạch ngang (dấu câu)', 'Gạch nối (nối các tiếng)'], lay(GN_NOI.filter(function (x) { return !x[1]; }), 3).concat(lay(GN_NOI.filter(function (x) { return x[1]; }), 3)), 'Dấu gạch ngang dài hơn, có khoảng trắng hai bên. Dấu gạch nối ngắn, viết liền giữa các tiếng trong tên riêng nước ngoài phiên âm.'); }
  function gn_sai() { var x = pick(GN_SAI); return chon('Câu nào dùng dấu gạch ngang <b>chưa đúng</b>?', x, lay(GN_CAU.filter(function (y) { return y[0] === 'c' || y[0] === 'n'; }), 2).map(function (y) { return y[1]; }), 'Câu “' + x.replace(' – ', ' ') + '” không có lời thoại, không có phần chú thích, không liệt kê nên không cần dấu gạch ngang.', { l: 'list' }); }
  TVC.gn = { 2: [gn_noi, gn_nhom, gn_chu, gn_viet, gn_noi2], 3: [gn_xep, gn_dem, gn_sai, gn_nhom, gn_nhieu] };

  /* ---------- 7. Điệp từ, điệp ngữ ---------- */
  /* ca dao, tục ngữ: từ lặp | số lần | tác dụng | các dòng (cách nhau bằng /) */
  var DP_THO = dongs(`
nhớ|5|nhấn mạnh tình cảm da diết của người đi xa|Anh đi anh nhớ quê nhà,/Nhớ canh rau muống, nhớ cà dầm tương,/Nhớ ai dãi nắng dầm sương,/Nhớ ai tát nước bên đường hôm nao.|quê; canh; sương
trông|9|nhấn mạnh nỗi lo và sự mong mỏi của người nông dân|Tôi nay đi cấy còn trông nhiều bề:/Trông trời, trông đất, trông mây,/Trông mưa, trông nắng, trông ngày, trông đêm,/Trông cho chân cứng đá mềm…|đất; mây; cấy
xem|3|cho thấy niềm háo hức của người đi chơi|Rủ nhau xem cảnh Kiếm Hồ,/Xem cầu Thê Húc, xem chùa Ngọc Sơn.|cảnh; cầu; chùa
có|3|nhấn mạnh niềm tự hào về một vùng đất giàu đẹp|Đồng Đăng có phố Kỳ Lừa,/Có nàng Tô Thị, có chùa Tam Thanh.|phố; nàng; chùa
bay|4|gợi chuyển động nhịp nhàng, thong thả, kéo dài mãi|Con cò bay lả bay la,/Bay từ cửa phủ, bay ra cánh đồng.|cò; cửa; đồng
leo|4|cho thấy sự loay hoay mãi mà không tìm được lối thoát|Con kiến mà leo cành đa,/Leo phải cành cộc, leo ra, leo vào.|kiến; đa; ra
học|4|nhấn mạnh việc gì trong cuộc sống cũng cần rèn luyện|Học ăn, học nói, học gói, học mở.|ăn; nói; mở
có|4|nhấn mạnh ai sinh ra cũng có gốc gác, họ hàng|Con người có tổ có tông,/Như cây có cội, như sông có nguồn.|người; cây; sông
mà|4|nhắc nhở người hấp tấp bằng giọng vui, dí dỏm|Đi đâu mà vội mà vàng,/Mà vấp phải đá, mà quàng phải dây.|đâu; đá; dây
cũng|3|nhấn mạnh quyết tâm vượt qua mọi khó khăn|Yêu nhau mấy núi cũng trèo,/Mấy sông cũng lội, mấy đèo cũng qua.|núi; sông; qua`).map(function (x) { return { w: x[0], n: +x[1], t: x[2], h: '<i>' + x[3].replace(/\//g, '<br>') + '</i>', s: x[4].split('; ') }; });
  var DP_CAU = ['Em yêu/a mái trường, yêu/a hàng cây, yêu/a cả tiếng trống quen thuộc.', 'Nắng/a vàng trên mái nhà, nắng/a nhảy trên tàu lá, nắng/a rơi đầy sân.', 'Tiếng_gà/a gọi mặt trời, tiếng_gà/a đánh thức cả xóm nhỏ.', 'Mẹ lo từng/a bữa ăn, từng/a giấc ngủ, từng/a tấm áo cho em.', 'Đây/a là cái ao làng, đây/a là cây đa cổ thụ, đây/a là mái đình rêu phong.',
    'Tre/a cho bóng mát, tre/a dựng nhà, tre/a đan thành rổ rá.', 'Biển lúc/a xanh lơ, lúc/a xanh thẫm, lúc/a lại đục ngầu.', 'Cảm_ơn/a hạt gạo trắng, cảm_ơn/a bàn tay mẹ, cảm_ơn/a cánh đồng quê.', 'Vẫn/a con ngõ nhỏ, vẫn/a hàng cau cao, mà sao hôm nay đẹp lạ.', 'Chúng em cùng/a trồng cây, cùng/a tưới nước, cùng/a đợi ngày hoa nở.', 'Không_ai/a bảo, không_ai/a nhắc, Nam vẫn tự giác dậy sớm.',
    'Những_ngày/a nắng, những_ngày/a mưa, bà đều gánh rau ra chợ.', 'Gió/a hát trong vòm lá, gió/a thì thầm bên cửa sổ, gió/a ru em ngủ.', 'Bà kể chuyện ngày_xưa/a, ngày_xưa/a có cô Tấm, ngày_xưa/a có quả thị vàng.', 'Đội em chạy nhanh_hơn/a, nhanh_hơn/a, nhanh_hơn/a nữa!'];
  var DP_DIEN = dongs(`
Em ___ ông bà, ___ cha mẹ, ___ cả ngôi nhà nhỏ của mình.|yêu|mời; hỏi
Đi xa, em ___ cánh đồng, ___ dòng sông, ___ cả mùi rơm mới.|nhớ|ngắm; tắm
Ông dạy em ___ hạt thóc, ___ cái cày, ___ giọt mồ hôi.|quý|gieo; lau
Chúng em ___ nhau học bài, ___ nhau trực nhật, ___ nhau tiến bộ.|giúp|đố; tặng
Quê em ___ sông, ___ núi, ___ những cánh đồng thẳng cánh cò bay.|có|trồng; xây
Phiên chợ ___ tiếng nói, ___ tiếng cười, ___ sắc màu.|đầy|nghe; bán
Trên sân, ___ nhảy dây, ___ đá cầu, ___ ngồi đọc sách.|người|bóng; chim
Mưa ___ cho cây tươi, ___ cho đất ẩm, ___ cho lòng người vui.|rơi|chiếu; thổi
Bà ___ vườn rau, ___ đàn gà, ___ cả những khóm hoa.|chăm|tưới; nuôi
Em ___ một ngày nắng, ___ một cánh diều, ___ cả bầu trời xanh.|vẽ|thả; gấp`);
  var DP_LOI = ['Con mèo của em là con mèo đẹp, em yêu con mèo vì con mèo ngoan.', 'Hôm qua em đi chợ với mẹ, đi chợ với mẹ rất vui vì được đi chợ với mẹ.', 'Quyển truyện này hay nên em thích đọc quyển truyện này vì quyển truyện này hay.', 'Bạn Nam học giỏi, bạn Nam là bạn của em nên em quý bạn Nam.', 'Cái áo của em màu đỏ, cái áo em mặc là cái áo mẹ mua.', 'Nhà em có cây cam, cây cam nhà em là cây cam ông trồng.', 'Bạn Hoa cho em mượn bút nên em cảm ơn bạn Hoa vì bạn Hoa cho em mượn bút.'];
  /* viết lại để có điệp từ: [câu thường, câu có điệp từ, các câu chưa hay] */
  var DP_TAO = [
    ['Em nhớ ngôi nhà, cánh đồng và dòng sông.', 'Em nhớ ngôi nhà, nhớ cánh đồng, nhớ dòng sông.', ['Em nhớ nhớ ngôi nhà, cánh đồng và dòng sông.', 'Em nhớ ngôi nhà, ngôi nhà và cả ngôi nhà.']],
    ['Lũ trẻ chạy trên đê, trên cỏ và trong gió.', 'Lũ trẻ chạy trên đê, chạy trên cỏ, chạy trong gió.', ['Lũ trẻ lũ trẻ chạy trên đê, trên cỏ và trong gió.', 'Lũ trẻ chạy trên đê vì trên đê có đê để chạy.']],
    ['Bà chờ con cháu suốt mùa xuân, mùa hạ, mùa thu.', 'Bà chờ hết mùa xuân, chờ qua mùa hạ, chờ sang mùa thu.', ['Bà chờ chờ con cháu suốt xuân, hạ, thu.', 'Bà chờ con cháu, con cháu của bà là con cháu bà chờ.']],
    ['Mưa làm xanh lá, trong nước và mát đất.', 'Mưa cho lá xanh, mưa cho nước trong, mưa cho đất mát.', ['Mưa mưa làm xanh lá, trong nước và mát đất.', 'Mưa làm xanh lá, lá xanh vì lá có màu xanh.']],
    ['Mẹ thương em, bà và cả những cây hoa trong vườn.', 'Mẹ thương em, thương bà, thương cả những cây hoa trong vườn.', ['Mẹ mẹ thương em, bà và những cây hoa trong vườn.', 'Mẹ thương em, em được mẹ thương vì mẹ thương em.']],
    ['Chiếc trống trường gọi em đến lớp, ra chơi và về nhà.', 'Tiếng trống gọi em đến lớp, tiếng trống gọi em ra chơi, tiếng trống tiễn em về nhà.', ['Tiếng trống trống gọi em đến lớp, ra chơi và về nhà.', 'Trống trường là cái trống ở trường em, trường em có trống.']]];
  var rDPc = tui(DP_CAU), rDPt = tui(DP_THO), rDPn = tui(DP_THO), rDPd = tui(DP_DIEN), rDPv = tui(DP_TAO);
  function dp_cham() { var s = rDPc(), L = tuNhan(s, 'a'); return cham('Chạm vào <b>' + L.length + ' chỗ</b> có điệp từ, điệp ngữ:', s, 'a', '“' + cl(nho1(L[0])) + '” được lặp lại ' + L.length + ' lần để nhấn mạnh ý và tạo nhịp điệu cho câu.', 'dp'); }
  function dp_tho() { var x = rDPt(); return chon('Từ nào là <b>điệp từ</b> trong những dòng sau?' + eg(x.h), x.w, x.s, 'Từ “' + x.w + '” lặp lại ' + x.n + ' lần, ' + x.t + '.', { max: 4 }); }
  function dp_dem() { var x = rDPn(); return so('Từ <b>“' + x.w + '”</b> được nhắc lại mấy lần (tính cả lần đầu)?' + eg(x.h), x.n, 'lần', 'Con đếm từng dòng: “' + x.w + '” có mặt ' + x.n + ' lần, ' + x.t + '.'); }
  function dp_dien() { var x = rDPd(); return chon('<b>Một từ</b> điền được vào cả ba chỗ trống. Đó là từ nào?<br>' + trong(x[0]), x[1], x[2].split('; '), 'Điền điệp từ “' + x[1] + '”: ' + x[0].replace(/___/g, '<b>' + x[1] + '</b>'), { l: 'sym' }); }
  function dp_loi() { var A = lay(DP_CAU, 3).map(sach), B = lay(DP_LOI, 2); return nhom('Câu nào dùng điệp từ để nhấn mạnh, câu nào chỉ là lỗi lặp từ?', ['Dùng điệp từ hay', 'Lỗi lặp từ'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; })), 'Điệp từ đặt đều đặn, mỗi lần lặp thêm một ý mới, câu văn có nhịp. Lỗi lặp từ làm câu dài dòng mà không thêm ý, nên thay bằng đại từ hoặc bỏ bớt.'); }
  function dp_tac() { var co = {}, L = shuffle(DP_THO).filter(function (x) { return co[x.w] ? 0 : (co[x.w] = 1); }).slice(0, 3); return noi('Điệp từ trong mỗi câu ca dao, tục ngữ có tác dụng gì?', L.map(function (x) { return [x.h, cl(x.t)]; }), L.map(function (x) { return 'Lặp từ “' + x.w + '” ' + x.t; }).join('; ') + '.', { html: true }); }
  function dp_tao() { var x = rDPv(); return chon('Viết lại câu sau để có <b>điệp từ</b>, cách nào hay nhất?' + eg(x[0]), x[1], x[2], 'Điệp từ lặp lại đều đặn, mỗi lần gắn với một ý mới: “' + x[1] + '”', { l: 'list' }); }
  function dp_xep() { var L = ['Đậu nành là anh dưa chuột,', 'Dưa chuột là ruột dưa gang,', 'Dưa gang cùng hàng dưa hấu,', 'Dưa hấu là cậu lúa ngô,', 'Lúa ngô là cô đậu nành.'], k = rnd(3, 5); L = L.slice(0, k); return xep('Bài đồng dao này lặp từ ngữ nối đuôi nhau: cuối dòng trước là đầu dòng sau. Con xếp tiếp nhé!' + eg('<i>Lúa ngô là cô đậu nành,</i>'), L, 'Từ ngữ cuối dòng trước được lặp lại ở đầu dòng sau, nhờ vậy bài đồng dao vui tai, dễ thuộc.', { doan: 1, finish: function (a) { return a.join('<br>'); } }); }
  function dp_cham2() { var x = pick(DP_CAU), y; do { y = pick(DP_CAU); } while (y === x || tuNhan(y, 'a')[0].toLowerCase() === tuNhan(x, 'a')[0].toLowerCase()); return noi('Nối mỗi câu với điệp từ, điệp ngữ trong câu ấy:', lay(uniq([x, y].concat(lay(DP_CAU, 5))), 4).map(function (s) { return [sach(s), nho1(tuNhan(s, 'a')[0])]; }), 'Điệp từ, điệp ngữ là từ ngữ được nhắc lại nhiều lần có dụng ý.'); }
  TVC.dp = { 2: [dp_cham, dp_tho, dp_dem, dp_dien, dp_cham2], 3: [dp_loi, dp_tac, dp_tao, dp_xep, dp_cham] };

  /* ---------- 8. Kết từ ---------- */
  var KT_CAU = ['Lan và/k Hà cùng đi học bằng/k xe đạp.', 'Quyển sách của/k Nam rất dày nhưng/k dễ đọc.', 'Trời mưa to nên/k đường phố ngập nước.', 'Vì/k bị ốm nên/k Tuấn phải nghỉ học.', 'Tuy/k nhà xa nhưng/k Mai luôn đi học đúng giờ.', 'Bố hay/k mẹ sẽ đón con hôm nay?', 'Nếu/k trời nắng thì/k lớp em đi cắm trại.', 'Chiếc bàn bằng/k gỗ do/k ông nội đóng.', 'Em nghỉ một lát rồi/k làm bài tiếp.',
    'Mẹ mua cam cho/k bà và/k bánh cho/k em.', 'Chúng em nói nhỏ để/k bà ngủ.', 'Trăng tròn như/k chiếc đĩa bạc.', 'Ngôi nhà của/k ông bà nhỏ nhưng/k ấm cúng.', 'Chị hát còn/k em gõ nhịp.', 'Không_những/k Hoa học giỏi mà_còn/k hát rất hay.', 'Em thích môn Toán vì/k môn ấy rất vui.', 'Bà kể chuyện về/k cô Tấm cho/k cả nhà nghe.', 'Nhờ/k chăm chỉ luyện tập mà/k Hùng bơi rất giỏi.', 'Bạn chọn màu xanh hoặc/k màu tím đều được.', 'Mặc_dù/k mệt nhưng/k mẹ vẫn cười tươi.'];
  var KT_NGHIA = [['của', 'chỉ sự sở hữu', 'chiếc xe của bố'], ['bằng', 'chỉ chất liệu, phương tiện', 'chiếc nón bằng lá'], ['vì', 'chỉ nguyên nhân', 'nghỉ học vì ốm'], ['để', 'chỉ mục đích', 'học để hiểu biết'], ['nhưng', 'chỉ sự trái ngược', 'nhỏ nhưng khoẻ'], ['hoặc', 'chỉ sự lựa chọn', 'cam hoặc quýt'], ['như', 'chỉ sự so sánh', 'trắng như bông'], ['rồi', 'chỉ việc xảy ra tiếp theo', 'ăn cơm rồi đi ngủ']];
  /* câu chỉ hợp một kết từ */
  var KT_DIEN = { 'của': ['Chiếc mũ ___ em có gắn một ngôi sao.', 'Tiếng hót ___ chim sơn ca vang khắp đồi.', 'Đôi dép ___ bé Na nhỏ xíu.'], 'bằng': ['Chiếc giỏ được đan ___ tre.', 'Bố đi làm ___ xe buýt.', 'Bà quạt cho em ___ chiếc quạt nan.'], 'nhưng': ['Chú lùn nhỏ bé ___ rất khoẻ.', 'Bài toán khó ___ Lan vẫn giải được.', 'Quả ớt bé xíu ___ cay xè.'], 'hoặc': ['Mỗi bạn chọn một môn: bơi ___ chạy.', 'Chiều nay ___ sáng mai, đoàn tàu sẽ tới.', 'Em có thể vẽ tranh ___ viết thư tặng mẹ.'], 'để': ['Em dậy sớm ___ tập thể dục.', 'Bố đóng kệ gỗ ___ xếp sách.', 'Lan viết nhật kí ___ giữ lại kỉ niệm.'], 'như': ['Đôi má em bé hồng ___ quả đào.', 'Mặt hồ phẳng lặng ___ gương.', 'Tuyết rơi trắng ___ bông.'], 'vì': ['Cây héo ___ thiếu nước.', 'Em bé khóc ___ bị ngã đau.', 'Cả đội vui mừng ___ giành được cúp.'] };
  var KT_LOAI = { n: 'nguyên nhân, kết quả', d: 'điều kiện, kết quả', t: 'tương phản (trái ngược)', g: 'tăng tiến (thêm ý mạnh hơn)' }, KT_CAP = { n: 'vì … nên …', d: 'nếu … thì …', t: 'tuy … nhưng …', g: 'không những … mà còn …' };
  /* loại | kết từ 1 | vế 1 | kết từ 2 | vế 2 | câu 1; câu 2 (khi chưa nối, để trống nếu không dùng) */
  var KT_GHEP = dongs(`
n|Vì|trời rét đậm|nên|chúng em mặc thêm áo ấm
n|Nhờ|cô giáo dạy tận tình|mà|Nam tiến bộ rất nhanh
n|Do|mưa lớn nhiều ngày|nên|nước sông dâng cao
n|Vì|Tuấn không đội mũ|nên|cậu bị cảm nắng
n|Nhờ|trời nắng đẹp|mà|buổi cắm trại rất vui
n|Do|xe hỏng giữa đường|nên|bố về nhà rất muộn
d|Nếu|em tưới cây mỗi ngày|thì|cây sẽ mau lớn
d|Nếu|cả lớp cùng cố gắng|thì|lớp em sẽ đạt giải
d|Hễ|trời nổi gió|thì|lũ trẻ lại mang diều ra đê
d|Nếu|rừng bị chặt phá|thì|lũ quét sẽ dễ xảy ra
d|Nếu|em đọc sách mỗi ngày|thì|vốn từ của em sẽ phong phú
t|Tuy|nhà Hoa ở rất xa|nhưng|bạn vẫn luôn đến lớp đúng giờ
t|Mặc dù|trời đã khuya|nhưng|mẹ vẫn ngồi khâu áo
t|Tuy|chú Tư bị mất một chân|nhưng|chú vẫn bơi rất giỏi
t|Mặc dù|đường trơn và dốc|nhưng|cô giáo vẫn đến lớp đúng giờ
t|Tuy|quyển sách đã cũ|nhưng|những câu chuyện vẫn hấp dẫn
g|Không những|Lan học giỏi|mà|bạn còn hát rất hay
g|Không chỉ|hoa sen đẹp|mà|hoa còn thơm mát
g|Không những|ông chữa bệnh cho dân|mà|ông còn dạy chữ cho trẻ nghèo
g|Không chỉ|cây xanh cho bóng mát|mà|cây còn làm sạch không khí`);
  function ktCau(x) { return x[1] + ' ' + x[2] + ' ' + x[3] + ' ' + x[4] + '.'; }
  var rKT = tui(KT_CAU), rKTg = tui(KT_GHEP), rKTs = tui(KT_GHEP.filter(function (x) { return x[0] === 'n' || x[0] === 't'; }));
  function kt_cham() { var s = rKT(), L = tuNhan(s, 'k').map(nho1); return cham('Chạm vào <b>' + caSo(L.length) + 'kết từ</b> trong câu:', s, 'k', 'Kết từ nối các từ ngữ hoặc các vế câu với nhau. Trong câu có: ' + ke(L) + '.', 'kt'); }
  function kt_nghia() { var L = lay(KT_NGHIA, 4); return noi('Mỗi kết từ dưới đây cho biết điều gì?', L.map(function (x) { return [x[2].replace(x[0], '<b>' + x[0] + '</b>'), x[1]]; }), L.map(function (x) { return '“' + x[0] + '” ' + x[1]; }).join('; ') + '.', { html: true }); }
  function kt_dien() { var K = lay(Object.keys(KT_DIEN), 4), L = K.map(function (k) { return [pick(KT_DIEN[k]).replace('___', '…'), k]; }); return noi('Nối mỗi câu với <b>kết từ</b> điền vào chỗ trống:', L, L.map(function (x) { return x[0].replace('…', '<b>' + x[1] + '</b>'); }).join(' ')); }
  function kt_nhom() { var G = pick([['n', 't'], ['d', 't'], ['n', 'g'], ['t', 'g']]), I = []; G.forEach(function (g, i) { lay(KT_GHEP.filter(function (x) { return x[0] === g; }), 2 + i).forEach(function (x) { I.push([ktCau(x), i]); }); }); return nhom('Cặp kết từ trong mỗi câu cho biết quan hệ gì? Xếp vào đúng nhóm:', G.map(function (g) { return cl(KT_LOAI[g]); }), I, G.map(function (g) { return '“' + KT_CAP[g] + '” chỉ quan hệ ' + KT_LOAI[g]; }).join('; ') + '.'); }
  function kt_ve() { var G = shuffle(['n', 't', 'g', 'd']).slice(0, 4), L = G.map(function (g) { return pick(KT_GHEP.filter(function (x) { return x[0] === g; })); }); return noi('Nối hai vế để được câu hoàn chỉnh:', L.map(function (x) { return [x[1] + ' ' + x[2], x[3] + ' ' + x[4] + '.']; }), 'Con nhớ các kết từ đi thành cặp: ' + G.map(function (g) { return KT_CAP[g]; }).join('; ') + '.'); }
  function kt_ghep() { var x = rKTg(), v = x[2].split(' '), k = Math.ceil(v.length / 2), L = [x[1], v.slice(0, k).join(' '), v.slice(k).join(' '), x[3], x[4]].filter(Boolean); return xep('Xếp các thẻ thành câu có <b>cặp kết từ</b>:', L, 'Cặp kết từ “' + nho1(x[1]) + ' … ' + x[3] + ' …” chỉ quan hệ ' + KT_LOAI[x[0]] + ': <b>' + ktCau(x) + '</b>', { accepts: [L].concat(/^(mỗi ngày|nhiều ngày|giữa đường)$/.test(L[2]) ? [[L[0], L[2], L[1], L[3], L[4]]] : []), finish: function (a) { return a.join(' ') + '.'; } }); }
  function kt_sai() {
    var A = lay(KT_GHEP, 3), B = lay(KT_GHEP.filter(function (x) { return (x[0] === 'n' || x[0] === 't') && A.indexOf(x) < 0; }), 2);
    return nhom('Cặp kết từ trong câu dùng đúng hay sai? Xếp vào đúng nhóm:', ['Dùng đúng', 'Dùng sai'], A.map(function (x) { return [ktCau(x), 0]; }).concat(B.map(function (x) { return [x[0] === 'n' ? 'Tuy ' + x[2] + ' nhưng ' + x[4] + '.' : 'Vì ' + x[2] + ' nên ' + x[4] + '.', 1]; })), 'Câu sai sửa lại: ' + B.map(function (x) { return '<b>' + ktCau(x) + '</b>'; }).join(' ') + ' Hai vế là nguyên nhân, kết quả thì dùng “vì … nên …”; hai vế trái ngược thì dùng “tuy … nhưng …”.');
  }
  function kt_sua() { var x = rKTs(), sai = x[0] === 'n' ? ['Tuy ' + x[2] + ' nhưng ' + x[4] + '.', 'Không những ' + x[2] + ' mà ' + x[4] + '.'] : ['Vì ' + x[2] + ' nên ' + x[4] + '.', 'Nếu ' + x[2] + ' thì ' + x[4] + '.']; return chon('Nối hai câu sau thành một câu, cách nào <b>đúng nghĩa</b>?' + eg(cl(x[2]) + '. ' + cl(x[4]) + '.'), ktCau(x), sai, 'Hai ý có quan hệ ' + KT_LOAI[x[0]] + ' nên dùng “' + nho1(x[1]) + ' … ' + x[3] + ' …”.', { l: 'list' }); }
  function kt_noi2() { var G = pick([['n', 't', 'g'], ['d', 't', 'g']]), L = G.map(function (g) { return pick(KT_GHEP.filter(function (x) { return x[0] === g; })); }); return noi('Mỗi cặp câu nên nối bằng cặp kết từ nào?', L.map(function (x) { return [cl(x[2]) + '. ' + cl(x[4]) + '.', nho1(x[1]) + ' … ' + x[3] + ' …']; }), L.map(ktCau).join('<br>')); }
  TVC.kt = { 2: [kt_cham, kt_nghia, kt_dien, kt_nhom, kt_ve], 3: [kt_ghep, kt_sai, kt_sua, kt_noi2, kt_nhom] };

  /* ---------- 9. Câu đơn và câu ghép ---------- */
  /* câu đơn: trạng ngữ (có thể trống) | chủ ngữ | vị ngữ */
  var CD_CAU = dongs(`
|Đàn cò trắng|bay lượn trên cánh đồng lúa
Sáng nay,|lớp em|đi tham quan bảo tàng
|Những chú chim sẻ|nhảy nhót trên cành cây
Mùa xuân,|cây cối|đâm chồi nảy lộc
Trên bờ đê,|lũ trẻ|thả diều và nô đùa
|Ông bà và bố mẹ em|đều thích nghe hát chèo
Vì cơn mưa lớn,|buổi cắm trại|phải hoãn lại
|Chiếc xe đạp của bố|đã cũ nhưng vẫn chạy tốt
Để giữ ấm cho em,|bà|đan một chiếc khăn len
Dưới ánh trăng,|dòng sông|lấp lánh như dát bạc
|Tiếng sáo diều|vi vu giữa trời chiều
Đêm khuya,|mẹ|vẫn ngồi khâu áo cho em
Bằng đôi tay khéo léo,|người thợ|nặn thành chiếc bình gốm
|Nam và Hải|cùng nhau sửa chiếc diều bị rách`);
  function cdCau(x) { return cl((x[0] ? x[0] + ' ' : '') + (x[0] ? nho1ten(x[1]) : x[1]) + ' ' + x[2] + '.'); }
  /* câu ghép: cách nối (p dấu phẩy, k kết từ, c cặp kết từ, h cặp từ hô ứng) | các vế “chủ ngữ / vị ngữ” | từ nối đứng trước vế 2 */
  var CG_CAU = dongs(`
p|Mặt trời/mọc|sương/tan dần
p|Gió/thổi mạnh|cây cối/nghiêng ngả
p|Mây đen/kéo đến|gió/nổi lên ào ào
p|Bố/đọc báo|mẹ/tưới cây|em/quét sân
p|Đêm/đã khuya|làng xóm/chìm trong giấc ngủ
p|Hoa/nở khắp vườn|ong bướm/bay rập rờn
p|Tiếng trống/vang lên|học sinh/ùa ra sân
p|Trời/xanh thẳm|biển/cũng xanh thẳm|cánh buồm/trắng tinh
p|Thuyền/cập bến|người dân/đổ ra mua cá
k|Lan/hát|còn Mai/múa phụ hoạ
k|Trời/mưa to|nhưng trận đấu/vẫn tiếp tục
k|Chuông/reo|và cả lớp/ùa ra sân
k|Bà/nấu cơm|còn ông/ra vườn hái rau
k|Quả ớt/nhỏ xíu|nhưng nó/rất cay
k|Mẹ/gấp quần áo|còn em/lau bàn ghế
k|Đường/xa|nhưng ai/cũng háo hức
k|Mưa/tạnh|và mặt trời/lại hiện ra`).map(function (x) { return { k: x[0], v: x.slice(1).map(function (y) { return y.split('/'); }) }; });
  function cgCau(x) { return cl(x.v.map(function (y) { return y.join(' '); }).join(x.k === 'p' ? ', ' : ' ')) + '.'; }
  /* đoạn văn, câu ghép có dấu * ở đầu */
  var CG_DOAN = [
    ['Sáng sớm, sương phủ trắng cánh đồng.', '*Mặt trời lên, sương tan dần.', 'Trên bờ ruộng, mấy chú trâu thong thả gặm cỏ.', '*Bác nông dân dắt trâu ra đồng, còn lũ trẻ lon ton chạy theo.'], ['Chiều thứ Bảy, cả nhà em cùng dọn vườn.', '*Bố cuốc đất, mẹ nhổ cỏ, em tưới nước.', 'Chẳng mấy chốc, khu vườn gọn gàng hẳn.', '*Tuy ai cũng mệt nhưng mọi người đều vui.'],
    ['*Trời nổi giông, gió cuốn bụi mù mịt.', 'Lũ gà con chạy vội vào chuồng.', 'Trên cành cao, đôi chim sẻ nép vào nhau.', '*Mưa vừa tạnh, cầu vồng đã hiện ra.'], ['Trường em nằm bên một dòng sông nhỏ.', 'Vào mùa lũ, sân trường lấp loáng như gương.', '*Vì đường ngập nên các bạn đến lớp bằng xuồng.', '*Tiếng trống vang lên, những chiếc xuồng nối nhau cập bến.'],
    ['Minh rất mê đọc sách.', '*Hễ cậu được điểm tốt thì mẹ lại tặng cậu một cuốn truyện.', 'Góc học tập của cậu đầy ắp sách.', 'Tối nào cậu cũng đọc sách cho em gái nghe.'], ['Buổi biểu diễn xiếc bắt đầu.', '*Đèn vụt tắt, cả rạp im phăng phắc.', 'Một chú khỉ nhỏ đạp xe vòng quanh sân khấu.', '*Chú khỉ càng làm trò, khán giả càng cười to.'],
    ['Bà ngoại em có đôi bàn tay khéo léo.', '*Bà gói bánh, em rửa lá.', 'Nồi bánh chưng sôi lục bục suốt đêm.', '*Bánh chưa chín, mùi thơm đã toả khắp nhà.'], ['Đội bóng lớp em tập luyện rất chăm.', '*Hôm chung kết, trời mưa to nhưng không ai bỏ cuộc.', 'Phút cuối, Hùng tung một cú sút rất mạnh.', '*Bóng bay vào lưới, cả sân vỡ oà.']];
  var rCGd = tui(CG_DOAN), rCGc = tui(CG_CAU), rCGx = tui(CG_CAU);
  var CG_NHO = 'Câu đơn chỉ có một cụm chủ ngữ, vị ngữ. Câu ghép có từ hai cụm chủ ngữ, vị ngữ trở lên, mỗi cụm là một vế câu.';
  function cg_nhom() { return nhom('Xếp các câu vào đúng nhóm:', ['Câu đơn', 'Câu ghép'], lay(CD_CAU, 3).map(function (x) { return [cdCau(x), 0]; }).concat(lay(CG_CAU, 3).map(function (x) { return [cgCau(x), 1]; })), CG_NHO); }
  function cg_dem() { var x = Math.random() < 0.55 ? pick(CG_CAU.filter(function (y) { return y.v.length === 3; })) : pick(CG_CAU.filter(function (y) { return y.v.length === 2; })), a = pick(CG_CAU.filter(function (y) { return y.v.length === 2 && y !== x; })), C = shuffle([x, a]); return buoc('Mỗi câu ghép có mấy vế câu?', C.map(function (z) { return cgCau(z) + ' → ' + b(z.v.length) + ' vế'; }), 'Mỗi cụm chủ ngữ, vị ngữ là một vế: ' + C[0].v.concat(C[1].v).map(function (y) { return '<b>' + y[0].replace(/^(còn|nhưng|và) /, '') + '</b> / ' + y[1]; }).join('; ') + '.'); }
  function cg_noi() { var co = {}, L = shuffle(CG_CAU.filter(function (y) { return y.v.length === 2; })).filter(function (y) { var m = (y.v[1][0].match(/^(còn|nhưng|và) /) || [0, /ùa ra sân/.test(y.v[1][1]) ? 'và' : 0])[1]; return !m || !co[m] && (co[m] = 1); }).slice(0, 4); return noi('Nối hai vế để được <b>câu ghép</b>:', L.map(function (x) { return [cl(x.v[0].join(' ')) + (x.k === 'p' ? ',' : ''), x.v[1].join(' ') + '.']; }), 'Hai vế trong câu ghép phải có ý gắn với nhau: ' + L.map(cgCau).join(' ')); }
  function cg_cn() { var x = rCGc(), s = x.v.map(function (y, i) { var m = y[0].match(/^(còn|nhưng|và) (.+)$/), c = m ? m[2] : y[0]; return (m ? m[1] + ' ' : '') + c.replace(/ /g, '_') + '/a ' + y[1].split(' ').join(' ') + (x.k === 'p' && i < x.v.length - 1 ? ',' : ''); }).join(' ') + '.'; s = cl(s); return cham('Câu ghép có ' + x.v.length + ' vế. Chạm vào <b>chủ ngữ của mỗi vế</b>:', s, 'a', x.v.map(function (y, i) { return 'Vế ' + (i + 1) + ': <b>' + y[0].replace(/^(còn|nhưng|và) /, '') + '</b> / ' + y[1]; }).join('; ') + '.', 'cgcn'); }
  function cg_nhieu() { var A = lay(CG_CAU, 2), W = lay(CD_CAU.filter(function (y) { return y[0] || /nhưng| và /.test(y[1] + y[2]); }), 2); return nhieu('Những câu nào là <b>câu ghép</b>?', A.map(cgCau), W.map(cdCau), 'Hai câu ghép có từ hai cụm chủ ngữ, vị ngữ: ' + A.map(function (x) { return x.v.map(function (y) { return '<b>' + y[0].replace(/^(còn|nhưng|và) /, '') + '</b> / ' + y[1]; }).join('; '); }).join('. ') + '. Hai câu kia chỉ có một cụm, phần còn lại là trạng ngữ hoặc từ ngữ được kể thêm.', {}); }
  function cg_doan() { var L = rCGd(), k = L.filter(function (x) { return x[0] === '*'; }).length; return { type: 'tap', prompt: 'Chạm vào <b>' + (k > 1 ? k + ' câu ghép' : 'câu ghép') + '</b> trong đoạn văn:', tokens: L.map(function (x) { return x.replace('*', ''); }), correct: L.map(function (x, i) { return x[0] === '*' ? i : -1; }).filter(function (i) { return i >= 0; }), end: '\u200b', explain: 'Câu ghép: ' + L.filter(function (x) { return x[0] === '*'; }).map(function (x) { return '<b>' + x.slice(1) + '</b>'; }).join(' ') + ' ' + CG_NHO, key: 'cgd' + L[0] }; }
  function cg_xep() { var x = rCGx(), n2 = x.v.length, L = []; x.v.forEach(function (y, i) { L.push(i ? y[0] : cl(y[0])); L.push(y[1] + (i === n2 - 1 ? '.' : x.k === 'p' ? ',' : '')); }); return xep('Xếp các thẻ thành một <b>câu ghép</b>:', L, 'Mỗi vế có đủ chủ ngữ và vị ngữ: <b>' + cgCau(x) + '</b>', { accepts: x.v[0][0] === 'Bố' ? [L, [L[0], L[3], L[2], L[1], L[4], L[5]], [L[0], L[1], L[4], L[3], L[2], L[5]], [L[0], L[3], L[4], L[1], L[2], L[5]]] : [L], finish: function (a) { return a.join(' '); }, big: n2 === 2 ? 1 : 0 }); }
  function cg_phan() {   /* mỗi phần của câu là gì */
    var x = pick(CG_CAU.filter(function (y) { return y.v.length === 2; })), g = x.v.map(function (y) { return [y[0].replace(/^(còn|nhưng|và) /, ''), y[1]]; });
    return noi('Câu ghép: ' + '<b>' + cgCau(x) + '</b><br>Mỗi phần sau là gì trong câu?', [[g[0][0], 'chủ ngữ của vế 1'], [g[0][1], 'vị ngữ của vế 1'], [g[1][0], 'chủ ngữ của vế 2'], [g[1][1], 'vị ngữ của vế 2']].map(function (y) { return [nho1ten(y[0]), y[1]]; }), 'Vế 1: ' + g[0].join(' / ') + '. Vế 2: ' + g[1].join(' / ') + '.');
  }
  TVC.cg = { 2: [cg_nhom, cg_dem, cg_noi, cg_cn, cg_phan], 3: [cg_nhieu, cg_doan, cg_xep, cg_nhom, cg_cn] };

  /* ---------- 10. Cách nối các vế câu ghép ---------- */
  /* cặp từ hô ứng | câu có chỗ trống | vế 1 | vế 2 */
  var HU = dongs(`
càng … càng …|Trời ___ tối, sao ___ sáng.
càng … càng …|Gió ___ to, diều ___ bay cao.
càng … càng …|Núi ___ cao, không khí ___ loãng.
càng … càng …|Chị ___ dỗ, bé ___ khóc to.
vừa … đã …|Lan ___ về đến nhà, mẹ ___ dọn xong cơm.
vừa … đã …|Mưa ___ tạnh, cầu vồng ___ hiện ra.
vừa … đã …|Trống ___ điểm, học sinh ___ xếp hàng ngay ngắn.
chưa … đã …|Trời ___ sáng, bà ___ dậy nấu xôi.
chưa … đã …|Bánh ___ chín, mùi thơm ___ toả khắp nhà.
đâu … đấy …|Mẹ đi ___, bé theo ___.
đâu … đấy …|Đèn sáng đến ___, bóng tối lùi đến ___.
nào … ấy …|Người ___ chăm chỉ, người ___ sẽ tiến bộ.
nào … ấy …|Bạn ___ xong trước, bạn ___ giúp các bạn khác.
bao nhiêu … bấy nhiêu …|Cô giáo dặn ___, Nam làm đúng ___.
bao nhiêu … bấy nhiêu …|Nước lũ dâng cao ___, con đê được đắp cao ___.
sao … vậy …|Thầy dặn ___, chúng em làm ___.
sao … vậy …|Bố dạy ___, con nghe ___.`);
  function huCau(x, d) { var w = x[0].replace(/ …$/, '').split(' … '), i = 0; return x[1].replace(/___/g, function () { var y = w[i++]; return d ? '<b>' + y + '</b>' : y; }); }
  var NV_TEN = { p: 'Nối trực tiếp bằng dấu câu', k: 'Nối bằng một kết từ', c: 'Nối bằng cặp kết từ', h: 'Nối bằng cặp từ hô ứng' };
  function nvCau(g) { if (g === 'c') return ktCau(pick(KT_GHEP)); if (g === 'h') return huCau(pick(HU)); return cgCau(pick(CG_CAU.filter(function (x) { return x.k === g; }))); }
  function nvKhac(g, k) { var L = [], z = 0; while (L.length < k && z++ < 60) { var c = nvCau(g); if (L.indexOf(c) < 0) L.push(c); } return L; }
  function nvGiai(G) { var t = { p: 'giữa hai vế chỉ có dấu phẩy', k: 'có một kết từ như còn, và, nhưng, rồi', c: 'có cặp vì … nên, nếu … thì, tuy … nhưng, không những … mà', h: 'có cặp càng … càng, vừa … đã, nào … ấy, đâu … đấy' }; return G.map(function (g) { return '<b>' + NV_TEN[g] + '</b>: ' + t[g]; }).join('.<br>') + '.'; }
  function nvNhom(G) { return function () { var g = G.length > 3 ? lay(G, 3) : G, I = []; g.forEach(function (y, i) { nvKhac(y, g.length > 2 ? 2 : 3).forEach(function (c) { I.push([c, i]); }); }); return nhom('Các vế trong mỗi câu ghép được nối bằng cách nào?', g.map(function (y) { return NV_TEN[y]; }), I, nvGiai(g)); }; }
  function nv_noi() { return noi('Nối mỗi câu ghép với cách nối các vế của nó:', ['p', 'k', 'c', 'h'].map(function (g) { return [nvCau(g), NV_TEN[g]]; }), nvGiai(['p', 'k', 'c', 'h'])); }
  function nv_ho() { var co = {}, bo = pick(['bao nhiêu … bấy nhiêu …', 'sao … vậy …']), L = shuffle(HU).filter(function (x) { return x[0] === bo || co[x[0]] ? 0 : (co[x[0]] = 1); }); L = L.filter(function (x) { return !(x[0][0] === 'c' && x[0][1] === 'h' && co.v) && !(x[0] === 'chưa … đã …' && L.some(function (y) { return y[0] === 'vừa … đã …'; })); }).slice(0, 4); return noi('Nối mỗi câu với <b>cặp từ hô ứng</b> điền vào chỗ trống:', L.map(function (x) { return [x[1].replace(/___/g, '…'), x[0]]; }), L.map(function (x) { return huCau(x, 1); }).join('<br>')); }
  function nv_cham() { var x = pick(CG_CAU.filter(function (y) { return y.k === 'k'; })), s = cgCau(x).split(' ').map(function (w) { return /^(còn|nhưng|và|rồi|hoặc)$/.test(w) ? w + '/a' : w; }).join(' '), w = tuNhan(s, 'a')[0]; return cham('Chạm vào <b>kết từ</b> nối hai vế của câu ghép:', s, 'a', 'Từ <b>' + w + '</b> đứng giữa hai vế: ' + cgCau(x), 'nvk'); }
  function nv_cham2() { var x = pick(HU), w = x[0].replace(/ …$/, '').split(' … '), i = 0, s = x[1].replace(/___/g, function () { return w[i++].replace(/ /g, '_') + '/a'; }); return cham('Chạm vào <b>cặp từ hô ứng</b> nối hai vế câu:', s, 'a', 'Cặp từ hô ứng là “' + w.join(' … ') + ' …”: ' + huCau(x, 1), 'nvh'); }
  function nv_ve() { var co = {}, bo = pick(['vừa … đã …', 'chưa … đã …']), L = shuffle(HU).filter(function (x) { return x[0] === bo || co[x[0]] ? 0 : (co[x[0]] = 1); }).slice(0, 4); return noi('Nối hai vế để được câu ghép có <b>cặp từ hô ứng</b>:', L.map(function (x) { var c = huCau(x).split(', '); return [c[0] + ',', c[1]]; }), 'Hai từ hô ứng luôn đi đôi: ' + uniq(L.map(function (x) { return x[0]; })).join('; ') + '.'); }
  function nv_xep() { var x = pick(HU), c = huCau(x).split(', '), a = c[0].split(' '), d = c[1].split(' '), k = Math.ceil(a.length / 2), m = Math.ceil(d.length / 2), L = [a.slice(0, k).join(' '), a.slice(k).join(' ') + ',', d.slice(0, m).join(' '), d.slice(m).join(' ')].filter(function (y) { return y && y !== ','; }); return xep('Xếp các thẻ thành câu ghép có <b>cặp từ hô ứng</b>:', L, 'Cặp từ “' + x[0] + '” nối hai vế: ' + huCau(x, 1), { finish: function (y) { return y.join(' '); } }); }
  function nv_sai() {
    var A = lay(HU, 3), T = HU.filter(function (x) { return A.indexOf(x) < 0; }), B = lay(T, 2), sai = { 'càng … càng …': ['càng', 'đã'], 'vừa … đã …': ['vừa', 'càng'], 'chưa … đã …': ['chưa', 'càng'], 'đâu … đấy …': ['đâu', 'bấy nhiêu'], 'nào … ấy …': ['nào', 'đâu'], 'bao nhiêu … bấy nhiêu …': ['bao nhiêu', 'ấy'], 'sao … vậy …': ['sao', 'đấy'] };
    return nhom('Cặp từ hô ứng trong câu dùng đúng hay sai?', ['Dùng đúng', 'Dùng sai'], A.map(function (x) { return [huCau(x), 0]; }).concat(B.map(function (x) { var i = 0; return [x[1].replace(/___/g, function () { return sai[x[0]][i++]; }), 1]; })), 'Câu sai sửa lại: ' + B.map(function (x) { return huCau(x, 1); }).join(' '));
  }
  /* nối hai câu đơn thành câu ghép: [câu 1, câu 2, cách nối đúng, các cách sai] */
  var NV_GOP = [
    ['Trời nổi gió.', 'Lá rụng đầy sân.', 'Trời nổi gió, lá rụng đầy sân.', ['Trời nổi gió nhưng lá rụng đầy sân.', 'Trời nổi gió hoặc lá rụng đầy sân.']], ['Chiếc thuyền nhỏ.', 'Nó đi được rất xa.', 'Chiếc thuyền nhỏ nhưng nó đi được rất xa.', ['Vì chiếc thuyền nhỏ nên nó đi được rất xa.', 'Chiếc thuyền nhỏ hoặc nó đi được rất xa.']],
    ['Đường bị ngập.', 'Xe không đi được.', 'Vì đường bị ngập nên xe không đi được.', ['Tuy đường bị ngập nhưng xe không đi được.', 'Đường bị ngập hoặc xe không đi được.']], ['Chị dạy em học.', 'Chị nấu cơm giúp mẹ.', 'Chị không những dạy em học mà chị còn nấu cơm giúp mẹ.', ['Vì chị dạy em học nên chị nấu cơm giúp mẹ.', 'Tuy chị dạy em học nhưng chị nấu cơm giúp mẹ.']],
    ['Bài toán khó.', 'Hà vẫn cố giải đến cùng.', 'Tuy bài toán khó nhưng Hà vẫn cố giải đến cùng.', ['Vì bài toán khó nên Hà vẫn cố giải đến cùng.', 'Nếu bài toán khó thì Hà vẫn cố giải đến cùng.']], ['Anh đánh đàn.', 'Em hát.', 'Anh đánh đàn còn em hát.', ['Tuy anh đánh đàn nhưng em hát.', 'Anh đánh đàn hoặc em hát.']],
    ['Nắng lên cao.', 'Sương tan hết.', 'Nắng lên cao, sương tan hết.', ['Nắng lên cao nhưng sương tan hết.', 'Tuy nắng lên cao nhưng sương tan hết.']], ['Em ăn nhiều rau.', 'Cơ thể em sẽ khoẻ mạnh.', 'Nếu em ăn nhiều rau thì cơ thể em sẽ khoẻ mạnh.', ['Tuy em ăn nhiều rau nhưng cơ thể em sẽ khoẻ mạnh.', 'Em ăn nhiều rau hoặc cơ thể em sẽ khoẻ mạnh.']]];
  var rGop = tui(NV_GOP), rNVd = tui(CG_DOAN.filter(function (L) { return L.filter(function (x) { return x[0] === '*'; }).length === 2; }));
  function nv_gop() { var x = rGop(); return chon('Nối hai câu đơn thành một câu ghép, cách nào <b>hợp nghĩa nhất</b>?' + eg(x[0] + ' ' + x[1]), x[2], x[3], 'Con đọc kĩ xem hai ý có quan hệ gì (cùng xảy ra, trái ngược, nguyên nhân và kết quả…) rồi chọn từ nối cho hợp: <b>' + x[2] + '</b>', { l: 'list' }); }
  function nv_dem() { var K = pick([[1, 1, 1, 2], [1, 1, 2, 1], [1, 2, 1, 1], [2, 1, 1, 1], [1, 2, 2, 1], [2, 1, 1, 2]]), d = K[0], a = K[1], c = K[2], h = K[3], L = shuffle([].concat(nvKhac('p', a), nvKhac('c', c), nvKhac('h', h), lay(CD_CAU, d).map(cdCau))); return buoc('Đọc các câu rồi điền số câu:' + eg(L.map(function (x, i) { return (i + 1) + '. ' + x; }).join('<br>')), ['Câu đơn: ' + b(d) + ' câu', 'Câu ghép nối trực tiếp bằng dấu câu: ' + b(a) + ' câu', 'Câu ghép có cặp kết từ: ' + b(c) + ' câu', 'Câu ghép có cặp từ hô ứng: ' + b(h) + ' câu'], nvGiai(['p', 'c', 'h'])); }
  TVC.n1 = { 2: [nvNhom(['p', 'k']), cg_noi, nv_cham, cg_dem, cg_cn], 3: [nv_gop, cg_xep, cg_doan, cg_phan, nvNhom(['p', 'k'])] };
  TVC.n2 = { 2: [nv_noi, nv_ho, nv_cham2, nv_ve, nvNhom(['c', 'h'])], 3: [nv_xep, nv_sai, nv_gop, nv_dem, kt_ghep, nvNhom(['p', 'c', 'h'])] };
  TVC.ng = { 2: [cg_nhom, nv_noi, nv_ho, cg_cn, nvNhom(['p', 'k', 'c', 'h']), kt_ve], 3: [cg_doan, nv_dem, nv_sai, nv_gop, nv_xep, cg_nhieu] };

  /* ---------- 11. Liên kết câu ---------- */
  /* câu 1 | câu 2, từ ngữ liên kết mang nhãn /a */
  var LK_LAP = dongs(`
Mẹ mua cho em một chiếc cặp.|Chiếc_cặp/a có màu xanh dương.
Cây bàng đầu ngõ đã già.|Cây_bàng/a toả bóng mát cho cả xóm.
Đền Hùng nằm trên núi Nghĩa Lĩnh.|Đền_Hùng/a là nơi thờ các vị vua dựng nước.
Bà em có một khu vườn nhỏ.|Khu_vườn/a quanh năm xanh mát.
Con thuyền rời bến lúc bình minh.|Con_thuyền/a lướt êm trên mặt sông.
Lớp em nuôi một bể cá.|Bể_cá/a đặt ngay cạnh cửa sổ.
Cô giáo kể cho chúng em một câu chuyện.|Câu_chuyện/a nói về lòng dũng cảm.
Trên đỉnh đồi có một ngôi nhà gỗ.|Ngôi_nhà/a là trạm báo thời tiết.
Tiếng trống trường vang lên giòn giã.|Tiếng_trống/a báo hiệu một năm học mới.
Ông nội tặng em một cây sáo trúc.|Cây_sáo/a nhỏ nhắn, tiếng trong và ấm.`);
  var LK_NOI = dongs(`
Sân trường ngập nước sau trận mưa đêm.|Tuy_vậy/a, các bạn vẫn đến lớp đầy đủ.|t
Mùa hè, các vận động viên tập luyện rất chăm.|Vì_vậy/a, đội bơi giành được nhiều huy chương.|k
Bố đi làm từ sớm.|Sau_đó/a, mẹ đưa em đến trường.|g
Giữa trưa, cánh đồng nắng như đổ lửa.|Tuy_nhiên/a, các bác nông dân vẫn gặt lúa.|t
Rừng giúp giữ đất, giữ nước.|Ngoài_ra/a, rừng còn là nhà của muôn loài.|b
Em nhặt rau, vo gạo.|Cuối_cùng/a, em bắc nồi lên bếp.|g
Hải không ôn bài.|Kết_quả_là/a cậu không làm được bài kiểm tra.|k
Nhiều người nghĩ cá voi là một loài cá.|Thật_ra/a, cá voi là thú, nuôi con bằng sữa.|t
Đọc sách giúp em hiểu biết hơn.|Hơn_nữa/a, đọc sách còn làm em thấy vui.|b
Cả đội cùng góp ý cho tờ báo tường.|Nhờ_vậy/a, tờ báo đẹp hơn hẳn.|k
Em bày giấy màu ra bàn.|Tiếp_theo/a, em cắt từng cánh hoa.|g
Nước rất cần cho sự sống.|Thế_nhưng/a, nhiều dòng sông đang bị ô nhiễm.|t
Ra nắng, bạn nên đội mũ.|Bên_cạnh_đó/a, bạn cần uống đủ nước.|b
Rác thải nhựa rất khó phân huỷ.|Do_đó/a, chúng ta nên hạn chế dùng túi ni lông.|k`);
  var LK_QH = { t: 'ý trái ngược', k: 'ý chỉ kết quả', g: 'việc xảy ra tiếp theo', b: 'ý bổ sung thêm' };
  /* câu 1 | câu 2 | từ ngữ được thay | nhóm (để ghép không bị trùng) */
  var LK_THAY = dongs(`
Bé Na rất thích vẽ tranh.|Em/a thường mang theo hộp bút màu.|bé Na|1|tranh; hộp bút màu
Hoa là lớp trưởng lớp em.|Bạn_ấy/a rất chăm chỉ và vui tính.|Hoa|1|lớp em; em
Mẹ em là bác sĩ.|Người_phụ_nữ_nhỏ_bé_ấy/a đã cứu sống nhiều bệnh nhân.|mẹ em|1|em; nhiều bệnh nhân
Chú mèo mướp nằm trên bậc cửa.|Nó/a lim dim mắt sưởi nắng.|chú mèo mướp|2|bậc cửa; nắng
Sư tử là loài vật rất khoẻ.|Vị_chúa_tể_đồng_cỏ/a thường sống thành đàn.|sư tử|2|đồng cỏ; đàn thú
Những cánh én bay về.|Chúng/a báo hiệu mùa xuân đã đến.|những cánh én|3|mùa xuân; mọi người
Đàn kiến tha mồi về tổ.|Chúng/a nối đuôi nhau khiêng từng hạt cơm.|đàn kiến|3|tổ kiến; hạt cơm
Trường em nằm cạnh dòng sông.|Nơi_đây/a có rất nhiều cây xanh.|trường em|4|cây xanh; chúng em
Đà Lạt nổi tiếng với những vườn hoa.|Thành_phố_ngàn_hoa/a đón du khách quanh năm.|Đà Lạt|4|những vườn hoa; du khách
Hà Nội có nhiều hồ đẹp.|Thủ_đô/a còn có những hàng cây cổ thụ.|Hà Nội|4|hồ đẹp; hàng cây cổ thụ
Trần Quốc Tuấn là vị tướng tài thời Trần.|Ông/a là tác giả của “Hịch tướng sĩ”.|Trần Quốc Tuấn|5|nhà Trần; tướng sĩ
Nguyễn Ngọc Ký bị liệt hai tay từ nhỏ.|Thầy/a đã kiên trì tập viết bằng chân.|Nguyễn Ngọc Ký|5|hai tay; bàn chân`);
  /* đoạn có ba chỗ trống cho từ ngữ nối, theo đúng thứ tự */
  var LK_DOAN = [
    ['Muốn trồng cây đậu, (1) …, em ngâm hạt vào nước ấm. (2) …, em gieo hạt vào đất ẩm. (3) …, em tưới nước đều mỗi ngày và chờ cây lớn.', ['trước hết', 'Tiếp theo', 'Cuối cùng']], ['Hải rất mê bóng đá. (1) …, sức khoẻ của cậu không tốt. (2) …, ngày nào cậu cũng dậy sớm tập chạy. (3) …, cậu đã được vào đội bóng của trường.', ['Tuy nhiên', 'Vì thế', 'Một năm sau']],
    ['Cây xanh cho ta bóng mát. (1) …, cây còn làm sạch không khí. (2) …, nhiều cánh rừng đang bị chặt phá. (3) …, mỗi chúng ta cần trồng thêm cây.', ['Ngoài ra', 'Thế nhưng', 'Vì vậy']], ['Sáng nay trời nắng đẹp. (1) …, đến trưa mây đen kéo tới. (2) …, mưa trút xuống ào ào. (3) …, buổi dã ngoại phải hoãn lại.', ['Thế nhưng', 'Một lát sau', 'Vì thế']],
    ['Cả nhà cùng làm bánh trôi. (1) …, mẹ nhào bột. (2) …, em nặn từng viên tròn và bọc đường vào giữa. (3) …, bà thả bánh vào nồi nước sôi.', ['Đầu tiên', 'Sau đó', 'Cuối cùng']], ['Thư viện trường em có nhiều sách hay. (1) …, nơi đây còn mát mẻ và yên tĩnh. (2) …, giờ ra chơi nào cũng có đông bạn đến đọc. (3) …, vẫn còn vài bạn làm quăn mép sách.', ['Hơn nữa', 'Vì vậy', 'Tuy nhiên']],
    ['Tối qua, Lan quên ôn bài. (1) …, hôm nay bạn không làm được bài kiểm tra. (2) …, cô giáo không trách mắng. (3) …, cô còn dành giờ ra chơi để giảng lại cho Lan.', ['Kết quả là', 'Tuy nhiên', 'Hơn thế nữa']]];
  /* hai câu không có từ ngữ nào chung: dùng cho câu hỏi phân loại, để “nối”, “thay thế” không lẫn với “lặp” */
  function lkRieng(x) { var bo = /^(là|rất|có|các|đã|và|của|cho|ở|trên|những|một|với|được|thường)$/, T = function (c) { return sach(c).toLowerCase().replace(/[,.“”]/g, '').split(' ').filter(function (w) { return !bo.test(w); }); }, A = T(x[0]); return !T(x[1]).some(function (w) { return A.indexOf(w) >= 0; }); }
  var LK_NOI1 = LK_NOI.filter(lkRieng).filter(function (x) { return !/(^|[^a-zà-ỹ])cậu([^a-zà-ỹ]|$)/.test(sach(x[1])); }), LK_THAY1 = LK_THAY.filter(lkRieng);
  var LK_TEN = ['Lặp từ ngữ', 'Dùng từ ngữ nối', 'Thay thế từ ngữ'];
  function lkCap(x) { return x[0] + ' ' + sach(x[1]); }
  function lkDam(x) { return x[0] + ' ' + tokTV(x[1]).map(function (t) { return (t.g ? '<b>' + t.w + '</b>' : t.w) + t.p; }).join(' '); }
  function lkCham(L, de, giai) { var r = tui(L); return function () { var x = r(); return cham(de + eg('<small>Câu thứ nhất:</small> ' + x[0]), x[1], 'a', giai(x, tuNhan(x[1], 'a')[0]), 'lk' + x[0]); }; }
  var lk_lap = lkCham(LK_LAP, 'Hai câu đi liền nhau. Ở <b>câu thứ hai</b>, chạm vào <b>từ ngữ lặp lại</b> của câu thứ nhất:', function (x, w) { return 'Từ ngữ “' + nho1ten(w) + '” được lặp lại để nối ý hai câu với nhau. Đó là liên kết câu bằng cách lặp từ ngữ.'; });
  var lk_noiTu = lkCham(LK_NOI, 'Hai câu đi liền nhau. Ở <b>câu thứ hai</b>, chạm vào <b>từ ngữ nối</b> hai câu với nhau:', function (x, w) { return '“' + w + '” nối câu sau với câu trước, cho biết ' + LK_QH[x[2]] + '.'; });
  var lk_thay = lkCham(LK_THAY, 'Hai câu đi liền nhau. Ở <b>câu thứ hai</b>, chạm vào <b>từ ngữ thay thế</b> cho từ ngữ của câu thứ nhất:', function (x, w) { return '“' + w + '” thay cho “' + x[2] + '” ở câu trước, vừa nối ý hai câu vừa tránh lặp từ.'; });
  function lk_nhom() { return nhom('Hai câu trong mỗi ô liên kết với nhau bằng cách nào?', LK_TEN, lay(LK_LAP, 2).map(function (x) { return [lkCap(x), 0]; }).concat(lay(LK_NOI1, 2).map(function (x) { return [lkCap(x), 1]; }), lay(LK_THAY1, 2).map(function (x) { return [lkCap(x), 2]; })), 'Lặp từ ngữ: nhắc lại từ đã có ở câu trước. Dùng từ ngữ nối: tuy vậy, vì thế, sau đó, ngoài ra… Thay thế: dùng đại từ hoặc từ cùng nghĩa.'); }
  function lk_dien() { var L = ['t', 'k', 'g', 'b'].map(function (g) { return pick(LK_NOI.filter(function (x) { return x[2] === g; })); }); return noi('Nối mỗi cặp câu với <b>từ ngữ nối</b> điền vào chỗ trống:', L.map(function (x) { var w = tuNhan(x[1], 'a')[0]; return [x[0] + ' ' + sach(x[1]).replace(w, '…'), w]; }), L.map(function (x) { return '“' + tuNhan(x[1], 'a')[0] + '” cho biết ' + LK_QH[x[2]]; }).join('; ') + '.'); }
  function lk_loai() { var L = ['t', 'k', 'g', 'b'].map(function (g) { return [tuNhan(pick(LK_NOI.filter(function (x) { return x[2] === g; }))[1], 'a')[0], 'cho biết ' + LK_QH[g]]; }); return noi('Mỗi từ ngữ nối sau cho biết điều gì?', L, L.map(function (x) { return '“' + x[0] + '” ' + x[1]; }).join('; ') + '.'); }
  function lk_the() { var L = lay(['1', '2', '3', '4', '5'], 4).map(function (g) { return pick(LK_THAY.filter(function (x) { return x[3] === g; })); }); return noi('Nối mỗi cặp câu với <b>từ ngữ thay thế</b> điền vào chỗ trống:', L.map(function (x) { var w = tuNhan(x[1], 'a')[0]; return [x[0] + ' ' + sach(x[1]).replace(w, '…'), w]; }), L.map(function (x) { return '“' + tuNhan(x[1], 'a')[0] + '” thay cho “' + x[2] + '”'; }).join('; ') + '.'); }
  function lk_cho() { var x = pick(LK_THAY), W = x[4].split('; '); return chon('Từ in đậm thay cho từ ngữ nào?' + eg(lkDam(x)), x[2], W, '“' + tuNhan(x[1], 'a')[0] + '” nói về ' + x[2] + ' ở câu trước.', { l: 'sym' }); }
  var rLKd = tui(LK_DOAN);
  function lk_doan() { var x = rLKd(); return xep('Xếp ba từ ngữ nối theo thứ tự các chỗ trống (1), (2), (3):' + eg(x[0]), x[1], 'Con đọc câu trước và câu sau chỗ trống xem ý sau trái ngược, là kết quả, bổ sung hay xảy ra tiếp theo: ' + x[1].map(function (y, i) { return '(' + (i + 1) + ') ' + y; }).join(', ') + '.', { finish: function (a) { return a.map(function (y, i) { return '(' + (i + 1) + ') ' + y; }).join(', '); } }); }
  function lk_sai() {
    var A = lay(LK_NOI, 3), B = lay(LK_NOI.filter(function (x) { return (x[2] === 't' || x[2] === 'k') && A.indexOf(x) < 0; }), 2);
    return nhom('Từ ngữ nối hai câu dùng đúng hay sai?', ['Dùng đúng', 'Dùng sai'], A.map(function (x) { return [lkCap(x), 0]; }).concat(B.map(function (x) { var w = tuNhan(x[1], 'a')[0], m = x[2] === 't' ? 'Vì vậy,' : 'Tuy nhiên,'; return [x[0] + ' ' + sach(x[1]).replace(new RegExp('^' + w + ',?'), m), 1]; })), 'Câu sai sửa lại: ' + B.map(function (x) { return lkDam(x); }).join(' ') + ' Ý trái ngược dùng “tuy vậy, tuy nhiên”; ý kết quả dùng “vì vậy, nhờ vậy, do đó”.');
  }
  function lk_dem() { var a = rnd(1, 2), c = rnd(1, 2), d = rnd(1, 2), L = shuffle(lay(LK_LAP, a).concat(lay(LK_NOI1, c), lay(LK_THAY1, d))); return buoc('Điền số cặp câu theo cách liên kết:' + eg(L.map(function (x, i) { return (i + 1) + '. ' + lkCap(x); }).join('<br>')), ['Lặp từ ngữ: ' + b(a) + ' cặp', 'Dùng từ ngữ nối: ' + b(c) + ' cặp', 'Thay thế từ ngữ: ' + b(d) + ' cặp'], 'Từ ngữ liên kết được in đậm:<br>' + L.map(function (x, i) { return (i + 1) + '. ' + lkDam(x); }).join('<br>')); }
  function lkHop(k) { return function () {   /* câu nào viết tiếp được bằng cách đã cho: 0 lặp, 1 nối, 2 thay thế */
    var A = [LK_LAP, LK_NOI, LK_THAY][k], x = pick(A), W = lay(A.filter(function (y) { return y !== x && (k < 2 || y[3] !== x[3]); }), 2); return chon('Câu nào viết tiếp được câu sau bằng cách <b>' + LK_TEN[k].toLowerCase() + '</b>?' + eg(x[0]), sach(x[1]), W.map(function (y) { return sach(y[1]); }), 'Hai câu liên kết với nhau nhờ từ ngữ in đậm: ' + lkDam(x), { l: 'list' });
  }; }
  /* câu thứ nhất | hai câu tiếp theo nhắc lại cùng một từ ngữ (nhãn /a) */
  var LK_LAP3 = dongs(`
Nhà em có một giàn mướp.|Giàn_mướp/a phủ kín khoảng sân trước. Chiều chiều, ong bướm lại tìm đến giàn_mướp/a hút mật.
Làng em nằm bên một con sông.|Con_sông/a cho nước tưới và cá tôm. Những đêm hè, con_sông/a đưa gió mát vào từng nhà.
Chú Hai tặng em một chiếc la bàn.|Chiếc_la_bàn/a chỉ nhỏ bằng nắp chai. Nhờ chiếc_la_bàn/a, chuyến đi rừng không còn lo lạc.
Trường em mới có phòng đọc sách.|Phòng_đọc_sách/a nhìn ra vườn hoa. Giờ ra chơi, phòng_đọc_sách/a lúc nào cũng kín chỗ.
Trên bến có một con đò cũ.|Con_đò/a đã đưa bao người sang sông. Nay xây cầu rồi, con_đò/a nằm nghỉ bên gốc đa.
Ngày Tết, bà gói bánh chưng.|Bánh_chưng/a vuông vức, xanh màu lá. Cả họ ai cũng khen bánh_chưng/a dẻo và thơm.
Lớp em trồng một cây hoa sữa.|Cây_hoa_sữa/a mỗi ngày một xanh tốt. Thu về, cây_hoa_sữa/a toả hương khắp sân.
Trong viện bảo tàng có một chiếc trống đồng.|Chiếc_trống_đồng/a đã hơn hai nghìn năm tuổi. Trên mặt chiếc_trống_đồng/a khắc hình chim bay.
Bố em lái một chiếc xe cứu hoả.|Chiếc_xe_cứu_hoả/a màu đỏ, có thang rất dài. Nghe chuông báo, chiếc_xe_cứu_hoả/a lao đi ngay.
Cả xóm yêu quý cây đa đầu làng.|Cây_đa/a cao hơn mái đình. Dưới bóng cây_đa/a, trẻ con chơi đủ trò.`), rLap3 = tui(LK_LAP3);
  function lk_lap3() { var x = rLap3(), w = nho1(tuNhan(x[1], 'a')[0]); return cham('Ba câu đi liền nhau. Ở câu thứ hai và câu thứ ba, chạm vào <b>cả 2 chỗ lặp lại</b> từ ngữ của câu thứ nhất:' + eg('<small>Câu thứ nhất:</small> ' + x[0]), x[1], 'a', 'Từ ngữ “' + w + '” được nhắc lại ở cả hai câu sau, nhờ vậy ba câu cùng nói về một sự vật và gắn với nhau.', 'lk3' + x[0]); }
  function lk_nhomLap() { return nhom('Hai câu trong mỗi ô có liên kết với nhau bằng cách <b>lặp từ ngữ</b> không?', ['Có lặp từ ngữ', 'Không lặp từ ngữ'], lay(LK_LAP, 3).map(function (x) { return [lkCap(x), 0]; }).concat(lay(LK_NOI1, 1).map(function (x) { return [lkCap(x), 1]; }), lay(LK_THAY1, 2).map(function (x) { return [lkCap(x), 1]; })), 'Lặp từ ngữ nghĩa là câu sau nhắc lại đúng từ ngữ đã có ở câu trước, ví dụ: “một chiếc cặp”, “chiếc cặp”.'); }
  function lk_nhomNoi() { return nhom('Hai câu trong mỗi ô liên kết với nhau bằng cách nào?', LK_TEN.slice(0, 2), lay(LK_LAP, 3).map(function (x) { return [lkCap(x), 0]; }).concat(lay(LK_NOI1, 3).map(function (x) { return [lkCap(x), 1]; })), 'Lặp từ ngữ: nhắc lại từ đã có ở câu trước. Dùng từ ngữ nối: đầu câu sau có tuy vậy, vì thế, sau đó, ngoài ra…'); }
  function lkTiep(K) { return function () {   /* nối câu trước với câu viết tiếp được nó; K: số cặp lặp, nối, thay thế */
    var N = lay(['t', 'k', 'g', 'b'], K[1]).map(function (g) { return pick(LK_NOI.filter(function (x) { return x[2] === g; })); }), T = lay(['1', '2', '3', '4', '5'], K[2]).map(function (g) { return pick(LK_THAY.filter(function (x) { return x[3] === g; })); }), L = lay(LK_LAP, K[0]).concat(N, T);
    return noi('Nối mỗi câu với <b>câu viết tiếp</b> được nó:', L.map(function (x) { return [x[0], sach(x[1])]; }), 'Từ ngữ in đậm giúp hai câu gắn với nhau:<br>' + L.map(lkDam).join('<br>'));
  }; }
  TVC.l1 = { 2: [lk_lap, cg_noi, dt_lap, lkHop(0), dp_cham], 3: [lk_nhomLap, lk_lap3, dt_sua, dp_loi, lkTiep([4, 0, 0])] };
  TVC.l2 = { 2: [lk_noiTu, lk_dien, lk_loai, lkHop(1), kt_nghia], 3: [lk_doan, lk_sai, lk_nhomNoi, lkTiep([2, 2, 0]), kt_noi2] };
  TVC.l3 = { 2: [lk_thay, lk_the, lk_cho, dt_lap, lkHop(2)], 3: [lk_dem, lk_nhom, dt_sua, dt_thay2, lk_the] };
  TVC.lk = { 2: [lk_lap, lk_noiTu, lk_thay, lk_nhom, lk_dien], 3: [lk_doan, lk_dem, lk_sai, lk_the, lkTiep([1, 1, 2])] };

  /* ---------- 12. Viết hoa danh từ chung để thể hiện sự tôn trọng đặc biệt ---------- */
  /* nhãn: c đầu câu, r tên riêng, v tôn trọng (viết đúng sẵn, lúc hỏi thì đổi ra chữ thường) */
  var VH_CAU = ['Nhân_dân/c ta mãi nhớ ơn Người/v, vị lãnh tụ kính yêu của dân tộc.', 'Thiếu_nhi/c cả nước làm theo năm điều Bác/v dạy.', 'Các/c anh bộ đội đã ngã xuống vì Tổ_quốc/v.', 'Ngày/c 5 tháng 6 năm 1911, Người/v rời bến Nhà_Rồng/r ra đi tìm đường cứu nước.', 'Lá/c cờ Tổ_quốc/v tung bay trên đỉnh Lũng_Cú/r.',
    'Đôi/c dép cao su theo Bác/v đi khắp mọi miền đất nước.', 'Đời_đời/c nhớ ơn các anh hùng liệt sĩ đã ngã xuống vì Tổ_quốc/v.', 'Các/c cháu nhi đồng dâng lên Bác/v những bông hoa tươi thắm.', 'Ở/c Hà_Nội/r, Người/v sống trong một ngôi nhà sàn đơn sơ.', 'Chúng/c em chăm học để mai sau xây dựng Tổ_quốc/v.',
    'Bạn/c Lan/r đọc cho cả lớp nghe một bài thơ viết về Bác/v.', 'Người/c dân làng Sen/r kể rất nhiều chuyện về Bác/v.', 'Mùa/c thu năm 1945, tại Quảng_trường_Ba_Đình/r, Người/v đọc Tuyên_ngôn_Độc_lập/r.', 'Các/c chiến sĩ ở Trường_Sa/r ngày đêm canh giữ biển trời Tổ_quốc/v.'];
  var VH_LD = { c: 'chữ đầu câu', r: 'tên riêng', v: 'tỏ lòng tôn trọng đặc biệt' };
  var VH_PHAN = { 'người': ['Trên đường có rất đông ___.', 'Cô ấy là ___ tốt bụng.', 'Ba ___ cùng nâng chiếc thuyền.', 'Ông cụ là ___ trồng cây đa này.', 'Hai ___ bạn dắt tay nhau.'], 'Người': ['Bác Hồ đi xa, cả nước khóc thương ___.', 'Nhân dân ta mãi nhớ ơn ___, vị lãnh tụ kính yêu.', 'Trên lễ đài Ba Đình, ___ đọc Tuyên ngôn Độc lập.', 'Nhà sàn trong Phủ Chủ tịch là nơi ___ sống và làm việc.', 'Cả dân tộc làm theo lời dạy của ___ trước lúc đi xa.'],
    'bác': ['Em lễ phép chào ___ bảo vệ.', 'Nhà ___ Tư ở cuối ngõ.', 'Cháu hỏi thăm đường ___ lái đò.', 'Mẹ biếu ___ hàng xóm một nải chuối.'], 'Bác': ['Thiếu nhi cả nước nhớ ơn ___ Hồ.', 'Em thuộc năm điều ___ Hồ dạy.', 'Cả lớp xếp hàng vào Lăng viếng ___.', 'Trên tường lớp có treo ảnh ___ Hồ.'] };
  /* [câu viết đúng, các câu viết sai] */
  var VH_CHON = [
    ['Nhân dân ta đời đời nhớ ơn Người.', ['Nhân dân ta Đời Đời nhớ ơn người.', 'nhân dân ta đời đời nhớ ơn Người.']], ['Các anh hi sinh để bảo vệ Tổ quốc.', ['Các anh Hi Sinh để bảo vệ tổ quốc.', 'Các anh hi sinh để bảo vệ tổ Quốc.']], ['Thiếu nhi làm theo năm điều Bác Hồ dạy.', ['Thiếu nhi làm theo năm điều bác Hồ dạy.', 'Thiếu nhi làm theo Năm Điều bác hồ dạy.']], ['Lớp em vào Lăng viếng Bác.', ['Lớp em vào lăng viếng bác.', 'Lớp Em vào lăng Viếng Bác.']],
    ['Sông Hồng chảy qua Thủ đô Hà Nội.', ['Sông Hồng chảy qua Thủ đô Hà nội.', 'sông hồng chảy qua Thủ đô Hà Nội.']], ['Em học ở Trường Tiểu học Kim Đồng.', ['Em học ở trường tiểu học Kim đồng.', 'Em Học ở Trường Tiểu Học kim đồng.']], ['Đoàn xe chở hàng ra đảo Phú Quốc.', ['Đoàn xe chở hàng ra đảo Phú quốc.', 'Đoàn Xe chở hàng ra Đảo phú quốc.']]];
  function vhThuong(s, bo) { return tokTV(s).map(function (x) { return x.g && (!bo || bo.indexOf(x.g) >= 0) ? x.w.toLowerCase().replace(/ /g, '_') + '/' + x.g + x.p : x.w.replace(/ /g, '_') + x.p; }).join(' '); }
  function vhDong(s) { return tokTV(s).map(function (x) { return (x.g ? '<b>' + x.w + '</b>' : x.w) + x.p; }).join(' '); }
  function vhGiai(s) { return 'Viết đúng: ' + vhDong(s) + ' Lí do: ' + tokTV(s).filter(function (x) { return x.g; }).map(function (x) { return '“' + x.w + '” (' + VH_LD[x.g] + ')'; }).join(', ') + '.'; }
  var rVH = tui(VH_CAU), rVH2 = tui(VH_CAU.filter(function (s) { return tuNhan(s, 'v').length; })), rVHc = tui(VH_CHON);
  function vh_cham() { var s = rVH(), k = tokTV(s).filter(function (x) { return x.g; }).length; return cham('Câu sau chưa viết hoa. Chạm vào <b>' + k + ' chỗ</b> cần viết hoa:', vhThuong(s), 'crv', vhGiai(s), 'vh'); }
  function vh_cham2() { var s = rVH2(); return cham('Chỉ chạm vào từ cần viết hoa để <b>tỏ lòng tôn trọng đặc biệt</b>:', vhThuong(s, 'v'), 'v', vhGiai(s), 'vh2'); }
  function vh_nhom() {
    var I = [], co = {}, C = [0, 0, 0], K = ['c', 'r', 'v']; shuffle(VH_CAU).forEach(function (s) { var T = tokTV(s).filter(function (x) { return x.g && C[K.indexOf(x.g)] < 2 && !co[x.w]; }); if (!T.length || I.length >= 6) return; var t = T.slice().sort(function (x, y) { return C[K.indexOf(x.g)] - C[K.indexOf(y.g)]; })[0]; co[t.w] = 1; C[K.indexOf(t.g)]++; I.push([tokTV(s).map(function (x) { return (x === t || (x.w === t.w && x.g === t.g) ? '<b>' + x.w + '</b>' : x.w) + x.p; }).join(' '), K.indexOf(t.g)]); });
    return nhom('Vì sao từ in đậm được viết hoa?', ['Đứng đầu câu', 'Là tên riêng', 'Tỏ lòng tôn trọng'], I, 'Chữ đầu câu và tên riêng luôn viết hoa. Những từ như Bác, Người (chỉ Bác Hồ), Tổ quốc được viết hoa để tỏ lòng tôn trọng đặc biệt.', { itemHtml: true });
  }
  function vh_chon() { var x = rVHc(); return chon('Câu nào viết hoa <b>đúng</b>?', x[0], x[1], 'Viết đúng: <b>' + x[0] + '</b> Viết hoa chữ đầu câu, tên riêng và từ tỏ lòng tôn trọng đặc biệt, các từ khác viết thường.', { l: 'list' }); }
  function vh_phan() { var k = pick(['người', 'bác']), K = cl(k), I = lay(VH_PHAN[k], 3).map(function (x) { return [x.replace('___', '…'), 0]; }).concat(lay(VH_PHAN[K], 3).map(function (x) { return [x.replace('___', '…'), 1]; })); return nhom('Điền “' + k + '” hay “' + K + '” vào chỗ trống?', ['Viết thường: ' + k, 'Viết hoa: ' + K], I, 'Viết hoa “' + K + '” khi nói về Bác Hồ để tỏ lòng kính trọng. Nói về người khác thì viết thường.'); }
  function vh_vs() { var s = rVH(), T = tokTV(s).filter(function (x) { return x.g; }), t = pick(T); return thu('Vì sao từ <b>“' + t.w + '”</b> được viết hoa?' + eg(tokTV(s).map(function (x) { return (x === t || x.w === t.w ? '<b>' + x.w + '</b>' : x.w) + x.p; }).join(' ')), ['Vì đứng đầu câu', 'Vì là tên riêng', 'Vì tỏ lòng tôn trọng đặc biệt'], ['c', 'r', 'v'].indexOf(t.g), vhGiai(s), { l: 'list' }); }
  function vh_dem() { var s = rVH(), G = { c: 0, r: 0, v: 0 }; tokTV(s).forEach(function (x) { if (x.g) G[x.g]++; }); return buoc('Đếm số từ ngữ in đậm theo lí do viết hoa:' + eg(vhDong(s)), ['Đầu câu: ' + b(G.c), 'Tên riêng: ' + b(G.r), 'Tỏ lòng tôn trọng: ' + b(G.v)], vhGiai(s)); }
  TVC.vh = { 2: [vh_cham, vh_nhom, vh_chon, vh_phan, vh_vs], 3: [vh_cham2, vh_phan, vh_dem, vh_cham, vh_nhom] };

  /* ---------- 13. Viết tên người, tên địa lí nước ngoài ---------- */
  var NN_PA = ['Lép Tôn-xtôi', 'An-đéc-xen', 'Ê-đi-xơn', 'Ma-ri Quy-ri', 'Anh-xtanh', 'Bét-tô-ven', 'Ga-li-lê', 'Lu-i Pa-xtơ', 'Vích-to Huy-gô', 'Niu-tơn', 'Cri-xtốp Cô-lôm-bô', 'I-u-ri Ga-ga-rin', 'Mát-xcơ-va', 'Xa-ha-ra', 'Ô-xtrây-li-a', 'I-ta-li-a', 'Lốt Ăng-giơ-lét', 'Mê-hi-cô', 'A-ma-dôn', 'Phi-líp-pin', 'In-đô-nê-xi-a', 'Hi-ma-lay-a'];
  var NN_HV = ['Bắc Kinh', 'Thượng Hải', 'Luân Đôn', 'Nhật Bản', 'Hàn Quốc', 'Trung Quốc', 'Ấn Độ', 'Tây Ban Nha', 'Bồ Đào Nha', 'Thuỵ Sĩ', 'Hi Lạp', 'Ai Cập', 'Khổng Tử', 'Lý Bạch', 'Thành Cát Tư Hãn', 'Thích Ca Mâu Ni'];
  var NN_NGUOI = [['An-đéc-xen', 'nhà văn viết truyện “Nàng tiên cá”'], ['Ê-đi-xơn', 'nhà phát minh nổi tiếng với bóng đèn điện'], ['Ma-ri Quy-ri', 'nữ bác học hai lần nhận giải Nô-ben'], ['I-u-ri Ga-ga-rin', 'người đầu tiên bay vào vũ trụ'], ['Bét-tô-ven', 'nhạc sĩ thiên tài người Đức'], ['Lép Tôn-xtôi', 'đại văn hào nước Nga'], ['Cri-xtốp Cô-lôm-bô', 'nhà hàng hải vượt Đại Tây Dương đến châu Mĩ'], ['Lu-i Pa-xtơ', 'nhà khoa học tìm ra cách phòng bệnh dại'], ['Khổng Tử', 'người thầy nổi tiếng thời xưa của Trung Quốc'], ['Niu-tơn', 'nhà bác học tìm ra định luật vạn vật hấp dẫn']];
  var NN_DAT = [['Xa-ha-ra', 'sa mạc nóng lớn nhất thế giới'], ['A-ma-dôn', 'con sông lớn ở Nam Mĩ'], ['Pa-ri', 'thủ đô nước Pháp'], ['Mát-xcơ-va', 'thủ đô nước Nga'], ['Ô-xtrây-li-a', 'đất nước của loài chuột túi'], ['Luân Đôn', 'thủ đô nước Anh'], ['Ai Cập', 'đất nước của những kim tự tháp cổ'], ['Hi-ma-lay-a', 'dãy núi cao nhất thế giới'], ['Bắc Kinh', 'thủ đô nước Trung Quốc'], ['Nhật Bản', 'đất nước mặt trời mọc']];
  function nnSai(f) {   /* các cách viết sai hay gặp */
    var hoaHet = f.split(' ').map(function (w) { return w.split('-').map(cl).join('-'); }).join(' '), boGach = f.replace(/-/g, ' '), thuong = f.split(' ').map(function (w, i) { return i ? nho1(w) : w; }).join(' '), dinh = f.replace(/-/g, '');
    return uniq([hoaHet, boGach, thuong, dinh, f.toLowerCase()]).filter(function (x) { return x !== f; });
  }
  function nnSaiHV(f) { var T = f.split(' '); return uniq([T.map(function (w, i) { return i ? nho1(w) : w; }).join(' '), T.join('-'), T.map(function (w, i) { return i ? nho1(w) : w; }).join('-'), f.toLowerCase()]).filter(function (x) { return x !== f; }); }
  var rPA = tui(NN_PA), rPA2 = tui(NN_PA), NN_NHO = 'Tên phiên âm: viết hoa chữ cái đầu mỗi bộ phận, giữa các tiếng trong một bộ phận có gạch nối. Tên đọc theo âm Hán Việt: viết hoa như tên riêng Việt Nam.';
  function nn_viet() { var h = Math.random() < 0.3, f = h ? pick(NN_HV) : rPA(); return chon('Cách viết tên nước ngoài nào <b>đúng</b>?', f, (h ? nnSaiHV(f) : nnSai(f)).slice(0, 3), 'Viết đúng: <b>' + f + '</b>. ' + NN_NHO, { max: 4 }); }
  function nn_nhom() { return nhom('Tên nước ngoài nào viết theo kiểu nào?', ['Phiên âm, có gạch nối', 'Đọc theo âm Hán Việt'], lay(NN_PA, 3).map(function (x) { return [x, 0]; }).concat(lay(NN_HV, 3).map(function (x) { return [x, 1]; })), NN_NHO); }
  function nn_nguoi() { var L = lay(NN_NGUOI, 4); return noi('Nối tên người với điều làm nên tên tuổi của họ:', L, L.map(function (x) { return '<b>' + x[0] + '</b>: ' + x[1]; }).join('; ') + '.'); }
  function nn_dat() { var L = lay(NN_DAT, 4); return noi('Nối tên địa lí với lời giới thiệu:', L, L.map(function (x) { return '<b>' + x[0] + '</b>: ' + x[1]; }).join('; ') + '.'); }
  function nn_bp() { var L = shuffle(lay(NN_PA.filter(function (x) { return x.indexOf(' ') > 0; }), 1).concat(lay(NN_PA.filter(function (x) { return x.indexOf(' ') < 0; }), 1))); return buoc('Mỗi tên có mấy bộ phận, có mấy dấu gạch nối?', L.map(function (f) { return '<b>' + f + '</b>: ' + b(f.split(' ').length) + ' bộ phận, ' + b(f.split('-').length - 1) + ' gạch nối'; }), L.map(function (f) { return f + ' có ' + f.split(' ').length + ' bộ phận (' + f.split(' ').join(' và ') + '), ' + (f.split('-').length - 1) + ' dấu gạch nối'; }).join('; ') + '. Mỗi bộ phận viết hoa một chữ cái đầu.'); }
  function nn_cham() {
    var S1 = lay(NN_PA, 4), HV1 = lay(NN_HV, 1), hong = lay([0, 1, 2, 3, 4], 2), A = shuffle(S1.concat(HV1)), T = A.map(function (f, i) { return hong.indexOf(i) >= 0 ? pick((NN_HV.indexOf(f) >= 0 ? nnSaiHV(f) : nnSai(f)).slice(0, 3)) : f; });
    return { type: 'tap', prompt: 'Chạm vào <b>hai tên viết sai</b>:', tokens: T, correct: hong.slice().sort(), end: '\u200b', explain: 'Viết đúng: ' + hong.map(function (i) { return '<b>' + A[i] + '</b>'; }).join(', ') + '. ' + NN_NHO, key: 'nnc' + T.join('|') };
  }
  function nn_xep() { var f = rPA2(), P = f.split(' '), L = []; P.forEach(function (w) { var t = w.split('-'); t.forEach(function (x, i) { L.push(i < t.length - 1 ? x + '-' : x); }); }); if (L.length < 4) return nn_xep(); if (uniq(L).length < L.length) return nn_xep(); var y = NN_NGUOI.concat(NN_DAT, [['Vích-to Huy-gô', 'nhà văn Pháp viết “Những người khốn khổ”'], ['I-ta-li-a', 'đất nước có hình giống chiếc ủng'], ['Lốt Ăng-giơ-lét', 'thành phố lớn ở miền tây nước Mĩ'], ['In-đô-nê-xi-a', 'đất nước nhiều đảo ở Đông Nam Á']]).filter(function (z) { return z[0] === f; })[0]; return xep('Xếp các tiếng để viết đúng tên <b>' + y[1] + '</b>:', L, 'Viết đúng: <b>' + f + '</b>. Chữ cái đầu mỗi bộ phận viết hoa.', { finish: function (a) { return a.join(' ').replace(/- /g, '-'); }, big: 1 }); }
  function nn_cau() { var x = pick(NN_NGUOI.concat(NN_DAT)), f = x[0], hv = NN_HV.indexOf(f) >= 0; return chon('Câu nào viết tên nước ngoài <b>đúng</b>?', f + ' là ' + x[1] + '.', (hv ? nnSaiHV(f) : nnSai(f)).slice(0, 2).map(function (y) { return y + ' là ' + x[1] + '.'; }), 'Viết đúng: <b>' + f + '</b>. ' + NN_NHO, { l: 'list' }); }
  TVC.nn = { 2: [nn_viet, nn_nhom, nn_nguoi, nn_dat, nn_bp], 3: [nn_cham, nn_xep, nn_cau, nn_bp, nn_nguoi] };

  /* ---------- 14. Bài đọc mới theo chủ điểm (ứng dụng tự viết; chuyện lịch sử, khoa học đều đúng sự thật hoặc ghi rõ là chuyện kể) ----------
     B5(chủ điểm, tên bài, bài, {c: [[câu hỏi, đúng, [sai, sai], vì sao đúng]], ds: [[câu, 1 đúng | 0 sai]], tt: [việc theo thứ tự], n: [[a, b]]}) */
  var BAI5 = {};   /* chủ điểm → [mã bài] */
  function B5(u, ten, bai, o) { (BAI5[u] = BAI5[u] || []).push({ id: 'n' + u.slice(1) + (BAI5[u].length + 1), u: u, title: ten, text: bai.trim(), o: o }); }

  B5('u1', 'Ô ăn quan', `
Không cần mua đồ chơi, chỉ một mẩu gạch non và vài chục viên sỏi là lũ trẻ đã có trò ô ăn quan. Người chơi vẽ lên mặt sân một hình chữ nhật dài, chia thành mười ô vuông, hai đầu là hai ô quan hình bán nguyệt. Mỗi ô vuông đặt năm viên sỏi nhỏ gọi là dân. Mỗi ô quan đặt một viên đá to gọi là quan.
Đến lượt mình, người chơi bốc hết sỏi trong một ô rồi rải lần lượt, mỗi ô một viên. Rải xong mà gặp một ô trống thì được ăn số sỏi ở ô kế tiếp. Vì thế, người chơi giỏi không vội bốc ngay mà nhẩm tính xem viên cuối cùng sẽ rơi vào đâu.
Ván chơi kết thúc khi cả hai quan đã bị ăn. Ai được nhiều điểm hơn thì thắng, thường một quan tính bằng mười dân. Trò chơi giản dị ấy đã dạy bao thế hệ trẻ em Việt Nam biết tính toán và kiên nhẫn.`, {
    c: [['Vì sao người chơi giỏi không bốc sỏi ngay?', 'Vì họ nhẩm xem viên sỏi cuối cùng rơi vào đâu', ['Vì họ chờ bạn mình bốc sỏi trước một lượt', 'Vì họ đếm xem trên sân có bao nhiêu ô'], 'Bài viết: người chơi giỏi “nhẩm tính xem viên cuối cùng sẽ rơi vào đâu”.'], ['Trò chơi giúp người chơi rèn điều gì?', 'Tính toán và lòng kiên nhẫn', ['Sức khoẻ và sự dẻo dai', 'Cách vẽ hình cho thật đẹp'], 'Câu cuối bài nói trò chơi dạy trẻ em biết tính toán và kiên nhẫn.'], ['“Dân” trong trò chơi là gì?', 'Viên sỏi nhỏ đặt trong ô vuông', ['Viên đá to đặt ở hai đầu', 'Người đang chờ đến lượt chơi'], 'Mỗi ô vuông đặt năm viên sỏi nhỏ gọi là dân.']],
    ds: [['Bàn chơi có mười ô vuông và hai ô quan.', 1], ['Mỗi ô vuông đặt mười viên sỏi.', 0], ['Muốn chơi phải mua đồ chơi ở cửa hàng.', 0], ['Ván chơi kết thúc khi cả hai quan đã bị ăn.', 1], ['Một quan thường tính bằng mười dân.', 1]],
    tt: ['Vẽ bàn chơi lên mặt sân.', 'Đặt sỏi vào các ô.', 'Bốc sỏi ở một ô rồi rải lần lượt.', 'Tính điểm khi hai quan đã bị ăn.'], n: [['viên đá to', 'quan'], ['viên sỏi nhỏ', 'dân'], ['hình bán nguyệt', 'ô ở hai đầu bàn chơi'], ['mẩu gạch non', 'dùng để vẽ bàn chơi']] });
  B5('u1', 'Chiếc xe đạp của ông', `
Ngày em vào lớp Ba, ông dắt từ góc bếp ra chiếc xe đạp cũ bạc màu sơn. Đó là chiếc xe ông từng đạp đi dạy học suốt hai mươi năm. Ông lau từng chiếc nan hoa, tra dầu vào xích rồi hạ yên xuống thật thấp.
Chiều nào hai ông cháu cũng ra bãi cỏ sau đình. Ông giữ yên xe, vừa chạy theo vừa nhắc: “Mắt nhìn về phía trước, đừng nhìn xuống bánh xe!” Em ngã xước cả đầu gối, muốn bỏ cuộc. Ông không bế em dậy mà chỉ ngồi xuống cạnh, cười: “Hồi bằng cháu, ông ngã còn nhiều hơn.” Thế là em lại trèo lên xe.
Một buổi chiều, em đạp một mạch đến tận gốc đa. Quay lại, em thấy ông đứng tít phía xa, hai tay chắp sau lưng. Ông đã buông tay từ lúc nào mà em không biết.`, {
    c: [['Vì sao ông không bế em dậy khi em ngã?', 'Ông muốn em tự đứng lên và tập tiếp', ['Ông giận vì em làm hỏng chiếc xe', 'Ông mải lau xe nên không nhìn thấy'], 'Ông ngồi xuống cạnh, cười và động viên. Nhờ vậy em lại trèo lên xe.'], ['Câu cuối bài cho em hiểu điều gì?', 'Bạn nhỏ đã tự đi được xe mà không cần ông giữ', ['Ông mệt quá nên đã bỏ về nhà trước bạn nhỏ', 'Bạn nhỏ đạp chậm quá nên ông không đuổi theo'], 'Ông buông tay mà xe vẫn chạy nghĩa là bạn nhỏ đã tự đi được.'], ['Ông làm gì để chiếc xe vừa với bạn nhỏ?', 'Hạ yên xe xuống thật thấp', ['Sơn lại xe màu thật tươi', 'Thay hai bánh xe nhỏ hơn'], 'Đoạn đầu: ông lau xe, tra dầu rồi hạ yên xuống thật thấp.']],
    ds: [['Chiếc xe từng theo ông đi dạy học.', 1], ['Hai ông cháu tập xe ở bãi cỏ sau đình.', 1], ['Bạn nhỏ tập một lần là đi được ngay.', 0], ['Ông dặn bạn nhỏ nhìn xuống bánh xe.', 0], ['Bạn nhỏ đạp một mạch đến gốc đa.', 1]],
    tt: ['Ông lau xe, tra dầu, hạ yên.', 'Ông giữ yên xe, chạy theo bạn nhỏ.', 'Bạn nhỏ ngã, muốn bỏ cuộc.', 'Bạn nhỏ tự đạp đến tận gốc đa.'] });
  B5('u1', 'Ngôi nhà trên cây', `
Mùa hè năm ấy, bố giúp anh em Tí dựng một ngôi nhà nhỏ trên cây xoài. Sàn nhà ghép bằng những tấm ván cũ, mái lợp lá cọ, thang là sợi dây thừng thắt nút. Tí dán lên cửa một tờ giấy: “Cấm người lạ!”
Mấy hôm đầu, Tí thích lắm. Cậu ngồi trên cao đọc truyện, ăn xoài, nhìn lũ bạn đá cầu dưới sân. Nhưng rồi truyện cũng đọc hết, xoài cũng chẳng còn ngon. Tiếng cười bên dưới cứ vọng lên làm cậu sốt ruột.
Sáng hôm sau, lũ trẻ thấy tờ giấy trên cửa đã được thay bằng dòng chữ mới: “Mời vào! Nhớ mang theo một câu chuyện.” Từ đó, chiều nào ngôi nhà nhỏ cũng chật ních người. Chỗ ngồi hẹp hơn trước, xoài chia mỗi bạn một miếng, vậy mà Tí thấy chưa bao giờ ngôi nhà của mình rộng đến thế.`, {
    c: [['Vì sao Tí thấy ngôi nhà “chưa bao giờ rộng đến thế”?', 'Vì trong nhà có bạn bè và niềm vui', ['Vì bố đã đóng thêm sàn nhà mới', 'Vì các bạn đã ra về hết cả rồi'], 'Chỗ ngồi thật ra hẹp hơn, nhưng có bạn bè nên Tí thấy vui, thấy rộng trong lòng.'], ['Điều gì làm Tí sốt ruột khi ngồi một mình?', 'Tiếng cười của các bạn dưới sân', ['Tiếng bố gọi về nhà ăn cơm', 'Tiếng mưa rơi trên mái lá cọ'], 'Đoạn hai: “Tiếng cười bên dưới cứ vọng lên làm cậu sốt ruột.”'], ['Dòng chữ mới trên cửa cho thấy Tí đã thay đổi thế nào?', 'Biết mở lòng, chia sẻ với bạn', ['Biết giữ đồ chơi cẩn thận hơn', 'Biết sợ người lạ vào nhà mình'], 'Từ “Cấm người lạ!” đến “Mời vào!”: Tí không giữ ngôi nhà cho riêng mình nữa.']],
    ds: [['Ngôi nhà được dựng trên cây xoài.', 1], ['Thang lên nhà làm bằng tre.', 0], ['Lúc đầu, Tí không cho người khác vào nhà.', 1], ['Các bạn phải mang xoài đến mới được vào.', 0], ['Về sau, chiều nào nhà cũng đông bạn.', 1]],
    tt: ['Bố và anh em Tí dựng nhà trên cây.', 'Tí dán tờ giấy “Cấm người lạ!”.', 'Tí thấy buồn khi chỉ có một mình.', 'Tí viết dòng chữ mời các bạn vào.'], n: [['sàn nhà', 'ghép bằng ván cũ'], ['mái nhà', 'lợp lá cọ'], ['thang', 'sợi dây thừng thắt nút'], ['cửa', 'dán một tờ giấy']] });

  B5('u2', 'Rừng đước Cà Mau', `
Ở nơi tận cùng phía nam đất nước, đất và biển gặp nhau dưới tán rừng đước. Cây đước có bộ rễ thật lạ. Từ thân cây, hàng chục chiếc rễ cong cong cắm xuống bùn như những chiếc nơm úp cá. Nhờ vậy, cây đứng vững trước sóng to gió lớn.
Trái đước dài như chiếc đũa, nảy mầm ngay khi còn ở trên cành. Đến lúc già, trái rụng xuống, cắm thẳng vào bùn và mọc thành cây non. Cứ thế, rừng đước lấn dần ra biển.
Khi thuỷ triều rút, phù sa bị giữ lại giữa đám rễ, đất bồi cao thêm mỗi năm. Dưới gốc đước, tôm, cua, cá tìm về trú ngụ và sinh sôi. Người dân nơi đây coi rừng là bức tường xanh che chở xóm làng. Mất rừng, sóng sẽ cuốn trôi cả đất lẫn nhà.`, {
    c: [['Vì sao cây đước đứng vững trước sóng gió?', 'Vì có nhiều rễ cong cắm xuống bùn', ['Vì có thân cây rất to và nặng', 'Vì mọc ở nơi không có gió bão'], 'Hàng chục chiếc rễ cắm xuống bùn như chiếc nơm giữ cho cây đứng vững.'], ['Vì sao người dân coi rừng đước là “bức tường xanh”?', 'Vì rừng chắn sóng, giữ đất cho xóm làng', ['Vì cây mọc thẳng hàng như xây tường', 'Vì rừng không cho người lạ vào làng'], 'Mất rừng, sóng sẽ cuốn trôi cả đất lẫn nhà. Rừng che chở cho xóm làng.'], ['Trái đước có điều gì đặc biệt?', 'Nảy mầm ngay khi còn trên cành', ['Nở hoa ngay sau khi rụng xuống', 'Trôi ra khơi xa rồi mới nảy mầm'], 'Đoạn hai nói trái đước nảy mầm ngay khi còn ở trên cành.']],
    ds: [['Rễ đước cong cong như chiếc nơm úp cá.', 1], ['Trái đước tròn như quả cam.', 0], ['Rừng đước giúp đất bồi cao thêm.', 1], ['Tôm, cua, cá không sống được dưới gốc đước.', 0], ['Mất rừng, sóng có thể cuốn trôi đất và nhà.', 1]],
    tt: ['Trái đước nảy mầm trên cành.', 'Trái già rụng xuống, cắm vào bùn.', 'Cây đước non mọc lên.', 'Rừng đước lấn dần ra biển.'], n: [['rễ đước', 'như chiếc nơm úp cá'], ['trái đước', 'như chiếc đũa'], ['rừng đước', 'như bức tường xanh']] });
  B5('u2', 'Đêm rùa biển lên bờ', `
Mười giờ đêm, cả nhóm nín thở nằm trên bãi cát Côn Đảo. Chú kiểm lâm ra hiệu: không đèn pin, không nói to. Ngoài mép nước, một khối đen to như cái nong đang chậm chạp bò lên. Rùa mẹ!
Nó dừng lại dưới rặng cây, dùng hai chân sau bới cát. Cái hố sâu dần. Rồi từng quả trứng trắng, tròn như quả bóng bàn rơi xuống. Cô bé Vy thấy mắt rùa rơm rớm nước, khẽ hỏi: “Nó đau hả chú?” Chú kiểm lâm lắc đầu: “Đó là cách rùa thải bớt muối biển đấy cháu.”
Đẻ xong, rùa lấp cát thật kĩ rồi mệt mỏi bò về phía sóng. Các chú kiểm lâm nhẹ nhàng chuyển ổ trứng về khu ấp có hàng rào bảo vệ. Khoảng hai tháng nữa, những chú rùa con sẽ chui lên khỏi cát và được thả về biển.`, {
    c: [['Vì sao chú kiểm lâm dặn không bật đèn, không nói to?', 'Để rùa mẹ không sợ mà bỏ đi', ['Để tiết kiệm pin cho cả nhóm', 'Để người trên đảo ngủ ngon'], 'Rùa mẹ rất nhát. Ánh đèn và tiếng ồn làm rùa sợ, không lên đẻ trứng.'], ['Vì sao mắt rùa rơm rớm nước?', 'Vì rùa đang thải bớt muối biển', ['Vì rùa bị đau khi đẻ trứng', 'Vì cát biển bay vào mắt rùa'], 'Chú kiểm lâm giải thích: đó là cách rùa thải bớt muối biển.'], ['Các chú kiểm lâm chuyển ổ trứng đi để làm gì?', 'Để trứng được an toàn đến khi nở', ['Để đem trứng về cho khách xem', 'Để cân xem trứng nặng bao nhiêu'], 'Khu ấp có hàng rào bảo vệ nên trứng không bị phá.']],
    ds: [['Rùa mẹ đào hố bằng hai chân sau.', 1], ['Trứng rùa dài như trứng ngỗng.', 0], ['Rùa mẹ ở lại trông trứng cho đến khi nở.', 0], ['Khoảng hai tháng sau, rùa con sẽ ra đời.', 1], ['Câu chuyện xảy ra ở Côn Đảo.', 1]],
    tt: ['Rùa mẹ bò lên bãi cát.', 'Rùa bới cát thành hố rồi đẻ trứng.', 'Rùa lấp cát, bò về phía sóng.', 'Các chú kiểm lâm chuyển trứng về khu ấp.'] });
  B5('u2', 'Thác nước sau cơn mưa', `
Cơn mưa đầu mùa vừa dứt, chúng tôi leo lên con dốc dẫn đến thác. Từ xa đã nghe tiếng nước ầm ầm như trăm chiếc trống cùng vang. Qua khúc quanh cuối cùng, con thác hiện ra, trắng xoá, cao bằng toà nhà năm tầng.
Nước từ đỉnh núi lao xuống, gặp những tảng đá thì vỡ tung thành muôn hạt nhỏ li ti. Bụi nước bay mù mịt, đậu lên tóc, lên má mát rượi. Nắng vừa ló ra, một chiếc cầu vồng nhỏ hiện lên ngay trước mắt, một đầu chạm vào khóm dương xỉ, một đầu chìm trong bọt nước.
Dưới chân thác, dòng nước bỗng hiền hẳn lại. Nó chảy thong thả qua những viên cuội tròn, trong đến mức nhìn rõ từng chú cá nhỏ. Tôi vốc một vụm nước, thầm nghĩ: con thác giống hệt cô em út nhà tôi, vừa mới ào ào đấy mà đã dịu dàng ngay được.`, {
    c: [['Vì sao tác giả so sánh con thác với cô em út?', 'Vì lúc thì ào ào, lúc thì dịu dàng', ['Vì cả hai đều nhỏ nhắn, xinh xắn', 'Vì cô em út rất thích nghịch nước'], 'Thác đổ thì ào ào, xuống đến chân thác lại hiền hẳn, giống tính cô em út.'], ['Tiếng thác được so sánh với gì?', 'Trăm chiếc trống cùng vang', ['Đoàn tàu chạy trong đêm', 'Tiếng sấm nổ đầu mùa'], 'Đoạn đầu: “tiếng nước ầm ầm như trăm chiếc trống cùng vang”.'], ['Cầu vồng hiện ra nhờ điều gì?', 'Nắng chiếu qua làn bụi nước', ['Lá dương xỉ in bóng xuống nước', 'Đàn cá bơi làm nước lấp lánh'], 'Bụi nước bay mù mịt, nắng vừa ló ra thì cầu vồng hiện lên.']],
    ds: [['Tác giả đến thác khi trời vừa tạnh mưa.', 1], ['Dưới chân thác, nước chảy rất dữ dội.', 0], ['Nước trong đến mức nhìn rõ cá.', 1], ['Con thác cao bằng toà nhà hai tầng.', 0], ['Bụi nước làm tác giả thấy mát rượi.', 1]],
    tt: ['Nghe tiếng thác từ xa.', 'Nhìn thấy con thác trắng xoá.', 'Cầu vồng hiện ra trước mắt.', 'Vốc nước dưới chân thác.'], n: [['tiếng thác', 'ầm ầm'], ['dòng thác', 'trắng xoá'], ['bụi nước', 'li ti, mát rượi'], ['nước dưới chân thác', 'trong, chảy thong thả']] });

  B5('u3', 'Cuốn vở nháp', `
Linh rất sợ làm sai. Mỗi lần tính nhầm, em lại xé trang vở, vo tròn rồi giấu vào ngăn bàn. Cuối tuần, cô giáo xuống kiểm tra chỗ ngồi và bắt gặp cả đống giấy vo.
Cô không nói gì, chỉ mở ngăn kéo lấy ra một cuốn vở cũ, giấy đã ngả vàng. “Vở nháp của cô hồi lớp Năm đấy,” cô bảo. Linh lật từng trang. Trang nào cũng đầy vết gạch xoá, bên cạnh mỗi chỗ sai là một dòng chữ nhỏ: “Quên nhớ 1”, “Đọc thiếu đề”, “Lần sau vẽ hình trước”.
“Chỗ sai là nơi mình học được nhiều nhất,” cô nói, “vứt nó đi thì tiếc lắm.” Tối ấy, Linh mở cuốn vở mới, ghi ở trang đầu: “Vở những lỗi sai của tôi.” Đến cuối năm, cuốn vở gần kín chữ, còn số lỗi trong bài kiểm tra của Linh thì ít dần đi.`, {
    c: [['Vì sao cô giáo cho Linh xem cuốn vở cũ?', 'Để Linh hiểu rằng lỗi sai giúp mình học tốt hơn', ['Để Linh thấy hồi nhỏ cô viết chữ rất đẹp', 'Để Linh chép lại bài giải của cô cho nhanh'], 'Cô nói: “Chỗ sai là nơi mình học được nhiều nhất.”'], ['Bên cạnh mỗi chỗ sai, cô giáo ngày bé ghi gì?', 'Vì sao sai, lần sau cần nhớ gì', ['Điểm số của bài làm hôm đó', 'Tên người bạn đã chỉ lỗi cho cô'], 'Những dòng như “Quên nhớ 1”, “Lần sau vẽ hình trước” là lí do sai và điều cần nhớ.'], ['Nhờ ghi lại lỗi sai, Linh được gì?', 'Bài kiểm tra ít lỗi dần', ['Không phải làm bài tập nữa', 'Được cô tặng cuốn vở cũ'], 'Câu cuối: số lỗi trong bài kiểm tra của Linh ít dần đi.']],
    ds: [['Lúc đầu, Linh giấu những trang làm sai.', 1], ['Cô giáo trách phạt Linh trước lớp.', 0], ['Cuốn vở cũ là vở nháp của cô hồi lớp Năm.', 1], ['Linh đặt tên cho cuốn vở mới.', 1], ['Cuối năm, cuốn vở của Linh vẫn trắng tinh.', 0]],
    tt: ['Linh xé những trang làm sai.', 'Cô giáo bắt gặp đống giấy vo.', 'Linh xem cuốn vở nháp của cô.', 'Linh lập cuốn vở ghi lỗi sai.'] });
  B5('u3', 'Ngọn đèn đom đóm', `
Thuở nhỏ, Mạc Đĩnh Chi nhà rất nghèo. Mẹ con cậu sống bằng nghề đốn củi. Chuyện kể rằng, không có tiền đến lớp, cậu thường gánh củi qua trường rồi đứng ngoài cửa nghe giảng. Thấy cậu bé sáng dạ, thầy đồ cho vào học.
Ban ngày phải giúp mẹ, Đĩnh Chi chỉ có buổi tối để đọc sách. Nhà không có dầu thắp đèn, cậu bắt đom đóm bỏ vào vỏ trứng mỏng, lấy ánh sáng xanh lập loè ấy mà học. Hôm nào không có đom đóm, cậu đốt lá khô, học đến khi lửa tàn.
Năm 1304, Mạc Đĩnh Chi thi đỗ Trạng nguyên. Về sau, ông làm quan rất thanh liêm, hai lần đi sứ phương Bắc và được nể phục vì tài ứng đối. Người đời còn kể mãi chuyện ngọn đèn đom đóm của cậu bé nghèo ham học.`, {
    c: [['Vì sao Mạc Đĩnh Chi phải học vào buổi tối?', 'Vì ban ngày cậu phải giúp mẹ kiếm sống', ['Vì buổi tối thầy đồ mới mở lớp dạy', 'Vì cậu thích đi bắt đom đóm ban đêm'], 'Ban ngày cậu đốn củi giúp mẹ nên chỉ có buổi tối để đọc sách.'], ['Câu chuyện ca ngợi điều gì ở Mạc Đĩnh Chi?', 'Tinh thần ham học, vượt khó', ['Tài đốn củi nhanh và giỏi', 'Lòng yêu thương các loài vật'], 'Nhà nghèo, không có đèn, cậu vẫn tìm cách học bằng ánh sáng đom đóm.'], ['Nhờ đâu cậu được thầy đồ cho vào học?', 'Nhờ sáng dạ, chăm nghe giảng', ['Nhờ mang củi đến biếu thầy', 'Nhờ mẹ đến xin thầy nhiều lần'], 'Thầy đồ thấy cậu bé đứng ngoài cửa mà sáng dạ nên cho vào học.']],
    ds: [['Mẹ con Mạc Đĩnh Chi sống bằng nghề đốn củi.', 1], ['Cậu dùng ánh sáng đom đóm để đọc sách.', 1], ['Hôm không có đom đóm, cậu nghỉ học.', 0], ['Mạc Đĩnh Chi đỗ Trạng nguyên năm 1304.', 1], ['Sau này, ông làm nghề buôn bán.', 0]],
    tt: ['Đứng ngoài cửa nghe thầy giảng.', 'Được thầy đồ cho vào học.', 'Đọc sách bằng ánh sáng đom đóm.', 'Thi đỗ Trạng nguyên.'], n: [['đom đóm trong vỏ trứng', 'thay cho đèn dầu'], ['lá khô', 'đốt lên để học'], ['đốn củi', 'nghề của hai mẹ con'], ['đi sứ', 'việc của ông khi làm quan']] });
  B5('u3', 'Làm sao để nhớ lâu?', `
Bạn vừa học thuộc mười từ mới, nhưng sáng hôm sau chỉ còn nhớ vài từ? Đừng buồn, trí nhớ của ai cũng vậy. Điều mới học rất dễ quên nếu không được nhắc lại.
Cách thứ nhất là ôn nhiều lần, mỗi lần một ít. Học hôm nay, ngày mai ôn lại, ba ngày sau ôn thêm, rồi một tuần sau xem lại lần nữa. Mỗi lần ôn chỉ cần năm, mười phút.
Cách thứ hai là tự hỏi mình. Gấp sách lại, thử nói ra hay viết ra điều vừa học. Chỗ nào không nhớ thì mở sách xem lại đúng chỗ ấy. Đọc đi đọc lại cả trang nghe có vẻ chăm chỉ nhưng không hiệu quả bằng.
Cách thứ ba rất dễ chịu: ngủ đủ giấc. Khi ta ngủ, bộ não sắp xếp lại những điều đã học trong ngày. Vì thế, thức khuya học dồn trước hôm kiểm tra thường chẳng được bao nhiêu.`, {
    c: [['Vì sao thức khuya học dồn thường không hiệu quả?', 'Vì não cần giấc ngủ để sắp xếp điều đã học', ['Vì ban đêm không có ai giảng bài cho mình', 'Vì sách vở rất khó đọc dưới ánh đèn'], 'Khi ta ngủ, bộ não sắp xếp lại những điều đã học trong ngày.'], ['Theo bài, đọc xong một trang nên làm gì?', 'Gấp sách lại, tự nói ra điều vừa học', ['Đọc lại cả trang thêm nhiều lần nữa', 'Chép lại toàn bộ trang sách vào vở'], 'Cách thứ hai: gấp sách lại, thử nói ra hay viết ra điều vừa học.'], ['Bài đọc viết ra để làm gì?', 'Chỉ cách học giúp nhớ lâu', ['Kể chuyện một bạn hay quên', 'Tả một buổi tối học bài'], 'Cả bài nêu ba cách để nhớ lâu hơn.']],
    ds: [['Điều mới học rất dễ quên nếu không ôn lại.', 1], ['Mỗi lần ôn cần ít nhất hai tiếng.', 0], ['Nên ôn nhiều lần, mỗi lần một ít.', 1], ['Đọc đi đọc lại là cách nhớ tốt nhất.', 0], ['Ngủ đủ giấc giúp nhớ lâu hơn.', 1]],
    tt: ['Học mười từ mới.', 'Ngày hôm sau ôn lại.', 'Ba ngày sau ôn thêm.', 'Một tuần sau xem lại lần nữa.'], n: [['Cách thứ nhất', 'ôn nhiều lần, mỗi lần một ít'], ['Cách thứ hai', 'gấp sách, tự hỏi mình'], ['Cách thứ ba', 'ngủ đủ giấc']] });

  B5('u4', 'Sân khấu trên mặt ao', `
Sân khấu của rối nước là một mặt ao. Không có diễn viên nào đứng trên đó, chỉ thấy chú Tễu má hồng, bụng phệ từ sau bức mành tre lướt ra, cất giọng chào bà con. Rồi trâu đi cày, vịt lội ao, rồng phun nước, tất cả đều linh hoạt như thật.
Những con rối ấy thường được đẽo từ gỗ sung, một loại gỗ nhẹ, nổi trên mặt nước. Thợ làng gọt, đục, phủ sơn nhiều lớp để rối bền và không thấm nước.
Điều thú vị nằm ở phía sau bức mành. Ở đó, các nghệ nhân ngâm mình trong nước, điều khiển con rối bằng những cây sào dài và sợi dây giấu dưới mặt ao. Người xem không nhìn thấy họ, chỉ thấy con rối. Đến cuối buổi, khi mành được vén lên, các nghệ nhân bước ra cúi chào, quần áo ướt đẫm, nụ cười tươi rói. Bấy giờ, khán giả mới vỡ lẽ và vỗ tay mãi không thôi.`, {
    c: [['Vì sao con rối thường làm bằng gỗ sung?', 'Vì gỗ sung nhẹ, nổi trên mặt nước', ['Vì gỗ sung cứng, không bao giờ gãy', 'Vì gỗ sung có sẵn màu hồng đẹp'], 'Gỗ sung là “một loại gỗ nhẹ, nổi trên mặt nước”.'], ['Vì sao cuối buổi diễn khán giả mới “vỡ lẽ”?', 'Vì lúc ấy họ mới thấy người điều khiển rối', ['Vì lúc ấy họ mới biết con rối làm bằng gỗ', 'Vì lúc ấy chú Tễu mới cất tiếng chào'], 'Suốt buổi diễn, nghệ nhân ở sau bức mành nên không ai nhìn thấy.'], ['Nghệ nhân rối nước vất vả ở chỗ nào?', 'Phải ngâm mình trong nước khi diễn', ['Phải đứng ngay trên mặt ao khi diễn', 'Phải vừa diễn vừa đẽo thêm con rối'], 'Các nghệ nhân ngâm mình trong nước, quần áo ướt đẫm.']],
    ds: [['Sân khấu của rối nước là mặt ao.', 1], ['Con rối được phủ sơn để không thấm nước.', 1], ['Nghệ nhân điều khiển rối bằng sào và dây.', 1], ['Khán giả nhìn thấy nghệ nhân suốt buổi diễn.', 0], ['Chú Tễu chỉ ra sân khấu lúc cuối buổi.', 0]],
    tt: ['Chú Tễu lướt ra chào bà con.', 'Trâu đi cày, rồng phun nước.', 'Bức mành được vén lên.', 'Các nghệ nhân bước ra cúi chào.'], n: [['chú Tễu', 'má hồng, bụng phệ'], ['con rối', 'đẽo từ gỗ sung'], ['nghệ nhân', 'ngâm mình trong nước'], ['cây sào', 'giấu dưới mặt ao']] });
  B5('u4', 'Cây đàn của chú Tư', `
Chú Tư mù từ năm lên bảy. Cây đàn bầu là quà ông nội để lại cho chú. Đàn chỉ có một dây, vậy mà khi ngón tay chú chạm vào, nó biết kể chuyện con đò, chuyện cơn mưa, cả tiếng ru trưa hè.
Tôi hỏi chú: “Không nhìn thấy, sao chú biết gảy vào chỗ nào?” Chú cười, cầm tay tôi đặt lên dây đàn: “Nhắm mắt lại đi cháu.” Tôi nhắm mắt. Lạ chưa! Tôi bỗng nghe rõ hơn: tiếng dây rung nhè nhẹ, tiếng gió lùa qua cửa sổ, cả nhịp thở của chú.
Từ hôm ấy, chiều nào tôi cũng sang học đàn. Ngón tay tôi phồng rộp, tiếng đàn thì ngượng nghịu như em bé tập nói. Ba tháng sau, lần đầu tiên tôi đàn trọn một bài dân ca. Chú Tư ngồi lặng đi một lúc rồi khẽ nói: “Chú vừa nhìn thấy cánh đồng làng mình đấy.”`, {
    c: [['Câu nói cuối bài của chú Tư có nghĩa là gì?', 'Tiếng đàn hay, làm chú như thấy cảnh quê', ['Mắt chú đã khỏi, chú nhìn được mọi vật', 'Chú vừa được dẫn ra thăm cánh đồng'], 'Chú không nhìn được bằng mắt. Tiếng đàn gợi cánh đồng làng hiện lên trong lòng chú.'], ['Chú Tư bảo bạn nhỏ nhắm mắt để làm gì?', 'Để lắng nghe được nhiều hơn', ['Để nghỉ cho đỡ mỏi mắt', 'Để đoán tên bài hát'], 'Nhắm mắt lại, bạn nhỏ nghe rõ tiếng dây rung, tiếng gió, cả nhịp thở của chú.'], ['Tiếng đàn lúc mới học được so sánh với gì?', 'Em bé tập nói', ['Con đò qua sông', 'Cơn mưa mùa hạ'], 'Đoạn cuối: tiếng đàn “ngượng nghịu như em bé tập nói”.']],
    ds: [['Đàn bầu chỉ có một dây.', 1], ['Chú Tư tự làm ra cây đàn bầu.', 0], ['Bạn nhỏ học đàn rất dễ dàng.', 0], ['Sau ba tháng, bạn nhỏ đàn trọn một bài dân ca.', 1], ['Khi nhắm mắt, bạn nhỏ nghe rõ hơn.', 1]],
    tt: ['Chú Tư đặt tay bạn nhỏ lên dây đàn.', 'Bạn nhỏ nhắm mắt, nghe được nhiều âm thanh.', 'Chiều nào bạn nhỏ cũng sang học đàn.', 'Bạn nhỏ đàn trọn một bài dân ca.'] });
  B5('u4', 'Từ hòn đất đến chiếc bình', `
Ở làng gốm, hòn đất sét phải đi một chặng đường dài mới thành chiếc bình. Đầu tiên, người thợ ngâm đất, lọc hết sạn rồi nhào cho thật dẻo. Sau đó, đất được đặt lên bàn xoay. Bàn xoay quay tròn, đôi tay người thợ vuốt nhẹ, khối đất cứ cao dần lên, thắt cổ, phình bụng như có phép lạ.
Bình mộc được phơi khô trong bóng râm, vì nắng gắt sẽ làm đất nứt. Khi bình đã khô, người thợ vẽ lên đó cành đào, con cá, chú bé chăn trâu rồi nhúng bình vào nước men.
Cuối cùng là việc nung. Lò phải nóng hơn một nghìn độ, lửa cháy đều suốt nhiều giờ. Non lửa, men không trong. Già lửa, bình sẽ méo. Vì vậy, mẻ gốm nào ra lò người thợ cũng hồi hộp. Cầm chiếc bình mát lạnh trên tay, mấy ai biết nó từng đi qua bao nhiêu lửa nóng.`, {
    c: [['Vì sao bình mộc phải phơi trong bóng râm?', 'Vì nắng gắt làm đất bị nứt', ['Vì nắng gắt làm phai màu men', 'Vì trong râm đất mềm lâu hơn'], 'Bài viết: “phơi khô trong bóng râm, vì nắng gắt sẽ làm đất nứt”.'], ['Vì sao người thợ hồi hộp khi gốm ra lò?', 'Vì lửa non hay lửa già đều làm hỏng gốm', ['Vì sợ người khác lấy mất mẻ gốm đẹp', 'Vì chưa biết sẽ vẽ hình gì lên bình'], 'Non lửa thì men không trong, già lửa thì bình méo, mở lò ra mới biết.'], ['Câu cuối bài muốn nói điều gì?', 'Chiếc bình đẹp phải qua bao công sức, thử thách', ['Chiếc bình gốm luôn giữ được nước mát lạnh', 'Chiếc bình gốm còn nóng nên phải cầm cẩn thận'], 'Chiếc bình mát lạnh từng đi qua lửa nóng: cái đẹp có được nhờ công sức, thử thách.']],
    ds: [['Đất sét phải lọc hết sạn trước khi nhào.', 1], ['Người thợ vẽ lên bình sau khi đã nung.', 0], ['Lò nung nóng hơn một nghìn độ.', 1], ['Già lửa thì bình sẽ méo.', 1], ['Bình mộc nên phơi dưới nắng gắt.', 0]],
    tt: ['Ngâm, lọc và nhào đất.', 'Nặn bình trên bàn xoay.', 'Phơi khô, vẽ hình, nhúng men.', 'Nung trong lò lửa.'], n: [['non lửa', 'men không trong'], ['già lửa', 'bình bị méo'], ['nắng gắt', 'đất bị nứt'], ['bàn xoay quay', 'khối đất cao dần']] });

  B5('u5', 'Góc đường nở hoa', `
Con đường trước cổng trường tôi ngày trước có một góc rất xấu: túi rác, vỏ hộp vứt thành đống. Sáng nào bác Lành lao công cũng dọn sạch, nhưng chỉ đến chiều, rác lại đầy.
Một hôm, chúng tôi thấy bác không chỉ quét dọn. Bác cuốc góc đất ấy lên, xếp gạch thành bồn rồi trồng những khóm hoa mười giờ. Có người đi qua lắc đầu: “Trồng làm gì, mai lại thành bãi rác thôi.” Bác chỉ cười, xách nước tưới cây.
Vậy mà lạ thay, từ ngày hoa nở, chẳng ai nỡ vứt rác vào đó nữa. Có bạn còn mang thêm mấy cây cúc dại đến trồng. Cô bán nước gần đó chiều nào cũng tưới hộ. Đến mùa hè, góc đường xấu xí ngày nào đã rực rỡ như một tấm thảm. Tôi hiểu ra: đôi khi, muốn người ta giữ gìn cái đẹp, trước hết phải có ai đó trồng nó xuống.`, {
    c: [['Vì sao mọi người không vứt rác vào góc đường nữa?', 'Vì thấy hoa đẹp, ai cũng muốn giữ gìn', ['Vì sợ bác Lành mắng và phạt tiền', 'Vì đường đã có thêm thùng rác mới'], 'Từ ngày hoa nở, “chẳng ai nỡ vứt rác vào đó nữa”.'], ['Bác Lành là người thế nào?', 'Kiên trì, yêu cái đẹp', ['Nóng tính, hay trách móc', 'Ít nói, ngại gặp người lạ'], 'Bác vẫn trồng và chăm hoa dù có người không tin.'], ['Bài học của câu chuyện là gì?', 'Muốn có cái đẹp, hãy bắt tay làm trước', ['Muốn đường sạch, hãy chờ người đến quét', 'Muốn trồng hoa, hãy chọn nơi đất thật tốt'], 'Câu cuối: “trước hết phải có ai đó trồng nó xuống”.']],
    ds: [['Lúc đầu, góc đường đầy rác.', 1], ['Ai cũng tin việc trồng hoa sẽ thành công.', 0], ['Cô bán nước tưới hoa giúp bác Lành.', 1], ['Bác Lành trồng hoa mười giờ.', 1], ['Đến mùa hè, góc đường lại thành bãi rác.', 0]],
    tt: ['Góc đường đầy rác.', 'Bác Lành cuốc đất, trồng hoa.', 'Có người lắc đầu không tin.', 'Mọi người cùng chăm hoa.'], n: [['bác Lành', 'cuốc đất, trồng hoa'], ['cô bán nước', 'tưới hoa giúp'], ['một bạn học sinh', 'mang thêm cây cúc dại'], ['người đi qua', 'lắc đầu không tin']] });
  B5('u5', 'Bữa cơm ngày mưa', `
Chiều thứ Sáu, mưa như trút nước. Đường ngập, mẹ gọi điện về: “Mẹ kẹt ở cơ quan, chắc khuya mới về được.” Trong bếp chỉ còn mấy quả trứng, nắm rau muống và nửa bát lạc.
Tôi lớn nhất nhà nên xắn tay áo làm bếp trưởng. Em Bống nhặt rau, cu Tít giã lạc. Tôi vo gạo, cắm cơm rồi rán trứng. Trứng hơi cháy một góc, rau luộc quá tay nên ngả màu vàng, nhưng mùi cơm chín thơm lừng cả căn bếp nhỏ.
Chín giờ, mẹ về, quần áo ướt sũng. Dưới chiếc lồng bàn là phần cơm chúng tôi để dành, bên cạnh có mảnh giấy Bống viết nguệch ngoạc: “Mẹ ăn đi kẻo nguội.” Mẹ ngồi xuống, gắp miếng trứng cháy, ăn rất chậm. Tôi lo lắng hỏi: “Dở lắm hả mẹ?” Mẹ lắc đầu, mắt đỏ hoe: “Ngon nhất từ trước đến giờ con ạ.”`, {
    c: [['Vì sao mẹ nói bữa cơm “ngon nhất từ trước đến giờ”?', 'Vì mẹ cảm nhận được tình thương của các con', ['Vì các con nấu rất khéo, món nào cũng đẹp mắt', 'Vì mẹ không muốn phải nấu thêm món nào khác'], 'Trứng cháy, rau vàng mà mẹ vẫn thấy ngon vì đó là tình thương các con dành cho mẹ.'], ['Chi tiết nào cho thấy mẹ rất xúc động?', 'Mẹ ăn rất chậm, mắt đỏ hoe', ['Mẹ về nhà, quần áo ướt sũng', 'Mẹ gọi điện báo sẽ về muộn'], 'Mẹ ăn rất chậm và mắt đỏ hoe vì cảm động.'], ['Mấy anh em chia việc thế nào?', 'Bống nhặt rau, Tít giã lạc, anh cả nấu cơm', ['Bống nấu cơm, Tít nhặt rau, anh cả giã lạc', 'Bống giã lạc, Tít nấu cơm, anh cả nhặt rau'], 'Đoạn hai kể rõ việc của từng người.']],
    ds: [['Mẹ về muộn vì đường ngập.', 1], ['Món trứng bị cháy một góc.', 1], ['Mấy anh em ăn hết phần cơm của mẹ.', 0], ['Bống viết giấy nhắc mẹ ăn cơm.', 1], ['Mẹ chê bữa cơm không ngon.', 0]],
    tt: ['Mẹ gọi điện báo về muộn.', 'Mấy anh em chia nhau nấu cơm.', 'Các con để dành phần cơm cho mẹ.', 'Mẹ ăn cơm, mắt đỏ hoe.'], n: [['Bống', 'nhặt rau, viết giấy cho mẹ'], ['cu Tít', 'giã lạc'], ['anh cả', 'vo gạo, rán trứng'], ['mẹ', 'về nhà lúc chín giờ']] });
  B5('u5', 'Chuyến xe buýt ấm áp', `
Chuyến xe buýt chiều đông nghịt người. Một cụ già chống gậy bước lên, loay hoay tìm chỗ bám. Nam, cậu học trò lớp Năm, đứng bật dậy: “Cụ ơi, cụ ngồi đây ạ.” Cụ móm mém cười cảm ơn.
Đến bến sau, một cô bế em nhỏ lên xe. Chú thanh niên vội gỡ tai nghe ra, nhường ghế cho cô. Rồi chị sinh viên bên cạnh cầm giúp chiếc túi nặng. Bác phụ xe cũng bước xuống tận bậc cửa, đỡ tay từng người già.
Nam đứng bám vào cột, chân hơi mỏi nhưng trong lòng vui lạ. Cậu nhận ra cả chiếc xe như ấm hẳn lên. Không ai nhắc ai điều gì, nhưng một việc tốt đã gọi những việc tốt khác thức dậy, giống như khi ta thắp một ngọn nến, những ngọn nến bên cạnh cũng có thể sáng theo.`, {
    c: [['Hình ảnh ngọn nến ở cuối bài muốn nói điều gì?', 'Một việc tốt có thể gợi ra nhiều việc tốt khác', ['Trên xe buýt nên thắp nến cho sáng và ấm hơn', 'Việc tốt cũng mau tắt như một ngọn nến nhỏ'], 'Nến thắp cho nến, việc tốt của người này gợi việc tốt của người kia.'], ['Ai là người làm việc tốt đầu tiên?', 'Nam', ['Chú thanh niên', 'Chị sinh viên'], 'Nam nhường ghế cho cụ già trước, rồi những người khác làm theo.'], ['Vì sao chân mỏi mà Nam vẫn thấy vui?', 'Vì cậu đã giúp được người khác', ['Vì cậu sắp được về đến nhà', 'Vì cậu lại có ghế để ngồi'], 'Nam vui vì việc mình làm có ích và làm cả chiếc xe ấm áp hơn.']],
    ds: [['Cụ già chống gậy lên xe.', 1], ['Chú thanh niên nhường ghế cho cô bế em nhỏ.', 1], ['Bác phụ xe nhắc mọi người nhường ghế.', 0], ['Chị sinh viên cầm giúp chiếc túi nặng.', 1], ['Nam bực mình vì phải đứng.', 0]],
    tt: ['Nam nhường ghế cho cụ già.', 'Một cô bế em nhỏ lên xe.', 'Chú thanh niên nhường ghế cho cô.', 'Nam thấy cả chiếc xe ấm hẳn lên.'], n: [['Nam', 'nhường ghế cho cụ già'], ['chú thanh niên', 'nhường ghế cho cô bế em nhỏ'], ['chị sinh viên', 'cầm giúp chiếc túi nặng'], ['bác phụ xe', 'đỡ tay người già']] });

  B5('u6', 'Mùa hoa cà phê', `
Cuối tháng Hai, Tây Nguyên vào mùa hoa cà phê. Chỉ sau vài đợt tưới, những đồi cây xanh thẫm bỗng khoác áo trắng muốt. Hoa nở thành chùm, kết đặc quanh cành như những cuộn bông. Đứng trên dốc nhìn xuống, ngỡ như tuyết vừa rơi trên cao nguyên đất đỏ.
Hương cà phê không gắt, nó thoang thoảng, ngòn ngọt, sáng sớm càng thơm. Ong từ đâu kéo về từng đàn, tiếng vo ve rộn ràng cả rẫy. Người trồng cà phê đi khẽ giữa các hàng cây, chỉ sợ chạm tay làm rụng cánh hoa.
Hoa chỉ nở rộ chừng một tuần rồi tàn. Nhưng chẳng ai tiếc, bởi dưới mỗi cánh hoa rụng là một chấm xanh nhỏ xíu. Đến cuối năm, chúng sẽ thành những chùm quả đỏ mọng, trĩu cành. Khi ấy, cả buôn làng lại vào mùa thu hoạch.`, {
    c: [['Vì sao không ai tiếc khi hoa cà phê tàn?', 'Vì hoa rụng thì quả non bắt đầu lớn', ['Vì hoa cà phê không có hương thơm', 'Vì hoa sẽ nở lại ngay tuần sau'], 'Dưới mỗi cánh hoa rụng là một chấm xanh, đó là quả non.'], ['Vì sao người trồng cà phê đi khẽ giữa các hàng cây?', 'Vì sợ làm rụng cánh hoa', ['Vì sợ đàn ong bay ra đốt', 'Vì sợ trượt chân trên dốc'], 'Đoạn hai: “chỉ sợ chạm tay làm rụng cánh hoa”.'], ['Đồi cà phê mùa hoa được so sánh với gì?', 'Tuyết vừa rơi trên cao nguyên', ['Mây trôi ngang lưng trời', 'Muối phơi trên cánh đồng'], 'Nhìn từ trên dốc, ngỡ như tuyết vừa rơi trên cao nguyên đất đỏ.']],
    ds: [['Hoa cà phê màu trắng muốt.', 1], ['Hương hoa cà phê rất gắt.', 0], ['Hoa nở rộ khoảng một tuần.', 1], ['Quả cà phê chín có màu đỏ.', 1], ['Không có con ong nào đến rẫy cà phê.', 0]],
    tt: ['Người dân tưới nước cho cây.', 'Hoa nở trắng khắp đồi.', 'Hoa tàn, lộ ra những chấm quả xanh.', 'Quả chín đỏ, cả buôn vào mùa thu hoạch.'], n: [['hoa', 'kết đặc quanh cành như cuộn bông'], ['hương', 'thoang thoảng, ngòn ngọt'], ['đàn ong', 'vo ve rộn ràng'], ['quả chín', 'đỏ mọng, trĩu cành']] });
  B5('u6', 'Phiên chợ trên núi', `
Chợ phiên trên núi mỗi tuần chỉ họp một buổi. Từ tờ mờ sáng, người từ các bản xa đã lên đường. Họ đi bộ, cưỡi ngựa, địu trên lưng những gùi rau cải mèo, măng khô, mật ong rừng. Váy áo thêu hoa của các cô gái rực rỡ cả con đường mòn.
Ở chợ, người ta không nói thách. Rau xếp sẵn từng bó, gà nhốt trong lồng đan bằng nứa. Ai ưng thì mua, không ưng thì cười rồi đi tiếp. Góc chợ, chảo thắng cố bốc khói nghi ngút. Mấy người bạn lâu ngày gặp nhau ngồi quây quần bên bát canh nóng, chuyện trò mãi không dứt.
Hoá ra, nhiều người đi chợ không hẳn để mua bán. Có cụ già đi bộ ba tiếng đồng hồ, bán xong hai con gà thì mua một gói muối, thời gian còn lại chỉ để gặp bạn. Với người vùng cao, phiên chợ còn là ngày hội.`, {
    c: [['Vì sao nói phiên chợ còn là ngày hội?', 'Vì ở đó mọi người được gặp gỡ, chuyện trò', ['Vì ở đó có nhiều trò chơi thi đấu vui', 'Vì ở đó hàng hoá được phát không mất tiền'], 'Nhiều người đi chợ để gặp bạn, chuyện trò mãi không dứt.'], ['Chi tiết nào cho thấy người bán hàng thật thà?', 'Không ai nói thách', ['Rau được xếp sẵn từng bó', 'Gà nhốt trong lồng nứa'], '“Không nói thách” là nói đúng giá, không đòi giá cao hơn.'], ['Cụ già đi bộ ba tiếng đến chợ chủ yếu để làm gì?', 'Gặp lại bạn bè', ['Bán thật nhiều gà', 'Mua váy áo thêu hoa'], 'Bán gà, mua muối xong, thời gian còn lại cụ chỉ để gặp bạn.']],
    ds: [['Chợ họp tất cả các ngày trong tuần.', 0], ['Có người cưỡi ngựa đến chợ.', 1], ['Ở chợ, người ta không nói thách.', 1], ['Cụ già mua một gói muối.', 1], ['Mọi người mua bán xong là về ngay.', 0]],
    n: [['chiếc gùi', 'đựng rau, măng, mật ong'], ['lồng nứa', 'nhốt gà'], ['chảo lớn', 'nấu thắng cố'], ['váy áo', 'thêu hoa rực rỡ']] });
  B5('u6', 'Hai anh em bánh Tết', `
Ngày Tết, miền Bắc có bánh chưng, miền Nam có bánh tét. Hai thứ bánh như hai anh em: cùng sinh ra từ gạo nếp, đậu xanh và thịt lợn, cùng khoác tấm áo lá xanh.
Bánh chưng hình vuông, gói bằng lá dong, lạt buộc ngang dọc. Bánh tét hình trụ dài, gói bằng lá chuối, lạt quấn từng vòng đều đặn. Lúc ăn, người ta dùng chính sợi lạt để cắt bánh tét thành từng khoanh.
Dù vuông hay tròn, bánh nào cũng phải luộc rất lâu, thường từ tám đến mười hai tiếng. Thế nên, đêm giáp Tết, cả nhà quây quần bên nồi bánh, người canh lửa, người kể chuyện. Trẻ con ngủ gật rồi vẫn cố mở mắt chờ chiếc bánh nhỏ gói riêng cho mình. Có lẽ vì vậy mà hương vị bánh Tết luôn có cả mùi khói bếp và tiếng cười.`, {
    c: [['Vì sao tác giả nói hai thứ bánh như hai anh em?', 'Vì cùng làm từ gạo nếp, đậu xanh, thịt lợn', ['Vì cùng có hình vuông, buộc lạt ngang dọc', 'Vì cùng được gói bằng một loại lá dong'], 'Hai thứ bánh khác hình dáng nhưng cùng sinh ra từ gạo nếp, đậu xanh và thịt lợn.'], ['Vì sao hương vị bánh Tết có cả “mùi khói bếp và tiếng cười”?', 'Vì bánh gắn với đêm cả nhà sum họp bên bếp', ['Vì bánh luộc lâu nên bị ám khói, cháy xém', 'Vì người ta vừa ăn bánh vừa kể chuyện cười'], 'Đêm luộc bánh, cả nhà quây quần, người canh lửa, người kể chuyện.'], ['Người ta dùng gì để cắt bánh tét?', 'Một sợi lạt', ['Con dao thật sắc', 'Chiếc lá chuối'], 'Đoạn hai: dùng chính sợi lạt để cắt bánh thành từng khoanh.']],
    ds: [['Bánh chưng gói bằng lá dong.', 1], ['Bánh tét có hình vuông.', 0], ['Cả hai loại bánh đều phải luộc rất lâu.', 1], ['Hai loại bánh làm từ những thứ khác hẳn nhau.', 0], ['Trẻ con được gói riêng chiếc bánh nhỏ.', 1]],
    n: [['bánh chưng', 'hình vuông, gói lá dong'], ['bánh tét', 'hình trụ, gói lá chuối'], ['sợi lạt', 'buộc bánh, cắt bánh'], ['đêm giáp Tết', 'cả nhà canh nồi bánh']] });

  B5('u7', 'Trạng nguyên mười ba tuổi', `
Nguyễn Hiền mồ côi cha từ nhỏ, được mẹ gửi vào chùa cho sư thầy dạy chữ. Cậu bé học đâu nhớ đấy, lại hay hỏi những câu khiến sư thầy cũng phải nghĩ ngợi. Những buổi chăn trâu, cậu lấy que viết chữ lên mặt đất, viết kín cả bờ ruộng.
Năm 1247, triều Trần mở khoa thi. Nguyễn Hiền đỗ Trạng nguyên khi mới mười ba tuổi. Vua thấy tân khoa còn bé quá, hỏi học ai. Cậu thưa rằng tự học là chính, chữ nào không biết thì hỏi sư thầy. Vua cho về quê học thêm lễ nghĩa rồi mới bổ làm quan.
Chuyện kể rằng, về sau có sứ thần phương Bắc đưa ra câu đố: xâu sợi chỉ qua chiếc vỏ ốc xoắn. Cả triều đình lúng túng, phải cho người về tận làng hỏi Nguyễn Hiền. Cậu bày cách buộc chỉ vào mình con kiến, thả vào một đầu vỏ ốc rồi bịt lại, còn đầu kia thì bôi mỡ. Kiến đánh hơi thấy mỡ, bò xuyên qua, kéo theo sợi chỉ.`, {
    c: [['Vì sao con kiến bò xuyên qua vỏ ốc?', 'Vì nó đánh hơi thấy mỡ ở đầu bên kia', ['Vì nó bị sợi chỉ đẩy từ phía sau', 'Vì nó muốn tìm đường về tổ của mình'], 'Kiến thích mỡ. Một đầu đã bịt kín nên kiến bò về phía có mỡ.'], ['Câu trả lời nhà vua cho thấy Nguyễn Hiền là người thế nào?', 'Có tinh thần tự học', ['Thích khoe tài giỏi', 'Không cần đến thầy'], 'Cậu tự học là chính, chữ nào không biết thì hỏi sư thầy.'], ['Đi chăn trâu, Nguyễn Hiền luyện chữ bằng cách nào?', 'Lấy que viết lên mặt đất', ['Dùng phấn viết lên đá', 'Mượn bút của sư thầy'], 'Cậu lấy que viết chữ lên mặt đất, kín cả bờ ruộng.']],
    ds: [['Nguyễn Hiền đỗ Trạng nguyên khi mười ba tuổi.', 1], ['Nguyễn Hiền sống vào thời Trần.', 1], ['Vua bổ cậu làm quan ngay hôm thi đỗ.', 0], ['Câu đố là xâu chỉ qua vỏ ốc xoắn.', 1], ['Các quan trong triều tự giải được câu đố.', 0]],
    tt: ['Học chữ với sư thầy trong chùa.', 'Đỗ Trạng nguyên.', 'Về quê học thêm lễ nghĩa.', 'Bày cách xâu chỉ qua vỏ ốc.'] });
  B5('u7', 'Thư từ đảo xa', `
Bé Na thân yêu của bố!
Hôm nay biển êm, tàu tiếp tế cập đảo Song Tử Tây, mang theo thư của con. Bố đọc đi đọc lại đến thuộc lòng. Con hỏi ngoài đảo có gì, bố kể nhé.
Ở đây có nắng, có gió, có muối mặn đọng trên mi mắt. Rau xanh phải trồng trong khay, che chắn bốn bề, vậy mà luống cải của các chú vẫn lên xanh mướt. Mỗi gáo nước ngọt được dùng ba lần: rửa mặt, rửa rau rồi mới tưới cây. Có cả một ngôi chùa nhỏ và một lớp học bé xíu, chiều nào cũng vang tiếng trẻ con đánh vần.
Con viết rằng con sợ bóng tối. Bố mách con nhé: khi tắt đèn, con cứ nghĩ ngoài khơi xa có bố đang thức, canh cho con ngủ. Tết này bố chưa về được. Con giúp mẹ gói bánh, nhớ gói cho bố một chiếc bé thôi, bố ăn bằng tưởng tượng cũng thấy ngon rồi.
Bố của con.`, {
    c: [['Vì sao mỗi gáo nước ngọt được dùng ba lần?', 'Vì nước ngọt trên đảo rất quý', ['Vì nước trên đảo để chữa bệnh', 'Vì bố muốn kể đùa cho Na vui'], 'Đảo ở giữa biển mặn nên nước ngọt rất hiếm, phải dùng thật tiết kiệm.'], ['Lời bố “ngoài khơi xa có bố đang thức, canh cho con ngủ” cho thấy điều gì?', 'Bố yêu con và tự hào được canh giữ biển đảo', ['Bố mất ngủ vì ban đêm trên đảo quá ồn ào', 'Bố muốn con ra đảo ở cùng cho đỡ sợ hơn'], 'Canh giữ biển đảo cũng là canh giấc ngủ bình yên cho con.'], ['Rau trên đảo được trồng thế nào?', 'Trồng trong khay, che chắn bốn bề', ['Trồng ngay trên bãi cát ven biển', 'Trồng thành từng ruộng bậc thang'], 'Gió và muối làm rau dễ chết nên phải trồng trong khay, che chắn kĩ.']],
    ds: [['Bức thư là của bố gửi cho bé Na.', 1], ['Trên đảo có một lớp học nhỏ.', 1], ['Tết này bố sẽ về nhà.', 0], ['Bé Na kể với bố rằng mình sợ bóng tối.', 1], ['Trên đảo không trồng được rau.', 0]],
    tt: ['Bố báo tin đã nhận được thư của con.', 'Bố kể về nắng, gió và vườn rau trên đảo.', 'Bố chỉ cách để con không sợ bóng tối.', 'Bố dặn con giúp mẹ gói bánh Tết.'] });
  B5('u7', 'Trạng Lường cân voi', `
Lương Thế Vinh đỗ Trạng nguyên năm 1463. Vì giỏi tính toán, ông được dân gian gọi là Trạng Lường. Chuyện kể rằng có lần sứ thần phương Bắc thách ông cân một con voi. Thời ấy, làm gì có chiếc cân nào to đến thế!
Ông cho dắt voi xuống một chiếc thuyền lớn. Thuyền chìm xuống một đoạn, ông vạch dấu ngang mặt nước trên mạn thuyền. Voi lên bờ rồi, ông sai lính khuân đá xếp vào thuyền cho đến khi thuyền chìm đúng tới vạch cũ. Sau đó, ông đem số đá ấy cân từng mẻ rồi cộng lại. Con voi nặng bao nhiêu đã rõ.
Sứ thần chưa chịu, đưa ra một tờ giấy, nhờ đo xem dày bao nhiêu. Ông lấy cả cuốn sách dày, đo bề dày rồi chia cho số tờ. Sứ thần thán phục. Bài học của Trạng Lường thật giản dị: gặp việc khó, hãy đổi nó thành những việc nhỏ mà mình làm được.`, {
    c: [['Vì sao cân đá lại biết được voi nặng bao nhiêu?', 'Vì đá làm thuyền chìm đúng như lúc chở voi', ['Vì đá được xếp thành hình một con voi to', 'Vì số hòn đá đúng bằng số tuổi của con voi'], 'Thuyền chìm tới cùng một vạch nghĩa là đá và voi nặng bằng nhau.'], ['Bài học của Trạng Lường là gì?', 'Đổi việc khó thành những việc nhỏ làm được', ['Gặp việc khó thì nhờ người khác làm giúp', 'Muốn giỏi tính toán thì phải có cân thật to'], 'Câu cuối bài nói rõ bài học ấy.'], ['Muốn biết tờ giấy dày bao nhiêu, ông làm thế nào?', 'Đo cả cuốn sách rồi chia cho số tờ', ['Gấp tờ giấy lại nhiều lần rồi đo', 'So tờ giấy với một sợi tóc mảnh'], 'Một tờ quá mỏng, đo cả cuốn dày rồi chia thì ra bề dày một tờ.']],
    ds: [['Lương Thế Vinh được gọi là Trạng Lường.', 1], ['Ông đỗ Trạng nguyên năm 1463.', 1], ['Ông dùng một chiếc cân khổng lồ để cân voi.', 0], ['Ông vạch dấu trên mạn thuyền.', 1], ['Cuối cùng, sứ thần vẫn không phục.', 0]],
    tt: ['Dắt voi xuống thuyền, vạch dấu mặt nước.', 'Dắt voi lên bờ, xếp đá vào thuyền.', 'Dừng lại khi thuyền chìm tới vạch cũ.', 'Cân từng mẻ đá rồi cộng lại.'], n: [['con voi', 'cân bằng thuyền và đá'], ['tờ giấy', 'đo cả cuốn sách rồi chia'], ['vạch trên mạn thuyền', 'dấu mặt nước khi chở voi'], ['Trạng Lường', 'tên dân gian gọi Lương Thế Vinh']] });

  B5('u8', 'Những ông bố ở Nam Cực', `
Giữa mùa đông Nam Cực, khi gió rít và nhiệt độ có thể xuống dưới âm 40 độ C, hàng nghìn chú chim cánh cụt hoàng đế vẫn đứng sát bên nhau trên băng. Đó là những ông bố đang ấp trứng.
Sau khi đẻ một quả trứng duy nhất, chim mẹ chuyển trứng sang cho chim bố rồi ra biển kiếm ăn. Chim bố đặt trứng lên hai bàn chân, phủ nếp da bụng dày và ấm lên trên. Suốt hơn hai tháng, chim bố đứng như thế, không ăn gì, sống nhờ lớp mỡ tích trữ trong người.
Để chống rét, cả đàn đứng chụm lại thành một vòng tròn lớn. Chúng thay phiên nhau: con đứng ngoài nhích dần vào trong cho ấm, con ở trong lại chuyển ra ngoài. Không ai phải chịu gió mãi một mình. Khi trứng nở, chim mẹ trở về, mang theo thức ăn cho con. Lúc ấy, chim bố, gầy đi gần một nửa, mới lên đường ra biển.`, {
    c: [['Nhờ đâu đàn chim cánh cụt vượt qua gió rét?', 'Nhờ đứng chụm lại và thay phiên nhau', ['Nhờ ở trong những hang băng kín gió', 'Nhờ chạy nhảy liên tục trên mặt băng'], 'Con ngoài nhích vào trong, con trong chuyển ra ngoài, cả đàn cùng ấm.'], ['Vì sao chim bố gầy đi gần một nửa?', 'Vì hơn hai tháng ấp trứng không ăn gì', ['Vì phải ra biển kiếm mồi rất xa', 'Vì nhường hết thức ăn cho chim mẹ'], 'Chim bố đứng ấp hơn hai tháng, sống nhờ lớp mỡ trong người.'], ['Câu “Không ai phải chịu gió mãi một mình” nói lên điều gì?', 'Cả đàn biết chia sẻ khó khăn', ['Cả đàn đều rất sợ gió lạnh', 'Cả đàn thích đứng riêng lẻ'], 'Thay phiên nhau chắn gió là cùng chia sẻ khó khăn.']],
    ds: [['Chim cánh cụt hoàng đế đẻ mỗi lần một quả trứng.', 1], ['Chim mẹ là con ấp trứng.', 0], ['Chim bố đặt trứng lên hai bàn chân.', 1], ['Con đứng ngoài không bao giờ được vào trong.', 0], ['Khi trứng nở, chim mẹ trở về.', 1]],
    tt: ['Chim mẹ đẻ trứng, chuyển cho chim bố.', 'Chim bố ấp trứng trên hai bàn chân.', 'Trứng nở, chim mẹ trở về.', 'Chim bố lên đường ra biển.'], n: [['chim mẹ', 'ra biển kiếm ăn'], ['chim bố', 'ấp trứng hơn hai tháng'], ['lớp mỡ', 'nuôi chim bố khi không ăn'], ['vòng tròn lớn', 'giúp cả đàn chống rét']] });
  B5('u8', 'Bốn mươi chiếc cốc', `
Lớp 5B tổ chức tiệc cuối kì. Liên hoan xong, trên bàn còn lại bốn mươi chiếc cốc dùng một lần. Đang gom chúng vào túi rác, Phúc chợt hỏi: “Chúng mình chỉ uống có năm phút, vậy mấy chiếc cốc này sẽ còn lại bao lâu nhỉ?”
Cả lớp tìm hiểu và giật mình. Cốc giấy tưởng là giấy nhưng bên trong thường tráng một lớp nhựa mỏng nên rất khó tái chế. Còn cốc nhựa có thể nằm trong đất hàng trăm năm.
Từ hôm đó, mỗi bạn mang đến lớp một chiếc cốc riêng, treo trên giá gỗ do bố Phúc đóng. Bốn mươi chiếc cốc cũ được rửa sạch, đục lỗ, trở thành chậu gieo hạt rau mầm. Một tháng sau, cả dãy hành lang xanh mướt. Cô hiệu trưởng đi qua, dừng lại hỏi. Thế là tuần sau, giá treo cốc xuất hiện trước cửa hai mươi lớp học trong trường.`, {
    c: [['Vì sao cốc giấy khó tái chế?', 'Vì bên trong tráng một lớp nhựa mỏng', ['Vì giấy làm cốc quá dày và cứng', 'Vì cốc giấy lúc nào cũng dính nước'], 'Cốc giấy tưởng là giấy nhưng có lớp nhựa bên trong.'], ['Câu hỏi của Phúc giúp cả lớp nhận ra điều gì?', 'Đồ dùng một lần rất nhanh nhưng thành rác rất lâu', ['Uống nước quá nhanh không tốt cho sức khoẻ', 'Bữa tiệc cuối kì của lớp tổ chức quá ngắn'], 'Uống năm phút nhưng chiếc cốc có thể nằm trong đất hàng trăm năm.'], ['Những chiếc cốc cũ được dùng làm gì?', 'Làm chậu gieo rau mầm', ['Làm giá treo trước lớp', 'Làm đồ chơi xếp hình'], 'Cốc cũ được rửa sạch, đục lỗ, thành chậu gieo hạt.']],
    ds: [['Sau bữa tiệc còn bốn mươi chiếc cốc.', 1], ['Bố Phúc đóng giá gỗ treo cốc.', 1], ['Cốc nhựa phân huỷ rất nhanh trong đất.', 0], ['Chỉ có lớp 5B làm giá treo cốc.', 0], ['Mỗi bạn mang một chiếc cốc riêng đến lớp.', 1]],
    tt: ['Phúc gom cốc và đặt câu hỏi.', 'Cả lớp tìm hiểu về cốc dùng một lần.', 'Mỗi bạn mang một chiếc cốc riêng.', 'Các lớp khác cũng làm giá treo cốc.'] });
  B5('u8', 'Một ngày mười sáu bình minh', `
Cách mặt đất khoảng bốn trăm ki-lô-mét, Trạm Vũ trụ Quốc tế bay vòng quanh Trái Đất, mỗi vòng chỉ hết chừng chín mươi phút. Vì vậy, trong một ngày, các nhà du hành được ngắm khoảng mười sáu lần mặt trời mọc.
Cuộc sống trên trạm rất lạ. Mọi thứ đều lơ lửng. Muốn ngủ, người ta chui vào chiếc túi buộc vào tường để khỏi trôi đi. Giọt nước không chảy xuống mà vo tròn thành quả cầu trong suốt. Vì cơ thể không phải nâng đỡ sức nặng, xương và cơ yếu dần, nên ngày nào họ cũng phải tập thể dục khoảng hai tiếng.
Trên trạm có người của nhiều nước. Họ nói những thứ tiếng khác nhau nhưng cùng sửa máy, cùng làm thí nghiệm, cùng chia nhau từng gói thức ăn. Nhìn qua ô cửa, họ không thấy đường biên giới nào, chỉ thấy một hành tinh xanh, ngôi nhà chung của tất cả mọi người.`, {
    c: [['Vì sao các nhà du hành phải tập thể dục mỗi ngày?', 'Vì xương và cơ bị yếu dần', ['Vì ở trên trạm rất lạnh', 'Vì họ muốn bay nhanh hơn'], 'Trên trạm, cơ thể không phải nâng đỡ sức nặng nên xương và cơ yếu dần.'], ['Vì sao một ngày họ thấy khoảng mười sáu lần mặt trời mọc?', 'Vì trạm bay một vòng Trái Đất chỉ hết chừng 90 phút', ['Vì ngoài vũ trụ có tới mười sáu mặt trời khác nhau', 'Vì mỗi ngày họ ngủ rồi thức dậy đúng mười sáu lần'], 'Mỗi vòng bay thấy một lần bình minh. Một ngày có khoảng 16 vòng.'], ['Câu cuối bài gợi cho ta điều gì?', 'Mọi người cùng chung một ngôi nhà Trái Đất', ['Trái Đất nhỏ bé và ở rất xa mọi người', 'Đường biên giới chỉ nhìn thấy vào ban đêm'], 'Từ trên cao chỉ thấy một hành tinh xanh, ngôi nhà chung của mọi người.']],
    ds: [['Trạm bay cách mặt đất khoảng bốn trăm ki-lô-mét.', 1], ['Giọt nước trên trạm rơi xuống sàn.', 0], ['Các nhà du hành ngủ trong túi buộc vào tường.', 1], ['Trên trạm chỉ có người của một nước.', 0], ['Mỗi vòng bay hết chừng chín mươi phút.', 1]],
    n: [['chiếc túi buộc vào tường', 'để ngủ mà khỏi trôi đi'], ['hai tiếng tập thể dục', 'để giữ xương và cơ khoẻ'], ['quả cầu trong suốt', 'giọt nước trên trạm'], ['hành tinh xanh', 'Trái Đất nhìn từ ô cửa']] });

  /* đưa bài đọc vào kho đọc của trang (Mức 1, đề 30 câu, thẻ Bài đọc đều dùng được) */
  function D1(p, k) { return p.o.ds.filter(function (x) { return x[1] === k; }).map(function (x) { return x[0].replace(/\.$/, ''); }); }   /* các ý đúng (1) hoặc không đúng (0) với bài */
  Object.keys(BAI5).forEach(function (u) { BAI5[u].forEach(function (p) {
    var un = UNITS.filter(function (x) { return x.id === u; })[0]; if (!un) return;
    STORIES[p.id] = { theme: un.title, title: p.title, text: p.text, qs: p.o.c.map(function (q) { return q.slice(0, 4); }).concat([['Ý nào dưới đây đúng với bài đọc?', D1(p, 1)[0], D1(p, 0).slice(0, 2), 'Con tìm từng ý trong bài. Hai ý kia không đúng với điều bài đã viết.']]) };
    if (un.read.indexOf(p.id) < 0) un.read.push(p.id);
    UNITS.forEach(function (r) { if (r.review && r.from.indexOf(un.weeks[0].id) >= 0 && r.read.indexOf(p.id) < 0) r.read.push(p.id); });
  }); });
  function kemBai(q, p) { q.passage = Object.assign({ id: p.id }, STORIES[p.id]); return q; }
  function docChon(u) { var r = tui([].concat.apply([], BAI5[u].map(function (p) { return p.o.c.map(function (_, i) { return [p, i]; }); }))); return function () { var x = r(); return readingQ(x[0].id, x[1]); }; }
  function docDS(u) { var r = tui(BAI5[u]); return function () { var p = r(), I = p.o.ds.map(function (x) { return [x[0], x[1] ? 0 : 1]; }); return kemBai(nhom('Đọc bài rồi xếp các ý vào đúng nhóm:', ['Đúng với bài đọc', 'Không đúng'], I, 'Con đối chiếu từng ý với bài. Ý không đúng: ' + p.o.ds.filter(function (x) { return !x[1]; }).map(function (x) { return '“' + x[0] + '”'; }).join(', ') + '.', { key: 'ds' + p.id }), p); }; }
  function docTT(u) { var r = tui(BAI5[u].filter(function (p) { return p.o.tt; })); return function () { var p = r(); return kemBai(xep('Đọc bài rồi xếp các việc theo <b>đúng thứ tự</b> trong bài:', p.o.tt, 'Con đọc lại từ đầu bài “' + p.title + '”: việc nào kể trước thì xếp trước.', { doan: 1, finish: function (a) { return a.map(function (x, j) { return (j + 1) + '. ' + x; }).join('<br>'); }, key: 'tt' + p.id }), p); }; }
  function docNoi(u) { var r = tui(BAI5[u].filter(function (p) { return p.o.n; })); return function () { var p = r(); return kemBai(noi('Đọc bài rồi nối hai cột cho đúng:', p.o.n, p.o.n.map(function (x) { return '<b>' + x[0] + '</b>: ' + x[1]; }).join('; ') + '.', { key: 'dn' + p.id }), p); }; }

  /* ---------- 15. Đoạn văn để sắp xếp: [nói về gì, câu 1 … câu 5, câu lạc ý]; mỗi câu có dấu hiệu nối với câu trước nên chỉ một cách xếp đúng ---------- */
  var DOAN5 = {
    u1: [
      ['trò trượt cỏ', 'Chiều hôm ấy, tôi với Bình kéo một tấm bìa cứng lên đỉnh dốc cỏ.', 'Bình ngồi trước, tôi ngồi sau, hai đứa nắm chặt hai mép bìa.', 'Tôi vừa hô “Một, hai, ba!”, tấm bìa đã lao vun vút xuống dốc.', 'Đến chân dốc, nó lật nghiêng, hất cả hai đứa lăn lông lốc trên cỏ.', 'Chúng tôi ngồi dậy, tóc dính đầy lá khô, nhìn nhau cười ngặt nghẽo.', 'Ở nhà, mẹ tôi đang nấu một nồi chè đỗ xanh.'],
      ['chú sẻ non bị thương', 'Sau cơn giông, tôi nhặt được một chú sẻ non nằm run rẩy dưới gốc cây.', 'Tôi bọc nó trong chiếc khăn len rồi mang về nhà.', 'Ngày đầu, nó chỉ nằm im, không chịu ăn một hạt kê nào.', 'Đến ngày thứ ba, nó đã mổ hạt kê trên tay tôi và khẽ kêu chiếp chiếp.', 'Một tuần sau, tôi mở cửa sổ, nó chớp cánh bay vút về phía vòm cây.', 'Lớp tôi năm nay có ba mươi lăm bạn học sinh.'],
      ['vở kịch của xóm tôi', 'Nghỉ hè, lũ trẻ xóm tôi rủ nhau diễn vở kịch Thánh Gióng.', 'Việc đầu tiên là chia vai: cu Bin bé nhất được làm Gióng lúc lên ba.', 'Chia vai xong, chúng tôi lấy rổ làm mũ, lấy cây chổi làm ngựa sắt.', 'Đến tối diễn, “ngựa sắt” bỗng bung cán khi Gióng đang xông trận.', 'Cả sân cười nghiêng ngả, vậy mà vở kịch vẫn được vỗ tay to nhất.', 'Chổi tre thường được dùng để quét sân, quét ngõ.'],
      ['lời hứa với bà', 'Tôi hứa với bà sẽ tưới giàn trầu trong một tuần bà đi vắng.', 'Hai ngày đầu, sáng nào tôi cũng xách nước ra giàn.', 'Sang ngày thứ ba, mải đá bóng, tôi quên khuấy mất.', 'Nửa đêm sực nhớ ra, tôi cầm đèn pin ra vườn, múc nước tưới từng gốc.', 'Hôm bà về, giàn trầu vẫn xanh, tôi kể cho bà nghe cả chuyện nửa đêm ấy.', 'Đội bóng xóm bên năm nay có áo mới màu đỏ.']],
    u2: [
      ['bình minh trên biển', 'Lúc trời còn tối, mặt biển chỉ là một vùng xám mờ, chưa nhìn rõ sóng.', 'Rồi ở phía chân trời, một vệt hồng mỏng hiện ra.', 'Vệt hồng loang rộng dần, nhuộm cả những đám mây thấp.', 'Bỗng mặt trời nhô lên, tròn và đỏ như một chiếc đèn lồng.', 'Chỉ một lát sau, nắng đã tràn khắp bãi, sóng lấp lánh như dát vàng.', 'Cửa hàng đồ lưu niệm bán rất nhiều vòng vỏ ốc.'],
      ['khu vườn sau cơn mưa', 'Cơn mưa vừa ngớt, tôi chạy ngay ra khu vườn sau nhà.', 'Gần cửa nhất là luống cải, lá nào cũng đọng những hạt nước tròn như bi.', 'Đi qua luống cải, tôi gặp giàn mướp hoa vàng, mấy chú ong đã quay lại làm việc.', 'Cuối vườn, sau giàn mướp, cây khế già vẫn nhỏ nước tí tách xuống ao bèo.', 'Đứng dưới gốc khế ấy, tôi hít một hơi thật sâu, thấy cả khu vườn thơm mùi đất ướt.', 'Mẹ tôi hay nấu canh cải với gừng.'],
      ['dòng sông trong một ngày', 'Sáng sớm, dòng sông phủ một lớp sương mỏng như tấm khăn voan.', 'Đến trưa, sương đã tan hết, mặt sông loá nắng, lấp lánh như gương.', 'Chiều về, nắng dịu lại, dòng sông chuyển sang màu tím nhạt.', 'Khi trăng lên, cả khúc sông lại hoá thành một dải bạc.', 'Ngày nào cũng ngắm đủ bốn vẻ ấy, tôi chưa bao giờ thấy dòng sông cũ đi.', 'Cây cầu bê tông mới xây rộng hơn cây cầu cũ.'],
      ['thửa ruộng trước nhà', 'Tháng Giêng, thửa ruộng trước nhà chỉ là một tấm gương nước soi bóng mây.', 'Cấy xong, tấm gương ấy lấm tấm những khóm mạ non rung rinh trong gió.', 'Ít lâu sau, mạ non đã thành lúa, xanh rì, che kín mặt nước.', 'Đến tháng Năm, lúa ngả sang màu vàng, bông nào cũng cúi đầu.', 'Gặt xong, thửa ruộng chỉ còn gốc rạ, nằm nghỉ để chờ vụ sau.', 'Nhà bên nuôi một đàn vịt hơn trăm con.']],
    u3: [
      ['việc quyên góp sách của chi đội', 'Đầu tháng Mười một, chi đội 5A phát động quyên góp sách cũ.', 'Trong tuần đầu, các tổ đi vận động và nhận sách từ gia đình, bạn bè.', 'Số sách nhận được sau đó được phân loại, bọc lại và dán nhãn.', 'Kết quả, chi đội đã chuyển 126 cuốn sách đến một trường ở vùng cao.', 'Qua đợt này, chúng em rút kinh nghiệm: lần sau cần vận động từ sớm hơn.', 'Em thích nhất truyện tranh về các loài khủng long.'],
      ['nhân vật Pi-nô-ki-ô', 'Nhân vật em nhớ nhất trong cuốn truyện vừa đọc là cậu bé người gỗ Pi-nô-ki-ô.', 'Cậu được bác thợ già Giê-pét-tô đẽo ra từ một khúc gỗ biết nói.', 'Vừa biết đi, cậu đã bỏ nhà chạy rông, rồi trốn học, nói dối.', 'Mỗi lần nói dối như thế, chiếc mũi gỗ của cậu lại dài thêm ra.', 'Nhưng sau bao phen gặp nạn, cậu biết thương cha, chăm làm và trở thành một cậu bé thật.', 'Gỗ thông nhẹ nên thường được dùng để đóng bàn ghế.'],
      ['cách em ôn bài kiểm tra', 'Trước mỗi bài kiểm tra, em ôn theo bốn bước.', 'Đầu tiên, em ghi ra giấy những bài cần ôn.', 'Có danh sách rồi, em đánh dấu những bài mình còn yếu để ôn trước.', 'Ôn xong bài nào, em gấp sách lại và tự làm thử vài câu.', 'Cuối cùng, em xem lại những câu làm sai trước khi đi ngủ.', 'Quyển vở của em có bìa màu xanh da trời.'],
      ['những ngày đầu học cờ vua', 'Đầu năm học, em ghi tên vào câu lạc bộ cờ vua của trường.', 'Ván đầu tiên, em thua chỉ sau bảy nước đi.', 'Không nản, em xin thầy Hùng chỉ cho chỗ mình đi sai.', 'Nhờ những lời chỉ dẫn ấy, mỗi tuần em lại giữ được ván cờ lâu hơn.', 'Đến cuối học kì, lần đầu tiên em thắng được một anh lớp trên.', 'Câu lạc bộ bơi lội của trường họp vào sáng thứ Bảy.']],
    u4: [
      ['một câu ca dao em yêu', 'Em thuộc câu ca dao “Công cha như núi Thái Sơn” từ khi còn nằm võng nghe bà ru.', 'Hồi ấy, em chỉ thấy câu hát êm tai chứ chưa hiểu hết nghĩa.', 'Lớn lên, em mới biết núi Thái Sơn cao lắm, cao như công lao của cha.', 'Rồi mỗi lần thấy bố đi làm về, áo ướt đẫm mồ hôi, em lại nhớ đến câu ca dao ấy.', 'Với em giờ đây, đó không chỉ là lời ru mà còn là lời nhắc: hãy sống cho xứng với công ơn cha mẹ.', 'Chiếc võng của bà được đan bằng sợi gai rất bền.'],
      ['cách in một bức tranh Đông Hồ', 'Muốn in một bức tranh Đông Hồ, người thợ phải khắc hình lên những tấm ván gỗ.', 'Mỗi màu trong tranh cần một tấm ván riêng.', 'Khi có đủ ván, người thợ quét màu lên từng tấm rồi in xuống giấy điệp.', 'Màu nọ khô hẳn thì người thợ mới in tiếp màu kia.', 'Sau cùng, tấm ván nét đen được in lên, bức tranh bỗng hiện ra rõ ràng, sống động.', 'Ngày Tết, trẻ con thích nhất là được mặc áo mới.'],
      ['chú cá bố trong phim Đi tìm Nê-mô', 'Nhân vật em nhớ mãi trong phim “Đi tìm Nê-mô” là chú cá hề bố Mác-lin.', 'Mác-lin vốn rất nhút nhát, chẳng dám rời xa rạn san hô.', 'Vậy mà khi con trai bị bắt đi, chú lập tức lao ra biển lớn để tìm.', 'Trên đường đi, chú gặp cá mập, gặp bầy sứa rồi lạc vào miệng cá voi.', 'Xem đến đoạn hai bố con ôm nhau sau bao gian nan ấy, em quay sang nắm tay bố mình.', 'Bể cá nhà em có bảy con cá vàng.'],
      ['tiếng sáo đầu tiên', 'Ông tặng em cây sáo trúc nhân dịp em lên mười tuổi.', 'Hôm đầu, em phồng má thổi mãi mà sáo chỉ kêu phì phì.', 'Ông bảo đặt môi nhẹ thôi, hơi ra phải đều như ru em bé ngủ.', 'Em làm theo lời ông, bỗng một tiếng sáo trong vắt bật ra.', 'Mừng quá, em thổi đi thổi lại mỗi một nốt ấy suốt cả buổi chiều.', 'Bụi trúc đầu ngõ vừa bị gió bão quật đổ.']],
    u5: [
      ['bà nội của em', 'Bà nội em năm nay đã bảy mươi tuổi.', 'Nhìn từ xa, ai cũng nhận ra bà nhờ dáng nhỏ nhắn và chiếc nón lá cũ.', 'Đến gần, người ta lại nhớ nụ cười móm mém, hiền hậu của bà.', 'Nụ cười ấy, em gặp mỗi chiều khi bà đứng đợi em ở cổng.', 'Cũng ở chiếc cổng đó, bà từng đợi bố em suốt những năm bố còn đi học.', 'Nhà bên vừa sơn lại tường màu xanh nhạt.'],
      ['chú thợ cắt tóc đầu ngõ', 'Chú Thịnh mở quán cắt tóc dưới gốc bàng đầu ngõ.', 'Khách vừa ngồi xuống ghế, chú đã giũ tấm khăn trắng quàng qua vai.', 'Khăn quàng xong, chiếc kéo trong tay chú bắt đầu kêu lách tách như chim hót.', 'Khi tiếng lách tách ấy ngừng lại, mái tóc đã gọn gàng, không một chỗ nham nhở.', 'Lúc này, chú mới đưa chiếc gương tròn cho khách soi, mỉm cười chờ đợi.', 'Quán nước bên kia đường mở cửa đến tận khuya.'],
      ['chiếc áo mưa của chị Hà', 'Tan học, trời đổ mưa rào, bé Thu lớp Một đứng khóc dưới mái hiên.', 'Thấy vậy, chị Hà lớp 5C chạy lại hỏi chuyện.', 'Biết mẹ bé đến muộn, chị lấy chiếc áo mưa trong cặp khoác cho em.', 'Khoác áo xong, hai chị em ngồi chơi oẳn tù tì.', 'Lúc mẹ đến, bé Thu không còn khóc nữa mà đang cười khanh khách.', 'Hôm qua, trời nắng to từ sáng đến chiều.'],
      ['quầy rau không người bán', 'Đầu thôn em có một quầy rau không có người bán.', 'Rau được bó sẵn, bên cạnh là tấm bìa ghi giá tiền.', 'Ai mua thì bỏ tiền vào chiếc hộp gỗ đặt ngay dưới tấm bìa ấy.', 'Cuối ngày, chủ quầy ra mở hộp, lần nào số tiền cũng đủ.', 'Cô bảo: “Quầy này bán rau, nhưng thứ quý nhất ở đây là lòng tin.”', 'Rau muống luộc chấm tương ăn rất ngon.']],
    u6: [
      ['hội đua thuyền đầu xuân', 'Sáng mùng Bốn Tết, hai bên bờ sông đã chật kín người.', 'Một hồi trống vang lên, sáu chiếc thuyền cùng lao khỏi vạch xuất phát.', 'Lúc đầu, thuyền làng Thượng dẫn trước một quãng khá xa.', 'Nhưng đến khúc ngoặt, thuyền làng Hạ bất ngờ bứt lên ngang bằng.', 'Hai thuyền chạm đích gần như cùng lúc, cả bờ sông vỡ oà trong tiếng hò reo.', 'Thuyền đánh cá thường ra khơi lúc nửa đêm.'],
      ['nghề làm muối', 'Nghề làm muối bắt đầu khi trời còn chưa sáng.', 'Người làm muối dẫn nước biển vào những ô ruộng phẳng lì.', 'Nắng lên cao, nước trong ô ruộng bốc hơi dần, để lại một lớp hạt trắng.', 'Đến chiều, họ cào lớp hạt trắng ấy thành từng đống như những chiếc nón úp.', 'Khi mặt trời lặn, những gánh muối nặng trĩu nối nhau về kho.', 'Bãi tắm quê em mùa hè rất đông du khách.'],
      ['buổi chia tay Y Linh', 'Sáng nay, lớp em tiễn bạn Y Linh theo bố mẹ về lại Tây Nguyên.', 'Cả lớp tặng bạn một cuốn sổ, trang nào cũng có chữ kí và hình vẽ.', 'Nhận cuốn sổ, Y Linh mở cặp lấy ra một chiếc vòng tay bạn tự đan.', 'Bạn đeo chiếc vòng ấy vào tay em, dặn: “Nhìn vòng thì nhớ mình nhé!”', 'Xe đi khuất rồi, em vẫn đứng xoay mãi chiếc vòng, vừa buồn vừa ấm lòng.', 'Hai đầu voi bằng gỗ được bày ở bảo tàng.'],
      ['chuyến đi làng dệt', 'Chủ nhật tuần tới, lớp 5A sẽ đến thăm làng dệt thổ cẩm.', 'Đúng bảy giờ, cả lớp tập trung ở cổng trường và điểm danh.', 'Điểm danh xong, xe đưa cả đoàn đến làng dệt, đi hết khoảng một tiếng.', 'Đến nơi, các bạn nghe giới thiệu về nghề rồi thử ngồi vào khung cửi.', 'Mười một giờ, cả lớp chụp ảnh lưu niệm và lên xe trở về.', 'Tháng trước, nhà trường vừa thay bộ bàn ghế mới.']],
    u7: [
      ['nên đọc sách mỗi ngày', 'Em tán thành ý kiến: mỗi bạn nên đọc sách ít nhất mười lăm phút một ngày.', 'Trước hết, đọc sách giúp ta biết thêm nhiều điều mà ở lớp chưa có thời gian học.', 'Không những thế, đọc nhiều còn làm vốn từ giàu thêm, viết văn dễ hơn.', 'Lí do cuối cùng là việc này không hề khó: mười lăm phút chỉ bằng một lần ta xem hoạt hình.', 'Vì những lẽ đó, ngay tối nay, các bạn hãy thử mở một cuốn sách nhé!', 'Hiệu sách đầu phố mở cửa đến chín giờ tối.'],
      ['anh Kim Đồng', 'Kim Đồng tên thật là Nông Văn Dền, quê ở Cao Bằng.', 'Mới hơn mười tuổi, anh đã theo cách mạng, nhận việc đưa thư và canh gác.', 'Một sáng tháng 2 năm 1943, khi đang canh gác, anh thấy quân địch kéo đến.', 'Anh đánh lạc hướng cho giặc nổ súng, nhờ tiếng súng ấy mà các cán bộ kịp rút lên rừng.', 'Anh ngã xuống khi mới mười bốn tuổi, và tên anh nay được đặt cho nhiều ngôi trường.', 'Mùa hè, nước suối ở vùng núi rất mát.'],
      ['cây cầu của cụ Bảy', 'Ngày trước, muốn đến trường, học trò làng em phải lội qua một con ngòi.', 'Thấy thế, cụ Bảy cùng mấy ông trong xóm bàn nhau bắc cầu.', 'Người góp tre, người góp gỗ, nửa tháng sau cây cầu đã nối liền hai bờ.', 'Cầu xong, cụ Bảy tự tay trồng ở hai đầu cầu hai khóm hoa giấy.', 'Nay cụ đã đi xa, nhưng cứ qua cầu thấy hoa nở, ai cũng nhắc tên cụ.', 'Cá rô đồng rán giòn là món em rất thích.'],
      ['buổi thăm bác thương binh', 'Ngày 27 tháng 7, lớp em đến thăm bác Quyết, một thương binh trong xóm.', 'Vừa thấy chúng em ở cổng, bác chống nạng ra tận nơi đón.', 'Bác rót nước mời rồi kể chuyện những đêm mở đường trong rừng.', 'Nghe kể xong, Tuấn hỏi bác có tiếc khi để lại một chân ở chiến trường không.', 'Bác lắc đầu, đáp: “Bác chỉ tiếc những người bạn không về.”', 'Con đường trong xóm em vừa được trải nhựa.']],
    u8: [
      ['không xem điện thoại trong bữa cơm', 'Em không đồng tình với việc vừa ăn cơm vừa xem điện thoại.', 'Thứ nhất, mắt dán vào màn hình thì ta ăn mà chẳng biết món gì ngon.', 'Thứ hai, bữa cơm là lúc cả nhà trò chuyện, ai cũng xem điện thoại thì ai nghe ai nói.', 'Biết vậy rồi mà vẫn sợ lỡ việc gấp thì ta bật chuông, để điện thoại ở bàn bên.', 'Tóm lại, từ hôm nay, mọi người hãy cất điện thoại trước khi ngồi vào mâm nhé!', 'Chiếc điện thoại mới của chị em có màu tím.'],
      ['chuyến đi của một chai nhựa', 'Một chai nhựa bị vứt ra đường sẽ bắt đầu một chuyến đi dài.', 'Trước tiên, nước mưa cuốn nó xuống cống rồi ra sông.', 'Theo dòng sông, nó trôi ra biển, lênh đênh nhiều năm trên sóng.', 'Nắng và sóng làm nó vỡ thành những mảnh li ti mà cá tưởng là thức ăn.', 'Thế rồi, những con cá ấy lại có thể nằm trên mâm cơm của chính chúng ta.', 'Mật ong rừng thường có màu vàng sẫm.'],
      ['người bạn qua thư', 'Tháng trước, em nhận được thư của Ha-ru, một bạn học sinh Nhật Bản.', 'Trong thư, bạn kể về mùa tuyết và tặng em một con hạc giấy.', 'Em treo con hạc ấy trước cửa sổ rồi viết thư trả lời ngay.', 'Thư của em kể về hoa đào ngày Tết, kèm một chiếc lá bồ đề ép khô.', 'Giờ thì ngày nào em cũng ngóng bác đưa thư, mong biết Ha-ru có thích chiếc lá không.', 'Tủ lạnh nhà em vừa được sửa hôm qua.'],
      ['bể nước mưa của trường', 'Nhà trường vừa lắp một bể lớn để hứng nước mưa.', 'Nước từ mái nhà chảy theo ống, qua một lớp lưới lọc rồi xuống bể.', 'Nước trong bể được dùng để tưới cây và lau sân.', 'Nhờ vậy, chỉ sau một tháng, tiền nước của trường giảm hẳn.', 'Số tiền tiết kiệm được ấy, trường mua hai mươi cây con về trồng.', 'Các bạn lớp Một mặc áo đồng phục màu trắng.']]
  };
  function caud(d) { return d.slice(1, 6); }
  function doanVan(L) { return '<div class="g-eg" style="text-align:left;line-height:1.7">' + L.join(' ') + '</div>'; }
  function doanXep(u) { var r = tui(DOAN5[u]); return function () { var d = r(), L = caud(d); return xep('Xếp các câu thành đoạn văn kể (tả, nói) về <b>' + d[0] + '</b>:', L, doanVan(L) + 'Mẹo: tìm câu mở đầu trước, rồi nhìn các từ nối câu sau với câu trước.', { doan: 1, finish: function (a) { return a.join(' '); }, key: 'dx' + u + d[0] }); }; }
  function doanLac(u) {   /* chạm câu không cùng ý với cả đoạn */
    var r = tui(DOAN5[u]);
    return function () {
      var d = r(), L = caud(d), p = rnd(2, 4), T = L.slice(0, p).concat([d[6]], L.slice(p));
      return { type: 'tap', prompt: 'Đoạn văn nói về <b>' + d[0] + '</b>. Chạm vào <b>một câu lạc ý</b>, cần bỏ đi:', tokens: T, correct: [p], end: '\u200b', explain: 'Các câu khác đều nói về ' + d[0] + '. Câu <b>“' + d[6] + '”</b> nói sang chuyện khác nên cần bỏ.', key: 'dl' + u + d[0] };
    };
  }
  function doanCho(u) {   /* một câu bị lấy ra: chạm câu đứng ngay trước chỗ của nó */
    var r = tui(DOAN5[u]);
    return function () {
      var d = r(), L = caud(d), k = rnd(1, 3), con = L.filter(function (_, i) { return i !== k; });
      return { type: 'tap', prompt: 'Câu sau bị lấy ra khỏi đoạn văn:' + eg('<b>' + L[k] + '</b>') + 'Chạm vào câu đứng <b>ngay trước</b> chỗ cần đặt lại câu ấy:', tokens: con, correct: [k - 1], end: '\u200b', explain: 'Đoạn văn đủ là: ' + doanVan(L.map(function (c, i) { return i === k ? '<b>' + c + '</b>' : c; })), key: 'dc' + u + d[0] + k };
    };
  }
  function doanKet(u) {   /* chọn câu kết hợp với đoạn */
    var r = tui(DOAN5[u]);
    return function () { var d = r(), L = caud(d), o = shuffle(DOAN5[u].filter(function (x) { return x !== d; })); return chon('Chọn câu <b>kết thúc</b> phù hợp cho đoạn văn:', L[4], [o[0][5], o[1][5]], 'Câu kết phải nối tiếp ý của câu đứng trước: “' + L[3] + '”.', { v: doanVan(L.slice(0, 4).concat(['…'])), l: 'list', k: 'dk' + u + d[0] }); };
  }
  function doanMo(u) {
    var r = tui(DOAN5[u]);
    return function () { var d = r(), L = caud(d), o = shuffle(DOAN5[u].filter(function (x) { return x !== d; })); return chon('Chọn câu <b>mở đầu</b> phù hợp cho đoạn văn:', L[0], [o[0][1], o[1][1]], 'Câu mở đầu giới thiệu điều sẽ nói tới: <b>' + d[0] + '</b>.', { v: doanVan(['…'].concat(L.slice(1))), l: 'list', k: 'dm' + u + d[0] }); };
  }

  /* ---------- 16. Thành ngữ, tục ngữ theo chủ điểm: câu (tiếng ẩn trong dấu *)|hai tiếng nhiễu|nghĩa|tình huống|nhóm nghĩa gần (hai câu chung nhóm không đứng cùng một câu hỏi) ---------- */
  var TN5 = {
    u1: dongs(`
Trẻ người non *dạ*|gan, lòng|còn ít tuổi nên suy nghĩ chưa chín chắn|Cu Bi sáu tuổi nghe bạn rủ là trốn mẹ đi chơi xa. Ông bảo: “Cháu còn nhỏ, chưa biết nghĩ.”|
Tre già *măng* mọc|trúc, lúa|lớp người trước lui về thì có lớp người sau thay thế|Các cụ trong đội trống làng nghỉ dần, đã có lũ trẻ học đánh trống để nối tiếp.|
Trẻ lên ba, cả nhà học *nói*|múa, viết|em bé bắt đầu biết phát âm, ai nấy đều vui và bắt chước theo|Bé Na bi bô từng tiếng, bố mẹ, ông bà cứ nhại theo rồi cười.|
Chị ngã em *nâng*|cười, nhìn|người ruột thịt giúp nhau khi gặp khó khăn|Thấy Mai ốm, cậu út Hùng tự nấu cháo, rửa bát và chép bài giúp.|a
Con có cha như nhà có *nóc*|cửa, vách|có bố làm chỗ dựa, gia đình mới vững vàng|Những đêm mưa bão, có bố chằng mái, chèn cửa, mấy mẹ con thấy yên tâm hẳn.|b
Học ăn, học nói, học *gói*, học mở|viết, may|phải rèn từ cách giao tiếp, cư xử nhỏ nhất|Bà dạy Mai từ cách mời cơm, thưa gửi đến cách đưa đồ vật bằng hai tay.|c
Như *hình* với bóng|trăng, đèn|luôn ở bên nhau, không rời|Lan và Vy đi học cùng, về cùng, chơi gì cũng có nhau.|d
Vui như *Tết*|nắng, hoa|hết sức phấn khởi, rộn ràng|Nghe tin bố đi công tác xa sắp về, mấy chị em nhảy múa, cười nói khắp nhà.|
Dạy con từ thuở còn *thơ*|mơ, thương|phải uốn nắn trẻ nhỏ càng sớm càng tốt|Bé Tôm mới lên bốn, mẹ đã tập cho bé tự cất đồ chơi và nói lời cảm ơn.|c
Trẻ cậy cha, già cậy *con*|bạn, nhà|lúc nhỏ nhờ bố mẹ nuôi, về sau lại chăm lo cho bố mẹ|Ngày xưa ông nuôi bố khôn lớn, nay ông yếu, bố ngày ngày chăm ông từng bữa.|b
Anh em như thể tay *chân*|mắt, áo|người ruột thịt gắn bó, không thể tách rời|Hai cậu bé sinh đôi cãi nhau, bà khuyên: “Các cháu là ruột thịt, phải thương nhau.”|a
Bạn *nối* khố|may, vá|chơi thân với nhau từ lúc còn bé, nghèo khó|Ông nội và ông Tư chăn trâu chung, lớn lên mỗi người một nơi mà vẫn thân như xưa.|d`),
    u2: dongs(`
Rừng *vàng* biển bạc|xanh, núi|đất nước ta giàu của cải thiên nhiên, rất quý giá|Cô kể nước ta có nhiều gỗ quý, nhiều mỏ than, lại sẵn tôm cá.|
Lên *thác* xuống ghềnh|núi, đồi|trải qua nhiều gian nan, vất vả|Chở được thuyền hàng về xuôi, bác lái đò đã qua bao khúc sông hiểm trở.|
Non xanh nước *biếc*|sâu, mát|cảnh thiên nhiên tươi đẹp|Đứng trên đèo, cả nhà trầm trồ trước đồi núi mướt cây và mặt hồ trong vắt.|
Mưa thuận gió *hoà*|bay, xa|thời tiết tốt lành, có lợi cho mùa màng|Năm nay không hạn hán, không bão lụt, lúa nhà nào cũng được mùa.|a
Góp gió thành *bão*|mây, mưa|gom nhiều cái nhỏ sẽ được cái lớn|Mỗi bạn bỏ ống hai nghìn đồng, cuối năm cả lớp mua được một tủ sách.|
Nước chảy *đá* mòn|cát, gỗ|bền bỉ, kiên trì thì việc khó cũng xong|Ngày nào Hà cũng tập đàn nửa tiếng, sau hai năm em đã chơi được bản nhạc khó.|
Chớp đông nhay nháy, *gà* gáy thì mưa|chim, vịt|kinh nghiệm nhìn trời để đoán thời tiết sắp xấu|Đêm thấy đằng xa loé sáng liên hồi, ông bảo sáng mai nhớ mang ô.|a
Chân trời góc *biển*|núi, vườn|nơi rất xa xôi|Chú Sáu là thuỷ thủ, quanh năm đi tới những nơi xa tít tắp.|
Mưa như *trút* nước|uống, nấu|hạt rất dày, rất to, ào ạt đổ xuống|Vừa ra khỏi cổng trường, trời đổ ào ào, mười bước đã không nhìn rõ mặt nhau.|a
Nắng tốt *dưa*, mưa tốt lúa|chè, hoa|mỗi loại cây hợp với một kiểu thời tiết|Trời khô ráo, bác Tư mừng cho ruộng bí, còn bà Năm lại lo ruộng mạ thiếu nước.|a
Nhanh như *cắt*|cá, mây|hết sức mau lẹ|Quả bóng vừa bay tới, thủ môn đã lao người ôm gọn.|
Khoẻ như *voi*|mèo, hươu|có sức lực hơn người|Anh Lực một mình vác bao thóc nặng bảy mươi ki-lô-gam lên gác.|`),
    u3: dongs(`
Học thầy không tày học *bạn*|trò, sách|nên học hỏi cả những người cùng lứa với mình|Minh học được cách vẽ sơ đồ giải toán rất hay từ Nam ngồi bên.|
Đi một ngày đàng, học một *sàng* khôn|thúng, sân|đến nhiều nơi thì hiểu biết thêm nhiều điều|Sau chuyến đi Huế, Linh biết thêm bao điều về lăng tẩm, món ăn, giọng nói nơi ấy.|
Có công mài *sắt*, có ngày nên kim|đá, dao|kiên trì thì việc khó mấy cũng thành công|Tay bị tật, Khoa vẫn tập viết từng nét, sau một năm chữ em đẹp nhất lớp.|a
Học đi đôi với *hành*|chơi, nghe|biết lí thuyết rồi thì phải tập làm|Học xong bài về cây xanh, cả lớp ra vườn tự tay ươm hạt, tưới cây.|
Không thầy đố mày làm *nên*|bài, nhà|đề cao công lao của người dạy dỗ mình|Đỗ vào đội tuyển, anh Quân nói: “Nếu không có cô dạy, em không làm được.”|b
Học một biết *mười*|năm, trăm|thông minh, từ điều ít ỏi suy ra được nhiều điều|Cô chỉ giảng một bài mẫu mà Tuệ tự làm được cả những bài khó hơn.|
Văn hay chữ *tốt*|to, xinh|bài viết hấp dẫn, nét bút lại đẹp|Bài của Trâm lời lẽ hấp dẫn, nét bút đều tăm tắp, cô đem cho cả lớp xem.|
*Thua* keo này, bày keo khác|Thắng, Được|thất bại lần này thì làm lại lần khác, không nản|Trượt giải cờ vua năm nay, Hiếu lại bắt tay tập cho giải năm sau.|a
Chín người *mười* ý|hai, năm|mỗi người một ý, khó thống nhất|Cả tổ bàn xem vẽ gì lên báo tường, bạn nào cũng muốn theo ý mình.|
Nói như *vẹt*|ve, gà|nhắc lại trơn tru mà không hiểu gì|Tú đọc vanh vách quy tắc, nhưng hỏi vì sao thì không trả lời được.|
Muốn biết phải hỏi, muốn *giỏi* phải học|khoẻ, vui|chịu khó tìm tòi, rèn luyện thì mới tiến bộ|Hễ có chỗ nào chưa rõ, Ngân lại giơ tay nhờ cô giảng rồi về nhà đọc thêm.|
Kính thầy *yêu* bạn|nhớ, tìm|lễ phép với người dạy mình, thân ái với mọi người trong lớp|Ở trường, Phương luôn lễ phép chào hỏi cô giáo và vui vẻ giúp đỡ cả lớp.|b`),
    u4: dongs(`
Khéo tay hay *làm*|múa, nói|giỏi việc thủ công lại chăm chỉ|Chị Tâm rảnh là đan len, cắm hoa, món nào cũng xinh xắn.|
Rồng bay *phượng* múa|công, hạc|nét chữ, nét vẽ đẹp, uốn lượn|Ngày Tết, ông đồ viết chữ, nét bút lượn lên lượn xuống mềm mại vô cùng.|b
Trăm hay không bằng *tay* quen|mắt, miệng|lí thuyết giỏi vẫn thua người làm nhiều cho thạo|Đọc bao nhiêu sách dạy nặn gốm, anh vẫn thua bác thợ ngày nào cũng làm.|a
Thiên biến *vạn* hoá|trăm, mười|thay đổi rất nhiều kiểu|Chỉ một tờ giấy, qua tay chú hề bỗng thành con chim, bông hoa rồi cái mũ.|
Mười phân *vẹn* mười|chia, còn|hoàn toàn tốt đẹp, không thiếu gì|Bức tranh có bố cục đẹp, màu hài hoà, ý tưởng lại hay, ai cũng khen hết lời.|b
Một nghề cho chín còn *hơn* chín nghề|kém, bằng|nên thạo hẳn một việc, đừng làm nhiều việc nửa vời|Chú học đàn, học vẽ, học may đều bỏ dở. Ông khuyên chú theo hẳn một việc.|a
Vẽ rắn thêm *chân*|mắt, đuôi|làm điều thừa nên hỏng cả việc|Bức tranh đã đẹp, Bo tô mấy đám mây tím chèn lên mặt người, thế là hỏng.|
Múa *rìu* qua mắt thợ|quạt, lửa|khoe tài trước người giỏi hơn mình nhiều|Mới học đàn một tuần, Tí đã đòi trổ tài trước một nghệ sĩ nổi tiếng.|
Hát hay không *bằng* hay hát|phải, cần|mạnh dạn, chăm tập quý hơn có giọng tốt mà ngại ngùng|Giọng Vân không đặc biệt nhưng lần nào lớp có văn nghệ, bạn cũng xung phong.|
Đàn gảy tai *trâu*|mèo, voi|nói điều hay cho người không hiểu thì vô ích|Anh say sưa giảng về nhạc cổ điển, còn cu Tí chẳng hiểu gì, chỉ ngồi ngáp.|
Đẹp như *tranh*|chữ, nhạc|trông vô cùng thích mắt|Con đường làng mùa hoa gạo khiến ai đi qua cũng dừng lại chụp ảnh.|b
Nhất nghệ tinh, nhất *thân* vinh|nhà, trường|giỏi hẳn một nghề thì được vẻ vang, trọng vọng|Nhờ làm đèn lồng khéo nhất vùng, chú Năm được mời đi biểu diễn ở nhiều nước.|a`),
    u5: dongs(`
Lá lành đùm lá *rách*|xanh, non|người đủ đầy giúp đỡ người khó khăn|Trường em góp sách vở, quần áo gửi các bạn vùng lũ.|a
Thương người như thể thương *thân*|nhà, cha|chăm lo cho mọi người như cho chính mình|Thấy cụ già đi lạc run vì lạnh, chị khoác áo của mình cho cụ rồi đưa cụ về.|ab
Môi hở *răng* lạnh|tai, tay|người thân thiết phải che chở nhau|Hai nhà sát vách, nhà này gặp chuyện thì nhà kia cũng khó yên.|a
Một miếng khi đói bằng một *gói* khi no|túi, nồi|giúp đúng lúc khó khăn mới thật quý|Giữa lúc nhà Mận hết gạo vì bão, bơ gạo của bác hàng xóm quý vô cùng.|a
Đẹp người đẹp *nết*|áo, mặt|vẻ ngoài và tính tình đều đáng mến|Cô Thảo xinh xắn, lại hiền lành, hay giúp người nên cả xóm ai cũng quý.|c
Tốt *gỗ* hơn tốt nước sơn|đá, đất|phẩm chất bên trong quý hơn vẻ ngoài|Chiếc cặp cũ kĩ mà rất bền, còn chiếc cặp bóng bẩy mới dùng đã rách.|c
Lời nói chẳng mất tiền *mua*|trao, thuê|nên cư xử lịch sự, dùng từ dễ nghe|Bà nhắc Tú: “Nhờ ai việc gì, cháu nhớ thưa gửi cho nhẹ nhàng.”|
Đói cho *sạch*, rách cho thơm|no, vui|dù nghèo vẫn giữ mình ngay thẳng, thật thà|Nhà khó khăn, nhặt được ví tiền, Sơn vẫn đem trả người đánh mất.|
Một nắng hai *sương*|mưa, mây|làm lụng vất vả từ sáng sớm đến tối mịt|Bố mẹ ra đồng khi gà vừa gáy, tối mịt mới về.|
Chung lưng đấu *cật*|tay, vai|cùng góp sức làm việc|Cả xóm người xúc cát, người đóng cọc, đắp xong con đê trong một đêm.|
Ở *hiền* gặp lành|xa, gần|sống tốt thì sẽ nhận được điều tốt|Cô bé hay giúp mọi người, đến khi hoạn nạn, ai cũng chạy đến giúp cô.|ac
Kính già yêu *trẻ*|bạn, nhà|lễ phép với người cao tuổi, thương mến em bé|Trên xe, anh Long nhường ghế cho một cụ bà rồi bế giúp một em bé.|b`),
    u6: dongs(`
Quê cha đất *tổ*|làng, nước|nơi ông bà, cụ kị mình sinh sống từ lâu đời|Dù lập nghiệp ở xa, giỗ nào bác cũng về ngôi làng các cụ từng sống.|a
Nhập gia tuỳ *tục*|khách, chủ|đến đâu thì theo nếp sống ở đó|Đến chơi nhà bạn ở vùng cao, Huy cũng ngồi ghế mây, nắm xôi bằng tay như cả nhà.|
Đất lành *chim* đậu|bướm, cây|nơi tốt đẹp thì nhiều người tìm đến ở|Vùng quê yên bình, dễ làm ăn nên mỗi năm lại thêm nhiều gia đình chuyển đến.|
Bán anh em *xa*, mua láng giềng gần|đông, giàu|hàng xóm giúp nhau kịp thời nên rất đáng quý|Nửa đêm bà ốm, các cô chú ở xa chưa về kịp, may có bác hàng xóm đưa bà đi viện.|
Đất khách quê *người*|nhà, ta|nơi xa lạ, không phải chỗ mình sinh ra|Sang nước ngoài học, mấy tháng đầu chị Ngân nhớ nhà vì chẳng quen ai.|a
Đông như trẩy *hội*|quả, thi|người kéo đến nườm nượp|Ngày khai trương công viên, người đi chật kín các lối.|
Thẳng cánh *cò* bay|diều, ong|đồng ruộng rộng mênh mông|Đứng ở đầu làng nhìn ra, ruộng lúa chạy mãi đến tận chân trời.|
Muôn *màu* muôn vẻ|hoa, nhà|rất phong phú, nhiều kiểu khác nhau|Ở hội chợ, váy áo của các dân tộc mỗi bộ một kiểu, không bộ nào giống bộ nào.|
Mùa nào *thức* nấy|áo, gió|thời gian nào trong năm cũng có món ngon riêng|Hè có vải, thu có hồng, đông có cam, vườn bà lúc nào cũng có quả.|
Của một đồng, công một *nén*|cân, xe|món quà nhỏ nhưng tấm lòng người tặng rất quý|Bà đi bộ năm cây số chỉ để mang cho cháu mấy quả na trong vườn.|
Lá rụng về *cội*|cành, sân|người đi xa cuối cùng cũng muốn về quê|Sống ở nước ngoài bốn mươi năm, về già ông Bảy trở lại làng cũ.|a
Cơm dẻo canh *ngọt*|cua, xanh|bữa ăn ngon do nấu khéo|Bữa tối mẹ nấu tuy giản dị mà món nào cũng vừa miệng, ai cũng ăn thêm bát nữa.|`),
    u7: dongs(`
Uống nước nhớ *nguồn*|sông, giếng|biết ơn người đem lại điều tốt đẹp cho mình|Ngày 27 tháng 7, lớp em quét dọn và thắp hương ở nghĩa trang liệt sĩ.|a
Con Rồng cháu *Tiên*|Phượng, Hổ|người Việt Nam có chung nguồn gốc cao quý|Nghe chuyện Lạc Long Quân và Âu Cơ, Nam tự hào về nguồn gốc dân tộc mình.|a
Tôn sư trọng *đạo*|trò, lớp|lễ phép với thầy cô, đề cao việc dạy học|Ngày 20 tháng 11, học trò cũ tóc đã bạc vẫn về thăm thầy.|a
Vào sinh ra *tử*|trận, cửa|trải qua nhiều nguy hiểm đến tính mạng|Ông kể về những đồng đội từng cùng ông vượt qua bao trận đánh ác liệt.|c
Gan vàng dạ *sắt*|đồng, bạc|dũng cảm, kiên định, không gì lay chuyển|Bị giặc tra tấn, chị vẫn không khai một lời.|c
Đồng sức đồng *lòng*|tay, nhà|cùng một ý chí, cùng nhau làm việc|Vua tôi nhà Trần trên dưới một ý nên ba lần đánh thắng quân Nguyên.|b
Một cây làm chẳng nên *non*|nhà, vườn|lẻ loi thì khó thành việc lớn|Nam định tự dựng cả sân khấu, loay hoay mãi không xong. Có cả lớp giúp, một giờ là xong.|b
Giặc đến nhà, đàn bà cũng *đánh*|chạy, khóc|khi đất nước bị xâm lược, ai cũng đứng lên bảo vệ|Nghe chuyện hai chị em bà Trưng cưỡi voi ra trận, Hoa thấy thật tự hào.|c
Con hơn cha là nhà có *phúc*|tiền, của|lớp sau giỏi giang vượt lớp trước là điều đáng mừng|Bố là thợ xây, con trai nay thiết kế được cả toà nhà. Bố cười rất tươi.|
Cây có cội, nước có *nguồn*|dòng, bờ|ai cũng có tổ tiên, gốc gác|Ông giở cuốn gia phả, chỉ cho các cháu xem tên từng đời trong dòng họ.|a
Dời *non* lấp biển|nhà, sông|sức mạnh to lớn, làm được việc phi thường|Hàng nghìn người cùng đào đất, chỉ vài tháng đã có con kênh dài mấy chục cây số.|b
Chân cứng đá *mềm*|bay, xanh|mạnh khoẻ, vượt qua mọi gian khổ trên đường|Tiễn con lên đường nhập ngũ, bà chúc con đi bình an, khoẻ mạnh.|`),
    u8: dongs(`
Bốn biển một *nhà*|bờ, sông|người khắp thế giới đều như anh em|Trại hè có bạn đến từ mười nước, sau một tuần ai cũng quý mến nhau như ruột thịt.|a
Thuận vợ thuận chồng, tát Biển Đông cũng *cạn*|đầy, sâu|hai người cùng nhà đồng lòng thì việc lớn mấy cũng làm được|Hai cô chú tay trắng lập nghiệp, cùng bàn bạc, cùng làm, nay đã có trang trại lớn.|
Tích tiểu thành *đại*|tài, tiền|gom góp dần những thứ nhỏ thì sẽ có thứ lớn|Mỗi ngày nhặt vài chiếc vỏ chai, cuối năm chi đội đổi được hai chục cây xanh.|
Năm châu bốn *biển*|sông, nhà|khắp mọi nơi trên thế giới|Vận động viên từ mọi miền trên Trái Đất đều về dự thế vận hội.|a
Tấc đất tấc *vàng*|đồng, gạo|ruộng vườn vô cùng quý giá|Bác Ba không bỏ trống góc vườn nào, chỗ trồng rau, chỗ trồng chuối.|b
Một con ngựa đau, cả tàu bỏ *cỏ*|chạy, nước|một người gặp nạn, cả tập thể lo lắng, chia sẻ|Bạn Hiền nằm viện, cả lớp chẳng ai muốn nô đùa, thay nhau vào thăm bạn.|
Nước đổ lá *khoai*|chuối, bàng|nói bao nhiêu cũng không có tác dụng|Mẹ nhắc đi nhắc lại chuyện tắt đèn khi ra khỏi phòng, vậy mà Bin vẫn quên.|
Nhà sạch thì mát, *bát* sạch ngon cơm|nồi, tay|giữ vệ sinh thì sống dễ chịu, ăn uống thích thú|Quét dọn căn bếp, rửa xong chồng đĩa, mọi người ngồi ăn mà thấy vừa miệng hẳn.|
Trời yên biển *lặng*|xanh, sâu|mọi thứ êm ả, không có sóng gió|Bão tan, ngư dân lại chuẩn bị lưới cho chuyến ra khơi.|
Trăm nghe không bằng một *thấy*|nói, hỏi|tự mắt nhìn đáng tin hơn lời kể của người khác|Được kể mãi về hang động ấy, đến khi vào tận nơi, Khánh mới thực sự sững sờ.|
Tiếng *lành* đồn xa|trống, cười|việc tốt thì được nhiều người khắp nơi biết đến|Quán cô Tư nấu ngon lại thật thà, chẳng cần quảng cáo mà khách khắp nơi tìm đến.|
Trồng cây gây *rừng*|vườn, gió|góp sức làm cho đất trống xanh trở lại|Mỗi mùa xuân, cả xã ra quân phủ xanh những quả đồi trọc.|b`)
  };
  function tnCau(x) { return x[0].replace(/\*/g, ''); }
  function tnGan(a, b) { return (a[4] || '').split('').some(function (c) { return (b[4] || '').indexOf(c) >= 0; }); }
  function tnKhac(x, L, n) { var o = []; shuffle(L).forEach(function (y) { if (o.length < n && y !== x && !tnGan(x, y) && !o.some(function (z) { return tnGan(z, y); })) o.push(y); }); return o; }   /* n câu khác, không gần nghĩa nhau */
  function tnNoi(u) { var r = tui(TN5[u]); return function () { var x = r(), L = [x].concat(tnKhac(x, TN5[u], 3)); return noi('Nối mỗi thành ngữ, tục ngữ với <b>nghĩa</b> của nó:', L.map(function (y) { return [tnCau(y), y[2]]; }), L.map(function (y) { return '<b>' + tnCau(y) + '</b>: ' + y[2]; }).join('.<br>') + '.', { key: 'tn' + u + L.map(tnCau).join() }); }; }
  function tnDien(u) { var r = tui(TN5[u]); return function () { var x = r(), h = x[0].match(/\*(.+)\*/)[1], S = x[1].split(',').map(function (y) { return y.trim(); }); return chon('Tiếng nào còn thiếu trong câu: <b>' + x[0].replace(/\*.+\*/, BLE) + '</b><br><small>(Nghĩa: ' + x[2] + ')</small>', h, S, 'Câu đúng: <b>' + tnCau(x) + '</b>. Nghĩa là ' + x[2] + '.', { k: 'td' + u }); }; }
  function tnCham(u) {   /* một tiếng bị viết nhầm */
    var r = tui(TN5[u]);
    return function () {
      var x = r(), h = x[0].match(/\*(.+)\*/)[1], s = pick(x[1].split(',')).trim(), p = x[0].split('*'), T = p[0].trim().split(/\s+/).filter(Boolean), i = T.length, d = (p[2].match(/^[,.]/) || [''])[0];
      T.push(s + d); p[2].slice(d.length).trim().split(/\s+/).filter(Boolean).forEach(function (w) { T.push(w); });
      return { type: 'tap', prompt: 'Câu dưới đây bị viết nhầm <b>một chỗ</b>. Chạm vào chỗ sai:<br><small>(Nghĩa đúng: ' + x[2] + ')</small>', tokens: T, correct: [i], end: '\u200b', explain: 'Câu đúng: <b>' + tnCau(x) + '</b>. Chỗ sai là “' + s + '”, phải là <b>“' + h + '”</b>.', key: 'tc' + u + x[0] + s };
    };
  }
  function tnXep(u) {   /* xếp các tiếng: chỉ chọn câu từ 4 đến 8 tiếng, không có tiếng lặp lại */
    var L = TN5[u].filter(function (x) { var T = tnCau(x).split(' '), K = T.map(function (w) { return w.toLowerCase().replace(/,/g, ''); }); return T.length >= 4 && T.length <= 9 && K.every(function (w, i) { return K.indexOf(w) === i; }); }), r = tui(L);
    return function () { var x = r(), c = tnCau(x), T = c.replace(/,/g, '').split(' '); return xep('Xếp các tiếng thành câu thành ngữ, tục ngữ có nghĩa là <b>“' + x[2] + '”</b>:', T, 'Câu đúng: <b>' + c + '</b>.', { accepts: [T].concat({ 'Anh em như thể tay chân': ['Anh em như thể chân tay'], 'Như hình với bóng': ['Như bóng với hình'], 'Lên thác xuống ghềnh': ['Lên ghềnh xuống thác'], 'Mưa thuận gió hoà': ['Mưa hoà gió thuận'], 'Con Rồng cháu Tiên': ['Con cháu Rồng Tiên'] }[c] || []).map(function (y) { return Array.isArray(y) ? y : y.split(' '); }), finish: function () { return c; }, key: 'tx' + u + c }); };
  }
  function tnTinh(u) { var r = tui(TN5[u]); return function () { var x = r(), L = [x].concat(tnKhac(x, TN5[u], 2)); return noi('Nối mỗi tình huống với câu <b>thành ngữ, tục ngữ</b> hợp nhất:', L.map(function (y) { return [y[3], tnCau(y)]; }), L.map(function (y) { return '<b>' + tnCau(y) + '</b>: ' + y[2]; }).join('.<br>') + '.', { key: 'tt' + u + L.map(tnCau).join() }); }; }
  function tnHuong(u) { var r = tui(TN5[u]); return function () { var x = r(), S = tnKhac(x, TN5[u], 2); return chon('Thành ngữ, tục ngữ nào hợp với tình huống này?', tnCau(x), S.map(tnCau), '<b>' + tnCau(x) + '</b> có nghĩa là ' + x[2] + '.', { v: eg(x[3]), l: 'list', k: 'th' + u }); }; }

  /* ---------- 17. Phần viết theo chủ điểm: dàn ý, các phần của bài, mở bài, kết bài, báo cáo, chương trình hoạt động, lí lẽ ---------- */
  /* dàn ý: [đề, các ý theo thứ tự]; mỗi ý có dấu hiệu trước sau nên chỉ một thứ tự đúng */
  var VDAN = {
    u1: [
      ['Kể lại chuyện “Rùa và Thỏ” theo lời của Rùa', 'Rùa tự giới thiệu và kể việc Thỏ thách chạy thi.', 'Thỏ chạy vượt lên, thấy chắc thắng nên nằm ngủ.', 'Rùa bền bỉ bò từng bước, đi qua chỗ Thỏ đang ngủ.', 'Rùa về đích trước, nói điều mình rút ra.'],
      ['Kể lại chuyện “Cây khế”', 'Giới thiệu hai anh em và cây khế của người em.', 'Chim đến ăn khế, hẹn trả ơn bằng vàng.', 'Người em theo chim ra đảo, chỉ lấy đầy chiếc túi nhỏ.', 'Người anh đổi lấy cây khế, may túi thật to nên rơi xuống biển.', 'Nêu điều em suy nghĩ sau câu chuyện.'],
      ['Kể chuyện tưởng tượng về chiếc bút chì bị bỏ quên', 'Bút chì giới thiệu về mình và cô chủ nhỏ.', 'Một buổi tan học, nó lăn xuống gầm bàn mà không ai hay.', 'Đêm ấy, nó nằm một mình, nhớ hộp bút ấm áp.', 'Sáng hôm sau, bác lao công quét lớp và nhặt được nó.', 'Cô chủ nhận lại bút, hứa sẽ giữ đồ dùng cẩn thận.'],
      ['Kể lại chuyện “Cóc kiện trời” theo lời của Gấu', 'Gấu kể về năm hạn hán, muôn loài khát khô.', 'Gấu cùng Cóc và các bạn lên thiên đình.', 'Cả bọn nấp sẵn, đánh thắng lính nhà trời.', 'Trời cho mưa, Gấu cùng các bạn vui mừng trở về.']],
    u2: [
      ['Tả dòng sông theo các buổi trong ngày', 'Giới thiệu dòng sông quê em.', 'Tả dòng sông lúc sáng sớm.', 'Tả dòng sông giữa trưa nắng.', 'Tả dòng sông khi chiều xuống.', 'Nêu tình cảm của em với dòng sông.'],
      ['Tả khu vườn theo thứ tự từ xa đến gần', 'Giới thiệu khu vườn của ông bà.', 'Từ xa nhìn lại: cả khu vườn là một màu xanh um.', 'Đến cổng vườn: hai hàng cau và giàn hoa giấy.', 'Vào giữa vườn: từng cây ăn quả, tiếng chim ríu rít.', 'Nêu cảm xúc của em lúc ra về.'],
      ['Tả con đường em đến trường', 'Giới thiệu con đường quen thuộc.', 'Tả đoạn đường từ cổng nhà em ra đầu xóm.', 'Tả hàng cây, dòng xe khi ra đến đường lớn.', 'Tả quang cảnh trước cổng trường.', 'Nêu tình cảm của em với con đường.'],
      ['Tả đêm trăng rằm ở quê', 'Giới thiệu đêm trăng em nhớ nhất.', 'Tả bầu trời lúc trăng vừa nhô lên khỏi luỹ tre.', 'Tả sân nhà, vườn cây khi trăng đã lên cao.', 'Nêu suy nghĩ của em khi đêm đã khuya.']],
    u3: [
      ['Viết báo cáo về việc trồng cây của tổ', 'Viết quốc hiệu, tiêu ngữ, nơi và ngày viết.', 'Viết tên báo cáo và người nhận báo cáo.', 'Nêu những việc tổ đã làm và kết quả.', 'Người viết kí và ghi rõ họ tên.'],
      ['Giới thiệu nhân vật Pi-nô-ki-ô', 'Nêu tên nhân vật và cuốn sách em vừa đọc.', 'Kể cậu bé được đẽo ra từ một khúc gỗ.', 'Kể những lần cậu trốn học, nói dối.', 'Kể cậu hối hận, cứu cha và thành cậu bé thật.', 'Nêu điều em học được từ nhân vật.'],
      ['Giới thiệu nhân vật Thánh Gióng', 'Nêu tên nhân vật và truyện cổ em đã đọc.', 'Kể cậu bé lên ba vẫn chưa biết nói, biết cười.', 'Kể cậu cất tiếng nói đầu tiên, xin đi đánh giặc.', 'Kể cậu lớn vụt thành tráng sĩ, phá tan quân giặc.', 'Nêu lí do em khâm phục nhân vật.'],
      ['Giới thiệu nhân vật Dế Mèn', 'Nêu tên nhân vật và cuốn sách của nhà văn Tô Hoài.', 'Kể Dế Mèn trêu chị Cốc, làm Dế Choắt chết oan.', 'Kể Dế Mèn ân hận, quyết sống khác đi.', 'Kể những chuyến đi xa và việc nghĩa Dế Mèn đã làm.', 'Nêu điều em học được từ nhân vật.']],
    u4: [
      ['Nêu cảm xúc về bài ca dao “Công cha như núi Thái Sơn”', 'Nêu tên bài ca dao và cảm xúc chung của em.', 'Nói về hình ảnh núi Thái Sơn ở câu thứ nhất.', 'Nói về hình ảnh nước trong nguồn ở câu thứ hai.', 'Nêu điều em tự nhắc mình sau khi đọc.'],
      ['Giới thiệu chú cá bố trong phim “Đi tìm Nê-mô”', 'Nêu tên phim và nhân vật em thích.', 'Kể nhân vật lúc đầu nhút nhát thế nào.', 'Kể chuyến đi tìm con đầy nguy hiểm.', 'Nêu cảm xúc của em khi hai bố con gặp lại nhau.'],
      ['Nêu cảm xúc về câu chuyện “Cây khế”', 'Nêu tên câu chuyện và ấn tượng chung của em.', 'Nêu cảm xúc khi người em chỉ được chia cây khế.', 'Nêu cảm xúc khi người anh gặp nạn vì lòng tham.', 'Nêu bài học em rút ra.'],
      ['Nêu cảm xúc về câu chuyện “Sự tích Hồ Gươm”', 'Nêu tên câu chuyện và cảm xúc chung của em.', 'Nói niềm vui khi nghĩa quân có gươm thần giúp sức.', 'Nói niềm tự hào khi đất nước sạch bóng quân thù.', 'Nêu suy nghĩ khi vua trả gươm cho Rùa Vàng.']],
    u5: [
      ['Tả chú thợ mộc đang đóng ghế', 'Giới thiệu chú thợ mộc ở xóm em.', 'Tả chú chọn gỗ, đo và kẻ mực.', 'Tả chú cưa, bào từng tấm gỗ đã đo.', 'Tả chú lắp các tấm gỗ thành chiếc ghế.', 'Nêu cảm nghĩ khi nhìn chiếc ghế đã xong.'],
      ['Tả em bé tập đi', 'Giới thiệu em bé nhà em.', 'Tả em vịn thành giường, chập chững đứng lên.', 'Tả em buông tay, bước những bước đầu tiên.', 'Tả em ngã xuống rồi lại cười, lồm cồm đứng dậy.', 'Nêu tình cảm của em với em bé.'],
      ['Tả cô giáo trong một giờ học', 'Giới thiệu cô giáo của em.', 'Tả cô lúc bước vào lớp, mỉm cười chào học sinh.', 'Tả cô lúc giảng bài trên bảng.', 'Tả cô đi từng bàn xem các bạn làm bài vừa giảng.', 'Nêu tình cảm của em khi giờ học kết thúc.'],
      ['Tả bác nông dân đi cấy', 'Giới thiệu bác nông dân em gặp ở quê.', 'Tả bác lội xuống ruộng, tay ôm bó mạ.', 'Tả đôi tay bác cấy từng khóm mạ thẳng hàng.', 'Tả bác ngồi nghỉ trên bờ khi ruộng đã cấy xong.', 'Nêu lòng biết ơn của em.']],
    u6: [
      ['Nêu cảm xúc về buổi chia tay một người bạn', 'Nêu sự việc: lớp em chia tay bạn Y Linh.', 'Kể lúc cả lớp tặng bạn cuốn sổ, lòng em bồi hồi.', 'Kể lúc bạn đeo vào tay em chiếc vòng để cảm ơn.', 'Nêu cảm xúc của em khi xe chở bạn đã đi xa.'],
      ['Nêu cảm xúc về lần đầu em lên sân khấu', 'Nêu sự việc: em được chọn hát trong lễ khai giảng.', 'Nói nỗi lo của em trước giờ diễn.', 'Nói cảm giác khi em cất tiếng hát đầu tiên.', 'Nói niềm vui khi cả trường vỗ tay.', 'Nêu điều em nhớ mãi sau buổi ấy.'],
      ['Viết chương trình cho buổi “Đổi sách cũ”', '8 giờ: khai mạc, giới thiệu buổi đổi sách.', '8 giờ 15 phút: các lớp bày sách, trao đổi sách.', '10 giờ: tổng kết, tặng quà cho gian sách đẹp.', '10 giờ 30 phút: dọn vệ sinh rồi ra về.'],
      ['Viết chương trình hoạt động của lớp', 'Nêu tên và mục đích của hoạt động.', 'Ghi thời gian, địa điểm tổ chức.', 'Phân công việc chuẩn bị cho từng tổ.', 'Ghi từng việc sẽ làm trong buổi hôm đó.']],
    u7: [
      ['Tán thành việc trồng thêm cây trong sân trường', 'Nêu ý kiến: em tán thành việc trồng thêm cây.', 'Lí do thứ nhất: cây cho bóng mát giờ ra chơi.', 'Lí do thứ hai: chăm cây giúp ta yêu lao động.', 'Khẳng định lại ý kiến, rủ các bạn cùng trồng cây.'],
      ['Tán thành việc mỗi lớp có một tủ sách', 'Nêu ý kiến: mỗi lớp nên có một tủ sách nhỏ.', 'Lí do đầu tiên: giờ nghỉ, ai cũng có sách để đọc.', 'Lí do tiếp theo: đổi sách giúp các bạn thân nhau hơn.', 'Tóm lại ý kiến, mong lớp mình sớm có tủ sách.'],
      ['Tán thành việc giúp bố mẹ làm việc nhà', 'Nêu ý kiến: học sinh lớp 5 nên làm việc nhà.', 'Trước hết, bố mẹ đi làm về sẽ đỡ mệt.', 'Hơn nữa, ta học được cách tự lo cho mình.', 'Vì thế, tối nay các bạn hãy thử rửa bát nhé!'],
      ['Kể về một người có công với đất nước', 'Giới thiệu nữ anh hùng Võ Thị Sáu.', 'Kể chị tham gia cách mạng khi mới mười bốn tuổi.', 'Kể chị bị giặc bắt, vẫn hiên ngang trong nhà tù.', 'Kể phút chị hi sinh ở Côn Đảo.', 'Nêu lòng biết ơn của em.']],
    u8: [
      ['Phản đối việc vứt rác xuống sông, hồ', 'Nêu ý kiến: em phản đối việc vứt rác xuống sông, hồ.', 'Lí do thứ nhất: rác làm nước bẩn, cá tôm chết.', 'Lí do thứ hai: rác làm tắc dòng chảy, gây ngập.', 'Khẳng định lại ý kiến, nhắc mọi người bỏ rác đúng chỗ.'],
      ['Phản đối việc chơi điện tử nhiều giờ liền', 'Nêu ý kiến: em không đồng tình với việc chơi quá lâu.', 'Trước hết, mắt mỏi và rất dễ bị cận thị.', 'Không những thế, ta còn mất thời gian học và vận động.', 'Vì vậy, mỗi ngày chỉ nên chơi một lúc rồi nghỉ.'],
      ['Phản đối việc đặt biệt danh xấu cho bạn', 'Nêu ý kiến: không nên đặt biệt danh xấu cho bạn.', 'Lí do đầu tiên: bạn sẽ buồn, thấy tủi thân.', 'Lí do tiếp theo: trêu nhau mãi thì mất tình bạn.', 'Tóm lại, hãy gọi bạn bằng cái tên bố mẹ bạn đặt.'],
      ['Phản đối việc bẻ cành, hái hoa ở công viên', 'Nêu ý kiến: em phản đối việc bẻ cành, hái hoa.', 'Thứ nhất, cây bị gãy cành sẽ yếu đi.', 'Thứ hai, người đến sau không còn hoa để ngắm.', 'Cuối cùng, kêu gọi mọi người cùng giữ công viên đẹp.']]
  };
  function vDan(u) { var r = tui(VDAN[u]); return function () { var d = r(), L = d.slice(1); return xep('Xếp các ý thành <b>dàn ý</b> cho đề: <b>' + d[0] + '</b>', L, L.map(function (x, j) { return (j + 1) + '. ' + x; }).join('<br>'), { doan: 1, finish: function (a) { return a.map(function (x, j) { return (j + 1) + '. ' + x; }).join('<br>'); }, key: 'vd' + u + d[0] }); }; }

  /* câu thuộc phần nào: [đề, câu mở, câu thân 1, câu thân 2, câu kết]; u3, u4, u6, u7, u8 viết đoạn văn nên gọi là mở đoạn, triển khai, kết đoạn */
  var VPHAN = {
    u1: [
      ['kể chuyện “Rùa và Thỏ” theo lời của Rùa', 'Tôi là Rùa, đây là cuộc chạy thi khó quên nhất đời tôi.', 'Thỏ phóng vút đi, còn tôi cứ bước từng bước một.', 'Đến gốc cây, tôi thấy Thỏ ngủ say, tai cụp xuống.', 'Từ hôm ấy, tôi tin chậm mà bền bỉ thì vẫn đến đích.'],
      ['kể chuyện chiếc bút chì bị bỏ quên', 'Tôi là chiếc bút chì nhỏ, sống trong hộp bút của cô chủ Lan.', 'Một hôm, tôi lăn xuống gầm bàn mà cô chủ không hay.', 'Bóng tối trùm xuống, tôi nằm im nghe đồng hồ tích tắc.', 'Được về nhà, tôi mong bạn nhỏ nào cũng biết giữ đồ dùng.'],
      ['kể chuyện “Cây khế”', 'Ngày xưa, ở làng nọ có hai anh em mồ côi cha mẹ.', 'Chim ăn khế rồi hẹn sẽ đưa người em ra đảo vàng.', 'Người em chỉ nhặt vàng đầy chiếc túi nhỏ rồi về.', 'Câu chuyện nhắc em sống trên đời đừng tham lam.'],
      ['kể chuyện “Cóc kiện trời” theo lời của Gấu', 'Tôi là Gấu, từng cùng anh Cóc lên thiên đình đòi mưa.', 'Vừa nghe hiệu lệnh của Cóc, tôi nhảy ra khỏi chỗ nấp.', 'Lính nhà trời chạy tán loạn, Ngọc Hoàng phải mời Cóc vào.', 'Mỗi lần nghe cóc nghiến răng, tôi lại nhớ chuyến đi ấy.']],
    u2: [
      ['tả dòng sông quê', 'Quê em có một dòng sông nhỏ, ai đi xa cũng nhớ.', 'Buổi trưa, mặt sông loá nắng như một tấm gương dài.', 'Chiều đến, những chiếc thuyền nối nhau về bến.', 'Dòng sông mãi là người bạn của tuổi thơ em.'],
      ['tả cánh đồng lúa chín', 'Cảnh đẹp em yêu nhất là cánh đồng làng mùa lúa chín.', 'Gió thổi, những làn sóng vàng đuổi nhau tới chân đê.', 'Xa xa, đàn cò trắng chấp chới bay lên.', 'Mai này lớn lên, em vẫn muốn trở về với mùi lúa chín ấy.'],
      ['tả đêm trăng', 'Trung thu năm ngoái, em được ngắm trăng ở quê ngoại.', 'Trăng nhô lên khỏi luỹ tre, tròn vành vạnh.', 'Ánh trăng chảy tràn trên sân, trên những tàu lá chuối.', 'Em ước năm nào cũng được đón trăng cùng ông bà.'],
      ['tả bãi biển buổi sáng', 'Hè vừa rồi, em được ra biển và nhớ mãi buổi sáng đầu tiên.', 'Từng con sóng bạc đầu chạy vào bờ rồi tan dưới chân em.', 'Đằng xa, đoàn thuyền đánh cá đang rẽ nước trở về.', 'Tạm biệt biển, em hẹn mùa hè sau sẽ trở lại.']],
    u3: [
      ['giới thiệu Thánh Gióng', 'Trong các nhân vật truyện cổ, em khâm phục nhất Thánh Gióng.', 'Lên ba chưa biết nói, vậy mà cậu xin đi đánh giặc.', 'Roi sắt gãy, tráng sĩ nhổ bụi tre bên đường làm vũ khí.', 'Với em, Gióng là hình ảnh đẹp về lòng yêu nước.'],
      ['giới thiệu Pi-nô-ki-ô', 'Pi-nô-ki-ô là nhân vật khiến em vừa bực vừa thương.', 'Cậu trốn học, nói dối, để chiếc mũi cứ dài ra mãi.', 'Nhưng khi cha gặp nạn, cậu không quản nguy hiểm đi cứu.', 'Nhờ cậu, em hiểu ai biết sửa lỗi cũng có thể tốt lên.'],
      ['giới thiệu Dế Mèn', 'Dế Mèn là chàng dế em nhớ nhất trong truyện của Tô Hoài.', 'Lúc đầu, chàng kiêu căng, hay trêu người yếu hơn mình.', 'Dế Choắt chết, chàng ân hận và quyết sống có ích.', 'Em quý Dế Mèn vì chàng dám nhận lỗi và sửa mình.']],
    u4: [
      ['nêu cảm xúc về một bài ca dao', 'Bài ca dao “Công cha như núi Thái Sơn” luôn làm em xúc động.', 'Ngọn núi cao cho em thấy công cha lớn lao biết bao.', 'Dòng nước trong nguồn gợi tình mẹ không bao giờ cạn.', 'Đọc xong, em tự nhủ phải ngoan hơn để cha mẹ vui.'],
      ['nêu cảm xúc về truyện “Cây khế”', '“Cây khế” là câu chuyện khiến em suy nghĩ nhiều nhất.', 'Em thương người em hiền lành, chỉ được chia một cây khế.', 'Em vừa giận vừa tiếc cho người anh vì tham mà gặp nạn.', 'Khép sách lại, em hiểu rằng sống biết đủ mới thật vui.'],
      ['giới thiệu chú cá bố trong phim', 'Trong các phim đã xem, em thích nhất chú cá bố Mác-lin.', 'Vốn nhút nhát, chú vẫn vượt cả đại dương để tìm con.', 'Mỗi lần chú gặp nguy hiểm, em lại nắm chặt tay hồi hộp.', 'Nhờ chú, em hiểu tình yêu của bố mẹ mạnh hơn mọi nỗi sợ.']],
    u5: [
      ['tả bà nội', 'Người em yêu quý nhất nhà là bà nội.', 'Tóc bà bạc trắng, búi gọn sau gáy.', 'Tối tối, bà vừa quạt vừa kể chuyện cho em nghe.', 'Em mong bà sống thật lâu bên con cháu.'],
      ['tả chú thợ mộc', 'Xóm em ai cũng biết chú Bảy, người thợ mộc khéo tay.', 'Cánh tay chú rắn chắc, đẩy bào đi đều tăm tắp.', 'Gặp mắt gỗ, chú dừng lại, gõ nhẹ rồi mới bào tiếp.', 'Nhìn chú làm việc, em thầm mong sau này cũng khéo tay như thế.'],
      ['tả em bé', 'Nhà em có một nhân vật ai cũng phải chiều: bé Bông.', 'Đôi má bé phúng phính như hai chiếc bánh bao.', 'Bé lẫm chẫm bước, ngã bịch xuống rồi lại cười toe.', 'Em mong bé Bông mau lớn để em được dắt bé đi học mỗi ngày.'],
      ['tả cô giáo', 'Cô Thu là cô giáo em nhớ nhất trong những năm đi học.', 'Mái tóc cô dài ngang vai, lúc nào cũng thoảng mùi bồ kết.', 'Cô cúi xuống, cầm tay em uốn từng nét chữ.', 'Dù lên lớp mới, em vẫn mãi nhớ nụ cười của cô.']],
    u6: [
      ['nêu cảm xúc khi chia tay bạn', 'Buổi chia tay Y Linh là kỉ niệm em không thể quên.', 'Nhìn bạn ôm cuốn sổ vào ngực, em thấy sống mũi cay cay.', 'Lúc bạn đeo chiếc vòng vào tay em, em chẳng nói nên lời.', 'Dù xa nhau, em tin tình bạn của chúng em vẫn còn mãi.'],
      ['nêu cảm xúc khi lên sân khấu', 'Lần đầu lên sân khấu khiến em vừa lo vừa sung sướng.', 'Trước giờ diễn, tay em lạnh ngắt, tim đập thình thịch.', 'Nghe tiếng vỗ tay, em bỗng hết run và hát to hơn.', 'Từ hôm ấy, em tin mình làm được nhiều hơn mình nghĩ.'],
      ['nêu cảm xúc khi đi gặt cùng bà', 'Buổi đi gặt cùng bà cho em nhiều cảm xúc khó tả.', 'Em thích thú khi tự tay cắt được bó lúa đầu tiên.', 'Mới nửa buổi, lưng em đã mỏi nhừ, em thương bà quá.', 'Từ nay, em sẽ không bao giờ để thừa cơm trong bát.']],
    u7: [
      ['tán thành việc trồng thêm cây', 'Em tán thành ý kiến nên trồng thêm cây trong sân trường.', 'Trước hết, cây cho chúng em bóng mát giờ ra chơi.', 'Ngoài ra, chăm cây còn giúp chúng em yêu lao động.', 'Các bạn ơi, hãy cùng nhau trồng và chăm từng gốc cây nhé!'],
      ['tán thành việc lập tủ sách lớp', 'Theo em, mỗi lớp nên có một tủ sách nhỏ.', 'Có tủ sách, bạn nào cũng được đọc sách hay.', 'Hơn nữa, trò chuyện về sách giúp các bạn thân nhau hơn.', 'Vì vậy, em mong lớp mình sớm có tủ sách của riêng mình.'],
      ['tán thành việc giúp bố mẹ', 'Em đồng ý rằng học sinh lớp 5 nên làm việc nhà.', 'Có con giúp một tay, bố mẹ đi làm về đỡ mệt hơn nhiều.', 'Nấu cơm, gấp áo còn dạy ta cách tự lo cho mình.', 'Vậy thì ngay tối nay, chúng ta hãy cùng vào bếp với mẹ!']],
    u8: [
      ['phản đối việc vứt rác xuống sông', 'Em phản đối việc vứt rác xuống sông, hồ.', 'Rác làm nước bẩn, cá tôm không sống được.', 'Không chỉ vậy, rác còn làm tắc dòng chảy, gây ngập.', 'Hãy giữ lấy rác trong tay cho đến khi gặp thùng rác!'],
      ['phản đối việc đặt biệt danh xấu', 'Em không đồng tình với việc đặt biệt danh xấu cho bạn.', 'Người bị gọi như thế rất buồn, có bạn không muốn đến lớp.', 'Hơn nữa, trêu chọc nhau làm cả lớp mất vui.', 'Ai cũng có một cái tên đẹp, ta hãy gọi nhau bằng tên ấy.'],
      ['phản đối việc chơi điện tử quá lâu', 'Theo em, không nên chơi điện tử nhiều giờ liền.', 'Nhìn màn hình lâu làm mắt mỏi, dễ bị cận thị.', 'Mải chơi, ta còn quên cả học bài và vận động.', 'Tóm lại, hãy chơi một lúc rồi đứng dậy ra ngoài chạy nhảy.']]
  };
  var VDOAN = { u3: 1, u4: 1, u6: 1, u7: 1, u8: 1 };
  function vPhan(u) {   /* xếp câu vào mở, thân, kết */
    var r = tui(VPHAN[u]), T = VDOAN[u] ? ['Mở đoạn', 'Triển khai', 'Kết đoạn'] : ['Mở bài', 'Thân bài', 'Kết bài'];
    return function () { var d = r(); return nhom('Các câu sau trích từ bài viết <b>' + d[0] + '</b>. Xếp mỗi câu vào đúng phần:', T, [[d[1], 0], [d[2], 1], [d[3], 1], [d[4], 2]], '<b>' + T[0] + '</b> giới thiệu điều sẽ viết: “' + d[1] + '”<br><b>' + T[2] + '</b> nêu cảm nghĩ, lời nhắn cuối: “' + d[4] + '”', { key: 'vp' + u + d[0] }); };
  }
  function vThieu(u) {   /* chọn câu mở hoặc câu kết còn thiếu */
    var r = tui(VPHAN[u]);
    return function () {
      var d = r(), mo = Math.random() < 0.5, o = shuffle(VPHAN[u].filter(function (x) { return x !== d; }))[0], B = VDOAN[u] ? ['mở đoạn', 'kết đoạn'] : ['mở bài', 'kết bài'];
      return chon('Bài viết <b>' + d[0] + '</b>. Câu nào hợp làm câu <b>' + B[mo ? 0 : 1] + '</b>?', mo ? d[1] : d[4], [mo ? d[4] : d[1], mo ? o[1] : o[4]], (mo ? 'Câu ' + B[0] + ' giới thiệu ngay điều sẽ viết.' : 'Câu ' + B[1] + ' nêu cảm nghĩ hoặc lời nhắn cuối cùng.') + ' Cả đoạn: ' + doanVan(d.slice(1)), { v: doanVan(mo ? ['…', d[2], d[3]] : [d[2], d[3], '…']), l: 'list', k: 'vt' + u + d[0] + mo });
    };
  }

  /* mở bài trực tiếp (0), gián tiếp (1); kết bài không mở rộng (0), mở rộng (1) */
  var VMO = {
    u2: [['Quê em có dòng sông hiền hoà chảy qua.', 0], ['Trước nhà ngoại em là một cánh đồng lúa mênh mông.', 0], ['Cảnh đẹp em yêu nhất là bãi biển quê em lúc bình minh.', 0], ['Đêm rằm, trăng trên sân nhà em đẹp vô cùng.', 0], ['Ngọn đồi sau trường em mùa nào cũng đẹp.', 0],
      ['Mỗi lần nghe câu hát về dòng sông, em lại nhớ con sông quê mình.', 1], ['Đi qua nhiều phố xá đông vui, em càng yêu cánh đồng nhà ngoại.', 1], ['Có người thích núi, có người mê phố. Riêng em, em yêu bãi biển quê mình.', 1], ['Thành phố đêm nào cũng sáng đèn, vậy mà em chỉ mong về quê ngắm trăng.', 1], ['Sổ vẽ của em trang nào cũng có một ngọn đồi. Đó là ngọn đồi sau trường.', 1]],
    u5: [['Người em yêu quý nhất là bà nội.', 0], ['Trong lớp, em chơi thân nhất với Hoa.', 0], ['Cô giáo dạy em năm lớp Năm tên là Thu.', 0], ['Chú Bảy là người thợ mộc giỏi nhất xóm em.', 0], ['Em bé nhà em tên là Bông, vừa tròn một tuổi.', 0],
      ['Mỗi lần ngửi mùi trầu cay, em lại thấy như bà nội đang ngồi ngay bên cạnh.', 1], ['Có những người bạn chỉ gặp một lần là quý. Hoa đến với em đúng như thế.', 1], ['Cứ nghe tiếng guốc nhẹ ngoài hành lang, em lại nhớ cô Thu của em.', 1], ['Sáng nào cả xóm cũng thức dậy cùng tiếng bào gỗ xoèn xoẹt của chú Bảy.', 1], ['Nhà em có một chiếc đồng hồ biết khóc, biết cười. Đó là bé Bông.', 1]]
  };
  var VKET = {
    u2: [['Em rất yêu dòng sông quê em.', 0], ['Cánh đồng lúa quê ngoại thật đẹp.', 0], ['Em rất thích bãi biển buổi sáng.', 0], ['Đêm trăng quê em thật là đẹp.', 0],
      ['Sông đã tắm mát tuổi thơ em. Em mong ai cũng giữ cho sông luôn trong sạch.', 1], ['Nhìn cánh đồng, em thầm cảm ơn những bàn tay làm ra hạt gạo mỗi ngày.', 1], ['Em nhặt theo mấy vỏ chai, mong lần sau trở lại, biển vẫn đẹp như thế.', 1], ['Dù mai này đi xa, em vẫn nhớ ánh trăng quê như nhớ giọng kể của bà.', 1]],
    u5: [['Em rất yêu bà nội của em.', 0], ['Hoa là người bạn tốt của em.', 0], ['Em rất quý cô giáo Thu.', 0], ['Em rất yêu bé Bông nhà em.', 0],
      ['Em mong thời gian trôi thật chậm để bà mãi khoẻ, chiều chiều đợi em ở cổng.', 1], ['Nhờ có Hoa, em hiểu một người bạn tốt quý hơn mọi món quà.', 1], ['Sau này nếu làm cô giáo, em muốn dịu dàng và kiên nhẫn như cô Thu.', 1], ['Ngắm Bông ngủ, em tự hứa sẽ là người chị để em noi theo.', 1]]
  };
  function vMo(u, ket) {
    var A = (ket ? VKET : VMO)[u], a = bo(A.filter(function (x) { return !x[1]; })), b = bo(A.filter(function (x) { return x[1]; }));
    return function () {
      var I = shuffle(a(2).concat(b(2)));
      return ket ? nhom('Mỗi câu sau là kết bài kiểu nào?', ['Không mở rộng', 'Mở rộng'], I, 'Kết bài <b>không mở rộng</b> chỉ nêu tình cảm. Kết bài <b>mở rộng</b> còn nói thêm suy nghĩ, mong ước, lời hứa.', { key: 'vk' + u + I.map(function (x) { return x[0]; }).join() })
        : nhom('Mỗi câu sau là mở bài kiểu nào?', ['Trực tiếp', 'Gián tiếp'], I, 'Mở bài <b>trực tiếp</b> giới thiệu ngay cảnh, người sẽ tả. Mở bài <b>gián tiếp</b> nói chuyện khác trước rồi mới dẫn vào.', { key: 'vm' + u + I.map(function (x) { return x[0]; }).join() });
    };
  }

  /* hình ảnh so sánh khi tả cảnh, tả người */
  var VSS = {
    u2: dongs(`
Trăng rằm|tròn như chiếc đĩa bạc
Dòng sông|uốn lượn như dải lụa
Mặt hồ lặng gió|phẳng như tấm gương
Sương sớm|giăng như tấm màn mỏng
Đồng lúa chín|trải rộng như tấm thảm vàng
Đám mây trắng|bồng bềnh như cuộn bông
Tiếng suối|róc rách như lời trò chuyện
Hàng cau|đứng thẳng như đoàn quân
Giọt sương|long lanh như hạt ngọc
Cầu vồng|cong như chiếc cổng bảy màu`),
    u5: dongs(`
Đôi má em bé|phúng phính như bánh bao
Mái tóc|đen mượt như nhung
Đôi mắt|sáng long lanh như sao
Giọng ru của bà|ấm áp như lửa mùa đông
Hàm răng|trắng đều như hạt bắp
Đôi tay đan len|nhanh thoăn thoắt như con thoi
Bàn tay bác nông dân|chai sần, rắn như vỏ cây
Nụ cười|tươi như hoa nở
Dáng người chú bộ đội|thẳng như cây thông
Tiếng cười em bé|giòn tan như bánh đa`)
  };
  function vSS(u) { return function () { var L = lay(VSS[u], 4); return noi('Khi viết văn tả, mỗi sự vật hợp với <b>hình ảnh so sánh</b> nào?', L, L.map(function (x) { return x[0] + ' ' + x[1]; }).join('; ') + '.', { key: 'vs' + u + L.map(function (x) { return x[0]; }).join() }); }; }

  /* u1: các cách kể chuyện sáng tạo */
  var VCACH = [
    ['Tôi là Rùa. Chân tôi ngắn thật, nhưng tôi không bao giờ bỏ cuộc.', 0], ['Dọc đường, Rùa gặp con dốc đá, phải bám từng gờ đá mà trèo lên.', 1], ['Thỏ và Rùa cùng nắm tay nhau bước qua vạch đích.', 2],
    ['Tôi là chim phượng hoàng. Mùa ấy, tôi bay đến ăn khế nhà người em.', 0], ['Trên lưng chim, người em nhìn thấy đàn cá voi phun nước giữa biển.', 1], ['Người anh được chim cứu, xin lỗi em rồi hai anh em chung sống.', 2],
    ['Tôi là Gấu. Hôm ấy, tôi theo anh Cóc lên thiên đình.', 0], ['Đến lưng chừng trời, cả bọn phải chui qua đám mây đặc như bông.', 1], ['Ngọc Hoàng xin lỗi muôn loài và tặng Cóc chiếc trống gọi mưa.', 2],
    ['Tôi là chiếc khăn đỏ. Hôm ấy, tôi theo cô chủ vào rừng thăm bà.', 0], ['Giữa rừng, cô bé dừng lại gỡ một chú bướm mắc vào mạng nhện.', 1], ['Nhớ lời mẹ, cô bé không bắt chuyện với sói, đến nhà bà bình an.', 2]];
  function vCach() {
    var T = [0, 1, 2].map(function (k) { return bo(VCACH.filter(function (x) { return x[1] === k; })); });
    return function () { var k = rnd(0, 2), I = shuffle([].concat.apply([], T.map(function (f, j) { return f(j === k ? 2 : 1); }))); return nhom('Mỗi câu sau kể lại truyện cổ theo <b>cách sáng tạo</b> nào?', ['Đóng vai nhân vật', 'Thêm chi tiết', 'Thay đổi kết thúc'], I, 'Đóng vai thì xưng “tôi”. Thêm chi tiết là kể thêm sự việc dọc đường. Thay đổi kết thúc là cho câu chuyện khép lại khác đi.', { key: 'vc' + I.map(function (x) { return x[0]; }).join() }); };
  }

  /* u3: báo cáo công việc */
  var VBC = [
    [['Tiêu đề', 'Báo cáo công việc tháng 11 của tổ 2'], ['Người nhận', 'Kính gửi: Cô giáo chủ nhiệm lớp 5A'], ['Kết quả', 'Cả tổ được 52 bông hoa điểm tốt'], ['Người viết', 'Tổ trưởng: Nguyễn Hà My']],
    [['Tiêu đề', 'Báo cáo việc quyên góp sách cũ'], ['Người nhận', 'Kính gửi: Thầy Tổng phụ trách Đội'], ['Việc đã làm', 'Các tổ nhận sách, phân loại, dán nhãn'], ['Kết quả', 'Chi đội góp được 126 cuốn sách']],
    [['Nơi và thời gian viết', 'Hà Nội, ngày 28 tháng 11 năm 2026'], ['Việc đã làm', 'Tổ 3 trồng mười chậu hoa ở hành lang'], ['Đề nghị', 'Xin thêm hai bình tưới cây'], ['Người viết', 'Tổ trưởng: Trần Minh Đức']]];
  function vBC() { var r = tui(VBC); return function () { var L = r(); return noi('Nối mỗi phần của <b>báo cáo công việc</b> với nội dung phù hợp:', L, 'Báo cáo cần đủ: nơi viết và ngày viết, tên báo cáo, người nhận, việc đã làm, kết quả, người viết kí tên.', { key: 'vb' + L[0][1] + L[1][1] }); }; }
  var VBC1 = ['Cả tổ đi học đầy đủ, đúng giờ.', 'Tổ có ba bạn được khen về môn Toán.', 'Còn hai bạn quên khăn quàng.', 'Tổ đã trồng mười chậu hoa ở hành lang.', 'Tổ đề nghị mượn thêm sách của thư viện.', 'Tháng tới, tổ cố gắng không bạn nào đi muộn.'], VBC0 = ['Bạn Nam có chiếc cặp màu xanh rất đẹp.', 'Hôm qua, em được bố cho đi ăn phở.', 'Em thích nhất con mèo nhà bạn Vy.', 'Bạn Huy kể một chuyện cười trong giờ ra chơi.', 'Chiều nay, em sẽ đi cắt tóc.'];
  function vBC1() { return function () { var I = shuffle(lay(VBC1, 3).map(function (x) { return [x, 0]; }).concat(lay(VBC0, 2).map(function (x) { return [x, 1]; }))); return nhom('Viết <b>báo cáo công việc tháng của tổ</b>, câu nào nên đưa vào, câu nào không?', ['Nên đưa vào', 'Không nên'], I, 'Báo cáo chỉ nêu việc chung của tổ: việc đã làm, kết quả, điều còn thiếu, đề nghị. Chuyện riêng thì không đưa vào.', { key: 'vr' + I.map(function (x) { return x[0]; }).join() }); }; }

  /* u4, u6: câu nêu cảm xúc hay câu kể lại */
  var VCX1 = ['Em lặng người đi khi đọc đến khổ thơ cuối.', 'Em thương cậu bé trong truyện vô cùng.', 'Câu thơ ấy làm lòng em ấm lại.', 'Em thấy tự hào khi nghe chú Tễu cất tiếng hát.', 'Em hồi hộp đến nín thở khi chú cá gặp nguy hiểm.', 'Em yêu biết bao hình ảnh bà ngồi vá áo trong bài thơ!'], VCX0 = ['Bài thơ có bốn khổ, mỗi khổ bốn câu.', 'Câu chuyện kể về hai anh em mồ côi.', 'Nhân vật chính trong phim là một chú cá hề.', 'Bộ phim dài chín mươi phút.', 'Cậu bé đi qua khu rừng để tìm thuốc cho mẹ.', 'Bài thơ tả cảnh làng quê vào mùa gặt.'];
  function vCX() { return function () { var I = shuffle(lay(VCX1, 2).map(function (x) { return [x, 0]; }).concat(lay(VCX0, 2).map(function (x) { return [x, 1]; }))); return nhom('Câu nào <b>nêu cảm xúc</b> của người viết, câu nào chỉ <b>kể lại nội dung</b>?', ['Nêu cảm xúc', 'Kể lại nội dung'], I, 'Câu nêu cảm xúc có từ như: thương, tự hào, hồi hộp, yêu biết bao, lặng người…', { key: 'vx' + I.map(function (x) { return x[0]; }).join() }); }; }
  var VTC1 = ['bồi hồi', 'xúc động', 'khâm phục', 'thương mến', 'tự hào', 'say mê', 'ngậm ngùi', 'biết ơn'], VTC0 = ['cao lớn', 'nhanh chóng', 'xa xôi', 'vuông vắn', 'thứ nhất', 'hằng ngày', 'thẳng tắp'];
  function vTC() { return function () { var D = lay(VTC1, 3), S = lay(VTC0, 3); return nhieu('Viết đoạn văn nêu cảm xúc, con có thể dùng <b>những từ nào</b> để nói tình cảm của mình?', D, S, 'Các từ chỉ tình cảm, cảm xúc: ' + ke(D) + '.', { k: 'vq' + D.join() }); }; }

  /* u6: chương trình hoạt động */
  var VCT = [
    [['Mục đích', 'Chúc mừng sinh nhật các bạn trong tháng'], ['Thời gian, địa điểm', '15 giờ thứ Sáu, tại lớp 5A'], ['Phân công chuẩn bị', 'Tổ 1 trang trí, tổ 2 mua bánh'], ['Các việc sẽ làm', '15 giờ hát, 15 giờ 30 phút chơi trò chơi']],
    [['Mục đích', 'Giúp các bạn vùng lũ có sách vở'], ['Thời gian, địa điểm', 'Sáng thứ Hai, tại sân trường'], ['Phân công chuẩn bị', 'Lan làm hộp, Minh viết biển'], ['Các việc sẽ làm', '7 giờ nhận sách, 8 giờ đóng gói']],
    [['Mục đích', 'Làm xanh góc sân sau trường'], ['Thời gian, địa điểm', '8 giờ Chủ nhật, tại vườn trường'], ['Phân công chuẩn bị', 'Tổ 3 mang cuốc, tổ 4 mang bình tưới'], ['Các việc sẽ làm', '8 giờ đào hố, 9 giờ trồng và tưới cây']],
    [['Mục đích', 'Tìm hiểu lịch sử quê hương'], ['Thời gian, địa điểm', 'Sáng 22 tháng 12, tại bảo tàng tỉnh'], ['Phân công chuẩn bị', 'Hà mang sổ ghi chép, Nam mang máy ảnh'], ['Các việc sẽ làm', '8 giờ nghe giới thiệu, 9 giờ xem hiện vật']]];
  function vCT() { var r = tui(VCT); return function () { var L = r(); return noi('Nối mỗi phần của <b>chương trình hoạt động</b> với nội dung phù hợp:', L, 'Chương trình hoạt động cần nêu rõ: mục đích, thời gian và địa điểm, phân công chuẩn bị, các việc sẽ làm theo giờ.', { key: 'vh' + L[0][1] }); }; }

  /* u7, u8: lí lẽ hợp với ý kiến: [ý kiến, [lí lẽ hợp], [câu không giúp gì cho ý kiến]] */
  var VLL = {
    u7: [
      ['Nên trồng thêm cây xanh trong sân trường.', ['Cây cho bóng mát giờ ra chơi.', 'Lá cây giữ bớt bụi, không khí trong lành hơn.', 'Chăm cây giúp ta biết yêu lao động.'], ['Sân trường em sơn tường màu vàng.', 'Giờ ra chơi kéo dài hai mươi phút.', 'Lá rụng nhiều, quét rất mệt.']],
      ['Mỗi lớp nên có một tủ sách nhỏ.', ['Giờ nghỉ, ai cũng có sách để đọc.', 'Bạn chưa mua được sách vẫn có sách đọc.', 'Đổi sách cho nhau giúp các bạn thân hơn.'], ['Kê tủ sách thì lớp học chật thêm.', 'Hiệu sách đầu phố mở cửa cả Chủ nhật.', 'Sách mới thường có mùi giấy thơm.']],
      ['Học sinh nên tập thể dục buổi sáng.', ['Người khoẻ hơn, ít ốm vặt.', 'Đầu óc tỉnh táo khi vào học.', 'Tập đều đặn rèn được tính kỉ luật.'], ['Dậy sớm làm ta buồn ngủ.', 'Đồng hồ báo thức kêu rất to.', 'Sân nhà em lát gạch đỏ.']],
      ['Nên giúp bố mẹ làm việc nhà.', ['Bố mẹ đi làm về đỡ mệt hơn.', 'Ta học được cách tự lo cho mình.', 'Cả nhà có thêm thời gian bên nhau.'], ['Làm việc nhà thì bớt giờ chơi.', 'Máy giặt nhà em màu trắng.', 'Rửa bát hay làm ướt tay áo.']]],
    u8: [
      ['Không được vứt rác xuống sông, hồ.', ['Nước bẩn làm cá tôm chết.', 'Người dân không còn nước sạch để dùng.', 'Rác làm tắc dòng chảy, gây ngập.'], ['Con sông gần nhà em rất rộng.', 'Vứt xuống sông thì đỡ phải đi xa.', 'Buổi chiều, nhiều người đi dạo bờ hồ.']],
      ['Không nên chơi điện tử nhiều giờ liền.', ['Mắt mỏi, dễ bị cận thị.', 'Không còn thời gian học và vận động.', 'Thức khuya chơi thì hôm sau mệt mỏi.'], ['Trò chơi có hình ảnh rất đẹp.', 'Máy tính nhà em mua năm ngoái.', 'Chơi điện tử với bạn rất vui.']],
      ['Không nên bẻ cành, hái hoa ở công viên.', ['Cây bị gãy cành sẽ yếu đi.', 'Người đến sau không còn hoa để ngắm.', 'Đó là tài sản chung, ai cũng phải giữ.'], ['Hoa hồng có nhiều màu khác nhau.', 'Hoa mang về nhà cắm rất đẹp.', 'Công viên mở cửa lúc năm giờ sáng.']],
      ['Không nên đặt biệt danh xấu cho bạn.', ['Bạn bị gọi như thế sẽ buồn, tủi thân.', 'Trêu nhau mãi thì mất tình bạn.', 'Người khác có thể bắt chước theo.'], ['Biệt danh thì ngắn, dễ gọi.', 'Lớp em có hai bạn cùng tên Nam.', 'Nghe biệt danh, cả lớp cười rất to.']]]
  };
  function vLL(u) { var r = tui(VLL[u]); return function () { var d = r(); return nhieu('Ý kiến: ' + eg('<b>' + d[0] + '</b>') + ' Những câu nào là <b>lí lẽ</b> giúp ý kiến ấy thuyết phục hơn?', d[1], lay(d[2], 2), 'Lí lẽ tốt trả lời câu hỏi “Vì sao?”: ' + d[1].join(' ') + ' Các câu còn lại không giúp ý kiến mạnh thêm.', { k: 'vl' + u }); }; }
  var VYK = [['Em hoàn toàn đồng ý với đề nghị ấy.', 0], ['Theo em, đó là việc rất nên làm.', 0], ['Em ủng hộ ý kiến của bạn Lan.', 0], ['Việc ấy mang lại lợi ích cho cả lớp.', 0], ['Em không đồng tình với cách làm ấy.', 1], ['Theo em, không nên làm như vậy.', 1], ['Em không thể chấp nhận việc xả rác ra đường.', 1], ['Việc ấy gây hại nhiều hơn là có lợi.', 1]];
  function vYK() { return function () { var I = shuffle(lay(VYK.filter(function (x) { return !x[1]; }), 2).concat(lay(VYK.filter(function (x) { return x[1]; }), 2))); return nhom('Mỗi câu sau thể hiện sự <b>tán thành</b> hay <b>phản đối</b>?', ['Tán thành', 'Phản đối'], I, 'Tán thành: đồng ý, ủng hộ, nên làm. Phản đối: không đồng tình, không nên, gây hại.', { key: 'vy' + I.map(function (x) { return x[0]; }).join() }); }; }
  var VDC = dongs(`
Cây cho bóng mát|Gốc bàng giữa sân lúc nào cũng đông bạn ngồi
Đọc sách làm giàu vốn từ|Chị em mê truyện nên viết văn rất hay
Tập thể dục giúp khoẻ người|Từ khi chạy bộ, Nam không còn ốm vặt
Rác nhựa làm hại vật sống|Có chú rùa biển chết vì nuốt phải túi ni lông
Nhìn màn hình lâu hại mắt|Lớp em đã có mười bạn phải đeo kính
Giúp việc nhà làm bố mẹ vui|Mẹ cười suốt buổi tối em nấu cơm
Cần tiết kiệm nước|Có nơi phải đi bộ nửa ngày mới gánh được hai thùng về dùng
Lời khen làm bạn cố gắng hơn|Nghe cô bảo “Em tiến bộ lắm!”, Tuấn viết chữ ngày càng đẹp`);
  function vDC() { return function () { var L = lay(VDC, 4); return noi('Viết ý kiến cần có dẫn chứng. Nối mỗi <b>lí lẽ</b> với <b>dẫn chứng</b> phù hợp:', L, L.map(function (x) { return '<b>' + x[0] + '</b>: ' + x[1] + '.'; }).join('<br>'), { key: 'vz' + L.map(function (x) { return x[0]; }).join() }); }; }

  /* ---------- 19. Ghép vào 31 tuần: mỗi mức gồm các dạng của kiến thức trong tuần, rồi một dạng ôn kiến thức tuần trước, thành ngữ, đọc hiểu, đoạn văn, phần viết của chủ điểm ---------- */
  var TUAN5 = { 1: ['tl'], 2: ['dt'], 3: ['dt'], 4: ['dt'], 5: ['dn'], 6: ['dn'], 7: ['dg'], 8: ['dg'], 10: ['td'], 11: ['td'], 12: ['gn'], 13: ['gn'], 14: ['dp'], 15: ['dp'], 16: ['kt'], 17: ['kt'], 19: ['cg'], 20: ['n1'], 21: ['n2'], 22: ['ng'], 23: ['l1'], 24: ['l2'], 25: ['l3'], 26: ['lk'], 28: ['dt', 'kt'], 29: ['dn', 'dg'], 30: ['ng'], 31: ['vh'], 32: ['nn'], 33: ['gn'], 34: ['lk'] };
  function doiDang(L) { var r = tui(L); return function () { return r()(); }; }   /* mỗi lần gọi một dạng khác trong danh sách */
  function onTV(k, lv) {   /* một dạng của kiến thức các tuần trước */
    var T = []; Object.keys(TUAN5).forEach(function (w) { if (+w < k) TUAN5[w].forEach(function (t) { if (T.indexOf(t) < 0 && TUAN5[k].indexOf(t) < 0) T.push(t); }); });
    if (!T.length) return null; var B = tui(T.slice(-6)), F = {}; T.forEach(function (t) { F[t] = doiDang(TVC[t][lv]); }); return function () { return F[B()](); };
  }
  function viet5(u) {   /* dạng phần viết của từng chủ điểm */
    if (u === 'u1') return { 2: [vDan(u), vPhan(u)], 3: [vCach(), vThieu(u)] };
    if (u === 'u2' || u === 'u5') return { 2: [vDan(u), vMo(u, 0), vSS(u)], 3: [vMo(u, 1), vPhan(u), vThieu(u)] };
    if (u === 'u3') return { 2: [vDan(u), vBC()], 3: [vBC1(), vPhan(u), vThieu(u)] };
    if (u === 'u4') return { 2: [vPhan(u), vTC()], 3: [vCX(), vDan(u), vThieu(u)] };
    if (u === 'u6') return { 2: [vCT(), vDan(u)], 3: [vPhan(u), vCX(), vThieu(u)] };
    return { 2: [vYK(), vDan(u)], 3: [vLL(u), vDC(), vPhan(u)] };
  }
  UNITS.forEach(function (un) {
    if (un.review) return; var u = un.id;
    un.weeks.forEach(function (w) {
      var k = +w.id.slice(1), T = TUAN5[k], V = viet5(u); if (!T) return;
      function kt5(lv) { if (T.length < 2) return TVC[T[0]][lv].slice(); var a = doiDang(TVC[T[0]][lv]), b = doiDang(TVC[T[1]][lv]); return [a, b, a, b, a, b]; }
      D[w.id] = {
        2: kt5(2).concat([onTV(k, 2), doiDang([tnNoi(u), tnCham(u), tnDien(u)]), doiDang([docDS(u), docNoi(u), docTT(u)]), doiDang([doanXep(u), doiDang([doanMo(u), doanKet(u)])]), doiDang(V[2])]).filter(Boolean),
        3: kt5(3).concat([onTV(k, 3), doiDang([tnTinh(u), tnXep(u), tnHuong(u)]), doiDang([docChon(u), doiDang([docTT(u), docNoi(u), docDS(u)])]), doiDang([doanCho(u), doanLac(u)]), doiDang(V[3])]).filter(Boolean)
      };
    });
  });
  window.L5DL = { TN: TN5 };   /* giang-l5.js lấy thành ngữ của chủ điểm cho bài giảng */

  /* ---------- 20. Mức 1 Tiếng Việt: thêm dạng câu dễ để làm lại gặp câu mới (24/12/2026) ----------
     M1[kiến thức] = [hàm]; cuối phần này nối vào cuối danh sách câu Mức 1 của từng tuần. Không lặp dạng của Mức 2, 3. */
  var M1 = {};
  function dsai(ten, D1, S1, giai) {   /* xếp 5 ý vào nhóm Đúng, Sai */
    var rD = tui(D1), rS = tui(S1);
    return function () { var n = rnd(2, 3), I = [], i; for (i = 0; i < n; i++) I.push([rD(), 0]); for (i = 0; i < 5 - n; i++) I.push([rS(), 1]); if (uniq(I.map(function (x) { return x[0]; })).length < 5) return null; return nhom('Xếp các ý nói về <b>' + ten + '</b> vào đúng nhóm:', ['Đúng', 'Sai'], I, giai); };
  }
  function dienChon(de, L, giai, o) {   /* L: [câu có ___, đúng, 'sai 1, sai 2'] */
    var r = tui(L);
    return function () { var x = r(); return chon(de + eg(trong(x[0])), x[1], x[2].split(/,\s*/), giai ? giai(x) : 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>'), Object.assign({ l: 'sym', k: x[0] }, o || {})); };
  }

  /* câu thường, dài vừa: không có từ đồng nghĩa, không có từ ngữ nhắc lại (làm câu sai cho dạng tìm từ đồng nghĩa, điệp từ) */
  var CDAI = ['Sáng sớm, mẹ ra vườn hái mớ rau còn đọng sương đêm.', 'Ông nội ngồi bên hiên nhà, đan chiếc rổ tre cho bà.', 'Đoàn tàu chở khách chậm rãi rời khỏi sân ga lúc hoàng hôn.', 'Lớp em góp sách cũ gửi tặng các bạn học sinh vùng cao.', 'Chiều muộn, đàn trâu thong thả trở về bản sau một ngày cày.', 'Bé Na xếp những viên sỏi trắng thành hình một bông hoa.', 'Anh thợ điện trèo lên cột để nối lại đường dây bị đứt.', 'Cả nhà quây quần xem trận bóng đá trên ti vi tối thứ Bảy.', 'Thuyền của chú Ba chở đầy cá tươi vừa cập bến sáng nay.', 'Sau cơn mưa, cầu vồng hiện ra phía cuối cánh đồng làng.', 'Cô thủ thư giúp em tìm quyển truyện kể về các vì sao.', 'Hai anh em dựng một chiếc lều nhỏ ngoài bãi cỏ sau nhà.', 'Bác đưa thư dừng xe trước cổng rồi gọi to tên bố em.', 'Đêm rằm, lũ trẻ rước đèn ông sao đi khắp đường làng.', 'Chị Hoa trồng một luống cải nhỏ ngay cạnh bờ ao nhà bà.', 'Mùa gặt, sân nhà ai cũng vàng ươm màu thóc mới phơi.'];

  /* danh từ, động từ, tính từ */
  var M1_TU = {
    d: 'bác sĩ, kĩ sư, thợ xây, ông bà, hàng xóm, con mèo, đàn trâu, chim én, cái bàn, chiếc nón, bút chì, sách vở, ngôi nhà, con đường, dòng suối, ngọn núi, cánh rừng, mặt trăng, cơn mưa, tia nắng, cầu vồng, sương mù, mùa xuân, buổi sáng, bông lúa, quả dừa, hạt thóc, chiếc thuyền, sân trường, công viên, thành phố, biển cả'.split(', '),
    'đ': 'chạy nhảy, leo trèo, ca hát, nhảy múa, cười nói, trò chuyện, lắng nghe, nấu nướng, quét dọn, giặt giũ, gặt hái, cày cấy, chăm sóc, giúp đỡ, vui chơi, bơi lội, bay lượn, trả lời, thức dậy, sửa chữa, xây dựng, tìm kiếm, vỗ tay, đuổi bắt, tưới, khiêng, ném, bế, viết, vẽ'.split(', '),
    t: 'xanh mướt, đỏ rực, vàng óng, trắng tinh, tím biếc, cao vút, thấp bé, to lớn, nhỏ xíu, dài ngoằng, tròn xoe, vuông vức, mềm mại, cứng cáp, nhanh nhẹn, chậm chạp, chăm chỉ, lười biếng, thông minh, hiền lành, dũng cảm, thật thà, ngoan ngoãn, lễ phép, ngọt lịm, chua loét, cay xè, thơm phức, yên tĩnh, lạnh lẽo, sạch sẽ, gọn gàng, rộng rãi, chật hẹp, sáng sủa, tối tăm'.split(', ')
  };
  var M1_NHO = { d: 'chỉ người, vật, hiện tượng, thời gian', 'đ': 'chỉ hoạt động, trạng thái', t: 'chỉ đặc điểm: màu sắc, hình dáng, tính nết' };
  function m1_tlNhieu() {
    var g = pick(['d', 'đ', 't']), K = ['d', 'đ', 't'].filter(function (x) { return x !== g; }), n = rnd(1, 2), D1 = lay(M1_TU[g], 3), S1 = lay(M1_TU[K[0]], n).concat(lay(M1_TU[K[1]], 3 - n));
    return nhieu('Những từ nào là <b>' + TL_TEN[g] + '</b>?', D1, S1, cl(TL_TEN[g]) + ' ' + M1_NHO[g] + ': ' + ke(D1) + '.');
  }
  function m1_tlNoi() { var L = ['d', 'đ', 't'].map(function (g) { return [lay(M1_TU[g], 3).join(', '), TL_TEN[g]]; }); return noi('Nối mỗi nhóm từ với <b>từ loại</b> của nó:', L, 'Danh từ ' + M1_NHO.d + '. Động từ ' + M1_NHO['đ'] + '. Tính từ ' + M1_NHO.t + '.'); }
  var TLD = dongs(`
đ|Đàn chim ___ trên bầu trời xanh.|bay lượn|cánh rừng, cao vút
đ|Bà ___ cho cháu nghe chuyện cổ tích.|kể|giọng nói, hiền hậu
đ|Các bác nông dân đang ___ lúa ngoài đồng.|gặt|cánh đồng, vàng óng
đ|Cả lớp ___ lời cô giáo giảng bài.|lắng nghe|chăm chú, bài học
đ|Em bé đang ___ trong nôi.|ngủ|chiếc võng, nhỏ xíu
đ|Chiều nào Nam cũng ___ nước cho vườn rau.|tưới|xanh tốt, cái xô
đ|Ba ___ lại chiếc xe đạp bị hỏng.|sửa|cẩn thận, cái búa
đ|Chú mèo ___ lên mái nhà sưởi nắng.|trèo|cao vút, cái thang
đ|Mẹ ___ áo ấm cho em.|đan|len sợi, mềm mại
t|Cánh đồng lúa chín ___.|vàng óng|gặt hái, hạt thóc
t|Dòng suối ___ chảy qua khe đá.|trong vắt|viên sỏi, bơi lội
t|Bạn Lan rất ___ nên ai cũng quý.|tốt bụng|người bạn, trò chuyện
t|Con đường rợp bóng cây, rất ___.|mát mẻ|ngọn gió, đi lại
t|Quả ớt này ___ quá!|cay|khu vườn, hái
t|Căn phòng được em dọn dẹp ___.|gọn gàng|cái chổi, quét nhà
t|Hươu cao cổ có cái cổ rất ___.|dài|lá cây, gặm cỏ
t|Mùa đông, trời miền Bắc rất ___.|lạnh|áo len, mặc ấm
d|___ mọc đằng đông đỏ rực.|Mặt trời|Chiếu sáng, Ấm áp
d|___ hót líu lo trên cành.|Chim sơn ca|Bay nhảy, Xinh xắn
d|Em cài ___ lên tóc cho em gái.|chiếc nơ|xinh đẹp, chải đầu
d|Đêm rằm, ___ sáng vằng vặc.|mặt trăng|tròn xoe, ngắm nhìn
d|Mẹ mua cho em một ___ mới.|chiếc cặp|gọn gàng, đeo
d|___ của trường em có cây phượng già.|Sân|Rộng rãi, Nô đùa
d|Trong vườn có rất nhiều ___.|hoa hồng|thơm ngát, tưới cây
d|Hai ___ đang cày trên thửa ruộng.|con trâu|chăm chỉ, kéo cày
d|Cô giáo viết từng ___ ngay ngắn lên bảng.|con chữ|nắn nót, giảng bài`);
  var rTLD = tui(TLD);
  function m1_tlDien() { var x = rTLD(); return chon('Chọn một <b>' + TL_TEN[x[0]] + '</b> để điền vào chỗ trống:' + eg(trong(x[1])), x[2], x[3].split(', '), 'Câu đúng: ' + x[1].replace('___', '<b>' + x[2] + '</b>') + ' “' + cl(x[2]) + '” là ' + TL_TEN[x[0]] + '.', { l: 'sym', k: x[1] }); }
  var rTLm = tui(TL_CAU);
  function m1_tlLa() {
    var s = rTLm(), A = tokTV(s), t = pick(A.filter(function (x) { return x.g; }));
    return thu('Từ in đậm trong câu là <b>từ loại</b> gì?' + eg(A.map(function (x) { return (x === t ? '<b>' + x.w + '</b>' : x.w) + x.p; }).join(' ')), ['Danh từ', 'Động từ', 'Tính từ'], ['d', 'đ', 't'].indexOf(t.g), tlGiai(s), { l: 'sym', k: t.w });
  }
  M1.tl = [m1_tlNhieu, m1_tlNoi, m1_tlDien, m1_tlLa];

  /* đại từ */
  var DTM = ['tôi', 'tớ', 'chúng tôi', 'chúng ta', 'chúng mình', 'nó', 'họ', 'ai', 'gì', 'đâu', 'bao nhiêu', 'thế', 'vậy'];
  function m1_dtNhieu() { var D1 = lay(DTM, 3), S1 = lay(M1_TU.d, 1).concat(lay(M1_TU['đ'], 1), lay(M1_TU.t, 1)); return nhieu('Những từ nào là <b>đại từ</b>?', D1, S1, 'Đại từ dùng để xưng hô (tôi, tớ, nó, họ…), để hỏi (ai, gì, đâu, bao nhiêu…) hoặc để thay thế (thế, vậy…). Ở đây có ' + ke(D1) + '.'); }
  var DTH = dongs(`
___ đang hát ngoài sân thế?|Ai|Sao, Mấy
Nhà bạn Minh ở ___?|đâu|ai, mấy
Quyển truyện này giá ___ tiền?|bao nhiêu|đâu, ai
Lớp cậu có ___ bạn nữ?|bao nhiêu|đâu, sao
Cậu đang vẽ cái ___ vậy?|gì|ai, đâu
___ bạn không đi đá bóng?|Sao|Đâu, Gì
Cậu thích chiếc mũ ___ trong ba chiếc này?|nào|ai, sao
Cậu đã gặp ___ ở thư viện?|ai|bao nhiêu, sao
Chú mèo trốn ở ___ rồi?|đâu|gì, ai
Hôm nay cậu ăn sáng món ___?|gì|ai, đâu
Từ nhà đến trường dài ___ mét?|bao nhiêu|nào, ai
___ là người về đích đầu tiên?|Ai|Sao, Bao nhiêu
Cái bút này của ___?|ai|sao, mấy
Em học lớp ___?|mấy|ai, sao
Bức tranh ___ đẹp nhất triển lãm?|nào|đâu, bao nhiêu
Cả nhà mình sẽ đi ___ vào kì nghỉ hè?|đâu|ai, mấy
Trong giỏ còn ___ quả cam?|mấy|đâu, sao
Con vật ___ được gọi là chúa sơn lâm?|nào|ai, đâu`);
  var m1_dtHoi = dienChon('Điền <b>đại từ dùng để hỏi</b> vào chỗ trống:', DTH);
  function m1_dtNoiHoi() { var co = {}, L = shuffle(DTH).filter(function (x) { var w = x[1].toLowerCase(); if (w === 'mấy' && co['bao nhiêu'] || w === 'bao nhiêu' && co['mấy'] || w === 'nào' && co['gì'] || w === 'gì' && co['nào']) return 0; return co[w] ? 0 : (co[w] = 1); }).slice(0, 4); return noi('Nối mỗi câu hỏi với <b>đại từ</b> điền vào chỗ trống:', L.map(function (x) { return [x[0].replace('___', '…'), x[1].toLowerCase()]; }), L.map(function (x) { return x[0].replace('___', '<b>' + x[1] + '</b>'); }).join('<br>')); }
  var DTA = dongs(`
*Tớ* quên mang bút rồi.|0
*Cậu* cho tớ mượn quyển truyện nhé!|1
Lan ốm rồi, *nó* không đi học được.|2
*Chúng tớ* sẽ đến sớm để tập văn nghệ.|0
*Các cậu* nhớ mang cờ nhé!|1
Đàn kiến rất chăm, *chúng* tha mồi suốt ngày.|2
*Mình* rất vui vì được làm quen với bạn.|0
Hai anh em nhà Sơn rất khoẻ, *họ* bơi rất giỏi.|2
*Tôi* là lớp trưởng lớp 5A.|0
Con mèo đói, *nó* kêu meo meo.|2
*Chúng tôi* vừa thắng trận chung kết.|0
Nhờ *cậu* mà tớ hiểu bài này.|1
Các cô chú công nhân làm đêm, *họ* rất vất vả.|2
Đừng buồn nữa, *cậu* nhé!|1
Con cáo rất ranh mãnh, *hắn* lừa được bác gà trống.|2
*Tớ* hứa sẽ giữ bí mật.|0
Mấy chú vịt con lạch bạch, *chúng* theo mẹ ra ao.|2
Ngày mai *cậu* có đi đá bóng không?|1`);
  var rDTA = tui(DTA);
  function m1_dtAi() { var x = rDTA(), w = x[0].match(/\*(.+)\*/)[1], T = ['Người đang nói', 'Người đang nghe', 'Người, vật được nhắc tới']; return thu('<b>Đại từ xưng hô</b> in đậm chỉ ai?' + eg(x[0].replace(/\*(.+)\*/, '<b>$1</b>')), T, +x[1], '“' + cl(w) + '” trong câu này chỉ ' + nho1(T[+x[1]]) + '. Tôi, tớ, mình, chúng tôi chỉ người nói. Cậu, các cậu chỉ người nghe. Nó, họ, chúng chỉ người, vật được nhắc tới.', { l: 'list', k: x[0] }); }
  M1.dt = [m1_dtNhieu, m1_dtHoi, m1_dtNoiHoi, m1_dtAi];

  /* từ đồng nghĩa */
  var TRAI = 'cao – thấp, béo – gầy, nóng – lạnh, sáng – tối, vui – buồn, chăm chỉ – lười biếng, dũng cảm – hèn nhát, rộng rãi – chật hẹp, nhanh nhẹn – chậm chạp, sạch sẽ – bẩn thỉu, ồn ào – yên tĩnh, mềm – cứng, nặng – nhẹ, xa – gần, già – trẻ, khoẻ mạnh – ốm yếu, đoàn kết – chia rẽ, thật thà – dối trá, gọn gàng – bừa bộn, khó – dễ, mở – đóng, thắng – thua, khen – chê, đêm – ngày'.split(', ');
  function m1_dnDoi() { var n = rnd(2, 3), A = lay(dnL(1), n).map(function (g) { return [dnDau(shuffle(g), 1).slice(0, 2).join(' – '), 0]; }), C = lay(TRAI, 5 - n).map(function (x) { return [x, 1]; }); return nhom('Hai từ trong mỗi ô <b>đồng nghĩa</b> hay <b>trái nghĩa</b>?', ['Đồng nghĩa', 'Trái nghĩa'], A.concat(C), 'Từ đồng nghĩa có nghĩa giống hoặc gần giống nhau: ' + A.map(function (x) { return '<b>' + x[0] + '</b>'; }).join('; ') + '. Từ trái nghĩa có nghĩa trái ngược nhau: ' + C.map(function (x) { return '<b>' + x[0] + '</b>'; }).join('; ') + '.'); }
  var DNT = dongs(`
Bạn Hoa rất *siêng năng* học bài.|chăm chỉ|thông minh, vui vẻ
Nhà ông nằm ở nơi *yên tĩnh*.|vắng lặng|đông vui, xa xôi
Chú bộ đội rất *dũng cảm*.|gan dạ|hiền lành, khoẻ mạnh
Mặt biển *mênh mông* không thấy bờ.|bao la|xanh biếc, lặng sóng
Chúng em rất *yêu quý* cô giáo.|thương mến|biết ơn, vâng lời
Trời hôm nay *nóng nực*.|oi bức|mát mẻ, lộng gió
Cả lớp *vui mừng* đón bạn mới.|phấn khởi|lặng lẽ, vội vàng
Con ngõ này rất *nhỏ hẹp*.|chật chội|quanh co, gồ ghề
Em *giúp đỡ* bạn học bài.|hỗ trợ|khen ngợi, chờ đợi
Bác Tư *ngắm* dòng sông hồi lâu.|nhìn|nghe, hỏi
Chú thỏ *chạy* thật nhanh về hang.|phóng|ngủ, nằm
Đêm khuya, xóm nhỏ *vắng vẻ*.|hiu quạnh|nhộn nhịp, sáng đèn
Cụ già *hiền hậu* mỉm cười.|nhân từ|yếu ớt, nhanh nhẹn
Nước hồ *trong vắt*.|trong veo|mát lạnh, xanh rêu
Quả dưa hấu này *to tướng*.|khổng lồ|ngọt lịm, tròn xoe
Bạn Nam *im lặng* nghe thầy nói.|lặng thinh|chăm chú, lễ phép
Phố ngày Tết thật *đông vui*.|nhộn nhịp|sạch sẽ, dài rộng
Mẹ *lo lắng* khi trời đổ mưa to.|bồn chồn|giận dỗi, ngạc nhiên
Nam *trả lời* rất to, rõ ràng.|đáp|hỏi, hát
Chú mèo có bộ lông *trắng muốt*.|trắng tinh|trắng đen, mềm mượt
Bà *dặn* em nhớ mang ô.|nhắc|hỏi, khen
Trận đấu *kết thúc* lúc năm giờ.|chấm dứt|bắt đầu, tạm nghỉ`);
  var rDNT = tui(DNT);
  function m1_dnThay() { var x = rDNT(), w = x[0].match(/\*(.+)\*/)[1]; return chon('Từ nào <b>đồng nghĩa</b> với từ in đậm?' + eg(x[0].replace(/\*(.+)\*/, '<b>$1</b>')), x[1], x[2].split(', '), '“' + cl(w) + '” và “' + x[1] + '” có nghĩa gần giống nhau. Thay vào câu, nghĩa của câu không đổi.', { l: 'sym', k: x[0] }); }
  function m1_dnThem() { var g, z = 0; do { g = shuffle(pick(DN_NHOM.filter(function (x) { return x.length >= 3; }))); } while (z++ < 80 && (dnTr(g[2], g[0]) || dnTr(g[2], g[1]))); var S1 = lay(DN_NHOM.filter(function (x) { return x.indexOf(g[0]) < 0 && ![/yên tĩnh|vắng vẻ/, /chăm chỉ|kiên trì/, /vui vẻ|đông vui/, /to lớn|bao la/].some(function (r) { return r.test(x.join()) && r.test(g.join()); }); }), 2).map(function (x) { return pick(x); }); return chon('Từ nào xếp được vào nhóm từ đồng nghĩa này?' + eg(ke(g.slice(0, 2)) + ', …'), g[2], S1, 'Cùng nhóm nghĩa: ' + ke(g) + '.', { l: 'sym' }); }
  var rDNca = tui(DN_CAU);
  function m1_dnCau() { var s = rDNca(), W = tuNhan(s, 'a').map(nho1ten); return chon('Câu nào có <b>các từ đồng nghĩa</b> với nhau?', sach(s), lay(CDAI, 2), 'Trong câu có ' + ke(W) + ' là các từ đồng nghĩa.', { l: 'list' }); }
  M1.dn = [m1_dnDoi, m1_dnThay, m1_dnThem, m1_dnCau];

  /* từ đa nghĩa */
  var DGG = 'chân em bé, mũi chú chó, cổ con hươu, răng của bé, tay mẹ, lưng ông nội, miệng em cười, mắt mèo, lưỡi con bò, tai thỏ, mặt em bé, đầu em, chân gà, mũi con voi, tay em bé, cổ con ngỗng, răng cá sấu, lưng con trâu, mắt bà, tai voi'.split(', ');
  var DGC = 'chân bàn, chân núi, chân tường, mũi thuyền, mũi kim, cổ áo, cổ chai, răng lược, răng cưa, tay áo, tay ghế, lưng ghế, lưng đồi, miệng giếng, miệng bát, mắt tre, mắt lưới, lưỡi dao, lưỡi cày, tai nấm, mặt bàn, mặt hồ, đầu làng, đầu cầu, ruột bút, sườn núi, lòng sông'.split(', ');
  function m1_dgXep() { var n = rnd(2, 3), A = lay(DGG, n), C = lay(DGC, 5 - n); return nhom('Tiếng chỉ bộ phận cơ thể trong mỗi ô mang <b>nghĩa gốc</b> hay <b>nghĩa chuyển</b>?', ['Nghĩa gốc (bộ phận cơ thể)', 'Nghĩa chuyển'], A.map(function (x) { return [x, 0]; }).concat(C.map(function (x) { return [x, 1]; })), 'Nghĩa gốc chỉ bộ phận của người, con vật: ' + ke(A) + '. Nghĩa chuyển chỉ bộ phận của đồ vật, cảnh vật: ' + ke(C) + '.'); }
  var rDGm = tui([].concat.apply([], DG.map(function (x) { return x.c.map(function (c) { return [x, c, 0, x.g]; }).concat(x.ch.map(function (y) { return [x, y[1], 1, y[0]]; })); })));
  function m1_dgGC() { var y = rDGm(); return thu('Từ in đậm trong câu mang <b>nghĩa gốc</b> hay <b>nghĩa chuyển</b>?' + eg(dgCau(y[1], y[0].w)), ['Nghĩa gốc', 'Nghĩa chuyển'], y[2], 'Trong câu này, “' + y[0].w + '” là: ' + y[3] + '. ' + (y[2] ? 'Đó là nghĩa chuyển. Nghĩa gốc của “' + y[0].w + '” là: ' + y[0].g + '.' : 'Đó là nghĩa gốc.'), { l: 'sym', k: y[1] }); }
  var rDGn = tui(DG);
  function m1_dgLa() { var x = rDGn(); return chon('<b>Nghĩa gốc</b> của từ <b>“' + x.w + '”</b> là gì?', cl(x.g), lay(x.ch, 2).map(function (y) { return cl(y[0]); }), 'Nghĩa gốc là nghĩa đầu tiên của từ. “' + cl(x.w) + '”: ' + x.g + '. Các nghĩa còn lại là nghĩa chuyển.', { l: 'list' }); }
  var DGN = DG.filter(function (x) { return !DGL[x.w] && x.w !== 'xuân'; }), rDGt = tui(DGN);
  function m1_dgTu() { var x = rDGt(), y = pick(x.ch), S1 = lay(DGN.filter(function (z) { return z !== x && !(/^(cổ|tay)$/.test(z.w) && /^(cổ|tay)$/.test(x.w)) && !(/^(lưng|tay|chân)$/.test(z.w) && /^(lưng|tay|chân)$/.test(x.w)); }), 2).map(function (z) { return z.w; }); return chon('<b>Một từ</b> điền được vào cả hai chỗ trống. Đó là từ nào?' + eg((pick(x.c) + '<br>' + y[1]).replace(/\*/g, BLE)), x.w, S1, 'Điền từ “' + x.w + '”. Câu thứ hai dùng nghĩa chuyển: ' + y[0] + '.', { l: 'sym' }); }
  M1.dg = [m1_dgXep, m1_dgGC, m1_dgLa, m1_dgTu];

  /* sử dụng từ điển */
  function m1_tdDau() { var K = lay(Object.keys(TD_TU), 3), L = tdSx(K.map(function (k) { return pick(TD_TU[k]); })), dau = Math.random() < 0.5, d = dau ? L[0] : L[2]; return chon('Trong từ điển, từ nào đứng <b>' + (dau ? 'trước' : 'sau') + '</b> hai từ còn lại?', d, L.filter(function (x) { return x !== d; }), 'Con so chữ cái đầu theo bảng chữ cái: ' + L.map(function (x) { return '<b>' + x + '</b>'; }).join(' → ') + '.', { l: 'sym', k: L.join() }); }
  var TDG = [['a', 'ă', 'â'], ['d', 'đ'], ['e', 'ê'], ['o', 'ô', 'ơ'], ['u', 'ư']], TDP = 'a|ao cá, an toàn, ai oán; ă|ăn ý, ăn năn, ăm ắp; â|ân cần, ấm áp, âm nhạc; d|dòng sông, dịu dàng, dưa hấu; đ|đá bóng, đèn lồng, đồng lúa; e|em bé, eo biển, e thẹn; ê|êm đềm, êm ái, ếch nhái; o|ong mật, oi bức, oai vệ; ô|ông bà, ốc sên, ổn định; ơ|ớt chuông, ơn nghĩa, ở hiền; u|um tùm, uốn lượn, uy nghi; ư|ước mơ, ưng ý, ưu tiên'.split('; ').reduce(function (o, x) { var y = x.split('|'); o[y[0]] = y[1].split(', '); return o; }, {});
  function m1_tdPhan() { var g = pick(TDG), L = lay(g, 2), K = lay(Object.keys(TDP).filter(function (k) { return g.indexOf(k) < 0; }), 4 - L.length), P = L.concat(K).map(function (k) { return [pick(TDP[k]), 'phần chữ ' + k.toUpperCase()]; }); return noi('Muốn tra mỗi từ, con tìm ở <b>phần chữ cái</b> nào của từ điển?', P, 'Con nhìn chữ cái đầu của từ (bỏ dấu thanh đi): “' + P[0][0] + '” ở ' + P[0][1] + ', “' + P[1][0] + '” ở ' + P[1][1] + '.'); }
  function m1_tdChu() { var g = lay(pick(TDG), 2), L = ABC.split('').filter(function (c) { return g.indexOf(c) < 0; }), a = lay(L, 3).concat(g).sort(function (x, y) { return ABC.indexOf(x) - ABC.indexOf(y); }); return xep('Xếp các chữ cái theo đúng <b>thứ tự bảng chữ cái</b>:', a.map(function (c) { return c.toUpperCase(); }), 'Thứ tự đúng: ' + a.map(function (c) { return '<b>' + c.toUpperCase() + '</b>'; }).join(' → ') + '. Con nhớ: A, Ă, Â; D, Đ; E, Ê; O, Ô, Ơ; U, Ư.'); }
  var m1_tdDS = dsai('từ điển', ['Từ điển giúp em hiểu nghĩa của từ.', 'Các từ trong từ điển xếp theo thứ tự bảng chữ cái.', 'Từ điển cho biết từ loại của từ.', 'Một từ có thể có nhiều nghĩa.', 'Sau mỗi nghĩa thường có ví dụ.', 'Kí hiệu t. cho biết đó là tính từ.', 'Khi viết văn, em có thể tra từ điển để dùng từ cho đúng.'], ['Từ dài đứng trước, từ ngắn đứng sau.', 'Mỗi từ chỉ có một nghĩa.', 'Muốn tra từ “sông”, em tìm ở phần chữ X.', 'Muốn tra một từ, em phải đọc từ trang đầu đến trang cuối.', 'Phần chữ Đ đứng trước phần chữ D.', 'Từ điển tiếng Việt dùng để tra số điện thoại.'], 'Từ điển xếp từ theo bảng chữ cái. Mỗi mục từ có từ loại, các nghĩa và ví dụ.');
  M1.td = [m1_tdDau, m1_tdPhan, m1_tdChu, m1_tdDS];

  /* dấu gạch ngang */
  var rGNl = tui(GN_CAU), GNK = ['t', 'c', 'l', 'n'];
  function m1_gnLa() { var x = rGNl(); return thu('<b>Dấu gạch ngang</b> trong ví dụ sau dùng để làm gì?' + eg(x[1]), GNK.map(function (g) { return GN_TEN[g]; }), GNK.indexOf(x[0]), 'Đứng đầu lời thoại: đánh dấu lời nói. Đứng giữa câu, kèm lời giải thích: đánh dấu phần chú thích. Đứng đầu mỗi ý: đánh dấu các ý liệt kê. Đứng giữa các tên: nối các từ ngữ trong liên danh.', { l: 'list', k: x[1] }); }
  function m1_gnCau() { var g = pick(GNK), K = lay(GNK.filter(function (x) { return x !== g; }), 2), c = function (h) { return pick(GN_CAU.filter(function (x) { return x[0] === h; }))[1]; }; return chon('Trường hợp nào dùng dấu gạch ngang để <b>' + nho1(GN_TEN[g]) + '</b>?', c(g), K.map(c), 'Hai trường hợp kia dùng dấu gạch ngang để ' + K.map(function (h) { return nho1(GN_TEN[h]); }).join(' và để ') + '.', { l: 'list', h: 1 }); }
  var rGNt = tui(GN_CHU);
  function m1_gnChu() { var x = rGNt(), P = x.p, i = x.i; return chon('Phần nào trong câu là <b>phần chú thích</b>?' + eg(gnViet(x).join(' ')), cl(P[i].replace(/\.$/, '')), (i > 2 ? [P[0] + ' ' + P[1], P[2]] : [P.slice(0, i).join(' '), P.slice(i + 1).join(' ')]).map(function (y) { return cl(y.replace(/\.$/, '')); }), 'Phần chú thích là phần giải thích thêm, nằm sau dấu gạch ngang: <b>' + P[i].replace(/\.$/, '') + '</b>.', { l: 'list' }); }
  var m1_gnDS = dsai('dấu gạch ngang', ['Lời nói của nhân vật thường bắt đầu bằng dấu gạch ngang ở đầu dòng.', 'Dấu gạch ngang có thể đứng giữa câu để đánh dấu phần chú thích.', 'Viết các ý liệt kê thành từng dòng, đầu mỗi dòng có dấu gạch ngang.', 'Trong “tàu Hà Nội – Lào Cai”, dấu gạch ngang nối hai tên trong một liên danh.', 'Dấu gạch ngang dài hơn dấu gạch nối.', 'Phần chú thích ở giữa câu có dấu gạch ngang ở cả hai bên.'], ['Dấu gạch ngang luôn đứng ở cuối câu.', 'Câu hỏi nào cũng phải có dấu gạch ngang.', 'Tên “Mát-xcơ-va” được viết bằng dấu gạch ngang.', 'Dấu gạch ngang dùng thay cho dấu chấm hỏi.', 'Chỉ lời nói của nhân vật mới dùng dấu gạch ngang.'], 'Dấu gạch ngang có bốn công dụng: đánh dấu lời nói, phần chú thích, các ý liệt kê và nối các từ ngữ trong liên danh. Tên nước ngoài dùng dấu gạch nối.');
  M1.gn = [m1_gnLa, m1_gnCau, m1_gnChu, m1_gnDS];

  /* điệp từ, điệp ngữ */
  var DPT = DP_CAU.filter(function (x) { return !/nhảy|gọi mặt|hát|thì thầm|Cảm_ơn/.test(x); }), rDPa = tui(DP_CAU), rDPb = tui(DP_CAU);
  function m1_dpCau() { var s = rDPa(), w = nho1ten(tuNhan(s, 'a')[0]); return chon('Câu nào có <b>điệp từ, điệp ngữ</b>?', sach(s), lay(CDAI, 2), 'Từ ngữ “' + w + '” được nhắc lại nhiều lần để nhấn mạnh. Đó là điệp từ, điệp ngữ.', { l: 'list' }); }
  function m1_dpNhom() { var n = rnd(2, 3), A = lay(DP_CAU, n); return nhom('Câu nào có <b>điệp từ, điệp ngữ</b>? Xếp vào đúng nhóm:', ['Có điệp từ, điệp ngữ', 'Không có'], A.map(function (x) { return [sach(x), 0]; }).concat(lay(CDAI, 5 - n).map(function (x) { return [x, 1]; })), 'Các từ ngữ được nhắc lại: ' + ke(A.map(function (x) { return nho1ten(tuNhan(x, 'a')[0]); })) + '.'); }
  function m1_dpTu() {
    var s = rDPb(), W = tuNhan(s, 'a').map(function (x) { return nho1ten(x).toLowerCase(); }), w = W[0], T = tokTV(s).filter(function (t) { return !t.g && t.w.replace(/[^a-zà-ỹđ]/gi, '').length > 1; }).map(function (t) { return t.w.toLowerCase(); }), S1 = lay(uniq(T.filter(function (t) { return T.filter(function (y) { return y === t; }).length === 1 && w.split(' ').indexOf(t) < 0; })), 2);
    return S1.length < 2 ? null : chon('Từ ngữ nào được <b>nhắc lại nhiều lần</b> trong câu?' + eg(sach(s)), w, S1, 'Từ ngữ “' + w + '” có mặt ' + W.length + ' lần, làm câu văn nhịp nhàng và nhấn mạnh ý.', { l: 'sym', k: s });
  }
  var DPS = ['Mặt trăng tròn như chiếc đĩa bạc.', 'Cánh diều cong như một chiếc thuyền nhỏ.', 'Tán bàng xoè ra như chiếc ô khổng lồ.', 'Giọt sương long lanh như hạt ngọc.', 'Cánh đồng lúa chín tựa tấm thảm vàng.', 'Tiếng suối trong như tiếng đàn.', 'Đôi mắt bé đen láy như hai hạt nhãn.', 'Mái tóc bà trắng như cước.', 'Hoa gạo đỏ như những đốm lửa.', 'Con đường uốn lượn như dải lụa mềm.'],
    DPN = ['Ông mặt trời thức dậy sau rặng tre.', 'Chị gió nô đùa với đám lá khô.', 'Bác gà trống dõng dạc gọi cả xóm dậy.', 'Cây bàng khoác tấm áo mới màu xanh non.', 'Mấy chú chim sẻ cãi nhau trên mái nhà.', 'Hàng tre nghiêng mình soi bóng xuống ao.', 'Chiếc bàn học buồn vì cả tuần chẳng ai ngồi.', 'Dòng sông vui vẻ hát suốt ngày đêm.', 'Hạt mưa rủ nhau xuống chơi với cỏ non.', 'Anh trống trường im lặng suốt ba tháng hè.'];
  function m1_dpBP() { var L = [[pick(DPS), 'So sánh'], [pick(DPN), 'Nhân hoá'], [sach(pick(DPT)), 'Điệp từ, điệp ngữ']]; return noi('Mỗi câu dùng <b>biện pháp</b> nào?', L, 'So sánh: có từ “như”, “tựa”. Nhân hoá: tả vật như tả người. Điệp từ, điệp ngữ: nhắc lại một từ ngữ nhiều lần.'); }
  M1.dp = [m1_dpCau, m1_dpNhom, m1_dpTu, m1_dpBP];

  /* kết từ */
  var KTM = ['và', 'nhưng', 'hoặc', 'vì', 'nên', 'nếu', 'của', 'với', 'để', 'tuy', 'mà', 'như'], KTX = ['chạy', 'xanh', 'nhà', 'học', 'đẹp', 'hoa', 'cười', 'cao', 'sách', 'mẹ', 'vui', 'bơi', 'sông', 'đỏ', 'viết', 'bạn'];
  function m1_ktNhieu() { var A = lay(KTM, 3); return nhieu('Những từ nào là <b>kết từ</b>?', A, lay(KTX, 3), 'Kết từ dùng để nối các từ ngữ hoặc các câu: ' + ke(A) + '. Các từ còn lại chỉ sự vật, hoạt động hoặc đặc điểm.'); }
  var KTC = [[['Vì …', 'Do …', 'Nhờ …'], '… nên …'], [['Nếu …', 'Hễ …'], '… thì …'], [['Tuy …', 'Mặc dù …', 'Dù …'], '… nhưng …'], [['Không những …', 'Không chỉ …'], '… mà còn …']], HUC = [['Càng …', '… càng …'], ['Bao nhiêu …', '… bấy nhiêu …'], ['Vừa …', '… đã …'], ['Đâu …', '… đấy …']];
  function m1_ktCap() { var L = KTC.map(function (x) { return [pick(x[0]), x[1]]; }); return noi('Nối hai nửa để được <b>cặp kết từ</b>:', L, 'Các cặp hay gặp: vì … nên …, nếu … thì …, tuy … nhưng …, không những … mà còn ….'); }
  var KTDC = dongs(`
Bạn Lan hát hay ___ múa cũng đẹp.|và|nếu, của
Chiếc khăn này ___ bà đan cho em.|do|nếu, nhưng
Em thích ăn xoài ___ không thích ăn mít.|nhưng|vì, của
Cả nhà đi bộ ___ trời rất mát.|vì|của, để
Quyển sách ___ thư viện còn rất mới.|của|nhưng, vì
Em dậy sớm ___ kịp tập thể dục.|để|nhưng, của
Cậu thích màu xanh ___ màu đỏ?|hay|vì, để
___ trời nắng thì chúng ta sẽ đi bơi.|Nếu|Tuy, Nhưng
Tuy nhà xa ___ Hà luôn đi học đúng giờ.|nhưng|nên, vì
Nhờ chăm luyện tập ___ Minh bơi rất giỏi.|nên|nhưng, hoặc
Không những Lan học giỏi ___ bạn ấy còn rất tốt bụng.|mà|nên, vì
Mẹ em nấu canh cua ___ rau đay.|với|nhưng, vì
Mái nhà sàn được lợp ___ lá cọ.|bằng|nhưng, vì
Mặt trăng tròn ___ chiếc đĩa bạc.|như|của, nên
Đội em thua ___ ai cũng cố gắng hết sức.|nhưng|của, để
Em viết thư ___ bạn ở Huế.|cho|nhưng, nên
Hà bị ốm ___ em vẫn cố làm bài.|nhưng|vì, của
Cây đa ___ làng em đã hơn trăm tuổi.|của|nên, nhưng
Chúng em quét lớp ___ lau bảng.|và|vì, nếu
Vì đường trơn ___ mọi người đi rất chậm.|nên|nhưng, hoặc
Con có thể vẽ ___ nặn con vật mình thích.|hoặc|vì, nên
Bà trồng rau ___ cả nhà có rau sạch quanh năm.|để|nhưng, của`);
  var m1_ktDien = dienChon('Chọn <b>kết từ</b> thích hợp điền vào chỗ trống:', KTDC);
  M1.kt = [m1_ktNhieu, m1_ktCap, m1_ktDien];

  /* câu đơn, câu ghép */
  function m1_cgChon() { var gh = Math.random() < 0.5, d = function () { return cdCau(pick(CD_CAU)); }, g = function () { return cgCau(pick(CG_CAU)); }, c = gh ? g() : d(), S1 = uniq([gh ? d() : g(), gh ? d() : g(), gh ? d() : g()]).slice(0, 2); return S1.length < 2 ? null : chon('Câu nào là <b>' + (gh ? 'câu ghép' : 'câu đơn') + '</b>?', c, S1, CG_NHO, { l: 'list' }); }
  var CGT = dongs(`
Trời mưa to, ___|đường phố ngập nước.|kéo dài suốt buổi chiều.; từ sáng sớm đến trưa.
Mẹ nấu cơm còn ___|em nhặt rau.|rất ngon và khéo.; trong căn bếp nhỏ.
Mặt trời lên cao, ___|sương tan dần.|chiếu xuống cánh đồng.; đỏ rực và ấm áp.
Gió thổi mạnh, ___|lá vàng rơi đầy sân.|từ phía biển vào.; suốt cả đêm qua.
Em học bài, ___|anh đọc báo.|làm bài tập.; chăm chỉ mỗi tối.
Trống trường vang lên, ___|học sinh ùa ra sân.|báo giờ ra chơi.; rộn rã khắp sân trường.
Đàn chim bay về, ___|cả khu vườn rộn tiếng hót.|đậu trên cành xoan.; rất đông và vui.
Vì trời rét đậm nên ___|trâu bò phải ở trong chuồng.|rất lạnh và buốt.; từ đêm hôm qua.
Bà kể chuyện, ___|các cháu ngồi quây quần lắng nghe.|về cô Tấm thảo hiền.; cho các cháu nghe.
Nếu em cố gắng thì ___|em sẽ tiến bộ.|chăm chỉ hơn trước.; mỗi ngày một chút.
Đèn vụt tắt, ___|cả phòng tối om.|sáng trở lại.; sau tiếng sấm lớn.
Xuân đến, ___|trăm hoa đua nở.|mang theo nắng ấm.; trên khắp mọi miền.
Chú mèo vờn quả bóng còn ___|chú chó nằm ngủ.|rất thích thú.; quanh sân nhà.
Thuyền cập bến, ___|mọi người ùa ra đón.|chở đầy cá tươi.; lúc trời vừa sáng.
Mùa hè đến, ___|hoa phượng nở đỏ rực.|nóng bức và oi ả.; trên khắp sân trường.`);
  var rCGT = tui(CGT);
  function m1_cgTiep() { var x = rCGT(); return chon('Viết tiếp phần nào để được <b>câu ghép</b>?' + eg(x[0].replace('___', '…')), x[1], x[2].split('; '), 'Câu ghép phải có từ hai cụm chủ ngữ – vị ngữ. Phần viết thêm “' + x[1].replace(/\.$/, '') + '” có đủ chủ ngữ và vị ngữ.', { l: 'list', k: x[0] }); }
  var m1_cgDS = dsai('câu đơn, câu ghép', ['Câu ghép có từ hai cụm chủ ngữ – vị ngữ trở lên.', 'Mỗi cụm chủ ngữ – vị ngữ trong câu ghép là một vế câu.', 'Câu đơn chỉ có một cụm chủ ngữ – vị ngữ.', 'Các vế của câu ghép có thể ngăn cách bằng dấu phẩy.', '“Gió thổi, lá rơi.” là câu ghép.', '“Bé ngủ.” là câu đơn.'], ['Câu nào dài thì là câu ghép.', 'Câu ghép là câu có hai dấu chấm.', '“Em và Lan cùng học bài.” là câu ghép.', 'Câu đơn không có chủ ngữ.', '“Hoa nở, ong bay đến.” là câu đơn.'], 'Con đếm số cụm chủ ngữ – vị ngữ: một cụm là câu đơn, từ hai cụm trở lên là câu ghép. “Em và Lan cùng học bài” chỉ có một cụm.');
  M1.cg = [m1_cgChon, m1_cgTiep, m1_cgDS];
  var N1T = { p: 'nối trực tiếp, chỉ dùng dấu câu', k: 'nối bằng một kết từ', c: 'nối bằng một cặp kết từ', h: 'nối bằng một cặp từ hô ứng' };
  function n1Chon(K) { return function () { var g = pick(K), S1 = lay(['p', 'k', 'c', 'h'].filter(function (x) { return x !== g; }), 2), c = nvCau(g); return chon('Câu ghép nào có các vế <b>' + N1T[g] + '</b>?', c, S1.map(nvCau), 'Câu đúng: <b>' + c + '</b> Trong hai câu kia, một câu ' + S1.map(function (x) { return N1T[x]; }).join('; một câu ') + '.', { l: 'list' }); }; }
  var N1D = dongs(`
Em quét nhà ___ chị rửa bát.|còn|của, bằng
Trời đã khuya ___ mẹ vẫn ngồi khâu áo.|nhưng|của, nếu
Nam đá bóng ___ Hải chơi cầu lông.|còn|của, bằng
Cô giáo giảng bài ___ chúng em chăm chú lắng nghe.|và|của, bằng
Bạn đến nhà tớ ___ tớ sang nhà bạn?|hay|vì, của
Đường xa ___ ai cũng vui.|nhưng|của, để
Mưa tạnh ___ nắng lại lên.|rồi|của, bằng
Cây bàng rụng hết lá ___ sân trường trống trải hẳn.|nên|của, hay
Bà đã già ___ mắt bà vẫn tinh.|nhưng|của, để
Em thích đọc truyện ___ anh em thích chơi cờ.|còn|của, để
Chúng em về nhà sớm ___ trời sắp mưa.|vì|của, hoặc
Chuông reo ___ cả lớp vào chỗ ngồi.|và|của, hay
Gà gáy sáng ___ bà nhóm bếp nấu cơm.|rồi|của, hay
Hôm nay, tớ rửa bát ___ cậu rửa bát?|hay|vì, của`);
  var m1_n1Dien = dienChon('Điền <b>kết từ</b> nào để nối hai vế của câu ghép?', N1D);
  M1.n1 = [n1Chon(['p', 'k']), m1_n1Dien, m1_cgTiep, m1_cgChon];
  var N2D = dongs(`
Trời ___ sáng, bà ___ dậy nhóm bếp.|vừa – đã|càng – càng, bao nhiêu – bấy nhiêu
Gió ___ mạnh, sóng ___ to.|càng – càng|đâu – đấy, bao nhiêu – bấy nhiêu
Mẹ đi ___, bé theo ___.|đâu – đấy|càng – càng, vừa – đã
Cô giáo dạy ___, em làm ___.|sao – vậy|càng – càng, vừa – đã
Người ___ làm, người ___ chịu.|nào – ấy|càng – càng, vừa – đã
Em ăn ___, bà lấy thêm ___.|bao nhiêu – bấy nhiêu|càng – càng, vừa – đã
Trống ___ dứt, học sinh ___ ùa ra sân.|vừa – đã|càng – càng, nào – ấy
Trời ___ mưa, đường ___ trơn.|càng – càng|đâu – đấy, sao – vậy
Rùa bò đến ___, kiến theo đến ___.|đâu – đấy|càng – càng, vừa – đã
Bố ___ về đến cổng, cún con ___ chạy ra mừng.|vừa – đã|càng – càng, bao nhiêu – bấy nhiêu
Con ___ luyện viết, chữ ___ đẹp.|càng – càng|đâu – đấy, nào – ấy
Ông bảo ___, cháu nghe ___.|sao – vậy|càng – càng, vừa – đã
Nước dâng ___, đê đắp cao ___.|bao nhiêu – bấy nhiêu|vừa – đã, càng – càng
Bạn ___ ngoan, bạn ___ được khen.|nào – ấy|đâu – đấy, bao nhiêu – bấy nhiêu`);
  function m1_n2Dien() { var x = m1_n2Rut(), h = x[1].split(' – '), i = 0; return chon('Cặp từ nào điền được vào hai chỗ trống?' + eg(trong(x[0])), x[1], x[2].split(', '), 'Câu đúng: ' + x[0].replace(/___/g, function () { return '<b>' + h[i++] + '</b>'; }) + ' “' + cl(h[0]) + '” và “' + h[1] + '” là cặp từ hô ứng nối hai vế câu ghép.', { l: 'list', k: x[0] }); }
  var m1_n2Rut = tui(N2D);
  function m1_n2Cap() { var A = lay(KTC, 2).map(function (x) { return [pick(x[0]), x[1]]; }), C = lay(HUC, 2); return noi('Nối hai nửa để được <b>cặp từ dùng để nối hai vế câu ghép</b>:', A.concat(C), 'Cặp kết từ: ' + A.map(function (x) { return '<b>' + (x[0] + ' ' + x[1]).replace('… …', '…') + '</b>'; }).join(', ') + '. Cặp từ hô ứng: ' + C.map(function (x) { return '<b>' + (x[0] + ' ' + x[1]).replace('… …', '…') + '</b>'; }).join(', ') + '.'); }
  M1.n2 = [n1Chon(['c', 'h']), m1_n2Dien, m1_n2Cap, m1_cgTiep];
  M1.ng = [m1_cgChon, n1Chon(['p', 'k', 'c', 'h']), m1_n1Dien, m1_n2Dien, m1_n2Cap];

  /* liên kết câu */
  var LAP1 = LK_LAP.concat(dongs(`
Bố đóng cho em một giá sách.|Giá_sách/a được sơn màu xanh lá.
Trước nhà em có một giàn hoa giấy.|Giàn_hoa/a nở hồng rực suốt mùa hè.
Chị tặng em một chiếc khăn len.|Chiếc_khăn/a ấm và rất mềm.
Làng em mới xây một cây cầu.|Cây_cầu/a nối hai bờ sông lại gần nhau.
Trong lớp có một chiếc tủ nhỏ.|Chiếc_tủ/a đựng đồ dùng học tập chung.
Sân trường có một cột cờ cao.|Cột_cờ/a đứng uy nghi giữa trời.
Đầu làng có một giếng nước cổ.|Giếng_nước/a trong vắt, mát lạnh quanh năm.
Em nuôi một chú vẹt xanh.|Chú_vẹt/a biết chào khách bằng tiếng người.
Trên bàn học có một chiếc đèn.|Chiếc_đèn/a toả ánh sáng dịu nhẹ.
Cuối tuần, cả nhà đi xem một vở kịch.|Vở_kịch/a làm ai cũng cười nghiêng ngả.
Cạnh trường có một công viên nhỏ.|Công_viên/a rợp bóng cây xanh.
Ông kể về một trận đánh năm xưa.|Trận_đánh/a diễn ra suốt ba ngày đêm.`)), rLAP1 = tui(LAP1), rLAP2 = tui(LAP1);
  function lapTu(x) { return tuNhan(x[1], 'a')[0]; }
  function m1_l1Dien() { var x = rLAP1(), w = lapTu(x), S1 = lay(LAP1.filter(function (y) { return lapTu(y) !== w; }), 2).map(lapTu); return chon('Điền từ ngữ nào để hai câu liên kết với nhau bằng cách <b>lặp từ ngữ</b>?' + eg(x[0] + ' ' + BLE + sach(x[1]).slice(w.length)), w, S1, 'Câu sau nhắc lại “' + nho1ten(w) + '” ở câu trước: ' + x[0] + ' <b>' + w + '</b>' + sach(x[1]).slice(w.length), { l: 'sym', k: x[0] }); }
  function m1_l1Tu() { var x = rLAP2(), w = lapTu(x), T = uniq(tokTV(x[1]).filter(function (t) { return !t.g && t.w.length > 2 && x[0].toLowerCase().indexOf(t.w.toLowerCase()) < 0; }).map(function (t) { return t.w.toLowerCase(); })); return chon('<b>Từ ngữ nào</b> được lặp lại để nối hai câu với nhau?' + eg(x[0] + ' ' + sach(x[1])), nho1ten(w), lay(T, 2), '“' + cl(w) + '” có ở cả hai câu. Đó là cách liên kết câu bằng lặp từ ngữ.', { l: 'sym', k: x[0] }); }
  var rLKa = tui(LAP1.map(function (x) { return [lkCap(x), 0]; }).concat(LK_NOI1.filter(function (x) { return !/(^|\s)cậu(\s|$)/.test(x[1]); }).map(function (x) { return [lkCap(x), 1]; }), LK_THAY1.map(function (x) { return [lkCap(x), 2]; })));
  function m1_lkLa() { var x = rLKa(); return thu('Hai câu sau liên kết với nhau bằng cách nào?' + eg(x[0]), ['Lặp từ ngữ', 'Dùng từ ngữ nối', 'Thay thế từ ngữ'], x[1], ['Câu sau nhắc lại một từ ngữ của câu trước.', 'Đầu câu sau có từ ngữ nối ý với câu trước.', 'Câu sau dùng một từ ngữ khác để thay cho từ ngữ của câu trước.'][x[1]] + ' Đó là cách ' + ['lặp từ ngữ', 'dùng từ ngữ nối', 'thay thế từ ngữ'][x[1]] + '.', { l: 'list', k: x[0] }); }
  function m1_lkLa1() { for (var k = 0, t = pick([0, 1]); k < 60; k++) { var q = m1_lkLa(); if (q.answer === t) return q; } return q; }
  M1.l1 = [m1_l1Dien, m1_l1Tu, m1_lkLa1];
  var NOIT = ['Vì vậy', 'Tuy nhiên', 'Ngoài ra', 'Hơn nữa', 'Sau đó', 'Cuối cùng', 'Thế nhưng', 'Do đó', 'Bên cạnh đó', 'Đầu tiên', 'Chẳng hạn', 'Tiếp theo'], NOIX = ['Cánh đồng', 'Dòng sông', 'Học sinh', 'Chạy nhảy', 'Rực rỡ', 'Chăm chỉ', 'Ngôi trường', 'Bông hoa', 'Lắng nghe', 'Xanh biếc', 'Quyển sách', 'Bạn bè'];
  function m1_l2Nhieu() { var A = lay(NOIT, 3); return nhieu('Những từ ngữ nào thường dùng để <b>nối câu sau với câu trước</b>?', A, lay(NOIX, 3), 'Từ ngữ nối thường đứng đầu câu sau: ' + ke(A) + '.'); }
  var L2D = dongs(`
Sáng nay trời nhiều mây. ___, trời vẫn không mưa.|Tuy nhiên|Vì vậy, Chẳng hạn
Em quên tưới cây cả tuần. ___, mấy chậu hoa héo rũ.|Vì thế|Tuy nhiên, Chẳng hạn
Món trứng rán rất dễ làm. ___, em đập trứng ra bát.|Đầu tiên|Tuy nhiên, Vì vậy
Vườn có nhiều cây ăn quả. ___, ở đây có cam, bưởi và ổi.|Chẳng hạn|Tuy nhiên, Vì vậy
Bạn Hà hát rất hay. ___, bạn còn biết chơi đàn.|Ngoài ra|Vì vậy, Tuy nhiên
Cả đội đá rất cố gắng. ___, đội em vẫn thua một bàn.|Thế nhưng|Vì vậy, Chẳng hạn
Đường làng được lát gạch sạch sẽ. ___, mọi người đi lại rất dễ dàng.|Nhờ vậy|Tuy nhiên, Trái lại
Em rửa sạch rau củ. ___, em thái nhỏ cho vào nồi.|Sau đó|Tuy nhiên, Trái lại
Hút thuốc lá có hại cho sức khoẻ. ___, chúng ta không nên hút thuốc.|Vì vậy|Tuy nhiên, Ngoài ra
Xe buýt chở được nhiều người. ___, đi xe buýt còn đỡ tốn tiền.|Hơn nữa|Tuy nhiên, Trái lại
Chú thỏ chạy rất nhanh. ___, chú lại thua rùa vì chủ quan.|Vậy mà|Vì vậy, Chẳng hạn
Cô giáo kể xong câu chuyện. ___, cả lớp cùng vỗ tay.|Sau đó|Tuy nhiên, Chẳng hạn
Nhiều loài thú ngủ đông. ___, gấu ngủ suốt mấy tháng mùa lạnh.|Chẳng hạn|Tuy nhiên, Trái lại
Mưa mỗi lúc một to. ___, trận đấu phải tạm dừng.|Vì vậy|Trái lại, Chẳng hạn
Nam luyện tập đều đặn suốt mùa hè. ___, cậu được chọn vào đội bơi.|Vì vậy|Tuy nhiên, Chẳng hạn
Hải không ôn bài. ___ cậu không làm được bài kiểm tra.|Kết quả là|Tuy nhiên, Ngoài ra
Rừng giúp giữ đất, giữ nước. ___, rừng còn là nhà của muôn loài.|Ngoài ra|Tuy nhiên, Chẳng hạn
Em nhặt rau, vo gạo. ___, em bắc nồi lên bếp.|Cuối cùng|Tuy nhiên, Chẳng hạn
Trời nắng gắt. ___, các bác nông dân vẫn ra đồng.|Tuy nhiên|Vì vậy, Chẳng hạn
Ra nắng, bạn nên đội mũ. ___, bạn cần uống đủ nước.|Bên cạnh đó|Tuy nhiên, Chẳng hạn`);
  var m1_l2Dien = dienChon('Điền <b>từ ngữ nối</b> nào vào chỗ trống?', L2D);
  function m1_lkLa2() { for (var k = 0, t = pick([0, 1]); k < 60; k++) { var q = m1_lkLa(); if (q.answer === t) return q; } return q; }
  M1.l2 = [m1_l2Nhieu, m1_l2Dien, m1_lkLa2];
  var L3C = dongs(`
Võ Thị Sáu hi sinh khi tuổi còn rất trẻ. ___ là tấm gương cho thanh niên noi theo.|Chị|Nó, Chúng
Bác Hồ rất yêu thiếu nhi. ___ thường gửi thư chúc mừng các cháu.|Người|Nó, Họ
Đàn bò thong thả gặm cỏ. ___ ve vẩy đuôi đuổi ruồi.|Chúng|Ông ấy, Nơi đây
Các bác sĩ làm việc suốt đêm. ___ không nghỉ một phút nào.|Họ|Nó, Nơi ấy
Huế có nhiều đền đài, lăng tẩm. ___ từng là kinh đô của nước ta.|Nơi đây|Ông ấy, Chúng
Cụ Sáu trồng rất nhiều hoa. ___ dậy từ sớm để tưới cây.|Ông|Nó, Họ
Cây phượng đứng giữa sân trường. ___ nở hoa đỏ rực mỗi độ hè về.|Nó|Họ, Anh ấy
Nam và Bình học rất giỏi. ___ còn hay giúp đỡ mọi người.|Hai bạn|Nó, Nơi đây
Vịnh Hạ Long có hàng nghìn hòn đảo. ___ được công nhận là di sản thế giới.|Kì quan ấy|Người ấy, Họ
Lan vừa đạt giải Nhất vẽ tranh. ___ cười rất tươi khi nhận quà.|Cô bé|Nơi ấy, Chúng
Đỉnh Phan-xi-păng cao nhất nước ta. ___ được gọi là “nóc nhà Đông Dương”.|Ngọn núi ấy|Cô bé ấy, Họ
Bà Tư chống gậy qua đường. Em chạy lại dắt tay ___.|cụ|nó, chúng
Mấy chú gà con mới nở. ___ lẽo đẽo theo mẹ khắp sân.|Chúng|Bác ấy, Nơi đây
Cô Hà dạy chúng em môn Âm nhạc. ___ hát rất hay.|Cô|Nó, Chúng
Chú mèo mướp nằm trên bậc cửa. ___ lim dim mắt sưởi nắng.|Nó|Họ, Nơi đây
Đà Lạt nổi tiếng với những vườn hoa. ___ đón du khách quanh năm.|Thành phố này|Cô bé này, Họ
Những cánh én bay về. ___ báo hiệu mùa xuân đã đến.|Chúng|Ông ấy, Nơi đây
Trần Quốc Tuấn là vị tướng tài thời Trần. ___ là tác giả của “Hịch tướng sĩ”.|Ông|Nó, Chúng`);
  var m1_l3Chon = dienChon('Từ ngữ nào điền vào chỗ trống để <b>thay cho từ ngữ ở câu trước</b>?', L3C), rL3L = tui(DT_LAP);
  function m1_l3Cau() {   /* chọn câu viết tiếp không lặp từ */
    var x = rL3L(), m = x[0].match(/^(.+?) \[(.+?)\] (.+)$/); if (!m) return null; var S2 = x[1] === 'Họ' ? ['Nó'] : ['Họ', 'Chúng'].filter(function (y) { return y !== x[1]; });
    return chon('Câu nào viết tiếp được mà <b>không lặp lại từ ngữ</b> của câu trước?' + eg(m[1]), x[1] + ' ' + m[3], [m[2] + ' ' + m[3], pick(S2) + ' ' + m[3]], '“' + cl(x[1]) + '” thay cho “' + nho1ten(m[2]) + '”. Hai câu vừa liên kết với nhau, vừa không bị lặp từ.', { l: 'list' });
  }
  function m1_lkLa3() { for (var k = 0, t = pick([0, 2]); k < 60; k++) { var q = m1_lkLa(); if (q.answer === t) return q; } return q; }
  M1.l3 = [m1_l3Chon, m1_l3Cau, m1_lkLa3];
  M1.lk = [m1_lkLa, m1_l1Dien, m1_l2Dien, m1_l3Chon, m1_l2Nhieu];

  /* viết hoa để tỏ lòng tôn trọng */
  var VHC = dongs(`
Cả dân tộc nhớ ơn Bác Hồ, nhớ ơn Người suốt đời.|Cả dân tộc nhớ ơn Bác Hồ, nhớ ơn người suốt đời.|Cả dân tộc nhớ ơn Bác hồ, nhớ ơn Người suốt đời.
Các chiến sĩ sẵn sàng hi sinh vì Tổ quốc.|Các chiến sĩ sẵn sàng hi sinh vì tổ quốc.|Các Chiến sĩ sẵn sàng hi sinh vì Tổ quốc.
Bác Hồ đi xa nhưng tình thương của Người còn mãi.|Bác Hồ đi xa nhưng tình thương của người còn mãi.|Bác hồ đi xa nhưng tình thương của Người còn mãi.
Lá cờ Tổ quốc tung bay trên cột cờ Lũng Cú.|Lá cờ tổ quốc tung bay trên cột cờ Lũng Cú.|Lá cờ Tổ quốc tung bay trên cột cờ lũng cú.
Em gửi thư cho bác Lan ở Cần Thơ.|Em gửi thư cho bác lan ở Cần Thơ.|Em gửi thư cho bác Lan ở cần thơ.
Người dân quê em rất hiếu khách.|Người Dân quê em rất hiếu khách.|người dân quê em rất hiếu khách.
Nhà sàn của Bác Hồ nằm bên ao cá.|Nhà sàn của bác Hồ nằm bên ao cá.|Nhà sàn của Bác hồ nằm bên ao cá.
Có rất nhiều người đến viếng Lăng Bác.|Có rất nhiều Người đến viếng Lăng Bác.|Có rất nhiều người đến viếng Lăng bác.
Thế hệ trẻ nguyện xây dựng Tổ quốc giàu đẹp.|Thế hệ trẻ nguyện xây dựng tổ quốc giàu đẹp.|thế hệ trẻ nguyện xây dựng Tổ quốc giàu đẹp.
Bác bảo vệ trường em rất vui tính.|Bác Bảo Vệ trường em rất vui tính.|bác bảo vệ trường em rất vui tính.
Bác Hồ sống giản dị, cả đời Người lo cho dân.|Bác Hồ sống giản dị, cả đời người lo cho dân.|Bác hồ sống giản dị, cả đời Người lo cho dân.
Ông em từng được gặp Bác Hồ ở Việt Bắc.|Ông em từng được gặp bác hồ ở Việt Bắc.|Ông em từng được gặp Bác Hồ ở việt bắc.
Chúng em hát vang bài ca về Tổ quốc thân yêu.|Chúng em hát vang bài ca về tổ quốc thân yêu.|Chúng em Hát Vang bài ca về Tổ quốc thân yêu.
Bà con vẫy cờ đón Bác Hồ về thăm làng.|Bà con vẫy cờ đón bác hồ về thăm làng.|Bà con vẫy cờ đón Bác Hồ về thăm Làng.`), rVHC = tui(VHC);
  function m1_vhChon() { var x = rVHC(); return chon('Câu nào viết hoa <b>đúng</b>?', x[0], [x[1], x[2]], 'Câu đúng: <b>' + x[0] + '</b> Viết hoa chữ đầu câu, tên riêng và các từ tỏ lòng tôn trọng đặc biệt như Bác, Người (chỉ Bác Hồ), Tổ quốc.', { l: 'list' }); }
  var VHD = dongs(`
Khi Bác Hồ về thăm, bà con vui mừng đón ___.|Người|người, NGƯỜI
Nhân dân ta mãi biết ơn ___ Hồ.|Bác|bác, BÁC
Hôm nay ___ thợ điện đến sửa đèn.|bác|Bác, BÁC
Quân và dân ta quyết tâm bảo vệ ___.|Tổ quốc|tổ quốc, TỔ QUỐC
Ngoài sân có ba ___ đang nói chuyện.|người|Người, NGƯỜI
Cả lớp đọc vang thư Trung thu của ___ Hồ.|Bác|bác, BÁC
Anh bộ đội chào lá cờ ___ rồi lên đường.|Tổ quốc|tổ quốc, TỔ QUỐC
Nhà em có bốn ___.|người|Người, NGƯỜI
Bác Hồ đi xa, đồng bào vẫn nhớ lời ___ dặn.|Người|người, NGƯỜI
Em lễ phép chào ___ hàng xóm.|bác|Bác, BÁC
Mỗi miền quê đều là một phần của ___ Việt Nam.|Tổ quốc|tổ quốc, TỔ QUỐC
Trong ảnh, ___ Hồ đang chia kẹo cho các cháu.|Bác|bác, BÁC
Mẹ gửi ___ Hai một giỏ cam.|bác|Bác, BÁC
Trên xe có một ___ khách lạ.|người|Người, NGƯỜI
Bác Hồ rất giản dị, bữa cơm của ___ chỉ có vài món.|Người|người, NGƯỜI`);
  var m1_vhDien = dienChon('Cách viết nào đúng khi điền vào chỗ trống?', VHD, function (x) { return 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>') + ' ' + (/^[A-ZĐ]/.test(x[1]) ? 'Viết hoa chữ đầu để tỏ lòng tôn trọng đặc biệt.' : 'Ở đây “' + x[1] + '” là danh từ chung bình thường nên viết thường.'); });
  var VHN = ['nhớ ơn <b>Người</b>', '<b>Bác</b> Hồ kính yêu', 'hi sinh vì <b>Tổ quốc</b>', 'năm điều <b>Bác</b> dạy', 'lá cờ <b>Tổ quốc</b>', 'lời dạy của <b>Người</b>', 'bảo vệ <b>Tổ quốc</b>', 'nhà sàn của <b>Bác</b>'], VHR = ['thành phố <b>Huế</b>', 'bạn <b>Minh</b>', 'sông <b>Hồng</b>', 'núi <b>Ba Vì</b>', 'cô <b>Hạnh</b>', 'chợ <b>Bến Thành</b>', 'đảo <b>Phú Quốc</b>', 'anh <b>Kim Đồng</b>', 'tỉnh <b>Nghệ An</b>', 'hồ <b>Ba Bể</b>'];
  function m1_vhNhom() { var n = rnd(2, 3); return nhom('Từ in đậm viết hoa vì lí do gì? Xếp vào đúng nhóm:', ['Tỏ lòng tôn trọng', 'Là tên riêng'], lay(VHN, n).map(function (x) { return [x, 0]; }).concat(lay(VHR, 5 - n).map(function (x) { return [x, 1]; })), 'Người, Bác, Tổ quốc vốn là danh từ chung, được viết hoa để tỏ lòng tôn trọng đặc biệt. Tên người, tên đất là tên riêng nên luôn viết hoa.', { itemHtml: true }); }
  var m1_vhDS = dsai('cách viết hoa', ['Từ “Người” chỉ Bác Hồ được viết hoa để tỏ lòng kính yêu.', 'Danh từ chung thường viết thường khi đứng giữa câu.', 'Tên riêng của người luôn viết hoa.', 'Từ “Tổ quốc” viết hoa chữ T để tỏ lòng tôn trọng.', 'Chữ đầu câu phải viết hoa.', 'Tên sông, tên núi là tên riêng nên viết hoa.'], ['Danh từ nào cũng phải viết hoa.', 'Muốn tỏ lòng tôn trọng thì viết hoa cả câu.', 'Từ “người” ở chỗ nào cũng viết hoa.', 'Tên riêng có thể viết thường cho nhanh.', 'Từ “bác” trong “bác bảo vệ” phải viết hoa.'], 'Viết hoa chữ đầu câu, tên riêng và một số danh từ chung khi muốn tỏ lòng tôn trọng đặc biệt.');
  M1.vh = [m1_vhChon, m1_vhDien, m1_vhNhom, m1_vhDS];

  /* tên người, tên địa lí nước ngoài */
  var NNM = ['Tô-ki-ô', 'Oa-sinh-tơn', 'Béc-lin', 'Đác-uyn', 'Xinh-ga-po', 'Ma-lai-xi-a', 'Bra-xin', 'Pê-ru', 'Ca-na-đa', 'Vôn-ga', 'Đa-nuýp', 'Nen-xơn Man-đê-la', 'Ác-si-mét', 'Pi-ta-go', 'Cô-péc-ních', 'Ni-cô-la Tét-la', 'An-be Anh-xtanh', 'Sác-lơ Đác-uyn', 'Phi-đen Cát-xtơ-rô', 'Can-bê-ra'], rNNM = tui(NNM);
  function m1_nnDung() { var f = rNNM(); return chon('Tên nước ngoài nào viết <b>đúng</b>?', f, lay(nnSai(f), 2), 'Viết đúng: <b>' + f + '</b>. ' + NN_NHO); }
  var NNP = ['An-đéc-xen', 'Ê-đi-xơn', 'Ma-ri Quy-ri', 'Bét-tô-ven', 'Niu-tơn', 'Lép Tôn-xtôi', 'Đác-uyn', 'Ga-li-lê', 'Lu-i Pa-xtơ', 'Khổng Tử', 'Lý Bạch', 'Ác-si-mét'], NNL = ['Pa-ri', 'Luân Đôn', 'Xa-ha-ra', 'A-ma-dôn', 'Hi-ma-lay-a', 'Nhật Bản', 'Cu-ba', 'Tô-ki-ô', 'Mát-xcơ-va', 'Ai Cập', 'Bắc Kinh', 'Xinh-ga-po'];
  function m1_nnLoai() { var n = rnd(2, 3), A = lay(NNP, n), C = lay(NNL, 5 - n); return nhom('Xếp các tên vào đúng nhóm:', ['Tên người', 'Tên địa lí'], A.map(function (x) { return [x, 0]; }).concat(C.map(function (x) { return [x, 1]; })), 'Tên người: ' + ke(A) + '. Tên địa lí (nước, thành phố, sông, núi, sa mạc): ' + ke(C) + '.'); }
  var NNT = dongs(`
Pháp|Pa-ri
Nhật Bản|Tô-ki-ô
Nga|Mát-xcơ-va
Trung Quốc|Bắc Kinh
Anh|Luân Đôn
Lào|Viêng Chăn
Cam-pu-chia|Phnôm Pênh
Thái Lan|Băng Cốc
Mĩ|Oa-sinh-tơn
Đức|Béc-lin
I-ta-li-a|Rô-ma
Tây Ban Nha|Ma-đrít
Hàn Quốc|Xơ-un
Cu-ba|La Ha-ba-na
Ấn Độ|Niu Đê-li
Ô-xtrây-li-a|Can-bê-ra`);
  function m1_nnThuDo() { var L = lay(NNT, 4); return noi('Nối tên nước với <b>thủ đô</b> của nước ấy:', L, L.map(function (x) { return 'Thủ đô của ' + x[0] + ' là <b>' + x[1] + '</b>'; }).join('; ') + '. Con để ý cách viết hoa và dấu gạch nối trong mỗi tên.'); }
  var m1_nnDS = dsai('cách viết tên nước ngoài', ['Tên “Lép Tôn-xtôi” có hai bộ phận là “Lép” và “Tôn-xtôi”.', 'Chữ cái đầu mỗi bộ phận của tên phải viết hoa.', 'Trong tên phiên âm, giữa các tiếng của một bộ phận có dấu gạch nối.', 'Tên “Nhật Bản” viết hoa giống tên riêng Việt Nam.', 'Tên “Bắc Kinh” không có dấu gạch nối.', 'Tên “Cu-ba” có một dấu gạch nối.'], ['Tiếng nào trong tên “Xa-ha-ra” cũng phải viết hoa.', 'Tên nước ngoài được viết thường tất cả các chữ.', 'Tên “Pa-ri” phải viết là “Pa Ri”.', 'Giữa hai bộ phận của tên “Ma-ri Quy-ri” có dấu gạch nối.', 'Tên “Luân Đôn” phải viết là “Luân-đôn”.'], NN_NHO);
  M1.nn = [m1_nnDung, m1_nnLoai, m1_nnThuDo, m1_nnDS];

  /* từ ngữ theo chủ điểm: từ|nghĩa|câu có ___|hai từ sai */
  var TU5 = {
    u1: dongs(`
mải mê|tập trung vào một việc, quên mọi thứ xung quanh|Bé Na ___ xếp hình, quên cả giờ ăn.|lấm lem, nuối tiếc
háo hức|vui và nóng lòng chờ đợi|Cả lớp ___ chờ chuyến cắm trại ngày mai.|lấm lem, thủ thỉ
hồn nhiên|trong sáng, tự nhiên, không lo nghĩ|Nụ cười ___ của em bé làm cả nhà vui lây.|lấm lem, tò mò
tinh nghịch|thích đùa vui, trêu chọc một cách đáng yêu|Cậu bé ___ giấu dép của anh rồi chạy biến.|nuối tiếc, gắn bó
khúc khích|(tiếng cười) nhỏ và liên tiếp|Mấy bạn gái che miệng cười ___.|lấm lem, gắn bó
tò mò|rất muốn biết, muốn khám phá|Chú mèo con ___ ngó vào chiếc hộp lạ.|khúc khích, nuối tiếc
lấm lem|bị dính bẩn nhiều chỗ|Nặn đất xong, tay chân bé ___.|háo hức, thủ thỉ
nuối tiếc|buồn vì điều tốt đẹp đã qua|Hè hết rồi, em ___ những ngày ở quê ngoại.|thủ thỉ, khúc khích
thủ thỉ|nói nhỏ nhẹ, thân mật|Nằm cạnh bà, em ___ kể chuyện ở lớp.|lấm lem, phiêu lưu
kí ức|những điều đã qua còn nhớ lại được|Cánh diều của ông còn mãi trong ___ của em.|giấc ngủ, trò chơi
phiêu lưu|đi đến nhiều nơi xa lạ, gặp chuyện bất ngờ|Em mơ được ___ khắp biển cả trên một con tàu.|sum vầy, lấm lem
gắn bó|thân thiết, khó rời xa nhau|Đôi bạn ấy ___ với nhau từ hồi mẫu giáo.|lấm lem, tò mò
sum vầy|quây quần vui vẻ bên nhau|Ngày Tết, cả nhà ___ bên mâm cơm.|phiêu lưu, lấm lem
nâng niu|cầm, giữ rất nhẹ nhàng vì quý|Bé ___ con búp bê mẹ tặng.|khúc khích, phiêu lưu`),
    u2: dongs(`
kì vĩ|to lớn, lạ và đẹp khác thường|Hang động ___ khiến du khách trầm trồ.|róc rách, bé xíu
róc rách|(tiếng nước) chảy nhẹ qua khe đá|Dòng suối ___ chảy suốt ngày đêm.|lởm chởm, um tùm
um tùm|(cây cối) mọc dày và rậm|Vườn bỏ hoang, cây cối mọc ___.|róc rách, lấp lánh
lởm chởm|(đá) nhọn, nhô lên không đều|Vách núi đá ___ rất khó leo.|róc rách, um tùm
lấp lánh|phát ra ánh sáng lúc mạnh lúc nhẹ|Đêm hè, muôn vì sao ___ trên trời.|um tùm, róc rách
thạch nhũ|khối đá rủ từ trần hang do nước nhỏ giọt tạo thành|Những cột ___ trong hang trông như rèm đá.|cỏ non, sương sớm
tán lá|phần cành xanh xoè rộng như cái ô|Nắng xuyên qua ___ rọi xuống mặt đất.|rễ cây, lòng đất
thuỷ triều|nước biển dâng lên, hạ xuống theo giờ trong ngày|Khi ___ rút, bãi cát lộ ra mênh mông.|cầu vồng, bão tuyết
phù sa|đất mịn, màu mỡ do nước sông bồi đắp|Nước lũ rút, để lại lớp ___ màu mỡ.|sương mù, nắng gắt
nguyên sinh|(rừng) có từ lâu đời, chưa bị con người thay đổi|Khu rừng ___ này có nhiều cây cổ thụ nghìn năm.|nhân tạo, mới trồng
mênh mông|rất rộng, nhìn không thấy bờ|Con thuyền nhỏ trôi trên mặt biển ___.|um tùm, lởm chởm
khám phá|tìm ra điều mới lạ|Đoàn thám hiểm vào ___ hang động.|gieo trồng, chăn nuôi
bảo tồn|giữ gìn để không bị mất đi|Chúng ta phải ___ các loài thú quý hiếm.|săn bắt, xua đuổi
heo hút|(nơi) xa và vắng người|Bản nhỏ nằm ___ giữa núi rừng.|róc rách, lấp lánh`),
    u3: dongs(`
kiên trì|làm đến cùng dù gặp khó khăn|Nhờ ___ luyện viết, chữ Nam đẹp hẳn lên.|lơ đãng, vội vàng
hiếu học|ham thích tìm tòi, mở mang hiểu biết|Cậu bé nghèo ___ ngày ngày ra thư viện đọc sách.|lười biếng, tham ăn
khổ luyện|rèn tập rất vất vả trong thời gian dài|Sau nhiều năm ___, chị trở thành vận động viên giỏi.|rong chơi, ngủ quên
sáng tạo|nghĩ ra cái mới|Các bạn ___ ra một món đồ chơi từ vỏ hộp.|sao chép, bắt chước
kiến thức|những điều hiểu biết do học tập mà có|Sách cho em nhiều ___ bổ ích.|đồ ăn, tiếng động
lơ đãng|không chú ý vào việc đang làm|Vì ___ trong giờ học, Tuấn không hiểu bài.|chăm chú, kiên trì
thắc mắc|chưa hiểu, muốn được giải đáp|Có điều gì ___, em cứ hỏi cô nhé.|khoe khoang, giận dỗi
thành thạo|làm quen tay, rất giỏi|Sau một tháng, em đã dùng máy tính ___.|vụng về, lơ đãng
tài năng|sự giỏi giang hơn hẳn người khác về một việc|Cả trường khâm phục ___ đánh đàn của Hà.|sự lười nhác, lỗi lầm
trải nghiệm|tự mình làm, tự mình biết|Buổi tham quan cho em được ___ nghề làm gốm.|quên lãng, trốn tránh
nghiền ngẫm|đọc, suy nghĩ kĩ và lâu|Bố ngồi ___ từng trang sách cổ.|xé nát, bỏ quên
tấm gương|người tốt để mọi người noi theo|Thầy Nguyễn Ngọc Ký là ___ về nghị lực.|câu đố, bài toán
say mê|rất thích, dồn hết tâm trí|Minh ___ đọc sách đến quên giờ ngủ.|chán ghét, lơ đãng
bền bỉ|dai sức, làm lâu mà không biết mệt|Vận động viên ___ chạy hết quãng đường dài.|lơ đãng, nản chí`),
    u4: dongs(`
nghệ nhân|người rất khéo tay, rất giỏi một việc thủ công cổ truyền|Bác Sáu là ___ nặn tò he nổi tiếng.|khán giả, bệnh nhân
khán giả|người xem biểu diễn|Cuối buổi diễn, ___ vỗ tay vang dội.|nhạc cụ, sân khấu
du dương|(âm thanh) êm ái, lúc cao lúc thấp|Tiếng sáo ___ vang lên giữa đêm trăng.|chói tai, rực rỡ
uyển chuyển|(động tác) mềm mại, nhẹ nhàng|Điệu múa nón thật ___, ai xem cũng khen.|cứng nhắc, chua chát
hoạ tiết|hình vẽ trang trí|Trên mặt trống đồng có nhiều ___ hình chim.|tiếng nói, mùi hương
nhạc cụ|đồ dùng để đánh, gảy, thổi ra âm thanh|Đàn bầu là ___ của dân tộc ta.|trang phục, món ăn
biểu diễn|trình bày nghệ thuật cho người khác xem|Tối nay, đội văn nghệ ___ ở sân đình.|cày ruộng, chấm bài
dân gian|do nhiều người bình thường sáng tạo, truyền từ đời này sang đời khác|Tranh Đông Hồ là dòng tranh ___ của nước ta.|hiện đại, nước ngoài
điêu luyện|rất giỏi, rất thành thục nhờ làm đi làm lại nhiều|Cô nghệ sĩ kéo đàn thật ___.|vụng về, ngượng nghịu
tưởng tượng|hình dung trong đầu điều chưa thấy|Em ___ ra một thành phố dưới đáy biển.|sờ thấy, cân đo
giai điệu|chuỗi âm thanh nối nhau thành bài nhạc|Bài dân ca có ___ nhẹ nhàng.|màu sắc, mùi vị
trưng bày|đặt ra cho nhiều người đến xem|Tranh của các bạn được ___ ở hành lang.|cất kín, xoá bỏ
nhào nặn|bóp đi bóp lại cho dẻo và thành hình|Đôi tay bác thợ ___ khối đất thành chiếc bình.|thổi sáo, gảy đàn
say sưa|rất thích thú, quên hết mọi việc|Cả nhà ___ xem chèo, quên cả giờ ngủ.|chán nản, giận dữ`),
    u5: dongs(`
sẻ chia|cùng chịu, cùng hưởng với người khác|Bạn bè ___ với nhau niềm vui, nỗi buồn.|giành giật, cãi cọ
nhân hậu|hiền và giàu lòng thương người|Bà cụ ___ nuôi cả đàn mèo hoang.|độc ác, lạnh lùng
cần cù|chăm chỉ, chịu khó|Người nông dân ___ làm ra hạt gạo.|lười nhác, hững hờ
hi sinh|chịu mất những điều quý giá của mình vì người khác|Cha mẹ ___ nhiều thứ để con được học hành.|đòi hỏi, lãng phí
quan tâm|để ý, chăm lo đến|Cô giáo luôn ___ đến từng học sinh.|bỏ mặc, xa lánh
biết ơn|nhớ công lao của người đã giúp mình|Em ___ các thầy cô đã dạy dỗ em.|chê trách, giận hờn
giản dị|không cầu kì, không xa hoa|Ông sống ___ trong căn nhà nhỏ.|xa hoa, ồn ào
lam lũ|làm ăn vất vả, cực nhọc|Mẹ ___ sớm hôm ngoài đồng.|thảnh thơi, rực rỡ
ấm áp|cho ta cảm giác dễ chịu vì được yêu thương|Lời động viên ___ của cô giúp em tự tin hơn.|lạnh nhạt, gắt gỏng
bao dung|rộng lòng tha thứ cho người có lỗi|Thầy ___ bỏ qua lỗi lầm của chúng em.|lạnh lùng, giận dữ
nhường nhịn|chịu thiệt một chút để người khác vui|Anh em trong nhà phải biết ___ nhau.|tranh giành, trêu tức
tự nguyện|vui lòng làm, không ai bắt|Không ai bắt, các bạn vẫn ___ đến dọn vườn trường vào Chủ nhật.|bị ép, miễn cưỡng
hiếu thảo|kính yêu, chăm sóc ông bà, cha mẹ|Người con ___ ngày đêm chăm mẹ ốm.|vô tâm, bướng bỉnh
lạc quan|luôn vui và tin vào điều tốt đẹp|Dù bị ốm, chú vẫn ___, hay cười.|buồn rầu, cau có`),
    u6: dongs(`
đặc sản|món ngon, vật quý riêng của một vùng|Nhãn lồng là ___ của Hưng Yên.|trò chơi, câu hát
lễ hội|ngày vui chung của cả vùng, có rước kiệu, trò chơi|Hằng năm, ___ đền Hùng diễn ra vào tháng Ba âm lịch.|đặc sản, cánh đồng
thổ cẩm|vải dệt tay nhiều màu của đồng bào miền núi|Váy áo may bằng ___ rực rỡ sắc màu.|giấy báo, vỏ cây
kênh rạch|đường nước nhỏ nối với sông|Miền Tây có ___ chằng chịt, đi đâu cũng bằng xuồng.|đồi núi, hang động
đại ngàn|rừng rất rộng, có nhiều cây to lâu đời|Tiếng cồng vang xa giữa ___ Tây Nguyên.|mặt biển, sa mạc
trù phú|giàu có, đông vui, nhiều sản vật|Nhờ phù sa, vùng đất này ngày càng ___.|nghèo nàn, khô cằn
hương vị|mùi thơm và độ ngon riêng của món ăn|Bát phở giữ nguyên ___ xưa.|âm thanh, tiếng nói
nhộn nhịp|đông người, nhiều hoạt động|Chợ nổi ___ từ lúc tờ mờ sáng.|vắng tanh, im lìm
truyền thống|nếp hay có từ lâu, được giữ gìn qua nhiều đời|Gói bánh chưng ngày Tết là nét đẹp ___.|xa lạ, mới mẻ
hiếu khách|niềm nở, tốt với người đến chơi nhà|Người dân nơi đây rất ___, gặp ai cũng mời vào nhà.|khó tính, keo kiệt
thơ mộng|đẹp và gợi cảm xúc như trong tranh vẽ|Dòng sông Hương ___ chảy qua thành phố Huế.|khô cằn, ồn ã
xao xuyến|rung động, nhớ nhung trong lòng|Câu hò khiến người xa quê ___.|giận dữ, buồn ngủ
trĩu trịt|(quả) sai đến nỗi cành nặng xuống|Năm nay được mùa, vườn nhãn ___ quả.|trống trơn, thưa thớt
bạt ngàn|nhiều và trải rất rộng|Cây cao su mọc ___ trên đất đỏ, nhìn mãi không thấy hết.|lưa thưa, lẻ loi`),
    u7: dongs(`
văn hiến|nền nếp, học vấn lâu đời, tốt đẹp|Nước ta có nghìn năm ___.|giao thông, thời tiết
danh y|thầy thuốc giỏi, nổi tiếng|Hải Thượng Lãn Ông là một ___.|hoạ sĩ, ca sĩ
hiền tài|người giỏi giang và có đức|Nhà vua mở khoa thi để tìm ___.|giặc ngoại xâm, vàng bạc
anh hùng|người có công lao lớn, được mọi người kính phục|Phan Đình Giót là ___ lấy thân mình lấp lỗ châu mai.|khán giả, du khách
khởi nghĩa|nổi dậy đánh đuổi kẻ thống trị|Hai Bà Trưng phất cờ ___.|biểu diễn, thi đấu
độc lập|không bị nước khác thống trị|Ngày 2 tháng 9 năm 1945, nước ta tuyên bố ___.|đầu hàng, giải tán
kháng chiến|đánh giặc lâu dài để giữ nước|Cả nước cùng ___ chống giặc.|du lịch, ca hát
di tích|nơi còn lại dấu vết của thời xưa|Văn Miếu – Quốc Tử Giám là ___ nổi tiếng.|bãi biển, khu chợ
liêm khiết|trong sạch, không tham của cải|Vị quan ___ trả lại hết quà biếu.|tham lam, kiêu ngạo
tận tuỵ|hết lòng vì công việc|Người thầy thuốc ___ chăm sóc bệnh nhân suốt đêm.|hời hợt, cẩu thả
bất khuất|không chịu đầu hàng, không cúi đầu trước kẻ thù|Nhân dân ta có truyền thống ___ chống ngoại xâm.|yếu hèn, sợ hãi
hậu thế|những người đời sau|Tên tuổi của ông được ___ ghi nhớ mãi.|kẻ thù, người xưa
nghị lực|sức mạnh tinh thần giúp vượt khó|Mù loà, cụ Đồ Chiểu vẫn đầy ___.|sợ hãi, nghi ngờ
công lao|việc tốt lớn đã làm cho mọi người|Chúng em nhớ ơn ___ của các anh hùng.|lỗi lầm, giấc mơ`),
    u8: dongs(`
hoà bình|không có chiến tranh|Trẻ em trên thế giới đều mong được sống trong ___.|bóng tối, bão tố
hành tinh|khối tròn rất lớn quay quanh một ngôi sao|Trái Đất là ___ xanh của chúng ta.|đám mây, tia nắng
biên giới|đường chia đất đai giữa hai nước|Các chú bộ đội ngày đêm canh gác vùng ___.|sân trường, hồ bơi
tiết kiệm|dùng vừa đủ, không phí phạm|Tắt đèn khi ra khỏi phòng là ___ điện.|lãng phí, đánh mất
hữu nghị|thân thiết, hợp tác giữa các nước|Hai nước luôn giúp đỡ nhau, có quan hệ ___ lâu đời.|thù địch, xa lạ
công nghệ|cách làm và máy móc hiện đại phục vụ cuộc sống|Nhờ ___, em nhìn thấy bố qua màn hình khi bố ở xa.|truyện cổ, trò đùa
ô nhiễm|bị bẩn đến mức có hại|Khói xe làm không khí bị ___.|trong lành, thơm mát
tái chế|làm đồ cũ thành đồ dùng được|Chúng em ___ chai nhựa thành chậu cây.|vứt bỏ, đốt cháy
cứu hộ|giúp người đang gặp nguy hiểm|Đội ___ đưa người dân ra khỏi vùng ngập.|văn nghệ, bóng đá
khí hậu|nắng, mưa, nóng, lạnh thường có ở một vùng|Vùng núi cao có ___ mát mẻ quanh năm.|tiếng nói, món ăn
tình nguyện|tự xin làm việc có ích, không đòi trả công|Thương trẻ em vùng cao, chị Hà ___ lên bản dạy chữ.|từ chối, ngại ngần
toàn cầu|của cả thế giới|Bảo vệ môi trường là việc ___.|trong nhà, cá nhân
đoàn kết|gắn bó thành một khối vì việc chung|Các nước ___ chống lại dịch bệnh.|chia rẽ, tranh cãi
thân thiện|cởi mở, dễ gần|Chú rô-bốt ___ vẫy tay chào các bạn nhỏ.|cáu kỉnh, dữ tợn`)
  };
  function tuNoi(u) { var B = lay5(TU5[u], 4); return function () { var L = B(); return noi('Nối mỗi từ ngữ với <b>nghĩa</b> của nó:', L.map(function (x) { return [x[0], x[1]]; }), L.map(function (x) { return '<b>' + cl(x[0]) + '</b>: ' + x[1]; }).join('.<br>') + '.', { key: 'tuN' + u + L.map(function (x) { return x[0]; }).join() }); }; }
  function lay5(L, n) { var q = []; return function () { if (q.length < n) q = shuffle(L); return q.splice(0, n); }; }   /* mỗi lần n mục, hết bộ mới lặp lại */
  function tuDien(u) { return dienChon('Từ ngữ nào hợp nhất với chỗ trống?', TU5[u].map(function (x) { return [x[2], x[0], x[3]]; }), function (x) { var y = TU5[u].filter(function (z) { return z[2] === x[0]; })[0]; return 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>') + ' “' + cl(y[0]) + '” nghĩa là ' + y[1] + '.'; }); }

  /* thành ngữ, tục ngữ: ghép hai nửa câu */
  function tnHai(x) {
    var c = tnCau(x), P = c.split(', '), W; if (P.length > 1) { var k = Math.ceil(P.length / 2); return [P.slice(0, k).join(', ') + ',', P.slice(k).join(', ')]; }
    W = c.split(' '); if (W.length < 4) return null; var i = c === 'Học đi đôi với hành' ? 1 : -1;
    if (i < 0) W.forEach(function (w, j) { if (i < 0 && j < W.length - 1 && (w === 'như' && j > 0 || j > 1 && /^(không|chẳng|hơn|đố|bằng|còn)$/.test(w))) i = j; });   /* ngắt trước các từ này cho tự nhiên */
    if (i < 0) i = Math.floor(W.length / 2); return [W.slice(0, i).join(' '), W.slice(i).join(' ')];
  }
  function tnNua(u) { var B = lay5(TN5[u].filter(tnHai), 4); return function () { var L = B(), Q = L.map(tnHai); if (uniq(Q.map(function (x) { return x[1]; })).length < 4 || uniq(Q.map(function (x) { return x[0]; })).length < 4) return null; return noi('Nối hai nửa để được câu <b>thành ngữ, tục ngữ</b> đúng:', Q.map(function (x) { return [x[0] + (/,$/.test(x[0]) ? '' : ' …'), x[1]]; }), L.map(function (x) { return '<b>' + tnCau(x) + '</b>: ' + x[2]; }).join('.<br>') + '.', { key: 'tnH' + u + Q.map(function (x) { return x[1]; }).join() }); }; }

  /* đọc hiểu mức dễ: hỏi chi tiết có ngay trong bài. Tên bài > câu hỏi|đúng|sai 1; sai 2 */
  var BD1 = {}; `
> Ô ăn quan
Người chơi vẽ hình gì lên mặt sân?|Hình chữ nhật dài|Hình tròn lớn; Hình tam giác
Mỗi ô vuông đặt mấy viên sỏi?|Năm viên|Ba viên; Mười viên
Muốn chơi ô ăn quan cần có gì?|Gạch non và sỏi|Bóng và lưới; Dây và que
Ván chơi kết thúc khi nào?|Khi cả hai quan đã bị ăn|Khi trời bắt đầu tối; Khi một bạn xin nghỉ
> Chiếc xe đạp của ông
Chiếc xe đạp trong bài trông thế nào?|Cũ, bạc màu sơn|Mới tinh, bóng loáng; Nhỏ xíu, màu đỏ
Ngày trước, ông đạp chiếc xe ấy đi làm gì?|Đi dạy học|Đi bán hàng; Đi đưa thư
Hai ông cháu tập xe ở đâu?|Bãi cỏ sau đình|Sân vận động; Đường lên núi
Ông nhắc cháu nhìn vào đâu khi đạp xe?|Phía trước|Bánh xe; Chân mình
> Ngôi nhà trên cây
Ngôi nhà của Tí dựng trên cây gì?|Cây xoài|Cây đa; Cây bàng
Ai giúp anh em Tí dựng nhà?|Bố|Ông nội; Các bạn
Lúc đầu, tờ giấy trên cửa ghi gì?|“Cấm người lạ!”|“Mời vào chơi!”; “Nhà của gió!”
Muốn vào ngôi nhà, các bạn nhớ mang theo gì?|Một câu chuyện|Một quả xoài; Một tấm ván
> Rừng đước Cà Mau
Rừng đước trong bài ở đâu?|Nơi tận cùng phía nam đất nước|Trên núi cao ở phía bắc; Giữa cao nguyên đất đỏ
Rễ cây đước được so sánh với gì?|Những chiếc nơm úp cá|Những sợi dây thừng; Những bàn tay lớn
Trái đước dài chừng nào?|Dài như chiếc đũa|Dài như cánh tay; Ngắn như hạt đỗ
Những con vật nào sống dưới gốc đước?|Tôm, cua, cá|Voi, hổ, gấu; Gà, vịt, ngan
> Đêm rùa biển lên bờ
Câu chuyện bắt đầu lúc mấy giờ?|Mười giờ đêm|Năm giờ sáng; Mười hai giờ trưa
Rùa mẹ bò lên bờ để làm gì?|Để đẻ trứng|Để tìm thức ăn; Để phơi nắng
Trứng rùa trông thế nào?|Trắng, tròn như quả bóng bàn|Nâu, dài như quả trám; Xanh, to như quả bưởi
Khoảng bao lâu nữa rùa con chui lên khỏi cát?|Hai tháng|Hai ngày; Hai năm
> Thác nước sau cơn mưa
Con thác cao bằng gì?|Toà nhà năm tầng|Cây dừa non; Chiếc thang gỗ
Mọi người đi xem thác lúc nào?|Khi cơn mưa đầu mùa vừa dứt|Khi trời đang mưa rất to; Khi trời đã tối hẳn
Dưới chân thác, dòng nước thế nào?|Chảy thong thả, trong veo|Đục ngầu, cuồn cuộn; Đóng băng, trắng xoá
Cái gì hiện lên khi nắng vừa ló ra?|Một chiếc cầu vồng nhỏ|Một con thuyền giấy; Một đàn bướm vàng
> Cuốn vở nháp
Linh rất sợ điều gì?|Làm sai|Đi học muộn; Nói trước lớp
Linh giấu những tờ giấy vo vào đâu?|Ngăn bàn|Cặp sách; Gầm ghế
Cuốn vở cũ là của ai?|Của cô giáo hồi lớp Năm|Của chị gái Linh; Của một bạn cùng lớp
Linh ghi gì ở trang đầu cuốn vở mới?|“Vở những lỗi sai của tôi.”|“Vở tập làm văn của tôi.”; “Vở nháp của cô giáo.”
> Ngọn đèn đom đóm
Mẹ con Mạc Đĩnh Chi sống bằng nghề gì?|Đốn củi|Dệt vải; Đánh cá
Cậu bỏ đom đóm vào đâu để làm đèn?|Vỏ trứng mỏng|Chiếc lọ hoa; Ống tre dài
Ông đi sứ phương Bắc mấy lần?|Hai lần|Một lần; Năm lần
Hôm không có đom đóm, cậu học nhờ ánh sáng gì?|Lửa đốt lá khô|Ánh đèn dầu; Ánh nến
> Làm sao để nhớ lâu?
Bài đọc nêu mấy cách để nhớ lâu?|Ba cách|Hai cách; Năm cách
Mỗi lần ôn chỉ cần bao lâu?|Năm, mười phút|Hai, ba giờ; Cả buổi tối
Cách thứ ba là gì?|Ngủ đủ giấc|Uống nhiều nước; Chép lại mười lần
Chỗ nào không nhớ thì nên làm gì?|Mở sách xem lại|Bỏ qua, học bài khác; Chép lại cả quyển sách
> Sân khấu trên mặt ao
Bài đọc viết về nghệ thuật nào?|Múa rối nước|Hát chèo; Múa sạp
Nhân vật nào ra chào bà con?|Chú Tễu|Ông Bụt; Chị Hằng
Con rối thường được làm từ gỗ gì?|Gỗ sung|Gỗ lim; Gỗ thông
Khi biểu diễn, các nghệ nhân đứng ở đâu?|Dưới nước, sau bức mành|Trên bờ, cạnh khán giả; Trên thuyền, giữa mặt ao
> Cây đàn của chú Tư
Chú Tư chơi loại đàn nào?|Đàn bầu|Đàn tranh; Đàn ghi ta
Cây đàn của chú có mấy dây?|Một dây|Bốn dây; Sáu dây
Ai để lại cây đàn cho chú?|Ông nội|Cô giáo; Người bạn
Sau bao lâu bạn nhỏ đàn trọn được một bài?|Ba tháng|Ba ngày; Ba năm
> Từ hòn đất đến chiếc bình
Việc đầu tiên của người thợ là gì?|Ngâm đất, lọc sạn|Vẽ lên bình; Nung trong lò
Người thợ nặn bình trên cái gì?|Bàn xoay|Khay gỗ; Tảng đá
Người thợ vẽ gì lên bình?|Cành đào, con cá, chú bé chăn trâu|Con rồng, toà nhà, chiếc ô tô; Mặt trăng, con thuyền, cây dừa
Lò nung phải nóng bao nhiêu độ?|Hơn một nghìn độ|Khoảng một trăm độ; Chừng ba mươi độ
> Góc đường nở hoa
Bác Lành làm nghề gì?|Lao công|Bảo vệ; Giáo viên
Bác Lành trồng hoa gì ở góc đường?|Hoa mười giờ|Hoa hồng; Hoa sen
Có bạn mang thêm cây gì đến trồng?|Cây cúc dại|Cây phượng; Cây xoài
Chiều chiều, ai tưới hoa hộ bác Lành?|Cô bán nước|Cô giáo; Chú công an
> Bữa cơm ngày mưa
Vì sao mẹ về muộn?|Vì mưa to, đường ngập|Vì xe bị hỏng; Vì mẹ đi chợ xa
Ai làm “bếp trưởng”?|Bạn nhỏ lớn nhất nhà|Em Bống; Cu Tít
Trong bếp còn những gì?|Trứng, rau muống, lạc|Thịt, cá, tôm; Bánh mì, sữa, chuối
Bống viết gì trên mảnh giấy?|“Mẹ ăn đi kẻo nguội.”|“Mẹ về muộn quá!”; “Con đi ngủ đây.”
> Chuyến xe buýt ấm áp
Nam học lớp mấy?|Lớp Năm|Lớp Ba; Lớp Bảy
Nam nhường ghế cho ai?|Một cụ già chống gậy|Một cô bế em nhỏ; Một chị sinh viên
Ai nhường ghế cho cô bế em nhỏ?|Chú thanh niên|Bác phụ xe; Chị sinh viên
Chị sinh viên đã giúp việc gì?|Cầm hộ chiếc túi nặng|Đỡ tay từng người già; Trả hộ tiền vé
> Mùa hoa cà phê
Hoa cà phê ở Tây Nguyên nở vào khi nào?|Cuối tháng Hai|Giữa tháng Sáu; Đầu tháng Chín
Hoa cà phê có màu gì?|Trắng muốt|Đỏ tươi; Tím biếc
Hoa nở rộ trong bao lâu?|Chừng một tuần|Suốt cả năm; Đúng một ngày
Cuối năm, quả cà phê có màu gì?|Đỏ mọng|Vàng ươm; Trắng tinh
> Phiên chợ trên núi
Chợ họp mỗi tuần mấy buổi?|Một buổi|Ba buổi; Bảy buổi
Người đi chợ mang hàng bằng gì?|Gùi địu trên lưng|Xe tải lớn; Thuyền gỗ
Món ăn nào bốc khói ở góc chợ?|Thắng cố|Phở bò; Bánh xèo
Bán xong hai con gà, cụ già mua gì?|Một gói muối|Một chiếc áo; Một cân gạo
> Hai anh em bánh Tết
Bánh chưng có hình gì?|Hình vuông|Hình trụ dài; Hình tròn dẹt
Bánh tét được gói bằng lá gì?|Lá chuối|Lá dong; Lá sen
Hai loại bánh đều làm từ những gì?|Gạo nếp, đậu xanh, thịt lợn|Bột mì, trứng, sữa; Gạo tẻ, tôm, cua
Bánh thường phải luộc bao lâu?|Tám đến mười hai tiếng|Một đến hai tiếng; Khoảng ba mươi phút
> Trạng nguyên mười ba tuổi
Ai dạy chữ cho Nguyễn Hiền?|Sư thầy trong chùa|Nhà vua; Người anh trai
Đi chăn trâu, cậu dùng gì để viết chữ?|Một cái que|Cây bút lông; Viên phấn trắng
Con vật nào giúp xâu chỉ qua vỏ ốc?|Con kiến|Con ong; Con nhện
Nguyễn Hiền bôi gì ở đầu kia của vỏ ốc?|Mỡ|Mật ong; Nước muối
> Thư từ đảo xa
Ai viết bức thư này?|Bố của bé Na|Chú của bé Na; Bạn của bé Na
Người viết thư đang ở đâu?|Đảo Song Tử Tây|Thành phố Hà Nội; Đảo Phú Quốc
Bé Na sợ điều gì?|Bóng tối|Sâu bọ; Sấm sét
Bố nhờ Na gói giúp thứ gì?|Một chiếc bánh nhỏ|Một bức tranh; Một lọ hoa
> Trạng Lường cân voi
“Trạng Lường” là tên gọi khác của ai?|Lương Thế Vinh|Nguyễn Hiền; Mạc Đĩnh Chi
Sứ thần thách ông cân con vật nào?|Con voi|Con trâu; Con ngựa
Ông cho voi đứng ở đâu?|Trên một chiếc thuyền lớn|Trên một cây cầu gỗ; Trên một tảng đá to
Ông xếp gì vào thuyền thay cho voi?|Đá|Gạo; Vải
> Những ông bố ở Nam Cực
Bài đọc viết về loài vật nào?|Chim cánh cụt hoàng đế|Gấu trắng; Hải cẩu
Ai là người ấp trứng?|Chim bố|Chim mẹ; Chim anh
Chim bố đặt trứng ở đâu?|Trên hai bàn chân|Trong hốc tuyết; Dưới cánh
Chim bố ấp trứng trong bao lâu?|Hơn hai tháng|Hai tuần; Một năm
> Bốn mươi chiếc cốc
Liên hoan xong, trên bàn còn lại gì?|Bốn mươi chiếc cốc|Bốn chiếc bánh; Mười chai nước
Ai đóng giá treo cốc cho lớp?|Bố của Phúc|Cô hiệu trưởng; Bác bảo vệ
Cốc nhựa có thể nằm trong đất bao lâu?|Hàng trăm năm|Vài tháng; Vài ngày
Một tháng sau, dãy hành lang thế nào?|Xanh mướt rau mầm|Đầy vỏ cốc cũ; Treo kín tranh vẽ
> Một ngày mười sáu bình minh
Trạm vũ trụ bay một vòng quanh Trái Đất hết bao lâu?|Chừng chín mươi phút|Khoảng một ngày; Đúng một tháng
Các nhà du hành ngủ ở đâu?|Trong túi buộc vào tường|Trên giường gỗ; Trong chiếc võng
Trên trạm, giọt nước trông thế nào?|Vo tròn như quả cầu|Chảy thành dòng; Đóng thành băng
Mỗi ngày, họ tập thể dục khoảng bao lâu?|Hai tiếng|Mười phút; Tám tiếng`.trim().split('\n').forEach(function (d) { var m = d.match(/^> (.+)$/); if (m) { BD1._ = BD1[m[1]] = []; return; } var y = d.split('|'); BD1._.push([y[0], y[1], y[2].split('; ')]); });
  delete BD1._;
  function docDe(u) {
    var r = tui([].concat.apply([], BAI5[u].map(function (p) { return (BD1[p.title] || []).map(function (_, i) { return [p, i]; }); })));
    return function () { var x = r(), p = x[0], y = BD1[p.title][x[1]]; return Q_choice({ prompt: y[0], passage: Object.assign({ id: p.id }, STORIES[p.id]), correct: y[1], wrong: y[2], explain: 'Con đọc lại bài “' + p.title + '” để tìm chi tiết này. Đáp án: <b>' + y[1].replace(/\.”$/, '”') + '</b>.', key: 'rd' + p.id + x[1] }); };
  }

  /* thêm câu hỏi dễ vào mười bài đọc cũ (chỉ nối cuối) */
  var MD1 = {
    m1: [['Khung cánh diều được làm bằng gì?', 'Tre vót mỏng', ['Dây thép', 'Gỗ xoan']], ['Cánh diều được dán giấy màu gì?', 'Màu đỏ thắm', ['Màu xanh lá', 'Màu vàng tươi']], ['Lũ trẻ thả diều vào lúc nào?', 'Chiều hè', ['Sáng mùa đông', 'Đêm Trung thu']], ['Bạn nhỏ nằm ở đâu để ngắm diều?', 'Trên thảm cỏ', ['Trên đống rơm', 'Trên mái nhà']]],
    m2: [['Chiếc hộp đựng thư làm bằng gì?', 'Bằng gỗ', ['Bằng sắt', 'Bằng giấy']], ['Các bạn viết thư vào lúc nào?', 'Cuối năm lớp Năm', ['Đầu năm lớp Một', 'Giữa kì nghỉ hè']], ['Trong thư, bạn nhỏ kể về con vật nào?', 'Chú chó nhỏ', ['Chú mèo nhỏ', 'Con vẹt xanh']], ['Người bạn thân của bạn nhỏ ngồi ở đâu?', 'Ở cùng bàn', ['Ở bàn cuối lớp', 'Ở lớp bên cạnh']]],
    m3: [['Ruộng bậc thang trong bài ở đâu?', 'Ở vùng cao', ['Ở ven biển', 'Ở giữa thành phố']], ['Tiếng con vật nào vang khắp thung lũng?', 'Tiếng trâu', ['Tiếng gà', 'Tiếng ngựa']], ['Người dân bản đang làm gì trên ruộng?', 'Cày bừa, gieo mạ', ['Gặt lúa, phơi thóc', 'Thả cá, nuôi vịt']], ['Chẳng bao lâu nữa, sườn đồi có màu gì?', 'Xanh mướt của lúa non', ['Vàng óng của lúa chín', 'Trắng xoá của hoa ban']]],
    m4: [['Hang động nằm ở đâu?', 'Trong núi đá vôi', ['Dưới đáy biển', 'Giữa sa mạc cát']], ['Thứ gì bay lơ lửng giữa lòng hang?', 'Mây', ['Diều', 'Bướm']], ['Các nhà thám hiểm vào sâu trong hang bằng cách nào?', 'Đi bộ nhiều ngày', ['Đi xe máy', 'Cưỡi ngựa']], ['Theo lời dặn, du khách chỉ nên mang về thứ gì?', 'Những bức ảnh', ['Vài hòn đá đẹp', 'Mấy cành cây lạ']]],
    m5: [['Minh đọc sách dưới ánh sáng gì?', 'Đèn dầu', ['Đèn điện', 'Ánh trăng']], ['Vì sao Minh không mua sách?', 'Vì nhà nghèo', ['Vì ở xa hiệu sách', 'Vì không thích sách']], ['Minh ghi những điều đã học vào đâu?', 'Một cuốn sổ nhỏ', ['Một tấm bảng đen', 'Một tờ lịch cũ']], ['Thầy Minh ví sách với ai?', 'Với người thầy', ['Với người mẹ', 'Với người bạn']]],
    m6: [['Ai là người làm tranh trong bài?', 'Một nghệ nhân ở làng', ['Một bạn học sinh', 'Một cô giáo dạy vẽ']], ['Màu đen trong tranh lấy từ đâu?', 'Than lá tre', ['Hoa hòe', 'Sỏi son']], ['Chú bé trong tranh cưỡi con gì?', 'Con trâu', ['Con ngựa', 'Con voi']], ['Chú bé ngồi trên lưng trâu làm gì?', 'Thổi sáo', ['Đánh trống', 'Thả diều']]],
    m7: [['Tháng sáu, trời nắng thế nào?', 'Nắng như đổ lửa', ['Nắng nhẹ, mát mẻ', 'Nắng vàng như mật']], ['Ai thức trắng đêm những ngày mưa bão?', 'Bố', ['Mẹ', 'Ông nội']], ['Mùa gặt, âm thanh nào rộn ràng trên bờ ruộng?', 'Tiếng cười nói', ['Tiếng trống hội', 'Tiếng sóng vỗ']], ['Mỗi bát cơm chứa đựng điều gì?', 'Mồ hôi, tình yêu của người trồng lúa', ['Nắng gió, muối mặn của biển khơi', 'Màu sắc, hương thơm của vườn hoa']]],
    m8: [['Người ta chở hàng đến chợ nổi bằng gì?', 'Ghe, xuồng', ['Xe tải', 'Xe ngựa']], ['Những loại quả nào được bán ở chợ nổi trong bài?', 'Dưa hấu, xoài, khóm', ['Táo, lê, nho', 'Mận, đào, hồng']], ['“Cây bẹo” là gì?', 'Cây sào cao treo hàng', ['Cây dù che nắng', 'Cây cần câu cá']], ['Nắng ban mai làm mặt sông thế nào?', 'Lấp loáng', ['Tối sẫm', 'Đóng băng']]],
    m9: [['Ông ghi chép điều gì về cây thuốc?', 'Công dụng của từng loại lá, rễ', ['Giá bán của từng loại hoa, quả', 'Tên của người trồng cây thuốc']], ['Ông chữa bệnh bằng loại thuốc nào?', 'Thuốc nam', ['Thuốc tiêm', 'Thuốc tây']], ['Trời thế nào khi ông vượt sông?', 'Mưa gió', ['Nắng đẹp', 'Có tuyết rơi']], ['Nhân dân đối với ông thế nào?', 'Rất kính trọng', ['Rất sợ hãi', 'Không quan tâm']]],
    m10: [['Có bao nhiêu người cùng tắt đèn?', 'Hàng triệu người', ['Vài chục người', 'Hơn một trăm người']], ['Khi tắt đèn, các toà nhà cao tầng thế nào?', 'Chìm vào bóng tối', ['Sáng rực hơn trước', 'Đổi sang màu xanh']], ['Bài đọc nhắc ta trồng thêm gì?', 'Cây xanh', ['Đèn đường', 'Nhà cao tầng']], ['Ta cần hạn chế loại rác nào?', 'Rác thải nhựa', ['Rác lá cây khô', 'Rác vỏ trái cây']]]
  };
  Object.keys(MD1).forEach(function (k) { if (STORIES[k] && STORIES[k].qs.length === 4) [].push.apply(STORIES[k].qs, MD1[k]); });

  /* nối vào cuối danh sách câu Mức 1 của từng tuần, rồi của các bài ôn tập */
  var THEM1 = {};
  UNITS.forEach(function (un) {
    if (un.review) return; var u = un.id;
    un.weeks.forEach(function (w) {
      var T = TUAN5[+w.id.slice(1)], R = REG[w.id]; if (!T || !R) return;
      THEM1[w.id] = [].concat.apply([], T.map(function (t) { return M1[t]; })).concat([tuNoi(u), tuDien(u), tnNua(u), docDe(u)]);
      [].push.apply(R.gens, THEM1[w.id]);
    });
  });
  UNITS.forEach(function (un) { if (un.review && REG[un.id]) un.from.forEach(function (id) { [].push.apply(REG[un.id].gens, THEM1[id] || []); }); });

  /* ---------- 21. Mức 1 Toán: thêm dạng câu dễ cho những bài ít câu (24/12/2026) ----------
     T1[số bài] = [hàm]; cuối phần này nối vào cuối danh sách câu Mức 1 của bài, của "Luyện tập chung" và "Cả chủ đề" có bài đó. */
  var T1 = {}, HOI = '<span class="blank">?</span>', CU = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function doc2(x) { var c = Math.floor(x / 10), d = x % 10; if (!c) return CU[d]; if (c === 1) return 'mười' + (d ? ' ' + (d === 5 ? 'lăm' : CU[d]) : ''); return CU[c] + ' mươi' + (d ? ' ' + (d === 1 ? 'mốt' : d === 4 ? 'tư' : d === 5 ? 'lăm' : CU[d]) : ''); }
  function hoiSo(L) { var r = tui(L); return function () { var x = r(); return so(x[0], x[1], x[2] || '', x[3]); }; }   /* [câu hỏi, đáp số, đơn vị, giải thích] */
  function o100(m) { return V('o', mang(0, 9).map(function (r) { return mang(0, 9).map(function (c) { return r * 10 + c < m ? 'x' : '.'; }).join(''); }).join('/')); }
  function doiX(L, m) { return function () { var K = pick(L), v = rnd(2, m || 25); return so(v + ' ' + K[0] + ' = ' + HOI + ' ' + K[1], v * K[2], K[1], '1 ' + K[0] + ' = ' + S(K[2]) + ' ' + K[1] + ' nên ' + v + ' ' + K[0] + ' = ' + v + ' × ' + S(K[2]) + ' = <b>' + S(v * K[2]) + ' ' + K[1] + '</b>.'); }; }
  function doiN(L, m) { return function () { var K = pick(L), v = rnd(2, m || 25); return so(S(v * K[2]) + ' ' + K[1] + ' = ' + HOI + ' ' + K[0], v, K[0], S(K[2]) + ' ' + K[1] + ' = 1 ' + K[0] + ' nên lấy ' + S(v * K[2]) + ' : ' + S(K[2]) + ' = <b>' + v + ' ' + K[0] + '</b>.'); }; }
  function doiH(L) { return function () { var K = pick(L), a = rnd(2, K[2] === 60 ? 5 : 12), c = K[2] > 200 ? pick([rnd(2, 9), rnd(11, 95), rnd(101, 950)]) : rnd(2, K[2] - 1); return so(a + ' ' + K[0] + ' ' + c + ' ' + K[1] + ' = ' + HOI + ' ' + K[1], a * K[2] + c, K[1], a + ' ' + K[0] + ' = ' + S(a * K[2]) + ' ' + K[1] + '. ' + S(a * K[2]) + ' + ' + c + ' = <b>' + S(a * K[2] + c) + ' ' + K[1] + '</b>.'); }; }
  function ssDv(L) { return function () { var K = pick(L), v = rnd(2, 20), t = pick([0, 0, 1, 2]), x = v * K[2], y = t === 0 ? x : t === 1 ? x - Math.max(1, K[2] / 10) * rnd(1, 9) : x * 10; return Math.random() < 0.5 ? H.dauSo(v + ' ' + K[0], S(y) + ' ' + K[1], H.dau3(x, y), v + ' ' + K[0] + ' = ' + S(x) + ' ' + K[1] + ', rồi so sánh với ' + S(y) + ' ' + K[1] + '.') : H.dauSo(S(y) + ' ' + K[1], v + ' ' + K[0], H.dau3(y, x), v + ' ' + K[0] + ' = ' + S(x) + ' ' + K[1] + ', rồi so sánh với ' + S(y) + ' ' + K[1] + '.'); }; }
  function noiDv(q, L, m) { return function () { var P = [], z = 0; while (P.length < 4 && z++ < 300) { var K = pick(L), v = rnd(1, m || 9), a = v + ' ' + K[0], c = S(v * K[2]) + ' ' + K[1]; if (!P.some(function (x) { return x[0] === a || x[1] === c || x[2] === K[0] + v * K[2] + K[1] || x[3] === v * (K[3] || 0) && K[3]; })) P.push([a, c, K[0] + v * K[2] + K[1], K[3] ? v * K[3] : -1 - P.length]); } P = P.map(function (x) { return [x[0], x[1]]; }); return noi(q, P, P.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }; }

  /* Bài 4. Phân số thập phân */
  function a4_nhom() { var A = lay([tt(rnd(1, 9), 10), tt(rnd(11, 99), 100), tt(rnd(101, 999), 1000), tt(rnd(11, 29), 10), tt(rnd(101, 300), 100)], rnd(2, 3)), B = lay([tt(10, rnd(3, 9)), tt(100, rnd(11, 99)), tt(rnd(1, 9), 20), tt(rnd(3, 49), 50), tt(rnd(1, 4), 5), tt(rnd(3, 7), 8)], 5 - A.length); return nhom('Xếp các phân số vào đúng nhóm:', ['Phân số thập phân', 'Không phải'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; })), 'Phân số thập phân có <b>mẫu số</b> là 10; 100; 1 000; …'); }
  function a4_doc() { var a = rnd(2, 9), c = rnd(1, 9), L = lay([[a, 10, 'phần mười'], [a, 100, 'phần một trăm'], [a, 1000, 'phần một nghìn'], [a * 10 + c, 100, 'phần một trăm'], [a * 10 + c, 1000, 'phần một nghìn'], [10 + a, 10, 'phần mười']], 4); return noi('Nối phân số thập phân với cách đọc:', L.map(function (x) { return [tt(x[0], x[1]), cl(doc2(x[0])) + ' ' + x[2]]; }), 'Đọc tử số trước, rồi đọc mẫu số: 10 là “phần mười”, 100 là “phần một trăm”, 1 000 là “phần một nghìn”.'); }
  function a4_mau() { var x = ptg([2, 4, 5, 20, 25, 50]), M = 10 % x[1] ? 100 : 10, k = M / x[1]; return buoc('Viết thành phân số thập phân:', [ps(x[0], x[1]) + ' = ' + FR(S(x[0]) + ' × ' + b(k), S(x[1]) + ' × ' + b(k)) + ' = ' + ot(x[0] * k, M)], x[1] + ' × ' + k + ' = ' + M + ' nên nhân cả tử số và mẫu số với ' + k + ': ' + ps(x[0], x[1]) + ' = ' + ps(x[0] * k, M) + '.'); }
  function a4_chia() { var M = pick([10, 100, 1000]), k = rnd(2, 9), a = rnd(1, M === 10 ? 9 : 25); return buoc('Chia cả tử số và mẫu số cho cùng một số để được phân số thập phân:', [ps(a * k, M * k) + ' = ' + ot(a, M)], S(M * k) + ' : ' + k + ' = ' + S(M) + ' nên chia cả tử số cho ' + k + ': ' + a * k + ' : ' + k + ' = ' + a + '. Vậy ' + ps(a * k, M * k) + ' = ' + ps(a, M) + '.'); }
  function a4_tia() { var o = lay(mang(1, 9), 2); return buoc('Đoạn từ 0 đến 1 được chia thành 10 phần bằng nhau. Viết phân số thập phân ở mỗi điểm:', ['Điểm A: ' + ot(o[0], 10) + ' ; &nbsp; điểm B: ' + ot(o[1], 10)], 'Mỗi phần là ' + ps(1, 10) + '. Từ 0 đến A có ' + o[0] + ' phần, từ 0 đến B có ' + o[1] + ' phần.', { v: V('ts', 0, 1, 0.1, '0,1', 'A:' + o[0] / 10 + ',B:' + o[1] / 10) }); }
  function a4_o() { var m = rnd(3, 97); return buoc('Hình vuông được chia thành 100 ô bằng nhau. Viết phân số thập phân chỉ phần tô màu:', ['Đã tô màu ' + ot(m, 100) + ' hình vuông'], 'Mỗi hàng có 10 ô. Có ' + m + ' ô đã tô màu trong 100 ô: ' + ps(m, 100) + '.', { v: o100(m), k: m }); }
  function a4_ss() { var M = pick([10, 100, 1000]), t = rnd(0, 2), a = rnd(1, M === 10 ? 19 : 199), c; do { c = t === 1 ? M : rnd(1, M === 10 ? 19 : 199); } while (c === a && Math.random() < 0.8); return H.dauSo(ps(a, M), t === 1 ? '1' : ps(c, M), H.dau3(a, c), (t === 1 ? '1 = ' + ps(M, M) + '. ' : '') + 'Hai phân số cùng mẫu số thì so sánh tử số: ' + a + ' ' + H.dau3(a, c) + ' ' + S(c) + '.'); }
  T1[4] = [a4_nhom, a4_doc, a4_mau, a4_chia, a4_tia, a4_o, a4_ss];

  /* Bài 8. Ôn tập hình học và đo lường */
  var DV8 = [['km', 'm', 1000], ['m', 'cm', 100], ['m', 'dm', 10], ['dm', 'cm', 10], ['m', 'mm', 1000], ['tấn', 'kg', 1000], ['tạ', 'kg', 100], ['yến', 'kg', 10], ['kg', 'g', 1000], ['giờ', 'phút', 60], ['phút', 'giây', 60], ['thế kỉ', 'năm', 100], ['m²', 'dm²', 100], ['dm²', 'cm²', 100]];
  var a8_doi = doiX(DV8, 12), a8_nguoc = doiN(DV8, 12), a8_hai = doiH(DV8.filter(function (x) { return x[2] > 10; }));
  function a8_goc() { var N = lay(mang(2, 17), 2).map(function (x) { return [x * 5 + '°', 0]; }), T = lay(mang(19, 35), 2).map(function (x) { return [x * 5 + '°', 2]; }); return nhom('Mỗi góc có số đo như sau. Xếp vào đúng nhóm:', ['Góc nhọn', 'Góc vuông', 'Góc tù'], N.concat(T, [['90°', 1]]), 'Góc vuông bằng 90°. Góc nhọn bé hơn 90°. Góc tù lớn hơn 90° và bé hơn 180°.'); }
  var rVat8 = lay5([['Chiều dài bút chì mới', '18 cm'], ['Chiều cao cửa ra vào', '2 m'], ['Con gà mái', '2 kg'], ['Quả trứng gà', '50 g'], ['Con voi', '5 tấn'], ['Một tiết học', '35 phút'], ['Chạy 60 m', '11 giây'], ['Người đi bộ trong 1 giờ', '5 km'], ['Bao xi măng', '50 kg'], ['Độ dày quyển vở', '4 mm'], ['Một đêm ngủ', '9 giờ'], ['Mặt bàn học sinh', '60 dm²']], 4);
  function a8_vat() { var L = rVat8(); return noi('Nối mỗi vật, mỗi việc với số đo hợp lí:', L, 'Nghĩ xem thứ đó dài, nặng hay lâu rồi chọn đơn vị: ' + L.map(function (x) { return x[0].toLowerCase() + ' khoảng ' + x[1]; }).join('; ') + '.'); }
  function a8_cn() { var a = rnd(6, 30), c = rnd(3, a - 1), u = pick(['m', 'cm', 'dm']); return so('Tính chu vi hình chữ nhật:', (a + c) * 2, u, 'Chu vi = (dài + rộng) × 2 = (' + a + ' + ' + c + ') × 2 = <b>' + (a + c) * 2 + ' ' + u + '</b>.', V('cn', a, c, u)); }
  function a8_vuong() { var a = rnd(3, 25), u = pick(['m', 'cm', 'dm']); return so('Tính diện tích hình vuông:', a * a, u + '²', 'Diện tích hình vuông = cạnh × cạnh = ' + a + ' × ' + a + ' = <b>' + a * a + ' ' + u + '²</b>.', V('vu', a, u)); }
  var rHinh8 = tui([['có bốn góc vuông', ['Hình chữ nhật', 'Hình vuông'], ['Hình thoi', 'Hình bình hành', 'Hình tam giác'], 'Hình chữ nhật và hình vuông có bốn góc vuông.'], ['có bốn cạnh bằng nhau', ['Hình thoi', 'Hình vuông'], ['Hình chữ nhật', 'Hình bình hành', 'Hình tam giác'], 'Hình vuông và hình thoi có bốn cạnh bằng nhau.'], ['có hai cặp cạnh đối diện song song', ['Hình chữ nhật', 'Hình bình hành', 'Hình thoi'], ['Hình tam giác', 'Hình tròn'], 'Hình chữ nhật, hình bình hành, hình thoi (và cả hình vuông) đều có hai cặp cạnh đối diện song song.'], ['không có góc và không có cạnh', ['Hình tròn'], ['Hình tam giác', 'Hình vuông', 'Hình thoi'], 'Đường tròn là đường cong khép kín nên hình tròn không có cạnh, không có góc.'], ['có ba cạnh, ba góc', ['Hình tam giác'], ['Hình vuông', 'Hình thoi', 'Hình bình hành'], 'Chỉ hình tam giác có ba cạnh và ba góc.']]);
  function a8_hinh() { var x = rHinh8(); return nhieu('Hình nào <b>' + x[0] + '</b>?', x[1], x[2], x[3]); }
  var rCt8 = lay5([['Chu vi hình chữ nhật', '(dài + rộng) × 2'], ['Diện tích hình chữ nhật', 'dài × rộng'], ['Chu vi hình vuông', 'cạnh × 4'], ['Diện tích hình vuông', 'cạnh × cạnh'], ['Chu vi hình tam giác', 'tổng độ dài ba cạnh']], 4);
  function a8_ct() { return noi('Nối với cách tính đúng:', rCt8(), 'Chu vi là độ dài đường bao quanh hình. Diện tích là phần mặt phẳng nằm bên trong hình.'); }
  T1[8] = [a8_doi, a8_nguoc, a8_hai, a8_goc, a8_vat, a8_cn, a8_vuong, a8_hinh, a8_ct];

  /* Bài 15, 16. Đơn vị đo diện tích */
  var LON = [['km²', 'ha', 100, 10000], ['ha', 'm²', 10000, 100], ['km²', 'm²', 1000000, 10000]], NHO = [['m²', 'dm²', 100, 10000], ['dm²', 'cm²', 100, 100], ['cm²', 'mm²', 100, 1], ['m²', 'cm²', 10000, 10000]];
  var a15_xuoi = doiX(LON, 40), a15_nguoc = doiN(LON, 40), a15_ss = ssDv(LON), a15_noi = noiDv('Nối hai số đo bằng nhau:', LON, 9);
  var a15_ds = dsai('héc-ta và ki-lô-mét vuông', ['1 ha = 10 000 m²', '1 km² = 100 ha', '1 km² = 1 000 000 m²', 'Hình vuông cạnh 100 m có diện tích 1 ha', 'Hình vuông cạnh 1 km có diện tích 1 km²', 'Héc-ta viết tắt là ha', '500 ha = 5 km²', '3 ha = 30 000 m²', '1 km² lớn hơn 1 ha'], ['1 ha = 1 000 m²', '1 km² = 10 ha', '1 km² = 1 000 m²', 'Hình vuông cạnh 10 m có diện tích 1 ha', '1 ha lớn hơn 1 km²', '50 000 m² = 50 ha', 'Hình vuông cạnh 1 000 m có diện tích 1 ha', '2 km² = 2 000 ha'], '1 ha = 10 000 m² (hình vuông cạnh 100 m). 1 km² = 100 ha = 1 000 000 m² (hình vuông cạnh 1 km).');
  function a15_dv() { var A = lay(['Phòng học', 'Sân trường', 'Bể bơi', 'Ngôi nhà', 'Lớp học vẽ', 'Sân bóng rổ'], 2), B = lay(['Khu rừng trồng', 'Cánh đồng lúa', 'Đồi chè', 'Nông trường cà phê'], 2), C = lay(['Tỉnh Nghệ An', 'Thủ đô Hà Nội', 'Nước Việt Nam', 'Thành phố Đà Nẵng'], 1); return nhom('Đo diện tích bằng đơn vị nào thì hợp?', ['m²', 'ha', 'km²'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; }), C.map(function (x) { return [x, 2]; })), 'Nhà cửa, sân đo bằng m². Rừng, ruộng đồng rộng đo bằng ha. Tỉnh, thành phố, đất nước đo bằng km².'); }
  function a15_khu() { var a = pick([200, 250, 300, 400, 500, 600, 800, 1000]), c = pick([100, 200, 300, 400, 500].filter(function (x) { return x < a; })), t = pick(['Một cánh đồng', 'Một khu rừng', 'Một khu công nghiệp', 'Một nông trường']); return buoc(t + ' hình chữ nhật dài ' + S(a) + ' m, rộng ' + c + ' m.', ['Diện tích: ' + b(a * c) + ' m²', 'Viết theo héc-ta: ' + b(a * c / 10000) + ' ha'], S(a) + ' × ' + c + ' = ' + S(a * c) + ' (m²). 10 000 m² = 1 ha nên ' + S(a * c) + ' : 10 000 = ' + n(a * c / 10000) + ' (ha).'); }
  T1[15] = [a15_xuoi, a15_nguoc, a15_ss, a15_noi, a15_ds, a15_dv, a15_khu];
  var a16_xuoi = doiX(LON.concat(NHO), 20), a16_nguoc = doiN(NHO.concat(LON.slice(0, 2)), 30), a16_hai = doiH(NHO.concat(LON.slice(0, 2))), a16_ss = ssDv(NHO.concat(LON)), a16_noi = noiDv('Nối hai số đo bằng nhau:', NHO.slice(0, 3).concat(LON.slice(0, 2).map(function (x) { return x.slice(0, 3); })), 9);
  function a16_xep() { var g = Math.random() < 0.5, D1 = ['km²', 'ha', 'm²', 'dm²', 'cm²', 'mm²'], o = lay(mang(0, 5), 5).sort(function (x, y) { return g ? x - y : y - x; }); return xep('Xếp các đơn vị đo diện tích theo thứ tự <b>' + (g ? 'từ lớn đến bé' : 'từ bé đến lớn') + '</b>:', o.map(function (i) { return D1[i]; }), 'Từ lớn đến bé: km², ha, m², dm², cm², mm².', { big: true }); }
  var a16_dien = dienChon('Chọn đơn vị thích hợp:', [['Diện tích bìa một quyển vở khoảng 4 ___', 'dm²', 'mm², m²'], ['Diện tích viên gạch lát nền là 900 ___', 'cm²', 'm², dm²'], ['Diện tích căn phòng ngủ khoảng 15 ___', 'm²', 'dm², ha'], ['Diện tích đầu đinh ghim khoảng 2 ___', 'mm²', 'cm², dm²'], ['Diện tích khu rừng trồng khoảng 120 ___', 'ha', 'm², dm²'], ['Diện tích tỉnh Quảng Ninh khoảng 6 200 ___', 'km²', 'ha, m²'], ['Diện tích con tem thư khoảng 6 ___', 'cm²', 'dm², mm²'], ['Diện tích mặt bàn ăn khoảng 1 ___', 'm²', 'cm², ha'], ['Diện tích móng tay út khoảng 80 ___', 'mm²', 'dm², cm²'], ['Diện tích tờ lịch để bàn khoảng 3 ___', 'dm²', 'm², mm²']], function (x) { return 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>') + '.'; });
  T1[16] = [a16_xuoi, a16_nguoc, a16_hai, a16_ss, a16_noi, a16_xep, a16_dien];
  T1[18] = [a15_ss, a16_hai, a16_noi, a16_xep, a15_ds];

  /* Bài 27. Đường tròn. Chu vi và diện tích hình tròn */
  function a27_rd() { var r = rnd(2, 30) / 2, d = pick(mang(3, 40).filter(function (x) { return x !== 2 * r; })), u = pick(['cm', 'dm', 'm']); return bd('Đường kính dài gấp đôi bán kính. Viết số thích hợp:', ['Bán kính ' + n(r) + ' ' + u + ' thì đường kính ' + b(2 * r) + ' ' + u, 'Đường kính ' + d + ' ' + u + ' thì bán kính ' + b(d / 2) + ' ' + u], n(r) + ' × 2 = ' + 2 * r + '; ' + d + ' : 2 = ' + n(d / 2) + '.'); }
  function a27_cv() { var d = pick(mang(12, 30)), u = pick(['cm', 'dm', 'm']), k = pick([['Một cái đĩa hình tròn có đường kính ', 'Tính chu vi cái đĩa'], ['Mặt đồng hồ hình tròn có đường kính ', 'Tính chu vi mặt đồng hồ'], ['Miệng giếng hình tròn có đường kính ', 'Tính chu vi miệng giếng'], ['Bồn hoa hình tròn có đường kính ', 'Tính chu vi bồn hoa']]); if (/đĩa|đồng hồ/.test(k[0])) u = 'cm'; else u = 'dm'; return sd(k[0] + d + ' ' + u + '. ' + k[1] + ' (lấy số pi là 3,14):', d * 3.14, u, 'Chu vi = đường kính × 3,14 = ' + d + ' × 3,14 = <b>' + n(r2(d * 3.14)) + ' ' + u + '</b>.'); }
  function a27_buocCv() { var r = rnd(2, 25); return bd('Tính chu vi hình tròn có bán kính ' + r + ' cm:', ['Đường kính: ' + r + ' × 2 = ' + b(2 * r) + ' (cm)', 'Chu vi: đường kính × 3,14 = ' + b(r * 6.28) + ' (cm)'], r + ' × 2 = ' + 2 * r + '; ' + 2 * r + ' × 3,14 = ' + n(r2(r * 6.28)) + ' (cm).', { v: V('tron', 'r', r, '', 'cm') }); }
  function a27_buocS() { var r = rnd(2, 12); return bd('Tính diện tích hình tròn có đường kính ' + 2 * r + ' cm:', ['Bán kính: ' + 2 * r + ' : 2 = ' + b(r) + ' (cm)', 'Diện tích: bán kính × bán kính × 3,14 = ' + b(r * r * 3.14) + ' (cm²)'], 2 * r + ' : 2 = ' + r + '; ' + r + ' × ' + r + ' × 3,14 = ' + n(r2(r * r * 3.14)) + ' (cm²).', { v: V('tron', 'd', 2 * r, '', 'cm') }); }
  var a27_ds = dsai('hình tròn', ['Bán kính bằng một nửa đường kính', 'Đường kính đi qua tâm', 'Các bán kính của một hình tròn đều dài bằng nhau', 'Chu vi bằng đường kính nhân với 3,14', 'Diện tích bằng bán kính nhân bán kính nhân 3,14', 'Bán kính nối tâm với một điểm trên đường tròn', 'Hình tròn có vô số đường kính'], ['Bán kính dài gấp đôi đường kính', 'Mỗi hình tròn chỉ có một bán kính', 'Chu vi bằng bán kính nhân với 3,14', 'Diện tích bằng đường kính nhân với 3,14', 'Đoạn thẳng nối hai điểm trên đường tròn luôn là đường kính', 'Tâm nằm trên đường tròn', 'Đường kính 6 cm thì bán kính 12 cm'], 'Đường kính gấp đôi bán kính và luôn đi qua tâm. Chu vi = đường kính × 3,14. Diện tích = bán kính × bán kính × 3,14.');
  var rCt27 = lay5([['Chu vi khi biết đường kính', 'đường kính × 3,14'], ['Chu vi khi biết bán kính', 'bán kính × 2 × 3,14'], ['Diện tích', 'bán kính × bán kính × 3,14'], ['Đường kính', 'bán kính × 2'], ['Bán kính', 'đường kính : 2']], 4);
  function a27_ct() { return noi('Hình tròn: nối với cách tính đúng:', rCt27(), 'Chu vi là độ dài đường tròn, diện tích là phần bên trong đường tròn.'); }
  function a27_diem() {
    var g = shuffle([20, 65, 110, 155]).slice(0, 2), T = shuffle(['A', 'B', 'C', 'D']), P = {}, w = rnd(0, 1), dk, bk, day, q, lech = [-50, 50].filter(function (o) { var d = Math.abs((g[1] + o - g[0] + 540) % 360 - 180); return d > 30 && d < 150; });   /* điểm thứ tư cách hai đầu đường kính cho khỏi dính tên */
    P[T[0]] = g[0]; P[T[1]] = g[0] + 180; P[T[2]] = g[1]; P[T[3]] = g[1] + 180 + pick(lech);
    dk = T[0] + T[1]; bk = 'O' + T[2]; day = T[2] + T[3]; q = V('tron', 'p', T.map(function (x) { return x + ':' + P[x]; }).join(','), [dk, bk, day].join(';'));
    return w ? chon('Đoạn thẳng nào là <b>đường kính</b> của hình tròn tâm O?', dk, [bk, day], 'Đường kính nối hai điểm trên đường tròn và đi qua tâm O: đó là ' + dk + '. Đoạn ' + day + ' không đi qua tâm.', { l: 'sym', v: q, k: dk + bk + day }) : nhieu('Đoạn thẳng nào là <b>bán kính</b> của hình tròn tâm O?', [bk, 'O' + T[0], 'O' + T[1]], [dk, day], 'Bán kính nối tâm O với một điểm trên đường tròn: ' + bk + ', O' + T[0] + ', O' + T[1] + '.', { v: q, k: dk + bk + day });
  }
  T1[27] = [a27_rd, a27_cv, a27_buocCv, a27_buocS, a27_ds, a27_ct, a27_diem];
  T1[28] = [a27_cv, a27_rd, a27_diem];

  /* Bài 36. Tỉ số. Tỉ số phần trăm */
  function a36_viet() { var K = pick([['quả cam', 'quả táo', 'Trong rổ'], ['bạn nam', 'bạn nữ', 'Trong nhóm'], ['con gà', 'con vịt', 'Trong sân'], ['bông hoa đỏ', 'bông hoa vàng', 'Trong bình'], ['quyển truyện', 'quyển vở', 'Trên giá'], ['viên bi xanh', 'viên bi đỏ', 'Trong hộp']]), a = rnd(2, 9), c; do { c = rnd(2, 12); } while (gcd(a, c) > 1); return buoc(K[2] + ' có ' + a + ' ' + K[0] + ' và ' + c + ' ' + K[1] + '. Viết tỉ số:', ['Tỉ số của số ' + K[0] + ' và số ' + K[1] + ' là ' + op(a, c)], 'Nhắc tên nào trước thì viết số đó trước: ' + a + ' : ' + c + ' = ' + ps(a, c) + '.'); }
  function a36_pt() { var L = lay(mang(1, 99), 2), t = Math.random() < 0.5; return buoc('Viết số thích hợp:', t ? [ps(L[0], 100) + ' = ' + bpt(L[0]) + ' ; &nbsp; ' + ps(L[1], 100) + ' = ' + bpt(L[1])] : [L[0] + '% = ' + ot(L[0], 100) + ' ; &nbsp; ' + L[1] + '% = ' + ot(L[1], 100)], 'Kí hiệu % nghĩa là “phần một trăm”: ' + ps(L[0], 100) + ' = ' + L[0] + '%, ' + ps(L[1], 100) + ' = ' + L[1] + '%.'); }
  function a36_o() { var m = rnd(3, 97); return so('Hình vuông được chia thành 100 ô bằng nhau. Đã tô màu bao nhiêu phần trăm hình vuông?', m, '%', 'Mỗi hàng 10 ô. Có ' + m + ' ô đã tô màu trong 100 ô: ' + ps(m, 100) + ' = <b>' + m + '%</b>.', o100(m), { k: m }); }
  function a36_doc() { var a = rnd(2, 9), L = lay([a, 10 + a, a * 10, a * 10 + 5, a * 10 + 1, 100], 4); return noi('Nối tỉ số phần trăm với cách đọc:', L.map(function (x) { return [x + '%', cl(x === 100 ? 'một trăm' : doc2(x)) + ' phần trăm']; }), 'Đọc số trước rồi đọc “phần trăm”.'); }
  function a36_100() { var a = rnd(12, 88), K = pick([['học sinh được hỏi', 'bạn thích bơi', 'Số bạn thích bơi'], ['cây trong vườn', 'cây cam', 'Số cây cam'], ['quyển sách trên giá', 'quyển truyện', 'Số quyển truyện'], ['sản phẩm', 'sản phẩm loại tốt', 'Số sản phẩm loại tốt'], ['hạt giống đem gieo', 'hạt nảy mầm', 'Số hạt nảy mầm']]); return so('Trong 100 ' + K[0] + ' có ' + a + ' ' + K[1] + '. ' + K[2] + ' chiếm bao nhiêu phần trăm?', a, '%', a + ' : 100 = ' + ps(a, 100) + ' = <b>' + a + '%</b>.'); }
  function a36_noi() { var L = lay([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [1, 50], [3, 50]], 4); return noi('Nối phân số với phân số có mẫu số 100 bằng nó:', L.map(function (x) { return [tt(x[0], x[1]), tt(x[0] * 100 / x[1], 100)]; }), L.map(function (x) { return ps(x[0], x[1]) + ' = ' + ps(x[0] * 100 / x[1], 100) + ' = ' + pt(x[0] * 100 / x[1]); }).join('; ') + '.', { big: true }); }
  T1[36] = [a36_viet, a36_pt, a36_o, a36_doc, a36_100, a36_noi];

  /* Bài 37. Tỉ lệ bản đồ */
  var TL37 = [[100, '1 m'], [200, '2 m'], [500, '5 m'], [1000, '10 m'], [2000, '20 m'], [5000, '50 m'], [10000, '100 m'], [100000, '1 km'], [200000, '2 km'], [500000, '5 km'], [1000000, '10 km']];
  function a37_nghia() { var x = pick(TL37.slice(0, 7)); return buoc('Bản đồ có tỉ lệ 1 : ' + S(x[0]) + '. Độ dài 1 cm trên bản đồ ứng với:', [b(x[0]) + ' cm trên mặt đất', 'tức là ' + b(x[0] / 100) + ' m trên mặt đất'], 'Tỉ lệ 1 : ' + S(x[0]) + ' nghĩa là độ dài thật gấp ' + S(x[0]) + ' lần độ dài trên bản đồ. ' + S(x[0]) + ' cm = ' + x[1] + '.'); }
  function a37_noi() { var L = lay(TL37, 4); return noi('Nối mỗi tỉ lệ bản đồ với nghĩa của nó:', L.map(function (x) { return ['1 : ' + S(x[0]), '1 cm ứng với ' + x[1]]; }), L.map(function (x) { return S(x[0]) + ' cm = ' + x[1]; }).join('; ') + '.'); }
  function a37_that() { var x = pick(TL37.slice(1, 5)), d = rnd(4, 12), m = d * x[0] / 100, K = pick(['Lối đi', 'Bức tường rào', 'Bờ ao', 'Cây cầu'].concat(m >= 20 && m <= 120 ? ['Sân trường', 'Sân trường'] : [])); return buoc(K + ' vẽ trên bản đồ tỉ lệ 1 : ' + S(x[0]) + ' dài ' + d + ' cm.', ['Độ dài thật: ' + d + ' × ' + S(x[0]) + ' = ' + b(d * x[0]) + ' (cm)', 'Đổi ra mét: ' + b(d * x[0] / 100) + ' m'], d + ' × ' + S(x[0]) + ' = ' + S(d * x[0]) + ' (cm) = ' + S(d * x[0] / 100) + ' m.'); }
  function a37_ban() { var x = pick(TL37.slice(0, 6)), d = rnd(2, 12), m = d * x[0] / 100; return buoc('Đoạn đường dài ' + S(m) + ' m. Vẽ trên bản đồ tỉ lệ 1 : ' + S(x[0]) + ':', ['Đổi: ' + S(m) + ' m = ' + b(m * 100) + ' cm', 'Độ dài trên bản đồ: ' + b(d) + ' cm'], S(m) + ' m = ' + S(m * 100) + ' cm. ' + S(m * 100) + ' : ' + S(x[0]) + ' = ' + d + ' (cm).'); }
  function a37_to() { var L = lay(TL37.slice(0, 7), 3).sort(function (x, y) { return x[0] - y[0]; }), t = rnd(0, 1), g = t ? L[2] : L[0]; return chon('Cùng một sân trường, vẽ theo tỉ lệ nào thì hình vẽ <b>' + (t ? 'bé' : 'to') + ' nhất</b>?', '1 : ' + S(g[0]), L.filter(function (x) { return x !== g; }).map(function (x) { return '1 : ' + S(x[0]); }), 'Tỉ lệ 1 : ' + S(L[0][0]) + ' thu nhỏ ' + S(L[0][0]) + ' lần, ít nhất nên hình vẽ to nhất. Số sau dấu hai chấm càng lớn thì hình vẽ càng bé.', { l: 'sym', k: L.join() + t }); }
  T1[37] = [a37_nghia, a37_noi, a37_that, a37_ban, a37_to];

  /* Bài 40. Tìm tỉ số phần trăm của hai số */
  function cap40() { var c = pick([20, 25, 40, 50, 80, 200, 300, 400, 500]), p = rnd(1, 19) * 5; return c * p % 100 ? cap40() : [c * p / 100, c, p]; }
  function a40_buoc() { var x = cap40(); return bd('Tìm tỉ số phần trăm của ' + x[0] + ' và ' + x[1] + ':', ['Tìm thương: ' + x[0] + ' : ' + x[1] + ' = ' + b(x[2] / 100), 'Nhân với 100 rồi viết kí hiệu %: ' + bpt(x[2])], x[0] + ' : ' + x[1] + ' = ' + n(x[2] / 100) + ' = ' + pt(x[2]) + '.'); }
  function a40_bt() { var x = cap40(), K = pick([['Trại hè có %c bạn, trong đó có %a bạn biết bơi.', 'Số bạn biết bơi chiếm bao nhiêu phần trăm số bạn cả trại?'], ['Một vườn có %c cây, trong đó có %a cây xoài.', 'Số cây xoài chiếm bao nhiêu phần trăm số cây cả vườn?'], ['Một xưởng làm được %c cái áo, trong đó có %a cái áo trắng.', 'Số áo trắng chiếm bao nhiêu phần trăm số áo cả xưởng?'], ['Thư viện có %c quyển sách mới, trong đó có %a quyển truyện.', 'Số quyển truyện chiếm bao nhiêu phần trăm số sách mới?']]); return so(K[0].replace('%c', x[1]).replace('%a', x[0]) + ' ' + K[1], x[2], '%', x[0] + ' : ' + x[1] + ' = ' + n(x[2] / 100) + ' = <b>' + x[2] + '%</b>.'); }
  function a40_noi() { var L = [], z = 0; while (L.length < 4 && z++ < 200) { var x = cap40(); if (!L.some(function (y) { return y[2] === x[2]; })) L.push(x); } return noi('Nối hai số với tỉ số phần trăm của chúng:', L.map(function (x) { return [x[0] + ' và ' + x[1], x[2] + '%']; }), 'Lấy số thứ nhất chia cho số thứ hai rồi nhân với 100: ' + L.map(function (x) { return x[0] + ' : ' + x[1] + ' = ' + x[2] + '%'; }).join('; ') + '.', { big: true }); }
  T1[40] = [a40_buoc, a40_bt, a40_noi];

  /* Bài 45, 46, 48. Thể tích của một hình; xăng-ti-mét khối, đề-xi-mét khối */
  var NHO1 = 'Hình được xếp từ các hình lập phương nhỏ bằng nhau. ';
  function a45_dem() { var K = kx(2, 3, 2, 4, 10); return so(NHO1 + 'Thể tích của hình bằng thể tích của bao nhiêu hình lập phương nhỏ?', K[1], 'hình', 'Đếm từng tầng, tính cả các hình bị che ở dưới: ' + noiTang(K[2]) + '.', V('kh', K[0])); }
  function a45_hon() { var K = kx(2, 3, 2, 4, 10), L = kx(2, 3, 2, 4, 10), c = K[1] - L[1]; if (K[0] === L[0]) return a45_hon(); return thu('Hai hình được xếp từ các hình lập phương nhỏ bằng nhau. Hình nào có <b>thể tích lớn hơn</b>?', ['Hình A', 'Hình B', 'Bằng nhau'], c > 0 ? 0 : c < 0 ? 1 : 2, 'Hình A có ' + K[1] + ' hình nhỏ, hình B có ' + L[1] + ' hình nhỏ. ' + (c ? 'Hình có nhiều hình nhỏ hơn thì thể tích lớn hơn.' : 'Cùng số hình nhỏ thì thể tích bằng nhau, dù hình dạng khác nhau.'), { l: 'sym', v: hinhDoi(K, L), k: K[0] + L[0] }); }
  function a45_bang() { var L = [], z = 0; while (L.length < 3 && z++ < 300) { var K = kx(2, 3, pick([1, 2, 3]), 3, 11); if (!L.some(function (x) { return x[1] === K[1]; })) L.push(K); } return chon('Hình nào có thể tích bằng <b>' + L[0][1] + '</b> hình lập phương nhỏ?', V('kh', L[0][0]), [V('kh', L[1][0]), V('kh', L[2][0])], 'Đếm từng tầng của hình đúng: ' + noiTang(L[0][2]) + '. Hai hình kia có ' + L[1][1] + ' và ' + L[2][1] + ' hình nhỏ.', { h: 1, l: 'pics', max: 3, k: L.map(function (x) { return x[0]; }).join() }); }
  function a45_ghep() { var a = rnd(5, 40), c = rnd(4, 30), t = rnd(0, 2), d = rnd(2, 9); return t === 0 ? so('Hình A gồm ' + a + ' hình lập phương nhỏ, hình B gồm ' + c + ' hình lập phương nhỏ như thế. Ghép hai hình lại thì được hình có thể tích bằng bao nhiêu hình lập phương nhỏ?', a + c, 'hình', 'Thể tích hình ghép bằng tổng thể tích hai hình: ' + a + ' + ' + c + ' = <b>' + (a + c) + '</b>.') : t === 1 ? so('Một hình được xếp từ ' + (a + d) + ' hình lập phương nhỏ. Lấy bớt ' + d + ' hình nhỏ thì phần còn lại có thể tích bằng bao nhiêu hình lập phương nhỏ?', a, 'hình', a + d + ' − ' + d + ' = <b>' + a + '</b>.') : so('Hình A gồm ' + (c + d) + ' hình lập phương nhỏ, hình B gồm ' + c + ' hình như thế. Thể tích hình A lớn hơn thể tích hình B bao nhiêu hình lập phương nhỏ?', d, 'hình', c + d + ' − ' + c + ' = <b>' + d + '</b>.'); }
  var a45_ds = dsai('thể tích của một hình', ['Hình A nằm hoàn toàn trong hình B thì thể tích hình A bé hơn', 'Hai hình xếp từ số khối nhỏ như nhau thì thể tích bằng nhau', 'Ghép hai hình lại thì thể tích bằng tổng thể tích hai hình', 'Xếp lại các khối thành hình khác thì thể tích không đổi', 'Hình xếp từ 8 khối nhỏ có thể tích lớn hơn hình xếp từ 6 khối như thế'], ['Hai hình có dạng khác nhau thì thể tích luôn khác nhau', 'Hình cao hơn thì thể tích luôn lớn hơn', 'Xếp lại các khối thành hình khác thì thể tích tăng lên', 'Cắt một hình thành hai phần thì tổng thể tích giảm đi', 'Hộp nhỏ nằm trong thùng to thì thể tích hộp lớn hơn'], 'Thể tích là phần không gian mà hình chiếm chỗ. Xếp từ bao nhiêu khối nhỏ bằng nhau thì thể tích bằng bấy nhiêu khối, dù hình có dạng nào.');
  T1[45] = [a45_dem, a45_hon, a45_bang, a45_ghep, a45_ds];
  var DK = [['dm³', 'cm³', 1000]], a46_ss = ssDv(DK), a46_hai = doiH(DK);
  function a46_xuoi() { var x = Math.random() < 0.5 ? rnd(2, 40) : tp(9, 1); return so(n(x) + ' dm³ = ' + HOI + ' cm³', r2(x * 1000), 'cm³', '1 dm³ = 1 000 cm³ nên ' + n(x) + ' dm³ = ' + n(x) + ' × 1 000 = <b>' + S(r2(x * 1000)) + ' cm³</b>.'); }
  function a46_nguoc() { var x = Math.random() < 0.5 ? rnd(2, 40) * 1000 : rnd(2, 95) * 100; return sd(S(x) + ' cm³ = ' + HOI + ' dm³', x / 1000, 'dm³', '1 000 cm³ = 1 dm³ nên ' + S(x) + ' : 1 000 = <b>' + n(x / 1000) + ' dm³</b>.'); }
  function a46_lit() { var x = pick([rnd(2, 20), tp(5, 1)]), t = rnd(0, 2); return t === 0 ? sd('1 lít = 1 dm³. Vậy ' + n(x) + ' lít = ' + HOI + ' dm³', x, 'dm³', '1 lít nước chứa vừa đầy hộp hình lập phương cạnh 1 dm nên ' + n(x) + ' lít = <b>' + n(x) + ' dm³</b>.') : t === 1 ? so('1 lít = 1 000 ml. Vậy ' + n(x) + ' lít = ' + HOI + ' ml', r2(x * 1000), 'ml', n(x) + ' × 1 000 = <b>' + S(r2(x * 1000)) + ' ml</b>.') : so('1 lít = 1 000 cm³. Vậy ' + n(x) + ' lít = ' + HOI + ' cm³', r2(x * 1000), 'cm³', '1 lít = 1 dm³ = 1 000 cm³. ' + n(x) + ' × 1 000 = <b>' + S(r2(x * 1000)) + ' cm³</b>.'); }
  function a46_viet() { var a = rnd(2, 99), t = rnd(0, 1), u = ['xăng-ti-mét khối', 'đề-xi-mét khối'][t], k = ['cm³', 'dm³'][t]; return chon('“' + cl(doc2(a)) + ' ' + u + '” viết là:', a + ' ' + k, [a + ' ' + k.replace('³', '²'), a + ' ' + ['dm³', 'cm³'][t], a + ' ' + k.replace('³', '')], cl(u) + ' viết tắt là ' + k + '. Số 3 nhỏ ở trên chỉ đơn vị đo thể tích, số 2 nhỏ chỉ đơn vị đo diện tích.', { l: 'sym' }); }
  function a46_tinh() { var u = pick(['cm³', 'dm³']), a = rnd(15, 300), c = rnd(11, 250), k = rnd(2, 9), t = rnd(0, 2); if (t === 1 && c >= a) return a46_tinh(); var r = t === 0 ? a + c : t === 1 ? a - c : a * k, q = t === 2 ? a + ' ' + u + ' × ' + k : a + ' ' + u + ' ' + '+−'.charAt(t) + ' ' + c + ' ' + u; return so('Tính: <b>' + q + ' = ?</b>', r, u, q.replace(/ [cd]m³/g, '') + ' = ' + S(r) + '. Viết kèm đơn vị: <b>' + S(r) + ' ' + u + '</b>.'); }
  var a46_dien = dienChon('Chọn đơn vị thích hợp:', [['Thể tích viên bi khoảng 2 ___', 'cm³', 'dm³, cm²'], ['Thể tích hộp bút khoảng 400 ___', 'cm³', 'dm³, cm²'], ['Thể tích thùng giấy khoảng 30 ___', 'dm³', 'cm³, dm²'], ['Thể tích quả bóng đá khoảng 5 ___', 'dm³', 'cm³, dm²'], ['Thể tích gói kẹo cao su khoảng 15 ___', 'cm³', 'dm³, cm²'], ['Thể tích chiếc cặp sách khoảng 12 ___', 'dm³', 'cm³, dm²'], ['Thể tích hộp sữa giấy khoảng 180 ___', 'cm³', 'dm³, cm²'], ['Thể tích chậu rửa mặt khoảng 8 ___', 'dm³', 'cm³, dm²'], ['Thể tích cục pin nhỏ khoảng 7 ___', 'cm³', 'dm³, cm²'], ['Thể tích lò vi sóng khoảng 20 ___', 'dm³', 'cm³, dm²']], function (x) { return 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>') + '. Khối lập phương cạnh 1 cm bé như viên xúc xắc nhỏ, khối lập phương cạnh 1 dm chứa được 1 lít nước.'; });
  T1[46] = [a46_xuoi, a46_nguoc, a46_lit, a46_viet, a46_tinh, a46_ss, a46_hai, a46_dien];
  T1[48] = [a45_hon, a45_bang, a45_ds, a46_nguoc, a46_viet, a46_ss, a46_dien];

  /* Bài 49. Hình khai triển */
  function a49_gap() { var A = latO(pick(KTD)), M = latO(pick(KTD)).split('/').map(function (r) { return r.split(''); }), O = []; M.forEach(function (r, i) { r.forEach(function (c, j) { if (c === 'x') O.push([i, j]); }); }); var o = O.filter(function (p) { return [[0, 1], [1, 0], [0, -1], [-1, 0]].filter(function (d) { return M[p[0] + d[0]] && M[p[0] + d[0]][p[1] + d[1]] === 'x'; }).length === 1; }), z = pick(o); M[z[0]][z[1]] = '.'; var X = M.filter(function (r) { return r.indexOf('x') >= 0; }).map(function (r) { return r.join(''); }).join('/'), Y = latO(pick(KTS)); return chon('Mảnh giấy nào gấp được thành <b>hình lập phương</b>?', V('kt', A), [V('kt', X), V('kt', Y)], 'Hình lập phương có 6 mặt nên mảnh giấy phải có đủ 6 hình vuông, và khi gấp lại không có hai ô chồng lên nhau. Con tưởng tượng chọn một ô làm đáy rồi dựng các ô bên cạnh lên.', { h: 1, l: 'pics', max: 3, k: A + X + Y }); }
  function a49_vat() { var L = lay(['Viên xúc xắc', 'Khối rubik', 'Hộp quà cạnh nào cũng 10 cm'], 1).map(function (x) { return [x, 0]; }).concat(lay(['Hộp sữa giấy', 'Viên gạch xây nhà', 'Bao diêm', 'Tủ lạnh', 'Hộp bút'], 2).map(function (x) { return [x, 1]; }), lay(['Lon nước ngọt', 'Thùng sơn', 'Cuộn giấy', 'Ống nước', 'Hộp bánh quy tròn'], 2).map(function (x) { return [x, 2]; })); return nhom('Mỗi đồ vật có dạng hình gì?', ['Hình lập phương', 'Hình hộp chữ nhật', 'Hình trụ'], L, 'Hình lập phương có 6 mặt vuông bằng nhau. Hình hộp chữ nhật có các mặt là hình chữ nhật. Hình trụ có hai đáy là hình tròn.'); }
  function a49_trai() { var L = lay(['6 hình vuông bằng nhau', 'Các mặt đều là hình vuông'], 1).map(function (x) { return [x, 0]; }).concat(lay(['3 cặp hình chữ nhật bằng nhau', '6 hình chữ nhật, hai mặt đối diện bằng nhau', '2 mặt đáy và 4 mặt bên là hình chữ nhật'], pick([1, 2])).map(function (x) { return [x, 1]; }), lay(['2 hình tròn và 1 hình chữ nhật', 'Hai đáy là hai hình tròn bằng nhau', 'Mặt xung quanh trải ra thành một hình chữ nhật'], pick([1, 2])).map(function (x) { return [x, 2]; })); return nhom('Trải phẳng hình nào thì được như thế?', ['Hình lập phương', 'Hình hộp chữ nhật', 'Hình trụ'], L, 'Hình lập phương: 6 hình vuông. Hình hộp chữ nhật: 3 cặp hình chữ nhật. Hình trụ: 2 hình tròn và 1 hình chữ nhật.'); }
  var a49_ds = dsai('hình khối và hình khai triển', ['Hình lập phương có 6 mặt là hình vuông', 'Hình trụ có hai đáy là hình tròn bằng nhau', 'Trải phẳng hình hộp chữ nhật được 6 hình chữ nhật', 'Hai mặt đối diện của hình hộp chữ nhật bằng nhau', 'Mặt xung quanh của hình trụ trải ra là hình chữ nhật', 'Hình hộp chữ nhật có 8 đỉnh, 12 cạnh'], ['Hình trụ có 8 đỉnh', 'Trải phẳng hình lập phương được 4 hình vuông', 'Hình hộp chữ nhật có hai đáy là hình tròn', 'Hình lập phương có các cạnh dài khác nhau', 'Trải phẳng hình trụ được 6 hình chữ nhật', 'Hình lập phương có 6 đỉnh'], 'Hình lập phương, hình hộp chữ nhật: 6 mặt, 8 đỉnh, 12 cạnh. Hình trụ: hai đáy là hai hình tròn bằng nhau, mặt xung quanh trải ra là hình chữ nhật.');
  function a49_canh() { var K = hop3(15), t = rnd(0, 2), P = [['Mặt đáy', K[0], K[1], 'chiều dài và chiều rộng'], ['Mặt trước', K[0], K[2], 'chiều dài và chiều cao'], ['Mặt bên phải', K[1], K[2], 'chiều rộng và chiều cao']][t]; return buoc('Trải phẳng hình hộp chữ nhật này. ' + P[0] + ' là hình chữ nhật có hai cạnh dài bao nhiêu?', ['Cạnh dài hơn: ' + b(Math.max(P[1], P[2])) + ' cm', 'Cạnh ngắn hơn: ' + b(Math.min(P[1], P[2])) + ' cm'], P[0] + ' có hai cạnh là ' + P[3] + ' của hộp: ' + P[1] + ' cm và ' + P[2] + ' cm.', { v: hinhHop(K) }); }
  var a49_so = hoiSo([['Hình khai triển của hình trụ gồm mấy hình tròn?', 2, '', 'Có 2 hình tròn, là hai mặt đáy của hình trụ.'], ['Hình khai triển của hình trụ gồm mấy hình chữ nhật?', 1, '', 'Mặt xung quanh trải ra thành 1 hình chữ nhật.'], ['Hộp hình lập phương không có nắp thì trải ra được mấy hình vuông?', 5, '', 'Đủ 6 mặt, bớt nắp còn 6 − 1 = 5 mặt.'], ['Hình hộp chữ nhật có mấy cặp mặt đối diện bằng nhau?', 3, '', 'Trên và dưới, trước và sau, trái và phải: 3 cặp.'], ['Mảnh giấy đã có 4 hình vuông. Cần thêm mấy hình vuông nữa để gấp được hình lập phương?', 2, '', 'Hình lập phương có 6 mặt: 6 − 4 = 2.'], ['Mỗi đỉnh của hình lập phương là chỗ gặp nhau của mấy cạnh?', 3, '', 'Ở mỗi góc hộp có 3 cạnh gặp nhau.'], ['Hình hộp chữ nhật có mấy mặt bên (không tính hai mặt đáy)?', 4, '', '6 mặt bớt 2 mặt đáy còn 4 mặt bên.'], ['Bỏ hai mặt đáy của hình lập phương thì còn mấy hình vuông?', 4, '', '6 − 2 = 4.']]);
  T1[49] = [a49_gap, a49_vat, a49_trai, a49_ds, a49_canh, a49_so];

  /* Bài 50, 51. Diện tích xung quanh, diện tích toàn phần */
  function a50_cv() { var K = hop3(15), u = pick(['cm', 'dm', 'm']); return so('Tính <b>chu vi mặt đáy</b> của hình hộp chữ nhật:', (K[0] + K[1]) * 2, u, 'Mặt đáy là hình chữ nhật có hai cạnh là chiều dài và chiều rộng: (' + K[0] + ' + ' + K[1] + ') × 2 = <b>' + (K[0] + K[1]) * 2 + ' ' + u + '</b>.', hinhHop(K, u)); }
  function a50_tu() { var p = rnd(6, 30) * 2, h = rnd(3, 15), t = rnd(0, 1), x = rnd(5, 30) * 10, d = rnd(12, 60); return t ? so('Hình hộp chữ nhật có chu vi mặt đáy ' + p + ' cm, chiều cao ' + h + ' cm. Tính diện tích xung quanh:', p * h, 'cm²', 'Diện tích xung quanh = chu vi đáy × chiều cao = ' + p + ' × ' + h + ' = <b>' + p * h + ' cm²</b>.') : so('Hình hộp chữ nhật có diện tích xung quanh ' + x + ' cm², diện tích một mặt đáy ' + d + ' cm². Tính diện tích toàn phần:', x + 2 * d, 'cm²', 'Diện tích toàn phần = diện tích xung quanh + hai mặt đáy = ' + x + ' + ' + d + ' × 2 = <b>' + (x + 2 * d) + ' cm²</b>.'); }
  T1[50] = [a50_cv, a50_tu];
  function a51_mat() { var a = rnd(2, 20), u = pick(['cm', 'dm', 'm']); return so('Tính <b>diện tích một mặt</b> của hình lập phương:', a * a, u + '²', 'Mỗi mặt là hình vuông cạnh ' + a + ' ' + u + ': ' + a + ' × ' + a + ' = <b>' + a * a + ' ' + u + '²</b>.', hinhLP(a, u)); }
  function a51_tu() { var x = pick([rnd(4, 60), tp(9, 1)]), t = rnd(0, 1), u = pick(['cm²', 'dm²', 'm²']); return sd('Diện tích một mặt của hình lập phương là ' + n(x) + ' ' + u + '. Tính diện tích ' + (t ? 'toàn phần' : 'xung quanh') + ':', x * (t ? 6 : 4), u, (t ? 'Diện tích toàn phần gồm cả 6 mặt: ' : 'Diện tích xung quanh gồm 4 mặt bên: ') + n(x) + ' × ' + (t ? 6 : 4) + ' = <b>' + n(r2(x * (t ? 6 : 4))) + ' ' + u + '</b>.'); }
  function a51_bt() { var c = rnd(0, 3), a = c === 2 ? rnd(2, 5) : c === 3 ? rnd(3, 5) : rnd(3, 15), x = [['Dán giấy màu kín cả 6 mặt một cái hộp hình lập phương cạnh ' + a + ' cm. Cần bao nhiêu xăng-ti-mét vuông giấy (không tính mép dán)?', 6, 'cm²', 'Dán kín cả hộp là 6 mặt'], ['Quét sơn 4 mặt xung quanh một cái thùng hình lập phương cạnh ' + a + ' dm. Diện tích cần quét sơn là bao nhiêu?', 4, 'dm²', 'Chỉ sơn 4 mặt xung quanh'], ['Một cái đèn lồng hình lập phương cạnh ' + a + ' dm, dán giấy 4 mặt bên. Cần bao nhiêu đề-xi-mét vuông giấy?', 4, 'dm²', 'Dán giấy 4 mặt bên'], ['Bọc vải kín cả 6 mặt một cái ghế khối lập phương cạnh ' + a + ' dm. Cần bao nhiêu đề-xi-mét vuông vải?', 6, 'dm²', 'Bọc kín cả 6 mặt']][c]; return so(x[0], a * a * x[1], x[2], x[3] + ': ' + a + ' × ' + a + ' × ' + x[1] + ' = <b>' + S(a * a * x[1]) + ' ' + x[2] + '</b>.'); }
  function a51_noi() { var L = lay(mang(2, 12), 4), t = rnd(0, 1); return noi('Nối cạnh hình lập phương với diện tích ' + (t ? 'một mặt' : 'xung quanh') + ' của nó:', L.map(function (x) { return ['Cạnh ' + x + ' cm', x * x * (t ? 1 : 4) + ' cm²']; }), L.map(function (x) { return x + ' × ' + x + (t ? '' : ' × 4') + ' = ' + x * x * (t ? 1 : 4); }).join('; ') + '.'); }
  var a51_ds = dsai('hình lập phương', ['Diện tích xung quanh bằng diện tích một mặt nhân với 4', 'Diện tích toàn phần bằng diện tích một mặt nhân với 6', 'Sáu mặt đều là hình vuông bằng nhau', 'Cạnh 2 cm thì diện tích một mặt là 4 cm²', 'Cạnh 5 cm thì diện tích một mặt là 25 cm²', 'Diện tích toàn phần lớn hơn diện tích xung quanh'], ['Diện tích toàn phần bằng diện tích một mặt nhân với 4', 'Diện tích xung quanh gồm cả 6 mặt', 'Cạnh 3 cm thì diện tích một mặt là 6 cm²', 'Diện tích xung quanh lớn hơn diện tích toàn phần', 'Cạnh 10 cm thì diện tích một mặt là 40 cm²', 'Mỗi mặt là một hình tròn'], 'Diện tích một mặt = cạnh × cạnh. Xung quanh có 4 mặt, toàn phần có 6 mặt.');
  T1[51] = [a51_mat, a51_tu, a51_bt, a51_noi, a51_ds];

  /* Bài 52, 53. Thể tích của hình hộp chữ nhật, hình lập phương */
  function a52_hop() { var K = hop3(9), u = pick(['dm', 'm']); return so('Tính <b>thể tích</b> hình hộp chữ nhật:', K[0] * K[1] * K[2], u + '³', 'Thể tích = dài × rộng × cao = ' + K.join(' × ') + ' = <b>' + K[0] * K[1] * K[2] + ' ' + u + '³</b>.', hinhHop(K, u)); }
  function a52_day() { var d = rnd(6, 60), h = rnd(2, 15); return so('Hình hộp chữ nhật có diện tích mặt đáy ' + d + ' cm², chiều cao ' + h + ' cm. Tính thể tích:', d * h, 'cm³', 'Thể tích = diện tích đáy × chiều cao = ' + d + ' × ' + h + ' = <b>' + d * h + ' cm³</b>.'); }
  function a52_bt() { var x = pick([['Một bể cá dài %a dm, rộng %b dm, cao %c dm', 'dm³'], ['Một nhà kho dài %a m, rộng %b m, cao %c m', 'm³'], ['Một viên gạch dài %a cm, rộng %b cm, cao %c cm', 'cm³'], ['Một hộp bánh dài %a cm, rộng %b cm, cao %c cm', 'cm³']]), a = rnd(5, 14), c = rnd(3, a), h = rnd(2, 8); return so(x[0].replace('%a', a).replace('%b', c).replace('%c', h) + '. Tính thể tích:', a * c * h, x[1], a + ' × ' + c + ' × ' + h + ' = <b>' + S(a * c * h) + ' ' + x[1] + '</b>.'); }
  T1[52] = [a52_hop, a52_day, a52_bt];
  function a53_tinh() { var a = rnd(2, 10), u = pick(['dm', 'm']); return so('Tính <b>thể tích</b> hình lập phương:', a * a * a, u + '³', 'Thể tích = cạnh × cạnh × cạnh = ' + a + ' × ' + a + ' × ' + a + ' = <b>' + S(a * a * a) + ' ' + u + '³</b>.', hinhLP(a, u)); }
  function a53_lop() { var a = rnd(2, 8); return buoc('Xếp các hình lập phương 1 cm³ thành hình lập phương cạnh ' + a + ' cm:', ['Mỗi lớp có ' + b(a * a) + ' hình', 'Có ' + b(a) + ' lớp nên tất cả có ' + b(a * a * a) + ' hình'], a + ' × ' + a + ' = ' + a * a + '; ' + a * a + ' × ' + a + ' = ' + a * a * a + '. Thể tích là ' + a * a * a + ' cm³.', a < 5 ? { v: V('kh', khoiDay(a, a, a)) } : {}); }
  function a53_noi() { var L = lay(mang(1, 10), 4); return noi('Nối cạnh hình lập phương với thể tích của nó:', L.map(function (x) { return ['Cạnh ' + x + ' cm', S(x * x * x) + ' cm³']; }), L.map(function (x) { return x + ' × ' + x + ' × ' + x + ' = ' + S(x * x * x); }).join('; ') + '.'); }
  function a53_bt() { var a = rnd(3, 12), x = pick([['Khối rubik hình lập phương cạnh ' + a + ' cm.', 'cm³'], ['Thùng nước hình lập phương cạnh ' + a + ' dm.', 'dm³'], ['Hộp quà hình lập phương cạnh ' + a + ' cm.', 'cm³'], ['Khối đá hình lập phương cạnh ' + a + ' dm.', 'dm³'], ['Khối nước đá hình lập phương cạnh ' + a + ' cm.', 'cm³']]); return so(x[0] + ' Tính thể tích:', a * a * a, x[1], a + ' × ' + a + ' × ' + a + ' = <b>' + S(a * a * a) + ' ' + x[1] + '</b>.'); }
  var a53_ds = dsai('thể tích hình lập phương', ['Thể tích bằng cạnh nhân cạnh nhân cạnh', 'Cạnh 2 cm thì thể tích 8 cm³', 'Cạnh 3 cm thì thể tích 27 cm³', 'Cạnh 1 dm thì thể tích 1 dm³', 'Cạnh 10 cm thì thể tích 1 000 cm³', 'Cạnh 4 cm thì thể tích 64 cm³'], ['Thể tích bằng cạnh nhân với 3', 'Cạnh 2 cm thì thể tích 6 cm³', 'Cạnh 3 cm thì thể tích 9 cm³', 'Thể tích bằng cạnh nhân cạnh nhân 4', 'Cạnh 10 cm thì thể tích 100 cm³', 'Cạnh 5 cm thì thể tích 15 cm³'], 'Thể tích hình lập phương = cạnh × cạnh × cạnh, viết kèm đơn vị cm³, dm³ hoặc m³.');
  T1[53] = [a53_tinh, a53_lop, a53_noi, a53_bt, a53_ds];
  T1[54] = [a52_day, a53_bt, a52_bt];
  T1[55] = [a50_cv, a51_mat, a51_ds, a52_day, a53_noi, a53_ds];

  /* Bài 59, 60. Vận tốc, quãng đường, thời gian */
  function a59_mot() { var K = pick(DI), v = pick(K[2]), t = rnd(2, 6); return so(K[0] + ' đi đều trong ' + t + ' giờ được ' + v * t + ' km. Mỗi giờ đi được bao nhiêu ki-lô-mét?', v, 'km', v * t + ' : ' + t + ' = <b>' + v + ' km</b>. Vậy vận tốc là ' + v + ' km/h.'); }
  function a59_ms() { var X = pick([['Bạn An chạy', [4, 5, 3]], ['Con ngựa chạy', [12, 14, 15]], ['Chim én bay', [20, 25, 30]], ['Con rùa bò', [0.1, 0.2]], ['Dòng nước chảy', [1, 2, 0.5]]]), v = pick(X[1]), t = pick([10, 20, 30, 40, 50, 60]); return sd(X[0] + ' được ' + n(r2(v * t)) + ' m trong ' + t + ' giây. Vận tốc là bao nhiêu mét trên giây?', v, 'm/s', n(r2(v * t)) + ' : ' + t + ' = <b>' + n(v) + ' m/s</b>.'); }
  function a59_noi() { var L = [], z = 0; while (L.length < 4 && z++ < 200) { var v = pick([12, 15, 30, 35, 40, 45, 50, 60, 70, 80]), t = rnd(2, 5); if (!L.some(function (x) { return x[2] === v; })) L.push([v * t + ' km trong ' + t + ' giờ', v + ' km/h', v]); } return noi('Nối quãng đường và thời gian với vận tốc:', L.map(function (x) { return [x[0], x[1]]; }), 'Lấy quãng đường chia cho thời gian. ' + L.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.'); }
  function a59_nhanh() { var t = rnd(0, 1), L = lay([['Xe A', pick([35, 38, 40])], ['Xe B', pick([42, 45, 48])], ['Xe C', pick([50, 55, 60])], ['Xe D', pick([62, 65, 70])]], 3), M = shuffle(L), g = L.slice().sort(function (x, y) { return t ? x[1] - y[1] : y[1] - x[1]; })[0]; return thu('Vận tốc của ba xe: ' + M.map(function (x) { return x[0] + ' ' + x[1] + ' km/h'; }).join(', ') + '. Xe nào đi <b>' + (t ? 'chậm' : 'nhanh') + ' nhất</b>?', M.map(function (x) { return x[0]; }), M.indexOf(g), 'Vận tốc càng lớn thì đi càng nhanh. ' + g[0] + ' có vận tốc ' + (t ? 'bé' : 'lớn') + ' nhất: ' + g[1] + ' km/h.', { l: 'sym', k: M.join() }); }
  var a59_ds = dsai('vận tốc', ['Muốn tính vận tốc, lấy quãng đường chia cho thời gian', 'Vận tốc 40 km/h nghĩa là mỗi giờ đi được 40 km', 'Cùng thời gian, ai đi được quãng đường dài hơn thì nhanh hơn', 'km/h và m/s đều là đơn vị đo vận tốc', 'Đi 100 km trong 2 giờ thì vận tốc là 50 km/h', 'Cùng quãng đường, ai đi hết ít thời gian hơn thì nhanh hơn'], ['Muốn tính vận tốc, lấy quãng đường nhân với thời gian', 'Vận tốc 40 km/h nghĩa là đi 40 giờ được 1 km', 'Cùng quãng đường, ai đi lâu hơn thì nhanh hơn', 'Đơn vị đo vận tốc là ki-lô-gam', 'Đi 60 km trong 3 giờ thì vận tốc là 180 km/h', 'Muốn tính vận tốc, lấy thời gian chia cho quãng đường'], 'Vận tốc = quãng đường : thời gian. Vận tốc cho biết mỗi giờ (mỗi giây) đi được bao xa.');
  T1[59] = [a59_mot, a59_ms, a59_noi, a59_nhanh, a59_ds];
  function a60_ct() { var L = lay([['Vận tốc', 'quãng đường : thời gian'], ['Quãng đường', 'vận tốc × thời gian'], ['Thời gian', 'quãng đường : vận tốc']], 3); return noi('Nối với cách tính đúng:', L, 'Vận tốc = quãng đường : thời gian. Từ đó: quãng đường = vận tốc × thời gian, thời gian = quãng đường : vận tốc.'); }
  function a60_bang() { var L = lay([[4, 2], [5, 3], [12, 2], [15, 3], [35, 2], [40, 3], [45, 4], [50, 2], [60, 5], [30, 4], [42, 3], [36, 5]], 2); return buoc('Viết số thích hợp:', ['Đi ' + L[0][0] + ' km/h trong ' + L[0][1] + ' giờ được ' + b(L[0][0] * L[0][1]) + ' km', 'Đi ' + L[1][0] * L[1][1] + ' km với vận tốc ' + L[1][0] + ' km/h hết ' + b(L[1][1]) + ' giờ'], 'Quãng đường: ' + L[0][0] + ' × ' + L[0][1] + ' = ' + L[0][0] * L[0][1] + ' (km). Thời gian: ' + L[1][0] * L[1][1] + ' : ' + L[1][0] + ' = ' + L[1][1] + ' (giờ).'); }
  function a60_ms() { var X = pick([['Một bạn nhỏ chạy', [2, 3, 4, 5]], ['Con thỏ chạy', [5, 6, 8, 10]], ['Vận động viên đi xe đạp đi', [8, 10, 12]]]), K = X[0], v = pick(X[1]), t = pick([15, 20, 25, 30, 40, 45, 60]), g = rnd(0, 1); return g ? so(K + ' với vận tốc ' + v + ' m/s trong ' + t + ' giây. Quãng đường dài bao nhiêu mét?', v * t, 'm', v + ' × ' + t + ' = <b>' + v * t + ' m</b>.') : so(K + ' ' + v * t + ' m với vận tốc ' + v + ' m/s. Hết bao nhiêu giây?', t, 'giây', v * t + ' : ' + v + ' = <b>' + t + ' giây</b>.'); }
  T1[60] = [a60_ct, a60_bang, a60_ms];

  /* Bài 64, 66. Biểu đồ hình quạt tròn, thu thập số liệu */
  function bd64(k) { var Q = pick(QT), C = shuffle(Q[2]).slice(0, k || rnd(3, 4)); return [Q, C, chia100(C.length)]; }
  function a64_nhat() { var x = bd64(), t = rnd(0, 1), g = Math[t ? 'min' : 'max'].apply(null, x[2]), i = x[2].indexOf(g); return thu(x[0][0] + '. Phần nào <b>' + (t ? 'bé' : 'lớn') + ' nhất</b>?', x[1], i, x[1][i] + ' chiếm ' + g + '%, ' + (t ? 'ít' : 'nhiều') + ' nhất.', { l: 'sym', v: quat(x[1], x[2]), k: x[1].join() + x[2].join() }); }
  function a64_hon() { var x = bd64(), o = lay(mang(0, x[1].length - 1), 2), a = x[2][o[0]], c = x[2][o[1]], t = rnd(0, 1); if (!t && a < c) { o.reverse(); a = x[2][o[0]]; c = x[2][o[1]]; } return so(x[0][0] + '. Phần ' + x[1][o[0]] + (t ? ' và phần ' + x[1][o[1]] + ' chiếm tất cả bao nhiêu phần trăm?' : ' hơn phần ' + x[1][o[1]] + ' bao nhiêu phần trăm?'), t ? a + c : a - c, '%', a + '% ' + (t ? '+' : '−') + ' ' + c + '% = <b>' + (t ? a + c : a - c) + '%</b>.', quat(x[1], x[2]), { k: x[1].join() + x[2].join() }); }
  function a64_xep() { var x = bd64(), g = Math.random() < 0.5, o = mang(0, x[1].length - 1).sort(function (i, j) { return g ? x[2][j] - x[2][i] : x[2][i] - x[2][j]; }); return xep(x[0][0] + '. Xếp các phần theo thứ tự <b>' + (g ? 'từ lớn đến bé' : 'từ bé đến lớn') + '</b>:', o.map(function (i) { return x[1][i]; }), o.map(function (i) { return x[1][i] + ' ' + x[2][i] + '%'; }).join(g ? ' > ' : ' < ') + '.', { visual: quat(x[1], x[2]) }); }
  function a64_so() { var x = bd64(), T = pick([100, 200, 300, 400]), i = rnd(0, x[1].length - 1); return so(x[0][0] + ' (tất cả có ' + T + ' ' + x[0][1] + '). Phần ' + x[1][i] + ' có bao nhiêu ' + x[0][1] + '?', T * x[2][i] / 100, x[0][1], T + ' : 100 × ' + x[2][i] + ' = <b>' + T * x[2][i] / 100 + '</b> (' + x[0][1] + ').', quat(x[1], x[2]), { k: T + x[1].join() + x[2].join() }); }
  T1[64] = [a64_nhat, a64_hon, a64_xep, a64_so];
  function a66_kd() { var C = lay([['Cam', 'Xoài', 'Nho', 'Táo'], ['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua'], ['Truyện', 'Thơ', 'Sách khoa học', 'Báo'], ['Đi bộ', 'Xe đạp', 'Xe máy', 'Xe buýt']], 1)[0].slice(0, 3), L = lay(mang(3, 18), 3), t = rnd(0, 2), i = L.indexOf(Math.max.apply(null, L)), v = V('kd', C.map(function (x, j) { return x + ':' + L[j]; }).join(',')); return t === 0 ? so('Mỗi vạch là một bạn chọn. Có bao nhiêu bạn chọn ' + C[1] + '?', L[1], 'bạn', 'Mỗi nhóm có gạch chéo là 5 vạch: có ' + Math.floor(L[1] / 5) + ' nhóm và ' + L[1] % 5 + ' vạch lẻ, tất cả <b>' + L[1] + ' bạn</b>.', v, { k: C.join() + L.join() }) : t === 1 ? so('Mỗi vạch là một bạn chọn. Có tất cả bao nhiêu bạn?', tong(L), 'bạn', L.join(' + ') + ' = <b>' + tong(L) + ' bạn</b>.', v, { k: C.join() + L.join() }) : thu('Mỗi vạch là một bạn chọn. Mục nào được <b>nhiều bạn chọn nhất</b>?', C, i, C.map(function (x, j) { return x + ' ' + L[j]; }).join(', ') + '. Nhiều nhất là ' + C[i] + '.', { l: 'sym', v: v, k: C.join() + L.join() }); }
  T1[66] = [a64_nhat, a64_hon, a64_xep, a66_kd];

  /* nối vào cuối danh sách câu Mức 1: bài, rồi "Cả chủ đề" có bài đó */
  Object.keys(T1).forEach(function (k) { var R = REG['t' + k]; if (!R || !R.gens) return; [].push.apply(R.gens, T1[k]); var C = REG['c' + R.chapter]; if (C && C.gens && C.gens !== R.gens) [].push.apply(C.gens, T1[k]); });

  /* ---------- 22. Mức 1 Toán: những bài còn ít dạng câu (24/12/2026) ----------
     T2[số bài] = [hàm]; cuối phần này nối vào cuối danh sách câu Mức 1 của bài và của "Cả chủ đề" có bài đó.
     ON5[số bài]: bài luyện tập chung, ôn tập dùng lại dạng câu của các bài trong phần ấy. */
  var T2 = {};
  /* bốn thẻ "vế trái = kết quả" vào ô Đúng, Sai; ra(): [vế trái, kết quả đúng, [các kết quả sai hay gặp]], đều là chữ; dau: chữ nối hai vế */
  function dsKQ(q, ra, dau) {
    return function () {
      var L = [], z = 0, k = dau || ' = '; while (L.length < 4 && z++ < 400) { var x = ra(); if (!x) continue; x[2] = x[2].filter(function (y) { return y !== x[1]; }); if (x[2].length && !L.some(function (y) { return y[0] === x[0]; })) L.push(x); }
      var d = pick([1, 2, 2, 3]);
      return nhom(q, ['Đúng', 'Sai'], L.map(function (x, i) { return [lien(x[0] + k + (i < d ? x[1] : pick(x[2]))), i < d ? 0 : 1]; }), 'Sửa lại cho đúng: ' + L.slice(d).map(function (x) { return x[0] + k + x[1]; }).join('; ') + '.');
    };
  }
  /* giữ số và đơn vị liền nhau, xuống dòng ở chỗ có dấu phép tính */
  function lien(t) { return String(t).replace(/(\d) (?=(?:giờ|phút|giây|ngày|tháng|năm|km|m|dm|cm|mm|kg|g|tấn|tạ|yến|lít|ha)(?![a-zà-ỹ]))/g, '$1\u00a0').replace(/(giờ|phút|ngày|năm|km|m|dm|cm|kg|tấn|tạ|m²|dm²|km²|ha) (?=\d)/g, '$1\u00a0'); }
  /* k dòng khác nhau; ra(): [vế trái…] */
  function layK(ra, k, giong) { var L = [], z = 0; while (L.length < k && z++ < 400) { var x = ra(); if (x && !L.some(function (y) { return y[0] === x[0] || giong && giong(x, y); })) L.push(x); } return L; }
  /* ba dòng điền dấu so sánh; ra(): [vế trái, vế phải, giá trị trái, giá trị phải] */
  function ba3(ra, e, q) { return function () { var L = layK(ra, 3); return buoc(q || 'Điền dấu &gt;, &lt; hoặc =.', L.map(function (x) { return x[0] + ' {' + H.dau3(r2(x[2]), r2(x[3])) + '} ' + x[1]; }), e + ' ' + L.map(function (x) { return x[0] + ' ' + H.dau3(r2(x[2]), r2(x[3])).replace('<', '&lt;').replace('>', '&gt;') + ' ' + x[1]; }).join('; ') + '.', { dau: '<=>' }); }; }
  /* nối bốn phép tính với bốn kết quả khác nhau; ra(): [phép tính, kết quả] */
  function noiKQ(q, ra, o) { return function () { var L = layK(ra, 4, function (x, y) { return x[1] === y[1]; }); return noi(q, L, L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.', Object.assign({ big: true }, o || {})); }; }
  /* k dòng tính; ra(): [chữ có ô trống, chữ đã điền]; tp: luôn có phím dấu phẩy */
  function dong(q, ra, k, e, tp) { return function () { var L = layK(ra, k); return (tp ? bd : buoc)(q, L.map(function (x) { return x[0]; }), (e ? e + ' ' : '') + L.map(function (x) { return x[1]; }).join('; ') + '.'); }; }
  /* bài toán một phép tính; L: các hàm trả về [đề, phép tính, kết quả, đơn vị] */
  function baiMot(L, tp) { var r = tui(L); return function () { var x = r()(); return (tp ? sd : so)(x[0], x[2], x[3], x[1] + ' = <b>' + n(r2(x[2])) + ' ' + x[3] + '</b>.'); }; }
  function gan10(r) { return [r + 10, r - 10, r + 1, r - 1, r + 100].filter(function (x) { return x > 0; }); }

  /* Bài 1. Ôn tập số tự nhiên */
  function docNhom(x, du) { var h = Math.floor(x / 100), r = x % 100, s = []; if (h || du) s.push(CU[h] + ' trăm'); if (r) s.push(r < 10 ? (h || du ? 'linh ' : '') + CU[r] : doc2(r)); return s.join(' '); }
  function docSo(x) { var t = Math.floor(x / 1e6), g = Math.floor(x / 1e3) % 1e3, d = x % 1e3, s = []; if (!x) return 'không'; if (t) s.push(docNhom(t) + ' triệu'); if (g) s.push(docNhom(g, t > 0) + ' nghìn'); if (d) s.push(docNhom(d, x > 999)); return s.join(' '); }
  function a1_viet() { var g = pick([5, 50, 500, 505, 40, 70, 320, 207, 650, 18]), d = pick([0, 0, 0, 8, 80, 800, 45, 205]), x = (Math.random() < 0.3 ? 0 : rnd(1, 9) * 1e6) + g * 1000 + d; return so('Viết số: <b>' + docSo(x) + '</b>.', x, '', 'Viết lần lượt từng lớp từ trái sang phải, lớp nghìn và lớp đơn vị phải đủ ba chữ số nếu trước nó còn lớp khác: <b>' + S(x) + '</b>.'); }
  function a1_doc() { var a = rnd(1, 9), c = rnd(1, 9), L = lay([1e5, 1e4, 1e3, 100, 10], 3).map(function (k) { return a * 1e6 + c * k; }); return chon('Số <b>' + S(L[0]) + '</b> đọc là:', cl(docSo(L[0])), [cl(docSo(L[1])), cl(docSo(L[2]))], 'Tách từng lớp từ phải sang trái rồi đọc: ' + docSo(L[0]) + '.', { l: 'list' }); }
  var a1_ss = ba3(function () { var a = rnd(1000, 99999) * 10 + rnd(0, 9), c = pick([a + rnd(1, 9), a - rnd(1, 9), a + 90, a - 900, a, a * 10]); return [S(a), S(c), a, c]; }, 'Số có nhiều chữ số hơn thì lớn hơn. Bằng số chữ số thì so từng hàng từ trái sang phải.');
  function a1_lien() { var x = pick([99999, 100000, 1000000, 39999, 250000, 999999, 700000, 48099, 60000, rnd(10001, 899999)]); return buoc('Viết số liền trước và số liền sau của <b>' + S(x) + '</b>:', ['Số liền trước: ' + b(x - 1), 'Số liền sau: ' + b(x + 1)], 'Bớt 1 được số liền trước ' + S(x - 1) + ', thêm 1 được số liền sau ' + S(x + 1) + '.'); }
  function a1_tong() { var c = [0, 0, 0, 0, 0].map(function () { return rnd(1, 9); }); c[rnd(1, 3)] = 0; var L = c.map(function (x, i) { return x * Math.pow(10, 4 - i); }).filter(function (x) { return x; }), g = tong(L), o = lay(mang(0, 3), 2); return buoc('Viết thành tổng giá trị các chữ số:', [S(g) + ' = ' + L.map(function (x, i) { return o.indexOf(i) < 0 ? S(x) : b(x); }).join(' + ')], S(g) + ' = ' + L.map(S).join(' + ') + '.'); }
  function a1_tron() { var h = pick([[100, 'trăm'], [1000, 'nghìn'], [10000, 'chục nghìn']]), x, r, c; do { x = rnd(20000, 980000); } while (x % h[0] === 0); r = Math.round(x / h[0]) * h[0]; c = Math.floor(x / (h[0] / 10)) % 10; return so('Làm tròn số <b>' + S(x) + '</b> đến hàng <b>' + h[1] + '</b>:', r, '', 'Chữ số ngay bên phải hàng ' + h[1] + ' là ' + c + (c < 5 ? ', bé hơn 5 nên giữ nguyên chữ số hàng ' : ', từ 5 trở lên nên thêm 1 vào hàng ') + h[1] + ': <b>' + S(r) + '</b>.'); }
  function a1_ds() { var m = soKhac(6), s = String(m), P = lay(mang(0, 5).filter(function (i) { return s[i] !== '0'; }), 4), k = rnd(1, 3), sua = [], I = P.map(function (i, j) { var g = +s[i] * Math.pow(10, 5 - i); if (j < k) return ['Chữ số ' + s[i] + ' có giá trị ' + S(g), 0]; sua.push('chữ số ' + s[i] + ' có giá trị ' + S(g)); return ['Chữ số ' + s[i] + ' có giá trị ' + S(i < 5 && Math.random() < 0.5 ? g / 10 : g * 10), 1]; }); return nhom('Trong số <b>' + S(m) + '</b>, thẻ nào đúng, thẻ nào sai?', ['Đúng', 'Sai'], I, 'Sửa lại cho đúng: ' + sua.join('; ') + '.'); }
  function a1_day() { var k = pick([[1000, 'nghìn'], [10000, 'chục nghìn'], [100000, 'trăm nghìn']]), a = rnd(2, 40) * k[0], L = mang(0, 4).map(function (i) { return a + i * k[0]; }), o = lay([1, 2, 3, 4], 2); return buoc('Viết số còn thiếu trong dãy số tròn ' + k[1] + ':', [L.map(function (x, i) { return o.indexOf(i) < 0 ? S(x) : b(x); }).join('; ')], 'Mỗi số hơn số đứng ngay trước ' + S(k[0]) + ' đơn vị: ' + L.map(S).join('; ') + '.'); }
  T2[1] = [a1_viet, a1_doc, a1_ss, a1_lien, a1_tong, a1_tron, a1_ds, a1_day];

  /* Bài 2. Ôn tập các phép tính với số tự nhiên */
  function a2_tim() {
    var a = rnd(120, 4800), c = rnd(110, 3900), k = rnd(3, 25), m = rnd(12, 240), K = pick([
      [HOI + ' + ' + S(c) + ' = ' + S(a + c), a, S(a + c) + ' − ' + S(c), 'Tìm số hạng chưa biết thì lấy tổng trừ đi số hạng kia'], [HOI + ' − ' + S(c) + ' = ' + S(a), a + c, S(a) + ' + ' + S(c), 'Tìm số bị trừ thì lấy hiệu cộng với số trừ'],
      [S(a + c) + ' − ' + HOI + ' = ' + S(a), c, S(a + c) + ' − ' + S(a), 'Tìm số trừ thì lấy số bị trừ trừ đi hiệu'], [HOI + ' × ' + k + ' = ' + S(m * k), m, S(m * k) + ' : ' + k, 'Tìm thừa số chưa biết thì lấy tích chia cho thừa số kia'],
      [HOI + ' : ' + k + ' = ' + S(m), m * k, S(m) + ' × ' + k, 'Tìm số bị chia thì lấy thương nhân với số chia'], [S(m * k) + ' : ' + HOI + ' = ' + S(m), k, S(m * k) + ' : ' + S(m), 'Tìm số chia thì lấy số bị chia chia cho thương']]);
    return so('Tìm số thích hợp: <b>' + K[0] + '</b>', K[1], '', K[3] + ': ' + K[2] + ' = <b>' + S(K[1]) + '</b>.');
  }
  function a2_bt() {
    var a = rnd(12, 90) * 10, c = rnd(12, 60), k = rnd(3, 9), K = pick([
      [a + ' + ' + c + ' × ' + k, a + ' + ' + b(c * k), a + c * k, 'Có phép cộng và phép nhân thì nhân trước'], ['(' + a + ' + ' + c + ') × ' + k, b(a + c) + ' × ' + k, (a + c) * k, 'Có dấu ngoặc thì tính trong ngoặc trước'],
      [a + ' × ' + k + ' − ' + c, b(a * k) + ' − ' + c, a * k - c, 'Có phép nhân và phép trừ thì nhân trước'], [c * k + ' : ' + k + ' + ' + a, b(c) + ' + ' + a, c + a, 'Có phép chia và phép cộng thì chia trước']]);
    return buoc('Tính giá trị của biểu thức:', [K[0] + ' = ' + K[1], '= ' + b(K[2])], K[3] + '. Kết quả là ' + S(K[2]) + '.');
  }
  var a2_nham = dong('Tính nhẩm:', function () { var a = rnd(2, 9), c = rnd(2, 9), t = rnd(0, 4), K = [[S(a * 1000) + ' × ' + c, a * c * 1000], [S(a * c * 1000) + ' : ' + c, a * 1000], [S(a * 1000) + ' + ' + S(c * 1000), (a + c) * 1000], ['25 × ' + 4 * a, 100 * a], [S((a * 10 + c) * 100) + ' : 100', a * 10 + c]][t]; return [K[0] + ' = ' + b(K[1]), K[0] + ' = ' + S(K[1])]; }, 3);
  function a2_tt() {
    var t = rnd(0, 2), m = rnd(13, 97), P = pick([[25, 4], [125, 8], [5, 20], [50, 2]]), p = rnd(11, 89), a = rnd(11, 88) * 10 + rnd(1, 9);
    if (t === 0) return buoc('Tính bằng cách thuận tiện:', [P[0] + ' × ' + m + ' × ' + P[1] + ' = (' + P[0] + ' × ' + b(P[1]) + ') × ' + m, '= ' + b(P[0] * P[1]) + ' × ' + m + ' = ' + b(P[0] * P[1] * m)], 'Nhân ' + P[0] + ' với ' + P[1] + ' trước vì được số tròn: ' + S(P[0] * P[1]) + ' × ' + m + ' = ' + S(P[0] * P[1] * m) + '.');
    if (t === 1) return buoc('Tính bằng cách thuận tiện:', [m + ' × ' + p + ' + ' + m + ' × ' + (100 - p) + ' = ' + m + ' × (' + p + ' + ' + b(100 - p) + ')', '= ' + m + ' × ' + b(100) + ' = ' + b(m * 100)], 'Hai tích có chung thừa số ' + m + ' nên cộng hai thừa số còn lại trước: ' + p + ' + ' + (100 - p) + ' = 100. Kết quả là ' + S(m * 100) + '.');
    return buoc('Tính bằng cách thuận tiện:', [a + ' + ' + m + ' + ' + (1000 - a) + ' = (' + a + ' + ' + b(1000 - a) + ') + ' + m, '= ' + b(1000) + ' + ' + m + ' = ' + b(1000 + m)], 'Cộng ' + a + ' với ' + (1000 - a) + ' trước vì được số tròn nghìn. Kết quả là ' + S(1000 + m) + '.');
  }
  function a2_tbc() { var k = rnd(2, 4), t = rnd(20, 150), L = [], s; do { L = mang(1, k - 1).map(function () { return t + rnd(-15, 15); }); s = t * k - tong(L); } while (s < 3 || Math.abs(s - t) > 25 || uniq(L.concat(s)).length < k); L = shuffle(L.concat(s)); return so('Tính <b>trung bình cộng</b> của ' + L.slice(0, -1).join(', ') + ' và ' + L[k - 1] + '.', t, '', '(' + L.join(' + ') + ') : ' + k + ' = ' + S(t * k) + ' : ' + k + ' = <b>' + t + '</b>.'); }
  function a2_du() { var k = rnd(12, 25), q = rnd(15, 99), r = rnd(1, k - 1), x = k * q + r; return buoc('Đặt tính ra nháp rồi viết thương và số dư:', [S(x) + ' : ' + k + ' = ' + b(q) + ' (dư ' + b(r) + ')'], 'Thử lại: ' + q + ' × ' + k + ' + ' + r + ' = ' + S(x) + '. Số dư ' + r + ' bé hơn số chia ' + k + '.'); }
  var a2_ds = dsKQ('Tính ra nháp. Phép tính nào đúng, phép nào sai?', function () { var a = rnd(120, 890), c = rnd(110, 480), k = rnd(3, 9), m = rnd(12, 60), t = rnd(0, 3), K = [[a + ' + ' + c, a + c], [a + c + ' − ' + c, a], [m + ' × ' + k, m * k], [m * k + ' : ' + k, m]][t]; return [K[0].replace(/\d{4,}/g, function (x) { return S(+x); }), S(K[1]), gan10(K[1]).map(S)]; });
  var a2_bai = baiMot([
    function () { var a = rnd(150, 480), c = rnd(20, 140); return ['Buổi sáng một cửa hàng bán được ' + a + ' kg gạo, buổi chiều bán được nhiều hơn buổi sáng ' + c + ' kg. Buổi chiều cửa hàng bán được bao nhiêu ki-lô-gam gạo?', a + ' + ' + c, a + c, 'kg']; },
    function () { var k = rnd(12, 24), m = rnd(30, 36); return ['Một trường tiểu học có ' + k + ' lớp, mỗi lớp có ' + m + ' học sinh. Trường có bao nhiêu học sinh?', m + ' × ' + k, k * m, 'học sinh']; },
    function () { var k = pick([15, 20, 24, 25, 30]), m = rnd(12, 48); return ['Xếp ' + S(k * m) + ' quyển vở vào các thùng, mỗi thùng ' + k + ' quyển. Cần bao nhiêu thùng?', S(k * m) + ' : ' + k, m, 'thùng']; },
    function () { var a = rnd(900, 2400), c = rnd(150, 860); return ['Một bể chứa ' + S(a) + ' lít nước. Đã dùng hết ' + c + ' lít. Trong bể còn bao nhiêu lít nước?', S(a) + ' − ' + c, a - c, 'lít']; },
    function () { var a = rnd(180, 420), c = rnd(45, 150); return ['Quãng đường từ quê bác An ra thành phố dài ' + a + ' km. Bác đã đi được ' + c + ' km. Bác còn phải đi bao nhiêu ki-lô-mét?', a + ' − ' + c, a - c, 'km']; },
    function () { var k = rnd(18, 45); return ['Mỗi tháng nhà bạn Lan dùng hết ' + k + ' kg gạo. Một năm nhà bạn Lan dùng hết bao nhiêu ki-lô-gam gạo?', k + ' × 12', k * 12, 'kg']; }]);
  T2[2] = [a2_tim, a2_bt, a2_nham, a2_tt, a2_tbc, a2_du, a2_ds, a2_bai];

  /* Bài 3. Ôn tập phân số */
  function oPS(a, d) { var m = d > 6 ? d / 2 : d, R = [], i; for (i = 0; i < d; i++) { if (i % m === 0) R.push(''); R[R.length - 1] += i < a ? 'x' : '.'; } return V('o', R.join('/')); }
  function a3_hinh() { var x = ptg([3, 4, 5, 6, 8, 10, 12]); return buoc('Hình được chia thành các phần bằng nhau. Viết phân số chỉ phần đã tô màu:', ['Đã tô màu ' + op(x[0], x[1]) + ' hình'], 'Mẫu số là số phần bằng nhau: ' + x[1] + '. Tử số là số phần đã tô màu: ' + x[0] + '.', { v: oPS(x[0], x[1]), k: x.join() }); }
  function a3_rut() { var x = ptg([3, 4, 5, 6, 7, 8, 9]), k = rnd(2, 9); return buoc('Rút gọn phân số (chia cả tử số và mẫu số cho ' + k + '):', [ps(x[0] * k, x[1] * k) + ' = ' + FR(x[0] * k + ' : ' + k, x[1] * k + ' : ' + k) + ' = ' + op(x[0], x[1])], x[0] * k + ' : ' + k + ' = ' + x[0] + '; ' + x[1] * k + ' : ' + k + ' = ' + x[1] + '. Phân số tối giản là ' + ps(x[0], x[1]) + '.'); }
  function capMS() { var L = pick([[2, 3], [2, 5], [3, 4], [3, 5], [2, 4], [2, 6], [3, 6], [3, 9], [4, 8], [5, 10], [4, 5], [2, 8], [4, 12], [3, 12], [5, 15], [2, 7]]); if (Math.random() < 0.5) L = [L[1], L[0]]; var a, c; do { a = rnd(1, L[0] - 1); } while (gcd(a, L[0]) > 1); do { c = rnd(1, L[1] - 1); } while (gcd(c, L[1]) > 1); return [a, L[0], c, L[1], lcm(L[0], L[1])]; }
  function a3_qd() { var x = capMS(), M = x[4]; return buoc('Quy đồng mẫu số hai phân số ' + ps(x[0], x[1]) + ' và ' + ps(x[2], x[3]) + ' (mẫu số chung là ' + M + '):', [ps(x[0], x[1]) + ' = ' + ot(x[0] * M / x[1], M) + ' ; &nbsp; ' + ps(x[2], x[3]) + ' = ' + ot(x[2] * M / x[3], M)], M + ' : ' + x[1] + ' = ' + M / x[1] + ' nên nhân tử số ' + x[0] + ' với ' + M / x[1] + '. ' + M + ' : ' + x[3] + ' = ' + M / x[3] + ' nên nhân tử số ' + x[2] + ' với ' + M / x[3] + '.'); }
  function a3_so1() { var I = [], d = lay(mang(3, 15), 5); [0, 0, 1, 2, 2].forEach(function (g, i) { I.push([tt(g === 0 ? rnd(1, d[i] - 1) : g === 1 ? d[i] : d[i] + rnd(1, 6), d[i]), g]); }); return nhom('So sánh mỗi phân số với 1:', ['Bé hơn 1', 'Bằng 1', 'Lớn hơn 1'], I, 'Tử số bé hơn mẫu số thì phân số bé hơn 1, tử số bằng mẫu số thì bằng 1, tử số lớn hơn mẫu số thì lớn hơn 1.'); }
  function a3_tg() { var D1 = layK(function () { var x = ptg([4, 5, 6, 7, 8, 9, 10, 11, 12, 15]); return [tt(x[0], x[1])]; }, 2), S1 = layK(function () { var x = ptg([2, 3, 4, 5]), k = rnd(2, 5); return [tt(x[0] * k, x[1] * k)]; }, 2); return nhieu('Phân số nào <b>tối giản</b>?', D1.map(String), S1.map(String), 'Phân số tối giản không rút gọn được nữa: ' + D1.join(', ') + '. Còn ' + S1.join(', ') + ' vẫn rút gọn được.'); }
  function a3_xep() { var t = rnd(0, 1), k = rnd(5, 12), L = lay(mang(2, 15).filter(function (x) { return x !== k; }), 4).sort(function (x, y) { return t ? y - x : x - y; }).map(function (x) { return t ? tt(k, x) : tt(x, k); }); return xep('Xếp các phân số theo thứ tự <b>từ bé đến lớn</b>:', L, (t ? 'Cùng tử số thì mẫu số càng lớn, phân số càng bé: ' : 'Cùng mẫu số thì tử số càng lớn, phân số càng lớn: ') + L.join(' < ') + '.'); }
  function a3_noi() { var L = layK(function () { var x = ptg([2, 3, 4, 5, 6, 7]), k = rnd(2, 6); return [tt(x[0], x[1]), tt(x[0] * k, x[1] * k)]; }, 4, function (x, y) { return x[1] === y[1]; }); return noi('Nối hai phân số bằng nhau:', L, L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.', { big: true }); }
  var a3_ss = ba3(function () { var d = rnd(4, 15), a = rnd(1, 17), c = rnd(1, 17), t = rnd(0, 2); return t === 0 ? [ps(a, d), ps(c, d), a, c] : t === 1 ? [ps(d, a + 1), ps(d, c + 1), -a, -c] : [ps(a, d), '1', a, d]; }, 'Cùng mẫu số thì so tử số; cùng tử số thì phân số có mẫu số lớn hơn là phân số bé hơn.');
  T2[3] = [a3_hinh, a3_rut, a3_qd, a3_so1, a3_tg, a3_xep, a3_noi, a3_ss];

  /* Bài 5, 6. Các phép tính với phân số */
  function ngTo2(k) { var x, y; do { x = ptg([2, 3, 4, 5, 6, 7, 8, 9]); y = ptg([2, 3, 4, 5, 6, 7, 8, 9]); } while (gcd(x[0] * y[k ? 1 : 0], x[1] * y[k ? 0 : 1]) > 1 || x[1] * y[1] > 63); return [x, y]; }   /* tích (k: thương) đã tối giản */
  var a5_cung = dong('Tính:', function () { var d = rnd(5, 17), a = rnd(2, d - 1), c = rnd(1, d - 1), t = c < a && Math.random() < 0.5, r = t ? a - c : a + c, v = ps(a, d) + (t ? ' − ' : ' + ') + ps(c, d) + ' = '; return [v + ot(r, d), v + ps(r, d)]; }, 2, 'Cùng mẫu số thì cộng hoặc trừ hai tử số, giữ nguyên mẫu số.');
  function a5_nhan() { var x = ngTo2(0), p = x[0], q = x[1]; return buoc('Tính:', [ps(p[0], p[1]) + ' × ' + ps(q[0], q[1]) + ' = ' + FR(p[0] + ' × ' + b(q[0]), p[1] + ' × ' + b(q[1])) + ' = ' + op(p[0] * q[0], p[1] * q[1])], 'Lấy tử số nhân với tử số, mẫu số nhân với mẫu số: ' + ps(p[0] * q[0], p[1] * q[1]) + '.'); }
  function a5_chia() { var x = ngTo2(1), p = x[0], q = x[1]; return buoc('Tính:', [ps(p[0], p[1]) + ' : ' + ps(q[0], q[1]) + ' = ' + ps(p[0], p[1]) + ' × ' + op(q[1], q[0]), '= ' + op(p[0] * q[1], p[1] * q[0])], 'Muốn chia cho một phân số, lấy phân số thứ nhất nhân với phân số thứ hai đảo ngược: ' + ps(p[0], p[1]) + ' × ' + ps(q[1], q[0]) + ' = ' + ps(p[0] * q[1], p[1] * q[0]) + '.'); }
  var a5_stn = dong('Viết số thích hợp:', function () { var x = ptg([3, 4, 5, 6, 7, 8, 9]), k = rnd(2, 5), a = x[0], d = x[1], K = pick([[k + ' × ' + ps(a, d), ot(k * a, d), ps(k * a, d)], ['1 − ' + ps(a, d), ot(d - a, d), ps(d - a, d)], [k + ' + ' + ps(a, d), ot(k * d + a, d), ps(k * d + a, d)], [ps(a, d) + ' : ' + k, om(a, d * k), ps(a, d * k)]]); return [K[0] + ' = ' + K[1], K[0] + ' = ' + K[2]]; }, 3, 'Viết số tự nhiên thành phân số có mẫu số là 1 rồi tính.');
  function a5_cua() { var x = ptg([2, 3, 4, 5, 6, 8]), m = x[1] * rnd(3, 15), u = pick(['kg', 'm', 'lít', 'km', 'phút']); return so('Tính: ' + ps(x[0], x[1]) + ' của ' + m + ' ' + u, m / x[1] * x[0], u, m + ' × ' + ps(x[0], x[1]) + ' = <b>' + m / x[1] * x[0] + ' ' + u + '</b>.'); }
  function dsPS(kieu) { return dsKQ('Phép tính nào đúng, phép nào sai?', function () {
    var t = pick(kieu), x, y, p, q; if (t === 2) { x = capMS(); p = x[0] * x[4] / x[1] + x[2] * x[4] / x[3]; return [tt(x[0], x[1]) + ' + ' + tt(x[2], x[3]), tt.apply(null, rg(p, x[4])), [tt(x[0] + x[2], x[1] + x[3])]]; }
    if (t === 3) { x = capMS(); p = x[0] * x[4] / x[1] - x[2] * x[4] / x[3]; if (p <= 0 || x[0] <= x[2] || x[1] <= x[3] || p * (x[1] - x[3]) === (x[0] - x[2]) * x[4]) return null; return [tt(x[0], x[1]) + ' − ' + tt(x[2], x[3]), tt.apply(null, rg(p, x[4])), [tt(x[0] - x[2], x[1] - x[3])]]; }
    y = ngTo2(t); p = y[0]; q = y[1]; return t === 0 ? [tt(p[0], p[1]) + ' × ' + tt(q[0], q[1]), tt(p[0] * q[0], p[1] * q[1]), [tt(p[0] + q[0], p[1] + q[1]), tt(p[0] * q[1], p[1] * q[0])]] : [tt(p[0], p[1]) + ' : ' + tt(q[0], q[1]), tt(p[0] * q[1], p[1] * q[0]), [tt(p[0] * q[0], p[1] * q[1]), tt(p[1] * q[0], p[0] * q[1])]]; }); }
  var a5_ds = dsPS([0, 1, 2]), a6_ds = dsPS([2, 2, 3]);
  function phanCua(L) { var x = ptg([2, 3, 4, 5, 6]), m = x[1] * rnd(Math.ceil(24 / x[1]), Math.floor(48 / x[1])), K = pick(L); return [K[0].replace('%m', m).replace('%p', ps(x[0], x[1])), m + ' × ' + ps(x[0], x[1]), m / x[1] * x[0], K[1]]; }
  var a5_bai = baiMot([
    function () { return phanCua([['Một tấm vải dài %m m. Cô thợ may đã dùng %p tấm vải. Cô đã dùng bao nhiêu mét vải?', 'm'], ['Một bao gạo nặng %m kg. Đã bán %p bao gạo. Đã bán bao nhiêu ki-lô-gam gạo?', 'kg'], ['Quyển sách có %m trang. An đã đọc %p quyển sách. An đã đọc bao nhiêu trang?', 'trang']]); },
    function () { return phanCua([['Lớp 5A có %m học sinh, trong đó %p là học sinh nữ. Lớp 5A có bao nhiêu học sinh nữ?', 'học sinh'], ['Trong vườn có %m cây ăn quả, %p số cây là cây cam. Có bao nhiêu cây cam?', 'cây'], ['Một đội có %m người, %p số người là nữ. Đội đó có bao nhiêu nữ?', 'người']]); },
    function () { var x = ptg([2, 3, 4, 5, 8]), k = x[1] * rnd(2, 6), K = pick([['Mỗi túi đường nặng %p kg. %m túi như thế nặng bao nhiêu ki-lô-gam?', 'kg'], ['Mỗi chai có %p lít nước. %m chai như thế có bao nhiêu lít nước?', 'lít'], ['May một cái khăn hết %p m vải. May %m cái khăn như thế hết bao nhiêu mét vải?', 'm']]); return [K[0].replace('%m', k).replace('%p', ps(x[0], x[1])), ps(x[0], x[1]) + ' × ' + k, x[0] * k / x[1], K[1]]; }]);
  T2[5] = [a5_cung, a5_nhan, a5_chia, a5_stn, a5_cua, a5_ds, a5_bai];
  function a6_hai(p) { return function () { var x; do { x = capMS(); } while (p === '−' && x[0] / x[1] <= x[2] / x[3]); var M = x[4], a = x[0] * M / x[1], c = x[2] * M / x[3], r = p === '+' ? a + c : a - c; return buoc('Quy đồng mẫu số rồi tính:', [ps(x[0], x[1]) + ' ' + p + ' ' + ps(x[2], x[3]) + ' = ' + ot(a, M) + ' ' + p + ' ' + ot(c, M) + ' = ' + ot(r, M)], 'Mẫu số chung là ' + M + ': ' + ps(x[0], x[1]) + ' = ' + ps(a, M) + ', ' + ps(x[2], x[3]) + ' = ' + ps(c, M) + '. ' + a + ' ' + p + ' ' + c + ' = ' + r + '.'); }; }
  function a6_msc() { var x = capMS(), M = x[4], S1 = lay([x[1] + x[3], M + 1, M + 2, x[1] * 2 + x[3], M - 1].filter(function (y) { return y > 2 && (y % x[1] || y % x[3]); }), 2); if (uniq(S1).length < 2) return a6_msc(); return nhieu('Số nào có thể chọn làm <b>mẫu số chung</b> của ' + ps(x[0], x[1]) + ' và ' + ps(x[2], x[3]) + '?', [S(M), S(M * 2)], S1.map(S), 'Mẫu số chung phải chia hết cho cả ' + x[1] + ' và ' + x[3] + ': ' + M + ', ' + 2 * M + '. Nên chọn số bé nhất là ' + M + '.'); }
  var a6_stn = dong('Viết số thích hợp:', function () { var x = ptg([2, 3, 4, 5, 6, 7, 8]), k = rnd(1, 4), t = Math.random() < 0.5, r = t ? k * x[1] + x[0] : k * x[1] - x[0], v = k + (t ? ' + ' : ' − ') + ps(x[0], x[1]) + ' = '; return [v + ot(k * x[1], x[1]) + (t ? ' + ' : ' − ') + ps(x[0], x[1]) + ' = ' + ot(r, x[1]), v + ps(r, x[1])]; }, 2, 'Viết số tự nhiên thành phân số có cùng mẫu số với phân số kia.');
  var a6_noi = noiKQ('Nối phép tính với kết quả đúng:', function () { var x = capMS(), t = x[0] / x[1] > x[2] / x[3] && Math.random() < 0.5, p = x[0] * x[4] / x[1] + (t ? -1 : 1) * x[2] * x[4] / x[3]; return [tt(x[0], x[1]) + (t ? ' − ' : ' + ') + tt(x[2], x[3]), tt.apply(null, rg(p, x[4]))]; });
  function a6_bai() {
    var K = pick([['Ngày thứ nhất đội công nhân sửa được %a quãng đường, ngày thứ hai sửa được %c quãng đường. Cả hai ngày đội sửa được bao nhiêu phần quãng đường?', '+', 'quãng đường'], ['Buổi sáng Lan đọc được %a quyển truyện, buổi chiều đọc được %c quyển truyện. Cả ngày Lan đọc được bao nhiêu phần quyển truyện?', '+', 'quyển truyện'], ['Một chai có %a lít sữa. Bình đã uống %c lít. Trong chai còn bao nhiêu lít sữa?', '−', 'lít'], ['Một sợi dây dài %a m. Cắt đi %c m thì còn lại bao nhiêu mét?', '−', 'm']]), x, z = 0;
    do { x = capMS(); } while (z++ < 300 && (K[1] === '+' ? x[0] / x[1] + x[2] / x[3] > 1 : x[0] / x[1] <= x[2] / x[3])); var M = x[4], a = x[0] * M / x[1], c = x[2] * M / x[3], r = K[1] === '+' ? a + c : a - c;
    return buoc(K[0].replace('%a', ps(x[0], x[1])).replace('%c', ps(x[2], x[3])), [ps(x[0], x[1]) + ' ' + K[1] + ' ' + ps(x[2], x[3]) + ' = ' + ot(a, M) + ' ' + K[1] + ' ' + ot(c, M) + ' = ' + ot(r, M) + ' (' + K[2] + ')'], 'Quy đồng mẫu số thành ' + M + ' rồi ' + (K[1] === '+' ? 'cộng' : 'trừ') + ': ' + ps(r, M) + ' (' + K[2] + ').');
  }
  T2[6] = [a6_hai('+'), a6_hai('−'), a6_msc, a6_stn, a6_ds, a6_noi, a6_bai];

  /* Bài 7. Hỗn số */
  function hs7(k, x) { return hs(k, x[0], x[1]); }
  function a7_hinh() { var k = rnd(1, 3), x = ptg([2, 3, 4, 5, 6, 8]); return buoc('Mỗi hình được chia thành ' + x[1] + ' phần bằng nhau. Viết hỗn số chỉ số hình đã tô màu:', [b(k) + ' ' + op(x[0], x[1])], 'Có ' + k + ' hình tô màu cả và ' + ps(x[0], x[1]) + ' hình nữa: ' + hs7(k, x) + '.', { v: '<div style="display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center">' + mang(1, k).map(function () { return oPS(x[1], x[1]); }).join('') + oPS(x[0], x[1]) + '</div>', k: k + '_' + x.join() }); }
  function a7_doc() { var k = rnd(1, 25), x = ptg([2, 3, 4, 5, 6, 7, 8, 9, 10]); return buoc('Hỗn số <b>' + hs7(k, x) + '</b> gồm những phần nào?', ['Phần nguyên: ' + b(k), 'Phần phân số: ' + op(x[0], x[1])], 'Phần nguyên viết trước, phần phân số viết sau và bé hơn 1.'); }
  function a7_ra() { var k = rnd(1, 9), x = ptg([2, 3, 4, 5, 6, 7, 8, 9]), m = k * x[1] + x[0]; return buoc('Viết phân số ' + ps(m, x[1]) + ' thành hỗn số:', [m + ' : ' + x[1] + ' = ' + b(k) + ' (dư ' + b(x[0]) + ')', 'Vậy ' + ps(m, x[1]) + ' = ' + b(k) + ' ' + ot(x[0], x[1])], 'Thương là phần nguyên, số dư là tử số, mẫu số giữ nguyên: ' + ps(m, x[1]) + ' = ' + hs7(k, x) + '.'); }
  function a7_ve() { var k = rnd(1, 9), x = ptg([2, 3, 4, 5, 6, 7, 8, 9]), m = k * x[1] + x[0]; return buoc('Viết hỗn số thành phân số:', [hs7(k, x) + ' = ' + FR(k + ' × ' + b(x[1]) + ' + ' + b(x[0]), S(x[1])) + ' = ' + ot(m, x[1])], 'Lấy phần nguyên nhân với mẫu số rồi cộng với tử số, giữ nguyên mẫu số: ' + k + ' × ' + x[1] + ' + ' + x[0] + ' = ' + m + '.'); }
  function a7_giua() { var L = lay(mang(1, 20), 2); return buoc('Mỗi hỗn số ở giữa hai số tự nhiên liên tiếp nào?', L.map(function (k) { return b(k) + ' &lt; ' + hs7(k, ptg([2, 3, 4, 5, 6, 7, 8])) + ' &lt; ' + b(k + 1); }), 'Phần phân số bé hơn 1 nên hỗn số lớn hơn phần nguyên và bé hơn số tự nhiên liền sau.'); }
  var a7_ss = ba3(function () { var d = pick([4, 5, 6, 7, 8, 9]), k = rnd(1, 9), a = rnd(1, d - 1), c = rnd(1, d - 1), t = rnd(0, 2), h = k + pick([1, -1]); return t === 0 ? [hs7(k, [a, d]), hs7(k, [c, d]), k + a / d, k + c / d] : t === 1 && h ? [hs7(k, [a, d]), hs7(h, [c, d]), k + a / d, h + c / d] : [hs7(k, [a, d]), ps(k * d + a, d), 1, 1]; }, 'So phần nguyên trước, phần nguyên bằng nhau thì so phần phân số.');
  var a7_noi = noiKQ('Nối hỗn số với phân số bằng nó:', function () { var k = rnd(1, 4), x = ptg([2, 3, 4, 5]); return [k + ' ' + tt(x[0], x[1]), tt(k * x[1] + x[0], x[1])]; });
  var a7_ds = dsKQ('Đổi hỗn số ra phân số: thẻ nào đúng, thẻ nào sai?', function () { var k = rnd(1, 6), x = ptg([2, 3, 4, 5, 6, 7, 8]); return [k + ' ' + tt(x[0], x[1]), tt(k * x[1] + x[0], x[1]), [tt(k * x[0] + x[1], x[1]), tt(k + x[0], x[1]), tt(k * x[1], x[1])]]; });
  T2[7] = [a7_hinh, a7_doc, a7_ra, a7_ve, a7_giua, a7_ss, a7_noi, a7_ds];

  /* Bài 10. Khái niệm số thập phân */
  var HTP = [[10, 'phần mười'], [100, 'phần trăm'], [1000, 'phần nghìn']];
  function doc32(s) { var x = s.split(','), t = x[1], z = /^0*/.exec(t)[0].length, r = +t; return docSo(+x[0]) + ' phẩy ' + 'không '.repeat(z) + (r ? docSo(r) : '').trim(); }   /* 3,05: ba phẩy không năm; 0,125: không phẩy một trăm hai mươi lăm */
  function a10_o() { var m = rnd(3, 97); return bd('Hình vuông được chia thành 100 ô bằng nhau. Viết số thập phân chỉ phần đã tô màu:', ['Đã tô màu ' + ps(m, 100) + ' hình vuông = ' + b(m / 100) + ' hình vuông'], 'Có ' + m + ' ô đã tô màu trong 100 ô: ' + ps(m, 100) + ' = ' + n(m / 100) + '.', { v: o100(m), k: m }); }
  function a10_doc() { var a = rnd(0, 20), c = rnd(1, 9), d = rnd(1, 9), L = lay([a + ',' + c, a + ',0' + c, a + ',' + c + d, a + ',0' + c + d, a + ',00' + c, a + ',' + c + '0' + d], 4); return noi('Nối số thập phân với cách đọc:', L.map(function (x) { return [x, doc32(x)]; }), 'Đọc phần nguyên, đọc “phẩy”, rồi đọc phần thập phân. Có chữ số 0 đứng đầu phần thập phân thì đọc là “không”.'); }
  function a10_do() { var K = pick([['dm', 10], ['cm', 100], ['mm', 1000]]), v = rnd(1, K[1] === 10 ? 9 : K[1] === 100 ? 99 : 999); return bd('Viết số đo dưới dạng phân số thập phân rồi dưới dạng số thập phân:', [v + ' ' + K[0] + ' = ' + ot(v, K[1]) + ' m = ' + b(v / K[1]) + ' m'], '1 ' + K[0] + ' = ' + ps(1, K[1]) + ' m nên ' + v + ' ' + K[0] + ' = ' + ps(v, K[1]) + ' m = ' + n(v / K[1]) + ' m.'); }
  function a10_phan() { var a = rnd(0, 120), k = rnd(1, 3), t; do { t = String(rnd(1, Math.pow(10, k) - 1)); } while (t.length < k || t % 10 === 0); return buoc('Số thập phân gồm hai phần: phần nguyên và phần thập phân. Viết số thích hợp với số <b>' + a + ',' + t + '</b>:', ['Phần nguyên là ' + b(a), 'Phần thập phân là ' + b(+t)], 'Phần nguyên đứng bên trái dấu phẩy: ' + a + '. Phần thập phân đứng bên phải dấu phẩy: ' + t + '.'); }
  function a10_hang() { var c = lay(mang(1, 9), 5), s = '' + c[0] + c[1] + ',' + c[2] + c[3] + c[4]; return noi('Số <b>' + s + '</b>: nối mỗi chữ số với hàng của nó.', lay([[c[0], 'hàng chục'], [c[1], 'hàng đơn vị'], [c[2], 'hàng phần mười'], [c[3], 'hàng phần trăm'], [c[4], 'hàng phần nghìn']], 4).map(function (x) { return [S(x[0]), x[1]]; }), 'Bên trái dấu phẩy là hàng đơn vị rồi hàng chục. Bên phải dấu phẩy lần lượt là hàng phần mười, phần trăm, phần nghìn.'); }
  function a10_tia() { var k = rnd(0, 9), o = lay(mang(1, 9), 2).sort(function (x, y) { return x - y; }); return bd('Mỗi đoạn nhỏ dài 0,1. Viết số thập phân ở mỗi điểm:', ['Điểm A: ' + b(k + o[0] / 10), 'Điểm B: ' + b(k + o[1] / 10)], 'Từ ' + k + ' đến điểm A có ' + o[0] + ' đoạn nên là ' + n(r2(k + o[0] / 10)) + '; đến điểm B có ' + o[1] + ' đoạn nên là ' + n(r2(k + o[1] / 10)) + '.', { v: V('ts', k, k + 1, 0.1, k + ',' + (k + 1), 'A:' + r2(k + o[0] / 10) + ',B:' + r2(k + o[1] / 10)), k: k + '_' + o.join() }); }
  function a10_noi() { var a = rnd(1, 9), c = rnd(1, 9), L = lay([[a, 10], [a, 100], [a, 1000], [a * 10 + c, 10], [a * 10 + c, 100], [a * 10 + c, 1000]], 4); return noi('Nối phân số thập phân với số thập phân bằng nó:', L.map(function (x) { return [tt(x[0], x[1]), n(x[0] / x[1])]; }), 'Mẫu số có mấy chữ số 0 thì phần thập phân có bấy nhiêu chữ số.', { big: true }); }
  function a10_viet() { var a = rnd(0, 40), c = lay(mang(0, 2), 2).sort(), p = c.map(function () { return rnd(1, 9); }), x = r2(a + p[0] / HTP[c[0]][0] + p[1] / HTP[c[1]][0]); return sd('Viết số thập phân gồm: <b>' + a + ' đơn vị, ' + p[0] + ' ' + HTP[c[0]][1] + ' và ' + p[1] + ' ' + HTP[c[1]][1] + '</b>.', x, '', 'Viết ' + p[0] + ' ở hàng ' + HTP[c[0]][1] + ', ' + p[1] + ' ở hàng ' + HTP[c[1]][1] + ', hàng nào không có thì viết 0: <b>' + n(x) + '</b>.'); }
  T2[10] = [a10_o, a10_doc, a10_do, a10_phan, a10_hang, a10_tia, a10_noi, a10_viet];

  /* Bài 11. So sánh các số thập phân */
  function a11_bang() { var a = rnd(1, 19), c = rnd(1, 9), s = a + ',' + c, D1 = lay([s + '0', s + '00', s + '000'], 2); return nhieu('Số nào <b>bằng ' + s + '</b>?', D1, lay([a + ',0' + c, a + '0,' + c, a + ',' + c + '1', a + ',' + c + '01'], 2), 'Viết thêm chữ số 0 vào bên phải phần thập phân thì được số bằng số đã cho: ' + s + ' = ' + D1.join(' = ') + '.'); }
  var a11_ba = ba3(function () { var a = rnd(1, 40), c = rnd(1, 9), d = rnd(1, 9), t = rnd(0, 4), L = [[a + ',' + c, a + ',' + d], [a + ',' + c, a + ',' + c + '0'], [a + ',' + c, a + ',0' + d], [a + ',' + c + d, (a + pick([1, 2])) + ',' + d], [a + ',' + c, a + ',' + c + d]][t]; if (Math.random() < 0.5) L.reverse(); return [L[0], L[1], +L[0].replace(',', '.'), +L[1].replace(',', '.')]; }, 'So phần nguyên trước, rồi so lần lượt hàng phần mười, hàng phần trăm.');
  function a11_giua() { var a = rnd(2, 40), c = rnd(1, 9), d = rnd(1, 9), e; do { e = rnd(1, 60); } while (e + 1 === a); return buoc('Viết <b>số tự nhiên</b> thích hợp:', [a - 1 + ',' + c + ' &lt; ' + b(a) + ' &lt; ' + a + ',' + d, e + ',' + d + ' &lt; ' + b(e + 1) + ' &lt; ' + (e + 1) + ',' + c], 'Số tự nhiên lớn hơn ' + (a - 1) + ',' + c + ' và bé hơn ' + a + ',' + d + ' là ' + a + '. Tương tự, số còn lại là ' + (e + 1) + '.'); }
  function a11_chu() {
    var a = rnd(0, 30), c = rnd(0, 9), k = rnd(1, 9), t = pick([0, 1, 2, 3, 4, 4, 4, 5]), q = 'Tìm chữ số thích hợp:', x = a + ',' + c, e = k > 1 ? k - 1 : 1;
    if (t === 0) return buoc(q, [x + b(0) + ' &lt; ' + x + '1'], 'Phần nguyên và hàng phần mười bằng nhau nên so hàng phần trăm: chỉ có chữ số 0 bé hơn 1.');
    if (t === 1) return buoc(q, [x + b(0) + k + ' &lt; ' + x + '1' + e], 'Hàng phần trăm phải là 0 thì ' + x + '0' + k + ' mới bé hơn ' + x + '1' + e + '.');
    if (t === 2) return buoc(q, [x + b(9) + ' &gt; ' + x + '8'], 'Phần nguyên và hàng phần mười bằng nhau nên so hàng phần trăm: chỉ có chữ số 9 lớn hơn 8.');
    if (t === 3) { k = rnd(1, 8); e = rnd(k + 1, 9); return buoc(q, [a + ',' + b(9) + k + ' &gt; ' + a + ',8' + e], 'Điền 8 thì ' + a + ',8' + k + ' còn bé hơn ' + a + ',8' + e + ', nên hàng phần mười phải là 9.'); }
    if (t === 5) { c = rnd(1, 9); return buoc(q, [a + ',' + c + ' = ' + a + ',' + c + b(0)], 'Viết thêm chữ số 0 vào tận cùng bên phải phần thập phân thì số không đổi: ' + a + ',' + c + ' = ' + a + ',' + c + '0.'); }
    var d = rnd(1, 7), p = rnd(4, 9), m = rnd(2, p), r = rnd(1, m);
    return buoc(q, [a + ',' + d + p + ' &lt; ' + a + ',' + b(d + 1) + m + ' &lt; ' + a + ',' + (d + 2) + r], 'Điền ' + d + ' thì ' + a + ',' + d + m + ' không lớn hơn ' + a + ',' + d + p + '; điền ' + (d + 2) + ' thì ' + a + ',' + (d + 2) + m + ' không bé hơn ' + a + ',' + (d + 2) + r + '. Chỉ có ' + (d + 1) + ' là đúng.');
  }
  function a11_chay() { var t = rnd(10, 13), T = lay([t + ',5', t + ',05', t + ',45', t + ',15', t + 1 + ',02', t + 1 + ',2', t - 1 + ',98', t - 1 + ',9'], 4), N1 = lay(NM, 4), L = T.map(function (x, i) { return [N1[i] + ': ' + x + ' giây', +x.replace(',', '.')]; }).sort(function (x, y) { return x[1] - y[1]; }); return xep('Thời gian chạy 60 m của bốn bạn. Xếp theo thứ tự <b>về đích từ sớm đến muộn</b>:', L.map(function (x) { return x[0]; }), 'Chạy hết ít thời gian hơn thì về đích sớm hơn: ' + L.map(function (x) { return n(x[1]); }).join(' < ') + '.'); }
  function a11_dem() { var a = rnd(1, 30), k = rnd(2, 6), c = rnd(1, 9), d = rnd(1, 9); return so('Có bao nhiêu <b>số tự nhiên</b> lớn hơn ' + a + ',' + c + ' và bé hơn ' + (a + k) + ',' + d + '?', k, 'số', 'Các số đó là: ' + mang(a + 1, a + k).join(', ') + '. Có <b>' + k + ' số</b>.'); }
  function a11_nhom() { var a = rnd(1, 20), c = rnd(2, 8), s = a + ',' + c, B = lay([a + ',0' + rnd(1, 9), a + ',' + (c - 1) + '9', a - 1 + ',99', a + ',' + rnd(1, c - 1) + '5'], 2), A = lay([a + ',' + c + rnd(1, 9), a + ',' + (c + 1), a + 1 + ',01', a + ',' + c + '01'], 2); return nhom('So sánh mỗi số với <b>' + s + '</b>:', ['Bé hơn ' + s, 'Lớn hơn ' + s], B.map(function (x) { return [x, 0]; }).concat(A.map(function (x) { return [x, 1]; })), 'So phần nguyên trước, rồi đến hàng phần mười, hàng phần trăm. Bé hơn: ' + B.join('; ') + '. Lớn hơn: ' + A.join('; ') + '.'); }
  T2[11] = [a11_bang, a11_ba, a11_giua, a11_chu, a11_chay, a11_dem, a11_nhom];

  /* Bài 12. Viết số đo đại lượng dưới dạng số thập phân */
  var DV12 = [['m', 'cm', 100], ['m', 'dm', 10], ['m', 'mm', 1000], ['km', 'm', 1000], ['tấn', 'kg', 1000], ['tạ', 'kg', 100], ['kg', 'g', 1000], ['yến', 'kg', 10], ['m²', 'dm²', 100], ['dm²', 'cm²', 100], ['lít', 'ml', 1000]];
  function be12(K) { return K[2] === 10 ? rnd(1, 9) : K[2] === 100 ? pick([rnd(1, 9), rnd(11, 99)]) : pick([rnd(2, 9), rnd(11, 95), rnd(105, 995)]); }
  function a12_hai() { var K = pick(DV12), a = rnd(1, 25), c = be12(K), x = a + c / K[2]; return bd('Viết số đo dưới dạng số thập phân:', [a + ' ' + K[0] + ' ' + c + ' ' + K[1] + ' = ' + a + ' ' + ot(c, K[2]) + ' ' + K[0] + ' = ' + b(x) + ' ' + K[0]], c + ' ' + K[1] + ' = ' + ps(c, K[2]) + ' ' + K[0] + '. Phần thập phân phải có ' + (String(K[2]).length - 1) + ' chữ số: ' + n(x) + ' ' + K[0] + (r2(c % 10) ? '' : ' (bỏ chữ số 0 ở tận cùng)') + '.'); }
  function a12_mot() { var K = pick(DV12), v = be12(K), w = K[2] === 1000 ? rnd(1001, 9990) : rnd(K[2] + 1, K[2] * 9); return bd('Viết số thập phân thích hợp:', [v + ' ' + K[1] + ' = ' + ot(v, K[2]) + ' ' + K[0] + ' = ' + b(v / K[2]) + ' ' + K[0], S(w) + ' ' + K[1] + ' = ' + b(w / K[2]) + ' ' + K[0]], '1 ' + K[0] + ' = ' + S(K[2]) + ' ' + K[1] + ' nên lấy số đo chia cho ' + S(K[2]) + ': ' + n(v / K[2]) + ' ' + K[0] + ' và ' + n(w / K[2]) + ' ' + K[0] + '.'); }
  function a12_tach() { var K = pick(DV12), a = rnd(1, 30), c = be12(K); return buoc('Tách số đo thành hai đơn vị:', [n(r2(a + c / K[2])) + ' ' + K[0] + ' = ' + b(a) + ' ' + K[0] + ' ' + b(c) + ' ' + K[1]], 'Phần nguyên là ' + a + ' ' + K[0] + '. Phần thập phân là ' + ps(c, K[2]) + ' ' + K[0] + ' = ' + c + ' ' + K[1] + '.'); }
  function a12_noi() { var K = pick([['m', 'cm'], ['tạ', 'kg'], ['m²', 'dm²'], ['dm²', 'cm²']]), a = rnd(2, 9), c = rnd(1, 9), L = lay([[a, c], [a, c * 10], [a * 10, c], [a, c * 10 + c], [a * 10, c * 10]], 4); return noi('Nối hai số đo bằng nhau:', L.map(function (x) { return [x[0] + ' ' + K[0] + ' ' + x[1] + ' ' + K[1], n(r2(x[0] + x[1] / 100)) + ' ' + K[0]]; }), '1 ' + K[0] + ' = 100 ' + K[1] + ' nên số ' + K[1] + ' chiếm hai chữ số ở phần thập phân, ví dụ ' + a + ' ' + K[0] + ' ' + c + ' ' + K[1] + ' = ' + a + ',0' + c + ' ' + K[0] + '.', { big: true }); }
  var a12_ss = ba3(function () { var K = pick(DV12), a = rnd(1, 12), c = be12(K), x = a + c / K[2], y = pick([x, a + c / (K[2] / 10) / (c >= K[2] / 10 ? 100 : 1), a + 0.5, a + 1]); return [a + ' ' + K[0] + ' ' + c + ' ' + K[1], n(r2(y)) + ' ' + K[0], x, y]; }, 'Đổi số đo bên trái về cùng đơn vị với bên phải rồi so sánh.');
  var a12_ds = dsKQ('Đổi đơn vị: thẻ nào đúng, thẻ nào sai?', function () { var K = pick(DV12.filter(function (x) { return x[2] > 10; })), a = rnd(1, 20), c = rnd(1, 9); return [a + ' ' + K[0] + ' ' + c + ' ' + K[1], n(r2(a + c / K[2])) + ' ' + K[0], [a + ',' + c + ' ' + K[0], n(r2(a + c / K[2] * 10)) + ' ' + K[0]]]; });
  T2[12] = [a12_hai, a12_mot, a12_tach, a12_noi, a12_ss, a12_ds];

  /* Bài 13. Làm tròn số thập phân */
  function tron(x, k) { var p = Math.pow(10, k); return r2(Math.round(r2(x * p)) / p); }
  var HT13 = [['hàng đơn vị', 'hàng phần mười', 0], ['hàng phần mười', 'hàng phần trăm', 1], ['hàng phần trăm', 'hàng phần nghìn', 2]];
  function a13_buoc() { var K = pick(HT13), x = tpk(1, 60, K[2] + 1), c = Math.round(x * Math.pow(10, K[2] + 1)) % 10; return bd('Làm tròn số <b>' + n(x) + '</b> đến ' + K[0] + ':', ['Chữ số ở ' + K[1] + ' là ' + b(c), 'Làm tròn được ' + b(tron(x, K[2]))], 'Nhìn chữ số ở ' + K[1] + ': ' + c + (c < 5 ? ' bé hơn 5 nên giữ nguyên ' : ' từ 5 trở lên nên thêm 1 vào ') + K[0] + '. Được ' + n(tron(x, K[2])) + '.'); }
  function a13_ba() { var x, z = 0; do { x = tpk(2, 80, 3); } while (z++ < 50 && (tron(x, 1) === tron(x, 2) || tron(x, 0) === tron(x, 1))); return bd('Làm tròn số <b>' + n(x) + '</b>:', ['Đến hàng đơn vị: ' + b(tron(x, 0)), 'Đến hàng phần mười: ' + b(tron(x, 1)), 'Đến hàng phần trăm: ' + b(tron(x, 2))], 'Muốn làm tròn đến hàng nào thì nhìn chữ số ngay bên phải hàng ấy, từ 5 trở lên thì thêm 1. Được ' + n(tron(x, 0)) + '; ' + n(tron(x, 1)) + '; ' + n(tron(x, 2)) + '.'); }
  function a13_chon() { var a = rnd(3, 60), A = lay([a - 1 + ',5', a - 1 + ',7', a - 1 + ',82', a + ',1', a + ',3', a + ',49', a + ',08'], 2), B = lay([a - 1 + ',4', a - 1 + ',08', a - 1 + ',49', a + ',5', a + ',6', a + ',91'], 2); return nhieu('Số nào làm tròn đến <b>hàng đơn vị</b> thì được ' + a + '?', A, B, 'Nhìn chữ số hàng phần mười, từ 5 trở lên thì thêm 1 vào hàng đơn vị. ' + A.join(' và ') + ' làm tròn được ' + a + '; ' + B.map(function (x) { return x + ' làm tròn được ' + n(tron(+x.replace(',', '.'), 0)); }).join('; ') + '.'); }
  var a13_noi = function () { var K = pick(HT13.slice(0, 2)), L = layK(function () { var t = K[2] ? tpk(3, 4, 2) : tpk(3, 9, pick([1, 2])); return [n(t), n(tron(t, K[2]))]; }, 4, function (x, y) { return x[1] === y[1]; }); return noi('Nối mỗi số với số đã làm tròn đến <b>' + K[0] + '</b>:', L, L.map(function (x) { return x[0] + ' làm tròn được ' + x[1]; }).join('; ') + '.', { big: true }); };
  function a13_ds() { var K = pick(HT13.slice(0, 2)), p = Math.pow(10, K[2]); return dsKQ('Làm tròn đến <b>' + K[0] + '</b>: thẻ nào đúng, thẻ nào sai?', function () { var x = tpk(1, 30, K[2] + 1), r = tron(x, K[2]); return [n(x), n(r), [n(r2(r > x ? r - 1 / p : r + 1 / p))]]; }, ' được ')(); }
  function a13_doi() { var K = pick([['Một con cá cân nặng ', 1.21, 4.89, 'kg'], ['Một bạn cao ', 1.21, 1.59, 'm'], ['Quãng đường từ nhà đến trường dài ', 1.12, 3.88, 'km'], ['Một quả dưa hấu cân nặng ', 2.11, 6.89, 'kg'], ['Một sợi dây dài ', 3.21, 9.79, 'm'], ['Một xô chứa ', 5.12, 9.88, 'lít nước']]), x; do { x = tpk(K[1], K[2], 2); } while (tron(x, 1) % 1 === 0); return sd(K[0] + n(x) + ' ' + K[3] + '. Làm tròn số đo đến <b>hàng phần mười</b>:', tron(x, 1), K[3], 'Chữ số hàng phần trăm là ' + Math.round(x * 100) % 10 + (Math.round(x * 100) % 10 < 5 ? ', bé hơn 5 nên giữ nguyên hàng phần mười' : ', từ 5 trở lên nên thêm 1 vào hàng phần mười') + ': <b>' + n(tron(x, 1)) + ' ' + K[3] + '</b>.'); }
  function a13_tia() { var k = rnd(0, 30), d = pick([1, 2, 3, 4, 6, 7, 8, 9]), x = r2(k + d / 10); return so('Điểm A chỉ số ' + n(x) + '. <b>Số tự nhiên gần điểm A nhất</b> là số nào?', d < 5 ? k : k + 1, '', 'Từ ' + k + ' đến A có ' + d + ' đoạn, từ A đến ' + (k + 1) + ' có ' + (10 - d) + ' đoạn. A gần ' + (d < 5 ? k : k + 1) + ' hơn nên ' + n(x) + ' làm tròn đến hàng đơn vị được <b>' + (d < 5 ? k : k + 1) + '</b>.', V('ts', k, k + 1, 0.1, k + ',' + (k + 1), 'A:' + x)); }
  T2[13] = [a13_buoc, a13_ba, a13_chon, a13_noi, a13_ds, a13_doi, a13_tia];

  /* Bài 17. Thực hành và trải nghiệm với một số đơn vị đo đại lượng */
  var rVat17 = lay5([['Diện tích phòng học', '48 m²'], ['Diện tích sân bóng đá', '7 000 m²'], ['Diện tích mặt bàn học', '60 dm²'], ['Diện tích con tem', '6 cm²'], ['Diện tích một khu rừng', '25 ha'], ['Chiều dài cây bút', '15 cm'], ['Chiều cao ngôi nhà ba tầng', '11 m'], ['Bề dày quyển sách', '8 mm'], ['Quãng đường Hà Nội – Hải Phòng', '120 km'], ['Khối lượng con trâu', '4 tạ'], ['Khối lượng quả cam', '200 g'], ['Khối lượng ô tô con', '1,5 tấn'], ['Khối lượng một học sinh lớp 5', '32 kg']], 4);
  function a17_uoc() { var L = rVat17(); return noi('Nối mỗi đại lượng với số đo hợp lí:', L, 'Nghĩ xem thứ đó lớn hay bé, dài hay ngắn rồi chọn đơn vị: ' + L.map(function (x) { return ha(x[0]) + ' khoảng ' + x[1]; }).join('; ') + '.'); }
  var rDung17 = lay5([['Đo chiều dài phòng học', 'thước dây'], ['Đo khối lượng quả dưa hấu', 'cân đồng hồ'], ['Đo thời gian chạy 60 m', 'đồng hồ bấm giây'], ['Đong 250 ml sữa', 'cốc có vạch chia'], ['Đo độ mở của chiếc quạt giấy', 'thước đo góc'], ['Đo độ dài cây bút', 'thước kẻ'], ['Đo xem em bé có bị sốt không', 'nhiệt kế']], 4);
  function a17_dung() { var L = rDung17(); return noi('Dùng dụng cụ nào để đo?', L, 'Chọn dụng cụ hợp với thứ cần đo: ' + L.map(function (x) { return ha(x[0]) + ' bằng ' + x[1]; }).join('; ') + '.'); }
  var a17_dien = dienChon('Chọn đơn vị thích hợp:', [['Sân trường em rộng khoảng 2 000 ___', 'm²', 'dm², ha'], ['Hồ Gươm rộng khoảng 12 ___', 'ha', 'm², km²'], ['Tờ giấy A4 rộng khoảng 6 ___', 'dm²', 'mm², m²'], ['Ngón tay cái rộng khoảng 2 ___', 'cm', 'mm, dm'], ['Bao gạo to nặng 50 ___', 'kg', 'yến, tạ'], ['Chai nước nhỏ có 500 ___', 'ml', 'lít, kg'], ['Xe tải lớn chở được 15 ___ hàng', 'tấn', 'tạ, kg'], ['Quãng đường từ nhà đến trường dài 2 ___', 'km', 'm, dm'], ['Cánh cửa lớp cao khoảng 2 ___', 'm', 'dm, km'], ['Quả trứng gà nặng khoảng 50 ___', 'g', 'kg, yến'], ['Diện tích một ô vở nhỏ khoảng 25 ___', 'mm²', 'cm², dm²'], ['Tỉnh Nghệ An rộng khoảng 16 500 ___', 'km²', 'ha, m²']], function (x) { return 'Câu đúng: ' + x[0].replace('___', '<b>' + x[1] + '</b>') + '. Nghĩ đến độ lớn thật của vật rồi chọn đơn vị cho hợp lí.'; });
  function a17_o() { var c = pick([[10, 1, 'dm', 'm²', 100], [10, 1, 'cm', 'dm²', 100]]), k = rnd(2, 9), m = rnd(2, 12); return buoc(c[2] === 'dm' ? 'Nền phòng lát bằng các viên gạch hình vuông cạnh 1 dm, mỗi hàng ' + 10 * k + ' viên, có ' + 10 * m + ' hàng. Tính diện tích nền phòng:' : 'Tấm bìa được kẻ thành các ô vuông cạnh 1 cm, mỗi hàng ' + 10 * k + ' ô, có ' + 10 * m + ' hàng. Tính diện tích tấm bìa:', [10 * k + ' × ' + 10 * m + ' = ' + b(100 * k * m) + ' (' + c[2] + '²)', b(100 * k * m) + ' ' + c[2] + '² = ' + b(k * m) + ' ' + c[3]], 'Mỗi ' + (c[2] === 'dm' ? 'viên' : 'ô') + ' rộng 1 ' + c[2] + '². ' + S(100 * k * m) + ' ' + c[2] + '² : 100 = ' + k * m + ' ' + c[3] + '.'); }
  T2[17] = [a17_uoc, a17_dung, a17_dien, a17_o, a15_khu, a16_noi, a12_ss];

  /* Bài 19, 20. Cộng, trừ số thập phân */
  function so0(x, k) { return n(x) + (k > (n(x).split(',')[1] || '').length ? (n(x).indexOf(',') < 0 ? ',' : '') + '0'.repeat(k - (n(x).split(',')[1] || '').length) : ''); }   /* 7,2 viết đủ hai chữ số thập phân: 7,20 */
  function a19_khong() { var a = tpk(1, 40, 2), c = tpk(1, 20, 1), t = Math.random() < 0.5 ? [a, c] : [c, a]; return bd('Viết thêm chữ số 0 cho hai số có cùng số chữ số ở phần thập phân rồi tính:', [n(t[0]) + (t[0] === c ? b(0) : '') + ' + ' + n(t[1]) + (t[1] === c ? b(0) : '') + ' = ' + b(a + c)], n(c) + ' = ' + so0(c, 2) + '. Đặt các dấu phẩy thẳng cột rồi cộng như cộng số tự nhiên: ' + so0(t[0], 2) + ' + ' + so0(t[1], 2) + ' = ' + so0(r2(a + c), 2) + '.'); }
  function dongTP(q, ra, k, e) { return dong(q, function () { var x = ra(); return [x[0] + ' = ' + b(x[1]), x[0] + ' = ' + n(r2(x[1]))]; }, k, e, 1); }
  var a19_nham = dongTP('Tính nhẩm:', function () { var a = rnd(1, 9), c = rnd(1, 9), k = rnd(1, 9), t = rnd(0, 3); return t === 0 ? ['0,' + a + ' + 0,' + c, (a + c) / 10] : t === 1 ? [k + ',' + a + ' + ' + c, k + c + a / 10] : t === 2 ? [k + ',' + a + ' + 0,' + (10 - a), k + 1] : ['0,0' + a + ' + 0,0' + c, (a + c) / 100]; }, 3, 'Cộng phần mười với phần mười, đơn vị với đơn vị.');
  function a19_tt() { var a = tpk(1, 9, 1), T = pick([10, 5, 20]), c = tpk(1, 9, 1), e; do { a = tpk(1, Math.min(T, 9) - 0.2, 1); } while (r2(T - a) % 1 === 0); e = r2(T - a); return bd('Tính bằng cách thuận tiện:', [n(a) + ' + ' + n(c) + ' + ' + n(e) + ' = (' + n(a) + ' + ' + b(e) + ') + ' + n(c), '= ' + b(T) + ' + ' + n(c) + ' = ' + b(T + c)], n(a) + ' + ' + n(e) + ' = ' + T + ' là số tròn nên cộng trước. Kết quả là ' + n(r2(T + c)) + '.'); }
  function dsSTP(p) { return dsKQ('Tính ra nháp. Thẻ nào đúng, thẻ nào sai?', function () {
    var a = tpk(3, 30, 2), c = tpk(1, 9, 1), t = pick([0, 1]), x = t ? [a, c] : [r2(c + 10), rnd(2, 9)], r = p === '+' ? x[0] + x[1] : x[0] - x[1]; if (r <= 0) return null;
    var g = function (z) { return +n(z).replace(',', ''); }, k = t ? 100 : 10, w = (p === '+' ? g(x[0]) + g(x[1]) : g(x[0]) - g(x[1])) / k; return [n(x[0]) + ' ' + p + ' ' + n(x[1]), n(r2(r)), [w > 0 ? n(r2(w)) : n(r2(r + 1)), n(r2(r + 1)), n(r2(r + 0.1))]]; }); }
  var a19_ds = dsSTP('+'), a20_ds = dsSTP('−');
  var a19_noi = noiKQ('Nối phép tính với kết quả đúng:', function () { var k = pick([10, 10, 100]), a = rnd(11, 60), c = rnd(11, 60); return [n(a / k) + ' + ' + n(c / k), n((a + c) / k)]; });
  function hai1(x, y, k) { var a = tpk(x, y, k || 1), c; do { c = tpk(x, y, k || 1); } while (c === a); return a > c ? [a, c] : [c, a]; }   /* hai số thập phân khác nhau, số lớn trước */
  var a19_bai = baiMot([
    function () { var x = hai1(1, 4), N = hai(); return [N[0] + ' hái được ' + n(x[0]) + ' kg cam, ' + N[1] + ' hái được ' + n(x[1]) + ' kg cam. Cả hai bạn hái được bao nhiêu ki-lô-gam cam?', n(x[0]) + ' + ' + n(x[1]), x[0] + x[1], 'kg']; },
    function () { var x = hai1(2, 9); return ['Một sợi dây dài ' + n(x[0]) + ' m nối với sợi dây dài ' + n(x[1]) + ' m (chỗ nối không đáng kể). Sợi dây mới dài bao nhiêu mét?', n(x[0]) + ' + ' + n(x[1]), x[0] + x[1], 'm']; },
    function () { var a = tpk(20, 40, 1), c = tpk(1, 9, 1); return ['Hôm qua cửa hàng bán được ' + n(a) + ' kg đường, hôm nay bán nhiều hơn hôm qua ' + n(c) + ' kg. Hôm nay cửa hàng bán được bao nhiêu ki-lô-gam đường?', n(a) + ' + ' + n(c), a + c, 'kg']; },
    function () { var x = hai1(1, 8, 2); return ['Buổi sáng chú Tư đi được ' + n(x[0]) + ' km, buổi chiều đi được ' + n(x[1]) + ' km. Cả ngày chú đi được bao nhiêu ki-lô-mét?', n(x[0]) + ' + ' + n(x[1]), x[0] + x[1], 'km']; },
    function () { var a = tpk(1.2, 1.4, 2), c = tpk(0.05, 0.2, 2), N = hai(); return [N[0] + ' cao ' + n(a) + ' m. ' + N[1] + ' cao hơn ' + N[0] + ' ' + n(c) + ' m. ' + N[1] + ' cao bao nhiêu mét?', n(a) + ' + ' + n(c), a + c, 'm']; }], 1);
  T2[19] = [a19_khong, a19_nham, a19_tt, a19_ds, a19_noi, a19_bai];
  function a20_khong() { var c = tpk(1, 9, 2), t = Math.random() < 0.5, a = t ? rnd(10, 30) : tpk(10, 30, 1); return t ? bd('Viết số tự nhiên thành số thập phân có hai chữ số ở phần thập phân rồi tính:', [a + ',' + b('00') + ' − ' + n(c) + ' = ' + b(a - c)], a + ' = ' + a + ',00. Đặt các dấu phẩy thẳng cột rồi trừ: ' + a + ',00 − ' + n(c) + ' = ' + so0(r2(a - c), 2) + '.') : bd('Viết thêm chữ số 0 cho hai số có cùng số chữ số ở phần thập phân rồi tính:', [n(a) + b(0) + ' − ' + n(c) + ' = ' + b(a - c)], n(a) + ' = ' + so0(a, 2) + '. Đặt các dấu phẩy thẳng cột rồi trừ như trừ số tự nhiên: ' + so0(a, 2) + ' − ' + n(c) + ' = ' + so0(r2(a - c), 2) + '.'); }
  var a20_nham = dongTP('Tính nhẩm:', function () { var a = rnd(2, 9), c = rnd(1, a - 1), k = rnd(1, 9), t = rnd(0, 3); return t === 0 ? ['0,' + a + ' − 0,' + c, (a - c) / 10] : t === 1 ? [k + ',' + a + ' − 0,' + c, k + (a - c) / 10] : t === 2 ? [k + ' − 0,' + a, k - a / 10] : [k + 5 + ',' + a + ' − ' + k, 5 + a / 10]; }, 3, 'Trừ phần mười cho phần mười, đơn vị cho đơn vị.');
  function a20_tim() { var a = tpk(2, 20, 1), c = tpk(1, 9, 1), K = pick([[HOI + ' + ' + n(c) + ' = ' + n(r2(a + c)), a, n(r2(a + c)) + ' − ' + n(c), 'Tìm số hạng chưa biết thì lấy tổng trừ đi số hạng kia'], [HOI + ' − ' + n(c) + ' = ' + n(a), a + c, n(a) + ' + ' + n(c), 'Tìm số bị trừ thì lấy hiệu cộng với số trừ'], [n(r2(a + c)) + ' − ' + HOI + ' = ' + n(a), c, n(r2(a + c)) + ' − ' + n(a), 'Tìm số trừ thì lấy số bị trừ trừ đi hiệu']]); return sd('Tìm số thích hợp: <b>' + K[0] + '</b>', K[1], '', K[3] + ': ' + K[2] + ' = <b>' + n(r2(K[1])) + '</b>.'); }
  function a20_tt() { var T = rnd(2, 9), c, e, a; do { c = tpk(0.2, T - 0.2, 1); } while (c % 1 === 0); e = r2(T - c); a = r2(T + tpk(1, 20, 1)); return bd('Tính bằng cách thuận tiện:', [n(a) + ' − ' + n(c) + ' − ' + n(e) + ' = ' + n(a) + ' − (' + n(c) + ' + ' + b(e) + ')', '= ' + n(a) + ' − ' + b(T) + ' = ' + b(a - T)], 'Trừ lần lượt hai số cũng bằng trừ đi tổng của chúng: ' + n(c) + ' + ' + n(e) + ' = ' + T + '; ' + n(a) + ' − ' + T + ' = ' + n(r2(a - T)) + '.'); }
  var a20_noi = noiKQ('Nối phép tính với kết quả đúng:', function () { var k = pick([10, 10, 100]), a = rnd(41, 99), c = rnd(11, 40); return [n(a / k) + ' − ' + n(c / k), n((a - c) / k)]; });
  var a20_bai = baiMot([
    function () { var a = tpk(10, 30, 1), c = tpk(2, 9, 1); return ['Một thùng có ' + n(a) + ' lít dầu. Người ta lấy ra ' + n(c) + ' lít. Trong thùng còn bao nhiêu lít dầu?', n(a) + ' − ' + n(c), a - c, 'lít']; },
    function () { var x = hai1(2, 6), N = hai(); return ['Đàn gà nhà ' + N[0] + ' có con gà trống nặng ' + n(x[0]) + ' kg, con gà mái nặng ' + n(x[1]) + ' kg. Con gà trống nặng hơn con gà mái bao nhiêu ki-lô-gam?', n(x[0]) + ' − ' + n(x[1]), x[0] - x[1], 'kg']; },
    function () { var a = rnd(10, 20), c = tpk(2, 8, 1); return ['Tấm vải dài ' + a + ' m. Cô thợ may cắt ra ' + n(c) + ' m để may áo. Tấm vải còn lại bao nhiêu mét?', a + ' − ' + n(c), a - c, 'm']; },
    function () { var a = tpk(12, 30, 1), c = tpk(3, 9, 1); return ['Quãng đường từ nhà bác Hai đến bến xe dài ' + n(a) + ' km. Bác đã đi được ' + n(c) + ' km. Bác còn phải đi bao nhiêu ki-lô-mét?', n(a) + ' − ' + n(c), a - c, 'km']; },
    function () { var x = hai1(1.2, 1.58, 2), N = hai(); return [N[0] + ' cao ' + n(x[0]) + ' m, ' + N[1] + ' cao ' + n(x[1]) + ' m. ' + N[0] + ' cao hơn ' + N[1] + ' bao nhiêu mét?', n(x[0]) + ' − ' + n(x[1]), x[0] - x[1], 'm']; }], 1);
  T2[20] = [a20_khong, a20_nham, a20_tim, a20_tt, a20_ds, a20_noi, a20_bai];

  /* Bài 21. Phép nhân số thập phân */
  function a21_dem() { var a, c, L; do { a = rnd(12, 98); c = rnd(3, 25); } while (a % 10 === 0 || c % 10 === 0 || a * c % 10 === 0); L = lay([[n(a / 10) + ' × ' + c, a * c / 10], [n(a / 10) + ' × ' + n(c / 10), a * c / 100], [n(a / 100) + ' × ' + c, a * c / 100], [n(a / 100) + ' × ' + n(c / 10), a * c / 1000], [a + ' × ' + n(c / 10), a * c / 10]], 3); return bd('Biết <b>' + a + ' × ' + c + ' = ' + S(a * c) + '</b>. Viết ngay kết quả:', L.map(function (x) { return x[0] + ' = ' + b(x[1]); }), 'Hai thừa số có tất cả bao nhiêu chữ số ở phần thập phân thì tách ở tích bấy nhiêu chữ số, kể từ phải sang trái: ' + L.map(function (x) { return x[0] + ' = ' + n(r2(x[1])); }).join('; ') + '.'); }
  var a21_nham = dongTP('Tính nhẩm:', function () { var a = rnd(2, 9), c = rnd(2, 9), t = rnd(0, 3); return t === 0 ? ['0,' + a + ' × ' + c, a * c / 10] : t === 1 ? ['0,' + a + ' × 0,' + c, a * c / 100] : t === 2 ? [a + ' × 0,' + c, a * c / 10] : ['0,0' + a + ' × ' + c, a * c / 100]; }, 3, 'Nhân như nhân hai số tự nhiên rồi tách phần thập phân.');
  function a21_tt() { var P = pick([[2.5, 4], [0.5, 2], [0.25, 4], [1.25, 8], [0.2, 5]]), m = tpk(1, 20, 1), c = tpk(1, 9, 1), T = r2(P[0] * P[1]), t = Math.random() < 0.5; return t ? bd('Tính bằng cách thuận tiện:', [n(P[0]) + ' × ' + n(m) + ' × ' + P[1] + ' = (' + n(P[0]) + ' × ' + b(P[1]) + ') × ' + n(m), '= ' + b(T) + ' × ' + n(m) + ' = ' + b(T * m)], n(P[0]) + ' × ' + P[1] + ' = ' + T + ' là số tròn nên nhân trước. Kết quả là ' + n(r2(T * m)) + '.') : bd('Tính bằng cách thuận tiện:', [n(m) + ' × ' + n(c) + ' + ' + n(m) + ' × ' + n(r2(10 - c)) + ' = ' + n(m) + ' × (' + n(c) + ' + ' + b(10 - c) + ')', '= ' + n(m) + ' × ' + b(10) + ' = ' + b(m * 10)], 'Hai tích có chung thừa số ' + n(m) + ' nên cộng hai thừa số còn lại trước: ' + n(c) + ' + ' + n(r2(10 - c)) + ' = 10. Kết quả là ' + n(r2(m * 10)) + '.'); }
  var a21_ds = dsKQ('Dấu phẩy đặt đúng chưa? Xếp thẻ vào ô:', function () { var a = rnd(12, 49), c = rnd(2, 9), t = rnd(0, 1), r = t ? a * c / 100 : a * c / 10; if (a % 10 === 0) return null; return [n(a / 10) + ' × ' + (t ? n(c / 10) : c), n(r), [n(r2(r * 10)), n(r2(r / 10))]]; });
  var a21_noi = noiKQ('Nối phép tính với kết quả đúng:', function () { var a = pick([2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 15]), c = rnd(2, 9), t = rnd(0, 2); return t === 0 ? [n(a / 10) + ' × ' + c, n(a * c / 10)] : t === 1 ? [n(a / 10) + ' × ' + n(c / 10), n(a * c / 100)] : [a + ' × ' + n(c / 10), n(a * c / 10)]; });
  var a21_bai = baiMot([
    function () { var a = pick([0.75, 0.5, 1.5, 0.35, 1.25]), k = rnd(3, 9); return ['Mỗi chai có ' + n(a) + ' lít nước. ' + k + ' chai như thế có bao nhiêu lít nước?', n(a) + ' × ' + k, a * k, 'lít']; },
    function () { var a = tpk(1, 4, 1), k = rnd(3, 9); return ['May một bộ quần áo hết ' + n(a) + ' m vải. May ' + k + ' bộ như thế hết bao nhiêu mét vải?', n(a) + ' × ' + k, a * k, 'm']; },
    function () { var a = tpk(3, 12, 1), c = tpk(2, 3, 1); return ['Một hình chữ nhật có chiều dài ' + n(a) + ' m, chiều rộng ' + n(c) + ' m. Tính diện tích hình chữ nhật đó.', n(a) + ' × ' + n(c), a * c, 'm²']; },
    function () { var a = tpk(10, 40, 1), k = rnd(2, 6); return ['Mỗi bao gạo nặng ' + n(a) + ' kg. ' + k + ' bao như thế nặng bao nhiêu ki-lô-gam?', n(a) + ' × ' + k, a * k, 'kg']; },
    function () { var a = tpk(1, 9, 1); return ['Hình vuông có cạnh ' + n(a) + ' cm. Tính chu vi hình vuông đó.', n(a) + ' × 4', a * 4, 'cm']; }], 1);
  T2[21] = [a21_dem, a21_nham, a21_tt, a21_ds, a21_noi, a21_bai];

  /* Bài 22. Phép chia số thập phân */
  function a22_stn() { var k = rnd(2, 9), q = rnd(1, 9), d = rnd(1, 9), a = r2((q * 10 + d) * k / 10), I = Math.floor(a), t = Math.round((a - Math.floor(I / k) * k) * 10); return bd('Chia theo từng bước:', ['Phần nguyên: ' + I + ' : ' + k + ' = ' + b(Math.floor(I / k)) + ' (dư ' + b(I % k) + ')', 'Viết dấu phẩy, hạ ' + Math.round(a * 10) % 10 + ' được ' + t + '; ' + t + ' : ' + k + ' = ' + b(t / k), n(a) + ' : ' + k + ' = ' + b(a / k)], 'Chia hết phần nguyên thì viết dấu phẩy vào thương rồi mới hạ chữ số đầu tiên của phần thập phân. ' + n(a) + ' : ' + k + ' = ' + n(r2(a / k)) + '.'); }
  function a22_chuyen() { var p = pick([10, 10, 100]), k = p === 10 ? rnd(2, 9) : pick([5, 15, 25]), q = rnd(2, 25), a = r2(k * q / p); return bd('Nhân cả số bị chia và số chia với ' + p + ' rồi tính:', [n(a) + ' : ' + n(k / p) + ' = ' + b(k * q) + ' : ' + b(k), '= ' + b(q)], 'Chuyển dấu phẩy ở cả hai số sang bên phải ' + (p === 10 ? 'một' : 'hai') + ' chữ số để số chia thành số tự nhiên: ' + k * q + ' : ' + k + ' = ' + q + '.'); }
  var a22_nham = dongTP('Tính nhẩm:', function () { var a = rnd(2, 9), c = rnd(2, 9), t = rnd(0, 2); return t === 0 ? [n(a * c / 10) + ' : ' + c, a / 10] : t === 1 ? [n(a * c / 10) + ' : 0,' + c, a] : [a * c + ' : 0,' + c, a * 10]; }, 3, 'Chia như chia hai số tự nhiên rồi để ý dấu phẩy. Chia cho số bé hơn 1 thì kết quả lớn hơn số bị chia.');
  function a22_tn() { var k = pick([2, 4, 5, 8, 20, 25]), x, z = 0; do { x = rnd(1, k * 9); } while (z++ < 99 && (x % k === 0 || String(r2(x / k)) !== String(x / k))); return sd('Chia số tự nhiên cho số tự nhiên, thương là số thập phân: <b>' + x + ' : ' + k + ' = ' + HOI + '</b>', x / k, '', x > k ? x + ' : ' + k + ' được ' + Math.floor(x / k) + ', còn dư ' + x % k + '. Viết dấu phẩy vào thương, thêm chữ số 0 vào số dư rồi chia tiếp: <b>' + n(x / k) + '</b>.' : 'Số bị chia bé hơn số chia nên viết 0 rồi viết dấu phẩy vào thương, thêm chữ số 0 vào số bị chia rồi chia tiếp: <b>' + n(x / k) + '</b>.'); }
  function a22_tim() { var q = tpk(1, 9, 1), k = rnd(2, 9), K = pick([[HOI + ' × ' + k + ' = ' + n(r2(q * k)), q, n(r2(q * k)) + ' : ' + k, 'Tìm thừa số chưa biết thì lấy tích chia cho thừa số kia'], [HOI + ' : ' + k + ' = ' + n(q), q * k, n(q) + ' × ' + k, 'Tìm số bị chia thì lấy thương nhân với số chia'], [n(r2(q * k)) + ' : ' + HOI + ' = ' + n(q), k, n(r2(q * k)) + ' : ' + n(q), 'Tìm số chia thì lấy số bị chia chia cho thương']]); return sd('Tìm số thích hợp: <b>' + K[0] + '</b>', K[1], '', K[3] + ': ' + K[2] + ' = <b>' + n(r2(K[1])) + '</b>.'); }
  var a22_ds = dsKQ('Dấu phẩy đặt đúng chưa? Xếp thẻ vào ô:', function () { var k = rnd(2, 9), q = rnd(12, 49), t = rnd(0, 1); if (q % 10 === 0) return null; return t ? [n(q * k / 10) + ' : ' + k, n(q / 10), [S(q), n(q / 100)]] : [n(q * k / 10) + ' : ' + n(k / 10), S(q), [n(q / 10), S(q * 10)]]; });
  var a22_noi = noiKQ('Nối phép tính với kết quả đúng:', function () { var k = rnd(2, 9), q = rnd(2, 15), t = rnd(0, 2); return t === 0 ? [n(q * k / 10) + ' : ' + k, n(q / 10)] : t === 1 ? [n(q * k / 10) + ' : ' + n(k / 10), S(q)] : [n(q * k / 100) + ' : ' + k, n(q / 100)]; });
  var a22_bai = baiMot([
    function () { var k = rnd(3, 8), q = tpk(1, 5, 1); return ['Chia đều ' + n(r2(q * k)) + ' kg kẹo vào ' + k + ' túi. Mỗi túi có bao nhiêu ki-lô-gam kẹo?', n(r2(q * k)) + ' : ' + k, q, 'kg']; },
    function () { var k = rnd(3, 9), q = tpk(1, 4, 1); return ['Một sợi dây dài ' + n(r2(q * k)) + ' m được cắt thành ' + k + ' đoạn bằng nhau. Mỗi đoạn dài bao nhiêu mét?', n(r2(q * k)) + ' : ' + k, q, 'm']; },
    function () { var a = pick([0.5, 0.75, 1.5, 2.5]), k = pick([4, 6, 8, 10, 12, 14]); return ['Rót ' + n(a * k) + ' lít mật ong vào các chai, mỗi chai ' + n(a) + ' lít. Được bao nhiêu chai?', n(a * k) + ' : ' + n(a), k, 'chai']; },
    function () { var a = tpk(1, 9, 1); return ['Hình vuông có chu vi ' + n(r2(a * 4)) + ' cm. Cạnh hình vuông đó dài bao nhiêu xăng-ti-mét?', n(r2(a * 4)) + ' : 4', a, 'cm']; },
    function () { var a = pick([1.2, 1.5, 2.4, 2.5, 3.2]), k = pick([3, 5, 6, 8, 9]); return ['May mỗi bộ quần áo hết ' + n(a) + ' m vải. Có ' + n(r2(a * k)) + ' m vải thì may được bao nhiêu bộ như thế?', n(r2(a * k)) + ' : ' + n(a), k, 'bộ']; }], 1);
  T2[22] = [a22_stn, a22_chuyen, a22_nham, a22_tn, a22_tim, a22_ds, a22_noi, a22_bai];

  /* Bài 23. Nhân, chia số thập phân với 10; 100; 0,1; 0,01 */
  function a23_day(L, e) { return function () { var x = tpk(2, 90, pick([1, 2])); return bd('Tính nhẩm:', L.map(function (k) { return n(x) + ' ' + k[0] + ' = ' + b(x * k[1]); }), e + ' ' + L.map(function (k) { return n(x) + ' ' + k[0] + ' = ' + n(x * k[1]); }).join('; ') + '.'); }; }
  var a23_nhan = a23_day([['× 10', 10], ['× 100', 100], ['× 1 000', 1000]], 'Nhân với 10; 100; 1 000 thì chuyển dấu phẩy sang bên phải một, hai, ba chữ số.'), a23_chia = a23_day([[': 10', 0.1], [': 100', 0.01]], 'Chia cho 10; 100 thì chuyển dấu phẩy sang bên trái một, hai chữ số.'), a23_nhan1 = a23_day([['× 0,1', 0.1], ['× 0,01', 0.01]], 'Nhân với 0,1; 0,01 thì chuyển dấu phẩy sang bên trái một, hai chữ số.'), a23_chia1 = a23_day([[': 0,1', 10], [': 0,01', 100]], 'Chia cho 0,1; 0,01 thì chuyển dấu phẩy sang bên phải một, hai chữ số.');
  var a23_bon = (function () { var r = tui([a23_nhan, a23_chia, a23_nhan1, a23_chia1]); return function () { return r()(); }; })();
  function a23_dich() { var P = lay(['× 10', '× 100', '× 1 000', ': 0,1', ': 0,01'], pick([2, 3])), T = lay([': 10', ': 100', ': 1 000', '× 0,1', '× 0,01'], 5 - P.length), x = n(tpk(20, 90, 1)); return nhom('Muốn có kết quả thì chuyển dấu phẩy của ' + x + ' sang bên nào?', ['Sang phải', 'Sang trái'], P.map(function (k) { return [x + ' ' + k, 0]; }).concat(T.map(function (k) { return [x + ' ' + k, 1]; })), 'Nhân với 10; 100; 1 000 hay chia cho 0,1; 0,01 thì số lớn lên, dấu phẩy sang phải. Chia cho 10; 100; 1 000 hay nhân với 0,1; 0,01 thì số bé đi, dấu phẩy sang trái.'); }
  var a23_tim = dong('Viết 10; 100 hoặc 1 000 vào chỗ trống:', function () { var x = tpk(1, 60, 2), k = pick([10, 100, 1000]), t = Math.random() < 0.6 || k > 10; return t ? [n(x) + ' × ' + b(k) + ' = ' + n(x * k), n(x) + ' × ' + S(k) + ' = ' + n(x * k)] : [n(x * k) + ' : ' + b(k) + ' = ' + n(x), n(x * k) + ' : ' + S(k) + ' = ' + n(x)]; }, 3, 'Đếm xem dấu phẩy đã chuyển sang mấy chữ số.');
  function a23_bang() { var x = n(tpk(2, 60, 1)), L = [['× 0,1', ': 10'], ['× 0,01', ': 100'], [': 0,1', '× 10'], [': 0,01', '× 100']]; return noi('Nối hai phép tính có kết quả bằng nhau:', L.map(function (k) { return [x + ' ' + k[0], x + ' ' + k[1]]; }), 'Nhân với 0,1 cũng là chia cho 10. Chia cho 0,1 cũng là nhân với 10. Với 0,01 và 100 cũng vậy.', { big: true }); }
  var a23_ds = dsKQ('Thẻ nào đúng, thẻ nào sai?', function () { var x = tpk(2, 60, 1), k = pick([['× 10', 10], ['× 100', 100], [': 10', 0.1], [': 100', 0.01], ['× 0,1', 0.1], [': 0,1', 10]]); return [n(x) + ' ' + k[0], n(x * k[1]), [n(x / k[1]), n(x * k[1] * (k[1] > 1 ? 10 : 0.1))]]; });
  var a23_bai = baiMot([
    function () { var a = tpk(1, 9, 2), k = pick([10, 100]); return ['Mỗi túi gạo nặng ' + n(a) + ' kg. ' + k + ' túi như thế nặng bao nhiêu ki-lô-gam?', n(a) + ' × ' + k, a * k, 'kg']; },
    function () { var a = tpk(5, 90, 1); return ['Chia đều ' + n(a) + ' lít nước mắm vào 10 can. Mỗi can có bao nhiêu lít?', n(a) + ' : 10', a / 10, 'lít']; },
    function () { var a = tpk(1, 9, 2); return ['Một tấm vải dài ' + n(a) + ' m. Tấm vải dài bao nhiêu xăng-ti-mét?', n(a) + ' × 100', a * 100, 'cm']; },
    function () { var a = tpk(1, 9, 1); return ['Một chồng 100 tấm gỗ mỏng giống nhau dày ' + n(r2(a * 10)) + ' cm. Mỗi tấm dày bao nhiêu xăng-ti-mét?', n(r2(a * 10)) + ' : 100', a / 10, 'cm']; },
    function () { var a = tpk(1, 9, 1); return ['Một xe chở 1 000 viên gạch, mỗi viên nặng ' + n(a) + ' kg. Số gạch đó nặng bao nhiêu ki-lô-gam?', n(a) + ' × 1 000', a * 1000, 'kg']; }], 1);
  T2[23] = [a23_bon, a23_dich, a23_tim, a23_bang, a23_ds, a23_bai];

  /* Bài 25. Hình tam giác. Diện tích hình tam giác */
  function u25() { return pick(['cm', 'dm', 'm']); }
  function a25_buoc() { var a = rnd(4, 20), h = rnd(3, 16), k = rnd(0, 2), u = u25(); return bd('Tính diện tích hình tam giác theo từng bước:', ['Đáy × chiều cao: ' + a + ' × ' + h + ' = ' + b(a * h), 'Diện tích: ' + b(a * h) + ' : 2 = ' + b(a * h / 2) + ' (' + u + '²)'], 'Lấy độ dài đáy nhân với chiều cao rồi chia cho 2: ' + a + ' × ' + h + ' : 2 = ' + n(a * h / 2) + ' (' + u + '²).', { v: V('tgd', a, h, u, k), k: a + '|' + h + k }); }
  function a25_vuong() { var a = rnd(4, 18), h = rnd(3, a), u = u25(); return sd('Hình tam giác vuông có hai cạnh góc vuông dài ' + a + ' ' + u + ' và ' + h + ' ' + u + '. Tính diện tích.', a * h / 2, u + '²', 'Lấy một cạnh góc vuông làm đáy thì cạnh góc vuông kia là chiều cao: ' + a + ' × ' + h + ' : 2 = <b>' + n(a * h / 2) + ' ' + u + '²</b>.', V('tgd', a, h, u, 1), { k: a + '|' + h }); }
  function a25_dv() { var K = pick([['dm', 'cm'], ['m', 'dm']]), a = rnd(2, 6), h = rnd(4, 19), t = Math.random() < 0.5; return buoc('Hình tam giác có đáy ' + (t ? a + ' ' + K[0] : h + ' ' + K[1]) + ', chiều cao ' + (t ? h + ' ' + K[1] : a + ' ' + K[0]) + '. Hai số đo chưa cùng đơn vị nên phải đổi trước:', ['Đổi: ' + a + ' ' + K[0] + ' = ' + b(a * 10) + ' ' + K[1], 'Diện tích: ' + (t ? b(a * 10) + ' × ' + h : h + ' × ' + b(a * 10)) + ' : 2 = ' + b(a * 5 * h) + ' (' + K[1] + '²)'], a + ' ' + K[0] + ' = ' + a * 10 + ' ' + K[1] + '. ' + a * 10 + ' × ' + h + ' : 2 = ' + a * 5 * h + ' (' + K[1] + '²).'); }
  function a25_goc() {
    var ra = [function () { var x = rnd(9, 16) * 5, y = rnd(9, 16) * 5, z = 180 - x - y; return z > 15 && z < 90 && x < 90 && y < 90 ? [x, y, z] : null; }, function () { var x = rnd(4, 14) * 5; return [90, x, 90 - x]; }, function () { var x = rnd(19, 26) * 5, y = rnd(3, 10) * 5, z = 180 - x - y; return z > 10 ? [x, y, z] : null; }];
    var L = []; shuffle([0, 1, 2, rnd(0, 2), rnd(0, 2)]).forEach(function (k) { var g, t; do { g = ra[k](); t = g && shuffle(g).map(function (x) { return x + '°'; }).join(', '); } while (!g || L.some(function (y) { return y[0] === t; })); L.push([t, k]); });
    return nhom('Ba góc của mỗi tam giác có số đo như sau. Đó là tam giác gì?', ['Tam giác nhọn', 'Tam giác vuông', 'Tam giác tù'], L, 'Có một góc 90° là tam giác vuông. Có một góc lớn hơn 90° là tam giác tù. Cả ba góc đều bé hơn 90° là tam giác nhọn.');
  }
  function a25_nua() { var a = rnd(5, 20), c = rnd(3, a - 1), u = u25(); return bd('Hình chữ nhật dài ' + a + ' ' + u + ', rộng ' + c + ' ' + u + '. Cắt theo một đường chéo thì được hai hình tam giác bằng nhau:', ['Diện tích hình chữ nhật: ' + b(a * c) + ' ' + u + '²', 'Diện tích mỗi hình tam giác: ' + b(a * c / 2) + ' ' + u + '²'], a + ' × ' + c + ' = ' + a * c + '. Mỗi hình tam giác là một nửa hình chữ nhật: ' + a * c + ' : 2 = ' + n(a * c / 2) + ' (' + u + '²).'); }
  var a25_ds = dsai('hình tam giác', ['Hình tam giác có 3 cạnh, 3 góc, 3 đỉnh', 'Muốn tính diện tích, lấy đáy nhân chiều cao rồi chia cho 2', 'Đường cao vuông góc với đáy', 'Mỗi hình tam giác có 3 đường cao', 'Tam giác vuông có một góc 90°', 'Tam giác đều có ba góc bằng nhau', 'Tam giác tù có một góc lớn hơn 90°'], ['Diện tích bằng đáy nhân với chiều cao', 'Tam giác nào cũng có một góc vuông', 'Đường cao luôn nằm ở trong hình', 'Tam giác vuông có hai góc vuông', 'Tính diện tích thì không cần đổi về cùng đơn vị', 'Hình tam giác có 4 đỉnh'], 'Diện tích hình tam giác bằng độ dài đáy nhân với chiều cao (cùng một đơn vị đo) rồi chia cho 2. Đường cao đi từ đỉnh và vuông góc với đáy.');
  var a25_bai = baiMot([
    function () { var a = rnd(3, 9) * 2, h = rnd(5, 15); return ['Một mảnh đất trồng hoa hình tam giác có đáy ' + a + ' m, chiều cao ' + h + ' m. Tính diện tích mảnh đất.', a + ' × ' + h + ' : 2', a * h / 2, 'm²']; },
    function () { var a = rnd(3, 8), h = rnd(4, 12); return ['Cánh buồm hình tam giác có đáy ' + a + ' m, chiều cao ' + h + ' m. May cánh buồm đó hết bao nhiêu mét vuông vải?', a + ' × ' + h + ' : 2', a * h / 2, 'm²']; },
    function () { var a = rnd(5, 12) * 10, h = Math.round(a * 0.87) + rnd(-3, 3); return ['Biển báo giao thông hình tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm. Tính diện tích biển báo.', a + ' × ' + h + ' : 2', a * h / 2, 'cm²']; },
    function () { var a = rnd(10, 30), h = rnd(8, 20); return ['Bạn ' + pick(NM) + ' gấp một lá cờ giấy hình tam giác có đáy ' + a + ' cm, chiều cao ' + h + ' cm. Tính diện tích lá cờ.', a + ' × ' + h + ' : 2', a * h / 2, 'cm²']; }], 1);
  T2[25] = [a25_buoc, a25_vuong, a25_dv, a25_goc, a25_nua, a25_ds, a25_bai];

  /* Bài 26. Hình thang. Diện tích hình thang */
  function ht26() { var a = rnd(7, 20), c = rnd(3, a - 2), h = rnd(3, 12); return [a, c, h]; }
  function a26_buoc() { var x = ht26(), u = u25(), t = x[0] + x[1]; return bd('Tính diện tích hình thang theo từng bước:', ['Tổng hai đáy: ' + x[0] + ' + ' + x[1] + ' = ' + b(t) + ' (' + u + ')', 'Nhân với chiều cao: ' + b(t) + ' × ' + x[2] + ' = ' + b(t * x[2]), 'Chia cho 2: ' + b(t * x[2] / 2) + ' (' + u + '²)'], '(' + x[0] + ' + ' + x[1] + ') × ' + x[2] + ' : 2 = ' + n(t * x[2] / 2) + ' (' + u + '²).', { v: V('thang', x[0], x[1], x[2], u), k: x.join() }); }
  function a26_vuong() { var x = ht26(), u = u25(), r = (x[0] + x[1]) * x[2] / 2; return sd('Tính diện tích hình thang vuông:', r, u + '²', 'Cạnh bên vuông góc với hai đáy chính là chiều cao: (' + x[0] + ' + ' + x[1] + ') × ' + x[2] + ' : 2 = <b>' + n(r) + ' ' + u + '²</b>.', V('thangv', x[0], x[1], x[2], u), { k: x.join() }); }
  function a26_ct() { var x = ht26(), c = '(' + x[0] + ' + ' + x[1] + ') × ' + x[2]; return chon('Hình thang có hai đáy ' + x[0] + ' cm và ' + x[1] + ' cm, chiều cao ' + x[2] + ' cm. Cách tính diện tích nào đúng?', c + ' : 2', [c, x[0] + ' + ' + x[1] + ' × ' + x[2] + ' : 2', x[0] + ' × ' + x[1] + ' × ' + x[2] + ' : 2'], 'Lấy tổng hai đáy nhân với chiều cao rồi chia cho 2: ' + c + ' : 2 = ' + n((x[0] + x[1]) * x[2] / 2) + ' (cm²).', { l: 'list' }); }
  function a26_dv() { var a = rnd(3, 6), c = rnd(10, a * 10 - 5), h = rnd(4, 15); if ((a * 10 + c) * h % 2) c++; return buoc('Hình thang có đáy lớn ' + a + ' dm, đáy bé ' + c + ' cm, chiều cao ' + h + ' cm:', ['Đổi: ' + a + ' dm = ' + b(a * 10) + ' cm', 'Diện tích: (' + b(a * 10) + ' + ' + c + ') × ' + h + ' : 2 = ' + b((a * 10 + c) * h / 2) + ' (cm²)'], 'Phải đổi về cùng đơn vị rồi mới tính: (' + a * 10 + ' + ' + c + ') × ' + h + ' : 2 = ' + (a * 10 + c) * h / 2 + ' (cm²).'); }
  function a26_tong() { var t = rnd(9, 40), h = rnd(3, 15), u = u25(); return sd('Hình thang có <b>tổng độ dài hai đáy</b> là ' + t + ' ' + u + ', chiều cao ' + h + ' ' + u + '. Tính diện tích.', t * h / 2, u + '²', 'Đã có tổng hai đáy nên nhân ngay với chiều cao rồi chia cho 2: ' + t + ' × ' + h + ' : 2 = <b>' + n(t * h / 2) + ' ' + u + '²</b>.'); }
  var a26_ds = dsai('hình thang', ['Hình thang có một cặp cạnh đối diện song song', 'Hai cạnh song song gọi là hai đáy', 'Hai cạnh không song song gọi là hai cạnh bên', 'Đường cao vuông góc với hai đáy', 'Hình thang vuông có một cạnh bên vuông góc với hai đáy', 'Tính diện tích thì lấy tổng hai đáy nhân chiều cao rồi chia cho 2', 'Hình thang có 4 cạnh và 4 góc'], ['Hai đáy của hình thang vuông góc với nhau', 'Diện tích bằng tổng hai đáy nhân với chiều cao', 'Hình thang nào cũng có góc vuông', 'Hai cạnh bên luôn dài bằng nhau', 'Hình thang có 3 cạnh', 'Hai đáy của hình thang cắt nhau'], 'Hình thang có một cặp cạnh đối diện song song, đó là hai đáy. Diện tích bằng tổng hai đáy nhân với chiều cao rồi chia cho 2.');
  var a26_bai = baiMot([
    function () { var x = ht26(), k = [x[0] + 10, x[1] + 10, x[2] * 2]; return ['Thửa ruộng hình thang có hai đáy ' + k[0] + ' m và ' + k[1] + ' m, chiều cao ' + k[2] + ' m. Tính diện tích thửa ruộng.', '(' + k[0] + ' + ' + k[1] + ') × ' + k[2] + ' : 2', (k[0] + k[1]) * k[2] / 2, 'm²']; },
    function () { var x = ht26(); return ['Mặt bàn học nhóm hình thang có hai đáy ' + x[0] + ' dm và ' + x[1] + ' dm, chiều cao ' + x[2] + ' dm. Tính diện tích mặt bàn.', '(' + x[0] + ' + ' + x[1] + ') × ' + x[2] + ' : 2', (x[0] + x[1]) * x[2] / 2, 'dm²']; },
    function () { var x = ht26(); return ['Một miếng bìa hình thang có đáy lớn ' + x[0] + ' cm, đáy bé ' + x[1] + ' cm, chiều cao ' + x[2] + ' cm. Tính diện tích miếng bìa.', '(' + x[0] + ' + ' + x[1] + ') × ' + x[2] + ' : 2', (x[0] + x[1]) * x[2] / 2, 'cm²']; }], 1);
  T2[26] = [a26_buoc, a26_vuong, a26_ct, a26_dv, a26_tong, a26_ds, a26_bai];

  /* Bài 38, 39. Tìm hai số khi biết tổng (hiệu) và tỉ số */
  function so38(h) { var c = cap38(), u = rnd(3, 20), p = h ? c[1] - c[0] : c[0] + c[1]; return { a: c[0], c: c[1], u: u, p: p, t: p * u, x: c[0] * u, y: c[1] * u, T: h ? 'hiệu' : 'tổng', d: h ? '−' : '+', v: h ? c[1] + '\u00a0−\u00a0' + c[0] : c[0] + '\u00a0+\u00a0' + c[1], P: h ? 'Hiệu số phần bằng nhau' : 'Tổng số phần bằng nhau' }; }
  function hinh38(z, h) { return sdd('Số bé:' + z.a + ':,Số lớn:' + z.c + ':', h ? '' : S(z.t), h ? S(z.t) : ''); }
  function f38_sd(h) { return function () { var z = so38(h); return buoc('Hai số có ' + z.T + ' là <b>' + z.t + '</b>, tỉ số của số bé và số lớn là ' + ps(z.a, z.c) + '. Nhìn sơ đồ rồi viết số:', [z.P + ': ' + z.v + '\u00a0=\u00a0' + b(z.p), 'Giá trị một phần: ' + z.t + '\u00a0:\u00a0' + b(z.p) + ' = ' + b(z.u)], z.P + ' là ' + z.p + '. Một phần: ' + z.t + ' : ' + z.p + ' = ' + z.u + '. Số bé là ' + z.x + ', số lớn là ' + z.y + '.', { v: hinh38(z, h), k: z.a + '_' + z.c + '_' + z.t }); }; }
  function f38_phan(h) { return function () { var z = so38(h); return buoc('Số bé bằng ' + ps(z.a, z.c) + ' số lớn. Vẽ sơ đồ các phần bằng nhau thì:', ['Số bé có ' + b(z.a) + ' phần, số lớn có ' + b(z.c) + ' phần', z.P + ': ' + b(z.p)], 'Tử số là số phần của số bé: ' + z.a + '. Mẫu số là số phần của số lớn: ' + z.c + '. ' + z.P + ': ' + z.v + ' = ' + z.p + '.'); }; }
  function f38_xep(h) { return function () { var z = so38(h); return xep('Hai số có ' + z.T + ' là ' + z.t + ', tỉ số của số bé và số lớn là ' + ps(z.a, z.c) + '. Xếp các bước giải theo thứ tự:', [z.P + ': ' + z.v + '\u00a0=\u00a0' + z.p + ' (phần)', 'Giá trị một phần: ' + z.t + '\u00a0:\u00a0' + z.p + '\u00a0=\u00a0' + z.u, 'Số bé: ' + z.u + ' × ' + z.a + ' = ' + z.x, h ? 'Số lớn: ' + z.x + ' + ' + z.t + ' = ' + z.y : 'Số lớn: ' + z.t + ' − ' + z.x + ' = ' + z.y], 'Tìm số phần trước, rồi tìm giá trị một phần, sau đó tìm số bé và số lớn.'); }; }
  function f38_lan(h) { return function () { var k = rnd(2, 6), u = rnd(5, 30), p = h ? k - 1 : k + 1; return buoc('Hai số có ' + (h ? 'hiệu' : 'tổng') + ' là <b>' + p * u + '</b>, số lớn gấp ' + k + ' lần số bé.', ['Số bé: ' + p * u + ' : ' + b(p) + ' = ' + b(u), 'Số lớn: ' + b(u) + ' × ' + k + ' = ' + b(k * u)], 'Coi số bé là 1 phần thì số lớn là ' + k + ' phần, ' + (h ? 'hiệu là ' + k + ' − 1 = ' + p : 'tổng là 1 + ' + k + ' = ' + p) + ' phần. Số bé ' + u + ', số lớn ' + k * u + '.'); }; }
  function f38_thu(h) { return dsKQ('Thử lại xem hai số tìm được có đúng không:', function () { var z = so38(h), w = z.u + 1 + rnd(0, 2); return [cl(z.T) + ' ' + z.t + ', tỉ số ' + tt(z.a, z.c), z.x + ' và ' + z.y, [h ? z.x + 5 + ' và ' + (z.y + 5) : z.x + 1 + ' và ' + (z.y - 1), z.a * w + ' và ' + z.c * w]]; }, ': '); }
  function f38_noi(h) { return function () { var L = layK(function () { var z = so38(h); return [cl(z.T) + ' ' + z.t + ', tỉ số ' + tt(z.a, z.c), z.x + ' và ' + z.y]; }, 4, function (x, y) { return x[1] === y[1]; }); return noi('Nối với hai số cần tìm:', L, 'Tìm giá trị một phần trước. ' + L.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.'); }; }
  function a38_bai() { var K = pick(TT38), c = cap38(), u = rnd(3, 20); return buoc(K[0] + ' và ' + ha(K[1]) + ' ' + K[2] + ' tất cả ' + (c[0] + c[1]) * u + ' ' + K[3] + '. ' + K[4] + ' bằng ' + ps(c[0], c[1]) + ' ' + K[5] + '.', [K[0] + ': ' + b(c[0] * u) + ' ' + K[3], K[1] + ': ' + b(c[1] * u) + ' ' + K[3]], 'Tổng số phần: ' + c[0] + ' + ' + c[1] + ' = ' + (c[0] + c[1]) + '. Một phần: ' + (c[0] + c[1]) * u + ' : ' + (c[0] + c[1]) + ' = ' + u + '. Vậy có ' + c[0] * u + ' và ' + c[1] * u + ' ' + K[3] + '.'); }
  function a39_bai() { var K = pick(TT38), c = cap38(), u = rnd(3, 20), h = c[1] - c[0]; return buoc(K[1] + ' ' + K[2] + ' nhiều hơn ' + ha(K[0]) + ' ' + h * u + ' ' + K[3] + '. ' + K[4] + ' bằng ' + ps(c[0], c[1]) + ' ' + K[5] + '.', [K[0] + ': ' + b(c[0] * u) + ' ' + K[3], K[1] + ': ' + b(c[1] * u) + ' ' + K[3]], 'Hiệu số phần: ' + c[1] + ' − ' + c[0] + ' = ' + h + '. Một phần: ' + h * u + (h > 1 ? ' : ' + h + ' = ' + u : '') + '. Vậy có ' + c[0] * u + ' và ' + c[1] * u + ' ' + K[3] + '.'); }
  T2[38] = [f38_sd(0), f38_phan(0), f38_xep(0), f38_lan(0), f38_thu(0), f38_noi(0), a38_bai];
  T2[39] = [f38_sd(1), f38_phan(1), f38_xep(1), f38_lan(1), f38_thu(1), f38_noi(1), a39_bai];

  /* Bài 41. Tìm giá trị phần trăm của một số */
  function a41_buoc() { var p = pick([3, 4, 6, 7, 8, 12, 15, 18, 24, 30, 35, 45, 60, 65, 72, 80]), m = pick([200, 300, 400, 500, 600, 700, 800, 1200, 150, 250]); return bd('Tìm ' + p + '% của ' + S(m) + ':', ['1% của ' + S(m) + ' là ' + S(m) + ' : 100 = ' + b(m / 100), p + '% của ' + S(m) + ' là ' + b(m / 100) + ' × ' + p + ' = ' + b(m * p / 100)], 'Tìm 1% trước rồi nhân với ' + p + ': ' + n(m / 100) + ' × ' + p + ' = ' + n(m * p / 100) + '.'); }
  function a41_nham() { var m = rnd(2, 40) * 20, L = lay([[50, 2], [25, 4], [10, 10], [20, 5]], 3).sort(function (x, y) { return y[0] - x[0]; }); return bd('Tính nhẩm:', L.map(function (x) { return x[0] + '% của ' + S(m) + ' = ' + S(m) + ' : ' + x[1] + ' = ' + b(m / x[1]); }), L.map(function (x) { return x[0] + '% là một phần ' + (['', '', 'hai', '', 'tư', 'năm', '', '', '', '', 'mười'][x[1]]) + ', lấy ' + S(m) + ' : ' + x[1] + ' = ' + n(m / x[1]); }).join('; ') + '.'); }
  var a41_noi = noiKQ('Nối với kết quả đúng:', function () { var p = pick([10, 20, 25, 50, 5, 1, 30, 40]), m = rnd(1, 9) * 100; return [p + '% của ' + m, n(m * p / 100)]; });
  var a41_ss = ba3(function () { var t = rnd(0, 2), m = rnd(2, 9) * 10, p = rnd(2, 9) * 10, k = pick([10, 20, 40, 60]); if (t === 0 && p === m || t === 1 && p === k) return null; return t === 0 ? [p + '%\u00a0của\u00a0' + m, m + '%\u00a0của\u00a0' + p, p * m, p * m] : t === 1 ? [p + '%\u00a0của\u00a0' + m, k + '%\u00a0của\u00a0' + m, p, k] : [p + '%\u00a0của\u00a0' + m, S(m), p, 100]; }, 'Tìm giá trị phần trăm rồi so sánh.');
  var a41_ds = dsKQ('Thẻ nào đúng, thẻ nào sai?', function () { var p = pick([5, 10, 15, 20, 30, 40, 60, 75]), m = rnd(2, 30) * 20, r = m * p / 100; return [p + '% của ' + S(m), n(r), [n(r2(r * 10)), n(r2(r / 10)), n(m - p)].filter(function (x) { return x.charAt(0) !== '−'; })]; });
  var a41_bai = baiMot([
    function () { var p = pick([10, 20, 25, 30, 40, 45, 60, 75]), m = pick([20, 40, 60, 80, 100, 120, 200, 300, 400]); return ['Một trường có ' + m + ' học sinh giỏi, trong đó ' + p + '% là học sinh nữ. Trường đó có bao nhiêu học sinh giỏi là nữ?', m + ' : 100 × ' + p, m * p / 100, 'học sinh']; },
    function () { var p = pick([15, 20, 25, 35, 40, 60]), m = rnd(1, 9) * 100; return ['Kho có ' + m + ' kg gạo, trong đó ' + p + '% là gạo nếp. Kho có bao nhiêu ki-lô-gam gạo nếp?', m + ' : 100 × ' + p, m * p / 100, 'kg']; },
    function () { var p = pick([10, 20, 30, 40, 50]), m = rnd(2, 9) * 50; return ['Quyển sách dày ' + m + ' trang. ' + pick(NM) + ' đã đọc được ' + p + '% số trang. Bạn ấy đã đọc bao nhiêu trang?', m + ' : 100 × ' + p, m * p / 100, 'trang']; },
    function () { var p = pick([3, 4]), m = rnd(2, 9) * 100; return ['Nước biển ở một vùng chứa ' + p + '% muối. ' + m + ' kg nước biển như thế chứa bao nhiêu ki-lô-gam muối?', m + ' : 100 × ' + p, m * p / 100, 'kg']; }]);
  function a41_giam() { var g = rnd(4, 40) * 10, p = pick([10, 20, 30, 50, 5, 15]), k = pick(['Một chiếc áo', 'Một đôi giày', 'Một chiếc cặp', 'Một bộ sách', 'Một chiếc mũ bảo hiểm']); return bd(k + ' giá ' + g + ' nghìn đồng, được giảm giá ' + p + '%:', ['Số tiền được giảm: ' + g + ' : 100 × ' + p + ' = ' + b(g * p / 100) + ' (nghìn đồng)', 'Giá mới: ' + b(g - g * p / 100) + ' nghìn đồng'], g + ' : 100 × ' + p + ' = ' + n(g * p / 100) + '. Lấy giá cũ trừ đi số tiền được giảm: ' + g + ' − ' + n(g * p / 100) + ' = ' + n(r2(g - g * p / 100)) + ' (nghìn đồng).'); }
  T2[41] = [a41_buoc, a41_nham, a41_noi, a41_ss, a41_ds, a41_bai, a41_giam];

  /* Bài 42, 43. Máy tính cầm tay (màn hình dùng dấu chấm thay cho dấu phẩy) */
  function man(x) { return n(x).replace(/\s/g, '').replace(',', '.'); }
  function pt42() { var t = rnd(0, 3), a = tpk(2, 40, 1), c = rnd(2, 9), d = tpk(1, 9, 1); return t === 0 ? [a, '+', d, r2(a + d)] : t === 1 ? [r2(a + d), '−', d, a] : t === 2 ? [a, '×', c, r2(a * c)] : [r2(a * c), '÷', c, a]; }
  function a42_bam() { var x; do { x = pt42(); } while (x[1] !== '−' && x[1] !== '÷'); var L = [man(x[0]), x[1], man(x[2]), '=']; return xep('Muốn tính <b>' + n(x[0]) + ' ' + x[1].replace('÷', ':') + ' ' + n(x[2]) + '</b> bằng máy tính cầm tay thì bấm theo thứ tự nào?', L, 'Bấm số thứ nhất, phím phép tính, số thứ hai rồi phím =. Dấu phẩy thì bấm phím dấu chấm: ' + L.join(' '), { l: 'sym' }); }
  var a42_man = dong('Màn hình máy tính dùng dấu chấm thay cho dấu phẩy. Viết lại theo cách viết của mình:', function () { var x = tpk(1, 300, pick([1, 2, 3])); return ['Màn hình hiện <b>' + man(x) + '</b>, viết là ' + b(x), man(x) + ' viết là ' + n(x)]; }, 3, '', 1);
  function a42_ph() { var L = layK(function () { var x = pt42(); return [n(x[0]) + ' ' + x[1].replace('÷', ':') + ' ' + n(x[2]), man(x[0]) + ' ' + x[1] + ' ' + man(x[2])]; }, 4); return noi('Nối phép tính với các phím cần bấm (cuối cùng bấm phím <b>=</b>):', L, 'Dấu phẩy bấm phím dấu chấm, phép chia bấm phím ÷, cuối cùng bấm phím =.'); }
  function a42_hop() { var a = rnd(11, 40), c = rnd(3, 9), d = pick([-0.2, 0.1, 0.2, -0.1]), e = pick([-0.2, 0.1, 0.2, -0.1]), x = r2(a + d), y = r2(c + e), t = r2(x * y); return chon('Ước lượng rồi cho biết màn hình hiện số nào khi tính <b>' + n(x) + ' × ' + n(y) + '</b>.', man(t), lay([t * 10, t * 100, t / 10, t / 100], 2).map(function (z) { return man(r2(z)); }), n(x) + ' gần bằng ' + a + ', ' + n(y) + ' gần bằng ' + c + ' nên kết quả gần ' + a + ' × ' + c + ' = ' + a * c + '. Số đúng là ' + n(t) + '.', { l: 'sym' }); }
  function a42_hai() { var a = tpk(5, 30, 1), c = rnd(2, 9), d = tpk(1, 20, 1); return bd('Dùng máy tính cầm tay (không có máy thì đặt tính) để tính lần lượt:', [n(a) + ' × ' + c + ' = ' + b(a * c), 'Lấy kết quả cộng với ' + n(d) + ': ' + b(a * c) + ' + ' + n(d) + ' = ' + b(a * c + d)], n(a) + ' × ' + c + ' = ' + n(r2(a * c)) + '; ' + n(r2(a * c)) + ' + ' + n(d) + ' = ' + n(r2(a * c + d)) + '.'); }
  var a42_ds = dsai('máy tính cầm tay', ['Phím dấu chấm dùng để nhập dấu phẩy của số thập phân', 'Bấm phím = thì máy hiện kết quả', 'Nên ước lượng trước để biết kết quả có hợp lí không', 'Phím ÷ là phím phép chia', 'Bấm nhầm thì xoá rồi bấm lại', 'Phím % giúp tính phần trăm'], ['Máy tính không bao giờ cho kết quả sai dù bấm nhầm', 'Màn hình hiện 3.5 nghĩa là 35', 'Muốn tính 4 × 5 thì bấm phím = trước', 'Phím OFF dùng để bật máy', 'Phím × là phím phép cộng', 'Bấm 1.2 nghĩa là nhập số 12'], 'Dấu chấm trên máy là dấu phẩy của số thập phân. Bấm số thứ nhất, phép tính, số thứ hai rồi phím =. Bấm sai thì máy tính cũng ra kết quả sai.');
  T2[42] = [a42_bam, a42_man, a42_ph, a42_hop, a42_hai, a42_ds];
  function a43_pt() { var c = pick([20, 25, 40, 50, 80, 125, 200, 250]), p = rnd(2, 95), a = r2(c * p / 100); if (a % 1) return a43_pt(); return bd('Dùng máy tính cầm tay để tìm tỉ số phần trăm của ' + a + ' và ' + c + ':', ['Bấm ' + a + ' ÷ ' + c + ' =, máy hiện ' + b(a / c), 'Nhân với 100 rồi viết kí hiệu %: ' + bpt(p)], a + ' : ' + c + ' = ' + n(a / c) + ' = ' + p + '%.'); }
  function a43_gia() { var p = pick([5, 10, 15, 20, 25]), g = rnd(4, 60) * 10; return bd('Dùng máy tính cầm tay. Một món hàng giá ' + g + ' nghìn đồng, giảm giá ' + p + '%:', ['Bấm ' + g + ' × ' + p + ' ÷ 100 =, máy hiện ' + b(g * p / 100), 'Phải trả ' + g + ' − ' + b(g * p / 100) + ' = ' + b(g - g * p / 100) + ' (nghìn đồng)'], 'Số tiền được giảm là ' + n(g * p / 100) + ' nghìn đồng, phải trả ' + n(r2(g - g * p / 100)) + ' nghìn đồng.'); }
  function a43_tb() { var k = pick([3, 4, 5]), t = tpk(5, 9, 1), L, s; do { L = mang(1, k - 1).map(function () { return tpk(4, 10, 1); }); s = r2(t * k - tong(L)); } while (s < 4 || s > 10 || uniq(L.concat(s)).length < k); L.push(s); return bd('Dùng máy tính cầm tay để tìm điểm trung bình của ' + k + ' bài kiểm tra: ' + L.map(n).join('; ') + '.', ['Tổng số điểm: ' + b(t * k), 'Điểm trung bình: ' + b(t * k) + ' : ' + k + ' = ' + b(t)], L.map(n).join(' + ') + ' = ' + n(r2(t * k)) + '; ' + n(r2(t * k)) + ' : ' + k + ' = ' + n(t) + '.'); }
  T2[43] = [a43_pt, a43_gia, a43_tb, a42_man, a42_ph, a42_hop, a42_ds, a41_noi];

  /* Bài 47. Mét khối */
  var DV47 = [['m³', 'dm³', 1000, 1000000], ['dm³', 'cm³', 1000, 1000], ['m³', 'cm³', 1000000, 1000000]], DV47a = DV47.slice(0, 2);
  var a47_xuoi = doiX(DV47, 30), a47_nguoc = doiN(DV47, 30), a47_hai = doiH(DV47a), a47_ss = ssDv(DV47), a47_noi = noiDv('Nối hai số đo bằng nhau:', DV47, 9);
  var a47_ds = dsai('mét khối', ['1 m³ = 1 000 dm³', '1 m³ = 1 000 000 cm³', '1 m³ là thể tích hình lập phương cạnh 1 m', 'Bể chứa 1 m³ nước thì có 1 000 lít nước', 'Mét khối viết tắt là m³', '5 000 dm³ = 5 m³', 'Mét khối lớn hơn đề-xi-mét khối'], ['1 m³ = 100 dm³', '1 m³ = 10 dm³', 'Mét khối dùng để đo diện tích', '1 m³ = 100 lít nước', '2 m³ = 200 dm³', '1 cm³ lớn hơn 1 dm³', 'Mét khối viết tắt là m²'], '1 m³ = 1 000 dm³, 1 dm³ = 1 000 cm³. Vì 1 dm³ = 1 lít nên 1 m³ = 1 000 lít.');
  var a47_lit = dong('Biết 1 m³ = 1 000 dm³ và 1 dm³ = 1 lít. Viết số thích hợp:', function () { var x = pick([rnd(2, 20), tpk(0, 9, 1)]), t = rnd(0, 1); return t ? [n(x) + ' m³ nước = ' + b(x * 1000) + ' lít nước', n(x) + ' m³ = ' + n(r2(x * 1000)) + ' lít'] : [S(x * 1000) + ' lít nước = ' + b(x) + ' m³ nước', S(x * 1000) + ' lít = ' + n(x) + ' m³']; }, 2, '', 1);
  var rVat47 = lay5([['Thùng xe tải chở hàng', '18 m³'], ['Bể nước của gia đình', '2 m³'], ['Căn phòng học', '190 m³'], ['Hộp sữa nhỏ', '180 cm³'], ['Viên xúc xắc', '1 cm³'], ['Can nước to', '20 dm³'], ['Quả bóng đá', '5 dm³'], ['Chiếc hộp phấn', '600 cm³']], 4);
  function a47_vat() { var L = rVat47(); return noi('Nối mỗi vật với thể tích hợp lí:', L, 'Vật to thì dùng mét khối, vật vừa dùng đề-xi-mét khối, vật nhỏ dùng xăng-ti-mét khối. ' + cl(L.map(function (x) { return ha(x[0]) + ' khoảng ' + x[1]; }).join('; ')) + '.'); }
  T2[47] = [a47_xuoi, a47_nguoc, a47_hai, a47_ss, a47_noi, a47_ds, a47_lit, a47_vat];

  /* Bài 50, 52. Hình hộp chữ nhật */
  function a50_buoc() { var K = hop3(12), u = u25(), p = (K[0] + K[1]) * 2; return buoc('Tính diện tích xung quanh của hình hộp chữ nhật:', ['Chu vi đáy: (' + K[0] + ' + ' + K[1] + ') × 2 = ' + b(p) + ' (' + u + ')', 'Diện tích xung quanh: ' + b(p) + ' × ' + K[2] + ' = ' + b(p * K[2]) + ' (' + u + '²)'], 'Lấy chu vi đáy nhân với chiều cao: ' + p + ' × ' + K[2] + ' = ' + p * K[2] + ' (' + u + '²).', { v: hinhHop(K, u), k: K.join() }); }
  function a50_tp() { var K = hop3(10), p = (K[0] + K[1]) * 2 * K[2], d = K[0] * K[1]; return buoc('Hình hộp chữ nhật dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm có diện tích xung quanh là ' + p + ' cm²:', ['Diện tích một mặt đáy: ' + K[0] + ' × ' + K[1] + ' = ' + b(d) + ' (cm²)', 'Diện tích toàn phần: ' + p + ' + ' + b(d) + ' × 2 = ' + b(p + 2 * d) + ' (cm²)'], 'Diện tích toàn phần bằng diện tích xung quanh cộng diện tích hai mặt đáy: ' + p + ' + ' + 2 * d + ' = ' + (p + 2 * d) + ' (cm²).'); }
  function a50_loai() { var L = [['Dán giấy màu lên bốn mặt bên của hộp', 0], ['Quét sơn bốn bức tường phòng học', 0], ['Bọc giấy kín cả hộp quà', 1], ['Sơn tất cả các mặt của thùng gỗ có nắp', 1], ['Dán nhãn kín bốn mặt bên hộp bánh', 0], ['Dùng bìa làm một hộp có đủ sáu mặt', 1], ['Che rèm kín bốn phía của lều', 0], ['Làm hộp sắt kín có đáy và nắp', 1]], z; do { z = lay(L, 4); } while (uniq(z.map(function (x) { return x[1]; })).length < 2); return nhom('Việc nào cần tính diện tích xung quanh, việc nào cần tính diện tích toàn phần?', ['Diện tích xung quanh', 'Diện tích toàn phần'], z, 'Chỉ dùng bốn mặt bên thì tính diện tích xung quanh. Dùng đủ sáu mặt thì tính diện tích toàn phần.'); }
  var a50_ds = dsai('hình hộp chữ nhật', ['Hình hộp chữ nhật có 6 mặt, 12 cạnh, 8 đỉnh', 'Diện tích xung quanh là tổng diện tích bốn mặt bên', 'Muốn tính diện tích xung quanh, lấy chu vi đáy nhân với chiều cao', 'Diện tích toàn phần bằng diện tích xung quanh cộng diện tích hai đáy', 'Hai mặt đối diện bằng nhau', 'Diện tích toàn phần lớn hơn diện tích xung quanh'], ['Hình hộp chữ nhật có 8 mặt', 'Diện tích xung quanh là tổng diện tích sáu mặt', 'Muốn tính diện tích xung quanh, lấy diện tích đáy nhân với chiều cao', 'Diện tích toàn phần bằng diện tích xung quanh cộng diện tích một đáy', 'Sáu mặt của hình hộp chữ nhật luôn bằng nhau', 'Hình hộp chữ nhật có 6 đỉnh'], 'Diện tích xung quanh bằng chu vi đáy nhân với chiều cao. Cộng thêm hai mặt đáy thì được diện tích toàn phần.');
  T2[50] = [a50_buoc, a50_tp, a50_loai, a50_ds];
  function a52_buoc() { var K = hop3(12), u = u25(), d = K[0] * K[1]; return buoc('Tính thể tích hình hộp chữ nhật:', ['Diện tích đáy: ' + K[0] + ' × ' + K[1] + ' = ' + b(d) + ' (' + u + '²)', 'Thể tích: ' + b(d) + ' × ' + K[2] + ' = ' + b(d * K[2]) + ' (' + u + '³)'], 'Lấy chiều dài nhân chiều rộng rồi nhân với chiều cao: ' + K.join(' × ') + ' = ' + S(d * K[2]) + ' (' + u + '³).', { v: hinhHop(K, u), k: K.join() }); }
  function a52_cao() { var K = hop3(12), d = K[0] * K[1]; return so('Hình hộp chữ nhật có thể tích ' + S(d * K[2]) + ' cm³, diện tích mặt đáy ' + d + ' cm². Tính chiều cao.', K[2], 'cm', 'Thể tích = diện tích đáy × chiều cao nên chiều cao = ' + S(d * K[2]) + ' : ' + d + ' = <b>' + K[2] + ' cm</b>.'); }
  function a52_lit() { var K = hop3(12), v = K[0] * K[1] * K[2]; return buoc('Bể nước hình hộp chữ nhật dài ' + K[0] + ' dm, rộng ' + K[1] + ' dm, cao ' + K[2] + ' dm. Bể đầy thì có bao nhiêu lít nước?', ['Thể tích bể: ' + b(v) + ' dm³', 'Số lít nước: ' + b(v) + ' lít'], K.join(' × ') + ' = ' + S(v) + ' (dm³). Vì 1 dm³ = 1 lít nên bể chứa ' + S(v) + ' lít nước.'); }
  function a52_noi() { var L = layK(function () { var K = hop3(9); return ['Dài ' + K[0] + ' cm, rộng ' + K[1] + ' cm, cao ' + K[2] + ' cm', S(K[0] * K[1] * K[2]) + ' cm³']; }, 3, function (x, y) { return x[1] === y[1]; }); return noi('Nối mỗi hình hộp chữ nhật với thể tích của nó:', L, 'Thể tích bằng chiều dài nhân chiều rộng nhân chiều cao: ' + L.map(function (x) { return x[0].replace(/[^\d,]/g, '').split(',').join(' × ') + ' = ' + x[1]; }).join('; ') + '.'); }
  T2[52] = [a52_buoc, a52_cao, a52_lit, a52_noi];

  /* Bài 56. Các đơn vị đo thời gian */
  var DV56 = [['giờ', 'phút', 60, 60], ['phút', 'giây', 60, 1], ['ngày', 'giờ', 24, 1440], ['tuần lễ', 'ngày', 7, 10080], ['năm', 'tháng', 12], ['thế kỉ', 'năm', 100]];
  var a56_xuoi = doiX(DV56, 9), a56_nguoc = doiN(DV56, 9), a56_hai = doiH(DV56), a56_ss = ssDv([DV56[0], DV56[1], DV56[5]]), a56_noi = noiDv('Nối hai khoảng thời gian bằng nhau:', DV56, 6);
  function a56_thang() { var A = lay([1, 3, 5, 7, 8, 10, 12], 2), B = lay([4, 6, 9, 11], 2), I = A.map(function (x) { return ['Tháng ' + x, 0]; }).concat(B.map(function (x) { return ['Tháng ' + x, 1]; }), [['Tháng 2', 2]]); return nhom('Mỗi tháng có bao nhiêu ngày?', ['31 ngày', '30 ngày', '28 hoặc 29 ngày'], I, 'Các tháng 1, 3, 5, 7, 8, 10, 12 có 31 ngày. Các tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 ngày, năm nhuận có 29 ngày.'); }
  function a56_nhuan() { var T = lay(mang(476, 523).filter(function (x) { return x !== 500; }), 4), A = T.slice(0, 2), B = T.slice(2).map(function (x) { return String(x * 4 + rnd(1, 3)); }); return nhieu('Năm nào là <b>năm nhuận</b> (có 366 ngày)?', A.map(function (x) { return String(x * 4); }), B, 'Số chỉ năm (không tròn trăm) chia hết cho 4 là năm nhuận: ' + A.map(function (x) { return x * 4 + ' : 4 = ' + x; }).join('; ') + '. Còn ' + B.join(' và ') + ' không chia hết cho 4.'); }
  var rTK = tui([['Lý Thái Tổ dời đô ra Thăng Long năm 1010', 11], ['Ngô Quyền thắng giặc trên sông Bạch Đằng năm 938', 10], ['Hai Bà Trưng khởi nghĩa năm 40', 1], ['Quang Trung đại phá quân Thanh năm 1789', 18], ['Bác Hồ đọc Tuyên ngôn Độc lập năm 1945', 20], ['Chiến thắng Điện Biên Phủ năm 1954', 20], ['Lê Lợi lên ngôi vua năm 1428', 15], ['Trần Hưng Đạo thắng giặc trên sông Bạch Đằng năm 1288', 13], ['Bác Hồ sinh năm 1890', 19], ['Đất nước thống nhất năm 1975', 20], ['Nguyễn Du sinh năm 1765', 18], ['Văn Miếu Thăng Long được xây năm 1070', 11], ['Hội Gióng được ghi vào danh sách di sản thế giới năm 2010', 21]]);
  var LM56 = { 1: 'I', 10: 'X', 11: 'XI', 13: 'XIII', 15: 'XV', 18: 'XVIII', 19: 'XIX', 20: 'XX', 21: 'XXI' };
  function a56_tk() { var x = rTK(), y = +/\d+$/.exec(x[0])[0], k = x[1]; return so(x[0] + '. Năm đó thuộc <b>thế kỉ thứ mấy</b>?', k, '', 'Thế kỉ thứ ' + (k === 1 ? 'nhất' : k) + ' bắt đầu từ năm ' + ((k - 1) * 100 + 1) + ' đến hết năm ' + k * 100 + ' nên năm ' + y + ' thuộc <b>thế kỉ ' + k + '</b> (sách hay viết là thế kỉ ' + LM56[k] + ').'); }
  var a56_tp = dong('Viết số thích hợp:', function () { var K = pick([['giờ', 'phút', 60], ['phút', 'giây', 60]]), t = rnd(0, 1), x = pick([[1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 3], [3, 4], [1, 10], [2, 5]]), v = pick([0.5, 1.5, 2.5, 0.1, 0.2, 0.25, 1.2, 0.75, 3.5]); return t ? [ps(x[0], x[1]) + ' ' + K[0] + ' = ' + b(60 * x[0] / x[1]) + ' ' + K[1], ps(x[0], x[1]) + ' ' + K[0] + ' = ' + 60 * x[0] / x[1] + ' ' + K[1]] : [n(v) + ' ' + K[0] + ' = ' + b(60 * v) + ' ' + K[1], n(v) + ' ' + K[0] + ' = ' + n(60 * v) + ' ' + K[1]]; }, 3, '1 giờ = 60 phút, 1 phút = 60 giây nên lấy 60 nhân với số đo.');
  T2[56] = [a56_xuoi, a56_nguoc, a56_hai, a56_ss, a56_noi, a56_thang, a56_nhuan, a56_tk, a56_tp];

  /* Bài 57, 58. Cộng, trừ, nhân, chia số đo thời gian */
  var U57 = [['giờ', 'phút'], ['phút', 'giây'], ['giờ', 'phút']];
  function tg(a, c, U) { return a + ' ' + U[0] + (c ? ' ' + c + ' ' + U[1] : ''); }
  function btg(a, c, U) { return b(a) + ' ' + U[0] + ' ' + b(c) + ' ' + U[1]; }
  function a57_doi() { var U = pick(U57), L = layK(function () { var a = rnd(1, 4), c = rnd(1, 55); return [a * 60 + c, a, c]; }, 2); return buoc('Đổi ra ' + U[0] + ' và ' + U[1] + ':', L.map(function (x) { return x[0] + ' ' + U[1] + ' = ' + btg(x[1], x[2], U); }), '60 ' + U[1] + ' = 1 ' + U[0] + '. ' + L.map(function (x) { return x[0] + ' : 60 được ' + x[1] + ', dư ' + x[2]; }).join('; ') + '.'); }
  function a57_cong() { var U = pick(U57), a = rnd(1, 9), c = rnd(20, 55), d = rnd(1, 6), e = rnd(65 - c > 5 ? 65 - c : 5, 58); if (c + e <= 60) e = Math.min(59, 65 - c + rnd(0, 5)); if (c + e <= 60) return null; return buoc('Tính:', [tg(a, c, U) + ' + ' + tg(d, e, U) + ' = ' + btg(a + d, c + e, U), '= ' + btg(a + d + 1, c + e - 60, U)], 'Cộng riêng từng đơn vị được ' + tg(a + d, c + e, U) + '. Vì ' + (c + e) + ' ' + U[1] + ' = 1 ' + U[0] + ' ' + (c + e - 60) + ' ' + U[1] + ' nên kết quả là ' + tg(a + d + 1, c + e - 60, U) + '.'); }
  function a57_tru() { var U = pick(U57), a = rnd(4, 12), d = rnd(1, a - 2), e = rnd(20, 58), c = rnd(3, e - 2); return buoc('Tính (đổi 1 ' + U[0] + ' thành 60 ' + U[1] + ' để trừ được):', [tg(a, c, U) + ' = ' + (a - 1) + ' ' + U[0] + ' ' + b(c + 60) + ' ' + U[1], (a - 1) + ' ' + U[0] + ' ' + b(c + 60) + ' ' + U[1] + ' − ' + tg(d, e, U) + ' = ' + btg(a - 1 - d, c + 60 - e, U)], c + ' ' + U[1] + ' bé hơn ' + e + ' ' + U[1] + ' nên mượn 1 ' + U[0] + ' = 60 ' + U[1] + ': ' + tg(a - 1, c + 60, U) + ' − ' + tg(d, e, U) + ' = ' + tg(a - 1 - d, c + 60 - e, U) + '.'); }
  function a57_de() { var U = pick([['giờ', 'phút'], ['phút', 'giây'], ['năm', 'tháng'], ['ngày', 'giờ']]), g = U[0] === 'năm' ? 11 : U[0] === 'ngày' ? 23 : 55, t = Math.random() < 0.5, a = rnd(4, 12), c = rnd(4, g), d = rnd(1, a - 1), e = t ? rnd(1, g - c) : rnd(1, c - 1); if (t && g - c < 1) return a57_de(); return buoc('Tính:', [tg(a, c, U) + (t ? ' + ' : ' − ') + tg(d, e, U) + ' = ' + btg(t ? a + d : a - d, t ? c + e : c - e, U)], (t ? 'Cộng' : 'Trừ') + ' riêng từng đơn vị: ' + a + (t ? ' + ' : ' − ') + d + ' = ' + (t ? a + d : a - d) + ' (' + U[0] + '); ' + c + (t ? ' + ' : ' − ') + e + ' = ' + (t ? c + e : c - e) + ' (' + U[1] + ').'); }
  var VIEC57 = [['Xe khách khởi hành lúc ', ' và đi hết ', 'Xe đến nơi lúc'], ['Cả nhà bắt đầu leo núi lúc ', ' và leo hết ', 'Cả nhà lên đến đỉnh lúc'], ['Buổi biểu diễn bắt đầu lúc ', ' và kéo dài ', 'Buổi biểu diễn kết thúc lúc'], ['Tàu hoả rời ga lúc ', ' và chạy hết ', 'Tàu đến ga sau lúc']];
  function a57_den() { var K = pick(VIEC57), a = rnd(6, 14), c = rnd(1, 11) * 5, d = rnd(1, 3), e = rnd(1, 11) * 5, t = (a + d) * 60 + c + e, N1 = ['giờ', 'phút']; if (c + e === 60) return a57_den(); return buoc(K[0] + tg(a, c, N1) + K[1] + tg(d, e, N1) + '.', [K[2] + ' ' + btg(Math.floor(t / 60), t % 60, N1)], tg(a, c, N1) + ' + ' + tg(d, e, N1) + ' = ' + (c + e > 59 ? tg(a + d, c + e, N1) + ' = ' : '') + tg(Math.floor(t / 60), t % 60, N1) + '.'); }
  function a57_lau() { var a = rnd(7, 15), c = rnd(0, 11) * 5, l = rnd(8, 35) * 5, t = a * 60 + c + l, N1 = ['giờ', 'phút'], g = Math.floor(l / 60), K = pick([['Trận bóng', 'bắt đầu', 'kết thúc'], ['Chuyến xe', 'khởi hành', 'đến nơi'], ['Bộ phim', 'bắt đầu', 'kết thúc'], ['Buổi tham quan', 'bắt đầu', 'kết thúc']]); if (g < 1 || l % 60 === 0) return a57_lau(); return buoc(K[0] + ' ' + K[1] + ' lúc ' + tg(a, c, N1) + ' và ' + K[2] + ' lúc ' + tg(Math.floor(t / 60), t % 60, N1) + '. Hỏi ' + K[0].toLowerCase() + ' kéo dài bao lâu?', [btg(g, l % 60, N1)], 'Lấy giờ ' + K[2] + ' trừ đi giờ ' + K[1] + ': ' + tg(Math.floor(t / 60), t % 60, N1) + ' − ' + tg(a, c, N1) + ' = ' + tg(g, l % 60, N1) + '.'); }
  function a57_dh() { var h = rnd(1, 9), m = rnd(0, 11) * 5, d = rnd(3, 11) * 5, t = h * 60 + m + d, N1 = ['giờ', 'phút']; if (t % 60 === 0) return a57_dh(); return buoc('Đồng hồ chỉ giờ bắt đầu học bài. Học xong sau ' + d + ' phút thì lúc đó là mấy giờ?', [btg(Math.floor(t / 60), t % 60, N1)], 'Đồng hồ chỉ ' + tg(h, m, N1) + '. ' + tg(h, m, N1) + ' + ' + d + ' phút = ' + tg(Math.floor(t / 60), t % 60, N1) + '.', { v: V('dh', h, m), k: h + ':' + m + '+' + d }); }
  var a57_ds = dsKQ('Tính ra nháp. Thẻ nào đúng, thẻ nào sai?', function () { var N1 = ['giờ', 'phút'], a = rnd(2, 6), c = rnd(35, 55), d = rnd(1, 3), e = rnd(28, 50), t = c + e - 60; if (t <= 0) return null; return Math.random() < 0.5 ? [tg(a, c, N1) + ' + ' + tg(d, e, N1), tg(a + d + 1, t, N1), [tg(a + d, t, N1), tg(a + d + 1, t + 60, N1)]] : [tg(a + d + 1, t, N1) + ' − ' + tg(d, e, N1), tg(a, c, N1), [tg(a + 1, Math.abs(t - e), N1), tg(a + 1, c, N1)]]; });
  T2[57] = [a57_doi, a57_cong, a57_tru, a57_de, a57_den, a57_lau, a57_dh, a57_ds];
  function a58_nhan() { var U = pick(U57), a = rnd(1, 5), k = rnd(2, 6), c, z = 0; do { c = rnd(11, 58); } while (z++ < 99 && (c * k < 61 || c * k % 60 === 0)); var t = c * k, g = Math.floor(t / 60); return buoc('Tính:', [tg(a, c, U) + ' × ' + k + ' = ' + btg(a * k, t, U), '= ' + btg(a * k + g, t % 60, U)], 'Nhân riêng từng đơn vị được ' + tg(a * k, t, U) + '. Vì ' + t + ' ' + U[1] + ' = ' + tg(g, t % 60, U) + ' nên kết quả là ' + tg(a * k + g, t % 60, U) + '.'); }
  function a58_de() { var U = pick([['giờ', 'phút'], ['phút', 'giây']]), k = rnd(2, 6), t = Math.random() < 0.5, a = rnd(1, 9), c = rnd(2, Math.floor(58 / k)); return t ? buoc('Tính:', [tg(a, c, U) + ' × ' + k + ' = ' + btg(a * k, c * k, U)], 'Nhân số đo của từng đơn vị với ' + k + ': ' + a + ' × ' + k + ' = ' + a * k + '; ' + c + ' × ' + k + ' = ' + c * k + '.') : buoc('Tính:', [tg(a * k, c * k, U) + ' : ' + k + ' = ' + btg(a, c, U)], 'Chia số đo của từng đơn vị cho ' + k + ': ' + a * k + ' : ' + k + ' = ' + a + '; ' + c * k + ' : ' + k + ' = ' + c + '.'); }
  function a58_chia() { var U = pick(U57), k = rnd(2, 5), a = rnd(1, 4), r = rnd(1, k - 1), c, z = 0; do { c = rnd(12, 58); } while (z++ < 200 && (c * k - r * 60 < 1 || c * k - r * 60 > 59)); if (z > 199) return a58_chia(); var m = c * k - r * 60, h = a * k + r; return buoc('Tính ' + tg(h, m, U) + ' : ' + k + ' theo từng bước:', [h + ' ' + U[0] + ' : ' + k + ' = ' + b(a) + ' ' + U[0] + ', dư ' + b(r) + ' ' + U[0], b(r) + ' ' + U[0] + ' ' + m + ' ' + U[1] + ' = ' + b(r * 60 + m) + ' ' + U[1], b(r * 60 + m) + ' ' + U[1] + ' : ' + k + ' = ' + b(c) + ' ' + U[1]], 'Phần dư ' + r + ' ' + U[0] + ' đổi ra ' + r * 60 + ' ' + U[1] + ' rồi gộp với ' + m + ' ' + U[1] + ' để chia tiếp. Kết quả: ' + tg(a, c, U) + '.'); }
  function a58_bai() { var N1 = ['giờ', 'phút'], k = rnd(3, 6), a = rnd(1, 2), c = rnd(2, 9) * 5, t = (a * 60 + c) * k, g = Math.floor(t / 60), K = pick([['Bác thợ may xong một bộ quần áo hết ', 'May ' + k + ' bộ như thế hết'], ['Một ô tô chạy một chuyến hết ', 'Chạy ' + k + ' chuyến như thế hết'], ['Làm xong một chiếc đèn lồng hết ', 'Làm ' + k + ' chiếc như thế hết'], ['Mỗi buổi tập bơi kéo dài ', k + ' buổi tập như thế kéo dài']]); if (t % 60 === 0) return a58_bai(); return buoc(K[0] + tg(a, c, N1) + '.', [K[1] + ' ' + btg(g, t % 60, N1)], tg(a, c, N1) + ' × ' + k + ' = ' + tg(a * k, c * k, N1) + (c * k > 59 ? ' = ' + tg(g, t % 60, N1) : '') + '.'); }
  function a58_deu() { var N1 = ['giờ', 'phút'], k = rnd(3, 6), c = rnd(11, 55), t = c * k; if (t < 61 || t % 60 === 0) return a58_deu(); var K = pick([['Người thợ làm ' + k + ' sản phẩm hết ', 'Trung bình làm một sản phẩm hết'], ['Vận động viên chạy ' + k + ' vòng hồ hết ', 'Trung bình chạy một vòng hết'], ['Bạn Mai giải ' + k + ' đề toán hết ', 'Trung bình giải một đề hết']]); return buoc(K[0] + tg(Math.floor(t / 60), t % 60, N1) + '.', ['Đổi ra phút: ' + b(t) + ' phút', K[1] + ' ' + b(c) + ' phút'], tg(Math.floor(t / 60), t % 60, N1) + ' = ' + t + ' phút; ' + t + ' : ' + k + ' = ' + c + ' (phút).'); }
  function a58_tp() { var L = layK(function () { var U = pick(['giờ', 'phút', 'giây']), a = pick([1.5, 2.5, 3.5, 1.2, 2.4, 3.6, 4.5, 0.5]), k = rnd(2, 6), t = Math.random() < 0.5; return [t ? n(a) + ' ' + U + ' × ' + k : n(r2(a * k)) + ' ' + U + ' : ' + k, t ? r2(a * k) : a, U]; }, 2); return bd('Số đo viết dưới dạng số thập phân thì tính như với số thập phân:', L.map(function (x) { return x[0] + ' = ' + b(x[1]) + ' ' + x[2]; }), L.map(function (x) { return x[0] + ' = ' + n(x[1]) + ' ' + x[2]; }).join('; ') + '.'); }
  var a58_ds = dsKQ('Tính ra nháp. Thẻ nào đúng, thẻ nào sai?', function () { var N1 = ['giờ', 'phút'], a = rnd(1, 4), k = rnd(2, 5), c = rnd(12, 50), t = c * k, g = Math.floor(t / 60); if (!g || t % 60 === 0) return null; return [tg(a, c, N1) + ' × ' + k, tg(a * k + g, t % 60, N1), [tg(a * k, t % 60, N1), tg(a + g, t % 60, N1), tg(a * k + g, (t + 10) % 60 || 5, N1)]]; });
  T2[58] = [a58_nhan, a58_de, a58_chia, a58_bai, a58_deu, a58_tp, a58_ds];

  /* Bài 60, 61, 73. Vận tốc, quãng đường, thời gian */
  var GIO61 = [[6, 0.1], [12, 0.2], [15, 0.25], [18, 0.3], [24, 0.4], [30, 0.5], [36, 0.6], [42, 0.7], [45, 0.75], [48, 0.8], [54, 0.9]];
  var a61_doi = dong('Đổi ra giờ, viết dưới dạng số thập phân:', function () { var x = pick(GIO61), g = pick([0, 0, 1, 2]); return [(g ? g + ' giờ ' : '') + x[0] + ' phút = ' + b(g + x[1]) + ' giờ', (g ? g + ' giờ ' : '') + x[0] + ' phút = ' + n(r2(g + x[1])) + ' giờ']; }, 3, 'Lấy số phút chia cho 60, ví dụ 30 : 60 = 0,5.', 1);
  var DI61 = [['Một người đi bộ', [4, 5, 6]], ['Một người đi xe đạp', [10, 12, 14, 15, 16]], ['Một xe máy đi', [30, 32, 36, 40, 45]], ['Một ô tô đi', [45, 50, 52, 54, 60, 64, 70, 80]]];
  function a61_buoc() { var K = pick(DI61), v = pick(K[1]), x, z = 0; do { x = pick(GIO61); } while (z++ < 99 && (v * x[0] / 60 * 10) % 1); var g = pick([0, 1]), t = r2(g + x[1]); return bd(K[0] + ' với vận tốc ' + v + ' km/h trong ' + (g ? g + ' giờ ' : '') + x[0] + ' phút. Tính quãng đường:', ['Đổi: ' + (g ? g + ' giờ ' : '') + x[0] + ' phút = ' + b(t) + ' giờ', 'Quãng đường: ' + v + ' × ' + b(t) + ' = ' + b(v * t) + ' (km)'], 'Vận tốc tính theo giờ nên phải đổi thời gian ra giờ: ' + v + ' × ' + n(t) + ' = ' + n(r2(v * t)) + ' (km).'); }
  var rHop61 = lay5([['Người đi bộ', '5 km/h'], ['Người đi xe đạp', '15 km/h'], ['Xe máy đi trong phố', '35 km/h'], ['Ô tô trên đường cao tốc', '90 km/h'], ['Máy bay chở khách', '850 km/h'], ['Con rùa bò', '0,3 km/h'], ['Tàu cao tốc', '300 km/h']], 4);
  function a61_hop() { var L = rHop61(); return noi('Nối với vận tốc hợp lí:', L, 'Càng đi nhanh thì vận tốc càng lớn: ' + L.map(function (x) { return ha(x[0]) + ' khoảng ' + x[1]; }).join('; ') + '.'); }
  function a61_den() { var K = pick([['Một ô tô', [40, 45, 50, 60]], ['Một xe máy', [30, 35, 40]], ['Một người đi xe đạp', [12, 14, 15]]]), v = pick(K[1]), t = rnd(2, 4), h = rnd(6, 10), m = pick([0, 0, 15, 30]); return buoc(K[0] + ' khởi hành lúc ' + tg(h, m, ['giờ', 'phút']) + ', đi quãng đường ' + v * t + ' km với vận tốc ' + v + ' km/h.', ['Thời gian đi: ' + v * t + ' : ' + v + ' = ' + b(t) + ' (giờ)', 'Đến nơi lúc ' + b(h + t) + ' giờ' + (m ? ' ' + m + ' phút' : '')], 'Thời gian bằng quãng đường chia cho vận tốc: ' + v * t + ' : ' + v + ' = ' + t + ' (giờ). ' + tg(h, m, ['giờ', 'phút']) + ' + ' + t + ' giờ = ' + tg(h + t, m, ['giờ', 'phút']) + '.'); }
  var a61_ds = dsKQ('Quãng đường, thời gian và vận tốc có khớp nhau không?', function () { var v = pick([12, 15, 30, 40, 45, 50, 60]), t = rnd(2, 5); return ['Đi ' + v * t + ' km trong ' + t + ' giờ', v + ' km/h', [S(v * t * t) + ' km/h', v + 5 + ' km/h', v * t - t + ' km/h']]; }, ': ');
  function a60_ba() { var K = pick(DI61), v = pick(K[1]), t = rnd(2, 5), c = rnd(0, 2), L = [['Vận tốc', v, 'km/h'], ['Thời gian', t, 'giờ'], ['Quãng đường', v * t, 'km']], g = [v * t + ' : ' + t + ' = ' + v + ' (km/h)', v * t + ' : ' + v + ' = ' + t + ' (giờ)', v + ' × ' + t + ' = ' + v * t + ' (km)']; return buoc(K[0].replace(/ đi$/, '') + ' đi đều. Tìm số còn thiếu:', L.map(function (x, i) { return x[0] + ': ' + (i === c ? b(x[1]) : x[1]) + ' ' + x[2]; }), ['Vận tốc bằng quãng đường chia cho thời gian', 'Thời gian bằng quãng đường chia cho vận tốc', 'Quãng đường bằng vận tốc nhân với thời gian'][c] + ': ' + g[c] + '.'); }
  T2[60] = [a61_doi, a61_buoc, a60_ba];
  T2[61] = [a61_hop, a61_doi, a61_buoc, a61_den, a61_ds, a60_ba, a60_ct, a59_noi, a60_ms];

  /* Bài 63. Thu thập, phân loại, sắp xếp các số liệu */
  function hangHinh(L, r) { return '<div style="display:grid;grid-template-columns:repeat(' + r + ',minmax(30px,46px));justify-content:center;gap:6px;font-size:28px;line-height:1.2;text-align:center">' + L.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>'; }
  function a63_dem() { var K = pick([['quả', ['🍎', 'táo'], ['🍊', 'cam'], ['🍌', 'chuối'], ['🍇', 'nho']], ['con vật', ['🐶', 'chó'], ['🐱', 'mèo'], ['🐟', 'cá'], ['🐰', 'thỏ']]]), C = lay(K.slice(1), 3), L = lay(mang(2, 8), 3), D = shuffle(L.reduce(function (a, x, i) { return a.concat(new Array(x).fill(C[i][0])); }, [])); return buoc('Mỗi bạn chọn một ' + K[0] + ' mình thích nhất. Đếm rồi ghi lại số liệu:', C.map(function (c, i) { return c[0] + ' ' + cl(c[1]) + ': ' + b(L[i]) + ' bạn'; }), C.map(function (c, i) { return c[1] + ' ' + L[i]; }).join(', ') + '. Tất cả có ' + tong(L) + ' bạn. Đếm xong nên cộng lại để kiểm tra.', { v: hangHinh(D, 7), k: D.join('') }); }
  var rThu63 = lay5([['Chiều cao của các bạn trong tổ', 'dùng thước để đo'], ['Cặp sách của mỗi bạn nặng bao nhiêu', 'dùng cân để cân'], ['Mỗi buổi sáng trời nóng, lạnh bao nhiêu độ', 'đọc trên nhiệt kế'], ['Thời gian chạy 60 m', 'dùng đồng hồ bấm giây'], ['Môn thể thao các bạn thích', 'hỏi từng bạn rồi ghi lại'], ['Số xe đi qua cổng trường', 'đứng quan sát và đếm'], ['Dân số các tỉnh', 'tra trong sách, báo']], 4);
  function a63_thu() { var L = rThu63(); return noi('Muốn có số liệu thì làm thế nào?', L, L.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.'); }
  function a63_loai() { var n1 = rnd(2, 3), A = lay(['Cao ' + rnd(131, 149) + ' cm', 'Nặng ' + rnd(28, 40) + ' kg', rnd(28, 38) + ' học sinh', 'Nhiệt độ ' + rnd(18, 34) + ' °C', 'Chạy hết ' + rnd(11, 15) + ' giây', rnd(5, 30) + ' quyển sách', rnd(3, 15) + ' điểm 10'], n1), B = lay(['Thích màu xanh', 'Quả xoài', 'Môn bóng đá', 'Trời nắng', 'Đi bộ đến trường', 'Thích đọc truyện', 'Môn Toán'], 5 - n1); return nhom('Thông tin nào là <b>số liệu</b>?', ['Là số liệu', 'Không phải số liệu'], A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x, 1]; })), 'Số liệu là thông tin ghi bằng số: ' + A.map(ha).join(', ') + '.'); }
  function a63_day() { var K = pick([['số cây năm tổ trồng được', 5, 30], ['số quyển sách năm bạn đọc trong hè', 3, 25], ['nhiệt độ (°C) lúc 7 giờ sáng của năm ngày', 14, 32], ['số điểm 10 của năm bạn trong tháng', 2, 18]]), L = lay(mang(K[1], K[2]), 5), i = rnd(1, 4), T = ['nhất', 'hai', 'ba', 'tư', 'năm']; return buoc('Dãy số liệu về ' + K[0] + ': <b>' + L.join('; ') + '</b>.', ['Số liệu thứ ' + T[i] + ' là ' + b(L[i]), 'Số liệu lớn nhất là ' + b(Math.max.apply(null, L)), 'Số liệu bé nhất là ' + b(Math.min.apply(null, L))], 'Đếm từ trái sang phải, số liệu thứ ' + T[i] + ' là ' + L[i] + '. Xếp từ bé đến lớn: ' + L.slice().sort(function (x, y) { return x - y; }).join('; ') + '.'); }
  function a63_bang() { var K = pick([['Số vé xem phim bán được', 'vé', ['Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'], 60, 190], ['Số ki-lô-gam gạo bán được', 'kg', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư'], 40, 160], ['Số lượt mượn sách', 'lượt', ['Lớp 5A', 'Lớp 5B', 'Lớp 5C'], 20, 95]]), L = lay(mang(K[3], K[4]), 3), o = lay([0, 1, 2], 2), t = rnd(0, 1); if (!t && L[o[0]] < L[o[1]]) o.reverse(); var r = t ? L[o[0]] + L[o[1]] : L[o[0]] - L[o[1]]; return so(K[0] + ' ghi trong bảng. ' + (t ? K[2][o[0]] + ' và ' + K[2][o[1]].replace(/^Lớp/, 'lớp') + ' có tất cả bao nhiêu ' + K[1] + '?' : K[2][o[0]] + ' nhiều hơn ' + K[2][o[1]].replace(/^Lớp/, 'lớp') + ' bao nhiêu ' + K[1] + '?'), r, K[1], L[o[0]] + (t ? ' + ' : ' − ') + L[o[1]] + ' = <b>' + r + ' ' + K[1] + '</b>.', tableHTML([K[2], L]), { k: L.join() + o.join() + t }); }
  T2[63] = [a63_dem, a63_thu, a63_loai, a63_day, a63_bang];

  /* Bài 65. Tỉ số của số lần lặp lại một sự kiện so với tổng số lần thực hiện */
  function a65_day() { var T = 10, k = rnd(2, 8), t = Math.random() < 0.5, D = shuffle(new Array(k).fill(t ? 'S' : '🔴').concat(new Array(T - k).fill(t ? 'N' : '🔵'))); return buoc(t ? 'Tung một đồng xu 10 lần, ghi lại kết quả (S là mặt sấp, N là mặt ngửa):' : 'Lấy một quả bóng, xem màu rồi bỏ lại vào túi. Làm 10 lần được kết quả:', ['Số lần được ' + (t ? 'mặt sấp' : 'bóng đỏ') + ': ' + b(k), 'Tỉ số của số lần được ' + (t ? 'mặt sấp' : 'bóng đỏ') + ' và tổng số lần: ' + ot(k, T)], 'Đếm được ' + k + ' lần trong tất cả 10 lần nên tỉ số là ' + ps(k, T) + '.', { v: hangHinh(D, 5), k: D.join('') }); }
  function a65_xx() { var T = pick([12, 20, 24, 30, 36, 50]), m = rnd(1, 6), k = rnd(2, Math.round(T / 3)); return buoc('Gieo một xúc xắc ' + T + ' lần, mặt này xuất hiện ' + k + ' lần. Viết tỉ số của số lần xuất hiện mặt ' + m + ' chấm và tổng số lần gieo (chưa cần rút gọn):', ['Tỉ số là ' + op(k, T)], 'Tử số là số lần xuất hiện mặt ' + m + ' chấm: ' + k + '. Mẫu số là tổng số lần gieo: ' + T + '.', { v: V('xx', String(m)), k: m + '_' + k + '_' + T }); }
  function a65_bang() { var L = lay(mang(2, 12), 3), C = ['đỏ', 'xanh', 'vàng'], i = rnd(0, 2), T = tong(L); return buoc('Lấy một quả bóng, xem màu rồi bỏ lại vào túi. Làm nhiều lần được bảng kết quả:', ['Tổng số lần lấy bóng: ' + b(T), 'Tỉ số của số lần lấy được bóng ' + C[i] + ' và tổng số lần: ' + op(L[i], T)], L.join(' + ') + ' = ' + T + '. Bóng ' + C[i] + ' có ' + L[i] + ' lần nên tỉ số là ' + ps(L[i], T) + ' (chưa cần rút gọn).', { v: tableHTML([['Màu bóng', 'Đỏ', 'Xanh', 'Vàng'], ['Số lần'].concat(L)]), k: L.join() + i }); }
  function a65_noi() { var a = rnd(2, 9), c = rnd(11, 19), T = lay([10, 20, 25, 30, 40, 50], 3), L = lay([[a, T[0]], [a, T[1]], [c, T[1] > c ? T[1] : 50], [a, T[2]], [c, 60]], 4); if (uniq(L.map(function (x) { return x[0] / x[1]; })).length < 4) return a65_noi(); return noi('Nối với tỉ số của số lần xảy ra và tổng số lần:', L.map(function (x) { return [x[0] + ' lần trong ' + x[1] + ' lần', tt(x[0], x[1])]; }), 'Số lần xảy ra là tử số, tổng số lần thực hiện là mẫu số.'); }
  var a65_ds = dsKQ('Tỉ số của số lần xảy ra và tổng số lần thực hiện viết đúng chưa?', function () { var T = pick([15, 20, 25, 30, 40, 50]), v = pick([['Tung đồng xu ', ' lần sấp', 0.35, 0.65], ['Gieo xúc xắc ', ' lần mặt 6 chấm', 0.1, 0.3], ['Ném bóng ', ' lần trúng rổ', 0.2, 0.85]]), k = rnd(Math.ceil(T * v[2]), Math.floor(T * v[3])); if (2 * k === T) return null; return [v[0] + T + ' lần, ' + k + v[1], tt(k, T), [tt(T, k), tt(k, T - k), tt(T - k, T)]]; }, ': ');
  function a65_rut() { var x = ptg([2, 3, 4, 5]), m = rnd(3, 10), T = x[1] * m, k = x[0] * m; return buoc(pick(NM) + ' ném bóng vào rổ ' + T + ' lần, có ' + k + ' lần trúng. Viết tỉ số của số lần trúng và tổng số lần ném rồi rút gọn:', ['Tỉ số: ' + ot(k, T) + ' = ' + ot(x[0], x[1])], 'Cùng chia tử số và mẫu số cho ' + m + ': ' + ps(k, T) + ' = ' + ps(x[0], x[1]) + '.'); }
  T2[65] = [a65_day, a65_xx, a65_bang, a65_noi, a65_ds, a65_rut];

  /* Các bài luyện tập chung, ôn tập: dùng lại dạng câu của những bài trong phần ấy (chỉ nối vào chính bài ôn) */
  var ON5 = {
    9: [a1_ss, a1_tong, a2_tim, a2_bt, a2_bai, a3_rut, a3_ss, a5_ds, a5_bai, a6_noi, a6_stn, a7_ra, a7_ss, a4_nhom, a4_mau, a8_goc, a8_cn],
    14: [a10_hang, a10_noi, a10_viet, a10_tia, a11_ba, a11_nhom, a11_chay, a12_hai, a12_noi, a12_ss, a13_ba, a13_noi, a13_ds],
    18: [a12_hai, a12_ds, a15_khu, a16_dien, a17_uoc],
    24: [a19_tt, a19_bai, a20_tim, a20_tt, a20_bai, a21_dem, a21_ds, a21_bai, a22_chuyen, a22_noi, a22_bai, a23_dich, a23_bang],
    28: [a25_goc, a25_nua, a26_ct, a27_ct],
    29: [a25_buoc, a25_vuong, a25_goc, a25_bai, a26_buoc, a26_vuong, a26_bai, a26_ds, a27_buocCv, a27_buocS, a27_cv],
    30: [a10_phan, a10_do, a10_viet, a11_bang, a11_giua, a11_ba, a12_mot, a12_tach, a13_buoc, a13_chon, a13_doi],
    31: [a19_khong, a19_ds, a20_khong, a20_nham, a20_noi, a21_tt, a21_noi, a22_stn, a22_tim, a22_ds, a23_bon, a23_tim, a23_bai],
    32: [a25_goc, a25_ds, a25_nua, a26_ds, a26_vuong, a27_rd, a27_ds, a27_diem, a8_hinh, a8_goc],
    33: [a8_cn, a8_vuong, a8_ct, a25_dv, a25_bai, a26_dv, a26_tong, a26_bai, a27_cv, a27_buocS],
    34: [a12_hai, a12_noi, a12_ss, a12_ds, a16_xuoi, a16_noi, a16_hai, a16_xep, a17_dien, a17_uoc, a8_doi],
    44: [f38_sd(0), f38_lan(0), a38_bai, f38_sd(1), f38_lan(1), a39_bai, a41_buoc, a41_nham, a41_bai, a41_giam, a40_bt, a40_noi, a42_man],
    48: [a47_hai, a47_ss, a47_noi, a47_lit, a46_lit],
    54: [a52_lit, a52_noi, a47_vat],
    55: [a50_buoc, a50_tp, a50_loai, a52_buoc, a52_cao, a52_lit, a47_noi],
    62: [a56_hai, a56_tp, a57_cong, a57_tru, a57_den, a58_nhan, a58_chia, a58_bai, a61_doi, a61_buoc, a61_den, a60_ba],
    67: [a63_dem, a63_day, a63_bang, a64_nhat, a64_hon, a64_so, a65_day, a65_bang, a65_ds, a65_rut],
    68: [a1_viet, a1_tron, a1_ds, a3_qd, a3_xep, a3_noi, a7_ve, a7_noi, a10_hang, a10_noi, a11_nhom, a11_ba, a13_ba],
    69: [a2_bt, a2_tt, a2_ds, a5_cung, a5_stn, a6_noi, a6_ds, a19_tt, a20_tim, a21_dem, a22_chuyen, a23_dich],
    70: [f38_xep(0), f38_noi(0), a38_bai, f38_xep(1), f38_noi(1), a39_bai, a41_ss, a41_ds, a41_bai, a41_giam, a40_noi],
    71: [a25_goc, a25_buoc, a26_buoc, a26_dv, a27_ds, a27_buocCv, a50_buoc, a50_tp, a52_buoc, a52_cao],
    72: [a12_hai, a12_noi, a16_noi, a16_ss, a47_noi, a47_hai, a47_lit, a56_hai, a56_noi, a56_tk, a57_tru, a58_chia],
    73: [a59_mot, a59_ms, a59_noi, a60_ct, a60_bang, a60_ms, a60_ba, a61_doi, a61_buoc, a61_den, a61_ds, a57_lau],
    74: [a63_dem, a63_loai, a63_day, a63_bang, a64_nhat, a64_xep, a64_so, a65_day, a65_xx, a65_bang, a65_noi]
  };

  Object.keys(T2).forEach(function (k) {
    var R = REG['t' + k]; if (!R || !R.gens) return;
    var moi = T2[k].filter(function (f) { return R.gens.indexOf(f) < 0; }), C = REG['c' + R.chapter];
    [].push.apply(R.gens, moi);
    if (C && C.gens && C.gens !== R.gens) [].push.apply(C.gens, moi.filter(function (f) { return C.gens.indexOf(f) < 0; }));
  });
  Object.keys(ON5).forEach(function (k) { var R = REG['t' + k]; if (R && R.gens) [].push.apply(R.gens, ON5[k].filter(function (f) { return R.gens.indexOf(f) < 0; })); });

  /* ---------- 🪜 Thêm dạng câu Mức 2, Mức 3 cho bài 17, 45, 53, 63, 66 (24/12/2026) ---------- */
  function dsai5(q, D1, S1, k, o) {   /* D1: các ý đúng; S1: [ý sai, câu sửa lại]; lấy k ý, có 1 đến 2 ý sai */
    var s = Math.min(rnd(1, 2), S1.length), A = lay(D1, k - s), B = lay(S1, s);
    return nhom(q, ['Đúng', 'Sai'], shuffle(A.map(function (x) { return [x, 0]; }).concat(B.map(function (x) { return [x[0], 1]; }))), 'Sửa lại cho đúng: ' + B.map(function (x) { return x[1]; }).join(' '), o || {});
  }
  /* Bài 45 */
  function n45_be() {   /* bệ bậc thang: tầng trên bớt một hàng, mỗi hàng bớt một khối */
    var c = rnd(4, 6), r = rnd(3, 5), z = rnd(2, 3), L, T, M, x = pick([['Bác thợ xếp bệ đá', 'dm³'], ['Bạn Nam xếp mô hình kim tự tháp', 'cm³'], ['Cô bán hàng xếp chồng hộp quà', 'dm³']]); if (r > c) return n45_be();
    L = mang(0, z - 1).map(function (i) { return (c - i) * (r - i); }); T = tong(L); M = mang(0, r - 1).map(function (i) { return mang(0, c - 1).map(function (j) { return Math.min(z, r - i, c - j); }).join(''); }).join('/');
    return buoc(x[0] + ' từ các khối lập phương 1 ' + x[1] + '. Tầng dưới cùng có ' + r + ' hàng, mỗi hàng ' + c + ' khối. Lên mỗi tầng thì bớt 1 hàng và mỗi hàng bớt 1 khối.', L.map(function (y, i) { return 'Tầng ' + (i + 1) + ': ' + b(y) + ' khối'; }).concat('Thể tích cả ' + z + ' tầng: ' + b(T) + ' ' + x[1]), L.map(function (y, i) { return 'Tầng ' + (i + 1) + ': ' + (c - i) + ' × ' + (r - i) + ' = ' + y; }).join('; ') + '. Tất cả: ' + L.join(' + ') + ' = ' + T + ' (' + x[1] + ').', { v: V('kh', M), k: x[1] });
  }
  function n45_ds() {
    var k = rnd(8, 30), h = rnd(2, 6), m = rnd(12, 40);
    return dsai5('Mỗi câu nói về thể tích sau đúng hay sai?', ['Cắt một hình thành hai phần thì tổng thể tích hai phần bằng thể tích hình đó', 'Hình A nằm hoàn toàn trong hình B thì thể tích hình A bé hơn thể tích hình B', 'Hình xếp từ ' + k + ' khối lập phương 1 cm³ có thể tích ' + k + ' cm³', 'Có những hình khác hẳn nhau nhưng thể tích bằng nhau', 'Lấy bớt ' + h + ' khối 1 cm³ thì thể tích giảm ' + h + ' cm³', 'Xếp lại các khối theo cách khác, không thêm không bớt, thì thể tích không đổi'],
      [['Hai hình có thể tích bằng nhau thì phải giống hệt nhau', 'Có những hình khác hẳn nhau nhưng thể tích bằng nhau.'], ['Hình nào cao hơn thì thể tích lớn hơn', 'Hình cao mà mảnh thì thể tích có khi vẫn bé hơn hình thấp mà to.'], ['Khi đếm thể tích thì bỏ qua các khối bị che', 'Phải đếm cả các khối bị che ở phía sau, phía dưới.'], ['Cắt một hình thể tích ' + m + ' cm³ thành hai phần thì mỗi phần vẫn là ' + m + ' cm³', 'Hai phần cộng lại mới được ' + m + ' cm³.'], ['Xếp lại ' + k + ' khối 1 cm³ thành hình cao hơn thì thể tích lớn hơn ' + k + ' cm³', 'Vẫn là ' + k + ' khối nên thể tích vẫn là ' + k + ' cm³.']], 4);
  }
  function n45_baHinh() {
    var a = rnd(6, 24), k = rnd(2, 4), d = rnd(3, 12), c = a * k - d, g = rnd(0, 1); if (c < 5) return n45_baHinh();
    return buoc('Hình A có thể tích ' + a + ' cm³, bằng ' + (g ? ps(1, k) + ' thể tích hình B' : (k === 2 ? 'một nửa' : 'một phần ' + ['', '', '', 'ba', 'tư'][k]) + ' thể tích hình B') + '. Hình C có thể tích bé hơn hình B ' + d + ' cm³.', ['Thể tích hình B: ' + b(a * k) + ' cm³', 'Thể tích hình C: ' + b(c) + ' cm³', 'Ghép ba hình lại thì được ' + b(a + a * k + c) + ' cm³'], a + ' × ' + k + ' = ' + a * k + '; ' + a * k + ' − ' + d + ' = ' + c + '; ' + a + ' + ' + a * k + ' + ' + c + ' = ' + (a + a * k + c) + ' (cm³).');
  }
  function n45_haiMau() {   /* xếp xen kẽ hai màu theo lớp */
    var c = rnd(3, 6), r = rnd(2, 4), z = rnd(3, 6), x = Math.ceil(z / 2), y = z - x, M = pick([['đỏ', 'vàng'], ['xanh', 'trắng'], ['tím', 'hồng']]);
    return buoc('Hình hộp chữ nhật xếp từ các hình lập phương 1 cm³, mỗi lớp có ' + r + ' hàng, mỗi hàng ' + c + ' hình. Từ dưới lên, lớp màu ' + M[0] + ' rồi đến lớp màu ' + M[1] + ', cứ xen kẽ như thế, có tất cả ' + z + ' lớp.', ['Có ' + b(x) + ' lớp màu ' + M[0] + ' và ' + b(y) + ' lớp màu ' + M[1], 'Phần màu ' + M[0] + ' có thể tích ' + b(c * r * x) + ' cm³', 'Cả hình có thể tích ' + b(c * r * z) + ' cm³'], 'Mỗi lớp có ' + c + ' × ' + r + ' = ' + c * r + ' hình. Các lớp thứ ' + (z > 4 ? '1, 3, 5' : '1, 3') + ' màu ' + M[0] + ': ' + c * r + ' × ' + x + ' = ' + c * r * x + '. Cả hình: ' + c * r + ' × ' + z + ' = ' + c * r * z + ' (cm³).');
  }
  /* Bài 63 */
  function n63_haiChieu() {
    var a = rnd(12, 22), c = rnd(11, 21), d = rnd(12, 22), e = rnd(11, 21), T = pick([['Nam', 'Nữ', 'học sinh', '5A', '5B', 'Cả lớp'], ['Bút chì', 'Bút mực', 'chiếc', 'Hộp 1', 'Hộp 2', 'Cả hộp'], ['Cây hoa', 'Cây rau', 'cây', 'Tổ 1', 'Tổ 2', 'Cả tổ']]); if (a === c || d === e) return n63_haiChieu();
    return buoc('Bảng thống kê có hai ô bị nhoè (ghi dấu ?). Tính số ở mỗi ô rồi trả lời:', ['Hàng ' + T[3] + ', cột ' + T[1] + ': ' + b(c), 'Hàng ' + T[4] + ', cột ' + T[0] + ': ' + b(d), 'Cả hai hàng có ' + b(c + e) + ' ' + T[2] + ' ở cột ' + T[1]], (a + c) + ' − ' + a + ' = ' + c + '; ' + (d + e) + ' − ' + e + ' = ' + d + '; ' + c + ' + ' + e + ' = ' + (c + e) + '.', { v: tableHTML([['', T[0], T[1], T[5]], [T[3], a, '?', a + c], [T[4], '?', e, d + e]]), k: [a, c, d, e].join('_') + T[0] });
  }
  function n63_xepHang() {
    var P = lay(['Đội Đỏ', 'Đội Xanh', 'Đội Vàng', 'Đội Tím', 'Đội Cam'], 4), L, K = pick([['Điểm hai vòng thi của bốn đội', 'Vòng 1', 'Vòng 2'], ['Số bàn thắng hai lượt trận của bốn đội', 'Lượt đi', 'Lượt về'], ['Số cây hai đợt trồng của bốn đội', 'Đợt 1', 'Đợt 2']]), g = rnd(0, 1), X; do { L = P.map(function (p) { return [p, rnd(5, 19), rnd(5, 19)]; }); X = L.slice().sort(function (x, y) { return y[1] + y[2] - x[1] - x[2]; }); } while (uniq(L.map(function (x) { return x[1] + x[2]; })).length < 4 || X[0][1] === Math.max.apply(null, L.map(function (x) { return x[1]; }))); if (g) X.reverse();
    return xep(K[0] + ' ghi trong bảng. Tính tổng của mỗi đội rồi xếp từ <b>' + (g ? 'ít đến nhiều' : 'nhiều đến ít') + '</b>:', X.map(function (x) { return x[0]; }), X.map(function (x) { return x[0] + ': ' + x[1] + ' + ' + x[2] + ' = ' + (x[1] + x[2]); }).join('; ') + '.', { visual: tableHTML([['', K[1], K[2]]].concat(L)), key: 'n63x' + L.join('|') });
  }
  function n63_nham() {   /* tìm số đo ghi nhầm */
    var K = pick([['Chiều cao (cm) của sáu bạn lớp 5', 132, 149, function (x) { return pick([x / 10, x * 10]); }, 'cm'], ['Cân nặng (kg) của sáu bạn lớp 5', 28, 45, function (x) { return pick([x / 10, x * 10]); }, 'kg'], ['Nhiệt độ (°C) buổi trưa của sáu ngày hè', 31, 39, function (x) { return pick([x / 10, x * 10]); }, '°C']]), L = khacNhau(6, K[1], K[2]), i = rnd(0, 5), z = r2(K[3](L[i])), C = L.filter(function (x, j) { return j !== i; }), mx = Math.max.apply(null, C), mn = Math.min.apply(null, C);
    return bd(K[0] + ' được ghi lại: <b>' + L.map(function (x, j) { return j === i ? n(z) : x; }).join('; ') + '</b>. Trong đó có đúng một số bị ghi nhầm.', ['Số ghi nhầm là ' + b(z), 'Trong các số còn lại, lớn nhất là ' + b(mx) + ', bé nhất là ' + b(mn), 'Hai số đó hơn kém nhau ' + b(mx - mn) + ' ' + K[4]], n(z) + ' ' + K[4] + ' không hợp lí so với thực tế. Các số còn lại: ' + C.slice().sort(function (x, y) { return x - y; }).join('; ') + '. ' + mx + ' − ' + mn + ' = ' + (mx - mn) + ' (' + K[4] + ').', { k: L.join() + i });
  }
  function n63_docBang() {
    var K = pick([['Số sách quyên góp', 'quyển', ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4']], ['Số cây đã trồng', 'cây', ['Lớp 5A', 'Lớp 5B', 'Lớp 5C', 'Lớp 5D']], ['Số bông hoa điểm tốt', 'bông', ['An', 'Bình', 'Chi', 'Dũng']]]), L = khacNhau(4, 12, 40), T = tong(L), N = K[2], mx = Math.max.apply(null, L), mn = Math.min.apply(null, L), i = L.indexOf(mx), j = L.indexOf(mn), p = lay([0, 1, 2, 3], 2), q = L[p[0]] > L[p[1]] ? p : [p[1], p[0]], h = L[q[0]] - L[q[1]], sTong = T + pick([-10, 10]), ho = i === 0 ? 1 : 0, v = tableHTML([[''].concat(N), [cl(K[1])].concat(L)]);
    return dsai5(K[0] + ' được ghi trong bảng. Mỗi câu sau đúng hay sai?', [N[i] + ' có nhiều nhất', N[j] + ' có ít nhất', 'Tất cả có ' + T + ' ' + K[1], N[q[0]] + ' hơn ' + N[q[1]] + ' là ' + h + ' ' + K[1]], [[N[ho === j ? 3 - (i === 3 ? 1 : 0) : ho] + ' có nhiều nhất', N[i] + ' có nhiều nhất (' + mx + ' ' + K[1] + ').'], ['Tất cả có ' + sTong + ' ' + K[1], L.join(' + ') + ' = ' + T + '.'], [N[q[0]] + ' hơn ' + N[q[1]] + ' là ' + (h + pick([2, 10])) + ' ' + K[1], L[q[0]] + ' − ' + L[q[1]] + ' = ' + h + '.']], 4, { visual: v, key: 'n63b' + L.join() });
  }
  /* Bài 66 */
  var HOI5 = [['Mỗi ngày bạn đọc sách bao nhiêu phút?', 0], ['Nhà bạn có mấy người?', 0], ['Bạn cao bao nhiêu xăng-ti-mét?', 0], ['Tuần này bạn mượn mấy quyển truyện?', 0], ['Tối qua bạn ngủ mấy giờ?', 0], ['Nhà bạn cách trường bao nhiêu mét?', 0], ['Bạn thích màu nào nhất?', 1], ['Bạn đến trường bằng phương tiện gì?', 1], ['Bạn thích môn thể thao nào nhất?', 1], ['Buổi sáng bạn thường ăn món gì?', 1], ['Bạn sinh ở tỉnh nào?', 1], ['Bạn muốn đi dã ngoại ở đâu?', 1]];
  function n66_cauHoi() {
    var k = rnd(0, 1), t = function (x) { return x[0]; };
    return nhieu(k ? 'Câu hỏi khảo sát nào có câu trả lời <b>không phải là số</b>?' : 'Câu hỏi khảo sát nào có câu trả lời <b>là một số</b>?', lay(HOI5.filter(function (x) { return x[1] === k; }), 2).map(t), lay(HOI5.filter(function (x) { return x[1] !== k; }), 3).map(t), 'Thử trả lời từng câu: câu trả lời là số đo hoặc số đếm thì ghi được bằng số; câu trả lời là tên gọi thì đếm xem mỗi tên có bao nhiêu bạn chọn.');
  }
  function n66_bangPt() {
    var T = pick([20, 40, 50, 100]), K = pick([['Cách đến trường', ['Đi bộ', 'Xe đạp', 'Xe máy']], ['Loại sách yêu thích', ['Truyện tranh', 'Khoa học', 'Lịch sử']], ['Môn thể thao yêu thích', ['Bóng đá', 'Cầu lông', 'Bơi']], ['Món quà mơ ước', ['Sách', 'Bóng', 'Xe đạp']]]), L; do { L = chia100(3).map(function (x) { return T * x / 100; }); } while (L.some(function (x) { return !Number.isInteger(x); }) || uniq(L).length < 3);
    return buoc('Kết quả khảo sát ' + T + ' bạn được ghi trong bảng. Tính tỉ số phần trăm trước khi vẽ biểu đồ hình quạt tròn:', K[1].map(function (x, i) { return x + ': ' + b(L[i] * 100 / T) + '%'; }).concat('Cộng lại để kiểm tra: ' + b(100) + '%'), L.map(function (x) { return x + ' : ' + T + ' = ' + n(r2(x / T)) + ' = ' + n(x * 100 / T) + '%'; }).join('; ') + '. Ba tỉ số phần trăm cộng lại phải được 100%.', { v: tableHTML([[K[0]].concat(K[1]), ['Số bạn'].concat(L)]), k: L.join() + K[0] });
  }
  /* Bài 53: đúng, sai về thể tích hình lập phương */
  function n53_ds() {
    var a = rnd(2, 6), c = a + rnd(1, 3), d = rnd(2, 9), v = function (x) { return S(x * x * x); };
    return dsai5('Mỗi câu nói về hình lập phương sau đúng hay sai?', ['Cạnh ' + a + ' cm thì thể tích là ' + v(a) + ' cm³', 'Muốn tính thể tích thì lấy cạnh nhân cạnh rồi nhân cạnh', 'Cạnh gấp 2 lần thì thể tích gấp 8 lần', 'Cạnh ' + d + ' cm thì diện tích một mặt là ' + d * d + ' cm²', 'Thể tích ' + v(c) + ' cm³ thì cạnh là ' + c + ' cm'], [['Cạnh ' + c + ' cm thì thể tích là ' + 3 * c + ' cm³', c + ' × ' + c + ' × ' + c + ' = ' + v(c) + ' (cm³).'], ['Cạnh gấp 3 lần thì thể tích gấp 3 lần', 'Thể tích gấp 3 × 3 × 3 = 27 lần.'], ['Cạnh ' + (d + 1) + ' cm thì thể tích là ' + 6 * (d + 1) * (d + 1) + ' cm³', (d + 1) + ' × ' + (d + 1) + ' × ' + (d + 1) + ' = ' + v(d + 1) + ' (cm³). Nhân với 6 là tính diện tích toàn phần.']].filter(function (x) { return d !== 5 || !/Nhân với 6/.test(x[1]); }), 4);
  }
  function n53_be() {   /* đổ nước vào bể lập phương */
    var a = pick([2, 3, 4, 5, 6, 8, 10]), k = pick([2, 4, 5]), t = a * a * a; if (t % k) return n53_be();
    return buoc('Bể kính hình lập phương cạnh ' + a + ' dm (đo bên trong). Trong bể đã có ' + t / k + ' lít nước. Biết 1 dm³ = 1 lít.', ['Bể chứa được nhiều nhất ' + b(t) + ' lít nước', 'Cần đổ thêm ' + b(t - t / k) + ' lít thì đầy bể', 'Số nước đã có bằng ' + b(100 / k) + '% bể'], a + ' × ' + a + ' × ' + a + ' = ' + S(t) + ' (dm³) = ' + S(t) + ' lít. ' + S(t) + ' − ' + S(t / k) + ' = ' + S(t - t / k) + ' (lít). ' + S(t / k) + ' : ' + S(t) + ' = ' + n(1 / k) + ' = ' + 100 / k + '%.');
  }
  /* Bài 17: ước lượng, đo thực tế */
  function n17_xep() {
    var K = pick([['khối lượng', ['5 kg', '800 g', '2 yến', '3 tạ', '4 tấn', '50 g', '60 kg'], [5, 0.8, 20, 300, 4000, 0.05, 60]], ['độ dài', ['3 m', '45 cm', '2 km', '8 mm', '6 dm', '150 m', '12 cm'], [3, 0.45, 2000, 0.008, 0.6, 150, 0.12]], ['diện tích', ['2 ha', '50 m²', '3 km²', '40 dm²', '90 cm²', '6 m²'], [20000, 50, 3000000, 0.4, 0.009, 6]]]), I = lay(mang(0, K[1].length - 1), 4).sort(function (x, y) { return K[2][x] - K[2][y]; }), g = rnd(0, 1); if (g) I.reverse();
    return xep('Xếp các số đo ' + K[0] + ' theo thứ tự <b>' + (g ? 'từ lớn đến bé' : 'từ bé đến lớn') + '</b>:', I.map(function (i) { return K[1][i]; }), 'Đổi về cùng một đơn vị đo rồi so sánh: ' + I.map(function (i) { return K[1][i]; }).join(g ? ' > ' : ' < ') + '.');
  }

  [['t45', [], [n45_be, n45_ds, n45_baHinh, n45_haiMau]], ['t63', [], [n63_haiChieu, n63_xepHang, n63_nham, n63_docBang]], ['t66', [n66_cauHoi, n66_bangPt], []], ['t53', [n53_ds], [n53_be]], ['t17', [n17_xep], []]].forEach(function (x) { [2, 3].forEach(function (m) { D[x[0]][m].push.apply(D[x[0]][m], x[m - 1]); }); });
})();
