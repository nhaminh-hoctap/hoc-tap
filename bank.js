/* ============================================================
   KHO SAO THƯỞNG CHUNG (dùng cho cả 3 ứng dụng)
   - Sao của Học từ vựng: nằm trong dữ liệu đồng bộ của ứng dụng từ vựng (sync/vocab_stars_v1.<bé>)
   - Sao của Toán, Tiếng Việt, Ngữ văn: mỗi lần nhận là một dòng riêng trong bankx/<bé>/e/<mã>
     (mỗi dòng một tài liệu nên nhiều máy cùng ghi không bao giờ đè mất của nhau)
   Tổng sao của bé = sao Từ vựng + tổng các dòng Toán / Tiếng Việt / Ngữ văn
   ============================================================ */
(function () {
  'use strict';
  if (window.BANK) return;
  var KIDS = [
    { id: 'anhphong', name: 'Anh Phong', av: '🦖', grade: 'Lớp 2', color: '#EA580C', soft: '#FFEBD6', app: 'lop2', appName: 'Toán & Tiếng Việt lớp 2' },
    { id: 'thanhnghi', name: 'Thanh Nghị', av: '🚀', grade: 'Lớp 6', color: '#15803D', soft: '#E2F6E8', app: 'lop6', appName: 'Toán & Ngữ văn lớp 6' },
    /* 4 bạn nhỏ học cùng (bố mẹ chốt 21/11/2026): không có sao thưởng (fam:false), chỉ học để được xu nuôi thú, đấu thú;
       từ vựng dùng chung danh sách của Anh Phong (words: 'anhphong'); app Toán/Tiếng Việt theo lớp: làm sau */
    { id: 'hung', name: 'Hưng', av: '🐯', grade: 'Lớp 1', color: '#DB2777', soft: '#FCE7F3', light: '#F472B6', app: 'lop1', fam: false, words: 'anhphong', nw: 3, easyFirst: true },   // bố mẹ chốt 21/11: lớp 1 học 3 từ mới/ngày, từ dễ trước
    { id: 'moon', name: 'Mun', av: '🌙', grade: 'Lớp 3', color: '#7C3AED', soft: '#EDE9FE', light: '#A78BFA', app: 'lop3', fam: false, words: 'anhphong' , girl: true },   // 🌸 bé gái (bố mẹ chốt 12/12/2026, phương án A): danh hiệu, khung, tên thú, Thức tỉnh, ảnh thú cấp 8–9–★5 bản nữ tính; điều kiện, điểm, sức mạnh y như các bạn
    /* 🌸 Su (bé gái, lớp 3), bố mẹ yêu cầu 12/12/2026: mọi chương trình và thiết lập y như Mun (lớp 3, chỉ xu, bản nữ tính).
       Dùng chung ứng dụng lop3.html nhưng tiến độ lưu RIÊNG (store: tài liệu data/users/<nhà>/lop3-su, khoá máy vovui-lop3-su-sync-v4) */
    { id: 'su', name: 'Su', av: '🌸', grade: 'Lớp 3', color: '#C026D3', soft: '#FAE8FF', light: '#E879F9', app: 'lop3', store: 'lop3-su', fam: false, words: 'anhphong', girl: true },
    /* 🌷 Sam (bé gái 5 tuổi, mầm non), bố mẹ chốt 12/12/2026: chỉ xu (không sao), có đua Đấu trường tuần, quà và mức bạn mới như Su.
       Học ở ứng dụng riêng mamnon.html (mn: true): 4 trạm mỗi ngày (số, chữ cái, tiếng Anh 2 từ có ảnh, khám phá), không dùng Từ vựng / môn lớp / Lịch sử / ITMC / tính nhanh.
       Tiến độ lưu ở data/users/<nhà>/mamnon-sam; trạm xong, xu, mốc là dòng sổ BANK src 'mn' (thidua.js mnDays / mnXu, tuvung.html huy hiệu riêng). */
    { id: 'sam', name: 'Sam', av: '🌷', grade: 'Mầm non', color: '#E11D48', soft: '#FFE4E6', light: '#FB7185', app: 'mamnon', store: 'mamnon-sam', fam: false, words: 'anhphong', girl: true, mn: true },
    /* 🐰 Soo (5 tuổi, mầm non), bố mẹ yêu cầu 13/12/2026: học Vườn ươm y như Sam (mamnon.html, mọi thứ đọc to), tiến độ riêng data/users/<nhà>/mamnon-soo, khoá máy mamnon-v1-soo */
    { id: 'soo', name: 'Soo', av: '🐰', grade: 'Mầm non', color: '#65A30D', soft: '#ECFCCB', light: '#A3E635', app: 'mamnon', store: 'mamnon-soo', fam: false, words: 'anhphong', girl: true, mn: true },
    /* ⚡ Zin (lớp 6), bố mẹ yêu cầu 13/12/2026: chương trình như Thanh Nghị (Toán & Ngữ văn lớp 6, từ vựng danh sách lớp 6, ITMC lớp 6, Lịch sử), nhưng chỉ xu như các bạn học cùng.
       Dùng chung lop6.html, tiến độ lưu RIÊNG (store: tài liệu tien-do/lop6-zin, khoá máy vo-on-luyen-lop6-zin-v1); Tính nhanh lưu ở data/users/<nhà>/tinhnhanh-zin */
    { id: 'zin', name: 'Zin', av: '⚡', grade: 'Lớp 6', color: '#0891B2', soft: '#CFFAFE', light: '#22D3EE', app: 'lop6', store: 'lop6-zin', fam: false, words: 'thanhnghi' },
    { id: 'bi', name: 'Pi', av: '⚽', grade: 'Lớp 5', color: '#0284C7', soft: '#E0F2FE', light: '#38BDF8', app: 'lop5', fam: false, words: 'lop5' },
    { id: 'khoi', name: 'Khôi', av: '🦅', grade: 'Lớp 7', color: '#B45309', soft: '#FEF3C7', light: '#FBBF24', app: 'lop7', fam: false, words: 'lop7' },
    /* 🐺 Bá Chương (lớp 11), bố mẹ yêu cầu 27/12/2026: học tiếng Anh theo chương trình người lớn (nl: true, words 'nl') nhưng thuộc nhóm các bạn nhỏ (tre: true):
       ô trên trang chủ, Đấu trường tuần, danh sách trong Góc bố mẹ đều nằm với các bạn (BANK.bm). tu: ngày tạo hồ sơ, mốc đếm ngày tự vào nghỉ ngơi. */
    { id: 'bachuong', name: 'Bá Chương', av: '🐺', grade: 'Lớp 11', color: '#475569', soft: '#E8EDF5', light: '#94A3B8', fam: false, words: 'nl', nw: 10, nl: true, tre: true, tu: '2026-12-28' },
    /* 🧑 Người lớn học tiếng Anh (bố mẹ chốt 12/12/2026, phương án B): Định, Chi, Nhung. Chỉ học tiếng Anh ở tuvung.html với danh sách riêng
       words-nl.json (NGSL + từ nâng cao, 10 bậc), có bài kiểm tra đầu vào (chọn mục tiêu, tự chọn bậc, 150 câu từ + 50 câu ngữ pháp).
       Không sao (fam:false), xu y như các bé, nuôi thú và đấu thú với các bé; Đấu trường tuần RIÊNG của người lớn (nl: true, thidua.js grpOf). */
    { id: 'dinh', name: 'Định', av: '🦁', grade: 'Người lớn', color: '#0F766E', soft: '#CCFBF1', light: '#2DD4BF', fam: false, words: 'nl', nw: 10, nl: true },
    { id: 'chi', name: 'Chi', av: '🌺', grade: 'Người lớn', color: '#9D174D', soft: '#FCE7F3', light: '#F472B6', fam: false, words: 'nl', nw: 10, nl: true },
    { id: 'nhung', name: 'Nhung', av: '🌻', grade: 'Người lớn', color: '#A16207', soft: '#FEF9C3', light: '#FACC15', fam: false, words: 'nl', nw: 10, nl: true },
    { id: 'minh', name: 'Minh ku', av: '🐬', grade: 'Người lớn', color: '#1D4ED8', soft: '#DBEAFE', light: '#60A5FA', fam: false, words: 'nl', nw: 10, nl: true },   // 🧑 Minh (bố mẹ yêu cầu 13/12/2026): như 3 người lớn kia; 15/12/2026 đổi tên thành Minh ku
    { id: 'minhchop', name: 'Minh Chốp', av: '🦊', grade: 'Người lớn', color: '#6D28D9', soft: '#EDE9FE', light: '#A78BFA', fam: false, words: 'nl', nw: 10, nl: true }   // 🧑 Minh Chốp (bố mẹ yêu cầu 15/12/2026): như các người lớn kia
  ];
  KIDS[0].light = '#FB923C'; KIDS[1].light = '#4ADE80';
  var SRC = {
    vocab: { e: '📘', n: 'Từ vựng' },
    toan: { e: '🧮', n: 'Toán' },
    tv: { e: '📖', n: 'Tiếng Việt' },
    van: { e: '📚', n: 'Ngữ văn' },
    home: { e: '🏠', n: 'Bố mẹ thưởng / đổi quà' },
    cup: { e: '🏆', n: 'Đấu trường tuần' },
    itmc: { e: '🏅', n: 'Luyện thi ITMC' },
    tnc: { e: '🧠', n: 'Toán nâng cao' },
    tusach: { e: '📚', n: 'Tủ sách' },
    ls: { e: '📜', n: 'Lịch sử Việt Nam' },
    vt: { e: '👑', n: 'Vua tiếng Việt' },
    mn: { e: '🌷', n: 'Vườn ươm của bé' },
    px: { e: '🎁', n: 'Bố mẹ thưởng xu' },
    sx: { e: '🔄', n: 'Đổi sao lấy xu' }
  };
  /* 🪙 bố mẹ chốt 10/12/2026: Góc bố mẹ → Quản lý đấu thú cộng xu cho các bé (dòng src 'px', v = 0, k 'px<xu>');
     Đổi sao lấy xu (src 'sx', 1 sao = 3 xu) ĐÃ BỎ ở bản 0112 (bố mẹ yêu cầu 10/12/2026): không còn nút đổi; các dòng 'sx' cũ vẫn giữ để sao, xu đã có không đổi. Xu tính trong thidua.js (pxXu) */
  /* 🏅 Luyện thi Toán ITMC của Anh Phong (itmc.html, bố mẹ chốt 06/12/2026, "mức vừa"): luật riêng, KHÔNG tính vào giới hạn
     hằng ngày của Toán / Tiếng Việt; xu tính trong thidua.js (xpParts) theo xu[k]. Thưởng đến hết ngày thi end, sau đó vẫn luyện nhưng không thưởng.
     k: ir = luyện 10 câu, it = thi thử 30 câu (điểm theo cách chấm ITMC, % trên 175), ip = xong việc lộ trình trong ngày (key itmc|plan|ngày) */
  /* 🧮 Xu tính nhanh (cộng trừ nhanh, bảng cửu chương, nhân chia nhanh / tính nhanh) cho cả 6 bạn (bố mẹ chốt 06/12/2026; Anh Phong, Mun trước, cả nhóm cùng ngày).
     Chỉ xu, KHÔNG có sao (dòng ghi v = 0, src 'tn'); số xu nằm trong k: 'tnd<xu>' = thưởng hằng ngày (cộng chung tối đa cap xu/ngày),
     'tnm<xu>' = mốc một lần (key riêng, không trùng). Xu tính trong thidua.js (tnXu). Mốc đạt từ trước ngày bật vẫn trả một lần. */
  /* 👑 Vua tiếng Việt / Vua nhí (vuatv.html, anh chốt 15/12/2026): mỗi ngày 3 ván đạt có xu (ván nào cũng đúng từ 7/10: ván 1 +8, ván 2 và 3 +6, tối đa 20);
     Vua nhí (Sam, Soo) ván nào cũng chỉ cần 7/10. Mốc một lần theo tổng số ván có xu. Bảng vàng tuần MỘT BẢNG CHUNG cả bé và người lớn (khác đua cúp tuần),
     cần từ minR ván có xu trong tuần; xu hạng như đua tuần mới (rank) và rương như đua tuần (nuoithu.html vtDrops), hạng 1 thêm 3 mảnh rèn.
     Dòng sổ src 'vt', v 0: k 'vtx<xu>' xu, 'vtk<hạng>' rương hạng tuần, 'vts<số>' mảnh rèn; key 'vt|d|<ngày>|<1-3>', 'vt|m|<số ván>', 'vt|w|<thứ Hai>' (+'|r', '|s'). */
  /* 🪜 Toán, Tiếng Việt / Ngữ văn trên lớp chỉ còn XU (anh chốt 20–21/12/2026; muc.js): mỗi bài Mức 1, 2, 3 + Kiểm tra bài, thưởng lần đầu đạt từ 8/10.
     lv: xu lần đầu qua Mức 1/2/3; full: thêm khi 10/10 lần đầu ở một mức; kt: Kiểm tra bài lần đầu đạt (tích ✓ thuộc);
     de: đề chặng / đề cả chủ đề 20 câu [điểm đạt, xu]; de2: [điểm, xu thêm]; deWeek: số đề có thưởng mỗi tuần mỗi môn (mỗi ngày 1);
     ky: đề kì (Bài kiểm tra 30 câu theo giai đoạn) [điểm đạt trên 30, xu] lần đầu mỗi đề. apps: ứng dụng đang theo luật này; from: ngày bật.
     Dòng sổ src 'toan' / 'tv' / 'van', v 0, k 'mlx<xu>', key 'ml|…' (mỗi key một lần). Sao Toán/TV của Anh Phong thôi từ ngày bật (giữ sao phá kỉ lục tính nhanh). */
  var ML = { from: '2026-12-22', apps: ['lop1', 'lop2', 'lop3', 'lop5', 'lop6', 'lop7'], lv: [3, 5, 8], full: 2, kt: 10, de: [16, 15], de2: [19, 5], deWeek: 3, ky: [24, 30], pass: 0.8 };
  /* 📅 22/12/2026: tuần học trên lớp ở Hà Nội (QĐ 4286/QĐ-UBND: 35 tuần thực học, kì 1 có 18 tuần và xong trước 18/01, hết năm học trước 31/05). t1: thứ Hai tuần 1.
     nghi: thứ Hai của các tuần KHÔNG dạy bài mới, số tuần đứng yên: 11–17/01 (dự phòng, thi kì 1), 01–14/02/2027 (Tết, tạm tính vì Hà Nội chưa công bố). Trường báo khác thì chỉ sửa ở đây.
     thi: [tuần đầu, tuần cuối] có đề 30 câu trong Bài hôm nay ở mỗi giai đoạn (giữa kì 1, kì 1, giữa kì 2, kì 2); toan / tv: thứ trong tuần của đề (0 = Chủ nhật). */
  var LICH = { t1: '2026-09-07', nghi: ['2027-01-11', '2027-02-01', '2027-02-08'], thi: [[7, 9], [16, 18], [25, 27], [33, 35]], toan: [3, 6], tv: [4, 0] };
  /* 🧠 Toán nâng cao (toannc.html, anh chốt 19/12/2026; không trần ngày; 23/12/2026 mở thêm cho bạn học cùng, chỉ nhận phần xu, không sao):
     lv: lượt 10 câu lần đầu đạt ≥8/10 ở mức Cơ bản / Nâng cao / HSG; full: thêm khi 10/10; kt: kiểm tra chuyên đề lần đầu [sao, xu];
     de: đề chặng / đề cả vòng 20 câu [điểm đạt, sao, xu]; de2: [điểm, sao, xu] thêm khi 19–20/20; week: số đề có thưởng mỗi tuần (mỗi ngày 1).
     Dòng sổ src 'tnc', k 'tncx<xu>'. 📚 Tủ sách (tusach.html): src 'tusach', k 'tsx<xu>', luật ghi trong tệp. */
  var TNC = { lv: [4, 6, 8], full: 2, kt: [10, 20], de: [16, 15, 30], de2: [19, 5, 10], week: 5 };
  var VT = { day: [8, 6, 6], pass: [7, 7, 7], passMN: 7, cap: 20, miles: [[20, 20], [60, 30], [150, 50], [300, 100]], rank: [100, 80, 65, 50, 40, 30, 30, 30, 30, 30], minR: 5, from: '2026-12-14', shard1: 3, top: 12, topFrom: '2026-12-21' };
  /* Điểm Bảng vàng của một người trong tuần bắt đầu thứ Hai w ('YYYY-MM-DD'), dùng chung cho vuatv.html và trang chủ.
     Từ tuần topFrom (anh chốt 27/12/2026): tổng điểm VT.top ván cao nhất tuần, tính MỌI ván chơi hết 10 câu, kể cả ván chơi thêm; tuần trước đó: mọi ván có xu.
     s.d[ngày][1..3] = ván có xu {s, c, t}; s.x[ngày][t] = điểm mọi ván (cùng t là cùng một ván). Trả p điểm, r số ván có xu (xét đủ minR), n số ván được cộng điểm. */
  function vtWeek(s, w) {
    var a = w.split('-'), pts = [], r = 0;
    for (var i = 0; i < 7; i++) {
      var day = ymd(new Date(+a[0], a[1] - 1, +a[2] + i)), d = ((s && s.d) || {})[day] || {}, x = ((s && s.x) || {})[day] || {}, seen = {}, k;
      for (k in d) if (+k >= 1 && +k <= 3) { r++; pts.push(+d[k].s || 0); if (d[k].t) seen[d[k].t] = 1; }
      if (w >= VT.topFrom) for (k in x) if (!seen[k]) pts.push(+x[k] || 0);
    }
    if (w >= VT.topFrom) pts = pts.sort(function (m, n) { return n - m; }).slice(0, VT.top);
    return { p: pts.reduce(function (m, n) { return m + n; }, 0), r: r, n: pts.length };
  }
  var TN = { kids: ['anhphong', 'thanhnghi', 'hung', 'moon', 'su', 'zin', 'bi', 'khoi'], cap: 10, good: 2, great: 4, rec: 2, table: 10, all: 30, level: 10 };
  /* 12/12/2026: mở cho Mun (lớp 3, chỉ xu) và Thanh Nghị (lớp 6, sao như Anh Phong, bố mẹ chốt) — nội dung itmc-l3.js / itmc-l6.js.
     end: ngày thi của Anh Phong (để hiện chữ); ends[kid]: hết thưởng (không có = thưởng mãi); starEnds[kid]: hết sao, vẫn còn xu. */
  /* 🌱 Bạn mới (bố mẹ chốt 12/12/2026 khi thêm Su): tính từ ngày from, 7 ngày đầu mọi xu kiếm được ×2, 7 ngày sau ×1,5
     (đến 13/12: xu học bài, rương, chuỗi, hạng tuần, Lịch sử, ITMC, tính nhanh, xu thắng trận; từ 14/12 chỉ bài tính cúp đua tuần, xem nbCupFrom; không nhân xu bố mẹ cộng).
     Quà chào mừng một lần: gift xu + 1 rương đồ độ hiếm chest [thấp, cao] (2 = Hiếm, 3 = Sử thi), mở trong 🐾 Nuôi thú. */
  /* 🔁 Học lại (bố mẹ chốt 12/12/2026): Hưng, Pi, Khôi nếu học lại cũng được y như bạn mới; không có from mà có after:
     ngày bắt đầu = ngày đầu tiên bé học (xong tiếng Anh / môn lớp / có bài làm tốt) từ ngày after trở đi (thidua.js tính, BANK._nkAuto).
     15/12/2026 bố mẹ chốt: từ nay không còn quà bắt đầu lại. Ai đã được (bắt đầu học lại đến ngày until) giữ trọn quà, xu ×2 / ×1,5 của lần này;
     bắt đầu sau until thì không có gì. Không thêm bạn học lại mới vào NEWKID nữa, chỉ bạn mới học lần đầu. */
  var NEWKID = { su: { from: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    hung: { after: '2026-12-12', until: '2026-12-15', back: true, x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    bi: { after: '2026-12-12', until: '2026-12-15', back: true, x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    khoi: { after: '2026-12-12', until: '2026-12-15', back: true, x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    sam: { after: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    soo: { after: '2026-12-13', x2: 7, x15: 7, gift: 500, chest: [2, 3] },   // 🐰 Soo (13/12/2026): như Sam
    zin: { after: '2026-12-13', x2: 7, x15: 7, gift: 500, chest: [2, 3] },   // ⚡ Zin (13/12/2026): bạn mới như Su, Sam
    bachuong: { after: '2026-12-27', x2: 7, x15: 7, gift: 500, chest: [2, 3] },   // 🐺 Bá Chương (27/12/2026): bạn mới như Zin, Soo
    /* 🧑 người lớn (bố mẹ chốt 12/12/2026): khởi đầu như Sam và Su, tính từ ngày đầu tiên người đó học xong */
    dinh: { after: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    chi: { after: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    nhung: { after: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    minh: { after: '2026-12-13', x2: 7, x15: 7, gift: 500, chest: [2, 3] },
    minhchop: { after: '2026-12-15', x2: 7, x15: 7, gift: 500, chest: [2, 3] } };   // 🌷 Sam: bắt đầu tính 14 ngày từ ngày đầu tiên Sam học (bố mẹ chốt 12/12/2026)
  /* 😴 Các bạn đang nghỉ ngơi (bố mẹ chọn phương án A 12/12/2026): bạn đang nghỉ không hiện trên màn chính, Đấu trường tuần,
     Sân chơi, danh sách đấu thú; dữ liệu, xu, thú giữ nguyên. Màn chính có dòng "😴 Các bạn đang nghỉ ngơi", bé bấm "Con học lại!" là hiện lại.
     - init: Hưng, Pi, Khôi vào nghỉ từ 12/12 (bố mẹ chọn). Bạn khác (trừ never) tự vào nghỉ khi days ngày liền không học
       (đếm từ ngày học gần nhất / ngày bấm quay lại / ngày base, lấy ngày muộn nhất). Đang nghỉ mà học lại (ngày sau ngày vào nghỉ) thì tự ra.
     - Trạng thái bé bấm / bố mẹ chỉnh lưu ở doc: {<bé>: {s: 'nghi'|'hoc', d: 'YYYY-MM-DD', by: 'be'|'bm', t}} (gộp theo từng bé).
     - thidua.js tính danh sách đang nghỉ (cần dữ liệu học) rồi lưu ở máy (key) để mọi trang (Sân chơi, Nuôi thú) đọc ngay. */
  var REST = { days: 10, base: '2026-12-12', never: ['anhphong', 'thanhnghi'], init: { hung: '2026-12-12', bi: '2026-12-12', khoi: '2026-12-12' }, key: 'portal_rest_v1', doc: 'thu-cung/_nghi' };
  var ITMC = {
    end: '2026-12-20',
    kids: [], stars: [], ends: {}, starEnds: {},   /* 23/12/2026 anh chọn: Zin, Mun, Su cũng sang Toán nâng cao, không còn bạn nào học ITMC. 20/12/2026 anh chốt: Anh Phong, Thanh Nghị thôi ITMC, sang Toán nâng cao + Tủ sách (dòng sổ ITMC cũ giữ nguyên) */
    round: { steps: [[100, 2], [90, 1]], cap: 4 },
    exam: { steps: [[70, 5], [60, 3], [50, 1]], cap: 1 },
    plan: { v: 2 },
    /* 🪙 Xu ITMC (bố mẹ chọn phương án A "Cố gắng là có xu" 09/12/2026, sao giữ nguyên): từ ngày xuFrom xu ghi thành dòng riêng
       src 'itmc', v = 0, k 'ix<xu>' (thidua.js → itmcXu); trước ngày đó tính theo xuOld trên dòng sao.
       xr: lượt 10 câu theo % đúng (tối đa xrCap lượt có xu/ngày, tính riêng với 4 lượt có sao); xe: thi thử theo % điểm (1 lần/ngày,
       lần sau điểm cao hơn thì bù phần chênh); xp: xong lộ trình ngày. xu: mức cao nhất mỗi loại (để hiện chữ).
       11/12/2026 bố mẹ tăng xu (bản 0116): lượt 10 câu gấp đôi, thi thử +50% (làm tròn 23/45/75), xong lộ trình mỗi ngày 30. */
    xu: { ir: 20, it: 75, ip: 30 },
    xuFrom: '2026-12-09', xuOld: { ir: 2, it: 10, ip: 10 },
    xr: [[100, 20], [90, 16], [80, 12], [60, 8]], xrCap: 4,
    xe: [[70, 75], [50, 45], [30, 23]],
    xp: 30,
    /* ⚡ Luyện thi cấp tốc 20 câu (bố mẹ chốt 15/12/2026): riêng Anh Phong 16–19/12; đúng từ 12/14/16 câu +20/30/50 xu, 2 lần/ngày có xu, không có sao */
    fast: { kids: ['anhphong'], from: '2026-12-15', to: '2026-12-19' },
    xf: [[16, 50], [14, 30], [12, 20]], xfCap: 2,
    /* 🪙 anh chốt 18/12/2026: Anh Phong không giới hạn số bài ITMC có xu (bỏ xrCap, xfCap, thi thử 1 lần/ngày); sao giữ giới hạn cũ */
    xuFree: ['anhphong']
  };
  /* Quy tắc nhận sao cho Toán – Tiếng Việt – Ngữ văn.
     cap: số lần tối đa có sao trong một ngày (tính chung các môn của ứng dụng đó) */
  var RULES = {
    anhphong: {
      round: { min: 10, steps: [[100, 2], [90, 1]], cap: 4, label: 'Luyện một bài (từ 10 câu)' },
      first: { pct: 90, v: 2, label: 'Lần đầu đạt từ 90% ở một bài' },
      test: { min: 10, steps: [[95, 5], [90, 3], [80, 1]], cap: 1, label: 'Bài kiểm tra' },
      drill: { v: 1, cap: 2, label: 'Phá kỉ lục tính nhẩm / bảng cửu chương' }
    },
    thanhnghi: {
      round: { min: 10, steps: [[100, 2], [90, 1]], cap: 4, label: 'Luyện tập 10 câu' },
      review: { min: 10, steps: [[90, 2]], cap: 1, label: 'Ôn tập đến hạn (từ 10 câu)' },
      fix: { min: 5, v: 1, cap: 1, label: 'Sửa đúng từ 5 câu trong Sổ lỗi sai' },
      lesson: { v: 3, label: 'Hoàn thành một bài học (lần đầu)' },
      test: { min: 20, steps: [[98, 5], [94, 3], [90, 1]], cap: 1, label: 'Bài kiểm tra (từ 20 câu)' },
      write: { min: 2, max: 10, label: 'Bài viết được bố mẹ chấm' },
      drill: { v: 1, cap: 2, label: 'Phá kỉ lục tính nhanh' }   // bố mẹ chốt 06/12/2026: như Anh Phong
    }
  };
  function stepStars(steps, pct) { for (var i = 0; i < steps.length; i++) if (pct >= steps[i][0]) return steps[i][1]; return 0; }
  function pad(n) { return String(n).padStart(2, '0'); }
  function ymd(t) { var d = t ? new Date(t) : new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  /* số tuần trên lớp (trước tuần 1 thì ≤ 0, hết năm học thì > 35); đề thi thử hôm nay của môn: số giai đoạn 0–3, không có thì -1 */
  function tuan() { var k = ymd(), dn = function (x) { return Date.UTC(+x.slice(0, 4), +x.slice(5, 7) - 1, +x.slice(8, 10)) / 864e5; };
    return Math.floor((dn(k) - dn(LICH.t1)) / 7) + 1 - LICH.nghi.filter(function (m) { return m <= k; }).length; }
  function thi(s) { var w = tuan(); return LICH[s === 'toan' ? 'toan' : 'tv'].indexOf(new Date().getDay()) < 0 ? -1 : LICH.thi.findIndex(function (x) { return w >= x[0] && w <= x[1]; }); }
  function muaThi() { var w = tuan(); return LICH.thi.findIndex(function (x) { return w >= x[0] && w <= x[1]; }); }   /* 30/12/2026: đang trong mấy tuần sắp thi (0–3), không thì -1 */
  function rid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  /* 16/12/2026 (Đợt 2): dòng thưởng có key (lần đầu, mốc, rương...) dùng mã cố định suy từ key, nên hai máy cùng ghi một phần thưởng
     trước khi kịp đồng bộ chỉ thành MỘT dòng (trước đây mỗi máy một mã ngẫu nhiên, có thể nhận đôi) */
  function kid53(str) { var h1 = 0xdeadbeef, h2 = 0x41c6ce57; for (var i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909); return 'k' + (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }

  var CACHE_KEY = 'bank_ext_cache_v1';
  /* 31/12/2026: bộ nhớ của trình duyệt có hạn (iPad, iPhone khoảng 2,6 triệu chữ; nhà mình đã dùng hơn nửa, mỗi ngày thêm). Đầy thì bài vừa làm không ghi được vào máy, tắt trang lúc mất mạng là mất.
     Nay đầy thì bỏ các bản chép chỉ để hiện nhanh (kho vẫn giữ đủ, lần sau tải lại) rồi ghi tiếp. */
  try {
    var ghiGoc = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      try { return ghiGoc.call(this, k, v); } catch (e) {
        if (this !== window.localStorage) throw e;
        var bo = [CACHE_KEY, 'thu_hien_v1'];
        for (var i = 0; i < bo.length; i++) if (bo[i] !== k && this.getItem(bo[i]) != null) { this.removeItem(bo[i]); try { return ghiGoc.call(this, k, v); } catch (e2) { } }
        throw e;
      }
    };
  } catch (e) { }
  var cache = {};   // id -> dòng sao (Toán/TV/Văn), mỗi bé một ngăn
  KIDS.forEach(function (k) { cache[k.id] = {}; });
  var pending = {}, unsure = {};                  // id -> dòng chưa lên kho; unsure: dòng cần hỏi máy chủ trước khi ghi (25/12/2026)
  /* 17/12/2026 (rà soát giả lập 1 tuần): lưu dòng chưa lên kho vào máy — trước đây chỉ giữ trong bộ nhớ, tải lại trang lúc đang gửi thì mất dòng xu/sao */
  var BKP_KEY = 'bank_pending_v1';
  try { var bp = JSON.parse(localStorage.getItem(BKP_KEY) || '{}') || {}; Object.keys(bp).forEach(function (p) { var e = bp[p], kid = p.split('/')[0]; if (e && e.id && KIDS.some(function (k) { return k.id === kid; })) { pending[p] = e; if (e.key && !e.void) unsure[p] = 1; } }); } catch (e) { }
  function savePending() { try { var ks = Object.keys(pending); if (ks.length) localStorage.setItem(BKP_KEY, JSON.stringify(pending)); else localStorage.removeItem(BKP_KEY); } catch (e) { } }
  var vocab = { anhphong: null, thanhnghi: null };// {bal, led} của Học từ vựng (đọc từ kho)
  try { var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); if (c && c.anhphong) { cache = c; KIDS.forEach(function (k) { if (!cache[k.id]) cache[k.id] = {}; }); } } catch (e) { }
  /* 14/12/2026 (rà soát lần 4): gom các lần lưu bản sao kho sao — lúc mở trang mỗi bạn báo 2–3 lần, trước đây mỗi lần chép lại cả bản (~100 KB) */
  Object.keys(pending).forEach(function (p) { var kid = p.split('/')[0], e = pending[p]; if (cache[kid]) cache[kid][e.id] = e; });
  var cacheT = 0;
  var xV = 0, xL = {};
  function saveCacheNow() { clearTimeout(cacheT); cacheT = 0; try { localStorage.setItem(CACHE_KEY, JSON.stringify(cache)); } catch (e) { } }
  function saveCache() { if (!cacheT) cacheT = setTimeout(saveCacheNow, 600); }
  try { window.addEventListener('pagehide', function () { if (cacheT) saveCacheNow(); }); } catch (e) { }

  /* ---------- 📋 NHẬT KÝ TOÀN DIỆN (bố mẹ yêu cầu 23/11/2026) ----------
     Mỗi thay đổi (sao, xu, lượt học, thú, đồ, đồng bộ, bố mẹ chỉnh) là MỘT tài liệu riêng: nhatky/<bé>/e/<mã>,
     chỉ thêm, không sửa, nên nhiều máy cùng ghi không đè nhau. Mã (vd. NK-MWQ3ZK8A1B2C) dùng để tra cứu, khôi phục sau này. */
  var NKP_KEY = 'nhatky_pending_v1', nkp = {}, nkSent = {}, bkSent = {}, bkAt = {}, bkRetry = 0;   // nkSent/bkSent: dòng đang gửi dở (sửa 0064)
  try { nkp = JSON.parse(localStorage.getItem(NKP_KEY) || '{}') || {}; } catch (e) { nkp = {}; }
  function saveNkp() { try { localStorage.setItem(NKP_KEY, JSON.stringify(nkp)); } catch (e) { } }
  var DEV = (function () {   // tên máy: iPad / iPhone / máy tính… kèm 4 ký tự riêng (dùng chung với Nuôi thú)
    var d = null; try { d = JSON.parse(localStorage.getItem('thu_dev') || 'null'); } catch (e) { }
    if (d) return d;
    var u = navigator.userAgent || '', n = /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /iPhone/.test(u) ? 'iPhone' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Máy tính Windows' : /Mac/.test(u) ? 'Máy Mac' : 'Máy khác';
    d = n + ' #' + Math.random().toString(36).slice(2, 6); try { localStorage.setItem('thu_dev', JSON.stringify(d)); } catch (e) { }
    return d;
  })();

  /* 🚻 NAM / NỮ CHUNG (bố mẹ chọn phương án A 13/12/2026): Góc bố mẹ › Cài đặt › Các con › "Nam hay nữ".
     Mặc định: bé có girl:true là nữ, bé khác là nam, người lớn chưa chọn (dùng bộ nam người lớn như trước).
     Bố mẹ chọn thì lưu ở thu-cung/_gioitinh ({<id>: {g:'m'|'f', t}}), mọi máy theo. Chỉ đổi phần nhìn thấy (tên, khung, hình thú),
     điều kiện, điểm, sức mạnh giữ nguyên. 4 bộ: b bé trai, g bé gái, na nam người lớn, nf nữ người lớn. */
  var GT = { key: 'portal_gt_v1', doc: 'thu-cung/_gioitinh', m: {} };
  try { GT.m = JSON.parse(localStorage.getItem(GT.key) || '{}') || {}; } catch (e) { GT.m = {}; }
  var TNM = {
    b: { r1: ['🐣', 'Tân Binh Học Tập'], r2: ['🧭', 'Nhà Thám Hiểm Nhí'], r3: ['⚔️', 'Chiến Binh Chăm Chỉ'], r4: ['🛡️', 'Hiệp Sĩ Tri Thức'], r5: ['🦁', 'Đại Kiện Tướng'], r6: ['🧙', 'Bậc Thầy Ngôn Ngữ'],
      r7: ['👑', 'Huyền Thoại Học Đường'], r8: ['🔥', 'Chiến Tướng Tri Thức'], r9: ['📜', 'Đại Hiền Giả'], r10: ['🌠', 'Thánh Học Đường'], r11: ['🐉', 'Chúa Tể Tri Thức'], r12: ['🌌', 'Thần Thoại Học Tập'],
      sp_m500: ['📚', 'Nhà Bác Học Từ Vựng'], sp_s30: ['🔥', 'Ngọn Lửa Không Tắt'], sp_p50x5: ['🎯', 'Xạ Thủ Thần Sầu'], sp_lst5: ['🎧', 'Tai Nghe Vàng'], sp_w12: ['🗓️', 'Người Kỷ Luật Thép'],
      sp_trip: ['🗺️', 'Nhà Lữ Hành Vĩ Đại'], sp_all: ['🌟', 'Toàn Năng'], sp_mt: ['🧠', 'Bộ Óc Số Học'], sp_mv: ['📜', 'Nhà Thông Thái'], sp_3: ['🌟', 'Tam Tài'],
      sp_aw5: ['🐉', 'Chủ Nhân Thần Thú'], sp_td: ['🏰', 'Người Giữ Thành Bất Bại'], sp_ls: ['🏯', 'Sử Gia Huyền Thoại'] },
    g: { r1: ['🌸', 'Nụ Hoa Học Tập'], r2: ['🦋', 'Cô Bé Thám Hiểm'], r3: ['🏹', 'Nữ Cung Thủ Chăm Chỉ'], r4: ['🌹', 'Nữ Hiệp Sĩ Tri Thức'], r5: ['🦢', 'Nữ Kiện Tướng'], r6: ['🧚', 'Tiên Nữ Ngôn Ngữ'],
      r7: ['👸', 'Công Chúa Học Đường'], r8: ['🌺', 'Nữ Tướng Tri Thức'], r9: ['🔮', 'Nữ Hiền Triết'], r10: ['🌙', 'Nguyệt Nữ Học Đường'], r11: ['💎', 'Nữ Hoàng Tri Thức'], r12: ['🌌', 'Nữ Thần Học Tập'],
      sp_m500: ['📚', 'Nữ Bác Học Từ Vựng'], sp_s30: ['🌷', 'Đóa Hoa Không Tàn'], sp_p50x5: ['🎯', 'Nữ Xạ Thủ Thần Sầu'], sp_lst5: ['🐦', 'Đôi Tai Họa Mi'], sp_w12: ['💎', 'Cô Gái Kỷ Luật Kim Cương'],
      sp_trip: ['🗺️', 'Nữ Lữ Hành Vĩ Đại'], sp_all: ['🌟', 'Nàng Toàn Năng'], sp_mt: ['🧠', 'Nữ Thần Số Học'], sp_mv: ['📜', 'Nàng Thông Thái'], sp_3: ['🌟', 'Tam Tài Giai Nhân'],
      sp_aw5: ['🦄', 'Nữ Chủ Nhân Thần Thú'], sp_td: ['🏰', 'Nữ Tướng Giữ Thành'], sp_ls: ['🏯', 'Nữ Sử Gia Huyền Thoại'],
      xqq: ['👑', 'Nữ Hoàng Tuần'], xa2: ['❄️', 'Pha Lê Tuyết'], xa3: ['🔮', 'Hoa Tím Huyền Ảo'], xa4: ['🌟', 'Hoa Hồng Hoàng Kim'],
      f: { 2: 'Hồng phấn', 3: 'Bạc ngọc trai', 4: 'Vàng hồng lấp lánh', 5: 'Nền hồng tỏa sáng', 6: 'Kim cương tím', 7: 'Vương miện cầu vồng', 8: 'Hoa Hồng Lửa', 10: 'Ánh Trăng Thiên Hà', 11: 'Thiên Nga Hoàng Kim', 12: 'Nữ Thần Ánh Sao' } },
    na: { r1: ['🌱', 'Người Mới Bắt Đầu'], r2: ['🧭', 'Nhà Thám Hiểm Tri Thức'], r3: ['📘', 'Người Học Bền Bỉ'], r4: ['🛡️', 'Hiệp Sĩ Ngôn Ngữ'], r5: ['🎯', 'Chuyên Viên Tiếng Anh'], r6: ['🎓', 'Học Giả Ngôn Ngữ'],
      r7: ['🏛️', 'Nhà Thông Thái Ngôn Ngữ'], r8: ['🔥', 'Chuyên Gia Ngôn Ngữ'], r9: ['📜', 'Đại Học Giả'], r10: ['🌠', 'Giáo Sư Ngôn Ngữ'], r11: ['🐉', 'Đại Sư Tri Thức'], r12: ['🌌', 'Huyền Thoại Ngôn Ngữ'],
      sp_m500: ['📚', 'Từ Điển Sống'],
      f: { 4: 'Bạc xanh đậm', 5: 'Bạch kim tỏa sáng', 6: 'Pha lê băng' } },
    nf: { r1: ['🌸', 'Người Mới Bắt Đầu'], r2: ['🦋', 'Lữ Khách Tri Thức'], r3: ['📗', 'Người Học Bền Bỉ'], r4: ['🌹', 'Nữ Hiệp Ngôn Ngữ'], r5: ['🎯', 'Nữ Chuyên Viên Tiếng Anh'], r6: ['🎓', 'Nữ Học Giả'],
      r7: ['🏛️', 'Nữ Thông Thái'], r8: ['🌺', 'Nữ Chuyên Gia Ngôn Ngữ'], r9: ['🔮', 'Nữ Hiền Triết'], r10: ['🌙', 'Nữ Giáo Sư Ngôn Ngữ'], r11: ['💎', 'Nữ Đại Sư Tri Thức'], r12: ['🌌', 'Nữ Huyền Thoại Ngôn Ngữ'],
      sp_m500: ['📚', 'Nữ Từ Điển Sống'], sp_s30: ['🌷', 'Đóa Hoa Không Tàn'], sp_p50x5: ['🎯', 'Nữ Xạ Thủ Thần Sầu'], sp_lst5: ['🐦', 'Đôi Tai Họa Mi'], sp_w12: ['💎', 'Kỷ Luật Kim Cương'],
      sp_trip: ['🗺️', 'Nữ Lữ Hành Vĩ Đại'], sp_all: ['🌟', 'Nữ Toàn Năng'], sp_aw5: ['🦄', 'Nữ Chủ Nhân Thần Thú'], sp_td: ['🏰', 'Nữ Tướng Giữ Thành'], sp_ls: ['🏯', 'Nữ Sử Gia Huyền Thoại'],
      f: { 2: 'Viền hồng đào', 3: 'Ngọc trai', 4: 'Vàng hồng', 5: 'Sâm panh tỏa sáng', 6: 'Pha lê hồng' } }
  };
  TNM.nf.f = Object.assign({}, TNM.g.f, TNM.nf.f); ['xqq', 'xa2', 'xa3', 'xa4'].forEach(function (x) { TNM.nf[x] = TNM.g[x]; });
  var TNREV = {}; Object.keys(TNM).forEach(function (s) { Object.keys(TNM[s]).forEach(function (id) { if (id !== 'f' && !/^x/.test(id)) TNREV[TNM[s][id][1]] = id; }); });
  var listeners = [], PIN = null, PINDEF = '5789', PINBIET = false;
  try { PIN = localStorage.getItem('portal_pin_c') || null; } catch (e) { }
  /* 🗂️ DANH MỤC CHỖ LƯU TIẾN ĐỘ (Đợt 3 tối ưu, 16/12/2026): một nơi duy nhất cho bảng thi đua (thidua.js), Theo dõi học tập và Sao lưu (index.html).
     Ứng dụng kiểu Vở Vui (lớp 1, 2, 3, 5, 7): [tên tài liệu dưới data/users/gia-dinh/, khoá lưu trên máy]. Thêm ứng dụng mới thì thêm một dòng ở đây.
     Lớp 6 kiểu riêng: tien-do/hoc-sinh (Thanh Nghị) và tien-do/<store> của bé có app 'lop6' và store riêng. */
  var PROG = { lop1: ['lop1', 'vovui-lop1-sync-v4'], lop2: ['sync', 'vovui-lop2-sync-v4'], lop3: ['lop3', 'vovui-lop3-sync-v4'], 'lop3-su': ['lop3-su', 'vovui-lop3-su-sync-v4'], lop5: ['lop5', 'vovui-lop5-sync-v4'], lop7: ['lop7', 'vovui-lop7-sync-v4'] };
  var PROG6 = KIDS.filter(function (k) { return k.app === 'lop6' && k.store; }).map(function (k) { return k.store; });
  var B = {
    PROG: PROG, PROG6: PROG6,
    KIDS: KIDS, SRC: SRC, RULES: RULES, ITMC: ITMC, ML: ML, LICH: LICH, tuan: tuan, thi: thi, muaThi: muaThi, TNC: TNC, TN: TN, VT: VT, vtWeek: vtWeek, ymd: ymd, stepStars: stepStars,
    REST: REST,
    /* 😴 danh sách bạn đang nghỉ (đã tính, lưu ở máy); chưa tính lần nào thì theo trạng thái đã lưu + init */
    restInfo: function () { var o = null; try { o = JSON.parse(localStorage.getItem(REST.key) || 'null'); } catch (e) { }
      if (o && Array.isArray(o.ids)) return o;
      var ng = (o && o.ng) || {}, ids = Object.keys(REST.init).filter(function (k) { var r = ng[k]; return !r || r.s === 'nghi'; });
      Object.keys(ng).forEach(function (k) { if (ng[k] && ng[k].s === 'nghi' && ids.indexOf(k) < 0 && REST.never.indexOf(k) < 0) ids.push(k); });
      return { ids: ids, ng: ng, why: {} }; },
    resting: function (id) { return REST.never.indexOf(id) < 0 && B.restInfo().ids.indexOf(id) >= 0; },
    activeKids: function () { return KIDS.filter(function (k) { return !B.resting(k.id); }); },
    _restSave: function (o) { try { localStorage.setItem(REST.key, JSON.stringify(o)); } catch (e) { } },
    db: null, state: 'loading', pinSet: false,
    pin: function () { return PIN; },
    /* 🔑 28/12/2026: mã vào Góc bố mẹ đổi được (sync/vocab_pin, máy nhớ ở portal_pin_c để mất mạng vẫn đúng mã mới). Mọi chỗ hỏi mã đều qua pinThu:
       sai 5 lần thì khoá 1 phút, sai tiếp khoá 5, 15, 60 phút (đếm riêng từng máy, portal_pin_sai) */
    pinDau: function () { return PINBIET && (!PIN || PIN === PINDEF); },   // còn dùng mã ban đầu
    pinCho: function () { var s = pinSai(); return Math.max(0, (+s.den || 0) - Date.now()); },
    pinThu: function (v, ok) {   // ok: chỗ gọi tự xét (quên mã)
      if (B.pinCho() > 0) return false;
      if (ok == null) ok = String(v || '') === (PIN || PINDEF);
      if (ok) { try { localStorage.removeItem('portal_pin_sai'); } catch (e) { } return true; }
      if (ok === false && !String(v || '')) return false;
      var s = pinSai(); s.n = (+s.n || 0) + 1; if (s.n >= 5) s.den = Date.now() + [1, 5, 15, 60][Math.min(3, s.n - 5)] * 6e4;
      try { localStorage.setItem('portal_pin_sai', JSON.stringify(s)); } catch (e) { }
      if (s.n >= 5) B.log('_bm', 'adj', '🔒 Có người nhập sai mã Góc bố mẹ ' + s.n + ' lần trên một máy', { app: 'home', x: { k: '', sai: s.n } });
      return false;
    },
    pinLoi: function () { var c = B.pinCho(), n = +pinSai().n || 0; return c > 0 ? 'Đã nhập sai ' + n + ' lần. Thử lại sau ' + Math.ceil(c / 6e4) + ' phút.' : 'Mã chưa đúng' + (n >= 2 && n < 5 ? ', còn ' + (5 - n) + ' lần thử' : ''); },
    pinDat: function (v) {
      if (!B.db) return Promise.resolve(false); v = String(v);
      return B.db.doc('sync/vocab_pin').set({ v: JSON.stringify(v), t: Date.now(), d: 'bm' }).then(function () { pinNho(v); return true; }, function () { return false; });
    },
    kid: function (id) { return KIDS.filter(function (k) { return k.id === id; })[0] || null; },
    /* 🚻 'm' nam, 'f' nữ, '' người lớn chưa chọn (13/12/2026) */
    gender: function (id) { var k = KIDS.filter(function (x) { return x.id === id; })[0]; if (!k) return ''; var o = GT.m[id], g = o && (o.g || o);
      return g === 'm' || g === 'f' ? g : k.girl ? 'f' : k.nl ? '' : 'm'; },
    girl: function (id) { return B.gender(id) === 'f'; },   // 🌸 nữ: dùng bộ tên, khung, ảnh nữ tính (12/12/2026; từ 13/12 theo thiết lập Nam/Nữ của bố mẹ)
    /* bộ danh hiệu, khung, thú của người này: b bé trai, g bé gái, na nam người lớn, nf nữ người lớn */
    tset: function (id) { var k = B.kid(id), f = B.girl(id); return k && k.nl ? (f ? 'nf' : 'na') : (f ? 'g' : 'b'); },
    TNM: TNM,
    /* [biểu tượng, tên] của danh hiệu (r1…r12, sp_…, viền x…) theo bộ s; bộ không đặt riêng thì lấy bộ bé cùng giới, rồi bộ chung */
    tname: function (s, id) { var o = TNM[s] || TNM.b; return o[id] || (s === 'nf' && TNM.g[id]) || TNM.b[id] || null; },
    gtSet: function (id, g) {
      GT.m[id] = { g: g, t: Date.now() }; try { localStorage.setItem(GT.key, JSON.stringify(GT.m)); } catch (e) { }
      B._emit(); if (!B.db) return Promise.resolve(false);
      var x = {}; x[id] = GT.m[id];
      try { return B.db.doc(GT.doc).set(x, { merge: true }).then(function () { return true; }, function () { return false; }); } catch (e) { return Promise.resolve(false); }
    },
    gtChosen: function (id) { var o = GT.m[id]; return !!(o && (o.g === 'm' || o.g === 'f')); },
    mn: function (id) { var k = KIDS.filter(function (x) { return x.id === id; })[0]; return !!(k && k.mn); },
    nl: function (id) { var k = KIDS.filter(function (x) { return x.id === id; })[0]; return !!(k && k.nl); },   // 🧑 người lớn học tiếng Anh: Đấu trường riêng   // 🌷 bé mầm non (Sam): học ở mamnon.html
    bm: function (id) { var k = B.kid(id); return !!(k && k.nl && !k.tre); },   // thuộc nhóm người lớn (Đấu trường bố mẹ); nl là học chương trình người lớn, Bá Chương nl mà không bm
    fam: function (id) { var k = B.kid(id); return !k || k.fam !== false; },   // bé nhà mình (có sao thưởng)
    /* 🏅 ITMC: bé có thưởng ngày t không / có sao không (12/12/2026) */
    NEWKID: NEWKID,
    /* 🏆 bố mẹ chốt 13/12/2026: từ ngày này hệ số ×2 / ×1,5 chỉ nhân xu bài học tính cúp đua tuần (tiếng Anh, Toán/TV/Văn, Hôm nay bận, bài làm tốt; Sam: trạm Vườn ươm, chuyên cần, đủ 4 trạm).
       KHÔNG nhân: rương báu, chuỗi ngày, mốc thuộc chắc, xu hạng tuần, ITMC, Lịch sử (cả Đại khảo), tính nhanh, xu thắng trận Nuôi thú, Truyện cổ tích và mốc của Sam. Ngày trước đó giữ cách cũ để xu đã có không giảm. */
    nbCupFrom: '2026-12-14',
    newKid: function (kid) { return NEWKID[kid] || null; },
    /* hệ số xu bạn mới của ngày t ('YYYY-MM-DD'): 2 / 1.5 / 1 */
    /* ngày bắt đầu tính quà bạn mới / học lại; null = chưa bắt đầu (bé học lại chưa học buổi nào) */
    nkStart: function (kid) { var N = NEWKID[kid]; if (!N) return null; if (N.from) return N.from; try { var s = (B._nkAuto && B._nkAuto(kid, N.after)) || null; return s && N.until && s > N.until ? null : s; } catch (e) { return null; } },   // until (15/12/2026): bắt đầu sau ngày này thì không có quà, không nhân xu
    xuMul: function (kid, t) { var N = NEWKID[kid], f = B.nkStart(kid); if (!N || !f) return 1; t = t || ymd(); if (t < f) return 1;
      var a = f.split('-').map(Number), b = t.split('-').map(Number), d = Math.round((new Date(b[0], b[1] - 1, b[2]) - new Date(a[0], a[1] - 1, a[2])) / 864e5);
      return d < N.x2 ? 2 : d < N.x2 + N.x15 ? 1.5 : 1; },
    itmcOn: function (kid, t) { t = t || ymd(); var e = ITMC.ends && ITMC.ends[kid]; return ITMC.kids.indexOf(kid) >= 0 && (!e || t <= e); },
    itmcStar: function (kid, t) { t = t || ymd(); var e = ITMC.starEnds && ITMC.starEnds[kid]; return B.itmcOn(kid, t) && B.fam(kid) && ITMC.stars.indexOf(kid) >= 0 && (!e || t <= e); },
    /* gom (26/12/2026): báo dồn dập lúc mở (mỗi bạn vài lần) thì màn chỉ vẽ lại một lần sau <gom> ms */
    onChange: function (f, gom) { var h = 0; listeners.push(gom ? function () { if (!h) h = setTimeout(function () { h = 0; f(); }, gom); } : f); },
    _emit: function () { xV++; listeners.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); },
    /* các dòng sao Toán/TV/Văn còn hiệu lực, mới nhất trước */
    extList: function (kid) {
      var m = cache[kid] || {}, x = xL[kid];   /* 31/12/2026: một lần vẽ trang hỏi sổ này hàng chục lần, sổ chưa đổi (_emit) thì dùng lại bản đã xếp */
      if (!x || x.m !== m || x.v !== xV) x = xL[kid] = { m: m, v: xV, a: Object.keys(m).map(function (k) { return m[k]; }).filter(function (e) { return e && !e.void; }).sort(function (a, b) { return b.t - a.t; }) };
      return x.a.slice();
    },
    extSum: function (kid) { return B.extList(kid).reduce(function (s, e) { return s + (+e.v || 0); }, 0); },
    vocabBal: function (kid) { return vocab[kid] ? (+vocab[kid].bal || 0) : null; },
    vocabLed: function (kid) { return vocab[kid] && vocab[kid].led ? vocab[kid].led : []; },
    vocabDel: function (kid) { return vocab[kid] && vocab[kid].del ? vocab[kid].del : []; },   // dòng sao Từ vựng bố mẹ đã hủy ("lúc|lí do|số sao")
    voidList: function (kid) { var m = cache[kid] || {}; return Object.keys(m).map(function (k) { return m[k]; }).filter(function (e) { return e && e.void && !e.vo; }); },   // dòng sao bố mẹ đã hủy
    total: function (kid) { var v = B.vocabBal(kid); return (v == null ? 0 : v) + B.extSum(kid); },
    /* sao nhận hôm nay theo nguồn: {vocab, toan, tv, van, home} */
    todayBySrc: function (kid) {
      var d = ymd(), o = { vocab: 0, toan: 0, tv: 0, van: 0, home: 0 };
      B.vocabLed(kid).forEach(function (e) {
        if (!(e.v > 0) || ymd(e.t) !== d || /^📌/.test(String(e.r))) return;
        if (!e.k || e.k === 'auto') o.vocab += e.v; else o.home += e.v;
      });
      B.extList(kid).forEach(function (e) { if (e.v > 0 && ymd(e.t) === d) o[e.src] = (o[e.src] || 0) + e.v; });
      return o;
    },
    /* số lần đã nhận sao hôm nay của một loại (k) */
    countToday: function (kid, k) { var d = ymd(); return B.extList(kid).filter(function (e) { return e.k === k && ymd(e.t) === d && e.v > 0; }).length; },
    hasId: function (kid, id) { return !!(cache[kid] && cache[kid][id]); },
    has: function (kid, key) { return B.extList(kid).some(function (e) { return e.key === key; }); },
    /* ghi một dòng sao: {v, r, src, k, key?} */
    add: function (kid, o) {
      if (!o || (!o.v && o.src !== 'tn' && o.src !== 'ls' && o.src !== 'vt' && o.src !== 'nc' && o.src !== 'sau' && o.src !== 'mn' && !(o.src === 'itmc' && /^ix\d+$/.test(o.k || '')) && o.src !== 'px' && o.src !== 'gx' && o.src !== 'tnc' && o.src !== 'tusach' && o.src !== 'mc' && !/^mlx\d+$/.test(o.k || '')) || !cache[kid]) return null;   /* gx: đã xem bài giảng (21/12/2026), không sao không xu */
      /* 31/12/2026: thưởng máy tự trao theo mốc (Bảng vàng, mốc ván, Lịch sử, rương mốc) mà bố mẹ đã huỷ thì không tự ghi lại; bài làm lại (vd. Đại khảo làm lại) vẫn ghi như trước */
      if (o.key && /^(vt\|[wm]\||mc\||ls\|(b|m|nb|v|ht|dk)(\||$))/.test(o.key) && !/\|lai\|/.test(o.key)) { var ck = cache[kid]; if (Object.keys(ck).some(function (i) { return ck[i] && ck[i].void && ck[i].key === o.key; })) return null; }
      var fid = o.id || (o.key ? kid53(String(o.key)) : '');
      if (fid && !o.id && cache[kid][fid]) { if (!cache[kid][fid].void) return null; fid = ''; }   // đã có dòng này rồi; dòng cũ đã huỷ thì ghi dòng mới như trước
      var e = { id: fid || rid(), t: Date.now(), v: Math.round(o.v), r: String(o.r || ''), src: o.src || 'home', k: o.k || 'x', key: o.key || '', day: ymd() };
      if (fid && !extSv[kid]) unsure[kid + '/' + e.id] = 1;
      cache[kid][e.id] = e; pending[kid + '/' + e.id] = e; savePending(); saveCacheNow(); B._emit(); B._flush();
      if (e.k !== 'mcu') B.log(kid, 'sao', (e.src === 'mc' ? '' : e.src === 'tn' ? '🪙 Xu tính nhanh: ' : e.src === 'px' ? '🪙 ' : e.src === 'gx' ? '📖 ' : e.src === 'ls' ? '📜 Lịch sử: ' : e.src === 'vt' ? '👑 Vua tiếng Việt: ' : e.src === 'nc' || e.src === 'sau' ? '' : (e.src === 'tnc' || e.src === 'tusach') && !e.v ? '🪙 ' : e.src === 'mn' ? '🌷 Vườn ươm: ' : e.src === 'itmc' && !e.v ? '' : /^mlx\d+$/.test(e.k) ? '🪜 ' : B.fam(kid) ? (e.v > 0 ? '+' : '') + e.v + ' ⭐ ' : '📗 Ghi sổ (tính xu): ') + e.r, { v: e.v, app: e.src, x: { bank: e.id, k: e.k } });
      return e;
    },
    /* 🪙 bố mẹ cộng xu (n xu, note: lời nhắn) */
    pxAdd: function (kid, n, note) { n = Math.round(+n || 0); if (!(n > 0) || n > 1000) return null; return B.add(kid, { v: 0, r: '🎁 Bố mẹ thưởng ' + n + ' xu' + (note ? ': ' + note : ''), src: 'px', k: 'px' + n }); },
    void: function (kid, id) {
      var e = cache[kid] && cache[kid][id]; if (!e) return false;
      e.void = true; e.vt = Date.now(); pending[kid + '/' + id] = e;
      /* 16/12/2026 (Đợt 2): kèm một dòng đánh dấu mới (vo = mã dòng bị huỷ, bản thân đã huỷ nên máy cũ bỏ qua),
         để máy chỉ đọc dòng gần đây (dòng cũ nằm trong bản tóm tắt bankx/<bé>) vẫn biết dòng cũ đã bị huỷ */
      if (!e.vo) { var mk = { id: 'vx' + id, t: Date.now(), v: 0, r: '', src: e.src, k: 'vo', key: '', day: ymd(), void: true, vt: Date.now(), vo: id }; cache[kid][mk.id] = mk; pending[kid + '/' + mk.id] = mk; }
      savePending(); saveCacheNow(); B._emit(); B._flush();
      B.log(kid, 'huy', '✖ Hủy dòng sao: ' + e.r, { v: -e.v, app: e.src, x: { bank: e.id } });
      return true;
    },
    dev: DEV,
    /* ⏰ 31/12/2026: giờ thật (ms) theo máy chủ của trang, null nếu không hỏi được. Hỏi trước khi chốt tuần: một máy chạy nhanh giờ từng có thể chốt bảng tuần khi tuần chưa hết, cả nhà mất xu hạng */
    gioThat: function () {   /* hỏi được rồi thì nhớ độ lệch 10 phút */
      if (gioL && Math.abs(Date.now() - gioL.t) < 6e5) return Promise.resolve(Date.now() + gioL.d);
      return withTimeout(fetch('sw.js', { method: 'HEAD', cache: 'no-store' }).then(function (r) { var g = Date.parse(r.headers.get('date')); if (!g) return null; gioL = { t: Date.now(), d: g - Date.now() }; return g; }).catch(function () { return null; }), 8000);
    },
    /* ghi một dòng nhật ký: ty = loại (sao, huy, doi, tut, chan, mo, gui, loi, adj, mua, an, tienhoa, do, dau, chup…), txt = nội dung,
       o = {v: số thay đổi, bal: số sau thay đổi, app, x: dữ liệu kèm, id: mã cố định (để nhiều máy ghi cùng một việc chỉ thành một dòng)} */
    log: function (kid, ty, txt, o) {
      o = o || {}; if (!kid) return null;
      var id = o.id || ('L' + rid());
      var e = { id: id, ma: 'NK-' + id.toUpperCase(), t: o.t || Date.now(), dev: DEV, ty: ty, txt: String(txt || ''), v: o.v == null ? null : o.v, bal: o.bal == null ? null : o.bal, app: o.app || (window.PORTAL && PORTAL.app) || '', x: o.x || null };
      nkp[kid + '/' + id] = e; saveNkp(); setTimeout(B._flushLog, 800); return e;
    },
    /* 📝 28/12/2026 (anh yêu cầu): "Từng câu" của hai con: mỗi câu trả lời ở mọi môn ghi một dòng [giờ, môn, bài, câu hỏi, con trả lời, đáp án, đúng 1/0, có gợi ý 1].
       Mỗi máy mỗi ngày MỘT tài liệu tungcau/<bé>/n/<ngày>~<mã máy>, gom 25 câu hoặc 4 phút (và lúc ẩn trang) mới gửi một lần, máy giữ bản của ngày hôm nay nên không phải đọc lại.
       Không nằm trong sao lưu chung và bản chụp hằng ngày (gatherAll); có nút sao lưu riêng ở ngăn Từng câu. */
    CAU_KIDS: ['anhphong', 'thanhnghi'],
    cau: function (kid, m, b, q, a, d, ok, goi) {
      if (B.CAU_KIDS.indexOf(kid) < 0 || (window.PORTAL && PORTAL.parent)) return;
      try {
        var C = cauP(), t = Date.now(), k = kid + '|' + ymdC(t), x = C.d[k] || (C.d[k] = { L: [], s: 0 });
        x.L.push([t, m, chuC(b, 90), chuC(q, 300), chuC(a, 140), chuC(d, 140), ok ? 1 : 0].concat(goi ? [1] : []));
        if (x.L.length - x.s >= 25) B._flushCau(); else if (!cauT) cauT = setTimeout(B._flushCau, 24e4);
        cauLuu();
      } catch (e) { }
    },
    _flushCau: function () {
      clearTimeout(cauT); cauT = 0; if (!B.db) return; var C = cauP(), nay = ymdC(Date.now());
      Object.keys(C.d).forEach(function (k) {
        var x = C.d[k], n = x.L.length, p = k.split('|');
        if (n <= x.s) { if (p[1] !== nay) { delete C.d[k]; cauLuu(); } return; }
        if (x.g === n) return; x.g = n;   // đang gửi đúng bản này
        B.db.doc('tungcau/' + p[0] + '/n/' + p[1] + '~' + C.id).set({ k: p[0], d: p[1], dev: DEV, t: Date.now(), n: n, ok: x.L.filter(function (r) { return r[6]; }).length, j: JSON.stringify(x.L) })
          .then(function () { x.s = Math.max(x.s, n); if (x.g === n) x.g = 0; if (p[1] !== ymdC(Date.now()) && x.s >= x.L.length) delete C.d[k]; cauLuu(); }, function () { if (x.g === n) x.g = 0; if (!cauT) cauT = setTimeout(B._flushCau, 6e4); });
      });
    },
    _flushLog: function () {
      if (!B.db) return;
      Object.keys(nkp).forEach(function (p) {
        var e = nkp[p], kid = p.split('/')[0];
        if (nkSent[p] === e) return;   // sửa 0064: dòng này đang gửi (mất mạng thì lời gửi chờ đến khi có mạng) — không gửi lại lần nữa
        nkSent[p] = e;
        B.db.doc('nhatky/' + kid + '/e/' + e.id).set(e).then(function () { if (nkSent[p] === e) delete nkSent[p]; if (nkp[p] === e) { delete nkp[p]; saveNkp(); } }).catch(function () { if (nkSent[p] === e) delete nkSent[p]; setTimeout(B._flushLog, 20000); });
      });
    },
    _flush: function () {
      if (!B.db) return;
      Object.keys(pending).forEach(function (p) {
        var e = pending[p], kid = p.split('/')[0];
        if (bkSent[p] === e && Date.now() - (bkAt[p] || 0) < 90000) return;   // sửa 0064: đang gửi thì không gửi lại (quá 90 giây chưa xong thì gửi lại, cùng mã nên không trùng)
        bkSent[p] = e; bkAt[p] = Date.now();
        if (!bkRetry) bkRetry = setTimeout(function () { bkRetry = 0; if (Object.keys(pending).length) B._flush(); }, 95000);
        /* 25/12/2026: dòng có mã cố định ghi lúc sổ trên máy còn là bản cũ → hỏi máy chủ trước, đã có thì giữ dòng cũ (không đổi giờ, số, không làm sống lại dòng đã huỷ) */
        var ref = B.db.doc('bankx/' + kid + '/e/' + e.id);
        (unsure[p] && !e.void ? ref.get({ source: 'server' }).then(function (s) { delete unsure[p]; if (!s || !s.exists || e.void) return ref.set(e); if (cache[kid] && pending[p] === e) { cache[kid][e.id] = s.data(); saveCache(); B._emit(); } }) : ref.set(e)).then(function () { if (bkSent[p] === e) delete bkSent[p]; if (pending[p] === e) { delete pending[p]; savePending(); } }).catch(function () { if (bkSent[p] === e) delete bkSent[p]; setTimeout(B._flush, 15000); });
      });
    }
  };

  var cauC = null, cauT = 0;
  function ymdC(t) { var d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function cauP() { if (!cauC) { try { cauC = JSON.parse(localStorage.getItem('portal_cau_v1') || 'null'); } catch (e) { } if (!cauC || !cauC.d || !cauC.id) cauC = { id: rid(), d: {} }; Object.keys(cauC.d).forEach(function (k) { delete cauC.d[k].g; }); } return cauC; }
  function cauLuu() { try { localStorage.setItem('portal_cau_v1', JSON.stringify(cauC)); } catch (e) { } }
  /* chữ thuần của một câu: phân số thành a/b, luỹ thừa thành ^, hình vẽ thành [hình] */
  function chuC(h, n) {
    if (h == null) return ''; h = String(h);
    if (/[<&]/.test(h)) {
      var e = new DOMParser().parseFromString('<div>' + h.replace(/<br\s*\/?>/gi, ' · ').replace(/<\/(p|div|li|tr)>/gi, ' </$1>') + '</div>', 'text/html').body;
      e.querySelectorAll('svg,img').forEach(function (x) { x.replaceWith(' [hình] '); });
      e.querySelectorAll('.fr,.frac').forEach(function (x) { if (x.children.length === 2) x.replaceWith(x.children[0].textContent + '/' + x.children[1].textContent); });
      e.querySelectorAll('sup').forEach(function (x) { x.replaceWith('^' + x.textContent); });
      h = e.textContent;
    }
    h = h.replace(/\s+/g, ' ').trim(); return h.length > n ? h.slice(0, n - 1) + '…' : h;
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') B._flushCau(); });
  window.addEventListener('pagehide', function () { B._flushCau(); });
  function pinSai() { try { return JSON.parse(localStorage.getItem('portal_pin_sai') || '{}') || {}; } catch (e) { return {}; } }
  function pinNho(v) { PIN = v; PINBIET = true; try { localStorage.setItem('portal_pin_c', v); localStorage.setItem('vocab_pin', JSON.stringify(v)); } catch (e) { } }
  var gioL = null;
  function withTimeout(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }
  async function readVocabDoc(snap, kidOf, key) {
    if (!snap || !snap.exists) return null;
    var x = snap.data() || {}, s = null;
    if (typeof x.v === 'string') s = x.v;
    else if (x.c) {
      s = '';
      for (var i = 0; i < x.c; i++) {
        try { var p = await B.db.doc('sync/' + (key || 'vocab_stars_v1') + '.' + kidOf + '~' + i).get(); s += (p.exists ? (p.data() || {}).p : '') || ''; } catch (e) { return null; }
      }
    }
    try { return JSON.parse(s); } catch (e) { return null; }
  }
  /* ---------- 📦 Bản tóm tắt kho sao (16/12/2026, Đợt 2 tối ưu lượt đọc) ----------
     Trước đây mỗi lần mở trang (quá 30 phút từ lần trước) đọc lại TOÀN BỘ dòng sao, xu của mọi bạn (~900 dòng, mỗi ngày thêm ~35).
     Nay các dòng cũ (trước mốc upTo) được chép gọn vào MỘT tài liệu bankx/<bé> {v:1, upTo, n, a: chuỗi JSON các dòng};
     máy mở trang đọc tài liệu đó (1 lượt) rồi chỉ nghe các dòng có t >= upTo. Không xoá dòng nào: bankx/<bé>/e vẫn đủ như cũ
     (sao lưu, máy chưa cập nhật vẫn đọc đủ). Bản tóm tắt cũ hơn vẫn đúng (chỉ đọc nhiều dòng hơn).
     Dựng lại: khoảng 10 ngày một lần, một máy đọc trọn bộ dòng từ máy chủ rồi ghi bản mới với mốc = đầu ngày (dòng mới nhất − 7 ngày). */
  var ARCH = {}, ARCH_KEEP = 7 * 864e5, ARCH_EVERY = 10 * 864e5, ARCH_MIN = 60, archTried = {};
  function applyExt(kid, docs, old) {   /* old: bản lưu trong máy (chưa hỏi được máy chủ), có thể thiếu dòng mới → gộp với sổ đang có, chưa báo là đã đủ (25/12/2026) */
    var m = {}, a = ARCH[kid], c0 = cache[kid] || {};
    if (old) Object.keys(c0).forEach(function (id) { m[id] = c0[id]; });
    var put = function (x) { if (x && x.id && !(old && m[x.id] && m[x.id].void)) m[x.id] = x; };
    if (a) Object.keys(a.m).forEach(function (id) { put(a.m[id]); });
    docs.forEach(put);
    Object.keys(pending).forEach(function (p) { if (p.indexOf(kid + '/') === 0) { var e = pending[p]; m[e.id] = e; } });
    Object.keys(m).forEach(function (id) { var x = m[id]; if (x && x.vo && m[x.vo] && !m[x.vo].void) { var o = {}; for (var f in m[x.vo]) o[f] = m[x.vo][f]; o.void = true; o.vt = x.t; m[x.vo] = o; } });
    cache[kid] = m; saveCache(); extGot[kid] = 1; if (!old) extSv[kid] = 1; if (KIDS.every(function (x) { return extSv[x.id]; })) extDone(true); B._emit();
  }
  function readArch(d) {
    if (!(d && d.v === 1 && d.upTo > 0 && typeof d.a === 'string')) return null;
    var arr = JSON.parse(d.a); if (!Array.isArray(arr) || arr.length !== d.n) return null;
    var m = {}; arr.forEach(function (x) { if (x && x.id) m[x.id] = x; }); return { u: d.upTo, m: m };
  }
  function archOk(a) { return !!a && a.u <= Date.now(); }
  function archAt(kid, ghi) { try { var o = JSON.parse(localStorage.getItem('bk_arch_at_v1') || '{}') || {}; if (ghi) { o[kid] = Date.now(); localStorage.setItem('bk_arch_at_v1', JSON.stringify(o)); } return +o[kid] || 0; } catch (e) { return 0; } }
  function startExt(db, kid) {
    var col = db.collection('bankx/' + kid + '/e');
    /* 31/12/2026: bản tóm tắt chỉ đổi khoảng 10 ngày một lần → đã hỏi máy chủ trong 6 giờ qua thì lấy bản lưu trong máy (trước đây mỗi lần về trang chính tải lại cả 16 bản) */
    var ref = db.doc('bankx/' + kid), sv = function () { return withTimeout(ref.get(), 8000).then(function (s) { if (s && !(s.metadata && s.metadata.fromCache)) archAt(kid, 1); return s; }); };
    (Date.now() - archAt(kid) < 216e5 ? withTimeout(ref.get({ source: 'cache' }), 3000).then(function (s) { return s && (!s.exists || archOk(readArch(s.data()))) ? s : sv(); }, sv) : sv()).then(function (s) {
      try { var a = s && s.exists ? readArch(s.data()) : null; if (archOk(a)) { ARCH[kid] = a; return a.u; }   /* mốc nằm ở tương lai là do máy sai giờ ghi: bỏ, đọc đủ rồi dựng lại */ } catch (e) { }
      ARCH[kid] = null; return 0;
    }, function () { ARCH[kid] = null; return 0; }).then(function (u) {
      (u ? col.where('t', '>=', u) : col).onSnapshot(function (snap) {
        var docs = snap.docs.map(function (d) { return d.data(); });
        applyExt(kid, docs, !!(snap.metadata && snap.metadata.fromCache));
        if (!archTried[kid] && ((!u && docs.length >= ARCH_MIN && docs.filter(function (x) { return +x.t < Date.now() - ARCH_KEEP - 864e5; }).length >= 40) || (u && Date.now() - u > ARCH_EVERY))) { archTried[kid] = 1; setTimeout(function () { buildArch(db, kid, u); }, 20000 + Math.random() * 20000); }
      }, function () { B.state = 'err'; B._emit(); });
    });
  }
  function buildArch(db, kid, u) {
    var tk = 'bk_arch_try_v1', tr = {}; try { tr = JSON.parse(localStorage.getItem(tk) || '{}') || {}; } catch (e) { tr = {}; }
    if (tr[kid] === ymd()) return; tr[kid] = ymd(); try { localStorage.setItem(tk, JSON.stringify(tr)); } catch (e) { }   // mỗi máy mỗi bạn tối đa 1 lần/ngày
    var gio = Date.now(); B.gioThat().then(function (g) { if (g) gio = Math.min(g, gio); return db.collection('bankx/' + kid + '/e').get({ source: 'server' }); }).then(function (snap) {   /* 31/12/2026: theo giờ thật. Máy chạy nhanh giờ từng đặt mốc vào tương lai, sao xu mới của mọi máy bị ẩn tới ngày đó */
      var rows = snap.docs.map(function (d) { return d.data(); }).filter(function (x) { return x && x.id && +x.t > 0; });
      if (!rows.length) return;
      var maxT = Math.max.apply(null, rows.map(function (x) { return +x.t; }));
      var d0 = new Date(Math.min(gio, maxT) - ARCH_KEEP); d0.setHours(0, 0, 0, 0); var U = d0.getTime();   // theo giờ dòng mới nhất trên máy chủ, máy lệch giờ không làm mốc vượt quá
      if (u && U <= u) return;
      var arr = rows.filter(function (x) { return +x.t < U; }).sort(function (a, b) { return a.t - b.t || (a.id < b.id ? -1 : 1); });
      if (arr.length < 20) return;
      var str = JSON.stringify(arr); if (str.length > 900000) return;   // quá gần giới hạn 1 MB một tài liệu: thôi, đọc đủ như cũ
      return db.doc('bankx/' + kid).set({ v: 1, upTo: U, n: arr.length, a: str, at: Date.now(), dev: DEV });
    }).catch(function () { });
  }
  var extGot = {}, extSv = {}, extDone; B.extReady = new Promise(function (r) { extDone = r; setTimeout(function () { r(false); }, 20000); });
  /* 🪙 đã có dòng sao/xu của bạn này chưa (từ máy chủ, từ bản lưu trong máy, hoặc không có máy chủ): chưa có thì THIDUA.xuBal trả null để màn hình hiện "…" thay vì một số xu thiếu (17/12/2026, mục 9) */
  B.extHas = function (kid) { return !!extGot[kid] || Object.keys(cache[kid] || {}).length > 0 || B.state === 'off' || B.state === 'err'; };
  B.ready = (async function () {
    var db = null;
    try { if (window.claude && claude.use) db = await withTimeout(claude.use('db'), 15000); } catch (e) { db = null; }
    if (!db) { B.state = 'off'; extDone(false); B._emit(); return false; }
    B.db = db; B.state = 'ok';
    KIDS.forEach(function (k) {
      try {
        startExt(db, k.id);
      } catch (e) { }
      try {
        db.doc('sync/vocab_stars_v1.' + k.id).onSnapshot(function (snap) {
          readVocabDoc(snap, k.id).then(function (v) { if (v) { vocab[k.id] = v; B._emit(); } });
        });
      } catch (e) { }
      try {
        db.doc('sync/vocab_title_v1.' + k.id).onSnapshot(function (snap) {
          readVocabDoc(snap, k.id, 'vocab_title_v1').then(function (v) { if (v && v.show) { B.setTitle(k.id, v); B._emit(); } });
        });
      } catch (e) { }
    });
    try { db.doc(GT.doc).onSnapshot(function (snap) { var d = snap && snap.exists ? (snap.data() || {}) : {}, ch = false;
      Object.keys(d).forEach(function (k) { var v = d[k]; if (v && (v.g === 'm' || v.g === 'f') && (!GT.m[k] || GT.m[k].g !== v.g)) { GT.m[k] = v; ch = true; } });
      if (ch) { try { localStorage.setItem(GT.key, JSON.stringify(GT.m)); } catch (e) { } B._emit(); } }); } catch (e) { }   /* 🚻 Nam/Nữ của từng người */
    try { db.doc('sync/vocab_pin').onSnapshot(function (snap) { if (snap && snap.exists) { try { var v = JSON.parse((snap.data() || {}).v); if (v) { pinNho(String(v)); B.pinSet = true; } } catch (e) { } } if (!(snap && snap.metadata && snap.metadata.fromCache)) PINBIET = true; }); } catch (e) { }
    B._flush(); B._flushLog(); B._flushCau();
    return true;
  })();


  /* ----- Danh hiệu & khung tên (dữ liệu do ứng dụng Từ vựng tính, lưu ở sync/vocab_title_v1.<bé>) ----- */
  var TKEY = 'title_show_v1', TT = {};
  try { TT = JSON.parse(localStorage.getItem(TKEY) || '{}') || {}; } catch (e) { TT = {}; }
  B.title = function (kid) { return TT[kid] || null; };
  B.setTitle = function (kid, v) { TT[kid] = v; try { localStorage.setItem(TKEY, JSON.stringify(TT)); } catch (e) { } };
  var NP_CSS = '.np{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:4px 12px;font-weight:800;line-height:1.15;white-space:nowrap;position:relative;vertical-align:middle;color:#1E293B;background:rgba(255,255,255,.95);border:2px solid #E2E8F0;font-size:15px;max-width:100%;box-sizing:border-box}' +
    '.np>.npT{font-size:1.15em;line-height:1;display:inline;width:auto;margin:0;padding:0;border:0}.np>.npN{display:inline-flex;flex-direction:column;align-items:flex-start;min-width:0;text-align:left}.np .npN>small{display:block;font-size:max(.62em,11.5px);font-weight:700;opacity:.8;letter-spacing:.02em;white-space:nowrap;margin:0}' +
    '.np .npN>b{display:block;font-weight:800;overflow:hidden;text-overflow:ellipsis}.np .npB{letter-spacing:1px;font-size:.95em}' +
    '.np.L{font-size:22px;padding:6px 16px 6px 12px;border-width:3px}.np.L .npT{font-size:1.25em}.np.S{font-size:13.5px;padding:2px 9px}.np.S .npN>small{display:none}' +
    '.np.f2{border-color:#E7C29A}' +
    '.np.f3{border:3px solid transparent;background:linear-gradient(#fff,#F8FAFC) padding-box,linear-gradient(135deg,#F1F5F9,#94A3B8,#F8FAFC,#64748B) border-box}' +
    '.np.f4{border:3px solid transparent;background:linear-gradient(#FFFBEB,#fff) padding-box,linear-gradient(90deg,#B45309,#FDE68A,#F59E0B,#FEF3C7,#B45309) border-box;background-size:100% 100%,300% 100%;animation:npShift 4s linear 4;color:#78350F}' +
    '.np.f5{border:3px solid #FBBF24;background:linear-gradient(135deg,#F59E0B,#FDE68A 45%,#F59E0B);color:#5B2A06;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.6),0 4px 14px -4px rgba(217,119,6,.8)}' +
    '.np.f5::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);animation:npSweep 2.8s ease-in-out 6}' +
    '.np.f6{border:3px solid transparent;background:linear-gradient(135deg,#F0F9FF,#E0E7FF) padding-box,linear-gradient(135deg,#38BDF8,#A78BFA,#22D3EE,#818CF8,#38BDF8) border-box;background-size:100% 100%,300% 300%;animation:npShift 5s linear 3;color:#0C4A6E;box-shadow:0 0 14px rgba(56,189,248,.65)}' +
    '.np.f6::before,.np.f6::after{content:"✦";position:absolute;color:#38BDF8;font-size:12px;animation:npTw 1.6s ease-in-out infinite}.np.f6::before{top:-9px;left:14%}.np.f6::after{bottom:-9px;right:12%;animation-delay:.8s;color:#A78BFA}' +
    '.np.f7{border:3px solid transparent;margin-top:12px;background:linear-gradient(135deg,#FFF7ED,#FDF4FF) padding-box,linear-gradient(90deg,#EF4444,#F59E0B,#EAB308,#22C55E,#3B82F6,#8B5CF6,#EC4899,#EF4444) border-box;background-size:100% 100%,300% 100%;animation:npShift 3s linear 5;color:#4C1D95;box-shadow:0 0 16px rgba(236,72,153,.5)}' +
    '.np.f7::before{content:"👑";position:absolute;top:-17px;left:50%;transform:translateX(-50%);font-size:18px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}.np.f7.L::before{font-size:24px;top:-24px}' +
    /* tên cùng màu với viền khung (bố mẹ yêu cầu 30/11/2026): màu đậm hơn viền một chút cho dễ đọc; khung lấp lánh thì tên cũng lấp lánh */
    '.np.f1 .npN>b{color:#64748B}.np.f2 .npN>b{color:#A9662E}.np.f3 .npN>b{color:#64748B}.np.f4 .npN>b{color:#B45309}.np.f5 .npN>b{color:#FEF3C7;text-shadow:0 1px 0 #78350F,0 0 2px #78350F,0 0 1px #78350F}.np.f6 .npN>b{color:#0369A1}.np.f7 .npN>b{color:#BE185D}' +
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){.np.f3 .npN>b,.np.f4 .npN>b,.np.f5 .npN>b,.np.f6 .npN>b,.np.f7 .npN>b{-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;text-shadow:none;padding-bottom:.08em}' +
    '.np.f3 .npN>b{background-image:linear-gradient(135deg,#475569,#94A3B8 40%,#475569 62%,#64748B)}' +
    '.np.f4 .npN>b{background-image:linear-gradient(90deg,#B45309,#E8900C,#B45309,#D97706,#B45309);background-size:300% 100%;animation:npTx 4s linear 4}' +
    '.np.f5 .npN>b{background-image:linear-gradient(90deg,#FFFBEB,#FDE68A,#FFFFFF,#FDE68A,#FFFBEB);background-size:300% 100%;animation:npTx 4s linear 4;filter:drop-shadow(0 1px 0 #78350F) drop-shadow(0 0 .6px #78350F) drop-shadow(0 0 .6px #78350F)}' +
    '.np.f6 .npN>b{background-image:linear-gradient(90deg,#0284C7,#7C3AED,#0891B2,#6366F1,#0284C7);background-size:300% 100%;animation:npTx 5s linear 3}' +
    '.np.f7 .npN>b{background-image:linear-gradient(90deg,#DC2626,#EA580C,#CA8A04,#16A34A,#2563EB,#7C3AED,#DB2777,#DC2626);background-size:300% 100%;animation:npTx 3s linear 5}}' +
    '@keyframes npShift{to{background-position:0 0,300% 0}}@keyframes npTx{to{background-position:300% 0}}@keyframes npSweep{0%{left:-60%}60%,100%{left:130%}}@keyframes npTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.2)}}' +
    '@media (prefers-reduced-motion:reduce){.np,.np::after,.np::before,.np .npN>b{animation:none!important}}' +
    '.np>.npN{overflow:hidden;max-width:100%}.np .npN>small{overflow:hidden;text-overflow:ellipsis;max-width:100%}.np>.npT,.np>.npB{flex:none}' +
    '@media (max-width:520px){.np.S .npB{display:none}.np.L{font-size:19px}}' +
    '.np.aw5.np{border:0;border-radius:0;color:#fff;overflow:visible;padding:.62em 2.1em;background:url(img/thu/khung5.webp) center/100% 100% no-repeat,linear-gradient(135deg,#1E1B4B,#4C1D95 55%,#831843) center/71% 64% no-repeat;box-shadow:none;animation:npGl5 2.4s ease-in-out 7}' +
    '@keyframes npGl5{0%,100%{filter:drop-shadow(0 0 3px rgba(217,70,239,.55))}50%{filter:drop-shadow(0 0 9px rgba(56,189,248,.8))}}' +
    '.np.aw5.np::before,.np.aw5.np::after{content:none;display:none}' +
    '.np.aw5 .npAw{font-size:1em;line-height:1;color:#FDE047;text-shadow:0 0 6px #F0ABFC;flex:none}.np.aw5 .npN>small{color:#FBCFE8;opacity:1}' +
    '.np.aw5.np .npN>b{color:#fff;-webkit-text-fill-color:currentColor;background:none;text-shadow:0 0 6px #F0ABFC,0 0 12px #818CF8;filter:none;animation:none}' +
    /* khung cấp 8–12 và 15 viền đặc biệt (bố mẹ chốt 02/12/2026); khung 11, 12 và các viền ảnh nằm trong img/np/ */
    '.np.f8{border:3px solid transparent;background:linear-gradient(135deg,#FFF7ED,#FFEDD5) padding-box,linear-gradient(90deg,#B91C1C,#F97316,#FACC15,#F97316,#B91C1C) border-box;background-size:100% 100%,300% 100%;animation:npShift 2.5s linear 6;box-shadow:0 0 14px rgba(249,115,22,.7);color:#7C2D12}' +
    '.np.f8::before{content:"🔥";position:absolute;left:-7px;top:-13px;font-size:17px;animation:npFl 1.1s ease-in-out infinite}.np.f8::after{content:"🪶";position:absolute;right:-5px;bottom:-11px;font-size:14px;transform:rotate(25deg)}' +
    '.np.f9{border:3px solid transparent;background:linear-gradient(135deg,#ECFDF5,#D1FAE5) padding-box,linear-gradient(135deg,#065F46,#34D399,#A7F3D0,#10B981,#065F46) border-box;background-size:100% 100%,300% 300%;animation:npShift 5s linear 3;box-shadow:0 0 14px rgba(16,185,129,.6);color:#064E3B}' +
    '.np.f9::before,.np.f9::after{content:"✦";position:absolute;color:#10B981;font-size:13px;animation:npTw 1.6s ease-in-out infinite}.np.f9::before{top:-10px;left:12%}.np.f9::after{bottom:-10px;right:14%;animation-delay:.8s;color:#34D399}' +
    '.np.f10{border:3px solid transparent;color:#fff;background:radial-gradient(1.5px 1.5px at 12% 30%,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 38% 75%,#FDE68A 60%,transparent),radial-gradient(1px 1px at 62% 22%,#fff 60%,transparent),radial-gradient(1.5px 1.5px at 85% 65%,#F0ABFC 60%,transparent),linear-gradient(135deg,#1E1B4B,#4C1D95 55%,#312E81) padding-box,linear-gradient(90deg,#A78BFA,#F0ABFC,#818CF8,#C4B5FD,#A78BFA) border-box;background-size:100% 100%,100% 100%,100% 100%,100% 100%,100% 100%,300% 100%;animation:npShift 5s linear 3;box-shadow:0 0 16px rgba(139,92,246,.75)}' +
    '.np.f10::before{content:"🪐";position:absolute;right:-8px;top:-12px;font-size:16px}' +
    '.np.npi{border:0;border-radius:0;color:#fff;overflow:visible;padding:.9em 2.4em;min-width:8.5em;justify-content:center;background:center/100% 100% no-repeat;box-shadow:none;filter:drop-shadow(0 0 5px rgba(253,224,71,.6));animation:npGlI 2.6s ease-in-out 6}.np.npi.L{padding:.9em 2.5em}.np.npi.S{padding:.55em 1.6em;min-width:6em}' +
    '.np.npi::before,.np.npi::after{content:none;display:none}.np.npi .npN>small{color:#FDE68A;opacity:1}' +
    '.np.npi .npN>b{color:#fff;-webkit-text-fill-color:currentColor;background:none;text-shadow:0 0 6px rgba(253,224,71,.85),0 1px 2px #000;filter:none;animation:none}' +
    '@keyframes npGlI{0%,100%{filter:drop-shadow(0 0 2px rgba(253,224,71,.45))}50%{filter:drop-shadow(0 0 8px rgba(253,224,71,.85))}}' +
    '.np.fxvr:not(.S),.np.fxcp:not(.S),.np.fxkl:not(.S),.np.fxkg:not(.S),.np.fxgs:not(.S){padding-top:1.15em;padding-bottom:1.1em}' +
    '.np.f11{padding-left:2.9em;padding-right:2.9em}.np.f12{}.np.fxbt{}.np.fxct{padding-left:2.7em;padding-right:2.7em}' +
    '.np.fxvr{}.np.fxcp{padding-left:3em;padding-right:3em}.np.fxkl{}.np.fxkg{}.np.fxgs{}.np.fxte{padding-left:2.8em;padding-right:2.8em}' +
    '.np.fxlx{border:3px solid transparent;background:linear-gradient(135deg,#EFF6FF,#E0F2FE) padding-box,linear-gradient(90deg,#1E3A8A,#22D3EE,#E0F2FE,#3B82F6,#1E3A8A) border-box;background-size:100% 100%,300% 100%;animation:npShift 1.8s linear 9;box-shadow:0 0 14px rgba(34,211,238,.75);color:#1E3A8A}' +
    '.np.fxlx::before,.np.fxlx::after{content:"🔥";position:absolute;top:-13px;font-size:16px;filter:hue-rotate(185deg) saturate(1.6);animation:npFl 1s ease-in-out infinite}.np.fxlx::before{left:-6px}.np.fxlx::after{right:-6px;animation-delay:.5s}' +
    '.np.fxtt{border:4px solid #78716C;border-radius:6px;background:repeating-linear-gradient(0deg,#E7E5E4 0 9px,#A8A29E 9px 10px),#E7E5E4;box-shadow:inset 0 0 0 2px #D6D3D1,0 3px 0 #57534E;color:#292524;margin-top:10px}' +
    '.np.fxtt::before,.np.fxtt::after{content:"🚩";position:absolute;top:-19px;font-size:16px}.np.fxtt::before{left:2px}.np.fxtt::after{right:2px}' +
    '.np.fxa1,.np.fxa2,.np.fxa3,.np.fxa4{border:3px solid transparent;background-size:100% 100%,300% 100%;animation:npShift 4s linear 4}' +
    '.np.fxa1{background-image:linear-gradient(135deg,#F8FAFC,#fff),linear-gradient(90deg,#94A3B8,#fff,#CBD5E1,#fff,#94A3B8);background-origin:padding-box,border-box;background-clip:padding-box,border-box;box-shadow:0 0 12px 2px rgba(255,255,255,.95),0 0 4px #94A3B8;color:#334155}' +
    '.np.fxa2{background-image:linear-gradient(135deg,#F0F9FF,#E0F2FE),linear-gradient(90deg,#0284C7,#7DD3FC,#E0F2FE,#38BDF8,#0284C7);background-origin:padding-box,border-box;background-clip:padding-box,border-box;box-shadow:0 0 14px rgba(56,189,248,.8);color:#075985}' +
    '.np.fxa3{background-image:linear-gradient(135deg,#FAF5FF,#F3E8FF),linear-gradient(90deg,#6B21A8,#C084FC,#F0ABFC,#A855F7,#6B21A8);background-origin:padding-box,border-box;background-clip:padding-box,border-box;box-shadow:0 0 15px rgba(168,85,247,.8);color:#581C87}' +
    '.np.fxa4{background-image:linear-gradient(135deg,#FFFBEB,#FEF3C7),linear-gradient(90deg,#B45309,#FDE047,#FFFBEB,#F59E0B,#B45309);background-origin:padding-box,border-box;background-clip:padding-box,border-box;box-shadow:0 0 16px rgba(245,158,11,.85);color:#78350F}' +
    '.np.fxa1::before{content:"🌙"}.np.fxa2::before{content:"❄️"}.np.fxa3::before{content:"🔮"}.np.fxa4::before{content:"🌟"}.np.fxa1::before,.np.fxa2::before,.np.fxa3::before,.np.fxa4::before{position:absolute;left:-7px;top:-12px;font-size:15px;animation:npTw 2s ease-in-out infinite}' +
    '.np.fxpd{border:3px solid #0EA5E9;margin-top:10px;background:linear-gradient(180deg,#E0F2FE,#BAE6FD 60%,#F0F9FF);box-shadow:0 0 12px rgba(14,165,233,.6);color:#0C4A6E}' +
    '.np.fxpd::before{content:"✈️";position:absolute;top:-16px;left:-8px;font-size:17px;animation:npBo 1.6s ease-in-out infinite}.np.fxpd::after{content:"☁️";position:absolute;top:-14px;right:-4px;font-size:15px}.np.fxpd .npN>b{color:#0369A1}' +
    '.np.fxqq{border:3px solid #F59E0B;margin-top:12px;background:linear-gradient(135deg,#FEF3C7,#FDE68A 50%,#FEF3C7);box-shadow:0 0 14px rgba(245,158,11,.7);color:#78350F}' +
    '.np.fxqq::before{content:"👑";position:absolute;top:-19px;left:50%;margin-left:-10px;font-size:19px;animation:npBo 1.2s ease-in-out infinite}' +
    '.np.f8 .npN>b{color:#C2410C}.np.f9 .npN>b{color:#047857}.np.f10 .npN>b{color:#fff;text-shadow:0 0 6px #C4B5FD}.np.fxlx .npN>b{color:#1D4ED8}.np.fxtt .npN>b{color:#44403C}.np.fxa1 .npN>b{color:#475569}.np.fxa2 .npN>b{color:#0369A1}.np.fxa3 .npN>b{color:#7E22CE}.np.fxa4 .npN>b{color:#B45309}.np.fxqq .npN>b{color:#92400E}' +
    /* chữ tên lấp lánh (bố mẹ yêu cầu 02/12/2026 chiều): cấp càng cao càng sáng, càng nhanh; viền ảnh có vệt sáng lướt qua */
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){' +
    '.np.f2 .npN>b,.np.f8 .npN>b,.np.f9 .npN>b,.np.f10 .npN>b,.np.npi .npN>b,.np.fxlx .npN>b,.np.fxtt .npN>b,.np.fxa1 .npN>b,.np.fxa2 .npN>b,.np.fxa3 .npN>b,.np.fxa4 .npN>b,.np.fxqq .npN>b{-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;background-size:300% 100%;animation:npTx 4s linear 4;padding-bottom:.08em}' +
    '.np.f2 .npN>b{background-image:linear-gradient(90deg,#A9662E,#D9A066,#A9662E,#C08040,#A9662E);animation-duration:7s}' +
    '.np.f3 .npN>b{background-size:300% 100%;animation:npTx 6s linear 3;background-image:linear-gradient(90deg,#334155,#64748B,#A3B1C2,#475569,#334155)}' +
    '.np.f8 .npN>b{background-image:linear-gradient(90deg,#B91C1C,#EA580C,#F59E0B,#EA580C,#B91C1C);animation-duration:2.6s}' +
    '.np.f9 .npN>b{background-image:linear-gradient(90deg,#065F46,#047857,#10B981,#059669,#065F46);animation-duration:3s}' +
    '.np.f10 .npN>b{background-image:linear-gradient(90deg,#fff,#C4B5FD,#F0ABFC,#fff,#A5B4FC,#fff);animation-duration:3s;text-shadow:none;filter:drop-shadow(0 0 4px rgba(196,181,253,.9))}' +
    '.np.npi .npN>b{background-image:linear-gradient(90deg,#FDE68A,#FFFFFF,#FACC15,#FFFBEB,#FDE68A);animation-duration:3s;text-shadow:none;filter:drop-shadow(0 0 3px rgba(253,224,71,.9)) drop-shadow(0 1px 1px #000)}' +
    '.np.f12 .npN>b,.np.fxkl .npN>b{background-image:linear-gradient(90deg,#FBCFE8,#FFFFFF,#A5F3FC,#FDE68A,#DDD6FE,#FBCFE8);animation-duration:2.4s;filter:drop-shadow(0 0 4px rgba(240,171,252,.95)) drop-shadow(0 1px 1px #000)}' +
    '.np.fxgs .npN>b{background-image:linear-gradient(90deg,#FFFFFF,#FECACA,#FFFFFF,#BBF7D0,#FFFFFF);filter:drop-shadow(0 0 3px rgba(255,255,255,.9)) drop-shadow(0 1px 1px #000)}' +
    '.np.fxte .npN>b,.np.fxvr .npN>b,.np.fxcp .npN>b{background-image:linear-gradient(90deg,#FDE047,#FFFFFF,#FB923C,#FEF3C7,#FDE047);animation-duration:2.6s;filter:drop-shadow(0 0 4px rgba(251,146,60,.95)) drop-shadow(0 1px 1px #000)}' +
    '.np.fxlx .npN>b{background-image:linear-gradient(90deg,#1D4ED8,#0891B2,#0EA5E9,#2563EB,#1D4ED8);animation-duration:2.2s}' +
    '.np.fxtt .npN>b{background-image:linear-gradient(90deg,#1C1917,#44403C,#78716C,#292524,#1C1917);animation-duration:6s}' +
    '.np.fxa1 .npN>b{background-image:linear-gradient(90deg,#1E293B,#475569,#8494A8,#334155,#1E293B)}' +
    '.np.fxa2 .npN>b{background-image:linear-gradient(90deg,#075985,#0284C7,#38BDF8,#0369A1,#075985)}' +
    '.np.fxa3 .npN>b{background-image:linear-gradient(90deg,#581C87,#7E22CE,#C026D3,#6B21A8,#581C87)}' +
    '.np.fxa4 .npN>b,.np.fxqq .npN>b{background-image:linear-gradient(90deg,#92400E,#B45309,#D97706,#B45309,#92400E);animation-duration:3s}}' +
    /* vệt sáng lướt qua các viền ảnh và khung cao cấp (chạy chậm, không rối mắt) */
    '.np.npi{background-image:linear-gradient(100deg,transparent 42%,rgba(255,255,255,.42) 50%,transparent 58%),var(--npI);background-size:300% 100%,100% 100%;background-repeat:no-repeat;animation:npGlI 2.6s ease-in-out 6,npSw 4.5s ease-in-out 4}' +
    '.np.f11{--npI:url(img/np/khung11.webp)}.np.f12{--npI:url(img/np/khung12.webp)}.np.fxbt{--npI:url(img/np/bt.webp)}.np.fxct{--npI:url(img/np/ct.webp)}.np.fxvr{--npI:url(img/np/vr.webp)}.np.fxcp{--npI:url(img/np/cp.webp)}.np.fxkl{--npI:url(img/np/kl.webp)}.np.fxkg{--npI:url(img/np/kg.webp)}.np.fxgs{--npI:url(img/np/gs.webp)}.np.fxte{--npI:url(img/np/te.webp)}' +
    '.np.f12,.np.fxkl{animation-duration:2.6s,3s}.np.fxkg,.np.fxct{animation-duration:2.6s,7s}' +
    /* rà soát 02/12/2026: khung ảnh ở thẻ tên bé (cỡ M) bớt lề hai bên để tên không bị cắt; cỡ L chừa lề theo hoạ tiết từng khung để chữ không đè lên viền */
    '.np.npi.M{padding:.85em 1.7em}.np.npi.M.fxvr,.np.npi.M.fxcp,.np.npi.M.fxkl,.np.npi.M.fxkg,.np.npi.M.fxgs{padding-top:1.05em;padding-bottom:1em}' +
    '.np.npi.L{padding:1em 2.6em}.np.npi.L.f11{padding:1em 3.1em}.np.npi.L.fxct{padding:1em 3.3em}.np.npi.L.fxte{padding:1.1em 3.2em}' +
    '.np.npi.L.fxcp{padding:1.4em 3.7em 1.3em}.np.npi.L.fxvr,.np.npi.L.fxkg{padding:1.3em 3em 1.2em}.np.npi.L.fxkl{padding:1.4em 2.8em 1.2em}.np.npi.L.fxgs{padding:1.35em 3em 1.15em 3.4em}' +
    '.whoBtn .np.npi{padding-left:1.75em!important;padding-right:1.75em!important;min-width:0}' +
    /* 11/12/2026 (bố mẹ báo chữ trong khung lệch): đo phần nền tối giữa từng khung ảnh rồi đặt lề trên, dưới để chữ nằm giữa phần nền đó, không đè hoa văn (S thanh trên, M, L, L ở ô chọn bé) */
    '.np.npi.S.f11{padding-top:0.54em;padding-bottom:0.54em}.np.npi.M.f11{padding-top:0.93em;padding-bottom:0.93em}.np.npi.L.f11{padding-top:0.90em;padding-bottom:0.90em}.whoBtn .np.npi.L.f11{padding-top:1.06em;padding-bottom:1.06em}.np.npi.S.f12{padding-top:0.68em;padding-bottom:0.63em}.np.npi.M.f12{padding-top:1.16em;padding-bottom:1.08em}.np.npi.L.f12{padding-top:1.12em;padding-bottom:1.04em}.whoBtn .np.npi.L.f12{padding-top:1.33em;padding-bottom:1.23em}.np.npi.S.fxbt{padding-top:0.42em;padding-bottom:0.42em}.np.npi.M.fxbt{padding-top:0.73em;padding-bottom:0.73em}.np.npi.L.fxbt{padding-top:0.71em;padding-bottom:0.71em}.whoBtn .np.npi.L.fxbt{padding-top:0.82em;padding-bottom:0.82em}.np.npi.S.fxct{padding-top:0.67em;padding-bottom:0.68em}.np.npi.M.fxct{padding-top:1.15em;padding-bottom:1.16em}.np.npi.L.fxct{padding-top:1.11em;padding-bottom:1.12em}.whoBtn .np.npi.L.fxct{padding-top:1.32em;padding-bottom:1.33em}.np.npi.S.fxvr{padding-top:1.09em;padding-bottom:0.54em}.np.npi.M.fxvr{padding-top:1.84em;padding-bottom:0.94em}.np.npi.L.fxvr{padding-top:1.77em;padding-bottom:0.91em}.whoBtn .np.npi.L.fxvr{padding-top:2.14em;padding-bottom:1.07em}.np.npi.S.fxcp{padding-top:1.40em;padding-bottom:0.70em}.np.npi.M.fxcp{padding-top:2.36em;padding-bottom:1.20em}.np.npi.L.fxcp{padding-top:2.27em;padding-bottom:1.16em}.whoBtn .np.npi.L.fxcp{padding-top:2.76em;padding-bottom:1.38em}.np.npi.S.fxkl{padding-top:1.26em;padding-bottom:0.60em}.np.npi.M.fxkl{padding-top:2.12em;padding-bottom:1.03em}.np.npi.L.fxkl{padding-top:2.04em;padding-bottom:0.99em}.whoBtn .np.npi.L.fxkl{padding-top:2.48em;padding-bottom:1.17em}.np.npi.S.fxkg{padding-top:0.89em;padding-bottom:0.24em}.np.npi.M.fxkg{padding-top:1.51em;padding-bottom:0.44em}.np.npi.L.fxkg{padding-top:1.45em;padding-bottom:0.42em}.whoBtn .np.npi.L.fxkg{padding-top:1.75em;padding-bottom:0.47em}.np.npi.S.fxgs{padding-top:0.71em;padding-bottom:0.30em}.np.npi.M.fxgs{padding-top:1.21em;padding-bottom:0.54em}.np.npi.L.fxgs{padding-top:1.17em;padding-bottom:0.52em}.whoBtn .np.npi.L.fxgs{padding-top:1.39em;padding-bottom:0.59em}.np.npi.S.fxte{padding-top:0.71em;padding-bottom:0.33em}.np.npi.M.fxte{padding-top:1.21em;padding-bottom:0.59em}.np.npi.L.fxte{padding-top:1.17em;padding-bottom:0.57em}.whoBtn .np.npi.L.fxte{padding-top:1.39em;padding-bottom:0.66em}' +
    '.np.npi.S.fxgs{padding-left:2.05em;padding-right:1.15em}.np.npi.M.fxgs{padding-left:2.15em;padding-right:1.25em}.np.npi.L.fxgs{padding-left:3.7em;padding-right:2.7em}.whoBtn .np.npi.fxgs{padding-left:2.15em!important;padding-right:1.3em!important}' +
    '.np.npi.M.f11,.np.npi.M.fxct,.np.npi.M.fxte{padding-left:2.1em;padding-right:2.1em}.np.npi.M.fxvr{padding-left:1.8em;padding-right:1.8em}.np.npi.S.fxcp{padding-left:3.3em;padding-right:3.3em}.np.npi.M.fxcp{padding-left:3.6em;padding-right:3.6em}.np.npi.L.fxcp{padding-left:3.9em;padding-right:3.9em}.whoBtn .np.npi.fxcp{padding-left:2.6em!important;padding-right:2.6em!important;font-size:15px!important}' +
    '.whoBtn .np.aw5.np{padding-left:1.55em;padding-right:1.55em}.whoBtn .np.aw5 .npAw{display:none}' +
    /* iPad (Safari) vẽ ô tối sau tên khi chữ lấp lánh có bóng: chuyển bóng sáng từ tên ra khối chữ bên ngoài */
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){.np.f5 .npN>b,.np.f10 .npN>b,.np.npi .npN>b{filter:none}' +
    '.np.f5 .npN{filter:drop-shadow(0 1px 0 #78350F) drop-shadow(0 0 .6px #78350F)}.np.f10 .npN{filter:drop-shadow(0 0 4px rgba(196,181,253,.9))}' +
    '.np.npi .npN{filter:drop-shadow(0 0 3px rgba(253,224,71,.9)) drop-shadow(0 1px 1px #000)}.np.f12 .npN,.np.fxkl .npN{filter:drop-shadow(0 0 4px rgba(240,171,252,.95)) drop-shadow(0 1px 1px #000)}' +
    '.np.fxgs .npN{filter:drop-shadow(0 0 3px rgba(255,255,255,.9)) drop-shadow(0 1px 1px #000)}.np.fxte .npN,.np.fxvr .npN,.np.fxcp .npN{filter:drop-shadow(0 0 4px rgba(251,146,60,.95)) drop-shadow(0 1px 1px #000)}.np.aw5 .npN{filter:none}}' +
    /* 12/12/2026 (bố mẹ chọn phương án A): khung cấp 7–10 và 8 viền (Lửa Xanh, Tường Thành, ★1–★4, Quán Quân, Phi Công) vẽ bằng ảnh như khung 11, 12; bỏ viền vẽ bằng mã cũ, lề trên dưới đo theo phần nền tối giữa ảnh */
    '.np.f7{--npI:url(img/np/khung7.webp)}.np.f8{--npI:url(img/np/khung8.webp)}.np.f9{--npI:url(img/np/khung9.webp)}.np.f10{--npI:url(img/np/khung10.webp)}.np.fxlx{--npI:url(img/np/lx.webp)}.np.fxtt{--npI:url(img/np/tt.webp)}.np.fxqq{--npI:url(img/np/qq.webp)}.np.fxpd{--npI:url(img/np/pd.webp)}.np.fxa1{--npI:url(img/np/a1.webp)}.np.fxa2{--npI:url(img/np/a2.webp)}.np.fxa3{--npI:url(img/np/a3.webp)}.np.fxa4{--npI:url(img/np/a4.webp)}' +
    /* khung cấp 1–6 (vẽ bằng mã) đẹp dần theo cấp, để bước lên khung ảnh cấp 7 không hụt hẫng */
    '.np.f1{box-shadow:0 2px 6px -2px rgba(15,23,42,.18)}' +
    '.np.f2{border:3px solid transparent;background:linear-gradient(#FFFBF5,#FFF7ED) padding-box,linear-gradient(135deg,#C08040,#F3D2A8,#A9662E,#E7C29A) border-box;box-shadow:0 3px 8px -3px rgba(169,102,46,.55)}' +
    '.np.f3{box-shadow:0 0 0 2px rgba(255,255,255,.9),0 3px 10px -3px rgba(71,85,105,.6)}.np.f3::after{content:"✦";position:absolute;top:-9px;right:12%;font-size:11px;color:#94A3B8;animation:npTw 2s ease-in-out infinite}' +
    '.np.f4{box-shadow:0 0 0 2px rgba(255,255,255,.8),0 0 12px rgba(245,158,11,.45)}.np.f4::before{content:"⭐";position:absolute;left:-7px;top:-10px;font-size:13px;animation:npTw 2.2s ease-in-out infinite}' +
    '.np.f5{box-shadow:0 0 0 2px #fff,0 0 0 4px #F59E0B,0 6px 16px -4px rgba(217,119,6,.85)}' +
    '.np.f6{box-shadow:0 0 0 2px rgba(255,255,255,.85),0 0 18px rgba(56,189,248,.65)}' +
    '.np.npi.npi{border:0;margin-top:0;box-shadow:none;color:#fff;background-color:transparent;border-radius:0}.np.npi.npi::before,.np.npi.npi::after{content:none;display:none}' +
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){.np.npi.f7 .npN>b{background-image:linear-gradient(90deg,#FDE68A,#FFFFFF,#A5F3FC,#FBCFE8,#FDE68A);animation-duration:3s}.np.npi.f8 .npN>b{background-image:linear-gradient(90deg,#FDE047,#FFFFFF,#FB923C,#FEF3C7,#FDE047);animation-duration:3s}.np.npi.f9 .npN>b{background-image:linear-gradient(90deg,#A7F3D0,#FFFFFF,#6EE7B7,#FDE68A,#A7F3D0);animation-duration:3s}.np.npi.f10 .npN>b{background-image:linear-gradient(90deg,#FFFFFF,#C4B5FD,#F0ABFC,#FFFFFF,#A5B4FC);animation-duration:3s}.np.npi.fxlx .npN>b{background-image:linear-gradient(90deg,#BAE6FD,#FFFFFF,#67E8F9,#E0F2FE,#BAE6FD);animation-duration:3s}.np.npi.fxtt .npN>b{background-image:linear-gradient(90deg,#FFFFFF,#E7E5E4,#FECACA,#FFFFFF,#D6D3D1);animation-duration:3s}.np.npi.fxqq .npN>b{background-image:linear-gradient(90deg,#FDE68A,#FFFFFF,#FACC15,#FEF3C7,#FDE68A);animation-duration:3s}.np.npi.fxpd .npN>b{background-image:linear-gradient(90deg,#FFFFFF,#E2E8F0,#BAE6FD,#FFFFFF,#CBD5E1);animation-duration:3s}.np.npi.fxa1 .npN>b{background-image:linear-gradient(90deg,#FFFFFF,#E2E8F0,#F8FAFC,#CBD5E1,#FFFFFF);animation-duration:3s}.np.npi.fxa2 .npN>b{background-image:linear-gradient(90deg,#E0F2FE,#FFFFFF,#7DD3FC,#F0F9FF,#E0F2FE);animation-duration:3s}.np.npi.fxa3 .npN>b{background-image:linear-gradient(90deg,#F5D0FE,#FFFFFF,#C084FC,#FAE8FF,#F5D0FE);animation-duration:3s}.np.npi.fxa4 .npN>b{background-image:linear-gradient(90deg,#FEF08A,#FFFFFF,#FBBF24,#FFFBEB,#FEF08A);animation-duration:3s}}' +
    '.np.npi.S.f7{padding-top:0.92em;padding-bottom:0.35em}.np.npi.M.f7{padding-top:1.49em;padding-bottom:0.56em}.np.npi.L.f7{padding-top:1.49em;padding-bottom:0.56em}.whoBtn .np.npi.L.f7{padding-top:1.76em;padding-bottom:0.66em}.np.npi.S.f8{padding-top:1.22em;padding-bottom:0.57em}.np.npi.M.f8{padding-top:1.98em;padding-bottom:0.92em}.np.npi.L.f8{padding-top:1.98em;padding-bottom:0.92em}.whoBtn .np.npi.L.f8{padding-top:2.34em;padding-bottom:1.08em}.np.npi.S.f9{padding-top:0.54em;padding-bottom:0.54em}.np.npi.M.f9{padding-top:0.87em;padding-bottom:0.87em}.np.npi.L.f9{padding-top:0.87em;padding-bottom:0.87em}.whoBtn .np.npi.L.f9{padding-top:1.02em;padding-bottom:1.02em}.np.npi.S.f10{padding-top:1.05em;padding-bottom:0.38em}.np.npi.M.f10{padding-top:1.70em;padding-bottom:0.62em}.np.npi.L.f10{padding-top:1.70em;padding-bottom:0.62em}.whoBtn .np.npi.L.f10{padding-top:2.01em;padding-bottom:0.73em}.np.npi.S.fxlx{padding-top:1.21em;padding-bottom:0.53em}.np.npi.M.fxlx{padding-top:1.96em;padding-bottom:0.86em}.np.npi.L.fxlx{padding-top:1.96em;padding-bottom:0.86em}.whoBtn .np.npi.L.fxlx{padding-top:2.32em;padding-bottom:1.02em}.np.npi.S.fxtt{padding-top:0.70em;padding-bottom:0.32em}.np.npi.M.fxtt{padding-top:1.13em;padding-bottom:0.52em}.np.npi.L.fxtt{padding-top:1.13em;padding-bottom:0.52em}.whoBtn .np.npi.L.fxtt{padding-top:1.33em;padding-bottom:0.61em}.np.npi.S.fxqq{padding-top:1.54em;padding-bottom:0.68em}.np.npi.M.fxqq{padding-top:2.50em;padding-bottom:1.09em}.np.npi.L.fxqq{padding-top:2.50em;padding-bottom:1.09em}.whoBtn .np.npi.L.fxqq{padding-top:2.95em;padding-bottom:1.29em}.np.npi.S.fxpd{padding-top:0.70em;padding-bottom:0.34em}.np.npi.M.fxpd{padding-top:1.13em;padding-bottom:0.54em}.np.npi.L.fxpd{padding-top:1.13em;padding-bottom:0.54em}.whoBtn .np.npi.L.fxpd{padding-top:1.33em;padding-bottom:0.64em}.np.npi.S.fxa1{padding-top:1.11em;padding-bottom:0.56em}.np.npi.M.fxa1{padding-top:1.79em;padding-bottom:0.91em}.np.npi.L.fxa1{padding-top:1.79em;padding-bottom:0.91em}.whoBtn .np.npi.L.fxa1{padding-top:2.11em;padding-bottom:1.07em}.np.npi.S.fxa2{padding-top:0.48em;padding-bottom:0.65em}.np.npi.M.fxa2{padding-top:0.78em;padding-bottom:1.04em}.np.npi.L.fxa2{padding-top:0.78em;padding-bottom:1.04em}.whoBtn .np.npi.L.fxa2{padding-top:0.92em;padding-bottom:1.23em}.np.npi.S.fxa3{padding-top:1.22em;padding-bottom:0.58em}.np.npi.M.fxa3{padding-top:1.97em;padding-bottom:0.94em}.np.npi.L.fxa3{padding-top:1.97em;padding-bottom:0.94em}.whoBtn .np.npi.L.fxa3{padding-top:2.33em;padding-bottom:1.11em}.np.npi.S.fxa4{padding-top:1.59em;padding-bottom:0.83em}.np.npi.M.fxa4{padding-top:2.57em;padding-bottom:1.35em}.np.npi.L.fxa4{padding-top:2.57em;padding-bottom:1.35em}.whoBtn .np.npi.L.fxa4{padding-top:3.04em;padding-bottom:1.59em}' +
    '@keyframes npSw{0%{background-position:150% 0,0 0}70%,100%{background-position:-50% 0,0 0}}' +
    '.np.f4::after{content:"✦";position:absolute;top:-9px;right:16%;color:#F59E0B;font-size:11px;animation:npTw 1.8s ease-in-out infinite}' +
    '.np.fxa1::after,.np.fxa2::after,.np.fxa3::after,.np.fxa4::after,.np.fxqq::after{content:"✦";position:absolute;bottom:-9px;right:14%;font-size:12px;animation:npTw 1.6s ease-in-out infinite .8s}.np.fxa1::after{color:#94A3B8}.np.fxa2::after{color:#38BDF8}.np.fxa3::after{color:#C084FC}.np.fxa4::after,.np.fxqq::after{color:#F59E0B}' +
    '@keyframes npFl{0%,100%{transform:scale(1) rotate(-6deg)}50%{transform:scale(1.18) rotate(6deg)}}@keyframes npBo{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}' +
    '@media (prefers-reduced-motion:reduce){.np.npi,.np.f8::before,.np.fxlx::before,.np.fxlx::after,.np.fxqq::before{animation:none!important}}' +
    /* 12/12/2026 (iPhone lag ở Huy hiệu): đang cuộn, hoặc khung tên nằm ngoài màn hình, thì tạm dừng hiệu ứng khung tên để máy vẽ kịp */
    'html.npscr .np,html.npscr .np *,html.npscr .np::before,html.npscr .np::after,html.npscr .np *::before,html.npscr .np *::after,.np.npoff,.np.npoff *,.np.npoff::before,.np.npoff::after,.np.npoff *::before,.np.npoff *::after{animation-play-state:paused!important}' +
    /* 26/12/2026: chữ chạy màu và vệt sáng, hào quang chạy khoảng 16 giây rồi đứng yên (máy phải tô lại từng khung hình, để mãi thì trang của bé luôn bận); lấp lánh, nhún nhảy vẫn chạy */
    /* 16/12/2026 (anh chọn: bảng tên nhẹ hơn): chữ chạy màu, vệt sáng, ánh lấp lánh của bảng tên chỉ chạy ở tên to trang của bé (#pHi),
       Trang trí tên (#npCard) và bảng chúc mừng (#bdPop); thanh trên cùng, bảng thi đua, danh sách... đứng yên (như trang chủ, bản 0189) để máy không vẽ lại suốt giờ học */
    '.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np),.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np) *,.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np)::before,.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np)::after,.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np) *::before,.np:not(#pHi .np):not(#npCard .np):not(#bdPop .np) *::after{animation:none!important}.np.npi:not(#pHi .np):not(#npCard .np):not(#bdPop .np){background-image:var(--npI)!important;background-size:100% 100%!important}' +
    /* 🌸 bé gái (bố mẹ chốt 12/12/2026, phương án A): khung cấp 1–6 tông hồng, tím, ngọc trai; khung 8 Hoa Hồng Lửa, khung 11 Thiên Nga Hoàng Kim (ảnh img/np/khung8g, khung11g). Cùng cấp, cùng điều kiện như khung của các bạn */
    '.np.g.f1{border-color:#FBCFE8}.np.g.f1 .npN>b{color:#9D174D}' +
    '.np.g.f2{border:3px solid transparent;background:linear-gradient(#FFF7FB,#FDF2F8) padding-box,linear-gradient(135deg,#F472B6,#FBCFE8,#DB2777,#F9A8D4) border-box;box-shadow:0 3px 8px -3px rgba(219,39,119,.5)}.np.g.f2 .npN>b{color:#BE185D}' +
    '.np.g.f3{border:3px solid transparent;background:linear-gradient(#fff,#FDF4FF) padding-box,linear-gradient(135deg,#FDF2F8,#D8B4FE,#FFFFFF,#F0ABFC) border-box;box-shadow:0 0 0 2px rgba(255,255,255,.9),0 3px 10px -3px rgba(168,85,247,.55)}.np.g.f3::after{color:#E879F9}.np.g.f3 .npN>b{color:#86198F}' +
    '.np.g.f4{background:linear-gradient(#FFF1F2,#fff) padding-box,linear-gradient(90deg,#BE185D,#FBCFE8,#F472B6,#FFF1F2,#BE185D) border-box;background-size:100% 100%,300% 100%;color:#831843;box-shadow:0 0 0 2px rgba(255,255,255,.8),0 0 12px rgba(244,114,182,.5)}.np.g.f4::before{content:"🌸"}.np.g.f4::after{color:#F472B6}.np.g.f4 .npN>b{color:#BE185D}' +
    '.np.g.f5{border-color:#F9A8D4;background:linear-gradient(135deg,#EC4899,#FBCFE8 45%,#EC4899);color:#500724;box-shadow:0 0 0 2px #fff,0 0 0 4px #EC4899,0 6px 16px -4px rgba(219,39,119,.85)}.np.g.f5 .npN>b{color:#FFF1F2;text-shadow:0 1px 0 #831843,0 0 2px #831843}' +
    '.np.g.f6{background:linear-gradient(135deg,#FDF4FF,#F3E8FF) padding-box,linear-gradient(135deg,#C084FC,#F0ABFC,#A855F7,#F9A8D4,#C084FC) border-box;background-size:100% 100%,300% 300%;color:#581C87;box-shadow:0 0 0 2px rgba(255,255,255,.85),0 0 18px rgba(217,70,239,.6)}.np.g.f6::before{color:#E879F9}.np.g.f6::after{color:#F472B6}.np.g.f6 .npN>b{color:#7E22CE}' +
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){.np.g.f2 .npN>b{background-image:linear-gradient(90deg,#BE185D,#F472B6,#BE185D,#DB2777,#BE185D)}.np.g.f3 .npN>b{background-image:linear-gradient(90deg,#701A75,#C026D3,#F5D0FE,#86198F,#701A75)}.np.g.f4 .npN>b{background-image:linear-gradient(90deg,#9D174D,#EC4899,#9D174D,#DB2777,#9D174D)}.np.g.f5 .npN>b{background-image:linear-gradient(90deg,#FFF1F2,#FBCFE8,#FFFFFF,#FBCFE8,#FFF1F2)}.np.g.f5 .npN{filter:drop-shadow(0 1px 0 #831843) drop-shadow(0 0 .6px #831843)}.np.g.f6 .npN>b{background-image:linear-gradient(90deg,#7E22CE,#DB2777,#A21CAF,#9333EA,#7E22CE)}' +
    '.np.npi.g.f8 .npN>b{background-image:linear-gradient(90deg,#FBCFE8,#FFFFFF,#FDA4AF,#FEF3C7,#FBCFE8)}.np.npi.g.f11 .npN>b{background-image:linear-gradient(90deg,#FDE68A,#FFFFFF,#FBCFE8,#FFFBEB,#FDE68A)}}' +
    '.np.g.f8{--npI:url(img/np/khung8g.webp)}.np.g.f11{--npI:url(img/np/khung11g.webp)}' +
    '.np.npi.S.g.f8{padding-top:1.28em;padding-bottom:0.72em}.np.npi.M.g.f8,.np.npi.L.g.f8{padding-top:2.07em;padding-bottom:1.17em}.whoBtn .np.npi.L.g.f8{padding-top:2.45em;padding-bottom:1.37em}' +
    '.np.npi.S.g.f11{padding-top:1.17em;padding-bottom:0.53em}.np.npi.M.g.f11{padding-top:2.02em;padding-bottom:0.92em}.np.npi.L.g.f11{padding-top:1.94em;padding-bottom:0.88em}.whoBtn .np.npi.L.g.f11{padding-top:2.30em;padding-bottom:1.04em}' +
    /* 🚻 khung 1–6 người lớn (13/12/2026): nam xanh đen ánh bạc, nữ hồng ngọc sâm panh; khung 7–12 dùng ảnh của bé cùng giới */
    '.np.na.f2{border-color:#94A3B8}.np.na.f2 .npN>b{color:#334155}' +
    '.np.na.f3{background:linear-gradient(#fff,#F1F5F9) padding-box,linear-gradient(135deg,#E2E8F0,#475569,#F8FAFC,#1E293B) border-box}' +
    '.np.na.f4{background:linear-gradient(#F8FAFC,#fff) padding-box,linear-gradient(90deg,#1E3A8A,#CBD5E1,#334155,#E2E8F0,#1E3A8A) border-box;background-size:100% 100%,300% 100%;color:#1E293B}.np.na.f4 .npN>b{color:#1E3A8A}' +
    '.np.na.f5{border-color:#CBD5E1;background:linear-gradient(135deg,#475569,#E2E8F0 45%,#475569);color:#0F172A;box-shadow:0 0 0 2px rgba(255,255,255,.6),0 4px 14px -4px rgba(30,41,59,.8)}.np.na.f5 .npN>b{color:#F8FAFC;text-shadow:0 1px 0 #0F172A,0 0 2px #0F172A}' +
    '.np.na.f6{background:linear-gradient(135deg,#0F172A,#1E293B) padding-box,linear-gradient(135deg,#94A3B8,#F8FAFC,#38BDF8,#CBD5E1,#94A3B8) border-box;background-size:100% 100%,300% 300%;color:#E2E8F0}.np.na.f6 .npN>b,.np.na.f6 small{color:#E0F2FE}.np.na.f6::before,.np.na.f6::after{color:#7DD3FC}' +
    '.np.g.nf.f2{background:linear-gradient(#FFF7F5,#FFF1F2) padding-box,linear-gradient(135deg,#FDA4AF,#FFE4E6,#E11D48,#FECDD3) border-box}.np.g.nf.f2 .npN>b{color:#9F1239}' +
    '.np.g.nf.f3{background:linear-gradient(#fff,#FFF7ED) padding-box,linear-gradient(135deg,#FFF7ED,#E7C6A5,#FFFFFF,#D6A77A) border-box}.np.g.nf.f3 .npN>b{color:#9A3412}' +
    '.np.g.nf.f4{background:linear-gradient(#FFF7F5,#fff) padding-box,linear-gradient(90deg,#9F1239,#FBCFE8,#B76E79,#FDE68A,#9F1239) border-box;background-size:100% 100%,300% 100%}.np.g.nf.f4::before{content:"🌹"}.np.g.nf.f4 .npN>b{color:#9F1239}' +
    '.np.g.nf.f5{border-color:#FDE68A;background:linear-gradient(135deg,#B76E79,#FDE68A 45%,#B76E79);color:#4C0519;box-shadow:0 0 0 2px #fff,0 0 0 4px #B76E79,0 6px 16px -4px rgba(159,18,57,.7)}.np.g.nf.f5 .npN>b{color:#FFF7ED;text-shadow:0 1px 0 #881337,0 0 2px #881337}' +
    '.np.g.nf.f6{background:linear-gradient(135deg,#FFF1F2,#FDF2F8) padding-box,linear-gradient(135deg,#B76E79,#FDE68A,#F9A8D4,#E7C6A5,#B76E79) border-box;background-size:100% 100%,300% 300%;color:#881337}.np.g.nf.f6 .npN>b{color:#BE185D}' +
    '@supports ((-webkit-background-clip:text) or (background-clip:text)){.np.na.f3 .npN>b{background-image:linear-gradient(135deg,#1E293B,#64748B 40%,#1E293B 62%,#334155)}.np.na.f4 .npN>b{background-image:linear-gradient(90deg,#1E3A8A,#475569,#1E3A8A,#334155,#1E3A8A)}.np.na.f5 .npN>b{background-image:linear-gradient(90deg,#F8FAFC,#CBD5E1,#FFFFFF,#CBD5E1,#F8FAFC)}.np.na.f6 .npN>b{background-image:linear-gradient(90deg,#E2E8F0,#7DD3FC,#F8FAFC,#BAE6FD,#E2E8F0)}' +
    '.np.g.nf.f2 .npN>b{background-image:linear-gradient(90deg,#9F1239,#E11D48,#9F1239)}.np.g.nf.f3 .npN>b{background-image:linear-gradient(90deg,#7C2D12,#C2410C,#FDBA74,#9A3412,#7C2D12)}.np.g.nf.f4 .npN>b{background-image:linear-gradient(90deg,#9F1239,#B76E79,#9F1239,#BE185D,#9F1239)}.np.g.nf.f5 .npN>b{background-image:linear-gradient(90deg,#FFF7ED,#FDE68A,#FFFFFF,#FECDD3,#FFF7ED)}.np.g.nf.f6 .npN>b{background-image:linear-gradient(90deg,#9F1239,#B45309,#BE185D,#9F1239)}}';
  var NPS = 0, NPT = 0;
  function npScroll() { var h = document.documentElement; if (!NPS) { NPS = 1; h.classList.add('npscr'); } clearTimeout(NPT); NPT = setTimeout(function () { NPS = 0; h.classList.remove('npscr'); }, 200); }
  function npCss() { if (document.getElementById('npCss')) return; var st = document.createElement('style'); st.id = 'npCss'; st.textContent = NP_CSS; document.head.appendChild(st);
    if (!window.__npScr) { window.__npScr = 1; try { document.addEventListener('scroll', npScroll, { passive: true, capture: true }); } catch (e) { } } }
  /* khung tên ngoài màn hình (danh sách Trang trí tên dài) thì dừng hiệu ứng; gọi lại mỗi lần vẽ danh sách */
  var NPIO = null;
  B.npWatch = function (root) { if (!root || !window.IntersectionObserver) return; if (NPIO) NPIO.disconnect();
    NPIO = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('npoff', !e.isIntersecting); }); }, { rootMargin: '80px' });
    root.querySelectorAll('.np').forEach(function (n) { NPIO.observe(n); }); };
  /* size: 'L' (thẻ lớn: danh hiệu trên tên), 'M', 'S' (thanh tiêu đề) ; data: ghi đè dữ liệu (ứng dụng Từ vựng truyền thẳng) */
  /* biểu tượng nhỏ cạnh tên: theo loài thú bé đã chọn trong 🐾 Nuôi thú (chưa có thì dùng biểu tượng mặc định) */
  B.avOf = function (kid) {
    var k = B.kid(kid), T = window.THIDUA;
    try { if (T && T.SPECIES && T.spOf) { var sp = T.SPECIES[T.spOf(kid)]; if (sp && sp.e) return sp.e; } } catch (x) { }
    return k ? k.av : '';
  };
  /* 👑 viền Quán Quân Tuần (bố mẹ chốt 07/12/2026): chỉ bạn hạng 1 đấu trường tuần vừa chốt được đeo trong tuần này.
     Trả về true / false; null khi chưa có dữ liệu thi đua hoặc tuần trước chưa chốt (giữ nguyên như đã lưu). */
  B.weekChamp = function (kid) {
    try {
      var T = window.THIDUA, D = T && T.data && T.data(); if (!D || !D.lg || !T.monday || !T.rankChests) return null;
      var d = new Date(T.monday() + 'T00:00:00'); d.setDate(d.getDate() - 7); var w = ymd(d.getTime());
      if (!D.lg[w]) return null;
      return T.rankChests(kid).some(function (x) { return x.wk === w && x.r === 1; });
    } catch (x) { return null; }
  };
  B.nameplate = function (kid, size, data, opt) {
    npCss(); opt = opt || {};
    var k = B.kid(kid), name = k ? k.name : '', t = data || B.title(kid), sh = t && t.show || {};
    var f = typeof sh.f === 'string' && /^x[a-z0-9]{1,4}$/.test(sh.f) ? sh.f : (+sh.f || 1), te = sh.e || '', tn = sh.n || '', bd = '';
    /* 🚻 tên danh hiệu đã lưu theo bộ cũ → đổi sang bộ Nam/Nữ hiện tại ngay (không phải chờ mở Tiếng Anh) */
    var ts = k ? B.tset(kid) : 'b'; if (tn && TNREV[tn]) { var tx = B.tname(ts, TNREV[tn]); if (tx) { te = te ? tx[0] : te; tn = tx[1]; } }   /* 11/12/2026 bố mẹ yêu cầu: không hiện 3 huy hiệu nhỏ sau tên nữa, khung tên đã thể hiện thành tích */
    /* sang tuần mới mà không còn hạng 1 thì tự bỏ viền Quán Quân, về khung cấp cao nhất của bé; giành lại hạng 1 thì viền tự quay lại (nếu bé vẫn đang chọn) */
    if (t && t.rank) { var qq = (f === 'xqq' || (t && t.sel && t.sel.f === 'xqq')) ? B.weekChamp(kid) : null; if (f === 'xqq' && qq === false) f = Math.max(1, Math.min(12, +t.rank || 1)); else if (f !== 'xqq' && qq === true) f = 'xqq'; }
    var img = (typeof f === 'number' && f >= 7) || /^x(bt|ct|vr|cp|kl|kg|gs|te|lx|tt|qq|pd|a[1-4])$/.test(f);   // khung bằng ảnh (12/12/2026: khung cấp 7–10 và 8 viền vẽ lại bằng ảnh cho đẹp đều với khung 11, 12)
    /* ✨ thú Thức tỉnh ★5: khung tên Thức tỉnh riêng, đè lên khung danh hiệu (02/12/2026); bé chọn viền đặc biệt hoặc khung cấp 11, 12 thì giữ khung đã chọn */
    var aw5 = false; if (typeof f === 'number' && f < 11) try { aw5 = !!(window.THIDUA && THIDUA.awake && THIDUA.awake(kid) >= 5); } catch (x) { }
    function e(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    return '<span class="np ' + (size || 'M') + ' f' + f + ({ g: ' g', na: ' na', nf: ' g nf' }[ts] || '') + (img && !aw5 ? ' npi' : '') + (aw5 ? ' aw5' : '') + '"' + (tn ? ' title="' + e(tn) + '"' : '') + '>' + (aw5 ? '<span class="npAw">✦</span>' : '') + (te ? '<span class="npT">' + te + '</span>' : (opt.av && k ? '<span class="npT">' + B.avOf(kid) + '</span>' : '')) +
      '<span class="npN">' + (tn && size !== 'S' ? '<small>' + e(tn) + '</small>' : '') + '<b>' + e(name) + '</b></span>' + (bd && !opt.noBadges ? '<span class="npB">' + bd + '</span>' : '') + '</span>';
  };

  /* Cửa sổ báo nhận sao (dùng chung) */
  B.celebrate = function (lines) {
    lines = (lines || []).filter(function (x) { return x && x.v; });
    if (!lines.length) return;
    var tot = lines.reduce(function (s, x) { return s + x.v; }, 0);
    var el = document.createElement('div');
    el.setAttribute('role', 'dialog');
    el.style.cssText = 'position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:rgba(15,23,42,.45);padding:20px;font-family:system-ui,-apple-system,Segoe UI,sans-serif';
    el.innerHTML = '<div style="background:#fff;border-radius:24px;max-width:420px;width:100%;padding:24px 22px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25);border:3px solid #F59E0B">' +
      '<div style="font-size:54px;line-height:1">⭐</div>' +
      '<div style="font-size:26px;font-weight:800;color:#B45309;margin:6px 0 4px">+' + tot + ' sao thưởng!</div>' +
      lines.map(function (x) { return '<div style="font-size:16px;color:#334155;margin:4px 0">' + x.r.replace(/</g, '&lt;') + ' <b style="color:#B45309">+' + x.v + '</b></div>'; }).join('') +
      '<div style="font-size:13px;color:#64748B;margin-top:8px">Sao đã vào kho Sao thưởng chung.</div>' +
      '<button style="margin-top:14px;font-size:18px;font-weight:700;padding:12px 30px;border-radius:14px;border:0;background:#F59E0B;color:#fff;cursor:pointer">Tuyệt vời!</button></div>';
    el.querySelector('button').onclick = function () { el.remove(); };
    document.body.appendChild(el);
  };

  /* ----- Hàm thưởng dùng trong Toán / Tiếng Việt / Ngữ văn -----
     Trả về danh sách dòng sao đã ghi để ứng dụng hiện cho bé */
  B.awardRound = function (kid, src, c, n, label, opt) {
    opt = opt || {}; var R = RULES[kid]; if (!R || !n) return [];
    var kind = opt.kind || 'round', rule = R[kind] || R.round, out = [], pct = Math.round(c / n * 100);
    if (rule && n >= (rule.min || 0)) {
      var v = rule.steps ? stepStars(rule.steps, pct) : (c >= (rule.min || 0) ? rule.v : 0);
      if (v && (rule.cap == null || B.countToday(kid, kind) < rule.cap)) {
        var e = B.add(kid, { v: v, r: SRC[src].e + ' ' + (opt.title || rule.label) + (label ? ': ' + label : '') + ' (' + c + '/' + n + ')', src: src, k: kind });
        if (e) out.push(e);
      }
    }
    if (opt.firstKey && R.first && pct >= R.first.pct && !B.has(kid, opt.firstKey)) {
      var f = B.add(kid, { v: R.first.v, r: SRC[src].e + ' Lần đầu đạt ' + pct + '%' + (label ? ': ' + label : ''), src: src, k: 'first', key: opt.firstKey });
      if (f) out.push(f);
    }
    return out;
  };
  /* 🧮 ghi xu tính nhanh: kind 'd' (hằng ngày, tự cắt theo trần TN.cap) hoặc 'm' (mốc một lần, cần key) */
  B.tnToday = function (kid) { var d = ymd(), n = 0; B.extList(kid).forEach(function (e) { var m = e.src === 'tn' && /^tnd(\d+)$/.exec(e.k || ''); if (m && ymd(e.t) === d) n += +m[1]; }); return n; };
  B.tnAdd = function (kid, kind, xu, r, key) {
    if (TN.kids.indexOf(kid) < 0 || !(xu > 0)) return null;
    if (kind === 'm') { if (!key || B.has(kid, key)) return null; }
    else { xu = Math.min(xu, TN.cap - B.tnToday(kid)); if (!(xu > 0)) return null; }
    return B.add(kid, { v: 0, r: r + ' (+' + xu + ' 🪙)', src: 'tn', k: 'tn' + kind + xu, key: key || '' });
  };
  /* 🪙 chữ mô tả xu ITMC: 'r' lượt 10 câu, 'e' thi thử (09/12/2026) */
  B.itmcXuTxt = function (k) {
    if (k === 'r') { var r = ITMC.xr.slice().reverse(); return 'đúng ' + r.map(function (x, i) { var lo = x[0] / 10, hi = i + 1 < r.length ? r[i + 1][0] / 10 - 1 : 10; return (lo === hi ? lo : lo + '–' + hi) + ' câu +' + x[1]; }).join(', ') + ' 🪙'; }
    return ITMC.xe.slice().reverse().map(function (x, i) { return (i ? 'từ ' + x[0] + '% +' : 'từ ' + x[0] + '% điểm +') + x[1]; }).join(', ') + ' 🪙';
  };
  B.capLeft = function (kid, kind) { var r = RULES[kid] && RULES[kid][kind]; if (!r || r.cap == null) return Infinity; return Math.max(0, r.cap - B.countToday(kid, kind)); };

  /* 🪜 21/12/2026: bé đang theo luật Toán, Tiếng Việt các mức (chỉ xu, muc.js) */
  B.mlOn = function (kid) { var k = B.kid(kid); return !!(k && ML.apps.indexOf(k.app) >= 0 && ymd() >= ML.from); };
  B.mlRulesHtml = function (kid) { var k6 = /^lop[67]$/.test((B.kid(kid) || {}).app);
    return '<li><b>Mỗi bài</b>: Mức 1 Hiểu bài → Mức 2 Vận dụng → Mức 3 Thử thách → Kiểm tra bài, mỗi lượt 10 câu, đúng từ 8 câu là qua. Lần đầu qua: Mức 1 +' + ML.lv[0] + ', Mức 2 +' + ML.lv[1] + ', Mức 3 +' + ML.lv[2] + ' 🪙 (10/10 thêm +' + ML.full + ' 🪙); Kiểm tra bài +' + ML.kt + ' 🪙 và bài được tích ✓ thuộc. Làm lại để luyện thêm thì không có xu.</li>' +
      '<li><b>Đường tắt</b>: bài cũ đã đúng từ 90% hoặc bài vừa làm Mức 2 đúng cả 10 câu thì được vào thẳng Kiểm tra bài.</li>' +
      '<li><b>Đề chặng</b> (thuộc thêm 3 bài thì mở) và <b>đề cả chủ đề</b>, 20 câu: đúng từ ' + ML.de[0] + ' câu +' + ML.de[1] + ' 🪙, từ ' + ML.de2[0] + ' câu thêm +' + ML.de2[1] + ' 🪙 (tối đa ' + ML.deWeek + ' lần/tuần mỗi môn, mỗi ngày 1).</li>' +
      '<li><b>Bài kiểm tra 30 câu</b> theo giai đoạn: lần đầu đúng từ ' + ML.ky[0] + ' câu +' + ML.ky[1] + ' 🪙. Ba tuần cuối mỗi giai đoạn, “Bài hôm nay” cho làm thử đề này: Toán vào thứ Tư, thứ Bảy; ' + (k6 ? 'Ngữ văn' : 'Tiếng Việt') + ' vào thứ Năm, Chủ nhật; học được ít nhất 3 bài của môn thì mới có đề.</li>' +
      '<li><b>Khởi động</b> 5 câu cũ trước bài Toán: +3 🪙, mỗi ngày một lần.</li>' +
      '<li><b>Mỗi ngày</b> 1 bài Toán và 1 bài ' + (k6 ? 'Ngữ văn' : 'Tiếng Việt') + ' chưa thuộc (hoặc 1 đề chặng, 1 đề 30 câu), đúng từ 80%: mỗi môn +2 🏆 +10 🪙 như cũ.</li>';
  };
  /* Danh sách quy tắc để hiện cho bé và bố mẹ */
  B.rulesHtml = function (kid) {
    var R = RULES[kid]; if (!R) return '';
    var sub = kid === 'anhphong' ? 'Toán · Tiếng Việt' : 'Toán · Ngữ văn';
    function steps(s, n) { return s.map(function (x) { return (x[0] === 100 ? 'đúng hết' : 'từ ' + x[0] + '%') + ' → +' + x[1]; }).join(' · '); }
    var rows = [];
    Object.keys(R).forEach(function (k) {
      var r = R[k], t;
      if (r.steps) t = steps(r.steps);
      else if (k === 'write') t = 'bố mẹ chấm từ +' + r.min + ' đến +' + r.max;
      else t = '+' + r.v;
      rows.push('<li><b>' + r.label + '</b>: ' + t + (r.cap != null ? ' <span>(tối đa ' + r.cap + ' lần/ngày)</span>' : '') + '</li>');
    });
    var it = '';
    it += '<div style="font-weight:700;margin:10px 0 4px">🧮 Tính nhanh (chỉ xu, không có sao, tính riêng)</div><ul style="margin:0;padding-left:20px;line-height:1.6">' +
      '<li><b>Làm tốt</b> (một lượt từ 20 câu, đúng từ 90%): +' + TN.good + ' 🪙 · <b>Rất tốt</b> (đúng hết 20 câu hoặc đạt mục tiêu Thử thách 1 phút): +' + TN.great + ' 🪙 · <b>Phá kỉ lục</b>: +' + TN.rec + ' 🪙 <span>(tối đa ' + TN.cap + ' 🪙/ngày)</span></li>' +
      '<li><b>Thuộc chắc một bảng nhân</b> hoặc <b>một bảng chia</b>: +' + TN.table + ' 🪙 · đủ 8 bảng nhân và chia 2–9: thêm +' + TN.all + ' 🪙 · <b>vượt một mức Cộng trừ nhanh</b>' + (kid === 'anhphong' ? '' : ' hoặc <b>một chặng Tính nhanh</b>') + ': +' + TN.level + ' 🪙 (mỗi mốc một lần)</li></ul>';
    if (B.itmcOn(kid)) {   /* 🏅 Luyện thi ITMC (06/12/2026; mở cho Mun, Thanh Nghị 12/12/2026) */
      var st = B.itmcStar(kid), fr = (ITMC.xuFree || []).indexOf(kid) >= 0, e = ITMC.ends[kid] || (st && ITMC.starEnds[kid]), p = e ? e.split('-') : null;
      it += '<div style="font-weight:700;margin:10px 0 4px">🏅 Luyện Toán ITMC (' + (p ? 'đến hết ' + p[2] + '/' + p[1] + ', ' : '') + (st ? '' : 'chỉ xu, ') + 'tính riêng)</div><ul style="margin:0;padding-left:20px;line-height:1.6">' +
        '<li><b>Luyện 10 câu</b>: ' + (st ? steps(ITMC.round.steps) + ' <span>(tối đa ' + ITMC.round.cap + ' lần/ngày)</span>; xu: ' : '') + B.itmcXuTxt('r') + ' <span>(' + (fr ? 'không giới hạn' : 'tối đa ' + ITMC.xrCap + ' lượt/ngày') + ')</span></li>' +
        '<li><b>Thi thử 30 câu</b> (theo % điểm): ' + (st ? steps(ITMC.exam.steps) + ' <span>(tối đa ' + ITMC.exam.cap + ' lần/ngày)</span>; xu: ' : '') + B.itmcXuTxt('e') + ' <span>(' + (fr ? 'lần nào đạt cũng có xu' : '1 lần/ngày') + ')</span></li>' +
        '<li><b>Xong việc lộ trình trong ngày</b>: ' + (st ? '+' + ITMC.plan.v + ' ⭐, kèm ' : '') + '+' + ITMC.xp + ' 🪙</li>' +
        (ITMC.fast && ITMC.fast.kids.indexOf(kid) >= 0 && B.ymd(new Date()) <= ITMC.fast.to ? '<li><b>⚡ Luyện thi cấp tốc 20 câu</b> (' + ITMC.fast.from.slice(8) + '–' + ITMC.fast.to.slice(8) + '/12): đúng ' + ITMC.xf.slice().reverse().map(function (x) { return 'từ ' + x[0] + ' câu +' + x[1]; }).join(', ') + ' 🪙 <span>(' + (fr ? 'không giới hạn' : ITMC.xfCap + ' lần/ngày') + ')</span></li>' : '') + '</ul>';
    }
    if (B.mlOn(kid)) return '<div style="font-weight:700;margin-bottom:4px">' + sub + ' (chỉ xu, không có sao)</div><ul style="margin:0;padding-left:20px;line-height:1.6">' + B.mlRulesHtml(kid) + (R.drill ? '<li><b>' + R.drill.label + '</b>: +' + R.drill.v + ' ⭐ <span>(tối đa ' + R.drill.cap + ' lần/ngày)</span></li>' : '') + '</ul>' + it;   /* 🪜 21/12/2026: giữ sao phá kỉ lục */
    return '<div style="font-weight:700;margin-bottom:4px">' + sub + '</div><ul style="margin:0;padding-left:20px;line-height:1.6">' + rows.join('') + '</ul>' + it;
  };

  /* 🌷 Huy hiệu của Sam (12/12/2026): định nghĩa dùng chung cho tuvung.html (bộ sưu tập, danh hiệu) và thidua.js (xu huy hiệu, bố mẹ chốt: Đồng 3, Bạc 6, Vàng 12, Kim cương 25, Huyền thoại 50) */
function mnStat(kid){var kd={id:kid};const o={so:0,chu:0,en:0,kp:0,pso:0,pchu:0,pen:0,pkp:0,L:0,N:0,W:0,K:0,a4:0,stk:0,pw:0,early:0,wknd:0,back:0,pd:0},seen={},A=[],D={};
  try{if(window.BANK&&B.extList)B.extList(kd.id).forEach(e=>{const k=e&&e.src==='mn'&&String(e.key||'');if(!k||seen[k])return;seen[k]=1;let m;
    if((m=/^mn\|t\|(\d{4}-\d\d-\d\d)\|(so|chu|en|kp)\|(\d+)\|(\d+)$/.exec(k))){o[m[2]]++;const pf=+m[3]>=+m[4];if(pf)o['p'+m[2]]++;(D[m[1]]||(D[m[1]]={}))[m[2]]=pf;if(new Date(e.t).getHours()<7)o.early=1}
    else if(/^mn\|L\|/.test(k))o.L++;else if(/^mn\|N\|/.test(k))o.N++;else if(/^mn\|K\|/.test(k))o.K++;
    else if((m=/^mn\|W\|(\d+)$/.exec(k)))o.W=Math.max(o.W,+m[1]);
    else if((m=/^mn\|a4\|(\d{4}-\d\d-\d\d)$/.exec(k)))A.push(m[1])})}catch(e){}
  A.sort();o.a4=A.length;const dt=d=>{const p=d.split('-');return new Date(+p[0],p[1]-1,+p[2])},gap=(a,b)=>Math.round((dt(b)-dt(a))/864e5),has={};A.forEach(d=>has[d]=1);
  let run=0;A.forEach((d,i)=>{run=i&&gap(A[i-1],d)===1?run+1:1;o.stk=Math.max(o.stk,run);if(i&&gap(A[i-1],d)>=5)o.back=1;
    const w=dt(d).getDay();if(w===6){const n=new Date(dt(d));n.setDate(n.getDate()+1);const s2=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');if(has[s2])o.wknd=1}
    if(w===1){let ok=1;for(let j=0;j<7;j++){const n=new Date(dt(d));n.setDate(n.getDate()+j);const s2=n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');if(!has[s2]){ok=0;break}}o.pw+=ok}});
  Object.keys(D).forEach(d=>{const x=D[d];if(x.so&&x.chu&&x.en&&x.kp)o.pd++});
  return o}
function mnDefs(kid){const c=mnStat(kid),B=[],add=(id,g,t,e,n,d,v,goal,secret)=>B.push({id:'mn_'+id,g,t,e,n,d,v:Math.min(v,goal),goal,ok:v>=goal,secret:!!secret});
  // 🔢 Số
  add('n3','mnso',1,'🐞','Bọ Rùa Biết Đếm','Thuộc 3 con số',c.N,3);
  add('n5','mnso',1,'🌼','Năm Cánh Hoa Xinh','Thuộc 5 con số',c.N,5);
  add('n10','mnso',2,'🎀','Nơ Hồng Số Mười','Thuộc các số từ 0 đến 10',c.N,10);
  add('n15','mnso',3,'🧁','Cô Bé Bánh Ngọt Số','Thuộc 15 con số',c.N,15);
  add('n21','mnso',4,'💎','Công Chúa Những Con Số','Thuộc các số từ 0 đến 20',c.N,21);
  add('sd10','mnso',1,'🫧','Bong Bóng Đếm Số','Qua Trạm Số 10 ngày',c.so,10);
  add('sd30','mnso',2,'🦄','Kỳ Lân Đếm Sao','Qua Trạm Số 30 ngày',c.so,30);
  add('sd60','mnso',3,'🌈','Cầu Vồng Toán Học','Qua Trạm Số 60 ngày',c.so,60);
  add('sd100','mnso',4,'👸','Nàng Tiên Số Học','Qua Trạm Số 100 ngày',c.so,100);
  add('sd200','mnso',5,'🏰','Nữ Hoàng Vương Quốc Số','Qua Trạm Số 200 ngày',c.so,200);
  add('sp1','mnso',1,'⭐','Ngôi Sao Tí Hon','Trạm Số đúng hết 6/6 câu',c.pso,1);
  add('sp20','mnso',3,'🌟','Chòm Sao Đúng Hết','20 lần Trạm Số đúng hết',c.pso,20);
  // 🔤 Chữ cái
  add('l3','mnchu',1,'🌷','Nụ Tulip Chữ Cái','Thuộc 3 chữ cái',c.L,3);
  add('l10','mnchu',2,'🦋','Bướm Xinh Biết Chữ','Thuộc 10 chữ cái',c.L,10);
  add('l20','mnchu',3,'🌸','Vườn Hoa Hai Mươi Chữ','Thuộc 20 chữ cái',c.L,20);
  add('l29','mnchu',4,'👑','Công Chúa Bảng Chữ Cái','Thuộc đủ 29 chữ cái',c.L,29);
  add('cd10','mnchu',1,'✏️','Bút Chì Hồng','Qua Trạm Chữ cái 10 ngày',c.chu,10);
  add('cd30','mnchu',2,'📒','Cuốn Vở Xinh Xắn','Qua Trạm Chữ cái 30 ngày',c.chu,30);
  add('cd60','mnchu',3,'🪄','Đũa Phép Chữ Cái','Qua Trạm Chữ cái 60 ngày',c.chu,60);
  add('cd100','mnchu',4,'🧚','Tiên Nữ Con Chữ','Qua Trạm Chữ cái 100 ngày',c.chu,100);
  add('cd200','mnchu',5,'📖','Nữ Hoàng Chữ Nghĩa','Qua Trạm Chữ cái 200 ngày',c.chu,200);
  add('cp1','mnchu',1,'🍓','Dâu Tây Tinh Mắt','Trạm Chữ cái đúng hết 6/6 câu',c.pchu,1);
  add('cp20','mnchu',3,'🔮','Quả Cầu Pha Lê','20 lần Trạm Chữ cái đúng hết',c.pchu,20);
  // 🐶 Tiếng Anh
  add('w10','mnen',1,'🐣','Gà Con Nói Tiếng Anh','Thuộc chắc 10 từ tiếng Anh',c.W,10);
  add('w20','mnen',1,'🐰','Thỏ Bông Hello','Thuộc chắc 20 từ',c.W,20);
  add('w40','mnen',2,'🐱','Mèo Hồng Biết Nói','Thuộc chắc 40 từ',c.W,40);
  add('w60','mnen',2,'🦢','Thiên Nga Nhỏ','Thuộc chắc 60 từ',c.W,60);
  add('w100','mnen',3,'🎠','Vòng Quay Ngựa Gỗ','Thuộc chắc 100 từ',c.W,100);
  add('w150','mnen',4,'🌺','Hoa Hậu Từ Vựng','Thuộc chắc 150 từ',c.W,150);
  add('w200','mnen',5,'👸','Công Chúa Hai Trăm Từ','Thuộc chắc cả 200 từ đầu tiên',c.W,200);
  add('ed10','mnen',1,'🎈','Bóng Bay Hello','Qua Trạm Tiếng Anh 10 ngày',c.en,10);
  add('ed30','mnen',2,'🍭','Kẹo Mút Cầu Vồng','Qua Trạm Tiếng Anh 30 ngày',c.en,30);
  add('ed60','mnen',3,'🎵','Hộp Nhạc Ngọt Ngào','Qua Trạm Tiếng Anh 60 ngày',c.en,60);
  add('ed100','mnen',4,'🪽','Đôi Cánh Thiên Thần','Qua Trạm Tiếng Anh 100 ngày',c.en,100);
  add('ed200','mnen',5,'🌍','Cô Bé Vòng Quanh Thế Giới','Qua Trạm Tiếng Anh 200 ngày',c.en,200);
  add('ep1','mnen',1,'👂','Đôi Tai Thỏ Ngọc','Trạm Tiếng Anh đúng hết 6/6 câu',c.pen,1);
  add('ep20','mnen',2,'💗','Trái Tim Biết Nghe','20 lần Trạm Tiếng Anh đúng hết',c.pen,20);
  add('ep50','mnen',3,'🎧','Tai Nghe Lấp Lánh','50 lần Trạm Tiếng Anh đúng hết',c.pen,50);
  add('ep100','mnen',4,'💍','Nhẫn Kim Cương Hello','100 lần Trạm Tiếng Anh đúng hết',c.pen,100);
  // 🌏 Khám phá
  add('k1','mnkp',1,'🚦','Cô Bé Đi Đường Ngoan','Xong 1 chủ đề Khám phá',c.K,1);
  add('k2','mnkp',2,'🧧','Bé Xinh Đón Tết','Xong 2 chủ đề Khám phá',c.K,2);
  add('k3','mnkp',3,'🌱','Người Làm Vườn Tí Hon','Xong 3 chủ đề Khám phá',c.K,3);
  add('k6','mnkp',4,'🗺️','Nhà Thám Hiểm Váy Hồng','Xong 6 chủ đề Khám phá',c.K,6);
  add('k9','mnkp',5,'🎓','Sẵn Sàng Vào Lớp Một','Xong 9 chủ đề Khám phá',c.K,9);
  add('kd10','mnkp',1,'🐚','Vỏ Ốc Nghe Chuyện','Qua Trạm Khám phá 10 ngày',c.kp,10);
  add('kd30','mnkp',2,'🦜','Chim Xanh Kể Chuyện','Qua Trạm Khám phá 30 ngày',c.kp,30);
  add('kd60','mnkp',3,'🌻','Hoa Hướng Dương Ham Hiểu','Qua Trạm Khám phá 60 ngày',c.kp,60);
  add('kd100','mnkp',4,'🪐','Cô Bé Khám Phá Vũ Trụ','Qua Trạm Khám phá 100 ngày',c.kp,100);
  add('kp1','mnkp',1,'🍀','Cỏ Bốn Lá','Trạm Khám phá đúng hết 6/6 câu',c.pkp,1);
  add('kp20','mnkp',2,'🦋','Bướm Nhỏ Thông Minh','20 lần Trạm Khám phá đúng hết',c.pkp,20);
  add('kp50','mnkp',3,'🌙','Trăng Non Hiểu Biết','50 lần Trạm Khám phá đúng hết',c.pkp,50);
  // 💖 Chăm học
  add('a1','mnch',1,'🌷','Bông Hoa Đầu Tiên','Qua đủ 4 trạm trong một ngày',c.a4,1);
  add('a7','mnch',1,'💐','Bó Hoa Bảy Ngày','7 ngày qua đủ 4 trạm',c.a4,7);
  add('a30','mnch',2,'🏡','Ngôi Nhà Hoa Hồng','30 ngày qua đủ 4 trạm',c.a4,30);
  add('a60','mnch',3,'⛲','Khu Vườn Đài Phun Nước','60 ngày qua đủ 4 trạm',c.a4,60);
  add('a100','mnch',4,'🏯','Lâu Đài Trăm Ngày','100 ngày qua đủ 4 trạm',c.a4,100);
  add('a200','mnch',5,'🌌','Công Chúa Chăm Ngoan','200 ngày qua đủ 4 trạm',c.a4,200);
  add('s3','mnch',1,'🕯️','Ngọn Nến Hồng','Đủ 4 trạm 3 ngày liền',c.stk,3);
  add('s7','mnch',2,'🏮','Đèn Lồng Bảy Ngày','Đủ 4 trạm 7 ngày liền',c.stk,7);
  add('s14','mnch',2,'🎐','Chuông Gió Hai Tuần','Đủ 4 trạm 14 ngày liền',c.stk,14);
  add('s30','mnch',3,'🌹','Hoa Hồng Bền Bỉ','Đủ 4 trạm 30 ngày liền',c.stk,30);
  add('s60','mnch',4,'🦚','Chim Công Rực Rỡ','Đủ 4 trạm 60 ngày liền',c.stk,60);
  add('s100','mnch',5,'🐦‍🔥','Phượng Hoàng Hồng','Đủ 4 trạm 100 ngày liền',c.stk,100);
  add('pw1','mnch',3,'💎','Tuần Lễ Kim Cương','Đủ 4 trạm cả 7 ngày một tuần (thứ Hai đến Chủ nhật)',c.pw,1);
  add('pw4','mnch',4,'👛','Túi Ngọc Bốn Tuần','4 tuần đủ 4 trạm cả 7 ngày',c.pw,4);
  // 🎁 Bí mật
  add('early','mnbm',2,'🐓','Cô Bé Dậy Sớm','Qua một trạm trước 7 giờ sáng',c.early,1,true);
  add('wknd','mnbm',2,'🎪','Cuối Tuần Vui Học','Đủ 4 trạm cả thứ Bảy và Chủ nhật',c.wknd,1,true);
  add('back','mnbm',2,'💪','Trở Lại Thật Giỏi','Quay lại đủ 4 trạm sau khi nghỉ từ 4 ngày',c.back,1,true);
  add('pd1','mnbm',3,'🏆','Ngày Hoàn Hảo','Cả 4 trạm đều đúng hết trong một ngày',c.pd,1,true);
  add('pd5','mnbm',3,'🎇','Năm Ngày Hoàn Hảo','5 ngày cả 4 trạm đều đúng hết',c.pd,5,true);
  return B}
  B.mnStat = mnStat; B.mnDefs = mnDefs; B.MN_XU = { 1: 3, 2: 6, 3: 12, 4: 25, 5: 50 };
  B.mnBadgeXu = function (kid) { try { return mnDefs(kid).filter(function (x) { return x.ok; }).reduce(function (s, x) { return s + (B.MN_XU[x.t] || 0); }, 0); } catch (e) { return 0; } };
  window.BANK = B;
})();
