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
  function say(parts, o) {
    o = o || {};
    var busy = false; try { busy = !!(SS && (SS.speaking || SS.pending)); } catch (e) { }
    stop(); var my = TOK, done = false;
    var L = norm(parts, o.lang === 'en' ? 'en' : 'vi');
    function finish() { if (done) return; done = true; if (ENDF === finish) ENDF = null; KEEP = null; if (o.onend) try { o.onend(); } catch (e) { } }
    ENDF = finish;
    if (!L.length) { finish(); return my; }
    function rate(lg) { var r = o.rate; if (r && typeof r === 'object') r = r[lg]; r = +r || 1; return Math.max(0.5, Math.min(1.6, r)); }
    function pick(lg) { var v = o.voice && o.voice[lg]; if (v && SS) return v; return SS ? voice(lg) : null; }
    var told = {};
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
      var c = L[i], v = pick(c.lg), fired = false;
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

  function help(lg) {
    var L = lg === 'en' ? 'tiếng Anh' : 'tiếng Việt', Lc = lg === 'en' ? 'Tiếng Anh' : 'Tiếng Việt';
    var h = IOS ? 'Bố mẹ vào Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói → ' + Lc + ' để tải giọng.'
      : ANDROID ? 'Bố mẹ mở trang bằng Chrome. Nếu vẫn chưa đọc: Cài đặt → Quản lý chung (hoặc Hệ thống) → Ngôn ngữ → Chuyển văn bản thành giọng nói → chọn công cụ "Dịch vụ lời nói của Google" → bấm ⚙️ → Cài đặt dữ liệu giọng nói → tải ' + Lc + ', rồi mở lại trang.'
        : WIN ? 'Bố mẹ mở trang bằng Microsoft Edge (có sẵn giọng ' + L + '), hoặc cài giọng: Cài đặt Windows → Thời gian và ngôn ngữ → Giọng nói → Thêm giọng nói → ' + Lc + ', rồi mở lại trình duyệt.'
          : MAC ? 'Bố mẹ vào Cài đặt hệ thống → Trợ năng → Nội dung được đọc → Giọng hệ thống → Quản lý giọng → ' + Lc + '.'
            : 'Bố mẹ cài thêm giọng ' + L + ' cho máy.';
    return 'Máy này chưa có giọng đọc ' + L + '. ' + h;
  }

  // lời nhắc nhỏ ở cuối màn hình (dùng khi máy không đọc được)
  function note(t) {
    try {
      var o = document.querySelector('.giong-note'); if (o) o.remove();
      var e = document.createElement('div'); e.className = 'giong-note'; e.setAttribute('role', 'status'); e.textContent = t;
      e.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483000;max-width:min(92vw,560px);background:#1f2937;color:#fff;padding:12px 18px;border-radius:14px;font:700 17px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.25)';
      document.body.appendChild(e); setTimeout(function () { e.remove(); }, 7000);
    } catch (x) { }
  }

  window.GIONG = {
    say: say, stop: stop, note: note, voice: voice, voices: voices, split: split, help: help,
    has: function (lg) { lg = lg || 'vi'; return !!voice(lg) || online() || (!!SS && (lg === 'en' || (ANDROID && !load().length)) && !NOBARE[lg]); }
  };
})();
