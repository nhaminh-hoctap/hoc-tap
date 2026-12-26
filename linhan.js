/* 🔯 LINH ẤN (anh chốt 26/12/2026): ấn học tập cộng chỉ số cho thú, tồn tại riêng ngoài 4 món đồ. Dùng trong nuoithu.html (Túi đồ, chỉ số) và ruong.js (May Mắn khi mở rương).
   - Mỗi người có 6 ấn, mỗi ấn gắn một chương trình học và một chỉ số. Mỗi ấn có 3 viên ngọc Học rộng, Hiểu sâu, Nhớ lâu; đủ 3 viên cùng bậc thì ấn lên bậc đó.
   - 6 bậc = 6, 15, 30, 50, 75, 100% mục tiêu cả năm (240 ngày học đủ), tỉ lệ như nhau cho mọi lứa tuổi. Không xu, không sao, không tụt bậc.
   - Đại Ấn = ấn thấp nhất trong 6 ấn: +1…+6% máu, công, thủ, tốc và chỉ số MAY MẮN 10/13/16/19/22/25% (đòn đánh gấp rưỡi, đòn bị đánh chỉ mất nửa máu, rương lên một bậc hiếm).
   - Số liệu lấy từ tiến độ các môn: bản trên máy và bản trên kho, viên nào bản nào cao hơn thì lấy. Bậc đã đạt lưu trong bản thú: S.la = {<ấn>: {la0, la1, la2}} (nuoithu.html gộp bằng số lớn hơn). */
(function () {
  'use strict';
  if (window.LINHAN) return;
  var T = ['Đồng', 'Bạc', 'Vàng', 'Kim cương', 'Huyền thoại', 'Thần thoại'], TC = ['#D98B4A', '#C3CEDF', '#FFC53D', '#5FD4F4', '#B06BFF', '#FF7A6B'];
  var TL = [.06, .15, .3, .5, .75, 1], PA = [1, 1, 2, 3, 4, 5], PH = [1, 2, 3, 4, 5, 7], PD = [2, 3, 5, 7, 10, 14], PS = [1, 2, 3, 4, 6, 8], NE = [1, 1, 2, 3, 4, 5], C = [2, 3, 5, 8, 11, 15], U = [4, 7, 12, 18, 26, 35], MM = [10, 13, 16, 19, 22, 25];
  var DA = ['Cử Nhân', 'Thám Hoa', 'Bảng Nhãn', 'Trạng Nguyên', 'Lưỡng Quốc Trạng Nguyên', 'Văn Khúc Tinh Quân'], G3 = ['Học rộng', 'Hiểu sâu', 'Nhớ lâu'];
  var ST = { s: 'Tốc', a: 'Công', h: 'Máu', c: 'Bạo kích', d: 'Thủ', u: 'Tuyệt chiêu' };
  /* số bài của từng lớp: [Toán, Tiếng Việt / Ngữ văn, bài có Kiểm tra bài của TV / Văn, chuyên đề Toán nâng cao] */
  var LOP = { lop1: [41, 35, 31, 10], lop2: [75, 35, 31, 13], lop3: [81, 35, 31, 16], lop5: [75, 35, 31, 16], lop6: [43, 29, 29, 14], lop7: [43, 28, 28, 16] };
  /* số phần của từng quyển trong Tủ sách (thêm sách thì thêm vào đây) */
  var SACH = { ad: 10, an: 15, ck: 20, cv1: 15, dd: 14, dgv: 9, dh: 10, gl: 5, ht: 9, hvd: 8, kh: 16, lc: 19, ng: 16, nld: 15, nv1: 15, pino: 10, rbs: 7, sh: 9, st: 15, tho: 13, tk1: 15, tn1: 15, tom: 7, tt: 11, vi: 15, vqt: 7 };
  function so(n) { return (+n || 0).toLocaleString('vi'); }
  function moc(Y) { return TL.map(function (p) { var x = Y * p; return Y >= 500 ? Math.round(x / 10) * 10 : Math.max(1, Math.round(x)); }); }
  /* một viên ngọc: câu việc cần làm (@ = số còn thiếu), cách làm, mục tiêu cả năm, tên đơn vị */
  function g(viec, cach, Y, dv) { return { viec: viec, cach: cach, Y: Y, m: moc(Y), dv: dv }; }

  /* ---------- 6 ấn của từng nhóm ---------- */
  /* tuyệt kỹ riêng của hai ấn học khó (anh chốt 26/12/2026), bộ nào cũng có đủ hai: học khó thì thú có chiêu mà ấn khác không có */
  var TK = { dy: { n: 'Nhìn Thấu', e: '👁️', v: [1, 3, 5, 7, 9, 12], t: 'Đòn đánh có thể trúng điểm yếu, bỏ qua hết sức thủ của đối thủ.' },
    dc: { n: 'Đọc Chiêu', e: '📖', v: [4, 8, 12, 18, 24, 30], t: 'Đối thủ tung tuyệt chiêu, thú có thể tự đỡ hoàn hảo mà không cần bấm Thủ thế. Gặp đòn mạnh của boss cũng vậy.' } };
  function lichSu() { return { h: 'su', n: 'Trống Đồng', m: 'Lịch sử Việt Nam', s: 'u', v: U, app: 'lichsu', go: '🏯 Đi học Lịch sử', g: [
    g('Thêm @ giai đoạn huy chương Vàng', 'Học hết các bài rồi làm bài thử thách của giai đoạn.', 16, 'giai đoạn huy chương Vàng'),
    g('Đạt thêm @ Đại khảo', 'Có bốn Đại khảo chặng, rồi Đại khảo 4.000 năm. Đúng từ 8 phần 10 là đạt.', 5, 'Đại khảo đã đạt'),
    g('Ôn đạt thêm @ bài đã học từ tháng trước', 'Bài học xong một tháng sẽ hiện thẻ ôn 5 câu, đúng 4 câu là đạt.', 37, 'bài ôn đạt sau một tháng')] }; }
  function lopG(mon, n, k) { return [
    g('Làm tốt thêm @ bài ' + mon, 'Làm tốt là đúng từ 9 câu trong 10 câu.', n, 'bài ' + mon + ' làm tốt'),
    g('Thuộc thêm @ bài ' + mon, 'Qua Mức 2, Mức 3 rồi đạt Kiểm tra bài là thuộc.', Math.round(k * .9), 'bài ' + mon + ' đã thuộc'),
    g('Đạt thêm @ đề ôn ' + mon, 'Đề trộn nhiều bài cũ, đúng từ 8 phần 10 là đạt. Thuộc 3 bài thì mở một đề.', Math.floor(n / 3), 'đề ôn ' + mon + ' đạt')]; }
  function boBe(k) {
    var L = LOP[k.app] || LOP.lop2, c2 = k.app === 'lop6' || k.app === 'lop7', tv = c2 ? 'Ngữ văn' : 'Tiếng Việt';
    return [
      { h: 'en', n: 'Cánh Gió', m: 'Tiếng Anh', s: 's', v: PS, app: 'tuvung', go: '📘 Đi học tiếng Anh', g: [
        g('Thuộc chắc thêm @ từ', 'Từ ôn đúng 3 lần, ở 3 ngày khác nhau, là thuộc chắc.', 1200, 'từ thuộc chắc'),
        c2 ? g('Làm tốt thêm @ bài nghe Khó', 'Vào Luyện nghe, chọn Khó, đúng từ 9 câu trong 10 câu.', 80, 'bài nghe Khó làm tốt') : g('Làm tốt thêm @ bài nghe', 'Vào Luyện nghe, đúng từ 9 câu trong 10 câu.', 120, 'bài nghe làm tốt'),
        g('Thêm @ từ còn nhớ lâu', 'Làm Ôn tập mỗi ngày, từ cũ sẽ tự quay lại hỏi con.', 600, 'từ còn nhớ lâu')] },
      { h: 'toan', n: 'Thần Toán', m: 'Toán trên lớp', s: 'a', v: PA, app: k.app, go: '🔢 Đi học Toán', g: lopG('Toán', L[0], L[0]) },
      { h: 'tv', n: 'Hoa Sen', m: tv, s: 'h', v: PH, app: k.app, go: '📖 Đi học ' + tv, g: lopG(tv, L[1], L[2]) },
      { h: 'tnc', n: 'Trí Tuệ', m: 'Toán nâng cao', k: 'dy', s: 'c', v: C, app: 'toannc', go: '🧠 Vào Toán nâng cao', g: [
        g('Thuộc thêm @ chuyên đề', 'Đạt Kiểm tra chuyên đề, đúng từ 8 câu trong 10 câu.', L[3], 'chuyên đề đã thuộc'),
        g('Vượt mức HSG thêm @ chuyên đề', 'Mức HSG là mức khó nhất của mỗi chuyên đề.', L[3], 'chuyên đề vượt mức HSG'),
        g('Đạt thêm @ đề chặng', 'Đề 20 câu trộn các chuyên đề cũ, đúng từ 16 câu là đạt.', 12, 'đề chặng đạt')] },
      { h: 'sach', n: 'Cú Thần', m: 'Tủ sách', k: 'dc', s: 'd', v: PD, app: 'tusach', go: '📚 Mở Tủ sách', g: [
        g('Đọc xong thêm @ phần sách', 'Đọc hết phần rồi trả lời đúng từ 8 phần 10.', 90, 'phần sách đọc đạt'),
        g('Thêm @ phần đúng hết ngay lần đầu', 'Đọc thật kĩ rồi mới trả lời.', 45, 'phần đúng hết lần đầu'),
        g('Đọc trọn thêm @ quyển', 'Theo một quyển từ phần đầu đến phần cuối.', k.app === 'lop1' ? 6 : 7, 'quyển đọc trọn')] },
      lichSu()];
  }
  function boMamNon() { var NHO = 'Bài đã thuộc sau một tháng sẽ quay lại hỏi con.'; return [
    { h: 'en', n: 'Cánh Gió', m: 'Tiếng Anh của bé', s: 's', v: PS, app: 'mamnon', go: '🐶 Vào trạm Tiếng Anh', g: [
      g('Thuộc thêm @ từ', 'Từ nào con chọn đúng ở 3 ngày là thuộc.', 1000, 'từ đã thuộc'),
      g('Thêm @ ngày nghe đúng tất cả', 'Nghe kĩ rồi mới chạm nhé.', 120, 'ngày nghe đúng tất cả'),
      g('Thêm @ từ còn nhớ sau một tháng', NHO, 500, 'từ còn nhớ sau một tháng')] },
    { h: 'xh', n: 'Xếp Hình', m: 'Số và hình', s: 'a', v: PA, app: 'mamnon', go: '🔢 Vào trạm Số', g: [
      g('Thuộc thêm @ số và hình', 'Trả lời đúng ngay 3 lần là thuộc.', 30, 'số và hình đã thuộc'),
      g('Thêm @ ngày làm đúng tất cả', 'Đếm chậm thôi, đúng là được.', 120, 'ngày làm đúng tất cả'),
      g('Thêm @ số và hình còn nhớ sau một tháng', NHO, 30, 'số và hình còn nhớ sau một tháng')] },
    { h: 'cv', n: 'Cầu Vồng', m: 'Chữ cái', s: 'h', v: PH, app: 'mamnon', go: '🔤 Vào trạm Chữ cái', g: [
      g('Thuộc thêm @ chữ cái', 'Trả lời đúng ngay 3 lần là thuộc.', 29, 'chữ cái đã thuộc'),
      g('Thêm @ ngày làm đúng tất cả', 'Nhìn kĩ mặt chữ rồi chạm nhé.', 120, 'ngày làm đúng tất cả'),
      g('Thêm @ chữ còn nhớ sau một tháng', NHO, 29, 'chữ còn nhớ sau một tháng')] },
    { h: 'hd', n: 'Hướng Dương', m: 'Khéo tay, tinh mắt', k: 'dy', s: 'c', v: C, app: 'mamnon', go: '✏️ Vào Khéo tay, tinh mắt', g: [
      g('Xong thêm @ bài tô chữ và tinh mắt', 'Mỗi bài học hai buổi là xong.', 120, 'bài tô chữ và tinh mắt đã xong'),
      g('Thêm @ bài thật khéo', 'Tự viết được chữ, tìm đúng ngay lần đầu.', 110, 'bài làm thật khéo'),
      g('Thêm @ bài còn nhớ sau một tháng', NHO, 90, 'bài còn nhớ sau một tháng')] },
    { h: 'kp', n: 'Khám Phá', m: 'Khám phá thế giới', s: 'd', v: PD, app: 'mamnon', go: '🌏 Vào trạm Khám phá', g: [
      g('Nghe thêm @ bài Khám phá', 'Mỗi ngày một bài kể ngắn.', 200, 'bài đã nghe'),
      g('Thêm @ bài trả lời đúng tất cả', 'Nghe hết bài rồi mới chạm nhé.', 100, 'bài đúng tất cả'),
      g('Thêm @ bài còn nhớ sau một tháng', NHO, 60, 'bài còn nhớ sau một tháng')] },
    { h: 'ct', n: 'Cổ Tích', m: 'Truyện cổ tích', k: 'dc', s: 'u', v: U, app: 'truyen', go: '📚 Nghe truyện cổ tích', g: [
      g('Nghe thêm @ truyện', 'Nghe hết truyện, đúng từ 4 câu trong 5 câu.', 90, 'truyện đã nghe'),
      g('Thêm @ truyện đúng cả 5 câu', 'Nhớ xem ai làm gì trong truyện nhé.', 50, 'truyện đúng cả 5 câu'),
      g('Thêm @ truyện còn nhớ sau một tháng', NHO, 40, 'truyện còn nhớ sau một tháng')] }]; }
  function boLon() {
    var th = function (k) { return g('Đạt thêm @ lần Kiểm tra cuối tháng', 'Mở từ ngày 26 hằng tháng. Phần ' + k + ' đúng từ 80% là đạt.', 10, 'tháng phần ' + k + ' đạt 80%'); };
    return [
      { h: 'en', n: 'Cánh Gió', m: 'Từ vựng', k: 'dy', s: 's', v: PS, app: 'tuvung', go: '📘 Học từ vựng', g: [
        g('Thuộc chắc thêm @ từ', 'Ôn đúng 3 lần cách ngày, có một lần tự gõ đúng.', 2000, 'từ thuộc chắc'),
        g('Hiểu sâu thêm @ từ', 'Vào Học từ sâu, đúng cả bốn dạng, mỗi dạng hai lần.', 1000, 'từ Hiểu sâu'),
        g('Thêm @ từ còn nhớ lâu', 'Làm Ôn tập mỗi ngày, từ cũ sẽ tự quay lại.', 1000, 'từ còn nhớ lâu')] },
      { h: 'np', n: 'Khóa Vàng', m: 'Ngữ pháp', s: 'a', v: PA, app: 'tuvung', go: '📗 Học ngữ pháp', g: [
        g('Qua thêm @ bài ngữ pháp', 'Đúng từ 70% là qua.', 108, 'bài ngữ pháp đã qua'),
        g('Thêm @ bài ngữ pháp từ 90%', 'Làm lại bài cũ để nâng điểm cũng được tính.', 80, 'bài ngữ pháp từ 90%'), th('ngữ pháp')] },
      { h: 'nghe', n: 'Thính Âm', m: 'Nghe hiểu', s: 'h', v: PH, app: 'tuvung', go: '👂 Luyện nghe hiểu', g: [
        g('Qua thêm @ bài nghe', 'Đúng từ 70% là qua.', 180, 'bài nghe đã qua'),
        g('Thêm @ bài nghe từ 90%', 'Nghe lại bài cũ để nâng điểm cũng được tính.', 110, 'bài nghe từ 90%'), th('nghe')] },
      { h: 'viet', n: 'Thần Bút', m: 'Tập viết', s: 'c', v: C, app: 'tuvung', go: '✍️ Tập viết', g: [
        g('Viết đạt thêm @ câu dịch', 'Mỗi buổi ba câu, đúng từ 85% là đạt.', 280, 'câu dịch đạt'),
        g('Viết đạt thêm @ email', 'Viết đủ ý, đúng từ 85% là đạt.', 56, 'email đạt'),
        g('Viết lại đúng thêm @ câu từng sai', 'Câu từng sai sẽ quay lại sau vài ngày.', 90, 'câu từng sai đã viết đúng')] },
      { h: 'doc', n: 'Nguyệt Thư', m: 'Đọc hiểu', k: 'dc', s: 'd', v: PD, app: 'tuvung', go: '📖 Luyện đọc hiểu', g: [
        g('Qua thêm @ bài đọc', 'Đúng từ 70% là qua.', 140, 'bài đọc đã qua'),
        g('Thêm @ bài đọc từ 90%', 'Đọc kĩ, tìm câu làm chứng trước khi chọn.', 90, 'bài đọc từ 90%'), th('đọc')] },
      lichSu()];
  }
  var BO = {};
  function kidOf(kid) { return (window.BANK && BANK.kid && BANK.kid(kid)) || {}; }
  function set(kid) { var k = kidOf(kid), id = k.mn ? 'mn' : k.nl ? 'nl' : k.app; return BO[id] || (BO[id] = k.mn ? boMamNon() : k.nl ? boLon() : boBe(k)); }

  /* ---------- đọc số liệu ---------- */
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function vals(o) { return Object.keys(o || {}).map(function (k) { return o[k]; }); }
  function dem(o, f) { return vals(o).filter(function (x) { return x != null && f(x); }).length; }
  function khoa(o, rx) { return Object.keys(o || {}).filter(function (k) { return o[k] && rx.test(k); }).length; }
  /* bản trên máy của từng loại dữ liệu */
  function local(kid) { var v = function (k) { return (lsGet(k) || {})[kid]; };
    return { srs: v('vocab_srs_v1'), pl: v('vocab_practice_log_v1'), nl: v('vocab_nl_v1'), tnc: lsGet('tnc-v1-' + kid), sach: lsGet('tusach-v1-' + kid), su: lsGet('lichsu-v1-' + kid), mn: lsGet('mamnon-v1-' + kid) }; }
  /* từ thuộc chắc, từ còn nhớ lâu (qua 5 lần ôn cách xa dần); bé: từ đã biết sẵn lúc kiểm tra đầu vào (k0) không tính; người lớn: phải có lần tự gõ đúng (m) */
  function tuDien(X, nl) { var ok = function (s) { return nl ? s.m : !s.k0 && (s.m || +s.b >= 3); }; return { thuoc: dem(X.srs, ok), nho: dem(X.srs, function (s) { return ok(s) && +s.b >= 5; }) }; }
  function lichSuV(D) { D = D || {}; return [dem(D.p, function (x) { return +x.tier >= 3; }), dem(D.dk, function (x) { return +x.lvl >= 1; }), dem(D.b, function (x) { return +x.rp > 0; })]; }
  /* giá trị ba viên ngọc của từng ấn từ một bộ dữ liệu (máy hoặc kho) */
  function tinh(kid, X) {
    var k = kidOf(kid), o = { }, w;
    if (k.mn) {
      var M = X.mn || {}, R = M.R || {}, ng = function (st) { return dem(M.d, function (d) { return +d[st] - 1 >= (st === 'en' && (d.w || []).length >= 5 ? 10 : st === 'kp' ? 3 : 6); }); }, g3 = function (x) { return +x >= 3; }, xong = function (x) { return +x >= 2; };
      o.en = [dem(M.W, function (x) { return +x.dd >= 3; }), ng('en'), khoa(R, /^w:/)];
      o.xh = [dem(M.N, g3) + dem(M.H, g3), ng('so'), khoa(R, /^[nh]:/)];
      o.cv = [dem(M.L, g3), ng('chu'), khoa(R, /^l:/)];
      o.hd = [dem(M.TT, xong) + dem(M.TM, xong), dem(M.TTs, xong) + dem(M.TMs, function (x) { return +x >= 5; }), khoa(R, /^[vx]:/)];
      o.kp = [dem(M.kp, function (x) { return x; }), dem(M.kp, xong), khoa(R, /^k:/)];
      o.ct = [dem(M.tc, function (x) { return +x >= 4; }), dem(M.tc, function (x) { return +x >= 5; }), khoa(R, /^c:/)];
      return o;
    }
    w = tuDien(X, k.nl); o.su = lichSuV(X.su);
    if (k.nl) {
      var N = X.nl || {}, qua = function (x) { return +x.b >= 70; }, gioi = function (x) { return +x.b >= 90; }, th = function (i) { return dem(N.mt, function (e) { var r = (e.r || [])[i]; return r && r[1] > 0 && r[0] / r[1] >= .8; }); };
      var wr = N.wr || {}, dat = function (c) { return Object.keys(wr).filter(function (i) { return i.charAt(0) === c && wr[i][1] >= 85; }).length; };
      o.en = [w.thuoc, dem(N.sd, function (p) { return p[0] >= 2 && p[1] >= 2 && p[2] >= 2 && p[3] >= 2; }), w.nho];
      o.np = [dem(N.gd, qua), dem(N.gd, gioi), th(1)]; o.nghe = [dem(N.hd, qua), dem(N.hd, gioi), th(2)]; o.doc = [dem(N.dd, qua), dem(N.dd, gioi), th(3)];
      o.viet = [dat('w'), dat('e'), dem(wr, function (p) { return p[0] >= 2 && !p[2] && p[1] >= 85; })];
      return o;
    }
    var c2 = k.app === 'lop6' || k.app === 'lop7';
    o.en = [w.thuoc, (X.pl || []).filter(function (e) { return e && e.type === 'ls' && (!c2 || e.level === 'hard') && e.total >= 8 && e.done >= e.total && e.score >= e.total * .9 - 1e-9; }).length, w.nho];
    var A = X.tnc || {}, ten = function (o2, f) { var s = {}; Object.keys(o2 || {}).forEach(function (t) { if (f(o2[t])) s[t.split('|').pop()] = 1; }); return Object.keys(s).length; };   /* khoá '<vòng>|<chuyên đề>' */
    o.tnc = [ten(A.kt, function (x) { return x.ok; }), ten(A.tp, function (x) { return x[3] && x[3].ok; }), so1(kid, /^tnc\|de\|[^|]*$/)];
    var B = (X.sach || {}).u || {}, q = {}; Object.keys(B).forEach(function (i) { if (B[i] && B[i].ok) { var b = i.split('|')[0]; q[b] = (q[b] || 0) + 1; } });
    o.sach = [dem(B, function (x) { return x.ok; }), dem(B, function (x) { return x.f1 || (+x.tr === 1 && x.n > 0 && +x.best >= +x.n); }), Object.keys(q).filter(function (b) { return SACH[b] && q[b] >= SACH[b]; }).length];
    return o;
  }
  /* sổ BANK: đếm các dòng có khoá khớp (mỗi khoá một lần) */
  function so1(kid, rx) { var s = {}; try { BANK.extList(kid).forEach(function (e) { if (e && !e.void && e.key && rx.test(e.key)) s[e.key] = 1; }); } catch (e) { } return Object.keys(s).length; }
  /* Toán, Tiếng Việt / Ngữ văn: bài làm tốt lấy từ monhoc.js, bài thuộc và đề đạt lấy từ sổ BANK */
  function monLop(kid) {
    var o = { toan: [0, 0, 0], tv: [0, 0, 0] }, best = null, L = LOP[kidOf(kid).app]; if (!L) return o;
    try { best = MONHOC.stats(kid); } catch (e) { }
    var th = { toan: {}, tv: {} }; try { BANK.extList(kid).forEach(function (e) { var m = e && !e.void && /^ml\|([twv][^|]*)\|k$/.exec(e.key || ''); if (m) th[m[1].charAt(0) === 't' ? 'toan' : 'tv'][m[1]] = 1; }); } catch (e) { }
    ['toan', 'tv'].forEach(function (s, i) { var b = Object.assign({}, th[s]); if (best) Object.keys(best[s].best).forEach(function (id) { if (i ? /^(w|v|on)\d/.test(id) : /^t[^d]*\d+$/.test(id)) b[id] = 1; });
      o[s] = [Math.min(L[i], Object.keys(b).length), Object.keys(th[s]).length, so1(kid, i ? /^ml\|(de|ky)\|(tv|van)\|[^|]+$/ : /^ml\|(de|ky)\|toan\|[^|]+$/)]; });
    return o;
  }
  async function doc(db, path) {
    try { var s = await db.doc(path).get(); if (!s.exists) return null; var x = s.data() || {}; if (typeof x.json === 'string') return JSON.parse(x.json); if (typeof x.v === 'string') return JSON.parse(x.v);
      if (x.c) { var t = ''; for (var i = 0; i < x.c; i++) { var p = await db.doc(path + '~' + i).get(); t += (p.exists ? (p.data() || {}).p : '') || ''; } return JSON.parse(t); } return null; } catch (e) { return null; }
  }
  var CK = 'linhan_v1', TTL = 90 * 6e4;   /* bản trên kho: mỗi máy đọc lại nhiều nhất 90 phút một lần (7 tài liệu), giữ số đếm trên máy */
  async function taiKho(kid) {
    var c = (lsGet(CK) || {})[kid]; if (c && Date.now() - c.t < TTL) return false;
    if (!window.BANK) return false; await BANK.ready; var db = BANK.db, k = kidOf(kid); if (!db) return false;
    var uid = 'gia-dinh'; try { var us = window.claude && claude.use && await claude.use('user'), u2 = us && await us.id(); if (u2) uid = u2; } catch (e) { }
    var G = 'data/users/' + uid + '/', J = k.mn ? { mn: G + 'mamnon-' + kid } : k.nl ? { srs: 'sync/vocab_srs_v1.' + kid, nl: 'sync/vocab_nl_v1.' + kid, su: G + 'lichsu-' + kid } :
      { srs: 'sync/vocab_srs_v1.' + kid, pl: 'sync/vocab_practice_log_v1.' + kid, tnc: G + 'tnc-' + kid, sach: G + 'tusach-' + kid, su: G + 'lichsu-' + kid }, X = {};
    await Promise.all(Object.keys(J).map(async function (n) { X[n] = await doc(db, J[n]); }));
    var a = lsGet(CK) || {}; a[kid] = { t: Date.now(), v: tinh(kid, X) }; try { localStorage.setItem(CK, JSON.stringify(a)); } catch (e) { } return true;
  }
  /* giá trị hiện tại {<ấn>: [rộng, sâu, nhớ]} */
  function giaTri(kid) {
    var a = tinh(kid, local(kid)), c = ((lsGet(CK) || {})[kid] || {}).v || {}, k = kidOf(kid), o = {}; if (!k.mn && !k.nl) Object.assign(a, monLop(kid));
    set(kid).forEach(function (x) { var p = a[x.h] || [], q = c[x.h] || []; o[x.h] = [0, 1, 2].map(function (i) { return Math.max(+p[i] || 0, +q[i] || 0); }); }); return o;
  }
  function thu(kid) { return THU && window.PORTAL && PORTAL.kid === kid ? THU : 0; }
  function bacCua(m, v) { var r = 0; while (r < 6 && v >= m[r]) r++; return r; }
  /* bậc từng viên: lấy bậc cao hơn giữa số liệu hôm nay và bậc đã lưu (không tụt) */
  function bac(kid, la, v) { return set(kid).map(function (x) { var s = (la || {})[x.h] || {}, z = v && v[x.h]; return [0, 1, 2].map(function (i) { return thu(kid) || Math.max(+s['la' + i] || 0, z ? bacCua(x.g[i].m, z[i]) : 0); }); }); }
  function cap(b) { return b.map(function (x) { return Math.min(x[0], x[1], x[2]); }); }
  function dai(L) { return L.length ? Math.min.apply(null, L) : 0; }
  /* chỉ số thú được cộng từ các bậc đã lưu: {h, a, d, s: %, c: điểm bạo kích, u: % tuyệt chiêu, mm: may mắn %, dai, L} */
  function bonus(kid, la) {
    if (!la && !thu(kid)) return null; var S = set(kid), L = cap(bac(kid, la)), D = dai(L), o = { h: D, a: D, d: D, s: D, c: 0, dg: 0, u: 0, dy: 0, dc: 0, mm: D ? MM[D - 1] : 0, dai: D, L: L };
    S.forEach(function (x, i) { if (L[i]) { o[x.s] += x.v[L[i] - 1]; if (x.s === 's') o.dg += NE[L[i] - 1]; if (x.k) o[x.k] += TK[x.k].v[L[i] - 1]; } }); return L.some(Boolean) ? o : null;
  }
  /* ghi bậc mới vào S.la; trả về danh sách ấn vừa lên bậc [{an, tu, den}] và Đại Ấn {tu, den} */
  function capNhat(kid, S, v) {
    if (THU) return null; var A = set(kid), la = S.la || {}, L0 = cap(bac(kid, la)), B = bac(kid, la, v), doi = false;
    A.forEach(function (x, i) { B[i].forEach(function (t, j) { var o = la[x.h] || (la[x.h] = {}); if (t > (+o['la' + j] || 0)) { o['la' + j] = t; doi = true; } }); });
    if (!doi) return null; S.la = la; var L1 = cap(B), up = []; A.forEach(function (x, i) { if (L1[i] > L0[i]) up.push({ an: x, tu: L0[i], den: L1[i] }); });
    return { up: up, dai: dai(L1) > dai(L0) ? { tu: dai(L0), den: dai(L1) } : null };
  }
  /* 🍀 May Mắn khi mở rương: món quay ra lên một bậc hiếm (tỉ lệ = May Mắn của Đại Ấn). Quay theo mã rương nên mở ở máy nào cũng ra như nhau. */
  function ruong(kid, la, id, seed) { var b = bonus(kid, la), p = String(id).split('_'); if (!b || !b.mm || !(+p[2] < 4) || !window.RUONG) return id; return RUONG.hash(seed + 'mm') * 100 < b.mm ? p[0] + '_' + p[1] + '_' + (+p[2] + 1) : id; }

  /* ---------- hình và bảng ---------- */
  function pic(h, l) { return 'img/an/' + h + Math.max(1, l) + '.webp'; }
  function gem(l) { return '<i class="la-g" style="--c:' + (l ? TC[l - 1] : '#54478a') + '"></i>'; }
  function so2(s, n) { return ST[s].toLowerCase() + ' +' + n + '%' + (s === 's' ? ', né +' + NE[PS.indexOf(n)] + '%' : ''); }
  function tk2(a, j) { return a.k ? TK[a.k].e + ' ' + TK[a.k].n + ' ' + TK[a.k].v[j] + '%' : ''; }
  function so3(a, j) { return so2(a.s, a.v[j]) + (a.k ? ', ' + tk2(a, j) : ''); }
  var CSS = '.la{background:radial-gradient(110% 120% at 50% 35%,#4B2AA0,#1D0F45 75%);border-radius:22px;color:#fff;padding:14px;margin:14px 0;display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:8px 26px;align-items:center}' +
    '.la-h{grid-column:1/-1;display:flex;align-items:baseline;justify-content:space-between;gap:8px;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif}.la-h small{font:800 15px Nunito,sans-serif;color:#FFD56B}' +
    '.la-fl{position:relative;width:100%;max-width:430px;margin:4px auto 0;aspect-ratio:1/.99}.la-fl svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}' +
    '.la-x{position:absolute;width:33.333%;transform:translate(-50%,-50%);aspect-ratio:.866;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
    '.la-x img{position:absolute;left:50%;top:50%;width:140%;max-width:none;transform:translate(-50%,-50%);height:auto;pointer-events:none}.la-x.off img,.la-tp .off{filter:grayscale(1) brightness(.62) contrast(.9);opacity:.75}.la-x:focus-visible{outline:3px solid #fff;border-radius:20px}' +
    '.la-x.near::before{content:"";position:absolute;inset:4% 2%;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:#FFD56B;opacity:.6;animation:laP 1.6s ease-in-out infinite}@keyframes laP{50%{opacity:.12}}' +
    '.la-n{position:absolute;width:33.333%;aspect-ratio:.866;transform:translate(-50%,-50%);pointer-events:none;color:#fff}.la-n b{position:absolute;left:50%;bottom:3%;transform:translateX(-50%);line-height:1.1;white-space:nowrap;background:#150A35e6;border-radius:10px;padding:3px 8px 4px;font-weight:800;font-size:clamp(12px,3.4vw,15px)}' +
    '.la-gm{position:absolute;left:50%;bottom:20%;transform:translateX(-50%);display:flex;gap:3px}.la-g{width:15px;height:17px;display:block;clip-path:polygon(50% 0,100% 30%,82% 100%,18% 100%,0 30%);background:var(--c)}.la-gm .la-g{filter:drop-shadow(0 0 1px #000)}' +
    '.la-sd{display:grid;gap:10px;align-content:center}.la-b{border:0;border-radius:16px;background:#ffffff1c;color:#fff;font:700 16px/1.35 Nunito,sans-serif;text-align:left;padding:10px 14px;min-height:52px;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;gap:10px;width:100%}.la-b b{color:#FFD56B}.la-b span{flex:1;min-width:0}.la-b::after{content:"›";font-size:26px;line-height:1}.la-b small{display:block;font:700 14px/1.3 Nunito,sans-serif;color:#D9CFF7}' +
    '.la-lg{font:700 14px/1.35 Nunito,sans-serif;color:#D9CFF7;margin:0;padding:0 4px}@media(max-width:760px){.la{grid-template-columns:minmax(0,1fr);padding:12px 8px 10px}.la-h{padding:0 6px}.la-fl{max-width:360px}.la-g{width:13px;height:15px}.la-b.two{display:none}}' +
    '.la-sh{position:fixed;inset:0;z-index:9400;background:#140a33b3;display:grid;place-items:center;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom));font-family:Nunito,system-ui,sans-serif}.la-sh>div{position:relative;background:#fff;color:#1E1B3A;border-radius:26px;width:100%;max-width:640px;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto;-webkit-overflow-scrolling:touch}' +
    '.la-c{position:absolute;right:12px;top:12px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 6px #0004;font:900 20px Nunito,sans-serif;color:#1E1B3A;cursor:pointer;touch-action:manipulation;z-index:2}.la-c.say{top:66px}' +
    '.la-tp{background:radial-gradient(120% 130% at 20% 20%,#5A33BB,#1D0F45);color:#fff;padding:14px 16px;display:grid;grid-template-columns:minmax(0,132px) minmax(0,1fr);gap:14px;align-items:center}.la-tp img{width:100%;display:block}.la-tp h3{font:800 26px/1.1 "Baloo 2",Nunito,sans-serif;margin:0 48px 0 0;color:#fff}.la-tp p{margin:3px 48px 0 0;font:700 15px/1.35 Nunito,sans-serif;color:#E2D9FB}.la-tp .k{color:#FFD56B;font:800 18px/1.25 "Baloo 2",Nunito,sans-serif;margin-top:8px}' +
    '.la-bd{padding:14px 16px 16px}.la-r{display:grid;grid-template-columns:38px minmax(0,1fr);gap:4px 12px;padding:11px 12px;border-radius:18px;background:#F5F2FD;margin-top:10px;font:700 16px/1.35 Nunito,sans-serif}.la-r:first-child{margin-top:0}.la-r .la-g{width:34px;height:38px;grid-row:1/4}.la-r h4{margin:0;font:800 14px/1.2 Nunito,sans-serif;color:#5B5478}.la-r h4 em{font-style:normal;color:#15803D;font-weight:900}.la-r .d{font:800 18px/1.25 "Baloo 2",Nunito,sans-serif}.la-r small{font:700 14px/1.35 Nunito,sans-serif;color:#5B5478;display:block}.la-r.go1{background:#FFF3CF;box-shadow:0 0 0 2px #F59E0B}.la-r.ok{background:#EDFBF1}' +
    '.la-br{height:11px;border-radius:6px;background:#E0DAF3;overflow:hidden;margin:6px 0 3px}.la-br i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#F59E0B,#FFC93D)}.la-ct{display:flex;justify-content:space-between;font-weight:800;font-size:13px;color:#5B5478}' +
    '.la-go{display:block;width:100%;min-height:54px;margin-top:12px;border:0;border-radius:18px;background:#16A34A;box-shadow:0 4px 0 #116B34;color:#fff;font:900 18px Nunito,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '.la-sh details{margin-top:14px}.la-sh summary{cursor:pointer;font:800 17px/1.3 "Baloo 2",Nunito,sans-serif;min-height:44px;display:flex;align-items:center;color:#5B21B6}.la-sh summary::before{content:"▸";margin-right:8px}.la-sh details[open] summary::before{content:"▾"}' +
    '.la-ev{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;text-align:center;font:800 12px/1.2 Nunito,sans-serif;margin-top:4px}.la-ev img{width:100%;display:block}.la-ev .now{background:#FFF3CF;border-radius:12px}.la-ev span{display:block;padding:2px 0 6px}@media(max-width:480px){.la-ev{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '.la-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;font:800 14px/1.25 Nunito,sans-serif}.la-six div{background:#F5F2FD;border-radius:14px;padding:8px 4px}.la-six .y{background:#EDFBF1}.la-six small{display:block;color:#5B5478;font-weight:700}' +
    '.la-tb{overflow:auto;margin-top:6px}.la-tb table{border-collapse:collapse;width:100%;font:700 14px/1.3 Nunito,sans-serif}.la-tb td,.la-tb th{padding:7px 6px;border-bottom:1px solid #E5DFF5;text-align:left;vertical-align:top}' +
    '.la-mm{margin:12px 0 0;padding:11px 14px;border-radius:18px;background:#EDFBF1;font:700 16px/1.45 Nunito,sans-serif}.la-mm b{color:#15803D}' +
    '.la-mm.tk{margin:0 0 12px;background:#FFF6DC}.la-mm.tk b{color:#B45309}.la-x.tk{z-index:1}.la-n{z-index:2}.la-x.tk::after{content:"";position:absolute;inset:3% 1%;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%,50% 0,50% 5%,5% 27.5%,5% 72.5%,50% 95%,95% 72.5%,95% 27.5%,50% 5%);background:linear-gradient(160deg,#FFF3B0,#FFC93D 45%,#FF8A3D);pointer-events:none}' +
    '.la-up{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px;margin:8px 0}.la-up div{width:112px;font:800 15px/1.25 Nunito,sans-serif}.la-up img{width:100%;display:block}.la-up.big div{width:190px}' +
    '.la-thu{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;font:700 14px Nunito,sans-serif;color:#D9CFF7}.la-thu button{font:800 14px Nunito,sans-serif;min-height:44px;padding:4px 10px;border-radius:12px;border:1px solid #ffffff55;background:none;color:#fff;cursor:pointer}.la-thu .on{background:#FFD56B;color:#1D0F45}' +
    '@media(prefers-reduced-motion:reduce){.la-x.near::before{animation:none}}';
  function css() { if (document.getElementById('laCss')) return; var s = document.createElement('style'); s.id = 'laCss'; s.textContent = CSS; document.head.appendChild(s); }
  /* bông hoa bảy ô: giữa là Đại Ấn, sáu ấn quanh */
  var W = 33.333, H = W * 1.1547, X = [50 - W / 2, 50 + W / 2, 50 + W, 50 + W / 2, 50 - W / 2, 50 - W], Y0 = [-.75, -.75, 0, .75, .75, 0], ASP = .99, ORD = [0, 1, 2, 5, 4, 3], Q6 = [0, 1, 2, 3, 4, 5];
  function py(y) { return 50 + y * H / ASP; }
  function hex(cx, cy, r) { return Q6.map(function (a) { var t = Math.PI / 3 * a - Math.PI / 2; return (cx + r * Math.cos(t)).toFixed(2) + ',' + (cy + r * Math.sin(t)).toFixed(2); }).join(' '); }
  /* env: {kid, la, v (giaTri), lon: người lớn, open(app), say(text), redraw()} */
  function xem(env) { var A = set(env.kid), B = bac(env.kid, env.la, env.v), L = cap(B);
    var z = { A: A, B: B, L: L, D: dai(L) };
    z.val = function (i, j) { return THU ? A[i].g[j].m[THU - 1] : ((env.v || {})[A[i].h] || [0, 0, 0])[j]; };
    z.thieu = function (i) { return L[i] > 5 ? [] : [0, 1, 2].filter(function (j) { return B[i][j] <= L[i]; }); };
    z.pct = function (i, j) { return Math.min(100, 100 * z.val(i, j) / A[i].g[j].m[Math.min(5, L[i])]); };
    z.uu = function (i) { return z.thieu(i).sort(function (a, b) { return z.pct(i, b) - z.pct(i, a); })[0]; };
    z.cau = function (i, j) { var g1 = A[i].g[j]; return g1.viec.replace('@', so(Math.max(1, g1.m[L[i]] - z.val(i, j)))); };
    z.gan = Q6.filter(function (i) { return L[i] < 6; }).sort(function (a, b) { return z.thieu(a).length - z.thieu(b).length || z.pct(b, z.uu(b)) - z.pct(a, z.uu(a)); });
    return z; }
  function hoa(z) {
    var s = ''; X.map(function (x, q) { return [x, ASP * 50 + Y0[q] * H]; }).concat([[50, ASP * 50]]).forEach(function (p) { s += '<polygon points="' + hex(p[0], p[1], H / 2) + '" fill="#2B1766" stroke="#C99A3C" stroke-width=".7"/>'; });
    var h = '<div class="la-fl"><svg viewBox="0 0 100 ' + ASP * 100 + '" aria-hidden="true">' + s + '</svg>';
    Q6.forEach(function (q) { var i = ORD[q], l = z.L[i]; h += '<button class="la-x' + (l ? '' : ' off') + (z.A[i].k ? ' tk' : '') + (l < 6 && z.thieu(i).length === 1 ? ' near' : '') + '" style="left:' + X[q] + '%;top:' + py(Y0[q]) + '%" data-an="' + i + '" aria-label="Ấn ' + z.A[i].n + ', ' + (l ? 'bậc ' + T[l - 1] : 'chưa sáng') + '"><img src="' + pic(z.A[i].h, l) + '" alt=""></button>'; });
    h += '<button class="la-x' + (z.D ? '' : ' off') + '" style="left:50%;top:50%" data-dai="1" aria-label="Đại Ấn"><img src="' + pic('dai', z.D) + '" alt=""></button>';
    Q6.forEach(function (q) { var i = ORD[q]; h += '<div class="la-n" style="left:' + X[q] + '%;top:' + py(Y0[q]) + '%"><span class="la-gm">' + z.B[i].map(gem).join('') + '</span><b>' + (z.A[i].k ? TK[z.A[i].k].e + ' ' : '') + z.A[i].n + '</b></div>'; });
    return h + '<div class="la-n" style="left:50%;top:50%"><b>' + (z.D ? DA[z.D - 1].split(' ').slice(-2).join(' ') : 'Đại Ấn') + '</b></div></div>';
  }
  /* thẻ Linh Ấn trong Túi đồ */
  function the(env, box) {
    css(); var z = xem(env), n = z.L.filter(Boolean).length;
    var row = function (i, two) { var t = z.thieu(i).length; return '<button class="la-b' + (two ? ' two' : '') + '" data-an="' + i + '"><span><b>' + z.cau(i, z.uu(i)) + '</b><small>Ấn ' + z.A[i].n + (t === 1 ? ' chỉ còn thiếu viên này là lên ' : ' còn thiếu ' + t + ' viên ngọc để lên ') + T[z.L[i]] + '</small></span></button>'; };
    box.innerHTML = '<div class="la"><div class="la-h"><span>Linh Ấn</span><small>' + n + '/6 ấn đã sáng</small></div>' + hoa(z) + '<div class="la-sd">' + (z.gan.length ? row(z.gan[0]) : '') + (z.gan.length > 1 ? row(z.gan[1], 1) : '') +
      '<button class="la-b" data-dai="1"><span>' + (z.D ? '<b>Đại Ấn ' + DA[z.D - 1] + '</b><small>+' + z.D + '% máu, công, thủ, tốc · 🍀 May Mắn ' + MM[z.D - 1] + '%</small>' : '<b>Đại Ấn đang ngủ</b><small>Cả 6 ấn cùng lên Đồng thì Đại Ấn thức dậy, có thêm 🍀 May Mắn</small>') + '</span></button>' +
      '<p class="la-lg">Mỗi ấn có 3 viên ngọc: Học rộng, Hiểu sâu, Nhớ lâu. Đủ 3 viên cùng bậc thì ấn lên bậc. Hai ấn 👁️ 📖 khó hơn nên có tuyệt kỹ riêng.</p></div>' +
      (THUB ? '<div class="la-thu"><span>Chỉ có ở bản thử, xem trước:</span>' + ['Số liệu thật'].concat(T).map(function (x, i) { return '<button data-thu="' + i + '" class="' + (THU === i ? 'on' : '') + '">' + x + '</button>'; }).join('') + '</div>' : '') + '</div>';
    box.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.dataset.thu != null) { THU = +b.dataset.thu; env.redraw(); return; } if (b.dataset.dai) bangDai(env); else if (b.dataset.an) bang(env, +b.dataset.an); };
  }
  function mo(html, env, loi, app) {
    var w = document.createElement('div'); w.className = 'la-sh'; w.innerHTML = '<div role="dialog" aria-modal="true"><button class="la-c" data-x="1" aria-label="Đóng">✕</button>' + (env.say ? '<button class="la-c say" data-say="1" aria-label="Nghe">🔊</button>' : '') + html + '</div>';
    document.body.appendChild(w); var dong = function () { document.removeEventListener('keydown', phim); w.remove(); }, phim = function (e) { if (e.key === 'Escape') dong(); };
    document.addEventListener('keydown', phim);
    w.onclick = function (ev) { if (ev.target === w) return dong(); var b = ev.target.closest('button'); if (!b) return; if (b.dataset.x) dong(); else if (b.dataset.say) env.say(loi); else if (b.dataset.go) { dong(); env.open(app); } };
    if (env.tuDoc && env.say) env.say(loi);
  }
  /* bảng một ấn: ba viên ngọc cần gì */
  function bang(env, i) {
    var z = xem(env), a = z.A[i], l = z.L[i], u = l < 6 ? z.uu(i) : -1, t = z.thieu(i);
    var row = function (j) { var b = z.B[i][j], ok = b > l || l > 5, g1 = a.g[j], n = g1.m[Math.min(5, l)], v = z.val(i, j);
      return '<div class="la-r ' + (ok ? 'ok' : j === u ? 'go1' : '') + '">' + gem(b) + '<h4>' + G3[j] + (ok ? ' · <em>✓ đã xong cho bậc này</em>' : '') + '</h4><div class="d">' + (ok ? so(v) + ' ' + g1.dv : z.cau(i, j)) + '</div><div>' + (ok ? '' : '<div class="la-br"><i style="width:' + Math.max(2, z.pct(i, j)) + '%"></i></div><div class="la-ct"><span>Đang có ' + so(v) + '</span><span>Cần ' + so(n) + '</span></div><small>' + g1.cach + '</small>') + '</div></div>'; };
    var k = l > 5 ? 'Đã lên bậc cao nhất!' : 'Thắp thêm ' + t.length + ' viên ngọc là ' + (l ? 'lên ' : 'sáng lên ') + T[l] + ', ' + so3(a, l);
    mo('<div class="la-tp"><img class="' + (l ? '' : 'off') + '" src="' + pic(a.h, l) + '" alt=""><div><h3>Ấn ' + a.n + '</h3><p>' + a.m + (l ? ' · Bậc ' + T[l - 1] + ', ' + so3(a, l - 1) : ' · Chưa sáng') + '</p><p class="k">' + k + '</p></div></div><div class="la-bd">' + (a.k ? '<div class="la-mm tk">' + TK[a.k].e + ' <b>Tuyệt kỹ ' + TK[a.k].n + '</b>, chỉ ấn này mới có. ' + TK[a.k].t + '</div>' : '') + [0, 1, 2].map(row).join('') + '<button class="la-go" data-go="1">' + a.go + '</button>' +
      '<details><summary>Xem đường lên Thần thoại</summary><div class="la-ev">' + T.map(function (x, j) { return '<div class="' + (j === l ? 'now' : '') + '"><img src="' + pic(a.h, j + 1) + '" alt="" loading="lazy"><span>' + x + '<br>' + so2(a.s, a.v[j]).replace(/^./, function (z) { return z.toUpperCase(); }) + (a.k ? '<br>' + TK[a.k].e + ' ' + TK[a.k].v[j] + '%' : '') + '</span></div>'; }).join('') + '</div><div class="la-tb"><table><tr><th></th>' + G3.map(function (x, q) { return '<th>' + x + '<br><small>' + a.g[q].dv + '</small></th>'; }).join('') + '</tr>' +
      T.map(function (x, j) { return '<tr><td><b>' + x + '</b></td>' + [0, 1, 2].map(function (q) { return '<td>' + so(a.g[q].m[j]) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table></div></details></div>', env,
      'Ấn ' + a.n + '. ' + k.replace(/%/g, ' phần trăm').replace(/👁️|📖/g, '') + '. ' + (a.k ? 'Tuyệt kỹ ' + TK[a.k].n + '. ' + TK[a.k].t + ' ' : '') + t.map(function (j) { return z.cau(i, j); }).join('. ') + '.', a.app);
  }
  function mmTxt(p) { return '🍀 <b>May Mắn ' + p + '%</b>, chỉ Đại Ấn mới có:<br>· Khi đấu: đòn đánh có thể mạnh gấp rưỡi, đòn bị đánh có thể chỉ mất nửa máu.<br>· Khi mở rương: món đồ có thể lên một bậc hiếm.'; }
  function bangDai(env) {
    var z = xem(env), d = z.D, k = d > 5 ? 'Đã lên bậc cao nhất!' : 'Khi cả 6 ấn từ ' + T[d] + ', Đại Ấn thành ' + DA[d] + ': +' + (d + 1) + '% máu, công, thủ, tốc, May Mắn ' + MM[d] + '%';
    mo('<div class="la-tp"><img class="' + (d ? '' : 'off') + '" src="' + pic('dai', d) + '" alt=""><div><h3>Đại Ấn</h3><p>' + (d ? 'Bậc ' + T[d - 1] + ': ' + DA[d - 1] : 'Đang ngủ') + '</p><p class="k">' + k + '</p></div></div><div class="la-bd"><div class="la-six">' +
      z.A.map(function (a, i) { var y = z.L[i] > d || d > 5; return '<div class="' + (y ? 'y' : '') + '">' + (y ? '✓ ' : '') + 'Ấn ' + a.n + '<small>' + (z.L[i] ? T[z.L[i] - 1] : 'Chưa sáng') + '</small></div>'; }).join('') + '</div><div class="la-mm">' + mmTxt(MM[Math.max(0, d - 1)]) + '</div>' +
      '<details open><summary>Sáu bậc Đại Ấn</summary><div class="la-ev">' + T.map(function (x, j) { return '<div class="' + (j === d ? 'now' : '') + '"><img src="' + pic('dai', j + 1) + '" alt="" loading="lazy"><span>' + DA[j] + '<br>+' + (j + 1) + '% · 🍀 ' + MM[j] + '%</span></div>'; }).join('') + '</div></details></div>', env,
      'Đại Ấn. ' + (d ? DA[d - 1] + '. ' : 'Đại Ấn đang ngủ. ') + k.replace(/%/g, ' phần trăm') + '.');
  }
  /* nội dung cửa sổ mừng ấn lên bậc */
  function mung(r) { css(); return '<div class="la-up' + (r.up.length === 1 && !r.dai ? ' big' : '') + '">' + r.up.map(function (x) { return '<div><img src="' + pic(x.an.h, x.den) + '" alt="">Ấn ' + x.an.n + '<br><span style="color:#B45309">' + T[x.den - 1] + ' · ' + so3(x.an, x.den - 1) + '</span></div>'; }).join('') + '</div>' +
    (r.dai ? '<div class="la-up big"><div><img src="' + pic('dai', r.dai.den) + '" alt=""><b>Đại Ấn ' + DA[r.dai.den - 1] + '</b><br><span style="color:#15803D">🍀 May Mắn ' + MM[r.dai.den - 1] + '%</span></div></div>' : ''); }
  var THUB = 0, THU = 0;   /* bản thử: THUB = 1 (dung-ban-thu.py đổi) thì có hàng nút xem trước từng bậc; trang thật luôn 0 */
  window.LINHAN = { SACH: SACH,  set: set, giaTri: giaTri, taiKho: taiKho, capNhat: capNhat, bonus: bonus, ruong: ruong, the: the, mung: mung, bac: bac, cap: cap, dai: dai, tinh: tinh, T: T, DA: DA, MM: MM };
})();
