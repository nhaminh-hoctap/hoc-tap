/* 🔯 LINH ẤN (anh chốt 26/12/2026): ấn học tập cộng chỉ số cho thú, tồn tại riêng ngoài 4 món đồ. Dùng trong nuoithu.html (Túi đồ, chỉ số) và ruong.js (May Mắn khi mở rương).
   - Mỗi người có 6 ấn, mỗi ấn gắn một chương trình học và một chỉ số. Mỗi ấn MỘT thanh 0–100 điểm (26/12/2026, thay cách "ba viên ngọc cùng bậc"): ba việc Học rộng, Hiểu sâu, Nhớ lâu cùng cộng vào,
     mỗi việc tối đa một phần ba, tính theo mục tiêu cả năm. Ấn Trống Đồng (Lịch sử) chia 20 / 20 / 60, 60 điểm là ôn đều mỗi tuần (anh chốt 29/12/2026). Riêng ấn Cú Thần (Tủ sách) tính thẳng số chữ đã đọc đạt, mốc theo từng lớp ở CHU.
   - 6 bậc = 6, 15, 30, 50, 75, 100 điểm; mục tiêu năm = 240 ngày học đủ, tỉ lệ như nhau cho mọi lứa tuổi. Không xu, không sao, không tụt bậc.
   - Đại Ấn = ấn thấp nhất trong 6 ấn: +1…+6% máu, công, thủ, tốc và chỉ số MAY MẮN 10/13/16/19/22/25% (đòn đánh gấp rưỡi, đòn bị đánh chỉ mất nửa máu, rương lên một bậc hiếm).
   - Số liệu lấy từ tiến độ các môn: bản trên máy và bản trên kho, viên nào bản nào cao hơn thì lấy. Bậc đã đạt lưu trong bản thú: S.la = {<ấn>: {ba: bậc}} (nuoithu.html gộp bằng số lớn hơn). */
(function () {
  'use strict';
  if (window.LINHAN) return;
  var T = ['Đồng', 'Bạc', 'Vàng', 'Kim cương', 'Huyền thoại', 'Thần thoại'], TC = ['#D98B4A', '#C3CEDF', '#FFC53D', '#5FD4F4', '#B06BFF', '#FF7A6B'];
  var MD = [6, 15, 30, 50, 75, 100], PA = [2, 3, 5, 7, 9, 12], PH = [3, 5, 7, 9, 12, 16], PD = [5, 8, 12, 17, 23, 30], PS = [3, 5, 7, 10, 14, 18], NE = [1, 2, 3, 4, 5, 6], C = [4, 7, 11, 16, 22, 30], U = [8, 14, 22, 32, 45, 60], MM = [10, 13, 16, 19, 22, 25];
  var DA = ['Cử Nhân', 'Thám Hoa', 'Bảng Nhãn', 'Trạng Nguyên', 'Lưỡng Quốc Trạng Nguyên', 'Văn Khúc Tinh Quân'], G3 = ['Học rộng', 'Hiểu sâu', 'Nhớ lâu'];
  var ST = { s: 'Tốc', a: 'Công', h: 'Máu', c: 'Bạo kích', d: 'Thủ', u: 'Tuyệt chiêu' };
  /* số bài của từng lớp: [Toán, Tiếng Việt / Ngữ văn, bài có Kiểm tra bài của TV / Văn, chuyên đề Toán nâng cao] */
  var LOP = { lop1: [41, 35, 31, 10], lop2: [75, 35, 31, 13], lop3: [81, 35, 31, 16], lop5: [75, 35, 31, 16], lop6: [43, 29, 29, 14], lop7: [43, 28, 28, 16] };
  /* số phần của từng quyển trong Tủ sách (thêm sách thì thêm vào đây) */
  var SACH = { ad: 10, ae: 44, an: 15, ans: 84, atd: 196, bcl: 41, bt1: 15, cho1: 12, ck: 32, cuo: 184, cv1: 15, dao: 132, dd: 14, dgv: 9, dh: 10, dve: 12, dvl: 16, gl: 3, gr: 10, gri: 69, hp: 50, ht: 9, hvd: 8, kgd: 372, kh: 16, klg: 12, klx: 24, kv: 149, lc: 31, lh1: 12, mua1: 12, ncu: 14, nd: 117, ng: 16, ngh: 10, nhg: 10, nld: 15, nv1: 15, ohe: 23, oz: 124, pin: 149, pino: 10, pm: 10, po: 79, pp: 170, pt: 67, qs: 8, que1: 15, rbs: 7, rgx: 38, sh: 9, shm: 79, snu: 28, st: 15, ta: 10, tcd: 12, tg: 64, tho: 13, tin: 8, tk1: 15, tlcc: 11, tme: 22, tn1: 15, tng: 8, tnh: 17, tnv: 12, tom: 7, tt: 11, tx1: 15, vi: 15, vn: 12, voi: 71, vqt: 7, vtr: 9, xco: 10 };
  /* Ấn Cú Thần: số chữ đọc đạt cho sáu bậc của từng lớp; TB là số chữ trung bình một phần, dùng khi bản lưu cũ không ghi số chữ */
  var CHU = { lop1: [1500, 3600, 7200, 12000, 18000, 24000], lop2: [6000, 15000, 30000, 50000, 75000, 100000], lop3: [7000, 18000, 36000, 60000, 90000, 120000], lop5: [11000, 27000, 54000, 90000, 135000, 180000], lop6: [12000, 30000, 60000, 100000, 150000, 200000] }, TB = { lop1: 109, lop2: 299, lop3: 299 };
  CHU.lop7 = CHU.lop6;
  function so(n) { return (+n || 0).toLocaleString('vi'); }
  /* một việc của ấn: cách làm, mục tiêu cả năm, tên đơn vị */
  function g(cach, Y, dv) { return { cach: cach, Y: Y, dv: dv }; }
  /* việc có tên và số điểm riêng (ấn Trống Đồng) */
  function gd(n, w, cach, Y, dv) { return { n: n, w: w, cach: cach, Y: Y, dv: dv }; }

  /* ---------- 6 ấn của từng nhóm ---------- */
  /* tuyệt kỹ riêng của hai ấn học khó (anh chốt 26/12/2026), bộ nào cũng có đủ hai: học khó thì thú có chiêu mà ấn khác không có */
  var TK = { dy: { n: 'Nhìn Thấu', e: '👁️', v: [1, 3, 5, 7, 9, 12], t: 'Đòn đánh có thể trúng điểm yếu, bỏ qua hết sức thủ của đối thủ.' },
    dc: { n: 'Đọc Chiêu', e: '📖', v: [4, 8, 12, 18, 24, 30], t: 'Đối thủ tung tuyệt chiêu, thú có thể tự đỡ hoàn hảo mà không cần bấm Thủ thế. Gặp đòn mạnh của boss cũng vậy.' } };
  function lichSu() { return { h: 'su', n: 'Trống Đồng', m: 'Lịch sử Việt Nam', s: 'u', v: U, app: 'lichsu', go: '🏯 Đi học Lịch sử', g: [
    gd('Học rộng', 20, 'Học hết các bài rồi làm bài thử thách của giai đoạn.', 16, 'giai đoạn huy chương Vàng'),
    gd('Hiểu sâu', 20, 'Có bốn Đại khảo chặng, rồi Đại khảo 4.000 năm. Đúng từ 8 phần 10 là đạt.', 5, 'Đại khảo đã đạt'),
    gd('Ôn đều mỗi tuần', 60, 'Ở thẻ 🔁 Ôn mỗi tuần, đầu màn Lịch sử. Mỗi tuần ôn đạt 2 bài cũ, mỗi bài 5 câu, đúng 4 câu là đạt. Mỗi tuần chỉ tính một lần, tuần nào ôn tuần đó nhé.', 40, 'tuần đã ôn đủ')] }; }
  /* Nhớ lâu của Toán, TV / Văn, Toán nâng cao (anh đồng ý 27/12/2026): tự có khi học bình thường, không thêm bài. Mỗi bài cũ còn nhớ sau 30 ngày (Khởi động, hoặc Bài hôm nay của Toán nâng cao) tính 1,
     mỗi đề chặng đạt cũng tính 1. Mục tiêu 9 phần 10 số bài: chỉ cần học và Khởi động đều cả năm là đủ. */
  function lopG(mon, n, k) { return [
    g('Làm tốt là đúng từ 9 câu trong 10 câu.', n, 'bài ' + mon + ' làm tốt'),
    g('Qua Mức 2, Mức 3 rồi đạt Kiểm tra bài là thuộc.', Math.round(k * .9), 'bài ' + mon + ' đã thuộc'),
    g('Không cần làm thêm bài. 5 câu Khởi động sẽ tự hỏi lại bài đã thuộc hơn một tháng, trả lời đúng hai lần liền là còn nhớ. Đạt đề chặng cũng được cộng.', Math.round(k * .9), 'lần nhớ bài cũ')]; }
  function boBe(k) {
    var L = LOP[k.app] || LOP.lop2, c2 = k.app === 'lop6' || k.app === 'lop7', tv = c2 ? 'Ngữ văn' : 'Tiếng Việt';
    return [
      { h: 'en', n: 'Cánh Gió', m: 'Tiếng Anh', s: 's', v: PS, app: 'tuvung', go: '📘 Đi học tiếng Anh', g: [
        g('Từ ôn đúng 3 lần, ở 3 ngày khác nhau, là thuộc chắc.', 1200, 'từ thuộc chắc'),
        c2 ? g('Vào Luyện nghe, chọn Khó, đúng từ 9 câu trong 10 câu.', 80, 'bài nghe Khó làm tốt') : g('Vào Luyện nghe, đúng từ 9 câu trong 10 câu.', 120, 'bài nghe làm tốt'),
        g('Làm Ôn tập mỗi ngày, từ cũ sẽ tự quay lại hỏi con.', 600, 'từ còn nhớ lâu')] },
      { h: 'toan', n: 'Thần Toán', m: 'Toán trên lớp', s: 'a', v: PA, app: k.app, go: '🔢 Đi học Toán', g: lopG('Toán', L[0], L[0]) },
      { h: 'tv', n: 'Hoa Sen', m: tv, s: 'h', v: PH, app: k.app, go: '📖 Đi học ' + tv, g: lopG(tv, L[1], L[2]) },
      { h: 'tnc', n: 'Trí Tuệ', m: 'Toán nâng cao', k: 'dy', s: 'c', v: C, app: 'toannc', go: '🧠 Vào Toán nâng cao', g: [
        g('Đạt Kiểm tra chuyên đề, đúng từ 8 câu trong 10 câu.', L[3], 'chuyên đề đã thuộc'),
        g('Mức 🏆 Học sinh giỏi là mức khó nhất của mỗi chuyên đề.', L[3], 'chuyên đề qua mức Học sinh giỏi'),
        g('Không cần làm thêm bài. Chuyên đề đã thuộc hơn một tháng sẽ tự quay lại ở Bài hôm nay, đúng từ 8 câu trong 10 câu là còn nhớ. Đạt đề chặng cũng được cộng.', Math.round(L[3] * .9), 'lần nhớ bài cũ')] },
      { h: 'sach', n: 'Cú Thần', m: 'Tủ sách', k: 'dc', s: 'd', v: PD, app: 'tusach', go: '📚 Mở Tủ sách', g: [
        { cach: 'Trả lời đúng từ 8 phần 10 là phần đó được tính chữ. Chưa đạt thì đọc lại rồi thử lại.', m: CHU[k.app] || CHU.lop2, dv: 'chữ đã đọc đạt' }] },
      lichSu()];
  }
  function boMamNon() { var NHO = 'Bài đã thuộc sau một tháng sẽ quay lại hỏi con.'; return [
    { h: 'en', n: 'Cánh Gió', m: 'Tiếng Anh của bé', s: 's', v: PS, app: 'mamnon', go: '🐶 Vào trạm Tiếng Anh', g: [
      g('Từ nào con chọn đúng ở 3 ngày là thuộc.', 1000, 'từ đã thuộc'),
      g('Nghe kĩ rồi mới chạm nhé.', 120, 'ngày nghe đúng tất cả'),
      g(NHO, 500, 'từ còn nhớ sau một tháng')] },
    { h: 'xh', n: 'Xếp Hình', m: 'Số và hình', s: 'a', v: PA, app: 'mamnon', go: '🔢 Vào trạm Số', g: [
      g('Trả lời đúng ngay 3 lần là thuộc.', 30, 'số và hình đã thuộc'),
      g('Đếm chậm thôi, đúng là được.', 120, 'ngày làm đúng tất cả'),
      g(NHO, 30, 'số và hình còn nhớ sau một tháng')] },
    { h: 'cv', n: 'Cầu Vồng', m: 'Chữ cái', s: 'h', v: PH, app: 'mamnon', go: '🔤 Vào trạm Chữ cái', g: [
      g('Trả lời đúng ngay 3 lần là thuộc.', 29, 'chữ cái đã thuộc'),
      g('Nhìn kĩ mặt chữ rồi chạm nhé.', 120, 'ngày làm đúng tất cả'),
      g(NHO, 29, 'chữ còn nhớ sau một tháng')] },
    { h: 'hd', n: 'Hướng Dương', m: 'Khéo tay, tinh mắt', k: 'dy', s: 'c', v: C, app: 'mamnon', go: '✏️ Vào Khéo tay, tinh mắt', g: [
      g('Mỗi bài học hai buổi là xong.', 120, 'bài tô chữ và tinh mắt đã xong'),
      g('Tự viết được chữ, tìm đúng ngay lần đầu.', 110, 'bài làm thật khéo'),
      g(NHO, 90, 'bài còn nhớ sau một tháng')] },
    { h: 'kp', n: 'Khám Phá', m: 'Khám phá thế giới', s: 'd', v: PD, app: 'mamnon', go: '🌏 Vào trạm Khám phá', g: [
      g('Mỗi ngày một bài kể ngắn.', 200, 'bài đã nghe'),
      g('Nghe hết bài rồi mới chạm nhé.', 100, 'bài đúng tất cả'),
      g(NHO, 60, 'bài còn nhớ sau một tháng')] },
    { h: 'ct', n: 'Cổ Tích', m: 'Truyện cổ tích', k: 'dc', s: 'u', v: U, app: 'truyen', go: '📚 Nghe truyện cổ tích', g: [
      g('Nghe hết truyện, đúng từ 4 câu trong 5 câu.', 90, 'truyện đã nghe'),
      g('Nhớ xem ai làm gì trong truyện nhé.', 50, 'truyện đúng cả 5 câu'),
      g(NHO, 40, 'truyện còn nhớ sau một tháng')] }]; }
  function boLon() {
    var th = function (k) { return g('Thẻ 📅 Kiểm tra cuối tháng, mở từ ngày 26 đến mùng 5 tháng sau. Phần ' + k + ' đúng từ 80% là đạt.', 10, 'tháng phần ' + k + ' đạt 80%'); };
    return [
      { h: 'en', n: 'Cánh Gió', m: 'Từ vựng', k: 'dy', s: 's', v: PS, app: 'tuvung', go: '📘 Học từ vựng', g: [
        g('Ôn đúng 3 lần cách ngày, có một lần tự gõ đúng.', 2000, 'từ thuộc chắc'),
        g('Vào Học từ sâu, đúng cả bốn dạng, mỗi dạng hai lần.', 1000, 'từ Hiểu sâu'),
        g('Làm Ôn tập mỗi ngày, từ cũ sẽ tự quay lại.', 1000, 'từ còn nhớ lâu')] },
      { h: 'np', n: 'Khóa Vàng', m: 'Ngữ pháp', s: 'a', v: PA, app: 'tuvung', go: '📗 Học ngữ pháp', g: [
        g('Đúng từ 70% là qua.', 108, 'bài ngữ pháp đã qua'),
        g('Làm lại bài cũ để nâng điểm cũng được tính.', 80, 'bài ngữ pháp từ 90%'), th('ngữ pháp')] },
      { h: 'nghe', n: 'Thính Âm', m: 'Nghe hiểu', s: 'h', v: PH, app: 'tuvung', go: '👂 Luyện nghe hiểu', g: [
        g('Đúng từ 70% là qua.', 180, 'bài nghe đã qua'),
        g('Nghe lại bài cũ để nâng điểm cũng được tính.', 110, 'bài nghe từ 90%'), th('nghe')] },
      { h: 'viet', n: 'Thần Bút', m: 'Tập viết', s: 'c', v: C, app: 'tuvung', go: '✍️ Vào phần Viết', g: [
        g('Mỗi buổi ba câu, đúng từ 85% là đạt.', 280, 'câu dịch đạt'),
        g('Viết đủ ý, đúng từ 85% là đạt.', 56, 'email đạt'),
        g('Viết khớp câu mẫu từ 95% trở lên. Câu từng sai quay lại, viết chuẩn cũng được tính.', 150, 'câu viết thật chuẩn')] },
      { h: 'doc', n: 'Nguyệt Thư', m: 'Đọc hiểu', k: 'dc', s: 'd', v: PD, app: 'tuvung', go: '📖 Luyện đọc hiểu', g: [
        g('Đúng từ 70% là qua.', 140, 'bài đọc đã qua'),
        g('Đọc kĩ, tìm câu làm chứng trước khi chọn.', 90, 'bài đọc từ 90%'), th('đọc')] },
      lichSu()];
  }
  var BO = {};
  function kidOf(kid) { return (window.BANK && BANK.kid && BANK.kid(kid)) || {}; }
  function set(kid) { var k = kidOf(kid), id = k.mn ? 'mn' : k.nl ? 'nl' : k.app; return BO[id] || (BO[id] = k.mn ? boMamNon() : k.nl ? boLon() : boBe(k)); }

  /* ---------- đọc số liệu ---------- */
  /* một lần vẽ màn hỏi giá trị ấn gần 20 lần: trong một lượt chạy mỗi mục chỉ dịch một lần, chuỗi đổi thì đọc lại, hết lượt thì bỏ (như storeRO ở tuvung.html) */
  var RO = {}, ROn = 0;
  function lsGet(k) { try { var r = localStorage.getItem(k) || 'null', c = RO[k]; if (c && c.r === r) return c.v; var v = JSON.parse(r); if (!ROn++) Promise.resolve().then(function () { RO = {}; ROn = 0; }); RO[k] = { r: r, v: v }; return v; } catch (e) { return null; } }
  function vals(o) { return Object.keys(o || {}).map(function (k) { return o[k]; }); }
  function dem(o, f) { return vals(o).filter(function (x) { return x != null && f(x); }).length; }
  function khoa(o, rx) { return Object.keys(o || {}).filter(function (k) { return o[k] && rx.test(k); }).length; }
  /* bản trên máy của từng loại dữ liệu */
  function local(kid) { var v = function (k) { return (lsGet(k) || {})[kid]; };
    return { srs: v('vocab_srs_v1'), pl: v('vocab_practice_log_v1'), nl: v('vocab_nl_v1'), tnc: lsGet('tnc-v1-' + kid), sach: lsGet('tusach-v1-' + kid), su: lsGet('lichsu-v1-' + kid), mn: lsGet('mamnon-v1-' + kid) }; }
  /* từ thuộc chắc, từ còn nhớ lâu (qua 5 lần ôn cách xa dần); bé: từ đã biết sẵn lúc kiểm tra đầu vào (k0) không tính; người lớn: phải có lần tự gõ đúng (m) */
  function tuDien(X, nl) { var ok = function (s) { return nl ? s.m : !s.k0 && (s.m || +s.b >= 3); }; return { thuoc: dem(X.srs, ok), nho: dem(X.srs, function (s) { return ok(s) && +s.b >= 5; }) }; }
  /* Ôn Lịch sử đều mỗi tuần (anh chốt 29/12/2026). Luật ở lichsu.html (mục 🔁 Ôn mỗi tuần), đổi thì sửa cả hai nơi: tuần nào ôn đạt từ 2 bài khác nhau thì tính 1 tuần, tuần từ thứ Hai theo giờ Việt Nam.
     Mỗi bài: rl = các lần ôn được tính, rp = lần ôn đạt sau một tháng (huy hiệu; trước 29/12 chưa có rl nên cũng tính vào tuần). */
  var NG = 864e5;
  function tuanSu(t) { return Math.floor(((t + 252e5) / NG + 3) / 7); }
  function lanSu(x) { var r = (x && x.rl) || []; return x && x.rp && (!r.length || x.rp < Math.min.apply(null, r)) ? r.concat(x.rp) : r; }
  function demTuan(D) { var o = {}; vals((D || {}).b).forEach(function (x) { var c = {}; lanSu(x).forEach(function (t) { c[tuanSu(t)] = 1; }); Object.keys(c).forEach(function (w) { o[w] = (o[w] || 0) + 1; }); }); return o; }
  function lichSuV(D) { D = D || {}; return [dem(D.p, function (x) { return +x.tier >= 3; }), dem(D.dk, function (x) { return +x.lvl >= 1; }), dem(demTuan(D), function (n) { return n >= 2; })]; }
  function suOn(D) { return dem((D || {}).b, function (x) { return +x.rp > 0; }); }
  /* bậc đã đạt theo cách tính trước 29/12 (ba việc 16, 5, 37 chia đều): giữ nguyên, không tụt. lichsu.html chốt vào la0; bản lưu chưa có la0 là chưa mở lại từ lúc đổi, tính tại chỗ */
  function suCu(D) { if (!D) return 0; if (D.la0 != null) return +D.la0 || 0; var v = lichSuV(D); return bacCua(MD, (Math.min(1, v[0] / 16) + Math.min(1, v[1] / 5) + Math.min(1, suOn(D) / 37)) / 3 * 100 + 1e-6); }
  /* việc ôn tuần này: [số bài chờ, ngày tới lượt sớm nhất, 0, {n: số bài đã ôn tuần này, w: tuần, u: lúc lưu, ds: bài nên ôn trước}] */
  function lichOn(D) {
    var now = Date.now(), w = tuanSu(now), n = demTuan(D)[w] || 0, L = [], ke = 0;
    Object.keys(D.b || {}).forEach(function (i) { var x = D.b[i]; if (!x || !x.ok || !x.at || lanSu(x).some(function (t) { return tuanSu(t) === w; })) return;
      var c = Math.max.apply(null, [x.at].concat(x.rl || [])), t = Math.max(c + 14 * NG, (x.ra || 0) + 3 * NG); if (t <= now) L.push([c, i]); else if (!ke || t < ke) ke = t; });
    return [L.length, ke, 0, { n: n, w: w, u: +D.upd || 0, ds: L.sort(function (a, b) { return a[0] - b[0]; }).slice(0, 3).map(function (x) { return x[1]; }) }];
  }
  /* lịch của viên Nhớ lâu có chờ ngày: {<ấn>: [số bài đang chờ ôn, ngày sớm nhất sắp tới (ms)]} */
  function lich(k, X) {
    var o = {}, now = Date.now(), D = 864e5, them = function (h, t) { var r = o[h] || (o[h] = [0, 0]); if (t <= now) r[0]++; else if (!r[1] || t < r[1]) r[1] = t; };
    var ng = function (s) { var p = String(s).split('-'); return +new Date(+p[0], p[1] - 1, +p[2]); };
    if (k.mn) { var M = X.mn || {}, H = { w: 'en', n: 'xh', h: 'xh', l: 'cv', v: 'hd', x: 'hd', k: 'kp', c: 'ct' }; Object.keys(M.K || {}).forEach(function (i) { var h = H[i.charAt(0)]; if (h && !(M.R || {})[i]) them(h, Math.max(ng(M.K[i]) + 30 * D, (M.Ra || {})[i] ? ng(M.Ra[i]) + 3 * D : 0)); }); return o; }
    if (X.su) o.su = lichOn(X.su);
    var A = X.tnc || {}, C = {}; Object.keys(A.kt || {}).forEach(function (i) { var t = i.split('|').pop(), x = A.kt[i]; if (x && typeof x.ok === 'string' && !(A.nho || {})[t]) C[t] = Math.max(C[t] || 0, ng(x.ok) + 30 * D); }); Object.keys(C).forEach(function (t) { them('tnc', C[t]); }); if (o.tnc) o.tnc[2] = 'Bài hôm nay';
    return o;
  }
  /* ba con số (rộng, sâu, nhớ) của từng ấn từ một bộ dữ liệu (máy hoặc kho) */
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
      o.hh = { ct: o.ct[0], ct5: o.ct[1], to: dem(M.TT, xong), toG: dem(M.TTs, xong), tm: dem(M.TM, xong), tmG: dem(M.TMs, function (x) { return +x >= 5; }), tu: o.en[0], nho: khoa(R, /./) };   /* hh: số liệu cho huy hiệu mới (monhoc.js them) */
      return o;
    }
    w = tuDien(X, k.nl); o.su = lichSuV(X.su); o.cu = { su: suCu(X.su) };
    if (k.nl) {
      var N = X.nl || {}, qua = function (x) { return +x.b >= 70; }, gioi = function (x) { return +x.b >= 90; }, th = function (i) { return dem(N.mt, function (e) { var r = (e.r || [])[i]; return r && r[1] > 0 && r[0] / r[1] >= .8; }); };
      var wr = N.wr || {}, dat = function (c) { return Object.keys(wr).filter(function (i) { return i.charAt(0) === c && wr[i][1] >= 85; }).length; };
      o.en = [w.thuoc, dem(N.sd, function (p) { return p[0] >= 2 && p[1] >= 2 && p[2] >= 2 && p[3] >= 2; }), w.nho];
      o.np = [dem(N.gd, qua), dem(N.gd, gioi), th(1)]; o.nghe = [dem(N.hd, qua), dem(N.hd, gioi), th(2)]; o.doc = [dem(N.dd, qua), dem(N.dd, gioi), th(3)];
      o.viet = [dat('w'), dat('e'), dem(wr, function (p) { return p[1] >= 95; })];
      o.hh = { doc: o.doc[0], docG: o.doc[1], docP: dem(N.dd, function (x) { return +x.b >= 100; }), cau: o.viet[0], thu: o.viet[1], chuan: o.viet[2], nc: dem(N.nc, qua), ncG: dem(N.nc, gioi), suOn: suOn(X.su),
        on: Math.max(+N.otn || 0, N.ot ? 1 : 0), kt: dem(N.mt, function (e) { var a = 0, b = 0; (e.r || []).forEach(function (r) { if (r) { a += +r[0] || 0; b += +r[1] || 0; } }); return b > 0 && a / b >= .8 - 1e-9; }) };
      return o;
    }
    var c2 = k.app === 'lop6' || k.app === 'lop7';
    o.en = [w.thuoc, (X.pl || []).filter(function (e) { return e && e.type === 'ls' && (!c2 || e.level === 'hard') && e.total >= 8 && e.done >= e.total && e.score >= e.total * .9 - 1e-9; }).length, w.nho];
    var A = X.tnc || {}, ten = function (o2, f) { var s = {}; Object.keys(o2 || {}).forEach(function (t) { if (f(o2[t])) s[t.split('|').pop()] = 1; }); return Object.keys(s).length; };   /* khoá '<vòng>|<chuyên đề>' */
    o.tnc = [ten(A.kt, function (x) { return x.ok; }), ten(A.tp, function (x) { return x[3] && x[3].ok; }), so1(kid, /^tnc\|de\|[^|]*$/) + Object.keys(A.nho || {}).length];
    var B = (X.sach || {}).u || {}, W = {}; ((X.sach || {}).log || []).forEach(function (e) { if (e && +e.w) W[e.b + '|' + e.u] = +e.w; });
    o.sach = [Object.keys(B).reduce(function (t, i) { return t + (B[i] && B[i].ok ? +B[i].w || W[i] || TB[k.app] || 690 : 0); }, 0)];
    o.hh = { phan: dem(B, function (x) { return x.ok; }), dung: dem(B, function (x) { return x.ok && +x.n > 0 && +x.best >= +x.n; }), chu: o.sach[0], cd: o.tnc[0], tnNho: Object.keys(A.nho || {}).length, hsg: o.tnc[1], muoi: Object.keys(A.tp || {}).reduce(function (t, i) { return t + dem(A.tp[i], function (x) { return +x.b >= 10; }); }, 0), suOn: suOn(X.su) };
    return o;
  }
  /* sổ BANK: đếm các dòng có khoá khớp (mỗi khoá một lần) */
  function so1(kid, rx) { var s = {}; try { BANK.extList(kid).forEach(function (e) { if (e && !e.void && e.key && rx.test(e.key)) s[e.key] = 1; }); } catch (e) { } return Object.keys(s).length; }
  /* Toán, Tiếng Việt / Ngữ văn: bài làm tốt lấy từ monhoc.js, bài thuộc và đề đạt lấy từ sổ BANK */
  function monLop(kid) {
    var o = { toan: [0, 0, 0], tv: [0, 0, 0] }, best = null, L = LOP[kidOf(kid).app]; if (!L) return o;
    try { best = MONHOC.stats(kid); } catch (e) { }
    var nh = {}, th = o.th = { toan: {}, tv: {} }; o.tot = { toan: {}, tv: {} }; try { BANK.extList(kid).forEach(function (e) { var m = e && !e.void && /^ml\|([twv][^|]*)\|k$/.exec(e.key || ''); if (m) th[m[1].charAt(0) === 't' ? 'toan' : 'tv'][m[1]] = +e.t || 1; else if (m = e && !e.void && /^ml\|([twv][^|]*)\|n$/.exec(e.key || '')) nh[m[1]] = 1; }); } catch (e) { }
    var now = Date.now(); o.li = {}; ['toan', 'tv'].forEach(function (s) { Object.keys(th[s]).forEach(function (i) { if (nh[i] || th[s][i] < 2) return; var t = th[s][i] + 30 * 864e5, r = o.li[s] || (o.li[s] = [0, 0, 'Khởi động']); if (t <= now) r[0]++; else if (!r[1] || t < r[1]) r[1] = t; }); });
    ['toan', 'tv'].forEach(function (s, i) { var b = Object.assign({}, th[s]); if (best) Object.keys(best[s].best).forEach(function (id) { if (i ? /^(w|v|on)\d/.test(id) : /^t[^d]*\d+$/.test(id)) b[id] = 1; }); o.tot[s] = b;
      o[s] = [Math.min(L[i], Object.keys(b).length), Object.keys(th[s]).length, so1(kid, i ? /^ml\|((de|ky)\|(tv|van)\|[^|]+|[wv][^|]*\|n)$/ : /^ml\|((de|ky)\|toan\|[^|]+|t[^|]*\|n)$/)]; });
    return o;
  }
  var DOCLOI = 0;   /* lần đọc kho vừa rồi có lỗi mạng: chưa trao huy hiệu theo số liệu thiếu (coKho) */
  async function doc(db, path) {
    try { var s = await db.doc(path).get(); if (!s.exists) return null; var x = s.data() || {}; if (typeof x.json === 'string') return JSON.parse(x.json); if (typeof x.v === 'string') return JSON.parse(x.v);
      if (x.c) { var t = ''; for (var i = 0; i < x.c; i++) { var p = await db.doc(path + '~' + i).get(); t += (p.exists ? (p.data() || {}).p : '') || ''; } return JSON.parse(t); } return null; } catch (e) { DOCLOI = 1; return null; }
  }
  var CK = 'linhan_v4', TTL = 90 * 6e4;   /* bản trên kho: mỗi máy đọc lại nhiều nhất 90 phút một lần (7 tài liệu), giữ số đếm trên máy */
  async function taiKho(kid) {
    var c = (lsGet(CK) || {})[kid]; if (c && Date.now() - c.t < TTL) return false;
    if (!window.BANK) return false; await BANK.ready; var db = BANK.db, k = kidOf(kid); if (!db) return false;
    var uid = 'gia-dinh'; try { var us = window.HTC && HTC.use && await HTC.use('user'), u2 = us && await us.id(); if (u2) uid = u2; } catch (e) { }
    var G = 'data/users/' + uid + '/', J = k.mn ? { mn: G + 'mamnon-' + kid } : k.nl ? { srs: 'sync/vocab_srs_v1.' + kid, nl: 'sync/vocab_nl_v1.' + kid, su: G + 'lichsu-' + kid } :
      { srs: 'sync/vocab_srs_v1.' + kid, pl: 'sync/vocab_practice_log_v1.' + kid, tnc: G + 'tnc-' + kid, sach: G + 'tusach-' + kid, su: G + 'lichsu-' + kid }, X = {}; DOCLOI = 0;
    await Promise.all(Object.keys(J).map(async function (n) { X[n] = await doc(db, J[n]); }));
    var a = lsGet(CK) || {}; a[kid] = { t: Date.now() - (DOCLOI ? TTL - 6e4 : 0), ok: DOCLOI ? 0 : 1, v: tinh(kid, X), li: lich(k, X), da: daHoc(k, X) }; try { localStorage.setItem(CK, JSON.stringify(a)); } catch (e) { } return true;
  }
  /* giá trị hiện tại {<ấn>: [rộng, sâu, nhớ]} */
  function giaTri(kid) {
    var a = tinh(kid, local(kid)), c = ((lsGet(CK) || {})[kid] || {}).v || {}, k = kidOf(kid), o = {}; if (!k.mn && !k.nl) Object.assign(a, monLop(kid));
    set(kid).forEach(function (x) { var p = a[x.h] || [], q = c[x.h] || []; o[x.h] = [0, 1, 2].map(function (i) { return Math.max(+p[i] || 0, +q[i] || 0); }); });
    if (a.cu || c.cu) o.cu = { su: Math.max((a.cu || {}).su || 0, (c.cu || {}).su || 0) };
    var X = local(kid), l0 = ((lsGet(CK) || {})[kid] || {}).li || {}; o.li = Object.assign({}, l0, X.mn || X.su || X.tnc ? lich(k, X) : null, a.li);
    if (l0.su && o.li.su[3].u < l0.su[3].u) o.li.su = l0.su;   /* máy khác vừa ôn: lấy bản mới hơn */
    var d0 = daHoc(k, X), d1 = ((lsGet(CK) || {})[kid] || {}).da || {}; Object.keys(d1).forEach(function (i) { d0[i] = Math.max(d0[i] || 0, d1[i]); });
    var h1 = a.hh || {}, h2 = c.hh || {}; o.hh = {}; Object.keys(Object.assign({}, h1, h2)).forEach(function (i) { o.hh[i] = Math.max(+h1[i] || 0, +h2[i] || 0); });
    if (a.th) ['toan', 'tv'].forEach(function (s) { Object.keys(a.tot[s]).forEach(function (i) { d0[s + ':' + i] = 1; }); Object.keys(a.th[s]).forEach(function (i) { d0[s + ':' + i] = 2; }); });
    o.da = d0; return o;
  }
  /* bài đã học tới đâu, để gợi ý bài kế: {'<loại>:<mã bài>': mức}; máy và kho thì lấy mức cao hơn */
  function daHoc(k, X) {
    var o = {}, E = function (p, x, f) { Object.keys(x || {}).forEach(function (i) { var v = x[i] && f(x[i], i); if (v) o[p + ':' + i.split('|').slice(p === 's' ? 0 : -1).join('|')] = Math.max(o[p + ':' + i] || 0, +v || 0); }); }, S = X.su || {}, N = X.nl || {}, A = X.tnc || {};
    if (k.mn) { var M = X.mn || {}; E('c', M.tc, Number); E('k', M.kp, Number); return o; }
    E('b', S.b, function (x) { return x.ok ? 1 : 0; }); E('p', S.p, function (x) { return x.tier; }); E('d', S.dk, function (x) { return x.lvl; });
    if (k.nl) { E('g', N.gd, function (x) { return x.b || 1; }); E('h', N.hd, function (x) { return x.b || 1; }); E('r', N.dd, function (x) { return x.b || 1; }); var r = N.res || {}, t = Math.ceil((r.top || 2) / 2), n = +r.est;
      o.gl = r.gl || 1; o['m:' + (N.goal || 'gt')] = 1; o.hl = N.hl || (r.hv != null ? Math.max(1, r.hv) : Math.max(1, Math.min(5, t) - 1)); o.dl = N.dl || (n ? n < 1000 ? 1 : n < 1800 ? 2 : n < 3000 ? 3 : n < 4300 ? 4 : 5 : Math.max(1, Math.min(5, t))); return o; }
    E('t', A.kt, function (x) { return x.ok ? 1 : 0; }); E('t', A.tp, function (x) { return x[3] && x[3].ok ? 2 : 0; });
    E('s', (X.sach || {}).u, function (x) { return x.ok ? 1 : 0; }); if ((X.sach || {}).cur) o['cur:' + X.sach.cur] = 1; return o;
  }
  /* ---------- bài gợi ý cho từng viên ngọc (anh yêu cầu 26/12/2026): chỉ lấy bài đang có trong các môn, bấm là vào thẳng bài ---------- */
  var VER = ((document.currentScript || {}).src || '').split('?')[1] || '', LB = null;
  function taiBai() { return window.LABAI ? Promise.resolve() : LB || (LB = new Promise(function (ok, loi) { var s = document.createElement('script'); s.src = 'linhan-bai.js' + (VER ? '?' + VER : ''); s.onload = ok; s.onerror = function () { LB = null; loi(); }; document.head.appendChild(s); })); }
  function nut(t, s, app, j) { return { t: t, s: s, app: app, j: j }; }
  /* trả về tối đa ba nút {t: tên bài, s: vì sao, app, j: chỗ nhảy tới} cho viên j của ấn a */
  function goiY(kid, a, j, v) {
    var k = kidOf(kid), da = v.da || {}, D = window.LABAI, h = a.h, o = [], me = k.nl ? 'bạn' : 'con', act = function (x) { return { act: x }; };
    if (h === 'su') { var bai = function (b, s) { return nut(b[1], s, 'lichsu', act({ act: 'les', b: b[0] })); }, ke = D.su.filter(function (p) { return p[2].some(function (b) { return !da['b:' + b[0]]; }); });
      if (j === 2) { var on = ((v.li || {}).su || [])[3], n2 = on && on.w === tuanSu(Date.now()) ? on.n : 0; if (on && n2 < 2) on.ds.slice(0, 2 - n2).forEach(function (i) { D.su.forEach(function (p) { p[2].forEach(function (b) { if (b[0] === i) o.push(nut('Ôn: ' + b[1], 'Bài ôn tuần này, 5 câu', 'lichsu', act({ act: 'lq', b: i }))); }); }); }); return o; }
      if (j === 1) { var c = D.dk.filter(function (c) { return !(da['d:' + c[0]] >= 1); })[0]; if (!c) return o; var P = D.su.slice(c[2], c[3] + 1).filter(function (p) { return !(da['p:' + p[0]] >= 1); });
        if (c[0] === 'f' || !P.length) return [nut('Đại khảo ' + c[1], 'Đã đủ sức thi', 'lichsu', act({ act: 'dk', c: c[0] }))];
        return P.map(function (p) { return nut(p[1], 'Đạt thử thách giai đoạn này để mở Đại khảo', 'lichsu', act({ act: 'per', p: p[0] })); }); }
      D.su.forEach(function (p) { if (ke.indexOf(p) < 0 && !(da['p:' + p[0]] >= 3)) o.push(nut('Thử thách: ' + p[1], 'Đã học hết bài, thi lấy huy chương Vàng', 'lichsu', act({ act: 'per', p: p[0] }))); });
      o = o.slice(0, 2); if (ke[0]) ke[0][2].forEach(function (b) { if (!da['b:' + b[0]]) o.push(bai(b, 'Bài tiếp theo')); }); return o; }
    if (h === 'toan' || h === 'tv') { var L = D.lop[k.app] || D.lop.lop2, B = L[h === 'toan' ? 't' : 'v'], l6 = k.app === 'lop6', w = 1; try { w = BANK.tuan() || 1; } catch (e) { }
      var m = function (b) { return da[h + ':' + b[0]] || 0; }, vao = function (b, s) { return nut(b[1], s, k.app, l6 ? { hash: '#bai-' + b[0] } : act({ act: 'learn', t: b[0] })); };
      var xep = function (n) { var q = B.filter(function (b) { return m(b) < n; }); return q.filter(function (b) { return b[2] === w; }).map(function (b) { return vao(b, 'Bài tuần này trên lớp'); }).concat(q.filter(function (b) { return b[2] < w; }).reverse().map(function (b) { return vao(b, n > 1 && m(b) ? 'Đã làm tốt, học tiếp cho thuộc' : 'Bài cũ chưa ' + (n > 1 ? 'thuộc' : 'làm tốt')); }), q.filter(function (b) { return b[2] > w; }).map(function (b) { return vao(b, 'Học trước'); })); };
      if (j === 0) return xep(1); var th = B.filter(function (b) { return m(b) >= 2; }).length, d3 = Math.floor(th / 3), sj = h === 'toan' ? 'toan' : 'van';
      if (j === 2 && d3) return [nut('Đề chặng ' + d3, 'Trộn 3 bài ' + me + ' vừa thuộc, 20 câu', k.app, l6 ? { hash: '#' + sj, then: { sel: '[data-act="mucde"][data-de="' + sj + '-de' + d3 + '"]', click: 1 } } : act({ act: 'mucde', t: (h === 'toan' ? 't' : 'w') + 'dc' + d3 }))];
      return j === 2 ? [] : xep(2); }
    if (h === 'tnc') { var T1 = (D.lop[k.app] || D.lop.lop2).n, n1 = T1.filter(function (t) { return da['t:' + t[0]]; }).length, cd = function (t, s) { return nut(t[1], s, 'toannc', act({ act: 'topic', v: t[0] })); };
      if (j === 2) return n1 > 2 ? [nut('Đề chặng Toán nâng cao', 'Trộn các chuyên đề đã thuộc, 20 câu', 'toannc', act({ act: 'delist' }))] : [];
      if (j === 1) T1.forEach(function (t) { if (da['t:' + t[0]] === 1) o.push(cd(t, 'Đã thuộc, thử mức Học sinh giỏi')); });
      else T1.forEach(function (t) { if (!da['t:' + t[0]]) o.push(cd(t, 'Chuyên đề tiếp theo')); }); return o; }
    if (h === 'sach') { var ks = D.ke[k.app === 'lop1' ? 'l1' : /^lop[567]$/.test(k.app) ? 'c2' : 'c1'].filter(function (id) { return k.app === 'lop5' ? !/^(dh|lc|tho)$/.test(id) : /^lop[67]$/.test(k.app) ? id !== 'oz' : k.app !== 'lop1' || !/^dd$/.test(id) || Date.now() >= new Date(2027, 0, 18); }).map(function (id) { var q = D.sach[id], c = q[1].filter(function (u) { return !da['s:' + id + '|' + u[0]]; }); return { id: id, ten: q[0], con: c, da: q[1].length - c.length, cur: da['cur:' + id] || 0 }; }).filter(function (q) { return q.con.length; });
      ks.sort(function (x, y) { return y.cur - x.cur || !x.da - !y.da; });
      return ks.slice(0, 3).map(function (q) { return nut(q.ten + ': ' + q.con[0][1], q.cur ? 'Phần tiếp của quyển đang đọc' : q.da ? 'Quyển đang đọc dở' : 'Quyển mới', 'tusach', { act: { act: 'pick', b: q.id }, then: { sel: '.ch[data-act="read"][data-u="' + q.con[0][0] + '"]', click: 1 } }); }); }
    if (k.mn) { if (j === 2) return ((v.li || {})[h] || [0])[0] ? [nut('Con còn nhớ không?', 'Vài câu về bài con học tháng trước', 'mamnon', act({ act: 'st', st: 'nho' }))] : [];
      if (h === 'ct') { D.tc.forEach(function (t) { var d = da['c:' + t[0]] || 0; if (j ? d === 4 : d < 4) o.push(nut(t[1], j ? 'Nghe lại, lần này đúng cả 5 câu nhé' : 'Truyện tiếp theo', 'truyen', act({ act: 'tcgo', id: t[0] }))); }); return o; }
      var tr = { en: ['en', 'Trạm Tiếng Anh', 'Học từ mới và nghe chọn hình'], xh: ['so', 'Trạm Số và hình', 'Đếm và nhận hình hôm nay'], cv: ['chu', 'Trạm Chữ cái', 'Chữ của hôm nay'], hd: ['kt', 'Tập tô và Tinh mắt', 'Buổi khéo tay hôm nay'], kp: ['kp', 'Trạm Khám phá', 'Bài hôm nay'] }[h], b1 = h === 'kp' && (D.kp[new Date().getMonth() + 1] || []).filter(function (b) { return !da['k:' + b[0]]; })[0];
      return [nut(b1 ? b1[1] : tr[1], tr[2], 'mamnon', act(b1 ? { act: 'st', st: 'kp', les: b1[0] } : { act: 'st', st: tr[0] }))]; }
    var bam = function (id) { return { sel: id, click: 1 }; };
    if (h === 'en') return [j === 0 ? nut('Học từ mới', 'Các từ của hôm nay', 'tuvung', bam('#nGo')) : j === 2 ? nut('Ôn tập từ cũ', 'Từ tới lịch ôn hôm nay', 'tuvung', bam('#rGo')) : k.nl ? nut('Học từ sâu', 'Lên mức 💎 Hiểu sâu', 'tusau', null) : nut('Luyện nghe', 'Chọn một bài nghe', 'tuvung', { sel: '.part.ls' })];
    if (h === 'viet') return [nut('Viết hôm nay', 'Dịch 3 câu, hoặc viết phần còn thiếu của một email', 'tuvung', bam('#nxVt'))];
    var q1 = { np: 'g', nghe: 'h', doc: 'r' }[h], N0 = D.nl[q1], lv = { g: da.gl, h: da.hl, r: da.dl }[q1] || 1, d0 = new Date().getDate(), bl = function (x, s) { return nut(x[1], s, 'tuvung', { fn: 'nlToi', a: [q1, x[0]] }); };
    if (j === 2) return d0 > 25 || d0 < 6 ? [nut('Kiểm tra cuối tháng', '30 câu, khoảng 12 phút', 'tuvung', bam('#nxMt'))] : [];
    var hop = function (x) { return !x[3] || da['m:' + x[3]] ? 0 : 1; }, xa = function (x) { return q1 === 'g' ? (x[2] < lv ? 9 : x[2] - lv) : Math.abs(x[2] - lv); }, G = function (x) { return da[q1 + ':' + x[0]] || 0; };
    N0.filter(function (x) { return j ? G(x) >= 70 && G(x) < 90 : G(x) > 0 && G(x) < 70; }).sort(function (x, y) { return G(y) - G(x); }).forEach(function (x) { o.push(bl(x, 'Lần trước ' + G(x) + '%, làm lại để ' + (j ? 'lên 90%' : 'qua bài'))); });
    if (!j || !o.length) o = o.slice(0, 1).concat(N0.map(function (x, i) { return [x, i]; }).filter(function (x) { return !G(x[0]); }).sort(function (x, y) { return hop(x[0]) - hop(y[0]) || xa(x[0]) - xa(y[0]) || x[1] - y[1]; }).slice(0, 3).map(function (x) { return bl(x[0], 'Bài mới, bậc ' + ['', 'A1', 'A2', 'B1', 'B2', 'C1'][x[0][2]]); }));
    return o;
  }
  function bacCua(m, v) { var r = 0; while (r < 6 && v >= m[r]) r++; return r; }
  /* điểm của một ấn, 0–100 (ấn một thanh: số chữ) */
  function diem(a, v) { v = v || []; if (a.g.length < 2) return +v[0] || 0; return a.g.reduce(function (t, g1, i) { return t + Math.min(1, (+v[i] || 0) / g1.Y) * (g1.w || 100 / a.g.length); }, 0) + 1e-6; }
  function mocAn(a) { return a.g.length < 2 ? a.g[0].m : MD; }
  /* bậc từng ấn: lấy bậc cao hơn giữa số liệu hôm nay và bậc đã lưu (không tụt) */
  function bac(kid, la, v) { return set(kid).map(function (x) { return Math.max(+((la || {})[x.h] || {}).ba || 0, ((v || {}).cu || {})[x.h] || 0, v && v[x.h] ? bacCua(mocAn(x), diem(x, v[x.h])) : 0); }); }
  function dai(L) { return L.length ? Math.min.apply(null, L) : 0; }
  /* mức của từng ấn, 0–6, có phần lẻ (30/12/2026: mỗi điểm học cộng ngay một chút, đúng mốc thì bằng đúng số của bậc). Lưu ở S.la[ấn].laf, không tụt */
  function muc(kid, la, v) { var L = bac(kid, la, v); return set(kid).map(function (x, i) {
    var l = L[i], m = mocAn(x), d = v && v[x.h] ? diem(x, v[x.h]) : 0, t = l ? m[l - 1] : 0, f = +((la || {})[x.h] || {}).laf || 0; if (l > 5) return 6;
    if (d > t) f = Math.max(f, l + Math.floor(100 * (d - t) / (m[l] - t)) / 100); return Math.max(l, Math.min(l + .99, f)); }); }
  function noi(B, f) { var l = Math.floor(f), a = l ? B[l - 1] : 0; return l > 5 ? B[5] : Math.round(10 * (a + (B[l] - a) * (f - l))) / 10; }
  /* chỉ số thú được cộng từ các mức đã lưu: {h, a, d, s: %, c: điểm bạo kích, u: % tuyệt chiêu, mm: may mắn %, dai, L} */
  function bonus(kid, la) {
    if (!la) return null; var S = set(kid), L = bac(kid, la), F = muc(kid, la), D = dai(L), o = { h: D, a: D, d: D, s: D, c: 0, dg: 0, u: 0, dy: 0, dc: 0, mm: D ? MM[D - 1] : 0, dai: D, L: L };
    S.forEach(function (x, i) { if (F[i]) { o[x.s] += noi(x.v, F[i]); if (x.s === 's') o.dg += noi(NE, F[i]); if (x.k) o[x.k] += L[i] ? TK[x.k].v[L[i] - 1] : 0; } }); return F.some(Boolean) ? o : null;
  }
  /* ghi bậc và mức mới vào S.la; chỉ nhích mức thì up rỗng; trả về danh sách ấn vừa lên bậc [{an, tu, den}] và Đại Ấn {tu, den} */
  function capNhat(kid, S, v) {
    var A = set(kid), la = S.la || {}, L0 = bac(kid, la), L1 = bac(kid, la, v), F0 = muc(kid, la), F1 = muc(kid, la, v), up = [], tang = 0;
    A.forEach(function (x, i) { if (L1[i] > L0[i]) { (la[x.h] || (la[x.h] = {})).ba = L1[i]; up.push({ an: x, tu: L0[i], den: L1[i] }); } });
    A.forEach(function (x, i) { if (F1[i] > F0[i]) { (la[x.h] || (la[x.h] = {})).laf = F1[i]; tang = 1; } });
    if (!up.length && !tang) return null; S.la = la;
    return { up: up, dai: dai(L1) > dai(L0) ? { tu: dai(L0), den: dai(L1) } : null };
  }
  /* 🍀 May Mắn khi mở rương: món quay ra lên một bậc hiếm (tỉ lệ = May Mắn của Đại Ấn). Quay theo mã rương nên mở ở máy nào cũng ra như nhau. */
  function ruong(kid, la, id, seed) { var b = bonus(kid, la), p = String(id).split('_'); if (!b || !b.mm || !(+p[2] < 4) || !window.RUONG) return id; return RUONG.hash(seed + 'mm') * 100 < b.mm ? p[0] + '_' + p[1] + '_' + (+p[2] + 1) : id; }

  /* ---------- hình và bảng ---------- */
  function pic(h, l) { return 'img/an/' + h + Math.max(1, l) + '.webp'; }
  function le(n) { return String(n).replace('.', ','); }
  function so2(s, n, ne) { return ST[s].toLowerCase() + ' +' + le(n) + '%' + (s === 's' ? ', né +' + le(ne) + '%' : ''); }
  function tk2(a, j) { return a.k ? TK[a.k].e + ' ' + TK[a.k].n + ' ' + TK[a.k].v[j] + '%' : ''; }
  function so3(a, j) { return so2(a.s, a.v[j], NE[j]) + (a.k ? ', ' + tk2(a, j) : ''); }
  var CSS = '.la{background:radial-gradient(110% 120% at 50% 35%,#4B2AA0,#1D0F45 75%);border-radius:22px;color:#fff;padding:14px;margin:14px 0;display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);gap:8px 26px;align-items:center}' +
    '.la-h{grid-column:1/-1;display:flex;align-items:baseline;justify-content:space-between;gap:8px;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif}.la-h small{font:800 15px Nunito,sans-serif;color:#FFD56B}' +
    '.la-fl{position:relative;width:100%;max-width:430px;margin:4px auto 0;aspect-ratio:1/.99}.la-fl svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}' +
    '.la-x{position:absolute;width:33.333%;transform:translate(-50%,-50%);aspect-ratio:.866;border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}' +
    '.la-x img{position:absolute;left:50%;top:50%;width:140%;max-width:none;transform:translate(-50%,-50%);height:auto;pointer-events:none}.la-x.off img,.la-tp .off{filter:grayscale(1) brightness(.62) contrast(.9);opacity:.75}.la-x:focus-visible{outline:3px solid #fff;border-radius:20px}' +
    '.la-x.near::before{content:"";position:absolute;inset:4% 2%;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background:#FFD56B;opacity:.6;animation:laP 1.6s ease-in-out infinite}@keyframes laP{50%{opacity:.12}}' +
    '.la-n{position:absolute;width:33.333%;aspect-ratio:.866;transform:translate(-50%,-50%);pointer-events:none;color:#fff}.la-n b{position:absolute;left:50%;bottom:3%;transform:translateX(-50%);line-height:1.1;white-space:nowrap;background:#150A35e6;border-radius:10px;padding:3px 8px 4px;font-weight:800;font-size:clamp(12px,3.4vw,15px);text-align:center}.la-n b small{display:block;font:800 clamp(12px,3.2vw,14px)/1.2 Nunito,sans-serif;color:#7CF5A8}.la-n b small.mo{color:#B9ADE3}' +
    '.la-nb{display:block;height:7px;border-radius:4px;background:#ffffff2e;overflow:hidden;margin:3px 0 1px}.la-nb i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#F59E0B,#FFD84D)}' +
    '.la-sd{display:grid;gap:10px;align-content:center}.la-b{border:0;border-radius:16px;background:#ffffff1c;color:#fff;font:700 16px/1.35 Nunito,sans-serif;text-align:left;padding:10px 14px;min-height:52px;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;gap:10px;width:100%}.la-b b{color:#FFD56B}.la-b span{flex:1;min-width:0}.la-b::after{content:"›";font-size:26px;line-height:1}.la-b small{display:block;font:700 14px/1.3 Nunito,sans-serif;color:#D9CFF7}' +
    '.la-ls{display:grid;gap:7px}.la-ls .la-b{padding:7px 12px 7px 8px;min-height:56px}.la-ls .la-b.gan{background:#FFD56B2e;box-shadow:inset 0 0 0 2px #FFD56B}.la-ls img{width:44px;flex:none}.la-ls .off{filter:grayscale(1) brightness(.7);opacity:.8}.la-ls b{display:flex;justify-content:space-between;gap:8px;color:#fff}.la-ls b em{font-style:normal;color:#FFD56B;white-space:nowrap}.la-ls .la-nb{height:9px;border-radius:5px;margin:4px 0 3px}' +
    '.la-lg{font:700 16px/1.4 Nunito,sans-serif;color:#E2D9FB;margin:0}.la-tg{grid-column:1/-1;border-radius:16px;background:#7CF5A81f;padding:9px 14px;font:700 15px/1.4 Nunito,sans-serif;color:#E2D9FB}.la-tg i{display:inline-block;font-style:normal;font-weight:800;color:#fff;background:#ffffff1f;border-radius:9px;padding:2px 9px;margin:4px 6px 0 0}' +
    '@media(max-width:760px){.la-n b{padding:2px 6px 3px;border-radius:9px}.la{grid-template-columns:minmax(0,1fr);padding:12px 8px 10px}.la-h{padding:0 6px}.la-fl{max-width:360px}.la-lg{padding:0 4px}}' +
    '.la-sh{position:fixed;inset:0;z-index:9400;background:#140a33b3;display:grid;place-items:center;padding:max(10px,env(safe-area-inset-top)) 10px max(10px,env(safe-area-inset-bottom));font-family:Nunito,system-ui,sans-serif}.la-sh>div{position:relative;background:#fff;color:#1E1B3A;border-radius:26px;width:100%;max-width:640px;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto;-webkit-overflow-scrolling:touch}' +
    '.la-c{position:absolute;right:12px;top:12px;width:46px;height:46px;border-radius:50%;border:0;background:#fff;box-shadow:0 1px 6px #0004;font:900 20px Nunito,sans-serif;color:#1E1B3A;cursor:pointer;touch-action:manipulation;z-index:2}.la-c.say{top:66px}' +
    '.la-tp{background:radial-gradient(120% 130% at 20% 20%,#5A33BB,#1D0F45);color:#fff;padding:14px 16px;display:grid;grid-template-columns:minmax(0,132px) minmax(0,1fr);gap:14px;align-items:center}.la-tp img{width:100%;display:block}.la-tp h3{font:800 26px/1.1 "Baloo 2",Nunito,sans-serif;margin:0 48px 0 0;color:#fff}.la-tp p{margin:3px 48px 0 0;font:700 15px/1.35 Nunito,sans-serif;color:#E2D9FB}.la-tp .k{color:#FFD56B;font:800 18px/1.25 "Baloo 2",Nunito,sans-serif;margin-top:8px}' +
    '.la-bd{padding:14px 16px 16px}.la-r{padding:11px 12px;border-radius:18px;background:#F5F2FD;margin-top:10px;font:700 16px/1.35 Nunito,sans-serif}.la-r:first-child{margin-top:0}.la-r h4{margin:0;display:flex;justify-content:space-between;gap:8px;font:800 14px/1.2 Nunito,sans-serif;color:#5B5478}.la-r h4 em{font-style:normal;color:#15803D;font-weight:900}.la-r small{font:700 14px/1.35 Nunito,sans-serif;color:#5B5478;display:block}.la-r.ok{background:#EDFBF1}' +
    '.la-hen{margin-top:5px;font-weight:800;color:#6D28D9}' +
    '.la-bai p{margin:9px 0 0;font:800 14px/1.2 Nunito,sans-serif;color:#5B21B6}.la-bai button{display:flex;align-items:center;gap:8px;width:100%;min-height:52px;margin-top:6px;padding:7px 12px;border:2px solid #D8CCF6;border-radius:14px;background:#fff;color:#1E1B3A;font:800 16px/1.3 Nunito,sans-serif;text-align:left;cursor:pointer;touch-action:manipulation}.la-bai button:active{background:#F1EBFF}.la-bai span{flex:1;min-width:0;overflow-wrap:anywhere}.la-bai small{display:block;font:700 13px/1.3 Nunito,sans-serif;color:#5B5478}.la-bai button::after{content:"›";font-size:26px;line-height:1;color:#6D28D9}@media(max-width:480px){.la-tp{grid-template-columns:84px minmax(0,1fr)!important;gap:12px!important}}' +
    '.la-br{height:11px;border-radius:6px;background:#E0DAF3;overflow:hidden;margin:6px 0 3px}.la-br i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#F59E0B,#FFC93D)}.la-ct{font-weight:800;font-size:15px;color:#5B5478;margin:10px 0 0}.la-to{padding:12px 14px;border-radius:18px;background:#FFF3CF;font:800 17px/1.3 Nunito,sans-serif}.la-to .la-br{height:15px;border-radius:8px;background:#F3DFA6}' +
    '.la-go{display:block;width:100%;min-height:54px;margin-top:12px;border:0;border-radius:18px;background:#16A34A;box-shadow:0 4px 0 #116B34;color:#fff;font:900 18px Nunito,sans-serif;cursor:pointer;touch-action:manipulation}' +
    '.la-sh details{margin-top:14px}.la-sh summary{cursor:pointer;font:800 17px/1.3 "Baloo 2",Nunito,sans-serif;min-height:44px;display:flex;align-items:center;color:#5B21B6}.la-sh summary::before{content:"▸";margin-right:8px}.la-sh details[open] summary::before{content:"▾"}' +
    '.la-ev{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;text-align:center;font:800 12px/1.2 Nunito,sans-serif;margin-top:4px}.la-ev img{width:100%;display:block}.la-ev .now{background:#FFF3CF;border-radius:12px}.la-ev span{display:block;padding:2px 0 6px}@media(max-width:480px){.la-ev{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '.la-six{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;font:800 14px/1.25 Nunito,sans-serif}.la-six div{background:#F5F2FD;border-radius:14px;padding:8px 4px}.la-six .y{background:#EDFBF1}.la-six small{display:block;color:#5B5478;font-weight:700}' +
    '.la-mm{margin:12px 0 0;padding:11px 14px;border-radius:18px;background:#EDFBF1;font:700 16px/1.45 Nunito,sans-serif}.la-mm b{color:#15803D}' +
    '.la-mm.tk{margin:0 0 12px;background:#FFF6DC}.la-mm.tk b{color:#B45309}.la-x.tk{z-index:1}.la-n{z-index:2}.la-x.tk::after{content:"";position:absolute;inset:3% 1%;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%,50% 0,50% 5%,5% 27.5%,5% 72.5%,50% 95%,95% 72.5%,95% 27.5%,50% 5%);background:linear-gradient(160deg,#FFF3B0,#FFC93D 45%,#FF8A3D);pointer-events:none}' +
    '.la-up{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 12px;margin:8px 0}.la-up div{width:112px;font:800 15px/1.25 Nunito,sans-serif}.la-up img{width:100%;display:block}.la-up.big div{width:190px}' +
    '@media(prefers-reduced-motion:reduce){.la-x.near::before{animation:none}}';
  function css() { if (document.getElementById('laCss')) return; var s = document.createElement('style'); s.id = 'laCss'; s.textContent = CSS; document.head.appendChild(s); }
  /* bông hoa bảy ô: giữa là Đại Ấn, sáu ấn quanh */
  var W = 33.333, H = W * 1.1547, X = [50 - W / 2, 50 + W / 2, 50 + W, 50 + W / 2, 50 - W / 2, 50 - W], Y0 = [-.75, -.75, 0, .75, .75, 0], ASP = .99, ORD = [0, 1, 2, 5, 4, 3], Q6 = [0, 1, 2, 3, 4, 5];
  function py(y) { return 50 + y * H / ASP; }
  function hex(cx, cy, r) { return Q6.map(function (a) { var t = Math.PI / 3 * a - Math.PI / 2; return (cx + r * Math.cos(t)).toFixed(2) + ',' + (cy + r * Math.sin(t)).toFixed(2); }).join(' '); }
  /* env: {kid, la, v (giaTri), lon: người lớn, open(app), say(text)} */
  function xem(env) {
    var A = set(env.kid), L = bac(env.kid, env.la, env.v), z = { A: A, L: L, D: dai(L), F: muc(env.kid, env.la, env.v) };
    z.val = function (i, j) { return ((env.v || {})[A[i].h] || [0, 0, 0])[j]; };
    z.mot = function (i) { return A[i].g.length < 2; };
    z.p = A.map(function (a) { return diem(a, (env.v || {})[a.h]); });
    /* phần đã đi từ bậc này tới bậc kế, tính theo % (bậc cao nhất: 100) */
    z.pct = A.map(function (a, i) { var m = mocAn(a), l = L[i], t = l ? m[l - 1] : 0; return l > 5 ? 100 : Math.max(0, Math.min(99, 100 * (z.p[i] - t) / (m[l] - t))); });
    z.con = function (i) { var l = L[i]; if (l > 5) return 'Đã lên bậc cao nhất!'; var c = mocAn(A[i])[l] - z.p[i]; return 'Còn ' + (z.mot(i) ? so(Math.max(1, c)) + ' chữ' : Math.max(1, Math.ceil(c)) + ' điểm') + ' nữa ' + (l ? 'lên ' : 'sáng ') + T[l]; };
    z.gan = Q6.filter(function (i) { return L[i] < 6; }).sort(function (a, b) { return z.pct[b] - z.pct[a]; })[0];
    return z; }
  /* chỉ số cộng thêm ghi ngay dưới tên ấn (anh yêu cầu 26/12/2026): số đang cộng, nhích dần theo điểm; chưa có điểm nào thì ghi mờ số sẽ có khi lên Đồng */
  function so1c(a, j) { return ST[a.s] + ' +' + a.v[j] + '%'; }
  function dang(a, f) { return ST[a.s] + ' +' + le(f ? noi(a.v, f) : a.v[0]) + '%'; }
  function cs(t, l) { return '<small' + (l ? '' : ' class="mo"') + '>' + t + '</small>'; }
  function thanh(p) { return '<span class="la-nb"><i style="width:' + Math.max(3, p) + '%"></i></span>'; }
  /* các chỉ số ấn đang cộng cho thú, dùng ở màn Linh Ấn và dòng nhắc trong Túi đồ */
  function tong(kid, la) { var o = bonus(kid, la), c = []; if (!o) return c;
    [['h', 'Máu'], ['a', 'Công'], ['d', 'Thủ'], ['s', 'Tốc'], ['c', 'Bạo kích'], ['dg', 'Né'], ['u', 'Tuyệt chiêu']].forEach(function (x) { if (o[x[0]]) c.push(x[1] + ' +' + le(Math.round(10 * o[x[0]]) / 10) + '%'); });
    ['dy', 'dc'].forEach(function (k) { if (o[k]) c.push(TK[k].e + ' ' + TK[k].n + ' ' + o[k] + '%'); }); if (o.mm) c.push('🍀 May Mắn ' + o.mm + '%'); return c; }
  function hoa(z) {
    var s = ''; X.map(function (x, q) { return [x, ASP * 50 + Y0[q] * H]; }).concat([[50, ASP * 50]]).forEach(function (p) { s += '<polygon points="' + hex(p[0], p[1], H / 2) + '" fill="#2B1766" stroke="#C99A3C" stroke-width=".7"/>'; });
    var h = '<div class="la-fl"><svg viewBox="0 0 100 ' + ASP * 100 + '" aria-hidden="true">' + s + '</svg>';
    Q6.forEach(function (q) { var i = ORD[q], l = z.L[i]; h += '<button class="la-x' + (l ? '' : ' off') + (i === z.gan ? ' near' : '') + '" style="left:' + X[q] + '%;top:' + py(Y0[q]) + '%" data-an="' + i + '" aria-label="Ấn ' + z.A[i].n + ', ' + (l ? 'bậc ' + T[l - 1] : 'chưa sáng') + '"><img src="' + pic(z.A[i].h, l) + '" alt=""></button>'; });
    h += '<button class="la-x' + (z.D ? '' : ' off') + '" style="left:50%;top:50%" data-dai="1" aria-label="Đại Ấn"><img src="' + pic('dai', z.D) + '" alt=""></button>';
    Q6.forEach(function (q) { var i = ORD[q]; h += '<div class="la-n" style="left:' + X[q] + '%;top:' + py(Y0[q]) + '%"><b>' + z.A[i].n + cs(dang(z.A[i], z.F[i]), z.F[i]) + '</b></div>'; });
    return h + '<div class="la-n" style="left:50%;top:50%"><b>' + (z.D ? DA[z.D - 1].split(' ').slice(-2).join(' ') : 'Đại Ấn') + cs(z.D ? '🍀 ' + MM[z.D - 1] + '%' : 'đang ngủ', z.D) + '</b></div></div>';
  }
  /* màn Linh Ấn (phần riêng trong Nuôi thú): bông hoa bảy ô và danh sách sáu môn, mỗi môn một thanh */
  function the(env, box) {
    css(); var z = xem(env), n = z.L.filter(Boolean).length, c = tong(env.kid, env.la);
    box.innerHTML = '<div class="la"><div class="la-h"><span>' + n + '/6 ấn đã sáng</span><small>' + (z.D ? 'Đại Ấn ' + DA[z.D - 1] : 'Đủ 6 ấn sáng, Đại Ấn thức dậy') + '</small></div>' + hoa(z) + '<div class="la-sd"><p class="la-lg">' + (env.lon ? 'Bạn' : 'Con') + ' học môn nào, ấn của môn đó đầy dần và thú mạnh thêm từng chút một. Ấn lên bậc thì mạnh hơn nữa.</p><div class="la-ls">' +
      z.A.map(function (a, i) { var l = z.L[i]; return '<button class="la-b' + (i === z.gan ? ' gan' : '') + '" data-an="' + i + '"><img class="' + (l ? '' : 'off') + '" src="' + pic(a.h, l) + '" alt=""><span><b>' + a.m + '<em>' + (l ? T[l - 1] : '') + '</em></b>' + thanh(z.pct[i]) + '<small>' + (i === z.gan ? 'Gần nhất: ' + z.con(i).replace('Còn', 'còn') : z.con(i)) + '</small></span></button>'; }).join('') + '</div></div>' +
      (c.length ? '<div class="la-tg">Linh Ấn đang cộng cho thú: ' + c.map(function (x) { return '<i>' + x + '</i>'; }).join('') + '</div>' : '') + '</div>';
    box.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; if (b.dataset.dai) bangDai(env); else if (b.dataset.an) bang(env, +b.dataset.an); };
  }
  function mo(html, env, loi, app) {
    var w = document.createElement('div'); w.className = 'la-sh'; w.innerHTML = '<div role="dialog" aria-modal="true"><button class="la-c" data-x="1" aria-label="Đóng">✕</button>' + (env.say ? '<button class="la-c say" data-say="1" aria-label="Nghe">🔊</button>' : '') + html + '</div>';
    document.body.appendChild(w); var dong = function () { document.removeEventListener('keydown', phim); w.remove(); }, phim = function (e) { if (e.key === 'Escape') dong(); };
    document.addEventListener('keydown', phim);
    w.onclick = function (ev) { if (ev.target === w) return dong(); var b = ev.target.closest('button'); if (!b) return; if (b.dataset.x) dong(); else if (b.dataset.say) env.say(loi); else if (b.dataset.bai) { dong(); env.open(w.bai[b.dataset.bai].app, w.bai[b.dataset.bai].j); } else if (b.dataset.go) { dong(); env.open(app); } };
    if (env.tuDoc && env.say) env.say(loi); return w;
  }
  function henSu(r, me) {
    var n = r[3].w === tuanSu(Date.now()) ? r[3].n : 0, d = new Date(r[1]);
    return n > 1 ? '✅ Tuần này ' + me + ' ôn đủ rồi, thứ Hai tuần sau ôn tiếp nhé!' : '🔁 Tuần này đã ôn ' + n + '/2 bài' + (r[0] ? ', vào ôn ngay nhé!' : r[1] ? '. Bài sớm nhất tới lượt ôn: ' + d.getDate() + '/' + (d.getMonth() + 1) : '. Học bài mới trước, hai tuần sau sẽ có bài để ôn.');
  }
  /* bảng một ấn: một thanh lớn, bài nên làm ngay, rồi ba việc cộng vào thanh (ấn Cú Thần chỉ có số chữ) */
  function bang(env, i) {
    var z = xem(env), a = z.A[i], l = z.L[i], mot = z.mot(i), me = env.lon ? 'bạn' : 'con';
    var viec = function (g1, j) { var v = z.val(i, j), r = j === 2 && ((env.v || {}).li || {})[a.h], d = r && new Date(r[1]), xong = v >= g1.Y;
      return '<div class="la-r' + (xong ? ' ok' : '') + '"><h4><span>' + (j + 1) + '. ' + (g1.n ? g1.n + ', ' + g1.w + ' điểm' : G3[j]) + '</span><span>' + (xong ? '✓ ' : '') + so(v) + '/' + so(g1.Y) + ' ' + g1.dv + '</span></h4><div class="la-br"><i style="width:' + Math.max(2, Math.min(100, 100 * v / g1.Y)) + '%"></i></div><small>' + g1.cach + '</small>' +
        (r && !xong ? '<div class="la-hen">' + (r[3] ? henSu(r, me) : r[2] ? r[0] ? '🔁 ' + r[0] + ' bài cũ đang chờ, ' + r[2] + ' sẽ tự hỏi ' + (env.lon ? 'bạn' : 'con') + '.' : '📅 Từ ' + d.getDate() + '/' + (d.getMonth() + 1) + ', ' + r[2] + ' bắt đầu hỏi lại bài cũ.' : r[0] ? '🔁 Đang có ' + r[0] + ' bài chờ ôn, vào làm ngay nhé!' : '📅 Bài sớm nhất tới ngày ôn: ' + d.getDate() + '/' + (d.getMonth() + 1)) + '</div>' : '') + '</div>'; };
    var k = z.con(i) + (l < 6 ? ': ' + so3(a, l) : ''), p = z.p[i];
    var w = mo('<div class="la-tp"><img class="' + (l ? '' : 'off') + '" src="' + pic(a.h, l) + '" alt=""><div><h3>Ấn ' + a.n + '</h3><p>' + a.m + (l ? ' · Bậc ' + T[l - 1] : ' · Chưa sáng') + (z.F[i] ? '<br>Đang cộng ' + so2(a.s, noi(a.v, z.F[i]), noi(NE, z.F[i])) + (l && a.k ? ', ' + tk2(a, l - 1) : '') : '') + '</p></div></div><div class="la-bd"><div class="la-to">' + k + '<div class="la-br"><i style="width:' + Math.max(2, z.pct[i]) + '%"></i></div>' + (l > 5 ? '' : mot ? so(p) + '/' + so(a.g[0].m[l]) + ' chữ' : Math.floor(p) + '/' + MD[l] + ' điểm') + '</div>' +
      '<div class="la-bai"></div><button class="la-go" data-go="1">' + a.go + '</button>' +
      (mot ? '<p class="la-ct">' + a.g[0].cach + '</p>' : '<p class="la-ct">Ba việc cùng làm ấn đầy lên, ' + (a.g[2].w ? 'ôn đều mỗi tuần được nhiều điểm nhất:' : me + ' làm việc nào trước cũng được:') + '</p>' + a.g.map(viec).join('')) +
      (a.k ? '<div class="la-mm tk">' + TK[a.k].e + ' <b>' + TK[a.k].n + '</b>: ' + TK[a.k].t + '</div>' : '') +
      '<details><summary>Xem sáu bậc của ấn</summary><div class="la-ev">' + T.map(function (x, j) { return '<div class="' + (j === l ? 'now' : '') + '"><img src="' + pic(a.h, j + 1) + '" alt="" loading="lazy"><span>' + x + '<br>' + (mot ? so(a.g[0].m[j]) + ' chữ' : MD[j] + ' điểm') + '<br>' + so1c(a, j) + (a.k ? '<br>' + TK[a.k].e + ' ' + TK[a.k].v[j] + '%' : '') + '</span></div>'; }).join('') + '</div></details></div>', env,
      'Ấn ' + a.n + ', môn ' + a.m + '. ' + k.replace(/%/g, ' phần trăm').replace(/👁️|📖/g, '') + '.', a.app);
    /* bài nên làm ngay: mỗi việc một bài, chưa đủ ba thì lấy thêm bài kế của việc đầu */
    w.bai = []; if (l < 6) taiBai().then(function () { var thay = {}, DS = a.g.map(function (g1, j) { try { return !mot && z.val(i, j) >= g1.Y ? [] : goiY(env.kid, a, j, env.v || {}); } catch (e) { console.error(e); return []; } }); if (a.h === 'su') DS.unshift(DS.pop());   /* Lịch sử: bài ôn tuần này lên đầu */
      for (var q = 0; q < 3; q++) DS.forEach(function (L) { var x = L[q], c = x && JSON.stringify([x.t, x.j]); if (x && !thay[c] && w.bai.length < 3) { thay[c] = 1; w.bai.push(x); } });
      if (w.bai.length) w.querySelector('.la-bai').innerHTML = '<p>' + (env.lon ? 'Bạn' : 'Con') + ' nên làm ngay</p>' + w.bai.map(function (x, q) { return '<button data-bai="' + q + '"><span>' + x.t.replace(/</g, '&lt;') + '<small>' + x.s + '</small></span></button>'; }).join(''); }).catch(function () { });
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
  window.LINHAN = { SACH: SACH, CHU: CHU, LOP: LOP, coKho: function (kid) { var c = (lsGet(CK) || {})[kid]; return !!(c && c.ok); }, goiY: goiY, taiBai: taiBai, set: set, giaTri: giaTri, taiKho: taiKho, capNhat: capNhat, bonus: bonus, ruong: ruong, the: the, tong: tong, diem: diem, mung: mung, bac: bac, dai: dai, tinh: tinh, T: T, DA: DA, MM: MM };
})();
