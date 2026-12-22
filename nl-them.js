/* ===== 🧑 NGƯỜI LỚN HỌC TIẾNG ANH: PHẦN THÊM (đánh giá chương trình 22/12/2026, bố mẹ chọn làm cả ba đợt) =====
   Tệp này chỉ tải khi người lớn mở phần Tiếng Anh (tuvung.html: nlxLoad), chạy chung biến với tuvung.html.
   1. 🔁 Ôn trộn: mỗi ngày 8–10 câu ngữ pháp và nghe của các bài đã học. Bài đã xong (từ 70%) gặp lại sau 2, 7, 21 ngày;
      câu làm sai vào 📒 Sổ câu sai, gặp lại cho tới khi đúng 2 lần ở 2 ngày khác nhau. Chưa có cúp, xu (chờ bố mẹ chốt số).
   Lưu ở vocab_nl_v1[người]:
      rv = {mã bài: [chặng 0–3, ngày gặp lại, lúc ghi]}   (chặng 3 = xong, không hỏi nữa)
      sc = {"mã bài|mã câu": [ngày gặp lại, số lần đúng liền, lúc ghi]}   (số lần đúng 2 = đã thuộc, ngày để trống)
      ot = {d: ngày, n: số câu, ok: số câu đúng, sk: ngày bấm Để hôm khác}
      lg = [{t, k, n, ok, dur}]   nhật ký ngắn của phần không tính cúp (ot = ôn trộn)
   Câu được nhớ bằng mã băm của chính câu đó, nên thêm hay bớt câu trong kho không làm lệch. */
(function () {
  'use strict';
  const STEP = [2, 7, 21], MAX_SC = 160;
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36) };
  const qk = q => hash(q[0] + '|' + q[1]);
  const lesson = id => NLH && (NLH.gram.find(x => x.id === id) || NLH.nghe.find(x => x.id === id));
  const isG = L => Array.isArray(L.vi);            // bài ngữ pháp (vi là danh sách ý), bài nghe thì vi là một dòng
  const poolG = L => (NP[L.id] && NP[L.id].q || []).concat(L.q);
  const poolH = L => L.q.filter(q => (q[0] === 'm' && q[4] != null) || (q[0] === 't' && q[3] != null));

  /* ---------- ghi sổ ---------- */
  function trim(sc) { const k = Object.keys(sc); if (k.length <= MAX_SC) return; k.sort((a, b) => (sc[a][1] >= 2 ? 0 : 1) - (sc[b][1] >= 2 ? 0 : 1) || sc[a][2] - sc[b][2]).slice(0, k.length - MAX_SC).forEach(x => delete sc[x]) }
  /* xong một bài ngữ pháp hoặc bài nghe: câu sai vào sổ, bài từ 70% vào lịch ôn */
  function done(kd, L, qs, wrong, pct) {
    nlSet(kd, o => {
      const now = Date.now(), t = today(); o.sc = o.sc || {}; o.rv = o.rv || {};
      wrong.forEach(q => { if (isG(L) ? 'crfe'.includes(q[0]) : (q[0] === 'm' && q[4] != null || q[0] === 't' && q[3] != null)) o.sc[L.id + '|' + qk(q)] = [addDays(t, 2), 0, now] });
      qs.forEach(q => { const k = L.id + '|' + qk(q), x = o.sc[k]; if (x && !wrong.includes(q) && x[1] < 2 && x[2] !== now) o.sc[k] = up(x, t, now) });
      if (pct >= NL_PASS && !o.rv[L.id]) o.rv[L.id] = [0, addDays(t, STEP[0]), now];
      trim(o.sc);
    });
  }
  const up = (x, t, now) => x[1] + 1 >= 2 ? ['', 2, now] : [addDays(t, 7), x[1] + 1, now];
  const rvOf = (o, id, p) => (o.rv || {})[id] || [0, addDays(p.d || today(), STEP[0]), 0];

  /* ---------- chọn câu ---------- */
  function due(kd) {
    const o = nlOf(kd), t = today(), W = [], R = [];
    Object.keys(o.sc || {}).forEach(k => { const x = o.sc[k]; if (x[1] < 2 && x[0] && x[0] <= t) { const [id, h] = k.split('|'), L = lesson(id); if (L) W.push({ L, h, k, d: x[0] }) } });
    [['gd', NLH.gram], ['hd', NLH.nghe]].forEach(([f, S]) => S.forEach(L => { const p = (o[f] || {})[L.id]; if (!p || p.b < NL_PASS) return; const r = rvOf(o, L.id, p); if (r[0] < 3 && r[1] <= t) R.push({ L, d: r[1] }) }));
    const by = (a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0; return { W: W.sort(by), R: R.sort(by) };
  }
  const book = kd => { const sc = nlOf(kd).sc || {}; return Object.keys(sc).filter(k => sc[k][1] < 2) };
  /* số câu hôm nay có thể ôn (mỗi bài tới hạn góp 2–3 câu) */
  function ready(kd) { if (!NLH) return 0; const D = due(kd); return Math.min(10, D.W.length + D.R.length * 3) }
  async function build(kd, only) {
    const N = 10, D = due(kd), out = [], np = new Set(), use = new Set(); let nh = 0;
    let W = D.W; if (only) W = book(kd).map(k => { const [id, h] = k.split('|'), L = lesson(id); return L && { L, h, k, d: nlOf(kd).sc[k][0] } }).filter(Boolean).sort((a, b) => a.d < b.d ? -1 : 1);
    const want = L => { if (!isG(L)) return true; if (!L.np || NP[L.id] || np.has(L.np)) return true; if (np.size >= 3) return false; np.add(L.np); return true };
    const w1 = W.filter(x => want(x.L)).slice(0, 30), r1 = only ? [] : D.R.filter(x => want(x.L)).slice(0, 12);
    await Promise.all([...np].map(n => npLoad(n)));
    for (const x of w1) {
      if (out.length >= (only ? N : 6)) break; const q = (isG(x.L) ? poolG(x.L) : poolH(x.L)).find(q => qk(q) === x.h); if (!q) { nlSet(kd, o => { if (o.sc) delete o.sc[x.k] }); continue }
      if (!isG(x.L)) { if (nh >= 3) continue; nh++ } out.push({ L: x.L, q, h: !isG(x.L), old: 1 }); use.add(x.k);
    }
    for (let turn = 0; turn < 3 && out.length < N; turn++) for (const x of r1) {
      if (out.length >= N) break; const g = isG(x.L); if (!g && nh >= 3) continue;
      let P = (g ? poolG(x.L) : poolH(x.L)).filter(q => !use.has(x.L.id + '|' + qk(q)) && (!g || 'crfe'.includes(q[0]))); if (!P.length) continue;
      /* ưu tiên dạng phải tự nhớ: tìm lỗi, điền từ, viết lại câu */
      if (g) { const hard = P.filter(q => q[0] !== 'c'); if (hard.length && Math.random() < 0.6) P = hard }
      const q = P[Math.floor(Math.random() * P.length)]; use.add(x.L.id + '|' + qk(q)); if (!g) nh++; out.push({ L: x.L, q, h: !g });
    }
    return shuffle(out);
  }

  /* ---------- làm bài ---------- */
  function start(kd, only) {
    const el = nlEl(); NLV = { mode: 'gram' }; show('nlt'); el.innerHTML = '<div class="nl-card nl-mid"><p class="nl-sub">🔁 Đang chọn câu để ôn…</p></div>';
    build(kd, only).then(items => {
      if (!NLV || NLV.mode !== 'gram' || kid() !== kd) return;
      if (!items.length) { toast('Chưa có câu nào để ôn'); nlBackHome(); return }
      const R = {}; NG = {
        L: { id: 'ot', t: only ? 'Làm lại câu sai' : 'Ôn trộn', vi: [] }, items, i: 0, ok: 0, t0: Date.now(), wrong: [], ot: 1,
        on(it, ok) { (R[it.L.id] = R[it.L.id] || []).push(ok); if (it.done) return; it.done = 1;
          nlSet(kd, o => { const k = it.L.id + '|' + qk(it.q), now = Date.now(), t = today(); o.sc = o.sc || {}; const x = o.sc[k]; if (!ok) o.sc[k] = [addDays(t, 2), 0, now]; else if (x && x[1] < 2) o.sc[k] = up(x, t, now); trim(o.sc) }) },
        end() { finish(kd, R, only) } };
      nlGQ();
    }).catch(e => { console.error(e); toast('Chưa tải được câu ôn, bạn thử lại nhé'); nlBackHome() });
  }
  function finish(kd, R, only) {
    const n = NG.items.length, ok = NG.ok, t = today(), now = Date.now(), G = NG;
    nlSet(kd, o => {
      o.rv = o.rv || {}; if (!only) { o.ot = { d: t, n, ok } }
      if (!only) Object.keys(R).forEach(id => { const L = lesson(id), p = L && ((isG(L) ? o.gd : o.hd) || {})[id]; if (!p || p.b < NL_PASS) return; const r = rvOf(o, id, p); if (r[0] >= 3 || r[1] > t) return;
        const a = R[id], good = a.filter(Boolean).length * 2 > a.length; const s = good ? r[0] + 1 : r[0]; o.rv[id] = [s, s >= 3 ? '' : addDays(t, good ? STEP[s] : STEP[0]), now] });
      o.lg = [{ t: now, k: 'ot', n, ok, dur: Math.round((now - G.t0) / 1000) }].concat(o.lg || []).slice(0, 80);
    });
    const left = book(kd).length, el = nlEl(), more = !only && ready(kd) >= 4;
    el.innerHTML = `<div class="nl-card nl-mid"><div class="nl-big">${ok >= n * .9 ? '🌟' : ok >= n * .7 ? '👍' : '💪'}</div><h2>${only ? 'Xong lượt làm lại!' : 'Xong phần ôn hôm nay!'}</h2>
      <p class="nl-sub">🔁 Đúng <b>${ok}/${n}</b> câu. Câu đúng sẽ gặp lại thưa dần, câu sai hai ngày nữa gặp lại.</p>
      ${left ? `<p class="nl-sub">📒 Sổ câu sai còn <b>${left}</b> câu. Đúng hai lần ở hai ngày khác nhau là câu đó ra khỏi sổ.</p>` : ''}
      <button class="nl-go" id="nlHome">🏠 Về trang học</button>${more ? '<button class="nl-go alt" id="nlMo">🔁 Ôn thêm một lượt</button>' : ''}${left ? '<button class="nl-link" id="nlBk">📒 Xem Sổ câu sai</button>' : ''}</div>`;
    $('nlHome').onclick = nlBackHome; if ($('nlMo')) $('nlMo').onclick = () => start(kd); if ($('nlBk')) $('nlBk').onclick = () => openBook(kd);
  }
  /* câu nghe trong bài ôn: chỉ nghe đoạn ngắn quanh câu làm chứng, không phải cả bài */
  function hq(it) {
    const el = nlEl(), q = it.q, L = it.L, n = NG.items.length; NG.lock = false; const ev = [].concat(q[0] === 'm' ? q[4] : q[3]), a = Math.max(0, Math.min(...ev) - 1), b = Math.min(L.l.length - 1, Math.max(...ev) + 1), idx = []; for (let i = a; i <= b; i++) idx.push(i);
    if (q[0] === 'm') it.o = it.o || shuffle(q[2].map((x, i) => i));
    el.innerHTML = `<div class="nl-card"><div class="nl-top"><button class="nl-link" id="nlHome" style="margin:0;padding:4px 0;min-height:0">← Thoát</button><span class="nl-tag">👂 ${esc(L.t)}</span><span>Câu ${NG.i + 1}/${n}</span></div>
      <div class="nl-bar"><i style="width:${NG.i / n * 100}%"></i></div><div class="nl-qk"><b>Nghe đoạn ngắn rồi trả lời</b></div>
      <div class="nl-play"><button class="nl-go alt" id="nlRp">🔊 Nghe</button><button class="nl-go alt" id="nlRs">🐢 Chậm</button></div>
      <div class="nl-sent" style="font-size:23px">${esc(q[1])}</div>${q[0] === 'm' ? `<div class="nl-ans">${it.o.map(i => `<button class="nl-a" data-v="${i}">${esc(q[2][i])}</button>`).join('')}</div>` : '<div class="nl-yn"><button class="nl-a" data-v="1">✔️ Đúng (True)</button><button class="nl-a" data-v="0">✖️ Sai (False)</button></div>'}<div id="nlFb"></div></div>`;
    const pl = (slow, btn) => { nlStopPlay(); nlPlayLines(L, idx, { slow, btn }) }; $('nlRp').onclick = e => pl(false, e.currentTarget); $('nlRs').onclick = e => pl(true, e.currentTarget); setTimeout(() => { if (NG && NG.items[NG.i] === it && !NG.lock) pl(false, $('nlRp')) }, 400);
    $('nlHome').onclick = () => { if (NG.i > 0 && !confirm('Thoát phần ôn? Các câu đã trả lời vẫn được ghi vào sổ.')) return; nlStopPlay(); nlBackHome() };
    const right = q[0] === 'm' ? q[3] : q[2] ? 1 : 0;
    el.querySelectorAll('.nl-a').forEach(x => x.onclick = () => { if (NG.lock) return; nlStopPlay(); const ok = +x.dataset.v === right; x.classList.add(ok ? 'ok' : 'bad'); if (!ok) el.querySelector(`.nl-a[data-v="${right}"]`).classList.add('ok');
      nlGAns(ok, '', '', '');const f = $('nlFb').querySelector('.nl-fb'); f.insertAdjacentHTML('beforeend', `<div id="nlWTr">${nlHEv(L, ev, q[0] === 'm' ? q[5] : q[4])}</div>`); nlTrBind(L, $('nlWTr')) });
  }

  /* ---------- 📒 Sổ câu sai ---------- */
  const full = q => q[0] === 'c' ? q[1].replace('___', q[2][q[3]]) : q[0] === 'r' ? q[2][q[3]] : q[0] === 'e' ? q[1].replace(/[{}]/g, '') : q[0] === 'f' ? q[1].replace('___', q[2][0]).replace(/\s*\([^)]*\)/g, '') : q[0] === 'm' ? q[1] : q[1];
  function openBook(kd) {
    const el = nlEl(), sc = nlOf(kd).sc || {}, K = book(kd).sort((a, b) => sc[b][2] - sc[a][2]); NLV = { mode: 'list', k: 'sc' }; show('nlt');
    const gone = Object.keys(sc).length - K.length;
    el.innerHTML = `<div class="nl-card"><button class="nl-link" id="nlHome" style="margin:0 0 6px;text-align:left">← Về trang học</button><h2>📒 Sổ câu sai</h2>
      <p class="nl-sub">Câu ngữ pháp và câu nghe bạn làm sai. Mỗi câu gặp lại trong phần Ôn trộn; đúng hai lần ở hai ngày khác nhau thì ra khỏi sổ.${gone ? ` Đã thuộc <b>${gone}</b> câu.` : ''}</p>
      ${K.length ? '<button class="nl-go" id="nlRd">▶ Làm lại 10 câu</button>' : '<p class="nl-sub" style="text-align:center">🎉 Sổ đang trống.</p>'}<div class="nl-list" id="nlBkL"><p class="nl-sub">Đang mở…</p></div></div>`;
    $('nlHome').onclick = nlBackHome; if ($('nlRd')) { if (K.length < 10) $('nlRd').textContent = `▶ Làm lại ${K.length} câu`; $('nlRd').onclick = () => start(kd, true) }
    let shown = 0; const box = $('nlBkL'); box.innerHTML = '';
    const page = async () => {
      const part = K.slice(shown, shown + 15); shown += part.length; const np = new Set(part.map(k => lesson(k.split('|')[0])).filter(L => L && isG(L) && L.np && !NP[L.id]).map(L => L.np)); await Promise.all([...np].map(n => npLoad(n)));
      if (!NLV || NLV.k !== 'sc') return; const old = $('nlMr'); if (old) old.remove();
      box.insertAdjacentHTML('beforeend', part.map(k => { const [id, h] = k.split('|'), L = lesson(id); if (!L) return ''; const q = (isG(L) ? poolG(L) : poolH(L)).find(q => qk(q) === h); if (!q) return ''; const why = q[q.length - 1], x = sc[k];
        const ans = q[0] === 'e' ? 'Sửa: ' + q[3] : q[0] === 'f' && q[2].length > 1 ? 'Cũng đúng: ' + q[2].slice(1).join(' / ') : q[0] === 'm' ? 'Đáp án: ' + q[2][q[3]] : q[0] === 't' ? (q[2] ? 'Đúng (True)' : 'Sai (False)') : '';
        return `<div class="nx-w"><small>${isG(L) ? '📗' : '👂'} ${esc(L.t)}${x[1] ? ' · đã đúng 1 lần' : ''}</small><b>${esc(full(q))}</b>${ans ? `<div>${esc(ans)}</div>` : ''}${typeof why === 'string' && why ? `<div class="nx-y">💡 ${esc(why)}</div>` : ''}</div>` }).join('') + (shown < K.length ? `<button class="nl-go alt" id="nlMr">Xem thêm ${Math.min(15, K.length - shown)} câu</button>` : ''));
      if ($('nlMr')) $('nlMr').onclick = page;
    }; if (K.length) page();
  }

  /* ---------- ô ở màn học ---------- */
  function card(kd) {
    const o = nlOf(kd), d = o.ot && o.ot.d === today() ? o.ot : null, n = ready(kd), b = book(kd).length;
    if (!d && n < 4 && !b) return '';
    return `<div class="part nlo"><h2>🔁 Ôn trộn <span class="sst ${d ? 'ok' : ''}">${d ? `Xong · đúng ${d.ok}/${d.n}` : ''}</span>${b ? `<button class="nlpick" id="nxBook">📒 Sổ câu sai (${b})</button>` : ''}</h2>
      <div class="sub">${n >= 4 ? `${n} câu ngữ pháp và nghe của các bài đã học, khoảng ${Math.max(2, Math.round(n * .4))} phút. Gặp lại sau 2, 7 và 21 ngày để nhớ lâu.` : d ? 'Hôm nay ôn đủ rồi. Bài đã học sẽ tự trở lại khi đến ngày.' : 'Chưa có bài nào đến ngày ôn.'}</div>
      ${n >= 4 ? `<button class="go" id="nxOt">${d ? '🔁 Ôn thêm một lượt' : '▶ Ôn ngay'}</button>` : ''}</div>`;
  }
  function bind(kd) { if ($('nxOt')) $('nxOt').onclick = () => start(kd); if ($('nxBook')) $('nxBook').onclick = () => openBook(kd) }
  /* việc Ôn trộn trong thẻ Hôm nay: chỉ hiện khi có từ 4 câu, bấm "Để hôm khác" thì hôm nay không nhắc nữa */
  function task(kd) { const o = nlOf(kd), t = today(), d = o.ot && o.ot.d === t, n = ready(kd); if (o.otSk === t && !d || !d && n < 4) return null;
    return { c: 'rev', t: `🔁 Ôn trộn · ${d ? o.ot.n : n} câu`, s: 'Ngữ pháp và nghe của bài đã học, để nhớ lâu · không tính cúp', b: 'nxOt', g: '▶ Ôn ngay', d: !!d, skip: () => { nlSet(kd, x => { x.otSk = t }); renderHome() } } }

  window.NLX = { done, hq, card, bind, task, start, openBook, due, ready, build, qk, book, lesson };
})();
