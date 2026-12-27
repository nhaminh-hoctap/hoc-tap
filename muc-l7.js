/* ===== 🪜 TOÁN 7: MỨC 2 (VẬN DỤNG), MỨC 3 (THỬ THÁCH) CHO 37 BÀI (23/12/2026) =====
   Nạp sau hinh.js và muc-h.js. MUC_DATA[<mã bài>] = {2: [hàm], 3: [hàm]}. Chỉ nối thêm hàm vào cuối mảng.
   Quy ước: hàm bài nào mang số bài đó (b1_…, b2_…). b(x): ô trống có đáp án x; phân số trong ô luôn tối giản, mẫu dương. */
(function () {
  var H = window.MUC_H; if (!H) return;
  var D = window.MUC_DATA = window.MUC_DATA || {}, S = H.S, chon = H.chon, thu = H.thu, nhieu = H.nhieu, xep = H.xep, noi = H.noi, nhom = H.nhom, hai = H.hai, lay = H.lay, khung = H.khung;
  function cl(t) { return /^[a-z](?![a-zà-ỹ])/.test(t) ? t : H.cl(t); }   /* viết hoa chữ đầu câu, nhưng tên đường thẳng a, b và biến x thì để nguyên */
  function V() { return window.HV ? HV.svg(Array.prototype.slice.call(arguments).join('|')) : ''; }   /* hình vẽ trong hinh.js */
  function so(q, a, u, e, v, o) { return H.so(q, a, u, e, v, Object.assign({ neg: true }, o || {})); }   /* bàn phím luôn có ± để không lộ dấu của đáp số */
  function sod(q, a, u, e, v, o) { return H.so(q, a, u, e, v, o); }   /* đáp số chắc chắn không âm (hình học, đếm) */
  function buoc(q, L, e, o) { return H.buoc(q, L, e, Object.assign({ am: 1 }, o || {})); }
  function buoch(q, L, e, o) { return H.buoc(q, L, e, o); }   /* lời giải hình học, không có số âm */
  function b(x) { return '{' + String(x).replace('-', '−').replace('.', ',') + '}'; }
  function ps(n, d) { return (n < 0 ? '−' : '') + FR(vn(Math.abs(n)), vn(d)); }   /* phân số để nguyên, không rút gọn */
  function ng(n, d) { return n < 0 ? '(' + ps(n, d) + ')' : ps(n, d); }
  function op(n, d) { return FR(b(n), b(d)); }          /* hai ô: tử và mẫu */
  function ot(n, d) { return FR(b(n), vn(d)); }          /* một ô ở tử */
  function mu(a, n) { return a + '<sup>' + n + '</sup>'; }
  function m1(n) { return String(n).split('').map(function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); }   /* số mũ viết trong thẻ chữ: 2⁵ */
  function lcm(a, c) { return a * c / gcd(a, c); }
  function can(x) { return '√<span style="display:inline-block;line-height:.8;border-top:.07em solid currentColor;padding:.06em .1em 0;margin-left:-.06em">' + x + '</span>'; }
  function khac0(a, c) { var x; do { x = rnd(a, c); } while (!x); return x; }
  function toigian(ds, m) { var d, n; do { d = pick(ds); n = khac0(-m * d, m * d); } while (gcd(n, d) !== 1 || d === 1); return [n, d]; }   /* phân số tối giản, |giá trị| ≤ m */
  var GHI = ' <small>(phân số tối giản, mẫu dương)</small>';

  /* ---------- Bài 1. Tập hợp các số hữu tỉ ---------- */
  function b1_truc() {
    var d = rnd(2, 5), n; do { n = khac0(-2 * d + 1, 2 * d - 1); } while (gcd(n, d) !== 1);
    return buoc('Mỗi đoạn đơn vị trên trục số được chia thành các phần bằng nhau. Điểm A biểu diễn số hữu tỉ nào?' + GHI, ['Điểm A biểu diễn số ' + op(n, d)],
      'Mỗi đơn vị chia thành ' + d + ' phần bằng nhau, mỗi phần là ' + ps(1, d) + '. Từ 0 đi sang ' + (n < 0 ? 'trái' : 'phải') + ' ' + Math.abs(n) + ' phần thì đến A, vậy A biểu diễn số ' + ps(n, d) + '.', { v: V('ts', -2, 2, 1 / d, '-2,-1,0,1,2', 'A:' + r2(n / d)) });
  }
  function giaTri(k, ds, m) {   /* k số hữu tỉ khác nhau, viết xen kẽ phân số và số thập phân, xếp tăng dần: [[giá trị, chữ viết]] */
    var L = [], z = 0; while (L.length < k && z++ < 500) { var p = toigian(ds, m), x = p[0] / p[1], c = Math.random() < 0.5 && /^-?\d+(\.\d{1,2})?$/.test(String(r2(x))) ? vn(x) : frT(p[0], p[1]); if (!L.some(function (y) { return Math.abs(y[0] - x) < 0.021; })) L.push([x, c]); }
    return L.sort(function (x, y) { return x[0] - y[0]; });
  }
  function gan3(x) { var t = r2(Math.round(x * 1000) / 1000); return Math.abs(t - x) < 1e-9 ? '= ' + vn(t) : '≈ ' + vn(t); }
  function doiTP(L) { return L.filter(function (x) { return /\//.test(x[1]); }).map(function (x) { return x[1] + ' ' + gan3(x[0]); }).join('; '); }
  function b1_xep() {
    var L = giaTri(4, [2, 4, 5, 10, 20], 1.5); if (!L.some(function (x) { return x[0] < 0; }) || !L.some(function (x) { return /\//.test(x[1]); })) return b1_xep();
    return xep('Xếp các số hữu tỉ theo thứ tự <b>từ bé đến lớn</b>:', L.map(function (x) { return x[1]; }), 'Đổi các phân số ra số thập phân: ' + doiTP(L) + '. Số âm luôn bé hơn số dương; trong hai số âm, số nào ở xa số 0 hơn thì bé hơn. Thứ tự đúng: ' + L.map(function (x) { return x[1]; }).join(' < ') + '.');
  }
  function b1_quydong() {
    var p, q, M; do { p = toigian([3, 4, 5, 6, 8], 1); q = toigian([3, 4, 5, 6, 8, 9], 1); M = lcm(p[1], q[1]); } while (p[0] * q[0] < 0 || p[1] === q[1] || M > 40 || p[0] * q[1] === q[0] * p[1] || (p[0] > 0 && Math.random() < 0.7));
    var u = p[0] * M / p[1], v = q[0] * M / q[1], c = u < v ? '<' : '>';
    return buoc('So sánh hai số hữu tỉ ' + ps(p[0], p[1]) + ' và ' + ps(q[0], q[1]) + ' bằng cách quy đồng mẫu số:', [ps(p[0], p[1]) + ' = ' + ot(u, M), ps(q[0], q[1]) + ' = ' + ot(v, M), 'Vậy ' + ps(p[0], p[1]) + ' {' + c + '} ' + ps(q[0], q[1])],
      'Mẫu số chung là ' + M + '. So sánh hai tử số: ' + vn(u) + (u < v ? ' bé hơn ' : ' lớn hơn ') + vn(v) + '.' + (u < 0 ? ' Với hai số nguyên âm, số nào ở xa số 0 hơn thì bé hơn.' : ''), { dau: '<=>' });
  }
  function b1_thuoc() {
    var N1 = rnd(2, 9), k = rnd(2, 5), a = rnd(2, 4), DU = [['−' + N1 + ' ∈ ℤ'], ['−' + N1 + ' ∈ ℚ'], ['0 ∈ ℚ'], ['−' + a * k + '/' + k + ' ∈ ℤ', '−' + a * k + '/' + k + ' = −' + a + ' là số nguyên'], [vn(-N1 - 0.5) + ' ∈ ℚ', vn(-N1 - 0.5) + ' = −' + (2 * N1 + 1) + '/2 là số hữu tỉ'], [(3 * a + 1) + '/3 ∈ ℚ'], [N1 + ' ∈ ℚ']],
      SA = [['−' + N1 + ' ∈ ℕ', 'số tự nhiên không có dấu âm'], ['−' + (k * a + 1) + '/' + k + ' ∈ ℤ', '−' + (k * a + 1) + '/' + k + ' không phải số nguyên'], ['0 ∉ ℚ', '0 = 0/1 là số hữu tỉ'], ['2,5 ∈ ℤ', '2,5 không phải số nguyên'], [N1 + ' ∉ ℚ', 'mọi số nguyên đều là số hữu tỉ'], ['3/4 ∉ ℚ', '3/4 là số hữu tỉ']];
    var d = lay(DU, 3), s = lay(SA, 3), gt = d.concat(s).filter(function (x) { return x[1]; }).map(function (x) { return x[1]; });
    return nhieu('Cách viết nào đúng?', d.map(function (x) { return x[0]; }), s.map(function (x) { return x[0]; }), 'Số hữu tỉ là số viết được dưới dạng phân số a/b (a, b là số nguyên, b khác 0), nên mọi số tự nhiên, số nguyên đều là số hữu tỉ. ' + cl(gt.join('; ')) + '.');
  }
  function b1_viet() {
    var x = pick([[5, 10], [6, 10], [8, 10], [2, 10], [4, 10], [25, 100], [75, 100], [35, 100], [45, 100], [12, 100], [36, 100], [64, 100], [15, 100], [125, 100], [25, 10], [16, 10], [375, 1000], [625, 1000], [875, 1000]]), dau = Math.random() < 0.7 ? -1 : 1, n = dau * x[0], t = fr(n, x[1]);
    return buoc('Viết số ' + vn(n / x[1]) + ' dưới dạng phân số tối giản:', [vn(n / x[1]) + ' = ' + ot(n, x[1]) + ' = ' + op(t[0], t[1])],
      vn(Math.abs(n) / x[1]) + ' có ' + (String(x[1]).length - 1) + ' chữ số sau dấu phẩy nên mẫu số là ' + vn(x[1]) + '. Rút gọn, chia cả tử và mẫu cho ' + gcd(n, x[1]) + ', được ' + ps(t[0], t[1]) + '.');
  }
  function b1_lanh() {
    var K = lay([2, 4, 5, 10], 4).map(function (d, i) { var n = -rnd(10 * d, 19 * d); return [n / d, i % 2 ? vn(r2(n / d)) : ps(n, d)]; }), T = ['A', 'B', 'C', 'D'], z = K.map(function (x, i) { return [x[0], 'Ngăn ' + T[i], x[1]]; });
    for (var i = 0; i < 4; i++) for (var j = i + 1; j < 4; j++) if (Math.abs(z[i][0] - z[j][0]) < 0.15) return b1_lanh();
    var r = z.slice().sort(function (x, y) { return x[0] - y[0]; });
    return xep('Nhiệt độ của bốn ngăn tủ đông là: ' + z.map(function (x) { return x[1].replace('Ngăn', 'ngăn') + ': ' + x[2] + ' °C'; }).join('; ') + '.<br>Xếp các ngăn từ <b>lạnh nhất</b> đến ít lạnh nhất:', r.map(function (x) { return x[1]; }),
      'Ngăn càng lạnh thì nhiệt độ càng thấp. Đổi ra số thập phân rồi so sánh: ' + r.map(function (x) { return x[1].replace('Ngăn ', '') + ' ' + vn(r2(x[0])); }).join(' < ') + '.', { key: 'b1l' + z.map(function (x) { return x[0]; }).join() });
  }
  function b1_doi() {
    var a, c = pick([1.1, 1.3, 1.7, 1.9, 2.1, 2.3, 2.7, 3.1]), n = rnd(4, 9), e; do { a = toigian([3, 5, 7], 2); } while (a[1] === 5 && Math.abs(a[0]) === 2); e = pick([[3, 2, '1,5'], [5, 2, '2,5'], [3, 4, '0,75'], [1, 4, '0,25'], [2, 5, '0,4'], [7, 2, '3,5']]);
    return noi('Nối mỗi số với <b>số đối</b> của nó:', [[frT(a[0], a[1]), frT(-a[0], a[1])], [vn(c), vn(-c)], ['−(−' + n + ')', '−' + n], ['−' + e[0] + '/' + e[1], e[2]]], 'Hai số đối nhau nằm về hai phía của số 0 và cách 0 một khoảng bằng nhau. −(−' + n + ') = ' + n + ' nên số đối là −' + n + '; −' + e[0] + '/' + e[1] + ' = −' + e[2] + ' nên số đối là ' + e[2] + '.');
  }
  function b1_phanbu() {
    var n = pick([rnd(15, 99), rnd(2015, 2040)]), k = rnd(0, 2), A, B, L, e, o = { dau: '<=>' };
    if (k === 1) { A = [n + 1, n]; B = [n + 2, n + 1]; L = [ps(n + 1, n) + ' − 1 = ' + FR(1, b(n)), ps(n + 2, n + 1) + ' − 1 = ' + FR(1, b(n + 1)), FR(1, S(n)) + ' {>} ' + FR(1, S(n + 1)) + ' nên ' + ps(n + 1, n) + ' {>} ' + ps(n + 2, n + 1)]; e = 'Hai phân số đều lớn hơn 1, ta so sánh phần hơn 1. Cùng tử số 1, mẫu lớn hơn thì phân số bé hơn. Phần hơn nào lớn hơn thì số đó lớn hơn.'; }
    else { A = [n, n + 1]; B = [n + 1, n + 2]; L = ['1 − ' + ps(n, n + 1) + ' = ' + FR(1, b(n + 1)), '1 − ' + ps(n + 1, n + 2) + ' = ' + FR(1, b(n + 2)), FR(1, S(n + 1)) + ' {>} ' + FR(1, S(n + 2)) + ' nên ' + ps(n, n + 1) + ' {<} ' + ps(n + 1, n + 2)]; e = 'Hai phân số đều bé hơn 1, ta so sánh phần còn thiếu để được 1. Số nào còn thiếu nhiều hơn thì số đó bé hơn.';
      if (k === 2) { L.push('Vậy ' + ps(-n, n + 1) + ' {>} ' + ps(-n - 1, n + 2)); e += ' Khi thêm dấu trừ vào cả hai số thì thứ tự đổi ngược lại.'; } }
    return buoc('Không quy đồng, so sánh ' + (k === 2 ? ps(-n, n + 1) + ' và ' + ps(-n - 1, n + 2) : ps(A[0], A[1]) + ' và ' + ps(B[0], B[1])) + ':', L, e, { dau: '<=>', nam: 1, k: k });
  }
  function b1_dem() {
    var p, q; do { p = toigian([2, 3, 4, 5], 6); q = toigian([2, 3, 4, 5], 6); } while (q[0] / q[1] - p[0] / p[1] < 2.5 || p[0] > 0);
    var a = Math.ceil(p[0] / p[1]), c = Math.floor(q[0] / q[1]), L = []; for (var i = a; i <= c; i++) L.push(vn(i));
    return buoc('Có bao nhiêu số nguyên x thỏa mãn ' + ps(p[0], p[1]) + ' < x < ' + ps(q[0], q[1]) + '?', ['Số nguyên x bé nhất là ' + b(a), 'Số nguyên x lớn nhất là ' + b(c), 'Có tất cả ' + b(c - a + 1) + ' số nguyên x'],
      ps(p[0], p[1]) + ' ' + gan3(p[0] / p[1]) + ' và ' + ps(q[0], q[1]) + ' ' + gan3(q[0] / q[1]) + '. Các số nguyên nằm giữa là: ' + L.join('; ') + '. ' + (a < 0 && c >= 0 ? 'Đừng quên số 0.' : 'Đếm lần lượt cho đủ.'));
  }
  function b1_uoc() {
    var p = pick([2, 3, 5, 7]), k = khac0(-6, 6), m = k > 0 ? 'n − ' + k : 'n + ' + -k;
    return buoc('Tìm các số nguyên n để ' + FR(p, m) + ' là số nguyên. <small>(viết theo thứ tự tăng dần)</small>', [m + ' là ước của ' + p + ' nên ' + m + ' nhận các giá trị: ' + b(-p) + ' ; −1 ; 1 ; ' + p, 'Vậy n nhận các giá trị: ' + [k - p, k - 1, k + 1, k + p].map(b).join(' ; ')],
      'Muốn phân số là số nguyên thì mẫu phải là ước của tử. ' + p + ' có bốn ước nguyên: −' + p + '; −1; 1; ' + p + '. Mỗi giá trị ' + (k > 0 ? 'cộng thêm ' + k : 'trừ đi ' + -k) + ' thì được n: ' + [k - p, k - 1, k + 1, k + p].map(vn).join('; ') + '.');
  }
  function b1_vach() {
    var st = pick([0.125, 0.25, 0.2, 0.3, 0.15]), i = rnd(2, 4), j = i + rnd(3, 5), P, z = -r2(st * rnd(i + 1, j + 1)), a = r2(z), n = j - i; do { P = pick([-3, -2, n + 1, n + 2, 1, n - 1]); } while (P === 0 || P === n);
    var x0 = a, x1 = r2(a + n * st), lo = r2(a - 4 * st), hi = r2(a + (n + 3) * st), p = r2(a + P * st);
    return buoc('Các vạch trên trục số cách đều nhau. Chỉ có hai vạch được ghi số. Điểm P biểu diễn số nào?', ['Từ ' + vn(x0) + ' đến ' + vn(x1) + ' có ' + b(n) + ' khoảng bằng nhau', 'Mỗi khoảng ứng với ' + b(st) + ' đơn vị', 'Điểm P biểu diễn số ' + b(p)],
      'Hai số cách nhau ' + vn(r2(x1 - x0)) + ' đơn vị, chia thành ' + n + ' khoảng, mỗi khoảng là ' + vn(st) + '. ' + (P < 0 ? 'P ở bên trái ' + vn(x0) + ' là ' + -P + ' khoảng' : P > n ? 'P ở bên phải ' + vn(x1) + ' là ' + (P - n) + ' khoảng' : 'P ở bên phải ' + vn(x0) + ' là ' + P + ' khoảng') + ' nên P biểu diễn số ' + vn(p) + '.', { comma: 1, v: V('ts', lo, hi, st, x0 + ',' + x1, 'P:' + p) });
  }
  function b1_xepkho() {
    var L = giaTri(5, [3, 6, 7, 9, 4, 5, 10, 20], 1); if (L.length < 5 || L.filter(function (x) { return x[0] < 0; }).length < 3 || !L.some(function (x) { return /,/.test(x[1]); })) return b1_xepkho();
    return xep('Xếp các số hữu tỉ theo thứ tự <b>từ lớn đến bé</b>:', L.slice().reverse().map(function (x) { return x[1]; }), 'Số dương đứng trước, rồi đến các số âm. Đổi ra số thập phân để so sánh: ' + doiTP(L) + '. Thứ tự đúng: ' + L.slice().reverse().map(function (x) { return x[1]; }).join(' > ') + '.');
  }
  function b1_dauHT() {
    var duong = Math.random() < 0.5, D1, S1;
    if (duong) { D1 = ['a và b cùng dấu', '−a/b < 0', 'a · b > 0', '(−a)/(−b) > 0']; S1 = ['a > 0 và b > 0', 'a/(−b) > 0', 'a + b > 0', 'a > b']; }
    else { D1 = ['a và b trái dấu', '−a/b > 0', 'a · b < 0', '(−a)/(−b) < 0']; S1 = ['a < 0 và b > 0', 'a/(−b) < 0', 'a + b < 0', 'a < b']; }
    var d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Biết a/b là số hữu tỉ <b>' + (duong ? 'dương' : 'âm') + '</b> (a, b là số nguyên, b khác 0). Khẳng định nào <b>luôn đúng</b>?', d, s, duong ? 'a/b dương khi a và b cùng dấu, tức là có thể cùng dương hoặc cùng âm. Ví dụ a = −2, b = −3 thì a/b dương nhưng a + b âm.' : 'a/b âm khi a và b trái dấu: có thể a âm, b dương hoặc a dương, b âm. Ví dụ a = 5, b = −2 thì a/b âm nhưng a + b dương.', { k: duong });
  }
  function b1_kep() {
    var M = pick([12, 20, 24, 30]), U = [2, 3, 4, 5, 6].filter(function (d) { return M % d === 0; }), p, q, x, y; do { p = toigian(U, 1); q = toigian(U, 1); x = p[0] * M / p[1]; y = q[0] * M / q[1]; } while (y - x < 3 || y - x > 9 || p[0] > 0);
    return buoc('Tìm các số nguyên a để ' + ps(p[0], p[1]) + ' < ' + FR('a', M) + ' < ' + ps(q[0], q[1]) + ':', [ps(p[0], p[1]) + ' = ' + ot(x, M) + ' và ' + ps(q[0], q[1]) + ' = ' + ot(y, M), 'a nhận các số nguyên từ ' + b(x + 1) + ' đến ' + b(y - 1), 'Có tất cả ' + b(y - x - 1) + ' số a'],
      'Đưa về cùng mẫu số ' + M + ' thì chỉ cần so sánh tử số: ' + vn(x) + ' < a < ' + vn(y) + '. Vậy a đi từ ' + vn(x + 1) + ' đến ' + vn(y - 1) + ', có ' + (y - x - 1) + ' số.');
  }
  D.t1 = { 2: [b1_truc, b1_xep, b1_quydong, b1_thuoc, b1_viet, b1_lanh, b1_doi], 3: [b1_phanbu, b1_dem, b1_uoc, b1_vach, b1_xepkho, b1_dauHT, b1_kep] };

  /* ---------- Bài 2. Cộng, trừ, nhân, chia số hữu tỉ ---------- */
  function dongPS(n, d) { var t = fr(n, d); return t[1] === d && t[0] === n ? '' : t[1] === 1 ? ' = ' + b(t[0]) : ' = ' + op(t[0], t[1]); }   /* phần rút gọn sau cùng, nếu còn rút gọn được */
  function ketQua(n, d) { var t = fr(n, d); return t[1] === 1 ? vn(t[0]) : ps(t[0], t[1]); }
  function b2_cong() {
    var p, q, M, cg = Math.random() < 0.5; do { p = toigian([2, 3, 4, 5, 6, 8, 9, 10], 1); q = toigian([2, 3, 4, 5, 6, 8, 9, 10], 1); M = lcm(p[1], q[1]); } while (p[1] === q[1] || M > 45 || (p[0] > 0 && q[0] > 0));
    var u = p[0] * M / p[1], v = q[0] * M / q[1], r = cg ? u + v : u - v; if (!r) return b2_cong();
    return buoc('Tính ' + ps(p[0], p[1]) + (cg ? ' + ' : ' − ') + ng(q[0], q[1]) + ':' + GHI, [ps(p[0], p[1]) + ' = ' + ot(u, M) + ' và ' + ps(q[0], q[1]) + ' = ' + ot(v, M), 'Kết quả: ' + ot(r, M) + dongPS(r, M)],
      'Quy đồng với mẫu số chung ' + M + ' rồi ' + (cg ? 'cộng' : 'trừ') + ' tử số: ' + vn(u) + (cg ? ' + ' : ' − ') + sgn(v) + ' = ' + vn(r) + '. Kết quả là ' + ketQua(r, M) + '.' + (!cg && v < 0 ? ' Trừ một số âm là cộng với số đối của nó.' : ''));
  }
  function b2_chia() {
    var p, q; do { p = toigian([3, 4, 5, 7, 8, 9], 1); q = toigian([4, 5, 7, 8, 9, 10], 1.4); } while (gcd(p[0], q[0]) * gcd(p[1], q[1]) < 2 || Math.abs(q[0]) === 1 || (p[0] > 0 && q[0] > 0));
    var n = p[0] * q[1] * Math.sign(q[0]), d = p[1] * Math.abs(q[0]), t = fr(n, d);
    return buoc('Tính ' + ps(p[0], p[1]) + ' : ' + ng(q[0], q[1]) + ':' + GHI, [ps(p[0], p[1]) + ' : ' + ng(q[0], q[1]) + ' = ' + ps(p[0], p[1]) + ' · ' + (q[0] < 0 ? '(' + op(-q[1], -q[0]) + ')' : op(q[1], q[0])), 'Kết quả: ' + (t[1] === 1 ? b(t[0]) : op(t[0], t[1]))],
      'Chia cho một số là nhân với số nghịch đảo của nó. Số nghịch đảo của ' + ps(q[0], q[1]) + ' là ' + ps(q[1] * Math.sign(q[0]), Math.abs(q[0])) + '. Nhân tử với tử, mẫu với mẫu rồi rút gọn được ' + ketQua(n, d) + '. ' + (p[0] * q[0] > 0 ? 'Hai số cùng dấu thì kết quả là số dương.' : 'Hai số trái dấu thì kết quả là số âm.'));
  }
  function b2_nhom() {
    var m = pick([5, 7, 9, 11, 13]), k = pick([-1, 1, -2]), a = khac0(-m + 1, m - 1), c = k * m - a, p = toigian([2, 3, 4, 5], 1), n = k * p[1] + p[0]; if (Math.abs(c) >= 2 * m || !c || !n) return b2_nhom();
    return buoc('Tính hợp lí: ' + ps(a, m) + ' + ' + ng(p[0], p[1]) + ' + ' + ng(c, m) + GHI, ['Nhóm hai số cùng mẫu: ' + ps(a, m) + ' + ' + ng(c, m) + ' = ' + b(k), 'Kết quả: ' + b(k) + ' + ' + ng(p[0], p[1]) + ' = ' + op(n, p[1])],
      'Đổi chỗ để hai số cùng mẫu đứng cạnh nhau, tổng của chúng là số nguyên ' + vn(k) + '. Rồi cộng ' + ps(p[0], p[1]) + ' được ' + ps(n, p[1]) + '.');
  }
  function b2_tron() {
    var e = pick([[0.25, 1, 4], [0.5, 1, 2], [0.75, 3, 4], [0.2, 1, 5], [0.4, 2, 5], [0.6, 3, 5], [1.5, 3, 2], [1.25, 5, 4]]), am = Math.random() < 0.5 ? -1 : 1, q, M; do { q = toigian([3, 6, 8, 10, 12, 15], 1); M = lcm(e[2], q[1]); } while (M > 30 || (am > 0 && q[0] > 0));
    var u = am * e[1] * M / e[2], v = q[0] * M / q[1], r = u + v; if (!r) return b2_tron();
    return buoc('Tính ' + vn(am * e[0]) + ' + ' + ng(q[0], q[1]) + ':' + GHI, ['Viết số thập phân dưới dạng phân số: ' + vn(am * e[0]) + ' = ' + op(am * e[1], e[2]), 'Quy đồng rồi cộng: ' + ot(u, M) + ' + ' + (v < 0 ? '(' + ot(v, M) + ')' : ot(v, M)) + ' = ' + ot(r, M) + dongPS(r, M)],
      'Đưa cả hai số về phân số: ' + vn(am * e[0]) + ' = ' + ps(am * e[1], e[2]) + '. Mẫu số chung là ' + M + '. Kết quả là ' + ketQua(r, M) + '.');
  }
  function b2_loiVan() {
    var n = hai('trang'), k = rnd(0, 4), x, y, r, q, e, u;
    if (k === 0) { x = pick([15, 20, 25, 30]); y = pick([[2, 5], [3, 5], [1, 5]]); var z = rnd(11, 29) / 10; r = r2(x - x * y[0] / y[1] - z); q = 'Một cuộn dây điện dài ' + x + ' m. Lần thứ nhất cắt đi ' + ps(y[0], y[1]) + ' cuộn dây, lần thứ hai cắt tiếp ' + vn(z) + ' m. Cuộn dây còn lại bao nhiêu mét?'; u = 'm'; e = 'Lần thứ nhất cắt: ' + x + ' · ' + ps(y[0], y[1]) + ' = ' + vn(x * y[0] / y[1]) + ' (m). Còn lại: ' + x + ' − ' + vn(x * y[0] / y[1]) + ' − ' + vn(z) + ' = ' + vn(r) + ' (m).'; }
    if (k === 1) { x = -rnd(21, 69) / 10; y = rnd(15, 85) / 10; z = rnd(11, 45) / 10; r = r2(x + y - z); q = 'Nhiệt độ lúc 6 giờ sáng ở một đỉnh núi là ' + vn(x) + ' °C. Đến trưa nhiệt độ tăng thêm ' + vn(y) + ' °C, đến tối lại giảm ' + vn(z) + ' °C. Nhiệt độ buổi tối là bao nhiêu?'; u = '°C'; e = 'Tăng thì cộng, giảm thì trừ: ' + vn(x) + ' + ' + vn(y) + ' − ' + vn(z) + ' = ' + vn(r) + ' (°C).'; }
    if (k === 2) { x = rnd(12, 40) * 10000; y = pick([10, 20, 25, 30]); r = x - x * y / 100; q = 'Một đôi giày giá ' + S(x) + ' đồng được giảm giá ' + y + '%. ' + n[0] + ' mua đôi giày đó thì phải trả bao nhiêu tiền?'; u = 'đồng'; e = 'Số tiền được giảm: ' + S(x) + ' · ' + y + '% = ' + S(x * y / 100) + ' (đồng). Phải trả: ' + S(x) + ' − ' + S(x * y / 100) + ' = ' + S(r) + ' (đồng).'; }
    if (k === 3) { x = pick([4.5, 5.4, 6.3, 7.2, 8.1]); y = pick([[2, 3], [1, 3], [4, 9], [5, 9]]); r = r2(x * y[1] / y[0]); if (!Number.isInteger(r2(r * 100))) return b2_loiVan(); q = n[0] + ' đã đạp xe được ' + vn(x) + ' km, bằng ' + ps(y[0], y[1]) + ' quãng đường phải đi. Quãng đường phải đi dài bao nhiêu ki-lô-mét?'; u = 'km'; e = 'Biết ' + ps(y[0], y[1]) + ' quãng đường là ' + vn(x) + ' km thì cả quãng đường là ' + vn(x) + ' : ' + ps(y[0], y[1]) + ' = ' + vn(r) + ' (km).'; }
    if (k === 4) { x = rnd(3, 9) * 6; y = pick([[1, 2], [1, 3]]); z = pick([[1, 4], [1, 3], [1, 6]]); r = r2(x * (1 - y[0] / y[1]) * (1 - z[0] / z[1])); if (!Number.isInteger(r) && !Number.isInteger(r2(r * 10))) return b2_loiVan(); var con = r2(x * (1 - y[0] / y[1])); q = n[0] + ' đọc quyển sách ' + x + ' trang. Ngày đầu đọc ' + ps(y[0], y[1]) + ' số trang, ngày thứ hai đọc ' + ps(z[0], z[1]) + ' <b>số trang còn lại</b>. Sau hai ngày còn bao nhiêu trang chưa đọc?'; if (!Number.isInteger(con) || !Number.isInteger(r)) return b2_loiVan(); u = 'trang'; e = 'Sau ngày đầu còn: ' + x + ' − ' + x + ' · ' + ps(y[0], y[1]) + ' = ' + con + ' (trang). Ngày thứ hai đọc ' + ps(z[0], z[1]) + ' của ' + con + ' trang nên còn: ' + con + ' − ' + con + ' · ' + ps(z[0], z[1]) + ' = ' + r + ' (trang).'; }
    return so(q, r, u, e);
  }
  function b2_sai() {
    var p, q; do { p = toigian([4, 5, 6, 8, 9], 1); q = toigian([2, 3], 1); } while (p[1] % q[1] || p[0] > 0 || q[0] > 0);
    var M = p[1], v = -q[0] * M / q[1], k = rnd(0, 3), nm = pick(NAMES), a = p[0], s1 = a + v, L = [ps(p[0], M) + ' + ' + ps(-q[0], q[1]), ps(a, M) + ' + ' + ps(v, M), ketQua(s1, M)];
    if (!s1 || s1 === a - v) return b2_sai();
    if (k === 0) L = [ps(p[0], M) + ' − ' + ps(-q[0], q[1]), ps(a, M) + ' − ' + ps(v, M), ketQua(a - v, M)];
    if (k === 1) { var w = -q[0]; if (w === v) return b2_sai(); L[1] = ps(a, M) + ' + ' + ps(w, M); if (!(a + w)) return b2_sai(); L[2] = ketQua(a + w, M); }
    if (k === 2) L[2] = ketQua(-(Math.abs(a) + v), M);
    return thu(nm + ' tính ' + ps(p[0], M) + ' − ' + ng(q[0], q[1]) + ' như sau. ' + nm + ' <b>sai từ bước nào</b>?', ['Bước 1', 'Bước 2', 'Bước 3', 'Không sai bước nào'], k,
      ['Bước 1 phải đổi thành phép cộng với số đối: ' + ps(p[0], M) + ' + ' + ps(-q[0], q[1]) + '.', 'Bước 2 quy đồng sai: ' + ps(-q[0], q[1]) + ' = ' + ps(v, M) + '.', 'Bước 3 cộng tử số sai: ' + vn(a) + ' + ' + v + ' = ' + vn(s1) + '.', 'Cả ba bước đều đúng.'][k] + ' Kết quả đúng: ' + ketQua(s1, M) + '.', { v: khung('Bước 1: = ' + L[0] + '<br>Bước 2: = ' + L[1] + '<br>Bước 3: = ' + L[2]), k: p.join() + q.join() });
  }
  function b2_noi() {
    var K = [], P = [], z = 0; while (P.length < 4 && z++ < 300) { var p = toigian([2, 3, 4, 5, 6], 1), q = toigian([2, 3, 4, 5, 6], 1), o = pick(['+', '−', '·', ':']), n, d; if (p[1] === q[1]) continue;
      if (o === '+') { n = p[0] * q[1] + q[0] * p[1]; d = p[1] * q[1]; } else if (o === '−') { n = p[0] * q[1] - q[0] * p[1]; d = p[1] * q[1]; } else if (o === '·') { n = p[0] * q[0]; d = p[1] * q[1]; } else { n = p[0] * q[1]; d = p[1] * q[0]; }
      var r = frT(n, d); if (!n || fr(n, d)[1] > 30 || K.some(function (x) { return x === r; }) || P.some(function (x) { return x[2] === o; })) continue; K.push(r); P.push([frT(p[0], p[1]) + ' ' + o + ' ' + (q[0] < 0 ? '(' + frT(q[0], q[1]) + ')' : frT(q[0], q[1])), r, o]); }
    return noi('Tính rồi nối mỗi phép tính với kết quả đúng:', P.map(function (x) { return [x[0], x[1]]; }), 'Cộng, trừ thì quy đồng mẫu; nhân thì nhân tử với tử, mẫu với mẫu; chia thì nhân với số nghịch đảo. ' + P.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.');
  }
  function b2_phanPhoi() {
    var p = toigian([5, 7, 9, 11], 1), m = pick([4, 5, 6, 8, 9]), k = pick([1, -1, 2]), c, d; do { c = khac0(-9, 9); d = k * m - c; } while (!d || Math.abs(d) > 14 || gcd(c, m) > 1 && gcd(d, m) > 1);
    var n = p[0] * k;
    return buoc('Tính hợp lí: ' + ps(p[0], p[1]) + ' · ' + ng(c, m) + ' + ' + ng(p[0], p[1]) + ' · ' + ng(d, m) + GHI, ['= ' + ps(p[0], p[1]) + ' · [' + ps(c, m) + ' + ' + ng(d, m) + ']', '= ' + ps(p[0], p[1]) + ' · ' + (k < 0 ? '(' + b(k) + ')' : b(k)), '= ' + op(n, p[1])],
      'Hai tích có chung thừa số ' + ps(p[0], p[1]) + ', đặt ra ngoài ngoặc. Trong ngoặc: ' + ps(c, m) + ' + ' + ng(d, m) + ' = ' + vn(k) + '. Kết quả là ' + ps(n, p[1]) + '.');
  }
  function b2_dayTong() {
    var n = pick([9, 19, 24, 49, 99]), k = pick([1, 1, 2]);
    if (k === 1) return buoc('Tính tổng S = ' + FR(1, '1 · 2') + ' + ' + FR(1, '2 · 3') + ' + ' + FR(1, '3 · 4') + ' + … + ' + FR(1, n + ' · ' + (n + 1)) + GHI, [FR(1, '1 · 2') + ' = 1 − ' + FR(1, b(2)) + ' ; ' + FR(1, '2 · 3') + ' = ' + FR(1, 2) + ' − ' + FR(1, b(3)), 'Cộng lại, các số ở giữa triệt tiêu: S = 1 − ' + FR(1, b(n + 1)), 'S = ' + op(n, n + 1)],
      'Mỗi phân số tách thành hiệu của hai phân số: ' + FR(1, n + ' · ' + (n + 1)) + ' = ' + FR(1, n) + ' − ' + FR(1, n + 1) + '. Khi cộng, các số ở giữa mất hết, chỉ còn số đầu và số cuối: S = 1 − ' + FR(1, n + 1) + ' = ' + ps(n, n + 1) + '.', { am: 0 });
    var c = pick([9, 11, 13, 15, 19, 21]);
    return buoc('Tính tổng S = ' + FR(2, '1 · 3') + ' + ' + FR(2, '3 · 5') + ' + … + ' + FR(2, (c - 2) + ' · ' + c) + GHI, [FR(2, '1 · 3') + ' = 1 − ' + FR(1, b(3)) + ' ; ' + FR(2, '3 · 5') + ' = ' + FR(1, 3) + ' − ' + FR(1, b(5)), 'S = 1 − ' + FR(1, b(c)) + ' = ' + op(c - 1, c)],
      'Tử số 2 đúng bằng khoảng cách giữa hai thừa số ở mẫu, nên mỗi phân số tách thành hiệu hai phân số. Các số ở giữa mất hết: S = 1 − ' + FR(1, c) + ' = ' + ps(c - 1, c) + '.', { am: 0 });
  }
  function b2_voi() {
    var P = pick([[3, 6, 2], [4, 12, 3], [6, 12, 4], [10, 15, 6], [12, 6, 4], [5, 20, 4], [6, 30, 5], [20, 30, 12], [15, 30, 10], [2, 6, 1.5]]), M = lcm(P[0], P[1]), s = M / P[0] + M / P[1], t = fr(s, M), T = M / s, n = hai();
    return buoc(pick(['Vòi thứ nhất chảy đầy bể trong ' + P[0] + ' giờ, vòi thứ hai chảy đầy bể trong ' + P[1] + ' giờ. Mở cả hai vòi thì sau bao lâu đầy bể?', n[0] + ' làm một mình thì xong việc sau ' + P[0] + ' giờ, ' + n[1] + ' làm một mình thì sau ' + P[1] + ' giờ. Hai bạn cùng làm thì sau bao lâu xong việc?']) + GHI,
      ['Trong 1 giờ, cả hai làm được: ' + FR(1, P[0]) + ' + ' + FR(1, P[1]) + ' = ' + op(t[0], t[1]), 'Thời gian để xong: 1 : ' + op(t[0], t[1]) + ' = ' + b(T) + ' (giờ)'],
      'Coi cả công việc là 1. Trong 1 giờ làm được ' + FR(1, P[0]) + ' + ' + FR(1, P[1]) + ' = ' + ps(t[0], t[1]) + '. Lấy 1 chia cho phần làm được trong 1 giờ thì ra số giờ: ' + vn(T) + ' giờ.', { am: 0, comma: Number.isInteger(T) ? 0 : 1 });
  }
  function b2_thap() {
    var A = [0, 0, 0].map(function () { return khac0(-30, 30) / 10; }), x = r2(A[0] + A[1]), y = r2(A[1] + A[2]), z = r2(x + y), k = rnd(0, 1), t = function (v) { return String(v); };
    if (k) return buoc('Trong tháp số, mỗi ô bằng tổng hai ô ngay bên dưới. Tìm số ở ô có dấu ?', ['Ô trống ở tầng giữa: ' + vn(z) + ' − ' + sgn(x) + ' = ' + b(y), 'Ô có dấu ?: ' + b(y) + ' − ' + sgn(A[1]) + ' = ' + b(A[2])], 'Biết ô trên và một ô dưới thì lấy ô trên trừ ô dưới đã biết. Làm từ trên xuống: ' + vn(z) + ' − ' + sgn(x) + ' = ' + vn(y) + ', rồi ' + vn(y) + ' − ' + sgn(A[1]) + ' = ' + vn(A[2]) + '.', { comma: 1, v: V('thap', t(z), t(x) + ',', t(A[0]) + ',' + t(A[1]) + ',?'), k: A.join() });
    return so('Trong tháp số, mỗi ô bằng tổng hai ô ngay bên dưới. Tìm số ở đỉnh tháp.', z, '', 'Tầng giữa: ' + vn(A[0]) + ' + ' + sgn(A[1]) + ' = ' + vn(x) + ' và ' + vn(A[1]) + ' + ' + sgn(A[2]) + ' = ' + vn(y) + '. Đỉnh tháp: ' + vn(x) + ' + ' + sgn(y) + ' = ' + vn(z) + '.', V('thap', '?', ',', A.map(t).join()), { dec: true, key: 'b2t' + A.join() });
  }
  function b2_dau() {
    var ps1 = function (k) { return Array.apply(null, Array(k)).map(function () { return '(−' + rnd(1, 5) + '/' + rnd(6, 9) + ')'; }); }, pd = function () { return rnd(1, 5) + '/' + rnd(6, 9); }, AM = [], DU = [];
    AM.push(ps1(3).join(' · ')); AM.push(ps1(1)[0] + ' : ' + pd()); AM.push('−2,5 + ' + pd()); DU.push(ps1(2).join(' · ')); DU.push(ps1(1)[0] + ' : ' + ps1(1)[0]); DU.push('3 − ' + pd()); DU.push(ps1(4).join(' · '));
    var a = lay(AM, 2), d = lay(DU, 3);
    return nhieu('Không cần tính, chọn các phép tính có kết quả là <b>số âm</b>:', a, d, 'Tích hoặc thương có một số lẻ thừa số âm thì mang dấu âm, có một số chẵn thừa số âm thì mang dấu dương.' + (a.some(function (x) { return x.indexOf('−2,5') === 0; }) ? ' −2,5 cộng một số bé hơn 1 vẫn là số âm.' : '') + (d.some(function (x) { return x.indexOf('3 − ') === 0; }) ? ' 3 trừ một số bé hơn 1 vẫn là số dương.' : ''));
  }
  function b2_conLai() {
    var L = [[[1, 3], [2, 5]], [[1, 4], [2, 5]], [[1, 2], [1, 3]], [[2, 5], [1, 2]], [[1, 3], [1, 4]], [[3, 8], [1, 4]], [[1, 6], [1, 2]], [[2, 7], [1, 2]]], P = pick(L), M = lcm(P[0][1], P[1][1]), c = fr(M - P[0][0] * M / P[0][1] - P[1][0] * M / P[1][1], M), oto = rnd(0, 1), T = oto ? M * rnd(Math.ceil(90 / M), Math.floor(180 / M)) : c[1] * rnd(3, 12), x = T * c[0] / c[1], n = hai();
    var Q = [['Một ô tô đi ' + ps(P[0][0], P[0][1]) + ' quãng đường trong giờ thứ nhất, ' + ps(P[1][0], P[1][1]) + ' quãng đường trong giờ thứ hai, giờ thứ ba đi nốt ' + x + ' km. Cả quãng đường dài bao nhiêu?', 'Cả quãng đường', 'km'], ['Một bác nông dân bán ' + ps(P[0][0], P[0][1]) + ' số cam buổi sáng, ' + ps(P[1][0], P[1][1]) + ' số cam buổi chiều thì còn lại ' + x + ' kg. Lúc đầu có bao nhiêu ki-lô-gam cam?', 'Số cam lúc đầu', 'kg']][oto ? 0 : 1];
    return buoc(Q[0] + GHI, ['Phần còn lại: 1 − ' + ps(P[0][0], P[0][1]) + ' − ' + ps(P[1][0], P[1][1]) + ' = ' + op(c[0], c[1]), Q[1] + ': ' + x + ' : ' + op(c[0], c[1]) + ' = ' + b(T) + ' (' + Q[2] + ')'],
      'Hai phân số đều tính theo toàn bộ nên lấy 1 trừ đi được phần còn lại ' + ps(c[0], c[1]) + '. Phần này ứng với ' + x + ' ' + Q[2] + ', vậy tất cả là ' + x + ' : ' + ps(c[0], c[1]) + ' = ' + T + ' (' + Q[2] + ').', { am: 0 });
  }
  function b2_tichDai() {
    var n = pick([9, 19, 29, 49, 99]), k = rnd(0, 1), t;
    if (k) { t = fr(n + 1, 2); return buoc('Tính A = (1 + ' + FR(1, 2) + ') · (1 + ' + FR(1, 3) + ') · (1 + ' + FR(1, 4) + ') · … · (1 + ' + FR(1, n) + ')', ['1 + ' + FR(1, 2) + ' = ' + FR(b(3), 2) + ' ; 1 + ' + FR(1, 3) + ' = ' + FR(b(4), 3) + ' ; … ; 1 + ' + FR(1, n) + ' = ' + FR(b(n + 1), n), 'Rút gọn chéo rồi nhân: A = ' + FR(b(n + 1), 2) + ' = ' + b(t[0])], 'Tử của phân số trước bằng mẫu của phân số sau nên rút gọn hết, chỉ còn mẫu đầu tiên là 2 và tử cuối cùng là ' + (n + 1) + ': A = ' + FR(n + 1, 2) + ' = ' + t[0] + '.', { am: 0 }); }
    return buoc('Tính A = (1 − ' + FR(1, 2) + ') · (1 − ' + FR(1, 3) + ') · (1 − ' + FR(1, 4) + ') · … · (1 − ' + FR(1, n + 1) + ')', ['1 − ' + FR(1, 2) + ' = ' + FR(b(1), 2) + ' ; 1 − ' + FR(1, 3) + ' = ' + FR(b(2), 3) + ' ; … ; 1 − ' + FR(1, n + 1) + ' = ' + FR(b(n), n + 1), 'Rút gọn chéo rồi nhân: A = ' + op(1, n + 1)], 'Mẫu của phân số trước bằng tử của phân số sau nên rút gọn hết, chỉ còn tử đầu tiên là 1 và mẫu cuối cùng là ' + (n + 1) + ': A = ' + FR(1, n + 1) + '.', { am: 0 });
  }
  D.t2 = { 2: [b2_cong, b2_chia, b2_nhom, b2_tron, b2_loiVan, b2_sai, b2_noi], 3: [b2_phanPhoi, b2_dayTong, b2_voi, b2_thap, b2_dau, b2_conLai, b2_tichDai] };

  /* ---------- Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ ---------- */
  function b3_tinh() {
    var a = pick([-3, -2, -1, 1, 2]), d = pick([3, 4, 5]), e = rnd(2, 4); if (gcd(a, d) > 1 || Math.pow(d, e) > 300) return b3_tinh(); var x = pick([-0.2, -0.3, -0.5, 0.1, -1.1, 1.2, -0.4]), y = r2(x * x), n = Math.pow(a, e), m = Math.pow(d, e);
    return buoc('Tính các lũy thừa:', [mu('(' + ps(a, d) + ')', e) + ' = ' + op(n, m), mu('(' + vn(x) + ')', 2) + ' = ' + b(y)], 'Lũy thừa của một phân số: nâng cả tử và mẫu lên lũy thừa: ' + FR(mu(sgn(a), e), mu(d, e)) + ' = ' + ps(n, m) + '. ' + (a < 0 ? 'Số mũ ' + (e % 2 ? 'lẻ thì số âm vẫn cho kết quả âm. ' : 'chẵn thì số âm cho kết quả dương. ') : '') + sgn(x) + ' · ' + sgn(x) + ' = ' + vn(y) + '.', { comma: 1 });
  }
  function b3_cung() {
    var L = pick([[2, 4, 2, 8, 3], [2, 8, 3, 4, 2], [3, 9, 2, 27, 3], [2, 16, 4, 8, 3], [5, 25, 2, 125, 3], [3, 27, 3, 81, 4], [2, 4, 2, 32, 5]]), p = rnd(2, 5), q = rnd(2, 4), g = L[0], u = L[2] * p, v = L[4] * q, nhan = Math.random() < 0.6 || u <= v, r = nhan ? u + v : u - v;
    return buoc('Viết ' + mu(L[1], p) + (nhan ? ' · ' : ' : ') + mu(L[3], q) + ' dưới dạng lũy thừa của ' + g + ': <small>(điền số mũ)</small>', [L[1] + ' = ' + mu(g, b(L[2])) + ' nên ' + mu(L[1], p) + ' = ' + mu(g, b(u)), L[3] + ' = ' + mu(g, b(L[4])) + ' nên ' + mu(L[3], q) + ' = ' + mu(g, b(v)), mu(g, b(u)) + (nhan ? ' · ' : ' : ') + mu(g, b(v)) + ' = ' + mu(g, b(r))],
      'Đưa về cùng cơ số ' + g + '. Lũy thừa của lũy thừa thì nhân số mũ: ' + L[2] + ' · ' + p + ' = ' + u + ' và ' + L[4] + ' · ' + q + ' = ' + v + '. ' + (nhan ? 'Nhân hai lũy thừa cùng cơ số thì cộng số mũ: ' + u + ' + ' + v + ' = ' + r + '.' : 'Chia hai lũy thừa cùng cơ số thì trừ số mũ: ' + u + ' − ' + v + ' = ' + r + '.'), { am: 0 });
  }
  function b3_tich() {
    var e = rnd(3, 9), P = pick([['0,25', '4', 1, '1'], ['0,125', '8', 1, '1'], ['0,2', '5', 1, '1'], ['0,5', '2', 1, '1'], ['(−0,25)', '4', -1, '−1'], ['(−0,125)', '8', -1, '−1']]), k = rnd(0, 1), kq;
    if (k) { var g = pick([[6, 3, 2], [10, 5, 2], [20, 4, 5], [12, 4, 3], [15, 5, 3], [14, 7, 2]]), n = rnd(3, 5); if (g[2] === 5 && n > 4) n = 3; return so('Tính nhanh: <b>' + mu(g[0], n) + ' : ' + mu(g[1], n) + '</b>', Math.pow(g[2], n), '', 'Hai lũy thừa cùng số mũ nên chia hai cơ số trước: ' + mu('(' + g[0] + ' : ' + g[1] + ')', n) + ' = ' + mu(g[2], n) + ' = ' + S(Math.pow(g[2], n)) + '.'); }
    kq = Math.pow(P[2], e);
    return so('Tính nhanh: <b>' + mu(P[0], e) + ' · ' + mu(P[1], e) + '</b>', kq, '', 'Hai lũy thừa cùng số mũ nên nhân hai cơ số trước: ' + mu('(' + P[0].replace(/[()]/g, '') + ' · ' + P[1] + ')', e) + ' = ' + mu('(' + P[3] + ')', e) + ' = ' + vn(kq) + '.' + (P[2] < 0 ? ' Số mũ ' + (e % 2 ? 'lẻ nên kết quả là −1.' : 'chẵn nên kết quả là 1.') : ''));
  }
  function b3_dau() {
    var a = rnd(2, 9), c = rnd(1000, 1012) * 2, AM = ['(−' + a + ')' + m1(pick([3, 5, 7])), '−' + a + m1(pick([2, 4, 6])), '(−1)' + m1(c + 1), '(−2/3)' + m1(pick([3, 5])), '−(−' + a + ')' + m1(pick([2, 4]))], DU = ['(−' + a + ')' + m1(pick([2, 4, 6])), '(−1)' + m1(c), '(−2/3)' + m1(pick([2, 4])), '−(−' + a + ')' + m1(3), '(−' + (a + 1) + ')' + m1(0)];
    var d = lay(AM, 3), s = lay(DU, 3);
    return nhieu('Lũy thừa nào có giá trị là <b>số âm</b>?', d, s, 'Cơ số âm trong ngoặc: số mũ chẵn cho số dương, số mũ lẻ cho số âm. Nếu dấu trừ đứng ngoài, như −' + a + m1(2) + ', thì tính lũy thừa trước rồi mới lấy số đối, nên kết quả âm. Số khác 0 mũ 0 bằng 1.');
  }
  function b3_xep() {
    var K = [['2⁵', 32], ['5²', 25], ['3³', 27], ['10²', 100], ['(−4)³', -64], ['(−3)²', 9], ['2⁶', 64], ['(−2)⁵', -32], ['4³', 64], ['7²', 49], ['(−5)³', -125], ['2³', 8], ['(−1)⁹', -1], ['6²', 36], ['3⁴', 81], ['(1/2)²', 0.25], ['12⁰', 1]], L; do { L = sample(K, 4); } while (uniq(L.map(function (x) { return x[1]; })).length < 4 || !L.some(function (x) { return x[1] < 0; }));
    var r = L.slice().sort(function (x, y) { return x[1] - y[1]; });
    return xep('Xếp các lũy thừa có giá trị <b>từ bé đến lớn</b>:', r.map(function (x) { return x[0]; }), 'Tính từng lũy thừa rồi so sánh: ' + r.map(function (x) { return x[0] + ' = ' + vn(x[1]); }).join('; ') + '.');
  }
  function b3_nhanDoi() {
    var k = rnd(0, 2), a, t, r, n = hai();
    if (k === 0) { a = rnd(2, 5); var p = pick([20, 30]), h = rnd(1, 3); t = h * 60 / p; r = a * Math.pow(2, t); return so('Một loại vi khuẩn cứ ' + p + ' phút lại nhân đôi số lượng. Lúc đầu có ' + a + ' con. Sau ' + h + ' giờ có bao nhiêu con?', r, 'con', h + ' giờ có ' + h * 60 + ' : ' + p + ' = ' + t + ' lần nhân đôi. Số vi khuẩn là ' + a + ' · ' + mu(2, t) + ' = ' + a + ' · ' + S(Math.pow(2, t)) + ' = ' + S(r) + ' (con).'); }
    if (k === 1) { t = rnd(4, 7); r = Math.pow(3, t); return so('Sáng thứ nhất ' + n[0] + ' kể một tin vui cho 3 bạn. Mỗi ngày sau, mỗi bạn mới nghe hôm trước lại kể cho đúng 3 bạn khác chưa biết. Ngày thứ ' + t + ' có bao nhiêu bạn mới được nghe?', r, 'bạn', 'Ngày thứ nhất 3 bạn, ngày thứ hai ' + mu(3, 2) + ' bạn, mỗi ngày nhân thêm 3. Ngày thứ ' + t + ' có ' + mu(3, t) + ' = ' + S(r) + ' (bạn).'); }
    t = rnd(3, 6); r = Math.pow(2, t); return so(n[0] + ' gấp đôi một tờ giấy, rồi lại gấp đôi, cứ thế ' + t + ' lần. Khi mở ra, các nếp gấp chia tờ giấy thành bao nhiêu phần?', r, 'phần', 'Mỗi lần gấp, số lớp giấy tăng gấp 2. Sau ' + t + ' lần có ' + mu(2, t) + ' = ' + S(r) + ' (phần).');
  }
  function b3_soLon() {
    var L = pick([['Khoảng cách từ Trái Đất đến Mặt Trời khoảng 150 000 000 km', 1.5, 8, '150 000 000'], ['Ánh sáng đi được khoảng 300 000 000 m trong một giây', 3, 8, '300 000 000'], ['Đường kính Trái Đất khoảng 12 700 km', 1.27, 4, '12 700'], ['Khoảng cách từ Trái Đất đến Mặt Trăng khoảng 384 000 km', 3.84, 5, '384 000'], ['Diện tích đất liền nước ta khoảng 331 000 km²', 3.31, 5, '331 000'], ['Đường kính Mặt Trời khoảng 1 400 000 km', 1.4, 6, '1 400 000'], ['Đường kính Sao Mộc khoảng 143 000 km', 1.43, 5, '143 000'], ['Bán kính Trái Đất khoảng 6 400 km', 6.4, 3, '6 400'], ['Đường kính Mặt Trăng khoảng 3 500 km', 3.5, 3, '3 500'], ['Đường Xích đạo dài khoảng 40 000 km', 4, 4, '40 000'], ['Một năm có 365 ngày thì có 31 536 000 giây', 3.1536, 7, '31 536 000'], ['Đỉnh núi Everest cao khoảng 8 850 m', 8.85, 3, '8 850'], ['Một ngày có 86 400 giây', 8.64, 4, '86 400'], ['Dân số nước ta năm 2023 khoảng 100 000 000 người', 1, 8, '100 000 000']]);
    return buoc(L[0] + '. Viết số ' + L[3] + ' dưới dạng a · ' + mu(10, 'n') + ' với 1 ≤ a < 10:', [L[3] + ' = ' + b(L[1]) + ' · ' + mu(10, b(L[2]))], 'Dời dấu phẩy sang trái để phần trước dấu phẩy chỉ còn một chữ số khác 0, được ' + vn(L[1]) + '. Dời bao nhiêu hàng thì số mũ của 10 là bấy nhiêu: ' + L[2] + ' hàng, vậy là ' + vn(L[1]) + ' · ' + mu(10, L[2]) + '.', { am: 0, comma: 1 });
  }
  function b3_soSanh() {
    var P = pick([[2, 3, 3, 2], [2, 4, 3, 3], [5, 2, 2, 5], [3, 4, 4, 3], [2, 7, 5, 3], [3, 5, 6, 3], [7, 2, 3, 4], [4, 5, 10, 3]]), k = pick([10, 20, 25, 50, 100]), u = Math.pow(P[0], P[1]), v = Math.pow(P[2], P[3]), c = u < v ? '<' : '>', A = mu(P[0], P[1] * k), B = mu(P[2], P[3] * k);
    return buoc('So sánh ' + A + ' và ' + B + ':', [A + ' = ' + mu('(' + mu(P[0], b(P[1])) + ')', k) + ' = ' + mu(b(u), k), B + ' = ' + mu('(' + mu(P[2], b(P[3])) + ')', k) + ' = ' + mu(b(v), k), 'Vậy ' + A + ' {' + c + '} ' + B],
      'Hai số mũ ' + P[1] * k + ' và ' + P[3] * k + ' cùng chia hết cho ' + k + ' nên đưa về cùng số mũ ' + k + '. Khi cùng số mũ, cơ số nào lớn hơn thì lũy thừa lớn hơn: ' + S(u) + ' ' + (u < v ? 'bé hơn' : 'lớn hơn') + ' ' + S(v) + '.', { am: 0, dau: '<=>' });
  }
  function b3_timX() {
    var k = rnd(0, 2), a = khac0(-6, 6), g, e, x, ve = a > 0 ? 'x + ' + a : 'x − ' + -a;
    if (k === 0) { g = pick([2, 3, 5]); e = g === 2 ? rnd(4, 7) : g === 3 ? rnd(3, 5) : rnd(2, 4); x = e - a; if (x < 0) return b3_timX(); return buoc('Tìm x, biết ' + mu(g, ve) + ' = ' + S(Math.pow(g, e)) + ':', [S(Math.pow(g, e)) + ' = ' + mu(g, b(e)), 'Nên ' + ve + ' = ' + b(e), 'x = ' + b(x)], 'Viết vế phải dưới dạng lũy thừa cơ số ' + g + '. Hai lũy thừa cùng cơ số bằng nhau thì số mũ bằng nhau: ' + ve + ' = ' + e + ' nên x = ' + vn(x) + '.'); }
    var c = khac0(-5, 5), n = Math.pow(c, 3); x = c - a;
    if (k === 1) return buoc('Tìm x, biết ' + mu('(' + ve + ')', 3) + ' = ' + vn(n) + ':', [vn(n) + ' = ' + mu('(' + b(c) + ')', 3), 'Nên ' + ve + ' = ' + b(c), 'x = ' + b(x)], sgn(c) + ' mũ 3 bằng ' + vn(n) + '. Số mũ lẻ thì chỉ có một cơ số thỏa mãn: ' + ve + ' = ' + vn(c) + ' nên x = ' + vn(x) + '.', { k: 1 });
    c = rnd(2, 9); return buoc('Tìm x, biết ' + mu('(' + ve + ')', 2) + ' = ' + c * c + ': <small>(viết số lớn trước)</small>', [ve + ' = ' + b(c) + ' hoặc ' + ve + ' = ' + b(-c), 'x = ' + b(c - a) + ' hoặc x = ' + b(-c - a)], 'Có hai số bình phương bằng ' + c * c + ' là ' + c + ' và −' + c + '. Vì vậy có hai giá trị của x: ' + vn(c - a) + ' và ' + vn(-c - a) + '.', { k: 2 });
  }
  function b3_tanCung() {
    var g = pick([[2, [2, 4, 8, 6]], [3, [3, 9, 7, 1]], [7, [7, 9, 3, 1]], [8, [8, 4, 2, 6]]]), n = rnd(2020, 2099), r = n % 4; if (r === 0) return b3_tanCung();
    return buoc('Tìm chữ số tận cùng của ' + mu(g[0], n) + ':', ['Chữ số tận cùng của ' + mu(g[0], 1) + ', ' + mu(g[0], 2) + ', ' + mu(g[0], 3) + ', ' + mu(g[0], 4) + ' là ' + g[1][0] + ' ; ' + g[1][1] + ' ; ' + b(g[1][2]) + ' ; ' + b(g[1][3]) + ', rồi lặp lại', n + ' chia cho 4 dư ' + b(r), 'Chữ số tận cùng của ' + mu(g[0], n) + ' là ' + b(g[1][r - 1])],
      'Chữ số tận cùng lặp lại theo nhóm 4 số: ' + g[1].join(', ') + '. Số mũ ' + n + ' chia 4 dư ' + r + ' nên lấy chữ số thứ ' + r + ' trong nhóm, là ' + g[1][r - 1] + '.', { am: 0, nam: 1 });
  }
  function b3_rutGon() {
    var a = rnd(6, 11), c = rnd(2, 4), d = rnd(2, 3), u = 2 * c, p = rnd(2, 4), q = pick([1, 2]), v = 2 * p, w = 3 * d; if (a <= u || v < w || v - w > 1 || a - u > 5) return b3_rutGon(); var kq = Math.pow(2, a - u) * Math.pow(3, v - w);
    if (rnd(0, 2)) {   /* cơ số 2 và 5 */
      var x = rnd(4, 9), y = rnd(2, 5), e = rnd(2, 3), g = rnd(1, 2), h = 2 * g, z = x + e - 3 * e, m = y - h; if (z < 1 || z > 6 || m < 0 || m > 1 || Math.pow(2, z) * Math.pow(5, m) > 200) return b3_rutGon(); var r = Math.pow(2, z) * Math.pow(5, m);
      return buoc('Rút gọn rồi tính: ' + FR(mu(2, x) + ' · ' + mu(5, y) + ' · ' + mu(2, e), mu(8, e) + ' · ' + mu(25, g)) + ' <small>(điền số mũ và kết quả)</small>', ['Tử số: ' + mu(2, b(x + e)) + ' · ' + mu(5, y), 'Mẫu số: ' + mu(2, b(3 * e)) + ' · ' + mu(5, b(h)), 'Kết quả: ' + mu(2, b(z)) + (m ? ' · 5' : '') + ' = ' + b(r)], 'Tử số: ' + mu(2, x) + ' · ' + mu(2, e) + ' = ' + mu(2, x + e) + '. Mẫu số: ' + mu(8, e) + ' = ' + mu(2, 3 * e) + '; ' + mu(25, g) + ' = ' + mu(5, h) + '. Chia các lũy thừa cùng cơ số thì trừ số mũ, được ' + mu(2, z) + (m ? ' · 5' : '') + ' = ' + r + '.', { am: 0 });
    }
    return buoc('Rút gọn rồi tính: ' + FR(mu(2, a) + ' · ' + mu(9, p), mu(4, c) + ' · ' + mu(27, d)) + ' <small>(điền số mũ và kết quả)</small>', ['Tử số: ' + mu(2, a) + ' · ' + mu(3, b(v)), 'Mẫu số: ' + mu(2, b(u)) + ' · ' + mu(3, b(w)), 'Kết quả: ' + mu(2, b(a - u)) + (v - w ? ' · 3' : '') + ' = ' + b(kq)],
      'Đưa về cơ số 2 và 3: ' + mu(9, p) + ' = ' + mu(3, v) + '; ' + mu(4, c) + ' = ' + mu(2, u) + '; ' + mu(27, d) + ' = ' + mu(3, w) + '. Chia các lũy thừa cùng cơ số thì trừ số mũ, được ' + mu(2, a - u) + (v - w ? ' · 3' : '') + ' = ' + kq + '.', { am: 0 });
  }
  function b3_datChung() {
    var g = pick([2, 2, 3]), k = g === 2 ? rnd(2, 4) : 2, n = rnd(2, 6 - (g - 2) * 2), h = Math.pow(g, k), tru = Math.random() < 0.5, c = tru ? h - 1 : h + 1, T = c * Math.pow(g, n);
    return buoc('Tìm số tự nhiên n, biết ' + mu(g, 'n + ' + k) + (tru ? ' − ' : ' + ') + mu(g, 'n') + ' = ' + S(T) + ':', [mu(g, 'n + ' + k) + ' = ' + mu(g, 'n') + ' · ' + mu(g, k) + ' = ' + mu(g, 'n') + ' · ' + b(h), 'Vế trái = ' + mu(g, 'n') + ' · (' + b(h) + (tru ? ' − ' : ' + ') + '1) = ' + mu(g, 'n') + ' · ' + b(c), mu(g, 'n') + ' = ' + S(T) + ' : ' + b(c) + ' = ' + b(Math.pow(g, n)) + ' nên n = ' + b(n)],
      'Đặt ' + mu(g, 'n') + ' làm thừa số chung, còn lại ' + h + (tru ? ' − ' : ' + ') + '1 = ' + c + '. Từ đó ' + mu(g, 'n') + ' = ' + S(Math.pow(g, n)) + ' = ' + mu(g, n) + ' nên n = ' + n + '.', { am: 0 });
  }
  function b3_dungSai() {
    var a = rnd(2, 5), D1 = [['2³ · 3³ = 6³'], ['(x²)³ = x⁶'], ['10⁶ : 2⁶ = 5⁶'], ['2³ + 2³ = 2⁴'], ['(−5)² · (−5)³ = (−5)⁵'], ['x⁵ · x = x⁶'], ['(−' + a + ')² = ' + a + '²']], S1 = [['3² · 3³ = 9⁵', '3² · 3³ = 3⁵'], ['10⁶ : 10² = 10³', '10⁶ : 10² = 10⁴'], ['x² + x³ = x⁵', 'không gộp được x² + x³'], ['(2x)³ = 2x³', '(2x)³ = 8x³'], ['(x³)² = x⁵', '(x³)² = x⁶'], ['(−' + a + ')³ = ' + a + '³', '(−' + a + ')³ = −' + a + '³'], ['5⁰ = 0', '5⁰ = 1']];
    var d = lay(D1, 3), s = lay(S1, 3);
    return nhieu('Với x khác 0, công thức nào <b>đúng</b>?', d.map(function (x) { return x[0]; }), s.map(function (x) { return x[0]; }), 'Nhân cùng cơ số thì cộng số mũ, chia thì trừ, lũy thừa của lũy thừa thì nhân số mũ. Sửa lại các câu sai: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b3_gap() {
    var k = rnd(2, 5), h = rnd(0, 1), n = h ? 3 : 2, r = Math.pow(k, n), c = rnd(2, 6);
    return buoc(h ? 'Một hình lập phương có cạnh ' + c + ' cm. Tăng cạnh lên gấp ' + k + ' lần thì thể tích tăng gấp mấy lần?' : 'Một hình vuông có cạnh ' + c + ' cm. Tăng cạnh lên gấp ' + k + ' lần thì diện tích tăng gấp mấy lần?',
      [(h ? 'Thể tích' : 'Diện tích') + ' lúc đầu: ' + mu(c, n) + ' = ' + b(Math.pow(c, n)), (h ? 'Thể tích' : 'Diện tích') + ' mới: ' + mu('(' + c + ' · ' + k + ')', n) + ' = ' + mu(c, n) + ' · ' + mu(k, b(n)), 'Tăng gấp ' + b(r) + ' lần'],
      'Lũy thừa của một tích: ' + mu('(' + c + ' · ' + k + ')', n) + ' = ' + mu(c, n) + ' · ' + mu(k, n) + ', nên tăng gấp ' + mu(k, n) + ' = ' + r + ' lần, không phải ' + (h ? k * 3 : k * 2 === r ? k : k) + ' lần.', { am: 0 });
  }
  D.t3 = { 2: [b3_tinh, b3_cung, b3_tich, b3_dau, b3_xep, b3_nhanDoi, b3_soLon], 3: [b3_soSanh, b3_timX, b3_tanCung, b3_rutGon, b3_datChung, b3_dungSai, b3_gap] };

  /* ---------- Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế ---------- */
  function b4_tinh() {
    var a = khac0(-5, 5), p = rnd(-6, 6), q = rnd(-6, 6), c = khac0(-20, 20), t = p - q; if (Math.abs(a) < 2 || !t || Math.abs(t) > 6 || Math.abs(t) < 2 || !q) return b4_tinh();
    var k = t * t, n = a * k, r = n + c;
    return buoc('Tính giá trị biểu thức: ' + vn(a) + ' · ' + mu('(' + vn(p) + ' − ' + sgn(q) + ')', 2) + ' + ' + sgn(c), ['= ' + vn(a) + ' · ' + (t < 0 ? mu('(' + b(t) + ')', 2) : mu(b(t), 2)) + ' + ' + sgn(c), '= ' + vn(a) + ' · ' + b(k) + ' + ' + sgn(c), '= ' + b(n) + ' + ' + sgn(c), '= ' + b(r)],
      'Làm theo thứ tự: trong ngoặc, lũy thừa, nhân, rồi cộng. Trong ngoặc: ' + vn(p) + ' − ' + sgn(q) + ' = ' + vn(t) + '; bình phương: ' + k + '; nhân: ' + vn(a) + ' · ' + k + ' = ' + vn(n) + '; cộng: ' + vn(n) + ' + ' + sgn(c) + ' = ' + vn(r) + '.');
  }
  function b4_ngoac() {
    var T = lay(['a', 'c', 'd', 'e', 'm', 'x', 'y'], 4), tru = Math.random() < 0.75, d1 = pick(['+', '−']), d2 = pick(['+', '−']), doi = function (s) { return tru ? (s === '+' ? '−' : '+') : s; };
    return buoc('Bỏ dấu ngoặc rồi điền dấu thích hợp:', [T[0] + (tru ? ' − ' : ' + ') + '(' + T[1] + ' ' + d1 + ' ' + T[2] + ' ' + d2 + ' ' + T[3] + ') = ' + T[0] + ' {' + doi('+') + '} ' + T[1] + ' {' + doi(d1) + '} ' + T[2] + ' {' + doi(d2) + '} ' + T[3]],
      tru ? 'Trước ngoặc là dấu trừ thì khi bỏ ngoặc phải đổi dấu <b>tất cả</b> các số hạng trong ngoặc: cộng thành trừ, trừ thành cộng.' : 'Trước ngoặc là dấu cộng thì bỏ ngoặc và giữ nguyên dấu các số hạng.', { am: 0, dau: '+−' });
  }
  function b4_xPhanSo() {
    var p, q, M, cg = Math.random() < 0.5; do { p = toigian([2, 3, 4, 5, 6, 8], 1); q = toigian([2, 3, 4, 5, 6, 8], 1); M = lcm(p[1], q[1]); } while (p[1] === q[1] || M > 30 || p[0] < 0);
    var u = q[0] * M / q[1], v = p[0] * M / p[1], r = cg ? u - v : u + v; if (!r) return b4_xPhanSo();
    return buoc('Tìm x, biết x ' + (cg ? '+ ' : '− ') + ps(p[0], p[1]) + ' = ' + ps(q[0], q[1]) + ':', ['Chuyển vế: x = ' + ps(q[0], q[1]) + ' {' + (cg ? '−' : '+') + '} ' + ps(p[0], p[1]), 'Quy đồng: x = ' + ot(u, M) + (cg ? ' − ' : ' + ') + ot(v, M), 'x = ' + ot(r, M)],
      'Khi chuyển một số hạng từ vế này sang vế kia thì phải đổi dấu số hạng đó: ' + (cg ? 'cộng thành trừ' : 'trừ thành cộng') + '. Tính: ' + ps(u, M) + (cg ? ' − ' : ' + ') + ps(v, M) + ' = ' + ps(r, M) + '.', { dau: '+−' });
  }
  function b4_x2() {
    var k = pick([2, 3, 4, 5, -2, -3]), x = khac0(-45, 45) / 10, a = khac0(-60, 60) / 10, c = r2(k * x + a), m = r2(k * x);
    return buoc('Tìm x, biết ' + vn(k) + 'x ' + (a > 0 ? '+ ' : '− ') + vn(Math.abs(a)) + ' = ' + vn(c) + ':', [vn(k) + 'x = ' + vn(c) + ' {' + (a > 0 ? '−' : '+') + '} ' + vn(Math.abs(a)), vn(k) + 'x = ' + b(m), 'x = ' + b(m) + ' : ' + sgn(k) + ' = ' + b(x)],
      'Bước 1 chuyển số ' + vn(Math.abs(a)) + ' sang vế phải và đổi dấu. Bước 2 chia cả hai vế cho ' + vn(k) + ': ' + vn(m) + ' : ' + sgn(k) + ' = ' + vn(x) + '.', { comma: 1, dau: '+−' });
  }
  function b4_thuTu() {
    var a = rnd(20, 60), k = rnd(2, 5), p = rnd(4, 9), q = p - rnd(2, 3), c = rnd(3, 15), t = p - q, l = t * t * t, m = k * l, z = a - m; if (z === c || [t, l, m, z, z + c].some(function (x, i, L) { return L.indexOf(x) !== i; })) return b4_thuTu();
    return xep('Xếp các bước tính giá trị biểu thức <b>' + a + ' − ' + k + ' · ' + mu('(' + p + ' − ' + q + ')', 3) + ' + ' + c + '</b> theo đúng thứ tự:', [p + ' − ' + q + ' = ' + t, t + '³ = ' + l, k + ' · ' + l + ' = ' + m, a + ' − ' + m + ' = ' + vn(z), vn(z) + ' + ' + c + ' = ' + vn(z + c)],
      'Tính trong ngoặc trước, rồi đến lũy thừa, nhân chia, cuối cùng là cộng trừ từ trái sang phải. Kết quả là ' + vn(z + c) + '.');
  }
  function b4_sai() {
    var k = rnd(2, 6), x = khac0(-9, 9), a = rnd(2, 15), c = k * x - a, nm = pick(NAMES), v = rnd(0, 2), L, dung = k * x;
    if (v === 0) { var s = c - a; if (s % k || s === dung) return b4_sai(); L = [k + 'x = ' + vn(c) + ' − ' + a, k + 'x = ' + vn(s), 'x = ' + vn(s / k)]; }
    if (v === 1 && dung - k === x) return b4_sai(); if (v === 1) L = [k + 'x = ' + vn(c) + ' + ' + a, k + 'x = ' + vn(dung), 'x = ' + vn(dung - k)];
    if (v === 2) L = [k + 'x = ' + vn(c) + ' + ' + a, k + 'x = ' + vn(dung), 'x = ' + vn(x)];
    return thu(nm + ' tìm x, biết <b>' + k + 'x − ' + a + ' = ' + vn(c) + '</b> như sau. ' + nm + ' làm <b>sai ở bước nào đầu tiên</b>?', ['Bước 1', 'Bước 2', 'Bước 3', 'Không sai bước nào'], v === 0 ? 0 : v === 1 ? 2 : 3,
      ['Chuyển −' + a + ' sang vế phải phải đổi thành +' + a + ': ' + k + 'x = ' + vn(c) + ' + ' + a + ' = ' + vn(dung) + '.', 'Đang là ' + k + ' nhân x nên phải chia cho ' + k + ', không phải trừ đi ' + k + '.', 'Ba bước đều đúng.'][v] + ' Đáp số đúng: x = ' + vn(x) + '.', { v: khung('Bước 1: ' + L[0] + '<br>Bước 2: ' + L[1] + '<br>Bước 3: ' + L[2]), k: k + '_' + x + '_' + a });
  }
  function b4_nghiSo() {
    var x = khac0(-9, 12), k = rnd(2, 6), a = rnd(3, 20), n = pick(NAMES), t = rnd(0, 1), r = t ? (x + a) * k : k * x + a; if (t && Math.abs(r) > 99) return b4_nghiSo();
    return t ? so(n + ' nghĩ ra một số, cộng thêm ' + a + ', được bao nhiêu nhân với ' + k + ' thì ra ' + vn(r) + '. ' + n + ' đã nghĩ số nào?', x, '', 'Gọi số đó là x: (x + ' + a + ') · ' + k + ' = ' + vn(r) + '. Suy ra x + ' + a + ' = ' + vn(r) + ' : ' + k + ' = ' + vn(x + a) + ', nên x = ' + vn(x + a) + ' − ' + a + ' = ' + vn(x) + '.')
      : so(n + ' nghĩ ra một số, nhân với ' + k + ' rồi cộng thêm ' + a + ' thì ra ' + vn(r) + '. ' + n + ' đã nghĩ số nào?', x, '', 'Gọi số đó là x: ' + k + 'x + ' + a + ' = ' + vn(r) + '. Suy ra ' + k + 'x = ' + vn(r) + ' − ' + a + ' = ' + vn(k * x) + ', nên x = ' + vn(k * x) + ' : ' + k + ' = ' + vn(x) + '.');
  }
  function b4_haiVe() {
    var x = khac0(-9, 9), a = rnd(4, 9), c = rnd(1, a - 2), p = khac0(-15, 15), q = (a - c) * x + p, k = a - c; if (!q || Math.abs(q) > 60) return b4_haiVe();
    return buoc('Tìm x, biết ' + a + 'x ' + (p > 0 ? '+ ' : '− ') + Math.abs(p) + ' = ' + (c === 1 ? '' : c) + 'x ' + (q > 0 ? '+ ' : '− ') + Math.abs(q) + ':', ['Chuyển vế: ' + a + 'x − ' + (c === 1 ? '' : c) + 'x = ' + vn(q) + ' {' + (p > 0 ? '−' : '+') + '} ' + Math.abs(p), b(k) + 'x = ' + b(k * x), 'x = ' + b(x)],
      'Đưa các số hạng chứa x về một vế, các số về vế kia, chuyển vế thì đổi dấu. ' + a + 'x − ' + (c === 1 ? '' : c) + 'x = ' + k + 'x; vế phải: ' + vn(q) + (p > 0 ? ' − ' : ' + ') + Math.abs(p) + ' = ' + vn(k * x) + '. Vậy x = ' + vn(k * x) + ' : ' + k + ' = ' + vn(x) + '.', { dau: '+−' });
  }
  function b4_xNgoac() {
    var a = rnd(2, 5), x = khac0(-8, 9), p = rnd(1, 9), c = rnd(2, 20), r = c - a * (x - p), t = x - p; if (!t) return b4_xNgoac();
    return buoc('Tìm x, biết ' + c + ' − ' + a + ' · (x − ' + p + ') = ' + vn(r) + ':', [a + ' · (x − ' + p + ') = ' + c + ' − ' + sgn(r) + ' = ' + b(a * t), 'x − ' + p + ' = ' + b(t), 'x = ' + b(x)],
      'Coi cả tích ' + a + ' · (x − ' + p + ') là số trừ: số trừ bằng số bị trừ trừ đi hiệu, được ' + vn(a * t) + '. Chia cho ' + a + ' được x − ' + p + ' = ' + vn(t) + ', rồi x = ' + vn(t) + ' + ' + p + ' = ' + vn(x) + '.');
  }
  function b4_hopLi() {
    var m = pick([5, 7, 9, 11, 13]), a = rnd(1, m - 1), n = rnd(1, 3), u = rnd(41, 89) / 10, v = r2(u - n), k = Math.random() < 0.5, h = m - a;
    if (k) return buoc('Tính hợp lí: (' + ps(a, m) + ' + ' + vn(u) + ') − (' + ps(-h, m) + ' + ' + vn(v) + ')', ['= ' + ps(a, m) + ' + ' + vn(u) + ' {+} ' + ps(h, m) + ' {−} ' + vn(v), '= (' + ps(a, m) + ' + ' + ps(h, m) + ') + (' + vn(u) + ' − ' + vn(v) + ') = ' + b(1) + ' + ' + b(n), '= ' + b(1 + n)],
      'Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi số hạng bên trong. Rồi nhóm hai phân số cùng mẫu, hai số thập phân với nhau: 1 + ' + n + ' = ' + (n + 1) + '.', { dau: '+−', am: 0 });
    return buoc('Tính hợp lí: ' + vn(u) + ' − (' + ps(a, m) + ' + ' + vn(v) + ') − ' + ps(h, m), ['= ' + vn(u) + ' {−} ' + ps(a, m) + ' {−} ' + vn(v) + ' − ' + ps(h, m), '= (' + vn(u) + ' − ' + vn(v) + ') − (' + ps(a, m) + ' {+} ' + ps(h, m) + ') = ' + b(n) + ' − ' + b(1), '= ' + b(n - 1)],
      'Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi số hạng bên trong. Khi nhóm hai số mang dấu trừ vào ngoặc có dấu trừ đằng trước thì trong ngoặc là dấu cộng. Kết quả: ' + n + ' − 1 = ' + (n - 1) + '.', { dau: '+−', am: 0, k: 2 });
  }
  function b4_datNgoac() {
    var a = rnd(10, 25), p = rnd(2, 5), q = rnd(2, 6), c = rnd(2, 7), E = [['(' + a + ' − ' + p + ') · ' + q + ' + ' + c, (a - p) * q + c], [a + ' − ' + p + ' · (' + q + ' + ' + c + ')', a - p * (q + c)], ['(' + a + ' − ' + p + ') · (' + q + ' + ' + c + ')', (a - p) * (q + c)], [a + ' − (' + p + ' · ' + q + ' + ' + c + ')', a - p * q - c], [a + ' − ' + p + ' · ' + q + ' + ' + c, a - p * q + c]];
    if (uniq(E.map(function (x) { return x[1]; })).length < 5) return b4_datNgoac(); var d = pick(E.slice(0, 4)), s = lay(E.filter(function (x) { return x !== d; }), 3);
    return chon('Đặt dấu ngoặc thế nào để biểu thức có giá trị bằng <b>' + vn(d[1]) + '</b>?', d[0], s.map(function (x) { return x[0]; }), 'Tính từng biểu thức: ' + [d].concat(s).map(function (x) { return x[0] + ' = ' + vn(x[1]); }).join('; ') + '.', { l: 'list' });
  }
  function b4_can() {
    var g = pick([100, 150, 200, 250, 300, 350, 400, 450]), a = rnd(3, 5), c = rnd(1, a - 2), p = pick([100, 200, 300]), q = (a - c) * g + p, V1 = pick(['gói kẹo', 'hộp bánh', 'quả cam', 'gói chè']);
    return buoc('Cân đĩa thăng bằng: đĩa bên trái có ' + a + ' ' + V1 + ' và quả cân ' + p + ' g; đĩa bên phải có ' + c + ' ' + V1 + ' và các quả cân tổng cộng ' + S(q) + ' g. Các ' + V1 + ' nặng bằng nhau. Mỗi ' + V1 + ' nặng bao nhiêu gam?',
      ['Gọi x là số gam của một ' + V1 + ': ' + a + 'x + ' + p + ' = ' + (c === 1 ? '' : c) + 'x + ' + S(q), b(a - c) + 'x = ' + S(q) + ' − ' + p + ' = ' + b(q - p), 'x = ' + b(g) + ' (g)'],
      'Bớt ở mỗi đĩa ' + c + ' ' + V1 + ' và ' + p + ' g thì cân vẫn thăng bằng: ' + (a - c) + 'x = ' + S(q - p) + '. Vậy x = ' + S(q - p) + ' : ' + (a - c) + ' = ' + g + ' (g).', { am: 0 });
  }
  function b4_thuaThieu() {
    var g = rnd(9, 30) * 2, a = rnd(3, 5), th = rnd(2, 8), ti = g - th, T = a * g + th, n = pick(NAMES), M = pick(['quyển sách', 'hộp bút', 'chiếc mũ', 'quả bóng']); if (ti <= 0) return b4_thuaThieu();
    return buoc(n + ' mang một số tiền đi mua ' + M + ' cùng loại. Nếu mua ' + a + ' ' + M.split(' ')[0] + ' thì thừa ' + th + ' nghìn đồng, mua ' + (a + 1) + ' ' + M.split(' ')[0] + ' thì thiếu ' + ti + ' nghìn đồng. Tìm giá một ' + M + '.',
      ['Gọi giá một ' + M.split(' ')[0] + ' là x (nghìn đồng). Số tiền mang đi: ' + a + 'x + ' + b(th) + ' = ' + (a + 1) + 'x − ' + b(ti), 'x = ' + b(g) + ' (nghìn đồng)', 'Số tiền mang đi: ' + b(T) + ' (nghìn đồng)'],
      'Thừa thì số tiền nhiều hơn ' + th + ', thiếu thì ít hơn ' + ti + '. Từ ' + a + 'x + ' + th + ' = ' + (a + 1) + 'x − ' + ti + ' suy ra x = ' + th + ' + ' + ti + ' = ' + g + '. Số tiền: ' + a + ' · ' + g + ' + ' + th + ' = ' + T + ' (nghìn đồng).', { am: 0 });
  }
  function b4_heSoPS() {
    var k = toigian([2, 3, 4, 5], 1.6), p = toigian([2, 3, 4, 6], 1), x = khac0(-8, 8), m = fr(k[0] * x, k[1]); if (Math.abs(k[0]) < 2) return b4_heSoPS(); var c = fr(m[0] * p[1] + p[0] * m[1], m[1] * p[1]);
    if (c[1] > 12 || !c[0] || m[1] === 1 && Math.random() < 0.7) return b4_heSoPS();
    return buoc('Tìm x, biết ' + ps(k[0], k[1]) + 'x ' + (p[0] > 0 ? '+ ' : '− ') + ps(Math.abs(p[0]), p[1]) + ' = ' + (c[1] === 1 ? vn(c[0]) : ps(c[0], c[1])) + ':' + GHI, [ps(k[0], k[1]) + 'x = ' + (m[1] === 1 ? b(m[0]) : op(m[0], m[1])), 'x = ' + b(x)],
      'Chuyển vế: ' + ps(k[0], k[1]) + 'x = ' + ketQua(c[0], c[1]) + (p[0] > 0 ? ' − ' : ' + ') + ps(Math.abs(p[0]), p[1]) + ' = ' + ketQua(m[0], m[1]) + '. Rồi chia cho ' + ps(k[0], k[1]) + ', tức là nhân với ' + ps(k[1] * Math.sign(k[0]), Math.abs(k[0])) + ', được x = ' + vn(x) + '.');
  }
  D.t4 = { 2: [b4_tinh, b4_ngoac, b4_xPhanSo, b4_x2, b4_thuTu, b4_sai, b4_nghiSo], 3: [b4_haiVe, b4_xNgoac, b4_hopLi, b4_datNgoac, b4_can, b4_thuaThieu, b4_heSoPS] };

  /* ---------- Bài 5. Làm quen với số thập phân vô hạn tuần hoàn ---------- */
  function chiaDai(n, d) {   /* phần nguyên, phần không lặp, chu kì của n/d */
    var I = Math.floor(n / d), r = n % d, vt = {}, s = ''; while (r && vt[r] === undefined) { vt[r] = s.length; r *= 10; s += Math.floor(r / d); r %= d; }
    return r ? [I, s.slice(0, vt[r]), s.slice(vt[r])] : [I, s, ''];
  }
  function vietTH(n, d) { var x = chiaDai(n, d); return x[0] + ',' + x[1] + (x[2] ? '(' + x[2] + ')' : ''); }
  function phanTich(d) { var s = [], p = 2, x = d; while (x > 1) { while (x % p === 0) { s.push(p); x /= p; } p++; } return s.join(' · '); }
  function b5_loai() {
    var A = [[3, 8], [7, 20], [9, 25], [11, 16], [13, 40], [7, 5], [6, 15], [9, 12], [21, 28], [3, 50]], B = [[5, 6], [4, 15], [2, 11], [7, 12], [5, 9], [8, 3], [7, 30], [10, 12], [4, 6], [5, 14]], a = lay(A, 3), c = lay(B, 3), g = a.concat(c).filter(function (x) { return gcd(x[0], x[1]) > 1; });
    return nhom('Không chia, xếp mỗi phân số vào nhóm đúng:', ['Số thập phân hữu hạn', 'Vô hạn tuần hoàn'], a.map(function (x) { return [x.join('/'), 0]; }).concat(c.map(function (x) { return [x.join('/'), 1]; })), 'Rút gọn phân số trước, rồi xem mẫu có ước nguyên tố nào khác 2 và 5 không. Không có thì viết được dưới dạng số thập phân hữu hạn.' + (g.length ? ' Ở đây phải rút gọn: ' + g.map(function (x) { return x.join('/') + ' = ' + fr(x[0], x[1]).join('/'); }).join('; ') + '.' : ''));
  }
  function b5_chuKi() {
    var x = pick([[5, 6], [7, 12], [4, 9], [5, 11], [7, 15], [11, 18], [13, 6], [8, 3], [7, 22], [11, 12], [2, 15], [17, 11], [5, 12], [4, 45], [13, 9], [1, 11], [7, 30]]), k = chiaDai(x[0], x[1]);
    return buoc('Thực hiện phép chia rồi viết ' + ps(x[0], x[1]) + ' dưới dạng số thập phân vô hạn tuần hoàn: <small>(ô cuối ghi chu kì ngắn nhất)</small>', [ps(x[0], x[1]) + ' = ' + k[0] + ',' + (k[1] ? '{' + k[1] + '}' : '') + '({' + k[2] + '})'],
      x[0] + ' : ' + x[1] + ' = ' + k[0] + ',' + k[1] + k[2] + k[2] + k[2] + '… Nhóm chữ số ' + k[2] + ' lặp lại mãi nên chu kì là ' + k[2] + ', viết gọn là ' + vietTH(x[0], x[1]) + '.', { am: 0, nam: 1 });
  }
  function b5_lamTron() {
    var k = pick([[50, 'hàng trăm', 100], [5, 'hàng chục', 10], [500, 'hàng nghìn', 1000], [0.5, 'hàng đơn vị', 1], [0.05, 'hàng phần mười', 0.1], [0.005, 'hàng phần trăm', 0.01]]), n, x, r;
    if (k[0] >= 5) { n = rnd(12345, 98765); x = n; } else x = r2(rnd(12345, 98765) / 1000);
    r = r2(Math.round((x + 1e-9) / k[2]) * k[2]); if (Math.abs(Math.abs(x - r) - k[0]) < 1e-6 || r === x) return b5_lamTron();
    return H.so('Làm tròn số ' + vn(x) + ' với <b>độ chính xác ' + vn(k[0]) + '</b>:', r, '', 'Độ chính xác bằng nửa đơn vị của hàng làm tròn, nên độ chính xác ' + vn(k[0]) + ' là làm tròn đến ' + k[1] + '. Được ' + vn(r) + '.', '', { neg: true, dec: true });
  }
  function b5_uoc() {
    var a = rnd(12, 49), c = rnd(3, 12), da = pick([-0.13, -0.21, 0.08, 0.17, 0.26, -0.07]), dc = pick([-0.12, 0.09, 0.15, -0.18, 0.21]), x = r2(a + da), y = r2(c + dc), n = pick([['Mảnh vườn hình chữ nhật dài {x} m, rộng {y} m. Ước lượng diện tích.', 'm²'], ['Mua {y} kg cam, mỗi ki-lô-gam giá {x} nghìn đồng (giả sử). Ước lượng số tiền.', 'nghìn đồng']]);
    if (n[1] !== 'm²' && a < 20) return b5_uoc(); if (n[1] === 'm²' && a <= c + 2) return b5_uoc();
    return buoc(n[0].replace('{x}', vn(x)).replace('{y}', vn(y)).replace(' (giả sử)', '') + ' <small>(làm tròn mỗi số đến hàng đơn vị rồi tính)</small>', [vn(x) + ' ≈ ' + b(a) + ' ; ' + vn(y) + ' ≈ ' + b(c), 'Nhân hai số vừa làm tròn, kết quả ước lượng: ' + b(a * c) + ' (' + n[1] + ')'],
      'Làm tròn đến hàng đơn vị: nhìn chữ số hàng phần mười, từ 5 trở lên thì thêm 1. ' + vn(x) + ' ≈ ' + a + ' và ' + vn(y) + ' ≈ ' + c + '. Tích gần bằng ' + a * c + '.', { am: 0 });
  }
  function b5_viTri2() {
    var L = pick([[5, 11], [7, 11], [4, 33], [23, 99], [41, 333], [5, 27], [8, 37], [26, 111], [16, 33]]), k = chiaDai(L[0], L[1]), c = k[2].length, n = rnd(20, 60), r = n % c, d = k[2][(n - 1) % c];
    return buoc('Cho số ' + vietTH(L[0], L[1]) + '. Tìm chữ số thứ ' + n + ' sau dấu phẩy.', ['Chu kì có ' + b(c) + ' chữ số', n + ' chia cho ' + b(c) + ' dư ' + b(r), 'Chữ số cần tìm là ' + b(d)], 'Các chữ số lặp theo nhóm ' + c + ' chữ số: ' + k[2] + '. ' + (r ? 'Chia dư ' + r + ' nên lấy chữ số thứ ' + r + ' của nhóm, là ' + d + '.' : 'Chia hết nên lấy chữ số cuối của nhóm, là ' + d + '.'), { am: 0, nam: 1 });
  }
  function b5_noi() {
    var P = lay([[1, 3], [5, 9], [4, 11], [5, 6], [3, 8], [7, 12], [9, 20], [2, 15], [7, 9], [6, 11]], 4);
    return noi('Nối mỗi phân số với cách viết dưới dạng số thập phân:', P.map(function (x) { return [x.join('/'), vietTH(x[0], x[1]).replace(/,$/, '')]; }), 'Lấy tử chia cho mẫu. ' + P.map(function (x) { return x.join('/') + ' = ' + vietTH(x[0], x[1]); }).join('; ') + '.');
  }
  function b5_soGan() {
    var c = rnd(1, 8), a = '0,(' + c + ')', v = c / 9, k = pick([2, 3]), y = r2(+('0.' + String(c).repeat(k))), z = r2(y + Math.pow(10, -k));
    return buoc('Điền dấu so sánh:', [a + ' {>} ' + vn(y), a + ' {<} ' + vn(z), a + ' {=} ' + ps(fr(c, 9)[0], fr(c, 9)[1])], a + ' = 0,' + String(c).repeat(5) + '… vẫn còn chữ số ' + c + ' ở phía sau nên lớn hơn ' + vn(y) + ' một chút, nhưng chưa tới ' + vn(z) + '. Còn ' + c + ' : 9 = ' + a + '.', { am: 0, dau: '<=>' });
  }
  function b5_thanhPS() {
    var k = rnd(0, 1), n, t, s; if (k) { n = pick([12, 15, 18, 27, 36, 45, 54, 63, 72, 81, 21, 24, 39, 48, 57, 66 + 9, 84, 96]); if (n % 11 === 0) return b5_thanhPS(); t = fr(n, 99); return buoc('Viết 0,(' + n + ') dưới dạng phân số tối giản, biết 0,(01) = ' + FR(1, 99) + ':', ['0,(' + n + ') = ' + b(n) + ' · 0,(01) = ' + ot(n, 99), 'Rút gọn: ' + op(t[0], t[1])], '0,(' + n + ') gấp ' + n + ' lần 0,(01) nên bằng ' + FR(n, 99) + '. Chia cả tử và mẫu cho ' + gcd(n, 99) + ' được ' + ps(t[0], t[1]) + '.', { am: 0 }); }
    var c = rnd(2, 8), i = rnd(1, 4), m = 9 * i + c; t = fr(m, 9); return buoc('Viết ' + i + ',(' + c + ') dưới dạng phân số tối giản, biết 0,(1) = ' + FR(1, 9) + ':', ['0,(' + c + ') = ' + ot(c, 9) , i + ',(' + c + ') = ' + i + ' + ' + ot(c, 9) + ' = ' + op(t[0], t[1])], '0,(' + c + ') gấp ' + c + ' lần 0,(1) nên bằng ' + ps(c, 9) + '. Thêm ' + i + ' được ' + ps(m, 9) + (t[1] === 9 ? '' : ' = ' + ketQua(m, 9)) + '.', { am: 0, k: 1 });
  }
  function b5_hon() {
    var a = rnd(1, 9), c = rnd(1, 8), t = fr(10 * a + c - a, 90); if (a === c) return b5_hon();
    return buoc('Viết x = 0,' + a + '(' + c + ') dưới dạng phân số:' + GHI, ['10x = ' + a + ',(' + c + ') ; 100x = ' + b(10 * a + c) + ',(' + c + ')', '100x − 10x = ' + b(10 * a + c) + ' − ' + a + ' nên 90x = ' + b(9 * a + c), 'x = ' + op(t[0], t[1])],
      'Nhân với 10 và 100 để phần sau dấu phẩy giống nhau, khi trừ thì phần lặp mất đi: 90x = ' + (10 * a + c) + ' − ' + a + ' = ' + (9 * a + c) + '. Vậy x = ' + ps(9 * a + c, 90) + (t[1] === 90 ? '' : ' = ' + ps(t[0], t[1])) + '.', { am: 0, nam: 1 });
  }
  function b5_viTri6() {
    var a = pick([1, 2, 3, 4, 5, 6]), k = chiaDai(a, 7)[2], n = rnd(100, 2026), r = n % 6; if (!r) return b5_viTri6();
    return buoc('Biết ' + FR(a, 7) + ' = 0,(' + k + '). Tìm chữ số thứ ' + S(n) + ' sau dấu phẩy.', ['Chu kì có ' + b(6) + ' chữ số', S(n) + ' chia cho ' + b(6) + ' dư ' + b(r), 'Chữ số cần tìm là ' + b(k[r - 1])], 'Cứ 6 chữ số lại lặp lại. ' + S(n) + ' = 6 · ' + (n - r) / 6 + ' + ' + r + ' nên chữ số cần tìm là chữ số thứ ' + r + ' của chu kì ' + k + ', đó là ' + k[r - 1] + '.', { am: 0, nam: 1 });
  }
  function b5_chonTu() {
    var M = pick([[30, 3], [12, 3], [15, 3], [60, 3], [28, 7], [35, 7], [14, 7], [18, 9], [45, 9]]), D1 = [], S1 = [], i; for (i = 1; i < 40; i++) (i % M[1] ? S1 : D1).push(String(i)); D1 = lay(D1.slice(0, 5), 2); S1 = lay(S1.slice(0, 12), 3);
    return nhieu('Với những giá trị nào của a thì ' + FR('a', M[0]) + ' viết được dưới dạng số thập phân <b>hữu hạn</b>?', D1, S1, M[0] + ' = ' + phanTich(M[0]) + '. Muốn mẫu sau khi rút gọn chỉ còn thừa số 2 và 5 thì a phải chia hết cho ' + M[1] + '.');
  }
  function b5_tong() {
    var a = rnd(1, 8), c = rnd(1, 8), t = fr(a + c, 9), u = rnd(0, 1); if (u && a <= c) return b5_tong(); if (u) t = fr(a - c, 9);
    return buoc('Tính 0,(' + a + ') ' + (u ? '−' : '+') + ' 0,(' + c + ') bằng cách đổi ra phân số:' + GHI, ['0,(' + a + ') = ' + FR(b(a), 9) + ' ; 0,(' + c + ') = ' + FR(b(c), 9), 'Kết quả: ' + (t[1] === 1 ? b(t[0]) : op(t[0], t[1]))], '0,(1) = ' + FR(1, 9) + ' nên 0,(' + a + ') = ' + FR(a, 9) + ', 0,(' + c + ') = ' + FR(c, 9) + '. ' + (u ? 'Hiệu' : 'Tổng') + ' là ' + ketQua(u ? a - c : a + c, 9) + '.', { am: 0, k: u });
  }
  function b5_xep() {
    var c = rnd(2, 7), e = c + 1, K = [['0,' + c, c / 10], ['0,' + c + c, c * 11 / 100], ['0,(' + c + ')', c / 9], ['0,' + c + '(' + e + ')', (10 * c + e - c) / 90], ['0,' + c + e, (10 * c + e) / 100], ['0,(' + c + e + ')', (10 * c + e) / 99]], L = lay(K, 4); if (Math.abs(K[4][1] - K[5][1]) < 1e-9) return b5_xep();
    var r = L.slice().sort(function (x, y) { return x[1] - y[1]; }), dai = function (t) { var m = /^0,(\d*)(?:\((\d+)\))?$/.exec(t), s = m[1] || ''; if (!m[2]) return '0,' + s; while (s.length < 5) s += m[2]; return '0,' + s.slice(0, 5) + '…'; };
    return xep('Xếp các số theo thứ tự <b>từ bé đến lớn</b>:', r.map(function (x) { return x[0]; }), 'Viết dài ra rồi so sánh từng hàng: ' + r.map(function (x) { return x[0] + ' là ' + dai(x[0]); }).join('; ') + '.');
  }
  function b5_nguoc() {
    var h = pick([10, 100, 1000]), k = rnd(12, 98) * h, T = { 10: 'hàng chục', 100: 'hàng trăm', 1000: 'hàng nghìn' };
    return buoc('Một số tự nhiên làm tròn đến ' + T[h] + ' thì được ' + S(k) + '. Số đó bé nhất và lớn nhất có thể là bao nhiêu?', ['Bé nhất là ' + b(k - h / 2), 'Lớn nhất là ' + b(k + h / 2 - 1), 'Có tất cả ' + b(h) + ' số tự nhiên như vậy'],
      'Từ ' + S(k - h / 2) + ' trở lên thì làm tròn lên thành ' + S(k) + '; đến ' + S(k + h / 2 - 1) + ' vẫn làm tròn xuống ' + S(k) + '; còn ' + S(k + h / 2) + ' đã làm tròn thành ' + S(k + h) + '. Số các số: ' + S(k + h / 2 - 1) + ' − ' + S(k - h / 2) + ' + 1 = ' + S(h) + '.', { am: 0 });
  }
  D.t5 = { 2: [b5_loai, b5_chuKi, b5_lamTron, b5_uoc, b5_viTri2, b5_noi, b5_soGan], 3: [b5_thanhPS, b5_hon, b5_viTri6, b5_chonTu, b5_tong, b5_xep, b5_nguoc] };

  /* ---------- Bài 6. Số vô tỉ. Căn bậc hai số học ---------- */
  function b6_giua() {
    var k = rnd(3, 14), n; do { n = rnd(k * k + 1, (k + 1) * (k + 1) - 1); } while (false);
    return buoch(can(n) + ' nằm giữa hai số tự nhiên liên tiếp nào?', [mu(b(k), 2) + ' < ' + n + ' < ' + mu(b(k + 1), 2), 'Vậy ' + b(k) + ' < ' + can(n) + ' < ' + b(k + 1)], 'Tìm hai số chính phương đứng sát hai bên ' + n + ': ' + k + '² = ' + k * k + ' và ' + (k + 1) + '² = ' + (k + 1) * (k + 1) + '. Vì ' + k * k + ' < ' + n + ' < ' + (k + 1) * (k + 1) + ' nên ' + k + ' < ' + can(n) + ' < ' + (k + 1) + '.');
  }
  function b6_canh() {
    var a = pick([1.1, 1.2, 1.3, 1.5, 2.5, 0.8, 0.9, 1.4, 11, 12, 13, 14, 15, 16, 18, 21, 25]), s = r2(a * a), u = a < 3 ? 'm' : 'cm', V1 = pick(['chiếc khăn trải bàn hình vuông', 'mặt bàn hình vuông', 'tấm bìa hình vuông', 'viên gạch hình vuông']); if (a < 3 && /bìa|gạch/.test(V1) || a > 3 && /khăn|bàn/.test(V1)) return b6_canh();
    return buoch('Một ' + V1 + ' có diện tích ' + vn(s) + ' ' + u + '². Tính độ dài cạnh và chu vi của nó.', ['Cạnh: ' + can(vn(s)) + ' = ' + b(a) + ' (' + u + ')', 'Chu vi: 4 · ' + b(a) + ' = ' + b(r2(4 * a)) + ' (' + u + ')'], 'Cạnh hình vuông là căn bậc hai số học của diện tích. Vì ' + vn(a) + '² = ' + vn(s) + ' nên cạnh dài ' + vn(a) + ' ' + u + '. Chu vi bằng 4 lần cạnh: ' + vn(r2(4 * a)) + ' ' + u + '.', { comma: 1 });
  }
  function b6_voTi() {
    var A = ['√2', '√3', '√5', '√7', '√8', '√10', '√15', 'π', '−√6', '√50', '0,1010010001…'], B = ['√16', '√0,25', '−√9', '0,(3)', '1,41', '√(4/9)', '√100', '3,14', '−2,(15)', '√1,44', '22/7'], a = lay(A, 3), c = lay(B, 3);
    var gt = { '√16': '√16 = 4', '√0,25': '√0,25 = 0,5', '−√9': '−√9 = −3', '√(4/9)': '√(4/9) = 2/3', '√100': '√100 = 10', '√1,44': '√1,44 = 1,2', '0,(3)': '0,(3) = 1/3' }, g = c.filter(function (x) { return gt[x]; }).map(function (x) { return gt[x]; });
    return nhieu('Số nào là <b>số vô tỉ</b>?', a, c, 'Số vô tỉ viết được dưới dạng số thập phân vô hạn <b>không</b> tuần hoàn. Căn bậc hai của số không chính phương là số vô tỉ.' + (g.length ? ' Còn ' + g.join('; ') + ' là số hữu tỉ.' : ' Các số còn lại đều viết được thành phân số.'));
  }
  function b6_tinh() {
    var p = rnd(2, 12), q = rnd(2, 12), a = rnd(2, 5), c = rnd(2, 5), r = a * p - c * q; if (p === q) return b6_tinh();
    return buoc('Tính ' + a + can(p * p) + ' − ' + c + can(q * q) + ':', ['= ' + a + ' · ' + b(p) + ' − ' + c + ' · ' + b(q), '= ' + b(a * p) + ' − ' + b(c * q), '= ' + b(r)], can(p * p) + ' = ' + p + ' vì ' + p + '² = ' + p * p + '; ' + can(q * q) + ' = ' + q + ' vì ' + q + '² = ' + q * q + '. Nhân trước, trừ sau: ' + a * p + ' − ' + c * q + ' = ' + vn(r) + '.');
  }
  function b6_gach() {
    var g = pick([20, 25, 30, 40, 50, 60]), k = rnd(6, 20), m = k * g / 100; if (!Number.isInteger(m) || m < 3 || m > 9) return b6_gach();
    return buoch('Nền một căn phòng hình vuông có diện tích ' + m * m + ' m². Người ta lát kín nền bằng gạch vuông cạnh ' + g + ' cm. Cần bao nhiêu viên gạch?', ['Cạnh căn phòng: ' + can(m * m) + ' = ' + b(m) + ' (m) = ' + b(m * 100) + ' (cm)', 'Mỗi hàng có: ' + b(m * 100) + ' : ' + g + ' = ' + b(k) + ' (viên)', 'Tất cả: ' + mu(b(k), 2) + ' = ' + b(k * k) + ' (viên)'],
      'Tìm cạnh bằng căn bậc hai số học của diện tích, đổi ra xăng-ti-mét rồi chia cho cạnh viên gạch. Có ' + k + ' hàng, mỗi hàng ' + k + ' viên: ' + k + ' · ' + k + ' = ' + k * k + ' (viên).');
  }
  function b6_noi() {
    var K = lay([['√0,09', '0,3'], ['√1,21', '1,1'], ['√(4/9)', '2/3'], ['√10 000', '100'], ['−√81', '−9'], ['√0,0004', '0,02'], ['√(25/36)', '5/6'], ['√2,25', '1,5'], ['√(9/16)', '3/4'], ['√900', '30'], ['−√0,49', '−0,7']], 4);
    return noi('Nối mỗi số với giá trị của nó:', K, 'Tìm số không âm mà bình phương lên bằng số dưới dấu căn. ' + K.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.');
  }
  function b6_dung() {
    var a = rnd(3, 9), D1 = [['√' + a * a + ' = ' + a], ['−√' + a * a + ' = −' + a], ['√((−' + a + ')²) = ' + a], ['−' + a * a + ' không có căn bậc hai số học'], ['√0 = 0']], S1 = [['√' + a * a + ' = −' + a, 'căn bậc hai số học là số không âm'], ['√' + a * a + ' = ±' + a, 'căn bậc hai số học chỉ có một giá trị, là số không âm'], ['√((−' + a + ')²) = −' + a, '(−' + a + ')² = ' + a * a + ' nên căn bậc hai số học là ' + a], ['√' + a + ' = ' + a * a, a * a + ' là bình phương của ' + a + ', không phải căn'], ['√' + 2 * a + ' = ' + a, a + ' là một nửa của ' + 2 * a + ', không phải căn']];
    if (a * a === 2 * a) return b6_dung(); var d = lay(D1, 3), s = lay(S1, 2);
    return nhieu('Khẳng định nào đúng?', d.map(function (x) { return x[0]; }), s.map(function (x) { return x[0]; }), 'Căn bậc hai số học của số a không âm là số <b>không âm</b> mà bình phương bằng a. Chỗ sai: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b6_soSanh() {
    var k = rnd(4, 12), n = k * k + pick([-2, -1, 1, 2]), c = k * k < n ? '<' : '>', v = rnd(0, 1);
    if (v) return buoch('So sánh ' + k + ' và ' + can(n) + ':', [k + ' = ' + can(b(k * k)), k * k + ' {' + c + '} ' + n + ' nên ' + k + ' {' + c + '} ' + can(n)], 'Viết ' + k + ' dưới dạng căn: ' + k + ' = ' + can(k * k) + '. Số dưới dấu căn nào lớn hơn thì căn bậc hai lớn hơn.', { dau: '<=>' });
    var p = rnd(3, 8), q = rnd(3, 8), h = Math.random() < 0.5, x = h ? p * p + 1 : p * p - 1, y = h ? q * q + rnd(1, 2) : q * q - rnd(1, 2); if (p === q) return b6_soSanh();
    return buoch('Không dùng máy tính, so sánh ' + can(x) + ' + ' + can(y) + ' với ' + (p + q) + ':', [can(x) + ' {' + (h ? '>' : '<') + '} ' + can(p * p) + ' = ' + b(p), can(y) + ' {' + (h ? '>' : '<') + '} ' + can(q * q) + ' = ' + b(q), 'Vậy ' + can(x) + ' + ' + can(y) + ' {' + (h ? '>' : '<') + '} ' + (p + q)], 'So sánh từng căn với số tự nhiên gần nhất: ' + p + ' = ' + can(p * p) + ' và ' + q + ' = ' + can(q * q) + '. Hai số đều ' + (h ? 'lớn hơn' : 'bé hơn') + ' thì tổng cũng ' + (h ? 'lớn hơn' : 'bé hơn') + ' ' + p + ' + ' + q + ' = ' + (p + q) + '.', { dau: '<=>', k: 1 });
  }
  function b6_timX() {
    var k = rnd(0, 2), c = rnd(2, 12), a = khac0(-9, 9), m, p;
    if (k === 0) return buoc('Tìm x, biết ' + can('x ' + (a > 0 ? '+ ' : '− ') + Math.abs(a)) + ' = ' + c + ':', ['x ' + (a > 0 ? '+ ' : '− ') + Math.abs(a) + ' = ' + mu(c, 2) + ' = ' + b(c * c), 'x = ' + b(c * c - a)], 'Căn bậc hai số học của một số bằng ' + c + ' thì số đó bằng ' + c + '² = ' + c * c + '. Từ đó x = ' + c * c + (a > 0 ? ' − ' + a : ' + ' + -a) + ' = ' + vn(c * c - a) + '.');
    if (k === 1) { m = rnd(2, 5); p = rnd(1, 9); return buoc('Tìm x, biết ' + m + can('x') + ' − ' + p + ' = ' + vn(m * c - p) + ':', [m + can('x') + ' = ' + b(m * c), can('x') + ' = ' + b(c), 'x = ' + b(c * c)], 'Tìm ' + can('x') + ' trước: ' + m + can('x') + ' = ' + sgn(m * c - p) + ' + ' + p + ' = ' + m * c + ', nên ' + can('x') + ' = ' + c + '. Vậy x = ' + c + '² = ' + c * c + '.'); }
    return buoc('Tìm x, biết ' + mu('x', 2) + ' = ' + c * c + ' và x &lt; 0: <small>(viết số dương trước)</small>', ['Các số có bình phương bằng ' + c * c + ' là ' + b(c) + ' và ' + b(-c), 'Vì x &lt; 0 nên x = ' + b(-c)], 'Có hai số bình phương bằng ' + c * c + ': ' + c + ' và −' + c + '. Đề cho x âm nên x = −' + c + '.');
  }
  function b6_dem() {
    var a = rnd(2, 9), c = a + rnd(1, 3), n = c * c - a * a - 1;
    return buoch('Có bao nhiêu số tự nhiên n thỏa mãn ' + a + ' < ' + can('n') + ' < ' + c + '?', [b(a * a) + ' < n < ' + b(c * c), 'n đi từ ' + b(a * a + 1) + ' đến ' + b(c * c - 1), 'Có ' + b(n) + ' số n'], 'Bình phương cả ba vế: ' + a + '² = ' + a * a + ', ' + c + '² = ' + c * c + '. Số các số từ ' + (a * a + 1) + ' đến ' + (c * c - 1) + ' là ' + (c * c - 1) + ' − ' + (a * a + 1) + ' + 1 = ' + n + '.');
  }
  function b6_vuon() {
    var a = rnd(4, 15), k = rnd(2, 4), T = pick(['mảnh vườn', 'thửa ruộng', 'sân chơi', 'bể bơi']);
    return buoch('Một ' + T + ' hình chữ nhật có chiều dài gấp ' + k + ' lần chiều rộng và diện tích ' + S(k * a * a) + ' m². Tính chu vi ' + T + '.', ['Chia ' + T + ' thành ' + k + ' hình vuông bằng nhau, mỗi hình có diện tích ' + S(k * a * a) + ' : ' + k + ' = ' + b(a * a) + ' (m²)', 'Chiều rộng: ' + b(a) + ' m ; chiều dài: ' + b(k * a) + ' m', 'Chu vi: ' + b(2 * (k + 1) * a) + ' m'],
      'Chiều rộng là cạnh của hình vuông nhỏ: ' + can(a * a) + ' = ' + a + ' (m). Chiều dài ' + k + ' · ' + a + ' = ' + k * a + ' (m). Chu vi: 2 · (' + k * a + ' + ' + a + ') = ' + 2 * (k + 1) * a + ' (m).');
  }
  function b6_tong() {
    var P = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]]), A = P[0] * P[0], B = P[1] * P[1];
    return buoch('Tính rồi so sánh ' + can(A + ' + ' + B) + ' và ' + can(A) + ' + ' + can(B) + ':', [can(A + ' + ' + B) + ' = ' + can(b(A + B)) + ' = ' + b(P[2]), can(A) + ' + ' + can(B) + ' = ' + P[0] + ' + ' + P[1] + ' = ' + b(P[0] + P[1]), 'Vậy ' + can(A + ' + ' + B) + ' {<} ' + can(A) + ' + ' + can(B)], 'Dấu căn phủ lên cả tổng thì phải cộng trước rồi mới lấy căn. Căn của một tổng <b>không</b> bằng tổng các căn: ' + P[2] + ' < ' + (P[0] + P[1]) + '.', { dau: '<=>' });
  }
  function b6_ganDung() {
    var n = pick([2, 3, 5, 6, 7, 8, 10, 11, 13, 14, 15, 17, 18, 20, 22, 23, 27, 30, 33, 40]), v = Math.sqrt(n), l = Math.floor(v * 10) / 10, h = r2(l + 0.1), A = r2(l * l), B = r2(h * h), g = r2(Math.round(v * 10) / 10), kh = [r2(n - A), r2(B - n)]; if (Math.abs(kh[0] - kh[1]) < 0.12) return b6_ganDung();
    return buoch('Không dùng nút căn, tìm giá trị gần đúng của ' + can(n) + ' đến hàng phần mười:', [vn(l) + '² = ' + b(A) + ' ; ' + vn(h) + '² = ' + b(B), n + ' gần với ' + b(g === l ? A : B) + ' hơn', 'Vậy ' + can(n) + ' ≈ ' + b(g)], vn(A) + ' < ' + n + ' < ' + vn(B) + ' nên ' + can(n) + ' nằm giữa ' + vn(l) + ' và ' + vn(h) + '. Khoảng cách từ ' + n + ' đến hai số là ' + vn(kh[0]) + ' và ' + vn(kh[1]) + ', nên lấy ' + vn(g) + '.', { comma: 1 });
  }
  function b6_xep() {
    var K = [['√2', Math.SQRT2], ['1,4', 1.4], ['3/2', 1.5], ['√3', Math.sqrt(3)], ['1,(6)', 5 / 3], ['√5', Math.sqrt(5)], ['2,2', 2.2], ['π', Math.PI], ['3,(1)', 28 / 9], ['√10', Math.sqrt(10)], ['√8', Math.sqrt(8)], ['2,8', 2.8], ['√1,96', 1.4], ['1,8', 1.8], ['5/2', 2.5], ['√6', Math.sqrt(6)]], L; do { L = sample(K, 4); } while (L.filter(function (x) { return /√|π/.test(x[0]); }).length < 2 || L.some(function (x, i) { return L.some(function (y, j) { return i < j && Math.abs(x[1] - y[1]) < 0.012; }); }));
    var r = L.slice().sort(function (x, y) { return x[1] - y[1]; });
    return xep('Xếp các số thực theo thứ tự <b>từ bé đến lớn</b>:', r.map(function (x) { return x[0]; }), 'Lấy giá trị gần đúng rồi so sánh: ' + r.map(function (x) { return x[0] + ' ' + gan3(x[1]); }).join('; ') + '. Cũng có thể so sánh bình phương của chúng.');
  }
  D.t6 = { 2: [b6_giua, b6_canh, b6_voTi, b6_tinh, b6_gach, b6_noi, b6_dung], 3: [b6_soSanh, b6_timX, b6_dem, b6_vuon, b6_tong, b6_ganDung, b6_xep] };

  /* ---------- Bài 7. Tập hợp các số thực ---------- */
  function b7_tinh() {
    var a = rnd(11, 89) / 10, c = rnd(11, 89) / 10, d = rnd(2, 12), k = Math.random() < 0.5, r = k ? r2(a + c - d) : r2(d - a + c);
    return k ? buoc('Tính |−' + vn(a) + '| + |' + vn(c) + '| − |−' + d + '|:', ['= ' + b(a) + ' + ' + b(c) + ' − ' + b(d), '= ' + b(r)], 'Giá trị tuyệt đối của số âm là số đối của nó, của số dương là chính nó. ' + vn(a) + ' + ' + vn(c) + ' − ' + d + ' = ' + vn(r) + '.', { comma: 1 })
      : buoc('Tính |−' + d + '| − (|' + vn(a) + '| − |−' + vn(c) + '|):', ['= ' + b(d) + ' − (' + b(a) + ' − ' + b(c) + ')', '= ' + b(r)], 'Bỏ dấu giá trị tuyệt đối trước, rồi tính trong ngoặc: ' + vn(a) + ' − ' + vn(c) + ' = ' + vn(r2(a - c)) + '; ' + d + ' − ' + sgn(r2(a - c)) + ' = ' + vn(r) + '.', { comma: 1, k: 1 });
  }
  function b7_khoangCach() {
    var a = rnd(-9, 4) / 2, c = a + rnd(3, 13) / 2; if (c > 5 || a * c >= 0) return b7_khoangCach();
    return H.so('Hai điểm A, B trên trục số biểu diễn hai số ' + vn(a) + ' và ' + vn(c) + '. Độ dài đoạn AB bằng bao nhiêu đơn vị?', r2(c - a), '', 'A cách O là |' + vn(a) + '| = ' + vn(-a) + ', B cách O là |' + vn(c) + '| = ' + vn(c) + '. A và B nằm hai phía của O nên AB = ' + vn(-a) + ' + ' + vn(c) + ' = ' + vn(r2(c - a)) + '.', V('ts', -5, 5, 0.5, '-5,-4,-3,-2,-1,0,1,2,3,4,5', 'A:' + a + ',B:' + c), { neg: true, dec: true });
  }
  function b7_xep() {
    var K = [['−√5', -Math.sqrt(5)], ['−2', -2], ['−2,3', -2.3], ['0,(3)', 1 / 3], ['√2', Math.SQRT2], ['1,5', 1.5], ['−1,(3)', -4 / 3], ['−√2', -Math.SQRT2], ['π', Math.PI], ['3,1', 3.1], ['|−3,5|', 3.5], ['−|−1,2|', -1.2], ['0', 0]], L; do { L = sample(K, 5); } while (L.filter(function (x) { return x[1] < 0; }).length < 2 || L.filter(function (x) { return /√|π|\|/.test(x[0]); }).length < 2 || L.some(function (x, i) { return L.some(function (y, j) { return i < j && Math.abs(x[1] - y[1]) < 0.03; }); }));
    var r = L.slice().sort(function (x, y) { return x[1] - y[1]; }), g = r.filter(function (x) { return /√|π|\||\(/.test(x[0]); });
    return xep('Xếp các số thực theo thứ tự <b>từ bé đến lớn</b>:', r.map(function (x) { return x[0]; }), 'Đổi về số thập phân: ' + g.map(function (x) { return x[0] + ' ' + gan3(x[1]); }).join('; ') + '. Số âm nào ở xa số 0 hơn thì bé hơn.');
  }
  function b7_timX() {
    var a = khac0(-7, 7), c = rnd(1, 9);
    return buoc('Tìm x, biết |x ' + (a > 0 ? '− ' + a : '+ ' + -a) + '| = ' + c + ': <small>(viết trường hợp số dương trước)</small>', ['x ' + (a > 0 ? '− ' + a : '+ ' + -a) + ' = ' + b(c) + ' hoặc x ' + (a > 0 ? '− ' + a : '+ ' + -a) + ' = ' + b(-c), 'x = ' + b(a + c) + ' hoặc x = ' + b(a - c)],
      'Có hai số có giá trị tuyệt đối bằng ' + c + ' là ' + c + ' và −' + c + '. Trên trục số, x cách ' + vn(a) + ' một khoảng ' + c + ' đơn vị về hai phía: ' + vn(a + c) + ' và ' + vn(a - c) + '.');
  }
  function b7_dung() {
    var D1 = [['Mọi số tự nhiên đều là số thực'], ['√3 ∈ ℝ'], ['Số 0 không là số dương, cũng không là số âm'], ['Mỗi số vô tỉ là một số thực'], ['Hai số đối nhau có giá trị tuyệt đối bằng nhau'], ['|a| ≥ 0 với mọi số thực a'], ['−4 ∈ ℝ']], S1 = [['Mọi số thực đều là số hữu tỉ', '√2 là số thực nhưng không là số hữu tỉ'], ['√3 ∈ ℚ', '√3 là số vô tỉ'], ['|a| = a với mọi số thực a', 'với a = −2 thì |a| = 2'], ['Số vô tỉ không có số đối', 'số đối của √2 là −√2'], ['−4 ∉ ℝ', 'số nguyên nào cũng là số thực'], ['Nếu |a| > |b| thì a > b', 'ví dụ |−5| > |2| nhưng −5 < 2']];
    var d = lay(D1, 3), s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', d.map(function (x) { return x[0]; }), s.map(function (x) { return x[0]; }), 'Tập hợp số thực ℝ gồm số hữu tỉ và số vô tỉ. Chỗ sai: ' + s.map(function (x) { return x[1]; }).join('; ') + '.', { });
  }
  function b7_saiSo() {
    var T = pick([['Gói đường ghi khối lượng', 500, 5, 'g'], ['Hộp sữa ghi thể tích', 180, 3, 'ml'], ['Bao gạo ghi khối lượng', 5000, 50, 'g'], ['Thanh gỗ cần cắt dài', 120, 0.5, 'cm'], ['Chai nước ghi thể tích', 500, 4, 'ml']]), m = T[1], d = T[2], DU = [m, m + d, m - d, r2(m + d * 0.6), r2(m - d * 0.4)], SA = [r2(m + d * 1.2), r2(m - d * 1.4), r2(m - d * 2), r2(m + d * 1.8)], a = lay(DU, 2), s = lay(SA, 2);
    if (!a.some(function (x) { return x !== m; })) return b7_saiSo();
    return nhieu(T[0] + ' ' + S(m) + ' ' + T[3] + '. Sản phẩm đạt yêu cầu nếu số đo thật x thỏa mãn |x − ' + S(m) + '| ≤ ' + vn(d) + '. Số đo nào <b>đạt</b>?', a.map(function (x) { return vn(x) + ' ' + T[3]; }), s.map(function (x) { return vn(x) + ' ' + T[3]; }), '|x − ' + S(m) + '| là độ lệch so với ' + S(m) + '. Độ lệch không quá ' + vn(d) + ' nghĩa là x từ ' + vn(r2(m - d)) + ' đến ' + vn(r2(m + d)) + '.');
  }
  function b7_lamTron() {
    var x = pick([['π = 3,14159265…', 3.14159265], ['√2 = 1,41421356…', 1.41421356], ['√3 = 1,73205080…', 1.7320508], ['√5 = 2,23606797…', 2.23606797], ['√7 = 2,64575131…', 2.64575131], ['√10 = 3,16227766…', 3.16227766], ['√11 = 3,31662479…', 3.31662479]]), t = function (k) { return Math.round(x[1] * Math.pow(10, k)) / Math.pow(10, k); };
    return buoch('Biết ' + x[0] + ' Làm tròn số này:', ['Đến hàng phần mười: ' + b(t(1)), 'Đến hàng phần trăm: ' + b(t(2)), 'Đến hàng phần nghìn: ' + b(t(3))], 'Nhìn chữ số ngay sau hàng làm tròn: từ 5 trở lên thì thêm 1 vào hàng làm tròn, bé hơn 5 thì giữ nguyên. Kết quả: ' + vn(t(1)) + '; ' + vn(t(2)) + '; ' + vn(t(3)) + '.', { comma: 1 });
  }
  function b7_dem() {
    var a = pick([2.5, 3.7, 4.2, 5.9, 6.5, 3, 4, 5, 7]), n = Math.floor(a), be = Number.isInteger(a) && Math.random() < 0.5, k = be ? n - 1 : n;
    return buoc('Có bao nhiêu số nguyên x thỏa mãn |x| ' + (be ? '<' : '≤') + ' ' + vn(a) + '?', ['x là các số nguyên từ ' + b(-k) + ' đến ' + b(k), 'Có tất cả ' + b(2 * k + 1) + ' số'], '|x| là khoảng cách từ x đến 0. ' + (be ? 'Dấu < nên không lấy ' + n + ' và −' + n + '. ' : '') + 'Có ' + k + ' số dương, ' + k + ' số âm và số 0: 2 · ' + k + ' + 1 = ' + (2 * k + 1) + ' số.', { k: be });
  }
  function b7_2x() {
    var k = rnd(2, 4), x = rnd(-5, 7), y = rnd(-7, 5), A = k * (x + y) / 2, c = k * (x - y) / 2; if (x <= y || !Number.isInteger(A) || !Number.isInteger(c) || !A) return b7_2x();
    var V1 = k + 'x ' + (A > 0 ? '− ' + A : '+ ' + -A), p = rnd(1, 9);
    return buoc('Tìm x, biết |' + V1 + '| + ' + p + ' = ' + (c + p) + ': <small>(viết trường hợp số dương trước)</small>', ['|' + V1 + '| = ' + b(c), V1 + ' = ' + b(c) + ' hoặc ' + V1 + ' = ' + b(-c), 'x = ' + b(x) + ' hoặc x = ' + b(y)],
      'Chuyển ' + p + ' sang vế phải trước: ' + (c + p) + ' − ' + p + ' = ' + c + '. Rồi xét hai trường hợp: ' + k + 'x = ' + vn(c + A) + ' được x = ' + vn(x) + '; ' + k + 'x = ' + vn(-c + A) + ' được x = ' + vn(y) + '.');
  }
  function b7_nhoNhat() {
    var a = khac0(-8, 8), c = khac0(-15, 15), k = Math.random() < 0.5, V1 = '|x ' + (a > 0 ? '− ' + a : '+ ' + -a) + '|';
    return k ? buoc('Tìm giá trị nhỏ nhất của A = ' + V1 + ' ' + (c > 0 ? '+ ' : '− ') + Math.abs(c) + ':', [V1 + ' ≥ ' + b(0) + ' với mọi x', 'A nhỏ nhất bằng ' + b(c) + ' khi x = ' + b(a)], 'Giá trị tuyệt đối không bao giờ âm, nhỏ nhất là 0. Khi đó x ' + (a > 0 ? '− ' + a : '+ ' + -a) + ' = 0 nên x = ' + vn(a) + ' và A = ' + vn(c) + '.')
      : buoc('Tìm giá trị lớn nhất của A = ' + vn(c) + ' − ' + V1 + ':', [V1 + ' ≥ ' + b(0) + ' với mọi x', 'A lớn nhất bằng ' + b(c) + ' khi x = ' + b(a)], 'Trừ đi một số không âm thì kết quả không vượt quá ' + vn(c) + '. Dấu bằng xảy ra khi ' + V1 + ' = 0, tức là x = ' + vn(a) + '.', { k: 1 });
  }
  function b7_tong0() {
    var a = khac0(-9, 9), c = khac0(-9, 9);
    return buoc('Tìm x và y, biết |x ' + (a > 0 ? '− ' + a : '+ ' + -a) + '| + |y ' + (c > 0 ? '− ' + c : '+ ' + -c) + '| = 0:', ['Hai số không âm có tổng bằng 0 thì mỗi số bằng ' + b(0), 'x = ' + b(a), 'y = ' + b(c)], 'Giá trị tuyệt đối nào cũng lớn hơn hoặc bằng 0. Tổng bằng 0 thì cả hai phải bằng 0: x ' + (a > 0 ? '− ' + a : '+ ' + -a) + ' = 0 và y ' + (c > 0 ? '− ' + c : '+ ' + -c) + ' = 0. Vậy x = ' + vn(a) + ', y = ' + vn(c) + '.');
  }
  function b7_haiDiem() {
    var A = rnd(-6, 2), M = A + pick([-1, 1]) * rnd(2, 6), B = M + pick([-1, 1]) * rnd(1, 5), p = Math.abs(M - A), q = Math.abs(M - B), kh = [A - p, A + p], kb = [B - q, B + q]; if (A === B || kh[0] === kb[0] || kh[1] === kb[1] || Math.abs(B) > 9 || kh.filter(function (x) { return kb.indexOf(x) >= 0; }).length !== 1) return b7_haiDiem();
    return buoc('Trên trục số, điểm A biểu diễn số ' + vn(A) + ', điểm B biểu diễn số ' + vn(B) + '. Điểm M cách A là ' + p + ' đơn vị và cách B là ' + q + ' đơn vị. M biểu diễn số nào? <small>(viết số bé trước)</small>', ['Các số cách ' + vn(A) + ' là ' + p + ' đơn vị: ' + b(kh[0]) + ' và ' + b(kh[1]), 'Các số cách ' + vn(B) + ' là ' + q + ' đơn vị: ' + b(kb[0]) + ' và ' + b(kb[1]), 'Vậy M biểu diễn số ' + b(M)],
      'Mỗi khoảng cách cho hai vị trí, ở hai phía. Số nằm trong cả hai kết quả là ' + vn(M) + ', nên M biểu diễn số ' + vn(M) + '.');
  }
  function b7_kyHieu() {
    var D1 = ['a + b < 0', 'a · b < 0', 'a − b < 0', 'b − a > 0', '|a| > b'], S1 = ['a + b > 0', '|a| < |b|', 'a · b > 0', 'a − b > 0', '|a + b| = a + b'], n = rnd(5, 9), m = rnd(1, 4), d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Trên trục số, a là số âm, b là số dương và a cách 0 xa hơn b. Khẳng định nào đúng?', d, s, 'Thử với a = −' + n + ', b = ' + m + ': a + b = ' + vn(m - n) + ' < 0; a · b = ' + vn(-n * m) + ' < 0; a − b = ' + vn(-n - m) + ' < 0; |a| = ' + n + ' > ' + m + '.');
  }
  D.t7 = { 2: [b7_tinh, b7_khoangCach, b7_xep, b7_timX, b7_dung, b7_saiSo, b7_lamTron], 3: [b7_dem, b7_2x, b7_nhoNhat, b7_tong0, b7_haiDiem, b7_kyHieu, b6_xep] };

  /* ===== HÌNH HỌC: hàm dùng chung ===== */
  function gh(t) { return '<span class="gh">' + t + '</span>'; }   /* kí hiệu góc có mũ như trong SGK */
  function g1(v, i) { return hat7(v) + SUB7[i]; }   /* Â₁, B̂₃… (dùng cả trong thẻ chữ) */
  function dd(x) { return b(x) + '°'; }
  var RAD = Math.PI / 180;
  function diem(L) { return L.map(function (p) { return [p[0], Math.round(p[1] * 10) / 10, Math.round(p[2] * 10) / 10, p[3] || 't'].join(':'); }).join(','); }
  function huong(o, g, r) { return [o[0] + r * Math.cos(g * RAD), o[1] - r * Math.sin(g * RAD)]; }   /* điểm cách o một đoạn r theo hướng g độ (ngược chiều kim đồng hồ) */
  /* tam giác có góc A ở đỉnh trên, góc B bên trái; đáy nằm ngang, vừa khung mr × mc */
  function tamGiac(A, B, mr, mc) { var C = 180 - A - B, w = mr || 210, c = w * Math.sin(C * RAD) / Math.sin(A * RAD), y = c * Math.sin(B * RAD), k; mc = mc || 150; if (y > mc) { k = mc / y; w *= k; c *= k; y = mc; } return { A: [c * Math.cos(B * RAD), -y], B: [0, 0], C: [w, 0], w: w }; }
  function hoanVi(L) { if (L.length < 2) return [L]; var o = []; L.forEach(function (x, i) { hoanVi(L.slice(0, i).concat(L.slice(i + 1))).forEach(function (y) { o.push([x].concat(y)); }); }); return o; }
  /* xếp các dòng chứng minh: các dòng ở giữa (giả thiết) đứng theo thứ tự nào cũng được */
  function chungMinh(q, dau, giua, cuoi, e, o) { var tr = dau.concat(giua, cuoi); return Q_order(Object.assign({ prompt: q, tokens: tr, accepts: hoanVi(giua).map(function (g) { return dau.concat(g, cuoi); }), explain: e, key: q + '#' + tr.join('|'), finish: function (a) { return a.join('; '); } }, o || {})); }

  /* mọi cách xếp đúng: t[i] là các dòng phải đứng trước dòng i */
  function thuTu(n, t) { var o = []; (function di(L) { if (o.length >= 240) return; if (L.length === n) { o.push(L); return; } for (var i = 0; i < n; i++) if (L.indexOf(i) < 0 && (t[i] || []).every(function (j) { return L.indexOf(j) >= 0; })) di(L.concat(i)); })([]); return o; }
  function xepCM(q, s, t, e, o) { return Q_order(Object.assign({ prompt: q + '<br>Xếp các bước theo đúng thứ tự:', tokens: s, accepts: thuTu(s.length, t).map(function (L) { return L.map(function (i) { return s[i]; }); }), explain: e, key: q + '#' + s.join('|'), finish: function (a) { return a.join('; '); } }, o || {})); }

  /* ---------- Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc ---------- */
  /* hai đường thẳng xx', yy' cắt nhau tại O; góc xOy = a */
  function haiDuong(a, goc) { var A = huong([0, 0], 0, 105), B = huong([0, 0], 180, 105), C = huong([0, 0], a, 92), E = huong([0, 0], a + 180, 92), H1 = huong([0, 0], a / 2 + 270, Math.max(20, 11 / Math.cos(a / 2 * Math.PI / 180))), hai = /BOD/.test(goc); return V('hh', diem([['O', 0, 0, hai ? '0' : a < 90 ? 'br' : 'bl'], ['A', A[0], A[1], '0'], ['B', B[0], B[1], '0'], ['C', C[0], C[1], '0'], ['D', E[0], E[1], '0']]), "BA:x;AB:x';DC:y;CD:y'", '', goc, hai ? Math.round(H1[0]) + ':' + Math.round(H1[1]) + ':O' : ''); }
  function b8_doiDinh() {
    var a = pick([rnd(35, 80), rnd(100, 145)]);
    return buoch('Hai đường thẳng xx\' và yy\' cắt nhau tại O, biết góc xOy = ' + a + '°. Tính các góc còn lại.', ['Góc x\'Oy\' = ' + dd(a), 'Góc xOy\' = 180° − ' + a + '° = ' + dd(180 - a), 'Góc x\'Oy = ' + dd(180 - a)],
      'Góc x\'Oy\' đối đỉnh với góc xOy nên bằng ' + a + '°. Góc xOy\' kề bù với góc xOy nên bằng 180° − ' + a + '° = ' + (180 - a) + '°. Góc x\'Oy đối đỉnh với góc xOy\' nên cũng bằng ' + (180 - a) + '°.', { v: haiDuong(a, 'AOC=' + a + '°') });
  }
  function b8_phanGiac() {
    var a = rnd(15, 70) * 2, k = 180 - a, t = a + k / 2;
    return buoch('Hai góc xOy và yOz kề bù, góc xOy = ' + a + '°. Tia Ot là tia phân giác của góc yOz. Tính góc xOt.', ['Góc yOz = 180° − ' + a + '° = ' + dd(k), 'Góc yOt = ' + k + '° : 2 = ' + dd(k / 2), 'Góc xOt = ' + a + '° + ' + k / 2 + '° = ' + dd(t)],
      'Kề bù thì tổng bằng 180°, tia phân giác chia góc yOz thành hai phần bằng nhau. Góc xOt gồm góc xOy và góc yOt: ' + a + '° + ' + k / 2 + '° = ' + t + '°.', { v: V('goc', 'O', 'x:0,y:' + a + ',t:' + t + ',z:180', 'xy=' + a + '°,yt=.,tz=.') });
  }
  function b8_nhanBiet() {
    var k = rnd(0, 1), a = 0, P = { A: 0, B: 1 }, L = [[0, 'O₁ và O₄'], [0, 'O₂ và O₅'], [0, 'O₃ và O₆']], S1 = ['O₁ và O₃', 'O₂ và O₄', 'O₁ và O₂', 'O₃ và O₅', 'O₄ và O₆', 'O₅ và O₆'], u = pick([[0, 55, 115], [10, 65, 125], [0, 50, 120]]), Q = [], c = 'ABCDEG', M = [u[0], u[1], u[2], u[0] + 180, u[1] + 180, u[2] + 180];
    M.forEach(function (g, i) { var p = huong([0, 0], g, 98); Q.push([c[i], p[0], p[1], '0']); });
    var chu = M.map(function (g, i) { var n = M[(i + 1) % 6] + (i === 5 ? 360 : 0), p = huong([0, 0], (g + n) / 2, 40); return Math.round(p[0]) + ':' + Math.round(p[1]) + ':' + (i + 1); }).join(';'), d = lay(L.map(function (x) { return x[1]; }), 2), s = lay(S1, 3);
    return nhieu('Ba đường thẳng cắt nhau tại O tạo thành sáu góc đánh số từ 1 đến 6. Cặp góc nào <b>đối đỉnh</b>?', d, s, 'Hai góc đối đỉnh có mỗi cạnh của góc này là tia đối của một cạnh của góc kia. Trên hình, đi qua ba góc liên tiếp thì đến góc đối đỉnh: O₁ và O₄; O₂ và O₅; O₃ và O₆.', { v: V('hh', diem([['O', 0, 0, '0']].concat(Q)), 'AD;BE;CG', '', '', chu), k: u[1] });
  }
  function b8_dung() {
    var D1 = ['Hai góc đối đỉnh thì bằng nhau', 'Hai góc kề bù có tổng số đo bằng 180°', 'Tia phân giác của góc bẹt tạo với hai cạnh hai góc vuông', 'Hai góc kề bù mà bằng nhau thì mỗi góc bằng 90°', 'Hai đường thẳng cắt nhau tạo ra hai cặp góc đối đỉnh'], S1 = [['Hai góc bằng nhau thì đối đỉnh', 'hai góc bằng nhau có thể không chung đỉnh'], ['Hai góc có tổng bằng 180° thì kề bù', 'hai góc đó có thể không có cạnh chung'], ['Hai góc có chung một cạnh thì kề nhau', 'hai cạnh còn lại phải nằm khác phía so với cạnh chung'], ['Tia nằm giữa hai cạnh của góc là tia phân giác', 'tia đó còn phải tạo với hai cạnh hai góc bằng nhau'], ['Hai góc đối đỉnh thì bù nhau', 'chúng bằng nhau, chỉ bù nhau khi cùng bằng 90°']];
    var d = lay(D1, 2), s = lay(S1, 3); return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b8_hieu() {
    var k = rnd(0, 1), n = pick([2, 3, 4, 5, 8]), h = rnd(2, 16) * 5, be = k ? (180 - h) / 2 : 180 / (n + 1); if (!Number.isInteger(be)) return b8_hieu();
    return k ? buoch('Hai góc kề bù có số đo hơn kém nhau ' + h + '°. Tính hai góc đó.', ['Góc bé: (180° − ' + h + '°) : 2 = ' + dd(be), 'Góc lớn: ' + be + '° + ' + h + '° = ' + dd(be + h)], 'Tổng hai góc là 180°, hiệu là ' + h + '°. Góc bé bằng tổng trừ hiệu rồi chia 2: ' + be + '°. Góc lớn là ' + (be + h) + '°.')
      : buoch('Hai góc kề bù, góc lớn gấp ' + n + ' lần góc bé. Tính hai góc đó.', ['Góc bé: 180° : ' + b(n + 1) + ' = ' + dd(be), 'Góc lớn: ' + n + ' · ' + be + '° = ' + dd(n * be)], 'Coi góc bé là 1 phần, góc lớn là ' + n + ' phần, tất cả ' + (n + 1) + ' phần ứng với 180°. Mỗi phần: 180° : ' + (n + 1) + ' = ' + be + '°.', { k: n });
  }
  function b8_vuong() {
    var a = rnd(18, 72);
    return buoch('Góc xOy là góc vuông, tia Oz nằm trong góc xOy và góc xOz = ' + a + '°. Tia Ox\' là tia đối của tia Ox. Tính góc zOy và góc zOx\'.', ['Góc zOy = 90° − ' + a + '° = ' + dd(90 - a), 'Góc zOx\' = 180° − ' + a + '° = ' + dd(180 - a)],
      'Góc zOy và góc xOz ghép lại thành góc vuông nên góc zOy = ' + (90 - a) + '°. Góc zOx\' kề bù với góc xOz nên bằng ' + (180 - a) + '°.', { v: V('goc', 'O', 'x:0,z:' + a + ',y:90,x\':180', 'xz=' + a + '°,xy=r') });
  }
  function b8_ngoac() {
    var a = rnd(20, 60), k = rnd(15, 45), g = a + 2 * k; if (g > 165) return b8_ngoac();
    return sod('Góc xOy = ' + g + '°. Tia Oz nằm trong góc xOy và góc xOz = ' + a + '°. Tia Ot là tia phân giác của góc zOy. Tính góc xOt.', a + k, '°', 'Góc zOy = ' + g + '° − ' + a + '° = ' + 2 * k + '°. Tia Ot là tia phân giác nên góc zOt = ' + 2 * k + '° : 2 = ' + k + '°. Góc xOt = ' + a + '° + ' + k + '° = ' + (a + k) + '°.', V('goc', 'O', 'x:0,z:' + a + ',t:' + (a + k) + ',y:' + g, 'xz=' + a + '°,zt=.,ty=.'));
  }
  function b8_haiPG() {
    var a = rnd(12, 74) * 2; if (a === 90) return b8_haiPG(); var k = 180 - a;
    return buoch('Hai góc xOy và yOz kề bù, góc xOy = ' + a + '°. Tia Om, On lần lượt là tia phân giác của góc xOy và góc yOz. Tính góc mOn.', ['Góc mOy = ' + a + '° : 2 = ' + dd(a / 2), 'Góc yOz = ' + dd(k) + ' nên góc yOn = ' + dd(k / 2), 'Góc mOn = ' + dd(90)],
      'Góc mOn gồm góc mOy và góc yOn: ' + a / 2 + '° + ' + k / 2 + '° = 90°. Góc xOy thay đổi thế nào thì hai tia phân giác của hai góc kề bù vẫn vuông góc với nhau.', { v: V('goc', 'O', 'x:0,m:' + a / 2 + ',y:' + a + ',n:' + (a + k / 2) + ',z:180', 'xm=.,my=.') });
  }
  function b8_anX() {
    var x = rnd(12, 40), p = rnd(1, 4), q = rnd(1, 4), c = khac0(-6, 8) * 5, d = 180 - (p + q) * x - c, u = p * x + c, v = q * x + d; if (u < 25 || v < 25 || Math.abs(d) > 60 || !d || p + q < 3) return b8_anX();
    var bt = function (k, m) { return '(' + (k === 1 ? '' : k) + 'x ' + (m > 0 ? '+ ' : '− ') + Math.abs(m) + ')°'; }, t = c + d;
    return buoch('Hai góc kề bù có số đo ' + bt(p, c) + ' và ' + bt(q, d) + '. Tìm x và số đo mỗi góc.', ['Tổng hai góc: ' + (p + q) + 'x ' + (t ? (t > 0 ? '+ ' : '− ') + Math.abs(t) + ' ' : '') + '= ' + b(180), 'x = ' + b(x), 'Hai góc lần lượt là ' + dd(u) + ' và ' + dd(v)],
      'Kề bù nên tổng bằng 180°. ' + (p + q) + 'x = ' + (180 - t) + ' nên x = ' + (180 - t) + ' : ' + (p + q) + ' = ' + x + '. Thay vào: ' + p + ' · ' + x + (c > 0 ? ' + ' : ' − ') + Math.abs(c) + ' = ' + u + '; ' + q + ' · ' + x + (d > 0 ? ' + ' : ' − ') + Math.abs(d) + ' = ' + v + '.');
  }
  function b8_doiDinhX() {
    var x = rnd(12, 35), p = rnd(3, 5), q = rnd(1, p - 1), c = -rnd(1, 8) * 5, d = (p - q) * x + c, g = p * x + c; if (d <= 0 || d > 90 || g < 30 || g > 150) return b8_doiDinhX();
    return buoch('Hai góc đối đỉnh có số đo (' + p + 'x − ' + -c + ')° và (' + (q === 1 ? '' : q) + 'x + ' + d + ')°. Tìm x, số đo mỗi góc và góc kề bù với chúng.', ['Hai góc đối đỉnh bằng nhau: ' + p + 'x − ' + -c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d + ' nên x = ' + b(x), 'Mỗi góc bằng ' + dd(g), 'Góc kề bù với chúng bằng ' + dd(180 - g)],
      (p - q === 1 ? '' : p - q) + 'x = ' + d + ' + ' + -c + ' = ' + (d - c) + (p - q === 1 ? '' : ' nên x = ' + x) + '. Mỗi góc: ' + p + ' · ' + x + ' − ' + -c + ' = ' + g + '°. Góc kề bù: 180° − ' + g + '° = ' + (180 - g) + '°.', { v: haiDuong(g, 'AOC=1;BOD=1') });
  }
  function b8_baDuong() {
    var a = rnd(35, 70), c = rnd(35, 70), k = 180 - a - c, P = [['A', 0], ['B', a], ['C', a + c], ['D', 180], ['E', 180 + a], ['G', 180 + a + c]].map(function (x) { var p = huong([0, 0], x[1], 100); return [x[0], p[0], p[1], '0']; });
    return sod('Ba đường thẳng cắt nhau tại O. Tính góc có dấu ?', k, '°', 'Góc ' + c + '° ở phía dưới đối đỉnh với góc nằm chính giữa ở phía trên. Ba góc liền nhau phía trên một đường thẳng có tổng 180°: 180° − ' + a + '° − ' + c + '° = ' + k + '°.', V('hh', diem([['O', 0, 0, '0']].concat(P)), 'AD;BE;CG', '', 'AOB=' + a + '°;EOG=' + c + '°;COD=?'), { key: 'b8bd' + a + '_' + c });
  }
  function b8_tong3() {
    var a = rnd(35, 145); if (a === 90) return b8_tong3(); var t = 360 - a;
    return buoch('Hai đường thẳng cắt nhau tạo thành bốn góc. Tổng số đo của ba trong bốn góc đó là ' + t + '°. Tính số đo các góc.', ['Bốn góc có tổng ' + dd(360) + ' nên góc còn lại bằng ' + dd(a), 'Góc đối đỉnh với nó bằng ' + dd(a), 'Hai góc kia cùng bằng ' + dd(180 - a)], 'Bốn góc quanh một điểm có tổng 360°. Góc thứ tư: 360° − ' + t + '° = ' + a + '°. Góc kề bù với nó: 180° − ' + a + '° = ' + (180 - a) + '°.');
  }
  function b8_nguoc() {
    var a = rnd(11, 35), g = 4 * a;
    return buoch('Tia Ot là tia phân giác của góc xOy, tia Om là tia phân giác của góc xOt. Biết góc xOm = ' + a + '°. Tính góc xOy và góc mOy.', ['Góc xOt = 2 · ' + a + '° = ' + dd(2 * a), 'Góc xOy = 2 · ' + 2 * a + '° = ' + dd(g), 'Góc mOy = ' + g + '° − ' + a + '° = ' + dd(3 * a)], 'Đi ngược từ góc nhỏ ra góc lớn: mỗi lần qua một tia phân giác thì góc gấp đôi. Góc xOy = 4 · ' + a + '° = ' + g + '°, góc mOy = ' + g + '° − ' + a + '° = ' + 3 * a + '°.', { v: V('goc', 'O', 'x:0,m:' + a + ',t:' + 2 * a + ',y:' + g, 'xm=' + a + '°') });
  }
  function b8_dongHo() {
    var h = pick([1, 2, 3, 4, 5, 7, 8, 9, 10]), nua = Math.random() < 0.6, K = nua ? Math.abs(6 - h - 0.5) : Math.min(h, 12 - h), g = K * 30;
    if (nua && (K > 6 || K < 1)) return b8_dongHo();
    return buoch('Lúc ' + h + ' giờ' + (nua ? ' 30 phút' : '') + ', kim giờ và kim phút tạo thành góc bao nhiêu độ?', ['Hai số liền nhau trên mặt đồng hồ ứng với góc 360° : 12 = ' + dd(30), 'Giữa hai kim có ' + b(K) + ' khoảng như vậy', 'Góc giữa hai kim: ' + dd(g)], (nua ? 'Lúc ' + h + ' giờ 30 phút, kim phút chỉ số 6, kim giờ ở chính giữa số ' + h + ' và số ' + (h + 1) + '. ' : 'Kim phút chỉ số 12, kim giờ chỉ số ' + h + '. ') + 'Góc giữa hai kim: ' + vn(K) + ' · 30° = ' + g + '°.', { comma: nua ? 1 : 0, v: V('dh', h, nua ? 30 : 0) });
  }
  D.t8 = { 2: [b8_doiDinh, b8_phanGiac, b8_nhanBiet, b8_dung, b8_hieu, b8_vuong, b8_ngoac], 3: [b8_haiPG, b8_anX, b8_doiDinhX, b8_baDuong, b8_tong3, b8_nguoc, b8_dongHo] };

  /* ---------- Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết ---------- */
  var CAP = { 'so le trong': [[1, 3], [4, 2]], 'đồng vị': [[1, 1], [2, 2], [3, 3], [4, 4]], 'trong cùng phía': [[1, 2], [4, 3]] };
  function capTen(p) { return g1('A', p[0]) + ' và ' + g1('B', p[1]); }
  function b9_xepCap() {
    var L = [[pick(CAP['so le trong']), 0]].concat(lay(CAP['đồng vị'], 2).map(function (p) { return [p, 1]; }), CAP['trong cùng phía'].map(function (p) { return [p, 2]; })); if (Math.random() < 0.5) L.push([CAP['so le trong'].filter(function (p) { return p !== L[0][0]; })[0], 0]);
    return nhom('Đường thẳng c cắt hai đường thẳng a và b như hình. Xếp các cặp góc vào nhóm đúng:', ['So le trong', 'Đồng vị', 'Trong cùng phía'], L.map(function (x) { return [capTen(x[0]), x[1]]; }), 'Hai góc so le trong và hai góc trong cùng phía đều nằm giữa a và b: so le trong thì ở hai phía của c, trong cùng phía thì ở một phía của c. Hai góc đồng vị nằm ở vị trí giống nhau so với giao điểm.', { visual: par7(rnd(55, 125), 0) });
  }
  function b9_dauHieu() {
    var th = rnd(45, 135), eq = Math.random() < 0.6, ph = eq ? 0 : pick([-1, 1]) * rnd(6, 13), T = par7val(th, ph), k = pick([[1, 2, 3], [4, 3, 2]]), x = T.A[k[0]], y = T.B[k[1]], z = 180 - y;
    return buoch('Đường thẳng c cắt a và b như hình, biết ' + g1('A', k[0]) + ' = ' + x + '° và ' + g1('B', k[1]) + ' = ' + y + '°. Hai đường thẳng a và b có song song không?', [g1('B', k[2]) + ' = 180° − ' + y + '° = ' + dd(z), 'So sánh hai góc so le trong: ' + g1('A', k[0]) + ' {' + (x === z ? '=' : x < z ? '<' : '>') + '} ' + g1('B', k[2])],
      g1('B', k[2]) + ' kề bù với ' + g1('B', k[1]) + ' nên bằng ' + z + '°. ' + (eq ? 'Hai góc so le trong bằng nhau nên a // b.' : 'Hai góc so le trong không bằng nhau nên a và b không song song.'), { v: par7(th, ph), dau: '<=>' });
  }
  /* một đường thẳng d cắt ba đường thẳng a, b, c (gần) nằm ngang; ghi ba góc đồng vị; d nghiêng góc L.moc */
  function baNgang(L) { var P = [], N = [], G = [], y = [0, 58, 116], X0 = function (v) { return (58 - v) / Math.tan(L.moc * RAD); }; P.push(['T', X0(-32), -32, '0'], ['U', X0(146), 146, '0']); L.forEach(function (g, i) { var X = [X0(y[i]), y[i]], ph = g - L.moc, q = huong(X, -ph, 118), r = huong(X, -ph + 180, 74), t = 'ABC'[i], m = 'MNP'[i], n = 'HIK'[i]; P.push([t, X[0], X[1], '0'], [m, q[0], q[1], '0'], [n, r[0], r[1], '0']); N.push(n + m + ':' + 'abc'[i]); G.push(m + t + 'T=' + L[i] + '°'); }); N.push('UT:d'); return V('hh', diem(P), N.join(';'), '', G.join(';')); }
  function b9_haiDuongNao() {
    var g = rnd(56, 80), k = rnd(0, 3), l = g + pick([-7, 7, 8, -8]), L = k === 0 ? [g, g, l] : k === 1 ? [l, g, g] : k === 2 ? [g, l, g] : [g, l, 2 * g - l]; L.moc = g;
    return thu('Đường thẳng d cắt ba đường thẳng a, b, c. Dựa vào số đo các góc đồng vị, hai đường thẳng nào song song?', ['a // b', 'b // c', 'a // c', 'Không có hai đường nào song song'], k, 'So sánh ba góc đồng vị: ' + L.join('°, ') + '°. ' + (k === 3 ? 'Ba góc khác nhau nên không có hai đường nào song song.' : 'Hai góc bằng nhau là ' + g + '°, vậy ' + ['a // b', 'b // c', 'a // c'][k] + '.'), { v: baNgang(L), k: L.join() });
  }
  function b9_dieuKien() {
    var D1 = ['Â₁ = B̂₃', 'Â₄ = B̂₂', 'Â₁ = B̂₁', 'Â₂ = B̂₂', 'Â₃ = B̂₃', 'Â₁ + B̂₂ = 180°', 'Â₄ + B̂₃ = 180°'], S1 = ['Â₁ = Â₃', 'B̂₂ = B̂₄', 'Â₁ + Â₂ = 180°', 'Â₁ = B̂₂', 'Â₄ = B̂₃', 'B̂₃ + B̂₄ = 180°', 'Â₁ + B̂₃ = 180°'], d = lay(D1, 3), s = lay(S1, 3);
    return nhieu('Điều kiện nào đủ để kết luận <b>a // b</b>?', d, s, 'a // b khi có một cặp góc so le trong bằng nhau, hoặc đồng vị bằng nhau, hoặc trong cùng phía bù nhau. Hai góc cùng đỉnh (đối đỉnh, kề bù) thì lúc nào cũng vậy, không nói lên a // b.', { v: par7(rnd(60, 80), 0) });
  }
  function b9_xepCM() {
    var x = rnd(100, 140), y = 180 - x, k = pick([[1, 2, 3], [4, 3, 2]]);
    return xep('Cho ' + g1('A', k[0]) + ' = ' + x + '°, ' + g1('B', k[1]) + ' = ' + y + '°. Xếp các bước để chứng tỏ a // b:', [g1('B', k[1]) + ' và ' + g1('B', k[2]) + ' là hai góc kề bù', g1('B', k[2]) + ' = 180° − ' + y + '° = ' + x + '°', g1('A', k[0]) + ' = ' + g1('B', k[2]) + ' (cùng bằng ' + x + '°)', 'Hai góc so le trong bằng nhau nên a // b'], 'Muốn có a // b thì cần một cặp góc so le trong bằng nhau. Vì vậy tính ' + g1('B', k[2]) + ' trước, so sánh với ' + g1('A', k[0]) + ', rồi kết luận.', { visual: par7(k[0] === 1 ? x : 180 - x, 0), finish: function (a) { return a.join('; '); } });
  }
  function b9_timGoc() {
    var th = rnd(45, 135), T = par7val(th, 0), k = pick([[1, 3, 0], [4, 2, 0], [2, 2, 1], [3, 3, 1], [1, 2, 2], [4, 3, 2]]), x = T.A[k[0]], y = k[2] === 2 ? 180 - x : x, N = ['so le trong', 'đồng vị', 'trong cùng phía'][k[2]];
    return sod('Biết ' + g1('A', k[0]) + ' = ' + x + '°. Góc ' + g1('B', k[1]) + ' phải bằng bao nhiêu độ để a // b?', y, '°', g1('A', k[0]) + ' và ' + g1('B', k[1]) + ' là hai góc ' + N + '. Để a // b thì hai góc này phải ' + (k[2] === 2 ? 'bù nhau: 180° − ' + x + '° = ' + y + '°.' : 'bằng nhau, cùng bằng ' + y + '°.'), par7(th, 0), { key: 'b9t' + th + k.join() });
  }
  function b9_dung() {
    var D1 = ['Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì song song', 'Hai đường thẳng song song thì không có điểm chung', 'Nếu có một cặp góc đồng vị bằng nhau thì hai đường thẳng song song', 'Nếu hai góc trong cùng phía bù nhau thì hai đường thẳng song song'], S1 = [['Hai đường thẳng cùng vuông góc với một đường thẳng thì vuông góc với nhau', 'chúng song song với nhau'], ['Nếu có một cặp góc đối đỉnh bằng nhau thì hai đường thẳng song song', 'góc đối đỉnh lúc nào cũng bằng nhau'], ['Hai đoạn thẳng không có điểm chung thì song song', 'kéo dài ra chúng có thể cắt nhau'], ['Nếu hai góc trong cùng phía bằng nhau thì hai đường thẳng song song', 'phải bù nhau mới kết luận được']];
    var d = lay(D1, 2), s = lay(S1, 3); return nhieu('Khẳng định nào đúng? <small>(các đường thẳng phân biệt, cùng nằm trên một mặt phẳng)</small>', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b9_anX() {
    var x = rnd(10, 30), p = rnd(3, 6), q = rnd(1, p - 1), c = -rnd(2, 12) * 5, d = (p - q) * x + c, g = p * x + c, k = Math.random() < 0.5; if (d <= 0 || d > 80 || g < 40 || g > 140 || d === 0) return b9_anX();
    if (k) { var e = 180 - q * x - g; if (Math.abs(e) > 80 || !e) return b9_anX(); return buoch('Tìm x để a // b, biết ' + g1('A', 1) + ' = (' + p + 'x − ' + -c + ')° và ' + g1('B', 2) + ' = (' + (q === 1 ? '' : q) + 'x ' + (e > 0 ? '+ ' : '− ') + Math.abs(e) + ')°.', ['Hai góc trong cùng phía phải có tổng bằng ' + dd(180), 'Suy ra ' + b(p + q) + 'x ' + (e + c ? (e + c > 0 ? '+ ' : '− ') + Math.abs(e + c) + ' ' : '') + '= 180', 'x = ' + b(x)], 'Cộng hai góc: ' + (p + q) + 'x = ' + (180 - e - c) + ' nên x = ' + (180 - e - c) + ' : ' + (p + q) + ' = ' + x + '. Khi đó hai góc là ' + g + '° và ' + (180 - g) + '°.', { v: par7(g, 0) }); }
    return buoch('Tìm x để a // b, biết ' + g1('A', 1) + ' = (' + p + 'x − ' + -c + ')° và ' + g1('B', 3) + ' = (' + (q === 1 ? '' : q) + 'x + ' + d + ')°.', ['Hai góc so le trong phải bằng nhau: ' + p + 'x − ' + -c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d, 'x = ' + b(x), 'Khi đó mỗi góc bằng ' + dd(g)], 'Chuyển vế: ' + (p - q === 1 ? '' : p - q) + 'x = ' + d + ' + ' + -c + ' = ' + (d - c) + (p - q === 1 ? '' : ' nên x = ' + x) + '. Mỗi góc bằng ' + p + ' · ' + x + ' − ' + -c + ' = ' + g + '°.', { v: par7(g, 0), k: 1 });
  }
  function b9_tamGiac() {
    var A = rnd(45, 85), B = rnd(40, 75), C = 180 - A - B; if (C < 35) return b9_tamGiac(); var T = tamGiac(A, B, 190, 120), a = T.A;
    return buoch('Tam giác ABC có góc A = ' + A + '°, góc B = ' + B + '°, góc C = ' + C + '°. Qua A vẽ đường thẳng xy. Để xy // BC thì các góc sau phải bằng bao nhiêu?', ['Góc xAB = ' + dd(B) + ' (so le trong với góc B)', 'Góc yAC = ' + dd(C) + ' (so le trong với góc C)', 'Kiểm tra: tổng ba góc ở đỉnh A là ' + dd(180)], 'xy // BC khi có cặp góc so le trong bằng nhau: góc xAB bằng góc B và góc yAC bằng góc C. Ba góc ở đỉnh A ghép thành góc bẹt: ' + B + '° + ' + A + '° + ' + C + '° = 180°.', { v: V('hh', diem([['A', a[0], a[1], 't'], ['B', 0, 0, 'bl'], ['C', T.w, 0, 'br'], ['X', a[0] - 78, a[1], '0'], ['Y', a[0] + 78, a[1], '0']]), 'ABC*;AX>:x;AY>:y', '', 'BAC=' + A + '°;ABC=' + B + '°;ACB=' + C + '°') });
  }
  function b9_pgCM() {
    var g = rnd(25, 38) * 2, h = g / 2, O = [0, 0], A = huong(O, g, 105), B = [A[0] + 105, A[1]], X = huong(O, g, 165), Z = huong(O, h, 2 * 105 * Math.cos(h * RAD) + 30), Y = [215, 0];
    return xep('Tia Oz là tia phân giác của góc xOy. Điểm A nằm trên tia Ox, điểm B nằm trên tia Oz sao cho góc AOB = góc ABO. Xếp các bước chứng tỏ AB // Oy:', ['Oz là tia phân giác nên góc AOB = góc BOy', 'Theo giả thiết, góc AOB = góc ABO', 'Suy ra góc ABO = góc BOy', 'Hai góc này ở vị trí so le trong', 'Vậy AB // Oy'], 'Muốn có AB // Oy thì tìm cặp góc so le trong bằng nhau, đó là góc ABO và góc BOy. Cả hai cùng bằng góc AOB.', { visual: V('hh', diem([['O', 0, 0, 'l'], ['A', A[0], A[1], 'l.'], ['B', B[0], B[1], 'br.'], ['X', X[0], X[1], '0'], ['Z', Z[0], Z[1], '0'], ['Y', Y[0], Y[1], '0']]), 'OX>:x;OZ>:z;OY>:y;AB', '', 'AOB=1;BOY=1;ABO=2'), accepts: [['Oz là tia phân giác nên góc AOB = góc BOy', 'Theo giả thiết, góc AOB = góc ABO', 'Suy ra góc ABO = góc BOy', 'Hai góc này ở vị trí so le trong', 'Vậy AB // Oy'], ['Theo giả thiết, góc AOB = góc ABO', 'Oz là tia phân giác nên góc AOB = góc BOy', 'Suy ra góc ABO = góc BOy', 'Hai góc này ở vị trí so le trong', 'Vậy AB // Oy']], finish: function (a) { return a.join('; '); } });
  }
  function b9_xe() {
    var a = rnd(3, 15) * 5, k = rnd(0, 1);
    return k ? chon('Một ô tô đang chạy thẳng thì rẽ <b>phải</b> một góc ' + a + '°, chạy tiếp rồi lại rẽ. Muốn đi song song và cùng hướng với lúc đầu thì lần thứ hai phải rẽ thế nào?', 'Rẽ trái ' + a + '°', ['Rẽ phải ' + a + '°', 'Rẽ trái ' + (180 - a) + '°', 'Rẽ phải ' + (180 - a) + '°'], 'Hai đường đi song song, cùng hướng thì hai góc đồng vị bằng nhau. Lần đầu lệch sang phải ' + a + '° nên lần sau phải bẻ ngược sang trái đúng ' + a + '°.', { k: a })
      : sod('Một tuyến đường ống nước đi thẳng, gặp chướng ngại nên bẻ góc ' + (180 - a) + '° tại C rồi lại bẻ góc tại D để đi song song với hướng ban đầu. Góc tại D (góc x trong hình) bằng bao nhiêu độ?', 180 - a, '°', 'Hai đoạn ống song song thì hai góc so le trong tại C và D bằng nhau, vậy x = ' + (180 - a) + '°.', (function () { var C = [0, 0], E = huong(C, -a, 95), A = [-95, 0], B = [E[0] + 95, E[1]]; return V('hh', diem([['A', A[0], A[1], '0'], ['C', 0, 0, 't.'], ['D', E[0], E[1], 'b.'], ['B', B[0], B[1], '0']]), 'AC;CD;DB', '', 'ACD=' + (180 - a) + '°;CDB=x'); })(), { key: 'b9ong' + a });
  }
  function zic(x, y, ghi) {   /* a // b, A thuộc a, B thuộc b, M nằm giữa; góc nhọn x tại A, y tại B, hai góc cùng ở phía bên phải */
    var M = [0, 0], A = huong(M, x, 90 / Math.max(.75, Math.sin(x * RAD)) * .85), B = huong(M, -y, 90 / Math.max(.75, Math.sin(y * RAD)) * .85); return V('hh', diem([['A', A[0], A[1], 't.'], ['B', B[0], B[1], 'b.'], ['M', 0, 0, 'l.'], ['C', A[0] - 78, A[1], '0'], ['D', B[0] - 78, B[1], '0'], ['E', A[0] + 82, A[1], '0'], ['F', B[0] + 82, B[1], '0']]), 'EC:a;FD:b;AM;MB', '', ghi); }
  function b9_zic() {
    var x = rnd(28, 60), y = rnd(28, 60); if (x === y) return b9_zic();
    return buoch('Biết góc CAM = ' + x + '°, góc AMB = ' + (x + y) + '°, góc MBD = ' + y + '°. Chứng tỏ a // b bằng cách vẽ tia Mz nằm trong góc AMB sao cho Mz // a.', ['Mz // a nên góc AMz = góc CAM = ' + dd(x) + ' (so le trong)', 'Góc zMB = ' + (x + y) + '° − ' + x + '° = ' + dd(y), 'Góc zMB {=} góc MBD nên Mz // b, vậy a // b'], 'Vẽ thêm đường song song đi qua điểm M là cách hay dùng khi có đường gấp khúc. Góc zMB = ' + y + '° bằng góc MBD, hai góc này so le trong nên Mz // b. Hai đường thẳng a, b cùng song song với Mz nên a // b.', { dau: '<=>', v: zicTrai(x, y, 'CAM=' + x + '°;AMB=' + (x + y) + '°;MBD=' + y + '°') });
  }
  function zicTrai(x, y, ghi) {   /* như zic nhưng C, D nằm phía trong: góc CAM và AMz so le trong */
    var M = [120, 0], A = huong(M, 180 - x, 78 / Math.sin(x * RAD)), B = huong(M, 180 + y, 78 / Math.sin(y * RAD)); return V('hh', diem([['A', A[0], A[1], 't.'], ['B', B[0], B[1], 'b.'], ['M', M[0], 0, 'r.'], ['C', Math.max(A[0], B[0]) + 120, A[1], 't'], ['D', Math.max(A[0], B[0]) + 120, B[1], 'b'], ['E', Math.min(A[0], B[0]) - 34, A[1], '0'], ['F', Math.min(A[0], B[0]) - 34, B[1], '0']]), 'CE:a;DF:b;AM;MB', '', ghi); }
  function b9_tuGiac() {
    var A = rnd(58, 82), k = rnd(0, 2), l = pick([-9, -6, 7, 10]), B = k === 1 ? 180 - A + l : 180 - A, G4 = k === 2 ? 180 - A + l : 180 - A, a = [0, 0], c = [165, 0], d = huong(a, -A, 100), e = huong(c, -(180 - B), 100), kq = k === 0 ? ['AD // BC', 'AB // CD'] : k === 1 ? ['AB // CD'] : ['AD // BC'], x = 100 * Math.sin(A * RAD);
    /* C là giao của đường qua D (hướng theo góc D) và đường qua B */
    var uD = [Math.cos((A - (180 - G4)) * RAD), Math.sin((A - (180 - G4)) * RAD)], uB = [Math.cos((180 - B) * RAD), Math.sin((180 - B) * RAD)], t = ((c[0] - d[0]) * uB[1] - (c[1] - d[1]) * uB[0]) / (uD[0] * uB[1] - uD[1] * uB[0]), C = [d[0] + t * uD[0], d[1] + t * uD[1]];
    var S1 = ['AC // BD', 'AB vuông góc với AD', 'Không có cặp cạnh nào song song']; if (k === 1) S1[0] = 'AD // BC'; if (k === 2) S1[0] = 'AB // CD';
    return nhieu('Tứ giác ABCD có góc A = ' + A + '°, góc B = ' + B + '°, góc D = ' + G4 + '°. Kết luận nào đúng?', kq, S1, 'Góc A và góc B trong cùng phía với hai đường AD, BC: ' + A + '° + ' + B + '° = ' + (A + B) + '°' + (A + B === 180 ? ' nên AD // BC. ' : ' (khác 180°) nên AD và BC không song song. ') + 'Góc A và góc D trong cùng phía với hai đường AB, CD: ' + A + '° + ' + G4 + '° = ' + (A + G4) + '°' + (A + G4 === 180 ? ' nên AB // CD.' : ' (khác 180°) nên AB và CD không song song.'), { v: V('hh', diem([['A', 0, 0, 't'], ['B', 165, 0, 't'], ['C', C[0], C[1], 'b'], ['D', d[0], d[1], 'b']]), 'ABCD*', '', 'BAD=' + A + '°;ABC=' + B + '°;ADC=' + G4 + '°'), k: A });
  }
  function b9_vuongGoc() {
    if (rnd(0, 5)) return m9_xep(); var T = pick([['a', 'b', 'c'], ['m', 'n', 'd']]), a = T[0], c = T[1], d = T[2], g = rnd(0, 1);
    return xepCM('Đường thẳng ' + d + ' vuông góc với ' + a + ' tại A và vuông góc với ' + c + ' tại B. Chứng tỏ ' + a + ' // ' + c + '.', [a + ' ⊥ ' + d + ' nên góc A₁ = 90°', c + ' ⊥ ' + d + ' nên góc B₁ = 90°', 'Suy ra góc A₁ = góc B₁', 'Hai góc này ở vị trí đồng vị', 'Vậy ' + a + ' // ' + c], [[], [], [0, 1], [0, 1], [2, 3]], 'Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì tạo ra hai góc đồng vị cùng bằng 90°, nên chúng song song với nhau.', { visual: V('hh', 'A:0:0:tl,B:0:84:tl,M:-90:0:0,N:120:0:0,P:-90:84:0,Q:120:84:0,T:0:-40:0,U:0:124:0', 'MN:' + a + ';PQ:' + c + ';TU:' + d, '', 'NAB=r;QBU=r', '30:22:1;30:106:1') });
  }
  D.t9 = { 2: [b9_xepCap, b9_dauHieu, b9_haiDuongNao, b9_dieuKien, b9_xepCM, b9_timGoc, b9_dung], 3: [b9_anX, b9_tamGiac, b9_pgCM, b9_xe, b9_zic, b9_tuGiac, b9_vuongGoc] };

  /* ---------- Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song ---------- */
  function b10_tatCa() {
    var th = pick([rnd(42, 78), rnd(102, 138)]), T = par7val(th, 0), i = pick([1, 4]), x = T.A[i], j = i === 1 ? 3 : 2, k = i === 1 ? 2 : 3;
    return buoch('Biết a // b và ' + g1('A', i) + ' = ' + x + '°. Tính các góc ở đỉnh B.', [g1('B', j) + ' = ' + g1('A', i) + ' = ' + dd(x) + ' (so le trong)', g1('B', i) + ' = ' + g1('A', i) + ' = ' + dd(x) + ' (đồng vị)', g1('B', k) + ' = 180° − ' + x + '° = ' + dd(180 - x) + ' (trong cùng phía)'],
      'Khi a // b thì hai góc so le trong bằng nhau, hai góc đồng vị bằng nhau, hai góc trong cùng phía bù nhau.', { v: par7(th, 0) });
  }
  function b10_euclid() {
    var D1 = ['Qua điểm A nằm ngoài đường thẳng d chỉ có một đường thẳng song song với d', 'Hai đường thẳng song song thì hai góc so le trong bằng nhau', 'Nếu a // b và c cắt a thì c cũng cắt b', 'Nếu a // b và c ⊥ a thì c ⊥ b', 'Nếu a // b và b // c (a khác c) thì a // c'], S1 = [['Qua điểm A nằm ngoài đường thẳng d có vô số đường thẳng song song với d', 'chỉ có đúng một đường'], ['Hai đường thẳng song song thì hai góc trong cùng phía bằng nhau', 'hai góc đó bù nhau'], ['Qua điểm A nằm ngoài đường thẳng d có ít nhất hai đường thẳng song song với d', 'chỉ có đúng một đường'], ['Hai đường thẳng nào bị cắt cũng có hai góc đồng vị bằng nhau', 'phải là hai đường thẳng song song'], ['Nếu a // b và c ⊥ a thì c // b', 'khi đó c ⊥ b']];
    var d = lay(D1, 2), s = lay(S1, 2); if (/chỉ có đúng/.test(s[0][1]) && /chỉ có đúng/.test(s[1][1])) return b10_euclid();
    return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b10_thangVuong() {
    var c = rnd(52, 80), C = [0, 0], h = 105, x = h / Math.tan(c * RAD), l = 120 + x;
    return buoch('Biết a // b, đường thẳng AB vuông góc với a tại A, góc BDC = ' + c + '°. Tính các góc còn lại của hình.', ['a // b và AB ⊥ a nên góc ABD = ' + dd(90), 'Góc ACD = 180° − ' + c + '° = ' + dd(180 - c) + ' (trong cùng phía)'], 'Đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường kia. Góc ACD và góc BDC là hai góc trong cùng phía nên bù nhau: 180° − ' + c + '° = ' + (180 - c) + '°.', { v: V('hh', diem([['A', 0, 0, 'tl'], ['B', 0, h, 'bl'], ['C', 105, 0, 't'], ['D', 105 + x, h, 'b'], ['E', -34, 0, '0'], ['F', 200, 0, '0'], ['G', -34, h, '0'], ['H', 220, h, '0']]), 'EF:a;GH:b;AB;CD', '', 'BAC=r;BDC=' + c + '°;ACD=?') });
  }
  function b10_DE() {
    var A = rnd(45, 80), B = rnd(42, 72), C = 180 - A - B; if (C < 38) return b10_DE(); var T = tamGiac(A, B, 210, 140), k = rnd(4, 6) / 10, a = T.A, d = [a[0] * (1 - k), a[1] * (1 - k)], e = [a[0] + (T.w - a[0]) * k, a[1] * (1 - k)];
    return buoch('Tam giác ABC có DE // BC (D thuộc AB, E thuộc AC), góc B = ' + B + '°, góc C = ' + C + '°. Tính các góc của tứ giác BDEC.', ['Góc ADE = ' + dd(B) + ' (đồng vị với góc B)', 'Góc BDE = 180° − ' + B + '° = ' + dd(180 - B), 'Góc CED = 180° − ' + C + '° = ' + dd(180 - C)], 'DE // BC nên góc ADE bằng góc B (đồng vị). Góc BDE và góc B là hai góc trong cùng phía nên bù nhau; góc CED và góc C cũng vậy.', { v: V('hh', diem([['A', a[0], a[1], 't'], ['B', 0, 0, 'bl'], ['C', T.w, 0, 'br'], ['D', d[0], d[1], 'l'], ['E', e[0], e[1], 'r']]), 'ABC*;DE', '', 'ABC=' + B + '°;ACB=' + C + '°') });
  }
  function b10_lyDo() {
    var P = lay([['Â₁ = B̂₃', 'hai góc so le trong'], ['Â₂ = B̂₂', 'hai góc đồng vị'], ['Â₁ + B̂₂ = 180°', 'hai góc trong cùng phía'], ['Â₁ = Â₃', 'hai góc đối đỉnh'], ['B̂₁ + B̂₂ = 180°', 'hai góc kề bù']], 4);
    return noi('Biết a // b. Nối mỗi khẳng định với lí do đúng:', P, 'Hai góc cùng đỉnh thì xét đối đỉnh hoặc kề bù. Hai góc khác đỉnh thì dùng tính chất của hai đường thẳng song song. ' + P.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.', { visual: par7(rnd(60, 80), 0) });
  }
  function b10_thang() {
    var A = rnd(100, 135), B = rnd(98, 130), h = 100, x = h / Math.tan((180 - A) * RAD), y = h / Math.tan((180 - B) * RAD), l = 110, k = rnd(0, 1);
    return buoch('Tứ giác ABCD có AB // CD, góc A = ' + A + '°, góc B = ' + B + '°. Tính góc D và góc C.', ['Góc D = 180° − ' + A + '° = ' + dd(180 - A), 'Góc C = 180° − ' + B + '° = ' + dd(180 - B)], 'AB // CD nên góc A và góc D là hai góc trong cùng phía, bù nhau. Góc B và góc C cũng vậy.', { v: V('hh', diem([['A', 0, 0, 't'], ['B', l, 0, 't'], ['C', l + y, h, 'b'], ['D', -x, h, 'b']]), 'ABCD*', '', 'BAD=' + A + '°;ABC=' + B + '°;ADC=?;BCD=?') });
  }
  function b10_haiSo() {
    var g = rnd(40, 80), k = rnd(1, 2);
    return k === 1 ? sod('Biết a // b. Hai góc trong cùng phía ' + g1('A', 1) + ' và ' + g1('B', 2) + ' hơn kém nhau ' + (180 - 2 * g) + '°, ' + g1('B', 2) + ' bé hơn. Tính ' + g1('B', 2) + '.', g, '°', 'Hai góc trong cùng phía có tổng 180°, hiệu là ' + (180 - 2 * g) + '°. Góc bé: (180° − ' + (180 - 2 * g) + '°) : 2 = ' + g + '°.', par7(180 - g, 0), { key: 'b10hs' + g })
      : sod('Biết a // b và ' + g1('A', 3) + ' = ' + (180 - g) + '°. Tính ' + g1('B', 2) + '.', g, '°', g1('A', 3) + ' và ' + g1('B', 3) + ' đồng vị nên ' + g1('B', 3) + ' = ' + (180 - g) + '°. ' + g1('B', 2) + ' kề bù với ' + g1('B', 3) + ' nên ' + g1('B', 2) + ' = 180° − ' + (180 - g) + '° = ' + g + '°.', par7(180 - g, 0), { key: 'b10hk' + g });
  }
  function b10_zic() {
    var x = rnd(25, 60), y = rnd(25, 60), k = rnd(0, 1); if (x === y) return b10_zic();
    return k ? buoch('Biết a // b, góc CAM = ' + x + '°, góc MBD = ' + y + '°. Tính góc AMB. <small>(vẽ thêm tia Mz // a, nằm trong góc AMB)</small>', ['Mz // a nên góc AMz = ' + dd(x), 'Mz // b nên góc zMB = ' + dd(y), 'Góc AMB = ' + dd(x + y)], 'Qua M vẽ đường thẳng song song với a, nó cũng song song với b. Góc AMB tách thành hai góc so le trong với hai góc đã biết: ' + x + '° + ' + y + '° = ' + (x + y) + '°.', { v: zicTrai(x, y, 'CAM=' + x + '°;AMB=?;MBD=' + y + '°') })
      : sod('Biết a // b, góc CAM = ' + x + '°, góc AMB = ' + (x + y) + '°. Tính góc MBD.', y, '°', 'Vẽ tia Mz // a, nằm trong góc AMB: góc AMz = ' + x + '° (so le trong) nên góc zMB = ' + (x + y) + '° − ' + x + '° = ' + y + '°. Mz // b nên góc MBD = góc zMB = ' + y + '°.', zicTrai(x, y, 'CAM=' + x + '°;AMB=' + (x + y) + '°;MBD=?'), { key: 'b10z' + x + '_' + y });
  }
  function b10_anX() {
    var x = rnd(14, 34), p = rnd(2, 4), q = rnd(1, 3), c = rnd(1, 8) * 5, u = p * x + c, d = 180 - u - q * x, v = 180 - u; if (u < 45 || u > 140 || !d || Math.abs(d) > 60) return b10_anX();
    return buoch('Biết a // b, ' + g1('A', 1) + ' = (' + p + 'x + ' + c + ')° và ' + g1('B', 2) + ' = (' + (q === 1 ? '' : q) + 'x ' + (d > 0 ? '+ ' : '− ') + Math.abs(d) + ')°. Tìm x và hai góc đó.', [b(p + q) + 'x ' + (c + d ? (c + d > 0 ? '+ ' : '− ') + Math.abs(c + d) + ' ' : '') + '= ' + b(180), 'x = ' + b(x), g1('A', 1) + ' = ' + dd(u) + ' ; ' + g1('B', 2) + ' = ' + dd(v)], 'a // b nên hai góc trong cùng phía có tổng 180°. ' + (p + q) + 'x = ' + (180 - c - d) + ' nên x = ' + x + '. Thay vào: ' + p + ' · ' + x + ' + ' + c + ' = ' + u + ' và 180 − ' + u + ' = ' + v + '.', { v: par7(u, 0) });
  }
  function b10_haiPG() {
    var a = rnd(25, 65) * 2, h = 110, A = [0, 0], B = huong(A, -a, h / Math.sin(a * RAD)), I = huong(A, -a / 2, 1), t; /* I là giao hai tia phân giác */
    var y0 = B[1], uA = [Math.cos(a / 2 * RAD), Math.sin(a / 2 * RAD)], uB = [Math.cos((180 - a) / 2 * RAD), -Math.sin((180 - a) / 2 * RAD)]; t = ((B[0]) * uB[1] - (B[1]) * uB[0]) / (uA[0] * uB[1] - uA[1] * uB[0]); I = [t * uA[0], t * uA[1]]; var X = Math.max(I[0] + 40, B[0] + 90, 120);
    return buoch('Biết Ax // By, góc xAB = ' + a + '°. Tia phân giác của góc xAB và góc yBA cắt nhau tại I. Tính góc AIB.', ['Góc yBA = 180° − ' + a + '° = ' + dd(180 - a), 'Góc IAB = ' + dd(a / 2) + ' ; góc IBA = ' + dd(90 - a / 2), 'Vẽ đường thẳng qua I song song với Ax, tính được góc AIB = ' + a / 2 + '° + ' + (90 - a / 2) + '° = ' + dd(90)], 'Hai góc trong cùng phía bù nhau nên hai nửa của chúng có tổng 90°. Đường thẳng qua I song song với Ax tách góc AIB thành hai góc so le trong với góc xAI và góc yBI, cộng lại đúng 90°.', { v: V('hh', diem([['A', 0, 0, 't'], ['B', B[0], B[1], 'b'], ['I', I[0], I[1], 'r'], ['X', X, 0, '0'], ['Y', X, B[1], '0'], ['Z', -40, 0, '0'], ['T', Math.min(-40, B[0] - 40), B[1], '0']]), 'ZX:x;TY:y;AB;AI;BI', '', 'XAB=#;AIB=?') });
  }
  function b10_haiGoc() {   /* hai góc có cạnh tương ứng song song */
    var g = rnd(40, 75), k = rnd(0, 1);
    return buoch('Biết AB // CD và AD // BC, góc A = ' + g + '°. Tính ba góc còn lại của tứ giác ABCD.', ['AD // BC nên góc B = 180° − ' + g + '° = ' + dd(180 - g), 'AB // CD nên góc D = ' + dd(180 - g), 'Góc C = 180° − ' + (180 - g) + '° = ' + dd(g)], 'Dùng góc trong cùng phía với từng cặp cạnh song song. Góc C cùng bù với góc B nên bằng góc A, đều bằng ' + g + '°.', { v: (function () { var d = huong([0, 0], g, 100); return V('hh', diem([['A', 0, 0, 'b'], ['B', 150, 0, 'b'], ['C', 150 + d[0], d[1], 't'], ['D', d[0], d[1], 't']]), 'ABCD*', '', 'BAD=' + g + '°'); })(), k: k });
  }
  function b10_tongTG() {
    var A = rnd(45, 85), B = rnd(38, 75), C = 180 - A - B; if (C < 35) return b10_tongTG(); var T = tamGiac(A, B, 190, 120), a = T.A;
    return buoch('Qua đỉnh A của tam giác ABC vẽ đường thẳng xy // BC. Biết góc xAB = ' + B + '°, góc yAC = ' + C + '°. Tính ba góc của tam giác.', ['Góc B = ' + dd(B) + ' ; góc C = ' + dd(C) + ' (so le trong)', 'Góc BAC = 180° − ' + B + '° − ' + C + '° = ' + dd(A), 'Tổng ba góc của tam giác ABC là ' + dd(180)], 'xy // BC nên góc B = góc xAB, góc C = góc yAC. Ba góc ở đỉnh A ghép thành góc bẹt nên tổng ba góc của tam giác đúng bằng 180°.', { v: V('hh', diem([['A', a[0], a[1], 't'], ['B', 0, 0, 'bl'], ['C', T.w, 0, 'br'], ['X', a[0] - 84, a[1], '0'], ['Y', a[0] + 84, a[1], '0']]), 'ABC*;AX>:x;AY>:y', '', 'XAB=' + B + '°;YAC=' + C + '°') });
  }
  /* các chứng minh dùng tính chất hai đường thẳng song song: s là các dòng, t[i] là các dòng phải đứng trước dòng i */
  var CM10 = [
    { q: 'Biết a // b và c ⊥ a. Chứng tỏ c ⊥ b.', s: ['c ⊥ a nên góc A₁ = 90°', 'a // b nên góc B₁ = góc A₁ (đồng vị)', 'Suy ra góc B₁ = 90°', 'Vậy c ⊥ b'], t: [[], [], [0, 1], [2]], e: 'Từ góc vuông ở A, dùng tính chất hai góc đồng vị để chuyển sang đỉnh B. Vậy đường thẳng vuông góc với một trong hai đường thẳng song song thì cũng vuông góc với đường kia.', v: function () { return V('hh', 'A:0:0:tl,B:0:84:tl,M:-90:0:0,N:120:0:0,P:-90:84:0,Q:120:84:0,T:0:-40:0,U:0:124:0', 'MN:a;PQ:b;TU:c', '', 'NAB=r', '30:22:1;30:106:1'); } },
    { q: 'Biết a // b. Chứng tỏ hai góc trong cùng phía Â₁ và B̂₂ bù nhau.', s: ['a // b nên Â₁ = B̂₁ (đồng vị)', 'B̂₁ + B̂₂ = 180° (kề bù)', 'Suy ra Â₁ + B̂₂ = 180°', 'Vậy Â₁ và B̂₂ bù nhau'], t: [[], [], [0, 1], [2]], e: 'Đổi Â₁ thành góc đồng vị B̂₁, khi đó hai góc B̂₁ và B̂₂ kề bù nên có tổng 180°.', v: function () { return par7(rnd(58, 82), 0); } },
    { q: 'Biết AB // CD và AD // BC. Chứng tỏ góc A = góc C.', s: ['AD // BC nên góc A + góc B = 180° (trong cùng phía)', 'AB // CD nên góc B + góc C = 180° (trong cùng phía)', 'Suy ra góc A + góc B = góc B + góc C', 'Vậy góc A = góc C'], t: [[], [], [0, 1], [2]], e: 'Góc A và góc C cùng bù với góc B nên bằng nhau.', v: function () { return V('hh', 'A:0:0:bl,B:150:0:br,C:196:-92:t,D:46:-92:t', 'ABCD*', '', 'BAD=#;BCD=#'); } },
    { q: 'Biết a // b. Vẽ tia Mz // a, nằm trong góc AMB. Chứng tỏ góc AMB = góc CAM + góc MBD.', s: ['Mz // a nên góc AMz = góc CAM (so le trong)', 'a // b và Mz // a nên Mz // b', 'Suy ra góc zMB = góc MBD (so le trong)', 'Vậy góc AMB = góc AMz + góc zMB = góc CAM + góc MBD'], t: [[], [], [1], [0, 2]], e: 'Vẽ thêm đường song song đi qua điểm M để tách góc AMB thành hai góc so le trong với hai góc đã cho.', v: function () { return zicTrai(rnd(34, 52), rnd(34, 52), 'CAM=1;AMB=?;MBD=2'); } },
    { q: 'Biết a // b, c cắt a tại A và cắt b tại B. Am và Bn là hai tia phân giác của hai góc so le trong Â₁ và B̂₃. Chứng tỏ Am // Bn.', s: ['a // b nên Â₁ = B̂₃ (so le trong)', 'góc BAm = Â₁ : 2 và góc ABn = B̂₃ : 2 (tia phân giác)', 'Suy ra góc BAm = góc ABn', 'Hai góc này ở vị trí so le trong', 'Vậy Am // Bn'], t: [[], [], [0, 1], [0, 1], [2, 3]], e: 'Dùng tính chất của a // b để có hai góc bằng nhau, rồi dùng dấu hiệu nhận biết để có Am // Bn.', v: function () { return V('hh', 'A:40:0:tl,B:0:92:br,P:-90:0:0,Q:170:0:0,R:-110:92:0,S:150:92:0,M:72:48:0,N:-32:44:0,T:55:-34:0,U:-14:124:0', 'PQ:a;RS:b;TU:c;AM>:m;BN>:n', '', 'BAM=1;MAQ=1;ABN=2;NBR=2'); } },
    { q: 'Biết a // b và b // c. Đường thẳng d cắt a, b, c tại A, B, C. Chứng tỏ a // c.', s: ['a // b nên Â₁ = B̂₁ (đồng vị)', 'b // c nên B̂₁ = Ĉ₁ (đồng vị)', 'Suy ra Â₁ = Ĉ₁', 'Hai góc này ở vị trí đồng vị', 'Vậy a // c'], t: [[], [], [0, 1], [2], [3]], e: 'Góc ở B làm cầu nối giữa góc ở A và góc ở C.', v: function () { return V('hh', 'A:62:0:tl,B:31:52:tl,C:0:104:tl,P:-60:0:0,Q:170:0:0,R:-60:52:0,S:170:52:0,X:-60:104:0,Y:170:104:0,T:80:-30:0,U:-20:138:0', 'PQ:a;RS:b;XY:c;TU:d', '', '', '80:17:1;49:69:1;18:121:1'); } }];
  function b10_xepCM() { var T = pick(CM10); return xepCM(T.q, T.s, T.t, T.e, { visual: T.v() }); }
  function b10_haiGap() {   /* đường gấp khúc hai lần giữa a // b */
    var x = rnd(30, 55), y = rnd(30, 55), z = rnd(15, 40); if (x === y) return b10_haiGap();
    return sod('Biết a // b. Góc nhọn giữa a và AM là ' + x + '°, góc AMN = ' + (x + z) + '°, góc nhọn giữa b và BN là ' + y + '°. Tính góc MNB. <small>(vẽ qua M và qua N các đường thẳng song song với a)</small>', y + z, '°', 'Đường thẳng qua M song song với a tách góc AMN thành ' + x + '° và ' + (x + z) + '° − ' + x + '° = ' + z + '°. Đường thẳng qua N song song với b: góc MNB gồm phần ' + z + '° (so le trong) và phần ' + y + '° (so le trong với góc ở B). Vậy góc MNB = ' + z + '° + ' + y + '° = ' + (y + z) + '°.',
      (function () { var A = [30, 0], M = huong(A, -x, 62 / Math.sin(x * RAD)), N = huong(M, 180 + z, 88), B = huong(N, -y, 62 / Math.sin(y * RAD)), L = Math.min(A[0], N[0], B[0]) - 30, R1 = Math.max(M[0], B[0]) + 34; return V('hh', diem([['A', A[0], A[1], 't.'], ['M', M[0], M[1], 'r.'], ['N', N[0], N[1], 'l.'], ['B', B[0], B[1], 'b.'], ['E', L, 0, '0'], ['F', R1, 0, '0'], ['G', L, B[1], '0'], ['H', R1, B[1], '0']]), 'EF:a;GH:b;AM;MN;NB', '', 'FAM=' + x + '°;AMN=' + (x + z) + '°;MNB=?;GBN=' + y + '°'); })(), { key: 'b10g' + x + '_' + y + '_' + z });
  }
  D.t10 = { 2: [b10_tatCa, b10_euclid, b10_thangVuong, b10_DE, b10_lyDo, b10_thang, b10_haiSo], 3: [b10_zic, b10_anX, b10_haiPG, b10_haiGoc, b10_tongTG, b10_xepCM, b10_haiGap] };

  /* ---------- Bài 11. Định lí và chứng minh định lí ---------- */
  var DL = [   /* [nếu, thì, giả thiết viết gọn, kết luận viết gọn, nhóm kết luận: hai định lí cùng nhóm thì không đứng chung một câu nối] */
    ['hai góc đối đỉnh', 'hai góc đó bằng nhau', 'Ô₁ và Ô₃ đối đỉnh', 'Ô₁ = Ô₃', 'bang'],
    ['hai góc kề bù', 'tổng số đo của chúng bằng 180°', 'góc xOy và góc yOz kề bù', 'góc xOy + góc yOz = 180°', 'tong'],
    ['hai đường thẳng cùng vuông góc với một đường thẳng thứ ba', 'hai đường thẳng đó song song', 'a ⊥ c, b ⊥ c', 'a // b', 'song'],
    ['một đường thẳng vuông góc với một trong hai đường thẳng song song', 'nó vuông góc với đường thẳng kia', 'a // b, c ⊥ a', 'c ⊥ b', 'vuong'],
    ['hai đường thẳng cùng song song với một đường thẳng thứ ba', 'hai đường thẳng đó song song với nhau', 'a // c, b // c', 'a // b', 'song'],
    ['một đường thẳng cắt hai đường thẳng song song', 'hai góc so le trong bằng nhau', 'a // b, c cắt a tại A, cắt b tại B', 'Â₁ = B̂₃', 'sole'],
    ['tia Oz là tia phân giác của góc xOy', 'góc xOz bằng nửa góc xOy', 'Oz là tia phân giác của góc xOy', 'góc xOz = góc xOy : 2', 'nua'],
    ['hai góc cùng bù với một góc thứ ba', 'hai góc đó bằng nhau', 'Â + Ĉ = 180°, B̂ + Ĉ = 180°', 'Â = B̂', 'bang'],
    ['hai góc cùng phụ với một góc thứ ba', 'hai góc đó bằng nhau', 'Â + Ĉ = 90°, B̂ + Ĉ = 90°', 'Â = B̂', 'bang'],
    ['hai tia là hai tia phân giác của hai góc kề bù', 'hai tia đó vuông góc với nhau', 'Om, On là tia phân giác của hai góc kề bù', 'Om ⊥ On', 'phangiac'],
    ['điểm M là trung điểm của đoạn thẳng AB', 'điểm M cách đều A và B', 'M là trung điểm của AB', 'MA = MB', 'trung'],
    ['hai góc kề bù và bằng nhau', 'mỗi góc bằng 90°', 'góc xOy, góc yOz kề bù; góc xOy = góc yOz', 'góc xOy = 90°', 'goc90']];
  function layDL(n) { var L; do L = lay(DL, n); while (new Set(L.map(function (x) { return x[4]; })).size < n); return L; }
  function b11_noi() {
    var L = layDL(4); return noi('Nối phần “Nếu…” với phần “thì…” để được một định lí:', L.map(function (x) { return ['Nếu ' + x[0], 'thì ' + x[1]]; }), 'Phần nằm giữa “nếu” và “thì” là giả thiết, phần sau “thì” là kết luận. Ví dụ: Nếu ' + L[0][0] + ' thì ' + L[0][1] + '.');
  }
  function b11_nhom() {
    var L; do L = layDL(3); while (new Set(L.map(function (x) { return x[2]; }).concat(L.map(function (x) { return x[3]; }))).size < 6); return nhom('Xếp mỗi phần của ba định lí vào nhóm đúng:', ['Giả thiết', 'Kết luận'], L.map(function (x) { return [cl(x[2]), 0]; }).concat(L.map(function (x) { return [cl(x[3]), 1]; })), 'Giả thiết là điều đã cho, kết luận là điều cần suy ra. ' + L.map(function (x) { return 'Từ ' + x[2] + ' suy ra ' + x[3]; }).join('; ') + '.');
  }
  function b11_gtkl() {
    var x = pick(DL), k = rnd(0, 1), s = lay(DL.filter(function (y) { return y !== x && y[2] !== x[2] && y[3] !== x[3]; }), 2), w = k ? [cl(x[2])].concat(s.map(function (y) { return cl(y[3]); })) : [cl(x[3])].concat(s.map(function (y) { return cl(y[2]); }));
    return chon('Định lí: “Nếu ' + x[0] + ' thì ' + x[1] + '.” <b>' + (k ? 'Kết luận' : 'Giả thiết') + '</b> của định lí viết gọn là:', cl(x[k ? 3 : 2]), w, 'Giả thiết: ' + x[2] + '. Kết luận: ' + x[3] + '.', { l: 'list', k: k });
  }
  var VG11 = ['hh', 'A:0:0:tl,B:0:84:tl,M:-90:0:0,N:120:0:0,P:-90:84:0,Q:120:84:0,T:0:-40:0,U:0:124:0', 'MN:a;PQ:b;TU:c', ''], SO11 = '30:22:1;30:106:1';
  /* các chứng minh ngắn: m là mức, s là các dòng, t[i] là các dòng phải đứng trước dòng i */
  var CM = [
    { m: 2, q: 'Chứng minh định lí: “Hai góc đối đỉnh thì bằng nhau.”', s: ['Ô₁ + Ô₂ = 180° (hai góc kề bù)', 'Ô₂ + Ô₃ = 180° (hai góc kề bù)', 'Suy ra Ô₁ + Ô₂ = Ô₂ + Ô₃', 'Vậy Ô₁ = Ô₃'], t: [[], [], [0, 1], [2]], e: 'Cả hai góc cùng bù với Ô₂ nên bằng nhau.' },
    { m: 2, q: 'Chứng minh: “Hai góc cùng bù với một góc thứ ba thì bằng nhau.” Biết Â + Ĉ = 180°, B̂ + Ĉ = 180°.', s: ['Â = 180° − Ĉ', 'B̂ = 180° − Ĉ', 'Hai vế phải như nhau', 'Vậy Â = B̂'], t: [[], [], [0, 1], [2]], e: 'Tính từng góc theo góc thứ ba rồi so sánh.' },
    { m: 2, q: 'Chứng minh: “Hai góc cùng phụ với một góc thứ ba thì bằng nhau.” Biết Â + Ĉ = 90°, B̂ + Ĉ = 90°.', s: ['Â = 90° − Ĉ', 'B̂ = 90° − Ĉ', 'Hai vế phải như nhau', 'Vậy Â = B̂'], t: [[], [], [0, 1], [2]], e: 'Phụ nhau thì tổng bằng 90°. Tính từng góc theo góc thứ ba rồi so sánh.' },
    { m: 2, q: 'Chứng minh: “Hai đường thẳng cắt nhau tạo thành một góc vuông thì ba góc còn lại cũng vuông.” Biết Ô₁ = 90°.', s: ['Ô₂ = 180° − 90° = 90° (kề bù với Ô₁)', 'Ô₃ = Ô₁ = 90° (đối đỉnh)', 'Ô₄ = Ô₂ = 90° (đối đỉnh)', 'Vậy cả bốn góc đều là góc vuông'], t: [[], [], [0], [0, 1, 2]], e: 'Từ một góc vuông, dùng góc kề bù và góc đối đỉnh để tính ba góc kia. Có Ô₂ rồi mới tính được Ô₄.' },
    { m: 2, q: 'Chứng minh: “Nếu a // b thì hai góc trong cùng phía bù nhau.”', s: ['a // b nên Â₁ = B̂₁ (đồng vị)', 'B̂₁ + B̂₂ = 180° (kề bù)', 'Suy ra Â₁ + B̂₂ = 180°', 'Vậy hai góc trong cùng phía bù nhau'], t: [[], [], [0, 1], [2]], e: 'Đổi Â₁ thành góc đồng vị B̂₁ để có hai góc kề bù ở đỉnh B.', v: function () { return par7(rnd(58, 82), 0); } },
    { m: 2, q: 'Chứng minh: “Nếu Oz là tia phân giác của góc xOy thì góc xOz = góc xOy : 2.”', s: ['Tia Oz nằm giữa Ox và Oy nên góc xOz + góc zOy = góc xOy', 'Oz là tia phân giác nên góc xOz = góc zOy', 'Suy ra 2 · góc xOz = góc xOy', 'Vậy góc xOz = góc xOy : 2'], t: [[], [], [0, 1], [2]], e: 'Hai góc bằng nhau ghép lại thành góc xOy nên mỗi góc bằng một nửa.' },
    { m: 2, q: 'Chứng minh: “Hai góc kề bù mà bằng nhau thì mỗi góc là góc vuông.”', s: ['góc xOy + góc yOz = 180° (kề bù)', 'góc xOy = góc yOz (giả thiết)', 'Suy ra 2 · góc xOy = 180°', 'Vậy góc xOy = góc yOz = 90°'], t: [[], [], [0, 1], [2]], e: 'Hai góc bằng nhau có tổng 180° thì mỗi góc bằng 180° : 2 = 90°.' },
    { m: 2, q: 'Chứng minh: “Nếu a ⊥ c và b ⊥ c thì a // b.”', s: ['a ⊥ c nên góc A₁ = 90°', 'b ⊥ c nên góc B₁ = 90°', 'Suy ra góc A₁ = góc B₁', 'Hai góc này ở vị trí đồng vị', 'Vậy a // b'], t: [[], [], [0, 1], [0, 1], [2, 3]], e: 'Hai góc đồng vị cùng bằng 90° nên hai đường thẳng song song.', v: function () { return V.apply(null, VG11.concat(['NAB=r;QBU=r', SO11])); } },
    { m: 2, q: 'Chứng minh: “Hai góc đối đỉnh có tổng bằng 180° thì hai đường thẳng vuông góc với nhau.”', s: ['Ô₁ = Ô₃ (đối đỉnh)', 'Ô₁ + Ô₃ = 180° (giả thiết)', 'Suy ra 2 · Ô₁ = 180° nên Ô₁ = 90°', 'Vậy hai đường thẳng vuông góc với nhau'], t: [[], [], [0, 1], [2]], e: 'Hai góc bằng nhau có tổng 180° thì mỗi góc bằng 90°.' },
    { m: 3, q: 'Chứng minh: “Hai tia phân giác của hai góc kề bù vuông góc với nhau.” Om, On là tia phân giác của góc xOy, yOz.', s: ['góc mOy = góc xOy : 2', 'góc yOn = góc yOz : 2', 'Suy ra góc mOn = (góc xOy + góc yOz) : 2', 'Do đó góc mOn = 180° : 2 = 90°', 'Vậy Om ⊥ On'], t: [[], [], [0, 1], [2], [3]], e: 'Cộng hai nửa góc lại thì được nửa góc bẹt.', v: function () { var a = rnd(27, 63) * 2; return V('goc', 'O', 'x:0,m:' + a / 2 + ',y:' + a + ',n:' + (90 + a / 2) + ',z:180', 'xm=.,my=.'); } },
    { m: 3, q: 'Chứng minh: “Nếu a // c và b // c thì a // b.” Đường thẳng d cắt a, b, c tại A, B, C.', s: ['a // c nên Â₁ = Ĉ₁ (đồng vị)', 'b // c nên B̂₁ = Ĉ₁ (đồng vị)', 'Suy ra Â₁ = B̂₁', 'Hai góc này ở vị trí đồng vị', 'Vậy a // b'], t: [[], [], [0, 1], [2], [3]], e: 'Dùng góc ở C làm cầu nối giữa góc ở A và góc ở B.' },
    { m: 3, q: 'Chứng minh: “Nếu a // b thì hai tia phân giác của một cặp góc đồng vị song song với nhau.” Am, Bn là tia phân giác của Â₁, B̂₁.', s: ['a // b nên Â₁ = B̂₁ (đồng vị)', 'Am tạo với c góc bằng Â₁ : 2, Bn tạo với c góc bằng B̂₁ : 2', 'Suy ra hai góc vừa tạo ra bằng nhau', 'Chúng ở vị trí đồng vị', 'Vậy Am // Bn'], t: [[], [], [0, 1], [0, 1], [2, 3]], e: 'Từ a // b suy ra hai góc bằng nhau, chia đôi vẫn bằng nhau, rồi dùng dấu hiệu nhận biết để có Am // Bn.' },
    { m: 3, q: 'Chứng minh: “Nếu a // b và d cắt a thì d cũng cắt b.”', s: ['Giả sử d không cắt b, khi đó d // b', 'd cắt a tại A nên d và a là hai đường thẳng khác nhau cùng đi qua A', 'Như vậy qua A có hai đường thẳng a và d cùng song song với b', 'Điều này trái với tiên đề Euclid', 'Vậy d phải cắt b'], t: [[], [], [0, 1], [2], [3]], e: 'Thử giả sử điều ngược lại rồi chỉ ra điều vô lí: qua một điểm nằm ngoài b chỉ có một đường thẳng song song với b.' },
    { m: 3, q: 'Chứng minh: “Hai góc nhọn có hai cặp cạnh tương ứng song song thì bằng nhau.” Biết Ax // By, Az // Bt, By cắt Az tại I.', s: ['Ax // By nên góc xAz = góc yIz (đồng vị)', 'Az // Bt nên góc yIz = góc yBt (đồng vị)', 'Hai góc xAz và yBt cùng bằng góc yIz', 'Vậy góc xAz = góc yBt'], t: [[], [], [0, 1], [2]], e: 'Góc ở I làm cầu nối giữa hai góc đã cho.', v: function () { return V('hh', 'A:52:0:bl,X:210:0:0,Z:122:-121:0,B:-20:-66:bl,Y:210:-66:0,T:44:-177:0,I:90:-66:br.', 'AX>:x;AZ>:z;BY>:y;BT>:t', '', 'XAZ=#;YBT=#'); } },
    { m: 3, q: 'Chứng minh: “Hai tia phân giác của hai góc đối đỉnh là hai tia đối nhau.” Om, On là tia phân giác của góc xOy, x\'Oy\'.', s: ['góc xOy = góc x\'Oy\' (đối đỉnh)', 'Suy ra góc xOm = góc x\'On (mỗi góc bằng một nửa)', 'góc xOm + góc mOx\' = 180° (kề bù)', 'Thay vào được góc x\'On + góc mOx\' = 180°', 'Vậy Om và On là hai tia đối nhau'], t: [[], [0], [], [1, 2], [3]], e: 'Góc mOn gồm hai góc mOx\' và x\'On, cộng lại đúng 180° nên là góc bẹt.' }];
  function b11_xep(m) { return function () { var x = pick(CM.filter(function (y) { return y.m === m; })); return xepCM(x.q, x.s, x.t, x.e, x.v ? { visual: x.v() } : {}); }; }
  var LYDO = [   /* [đề, dòng cần lí do, lí do đúng, sai] */
    ['Biết a // b, đường thẳng c cắt a tại A, cắt b tại B.', 'Â₁ = B̂₃', 'hai góc so le trong của hai đường thẳng song song', ['hai góc đối đỉnh', 'giả thiết cho sẵn hai góc bằng nhau', 'hai góc kề bù']],
    ['Hai đường thẳng xx\' và yy\' cắt nhau tại O.', 'góc xOy = góc x\'Oy\'', 'hai góc đối đỉnh', ['hai góc đồng vị', 'hai góc kề bù', 'hai góc so le trong']],
    ['Tia Ot là tia phân giác của góc xOy.', 'góc xOt = góc tOy', 'tính chất tia phân giác của một góc', ['hai góc đối đỉnh', 'hai góc kề bù', 'hai góc đồng vị']],
    ['Biết a ⊥ c và b ⊥ c.', 'a // b', 'hai đường thẳng cùng vuông góc với đường thẳng thứ ba', ['hai đường thẳng cùng song song với đường thẳng thứ ba', 'tiên đề Euclid', 'hai góc đối đỉnh bằng nhau']],
    ['Biết góc xOy và góc yOz kề bù.', 'góc xOy + góc yOz = 180°', 'tính chất hai góc kề bù', ['tính chất hai góc đối đỉnh', 'tính chất tia phân giác', 'tổng ba góc của một tam giác']]];
  function b11_lyDo() { var x = pick(LYDO); return chon(x[0] + '<br>Lí do nào giải thích đúng cho khẳng định <b>' + x[1] + '</b>?', cl(x[2]), x[3].map(cl), 'Khẳng định “' + x[1] + '” có được nhờ ' + x[2] + '.', { l: 'list' }); }
  function b11_noiLyDo() {
    var P; do P = lay([['góc xOy = góc x\'Oy\'', 'Hai góc đối đỉnh'], ['góc xOt = góc tOy', 'Ot là tia phân giác'], ['góc xOy + góc yOx\' = 180°', 'Hai góc kề bù'], ['Â₁ = B̂₃', 'a // b, hai góc so le trong'], ['Â₂ = B̂₂', 'a // b, hai góc đồng vị'], ['Â₁ + B̂₂ = 180°', 'a // b, hai góc trong cùng phía'], ['MA = MB', 'M là trung điểm của đoạn AB'], ['a // b', 'a và b cùng vuông góc với c'], ['a // d', 'a // b và d // b'], ['c ⊥ b', 'a // b và c ⊥ a'], ['góc mOn = 90°', 'Om, On là tia phân giác của hai góc kề bù']], 4); while (P.filter(function (x) { return /^Â. = B/.test(x[0]); }).length > 1);
    return noi('Trong bài chứng minh, mỗi khẳng định phải kèm lí do. Nối cho đúng:', P.map(function (x) { return [cl(x[0]), x[1]]; }), 'Nhìn vị trí của hai góc để chọn lí do. ' + P.map(function (x) { return cl(x[0]) + ': ' + x[1].replace(/^Hai/, 'hai'); }).join('; ') + '.');
  }
  function b11_dungSai() {
    var D1 = ['Nếu hai góc đối đỉnh thì chúng bằng nhau', 'Nếu hai góc kề bù thì tổng của chúng bằng 180°', 'Nếu a ⊥ c và b ⊥ c (a khác b) thì a // b', 'Nếu a // b và b // c (a khác c) thì a // c', 'Nếu Ot là tia phân giác của góc xOy thì góc xOt = góc tOy'], S1 = ['Nếu hai góc bằng nhau thì chúng đối đỉnh', 'Nếu hai góc có tổng 180° thì chúng kề bù', 'Nếu a ⊥ c và b ⊥ c (a khác b) thì a ⊥ b', 'Nếu góc xOt = góc xOy : 2 thì Ot luôn là tia phân giác của góc xOy', 'Nếu hai góc so le trong thì chúng bằng nhau'], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Câu nào là một định lí <b>đúng</b>?', d, s, 'Một câu “Nếu… thì…” chỉ là định lí khi kết luận luôn đúng. Chỉ cần tìm được một trường hợp sai là câu đó không phải định lí. Ví dụ hai góc của một hình vuông bằng nhau nhưng không đối đỉnh.');
  }
  function b11_tinhThay() {
    var a = rnd(25, 155); if (a === 90) return b11_tinhThay();
    return buoch('Theo định lí “Hai góc cùng bù với một góc thì bằng nhau”: biết góc A và góc B cùng bù với góc C = ' + a + '°. Tính góc A, góc B rồi so sánh.', ['Góc A = 180° − ' + a + '° = ' + dd(180 - a), 'Góc B = ' + dd(180 - a), 'Góc A {=} góc B'], 'Bù nhau thì tổng bằng 180°. Cả hai góc cùng bằng 180° − ' + a + '° = ' + (180 - a) + '° nên bằng nhau.', { dau: '<=>' });
  }
  function b11_phanVD() {
    var x = pick([['Hai góc bằng nhau thì đối đỉnh', 'Hai góc tạo bởi tia phân giác với hai cạnh của góc', ['Hai góc đối đỉnh cùng bằng 60°', 'Hai góc kề bù, một góc 50°, một góc 130°', 'Hai góc của một tam giác, một góc 40°, một góc 60°']], ['Hai góc có tổng 180° thì kề bù', 'Hai góc vuông ở hai đỉnh khác nhau của một hình vuông', ['Hai góc kề bù 70° và 110°', 'Hai góc đối đỉnh cùng bằng 40°', 'Góc 100° và góc 60°']], ['Hai đường thẳng không cắt trong hình vẽ thì song song', 'Hai đường thẳng nghiêng khác nhau, kéo dài thêm mới cắt', ['Hai đường ray tàu hỏa thẳng', 'Hai cạnh đối của bảng hình chữ nhật', 'Hai đường thẳng cùng vuông góc với một đường thẳng']], ['Tia Ot tạo với tia Ox góc bằng nửa góc xOy thì là tia phân giác', 'Tia Ot nằm ngoài góc xOy, góc xOt = góc xOy : 2', ['Tia Ot nằm trong góc xOy, góc xOt = góc tOy', 'Tia Ot trùng với tia Ox', 'Tia Ot là tia đối của tia Oy']], ['Hai góc có chung đỉnh và bằng nhau thì đối đỉnh', 'Hai góc xOt, tOy với Ot là tia phân giác của góc xOy', ['Hai góc xOy và x\'Oy\' do hai đường thẳng cắt nhau tạo thành', 'Hai góc của một tam giác', 'Hai góc kề bù 80° và 100°']], ['Hai góc so le trong thì bằng nhau', 'c cắt a và b không song song, hai góc so le trong là 60° và 75°', ['c cắt a // b, hai góc so le trong cùng bằng 60°', 'Hai góc kề bù 60° và 120°', 'Hai góc đối đỉnh cùng bằng 75°']], ['Điểm M cách đều hai điểm A và B thì là trung điểm của AB', 'M là đỉnh của tam giác MAB có MA = MB', ['M nằm giữa A và B, MA = MB', 'M nằm giữa A và B, MA = 2 cm, MB = 5 cm', 'M trùng với điểm A']], ['Hai góc kề nhau thì có tổng bằng 180°', 'Hai góc kề nhau 40° và 50°', ['Hai góc kề nhau 40° và 140°', 'Hai góc đối đỉnh cùng bằng 90°', 'Hai góc vuông kề nhau']], ['Nếu a ⊥ b và b ⊥ c thì a ⊥ c', 'a, c là hai cạnh đối của một hình chữ nhật, b là cạnh kề với chúng', ['a, b, c là ba cạnh của một tam giác', 'a // b và b ⊥ c', 'a // b và b // c']]]);
    return chon('Ví dụ nào chứng tỏ câu sau <b>không</b> phải là định lí?<br>“' + x[0] + '.”', x[1], x[2], 'Phải tìm ví dụ có đủ phần “nếu” mà phần “thì” lại sai. Trường hợp: ' + x[1].replace(/^[A-Z](?=[a-zà-ỹ])/, function (c) { return c.toLowerCase(); }) + ' là một ví dụ như vậy.', { l: 'list' });
  }
  function b11_saiBuoc() {
    var th = rnd(105, 140), k = rnd(0, 3), y = 180 - th, L = ['Â₁ = ' + th + '° (giả thiết)', 'B̂₃ = Â₁ = ' + th + '° (hai góc so le trong, a // b)', 'B̂₂ = 180° − ' + th + '° = ' + y + '° (kề bù với B̂₃)', 'B̂₄ = B̂₂ (hai góc đối đỉnh)'], e;
    if (k === 0) { L[1] = 'B̂₃ = Â₁ = ' + th + '° (hai góc đối đỉnh)'; e = 'Dòng 2: Â₁ và B̂₃ khác đỉnh, đó là hai góc so le trong chứ không phải đối đỉnh.'; }
    if (k === 1) { L[2] = 'B̂₂ = B̂₃ = ' + th + '° (hai góc kề bù)'; e = 'Dòng 3: hai góc kề bù thì có tổng 180°, không bằng nhau. B̂₂ = ' + y + '°.'; }
    if (k === 2) { L[3] = 'B̂₄ = B̂₂ (hai góc đồng vị)'; e = 'Dòng 4: B̂₂ và B̂₄ chung đỉnh B, đó là hai góc đối đỉnh chứ không phải đồng vị.'; }
    if (k === 3) e = 'Cả bốn dòng đều có lí do đúng.';
    return thu('Biết a // b. Trong bài làm sau, dòng nào sai?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], k, e, { v: par7(th, 0) + khung(L.map(function (x, i) { return (i + 1) + '. ' + x; }).join('<br>')), k: th });
  }
  function b11_dien() {
    var a = rnd(25, 65) * 2;
    return buoch('Góc xOy và góc yOz kề bù. Om là tia phân giác của góc xOy, On là tia phân giác của góc yOz. Kiểm tra định lí Om ⊥ On khi góc xOy = ' + a + '°.', ['Góc yOz = 180° − ' + a + '° = ' + dd(180 - a), 'Góc mOy + góc yOn = ' + dd(a / 2) + ' + ' + dd(90 - a / 2), '= ' + dd(90) + ' nên Om ⊥ On'], 'Mỗi tia phân giác lấy một nửa góc: ' + a / 2 + '° và ' + (90 - a / 2) + '°. Tổng là 90° nên Om ⊥ On. Kiểm tra bằng một ví dụ chưa phải là chứng minh, nhưng giúp hiểu định lí.', { v: V('goc', 'O', 'x:0,m:' + a / 2 + ',y:' + a + ',n:' + (a + (180 - a) / 2) + ',z:180', 'xm=.,my=.') });
  }
  function b11_dao() {
    var A = [['Nếu a // b thì hai góc so le trong bằng nhau', 0], ['Nếu a // b thì hai góc đồng vị bằng nhau', 0], ['Nếu Ot là tia phân giác của góc xOy thì hai góc xOt, tOy bằng nhau và kề nhau', 0], ['Nếu a // b thì hai góc trong cùng phía bù nhau', 0], ['Nếu hai góc đối đỉnh thì bằng nhau', 1, 'hai góc bằng nhau có thể khác đỉnh'], ['Nếu hai góc kề bù thì có tổng 180°', 1, 'hai góc có tổng 180° có thể không chung cạnh'], ['Nếu hai góc cùng bằng 90° thì bằng nhau', 1, 'hai góc cùng bằng 30° cũng bằng nhau'], ['Nếu một số chia hết cho cả 2 và 5 thì có chữ số tận cùng là 0', 0], ['Nếu hai số đối nhau thì tổng của chúng bằng 0', 0], ['Nếu hai số bằng nhau thì hiệu của chúng bằng 0', 0], ['Nếu một số có chữ số tận cùng là 0 thì chia hết cho 5', 1, 'số 15 chia hết cho 5 nhưng tận cùng là 5'], ['Nếu M là trung điểm của AB thì MA = MB', 1, 'M có thể nằm ngoài đường thẳng AB'], ['Nếu x = 3 thì x² = 9', 1, 'x = −3 cũng có x² = 9'], ['Nếu một số chia hết cho 9 thì chia hết cho 3', 1, 'số 6 chia hết cho 3 mà không chia hết cho 9']], d = lay(A.filter(function (x) { return !x[1]; }), 2), s = lay(A.filter(function (x) { return x[1]; }), 2);
    return nhom('Đổi chỗ phần “nếu” và phần “thì” của mỗi câu. Câu mới còn đúng không?', ['Câu mới đúng', 'Câu mới sai'], d.concat(s), 'Viết câu mới ra rồi thử tìm một trường hợp làm nó sai. ' + s.map(function (x) { return '“' + x[0].replace(/^Nếu (.*) thì .*$/, function (_, y) { return cl(y); }) + '”: câu ngược lại sai, vì ' + x[2]; }).join('. ') + '. Hai câu còn lại đổi chỗ vẫn đúng.');
  }
  D.t11 = { 2: [b11_noi, b11_nhom, b11_gtkl, b11_xep(2), b11_noiLyDo, b11_dungSai, b11_tinhThay], 3: [b11_xep(3), b11_saiBuoc, b11_dien, b11_dao, b11_phanVD, b11_xep(3), b11_dungSai] };

  /* ===== TAM GIÁC: hàm dùng chung ===== */
  var CHU0 = 'ABCDEFHIKMNO', CHU = ['ABCDEFHIKMNO', 'MNPQRSKEFIHO', 'DEFGHKIMNPQO', 'PQRSTUHEFMNO'];
  /* đổi tên các điểm trong bài chứng minh: cụm chữ hoa, cả gốc của tia như Cx; không đụng chữ đầu câu */
  function doiChu(s, k) { return String(s).replace(/[A-Z]+(?=[xyztmn](?![a-zà-ỹ]))|[A-Z]+(?![a-zà-ỹ])/g, function (w) { return w.split('').map(function (c) { var i = CHU0.indexOf(c); return i < 0 ? c : CHU[k][i]; }).join(''); }); }
  function cm(L) { return function () { var T = pick(L), k = rnd(0, 3), f = function (s) { return doiChu(s, k); }; if (T.t) return xepCM(f(T.q), T.s.map(f), T.t, f(T.e), { visual: V.apply(null, T.v.map(f)) }); return chungMinh(f(T.q) + '<br>Xếp các bước theo đúng thứ tự:', (T.d || []).map(f), (T.g || []).map(f), (T.c || []).map(f), f(T.e), { visual: V.apply(null, T.v.map(f)) }); }; }   /* T.s, T.t: các dòng và dòng nào phải đứng trước dòng nào */
  /* giao điểm của đường thẳng qua P hướng a độ và đường thẳng qua Q hướng b độ */
  function giao(P, a, Q, b0) { var ux = Math.cos(a * RAD), uy = -Math.sin(a * RAD), vx = Math.cos(b0 * RAD), vy = -Math.sin(b0 * RAD), t = ((Q[0] - P[0]) * vy - (Q[1] - P[1]) * vx) / (ux * vy - uy * vx); return [P[0] + t * ux, P[1] + t * uy]; }
  function kc(P, Q) { return Math.hypot(P[0] - Q[0], P[1] - Q[1]); }
  function giua(P, Q, t) { t = t === undefined ? .5 : t; return [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]; }
  function pt(n, P, s) { return [n, P[0], P[1], s]; }
  function ba(m) { var A, B, C; do { A = rnd(m || 38, 92); B = rnd(m || 38, 80); C = 180 - A - B; } while (C < (m || 38) || A === 90 || C === 90); return [A, B, C]; }
  function vong(P) { return 'góc ' + P; }
  /* hai tam giác đặt cạnh nhau, đỉnh thứ i của a ứng với đỉnh thứ i của b */
  function haiTG(a, b0, v, g, lat) { var P = [[38, -84, 't'], [0, 0, 'bl'], [112, 0, 'br']], D2 = { t: 't', bl: 'br', br: 'bl' }, L = P.map(function (p, i) { return [a[i], p[0], p[1], p[2]]; }).concat(P.map(function (p, i) { return [b0[i], 160 + (lat ? 112 - p[0] : p[0]), p[1], lat ? D2[p[2]] : p[2]]; })); return V('hh', diem(L), a + '*;' + b0 + '*', v, g); }
  function haiVuong(a, b0, v, g) { return V('hh', diem([[a[0], 0, 0, 'bl'], [a[1], 0, -86, 't'], [a[2], 106, 0, 'br'], [b0[0], 262, 0, 'br'], [b0[1], 262, -86, 't'], [b0[2], 156, 0, 'bl']]), a + '*;' + b0 + '*', v, a[1] + a[0] + a[2] + '=r;' + b0[1] + b0[0] + b0[2] + '=r' + (g ? ';' + g : '')); }

  /* ---------- Bài 12. Tổng các góc trong một tam giác ---------- */
  function b12_gocNgoai() {
    var g = ba(), T = tamGiac(g[0], g[1], 165, 125);
    return buoch('Tam giác ABC có góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. Tia Cx là tia đối của tia CB. Tính góc ACB và góc ACx.', ['Góc ACB = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + dd(g[2]), 'Góc ACx = 180° − ' + g[2] + '° = ' + dd(180 - g[2]), 'Tổng góc A + góc B = ' + dd(g[0] + g[1])],
      'Ba góc của tam giác có tổng 180°. Góc ACx kề bù với góc ACB nên bằng ' + (180 - g[2]) + '°, đúng bằng tổng hai góc A và B. Góc ACx gọi là góc ngoài tại đỉnh C.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), ['X', T.w + 72, 0, '0']]), 'ABC*;CX>:x', '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°;ACX=?') });
  }
  function b12_cao() {
    var B = rnd(28, 62), T; if (B === 45) return b12_cao(); T = tamGiac(90, B, 215, 120);
    return buoch('Tam giác ABC vuông tại A, góc B = ' + B + '°, AH vuông góc với BC tại H. Tính các góc sau.', ['Góc C = 90° − ' + B + '° = ' + dd(90 - B), 'Góc BAH = 90° − ' + B + '° = ' + dd(90 - B), 'Góc CAH = 90° − ' + (90 - B) + '° = ' + dd(B)],
      'Trong tam giác vuông, hai góc nhọn có tổng 90°. Dùng cho ba tam giác vuông ABC, HAB và HAC. Ta thấy góc BAH = góc C và góc CAH = góc B.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), ['H', T.A[0], 0, 'b']]), 'ABC*;AH', '', 'BAC=r;AHC=r;ABC=' + B + '°') });
  }
  function b12_loai() {
    var L = [], S = {}, n = [2, 1, 2], i, a, c; [0, 1, 2].forEach(function (k) { for (i = 0; i < n[k]; i++) { do { a = rnd(4, 16) * 5; c = rnd(4, 16) * 5; } while (S[a + '_' + c] || S[c + '_' + a] || a + c >= 170 || a === 90 || c === 90 || (k === 0 ? a + c <= 95 : k === 1 ? a + c !== 90 : a + c >= 85)); S[a + '_' + c] = 1; L.push([a + '° và ' + c + '°', k]); } });
    return nhom('Mỗi thẻ ghi số đo hai góc của một tam giác. Xếp vào loại tam giác đúng:', ['Nhọn', 'Vuông', 'Tù'], L, 'Tính góc thứ ba bằng 180° trừ hai góc đã biết rồi nhìn góc lớn nhất. ' + L.map(function (x) { var m = x[0].match(/\d+/g); return x[0] + ': góc thứ ba ' + (180 - m[0] - m[1]) + '°'; }).join('; ') + '.');
  }
  function b12_ngoai() {
    var g = ba(), T = tamGiac(g[0], g[1], 165, 125), n = 180 - g[2], k = rnd(0, 1);
    return sod('Góc ngoài tại đỉnh C của tam giác ABC bằng ' + n + '°, góc ' + 'AB'[k] + ' = ' + g[k] + '°. Tính góc ' + 'AB'[1 - k] + '.', g[1 - k], '°', 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: ' + n + '° = góc A + góc B. Vậy góc ' + 'AB'[1 - k] + ' = ' + n + '° − ' + g[k] + '° = ' + g[1 - k] + '°.', V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), ['X', T.w + 72, 0, '0']]), 'ABC*;CX>:x', '', (k ? 'ABC=' : 'BAC=') + g[k] + '°;' + (k ? 'BAC=?' : 'ABC=?') + ';ACX=' + n + '°'), { key: 'b12n' + g.join('_') + k });
  }
  function b12_bang() {
    var k = rnd(0, 1), a = k ? rnd(30, 74) : rnd(16, 66) * 2; if (a === 60) return b12_bang();
    return k ? buoch('Tam giác ABC có góc B = góc C = ' + a + '°. Tính góc A và góc ngoài tại đỉnh A.', ['Góc A = 180° − 2 · ' + a + '° = ' + dd(180 - 2 * a), 'Góc ngoài tại đỉnh A = 2 · ' + a + '° = ' + dd(2 * a)], 'Tổng ba góc bằng 180° nên góc A = 180° − ' + 2 * a + '° = ' + (180 - 2 * a) + '°. Góc ngoài tại A bằng tổng góc B và góc C: ' + 2 * a + '°.')
      : buoch('Tam giác ABC có góc A = ' + a + '° và góc B = góc C. Tính góc B và góc C.', ['Góc B + góc C = 180° − ' + a + '° = ' + dd(180 - a), 'Góc B = góc C = ' + (180 - a) + '° : 2 = ' + dd(90 - a / 2)], 'Hai góc B và C chia đều phần còn lại: (180° − ' + a + '°) : 2 = ' + (90 - a / 2) + '°.');
  }
  function b12_boBa() {
    var D1 = [], S1 = [], c = {}, a, d, e, t; while (D1.length < 2) { a = rnd(4, 20) * 5; d = rnd(4, 16) * 5; e = 180 - a - d; t = [a, d, e].sort(function (x, y) { return x - y; }).join('°, ') + '°'; if (e >= 15 && !c[t]) { c[t] = 1; D1.push(t); } } while (S1.length < 3) { a = rnd(4, 20) * 5; d = rnd(4, 16) * 5; e = 180 - a - d + pick([-20, -10, 10, 20, 180 - 90]); t = [a, d, e].sort(function (x, y) { return x - y; }).join('°, ') + '°'; if (e >= 15 && e < 150 && !c[t]) { c[t] = 1; S1.push(t); } }
    return nhieu('Bộ ba số đo nào có thể là ba góc của một tam giác?', D1, S1, 'Cộng ba số đo, bộ nào có tổng đúng 180° thì được: ' + D1.join(' và ') + '. Các bộ khác có tổng khác 180°.');
  }
  function b12_hieu() {
    var A = rnd(30, 100), d = rnd(4, 40), t = 180 - A; if ((t + d) % 2 || (t - d) / 2 < 20) return b12_hieu();
    return buoch('Tam giác ABC có góc A = ' + A + '°, góc B lớn hơn góc C ' + d + '°. Tính góc B và góc C.', ['Góc B + góc C = 180° − ' + A + '° = ' + dd(t), 'Góc B = (' + t + '° + ' + d + '°) : 2 = ' + dd((t + d) / 2), 'Góc C = ' + (t + d) / 2 + '° − ' + d + '° = ' + dd((t - d) / 2)], 'Tìm tổng hai góc B, C trước, rồi giải bài toán biết tổng ' + t + '° và hiệu ' + d + '°. Góc B = ' + (t + d) / 2 + '°, góc C = ' + (t - d) / 2 + '°.');
  }
  function b12_gap() {
    var m = rnd(2, 5), n = rnd(2, 7), k = 180 / (1 + m + n), h = rnd(1, 12) * 5, z = rnd(0, 2);
    if (z) {   /* góc B gấp m lần góc A, góc C hơn (hoặc kém) góc A h độ */
      k = (180 - (z === 1 ? h : -h)) / (m + 2); if (!Number.isInteger(k) || k < 15 || k - h < 10 || m * k > 140) return b12_gap(); n = z === 1 ? k + h : k - h;
      return buoch('Tam giác ABC có góc B gấp ' + m + ' lần góc A, góc C ' + (z === 1 ? 'lớn' : 'bé') + ' hơn góc A là ' + h + '°. Tính ba góc.', [b(m + 2) + ' · góc A ' + (z === 1 ? '+ ' : '− ') + h + '° = 180°', 'Góc A = ' + dd(k), 'Góc B = ' + dd(m * k) + ' ; góc C = ' + dd(n)], 'Tổng ba góc gồm 1 + ' + m + ' + 1 = ' + (m + 2) + ' lần góc A, ' + (z === 1 ? 'thêm ' : 'bớt ') + h + '°. ' + (m + 2) + ' · góc A = 180° ' + (z === 1 ? '− ' : '+ ') + h + '° = ' + (m + 2) * k + '° nên góc A = ' + k + '°. Thử lại: ' + k + '° + ' + m * k + '° + ' + n + '° = 180°.');
    }
    if (!Number.isInteger(k) || m === n) return b12_gap();
    return buoch('Tam giác ABC có góc B gấp ' + m + ' lần góc A, góc C gấp ' + n + ' lần góc A. Tính ba góc.', ['Góc A = 180° : ' + b(1 + m + n) + ' = ' + dd(k), 'Góc B = ' + m + ' · ' + k + '° = ' + dd(m * k), 'Góc C = ' + n + ' · ' + k + '° = ' + dd(n * k)], 'Coi góc A là 1 phần thì ba góc gồm 1 + ' + m + ' + ' + n + ' = ' + (1 + m + n) + ' phần, ứng với 180°. Mỗi phần là ' + k + '°.');
  }
  function noiTiep(T) { var a = kc(T.B, T.C), b1 = kc(T.A, T.C), c = kc(T.A, T.B), s = a + b1 + c; return [(a * T.A[0] + b1 * T.B[0] + c * T.C[0]) / s, (a * T.A[1] + b1 * T.B[1] + c * T.C[1]) / s]; }
  function b12_tiaPG() {
    var g = ba(40), T, I; if (g[0] % 2) return b12_tiaPG(); T = tamGiac(g[0], g[1], 215, 140); I = noiTiep(T);
    return buoch('Tam giác ABC có góc A = ' + g[0] + '°. Hai tia phân giác của góc B và góc C cắt nhau tại I. Tính góc BIC.', ['Góc B + góc C = 180° − ' + g[0] + '° = ' + dd(180 - g[0]), 'Góc IBC + góc ICB = ' + (180 - g[0]) + '° : 2 = ' + dd(90 - g[0] / 2), 'Góc BIC = 180° − ' + (90 - g[0] / 2) + '° = ' + dd(90 + g[0] / 2)], 'Không cần biết riêng góc B, góc C, chỉ cần tổng của chúng. Mỗi tia phân giác lấy một nửa nên hai góc ở đáy tam giác IBC có tổng ' + (90 - g[0] / 2) + '°. Góc BIC = ' + (90 + g[0] / 2) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('I', I, 't')]), 'ABC*;BI;CI', '', 'BAC=' + g[0] + '°;BIC=?') });
  }
  function b12_tuGiac() {
    var A = rnd(70, 115), B = rnd(70, 115), C = rnd(65, 120), D0 = 360 - A - B - C, P = [0, 0], Q = [150, 0], R1 = huong(Q, 180 + B, 92), S = giao(P, -A, R1, B + C); if (D0 < 55 || D0 > 130 || kc(P, S) < 60 || kc(P, S) > 135 || kc(R1, S) < 55 || S[1] < 30) return b12_tuGiac();
    return buoch('Tứ giác ABCD có góc A = ' + A + '°, góc B = ' + B + '°, góc C = ' + C + '°. Kẻ đường chéo AC rồi tính góc D.', ['Tam giác ABC và tam giác ACD đều có tổng ba góc bằng ' + dd(180), 'Bốn góc của tứ giác có tổng 2 · 180° = ' + dd(360), 'Góc D = 360° − ' + A + '° − ' + B + '° − ' + C + '° = ' + dd(D0)], 'Đường chéo chia tứ giác thành hai tam giác nên tổng bốn góc là 360°. Góc D = 360° − ' + (A + B + C) + '° = ' + D0 + '°.', { v: V('hh', diem([pt('A', P, 't'), pt('B', Q, 't'), pt('C', R1, 'b'), pt('D', S, 'b')]), 'ABCD*;AC-', '', 'ABC=' + B + '°;ADC=?') });
  }
  function b12_anX() {
    var x = rnd(8, 24), p = rnd(1, 3), q = rnd(2, 4), r = rnd(1, 4), c = rnd(1, 6) * 5, d = 180 - (p + q + r) * x - c, A = p * x + c, B = q * x, C = r * x + d; if (!d || Math.abs(d) > 45 || C < 20 || A < 20 || B < 20) return b12_anX(); var h = function (k) { return k === 1 ? '' : k; }, t = c + d;
    return buoch('Tam giác ABC có góc A = (' + h(p) + 'x + ' + c + ')°, góc B = (' + q + 'x)°, góc C = (' + h(r) + 'x ' + (d > 0 ? '+ ' : '− ') + Math.abs(d) + ')°. Tìm x và ba góc.', [b(p + q + r) + 'x ' + (t ? (t > 0 ? '+ ' : '− ') + Math.abs(t) + ' ' : '') + '= 180 nên x = ' + b(x), 'Góc A = ' + dd(A) + ' ; góc B = ' + dd(B), 'Góc C = ' + dd(C)], 'Cộng ba góc được 180°: ' + (p + q + r) + 'x = ' + (180 - t) + ', x = ' + x + '. Thay vào từng góc rồi thử lại: ' + A + '° + ' + B + '° + ' + C + '° = 180°.');
  }
  function b12_phanGiacA() {
    var g = ba(40), T, D0; if (g[0] % 2 || Math.abs(g[1] - g[2]) < 8) return b12_phanGiacA(); T = tamGiac(g[0], g[1], 215, 140); D0 = giua(T.B, T.C, kc(T.A, T.B) / (kc(T.A, T.B) + kc(T.A, T.C)));
    return buoch('Tam giác ABC có góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Tia phân giác của góc A cắt BC tại D. Tính góc ADC.', ['Góc BAC = 180° − ' + g[1] + '° − ' + g[2] + '° = ' + dd(g[0]), 'Góc BAD = ' + g[0] + '° : 2 = ' + dd(g[0] / 2), 'Góc ADC = góc B + góc BAD = ' + dd(g[1] + g[0] / 2)], 'Góc ADC là góc ngoài tại đỉnh D của tam giác ABD nên bằng góc B + góc BAD = ' + g[1] + '° + ' + g[0] / 2 + '° = ' + (g[1] + g[0] / 2) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', D0, 'b')]), 'ABC*;AD', '', 'BAD=1;DAC=1;ABC=' + g[1] + '°;ACB=' + g[2] + '°') });
  }
  function b12_cheo() {
    var A = rnd(40, 80), B = rnd(40, 80), C = rnd(35, 85), D0 = A + B - C, w = 180 - A - B, s = 95; if (D0 < 35 || D0 > 85 || D0 === C || w < 35 || w > 80 || C === A || C === B) return b12_cheo();
    var f = function (g) { return s * Math.sin(g * RAD) / Math.max(Math.sin(w * RAD), .62); }, a = huong([0, 0], 180 - w / 2, f(B)), b1 = huong([0, 0], 180 + w / 2, f(A)), c = huong([0, 0], -w / 2, f(D0)), d = huong([0, 0], w / 2, f(C));
    return buoch('Hai đoạn thẳng AC và BD cắt nhau tại O. Biết góc A = ' + A + '°, góc B = ' + B + '°, góc C = ' + C + '°. Tính góc D.', ['Góc AOB = 180° − ' + A + '° − ' + B + '° = ' + dd(w), 'Góc COD = góc AOB = ' + dd(w) + ' (đối đỉnh)', 'Góc D = 180° − ' + C + '° − ' + w + '° = ' + dd(D0)], 'Hai tam giác OAB và OCD có hai góc đối đỉnh ở O bằng nhau, vì vậy góc A + góc B = góc C + góc D. Góc D = ' + A + '° + ' + B + '° − ' + C + '° = ' + D0 + '°.', { v: V('hh', diem([pt('A', a, 'tl'), pt('B', b1, 'bl'), pt('C', c, 'br'), pt('D', d, 'tr'), ['O', 0, 0, 'b']]), 'OAB*;OCD*', '', 'OAB=' + A + '°;OBA=' + B + '°;OCD=' + C + '°;ODC=?') });
  }
  var b12_xep = cm([{ q: 'Tam giác ABC có góc A = góc B. Cx là tia phân giác của góc ngoài tại đỉnh C. Chứng tỏ Cx // AB.', g: ['Góc BCD = góc A + góc B = 2 · góc B (góc ngoài)', 'Góc BCD = 2 · góc BCx (tia phân giác)'], c: ['Suy ra góc BCx = góc B', 'Hai góc này ở vị trí so le trong', 'Vậy Cx // AB'], e: 'Tính góc ngoài theo hai cách rồi so sánh, được một cặp góc so le trong bằng nhau.', v: ['hh', 'A:0:0:bl,B:150:0:br,C:75:-88:l,D:117:-137:0,X:165:-88:0', 'ABC*;CD;CX>:x', '', 'BAC=1;ABC=1;BCX=2;XCD=2', '130:-137:D'] }, { q: 'Tam giác ABC vuông tại A, AH vuông góc với BC tại H. Chứng tỏ góc BAH = góc C.', g: ['Tam giác HAB vuông tại H nên góc BAH + góc B = 90°', 'Tam giác ABC vuông tại A nên góc C + góc B = 90°'], c: ['Suy ra góc BAH + góc B = góc C + góc B', 'Vậy góc BAH = góc C'], e: 'Hai góc BAH và C cùng phụ với góc B nên bằng nhau.', v: ['hh', 'A:58:-80:t,B:0:0:bl,C:168:0:br,H:58:0:b', 'ABC*;AH', '', 'BAC=r;AHC=r;BAH=1;ACB=1'] },
    { q: 'Qua đỉnh A của tam giác ABC vẽ đường thẳng xy // BC. Chứng tỏ tổng ba góc của tam giác ABC bằng 180°.', s: ['xy // BC nên góc xAB = góc B (so le trong)', 'xy // BC nên góc yAC = góc C (so le trong)', 'góc xAB + góc BAC + góc yAC = 180° (góc bẹt)', 'Vậy góc B + góc BAC + góc C = 180°'], t: [[], [], [], [0, 1, 2]], e: 'Ba góc của tam giác được chuyển hết về đỉnh A, ghép lại thành góc bẹt. Ba dòng đầu dòng nào viết trước cũng được.', v: ['hh', 'A:78:-104:t,B:0:0:bl,C:178:0:br,X:-6:-104:0,Y:166:-104:0', 'ABC*;AX>:x;AY>:y', '', 'XAB=1;ABC=1;YAC=2;ACB=2'] },
    { q: 'Góc ACx là góc ngoài tại đỉnh C của tam giác ABC. Chứng tỏ góc ACx = góc A + góc B.', s: ['góc A + góc B + góc ACB = 180° (tổng ba góc của tam giác)', 'góc ACx + góc ACB = 180° (hai góc kề bù)', 'Suy ra góc ACx + góc ACB = góc A + góc B + góc ACB', 'Vậy góc ACx = góc A + góc B'], t: [[], [], [0, 1], [2]], e: 'Hai tổng cùng bằng 180° nên bằng nhau, bớt góc ACB ở cả hai vế.', v: ['hh', 'A:56:-104:t,B:0:0:bl,C:142:0:b,X:216:0:0', 'ABC*;CX>:x', '', 'BAC=1;ABC=2;ACX=3'] },
    { q: 'Tam giác ABC vuông tại A, hai tia phân giác của góc B và góc C cắt nhau tại I. Chứng tỏ góc BIC = 135°.', s: ['góc B + góc C = 90° (tam giác ABC vuông tại A)', 'góc IBC = góc B : 2 và góc ICB = góc C : 2 (tia phân giác)', 'Suy ra góc IBC + góc ICB = 90° : 2 = 45°', 'góc BIC = 180° − (góc IBC + góc ICB)', 'Vậy góc BIC = 180° − 45° = 135°'], t: [[], [], [0, 1], [], [2, 3]], e: 'Chỉ cần tổng hai góc ở đáy của tam giác IBC, không cần biết riêng từng góc.', v: ['hh', 'A:62:-88:t,B:0:0:bl,C:187:0:br,I:70:-36:t', 'ABC*;BI;CI', '', 'BAC=r;ABI=1;IBC=1;ACI=2;ICB=2'] },
    { q: 'Tam giác ABC có góc A = góc B + góc C. Chứng tỏ tam giác ABC vuông tại A.', s: ['góc A + góc B + góc C = 180° (tổng ba góc của tam giác)', 'góc B + góc C = góc A (giả thiết)', 'Suy ra 2 · góc A = 180°', 'góc A = 90°', 'Vậy tam giác ABC vuông tại A'], t: [[], [], [0, 1], [2], [3]], e: 'Thay góc B + góc C bằng góc A thì tổng ba góc chính là hai lần góc A.', v: ['hh', 'A:58:-80:t,B:0:0:bl,C:168:0:br', 'ABC*', '', 'ABC=1;ACB=2'] },
    { q: 'Hai đoạn thẳng AC và BD cắt nhau tại O. Chứng tỏ góc A + góc B = góc C + góc D.', s: ['góc A + góc B = 180° − góc AOB (tam giác OAB)', 'góc C + góc D = 180° − góc COD (tam giác OCD)', 'góc AOB = góc COD (đối đỉnh)', 'Vậy góc A + góc B = góc C + góc D'], t: [[], [], [], [0, 1, 2]], e: 'Hai tam giác có hai góc ở O đối đỉnh bằng nhau nên tổng hai góc còn lại cũng bằng nhau.', v: ['hh', 'A:-72:-52:tl,B:-92:46:bl,C:72:52:br,D:92:-46:tr,O:0:0:b', 'OAB*;OCD*', '', 'AOB=1;COD=1'] }]);
  D.t12 = { 2: [b12_gocNgoai, b12_cao, b12_loai, b12_ngoai, b12_bang, b12_boBa, b12_hieu], 3: [b12_gap, b12_tiaPG, b12_tuGiac, b12_anX, b12_phanGiacA, b12_cheo, b12_xep] };

  /* ---------- Bài 13. Hai tam giác bằng nhau. Trường hợp cạnh – cạnh – cạnh ---------- */
  function ten2() { return shuffle(pick(['DEF', 'MNP', 'HIK', 'PQR']).split('')).join(''); }
  function dt(a, b0) { return 'Δ' + a + ' = Δ' + b0; }
  function cap2(X, i, j) { return X[i] + X[j]; }
  function b13_viet() {
    var X = ten2(), lat = rnd(0, 1), s = hoanVi(X.split('')).map(function (x) { return x.join(''); }).filter(function (x) { return x !== X; });
    return chon('Hai tam giác trong hình có các cạnh được đánh dấu bằng nhau. Cách viết nào đúng?', dt('ABC', X), lay(s, 3).map(function (x) { return dt('ABC', x); }), 'Nhìn dấu trên các cạnh: AB = ' + cap2(X, 0, 1) + ', BC = ' + cap2(X, 1, 2) + ', CA = ' + cap2(X, 2, 0) + ' nên A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '. Viết đúng thứ tự: ' + dt('ABC', X) + '.', { v: haiTG('ABC', X, 'AB1,BC2,AC3,' + cap2(X, 0, 1) + '1,' + cap2(X, 1, 2) + '2,' + cap2(X, 0, 2) + '3', '', lat), l: 'sym', k: X + lat });
  }
  function baCanh() { var a, c, d; do { a = rnd(4, 15); c = rnd(4, 15); d = rnd(4, 15); } while (a === c || c === d || a === d || a + c <= d || a + d <= c || c + d <= a); return [a, c, d]; }
  function b13_chuVi() {
    var X = ten2(), c = baCanh();
    return buoch('Cho ' + dt('ABC', X) + ', biết AB = ' + c[0] + ' cm, ' + cap2(X, 1, 2) + ' = ' + c[1] + ' cm, ' + cap2(X, 0, 2) + ' = ' + c[2] + ' cm. Tính các cạnh còn lại và chu vi.', ['BC = ' + cap2(X, 1, 2) + ' = ' + b(c[1]) + ' cm', 'AC = ' + cap2(X, 0, 2) + ' = ' + b(c[2]) + ' cm', 'Chu vi mỗi tam giác: ' + b(c[0] + c[1] + c[2]) + ' cm'], 'Hai tam giác bằng nhau có các cạnh tương ứng bằng nhau. Đọc theo thứ tự đỉnh: BC ứng với ' + cap2(X, 1, 2) + ', AC ứng với ' + cap2(X, 0, 2) + '. Chu vi: ' + c.join(' + ') + ' = ' + (c[0] + c[1] + c[2]) + ' (cm).', { k: X });
  }
  function b13_goc() {
    var X = ten2(), g = ba();
    return buoch('Cho ' + dt('ABC', X) + ', biết góc A = ' + g[0] + '°, góc ' + X[1] + ' = ' + g[1] + '°. Tính các góc còn lại.', ['Góc ' + X[0] + ' = góc A = ' + dd(g[0]) + ' ; góc B = góc ' + X[1] + ' = ' + dd(g[1]), 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + dd(g[2]), 'Góc ' + X[2] + ' = góc C = ' + dd(g[2])], 'Các góc tương ứng bằng nhau: A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '. Góc thứ ba tính từ tổng ba góc bằng 180°.', { k: X });
  }
  function b13_suyRa() {
    var X = ten2(), D1 = ['AB = ' + cap2(X, 0, 1), 'BC = ' + cap2(X, 1, 2), 'AC = ' + cap2(X, 0, 2), 'góc A = góc ' + X[0], 'góc B = góc ' + X[1], 'góc C = góc ' + X[2]], S1 = ['AB = ' + cap2(X, 1, 2), 'BC = ' + cap2(X, 0, 2), 'AC = ' + cap2(X, 0, 1), 'góc A = góc ' + X[1], 'góc B = góc ' + X[2], 'góc C = góc ' + X[0]], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Từ ' + dt('ABC', X) + ' suy ra được điều nào?', d.map(cl), s.map(cl), 'Đỉnh đứng ở vị trí nào thì ứng với đỉnh ở đúng vị trí đó: A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '.', { k: X });
  }
  function b13_them() {
    var X = ten2(), k = rnd(0, 2), P = [[0, 1], [1, 2], [0, 2]], c = P[k], d = P.filter(function (p) { return p !== c; }), n = function (p) { return 'ABC'[p[0]] + 'ABC'[p[1]] + ' = ' + X[p[0]] + X[p[1]]; };
    return chon('Hình đã đánh dấu hai cặp cạnh bằng nhau. Cần thêm điều kiện nào để hai tam giác bằng nhau theo trường hợp cạnh – cạnh – cạnh?', n(c), ['ABC'[c[0]] + 'ABC'[c[1]] + ' = ' + X[d[0][0]] + X[d[0][1]], 'ABC'[d[1][0]] + 'ABC'[d[1][1]] + ' = ' + X[c[0]] + X[c[1]], 'góc ' + 'ABC'[c[0]] + ' = góc ' + X[c[0]]].map(cl), 'Đã có ' + n(d[0]) + ' và ' + n(d[1]) + '. Cặp cạnh tương ứng còn lại là ' + n(c) + '. Biết thêm một cặp góc thì không phải trường hợp cạnh – cạnh – cạnh.', { v: haiTG('ABC', X, d.map(function (p, i) { return 'ABC'[p[0]] + 'ABC'[p[1]] + (i + 1) + ',' + X[p[0]] + X[p[1]] + (i + 1); }).join(','), '', rnd(0, 1)), l: 'sym', k: X + k });
  }
  var HBH = 'A:28:-82:t,B:0:0:bl,C:140:0:br,D:168:-82:t', DIEU = 'A:0:0:l,B:78:-58:t,C:190:0:r,D:78:58:b', CAN = 'A:75:-108:t,B:0:0:bl,C:150:0:br,M:75:0:b', GOCO = 'O:0:0:l,A:80:-62:t,B:80:62:b,M:160:0:r';
  var b13_xep = cm([
    { q: 'Tứ giác ABCD có AB = CD, BC = AD. Chứng tỏ hai tam giác ABC và CDA bằng nhau.', d: ['Xét ΔABC và ΔCDA'], g: ['AB = CD (giả thiết)', 'BC = DA (giả thiết)', 'AC là cạnh chung'], c: ['Vậy ΔABC = ΔCDA (c.c.c)'], e: 'Nêu hai tam giác cần xét, chỉ ra ba cặp cạnh bằng nhau rồi kết luận. Cạnh chung cũng được tính là một cặp cạnh bằng nhau.', v: ['hh', HBH, 'ABCD*;AC', 'AB1,CD1,BC2,DA2', ''] },
    { q: 'Cho hình vẽ có AB = AD, CB = CD. Chứng tỏ hai tam giác ABC và ADC bằng nhau.', d: ['Xét ΔABC và ΔADC'], g: ['AB = AD (giả thiết)', 'CB = CD (giả thiết)', 'AC là cạnh chung'], c: ['Vậy ΔABC = ΔADC (c.c.c)'], e: 'Có hai cặp cạnh cho sẵn, cặp thứ ba là cạnh chung AC.', v: ['hh', DIEU, 'ABCD*;AC', 'AB1,AD1,CB2,CD2', ''] },
    { q: 'Tam giác ABC có AB = AC, M là trung điểm của BC. Chứng tỏ hai tam giác ABM và ACM bằng nhau.', d: ['Xét ΔABM và ΔACM'], g: ['AB = AC (giả thiết)', 'BM = CM (M là trung điểm của BC)', 'AM là cạnh chung'], c: ['Vậy ΔABM = ΔACM (c.c.c)'], e: 'M là trung điểm nên BM = CM, cộng thêm cạnh chung AM là đủ ba cặp cạnh.', v: ['hh', CAN, 'ABC*;AM', 'AB1,AC1,BM2,CM2', ''] }]);
  function b13_canhBa() {
    var X = ten2(), c = baCanh(), p = c[0] + c[1] + c[2];
    return sod('Cho ' + dt('ABC', X) + '. Tam giác ABC có chu vi ' + p + ' cm, ' + cap2(X, 0, 1) + ' = ' + c[0] + ' cm, BC = ' + c[1] + ' cm. Tính ' + cap2(X, 0, 2) + '.', c[2], 'cm', 'AB = ' + cap2(X, 0, 1) + ' = ' + c[0] + ' cm nên AC = ' + p + ' − ' + c[0] + ' − ' + c[1] + ' = ' + c[2] + ' (cm). ' + cap2(X, 0, 2) + ' ứng với AC nên ' + cap2(X, 0, 2) + ' = ' + c[2] + ' cm.', '', { key: 'b13c' + X + c.join() });
  }
  var b13_xep3 = cm([
    { q: 'Tam giác ABC có AB = AC, M là trung điểm của BC. Chứng tỏ AM vuông góc với BC.', d: ['ΔABM và ΔACM có AB = AC, BM = CM, AM chung', 'Nên ΔABM = ΔACM (c.c.c)', 'Suy ra góc AMB = góc AMC', 'Hai góc này kề bù nên cùng bằng 90°', 'Vậy AM ⊥ BC'], e: 'Từ hai tam giác bằng nhau suy ra hai góc ở M bằng nhau. Chúng lại kề bù nên mỗi góc là 90°.', v: ['hh', CAN, 'ABC*;AM', 'AB1,AC1,BM2,CM2', ''] },
    { q: 'Tứ giác ABCD có AB = CD, BC = AD. Chứng tỏ AB // CD.', d: ['ΔABC và ΔCDA có AB = CD, BC = DA, AC chung', 'Nên ΔABC = ΔCDA (c.c.c)', 'Suy ra góc BAC = góc DCA', 'Hai góc này ở vị trí so le trong', 'Vậy AB // CD'], e: 'Muốn chứng tỏ hai cạnh song song, tìm cặp góc so le trong bằng nhau nhờ hai tam giác bằng nhau.', v: ['hh', HBH, 'ABCD*;AC', 'AB1,CD1,BC2,DA2', ''] },
    { q: 'Dùng compa lấy OA = OB trên hai cạnh của góc, rồi lấy điểm M nằm trong góc đó sao cho MA = MB. Chứng tỏ OM là tia phân giác của góc AOB.', d: ['ΔOAM và ΔOBM có OA = OB, MA = MB, OM chung', 'Nên ΔOAM = ΔOBM (c.c.c)', 'Suy ra góc AOM = góc BOM', 'Vậy OM là tia phân giác của góc AOB'], e: 'Đây là lí do cách vẽ tia phân giác bằng compa luôn đúng.', v: ['hh', GOCO, 'OA>;OB>;OM;AM;BM', 'OA1,OB1,AM2,BM2', ''] }]);
  function b13_dieu() {
    var a = rnd(25, 48), c = rnd(20, 45), B0 = 180 - a - c, h, x; if (a === c || B0 < 95) return b13_dieu(); h = 62; x = h / Math.tan(a * RAD); var w = x + h / Math.tan(c * RAD);
    return buoch('Cho hình vẽ có AB = AD, CB = CD, góc BAC = ' + a + '°, góc ACB = ' + c + '°. Tính các góc của tứ giác ABCD.', ['ΔABC = ΔADC (c.c.c) nên góc DAC = góc BAC = ' + dd(a), 'Góc BAD = ' + dd(2 * a) + ' ; góc BCD = ' + dd(2 * c), 'Góc D = góc B = 180° − ' + a + '° − ' + c + '° = ' + dd(B0)], 'AC là cạnh chung nên hai tam giác ABC và ADC bằng nhau. Các góc tương ứng bằng nhau: góc BAD = 2 · ' + a + '° = ' + 2 * a + '°, góc BCD = 2 · ' + c + '° = ' + 2 * c + '°, góc D = góc B = ' + B0 + '°.', { v: V('hh', diem([['A', 0, 0, 'l'], ['B', x, -h, 't'], ['C', w, 0, 'r'], ['D', x, h, 'b']]), 'ABCD*;AC', 'AB1,AD1,CB2,CD2', 'BAC=' + a + '°;ACB=' + c + '°') });
  }
  function b13_anX() {
    var X = ten2(), x = rnd(3, 9), p = rnd(2, 4), c = rnd(1, 5) * pick([1, -1]), q = rnd(1, 3), e = rnd(1, 6), a = p * x + c, d = q * x + e, f = rnd(Math.abs(a - d) + 1, a + d - 1); if (a < 3 || a === d) return b13_anX();
    return buoch('Cho ' + dt('ABC', X) + ' với AB = (' + p + 'x ' + (c > 0 ? '+ ' : '− ') + Math.abs(c) + ') cm, ' + cap2(X, 0, 1) + ' = ' + a + ' cm, BC = (' + (q === 1 ? '' : q) + 'x + ' + e + ') cm, AC = ' + f + ' cm. Tính ' + cap2(X, 1, 2) + ' và chu vi.', [p + 'x ' + (c > 0 ? '+ ' : '− ') + Math.abs(c) + ' = ' + a + ' nên x = ' + b(x), cap2(X, 1, 2) + ' = BC = ' + b(d) + ' cm', 'Chu vi: ' + a + ' + ' + d + ' + ' + f + ' = ' + b(a + d + f) + ' cm'], 'AB = ' + cap2(X, 0, 1) + ' nên ' + p + 'x = ' + (a - c) + ', x = ' + x + '. Thay vào BC = ' + q + ' · ' + x + ' + ' + e + ' = ' + d + ' (cm). Chu vi: ' + a + ' + ' + d + ' + ' + f + ' = ' + (a + d + f) + ' (cm).', { k: X });
  }
  function b13_tongGoc() {
    var X = ten2(), g = ba(), s = g[0] + g[1];
    return buoch('Cho ' + dt('ABC', X) + ', biết góc A + góc ' + X[1] + ' = ' + s + '° và góc ' + X[0] + ' = ' + g[0] + '°. Tính các góc của tam giác ' + X + '.', ['Góc ' + X[1] + ' = ' + s + '° − ' + g[0] + '° = ' + dd(g[1]), 'Góc ' + X[2] + ' = 180° − ' + s + '° = ' + dd(g[2]), 'Góc C = ' + dd(g[2])], 'Góc A = góc ' + X[0] + ' = ' + g[0] + '° nên góc ' + X[1] + ' = ' + g[1] + '°. Góc B = góc ' + X[1] + ' nên góc A + góc B = ' + s + '°, còn lại góc C = góc ' + X[2] + ' = ' + g[2] + '°.', { k: X });
  }
  function b13_loi() {
    var k = rnd(0, 3), z = rnd(0, 3), f = function (s) { return doiChu(s, z); }, L = ['Xét ΔABD và ΔCDB có AB = CD (giả thiết)', 'AD = CB (giả thiết)', 'BD là cạnh chung', 'Vậy ΔABD = ΔCDB (c.c.c)'], e;
    if (k === 0) { L[1] = 'AD = DC (giả thiết)'; e = 'Dòng 2: giả thiết cho AD = BC, không cho AD = DC.'; } if (k === 1) { L[2] = 'AC là cạnh chung'; e = 'Dòng 3: cạnh chung của hai tam giác ABD và CDB là BD, còn AC không phải cạnh của tam giác nào trong hai tam giác đó.'; } if (k === 2) { L[3] = 'Vậy ΔABD = ΔBCD (c.c.c)'; e = 'Dòng 4: viết sai thứ tự đỉnh. AB = CD, AD = CB nên A ứng với C, B ứng với D: phải viết ΔABD = ΔCDB.'; } if (k === 3) e = 'Đủ ba cặp cạnh bằng nhau và viết đúng thứ tự đỉnh.';
    return thu(f('Tứ giác ABCD có AB = CD, AD = BC. Dòng nào trong bài làm sau bị sai?'), ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], k, f(e), { v: V.apply(null, ['hh', HBH, 'ABCD*;BD', 'AB1,CD1,BC2,DA2', ''].map(f)) + khung(L.map(function (x, i) { return (i + 1) + '. ' + f(x); }).join('<br>')), k: z });
  }
  function b13_dem() {
    var k = rnd(0, 2), z = rnd(0, 3), f = function (s) { return doiChu(s, z); }, T = [
      ['Hình vẽ có AB = AC, DB = DC, hai đoạn AD và BC cắt nhau tại trung điểm M của BC. Có mấy cặp tam giác bằng nhau?', ['hh', 'A:80:-92:t,B:0:0:l,C:160:0:r,D:80:52:b,M:80:0:tr', 'ABDC*;BC;AD', 'AB1,AC1,DB2,DC2,BM3,CM3', ''], 3, 'ΔABD = ΔACD, ΔABM = ΔACM, ΔDBM = ΔDCM, đều theo trường hợp c.c.c. Tất cả 3 cặp.'],
      ['Hình vẽ có AB = AC, M là trung điểm của BC, D nằm trên đoạn AM và DB = DC. Có mấy cặp tam giác bằng nhau?', ['hh', 'A:80:-120:t,B:0:0:bl,C:160:0:br,D:80:-50:tr,M:80:0:b', 'ABC*;AM;DB;DC', 'AB1,AC1,DB2,DC2,BM3,CM3', ''], 3, 'ΔABD = ΔACD, ΔDBM = ΔDCM, ΔABM = ΔACM, đều theo trường hợp c.c.c. Tất cả 3 cặp.'],
      ['Tam giác ABC có AB = AC, D và E nằm trên cạnh BC, AD = AE, BD = CE. Có mấy cặp tam giác bằng nhau?', ['hh', 'A:90:-105:t,B:0:0:bl,C:180:0:br,D:58:0:b,E:122:0:b', 'ABC*;AD;AE', 'AB1,AC1,AD2,AE2,BD3,CE3', ''], 2, 'ΔABD = ΔACE (AB = AC, AD = AE, BD = CE) và ΔABE = ΔACD (AB = AC, AE = AD, BE = CD vì cùng bằng BD + DE). Tất cả 2 cặp.']][k];
    return sod(f(T[0]), T[2], 'cặp', f(T[3]), V.apply(null, T[1].map(f)), { key: 'b13d' + k + z });
  }
  function b13_keo() {
    var a = rnd(50, 65) * 2, h = 78, x = h * Math.tan(a / 2 * RAD); if (x > 100) { h *= 100 / x; x = 100; } var c = rnd(3, 6);
    return buoch('Khung mái nhà là tam giác ABC có AB = AC, thanh chống AM với M là trung điểm của BC. Biết góc BAC = ' + a + '°, BC = ' + 2 * c + ' m. Tính:', ['MB = MC = ' + b(c) + ' m', 'ΔABM = ΔACM (c.c.c) nên góc BAM = ' + a + '° : 2 = ' + dd(a / 2), 'Góc AMB = ' + dd(90) + ' ; góc ABM = 90° − ' + a / 2 + '° = ' + dd(90 - a / 2)], 'Hai tam giác ABM và ACM có ba cặp cạnh bằng nhau. Suy ra góc BAM = góc CAM = ' + a / 2 + '°, hai góc ở M bằng nhau và kề bù nên cùng bằng 90°. Góc ABM = 90° − ' + a / 2 + '° = ' + (90 - a / 2) + '°.', { v: V('hh', diem([['A', 0, -h, 't'], ['B', -x, 0, 'bl'], ['C', x, 0, 'br'], ['M', 0, 0, 'b']]), 'ABC*;AM', 'AB1,AC1,BM2,CM2', 'BAC=' + a + '°') });
  }
  D.t13 = { 2: [b13_viet, b13_chuVi, b13_goc, b13_suyRa, b13_them, b13_xep, b13_canhBa], 3: [b13_xep3, b13_dieu, b13_anX, b13_tongGoc, b13_loi, b13_dem, b13_keo] };

  /* ---------- Bài 14. Trường hợp bằng nhau thứ hai và thứ ba của tam giác ---------- */
  var OCHEO = 'A:-72:-52:tl,B:-92:46:bl,C:72:52:br,D:92:-46:tr,O:0:0:b';   /* AC và BD cắt nhau tại trung điểm O */
  function b14_nhan() {
    var X = ten2(), k = rnd(0, 3), c = function (i, j, n) { return 'ABC'[i] + 'ABC'[j] + n + ',' + X[i] + X[j] + n; }, g = function (i, j, l, n) { return 'ABC'[i] + 'ABC'[j] + 'ABC'[l] + '=' + n + ';' + X[i] + X[j] + X[l] + '=' + n; };
    var M = [[c(0, 1, 1) + ',' + c(1, 2, 2) + ',' + c(0, 2, 3), ''], [c(0, 1, 1) + ',' + c(1, 2, 2), g(0, 1, 2, 1)], [c(1, 2, 1), g(0, 1, 2, 1) + ';' + g(0, 2, 1, 2)], [c(0, 1, 1) + ',' + c(1, 2, 2), g(0, 2, 1, 1)]][k];
    return thu('Theo các dấu trên hình, hai tam giác bằng nhau theo trường hợp nào?', ['c.c.c', 'c.g.c', 'g.c.g', 'Chưa đủ để kết luận'], k, ['Có ba cặp cạnh bằng nhau: trường hợp cạnh – cạnh – cạnh.', 'Góc B nằm xen giữa hai cạnh AB và BC, góc ' + X[1] + ' nằm xen giữa hai cạnh ' + X[0] + X[1] + ' và ' + X[1] + X[2] + ': trường hợp cạnh – góc – cạnh.', 'Cạnh BC kề với cả hai góc B và C, cạnh ' + X[1] + X[2] + ' cũng vậy: trường hợp góc – cạnh – góc.', 'Có hai cạnh và một góc, nhưng góc C không nằm xen giữa hai cạnh AB và BC nên chưa đủ để kết luận.'][k], { v: haiTG('ABC', X, M[0], M[1], rnd(0, 1)), k: X + k });
  }
  function b14_nhom() {
    var P = [['AB = DE, góc B = góc E, BC = EF', 0], ['AB = DE, góc A = góc D, AC = DF', 0], ['AC = DF, góc C = góc F, BC = EF', 0], ['góc A = góc D, AB = DE, góc B = góc E', 1], ['góc B = góc E, BC = EF, góc C = góc F', 1], ['góc A = góc D, AC = DF, góc C = góc F', 1], ['AB = DE, BC = EF, góc C = góc F', 2], ['AB = DE, AC = DF, góc B = góc E', 2], ['góc A = góc D, góc B = góc E, góc C = góc F', 2]], L = [];
    [0, 1, 2].forEach(function (k) { L = L.concat(lay(P.filter(function (x) { return x[1] === k; }), k === 2 ? 1 : 2)); });
    return nhom('Xếp mỗi bộ điều kiện của hai tam giác ABC và DEF vào nhóm đúng:', ['c.g.c', 'g.c.g', 'Chưa đủ'], L.map(function (x) { return [cl(x[0]), x[1]]; }), 'c.g.c: góc phải nằm xen giữa hai cạnh. g.c.g: cạnh phải kề với cả hai góc. Biết ba góc bằng nhau, hoặc góc không xen giữa thì chưa đủ để kết luận.');
  }
  var b14_xep = cm([
    { q: 'Hai đoạn thẳng AC và BD cắt nhau tại trung điểm O của mỗi đoạn. Chứng tỏ hai tam giác OAB và OCD bằng nhau.', d: ['Xét ΔOAB và ΔOCD'], g: ['OA = OC (O là trung điểm của AC)', 'góc AOB = góc COD (đối đỉnh)', 'OB = OD (O là trung điểm của BD)'], c: ['Vậy ΔOAB = ΔOCD (c.g.c)'], e: 'Góc AOB xen giữa hai cạnh OA và OB, góc COD xen giữa OC và OD nên áp dụng được trường hợp c.g.c.', v: ['hh', OCHEO, 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', 'AOB=1;COD=1'] },
    { q: 'Oz là tia phân giác của góc AOB, OA = OB, M nằm trên tia Oz. Chứng tỏ hai tam giác OAM và OBM bằng nhau.', d: ['Xét ΔOAM và ΔOBM'], g: ['OA = OB (giả thiết)', 'góc AOM = góc BOM (tia phân giác)', 'OM là cạnh chung'], c: ['Vậy ΔOAM = ΔOBM (c.g.c)'], e: 'Tia phân giác cho hai góc bằng nhau, hai góc này đều xen giữa hai cạnh nên dùng trường hợp c.g.c.', v: ['hh', GOCO.replace(/r$/, 'tr'), 'OA>;OB>;OM>;AM;BM', 'OA1,OB1', 'AOM=1;BOM=1'] },
    { q: 'Cho hình vẽ có góc BAC = góc DAC, góc BCA = góc DCA. Chứng tỏ hai tam giác ABC và ADC bằng nhau.', d: ['Xét ΔABC và ΔADC'], g: ['góc BAC = góc DAC (giả thiết)', 'AC là cạnh chung', 'góc BCA = góc DCA (giả thiết)'], c: ['Vậy ΔABC = ΔADC (g.c.g)'], e: 'Cạnh chung AC kề với cả hai cặp góc bằng nhau nên dùng trường hợp g.c.g.', v: ['hh', DIEU, 'ABCD*;AC', '', 'BAC=1;CAD=1;ACB=2;ACD=2'] },
    { q: 'Tứ giác ABCD có AB // CD và AB = CD. Chứng tỏ hai tam giác ABC và CDA bằng nhau.', d: ['Xét ΔABC và ΔCDA'], g: ['AB = CD (giả thiết)', 'góc BAC = góc DCA (so le trong, AB // CD)', 'AC là cạnh chung'], c: ['Vậy ΔABC = ΔCDA (c.g.c)'], e: 'AB // CD cho một cặp góc so le trong bằng nhau, góc này xen giữa cạnh cho sẵn và cạnh chung.', v: ['hh', HBH, 'ABCD*;AC', 'AB1,CD1', 'BAC=1;ACD=1'] }]);
  function b14_them() {
    var X = ten2(), k = pick([[0, 1, 2], [1, 2, 0], [2, 0, 1]]), a = 'ABC', c = function (i, j) { return a[i] + a[j] + ' = ' + X[i] + X[j]; }, g = function (i) { return 'góc ' + a[i] + ' = góc ' + X[i]; }, i = k[0], j = k[1], l = k[2];
    return noi('Hai tam giác ABC và ' + X + ' đã có ' + c(i, j) + '. Nối phần điều kiện thêm với kết luận đúng:', [[c(j, l) + ', ' + c(i, l), 'bằng nhau (c.c.c)'], [cl(g(j)) + ', ' + c(j, l), 'bằng nhau (c.g.c)'], [cl(g(i)) + ', ' + g(j), 'bằng nhau (g.c.g)'], [cl(g(l)) + ', ' + c(j, l), 'chưa đủ để kết luận']], 'Góc ' + a[j] + ' xen giữa hai cạnh ' + a[i] + a[j] + ' và ' + a[j] + a[l] + ' nên được c.g.c. Góc ' + a[l] + ' không xen giữa hai cạnh đó nên chưa đủ. Cạnh ' + a[i] + a[j] + ' kề với góc ' + a[i] + ' và góc ' + a[j] + ' nên được g.c.g.');
  }
  function b14_tinhO() {
    var g = ba(48), c = rnd(5, 20);   /* tam giác OAB: góc A = g0, góc B = g1 */
    var w = g[2], OA = 118 * Math.sin(g[1] * RAD), OB = 118 * Math.sin(g[0] * RAD), a = huong([0, 0], 180 - w / 2, OA), b1 = huong([0, 0], 180 + w / 2, OB);
    return buoch('Hai đoạn thẳng AC, BD cắt nhau tại trung điểm O của mỗi đoạn. Biết AB = ' + c + ' cm, góc A = ' + g[0] + '°, góc AOB = ' + w + '°. Tính các số đo của tam giác OCD.', ['ΔOAB = ΔOCD (c.g.c) nên CD = AB = ' + b(c) + ' cm', 'Góc C = góc A = ' + dd(g[0]), 'Góc D = góc B = 180° − ' + g[0] + '° − ' + w + '° = ' + dd(g[1])], 'OA = OC, OB = OD, hai góc ở O đối đỉnh nên hai tam giác bằng nhau. A ứng với C, B ứng với D: CD = AB = ' + c + ' cm, góc C = ' + g[0] + '°, góc D = ' + g[1] + '°.', { v: V('hh', diem([pt('A', a, 'tl'), pt('B', b1, 'bl'), pt('C', [-a[0], -a[1]], 'br'), pt('D', [-b1[0], -b1[1]], 'tr'), ['O', 0, 0, 'b']]), 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', 'OAB=' + g[0] + '°;AOB=' + w + '°') });
  }
  function b14_xenGiua() {
    var X = ten2().split('').sort().join(''), a = X[0], c = X[1], d = X[2], L = [['Hai cạnh ' + a + c + ' và ' + c + d, 'góc ' + c], ['Hai cạnh ' + c + d + ' và ' + d + a, 'góc ' + d], ['Hai cạnh ' + d + a + ' và ' + a + c, 'góc ' + a]], M = pick([[['Góc ' + a + ' và góc ' + c, 'cạnh ' + a + c]], [['Góc ' + c + ' và góc ' + d, 'cạnh ' + c + d]]]);
    return noi('Trong tam giác ' + X + ', nối hai cạnh với góc xen giữa chúng, nối hai góc với cạnh kề cả hai góc:', L.concat(M), 'Góc xen giữa hai cạnh có đỉnh là chữ chung của hai cạnh đó. Cạnh kề hai góc là cạnh nối hai đỉnh của hai góc. Ví dụ ' + a + c + ' và ' + c + d + ' có chung chữ ' + c + ' nên góc xen giữa là góc ' + c + '.', { key: X + M[0][1] });
  }
  function b14_dungSai() {
    var D1 = ['Hai cạnh và góc xen giữa bằng nhau thì hai tam giác bằng nhau', 'Một cạnh và hai góc kề cạnh ấy bằng nhau thì hai tam giác bằng nhau', 'Hai tam giác bằng nhau thì có diện tích bằng nhau', 'Biết hai góc và cạnh kề thì tính được góc còn lại'], S1 = [['Ba góc bằng nhau thì hai tam giác bằng nhau', 'hai tam giác đó có thể to nhỏ khác nhau'], ['Hai cạnh và một góc bất kì bằng nhau thì hai tam giác bằng nhau', 'góc phải xen giữa hai cạnh'], ['Hai tam giác có chu vi bằng nhau thì bằng nhau', 'các cạnh có thể khác nhau, ví dụ 3, 4, 5 và 4, 4, 4'], ['Hai tam giác có diện tích bằng nhau thì bằng nhau', 'hình dạng có thể khác nhau']], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b14_ho() {
    var c = rnd(18, 95), a = rnd(20, 60), d = rnd(15, 50); if (a === d || c <= Math.abs(a - d) + 4 || c >= a + d - 4) return b14_ho();
    return buoch('Muốn đo khoảng cách AB giữa hai bờ hồ, bạn ' + pick(NAMES) + ' chọn điểm C trên bờ, kéo dài AC đến D sao cho CD = CA, kéo dài BC đến E sao cho CE = CB. Đo được DE = ' + c + ' m, CD = ' + a + ' m, CE = ' + d + ' m.', ['Góc ACB {=} góc DCE (đối đỉnh)', 'ΔABC = ΔDEC (c.g.c) nên AB = DE = ' + b(c) + ' m', 'Đi từ A đến B qua C dài ' + a + ' + ' + d + ' = ' + b(a + d) + ' m'], 'Hai cạnh CA = CD, CB = CE và góc xen giữa đối đỉnh nên hai tam giác bằng nhau. Vì vậy chỉ cần đo DE trên bờ là biết AB = ' + c + ' m. Đi qua C thì CA = CD = ' + a + ' m, CB = CE = ' + d + ' m.', { dau: '<=>', v: V('hh', 'A:-66:-60:tl,B:74:-60:tr,C:0:0:r,D:66:60:br,E:-74:60:bl', 'ABC*;DEC*', 'AC1,CD1,BC2,CE2', 'ACB=1;DCE=1') });
  }
  var b14_xep3 = cm([
    { q: 'Hai đoạn thẳng AC và BD cắt nhau tại trung điểm O của mỗi đoạn. Chứng tỏ AB // CD.', d: ['ΔOAB và ΔOCD có OA = OC, góc AOB = góc COD, OB = OD', 'Nên ΔOAB = ΔOCD (c.g.c)', 'Suy ra góc OAB = góc OCD', 'Hai góc này ở vị trí so le trong', 'Vậy AB // CD'], e: 'Từ hai tam giác bằng nhau, chọn cặp góc so le trong để kết luận song song.', v: ['hh', OCHEO, 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', 'AOB=1;COD=1'] },
    { q: 'Tam giác ABC có AB = AC, tia phân giác của góc A cắt BC tại D. Chứng tỏ góc B = góc C.', d: ['ΔABD và ΔACD có AB = AC, góc BAD = góc CAD, AD chung', 'Nên ΔABD = ΔACD (c.g.c)', 'Vậy góc B = góc C (hai góc tương ứng)'], e: 'Tia phân giác tạo ra hai góc bằng nhau xen giữa hai cặp cạnh bằng nhau.', v: ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,D:75:0:b', 'ABC*;AD', 'AB1,AC1', 'BAD=1;CAD=1'] },
    { q: 'Tứ giác ABCD có AB // CD và AD // BC. Chứng tỏ AB = CD.', g: ['AB // CD nên góc BAC = góc DCA', 'AD // BC nên góc BCA = góc DAC'], c: ['Hai tam giác ABC và CDA còn có AC là cạnh chung', 'Nên ΔABC = ΔCDA (g.c.g)', 'Vậy AB = CD (hai cạnh tương ứng)'], e: 'Mỗi cặp cạnh song song cho một cặp góc so le trong bằng nhau, cạnh chung AC kề với cả hai góc.', v: ['hh', HBH, 'ABCD*;AC', '', 'BAC=1;ACD=1;ACB=2;CAD=2'] },
    { q: 'M là trung điểm của BC. Trên tia đối của tia MA lấy điểm D sao cho MD = MA. Chứng tỏ AB = CD.', d: ['Xét ΔMAB và ΔMDC'], g: ['MA = MD (giả thiết)', 'góc AMB = góc DMC (đối đỉnh)', 'MB = MC (M là trung điểm của BC)'], c: ['Nên ΔMAB = ΔMDC (c.g.c)', 'Vậy AB = CD (hai cạnh tương ứng)'], e: 'Kéo dài đoạn AM thêm một đoạn bằng nó là cách vẽ thêm hay dùng khi có trung điểm.', v: ['hh', 'A:52:-86:t,B:0:0:bl,C:170:0:br,D:118:86:b,M:85:0:tr', 'ABC*;AD;CD', 'AM1,DM1,BM2,CM2', ''] }]);
  function b14_hbh() {
    var a = rnd(28, 60), c = rnd(28, 60), m = rnd(5, 14); if (a === c || a + c > 108) return b14_hbh();
    return buoch('Tứ giác ABCD có AB // CD, AD // BC. Biết AB = ' + m + ' cm, góc BAC = ' + a + '°, góc ACB = ' + c + '°. Tính:', ['Góc ACD = góc BAC = ' + dd(a) + ' ; góc CAD = góc ACB = ' + dd(c), 'ΔABC = ΔCDA (g.c.g) nên CD = AB = ' + b(m) + ' cm', 'Góc BCD = ' + c + '° + ' + a + '° = ' + dd(a + c)], 'Hai cặp góc so le trong bằng nhau, AC là cạnh chung nên hai tam giác bằng nhau (g.c.g). Cạnh CD ứng với cạnh AB nên CD = ' + m + ' cm. Góc BCD gồm góc ACB và góc ACD: ' + (a + c) + '°.', { v: (function () { var s = 165 / (Math.sin((a + c) * RAD)), AB = s * Math.sin(c * RAD), B0 = huong([0, 0], -a, AB); return V('hh', diem([['A', 0, 0, 'l'], ['B', B0[0], B0[1], 'b'], ['C', 165, 0, 'r'], ['D', 165 - B0[0], -B0[1], 't']]), 'ABCD*;AC', '', 'BAC=' + a + '°;ACB=' + c + '°'); })() });
  }
  function b14_loi() {
    var k = rnd(0, 3), z = rnd(0, 3), f = function (s) { return doiChu(s, z); }, L = ['ΔOAB và ΔOCD có OA = OC (giả thiết)', 'góc AOB = góc COD (hai góc đối đỉnh)', 'OB = OD (giả thiết)', 'Vậy ΔOAB = ΔOCD (c.g.c), suy ra góc A = góc C'], e;
    if (k === 0) { L[1] = 'góc AOB = góc COD (hai góc so le trong)'; e = 'Dòng 2: hai góc này chung đỉnh O nên là hai góc đối đỉnh, không phải so le trong.'; } if (k === 1) { L[2] = 'AB = CD (giả thiết)'; e = 'Dòng 3: giả thiết cho O là trung điểm của BD nên phải dùng OB = OD, chưa biết AB = CD.'; } if (k === 2) { L[3] = 'Vậy ΔOAB = ΔOCD (c.g.c), suy ra góc A = góc D'; e = 'Dòng 4: A ứng với C, B ứng với D nên phải là góc A = góc C.'; } if (k === 3) e = 'Góc xen giữa hai cặp cạnh bằng nhau, viết đúng thứ tự đỉnh và đúng góc tương ứng.';
    return thu(f('AC và BD cắt nhau tại trung điểm O của mỗi đoạn. Dòng nào trong bài làm sau bị sai?'), ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], k, f(e), { v: V.apply(null, ['hh', OCHEO, 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', ''].map(f)) + khung(L.map(function (x, i) { return (i + 1) + '. ' + f(x); }).join('<br>')), k: z });
  }
  function b14_anX() {
    var x = rnd(3, 12), p = rnd(3, 5), q = rnd(1, p - 1), c = rnd(1, 9), d = (p - q) * x - c, l = p * x - c, g = rnd(35, 75), e = rnd(2, 9); if (d < 1 || l < 5 || d > 30) return b14_anX();
    return buoch('AC và BD cắt nhau tại trung điểm O của mỗi đoạn. Biết AB = (' + p + 'x − ' + c + ') cm, CD = (' + (q === 1 ? '' : q) + 'x + ' + d + ') cm. Tìm x và độ dài AB.', ['ΔOAB = ΔOCD nên ' + p + 'x − ' + c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d, (p - q === 1 ? '' : b(p - q) + 'x = ' + b(c + d) + ' nên ') + 'x = ' + b(x), 'AB = CD = ' + b(l) + ' cm'], 'Hai tam giác bằng nhau (c.g.c) nên AB = CD. Chuyển vế: ' + (p - q === 1 ? '' : p - q) + 'x = ' + d + ' + ' + c + ' = ' + (c + d) + (p - q === 1 ? '' : ', x = ' + x) + '. AB = ' + p + ' · ' + x + ' − ' + c + ' = ' + l + ' (cm).', { v: V('hh', OCHEO, 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', '') });
  }
  function b14_keoDai() {
    var B0 = rnd(48, 75), C0 = rnd(35, 60), m = rnd(4, 12), A0 = 180 - B0 - C0, T, D0, M; if (B0 === C0 || A0 < 40) return b14_keoDai(); T = tamGiac(A0, B0, 165, 120); M = [T.w / 2, 0]; D0 = [T.w - T.A[0], -T.A[1]];
    return buoch('Tam giác ABC có góc B = ' + B0 + '°, góc ACB = ' + C0 + '°, AB = ' + m + ' cm. M là trung điểm của BC, trên tia đối của tia MA lấy D sao cho MD = MA. Tính:', ['ΔMAB = ΔMDC (c.g.c) nên CD = ' + b(m) + ' cm', 'Góc MCD = góc B = ' + dd(B0), 'Góc ACD = ' + C0 + '° + ' + B0 + '° = ' + dd(B0 + C0)], 'MA = MD, MB = MC, hai góc ở M đối đỉnh nên hai tam giác bằng nhau. Suy ra CD = AB = ' + m + ' cm, góc MCD = góc B = ' + B0 + '°. Góc ACD = góc ACB + góc MCD = ' + (B0 + C0) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), ['B', 0, 0, 'bl'], ['C', T.w, 0, 'br'], pt('D', D0, 'b'), pt('M', M, B0 > C0 ? 'bl' : 'br')]), 'ABC*;AD;CD', 'AM1,DM1,BM2,CM2', 'ABC=' + B0 + '°;ACB=' + C0 + '°') });
  }
  D.t14 = { 2: [b14_nhan, b14_nhom, b14_xep, b14_them, b14_tinhO, b14_xenGiua, b14_dungSai], 3: [b14_ho, b14_xep3, b14_hbh, b14_loi, b14_anX, b14_keoDai, b14_xep3] };

  /* ---------- Bài 15. Các trường hợp bằng nhau của tam giác vuông ---------- */
  var TV4 = ['Hai cạnh góc vuông', 'Cạnh góc vuông – góc nhọn kề', 'Cạnh huyền – góc nhọn', 'Cạnh huyền – cạnh góc vuông'];
  function b15_nhan() {
    var X = ten2(), k = rnd(0, 3), c = function (i, j, n) { return 'ABC'[i] + 'ABC'[j] + n + ',' + X[i] + X[j] + n; }, g = function (i, j, l, n) { return 'ABC'[i] + 'ABC'[j] + 'ABC'[l] + '=' + n + ';' + X[i] + X[j] + X[l] + '=' + n; }, z = rnd(0, 1), M = [[c(0, 1, 1) + ',' + c(0, 2, 2), ''], z ? [c(0, 1, 1), g(0, 1, 2, 1)] : [c(0, 2, 1), g(0, 2, 1, 1)], z ? [c(1, 2, 1), g(0, 1, 2, 1)] : [c(1, 2, 1), g(0, 2, 1, 1)], z ? [c(1, 2, 1) + ',' + c(0, 1, 2), ''] : [c(1, 2, 1) + ',' + c(0, 2, 2), '']][k];
    return thu('Hai tam giác vuông trong hình bằng nhau theo trường hợp nào?', TV4, k, 'Cạnh huyền là cạnh đối diện góc vuông: BC và ' + X[1] + X[2] + '. ' + ['Dấu nằm trên hai cạnh của góc vuông.', 'Dấu nằm trên một cạnh góc vuông và góc nhọn kề cạnh ấy.', 'Dấu nằm trên cạnh huyền và một góc nhọn.', 'Dấu nằm trên cạnh huyền và một cạnh góc vuông.'][k] + ' Vậy là trường hợp ' + TV4[k].toLowerCase() + '.', { v: haiVuong('ABC', X, M[0], M[1]), k: X + k + z });
  }
  function b15_noi() {
    var X = ten2(), z = rnd(0, 1), a = z ? 1 : 2, d = 3 - a, L = [['AB = ' + X[0] + X[1] + ', AC = ' + X[0] + X[2], 'hai cạnh góc vuông'], ['A' + 'ABC'[a] + ' = ' + X[0] + X[a] + ', góc ' + 'ABC'[a] + ' = góc ' + X[a], 'cạnh góc vuông – góc nhọn kề'], ['BC = ' + X[1] + X[2] + ', góc ' + 'ABC'[d] + ' = góc ' + X[d], 'cạnh huyền – góc nhọn'], ['BC = ' + X[1] + X[2] + ', A' + 'ABC'[a] + ' = ' + X[0] + X[a], 'cạnh huyền – cạnh góc vuông']];
    return noi('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + '. Nối điều kiện với trường hợp bằng nhau:', L, 'Cạnh huyền là BC và ' + X[1] + X[2] + ' (đối diện góc vuông). Các cạnh AB, AC là cạnh góc vuông.', { key: X + z });
  }
  var GOCPG = 'O:0:0:l,A:150:-78:0,B:150:78:0,M:128:0:r.,H:100.7:-52.4:t,K:100.7:52.4:b';   /* góc AOB, M trên tia phân giác, MH ⊥ OA, MK ⊥ OB */
  var b15_xep = cm([
    { q: 'Tam giác ABC có AB = AC, AH vuông góc với BC tại H. Chứng tỏ hai tam giác AHB và AHC bằng nhau.', d: ['Xét ΔAHB vuông tại H và ΔAHC vuông tại H'], g: ['AB = AC (giả thiết)', 'AH là cạnh chung'], c: ['Vậy ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông)'], e: 'AB, AC là cạnh huyền của hai tam giác vuông, AH là cạnh góc vuông chung.', v: ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,H:75:0:b', 'ABC*;AH', 'AB1,AC1', 'AHC=r'] },
    { q: 'M nằm trên tia phân giác của góc AOB. Kẻ MH ⊥ OA, MK ⊥ OB. Chứng tỏ hai tam giác OHM và OKM bằng nhau.', d: ['Xét ΔOHM vuông tại H và ΔOKM vuông tại K'], g: ['góc HOM = góc KOM (tia phân giác)', 'OM là cạnh chung'], c: ['Vậy ΔOHM = ΔOKM (cạnh huyền – góc nhọn)'], e: 'OM là cạnh huyền chung của hai tam giác vuông, thêm một cặp góc nhọn bằng nhau là đủ.', v: ['hh', GOCPG, 'OA;OB;OM;MH;MK', '', 'OHM=r;OKM=r;HOM=1;KOM=1'] },
    { q: 'Tam giác ABC có AH vuông góc với BC tại H và H là trung điểm của BC. Chứng tỏ hai tam giác AHB và AHC bằng nhau.', d: ['Xét ΔAHB vuông tại H và ΔAHC vuông tại H'], g: ['HB = HC (H là trung điểm của BC)', 'AH là cạnh chung'], c: ['Vậy ΔAHB = ΔAHC (hai cạnh góc vuông)'], e: 'HB, HC, AH đều là cạnh góc vuông nên dùng trường hợp hai cạnh góc vuông.', v: ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,H:75:0:b', 'ABC*;AH', 'BH1,CH1', 'AHC=r'] },
    { q: 'Tam giác ABC vuông tại A, tia phân giác của góc B cắt AC tại D. Kẻ DE ⊥ BC tại E. Chứng tỏ hai tam giác ABD và EBD bằng nhau.', d: ['Xét ΔABD vuông tại A và ΔEBD vuông tại E'], g: ['góc ABD = góc EBD (tia phân giác)', 'BD là cạnh chung'], c: ['Vậy ΔABD = ΔEBD (cạnh huyền – góc nhọn)'], e: 'BD là cạnh huyền chung của hai tam giác vuông, thêm hai góc nhọn ở B bằng nhau là đủ.', v: ['hh', 'A:72:-96:t,B:0:0:bl,C:200:0:br,D:120:-60:tr,E:120:0:b', 'ABC*;BD;DE', '', 'BAC=r;DEC=r;ABD=1;EBD=1'] },
    { q: 'O là trung điểm của AB, đường thẳng d đi qua O. Kẻ AH ⊥ d, BK ⊥ d. Chứng tỏ hai tam giác AHO và BKO bằng nhau.', d: ['Xét ΔAHO vuông tại H và ΔBKO vuông tại K'], g: ['OA = OB (O là trung điểm của AB)', 'góc AOH = góc BOK (đối đỉnh)'], c: ['Vậy ΔAHO = ΔBKO (cạnh huyền – góc nhọn)'], e: 'OA, OB đối diện góc vuông nên là hai cạnh huyền.', v: ['hh', 'O:0:0:b,A:-78:-66:t,B:78:66:b,H:-78:0:b,K:78:0:t,X:-128:0:0,Y:128:0:0', 'XY:d;AB;AH;BK', 'AO1,BO1', 'AHO=r;BKO=r'] },
    { q: 'Tứ giác ABCD có góc B = góc D = 90° và AB = AD. Chứng tỏ hai tam giác ABC và ADC bằng nhau.', d: ['Xét ΔABC vuông tại B và ΔADC vuông tại D'], g: ['AB = AD (giả thiết)', 'AC là cạnh chung'], c: ['Vậy ΔABC = ΔADC (cạnh huyền – cạnh góc vuông)'], e: 'AC đối diện cả hai góc vuông nên là cạnh huyền chung.', v: ['hh', 'A:0:0:l,B:60:-81.2:t,C:170:0:r,D:60:81.2:b', 'ABCD*;AC', 'AB1,AD1', 'ABC=r;ADC=r'] }]);
  function b15_tinh() {
    var X = ten2(), a = rnd(4, 18), g = rnd(25, 65); if (g === 45) return b15_tinh();
    return buoch('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + ', có BC = ' + X[1] + X[2] + ' và góc B = góc ' + X[1] + ' = ' + g + '°. Biết AB = ' + a + ' cm. Tính:', ['Hai tam giác bằng nhau (cạnh huyền – góc nhọn) nên ' + X[0] + X[1] + ' = ' + b(a) + ' cm', 'Góc C = 90° − ' + g + '° = ' + dd(90 - g), 'Góc ' + X[2] + ' = góc C = ' + dd(90 - g)], 'BC và ' + X[1] + X[2] + ' là cạnh huyền. ' + dt('ABC', X) + ' nên ' + X[0] + X[1] + ' = AB = ' + a + ' cm. Hai góc nhọn của tam giác vuông có tổng 90° nên góc ' + X[2] + ' = ' + (90 - g) + '°.', { k: X });
  }
  function b15_thang() {
    var g = rnd(62, 76), l = rnd(8, 16) / 10, h = 132, x = h / Math.tan(g * RAD);
    return buoch('Hai chiếc thang dài bằng nhau dựa vào hai bức tường thẳng đứng, đầu thang chạm tường ở cùng một độ cao. Chân thang thứ nhất cách tường ' + vn(l) + ' m và tạo với mặt đất góc ' + g + '°. Với chiếc thang thứ hai:', ['Chân thang cách tường ' + b(l) + ' m', 'Góc với mặt đất bằng ' + dd(g), 'Góc với bức tường bằng 90° − ' + g + '° = ' + dd(90 - g)], 'Mỗi chiếc thang với tường và mặt đất tạo thành một tam giác vuông. Cạnh huyền (chiếc thang) và một cạnh góc vuông (độ cao) bằng nhau nên hai tam giác bằng nhau, các yếu tố còn lại cũng bằng nhau.', { comma: 1, v: V('hh', diem([['A', 0, 0, '0'], ['B', 0, -h, '0'], ['C', x, 0, '0'], ['D', 130, 0, '0'], ['E', 130, -h, '0'], ['F', 130 + x, 0, '0'], ['G', 0, -h - 22, '0'], ['H', 130, -h - 22, '0'], ['I', x + 26, 0, '0'], ['K', 156 + x, 0, '0']]), 'AG;BC;AI;DH;EF;DK', 'BC1,EF1,AB2,DE2', 'BAC=r;EDF=r;BCA=' + g + '°') });
  }
  function b15_du() {
    var X = ten2(), D1 = ['AC = ' + X[0] + X[2], 'BC = ' + X[1] + X[2], 'góc B = góc ' + X[1], 'góc C = góc ' + X[2]], S1 = ['BC = ' + X[0] + X[2], 'góc B = góc ' + X[2], 'góc A = góc ' + X[0], 'AC = ' + X[1] + X[2]], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + ', đã có AB = ' + X[0] + X[1] + '. Thêm điều kiện nào thì hai tam giác bằng nhau (A ứng với ' + X[0] + ', B ứng với ' + X[1] + ')?', d.map(cl), s.map(cl), 'Thêm cạnh góc vuông kia, cạnh huyền hoặc một góc nhọn tương ứng là đủ. Góc A = góc ' + X[0] + ' = 90° đã biết rồi nên không thêm được gì.', { k: X });
  }
  function b15_canhThu() {
    var X = ten2(), t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]), z = rnd(0, 1), a = t[z], c = t[1 - z];
    return sod('Tam giác ABC vuông tại A có AB = ' + a + ' cm, AC = ' + c + ' cm, BC = ' + t[2] + ' cm. Tam giác ' + X + ' vuông tại ' + X[0] + ' có ' + X[1] + X[2] + ' = ' + t[2] + ' cm, ' + X[0] + X[1] + ' = ' + a + ' cm. Tính ' + X[0] + X[2] + '.', c, 'cm', 'Hai tam giác vuông có cạnh huyền BC = ' + X[1] + X[2] + ' và cạnh góc vuông AB = ' + X[0] + X[1] + ' nên bằng nhau (cạnh huyền – cạnh góc vuông). Suy ra ' + X[0] + X[2] + ' = AC = ' + c + ' cm.', '', { key: 'b15c' + X + a });
  }
  var b15_xep3 = cm([
    { q: 'M nằm trong góc AOB. Kẻ MH ⊥ OA, MK ⊥ OB và thấy MH = MK. Chứng tỏ OM là tia phân giác của góc AOB.', d: ['ΔOHM và ΔOKM vuông tại H, K có MH = MK, OM chung', 'Nên ΔOHM = ΔOKM (cạnh huyền – cạnh góc vuông)', 'Suy ra góc HOM = góc KOM', 'Vậy OM là tia phân giác của góc AOB'], e: 'Điểm cách đều hai cạnh của góc thì nằm trên tia phân giác của góc đó.', v: ['hh', GOCPG, 'OA;OB;OM;MH;MK', 'MH1,MK1', 'OHM=r;OKM=r'] },
    { q: 'Tam giác ABC có AB = AC. Kẻ BE ⊥ AC tại E, CF ⊥ AB tại F. Chứng tỏ BE = CF.', d: ['Xét ΔABE vuông tại E và ΔACF vuông tại F'], g: ['AB = AC (giả thiết)', 'góc A là góc chung'], c: ['Nên ΔABE = ΔACF (cạnh huyền – góc nhọn)', 'Vậy BE = CF (hai cạnh tương ứng)'], e: 'AB và AC là cạnh huyền của hai tam giác vuông ABE và ACF, góc A chung cho cả hai.', v: ['hh', 'A:75:-112:t,B:0:0:bl,C:150:0:br,E:103.6:-69.3:tr,F:46.4:-69.3:tl', 'ABC*;BE;CF', 'AB1,AC1', 'BEC=r;CFB=r'] },
    { q: 'M là trung điểm của BC. Kẻ BE ⊥ AM, CF ⊥ AM (E, F thuộc đường thẳng AM). Chứng tỏ BE = CF.', d: ['Xét ΔMEB vuông tại E và ΔMFC vuông tại F'], g: ['MB = MC (M là trung điểm của BC)', 'góc BME = góc CMF (đối đỉnh)'], c: ['Nên ΔMEB = ΔMFC (cạnh huyền – góc nhọn)', 'Vậy BE = CF (hai cạnh tương ứng)'], e: 'MB, MC là cạnh huyền, hai góc ở M đối đỉnh nên bằng nhau.', v: ['hh', 'A:30:-100:t,B:0:0:bl,C:180:0:br,M:90:0:tr,E:66.2:-39.7:tr,F:113.8:39.7:b', 'ABC*;AF;BE;CF', 'BM1,CM1', 'BEM=r;CFM=r'] },
    { q: 'Tam giác ABC vuông tại A, tia phân giác của góc B cắt AC tại D. Kẻ DE ⊥ BC tại E. Chứng tỏ DA = DE.', d: ['Xét ΔABD vuông tại A và ΔEBD vuông tại E'], g: ['góc ABD = góc EBD (tia phân giác)', 'BD là cạnh chung'], c: ['Nên ΔABD = ΔEBD (cạnh huyền – góc nhọn)', 'Vậy DA = DE (hai cạnh tương ứng)'], e: 'Muốn có hai đoạn thẳng bằng nhau thì tìm hai tam giác bằng nhau chứa chúng.', v: ['hh', 'A:72:-96:t,B:0:0:bl,C:200:0:br,D:120:-60:tr,E:120:0:b', 'ABC*;BD;DE', '', 'BAC=r;DEC=r;ABD=1;EBD=1'] },
    { q: 'Tam giác ABC có hai đường cao BE và CF bằng nhau. Chứng tỏ góc B = góc C.', d: ['Xét ΔBEC vuông tại E và ΔCFB vuông tại F'], g: ['BE = CF (giả thiết)', 'BC là cạnh chung'], c: ['Nên ΔBEC = ΔCFB (cạnh huyền – cạnh góc vuông)', 'Vậy góc C = góc B (hai góc tương ứng)'], e: 'BC đối diện hai góc vuông ở E và F nên là cạnh huyền chung.', v: ['hh', 'A:75:-112:t,B:0:0:bl,C:150:0:br,E:103.6:-69.3:tr,F:46.4:-69.3:tl', 'ABC*;BE;CF', 'BE1,CF1', 'BEC=r;CFB=r'] },
    { q: 'M là trung điểm của BC. Kẻ ME ⊥ AB, MF ⊥ AC và thấy ME = MF. Chứng tỏ góc B = góc C.', d: ['Xét ΔMEB vuông tại E và ΔMFC vuông tại F'], g: ['MB = MC (M là trung điểm của BC)', 'ME = MF (giả thiết)'], c: ['Nên ΔMEB = ΔMFC (cạnh huyền – cạnh góc vuông)', 'Vậy góc B = góc C (hai góc tương ứng)'], e: 'MB, MC là hai cạnh huyền, ME, MF là hai cạnh góc vuông.', v: ['hh', 'A:80:-112:t,B:0:0:bl,C:160:0:br,M:80:0:b,E:27:-37.8:l,F:133:-37.8:r', 'ABC*;ME;MF', 'BM1,CM1,ME2,MF2', 'MEA=r;MFA=r'] },
    { q: 'Tam giác ABC có AB = AC, AH ⊥ BC tại H. Chứng tỏ AH là tia phân giác của góc BAC.', d: ['ΔAHB và ΔAHC vuông tại H có AB = AC, AH chung', 'Nên ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông)', 'Suy ra góc BAH = góc CAH', 'Vậy AH là tia phân giác của góc BAC'], e: 'Từ hai tam giác bằng nhau suy ra hai góc ở đỉnh A bằng nhau.', v: ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,H:75:0:b', 'ABC*;AH', 'AB1,AC1', 'AHC=r'] }]);
  function b15_phanGiac() {
    var a = rnd(20, 36), c = rnd(3, 12), l = 140, M = [l, 0], H = huong([0, 0], a, l * Math.cos(a * RAD)), K = [H[0], -H[1]], P = huong([0, 0], a, l * Math.cos(a * RAD) + 42), Q = [P[0], -P[1]];
    return buoch('Điểm M nằm trên tia phân giác của góc xOy = ' + 2 * a + '°, MH ⊥ Ox, MK ⊥ Oy, MH = ' + c + ' cm. Tính:', ['ΔOHM = ΔOKM (cạnh huyền – góc nhọn) nên MK = ' + b(c) + ' cm', 'Góc HOM = ' + dd(a) + ' nên góc HMO = ' + dd(90 - a), 'Góc HMK = 2 · ' + (90 - a) + '° = ' + dd(180 - 2 * a)], 'OM là cạnh huyền chung, hai góc ở O bằng nhau nên hai tam giác vuông bằng nhau. MK = MH = ' + c + ' cm. Góc HMO = 90° − ' + a + '° = ' + (90 - a) + '°, góc HMK gấp đôi góc đó: ' + (180 - 2 * a) + '°.', { v: V('hh', diem([['O', 0, 0, 'l'], pt('M', M, 'r'), pt('H', H, 't'), pt('K', K, 'b'), pt('X', P, '0'), pt('Y', Q, '0')]), 'OX>:x;OY>:y;OM;MH;MK', '', 'OHM=r;OKM=r;HOM=1;KOM=1') });
  }
  function b15_duongCao() {
    var c = rnd(3, 9), h = rnd(4, 12), k = 104 / Math.max(h, c * 1.1), x = c * k, y = h * k; if (h < c * .7) return b15_duongCao();
    return buoch('Tam giác ABC có AB = AC, AH vuông góc với BC tại H, BC = ' + 2 * c + ' cm, AH = ' + h + ' cm. Tính:', ['ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông) nên HB = HC = ' + b(c) + ' cm', 'Diện tích tam giác AHB: ' + c + ' · ' + h + ' : 2 = ' + b(c * h / 2) + ' cm²', 'Diện tích tam giác ABC: 2 · ' + vn(c * h / 2) + ' = ' + b(c * h) + ' cm²'], 'Hai tam giác vuông có cạnh huyền AB = AC và cạnh AH chung nên bằng nhau, vì vậy H là trung điểm của BC và hai tam giác có diện tích bằng nhau. Diện tích tam giác ABC: ' + 2 * c + ' · ' + h + ' : 2 = ' + c * h + ' (cm²).', { comma: 1, v: V('hh', diem([['A', x, -y, 't'], ['B', 0, 0, 'bl'], ['C', 2 * x, 0, 'br'], ['H', x, 0, 'b']]), 'ABC*;AH', 'AB1,AC1', 'AHC=r') });
  }
  function b15_cap() {
    var z = rnd(0, 3), f = function (s) { return doiChu(s, z); }, D1 = ['ΔAHB = ΔAHC', 'ΔBEH = ΔCFH', 'ΔAEH = ΔAFH'], S1 = ['ΔAEH = ΔBEH', 'ΔAHB = ΔHEB', 'ΔAFH = ΔCFH', 'ΔAHC = ΔAFH'], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu(f('Tam giác ABC có AB = AC. Kẻ AH ⊥ BC, HE ⊥ AB, HF ⊥ AC. Cặp tam giác nào bằng nhau?'), d.map(f), s.map(f), f('ΔAHB = ΔAHC (cạnh huyền – cạnh góc vuông) nên HB = HC, góc B = góc C, góc BAH = góc CAH. Từ đó ΔBEH = ΔCFH và ΔAEH = ΔAFH (cạnh huyền – góc nhọn).'), { v: V.apply(null, ['hh', 'A:80:-112:t,B:0:0:bl,C:160:0:br,H:80:0:b,E:27:-37.8:l,F:133:-37.8:r', 'ABC*;AH;HE;HF', 'AB1,AC1', 'AHC=r;HEA=r;HFA=r'].map(f)), k: z });
  }
  function b15_anX() {
    var X = ten2(), x = rnd(2, 9), p = rnd(2, 5), q = rnd(1, p - 1), c = rnd(1, 9), d = (p - q) * x + c, l = p * x + c, g = rnd(26, 64); if (g === 45 || l < 8) return b15_anX();
    return buoch('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + ', AB = ' + X[0] + X[1] + ', góc B = góc ' + X[1] + ' = ' + g + '°. Biết BC = (' + p + 'x + ' + c + ') cm, ' + X[1] + X[2] + ' = (' + (q === 1 ? '' : q) + 'x + ' + d + ') cm.', ['Hai tam giác bằng nhau nên ' + p + 'x + ' + c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d + ', x = ' + b(x), 'BC = ' + b(l) + ' cm', 'Góc ' + X[2] + ' = 90° − ' + g + '° = ' + dd(90 - g)], 'Hai tam giác bằng nhau (cạnh góc vuông – góc nhọn kề) nên BC = ' + X[1] + X[2] + '. ' + (p - q === 1 ? '' : (p - q) + 'x = ' + (d - c) + ', ') + 'x = ' + x + '. BC = ' + p + ' · ' + x + ' + ' + c + ' = ' + l + ' (cm).', { k: X });
  }
  function b15_loi() {
    var k = rnd(0, 3), z = rnd(0, 3), f = function (s) { return doiChu(s, z); }, L = ['ΔABE vuông tại E và ΔACF vuông tại F có AB = AC (giả thiết)', 'góc A là góc chung', 'Nên ΔABE = ΔACF (cạnh huyền – góc nhọn)', 'Suy ra BE = CF'], e;
    if (k === 0) { L[1] = 'BC là cạnh chung'; e = 'Dòng 2: BC không phải cạnh của tam giác ABE hay ACF. Hai tam giác này có góc A chung.'; } if (k === 1) { L[2] = 'Nên ΔABE = ΔACF (cạnh góc vuông – góc nhọn kề)'; e = 'Dòng 3: AB và AC đối diện góc vuông nên là cạnh huyền, phải ghi là cạnh huyền – góc nhọn.'; } if (k === 2) { L[3] = 'Suy ra BE = AF'; e = 'Dòng 4: BE đối diện góc A trong tam giác ABE, CF đối diện góc A trong tam giác ACF nên BE = CF. Cạnh AF ứng với AE.'; } if (k === 3) e = 'Đủ hai tam giác vuông, cạnh huyền bằng nhau và góc nhọn chung.';
    return thu(f('Tam giác ABC có AB = AC, BE ⊥ AC, CF ⊥ AB. Dòng nào trong bài làm sau bị sai?'), ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], k, f(e), { v: V.apply(null, ['hh', 'A:75:-112:t,B:0:0:bl,C:150:0:br,E:103.6:-69.3:tr,F:46.4:-69.3:tl', 'ABC*;BE;CF', 'AB1,AC1', 'BEC=r;CFB=r'].map(f)) + khung(L.map(function (x, i) { return (i + 1) + '. ' + f(x); }).join('<br>')), k: z });
  }
  D.t15 = { 2: [b15_nhan, b15_noi, b15_xep, b15_tinh, b15_thang, b15_du, b15_canhThu], 3: [b15_xep3, b15_phanGiac, b15_duongCao, b15_cap, b15_anX, b15_loi, b15_xep3] };

  /* ---------- Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng ---------- */
  /* tam giác cân đỉnh A, góc ở đỉnh a độ, vừa khung */
  function tgCan(a, mr, mc) { var h = mc || 120, x = h * Math.tan(a / 2 * RAD), r = (mr || 200) / 2; if (x > r) { h *= r / x; x = r; } return { A: [x, -h], B: [0, 0], C: [2 * x, 0], w: 2 * x, h: h }; }
  function b16_goc() {
    var k = rnd(0, 1), a = rnd(15, 65) * 2, c = 90 - a / 2, T; if (a === 60) return b16_goc(); T = tgCan(a);
    return k ? buoch('Tam giác ABC cân tại A có góc A = ' + a + '°. Tính hai góc ở đáy.', ['Góc B + góc C = 180° − ' + a + '° = ' + dd(180 - a), 'Góc B = góc C = ' + (180 - a) + '° : 2 = ' + dd(c)], 'Tam giác cân có hai góc ở đáy bằng nhau: (180° − ' + a + '°) : 2 = ' + c + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br')]), 'ABC*', 'AB1,AC1', 'BAC=' + a + '°') })
      : buoch('Tam giác ABC cân tại A có góc B = ' + c + '°. Tính góc C và góc A.', ['Góc C = góc B = ' + dd(c), 'Góc A = 180° − 2 · ' + c + '° = ' + dd(a)], 'Hai góc ở đáy bằng nhau nên góc C = ' + c + '°. Góc A = 180° − ' + 2 * c + '° = ' + a + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br')]), 'ABC*', 'AB1,AC1', 'ABC=' + c + '°') });
  }
  function b16_haiTH() {
    var g = rnd(10, 43) * 2; if (g === 60) return b16_haiTH();
    return buoch('Một tam giác cân có một góc bằng ' + g + '°. Tính các góc còn lại (hai trường hợp).', ['Nếu góc ' + g + '° ở đỉnh thì mỗi góc ở đáy bằng ' + dd(90 - g / 2), 'Nếu góc ' + g + '° ở đáy thì góc đáy kia bằng ' + dd(g) + ', góc ở đỉnh bằng ' + dd(180 - 2 * g)], 'Đề chưa nói góc ' + g + '° ở đỉnh hay ở đáy nên phải xét cả hai. Ở đỉnh: (180° − ' + g + '°) : 2 = ' + (90 - g / 2) + '°. Ở đáy: 180° − 2 · ' + g + '° = ' + (180 - 2 * g) + '°.');
  }
  function b16_trungTruc() {
    var c = rnd(3, 9), m = c + rnd(1, 8), y = 92 * Math.sqrt(m * m - c * c) / m, x = 92 * c / m;
    return buoch('Đường thẳng d là đường trung trực của đoạn AB, cắt AB tại H. Điểm M nằm trên d, MA = ' + m + ' cm, AB = ' + 2 * c + ' cm. Tính:', ['MB = MA = ' + b(m) + ' cm', 'HA = HB = ' + 2 * c + ' : 2 = ' + b(c) + ' cm', 'Chu vi tam giác MAB: ' + m + ' + ' + m + ' + ' + 2 * c + ' = ' + b(2 * m + 2 * c) + ' cm'], 'Điểm nằm trên đường trung trực thì cách đều hai đầu đoạn thẳng nên MB = MA. Đường trung trực đi qua trung điểm H của AB. Chu vi: ' + (2 * m + 2 * c) + ' cm.', { v: V('hh', diem([['A', 0, 0, 'bl'], ['B', 2 * x, 0, 'br'], ['M', x, -y, 'r'], ['H', x, 0, 'br'], ['T', x, -y - 26, '0'], ['U', x, 30, '0']]), 'ABM*;UT:d', 'AH1,BH1', 'MHB=r') });
  }
  function b16_deu() {
    var a = rnd(2, 20) * 2;
    if (rnd(0, 1)) return buoch('Tam giác ABC đều có chu vi ' + 3 * a + ' cm. M là trung điểm của BC. Tính:', ['Mỗi cạnh dài ' + 3 * a + ' : 3 = ' + b(a) + ' cm ; BM = ' + b(a / 2) + ' cm', 'Góc ABC = ' + dd(60) + ' ; góc BAM = ' + dd(30), 'Góc AMB = 180° − 60° − 30° = ' + dd(90)], 'Tam giác đều có ba cạnh bằng nhau nên mỗi cạnh bằng chu vi chia 3. AM chia góc A thành hai góc 30°, góc AMB = 90° nên AM vuông góc với BC.', { v: V('hh', 'A:65:-112.6:t,B:0:0:bl,C:130:0:br,M:65:0:b', 'ABC*;AM', 'AB1,BC1,AC1', '') });
    return buoch('Tam giác ABC đều, cạnh ' + a + ' cm. M là trung điểm của BC. Tính:', ['Mỗi góc của tam giác đều bằng 180° : 3 = ' + dd(60), 'Chu vi: 3 · ' + a + ' = ' + b(3 * a) + ' cm ; BM = ' + b(a / 2) + ' cm', 'Góc BAM = 60° : 2 = ' + dd(30)], 'Tam giác đều có ba cạnh bằng nhau, ba góc cùng bằng 60°. ΔABM = ΔACM (c.c.c) nên AM chia góc A thành hai góc 30°.', { v: V('hh', 'A:65:-112.6:t,B:0:0:bl,C:130:0:br,M:65:0:b', 'ABC*;AM', 'AB1,BC1,AC1', '') });
  }
  function b16_du() {
    var k = rnd(0, 1), T = [['cân tại A', ['AB = AC', 'góc B = góc C', 'A nằm trên đường trung trực của BC', 'góc A = 50°, góc B = 65°'], ['góc A = góc B', 'AB = BC', 'góc A = 65°, góc B = 50°', 'B nằm trên đường trung trực của AC'], 'Cân tại A thì AB = AC, hai góc ở đáy là góc B và góc C phải bằng nhau.'], ['đều', ['AB = BC = CA', 'góc A = góc B = 60°', 'AB = AC và góc A = 60°', 'AB = AC và góc B = 60°'], ['AB = AC', 'góc A = 60°', 'góc A = 60°, góc B = 70°', 'góc B = góc C = 50°'], 'Tam giác có ba cạnh bằng nhau, hoặc tam giác cân có một góc 60° là tam giác đều.']][k], d = lay(T[1], 2), s = lay(T[2], 3);
    return nhieu('Điều kiện nào đủ để kết luận tam giác ABC ' + T[0] + '?', d.map(cl), s.map(cl), T[3]);
  }
  var b16_xep = cm([
    { q: 'Tam giác ABC có AB = AC. Chứng tỏ góc B = góc C.', d: ['Gọi M là trung điểm của BC', 'Xét ΔABM và ΔACM có AB = AC, BM = CM, AM chung', 'Nên ΔABM = ΔACM (c.c.c)', 'Vậy góc B = góc C'], e: 'Vẽ thêm trung điểm M để có hai tam giác bằng nhau. Đây là tính chất của tam giác cân.', v: ['hh', CAN, 'ABC*;AM-', 'AB1,AC1', ''] },
    { q: 'Tam giác ABC có góc B = góc C, AH ⊥ BC tại H. Chứng tỏ AB = AC.', d: ['ΔAHB và ΔAHC cùng vuông tại H, có góc B = góc C', 'Suy ra góc BAH = góc CAH (cùng phụ với hai góc bằng nhau)', 'Nên ΔAHB = ΔAHC (cạnh góc vuông AH – góc nhọn kề)', 'Vậy AB = AC'], e: 'Hai góc nhọn ở A bằng nhau và kề cạnh chung AH nên hai tam giác vuông bằng nhau.', v: ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,H:75:0:b', 'ABC*;AH', '', 'AHC=r;ABC=1;ACB=1'] },
    { q: 'M là một điểm nằm trên đường trung trực của đoạn AB, H là trung điểm của AB. Chứng tỏ MA = MB.', d: ['Xét ΔMHA vuông tại H và ΔMHB vuông tại H'], g: ['HA = HB (H là trung điểm của AB)', 'MH là cạnh chung'], c: ['Nên ΔMHA = ΔMHB (hai cạnh góc vuông)', 'Vậy MA = MB'], e: 'Đường trung trực vuông góc với AB tại trung điểm H nên có ngay hai tam giác vuông bằng nhau.', v: ['hh', 'M:75:-104:t,A:0:0:bl,B:150:0:br,H:75:0:b', 'ABM*;MH', 'AH1,BH1', 'MHB=r'] },
    { q: 'Tam giác ABC cân tại A, M là trung điểm của BC. Chứng tỏ AM là đường trung trực của BC.', g: ['AB = AC nên A nằm trên đường trung trực của BC', 'MB = MC nên M nằm trên đường trung trực của BC'], c: ['Hai điểm A và M cùng nằm trên đường trung trực của BC', 'Vậy AM là đường trung trực của BC'], e: 'Điểm cách đều hai đầu đoạn thẳng thì nằm trên đường trung trực của đoạn thẳng đó.', v: ['hh', CAN, 'ABC*;AM', 'AB1,AC1,BM2,CM2', ''] },
    { q: 'Tam giác ABC có AB = AC và góc A = 60°. Chứng tỏ tam giác ABC đều.', s: ['AB = AC nên góc B = góc C', 'góc B + góc C = 180° − 60° = 120°', 'Suy ra góc B = góc C = 60°', 'Ba góc bằng nhau nên tam giác ABC đều'], t: [[], [], [0, 1], [2]], e: 'Tam giác cân có một góc 60° là tam giác đều.', v: ['hh', 'A:65:-112.6:t,B:0:0:bl,C:130:0:br', 'ABC*', 'AB1,AC1', 'BAC=60°'] },
    { q: 'Tam giác ABC vuông tại A có góc B = 45°. Chứng tỏ tam giác ABC cân tại A.', d: ['góc B + góc C = 90° (tam giác vuông)', 'Suy ra góc C = 90° − 45° = 45°', 'Do đó góc B = góc C', 'Vậy tam giác ABC cân tại A'], e: 'Tam giác có hai góc bằng nhau là tam giác cân. Đây là tam giác vuông cân.', v: ['hh', 'A:80:-80:t,B:0:0:bl,C:160:0:br', 'ABC*', '', 'BAC=r;ABC=45°'] }]);
  function b16_mai() {
    var a = rnd(50, 66) * 2, c = 90 - a / 2, T = tgCan(a, 220, 90);
    return sod('Mái một ngôi nhà có dạng tam giác cân, góc ở đỉnh mái là ' + a + '°. Mỗi bên mái tạo với xà ngang một góc bao nhiêu độ?', c, '°', 'Hai góc ở đáy của tam giác cân bằng nhau: (180° − ' + a + '°) : 2 = ' + c + '°.', V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br')]), 'ABC*', 'AB1,AC1', 'BAC=' + a + '°;ABC=?'), { key: 'b16m' + a });
  }
  function b16_ngoai() {
    var a = rnd(5, 32) * 4, c = 90 - a / 2, T, k = kc; if (a === 60 || a < 28) return b16_ngoai(); T = tgCan(a, 130, 95); var l = Math.hypot(T.w / 2, T.h), D0 = [T.w + l, 0]; if (D0[0] > 300) return b16_ngoai();
    return buoch('Tam giác ABC cân tại A, góc A = ' + a + '°. Trên tia đối của tia CB lấy điểm D sao cho CD = CA. Tính góc ADB.', ['Góc ACB = (180° − ' + a + '°) : 2 = ' + dd(c), 'Tam giác CAD cân tại C nên góc CAD {=} góc CDA', 'Góc ADB = ' + c + '° : 2 = ' + dd(c / 2)], 'Góc ACB là góc ngoài tại C của tam giác CAD nên bằng góc CAD + góc CDA = 2 · góc ADB. Vậy góc ADB = ' + c + '° : 2 = ' + vn(c / 2) + '°.', { dau: '<=>', v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), pt('D', D0, 'br')]), 'ABC*;CD;AD', 'AB1,AC1,CD1', 'BAC=' + a + '°;ADB=?') });
  }
  function b16_chuVi() {
    var a = rnd(4, 12), c = a + rnd(2, 8), e = rnd(c - a + 2, a + c - 2), x = rnd(35, 70) / 100, w = 170, cC, C = [w, 0], A, k = w / e, D0; /* AB = a, AC = c, BC = e */
    A = [(a * a - c * c + e * e) / (2 * e) * k, 0]; A[1] = -Math.sqrt(Math.max(0, a * a * k * k - A[0] * A[0])); if (A[0] < 10 || A[0] > 80 || -A[1] < 85 || -A[1] > 170) return b16_chuVi(); D0 = [w / 2, A[1] * (w / 2) / (w - A[0])]; if (e <= 0 || D0[0] < A[0]) return b16_chuVi();
    return buoch('Tam giác ABC có AB = ' + a + ' cm, AC = ' + c + ' cm. Đường trung trực của BC cắt cạnh AC tại D. Tính chu vi tam giác ABD.', ['D nằm trên đường trung trực của BC nên DB {=} DC', 'AD + DB = AD + DC = AC = ' + b(c) + ' cm', 'Chu vi tam giác ABD: ' + a + ' + ' + c + ' = ' + b(a + c) + ' cm'], 'Đổi DB thành DC thì AD + DB đúng bằng cạnh AC. Chu vi tam giác ABD = AB + AC = ' + a + ' + ' + c + ' = ' + (a + c) + ' (cm).', { dau: '<=>', v: V('hh', diem([pt('A', A, 't'), ['B', 0, 0, 'bl'], ['C', w, 0, 'br'], pt('D', D0, 'tr'), ['M', w / 2, 0, '0'], ['T', w / 2, D0[1] - 34, '0'], ['U', w / 2, 30, '0']]), 'ABC*;BD;TU', 'BM1,CM1', 'DMC=r'), k: e });
  }
  function b16_chuoi() {
    var x = rnd(16, 24), l = 76, A = [0, 0], B0 = [l, 0], C, D0, E; C = huong(A, x, 2 * l * Math.cos(x * RAD)); D0 = [C[0] + l * Math.cos(2 * x * RAD), 0];
    return buoch('Trên hai cạnh Ax, Ay của góc A = ' + x + '° lấy các điểm sao cho AB = BC = CD. Tính các góc sau.', ['Tam giác ABC cân tại B nên góc BCA = ' + dd(x) + ', góc ngoài CBD = ' + dd(2 * x), 'Tam giác BCD cân tại C nên góc CDB = ' + dd(2 * x), 'Góc DCy = góc A + góc ADC = ' + dd(3 * x)], 'Dùng góc ngoài của tam giác nhiều lần: góc CBD = ' + x + '° + ' + x + '° = ' + 2 * x + '°. Góc CDB = góc CBD = ' + 2 * x + '°. Góc DCy là góc ngoài của tam giác ACD: ' + x + '° + ' + 2 * x + '° = ' + 3 * x + '°.', { v: V('hh', diem([['A', 0, 0, 'l'], pt('B', B0, 'b'), pt('C', C, 't'), pt('D', D0, 'b'), ['X', D0[0] + 46, 0, '0'], pt('Y', huong(A, x, 2 * l * Math.cos(x * RAD) + 78), '0')]), 'AX>:x;AY>:y;BC;CD', 'AB1,BC1,CD1', 'BAC=' + x + '°') });
  }
  function b16_deuNgoai() {
    var a = rnd(16, 50) * 2, d = 180 - a - 60, l = 100; if (a === 60 || d / 2 < 10) return b16_deuNgoai(); var A = [0, 0], B0 = huong(A, 180 + 0 + 60, l), C = huong(A, 240 + a, l), D0 = huong(A, 180, l);
    return buoch('Tam giác ABC cân tại A có góc BAC = ' + a + '°. Vẽ tam giác đều ABD nằm ngoài tam giác ABC. Tính:', ['Góc DAC = ' + a + '° + 60° = ' + dd(a + 60), 'AD = AB = AC nên tam giác ADC cân tại A, góc ADC = (180° − ' + (a + 60) + '°) : 2 = ' + dd(d / 2), 'Góc BDC = 60° − ' + d / 2 + '° = ' + dd(60 - d / 2)], 'Tam giác đều cho góc 60° và AD = AB. Vì AB = AC nên tam giác ADC cân tại A. Góc ADC = ' + d / 2 + '°, góc BDC = góc ADB − góc ADC = 60° − ' + d / 2 + '° = ' + (60 - d / 2) + '°.', { v: V('hh', diem([['A', 0, 0, 't'], pt('B', B0, 'b'), pt('C', C, 'br'), pt('D', D0, 'l')]), 'ABC*;ABD*;DC-', 'AB1,AC1,AD1,BD1', 'BAC=' + a + '°') });
  }
  var b16_xep3 = cm([
    { q: 'Tam giác ABC cân tại A. Đường thẳng song song với BC cắt AB tại D, cắt AC tại E. Chứng tỏ tam giác ADE cân.', g: ['DE // BC nên góc ADE = góc B', 'DE // BC nên góc AED = góc C', 'Tam giác ABC cân tại A nên góc B = góc C'], c: ['Suy ra góc ADE = góc AED', 'Vậy tam giác ADE cân tại A'], e: 'Muốn chứng tỏ tam giác cân, chỉ ra hai góc bằng nhau. Góc đồng vị giúp chuyển từ góc B, góc C lên góc ở D và E.', v: ['hh', 'A:80:-120:t,B:0:0:bl,C:160:0:br,D:32:-48:l,E:128:-48:r', 'ABC*;DE', 'AB1,AC1', ''] },
    { q: 'Cho OA = OB và MA = MB. Chứng tỏ OM là đường trung trực của AB.', g: ['OA = OB nên O nằm trên đường trung trực của AB', 'MA = MB nên M nằm trên đường trung trực của AB', 'Đoạn AB chỉ có một đường trung trực'], c: ['Vậy OM là đường trung trực của AB'], e: 'Điểm cách đều hai đầu đoạn thẳng thì nằm trên đường trung trực. Hai điểm O, M cùng nằm trên đường trung trực thì đường thẳng OM chính là đường trung trực.', v: ['hh', 'O:0:0:l,A:80:-52:t,B:80:52:b,M:172:0:r', 'OA;OB;MA;MB;AB;OM', 'OA1,OB1,AM2,BM2', ''] },
    { q: 'Tam giác ABC cân tại A, trên cạnh BC lấy D và E sao cho BD = CE. Chứng tỏ tam giác ADE cân.', d: ['Xét ΔABD và ΔACE'], g: ['AB = AC (tam giác ABC cân tại A)', 'góc B = góc C (tam giác ABC cân tại A)', 'BD = CE (giả thiết)'], c: ['Nên ΔABD = ΔACE (c.g.c)', 'Suy ra AD = AE, tam giác ADE cân tại A'], e: 'Từ hai tam giác bằng nhau suy ra hai cạnh AD, AE bằng nhau.', v: ['hh', 'A:90:-108:t,B:0:0:bl,C:180:0:br,D:52:0:b,E:128:0:b', 'ABC*;AD;AE', 'AB1,AC1,BD2,CE2', 'ABC=1;ACB=1'] },
    { q: 'Tia phân giác của góc B trong tam giác ABC cắt AC tại D. Đường thẳng qua D song song với BC cắt AB tại E. Chứng tỏ tam giác EBD cân.', s: ['BD là tia phân giác nên góc EBD = góc DBC', 'DE // BC nên góc EDB = góc DBC (so le trong)', 'Suy ra góc EBD = góc EDB', 'Vậy tam giác EBD cân tại E'], t: [[], [], [0, 1], [2]], e: 'Hai góc cùng bằng góc DBC nên bằng nhau, tam giác có hai góc bằng nhau là tam giác cân.', v: ['hh', 'A:60:-120:t,B:0:0:bl,C:180:0:br,D:111.3:-68.7:tr,E:34.4:-68.7:l', 'ABC*;BD;DE', '', 'EBD=1;DBC=1'] },
    { q: 'Tam giác ABC cân tại A, hai đường cao BE và CF cắt nhau tại H. Chứng tỏ tam giác HBC cân.', d: ['ΔBEC = ΔCFB (cạnh huyền BC chung, góc C = góc B)', 'Suy ra góc EBC = góc FCB', 'Hai góc ở đáy của tam giác HBC bằng nhau', 'Vậy tam giác HBC cân tại H'], e: 'Muốn chứng tỏ tam giác HBC cân tại H thì chỉ ra góc HBC = góc HCB.', v: ['hh', 'A:85:-130:t,B:0:0:bl,C:170:0:br,E:119.1:-77.9:tr,F:50.9:-77.9:tl,H:85:-55.6:b', 'ABC*;BE;CF', 'AB1,AC1', 'BEC=r;CFB=r'] },
    { q: 'M nằm trên tia phân giác của góc xOy. Kẻ MA ⊥ Ox, MB ⊥ Oy. Chứng tỏ OM là đường trung trực của AB.', s: ['ΔOAM = ΔOBM (cạnh huyền – góc nhọn)', 'OA = OB nên O nằm trên đường trung trực của AB', 'MA = MB nên M nằm trên đường trung trực của AB', 'Vậy OM là đường trung trực của AB'], t: [[], [0], [0], [1, 2]], e: 'Hai tam giác vuông bằng nhau cho hai cặp cạnh bằng nhau: OA = OB và MA = MB.', v: ['hh', 'O:0:0:l,X:150:-78:0,Y:150:78:0,M:128:0:r.,A:100.7:-52.4:t,B:100.7:52.4:b', 'OX>:x;OY>:y;OM;MA;MB;AB-', '', 'OAM=r;OBM=r;AOM=1;BOM=1'] }]);
  function b16_anX() {
    var x = rnd(8, 25), p = rnd(3, 5), q = rnd(1, p - 1), c = rnd(1, 9) * pick([5, 2]), d = (p - q) * x - c, g = p * x - c; if (g < 20 || g > 80 || d < 3 || d > 70) return b16_anX();
    return buoch('Tam giác ABC cân tại A có góc B = (' + p + 'x − ' + c + ')°, góc C = (' + (q === 1 ? '' : q) + 'x + ' + d + ')°. Tìm x và các góc của tam giác.', ['Góc B = góc C nên x = ' + b(x), 'Góc B = góc C = ' + dd(g), 'Góc A = 180° − 2 · ' + g + '° = ' + dd(180 - 2 * g)], p + 'x − ' + c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d + ' nên ' + (p - q === 1 ? '' : (p - q) + 'x = ' + (c + d) + ', ') + 'x = ' + x + '. Góc B = ' + p + ' · ' + x + ' − ' + c + ' = ' + g + '°. Góc A = 180° − ' + 2 * g + '° = ' + (180 - 2 * g) + '°.');
  }
  function b16_haiTT() {
    var B0 = rnd(20, 38), C0 = rnd(20, 38), A0 = 180 - B0 - C0, l = rnd(8, 24), T, D0, E; if (B0 === C0) return b16_haiTT(); T = tamGiac(A0, B0, 260, 140);
    D0 = [kc(T.A, T.B) / 2 / Math.cos(B0 * RAD), 0]; E = [T.w - kc(T.A, T.C) / 2 / Math.cos(C0 * RAD), 0]; if (E[0] - D0[0] < 26) return b16_haiTT();
    return buoch('Tam giác ABC có góc A = ' + A0 + '°, góc B = ' + B0 + '°, BC = ' + l + ' cm. Đường trung trực của AB cắt BC tại D, đường trung trực của AC cắt BC tại E. Tính:', ['DA = DB, EA = EC nên chu vi tam giác ADE bằng BC = ' + b(l) + ' cm', 'Góc BAD = góc B = ' + dd(B0) + ' ; góc CAE = góc C = ' + dd(C0), 'Góc DAE = ' + A0 + '° − ' + B0 + '° − ' + C0 + '° = ' + dd(A0 - B0 - C0)], 'Các tam giác DAB và EAC cân. Chu vi tam giác ADE = AD + DE + EA = BD + DE + EC = BC = ' + l + ' cm. Góc DAE là phần còn lại của góc A: ' + (A0 - B0 - C0) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', D0, 'b'), pt('E', E, 'b')]), 'ABC*;AD;AE', 'AD1,BD1,AE2,CE2', '') });
  }
  D.t16 = { 2: [b16_goc, b16_haiTH, b16_trungTruc, b16_deu, b16_du, b16_xep, b16_mai], 3: [b16_ngoai, b16_chuVi, b16_chuoi, b16_deuNgoai, b16_xep3, b16_anX, b16_haiTT] };

  /* ===== DỮ LIỆU ===== */
  /* bảng số liệu: hàng đầu là tên cột; ô '?' được tô đậm */
  function bangSL(R, cot) { return '<div style="overflow-x:auto"><table style="border-collapse:collapse;margin:4px auto;font-size:.95em">' + R.map(function (r, i) { return '<tr>' + r.map(function (c, j) { return '<td style="border:2px solid #8a90b8;padding:5px 10px;text-align:center' + (i === 0 || (cot && j === 0) ? ';background:#e7f0ff;font-weight:800' : '') + (c === '?' ? ';color:#c2410c;font-weight:800' : '') + '">' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div>'; }

  /* ---------- Bài 17. Thu thập và phân loại dữ liệu ---------- */
  var DL17 = [['Cân nặng (kg) của mỗi bạn', 0], ['Số anh chị em ruột', 0], ['Nhiệt độ lúc 6 giờ sáng', 0], ['Điểm kiểm tra môn Toán', 0], ['Thời gian tự học mỗi ngày', 0], ['Số sách đã đọc trong tháng', 0], ['Xếp loại: tốt, khá, đạt, chưa đạt', 1], ['Mức độ: rất thích, thích, không thích', 1], ['Huy chương: vàng, bạc, đồng', 1], ['Cỡ áo: S, M, L, XL', 1], ['Màu sắc yêu thích', 2], ['Tên môn thể thao yêu thích', 2], ['Nơi sinh của mỗi bạn', 2], ['Phương tiện đến trường', 2], ['Tên món ăn sáng', 2]];
  function b17_phanLoai() {
    var L = []; [0, 1, 2].forEach(function (k) { L = L.concat(lay(DL17.filter(function (x) { return x[1] === k; }), 2)); });
    return nhom('Xếp mỗi dữ liệu vào loại đúng:', ['Là số', 'Không là số, sắp thứ tự được', 'Không là số, không sắp thứ tự'], L.map(function (x) { return x.slice(); }), 'Dữ liệu là số thì đo được hoặc đếm được. Xếp loại, mức độ, cỡ áo không phải là số nhưng xếp được từ thấp đến cao. Màu sắc, tên gọi, nơi chốn thì không có thứ tự.');
  }
  function b17_daiDien() {
    var T = pick([
      ['thời gian tự học ở nhà của học sinh một trường THCS', ['Chọn ngẫu nhiên 10 bạn ở mỗi lớp để hỏi', 'Bốc thăm 80 bạn trong danh sách toàn trường'], ['Hỏi tất cả các bạn trong đội tuyển học sinh giỏi', 'Chọn ngẫu nhiên 40 bạn lớp 9 để hỏi', 'Hỏi nhóm bạn thân của mình']],
      ['môn thể thao được học sinh trường yêu thích nhất', ['Chọn ngẫu nhiên 5 bạn nam, 5 bạn nữ ở mỗi lớp', 'Phát phiếu hỏi cho tất cả học sinh của trường'], ['Hỏi các bạn đang đá bóng ở sân trường', 'Phát phiếu hỏi cho tất cả các bạn nữ', 'Chọn ngẫu nhiên 20 bạn ở câu lạc bộ cầu lông']],
      ['mức độ hài lòng của khách với một quán ăn', ['Mời ngẫu nhiên khách ở các buổi trong tuần trả lời', 'Phát phiếu cho mọi khách đến ăn trong một tháng'], ['Mời tất cả người nhà của chủ quán trả lời', 'Phát phiếu cho khách ăn lúc 7 giờ tối thứ Bảy', 'Chọn ngẫu nhiên trong số khách hay khen quán']],
      ['số giờ ngủ mỗi đêm của học sinh khối 7', ['Bốc thăm 8 bạn ở mỗi lớp khối 7 để hỏi', 'Phát phiếu cho tất cả học sinh khối 7'], ['Bốc thăm 20 bạn trong số các bạn hay đi học muộn', 'Phát phiếu cho tất cả các bạn ở khu nội trú', 'Hỏi các bạn cùng tổ']],
      ['chất lượng bóng đèn của một nhà máy', ['Mỗi ngày lấy ngẫu nhiên vài bóng đèn để thử', 'Lấy ngẫu nhiên bóng đèn ở mọi dây chuyền để thử'], ['Lấy các bóng đèn bày ở phòng khách để thử', 'Lấy ngẫu nhiên bóng đèn do người thợ giỏi nhất làm', 'Thử tất cả bóng đèn làm trong ngày khai trương']],
      ['chiều cao trung bình của học sinh khối 7', ['Đo tất cả học sinh khối 7', 'Chọn ngẫu nhiên 10 bạn ở mỗi lớp khối 7 để đo'], ['Đo tất cả các bạn trong đội bóng rổ', 'Đo các bạn ngồi bàn đầu của mỗi lớp', 'Chọn ngẫu nhiên 10 bạn nam ở mỗi lớp khối 7 để đo']],
      ['ý kiến của người dân một khu phố về việc trồng thêm cây', ['Phát phiếu cho mọi gia đình trong khu phố', 'Chọn ngẫu nhiên một số nhà ở mỗi ngõ để hỏi'], ['Hỏi tất cả những nhà bán cây cảnh', 'Chọn ngẫu nhiên người đang tập thể dục ở công viên để hỏi', 'Phát phiếu cho mọi nhà ở mặt đường']],
      ['món ăn trưa học sinh bán trú thích nhất', ['Phát phiếu cho mọi học sinh ăn bán trú', 'Chọn ngẫu nhiên 3 bạn ở mỗi bàn ăn để hỏi'], ['Hỏi 10 bạn ăn xong sớm nhất', 'Phát phiếu cho mọi học sinh lớp 6', 'Hỏi các bạn đang xếp hàng lấy món gà rán']],
      ['thời gian xem điện thoại mỗi ngày của học sinh toàn trường', ['Bốc thăm 100 bạn trong danh sách toàn trường', 'Chọn ngẫu nhiên 6 bạn ở mỗi lớp để hỏi'], ['Phát phiếu cho cả câu lạc bộ trò chơi điện tử', 'Bốc thăm 30 bạn không có điện thoại để hỏi', 'Hỏi bạn học giỏi nhất ở mỗi lớp']]]);
    return nhieu('Muốn tìm hiểu ' + T[0] + ', cách thu thập nào cho dữ liệu có tính đại diện?', T[1], T[2], 'Dữ liệu có tính đại diện khi mọi nhóm đều có cơ hội được chọn như nhau. Chỉ hỏi một nhóm riêng thì kết quả bị lệch về nhóm đó.');
  }
  function b17_khongHopLi() {
    var T = pick([['Chiều cao (cm) của sáu bạn lớp 7', 138, 165, function (x) { return pick([x * 10, r2(x / 100)]); }, 'cm', 'học sinh lớp 7 thường cao từ khoảng 135 cm đến 175 cm'], ['Cân nặng (kg) của sáu bạn lớp 7', 32, 58, function (x) { return pick([x * 10, r2(x / 10)]); }, 'kg', 'học sinh lớp 7 thường nặng từ khoảng 30 kg đến 65 kg'], ['Nhiệt độ (°C) lúc 12 giờ trưa sáu ngày hè ở Hà Nội', 29, 39, function (x) { return pick([x * 10, -x]); }, '°C', 'trưa hè ở Hà Nội thường từ khoảng 28 °C đến 40 °C']]), L = lay(Array.from({ length: T[2] - T[1] + 1 }, function (_, i) { return T[1] + i; }), 6), k = rnd(0, 5), y = T[3](L[k]); L[k] = y;
    return so(T[0] + ' được ghi lại như sau: <b>' + L.map(vn).join('; ') + '</b>. Giá trị nào không hợp lí?', y, T[4], 'Bình thường ' + T[5] + '. Giá trị ' + vn(y) + ' nằm ngoài khoảng đó, có thể do ghi nhầm.', '', { key: 'b17k' + L.join(), comma: 1 });
  }
  function b17_dem() {
    var M = lay(['Bóng đá', 'Cầu lông', 'Bơi', 'Cờ vua', 'Đá cầu'], 3), T = M.map(function (x) { return x.split(' ').map(function (y) { return y[0].toUpperCase(); }).join(''); }), n, L; if (new Set(T).size < 3) return b17_dem(); n = [rnd(3, 7), rnd(3, 7), rnd(2, 6)]; if (n[0] === n[1] || n[1] === n[2] || n[0] === n[2]) return b17_dem(); L = []; n.forEach(function (x, i) { for (var j = 0; j < x; j++) L.push(T[i]); });
    return buoch('Hỏi môn thể thao yêu thích của một số bạn, kết quả ghi tắt như sau (' + M.map(function (x, i) { return T[i] + ': ' + x; }).join('; ') + '). Lập bảng thống kê:', [M[0] + ': ' + b(n[0]) + ' bạn ; ' + M[1] + ': ' + b(n[1]) + ' bạn ; ' + M[2] + ': ' + b(n[2]) + ' bạn', 'Số bạn được hỏi: ' + b(n[0] + n[1] + n[2]), 'Môn nhiều bạn thích nhất hơn môn ít nhất ' + b(Math.max.apply(null, n) - Math.min.apply(null, n)) + ' bạn'], 'Đếm từng loại, đếm đến đâu gạch đến đó. Cộng ba số lại phải bằng số chữ có trong bảng: ' + n.join(' + ') + ' = ' + (n[0] + n[1] + n[2]) + '.', { v: khung(shuffle(L).join(' &nbsp; ')) });
  }
  function b17_cach() {
    var K = [['Hỏi trực tiếp hoặc phát phiếu', ['Số người trong gia đình các bạn cùng lớp', 'Thời gian tự học mỗi tối của các bạn', 'Môn học các bạn thích nhất', 'Mức độ hài lòng của khách với quán ăn', 'Số giờ ngủ mỗi đêm của các bạn']], ['Làm thí nghiệm, theo dõi và ghi chép', ['Thời gian hạt đậu nảy mầm', 'Nhiệt độ của cốc nước nóng sau mỗi 5 phút', 'Số lần xuất hiện mặt 6 chấm khi gieo xúc xắc 60 lần', 'Chiều cao cây đậu sau mỗi tuần tưới nước', 'Thời gian viên đá tan hết trong cốc nước']], ['Đứng quan sát và đếm', ['Số xe đi qua cổng trường từ 7 giờ đến 8 giờ', 'Số bạn đi học muộn trong buổi sáng thứ Hai', 'Số khách vào cửa hàng trong một giờ', 'Số lần ném trúng rổ của mỗi bạn trong trận đấu', 'Các loài chim đậu ở vườn trường']], ['Tra cứu trên trang của cơ quan có uy tín', ['Dân số các tỉnh, thành phố nước ta', 'Diện tích các nước Đông Nam Á', 'Nhiệt độ trung bình của Hà Nội 10 năm qua', 'Sản lượng lúa của nước ta mỗi năm', 'Chiều dài các con sông lớn']]], P = shuffle(K.map(function (x) { return [pick(x[1]), x[0]]; }));
    return noi('Nối dữ liệu cần thu thập với cách thu thập phù hợp nhất:', P, 'Điều gì phải hỏi người khác mới biết thì phỏng vấn hoặc phát phiếu; điều gì tự nhìn thấy thì quan sát; điều gì cần tạo ra để theo dõi thì làm thí nghiệm; số liệu lớn đã có người công bố thì tra cứu.');
  }
  function b17_bang() {
    var n = [rnd(4, 14), rnd(4, 14), rnd(4, 14), rnd(3, 9)], T = n[0] + n[1] + n[2] + n[3], k = rnd(0, 3), L = n.map(String), C = ['Đi bộ', 'Xe đạp', 'Xe buýt', 'Bố mẹ đưa']; L[k] = '?';
    return buoch('Bảng sau cho biết cách đến trường của ' + T + ' bạn lớp 7A. Tìm số còn thiếu rồi trả lời:', ['Số bạn “' + C[k].toLowerCase() + '”: ' + T + ' − ' + (T - n[k]) + ' = ' + b(n[k]), 'Số bạn tự đi (đi bộ và xe đạp): ' + b(n[0] + n[1])], 'Cộng ba số đã biết được ' + (T - n[k]) + ', lấy tổng ' + T + ' trừ đi: ' + n[k] + ' bạn. Tự đi gồm đi bộ và xe đạp: ' + n[0] + ' + ' + n[1] + ' = ' + (n[0] + n[1]) + ' (bạn).', { v: bangSL([['Cách đi'].concat(C), ['Số bạn'].concat(L)], 1) });
  }
  function b17_dungSai() {
    var D1 = ['Số liệu là dữ liệu dạng số', 'Dữ liệu không là số có thể sắp được thứ tự hoặc không', 'Có thể thu thập dữ liệu bằng quan sát, phỏng vấn, làm thí nghiệm', 'Mẫu điều tra nên có đủ các nhóm đối tượng cần tìm hiểu'], S1 = [['Mọi dữ liệu đều là số', 'màu sắc, tên gọi không phải là số'], ['Hỏi càng ít người thì kết quả càng đáng tin', 'hỏi ít người thì dễ bị lệch'], ['Cỡ áo S, M, L là số liệu', 'đó là dữ liệu không phải số, nhưng sắp thứ tự được'], ['Chỉ hỏi bạn thân cũng biết được ý kiến cả trường', 'nhóm bạn thân không đại diện cho cả trường']], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b17_uocLuong() {
    var m = pick([40, 50, 80, 100]), p = pick([10, 15, 20, 25, 30, 35, 40, 45, 60]), a = m * p / 100, N1 = pick([400, 600, 800, 1000, 1200]); if (!Number.isInteger(a)) return b17_uocLuong();
    return buoch('Hỏi ngẫu nhiên ' + m + ' học sinh của một trường, có ' + a + ' bạn thích đọc sách khoa học. Trường có ' + vn(N1) + ' học sinh. Ước lượng số bạn thích đọc sách khoa học của cả trường:', ['Tỉ lệ trong nhóm được hỏi: ' + a + ' : ' + m + ' · 100% = ' + b(p) + '%', 'Cả trường có khoảng: ' + vn(N1) + ' · ' + p + '% = ' + b(N1 * p / 100) + ' bạn'], 'Nhóm được chọn ngẫu nhiên thì đại diện được cho cả trường, nên lấy tỉ lệ của nhóm nhân với số học sinh cả trường: ' + vn(N1) + ' · ' + p + ' : 100 = ' + vn(N1 * p / 100) + ' (bạn). Đây chỉ là con số ước lượng.');
  }
  function b17_trungBinh() {
    var n = rnd(4, 6), L = [], t = 0, i, m, x; for (i = 0; i < n - 1; i++) { x = rnd(5, 10); L.push(x); t += x; } m = rnd(6, 9); x = m * n - t; if (x < 4 || x > 10 || L.every(function (y) { return y === L[0]; })) return b17_trungBinh();
    return buoch(pick(NAMES) + ' có ' + n + ' bài kiểm tra, điểm ' + (n - 1) + ' bài đầu là ' + L.join('; ') + '. Điểm trung bình cả ' + n + ' bài là ' + m + '. Tìm điểm bài còn lại:', ['Tổng điểm ' + n + ' bài: ' + m + ' · ' + n + ' = ' + b(m * n), 'Tổng điểm ' + (n - 1) + ' bài đầu: ' + b(t), 'Điểm bài còn lại: ' + b(x)], 'Lấy trung bình nhân với số bài để có tổng điểm: ' + m * n + '. Trừ đi tổng các bài đã biết: ' + m * n + ' − ' + t + ' = ' + x + ' (điểm).');
  }
  function b17_viSao() {
    var DD = 'Muốn kết luận đúng thì người được hỏi phải đại diện cho cả nhóm cần tìm hiểu.', T = pick([
      ['Trên một trang mạng về bóng đá, 95% người trả lời nói môn thể thao họ thích nhất là bóng đá. Bạn An kết luận: 95% người Việt Nam thích bóng đá nhất.', 'Người vào trang này phần lớn vốn đã thích bóng đá', ['Câu trả lời là tên môn thể thao nên không phải dữ liệu', 'Hỏi về sở thích thì không được dùng tỉ lệ phần trăm', 'Đáng lẽ phải hỏi mỗi người chơi bóng đá vào giờ nào'], DD],
      ['Bạn Bình hỏi 3 bạn cùng bàn, cả 3 bạn đều đi ngủ trước 22 giờ. Bình kết luận: cả lớp đều ngủ trước 22 giờ.', 'Số bạn được hỏi quá ít so với cả lớp', ['Ba bạn trả lời giống nhau nên phải bỏ đi', 'Đáng lẽ phải hỏi giờ thức dậy của ba bạn', 'Giờ đi ngủ không phải là số liệu'], DD],
      ['Muốn biết học sinh toàn trường có thích đọc sách không, bạn Chi chỉ hỏi những bạn đang ngồi trong thư viện.', 'Các bạn ở thư viện thường vốn đã thích đọc sách', ['Câu trả lời “có” hoặc “không” thì không phải dữ liệu', 'Đáng lẽ phải hỏi tên quyển sách các bạn đang đọc', 'Thích hay không thích thì không thể đem ra đếm'], DD],
      ['Một cửa hàng chỉ hỏi khách mua hàng lần thứ ba trở lên xem có hài lòng không, rồi ghi: 98% khách hài lòng.', 'Khách không hài lòng thường không quay lại nên không được hỏi', ['Hài lòng là cảm xúc nên không thể thu thập dữ liệu', 'Tỉ lệ 98% quá gần 100% nên chắc chắn đã ghi nhầm', 'Đáng lẽ chỉ hỏi những khách mua hàng nhiều tiền nhất'], DD],
      ['Bạn Dũng đo chiều cao của 5 bạn trong đội bóng rổ rồi kết luận: học sinh khối 7 cao trung bình 1,68 m.', 'Các bạn đội bóng rổ thường cao hơn các bạn khác', ['Chiều cao đo bằng mét thì không tính trung bình được', 'Đáng lẽ phải đo thêm cân nặng của năm bạn đó', 'Năm bạn cao khác nhau nên số liệu không dùng được'], DD],
      ['Phiếu hỏi ghi: “Bạn có đồng ý rằng áo đồng phục mới rất đẹp không?”. Kết quả có 90% bạn trả lời đồng ý.', 'Câu hỏi đã gợi sẵn câu trả lời cho người đọc', ['Còn 10% bạn không đồng ý nên kết quả là sai', 'Câu trả lời “đồng ý” không phải là số nên phải bỏ đi', 'Đáng lẽ phải hỏi giá tiền của áo đồng phục'], 'Câu hỏi nên để người trả lời tự nói ý của mình, chẳng hạn: “Bạn thấy áo đồng phục mới thế nào?”.'],
      ['Bạn Giang đếm xe qua cổng trường lúc 10 giờ đêm rồi kết luận: đường trước cổng trường lúc nào cũng vắng.', 'Chỉ đếm vào lúc rất ít người đi lại', ['Đếm bằng mắt thì không phải thu thập dữ liệu', 'Đáng lẽ phải hỏi từng người lái xe đi đâu', 'Đáng lẽ phải ghi cả màu của từng chiếc xe'], 'Muốn nói “lúc nào cũng vắng” thì phải đếm ở nhiều giờ khác nhau, có cả giờ đi học và giờ tan trường.'],
      ['Bạn Huy tung đồng xu 2 lần, cả hai lần đều được mặt ngửa. Huy kết luận: đồng xu này luôn ra mặt ngửa.', 'Số lần thử quá ít để rút ra kết luận', ['Lần thứ ba chắc chắn sẽ ra mặt sấp', 'Kết quả “mặt ngửa” là chữ nên không phải dữ liệu', 'Đáng lẽ phải tung hai đồng xu khác nhau'], 'Muốn kết luận về đồng xu thì phải tung rất nhiều lần rồi mới so số lần ra mỗi mặt.'],
      ['Một lớp có 20 nam, 20 nữ. Bạn Lan chỉ hỏi các bạn nam rồi kết luận: cả lớp thích bóng đá nhất.', 'Một nửa lớp là các bạn nữ chưa được hỏi', ['Đáng lẽ phải hỏi mỗi bạn nam hai lần', 'Hỏi 20 bạn là quá nhiều cho một lớp', 'Tên môn thể thao không phải là số nên không đếm được'], DD]]);
    return chon(T[0] + '<br>Vì sao cách làm này chưa đáng tin?', T[1], T[2], T[1] + '. ' + T[3], { l: 'list' });
  }
  function b17_nhom() {
    var L = [], c = [0, 0, 0], i, x, a = pick([[35, 5, 'kg', 'Cân nặng'], [140, 10, 'cm', 'Chiều cao']]); for (i = 0; i < 15; i++) { x = rnd(a[0], a[0] + 3 * a[1] - 1); L.push(x); c[Math.floor((x - a[0]) / a[1])]++; } if (Math.min.apply(null, c) < 3) return b17_nhom();
    return buoch(a[3] + ' (' + a[2] + ') của 15 bạn được ghi lại. Đếm số bạn trong mỗi nhóm:', [0, 1, 2].map(function (k) { return 'Từ ' + (a[0] + k * a[1]) + ' đến ' + (a[0] + k * a[1] + a[1] - 1) + ' ' + a[2] + ': ' + b(c[k]) + ' bạn'; }), 'Đọc lần lượt từng số và gạch vào nhóm của nó. Kiểm tra lại: ' + c.join(' + ') + ' = 15.', { v: khung(L.join(' ; ')) });
  }
  function b17_quyTrinh() {
    var T = pick([['số giờ ngủ mỗi đêm của học sinh khối 7', 'giờ ngủ'], ['lượng nước uống mỗi ngày của học sinh khối 7', 'lượng nước uống'], ['loại sách học sinh khối 7 hay đọc', 'loại sách hay đọc'], ['cách đến trường của học sinh trong trường', 'cách đến trường'], ['thời gian chơi thể thao mỗi tuần của các bạn', 'thời gian chơi thể thao'], ['món ăn sáng các bạn trong trường thích nhất', 'món ăn sáng']]), Z = rnd(0, 2);
    if (!Z) return xep('Bạn Mai muốn biết hạt đậu nảy mầm nhanh hơn ở chỗ ấm hay chỗ lạnh. Xếp các bước theo thứ tự hợp lí:', ['Nêu câu hỏi: hạt ở chỗ ấm hay chỗ lạnh nảy mầm nhanh hơn?', 'Gieo hai chậu, mỗi chậu 20 hạt như nhau', 'Đặt một chậu ở chỗ ấm, một chậu ở chỗ lạnh', 'Mỗi ngày đếm số hạt đã nảy mầm và ghi lại', 'So sánh hai bảng số liệu rồi rút ra kết luận'], 'Có câu hỏi mới biết cần làm thí nghiệm gì. Chuẩn bị hai chậu giống nhau, chỉ khác chỗ đặt, rồi theo dõi, ghi số liệu và kết luận.', { finish: function (a) { return a.join('; '); } });
    if (Z === 1) return xepCM('Cô giáo muốn biết ' + T[0] + ' bằng cách hỏi một nhóm bạn.', ['Viết câu hỏi ngắn, dễ hiểu về ' + T[1], 'Bốc thăm để chọn các bạn sẽ hỏi', 'Hỏi từng bạn và ghi lại câu trả lời', 'Đếm số bạn của mỗi câu trả lời, lập thành bảng', 'Dựa vào bảng để rút ra nhận xét'], [[], [], [0, 1], [2], [3]], 'Chuẩn bị câu hỏi và chọn người trước, rồi mới hỏi. Có câu trả lời mới đếm và lập bảng được, có bảng mới nhận xét được.');
    return xep('Nhóm bạn muốn tìm hiểu ' + T[0] + '. Xếp các bước theo thứ tự hợp lí:', ['Nêu câu hỏi: cần tìm hiểu điều gì?', 'Chọn người được hỏi sao cho có tính đại diện', 'Phát phiếu hỏi về ' + T[1], 'Lập bảng thống kê từ các phiếu', 'Vẽ biểu đồ từ bảng rồi rút ra kết luận'], 'Phải biết cần tìm hiểu điều gì mới chọn được người để hỏi. Có phiếu rồi mới lập được bảng, có bảng rồi mới vẽ được biểu đồ và kết luận.', { finish: function (a) { return a.join('; '); } });
  }
  function b17_haiLoi() {
    var L = lay(Array.from({ length: 28 }, function (_, i) { return 138 + i; }), 4), x = rnd(140, 160), y = rnd(140, 160); if (x === y) return b17_haiLoi();
    var S1 = [vn(x * 10), vn(x / 100)], k = rnd(0, 1); if (k) S1 = [vn(-y), vn(x / 100)];
    return nhieu('Bảng ghi chiều cao (cm) của các bạn lớp 7 có hai giá trị không hợp lí. Đó là những giá trị nào?', S1, L.map(vn), 'Học sinh lớp 7 thường cao từ khoảng 135 cm đến 175 cm. ' + (k ? 'Chiều cao không thể là số âm, còn ' + vn(x / 100) + ' là ghi theo mét chứ không theo xăng-ti-mét.' : 'Số ' + vn(x * 10) + ' quá lớn, có thể ghi thừa một chữ số; còn ' + vn(x / 100) + ' là ghi theo mét chứ không theo xăng-ti-mét.'));
  }
  D.t17 = { 2: [b17_phanLoai, b17_daiDien, b17_khongHopLi, b17_dem, b17_cach, b17_bang, b17_dungSai], 3: [b17_uocLuong, b17_trungBinh, b17_viSao, b17_nhom, b17_quyTrinh, b17_haiLoi, b17_dem] };

  /* ---------- Bài 18. Biểu đồ hình quạt tròn ---------- */
  var CD18 = [['môn thể thao yêu thích', ['Bóng đá', 'Bơi', 'Cầu lông', 'Cờ vua'], 'học sinh'], ['loại sách được mượn ở thư viện', ['Truyện', 'Khoa học', 'Lịch sử', 'Sách khác'], 'cuốn'], ['trái cây bán được trong ngày', ['Cam', 'Xoài', 'Táo', 'Ổi'], 'kg'], ['cách đến trường', ['Đi bộ', 'Xe đạp', 'Xe buýt', 'Xe máy'], 'học sinh']];
  function phanTram(n) { var L, t; do { L = []; t = 100; for (var i = 0; i < n - 1; i++) { var x = rnd(2, 9) * 5; L.push(x); t -= x; } L.push(t); } while (t < 10 || t > 50 || new Set(L).size < n); return L; }
  function quat(C, L, an) { return pie7(L.map(function (x, i) { return [C[1][i], x]; })).replace(an === undefined ? /$^/ : C[1][an] + ' ' + L[an] + '%', C[1][an] + ' ?'); }
  function toan(L, bac) { var N1; do { N1 = rnd(2, 20) * 20; } while (L.some(function (x) { return N1 * x % 100; })); return N1; }
  function b18_conLai() {
    var C = pick(CD18), L = phanTram(4), N1 = toan(L), k = 3;
    return buoch('Biểu đồ cho biết ' + C[0] + ', tất cả ' + N1 + ' ' + C[2] + '. Tính phần còn thiếu:', ['“' + C[1][k] + '” chiếm 100% − ' + (100 - L[k]) + '% = ' + b(L[k]) + '%', 'Số ' + C[2] + ' ứng với “' + C[1][k] + '”: ' + N1 + ' · ' + L[k] + '% = ' + b(N1 * L[k] / 100)], 'Cả hình tròn là 100%. Ba phần đã biết: ' + L.slice(0, 3).join('% + ') + '% = ' + (100 - L[k]) + '%, còn lại ' + L[k] + '%. ' + N1 + ' · ' + L[k] + ' : 100 = ' + N1 * L[k] / 100 + ' (' + C[2] + ').', { v: quat(C, L, k) });
  }
  function b18_soLuong() {
    var C = pick(CD18), L = phanTram(3), N1 = toan(L);
    return buoch('Biểu đồ cho biết ' + C[0] + ', tất cả ' + N1 + ' ' + C[2] + '. Tính số ' + C[2] + ' của mỗi loại:', [0, 1, 2].map(function (i) { return C[1][i] + ': ' + b(N1 * L[i] / 100) + ' ' + C[2]; }), 'Lấy ' + N1 + ' nhân với tỉ số phần trăm của từng loại: ' + L.map(function (x) { return N1 + ' · ' + x + '% = ' + N1 * x / 100; }).join('; ') + '. Cộng lại đúng ' + N1 + '.', { v: quat(C, L) });
  }
  function b18_goc() {
    var p = lay([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 60], 2);
    return buoch('Khi vẽ biểu đồ hình quạt tròn, phần chiếm bao nhiêu phần trăm thì góc ở tâm bằng bấy nhiêu phần trăm của 360°. Tính góc ở tâm của hai phần sau:', ['1% ứng với 360° : 100 = ' + b(3.6) + '°', 'Phần ' + p[0] + '%: ' + b(p[0] * 3.6) + '° ; phần ' + p[1] + '%: ' + b(p[1] * 3.6) + '°'], 'Lấy 3,6° nhân với số phần trăm: 3,6° · ' + p[0] + ' = ' + vn(r2(p[0] * 3.6)) + '°; 3,6° · ' + p[1] + ' = ' + vn(r2(p[1] * 3.6)) + '°.', { comma: 1 });
  }
  function b18_doc() {
    var C = pick(CD18), L = phanTram(4), I = [0, 1, 2, 3].sort(function (a, c) { return L[c] - L[a]; }), n = function (i) { return C[1][i]; }, D1 = [n(I[0]) + ' chiếm tỉ lệ lớn nhất', n(I[3]) + ' chiếm tỉ lệ nhỏ nhất', n(I[0]) + ' và ' + n(I[1]) + ' chiếm ' + (L[I[0]] + L[I[1]]) + '%', n(I[1]) + ' nhiều hơn ' + n(I[2]) + ' là ' + (L[I[1]] - L[I[2]]) + '%'], S1 = [n(I[2]) + ' chiếm tỉ lệ lớn nhất', n(I[1]) + ' chiếm tỉ lệ nhỏ nhất', n(I[2]) + ' và ' + n(I[3]) + ' chiếm ' + (L[I[2]] + L[I[3]] + 5) + '%', n(I[0]) + ' ít hơn ' + n(I[1])];
    return nhieu('Quan sát biểu đồ về ' + C[0] + '. Nhận xét nào đúng?', lay(D1, 2), lay(S1, 3), 'Đọc số phần trăm ghi trên từng phần rồi so sánh: ' + I.map(function (i) { return n(i) + ' ' + L[i] + '%'; }).join(', ') + '.', { v: quat(C, L) });
  }
  function b18_toanThe() {
    var p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45]), N1 = rnd(2, 20) * 20, a = N1 * p / 100, C = pick(CD18); if (!Number.isInteger(a) || a < 4) return b18_toanThe();
    return sod('Trong biểu đồ về ' + C[0] + ', phần “' + C[1][0] + '” chiếm ' + p + '% và ứng với ' + a + ' ' + C[2] + '. Hỏi tất cả có bao nhiêu ' + C[2] + '?', N1, C[2], p + '% là ' + a + ' nên 100% là ' + a + ' : ' + p + ' · 100 = ' + N1 + ' (' + C[2] + ').', '', { key: 'b18t' + p + '_' + N1 });
  }
  function b18_noi() {
    var P = lay([['Nửa hình tròn', '50%'], ['Một phần tư hình tròn', '25%'], ['Một phần năm hình tròn', '20%'], ['Góc ở tâm 36°', '10%'], ['Ba phần tư hình tròn', '75%'], ['Góc ở tâm 108°', '30%'], ['Góc ở tâm 144°', '40%']], 4);
    return noi('Nối mỗi phần của hình tròn với số phần trăm nó biểu diễn:', P, 'Cả hình tròn là 100%, ứng với góc 360°. Mỗi 1% ứng với 3,6°. ' + P.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.');
  }
  function b18_lap() {
    var N1 = pick([20, 40, 50, 80, 200]), L = phanTram(3), C = pick(CD18), n; if (L.some(function (x) { return N1 * x % 100; })) return b18_lap(); n = L.map(function (x) { return N1 * x / 100; });
    return buoch('Từ bảng thống kê về ' + C[0] + ', tính tỉ số phần trăm để vẽ biểu đồ hình quạt tròn:', ['Tổng số: ' + n.join(' + ') + ' = ' + b(N1), C[1][0] + ': ' + b(L[0]) + '% ; ' + C[1][1] + ': ' + b(L[1]) + '% ; ' + C[1][2] + ': ' + b(L[2]) + '%'], 'Lấy số của từng loại chia cho tổng rồi nhân 100%. Ví dụ: ' + n[0] + ' : ' + N1 + ' · 100% = ' + L[0] + '%. Cộng ba tỉ số lại phải được 100%.', { v: bangSL([['Loại'].concat(C[1].slice(0, 3)), ['Số ' + C[2]].concat(n.map(String))], 1) });
  }
  function b18_haiNam() {
    var N1 = pick([200, 400, 500, 600]), N2 = pick([300, 800, 1000, 700]), p = rnd(6, 10) * 5, q = p - rnd(1, 4) * 5, a = N1 * p / 100, c = N2 * q / 100; if (a === c || N2 > N1 * 1.6 || N2 < N1 || !Number.isInteger(a) || !Number.isInteger(c)) return b18_haiNam();
    return buoch('Năm ngoái trường có ' + vn(N1) + ' học sinh, ' + p + '% đi học bằng xe đạp. Năm nay trường có ' + vn(N2) + ' học sinh, ' + q + '% đi học bằng xe đạp. So sánh số bạn đi xe đạp hai năm:', ['Năm ngoái: ' + b(a) + ' bạn', 'Năm nay: ' + b(c) + ' bạn', 'So sánh: ' + a + ' {' + (a < c ? '<' : '>') + '} ' + c], 'Tỉ lệ phần trăm giảm chưa chắc số lượng giảm, vì tổng số học sinh hai năm khác nhau. Phải tính ra số bạn: ' + a + ' và ' + c + '.', { dau: '<=>' });
  }
  function b18_gapDoi() {
    var k = rnd(2, 4), c = pick([10, 20, 25, 30, 40, 50, 55]), t = 100 - c, y = t / (k + 1); if (!Number.isInteger(y) || y < 8) return b18_gapDoi(); var C = pick(CD18);
    return buoch('Biểu đồ về ' + C[0] + ' có ba phần. “' + C[1][2] + '” chiếm ' + c + '%, phần “' + C[1][0] + '” gấp ' + k + ' lần phần “' + C[1][1] + '”. Tính:', ['Hai phần đầu chiếm 100% − ' + c + '% = ' + b(t) + '%', C[1][1] + ': ' + t + '% : ' + (k + 1) + ' = ' + b(y) + '%', C[1][0] + ': ' + b(k * y) + '%'], 'Coi phần “' + C[1][1] + '” là 1 phần thì “' + C[1][0] + '” là ' + k + ' phần, tất cả ' + (k + 1) + ' phần ứng với ' + t + '%. Mỗi phần ' + y + '%.');
  }
  function b18_honKem() {
    var p = rnd(5, 10) * 5, q = rnd(2, 6) * 5, N1 = rnd(2, 20) * 20, d = N1 * (p - q) / 100, C = pick(CD18); if (p - q < 5 || p + q > 90 || !Number.isInteger(d) || !Number.isInteger(N1 * p / 100) || d < 3) return b18_honKem();
    return buoch('Trong biểu đồ về ' + C[0] + ', “' + C[1][0] + '” chiếm ' + p + '%, “' + C[1][1] + '” chiếm ' + q + '%. Phần thứ nhất nhiều hơn phần thứ hai ' + d + ' ' + C[2] + '. Tính:', ['Phần hơn chiếm ' + p + '% − ' + q + '% = ' + b(p - q) + '%', 'Tất cả có ' + d + ' : ' + (p - q) + ' · 100 = ' + b(N1) + ' ' + C[2], C[1][0] + ': ' + b(N1 * p / 100) + ' ' + C[2]], d + ' ' + C[2] + ' ứng với ' + (p - q) + '% nên tất cả là ' + N1 + ' ' + C[2] + '. Phần “' + C[1][0] + '”: ' + N1 + ' · ' + p + '% = ' + N1 * p / 100 + '.');
  }
  function b18_tuGoc() {
    var g = pick([36, 54, 72, 90, 108, 126, 144, 162, 180]), p = g / 3.6, N1 = rnd(2, 20) * 20, a = N1 * p / 100; if (!Number.isInteger(a)) return b18_tuGoc();
    return buoch('Trên biểu đồ hình quạt tròn, phần học sinh tham gia câu lạc bộ có góc ở tâm ' + g + '°. Khối 7 có ' + N1 + ' học sinh. Tính:', ['Phần này chiếm ' + g + ' : 360 · 100% = ' + b(Math.round(p)) + '%', 'Số học sinh tham gia: ' + b(a) + ' bạn'], g + '° là ' + g + ' phần trong 360 phần của hình tròn, tức ' + Math.round(p) + '%. Số học sinh: ' + N1 + ' · ' + Math.round(p) + '% = ' + a + ' (bạn).');
  }
  function b18_loi() {
    var k = rnd(0, 3), T = ['30%, 25%, 20%, 25%', '40%, 35%, 15%, 10%', '45%, 20%, 20%, 15%', '50%, 30%, 10%, 10%', '35%, 35%, 15%, 15%'], S1 = ['40%, 35%, 20%, 15%', '30%, 30%, 25%, 25%', '45%, 25%, 10%, 10%', '35%, 25%, 20%, 10%'], d = lay(T, 3), s = pick(S1), O = d.slice(); O.splice(k, 0, s);
    return thu('Bốn bạn ghi số phần trăm cho bốn phần của một biểu đồ hình quạt tròn. Bạn nào chắc chắn ghi sai?', O, k, 'Cộng bốn phần phải được đúng 100%. Bộ ' + s + ' có tổng ' + s.match(/\d+/g).reduce(function (x, y) { return x + +y; }, 0) + '% nên sai.', { l: 'list', k: s + k });
  }
  function b18_chiTieu() {
    var T = pick([12, 15, 16, 18, 20, 24]), L = [40, 25, 20, 15], n = L.map(function (x) { return r2(T * x / 100); }), k = rnd(1, 3), g = pick([10, 20, 25]); if (r2(n[0] * g / 100) * 100 % 1) return b18_chiTieu(); var gi = r2(n[0] * g / 100);
    return buoc('Nhà bạn ' + pick(NAMES) + ' chi tiêu mỗi tháng ' + T + ' triệu đồng: ăn uống 40%, học hành 25%, nhà cửa 20%, còn lại là tiết kiệm. Nếu bớt ' + g + '% tiền ăn uống để tiết kiệm thêm thì:', ['Tiền ăn uống lúc đầu: ' + b(n[0]) + ' triệu đồng', 'Số tiền bớt được: ' + b(gi) + ' triệu đồng', 'Tiền tiết kiệm mỗi tháng: ' + b(r2(n[3] + gi)) + ' triệu đồng'], 'Tiết kiệm lúc đầu: ' + T + ' · 15% = ' + vn(n[3]) + ' (triệu đồng). Bớt ' + g + '% của ' + vn(n[0]) + ' là ' + vn(gi) + ' (triệu đồng). Tiết kiệm mới: ' + vn(n[3]) + ' + ' + vn(gi) + ' = ' + vn(r2(n[3] + gi)) + ' (triệu đồng).', { comma: 1, am: 0 });
  }
  D.t18 = { 2: [b18_conLai, b18_soLuong, b18_goc, b18_doc, b18_toanThe, b18_noi, b18_lap], 3: [b18_haiNam, b18_gapDoi, b18_honKem, b18_tuGoc, b18_loi, b18_chiTieu, b18_doc] };

  /* ---------- Bài 19. Biểu đồ đoạn thẳng ---------- */
  var CD19 = [['Nhiệt độ (°C) trong một ngày ở Đà Lạt', ['6h', '9h', '12h', '15h', '18h', '21h'], '°C', 'lúc ', 12, 27], ['Số sách (cuốn) thư viện cho mượn', ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'], 'cuốn', 'tháng ', 30, 95], ['Số cây xanh (cây) một phường trồng được', ['2019', '2020', '2021', '2022', '2023', '2024'], 'cây', 'năm ', 40, 150], ['Doanh thu (triệu đồng) của một cửa hàng', ['T1', 'T2', 'T3', 'T4', 'T5', 'T6'], 'triệu đồng', 'tháng ', 20, 90]];
  function dayDL() { var C = pick(CD19), n = 5, L, i, s = C[4] >= 30 || C[4] === 20 ? 5 : 1; do { L = []; for (i = 0; i < n; i++) L.push(rnd(Math.ceil(C[4] / s), Math.floor(C[5] / s)) * s); } while (new Set(L).size < n); if (s === 1) { L.sort(function (x, y) { return x - y; }); L = pick([[0, 1, 3, 4, 2], [0, 1, 4, 3, 2], [0, 2, 3, 4, 1], [0, 2, 4, 3, 1], [1, 2, 3, 4, 0], [1, 2, 4, 3, 0]]).map(function (k) { return L[k]; }); } return { C: C, L: L, T: C[1].slice(0, n), t: function (i) { return C[3] + C[1][i].replace(/^T/, '').replace('h', ' giờ'); } }; }
  function b19_doc() {
    var X = dayDL(), L = X.L, a = Math.max.apply(null, L), c = Math.min.apply(null, L);
    return buoch('Biểu đồ: ' + X.C[0] + '. Đọc biểu đồ rồi điền:', ['Giá trị lớn nhất: ' + b(a) + ' ' + X.C[2] + ' (' + X.t(L.indexOf(a)) + ')', 'Giá trị nhỏ nhất: ' + b(c) + ' ' + X.C[2] + ' (' + X.t(L.indexOf(c)) + ')', 'Chênh lệch: ' + b(a - c) + ' ' + X.C[2]], 'Điểm cao nhất trên biểu đồ ứng với giá trị lớn nhất, điểm thấp nhất ứng với giá trị nhỏ nhất. Chênh lệch: ' + a + ' − ' + c + ' = ' + (a - c) + '.', { v: lineChart(X.T, L) });
  }
  function doiThay(X) { return X.L.slice(1).map(function (x, i) { return [x - X.L[i], X.t(i), X.t(i + 1)]; }); }
  function b19_tangNhat() {
    var X = dayDL(), K = doiThay(X), M = Math.max.apply(null, K.map(function (x) { return x[0]; })), k = K.findIndex(function (x) { return x[0] === M; }); if (M <= 0 || K.filter(function (x) { return x[0] === M; }).length > 1) return b19_tangNhat();
    return thu('Biểu đồ: ' + X.C[0] + '. Khoảng nào <b>tăng nhiều nhất</b>?', K.map(function (x) { return cl(x[1] + ' đến ' + x[2]); }), k, 'Tính mức thay đổi của từng khoảng: ' + K.map(function (x) { return x[1] + ' đến ' + x[2] + ': ' + (x[0] > 0 ? 'tăng ' + x[0] : 'giảm ' + -x[0]); }).join('; ') + '. Đoạn đi lên dốc nhất là đoạn tăng nhiều nhất.', { v: lineChart(X.T, X.L), k: X.L.join() });
  }
  function b19_nhanXet() {
    var X = dayDL(), L = X.L, K = doiThay(X), up = K.filter(function (x) { return x[0] > 0; }), dn = K.filter(function (x) { return x[0] < 0; }), a = Math.max.apply(null, L), c = Math.min.apply(null, L), D1, S1; if (!up.length || !dn.length) return b19_nhanXet(); var u = pick(up), v = pick(dn);
    D1 = [cl('từ ' + u[1] + ' đến ' + u[2] + ' tăng ' + u[0] + ' ' + X.C[2]), cl('từ ' + v[1] + ' đến ' + v[2] + ' giảm ' + -v[0] + ' ' + X.C[2]), 'Giá trị cao nhất là ' + a + ' ' + X.C[2], 'Có ' + up.length + ' khoảng tăng và ' + dn.length + ' khoảng giảm']; S1 = [cl('từ ' + v[1] + ' đến ' + v[2] + ' tăng ' + -v[0] + ' ' + X.C[2]), cl('từ ' + u[1] + ' đến ' + u[2] + ' giảm ' + u[0] + ' ' + X.C[2]), 'Giá trị cứ tăng dần từ đầu đến cuối', 'Giá trị thấp nhất là ' + (c + (X.C[4] === 12 ? 1 : 5)) + ' ' + X.C[2]];
    return nhieu('Biểu đồ: ' + X.C[0] + '. Nhận xét nào đúng?', lay(D1, 2), lay(S1, 3), 'Đường đi lên là tăng, đi xuống là giảm. Các giá trị lần lượt là: ' + L.join('; ') + '.', { v: lineChart(X.T, L), k: L.join() });
  }
  function b19_trungBinh() {
    var X = dayDL(), t = X.L.reduce(function (x, y) { return x + y; }, 0); if (t % 5) return b19_trungBinh();
    return buoch('Biểu đồ: ' + X.C[0] + '. Tính giá trị trung bình:', ['Tổng năm giá trị: ' + X.L.join(' + ') + ' = ' + b(t), 'Trung bình: ' + t + ' : 5 = ' + b(t / 5) + ' ' + X.C[2]], 'Đọc năm giá trị trên biểu đồ, cộng lại được ' + t + ' rồi chia cho 5: ' + t / 5 + '.', { v: lineChart(X.T, X.L) });
  }
  function b19_xep() {
    var X = dayDL(), I = [0, 1, 2, 3, 4].sort(function (a, c) { return X.L[a] - X.L[c]; });
    return xep('Biểu đồ: ' + X.C[0] + '. Xếp theo giá trị <b>từ bé đến lớn</b>:', I.map(function (i) { return cl(X.t(i)); }), 'Nhìn độ cao của các điểm: ' + I.map(function (i) { return X.t(i) + ' (' + X.L[i] + ')'; }).join(', ') + '.', { visual: lineChart(X.T, X.L) });
  }
  function b19_bang() {
    var X = dayDL(), L = X.L, k = [0, 2, 4], t = L[0] + L[1], u = L[3] + L[4]; if (t === u) return b19_bang();
    return buoch('Biểu đồ: ' + X.C[0] + '. Đọc biểu đồ rồi điền:', [cl(X.t(0)) + ': ' + b(L[0]) + ' ; ' + X.t(2) + ': ' + b(L[2]) + ' ; ' + X.t(4) + ': ' + b(L[4]), 'Tổng hai giá trị đầu {' + (t < u ? '<' : '>') + '} tổng hai giá trị cuối'], 'Từ mỗi điểm dóng ngang sang trục đứng để đọc giá trị. Hai giá trị đầu: ' + L[0] + ' + ' + L[1] + ' = ' + t + '; hai giá trị cuối: ' + L[3] + ' + ' + L[4] + ' = ' + u + '.', { dau: '<=>', v: lineChart(X.T, L) });
  }
  function b19_noi() {
    var X = dayDL(), K = doiThay(X); if (new Set(K.map(function (x) { return x[0]; })).size < 4 || K.some(function (x) { return !x[0]; })) return b19_noi();
    return noi('Biểu đồ: ' + X.C[0] + '. Nối mỗi khoảng với sự thay đổi:', K.map(function (x) { return [cl(x[1] + ' đến ' + x[2]), (x[0] > 0 ? 'tăng ' : 'giảm ') + Math.abs(x[0]) + ' ' + X.C[2]]; }), 'Lấy giá trị sau trừ giá trị trước, kết quả dương là tăng, âm là giảm. Các giá trị: ' + X.L.join('; ') + '.', { visual: lineChart(X.T, X.L) });
  }
  function b19_phanTram() {
    var a = rnd(2, 20) * 10, p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]), up = Math.random() < 0.6, c = up ? a * (100 + p) / 100 : a * (100 - p) / 100, x = rnd(3, 18) * 10; if (!Number.isInteger(c) || a < 40) return b19_phanTram();
    var L = [x + 20, a, c, x + 10, x + 40]; if (new Set(L).size < 5) return b19_phanTram();
    return buoch('Biểu đồ: Số cây xanh (cây) một phường trồng được. Từ năm 2020 đến năm 2021 số cây ' + (up ? 'tăng' : 'giảm') + ' bao nhiêu phần trăm?', ['Mức ' + (up ? 'tăng: ' + c + ' − ' + a : 'giảm: ' + a + ' − ' + c) + ' = ' + b(Math.abs(c - a)) + ' cây', 'Tỉ lệ: ' + Math.abs(c - a) + ' : ' + a + ' · 100% = ' + b(p) + '%'], 'So sánh với năm trước nên lấy mức thay đổi chia cho số cây của năm 2020: ' + Math.abs(c - a) + ' : ' + a + ' · 100% = ' + p + '%.', { v: lineChart(['2019', '2020', '2021', '2022', '2023'], L) });
  }
  function b19_thieu() {
    var X = dayDL(), t, m, L = X.L.slice(0, 4), s = L.reduce(function (x, y) { return x + y; }, 0), x; m = rnd(Math.ceil((s + X.C[4]) / 5), Math.floor((s + X.C[5]) / 5)); x = m * 5 - s; if (x < X.C[4] || x > X.C[5] || (X.C[4] === 12 && x >= L[3])) return b19_thieu();
    return buoch('Biểu đồ: ' + X.C[0] + ', mới vẽ được bốn giá trị đầu. Biết trung bình của năm giá trị là ' + m + ' ' + X.C[2] + '. Tính giá trị ' + X.t(4) + ':', ['Tổng năm giá trị: ' + m + ' · 5 = ' + b(m * 5), 'Tổng bốn giá trị đầu: ' + b(s), 'Giá trị cần tìm: ' + b(x) + ' ' + X.C[2]], 'Đọc bốn giá trị: ' + L.join(' + ') + ' = ' + s + '. Giá trị còn lại: ' + m * 5 + ' − ' + s + ' = ' + x + '.', { v: lineChart(X.T.slice(0, 4), L) });
  }
  function b19_sai() {
    var X = dayDL(), L = X.L, K = doiThay(X), k = rnd(0, 3), a = Math.max.apply(null, L), c = Math.min.apply(null, L), O = [cl(X.t(L.indexOf(a))) + ' có giá trị cao nhất', 'Chênh lệch giữa cao nhất và thấp nhất là ' + (a - c), 'Từ ' + K[1][1] + ' đến ' + K[1][2] + (K[1][0] > 0 ? ' tăng ' : ' giảm ') + Math.abs(K[1][0]), 'Có ' + K.filter(function (x) { return x[0] > 0; }).length + ' khoảng tăng'], s;
    if (k === 0) O[0] = cl(X.t((L.indexOf(a) + 1) % 5)) + ' có giá trị cao nhất'; if (k === 1) O[1] = 'Chênh lệch giữa cao nhất và thấp nhất là ' + (a - c + (X.C[4] === 12 ? 2 : 10)); if (k === 2) O[2] = 'Từ ' + K[1][1] + ' đến ' + K[1][2] + (K[1][0] > 0 ? ' giảm ' : ' tăng ') + Math.abs(K[1][0]); if (k === 3) O[3] = 'Có ' + (K.filter(function (x) { return x[0] > 0; }).length + 1) + ' khoảng tăng';
    return thu('Biểu đồ: ' + X.C[0] + '. Câu nào <b>sai</b>?', O, k, 'Các giá trị lần lượt là ' + L.join('; ') + '. Cao nhất ' + a + ', thấp nhất ' + c + ', có ' + K.filter(function (x) { return x[0] > 0; }).length + ' khoảng tăng. Câu sai là: ' + O[k] + '.', { l: 'list', v: lineChart(X.T, L), k: L.join() });
  }
  function b19_tocDo() {
    var a = rnd(3, 12) * 5, d = rnd(2, 9), L = [a, a + d * 2, a + d * 3, a + d * 5, a + d * 6], T = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5'];
    return buoch('Biểu đồ: Số từ tiếng Anh (từ) bạn ' + pick(NAMES) + ' thuộc sau mỗi tuần. Tính:', ['Từ tuần 1 đến tuần 5 thuộc thêm: ' + b(d * 6) + ' từ', 'Trung bình mỗi tuần thuộc thêm: ' + d * 6 + ' : 4 = ' + b(d * 6 / 4) + ' từ'], 'Từ tuần 1 đến tuần 5 có 4 khoảng, không phải 5. Số từ tăng: ' + L[4] + ' − ' + L[0] + ' = ' + d * 6 + ' (từ), chia cho 4 được ' + vn(d * 6 / 4) + ' (từ).', { comma: 1, v: lineChart(['T1', 'T2', 'T3', 'T4', 'T5'], L) });
  }
  function b19_dieuKien() {
    var X = dayDL(), L = X.L, m = pick(L.slice().sort(function (a, c) { return a - c; }).slice(1, 3)), n = L.filter(function (x) { return x > m; }), t = n.reduce(function (x, y) { return x + y; }, 0);
    return buoch('Biểu đồ: ' + X.C[0] + '. Chỉ xét các giá trị <b>lớn hơn ' + m + '</b>:', ['Có ' + b(n.length) + ' giá trị như vậy', 'Tổng của chúng: ' + b(t) + ' ' + X.C[2]], 'Kẻ một đường ngang ở mức ' + m + ', đếm các điểm nằm phía trên: ' + n.join('; ') + '. Tổng: ' + t + '. Điểm đúng bằng ' + m + ' thì không tính.', { v: lineChart(X.T, L) });
  }
  D.t19 = { 2: [b19_doc, b19_tangNhat, b19_nhanXet, b19_trungBinh, b19_xep, b19_bang, b19_noi], 3: [b19_phanTram, b19_thieu, b19_sai, b19_tocDo, b19_dieuKien, b19_nhanXet, b19_noi] };

  /* ===== TỈ LỆ ===== */
  function hs(k) { return k === 1 ? '' : k === -1 ? '−' : vn(k); }   /* hệ số đứng trước chữ */
  function cong(x) { return x < 0 ? ' − ' + vn(-x) : ' + ' + vn(x); }
  function tls(a, c, d, e) { return FR(a, c) + ' = ' + FR(d, e); }
  function nguyenTo(m) { var p, q; do { p = rnd(2, m); q = rnd(2, m); } while (p === q || gcd(p, q) !== 1); return [p, q]; }

  /* ---------- Bài 20. Tỉ lệ thức ---------- */
  function b20_timX() {
    var r = nguyenTo(9), s = rnd(2, 6), t = rnd(2, 6), am = Math.random() < .4 ? -1 : 1, k = rnd(0, 1), p = r[0] * am, q = r[1]; if (s === t) return b20_timX();
    return k ? buoc('Tìm x trong tỉ lệ thức ' + tls('x', q * s, vn(p * t), q * t), [q * t + 'x = ' + q * s + ' · ' + (p < 0 ? '(' + vn(p * t) + ')' : p * t) + ' = ' + b(q * s * p * t), 'x = ' + b(p * s)], 'Nhân chéo: ' + q * t + ' · x = ' + vn(q * s * p * t) + '. Suy ra x = ' + vn(q * s * p * t) + ' : ' + q * t + ' = ' + vn(p * s) + '.')
      : buoc('Tìm x trong tỉ lệ thức ' + tls(vn(p * s), 'x', vn(p * t), q * t), [vn(p * t) + ' · x = ' + vn(p * s) + ' · ' + q * t + ' = ' + b(p * s * q * t), 'x = ' + b(q * s)], 'Nhân chéo: ' + vn(p * t) + ' · x = ' + vn(p * s * q * t) + '. Suy ra x = ' + vn(p * s * q * t) + ' : ' + (p < 0 ? '(' + vn(p * t) + ')' : p * t) + ' = ' + q * s + '.');
  }
  function boBon() { var r = nguyenTo(7), s = rnd(2, 6), t = rnd(2, 6), L; if (s === t) return boBon(); L = [r[0] * s, r[1] * s, r[0] * t, r[1] * t]; return new Set(L).size < 4 ? boBon() : L; }   /* a/b = c/d */
  function b20_lap() {
    var L = boBon(), a = L[0], c = L[1], d = L[2], e = L[3], f = function (x, y, z, t) { return [x + '/' + y + ' = ' + z + '/' + t, x * t === y * z]; }, A = [f(a, c, d, e), f(a, d, c, e), f(e, c, d, a), f(e, d, c, a)], B = [f(a, e, c, d), f(a, c, e, d), f(c, a, d, e), f(a, d, e, c), f(d, c, a, e)].filter(function (x) { return !x[1]; }); if (B.length < 3) return b20_lap();
    return nhieu('Từ đẳng thức <b>' + a + ' · ' + e + ' = ' + c + ' · ' + d + '</b>, lập được tỉ lệ thức nào?', lay(A, 2).map(function (x) { return x[0]; }), lay(B, 3).map(function (x) { return x[0]; }), 'Tỉ lệ thức đúng thì nhân chéo hai vế phải bằng nhau, tức là được đúng ' + a + ' · ' + e + ' = ' + c + ' · ' + d + ' = ' + a * e + '.');
  }
  function b20_xet() {
    var r = nguyenTo(7), s = rnd(2, 6), t = rnd(2, 6), dung = Math.random() < .55, u = [r[0] * s, r[1] * s], v = [r[0] * t, r[1] * t], m, d1 = pick([1, 10]); if (s === t) return b20_xet(); if (!dung) v[0] += pick([-1, 1]); m = fr(v[0], v[1]); if (m[0] === r[0] * 1 && m[1] === r[1] && !dung) return b20_xet();
    var x = u[0] / u[1], y = v[0] / v[1], w = vn(u[0] / d1) + ' : ' + vn(u[1] / d1);
    return buoc('Hai tỉ số <b>' + w + '</b> và <b>' + v[0] + ' : ' + v[1] + '</b> có lập thành tỉ lệ thức không?' + GHI, [w + ' = ' + op(r[0], r[1]), v[0] + ' : ' + v[1] + ' = ' + op(m[0], m[1]), 'Vậy ' + w + ' {' + (Math.abs(x - y) < 1e-9 ? '=' : x < y ? '<' : '>') + '} ' + v[0] + ' : ' + v[1]], 'Rút gọn từng tỉ số rồi so sánh. ' + (dung ? 'Hai tỉ số cùng bằng ' + ps(r[0], r[1]) + ' nên lập thành tỉ lệ thức.' : 'Hai tỉ số khác nhau nên không lập thành tỉ lệ thức.'), { dau: '<=>', am: 0 });
  }
  function b20_banDo() {
    var T = pick([[200000, 2], [500000, 5], [1000000, 10], [300000, 3], [250000, 2.5]]), a = rnd(12, 95) / 10, km = r2(a * T[1]);
    return buoc('Bản đồ có tỉ lệ 1 : ' + vn(T[0]) + '. Hai địa điểm cách nhau ' + vn(a) + ' cm trên bản đồ. Tính khoảng cách thật:', ['1 cm trên bản đồ ứng với ' + vn(T[0]) + ' cm = ' + b(T[1]) + ' km', 'Khoảng cách thật: ' + vn(a) + ' · ' + vn(T[1]) + ' = ' + b(km) + ' km'], '1 km = ' + vn(100000) + ' cm nên ' + vn(T[0]) + ' cm = ' + vn(T[1]) + ' km. Khoảng cách thật: ' + vn(a) + ' · ' + vn(T[1]) + ' = ' + vn(km) + ' (km).', { comma: 1, am: 0 });
  }
  function b20_noi() {
    var R = [], z = 0; while (R.length < 4 && z++ < 200) { var r = nguyenTo(9), t = r.join(' : '); if (!R.some(function (x) { return x[1] === t || x[1] === r[1] + ' : ' + r[0]; })) { var s = rnd(3, 9), d = pick([1, 1, 10]); R.push([vn(r[0] * s / d) + ' : ' + vn(r[1] * s / d), t]); } }
    return noi('Nối hai tỉ số bằng nhau để được tỉ lệ thức:', R, 'Rút gọn từng tỉ số ở cột bên trái: ' + R.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.');
  }
  function b20_bonSo() {
    var L = boBon(), a = L[0], c = L[1], d = L[2], e = L[3];
    return buoc('Từ bốn số ' + L.slice().sort(function (x, y) { return x - y; }).join('; ') + ' hãy lập các tỉ lệ thức. Điền số còn thiếu:', [a + ' · ' + e + ' = ' + c + ' · ' + b(d) + ' = ' + b(a * e), FR(a, c) + ' = ' + FR(b(d), e), FR(a, b(d)) + ' = ' + FR(c, e)], 'Tìm hai cặp số có tích bằng nhau: ' + a + ' · ' + e + ' = ' + c + ' · ' + d + ' = ' + a * e + '. Từ đó lập được ' + ps(a, c) + ' = ' + ps(d, e) + ' và ' + ps(a, d) + ' = ' + ps(c, e) + '.', { am: 0 });
  }
  function b20_congThuc() {
    var IT = [[1, 3], [1, 4], [2, 5], [2, 7], [3, 7], [3, 8]], T = pick([['Pha nước cam theo tỉ lệ nước cốt : nước lọc = ', 'nước lọc', 'nước cốt', 'ml', 20, IT], ['Trộn vữa theo tỉ lệ xi măng : cát = ', 'cát', 'xi măng', 'kg', 5, IT], ['Nấu xôi theo tỉ lệ đỗ : gạo nếp = ', 'gạo nếp', 'đỗ', 'g', 50, IT], ['Pha màu theo tỉ lệ màu đỏ : màu vàng = ', 'màu vàng', 'màu đỏ', 'ml', 10]]), r = T[5] ? pick(T[5]) : nguyenTo(7), k = rnd(3, 12) * T[4];
    return sod(T[0] + r[0] + ' : ' + r[1] + '. Có ' + vn(r[1] * k) + ' ' + T[3] + ' ' + T[1] + ' thì cần bao nhiêu ' + T[3] + ' ' + T[2] + '?', r[0] * k, T[3], 'Gọi x là lượng ' + T[2] + ' cần dùng: x : ' + vn(r[1] * k) + ' = ' + r[0] + ' : ' + r[1] + '. Suy ra x = ' + vn(r[1] * k) + ' · ' + r[0] + ' : ' + r[1] + ' = ' + vn(r[0] * k) + ' (' + T[3] + ').', '', { key: 'b20c' + T[1] + r.join() + k });
  }
  function b20_haiVe() {
    var x = khac0(-9, 12), d = rnd(3, 9), c = rnd(2, d - 1), k = khac0(-4, 5), a = c * k - x, e = d * k - x; if (!a || !e || d - c < 2 || gcd(c, d) !== 1 || Math.abs(a) > 25 || Math.abs(e) > 30) return b20_haiVe();
    return buoc('Tìm x, biết ' + tls('x' + cong(a), c, 'x' + cong(e), d), ['Nhân chéo: ' + d + '(x' + cong(a) + ') = ' + c + '(x' + cong(e) + ')', b(d - c) + 'x = ' + b(c * e - d * a), 'x = ' + b(x)], 'Bỏ ngoặc: ' + d + 'x' + cong(d * a) + ' = ' + c + 'x' + cong(c * e) + '. Chuyển vế: ' + (d - c) + 'x = ' + vn(c * e - d * a) + ' nên x = ' + vn(x) + '.');
  }
  function b20_binhPhuong() {
    var n = rnd(4, 20), U = [], i; for (i = 2; i < n; i++) if (n * n % i === 0) U.push(i); if (!U.length) return b20_binhPhuong(); var a = pick(U), c = n * n / a;
    return buoc('Tìm x, biết ' + tls('x', a, c, 'x'), ['x² = ' + a + ' · ' + c + ' = ' + b(n * n), 'Số dương: x = ' + b(n) + ' ; số âm: x = ' + b(-n)], 'Nhân chéo được x² = ' + n * n + '. Có hai số có bình phương bằng ' + n * n + ' là ' + n + ' và −' + n + '. Quên số âm là lỗi hay gặp.');
  }
  function b20_bong() {
    var c = pick([1, 1.2, 1.5, 1.6, 2]), k = rnd(3, 9), s = pick([0.5, 0.6, 0.8, 0.9, 1.1, 1.4]), h = r2(c * k), g = r2(s * k);
    return buoc('Cùng một lúc, một cọc cao ' + vn(c) + ' m có bóng dài ' + vn(s) + ' m, còn một cái cây có bóng dài ' + vn(g) + ' m. Tính chiều cao của cây:', ['Bóng cây dài gấp ' + vn(g) + ' : ' + vn(s) + ' = ' + b(k) + ' lần bóng cọc', 'Cây cao: ' + vn(c) + ' · ' + k + ' = ' + b(h) + ' m'], 'Cùng một lúc thì chiều cao và độ dài bóng lập thành tỉ lệ thức: h : ' + vn(g) + ' = ' + vn(c) + ' : ' + vn(s) + '. Suy ra h = ' + vn(g) + ' · ' + vn(c) + ' : ' + vn(s) + ' = ' + vn(h) + ' (m).', { comma: 1, am: 0 });
  }
  function b20_suyRa() {
    var r = nguyenTo(9), p = r[0], q = r[1], m = rnd(2, 5), n = rnd(2, 5), t1 = fr(p + q, q), t2 = fr(p, p + q), t3 = fr(m * p, n * q); if (m === n || t3[1] === 1) return b20_suyRa();
    return buoc('Cho ' + tls('a', 'b', p, q) + '. Tính các tỉ số sau.' + GHI, [FR('a + b', 'b') + ' = ' + op(t1[0], t1[1]), FR('a', 'a + b') + ' = ' + op(t2[0], t2[1]), FR(m + 'a', n + 'b') + ' = ' + op(t3[0], t3[1])], 'Coi a là ' + p + ' phần thì b là ' + q + ' phần, a + b là ' + (p + q) + ' phần. Tỉ số cuối: ' + ps(m, n) + ' · ' + ps(p, q) + ' = ' + ps(t3[0], t3[1]) + '.', { am: 0 });
  }
  function b20_sai() {
    var r = nguyenTo(7), s = rnd(2, 6), t = rnd(2, 6), k = rnd(0, 3), a = r[1] * s, c = r[0] * t, d = r[1] * t, x = r[0] * s, L, e; if (s === t) return b20_sai();
    L = ['x · ' + d + ' = ' + a + ' · ' + c, d + 'x = ' + a * c, 'x = ' + a * c + ' : ' + d, 'x = ' + x];
    if (k === 0) { L = ['x · ' + c + ' = ' + a + ' · ' + d, c + 'x = ' + a * d, 'x = ' + a * d + ' : ' + c, 'x = ' + frT.apply(null, fr(a * d, c))]; e = 'Dòng 1: nhân chéo phải lấy x nhân với ' + d + ' và ' + a + ' nhân với ' + c + '.'; }
    if (k === 1) { L[2] = 'x = ' + a * c + ' · ' + d; L[3] = 'x = ' + vn(a * c * d); e = 'Dòng 3: ' + d + ' đang nhân với x nên phải chia: x = ' + a * c + ' : ' + d + ' = ' + x + '.'; }
    if (k === 2) { L[1] = d + 'x = ' + (a + c); L[2] = 'x = ' + (a + c) + ' : ' + d; L[3] = 'x = ' + frT.apply(null, fr(a + c, d)); e = 'Dòng 2: phải tính tích ' + a + ' · ' + c + ' = ' + a * c + ', không phải tổng.'; }
    if (k === 3) e = 'Các bước đều đúng, x = ' + x + '.';
    var O = ['Dòng 1', 'Dòng 2', 'Dòng 3', 'Không dòng nào sai'];
    return thu('Tìm x, biết ' + tls('x', a, c, d) + '. Bài làm sau sai từ dòng nào?', O, [0, 2, 1, 3][k], e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: a + '_' + c + '_' + d + k });
  }
  function b20_anh() {
    var r = pick([[2, 3], [3, 4], [4, 5], [5, 7]]), s = rnd(3, 5), t = rnd(6, 12), w = r[0] * t, h = r[1] * t, dung = Math.random() < .5, k = rnd(13, 18), W = r[0] * k, H1 = r[1] * k + (dung ? 0 : pick([-5, 5, 10]));
    return buoc('Tấm ảnh rộng ' + r[0] * s + ' cm, dài ' + r[1] * s + ' cm. Phóng to ảnh mà không làm méo thì tỉ số chiều rộng và chiều dài phải giữ nguyên.', ['Phóng đến khi rộng ' + w + ' cm thì ảnh dài ' + b(h) + ' cm', 'Khung rộng ' + W + ' cm, dài ' + H1 + ' cm. So sánh ' + W + ' · ' + r[1] * s + ' {' + (W * r[1] < H1 * r[0] ? '<' : W * r[1] > H1 * r[0] ? '>' : '=') + '} ' + H1 + ' · ' + r[0] * s], 'Gọi chiều dài mới là x: ' + r[0] * s + ' : ' + r[1] * s + ' = ' + w + ' : x nên x = ' + w + ' · ' + r[1] * s + ' : ' + r[0] * s + ' = ' + h + ' (cm). Hai tích ' + (dung ? 'bằng nhau nên ảnh phóng to vừa khít khung.' : 'khác nhau nên ảnh không vừa khít khung đó.'), { dau: '<=>', am: 0 });
  }
  function b20_phaThem() {
    var n = rnd(6, 10), m = rnd(3, n - 1), k = rnd(2, 8) * 10, N1 = lcm(n, m) * k, a = N1 / n, c = N1 / m; if (N1 > 3000) return b20_phaThem();
    return buoc('Bình có ' + vn(N1) + ' ml nước pha với đường theo tỉ lệ đường (g) : nước (ml) = 1 : ' + n + '. Muốn tỉ lệ là 1 : ' + m + ' mà giữ nguyên lượng nước thì:', ['Lượng đường lúc đầu: ' + b(a) + ' g', 'Lượng đường lúc sau: ' + b(c) + ' g', 'Phải thêm ' + b(c - a) + ' g đường'], 'Lúc đầu: ' + vn(N1) + ' : ' + n + ' = ' + vn(a) + ' (g). Lúc sau: ' + vn(N1) + ' : ' + m + ' = ' + vn(c) + ' (g). Thêm: ' + vn(c) + ' − ' + vn(a) + ' = ' + vn(c - a) + ' (g).', { am: 0 });
  }
  D.t20 = { 2: [b20_timX, b20_lap, b20_xet, b20_banDo, b20_noi, b20_bonSo, b20_congThuc], 3: [b20_haiVe, b20_binhPhuong, b20_bong, b20_suyRa, b20_sai, b20_anh, b20_phaThem] };

  /* ---------- Bài 21. Tính chất của dãy tỉ số bằng nhau ---------- */
  function b21_tong() {
    var r = nguyenTo(9), k = khac0(-6, 9); if (Math.abs(k) < 2) return b21_tong(); var S1 = (r[0] + r[1]) * k;
    return buoc('Tìm x, y biết ' + tls('x', r[0], 'y', r[1]) + ' và x + y = ' + vn(S1) + '.', [FR('x', r[0]) + ' = ' + FR('y', r[1]) + ' = ' + FR('x + y', r[0] + ' + ' + r[1]) + ' = ' + FR(vn(S1), b(r[0] + r[1])) + ' = ' + b(k), 'x = ' + r[0] + ' · ' + ngoac(k) + ' = ' + b(r[0] * k) + ' ; y = ' + b(r[1] * k)], 'Tử cộng với tử thì mẫu cộng với mẫu. Mỗi tỉ số bằng ' + vn(k) + ' nên x = ' + vn(r[0] * k) + ', y = ' + vn(r[1] * k) + '. Thử lại: ' + vn(r[0] * k) + cong(r[1] * k) + ' = ' + vn(S1) + '.');
  }
  function ngoac(k) { return k < 0 ? '(' + vn(k) + ')' : vn(k); }
  function b21_hieu() {
    var r = nguyenTo(11), k = khac0(-5, 9); if (Math.abs(k) < 2 || r[0] < r[1]) return b21_hieu(); var S1 = (r[0] - r[1]) * k;
    return buoc('Tìm x, y biết ' + tls('x', r[0], 'y', r[1]) + ' và x − y = ' + vn(S1) + '.', [FR('x', r[0]) + ' = ' + FR('y', r[1]) + ' = ' + FR('x − y', r[0] + ' − ' + r[1]) + ' = ' + FR(vn(S1), b(r[0] - r[1])) + ' = ' + b(k), 'x = ' + b(r[0] * k) + ' ; y = ' + b(r[1] * k)], 'Tử trừ tử thì mẫu trừ mẫu, đúng thứ tự x trước y sau. Mỗi tỉ số bằng ' + vn(k) + ' nên x = ' + r[0] + ' · ' + ngoac(k) + ' = ' + vn(r[0] * k) + ', y = ' + r[1] + ' · ' + ngoac(k) + ' = ' + vn(r[1] * k) + '.');
  }
  function boBa(m) { var a, c, d; do { a = rnd(2, m); c = rnd(2, m); d = rnd(2, m); } while (a === c || c === d || a === d || gcd(gcd(a, c), d) !== 1); return [a, c, d]; }
  function b21_ba() {
    var r = boBa(8), s = r[0] + r[1] + r[2], k = rnd(3, 15), T = pick([['quyển vở', 'ba lớp 7A, 7B, 7C'], ['cây giống', 'ba tổ'], ['kg gạo', 'ba bếp ăn']]);
    return buoc('Chia ' + s * k + ' ' + T[0] + ' cho ' + T[1] + ' theo tỉ lệ ' + r.join(' : ') + '. Tính số ' + T[0] + ' mỗi nơi nhận được:', ['Mỗi phần: ' + s * k + ' : (' + r.join(' + ') + ') = ' + b(k), 'Lần lượt nhận: ' + r.map(function (x) { return b(x * k); }).join(' ; ')], 'Gọi số phần là x, y, z thì x : ' + r[0] + ' = y : ' + r[1] + ' = z : ' + r[2] + ' = (x + y + z) : ' + s + ' = ' + k + '. Nhân lại: ' + r.map(function (x) { return x + ' · ' + k + ' = ' + x * k; }).join('; ') + '.', { am: 0 });
  }
  function b21_viet() {
    var R = [], z = 0; while (R.length < 4 && z++ < 300) { var r = nguyenTo(9), k = R.length % 2, l = k ? r[0] + 'x = ' + r[1] + 'y' : 'x : y = ' + r[0] + ' : ' + r[1], p = k ? 'x/' + r[1] + ' = y/' + r[0] : 'x/' + r[0] + ' = y/' + r[1]; if (!R.some(function (y) { return y[1] === p || y[2] === r[0] * r[1]; })) R.push([l, p, r[0] * r[1]]); }
    return noi('Nối mỗi điều đã cho với dãy tỉ số bằng nhau tương ứng:', R.map(function (x) { return [x[0], x[1]]; }), 'Với x : y = a : b thì x/a = y/b. Với tích ax = by thì phải đổi chỗ: x/b = y/a. Nhân chéo để thử lại từng cặp.');
  }
  function b21_tichBang() {
    var r = nguyenTo(9), k = rnd(2, 9), d = Math.random() < .5, p = r[0], q = r[1]; if (!d && p < q) return b21_tichBang(); var S1 = d ? (p + q) * k : (p - q) * k;   /* x = pk, y = qk; qx = py */
    return buoc('Tìm x, y biết ' + q + 'x = ' + p + 'y và x ' + (d ? '+' : '−') + ' y = ' + S1 + '.', [q + 'x = ' + p + 'y nên ' + FR('x', b(p)) + ' = ' + FR('y', b(q)), 'Mỗi tỉ số bằng ' + S1 + ' : ' + (d ? p + q : p - q) + ' = ' + b(k), 'x = ' + b(p * k) + ' ; y = ' + b(q * k)], 'Chuyển đẳng thức tích thành tỉ lệ thức: x đi với ' + p + ', y đi với ' + q + '. Thử lại: ' + q + ' · ' + p * k + ' = ' + p + ' · ' + q * k + ' = ' + p * q * k + '.');
  }
  function b21_dungSai() {
    var r = nguyenTo(7), s = rnd(2, 4), t = rnd(5, 7), a = r[0] * s, c = r[1] * s, d = r[0] * t, e = r[1] * t, D1 = ['(' + a + ' + ' + d + ')/(' + c + ' + ' + e + ')', '(' + d + ' − ' + a + ')/(' + e + ' − ' + c + ')', '(2 · ' + a + ' + ' + d + ')/(2 · ' + c + ' + ' + e + ')'], S1 = [['(' + a + ' + ' + c + ')/(' + d + ' + ' + e + ')', (a + c) / (d + e)], ['(' + a + ' · ' + d + ')/(' + c + ' · ' + e + ')', a * d / c / e], ['(' + d + ' + ' + a + ')/(' + e + ' − ' + c + ')', (d + a) / (e - c)], ['(' + a + ' + 1)/(' + c + ' + 1)', (a + 1) / (c + 1)]].filter(function (x) { return Math.abs(x[1] - r[0] / r[1]) > 1e-6; }); if (S1.length < 3) return b21_dungSai();
    return nhieu('Biết ' + ps(a, c) + ' = ' + ps(d, e) + '. Tỉ số nào bằng hai tỉ số đó?', lay(D1, 2), lay(S1, 3).map(function (x) { return x[0]; }), 'Hai tỉ số đều bằng ' + ps(r[0], r[1]) + '. Được cộng (hoặc trừ) tử với tử, mẫu với mẫu theo cùng một cách. Không được cộng tử với mẫu, nhân tử với tử hay cộng thêm cùng một số.');
  }
  function b21_namNu() {
    var r = nguyenTo(7), k = rnd(3, 8), T = pick([['bạn nam', 'bạn nữ', 'bạn', 'Câu lạc bộ', ''], ['bi xanh', 'bi đỏ', 'viên', 'Hộp bi', ''], ['cây cam', 'cây bưởi', 'cây', 'Khu vườn', '']]), d = Math.abs(r[0] - r[1]) * k, l = r[0] > r[1] ? 0 : 1; if (d < 3) return b21_namNu();
    return buoc(T[3] + ' có số ' + T[0] + ' và số ' + T[1] + ' tỉ lệ với ' + r[0] + ' và ' + r[1] + '. Số ' + T[l] + ' nhiều hơn số ' + T[1 - l] + ' là ' + d + ' ' + T[2] + '. Tính:', ['Mỗi phần: ' + d + ' : (' + r[l] + ' − ' + r[1 - l] + ') = ' + b(k), cl(T[0]) + ': ' + b(r[0] * k) + ' ' + T[2] + ' ; ' + T[1] + ': ' + b(r[1] * k) + ' ' + T[2], 'Tất cả: ' + b((r[0] + r[1]) * k) + ' ' + T[2]], 'Hiệu số phần là ' + Math.abs(r[0] - r[1]) + ', ứng với ' + d + ' ' + T[2] + ' nên mỗi phần là ' + k + '. ' + r[0] + ' · ' + k + ' = ' + r[0] * k + '; ' + r[1] + ' · ' + k + ' = ' + r[1] * k + '.', { am: 0 });
  }
  function b21_heSo() {
    var r = nguyenTo(7), k = khac0(-5, 8), m = rnd(2, 5), n = rnd(2, 5), d = Math.random() < .5 ? 1 : -1, M = m * r[0] + d * n * r[1]; if (Math.abs(k) < 2 || M === 0 || m === n || M < 0) return b21_heSo();
    return buoc('Tìm x, y biết ' + tls('x', r[0], 'y', r[1]) + ' và ' + m + 'x ' + (d > 0 ? '+' : '−') + ' ' + n + 'y = ' + vn(M * k) + '.', [FR('x', r[0]) + ' = ' + FR(m + 'x', b(m * r[0])) + ' ; ' + FR('y', r[1]) + ' = ' + FR(n + 'y', b(n * r[1])), 'Mỗi tỉ số bằng ' + vn(M * k) + ' : (' + m * r[0] + (d > 0 ? ' + ' : ' − ') + n * r[1] + ') = ' + b(k), 'x = ' + b(r[0] * k) + ' ; y = ' + b(r[1] * k)], 'Nhân cả tử và mẫu của từng tỉ số để tử đúng bằng ' + m + 'x và ' + n + 'y, rồi mới cộng trừ. Mỗi tỉ số bằng ' + vn(M * k) + ' : ' + M + ' = ' + vn(k) + ', x = ' + vn(r[0] * k) + ', y = ' + vn(r[1] * k) + '.');
  }
  function b21_bacCau() {
    var p = nguyenTo(6), q = nguyenTo(6), l = lcm(p[1], q[0]), a = p[0] * l / p[1], d = q[1] * l / q[0], k = rnd(2, 5), S1 = (a + l + d) * k; if (p[1] === q[0] || a > 30 || d > 30 || a === d) return b21_bacCau();
    return buoc('Tìm x, y, z biết ' + tls('x', p[0], 'y', p[1]) + ' ; ' + tls('y', q[0], 'z', q[1]) + ' và x + y + z = ' + S1 + '.', ['Đưa về cùng mẫu của y: ' + FR('x', b(a)) + ' = ' + FR('y', l) + ' = ' + FR('z', b(d)), 'Mỗi tỉ số bằng ' + S1 + ' : ' + (a + l + d) + ' = ' + b(k), 'x = ' + b(a * k) + ' ; y = ' + b(l * k) + ' ; z = ' + b(d * k)], 'y có mặt ở cả hai tỉ lệ thức nên quy đồng mẫu của y thành ' + l + '. Khi đó x đi với ' + a + ', z đi với ' + d + '. Tổng ' + (a + l + d) + ' phần ứng với ' + S1 + '.', { am: 0 });
  }
  function b21_tichXY() {
    var r = nguyenTo(6), k = rnd(2, 6), P = r[0] * r[1] * k * k;
    return buoc('Tìm hai số dương x, y biết ' + tls('x', r[0], 'y', r[1]) + ' và xy = ' + P + '.', ['Đặt mỗi tỉ số bằng k: x = ' + r[0] + 'k, y = ' + r[1] + 'k nên xy = ' + b(r[0] * r[1]) + 'k²', 'k² = ' + P + ' : ' + r[0] * r[1] + ' = ' + b(k * k) + ' nên k = ' + b(k) + ' (vì x, y dương)', 'x = ' + b(r[0] * k) + ' ; y = ' + b(r[1] * k)], 'Biết tích thì không cộng tử, mẫu được, phải đặt tỉ số chung là k. x = ' + r[0] + ' · ' + k + ' = ' + r[0] * k + ', y = ' + r[1] + ' · ' + k + ' = ' + r[1] * k + '. Thử lại: ' + r[0] * k + ' · ' + r[1] * k + ' = ' + P + '.', { am: 0 });
  }
  function b21_hcn() {
    var r = nguyenTo(8), k = rnd(2, 9), a = Math.min(r[0], r[1]), c = Math.max(r[0], r[1]);
    return buoc('Mảnh vườn hình chữ nhật có chiều rộng và chiều dài tỉ lệ với ' + a + ' và ' + c + ', chu vi ' + 2 * (a + c) * k + ' m. Tính:', ['Chiều rộng + chiều dài = ' + b((a + c) * k) + ' m, mỗi phần ' + b(k) + ' m', 'Chiều rộng: ' + b(a * k) + ' m ; chiều dài: ' + b(c * k) + ' m', 'Diện tích: ' + b(a * c * k * k) + ' m²'], 'Nhớ chia đôi chu vi trước. Nửa chu vi ' + (a + c) * k + ' m ứng với ' + (a + c) + ' phần, mỗi phần ' + k + ' m. Diện tích: ' + a * k + ' · ' + c * k + ' = ' + vn(a * c * k * k) + ' (m²).', { am: 0 });
  }
  function b21_goc() {
    var r = boBa(9), s = r[0] + r[1] + r[2], k = 180 / s, M = Math.max.apply(null, r) * k; if (!Number.isInteger(k)) return b21_goc();
    return buoc('Ba góc của tam giác ABC tỉ lệ với ' + r.join('; ') + '. Tính ba góc:', ['Mỗi phần: 180° : ' + b(s) + ' = ' + b(k) + '°', 'Góc A = ' + b(r[0] * k) + '° ; góc B = ' + b(r[1] * k) + '° ; góc C = ' + b(r[2] * k) + '°', 'So sánh góc lớn nhất với góc vuông: ' + M + '° {' + (M < 90 ? '<' : M > 90 ? '>' : '=') + '} 90°'], 'Tổng ba góc là 180° ứng với ' + s + ' phần. Góc lớn nhất ' + M + '° nên tam giác ' + (M < 90 ? 'nhọn' : M > 90 ? 'tù' : 'vuông') + '.', { am: 0, dau: '<=>' });
  }
  function b21_cay() {
    var r = boBa(9).sort(function (a, c) { return a - c; }), k = rnd(3, 12), d = (r[2] - r[0]) * k;
    return buoc('Số cây ba lớp 7A, 7B, 7C trồng được tỉ lệ với ' + r.join('; ') + '. Lớp 7C trồng nhiều hơn lớp 7A ' + d + ' cây. Tính:', ['Mỗi phần: ' + d + ' : ' + b(r[2] - r[0]) + ' = ' + b(k) + ' cây', 'Lớp 7A: ' + b(r[0] * k) + ' ; lớp 7B: ' + b(r[1] * k) + ' ; lớp 7C: ' + b(r[2] * k), 'Cả ba lớp: ' + b((r[0] + r[1] + r[2]) * k) + ' cây'], 'Hiệu số phần của 7C và 7A là ' + (r[2] - r[0]) + ', ứng với ' + d + ' cây. Mỗi phần ' + k + ' cây. Cả ba lớp: ' + (r[0] + r[1] + r[2]) + ' · ' + k + ' = ' + (r[0] + r[1] + r[2]) * k + ' (cây).', { am: 0 });
  }
  function b21_sai() {
    var r = nguyenTo(8), k = rnd(2, 8), S1 = (r[0] + r[1]) * k, z = rnd(0, 3), L = ['x/' + r[0] + ' = y/' + r[1] + ' (đề bài)', '= (x + y)/(' + r[0] + ' + ' + r[1] + ')', '= ' + S1 + '/' + (r[0] + r[1]) + ' = ' + k, 'x = ' + r[0] * k + ' ; y = ' + r[1] * k], e;
    if (z === 0) { L[1] = '= (x + y)/(' + r[0] + ' · ' + r[1] + ')'; L[2] = '= ' + S1 + '/' + r[0] * r[1]; L[3] = 'Tính x, y từ tỉ số trên'; e = 'Dòng 2: tử cộng với tử thì mẫu cũng phải cộng với mẫu, không được nhân.'; }
    if (z === 1) { L[2] = '= ' + S1 + ' − ' + (r[0] + r[1]) + ' = ' + (S1 - r[0] - r[1]); L[3] = 'x = ' + r[0] * (S1 - r[0] - r[1]) + ' ; y = ' + r[1] * (S1 - r[0] - r[1]); e = 'Dòng 3: dấu gạch phân số là phép chia: ' + S1 + ' : ' + (r[0] + r[1]) + ' = ' + k + '.'; }
    if (z === 2) { L[3] = 'x = ' + (r[0] + k) + ' ; y = ' + (r[1] + k); e = 'Dòng 4: từ x/' + r[0] + ' = ' + k + ' suy ra x = ' + r[0] + ' · ' + k + ' = ' + r[0] * k + ', phải nhân chứ không cộng.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng: x = ' + r[0] * k + ', y = ' + r[1] * k + '.';
    return thu('Tìm x, y biết x + y = ' + S1 + ' và x, y tỉ lệ với ' + r[0] + ', ' + r[1] + '. Bài làm sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: r.join() + k + z });
  }
  D.t21 = { 2: [b21_tong, b21_hieu, b21_ba, b21_viet, b21_tichBang, b21_dungSai, b21_namNu], 3: [b21_heSo, b21_bacCau, b21_tichXY, b21_hcn, b21_goc, b21_cay, b21_sai] };

  /* ---------- Bài 22. Đại lượng tỉ lệ thuận ---------- */
  function heSo() { return pick([2, 3, 4, 5, 6, 7, 8, -2, -3, -4, -5, 0.5, 1.5, 2.5, -0.5, -1.5]); }
  function b22_heSo() {
    var k = heSo(), x1, x2, x3; do { x1 = khac0(-9, 12); x2 = khac0(-12, 12); x3 = khac0(-12, 12); } while (x1 === x2 || x2 === x3 || x1 === x3 || Math.abs(x1) < 2 || (k % 1 && (x1 % 2 || x2 % 2 || x3 % 2)));
    return buoc('Hai đại lượng x và y tỉ lệ thuận với nhau. Khi x = ' + vn(x1) + ' thì y = ' + vn(k * x1) + '.', ['Hệ số tỉ lệ của y đối với x: k = y : x = ' + b(k), 'Khi x = ' + vn(x2) + ' thì y = ' + b(k * x2), 'Khi y = ' + vn(k * x3) + ' thì x = ' + b(x3)], 'y = kx nên k = ' + vn(k * x1) + ' : ' + ngoac(x1) + ' = ' + vn(k) + '. Khi x = ' + vn(x2) + ': y = ' + vn(k) + ' · ' + ngoac(x2) + ' = ' + vn(k * x2) + '. Khi y = ' + vn(k * x3) + ': x = ' + vn(k * x3) + ' : ' + ngoac(k) + ' = ' + vn(x3) + '.', { comma: k % 1 ? 1 : 0 });
  }
  function b22_bang() {
    var k = pick([2, 3, 4, 5, -2, -3, -4, 1.5, 2.5]), X = lay([-6, -4, -2, 2, 4, 6, 8, 10], 4).sort(function (a, c) { return a - c; }), an = pick([1, 2]), Y = X.map(function (x) { return k * x; });
    return buoc('x và y là hai đại lượng tỉ lệ thuận. Tìm các số còn thiếu trong bảng:', ['Hệ số tỉ lệ: y : x = ' + b(k), 'Số thứ nhất còn thiếu (ở hàng y): ' + b(Y[an]), 'Số thứ hai còn thiếu (ở hàng x): ' + b(X[3])], 'Lấy cột đã đủ hai số để tính hệ số: ' + vn(Y[0]) + ' : ' + ngoac(X[0]) + ' = ' + vn(k) + '. Có x thì nhân với hệ số để ra y; có y thì chia cho hệ số để ra x.', { comma: k % 1 ? 1 : 0, v: bangSL([['x'].concat(X.map(function (x, i) { return i === 3 ? '?' : vn(x); })), ['y'].concat(Y.map(function (y, i) { return i === an ? '?' : vn(y); }))], 1) });
  }
  function baBang(f, g) {   /* f: bảng đúng theo tính chất, g: hai bảng sai; trả về [html, vị trí đúng] */
    var k = rnd(0, 2), L = g.slice(); L.splice(k, 0, f); return ['<div style="display:flex;flex-wrap:wrap;gap:10px 24px;justify-content:center">' + L.map(function (T, i) { return '<div style="display:flex;align-items:center;gap:8px;justify-content:center"><b>' + 'ABC'[i] + '</b>' + bangSL([['x'].concat(T[0].map(vn)), ['y'].concat(T[1].map(vn))], 1) + '</div>'; }).join('') + '</div>', k]; }
  function b22_xet() {
    var k = pick([2, 3, 4, 5, 1.5]), X = lay([2, 4, 6, 8, 10], 3).sort(function (a, c) { return a - c; }), X2 = lay([1, 2, 3, 4, 5, 6], 3).sort(function (a, c) { return a - c; }), c = rnd(2, 5), X3 = pick([[1, 2, 4], [2, 3, 6], [1, 3, 6], [2, 4, 8]]), a = 24, R = baBang([X, X.map(function (x) { return k * x; })], [[X2, X2.map(function (x) { return x * 3 + c; })], [X3, X3.map(function (x) { return a / x; })]]);
    return thu('Bảng nào cho biết y tỉ lệ thuận với x?', ['Bảng A', 'Bảng B', 'Bảng C', 'Không bảng nào'], R[1], 'Tỉ lệ thuận thì tỉ số y : x ở mọi cột phải bằng nhau. Ở bảng ' + 'ABC'[R[1]] + ' các tỉ số đều bằng ' + vn(k) + '. Hai bảng kia tỉ số y : x thay đổi, dù y có tăng hay giảm.', { v: R[0], k: X.join() + k + X2.join() });
  }
  function b22_gia() {
    var T = pick([['cam', 'kg', [25, 30, 35, 40, 45]], ['vải may áo', 'm', [60, 75, 80, 90, 120]], ['gạo', 'kg', [18, 20, 22, 25]], ['vở', 'quyển', [6, 7, 8, 9, 12]]]), g = pick(T[2]) * 1000, a = rnd(2, 6), c = rnd(2, 12), d = rnd(3, 15); if (a === c || c === d || a === d) return b22_gia();
    return buoc('Mua ' + a + ' ' + T[1] + ' ' + T[0] + ' hết ' + vn(a * g) + ' đồng. Với cùng loại đó:', ['Mua ' + c + ' ' + T[1] + ' hết ' + b(c * g) + ' đồng', 'Có ' + vn(d * g) + ' đồng thì mua được ' + b(d) + ' ' + T[1]], 'Số ' + (T[1] === 'm' ? 'mét' : T[1]) + ' và số tiền là hai đại lượng tỉ lệ thuận. Giá mỗi ' + (T[1] === 'm' ? 'mét' : T[1]) + ': ' + vn(a * g) + ' : ' + a + ' = ' + vn(g) + ' (đồng). ' + c + ' · ' + vn(g) + ' = ' + vn(c * g) + ' (đồng); ' + vn(d * g) + ' : ' + vn(g) + ' = ' + d + ' (' + T[1] + ').', { am: 0 });
  }
  function b22_nguoc() {
    var p = nguyenTo(9), a = Math.random() < .5 ? 1 : -1, n = p[0] * a, m = p[1], x = m * rnd(2, 5);
    return buoc('Biết y tỉ lệ thuận với x theo hệ số tỉ lệ ' + ps(n, m) + '.' + GHI, ['Khi x = ' + x + ' thì y = ' + b(n * x / m), 'x tỉ lệ thuận với y theo hệ số tỉ lệ ' + op(n < 0 ? -m : m, p[0])], 'y = ' + ps(n, m) + 'x nên khi x = ' + x + ' thì y = ' + vn(n * x / m) + '. Đảo lại x = y : ' + (n < 0 ? '(' + ps(n, m) + ')' : ps(n, m)) + ' = ' + ps(n < 0 ? -m : m, p[0]) + 'y, hệ số là số nghịch đảo.');
  }
  var TL = [['Số quyển vở cùng loại và số tiền phải trả', 0], ['Quãng đường và thời gian khi đi với vận tốc không đổi', 0], ['Chu vi và cạnh của hình vuông', 0], ['Khối lượng và thể tích của cùng một chất', 0], ['Số thóc và số gạo xay được', 0], ['Vận tốc và thời gian đi hết cùng một quãng đường', 1], ['Số người và số ngày làm xong cùng một việc', 1], ['Chiều dài và chiều rộng các hình chữ nhật cùng diện tích', 1], ['Số vòi nước như nhau và thời gian làm đầy bể', 1], ['Tuổi và chiều cao của một người', 2], ['Diện tích và cạnh của hình vuông', 2], ['Điểm Toán và điểm Văn của một bạn', 2]];
  function b22_nhan() {
    var L = lay(TL.filter(function (x) { return x[1] === 0; }), 3).concat(lay(TL.filter(function (x) { return x[1] === 1; }), 1), lay(TL.filter(function (x) { return x[1] === 2; }), 2));
    return nhom('Xếp các cặp đại lượng vào nhóm đúng:', ['Tỉ lệ thuận', 'Không tỉ lệ thuận'], L.map(function (x) { return [x[0], x[1] ? 1 : 0]; }), 'Tỉ lệ thuận: đại lượng này gấp lên bao nhiêu lần thì đại lượng kia cũng gấp lên bấy nhiêu lần. Cạnh hình vuông gấp 2 thì diện tích gấp 4 nên không phải tỉ lệ thuận.');
  }
  function b22_day() {
    var T = pick([['Dây đồng', 5, 40, 'g'], ['Dây thép', 4, 100, 'g'], ['Cuộn vải', 3, 450, 'g'], ['Sợi cáp', 2, 250, 'g']]), l = rnd(3, 15) * 10, m = T[2] * l / T[1] / 1000, L2 = rnd(2, 9) * 20 * T[1]; if (r2(m) !== m || Math.round(m * 100) !== m * 100) return b22_day();
    return buoc(T[0] + ' dài ' + T[1] + ' m nặng ' + T[2] + ' g. Cùng loại đó:', ['Mỗi mét nặng ' + b(T[2] / T[1]) + ' g', 'Đoạn dài ' + l + ' m nặng ' + b(m) + ' kg', 'Muốn có ' + vn(L2 * T[2] / T[1] / 1000) + ' kg thì cần ' + b(L2) + ' m'], 'Khối lượng tỉ lệ thuận với chiều dài. ' + l + ' m nặng ' + vn(l * T[2] / T[1]) + ' g = ' + vn(m) + ' kg. Ngược lại: ' + vn(L2 * T[2] / T[1]) + ' g : ' + vn(T[2] / T[1]) + ' g = ' + vn(L2) + ' (m).', { comma: 1, am: 0 });
  }
  function b22_bacCau() {
    var a = heSo(), c = pick([2, 3, 4, 5, -2, -3]), x = pick([2, 4, 6, -2, -4]), k = a * c;
    return buoc('y tỉ lệ thuận với x theo hệ số ' + vn(a) + ', z tỉ lệ thuận với y theo hệ số ' + vn(c) + '.', ['z tỉ lệ thuận với x theo hệ số ' + b(k), 'Khi x = ' + vn(x) + ' thì y = ' + b(a * x) + ', z = ' + b(k * x)], 'z = ' + vn(c) + 'y = ' + vn(c) + ' · ' + ngoac(a) + 'x = ' + (k === 1 ? '' : k === -1 ? '−' : vn(k)) + 'x. Khi x = ' + vn(x) + ' thì y = ' + vn(a * x) + ' và z = ' + vn(k * x) + '. Nhân hai hệ số với nhau, không cộng.', { comma: 1 });
  }
  function b22_hieu() {
    var k = pick([2, 3, 4, 5, 6, -2, -3, -4]), d = rnd(2, 9), s = Math.random() < .5, x = rnd(2, 10), x1 = rnd(3, 9), x2 = x1 + d;
    return buoc('x và y tỉ lệ thuận, x₁, x₂ là hai giá trị của x, y₁, y₂ là hai giá trị tương ứng của y. Biết ' + (s ? 'x₁ + x₂ = ' + (x1 + x2) + ' và y₁ + y₂ = ' + vn(k * (x1 + x2)) : 'x₂ − x₁ = ' + d + ' và y₂ − y₁ = ' + vn(k * d)) + '.', ['Hệ số tỉ lệ của y đối với x: k = ' + b(k), 'Khi x = ' + x + ' thì y = ' + b(k * x)], 'Theo tính chất dãy tỉ số bằng nhau: y₁ : x₁ = y₂ : x₂ = ' + (s ? '(y₁ + y₂) : (x₁ + x₂) = ' + vn(k * (x1 + x2)) + ' : ' + (x1 + x2) : '(y₂ − y₁) : (x₂ − x₁) = ' + vn(k * d) + ' : ' + d) + ' = ' + vn(k) + '. Khi x = ' + x + ' thì y = ' + vn(k * x) + '.');
  }
  function b22_vonLai() {
    var r = boBa(9), s = r[0] + r[1] + r[2], k = rnd(2, 12) * 5, m = Math.max.apply(null, r), n = Math.min.apply(null, r);
    return buoc('Ba người góp vốn theo tỉ lệ ' + r.join(' : ') + '. Cuối năm lãi ' + vn(s * k) + ' triệu đồng, chia theo tỉ lệ góp vốn. Tính:', ['Mỗi phần: ' + vn(s * k) + ' : ' + b(s) + ' = ' + b(k) + ' triệu đồng', 'Ba người lần lượt nhận: ' + r.map(function (x) { return b(x * k); }).join(' ; ') + ' triệu đồng', 'Người nhận nhiều nhất hơn người nhận ít nhất ' + b((m - n) * k) + ' triệu đồng'], 'Tiền lãi tỉ lệ thuận với tiền vốn. Tổng ' + s + ' phần ứng với ' + vn(s * k) + ' triệu đồng, mỗi phần ' + k + ' triệu đồng. Phần hơn: ' + (m - n) + ' · ' + k + ' = ' + (m - n) * k + ' (triệu đồng).', { am: 0 });
  }
  function b22_banhRang() {
    var t = rnd(2, 11) * 5;
    return buoc('Kim phút quay một vòng (360°) trong 60 phút, kim giờ quay một vòng trong 12 giờ. Trong ' + t + ' phút:', ['Kim phút quay được: 360° : 60 · ' + t + ' = ' + b(6 * t) + '°', 'Mỗi giờ kim giờ quay: 360° : 12 = ' + b(30) + '°', 'Trong ' + t + ' phút kim giờ quay được: ' + b(t / 2) + '°'], 'Góc quay tỉ lệ thuận với thời gian. Kim phút mỗi phút quay 6°. Kim giờ mỗi giờ quay 30° nên mỗi phút quay 0,5°, trong ' + t + ' phút quay ' + vn(t / 2) + '°.', { comma: 1, am: 0 });
  }
  function b22_gao() {
    var p = pick([60, 62, 65, 68, 70]), t = rnd(2, 9), m = rnd(2, 9) * p; return buoc('Cứ xay 100 kg thóc thì được ' + p + ' kg gạo. Tính:', ['Xay ' + t + ' tạ thóc được ' + b(t * p) + ' kg gạo', 'Muốn có ' + m + ' kg gạo thì cần ' + b(m / p * 100) + ' kg thóc', 'Số cám, trấu khi xay ' + t + ' tạ thóc: ' + b(t * (100 - p)) + ' kg'], 'Số gạo tỉ lệ thuận với số thóc. ' + t + ' tạ = ' + t * 100 + ' kg thóc được ' + t + ' · ' + p + ' = ' + t * p + ' (kg gạo). ' + m + ' kg gạo gấp ' + m / p + ' lần ' + p + ' kg nên cần ' + m / p * 100 + ' kg thóc. Phần còn lại là cám, trấu: ' + t * 100 + ' − ' + t * p + ' = ' + t * (100 - p) + ' (kg).', { am: 0 });
  }
  function b22_canhTG() {
    var r = pick([[3, 4, 5], [4, 5, 6], [5, 6, 7], [2, 3, 4], [5, 12, 13]]), s = r[0] + r[1] + r[2], k = rnd(2, 9), z = rnd(0, 1);
    return z ? buoc('Tam giác có ba cạnh tỉ lệ với ' + r.join('; ') + ' và chu vi ' + s * k + ' cm. Tính ba cạnh từ ngắn đến dài:', ['Mỗi phần: ' + b(k) + ' cm', 'Ba cạnh: ' + r.map(function (x) { return b(x * k); }).join(' ; ') + ' cm'], 'Tổng số phần: ' + s + ', ứng với ' + s * k + ' cm nên mỗi phần ' + k + ' cm. Ba cạnh: ' + r.map(function (x) { return x * k; }).join(' cm, ') + ' cm.', { am: 0 })
      : buoc('Tam giác có ba cạnh tỉ lệ với ' + r.join('; ') + '. Cạnh dài nhất hơn cạnh ngắn nhất ' + (r[2] - r[0]) * k + ' cm. Tính:', ['Mỗi phần: ' + b(k) + ' cm', 'Ba cạnh từ ngắn đến dài: ' + r.map(function (x) { return b(x * k); }).join(' ; ') + ' cm', 'Chu vi: ' + b(s * k) + ' cm'], 'Hiệu số phần: ' + r[2] + ' − ' + r[0] + ' = ' + (r[2] - r[0]) + ', ứng với ' + (r[2] - r[0]) * k + ' cm nên mỗi phần ' + k + ' cm. Chu vi: ' + s + ' · ' + k + ' = ' + s * k + ' (cm).', { am: 0 });
  }
  function b22_sai() {
    var k = rnd(2, 6), x1 = rnd(3, 8), x2 = rnd(9, 15), z = rnd(0, 3), y1 = k * x1, L = ['y = kx', 'k = ' + y1 + ' : ' + x1 + ' = ' + k, 'y = ' + k + 'x', 'Khi x = ' + x2 + ' thì y = ' + k * x2], e;
    if (z === 0) { L[1] = 'k = ' + y1 + ' · ' + x1 + ' = ' + y1 * x1; L[2] = 'y = ' + y1 * x1 + 'x'; L[3] = 'Khi x = ' + x2 + ' thì y = ' + vn(y1 * x1 * x2); e = 'Dòng 2: với tỉ lệ thuận thì k = y : x = ' + y1 + ' : ' + x1 + ' = ' + k + ', nhân x với y là của tỉ lệ nghịch.'; }
    if (z === 1) { L[2] = 'y = x + ' + k; L[3] = 'Khi x = ' + x2 + ' thì y = ' + (x2 + k); e = 'Dòng 3: hệ số tỉ lệ nhân với x: y = ' + k + 'x, không phải cộng.'; }
    if (z === 2) { L[3] = 'Khi x = ' + x2 + ' thì y = ' + (y1 + x2 - x1); e = 'Dòng 4: thay x = ' + x2 + ' vào y = ' + k + 'x được y = ' + k * x2 + '. x tăng ' + (x2 - x1) + ' đơn vị thì y không tăng ' + (x2 - x1) + ' đơn vị.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng.';
    return thu('x và y tỉ lệ thuận, khi x = ' + x1 + ' thì y = ' + y1 + '. Bài làm sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: x1 + '_' + y1 + z });
  }
  D.t22 = { 2: [b22_heSo, b22_bang, b22_xet, b22_gia, b22_nguoc, b22_nhan, b22_day], 3: [b22_bacCau, b22_hieu, b22_vonLai, b22_banhRang, b22_gao, b22_canhTG, b22_sai] };

  /* ---------- Bài 23. Đại lượng tỉ lệ nghịch ---------- */
  function uoc(a, m) { var o = [], i; for (i = m || 1; i <= a; i++) if (a % i === 0) o.push(i); return o; }
  function b23_heSo() {
    var a = pick([24, 30, 36, 40, 48, 60, 72]) * (Math.random() < .35 ? -1 : 1), U = uoc(Math.abs(a), 2).filter(function (x) { return x <= 20; }), X = lay(U, 3).map(function (x) { return Math.random() < .3 ? -x : x; });
    return buoc('Hai đại lượng x và y tỉ lệ nghịch với nhau. Khi x = ' + vn(X[0]) + ' thì y = ' + vn(a / X[0]) + '.', ['Hệ số tỉ lệ: a = x · y = ' + b(a), 'Khi x = ' + vn(X[1]) + ' thì y = ' + b(a / X[1]), 'Khi y = ' + vn(a / X[2]) + ' thì x = ' + b(X[2])], 'Tỉ lệ nghịch thì tích x · y luôn không đổi: ' + vn(X[0]) + ' · ' + ngoac(a / X[0]) + ' = ' + vn(a) + '. Khi x = ' + vn(X[1]) + ': y = ' + vn(a) + ' : ' + ngoac(X[1]) + ' = ' + vn(a / X[1]) + '. Khi y = ' + vn(a / X[2]) + ': x = ' + vn(a) + ' : ' + ngoac(a / X[2]) + ' = ' + vn(X[2]) + '.');
  }
  function b23_bang() {
    var a = pick([24, 36, 48, 60, 72, -24, -36, -60]), X = lay(uoc(Math.abs(a), 2).filter(function (x) { return x <= 24; }), 4).sort(function (x, y) { return x - y; }), Y = X.map(function (x) { return a / x; }), an = pick([1, 2]);
    return buoc('x và y là hai đại lượng tỉ lệ nghịch. Tìm các số còn thiếu trong bảng:', ['Hệ số tỉ lệ: x · y = ' + b(a), 'Số thứ nhất còn thiếu (ở hàng y): ' + b(Y[an]), 'Số thứ hai còn thiếu (ở hàng x): ' + b(X[3])], 'Lấy cột đã đủ hai số để tính tích: ' + X[0] + ' · ' + ngoac(Y[0]) + ' = ' + vn(a) + '. Muốn tìm số còn thiếu thì lấy ' + vn(a) + ' chia cho số đã biết trong cột đó.', { v: bangSL([['x'].concat(X.map(function (x, i) { return i === 3 ? '?' : vn(x); })), ['y'].concat(Y.map(function (y, i) { return i === an ? '?' : vn(y); }))], 1) });
  }
  function b23_xet() {
    var a = pick([24, 36, 48, 60]), X = lay(uoc(a, 2).filter(function (x) { return x <= 15; }), 3).sort(function (x, y) { return x - y; }), X2 = [2, 4, 6].map(function (x) { return x + rnd(0, 1); }), k = rnd(2, 5), t = rnd(12, 18), X3 = lay([1, 2, 3, 4, 5, 6, 7, 8], 3).sort(function (x, y) { return x - y; }), R = baBang([X, X.map(function (x) { return a / x; })], [[X2, X2.map(function (x) { return k * x; })], [X3, X3.map(function (x) { return t - x; })]]);
    return thu('Bảng nào cho biết y tỉ lệ nghịch với x?', ['Bảng A', 'Bảng B', 'Bảng C', 'Không bảng nào'], R[1], 'Tỉ lệ nghịch thì tích x · y ở mọi cột phải bằng nhau. Ở bảng ' + 'ABC'[R[1]] + ' các tích đều bằng ' + a + '. x tăng mà y giảm chưa chắc đã tỉ lệ nghịch, phải thử tích.', { v: R[0], k: a + X.join() + k + t });
  }
  function b23_nguoi() {
    var a = pick([48, 60, 72, 90, 120, 180]), U = lay(uoc(a, 3).filter(function (x) { return x <= 30; }), 3), T = pick([['công nhân', 'làm xong một việc', 'ngày'], ['máy cày cùng loại', 'cày xong một cánh đồng', 'giờ'], ['người thợ', 'xây xong một bức tường', 'ngày']]); if (U.length < 3) return b23_nguoi();
    return buoc(U[0] + ' ' + T[0] + ' ' + T[1] + ' trong ' + a / U[0] + ' ' + T[2] + ' (năng suất như nhau). Tính:', ['Nếu chỉ có 1 ' + T[0] + ' thì cần ' + U[0] + ' · ' + a / U[0] + ' = ' + b(a) + ' ' + T[2], U[1] + ' ' + T[0] + ' làm xong trong ' + b(a / U[1]) + ' ' + T[2], 'Muốn xong trong ' + a / U[2] + ' ' + T[2] + ' thì cần ' + b(U[2]) + ' ' + T[0]], 'Càng nhiều người (máy) thì thời gian càng ít, tích của chúng không đổi và bằng ' + a + '. ' + a + ' : ' + U[1] + ' = ' + a / U[1] + ' (' + T[2] + '); ' + a + ' : ' + a / U[2] + ' = ' + U[2] + '.', { am: 0 });
  }
  function b23_vanToc() {
    var T = pick([[40, 60, 120], [30, 45, 90], [50, 40, 200], [36, 48, 144], [12, 15, 60], [45, 60, 180], [40, 50, 200], [60, 80, 240], [30, 40, 120]]), v = T[0], w = T[1], s = T[2] * pick([1, 1, 2]), t1 = s / v, t2 = s / w; if (r2(t1) !== t1 || r2(t2) !== t2) return b23_vanToc();
    return buoc('Đi từ A đến B với vận tốc ' + v + ' km/h hết ' + vn(t1) + ' giờ. Lúc về đi với vận tốc ' + w + ' km/h trên cùng con đường.', ['Quãng đường AB dài ' + b(s) + ' km', 'Thời gian lúc về: ' + b(t2) + ' giờ', 'So sánh: thời gian lúc đi {' + (t1 < t2 ? '<' : '>') + '} thời gian lúc về'], 'Cùng một quãng đường thì vận tốc và thời gian tỉ lệ nghịch: ' + v + ' · ' + vn(t1) + ' = ' + w + ' · t. Suy ra t = ' + s + ' : ' + w + ' = ' + vn(t2) + ' (giờ). Đi nhanh hơn thì hết ít thời gian hơn.', { comma: 1, am: 0, dau: '<=>' });
  }
  function b23_nhan() {
    var L = lay(TL.filter(function (x) { return x[1] === 0; }), 2).concat(lay(TL.filter(function (x) { return x[1] === 1; }), 3), lay(TL.filter(function (x) { return x[1] === 2; }), 1));
    return nhom('Xếp các cặp đại lượng vào nhóm đúng:', ['Tỉ lệ thuận', 'Tỉ lệ nghịch', 'Không phải hai loại đó'], L.map(function (x) { return x.slice(); }), 'Gấp cùng số lần là tỉ lệ thuận. Đại lượng này gấp lên bao nhiêu lần mà đại lượng kia giảm đi bấy nhiêu lần là tỉ lệ nghịch.');
  }
  function b23_mua() {
    var T = pick([['quyển vở', [6, 8, 9, 10, 12, 15]], ['chiếc bút', [4, 5, 6, 8, 10, 12]], ['hộp sữa', [6, 7, 8, 9, 12]], ['cái bánh', [5, 6, 8, 10, 12, 15]]]), g = lay(T[1], 2), M = lcm(g[0], g[1]) * rnd(1, 4), n = M / g[0], m = M / g[1]; if (n > 60 || m > 60 || n < 4 || m < 4) return b23_mua();
    return sod('Số tiền mang theo vừa đủ mua ' + n + ' ' + T[0] + ' loại ' + vn(g[0] * 1000) + ' đồng. Nếu mua loại ' + vn(g[1] * 1000) + ' đồng thì được bao nhiêu ' + T[0] + '?', m, T[0].split(' ')[0], 'Số tiền không đổi nên số lượng và giá tiền tỉ lệ nghịch: ' + n + ' · ' + vn(g[0] * 1000) + ' = ' + vn(M * 1000) + ' (đồng). ' + vn(M * 1000) + ' : ' + vn(g[1] * 1000) + ' = ' + m + '.', '', { key: 'b23m' + T[0] + n + g.join() });
  }
  function b23_them() {
    var a = pick([120, 180, 240, 300, 360]), U = uoc(a, 8).filter(function (x) { return x <= 60 && a / x >= 4; }), x = pick(U), y = pick(U); if (y === x) return b23_them();
    return buoc('Theo kế hoạch, ' + x + ' công nhân làm xong một công trình trong ' + a / x + ' ngày. Thực tế ' + (y > x ? 'có thêm ' + (y - x) : 'phải bớt đi ' + (x - y)) + ' công nhân (năng suất như nhau). Tính:', ['Số công nhân thực tế: ' + b(y), 'Số ngày làm thực tế: ' + x + ' · ' + a / x + ' : ' + b(y) + ' = ' + b(a / y), 'Công trình xong ' + (y > x ? 'sớm' : 'muộn') + ' hơn kế hoạch ' + b(Math.abs(a / x - a / y)) + ' ngày'], 'Số người và số ngày tỉ lệ nghịch nên tích không đổi: ' + x + ' · ' + a / x + ' = ' + a + '. ' + a + ' : ' + y + ' = ' + a / y + ' (ngày). Chênh lệch ' + Math.abs(a / x - a / y) + ' ngày.', { am: 0 });
  }
  function b23_baDoi() {
    var d = pick([[4, 6, 8], [3, 4, 6], [2, 3, 4], [4, 5, 10], [3, 5, 6], [4, 6, 12], [5, 6, 10]]), M = lcm(lcm(d[0], d[1]), d[2]), p = d.map(function (x) { return M / x; }), g = gcd(gcd(p[0], p[1]), p[2]), k, z; p = p.map(function (x) { return x / g; }); k = rnd(1, 5); z = p[0] - p[1];
    return buoc('Ba đội máy cày làm trên ba cánh đồng có diện tích như nhau. Đội I xong trong ' + d[0] + ' ngày, đội II trong ' + d[1] + ' ngày, đội III trong ' + d[2] + ' ngày. Đội I có nhiều hơn đội II ' + z * k + ' máy (các máy như nhau). Tính số máy mỗi đội:', ['Số máy ba đội tỉ lệ với ' + p.map(function (x, i) { return i ? b(x) : x; }).join(' ; '), 'Mỗi phần: ' + z * k + ' : ' + b(z) + ' = ' + b(k) + ' máy', 'Đội I: ' + b(p[0] * k) + ' ; đội II: ' + b(p[1] * k) + ' ; đội III: ' + b(p[2] * k)], 'Cùng khối lượng việc thì số máy tỉ lệ nghịch với số ngày: ' + d.map(function (x, i) { return x + 'xyz'[i]; }).join(' = ') + '. Suy ra x, y, z tỉ lệ với ' + p.join(', ') + '. Thử lại: ' + d.map(function (x, i) { return x + ' · ' + p[i] * k; }).join(' = ') + '.', { am: 0 });
  }
  function b23_bepAn() {
    var n = rnd(6, 15) * 10, d = rnd(15, 30), t = rnd(3, 10), c = d - t, m = pick([-30, -20, 20, 30, 40, 50, 60]), y = n * c / (n + m); if (!Number.isInteger(y) || n + m < 40 || y < 3 || y === c) return b23_bepAn();
    return buoc('Bếp ăn có đủ gạo cho ' + n + ' người ăn trong ' + d + ' ngày. Sau ' + t + ' ngày thì ' + (m > 0 ? 'có thêm ' + m + ' người đến' : 'có ' + -m + ' người chuyển đi') + ' (mức ăn như nhau). Số gạo còn lại đủ ăn trong bao nhiêu ngày?', ['Số gạo còn lại đủ cho ' + n + ' người ăn trong ' + b(c) + ' ngày', 'Số người ăn lúc sau: ' + b(n + m), 'Số ngày ăn hết: ' + n + ' · ' + b(c) + ' : ' + b(n + m) + ' = ' + b(y) + ' ngày'], 'Phải trừ ' + t + ' ngày đã ăn trước. Từ lúc đó, số người và số ngày tỉ lệ nghịch: ' + n + ' · ' + c + ' = ' + vn(n * c) + ', chia cho ' + (n + m) + ' người được ' + y + ' ngày.', { am: 0 });
  }
  function b23_bacCau() {
    var a = pick([12, 18, 20, 24, 30, 36]), U = uoc(a, 2), k = pick([2, 3, 4, 5, 6]), c = a * k, x = pick(uoc(a, 2)); if (a / x < 2) return b23_bacCau();
    return buoc('y tỉ lệ nghịch với x theo hệ số ' + a + ', z tỉ lệ nghịch với y theo hệ số ' + c + '.', ['Khi x = ' + x + ' thì y = ' + b(a / x) + ', z = ' + b(c / (a / x)), 'z tỉ lệ thuận với x theo hệ số ' + b(k)], 'y = ' + a + ' : x và z = ' + c + ' : y. Thay vào: z = ' + c + ' · x : ' + a + ' = ' + k + 'x. Vậy z và x tỉ lệ thuận: hai lần tỉ lệ nghịch thì thành tỉ lệ thuận.', { am: 0 });
  }
  function b23_banhRang() {
    var a = pick([[40, 24], [60, 45], [48, 36], [36, 20], [50, 20], [54, 24], [80, 32]]), g = gcd(a[0], a[1]), k = rnd(2, 8), n = a[1] / g * k, m = a[0] / g * k;
    return buoc('Hai bánh răng khớp nhau. Bánh lớn có ' + a[0] + ' răng, bánh nhỏ có ' + a[1] + ' răng. Khi bánh lớn quay ' + n + ' vòng thì:', ['Số răng bánh lớn đã đi qua: ' + b(a[0] * n), 'Bánh nhỏ quay được ' + b(m) + ' vòng'], 'Hai bánh khớp nhau nên số răng đi qua bằng nhau, số vòng quay tỉ lệ nghịch với số răng: ' + a[0] + ' · ' + n + ' = ' + a[1] + ' · x. Suy ra x = ' + vn(a[0] * n) + ' : ' + a[1] + ' = ' + m + ' (vòng).', { am: 0 });
  }
  function b23_haiXe() {
    var v = pick([[40, 60], [40, 50], [45, 60], [30, 40], [50, 60], [36, 45], [48, 60], [12, 15]]), l = lcm(v[0], v[1]) * pick([1, 2, 1]), t1 = l / v[0], t2 = l / v[1]; if (t1 > 12) return b23_haiXe(); var g = gcd(v[0], v[1]);
    return buoc('Hai xe cùng đi từ A đến B, xe thứ nhất đi ' + v[0] + ' km/h, xe thứ hai đi ' + v[1] + ' km/h. Xe thứ nhất đi hết nhiều hơn xe thứ hai ' + (t1 - t2) + ' giờ. Tính:', ['Thời gian hai xe tỉ lệ với ' + v[1] / g + ' và ' + b(v[0] / g), 'Xe thứ nhất đi hết ' + b(t1) + ' giờ, xe thứ hai đi hết ' + b(t2) + ' giờ', 'Quãng đường AB dài ' + b(l) + ' km'], 'Vận tốc và thời gian tỉ lệ nghịch: ' + v[0] + ' · t₁ = ' + v[1] + ' · t₂. Hiệu ' + (v[1] - v[0]) / g + ' phần ứng với ' + (t1 - t2) + ' giờ. t₁ = ' + t1 + ', t₂ = ' + t2 + '. Quãng đường: ' + v[0] + ' · ' + t1 + ' = ' + l + ' (km).', { am: 0 });
  }
  function b23_sai() {
    var z = rnd(0, 3), a = pick([48, 60, 72, 90, 120]), U = lay(uoc(a, 4).filter(function (x) { return x <= 24; }), 2), x = U[0], y = U[1], L = ['Gọi số ngày cần tìm là x', 'Số người và số ngày tỉ lệ nghịch', x + ' · ' + a / x + ' = ' + y + ' · x', 'x = ' + a + ' : ' + y + ' = ' + a / y], e; if (x * y > 400 || a / y === a / x) return b23_sai();
    if (z === 0) { L[1] = 'Số người và số ngày tỉ lệ thuận'; L[2] = 'x : ' + y + ' = ' + a / x + ' : ' + x; L[3] = 'x = ' + frT.apply(null, fr(a / x * y, x)); e = 'Dòng 2: càng nhiều người thì càng ít ngày nên hai đại lượng tỉ lệ nghịch.'; }
    if (z === 1) { L[2] = x + ' + ' + a / x + ' = ' + y + ' + x'; L[3] = 'x = ' + vn(x + a / x - y); e = 'Dòng 3: tỉ lệ nghịch thì tích không đổi, không phải tổng không đổi.'; }
    if (z === 2) { L[3] = 'x = ' + a + ' · ' + y + ' = ' + vn(a * y); e = 'Dòng 4: ' + y + ' · x = ' + a + ' thì x = ' + a + ' : ' + y + ' = ' + a / y + ', phải chia.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng, cần ' + a / y + ' ngày.';
    return thu(x + ' người làm xong một việc trong ' + a / x + ' ngày. Hỏi ' + y + ' người làm xong trong mấy ngày? Bài làm sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (t, i) { return (i + 1) + '. ' + t; }).join('<br>')), k: U.join() + a + z });
  }
  D.t23 = { 2: [b23_heSo, b23_bang, b23_xet, b23_nguoi, b23_vanToc, b23_nhan, b23_mua], 3: [b23_them, b23_baDoi, b23_bepAn, b23_bacCau, b23_banhRang, b23_haiXe, b23_sai] };

  /* ===== BIỂU THỨC, ĐA THỨC ===== hệ số ghi thành mảng [a0, a1, a2…] (chỉ số là số mũ) */
  var MU2 = ['', '', '²', '³', '⁴', '⁵', '⁶', '⁷'];
  function xm(i) { return i === 0 ? '' : i === 1 ? 'x' : 'x' + m1(i); }
  function hang(c, i) { return (Math.abs(c) === 1 && i ? '' : vn(Math.abs(c))) + xm(i); }
  function da(c) { var s = ''; for (var i = c.length - 1; i >= 0; i--) if (c[i]) s += (s ? (c[i] < 0 ? ' − ' : ' + ') : (c[i] < 0 ? '−' : '')) + hang(c[i], i); return s || '0'; }
  function dn(c) { return '(' + da(c) + ')'; }
  function daO(c) { var o = []; for (var i = c.length - 1; i >= 0; i--) o.push((o.length ? '(' + b(c[i]) + ')' : b(c[i])) + xm(i)); return o.join(' + '); }   /* mỗi hệ số một ô, kể cả hệ số 0 */
  function gt(c, x) { return c.reduceRight(function (s, a) { return s * x + a; }, 0); }
  function congD(p, q, k) { k = k === undefined ? 1 : k; var n = Math.max(p.length, q.length), o = []; for (var i = 0; i < n; i++) o.push((p[i] || 0) + k * (q[i] || 0)); return o; }
  function nhanD(p, q) { var o = Array(p.length + q.length - 1).fill(0); p.forEach(function (a, i) { q.forEach(function (d, j) { o[i + j] += a * d; }); }); return o; }
  function daNN(n, m) { var c = []; for (var i = 0; i < n; i++) c.push(rnd(-m, m)); c.push(khac0(-Math.min(m, 5), Math.min(m, 5))); return c; }   /* đa thức bậc n */
  function khongKhuyet(c) { return c.every(function (x) { return x; }); }
  var OAM = ' <small>(ô có thể là số âm)</small>';

  /* ---------- Bài 24. Biểu thức đại số ---------- */
  function b24_viet() {
    var a = rnd(2, 6), c = (a - 2 + rnd(1, 4)) % 5 + 2, L = lay([['Tổng của ' + a + ' lần x và ' + c + ' lần y', a + 'x + ' + c + 'y'], ['Tích của ' + a + ' và tổng của x với y', a + '(x + y)'], ['Bình phương của hiệu x và y', '(x − y)²'], ['Hiệu các bình phương của x và y', 'x² − y²'], ['Tích của x với hiệu của y và ' + c, 'x(y − ' + c + ')'], ['Hiệu của tích x, y và ' + c, 'xy − ' + c]], 4);
    return noi('Nối cách nói bằng lời với biểu thức đại số:', L, 'Từ đứng đầu (tổng, hiệu, tích, bình phương) là phép tính làm sau cùng. Phép cộng, trừ phải làm trước phép nhân hay bình phương thì đặt trong ngoặc. ' + L.map(function (x) { return x[0] + ': ' + x[1]; }).join('; ') + '.');
  }
  function b24_giaTri() {
    var c = [khac0(-9, 9), khac0(-6, 6), khac0(-4, 5)], x = khac0(-5, 5); if (Math.abs(x) < 2 || Math.abs(c[2]) < 2 || Math.abs(c[1]) < 2) return b24_giaTri();
    return buoc('Tính giá trị của biểu thức <b>' + da(c) + '</b> tại x = ' + vn(x) + ':', ['x² = ' + mu(ngoac(x), 2) + ' = ' + b(x * x), vn(c[2]) + 'x² = ' + b(c[2] * x * x) + ' ; ' + vn(c[1]) + 'x = ' + b(c[1] * x), 'Giá trị của biểu thức: ' + b(gt(c, x))], 'Thay x = ' + vn(x) + (x < 0 ? ' (nhớ đặt trong ngoặc)' : '') + ': ' + vn(c[2] * x * x) + cong(c[1] * x) + cong(c[0]) + ' = ' + vn(gt(c, x)) + '.');
  }
  function b24_haiBien() {
    var a = rnd(2, 5), c = rnd(2, 5), x = khac0(-6, 6), y = khac0(-6, 6), d = Math.random() < .5; if (x === y || Math.abs(x) < 2) return b24_haiBien(); var r = d ? a * x * x - c * y : a * x * y + c * x;
    return buoc('Tính giá trị của biểu thức <b>' + (d ? a + 'x² − ' + c + 'y' : a + 'xy + ' + c + 'x') + '</b> tại x = ' + vn(x) + ', y = ' + vn(y) + ':', d ? [a + 'x² = ' + a + ' · ' + mu(ngoac(x), 2) + ' = ' + b(a * x * x), c + 'y = ' + b(c * y), 'Giá trị: ' + b(r)] : [a + 'xy = ' + b(a * x * y), c + 'x = ' + b(c * x), 'Giá trị: ' + b(r)], d ? 'Lấy ' + vn(a * x * x) + ' − ' + ngoac(c * y) + ' = ' + vn(r) + '.' : a + ' · ' + ngoac(x) + ' · ' + ngoac(y) + ' = ' + vn(a * x * y) + ', cộng với ' + ngoac(c * x) + ' được ' + vn(r) + '.');
  }
  function b24_hinh() {
    var d = rnd(2, 9), x = rnd(3, 15), k = rnd(0, 1), m = rnd(2, 4);
    return k ? buoc('Hình chữ nhật có chiều rộng x (cm), chiều dài hơn chiều rộng ' + d + ' cm.', ['Chiều dài: x + ' + b(d), 'Chu vi: ' + b(4) + 'x + ' + b(2 * d), 'Khi x = ' + x + ' thì chu vi là ' + b(4 * x + 2 * d) + ' cm'], 'Chu vi: 2 · (x + x + ' + d + ') = 4x + ' + 2 * d + '. Thay x = ' + x + ': 4 · ' + x + ' + ' + 2 * d + ' = ' + (4 * x + 2 * d) + ' (cm).', { am: 0 })
      : buoc('Hình chữ nhật có chiều rộng x (cm), chiều dài gấp ' + m + ' lần chiều rộng.', ['Chiều dài: ' + b(m) + 'x', 'Chu vi: ' + b(2 * m + 2) + 'x ; diện tích: ' + b(m) + 'x²', 'Khi x = ' + x + ' thì diện tích là ' + b(m * x * x) + ' cm²'], 'Chu vi: 2 · (x + ' + m + 'x) = ' + (2 * m + 2) + 'x. Diện tích: x · ' + m + 'x = ' + m + 'x². Thay x = ' + x + ': ' + m + ' · ' + mu(x, 2) + ' = ' + m * x * x + ' (cm²).', { am: 0 });
  }
  function b24_tien() {
    var T = pick([['kg cam', 'kg xoài', [30, 35, 40, 45], 'nghìn đồng'], ['quyển vở', 'chiếc bút', [5, 7, 8, 9, 12], 'nghìn đồng'], ['vé người lớn', 'vé trẻ em', [40, 60, 80, 50], 'nghìn đồng']]), g = lay(T[2], 2).sort(function (u, v) { return T[0] === 'vé người lớn' ? v - u : 0; }), x = rnd(2, 6), y = rnd(2, 6);
    return buoc('Giá một ' + T[0].replace(/^kg /, 'ki-lô-gam ') + ' là ' + g[0] + ' nghìn đồng, một ' + T[1].replace(/^kg /, 'ki-lô-gam ') + ' là ' + g[1] + ' nghìn đồng. Mua x ' + T[0] + ' và y ' + T[1] + ':', ['Số tiền phải trả: ' + b(g[0]) + 'x + ' + b(g[1]) + 'y (nghìn đồng)', 'Khi x = ' + x + ', y = ' + y + ' thì phải trả ' + b(g[0] * x + g[1] * y) + ' nghìn đồng'], 'Tiền mỗi loại bằng giá nhân số lượng, rồi cộng lại: ' + g[0] + ' · ' + x + ' + ' + g[1] + ' · ' + y + ' = ' + (g[0] * x + g[1] * y) + ' (nghìn đồng).', { am: 0 });
  }
  function b24_thuGon() {
    var a = rnd(2, 9), c = khac0(-9, 9), d = khac0(-9, 9), e = khac0(-9, 9); if (!(a + d) || Math.abs(a + d) === 1 || !(c + e) || Math.abs(d) === 1) return b24_thuGon(); var x = khac0(-9, 9), k = a + d, h = c + e;
    return buoc('Thu gọn biểu thức <b>' + a + 'x' + cong(c) + (d < 0 ? ' − ' : ' + ') + Math.abs(d) + 'x' + cong(e) + '</b> rồi tính giá trị tại x = ' + vn(x) + ':' + OAM, ['Thu gọn: ' + b(k) + 'x + (' + b(h) + ')', 'Tại x = ' + vn(x) + ' giá trị là ' + b(k * x + h)], 'Gộp các phần có x với nhau, các số với nhau: ' + a + 'x' + (d < 0 ? ' − ' : ' + ') + Math.abs(d) + 'x = ' + vn(k) + 'x; ' + vn(c) + cong(e) + ' = ' + vn(h) + '. Tại x = ' + vn(x) + ': ' + vn(k) + ' · ' + ngoac(x) + cong(h) + ' = ' + vn(k * x + h) + '.');
  }
  function b24_bang() {
    var x = khac0(-4, 6), v = rnd(2, 20), D1 = [], S1 = [], z = 0; if (Math.abs(x) < 2) return b24_bang(); v = pick([x * x, 2 * x * x, x * x + 1, 3 * x + 10]);
    [[[0, 0, 1], 0], [[v - 2 * x, 2], 0], [[v - 5 * x, 5], 0], [[v + 3 * x, -3], 0], [[v - x * x, 0, 1], 0]].forEach(function (p) { if (gt(p[0], x) === v && Math.abs(p[0][0]) < 40) D1.push(da(p[0])); });
    while (S1.length < 3 && z++ < 200) { var c = [rnd(-9, 15), khac0(-5, 5)], t = da(c); if (gt(c, x) !== v && S1.indexOf(t) < 0) S1.push(t); } D1 = D1.filter(function (t, i) { return D1.indexOf(t) === i; }); if (D1.length < 2 || S1.length < 3) return b24_bang(); D1 = lay(D1, 2);
    return nhieu('Biểu thức nào có giá trị bằng <b>' + vn(v) + '</b> tại x = ' + vn(x) + '?', D1, S1, 'Thay x = ' + vn(x) + ' vào từng biểu thức' + (x < 0 ? ', nhớ đặt số âm trong ngoặc' : '') + '. Các biểu thức có giá trị ' + vn(v) + ' là: ' + D1.join('; ') + '.');
  }
  function b24_taxi() {
    var m = pick([10, 12, 15, 20]), g = pick([11, 12, 13, 14, 15]), x = rnd(4, 18), y = rnd(5, 20); if (x === y) return b24_taxi();
    return buoc('Một hãng taxi tính ' + m + ' nghìn đồng cho ki-lô-mét đầu tiên, từ ki-lô-mét thứ hai mỗi ki-lô-mét ' + g + ' nghìn đồng. Khách đi x ki-lô-mét (x là số tự nhiên lớn hơn 1).', ['Số tiền phải trả: ' + m + ' + ' + g + ' · (x − ' + b(1) + ') nghìn đồng', 'Đi ' + x + ' km phải trả ' + b(m + g * (x - 1)) + ' nghìn đồng', 'Trả ' + (m + g * (y - 1)) + ' nghìn đồng thì đã đi ' + b(y) + ' km'], 'Trừ đi ki-lô-mét đầu tiên còn (x − 1) ki-lô-mét tính giá ' + g + ' nghìn đồng. Với x = ' + x + ': ' + m + ' + ' + g + ' · ' + (x - 1) + ' = ' + (m + g * (x - 1)) + '. Ngược lại: (' + (m + g * (y - 1)) + ' − ' + m + ') : ' + g + ' + 1 = ' + y + ' (km).', { am: 0 });
  }
  function b24_nhom() {
    var s = khac0(-9, 12), k = rnd(2, 7), c = khac0(-9, 9), h = rnd(2, 5), d = Math.random() < .5; if (Math.abs(s) < 2) return b24_nhom();
    return buoc('Biết a ' + (d ? '+' : '−') + ' b = ' + vn(s) + '. Tính giá trị các biểu thức sau mà không cần biết riêng a, b:', [k + 'a ' + (d ? '+' : '−') + ' ' + k + 'b = ' + k + '(a ' + (d ? '+' : '−') + ' b) = ' + b(k * s), k + 'a ' + (d ? '+' : '−') + ' ' + k + 'b' + cong(c) + ' = ' + b(k * s + c), '(a ' + (d ? '+' : '−') + ' b)² = ' + b(s * s)], 'Đặt ' + k + ' ra ngoài ngoặc để xuất hiện a ' + (d ? '+' : '−') + ' b: ' + k + ' · ' + ngoac(s) + ' = ' + vn(k * s) + '. Cộng thêm ' + ngoac(c) + ' được ' + vn(k * s + c) + '. Bình phương: ' + mu(ngoac(s), 2) + ' = ' + s * s + '.');
  }
  function b24_phan() {
    var a = khac0(-5, 6), x, q, m = rnd(2, 5), n; x = a + pick([1, 2, 3, -1, -2, -3]); n = khac0(-9, 9); if ((m * x + n) % (x - a) || x === 0 || m * a + n === 0) return b24_phan();
    return buoc('Cho biểu thức A = ' + FR(da([n, m]), da([-a, 1])) + '.', ['Tại x = ' + vn(x) + ': tử bằng ' + b(m * x + n) + ', mẫu bằng ' + b(x - a), 'Giá trị của A tại x = ' + vn(x) + ' là ' + b((m * x + n) / (x - a)), 'A không tính được khi mẫu bằng 0, tức là x = ' + b(a)], 'Thay x = ' + vn(x) + ' vào cả tử và mẫu rồi chia: ' + vn(m * x + n) + ' : ' + ngoac(x - a) + ' = ' + vn((m * x + n) / (x - a)) + '. Không chia được cho 0 nên phải có x khác ' + vn(a) + '.');
  }
  function b24_que() {
    var T = pick([['tg', 'tam giác', 2, 1], ['vu', 'hình vuông', 3, 1], ['lg', 'hình lục giác', 5, 1]]), n = rnd(8, 20), m = rnd(12, 30), k = T[0] === 'lg' ? 3 : 4; if (n === m) return b24_que();
    return buoc('Xếp que thành dãy ' + T[1] + ' liền nhau như hình (hình vẽ dãy có ' + k + ' ' + T[1] + '). Dãy có n ' + T[1] + ' cần số que là:', [b(T[2]) + 'n + ' + b(1), 'Dãy ' + n + ' ' + T[1] + ' cần ' + b(T[2] * n + 1) + ' que', 'Có ' + (T[2] * m + 1) + ' que thì xếp được dãy ' + b(m) + ' ' + T[1]], T[1].charAt(0).toUpperCase() + T[1].slice(1) + ' đầu tiên cần ' + (T[2] + 1) + ' que, mỗi hình sau chỉ thêm ' + T[2] + ' que vì dùng chung một cạnh. Số que: ' + T[2] + 'n + 1. Với ' + (T[2] * m + 1) + ' que: (' + (T[2] * m + 1) + ' − 1) : ' + T[2] + ' = ' + m + '.', { am: 0, v: V('que', T[0], k) });
  }
  function b24_timX() {
    var x = khac0(-9, 12), a = rnd(2, 9), c = khac0(-15, 15), d = rnd(2, 9); if (a === d) return b24_timX(); var e = (a - d) * x + c; if (!e || Math.abs(e) > 60) return b24_timX();
    return buoc('Tìm x để hai biểu thức <b>' + da([c, a]) + '</b> và <b>' + da([e, d]) + '</b> có giá trị bằng nhau:', ['Đưa các phần có x về vế trái, các số về vế phải: ' + b(a - d) + 'x = ' + b(e - c), 'x = ' + b(x), 'Giá trị chung của hai biểu thức: ' + b(a * x + c)], 'Đưa các phần có x về vế trái, các số về vế phải: ' + a + 'x − ' + d + 'x = ' + vn(e) + (c > 0 ? ' − ' + c : ' + ' + -c) + '. Suy ra x = ' + vn(x) + '. Thử lại cả hai biểu thức đều bằng ' + vn(a * x + c) + '.');
  }
  function b24_catBia() {
    var a = rnd(12, 30), c = rnd(9, a - 2), x = rnd(2, 4); return buoc('Tấm bìa hình chữ nhật dài a (cm), rộng b (cm). Cắt ở mỗi góc một hình vuông cạnh x (cm) rồi gấp thành hộp không nắp.', ['Diện tích bìa còn lại: ab − ' + b(4) + 'x²', 'Khi a = ' + a + ', b = ' + c + ', x = ' + x + ': diện tích còn lại là ' + b(a * c - 4 * x * x) + ' cm²', 'Đáy hộp dài a − ' + b(2) + 'x = ' + b(a - 2 * x) + ' cm'], 'Bốn hình vuông có diện tích 4 · x². Thay số: ' + a + ' · ' + c + ' − 4 · ' + mu(x, 2) + ' = ' + (a * c - 4 * x * x) + ' (cm²). Mỗi đầu cắt đi x nên đáy hộp dài ' + a + ' − 2 · ' + x + ' = ' + (a - 2 * x) + ' (cm).', { am: 0 });
  }
  function b24_sai() {
    var x = -rnd(2, 5), a = rnd(2, 4), c = rnd(2, 6), z = rnd(0, 3), s = a * x * x - c * x, n = -x, L = ['Thay x = −' + n + ': ' + a + ' · (−' + n + ')² − ' + c + ' · (−' + n + ')', '= ' + a + ' · ' + n * n + ' − ' + c + ' · (−' + n + ')', '= ' + a * n * n + ' + ' + c * n, '= ' + s], e;
    if (z === 0) { L[1] = '= ' + a + ' · (−' + n * n + ') − ' + c + ' · (−' + n + ')'; L[2] = '= −' + a * n * n + ' + ' + c * n; L[3] = '= ' + vn(-a * n * n + c * n); e = 'Dòng 2: (−' + n + ')² = ' + n * n + ' là số dương, không phải −' + n * n + '.'; }
    if (z === 1) { L[2] = '= ' + a * n * n + ' − ' + c * n; L[3] = '= ' + vn(a * n * n - c * n); e = 'Dòng 3: trừ đi một tích âm thì thành cộng: − ' + c + ' · (−' + n + ') = + ' + c * n + '.'; }
    if (z === 2) { L[1] = '= (' + a + ' · (−' + n + '))² − ' + c + ' · (−' + n + ')'; L[2] = '= ' + a * a * n * n + ' + ' + c * n; L[3] = '= ' + (a * a * n * n + c * n); e = 'Dòng 2: số mũ 2 chỉ áp dụng cho x, không áp dụng cho ' + a + '. Phải tính (−' + n + ')² trước rồi mới nhân với ' + a + '.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng, giá trị là ' + s + '.';
    return thu('Tính giá trị của ' + a + 'x² − ' + c + 'x tại x = −' + n + '. Bài làm sau sai từ dòng nào?', ['Dòng 1', 'Dòng 2', 'Dòng 3', 'Không dòng nào sai'], [1, 2, 1, 3][z], e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: [x, a, c, z].join() });
  }
  D.t24 = { 2: [b24_viet, b24_giaTri, b24_haiBien, b24_hinh, b24_tien, b24_thuGon, b24_bang], 3: [b24_taxi, b24_nhom, b24_phan, b24_que, b24_timX, b24_catBia, b24_sai] };

  /* ---------- Bài 25. Đa thức một biến ---------- */
  function b25_thuGon() {
    var c = [khac0(-9, 9), khac0(-7, 7), khac0(-5, 6)], u = khac0(-5, 5), v = khac0(-6, 6), H = [[c[2] - u, 2], [c[1] - v, 1], [c[0], 0], [u, 2], [v, 1]]; if (H.some(function (h) { return !h[0]; })) return b25_thuGon(); H = shuffle(H);
    return buoc('Thu gọn và sắp xếp đa thức theo lũy thừa giảm dần của biến:' + OAM + '<br><b>' + H.map(function (h, i) { return (i ? (h[0] < 0 ? ' − ' : ' + ') : h[0] < 0 ? '−' : '') + hang(h[0], h[1]); }).join('') + '</b>', ['= ' + daO(c)], 'Cộng các hệ số của cùng một lũy thừa: x² có hệ số ' + vn(c[2]) + ', x có hệ số ' + vn(c[1]) + ', số hạng tự do ' + vn(c[0]) + '. Viết gọn: ' + da(c) + '.');
  }
  function b25_bac() {
    var n = rnd(3, 5), c = daNN(n, 9), I, s; c[rnd(1, n - 1)] = 0; if (!c[0]) c[0] = 7; I = shuffle(c.map(function (x, i) { return i; }).filter(function (i) { return c[i]; })); if (I[0] === n || I.length < 3) return b25_bac(); s = I.map(function (i, j) { return (j ? (c[i] < 0 ? ' − ' : ' + ') : c[i] < 0 ? '−' : '') + hang(c[i], i); }).join('');
    return buoc('Cho đa thức P(x) = <b>' + s + '</b>.', ['Bậc của P(x) là ' + b(n), 'Hệ số cao nhất là ' + b(c[n]), 'Hệ số tự do là ' + b(c[0])], 'Tìm hạng tử có số mũ lớn nhất: ' + (c[n] < 0 ? '−' : '') + hang(c[n], n) + '. Bậc là ' + n + ', hệ số cao nhất là ' + vn(c[n]) + (Math.abs(c[n]) === 1 ? ' (không viết số 1)' : '') + '. Hệ số tự do là số không có biến đi kèm: ' + vn(c[0]) + '. Hạng tử viết đầu tiên chưa chắc có bậc cao nhất.');
  }
  function b25_giaTri() {
    var c = daNN(rnd(2, 3), 6), x = khac0(-3, 3), y = 1; if (c[0] === 0 || Math.abs(x) < 2 || !c[1] || Math.abs(gt(c, x)) > 200) return b25_giaTri();
    return buoc('Cho P(x) = <b>' + da(c) + '</b>. Tính:', ['P(0) = ' + b(c[0]), 'P(1) = ' + b(gt(c, 1)), 'P(' + vn(x) + ') = ' + b(gt(c, x))], 'P(0) chính là hệ số tự do, P(1) là tổng các hệ số. Với x = ' + vn(x) + ': ' + c.map(function (a, i) { return [a * Math.pow(x, i), a]; }).filter(function (p) { return p[1]; }).reverse().map(function (p, i) { return i ? cong(p[0]) : vn(p[0]); }).join('') + ' = ' + vn(gt(c, x)) + '.');
  }
  function b25_nghiem() {
    var p = khac0(-6, 6), q = khac0(-6, 6); if (p === q || p + q === 0) return b25_nghiem(); var c = [p * q, -p - q, 1], S1 = [], z = 0; while (S1.length < 3 && z++ < 100) { var t = pick([-p, -q, p + q, 0, p * q, p + 1, q - 1, 1, -1]); if (gt(c, t) !== 0 && S1.indexOf(t) < 0 && Math.abs(t) < 30) S1.push(t); } if (S1.length < 3) return b25_nghiem();
    return nhieu('Số nào là nghiệm của đa thức <b>' + da(c) + '</b>?', [vn(p), vn(q)], S1.map(vn), 'Số a là nghiệm nếu thay x = a thì đa thức bằng 0. Thử từng số: với x = ' + vn(p) + ' được ' + p * p + cong((-p - q) * p) + cong(p * q) + ' = 0; với x = ' + vn(q) + ' được ' + q * q + cong((-p - q) * q) + cong(p * q) + ' = 0.');
  }
  function b25_noi() {
    var L = [], z = 0, K = {}; while (L.length < 4 && z++ < 300) { var a = rnd(2, 6), r = khac0(-7, 8); if (K[r]) continue; K[r] = 1; L.push([da([-a * r, a]), 'x = ' + vn(r)]); }
    return noi('Nối mỗi đa thức với nghiệm của nó:', L, 'Cho đa thức bằng 0 rồi tìm x. Ví dụ ' + L[0][0] + ' = 0 thì ' + L[0][1] + '. Thay nghiệm vào đa thức để thử lại.');
  }
  function b25_donThuc() {
    var a = khac0(-7, 7), c = khac0(-6, 6), m = rnd(1, 3), n = rnd(1, 4), d = khac0(-9, 9); if (Math.abs(a) < 2 || Math.abs(c) < 2 || !(a + d)) return b25_donThuc();
    return buoc('Tính với các đơn thức một biến:' + OAM, ['(' + (a < 0 ? '−' : '') + hang(a, m) + ') · (' + (c < 0 ? '−' : '') + hang(c, n) + ') = ' + b(a * c) + 'x<sup>' + b(m + n) + '</sup>', (a < 0 ? '−' : '') + hang(a, m) + (d < 0 ? ' − ' : ' + ') + hang(d, m) + ' = ' + b(a + d) + xm(m)], 'Nhân hai đơn thức: nhân hệ số ' + ngoac(a) + ' · ' + ngoac(c) + ' = ' + vn(a * c) + ', cộng số mũ ' + m + ' + ' + n + ' = ' + (m + n) + '. Cộng hai đơn thức cùng bậc: cộng hệ số, giữ nguyên phần biến.');
  }
  function b25_xepHang() {
    var n = rnd(3, 5), c, I; do { c = daNN(n, 9); } while (c.filter(function (x) { return x; }).length < 4); I = c.map(function (x, i) { return i; }).filter(function (i) { return c[i]; }); if (I.length > 5) return b25_xepHang(); I.sort(function (x, y) { return y - x; });
    return xep('Xếp các hạng tử để được đa thức sắp theo <b>lũy thừa giảm dần</b> của biến:', I.map(function (i) { return (c[i] < 0 ? '−' : '+') + hang(c[i], i); }), 'Số mũ lớn đứng trước, số không có biến đứng cuối; dấu đi cùng hạng tử. Kết quả: ' + da(c) + '.', { finish: function (a) { return a.join(' ').replace(/^\+/, ''); } });
  }
  function b25_timA() {
    var a = khac0(-5, 6), r = khac0(-4, 4), n = 2, c = khac0(-9, 9), k = -(a * r * r + c), d; if (Math.abs(r) < 1 || k % r) return b25_timA(); d = k / r; if (!d || Math.abs(d) > 20) return b25_timA();   /* a x² + d x + c có nghiệm r */
    return buoc('Đa thức P(x) = ax² ' + (d < 0 ? '− ' : '+ ') + (Math.abs(d) === 1 ? '' : Math.abs(d)) + 'x' + cong(c) + ' có nghiệm x = ' + vn(r) + '. Tìm hệ số a:', ['P(' + vn(r) + ') = ' + b(r * r) + 'a + (' + b(d * r + c) + ') = 0', 'a = ' + b(a)], 'Nghiệm làm đa thức bằng 0. Thay x = ' + vn(r) + ': ' + (r * r === 1 ? '' : r * r) + 'a' + cong(d * r) + cong(c) + ' = 0 nên ' + (r * r === 1 ? '' : r * r) + 'a = ' + vn(-d * r - c) + (r * r === 1 ? '.' : ', a = ' + vn(a) + '.'));
  }
  function b25_nghiemTich() {
    var k = rnd(0, 2), a = rnd(2, 9), m = rnd(2, 5), p = rnd(1, 9);
    return k === 0 ? buoc('Tìm các nghiệm của đa thức <b>x² − ' + a * a + '</b>:', ['x² = ' + b(a * a), 'Nghiệm dương: x = ' + b(a) + ' ; nghiệm âm: x = ' + b(-a)], 'x² = ' + a * a + ' thì x = ' + a + ' hoặc x = −' + a + ', vì cả hai số đều có bình phương bằng ' + a * a + '.')
      : k === 1 ? buoc('Tìm các nghiệm của đa thức <b>x² − ' + a + 'x</b>:', ['x² − ' + a + 'x = x(x − ' + b(a) + ')', 'Nghiệm bé: x = ' + b(0) + ' ; nghiệm lớn: x = ' + b(a)], 'Tích bằng 0 khi một thừa số bằng 0: x = 0 hoặc x − ' + a + ' = 0. Đừng chia cả hai vế cho x vì sẽ mất nghiệm x = 0.')
      : buoc('Tìm các nghiệm của đa thức <b>(' + m + 'x − ' + m * a + ')(x + ' + p + ')</b>:', [m + 'x − ' + m * a + ' = 0 khi x = ' + b(a), 'x + ' + p + ' = 0 khi x = ' + b(-p)], 'Tích bằng 0 khi một trong hai thừa số bằng 0. Vậy đa thức có hai nghiệm là ' + a + ' và −' + p + '.');
  }
  function b25_moTa() {
    var n = rnd(3, 4), h = khac0(-6, 6), t = khac0(-9, 9), g = khac0(-7, 7), z = n - 1; if (Math.abs(h) === 1 || h === t || h === g || Math.abs(g) === 1) return b25_moTa(); var ok = Array(n + 1).fill(0), a, c, d; ok[n] = h; ok[0] = t; ok[1] = g; a = ok.slice(); a[n] = t; a[0] = h; c = ok.slice(); c[z] = g; if (n === 3) c[1] = 0; d = ok.slice(); d.push(d[n]); d[n] = 0;
    if (n === 4) { c = ok.slice(); c[3] = g; c[1] = 0; ok[2] = 0; }
    return chon('Đa thức nào có bậc ' + n + ', hệ số cao nhất là ' + vn(h) + ', hệ số tự do là ' + vn(t) + ' và khuyết hạng tử bậc ' + z + '?', da(ok), [da(a), da(c), da(d)], 'Bậc ' + n + ' thì số mũ lớn nhất là ' + n + ', đi với hệ số ' + vn(h) + '. Khuyết hạng tử bậc ' + z + ' nghĩa là không có ' + xm(z) + '. Đa thức cần tìm: ' + da(ok) + '.', { l: 'list' });
  }
  function b25_tongHS() {
    var c = daNN(3, 9), s = gt(c, 1), t = gt(c, -1); if (!khongKhuyet(c)) return b25_tongHS();
    return buoc('Cho P(x) = <b>' + da(c) + '</b>. Tính:', ['Tổng các hệ số: P(1) = ' + b(s), 'P(−1) = ' + b(t), 'P(1) + P(−1) = ' + b(s + t)], 'P(1): cộng tất cả hệ số. P(−1): lũy thừa lẻ của −1 bằng −1 nên đổi dấu hệ số của x³ và x: ' + vn(-c[3]) + cong(c[2]) + cong(-c[1]) + cong(c[0]) + ' = ' + vn(t) + '. Cộng lại thì hạng tử bậc lẻ triệt tiêu, còn 2 · (' + vn(c[2]) + cong(c[0]) + ') = ' + vn(s + t) + '.');
  }
  function b25_sai() {
    var a = rnd(2, 5), r = pick([2, 4, 5, 6, 7]), k = rnd(0, 3), D1 = ['x = ' + r + ' là nghiệm của ' + da([-a * r, a]), 'Đa thức ' + da([r, 0, 0, -a]) + ' có bậc 3', 'Số ' + a + ' là một đa thức bậc 0', 'Đa thức x² + ' + r + ' không có nghiệm', 'Hệ số cao nhất của ' + da([r, a, -1]) + ' là −1'], S1 = [['x = ' + r + ' là nghiệm của ' + da([a * r, a]), 'thay x = ' + r + ' được ' + 2 * a * r + ', khác 0'], ['Đa thức ' + da([r, 0, 0, -a]) + ' có bậc ' + r, 'bậc là số mũ lớn nhất của biến, ở đây là 3'], ['Đa thức x² + ' + r + ' có nghiệm x = −' + r, 'x² không âm nên x² + ' + r + ' luôn lớn hơn 0'], ['Hệ số cao nhất của ' + da([r + a, a, -1]) + ' là ' + (r + a), 'hệ số cao nhất là hệ số của x², bằng −1']], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.', { k: a + '_' + r });
  }
  function b25_bong() {
    var v = pick([10, 20, 30, 40]), t = rnd(1, v / 5 - 1); if (t === v / 10) return b25_bong();
    return buoc('Một quả bóng được đá lên cao, sau x giây nó ở độ cao h(x) = −5x² + ' + v + 'x (mét).', ['Sau ' + t + ' giây bóng ở độ cao ' + b(-5 * t * t + v * t) + ' m', 'Sau ' + v / 10 + ' giây bóng ở độ cao ' + b(-5 * v * v / 100 + v * v / 10) + ' m', 'Bóng chạm đất sau ' + b(v / 5) + ' giây'], 'Thay x vào đa thức: h(' + t + ') = −5 · ' + t * t + ' + ' + v + ' · ' + t + ' = ' + (-5 * t * t + v * t) + '. Bóng chạm đất khi h(x) = 0: x(−5x + ' + v + ') = 0, khác lúc bắt đầu nên x = ' + v + ' : 5 = ' + v / 5 + '. Nghiệm của đa thức cho biết thời điểm chạm đất.', { am: 0 });
  }
  function b25_voNghiem() {
    var a = rnd(1, 9), c = rnd(2, 7), D1 = ['x² + ' + a, 'x⁴ + ' + c, '(x − ' + c + ')² + ' + a, '3x² + ' + (a + 1)], S1 = ['x² − ' + c * c, 'x³ + ' + pick([1, 8, 27]), da([a * 2, 2]), 'x² + ' + c + 'x', '(x + ' + a + ')²'];
    return nhieu('Đa thức nào <b>không có nghiệm</b>?', lay(D1, 2), lay(S1, 3), 'Bình phương của một số luôn lớn hơn hoặc bằng 0, cộng thêm một số dương thì luôn lớn hơn 0 nên không có nghiệm. Các đa thức còn lại đều có giá trị của x làm chúng bằng 0.', { k: a + '_' + c });
  }
  D.t25 = { 2: [b25_thuGon, b25_bac, b25_giaTri, b25_nghiem, b25_noi, b25_donThuc, b25_xepHang], 3: [b25_timA, b25_nghiemTich, b25_moTa, b25_tongHS, b25_sai, b25_bong, b25_voNghiem] };

  /* ---------- Bài 26. Phép cộng và phép trừ đa thức một biến ---------- */
  function hai2(n, m) { return [daNN(n, m), daNN(n, m)]; }
  function b26_tong() {
    var L = hai2(2, 8), p = L[0], q = L[1], r = congD(p, q); if (!khongKhuyet(p) || !khongKhuyet(q) || !r[2]) return b26_tong();
    return buoc('Cho P(x) = <b>' + da(p) + '</b>, Q(x) = <b>' + da(q) + '</b>. Tính P(x) + Q(x):' + OAM, ['P(x) + Q(x) = ' + daO(r)], 'Cộng hệ số của các hạng tử cùng bậc: x²: ' + vn(p[2]) + cong(q[2]) + ' = ' + vn(r[2]) + '; x: ' + vn(p[1]) + cong(q[1]) + ' = ' + vn(r[1]) + '; số tự do: ' + vn(p[0]) + cong(q[0]) + ' = ' + vn(r[0]) + '. Kết quả: ' + da(r) + '.');
  }
  function b26_hieu() {
    var L = hai2(2, 8), p = L[0], q = L[1], r = congD(p, q, -1); if (!khongKhuyet(p) || !khongKhuyet(q) || !r[2]) return b26_hieu();
    return buoc('Cho P(x) = <b>' + da(p) + '</b>, Q(x) = <b>' + da(q) + '</b>. Tính P(x) − Q(x):' + OAM, ['P(x) − Q(x) = ' + daO(r)], 'Trừ đi một đa thức là cộng với đa thức đổi dấu mọi hạng tử: x²: ' + vn(p[2]) + ' − ' + ngoac(q[2]) + ' = ' + vn(r[2]) + '; x: ' + vn(p[1]) + ' − ' + ngoac(q[1]) + ' = ' + vn(r[1]) + '; số tự do: ' + vn(p[0]) + ' − ' + ngoac(q[0]) + ' = ' + vn(r[0]) + '. Kết quả: ' + da(r) + '.');
  }
  function b26_timA() {
    var L = hai2(2, 7), p = L[0], s = L[1], a = congD(s, p, -1); if (!khongKhuyet(p) || !khongKhuyet(s) || !a[2]) return b26_timA();
    return buoc('Tìm đa thức A(x), biết A(x) + (' + da(p) + ') = ' + da(s) + ':' + OAM, ['A(x) = ' + dn(s) + ' − ' + dn(p), 'A(x) = ' + daO(a)], 'Muốn tìm một đa thức trong tổng thì lấy tổng trừ đa thức kia. Bỏ ngoặc, đổi dấu ' + dn(p) + ' rồi cộng các hạng tử cùng bậc: A(x) = ' + da(a) + '. Thử lại bằng cách cộng A(x) với đa thức đã cho.');
  }
  function b26_hangTu() {
    var L = hai2(3, 9), p = L[0], q = L[1], r = congD(p, q), d = congD(p, q, -1); if (!khongKhuyet(p) || !khongKhuyet(q) || !r[3] || !d[3]) return b26_hangTu();
    return buoc('Cho P(x) = <b>' + da(p) + '</b>, Q(x) = <b>' + da(q) + '</b>. Không cần viết hết kết quả, hãy tìm:', ['Hệ số của x² trong P(x) + Q(x): ' + b(r[2]), 'Hệ số của x trong P(x) − Q(x): ' + b(d[1]), 'Hệ số tự do của P(x) − Q(x): ' + b(d[0])], 'Chỉ nhìn các hạng tử cùng bậc. x²: ' + vn(p[2]) + cong(q[2]) + ' = ' + vn(r[2]) + '. x: ' + vn(p[1]) + ' − ' + ngoac(q[1]) + ' = ' + vn(d[1]) + '. Số tự do: ' + vn(p[0]) + ' − ' + ngoac(q[0]) + ' = ' + vn(d[0]) + '.');
  }
  function b26_giaTri() {
    var L = hai2(2, 6), p = L[0], q = L[1], x = pick([-2, -1, 2, 3]), u = gt(p, x), v = gt(q, x); if (!khongKhuyet(p) || !khongKhuyet(q) || Math.abs(u) > 80) return b26_giaTri();
    return buoc('Cho P(x) = <b>' + da(p) + '</b>, Q(x) = <b>' + da(q) + '</b>. Tại x = ' + vn(x) + ' hãy tính:', ['P(' + vn(x) + ') = ' + b(u) + ' ; Q(' + vn(x) + ') = ' + b(v), 'Giá trị của P(x) + Q(x): ' + b(u + v), 'Giá trị của P(x) − Q(x): ' + b(u - v)], 'Tính riêng từng đa thức rồi cộng, trừ: ' + vn(u) + cong(v) + ' = ' + vn(u + v) + '; ' + vn(u) + ' − ' + ngoac(v) + ' = ' + vn(u - v) + '. Có thể thử lại bằng cách thu gọn tổng, hiệu trước rồi mới thay x.');
  }
  function b26_chuVi() {
    var a = [[rnd(1, 9), rnd(1, 4)], [rnd(1, 9), rnd(1, 4)], [rnd(1, 9), rnd(1, 4)]], s = congD(congD(a[0], a[1]), a[2]), x = rnd(3, 10), L = a.map(function (c) { return gt(c, x); }).sort(function (u, v) { return u - v; }); if (L[0] + L[1] <= L[2] || a[0][1] + a[1][1] < a[2][1] || a[0][1] + a[2][1] < a[1][1] || a[1][1] + a[2][1] < a[0][1]) return b26_chuVi();
    return buoc('Tam giác có ba cạnh dài ' + a.map(da).join('; ') + ' (cm).', ['Chu vi: ' + b(s[1]) + 'x + ' + b(s[0]) + ' (cm)', 'Khi x = ' + x + ' thì chu vi là ' + b(gt(s, x)) + ' cm'], 'Cộng ba đa thức: các hệ số của x ' + a.map(function (c) { return c[1]; }).join(' + ') + ' = ' + s[1] + ', các số ' + a.map(function (c) { return c[0]; }).join(' + ') + ' = ' + s[0] + '. Thay x = ' + x + ': ' + s[1] + ' · ' + x + ' + ' + s[0] + ' = ' + gt(s, x) + ' (cm).', { am: 0 });
  }
  function b26_ngoac() {
    var p = daNN(2, 7), q = daNN(2, 7), r = daNN(2, 7), n = function (c) { return congD([0, 0, 0], c, -1); }, D1, S1; if (![p, q, r].every(khongKhuyet)) return b26_ngoac();
    D1 = ['−' + dn(p) + ' = ' + da(n(p)), 'x³ − ' + dn(q) + ' = x³ ' + da(n(q)).replace(/^−?/, function (m) { return m ? '− ' : '+ '; }), dn(r) + ' − 5 = ' + (r[0] === 5 ? da([0, r[1], r[2]]) : da([r[0] - 5, r[1], r[2]]))];
    S1 = ['−' + dn(q) + ' = ' + da([q[0], q[1], -q[2]]), 'x³ − ' + dn(p) + ' = x³ ' + da([p[0], p[1], -p[2]]).replace(/^−?/, function (m) { return m ? '− ' : '+ '; }), '−' + dn(r) + ' = ' + da([r[0], -r[1], -r[2]])];
    return nhieu('Cách bỏ ngoặc nào đúng?', lay(D1, 2), S1, 'Trước ngoặc là dấu trừ thì phải đổi dấu <b>tất cả</b> các hạng tử trong ngoặc, không chỉ hạng tử đầu tiên.');
  }
  function b26_bac() {
    var n = 3, h = khac0(-6, 6), p = daNN(2, 7), q = daNN(2, 7), a, c, r; if (!khongKhuyet(p) || !khongKhuyet(q)) return b26_bac(); p.push(h); q.push(h); r = congD(p, q, -1); if (!r[2]) return b26_bac(); c = congD(p, q);
    return buoc('Cho P(x) = <b>' + da(p) + '</b>, Q(x) = <b>' + da(q) + '</b>. Tìm bậc của tổng và hiệu:', ['P(x) + Q(x) có hệ số của x³ là ' + b(2 * h) + ' nên có bậc ' + b(3), 'P(x) − Q(x) có hệ số của x³ là ' + b(0) + ' nên có bậc ' + b(2)], 'Hai hạng tử bậc 3 giống nhau nên khi trừ thì mất đi, hiệu chỉ còn ' + da(r) + ', bậc 2. Bậc của tổng hay hiệu không phải lúc nào cũng bằng bậc của hai đa thức.');
  }
  function b26_baDa() {
    var p = daNN(2, 6), q = daNN(2, 6), t = daNN(2, 6), r = congD(congD(p, q), t, -1); if (![p, q, t].every(khongKhuyet) || !r[2]) return b26_baDa();
    return buoc('Cho A = <b>' + da(p) + '</b>, B = <b>' + da(q) + '</b>, C = <b>' + da(t) + '</b>. Tính A + B − C:' + OAM, ['A + B = ' + daO(congD(p, q)), 'A + B − C = ' + daO(r)], 'Làm từng bước: cộng A với B được ' + da(congD(p, q)) + ', rồi trừ C (đổi dấu mọi hạng tử của C). Kết quả: ' + da(r) + '.');
  }
  function b26_timHS() {
    var u = khac0(-7, 7), v = khac0(-7, 7), c = khac0(-9, 9), e = khac0(-9, 9), a = -u, m = rnd(-6, 6), k; if (v + m === 0 || !m) return b26_timHS(); k = v + m;
    return buoc('Cho P(x) = ax² ' + (v < 0 ? '− ' : '+ ') + hang(v, 1) + cong(c) + ' và Q(x) = ' + da([e, m, u]) + '. Tìm a để P(x) + Q(x) là đa thức bậc nhất, rồi tìm hệ số của x trong tổng đó:', ['Hệ số của x² trong tổng: a + (' + b(u) + ') = 0', 'a = ' + b(a), 'Hệ số của x: ' + b(k)], 'Đa thức bậc nhất thì không còn hạng tử x², tức là a' + cong(u) + ' = 0 nên a = ' + vn(a) + '. Hệ số của x: ' + vn(v) + cong(m) + ' = ' + vn(k) + '.');
  }
  function b26_sai() {
    var p = [rnd(1, 9), -rnd(1, 6), rnd(2, 6)], q = [rnd(1, 9), -rnd(1, 6), rnd(1, p[2] - 1)], z = rnd(0, 3), r = congD(p, q, -1), L = ['P(x) − Q(x) = ' + dn(p) + ' − ' + dn(q), '= ' + da(p) + ' ' + da([-q[0], -q[1], -q[2]]).replace(/^−/, '− '), '= ' + '(' + p[2] + 'x² − ' + hang(q[2], 2) + ') + (' + (p[1] < 0 ? '−' : '') + hang(p[1], 1) + ' + ' + hang(q[1], 1) + ') + (' + p[0] + ' − ' + q[0] + ')', '= ' + da(r)], e, w; if (!r[1] || !r[0]) return b26_sai();
    if (z === 0) { w = [q[0], q[1], -q[2]]; L[1] = '= ' + da(p) + ' ' + da(w).replace(/^−/, '− '); L[2] = '= (' + p[2] + 'x² − ' + hang(q[2], 2) + ') + (' + (p[1] < 0 ? '−' : '') + hang(p[1], 1) + ' − ' + hang(q[1], 1) + ') + (' + p[0] + ' + ' + q[0] + ')'; L[3] = '= ' + da(congD(p, w)); e = 'Dòng 2: mới đổi dấu hạng tử đầu của Q(x). Phải đổi dấu cả ba hạng tử: ' + da([-q[0], -q[1], -q[2]]) + '.'; }
    if (z === 1) { L[2] = '= (' + p[2] + 'x² + ' + hang(q[2], 2) + ') + (' + (p[1] < 0 ? '−' : '') + hang(p[1], 1) + ' + ' + hang(q[1], 1) + ') + (' + p[0] + ' − ' + q[0] + ')'; L[3] = '= ' + da([r[0], r[1], p[2] + q[2]]); e = 'Dòng 3: dòng 2 có −' + hang(q[2], 2) + ' nhưng khi nhóm lại viết thành + ' + hang(q[2], 2) + '.'; }
    if (z === 2) { L[3] = '= ' + da([r[0], r[1], 0]).replace(/^/, (r[2] === 1 ? '' : r[2]) + 'x⁴ ').replace('x⁴ −', 'x⁴ − ').replace(/x⁴ (?!−)/, 'x⁴ + '); e = 'Dòng 4: cộng trừ hai hạng tử cùng bậc thì giữ nguyên phần biến x², không cộng số mũ.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng: ' + da(r) + '.';
    return thu('Cho P(x) = ' + da(p) + ', Q(x) = ' + da(q) + '. Bài tính P(x) − Q(x) sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: p.join() + q.join() + z });
  }
  function b26_tongHieu() {
    var p = daNN(2, 6), q = daNN(2, 6), s = congD(p, q), d = congD(p, q, -1); if (!khongKhuyet(p) || !khongKhuyet(q) || !khongKhuyet(s) || !khongKhuyet(d)) return b26_tongHieu();
    return buoc('Biết P(x) + Q(x) = <b>' + da(s) + '</b> và P(x) − Q(x) = <b>' + da(d) + '</b>. Tìm P(x):' + OAM, ['Cộng hai đẳng thức: 2 · P(x) = ' + daO(congD(s, d)), 'P(x) = ' + daO(p)], 'Giống bài toán tìm hai số khi biết tổng và hiệu: cộng lại thì Q(x) mất đi, còn 2 · P(x) = ' + da(congD(s, d)) + '. Chia các hệ số cho 2: P(x) = ' + da(p) + '. Suy ra Q(x) = ' + da(q) + '.');
  }
  function b26_lai() {
    var g = rnd(12, 30), v = rnd(5, g - 4), c = rnd(20, 90) * 10, x = rnd(6, 15) * 10; if ((g - v) * x <= c) return b26_lai();
    return buoc('Bán x cái bánh thì thu được ' + g + 'x (nghìn đồng), tiền làm x cái bánh là ' + v + 'x + ' + c + ' (nghìn đồng).', ['Tiền lãi: ' + b(g - v) + 'x − ' + b(c) + ' (nghìn đồng)', 'Bán ' + x + ' cái thì lãi ' + b((g - v) * x - c) + ' nghìn đồng'], 'Tiền lãi = tiền thu − tiền làm = ' + g + 'x − (' + v + 'x + ' + c + ') = ' + g + 'x − ' + v + 'x − ' + c + ' = ' + (g - v) + 'x − ' + c + '. Thay x = ' + x + ': ' + vn((g - v) * x) + ' − ' + c + ' = ' + vn((g - v) * x - c) + ' (nghìn đồng).', { am: 0 });
  }
  function b26_bangNhau() {
    var h = khac0(-5, 5), x = khac0(-8, 8), m = khac0(-7, 7), n = khac0(-7, 7), c = khac0(-9, 9), k = m - n, e = c + k * x; if (Math.abs(k) < 2 || !e || Math.abs(e) > 60) return b26_bangNhau();
    return buoc('Cho P(x) = <b>' + da([c, m, h]) + '</b>, Q(x) = <b>' + da([e, n, h]) + '</b>. Tìm x để P(x) = Q(x):', ['P(x) − Q(x) = ' + b(k) + 'x + (' + b(c - e) + ')', 'P(x) = Q(x) khi hiệu bằng 0, tức là x = ' + b(x)], 'Hai hạng tử bậc 2 giống nhau nên khi trừ thì mất đi: P(x) − Q(x) = ' + da([c - e, k]) + '. Cho bằng 0: ' + vn(k) + 'x = ' + vn(e - c) + ' nên x = ' + vn(x) + '. Thử lại bằng cách thay x = ' + vn(x) + ' vào cả hai đa thức.');
  }
  D.t26 = { 2: [b26_tong, b26_hieu, b26_timA, b26_hangTu, b26_giaTri, b26_chuVi, b26_ngoac], 3: [b26_bac, b26_baDa, b26_timHS, b26_sai, b26_tongHieu, b26_lai, b26_bangNhau] };

  /* ---------- Bài 27. Phép nhân đa thức một biến ---------- */
  function b27_donDa() {
    var a = khac0(-5, 6), m = rnd(1, 2), c = daNN(2, 6); if (Math.abs(a) < 2 || !khongKhuyet(c)) return b27_donDa(); var r = c.map(function (x) { return x * a; });
    return buoc('Thực hiện phép nhân:' + OAM + '<br><b>' + (a < 0 ? '(' : '') + (a < 0 ? '−' : '') + hang(a, m) + (a < 0 ? ')' : '') + ' · ' + dn(c) + '</b>', ['= ' + [2, 1, 0].map(function (i, k) { return (k ? '(' + b(r[i]) + ')' : b(r[i])) + xm(i + m); }).join(' + ')], 'Nhân ' + (a < 0 ? '−' : '') + hang(a, m) + ' với từng hạng tử: nhân hệ số, cộng số mũ. Hệ số lần lượt: ' + [2, 1, 0].map(function (i) { return ngoac(a) + ' · ' + ngoac(c[i]) + ' = ' + vn(r[i]); }).join('; ') + '. Kết quả: ' + da(Array(m).fill(0).concat(r)) + '.');
  }
  function b27_daDa() {
    var p = [khac0(-7, 7), rnd(1, 4)], q = [khac0(-7, 7), rnd(1, 4)], r = nhanD(p, q);
    return buoc('Tính <b>' + dn(p) + dn(q) + '</b>:' + OAM, ['Lấy lần lượt từng hạng tử của đa thức thứ nhất nhân với đa thức thứ hai: ' + b(r[2]) + 'x² + (' + b(p[1] * q[0]) + ')x + (' + b(p[0] * q[1]) + ')x + (' + b(r[0]) + ')', 'Thu gọn: ' + daO(r)], 'Lấy ' + (p[1] === 1 ? 'x' : p[1] + 'x') + ' nhân với cả ' + dn(q) + ', rồi lấy ' + vn(p[0]) + ' nhân với cả ' + dn(q) + '. Cộng hai hạng tử bậc nhất: ' + vn(p[1] * q[0]) + cong(p[0] * q[1]) + ' = ' + vn(r[1]) + '. Kết quả: ' + da(r) + '.');
  }
  function b27_dienTich() {
    var a = rnd(1, 8), c = rnd(1, 9), x = rnd(3, 12), r = nhanD([a, 1], [c, 1]); if (a === c) return b27_dienTich();
    return buoc('Hình chữ nhật có hai cạnh dài x + ' + a + ' (cm) và x + ' + c + ' (cm).', ['Diện tích: x² + ' + b(a + c) + 'x + ' + b(a * c) + ' (cm²)', 'Khi x = ' + x + ' thì diện tích là ' + b(gt(r, x)) + ' cm²'], '(x + ' + a + ')(x + ' + c + ') = x² + ' + hang(c, 1) + ' + ' + hang(a, 1) + ' + ' + a * c + ' = ' + da(r) + '. Với x = ' + x + ' hai cạnh là ' + (x + a) + ' cm và ' + (x + c) + ' cm, diện tích ' + (x + a) + ' · ' + (x + c) + ' = ' + gt(r, x) + ' (cm²).', { am: 0 });
  }
  function b27_noi() {
    var a = rnd(2, 6), c = rnd(1, 7); if (a === c) return b27_noi(); var L = [['(x + ' + a + ')(x + ' + c + ')', da([a * c, a + c, 1])], ['(x + ' + a + ')(x − ' + c + ')', da([-a * c, a - c, 1])], ['(x − ' + a + ')(x + ' + c + ')', da([-a * c, c - a, 1])], ['(x − ' + a + ')(x − ' + c + ')', da([a * c, -a - c, 1])]];
    return noi('Nối mỗi tích với kết quả đúng:', L, 'Nhìn hai dấu hiệu: hệ số tự do bằng tích hai số, hệ số của x bằng tổng hai số (kể cả dấu). Ví dụ ' + L[1][0] + ': ' + a + ' · (−' + c + ') = −' + a * c + '; ' + a + ' + (−' + c + ') = ' + vn(a - c) + '.', { key: 'b27n' + a + '_' + c });
  }
  function b27_bac() {
    var p = daNN(rnd(1, 3), 6), q = daNN(rnd(2, 3), 6), n = p.length + q.length - 2; if (!p[0] || !q[0] || Math.abs(p[p.length - 1]) < 2) return b27_bac();
    return buoc('Không nhân hết, hãy tìm bậc, hệ số cao nhất và hệ số tự do của tích <b>' + dn(p) + ' · ' + dn(q) + '</b>:', ['Bậc: ' + b(n), 'Hệ số cao nhất: ' + b(p[p.length - 1] * q[q.length - 1]), 'Hệ số tự do: ' + b(p[0] * q[0])], 'Bậc của tích bằng tổng hai bậc: ' + (p.length - 1) + ' + ' + (q.length - 1) + ' = ' + n + '. Hệ số cao nhất: ' + ngoac(p[p.length - 1]) + ' · ' + ngoac(q[q.length - 1]) + ' = ' + vn(p[p.length - 1] * q[q.length - 1]) + '. Hệ số tự do: ' + ngoac(p[0]) + ' · ' + ngoac(q[0]) + ' = ' + vn(p[0] * q[0]) + '.');
  }
  function b27_bacHai() {
    var p = [khac0(-4, 4), 1], q = [khac0(-6, 6), khac0(-5, 5), rnd(1, 3)], r = nhanD(p, q); if (!r[1] || !r[2]) return b27_bacHai();
    return buoc('Tính <b>' + dn(p) + dn(q) + '</b>:' + OAM, ['= ' + daO(r)], 'Nhân x với cả đa thức: ' + da([0].concat(q)) + '. Nhân ' + vn(p[0]) + ' với cả đa thức: ' + da(q.map(function (x) { return x * p[0]; })) + '. Cộng lại theo từng bậc: ' + da(r) + '.');
  }
  function b27_dung() {
    var a = rnd(2, 5), c = rnd(3, 7), D1 = ['x²(x³ + ' + a + ') = x⁵ + ' + a + 'x²', a + 'x · ' + c + 'x³ = ' + a * c + 'x⁴', '−x(x − ' + a + ') = −x² + ' + a + 'x', '(x + ' + a + ')² = ' + da([a * a, 2 * a, 1])], S1 = [['x²(x³ + ' + a + ') = x⁶ + ' + a + 'x²', 'nhân lũy thừa cùng cơ số thì cộng số mũ: x² · x³ = x⁵'], [a + 'x · ' + c + 'x³ = ' + (a + c) + 'x⁴', 'hệ số phải nhân với nhau, không cộng'], ['−x(x − ' + a + ') = −x² − ' + a + 'x', '−x · (−' + a + ') = +' + a + 'x'], ['(x + ' + a + ')² = x² + ' + a * a, '(x + ' + a + ')² = (x + ' + a + ')(x + ' + a + ') còn có hạng tử ' + 2 * a + 'x']], s = lay(S1, 3), d = lay(D1, 2);
    return nhieu('Phép nhân nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các phép tính sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.', { k: a + '_' + c });
  }
  function b27_timX() {
    var a = khac0(-6, 7), c = khac0(-6, 7), x = khac0(-8, 9), k = (a + c) * x + a * c; if (Math.abs(a + c) < 2) return b27_timX();
    return buoc('Tìm x, biết ' + dn([a, 1]) + dn([c, 1]) + ' − x² = ' + vn(k) + ':', ['Nhân ra và bỏ x²: ' + b(a + c) + 'x + (' + b(a * c) + ') = ' + vn(k), 'x = ' + b(x)], dn([a, 1]) + dn([c, 1]) + ' = ' + da([a * c, a + c, 1]) + '. Trừ x² còn ' + da([a * c, a + c]) + ' = ' + vn(k) + '. Suy ra ' + vn(a + c) + 'x = ' + vn(k - a * c) + ', x = ' + vn(x) + '.');
  }
  function b27_heSo() {
    var p = [khac0(-5, 5), khac0(-4, 4), rnd(1, 3)], q = [khac0(-6, 6), khac0(-5, 5), rnd(1, 3)], r = nhanD(p, q);
    return buoc('Không nhân hết, tìm hệ số của x² trong tích <b>' + dn(p) + dn(q) + '</b>:', ['Từ x² · số: ' + b(p[2] * q[0]) + ' ; từ số · x²: ' + b(p[0] * q[2]), 'Từ x · x: ' + b(p[1] * q[1]), 'Hệ số của x²: ' + b(r[2])], 'x² chỉ có thể tạo ra từ ba cách ghép: x² với số tự do, số tự do với x², x với x. Cộng lại: ' + vn(p[2] * q[0]) + cong(p[0] * q[2]) + cong(p[1] * q[1]) + ' = ' + vn(r[2]) + '.');
  }
  function b27_timAB() {
    var a = khac0(-7, 8), c = khac0(-7, 8), s = a + c, t = a * c; if (!s || a === c) return b27_timAB();
    return buoc('Tìm số a và số b sao cho (x + a)' + dn([c, 1]) + ' = x² ' + (s < 0 ? '− ' : '+ ') + hang(s, 1) + ' + b với mọi x:', ['Hệ số của x: a + (' + b(c) + ') = ' + vn(s) + ' nên a = ' + b(a), 'Hệ số tự do: b = ' + b(t)], 'Nhân ra: x² + (a' + cong(c) + ')x' + (c < 0 ? ' − ' : ' + ') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + 'a. Hai đa thức bằng nhau thì hệ số cùng bậc bằng nhau: a' + cong(c) + ' = ' + vn(s) + ' nên a = ' + vn(a) + ', b = ' + ngoac(a) + ' · ' + ngoac(c) + ' = ' + vn(t) + '.');
  }
  function b27_vien() {
    var a = rnd(6, 20), c = rnd(4, a - 1), x = rnd(1, 4); return buoc('Bức tranh hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm được viền khung rộng x (cm) đều bốn phía.', ['Cả khung dài ' + a + ' + ' + b(2) + 'x, rộng ' + c + ' + ' + b(2) + 'x (cm)', 'Diện tích phần khung: ' + b(4) + 'x² + ' + b(2 * (a + c)) + 'x (cm²)', 'Khi x = ' + x + ' thì diện tích phần khung là ' + b(4 * x * x + 2 * (a + c) * x) + ' cm²'], 'Khung rộng thêm x ở cả hai đầu nên mỗi chiều tăng 2x. (' + a + ' + 2x)(' + c + ' + 2x) = 4x² + ' + 2 * (a + c) + 'x + ' + a * c + '. Bớt đi diện tích tranh ' + a * c + ' còn 4x² + ' + 2 * (a + c) + 'x.', { am: 0 });
  }
  function b27_sai() {
    var a = rnd(2, 7), c = rnd(2, 7), z = rnd(0, 3), L = ['(x − ' + a + ')(x + ' + c + ')', '= x · x + ' + c + ' · x − ' + a + ' · x − ' + a + ' · ' + c, '= x² + (' + c + ' − ' + a + ')x − ' + a * c, '= ' + da([-a * c, c - a, 1])], e; if (a === c) return b27_sai();
    if (z === 0) { L[1] = '= x · x − ' + a + ' · ' + c; L[2] = '= x² − ' + a * c; L[3] = 'Kết quả: x² − ' + a * c; e = 'Dòng 2: thiếu hai tích ' + c + ' · x và −' + a + ' · x. Mỗi hạng tử của đa thức này phải nhân với mọi hạng tử của đa thức kia.'; }
    if (z === 1) { L[2] = '= x² + (' + c + ' + ' + a + ')x − ' + a * c; L[3] = '= ' + da([-a * c, c + a, 1]); e = 'Dòng 3: ' + c + 'x − ' + a + 'x = (' + c + ' − ' + a + ')x, dấu trừ bị viết thành dấu cộng.'; }
    if (z === 2) { L[3] = '= ' + da([-a * c, a - c, 1]); e = 'Dòng 4: ' + c + ' − ' + a + ' = ' + vn(c - a) + ', không phải ' + vn(a - c) + '.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng.';
    return thu('Bài nhân đa thức sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: a + '_' + c + z });
  }
  function b27_khongDoi() {
    var a = rnd(2, 6), c = rnd(2, 6), k = rnd(1, 9), s = a + c, v = a * c + k;
    return buoc('Chứng tỏ giá trị của biểu thức <b>(x + ' + a + ')(x + ' + c + ') − x(x + ' + s + ') + ' + k + '</b> không phụ thuộc vào x:', ['(x + ' + a + ')(x + ' + c + ') = x² + ' + b(s) + 'x + ' + b(a * c), 'x(x + ' + s + ') = x² + ' + b(s) + 'x', 'Giá trị của biểu thức luôn bằng ' + b(v)], 'Trừ hai kết quả thì x² và ' + s + 'x đều mất, còn ' + a * c + ' + ' + k + ' = ' + v + ' với mọi x.', { am: 0 });
  }
  function b27_baSo() {
    var n = rnd(5, 40), d = 2 * (n + 1);
    return buoc('Tìm ba số tự nhiên liên tiếp, biết tích hai số sau lớn hơn tích hai số đầu là ' + d + '. Gọi ba số là x, x + 1, x + 2:', ['(x + 1)(x + 2) − x(x + 1) = ' + b(2) + 'x + ' + b(2), 'Suy ra x = ' + b(n), 'Ba số đó là ' + n + '; ' + b(n + 1) + '; ' + b(n + 2)].map(function (s, i) { return i === 2 ? 'Ba số đó là ' + b(n) + ' ; ' + b(n + 1) + ' ; ' + b(n + 2) : s; }), '(x + 1)(x + 2) = x² + 3x + 2, x(x + 1) = x² + x. Hiệu là 2x + 2 = ' + d + ' nên x = ' + n + '. Thử lại: ' + (n + 1) + ' · ' + (n + 2) + ' − ' + n + ' · ' + (n + 1) + ' = ' + d + '.', { am: 0 });
  }
  D.t27 = { 2: [b27_donDa, b27_daDa, b27_dienTich, b27_noi, b27_bac, b27_bacHai, b27_dung], 3: [b27_timX, b27_heSo, b27_timAB, b27_vien, b27_sai, b27_khongDoi, b27_baSo] };

  /* ---------- Bài 28. Phép chia đa thức một biến ---------- */
  function b28_don() {
    var a = khac0(-6, 6), c = khac0(-7, 7), m = rnd(1, 3), n = rnd(1, 4), d = khac0(-5, 5), e = khac0(-6, 6); if (Math.abs(a) < 2 || Math.abs(c) < 2 || Math.abs(d) < 2 || Math.abs(e) < 2) return b28_don(); var t = function (h, i) { return (h < 0 ? '−' : '') + hang(h, i); }, u = function (h, i) { return h < 0 ? '(' + t(h, i) + ')' : t(h, i); };
    return buoc('Thực hiện phép chia đơn thức:' + OAM, [t(a * c, m + n) + ' : ' + u(a, m) + ' = ' + b(c) + 'x<sup>' + b(n) + '</sup>', t(d * e, 3) + ' : ' + u(d, 3) + ' = ' + b(e)], 'Chia hệ số cho hệ số, trừ số mũ: ' + vn(a * c) + ' : ' + ngoac(a) + ' = ' + vn(c) + '; ' + (m + n) + ' − ' + m + ' = ' + n + '. Khi hai số mũ bằng nhau thì phần biến mất, chỉ còn số ' + vn(e) + '.');
  }
  function b28_daDon() {
    var a = khac0(-5, 6), m = rnd(1, 2), q = daNN(2, 6), p; if (Math.abs(a) < 2 || !khongKhuyet(q)) return b28_daDon(); p = Array(m).fill(0).concat(q.map(function (x) { return x * a; }));
    return buoc('Tính <b>' + dn(p) + ' : ' + (a < 0 ? '(−' + hang(a, m) + ')' : hang(a, m)) + '</b>:' + OAM, ['= ' + daO(q)], 'Chia từng hạng tử cho ' + (a < 0 ? '−' : '') + hang(a, m) + ': ' + [2, 1, 0].map(function (i) { return vn(q[i] * a) + ' : ' + ngoac(a) + ' = ' + vn(q[i]); }).join('; ') + ', số mũ giảm đi ' + m + '. Kết quả: ' + da(q) + '.');
  }
  function b28_haiDa() {
    var d = [khac0(-6, 6), 1], q = [khac0(-7, 7), rnd(1, 4)], p = nhanD(d, q); if (!p[1]) return b28_haiDa();
    return buoc('Đặt tính chia <b>' + dn(p) + ' : ' + dn(d) + '</b>:' + OAM, ['Chia hạng tử cao nhất: ' + hang(p[2], 2) + ' : x = ' + b(q[1]) + 'x', 'Trừ đi, còn lại ' + b(p[1] - q[1] * d[0]) + 'x + (' + b(p[0]) + ')', 'Chia tiếp được ' + b(q[0]) + '. Vậy thương là ' + b(q[1]) + 'x + (' + b(q[0]) + ')'], hang(p[2], 2) + ' : x = ' + hang(q[1], 1) + '. Nhân lại: ' + hang(q[1], 1) + ' · ' + dn(d) + ' = ' + da([0, q[1] * d[0], q[1]]) + '. Trừ đi còn ' + da([p[0], p[1] - q[1] * d[0]]) + ', chia tiếp được ' + vn(q[0]) + '. Thương: ' + da(q) + '.');
  }
  function b28_du() {
    var d = [khac0(-4, 4), 1], q = [khac0(-6, 6), rnd(1, 4)], r = khac0(-9, 9), p = nhanD(d, q); p[0] += r; if (!p[1] || !p[0]) return b28_du();
    return buoc('Chia <b>' + da(p) + '</b> cho <b>' + da(d) + '</b>. Tìm thương và dư:' + OAM, ['Thương: ' + b(q[1]) + 'x + (' + b(q[0]) + ')', 'Dư: ' + b(r)], 'Thương nhân với số chia: ' + dn(q) + dn(d) + ' = ' + da(nhanD(d, q)) + '. Lấy đa thức bị chia trừ đi còn dư ' + vn(r) + '. Dư có bậc nhỏ hơn bậc của ' + da(d) + ' nên dừng lại.');
  }
  function b28_noi() {
    var a = rnd(2, 5), L = [], z = 0; while (L.length < 4 && z++ < 200) { var c = khac0(-6, 7), n = rnd(0, 2), k = rnd(1, 2), t = (c < 0 ? '−' : '') + hang(c, n), s = (a * c < 0 ? '−' : '') + hang(a * c, n + k) + ' : ' + hang(a, k); if (!L.some(function (x) { return x[1] === t || x[0] === s; })) L.push([s, t]); }
    return noi('Nối mỗi phép chia với kết quả:', L, 'Chia hệ số, trừ số mũ. Ví dụ ' + L[0][0] + ' = ' + L[0][1] + '. Thử lại bằng cách nhân kết quả với đơn thức chia.');
  }
  function b28_kiemTra() {
    var d = [khac0(-5, 5), 1], q = [khac0(-6, 6), rnd(2, 4)], r = khac0(-8, 8), p = nhanD(d, q); p[0] += r;
    return buoc('Một phép chia đa thức có số chia là <b>' + da(d) + '</b>, thương là <b>' + da(q) + '</b>, dư là <b>' + vn(r) + '</b>. Tìm đa thức bị chia:' + OAM, ['Thương nhân với số chia: ' + daO(nhanD(d, q)), 'Cộng thêm dư: ' + daO(p)], 'Đa thức bị chia = thương · số chia + dư. ' + dn(q) + dn(d) + ' = ' + da(nhanD(d, q)) + ', cộng với ' + ngoac(r) + ' được ' + da(p) + '.');
  }
  function b28_chiaHet() {
    var m = rnd(2, 3), a = rnd(2, 4), c = rnd(2, 6), D1 = [da(Array(m).fill(0).concat([a * c, 0, a])), da(Array(m).fill(0).concat([-a * c, a])), da(Array(m).fill(0).concat([a, a * 2]))], S1 = [da(Array(m - 1).fill(0).concat([a * c, a])), da([a * c].concat(Array(m - 1).fill(0), [a])), da([0, a].concat(Array(m - 1).fill(0), [a * c]))], x = xm(m);
    return nhieu('Đa thức nào chia hết cho đơn thức <b>' + a + x + '</b>?', lay(D1, 2), S1.filter(function (t, i) { return S1.indexOf(t) === i; }), 'Muốn chia hết cho ' + a + x + ' thì mọi hạng tử đều phải có số mũ của x từ ' + m + ' trở lên. Chỉ cần một hạng tử có số mũ nhỏ hơn ' + m + ' là không chia hết.', { k: m + '_' + a + '_' + c });
  }
  function b28_timA() {
    var r = khac0(-4, 4), a = khac0(-9, 9), c = -(r * r + a * r); if (!c || Math.abs(c) > 40) return b28_timA();
    return buoc('Tìm a để đa thức x² + ax' + cong(c) + ' chia hết cho ' + da([-r, 1]) + ':', ['Chia hết thì x = ' + vn(r) + ' là nghiệm: ' + b(r * r) + ' + a · ' + ngoac(r) + cong(c) + ' = 0', 'a = ' + b(a), 'Thương là x + (' + b(a + r) + ')'], 'Nếu đa thức = ' + dn([-r, 1]) + ' · thương thì thay x = ' + vn(r) + ' phải được 0. Suy ra a · ' + ngoac(r) + ' = ' + vn(-r * r - c) + ', a = ' + vn(a) + '. Thử lại: ' + dn([-r, 1]) + dn([a + r, 1]) + ' = ' + da([c, a, 1]) + '.');
  }
  function b28_duNhanh() {
    var r = khac0(-3, 3), p = daNN(rnd(2, 3), 6), v = gt(p, r); if (!khongKhuyet(p)) return b28_duNhanh();
    return buoc('Biết P(x) = <b>' + da(p) + '</b> chia cho <b>' + da([-r, 1]) + '</b> được thương Q(x) và dư là một số R, tức là P(x) = ' + dn([-r, 1]) + ' · Q(x) + R. Không cần chia, tìm R:', ['Thay x = ' + vn(r) + ' thì ' + dn([-r, 1]) + ' = ' + b(0) + ' nên R = P(' + vn(r) + ')', 'R = ' + b(v)], 'Khi x = ' + vn(r) + ', tích ' + dn([-r, 1]) + ' · Q(x) bằng 0 nên chỉ còn R. ' + p.map(function (a, i) { return a * Math.pow(r, i); }).reverse().map(function (x, i) { return i ? cong(x) : vn(x); }).join('') + ' = ' + vn(v) + '.');
  }
  function b28_hcn() {
    var a = rnd(1, 6), c = rnd(2, 9), m = rnd(1, 3), p = nhanD([a, 1], [c, m]), x = rnd(2, 10); if (m * x + c <= x + a) return b28_hcn();
    return buoc('Hình chữ nhật có diện tích ' + da(p) + ' (cm²), chiều rộng x + ' + a + ' (cm).', ['Chiều dài: ' + b(m) + 'x + ' + b(c) + ' (cm)', 'Chu vi: ' + b(2 * (m + 1)) + 'x + ' + b(2 * (a + c)) + ' (cm)', 'Khi x = ' + x + ' thì chu vi là ' + b(2 * (m + 1) * x + 2 * (a + c)) + ' cm'], 'Chiều dài = diện tích : chiều rộng = ' + dn(p) + ' : (x + ' + a + ') = ' + da([c, m]) + '. Chu vi = 2 · (x + ' + a + ' + ' + da([c, m]) + ') = ' + da([2 * (a + c), 2 * (m + 1)]) + '.', { am: 0 });
  }
  function b28_nguyen() {
    var a = khac0(-5, 5), k = pick([2, 3, 5, 7]), m = rnd(1, 3), n = m * a + k, O = [1, -1, k, -k].map(function (u) { return u - a; }), S1 = [], z = 0; while (S1.length < 3 && z++ < 100) { var t = rnd(-10, 10); if (O.indexOf(t) < 0 && S1.indexOf(t) < 0 && t + a !== 0) S1.push(t); }
    return nhieu('Tìm các số nguyên x để giá trị của ' + FR(da([n, m]), da([a, 1])) + ' là số nguyên. Những số nào đúng?', lay(O, 2).map(vn), S1.map(vn), 'Chia ra: ' + da([n, m]) + ' = ' + (m === 1 ? '' : m + ' · ') + dn([a, 1]) + ' + ' + k + '. Muốn được số nguyên thì ' + k + ' phải chia hết cho ' + da([a, 1]) + ', tức là ' + da([a, 1]) + ' bằng 1, −1, ' + k + ' hoặc −' + k + '. Suy ra x là ' + O.slice().sort(function (x, y) { return x - y; }).map(vn).join('; ') + '.', { k: [a, k, m].join() });
  }
  function b28_bacBa() {
    var d = [khac0(-3, 3), 1], q = [khac0(-5, 5), khac0(-5, 5), 1], p = nhanD(d, q); if (!p[1] || !p[2]) return b28_bacBa();
    return buoc('Tính <b>' + dn(p) + ' : ' + dn(d) + '</b>:' + OAM, ['x³ : x = x<sup>' + b(2) + '</sup>', 'Thương: x² + (' + b(q[1]) + ')x + (' + b(q[0]) + ')'], 'Trừ x² · ' + dn(d) + ' còn ' + da([p[0], p[1], p[2] - d[0]]) + '. Chia tiếp hạng tử cao nhất được ' + (q[1] < 0 ? '−' : '') + hang(q[1], 1) + ', rồi được ' + vn(q[0]) + '. Thương: ' + da(q) + ', dư 0.');
  }
  function b28_khuyet() {
    var a = rnd(2, 7), n = rnd(0, 1), p = n ? [-a * a * a, 0, 0, 1] : [-a * a, 0, 1], q = n ? [a * a, a, 1] : [a, 1];
    return n ? buoc('Đa thức x³ − ' + a * a * a + ' khuyết hạng tử bậc 2 và bậc 1. Viết đủ thành x³ + 0x² + 0x − ' + a * a * a + ' rồi chia cho x − ' + a + ':', ['Thương: x² + ' + b(a) + 'x + ' + b(a * a), 'Dư: ' + b(0)], 'Phải chừa chỗ cho hạng tử khuyết khi đặt tính. Thử lại: (x − ' + a + ')(x² + ' + a + 'x + ' + a * a + ') = x³ − ' + a * a * a + '.', { am: 0 })
      : buoc('Đa thức x² − ' + a * a + ' khuyết hạng tử bậc 1. Viết đủ thành x² + 0x − ' + a * a + ' rồi chia cho x − ' + a + ':', ['Thương: x + ' + b(a), 'Dư: ' + b(0)], 'Phải chừa chỗ cho hạng tử khuyết khi đặt tính. Thử lại: (x − ' + a + ')(x + ' + a + ') = x² − ' + a * a + '.', { am: 0 });
  }
  function b28_sai() {
    var d = rnd(2, 5), q1 = rnd(2, 4), q0 = rnd(1, 6), p = nhanD([d, 1], [q0, q1]), z = rnd(0, 3), L = [hang(p[2], 2) + ' : x = ' + q1 + 'x', q1 + 'x · (x + ' + d + ') = ' + da([0, q1 * d, q1]), dn(p) + ' − ' + dn([0, q1 * d, q1]) + ' = ' + da([p[0], q0]), da([0, q0]) + ' : x = ' + q0 + ', thương là ' + da([q0, q1])], e;
    if (z === 0) { L[1] = q1 + 'x · (x + ' + d + ') = ' + q1 + 'x² + ' + d; L[2] = dn(p) + ' − ' + dn([d, 0, q1]) + ' = ' + da([p[0] - d, p[1]]); L[3] = da([0, p[1]]) + ' : x = ' + p[1] + ', thương là ' + da([p[1], q1]); e = 'Dòng 2: ' + q1 + 'x phải nhân với cả x và ' + d + ': ' + da([0, q1 * d, q1]) + '.'; }
    if (z === 1) { L[2] = dn(p) + ' − ' + dn([0, q1 * d, q1]) + ' = ' + da([p[0], p[1] + q1 * d]); L[3] = da([0, p[1] + q1 * d]) + ' : x = ' + (p[1] + q1 * d) + ', thương là ' + da([p[1] + q1 * d, q1]); e = 'Dòng 3: phải trừ ' + p[1] + 'x − ' + q1 * d + 'x = ' + hang(q0, 1) + ', bài làm lại cộng.'; }
    if (z === 2) { L[3] = da([0, q0]) + ' : x = ' + hang(q0, 1) + ', thương là ' + da([0, q0 + q1]); e = 'Dòng 4: ' + hang(q0, 1) + ' : x = ' + q0 + ' (hết x), thương là ' + da([q0, q1]) + '.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng, thương là ' + da([q0, q1]) + '.';
    return thu('Chia ' + da(p) + ' cho x + ' + d + '. Bài làm sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: [d, q1, q0, z].join() });
  }
  D.t28 = { 2: [b28_don, b28_daDon, b28_haiDa, b28_du, b28_noi, b28_kiemTra, b28_chiaHet], 3: [b28_timA, b28_duNhanh, b28_hcn, b28_nguyen, b28_bacBa, b28_khuyet, b28_sai] };

  /* ---------- Bài 29. Làm quen với biến cố ---------- */
  var MAU7 = [['d', 'đỏ'], ['x', 'xanh'], ['v', 'vàng'], ['p', 'tím']];
  function hopBong(L) { return V('hop', L.map(function (x) { return x[0][0] + ':' + x[1]; }).join(',')); }
  /* tính chất của một số tự nhiên: [cách nói, hàm thử] */
  var TC29 = [['số chẵn', function (x) { return x % 2 === 0; }], ['số lẻ', function (x) { return x % 2 === 1; }], ['số nguyên tố', function (x) { return x > 1 && [2, 3, 5, 7, 11, 13, 17, 19, 23].every(function (p) { return x === p || x % p; }); }], ['số chia hết cho 3', function (x) { return x % 3 === 0; }], ['số chia hết cho 4', function (x) { return x % 4 === 0; }], ['số chính phương', function (x) { return Number.isInteger(Math.sqrt(x)); }], ['số là ước của 12', function (x) { return 12 % x === 0; }], ['số có hai chữ số', function (x) { return x > 9; }]];
  function b29_nhom() {
    var n = rnd(8, 12), a = rnd(2, 5), c = rnd(2, 5), m = lay(MAU7, 3), T = { 0: ['Số chấm trên một con xúc xắc nhỏ hơn 7', 'Thẻ rút được ghi số không lớn hơn ' + n, 'Tháng Hai dương lịch có ít hơn 30 ngày', 'Ngày mai là thứ Hai, biết hôm nay là Chủ nhật'], 1: ['Gieo xúc xắc được mặt 7 chấm', 'Thẻ rút được ghi số ' + (n + 3), 'Một năm dương lịch có 13 tháng', 'Tung một đồng xu được cả sấp và ngửa'], 2: ['Gieo xúc xắc được mặt 6 chấm', 'Thẻ rút được ghi số chẵn', 'Tung đồng xu được mặt ngửa', 'Bạn đầu tiên đến lớp ngày mai là bạn nữ'] };
    var L = lay(T[0], 1).map(function (x) { return [x, 0]; }).concat(lay(T[1], 2).map(function (x) { return [x, 1]; }), lay(T[2], 2).map(function (x) { return [x, 2]; }));
    return nhom('Hộp có ' + n + ' thẻ ghi các số từ 1 đến ' + n + ', rút ngẫu nhiên một thẻ. Xếp mỗi biến cố vào loại đúng:', ['Chắc chắn', 'Không thể', 'Ngẫu nhiên'], L, 'Biến cố chắc chắn thì luôn xảy ra, biến cố không thể thì không bao giờ xảy ra, biến cố ngẫu nhiên thì không biết trước có xảy ra hay không.');
  }
  function b29_bong() {
    var M = lay(MAU7, 2), a = rnd(4, 6), c = rnd(1, 2), k = c + 1, t = 'quả', D1 = ['Lấy được ít nhất một ' + t + ' ' + M[0][1], 'Số quả ' + M[1][1] + ' lấy được không quá ' + c], S1 = [['Lấy được ít nhất một ' + t + ' ' + M[1][1], 'có thể cả ' + k + ' quả đều màu ' + M[0][1]], ['Lấy được ' + k + ' quả ' + M[1][1], 'hộp chỉ có ' + c + ' quả ' + M[1][1]], ['Lấy được ' + k + ' quả cùng màu ' + M[0][1], 'có thể có quả ' + M[1][1]], ['Lấy được đủ cả hai màu', 'có thể cả ' + k + ' quả đều màu ' + M[0][1]]], s = lay(S1, 3);
    return nhieu('Hộp có ' + a + ' quả bóng ' + M[0][1] + ' và ' + c + ' quả bóng ' + M[1][1] + '. Lấy cùng lúc ' + k + ' quả. Biến cố nào là biến cố <b>chắc chắn</b>?', D1, s.map(function (x) { return x[0]; }), 'Chỉ có ' + c + ' quả ' + M[1][1] + ' nên lấy ' + k + ' quả thì phải có ít nhất một quả ' + M[0][1] + '. Các biến cố khác không chắc chắn vì: ' + s.map(function (x) { return x[1]; }).filter(function (x, i, A) { return A.indexOf(x) === i; }).join('; ') + '.', { v: hopBong([[M[0], a], [M[1], c]]) });
  }
  function b29_ketQua() {
    var n = rnd(9, 14), T, L, C, z = 0; do { T = pick(TC29); L = []; C = []; for (var i = 1; i <= n; i++) (T[1](i) ? L : C).push(i); } while ((L.length < 2 || C.length < 3) && z++ < 50);
    return nhieu('Hộp có ' + n + ' thẻ ghi các số từ 1 đến ' + n + '. Biến cố “Rút được thẻ ghi ' + T[0] + '” xảy ra khi rút được thẻ nào?', lay(L, rnd(2, Math.min(3, L.length))).map(String), lay(C, 3).map(String), 'Trong các số từ 1 đến ' + n + ', ' + T[0] + ' gồm: ' + L.join('; ') + '. Rút được một trong các thẻ đó thì biến cố xảy ra.');
  }
  function b29_dem() {
    var n = rnd(10, 25), T = lay(TC29, 2), d = T.map(function (t) { var c = 0; for (var i = 1; i <= n; i++) if (t[1](i)) c++; return c; }), L = T.map(function (t) { var o = []; for (var i = 1; i <= n; i++) if (t[1](i)) o.push(i); return o; }); if (d[0] < 2 || d[1] < 2) return b29_dem();
    return buoch('Hộp có ' + n + ' thẻ ghi các số từ 1 đến ' + n + ', rút ngẫu nhiên một thẻ. Đếm số thẻ làm cho mỗi biến cố xảy ra:', T.map(function (t, i) { return 'Rút được thẻ ghi ' + t[0] + ': ' + b(d[i]) + ' thẻ'; }), T.map(function (t, i) { return cl(t[0]) + ': ' + L[i].join('; ') + ' (' + d[i] + ' thẻ)'; }).join('. ') + '.', { k: n });
  }
  function b29_noi() {
    var T = lay([['Số chấm là số nguyên tố', '2; 3; 5'], ['Số chấm chia hết cho 3', '3; 6'], ['Số chấm là ước của 4', '1; 2; 4'], ['Số chấm lớn hơn 4', '5; 6'], ['Số chấm là số chính phương', '1; 4'], ['Số chấm là số chẵn', '2; 4; 6'], ['Số chấm là ước của 6', '1; 2; 3; 6'], ['Số chấm nhỏ hơn 3', '1; 2'], ['Số chấm là số lẻ', '1; 3; 5']], 4);
    return noi('Gieo một con xúc xắc. Nối mỗi biến cố với các mặt làm cho nó xảy ra:', T, 'Thử lần lượt các mặt từ 1 đến 6 chấm. Ví dụ “' + T[0][0] + '” xảy ra khi được mặt ' + T[0][1] + ' chấm.');
  }
  function b29_vong() {
    var n = pick([6, 8, 10]), C = ['d', 'x', 'v'], L, k, m, c, z = 0; do { L = []; for (var i = 0; i < n; i++) L.push(pick(C)); k = C.map(function (x) { return L.filter(function (y) { return y === x; }).length; }); } while ((k.indexOf(0) >= 0 || new Set(k).size < 3 || L.some(function (x, i) { return x === L[(i + 1) % n] && x === L[(i + 2) % n]; })) && z++ < 300); if (new Set(k).size < 3) return b29_vong();
    var chan = L.filter(function (x, i) { return (i + 1) % 2 === 0 && x === 'd'; }).length;
    return buoch('Quay mũi tên của vòng quay. Đếm số phần làm cho mỗi biến cố xảy ra:', ['Mũi tên chỉ vào phần màu đỏ: ' + b(k[0]) + ' phần', 'Mũi tên không chỉ vào phần màu xanh: ' + b(n - k[1]) + ' phần', 'Mũi tên chỉ vào phần màu đỏ ghi số chẵn: ' + b(chan) + ' phần'], 'Vòng quay có ' + n + ' phần: ' + k[0] + ' phần đỏ, ' + k[1] + ' phần xanh, ' + k[2] + ' phần vàng. Không phải màu xanh: ' + n + ' − ' + k[1] + ' = ' + (n - k[1]) + ' phần. Màu đỏ ghi số chẵn: ' + chan + ' phần.', { v: V('vq', L.join(','), 1), k: L.join('') });
  }
  function b29_thang() {
    var T = lay([['Tháng được chọn có 31 ngày', 7, 'tháng 1, 3, 5, 7, 8, 10, 12'], ['Tháng được chọn có 30 ngày', 4, 'tháng 4, 6, 9, 11'], ['Tháng được chọn thuộc quý III', 3, 'tháng 7, 8, 9'], ['Tháng được chọn có ít hơn 30 ngày', 1, 'tháng 2'], ['Tháng được chọn là số nguyên tố', 5, 'tháng 2, 3, 5, 7, 11'], ['Tháng được chọn có 32 ngày', 0, 'không có tháng nào nên đây là biến cố không thể']], 3);
    return buoch('Chọn ngẫu nhiên một tháng trong năm. Đếm số tháng làm cho mỗi biến cố xảy ra:', T.map(function (x) { return x[0] + ': ' + b(x[1]) + ' tháng'; }), T.map(function (x) { return x[0] + ': ' + x[2]; }).join('. ') + '.');
  }
  function b29_itNhat() {
    var M = lay(MAU7, 2), a = rnd(3, 9), c = rnd(2, 8), k = rnd(0, 2), H1 = hopBong([[M[0], a], [M[1], c]]), d = 'Trong hộp có ' + a + ' quả bóng ' + M[0][1] + ' và ' + c + ' quả bóng ' + M[1][1] + '. Phải lấy ít nhất bao nhiêu quả thì biến cố '; if (a === c) return b29_itNhat();
    if (k === 0) return sod(d + '“Có ít nhất một quả ' + M[0][1] + '” là biến cố chắc chắn?', c + 1, 'quả', 'Trường hợp xấu nhất là lấy hết ' + c + ' quả ' + M[1][1] + ' mà vẫn chưa có quả ' + M[0][1] + '. Lấy thêm 1 quả nữa thì chắc chắn có: ' + c + ' + 1 = ' + (c + 1) + ' quả.', H1);
    if (k === 1) return sod(d + '“Có đủ cả hai màu” là biến cố chắc chắn?', Math.max(a, c) + 1, 'quả', 'Trường hợp xấu nhất là lấy phải toàn màu có nhiều quả hơn (' + Math.max(a, c) + ' quả). Lấy thêm 1 quả nữa thì chắc chắn có màu kia: ' + (Math.max(a, c) + 1) + ' quả.', H1);
    return sod(d + '“Có hai quả cùng màu” là biến cố chắc chắn?', 3, 'quả', 'Chỉ có hai màu. Lấy 2 quả thì có thể là hai màu khác nhau, lấy đến quả thứ 3 thì chắc chắn trùng màu với một trong hai quả trước.', H1);
  }
  function b29_boThe() {
    var T, L, C, z = 0; do { T = pick(TC29.slice(0, 5)); L = []; C = []; for (var i = 1; i <= 24; i++) (T[1](i) ? L : C).push(i); } while (L.length < 3 && z++ < 50); var a = lay(L, 3), c = lay(C, 2);
    return nhieu('Hộp có các thẻ ghi số ' + a.concat(c).sort(function (x, y) { return x - y; }).join('; ') + '. Phải bỏ những thẻ nào ra khỏi hộp để biến cố “Rút được thẻ ghi ' + T[0] + '” là biến cố chắc chắn?', c.map(String), a.map(String), 'Muốn chắc chắn rút được ' + T[0] + ' thì mọi thẻ trong hộp đều phải ghi ' + T[0] + '. Vì vậy bỏ các thẻ ' + c.slice().sort(function (x, y) { return x - y; }).join(' và ') + '.');
  }
  function b29_haiXX() {
    var s = rnd(3, 11), k = rnd(0, 1), D1 = [], S1 = [], i, j, C = k ? pick([4, 6, 12]) : s; for (i = 1; i < 7; i++) for (j = 1; j < 7; j++) { if (k ? i * j === C : i + j === s) D1.push([i, j]); else S1.push([i, j]); } if (D1.length < 2) return b29_haiXX();
    var f = function (x) { return '(' + x[0] + '; ' + x[1] + ')'; }, gan1 = S1.filter(function (x) { return Math.abs((k ? x[0] * x[1] : x[0] + x[1]) - C) < 3; });
    return nhieu('Gieo hai con xúc xắc, một đỏ, một xanh. Ghi (3; 5) nghĩa là con đỏ 3 chấm, con xanh 5 chấm. Biến cố “' + (k ? 'Tích' : 'Tổng') + ' số chấm bằng ' + C + '” xảy ra với kết quả nào?', lay(D1, Math.min(rnd(2, 3), D1.length)).map(f), lay(gan1.length > 2 ? gan1 : S1, 3).map(f), (k ? 'Nhân' : 'Cộng') + ' hai số trong ngoặc rồi so với ' + C + '. Tất cả các kết quả đúng: ' + D1.map(f).join(', ') + '.', { k: k });
  }
  function b29_tongHieu() {
    var T = { 0: ['Tổng số chấm lớn hơn 1', 'Tích số chấm không vượt quá 36', 'Tổng số chấm không quá 12', 'Hiệu số chấm (lớn trừ bé) nhỏ hơn 6'], 1: ['Tổng số chấm bằng 1', 'Tích số chấm bằng 7', 'Tổng số chấm lớn hơn 12', 'Hiệu số chấm (lớn trừ bé) bằng 6', 'Tích số chấm bằng 11'], 2: ['Tổng số chấm bằng 7', 'Hai mặt có số chấm bằng nhau', 'Tích số chấm là số lẻ', 'Tổng số chấm bằng 12', 'Tích số chấm bằng 1'] };
    var L = lay(T[0], 1).map(function (x) { return [x, 0]; }).concat(lay(T[1], 2).map(function (x) { return [x, 1]; }), lay(T[2], 2).map(function (x) { return [x, 2]; }));
    return nhom('Gieo đồng thời hai con xúc xắc. Xếp mỗi biến cố vào loại đúng:', ['Chắc chắn', 'Không thể', 'Ngẫu nhiên'], L, 'Tổng số chấm nhỏ nhất là 1 + 1 = 2, lớn nhất là 6 + 6 = 12; tích nhỏ nhất là 1, lớn nhất là 36; hiệu lớn nhất là 6 − 1 = 5. Tích không thể bằng 7 hay 11 vì mỗi con chỉ có từ 1 đến 6 chấm.');
  }
  function b29_dung() {
    var D1 = ['Trong 13 bạn bất kì, chắc chắn có hai bạn sinh cùng tháng', 'Biến cố không thể là biến cố không bao giờ xảy ra', 'Tung một đồng xu 3 lần có thể cả 3 lần đều ngửa', 'Biến cố ngẫu nhiên có thể xảy ra, cũng có thể không xảy ra', 'Lấy 3 chiếc tất từ ngăn có 2 màu thì chắc chắn có đôi cùng màu'], S1 = [['Trong 12 bạn bất kì, chắc chắn có hai bạn sinh cùng tháng', '12 bạn có thể sinh ở 12 tháng khác nhau'], ['Tung đồng xu 5 lần đều sấp thì lần thứ sáu chắc chắn ngửa', 'mỗi lần tung đều không phụ thuộc các lần trước'], ['Gieo xúc xắc 6 lần thì chắc chắn có mặt 6 chấm', 'có thể cả 6 lần đều không được mặt 6 chấm'], ['Biến cố khó xảy ra là biến cố không thể', 'khó xảy ra vẫn có thể xảy ra'], ['Biến cố thường hay xảy ra là biến cố chắc chắn', 'hay xảy ra không có nghĩa là luôn xảy ra']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b29_haiHop() {
    var a = rnd(2, 5), n = rnd(3, 5), L = [], M = [], i; for (i = 1; i <= n; i++) L.push(i); for (i = 0; i < n; i++) M.push(a + i); var mn = 1 + a, mx = n + a + n - 1, t = rnd(mn + 1, mx - 1), d = 0; L.forEach(function (x) { M.forEach(function (y) { if (x + y === t) d++; }); });
    return buoch('Hộp A có ' + n + ' thẻ ghi các số ' + L.join('; ') + '. Hộp B có ' + n + ' thẻ ghi các số ' + M.join('; ') + '. Rút từ mỗi hộp một thẻ rồi cộng hai số.', ['Tổng nhỏ nhất là ' + b(mn) + ', tổng lớn nhất là ' + b(mx), 'Vì vậy “Tổng nhỏ hơn ' + b(mx + 1) + '” là biến cố chắc chắn (điền số nhỏ nhất có thể)', 'Có ' + b(d) + ' cách rút để tổng bằng ' + t], 'Tổng nhỏ nhất: 1 + ' + a + ' = ' + mn + '. Tổng lớn nhất: ' + n + ' + ' + (a + n - 1) + ' = ' + mx + ' nên mọi tổng đều nhỏ hơn ' + (mx + 1) + '. Tổng bằng ' + t + ': ' + L.filter(function (x) { return M.indexOf(t - x) >= 0; }).map(function (x) { return x + ' + ' + (t - x); }).join('; ') + '.');
  }
  function b29_nhieuNguoi() {
    var K = pick([['vào thứ mấy trong tuần', 7, 'thứ', 'vào cùng một thứ'], ['vào tháng nào', 12, 'tháng', 'cùng một tháng'], ['vào mùa nào trong bốn mùa', 4, 'mùa', 'cùng một mùa'], ['vào năm con giáp nào', 12, 'con giáp', 'cùng một con giáp']]), n = rnd(2, 5), t = K[1] * (n - 1) + 1;
    return buoch('Hỏi một nhóm người xem mỗi người sinh ' + K[0] + '. Nhóm phải có ít nhất bao nhiêu người thì biến cố “Có ít nhất ' + n + ' người sinh ' + K[3] + '” là chắc chắn?', ['Có tất cả ' + b(K[1]) + ' ' + K[2], 'Trường hợp xấu nhất: mỗi ' + K[2] + ' có đúng ' + b(n - 1) + ' người, tất cả ' + b(K[1] * (n - 1)) + ' người', 'Thêm 1 người nữa thì chắc chắn, vậy cần ít nhất ' + b(t) + ' người'], 'Có ' + K[1] + ' ' + K[2] + '. Nếu mỗi ' + K[2] + ' mới có ' + (n - 1) + ' người thì chưa có ' + n + ' người trùng nhau. Người thứ ' + t + ' phải trùng với một nhóm đã có.');
  }
  D.t29 = { 2: [b29_nhom, b29_bong, b29_ketQua, b29_dem, b29_noi, b29_vong, b29_thang], 3: [b29_itNhat, b29_boThe, b29_haiXX, b29_tongHieu, b29_dung, b29_haiHop, b29_nhieuNguoi] };

  /* ---------- Bài 30. Làm quen với xác suất của biến cố ---------- */
  function rg(n, d) { var g = gcd(n, d) || 1; return [n / g, d / g]; }
  function b30_vong() {
    var n = pick([4, 5, 6, 8, 10, 12]), C = []; for (var i = 0; i < n; i++) C.push(['v', 'x', 'l', 'd'][i % 4 === 3 && n % 2 ? 1 : i % 4]); if (n % 2) C[n - 1] = 'p';
    return buoch('Vòng quay chia thành các phần bằng nhau, ghi số từ 1 đến ' + n + '. Quay mũi tên một lần.', ['Có ' + b(n) + ' phần, khả năng mũi tên chỉ vào mỗi phần là như nhau', 'Xác suất mũi tên chỉ vào phần ghi số ' + rnd(1, n) + ' là ' + op(1, n), 'Xác suất mũi tên chỉ vào phần ghi số ' + (n + 1) + ' là ' + b(0)], 'Có ' + n + ' khả năng như nhau và luôn xảy ra đúng một khả năng nên xác suất của mỗi khả năng là ' + FR(1, n) + '. Không có phần ghi số ' + (n + 1) + ' nên đó là biến cố không thể, xác suất bằng 0.', { v: V('vq', C.join(','), 1) });
  }
  function b30_noi() {
    var n = pick([8, 10, 20]), L = lay([['Mặt trời mọc ở phía đông', '1'], ['Gieo xúc xắc được mặt 5 chấm', '1/6'], ['Tung đồng xu được mặt ngửa', '1/2'], ['Rút được thẻ số 3 trong hộp có ' + n + ' thẻ đánh số từ 1', '1/' + n], ['Gieo xúc xắc được mặt 8 chấm', '0'], ['Chọn đúng 1 đáp án trong 4 đáp án khi đoán bừa', '1/4']], 4);
    return noi('Nối mỗi biến cố với xác suất của nó:', L, 'Biến cố chắc chắn có xác suất 1, biến cố không thể có xác suất 0. Nếu có k khả năng như nhau thì xác suất của mỗi khả năng là 1/k.');
  }
  function b30_hop() {
    var M = lay(MAU7, 2), a, c, r, s; do { a = rnd(2, 8); c = rnd(2, 8); r = rg(a, a + c); s = rg(c, a + c); } while (a === c || a + c > 15 || r[1] === a + c);
    return buoch('Hộp có ' + a + ' quả bóng ' + M[0][1] + ' và ' + c + ' quả bóng ' + M[1][1] + ' giống hệt nhau về kích thước. Lấy ngẫu nhiên một quả.' + ' <small>(viết phân số chưa rút gọn, rồi viết kết quả là phân số tối giản)</small>', ['Có tất cả ' + b(a + c) + ' khả năng như nhau', 'Xác suất lấy được bóng ' + M[0][1] + ': ' + FR(b(a), b(a + c)) + ' = ' + op(r[0], r[1]), 'Xác suất lấy được bóng ' + M[1][1] + ': ' + op(s[0], s[1])], 'Có ' + a + ' + ' + c + ' = ' + (a + c) + ' quả nên có ' + (a + c) + ' khả năng như nhau. Trong đó ' + a + ' khả năng được bóng ' + M[0][1] + ': ' + ps(a, a + c) + ' = ' + ps(r[0], r[1]) + '; ' + c + ' khả năng được bóng ' + M[1][1] + ': ' + ps(c, a + c) + ' = ' + ps(s[0], s[1]) + '. Cộng hai xác suất được 1.', { v: hopBong([[M[0], a], [M[1], c]]) });
  }
  function b30_xucXac() {
    var T = lay([['số chấm chia hết cho 3', '3; 6', 2], ['số chấm là số nguyên tố', '2; 3; 5', 3], ['số chấm nhỏ hơn 5', '1; 2; 3; 4', 4], ['số chấm là số chính phương', '1; 4', 2], ['số chấm là ước của 6', '1; 2; 3; 6', 4], ['số chấm lớn hơn 5', '6', 1], ['số chấm khác 4', '1; 2; 3; 5; 6', 5]], 2), r = T.map(function (x) { return rg(x[2], 6); });
    return buoch('Gieo một con xúc xắc cân đối. Tính xác suất của mỗi biến cố:' + GHI, T.map(function (x, i) { return 'Mặt có ' + x[0] + ': có ' + b(x[2]) + ' mặt, xác suất ' + op(r[i][0], r[i][1]); }), 'Có 6 khả năng như nhau. ' + T.map(function (x, i) { return cl(x[0]) + ' gồm các mặt ' + x[1] + ': ' + ps(x[2], 6) + (r[i][1] === 6 ? '' : ' = ' + ps(r[i][0], r[i][1])); }).join('. ') + '.');
  }
  function b30_xep() {
    var a = rnd(1, 2), n = rnd(7, 9), M = lay(MAU7, 4), c = a + rnd(1, 2), L = ['Lấy được bóng ' + M[3][1], 'Lấy được bóng ' + M[0][1], 'Lấy được bóng ' + M[1][1], 'Lấy được bóng ' + M[2][1]], d = n - 0;
    return xep('Hộp có ' + a + ' bóng ' + M[0][1] + ', ' + c + ' bóng ' + M[1][1] + ' và ' + n + ' bóng ' + M[2][1] + '. Lấy ngẫu nhiên một quả. Xếp các biến cố theo khả năng xảy ra <b>từ thấp đến cao</b>:', L, 'Không có bóng ' + M[3][1] + ' nên xác suất bằng 0. Màu nào có nhiều bóng hơn thì xác suất lấy được lớn hơn: ' + a + ' < ' + c + ' < ' + n + '.', { visual: hopBong([[M[0], a], [M[1], c], [M[2], d]]) });
  }
  function b30_phanTram() {
    var p = rnd(1, 9) * 10 + pick([0, 5]), k = pick([[1, 4, 25], [3, 5, 60], [1, 2, 50], [3, 4, 75], [2, 5, 40], [7, 10, 70], [9, 20, 45]]); if (p === 50) return b30_phanTram();
    return buoch('Dự báo thời tiết: khả năng ngày mai có mưa là ' + p + '%.', ['Khả năng ngày mai không mưa: 100% − ' + p + '% = ' + b(100 - p) + '%', 'Khả năng mưa {' + (p > 50 ? '>' : '<') + '} khả năng không mưa', 'Ngày kia khả năng mưa là ' + FR(k[0], k[1]) + ', tức là ' + b(k[2]) + '%'], 'Ngày mai chỉ có thể mưa hoặc không mưa nên hai xác suất cộng lại bằng 100%. So sánh ' + p + '% với ' + (100 - p) + '%. Đổi ' + ps(k[0], k[1]) + ' = ' + k[2] + '%.', { dau: '<=>' });
  }
  function b30_the() {
    var n = pick([10, 12, 15, 18, 20, 24]), T = pick(TC29.slice(0, 7)), L = [], r; for (var i = 1; i <= n; i++) if (T[1](i)) L.push(i); r = rg(L.length, n); if (r[1] === n || L.length < 2) return b30_the();
    return buoch('Hộp có ' + n + ' thẻ ghi các số từ 1 đến ' + n + '. Rút ngẫu nhiên một thẻ. Tính xác suất rút được thẻ ghi ' + T[0] + ':' + ' <small>(viết phân số chưa rút gọn, rồi viết kết quả là phân số tối giản)</small>', ['Số thẻ ghi ' + T[0] + ': ' + b(L.length), 'Xác suất: ' + FR(b(L.length), b(n)) + ' = ' + op(r[0], r[1])], cl(T[0]) + ' từ 1 đến ' + n + ' gồm: ' + L.join('; ') + '. Xác suất là ' + ps(L.length, n) + ' = ' + ps(r[0], r[1]) + '.');
  }
  function b30_timN() {
    var M = lay(MAU7, 2), p = pick([[1, 3], [1, 4], [2, 5], [1, 5], [2, 7], [3, 8], [3, 5], [2, 3]]), k = rnd(2, 6), a = p[0] * k, n = p[1] * k;
    return buoch('Hộp có một số bóng ' + M[0][1] + ' và ' + M[1][1] + ', trong đó có ' + a + ' bóng ' + M[0][1] + '. Lấy ngẫu nhiên một quả thì xác suất được bóng ' + M[0][1] + ' là ' + ps(p[0], p[1]) + '.', ['Gọi số bóng trong hộp là n: ' + FR(a, 'n') + ' = ' + FR(p[0], p[1]) + ' nên n = ' + b(n), 'Số bóng ' + M[1][1] + ': ' + b(n - a)], 'n = ' + a + ' · ' + p[1] + ' : ' + p[0] + ' = ' + n + '. Số bóng ' + M[1][1] + ': ' + n + ' − ' + a + ' = ' + (n - a) + ' (quả).');
  }
  function b30_them() {
    var M = lay(MAU7, 2), a = rnd(2, 6), c = a + rnd(2, 6), k = rnd(0, 1);
    return k ? buoch('Hộp có ' + a + ' bóng ' + M[0][1] + ' và ' + c + ' bóng ' + M[1][1] + '. Muốn xác suất lấy được mỗi màu đều là ' + FR(1, 2) + ':', ['Phải cho thêm ' + b(c - a) + ' bóng ' + M[0][1], 'Khi đó hộp có tất cả ' + b(2 * c) + ' quả'], 'Hai xác suất bằng nhau thì số bóng hai màu phải bằng nhau. Cần thêm ' + c + ' − ' + a + ' = ' + (c - a) + ' bóng ' + M[0][1] + ', hộp có 2 · ' + c + ' = ' + 2 * c + ' quả.', { v: hopBong([[M[0], a], [M[1], c]]) })
      : buoch('Hộp có ' + a + ' bóng ' + M[0][1] + ' và ' + c + ' bóng ' + M[1][1] + '. Cho thêm một số bóng ' + M[0][1] + ' để xác suất lấy được bóng ' + M[0][1] + ' là ' + FR(2, 3) + '.', ['Khi đó số bóng ' + M[0][1] + ' gấp ' + b(2) + ' lần số bóng ' + M[1][1] + ', tức là ' + b(2 * c) + ' quả', 'Phải cho thêm ' + b(2 * c - a) + ' bóng ' + M[0][1]], 'Xác suất ' + ps(2, 3) + ' nghĩa là cứ 3 quả thì 2 quả ' + M[0][1] + ', 1 quả ' + M[1][1] + '. Có ' + c + ' bóng ' + M[1][1] + ' nên cần 2 · ' + c + ' = ' + 2 * c + ' bóng ' + M[0][1] + ', thêm ' + 2 * c + ' − ' + a + ' = ' + (2 * c - a) + ' quả.', { v: hopBong([[M[0], a], [M[1], c]]) });
  }
  function b30_haiXX() {
    var s = pick([4, 5, 7, 9, 10, 3, 11]), L = [], r; for (var i = 1; i < 7; i++) if (s - i >= 1 && s - i <= 6) L.push('(' + i + '; ' + (s - i) + ')'); r = rg(L.length, 36);
    return buoch('Gieo đồng thời hai con xúc xắc cân đối, một đỏ, một xanh. Tính xác suất để tổng số chấm bằng ' + s + ':' + GHI, ['Mỗi con có 6 mặt nên có 6 · 6 = ' + b(36) + ' khả năng như nhau', 'Số khả năng có tổng bằng ' + s + ': ' + b(L.length), 'Xác suất: ' + op(r[0], r[1])], 'Các khả năng (đỏ; xanh): ' + L.join(', ') + '. Xác suất là ' + ps(L.length, 36) + ' = ' + ps(r[0], r[1]) + '.', { v: V('xx', Math.min(6, s - 1) + ',' + (s - Math.min(6, s - 1))) });
  }
  function b30_toMau() {
    var n = pick([6, 8, 10, 12]), d = rnd(1, n / 2 - 2), L = [], i, p = rg(d, n); for (i = 0; i < n; i++) L.push(i < d ? 'd' : 't'); L = shuffle(L);
    return buoch('Vòng quay có ' + n + ' phần bằng nhau, phần đỏ và phần trắng như hình.' + GHI, ['Xác suất mũi tên chỉ vào phần đỏ là ' + op(p[0], p[1]), 'Tô đỏ thêm ' + b(n / 2 - d) + ' phần nữa thì xác suất đó bằng ' + FR(1, 2)], 'Có ' + d + ' phần đỏ trong ' + n + ' phần: ' + ps(d, n) + (p[1] === n ? '' : ' = ' + ps(p[0], p[1])) + '. Muốn được ' + ps(1, 2) + ' thì cần ' + n / 2 + ' phần đỏ, phải tô thêm ' + n / 2 + ' − ' + d + ' = ' + (n / 2 - d) + ' phần.', { v: V('vq', L.join(','), 0), k: L.join('') });
  }
  function b30_dung() {
    var D1 = ['Xác suất của một biến cố luôn từ 0 đến 1', 'Biến cố có xác suất 99% vẫn có thể không xảy ra', 'Xác suất càng gần 1 thì biến cố càng dễ xảy ra', 'Biến cố chắc chắn có xác suất bằng 100%', 'Hai biến cố có khả năng xảy ra như nhau thì xác suất bằng nhau'], S1 = [['Có biến cố có xác suất bằng 1,5', 'xác suất không vượt quá 1'], ['Xác suất 1% nghĩa là biến cố không thể xảy ra', 'biến cố không thể có xác suất 0, còn 1% thì vẫn có thể xảy ra'], ['Xác suất được mặt 6 chấm lớn hơn xác suất được mặt 1 chấm', 'các mặt xúc xắc cân đối có khả năng như nhau, đều là 1/6'], ['Tung đồng xu được sấp thì lần sau xác suất ngửa lớn hơn 1/2', 'mỗi lần tung, xác suất ngửa vẫn là 1/2'], ['Ngày mai mưa hoặc không mưa nên xác suất mưa là 1/2', 'hai khả năng này chưa chắc như nhau']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b30_lop() {
    var p = pick([[2, 5], [3, 7], [4, 9], [3, 8], [5, 9], [4, 7], [5, 8]]), k = Math.ceil(28 / p[1]) + rnd(0, 1), n = p[1] * k, a = p[0] * k;
    return buoch('Lớp 7A có ' + n + ' học sinh. Chọn ngẫu nhiên một bạn thì xác suất chọn được bạn nữ là ' + ps(p[0], p[1]) + '.' + GHI, ['Số bạn nữ: ' + b(a), 'Số bạn nam: ' + b(n - a), 'Xác suất chọn được bạn nam: ' + op(p[1] - p[0], p[1])], 'Số bạn nữ: ' + n + ' · ' + ps(p[0], p[1]) + ' = ' + a + '. Số bạn nam: ' + n + ' − ' + a + ' = ' + (n - a) + '. Xác suất chọn được bạn nam: ' + ps(n - a, n) + ' = ' + ps(p[1] - p[0], p[1]) + ', đúng bằng 1 − ' + ps(p[0], p[1]) + '.');
  }
  function b30_congBang() {
    var n = hai(), T = [['Gieo một con xúc xắc. {A} thắng nếu được số chẵn, {B} thắng nếu được số lẻ.', 0, 'Số chẵn có 3 mặt (2; 4; 6), số lẻ có 3 mặt (1; 3; 5) nên xác suất thắng của hai bạn đều bằng 1/2.'], ['Gieo một con xúc xắc. {A} thắng nếu được số nhỏ hơn 3, {B} thắng nếu được số từ 3 trở lên.', 2, 'Nhỏ hơn 3 chỉ có 2 mặt (1; 2), từ 3 trở lên có 4 mặt nên {B} dễ thắng hơn: 4/6 so với 2/6.'], ['Gieo hai đồng xu. {A} thắng nếu được hai mặt giống nhau, {B} thắng nếu được hai mặt khác nhau.', 0, 'Có 4 khả năng như nhau: sấp sấp, ngửa ngửa, sấp ngửa, ngửa sấp. Giống nhau có 2, khác nhau có 2 nên hai bạn có cơ hội như nhau.'], ['Gieo một con xúc xắc. {A} thắng nếu được số nguyên tố, {B} thắng nếu được số chia hết cho 3.', 1, 'Số nguyên tố có 3 mặt (2; 3; 5), chia hết cho 3 có 2 mặt (3; 6) nên {A} dễ thắng hơn.'], ['Gieo hai con xúc xắc. {A} thắng nếu tổng số chấm bằng 7, {B} thắng nếu tổng số chấm bằng 12.', 1, 'Tổng bằng 7 có 6 khả năng, tổng bằng 12 chỉ có 1 khả năng (6; 6) nên {A} dễ thắng hơn.'], ['Quay vòng quay 8 phần bằng nhau ghi số từ 1 đến 8. {A} thắng nếu được số lớn hơn 3, {B} thắng nếu được số không lớn hơn 3.', 1, 'Lớn hơn 3 có 5 phần, không lớn hơn 3 có 3 phần nên {A} dễ thắng hơn: 5/8 so với 3/8.']], X = pick(T), g = { A: n[0], B: n[1] }, f = H.f;
    return thu('Hai bạn cùng chơi: ' + f(X[0], g) + ' Trò chơi có công bằng không?', ['Công bằng, hai bạn có cơ hội như nhau', 'Không, ' + n[0] + ' dễ thắng hơn', 'Không, ' + n[1] + ' dễ thắng hơn'], X[1], f(X[2], g));
  }
  D.t30 = { 2: [b30_vong, b30_noi, b30_hop, b30_xucXac, b30_xep, b30_phanTram, b30_the], 3: [b30_timN, b30_them, b30_haiXX, b30_toMau, b30_dung, b30_lop, b30_congBang] };

  /* ===== QUAN HỆ GIỮA CÁC YẾU TỐ TRONG TAM GIÁC: hàm dùng chung ===== */
  /* tam giác biết ba cạnh AB, BC, CA; đáy BC nằm ngang, vừa khung mr × mc */
  function tgCanh(ab, bc, ca, mr, mc) { var x = (ab * ab + bc * bc - ca * ca) / (2 * bc), y = Math.sqrt(Math.max(1, ab * ab - x * x)), l = Math.min(0, x), r = Math.max(bc, x), k = Math.min((mr || 200) / (r - l), (mc || 130) / y); return { A: [x * k, -y * k], B: [0, 0], C: [bc * k, 0], w: bc * k, k: k }; }
  function veTG(T, v, g, l) { return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br')]), 'ABC*' + (l ? ';' + l : ''), v || '', g || ''); }
  function veCanh(c) { var T = tgCanh(c[0], c[1], c[2]); return veTG(T, '', '', 'AB=' + c[0] + ' cm;BC=' + c[1] + ' cm;AC=' + c[2] + ' cm'); }
  function dauSS(x, y) { return '{' + (x < y ? '<' : x > y ? '>' : '=') + '}'; }
  function lech(L, d) { return L.every(function (x, i) { return L.every(function (y, j) { return i === j || Math.abs(x - y) >= d; }); }); }
  /* điểm A ngoài đường thẳng d, H là chân đường vuông góc; các điểm khác trên d cho theo hoành độ */
  function xien(P, l, g) { var xs = P.map(function (p) { return p[1]; }).concat([0]), a = Math.min.apply(null, xs) - 34, z = Math.max.apply(null, xs) + 40; return V('hh', 'A:0:-92:t.,H:0:0:b,' + P.map(function (p) { return p[0] + ':' + p[1] + ':0:b'; }).join(',') + ',X:' + a + ':0:0,Y:' + z + ':0:0', 'XY:d;AH' + P.map(function (p) { return ';A' + p[0]; }).join('') + (l ? ';' + l : ''), '', 'AHY=r' + (g ? ';' + g : '')); }

  /* ---------- Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác ---------- */
  function b31_xepCanh() {
    var g = ba(34), T; if (!lech(g, 6)) return b31_xepCanh(); T = tamGiac(g[0], g[1], 200, 130); var L = [['BC', g[0]], ['AC', g[1]], ['AB', g[2]]].sort(function (x, y) { return x[1] - y[1]; });
    return xep('Tam giác ABC có góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. Xếp ba cạnh theo thứ tự <b>từ ngắn đến dài</b>:', L.map(function (x) { return x[0]; }), 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + g[2] + '°. Góc nào lớn hơn thì cạnh đối diện với nó dài hơn. Đối diện góc A là BC, góc B là AC, góc C là AB nên ' + L.map(function (x) { return x[0]; }).join(' < ') + '.', { visual: veTG(T, '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°'), key: g.join() });
  }
  function b31_xepGoc() {
    var c = baCanh(), L = [['Góc A', c[1]], ['Góc B', c[2]], ['Góc C', c[0]]].sort(function (x, y) { return x[1] - y[1]; }), D0 = { 'Góc A': 'BC', 'Góc B': 'AC', 'Góc C': 'AB' }; if (c[0] + c[1] + c[2] - 2 * Math.max.apply(null, c) < 2) return b31_xepGoc();
    return xep('Tam giác ABC có AB = ' + c[0] + ' cm, BC = ' + c[1] + ' cm, AC = ' + c[2] + ' cm. Xếp ba góc theo thứ tự <b>từ nhỏ đến lớn</b>:', L.map(function (x) { return x[0]; }), 'Cạnh nào dài hơn thì góc đối diện với nó lớn hơn. ' + L.map(function (x) { return x[0] + ' đối diện với ' + D0[x[0]] + ' = ' + x[1] + ' cm'; }).join('; ') + '.', { visual: veCanh(c), key: c.join() });
  }
  function b31_dauGoc() {
    var g = ba(34), T; if (!lech(g, 5)) return b31_dauGoc(); T = tamGiac(g[0], g[1], 200, 130);
    return buoch('Tam giác ABC có góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. So sánh các cạnh:', ['Góc C = ' + dd(g[2]), 'Góc A ' + dauSS(g[0], g[1]) + ' góc B nên BC ' + dauSS(g[0], g[1]) + ' AC', 'Góc C ' + dauSS(g[2], g[1]) + ' góc B nên AB ' + dauSS(g[2], g[1]) + ' AC'], 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + g[2] + '°. Cạnh đối diện với góc lớn hơn là cạnh lớn hơn: đối diện góc A là BC, góc B là AC, góc C là AB.', { dau: '<=>', v: veTG(T, '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°') });
  }
  function b31_doiDien() {
    var X = pick(['MNP', 'DEF', 'HIK', 'PQR', 'ABC', 'EGH', 'KLM', 'RST']).split(''), a = rnd(0, 2), L = [['Góc ' + X[0], 'Cạnh ' + X[1] + X[2]], ['Góc ' + X[1], 'Cạnh ' + X[0] + X[2]], ['Góc ' + X[2], 'Cạnh ' + X[0] + X[1]]];
    return noi('Trong tam giác ' + X.join('') + ', nối mỗi góc với cạnh <b>đối diện</b> với nó:', L, 'Cạnh đối diện với một góc là cạnh không đi qua đỉnh của góc đó. Góc ' + X[a] + ' có đỉnh ' + X[a] + ' nên cạnh đối diện không có chữ ' + X[a] + ': ' + L[a][1].toLowerCase().replace(/ (.*)$/, function (m, t) { return ' ' + t.toUpperCase(); }) + '.', { visual: V('hh', X[0] + ':' + rnd(30, 120) + ':-96:t,' + X[1] + ':0:0:bl,' + X[2] + ':165:0:br', X.join('') + '*') });
  }
  function b31_dungSai() {
    var D1 = ['Trong tam giác vuông, cạnh huyền là cạnh dài nhất', 'Trong tam giác tù, cạnh đối diện với góc tù là cạnh dài nhất', 'Tam giác ABC có AB > AC thì góc C > góc B', 'Tam giác có hai góc bằng nhau thì hai cạnh đối diện bằng nhau', 'Tam giác ABC có góc A = 95° thì BC là cạnh dài nhất'], S1 = [['Tam giác ABC có AB > AC thì góc B > góc C', 'đối diện với AB là góc C nên góc C lớn hơn góc B'], ['Trong tam giác vuông, cạnh kề góc vuông là cạnh dài nhất', 'cạnh dài nhất là cạnh huyền, đối diện với góc vuông'], ['Tam giác ABC có góc A lớn nhất thì AB dài nhất', 'đối diện với góc A là cạnh BC'], ['Góc nhỏ nhất của tam giác đối diện với cạnh dài nhất', 'góc nhỏ nhất đối diện với cạnh ngắn nhất'], ['Cạnh dài gấp đôi thì góc đối diện lớn gấp đôi', 'chỉ so sánh được lớn hơn, bé hơn, không có tỉ lệ như vậy']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b31_can() {
    var a = rnd(15, 72) * 2, c = 90 - a / 2, T = tgCan(a); if (a === 60 || Math.abs(a - c) < 6) return b31_can();
    return buoch('Tam giác ABC cân tại A, góc A = ' + a + '°. So sánh cạnh đáy BC với cạnh bên AB:', ['Góc B = góc C = (180° − ' + a + '°) : 2 = ' + dd(c), 'Góc A ' + dauSS(a, c) + ' góc C', 'Vậy BC ' + dauSS(a, c) + ' AB'], 'Đối diện với góc A là cạnh đáy BC, đối diện với góc C là cạnh bên AB. ' + a + '° ' + (a > c ? 'lớn hơn ' : 'bé hơn ') + c + '° nên BC ' + (a > c ? 'dài hơn' : 'ngắn hơn') + ' AB.', { dau: '<=>', v: veTG(T, 'AB1,AC1', 'BAC=' + a + '°') });
  }
  function b31_gocNgoai() {
    var g = ba(34), n = 180 - g[2], T; if (!lech(g, 6)) return b31_gocNgoai(); T = tamGiac(g[0], g[1], 160, 120);
    return buoch('Góc ngoài tại đỉnh C của tam giác ABC bằng ' + n + '°, góc A = ' + g[0] + '°. So sánh các cạnh:', ['Góc ACB = ' + dd(g[2]) + ' ; góc B = ' + dd(g[1]), 'AB ' + dauSS(g[2], g[0]) + ' BC ; AC ' + dauSS(g[1], g[0]) + ' BC'], 'Góc ACB = 180° − ' + n + '° = ' + g[2] + '°. Góc B = ' + n + '° − ' + g[0] + '° = ' + g[1] + '°. So sánh góc C, góc B với góc A (' + g[0] + '°) rồi suy ra cạnh đối diện.', { dau: '<=>', v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), ['X', T.w + 64, 0, '0']]), 'ABC*;CX>:x', '', 'BAC=' + g[0] + '°;ACX=' + n + '°') });
  }
  var b31_xep = cm([
    { q: 'Tam giác ABC có AB < AC. Trên cạnh AC lấy điểm D sao cho AD = AB. Chứng tỏ góc ABC > góc ACB.', s: ['Tam giác ABD cân tại A nên góc ABD = góc ADB', 'Góc ADB là góc ngoài của tam giác BDC nên góc ADB > góc C', 'Suy ra góc ABD > góc C', 'Tia BD nằm giữa hai tia BA và BC nên góc ABC > góc ABD', 'Vậy góc ABC > góc ACB'], t: [[], [], [0, 1], [], [2, 3]], e: 'So sánh hai góc qua một góc trung gian: góc ABC > góc ABD = góc ADB > góc C.', v: ['hh', 'A:60:-104:t,B:0:0:bl,C:200:0:br,D:156.4:-32.4:tr', 'ABC*;BD', 'AB1,AD1', 'ABD=1;ADB=1'] },
    { q: 'Tam giác ABC vuông tại A. Tia phân giác của góc B cắt AC tại D. Chứng tỏ DA < DC.', s: ['Kẻ DE vuông góc với BC tại E', 'ΔABD = ΔEBD (cạnh huyền – góc nhọn)', 'Suy ra DA = DE', 'Tam giác DEC vuông tại E nên cạnh huyền DC > DE', 'Vậy DA < DC'], t: [[], [0], [1], [0], [2, 3]], e: 'Đưa DA về đoạn bằng nó là DE, rồi so sánh DE với DC trong tam giác vuông DEC.', v: ['hh', 'A:0:0:bl,B:0:-110:tl,C:150:0:br,D:55.8:0:b,E:88.7:-45:tr', 'ABC*;BD;DE', '', 'BAC=r;DEC=r;ABD=1;DBC=1'] },
    { q: 'Tam giác ABC có AB < AC, M là trung điểm của BC. Chứng tỏ góc BAM > góc CAM.', d: ['Trên tia đối của tia MA lấy điểm D sao cho MD = MA'], c: ['ΔAMB = ΔDMC (c.g.c)', 'Suy ra CD = AB và góc BAM = góc CDM', 'Vì CD = AB < AC nên trong tam giác ACD, góc CAD < góc CDA', 'Vậy góc BAM > góc CAM'], e: 'Hai góc BAM và CAM ở hai tam giác khác nhau. Kéo dài trung tuyến để đưa về cùng tam giác ACD.', v: ['hh', 'A:45:-86:t,B:0:0:bl,C:180:0:br,M:90:0:tr,D:135:86:b', 'ABC*;AD;CD-', 'BM1,CM1,AM2,DM2'] }
  ]);
  function b31_haiTG() {
    var B = rnd(40, 70), n = rnd(100, 130), C = rnd(30, 60), k = 180 - n, bad = n - B, dac = k - C, T, w; if (dac < 15 || bad < 18 || Math.abs(B - k) < 5 || Math.abs(B - C) < 5) return b31_haiTG();
    T = tamGiac(bad + dac, B, 220, 125); w = kc(T.A, T.B) * Math.sin(bad * RAD) / Math.sin(k * RAD); if (w < 40 || T.w - w < 72) return b31_haiTG();
    return buoch('Điểm D nằm giữa B và C, góc B = ' + B + '°, góc ADC = ' + n + '°, góc C = ' + C + '°. So sánh các đoạn thẳng:', ['Góc ADB = ' + dd(k) + ' nên AB ' + dauSS(k, B) + ' AD', 'Trong tam giác ADC có góc ADC là góc tù nên AC {>} AD', 'Góc C ' + dauSS(C, B) + ' góc B nên AB ' + dauSS(C, B) + ' AC'], 'Góc ADB = 180° − ' + n + '° = ' + k + '°. Trong tam giác ABD: đối diện góc ADB là AB, đối diện góc B là AD. Trong tam giác ADC: đối diện góc tù ADC là cạnh dài nhất AC. Trong tam giác ABC: đối diện góc C là AB, đối diện góc B là AC.', { dau: '<=>', v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), ['D', w, 0, 'b']]), 'ABC*;AD', '', 'ABC=' + B + '°;ACB=' + C + '°;ADC=' + n + '°') });
  }
  function b31_tiLe() {
    var r = shuffle(pick([[2, 3, 4], [3, 4, 5], [1, 2, 3], [2, 3, 5], [3, 5, 7], [4, 5, 6], [1, 3, 5], [2, 3, 7]])), s = r[0] + r[1] + r[2], k = 180 / s, g = r.map(function (x) { return x * k; });
    return buoch('Ba góc A, B, C của tam giác ABC tỉ lệ với ' + r.join('; ') + '. So sánh các cạnh:', ['Mỗi phần: 180° : ' + b(s) + ' = ' + dd(k), 'Góc A = ' + dd(g[0]) + ' ; góc B = ' + dd(g[1]) + ' ; góc C = ' + dd(g[2]), 'BC ' + dauSS(g[0], g[1]) + ' AC ; AC ' + dauSS(g[1], g[2]) + ' AB'], 'Tổng ba góc 180° ứng với ' + s + ' phần, mỗi phần ' + k + '°. Góc A = ' + g[0] + '°, góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Góc lớn hơn thì cạnh đối diện dài hơn.', { dau: '<=>' });
  }
  function b31_chuVi() {
    var c = baCanh(), P = c[0] + c[1] + c[2]; if (P - 2 * Math.max.apply(null, c) < 2) return b31_chuVi();
    return buoch('Tam giác ABC có chu vi ' + P + ' cm, AB = ' + c[0] + ' cm, BC = ' + c[1] + ' cm. So sánh các góc:', ['AC = ' + b(c[2]) + ' cm', 'Góc C ' + dauSS(c[0], c[1]) + ' góc A', 'Góc B ' + dauSS(c[2], c[1]) + ' góc A'], 'AC = ' + P + ' − ' + c[0] + ' − ' + c[1] + ' = ' + c[2] + ' (cm). Đối diện với AB là góc C, với BC là góc A, với AC là góc B. Cạnh dài hơn thì góc đối diện lớn hơn.', { dau: '<=>', v: '' });
  }
  function b31_daiNhat() {
    var A = rnd(70, 95), b1 = rnd(38, 65), d1 = 180 - A - b1, g = ba(40), T = [], w = 150, C = g[0], b2 = g[1], d2 = g[2]; if (d1 < 35 || A - Math.max(b1, d1) < 8 || !lech(g, 7)) return b31_daiNhat();
    var P = giao([0, 0], b1, [w, 0], 180 - d1), Q = giao([0, 0], -b2, [w, 0], 180 + d2), M = Math.max(C, b2, d2), dung = M === C ? 'BD' : M === b2 ? 'CD' : 'BC', t = { AB: 1, AD: 1, BC: 1, CD: 1, BD: 1 }; if (-P[1] > 120 || Q[1] > 135) return b31_daiNhat(); delete t[dung]; var S1 = Object.keys(t).filter(function (x) { return x !== 'BD'; }); S1 = dung === 'BD' ? lay(S1, 3) : ['BD'].concat(lay(S1, 2));
    return chon('Theo số đo các góc ghi trên hình (hình chỉ để minh họa), đoạn thẳng nào <b>dài nhất</b>?', dung, S1, 'Tam giác ABD: góc ADB = 180° − ' + A + '° − ' + b1 + '° = ' + d1 + '°, góc A lớn nhất nên BD dài nhất. Tam giác BCD: góc BDC = 180° − ' + C + '° − ' + b2 + '° = ' + d2 + '°, góc lớn nhất là ' + M + '° nên cạnh dài nhất là ' + (dung) + '. ' + (dung === 'BD' ? 'Cả hai tam giác đều cho BD dài nhất.' : 'Vì ' + dung + ' > BD nên ' + dung + ' dài nhất trong hình.'), { v: V('hh', diem([pt('A', P, 't'), pt('B', [0, 0], 'l'), pt('D', [w, 0], 'r'), pt('C', Q, 'b')]), 'ABCD*;BD', '', 'BAD=' + A + '°;ABD=' + b1 + '°;BCD=' + C + '°;CBD=' + b2 + '°'), l: 'sym', k: [A, b1, C, b2].join() });
  }
  function b31_anX() {
    var x = rnd(12, 30), p = rnd(1, 2), q = rnd(2, 4), c = rnd(1, 7) * 5, A = p * x + c, B = q * x, C = 180 - A - B; if (A === B || C < 20 || C === B || C === A || Math.abs(A - B) < 4 || Math.abs(B - C) < 4) return b31_anX(); var h = function (k) { return k === 1 ? '' : k; };
    return buoch('Tam giác ABC có góc A = (' + h(p) + 'x + ' + c + ')°, góc B = (' + q + 'x)°, góc C = ' + C + '°. Tìm x rồi so sánh các cạnh:', [b(p + q) + 'x + ' + c + ' = 180 − ' + C + ' nên x = ' + b(x), 'Góc A = ' + dd(A) + ' ; góc B = ' + dd(B), 'BC ' + dauSS(A, B) + ' AC ; AB ' + dauSS(C, B) + ' AC'], (p + q) + 'x + ' + c + ' = ' + (180 - C) + ' nên x = ' + (180 - C - c) + ' : ' + (p + q) + ' = ' + x + '. Góc A = ' + A + '°, góc B = ' + B + '°, góc C = ' + C + '°. Góc lớn hơn thì cạnh đối diện dài hơn.', { dau: '<=>' });
  }
  function b31_sai() {
    var g = ba(34), z = rnd(0, 3), T, L, e, s; if (!lech(g, 7) || g[2] % 10 === 0) return b31_sai(); T = tamGiac(g[0], g[1], 190, 115); s = [['BC', g[0]], ['AC', g[1]], ['AB', g[2]]].sort(function (x, y) { return y[1] - x[1]; });
    var ten = { BC: 'góc A', AC: 'góc B', AB: 'góc C' }, chuoi = function (M) { return M.map(function (x) { return ten[x[0]]; }).join(' > '); }, canh = function (M) { return M.map(function (x) { return x[0]; }).join(' > '); };
    L = ['Góc A = ' + g[0] + '°, góc B = ' + g[1] + '°', 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + g[2] + '°', 'Vì vậy ' + chuoi(s), 'Suy ra ' + canh(s)];
    if (z === 0) { var w = g[2] + 10, s2 = [['BC', g[0]], ['AC', g[1]], ['AB', w]].sort(function (x, y) { return y[1] - x[1]; }); if (w === g[0] || w === g[1]) return b31_sai(); L[1] = 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + w + '°'; L[2] = 'Vì vậy ' + chuoi(s2); L[3] = 'Suy ra ' + canh(s2); e = 'Dòng 2 tính sai: 180° − ' + g[0] + '° − ' + g[1] + '° = ' + g[2] + '°.'; }
    if (z === 1) { var M = [s[1], s[0], s[2]]; L[2] = 'Vì vậy ' + chuoi(M); L[3] = 'Suy ra ' + canh(M); e = 'Dòng 3: ' + s[0][1] + '° > ' + s[1][1] + '° > ' + s[2][1] + '° nên phải là ' + chuoi(s) + '.'; }
    if (z === 2) { var N0 = s.slice().reverse(); L[3] = 'Suy ra ' + canh(N0); e = 'Dòng 4: góc lớn hơn thì cạnh đối diện phải dài hơn nên ' + canh(s) + '.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng.';
    return thu('' + hai()[0] + ' so sánh ba cạnh của tam giác ABC như sau. Bài làm sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: veTG(T, '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°') + khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: g.join() + z });
  }
  D.t31 = { 2: [b31_xepCanh, b31_xepGoc, b31_dauGoc, b31_doiDien, b31_dungSai, b31_can, b31_gocNgoai], 3: [b31_xep, b31_haiTG, b31_tiLe, b31_chuVi, b31_daiNhat, b31_anX, b31_sai] };

  /* ---------- Bài 32. Quan hệ giữa đường vuông góc và đường xiên ---------- */
  function b32_nhanBiet() {
    var P = shuffle(['B', 'C', 'E', 'M', 'N']).slice(0, 3), x = [-rnd(45, 95), rnd(35, 60), rnd(95, 140)], L = [['AH', 0], ['A' + P[0], 1], ['A' + P[1], 1], ['H' + P[2], 2], [P[0] + P[1], 2]];
    return nhom('AH vuông góc với đường thẳng d tại H. Xếp các đoạn thẳng vào nhóm đúng (tính từ điểm A đến d):', ['Đường vuông góc', 'Đường xiên', 'Không phải hai loại này'], L, 'Đoạn nối A với chân đường vuông góc H là đường vuông góc. Đoạn nối A với điểm khác trên d là đường xiên. Đoạn nằm trên d không đi qua A nên không thuộc hai loại này.', { visual: xien(P.map(function (p, i) { return [p, x[i]]; })), key: P.join('') });
  }
  function b32_ngan() {
    var h = rnd(4, 12), u = h + rnd(1, 4), v = u + rnd(1, 4), k = rnd(0, 1), x = Math.sqrt(u * u - h * h) * 92 / h, y = Math.sqrt(v * v - h * h) * 92 / h; if (x < 34 || y > 165 || y - x < 34 || k && x + y > 250) return b32_ngan(); if (rnd(0, 1)) { var t = u; u = v; v = t; t = x; x = y; y = t; }
    return buoch('AH ⊥ d tại H, B và C thuộc d. Biết AB = ' + u + ' cm, AC = ' + v + ' cm, AH = ' + h + ' cm.', ['Khoảng cách từ A đến đường thẳng d là ' + b(h) + ' cm', 'AH {<} AB ; AH {<} AC', 'HB ' + dauSS(x, y) + ' HC'], 'Khoảng cách từ một điểm đến đường thẳng là độ dài đoạn vuông góc, ở đây là AH = ' + h + ' cm. Đường vuông góc ngắn hơn mọi đường xiên. ' + (u < v ? 'Đường xiên AB ngắn hơn AC nên B' : 'Đường xiên AC ngắn hơn AB nên C') + ' gần H hơn.', { dau: '<=>', v: xien([['B', k ? -Math.round(x) : Math.round(x)], ['C', Math.round(y)]]) });
  }
  function b32_vuong() {
    var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]), k = rnd(0, 1), a = t[k], c = t[1 - k], T = [a, c]; var s = 150 / Math.max(a, c, 1); if (Math.min(a, c) * s < 48) s = 48 / Math.min(a, c); if (Math.max(a, c) * s > 200) return b32_vuong();
    return buoch('Tam giác ABC vuông tại A có AB = ' + a + ' cm, AC = ' + c + ' cm, BC = ' + t[2] + ' cm.', ['Khoảng cách từ B đến đường thẳng AC là ' + b(a) + ' cm', 'Khoảng cách từ C đến đường thẳng AB là ' + b(c) + ' cm', 'Khoảng cách từ A đến đường thẳng BC {<} ' + Math.min(a, c) + ' cm'], 'BA ⊥ AC nên khoảng cách từ B đến AC là BA = ' + a + ' cm. CA ⊥ AB nên khoảng cách từ C đến AB là CA = ' + c + ' cm. Từ A đến BC, cả AB và AC đều là đường xiên nên khoảng cách nhỏ hơn cả hai.', { dau: '<=>', v: V('hh', diem([['A', 0, 0, 'bl'], ['B', 0, -a * s, 'tl'], ['C', c * s, 0, 'br']]), 'ABC*;AB=' + a + ' cm;AC=' + c + ' cm;BC=' + t[2] + ' cm', '', 'BAC=r') });
  }
  function b32_cn() {
    var a = rnd(7, 15), c = rnd(3, a - 2), k = 170 / a, h = Math.max(50, c * k);
    return buoch('Hình chữ nhật ABCD có AB = ' + a + ' cm, BC = ' + c + ' cm.', ['Khoảng cách từ A đến đường thẳng CD là ' + b(c) + ' cm', 'Khoảng cách từ C đến đường thẳng AD là ' + b(a) + ' cm', 'AC {>} ' + a + ' cm'], 'AD ⊥ CD nên khoảng cách từ A đến CD là AD = BC = ' + c + ' cm. CD ⊥ AD nên khoảng cách từ C đến AD là CD = AB = ' + a + ' cm. Từ C đến đường thẳng AD, đoạn CA là đường xiên nên dài hơn đường vuông góc CD.', { dau: '<=>', v: V('hh', diem([['A', 0, -h, 'tl'], ['B', 170, -h, 'tr'], ['C', 170, 0, 'br'], ['D', 0, 0, 'bl']]), 'ABCD*;AC-;AB=' + a + ' cm;BC=' + c + ' cm', '', 'ADC=r') });
  }
  function b32_xepXien() {
    var P = shuffle(['B', 'C', 'D', 'E']).slice(0, 3), x = [rnd(34, 50), 0, 0], L; x[1] = x[0] + rnd(36, 50); x[2] = x[1] + rnd(36, 50); L = ['AH'].concat(P.map(function (p) { return 'A' + p; }));
    return xep('AH ⊥ d tại H. Trên d có H' + P[0] + ' < H' + P[1] + ' < H' + P[2] + '. Xếp các đoạn thẳng theo thứ tự <b>từ ngắn đến dài</b>:', L, 'Đường vuông góc AH ngắn nhất. Góc A' + P[0] + P[1] + ' là góc ngoài của tam giác vuông AH' + P[0] + ' nên là góc tù, vì vậy A' + P[1] + ' > A' + P[0] + '. Tương tự A' + P[2] + ' > A' + P[1] + '. Chân càng xa H thì đường xiên càng dài.', { visual: xien(P.map(function (p, i) { return [p, x[i]]; })), key: P.join('') });
  }
  function b32_thucTe() {
    var n = hai()[0], T = pick([['{A} đứng ở điểm M trên bờ, muốn bơi sang bờ bên kia theo đường ngắn nhất. Hai bờ là hai đường thẳng song song. {A} nên bơi theo hướng nào?', 'Hướng vuông góc với bờ bên kia', ['Hướng tạo với bờ một góc 45°', 'Hướng tới cây to nhất ở bờ bên kia', 'Hướng nào cũng dài như nhau']], ['Người ta cần đặt ống dẫn nước thẳng từ giếng G ra con mương (coi là đường thẳng d) sao cho tốn ít ống nhất. Đặt ống thế nào?', 'Vuông góc với d', ['Song song với d', 'Nối G với đầu mương', 'Nối G với giữa con mương']], ['Muốn đo khoảng cách từ một gốc cây đến con đường thẳng, phải đo đoạn thẳng nào?', 'Đoạn từ gốc cây, vuông góc với con đường', ['Đoạn từ gốc cây đến cột mốc gần nhất', 'Đoạn từ gốc cây đến đầu con đường', 'Đoạn dài nhất kẻ từ gốc cây đến con đường']], ['Thành tích nhảy xa là khoảng cách từ vết chân gần nhất trên hố cát đến vạch giậm nhảy. Phải đo thế nào?', 'Kéo thước vuông góc với vạch giậm nhảy', ['Kéo thước từ vết chân đến chỗ đặt chân giậm', 'Kéo thước từ vết chân đến đầu vạch giậm', 'Kéo thước từ vết chân đến chỗ bắt đầu chạy đà']], ['{A} đứng trong sân, muốn chạy tới hàng rào thẳng nhanh nhất. {A} nên chạy thế nào?', 'Chạy vuông góc với hàng rào', ['Chạy tới cột đầu của hàng rào', 'Chạy tới cột giữa của hàng rào', 'Chạy chéo 60° so với hàng rào']]]);
    return chon(H.f(T[0], { A: n }), T[1], T[2], 'Trong các đoạn nối một điểm với các điểm của một đường thẳng, đoạn vuông góc là ngắn nhất. Độ dài đoạn đó gọi là khoảng cách từ điểm đến đường thẳng.');
  }
  function b32_coThe() {
    var h = rnd(4, 15), D1 = [h + 1, h + 2, h + 3, h * 2], S1 = [h, h - 1, h - 2, Math.max(1, Math.floor(h / 2))].filter(function (x, i, A) { return A.indexOf(x) === i; });
    return nhieu('Khoảng cách từ điểm A đến đường thẳng d là AH = ' + h + ' cm (H thuộc d). Điểm B thuộc d và B khác H. Độ dài AB có thể là số nào?', lay(D1, 2).map(function (x) { return x + ' cm'; }), lay(S1, 3).map(function (x) { return x + ' cm'; }), 'AB là đường xiên nên AB > AH = ' + h + ' cm. Chỉ các số lớn hơn ' + h + ' mới được, kể cả số bằng ' + h + ' cũng không được vì B khác H.', { v: xien([['B', rnd(50, 110)]]) });
  }
  var b32_xep = cm([
    { q: 'Tam giác ABC nhọn, BE ⊥ AC tại E, CF ⊥ AB tại F. Chứng tỏ BE + CF < AB + AC.', g: ['BE là đường vuông góc, BA là đường xiên kẻ từ B đến AC nên BE < AB', 'CF là đường vuông góc, CA là đường xiên kẻ từ C đến AB nên CF < AC'], c: ['Cộng hai bất đẳng thức trên', 'Vậy BE + CF < AB + AC'], e: 'So sánh từng đường vuông góc với đường xiên cùng kẻ từ một điểm rồi cộng lại.', v: ['hh', 'A:66:-112:t,B:0:0:bl,C:170:0:br,E:91.3:-85.1:tr,F:43.8:-74.3:tl', 'ABC*;BE;CF', '', 'BEC=r;CFB=r'] },
    { q: 'Tam giác ABC vuông tại A, D nằm giữa A và B, E nằm giữa A và C. Chứng tỏ DE < BC.', g: ['Góc BDE là góc ngoài của tam giác vuông ADE nên là góc tù, suy ra BE > DE', 'Góc BEC là góc ngoài của tam giác vuông ABE nên là góc tù, suy ra BC > BE'], c: ['Do đó BC > BE > DE', 'Vậy DE < BC'], e: 'Dùng BE làm đoạn trung gian: trong tam giác có góc tù, cạnh đối diện với góc tù là cạnh dài nhất.', v: ['hh', 'A:0:0:bl,B:0:-110:tl,C:160:0:br,D:0:-52:l,E:74:0:b', 'ABC*;DE;BE', '', 'BAC=r'] },
    { q: 'Tam giác ABC có D nằm giữa B và C. Kẻ BE ⊥ AD tại E, CF ⊥ AD tại F. Chứng tỏ BE + CF ≤ BC.', s: ['BE ⊥ AD tại E nên BE ≤ BD', 'CF ⊥ AD tại F nên CF ≤ CD', 'Cộng lại được BE + CF ≤ BD + CD', 'Vì D nằm giữa B và C nên BD + CD = BC', 'Vậy BE + CF ≤ BC'], t: [[], [], [0, 1], [], [2, 3]], e: 'Đường vuông góc ngắn hơn hoặc bằng đường xiên kẻ từ cùng một điểm. Dấu bằng xảy ra khi AD ⊥ BC.', v: ['hh', 'A:50:-100:t,B:0:0:bl,C:180:0:br,D:92:0:t,E:78.1:-33.2:r,F:105:31:b', 'ABC*;AF;BE;CF', '', 'BEA=r;CFA=r'] },
    { q: 'Tam giác ABC vuông tại A, M là trung điểm của AC. Kẻ AE ⊥ BM tại E, CF ⊥ BM tại F. Chứng tỏ 2 · AB < BE + BF.', s: ['ΔAEM = ΔCFM (cạnh huyền – góc nhọn) nên ME = MF', 'BE + BF = (BM − ME) + (BM + MF) = 2 · BM', 'BA ⊥ AC nên BA < BM', 'Vậy 2 · AB < BE + BF'], t: [[], [0], [], [1, 2]], e: 'BA là đường vuông góc, BM là đường xiên kẻ từ B đến AC. Tổng BE + BF đúng bằng hai lần BM.', v: ['hh', 'A:0:0:bl,B:0:-110:tl,C:140:0:tr,M:70:0:t,E:49.8:-31.7:tr,F:90.2:31.7:b', 'ABC*;BF;AE;CF', 'AM1,CM1', 'BAC=r;AEB=r;CFB=r'] }
  ]);
  function b32_dienTich() {
    var t = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), k = t[0] === 3 ? pick([1, 2, 3, 4, 5, 6]) : t[0] === 5 ? 0 : 0, a, c, d, h; if (!k) return b32_dienTich(); a = t[0] * k; c = t[1] * k; d = t[2] * k; h = Math.round(a * c / d * 10) / 10; if (rnd(0, 1)) { var z = a; a = c; c = z; } var s = 160 / Math.max(a, c), B = [0, -a * s], C = [c * s, 0], m = (a * a) / (d * d), Hh = giua(B, C, m);
    return buoch('Tam giác ABC vuông tại A có AB = ' + a + ' cm, AC = ' + c + ' cm, BC = ' + d + ' cm. AH ⊥ BC tại H. Tính khoảng cách từ A đến BC.', ['Diện tích tam giác ABC: ' + a + ' · ' + c + ' : 2 = ' + b(a * c / 2) + ' cm²', 'AH = 2 · ' + a * c / 2 + ' : ' + d + ' = ' + b(h) + ' cm', 'AH {<} AB ; AH {<} AC'], 'Diện tích tính theo hai cách: AB · AC : 2 và BC · AH : 2. Vì vậy AH = ' + a + ' · ' + c + ' : ' + d + ' = ' + vn(h) + ' (cm), ngắn hơn cả hai đường xiên AB và AC.', { comma: 1, dau: '<=>', v: V('hh', diem([['A', 0, 0, 'bl'], ['B', B[0], B[1], 'tl'], ['C', C[0], C[1], 'br'], ['H', Hh[0], Hh[1], 'tr']]), 'ABC*;AH', '', 'BAC=r;AHC=r') });
  }
  function b32_canM() {
    var h = rnd(4, 12), c = h + rnd(2, 6), n = c - h, x = Math.sqrt(c * c - h * h), k = Math.min(90 / x, 120 / h), u = x * k; if (u < 40) return b32_canM();
    return buoch('Tam giác ABC cân tại A có AB = AC = ' + c + ' cm, AH ⊥ BC tại H, AH = ' + h + ' cm. Điểm M di chuyển trên cạnh BC (M khác B và C).', ['AM ngắn nhất bằng ' + b(h) + ' cm, khi M trùng với H', 'AM luôn nhỏ hơn ' + b(c) + ' cm', 'Nếu AM là số nguyên xăng-ti-mét thì AM nhận ' + b(n) + ' giá trị'], 'AH là đường vuông góc nên AM ≥ AH = ' + h + ' cm. M gần H hơn B, C nên AM < AB = ' + c + ' cm. Các số nguyên từ ' + h + ' đến ' + (c - 1) + ' có ' + c + ' − ' + h + ' = ' + n + ' số.', { v: V('hh', diem([['A', 0, -h * k, 't'], ['B', -u, 0, 'bl'], ['C', u, 0, 'br'], ['H', 0, 0, 'b'], ['M', u * .55, 0, 'b']]), 'ABC*;AH;AM', 'AB1,AC1', 'AHB=r') });
  }
  function b32_dayNeo() {
    var h = rnd(6, 15), x = shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3), P = ['B', 'C', 'D'], s = x.slice().sort(function (a, c) { return a - c; }), m = P[x.indexOf(s[0])], M = P[x.indexOf(s[2])];
    return buoch('Cột cờ AH cao ' + h + ' m, dựng vuông góc với mặt đất. Ba dây néo từ đỉnh A xuống mặt đất tại B, C, D với HB = ' + x[0] + ' m, HC = ' + x[1] + ' m, HD = ' + x[2] + ' m.', ['AB ' + dauSS(x[0], x[1]) + ' AC ; AC ' + dauSS(x[1], x[2]) + ' AD', 'Dây nào cũng dài hơn AH, tức là dài hơn ' + b(h) + ' m'], 'Các dây là đường xiên kẻ từ A. Chân dây càng xa H thì dây càng dài: A' + m + ' ngắn nhất, A' + M + ' dài nhất. Mọi đường xiên đều dài hơn đường vuông góc AH = ' + h + ' m.', { dau: '<=>', k: x.join() });
  }
  function b32_dung() {
    var D1 = ['Đường vuông góc là đường ngắn nhất trong các đường kẻ từ một điểm đến một đường thẳng', 'Khoảng cách từ một điểm nằm trên d đến d bằng 0', 'Trong tam giác vuông, mỗi cạnh góc vuông ngắn hơn cạnh huyền', 'Mọi điểm trên đường thẳng song song với d đều cách d một khoảng như nhau'], S1 = [['Từ một điểm ngoài d chỉ kẻ được một đường xiên đến d', 'kẻ được vô số đường xiên, chỉ có một đường vuông góc'], ['Khoảng cách từ A đến d là độ dài đoạn nối A với một điểm bất kì của d', 'phải là đoạn vuông góc với d'], ['Đường xiên nào kẻ từ A đến d cũng dài bằng nhau', 'chân càng xa chân đường vuông góc thì đường xiên càng dài'], ['Hai đường xiên bằng nhau thì trùng nhau', 'chúng có thể nằm ở hai phía của đường vuông góc'], ['Đường xiên có thể ngắn hơn đường vuông góc nếu kẻ khéo', 'đường vuông góc luôn ngắn nhất']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b32_diBo() {
    var v = pick([60, 65, 70, 75, 80]), t = rnd(5, 12), h = v * t, u = v * (t + rnd(2, 5)), n = hai()[0], z = u / v;
    return buoch('Nhà ' + n + ' cách đường quốc lộ (đường thẳng d) ' + h + ' m, tức là AH = ' + h + ' m. Trạm xe buýt B nằm trên quốc lộ và AB = ' + u + ' m. ' + n + ' đi bộ mỗi phút ' + v + ' m theo đường thẳng.', ['Ra tới quốc lộ nhanh nhất mất ' + b(t) + ' phút', 'Đi thẳng tới trạm B mất ' + b(z) + ' phút', 'Đi tới B lâu hơn ' + b(z - t) + ' phút'], 'Đường ngắn nhất ra quốc lộ là đường vuông góc AH: ' + h + ' : ' + v + ' = ' + t + ' (phút). Đường xiên AB: ' + u + ' : ' + v + ' = ' + z + ' (phút). Lâu hơn ' + z + ' − ' + t + ' = ' + (z - t) + ' (phút).', { v: xien([['B', Math.min(170, Math.round(Math.sqrt(u * u - h * h) * 92 / h))]]) });
  }
  function b32_sai() {
    var z = rnd(0, 3), L = ['AH ⊥ BC tại H nên AH là đường vuông góc kẻ từ A', 'AB và AC là hai đường xiên nên AB > AH, AC > AH', 'Cộng lại: AB + AC > 2 · AH', 'Vậy AH < (AB + AC) : 2'], e;
    if (z === 0) { L[1] = 'AB và AC là hai đường xiên nên AB < AH, AC < AH'; L[2] = 'Cộng lại: AB + AC < 2 · AH'; L[3] = 'Vậy AH > (AB + AC) : 2'; e = 'Dòng 2: đường xiên dài hơn đường vuông góc nên phải là AB > AH và AC > AH.'; }
    if (z === 1) { L[2] = 'Cộng lại: AB + AC < 2 · AH'; L[3] = 'Vậy AH > (AB + AC) : 2'; e = 'Dòng 3: cộng hai bất đẳng thức AB > AH và AC > AH phải được AB + AC > 2 · AH.'; }
    if (z === 2) { L[3] = 'Vậy AH > (AB + AC) : 2'; e = 'Dòng 4: chia hai vế của AB + AC > 2 · AH cho 2 được (AB + AC) : 2 > AH, tức là AH < (AB + AC) : 2.'; }
    if (z === 3) e = 'Cả bốn dòng đều đúng.';
    var g = ba(48), T = tamGiac(g[0], g[1], 190, 115);
    return thu('Tam giác ABC nhọn, AH ⊥ BC tại H. Bài chứng minh AH nhỏ hơn nửa tổng AB và AC sau sai từ dòng nào?', ['Dòng 2', 'Dòng 3', 'Dòng 4', 'Không dòng nào sai'], z, e, { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), ['H', T.A[0], 0, 'b']]), 'ABC*;AH', '', 'AHC=r') + khung(L.map(function (y, i) { return (i + 1) + '. ' + y; }).join('<br>')), k: g.join() + z });
  }
  D.t32 = { 2: [b32_nhanBiet, b32_ngan, b32_vuong, b32_cn, b32_xepXien, b32_thucTe, b32_coThe], 3: [b32_xep, b32_dienTich, b32_canM, b32_dayNeo, b32_dung, b32_diBo, b32_sai] };

  /* ---------- Bài 33. Quan hệ giữa ba cạnh của một tam giác ---------- */
  function laTG(a, c, d) { return a + c > d && a + d > c && c + d > a; }
  function b33_boBa() {
    var Y = [], N1 = [], k = {}, a, c, d, t, n = 0; while ((Y.length < 3 || N1.length < 3) && n++ < 999) { a = rnd(2, 9); c = rnd(a, 12); d = rnd(c, 19); if (Math.abs(a + c - d) > 3 || a === c && c === d) continue; t = shuffle([a, c, d]).join('; '); if (k[[a, c, d]]) continue; k[[a, c, d]] = 1; (laTG(a, c, d) ? Y : N1).push([t, [a, c, d]]); }
    Y = Y.slice(0, 3); N1 = N1.slice(0, rnd(2, 3)); var bang = N1[0][1], y = Y[0][1];
    return nhom('Mỗi thẻ ghi ba độ dài (cm). Bộ ba nào là ba cạnh của một tam giác?', ['Là ba cạnh của tam giác', 'Không phải'], Y.map(function (x) { return [x[0], 0]; }).concat(N1.map(function (x) { return [x[0], 1]; })), 'Chỉ cần so sánh cạnh dài nhất với tổng hai cạnh kia. ' + y[0] + ' + ' + y[1] + ' = ' + (y[0] + y[1]) + ' > ' + y[2] + ' thì được; ' + bang[0] + ' + ' + bang[1] + ' = ' + (bang[0] + bang[1]) + (bang[0] + bang[1] < bang[2] ? ' < ' + bang[2] : ', không lớn hơn ' + bang[2]) + ' thì không được.');
  }
  function b33_khoang() {
    var a = rnd(3, 12), c = a + rnd(1, 9), n = 2 * a - 1;
    return buoch('Tam giác có hai cạnh dài ' + a + ' cm và ' + c + ' cm. Cạnh thứ ba dài x (cm).', [b(c - a) + ' < x < ' + b(a + c), 'Nếu x là số nguyên thì x có thể nhận ' + b(n) + ' giá trị'], 'Mỗi cạnh lớn hơn hiệu và nhỏ hơn tổng hai cạnh còn lại: ' + c + ' − ' + a + ' = ' + (c - a) + ' < x < ' + c + ' + ' + a + ' = ' + (a + c) + '. Các số nguyên từ ' + (c - a + 1) + ' đến ' + (a + c - 1) + ' có ' + n + ' số.');
  }
  function b33_can() {
    var a = rnd(2, 9), c = 2 * a + rnd(0, 5), k = rnd(0, 1);
    return buoch('Một tam giác cân có hai cạnh dài ' + (k ? a + ' cm và ' + c : c + ' cm và ' + a) + ' cm.', ['Nếu cạnh thứ ba dài ' + a + ' cm thì ' + a + ' + ' + a + ' = ' + b(2 * a) + ', không lớn hơn ' + c + ' nên không được', 'Vậy cạnh thứ ba dài ' + b(c) + ' cm', 'Chu vi tam giác: ' + b(a + 2 * c) + ' cm'], 'Tam giác cân thì cạnh thứ ba bằng một trong hai cạnh đã cho. Lấy ' + a + ' cm thì trái với bất đẳng thức tam giác, vì vậy lấy ' + c + ' cm. Chu vi: ' + a + ' + ' + c + ' + ' + c + ' = ' + (a + 2 * c) + ' (cm).');
  }
  function b33_kiemTra() {
    var d = function () { var a = rnd(3, 12), c = rnd(a, 15), t = a + c, e = t + rnd(-3, 3); return e >= c && e > 0 ? [a, c, e] : d(); }, L = [d(), d()]; if ((L[0][0] + L[0][1] > L[0][2]) === (L[1][0] + L[1][1] > L[1][2])) return b33_kiemTra(); var m = laTG.apply(null, L[0]) ? 0 : 1;
    return buoch('Kiểm tra xem hai bộ ba độ dài (cm) có là ba cạnh của tam giác không:', L.map(function (x) { return 'Bộ ' + x.join('; ') + ': ' + x[0] + ' + ' + x[1] + ' ' + dauSS(x[0] + x[1], x[2]) + ' ' + x[2]; }).concat(['Chỉ có bộ thứ ' + b(m + 1) + ' là ba cạnh của một tam giác']), 'So tổng hai cạnh ngắn với cạnh dài nhất, lớn hơn thì mới tạo thành tam giác. ' + L.map(function (x) { return x[0] + ' + ' + x[1] + ' = ' + (x[0] + x[1]); }).join('; ') + '. Vì vậy chỉ bộ thứ ' + (m + 1) + ' được.', { dau: '<=>' });
  }
  function b33_chon() {
    var a = rnd(3, 10), c = a + rnd(1, 7), D1 = [], S1 = [c - a, a + c, a + c + 1, a + c + rnd(2, 5), c - a - 1].filter(function (x, i, A) { return x > 0 && A.indexOf(x) === i; }), i; for (i = c - a + 1; i < a + c; i++) D1.push(i);
    return nhieu('Tam giác có hai cạnh dài ' + a + ' cm và ' + c + ' cm. Cạnh thứ ba có thể dài bao nhiêu?', lay(D1, 2).map(function (x) { return x + ' cm'; }), lay(S1, 3).map(function (x) { return x + ' cm'; }), 'Cạnh thứ ba lớn hơn ' + c + ' − ' + a + ' = ' + (c - a) + ' và nhỏ hơn ' + c + ' + ' + a + ' = ' + (a + c) + '. Bằng đúng ' + (c - a) + ' cm hay ' + (a + c) + ' cm cũng không được vì khi đó ba điểm thẳng hàng.');
  }
  function b33_baNoi() {
    var n = hai()[0], a = rnd(3, 9), c = a + rnd(1, 6), N3 = pick([['Nhà ' + n, 'trường', 'chợ'], ['Nhà ' + n, 'thư viện', 'công viên'], ['Trạm xe', 'bưu điện', 'nhà văn hóa']]);
    return buoch(N3[0] + ' cách ' + N3[1] + ' ' + a + ' km, cách ' + N3[2] + ' ' + c + ' km (đo theo đường thẳng, ba nơi không thẳng hàng).', ['Khoảng cách từ ' + N3[1] + ' đến ' + N3[2] + ' lớn hơn ' + b(c - a) + ' km', 'và nhỏ hơn ' + b(a + c) + ' km'], 'Ba nơi là ba đỉnh của một tam giác. Mỗi cạnh lớn hơn hiệu và nhỏ hơn tổng hai cạnh kia: ' + c + ' − ' + a + ' = ' + (c - a) + '; ' + c + ' + ' + a + ' = ' + (a + c) + '.');
  }
  function b33_dung() {
    var X = pick(['ABC', 'MNP', 'DEF', 'PQR', 'HIK']).split(''), u = X[0] + X[1], v = X[0] + X[2], w = X[1] + X[2], D1 = [u + ' + ' + v + ' > ' + w, w + ' + ' + v + ' > ' + u, w + ' − ' + u + ' < ' + v, u + ' + ' + w + ' > ' + v, v + ' − ' + u + ' < ' + w], S1 = [u + ' + ' + v + ' < ' + w, w + ' − ' + u + ' > ' + v, u + ' + ' + v + ' = ' + w, v + ' + ' + w + ' < ' + u, u + ' − ' + v + ' > ' + w];
    return nhieu('Trong tam giác ' + X.join('') + ', điều nào luôn đúng?', lay(D1, 2), lay(S1, 3), 'Trong một tam giác, tổng hai cạnh bất kì luôn lớn hơn cạnh còn lại, hiệu hai cạnh bất kì luôn nhỏ hơn cạnh còn lại.', { k: X.join('') });
  }
  function b33_soDacBiet() {
    var T = pick([['số nguyên tố', function (x) { return x > 1 && [2, 3, 5, 7, 11, 13, 17, 19].every(function (p) { return x === p || x % p; }); }], ['số chẵn', function (x) { return x % 2 === 0; }], ['số chia hết cho 5', function (x) { return x % 5 === 0; }], ['số chính phương', function (x) { return Number.isInteger(Math.sqrt(x)); }]]), a = rnd(2, 4), c = a + rnd(1, 9), L = [], i; for (i = c - a + 1; i < a + c; i++) if (T[1](i)) L.push(i); if (L.length !== 1) return b33_soDacBiet();
    return buoch('Tam giác có hai cạnh dài ' + a + ' cm và ' + c + ' cm. Độ dài cạnh thứ ba (cm) là một ' + T[0] + '.', [b(c - a) + ' < cạnh thứ ba < ' + b(a + c), 'Cạnh thứ ba dài ' + b(L[0]) + ' cm', 'Chu vi tam giác: ' + b(a + c + L[0]) + ' cm'], 'Các số nguyên lớn hơn ' + (c - a) + ' và nhỏ hơn ' + (a + c) + ': ' + Array.from({ length: 2 * a - 1 }, function (_, j) { return c - a + 1 + j; }).join('; ') + '. Trong đó chỉ có ' + L[0] + ' là ' + T[0] + '. Chu vi: ' + a + ' + ' + c + ' + ' + L[0] + ' = ' + (a + c + L[0]) + ' (cm).');
  }
  function b33_chuViCan() {
    var P = rnd(8, 20) * 2, m = 2 * rnd(2, 6), be = (P - m) / 2, day = P - 2 * m, o1 = laTG(be, be, m), o2 = day > 0 && laTG(m, m, day); if (!o1 || day <= 0 || be === m) return b33_chuViCan();
    return buoch('Tam giác cân có chu vi ' + P + ' cm và một cạnh dài ' + m + ' cm. Xét hai trường hợp:', ['Cạnh ' + m + ' cm là cạnh đáy thì mỗi cạnh bên dài ' + b(be) + ' cm', 'Cạnh ' + m + ' cm là cạnh bên thì cạnh đáy dài ' + b(day) + ' cm', 'Số trường hợp tạo thành tam giác: ' + b(1 + (o2 ? 1 : 0))], 'Trường hợp 1: (' + P + ' − ' + m + ') : 2 = ' + be + ', ' + be + ' + ' + be + ' > ' + m + ' nên được. Trường hợp 2: ' + P + ' − 2 · ' + m + ' = ' + day + ', ' + m + ' + ' + m + ' = ' + 2 * m + (o2 ? ' > ' + day + ' nên được, có 2 trường hợp.' : ', không lớn hơn ' + day + ' nên không được, chỉ có 1 trường hợp.'));
  }
  var b33_xep = cm([
    { q: 'Tam giác ABC có M là điểm nằm giữa B và C. Chứng tỏ 2 · AM < AB + BC + AC.', s: ['Trong tam giác ABM: AM < AB + BM', 'Trong tam giác ACM: AM < AC + MC', 'Cộng lại được 2 · AM < AB + AC + BM + MC', 'M nằm giữa B và C nên BM + MC = BC', 'Vậy 2 · AM < AB + BC + AC'], t: [[], [], [0, 1], [], [2, 3]], e: 'AM là cạnh chung của hai tam giác nên viết bất đẳng thức tam giác hai lần rồi cộng lại.', v: ['hh', 'A:60:-100:t,B:0:0:bl,C:180:0:br,M:104:0:b', 'ABC*;AM'] },
    { q: 'Tam giác ABC có M là trung điểm của BC. Chứng tỏ 2 · AM < AB + AC.', s: ['Trên tia đối của tia MA lấy điểm D sao cho MD = MA', 'ΔAMB = ΔDMC (c.g.c) nên AB = CD', 'Trong tam giác ACD: AD < AC + CD', 'Thay AD = 2 · AM và CD = AB', 'Vậy 2 · AM < AB + AC'], t: [[], [0], [0], [1, 2], [3]], e: 'Kéo dài trung tuyến gấp đôi để đưa AB, AC và 2 · AM về cùng một tam giác ACD.', v: ['hh', 'A:50:-84:t,B:0:0:bl,C:170:0:br,M:85:0:tr,D:120:84:b', 'ABC*;AD;CD-', 'BM1,CM1,AM2,DM2'] },
    { q: 'Tứ giác ABCD có hai đường chéo AC và BD cắt nhau tại O. Chứng tỏ AC + BD > AB + CD.', s: ['Trong tam giác OAB: OA + OB > AB', 'Trong tam giác OCD: OC + OD > CD', 'Cộng lại được OA + OC + OB + OD > AB + CD', 'O nằm trên AC và BD nên OA + OC = AC, OB + OD = BD', 'Vậy AC + BD > AB + CD'], t: [[], [], [0, 1], [], [2, 3]], e: 'Viết bất đẳng thức tam giác cho hai tam giác OAB và OCD rồi gộp lại thành hai đường chéo.', v: ['hh', 'A:30:-96:tl,B:150:-96:tr,C:190:0:br,D:0:0:bl,O:97.1:-55.4:b', 'ABCD*;AC;BD'] },
    { q: 'Điểm M nằm trong tam giác ABC, tia BM cắt cạnh AC tại D. Chứng tỏ MB + MC < AB + AC.', s: ['Trong tam giác ABD: BD < AB + AD', 'Trong tam giác MDC: MC < MD + DC', 'Suy ra MB + MC < MB + MD + DC = BD + DC', 'Ta cũng có BD + DC < AB + AD + DC = AB + AC', 'Vậy MB + MC < AB + AC'], t: [[], [], [1], [0], [2, 3]], e: 'Dùng BD + DC làm tổng trung gian: MB + MC < BD + DC < AB + AC.', v: ['hh', 'A:62:-112:t,B:0:0:bl,C:180:0:br,D:121:-56:tr,M:74:-34.2:t', 'ABC*;BD;MC'] }
  ]);
  function b33_que() {
    var L, d, T; do { L = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]).slice(0, 4).sort(function (x, y) { return x - y; }); T = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].map(function (i) { return i.map(function (j) { return L[j]; }); }); d = T.filter(function (x) { return laTG(x[0], x[1], x[2]); }); } while (!d.length);
    return buoch('Có 4 chiếc que dài ' + L.map(function (x) { return x + ' cm'; }).join(', ') + '. Chọn 3 que để ghép thành tam giác.', ['Số cách chọn 3 que trong 4 que: ' + b(4), 'Số cách chọn ghép được tam giác: ' + b(d.length)], 'Mỗi lần bỏ ra một que nên có 4 cách chọn. ' + T.map(function (x) { return x.join('; ') + (laTG(x[0], x[1], x[2]) ? ' được' : ' không được'); }).join(', ') + '. Vậy có ' + d.length + ' cách ghép được tam giác.');
  }
  function b33_tram() {
    var a = rnd(6, 25) * 100, c = rnd(1, 5) * 100, n = pick([['trạm biến áp', 'đường dây'], ['trạm bơm nước', 'ống nước'], ['tủ mạng', 'dây cáp']]);
    return buoch('Hai khu dân cư A và B ở hai bên bờ một con kênh thẳng, AB = ' + vn(a) + ' m. Đặt ' + n[0] + ' M trên bờ kênh rồi kéo ' + n[1] + ' tới cả A và B.', ['Nếu M không nằm trên đoạn AB (như điểm N trên hình) thì MA + MB {>} AB', 'Tổng độ dài ngắn nhất là ' + b(a) + ' m, khi M nằm trên đoạn AB', 'Nếu đặt ở chỗ có MA + MB = ' + vn(a + c) + ' m thì tốn thêm ' + b(c) + ' m'], 'Ba điểm M, A, B không thẳng hàng thì tạo thành tam giác nên MA + MB > AB. Chỉ khi M nằm giữa A và B thì MA + MB = AB = ' + vn(a) + ' m, là nhỏ nhất. Tốn thêm: ' + vn(a + c) + ' − ' + vn(a) + ' = ' + c + ' (m).', { dau: '<=>', v: V('hh', 'A:30:-74:t.,B:150:66:b.,X:-20:0:0,Y:220:0:0,M:93.4:0:tr.,N:160:0:tr.', 'XY:d;AB;AN-;BN-') });
  }
  function b33_chuViMax() {
    var a = rnd(3, 10), c = a + rnd(1, 8), lo = c - a + 1, hi = a + c - 1;
    return buoch('Tam giác có hai cạnh dài ' + a + ' cm và ' + c + ' cm, cạnh thứ ba là số nguyên xăng-ti-mét.', ['Cạnh thứ ba ngắn nhất ' + b(lo) + ' cm, dài nhất ' + b(hi) + ' cm', 'Chu vi nhỏ nhất ' + b(a + c + lo) + ' cm, lớn nhất ' + b(a + c + hi) + ' cm'], 'Cạnh thứ ba lớn hơn ' + (c - a) + ' và nhỏ hơn ' + (a + c) + ' nên từ ' + lo + ' đến ' + hi + ' (cm). Chu vi: ' + (a + c) + ' + ' + lo + ' = ' + (a + c + lo) + '; ' + (a + c) + ' + ' + hi + ' = ' + (a + c + hi) + ' (cm).');
  }
  function b33_anX() {
    var a = rnd(1, 4), n = rnd(4, 9) * 2 + (a % 2 ? 0 : 1), m = (n - a) / 2, x = Math.floor(m) + 1; if (n <= a + 2 || x < 2) return b33_anX();
    return buoch('Ba cạnh của một tam giác dài x; x + ' + a + '; ' + n + ' (cm), x là số nguyên.', ['x + (x + ' + a + ') > ' + n + ' nên ' + b(2) + 'x > ' + b(n - a), 'x nhỏ nhất bằng ' + b(x), 'Khi đó chu vi tam giác là ' + b(2 * x + a + n) + ' cm'], 'Tổng hai cạnh lớn hơn cạnh còn lại: 2x + ' + a + ' > ' + n + ' nên 2x > ' + (n - a) + ', x > ' + vn(m) + '. Số nguyên nhỏ nhất là ' + x + '. Ba cạnh ' + x + '; ' + (x + a) + '; ' + n + ', chu vi ' + (2 * x + a + n) + ' cm.');
  }
  D.t33 = { 2: [b33_boBa, b33_khoang, b33_can, b33_kiemTra, b33_chon, b33_baNoi, b33_dung], 3: [b33_soDacBiet, b33_chuViCan, b33_xep, b33_que, b33_tram, b33_chuViMax, b33_anX] };

  /* ===== CÁC ĐƯỜNG ĐỒNG QUY: hàm dùng chung ===== */
  function chanVG(P, A, B) { var u = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * u[0] + (P[1] - A[1]) * u[1]) / (u[0] * u[0] + u[1] * u[1]); return [A[0] + t * u[0], A[1] + t * u[1]]; }
  function tamNgoai(T) { var m = giua(T.A, T.B), g = Math.atan2(-(T.B[1] - T.A[1]), T.B[0] - T.A[0]) / RAD; return giao(m, g + 90, [T.w / 2, 0], 90); }
  function trucTam(T) { return giao(T.A, 90, T.B, Math.atan2(-(T.C[1] - T.A[1]), T.C[0] - T.A[0]) / RAD + 90); }
  /* tam giác có ba trung tuyến AM, BN, CP cắt nhau tại G (vẽ n trung tuyến) */
  function veTT(L, them, o) { o = o || {}; var A = o.A || [72, -124], C = o.C || [196, 0], B = [0, 0], P = { M: giua(B, C), N: giua(A, C), P: giua(A, B) }, S0 = { M: (o || {}).m || 'b', N: 'tr', P: 'tl' }, v = { M: 'BM1,CM1', N: 'AN2,CN2', P: 'AP3,BP3' }, d = { M: 'AM', N: 'BN', P: 'CP' }; return V('hh', diem([pt('A', A, 't'), pt('B', B, 'bl'), pt('C', C, 'br')].concat(L.map(function (k) { return pt(k, P[k], S0[k]); }), [['G', (A[0] + C[0]) / 3, (A[1] + C[1]) / 3, L.length > 1 ? 'b' : 'r.']], o.d || [])), 'ABC*;' + L.map(function (k) { return d[k]; }).join(';') + (them ? ';' + them : ''), L.map(function (k) { return v[k]; }).join(',') + (o.v ? ',' + o.v : ''), o.g || ''); }

  /* ---------- Bài 34. Ba đường trung tuyến, ba đường phân giác ---------- */
  function b34_trongTam() {
    var k = rnd(2, 12), X = pick([['AM', 'AG', 'GM', 'M'], ['BN', 'BG', 'GN', 'N'], ['CP', 'CG', 'GP', 'P']]);
    return buoch('Tam giác ABC có đường trung tuyến ' + X[0] + ' = ' + 3 * k + ' cm, G là trọng tâm.', [X[1] + ' = ' + FR(2, 3) + ' · ' + 3 * k + ' = ' + b(2 * k) + ' cm', X[2] + ' = ' + 3 * k + ' − ' + 2 * k + ' = ' + b(k) + ' cm'], 'Trọng tâm cách mỗi đỉnh một khoảng bằng ' + ps(2, 3) + ' độ dài đường trung tuyến đi qua đỉnh ấy. ' + X[1] + ' = ' + 2 * k + ' cm, phần còn lại ' + X[2] + ' = ' + k + ' cm, đúng bằng nửa ' + X[1] + '.', { v: veTT(X[3] === 'M' ? ['M', 'N'] : ['M', X[3]]), k: X[0] });
  }
  function b34_nguoc() {
    var k = rnd(2, 12), t = rnd(0, 1), X = pick([['AM', 'AG', 'GM', 'M'], ['BN', 'BG', 'GN', 'N'], ['CP', 'CG', 'GP', 'P']]);
    return buoch('G là trọng tâm tam giác ABC, ' + X[0] + ' là đường trung tuyến. Biết ' + (t ? X[2] + ' = ' + k : X[1] + ' = ' + 2 * k) + ' cm.', t ? [X[1] + ' = 2 · ' + X[2] + ' = ' + b(2 * k) + ' cm', X[0] + ' = 3 · ' + X[2] + ' = ' + b(3 * k) + ' cm'] : [X[2] + ' = ' + X[1] + ' : 2 = ' + b(k) + ' cm', X[0] + ' = ' + X[1] + ' + ' + X[2] + ' = ' + b(3 * k) + ' cm'], 'Trọng tâm chia đường trung tuyến thành 3 phần bằng nhau: ' + X[1] + ' chiếm 2 phần, ' + X[2] + ' chiếm 1 phần. Mỗi phần ' + k + ' cm nên ' + X[0] + ' = ' + 3 * k + ' cm.', { v: veTT(X[3] === 'M' ? ['M', 'P'] : ['M', X[3]]), k: X[0] });
  }
  function b34_tiSo() {
    var L = lay([['AG = ' + op(2, 3) + ' · AM', 'AG chiếm 2 trong 3 phần của AM'], ['GM = ' + op(1, 3) + ' · AM', 'GM chiếm 1 trong 3 phần của AM'], ['GN = ' + op(1, 2) + ' · BG', 'GN 1 phần, BG 2 phần'], ['BN = ' + op(3, 2) + ' · BG', 'BN 3 phần, BG 2 phần'], ['CG = ' + b(2) + ' · GP', 'CG 2 phần, GP 1 phần'], ['CP = ' + b(3) + ' · GP', 'CP 3 phần, GP 1 phần']], 3);
    return buoch('Ba đường trung tuyến AM, BN, CP của tam giác ABC cắt nhau tại G. Điền số thích hợp:' + GHI, L.map(function (x) { return x[0]; }), 'Trọng tâm G chia mỗi đường trung tuyến thành 3 phần bằng nhau, phần gần đỉnh chiếm 2 phần. ' + L.map(function (x) { return x[1]; }).join('; ') + '.', { v: veTT(['M', 'N', 'P']) });
  }
  function veI(T, o) { var I = noiTiep(T), D0 = [I[0], 0], E = chanVG(I, T.A, T.C), F = chanVG(I, T.A, T.B); o = o || {}; return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('I', I, o.i || 't')].concat(o.chan ? [pt('D', D0, 'b'), pt('E', E, 'tr'), pt('F', F, 'tl')] : [])), 'ABC*;' + (o.l || 'BI;CI') + (o.chan ? ';ID;IE;IF' : ''), o.v || '', (o.g || '') + (o.chan ? (o.g ? ';' : '') + 'IDC=r;IEA=r;IFB=r' : '')); }
  function b34_cachDeu() {
    var g = ba(44), r = rnd(2, 9), T; if (g[1] % 2 || g[2] % 2) return b34_cachDeu(); T = tamGiac(g[0], g[1], 210, 135);
    return buoch('Hai tia phân giác của góc B và góc C cắt nhau tại I. Kẻ ID ⊥ BC, IE ⊥ AC, IF ⊥ AB. Biết ID = ' + r + ' cm, góc ABC = ' + g[1] + '°.', ['IE = ' + b(r) + ' cm ; IF = ' + b(r) + ' cm', 'Góc IBC = góc IBA = ' + dd(g[1] / 2)], 'Điểm nằm trên tia phân giác của một góc thì cách đều hai cạnh của góc đó. I thuộc phân giác góc B nên IF = ID, I thuộc phân giác góc C nên IE = ID = ' + r + ' cm. Tia BI chia đôi góc ABC: ' + g[1] + '° : 2 = ' + g[1] / 2 + '°.', { v: veI(T, { chan: 1, i: 'r' }) });
  }
  function b34_gocBIC() {
    var g = ba(40), T; if (g[1] % 2 || g[2] % 2) return b34_gocBIC(); T = tamGiac(g[0], g[1], 215, 135);
    return buoch('Tam giác ABC có góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Ba đường phân giác cắt nhau tại I.', ['Góc IBC = ' + dd(g[1] / 2) + ' ; góc ICB = ' + dd(g[2] / 2), 'Góc BIC = ' + dd(180 - g[1] / 2 - g[2] / 2), 'Góc BAI = ' + dd(g[0] / 2)], 'Góc BIC = 180° − ' + g[1] / 2 + '° − ' + g[2] / 2 + '° = ' + (180 - g[1] / 2 - g[2] / 2) + '°. Góc A = 180° − ' + g[1] + '° − ' + g[2] + '° = ' + g[0] + '°. AI cũng là đường phân giác vì ba đường phân giác cùng đi qua I, nên góc BAI = ' + g[0] / 2 + '°.', { v: veI(T, { l: 'AI;BI;CI', g: 'ABC=' + g[1] + '°;ACB=' + g[2] + '°', i: 'tr' }) });
  }
  function b34_noi() {
    var L = lay([['Đường trung tuyến', 'Nối một đỉnh với trung điểm cạnh đối diện'], ['Đường phân giác', 'Chia góc ở một đỉnh thành hai góc bằng nhau'], ['Trọng tâm', 'Giao điểm ba đường trung tuyến'], ['Điểm cách đều ba cạnh', 'Giao điểm ba đường phân giác'], ['Điểm cách đều hai cạnh của một góc', 'Nằm trên tia phân giác của góc đó'], ['Điểm chia trung tuyến theo tỉ số 2 : 1', 'Trọng tâm tam giác']], 4); if (L.some(function (x) { return x[0] === 'Trọng tâm'; }) && L.some(function (x) { return x[1] === 'Trọng tâm tam giác'; })) return b34_noi();
    return noi('Nối cho đúng:', L, 'Trung tuyến thì nhớ chữ “trung điểm”, phân giác thì nhớ chữ “chia đôi góc”. Ba đường trung tuyến gặp nhau ở trọng tâm, ba đường phân giác gặp nhau ở điểm cách đều ba cạnh.');
  }
  function b34_dung() {
    var D1 = ['Ba đường trung tuyến của một tam giác cùng đi qua một điểm', 'Trọng tâm cách đỉnh A một khoảng bằng hai lần khoảng cách đến trung điểm cạnh BC', 'Giao điểm ba đường phân giác cách đều ba cạnh của tam giác', 'Trong tam giác cân tại A, đường trung tuyến kẻ từ A cũng là đường phân giác', 'Giao điểm hai đường phân giác nằm trên đường phân giác thứ ba'], S1 = [['Trọng tâm là trung điểm của mỗi đường trung tuyến', 'trọng tâm chia trung tuyến theo tỉ số 2 : 1'], ['Giao điểm ba đường phân giác cách đều ba đỉnh', 'nó cách đều ba cạnh'], ['Trọng tâm cách đều ba đỉnh của mọi tam giác', 'chỉ đúng với tam giác đều'], ['Mỗi tam giác chỉ có một đường trung tuyến', 'mỗi tam giác có ba đường trung tuyến'], ['Đường phân giác luôn đi qua trung điểm cạnh đối diện', 'chỉ đúng khi kẻ từ đỉnh của tam giác cân']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b34_anX() {
    var x = rnd(2, 9), p = rnd(2, 5), q = rnd(1, 3), u, a, c, z = 0; do { c = rnd(0, 6); u = q * x + c; a = 2 * u - p * x; } while ((!a || Math.abs(a) > 12 || !c) && z++ < 60); if (!a || !c || p === 2 * q || Math.abs(a) > 12) return b34_anX(); var h = function (k) { return k === 1 ? '' : k; }, X = pick([['AM', 'AG', 'GM'], ['BN', 'BG', 'GN'], ['CP', 'CG', 'GP']]);
    return buoch('G là trọng tâm tam giác ABC, đường trung tuyến ' + X[0] + ' có ' + X[1] + ' = ' + h(p) + 'x' + cong(a) + ' (cm), ' + X[2] + ' = ' + h(q) + 'x + ' + c + ' (cm).', [X[1] + ' = ' + b(2) + ' · ' + X[2] + ' nên ' + h(p) + 'x' + cong(a) + ' = ' + b(2 * q) + 'x + ' + b(2 * c), 'x = ' + b(x), X[0] + ' = ' + b(3 * u) + ' cm'], 'Chuyển vế: ' + hs(p - 2 * q) + 'x = ' + vn(2 * c - a) + ' nên x = ' + x + '. ' + X[2] + ' = ' + u + ' cm, ' + X[1] + ' = ' + 2 * u + ' cm, ' + X[0] + ' = ' + 3 * u + ' cm.');
  }
  var b34_xep = cm([
    { q: 'Tam giác ABC cân tại A có hai đường trung tuyến BE và CF. Chứng tỏ BE = CF.', d: ['Vì AB = AC và E, F là trung điểm của AC, AB nên AE = AF'], c: ['Xét ΔABE và ΔACF có AB = AC, góc A chung, AE = AF', 'Suy ra ΔABE = ΔACF (c.g.c)', 'Vậy BE = CF'], e: 'Đưa hai trung tuyến về hai tam giác bằng nhau ABE và ACF.', v: ['hh', 'A:90:-120:t,B:0:0:bl,C:180:0:br,E:135:-60:tr,F:45:-60:tl', 'ABC*;BE;CF', 'AF1,BF1,AE1,CE1'] },
    { q: 'Hai tia phân giác của góc B và góc C của tam giác ABC cắt nhau tại I. Chứng tỏ AI là tia phân giác của góc A.', d: ['Kẻ ID ⊥ BC, IE ⊥ AC, IF ⊥ AB'], g: ['I thuộc tia phân giác của góc B nên IF = ID', 'I thuộc tia phân giác của góc C nên IE = ID'], c: ['Suy ra IE = IF', 'Điểm I cách đều hai cạnh AB, AC của góc A', 'Vậy AI là tia phân giác của góc A'], e: 'Điểm nằm trên tia phân giác thì cách đều hai cạnh của góc và ngược lại.', v: ['hh', 'A:70:-125:t,B:0:0:bl,C:190:0:br,I:80:-46.9:t,D:80:0:b,E:113.8:-79.4:tr,F:39.1:-69.8:tl', 'ABC*;BI;CI;ID;IE;IF', '', 'IDC=r;IEA=r;IFB=r'] },
    { q: 'Tam giác ABC có hai đường trung tuyến BE và CF cắt nhau tại G, BE = CF. Chứng tỏ tam giác ABC cân.', d: ['G là trọng tâm nên BG = 2 · GE, CG = 2 · GF', 'Vì BE = CF nên BG = CG và GE = GF'], c: ['ΔBGF = ΔCGE (c.g.c)', 'Suy ra BF = CE', 'Do đó AB = AC, tam giác ABC cân tại A'], e: 'Dùng tính chất trọng tâm để có hai cặp đoạn bằng nhau, góc BGF = góc CGE (đối đỉnh).', v: ['hh', 'A:90:-120:t,B:0:0:bl,C:180:0:br,E:135:-60:tr,F:45:-60:tl,G:90:-40:b', 'ABC*;BE;CF'] },
    { q: 'Tam giác ABC có đường trung tuyến AM cũng là đường phân giác. Chứng tỏ tam giác ABC cân.', d: ['Trên tia đối của tia MA lấy điểm D sao cho MD = MA'], c: ['ΔAMB = ΔDMC (c.g.c) nên AB = CD và góc BAM = góc CDM', 'Mà góc BAM = góc CAM nên góc CAM = góc CDM', 'Tam giác CAD cân tại C nên AC = CD', 'Vậy AB = AC, tam giác ABC cân tại A'], e: 'Kéo dài trung tuyến một đoạn bằng chính nó để chuyển góc BAM về cùng tam giác với góc CAM.', v: ['hh', 'A:85:-90:t,B:0:0:bl,C:170:0:br,M:85:0:tr,D:85:90:b', 'ABC*;AD;CD-', 'BM1,CM1,AM2,DM2', 'BAM=1;MAC=1'] }
  ]);
  function b34_dienTich() {
    var k = rnd(2, 15), s = 6 * k;
    return buoch('Tam giác ABC có diện tích ' + s + ' cm², AM là đường trung tuyến, G là trọng tâm.', ['Diện tích tam giác ABM: ' + b(3 * k) + ' cm²', 'Diện tích tam giác GBM: ' + b(k) + ' cm²', 'Diện tích tam giác GBC: ' + b(2 * k) + ' cm²'], 'BM = MC và chung chiều cao kẻ từ A nên diện tích ABM bằng nửa diện tích ABC: ' + s + ' : 2 = ' + 3 * k + ' (cm²). GM = ' + ps(1, 3) + ' AM nên diện tích GBM = ' + 3 * k + ' : 3 = ' + k + ' (cm²). Diện tích GBC gấp đôi: ' + 2 * k + ' cm².', { v: veTT(['M'], 'BG;CG') });
  }
  function b34_timA() {
    var a = rnd(20, 62) * 2, n = 90 + a / 2, B = Math.min(90 - a / 2 + rnd(3, 12), 85), T; if (180 - a - B < 24) return b34_timA(); T = tamGiac(a, B, 215, 130);
    return buoch('Hai tia phân giác của góc B và góc C của tam giác ABC cắt nhau tại I, góc BIC = ' + n + '°. Tính góc A.', ['Góc IBC + góc ICB = 180° − ' + n + '° = ' + dd(180 - n), 'Góc B + góc C = 2 · ' + (180 - n) + '° = ' + dd(360 - 2 * n), 'Góc A = ' + dd(a)], 'Hai tia phân giác chia đôi góc B, góc C nên tổng góc B và góc C gấp đôi tổng hai góc IBC, ICB. Góc A = 180° − ' + (360 - 2 * n) + '° = ' + a + '°.', { v: veI(T, { l: 'BI;CI', g: 'BIC=' + n + '°', i: 't' }) });
  }
  function b34_kcCanh() {
    var t = pick([[3, 4, 5, 1], [6, 8, 10, 2], [9, 12, 15, 3], [5, 12, 13, 2], [8, 15, 17, 3], [12, 16, 20, 4], [7, 24, 25, 3], [15, 20, 25, 5], [20, 21, 29, 6], [10, 24, 26, 4]]), P = t[0] + t[1] + t[2];
    return buoch('Tam giác ABC vuông tại A, AB = ' + t[0] + ' cm, AC = ' + t[1] + ' cm, BC = ' + t[2] + ' cm. I là giao điểm ba đường phân giác, r là khoảng cách từ I đến mỗi cạnh.', ['Diện tích tam giác ABC: ' + b(t[0] * t[1] / 2) + ' cm²', 'Diện tích ba tam giác IAB, IBC, ICA có tổng r · (AB + BC + CA) : 2 = r · ' + b(P / 2), 'r = ' + b(t[3]) + ' cm'], 'I cách đều ba cạnh nên ba tam giác nhỏ có cùng chiều cao r. Chu vi ' + P + ' cm nên r · ' + P + ' : 2 = ' + t[0] * t[1] / 2 + ', r = ' + t[0] * t[1] / 2 + ' : ' + P / 2 + ' = ' + t[3] + ' (cm).');
  }
  function b34_vuongG() {
    var p = rnd(1, 5), q = rnd(1, 5); if (p === q) return b34_vuongG();
    return buoch('Hai đường trung tuyến BN = ' + 3 * p + ' cm và CP = ' + 3 * q + ' cm của tam giác ABC vuông góc với nhau tại G.', ['BG = ' + b(2 * p) + ' cm ; CG = ' + b(2 * q) + ' cm', 'Diện tích tam giác GBC: ' + b(2 * p * q) + ' cm²', 'Diện tích tam giác ABC: ' + b(6 * p * q) + ' cm²'], 'G là trọng tâm nên BG = ' + ps(2, 3) + ' BN = ' + 2 * p + ' cm, CG = ' + ps(2, 3) + ' CP = ' + 2 * q + ' cm. Diện tích GBC = ' + 2 * p + ' · ' + 2 * q + ' : 2 = ' + 2 * p * q + ' (cm²). Diện tích ABC gấp 3 lần diện tích GBC: ' + 6 * p * q + ' cm².');
  }
  function b34_gapDoi() {
    var k = rnd(2, 12);
    return buoch('G là trọng tâm tam giác ABC, trung tuyến AM = ' + 3 * k + ' cm. Trên tia đối của tia MG lấy điểm D sao cho MD = MG.', ['AG = ' + b(2 * k) + ' cm', 'GD = 2 · GM = ' + b(2 * k) + ' cm', 'Vậy G là trung điểm của AD và AD = ' + b(4 * k) + ' cm'], 'GM = ' + 3 * k + ' : 3 = ' + k + ' (cm), AG = 2 · ' + k + ' = ' + 2 * k + ' (cm). GD = GM + MD = ' + 2 * k + ' (cm) = AG nên G là trung điểm của AD.', { v: veTT(['M'], 'MD;CD', { d: [['D', 98 + (98 - 268 / 3), 124 / 3, 'b']], v: 'GM2,DM2', m: 'bl' }) });
  }
  D.t34 = { 2: [b34_trongTam, b34_nguoc, b34_tiSo, b34_cachDeu, b34_gocBIC, b34_noi, b34_dung], 3: [b34_anX, b34_xep, b34_dienTich, b34_timA, b34_kcCanh, b34_vuongG, b34_gapDoi] };

  /* ---------- Bài 35. Ba đường trung trực, ba đường cao ---------- */
  function b35_tamO() {
    var g = ba(48), r = rnd(3, 12), T, O, x = 90 - g[0]; if (g[0] > 80 || x < 12) return b35_tamO(); T = tamGiac(g[0], g[1], 190, 145); O = tamNgoai(T);
    return buoch('Các đường trung trực của tam giác ABC cắt nhau tại O. Biết OA = ' + r + ' cm, góc OBC = ' + x + '°.', ['OB = ' + b(r) + ' cm ; OC = ' + b(r) + ' cm', 'Tam giác OBC cân tại O nên góc OCB = ' + dd(x), 'Góc BOC = ' + dd(180 - 2 * x)], 'Giao điểm ba đường trung trực cách đều ba đỉnh: OA = OB = OC = ' + r + ' cm. Tam giác OBC cân tại O nên hai góc ở đáy bằng nhau: ' + x + '°. Góc BOC = 180° − 2 · ' + x + '° = ' + (180 - 2 * x) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('O', O, 'tr')]), 'ABC*;OA;OB;OC', 'OA1,OB1,OC1', 'OBC=' + x + '°') });
  }
  function veH(T, o) { var h = trucTam(T), E = chanVG(T.B, T.A, T.C), F = chanVG(T.C, T.A, T.B); o = o || {}; return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', [T.A[0], 0], 'b'), pt('E', E, 'tr'), pt('F', F, 'tl'), pt('H', h, o.h || 'tr')]), 'ABC*;' + (o.l || 'AD;BE;CF'), '', 'ADC=r;BEC=r;CFB=r' + (o.g ? ';' + o.g : '')); }
  function b35_trucTam() {
    var g = ba(48), T; if (Math.max.apply(null, g) > 78) return b35_trucTam(); T = tamGiac(g[0], g[1], 205, 160);
    return buoch('Tam giác ABC nhọn có góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Hai đường cao BE và CF cắt nhau tại H.', ['Góc HBC = 90° − ' + g[2] + '° = ' + dd(90 - g[2]), 'Góc HCB = 90° − ' + g[1] + '° = ' + dd(90 - g[1]), 'Góc BHC = ' + dd(180 - g[0])], 'Tam giác BEC vuông tại E nên góc EBC = 90° − góc C = ' + (90 - g[2]) + '°. Tam giác BFC vuông tại F nên góc FCB = 90° − góc B = ' + (90 - g[1]) + '°. Góc BHC = 180° − ' + (90 - g[2]) + '° − ' + (90 - g[1]) + '° = ' + (180 - g[0]) + '°.', { v: veH(T) });
  }
  function b35_noi() {
    var L = lay([['Ba đường trung tuyến', 'Trọng tâm'], ['Ba đường cao', 'Trực tâm'], ['Ba đường trung trực', 'Điểm cách đều ba đỉnh'], ['Ba đường phân giác', 'Điểm cách đều ba cạnh']], rnd(3, 4)), k = rnd(0, 1); if (L.length === 3) { L.push(['Đường trung trực của đoạn AB', 'Các điểm cách đều A và B']); k = 1; }
    return noi(k ? 'Nối mỗi loại đường với điểm (hoặc tính chất) tương ứng:' : 'Trong một tam giác, các đường sau gặp nhau ở đâu? Nối cho đúng:', L, 'Trung tuyến: trọng tâm. Đường cao: trực tâm. Trung trực: cách đều ba đỉnh. Phân giác: cách đều ba cạnh. Mẹo nhớ: trung trực đi với đỉnh, phân giác đi với cạnh.', { key: 'b35n' + L.map(function (x) { return x[1].slice(-4); }).join() + k });
  }
  function b35_viTri() {
    var f = function (k) { var a, c, d, L; do { a = rnd(4, 16) * 5; c = rnd(4, 16) * 5; d = 180 - a - c; L = [a, c, d].sort(function (x, y) { return x - y; }); } while (L[0] < 20 || L[0] === L[2] || (k === 0 ? L[2] > 85 : k === 1 ? L[2] !== 90 : L[2] < 95)); return L.map(function (x) { return x + '°'; }).join(', '); }, S0 = {}, L = [], n = [2, 1, 2], i, t; [0, 1, 2].forEach(function (k) { for (i = 0; i < n[k]; i++) { do t = f(k); while (S0[t]); S0[t] = 1; L.push([t, k]); } });
    return nhom('Mỗi thẻ ghi ba góc của một tam giác. Trực tâm của tam giác đó nằm ở đâu?', ['Trong tam giác', 'Trùng với một đỉnh', 'Ngoài tam giác'], L, 'Tam giác nhọn có trực tâm nằm trong, tam giác vuông có trực tâm trùng với đỉnh góc vuông, tam giác tù có trực tâm nằm ngoài. Chỉ cần nhìn góc lớn nhất.');
  }
  function b35_vuong() {
    var m = rnd(3, 15), B = rnd(25, 65), T; if (B === 45) return b35_vuong(); T = tamGiac(90, B, 210, 110);
    return buoch('Tam giác ABC vuông tại A, BC = ' + 2 * m + ' cm, góc B = ' + B + '°. Trung điểm M của BC chính là giao điểm ba đường trung trực.', ['MA = MB = MC = ' + b(m) + ' cm', 'Góc MAB = góc B = ' + dd(B), 'Góc AMC = ' + dd(2 * B)], 'M cách đều ba đỉnh: MA = MB = MC = ' + 2 * m + ' : 2 = ' + m + ' (cm). Tam giác MAB cân tại M nên góc MAB = ' + B + '°. Góc AMC là góc ngoài của tam giác MAB: ' + B + '° + ' + B + '° = ' + 2 * B + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), ['M', T.w / 2, 0, 'b']]), 'ABC*;AM', 'MA1,MB1,MC1', 'BAC=r;ABC=' + B + '°') });
  }
  function b35_can() {
    var X = pick([['ABC', 'A', 'BC'], ['MNP', 'M', 'NP'], ['DEF', 'D', 'EF']]), D1 = ['đường trung trực của ' + X[2], 'đường phân giác của góc ' + X[1], 'đường cao kẻ từ ' + X[1]], S1 = ['đường trung trực của cạnh bên', 'đường phân giác của góc ' + X[0][1], 'đường cao kẻ từ ' + X[0][2], 'đường trung tuyến kẻ từ ' + X[0][1]];
    return nhieu('Tam giác ' + X[0] + ' cân tại ' + X[1] + ' (không đều), K là trung điểm của ' + X[2] + '. Đường thẳng ' + X[1] + 'K còn là đường nào nữa?', lay(D1, 2).map(cl), lay(S1, 3).map(cl), 'Trong tam giác cân, đường trung tuyến kẻ từ đỉnh cân cũng là đường cao, đường phân giác của góc ở đỉnh và đường trung trực của cạnh đáy.', { v: V('hh', X[0][0] + ':80:-115:t,' + X[0][1] + ':0:0:bl,' + X[0][2] + ':160:0:br,K:80:0:b', X[0] + '*;' + X[1] + 'K', X[1] + X[0][1] + '1,' + X[1] + X[0][2] + '1,' + X[0][1] + 'K2,' + X[0][2] + 'K2'), k: X[0] });
  }
  function b35_thucTe() {
    var O = ['Giao điểm ba đường trung trực', 'Giao điểm ba đường phân giác', 'Giao điểm ba đường trung tuyến', 'Giao điểm ba đường cao'], T = pick([['Ba ngôi nhà ở ba đỉnh của một tam giác. Đào giếng ở đâu để giếng cách đều ba nhà?', 0, 'Giếng cách đều ba đỉnh của tam giác'], ['Ba con đường thẳng cắt nhau tạo thành một khu đất hình tam giác. Đặt trạm nghỉ trong khu đất ở đâu để cách đều ba con đường?', 1, 'Trạm nghỉ cách đều ba cạnh của tam giác'], ['Cắt một tấm bìa hình tam giác. Đặt đầu bút chì đỡ tấm bìa ở điểm nào thì tấm bìa nằm thăng bằng?', 2, 'Điểm thăng bằng của tấm bìa chính là trọng tâm'], ['Đặt loa ở đâu để ba lớp học ở ba đỉnh của sân trường hình tam giác nghe to như nhau?', 0, 'Loa cách đều ba đỉnh của tam giác'], ['Trong miếng bìa hình tam giác, vẽ hình tròn lớn nhất chạm cả ba cạnh. Tâm hình tròn ở đâu?', 1, 'Tâm hình tròn cách đều ba cạnh của tam giác'], ['Một mảnh đĩa cổ hình tròn vỡ còn thấy ba điểm A, B, C trên vành. Tâm của đĩa là điểm nào của tam giác ABC?', 0, 'Tâm đĩa cách đều ba điểm trên vành, tức là cách đều ba đỉnh'], ['Ba gia đình ở ba đỉnh của một tam giác. Đặt cột phát sóng ở đâu để khoảng cách từ cột đến ba nhà bằng nhau?', 0, 'Cột phát sóng cách đều ba đỉnh của tam giác'], ['Trong công viên hình tam giác, đặt cột đèn ở đâu để đèn cách đều ba lối đi chạy dọc theo ba cạnh?', 1, 'Cột đèn cách đều ba cạnh của tam giác'], ['Treo một tấm gỗ hình tam giác bằng một sợi dây sao cho tấm gỗ nằm ngang. Buộc dây vào điểm nào?', 2, 'Điểm giữ tấm gỗ nằm ngang chính là trọng tâm'], ['Vẽ một đường tròn đi qua cả ba đỉnh của tam giác. Tâm đường tròn ở đâu?', 0, 'Tâm đường tròn cách đều ba đỉnh của tam giác'], ['Người thợ muốn khoan một lỗ cách đều ba mép của tấm tôn hình tam giác. Khoan ở đâu?', 1, 'Lỗ khoan cách đều ba cạnh của tam giác'], ['Xoay một tấm bìa hình tam giác trên đầu ngón tay mà không bị rơi. Đặt ngón tay ở điểm nào?', 2, 'Điểm giữ thăng bằng của tấm bìa chính là trọng tâm'], ['Từ mỗi đỉnh của tam giác kẻ một đường vuông góc với cạnh đối diện. Ba đường đó gặp nhau ở đâu?', 3, 'Đường kẻ từ đỉnh và vuông góc với cạnh đối diện là đường cao'], ['Gấp tấm bìa hình tam giác sao cho hai đỉnh trùng nhau, làm với cả ba cặp đỉnh. Ba nếp gấp gặp nhau ở đâu?', 0, 'Nếp gấp làm hai đỉnh trùng nhau là đường trung trực của cạnh nối hai đỉnh đó']]);
    return thu(T[0], O, T[1], T[2] + '. ' + ['Điểm cách đều ba đỉnh là giao điểm ba đường trung trực.', 'Điểm cách đều ba cạnh là giao điểm ba đường phân giác.', 'Trọng tâm là giao điểm ba đường trung tuyến.', 'Giao điểm ba đường cao gọi là trực tâm.'][T[1]]);
  }
  function b35_gocO() {
    var x = rnd(12, 40), y = rnd(12, 40), z = 90 - x - y, T, O; if (z < 10 || z > 45 || x === y) return b35_gocO(); /* góc OAB = x, OAC = y, OBC = z */ T = tamGiac(x + y, x + z, 200, 150); O = tamNgoai(T);
    return buoch('O là giao điểm ba đường trung trực của tam giác ABC, góc OAB = ' + x + '°, góc OAC = ' + y + '°. Tính góc BOC.', ['Góc OBA = ' + dd(x) + ' nên góc AOB = ' + dd(180 - 2 * x), 'Góc OCA = ' + dd(y) + ' nên góc AOC = ' + dd(180 - 2 * y), 'Góc BOC = 360° − ' + (180 - 2 * x) + '° − ' + (180 - 2 * y) + '° = ' + dd(2 * x + 2 * y)], 'OA = OB = OC nên các tam giác OAB, OAC cân tại O. Góc BOC = ' + (2 * x + 2 * y) + '°, đúng bằng hai lần góc BAC (' + x + '° + ' + y + '° = ' + (x + y) + '°).', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('O', O, 'b')]), 'ABC*;OA;OB;OC', 'OA1,OB1,OC1') });
  }
  var b35_xep = cm([
    { q: 'Hai đường trung trực của AB và BC trong tam giác ABC cắt nhau tại O. Chứng tỏ O thuộc đường trung trực của AC.', g: ['O thuộc đường trung trực của AB nên OA = OB', 'O thuộc đường trung trực của BC nên OB = OC'], c: ['Suy ra OA = OC', 'Vậy O thuộc đường trung trực của AC'], e: 'Điểm nằm trên trung trực thì cách đều hai đầu đoạn thẳng, và ngược lại.', v: ['hh', 'A:62:-128:t,B:0:0:bl,C:180:0:br,O:90:-35.4:b', 'ABC*;OA;OB;OC', 'OA1,OB1,OC1'] },
    { q: 'Tam giác ABC vuông tại A, D nằm trên cạnh AC. Kẻ DE ⊥ BC tại E, tia ED cắt tia BA tại F. Chứng tỏ BD ⊥ CF.', g: ['CA ⊥ BF vì góc BAC = 90°', 'FE ⊥ BC vì DE ⊥ BC'], c: ['Hai đường cao CA và FE của tam giác BCF cắt nhau tại D', 'Suy ra D là trực tâm của tam giác BCF', 'Vậy BD ⊥ CF'], e: 'Nhìn ra tam giác BCF: hai đường cao CA, FE cắt nhau tại D nên đường cao thứ ba cũng đi qua D.', v: ['hh', 'B:0:0:bl,C:200:0:br,A:72:-96:l,E:101.2:0:b,F:101.2:-134.9:t,D:101.2:-74.1:r', 'BC;BF;AC;FE;FC;BD', '', 'BAC=r;DEC=r'] },
    { q: 'Tam giác ABC cân tại A, hai đường cao BE và CF cắt nhau tại H. Chứng tỏ AH là tia phân giác của góc A.', d: ['ΔABE = ΔACF (cạnh huyền – góc nhọn)'], c: ['Suy ra AE = AF', 'ΔAHE = ΔAHF (cạnh huyền – cạnh góc vuông)', 'Suy ra góc HAE = góc HAF', 'Vậy AH là tia phân giác của góc A'], e: 'Từ hai đường cao bằng nhau suy ra AE = AF rồi xét hai tam giác vuông chung cạnh huyền AH.', v: ['hh', 'A:85:-130:t,B:0:0:bl,C:170:0:br,E:119.1:-77.9:tr,F:50.9:-77.9:tl,H:85:-55.6:b', 'ABC*;BE;CF;AH', 'AB1,AC1', 'BEC=r;CFB=r'] },
    { q: 'Tam giác ABC nhọn có hai đường cao BE, CF cắt nhau tại H, tia AH cắt BC tại D. Chứng tỏ góc BAD = góc BCF.', s: ['H là trực tâm nên AD ⊥ BC', 'Tam giác ABD vuông tại D nên góc BAD = 90° − góc B', 'Tam giác BCF vuông tại F nên góc BCF = 90° − góc B', 'Vậy góc BAD = góc BCF'], t: [[], [0], [], [1, 2]], e: 'Hai góc cùng phụ với góc B thì bằng nhau.', v: ['hh', 'A:66:-132:t,B:0:0:bl,C:180:0:br,D:66:0:b,E:103.2:-89.1:tr,F:36:-72:tl,H:66:-57:r', 'ABC*;AD;BE;CF', '', 'ADC=r;BEC=r;CFB=r'] },
    { q: 'Tam giác ABC có đường cao AD đồng thời là đường trung tuyến. Chứng tỏ tam giác ABC cân tại A.', d: ['AD ⊥ BC và D là trung điểm của BC', 'Nên AD là đường trung trực của BC', 'Suy ra AB = AC', 'Vậy tam giác ABC cân tại A'], e: 'Đường thẳng vuông góc với một đoạn tại trung điểm là đường trung trực, mọi điểm trên nó cách đều hai đầu đoạn thẳng.', v: ['hh', 'A:80:-115:t,B:0:0:bl,C:160:0:br,D:80:0:b', 'ABC*;AD', 'BD1,CD1', 'ADC=r'] },
    { q: 'O là giao điểm ba đường trung trực của tam giác ABC, M là trung điểm của BC. Chứng tỏ OM ⊥ BC.', s: ['O là giao điểm ba đường trung trực nên OB = OC', 'M là trung điểm của BC nên MB = MC', 'O và M cùng nằm trên đường trung trực của BC', 'Vậy OM ⊥ BC'], t: [[], [], [0, 1], [2]], e: 'Hai điểm O, M cùng cách đều B và C nên OM chính là đường trung trực của BC.', v: ['hh', 'A:62:-128:t,B:0:0:bl,C:180:0:br,O:90:-35.4:tr,M:90:0:b', 'ABC*;OB;OC;OM', 'BM1,CM1', ''] },
    { q: 'Tam giác ABC vuông tại A, M là trung điểm của BC, đường trung trực của AB đi qua M. Chứng tỏ MA = MB = MC.', s: ['M nằm trên đường trung trực của AB nên MA = MB', 'M là trung điểm của BC nên MB = MC', 'Vậy MA = MB = MC'], t: [[], [], [0, 1]], e: 'Trong tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh.', v: ['hh', 'A:72:-96:t,B:0:0:bl,C:200:0:br,M:100:0:b', 'ABC*;AM', 'BM1,CM1', 'BAC=r'] },
    { q: 'Tam giác ABC nhọn, hai đường cao AD và BE cắt nhau tại H. Chứng tỏ CH ⊥ AB.', s: ['AD ⊥ BC và BE ⊥ AC (đường cao)', 'H là giao điểm của hai đường cao AD và BE', 'Ba đường cao của tam giác cùng đi qua một điểm', 'Suy ra đường cao kẻ từ C cũng đi qua H', 'Vậy CH ⊥ AB'], t: [[], [], [], [0, 1, 2], [3]], e: 'Ba đường cao gặp nhau tại trực tâm. Biết hai đường cao cắt nhau tại H thì đường cao thứ ba cũng qua H.', v: ['hh', 'A:66:-132:t,B:0:0:bl,C:180:0:br,D:66:0:b,E:103.2:-89.1:tr,H:66:-57:l', 'ABC*;AD;BE;CH-', '', 'ADC=r;BEC=r'] }
  ]);
  function b35_doiVai() {
    var g = ba(50), k = rnd(0, 2), T, X = [['HBC', 'A', 'BA ⊥ HC và CA ⊥ HB'], ['HCA', 'B', 'CB ⊥ HA và AB ⊥ HC'], ['HAB', 'C', 'AC ⊥ HB và BC ⊥ HA']][k]; if (Math.max.apply(null, g) > 78) return b35_doiVai(); T = tamGiac(g[0], g[1], 205, 160);
    return thu('H là trực tâm của tam giác nhọn ABC. Trực tâm của tam giác <b>' + X[0] + '</b> là điểm nào?', ['Điểm A', 'Điểm B', 'Điểm C', 'Điểm H'], k, 'Trong tam giác ' + X[0] + ' có ' + X[2] + ' nên ' + X[1] + ' nằm trên hai đường cao. Vậy ' + X[1] + ' là trực tâm của tam giác ' + X[0] + '.', { v: veH(T), l: 'grid', k: g.join() });
  }
  function b35_deu() {
    var k = rnd(2, 12), z = rnd(0, 2), v = V('hh', 'A:80:-138.6:t,B:0:0:bl,C:160:0:br,M:80:0:b,O:80:-46.2:tr', 'ABC*;AM;OB;OC', 'AB1,BC1,AC1', 'AMC=r');
    if (z === 1) return buoch('Tam giác đều ABC có đường cao AM. Điểm O là giao điểm ba đường trung trực, OA = ' + 2 * k + ' cm.', ['O cũng là trọng tâm nên OM = OA : 2 = ' + b(k) + ' cm', 'AM = OA + OM = ' + b(3 * k) + ' cm', 'OB = OC = ' + b(2 * k) + ' cm'], 'Trong tam giác đều, O vừa là trọng tâm vừa cách đều ba đỉnh. Trọng tâm chia trung tuyến AM thành hai phần, phần OA gấp đôi phần OM: OM = ' + k + ' cm, AM = ' + 3 * k + ' cm.', { v: v });
    if (z === 2) return buoch('Tam giác đều ABC có đường cao AM. Điểm O là giao điểm ba đường phân giác, O cách cạnh BC ' + k + ' cm.', ['O cách cạnh AB và cạnh AC ' + b(k) + ' cm', 'O cũng là trọng tâm nên OA = 2 · OM = ' + b(2 * k) + ' cm', 'Đường cao AM = ' + b(3 * k) + ' cm'], 'Điểm O cách đều ba cạnh nên OM = ' + k + ' cm. Trong tam giác đều, O cũng là trọng tâm nên OA gấp đôi OM: ' + 2 * k + ' cm. AM = ' + 2 * k + ' + ' + k + ' = ' + 3 * k + ' (cm).', { v: v });
    return buoch('Tam giác đều ABC có đường cao AM = ' + 3 * k + ' cm. Điểm O là giao điểm ba đường trung trực.', ['Trong tam giác đều, O cũng là trọng tâm nên OA = ' + b(2 * k) + ' cm', 'O cũng là giao điểm ba đường phân giác, cách mỗi cạnh ' + b(k) + ' cm', 'Góc BOC = ' + dd(120)], 'Tam giác đều cân tại cả ba đỉnh nên bốn điểm đặc biệt trùng nhau. OA = ' + ps(2, 3) + ' · ' + 3 * k + ' = ' + 2 * k + ' (cm), OM = ' + k + ' cm. Ba góc AOB, BOC, COA bằng nhau: 360° : 3 = 120°.', { v: V('hh', 'A:80:-138.6:t,B:0:0:bl,C:160:0:br,M:80:0:b,O:80:-46.2:tr', 'ABC*;AM;OB;OC', 'AB1,BC1,AC1', 'AMC=r') });
  }
  function b35_cayTrung() {
    var c = rnd(4, 9), d = c + rnd(2, 7), T = tgCanh(c, Math.round((c + d) * .72), d, 200, 130), m = giao([T.w / 2, 0], 90, T.A, Math.atan2(-(T.C[1] - T.A[1]), T.C[0] - T.A[0]) / RAD); if (kc(m, T.A) < 24 || m[1] < T.A[1] + 8 || T.A[0] < 14) return b35_cayTrung();
    return buoch('Tam giác ABC có AB = ' + c + ' cm, AC = ' + d + ' cm. Đường trung trực của BC cắt AC tại D.', ['D thuộc đường trung trực của BC nên DB = DC', 'Chu vi tam giác ABD: AB + AD + DB = AB + AD + DC = AB + AC', 'Chu vi tam giác ABD = ' + b(c + d) + ' cm'], 'Thay DB bằng DC thì AD + DB = AD + DC = AC = ' + d + ' cm. Chu vi tam giác ABD: ' + c + ' + ' + d + ' = ' + (c + d) + ' (cm).', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', m, 'tr'), ['M', T.w / 2, 0, 'b']]), 'ABC*;BD;DM', 'BM1,CM1', 'DMC=r') });
  }
  function b35_dung() {
    var D1 = ['Giao điểm ba đường trung trực cách đều ba đỉnh', 'Trực tâm của tam giác vuông là đỉnh góc vuông', 'Trong tam giác đều, trọng tâm và trực tâm trùng nhau', 'Trực tâm của tam giác tù nằm ngoài tam giác', 'Trong tam giác vuông, giao điểm ba đường trung trực là trung điểm cạnh huyền'], S1 = [['Trực tâm luôn nằm trong tam giác', 'tam giác tù có trực tâm nằm ngoài, tam giác vuông có trực tâm trùng với đỉnh'], ['Trực tâm cách đều ba đỉnh', 'điểm cách đều ba đỉnh là giao điểm ba đường trung trực'], ['Đường trung trực của một cạnh luôn đi qua đỉnh đối diện', 'chỉ đúng khi đó là cạnh đáy của tam giác cân'], ['Đường cao luôn đi qua trung điểm cạnh đối diện', 'chỉ đúng khi kẻ từ đỉnh của tam giác cân'], ['Giao điểm ba đường cao cách đều ba cạnh', 'điểm cách đều ba cạnh là giao điểm ba đường phân giác']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b35_canH() {
    var c = rnd(57, 74), a = 180 - 2 * c, T = tamGiac(a, c, 190, 160); if (c === 60) return b35_canH();
    return buoch('Tam giác ABC cân tại A có góc B = ' + c + '°, M là trung điểm của BC, đường cao BE cắt AM tại H.', ['Góc BAC = ' + dd(a) + ' nên góc CAM = ' + dd(a / 2), 'Góc EBC = 90° − ' + c + '° = ' + dd(90 - c), 'H là trực tâm nên góc giữa hai đường thẳng CH và AB bằng ' + dd(90)], 'Góc BAC = 180° − 2 · ' + c + '° = ' + a + '°, AM là phân giác nên góc CAM = ' + a / 2 + '°. Tam giác BEC vuông tại E nên góc EBC = ' + (90 - c) + '°. AM và BE là hai đường cao cắt nhau tại H nên H là trực tâm, CH ⊥ AB, góc giữa chúng là 90°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), ['M', T.w / 2, 0, 'b'], pt('E', chanVG(T.B, T.A, T.C), 'tr'), pt('H', trucTam(T), 'tl')]), 'ABC*;AM;BE;CH-', 'AB1,AC1,BM2,CM2', 'BEC=r') });
  }
  D.t35 = { 2: [b35_tamO, b35_trucTam, b35_noi, b35_viTri, b35_vuong, b35_can, b35_thucTe], 3: [b35_gocO, b35_xep, b35_doiVai, b35_deu, b35_cayTrung, b35_dung, b35_canH] };

  /* ---------- Bài 36. Hình hộp chữ nhật và hình lập phương ---------- */
  function hopCN(m) { var a = rnd(5, m || 12), c = rnd(3, a - 1), h = rnd(3, 11); return [a, c, h]; }
  function veHop(x, u) { return V('hhcn', x[0], x[1], x[2], u || 'cm'); }
  function b36_xq() {
    var x = hopCN(12), P = 2 * (x[0] + x[1]);
    return buoch('Hình hộp chữ nhật có kích thước như hình. Tính:', ['Chu vi đáy: ' + b(P) + ' cm', 'Diện tích xung quanh: ' + b(P * x[2]) + ' cm²', 'Thể tích: ' + b(x[0] * x[1] * x[2]) + ' cm³'], 'Chu vi đáy: 2 · (' + x[0] + ' + ' + x[1] + ') = ' + P + ' (cm). Diện tích xung quanh = chu vi đáy · chiều cao = ' + P + ' · ' + x[2] + ' = ' + vn(P * x[2]) + ' (cm²). Thể tích: ' + x[0] + ' · ' + x[1] + ' · ' + x[2] + ' = ' + vn(x[0] * x[1] * x[2]) + ' (cm³).', { v: veHop(x) });
  }
  function b36_lapPhuong() {
    var a = rnd(3, 12);
    return buoch('Hình lập phương có cạnh ' + a + ' cm. Tính:', ['Diện tích một mặt: ' + b(a * a) + ' cm²', 'Diện tích xung quanh: ' + b(4 * a * a) + ' cm²', 'Thể tích: ' + b(a * a * a) + ' cm³'], 'Một mặt là hình vuông: ' + mu(a, 2) + ' = ' + a * a + ' (cm²). Xung quanh có 4 mặt: 4 · ' + a * a + ' = ' + 4 * a * a + ' (cm²). Thể tích: ' + mu(a, 3) + ' = ' + vn(a * a * a) + ' (cm³).', { v: V('hhcn', a, a, a, 'cm') });
  }
  function b36_be() {
    var x = [rnd(5, 9), rnd(3, 5), rnd(4, 6)], k = pick([[1, 2], [3, 4], [2, 3], [4, 5], [2, 5]]), v0 = x[0] * x[1] * x[2]; if (v0 * k[0] % k[1] || x[2] * k[0] * 10 % k[1]) return b36_be();
    return buoch('Bể cá hình hộp chữ nhật dài ' + x[0] + ' dm, rộng ' + x[1] + ' dm, cao ' + x[2] + ' dm (đo trong lòng bể). Nước chiếm ' + ps(k[0], k[1]) + ' bể.', ['Bể đầy chứa được ' + b(v0) + ' lít nước', 'Lượng nước đang có: ' + b(v0 * k[0] / k[1]) + ' lít', 'Mực nước cao ' + b(x[2] * k[0] / k[1]) + ' dm'], '1 dm³ = 1 lít. Thể tích bể: ' + x.join(' · ') + ' = ' + v0 + ' (dm³). Lượng nước: ' + v0 + ' · ' + ps(k[0], k[1]) + ' = ' + v0 * k[0] / k[1] + ' (lít). Mực nước cũng bằng ' + ps(k[0], k[1]) + ' chiều cao: ' + vn(x[2] * k[0] / k[1]) + ' dm.', { comma: 1, v: veHop(x, 'dm') });
  }
  function b36_timCao() {
    var x = hopCN(12), k = rnd(0, 1), s = x[0] * x[1], P = 2 * (x[0] + x[1]);
    return k ? buoch('Hình hộp chữ nhật có đáy dài ' + x[0] + ' cm, rộng ' + x[1] + ' cm, thể tích ' + vn(s * x[2]) + ' cm³.', ['Diện tích đáy: ' + b(s) + ' cm²', 'Chiều cao: ' + b(x[2]) + ' cm'], 'Thể tích = diện tích đáy · chiều cao nên chiều cao = ' + vn(s * x[2]) + ' : ' + s + ' = ' + x[2] + ' (cm).')
      : buoch('Hình hộp chữ nhật có đáy dài ' + x[0] + ' cm, rộng ' + x[1] + ' cm, diện tích xung quanh ' + vn(P * x[2]) + ' cm².', ['Chu vi đáy: ' + b(P) + ' cm', 'Chiều cao: ' + b(x[2]) + ' cm', 'Thể tích: ' + b(s * x[2]) + ' cm³'], 'Diện tích xung quanh = chu vi đáy · chiều cao nên chiều cao = ' + vn(P * x[2]) + ' : ' + P + ' = ' + x[2] + ' (cm). Thể tích: ' + x.join(' · ') + ' = ' + vn(s * x[2]) + ' (cm³).');
  }
  function b36_son() {
    var a = rnd(7, 10), c = rnd(5, a - 1), h = pick([3, 4]), d = rnd(7, 14), P = 2 * (a + c), s = P * h, t = s + a * c - d;
    return buoch('Phòng học dài ' + a + ' m, rộng ' + c + ' m, cao ' + h + ' m. Người ta sơn bốn bức tường và trần, trừ các cửa có tổng diện tích ' + d + ' m².', ['Diện tích bốn bức tường: ' + b(s) + ' m²', 'Diện tích trần: ' + b(a * c) + ' m²', 'Diện tích phải sơn: ' + b(t) + ' m²'], 'Bốn bức tường là diện tích xung quanh: 2 · (' + a + ' + ' + c + ') · ' + h + ' = ' + s + ' (m²). Trần: ' + a + ' · ' + c + ' = ' + a * c + ' (m²). Phải sơn: ' + s + ' + ' + a * c + ' − ' + d + ' = ' + t + ' (m²).', { v: veHop([a, c, h], 'm') });
  }
  function b36_dung() {
    var a = rnd(2, 6), D1 = ['Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh', 'Hình lập phương cạnh ' + a + ' cm có thể tích ' + a * a * a + ' cm³', 'Hình hộp chữ nhật có 4 đường chéo', 'Các mặt đối diện của hình hộp chữ nhật bằng nhau', 'Hình lập phương cạnh ' + a + ' cm có diện tích xung quanh ' + 4 * a * a + ' cm²'], S1 = [['Hình hộp chữ nhật có 8 mặt', 'có 6 mặt, còn 8 là số đỉnh'], ['Hình lập phương cạnh ' + a + ' cm có thể tích ' + 3 * a + ' cm³', 'phải lấy ' + a + ' · ' + a + ' · ' + a], ['Diện tích xung quanh hình hộp chữ nhật gồm cả hai đáy', 'chỉ gồm 4 mặt bên'], ['Hình lập phương có 6 cạnh bằng nhau', 'có 12 cạnh bằng nhau và 6 mặt'], ['1 m³ = 100 lít', '1 m³ = 1 000 dm³ = 1 000 lít']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.', { k: a });
  }
  function b36_khongNap() {
    var x = [rnd(10, 25), 0, rnd(4, 9)]; x[1] = rnd(6, x[0] - 2); var P = 2 * (x[0] + x[1]), s = P * x[2], d = x[0] * x[1];
    return buoch('Làm một chiếc hộp <b>không nắp</b> bằng bìa, dạng hình hộp chữ nhật dài ' + x[0] + ' cm, rộng ' + x[1] + ' cm, cao ' + x[2] + ' cm.', ['Diện tích bốn mặt bên: ' + b(s) + ' cm²', 'Diện tích mặt đáy: ' + b(d) + ' cm²', 'Diện tích bìa cần dùng (không kể mép dán): ' + b(s + d) + ' cm²'], 'Bốn mặt bên: 2 · (' + x[0] + ' + ' + x[1] + ') · ' + x[2] + ' = ' + vn(s) + ' (cm²). Hộp không nắp chỉ có một đáy: ' + x[0] + ' · ' + x[1] + ' = ' + d + ' (cm²). Tất cả: ' + vn(s + d) + ' cm².', { v: veHop(x) });
  }
  function b36_xepKhoi() {
    var k = rnd(2, 5), x = [rnd(5, 8), rnd(2, 5), rnd(2, 5)], n = x[0] * x[1] * x[2];
    return buoch('Một thùng hình hộp chữ nhật dài ' + x[0] * k + ' cm, rộng ' + x[1] * k + ' cm, cao ' + x[2] * k + ' cm. Xếp đầy thùng bằng các khối lập phương cạnh ' + k + ' cm.', ['Mỗi hàng theo chiều dài xếp được ' + b(x[0]) + ' khối', 'Mỗi lớp có ' + b(x[0] * x[1]) + ' khối, xếp được ' + b(x[2]) + ' lớp', 'Tất cả ' + b(n) + ' khối'], 'Chia từng chiều cho ' + k + ': ' + x[0] * k + ' : ' + k + ' = ' + x[0] + '; ' + x[1] * k + ' : ' + k + ' = ' + x[1] + '; ' + x[2] * k + ' : ' + k + ' = ' + x[2] + '. Số khối: ' + x.join(' · ') + ' = ' + n + '.', { v: veHop(x.map(function (y) { return y * k; })) });
  }
  function b36_thaDa() {
    var a = rnd(3, 8) * 10, c = rnd(2, 5) * 10, h = rnd(2, 3), n = rnd(4, 8), d = a * c * h; if (c >= a || d % n) return b36_thaDa();
    return buoch('Bể kính đáy là hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm đang chứa nước. Thả chìm hẳn ' + n + ' viên đá giống nhau thì nước dâng thêm ' + h + ' cm (nước không tràn).', ['Diện tích đáy bể: ' + b(a * c) + ' cm²', 'Thể tích ' + n + ' viên đá: ' + b(d) + ' cm³', 'Thể tích mỗi viên đá: ' + b(d / n) + ' cm³'], 'Phần nước dâng lên có thể tích đúng bằng thể tích đá: ' + a + ' · ' + c + ' · ' + h + ' = ' + vn(d) + ' (cm³). Mỗi viên: ' + vn(d) + ' : ' + n + ' = ' + vn(d / n) + ' (cm³).');
  }
  function b36_sonMat() {
    var n = rnd(3, 7), m = n - 2;
    return buoch('Ghép ' + mu(n, 3) + ' khối lập phương nhỏ thành một khối lập phương lớn (mỗi cạnh ' + n + ' khối) rồi sơn cả 6 mặt. Khi tháo ra:', ['Số khối nhỏ được sơn 3 mặt (ở đỉnh): ' + b(8), 'Số khối được sơn 2 mặt (ở cạnh): 12 · ' + m + ' = ' + b(12 * m), 'Số khối được sơn 1 mặt: 6 · ' + m + ' · ' + m + ' = ' + b(6 * m * m), 'Số khối không được sơn: ' + b(m * m * m)], 'Khối lớn có 8 đỉnh, 12 cạnh, 6 mặt. Trên mỗi cạnh bỏ hai khối ở đỉnh còn ' + n + ' − 2 = ' + m + ' khối; trong mỗi mặt còn ' + m + ' · ' + m + ' = ' + m * m + ' khối; bên trong còn ' + mu(m, 3) + ' = ' + m * m * m + ' khối.', { v: V('hhcn', n, n, n, '', n + ' khối,' + n + ' khối,' + n + ' khối') });
  }
  function b36_bia() {
    var x = rnd(2, 5), a = rnd(16, 30), c = rnd(12, a - 2), u = a - 2 * x, v = c - 2 * x; if (u < 6 || v < 4) return b36_bia();
    return buoch('Tấm bìa hình chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm. Cắt ở bốn góc bốn hình vuông cạnh ' + x + ' cm rồi gấp lên thành hộp không nắp.', ['Đáy hộp dài ' + b(u) + ' cm, rộng ' + b(v) + ' cm', 'Hộp cao ' + b(x) + ' cm', 'Thể tích hộp: ' + b(u * v * x) + ' cm³'], 'Mỗi chiều bớt đi hai cạnh hình vuông: ' + a + ' − 2 · ' + x + ' = ' + u + '; ' + c + ' − 2 · ' + x + ' = ' + v + '. Phần gấp lên là chiều cao ' + x + ' cm. Thể tích: ' + u + ' · ' + v + ' · ' + x + ' = ' + vn(u * v * x) + ' (cm³).');
  }
  function b36_gapCanh() {
    var k = rnd(2, 5), a = rnd(2, 6);
    return buoch('Hình lập phương A có cạnh ' + a + ' cm. Hình lập phương B có cạnh gấp ' + k + ' lần cạnh của A.', ['Diện tích một mặt của B gấp ' + b(k * k) + ' lần của A', 'Thể tích của B gấp ' + b(k * k * k) + ' lần của A', 'Thể tích của B: ' + b(a * a * a * k * k * k) + ' cm³'], 'Diện tích là tích của 2 cạnh nên gấp ' + k + ' · ' + k + ' = ' + k * k + ' lần. Thể tích là tích của 3 cạnh nên gấp ' + mu(k, 3) + ' = ' + k * k * k + ' lần. Cạnh của B là ' + a * k + ' cm, thể tích ' + mu(a * k, 3) + ' = ' + vn(Math.pow(a * k, 3)) + ' (cm³).');
  }
  function b36_khoiL() {
    var a = rnd(8, 15), c = rnd(3, 8), h = rnd(6, 10), u = rnd(3, a - 3), t = rnd(2, h - 2), A = a * c * h, B = u * c * t;
    return buoch('Khối gỗ hình hộp chữ nhật dài ' + a + ' cm, rộng ' + c + ' cm, cao ' + h + ' cm. Cưa bỏ ở một góc phía trên một khối hộp dài ' + u + ' cm, rộng ' + c + ' cm, cao ' + t + ' cm, còn lại bậc thang hình chữ L.', ['Thể tích khối gỗ ban đầu: ' + b(A) + ' cm³', 'Thể tích phần cưa bỏ: ' + b(B) + ' cm³', 'Thể tích phần còn lại: ' + b(A - B) + ' cm³'], a + ' · ' + c + ' · ' + h + ' = ' + vn(A) + ' (cm³); ' + u + ' · ' + c + ' · ' + t + ' = ' + vn(B) + ' (cm³). Còn lại: ' + vn(A) + ' − ' + vn(B) + ' = ' + vn(A - B) + ' (cm³).');
  }
  function b36_voi() {
    var x = pick([[2, 1.5, 1], [2, 1, 1.5], [1.5, 1, 1.2], [2, 1.5, 1.2], [3, 2, 1.5], [2.5, 2, 1.2], [1.2, 1, 1], [1.6, 1, 1.5]]), v0 = Math.round(x[0] * x[1] * x[2] * 1000), v = pick([20, 25, 30, 40, 50, 60]); if (v0 % v) return b36_voi();
    return buoch('Bể nước hình hộp chữ nhật dài ' + vn(x[0]) + ' m, rộng ' + vn(x[1]) + ' m, cao ' + vn(x[2]) + ' m (đo trong lòng bể). Bể đang cạn, vòi nước chảy vào mỗi phút ' + v + ' lít.', ['Thể tích bể: ' + b(v0 / 1000) + ' m³', 'Bể chứa được ' + b(v0) + ' lít nước', 'Vòi chảy đầy bể sau ' + b(v0 / v) + ' phút'], 'Thể tích: ' + x.map(vn).join(' · ') + ' = ' + vn(v0 / 1000) + ' (m³). 1 m³ = 1 000 lít nên bể chứa ' + vn(v0) + ' lít. Thời gian: ' + vn(v0) + ' : ' + v + ' = ' + v0 / v + ' (phút).', { comma: 1, v: V('hhcn', x[0], x[1], x[2], 'm') });
  }
  D.t36 = { 2: [b36_xq, b36_lapPhuong, b36_be, b36_timCao, b36_son, b36_dung, b36_khongNap], 3: [b36_xepKhoi, b36_thaDa, b36_sonMat, b36_bia, b36_gapCanh, b36_khoiL, b36_voi] };

  /* ---------- Bài 37. Hình lăng trụ đứng tam giác, hình lăng trụ đứng tứ giác ---------- */
  var VUONG3 = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];
  function ltVuong(m) { var t = pick(VUONG3.slice(0, m || 5)); return rnd(0, 1) ? t : [t[1], t[0], t[2]]; }   /* [cạnh góc vuông, cạnh góc vuông, cạnh huyền] */
  function veLT3(t, h, u) { u = ' ' + (u || 'cm'); return V('lt', 3, t[2] + u, t[1] + u, t[0] + u, h + u, 1); }
  function b37_xq() {
    var c = baCanh(), h = rnd(4, 15), P = c[0] + c[1] + c[2];
    return buoch('Hình lăng trụ đứng tam giác có ba cạnh đáy và chiều cao như hình.', ['Chu vi đáy: ' + b(P) + ' cm', 'Diện tích xung quanh: ' + b(P * h) + ' cm²'], 'Chu vi đáy: ' + c.join(' + ') + ' = ' + P + ' (cm). Diện tích xung quanh = chu vi đáy · chiều cao = ' + P + ' · ' + h + ' = ' + vn(P * h) + ' (cm²).', { v: V('lt', 3, c[0] + ' cm', c[1] + ' cm', c[2] + ' cm', h + ' cm', 0) });
  }
  function b37_vVuong() {
    var t = ltVuong(), h = rnd(4, 12), s = t[0] * t[1] / 2;
    return buoch('Hình lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông ' + t[0] + ' cm và ' + t[1] + ' cm, chiều cao ' + h + ' cm.', ['Diện tích đáy: ' + b(s) + ' cm²', 'Thể tích: ' + b(s * h) + ' cm³'], 'Diện tích đáy: ' + t[0] + ' · ' + t[1] + ' : 2 = ' + s + ' (cm²). Thể tích = diện tích đáy · chiều cao = ' + s + ' · ' + h + ' = ' + vn(s * h) + ' (cm³).', { v: veLT3(t, h) });
  }
  function b37_hinhThang() {
    var c = rnd(3, 8), a = c + rnd(2, 7), d = rnd(2, 8), h = rnd(5, 15), s = (a + c) * d / 2; if (!Number.isInteger(s)) return b37_hinhThang();
    return buoch('Hình lăng trụ đứng tứ giác có đáy là hình thang: hai đáy ' + a + ' cm và ' + c + ' cm, chiều cao của hình thang ' + d + ' cm. Lăng trụ cao ' + h + ' cm.', ['Diện tích đáy lăng trụ: ' + b(s) + ' cm²', 'Thể tích lăng trụ: ' + b(s * h) + ' cm³'], 'Diện tích hình thang: (' + a + ' + ' + c + ') · ' + d + ' : 2 = ' + s + ' (cm²). Thể tích: ' + s + ' · ' + h + ' = ' + vn(s * h) + ' (cm³). Đừng nhầm chiều cao của hình thang với chiều cao của lăng trụ.', { v: V('lt', 4, a + ' cm', c + ' cm', d + ' cm', h + ' cm') });
  }
  function b37_dem() {
    var L = lay([['Có 5 mặt', 0], ['Có 6 đỉnh', 0], ['Có 9 cạnh', 0], ['Có 3 mặt bên', 0], ['Hai đáy là tam giác', 0]], 3).concat(lay([['Có 6 mặt', 1], ['Có 8 đỉnh', 1], ['Có 12 cạnh', 1], ['Có 4 mặt bên', 1], ['Hai đáy là hình thang', 1], ['Hình hộp chữ nhật là một ví dụ', 1]], 3));
    return nhom('Đặc điểm nào là của lăng trụ đứng tam giác, đặc điểm nào là của lăng trụ đứng tứ giác?', ['Lăng trụ đứng tam giác', 'Lăng trụ đứng tứ giác'], L, 'Số mặt bên bằng số cạnh của đáy. Đáy tam giác: 3 mặt bên và 2 đáy là 5 mặt, 6 đỉnh, 9 cạnh. Đáy tứ giác: 4 mặt bên và 2 đáy là 6 mặt, 8 đỉnh, 12 cạnh.');
  }
  function b37_timCao() {
    var k = rnd(0, 1), h = rnd(5, 18), t = ltVuong(), s = t[0] * t[1] / 2, c = baCanh(), P = c[0] + c[1] + c[2];
    return k ? buoch('Hình lăng trụ đứng có thể tích ' + vn(s * h) + ' cm³, đáy là tam giác vuông có hai cạnh góc vuông ' + t[0] + ' cm và ' + t[1] + ' cm.', ['Diện tích đáy: ' + b(s) + ' cm²', 'Chiều cao: ' + b(h) + ' cm'], 'Diện tích đáy: ' + t[0] + ' · ' + t[1] + ' : 2 = ' + s + ' (cm²). Chiều cao = thể tích : diện tích đáy = ' + vn(s * h) + ' : ' + s + ' = ' + h + ' (cm).')
      : buoch('Hình lăng trụ đứng tam giác có ba cạnh đáy ' + c.join(' cm, ') + ' cm và diện tích xung quanh ' + vn(P * h) + ' cm².', ['Chu vi đáy: ' + b(P) + ' cm', 'Chiều cao: ' + b(h) + ' cm'], 'Chu vi đáy: ' + c.join(' + ') + ' = ' + P + ' (cm). Chiều cao = diện tích xung quanh : chu vi đáy = ' + vn(P * h) + ' : ' + P + ' = ' + h + ' (cm).');
  }
  function b37_dung() {
    var D1 = ['Các mặt bên của hình lăng trụ đứng là hình chữ nhật', 'Hai đáy của hình lăng trụ đứng bằng nhau và song song với nhau', 'Chiều cao của hình lăng trụ đứng bằng độ dài cạnh bên', 'Hình hộp chữ nhật là một hình lăng trụ đứng tứ giác', 'Thể tích lăng trụ đứng bằng diện tích đáy nhân chiều cao'], S1 = [['Các mặt bên của hình lăng trụ đứng tam giác là tam giác', 'hai đáy mới là tam giác, các mặt bên là hình chữ nhật'], ['Hình lăng trụ đứng tam giác có 6 mặt', 'có 3 mặt bên và 2 đáy, tất cả 5 mặt'], ['Diện tích xung quanh của lăng trụ gồm cả hai đáy', 'chỉ gồm các mặt bên'], ['Thể tích lăng trụ đứng bằng chu vi đáy nhân chiều cao', 'đó là diện tích xung quanh'], ['Hai đáy của lăng trụ đứng có thể khác nhau', 'hai đáy luôn bằng nhau']], s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', lay(D1, 2), s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[1]; }).join('; ') + '.');
  }
  function b37_leu() {
    var r = pick([[2, 2, 3], [3, 2, 4], [2, 1.5, 3], [3, 2, 5], [2.4, 2, 3], [2, 1.8, 2.5], [3.2, 2, 4]]), s = Math.round(r[0] * r[1] / 2 * 100) / 100, v0 = Math.round(s * r[2] * 100) / 100;
    return buoch('Lều trại hình lăng trụ đứng tam giác: đáy là tam giác có cạnh ' + vn(r[0]) + ' m và chiều cao ứng với cạnh đó ' + vn(r[1]) + ' m; lều dài ' + vn(r[2]) + ' m.', ['Diện tích mặt trước (đáy lăng trụ): ' + b(s) + ' m²', 'Thể tích không khí trong lều: ' + b(v0) + ' m³'], 'Mặt trước: ' + vn(r[0]) + ' · ' + vn(r[1]) + ' : 2 = ' + vn(s) + ' (m²). Chiều dài lều chính là chiều cao của lăng trụ. Thể tích: ' + vn(s) + ' · ' + vn(r[2]) + ' = ' + vn(v0) + ' (m³).', { comma: 1, v: V('hh', 'A:50:-80:0,B:0:0:0,C:100:0:0,H:50:0:0,D:150:-130:0,E:200:-50:0,F:100:-50:0', 'ACED*;ABC*;AH-;BC=' + vn(r[0]) + ' m;CE=' + vn(r[2]) + ' m', '', 'AHC=r', '34:-20:' + vn(r[1]) + ' m:x') });
  }
  function b37_doc() {
    var t = pick([[9, 40, 41], [11, 60, 61], [13, 84, 85], [20, 99, 101]]), k = 1, w = rnd(8, 12) * 10, a = t[0], c = t[1], d = t[2], s = a * c / 2;
    return buoch('Bục dốc cho xe lăn là hình lăng trụ đứng, đáy là tam giác vuông có hai cạnh góc vuông ' + a + ' cm, ' + c + ' cm, cạnh huyền ' + d + ' cm; bục rộng ' + w + ' cm (chiều cao lăng trụ).', ['Diện tích mặt bên tam giác: ' + b(s) + ' cm²', 'Thể tích bê tông: ' + b(s * w / 1000) + ' dm³', 'Diện tích mặt dốc cần lát chống trượt: ' + b(d * w) + ' cm²'], 'Mặt tam giác: ' + a + ' · ' + c + ' : 2 = ' + vn(s) + ' (cm²). Thể tích: ' + vn(s) + ' · ' + w + ' = ' + vn(s * w) + ' cm³ = ' + vn(s * w / 1000) + ' dm³. Mặt dốc là hình chữ nhật ' + d + ' cm × ' + w + ' cm: ' + vn(d * w) + ' cm².', { comma: 1 });
  }
  function b37_mang() {
    var c = rnd(2, 5), a = c + rnd(1, 4), d = rnd(2, 4), h = rnd(10, 30), s = (a + c) * d / 2; if (!Number.isInteger(s)) return b37_mang();
    return buoch('Máng nước cho gia súc là hình lăng trụ đứng, đáy là hình thang có hai đáy ' + a + ' dm và ' + c + ' dm, chiều cao hình thang ' + d + ' dm. Máng dài ' + h + ' dm.', ['Diện tích đáy lăng trụ: ' + b(s) + ' dm²', 'Máng chứa được nhiều nhất ' + b(s * h) + ' lít nước', 'Dùng xô 10 lít đổ nước vào máng cạn thì phải đổ ít nhất ' + b(Math.ceil(s * h / 10)) + ' lần mới đầy'], 'Diện tích hình thang: (' + a + ' + ' + c + ') · ' + d + ' : 2 = ' + s + ' (dm²). Thể tích: ' + s + ' · ' + h + ' = ' + s * h + ' (dm³) = ' + s * h + ' lít. ' + (s * h % 10 ? 'Đổ ' + Math.floor(s * h / 10) + ' lần mới được ' + Math.floor(s * h / 10) * 10 + ' lít, còn thiếu ' + s * h % 10 + ' lít nên phải đổ thêm 1 lần: ' : s * h + ' : 10 = ') + Math.ceil(s * h / 10) + ' (lần).', { v: V('lt', 4, a + ' dm', c + ' dm', d + ' dm', h + ' dm') });
  }
  function b37_nha() {
    var a = rnd(4, 8), c = rnd(6, 12), h = rnd(3, 5), m = rnd(1, 3), A = a * c * h, B = a * m * c / 2; if (!Number.isInteger(B) || a * m % 2) return b37_nha();
    return buoch('Nhà kho gồm phần dưới là hình hộp chữ nhật rộng ' + a + ' m, dài ' + c + ' m, cao ' + h + ' m; phần mái là hình lăng trụ đứng có đáy là tam giác cạnh ' + a + ' m, chiều cao ứng với cạnh đó ' + m + ' m, dài ' + c + ' m.', ['Thể tích phần dưới: ' + b(A) + ' m³', 'Thể tích phần mái: ' + b(B) + ' m³', 'Thể tích nhà kho: ' + b(A + B) + ' m³'], 'Phần dưới: ' + a + ' · ' + c + ' · ' + h + ' = ' + A + ' (m³). Phần mái: ' + a + ' · ' + m + ' : 2 = ' + a * m / 2 + ' (m²), ' + a * m / 2 + ' · ' + c + ' = ' + B + ' (m³). Tổng: ' + A + ' + ' + B + ' = ' + (A + B) + ' (m³).', { v: V('hh', 'A:0:0:0,B:90:0:0,C:90:-62:0,D:0:-62:0,E:45:-98:0,F:190:-46:0,G:190:-108:0,H:145:-144:0', 'ABCED*;BFGC*;CGHE*;AB=' + a + ' m;BF=' + c + ' m;DA=' + h + ' m;CD-') });
  }
  function b37_toanPhan() {
    var t = ltVuong(), h = rnd(4, 12), s = t[0] * t[1] / 2, P = t[0] + t[1] + t[2];
    return buoch('Hộp quà hình lăng trụ đứng có đáy là tam giác vuông với ba cạnh ' + t.slice().sort(function (x, y) { return x - y; }).join(' cm, ') + ' cm, chiều cao ' + h + ' cm. Tính diện tích giấy để dán kín cả hộp (không kể mép dán).', ['Diện tích xung quanh: ' + b(P * h) + ' cm²', 'Diện tích hai đáy: ' + b(2 * s) + ' cm²', 'Diện tích giấy: ' + b(P * h + 2 * s) + ' cm²'], 'Chu vi đáy: ' + P + ' cm, diện tích xung quanh: ' + P + ' · ' + h + ' = ' + vn(P * h) + ' (cm²). Mỗi đáy: ' + t[0] + ' · ' + t[1] + ' : 2 = ' + s + ' (cm²), hai đáy: ' + 2 * s + ' cm². Tất cả: ' + vn(P * h + 2 * s) + ' cm².', { v: veLT3(t, h) });
  }
  function b37_timCanh() {
    var c = baCanh(), h = rnd(4, 14), P = c[0] + c[1] + c[2];
    return buoch('Hình lăng trụ đứng tam giác có chiều cao ' + h + ' cm, diện tích xung quanh ' + vn(P * h) + ' cm². Hai cạnh đáy dài ' + c[0] + ' cm và ' + c[1] + ' cm.', ['Chu vi đáy: ' + b(P) + ' cm', 'Cạnh đáy còn lại: ' + b(c[2]) + ' cm', 'Mặt bên lớn nhất có diện tích ' + b(Math.max.apply(null, c) * h) + ' cm²'], 'Chu vi đáy = ' + vn(P * h) + ' : ' + h + ' = ' + P + ' (cm). Cạnh còn lại: ' + P + ' − ' + c[0] + ' − ' + c[1] + ' = ' + c[2] + ' (cm). Mặt bên lớn nhất ứng với cạnh đáy dài nhất: ' + Math.max.apply(null, c) + ' · ' + h + ' = ' + Math.max.apply(null, c) * h + ' (cm²).');
  }
  function b37_catDoi() {
    var t = ltVuong(), h = rnd(4, 12), V0 = t[0] * t[1] * h;
    return buoch('Cắt khối gỗ hình hộp chữ nhật có đáy ' + t[0] + ' cm × ' + t[1] + ' cm, cao ' + h + ' cm theo đường chéo của đáy thành hai lăng trụ đứng tam giác bằng nhau. Đường chéo của đáy dài ' + t[2] + ' cm.', ['Thể tích mỗi lăng trụ: ' + b(V0 / 2) + ' cm³', 'Mặt cắt là hình chữ nhật có diện tích ' + b(t[2] * h) + ' cm²', 'Diện tích xung quanh của mỗi lăng trụ: ' + b((t[0] + t[1] + t[2]) * h) + ' cm²'], 'Thể tích khối gỗ: ' + t[0] + ' · ' + t[1] + ' · ' + h + ' = ' + vn(V0) + ' (cm³), mỗi lăng trụ một nửa: ' + vn(V0 / 2) + ' cm³. Mặt cắt: ' + t[2] + ' · ' + h + ' = ' + t[2] * h + ' (cm²). Diện tích xung quanh: (' + t[0] + ' + ' + t[1] + ' + ' + t[2] + ') · ' + h + ' = ' + (t[0] + t[1] + t[2]) * h + ' (cm²).', { v: veLT3(t, h) });
  }
  function b37_doNuoc() {
    var a = rnd(2, 6) * 5, c = rnd(2, 6) * 5, h = rnd(4, 15), v0 = a * c * h, t = ltVuong(3), s = pick([1, 2, 4, 5]) * t[0] * t[1] / 2, H1 = v0 / s; if (!Number.isInteger(H1) || H1 < 5 || H1 > 45 || H1 === h || s < 30) return b37_doNuoc();
    return buoch('Bình A hình hộp chữ nhật có đáy ' + a + ' cm × ' + c + ' cm, nước trong bình cao ' + h + ' cm. Đổ hết nước sang bình B hình lăng trụ đứng tam giác có diện tích đáy ' + s + ' cm² (nước không tràn).', ['Thể tích nước: ' + b(v0) + ' cm³', 'Nước trong bình B cao ' + b(H1) + ' cm'], 'Thể tích nước không đổi khi đổ sang bình khác: ' + a + ' · ' + c + ' · ' + h + ' = ' + vn(v0) + ' (cm³). Mực nước ở bình B: ' + vn(v0) + ' : ' + s + ' = ' + H1 + ' (cm).');
  }
  D.t37 = { 2: [b37_xq, b37_vVuong, b37_hinhThang, b37_dem, b37_timCao, b37_dung, b37_leu], 3: [b37_doc, b37_mang, b37_nha, b37_toanPhan, b37_timCanh, b37_catDoi, b37_doNuoc] };

  /* ---------- Bài ôn tập: lấy lại dạng của các bài trong phần đó. Mỗi bài góp hai chùm dạng để mười câu trải đều các bài ---------- */
  /* số và đơn vị, tên góc và tên tam giác không rời nhau khi xuống dòng (điện thoại) */
  function dinh(h) { return String(h).replace(/(<[^>]*>)|([^<]+)/g, function (m, t, c) { return t || c.replace(/(\d) (?=(?:mm|cm[²³]?|dm[²³]?|m[²³]?|km|g|kg|lít|giờ|phút|tuổi)(?![\p{L}\d]))/gu, '$1\u00a0').replace(/(^|[^\p{L}])(góc|giác|cạnh|đỉnh|tia|điểm|thẳng|bài|số) (?=[A-Zxya-c0-9](?![\p{L}]{2}))/gu, '$1$2\u00a0'); }); }
  Object.keys(D).forEach(function (k) { if (/^t\d+$/.test(k)) [2, 3].forEach(function (lv) { D[k][lv] = D[k][lv].map(function (g) { return function () { var q = g(); if (q) { q.prompt = dinh(q.prompt); if (q.lines) q.lines = q.lines.map(function (x) { return x.split(/(\{[^}]*\})/).map(function (y, i) { return i % 2 ? y : dinh(y); }).join(''); }); } return q; }; }); }); });
  function onTap(bai, lv) { var o = []; bai.forEach(function (n) { var L = (D['t' + n] || {})[lv] || []; [L.slice(0, 4), L.slice(4)].forEach(function (K) { if (K.length) o.push(function () { return pick(K)(); }); }); }); return o; }
  function tu(a, c) { var o = []; for (; a <= c; a++) o.push(a); return o; }
  var ON7 = { 'tÔ1': tu(1, 7), 'tÔ2': [8, 9, 10, 12, 13, 14, 15, 16], 'tÔ3': tu(1, 19), 'tÔ4': tu(20, 28), 'tÔ5': [29, 30, 31, 32, 33, 34, 36, 37], 'tÔ6': tu(1, 37) };
  Object.keys(ON7).forEach(function (k) { D[k] = { 2: onTap(ON7[k], 2), 3: onTap(ON7[k], 3) }; });


  /* ===== hình vẽ cho các câu Mức 1 cũ trong lop7.html ===== */
  window.H7 = {
    keBu: function (a) { return V('goc', 'O', 'x:0,z:' + a + ',y:180', 'xz=' + a + '°,zy=?'); },
    doiDinh: function (a) { return haiDuong(a, 'AOC=' + a + '°;BOD=?'); },
    phanGiac: function (g) { return V('goc', 'O', 'x:0,z:' + g / 2 + ',y:' + g, 'xz=?,zy=.'); },
    /* a // b, c cắt cả hai; góc bên phải, phía dưới a bằng g; t: 0 so le trong, 1 đồng vị, 2 trong cùng phía */
    song: function (g, t) {
      var x = 84 / Math.tan(g * RAD), l = Math.min(0, x) - 74, r = Math.max(0, x) + 84, u = [Math.cos(g * RAD) * 44, Math.sin(g * RAD) * 44];
      return V('hh', diem([['A', 0, 0, '0'], ['B', x, 84, '0'], ['P', l, 0, '0'], ['Q', r, 0, '0'], ['R', l, 84, '0'], ['S', r, 84, '0'], ['C', -u[0], -u[1], '0'], ['D', x + u[0], 84 + u[1], '0']]), 'PQ:a;RS:b;' + (t === 1 ? 'DC' : 'CD') + ':c', '', 'QAB=' + g + '°;' + ['RBA', 'SBD', 'SBA'][t] + '=?');
    },
    tong: function (A, B) { return veTG(tamGiac(A, B), '', 'BAC=' + A + '°;ABC=' + B + '°;ACB=?'); },
    vuong: function (g) { var w = Math.min(170, 122 / Math.tan(g * RAD)); return V('hh', diem([['A', 0, 0, 'bl'], ['B', w, 0, 'br'], ['C', 0, -w * Math.tan(g * RAD), 't']]), 'ABC*', '', 'BAC=r;ABC=' + g + '°;ACB=?'); },
    /* hai tam giác có các yếu tố bằng nhau đánh dấu trên hình: k = ccc, cgc, gcg */
    bang: function (k, P, S) { var p = P.split(''), T = S.split(''), c = function (i, j, n) { return p[i] + p[j] + n + ',' + T[i] + T[j] + n; }, g = P + '=1;' + S + '=1'; return k === 'ccc' ? haiTG(P, S, [c(0, 1, 1), c(1, 2, 2), c(0, 2, 3)].join(',')) : k === 'cgc' ? haiTG(P, S, c(0, 1, 1) + ',' + c(1, 2, 2), g) : haiTG(P, S, c(1, 2, 1), g + ';' + p[0] + p[2] + p[1] + '=2;' + T[0] + T[2] + T[1] + '=2'); },
    /* hai cặp cạnh đã biết bằng nhau, thiếu cặp thứ m (0: AB, 1: BC, 2: AC) */
    thieu: function (S, m) { var T = S.split(''); return haiTG('ABC', S, [[0, 1], [1, 2], [0, 2]].filter(function (q, i) { return i !== m; }).map(function (q, i) { return 'ABC'[q[0]] + 'ABC'[q[1]] + (i + 1) + ',' + T[q[0]] + T[q[1]] + (i + 1); }).join(',')); },
    /* tam giác vuông tại P[0] và tại S[0]: cgv hai cạnh góc vuông, gk cạnh góc vuông và góc nhọn kề, gn huyền – góc nhọn, hc huyền – cạnh góc vuông */
    bangV: function (k, P, S) { var p = P.split(''), T = S.split(''), c = function (i, j, n) { return p[i] + p[j] + n + ',' + T[i] + T[j] + n; }; return haiVuong(P, S, k === 'cgv' ? c(0, 1, 1) + ',' + c(0, 2, 2) : k === 'gk' ? c(0, 1, 1) : k === 'gn' ? c(1, 2, 1) : c(1, 2, 1) + ',' + c(0, 1, 2), /^g/.test(k) ? P + '=1;' + S + '=1' : ''); },
    can: function (a, day) { return veTG(tgCan(a, 220, 130), 'AB1,AC1', day ? 'BAC=?;ABC=' + (180 - a) / 2 + '°' : 'BAC=' + a + '°;ABC=?'); },
    baCanh: function (c, a, b0) { return veCanh([c, a, b0]); },
    trongTam: function () { return veTT(['M']); },
    xien: function (P, l) { return xien(P, l); },
    /* N[0] ngoài đường thẳng d, N[1] chân đường vuông góc, N[2] và N[3] trên d; sd: ba độ dài ghi trên hình */
    vuongGoc: function (N, x, y, sd) { N = N.split(''); var L = [1, 2, 3].map(function (i) { return N[0] + N[i] + (sd && i > 1 ? '=' + sd[i - 1] + ' cm' : ''); }).join(';'); return V('hh', diem([[N[0], 0, -92, 't.'], [N[1], 0, 0, 'b'], [N[2], x, 0, 'b'], [N[3], y, 0, 'b'], ['X', x - 34, 0, '0'], ['Y', y + 40, 0, '0']]), 'XY:d;' + L, '', N[0] + N[1] + 'Y=r', sd ? '25:-40:' + sd[0] + ' cm:x' : ''); },
    canh: function (s, S) { var T = S.split(''); return V('hh', diem([['A', 38, -84, 't'], ['B', 0, 0, 'bl'], ['C', 112, 0, 'br'], [T[0], 226, -84, 't'], [T[1], 188, 0, 'bl'], [T[2], 300, 0, 'br']]), 'ABC*;' + S + '*;AB=' + s[0] + ' cm;BC=' + s[1] + ' cm;' + T[1] + T[2] + '=?', '', '', '104:-50:' + s[2] + ' cm:x'); },
    /* ba đường cùng loại trong một tam giác: tt trung tuyến, pg phân giác, dt trung trực, dc đường cao */
    dongQuy: function (k) {
      var T = tamGiac(66, 58, 200, 150), O;
      if (k === 'tt') return veTT(['M', 'N', 'P']);
      if (k === 'pg') return veI(T, { l: 'AI;BI;CI', g: 'BAI=1;IAC=1;ABI=2;IBC=2;ACI=3;ICB=3', i: 'b' });
      if (k === 'dc') return veH(T, { h: 'r' });
      O = giao(giua(T.B, T.C), 90, giua(T.A, T.B), Math.atan2(-(T.A[1] - T.B[1]), T.A[0] - T.B[0]) / RAD + 90);
      return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('M', giua(T.B, T.C), 'b'), pt('N', giua(T.A, T.C), 'tr'), pt('P', giua(T.A, T.B), 'tl'), pt('O', O, 'r.')]), 'ABC*;MO;NO;PO', 'BM1,CM1,AN2,CN2,AP3,BP3', 'OMC=r;ONA=r;OPA=r');
    },
    duongCao: function (B, C) { var T = tamGiac(180 - B - C, B, 200, 140); return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', [T.A[0], 0], 'b')]), 'ABC*;AD', '', 'ADC=r;ABC=' + B + '°;BAD=?'); },
    trungTruc: function (r) { var T = tamGiac(64, 56, 200, 150), O = giao(giua(T.B, T.C), 90, giua(T.A, T.B), Math.atan2(-(T.A[1] - T.B[1]), T.A[0] - T.B[0]) / RAD + 90); return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('O', O, 'r.')]), 'ABC*;OA;OB=?;OC-', '', '', Math.round((O[0] + T.A[0]) / 2 + 26) + ':' + Math.round((O[1] + T.A[1]) / 2) + ':' + r + ':x'); },
    phanGiacTG: function (a) { var B = Math.round((180 - a) / 2) + 6, T = tamGiac(a, B, 210, 140), c = kc(T.A, T.B), d = kc(T.A, T.C); return V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', [T.C[0] * c / (c + d), 0], 'b')]), 'ABC*;AD', '', 'BAD=?;DAC=1'); }
  };

  /* ===== 🌱 TOÁN 7, MỨC 1 (HIỂU BÀI): THÊM DẠNG CÂU (24/12/2026) =====
     Trước đây mỗi bài chỉ có 1–3 dạng Mức 1. T7[số bài] = [hàm]; cuối p22.js nối vào REG['t<bài>'].gens và REG['c<chương>'].gens. Tên hàm: a<số bài>_… */
  var T7 = {};
  function ds7(q, D1, S1, e) { return function () { var k = rnd(2, 3); return nhom(q, ['Đúng', 'Sai'], lay(D1, k).map(function (x) { return [x, 0]; }).concat(lay(S1, 5 - k).map(function (x) { return [x, 1]; })), e); }; }
  function doi7(K, n) { var o = []; shuffle(K.slice()).forEach(function (x) { if (o.length < (n || 4) && !o.some(function (y) { return y[0] === x[0] || y[1] === x[1]; })) o.push(x); }); return o; }   /* các cặp để nối, không cặp nào giống cặp nào ở một vế */
  function cd7(s) { return /^[a-z] /.test(s) ? s : cl(s); }   /* viết hoa đầu ý, trừ tên đường thẳng a, b, c */
  function noi7(q, K, e, o) { return function () { var L = doi7(K); return noi(q, L, e || L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.', o); }; }

  /* ---------- Bài 1. Tập hợp các số hữu tỉ ---------- */
  function a1_doi() { var x = pick([rnd(2, 20), r2(rnd(11, 99) / 10), r2(rnd(101, 999) / 100)]) * pick([-1, 1]); return so('Số đối của <b>' + vn(x) + '</b> là số nào?', r2(-x), '', 'Hai số đối nhau cách đều số 0 trên trục số và khác dấu. Số đối của ' + vn(x) + ' là ' + vn(r2(-x)) + '.', '', { dec: true }); }
  function a1_viet() {
    var d = rnd(2, 9), t, n = rnd(2, 12), k = khac0(-9, 9), h = rnd(1, 4); do { t = rnd(1, d - 1); } while (gcd(t, d) !== 1);
    return buoc('Các số sau đều là số hữu tỉ. Viết thành phân số:', ['−' + n + ' = ' + FR('−' + n, b(1)), vn(k / 10) + ' = ' + ot(k, 10), h + ps(t, d) + ' = ' + ot(h * d + t, d)], 'Số nguyên viết được với mẫu số 1. ' + vn(k / 10) + ' có một chữ số sau dấu phẩy nên mẫu số là 10. Hỗn số: ' + h + ' · ' + d + ' + ' + t + ' = ' + (h * d + t) + '.');
  }
  function a1_truc() {
    var d = rnd(2, 5), L = [], n, z = 0; while (L.length < 3 && z++ < 300) { n = rnd(-2 * d + 1, 2 * d - 1); if (gcd(n, d) === 1 && !L.some(function (m) { return Math.abs(m - n) < 2; })) L.push(n); } if (L.length < 3) return a1_truc(); L.sort(function (x, y) { return x - y; });
    var k = rnd(0, 2), T = ['A', 'B', 'C'];
    return chon('Điểm nào trên trục số biểu diễn số ' + ps(L[k], d) + '?', T[k], T.filter(function (x, i) { return i !== k; }), 'Mỗi đoạn đơn vị được chia thành ' + d + ' phần bằng nhau. Từ 0 đi sang ' + (L[k] < 0 ? 'trái' : 'phải') + ' ' + Math.abs(L[k]) + ' phần thì đến điểm ' + T[k] + '.', { l: 'sym', v: V('ts', -2, 2, 1 / d, '-2,-1,0,1,2', T.map(function (x, i) { return x + ':' + r2(L[i] / d); }).join(',')), k: d + L.join() });
  }
  function a1_ss() {
    var t = rnd(0, 2), p, q, d;
    if (t === 0) { p = -rnd(11, 69); do { q = p + khac0(-9, 9); } while (q >= 0); return H.dauSo(vn(p / 10), vn(q / 10), H.dau3(p, q), 'Cả hai số đều âm. Số nào ở xa số 0 hơn thì bé hơn: ' + vn(p / 10) + ' ' + H.dau3(p, q) + ' ' + vn(q / 10) + '.'); }
    if (t === 1) { d = rnd(5, 13); do { p = -rnd(1, 12); q = -rnd(1, 12); } while (p === q || p === -d || q === -d); return H.dauSo(ps(p, d), ps(q, d), H.dau3(p, q), 'Cùng mẫu dương thì so sánh tử số: ' + vn(p) + ' ' + H.dau3(p, q) + ' ' + vn(q) + '.'); }
    p = toigian([3, 4, 5, 7, 8], 1); d = toigian([3, 5, 6, 7, 9], 1); p[0] = -Math.abs(p[0]); d[0] = Math.abs(d[0]); q = rnd(0, 1);
    return H.dauSo(q ? ps(p[0], p[1]) : ps(d[0], d[1]), q ? ps(d[0], d[1]) : ps(p[0], p[1]), q ? '<' : '>', 'Số hữu tỉ âm luôn bé hơn số hữu tỉ dương.');
  }
  function a1_nhom() {
    var A = ['−' + rnd(2, 9), '−0,' + rnd(1, 9), '−' + rnd(1, 4) + '/' + pick([5, 7, 9]), '−' + rnd(1, 9) + ',' + rnd(1, 9), '−1/' + rnd(2, 9)], C = [String(rnd(2, 9)), '0,' + rnd(1, 9), rnd(1, 4) + '/' + pick([5, 7, 9]), '−(−' + rnd(2, 9) + ')', rnd(1, 9) + ',' + rnd(1, 9)], k = rnd(2, 3);
    return nhom('Xếp các số vào đúng nhóm:', ['Số hữu tỉ âm', 'Số hữu tỉ dương'], lay(A, k).map(function (x) { return [x, 0]; }).concat(lay(C, 5 - k).map(function (x) { return [x, 1]; })), 'Số hữu tỉ âm bé hơn 0, số hữu tỉ dương lớn hơn 0. Hai dấu trừ liền nhau thì thành dấu cộng: −(−3) = 3.');
  }
  var a1_ds = ds7('Xếp các ý nói về số hữu tỉ vào đúng nhóm:', ['Số 0 là số hữu tỉ', 'Mọi số nguyên đều là số hữu tỉ', '0,75 là số hữu tỉ', 'Số hữu tỉ âm bé hơn 0', 'Hai số đối nhau cách đều số 0 trên trục số', '−5 viết được thành phân số có mẫu là 1'], ['Số 0 không phải là số hữu tỉ', 'Mọi số hữu tỉ đều là số nguyên', '−2,5 không phải là số hữu tỉ', 'Số đối của −3 là −3', 'Trên trục số, −2 nằm bên phải −1', 'Số hữu tỉ nào cũng là số dương'], 'Số hữu tỉ là số viết được dưới dạng phân số a/b với a, b là số nguyên và b khác 0. Số nguyên, số 0, số thập phân như 0,75 hay −2,5 đều viết được như vậy.');
  T7[1] = [a1_doi, a1_viet, a1_truc, a1_ss, a1_nhom, a1_ds];

  /* ---------- Bài 2. Cộng, trừ, nhân, chia số hữu tỉ ---------- */
  function a2_cung() {
    var d = rnd(5, 13), t = pick(['+', '−']), p, q, r; do { p = khac0(-9, 9); q = rnd(1, 9); r = t === '+' ? p + q : p - q; } while (!r || p % d === 0 || q % d === 0);
    return buoc('Tính, giữ nguyên mẫu số:', [ps(p, d) + ' ' + t + ' ' + ps(q, d) + ' = ' + FR(vn(p) + ' ' + t + ' ' + q, d) + ' = ' + ot(r, d)], 'Hai phân số cùng mẫu thì cộng hoặc trừ hai tử số, giữ nguyên mẫu số: ' + vn(p) + ' ' + t + ' ' + q + ' = ' + vn(r) + '.');
  }
  function a2_qd() {
    var P = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5], [4, 6], [2, 7], [6, 9], [3, 8], [4, 10]]), M = lcm(P[0], P[1]), t = pick(['+', '−']), a, c, u, v, r;
    do { a = rnd(1, P[0] - 1) * pick([1, -1]); c = rnd(1, P[1] - 1); u = a * M / P[0]; v = c * M / P[1]; r = t === '+' ? u + v : u - v; } while (gcd(a, P[0]) !== 1 || gcd(c, P[1]) !== 1 || !r);
    return buoc('Quy đồng mẫu số rồi tính:', [ps(a, P[0]) + ' ' + t + ' ' + ps(c, P[1]) + ' = ' + ot(u, M) + ' ' + t + ' ' + ot(v, M) + ' = ' + ot(r, M)], 'Mẫu số chung là ' + M + '. Hai tử số mới là ' + vn(u) + ' và ' + vn(v) + ', kết quả có tử là ' + vn(u) + ' ' + t + ' ' + vn(v) + ' = ' + vn(r) + '.');
  }
  function a2_nhan() {
    var x, y; do { x = toigian([3, 4, 5, 7, 8], 1.5); y = toigian([3, 5, 7, 8, 9], 1.5); } while (Math.abs(gcd(x[0] * y[0], x[1] * y[1])) !== 1);
    return buoc('Nhân hai phân số:', [ps(x[0], x[1]) + ' · ' + ng(y[0], y[1]) + ' = ' + op(x[0] * y[0], x[1] * y[1])], 'Tử nhân với tử, mẫu nhân với mẫu: ' + vn(x[0]) + ' · ' + (y[0] < 0 ? '(' + vn(y[0]) + ')' : y[0]) + ' = ' + vn(x[0] * y[0]) + '; ' + x[1] + ' · ' + y[1] + ' = ' + x[1] * y[1] + '. Hai số ' + (x[0] * y[0] > 0 ? 'cùng dấu thì tích dương.' : 'khác dấu thì tích âm.'));
  }
  function a2_chia() {
    var x, y; do { x = toigian([3, 4, 5, 7], 1.5); y = toigian([3, 5, 7, 8, 9], 1); y[0] = Math.abs(y[0]); } while (y[0] < 2 || Math.abs(gcd(x[0] * y[1], x[1] * y[0])) !== 1);
    return buoc('Chia hai phân số:', [ps(x[0], x[1]) + ' : ' + ps(y[0], y[1]) + ' = ' + ps(x[0], x[1]) + ' · ' + op(y[1], y[0]) + ' = ' + op(x[0] * y[1], x[1] * y[0])], 'Chia cho một phân số là nhân với phân số đảo ngược của nó: đổi ' + ps(y[0], y[1]) + ' thành ' + ps(y[1], y[0]) + ' rồi nhân tử với tử, mẫu với mẫu.');
  }
  function a2_tp() {
    var c = pick([2, 3, 4, 5, 10, -2, -3, -4, -5, -10]), q = khac0(-29, 29) / 10, t = rnd(0, 1), a = r2(q * c); if (Number.isInteger(q)) return a2_tp();
    return t ? so('Tính: <b>' + vn(q) + ' · ' + (c < 0 ? '(' + vn(c) + ')' : c) + ' = ?</b>', a, '', 'Nhân như số tự nhiên rồi đặt dấu phẩy, sau đó xét dấu: hai số ' + (q * c > 0 ? 'cùng dấu nên tích dương' : 'khác dấu nên tích âm') + '. Kết quả: ' + vn(a) + '.', '', { dec: true }) : so('Tính: <b>' + vn(a) + ' : ' + (c < 0 ? '(' + vn(c) + ')' : c) + ' = ?</b>', r2(q), '', 'Thử lại bằng phép nhân: ' + vn(q) + ' · ' + (c < 0 ? '(' + vn(c) + ')' : c) + ' = ' + vn(a) + '. Hai số ' + (a * c > 0 ? 'cùng dấu thì thương dương.' : 'khác dấu thì thương âm.'), '', { dec: true });
  }
  var a2_noi = noi7('Nối mỗi phép tính với kết quả:', [['−1/2 + 1/2', '0'], ['(−3) · 2/3', '−2'], ['1/2 : 1/4', '2'], ['−0,5 − 0,5', '−1'], ['3/5 · 5/3', '1'], ['−1,2 · (−5)', '6'], ['2/3 + 7/3', '3'], ['−4 : 0,8', '−5'], ['1/4 + 1/4', '1/2'], ['−3/4 · 4', '−3'], ['−2,5 · (−2)', '5'], ['1/3 − 2/3', '−1/3'], ['−8 : (−2)', '4'], ['0 · (−7,9)', '0'], ['−3,6 + (−0,4)', '−4']]);
  var a2_ds = ds7('Xếp các ý nói về phép tính với số hữu tỉ vào đúng nhóm:', ['Tích của hai số âm là số dương', 'Hai phân số khác mẫu thì quy đồng rồi mới cộng', 'Số nào nhân với 1 cũng bằng chính nó', 'Tổng của hai số đối nhau bằng 0', 'Phép cộng số hữu tỉ có tính chất giao hoán', 'Trừ một số là cộng với số đối của nó'], ['Tích của hai số âm là số âm', 'Cộng hai phân số thì cộng tử với tử, mẫu với mẫu', 'Số nào nhân với 0 cũng bằng chính nó', 'Phép trừ số hữu tỉ có tính chất giao hoán', 'Chia cho 1/2 là lấy số đó chia cho 2', 'Tổng của hai số âm là số dương'], 'Hai số cùng dấu thì tích và thương dương, khác dấu thì âm. Muốn cộng phân số khác mẫu phải quy đồng. Chia cho 1/2 là nhân với 2.');
  T7[2] = [a2_cung, a2_qd, a2_nhan, a2_chia, a2_tp, a2_noi, a2_ds];

  /* ---------- Bài 3. Lũy thừa với số mũ tự nhiên của một số hữu tỉ ---------- */
  function coSo() { return pick(['2', '3', '5', '7', '0,4', '1,5', '(−2)', '(−3)', '(−0,5)', '(' + ps(1, 2) + ')', '(' + ps(2, 3) + ')', '(' + ps(-3, 4) + ')']); }
  function a3_viet() { var x = coSo(), y, m = rnd(3, 6), n = rnd(2, 5); do { y = coSo(); } while (y === x); return buoch('Viết gọn thành lũy thừa:', [Array(m).fill(x).join(' · ') + ' = ' + mu(x, b(m)), Array(n).fill(y).join(' · ') + ' = ' + mu(y, b(n))], 'Số mũ cho biết có bao nhiêu thừa số bằng nhau: dòng đầu có ' + m + ' thừa số, dòng sau có ' + n + ' thừa số.'); }
  function a3_cung() {
    var x = coSo(), y = coSo(), z = coSo(), m = rnd(2, 6), n = rnd(2, 5), p = rnd(6, 10), q = rnd(2, 5), r = rnd(2, 4), s = rnd(2, 5);
    return buoch('Viết dưới dạng một lũy thừa:', [mu(x, m) + ' · ' + mu(x, n) + ' = ' + mu(x, b(m + n)), mu(y, p) + ' : ' + mu(y, q) + ' = ' + mu(y, b(p - q)), '(' + mu(z, r) + ')<sup>' + s + '</sup> = ' + mu(z, b(r * s))], 'Nhân hai lũy thừa cùng cơ số thì cộng số mũ: ' + m + ' + ' + n + ' = ' + (m + n) + '. Chia thì trừ số mũ: ' + p + ' − ' + q + ' = ' + (p - q) + '. Lũy thừa của lũy thừa thì nhân số mũ: ' + r + ' · ' + s + ' = ' + r * s + '.');
  }
  function a3_tich() {
    var a = rnd(2, 9), c = rnd(2, 9), n = rnd(2, 7), p = rnd(2, 7), q = pick([3, 5, 7, 9]), m = rnd(2, 6); if (a === c || gcd(p, q) !== 1) return a3_tich();
    return buoch('Điền số mũ:', ['(' + a + ' · ' + c + ')<sup>' + n + '</sup> = ' + mu(a, b(n)) + ' · ' + mu(c, b(n)), '(' + ps(p, q) + ')<sup>' + m + '</sup> = ' + FR(mu(p, b(m)), mu(q, b(m)))], 'Lũy thừa của một tích bằng tích các lũy thừa, lũy thừa của một thương bằng thương các lũy thừa. Số mũ giữ nguyên cho từng số.');
  }
  function a3_tinh() {
    var K = pick([['(−1)<sup>' + 2 * rnd(3, 50) + '</sup>', 1, '(−1) có số mũ chẵn thì bằng 1.'], ['(−1)<sup>' + (2 * rnd(3, 50) + 1) + '</sup>', -1, '(−1) có số mũ lẻ thì bằng −1.'], (function () { var x = khac0(-20, 20); return [sgn(x) + '<sup>0</sup>', 1, 'Số nào khác 0 có số mũ 0 cũng bằng 1.']; })(), (function () { var x = khac0(-9, 9) / 10; return ['(' + vn(x) + ')<sup>2</sup>', r2(x * x), '(' + vn(x) + ') · (' + vn(x) + ') = ' + vn(r2(x * x)) + '.']; })(), (function () { var n = rnd(2, 6); return ['10<sup>' + n + '</sup>', Math.pow(10, n), '10 có số mũ ' + n + ' thì viết chữ số 1 rồi thêm ' + n + ' chữ số 0: ' + vn(Math.pow(10, n)) + '.']; })(), (function () { var x = khac0(-12, 12); return [sgn(x) + '<sup>2</sup>', x * x, sgn(x) + ' · ' + sgn(x) + ' = ' + x * x + '. Bình phương của số âm cũng là số dương.']; })()]);
    return so('Tính: <b>' + K[0] + ' = ?</b>', K[1], '', K[2], '', { dec: true });
  }
  var a3_noi = noi7('Nối mỗi lũy thừa với giá trị của nó:', [['2³', '8'], ['2⁴', '16'], ['2⁵', '32'], ['3²', '9'], ['3³', '27'], ['3⁴', '81'], ['5²', '25'], ['5³', '125'], ['(−2)³', '−8'], ['(−1)⁹', '−1'], ['7⁰', '1'], ['(−3)³', '−27'], ['10³', '1 000'], ['0,1²', '0,01'], ['(−4)²', '16'], ['(−2)⁵', '−32'], ['0,5²', '0,25'], ['6²', '36'], ['2⁶', '64']]);
  var a3_ds = ds7('Xếp các ý nói về lũy thừa vào đúng nhóm:', ['7⁰ = 1', '(−2)⁴ là số dương', '(−5)³ là số âm', '2³ = 2 · 2 · 2', 'Nhân hai lũy thừa cùng cơ số thì cộng các số mũ', 'Chia hai lũy thừa cùng cơ số thì trừ các số mũ', '(3²)⁴ = 3⁸'], ['2³ = 2 · 3', '(−3)² = −9', 'Nhân hai lũy thừa cùng cơ số thì nhân các số mũ', '5⁰ = 0', '(2³)² = 2⁵', '(−1)⁵ = 1', '3⁴ · 3² = 9⁶'], 'aⁿ là tích của n thừa số a. Số âm mũ chẵn thì dương, mũ lẻ thì âm. Nhân thì cộng số mũ, chia thì trừ số mũ, lũy thừa của lũy thừa thì nhân số mũ.');
  T7[3] = [a3_viet, a3_cung, a3_tich, a3_tinh, a3_noi, a3_ds];

  /* ---------- Bài 4. Thứ tự thực hiện các phép tính. Quy tắc chuyển vế ---------- */
  function a4_truoc() {
    var a = rnd(12, 40), c = rnd(2, 9), d = rnd(3, 9), g = rnd(2, 9), t = rnd(0, 3); if (d === g || c === d) return a4_truoc();
    var K = [[a + ' − ' + c + ' · ' + d + ' + ' + g, c + ' · ' + d, [a + ' − ' + c, d + ' + ' + g], 'Không có ngoặc và lũy thừa thì nhân chia trước, cộng trừ sau.'], [a + ' + ' + c + ' · ' + d + '²', d + '²', [a + ' + ' + c, c + ' · ' + d], 'Lũy thừa làm trước, rồi nhân chia, sau cùng cộng trừ.'], ['(' + a + ' − ' + c + ') · ' + d + ' + ' + g, a + ' − ' + c, [c + ' · ' + d, d + ' + ' + g], 'Có ngoặc thì tính trong ngoặc trước.'], [a + ' − ' + c + ' + ' + d + ' − ' + g, a + ' − ' + c, [c + ' + ' + d, d + ' − ' + g], 'Chỉ có cộng và trừ thì tính lần lượt từ trái sang phải.']][t];
    return chon('Trong biểu thức <b>' + K[0] + '</b>, thực hiện phép tính nào trước?', K[1], K[2], K[3]);
  }
  function a4_buoc() { var a = rnd(-9, 20), c = rnd(2, 5), d = rnd(2, 4), k = pick([1, -1]); return buoc('Tính từng bước:', [vn(a) + (k > 0 ? ' + ' : ' − ') + c + ' · ' + d + '² = ' + vn(a) + (k > 0 ? ' + ' : ' − ') + c + ' · ' + b(d * d), '= ' + vn(a) + (k > 0 ? ' + ' : ' − ') + b(c * d * d), '= ' + b(a + k * c * d * d)], 'Lũy thừa trước: ' + d + '² = ' + d * d + '. Rồi nhân: ' + c + ' · ' + d * d + ' = ' + c * d * d + '. Sau cùng ' + (k > 0 ? 'cộng' : 'trừ') + ': ' + vn(a + k * c * d * d) + '.'); }
  function a4_cv() {
    var a = rnd(2, 19), c = rnd(-15, 20), t = rnd(0, 1); if (!c) return a4_cv();
    return buoc('Tìm x bằng cách chuyển vế: <b>x ' + (t ? '−' : '+') + ' ' + a + ' = ' + vn(c) + '</b>', ['x = ' + vn(c) + ' {' + (t ? '+' : '−') + '} ' + a, 'x = ' + b(t ? c + a : c - a)], 'Chuyển ' + (t ? '−' : '+') + a + ' sang vế kia thì đổi dấu thành ' + (t ? '+' : '−') + a + '. Vậy x = ' + vn(t ? c + a : c - a) + '.', { dau: '+−' });
  }
  function a4_ngoac() {
    var L = lay([['a − (b + c) = a − b {−} c', 'a − (b + c) = a − b − c'], ['a − (b − c) = a − b {+} c', 'a − (b − c) = a − b + c'], ['a + (b − c) = a + b {−} c', 'a + (b − c) = a + b − c'], ['a − (−b + c) = a {+} b {−} c', 'a − (−b + c) = a + b − c'], ['x − (y − 3) = x − y {+} 3', 'x − (y − 3) = x − y + 3'], ['x + (−y + 5) = x {−} y {+} 5', 'x + (−y + 5) = x − y + 5'], ['7 − (x + 2) = 7 − x {−} 2', '7 − (x + 2) = 7 − x − 2'], ['−(m − n) = −m {+} n', '−(m − n) = −m + n']], 3);
    return buoc('Bỏ dấu ngoặc, điền dấu + hoặc −:', L.map(function (x) { return x[0]; }), 'Trước ngoặc là dấu + thì giữ nguyên dấu các số hạng, là dấu − thì đổi dấu tất cả các số hạng. ' + L.map(function (x) { return x[1]; }).join('; ') + '.', { dau: '+−', am: 0 });
  }
  function a4_noi() { var a = rnd(2, 9), c = rnd(2, 9), d = rnd(2, 6), g = rnd(2, 6), L = doi7([['x + ' + a + ' = ' + c, 'x = ' + vn(c - a)], ['x − ' + a + ' = ' + c, 'x = ' + vn(c + a)], [d + 'x = ' + d * g, 'x = ' + g], ['x : ' + d + ' = ' + g, 'x = ' + d * g], ['x + ' + d + ' = −' + c, 'x = ' + vn(-c - d)], ['−x = ' + g, 'x = −' + g]]); return noi('Nối mỗi đẳng thức với giá trị của x:', L, L.map(function (x) { return x[0] + ' thì ' + x[1]; }).join('; ') + '.'); }
  var a4_ds = ds7('Xếp các ý nói về thứ tự tính và chuyển vế vào đúng nhóm:', ['Có ngoặc thì tính trong ngoặc trước', 'Nhân chia làm trước, cộng trừ làm sau', 'Chỉ có cộng và trừ thì tính từ trái sang phải', 'Chuyển một số hạng sang vế kia thì đổi dấu số hạng đó', 'x + 3 = 7 thì x = 7 − 3', 'Lũy thừa làm trước nhân và chia'], ['10 − 4 + 3 = 10 − 7', '2 + 3 · 4 = 5 · 4', 'Chuyển vế thì giữ nguyên dấu', 'x − 5 = 2 thì x = 2 − 5', '3 · 2² = 6²', 'Cộng luôn làm trước nhân'], 'Thứ tự: ngoặc, lũy thừa, nhân và chia, cộng và trừ. Chuyển vế thì đổi dấu: x − 5 = 2 thì x = 2 + 5.');
  T7[4] = [a4_truoc, a4_buoc, a4_cv, a4_ngoac, a4_noi, a4_ds];

  /* ---------- Bài 5. Làm quen với số thập phân vô hạn tuần hoàn ---------- */
  function soTH() { var k = rnd(1, 2), c = k === 1 ? String(rnd(1, 8)) : String(pick([12, 13, 15, 18, 21, 23, 24, 27, 36, 45, 54, 63, 72, 81, 38, 47])), t = pick(['', '', String(rnd(1, 9))]), n = rnd(0, 9); if (t && t === c.charAt(c.length - 1)) return soTH(); return { gon: n + ',' + t + '(' + c + ')', dai: n + ',' + t + (k === 1 ? c + c + c : c + c) + '…', ck: +c }; }
  function a5_loai() {
    var A = [soTH(), soTH(), soTH()], C = ['0,' + pick([25, 35, 45, 75, 85]), rnd(1, 9) + ',' + rnd(1, 9), '−' + rnd(1, 9) + ',' + pick([125, 375, 625, 875]), '0,0' + rnd(1, 9), rnd(1, 9) + ',' + rnd(11, 98)], k = rnd(2, 3);
    return nhom('Xếp các số vào đúng nhóm:', ['Số thập phân hữu hạn', 'Vô hạn tuần hoàn'], lay(C, 5 - k).map(function (x) { return [x, 0]; }).concat(A.slice(0, k).map(function (x, i) { return [i % 2 ? x.dai : x.gon, 1]; })), 'Số thập phân hữu hạn có phần thập phân kết thúc. Số vô hạn tuần hoàn có một nhóm chữ số lặp lại mãi, viết gọn bằng cách đặt nhóm ấy trong ngoặc.');
  }
  function a5_ck() { var x = soTH(), t = rnd(0, 1); return sod('Số thập phân vô hạn tuần hoàn <b>' + (t ? x.dai : x.gon) + '</b> có chu kì là số nào?', x.ck, '', 'Chu kì là nhóm chữ số lặp lại mãi: ' + x.dai.replace('…', '') + '… = ' + x.gon + ' nên chu kì là ' + x.ck + '.'); }
  function a5_gon() { var K = [], z = 0; while (K.length < 8 && z++ < 60) { var x = soTH(); K.push([x.dai, x.gon]); } var L = doi7(K); return noi('Nối hai cách viết của cùng một số:', L, 'Nhóm chữ số lặp lại đặt trong dấu ngoặc: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a5_ps() { var L = doi7([['1/4', '0,25'], ['3/8', '0,375'], ['1/3', '0,(3)'], ['5/6', '0,8(3)'], ['7/20', '0,35'], ['2/9', '0,(2)'], ['4/25', '0,16'], ['1/8', '0,125'], ['2/3', '0,(6)'], ['1/6', '0,1(6)'], ['3/5', '0,6'], ['5/11', '0,(45)'], ['3/11', '0,(27)'], ['7/9', '0,(7)'], ['9/20', '0,45']]); return noi('Nối mỗi phân số với số thập phân bằng nó:', L, 'Lấy tử số chia cho mẫu số: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a5_cx() {
    var K = pick([['0,5', 'hàng đơn vị'], ['0,05', 'hàng phần mười'], ['0,005', 'hàng phần trăm'], ['5', 'hàng chục'], ['50', 'hàng trăm']]);
    if (rnd(0, 1)) return chon('Làm tròn một số <b>đến ' + K[1] + '</b> thì độ chính xác là bao nhiêu?', K[0], lay(['0,5', '0,05', '0,005', '5', '50'].filter(function (x) { return x !== K[0]; }), 3), 'Độ chính xác bằng một nửa đơn vị của hàng làm tròn. Một nửa đơn vị của ' + K[1] + ' là ' + K[0] + '.');
    return chon('Muốn làm tròn một số với <b>độ chính xác ' + K[0] + '</b> thì làm tròn đến hàng nào?', K[1], lay(['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm', 'hàng chục', 'hàng trăm'].filter(function (x) { return x !== K[1]; }), 3), 'Độ chính xác bằng một nửa đơn vị của hàng làm tròn: ' + K[0] + ' là một nửa đơn vị của ' + K[1] + '.');
  }
  function a5_tron() {
    var n = rnd(1001, 9999), k = rnd(0, 2), H1 = [['0,5', 1000, 'hàng đơn vị'], ['0,05', 100, 'hàng phần mười'], ['0,005', 10, 'hàng phần trăm']][k], r = Math.round(n / H1[1]) * H1[1] / 1000; if (n % 1000 === 0 || n % H1[1] === 0) return a5_tron();
    return buoch('Làm tròn số ' + vn(n / 1000) + ' với độ chính xác ' + H1[0] + ':', ['Làm tròn đến ' + H1[2] + ': ' + vn(n / 1000) + ' ≈ ' + b(r2(r))], 'Độ chính xác ' + H1[0] + ' ứng với ' + H1[2] + '. Chữ số ngay sau hàng làm tròn từ 5 trở lên thì cộng thêm 1. Kết quả: ' + vn(r2(r)) + '.', { comma: 1 });
  }
  var a5_ds = ds7('Xếp các ý nói về số thập phân vào đúng nhóm:', ['0,(3) = 0,333…', 'Số thập phân hữu hạn là số hữu tỉ', 'Số thập phân vô hạn tuần hoàn là số hữu tỉ', '0,1(6) có chu kì là 6', '5/4 viết được thành số thập phân hữu hạn', '0,(12) = 0,121212…'], ['0,(3) = 0,3', '1/3 viết được thành số thập phân hữu hạn', 'Chu kì của 0,1(6) là 16', '0,(25) = 0,25', '2,5 là số thập phân vô hạn tuần hoàn', 'Số thập phân vô hạn tuần hoàn không phải là số hữu tỉ'], 'Chữ số trong ngoặc lặp lại mãi nên 0,(3) khác 0,3. Cả số thập phân hữu hạn và số thập phân vô hạn tuần hoàn đều là số hữu tỉ.');
  T7[5] = [a5_loai, a5_ck, a5_gon, a5_ps, a5_cx, a5_tron, a5_ds];

  /* ---------- Bài 6. Số vô tỉ. Căn bậc hai số học ---------- */
  function a6_vi() { var a = pick([rnd(2, 20), rnd(2, 15), rnd(1, 9) / 10, rnd(11, 19) / 10]), s = r2(a * a); return buoch('Tính căn bậc hai số học của ' + vn(s) + ':', ['Số dương có bình phương bằng ' + vn(s) + ' là ' + b(a), 'Vậy ' + can(vn(s)) + ' = ' + b(a)], 'Tìm số dương nhân với chính nó bằng ' + vn(s) + ': ' + vn(a) + ' · ' + vn(a) + ' = ' + vn(s) + ' nên √' + vn(s) + ' = ' + vn(a) + '.', { comma: 1 }); }
  function a6_noi() { var K = lay([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 20], 3).map(function (a) { return [can(a * a), String(a)]; }).concat(lay([[can('0,25'), '0,5'], [can('0,01'), '0,1'], [can('0,49'), '0,7'], [can('1,44'), '1,2'], [can('0,09'), '0,3'], [can('0,64'), '0,8'], [can(0), '0']], 1)); return noi('Nối mỗi căn bậc hai số học với giá trị của nó:', K, 'Tìm số không âm có bình phương bằng số dưới dấu căn. Ví dụ: 7² = 49 nên √49 = 7.', { html: true }); }
  function a6_loai() {
    var A = lay([4, 9, 16, 25, 36, 49, 64, 81, 100], 1).map(function (x) { return [can(x), 0]; }).concat(lay(['−3', '0,5', '2,(3)', '−' + FR(1, 4), '7,25', '0'], 1).map(function (x) { return [x, 0]; })), C = lay([2, 3, 5, 6, 7, 8, 10, 11, 13, 14, 15], 2).map(function (x) { return [can(x), 1]; }), P = rnd(0, 1) ? [['π', 1]] : [[pick([FR(5, 7), '−1,2', '12']), 0]];
    return nhom('Xếp các số vào đúng nhóm:', ['Số hữu tỉ', 'Số vô tỉ'], A.concat(C, P), 'Căn bậc hai của số chính phương (4, 9, 16, 25…) là số tự nhiên nên là số hữu tỉ. √2, √3, √5, π… là số thập phân vô hạn không tuần hoàn nên là số vô tỉ.', { itemHtml: true });
  }
  function a6_canh() { var K = pick([['Mảnh vườn', 'm', 5], ['Tấm bìa', 'cm', 5], ['Sân chơi', 'm', 8], ['Viên gạch', 'cm', 15], ['Tấm thảm', 'dm', 6]]), a = rnd(K[2], 25); return sod(K[0] + ' hình vuông có diện tích ' + vn(a * a) + ' ' + K[1] + '². Cạnh dài bao nhiêu?', a, K[1], 'Cạnh hình vuông là căn bậc hai số học của diện tích: √' + vn(a * a) + ' = ' + a + ' vì ' + a + '² = ' + vn(a * a) + '.'); }
  function a6_ss() { var t = rnd(0, 1), p, q, c; if (t) { do { p = rnd(2, 60); q = rnd(2, 60); } while (p === q); return H.dauSo(can(p), can(q), H.dau3(p, q), 'Số dưới dấu căn lớn hơn thì căn lớn hơn: ' + p + ' ' + H.dau3(p, q) + ' ' + q + '.'); } c = rnd(2, 10); q = c * c; do { p = q + rnd(-3, 3); } while (p < 1); return H.dauSo(can(p), c, H.dau3(p, q), 'Viết ' + c + ' = √' + q + ' rồi so sánh: ' + p + ' ' + H.dau3(p, q) + ' ' + q + '.'); }
  var a6_ds = ds7('Xếp các ý nói về căn bậc hai số học và số vô tỉ vào đúng nhóm:', ['√0 = 0', '√25 = 5', '√2 là số vô tỉ', '√9 là số hữu tỉ', 'Số âm không có căn bậc hai số học', 'Số vô tỉ là số thập phân vô hạn không tuần hoàn'], ['√16 = −4', '√36 = 18', '√4 là số vô tỉ', 'Căn bậc hai số học của 9 là 81', '√(−9) = −3', 'Mọi căn bậc hai đều là số vô tỉ'], 'Căn bậc hai số học của a (a không âm) là số không âm có bình phương bằng a. Vì vậy √16 = 4 chứ không phải −4, và số âm không có căn bậc hai số học.');
  T7[6] = [a6_vi, a6_noi, a6_loai, a6_canh, a6_ss, a6_ds];

  /* ---------- Bài 7. Tập hợp các số thực ---------- */
  function a7_noi() { var a = rnd(2, 9), c = rnd(2, 9), d = rnd(11, 99) / 10, L = doi7([['|−' + a + '|', String(a)], ['−|' + c + '|', '−' + c], ['|' + vn(d) + '|', vn(d)], ['|0|', '0'], ['|−1/' + (a + 1) + '|', '1/' + (a + 1)], ['|−' + a + '| + 1', String(a + 1)], ['−|−' + vn(d) + '|', vn(-d)]]); return noi('Nối mỗi biểu thức với giá trị của nó:', L, 'Giá trị tuyệt đối là khoảng cách đến số 0 nên không bao giờ âm. Dấu trừ đứng ngoài thì giữ lại: −|5| = −5. ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a7_kc() { var a = khac0(-5, 5), t = pick(['A', 'B', 'M', 'N']); return sod('Trên trục số, điểm ' + t + ' cách gốc 0 bao nhiêu đơn vị?', Math.abs(a), 'đơn vị', 'Điểm ' + t + ' biểu diễn số ' + vn(a) + '. Khoảng cách đến 0 là |' + vn(a) + '| = ' + Math.abs(a) + '.', V('ts', -5, 5, 1, '*', t + ':' + a), { key: 'a7kc' + a + t }); }
  function a7_ss() {
    var K = pick([['−1,(3)', '−1,3', '<', '1,(3) = 1,333… lớn hơn 1,3 nên khi thêm dấu trừ thì −1,(3) bé hơn −1,3.'], ['π', '3,14', '>', 'π = 3,14159… lớn hơn 3,14.'], ['0,(6)', '0,67', '<', '0,(6) = 0,666… bé hơn 0,67.'], [can(5), '2,3', '<', '√5 = 2,236… bé hơn 2,3.'], [can(2), '1,4', '>', '√2 = 1,414… lớn hơn 1,4.'], [can(3), '1,8', '<', '√3 = 1,732… bé hơn 1,8.'], ['−' + can(2), '−1,4', '<', '√2 = 1,414… lớn hơn 1,4, thêm dấu trừ thì thứ tự đổi ngược lại.'], ['0,(3)', ps(1, 3), '=', '1 : 3 = 0,333… = 0,(3).'], [can(16), '4', '=', '4² = 16 nên √16 = 4.'], ['2,(4)', '2,45', '<', '2,(4) = 2,444… bé hơn 2,45.'], ['0,12', '0,(12)', '<', '0,(12) = 0,1212… lớn hơn 0,12.'], ['−' + can(9), '−3', '=', '√9 = 3 nên −√9 = −3.'], [can(10), '3', '>', '√10 lớn hơn √9 = 3.'], ['−5', can(5), '<', 'Số âm luôn bé hơn số dương.'], ['1,(5)', '1,6', '<', '1,(5) = 1,555… bé hơn 1,6.'], [can(7), '2,6', '>', '√7 = 2,645… lớn hơn 2,6.']]);
    return H.dauSo(K[0], K[1], K[2], K[3]);
  }
  function a7_x() { var a = pick([rnd(2, 15), rnd(11, 99) / 10]), c = rnd(2, 12); return buoch('Tìm số thực x:', ['|x| = ' + vn(a) + ' thì x = ' + b(a) + ' hoặc x = −' + b(a), '|x| = 0 thì x = ' + b(0), '|x − ' + c + '| = 0 thì x = ' + b(c)], 'Có hai số cách 0 một khoảng ' + vn(a) + ' là ' + vn(a) + ' và −' + vn(a) + '. Chỉ có số 0 cách 0 một khoảng bằng 0, nên x − ' + c + ' = 0.', { comma: 1 }); }
  var a7_ds = ds7('Xếp các ý nói về số thực vào đúng nhóm:', ['Mọi số hữu tỉ đều là số thực', '√3 là số thực', 'π là số vô tỉ', '|−7| = 7', 'Hai số đối nhau có giá trị tuyệt đối bằng nhau', 'Mỗi số thực được biểu diễn bởi một điểm trên trục số'], ['Mọi số thực đều là số vô tỉ', '−5 không phải là số thực', '|−7| = −7', 'Giá trị tuyệt đối của một số có thể là số âm', '√3 vừa là số hữu tỉ vừa là số vô tỉ', 'Số 0 không phải là số thực'], 'Số thực gồm tất cả các số hữu tỉ và số vô tỉ. Giá trị tuyệt đối là khoảng cách nên không bao giờ âm.');
  T7[7] = [a7_noi, a7_kc, a7_ss, a7_x, a7_ds];

  /* ---------- Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc ---------- */
  function a8_kebu() { var a = rnd(25, 155); if (a === 90) return a8_kebu(); return sod('Hai góc xOy và yOz kề bù, biết góc xOy = ' + a + '°. Tính góc yOz.', 180 - a, '°', 'Hai góc kề bù có tổng bằng 180° nên góc yOz = 180° − ' + a + '° = ' + (180 - a) + '°.', V('goc', 'O', 'x:0,y:' + a + ',z:180', 'xy=' + a + '°,yz=?'), { key: 'a8kb' + a }); }
  function a8_pg() { var c = rnd(12, 80), t = rnd(0, 1); return sod('Tia Oz là tia phân giác của góc xOy. Biết góc ' + (t ? 'xOz = ' + c : 'xOy = ' + 2 * c) + '°. Tính góc ' + (t ? 'xOy' : 'xOz') + '.', t ? 2 * c : c, '°', 'Tia phân giác chia góc xOy thành hai góc bằng nhau. ' + (t ? 'Góc xOy = 2 · ' + c + '° = ' + 2 * c + '°.' : 'Góc xOz = ' + 2 * c + '° : 2 = ' + c + '°.'), V('goc', 'O', 'x:0,z:' + c + ',y:' + 2 * c, 'xz=.,zy=.'), { key: 'a8pg' + t + c }); }
  /* hai đường thẳng cắt nhau tại O, bốn góc đánh số 1 đến 4 */
  function bonGoc(a) { var P = [0, 180, a, a + 180].map(function (g, i) { var q = huong([0, 0], g, 100); return ['ABCD'[i], q[0], q[1], '0']; }), N = [a / 2, (a + 180) / 2, a / 2 + 180, (a + 180) / 2 + 180].map(function (g, i) { var h = i % 2 ? 180 - a : a, q = huong([0, 0], g, h < 60 ? 46 : 32); return Math.round(q[0]) + ':' + Math.round(q[1]) + ':' + (i + 1); }); return V('hh', diem(P), 'AB;CD', '', '', N.join(';')); }
  function a8_cap() {
    var D1 = lay(['Ô₁ và Ô₃', 'Ô₂ và Ô₄'], rnd(1, 2)), S1 = lay(['Ô₁ và Ô₂', 'Ô₂ và Ô₃', 'Ô₃ và Ô₄', 'Ô₄ và Ô₁'], 3), a = pick([rnd(50, 75), rnd(105, 130)]);
    return nhom('Hai đường thẳng cắt nhau tại O tạo thành bốn góc. Xếp các cặp góc vào đúng nhóm:', ['Đối đỉnh', 'Kề bù'], D1.map(function (x) { return [x, 0]; }).concat(S1.map(function (x) { return [x, 1]; })), 'Hai góc đối đỉnh nằm đối diện nhau qua O: Ô₁ và Ô₃, Ô₂ và Ô₄. Hai góc nằm cạnh nhau, hai cạnh ngoài làm thành một đường thẳng thì kề bù.', { visual: bonGoc(a), key: 'a8cap' + a + D1.length + S1.join() });
  }
  function a8_tinh() {
    var a = pick([rnd(35, 80), rnd(100, 145)]), i = rnd(0, 3), k = rnd(1, 3), j = (i + k) % 4, x = i % 2 ? 180 - a : a, y = j % 2 ? 180 - a : a, T = ['Ô₁', 'Ô₂', 'Ô₃', 'Ô₄'];
    return sod('Hai đường thẳng cắt nhau tại O. Biết <b>' + T[i] + ' = ' + x + '°</b>. Tính <b>' + T[j] + '</b>.', y, '°', k === 2 ? T[i] + ' và ' + T[j] + ' đối đỉnh nên bằng nhau: ' + T[j] + ' = ' + x + '°.' : T[i] + ' và ' + T[j] + ' kề bù nên ' + T[j] + ' = 180° − ' + x + '° = ' + y + '°.', bonGoc(a), { key: 'a8t' + a + i + j });
  }
  function a8_noi() { var L = [], x; while (L.length < 4) { x = rnd(4, 32) * 5; if (x !== 90 && !L.some(function (y) { return +y[0].slice(0, -1) === x || +y[0].slice(0, -1) === 180 - x; })) L.push([x + '°', 180 - x + '°']); } return noi('Nối mỗi góc với góc <b>kề bù</b> của nó:', L, 'Hai góc kề bù có tổng bằng 180°: ' + L.map(function (y) { return y[0] + ' + ' + y[1] + ' = 180°'; }).join('; ') + '.'); }
  var a8_ds = ds7('Xếp các ý nói về góc vào đúng nhóm:', ['Hai góc đối đỉnh thì bằng nhau', 'Hai góc kề bù có tổng bằng 180°', 'Tia phân giác chia góc thành hai góc bằng nhau', 'Hai đường thẳng cắt nhau tạo thành hai cặp góc đối đỉnh', 'Góc kề bù với góc vuông là góc vuông', 'Góc kề bù với góc nhọn là góc tù'], ['Hai góc bằng nhau thì đối đỉnh', 'Hai góc kề bù thì luôn bằng nhau', 'Hai góc đối đỉnh luôn có tổng bằng 180°', 'Tia phân giác chia góc 80° thành hai góc 80°', 'Góc kề bù với góc nhọn là góc nhọn', 'Hai góc có chung đỉnh thì đối đỉnh'], 'Đối đỉnh thì bằng nhau, kề bù thì cộng lại bằng 180°. Nhưng hai góc bằng nhau chưa chắc đối đỉnh: hai góc do tia phân giác tạo ra bằng nhau mà nằm cạnh nhau.');
  T7[8] = [a8_kebu, a8_pg, a8_cap, a8_tinh, a8_noi, a8_ds];

  /* ---------- Bài 9. Hai đường thẳng song song và dấu hiệu nhận biết ---------- */
  function a9_nhom() {
    var L = CAP['so le trong'].slice(0, rnd(1, 2)).map(function (p) { return [p, 0]; }), D1 = lay(CAP['đồng vị'], 4 - L.length + rnd(0, 1)); L = L.concat(D1.map(function (p) { return [p, 1]; }));
    return nhom('Đường thẳng c cắt a và b như hình. Xếp các cặp góc vào đúng nhóm:', ['So le trong', 'Đồng vị'], L.map(function (x) { return [capTen(x[0]), x[1]]; }), 'So le trong: cả hai góc nằm giữa a và b, ở hai phía của c. Đồng vị: hai góc nằm ở vị trí giống nhau, một góc ở A và một góc ở B, nên cùng số thứ tự trên hình.', { visual: par7(rnd(55, 125), 0) });
  }
  function a9_kl() {
    var L = [], i, x, y, dau = {}, T = ['So le trong: ', 'Đồng vị: ']; for (i = 0; i < 5; i++) { do x = rnd(35, 145); while (dau[x]); dau[x] = 1; y = i % 2 ? x + pick([-10, -5, 5, 10, 8]) : x; L.push([T[rnd(0, 1)] + x + '° và ' + y + '°', i % 2]); }
    return nhom('Đường thẳng c cắt a và b. Mỗi thẻ ghi số đo một cặp góc. Khi nào thì a // b?', ['a // b', 'Không song song'], L, 'Một cặp góc so le trong bằng nhau hoặc một cặp góc đồng vị bằng nhau thì a // b. Nếu cặp góc ấy không bằng nhau thì a và b không song song.');
  }
  function a9_vuong() {
    var N = pick([['m', 'n', 'd'], ['a', 'b', 'c'], ['x', 'y', 't'], ['p', 'q', 'h']]), P = 'A:0:0:0,B:190:0:0,C:0:70:0,D:190:70:0,E:70:-28:0,F:70:98:0,G:70:0:0,H:70:70:0';
    return chon('Hai đường thẳng phân biệt ' + N[0] + ' và ' + N[1] + ' cùng vuông góc với đường thẳng ' + N[2] + '. Khi đó:', N[0] + ' // ' + N[1], [N[0] + ' ⊥ ' + N[1], N[0] + ' cắt ' + N[1]], 'Hai đường thẳng phân biệt cùng vuông góc với đường thẳng thứ ba thì song song với nhau.', { l: 'sym', v: V('hh', P, 'AB:' + N[0] + ';CD:' + N[1] + ';EF:' + N[2], '', 'EGB=r;GHD=r'), k: N.join('') });
  }
  function a9_ve() { var M = pick(['M', 'N', 'K', 'E']), a = pick(['a', 'd', 'm']); return xep('Vẽ đường thẳng đi qua điểm ' + M + ' và song song với đường thẳng ' + a + ' bằng ê ke và thước thẳng. Xếp các bước:', ['Đặt một cạnh của ê ke trùng với đường thẳng ' + a, 'Đặt thước thẳng sát vào cạnh khác của ê ke', 'Giữ yên thước, trượt ê ke đến khi cạnh ban đầu đi qua ' + M, 'Kẻ đường thẳng theo cạnh ấy của ê ke'], 'Trượt ê ke theo thước thì góc giữa ê ke và thước không đổi, tạo ra hai góc đồng vị bằng nhau, nên hai đường thẳng song song.', { finish: function (x) { return x.join('; '); } }); }
  function a9_dien() {
    var k = rnd(0, 1), th = rnd(50, 130), T = par7val(th, 0), p = k ? pick(CAP['đồng vị']) : pick(CAP['so le trong']), x = T.A[p[0]];
    return buoch('Biết ' + g1('A', p[0]) + ' = ' + x + '°, ' + g1('B', p[1]) + ' = ' + x + '°. Vì sao a // b?', [g1('A', p[0]) + ' {=} ' + g1('B', p[1]) + ' (cùng bằng ' + b(x) + '°)', 'Hai góc này ở vị trí ' + (k ? 'đồng vị' : 'so le trong') + ' nên a // b'], 'Có một cặp góc ' + (k ? 'đồng vị' : 'so le trong') + ' bằng nhau là đủ để kết luận a // b.', { v: par7(th, 0), dau: '<=>', k: k + '' + th + p.join('') });
  }
  var a9_ds = ds7('Xếp các ý nói về hai đường thẳng song song vào đúng nhóm:', ['Hai đường thẳng song song không có điểm chung', 'Có một cặp góc so le trong bằng nhau thì hai đường thẳng song song', 'Có một cặp góc đồng vị bằng nhau thì hai đường thẳng song song', 'a ⊥ c và b ⊥ c thì a // b (a, b phân biệt)', 'Kí hiệu a // b đọc là “a song song với b”'], ['Hai đường thẳng song song có một điểm chung', 'Hai đường thẳng cắt nhau thì song song', 'Hai góc đồng vị luôn bằng nhau dù hai đường thẳng cắt nhau', 'a ⊥ c và b ⊥ c thì a ⊥ b', 'Có một cặp góc đối đỉnh bằng nhau thì hai đường thẳng song song'], 'Dấu hiệu nhận biết a // b: một cặp góc so le trong bằng nhau, hoặc một cặp góc đồng vị bằng nhau, hoặc cùng vuông góc với một đường thẳng.');
  T7[9] = [a9_nhom, a9_kl, a9_vuong, a9_ve, a9_dien, a9_ds];

  /* ---------- Bài 10. Tiên đề Euclid. Tính chất của hai đường thẳng song song ---------- */
  function a10_hinh() {
    var th = pick([rnd(48, 82), rnd(98, 132)]), T = par7val(th, 0), k = rnd(0, 1), p = k ? pick(CAP['đồng vị']) : pick(CAP['so le trong']), d = rnd(0, 1), A = g1('A', p[0]), B = g1('B', p[1]);
    return sod('Biết <b>a // b</b> và ' + (d ? A : B) + ' = ' + T.A[p[0]] + '°. Tính <b>' + (d ? B : A) + '</b>.', T.A[p[0]], '°', A + ' và ' + B + ' là hai góc ' + (k ? 'đồng vị' : 'so le trong') + '. Vì a // b nên hai góc này bằng nhau: ' + (d ? B : A) + ' = ' + T.A[p[0]] + '°.', par7(th, 0), { key: 'a10h' + th + p.join('') + d });
  }
  function a10_dien() {
    var th = pick([rnd(48, 82), rnd(98, 132)]);
    return buoch('Biết a // b và Â₁ = ' + th + '°. Tính các góc tại đỉnh B:', ['B̂₁ = ' + dd(th) + ' (đồng vị với Â₁)', 'B̂₃ = ' + dd(th) + ' (so le trong với Â₁)', 'B̂₂ = 180° − ' + th + '° = ' + dd(180 - th) + ' (kề bù với B̂₁)'], 'Hai đường thẳng song song thì các góc đồng vị bằng nhau, các góc so le trong bằng nhau. Góc còn lại tính theo hai góc kề bù.', { v: par7(th, 0) });
  }
  function a10_noi() {
    var N = pick([['a', 'b', 'c'], ['m', 'n', 'p'], ['x', 'y', 'z'], ['d', 'e', 'k']]), a = N[0], c = N[1], d = N[2];
    return noi('Có ba đường thẳng phân biệt ' + N.join(', ') + '. Nối điều đã biết với kết luận đúng:', lay([[a + ' // ' + c + ' và ' + c + ' // ' + d, a + ' // ' + d], [a + ' // ' + c + ' và ' + d + ' ⊥ ' + a, d + ' ⊥ ' + c], [a + ' ⊥ ' + d + ' và ' + c + ' ⊥ ' + d, a + ' // ' + c], [a + ' // ' + c + ' và ' + d + ' cắt ' + a, d + ' cắt ' + c]], 3), 'Cùng song song hoặc cùng vuông góc với đường thẳng thứ ba thì song song với nhau. Đã vuông góc (hoặc cắt) một trong hai đường thẳng song song thì cũng vuông góc (hoặc cắt) đường kia.');
  }
  function a10_dem() {
    var M = pick(['M', 'A', 'K']), d = pick(['d', 'a', 'm']), K = pick([['song song với ' + d, '1', 'Theo tiên đề Euclid, qua một điểm ở ngoài đường thẳng chỉ có một đường thẳng song song với đường thẳng đó.'], ['cắt ' + d, 'Vô số', 'Chỉ có một đường thẳng song song với ' + d + ', mọi đường thẳng khác qua ' + M + ' đều cắt ' + d + ' nên có vô số.'], ['vuông góc với ' + d, '1', 'Qua một điểm chỉ có một đường thẳng vuông góc với đường thẳng cho trước.']]);
    return thu('Điểm ' + M + ' nằm ngoài đường thẳng ' + d + '. Qua ' + M + ' vẽ được mấy đường thẳng <b>' + K[0] + '</b>?', ['0', '1', '2', 'Vô số'], ['0', '1', '2', 'Vô số'].indexOf(K[1]), K[2], { l: 'sym', v: V('hh', M + ':80:-62:r.,X:-20:0:0,Y:200:0:0', 'XY:' + d), k: M });
  }
  var a10_ds = ds7('Cho a // b, đường thẳng c cắt cả a và b. Xếp các ý vào đúng nhóm:', ['Hai góc đồng vị bằng nhau', 'Hai góc so le trong bằng nhau', 'c ⊥ a thì c ⊥ b', 'Đường thẳng song song với a (khác b) cũng song song với b', 'Qua một điểm ở ngoài a chỉ có một đường thẳng song song với a'], ['Hai góc đồng vị bù nhau, không bao giờ bằng nhau', 'Hai góc so le trong luôn có tổng bằng 180°', 'c ⊥ a thì c // b', 'Qua một điểm ở ngoài a có vô số đường thẳng song song với a', 'c chỉ cắt a mà không cắt b'], 'Khi a // b: các góc đồng vị bằng nhau, các góc so le trong bằng nhau; đường thẳng vuông góc với a thì cũng vuông góc với b. Tiên đề Euclid: chỉ có một đường thẳng qua M song song với a.');
  function a10_vuong() {
    var N = pick([['a', 'b', 'c'], ['m', 'n', 'd'], ['x', 'y', 't']]), P = 'A:0:0:0,B:190:0:0,C:0:70:0,D:190:70:0,E:70:-28:0,F:70:98:0,G:70:0:tl,H:70:70:br';
    return buoch(N[0] + ' // ' + N[1] + ', đường thẳng ' + N[2] + ' vuông góc với ' + N[0] + ' tại G và cắt ' + N[1] + ' tại H.', ['Góc giữa ' + N[2] + ' và ' + N[0] + ' là ' + dd(90), 'Góc giữa ' + N[2] + ' và ' + N[1] + ' là ' + dd(90), 'Hai góc đồng vị tại G và H cộng lại bằng ' + dd(180)], N[0] + ' // ' + N[1] + ' nên hai góc đồng vị bằng nhau: cùng bằng 90°. Vậy ' + N[2] + ' ⊥ ' + N[1] + '.', { v: V('hh', P, 'AB:' + N[0] + ';CD:' + N[1] + ';EF:' + N[2], '', 'EGB=r'), k: N.join('') });
  }
  T7[10] = [a10_hinh, a10_dien, a10_noi, a10_dem, a10_vuong, a10_ds];

  /* ---------- Bài 11. Định lí và chứng minh định lí ---------- */
  var DL7 = [['Nếu hai góc đối đỉnh', 'thì hai góc đó bằng nhau'], ['Nếu hai góc kề bù', 'thì tổng của chúng bằng 180°'], ['Nếu a ⊥ c và b ⊥ c (a, b phân biệt)', 'thì a // b'], ['Nếu a // b và c ⊥ a', 'thì c ⊥ b'], ['Nếu Oz là tia phân giác của góc xOy', 'thì góc xOz bằng góc zOy'], ['Nếu hai góc cùng bù với một góc thứ ba', 'thì hai góc đó bằng nhau.'], ['Nếu một điểm là trung điểm của đoạn thẳng AB', 'thì điểm đó cách đều A và B'], ['Nếu c cắt a, b và có một cặp góc so le trong bằng nhau', 'thì a song song với b'], ['Nếu hai góc kề bù và bằng nhau', 'thì mỗi góc bằng 90°'], ['Nếu ba đường thẳng phân biệt có a // b, b // c', 'thì a // c']];
  function a11_noi() { var L = doi7(DL7.filter(function (x) { return !/cùng bù|song song với b/.test(x[0] + x[1]); }), 4); return noi('Nối giả thiết với kết luận để được định lí đúng:', L, 'Phần đứng sau chữ “Nếu” là giả thiết (điều đã cho), phần đứng sau chữ “thì” là kết luận (điều suy ra). ' + L.map(function (x) { return x[0] + ' ' + x[1]; }).join('; ') + '.'); }
  function a11_phan() {
    var x = pick(DL7), t = rnd(0, 1), g = x[0].replace(/^Nếu /, ''), k = x[1].replace(/^thì |\.$/g, ''), y = pick(DL7.filter(function (z) { return z[1].replace(/^thì |\.$/g, '').replace('song song với', '//') !== k.replace('song song với', '//'); }));
    return chon('Định lí: “' + x[0] + ' ' + x[1].replace(/\.$/, '') + '.”<br>Phần nào là <b>' + (t ? 'kết luận' : 'giả thiết') + '</b>?', cd7(t ? k : g), [cd7(t ? g : k), cd7((t ? y[1].replace(/^thì |\.$/g, '') : y[0].replace(/^Nếu /, '')))], 'Điều đã cho nằm giữa “Nếu” và “thì” là giả thiết: ' + g + '. Điều đứng sau “thì” là kết luận: ' + k + '.', { l: 'list', k: t });
  }
  function a11_nhom() {
    var K = pick([['Cho hai đường thẳng song song a và b. Đường thẳng c vuông góc với a thì cũng vuông góc với b', ['a // b', 'c ⊥ a'], ['c ⊥ b']], ['Hai đường thẳng phân biệt cùng vuông góc với một đường thẳng thứ ba thì song song với nhau', ['a ⊥ c', 'b ⊥ c'], ['a // b']], ['Hai đường thẳng phân biệt a và b cùng song song với đường thẳng thứ ba c thì song song với nhau', ['a // c', 'b // c'], ['a // b']], ['Tia phân giác chia một góc thành hai góc, mỗi góc bằng nửa góc ban đầu', ['Oz là tia phân giác của góc xOy'], ['Góc xOz = góc zOy', 'Góc xOz = góc xOy : 2']], ['Hai góc cùng bù với một góc thứ ba thì bằng nhau', ['Â + Ĉ = 180°', 'B̂ + Ĉ = 180°'], ['Â = B̂']], ['Hai góc kề bù và bằng nhau thì mỗi góc là góc vuông', ['Hai góc xOy, yOz kề bù', 'Góc xOy = góc yOz'], ['Góc xOy = 90°', 'Góc yOz = 90°']], ['Cho hai đường thẳng song song a và b. Đường thẳng c cắt a thì cũng cắt b', ['a // b', 'c cắt a'], ['c cắt b']]]);
    return nhom('Định lí: “' + K[0] + '.”<br>Xếp vào giả thiết (GT) hoặc kết luận (KL):', ['GT', 'KL'], K[1].map(function (x) { return [x, 0]; }).concat(K[2].map(function (x) { return [x, 1]; })), 'Giả thiết là điều đã cho: ' + K[1].join('; ') + '. Kết luận là điều phải suy ra: ' + K[2].join('; ') + '.');
  }
  function a11_xep() { var T = pick([['Nếu', 'hai góc đối đỉnh', 'thì', 'hai góc đó bằng nhau'], ['Nếu', 'a // b và c ⊥ a', 'thì', 'c ⊥ b'], ['Nếu', 'a ⊥ c và b ⊥ c', 'thì', 'a // b'], ['Nếu', 'a // b và b // c', 'thì', 'a // c'], ['Nếu', 'Oz là tia phân giác của góc xOy', 'thì', 'góc xOz bằng góc zOy'], ['Nếu', 'M là trung điểm của AB', 'thì', 'MA bằng MB'], ['Nếu', 'hai góc kề bù', 'thì', 'tổng của chúng bằng 180°']]); return xep('Xếp các mảnh thành một định lí đúng:', T, 'Định lí thường viết: Nếu + giả thiết + thì + kết luận. ' + T.join(' ') + '.'); }
  var a11_ds = ds7('Xếp các khẳng định vào đúng nhóm:', ['Hai góc đối đỉnh thì bằng nhau', 'Hai góc kề bù có tổng bằng 180°', 'Phần đứng sau chữ “thì” trong định lí là kết luận', 'Chứng minh định lí là dùng lập luận để suy ra kết luận từ giả thiết', 'Một ví dụ trái với khẳng định là đủ để thấy khẳng định đó sai', 'Hai đường thẳng phân biệt cùng song song với một đường thẳng thì song song với nhau'], ['Hai góc bằng nhau thì đối đỉnh', 'Hai góc có tổng 180° thì luôn kề bù', 'Phần đứng sau chữ “thì” trong định lí là giả thiết', 'Chứng minh định lí là đo trên hình rồi kết luận', 'Hai đường thẳng cùng cắt một đường thẳng thì song song với nhau', 'Vẽ được một hình đúng là đã chứng minh xong định lí'], 'Định lí là khẳng định đúng đã được chứng minh bằng lập luận, không phải bằng đo đạc. Đổi chỗ giả thiết và kết luận thì câu mới có thể sai: hai góc bằng nhau chưa chắc đối đỉnh.');
  function a11_kl() {
    var a = rnd(35, 145), k = rnd(0, 3), K = [['Hai góc đối đỉnh, một góc bằng ' + a + '°', a, 'Theo định lí về hai góc đối đỉnh, góc kia cũng bằng ' + a + '°.'], ['Hai góc kề bù, một góc bằng ' + a + '°', 180 - a, 'Hai góc kề bù có tổng 180° nên góc kia bằng 180° − ' + a + '° = ' + (180 - a) + '°.'], ['Biết a // b, một góc bằng ' + a + '°. Góc đồng vị với nó', a, 'Theo tính chất hai đường thẳng song song, hai góc đồng vị bằng nhau nên góc đó cũng bằng ' + a + '°.'], ['Tia Oz là tia phân giác của góc ' + 2 * Math.round(a / 2) + '°. Mỗi góc nhỏ', Math.round(a / 2), 'Tia phân giác chia góc thành hai góc bằng nhau: ' + 2 * Math.round(a / 2) + '° : 2 = ' + Math.round(a / 2) + '°.']][k];
    return sod('Dùng định lí đã học để tính.<br>' + K[0] + (k < 2 ? '. Góc kia' : '') + ' bằng bao nhiêu độ?', K[1], '°', K[2]);
  }
  T7[11] = [a11_noi, a11_phan, a11_nhom, a11_xep, a11_kl, a11_ds];

  /* ---------- Bài 12. Tổng các góc trong một tam giác ---------- */
  function a12_vuong() { var c = rnd(22, 68), T; if (c === 45) return a12_vuong(); T = tamGiac(90, c, 205, 120); return sod('Tam giác ABC vuông tại A, góc B = ' + c + '°. Tính góc C.', 90 - c, '°', 'Trong tam giác vuông, hai góc nhọn có tổng bằng 90°: góc C = 90° − ' + c + '° = ' + (90 - c) + '°.', veTG(T, '', 'BAC=r;ABC=' + c + '°;ACB=?'), { key: 'a12v' + c }); }
  function a12_ngoai() { var g = ba(), T = tamGiac(g[0], g[1], 165, 125); return sod('Góc ACx là góc ngoài tại đỉnh C của tam giác ABC. Biết góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. Tính góc ACx.', g[0] + g[1], '°', 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: ' + g[0] + '° + ' + g[1] + '° = ' + (g[0] + g[1]) + '°.', V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), ['X', T.w + 72, 0, '0']]), 'ABC*;CX>:x', '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°;ACX=?'), { key: 'a12n' + g.join() }); }
  function a12_buoc() { var g = ba(28); return buoch('Tam giác ABC có góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. Tính góc C:', ['Góc A + góc B = ' + dd(g[0] + g[1]), 'Góc C = 180° − ' + dd(g[0] + g[1]) + ' = ' + dd(g[2])], 'Ba góc của một tam giác có tổng bằng 180°. Cộng hai góc đã biết rồi lấy 180° trừ đi.', { v: veTG(tamGiac(g[0], g[1], 195, 125), '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°;ACB=?') }); }
  function a12_loai() {
    var k = rnd(0, 2), a, c, m; do { a = rnd(5, 15) * 5; c = rnd(5, 15) * 5; m = 180 - a - c; } while (a === 90 || c === 90 || m < 15 || (k === 0 ? m >= 90 : k === 1 ? m !== 90 : m <= 90));
    return thu('Tam giác ABC có hai góc bằng ' + a + '° và ' + c + '°. Đó là tam giác gì?', ['Tam giác nhọn', 'Tam giác vuông', 'Tam giác tù'], k, 'Góc còn lại: 180° − ' + a + '° − ' + c + '° = ' + m + '°. ' + ['Cả ba góc đều nhọn nên là tam giác nhọn.', 'Có một góc 90° nên là tam giác vuông.', 'Có một góc lớn hơn 90° nên là tam giác tù.'][k], { l: 'list' });
  }
  function a12_noi() { var L = [], a, c, z = 0; while (L.length < 4 && z++ < 200) { a = rnd(4, 20) * 5; c = rnd(4, 20) * 5; if (a + c < 165 && !L.some(function (y) { return y[1] === 180 - a - c + '°'; })) L.push([a + '° và ' + c + '°', 180 - a - c + '°']); } return noi('Mỗi thẻ bên trái ghi hai góc của một tam giác. Nối với góc còn lại:', L, 'Lấy 180° trừ hai góc đã biết: ' + L.map(function (y) { return y[0] + ' thì còn ' + y[1]; }).join('; ') + '.'); }
  var a12_ds = ds7('Xếp các ý nói về góc của tam giác vào đúng nhóm:', ['Tổng ba góc của một tam giác bằng 180°', 'Hai góc nhọn của tam giác vuông có tổng bằng 90°', 'Tam giác có một góc tù thì hai góc còn lại đều nhọn', 'Góc ngoài bằng tổng hai góc trong không kề với nó', 'Tam giác có ba góc 60° là tam giác nhọn'], ['Một tam giác có thể có hai góc vuông', 'Tam giác càng to thì tổng ba góc càng lớn', 'Tam giác vuông có một góc tù', 'Một tam giác có thể có hai góc tù', 'Hai góc nhọn của tam giác vuông có tổng bằng 180°'], 'Tổng ba góc của mọi tam giác, to hay nhỏ, đều bằng 180°. Có một góc vuông hoặc tù rồi thì hai góc kia phải nhọn.');
  T7[12] = [a12_vuong, a12_ngoai, a12_buoc, a12_loai, a12_noi, a12_ds];

  /* ---------- Bài 13. Hai tam giác bằng nhau. Trường hợp cạnh – cạnh – cạnh ---------- */
  function a13_tu() {
    var X = ten2(), L = lay([['Đỉnh A', 'Đỉnh ' + X[0]], ['Đỉnh B', 'Đỉnh ' + X[1]], ['Đỉnh C', 'Đỉnh ' + X[2]], ['Cạnh AB', 'Cạnh ' + X[0] + X[1]], ['Cạnh BC', 'Cạnh ' + X[1] + X[2]], ['Cạnh AC', 'Cạnh ' + X[0] + X[2]]], 4);
    return noi('Biết ' + dt('ABC', X) + '. Nối các yếu tố tương ứng:', L, 'Viết tên hai tam giác theo đúng thứ tự: A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '. Cạnh AB ứng với ' + X[0] + X[1] + ', cạnh BC ứng với ' + X[1] + X[2] + '.', { key: 'a13t' + X + L.map(function (x) { return x[0]; }).join() });
  }
  function a13_goc() { var X = ten2(), g = ba(), i = rnd(0, 2); return sod('Biết ' + dt('ABC', X) + ', góc A = ' + g[0] + '°, góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Góc ' + X[i] + ' bằng bao nhiêu độ?', g[i], '°', X[i] + ' đứng thứ ' + ['nhất', 'hai', 'ba'][i] + ' nên ứng với đỉnh ' + 'ABC'[i] + '. Hai góc tương ứng bằng nhau: góc ' + X[i] + ' = góc ' + 'ABC'[i] + ' = ' + g[i] + '°.', haiTG('ABC', X, 'AB1,' + X[0] + X[1] + '1,BC2,' + X[1] + X[2] + '2,AC3,' + X[0] + X[2] + '3', ''), { key: 'a13g' + X + g.join() + i }); }
  function a13_canh() { var X = ten2(), c = baCanh(), i = rnd(0, 2), K = [[0, 1], [1, 2], [0, 2]][i]; return sod('Biết ' + dt('ABC', X) + ', AB = ' + c[0] + ' cm, BC = ' + c[1] + ' cm, AC = ' + c[2] + ' cm. Cạnh ' + X[K[0]] + X[K[1]] + ' dài bao nhiêu?', c[i], 'cm', X[K[0]] + X[K[1]] + ' ứng với cạnh ' + ['AB', 'BC', 'AC'][i] + ' nên bằng ' + c[i] + ' cm.', '', { key: 'a13c' + X + c.join() + i }); }
  function a13_chung() {
    var N = pick([['A', 'B', 'C', 'D'], ['M', 'N', 'P', 'Q'], ['E', 'F', 'G', 'H'], ['S', 'R', 'T', 'K']]), A = N[0], B = N[1], C = N[2], E = N[3], t = rnd(0, 1), P = t ? [[A, 0, 0, 'l'], [B, 78, -66, 't'], [C, 196, 0, 'r'], [E, 78, 66, 'b']] : [[A, 90, -96, 't'], [B, 0, 0, 'l'], [C, 90, 62, 'b'], [E, 180, 0, 'r']];
    return chon('Trong hình có ' + A + B + ' = ' + A + E + ', ' + C + B + ' = ' + C + E + '. Hai tam giác ' + A + B + C + ' và ' + A + E + C + ' có cạnh nào chung?', A + C, [B + E, A + B], 'Cạnh ' + A + C + ' vừa là cạnh của tam giác ' + A + B + C + ', vừa là cạnh của tam giác ' + A + E + C + '. Có ba cặp cạnh bằng nhau nên hai tam giác bằng nhau (c.c.c).', { l: 'sym', v: V('hh', diem(P), A + B + C + '*;' + A + E + C + '*', A + B + '1,' + A + E + '1,' + C + B + '2,' + C + E + '2'), k: N.join('') + t });
  }
  function a13_dk() { var X = ten2(), K = [['AB', X[0] + X[1]], ['BC', X[1] + X[2]], ['AC', X[0] + X[2]]], i = rnd(0, 2), T = K.filter(function (x, j) { return j !== i; }); return chon('Biết ' + T.map(function (x) { return x.join(' = '); }).join(', ') + '. Cần thêm điều kiện nào để ' + dt('ABC', X) + ' theo trường hợp cạnh – cạnh – cạnh?', K[i].join(' = '), [K[i][0] + ' = ' + T[0][1], hat7('A') + ' = ' + hat7(X[0]), K[i][0] + ' = ' + T[1][1]], 'Trường hợp c.c.c cần đủ ba cặp cạnh tương ứng bằng nhau. Còn thiếu cặp ' + K[i].join(' và ') + '.', { k: X + i }); }
  var a13_ds = ds7('Xếp các ý nói về hai tam giác bằng nhau vào đúng nhóm:', ['Hai tam giác bằng nhau có các góc tương ứng bằng nhau', 'Ba cạnh bằng nhau từng đôi thì hai tam giác bằng nhau', 'ΔABC = ΔDEF thì AB = DE', 'ΔABC = ΔMNP thì góc B bằng góc N', 'ΔABC = ΔMNP thì chu vi hai tam giác bằng nhau'], ['ΔABC = ΔDEF thì AB = EF', 'Ba góc bằng nhau từng đôi thì hai tam giác luôn bằng nhau', 'ΔABC = ΔMNP thì góc A bằng góc P', 'Hai tam giác có chu vi bằng nhau thì luôn bằng nhau', 'Hai cạnh bằng nhau từng đôi là đủ để hai tam giác bằng nhau'], 'Viết ΔABC = ΔDEF thì A ứng với D, B ứng với E, C ứng với F. Hai tam giác to nhỏ khác nhau vẫn có thể có ba góc bằng nhau từng đôi.');
  T7[13] = [a13_tu, a13_goc, a13_canh, a13_chung, a13_dk, a13_ds];

  /* ---------- Bài 14. Trường hợp cạnh – góc – cạnh và góc – cạnh – góc ---------- */
  function a14_xen() { var X = ten2(), t = rnd(0, 1), i = rnd(0, 2), O = X.split(''), K = O.filter(function (x, j) { return j !== i; }); return t ? chon('Trong tam giác ' + X + ', góc xen giữa hai cạnh ' + O[i] + K[0] + ' và ' + O[i] + K[1] + ' là góc nào?', hat7(O[i]), K.map(function (x) { return hat7(x); }), 'Hai cạnh ' + O[i] + K[0] + ' và ' + O[i] + K[1] + ' có chung đỉnh ' + O[i] + ' nên góc xen giữa là ' + hat7(O[i]) + '.', { l: 'sym' }) : chon('Trong tam giác ' + X + ', cạnh ' + K[0] + K[1] + ' kề với hai góc nào?', hat7(K[0]) + ' và ' + hat7(K[1]), [hat7(O[i]) + ' và ' + hat7(K[0]), hat7(O[i]) + ' và ' + hat7(K[1])], 'Hai góc kề với cạnh ' + K[0] + K[1] + ' là hai góc ở hai đầu cạnh ấy: ' + hat7(K[0]) + ' và ' + hat7(K[1]) + '.', { l: 'list' }); }
  function a14_hinh() {
    var X = ten2(), k = rnd(0, 2), lat = rnd(0, 1), j = rnd(0, 2), P = [[0, 1, 2], [1, 0, 2], [2, 0, 1]][j], A = 'ABC', c = function (p, q, n) { return A[p] + A[q] + n + ',' + X[p] + X[q] + n; }, g = function (p, q, r, n) { return A[q] + A[p] + A[r] + '=' + n + ';' + X[q] + X[p] + X[r] + '=' + n; };
    var v = k === 0 ? [c(0, 1, 1), c(1, 2, 2), c(0, 2, 3)].join(',') : k === 1 ? [c(P[0], P[1], 1), c(P[0], P[2], 2)].join(',') : c(P[1], P[2], 1), G = k === 0 ? '' : k === 1 ? g(P[0], P[1], P[2], 1) : [g(P[1], P[0], P[2], 1), g(P[2], P[0], P[1], 2)].join(';');
    return thu('Các yếu tố bằng nhau được đánh dấu giống nhau. ' + dt('ABC', X) + ' theo trường hợp nào?', ['cạnh – cạnh – cạnh (c.c.c)', 'cạnh – góc – cạnh (c.g.c)', 'góc – cạnh – góc (g.c.g)'], k, ['Ba cặp cạnh bằng nhau: trường hợp c.c.c.', 'Hai cặp cạnh bằng nhau và góc xen giữa bằng nhau: trường hợp c.g.c.', 'Một cặp cạnh bằng nhau và hai góc kề cạnh đó bằng nhau: trường hợp g.c.g.'][k], { l: 'list', v: haiTG('ABC', X, v, G, lat), k: X + k + j + lat });
  }
  function a14_them() {
    var X = ten2(), k = rnd(0, 1), P = [[0, 1, 2], [1, 0, 2], [2, 0, 1]][rnd(0, 2)], A = 'ABC', s = function (p, q) { return A[Math.min(p, q)] + A[Math.max(p, q)] + ' = ' + X[Math.min(p, q)] + X[Math.max(p, q)]; }, g = function (p) { return hat7(A[p]) + ' = ' + hat7(X[p]); };
    return k ? chon('Tam giác ABC và tam giác ' + X + ' có ' + s(P[0], P[1]) + ', ' + g(P[0]) + '. Thêm điều kiện nào thì hai tam giác bằng nhau theo trường hợp <b>c.g.c</b>?', s(P[0], P[2]), [s(P[1], P[2]), g(P[2]), g(P[1])], 'Góc ' + A[P[0]] + ' phải xen giữa hai cạnh, nên cần thêm cạnh còn lại xuất phát từ đỉnh ' + A[P[0]] + ': ' + s(P[0], P[2]) + '.')
      : chon('Tam giác ABC và tam giác ' + X + ' có ' + s(P[0], P[1]) + ', ' + g(P[0]) + '. Thêm điều kiện nào thì hai tam giác bằng nhau theo trường hợp <b>g.c.g</b>?', g(P[1]), [g(P[2]), s(P[0], P[2]), s(P[1], P[2])], 'Trường hợp g.c.g cần hai góc kề với cạnh ' + s(P[0], P[1]).slice(0, 2) + '. Đã có góc ' + A[P[0]] + ', còn thiếu góc ' + A[P[1]] + ': ' + g(P[1]) + '.');
  }
  function a14_dien() {
    var X = ten2(), c = rnd(4, 15), d = rnd(4, 15), a = rnd(35, 110), g = rnd(35, 75), t = rnd(0, 1); if (c === d || a === g) return a14_dien();
    return t ? buoch('Hai tam giác ABC và ' + X + ' có AB = ' + X[0] + X[1] + ' = ' + c + ' cm, AC = ' + X[0] + X[2] + ' = ' + d + ' cm. Muốn bằng nhau theo trường hợp c.g.c, biết góc A = ' + a + '° thì:', ['Góc ' + X[0] + ' phải bằng ' + dd(a), 'Khi đó BC = ' + X[1] + X[2] + ' và chu vi hai tam giác hơn kém nhau ' + b(0) + ' cm'], 'Góc A xen giữa AB và AC nên cần góc ' + X[0] + ' = góc A = ' + a + '°. Hai tam giác bằng nhau thì chu vi cũng bằng nhau.')
      : buoch('Hai tam giác ABC và ' + X + ' có góc B = góc ' + X[1] + ' = ' + g + '°, góc C = góc ' + X[2] + ' = ' + (180 - g - 45) + '°. Muốn bằng nhau theo trường hợp g.c.g, biết BC = ' + c + ' cm thì:', [X[1] + X[2] + ' phải bằng ' + b(c) + ' cm', 'Khi đó góc A = góc ' + X[0] + ' = ' + dd(45)], 'Cạnh kề với hai góc B và C là BC, nên cần ' + X[1] + X[2] + ' = BC = ' + c + ' cm. Góc A = 180° − ' + g + '° − ' + (135 - g) + '° = 45°.');
  }
  var a14_ds = ds7('Xếp các ý nói về trường hợp c.g.c, g.c.g vào đúng nhóm:', ['Trường hợp c.g.c: góc phải xen giữa hai cạnh', 'Trường hợp g.c.g: hai góc phải kề với cạnh', 'Góc xen giữa hai cạnh AB và AC là góc A', 'Hai góc B và C kề với cạnh BC', 'AB = DE, góc A = góc D, AC = DF thì ΔABC = ΔDEF'], ['Hai cạnh và một góc bất kì bằng nhau là đủ', 'Góc xen giữa hai cạnh AB và BC là góc A', 'Ba góc bằng nhau từng đôi là đủ để hai tam giác bằng nhau', 'Hai góc A và B kề với cạnh BC', 'Trường hợp g.c.g cần ba góc bằng nhau'], 'Hai cạnh AB và BC gặp nhau ở B nên góc xen giữa là góc B. Cạnh AB nối hai đỉnh A và B nên kề với hai góc A và B.');
  T7[14] = [a14_xen, a14_hinh, a14_them, a14_dien, a14_ds];

  /* ---------- Bài 15. Các trường hợp bằng nhau của tam giác vuông ---------- */
  function a15_ten() { var X = ten2(), O = X.split(''), t = rnd(0, 1), v = V('hh', diem([[O[0], 0, 0, 'bl'], [O[1], 0, -96, 't'], [O[2], 132, 0, 'br']]), X + '*', '', O[1] + O[0] + O[2] + '=r'); return t ? chon('Cạnh nào là <b>cạnh huyền</b> của tam giác vuông trong hình?', O[1] + O[2], [O[0] + O[1], O[0] + O[2]], 'Cạnh huyền là cạnh đối diện với góc vuông. Góc vuông ở đỉnh ' + O[0] + ' nên cạnh huyền là ' + O[1] + O[2] + '.', { l: 'sym', v: v }) : nhieu('Cạnh nào là <b>cạnh góc vuông</b> của tam giác trong hình?', [O[0] + O[1], O[0] + O[2]], [O[1] + O[2]], 'Hai cạnh góc vuông là hai cạnh gặp nhau ở đỉnh góc vuông ' + O[0] + ': ' + O[0] + O[1] + ' và ' + O[0] + O[2] + '.', { v: v, k: X }); }
  function a15_hinh() {
    var X = ten2(), k = rnd(0, 3), t = rnd(0, 1), Y = X, v, g = '';
    if (k === 0) v = 'AB1,' + Y[0] + Y[1] + '1,AC2,' + Y[0] + Y[2] + '2';
    else if (k === 1) { v = t ? 'AC1,' + Y[0] + Y[2] + '1' : 'AB1,' + Y[0] + Y[1] + '1'; g = t ? 'ACB=1;' + Y[0] + Y[2] + Y[1] + '=1' : 'ABC=1;' + Y[0] + Y[1] + Y[2] + '=1'; }
    else if (k === 2) { v = 'BC1,' + Y[1] + Y[2] + '1'; g = t ? 'ACB=1;' + Y[0] + Y[2] + Y[1] + '=1' : 'ABC=1;' + Y[0] + Y[1] + Y[2] + '=1'; }
    else v = 'BC1,' + Y[1] + Y[2] + '1,' + (t ? 'AC2,' + Y[0] + Y[2] + '2' : 'AB2,' + Y[0] + Y[1] + '2');
    return thu('Các yếu tố bằng nhau được đánh dấu giống nhau. Hai tam giác vuông này bằng nhau theo trường hợp nào?', ['Hai cạnh góc vuông', 'Cạnh góc vuông – góc nhọn kề', 'Cạnh huyền – góc nhọn', 'Cạnh huyền – cạnh góc vuông'], k, ['Hai cặp cạnh góc vuông bằng nhau.', 'Một cặp cạnh góc vuông và góc nhọn kề cạnh ấy bằng nhau.', 'Cặp cạnh đối diện góc vuông (cạnh huyền) và một góc nhọn bằng nhau.', 'Cạnh huyền và một cạnh góc vuông bằng nhau.'][k], { l: 'list', v: haiVuong('ABC', X, v, g), k: X + k + t });
  }
  function a15_canh() { var X = ten2(), t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25]]); return buoch('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + ', ' + dt('ABC', X) + '. Biết AB = ' + t[0] + ' cm, AC = ' + t[1] + ' cm, BC = ' + t[2] + ' cm.', [X[0] + X[1] + ' = ' + b(t[0]) + ' cm', X[1] + X[2] + ' = ' + b(t[2]) + ' cm', 'Cạnh huyền của tam giác ' + X + ' dài ' + b(t[2]) + ' cm'], X[0] + X[1] + ' ứng với AB, ' + X[1] + X[2] + ' ứng với BC. Cạnh huyền là cạnh đối diện góc vuông ' + X[0] + ', đó là ' + X[1] + X[2] + '.', { v: haiVuong('ABC', X, '', ''), k: X }); }
  function a15_them() {
    var X = ten2(), k = rnd(0, 3), s = function (p, q) { return 'ABC'[p] + 'ABC'[q] + ' = ' + X[p] + X[q]; }, g = function (p) { return hat7('ABC'[p]) + ' = ' + hat7(X[p]); };
    var K = [['AB = ' + X[0] + X[1], 'hai cạnh góc vuông', s(0, 2), [s(1, 2), g(1), g(2)]], ['AB = ' + X[0] + X[1], 'cạnh góc vuông – góc nhọn kề', g(1), [g(2), s(0, 2), s(1, 2)]], ['BC = ' + X[1] + X[2], 'cạnh huyền – góc nhọn', pick([g(1), g(2)]), [s(0, 1), s(0, 2), g(0)]], ['BC = ' + X[1] + X[2], 'cạnh huyền – cạnh góc vuông', pick([s(0, 1), s(0, 2)]), [g(1), g(2), g(0)]]][k];
    return chon('Hai tam giác ABC và ' + X + ' vuông tại A và ' + X[0] + ', có ' + K[0] + '. Thêm điều kiện nào thì chúng bằng nhau theo trường hợp <b>' + K[1] + '</b>?', K[2], K[3], 'AB, AC là cạnh góc vuông; BC là cạnh huyền; góc B kề với cạnh AB. Trường hợp ' + K[1] + ' còn thiếu ' + K[2] + '.');
  }
  var a15_ds = ds7('Xếp các ý nói về tam giác vuông vào đúng nhóm:', ['Cạnh huyền là cạnh đối diện với góc vuông', 'Cạnh huyền là cạnh dài nhất của tam giác vuông', 'Cạnh huyền và một góc nhọn bằng nhau thì hai tam giác vuông bằng nhau', 'Hai cạnh góc vuông bằng nhau từng đôi thì hai tam giác vuông bằng nhau', 'Mỗi tam giác vuông có hai cạnh góc vuông'], ['Cạnh huyền là cạnh kề với góc vuông', 'Hai góc nhọn bằng nhau từng đôi là đủ để hai tam giác vuông bằng nhau', 'Mỗi tam giác vuông có hai cạnh huyền', 'Chỉ cần cạnh huyền bằng nhau là hai tam giác vuông bằng nhau', 'Tam giác vuông có hai góc vuông'], 'Góc vuông đã có sẵn, chỉ cần thêm hai yếu tố bằng nhau, trong đó phải có ít nhất một cạnh.');
  T7[15] = [a15_ten, a15_hinh, a15_canh, a15_them, a15_ds];

  /* ---------- Bài 16. Tam giác cân. Đường trung trực của đoạn thẳng ---------- */
  function veCan(a, v, g) { var T = tgCan(a); return veTG(T, v === undefined ? 'AB1,AC1' : v, g || ''); }
  function a16_canh() { var c = rnd(4, 20), d = rnd(3, Math.min(c + 5, 2 * c - 1)), t = rnd(0, 1); return t ? sod('Tam giác ABC cân tại A, AB = ' + c + ' cm. Cạnh AC dài bao nhiêu?', c, 'cm', 'Tam giác cân tại A thì hai cạnh bên bằng nhau: AC = AB = ' + c + ' cm.', veCan(rnd(20, 45) * 2), { key: 'a16c' + c }) : buoch('Tam giác ABC cân tại A, AB = ' + c + ' cm, BC = ' + d + ' cm.', ['AC = ' + b(c) + ' cm', 'Chu vi tam giác: ' + b(2 * c + d) + ' cm'], 'Hai cạnh bên bằng nhau: AC = AB = ' + c + ' cm. Chu vi: ' + c + ' + ' + c + ' + ' + d + ' = ' + (2 * c + d) + ' (cm).', { v: veCan(rnd(20, 45) * 2) }); }
  function a16_dinh() { var c = rnd(25, 75), t = rnd(0, 1); if (c === 60) return a16_dinh(); return t ? sod('Tam giác ABC cân tại A, góc B = ' + c + '°. Tính góc A.', 180 - 2 * c, '°', 'Góc C = góc B = ' + c + '°. Góc A = 180° − 2 · ' + c + '° = ' + (180 - 2 * c) + '°.', veCan(180 - 2 * c, undefined, 'ABC=' + c + '°;BAC=?'), { key: 'a16d' + c }) : sod('Tam giác ABC cân tại A, góc B = ' + c + '°. Tính góc C.', c, '°', 'Tam giác cân có hai góc ở đáy bằng nhau: góc C = góc B = ' + c + '°.', veCan(180 - 2 * c, undefined, 'ABC=' + c + '°;ACB=?'), { key: 'a16e' + c }); }
  function a16_gi() {
    var K = pick([['AB = AC và góc A = 60°', 0, 'Tam giác cân có một góc 60° là tam giác đều.'], ['AB = BC = CA', 0, 'Ba cạnh bằng nhau là tam giác đều.'], ['ba góc đều bằng 60°', 0, 'Ba góc bằng nhau là tam giác đều.'], ['góc B = góc C = ' + rnd(50, 58) + '°', 1, 'Hai góc B và C bằng nhau nên tam giác cân tại A.'], ['AB = AC và góc A = ' + rnd(70, 85) + '°', 1, 'AB = AC nên tam giác cân tại A. Góc A khác 60° nên không phải tam giác đều. Góc A khác 90° nên không vuông.'], ['BA = BC và góc B = ' + rnd(30, 50) + '°', 2, 'Hai cạnh BA, BC cùng xuất phát từ B nên tam giác cân tại B.'], ['góc A = góc C = ' + rnd(35, 44) + '°', 2, 'Hai góc A và C bằng nhau nên tam giác cân tại B.'], ['AB = AC và góc A = 90°', 3, 'Có góc vuông tại A và hai cạnh góc vuông bằng nhau: tam giác vuông cân tại A.'], ['góc A = 90° và góc B = 45°', 3, 'Góc C = 90° − 45° = 45° = góc B nên tam giác vuông cân tại A.']]);
    return thu('Tam giác ABC có ' + K[0] + '. Đó là tam giác gì?', ['Tam giác đều', 'Tam giác cân tại A, không đều, không vuông', 'Tam giác cân tại B, không đều', 'Tam giác vuông cân tại A'], K[1], K[2], { l: 'list' });
  }
  function a16_tt() { var m = rnd(4, 20), h = rnd(2, m - 1), t = rnd(0, 1), v = V('hh', 'A:-74:0:bl,B:74:0:br,M:0:-80:r.,H:0:0:br', 'AB;MA-;MB-;MH~:d', 'AH1,HB1', 'MHB=r'); return t ? sod('Đường thẳng d là đường trung trực của đoạn thẳng AB, điểm M thuộc d. Biết MA = ' + m + ' cm. Tính MB.', m, 'cm', 'Mọi điểm trên đường trung trực của AB đều cách đều hai đầu A và B: MB = MA = ' + m + ' cm.', v, { key: 'a16t' + m }) : buoch('Đường thẳng d là đường trung trực của AB, cắt AB tại H. Biết AB = ' + 2 * h + ' cm, MA = ' + m + ' cm.', ['AH = HB = ' + b(h) + ' cm', 'Góc MHB = ' + dd(90), 'MB = ' + b(m) + ' cm'], 'Đường trung trực đi qua trung điểm của AB và vuông góc với AB. Điểm M trên đường trung trực cách đều A và B.', { v: v }); }
  var a16_ds = ds7('Xếp các ý nói về tam giác cân và đường trung trực vào đúng nhóm:', ['Tam giác cân có hai góc ở đáy bằng nhau', 'Tam giác đều có ba góc 60°', 'Tam giác cân có một góc 60° là tam giác đều', 'Đường trung trực của AB vuông góc với AB tại trung điểm', 'Điểm cách đều A và B nằm trên đường trung trực của AB', 'Tam giác vuông cân có hai góc 45°'], ['Tam giác cân nào cũng là tam giác đều', 'Tam giác cân tại A có góc A bằng góc B', 'Đường trung trực của AB đi qua điểm A', 'Đường thẳng nào qua trung điểm của AB cũng là đường trung trực', 'Tam giác cân luôn có một góc vuông', 'Hai góc ở đáy của tam giác cân có thể là góc tù'], 'Đường trung trực phải có đủ hai điều: đi qua trung điểm và vuông góc. Tam giác cân tại A thì hai góc bằng nhau là góc B và góc C.');
  T7[16] = [a16_canh, a16_dinh, a16_gi, a16_tt, a16_ds];

  /* ---------- Bài 17. Thu thập và phân loại dữ liệu ---------- */
  var SO17 = DL17.filter(function (x) { return x[1] === 0; }).map(function (x) { return x[0]; }).concat(['Chiều cao (cm) của mỗi bạn', 'Số trang của mỗi quyển sách', 'Lượng mưa (mm) mỗi tháng', 'Số bàn thắng mỗi trận', 'Giá tiền của mỗi món ăn', 'Thời gian chạy 60 m']), CHU17 = ['Màu sắc yêu thích', 'Tên môn thể thao yêu thích', 'Nơi sinh của mỗi bạn', 'Phương tiện đến trường', 'Tên món ăn sáng', 'Loại cây trong vườn trường', 'Tên con vật nuôi trong nhà', 'Nghề các bạn muốn làm', 'Tên ca sĩ yêu thích'], TT17 = ['Xếp loại: tốt, khá, đạt, chưa đạt', 'Mức độ: rất thích, thích, không thích', 'Huy chương: vàng, bạc, đồng', 'Cỡ áo: S, M, L, XL', 'Độ cay: không cay, cay ít, cay nhiều', 'Bậc học: tiểu học, THCS, THPT', 'Tốc độ mạng: chậm, trung bình, nhanh'];
  function a17_so() { var k = rnd(2, 3); return nhom('Dữ liệu nào là số liệu (dữ liệu là số)?', ['Là số', 'Không phải là số'], lay(SO17, k).map(function (x) { return [x, 0]; }).concat(lay(CHU17.concat(TT17), 5 - k).map(function (x) { return [x, 1]; })), 'Đo hoặc đếm rồi ghi bằng số thì là số liệu. Tên gọi, màu sắc, xếp loại thì không phải là số.'); }
  function a17_thuTu() { var k = rnd(2, 3); return nhom('Các dữ liệu sau đều không phải là số. Dữ liệu nào sắp xếp được theo thứ tự?', ['Sắp thứ tự được', 'Không sắp được'], lay(TT17, k).map(function (x) { return [x, 0]; }).concat(lay(CHU17, 5 - k).map(function (x) { return [x, 1]; })), 'Xếp loại, mức độ, cỡ áo, huy chương có bậc cao, bậc thấp nên sắp được thứ tự. Màu sắc, tên gọi, nơi chốn thì không có bậc cao, bậc thấp.'); }
  var CACH17 = [['Hỏi trực tiếp hoặc phát phiếu', ['Món ăn sáng yêu thích của các bạn', 'Số người trong gia đình mỗi bạn', 'Ý kiến của phụ huynh về giờ tan học', 'Cuốn sách các bạn thích nhất']], ['Quan sát và đếm', ['Số xe đi qua cổng trường trong 10 phút', 'Số lần mỗi đội sút bóng trong trận đấu', 'Số khách vào cửa hàng buổi sáng', 'Các loài chim đậu ở vườn trường']], ['Làm thí nghiệm, theo dõi', ['Số ngày để hạt đậu nảy mầm', 'Số lần được mặt ngửa khi tung đồng xu 50 lần', 'Thời gian viên đá tan trong cốc nước', 'Chiều cao cây đậu sau mỗi tuần']], ['Tra sách, báo, trang mạng tin cậy', ['Dân số của các tỉnh, thành phố', 'Chiều dài các con sông lớn', 'Diện tích các nước Đông Nam Á', 'Nhiệt độ trung bình của Hà Nội 10 năm qua']]];
  function a17_cach() { return noi('Nối mỗi dữ liệu với cách thu thập phù hợp nhất:', shuffle(CACH17.map(function (x) { return [pick(x[1]), x[0]]; })), 'Phải hỏi mới biết thì phỏng vấn, phát phiếu. Tự nhìn thấy thì quan sát. Phải tạo ra để theo dõi thì làm thí nghiệm. Số liệu lớn đã có người công bố thì tra cứu.'); }
  function a17_dem() {
    var T = pick([['con vật yêu thích', ['Chó', 'Mèo', 'Cá'], 'bạn'], ['môn học yêu thích', ['Toán', 'Văn', 'Sử'], 'bạn'], ['nước uống đã bán', ['Cam', 'Chanh', 'Dừa'], 'cốc'], ['xếp loại bài làm', ['Tốt', 'Khá', 'Đạt'], 'bài'], ['cỡ áo đã đặt', ['S', 'M', 'L'], 'áo']]), n, L = []; do { n = [rnd(2, 6), rnd(2, 6), rnd(2, 6)]; } while (new Set(n).size < 3); n.forEach(function (x, i) { for (var j = 0; j < x; j++) L.push(T[1][i]); }); L = shuffle(L);
    return buoch('Dãy dữ liệu về ' + T[0] + ' được ghi lại trong khung. Đếm và lập bảng thống kê:', T[1].map(function (x, i) { return x + ': ' + b(n[i]) + ' ' + T[2]; }).concat(['Tất cả: ' + b(L.length) + ' ' + T[2]]), 'Đếm từng loại, mỗi lần đếm thì đánh dấu lại để khỏi sót. Cộng lại: ' + n.join(' + ') + ' = ' + L.length + ', đúng bằng số dữ liệu trong khung.', { v: khung(L.join(', ')) });
  }
  function a17_bang() {
    var T = pick([['Số sách mỗi tổ góp cho thư viện', ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], 'cuốn', 12, 45], ['Số cây mỗi lớp trồng được', ['7A', '7B', '7C', '7D'], 'cây', 15, 60], ['Số vé bán được mỗi ngày', ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm'], 'vé', 40, 120]]), n; do { n = [0, 1, 2, 3].map(function () { return rnd(T[3], T[4]); }); } while (new Set(n).size < 4); var M = Math.max.apply(null, n), m = Math.min.apply(null, n), s = n[0] + n[1] + n[2] + n[3];
    return buoch('Bảng sau ghi ' + T[0].charAt(0).toLowerCase() + T[0].slice(1) + '.', ['Nhiều nhất: ' + b(M) + ' ' + T[2], 'Ít nhất: ' + b(m) + ' ' + T[2], 'Nhiều nhất hơn ít nhất: ' + b(M - m) + ' ' + T[2], 'Tổng cộng: ' + b(s) + ' ' + T[2]], 'Số lớn nhất là ' + M + ', số bé nhất là ' + m + ', hơn nhau ' + M + ' − ' + m + ' = ' + (M - m) + '. Tổng: ' + n.join(' + ') + ' = ' + s + '.', { v: bangSL([T[1], n.map(String)]) });
  }
  function a17_la() {
    var T = pick([['Tuổi của năm bạn lớp 7', 12, 13, [21, 31, 2, 121], 'tuổi', 'học sinh lớp 7 khoảng 12, 13 tuổi'], ['Điểm kiểm tra (thang điểm 10) của năm bạn', 5, 10, [18, 75, 90], 'điểm', 'thang điểm 10 thì không có điểm lớn hơn 10'], ['Số anh chị em ruột của năm bạn', 0, 3, [35, 40, 52], 'người', 'một bạn không thể có nhiều anh chị em ruột đến thế'], ['Số ngày của 5 tháng trong năm', 30, 31, [13, 41, 300], 'ngày', 'mỗi tháng có từ 28 đến 31 ngày']]), y = pick(T[3]), L = [0, 1, 2, 3].map(function () { return rnd(T[1], T[2]); }); L.splice(rnd(0, 4), 0, y);
    return sod(T[0] + ' được ghi: <b>' + L.join('; ') + '</b>. Số nào ghi nhầm?', y, '', 'Ta biết ' + T[5] + '. Số ' + y + ' không hợp lí nên đã ghi nhầm.', '', { key: 'a17l' + L.join() });
  }
  var a17_ds = ds7('Xếp các ý nói về dữ liệu vào đúng nhóm:', ['Dữ liệu là số còn gọi là số liệu', 'Màu sắc yêu thích không phải là số liệu', 'Có dữ liệu không phải là số nhưng vẫn sắp được thứ tự', 'Có thể thu thập dữ liệu bằng cách quan sát', 'Mẫu điều tra cần có đủ các nhóm người cần tìm hiểu'], ['Mọi dữ liệu đều là số', 'Xếp loại tốt, khá, đạt là số liệu', 'Chỉ có một cách thu thập dữ liệu là phát phiếu', 'Muốn biết ý kiến cả trường thì chỉ cần hỏi nhóm bạn thân', 'Dữ liệu ghi nhầm vẫn cho kết luận đúng'], 'Dữ liệu có thể là số hoặc không phải là số. Muốn kết luận đúng thì dữ liệu phải đúng và người được hỏi phải đại diện cho cả nhóm.');
  T7[17] = [a17_so, a17_thuTu, a17_cach, a17_dem, a17_bang, a17_la, a17_ds];

  /* ---------- Bài 18. Biểu đồ hình quạt tròn ---------- */
  function a18_lon() { var C = pick(CD18), L = phanTram(4), t = rnd(0, 1), k = L.indexOf(t ? Math.max.apply(null, L) : Math.min.apply(null, L)); return thu('Biểu đồ cho biết tỉ lệ ' + C[0] + '. Phần nào chiếm tỉ lệ <b>' + (t ? 'lớn nhất' : 'nhỏ nhất') + '</b>?', C[1], k, 'Phần “' + C[1][k] + '” chiếm ' + L[k] + '%, ' + (t ? 'lớn' : 'nhỏ') + ' nhất trong bốn phần.', { v: quat(C, L), k: C[0] + L.join() }); }
  function a18_thieu() { var C = pick(CD18), n = rnd(3, 4), L = phanTram(n), k = rnd(0, n - 1), D0 = [C[0], C[1].slice(0, n)], K = L.filter(function (x, i) { return i !== k; }); return sod('Biểu đồ cho biết tỉ lệ ' + C[0] + '. Phần “' + C[1][k] + '” chiếm bao nhiêu phần trăm?', L[k], '%', 'Cả hình tròn là 100%: 100% − ' + K.join('% − ') + '% = ' + L[k] + '%.', quat(D0, L, k), { key: 'a18t' + C[0] + k + L.join() }); }
  function a18_hon() { var C = pick(CD18), L = phanTram(4), i, j; do { i = rnd(0, 3); j = rnd(0, 3); } while (L[i] <= L[j]); return buoch('Biểu đồ cho biết tỉ lệ ' + C[0] + '.', ['“' + C[1][i] + '” chiếm ' + b(L[i]) + '%, “' + C[1][j] + '” chiếm ' + b(L[j]) + '%', '“' + C[1][i] + '” hơn “' + C[1][j] + '” ' + b(L[i] - L[j]) + '%', 'Hai phần này chiếm tất cả ' + b(L[i] + L[j]) + '%'], 'Đọc hai số trên biểu đồ rồi trừ và cộng: ' + L[i] + ' − ' + L[j] + ' = ' + (L[i] - L[j]) + '; ' + L[i] + ' + ' + L[j] + ' = ' + (L[i] + L[j]) + '.', { v: quat(C, L), k: L.join() }); }
  function a18_xep() { var C = pick(CD18), L = phanTram(4), t = rnd(0, 1), K = C[1].map(function (x, i) { return [x, L[i]]; }).sort(function (x, y) { return t ? y[1] - x[1] : x[1] - y[1]; }); return xep('Biểu đồ cho biết tỉ lệ ' + C[0] + '. Xếp các phần theo tỉ lệ <b>từ ' + (t ? 'lớn đến bé' : 'bé đến lớn') + '</b>:', K.map(function (x) { return x[0]; }), 'Đọc số phần trăm rồi so sánh: ' + K.map(function (x) { return x[0] + ' ' + x[1] + '%'; }).join(t ? ' > ' : ' < ') + '.', { visual: quat(C, L), key: 'a18x' + C[0] + t + L.join() }); }
  var a18_phan = noi7('Nối mỗi phần của hình tròn với số phần trăm:', [['Cả hình tròn', '100%'], ['Nửa hình tròn', '50%'], ['Một phần tư hình tròn', '25%'], ['Ba phần tư hình tròn', '75%'], ['Một phần năm hình tròn', '20%'], ['Một phần mười hình tròn', '10%'], ['Hai phần năm hình tròn', '40%'], ['Ba phần mười hình tròn', '30%'], ['Một phần hai mươi hình tròn', '5%'], ['Bốn phần năm hình tròn', '80%']], 'Cả hình tròn là 100%. Một phần tư là 100% : 4 = 25%, một phần năm là 100% : 5 = 20%, một phần mười là 100% : 10 = 10%.');
  function a18_ds() {
    var C = pick(CD18), L = phanTram(4), D1 = [], S1 = [], i, j, M = L.indexOf(Math.max.apply(null, L)), m = L.indexOf(Math.min.apply(null, L)); D1.push('Bốn phần cộng lại bằng 100%'); D1.push(C[1][M] + ' chiếm tỉ lệ lớn nhất'); D1.push(C[1][m] + ' chiếm tỉ lệ nhỏ nhất'); S1.push(C[1][m] + ' chiếm tỉ lệ lớn nhất'); S1.push(C[1][M] + ' chiếm tỉ lệ nhỏ nhất');
    for (i = 0; i < 4; i++) { D1.push(C[1][i] + ' chiếm ' + L[i] + '%'); S1.push(C[1][i] + ' chiếm ' + (L[i] + pick([5, 10])) + '%'); for (j = 0; j < 4; j++) if (L[i] > L[j]) { D1.push(C[1][i] + ' nhiều hơn ' + C[1][j]); S1.push(C[1][j] + ' nhiều hơn ' + C[1][i]); } }
    var k = rnd(2, 3); return nhom('Dựa vào biểu đồ về ' + C[0] + ', xếp các câu vào đúng nhóm:', ['Đúng', 'Sai'], lay(D1, k).map(function (x) { return [x, 0]; }).concat(lay(S1, 5 - k).map(function (x) { return [x, 1]; })), 'Đọc biểu đồ: ' + C[1].map(function (x, i) { return x + ' ' + L[i] + '%'; }).join(', ') + '.', { visual: quat(C, L), key: 'a18d' + C[0] + L.join() });
  }
  T7[18] = [a18_lon, a18_thieu, a18_hon, a18_xep, a18_phan, a18_ds];

  /* ---------- Bài 19. Biểu đồ đoạn thẳng ---------- */
  function a19_doc() { var X = dayDL(), i = rnd(0, 4), j; do { j = rnd(0, 4); } while (j === i); return buoch('Biểu đồ: ' + X.C[0] + '. Đọc giá trị:', [cl(X.t(i)) + ': ' + b(X.L[i]) + ' ' + X.C[2], cl(X.t(j)) + ': ' + b(X.L[j]) + ' ' + X.C[2]], 'Từ mỗi mốc ở trục ngang, đi thẳng lên gặp chấm tròn rồi đọc số ở chấm đó.', { v: lineChart(X.T, X.L), k: X.L.join() }); }
  function a19_max() { var X = dayDL(), t = rnd(0, 1), k = X.L.indexOf(t ? Math.max.apply(null, X.L) : Math.min.apply(null, X.L)); return chon('Biểu đồ: ' + X.C[0] + '. Giá trị <b>' + (t ? 'lớn nhất' : 'nhỏ nhất') + '</b> ở mốc nào?', cl(X.t(k)), lay([0, 1, 2, 3, 4].filter(function (i) { return i !== k; }), 3).map(function (i) { return cl(X.t(i)); }), 'Tìm chấm tròn ở ' + (t ? 'cao' : 'thấp') + ' nhất: ' + X.t(k) + ' là ' + X.L[k] + ' ' + X.C[2] + '.', { v: lineChart(X.T, X.L), k: X.L.join() }); }
  function a19_tang() { var X = dayDL(), K = doiThay(X), t = K.filter(function (x) { return x[0] > 0; }).length; if (t < 1 || t > 3) return a19_tang(); return nhom('Biểu đồ: ' + X.C[0] + '. Trong mỗi khoảng sau, giá trị tăng hay giảm?', ['Tăng', 'Giảm'], K.map(function (x) { return ['Từ ' + x[1].replace(/^lúc /, '') + ' đến ' + x[2].replace(/^lúc /, ''), x[0] > 0 ? 0 : 1]; }), 'Nhìn từ trái sang phải: đoạn thẳng đi lên là tăng, đi xuống là giảm. ' + K.map(function (x) { return cl(x[1]) + ' đến ' + x[2] + (x[0] > 0 ? ' tăng ' : ' giảm ') + Math.abs(x[0]); }).join('; ') + '.', { visual: lineChart(X.T, X.L), key: 'a19t' + X.C[0] + X.L.join() }); }
  function a19_hieu() { var X = dayDL(), i = rnd(0, 3), x = X.L[i], y = X.L[i + 1]; return buoch('Biểu đồ: ' + X.C[0] + '. So sánh hai mốc liền nhau:', [cl(X.t(i)) + ': ' + b(x) + ' ; ' + X.t(i + 1) + ': ' + b(y), 'Từ mốc trước đến mốc sau, giá trị ' + (y > x ? 'tăng' : 'giảm') + ' ' + b(Math.abs(y - x)) + ' ' + X.C[2]], 'Lấy số lớn trừ số bé: ' + Math.max(x, y) + ' − ' + Math.min(x, y) + ' = ' + Math.abs(y - x) + ' (' + X.C[2] + ').', { v: lineChart(X.T, X.L), k: X.L.join() }); }
  function a19_bang() { var X = dayDL(); return buoch('Biểu đồ: ' + X.C[0] + '. Lập bảng số liệu từ biểu đồ:', X.L.map(function (x, i) { return cl(X.t(i)) + ': ' + b(x); }), 'Đọc lần lượt 5 chấm tròn từ trái sang phải: ' + X.L.join('; ') + '.', { v: lineChart(X.T, X.L), k: X.L.join() }); }
  function a19_ds() {
    var X = dayDL(), n = X.L, M = n.indexOf(Math.max.apply(null, n)), m = n.indexOf(Math.min.apply(null, n)), D1 = ['Giá trị lớn nhất là ' + n[M], 'Giá trị nhỏ nhất là ' + n[m], cl(X.t(M)) + ' có giá trị lớn nhất', cl(X.t(m)) + ' có giá trị nhỏ nhất'], S1 = [cl(X.t(m)) + ' có giá trị lớn nhất', cl(X.t(M)) + ' có giá trị nhỏ nhất', 'Giá trị luôn tăng từ đầu đến cuối', 'Giá trị luôn giảm từ đầu đến cuối'], K = doiThay(X), g = K.filter(function (x) { return x[0] > 0; }).length; if (g < 1 || g > 3) return a19_ds();
    K.forEach(function (x) { var s = 'Từ ' + x[1].replace(/^lúc /, '') + ' đến ' + x[2].replace(/^lúc /, ''); D1.push(s + ' giá trị ' + (x[0] > 0 ? 'tăng' : 'giảm')); S1.push(s + ' giá trị ' + (x[0] > 0 ? 'giảm' : 'tăng')); });
    var k = rnd(2, 3); return nhom('Biểu đồ: ' + X.C[0] + '. Xếp các câu vào đúng nhóm:', ['Đúng', 'Sai'], lay(D1, k).map(function (x) { return [x, 0]; }).concat(lay(S1, 5 - k).map(function (x) { return [x, 1]; })), 'Các giá trị lần lượt là ' + n.join('; ') + '. Chấm cao nhất là giá trị lớn nhất, đoạn đi lên là tăng, đoạn đi xuống là giảm.', { visual: lineChart(X.T, X.L), key: 'a19d' + X.C[0] + n.join() });
  }
  T7[19] = [a19_doc, a19_max, a19_tang, a19_hieu, a19_bang, a19_ds];
  /* ===== 🌱 TOÁN 7, MỨC 1: THÊM DẠNG CÂU, BÀI 20 ĐẾN 37 (tiếp p21.js; cuối tệp là đoạn nối vào REG) ===== */

  /* ---------- Bài 20. Tỉ lệ thức ---------- */
  function a20_tich() { var L = boBon(); return buoch('Cho tỉ lệ thức ' + tls(L[0], L[1], L[2], L[3]) + '. Tính hai tích chéo:', [L[0] + ' · ' + L[3] + ' = ' + b(L[0] * L[3]), L[1] + ' · ' + L[2] + ' = ' + b(L[1] * L[2])], 'Trong một tỉ lệ thức, hai tích chéo luôn bằng nhau. Ở đây cả hai tích cùng bằng ' + L[0] * L[3] + '.'); }
  function a20_co() {
    var k = rnd(2, 3), A = [], C = [], L, d, t = function (M) { return M[0] + ' : ' + M[1] + ' và ' + M[2] + ' : ' + M[3]; }, co = function (K, M) { return K.some(function (x) { return t(x) === t(M); }); };
    while (A.length < k) { L = boBon(); if (!co(A, L)) A.push(L); }
    while (C.length < 5 - k) { L = boBon(); d = L[3] + pick([-1, 1, 2]); if (d > 1 && L[0] * d !== L[1] * L[2] && L[2] !== d) { L = [L[0], L[1], L[2], d]; if (!co(C, L)) C.push(L); } }
    return nhom('Hai tỉ số trong mỗi thẻ có lập thành tỉ lệ thức không?', ['Có', 'Không'], A.map(function (x) { return [t(x), 0]; }).concat(C.map(function (x) { return [t(x), 1]; })), 'Hai tỉ số bằng nhau thì lập thành tỉ lệ thức. Thử bằng tích chéo: ' + t(A[0]) + ' có ' + A[0][0] + ' · ' + A[0][3] + ' = ' + A[0][1] + ' · ' + A[0][2] + ' nên lập được; ' + t(C[0]) + ' có ' + C[0][0] + ' · ' + C[0][3] + ' = ' + C[0][0] * C[0][3] + ', còn ' + C[0][1] + ' · ' + C[0][2] + ' = ' + C[0][1] * C[0][2] + ' nên không lập được.');
  }
  function a20_noi() { var L = [], z = 0, p, s, x; while (L.length < 4 && z++ < 300) { p = nguyenTo(8); s = rnd(2, 7); x = [p[0] * s + ' : ' + p[1] * s, p[0] + ' : ' + p[1]]; if (!L.some(function (y) { return y[1] === x[1] || y[0] === x[0]; })) L.push(x); } return noi('Nối hai tỉ số bằng nhau:', L, 'Chia cả hai số của tỉ số cho cùng một số: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a20_gon() { var p = nguyenTo(9), s = rnd(2, 9), q = nguyenTo(7), t = rnd(2, 6); return buoch('Viết mỗi tỉ số thành tỉ số của hai số nguyên gọn nhất:', [p[0] * s + ' : ' + p[1] * s + ' = ' + b(p[0]) + ' : ' + b(p[1]), vn(r2(q[0] * t / 10)) + ' : ' + vn(r2(q[1] * t / 10)) + ' = ' + b(q[0]) + ' : ' + b(q[1])], 'Dòng 1: chia cả hai số cho ' + s + '. Dòng 2: nhân cả hai số với 10 được ' + q[0] * t + ' : ' + q[1] * t + ', rồi chia cả hai cho ' + t + '.'); }
  function a20_x() { var L = boBon(), k = rnd(0, 3), T = L.slice(), M = [0, 1, 2, 3].filter(function (i) { return i !== k && i !== 3 - k; }), P = L[M[0]] * L[M[1]]; T[k] = 'x'; return buoch('Tìm x, biết ' + tls(T[0], T[1], T[2], T[3]) + ':', ['x · ' + L[3 - k] + ' = ' + L[M[0]] + ' · ' + L[M[1]] + ' = ' + b(P), 'x = ' + b(L[k])], 'Hai tích chéo bằng nhau nên x · ' + L[3 - k] + ' = ' + P + '. Vậy x = ' + P + ' : ' + L[3 - k] + ' = ' + L[k] + '.'); }
  function a20_lap() { var L = boBon(); return buoch('Từ đẳng thức ' + L[0] + ' · ' + L[3] + ' = ' + L[1] + ' · ' + L[2] + ', dùng đủ bốn số để lập tỉ lệ thức:', [FR(L[0], L[1]) + ' = ' + op(L[2], L[3]), FR(L[0], L[2]) + ' = ' + op(L[1], L[3])], 'Hai số trong cùng một tích phải nằm chéo nhau: ' + L[0] + ' chéo với ' + L[3] + ', ' + L[1] + ' chéo với ' + L[2] + '.'); }
  var a20_ds = ds7('Xếp các ý nói về tỉ lệ thức vào đúng nhóm:', ['Tỉ lệ thức là đẳng thức của hai tỉ số', '2 : 3 = 4 : 6 là một tỉ lệ thức', 'Trong tỉ lệ thức, hai tích chéo bằng nhau', 'Tỉ số của 4 và 6 bằng tỉ số của 2 và 3', 'Từ 2 · 6 = 3 · 4 lập được 2 : 3 = 4 : 6'], ['2 : 3 = 6 : 4 là một tỉ lệ thức', 'Hai tỉ số nào cũng lập được tỉ lệ thức', 'Tỉ số 1 : 2 bằng tỉ số 2 : 1', 'Từ 2 · 6 = 3 · 4 lập được 2 : 6 = 3 : 4', 'Tỉ số 3 : 5 bằng tỉ số 5 : 7'], 'Tính tích chéo để thử: 2 · 6 = 3 · 4 = 12 nên 2 : 3 = 4 : 6. Còn 2 : 3 và 6 : 4 có 2 · 4 = 8, 3 · 6 = 18 nên không bằng nhau.');
  T7[20] = [a20_tich, a20_co, a20_noi, a20_gon, a20_x, a20_lap, a20_ds];

  /* ---------- Bài 21. Tính chất của dãy tỉ số bằng nhau ---------- */
  function a21_tong() { var p = nguyenTo(8), k = rnd(2, 9), s = p[0] + p[1]; return buoch('Tìm x và y, biết ' + FR('x', p[0]) + ' = ' + FR('y', p[1]) + ' và x + y = ' + s * k + ':', [FR('x', p[0]) + ' = ' + FR('y', p[1]) + ' = ' + FR('x + y', b(s)) + ' = ' + b(k), 'x = ' + b(p[0] * k) + ' ; y = ' + b(p[1] * k)], 'Cộng hai tử số và cộng hai mẫu số: ' + s * k + ' : ' + s + ' = ' + k + '. Vậy x = ' + p[0] + ' · ' + k + ' = ' + p[0] * k + ', y = ' + p[1] + ' · ' + k + ' = ' + p[1] * k + '.'); }
  function a21_hieu() { var p = nguyenTo(9), k = rnd(2, 9), d; if (p[0] < p[1]) p.reverse(); d = p[0] - p[1]; if (d < 2) return a21_hieu(); return buoch('Tìm x và y, biết ' + FR('x', p[0]) + ' = ' + FR('y', p[1]) + ' và x − y = ' + d * k + ':', [FR('x', p[0]) + ' = ' + FR('y', p[1]) + ' = ' + FR('x − y', b(d)) + ' = ' + b(k), 'x = ' + b(p[0] * k) + ' ; y = ' + b(p[1] * k)], 'Biết hiệu x − y thì trừ hai mẫu số: ' + p[0] + ' − ' + p[1] + ' = ' + d + '. ' + d * k + ' : ' + d + ' = ' + k + '. Vậy x = ' + p[0] * k + ', y = ' + p[1] * k + '.'); }
  function a21_chia() { var n = hai(), p = nguyenTo(7), k = rnd(2, 9), s = p[0] + p[1], T = pick(['viên bi', 'cái kẹo', 'nhãn vở', 'bông hoa']); return buoch('Chia ' + s * k + ' ' + T + ' cho ' + n[0] + ' và ' + n[1] + ' theo tỉ lệ ' + p[0] + ' : ' + p[1] + '.', ['Tổng số phần bằng nhau: ' + b(s), 'Mỗi phần: ' + b(k) + ' ' + T, n[0] + ' được ' + b(p[0] * k) + ', ' + n[1] + ' được ' + b(p[1] * k) + ' ' + T], n[0] + ' được ' + p[0] + ' phần, ' + n[1] + ' được ' + p[1] + ' phần, tất cả ' + s + ' phần. Mỗi phần: ' + s * k + ' : ' + s + ' = ' + k + '. Vậy ' + n[0] + ' được ' + p[0] * k + ', ' + n[1] + ' được ' + p[1] * k + '.'); }
  function a21_viet() { var p = lay([2, 3, 4, 5, 6, 7, 8, 9], 3), f3 = function (u, v) { return ['x', 'y', 'z'].map(function (c, i) { return u ? v[i] + c : FR(c, v[i]); }).join(' = '); }; return chon('Ba số x, y, z tỉ lệ với ' + p.join('; ') + '. Dãy tỉ số nào viết đúng?', f3(0, p), [f3(1, p), f3(0, [p[1], p[0], p[2]]), f3(0, [p[2], p[1], p[0]])], 'x tỉ lệ với ' + p[0] + ', y với ' + p[1] + ', z với ' + p[2] + ' nên lấy từng số chia cho số tương ứng của nó.', { h: 1, l: 'list' }); }
  function a21_noi() { var L = [], z = 0, p, k, s; while (L.length < 4 && z++ < 300) { p = nguyenTo(6); k = rnd(2, 6); s = ['x : y = ' + p[0] + ' : ' + p[1] + ', x + y = ' + (p[0] + p[1]) * k, 'x = ' + p[0] * k + ', y = ' + p[1] * k]; if (!L.some(function (y) { return y[1] === s[1] || y[0] === s[0]; })) L.push(s); } return noi('Nối điều đã biết với hai số x, y tìm được:', L, 'Lấy tổng x + y chia cho tổng số phần để biết một phần. Ví dụ ' + L[0][0] + ' thì ' + L[0][1] + '.'); }
  function a21_ba() { var p = pick([[2, 3, 4], [2, 3, 5], [3, 4, 5], [1, 2, 3], [1, 2, 4], [2, 5, 7], [2, 5, 3], [4, 3, 2], [5, 4, 6], [3, 7, 5]]), k = rnd(2, 8), s = p[0] + p[1] + p[2]; return buoch('Tìm x, y, z, biết ' + FR('x', p[0]) + ' = ' + FR('y', p[1]) + ' = ' + FR('z', p[2]) + ' và x + y + z = ' + s * k + ':', ['Mỗi tỉ số bằng ' + s * k + ' : ' + b(s) + ' = ' + b(k), 'x = ' + b(p[0] * k) + ' ; y = ' + b(p[1] * k) + ' ; z = ' + b(p[2] * k)], 'Cộng cả ba mẫu số: ' + p.join(' + ') + ' = ' + s + '. ' + s * k + ' : ' + s + ' = ' + k + '. Nhân ' + k + ' với từng mẫu số: ' + p.map(function (x) { return x * k; }).join('; ') + '.'); }
  var a21_ds = ds7('Xếp các ý nói về dãy tỉ số bằng nhau vào đúng nhóm:', ['x/2 = y/3 và x + y = 10 thì x = 4', 'x/5 = y/2 và x − y = 9 thì y = 6', 'x : y = 3 : 4 thì x/3 = y/4', 'x/2 = y/3 = 4 thì x = 8', 'x, y, z tỉ lệ với 2; 3; 5 nghĩa là x/2 = y/3 = z/5'], ['x/2 = y/3 và x + y = 10 thì x = 5', 'Biết x − y thì phải cộng hai mẫu số', 'x : y = 3 : 4 thì x/4 = y/3', 'x/2 = y/3 = 4 thì x = 2', 'x/2 = y/3 thì x + y luôn bằng 5'], 'Cộng (hoặc trừ) các tử số thì cũng cộng (hoặc trừ) các mẫu số tương ứng. Biết tỉ số chung thì nhân với mẫu số để tìm từng số.');
  T7[21] = [a21_tong, a21_hieu, a21_chia, a21_viet, a21_noi, a21_ba, a21_ds];

  /* ---------- Bài 22. Đại lượng tỉ lệ thuận ---------- */
  function hs22() { var k; do { k = pick([rnd(2, 12), -rnd(2, 12), rnd(2, 25) / 10, -rnd(2, 25) / 10]); } while (k === 1 || k === -1); return r2(k); }
  function a22_heSo() { var a = hs22(), c, d = rnd(2, 9); do { c = hs22(); } while (c === a); return buoc('Viết hệ số tỉ lệ trong mỗi trường hợp:', ['y = ' + vn(a) + 'x: hệ số tỉ lệ là ' + b(a), 'y = ' + vn(c) + 'x: hệ số tỉ lệ là ' + b(c), 'Mỗi quyển vở giá ' + d + ' nghìn đồng, x quyển hết y nghìn đồng: hệ số tỉ lệ là ' + b(d)], 'Khi y = kx (k khác 0) thì y tỉ lệ thuận với x theo hệ số tỉ lệ k. Mua vở: y = ' + d + 'x nên k = ' + d + '.', { comma: 1 }); }
  function a22_y() { var k = khac0(-9, 9), X = lay([2, 3, 4, 5, 6, 7, 8, 10, -1, -2, -3], 3); if (Math.abs(k) === 1) return a22_y(); return buoc('Cho y = ' + vn(k) + 'x. Tính y:', X.map(function (x) { return 'x = ' + vn(x) + ' thì y = ' + b(k * x); }), 'Thay x rồi nhân với ' + vn(k) + ': ' + X.map(function (x) { return vn(k) + ' · ' + ngoac(x) + ' = ' + vn(k * x); }).join('; ') + '.'); }
  function a22_k() { var k = khac0(-8, 8), a = rnd(2, 9), c; do { c = rnd(2, 12); } while (c === a); if (Math.abs(k) === 1) return a22_k(); return buoc('y tỉ lệ thuận với x. Biết khi x = ' + a + ' thì y = ' + vn(k * a) + '.', ['Hệ số tỉ lệ: ' + vn(k * a) + ' : ' + a + ' = ' + b(k), 'Khi x = ' + c + ' thì y = ' + b(k * c)], 'Hệ số tỉ lệ k = y : x = ' + vn(k) + ' nên y = ' + vn(k) + 'x. Khi x = ' + c + ' thì y = ' + vn(k) + ' · ' + c + ' = ' + vn(k * c) + '.'); }
  function a22_bang() { var k = khac0(-7, 9), X = lay([1, 2, 3, 4, 5, 6, 8, 10, -2, -3, -4], 4); if (Math.abs(k) === 1) return a22_bang(); return buoc('Bảng cho biết y tỉ lệ thuận với x. Tìm các số ở ô dấu hỏi, từ trái sang phải:', [b(k * X[1]) + ' ; ' + b(k * X[2]) + ' ; ' + b(k * X[3])], 'Cột đầu cho hệ số tỉ lệ: ' + vn(k * X[0]) + ' : ' + ngoac(X[0]) + ' = ' + vn(k) + '. Nhân từng số ở hàng x với ' + vn(k) + ': ' + [1, 2, 3].map(function (i) { return vn(k * X[i]); }).join('; ') + '.', { v: bangSL([['x'].concat(X.map(vn)), ['y', vn(k * X[0]), '?', '?', '?']], 1), k: k + X.join() }); }
  var THUAN22 = TL.filter(function (x) { return x[1] === 0; }).map(function (x) { return x[0]; }).concat(['Số gói kẹo và số viên kẹo, mỗi gói như nhau', 'Số giờ làm và số tiền công, mỗi giờ trả như nhau', 'Số lít xăng và số tiền mua xăng cùng loại', 'Số trang sách và số phút đọc, tốc độ đọc không đổi']), NGHICH22 = TL.filter(function (x) { return x[1] === 1; }).map(function (x) { return x[0]; }).concat(['Số bạn và số kẹo mỗi bạn nhận khi chia đều một túi kẹo', 'Số trang đọc mỗi ngày và số ngày đọc hết một quyển sách', 'Số hàng ghế và số ghế mỗi hàng khi xếp hết 60 ghế']), KHONG22 = ['Tuổi và chiều cao của một người', 'Diện tích và cạnh của hình vuông', 'Điểm Toán và điểm Văn của một bạn', 'Số giờ ngủ và cỡ giày của một bạn'];
  function a22_nhan() { var k = rnd(2, 3); return nhom('Hai đại lượng nào tỉ lệ thuận với nhau?', ['Tỉ lệ thuận', 'Không tỉ lệ thuận'], lay(THUAN22, k).map(function (x) { return [x, 0]; }).concat(lay(NGHICH22.concat(KHONG22), 5 - k).map(function (x) { return [x, 1]; })), 'Tỉ lệ thuận: đại lượng này gấp lên mấy lần thì đại lượng kia cũng gấp lên bấy nhiêu lần.'); }
  function a22_van() {
    var T = pick([['{a} quyển vở cùng loại giá {A} nghìn đồng. Hỏi {c} quyển như thế giá bao nhiêu nghìn đồng?', 'quyển vở', 'nghìn đồng', 6, 15], ['{a} hộp sữa cùng loại giá {A} nghìn đồng. Hỏi {c} hộp như thế giá bao nhiêu nghìn đồng?', 'hộp sữa', 'nghìn đồng', 7, 12], ['{a} mét dây đồng nặng {A} g. Hỏi {c} mét dây đó nặng bao nhiêu gam?', 'mét dây', 'g', 20, 60], ['Một máy in được {A} trang trong {a} phút. Hỏi trong {c} phút máy đó in được bao nhiêu trang?', 'phút', 'trang', 12, 30], ['Một tàu thủy chạy đều, đi {A} km trong {a} giờ. Hỏi trong {c} giờ tàu đó đi được bao nhiêu ki-lô-mét?', 'giờ', 'km', 20, 35], ['Một vòi chảy đều, được {A} lít nước trong {a} phút. Hỏi trong {c} phút vòi chảy được bao nhiêu lít?', 'phút', 'lít', 14, 25]]), k = rnd(T[3], T[4]), a = rnd(2, 6), c; do { c = rnd(3, 12); } while (c === a);
    return buoch(H.f(T[0], { a: a, A: k * a, c: c }), ['1 ' + T[1] + ': ' + b(k) + ' ' + T[2], c + ' ' + T[1] + ': ' + b(k * c) + ' ' + T[2]], 'Hai đại lượng tỉ lệ thuận. Tìm giá trị ứng với 1 ' + T[1] + ': ' + k * a + ' : ' + a + ' = ' + k + '. Rồi nhân: ' + k + ' · ' + c + ' = ' + k * c + ' (' + T[2] + ').');
  }
  var a22_ds = ds7('Xếp các ý nói về đại lượng tỉ lệ thuận vào đúng nhóm:', ['y = 3x thì y tỉ lệ thuận với x', 'x gấp đôi thì y cũng gấp đôi', 'Tỉ số y : x luôn không đổi', 'y = −2x có hệ số tỉ lệ là −2', 'x = 4, y = 12 thì hệ số tỉ lệ của y đối với x là 3'], ['y = x + 3 thì y tỉ lệ thuận với x', 'x gấp đôi thì y giảm một nửa', 'Tích x · y luôn không đổi', 'y = 5x có hệ số tỉ lệ là x', 'x = 4, y = 12 thì hệ số tỉ lệ của y đối với x là 48'], 'y tỉ lệ thuận với x khi y = kx, tức là tỉ số y : x luôn bằng k. Khi đó x gấp lên bao nhiêu lần thì y cũng gấp lên bấy nhiêu lần.');
  T7[22] = [a22_heSo, a22_y, a22_k, a22_bang, a22_nhan, a22_van, a22_ds];

  /* ---------- Bài 23. Đại lượng tỉ lệ nghịch ---------- */
  function uoc23(a) { return [2, 3, 4, 5, 6, 8, 9, 10, 12, 15].filter(function (x) { return a % x === 0 && a / x > 1; }); }
  function a23_a() { var a = pick([12, 18, 24, 30, 36, 40, 48, 60]), c = pick([20, 28, 32, 42, 45, 54, 56, 72]), x = pick([2, 3, 4, 5, 6, 7, 8, 9].filter(function (u) { return c % u === 0 && c / u !== u; })); return buoch('Viết hệ số tỉ lệ nghịch trong mỗi trường hợp:', ['y = ' + FR(a, 'x') + ': hệ số tỉ lệ là ' + b(a), 'x = ' + x + ' thì y = ' + c / x + ': hệ số tỉ lệ là ' + x + ' · ' + c / x + ' = ' + b(c)], 'Khi xy = a (a khác 0) thì x và y tỉ lệ nghịch với nhau theo hệ số tỉ lệ a. Hệ số bằng tích của hai giá trị tương ứng.'); }
  function a23_y() { var a = pick([24, 30, 36, 40, 48, 60, 72, 90, 120]), X = lay(uoc23(a), 3); return buoch('Cho y = ' + FR(a, 'x') + '. Tính y:', X.map(function (x) { return 'x = ' + x + ' thì y = ' + b(a / x); }), 'Lấy ' + a + ' chia cho x: ' + X.map(function (x) { return a + ' : ' + x + ' = ' + a / x; }).join('; ') + '. Khi x lớn lên thì y bé đi.'); }
  function a23_bang() { var a = pick([24, 36, 40, 48, 60, 72, 120]), X = lay(uoc23(a), 4); return buoch('Bảng cho biết y tỉ lệ nghịch với x. Tìm các số ở ô dấu hỏi, từ trái sang phải:', [b(a / X[1]) + ' ; ' + b(a / X[2]) + ' ; ' + b(a / X[3])], 'Cột đầu cho hệ số tỉ lệ: ' + X[0] + ' · ' + a / X[0] + ' = ' + a + '. Lấy ' + a + ' chia cho từng số ở hàng x: ' + [1, 2, 3].map(function (i) { return a / X[i]; }).join('; ') + '.', { v: bangSL([['x'].concat(X.map(String)), ['y', String(a / X[0]), '?', '?', '?']], 1), k: a + ':' + X.join() }); }
  function a23_phan() { var k = rnd(2, 3); return nhom('Xếp mỗi cặp đại lượng vào đúng nhóm:', ['Tỉ lệ thuận', 'Tỉ lệ nghịch'], lay(THUAN22, k).map(function (x) { return [x, 0]; }).concat(lay(NGHICH22, 5 - k).map(function (x) { return [x, 1]; })), 'Tỉ lệ thuận: cùng gấp lên. Tỉ lệ nghịch: đại lượng này gấp lên bao nhiêu lần thì đại lượng kia giảm đi bấy nhiêu lần.'); }
  function a23_van() {
    var a = pick([24, 30, 36, 40, 48, 60, 72, 120]), U = lay(uoc23(a), 2), x = U[0], y = U[1], T = pick([['công nhân', 'làm xong một việc trong', 'ngày', 'Một công nhân làm một mình'], ['vòi nước như nhau', 'chảy đầy bể trong', 'giờ', 'Chỉ một vòi chảy'], ['máy cày như nhau', 'cày xong cánh đồng trong', 'giờ', 'Chỉ một máy cày'], ['bạn', 'dọn xong thư viện trong', 'phút', 'Một bạn dọn một mình']]);
    return buoch(x + ' ' + T[0] + ' ' + T[1] + ' ' + a / x + ' ' + T[2] + '. Hỏi ' + y + ' ' + T[0] + ' thì cần bao lâu (mức làm như nhau)?', [T[3] + ': ' + b(a) + ' ' + T[2], y + ' ' + T[0] + ': ' + b(a / y) + ' ' + T[2]], 'Hai đại lượng tỉ lệ nghịch nên tích không đổi: ' + x + ' · ' + a / x + ' = ' + a + '. Vậy ' + y + ' ' + T[0] + ' cần ' + a + ' : ' + y + ' = ' + a / y + ' (' + T[2] + ').');
  }
  function a23_ct() { var n = lay([2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20], 8), A = ['y = ' + n[0] + 'x', 'y = −' + n[1] + 'x', 'y = ' + FR('x', n[2]), 'y : x = ' + n[3]], C = ['y = ' + FR(n[4], 'x'), 'xy = ' + n[5], 'y = ' + FR('−' + n[6], 'x'), 'x = ' + FR(n[7], 'y')], k = rnd(2, 3), g = function (x) { return '<span>' + x + '</span>'; }; return nhom('Công thức nào cho biết x và y tỉ lệ thuận, công thức nào cho biết tỉ lệ nghịch?', ['Tỉ lệ thuận', 'Tỉ lệ nghịch'], lay(A, k).map(function (x) { return [g(x), 0]; }).concat(lay(C, 5 - k).map(function (x) { return [g(x), 1]; })), 'Đưa được về dạng y = kx là tỉ lệ thuận. Đưa được về dạng xy = a là tỉ lệ nghịch.', { itemHtml: true }); }
  var a23_ds = ds7('Xếp các ý nói về đại lượng tỉ lệ nghịch vào đúng nhóm:', ['xy = 12 thì x và y tỉ lệ nghịch với nhau', 'x gấp đôi thì y giảm đi một nửa', 'Tích hai giá trị tương ứng luôn không đổi', 'x = 3, y = 8 thì hệ số tỉ lệ là 24', 'Đi nhanh gấp đôi thì thời gian đi giảm một nửa'], ['y = 12x thì x và y tỉ lệ nghịch với nhau', 'x gấp đôi thì y cũng gấp đôi', 'Tỉ số hai giá trị tương ứng luôn không đổi', 'x = 3, y = 8 thì hệ số tỉ lệ là 11', 'Càng nhiều người làm thì càng lâu xong việc'], 'Hai đại lượng tỉ lệ nghịch có tích hai giá trị tương ứng luôn bằng hệ số tỉ lệ a. x tăng bao nhiêu lần thì y giảm bấy nhiêu lần.');
  T7[23] = [a23_a, a23_y, a23_bang, a23_phan, a23_van, a23_ct, a23_ds];

  /* ---------- Bài 24. Biểu thức đại số ---------- */
  function a24_viet() {
    var c = pick([['x', 'y'], ['a', 'b'], ['m', 'n'], ['u', 'v']]), x = c[0], y = c[1], n = rnd(2, 9), m = rnd(2, 9);
    var K = [['Tổng của ' + x + ' và ' + n, x + ' + ' + n], ['Hiệu của ' + x + ' và ' + n, x + ' − ' + n], ['Tích của ' + n + ' và ' + x, n + x], ['Một nửa của ' + x, x + ' : 2'], ['Bình phương của ' + x, x + '²'], ['Lập phương của ' + x, x + '³'], [n + ' lần ' + x + ' rồi cộng ' + m, n + x + ' + ' + m], [n + ' lần tổng của ' + x + ' và ' + m, n + '(' + x + ' + ' + m + ')'], [n + ' lần ' + x + ' trừ đi ' + y, n + x + ' − ' + y], [n + ' lần hiệu của ' + x + ' và ' + y, n + '(' + x + ' − ' + y + ')'], ['Tổng bình phương của ' + x + ' và ' + y, x + '² + ' + y + '²'], ['Bình phương của tổng ' + x + ' và ' + y, '(' + x + ' + ' + y + ')²'], ['Tích của ' + x + ' và ' + y, x + y], ['Trung bình cộng của ' + x + ' và ' + y, '(' + x + ' + ' + y + ') : 2']];
    var L = doi7(K); return noi('Nối mỗi cách nói với biểu thức đúng:', L, 'Đọc kĩ phép tính nào làm trước. ' + L.map(function (z) { return z[0] + ': ' + z[1]; }).join('; ') + '.');
  }
  function a24_tinh() { var a = khac0(-6, 9), c = khac0(-12, 12), x = khac0(-6, 8); if (Math.abs(a) === 1) return a24_tinh(); return buoc('Tính giá trị của biểu thức <b>' + vn(a) + 'x' + cong(c) + '</b> tại x = ' + vn(x) + ':', [vn(a) + ' · ' + ngoac(x) + ' = ' + b(a * x), 'Giá trị của biểu thức: ' + b(a * x + c)], 'Thay x = ' + vn(x) + ': ' + vn(a) + ' · ' + ngoac(x) + cong(c) + ' = ' + vn(a * x) + cong(c) + ' = ' + vn(a * x + c) + '.'); }
  function a24_hai() { var a = rnd(2, 7), d = rnd(2, 7), x = khac0(-5, 8), y = khac0(-5, 8), t = pick([1, -1]); return buoc('Tính giá trị của biểu thức <b>' + a + 'a ' + (t > 0 ? '+' : '−') + ' ' + d + 'b</b> tại a = ' + vn(x) + ', b = ' + vn(y) + ':', [a + 'a = ' + b(a * x), d + 'b = ' + b(d * y), 'Giá trị của biểu thức: ' + b(a * x + t * d * y)], a + ' · ' + ngoac(x) + ' = ' + vn(a * x) + '; ' + d + ' · ' + ngoac(y) + ' = ' + vn(d * y) + '. ' + (t > 0 ? 'Cộng' : 'Trừ') + ' lại: ' + vn(a * x) + (t > 0 ? ' + ' : ' − ') + ngoac(d * y) + ' = ' + vn(a * x + t * d * y) + '.'); }
  function a24_vuong() { var x = khac0(-9, 9), c = khac0(-15, 15); return buoc('Tính giá trị của biểu thức <b>x²' + cong(c) + '</b> tại x = ' + vn(x) + ':', ['x² = ' + b(x * x), 'Giá trị của biểu thức: ' + b(x * x + c)], ngoac(x) + '² = ' + ngoac(x) + ' · ' + ngoac(x) + ' = ' + x * x + '. ' + x * x + cong(c) + ' = ' + vn(x * x + c) + '.' + (x < 0 ? ' Bình phương của số âm là số dương.' : '')); }
  function a24_hinh() { var c = pick([['a', 'b', 'h'], ['x', 'y', 'h'], ['m', 'n', 'k']]), x = c[0], y = c[1], h = c[2]; return noi('Nối mỗi đại lượng với biểu thức tính nó:', lay([['Chu vi hình vuông cạnh ' + x, '4' + x], ['Diện tích hình vuông cạnh ' + x, x + '²'], ['Chu vi hình chữ nhật cạnh ' + x + ' và ' + y, '2(' + x + ' + ' + y + ')'], ['Diện tích hình chữ nhật cạnh ' + x + ' và ' + y, x + y], ['Diện tích tam giác đáy ' + x + ', chiều cao ' + h, x + h + ' : 2'], ['Chu vi tam giác đều cạnh ' + x, '3' + x], ['Thể tích hình lập phương cạnh ' + x, x + '³']], 4), 'Chu vi là tổng độ dài các cạnh. Diện tích hình chữ nhật là tích hai cạnh, diện tích tam giác là đáy nhân chiều cao rồi chia 2.'); }
  function a24_tien() { var p = rnd(6, 15), q = rnd(3, 12), x = rnd(2, 9), y = rnd(2, 9), T = pick([['quyển vở', 'cái bút', 'quyển', 'cái'], ['ổ bánh mì', 'chai nước', 'ổ', 'chai'], ['hộp sữa', 'gói bánh', 'hộp', 'gói'], ['vé người lớn', 'vé trẻ em', 'vé', 'vé']]); if (p === q || x === y || (T[0] === 'vé người lớn' && p < q)) return a24_tien(); return buoch('Mua x ' + T[0] + ' giá ' + p + ' nghìn đồng một ' + T[2] + ' và y ' + T[1] + ' giá ' + q + ' nghìn đồng một ' + T[3] + '. Viết biểu thức rồi tính:', ['Số tiền: ' + b(p) + 'x + ' + b(q) + 'y (nghìn đồng)', 'Với x = ' + x + ', y = ' + y + ': ' + b(p * x + q * y) + ' nghìn đồng'], 'x ' + T[0] + ' hết ' + p + 'x, y ' + T[1] + ' hết ' + q + 'y. Thay số: ' + p + ' · ' + x + ' + ' + q + ' · ' + y + ' = ' + p * x + ' + ' + q * y + ' = ' + (p * x + q * y) + '.'); }
  function a24_so() { var n = lay([2, 3, 4, 5, 6, 7, 8, 9], 6), x = pick(['x', 'y', 'a', 't']), A = [n[0] + ' + ' + n[1] + ' · ' + n[2], '(' + n[0] + ' − ' + n[3] + ') : ' + n[1], n[4] + '² − 1', n[0] * n[1] + ' : ' + n[0]], C = [n[0] + x + ' + ' + n[1], x + '² − ' + n[2], n[3] + '(' + x + ' + 1)', n[5] + ' − ' + x, x + ' : ' + n[1]], k = rnd(2, 3); return nhom('Biểu thức nào là biểu thức số, biểu thức nào có chứa biến?', ['Biểu thức số', 'Có chứa biến'], lay(A, k).map(function (z) { return [z, 0]; }).concat(lay(C, 5 - k).map(function (z) { return [z, 1]; })), 'Biểu thức chỉ có số và dấu phép tính là biểu thức số. Có chữ thay cho số thì chữ đó gọi là biến, ở đây là ' + x + '.'); }
  var a24_ds = ds7('Xếp các ý nói về biểu thức đại số vào đúng nhóm:', ['Giá trị của 2x + 1 tại x = 3 là 7', 'Chu vi hình vuông cạnh a là 4a', '3 · x thường viết gọn là 3x', 'Trong biểu thức 2x + 5, x là biến', 'Giá trị của x² tại x = −3 là 9'], ['Giá trị của x² tại x = 3 là 6', 'Diện tích hình vuông cạnh a là 4a', 'Tích của 3 và x viết là 3 + x', 'Trong biểu thức 2x + 5, số 5 là biến', 'Giá trị của 2x tại x = 5 là 25'], '2x nghĩa là 2 · x, x² nghĩa là x · x. Muốn tính giá trị thì thay chữ bằng số rồi thực hiện phép tính.');
  T7[24] = [a24_viet, a24_tinh, a24_hai, a24_vuong, a24_hinh, a24_tien, a24_so, a24_ds];

  /* ---------- Bài 25. Đa thức một biến ---------- */
  function lung(c) { var I = []; c.forEach(function (x, i) { if (x) I.push(i); }); do { I = shuffle(I); } while (I.length > 1 && I.every(function (x, i) { return !i || I[i - 1] > x; })); return I.map(function (i, j) { return (j ? (c[i] < 0 ? ' − ' : ' + ') : c[i] < 0 ? '−' : '') + hang(c[i], i); }).join(''); }   /* viết đa thức không theo thứ tự */
  function dt25(n, m) { var c; do { c = daNN(n, m); } while (!c[0] || c[n] === 1 || c[n] === -1 || c.filter(Boolean).length < 3); return c; }   /* bậc n, có hệ số tự do, ít nhất ba hạng tử */
  function a25_bac() { var n = rnd(2, 5), c = dt25(n, 7), t = rnd(0, 1); return buoc('Cho đa thức P(x) = ' + (t ? lung(c) : da(c)) + '.', ['Bậc của P(x): ' + b(n), 'Hệ số cao nhất: ' + b(c[n]), 'Hệ số tự do: ' + b(c[0])], (t ? 'Sắp xếp lại: P(x) = ' + da(c) + '. ' : '') + 'Hạng tử có số mũ lớn nhất là ' + (c[n] < 0 ? '−' : '') + hang(c[n], n) + ' nên bậc là ' + n + ', hệ số cao nhất là ' + vn(c[n]) + '. Hệ số tự do là số không đi với x: ' + vn(c[0]) + '.'); }
  function a25_gt() { var c = [khac0(-9, 9), khac0(-6, 6), khac0(-4, 4)], x = pick([-3, -2, -1, 1, 2, 3, 4]); return buoc('Cho P(x) = ' + da(c) + '. Tính P(' + vn(x) + '):', [don(c[2], 2) + ' = ' + b(c[2] * x * x), don(c[1], 1) + ' = ' + b(c[1] * x), 'P(' + vn(x) + ') = ' + b(gt(c, x))], 'Thay x = ' + vn(x) + ': ' + vn(c[2]) + ' · ' + ngoac(x) + '² = ' + vn(c[2] * x * x) + '; ' + vn(c[1]) + ' · ' + ngoac(x) + ' = ' + vn(c[1] * x) + '. Cộng lại với ' + vn(c[0]) + ' được ' + vn(gt(c, x)) + '.'); }
  function a25_xep() { var n = rnd(3, 5), c = [], i, t = rnd(0, 3) > 0; for (i = 0; i <= n; i++) c.push(khac0(-9, 9)); if (n === 5) c[rnd(1, 4)] = 0; var L = []; c.forEach(function (x, j) { if (x) L.push((x < 0 ? '−' : '') + hang(x, j)); }); if (t) L.reverse(); return xep('Xếp các hạng tử của đa thức theo lũy thừa <b>' + (t ? 'giảm dần' : 'tăng dần') + '</b> của biến x:', L, 'Nhìn số mũ của x, xếp từ số mũ ' + (t ? 'lớn đến bé' : 'bé đến lớn') + ': ' + L.join('; ') + '. Số không đi với x có số mũ là 0.'); }
  function a25_gon() { var p = khac0(-7, 8), q = khac0(-7, 8), u = khac0(-8, 9), v = khac0(-8, 9), L; if (!(p + q) || !(u + v) || Math.abs(p) === 1 || Math.abs(u) === 1) return a25_gon(); L = [[p, 2], [u, 1], [q, 2], [v, 1]]; if (rnd(0, 1)) L = [[u, 1], [p, 2], [v, 1], [q, 2]]; return buoc('Thu gọn đa thức ' + L.map(function (x, i) { return (i ? (x[0] < 0 ? ' − ' : ' + ') : x[0] < 0 ? '−' : '') + hang(x[0], x[1]); }).join('') + ':', ['Hệ số của x²: ' + b(p + q), 'Hệ số của x: ' + b(u + v)], 'Cộng các hạng tử cùng bậc: ' + vn(p) + cong(q) + ' = ' + vn(p + q) + '; ' + vn(u) + cong(v) + ' = ' + vn(u + v) + '. Kết quả: ' + da([0, u + v, p + q]) + '.'); }
  function a25_don() { var h = function () { return pick(['', '−']) + rnd(2, 9); }, A = [h() + 'x²', h() + 'x', String(rnd(2, 9)), 'x' + pick(['³', '⁴', '⁵']), '0,' + rnd(1, 9) + 'x' + pick(['²', '³']), '−x'], C = ['x + ' + rnd(1, 9), h() + 'x − ' + rnd(1, 9), 'x² + ' + rnd(1, 9), rnd(2, 9) + ' − x', h() + 'x² + x'], k = rnd(2, 3); return nhom('Xếp các biểu thức vào đúng nhóm:', ['Đơn thức một biến', 'Không phải đơn thức'], lay(A, k).map(function (z) { return [z, 0]; }).concat(lay(C, 5 - k).map(function (z) { return [z, 1]; })), 'Đơn thức một biến là tích của một số với một lũy thừa của biến, một số cũng là đơn thức. Có dấu cộng hay dấu trừ nối các hạng tử thì là đa thức có nhiều hạng tử.'); }
  function a25_nghiem() { var a = khac0(-7, 9), x = khac0(-9, 9); if (Math.abs(a) === 1) return a25_nghiem(); return buoc('Tìm nghiệm của đa thức P(x) = ' + da([-a * x, a]) + ':', ['P(x) = 0 khi ' + vn(a) + 'x = ' + b(a * x), 'Nghiệm của P(x) là x = ' + b(x)], 'Nghiệm là giá trị của x làm cho P(x) = 0: ' + vn(a) + 'x = ' + vn(a * x) + ' nên x = ' + vn(a * x) + ' : ' + ngoac(a) + ' = ' + vn(x) + '.'); }
  function a25_la() { var p = rnd(-4, 4), q = rnd(-4, 5), s; if (p >= q) return a25_la(); s = lay([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5].filter(function (x) { return x !== p && x !== q; }), 3); return nhieu('Cho P(x) = ' + da([p * q, -(p + q), 1]) + '. Những số nào là nghiệm của P(x)?', [vn(p), vn(q)], s.map(vn), 'Thay từng số vào P(x), số nào cho kết quả 0 là nghiệm. P(' + vn(p) + ') = 0, P(' + vn(q) + ') = 0, còn P(' + vn(s[0]) + ') = ' + vn(gt([p * q, -(p + q), 1], s[0])) + '.'); }
  var a25_ds = ds7('Xếp các ý nói về đa thức một biến vào đúng nhóm:', ['3x² là đơn thức bậc 2', 'Đa thức x³ − 2x + 1 có bậc 3', 'Hệ số tự do của 2x² − 5 là −5', 'x = 2 là nghiệm của x − 2', 'Số 0 cũng là một đa thức', 'Hệ số cao nhất của −x² + 3x là −1'], ['Đa thức 5x² + x⁴ có bậc 5', 'Bậc của 3x + 7x² là 1', 'Hệ số tự do của 2x² − 5 là 5', 'x = 0 là nghiệm của x + 1', 'Hệ số cao nhất của −x² + 3x là 3', '2x + 3x² bằng 5x³'], 'Bậc là số mũ lớn nhất của biến khi đã thu gọn. Hệ số mang cả dấu đứng trước nó. Nghiệm là số làm cho đa thức bằng 0.');
  T7[25] = [a25_bac, a25_gt, a25_xep, a25_gon, a25_don, a25_nghiem, a25_la, a25_ds];

  /* ---------- Bài 26. Phép cộng và phép trừ đa thức một biến ---------- */
  function hai26() { var p, q; do { p = [khac0(-9, 9), khac0(-7, 7), khac0(-6, 6)]; q = [khac0(-9, 9), khac0(-7, 7), khac0(-6, 6)]; } while (!(p[2] + q[2]) || !(p[2] - q[2])); return [p, q]; }
  function a26_he(t) { var K = hai26(), p = K[0], q = K[1], r = congD(p, q, t), T = ['Hệ số tự do', 'Hệ số của x', 'Hệ số của x²'], d = t > 0 ? ' + ' : ' − '; return buoc('Cho P(x) = ' + da(p) + ' và Q(x) = ' + da(q) + '. Tính P(x)' + d + 'Q(x):', [2, 1, 0].map(function (i) { return T[i] + ': ' + vn(p[i]) + d + ngoac(q[i]) + ' = ' + b(r[i]); }), (t > 0 ? 'Cộng' : 'Trừ') + ' các hệ số của những hạng tử cùng bậc. Kết quả: ' + da(r) + '.' + (t > 0 ? '' : ' Trừ một số âm là cộng với số đối của nó.')); }
  function a26_cong() { return a26_he(1); }
  function a26_tru() { return a26_he(-1); }
  function a26_ngoac() { var a = rnd(2, 9), c = rnd(1, 9), x = pick(['x', 'x²']), A = a + x, K = [[pick(['+(' + A + ' + ' + c + ')', '−(−' + A + ' − ' + c + ')']), A + ' + ' + c], [pick(['+(' + A + ' − ' + c + ')', '−(−' + A + ' + ' + c + ')', '−(' + c + ' − ' + A + ')']), A + ' − ' + c], ['−(' + A + ' − ' + c + ')', '−' + A + ' + ' + c], [pick(['−(' + A + ' + ' + c + ')', '+(−' + A + ' − ' + c + ')']), '−' + A + ' − ' + c]]; return noi('Bỏ dấu ngoặc rồi nối với kết quả đúng:', shuffle(K), 'Trước ngoặc là dấu cộng thì giữ nguyên dấu các hạng tử. Trước ngoặc là dấu trừ thì đổi dấu mọi hạng tử trong ngoặc: ' + K[2][0] + ' = ' + K[2][1] + '.'); }
  function a26_dong() { var h = lay([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9], 6), L = shuffle([2, 1, 0, rnd(0, 2), rnd(0, 2), rnd(0, 2)]); return nhom('Muốn cộng hai đa thức thì nhóm các hạng tử cùng bậc. Xếp mỗi hạng tử vào đúng nhóm:', ['Bậc 2', 'Bậc 1', 'Bậc 0'], L.map(function (k, i) { return [(h[i] < 0 ? '−' : '') + hang(h[i], k), 2 - k]; }), 'Nhìn số mũ của x: x² là bậc 2, x là bậc 1, số không đi với x là bậc 0. Chỉ cộng được các hạng tử cùng bậc với nhau.'); }
  function a26_doi() { var c = hai26()[0]; return buoc('Viết đa thức đối của P(x) = ' + da(c) + ':', ['−P(x) = ' + daO(c.map(function (x) { return -x; }))], 'Đổi dấu tất cả các hệ số: ' + da(c.map(function (x) { return -x; })) + '. Cộng một đa thức với đa thức đối của nó thì được 0.'); }
  function a26_thieu() { var L = [2, 1, 3].map(function (k) { var a, r, t; do { a = khac0(-8, 9); r = khac0(-9, 9); t = r - a; } while (!t || Math.abs(a) === 1 || Math.abs(r) === 1); return (a < 0 ? '−' : '') + hang(a, k) + ' + ' + b(t) + xm(k) + ' = ' + (r < 0 ? '−' : '') + hang(r, k); }); return buoc('Điền hệ số còn thiếu (có thể là số âm):', L, 'Hệ số còn thiếu bằng hệ số ở kết quả trừ hệ số đã biết. Thử lại bằng cách cộng hai hệ số.'); }
  var a26_ds = ds7('Xếp các ý nói về cộng, trừ đa thức vào đúng nhóm:', ['3x² + 5x² = 8x²', 'Bỏ ngoặc có dấu trừ đằng trước thì đổi dấu mọi hạng tử', '7x − 9x = −2x', 'Chỉ cộng được các hạng tử cùng bậc', 'P(x) − P(x) = 0', '−(x − 4) = −x + 4'], ['3x² + 5x² = 8x⁴', '−(x − 4) = −x − 4', '2x + 3x² = 5x³', '4x − x = 4', 'Tổng hai đa thức bậc hai luôn có bậc hai', '6x² − 6x² = x²'], 'Cộng, trừ thì chỉ cộng, trừ hệ số, giữ nguyên lũy thừa của x. Hai hệ số cao nhất đối nhau thì tổng có bậc nhỏ hơn.');
  T7[26] = [a26_cong, a26_tru, a26_ngoac, a26_dong, a26_doi, a26_thieu, a26_ds];

  /* ---------- Bài 27. Phép nhân đa thức một biến ---------- */
  function don(a, k) { return (a < 0 ? '−' : '') + hang(a, k); }
  function ngD(a, k) { return a < 0 ? '(' + don(a, k) + ')' : don(a, k); }
  function a27_don() { var L = [], z = 0, a, c, m, n, x; while (L.length < 4 && z++ < 300) { a = khac0(-5, 6); c = khac0(-5, 6); m = rnd(1, 3); n = rnd(1, 3); x = [don(a, m) + ' · ' + ngD(c, n), don(a * c, m + n)]; if (Math.abs(a) > 1 && Math.abs(c) > 1 && !L.some(function (y) { return y[1] === x[1] || y[0] === x[0]; })) L.push(x); } return noi('Nối mỗi phép nhân với kết quả:', L, 'Nhân hệ số với hệ số, cộng các số mũ của x: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a27_donDa() { var a = khac0(-5, 6), p = khac0(-6, 7), q = khac0(-9, 9), k = rnd(1, 2); if (Math.abs(a) === 1 || Math.abs(p) === 1) return a27_donDa(); return buoc('Tính ' + don(a, k) + ' · (' + da([q, p]) + '), nhân với từng hạng tử trong ngoặc:', [don(a, k) + ' · ' + ngD(p, 1) + ' = ' + b(a * p) + xm(k + 1), don(a, k) + ' · ' + ngoac(q) + ' = ' + b(a * q) + xm(k)], 'Nhân đơn thức với từng hạng tử của đa thức rồi cộng lại: ' + da(nhanD(k === 1 ? [0, a] : [0, 0, a], [q, p])) + '.'); }
  function a27_daDa() { var p = khac0(-8, 9), q = khac0(-8, 9); if (p === -q || p + q === 1 || p + q === -1) return a27_daDa(); return buoc('Tính (' + da([p, 1]) + ')(' + da([q, 1]) + '):', ['Hạng tử bậc một: ' + don(q, 1) + (p < 0 ? ' − ' : ' + ') + hang(p, 1) + ' = ' + b(p + q) + 'x', 'Hệ số tự do: ' + vn(p) + ' · ' + ngoac(q) + ' = ' + b(p * q), 'Kết quả: x² + ' + b(p + q) + 'x + ' + b(p * q)], 'Nhân mỗi hạng tử của đa thức này với từng hạng tử của đa thức kia: x · x = x², x · ' + ngoac(q) + ', ' + vn(p) + ' · x, ' + vn(p) + ' · ' + ngoac(q) + '. Kết quả: ' + da([p * q, p + q, 1]) + '.'); }
  function a27_mu() { var m = rnd(2, 5), n = rnd(2, 5), a = rnd(2, 6), c = rnd(2, 6), k = rnd(1, 4), l = rnd(1, 4); return buoch('Viết số mũ và hệ số thích hợp:', ['x' + m1(m) + ' · x' + m1(n) + ' = x mũ ' + b(m + n), don(a, k) + ' · ' + don(c, l) + ' = ' + b(a * c) + 'x mũ ' + b(k + l)], 'Nhân hai lũy thừa cùng cơ số thì cộng số mũ: ' + m + ' + ' + n + ' = ' + (m + n) + '. Nhân hai đơn thức: hệ số ' + a + ' · ' + c + ' = ' + a * c + ', số mũ ' + k + ' + ' + l + ' = ' + (k + l) + '.'); }
  function a27_dt() { var a = rnd(2, 6), p = rnd(1, 9), x = rnd(2, 6), t = rnd(0, 1); return buoch('Hình chữ nhật có chiều rộng ' + don(a, 1) + ' (cm), chiều dài ' + don(a, 1) + ' + ' + p + ' (cm). Viết diện tích theo x rồi tính:', ['Diện tích: ' + b(a * a) + 'x² + ' + b(a * p) + 'x (cm²)', 'Với x = ' + x + ': ' + b(a * x * (a * x + p)) + ' cm²'], 'Diện tích = ' + a + 'x(' + a + 'x + ' + p + ') = ' + a * a + 'x² + ' + a * p + 'x. Với x = ' + x + ' thì hai cạnh là ' + a * x + ' cm và ' + (a * x + p) + ' cm, diện tích ' + a * x + ' · ' + (a * x + p) + ' = ' + a * x * (a * x + p) + ' (cm²).'); }
  function a27_so() { var a = khac0(-6, 9), p = khac0(-6, 7), q = khac0(-9, 9), r = khac0(-9, 9); if (Math.abs(a) === 1) return a27_so(); return buoc('Bỏ ngoặc ' + vn(a) + '(' + da([r, q, p]) + '):', ['Kết quả: ' + daO([a * r, a * q, a * p])], 'Nhân ' + vn(a) + ' với từng hệ số: ' + [p, q, r].map(function (x) { return vn(a) + ' · ' + ngoac(x) + ' = ' + vn(a * x); }).join('; ') + '. Kết quả: ' + da([a * r, a * q, a * p]) + '.'); }
  var a27_ds = ds7('Xếp các ý nói về phép nhân đa thức vào đúng nhóm:', ['2x · 3x = 6x²', 'x² · x³ = x⁵', 'x(x + 4) = x² + 4x', 'Nhân hai lũy thừa cùng cơ số thì cộng số mũ', '−2x · 5x² = −10x³', '(x + 1)(x + 2) = x² + 3x + 2'], ['2x · 3x = 5x²', 'x² · x³ = x⁶', 'x(x + 4) = x² + 4', '(x + 1)(x + 2) = x² + 2', '3x · 4 = 12x²', '−2x · (−3x) = −6x²'], 'Nhân hệ số với hệ số, cộng số mũ với số mũ. Nhân với đa thức thì phải nhân đủ từng hạng tử trong ngoặc.');
  T7[27] = [a27_don, a27_donDa, a27_daDa, a27_mu, a27_dt, a27_so, a27_ds];

  /* ---------- Bài 28. Phép chia đa thức một biến ---------- */
  function a28_don() { var L = [], z = 0, a, c, m, n, x; while (L.length < 4 && z++ < 300) { a = khac0(-7, 8); c = khac0(-5, 6); n = rnd(1, 3); m = rnd(0, 3); x = [don(a * c, m + n) + ' : ' + ngD(c, n), don(a, m)]; if (Math.abs(a) > 1 && Math.abs(c) > 1 && !L.some(function (y) { return y[1] === x[1] || y[0] === x[0]; })) L.push(x); } return noi('Nối mỗi phép chia với thương:', L, 'Chia hệ số cho hệ số, trừ các số mũ của x: ' + L.map(function (x) { return x[0] + ' = ' + x[1]; }).join('; ') + '.'); }
  function a28_da() { var c = rnd(2, 6), p = khac0(-7, 8), q = khac0(-8, 9), k = rnd(1, 2), s = pick([1, 1, -1]); if (Math.abs(p) === 1 || Math.abs(q) === 1) return a28_da(); c *= s; var B0 = Array(k).fill(0).concat([c * q, c * p]); return buoc('Chia đa thức ' + da(B0) + ' cho ' + don(c, k) + ', chia từng hạng tử:', [don(c * p, k + 1) + ' : ' + ngD(c, k) + ' = ' + b(p) + 'x', don(c * q, k) + ' : ' + ngD(c, k) + ' = ' + b(q)], 'Chia từng hạng tử của đa thức cho đơn thức rồi cộng lại. Thương là ' + da([q, p]) + '.'); }
  function a28_mu() { var n = rnd(1, 4), m = n + rnd(2, 5), c = rnd(2, 6), a = rnd(2, 8), l = rnd(1, 3), k = l + rnd(2, 4); return buoch('Viết số mũ và hệ số thích hợp:', ['x' + m1(m) + ' : ' + hang(1, n) + ' = x mũ ' + b(m - n), don(a * c, k) + ' : ' + don(c, l) + ' = ' + b(a) + 'x mũ ' + b(k - l)], 'Chia hai lũy thừa cùng cơ số thì trừ số mũ: ' + m + ' − ' + n + ' = ' + (m - n) + '. Chia hai đơn thức: hệ số ' + a * c + ' : ' + c + ' = ' + a + ', số mũ ' + k + ' − ' + l + ' = ' + (k - l) + '.'); }
  function a28_bac() { var n = rnd(1, 3), m = n + rnd(1, 4); return buoch('Chia đa thức bậc ' + m + ' cho đa thức bậc ' + n + ' được thương và dư.', ['Thương có bậc ' + b(m - n), 'Nếu có dư khác 0 thì bậc của dư lớn nhất là ' + b(n - 1)], 'Bậc của thương bằng hiệu hai bậc: ' + m + ' − ' + n + ' = ' + (m - n) + '. Bậc của dư phải nhỏ hơn bậc của đa thức chia nên lớn nhất là ' + (n - 1) + '.'); }
  function a28_thieu() { var a = rnd(2, 8), c = rnd(2, 6), k = rnd(1, 3), l = rnd(1, 3); return buoch('Tìm đơn thức A, biết A · ' + don(c, l) + ' = ' + don(a * c, k + l) + ':', ['A = ' + don(a * c, k + l) + ' : ' + don(c, l), 'Hệ số của A: ' + b(a) + ' ; số mũ của x trong A: ' + b(k)], 'Muốn tìm một thừa số thì lấy tích chia cho thừa số kia: hệ số ' + a * c + ' : ' + c + ' = ' + a + ', số mũ ' + (k + l) + ' − ' + l + ' = ' + k + '. Vậy A = ' + don(a, k) + '.'); }
  function a28_dt() { var c = rnd(2, 6), p = rnd(2, 7), q = rnd(1, 9), x = rnd(2, 5); return buoch('Hình chữ nhật có diện tích ' + da([0, c * q, c * p]) + ' (cm²), chiều rộng ' + don(c, 1) + ' (cm).', ['Chiều dài: ' + b(p) + 'x + ' + b(q) + ' (cm)', 'Với x = ' + x + ', chiều dài là ' + b(p * x + q) + ' cm'], 'Chiều dài = diện tích : chiều rộng = (' + da([0, c * q, c * p]) + ') : ' + don(c, 1) + ' = ' + da([q, p]) + '. Với x = ' + x + ': ' + p + ' · ' + x + ' + ' + q + ' = ' + (p * x + q) + ' (cm).'); }
  var a28_ds = ds7('Xếp các ý nói về phép chia đa thức vào đúng nhóm:', ['x⁵ : x² = x³', '6x³ : 2x = 3x²', 'Số bị chia = số chia · thương + dư', 'Bậc của dư nhỏ hơn bậc của đa thức chia', '5x³ : 5x³ = 1', '(4x² + 2x) : 2x = 2x + 1'], ['x⁶ : x² = x³', '8x² : 2x = 6x', '5x³ : 5x³ = 0', 'Bậc của thương bằng tổng hai bậc', '(4x² + 2x) : 2x = 2x', '9x⁴ : 3x = 3x⁴'], 'Chia hệ số cho hệ số, trừ các số mũ. Hai đơn thức giống nhau chia cho nhau bằng 1.');
  T7[28] = [a28_don, a28_da, a28_mu, a28_bac, a28_thieu, a28_dt, a28_ds];

  /* ---------- Bài 29. Làm quen với biến cố ---------- */
  var CC29 = ['Gieo một con xúc xắc được số chấm nhỏ hơn 7', 'Ngày mai mặt trời mọc ở phía đông', 'Tung một đồng xu được mặt sấp hoặc mặt ngửa', 'Tháng Hai năm sau có ít hơn 30 ngày', 'Rút một thẻ trong các thẻ số 1 đến 9, được số có một chữ số', 'Gieo hai con xúc xắc, tổng số chấm lớn hơn 1', 'Lấy một bút từ hộp chỉ có bút đỏ, được bút đỏ'], KT29 = ['Gieo một con xúc xắc được mặt 7 chấm', 'Gieo hai con xúc xắc, tổng số chấm bằng 1', 'Tháng Hai năm sau có 31 ngày', 'Ngày mai mặt trời mọc ở phía tây', 'Lấy một bút từ hộp chỉ có bút đỏ, được bút xanh', 'Rút một thẻ trong các thẻ số 1 đến 9, được số 12'], NN29 = ['Gieo một con xúc xắc được mặt 6 chấm', 'Tung một đồng xu được mặt ngửa', 'Ngày mai trời có mưa', 'Đội bóng của lớp thắng trận sắp tới', 'Rút một thẻ trong các thẻ số 1 đến 9, được số chẵn', 'Gieo hai con xúc xắc, tổng số chấm bằng 7', 'Bạn đầu tiên bước vào lớp ngày mai là bạn nữ'], LOAI29 = ['Chắc chắn', 'Không thể', 'Ngẫu nhiên'];
  function a29_loai() { var n = pick([[2, 2, 1], [2, 1, 2], [1, 2, 2]]); return nhom('Xếp mỗi biến cố vào đúng loại:', LOAI29, [CC29, KT29, NN29].reduce(function (o, L, i) { return o.concat(lay(L, n[i]).map(function (x) { return [x, i]; })); }, []), 'Chắc chắn: luôn xảy ra. Không thể: không bao giờ xảy ra. Ngẫu nhiên: có thể xảy ra hoặc không, chưa biết trước được.'); }
  function a29_hop() { var M = lay(MAU7, 4), a = rnd(2, 6), c = rnd(2, 6), bo = pick([0, 1, 3, 4]), t = function (i) { return M[i][1]; }; return nhom('Lấy ngẫu nhiên một quả bóng trong hộp ở hình. Xếp mỗi biến cố vào đúng loại:', LOAI29, [['Lấy được bóng màu ' + t(0) + ' hoặc ' + t(1), 0], [pick(['Lấy được bóng không phải màu ' + t(2), 'Lấy được bóng không phải màu ' + t(3)]), 0], ['Lấy được bóng màu ' + t(2), 1], ['Lấy được bóng màu ' + t(0), 2], ['Lấy được bóng màu ' + t(1), 2]].filter(function (x, i) { return i !== bo; }), 'Trong hộp chỉ có bóng ' + t(0) + ' và bóng ' + t(1) + '. Màu không có trong hộp thì không thể lấy được.', { visual: hopBong([[M[0], a], [M[1], c]]), key: 'a29h' + M.map(function (x) { return x[0]; }).join('') + a + c }); }
  function a29_vong() { var n = pick([6, 8]), C, i; do { C = []; for (i = 0; i < n; i++) C.push(pick(['d', 'x', 'v'])); } while (new Set(C).size < 3 || C.some(function (x, j) { return x === C[(j + 1) % n]; })); var j = rnd(2, n); return nhom('Quay mũi tên của vòng quay một lần. Xếp mỗi biến cố vào đúng loại:', LOAI29, lay([['Mũi tên chỉ vào số nhỏ hơn ' + (n + 1), 0], ['Mũi tên chỉ vào số có một chữ số', 0], ['Mũi tên chỉ vào phần màu tím', 1], ['Mũi tên chỉ vào số ' + (n + rnd(1, 4)), 1]], 3).concat(lay([['Mũi tên chỉ vào phần màu đỏ', 2], ['Mũi tên chỉ vào số ' + j, 2], ['Mũi tên chỉ vào số chẵn', 2]], 2)), 'Vòng quay có các số từ 1 đến ' + n + ' và ba màu đỏ, xanh, vàng. Điều gì luôn đúng thì là biến cố chắc chắn, điều gì không có trên vòng quay thì là biến cố không thể.', { visual: V('vq', C.join(','), 1), key: 'a29v' + C.join('') + j }); }
  var XX29 = [['Số chấm lớn hơn 4', [5, 6]], ['Số chấm là số lẻ', [1, 3, 5]], ['Số chấm nhỏ hơn 3', [1, 2]], ['Số chấm chia hết cho 3', [3, 6]], ['Số chấm lớn hơn 1', [2, 3, 4, 5, 6]], ['Số chấm bằng 6', [6]], ['Số chấm là số chẵn', [2, 4, 6]], ['Số chấm không lớn hơn 4', [1, 2, 3, 4]], ['Số chấm lớn hơn 6', []], ['Số chấm khác 1', [2, 3, 4, 5, 6]], ['Số chấm nhỏ hơn 7', [1, 2, 3, 4, 5, 6]]];
  function a29_dem() { var L = lay(XX29, 3); return buoch('Gieo một con xúc xắc. Có bao nhiêu mặt làm cho mỗi biến cố xảy ra?', L.map(function (x) { return x[0] + ': ' + b(x[1].length) + ' mặt'; }), L.map(function (x) { return x[0] + ': ' + (x[1].length ? 'mặt ' + x[1].join('; ') + ' chấm' : 'không có mặt nào, đó là biến cố không thể'); }).join('. ') + '.'); }
  function a29_mat() { var T = pick(XX29.filter(function (x) { return x[1].length > 1 && x[1].length < 5; })), S1 = [1, 2, 3, 4, 5, 6].filter(function (x) { return T[1].indexOf(x) < 0; }), h = function (x) { return x + ' chấm'; }; return nhieu('Gieo một con xúc xắc. Biến cố “' + T[0] + '” xảy ra khi được mặt nào?', T[1].map(h), S1.map(h), 'Thử từng mặt từ 1 đến 6 chấm: biến cố xảy ra khi được mặt ' + T[1].join('; ') + ' chấm.'); }
  var a29_ds = ds7('Xếp các ý nói về biến cố vào đúng nhóm:', ['Biến cố chắc chắn thì luôn xảy ra', 'Biến cố không thể thì không bao giờ xảy ra', 'Biến cố ngẫu nhiên thì chưa biết trước có xảy ra hay không', 'Tung đồng xu được mặt ngửa là biến cố ngẫu nhiên', 'Gieo xúc xắc được mặt 7 chấm là biến cố không thể'], ['Biến cố ngẫu nhiên thì luôn xảy ra', 'Biến cố không thể là biến cố ít khi xảy ra', 'Gieo xúc xắc được mặt 6 chấm là biến cố chắc chắn', 'Ngày mai trời có mưa là biến cố không thể', 'Biến cố nào cũng biết trước được kết quả'], 'Không thể khác với ít khi: không thể là không bao giờ xảy ra. Ngẫu nhiên là có thể xảy ra hoặc không.');
  T7[29] = [a29_loai, a29_hop, a29_vong, a29_dem, a29_mat, a29_ds];

  /* ---------- Bài 30. Làm quen với xác suất của biến cố ---------- */
  function a30_xx() { var k = rnd(1, 6), t = pick([['Số chấm nhỏ hơn 7', 1], ['Được mặt ' + rnd(7, 9) + ' chấm', 0], ['Số chấm là số có một chữ số', 1], ['Số chấm bằng 0', 0]]); return buoch('Gieo một con xúc xắc cân đối một lần.', ['Có ' + b(6) + ' mặt, khả năng xuất hiện như nhau', 'Xác suất được mặt ' + k + ' chấm: ' + op(1, 6), 'Xác suất của biến cố “' + t[0] + '”: ' + b(t[1])], 'Có 6 khả năng như nhau nên mỗi mặt có xác suất ' + ps(1, 6) + '. Biến cố “' + t[0] + '” ' + (t[1] ? 'luôn xảy ra nên có xác suất 1.' : 'không bao giờ xảy ra nên có xác suất 0.')); }
  function a30_the() { var n = rnd(7, 30), k = rnd(1, n), t = pick([['thẻ cùng loại ghi các số từ 1 đến ' + n, 'Rút ngẫu nhiên một thẻ', 'rút được thẻ số ' + k], ['vé số ghi các số từ 1 đến ' + n, 'Bốc ngẫu nhiên một vé', 'bốc được vé số ' + k], ['bạn, mỗi bạn một số thứ tự từ 1 đến ' + n, 'Chọn ngẫu nhiên một bạn', 'chọn được bạn số ' + k]]); return buoch('Có ' + n + ' ' + t[0] + '. ' + t[1] + '.', ['Số khả năng như nhau: ' + b(n), 'Xác suất để ' + t[2] + ': ' + op(1, n)], 'Có ' + n + ' khả năng xảy ra như nhau và luôn xảy ra đúng một trong các khả năng đó, nên mỗi khả năng có xác suất ' + ps(1, n) + '.'); }
  function a30_vong() { var n = pick([4, 5, 6, 8, 10, 12]), C = [], i, k = rnd(1, n); for (i = 0; i < n; i++) C.push(['v', 'x', 'l', 'd'][i % 4 === 3 && n % 2 ? 1 : i % 4]); if (n % 2) C[n - 1] = 'p'; return buoch('Vòng quay chia thành các phần bằng nhau. Quay mũi tên một lần.', ['Số phần bằng nhau: ' + b(n), 'Xác suất mũi tên chỉ vào phần ghi số ' + k + ': ' + op(1, n)], 'Đếm được ' + n + ' phần bằng nhau nên có ' + n + ' khả năng như nhau. Mỗi phần có xác suất ' + ps(1, n) + '.', { v: V('vq', C.join(','), 1), k: n + '.' + k }); }
  function a30_noi() { var n = pick([5, 8, 10, 12, 15, 20]), m = rnd(1, 6), L = lay([[pick(CC29.slice(0, 2)), '1'], [pick(KT29.slice(0, 3)), '0'], ['Tung đồng xu được mặt ' + pick(['ngửa', 'sấp']), '1/2'], ['Gieo xúc xắc được mặt ' + m + ' chấm', '1/6'], ['Rút được thẻ số ' + rnd(1, n) + ' trong ' + n + ' thẻ đánh số từ 1', '1/' + n], ['Đoán bừa đúng một câu có 4 lựa chọn', '1/4'], ['Rút thăm trúng tên mình trong 3 thăm', '1/3']], 4); return noi('Nối mỗi biến cố với xác suất của nó:', L, 'Chắc chắn có xác suất 1, không thể có xác suất 0. Có k khả năng như nhau thì mỗi khả năng có xác suất 1/k.'); }
  function a30_so() { var K = [['được mặt ngửa khi tung đồng xu', 2], ['được mặt ' + rnd(1, 6) + ' chấm khi gieo xúc xắc', 6], ['rút được thẻ số 1 trong 10 thẻ', 10], ['chọn đúng khi đoán bừa một câu có 4 lựa chọn', 4], ['rút trúng tên mình trong 20 thăm', 20], ['được mặt sấp khi tung đồng xu', 2]], L = lay(K, 2), c = L[0][1] === L[1][1] ? '=' : L[0][1] < L[1][1] ? '>' : '<'; return buoch('So sánh khả năng xảy ra của hai biến cố:', ['Xác suất ' + L[0][0] + ': ' + op(1, L[0][1]), 'Xác suất ' + L[1][0] + ': ' + op(1, L[1][1]), 'Xác suất thứ nhất {' + c + '} xác suất thứ hai'], 'Càng nhiều khả năng như nhau thì xác suất của mỗi khả năng càng nhỏ: ' + ps(1, L[0][1]) + ' ' + c + ' ' + ps(1, L[1][1]) + '.', { dau: '<=>' }); }
  function a30_xep() { var L = [pick(KT29), pick(['Gieo xúc xắc được mặt ' + rnd(1, 6) + ' chấm', 'Rút được thẻ số 3 trong 10 thẻ số 1 đến 10']), pick(['Tung đồng xu được mặt ngửa', 'Tung đồng xu được mặt sấp']), pick(CC29)]; return xep('Xếp các biến cố theo xác suất <b>từ nhỏ đến lớn</b>:', L, 'Không thể có xác suất 0, nhỏ nhất. Chắc chắn có xác suất 1, lớn nhất. Đồng xu có 2 khả năng nên xác suất là 1/2, lớn hơn xác suất của biến cố thứ hai.'); }
  var a30_ds = ds7('Xếp các ý nói về xác suất vào đúng nhóm:', ['Biến cố chắc chắn có xác suất bằng 1', 'Biến cố không thể có xác suất bằng 0', 'Xác suất là một số từ 0 đến 1', 'Tung đồng xu cân đối, xác suất được mặt ngửa là 1/2', 'Xác suất càng gần 1 thì càng dễ xảy ra'], ['Xác suất có thể bằng 2', 'Gieo xúc xắc, xác suất được mặt 6 chấm là 1/2', 'Biến cố không thể có xác suất bằng 1', 'Xác suất càng gần 0 thì càng dễ xảy ra', 'Mặt 6 chấm khó xuất hiện hơn mặt 1 chấm'], 'Xác suất đo khả năng xảy ra: từ 0 (không thể) đến 1 (chắc chắn). Xúc xắc cân đối thì sáu mặt có khả năng như nhau, mỗi mặt 1/6.');
  T7[30] = [a30_xx, a30_the, a30_vong, a30_noi, a30_so, a30_xep, a30_ds];

  /* ---------- Bài 31. Quan hệ giữa góc và cạnh đối diện trong một tam giác ---------- */
  function a31_doi() { var X = pick(['ABC', 'MNP', 'DEF', 'HIK', 'PQR', 'OAB']), g = pick([0, 1]), L = [[0, 1, 2], [1, 0, 2], [2, 0, 1]].map(function (k) { return ['Góc ' + X[k[0]], 'Cạnh ' + X[k[1]] + X[k[2]]]; }); return noi('Trong tam giác ' + X + ', nối mỗi ' + (g ? 'góc với cạnh' : 'cạnh với góc') + ' đối diện:', g ? L : L.map(function (x) { return x.slice().reverse(); }), 'Cạnh đối diện với một góc là cạnh không chứa đỉnh của góc đó: ' + L.map(function (x) { return x[0].toLowerCase().replace(/ .*/, '') + ' ' + x[0].slice(4) + ' đối diện ' + x[1].toLowerCase().replace(/ .*/, '') + ' ' + x[1].slice(5); }).join('; ') + '.', { key: 'a31d' + X + g }); }
  function a31_xepG() { var c = baCanh(), K = [['Góc C', c[0], 'AB'], ['Góc A', c[1], 'BC'], ['Góc B', c[2], 'AC']].sort(function (x, y) { return x[1] - y[1]; }), t = rnd(0, 1); if (t) K.reverse(); return xep('Tam giác ABC có AB = ' + c[0] + ' cm, BC = ' + c[1] + ' cm, AC = ' + c[2] + ' cm. Xếp ba góc theo thứ tự <b>từ ' + (t ? 'lớn đến bé' : 'bé đến lớn') + '</b>:', K.map(function (x) { return x[0]; }), 'Góc đối diện với cạnh lớn hơn thì lớn hơn. So các cạnh: ' + K.map(function (x) { return x[2] + ' = ' + x[1]; }).join(t ? ' > ' : ' < ') + ', nên thứ tự các góc là ' + K.map(function (x) { return x[0].toLowerCase().slice(0, -1) + x[0].slice(-1); }).join('; ') + '.', { visual: veCanh(c), key: 'a31g' + c.join() + t }); }
  function a31_xepC() { var g, t = rnd(0, 1), K; do { g = ba(40); } while (new Set(g).size < 3 || Math.min(Math.abs(g[0] - g[1]), Math.abs(g[1] - g[2]), Math.abs(g[0] - g[2])) < 4); K = [['Cạnh BC', g[0], 'A'], ['Cạnh AC', g[1], 'B'], ['Cạnh AB', g[2], 'C']].sort(function (x, y) { return t ? y[1] - x[1] : x[1] - y[1]; }); return xep('Tam giác ABC có số đo các góc như hình. Xếp ba cạnh theo thứ tự <b>từ ' + (t ? 'lớn đến bé' : 'bé đến lớn') + '</b>:', K.map(function (x) { return x[0]; }), 'Cạnh đối diện với góc lớn hơn thì lớn hơn. So các góc: ' + K.map(function (x) { return x[2] + ' = ' + x[1] + '°'; }).join(t ? ' > ' : ' < ') + '.', { visual: veTG(tamGiac(g[0], g[1], 200, 125), '', 'BAC=' + g[0] + '°;ABC=' + g[1] + '°;ACB=' + g[2] + '°'), key: 'a31c' + g.join() + t }); }
  function a31_dau() { var X = pick(['ABC', 'MNP', 'DEF', 'HIK']), a, c, u, v; do { a = rnd(4, 15); c = rnd(4, 15); u = rnd(30, 80); v = rnd(30, 80); } while (a === c || u === v); return buoch('Điền dấu thích hợp:', ['Tam giác ' + X + ' có ' + X[0] + X[1] + ' = ' + a + ' cm, ' + X[0] + X[2] + ' = ' + c + ' cm thì góc ' + X[2] + ' {' + (a > c ? '>' : '<') + '} góc ' + X[1], 'Tam giác ' + X + ' có góc ' + X[0] + ' = ' + u + '°, góc ' + X[1] + ' = ' + v + '° thì ' + X[1] + X[2] + ' {' + (u > v ? '>' : '<') + '} ' + X[0] + X[2]], 'Góc ' + X[2] + ' đối diện cạnh ' + X[0] + X[1] + ', góc ' + X[1] + ' đối diện cạnh ' + X[0] + X[2] + '. Cạnh lớn hơn thì góc đối diện lớn hơn và ngược lại.', { dau: '<>' }); }
  function a31_tinh() { var g; do { g = ba(35); } while (Math.min(Math.abs(g[0] - g[1]), Math.abs(g[1] - g[2]), Math.abs(g[0] - g[2])) < 3); return buoch('Tam giác ABC có góc A = ' + g[0] + '°, góc B = ' + g[1] + '°. Tính góc C rồi so sánh các cạnh:', ['Góc C = ' + dd(g[2]), 'BC {' + (g[0] > g[1] ? '>' : '<') + '} AC', 'AC {' + (g[1] > g[2] ? '>' : '<') + '} AB'], 'Góc C = 180° − ' + g[0] + '° − ' + g[1] + '° = ' + g[2] + '°. BC đối diện góc A, AC đối diện góc B, AB đối diện góc C. Góc lớn hơn thì cạnh đối diện lớn hơn.', { dau: '<>' }); }
  function a31_tu() { var X = pick(['ABC', 'MNP', 'DEF', 'HIK', 'PQR']), i = rnd(0, 2), a = pick([90, rnd(95, 135)]), K = [0, 1, 2].filter(function (j) { return j !== i; }); return chon('Tam giác ' + X + ' có góc ' + X[i] + ' = ' + a + '°. Cạnh nào là cạnh lớn nhất?', X[K[0]] + X[K[1]], [X[Math.min(i, K[0])] + X[Math.max(i, K[0])], X[Math.min(i, K[1])] + X[Math.max(i, K[1])]], 'Góc ' + X[i] + ' = ' + a + '° là góc lớn nhất vì hai góc còn lại phải nhọn. Cạnh đối diện với góc ' + X[i] + ' là ' + X[K[0]] + X[K[1]] + ' nên là cạnh lớn nhất.', { l: 'sym' }); }
  var a31_ds = ds7('Xếp các ý nói về góc và cạnh đối diện vào đúng nhóm:', ['Góc đối diện với cạnh lớn hơn thì lớn hơn', 'Cạnh đối diện với góc lớn hơn thì lớn hơn', 'Trong tam giác vuông, cạnh huyền là cạnh lớn nhất', 'Trong tam giác tù, cạnh đối diện góc tù là cạnh lớn nhất', 'Tam giác ABC: cạnh BC đối diện với góc A'], ['Góc đối diện với cạnh lớn hơn thì bé hơn', 'Trong tam giác vuông, cạnh góc vuông là cạnh lớn nhất', 'Tam giác ABC: cạnh AB đối diện với góc A', 'Hai góc bằng nhau thì hai cạnh đối diện khác nhau', 'Góc lớn nhất của tam giác luôn là góc tù'], 'Cạnh và góc đối diện cùng lớn, cùng bé. Cạnh đối diện với góc A là cạnh không chứa chữ A.');
  T7[31] = [a31_doi, a31_xepG, a31_xepC, a31_dau, a31_tinh, a31_tu, a31_ds];

  /* ---------- Bài 32. Quan hệ giữa đường vuông góc và đường xiên ---------- */
  function a32_hinh() { return xien([['B', -rnd(45, 65)], ['C', rnd(75, 110)]]); }
  function a32_kc() { var h = rnd(3, 12), p = h + rnd(1, 5), q = p + rnd(1, 6); return buoch('AH vuông góc với đường thẳng d. Biết AH = ' + h + ' cm, AB = ' + p + ' cm, AC = ' + q + ' cm.', ['Khoảng cách từ A đến d: ' + b(h) + ' cm', 'Đoạn ngắn nhất nối A với một điểm của d dài ' + b(h) + ' cm', 'AB dài hơn khoảng cách đó ' + b(p - h) + ' cm'], 'Khoảng cách từ A đến d là độ dài đường vuông góc AH. Mọi đường xiên như AB, AC đều dài hơn AH.', { v: a32_hinh() }); }
  function a32_noi() { var N = pick([['A', 'H', 'B', 'd'], ['M', 'K', 'N', 'a'], ['P', 'I', 'Q', 'm']]); return noi('Từ điểm ' + N[0] + ' nằm ngoài đường thẳng ' + N[3] + ', kẻ ' + N[0] + N[1] + ' ⊥ ' + N[3] + ' tại ' + N[1] + ', kẻ ' + N[0] + N[2] + ' đến một điểm khác ' + N[2] + ' của ' + N[3] + '. Nối cho đúng:', lay([['Đoạn ' + N[0] + N[1], 'đường vuông góc'], ['Đoạn ' + N[0] + N[2], 'đường xiên'], ['Độ dài ' + N[0] + N[1], 'khoảng cách từ ' + N[0] + ' đến ' + N[3]], ['Điểm ' + N[1], 'chân đường vuông góc'], ['Góc ' + N[0] + N[1] + N[2], 'góc vuông']], 4), N[0] + N[1] + ' vuông góc với ' + N[3] + ' nên là đường vuông góc, độ dài của nó là khoảng cách từ ' + N[0] + ' đến ' + N[3] + '. ' + N[0] + N[2] + ' không vuông góc nên là đường xiên.'); }
  function a32_cn() { var a = rnd(4, 15), c = rnd(3, 12), t = rnd(0, 2); if (a === c) return a32_cn(); if (t === 0) return buoch('Hình vuông ABCD có cạnh ' + a + ' cm.', ['Khoảng cách từ A đến đường thẳng BC: ' + b(a) + ' cm', 'Khoảng cách từ A đến đường thẳng CD: ' + b(a) + ' cm'], 'AB ⊥ BC nên khoảng cách từ A đến BC là AB. AD ⊥ CD nên khoảng cách từ A đến CD là AD. Hai cạnh đều dài ' + a + ' cm.'); return buoch('Hình chữ nhật ABCD có AB = ' + a + ' cm, AD = ' + c + ' cm.', t === 1 ? ['Khoảng cách từ A đến đường thẳng BC: ' + b(a) + ' cm', 'Khoảng cách từ A đến đường thẳng CD: ' + b(c) + ' cm'] : ['Khoảng cách từ C đến đường thẳng AD: ' + b(a) + ' cm', 'Khoảng cách từ C đến đường thẳng AB: ' + b(c) + ' cm'], (t === 1 ? 'AB ⊥ BC nên khoảng cách từ A đến BC là AB = ' + a + ' cm. AD ⊥ CD nên khoảng cách từ A đến CD là AD = ' + c + ' cm.' : 'CD ⊥ AD nên khoảng cách từ C đến AD là CD = AB = ' + a + ' cm. CB ⊥ AB nên khoảng cách từ C đến AB là CB = AD = ' + c + ' cm.')); }
  function a32_vuong() { var t = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [10, 24, 26]]), X = pick(['ABC', 'MNP', 'DEF', 'HIK']); return buoch('Tam giác ' + X + ' vuông tại ' + X[0] + ', ' + X[0] + X[1] + ' = ' + t[0] + ' cm, ' + X[0] + X[2] + ' = ' + t[1] + ' cm, ' + X[1] + X[2] + ' = ' + t[2] + ' cm.', ['Khoảng cách từ ' + X[1] + ' đến đường thẳng ' + X[0] + X[2] + ': ' + b(t[0]) + ' cm', 'Khoảng cách từ ' + X[2] + ' đến đường thẳng ' + X[0] + X[1] + ': ' + b(t[1]) + ' cm'], X[1] + X[0] + ' ⊥ ' + X[0] + X[2] + ' nên khoảng cách từ ' + X[1] + ' đến ' + X[0] + X[2] + ' là ' + X[0] + X[1] + '. ' + X[1] + X[2] + ' là đường xiên nên dài hơn cả hai cạnh góc vuông.', { v: V('hh', diem([[X[0], 0, 0, 'bl'], [X[1], 0, -90, 't'], [X[2], 130, 0, 'br']]), X + '*', '', X[1] + X[0] + X[2] + '=r'), k: X }); }
  function a32_dau() { return buoch('AH ⊥ d, các điểm B và C nằm trên d. Điền dấu thích hợp:', ['AH {<} AB', 'AC {>} AH', 'Khoảng cách từ A đến d {=} AH'].slice(0).sort(function () { return Math.random() - 0.5; }), 'Đường vuông góc AH ngắn hơn mọi đường xiên kẻ từ A đến d. Độ dài AH chính là khoảng cách từ A đến d.', { dau: '<=>', v: a32_hinh() }); }
  function a32_di() { var N = pick([['bơi vào bờ', 'bờ', 'bạn Nam'], ['đi bộ ra con đường', 'con đường', 'bạn Mai'], ['chèo thuyền vào bờ', 'bờ', 'bác Tư']]), h = rnd(4, 9) * 10, p = h + rnd(1, 4) * 5, q = p + rnd(1, 4) * 5; return sod('Từ điểm A, ' + N[2] + ' muốn ' + N[0] + ' theo đường thẳng ngắn nhất. AH ⊥ d (d là ' + N[1] + '), AH = ' + h + ' m, AB = ' + p + ' m, AC = ' + q + ' m. Quãng đường ngắn nhất dài bao nhiêu?', h, 'm', 'Đường vuông góc AH là đường ngắn nhất kẻ từ A đến d nên quãng đường ngắn nhất là ' + h + ' m.', a32_hinh(), { key: 'a32i' + h + '.' + p + '.' + q }); }
  var a32_ds = ds7('Xếp các ý nói về đường vuông góc và đường xiên vào đúng nhóm:', ['Đường vuông góc ngắn hơn mọi đường xiên kẻ từ cùng một điểm', 'Khoảng cách từ A đến d là độ dài đường vuông góc kẻ từ A đến d', 'Trong tam giác vuông, cạnh huyền dài hơn mỗi cạnh góc vuông', 'Từ A chỉ kẻ được một đường vuông góc với d', 'Từ A kẻ được nhiều đường xiên đến d'], ['Đường xiên là đường ngắn nhất kẻ từ A đến d', 'Khoảng cách từ A đến d là độ dài đường xiên dài nhất', 'Đường vuông góc dài hơn đường xiên', 'Từ A kẻ được nhiều đường vuông góc với d', 'Từ A chỉ kẻ được một đường xiên đến d'], 'Từ một điểm ngoài đường thẳng chỉ có một đường vuông góc nhưng có vô số đường xiên. Đường vuông góc ngắn nhất nên dùng làm khoảng cách.');
  T7[32] = [a32_kc, a32_noi, a32_cn, a32_vuong, a32_dau, a32_di, a32_ds];

  /* ---------- Bài 33. Quan hệ giữa ba cạnh của một tam giác ---------- */
  function ba33(t) { var L; do { L = [rnd(2, 14), rnd(2, 14), rnd(3, 20)].sort(function (x, y) { return x - y; }); } while (t ? L[0] + L[1] <= L[2] : L[0] + L[1] > L[2] || L[2] - L[0] - L[1] > 4); return L; }
  function a33_kt() { var t = rnd(0, 1), L = ba33(t); return buoch('Kiểm tra ba độ dài ' + L.join(' cm; ') + ' cm có là ba cạnh của một tam giác không:', ['Tổng hai cạnh ngắn: ' + L[0] + ' + ' + L[1] + ' = ' + b(L[0] + L[1]) + ' (cm)', 'Tổng đó {' + H.dau3(L[0] + L[1], L[2]) + '} cạnh dài nhất'], L[0] + L[1] > L[2] ? L[0] + L[1] + ' > ' + L[2] + ' nên ba độ dài này là ba cạnh của một tam giác.' : L[0] + L[1] + ' không lớn hơn ' + L[2] + ' nên không có tam giác nào có ba cạnh như vậy.', { dau: '<=>' }); }
  function a33_nhom() { var k = rnd(2, 3), A = [], s; while (A.length < 5) { s = ba33(A.length < k ? 1 : 0).join(' cm; ') + ' cm'; if (!A.some(function (x) { return x[0] === s; })) A.push([s, A.length < k ? 0 : 1]); } return nhom('Bộ ba độ dài nào là ba cạnh của một tam giác?', ['Có tam giác', 'Không có'], A, 'Cộng hai độ dài bé: tổng lớn hơn độ dài lớn nhất thì có tam giác. Ví dụ ' + A[0][0] + ' có tổng hai độ dài bé lớn hơn độ dài lớn nhất.'); }
  function a33_x() { var a, c; do { a = rnd(3, 15); c = rnd(2, 12); } while (a <= c + 1); return buoch('Tam giác ABC có AB = ' + a + ' cm, AC = ' + c + ' cm. Độ dài BC nằm trong khoảng nào?', [a + ' − ' + c + ' < BC < ' + a + ' + ' + c, 'Tức là ' + b(a - c) + ' < BC < ' + b(a + c) + ' (cm)'], 'Mỗi cạnh lớn hơn hiệu và nhỏ hơn tổng của hai cạnh kia: ' + (a - c) + ' < BC < ' + (a + c) + '.'); }
  function a33_can() { var a = rnd(2, 8), c = 2 * a + rnd(0, 6); return buoch('Một tam giác cân có hai cạnh dài ' + a + ' cm và ' + c + ' cm.', ['Cạnh thứ ba dài ' + b(c) + ' cm', 'Chu vi tam giác: ' + b(2 * c + a) + ' cm'], 'Cạnh thứ ba bằng ' + a + ' cm hoặc ' + c + ' cm. Nếu là ' + a + ' cm thì ' + a + ' + ' + a + ' = ' + 2 * a + ' không lớn hơn ' + c + ', không có tam giác. Vậy cạnh thứ ba là ' + c + ' cm, chu vi ' + c + ' + ' + c + ' + ' + a + ' = ' + (2 * c + a) + ' (cm).'); }
  function a33_chon() { var a, c, D1, S1, i; do { a = rnd(4, 12); c = rnd(2, 9); } while (a - c < 2); D1 = []; S1 = [a - c, a + c]; for (i = a - c + 1; i < a + c; i++) D1.push(i); for (i = 1; i < a - c; i++) S1.push(i); S1.push(a + c + 1, a + c + 3); return nhieu('Hai cạnh của một tam giác dài ' + a + ' cm và ' + c + ' cm. Cạnh thứ ba có thể dài bao nhiêu?', lay(D1, rnd(2, Math.min(3, D1.length))).map(function (x) { return x + ' cm'; }), lay(S1, 3).map(function (x) { return x + ' cm'; }), 'Cạnh thứ ba phải lớn hơn ' + a + ' − ' + c + ' = ' + (a - c) + ' và nhỏ hơn ' + a + ' + ' + c + ' = ' + (a + c) + ' (cm). Bằng đúng hai số này cũng không được.'); }
  function a33_nguyen() { var a, c; do { a = rnd(4, 15); c = rnd(3, 12); } while (a - c < 1); return buoch('Tam giác có hai cạnh ' + a + ' cm và ' + c + ' cm, cạnh thứ ba là số nguyên xăng-ti-mét.', ['Cạnh thứ ba ngắn nhất là ' + b(a - c + 1) + ' cm', 'Cạnh thứ ba dài nhất là ' + b(a + c - 1) + ' cm'], 'Cạnh thứ ba lớn hơn ' + (a - c) + ' và nhỏ hơn ' + (a + c) + '. Số nguyên bé nhất là ' + (a - c + 1) + ', lớn nhất là ' + (a + c - 1) + '.'); }
  var a33_ds = ds7('Xếp các ý nói về ba cạnh của tam giác vào đúng nhóm:', ['Tổng hai cạnh bất kì lớn hơn cạnh còn lại', 'Ba độ dài 3 cm; 4 cm; 5 cm là ba cạnh của một tam giác', 'Mỗi cạnh lớn hơn hiệu hai cạnh còn lại', 'Chỉ cần so tổng hai cạnh ngắn với cạnh dài nhất', 'Đi thẳng từ A đến B ngắn hơn đi qua điểm C ngoài đoạn AB'], ['Ba độ dài 2 cm; 3 cm; 5 cm là ba cạnh của một tam giác', 'Tổng hai cạnh có thể bằng cạnh thứ ba', 'Ba độ dài bất kì nào cũng tạo thành tam giác', 'Ba độ dài 1 cm; 2 cm; 6 cm là ba cạnh của một tam giác', 'Mỗi cạnh lớn hơn tổng hai cạnh còn lại'], '2 + 3 = 5 nên ba đoạn 2 cm; 3 cm; 5 cm nằm thẳng hàng, không thành tam giác. Tổng hai cạnh phải lớn hơn hẳn cạnh thứ ba.');
  T7[33] = [a33_kt, a33_nhom, a33_x, a33_can, a33_chon, a33_nguyen, a33_ds];

  /* ---------- Bài 34. Ba đường trung tuyến, ba đường phân giác của một tam giác ---------- */
  var TT34 = [['AM', 'AG', 'GM', 'M'], ['BN', 'BG', 'GN', 'N'], ['CP', 'CG', 'GP', 'P']];
  function a34_g() { var k = rnd(2, 15), X = pick(TT34), t = rnd(0, 2), D0 = ['đường trung tuyến ' + X[0] + ' = ' + 3 * k, X[1] + ' = ' + 2 * k, X[2] + ' = ' + k][t], L = [X[0] + ' = ' + b(3 * k) + ' cm', X[1] + ' = ' + b(2 * k) + ' cm', X[2] + ' = ' + b(k) + ' cm'].filter(function (x, i) { return i !== t; }); return buoch('G là trọng tâm của tam giác ABC, ' + D0 + ' cm. Tính:', L, 'Trọng tâm G chia đường trung tuyến ' + X[0] + ' thành 3 phần bằng nhau: ' + X[1] + ' chiếm 2 phần, ' + X[2] + ' chiếm 1 phần. Mỗi phần dài ' + k + ' cm.', { v: veTT(X[3] === 'M' ? ['M', 'N'] : ['M', X[3]]), k: X[0] }); }
  function a34_ten() {
    var k = rnd(0, 2), P = k === 2 ? 'A:82:-120:t,B:0:0:bl,C:164:0:br,D:82:0:b' : k ? 'A:58:-122:t,B:0:0:bl,C:178:0:br,D:' + r2(178 * kc([0, 0], [58, -122]) / (kc([0, 0], [58, -122]) + kc([58, -122], [178, 0]))) + ':0:b' : 'A:50:-120:t,B:0:0:bl,C:178:0:br,D:89:0:b';
    if (rnd(0, 1)) P = P.split(',').map(function (x) { var y = x.split(':'); y[1] = r2(180 - y[1]); if (y[0] === 'B') y[3] = 'br'; if (y[0] === 'C') y[3] = 'bl'; return y.join(':'); }).join(',');
    return thu('Trong hình, AD là đường gì của tam giác ABC?', ['Chỉ là đường trung tuyến', 'Chỉ là đường phân giác', 'Vừa là đường trung tuyến, vừa là đường phân giác'], k, ['BD = CD nên D là trung điểm của BC, AD là đường trung tuyến. Hai góc ở A không bằng nhau.', 'Hai góc BAD và CAD bằng nhau nên AD là đường phân giác. D không là trung điểm của BC.', 'BD = CD và hai góc ở A bằng nhau nên AD vừa là đường trung tuyến, vừa là đường phân giác.'][k], { l: 'list', v: V('hh', P, 'ABC*;AD', k === 1 ? '' : 'BD1,CD1', k === 0 ? '' : 'BAD=1;CAD=1'), k: P });
  }
  function a34_phan() { var g; do { g = ba(40); } while (g[1] % 2 || g[2] % 2); return buoch('Tam giác ABC có góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Hai đường phân giác BI và CI cắt nhau tại I.', ['Góc IBC = ' + dd(g[1] / 2), 'Góc ICB = ' + dd(g[2] / 2), 'Góc ABI = ' + dd(g[1] / 2)], 'Tia phân giác chia góc thành hai góc bằng nhau: ' + g[1] + '° : 2 = ' + g[1] / 2 + '°, ' + g[2] + '° : 2 = ' + g[2] / 2 + '°.', { v: veI(tamGiac(g[0], g[1], 215, 135), { l: 'BI;CI' }) }); }
  function a34_deu() { var r = rnd(2, 15), t = rnd(0, 2), N = ['ID', 'IE', 'IF']; return buoch('I là giao điểm ba đường phân giác của tam giác ABC. Kẻ ID ⊥ BC, IE ⊥ AC, IF ⊥ AB. Biết ' + N[t] + ' = ' + r + ' cm.', N.filter(function (x, i) { return i !== t; }).map(function (x) { return x + ' = ' + b(r) + ' cm'; }), 'Giao điểm ba đường phân giác cách đều ba cạnh của tam giác nên ID = IE = IF = ' + r + ' cm.', { v: veI(tamGiac(rnd(55, 80), rnd(48, 66), 215, 135), { chan: 1 }), k: t }); }
  function a34_trung() { var m = rnd(3, 15), n = rnd(3, 15); if (m === n) return a34_trung(); return buoch('AM và BN là hai đường trung tuyến của tam giác ABC. Biết BC = ' + 2 * m + ' cm, AN = ' + n + ' cm.', ['BM = MC = ' + b(m) + ' cm', 'NC = ' + b(n) + ' cm', 'AC = ' + b(2 * n) + ' cm'], 'Đường trung tuyến nối đỉnh với trung điểm cạnh đối diện. M là trung điểm của BC nên BM = MC = ' + 2 * m + ' : 2 = ' + m + ' cm. N là trung điểm của AC nên NC = AN = ' + n + ' cm.', { v: veTT(['M', 'N']) }); }
  function a34_noi() { var X = pick(TT34); return noi('G là trọng tâm tam giác ABC, ' + X[0] + ' là đường trung tuyến. Nối mỗi tỉ số với giá trị của nó:', [[X[1] + ' : ' + X[0], '2 : 3'], [X[2] + ' : ' + X[0], '1 : 3'], [X[1] + ' : ' + X[2], '2 : 1'], [X[2] + ' : ' + X[1], '1 : 2']], X[0] + ' gồm 3 phần bằng nhau, ' + X[1] + ' gồm 2 phần, ' + X[2] + ' gồm 1 phần.', { visual: veTT(X[3] === 'M' ? ['M', 'N'] : ['M', X[3]]), key: 'a34n' + X[0] }); }
  var a34_ds = ds7('Xếp các ý nói về đường trung tuyến và đường phân giác vào đúng nhóm:', ['Ba đường trung tuyến cắt nhau tại trọng tâm', 'Giao điểm ba đường phân giác cách đều ba cạnh', 'Đường trung tuyến đi qua trung điểm của một cạnh', 'Mỗi tam giác có ba đường trung tuyến', 'Trọng tâm cách đỉnh bằng 2/3 đường trung tuyến'], ['Trọng tâm là trung điểm của đường trung tuyến', 'Giao điểm ba đường trung tuyến cách đều ba cạnh', 'Đường phân giác luôn đi qua trung điểm của cạnh', 'Mỗi tam giác chỉ có một đường phân giác', 'Trọng tâm có thể nằm ngoài tam giác'], 'Trung tuyến thì nhớ trung điểm, phân giác thì nhớ chia đôi góc. Trọng tâm chia trung tuyến theo tỉ số 2 : 1 tính từ đỉnh.');
  T7[34] = [a34_g, a34_ten, a34_phan, a34_deu, a34_trung, a34_noi, a34_ds];

  /* ---------- Bài 35. Ba đường trung trực, ba đường cao của một tam giác ---------- */
  function a35_ten() {
    var k = rnd(0, 3), T = ['Đường cao', 'Đường trung trực của cạnh BC', 'Đường trung tuyến', 'Đường phân giác'], l = rnd(0, 1), f = function (P) { return l ? P.map(function (p) { return [p[0], r2(180 - p[1]), p[2], { bl: 'br', br: 'bl' }[p[3]] || p[3]]; }) : P; };
    var A = [56, -120], C = [180, 0], pg = 180 * kc([0, 0], A) / (kc([0, 0], A) + kc(A, C)), D0 = [[56, 0], [90, 0], [90, 0], [pg, 0]][k], P = [pt('A', A, 't'), pt('B', [0, 0], 'bl'), pt('C', C, 'br'), pt('D', D0, 'b')], L = 'ABC*;AD', v = '', g = '';
    if (k === 0) g = 'ADC=r'; if (k === 1) { P[3] = pt('M', [90, 0], 'b'); P.push(['X', 90, -132, '0'], ['Y', 90, 20, '0']); L = 'ABC*;XY:d'; v = 'BM1,CM1'; g = 'XMC=r'; } if (k === 2) v = 'BD1,CD1'; if (k === 3) g = 'BAD=1;CAD=1';
    return thu(k === 1 ? 'Đường thẳng d trong hình là đường gì?' : 'Đoạn thẳng AD trong hình là đường gì của tam giác ABC?', T, k, ['AD đi qua đỉnh A và vuông góc với cạnh BC nên là đường cao.', 'd vuông góc với BC tại trung điểm M nên là đường trung trực của cạnh BC.', 'D là trung điểm của BC nên AD là đường trung tuyến.', 'AD chia góc A thành hai góc bằng nhau nên là đường phân giác.'][k], { l: 'list', v: V('hh', diem(f(P)), L, v, g), k: k + '.' + l });
  }
  function a35_o() { var r = rnd(3, 20), t = rnd(0, 2), N = ['OA', 'OB', 'OC']; return buoch('O là giao điểm ba đường trung trực của tam giác ABC. Biết ' + N[t] + ' = ' + r + ' cm.', N.filter(function (x, i) { return i !== t; }).map(function (x) { return x + ' = ' + b(r) + ' cm'; }), 'Giao điểm ba đường trung trực cách đều ba đỉnh của tam giác nên OA = OB = OC = ' + r + ' cm.', { v: V('hh', (function () { var T = tamGiac(rnd(58, 74), rnd(54, 66), 215, 150), O = tamNgoai(T); return diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('O', O, 'r.'), pt('M', giua(T.B, T.C), '0'), pt('N', giua(T.A, T.C), '0'), pt('P', giua(T.A, T.B), '0')]); })(), 'ABC*;OM>;ON>;OP>;OA-;OB-;OC-', 'BM1,CM1,AN2,CN2,AP3,BP3', 'OMC=r;ONC=r;OPA=r'), k: t }); }
  function a35_cao() { var g, T; do { g = ba(44); } while (g[2] > 80); T = tamGiac(g[0], g[1], 205, 130); return buoch('AD là đường cao của tam giác ABC. Biết góc B = ' + g[1] + '°, góc C = ' + g[2] + '°.', ['Góc ADB = ' + dd(90), 'Góc BAD = 90° − ' + g[1] + '° = ' + dd(90 - g[1]), 'Góc CAD = ' + dd(90 - g[2])], 'AD ⊥ BC nên tam giác ABD và tam giác ACD vuông tại D. Hai góc nhọn của tam giác vuông có tổng 90°: góc CAD = 90° − ' + g[2] + '° = ' + (90 - g[2]) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', [T.A[0], 0], 'b')]), 'ABC*;AD', '', 'ADC=r;ABC=' + g[1] + '°;ACB=' + g[2] + '°') }); }
  function a35_noi() { return noi('Nối cho đúng:', lay([['Đường cao', 'Qua đỉnh và vuông góc với cạnh đối diện'], ['Đường trung trực của một cạnh', 'Vuông góc với cạnh tại trung điểm'], ['Trực tâm', 'Giao điểm ba đường cao'], ['Điểm cách đều ba đỉnh', 'Giao điểm ba đường trung trực'], ['Trọng tâm', 'Giao điểm ba đường trung tuyến'], ['Điểm cách đều ba cạnh', 'Giao điểm ba đường phân giác']], 4), 'Bốn điểm đặc biệt: trực tâm (ba đường cao), trọng tâm (ba trung tuyến), điểm cách đều ba đỉnh (ba trung trực), điểm cách đều ba cạnh (ba phân giác).'); }
  function a35_viTri() { var t = rnd(0, 1); return noi(t ? 'Trực tâm của mỗi loại tam giác nằm ở đâu? Nối cho đúng:' : 'Giao điểm ba đường trung trực của mỗi loại tam giác nằm ở đâu? Nối cho đúng:', [['Tam giác nhọn', 'Bên trong tam giác'], ['Tam giác vuông', t ? 'Trùng với đỉnh góc vuông' : 'Trung điểm cạnh huyền'], ['Tam giác tù', 'Bên ngoài tam giác']], t ? 'Trong tam giác vuông, hai cạnh góc vuông cũng là hai đường cao nên ba đường cao gặp nhau ở đỉnh góc vuông.' : 'Trong tam giác vuông, trung điểm cạnh huyền cách đều ba đỉnh.'); }
  function a35_can() { var a = rnd(20, 60) * 2, m = rnd(3, 12), T = tgCan(a); return buoch('Tam giác ABC cân tại A, đường cao AM. Biết BC = ' + 2 * m + ' cm, góc BAC = ' + a + '°.', ['BM = CM = ' + b(m) + ' cm', 'Góc BAM = góc CAM = ' + dd(a / 2), 'Góc AMB = ' + dd(90)], 'Trong tam giác cân tại A, đường cao kẻ từ A cũng là đường trung tuyến, đường phân giác và đường trung trực của BC. Vì vậy M là trung điểm của BC và AM chia đôi góc A.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('M', [T.w / 2, 0], 'b')]), 'ABC*;AM', 'AB1,AC1', 'AMC=r') }); }
  var a35_ds = ds7('Xếp các ý nói về đường cao và đường trung trực vào đúng nhóm:', ['Ba đường cao cùng đi qua trực tâm', 'Giao điểm ba đường trung trực cách đều ba đỉnh', 'Trực tâm của tam giác vuông là đỉnh góc vuông', 'Đường cao kẻ từ A vuông góc với BC', 'Tam giác cân tại A: đường cao kẻ từ A cũng là đường trung tuyến'], ['Đường cao luôn đi qua trung điểm của cạnh', 'Giao điểm ba đường cao cách đều ba đỉnh', 'Trực tâm luôn nằm bên trong tam giác', 'Đường trung trực của BC luôn đi qua đỉnh A', 'Giao điểm ba đường trung trực là trực tâm'], 'Đường cao thì vuông góc nhưng chưa chắc qua trung điểm. Đường trung trực thì vừa vuông góc vừa qua trung điểm, nhưng chưa chắc qua đỉnh.');
  T7[35] = [a35_ten, a35_o, a35_cao, a35_noi, a35_viTri, a35_can, a35_ds];

  /* ---------- Bài 36. Hình hộp chữ nhật và hình lập phương ---------- */
  function a36_xq() { var x = hopCN(12), P = 2 * (x[0] + x[1]); return buoch('Tính diện tích xung quanh của hình hộp chữ nhật trong hình:', ['Chu vi đáy: 2 · (' + x[0] + ' + ' + x[1] + ') = ' + b(P) + ' (cm)', 'Diện tích xung quanh: ' + b(P * x[2]) + ' cm²'], 'Diện tích xung quanh = chu vi đáy · chiều cao = ' + P + ' · ' + x[2] + ' = ' + P * x[2] + ' (cm²).', { v: veHop(x) }); }
  function a36_v() { var x = hopCN(12); return buoch('Tính thể tích của hình hộp chữ nhật trong hình:', ['Diện tích đáy: ' + x[0] + ' · ' + x[1] + ' = ' + b(x[0] * x[1]) + ' (cm²)', 'Thể tích: ' + b(x[0] * x[1] * x[2]) + ' cm³'], 'Thể tích = dài · rộng · cao = ' + x.join(' · ') + ' = ' + vn(x[0] * x[1] * x[2]) + ' (cm³).', { v: veHop(x) }); }
  function a36_lp() { var a = rnd(2, 12), t = rnd(0, 1); return t ? buoch('Một hình lập phương có cạnh ' + a + ' cm.', ['Diện tích một mặt: ' + b(a * a) + ' cm²', 'Diện tích xung quanh (4 mặt): ' + b(4 * a * a) + ' cm²'], 'Mỗi mặt là hình vuông cạnh ' + a + ' cm: ' + a + ' · ' + a + ' = ' + a * a + ' (cm²). Bốn mặt bên: 4 · ' + a * a + ' = ' + 4 * a * a + ' (cm²).') : sod('Hình lập phương có cạnh ' + a + ' cm. Tính thể tích.', a * a * a, 'cm³', 'Thể tích = cạnh · cạnh · cạnh = ' + a + ' · ' + a + ' · ' + a + ' = ' + vn(a * a * a) + ' (cm³).'); }
  function a36_dem() { var t = rnd(0, 1), h = t ? 'hình lập phương' : 'hình hộp chữ nhật'; return noi('Nối cho đúng về ' + h + ':', [['Số mặt', '6'], ['Số đỉnh', '8'], ['Số cạnh', '12'], ['Số đường chéo', '4']], cl(h) + ' có 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.', { key: 'a36d' + t }); }
  function a36_canh() { var x = hopCN(12), h = 'ABCD.A′B′C′D′', K = lay([['CD', x[0]], ['A′B′', x[0]], ['BC', x[1]], ['B′C′', x[1]], ['BB′', x[2]], ['DD′', x[2]], ['A′D′', x[1]], ['C′D′', x[0]], ['CC′', x[2]]], 3); return buoch('Hình hộp chữ nhật ' + h + ' có AB = ' + x[0] + ' cm, AD = ' + x[1] + ' cm, AA′ = ' + x[2] + ' cm.', K.map(function (k) { return k[0] + ' = ' + b(k[1]) + ' cm'; }), 'Các cạnh song song với AB dài ' + x[0] + ' cm, song song với AD dài ' + x[1] + ' cm, song song với AA′ dài ' + x[2] + ' cm.'); }
  function a36_ct() { var c = pick([['a', 'b', 'c'], ['a', 'b', 'h'], ['m', 'n', 'p']]), a = c[0], d = c[1], h = c[2]; return noi('Hình hộp chữ nhật có đáy dài ' + a + ', rộng ' + d + ', chiều cao ' + h + '; hình lập phương cạnh ' + a + '. Nối với công thức đúng:', [['Diện tích xung quanh hình hộp chữ nhật', '2(' + a + ' + ' + d + ')' + h], ['Thể tích hình hộp chữ nhật', a + d + h], ['Diện tích xung quanh hình lập phương', '4' + a + '²'], ['Thể tích hình lập phương', a + '³']], 'Diện tích xung quanh = chu vi đáy · chiều cao. Thể tích = diện tích đáy · chiều cao. Hình lập phương là hình hộp chữ nhật có ba kích thước bằng nhau.'); }
  function a36_lit() { var x = [rnd(4, 9), rnd(2, 5), rnd(3, 6)]; return buoch('Một bể nước hình hộp chữ nhật đo trong lòng dài ' + x[0] + ' dm, rộng ' + x[1] + ' dm, cao ' + x[2] + ' dm.', ['Thể tích bể: ' + b(x[0] * x[1] * x[2]) + ' dm³', 'Bể đầy chứa được ' + b(x[0] * x[1] * x[2]) + ' lít nước'], 'Thể tích: ' + x.join(' · ') + ' = ' + x[0] * x[1] * x[2] + ' (dm³). 1 dm³ = 1 lít.', { v: veHop(x, 'dm') }); }
  var a36_ds = ds7('Xếp các ý nói về hình hộp chữ nhật và hình lập phương vào đúng nhóm:', ['Hình hộp chữ nhật có 6 mặt đều là hình chữ nhật', 'Hình lập phương có 6 mặt là hình vuông bằng nhau', 'Hình hộp chữ nhật có 12 cạnh', 'Thể tích hình lập phương cạnh a là a³', 'Hai mặt đối diện của hình hộp chữ nhật bằng nhau'], ['Hình hộp chữ nhật có 8 mặt', 'Hình lập phương cạnh a có thể tích là 6a', 'Diện tích xung quanh gồm cả hai mặt đáy', 'Hình hộp chữ nhật chỉ có một đường chéo', 'Hình lập phương có các cạnh dài ngắn khác nhau'], 'Diện tích xung quanh chỉ tính bốn mặt bên. Hình hộp chữ nhật có 6 mặt, 8 đỉnh, 12 cạnh, 4 đường chéo.');
  T7[36] = [a36_xq, a36_v, a36_lp, a36_dem, a36_canh, a36_ct, a36_lit, a36_ds];

  /* ---------- Bài 37. Hình lăng trụ đứng tam giác và hình lăng trụ đứng tứ giác ---------- */
  function a37_dem() { var L = doi7([['Số mặt của lăng trụ tam giác', '5'], ['Số đỉnh của lăng trụ tam giác', '6'], ['Số cạnh của lăng trụ tam giác', '9'], ['Số mặt của lăng trụ tứ giác', '6'], ['Số đỉnh của lăng trụ tứ giác', '8'], ['Số cạnh của lăng trụ tứ giác', '12'], ['Số cạnh bên của lăng trụ tam giác', '3'], ['Số cạnh bên của lăng trụ tứ giác', '4'], ['Số mặt đáy của mỗi lăng trụ', '2']]); return noi('Nối cho đúng về hình lăng trụ đứng:', L, 'Lăng trụ tam giác: 2 đáy và 3 mặt bên, 6 đỉnh, 9 cạnh. Lăng trụ tứ giác: 2 đáy và 4 mặt bên, 8 đỉnh, 12 cạnh.'); }
  function a37_xq() { var c = baCanh(), h = rnd(5, 15), P = c[0] + c[1] + c[2], t = rnd(0, 1), d = t ? [c[0], c[1], c[0], c[1]] : c; if (t) P = 2 * (c[0] + c[1]); return buoch('Hình lăng trụ đứng ' + (t ? 'tứ giác có đáy là hình bình hành hai cạnh ' + c[0] + ' cm và ' + c[1] + ' cm' : 'tam giác có ba cạnh đáy ' + c.join(' cm; ') + ' cm') + ', chiều cao ' + h + ' cm.', ['Chu vi đáy: ' + b(P) + ' cm', 'Diện tích xung quanh: ' + b(P * h) + ' cm²'], 'Chu vi đáy: ' + d.join(' + ') + ' = ' + P + ' (cm). Diện tích xung quanh = chu vi đáy · chiều cao = ' + P + ' · ' + h + ' = ' + P * h + ' (cm²).'); }
  function a37_v() { var s = rnd(8, 45), h = rnd(4, 15), t = rnd(0, 1); return t ? sod('Hình lăng trụ đứng ' + pick(['tam giác', 'tứ giác']) + ' có diện tích đáy ' + s + ' cm², chiều cao ' + h + ' cm. Tính thể tích.', s * h, 'cm³', 'Thể tích = diện tích đáy · chiều cao = ' + s + ' · ' + h + ' = ' + vn(s * h) + ' (cm³).') : sod('Hình lăng trụ đứng ' + pick(['tam giác', 'tứ giác']) + ' có thể tích ' + vn(s * h) + ' cm³, diện tích đáy ' + s + ' cm². Tính chiều cao.', h, 'cm', 'Chiều cao = thể tích : diện tích đáy = ' + vn(s * h) + ' : ' + s + ' = ' + h + ' (cm).'); }
  function a37_vuong() { var t = ltVuong(4), h = rnd(4, 15); return buoch('Hình lăng trụ đứng có đáy là tam giác vuông như hình. Tính thể tích:', ['Diện tích đáy: ' + t[0] + ' · ' + t[1] + ' : 2 = ' + b(t[0] * t[1] / 2) + ' (cm²)', 'Thể tích: ' + b(t[0] * t[1] / 2 * h) + ' cm³'], 'Đáy là tam giác vuông có hai cạnh góc vuông ' + t[0] + ' cm và ' + t[1] + ' cm. Thể tích = diện tích đáy · chiều cao = ' + t[0] * t[1] / 2 + ' · ' + h + ' = ' + vn(t[0] * t[1] / 2 * h) + ' (cm³).', { v: veLT3(t, h) }); }
  function a37_canh() { var c = baCanh(), h = rnd(5, 18), K = lay([['A′B′', c[0]], ['B′C′', c[1]], ['A′C′', c[2]], ['BB′', h], ['CC′', h]], 3); return buoch('Hình lăng trụ đứng tam giác ABC.A′B′C′ có AB = ' + c[0] + ' cm, BC = ' + c[1] + ' cm, AC = ' + c[2] + ' cm, AA′ = ' + h + ' cm.', K.map(function (k) { return k[0] + ' = ' + b(k[1]) + ' cm'; }), 'Hai đáy bằng nhau nên A′B′ = AB, B′C′ = BC, A′C′ = AC. Các cạnh bên bằng nhau: AA′ = BB′ = CC′ = ' + h + ' cm.'); }
  function a37_mat() { var k = rnd(2, 3), A = ['Hộp quà hình hộp chữ nhật', 'Viên gạch xây nhà', 'Khối gỗ có hai đáy là tam giác, mặt bên là hình chữ nhật', 'Lều trại có hai đầu là tam giác bằng nhau, ba mặt còn lại là hình chữ nhật', 'Hộp phấn hình lập phương', 'Lịch để bàn gấp lại có hai đầu là tam giác'], C = ['Quả bóng', 'Lon nước ngọt', 'Nón lá', 'Kim tự tháp', 'Viên bi', 'Ống nước']; return nhom('Vật nào có dạng hình lăng trụ đứng?', ['Là lăng trụ đứng', 'Không phải'], lay(A, k).map(function (x) { return [x, 0]; }).concat(lay(C, 5 - k).map(function (x) { return [x, 1]; })), 'Hình lăng trụ đứng có hai đáy là hai đa giác bằng nhau, các mặt bên là hình chữ nhật. Hình hộp chữ nhật cũng là lăng trụ đứng tứ giác.'); }
  var a37_ds = ds7('Xếp các ý nói về hình lăng trụ đứng vào đúng nhóm:', ['Các mặt bên của lăng trụ đứng là hình chữ nhật', 'Hai mặt đáy của lăng trụ đứng bằng nhau', 'Thể tích = diện tích đáy · chiều cao', 'Hình hộp chữ nhật là hình lăng trụ đứng tứ giác', 'Lăng trụ đứng tam giác có 5 mặt'], ['Các mặt bên của lăng trụ đứng là hình tam giác', 'Lăng trụ đứng tam giác có 3 đỉnh', 'Diện tích xung quanh = diện tích đáy · chiều cao', 'Hai mặt đáy của lăng trụ đứng to nhỏ khác nhau', 'Lăng trụ đứng tứ giác có 4 cạnh'], 'Lăng trụ đứng có hai đáy bằng nhau và các mặt bên là hình chữ nhật. Xung quanh thì lấy chu vi đáy, thể tích thì lấy diện tích đáy, nhân với chiều cao.');
  T7[37] = [a37_dem, a37_xq, a37_v, a37_vuong, a37_canh, a37_mat, a37_ds];

  /* ---------- Nối vào Mức 1 của từng bài và của “Cả chủ đề” ---------- */
  function dinhQ(q) { if (q) { q.prompt = dinh(q.prompt); if (q.lines) q.lines = q.lines.map(function (x) { return x.split(/(\{[^}]*\})/).map(function (y, i) { return i % 2 ? y : dinh(y); }).join(''); }); } return q; }
  if (typeof REG !== 'undefined') Object.keys(T7).forEach(function (n) {
    var r = REG['t' + n], c = r && REG['c' + r.chapter], L = T7[n].map(function (g) { return function () { return dinhQ(g()); }; });
    if (!r) return; r.gens = r.gens.concat(L); if (c) c.gens = c.gens.concat(L);
  });

  /* ===== TOÁN 7: THÊM DẠNG Ở MỨC 2, MỨC 3 CHO CÁC BÀI CÒN ÍT CÂU (24/12/2026) ===== */

  /* ---------- Bài 9 ---------- */
  function m9_du() {
    var x = rnd(50, 84), y = 180 - x, z = x + pick([-12, -9, 8, 11]), g = function (A, u, B, v) { return A + ' = ' + u + '°, ' + B + ' = ' + v + '°'; },
      D1 = [g('Â₁', x, 'B̂₃', x), g('Â₁', x, 'B̂₂', y), g('Â₂', y, 'B̂₂', y), g('Â₄', y, 'B̂₂', y), g('Â₄', y, 'B̂₃', x), g('Â₃', x, 'B̂₁', x)], S1 = [g('Â₁', x, 'B̂₂', x), g('Â₁', x, 'B̂₃', z), g('Â₁', x, 'Â₃', x), g('Â₂', y, 'B̂₂', x), g('Â₄', y, 'B̂₃', y), g('B̂₁', x, 'B̂₂', y)];
    return nhieu('Đường thẳng c cắt a tại A, cắt b tại B. Trường hợp nào đủ để kết luận <b>a // b</b>?', lay(D1, 2), lay(S1, 3), 'Tìm cặp góc so le trong hoặc đồng vị bằng nhau, hay cặp góc trong cùng phía có tổng 180°. Hai góc cùng một đỉnh thì không cho biết a // b. Nếu chưa có ngay cặp góc như vậy thì đổi sang góc đối đỉnh hoặc góc kề bù.', { v: par7(rnd(60, 80), 0), k: x });
  }
  function m9_baDuong() {   /* đổi về góc 1 ở mỗi đỉnh rồi so sánh */
    var x = rnd(52, 78), l = pick([-8, -6, 7, 9]), k = rnd(0, 3), L = [[x, x, x], [x, x, x + l], [x + l, x, x], [x, x + l, x]][k], s = function (a, c) { return a === c ? '=' : a < c ? '<' : '>'; }, kq = ['a // b // c', 'a // b', 'b // c', 'a // c'][k];
    return buoch('Đường thẳng d cắt a, b, c tại A, B, C. Biết Â₁ = ' + L[0] + '°, B̂₂ = ' + (180 - L[1]) + '°, Ĉ₁ = ' + L[2] + '°. So sánh ba góc đồng vị để biết những đường thẳng nào song song:', ['B̂₁ = 180° − ' + (180 - L[1]) + '° = ' + dd(L[1]) + ' (kề bù)', 'Â₁ {' + s(L[0], L[1]) + '} B̂₁ ; B̂₁ {' + s(L[1], L[2]) + '} Ĉ₁ ; Â₁ {' + s(L[0], L[2]) + '} Ĉ₁'], 'Đổi góc ở B về góc số 1 để có ba góc đồng vị: ' + L.join('°, ') + '°. Hai góc đồng vị bằng nhau thì hai đường thẳng song song, vậy ' + kq + '.', { dau: '<=>', k: L.join(), v: V('hh', 'A:62:0:tl,B:31:52:tl,C:0:104:tl,P:-60:0:0,Q:170:0:0,R:-60:52:0,S:170:52:0,X:-60:104:0,Y:170:104:0,T:80:-30:0,U:-20:138:0', 'PQ:a;RS:b;XY:c;TU:d', '', '', '82:16:1;85:-12:2;51:68:1;54:40:2;20:120:1;23:92:2') });
  }
  function m9_xep() {
    var k = rnd(0, 4), x = rnd(52, 80), y = 180 - x, h = rnd(28, 40), a = 2 * h, C, B;
    if (k === 0) return xepCM('Góc xAB và góc yBA so le trong, cùng bằng ' + a + '°. At và Bz là hai tia phân giác của hai góc đó. Chứng tỏ At // Bz.', ['góc tAB = ' + a + '° : 2 = ' + h + '° (At là tia phân giác)', 'góc zBA = ' + a + '° : 2 = ' + h + '° (Bz là tia phân giác)', 'Suy ra góc tAB = góc zBA', 'Hai góc này ở vị trí so le trong', 'Vậy At // Bz'], [[], [], [0, 1], [0, 1], [2, 3]], 'Chia đôi hai góc bằng nhau được hai góc bằng nhau, lại ở vị trí so le trong nên hai tia phân giác song song.');
    if (k === 1) return xepCM('Tứ giác ABCD có góc A = ' + y + '°, góc D = ' + x + '°. Chứng tỏ AB // CD.', ['góc A + góc D = ' + y + '° + ' + x + '° = 180°', 'Hai góc này ở vị trí trong cùng phía', 'Vậy AB // CD'], [[], [], [0, 1]], 'Hai đường thẳng AB, CD bị đường thẳng AD cắt. Hai góc trong cùng phía bù nhau thì hai đường thẳng song song.', { visual: (function () { var D0 = huong([0, 0], -y, 92); return V('hh', diem([['A', 0, 0, 't'], ['B', 128, 0, 't'], ['C', 150, D0[1], 'b'], ['D', D0[0], D0[1], 'b']]), 'ABCD*', '', 'BAD=' + y + '°;ADC=' + x + '°'); })() });
    if (k === 2) return xepCM('Đường thẳng c cắt a tại A, cắt b tại B. Biết Â₁ = ' + x + '°, B̂₄ = ' + y + '°. Chứng tỏ a // b.', ['B̂₁ + B̂₄ = 180° (kề bù)', 'B̂₁ = 180° − ' + y + '° = ' + x + '°', 'Suy ra Â₁ = B̂₁ (cùng bằng ' + x + '°)', 'Hai góc này ở vị trí đồng vị', 'Vậy a // b'], [[], [0], [1], [2], [3]], 'Từ B̂₄ tính góc kề bù B̂₁ để có cặp góc đồng vị với Â₁.', { visual: par7(x, 0) });
    if (k === 3) { C = huong([0, 0], x, 100); return xepCM('Góc xOy = ' + x + '°. Lấy điểm A trên tia Ox, vẽ tia At nằm trong góc xOy sao cho góc OAt = ' + y + '°. Chứng tỏ At // Oy.', ['góc xOy + góc OAt = ' + x + '° + ' + y + '° = 180°', 'Hai góc này ở vị trí trong cùng phía', 'Vậy At // Oy'], [[], [], [0, 1]], 'Đường thẳng Ox cắt At và Oy. Hai góc trong cùng phía bù nhau nên hai tia nằm trên hai đường thẳng song song.', { visual: V('hh', diem([['O', 0, 0, 'l'], ['X', 178, 0, '0'], ['Y', C[0] * 1.15, C[1] * 1.15, '0'], ['A', 92, 0, 'b.'], ['T', 92 + C[0], C[1], '0']]), 'OX>:x;OY>:y;AT>:t', '', 'XOY=' + x + '°;OAT=' + y + '°') }); }
    B = tamGiac(180 - x - 58, x, 170, 112); return xepCM('Tam giác ABC có góc B = ' + x + '°. Tia Ax và điểm C nằm khác phía đối với đường thẳng AB, góc BAx = ' + x + '°. Chứng tỏ Ax // BC.', ['góc BAx = ' + x + '° và góc B = ' + x + '° (giả thiết)', 'Suy ra góc BAx = góc B', 'Hai góc này ở vị trí so le trong', 'Vậy Ax // BC'], [[], [0], [0], [1, 2]], 'Đường thẳng AB cắt Ax và BC, tạo thành cặp góc so le trong bằng nhau.', { visual: V('hh', diem([pt('A', B.A, 't'), pt('B', B.B, 'bl'), pt('C', B.C, 'br'), ['X', B.A[0] - 92, B.A[1], '0']]), 'ABC*;AX>:x', '', 'BAX=' + x + '°;ABC=' + x + '°') });
  }

  /* ---------- Bài 10 ---------- */
  function m10_gap() {
    var T = pick([[2, 1], [3, 1], [4, 1], [5, 4], [3, 2], [7, 5], [11, 7], [13, 5], [5, 7], [7, 8], [8, 7], [11, 9], [2, 3], [1, 2], [1, 3], [7, 11]]), p = T[0], q = T[1], k = 180 / (p + q), a = p * k, c = q * k;
    return buoch('Biết a // b, hai góc trong cùng phía có Â₁ ' + (q === 1 ? 'gấp ' + p + ' lần' : p === 1 ? 'bằng ' + ps(1, q) : 'bằng ' + ps(p, q)) + ' B̂₂. Tính hai góc đó.', ['Â₁ + B̂₂ = ' + dd(180) + ' nên có tất cả ' + b(p + q) + ' phần bằng nhau', 'Mỗi phần: 180° : ' + (p + q) + ' = ' + dd(k), 'Â₁ = ' + dd(a) + ' ; B̂₂ = ' + dd(c)], 'a // b nên hai góc trong cùng phía bù nhau. Coi Â₁ là ' + p + ' phần, B̂₂ là ' + q + ' phần thì mỗi phần bằng ' + k + '°. Vậy Â₁ = ' + p + ' · ' + k + '° = ' + a + '°, B̂₂ = ' + (q === 1 ? '' : q + ' · ' + k + '° = ') + c + '°.', { v: par7(a, 0) });
  }
  function m10_tiaPG() {
    var h = rnd(35, 62), g = 2 * h, c = 96, B0 = [c / Math.tan(g * RAD), c], M = [c / Math.tan(h * RAD), c], R1 = Math.max(M[0], 90) + 52, L0 = Math.min(0, B0[0]) - 44;
    return buoch('Biết a // b, góc QAB = ' + g + '°. Tia phân giác của góc QAB cắt b tại M. Tính các góc của tam giác ABM.', ['Góc MAB = ' + g + '° : 2 = ' + dd(h), 'Góc AMB = góc QAM = ' + dd(h) + ' (so le trong)', 'Góc ABM = 180° − ' + g + '° = ' + dd(180 - g) + ' (trong cùng phía với góc QAB)'], 'Tia phân giác chia góc QAB thành hai góc ' + h + '°. a // b nên góc AMB bằng góc QAM. Góc ABM bù với góc QAB. Thử lại: ' + h + '° + ' + h + '° + ' + (180 - g) + '° = 180°.', { v: V('hh', diem([['A', 0, 0, 't'], ['P', L0, 0, '0'], ['Q', R1 - 34, 0, 't.'], ['U', R1, 0, '0'], pt('B', B0, 'b'), pt('M', M, 'b'), ['R', L0, c, '0'], ['S', R1, c, '0']]), 'PU:a;RS:b;AB;AM', '', 'QAM=1;BAM=1;AMB=?') });
  }

  /* ---------- Bài 11 ---------- */
  function m11_viet() {
    var T = pick([['Hai góc đối đỉnh thì bằng nhau', 'Nếu hai góc đối đỉnh thì hai góc đó bằng nhau', ['Nếu hai góc bằng nhau thì hai góc đó đối đỉnh', 'Nếu hai góc đối đỉnh thì hai góc đó bù nhau', 'Nếu hai góc khác đỉnh thì hai góc đó bằng nhau']],
      ['Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì song song với nhau', 'Nếu a ⊥ c và b ⊥ c thì a // b', ['Nếu a // b thì a ⊥ c và b ⊥ c', 'Nếu a ⊥ c và b // c thì a // b', 'Nếu a // c và b // c thì a ⊥ b']],
      ['Hai đường thẳng cùng song song với một đường thẳng thứ ba thì song song với nhau', 'Nếu a // c và b // c thì a // b', ['Nếu a // b thì a ⊥ c và b ⊥ c', 'Nếu a // c và b ⊥ c thì a // b', 'Nếu a // c và b // c thì a ⊥ b']],
      ['Một đường thẳng vuông góc với một trong hai đường thẳng song song thì vuông góc với đường thẳng kia', 'Nếu a // b và c ⊥ a thì c ⊥ b', ['Nếu a // b và c // a thì c ⊥ b', 'Nếu a ⊥ b và c ⊥ a thì c ⊥ b', 'Nếu c ⊥ b thì a // b và c ⊥ a']],
      ['Hai tia phân giác của hai góc kề bù thì vuông góc với nhau', 'Nếu Om, On là tia phân giác của hai góc kề bù thì góc mOn = 90°', ['Nếu góc mOn = 90° thì Om, On là tia phân giác của hai góc kề bù', 'Nếu Om, On là tia phân giác của hai góc đối đỉnh thì góc mOn = 90°', 'Nếu Om, On là tia phân giác của hai góc kề bù thì góc mOn = 180°']],
      ['Hai góc cùng phụ với một góc thứ ba thì bằng nhau', 'Nếu Â + Ĉ = 90° và B̂ + Ĉ = 90° thì Â = B̂', ['Nếu Â = B̂ thì Â + B̂ = 90°', 'Nếu Â + Ĉ = 180° và B̂ + Ĉ = 90° thì Â = B̂', 'Nếu Â + B̂ = 90° thì Â = B̂']],
      ['Hai đường thẳng song song thì hai góc trong cùng phía bù nhau', 'Nếu a // b thì Â₁ + B̂₂ = 180°', ['Nếu a // b thì Â₁ = B̂₂', 'Nếu a // b thì Â₁ + B̂₂ = 90°', 'Nếu Â₁ = B̂₂ thì a // b']],
      ['Trung điểm của một đoạn thẳng cách đều hai đầu đoạn thẳng đó', 'Nếu M là trung điểm của AB thì MA = MB', ['Nếu MA = MB thì M là trung điểm của AB', 'Nếu M nằm giữa A và B thì MA = MB', 'Nếu M là trung điểm của AB thì MA = 2 · MB']]]);
    return chon('Định lí: “' + T[0] + '.” Viết định lí này theo dạng “Nếu… thì…”, câu nào đúng?', T[1], T[2], 'Phần “nếu” ghi điều đã cho (giả thiết), phần “thì” ghi điều suy ra (kết luận). ' + T[1] + '. Đổi chỗ hai phần là thành một câu khác, có khi không còn đúng.', { l: 'list' });
  }
  function m11_haiBuoc() {   /* a ⊥ c, b ⊥ c nên a // b, rồi tính góc */
    var g = rnd(48, 78), h = 92, x = h / Math.tan(g * RAD), k = rnd(0, 1), v = V('hh', diem([['M', 0, 0, '0'], ['N', 0, h, '0'], ['A', 84 + x, 0, 't'], ['B', 84, h, 'b'], ['P', -36, 0, 'l'], ['Q', 130 + x, 0, 'r'], ['R', -36, h, '0'], ['H', 130 + x, h, 'r'], ['T', 0, -28, '0'], ['U', 0, h + 28, '0']]), 'PQ;RH;TU:c;AB', '', 'TMQ=r;MNH=r;' + (k ? 'ABH=' + g + '°' : 'QAB=' + (180 - g) + '°'));
    return k ? buoch('Hai đường thẳng PQ và RH cùng vuông góc với c. Biết góc ABH = ' + g + '°. Tính góc PAB và góc QAB.', ['PQ và RH cùng vuông góc với c nên PQ // RH', 'Góc PAB = góc ABH = ' + dd(g) + ' (so le trong)', 'Góc QAB = 180° − ' + g + '° = ' + dd(180 - g) + ' (kề bù)'], 'Trước hết dùng định lí về hai đường thẳng cùng vuông góc với đường thẳng thứ ba để có PQ // RH. Sau đó mới dùng góc so le trong và góc kề bù.', { v: v, k: 'a' })
      : buoch('Hai đường thẳng PQ và RH cùng vuông góc với c. Biết góc QAB = ' + (180 - g) + '°. Tính góc PAB và góc ABH.', ['Góc PAB = 180° − ' + (180 - g) + '° = ' + dd(g) + ' (kề bù)', 'PQ và RH cùng vuông góc với c nên PQ // RH', 'Góc ABH = góc PAB = ' + dd(g) + ' (so le trong)'], 'Có PQ // RH rồi mới được dùng tính chất hai góc so le trong. Góc ABH = ' + g + '°.', { v: v, k: 'b' });
  }
  function m11_dongThieu() {
    var T = pick([['Biết a // b và c ⊥ a. Chứng minh c ⊥ b.', ['c ⊥ a nên Â₁ = 90°', '?', 'Suy ra B̂₁ = 90°, vậy c ⊥ b'], 'a // b nên B̂₁ = Â₁ (đồng vị)', ['c ⊥ b nên B̂₁ = 90°', 'B̂₁ = Â₁ (đối đỉnh)', 'a // b nên B̂₁ + Â₁ = 90°'], 'Cần một dòng nối góc ở đỉnh A với góc ở đỉnh B. Không được dùng c ⊥ b vì đó là điều phải chứng minh.'],
      ['Chứng minh hai góc đối đỉnh Ô₁ và Ô₃ bằng nhau.', ['Ô₁ + Ô₂ = 180° (kề bù)', '?', 'Suy ra Ô₁ = Ô₃'], 'Ô₂ + Ô₃ = 180° (kề bù)', ['Ô₁ = Ô₃ (đối đỉnh)', 'Ô₁ + Ô₃ = 180° (kề bù)', 'Ô₂ = Ô₃ (đối đỉnh)'], 'Phải chỉ ra Ô₁ và Ô₃ cùng bù với Ô₂. Viết Ô₁ = Ô₃ ngay là dùng điều đang cần chứng minh.'],
      ['Om, On là tia phân giác của hai góc kề bù xOy, yOz. Chứng minh Om ⊥ On.', ['góc mOy = góc xOy : 2, góc yOn = góc yOz : 2', '?', 'góc mOn = 180° : 2 = 90°, vậy Om ⊥ On'], 'góc mOn = (góc xOy + góc yOz) : 2', ['góc mOn = góc xOy + góc yOz', 'góc mOn = góc xOy : 2', 'góc mOn = 90° vì Om ⊥ On'], 'Cộng hai nửa góc lại được nửa tổng hai góc kề bù.'],
      ['Biết a // c, b // c. Chứng minh a // b.', ['a // c nên Â₁ = Ĉ₁ (đồng vị)', '?', 'Suy ra Â₁ = B̂₁, hai góc đồng vị bằng nhau nên a // b'], 'b // c nên B̂₁ = Ĉ₁ (đồng vị)', ['a // b nên Â₁ = B̂₁ (đồng vị)', 'b // c nên B̂₁ + Ĉ₁ = 180° (đồng vị)', 'b // c nên B̂₁ = Ĉ₁ (đối đỉnh)'], 'Cần so sánh B̂₁ với Ĉ₁ để thấy Â₁ và B̂₁ cùng bằng Ĉ₁.'],
      ['Biết a ⊥ c tại A, b ⊥ c tại B. Chứng minh a // b.', ['Â₁ = 90° và B̂₁ = 90°', '?', 'Vậy a // b'], 'Hai góc đồng vị Â₁ và B̂₁ bằng nhau', ['Hai góc đối đỉnh Â₁ và B̂₁ bằng nhau', 'a và b cùng song song với c', 'Hai góc kề bù Â₁ và B̂₁ có tổng 180°'], 'Muốn kết luận a // b phải có cặp góc đồng vị (hoặc so le trong) bằng nhau.'],
      ['a // b, Am và Bn là tia phân giác của hai góc so le trong Â₁, B̂₃. Chứng minh Am // Bn.', ['a // b nên Â₁ = B̂₃', 'Suy ra góc BAm = góc ABn (cùng bằng một nửa)', '?', 'Vậy Am // Bn'], 'Hai góc BAm và ABn ở vị trí so le trong', ['Hai góc BAm và ABn ở vị trí đối đỉnh', 'Am // Bn nên góc BAm = góc ABn', 'Hai góc BAm và ABn có tổng bằng 180°'], 'Hai góc bằng nhau chưa đủ, phải nói rõ chúng ở vị trí so le trong thì mới kết luận song song.'],
      ['Hai góc kề bù xOy, yOz bằng nhau. Chứng minh mỗi góc bằng 90°.', ['góc xOy + góc yOz = 180° (kề bù)', '?', 'Suy ra góc xOy = góc yOz = 180° : 2 = 90°'], 'góc xOy = góc yOz (giả thiết)', ['góc xOy = góc yOz (đối đỉnh)', 'góc xOy = 90° vì là góc vuông', 'góc xOy + góc yOz = 90° (phụ nhau)'], 'Đề đã cho hai góc bằng nhau, đó là giả thiết.'],
      ['a // b, c cắt a tại A, cắt b tại B. Chứng minh Â₁ + B̂₂ = 180°.', ['a // b nên Â₁ = B̂₁ (đồng vị)', '?', 'Suy ra Â₁ + B̂₂ = 180°'], 'B̂₁ + B̂₂ = 180° (kề bù)', ['B̂₁ = B̂₂ (đối đỉnh)', 'Â₁ + B̂₂ = 180° (giả thiết)', 'B̂₁ + B̂₃ = 180° (kề bù)'], 'Thay B̂₁ bằng Â₁ trong tổng B̂₁ + B̂₂ thì được điều cần chứng minh.']]);
    return chon(T[0] + '<br>Bài làm còn thiếu một dòng ở chỗ có dấu <b>?</b>. Dòng nào đúng?', T[2], T[3], T[4], { l: 'list', v: khung(T[1].map(function (x, i) { return (i + 1) + '. ' + (x === '?' ? '<b>?</b>' : x); }).join('<br>')) });
  }
  function m11_noiBuoc() {
    var x = rnd(48, 82), y = 180 - x, T = pick([['Biết a // b và c ⊥ a. Chứng minh c ⊥ b.', [['Â₁ = 90°', 'c ⊥ a (giả thiết)'], ['B̂₁ = Â₁', 'a // b, hai góc đồng vị'], ['B̂₁ = 90°', 'Thay Â₁ = 90° vào'], ['c ⊥ b', 'c tạo với b một góc 90°']]],
      ['Om, On là tia phân giác của hai góc kề bù xOy, yOz. Chứng minh Om ⊥ On.', [['góc mOy = góc xOy : 2', 'Om là tia phân giác'], ['góc yOn = góc yOz : 2', 'On là tia phân giác'], ['góc xOy + góc yOz = 180°', 'Hai góc kề bù'], ['góc mOn = 90°', 'Bằng nửa của 180°']]],
      ['Biết Â₁ = ' + x + '°, B̂₂ = ' + y + '°. Chứng minh a // b.', [['B̂₃ = 180° − ' + y + '° = ' + x + '°', 'Hai góc B̂₂ và B̂₃ kề bù'], ['Â₁ = B̂₃', 'Cùng bằng ' + x + '°'], ['a // b', 'Hai góc so le trong bằng nhau'], ['Â₃ = ' + x + '°', 'Đối đỉnh với Â₁']]],
      ['a ⊥ c, b ⊥ c; d cắt a tại A, cắt b tại B, Â₁ = ' + x + '°. Tính các góc ở B.', [['a // b', 'a và b cùng vuông góc với c'], ['B̂₁ = Â₁ = ' + x + '°', 'Hai góc đồng vị'], ['B̂₂ = 180° − ' + x + '° = ' + y + '°', 'Hai góc B̂₁ và B̂₂ kề bù'], ['B̂₃ = B̂₁', 'Hai góc đối đỉnh']]],
      ['Biết a // b, b // d và c cắt cả ba đường. Chứng minh a // d.', [['Â₁ = B̂₁', 'a // b, hai góc đồng vị'], ['B̂₁ = D̂₁', 'b // d, hai góc đồng vị'], ['Â₁ = D̂₁', 'Cùng bằng B̂₁'], ['a // d', 'Hai góc đồng vị bằng nhau']]],
      ['Biết a // b, Â₁ = ' + x + '°. Tính các góc ở B.', [['B̂₃ = ' + x + '°', 'So le trong với Â₁'], ['B̂₂ = ' + y + '°', 'Trong cùng phía với Â₁'], ['Â₄ = ' + y + '°', 'Kề bù với Â₁'], ['B̂₁ = ' + x + '°', 'Đồng vị với Â₁']]]]);
    return noi(T[0] + '<br>Nối mỗi khẳng định với lí do của nó:', shuffle(T[1]), 'Mỗi dòng trong bài chứng minh đều phải có lí do. ' + T[1].map(function (z) { return z[0] + ': ' + z[1].replace(/^[A-ZĐ](?=[a-zà-ỹ])(?!m |n )/, function (c) { return c.toLowerCase(); }); }).join('; ') + '.', { key: T[0] });
  }
  function m11_phanSo() {
    var T = pick([[3, 9], [2, 4], [5, 10], [4, 8], [3, 6], [2, 6], [5, 15], [2, 10]]), p = T[0], q = T[1], n = rnd(2, 6), k = rnd(0, 2), D1, S1;
    if (!k) return nhieu('Câu “Nếu |x| > ' + n + ' thì x > ' + n + '” không đúng. Số nào là ví dụ chứng tỏ điều đó?', lay([-n - 1, -n - 2, -n - 3, -n - 5], 2).map(vn), lay([n + 1, n + 3], 1).concat(lay([n, n - 1, 1 - n, 0, -n], 2)).map(vn), 'Ví dụ phải có đủ phần “nếu” (|x| > ' + n + ') mà phần “thì” lại sai (x không lớn hơn ' + n + '). Các số bé hơn −' + n + ' đều như vậy, chẳng hạn |−' + (n + 1) + '| = ' + (n + 1) + ' > ' + n + ' nhưng −' + (n + 1) + ' < ' + n + '.', { k: n });
    D1 = []; S1 = []; for (var i = 1; i < 16; i++) (i * p % q ? D1 : S1).push(i * p); D1 = lay(D1, 2); S1 = lay(S1.filter(function (x) { return x <= 60; }), 2); do n = rnd(7, 47); while (n % p === 0); S1.push(n);
    return nhieu('Câu “Nếu một số chia hết cho ' + p + ' thì số đó chia hết cho ' + q + '” không đúng. Số nào là ví dụ chứng tỏ điều đó?', D1.map(String), S1.map(String), 'Ví dụ phải có đủ phần “nếu” (chia hết cho ' + p + ') mà phần “thì” lại sai (không chia hết cho ' + q + '): ' + D1.join(' và ') + '. Số ' + n + ' không chia hết cho ' + p + ' nên không dùng được.');
  }

  /* ---------- Bài 12 ---------- */
  function m12_cao() {   /* đường cao AH, phân giác AD */
    var B = rnd(54, 78), C = rnd(26, 46), A = 180 - B - C, T, H0, D0; if (A % 2 || B - C < 24 || A < 60) return m12_cao(); T = tamGiac(A, B, 236, 136); H0 = [T.A[0], 0]; D0 = [T.w * kc(T.A, T.B) / (kc(T.A, T.B) + kc(T.A, T.C)), 0]; if (D0[0] - H0[0] < 20) return m12_cao();
    return buoch('Tam giác ABC có góc B = ' + B + '°, góc C = ' + C + '°. AH vuông góc với BC tại H, AD là tia phân giác của góc BAC (D thuộc BC). Tính góc HAD.', ['Góc BAC = 180° − ' + B + '° − ' + C + '° = ' + dd(A), 'Góc BAD = ' + dd(A / 2) + ' ; góc BAH = 90° − ' + B + '° = ' + dd(90 - B), 'Góc HAD = ' + A / 2 + '° − ' + (90 - B) + '° = ' + dd(A / 2 - 90 + B)], 'Góc BAD bằng nửa góc BAC. Tam giác ABH vuông tại H nên góc BAH = 90° − ' + B + '°. Tia AH nằm giữa AB và AD nên lấy góc BAD trừ góc BAH được ' + (A / 2 - 90 + B) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('H', H0, 'b'), pt('D', D0, 'b')]), 'ABC*;AH;AD', '', 'AHB=r;ABC=1;ACB=2') });
  }
  function m12_ngoaiPG() {
    var A = rnd(40, 80), B = rnd(36, 72), T, n = A + B, X, P; if (n % 2 || n < 84 || n > 140 || A === B) return m12_ngoaiPG(); T = tamGiac(A, B, 138, 108); X = [T.w + 92, 0]; P = huong(T.C, n / 2, 96);
    return buoch('Tam giác ABC có góc A = ' + A + '°, góc B = ' + B + '°. Tia Ct là tia phân giác của góc ngoài ACx. Tính góc BCt.', ['Góc ACx = góc A + góc B = ' + dd(n), 'Góc tCx = ' + n + '° : 2 = ' + dd(n / 2), 'Góc BCt = 180° − ' + n / 2 + '° = ' + dd(180 - n / 2)], 'Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó: ' + n + '°. Tia phân giác chia đôi góc này. Góc BCt kề bù với góc tCx nên bằng ' + (180 - n / 2) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'b'), ['X', X[0], 0, '0'], pt('T', P, '0')]), 'ABC*;CX>:x;CT>:t', '', 'BAC=' + A + '°;ABC=' + B + '°;ACT=1;TCX=1') });
  }
  function m12_diemD() {
    var B = rnd(38, 64), u = rnd(26, 46), v = rnd(24, 50), g = B + u, C = 180 - g - v, T, D0; if (C < 28 || C > 72 || u === v || g === 90) return m12_diemD(); T = tamGiac(u + v, B, 226, 130); D0 = giao(T.A, 180 + g, [0, 0], 0); if (D0[0] < 40 || T.w - D0[0] < 40) return m12_diemD();
    return buoch('Tam giác ABC có điểm D nằm giữa B và C. Biết góc B = ' + B + '°, góc BAD = ' + u + '°, góc DAC = ' + v + '°. Tính góc ADC và góc C.', ['Góc ADC = ' + B + '° + ' + u + '° = ' + dd(g) + ' (góc ngoài của tam giác ABD)', 'Góc C = 180° − ' + g + '° − ' + v + '° = ' + dd(C)], 'Góc ADC là góc ngoài tại đỉnh D của tam giác ABD nên bằng góc B + góc BAD. Sau đó dùng tổng ba góc của tam giác ADC. Thử lại với tam giác ABC: ' + B + '° + ' + (u + v) + '° + ' + C + '° = 180°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', D0, 'b')]), 'ABC*;AD', '', 'ABC=' + B + '°;ADC=?;ACB=?'), k: u + '_' + v });
  }
  function m12_dung() {
    var D1 = ['Một tam giác có nhiều nhất một góc tù', 'Một tam giác có ít nhất hai góc nhọn', 'Góc ngoài của tam giác lớn hơn mỗi góc trong không kề với nó', 'Trong tam giác vuông, hai góc nhọn phụ nhau', 'Tam giác có ba góc bằng nhau thì mỗi góc bằng 60°'], S1 = [['Có tam giác có hai góc vuông', 'khi đó góc thứ ba bằng 0°'], ['Tam giác càng to thì tổng ba góc càng lớn', 'tổng luôn bằng 180°'], ['Có tam giác cả ba góc đều bé hơn 60°', 'khi đó tổng ba góc bé hơn 180°'], ['Góc ngoài của tam giác luôn là góc tù', 'góc ngoài kề với góc tù là góc nhọn'], ['Có tam giác cả ba góc đều lớn hơn 60°', 'khi đó tổng ba góc lớn hơn 180°']], d = lay(D1, 2), s = lay(S1, 3);
    return nhieu('Khẳng định nào đúng?', d, s.map(function (x) { return x[0]; }), 'Các câu sai là vì: ' + s.map(function (x) { return x[0].charAt(0).toLowerCase() + x[0].slice(1) + ' (' + x[1] + ')'; }).join('; ') + '.');
  }

  /* ---------- Bài 15 ---------- */
  function m15_thieu() {
    var X = ten2(), z = rnd(0, 1), T = pick([['cạnh huyền – cạnh góc vuông', 'BC = ' + X[1] + X[2], z ? ['AB = ' + X[0] + X[1], ['AC = ' + X[0] + X[1], 'góc B = góc ' + X[1], 'góc A = góc ' + X[0]]] : ['AC = ' + X[0] + X[2], ['AB = ' + X[0] + X[2], 'góc C = góc ' + X[2], 'góc A = góc ' + X[0]]]], ['cạnh huyền – góc nhọn', 'BC = ' + X[1] + X[2], z ? ['góc B = góc ' + X[1], ['góc B = góc ' + X[2], 'AB = ' + X[0] + X[1], 'góc A = góc ' + X[0]]] : ['góc C = góc ' + X[2], ['góc C = góc ' + X[1], 'AC = ' + X[0] + X[2], 'góc A = góc ' + X[0]]]], ['hai cạnh góc vuông', z ? 'AB = ' + X[0] + X[1] : 'AC = ' + X[0] + X[2], z ? ['AC = ' + X[0] + X[2], ['BC = ' + X[1] + X[2], 'góc B = góc ' + X[1], 'AC = ' + X[1] + X[2]]] : ['AB = ' + X[0] + X[1], ['BC = ' + X[1] + X[2], 'góc C = góc ' + X[2], 'AB = ' + X[1] + X[2]]]], ['cạnh góc vuông – góc nhọn kề', z ? 'AB = ' + X[0] + X[1] : 'AC = ' + X[0] + X[2], z ? ['góc B = góc ' + X[1], ['góc C = góc ' + X[2], 'AC = ' + X[0] + X[2], 'góc B = góc ' + X[2]]] : ['góc C = góc ' + X[2], ['góc B = góc ' + X[1], 'AB = ' + X[0] + X[1], 'góc C = góc ' + X[1]]]]]);
    return chon('Tam giác ABC vuông tại A, tam giác ' + X + ' vuông tại ' + X[0] + ', đã có ' + T[1] + '. Muốn ΔABC = Δ' + X + ' theo trường hợp <b>' + T[0] + '</b> thì cần thêm điều kiện nào?', cl(T[2][0]), T[2][1].map(cl), 'Cạnh huyền là BC và ' + X[1] + X[2] + ', bốn cạnh còn lại là cạnh góc vuông. Trường hợp ' + T[0] + ' cần thêm: ' + T[2][0] + '. ΔABC = Δ' + X + ' thì A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '. Điều kiện khác thì sai cặp đỉnh, thuộc trường hợp khác, hoặc chưa đủ.', { k: X + z });
  }

  /* ---------- Bài 16 ---------- */
  function m16_nhan() {
    var c = function () { var g = rnd(5, 17) * 5; return g === 60 ? c() : g; }, D1 = [], S1 = [], K = {}, g, h, t; while (D1.length < 2) { g = c(); h = pick([g, 180 - 2 * g]); t = [g, h].sort(function (x, y) { return x - y; }).join('° và ') + '°'; if (h > 0 && !K[t]) { K[t] = 1; D1.push([t, 180 - g - h]); } } while (S1.length < 3) { g = c(); h = rnd(4, 24) * 5; if (g + h > 170 || g === h || 180 - g - h === g || 180 - g - h === h || g >= h) continue; t = g + '° và ' + h + '°'; if (!K[t]) { K[t] = 1; S1.push([t, 180 - g - h]); } }
    return nhieu('Mỗi ô ghi số đo hai góc của một tam giác. Tam giác nào là <b>tam giác cân</b>?', D1.map(function (x) { return x[0]; }), S1.map(function (x) { return x[0]; }), 'Tính góc thứ ba rồi xem có hai góc bằng nhau không: ' + D1.concat(S1).map(function (x) { return x[0] + ' có góc thứ ba ' + x[1] + '°'; }).join('; ') + '.');
  }
  function m16_chuVi() {
    var a = rnd(4, 24), c = rnd(Math.floor(a / 2) + 2, a + 10), z = rnd(0, 1); if (a === c) return m16_chuVi();
    return z ? buoch('Tam giác ABC cân tại A có chu vi ' + (a + 2 * c) + ' cm, cạnh đáy BC = ' + a + ' cm. Tính hai cạnh bên.', ['AB + AC = ' + (a + 2 * c) + ' − ' + a + ' = ' + b(2 * c) + ' cm', 'AB = AC = ' + b(c) + ' cm'], 'Bớt cạnh đáy thì còn tổng hai cạnh bên: ' + 2 * c + ' cm. Hai cạnh bên bằng nhau nên mỗi cạnh dài ' + 2 * c + ' : 2 = ' + c + ' (cm).', { k: a })
      : buoch('Tam giác ABC cân tại A có AB = ' + c + ' cm, chu vi ' + (a + 2 * c) + ' cm. Tính AC và BC.', ['AC = AB = ' + b(c) + ' cm', 'BC = ' + (a + 2 * c) + ' − 2 · ' + c + ' = ' + b(a) + ' cm'], 'Cân tại A nên AC = AB. Lấy chu vi trừ hai cạnh bên: ' + (a + 2 * c) + ' − ' + 2 * c + ' = ' + a + ' (cm).', { k: a });
  }
  function m16_phanGiacB() {
    var q = rnd(7, 40), A = 180 - 4 * q, T, D0; if (A === 60 || A < 24 || A > 128 || q < 14) return m16_phanGiacB(); T = tgCan(A, 200, 128); D0 = giao(T.B, q, T.A, Math.atan2(-(T.C[1] - T.A[1]), T.C[0] - T.A[0]) / RAD);
    return buoch('Tam giác ABC cân tại A có góc A = ' + A + '°. Tia phân giác của góc B cắt AC tại D. Tính góc BDC.', ['Góc ABC = góc C = (180° − ' + A + '°) : 2 = ' + dd(2 * q), 'Góc ABD = góc DBC = ' + dd(q), 'Góc BDC = 180° − ' + q + '° − ' + 2 * q + '° = ' + dd(180 - 3 * q)], 'Hai góc ở đáy bằng nhau, mỗi góc ' + 2 * q + '°. Tia phân giác chia góc B thành hai góc ' + q + '°. Dùng tổng ba góc của tam giác BDC được ' + (180 - 3 * q) + '°.', { v: V('hh', diem([pt('A', T.A, 't'), pt('B', T.B, 'bl'), pt('C', T.C, 'br'), pt('D', D0, 'tr')]), 'ABC*;BD', '', 'BAC=' + (A > 96 ? 1 : A + '°') + ';ABD=2;DBC=2') });
  }
  function m16_anXtt() {
    var x = rnd(2, 12), p = rnd(2, 5), q = rnd(1, p - 1), c = rnd(1, 12), d = (p - q) * x - c, l = p * x - c; if (d < 1 || l < 5 || d > 40) return m16_anXtt();
    return buoch('Điểm M nằm trên đường trung trực của đoạn thẳng AB. Biết MA = (' + p + 'x − ' + c + ') cm, MB = (' + (q === 1 ? '' : q) + 'x + ' + d + ') cm. Tìm x rồi tính MA.', ['MA {=} MB (M nằm trên đường trung trực)', 'Suy ra ' + b(p - q) + 'x = ' + b(c + d) + ' nên x = ' + b(x), 'MA = MB = ' + b(l) + ' cm'], 'Điểm nằm trên đường trung trực thì cách đều hai đầu đoạn thẳng: ' + p + 'x − ' + c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d + '. Chuyển vế được ' + (p - q === 1 ? '' : p - q) + 'x = ' + (c + d) + ', x = ' + x + '. MA = ' + p + ' · ' + x + ' − ' + c + ' = ' + l + ' (cm).', { dau: '<=>' });
  }

  /* ---------- Bài 17 ---------- */
  var HOI17 = [['Bạn cao bao nhiêu xăng-ti-mét?', 0], ['Nhà bạn có mấy người?', 0], ['Mỗi ngày bạn đọc sách bao nhiêu phút?', 0], ['Bạn nặng bao nhiêu ki-lô-gam?', 0], ['Tuần này bạn đi học muộn mấy lần?', 0], ['Tối qua bạn ngủ mấy giờ?', 0], ['Nhà bạn cách trường bao nhiêu ki-lô-mét?', 0], ['Bạn thích màu nào nhất?', 1], ['Bạn sinh ở tỉnh nào?', 1], ['Bạn đến trường bằng phương tiện gì?', 1], ['Bạn thích môn học nào nhất?', 1], ['Bạn mặc áo cỡ nào: S, M hay L?', 1], ['Bạn có thích món ăn hôm nay không?', 1], ['Buổi sáng bạn thường ăn món gì?', 1]];
  function m17_hoiSo() {
    var k = rnd(0, 1), d = lay(HOI17.filter(function (x) { return x[1] === k; }), 2), s = lay(HOI17.filter(function (x) { return x[1] !== k; }), 3), T = function (L) { return L.map(function (x) { return x[0]; }); };
    return nhieu(k ? 'Câu hỏi nào cho dữ liệu <b>không phải là số</b>?' : 'Câu hỏi nào cho dữ liệu là <b>số liệu</b>?', T(d), T(s), 'Thử trả lời từng câu: trả lời bằng số đo hoặc số đếm thì được số liệu; trả lời bằng tên gọi, mức độ thì dữ liệu không phải là số.');
  }
  function m17_thuTu() {
    var T = pick([['Kết quả rèn luyện', ['Chưa đạt', 'Đạt', 'Khá', 'Tốt'], 'thấp đến cao'], ['Cỡ áo', ['S', 'M', 'L', 'XL'], 'nhỏ đến lớn'], ['Mức độ hài lòng', ['Rất không hài lòng', 'Không hài lòng', 'Bình thường', 'Hài lòng', 'Rất hài lòng'], 'thấp đến cao'], ['Huy chương', ['Đồng', 'Bạc', 'Vàng'], 'thấp đến cao'], ['Mức độ đọc sách', ['Không bao giờ', 'Hiếm khi', 'Thỉnh thoảng', 'Thường xuyên', 'Luôn luôn'], 'ít đến nhiều'], ['Bậc học', ['Mầm non', 'Tiểu học', 'Trung học cơ sở', 'Trung học phổ thông', 'Đại học'], 'thấp đến cao'], ['Độ cay của món ăn', ['Không cay', 'Cay ít', 'Cay vừa', 'Rất cay'], 'ít đến nhiều'], ['Độ khó của bài tập', ['Rất dễ', 'Dễ', 'Trung bình', 'Khó', 'Rất khó'], 'dễ đến khó']]), z = rnd(0, 1), h = T[2].split(' đến '), L = z ? T[1].slice().reverse() : T[1];
    return xep(T[0] + ' là dữ liệu không phải số nhưng sắp thứ tự được. Xếp từ <b>' + (z ? h[1] + ' đến ' + h[0] : T[2]) + '</b>:', L, 'Dữ liệu này là chữ, không tính cộng trừ được, nhưng vẫn có trật tự rõ ràng: ' + L.join(', ') + '.', { finish: function (a) { return a.join('; '); } });
  }
  function m17_diem() {
    var n = rnd(12, 16), L = [], C = {}, i, x, k, D0; for (i = 0; i < n; i++) L.push(rnd(5, 10)); L.forEach(function (y) { C[y] = (C[y] || 0) + 1; }); D0 = Object.keys(C).length; k = +pick(Object.keys(C)); x = L.filter(function (y) { return y >= 8; }).length; if (C[k] < 2 || x < 2 || x > n - 2 || D0 < 4) return m17_diem();
    return buoch('Điểm kiểm tra của ' + n + ' bạn được ghi lại như trong khung. Trả lời:', ['Số bạn được ' + k + ' điểm: ' + b(C[k]), 'Số bạn được từ 8 điểm trở lên: ' + b(x), 'Có tất cả ' + b(D0) + ' giá trị điểm khác nhau'], 'Sắp lại cho dễ đếm: ' + L.slice().sort(function (u, v) { return u - v; }).join('; ') + '. Đếm số lần xuất hiện của từng điểm: ' + Object.keys(C).map(function (y) { return y + ' điểm có ' + C[y] + ' bạn'; }).join(', ') + '.', { v: khung(L.join(' ; ')) });
  }
  function m17_doTin() {
    var K = rnd(0, 1), X = ['Chỉ hỏi các bạn ngồi cùng bàn', 'Câu hỏi gợi sẵn câu trả lời', 'Có bạn ghi mét, có bạn ghi xăng-ti-mét mà không để ý', 'Bỏ bớt những câu trả lời mình không thích', 'Tự đoán câu trả lời của các bạn vắng mặt', 'Chỉ hỏi hai, ba người rồi kết luận cho cả trường'], Y = ['Bốc thăm để chọn người được hỏi', 'Hỏi đủ các lớp trong trường', 'Ghi lại đầy đủ mọi câu trả lời', 'Kiểm tra lại những giá trị khác thường', 'Dùng cùng một đơn vị đo cho mọi người', 'Ghi rõ thời gian và nơi thu thập'];
    return nhieu(K ? 'Việc nào làm kết quả điều tra <b>kém tin cậy</b>?' : 'Việc nào giúp kết quả điều tra <b>đáng tin</b> hơn?', lay(K ? X : Y, 2), lay(K ? Y : X, 3), 'Kết quả đáng tin khi người được hỏi đại diện cho cả nhóm, câu hỏi không gợi ý, số liệu ghi đủ và cùng đơn vị. Hỏi quá ít người, ghi nhầm hoặc bỏ bớt câu trả lời thì kết quả bị lệch.');
  }
  function m17_phieu() {
    var X = ['Bạn có đồng ý rằng đọc sách rất bổ ích không?', 'Bạn cũng thích bóng đá như mọi người chứ?', 'Món gà rán ngon tuyệt, bạn có thích không?', 'Có phải bạn thấy đồng phục mới rất đẹp không?', 'Ai cũng nên dậy sớm, bạn có dậy sớm không?'], Y = ['Mỗi ngày bạn đọc sách bao nhiêu phút?', 'Bạn thích môn thể thao nào nhất?', 'Bạn muốn ăn món gì vào bữa trưa?', 'Bạn thấy đồng phục mới thế nào: đẹp, bình thường hay chưa đẹp?', 'Buổi sáng bạn thường dậy lúc mấy giờ?'];
    return nhieu('Khi viết phiếu hỏi, câu nào <b>gợi sẵn câu trả lời</b> nên cần viết lại?', lay(X, 2), lay(Y, 3), 'Câu hỏi tốt để người trả lời tự nói ý của mình. Câu có lời khen, lời khuyên hoặc “ai cũng…” đã hướng người đọc tới một câu trả lời, vì thế dữ liệu thu được không còn đúng nữa.');
  }
  function m17_boSo() {   /* tìm giá trị không hợp lí, bỏ đi rồi tính trung bình các giá trị còn lại */
    var T = pick([['Chiều cao (cm) của năm bạn lớp 7', 145, 165, 'cm', function (x) { return x * 10; }, 'cao'], ['Cân nặng (kg) của năm bạn lớp 7', 36, 56, 'kg', function (x) { return x * 10; }, 'nặng'], ['Thời gian (phút) đi từ nhà đến trường của năm bạn', 8, 28, 'phút', function (x) { return x * 100; }, 'đi']]), L = [], i, t = 0, y, m, k = rnd(0, 4), H1; for (i = 0; i < 4; i++) { L.push(rnd(T[1], T[2])); t += L[i]; } if (t % 4 || new Set(L).size < 4) return m17_boSo(); m = t / 4; y = T[4](rnd(T[1], T[2])); H1 = L.slice(); H1.splice(k, 0, y);
    return buoch(T[0] + ' được ghi lại: <b>' + H1.map(vn).join('; ') + '</b>. Có một giá trị không hợp lí, có thể do ghi thừa chữ số.', ['Giá trị không hợp lí là ' + b(y), 'Bỏ giá trị đó, tổng bốn giá trị còn lại là ' + b(t), 'Trung bình của bốn bạn: ' + t + ' : 4 = ' + b(m) + ' ' + T[3]], 'Giá trị ' + vn(y) + ' lớn hơn hẳn các giá trị khác nên không hợp lí. Còn lại: ' + L.join(' + ') + ' = ' + t + '; ' + t + ' : 4 = ' + m + ' (' + T[3] + '). Nếu để cả giá trị sai thì số trung bình sẽ lệch rất nhiều.', { k: L.join() });
  }
  function m17_haiNhom() {
    var n = rnd(4, 6), m = rnd(4, 6), x = rnd(5, 9), y = rnd(5, 9), A = function (k, z) { var L, t, i; do { L = []; t = 0; for (i = 0; i < k - 1; i++) { L.push(rnd(4, 10)); t += L[i]; } } while (z * k - t < 4 || z * k - t > 10); L.push(z * k - t); return shuffle(L); }, P = A(n, x), Q = A(m, y), s = x === y ? '=' : x > y ? '>' : '<';
    return buoch('Điểm Toán của hai nhóm được ghi trong bảng. So sánh điểm trung bình của hai nhóm:', ['Nhóm 1: tổng ' + b(n * x) + ' điểm, trung bình ' + b(x), 'Nhóm 2: tổng ' + b(m * y) + ' điểm, trung bình ' + b(y), 'Vậy trung bình nhóm 1 {' + s + '} trung bình nhóm 2'], 'Hai nhóm có thể khác số bạn nên so điểm trung bình, không so tổng. Nhóm 1: ' + n * x + ' : ' + n + ' = ' + x + '. Nhóm 2: ' + m * y + ' : ' + m + ' = ' + y + '.', { dau: '<=>', v: bangSL([['Nhóm 1 (' + n + ' bạn)', P.join('; ')], ['Nhóm 2 (' + m + ' bạn)', Q.join('; ')]], 1) });
  }

  /* ---------- Bài 35 ---------- */
  function m35_noi() {
    var L = doi7([['Ba đường trung trực', 'Gặp nhau tại điểm cách đều ba đỉnh'], ['Ba đường phân giác', 'Gặp nhau tại điểm cách đều ba cạnh'], ['Ba đường cao', 'Gặp nhau tại trực tâm'], ['Ba đường trung tuyến', 'Gặp nhau tại trọng tâm'], ['Trực tâm của tam giác vuông', 'Trùng với đỉnh góc vuông'], ['Trực tâm của tam giác tù', 'Nằm ngoài tam giác'], ['Trực tâm của tam giác nhọn', 'Nằm trong tam giác'], ['Điểm cách đều ba đỉnh của tam giác vuông', 'Là trung điểm của cạnh huyền'], ['Đường cao kẻ từ A', 'Vuông góc với đường thẳng BC'], ['Đường trung trực của BC', 'Vuông góc với BC tại trung điểm của BC']], 4);
    return noi('Nối cho đúng:', L, 'Nhớ theo cặp: trung trực đi với đỉnh, phân giác đi với cạnh, đường cao đi với góc vuông, trung tuyến đi với trung điểm. ' + L.map(function (x) { return x[0] + ': ' + x[1].charAt(0).toLowerCase() + x[1].slice(1); }).join('; ') + '.');
  }
  function m35_anX() {
    var x = rnd(2, 9), p = rnd(2, 4), q = rnd(1, p - 1), c = rnd(1, 9), d = (p - q) * x + c, l = p * x + c, N = shuffle(['OA', 'OB', 'OC']);
    return buoch('O là giao điểm ba đường trung trực của tam giác ABC. Biết ' + N[0] + ' = (' + p + 'x + ' + c + ') cm, ' + N[1] + ' = (' + (q === 1 ? '' : q) + 'x + ' + d + ') cm. Tính ' + N[2] + '.', [N[0] + ' {=} ' + N[1] + ' (O cách đều ba đỉnh)', p + 'x + ' + c + ' = ' + (q === 1 ? '' : q) + 'x + ' + d + ' nên x = ' + b(x), N[2] + ' = ' + b(l) + ' cm'], 'Điểm O cách đều ba đỉnh nên OA = OB = OC. ' + (p - q === 1 ? '' : (p - q) + 'x = ' + (d - c) + ', ') + 'x = ' + x + '. Khoảng cách từ O đến mỗi đỉnh là ' + p + ' · ' + x + ' + ' + c + ' = ' + l + ' (cm).', { dau: '<=>' });
  }
  function m35_gocH() {
    var g = ba(48), T, z = rnd(0, 1); if (Math.max.apply(null, g) > 78) return m35_gocH(); T = tamGiac(g[0], g[1], 205, 160);
    return z ? buoch('H là trực tâm của tam giác nhọn ABC, góc BHC = ' + (180 - g[0]) + '°. Tính góc BAC.', ['Góc HBC + góc HCB = 180° − ' + (180 - g[0]) + '° = ' + dd(g[0]), 'Góc B + góc C = 180° − ' + g[0] + '° = ' + dd(180 - g[0]), 'Góc BAC = ' + dd(g[0])], 'BE ⊥ AC nên góc HBC = 90° − góc C, tương tự góc HCB = 90° − góc B. Cộng lại: 180° − (góc B + góc C) = ' + g[0] + '°, vì thế góc B + góc C = ' + (180 - g[0]) + '° và góc BAC = ' + g[0] + '°. Góc BHC và góc BAC luôn bù nhau.', { v: veH(T, { g: 'BHC=1;BAC=?', l: 'BE;CF;AD-' }) })
      : buoch('Tam giác nhọn ABC có góc BAC = ' + g[0] + '°, góc ABC = ' + g[1] + '°, H là trực tâm. Tính các góc sau.', ['Góc ABE = 90° − ' + g[0] + '° = ' + dd(90 - g[0]) + ' (tam giác ABE vuông tại E)', 'Góc BAD = 90° − ' + g[1] + '° = ' + dd(90 - g[1]) + ' (tam giác ABD vuông tại D)', 'Góc AHB = 180° − ' + (90 - g[0]) + '° − ' + (90 - g[1]) + '° = ' + dd(g[0] + g[1])], 'Mỗi đường cao tạo ra những tam giác vuông. Trong tam giác AHB đã biết hai góc ở A và B nên góc AHB = ' + (g[0] + g[1]) + '°.', { v: veH(T) });
  }
  function m35_dungH() {
    var z = rnd(0, 3), f = function (t) { return doiChu(t, z); }, D1 = ['AH ⊥ BC', 'BH ⊥ AC', 'CH ⊥ AB'], S1 = ['HA = HB = HC', 'AH ⊥ AB', 'BH là tia phân giác của góc B', 'H cách đều ba cạnh', 'H là trung điểm của AD', 'BH ⊥ BC'], s = lay(S1, 3);
    return nhieu(f('H là trực tâm của tam giác nhọn ABC. Khẳng định nào luôn đúng?'), lay(D1, 2).map(f), s.map(f), f('Trực tâm là giao điểm ba đường cao nên đường thẳng nối H với mỗi đỉnh đều vuông góc với cạnh đối diện. Điểm cách đều ba đỉnh là giao điểm ba đường trung trực, điểm cách đều ba cạnh là giao điểm ba đường phân giác.'), { v: V.apply(null, ['hh', 'A:66:-132:t,B:0:0:bl,C:180:0:br,D:66:0:b,E:103.2:-89.1:tr,F:36:-72:tl,H:66:-57:r', 'ABC*;AD;BE;CF', '', 'ADC=r;BEC=r;CFB=r'].map(f)), k: z });
  }

  (function () {
    var T = { t9: [[], [m9_du, m9_baDuong]], t10: [[], [m10_gap, m10_tiaPG]], t11: [[m11_viet, m11_haiBuoc, m11_noiBuoc], [m11_dongThieu, m11_noiBuoc, m11_phanSo]], t12: [[], [m12_cao, m12_ngoaiPG, m12_diemD, m12_dung]], t15: [[], [m15_thieu]], t16: [[m16_nhan, m16_chuVi], [m16_phanGiacB, m16_anXtt]], t17: [[m17_hoiSo, m17_thuTu, m17_diem], [m17_doTin, m17_phieu, m17_boSo, m17_haiNhom]], t35: [[m35_noi, m35_anX, m35_gocH], [m35_dungH, m35_gocH]] };
    Object.keys(T).forEach(function (id) { [2, 3].forEach(function (m) { D[id][m].push.apply(D[id][m], T[id][m - 2]); }); });
  })();

  /* ---------- Toán 7 bài 14: thêm dạng Mức 2, Mức 3 (24/12/2026) ---------- */
  /* biết hai tam giác bằng nhau rồi tính cạnh, tính góc */
  function m14_tinhDoan() {
    var X = ten2(), g = ba(35), m = rnd(4, 19), k = rnd(0, 1), u = X[0] + X[1], v = X[1] + X[2], w = X[0] + X[2];
    return k ? buoch('Hai tam giác ABC và ' + X + ' có góc B = góc ' + X[1] + ', BC = ' + v + ', góc C = góc ' + X[2] + '. Biết AB = ' + m + ' cm, góc B = ' + g[1] + '°, góc ' + X[2] + ' = ' + g[2] + '°. Tính:', ['ΔABC = Δ' + X + ' (g.c.g) nên ' + u + ' = AB = ' + b(m) + ' cm', 'Góc C = góc ' + X[2] + ' = ' + dd(g[2]), 'Góc A = 180° − ' + g[1] + '° − ' + g[2] + '° = ' + dd(g[0])], 'Cạnh BC kề với góc B và góc C, cạnh ' + v + ' kề với góc ' + X[1] + ' và góc ' + X[2] + ' nên hai tam giác bằng nhau theo trường hợp g.c.g. Đỉnh A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '.', { v: haiTG('ABC', X, 'BC1,' + v + '1', 'ABC=1;' + X + '=1;ACB=2;' + X[0] + X[2] + X[1] + '=2', rnd(0, 1)), k: X + k + m + g[0] })
      : buoch('Hai tam giác ABC và ' + X + ' có AB = ' + u + ', góc B = góc ' + X[1] + ', BC = ' + v + '. Biết AC = ' + m + ' cm, góc A = ' + g[0] + '°, góc ' + X[2] + ' = ' + g[2] + '°. Tính:', ['ΔABC = Δ' + X + ' (c.g.c) nên ' + w + ' = AC = ' + b(m) + ' cm', 'Góc ' + X[0] + ' = góc A = ' + dd(g[0]), 'Góc C = góc ' + X[2] + ' = ' + g[2] + '° nên góc B = 180° − ' + g[0] + '° − ' + g[2] + '° = ' + dd(g[1])], 'Góc B xen giữa hai cạnh AB và BC, góc ' + X[1] + ' xen giữa hai cạnh ' + u + ' và ' + v + ' nên hai tam giác bằng nhau theo trường hợp c.g.c. Đỉnh A ứng với ' + X[0] + ', B ứng với ' + X[1] + ', C ứng với ' + X[2] + '.', { v: haiTG('ABC', X, 'AB1,' + u + '1,BC2,' + v + '2', 'ABC=1;' + X + '=1', rnd(0, 1)), k: X + k + m + g[0] });
  }
  /* tam giác nào chắc chắn bằng tam giác ABC đã cho số đo */
  function m14_chonTG() {
    var k = rnd(0, 1), T = shuffle(['DEF', 'MNP', 'HIK', 'PQR', 'GHK', 'RST']), D1, S1, q, e;
    if (k) {
      var p = rnd(4, 9), r = rnd(p + 1, 12), w = 5 * rnd(8, 22), c = function (x, a, y, u, z) { return 'Δ' + x + ': ' + a[0] + a[1] + ' = ' + y + ' cm, ' + u[0] + u[1] + ' = ' + z + ' cm'; };
      D1 = [function (x) { return c(x, x[0] + x[1], p, x[0] + x[2], r) + ', góc ' + x[0] + ' = ' + w + '°'; }, function (x) { return c(x, x[0] + x[1], r, x[1] + x[2], p) + ', góc ' + x[1] + ' = ' + w + '°'; }, function (x) { return c(x, x[0] + x[2], p, x[1] + x[2], r) + ', góc ' + x[2] + ' = ' + w + '°'; }];
      S1 = [function (x) { return c(x, x[0] + x[1], p, x[0] + x[2], r) + ', góc ' + x[1] + ' = ' + w + '°'; }, function (x) { return c(x, x[0] + x[1], p, x[0] + x[2], r) + ', góc ' + x[0] + ' = ' + (w - 10) + '°'; }, function (x) { return c(x, x[0] + x[1], p, x[1] + x[2], r + 1) + ', góc ' + x[1] + ' = ' + w + '°'; }];
      q = 'Tam giác ABC có AB = ' + p + ' cm, AC = ' + r + ' cm, góc A = ' + w + '°. Tam giác nào chắc chắn bằng tam giác ABC?'; e = 'Trường hợp c.g.c: hai cạnh dài ' + p + ' cm và ' + r + ' cm, góc xen giữa hai cạnh ấy phải bằng ' + w + '°. Góc xen giữa có đỉnh là chữ chung của hai cạnh.';
    } else {
      var g = ba(35), m = rnd(4, 12), d = function (x, a, t, y, z) { return 'Δ' + x + ': ' + a + ' = ' + m + ' cm, góc ' + t[0] + ' = ' + y + '°, góc ' + t[1] + ' = ' + z + '°'; }; if (g[0] === g[1] || g[1] === g[2] || g[0] === g[2]) return m14_chonTG();
      D1 = [function (x) { return d(x, x[0] + x[1], x[0] + x[1], g[1], g[2]); }, function (x) { return d(x, x[1] + x[2], x[1] + x[2], g[2], g[1]); }, function (x) { return d(x, x[0] + x[2], x[0] + x[2], g[1], g[2]); }];
      S1 = [function (x) { return d(x, x[0] + x[1], x[0] + x[2], g[1], g[2]); }, function (x) { return d(x, x[1] + x[2], x[0] + x[1], g[1], g[2]); }, function (x) { return d(x, x[0] + x[1], x[0] + x[1], g[1], g[2] + (g[2] > 60 ? -5 : 5)); }];
      q = 'Tam giác ABC có BC = ' + m + ' cm, góc B = ' + g[1] + '°, góc C = ' + g[2] + '°. Tam giác nào chắc chắn bằng tam giác ABC?'; e = 'Trường hợp g.c.g: cạnh dài ' + m + ' cm phải kề với cả hai góc ' + g[1] + '° và ' + g[2] + '°. Cạnh nối hai đỉnh nào thì kề với góc ở hai đỉnh ấy.';
    }
    var n = rnd(1, 2), A = lay(D1, n), S0 = lay(S1, 4 - n > 3 ? 3 : 4 - n); return nhieu(q, A.map(function (f, i) { return f(T[i]); }), S0.map(function (f, i) { return f(T[n + i]); }), e, { l: 'list' });
  }
  /* hai cạnh của góc xOy: OA = OB, OC = OD thì AD = BC */
  function m14_haiCanhGoc() {
    var t = pick([[60, 3, 8, 7], [60, 5, 8, 7], [60, 7, 15, 13], [60, 8, 15, 13], [60, 6, 16, 14], [60, 10, 16, 14], [60, 9, 24, 21], [60, 15, 24, 21], [90, 6, 8, 10], [90, 5, 12, 13], [90, 8, 15, 17], [90, 9, 12, 15], [90, 12, 16, 20], [90, 3, 4, 5], [120, 3, 5, 7], [120, 6, 10, 14], [120, 9, 15, 21], [120, 5, 16, 19]]), a = t[1], c = t[2], m = t[3], s = 150 / c, z = rnd(0, 3), f = function (x) { return doiChu(x, z); }, k = rnd(0, 1), O2 = [0, 0], B1 = huong(O2, t[0], a * s), D0 = huong(O2, t[0], 150), h = rnd(25, 60);
    return buoch(f('Trên tia Ox lấy hai điểm A, C, trên tia Oy lấy hai điểm B, D sao cho OA = OB = ' + a + ' cm, OC = OD = ' + c + ' cm. Biết ' + (k ? 'BC' : 'AD') + ' = ' + m + ' cm. Tính:'), ['ΔOAD = ΔOBC (c.g.c) nên ' + (k ? 'AD = BC' : 'BC = AD') + ' = ' + b(m) + ' cm', 'AC = OC − OA = ' + b(c - a) + ' cm', 'BD = OD − OB = ' + b(c - a) + ' cm'].map(f), f('Hai tam giác OAD và OBC có OA = OB, OD = OC, góc O chung xen giữa hai cạnh nên bằng nhau. Suy ra AD = BC = ' + m + ' cm. AC và BD cùng bằng ' + c + ' − ' + a + ' = ' + (c - a) + ' (cm).'), { v: V.apply(null, ['hh', diem([pt('O', O2, 'bl'), ['A', a * s, 0, 'b'], ['C', 150, 0, 'b'], pt('B', B1, 'l'), pt('D', D0, 'l')]), 'OC>:x;OD>:y;AD;BC', 'OA1,OB1'].map(f)), k: t.join() + z + k });
  }
  /* nối mỗi điều viết trong bài chứng minh với lí do */
  function m14_lyDo() {
    var T = pick([
      ['Hai đoạn thẳng AC và BD cắt nhau tại trung điểm O của mỗi đoạn. Chứng minh AB // CD.', [['OA = OC', 'O là trung điểm của AC'], ['Góc AOB = góc COD', 'Hai góc đối đỉnh'], ['Góc OAB = góc OCD', 'Hai góc tương ứng'], ['AB // CD', 'Có hai góc so le trong bằng nhau']], 'Nhờ ΔOAB = ΔOCD (c.g.c) mà có hai góc tương ứng bằng nhau, hai góc này so le trong nên AB // CD.', ['hh', OCHEO, 'OAB*;OCD*', 'OA1,OC1,OB2,OD2', 'AOB=1;COD=1']],
      ['Tam giác ABC có AB = AC, tia phân giác của góc A cắt BC tại D. Chứng minh DB = DC.', [['AB = AC', 'Giả thiết'], ['Góc BAD = góc CAD', 'AD là tia phân giác của góc A'], ['AD thuộc cả hai tam giác', 'Cạnh chung'], ['DB = DC', 'Hai cạnh tương ứng']], 'ΔABD = ΔACD theo trường hợp c.g.c, DB và DC là hai cạnh tương ứng.', ['hh', 'A:75:-108:t,B:0:0:bl,C:150:0:br,D:75:0:b', 'ABC*;AD', 'AB1,AC1', 'BAD=1;CAD=1']],
      ['Tứ giác ABCD có AB // CD và AD // BC. Chứng minh AD = BC.', [['Góc BAC = góc DCA', 'So le trong, AB // CD'], ['Góc BCA = góc DAC', 'So le trong, AD // BC'], ['AC thuộc cả hai tam giác', 'Cạnh chung'], ['AD = BC', 'Hai cạnh tương ứng']], 'ΔABC = ΔCDA theo trường hợp g.c.g: cạnh chung AC kề với cả hai cặp góc bằng nhau.', ['hh', HBH, 'ABCD*;AC', '', 'BAC=1;ACD=1;ACB=2;CAD=2']],
      ['M là trung điểm của BC. Trên tia đối của tia MA lấy điểm D sao cho MD = MA. Chứng minh AB // CD.', [['MB = MC', 'M là trung điểm của BC'], ['Góc AMB = góc DMC', 'Hai góc đối đỉnh'], ['ΔMAB = ΔMDC', 'Trường hợp c.g.c'], ['Góc ABM = góc DCM', 'Hai góc tương ứng'], ['AB // CD', 'Có hai góc so le trong bằng nhau']], 'MA = MD, góc AMB = góc DMC, MB = MC nên ΔMAB = ΔMDC (c.g.c). Hai góc ABM và DCM bằng nhau, lại so le trong nên AB // CD.', ['hh', 'A:52:-86:t,B:0:0:bl,C:170:0:br,D:118:86:b,M:85:0:tr', 'ABC*;AD;CD', 'AM1,DM1,BM2,CM2', '']],
      ['Trên hai cạnh của góc AOB lấy OA = OB, lấy điểm M trên tia phân giác của góc đó. Chứng minh góc OAM = góc OBM.', [['OA = OB', 'Giả thiết'], ['Góc AOM = góc BOM', 'OM là tia phân giác'], ['OM thuộc cả hai tam giác', 'Cạnh chung'], ['Góc OAM = góc OBM', 'Hai góc tương ứng']], 'ΔOAM = ΔOBM theo trường hợp c.g.c, góc OAM ứng với góc OBM.', ['hh', GOCO.replace(/r$/, 'tr'), 'OA>;OB>;OM>;AM;BM', 'OA1,OB1', 'AOM=1;BOM=1']]]), z = rnd(0, 3), f = function (x) { return doiChu(x, z); }, P = lay(T[1], 4);
    return noi(f(T[0]) + ' Nối mỗi điều với lí do đúng:', P.map(function (x) { return [f(x[0]), f(x[1])]; }), f(T[2]), { visual: V.apply(null, T[3].map(f)), key: z + T[0].slice(0, 30) + P.map(function (x) { return x[0]; }).sort().join() });
  }
  D.t14[2].push(m14_tinhDoan, m14_chonTG, m14_lyDo);
  D.t14[3].push(m14_haiCanhGoc, m14_lyDo, m14_chonTG);
})();
