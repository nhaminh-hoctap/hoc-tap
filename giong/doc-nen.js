/* Góc học tập: bộ giọng tải về chạy nền (Đợt 3 tối ưu, 16/12/2026)
   giongdoc.js trước đây dựng bộ giọng (~8 giây) và đọc từng câu ngay trên luồng chính, nên iPad khựng sau khi mở môn.
   Tệp này chạy trong Web Worker: tự lấy bộ giọng trong IndexedDB 'giong-ai', dựng một lần, tách âm bằng MỘT bộ tách âm dùng lại
   (trước đây mỗi câu dựng lại bộ tách âm và chép 18 MB dữ liệu), trả về chuỗi âm thanh để giongdoc.js làm thành tệp wav.
   Lỗi bất kỳ thì giongdoc.js tắt chạy nền và dùng cách cũ trên luồng chính. */
'use strict';
var CFG = null, DBP = null, LIB = null, PH = null, PHOUT = null, SESS = {}, MK = {};
function db() { if (!DBP) DBP = new Promise(function (ok, no) { var r = indexedDB.open('giong-ai', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; }); return DBP; }
function get(n) { return db().then(function (d) { return new Promise(function (ok, no) { var q = d.transaction('f').objectStore('f').get(n + '@' + CFG.ver); q.onsuccess = function () { q.result ? ok(q.result) : no(new Error('thiếu ' + n)); }; q.onerror = function () { no(q.error); }; }); }); }
function cat(names) { return Promise.all(names.map(get)).then(function (bs) { if (bs.length === 1) return new Uint8Array(bs[0]); var n = 0; bs.forEach(function (b) { n += b.byteLength; }); var o = new Uint8Array(n), p = 0; bs.forEach(function (b) { o.set(new Uint8Array(b), p); p += b.byteLength; }); return o; }); }
function lib() {
  if (!LIB) LIB = Promise.all([cat(CFG.F.ort), cat(CFG.F.phw), cat(CFG.F.phd)]).then(function (b) {
    importScripts(CFG.dir + 'ort.wasm.min.js' + CFG.q, CFG.dir + 'piper_phonemize.js' + CFG.q);
    var e = self.ort.env.wasm; e.numThreads = 1; e.wasmBinary = b[0].buffer; e.wasmPaths = CFG.dir; e.proxy = false;
    PHB = [b[1].buffer, b[2].buffer];
    return mkPh();
  });
  LIB.catch(function () { LIB = null; });
  return LIB;
}
function session(key, both) {
  if (SESS[key]) return Promise.resolve(SESS[key]);
  if (MK[key]) return MK[key];
  MK[key] = lib().then(function () { return cat(CFG.F[key]); }).then(function (m) { return self.ort.InferenceSession.create(m, { executionProviders: ['wasm'] }); })
    .then(function (s) {
      SESS[key] = s; delete MK[key];
      if (!both) ['enf', 'enm'].forEach(function (o) { if (key !== 'vi' && o !== key && SESS[o]) { try { SESS[o].release(); } catch (x) { } delete SESS[o]; } });   // chỉ giữ một giọng Anh cho nhẹ máy (hội thoại hai người nói: giữ cả hai)
      return s;
    }, function (e) { delete MK[key]; throw e; });
  return MK[key];
}
/* 16/12/2026: bộ tách âm dùng lại mãi thì sau ~155 câu làm sập cả trang (đo trên máy thử, lần nào cũng đúng câu ~155).
   Nay cứ 40 câu dựng lại bộ tách âm mới một lần (dựng ~0,2 giây), bộ cũ được dọn. */
var PHB = null, PHN = 0;
function mkPh() {
  return self.createPiperPhonemize({ wasmBinary: PHB[0], getPreloadedPackage: function () { return PHB[1]; }, noInitialRun: true,
    print: function (d) { try { PHOUT = JSON.parse(d).phoneme_ids; } catch (x) { } }, printErr: function () { } }).then(function (m) { PH = m; PHN = 0; });
}
function phReady() { return ++PHN > 40 ? (PH = null, mkPh()) : Promise.resolve(); }
function phon(text, lang) {
  PHOUT = null;
  try { PH.callMain(['-l', lang, '--input', JSON.stringify([{ text: text }]), '--espeak_data', '/espeak-ng-data']); } catch (x) { }
  if (!PHOUT) throw new Error('không tách được âm');
  return PHOUT;
}
function say(o) {
  var s;
  return session(o.key, o.both).then(function (x) { s = x; return phReady(); }).then(function () {
    var ids = phon(o.text, o.esp);
    if (ids.length > 3 && ids[0] === 1 && ids[ids.length - 1] === 2) ids = [1, 0, 3, 0].concat(ids.slice(2, -1), [3, 0, 2]);
    var O = self.ort;
    return s.run({ input: new O.Tensor('int64', BigInt64Array.from(ids.map(function (x) { return BigInt(x); })), [1, ids.length]),
      input_lengths: new O.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
      scales: new O.Tensor('float32', Float32Array.from([0.667, o.ls, 0.8]), [3]) });
  }).then(function (r) { return new Float32Array(r.output.data); });
}
self.onmessage = function (ev) {
  var m = ev.data || {}, id = m.id;
  function done(x, tr) { self.postMessage({ id: id, ok: true, r: x }, tr || []); }
  function fail(e) { self.postMessage({ id: id, ok: false, err: String((e && e.message) || e) }); }
  try {
    if (m.op === 'cfg') { CFG = m.cfg; done(1); return; }
    if (m.op === 'drop') { if (SESS[m.key]) { try { SESS[m.key].release(); } catch (x) { } delete SESS[m.key]; } done(1); return; }
    if (m.op === 'sess') { session(m.key, m.both).then(function () { done(1); }, fail); return; }
    if (m.op === 'say') { say(m).then(function (pcm) { done(pcm, [pcm.buffer]); }, fail); return; }
    fail('không rõ việc');
  } catch (e) { fail(e); }
};
