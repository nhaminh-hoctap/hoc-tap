/* Góc học tập: chạy như ứng dụng trên iPad
   - Trang và ứng dụng: có bản đã lưu (cùng số phiên bản) thì mở ngay, tải ngầm bản mới cho lần sau;
     chưa có thì lấy từ mạng, mạng chậm (quá 4 giây) hoặc mất mạng thì dùng bản đã lưu
   - Thư viện Firebase: dùng bản đã lưu, cập nhật ngầm
   - Hình (img/): lưu riêng một lần, lần sau mở ngay không cần mạng (đổi hình thì đổi tên tệp)
   - Dữ liệu học (Firestore) không đi qua đây: luôn đi thẳng tới máy chủ */
const V = 'hoc-tap-v402';
const IMG = 'hoc-tap-hinh-v8';   // 13/12/2026: vẽ lại rồng nữ, phượng hoàng nữ (cấp 9 cầu vồng, ★5 trăng to), khủng long nữ cấp 9/★5, khủng long nam thêm hào quang → tải lại hình một lần
const CORE = ['./', 'index.html', 'claude-shim.js?v=402', 'giongdoc.js?v=402', 'gop.js?v=402', 'bank.js?v=402', 'thidua.js?v=402', 'monhoc.js?v=402', 'chat.js?v=402', 'ruong.js?v=402', 'linhan.js?v=402', 'manhinh.js?v=402', 'tuvung.html', 'lop1.html', 'lop2.html', 'lop3.html', 'lop5.html', 'lop7.html', 'lop-chung.js?v=402', 'muc.js?v=402', 'muc-l2.js?v=402', 'muc-l3.js?v=402','muc-l6.js?v=402', 'giang.js?v=402', 'giang-l2.js?v=402', 'giang-tv2.js?v=402', 'giang-l3.js?v=402', 'giang-tv3.js?v=402', 'giang-l6.js?v=402', 'giang-v6.js?v=402', 'lop6.html', 'nuoithu.html', 'sanchoi.html', 'toannc.html', 'tnc-goc.js', 'tnc-l2.js', 'tnc-l3.js', 'tnc-l6.js', 'giang.js', 'giang-tnc2.js', 'giang-tnc3.js', 'giang-tnc6.js', 'tusach.html', 'lichsu.html', 'mamnon.html', 'lichsu-data.js', 'lichsu-dk.js', 'vuatv.html', 'vuatv-data.js', 'words.json', 'words-nl.json', 'nl-hoc.json', 'nl-nangcao.json', 'nl-cau.json', 'cau-vd.json', 'cum.json', 'pa.json', 'chinhta-loc.json', 'manifest.json', 'icon.png'];

/* 31/12/2026: ngoài danh sách trên, tệp nào máy này đã từng mở (có trong bản lưu trước) thì bản mới cũng tải sẵn, để lần mở đầu tiên
   sau khi cập nhật không phải chờ mạng và mất mạng vẫn mở được (trước đây kho câu lớp 1, 5, 7, mức 2, 3, danh sách cụm từ phải tải lại lúc bé bấm vào).
   Chỉ tệp ở thư mục gốc; thư viện Firebase (địa chỉ có số phiên bản, không đổi) chép thẳng sang. */
async function daMo(c) {
  const ks = (await caches.keys()).filter(k => /^hoc-tap-v\d+$/.test(k) && k !== V).sort((a, b) => b.slice(9) - a.slice(9));
  if (!ks.length) return [];
  const cu = await caches.open(ks[0]), co = new Set(CORE.map(u => new URL(u, self.location).href)), goc = new URL('./', self.location).pathname, ra = [];
  for (const r of await cu.keys()) {
    const u = new URL(r.url);
    if (u.hostname === 'www.gstatic.com') { const x = await cu.match(r); if (x) await c.put(r, x); continue; }
    if (u.origin !== self.location.origin || !/^[\w-]+\.(html|js|json)$/.test(u.pathname.slice(goc.length)) || /^itmc/.test(u.pathname.slice(goc.length))) continue;
    if (u.search === '?v=' + ks[0].slice(9)) u.search = '?v=' + V.slice(9);
    if (!co.has(u.href)) ra.push(u.href);
  }
  return ra;
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V)
    .then(c => daMo(c).catch(() => []).then(them => Promise.all(CORE.concat(them).map(u => c.add(new Request(u, { cache: 'no-cache' })).catch(() => { })))))   // 16/12/2026 (Đợt 2): 'no-cache' hỏi lại máy chủ, tệp không đổi chỉ nhận trả lời ngắn (304) thay vì tải lại trọn (trước là 'reload')
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== V && k !== IMG).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => cleanImg().catch(() => { })));
});
/* 16/12/2026 (anh chọn: dọn ảnh cũ trên máy): ảnh đổi số ?v= thì bản cũ vẫn nằm lại trong kho hình.
   Mỗi lần có bản mới: ảnh nào có nhiều bản (cùng tên, khác ?v=) thì chỉ giữ bản lấy về gần nhất. */
function cleanImg() {
  return caches.open(IMG).then(c => c.keys().then(reqs => {
    const by = {};
    reqs.forEach(r => { const p = new URL(r.url).pathname; (by[p] = by[p] || []).push(r); });
    const many = Object.keys(by).filter(p => by[p].length > 1);
    return Promise.all(many.map(p => Promise.all(by[p].map(r => c.match(r).then(res => ({ r, t: Date.parse(res && res.headers.get('date')) || 0 }))))
      .then(L => { L.sort((a, b) => b.t - a.t); return Promise.all(L.slice(1).map(x => c.delete(x.r))); })));
  }));
}

function fromCache(req) {
  return caches.match(req).then(h => h || caches.match(req, { ignoreSearch: true }));
}
function networkFirst(req) {
  const net = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(req, cp)); }
    return res;
  });
  const slow = new Promise(r => setTimeout(r, 4000)).then(() => fromCache(req)).then(h => h || net);
  return Promise.race([net.catch(() => fromCache(req).then(h => h || Promise.reject(new Error('offline')))), slow]);
}
/* 10/12/2026: mở trang nhanh. Trước đây mỗi lần mở trang / về Trang chính / vào môn học đều chờ mạng
   (có lúc tới 4 giây mới dùng bản đã lưu) nên iPad bị đứng hình. Nay có bản đã lưu thì dùng ngay,
   đồng thời lặng lẽ tải bản mới cất đi cho lần mở sau. Tệp có ?v=N (đã đánh số) thì không cần tải lại.
   Mỗi bản sửa đổi số V nên iPad vẫn tự lấy trọn bản mới khi có cập nhật. */
function fastFirst(req, ev) {
  return caches.open(V).then(c => c.match(req).then(hit => {
    if (!hit) return networkFirst(req);
    if (!/[?&]v=\d/.test(req.url)) {
      const bg = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) return c.put(req, res); }).catch(() => { });
      try { ev.waitUntil(bg); } catch (x) { }
    }
    return hit;
  }));
}
/* 22/12/2026: hình đã lưu dưới 7 ngày thì dùng luôn, không tải lại ngầm (trước đây mỗi lần hiện một hình là một lần gọi mạng) */
function imgFirst(req) {
  return caches.open(IMG).then(c => c.match(req).then(hit => {
    const age = hit ? Date.now() - (Date.parse(hit.headers.get('date')) || 0) : Infinity;
    if (hit && age < 7 * 864e5) return hit;
    const net = fetch(req).then(res => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => hit || Response.error());
    return hit || net;
  }));
}
function cacheFirst(req, name) {
  return caches.open(name || V).then(c => c.match(req).then(hit => {
    const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  }));
}

self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'www.gstatic.com') { e.respondWith(cacheFirst(r)); return; }
  if (u.origin !== location.origin) return;
  if (/\/giong\/.*\.(onnx|wasm|data|txt)$/.test(u.pathname)) return;   // bộ giọng tải về máy (~90 MB): giongdoc.js tự cất trong IndexedDB
  if (/\/am\//.test(u.pathname)) return;   // 16/12/2026: âm thanh từ vựng thu sẵn: giongdoc.js tự cất trong IndexedDB 'giong-am'
  if (/\/img\//.test(u.pathname)) { e.respondWith(imgFirst(r)); return; }
  e.respondWith(fastFirst(r, e));
});
