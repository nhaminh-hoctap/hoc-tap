/* ============================================================
   🔊 GIỌNG ĐỌC CHUNG cho mọi máy: iPad, iPhone, Android, máy tính Windows / Mac (bản 0120, 11/12/2026)
   Mọi ứng dụng gọi GIONG.say(...) để đọc tiếng Việt hoặc tiếng Anh; GIONG.stop() để dừng.
   - Ưu tiên giọng có sẵn trong máy, đúng ngôn ngữ (vi / en), giọng tốt đứng trước
     (Cao cấp / Nâng cao trên iPad, Natural / Online trên Edge, Google trên Chrome và Android).
   - Không bao giờ đọc tiếng Việt bằng giọng tiếng Anh (lỗi cũ: iPad, máy tính chưa có giọng tiếng Việt thì đọc bằng giọng mặc định).
   - Máy không có giọng đúng ngôn ngữ (thường gặp: Chrome trên Windows, Android chưa tải giọng) → không đọc,
     hiện lời nhắc GIONG.help(lang) cách cài giọng theo loại máy (Windows: mở bằng Microsoft Edge có sẵn giọng tiếng Việt).
     Bản 0122: đã thử đọc qua mạng bằng âm thanh Google Dịch nhưng Chrome chặn (ERR_BLOCKED_BY_ORB) nên tắt (NET = false).
   - Chia câu dài (≤ 180 ký tự) vì Chrome trên máy tính hay tự dừng khi một lượt đọc quá dài;
     đọc lần lượt từng câu, có canh giờ khi máy không báo "đọc xong"; gọi resume() vì Chrome có lúc kẹt ở trạng thái tạm dừng.
   - iPad mới mở chưa có danh sách giọng: chờ tối đa 1,5 giây rồi mới chọn.
   - Bản 0168: giọng nam tiếng Anh đổi từ Ryan sang hfc_male (enm2.onnx) sau khi máy nghe lại 6.591 từ (Ryan nuốt âm cuối, đúng ~50%).
   - Bản 0165 (13/12/2026): GIỌNG TẢI VỀ MÁY (khối AI bên dưới). Bộ giọng AI (Piper, chạy ngay trong trình duyệt) nằm ở thư mục giong/:
     tiếng Việt (vi.onnx), tiếng Anh cô Lessac (enf.onnx, mặc định) và thầy Daniel (enm2.onnx, giọng nam hfc_male; trước 0168 là Ryan), cùng phần mềm đọc (onnxruntime-web, piper_phonemize).
     Vào trang là tải ngầm (4G hay wifi), cất trong IndexedDB, lần sau có ngay, không cần mạng. Khi bộ giọng đã sẵn thì ƯU TIÊN đọc bằng nó
     (giống nhau trên mọi máy, iPad để im lặng vẫn kêu); chưa tải xong, máy cũ không chạy được, hoặc bé chọn "Giọng của máy" thì đọc như cũ.
     Giọng tiếng Anh: GIONG.setEn('enf'|'enm'|'may'), tiếng Việt: GIONG.setVi('ai'|'may') (nút 🔊 Giọng đọc ở trang chủ, bản 0166;
     Từ vựng → ⚙️ Cài đặt → Nguồn giọng đọc), lưu trên máy (giong_en_v1, giong_vi_v1).
     Bản thử (artifact) đặt window.GIONG_GOI trước khi nạp tệp này để đổi tên tệp (.txt dạng base64).
   ============================================================ */
(function () {
  'use strict';
  if (window.GIONG) return;
  var SS = window.speechSynthesis || null, UT = window.SpeechSynthesisUtterance || null;
  if (!UT) SS = null;
  var UA = navigator.userAgent || '';
  var IOS = /iPad|iPhone|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var ANDROID = /Android/i.test(UA), WIN = /Windows/i.test(UA), MAC = !IOS && /Macintosh/i.test(UA);
  var VS = [];
  function load() { try { VS = SS ? (SS.getVoices() || []) : []; } catch (e) { VS = []; } return VS; }
  if (SS) { load(); try { if (SS.addEventListener) SS.addEventListener('voiceschanged', load); } catch (e) { } }

  var RX = { vi: /^vi([-_]|$)/i, en: /^en([-_]|$)/i };
  // giọng "vui" của máy Apple (Eloquence, giọng hiệu ứng): chỉ dùng khi không còn giọng nào khác
  var ODD = /eloquence|novelty|bad news|good news|bells|boing|bubbles|cellos|whisper|wobble|zarvox|trinoids|pipe organ|superstar|jester|albert|bahh|\bfred\b|junior|ralph|kathy|grandma|grandpa|rocko|shelley|\breed\b|sandy|\beddy\b|\bflo\b/;
  function score(v, lg) {
    var s = ((v.name || '') + ' ' + (v.voiceURI || '')).toLowerCase(), n = 0;
    if (/premium|cao cấp|cao cap/.test(s)) n += 6; else if (/enhanced|nâng cao|nang cao/.test(s)) n += 5;
    if (/natural|neural|online/.test(s)) n += 5;
    if (/google/.test(s)) n += 3;
    if (lg === 'en') { if (/en[-_]us/i.test(v.lang)) n += 2; if (/samantha|ava|allison|aria|jenny|zira|google us/.test(s)) n += 1; }
    if (ODD.test(s)) n -= 8;
    if (v.localService === false && navigator.onLine === false) n -= 20;
    return n;
  }
  function voices(lg) { var r = RX[lg] || RX.vi; return load().filter(function (v) { return r.test(v.lang || ''); }).sort(function (a, b) { return score(b, lg) - score(a, lg); }); }
  function voice(lg) { return voices(lg)[0] || null; }
  var NET = false;   // đọc qua mạng: tắt từ bản 0122 vì trình duyệt chặn (xem đầu tệp)
  function online() { return NET && navigator.onLine !== false; }

  /* ---- chia câu ---- */
  function split(t) {
    t = String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); if (!t) return [];
    var out = [];
    t.replace(/([.!?;:…])\s+(?=\S)/g, '$1\n').split('\n').forEach(function (s) {
      s = s.trim(); if (!s) return;
      if (s.length <= 180) { out.push(s); return; }
      var cur = '';
      s.replace(/([,，])\s+/g, '$1\n').split('\n').forEach(function (p) {
        if ((cur + ' ' + p).trim().length <= 180) { cur = (cur + ' ' + p).trim(); return; }
        if (cur) out.push(cur);
        cur = '';
        while (p.length > 180) { var k = p.lastIndexOf(' ', 180); if (k < 40) k = 180; out.push(p.slice(0, k).trim()); p = p.slice(k).trim(); }
        cur = p;
      });
      if (cur) out.push(cur);
    });
    return out.filter(function (s) { return /[A-Za-z0-9À-ỹ]/.test(s); });
  }

  /* ---- giọng qua mạng (một thẻ âm thanh dùng lại, mở khoá ngay lúc bé bấm để iPad cho phát) ---- */
  var AUD = null, SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  function aud() { if (!AUD) { AUD = new Audio(); AUD.setAttribute('playsinline', ''); AUD.preload = 'auto'; } return AUD; }
  function prime() { try { var a = aud(); if (a.src && !a.paused) return; a.onended = a.onerror = null; a.src = SILENT; var p = a.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
  function url(t, lg, rate) { return 'https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=' + (lg === 'en' ? 'en' : 'vi') + (rate < 0.8 ? '&ttsspeed=0.5' : '') + '&q=' + encodeURIComponent(t); }

  var TOK = 0, WD = null, KEEP = null, FAILS = 0, ENDF = null, BAREOK = {}, NOBARE = {};
  function stop() {
    TOK++; clearTimeout(WD); KEEP = null;
    var f = ENDF; ENDF = null; if (f) f();   // lượt đọc đang dở bị dừng: vẫn báo xong để nút loa tắt sáng
    try { if (SS && (SS.speaking || SS.pending)) SS.cancel(); } catch (e) { }
    if (AUD) { try { AUD.onended = AUD.onerror = null; AUD.pause(); } catch (e) { } }
  }

  function norm(parts, lg) {
    if (parts == null) return [];
    if (!Array.isArray(parts)) parts = [parts];
    var L = [];
    parts.forEach(function (p) {
      var t = p, l = lg;
      if (Array.isArray(p)) { t = p[0]; l = p[1] === 'en' ? 'en' : 'vi'; }
      split(t).forEach(function (c) { L.push({ t: c, lg: l }); });
    });
    return L;
  }

  /* GIONG.say(parts, o)
     parts: chữ, hoặc mảng chữ, hoặc mảng [chữ, 'vi'|'en']
     o: { lang:'vi'|'en' (mặc định vi), rate (1 = thường; số riêng: rate:{vi:.95,en:.85}), voice: {en: giọng chọn sẵn},
          onend(), onnovoice(lang) } */
  /* tốc độ đọc chung (giong_speed_v1, lưu trên máy): 0,7 rất chậm · 0,85 chậm · 1 vừa · 1,15 nhanh */
  function speed() { var v = 1; try { v = +localStorage.getItem('giong_speed_v1') || 1; } catch (e) { } return Math.max(0.6, Math.min(1.3, v)); }
  function say(parts, o) {
    o = o || {};
    var busy = false; try { busy = !!(SS && (SS.speaking || SS.pending)); } catch (e) { }
    stop(); var my = TOK, done = false;
    var L = norm(parts, o.lang === 'en' ? 'en' : 'vi');
    function finish() { if (done) return; done = true; if (ENDF === finish) ENDF = null; KEEP = null; if (o.onend) try { o.onend(); } catch (e) { } }
    ENDF = finish;
    if (!L.length) { finish(); return my; }
    var SPD = speed();   /* tốc độ đọc chung chọn ở ⚙️ Cài đặt trang chủ (13/12/2026), nhân với tốc độ riêng của từng chỗ */
    function rate(lg) { var r = o.rate; if (r && typeof r === 'object') r = r[lg]; r = (+r || 1) * SPD; return Math.max(0.5, Math.min(1.6, r)); }
    function pick(lg) { var v = o.voice && o.voice[lg]; if (v && SS) return v; return SS ? voice(lg) : null; }
    var told = {};
    // giọng tải về máy: dùng khi đã sẵn sàng (o.ai === false: bé chọn giọng của máy)
    var EK = o.en;   /* 18/12/2026: hội thoại người lớn: mỗi người nói một giọng tải về (o.en = 'enf' cô Lessac | 'enm' thầy Daniel) */
    L.forEach(function (c) { c.ai = o.ai !== false && (AI.on(c.lg, EK) || !!(AI.has && AI.has(c.t, c.lg, rate(c.lg), EK))); });   // 16/12/2026: câu đã cất / từ thu sẵn thì đọc ngay bằng giọng tải về
    var Q = [];
    function prep(i) {
      if (Q[i]) return Q[i];
      var before = i > 0 && L[i - 1].ai ? prep(i - 1).catch(function () { }) : Promise.resolve();
      Q[i] = before.then(function () { if (my !== TOK) throw new Error('dừng'); return AI.synth(L[i].t, L[i].lg, rate(L[i].lg), EK); });
      return Q[i];
    }
    function viaAI(i, next, fallback) {
      var a = aud(), fired = false;
      function bad() { if (fired || my !== TOK) return; fired = true; clearTimeout(WD); fallback(); }
      prep(i).then(function (r) {
        if (my !== TOK) { URL.revokeObjectURL(r.url); return; }
        if (i + 1 < L.length && L[i + 1].ai) prep(i + 1).catch(function () { });   // soạn sẵn câu sau trong lúc đọc câu này
        function end() { if (fired || my !== TOK) return; fired = true; clearTimeout(WD); try { URL.revokeObjectURL(r.url); } catch (e) { } next(); }
        a.onended = end; a.onerror = bad;
        try { a.src = r.url; a.playbackRate = r.pr || 1; var p = a.play(); if (p && p.catch) p.catch(bad); } catch (e) { bad(); return; }
        WD = setTimeout(end, r.sec * 1000 + 3000);
      }, bad);
    }
    function novoice(lg) { if (told[lg]) return; told[lg] = 1; try { if (o.onnovoice) o.onnovoice(lg); else note(help(lg)); } catch (e) { } }

    function viaNet(c, next) {
      var a = aud(), ok = false;
      a.onended = function () { ok = true; FAILS = 0; next(); };
      a.onerror = function () { if (my !== TOK) return; if (++FAILS >= 3) NET = false; novoice(c.lg); next(); };
      try { a.src = url(c.t, c.lg, rate(c.lg)); a.playbackRate = rate(c.lg) < 0.8 ? 1 : rate(c.lg); var p = a.play(); if (p && p.catch) p.catch(function () { if (my === TOK && !ok) { a.onerror && a.onerror(); } }); }
      catch (e) { a.onerror(); }
    }
    function run(i) {
      if (my !== TOK) return;
      if (i >= L.length) { finish(); return; }
      var c = L[i];
      if (c.ai) { viaAI(i, function () { run(i + 1); }, function () { c.ai = false; run(i); }); return; }
      var v = pick(c.lg), fired = false;
      function next() { if (fired || my !== TOK) return; fired = true; clearTimeout(WD); run(i + 1); }
      if (v) {
        var u = new UT(c.t); u.voice = v; u.lang = v.lang || (c.lg === 'en' ? 'en-US' : 'vi-VN'); u.rate = rate(c.lg);
        KEEP = u;   // giữ lại, kẻo Chrome dọn mất và không báo đọc xong
        u.onend = next;
        u.onerror = function (ev) {
          var er = ev && ev.error;
          if (er === 'interrupted' || er === 'canceled') { next(); return; }
          if (fired || my !== TOK) return; fired = true; clearTimeout(WD);
          // giọng của máy lỗi (giọng Google trên Chrome hay lỗi khi mạng chập chờn) → thử giọng qua mạng
          if (online()) viaNet(c, function () { run(i + 1); }); else run(i + 1);
        };
        try { SS.resume(); } catch (e) { }
        try { SS.speak(u); } catch (e) { next(); return; }
        var lim = 2500 + c.t.length * 130 / u.rate;
        WD = setTimeout(function chk() { if (my !== TOK || fired) return; var sp = false; try { sp = SS.speaking || SS.pending; } catch (e) { } if (sp) { WD = setTimeout(chk, 1000); return; } next(); }, lim);
      } else if (online()) viaNet(c, function () { run(i + 1); });
      else if (blind(c.lg)) bare(c, next);
      else { novoice(c.lg); run(i + 1); }
    }
    /* 12/12/2026 (máy Android của Su báo "chưa có giọng" dù máy có): nhiều máy Android / trình duyệt không đưa ra danh sách giọng
       (getVoices rỗng) nhưng vẫn đọc được khi chỉ báo ngôn ngữ. Thử đọc không chọn giọng; máy báo lỗi hoặc không đọc thì mới nhắc cài giọng.
       Tiếng Anh: thử ở mọi máy (giọng mặc định đọc tiếng Anh vẫn đúng). Tiếng Việt: chỉ Android khi danh sách giọng rỗng
       (máy tính thiếu giọng Việt sẽ đọc bằng giọng Anh — lỗi cũ, không thử). */
    function blind(lg) { return !!SS && (lg === 'en' || (ANDROID && !load().length)) && !NOBARE[lg]; }
    function bare(c, next) {
      var u = new UT(c.t), started = false; u.lang = c.lg === 'en' ? 'en-US' : 'vi-VN'; u.rate = rate(c.lg);
      KEEP = u;
      u.onstart = function () { started = true; };
      u.onend = function () { if (started) BAREOK[c.lg] = 1; next(); };
      u.onerror = function (ev) {
        var er = ev && ev.error; if (er === 'interrupted' || er === 'canceled') { next(); return; }
        if (my !== TOK) return; if (!BAREOK[c.lg]) { NOBARE[c.lg] = 1; novoice(c.lg); } next();
      };
      try { SS.resume(); } catch (e) { }
      try { SS.speak(u); } catch (e) { NOBARE[c.lg] = 1; novoice(c.lg); next(); return; }
      var lim = 2500 + c.t.length * 130 / u.rate;
      WD = setTimeout(function chk() { if (my !== TOK) return; var sp = false; try { sp = SS.speaking || SS.pending; } catch (e) { }
        if (sp || started) { if (sp) { WD = setTimeout(chk, 1000); return; } BAREOK[c.lg] = 1; next(); return; }
        if (!BAREOK[c.lg]) novoice(c.lg); next(); }, lim);
    }
    var need = {}; L.forEach(function (c) { need[c.lg] = 1; });
    function ready() { for (var k in need) if (!pick(k)) return false; return true; }
    if (L.some(function (c) { return c.ai; })) { prime(); prep(0).catch(function () { }); run(0); return my; }
    // bộ giọng đã tải về nhưng chưa khởi động (vừa mở trang): chờ khởi động tối đa 4 giây rồi đọc bằng nó
    var wait = []; if (o.ai !== false) for (var lg0 in need) if (!AI.on(lg0, EK) && AI.can(lg0, EK)) wait.push(lg0);
    if (wait.length) {
      prime(); var gone = false;
      var go = function () { if (gone || my !== TOK) return; gone = true; L.forEach(function (c) { c.ai = o.ai !== false && AI.on(c.lg, EK); }); run(0); };
      Promise.all(wait.map(function (x) { return AI.session(x, EK); })).then(go, go); setTimeout(go, 4000);
      return my;
    }
    if (NET && !ready()) prime();   // có thể phải dùng giọng qua mạng: mở khoá âm thanh ngay trong lần bấm
    if (SS && !ready() && !load().length) {
      // danh sách giọng chưa có (iPad, Chrome vừa mở): đánh thức bộ đọc rồi chờ tối đa 1,5 giây
      if (IOS) { try { var z = new UT(' '); z.volume = 0; SS.speak(z); } catch (e) { } }
      var n = 0, t = setInterval(function () { if (my !== TOK) { clearInterval(t); return; } if (load().length || ++n > 15) { clearInterval(t); run(0); } }, 100);
      return my;
    }
    if (busy && !IOS) setTimeout(function () { run(0); }, 80);   // Chrome: nói ngay sau khi dừng câu cũ có lúc bị nuốt
    else run(0);
    return my;
  }


  /* ===== GIỌNG TẢI VỀ MÁY (bản 0165) ===== */
  var AI = (function () {
    var me = '';
    try { me = (document.currentScript && document.currentScript.src) || ''; } catch (e) { }
    var G = window.GIONG_GOI || {};
    var DIR = G.dir || (me ? me.replace(/[?#].*$/, '').replace(/[^\/]*$/, '') : '') + 'giong/';
    var B64 = !!G.b64, VER = G.ver || '1', QV = (/\?v=\d+/.exec(me) || [''])[0];
    var F = { ort: G.ort || ['ort-wasm-simd-threaded.wasm'], phw: G.phw || ['piper_phonemize.wasm'], phd: G.phd || ['piper_phonemize.data'],
      vi: G.vi || ['vi.onnx'], enf: G.enf || ['enf.onnx'], enm: G.enm || ['enm2.onnx'] };
    var SZ = G.sz || { 'ort-wasm-simd-threaded.wasm': 14848852, 'piper_phonemize.wasm': 635212, 'piper_phonemize.data': 18077249,
      'vi.onnx': 18579717, 'enf.onnx': 18579713, 'enm2.onnx': 18579718 };
    var ESP = { vi: 'vi', enf: 'en-us', enm: 'en-us' }, BASE_LS = { vi: 1.1, enf: 1, enm: 1 };
    var HAVE = {}, SESS = {}, MK = {}, LIB = null, BIN = {}, dead = false, got = 0, tot = 0, busyDl = false, dlDone = false;
    function enKey() { var v = ''; try { v = localStorage.getItem('giong_en_v1') || ''; } catch (e) { } return v === 'enm' || v === 'may' ? v : 'enf'; }
    function viKey() { var v = ''; try { v = localStorage.getItem('giong_vi_v1') || ''; } catch (e) { } return v === 'may' ? 'may' : 'ai'; }
    function keyOf(lg, ek) { if (lg !== 'en') return viKey() === 'may' ? '' : 'vi'; var k = enKey(); if (k === 'may') return ''; return (ek === 'enf' || ek === 'enm') && ek !== k && ready(ek) ? ek : k; }   // ek: giọng riêng cho một câu (hội thoại hai giọng); chưa tải xong thì dùng giọng đang chọn
    function simd() { try { return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11])); } catch (e) { return false; } }
    var OK = !!(window.indexedDB && window.WebAssembly && window.fetch && window.Promise && window.BigInt64Array && simd()) && !(navigator.deviceMemory && navigator.deviceMemory < 2);
    /* kho trên máy */
    var DBP = null;
    function db() { if (!DBP) DBP = new Promise(function (ok, no) { try { var r = indexedDB.open('giong-ai', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; } catch (e) { no(e); } }); return DBP; }
    function k(n) { return n + '@' + VER; }
    function has(n) { return db().then(function (d) { return new Promise(function (ok) { try { var q = d.transaction('f').objectStore('f').count(k(n)); q.onsuccess = function () { ok(q.result > 0); }; q.onerror = function () { ok(false); }; } catch (e) { ok(false); } }); }, function () { return false; }); }
    function get(n) { return db().then(function (d) { return new Promise(function (ok, no) { var q = d.transaction('f').objectStore('f').get(k(n)); q.onsuccess = function () { q.result ? ok(q.result) : no(new Error('thiếu ' + n)); }; q.onerror = function () { no(q.error); }; }); }); }
    function put(n, b) { return db().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction('f', 'readwrite'); t.objectStore('f').put(b, k(n)); t.oncomplete = function () { ok(); }; t.onerror = function () { no(t.error); }; t.onabort = function () { no(t.error); }; }); }); }
    function unb64(u) {
      var T = new Uint8Array(256).fill(255), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', i;
      for (i = 0; i < 64; i++) T[A.charCodeAt(i)] = i;
      var n = u.length; while (n && (u[n - 1] === 61 || T[u[n - 1]] === 255)) n--;
      var out = new Uint8Array(Math.floor(n * 3 / 4)), j = 0, acc = 0, bits = 0;
      for (i = 0; i < n; i++) { var v = T[u[i]]; if (v === 255) continue; acc = ((acc << 6) | v) & 0xffffff; bits += 6; if (bits >= 8) { bits -= 8; out[j++] = (acc >> bits) & 255; } }
      return j === out.length ? out : out.slice(0, j);
    }
    function fetchOne(n) {
      return fetch(DIR + n).then(function (r) {
        if (!r.ok) throw new Error('tải ' + n + ': ' + r.status);
        if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function (b) { got += b.byteLength; return new Uint8Array(b); });
        var rd = r.body.getReader(), parts = [], len = 0;
        function pump() { return rd.read().then(function (x) { if (x.done) return; parts.push(x.value); len += x.value.length; got += x.value.length; return pump(); }); }
        return pump().then(function () { var o = new Uint8Array(len), p = 0; parts.forEach(function (c) { o.set(c, p); p += c.length; }); return o; });
      }).then(function (u) { if (B64 && /\.txt$/.test(n)) u = unb64(u); return put(n, u.buffer).then(function () { HAVE[n] = 1; }); });
    }
    function order() { var e = enKey(), o = ['ort', 'phw', 'phd', 'vi', e === 'enm' ? 'enm' : 'enf', e === 'enm' ? 'enf' : 'enm'], L = []; o.forEach(function (x) { F[x].forEach(function (n) { L.push(n); }); }); return L; }
    function ready(key) { if (!key) return false; return F[key].every(function (n) { return HAVE[n]; }) && F.ort.concat(F.phw, F.phd).every(function (n) { return HAVE[n]; }); }
    // 13/12 bản 0168: giọng nam cũ (Ryan, máy nghe chỉ đúng ~50% từ) thay bằng giọng nam mới (hfc_male, ~92%) → xoá bản cũ khỏi máy
    var OLD = ['enm.onnx@1', 'enm.txt@1'];
    function cleanOld() { db().then(function (d) { try { var st = d.transaction('f', 'readwrite').objectStore('f'); OLD.forEach(function (x) { if (!F.enm.some(function (n) { return k(n) === x; })) st.delete(x); }); } catch (e) { } }, function () { }); }
    function download() {
      if (!OK || dead || busyDl || dlDone) return;
      cleanOld();
      busyDl = true;
      var L = order(); tot = 0; got = 0;
      Promise.all(L.map(function (n) { return has(n).then(function (h) { if (h) HAVE[n] = 1; else tot += SZ[n] || 0; }); })).then(function () {
        try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) { }
        var i = 0, fails = 0;
        function step() {
          while (i < L.length && HAVE[L[i]]) i++;
          if (i >= L.length) { busyDl = false; dlDone = true; if (!window.GIONG_LAZY || WARMED) warm(); return; }
          if (ready('vi') && (!window.GIONG_LAZY || WARMED)) warm();
          fetchOne(L[i]).then(function () { fails = 0; setTimeout(step, 50); }, function () { if (++fails >= 3) { busyDl = false; return; } setTimeout(step, 4000 * fails); });
        }
        step();
      }, function () { busyDl = false; });
    }
    function js(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function () { no(new Error('không nạp được ' + src)); }; document.head.appendChild(s); }); }
    function cat(names) { return Promise.all(names.map(get)).then(function (bs) { var n = 0; bs.forEach(function (b) { n += b.byteLength; }); var o = new Uint8Array(n), p = 0; bs.forEach(function (b) { o.set(new Uint8Array(b), p); p += b.byteLength; }); return o; }); }
    function lib() {
      if (!LIB) LIB = Promise.all([cat(F.ort), cat(F.phw), cat(F.phd)]).then(function (b) {
        BIN.ort = b[0].buffer; BIN.phw = b[1].buffer; BIN.phd = b[2].buffer;
        return (window.ort ? Promise.resolve() : js(DIR + 'ort.wasm.min.js')).then(function () { return window.createPiperPhonemize ? 0 : js(DIR + 'piper_phonemize.js'); });
      }).then(function () {
        var e = window.ort.env.wasm; e.numThreads = 1; e.wasmBinary = BIN.ort; e.wasmPaths = new URL(DIR, location.href).href; e.proxy = false;
      });
      LIB.catch(function () { LIB = null; });
      return LIB;
    }
    /* 16/12/2026 (Đợt 3 tối ưu): dựng bộ giọng và đọc câu trong Web Worker (giong/doc-nen.js) để iPad không khựng ~8 giây sau khi mở môn.
       Worker lỗi lần nào thì tắt hẳn chạy nền (WKBAD) và dùng cách cũ ngay trên luồng chính như trước. */
    var WK = null, WKBAD = !window.Worker, WSEQ = 0, WCB = {};
    function wkOff() { WKBAD = true; try { if (WK) WK.terminate(); } catch (e) { } WK = null; Object.keys(WCB).forEach(function (i) { var c = WCB[i]; delete WCB[i]; c[1](new Error('worker dừng')); }); Object.keys(SESS).forEach(function (q) { if (SESS[q] === 'wk') delete SESS[q]; }); }
    function wkCall(m, tr) {
      if (WKBAD) return Promise.reject(new Error('không chạy nền'));
      if (!WK) {
        try { WK = new Worker(DIR + 'doc-nen.js' + QV); } catch (e) { wkOff(); return Promise.reject(e); }
        WK.onmessage = function (ev) { var d = ev.data || {}, c = WCB[d.id]; if (!c) return; delete WCB[d.id]; d.ok ? c[0](d.r) : c[1](new Error(d.err)); };
        WK.onerror = function (ev) { try { ev.preventDefault(); } catch (e) { } wkOff(); };
        WK.postMessage({ id: ++WSEQ, op: 'cfg', cfg: { ver: VER, F: F, dir: new URL(DIR, location.href).href, q: QV } });
      }
      return new Promise(function (ok, no) { m.id = ++WSEQ; var t = setTimeout(function () { if (WCB[m.id]) { delete WCB[m.id]; wkOff(); no(new Error('worker quá lâu')); } }, m.op === 'sess' ? 90000 : 30000); WCB[m.id] = [function (r) { clearTimeout(t); ok(r); }, function (e) { clearTimeout(t); no(e); }]; WK.postMessage(m, tr || []); });
    }
    function session(key, both) {   // both: giữ cả hai giọng tiếng Anh (hội thoại hai người nói)
      if (!key || dead) return Promise.reject(new Error('không dùng'));
      if (SESS[key]) return Promise.resolve(SESS[key]);
      if (MK[key]) return MK[key];
      if (!ready(key)) return Promise.reject(new Error('chưa tải xong'));
      if (!WKBAD) {
        MK[key] = wkCall({ op: 'sess', key: key, both: !!both }).then(function () { SESS[key] = 'wk'; delete MK[key]; if (!both) ['enf', 'enm'].forEach(function (o) { if (key !== 'vi' && o !== key && SESS[o] === 'wk') delete SESS[o]; }); return 'wk'; },
          function () { delete MK[key]; wkOff(); return session(key, both); });
        return MK[key];
      }
      MK[key] = lib().then(function () { return cat(F[key]); }).then(function (m) { return window.ort.InferenceSession.create(m, { executionProviders: ['wasm'] }); })
        .then(function (s) {
          SESS[key] = s; delete MK[key];
          if (!both) ['enf', 'enm'].forEach(function (o) { if (key !== 'vi' && o !== key && SESS[o]) { try { SESS[o].release(); } catch (e) { } delete SESS[o]; } });   // chỉ giữ một giọng Anh cho nhẹ máy
          return s;
        }, function (e) { delete MK[key]; if (++FAILAI >= 2) dead = true; throw e; });
      return MK[key];
    }
    var FAILAI = 0, WARMED = false, WONLY;
    function warm(only, now) {   // only: 'vi' | 'en' — chỉ dựng giọng ứng dụng cần (14/12/2026), giọng kia dựng khi cần đọc
      WARMED = true;
      if (now) { setTimeout(function () { (keyOf('vi') && only !== 'en' ? session('vi') : Promise.resolve()).then(function () { var e = keyOf('en'); if (e && ready(e) && only !== 'vi') return session(e); }).catch(function () { }); }, 0); return; }   // 16/12/2026: môn gọi thì dựng ngay, không chờ máy rảnh
      var go = function () { (keyOf('vi') && only !== 'en' ? session('vi') : Promise.resolve()).then(function () { var e = keyOf('en'); if (e && ready(e) && only !== 'vi') return session(e); }).catch(function () { }); };
      if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 3000 }); else setTimeout(go, 1200);
    }
    /* 16/12/2026: dùng lại MỘT bộ tách âm (trước đây mỗi câu dựng lại bộ tách âm, chép 18 MB dữ liệu; thử trên máy: 15 câu dùng lại ra đúng như dựng mới) */
    var PHM = null, PHRES = null, PHMN = 0;
    function phon(text, lang) {
      if (PHM && ++PHMN > 40) PHM = null;   // 16/12/2026: dùng lại quá ~155 câu làm sập trang → 40 câu dựng lại một lần
      if (!PHM) { PHMN = 1; PHM = window.createPiperPhonemize({ wasmBinary: BIN.phw, getPreloadedPackage: function () { return BIN.phd; }, noInitialRun: true,
        print: function (d) { try { PHRES = JSON.parse(d).phoneme_ids; } catch (e) { } }, printErr: function () { } }); }
      PHM.catch(function () { PHM = null; });
      return PHM.then(function (m) { PHRES = null; try { m.callMain(['-l', lang, '--input', JSON.stringify([{ text: text }]), '--espeak_data', '/espeak-ng-data']); } catch (e) { } if (!PHRES) throw new Error('không tách được âm'); return PHRES; });
    }
    function wav(pcm) {
      var mx = 0, i; for (i = 0; i < pcm.length; i++) { var a = Math.abs(pcm[i]); if (a > mx) mx = a; }
      var g = mx > 0 ? 0.95 / mx : 1, SR = 22050, b = new ArrayBuffer(44 + pcm.length * 2), v = new DataView(b);
      function w(o, s) { for (var j = 0; j < s.length; j++) v.setUint8(o + j, s.charCodeAt(j)); }
      w(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
      v.setUint32(24, SR, true); v.setUint32(28, SR * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, pcm.length * 2, true);
      for (i = 0; i < pcm.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i] * g)) * 32767, true);
      return { url: URL.createObjectURL(new Blob([b], { type: 'audio/wav' })), sec: pcm.length / SR, buf: b };
    }
    // đọc một câu → địa chỉ âm thanh (blob) và độ dài
    /* ===== 16/12/2026 (anh muốn giọng đọc nhanh, không chờ): NHỚ ÂM THANH + TỪ VỰNG THU SẴN =====
       - Từ vựng thu sẵn bằng đúng giọng cô Lessac / thầy Daniel: am/ds.json (danh sách từ, 100 từ một gói) + am/<enf|enm>/<gói>.json
         (mp3, base64). Máy tải gói khi cần (Từ vựng gọi GIONG.ai.pre với từ sắp học, từ đã học), cất IndexedDB 'giong-am', đọc ngay, kể cả lúc giọng chưa dựng xong.
       - Câu đã đọc bằng giọng tải về được cất lại ('c|…'), lần sau phát ngay; quá ~40 MB thì bỏ nửa cũ nhất.
       - Lỗi gì thì bỏ qua, đọc như cũ. */
    var AM = (function () {
      var Q = null, HAS = {}, MAN = null, MANQ = null, GOT = {}, AGAIN = {}, LIST = [], RUN = false, MAXZ = 40e6;
      function K(t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim().toLowerCase().replace(/[.!?…;:,]+$/, ''); }
      function rr(r) { return String(Math.round((+r || 1) * 100) / 100); }
      function adb() { if (!Q) { Q = new Promise(function (ok, no) { try { var r = indexedDB.open('giong-am', 1); r.onupgradeneeded = function () { r.result.createObjectStore('a'); r.result.createObjectStore('k'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; } catch (e) { no(e); } }); Q.catch(function () { }); } return Q; }
      function req(st, mode, fn) { return adb().then(function (d) { return new Promise(function (ok, no) { var t = d.transaction(st, mode), q = fn(t.objectStore(st)); t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { no(t.error); }; }); }); }
      function z() { return +(localStorage.getItem('giong_am_z') || 0) || 0; }
      function setZ(v) { try { localStorage.setItem('giong_am_z', String(Math.max(0, Math.round(v)))); } catch (e) { } }
      var READY = window.indexedDB ? Promise.all([req('a', 'readonly', function (s) { return s.getAllKeys(); }), req('k', 'readonly', function (s) { return s.getAllKeys(); })])
        .then(function (r) { (r[0] || []).forEach(function (k) { HAS[k] = 1; }); (r[1] || []).forEach(function (k) { GOT[k] = 1; }); }, function () { }) : Promise.resolve();
      function kp(v, t) { return 'p|' + v + '|' + K(t); }
      function kc(v, t, r) { return 'c|' + v + '|' + rr(r) + '|' + K(t); }
      function has(t, lg, r, ek) { var v = keyOf(lg, ek); return !!v && (!!HAS[kp(v, t)] || !!HAS[kc(v, t, r)]); }
      function clip(t, lg, r, ek) {
        var v = keyOf(lg, ek); if (!v) return Promise.resolve(null);
        return READY.then(function () {
          var k = HAS[kp(v, t)] ? kp(v, t) : HAS[kc(v, t, r)] ? kc(v, t, r) : null;
          if (!k) { if (v !== 'vi' && !ek) pre([t], lg, true); return null; }
          return req('a', 'readonly', function (s) { return s.get(k); }).then(function (x) {
            if (!x || !x.b) { delete HAS[k]; return null; }
            var p = k[0] === 'p' ? Math.max(0.5, Math.min(1.6, +r || 1)) : 1;   // từ thu sẵn ở tốc độ thường: đọc nhanh/chậm bằng tốc độ phát
            return { url: URL.createObjectURL(new Blob([x.b], { type: x.m || 'audio/mpeg' })), sec: (x.s || 1) / p, pr: p };
          });
        }).catch(function () { return null; });
      }
      function keep(t, lg, r, w, ek) {
        var v = keyOf(lg, ek); if (!v || !w || !w.buf || String(t).length > 300 || HAS[kp(v, t)]) return;
        var k = kc(v, t, r), n = w.buf.byteLength;
        req('a', 'readwrite', function (s) { return s.put({ b: w.buf, m: 'audio/wav', s: w.sec, t: Date.now(), n: n }, k); }).then(function () { HAS[k] = 1; setZ(z() + n); if (z() > MAXZ) trim(); }, function () { });
      }
      function trim() {   // bỏ nửa số câu cất lâu nhất (từ thu sẵn giữ nguyên)
        var L = [];
        adb().then(function (d) { return new Promise(function (ok) { var t = d.transaction('a', 'readonly'), c = t.objectStore('a').openCursor(IDBKeyRange.bound('c|', 'c|￿'));
          c.onsuccess = function () { var x = c.result; if (!x) return; L.push([x.key, (x.value && x.value.t) || 0, (x.value && x.value.n) || 0]); x.continue(); }; t.oncomplete = ok; t.onerror = ok; }); })
          .then(function () { L.sort(function (a, b) { return a[1] - b[1]; }); var cut = L.slice(0, Math.ceil(L.length / 2)), left = 0; L.slice(cut.length).forEach(function (x) { left += x[2]; });
            return req('a', 'readwrite', function (s) { cut.forEach(function (x) { s.delete(x[0]); delete HAS[x[0]]; }); }).then(function () { setZ(left); }); }).catch(function () { });
      }
      function man() { if (!MANQ) { MANQ = fetch(DIR.replace(/giong\/$/, '') + 'am/ds.json' + QV).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { MAN = { n: j.n || 100, m: {} }; (j.w || []).forEach(function (w, i) { if (!(w in MAN.m)) MAN.m[w] = i; }); return MAN; }); MANQ.catch(function () { MANQ = null; }); } return MANQ; }
      function unb(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }
      function pack(v, c) {
        var id = v + '/' + c; if (GOT[id]) return Promise.resolve();
        return fetch(DIR.replace(/giong\/$/, '') + 'am/' + v + '/' + c + '.json' + QV).then(function (r) { if (!r.ok) throw new Error('thiếu gói ' + id); return r.json(); }).then(function (j) {
          var W = j.w || {}, ks = Object.keys(W);
          return req('a', 'readwrite', function (s) { ks.forEach(function (w) { s.put({ b: unb(W[w][0]), m: 'audio/mpeg', s: W[w][1] }, 'p|' + v + '|' + w); }); }).then(function () {
            ks.forEach(function (w) { HAS['p|' + v + '|' + w] = 1; }); GOT[id] = 1; return req('k', 'readwrite', function (s) { return s.put(1, id); });
          });
        });
      }
      function pump() {
        if (RUN) return; RUN = true;
        (function step() { var id = LIST.shift(); if (!id) { RUN = false; return; } var p = id.split('/');
          pack(p[0], +p[1]).then(function () { setTimeout(step, 80); }, function () { setTimeout(step, 1500); }); })();
      }
      // tải sẵn gói chứa các từ này (front: đưa lên đầu hàng chờ)
      function pre(texts, lg, front) {
        var v = keyOf(lg || 'en'); if (v !== 'enf' && v !== 'enm') return;
        READY.then(man).then(function (M) {
          var ids = [];
          (texts || []).forEach(function (t) { var k = K(t); if (!k || HAS['p|' + v + '|' + k]) return; var i = M.m[k]; if (i == null) return; var id = v + '/' + Math.floor(i / M.n); if (GOT[id] === 1 && !AGAIN[id]) { AGAIN[id] = 1; delete GOT[id]; }   /* gói đã tải nhưng thiếu từ (từ mới nối thêm vào gói): tải lại một lần */
            if (!GOT[id] && ids.indexOf(id) < 0) ids.push(id); });
          if (!ids.length) return;
          LIST = front ? ids.concat(LIST.filter(function (x) { return ids.indexOf(x) < 0; })) : LIST.concat(ids.filter(function (x) { return LIST.indexOf(x) < 0; }));
          pump();
        }).catch(function () { });
      }
      return { has: has, clip: clip, keep: keep, pre: pre };
    })();
    function synth(text, lg, rate, ek) {
      return AM.clip(text, lg, rate, ek).then(function (c) { return c || synth0(text, lg, rate, ek).then(function (w) { AM.keep(text, lg, rate, w, ek); return w; }); });
    }
    function synth0(text, lg, rate, ek) {
      var key = keyOf(lg, ek), both = key !== keyOf(lg);
      return session(key, both).then(function (s) {
        if (s === 'wk') {
          var t0 = String(text).trim(); if (!/[.!?…;:,]$/.test(t0)) t0 += '.';
          return wkCall({ op: 'say', key: key, both: both, text: t0, esp: ESP[key], ls: Math.max(0.6, Math.min(2, BASE_LS[key] / (rate || 1))) }).then(wav, function () { wkOff(); return synth0(text, lg, rate, ek); });
        }
        // 13/12 (anh nghe "score" của cô Lessac mất âm s): giọng AI hay nuốt âm đầu / âm cuối của câu ngắn →
        // thêm dấu chấm cuối câu và một khoảng lặng ngắn ở đầu, ở cuối chuỗi âm (đo lại: âm s đầu và cuối đều ra rõ)
        var tx = String(text).trim(); if (!/[.!?…;:,]$/.test(tx)) tx += '.';
        return phon(tx, ESP[key]).then(function (ids) {
          if (ids.length > 3 && ids[0] === 1 && ids[ids.length - 1] === 2) ids = [1, 0, 3, 0].concat(ids.slice(2, -1), [3, 0, 2]);
          var O = window.ort, ls = Math.max(0.6, Math.min(2, BASE_LS[key] / (rate || 1)));
          return s.run({ input: new O.Tensor('int64', BigInt64Array.from(ids.map(function (x) { return BigInt(x); })), [1, ids.length]),
            input_lengths: new O.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
            scales: new O.Tensor('float32', Float32Array.from([0.667, ls, 0.8]), [3]) });
        }).then(function (r) { return wav(r.output.data); });
      });
    }
    function on(lg, ek) { var key = keyOf(lg, ek); return !!key && !dead && !!SESS[key]; }
    function can(lg, ek) { var key = keyOf(lg, ek); return !!key && OK && !dead && ready(key); }
    function pct() { return tot ? Math.min(99, Math.round(got / tot * 100)) : 0; }
    if (OK) {
      var start = function () {
        // bộ giọng đã có trên máy: khởi động ngay để lần bấm đầu tiên không phải chờ; còn thiếu thì 3 giây sau tải ngầm
        Promise.all(order().map(function (n) { return has(n).then(function (h) { if (h) HAVE[n] = 1; }); })).then(function () { if (ready('vi') && (!window.GIONG_LAZY || WARMED)) warm(WONLY, WARMED); });   // 16/12/2026: môn đã xin dựng giọng trước khi kiểm xong tệp → dựng ngay khi kiểm xong   // 14/12/2026 (rà soát lần 4): trang chính đặt GIONG_LAZY — chỉ khởi động bộ giọng khi mở ứng dụng có đọc (dựng bộ giọng tốn ~8 giây máy, trước đây chạy ở mọi lần mở trang)
        setTimeout(download, 3000);
      };
      if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
    }
    return { warm: function (only) { WONLY = only; if (OK && !dead && ready('vi')) warm(only, true); else WARMED = true; }, on: on, can: can, session: function (lg, ek) { var k = keyOf(lg, ek); return session(k, k !== keyOf(lg)); },
      one: function () { var k = keyOf('en'); ['enf', 'enm'].forEach(function (o) { if (o !== k && SESS[o]) { if (SESS[o] === 'wk') { if (WK) WK.postMessage({ id: ++WSEQ, op: 'drop', key: o }); } else { try { SESS[o].release(); } catch (e) { } } delete SESS[o]; } }); },   /* thôi giữ giọng thứ hai khi rời bài hội thoại (nhẹ máy) */ synth: synth, enKey: enKey, has: AM.has, pre: AM.pre,
      setEn: function (v) { try { localStorage.setItem('giong_en_v1', v === 'enm' || v === 'may' ? v : 'enf'); } catch (e) { } if (v !== 'may') warm(); },
      setVi: function (v) { try { localStorage.setItem('giong_vi_v1', v === 'may' ? 'may' : 'ai'); } catch (e) { } if (v !== 'may') warm(); },
      status: function () { return { ok: OK && !dead, loading: busyDl, pct: pct(), vi: ready('vi'), enf: ready('enf'), enm: ready('enm'), en: enKey(), viPref: viKey() }; },
      start: download };
  })();

  function help(lg) {
    var L = lg === 'en' ? 'tiếng Anh' : 'tiếng Việt', Lc = lg === 'en' ? 'Tiếng Anh' : 'Tiếng Việt';
    var h = IOS ? 'Bố mẹ vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → ' + Lc + ' để tải giọng.'
      : ANDROID ? 'Bố mẹ mở trang bằng Chrome. Nếu vẫn chưa đọc: Cài đặt → Quản lý chung (hoặc Hệ thống) → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn công cụ "Dịch vụ lời nói của Google" → bấm ⚙️ → Cài đặt dữ liệu giọng nói → tải ' + Lc + ', rồi mở lại trang.'
        : WIN ? 'Bố mẹ mở trang bằng Microsoft Edge (có sẵn giọng ' + L + '), hoặc cài giọng: Cài đặt Windows → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → ' + Lc + ', rồi mở lại trình duyệt.'
          : MAC ? 'Bố mẹ vào Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → ' + Lc + '.'
            : 'Bố mẹ cài thêm giọng ' + L + ' cho máy.';
    try { if (window.BANK && BANK.nl && window.PORTAL && BANK.nl(PORTAL.kid)) h = h.replace(/^Bố mẹ (.)/, function (m, c) { return c.toUpperCase(); }); } catch (e) { }   /* 🧑 người lớn tự cài */
    var st = AI.status();
    if (st.ok && st.loading) return 'Giọng đọc ' + L + ' đang tải về máy (' + st.pct + '%). Một lát nữa là đọc được nhé!';
    return 'Máy này chưa có giọng đọc ' + L + '. ' + h;
  }

  // lời nhắc nhỏ ở đầu màn hình, dưới thanh trên cùng (22/12/2026: trước ở cuối, che nút Tiếp; chạm xuyên qua được) (dùng khi máy không đọc được)
  function note(t) {
    try {
      var o = document.querySelector('.giong-note'); if (o) o.remove();
      var e = document.createElement('div'); e.className = 'giong-note'; e.setAttribute('role', 'status'); e.textContent = t;
      e.style.cssText = 'position:fixed;left:50%;top:calc(82px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;width:max-content;max-width:min(92vw,560px);box-sizing:border-box;pointer-events:none;background:#1f2937;color:#fff;padding:9px 14px;border-radius:14px;font:700 15px/1.35 system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25)';
      document.body.appendChild(e); setTimeout(function () { e.remove(); }, 7000);
    } catch (x) { }
  }

  window.GIONG = {
    say: say, stop: stop, note: note, voice: voice, voices: voices, split: split, help: help,
    ai: AI, setEn: AI.setEn, setVi: AI.setVi, speed: speed, setSpeed: function (v) { try { localStorage.setItem('giong_speed_v1', String(+v || 1)); } catch (e) { } },
    has: function (lg) { lg = lg || 'vi'; return AI.on(lg) || AI.can(lg) || !!voice(lg) || online() || (!!SS && (lg === 'en' || (ANDROID && !load().length)) && !NOBARE[lg]); }
  };
})();
