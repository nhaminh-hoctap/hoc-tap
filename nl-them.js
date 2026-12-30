/* ===== 🧑 NGƯỜI LỚN HỌC TIẾNG ANH: PHẦN THÊM (đánh giá chương trình 22/12/2026, bố mẹ chọn làm cả ba đợt) =====
   Tệp này chỉ tải khi người lớn mở phần Tiếng Anh (tuvung.html: nlxLoad), chạy chung biến với tuvung.html.
   1. 🔁 Ôn trộn: mỗi ngày 8–10 câu ngữ pháp và nghe của các bài đã học. Bài đã xong (từ 70%) gặp lại sau 2, 7, 21 ngày;
      câu làm sai vào 📒 Sổ câu sai, gặp lại cho tới khi đúng 2 lần ở 2 ngày khác nhau. Không cúp, không xu (bố mẹ chốt 23/12/2026: chia cúp giữ như cũ).
   2. 📖 Đọc hiểu, 3. ✍️ Viết, 4. 📅 Kiểm tra cuối tháng: xem mục riêng ở dưới.
   Lưu ở vocab_nl_v1[người]:
      rv = {mã bài: [chặng 0–3, ngày gặp lại, lúc ghi]}   (chặng 3 = xong, không hỏi nữa)
      sc = {"mã bài|mã câu": [ngày gặp lại, số lần đúng liền, lúc ghi]}   (số lần đúng 2 = đã thuộc, ngày để trống)
      ot = {d: ngày, n: số câu, ok: số câu đúng, sk: ngày bấm Để hôm khác}
      lg = [{t, k, n, ok, dur}]   nhật ký ngắn của phần không tính cúp (ot = ôn trộn, vt = viết, mt = kiểm tra tháng)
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
      o.rv = o.rv || {}; if (!only) { if (!o.ot || o.ot.d !== t) o.otn = (+o.otn || new Set((o.lg || []).filter(e => e.k === 'ot').map(e => ymd(new Date(e.t)))).size) + 1;   /* số ngày đã Ôn trộn (huy hiệu, 26/12/2026) */ o.ot = { d: t, n, ok } }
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
    if (it.x) return xq(it);
    const el = nlEl(), q = it.q, L = it.L, n = NG.items.length; NG.lock = false; const ev = [].concat(q[0] === 'm' ? q[4] : q[3]), a = Math.max(0, Math.min(...ev) - 1), b = Math.min(L.l.length - 1, Math.max(...ev) + 1), idx = []; for (let i = a; i <= b; i++) idx.push(i);
    if (q[0] === 'm') it.o = it.o || shuffle(q[2].map((x, i) => i));
    el.innerHTML = `<div class="nl-card"><div class="nl-top"><button class="nl-link" id="nlHome" style="margin:0;padding:4px 0;min-height:0">← Thoát</button><span class="nl-tag">👂 ${NG.mt ? 'Nghe' : esc(L.t)}</span><span>Câu ${NG.i + 1}/${n}</span></div>
      <div class="nl-bar"><i style="width:${NG.i / n * 100}%"></i></div><div class="nl-qk"><b>Nghe đoạn ngắn rồi trả lời</b></div>
      <div class="nl-play"><button class="nl-go alt" id="nlRp">🔊 Nghe</button><button class="nl-go alt" id="nlRs">🐢 Chậm</button></div>
      <div class="nl-sent" style="font-size:23px">${esc(q[1])}</div>${q[0] === 'm' ? `<div class="nl-ans">${it.o.map(i => `<button class="nl-a" data-v="${i}">${esc(q[2][i])}</button>`).join('')}</div>` : '<div class="nl-yn"><button class="nl-a" data-v="1">✔️ Đúng (True)</button><button class="nl-a" data-v="0">✖️ Sai (False)</button></div>'}<div id="nlFb"></div></div>`;
    const pl = (slow, btn) => { nlStopPlay(); nlPlayLines(L, idx, { slow, btn }) }; $('nlRp').onclick = e => pl(false, e.currentTarget); $('nlRs').onclick = e => pl(true, e.currentTarget); setTimeout(() => { if (NG && NG.items[NG.i] === it && !NG.lock) pl(false, $('nlRp')) }, 400);
    $('nlHome').onclick = () => { if (NG.i > 0 && !confirm(NG.out || 'Thoát phần ôn? Các câu đã trả lời vẫn được ghi vào sổ.')) return; nlStopPlay(); nlBackHome() };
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
  function card(kd) {   /* 🔁 Ôn trộn và ✍️ Viết chung một ô, mỗi việc một dòng */
    const o = nlOf(kd), t = today(), d = o.ot && o.ot.d === t ? o.ot : null, n = ready(kd), b = book(kd).length, w = wOn(), wd = o.wt && o.wt.d === t ? o.wt : null, mail = (o.wn || 0) % 3 === 2, R = [], M = mtOn(kd), hist = !M && (o.mt || []).length ? '<button class="nlpick" id="nxMtL">📅 Kết quả các tháng</button>' : '';
    if (M) { const e = M.x, tm = mtTam(kd); R.push(`<div class="nxr"><div><b>📅 Kiểm tra cuối ${mtName(M.m)}</b> <span class="sst ${e ? 'ok' : ''}">${e ? `Xong · đúng ${mtPct(e)}%` : ''}</span><div class="sub">${e ? 'Kết quả được giữ lại để so với tháng sau.' : tm ? `Đang làm dở, tới câu ${tm.a.length + 1}/${tm.it.length}.` : '30 câu từ, ngữ pháp, nghe, đọc, khoảng 12 phút, để thấy mình tiến bộ tới đâu. Làm được tới hết mùng 5.'}</div></div><button class="go" id="nxMt">${e ? '📊 Xem kết quả' : tm ? '⏯ Làm tiếp' : '▶ Làm bài'}</button></div>`) }
    if (d || n >= 4 || b) R.push(`<div class="nxr"><div><b>🔁 Ôn trộn</b> <span class="sst ${d ? 'ok' : ''}">${d ? `Xong · đúng ${d.ok}/${d.n}` : ''}</span>
      <div class="sub">${n >= 4 ? `${n} câu ngữ pháp và nghe của bài đã học, gặp lại sau 2, 7, 21 ngày.` : d ? 'Hôm nay ôn đủ rồi.' : 'Chưa có bài nào đến ngày ôn.'}</div>${b ? `<button class="nlpick" id="nxBook">📒 Sổ câu sai (${b})</button>` : ''}${hist}</div>${n >= 4 ? `<button class="go" id="nxOt">${d ? '🔁 Ôn thêm' : '▶ Ôn ngay'}</button>` : ''}</div>`);
    if (w) R.push(`<div class="nxr"><div><b>✍️ Viết</b> <span class="sst ${wd ? 'ok' : ''}">${wd ? 'Xong' : ''}</span><div class="sub">${mail ? 'Viết phần còn thiếu của một email, khoảng 4 phút.' : 'Dịch 3 câu sang tiếng Anh, khoảng 4 phút.'} Máy so với câu mẫu.</div></div><button class="go" id="nxVt">${wd ? '✍️ Viết thêm' : '▶ Viết ngay'}</button></div>`);
    return R.length ? `<div class="part nlo">${R.join('')}</div>` : '';
  }
  function bind(kd) { if ($('nxMt')) $('nxMt').onclick = () => { const M = mtOn(kd); if (M && M.x) mtShow(kd, M.m); else mtStart(kd) }; if ($('nxMtL')) $('nxMtL').onclick = () => mtShow(kd); if ($('nxOt')) $('nxOt').onclick = () => start(kd); if ($('nxBook')) $('nxBook').onclick = () => openBook(kd); if ($('nxVt')) $('nxVt').onclick = () => wStart(kd) }
  /* việc Ôn trộn trong thẻ Hôm nay: chỉ hiện khi có từ 4 câu, bấm "Để hôm khác" thì hôm nay không nhắc nữa */
  function task(kd) { const o = nlOf(kd), t = today(), d = o.ot && o.ot.d === t, n = ready(kd); if (o.otSk === t && !d || !d && n < 4) return null;
    return { c: 'rev', t: `🔁 Ôn trộn · ${d ? o.ot.n : n} câu`, s: 'Ngữ pháp và nghe của bài đã học, để nhớ lâu · không tính cúp', b: 'nxOt', g: '▶ Ôn ngay', d: !!d, skip: () => { nlSet(kd, x => { x.otSk = t }); renderHome() } } }

  /* ===== 📖 ĐỌC HIỂU (23/12/2026, việc 19): xen kẽ ngày với nghe hiểu, chung 2 cúp + 5 xu (nhật ký luyện type 'nh', src là mã bài đọc r101…) =====
     nl-hoc.json "doc": danh sách bài {id, lv, t, vi, k: loại bài, n: số từ}; nl-doc/<bậc>.json: nội dung {p: đoạn, v: bản dịch, w: [từ khó, nghĩa], q: câu hỏi}
     Câu hỏi: ["m", câu, [4 lựa chọn], đáp án, câu làm chứng, giải thích] · ["t", câu, đúng/sai, câu làm chứng, giải thích]. Câu làm chứng chép nguyên văn trong bài.
     Lưu ở vocab_nl_v1[người]: dd = {mã bài: {b, n, d}}, dl = bậc đọc, ds = điểm 5 bài gần nhất, dlt = lúc tự chọn bậc. */
  const RD = {}, RX = {};   /* RX: nghĩa của từ có trong bài đọc mà kho từ chưa có (mục x của nl-doc/<bậc>.json) */
  const rdLoad = lv => RD[lv] ? Promise.resolve(RD[lv]) : fetch(`nl-doc/${lv}.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => { Object.assign(RX, j.x); return RD[lv] = j.d });
  const rdOn = () => !!(NLH && NLH.doc && NLH.doc.length);
  /* bậc đọc đầu tiên theo số từ đã biết: bài A1 dùng khoảng 700 từ, A2 1.300, B1 2.500, B2 4.000 */
  function rdLv(kd) { const o = nlOf(kd), r = o.res || {}, n = +r.est; return o.dl || (n ? n < 1000 ? 1 : n < 1800 ? 2 : n < 3000 ? 3 : n < 4300 ? 4 : 5 : Math.max(1, Math.min(5, Math.ceil((r.top || 2) / 2)))) }
  function rdNext(kd) {
    const S = NLH.doc, lv = rdLv(kd), D = nlOf(kd).dd || {}, bk = S.find(x => x.lv <= lv && nlBack(D[x.id])); if (bk) return bk;
    for (const d of [0, 1, -1, 2, -2, 3, -3, 4, -4]) { const x = S.find(x => x.lv === lv + d && !D[x.id]); if (x) return x }
    return S.slice().sort((a, b) => D[a.id].b - D[b.id].b || Math.abs(a.lv - lv) - Math.abs(b.lv - lv))[0];
  }
  function rdPick(kd, lv) { if (lv === rdLv(kd)) return false; nlSet(kd, o => { o.dl = lv; o.ds = []; o.dlt = Date.now() }); renderHome(); toast('📖 Đã chuyển bài đọc sang bậc ' + NL_LVN[lv]); return true }
  const rdPickHtml = kd => nlHPickHtml(kd, rdLv(kd), 'Bậc bài đọc');

  /* ---- chạm vào từ để xem nghĩa: từ khó của bài trước, rồi tới kho từ (đưa từ về dạng gốc) ---- */
  const IR = {}; ('be:am is are was were been being|have:has had having|do:does did done|go:goes went gone|say:said|get:got gotten|make:made|know:knew known|think:thought|take:took taken|see:saw seen|come:came|find:found|give:gave given|tell:told|feel:felt|become:became|leave:left|put:put|mean:meant|keep:kept|begin:began begun|show:shown|hear:heard|run:ran|hold:held|bring:brought|write:wrote written|sit:sat|stand:stood|lose:lost|pay:paid|meet:met|set:set|lead:led|understand:understood|speak:spoke spoken|spend:spent|grow:grew grown|win:won|buy:bought|send:sent|build:built|fall:fell fallen|sell:sold|break:broke broken|drive:drove driven|eat:ate eaten|catch:caught|teach:taught|choose:chose chosen|sleep:slept|wear:wore worn|draw:drew drawn|fly:flew flown|forget:forgot forgotten|rise:rose risen|sing:sang sung|swim:swam swum|drink:drank drunk|ride:rode ridden|throw:threw thrown|wake:woke woken|shake:shook shaken|hide:hid hidden|fight:fought|seek:sought|lend:lent|deal:dealt|bend:bent|steal:stole stolen|freeze:froze frozen|tear:tore torn|blow:blew blown|light:lit|feed:fed|shoot:shot|strike:struck|stick:stuck|hang:hung|dig:dug|bite:bit bitten|lie:lying lay lain|lay:laid|wind:wound|swear:swore sworn|bear:bore borne|sweep:swept|weep:wept|creep:crept|burn:burnt|learn:learnt|dream:dreamt|spring:sprang sprung|shrink:shrank shrunk|sink:sank sunk|ring:rang rung|overcome:overcame|withdraw:withdrew withdrawn|undertake:undertook undertaken|arise:arose arisen|good:better best|bad:worse worst|far:further farther furthest|little:less least|many:more most|child:children|man:men|woman:women|foot:feet|tooth:teeth|mouse:mice|life:lives|wife:wives|knife:knives|leaf:leaves|half:halves|shelf:shelves|thief:thieves|person:people|criterion:criteria|die:dying|tie:tying|a:an|I:me my mine myself|he:him his himself|she:her hers herself|they:them their theirs themselves|we:us our ours ourselves|you:your yours yourself|it:its itself|this:these|that:those').split('|').forEach(x => { const [b, f] = x.split(':'); f.split(' ').forEach(w => { if (!IR[w]) IR[w] = b }) });
  const FW = { the: 'mạo từ, đứng trước vật hay người đã xác định', a: 'một (mạo từ)', an: 'một (mạo từ, trước nguyên âm)', dong: 'đồng (tiền Việt Nam)', mr: 'ông, anh (đứng trước họ)', mrs: 'bà (đứng trước họ)', ms: 'bà, cô (đứng trước họ)', "o'clock": 'giờ đúng', hundreds: 'hàng trăm', thousands: 'hàng nghìn', millions: 'hàng triệu' };
  'two:hai|three:ba|four:bốn|five:năm|six:sáu|seven:bảy|eight:tám|nine:chín|ten:mười|eleven:mười một|twelve:mười hai|fifteen:mười lăm|twenty:hai mươi|thirty:ba mươi|forty:bốn mươi|fifty:năm mươi|sixty:sáu mươi|seventy:bảy mươi|eighty:tám mươi|ninety:chín mươi|hundred:trăm|thousand:nghìn|million:triệu|third:thứ ba|fourth:thứ tư|fifth:thứ năm'.split('|').forEach(x => { const [a, b] = x.split(':'); FW[a] = b });
  let DIC = null, DICk = '';
  function dic(kd) { if (!DIC || DICk !== kd.words.length + kd.id) { DIC = new Map(); kd.words.forEach(w => { const k = String(w.main).toLowerCase(); if (!DIC.has(k)) DIC.set(k, w) }); DICk = kd.words.length + kd.id } return DIC }
  function find(kd, raw) {
    const D = dic(kd), s = raw.toLowerCase().replace(/’/g, "'").replace(/'s$|'$/, ''), C = [s], x = t => C.push(t), dbl = t => t.length > 3 && t[t.length - 1] === t[t.length - 2] ? x(t.slice(0, -1)) : 0;
    if (IR[s]) x(IR[s].toLowerCase());
    if (/ies$/.test(s)) x(s.slice(0, -3) + 'y'); if (/s$/.test(s)) { x(s.slice(0, -1)); if (/es$/.test(s)) x(s.slice(0, -2)) }
    if (/ied$/.test(s)) x(s.slice(0, -3) + 'y'); if (/ed$/.test(s)) { x(s.slice(0, -2)); x(s.slice(0, -1)); dbl(s.slice(0, -2)) }
    if (/ing$/.test(s)) { const t = s.slice(0, -3); x(t); x(t + 'e'); dbl(t) }
    [['ier', 'y'], ['iest', 'y'], ['er', ''], ['er', 'e'], ['est', ''], ['est', 'e'], ['ily', 'y'], ['ly', ''], ['ly', 'le']].forEach(([a, b]) => { if (s.length > a.length + 2 && s.endsWith(a)) { const t = s.slice(0, -a.length); x(t + b); if (!b && a !== 'ly') dbl(t) } });
    for (const c of C) { const w = D.get(c); if (w) return w }
    return null;
  }
  const NT = { "n't": 'not', "'m": 'am', "'re": 'are', "'ll": 'will', "'ve": 'have' };
  function look(kd, L, pi, at, raw) {
    const s = L.p[pi];   /* từ khó của bài: có thể là cả cụm */
    for (const [e, v] of L.w || []) { const i = s.toLowerCase().indexOf(e.toLowerCase()); if (i >= 0 && at >= i && at < i + e.length) return { t: e, vi: v } }
    const r = raw.replace(/’/g, "'"), m = /(n't|'m|'re|'ll|'ve)$/i.exec(r);
    if (m) { const b = /^can't$/i.test(r) ? 'can' : /^won't$/i.test(r) ? 'will' : r.slice(0, -m[1].length), k = NT[m[1].toLowerCase()], w = find(kd, m[1].toLowerCase() === "n't" ? b : k); return { t: r, vi: `viết gọn của "${b === 'can' && k === 'not' ? 'cannot' : b + ' ' + k}"` + (m[1].toLowerCase() === "n't" ? ': không' + (w && !/^(do|be|have)$/i.test(w.main) ? ' ' + nlVi(w) : '') : '') } }
    const ap = /^[ap]$/i.test(raw) && /^.\.\s?m\b/i.test(s.slice(at)) ? raw : /^m$/i.test(raw) && /\b[ap]\.$/i.test(s.slice(0, at)) ? s[at - 2] : ''; if (ap) return { t: ap.toLowerCase() + '.m.', vi: /a/i.test(ap) ? 'buổi sáng (trước 12 giờ trưa)' : 'buổi chiều, tối (sau 12 giờ trưa)' };
    if (FW[r.toLowerCase()]) return { t: r.toLowerCase(), vi: FW[r.toLowerCase()] };
    const w = find(kd, r); if (w) { const t = nlThe(w); return { t: w.main, vi: nlVi(w), ipa: t ? t.ipa : '', w } }
    const x = RX[r.toLowerCase()] || RX[r.toLowerCase().replace(/['’]s$/, '')]; if (x) return { t: raw, vi: x };
    if (/^[A-ZÀ-Ỹ]/.test(raw)) return { t: raw, vi: 'tên riêng' };
    return { t: raw, vi: 'từ này chưa có trong kho, bạn đoán theo câu nhé' };
  }
  /* nội dung bài: mỗi từ một <span> để chạm; ev: câu làm chứng cần tô; vi: hiện bản dịch dưới từng đoạn */
  function rdBody(L, ev, vi) {
    const tok = (s, pi, off) => { let h = '', i = 0; s.replace(/[A-Za-zÀ-ỹ](?:[A-Za-zÀ-ỹ'’-]*[A-Za-zÀ-ỹ])?/g, (w, at) => { h += esc(s.slice(i, at)) + `<span data-p="${pi}" data-a="${off + at}">${esc(w)}</span>`; i = at + w.length }); return h + esc(s.slice(i)) };
    let used = 0; return L.p.map((s, pi) => { const i = ev && !used ? s.indexOf(ev) : -1; let h; if (i >= 0) { used = 1; h = tok(s.slice(0, i), pi, 0) + '<mark>' + tok(ev, pi, i) + '</mark>' + tok(s.slice(i + ev.length), pi, i + ev.length) } else h = tok(s, pi, 0); return `<p>${h}</p>` + (vi && L.v[pi] ? `<p class="rd-vi">${esc(L.v[pi])}</p>` : '') }).join('');
  }
  function popOff() { const p = $('rdPop'); if (p) p.remove(); document.querySelectorAll('.rd-tx .on').forEach(x => x.classList.remove('on')) }
  function rdBind(box, L) {
    if (typeof nlTheLoad === 'function') nlTheLoad();
    box.onclick = e => {
      const t = e.target.closest('span[data-p]'); popOff(); if (!t) return; t.classList.add('on');
      const r = look(kid(), L, +t.dataset.p, +t.dataset.a, t.textContent), p = document.createElement('div'); p.id = 'rdPop'; p.className = 'rd-pop'; p.setAttribute('role', 'status');
      p.innerHTML = `<button class="nl-say sm" aria-label="Nghe từ">🔊</button><div><b>${esc(r.t)}</b>${r.ipa ? ` <span class="ipa">${esc(r.ipa)}</span>` : ''}<div>${esc(r.vi)}</div></div><button class="rd-x" aria-label="Đóng">✕</button>`;
      nlEl().appendChild(p); p.querySelector('.nl-say').onclick = () => { nlStopPlay(); speak(r.t) }; p.querySelector('.rd-x').onclick = popOff;
    };
  }

  /* ---- làm bài ---- */
  function rdStart(x) {
    if (!x) return; const kd = kid(), el = nlEl(); nlStopPlay(); NLV = { mode: 'doc' }; NR = null; show('nlt'); window.scrollTo(0, 0);
    el.innerHTML = '<div class="nl-card nl-mid"><p class="nl-sub">📖 Đang mở bài đọc…</p></div>';
    rdLoad(x.lv).then(D => {
      if (!NLV || NLV.mode !== 'doc' || kid() !== kd) return; const B = D[x.id]; if (!B) throw new Error('thiếu bài ' + x.id);
      NR = { L: Object.assign({}, x, B), items: B.q.map(q => ({ q })), i: 0, ok: 0, wrong: [], t0: Date.now() }; rdOpen();
    }).catch(e => { console.error(e); if (!NLV || NLV.mode !== 'doc') return; toast('Chưa tải được bài đọc. Kiểm tra mạng rồi thử lại nhé'); nlBackHome() });
  }
  function rdOpen() {
    const kd = kid(), el = nlEl(), L = NR.L, P = (nlOf(kd).dd || {})[L.id];
    el.innerHTML = `<div class="nl-card"><button class="nl-link" id="nlHome" style="margin:0 0 6px;text-align:left">← Về trang học</button>
      <div class="nl-tags"><span>📖 Đọc hiểu · ${NL_LVN[L.lv]}</span><span>${esc(L.k)} · ${L.n} từ</span>${P ? `<span>✅ Đã đọc · tốt nhất ${P.b}%</span>` : ''}</div>
      <h2>${esc(L.t)}</h2><p class="nl-sub">Đọc hết bài rồi trả lời ${NR.items.length} câu hỏi. Chạm vào từ nào để xem nghĩa của từ đó.</p>
      <div class="rd-tx" id="rdTx" lang="en">${rdBody(L)}</div>
      <button class="nl-go" id="nlHq">✍️ Trả lời câu hỏi</button>
      <p class="nl-sub" style="margin:18px 0 0">Bài khó hoặc dễ quá? Chọn bậc khác, máy đổi bài ngay:</p>${rdPickHtml(kd)}</div>`;
    rdBind($('rdTx'), L); $('nlHome').onclick = nlBackHome; $('nlHq').onclick = () => { popOff(); rdQ(); window.scrollTo(0, 0) };
    el.querySelectorAll('.nlhlv button').forEach(b => b.onclick = () => { if (rdPick(kd, +b.dataset.lv)) rdStart(rdNext(kd)) });
  }
  function rdQ() {
    const el = nlEl(), L = NR.L, it = NR.items[NR.i], q = it.q, n = NR.items.length; NR.lock = false; popOff();
    if (q[0] === 'm') it.o = it.o || shuffle(q[2].map((x, i) => i));
    const wide = innerWidth >= 900;
    el.innerHTML = `<div class="nl-card rd-card"><div class="nl-top nc-top"><button class="nl-link" id="nlHome" style="margin:0;padding:4px 0;min-height:0">← Thoát</button><span class="nl-tag">📖 ${esc(L.t)}</span><span>Câu ${NR.i + 1}/${n}</span></div>
      <div class="nl-bar"><i style="width:${NR.i / n * 100}%"></i></div>
      <div class="rd-2"><details class="rd-box" id="rdBox"${wide || NR.open ? ' open' : ''}><summary>📄 Xem lại bài đọc</summary><div class="rd-tx" id="rdTx" lang="en">${rdBody(L)}</div></details>
      <div class="rd-qs"><div class="nl-qk"><b>${q[0] === 'm' ? 'Chọn câu trả lời đúng' : 'Đúng hay sai?'}</b></div><div class="nl-sent" style="font-size:22px">${esc(q[1])}</div>
      ${q[0] === 'm' ? `<div class="nl-ans">${it.o.map(i => `<button class="nl-a" data-v="${i}">${esc(q[2][i])}</button>`).join('')}</div>` : '<div class="nl-yn"><button class="nl-a" data-v="1">✔️ Đúng (True)</button><button class="nl-a" data-v="0">✖️ Sai (False)</button></div>'}<div id="nlFb"></div></div></div></div>`;
    rdBind($('rdTx'), L); $('rdBox').ontoggle = () => { if (NR && innerWidth < 900) NR.open = $('rdBox') && $('rdBox').open };
    $('nlHome').onclick = () => { if (NR.i > 0 && !confirm('Thoát bài này? Bài làm dở sẽ không được tính.')) return; popOff(); nlStopPlay(); nlBackHome() };
    const right = q[0] === 'm' ? q[3] : q[2] ? 1 : 0;
    el.querySelectorAll('.nl-a').forEach(b => b.onclick = () => { if (NR.lock) return; const ok = +b.dataset.v === right; b.classList.add(ok ? 'ok' : 'bad'); if (!ok) el.querySelector(`.nl-a[data-v="${right}"]`).classList.add('ok'); rdAns(ok) });
  }
  function rdAns(ok) {
    popOff(); const L = NR.L, q = NR.items[NR.i].q, last = NR.i >= NR.items.length - 1, [ev, why] = q[0] === 'm' ? [q[4], q[5]] : [q[3], q[4]]; NR.lock = true; if (ok) NR.ok++; else NR.wrong.push(NR.i);
    nlEl().querySelectorAll('.nl-a').forEach(b => b.disabled = true);
    const B = `<div class="rd-ev" lang="en">📄 ${esc(ev)}</div><div class="nc-why">💡 ${esc(why)}</div>`;
    $('nlFb').innerHTML = `<div class="nl-fb ${ok ? 'ok' : 'bad'}">${ok ? '✅ Chính xác!' : '❌ Chưa đúng'}${ok ? `<details class="nc-why"><summary>💡 Câu nào cho biết?</summary>${B}</details>` : B}</div><button class="nl-go" id="nlNext">${last ? 'Xem kết quả' : 'Tiếp theo ▶'}</button>`;
    const T = $('rdTx'); T.innerHTML = rdBody(L, ev); const m = T.querySelector('mark'); if (m && innerWidth >= 900) T.scrollTop = Math.max(0, m.offsetTop - T.offsetTop - 60);
    $('nlNext').onclick = () => { popOff(); NR.i++; if (NR.i >= NR.items.length) rdEnd(); else { rdQ(); window.scrollTo(0, 0) } }; try { $('nlNext').scrollIntoView({ block: 'nearest', behavior: 'smooth' }) } catch (e) { }
  }
  function rdEnd() {
    const kd = kid(), L = NR.L, n = NR.items.length, pct = Math.round(NR.ok / n * 100), el = nlEl(); let msg = '';
    nlLog(kd, 'nh', L.id, n, NR.ok, Math.max(NR.t0, Date.now() - 45 * 60e3)); nlStar(kd, pct, `📖 Đọc hiểu đúng ${NR.ok}/${n}`);
    nlSet(kd, o => {
      o.dd = o.dd || {}; const p = o.dd[L.id] || { n: 0, b: 0 }, cl = p.n && p.d === today() && nlLow(p); p.n++; p.b = Math.max(p.b, cl ? Math.min(pct, NL_PASS - 1) : pct); p.d = today(); o.dd[L.id] = p;   /* làm lại ngay trong ngày thì hai ngày sau vẫn gặp lại, như bài nghe */
      const lv = o.dl || rdLv(kd); o.dl = lv; o.ds = (o.ds || []).concat(pct).slice(-5);
      if (o.ds.length >= 5) { const av = o.ds.reduce((a, b) => a + b, 0) / 5; if (av >= 85 && lv < 5) { o.dl = lv + 1; o.ds = []; msg = '🎉 Bạn đọc tốt rồi! Từ bài sau máy chuyển lên bậc ' + NL_LVN[lv + 1] + '. Thấy khó quá thì chọn lại bậc ở ô Đọc hiểu nhé.' } else if (av < 65 && lv > 1) { o.dl = lv - 1; o.ds = []; msg = 'Máy chuyển về bậc ' + NL_LVN[lv - 1] + ' cho dễ theo hơn. Cứ từ từ nhé!' } }
    });
    const nx = rdNext(kd), low = nlLow((nlOf(kd).dd || {})[L.id]);
    el.innerHTML = `<div class="nl-card nl-mid"><div class="nl-big">${pct >= 90 ? '🌟' : pct >= 70 ? '👍' : '💪'}</div><h2>${pct >= 90 ? 'Đọc rất tốt!' : pct >= 70 ? 'Làm tốt lắm!' : 'Đọc lại bài rồi thử lần nữa nhé!'}</h2>
      <p class="nl-sub">📖 ${esc(L.t)} · đúng <b>${NR.ok}/${n}</b> câu (${pct}%)</p>${low ? '<p class="nl-sub">🔁 Hai ngày nữa máy đưa bài này trở lại để bạn đọc chắc hơn. Đúng từ 70% là xong bài.</p>' : ''}${msg ? `<div class="nl-hc">${esc(msg)}</div>` : ''}
      <button class="nl-go" id="nlHome">🏠 Về trang học</button>${nx && nx.id !== L.id ? `<button class="nl-go alt" id="nlNx">▶ Bài tiếp: ${esc(nx.t)}</button>` : ''}
      <div class="nl-play"><button class="nl-go alt" id="rdSay">🔊 Nghe đọc bài</button><button class="nl-go alt" id="rdVi">🇻🇳 Xem bản dịch</button></div>
      <div class="rd-tx" id="rdTx" lang="en">${rdBody(L)}</div>
      ${(L.w || []).length ? `<div class="rd-w"><b>📒 Từ khó trong bài</b>${L.w.map(([e, v]) => `<div class="nl-trl"><button class="nl-say sm" data-w="${esc(e)}" aria-label="Nghe">🔊</button><div><b>${esc(e)}</b>: ${esc(v)}</div></div>`).join('')}</div>` : ''}
      <button class="nl-link" id="nlAgain">↻ Đọc lại bài này</button></div>`;
    rdBind($('rdTx'), L); window.scrollTo(0, 0); if (pct >= 90) try { confetti() } catch (e) { }
    let vi = 0; $('rdVi').onclick = () => { vi = !vi; popOff(); $('rdTx').innerHTML = rdBody(L, '', vi); $('rdVi').textContent = vi ? '🇻🇳 Ẩn bản dịch' : '🇻🇳 Xem bản dịch' };
    $('rdSay').onclick = e => { const on = e.currentTarget.classList.contains('playing'); nlStopPlay(); if (on) { e.currentTarget.classList.remove('playing'); return } nlPlayLines({ lv: L.lv, l: L.p.map(x => ['A', x]) }, L.p.map((x, i) => i), { btn: e.currentTarget }) };
    el.querySelectorAll('.rd-w .nl-say').forEach(b => b.onclick = () => { nlStopPlay(); speak(b.dataset.w) });
    $('nlHome').onclick = () => { popOff(); nlBackHome() }; if ($('nlNx')) $('nlNx').onclick = () => rdStart(nx); $('nlAgain').onclick = () => rdStart(NLH.doc.find(x => x.id === L.id));
  }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .rd-tx{position:relative;text-align:left;background:#FFFDF7;border:2px solid #EFE6D2;border-radius:16px;padding:14px 18px;margin:10px 0;font-size:20px;line-height:1.7;color:#0F172A}
    .rd-tx p{margin:0 0 10px}.rd-tx p:last-child{margin-bottom:0}.rd-tx span[data-p]{cursor:pointer;border-radius:5px}.rd-tx span.on{background:#FDE68A}.rd-tx mark{background:#BBF7D0;color:inherit;border-radius:5px;padding:1px 0}
    .rd-tx .rd-vi{color:#475569;font-size:17px;line-height:1.55;border-left:4px solid #CBD5E1;padding-left:10px;margin-top:-4px}
    .rd-box summary{cursor:pointer;font-weight:800;color:#0F766E;font-size:17px;min-height:46px;display:flex;align-items:center;border:2px solid #CCFBF1;border-radius:14px;padding:6px 14px;background:#F0FDFA;touch-action:manipulation}
    .rd-qs .nl-ans{grid-template-columns:1fr}.rd-qs{margin-top:10px}
    .rd-ev{background:#fff;border-radius:12px;padding:8px 12px;margin-top:8px;font-weight:500;color:#0F172A;font-size:17px;line-height:1.5}
    .rd-w{text-align:left;margin:12px 0}.rd-w>b{display:block;font-size:18px;margin-bottom:4px}
    .rd-pop{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom));width:min(560px,calc(100vw - 24px));background:#0F172A;color:#fff;border-radius:18px;padding:12px 12px 12px 14px;z-index:70;box-shadow:0 10px 30px rgba(15,23,42,.35);display:flex;gap:12px;align-items:center;font-size:18px;line-height:1.4;text-align:left}
    .rd-pop>div{flex:1;min-width:0}.rd-pop b{font-size:21px}.rd-pop .ipa{color:#CBD5E1}.rd-x{border:0;background:transparent;color:#fff;font-size:20px;min-width:44px;min-height:44px;cursor:pointer;flex:none}
    .nlrh{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#F1F5F9;border-radius:14px;padding:4px;margin:2px 0 8px}.nlrh button{font:inherit;font-weight:800;font-size:16px;border:0;border-radius:11px;background:transparent;color:#334155;min-height:44px;cursor:pointer;touch-action:manipulation}.nlrh button.on{background:#0F766E;color:#fff}
    @media (max-width:899px){.rd-box .rd-tx{max-height:46dvh;overflow:auto}}
    @media (max-width:560px){.rd-tx{font-size:18.5px;padding:12px 14px}}
    @media (min-width:900px){#nlt:has(.rd-card){max-width:1180px}.rd-2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:20px;align-items:start;margin-top:8px}.rd-box summary{display:none}.rd-box .rd-tx{margin:0;max-height:calc(100dvh - 150px);overflow:auto}}
  </style>`);

  /* ===== ✍️ VIẾT (23/12/2026, việc 20): mỗi ngày 3 câu dịch, cứ hai buổi dịch thì một buổi hoàn thành email; tự chấm bằng cách so với câu mẫu =====
     nl-viet.json: {d: [{id, lv, vi, en: [các câu đúng], k: [từ gợi ý], n: lưu ý}], m: [{id, lv, s: tình huống, a, b: phần trước, sau chỗ trống, y: [ý cần có], m, m2: bài mẫu, u: [cụm hay dùng], n}]}
     Không cúp, không xu (bố mẹ chốt 23/12/2026: chia cúp giữ như cũ). Lưu ở vocab_nl_v1[người]:
       wr = {mã đề: [số lần, điểm tốt nhất 0–100, ngày gặp lại ('' = xong), lúc ghi]}, wt = {d, n, ok, sk}, wn = số buổi viết, wl = bậc tự chọn, wlt = lúc chọn. */
  let WD = null, WDP = null, NW = null;
  const wLoad = () => WD ? Promise.resolve(WD) : (WDP = WDP || fetch('nl-viet.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => (WD = j)).catch(e => { WDP = null; throw e }));
  const wOn = () => !!(NLH && NLH.viet);   // nl-hoc.json có "viet": đã có kho đề
  /* bậc viết: thấp hơn hoặc bằng bậc đọc và bậc ngữ pháp; viết hết đề của bậc thì tự sang bậc sau */
  function wLv(kd) { const o = nlOf(kd), r = o.res || {}; return o.wl || Math.max(1, Math.min(rdLv(kd), Math.min(5, r.gl || 5))) }
  function wPickLv(kd, lv) { if (lv === wLv(kd)) return false; nlSet(kd, o => { o.wl = lv; o.wlt = Date.now() }); toast('✍️ Đã chuyển đề viết sang bậc ' + NL_LVN[lv]); return true }
  function wBuild(kd) {
    const o = nlOf(kd), W = o.wr || {}, t = today(), lv = wLv(kd), mail = (o.wn || 0) % 3 === 2, S = mail ? WD.m : WD.d, N = mail ? 1 : 3;
    const back = S.filter(x => W[x.id] && W[x.id][2] && W[x.id][2] <= t).slice(0, 1), out = back.slice();
    for (const d of [0, 1, 2, 3, 4, -1, -2, -3, -4]) { if (out.length >= N) break; out.push(...S.filter(x => x.lv === lv + d && !W[x.id]).slice(0, N - out.length)) }
    if (out.length < N) out.push(...S.filter(x => W[x.id] && !out.includes(x)).sort((a, b) => W[a.id][1] - W[b.id][1]).slice(0, N - out.length));
    return { mail, items: out };
  }

  /* ---- so câu: đưa cả hai câu về cùng một dạng (viết gọn, số, chính tả Anh Mỹ) rồi tìm dãy từ chung dài nhất ---- */
  const CT = { "i'm": 'i am', "can't": 'can not', cannot: 'can not', "won't": 'will not', "shan't": 'shall not', "let's": 'let us', gonna: 'going to', wanna: 'want to' };
  const SP = {}; 'colour color,favourite favorite,centre center,organise organize,organisation organization,realise realize,recognise recognize,apologise apologize,neighbour neighbor,neighbourhood neighborhood,cancelled canceled,travelling traveling,traveller traveler,programme program,cheque check,mum mom,grey gray,learnt learned,ok okay,litre liter,metre meter,theatre theater,behaviour behavior,honour honor,labour labor,licence license,practise practice,tv television,phone telephone,programmes programs,cheques checks,burnt burned,practised practiced,practising practicing,sceptical skeptical,scepticism skepticism,judgement judgment,jewellery jewelry,catalogue catalog,ageing aging,fulfil fulfill,enrol enroll,skilful skillful,defence defense,offence offense,tyre tire,tyres tires,whilst while,amongst among,towards toward,afterwards afterward,cosy cozy,gotten got'.split(',').forEach(x => { const [a, b] = x.split(' '); SP[a] = b });
  'zero one two three four five six seven eight nine ten eleven twelve'.split(' ').forEach((w, i) => { SP[i] = w });
  const PP = /^(been|got|gone|done|had|become|made|taken|seen|left|come|given|known|begun|broken|written|[a-z]{3,}ed)$/;
  const bare = w => w.toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z0-9']+|[^a-z0-9']+$/g, '').replace(/^'+|'+$/g, '');
  function norm(tok, next) {
    const w = bare(tok); if (!w) return []; if (CT[w]) return CT[w].split(' '); let m;
    if (m = /^(.+)n't$/.exec(w)) return [m[1], 'not'];
    if (m = /^(.+)'(re|ve|ll|d|m)$/.exec(w)) return [m[1], { re: 'are', ve: 'have', ll: 'will', m: 'am', d: PP.test(next) || next === 'better' ? 'had' : 'would' }[m[2]]];
    if (m = /^(he|she|it|that|there|what|who|where|how|here|when|everything|something|nothing|everyone|someone|everybody|somebody)'s$/.exec(w)) return [m[1], PP.test(next) ? 'has' : 'is'];
    return [mi(w)];
  }
  /* chính tả Anh → Mỹ theo đuôi từ (organised, travelled, colourful…); KZ = các từ luôn viết -is- */
  const KZ = /^(advert|surpr|exerc|prom|superv|dev|improv|comprom|compr|merchand|enterpr|franch|expert|disgu|otherw|likew|unw|sunr|fundra|appra|rev|telev|prec|parad|treat|prem)is/;
  const SO = { '1st': 'first', '2nd': 'second', '3rd': 'third', '4th': 'fourth', '5th': 'fifth', '6th': 'sixth', '7th': 'seventh', '8th': 'eighth', '9th': 'ninth', '10th': 'tenth', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve', 15: 'fifteen', 20: 'twenty', 30: 'thirty' };   /* viết số hay viết chữ đều được */
  const mi = w => SP[w] || SO[w] || (/^(anal|paral|catal)ys(e|ed|es|ing)$/.test(w) ? w.replace('ys', 'yz') : /^.{3,}is(e|ed|es|ing|er|ers|ation|ations)$/.test(w) && !KZ.test(w) ? w.replace(/is(e|ed|es|ing|er|ers|ation|ations)$/, 'iz$1') : /(col|fav|hon|lab|neighb|hum|behavi|flav|rum|harb)our/.test(w) ? w.replace('our', 'or') : /^(trave|cance|labe|mode|leve|signa|fue|channe|counse|tunne|quarre|marve|dia|tota)ll(ed|ing|er|ers)$/.test(w) ? w.replace('ll', 'l') : w);
  /* câu gõ trong bài ngữ pháp (nlGQ, dạng 'f'): hai cách viết có trùng nhau không, tính cả viết gọn ('s = is/has, 'd = had/would), gạch nối, chính tả Anh Mỹ */
  function dang(s) {
    s = nlNorm(s).replace(/-/g, ' ').replace(/\b(can't|cannot)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/'m\b/g, ' am');
    let O = ['']; s.split(/('d|'s)(?=\s|$)/).forEach(t => { const P = t === "'d" ? [' had', ' would', t] : t === "'s" ? [' is', ' has', t] : [t]; O = O.flatMap(a => P.map(b => a + b)) });
    return O.map(x => x.trim().split(/\s+/).map(mi).join(' '));
  }
  const trung = (v, A) => { const V = dang(v); return A.some(a => dang(a).some(x => V.includes(x))) };
  const cut = s => String(s).replace(/([A-Za-z])-(?=[A-Za-z])/g, '$1- ').trim().split(/\s+/).filter(Boolean);
  const flat = s => { const T = cut(s), F = []; T.forEach((w, i) => norm(w, bare(T[i + 1] || '')).forEach(n => F.push([n, i]))); return { T, F } };
  function lcs(A, B) {
    const n = A.length, m = B.length, D = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = cung(A[i][0], B[j][0]) ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
    const a = new Set(), b = new Set(); let i = 0, j = 0; while (i < n && j < m) if (cung(A[i][0], B[j][0]) && D[i][j] === D[i + 1][j + 1] + 1) { a.add(i++); b.add(j++) } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++; return { a, b, k: D[0][0] };
  }
  /* 30/12/2026 anh duyệt: nói việc sắp làm thì will và be going to đều đúng: mỗi câu mẫu nhận thêm cách kia (không đụng "going to the station", "will have finished", "will be doing", hứa nếu… thì vẫn đổi được) */
  const tuongLai = s => { const g = /\b(?:am|is|are|(?<=\w)['’](?:m|s|re)) (not )?going to (?!the |a |an |my |our |his |her |their |your |school|work|bed|town|church)([a-z]+)/i; if (g.test(s)) return s.replace(g, (m, n, v) => (/^['’]/.test(m) ? ' ' : '') + 'will ' + (n || '') + v);
    return s.replace(/(\S+?)(?:['’]ll| will)( not)? (?!have |be [a-z]+ing)([a-z]+)/i, (m, p, n, v) => { const q = p.toLowerCase(), b = q === 'i' ? 'am' : /^(we|you|they|and)$/.test(q) || /[^s]s$/.test(q) && !/^(this|it's)$/.test(q) ? 'are' : 'is'; return `${p} ${b}${n || ''} going to ${v}` }) };
  /* các câu đúng chỉ khác nhau một cụm (photos / pictures) thì ghép chéo cụm đó sang câu đúng khác: nhận thêm nhiều cách viết mà không phải soạn */
  function wide(en) {
    const P = en.map(s => s.replace(/[.?!]$/, '').split(/\s+/)), E = [], out = en.slice(), has = new Set(en.map(s => s.toLowerCase()));
    P.forEach((a, i) => P.forEach((b, j) => { if (i === j) return; let x = 0, y = 0; while (x < a.length && x < b.length && a[x] === b[x]) x++; while (y < a.length - x && y < b.length - x && a[a.length - 1 - y] === b[b.length - 1 - y]) y++;
      const p = a.slice(x, a.length - y), q = b.slice(x, b.length - y); if (x && p.length && q.length && p.length < 4 && q.length < 4) E.push([p.join(' '), q.join(' ')]) }));
    en.forEach(s => E.forEach(([p, q]) => { const k = (' ' + s).indexOf(' ' + p); if (k < 0) return; const e = s[k + p.length]; if (e && /[A-Za-z']/.test(e)) return; const z = s.slice(0, k) + q + s.slice(k + p.length); if (out.length < 40 && !has.has(z.toLowerCase())) { has.add(z.toLowerCase()); out.push(z) } }));
    out.slice().forEach(s => { const z = tuongLai(s); if (z !== s && out.length < 80 && !has.has(z.toLowerCase())) { has.add(z.toLowerCase()); out.push(z) } });
    return out;
  }
  const ART = new Set(['a', 'an', 'the']), PRE = new Set('in on at to for of with by from about into over under between during since until through across after before around near off out up down'.split(' ')), AUX = new Set('am is are was were be been do does did have has had will would can could should must may might'.split(' '));
  /* 30/12/2026 (góp ý người học): câu viết khác câu mẫu mà vẫn đúng thì phải nhận.
     (1) SYN: từ, cụm cùng nghĩa, chỉ xét ở đúng chỗ đó trong câu (có câu mẫu làm gốc) nên không lo lẫn nghĩa. (2) doi(): đổi chỗ cụm chỉ nơi chốn, thời gian và hai vế câu, chỉ ở những chỗ tiếng Anh cho phép. */
  const SYN = {}, SYP = [], VI = (() => { const O = {}; 'begin began begun,buy bought bought,build built built,catch caught caught,choose chose chosen,come came come,drink drank drunk,eat ate eaten,feel felt felt,find found found,get got got,give gave given,go went gone,have had had,hold held held,keep kept kept,leave left left,lead led led,lose lost lost,make made made,meet met met,pay paid paid,put put put,ride rode ridden,ring rang rung,rise rose risen,run ran run,say said said,see saw seen,sell sold sold,send sent sent,show showed shown,shut shut shut,speak spoke spoken,spend spent spent,stand stood stood,take took taken,talk talked talked,teach taught taught,tell told told,think thought thought,understand understood understood,wear wore worn,write wrote written'.split(',').forEach(x => { const [a, b, c] = x.split(' '); O[a] = [b, c] }); return O })();
  const chia = v => { if (v === 'double check') return ['', 's', 'ed', 'ed', 'ing'].map(x => v + x); const [h, ...t] = v.split(' '), z = t.length ? ' ' + t.join(' ') : '', d = /^(stop|plan|jog|drop|scrap|chop|slip|prefer|refer|occur|permit|omit|spot|swap|submit|grab|skip)$/.test(h) ? h + h.slice(-1) : '', y = /[^aeiou]y$/.test(h) ? h.slice(0, -1) + 'i' : '', e = /e$/.test(h), p = VI[h] || [(d || y || (e ? h.slice(0, -1) : h)) + 'ed'];
    return [h, /(s|x|z|ch|sh|o)$/.test(h) ? h + 'es' : y ? y + 'es' : h + 's', p[0], p[1] || p[0], (d || (e && !/ee$/.test(h) ? h.slice(0, -1) : h)) + 'ing'].map(w => w + z) };
  const them = (A, i) => A.forEach(w => { w = w.split(' ').map(mi).join(' '); (SYN[w] = SYN[w] || new Set()).add(i); const n = w.split(' ').length; if (n > 1) SYP.push(w.split(' ')) });
  /* động từ: mỗi nhóm được chia đủ năm dạng, dạng nào khớp dạng đó */
  'finish,complete,accomplish,fulfill,end,conclude|begin,start,commence|buy,purchase,get|obtain,get,receive|help,assist,aid|fix,repair,mend|submit,hand in,turn in,send in,file,lodge,send|postpone,delay,put off,push back|cancel,call off,scrap|check,verify,examine,inspect,review,go over,look over,double check|confirm,verify,double check|choose,pick,select,decide on|need,require|want,wish,would like|like,love,enjoy|meet,see|visit,go to|reach,get to,arrive at,arrive in,make it to|arrive,get,come,show up|return,come back,go back,get back|leave,depart,go|talk,speak,chat|discuss,talk about|tell,inform,notify|say,state,mention|ask,request|answer,reply to,respond to|reply,respond,answer|explain,clarify|show,present,display|suggest,recommend,propose,advise|insist,urge|try,attempt|test,try|use,utilize|keep,stay,remain,maintain|keep,store,hold,save|reserve,book|book,buy,purchase|eat,have|drink,have|cook,make,prepare,fix|bring,carry,take|put,place|put on,wear|turn off,switch off,shut off,power off|turn off,go out,go off|turn on,switch on|close,shut|call,phone,telephone,ring|call,contact|ring,go off,sound|text,message,send|email,send,mail|wash,rinse,clean|clean,clean up,tidy up,tidy|cut,chop,slice|jog,run,go jogging,go running,go for a run|walk,stroll,go for a walk,take a walk,go walking|exercise,work out|wait,stand|look for,search for|search,look|find,discover,spot,notice,realize,uncover|happen,occur,take place|cause,make,lead to|cause,force|force,compel,oblige|reduce,cut,lower,decrease,minimize,limit|increase,raise,improve,boost|improve,enhance|rise,increase,go up,climb|decrease,drop,fall,decline,go down|allow,permit,let|avoid,prevent|change,adjust,alter,revise,modify|change,exchange,swap,switch|exchange,trade|move,relocate|rent,lease|repaint,paint again|renovate,refurbish|focus,concentrate|think,believe,feel,expect|understand,get,follow|consider,think about,think of|remember,recall|learn,find out|learn,study|appreciate,value|treasure,cherish|practice,rehearse|stammer,stutter,stumble|solve,resolve,handle,settle,deal with|handle,deal with,manage|encounter,face,experience|weaken,undermine,erode|strengthen,reinforce|guide,lead,drive|protect,safeguard|issue,release,send out,publish|hurry,rush|drive,go|travel,go|catch,take,get,get on,board|ride,take|give,hand,offer,provide|provide,offer,supply|pay,settle|spend,devote|relax,unwind,rest|rest,take a break,have a break|apologize,say sorry|decorate,adorn|fall asleep,go to sleep|sleep,go to bed|join,attend,take part in,participate in|attend,go to|skip,omit,miss|plan,intend|appear,seem,look|become,get,grow|be,stay|earn,make|gather,collect|join,sign up for|stop,quit,give up|quit,leave,resign from|raise,bring up|create,make|destroy,ruin|damage,harm|win,get|own,have,possess|rain,pour|have dinner,eat dinner,have supper,eat supper|have lunch,eat lunch|have breakfast,eat breakfast|have a meal,eat|hold,have|arrange,organize,schedule,plan,set up'.split('|').forEach((g, i) => { const F = g.split(',').map(v => v === 'would like' ? ['would like', 'would like', 'would like', 'x x x', 'x x x'] : v === 'be' ? ['be', 'x x x', 'x x x', 'been', 'being'] : chia(v)); for (let k = 0; k < 5; k++) them(F.map(f => f[k]).filter(w => w !== 'x x x'), 'v' + i + '.' + k) });
  /* danh từ (thêm cả số nhiều), rồi tính từ, trạng từ, cụm */
  'apartment,flat|bill,invoice,check|bill,charge|client,customer|staff,team,employee|worker,employee|coworker,colleague|role,position,job|job,work|shop,store|mall,shopping center|supermarket,grocery store|evening,night|photo,picture,photograph|kid,child|parent,mom and dad|line,queue|package,plan|package,parcel|broth,stock,soup|jacket,coat|clothe,clothing|vegetable,veggie|manager,director,boss,supervisor|boss,manager|meeting,conference|gathering,party|invitation,invite|presentation,talk|report,paper|paperwork,document,paper|file,document|vacation,holiday,trip,break|trip,journey,getaway,outing|luggage,baggage,bag,suitcase|bag,handbag|garbage,trash,rubbish|elevator,lift|subway,metro,underground|bus stop,bus station|train station,station|corner,intersection,crossroad|sidewalk,pavement|road,street|car,vehicle|movie,film|cafe,coffee shop|restaurant,diner|beach,coast,seaside,sea|door,entrance|entrance,front door|desk,table|sofa,couch|cooktop,stove|fridge,refrigerator|laptop,computer|phone,cell phone,mobile phone,smartphone,mobile|internet,wifi,wi fi|problem,issue|incident,issue,problem|mistake,error|discount,sale|price,cost|fee,charge|money,cash|salary,pay,paycheck,wage|agent,representative|receptionist,front desk|applicant,candidate|landlord,owner|doctor,physician|appointment,booking,reservation|checkup,examination|exam,test|teacher,instructor|student,pupil|friend,buddy|neighbor,person next door|neighborhood,area|country,nation|city,town|countryside,country|hometown,home town|house,home,place|rain,downpour|light,power|power,electricity|start,beginning|schedule,timetable,itinerary|breakdown,report|habit,routine|hobby,interest|direction,way|sign,signage|space,room|monitor,screen,display|note,message|minute,note|lead,leader|exit,door|dish,plate|dish,food|meal,dinner|snack,treat|gift,present|dress,gown|shoe,sneaker|item,thing,product|part,portion|kind,type,sort|lot,ton|group,team|lecture,class|class,lesson|course,class|book,novel|story,tale|illness,sickness,disease|medicine,medication|plane,airplane,flight|bike,bicycle|taxi,cab|autumn,fall|guest,visitor|dependence,reliance,overreliance|hallway,corridor|bathroom,restroom,toilet|garden,yard|company,firm|company,business|chance,opportunity|goal,target|result,outcome|advice,suggestion|idea,suggestion|answer,reply,response|feedback,response'.split('|').forEach((g, i) => { const A = g.split(','), nh = w => /(s|x|ch|sh)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w === 'child' ? 'children' : w === 'person next door' ? w : w + 's'; them(A, 'n' + i); them(A.map(nh), 'm' + i) });
  'entire,whole|all the,the whole,the entire|very,really,so,extremely,quite|quite,fairly,pretty,rather|a bit,a little,slightly,somewhat,kind of|big,large,huge|small,little,tiny|great,wonderful,amazing,fantastic,excellent,awesome|good,nice,great|nice,lovely,beautiful|beautiful,pretty,gorgeous|delicious,tasty,yummy|fun,enjoyable|expensive,pricey,costly|cheap,inexpensive,low|difficult,hard,tough|easy,simple|fast,quick|quickly,fast,rapidly,promptly|faster,quicker,more quickly|happy,glad,pleased|sad,unhappy|angry,mad|tired,exhausted,worn out|sick,ill,unwell|busy,occupied|empty,quiet,deserted|crowded,packed,busy,full|quiet,silent|noisy,loud|follow,understand|important,essential,crucial|necessary,needed|correct,right|wrong,incorrect|careful,cautious|carefully,thoroughly,closely|carefully,thoroughly,well|immediately,right away,at once,straight away,instantly,promptly|now,right now,currently,at the moment,at present|now,right now,right away,immediately|often,frequently,regularly|sometimes,occasionally,at times|usually,normally,generally,typically|rarely,seldom,hardly ever|repeatedly,many times,several times|every day,daily,each day|every week,weekly,each week|every,each|many,several,a lot of,lots of,plenty of,numerous|much,a lot of,lots of|a lot,much|a few,several,some|enough,sufficient|also,too,as well|maybe,perhaps|because,since,as|so,therefore|although,though,even though|but,yet|while,when,as|until,till|before,prior to|during,in|during,over|about,regarding,concerning,on|near,close to,next to,by|next to,beside,by|outside,out|toward,to|via,by|instead of,rather than|except,apart from|in front of,outside|more than,over|less than,under|finally,at last,eventually|suddenly,all of a sudden|unfortunately,sadly|probably,likely|definitely,certainly,surely|extra,additional,more|another,a different,one more|other,different|left,remaining|available,free|free,empty|near,nearby|nearer,closer|farther,further|heavy,strong|severe,serious|severely,seriously|significantly,greatly,considerably,noticeably,sharply|far,much|deeply,greatly,sincerely|unhelpful,uncooperative|specialized,technical|opaque,non transparent|wide,spacious|modern,new|must,have to,need to|must,has to,needs to|must,had to,needed to|should,ought to|could,might|may,might|can,may|used to,would|who,that|which,that|that,which|this evening,tonight|this morning,earlier today|yesterday evening,last night|last night,yesterday night|the previous,last|a person,someone,somebody|everyone,everybody,all people|someone,somebody|no one,nobody|anyone,anybody|the police,police|mother,mom|father,dad|grandmother,grandma|grandfather,grandpa|thank you,thanks|sorry,i am sorry|hello,hi|goodbye,bye|on time,punctually|at home,home|alone,by myself,on my own|together,with each other|heavily,hard,so hard|out of order,broken|broken,not working|married,wed|boring,dull|scared,afraid,frightened|worried,concerned,anxious|strange,weird,odd|famous,well known|popular,common|rich,wealthy|smart,clever,intelligent|kind,nice|polite,courteous|rude,impolite|dangerous,unsafe|safe,secure|strict,tough|interesting,fascinating|surprised,shocked,amazed|has got,has|have got,have|gonna,going to|sales,discounted,on sale'.split('|').forEach((g, i) => them(g.split(','), 'k' + i));
  const SYL = [...new Set(SYP.map(x => x.join(' ')))].map(x => x.split(' ')).sort((a, b) => b.length - a.length);
  /* 30/12/2026: đề không nói rõ "của ai" thì the và my, your, his… đều được (soCua = đề có chữ "của") */
  const CUA = new Set('my your his her our their'.split(' ')); let soCua = true;
  const cung = (a, b) => { if (a === b) return true; if (!soCua && (a === 'the' && CUA.has(b) || b === 'the' && CUA.has(a))) return true; const A = SYN[a], B = SYN[b]; if (!A || !B) return false; for (const x of A) if (B.has(x)) return true; return false };
  /* gộp cụm nhiều từ thành một ô khi cả hai câu có thể khớp cụm đó; ô: [chữ, chỉ số từ đầu, …các từ sau] */
  function gop(F, G) { const g = G.map(x => x[0]), O = []; for (let i = 0; i < F.length;) { const p = SYL.find(p => p.every((w, k) => F[i + k] && F[i + k][0] === w)); if (p) { const c = p.join(' '), co = p.every((w, k) => true) && g.some((_, j) => g.slice(j, j + p.length).join(' ') === c); if (!co && [...SYN[c]].some(z => g.some((w, j) => SYN[w] && SYN[w].has(z) || SYL.some(q => SYN[q.join(' ')].has(z) && q.every((y, k) => g[j + k] === y))))) { O.push([c, ...F.slice(i, i + p.length).map(x => x[1])]); i += p.length; continue } } O.push(F[i]); i++ } return O }
  const LT = new Set('when while if because although though unless before after until since once'.split(' ')), NOI = new Set([...LT, 'and', 'but', 'or', 'so', 'that', 'who', 'which', 'where', 'as']), DTU = new Set('i you he she it we they'.split(' ')), TO = new Set('the a an my your his her its our their this that these those school work bed town home me him us them'.split(' '));
  const dgt = w => AUX.has(w) || !!(VQK[w]) || /^(?!(red|bed|need|hundred|shed|speed|seed|feed|weed)$)[a-z]{2,}ed$/.test(w), VQK = {}; Object.entries(VI).forEach(([a, [b, c]]) => { if (!/^(put|shut|cut|read)$/.test(b)) VQK[b] = VQK[c] = 1 });
  const TG1 = new Set('yesterday today tomorrow tonight now recently currently'.split(' ')), TGS = /^(morning|afternoon|evening|night|week|month|year|weekend|day|time|spring|summer|autumn|fall|winter|monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?$/;
  /* cụm bắt đầu ở i kết thúc ở đâu (có thể nhiều cách); [] = không phải cụm dời được */
  function cum(W, i) {
    const w = W[i], n = W[i + 1] || '';
    if (TG1.has(w)) return [/^(morning|afternoon|evening|night)$/.test(n) ? i + 2 : i + 1];
    if (/^(last|next|this|every|each)$/.test(w) && TGS.test(n)) return [/^(morning|afternoon|evening|night)$/.test(W[i + 2] || '') ? i + 3 : i + 2];
    if (w === 'right' && n === 'now') return [i + 2]; if (/^(two|three|four|five|six|seven|eight|nine|ten|a|an|few|several)$/.test(w)) for (let k = i + 2; k < i + 4; k++) if (W[k] === 'ago') return [k + 1];
    if (!PRE.has(w) || /^(of|out|off|up|down)$/.test(w) || w === 'to' && !TO.has(n)) return []; const E = []; let j = i + 1;
    for (; j < W.length && j < i + 9; j++) { const x = W[j]; if (NOI.has(x) || DTU.has(x) && x !== 'you' && x !== 'it' || dgt(x) || TG1.has(x) || /^(last|next|every)$/.test(x) && TGS.test(W[j + 1] || '')) break; if (PRE.has(x)) { if (x !== 'of' && j > i + 1) E.push(j); if (E.length > 1) return E } }
    if (j > i + 1 && !ART.has(W[j - 1]) && !PRE.has(W[j - 1])) E.push(j); return E;
  }
  /* cụm đứng được giữa từ p (trước) và từ q (sau) không */
  const POS = /^(my|your|his|her|its|our|their|this|that|these|those|some|any|no|very|really|so|too|more|most|not|two|three|four|five|new|big|old)$/;
  function dung(p, q, c) { if (!q) return !!p && !ART.has(p) && !PRE.has(p) && !NOI.has(p); if (!p) return !/^(to|into|about|of)$/.test(c) && !AUX.has(q); if (ART.has(p) || PRE.has(p) || AUX.has(p) || POS.test(p) || DTU.has(p) || dgt(p) || /ing$/.test(p)) return false;
    if (NOI.has(p)) return !dgt(q) && !/^(to|into|about|of)$/.test(c); return NOI.has(q) || dgt(q) || PRE.has(q) && !/^(of|out|off|up|down)$/.test(q) || TG1.has(q) || /^(last|next|every)$/.test(q) }
  function doi(M, phay) {
    const W = M.map(x => x[0]), O = [], day = W.map((_, i) => i), khoa = new Set([day.join()]), push = (P, o) => { const k = P.join(); if (!khoa.has(k) && O.length < 1200) { khoa.add(k); o.push(P); O.push(P) } };
    const hoi = AUX.has(W[0]) || /^(what|who|where|when|why|how|which)$/.test(W[0]) && AUX.has(W[1]);
    /* đổi chỗ hai vế: "A when B" ↔ "When B, A" */
    let tang = [day]; const t0 = [];
    if (LT.has(W[0]) && !hoi && phay > 1 && phay < W.length - 1) push(day.slice(phay).concat(day.slice(0, phay)), t0);
    else if (!hoi) { const c = W.findIndex((w, i) => i > 1 && LT.has(w)); if (c > 1 && W.slice(0, c).some(dgt) && W.slice(c).some(dgt) && !W.slice(0, c).some(w => NOI.has(w))) push(day.slice(c).concat(day.slice(0, c)), t0) }
    tang = tang.concat(t0);
    for (let v = 0; v < 2; v++) { const sau = []; for (const P of tang) for (let i = 0; i < P.length; i++) for (const e of cum(P.map(k => W[k]), i)) { const C = P.slice(i, e), R = P.slice(0, i).concat(P.slice(e)); if (!R.length) continue;
      for (let j = 0; j <= R.length; j++) if (j !== i && !(hoi && !j) && dung(j ? W[R[j - 1]] : '', j < R.length ? W[R[j]] : '', W[C[0]])) push(R.slice(0, j).concat(C, R.slice(j)), sau) } tang = sau; if (O.length >= 1200) break }
    return O;
  }
  /* so với từng câu đúng, lấy câu gần nhất: {pc: 0–100, m: câu mẫu gần nhất, u: từ thừa/khác của bạn, x: từ còn thiếu, dv: đã đổi chỗ cụm, tn: [[từ của bạn, từ câu mẫu]…]} */
  function so(txt, en, vi) {
    soCua = !vi || /(^|\s)của(\s|$)/i.test(vi);
    const U = flat(txt), kq = (UF, MF) => { const L = lcs(UF, MF), k = Math.round(200 * L.k / Math.max(1, UF.length + MF.length)); return { L, pc: L.k < Math.max(UF.length, MF.length) ? Math.min(k, 99) : k } }; let best = null, D = [];
    const nhan = (m, M, UF, MF, dv) => { const { L, pc } = kq(UF, MF), khac = [...L.a].filter((i, n) => UF[i][0] !== MF[[...L.b][n]][0]).length, r = { pc, m, U, M, UF, MF, L, dv, khac }; if (!best || pc > best.pc || pc === best.pc && dv <= best.dv && khac < best.khac) best = r; return pc };
    const tui = (A, B) => { const b = B.map(x => x[0]); let n = 0; A.forEach(x => { const i = b.findIndex(y => cung(x[0], y)); if (i >= 0) { b.splice(i, 1); n++ } }); return n };
    wide(en).forEach(s => { const M = flat(s), UF = gop(U.F, M.F), MF = gop(M.F, U.F); nhan(s, M, UF, MF, 0); D.push([2 * tui(UF, MF) / (UF.length + MF.length), s, M, UF, MF]) });
    if (best.pc < 100) D.sort((a, b) => b[0] - a[0]).slice(0, 6).forEach(([t, s, M, UF, MF]) => { if (t < .7 || best.pc >= 100) return; const f = M.T.findIndex(w => /,$/.test(w)), ph = f < 0 ? 0 : MF.findIndex(x => x[1] > f); for (const P of doi(MF, ph)) if (nhan(s, M, UF, P.map(i => MF[i]), 1) >= 100) break });
    /* 30/12/2026: động từ một dạng ba thì (shut) không được kéo theo dạng gốc của từ cùng nghĩa sau be, have ("was close" không phải "was closed") */
    if (best.pc >= 100) { const A = [...best.L.a], B = [...best.L.b], x = A.findIndex((i, n) => { const u = best.UF[i][0], m = best.MF[B[n]][0], tr = (best.UF[i - 1] || [''])[0]; return u !== m && /^(shut|put|cut|let|quit)$/.test(m) && /^(am|is|are|was|were|been|be|has|have|had|get|got)$/.test(tr) && !/(ed|en|ne|ft|ing)$/.test(u) }); if (x >= 0) { best.L.a.delete(A[x]); best.L.b.delete(B[x]); best.pc = Math.min(best.pc, 90); best.saiD = 1 } }
    const L = best.L, A = [...L.a], B = [...L.b]; best.tn = A.map((i, n) => [best.UF[i][0], best.MF[B[n]][0]]).filter(x => x[0] !== x[1]);
    best.u = best.UF.filter((x, i) => !L.a.has(i)).flatMap(x => x[0].split(' ')); best.x = best.MF.filter((x, i) => !L.b.has(i)).flatMap(x => x[0].split(' '));
    const mk = (X, F, S, tag) => { const bad = new Set(F.filter((x, i) => !S.has(i)).flatMap(x => x.slice(1))); return X.T.map((w, i) => bad.has(i) ? `<${tag}>${esc(w)}</${tag}>` : esc(w)).join(' ').replace(/([A-Za-z]-) /g, '$1') };
    best.hu = mk(U, best.UF, L.a, 's'); best.hm = mk(best.M, best.MF, L.b, 'mark'); return best;
  }
  const stem = w => IR[w] ? IR[w].toLowerCase() : w.replace(/(ies|ied)$/, 'y').replace(/(ing|ed|es|s|ly|er|est)$/, '').replace(/(.)\1$/, '$1').replace(/e$/, '');
  /* chỉ ra loại lỗi hay gặp, tối đa 3 ý */
  function loi(r, txt) {
    if (r.saiD) return ['Dạng của từ chưa đúng ở chỗ tô màu: sau be, have dùng dạng quá khứ phân từ (closed), không dùng dạng gốc (close).'].concat(dau(txt));
    if (r.pc < 60) return dau(txt);   /* câu viết theo hướng khác hẳn: so từng từ chỉ làm rối */
    const X = r.x.slice(), U = r.u.slice(), O = [], pull = (A, f) => { const i = A.findIndex(f); return i < 0 ? null : A.splice(i, 1)[0] };
    if (X.length && X.slice().sort().join(' ') === U.slice().sort().join(' ')) return ['Đủ từ rồi, chỉ khác thứ tự: xem lại vị trí các từ tô màu.'].concat(dau(txt));
    X.slice().forEach(x => { const u = U.find(u => u !== x && !ART.has(x) && !PRE.has(x) && stem(u) === stem(x)); if (u) { pull(U, w => w === u); pull(X, w => w === x); O.push((AUX.has(x) ? 'Động từ phụ' : 'Dạng của từ') + `: ${u} → ${x}`) } });
    const two = (S, t) => { let x; while (x = pull(X, w => S.has(w))) { const u = pull(U, w => S.has(w)); O.push(u ? `${t}: ${u} → ${x}` : `Thiếu ${t.toLowerCase()}: ${x}`) } let u; while (u = pull(U, w => S.has(w))) O.push(`Thừa ${t.toLowerCase()}: ${u}`) };
    X.slice().forEach(x => { if (/^(have|has|had)$/.test(x) && !U.some(u => AUX.has(u))) { const u = U.find(u => !ART.has(u) && !PRE.has(u)); if (u) { pull(X, w => w === x); pull(U, w => w === u) } } });   /* have là động từ chính, bạn dùng từ khác: không phải thiếu động từ phụ */
    two(ART, 'Mạo từ'); two(AUX, 'Động từ phụ'); two(PRE, 'Giới từ'); return O.slice(0, 3).concat(dau(txt));
  }
  function dau(txt) { const O = [], s = txt.trim(); if (/^[a-z]/.test(s)) O.push('Viết hoa chữ cái đầu câu.'); if (!/[.!?]["')]?$/.test(s)) O.push('Nhớ dấu chấm hoặc dấu hỏi ở cuối câu.'); if (/(^|\s)i(\s|'|$)/.test(s)) O.push('Từ "I" luôn viết hoa.'); return O }

  /* ---- làm bài ---- */
  function wStart(kd = kid()) {
    const el = nlEl(); nlStopPlay(); NLV = { mode: 'viet' }; show('nlt'); window.scrollTo(0, 0); el.innerHTML = '<div class="nl-card nl-mid"><p class="nl-sub">✍️ Đang mở đề viết…</p></div>';
    wLoad().then(() => { if (!NLV || NLV.mode !== 'viet' || kid() !== kd) return; const B = wBuild(kd); NW = { mail: B.mail, items: B.items, i: 0, ok: 0, t0: Date.now() }; wShow() }).catch(e => { console.error(e); if (NLV && NLV.mode === 'viet') { toast('Chưa tải được đề viết. Kiểm tra mạng rồi thử lại nhé'); nlBackHome() } });
  }
  const wTop = () => `<div class="nl-top"><button class="nl-link" id="nlHome" style="margin:0;padding:4px 0;min-height:0">← Thoát</button><span>${NW.mail ? '✉️ Hoàn thành email' : `✍️ Câu ${NW.i + 1}/${NW.items.length}`}</span></div><div class="nl-bar"><i style="width:${NW.i / NW.items.length * 100}%"></i></div>`;
  const wOut = () => { $('nlHome').onclick = () => { const v = $('wIn') && $('wIn').value.trim(); if ((NW.i > 0 || v) && !confirm('Thoát phần viết? Câu đã xong vẫn được ghi, câu đang viết thì mất.')) return; nlStopPlay(); nlBackHome() } };
  const grow = t => { const f = () => { t.style.height = 'auto'; t.style.height = Math.max(t.scrollHeight + 4, 84) + 'px' }; t.oninput = f; f() };
  function wShow(again) { const it = NW.items[NW.i]; if (!it) { wEnd(); return } NW.mail ? wMail(it, again) : wSent(it, again) }
  function wSent(it, again) {
    const el = nlEl(), kd = kid();
    el.innerHTML = `<div class="nl-card">${wTop()}<div class="nl-qk"><b>${again ? 'Viết lại cả câu, không nhìn câu mẫu' : 'Viết câu này bằng tiếng Anh'}</b></div><div class="w-vi">${esc(it.vi)}</div>
      <textarea class="w-in" id="wIn" rows="2" lang="en" autocapitalize="sentences" autocomplete="off" spellcheck="false" placeholder="Viết cả câu, có dấu chấm cuối câu"></textarea>
      <div id="wHint"></div><button class="nl-go" id="wChk">Kiểm tra</button>${again ? '' : '<button class="nl-link" id="wGy">💡 Gợi ý từ</button>'}
      ${NW.i || again ? '' : `<p class="nl-sub" style="margin:14px 0 0">Khó hoặc dễ quá? Chọn bậc khác:</p>${nlHPickHtml(kd, wLv(kd), 'Bậc đề viết')}`}<div id="nlFb"></div></div>`;
    wOut(); const inp = $('wIn'); grow(inp); if (innerWidth >= 900) inp.focus();
    if ($('wGy')) $('wGy').onclick = () => { $('wHint').innerHTML = `<div class="w-chip">${it.k.map(x => `<span>${esc(x)}</span>`).join('')}</div>`; $('wGy').remove(); NW.hint = 1 };
    el.querySelectorAll('.nlhlv button').forEach(b => b.onclick = () => { if (wPickLv(kd, +b.dataset.lv)) wStart(kd) });
    $('wChk').onclick = () => { const v = inp.value.trim(); if (cut(v).length < 2) { toast('Viết cả câu rồi bấm Kiểm tra nhé'); inp.focus(); return } inp.blur(); wMark(it, v, again) };
    inp.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('wChk').click() } };
  }
  function wMark(it, v, again) {
    const el = nlEl(), r = so(v, it.en, it.vi), full = r.pc >= 100, near = r.pc >= 85, L = full ? dau(v) : loi(r, v), sua = near && !full && L.some(x => /^Dạng của từ|→|^(Thiếu|Thừa) động từ phụ|^Thiếu giới từ|^Đủ từ/.test(x)), last = NW.i >= NW.items.length - 1, other = it.en.filter(x => x !== r.m), tn = r.tn.slice(0, 4); NW.first = again ? NW.first : r.pc;
    el.innerHTML = `<div class="nl-card">${wTop()}<div class="w-vi">${esc(it.vi)}</div>
      <div class="nl-fb ${near && !sua ? 'ok' : 'w-khac'}">${full ? (r.dv || tn.length ? '✅ Đúng rồi! Câu của bạn chỉ khác cách nói' : '✅ Chính xác!') : sua ? '🟡 Gần đúng rồi, xem lại chỗ tô màu' : near ? '👍 Gần giống câu mẫu rồi!' : '📝 Bạn viết theo cách khác câu mẫu'}
        <div class="w-row"><small>Câu của bạn</small><div>${r.hu}</div></div>${full && !r.dv && !tn.length ? '' : `<div class="w-row"><small>Câu mẫu gần nhất <button class="nl-say sm" id="wSay" aria-label="Nghe câu mẫu">🔊</button></small><div>${r.hm}</div></div>`}</div>
      ${tn.length ? `<p class="nl-sub w-tn">👍 Cùng nghĩa, đều dùng được: ${tn.map(x => `<b>${esc(x[0])}</b> = <b>${esc(x[1])}</b>`).join(' · ')}</p>` : ''}${r.dv ? '<p class="nl-sub w-tn">👍 Bạn xếp cụm từ ở chỗ khác câu mẫu, vẫn đúng.</p>' : ''}
      ${full || near && L.length ? '' : '<p class="nl-sub w-tn">Máy chỉ có vài câu mẫu để so nên câu khác mẫu vẫn có thể đúng. Nếu câu của bạn đủ ý và đúng ngữ pháp, bấm “Câu của tôi cũng đúng”.</p>'}
      ${L.length ? `<ul class="nl-ul w-loi">${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<div class="nc-why">💡 ${esc(it.n)}</div>
      ${other.length ? `<details class="nc-why"><summary>Cách viết khác cũng đúng</summary>${other.slice(0, 5).map(x => `<div class="w-ot">${esc(x)}</div>`).join('')}</details>` : ''}
      ${full || again && near ? '' : '<button class="nl-go" id="wRe">✍️ Viết lại cho nhớ</button>'}<button class="nl-go${full || again && near ? '' : ' alt'}" id="nlNext">${last ? 'Xong phần viết' : 'Câu tiếp ▶'}</button>
      ${full ? '' : '<button class="nl-go alt" id="wOk">✅ Câu của tôi cũng đúng</button>'}</div>`;
    wOut(); window.scrollTo(0, 0); if ($('wSay')) $('wSay').onclick = e => { nlStopPlay(); speak(r.m, { btn: e.currentTarget }) };
    const go = pc => { wSave(it, pc, NW.first); nlStopPlay(); NW.i++; NW.hint = 0; wShow(); window.scrollTo(0, 0) };
    if ($('wRe')) $('wRe').onclick = () => { nlStopPlay(); wShow(1); window.scrollTo(0, 0) }; if ($('wOk')) $('wOk').onclick = () => go(100); $('nlNext').onclick = () => go(r.pc);
  }
  function wSave(it, pc, first) { const kd = kid(); if (pc >= 85) NW.ok++; nlSet(kd, o => { o.wr = o.wr || {}; const p = o.wr[it.id] || [0, 0, '', 0], back = (first == null ? pc : first) < 85 && pc < 100 && p[0] < 2; o.wr[it.id] = [p[0] + 1, Math.max(p[1], pc), back ? addDays(today(), 3) : '', Date.now()] }) }
  function wMail(it, again) {
    const el = nlEl(), kd = kid(), pre = s => esc(s).replace(/\n/g, '<br>');
    el.innerHTML = `<div class="nl-card">${wTop()}<div class="nl-qk"><b>Viết phần còn thiếu của email</b></div><p class="w-s">${esc(it.s)}</p>
      <div class="w-mail" lang="en"><div>${pre(it.a)}</div><textarea class="w-in" id="wIn" rows="4" autocapitalize="sentences" autocomplete="off" spellcheck="false" placeholder="Viết ${it.lv <= 1 ? '1–2' : '2–3'} câu ở đây"></textarea><div>${pre(it.b)}</div></div>
      <b>Ý cần có:</b><ul class="nl-ul">${it.y.map(x => `<li>${esc(x)}</li>`).join('')}</ul><div id="wHint"></div>
      <button class="nl-go" id="wChk">So với bài mẫu</button><button class="nl-link" id="wGy">💡 Cụm từ hay dùng</button>${again ? '' : `<p class="nl-sub" style="margin:14px 0 0">Khó hoặc dễ quá? Chọn bậc khác:</p>${nlHPickHtml(kd, wLv(kd), 'Bậc đề viết')}`}</div>`;
    wOut(); const inp = $('wIn'); inp.value = NW.txt || ''; grow(inp); if (innerWidth >= 900) inp.focus();
    $('wGy').onclick = () => { $('wHint').innerHTML = `<div class="w-chip">${it.u.map(x => `<span>${esc(x)}</span>`).join('')}</div>`; $('wGy').remove() };
    el.querySelectorAll('.nlhlv button').forEach(b => b.onclick = () => { if (wPickLv(kd, +b.dataset.lv)) wStart(kd) });
    $('wChk').onclick = () => { const v = inp.value.trim(); if (cut(v).length < 5) { toast('Viết ít nhất một câu rồi so với bài mẫu nhé'); inp.focus(); return } inp.blur(); NW.txt = v; wMailEnd(it, v) };
  }
  function wMailEnd(it, v) {
    const el = nlEl(), kd = kid(), w = cut(v), n = it.m.split(/\s+/).length, L = [], low = ' ' + v.toLowerCase().replace(/[’‘]/g, "'") + ' ';
    if (w.length < n * .6) L.push(`Bạn viết ${w.length} từ, bài mẫu khoảng ${n} từ: xem còn thiếu ý nào không.`);
    v.split(/(?<=[.!?])\s+/).some(s => /^[a-z]/.test(s)) && L.push('Viết hoa chữ cái đầu mỗi câu.'); dau(v).slice(/^[a-z]/.test(v) ? 1 : 0).forEach(x => L.push(x));
    const ap = (low.match(/\b(dont|doesnt|didnt|cant|wont|im|ive|isnt|arent|wasnt|couldnt|wouldnt|shouldnt|youre|theyre|thats)\b/) || [])[0]; if (ap) L.push(`Thiếu dấu nháy: ${ap} → ${ap.replace(/^(im)$/, "I'm").replace(/^ive$/, "I've").replace(/nt$/, "n't").replace(/re$/, "'re").replace(/^thats$/, "that's")}`);
    const know = new Set(cut([it.a, it.b, it.m, it.m2, it.u.join(' ')].join(' ')).map(bare)), odd = [...new Set(w.filter(x => /^[a-z][a-z']{2,}[.,!?;:]*$/.test(x)).map(bare).filter(x => !know.has(x) && !FW[x] && !/'/.test(x) && x !== ap && !find(kd, x)))].slice(0, 5); if (odd.length) L.push('Kiểm tra lại chính tả (không có trong kho từ của app): ' + odd.join(', '));
    const used = it.u.filter(x => low.includes(x.toLowerCase().replace(/\s*(\.\.\.|…)\s*$/, '')));
    el.innerHTML = `<div class="nl-card">${wTop()}<p class="w-s">${esc(it.s)}</p>
      <div class="w-row"><small>Bài của bạn</small><div>${esc(v)}</div></div><div class="w-row w-mau"><small>Bài mẫu <button class="nl-say sm" id="wSay" aria-label="Nghe bài mẫu">🔊</button></small><div>${esc(it.m)}</div></div>
      <details class="nc-why"><summary>Một cách viết khác</summary><div class="w-ot">${esc(it.m2)}</div></details>
      <b>Bài của bạn đã có ý nào? Chạm để đánh dấu:</b><div class="w-tick">${it.y.map((x, i) => `<button data-i="${i}" aria-pressed="false">◻️ ${esc(x)}</button>`).join('')}</div>
      ${used.length ? `<p class="nl-sub">👍 Bạn đã dùng: <b>${used.map(esc).join(', ')}</b></p>` : ''}${L.length ? `<ul class="nl-ul w-loi">${L.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}<div class="nc-why">💡 ${esc(it.n)}</div>
      <button class="nl-go" id="nlNext">Xong phần viết</button><button class="nl-go alt" id="wRe">✍️ Sửa lại bài của tôi</button></div>`;
    wOut(); window.scrollTo(0, 0); $('wSay').onclick = e => { nlStopPlay(); speak(it.m, { btn: e.currentTarget }) };
    const T = new Set(); el.querySelectorAll('.w-tick button').forEach(b => b.onclick = () => { const i = +b.dataset.i; T.has(i) ? T.delete(i) : T.add(i); const on = T.has(i); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.textContent = (on ? '✅ ' : '◻️ ') + it.y[i] });
    $('wRe').onclick = () => { nlStopPlay(); wMail(it, 1); window.scrollTo(0, 0) }; $('nlNext').onclick = () => { nlStopPlay(); wSave(it, Math.round(T.size / it.y.length * 100)); NW.txt = ''; NW.i++; wEnd() };
  }
  function wEnd() {
    const kd = kid(), t = today(), now = Date.now(), n = NW.items.length, el = nlEl();
    nlSet(kd, o => { o.wt = { d: t, n, ok: NW.ok, mail: NW.mail ? 1 : 0 }; o.wn = (o.wn || 0) + 1; o.lg = [{ t: now, k: 'vt', n, ok: NW.ok, dur: Math.round((now - NW.t0) / 1000) }].concat(o.lg || []).slice(0, 80) });
    const W = nlOf(kd).wr || {}, done = Object.keys(W).filter(k => k[0] === 'w').length, md = Object.keys(W).filter(k => k[0] === 'e').length, back = Object.values(W).filter(x => x[2]).length;
    el.innerHTML = `<div class="nl-card nl-mid"><div class="nl-big">✍️</div><h2>Xong phần viết hôm nay!</h2><p class="nl-sub">${NW.mail ? 'Bạn vừa hoàn thành một email.' : `Đúng hoặc gần đúng <b>${NW.ok}/${n}</b> câu.`} Đến nay bạn đã viết <b>${done}</b> câu và <b>${md}</b> email.</p>
      ${back ? `<p class="nl-sub">🔁 ${back} đề chưa chắc sẽ gặp lại sau ba ngày.</p>` : ''}<button class="nl-go" id="nlHome">🏠 Về trang học</button><button class="nl-go alt" id="nlMo">✍️ Viết thêm một lượt</button></div>`;
    $('nlHome').onclick = nlBackHome; $('nlMo').onclick = () => wStart(kd); NW = null;
  }
  function wTask(kd) { if (!wOn()) return null; const o = nlOf(kd), t = today(), d = o.wt && o.wt.d === t, mail = (o.wn || 0) % 3 === 2; if (o.wSk === t && !d) return null;
    return { c: 'rev', t: d ? '✍️ Viết' : mail ? '✍️ Viết phần còn thiếu của email' : '✍️ Viết 3 câu tiếng Anh', s: 'Máy so với câu mẫu và chỉ chỗ khác · không tính cúp', b: 'nxVt', g: '▶ Viết ngay', d: !!d, skip: () => { nlSet(kd, x => { x.wSk = t }); renderHome() } } }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .w-vi{font-size:23px;font-weight:700;line-height:1.45;color:#0F172A;text-align:center;margin:10px 0 14px}.w-s{font-size:18px;line-height:1.5;color:#0F172A;margin:10px 0;text-align:left}
    .w-in{width:100%;box-sizing:border-box;font:inherit;font-size:20px;line-height:1.5;border:2px solid #94A3B8;border-radius:16px;padding:12px 14px;resize:none;background:#fff;color:#0F172A;min-height:84px}.w-in:focus{outline:none;border-color:#0F766E;box-shadow:0 0 0 3px rgba(15,118,110,.18)}
    .w-chip{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.w-chip span{background:#FFFBEB;border:2px solid #FDE68A;border-radius:12px;padding:6px 12px;font-size:18px;font-weight:700;color:#78350F}
    .w-row{background:#fff;border-radius:12px;padding:8px 12px;margin-top:8px;font-weight:500;color:#0F172A;font-size:19px;line-height:1.55;text-align:left}.w-row small{display:flex;align-items:center;gap:8px;color:#64748B;font-size:14px;font-weight:700}.w-row s{color:#B91C1C;background:#FEE2E2;border-radius:5px;padding:0 3px;text-decoration-thickness:1px}
    .w-khac{background:#EFF6FF;border:2px solid #BFDBFE;color:#1E3A8A}.w-khac .w-row s{color:#92400E;background:#FEF3C7;text-decoration:none}.w-tn{margin:8px 0;text-align:left}.w-row mark{background:#BBF7D0;color:#065F46;border-radius:5px;padding:0 3px;font-weight:700}
    .nl-card>.w-row{border:2px solid #E2E8F0}.nl-card>.w-mau{border-color:#99F6E4;background:#F0FDFA}.w-loi{font-size:17px;margin:10px 0;text-align:left}.w-ot{padding:6px 0;border-top:1px dashed #CBD5E1;font-size:17px}.w-ot:first-of-type{border-top:0}
    .w-mail{background:#F8FAFC;border:2px solid #E2E8F0;border-radius:16px;padding:14px 16px;margin:10px 0;font-size:18px;line-height:1.6;text-align:left}.w-mail .w-in{margin:10px 0;min-height:120px;font-size:19px}
    .w-tick{display:grid;gap:8px;margin:8px 0}.w-tick button{font:inherit;font-size:17px;text-align:left;border:2px solid #E2E8F0;border-radius:14px;background:#fff;color:#0F172A;padding:10px 14px;min-height:48px;cursor:pointer;touch-action:manipulation}.w-tick button.on{border-color:#16A34A;background:#F0FDF4}
    .nxr{display:flex;align-items:center;gap:10px;padding:8px 0}.nxr+.nxr{border-top:1px dashed #E2E8F0}.nxr>div{flex:1;min-width:0}.nxr b{font-size:1.08rem;color:#0F172A}.nxr .go{width:auto;flex:none;margin:0}
    @media (max-width:560px){.w-vi{font-size:21px}.w-in,.w-row{font-size:18px}}
  </style>`);

  /* ===== 📅 KIỂM TRA CUỐI THÁNG (23/12/2026, việc 22): 30 câu, làm từ ngày 26 tới hết mùng 5 tháng sau, so với tháng trước =====
     10 từ học trong tháng (nửa chọn nghĩa, nửa gõ từ vào câu), 8 câu ngữ pháp của bài đã học, 6 câu nghe đoạn ngắn và 6 câu đọc của bài chưa học, đúng bậc đang học.
     Không cúp, không xu (bố mẹ chốt 23/12/2026: chia cúp giữ như cũ). Từ sai được hẹn ôn sớm như Luyện thêm, câu ngữ pháp và câu nghe sai vào Sổ câu sai.
     Lưu ở vocab_nl_v1[người]: mt = [{m: 'năm-tháng', d: ngày làm, r: [[đúng, số câu] của từ, ngữ pháp, nghe, đọc], lv: [bậc nghe, bậc đọc], s: số giây, at, p: [mã bài nghe, bài đọc đã dùng]}]
     Bài đang làm dở chỉ nằm trên máy này (nl_mt_tam), lần sau mở ra làm tiếp. */
  const MT_FROM = '2026-12-26', MT_T = [['📘', 'Từ vựng'], ['📗', 'Ngữ pháp'], ['👂', 'Nghe'], ['📖', 'Đọc']], MT_K = 'nl_mt_tam';
  function mtMonth(t) { t = t || today(); if (t < MT_FROM) return ''; const d = +t.slice(8), y = +t.slice(0, 4), m = +t.slice(5, 7); return d >= 26 ? t.slice(0, 7) : d <= 5 ? (m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0')) : '' }
  const mtName = m => 'tháng ' + +m.slice(5), pc = (a, b) => b ? Math.round(a / b * 100) : 0;
  const mtSum = e => e.r.reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]), mtPct = e => pc(...mtSum(e));
  const mtAll = () => { try { return JSON.parse(localStorage.getItem(MT_K) || '{}') || {} } catch (e) { return {} } };
  const mtTam = kd => { const x = mtAll()[kd.id]; return x && x.m === mtMonth() ? x : null };
  const mtSave = (kd, x) => { const a = mtAll(); if (x) a[kd.id] = x; else delete a[kd.id]; try { localStorage.setItem(MT_K, JSON.stringify(a)) } catch (e) { } };
  function mtOn(kd) { const m = mtMonth(); if (!m || !NLH) return null; const x = (nlOf(kd).mt || []).find(x => x.m === m); return x ? { m, x } : knownW(kd).length >= 10 ? { m } : null }
  /* câu có đúng từ đang học để che đi; không có thì hỏi bằng cách chọn nghĩa */
  function mtGap(w) {
    const a = optWord(w.main); if (a.split(/\s+/).length > 2 || /[^A-Za-z' -]/.test(a)) return null; const re = new RegExp('(^|[^A-Za-z-])(' + a + ')(?![A-Za-z-])', 'i');
    for (const e of shuffle(sentsOf(w).slice())) { const k = e.v && re.exec(e.s); if (k && !re.test(e.s.replace(re, ' '))) { const i = k.index + k[1].length; return { s: e.s.slice(0, i) + '___' + e.s.slice(i + a.length), v: e.v, a: e.s.slice(i, i + a.length) } } } return null;
  }
  async function mtBuild(kd, m) {
    const o = nlOf(kd), out = [], used = new Set((o.mt || []).flatMap(x => x.p || [])), D = logOf(kd).days, M = new Set();
    Object.keys(D).forEach(d => { if (d.slice(0, 7) === m) (D[d].new || []).forEach(n => M.add(n)) });
    const K = shuffle(knownW(kd).filter(w => !w.hide)), ws = K.filter(w => M.has(w.n)).concat(K.filter(w => !M.has(w.n))).slice(0, 10); await ctReady(ws, 4000);
    ws.forEach((w, i) => { const g = i % 2 ? mtGap(w) : null; out.push(g ? { x: 'w', n: w.n, g } : { x: 'w', n: w.n, o: shuffle([w, ...distractors(w, 3)]).map(y => [y === w ? w.n : 0, nlVi(y)]) }) });
    /* ngữ pháp: bài học trong tháng trước, rồi tới bài học gần đây; mỗi lượt tải nhiều nhất ba tệp kho câu */
    const gd = o.gd || {}, inM = L => String(gd[L.id].d || '').slice(0, 7) === m, G = NLH.gram.filter(L => gd[L.id]), np = new Set(), Ls = [], ug = new Set();
    for (const L of shuffle(G.filter(inM)).concat(G.filter(L => !inM(L)).sort((a, b) => gd[a.id].d < gd[b.id].d ? 1 : -1))) { if (Ls.length >= 8) break; if (L.np && !NP[L.id] && !np.has(L.np)) { if (np.size >= 3) continue; np.add(L.np) } Ls.push(L) }
    await Promise.all([...np].map(n => npLoad(n)));
    if (Ls.length) 'cfecfrce'.split('').forEach((k, i) => { const L = Ls[i % Ls.length], P = poolG(L).filter(q => 'crfe'.includes(q[0]) && !ug.has(qk(q))), T = P.filter(q => q[0] === k), S = T.length ? T : P; if (!S.length) return; const q = S[Math.floor(Math.random() * S.length)]; ug.add(qk(q)); out.push({ id: L.id, q }) });
    /* nghe, đọc: bài chưa học, đúng bậc trước rồi tới bậc gần đó; bài đọc lấy từ cuối danh sách để không trùng bài hằng ngày sắp tới */
    const lvs = [0, -1, 1, -2, 2, -3, 3, -4, 4], hd = o.hd || {}, dd = o.dd || {}, hl = nlHLv(kd), okH = x => poolH(x).filter(q => q[0] === 'm');
    const H = lvs.flatMap(d => shuffle(NLH.nghe.filter(x => x.lv === hl + d && !hd[x.id] && !used.has(x.id)))).concat(shuffle(NLH.nghe.slice())).filter((x, i, a) => a.indexOf(x) === i && okH(x).length).slice(0, 6);
    H.forEach(x => { const P = okH(x); out.push({ id: x.id, h: 1, q: P[Math.floor(Math.random() * P.length)] }) });
    if (rdOn()) { const rl = rdLv(kd), R = lvs.flatMap(d => NLH.doc.filter(x => x.lv === rl + d && !dd[x.id] && !used.has(x.id)).reverse()).concat(shuffle(NLH.doc.slice())).filter((x, i, a) => a.indexOf(x) === i).slice(0, 2);
      for (const x of R) { const B = (await rdLoad(x.lv))[x.id]; shuffle(B.q.map((q, i) => i)).slice(0, 3).sort((a, b) => a - b).forEach(i => out.push({ x: 'r', id: x.id, lv: x.lv, q: B.q[i] })) } }
    return out;
  }
  function mtStart(kd) {
    const m = mtMonth(), el = nlEl(); if (!m) return; NLV = { mode: 'gram' }; show('nlt'); window.scrollTo(0, 0); el.innerHTML = '<div class="nl-card nl-mid"><p class="nl-sub">📅 Đang soạn bài kiểm tra…</p></div>';
    (async () => {
      let x = mtTam(kd); if (!x) { x = { m, it: await mtBuild(kd, m), a: [], ms: 0, lv: [nlHLv(kd), rdOn() ? rdLv(kd) : 0] }; mtSave(kd, x) }
      if (typeof nlTheLoad === 'function') nlTheLoad(); const B = {}; for (const i of x.it) if (i.x === 'r' && !B[i.lv]) B[i.lv] = await rdLoad(i.lv);
      if (!NLV || NLV.mode !== 'gram' || kid() !== kd) return;
      const items = x.it.map(i => Object.assign({}, i, { L: i.x === 'r' ? Object.assign({}, NLH.doc.find(d => d.id === i.id), B[i.lv][i.id], { vi: '' }) : i.x ? { t: '', vi: '' } : lesson(i.id) })), a = x.a; let t0 = Date.now();
      NG = { L: { id: 'mt', t: 'Kiểm tra cuối ' + mtName(m), vi: '' }, items, i: a.length, ok: a.filter(Boolean).length, t0, wrong: a.map((v, i) => v ? -1 : i).filter(i => i >= 0), ot: 1, mt: 1, out: 'Thoát bài kiểm tra? Phần đã làm được giữ trên máy này, lần sau làm tiếp.',
        on(it, ok) {
          if (it.done) return; it.done = 1; a.push(ok ? 1 : 0); x.ms += Math.min(18e4, Date.now() - t0); t0 = Date.now(); mtSave(kd, x);
          if (it.x === 'w') creditFromPractice(kd.words[it.n - 1], ok, false, !!it.g);
          else if (!it.x && !ok) nlSet(kd, o => { o.sc = o.sc || {}; o.sc[it.id + '|' + qk(it.q)] = [addDays(today(), 2), 0, Date.now()]; trim(o.sc) });
        }, end() { mtEnd(kd, x) } };
      if (a.length >= items.length) mtEnd(kd, x); else nlGQ();
    })().catch(e => { console.error(e); if (!NLV || NLV.mode !== 'gram') return; toast('Chưa soạn được bài kiểm tra, bạn xem lại mạng rồi thử lại nhé'); nlBackHome() });
  }
  /* câu từ vựng và câu đọc hiểu trong bài kiểm tra */
  function xq(it) {
    const el = nlEl(), kd = kid(), n = NG.items.length, rd = it.x === 'r', L = it.L, q = it.q, w = rd ? null : kd.words[it.n - 1]; NG.lock = false; popOff();
    if (rd && q[0] === 'm') it.o = it.o || shuffle(q[2].map((x, i) => i));
    const opts = A => `<div class="nl-ans">${A.map(([v, t]) => `<button class="nl-a" data-v="${v}">${esc(t)}</button>`).join('')}</div>`, right = rd ? (q[0] === 'm' ? q[3] : q[2] ? 1 : 0) : it.n;
    const gap = it.g ? it.g.a.split(' ').map((s, i) => i ? '_ '.repeat(s.length).trim() : [s[0], ...Array(s.length - 1).fill('_')].join(' ')).join('   ') : '';
    const body = rd ? `<div class="rd-2"><details class="rd-box" id="rdBox" open><summary>📄 ${esc(L.t)}</summary><div class="rd-tx" id="rdTx" lang="en">${rdBody(L)}</div></details><div class="rd-qs"><div class="nl-qk"><b>${q[0] === 'm' ? 'Đọc bài rồi chọn câu trả lời đúng' : 'Đọc bài: câu này đúng hay sai?'}</b></div><div class="nl-sent" style="font-size:22px">${esc(q[1])}</div>
        ${q[0] === 'm' ? opts(it.o.map(i => [i, q[2][i]])) : '<div class="nl-yn"><button class="nl-a" data-v="1">✔️ Đúng (True)</button><button class="nl-a" data-v="0">✖️ Sai (False)</button></div>'}<div id="nlFb"></div></div></div>`
      : it.g ? `<div class="nl-qk"><b>Gõ từ còn thiếu</b></div><div class="mt-vi">${esc(viCase(w.vi, w))}</div><div class="nl-sent">${esc(it.g.s).replace('___', `<span class="gap mt-g">${esc(gap)}</span>`)}</div><input class="nl-in" id="nlIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ cả từ"><button class="nl-go" id="nlChk">Kiểm tra</button><div id="nlFb"></div>`
      : `<div class="nl-qk"><b>Nghĩa của từ này là gì?</b></div><div class="nl-word"><span>${esc(optWord(w.main))}</span><button class="nl-say" id="nlSay" aria-label="Nghe">🔊</button></div>${opts(it.o)}<div id="nlFb"></div>`;
    el.innerHTML = `<div class="nl-card${rd ? ' rd-card' : ''}"><div class="nl-top"><button class="nl-link" id="nlHome" style="margin:0;padding:4px 0;min-height:0">← Thoát</button><span class="nl-tag">${rd ? '📖 Đọc' : '📘 Từ vựng'}</span><span>Câu ${NG.i + 1}/${n}</span></div><div class="nl-bar"><i style="width:${NG.i / n * 100}%"></i></div>${body}</div>`;
    $('nlHome').onclick = () => { if (NG.i > 0 && !confirm(NG.out)) return; popOff(); nlStopPlay(); nlBackHome() }; window.scrollTo(0, 0); if (rd) rdBind($('rdTx'), L);
    if ($('nlSay')) { $('nlSay').onclick = () => speak(w.main); setTimeout(() => { if (NG && NG.items[NG.i] === it && !NG.lock) speak(w.main) }, 250) }
    const T = w && nlThe(w), card = w ? `${optWord(w.main)}${T && T.ipa ? ' ' + T.ipa : ''}: ${nlVi(w)}` : '';
    el.querySelectorAll('.nl-a').forEach(b => b.onclick = () => {
      if (NG.lock) return; const ok = +b.dataset.v === right; b.classList.add(ok ? 'ok' : 'bad'); if (!ok) el.querySelector(`.nl-a[data-v="${right}"]`).classList.add('ok');
      if (!rd) return nlGAns(ok, w.main, ok ? '' : card, ''); popOff(); const [ev, why] = q[0] === 'm' ? [q[4], q[5]] : [q[3], q[4]]; nlGAns(ok, '', '', why); $('rdTx').innerHTML = rdBody(L, ev) });
    if (it.g) { const inp = $('nlIn'), go = () => { if (NG.lock) return; const v = nlNorm(inp.value); if (!v) { inp.focus(); return } const ok = v === nlNorm(it.g.a) || [w.main, ...(w.alts || [])].some(y => enUS(y) === enUS(v)); inp.classList.add(ok ? 'ok' : 'bad'); inp.disabled = true; nlGAns(ok, it.g.s.replace('___', it.g.a), ok ? '' : 'Đáp án: ' + card, it.g.v) };
      setTimeout(() => { try { inp.focus() } catch (e) { } }, 50); $('nlChk').onclick = go; inp.onkeydown = e => { if (e.key === 'Enter') go() } }
  }
  function mtEnd(kd, x) {
    const r = [[0, 0], [0, 0], [0, 0], [0, 0]], now = Date.now(); x.it.forEach((it, i) => { const c = r[it.x === 'w' ? 0 : it.x ? 3 : it.h ? 2 : 1]; c[1]++; if (x.a[i]) c[0]++ });
    const e = { m: x.m, d: today(), r, lv: x.lv, s: Math.round(x.ms / 1000), at: now, p: [...new Set(x.it.filter(i => i.h || i.x === 'r').map(i => i.id))] }, [ok, n] = mtSum(e);
    nlSet(kd, o => { o.mt = (o.mt || []).filter(y => y.m !== x.m).concat(e).slice(-24); o.lg = [{ t: now, k: 'mt', n, ok, dur: e.s }].concat(o.lg || []).slice(0, 80) }); mtSave(kd, null); if (ok >= n * .8) try { confetti() } catch (err) { } mtShow(kd, x.m);
  }
  const MT_G = ['Từ vựng cần thêm: làm đủ hai bài Luyện thêm mỗi ngày, gặp câu gõ từ thì gõ hết, đừng bấm gợi ý sớm.', 'Ngữ pháp cần thêm: khi máy nhắc Ôn trộn thì làm luôn, và mở Sổ câu sai mỗi tuần một lần.', 'Nghe cần thêm: nghe lại bài cũ một lượt không nhìn lời, rồi mở lời để dò chỗ chưa nghe ra. Thấy khó quá thì hạ một bậc.', 'Đọc cần thêm: đọc hết bài một lượt trước khi chạm vào từ lạ, đoán nghĩa theo câu rồi mới xem.'];
  function mtShow(kd, m) {
    const A = (nlOf(kd).mt || []).slice().sort((a, b) => a.m < b.m ? -1 : 1), k = m ? A.findIndex(y => y.m === m) : A.length - 1, e = A[k], b = A[k - 1], el = nlEl(); if (!e) return nlBackHome(); NLV = { mode: 'list', k: 'mt' }; show('nlt'); window.scrollTo(0, 0);
    const [ok, n] = mtSum(e), P = pc(ok, n), Q = b ? mtPct(b) : 0, S = e.r.map(([c, d], i) => ({ i, c, d, p: pc(c, d) })).filter(s => s.d), low = S.slice().sort((x, y) => x.p - y.p)[0];
    el.innerHTML = `<div class="nl-card"><button class="nl-link" id="nlHome" style="margin:0 0 6px;text-align:left">← Về trang học</button><h2 style="text-align:center">📅 Kết quả cuối ${mtName(e.m)}</h2>
      <div class="nl-est"><b>Đúng ${ok}/${n}</b><small>${P}% · làm ngày ${e.d.slice(8)}/${e.d.slice(5, 7)}, hết ${Math.max(1, Math.round(e.s / 60))} phút</small><small>${b ? `${mtName(b.m)[0].toUpperCase() + mtName(b.m).slice(1)}: ${Q}% · <b class="${P >= Q ? 'up' : ''}">${P > Q ? `tăng ${P - Q} điểm` : P < Q ? `thấp hơn ${Q - P} điểm` : 'bằng nhau'}</b>` : 'Đây là lần đầu, cuối tháng sau máy sẽ so với lần này.'}</small></div>
      <div class="mt-l">${S.map(s => { const y = b && b.r[s.i][1] ? pc(...b.r[s.i]) : null, lv = s.i > 1 && e.lv[s.i - 2]; return `<div class="mt-r"><div class="mt-n"><b>${MT_T[s.i].join(' ')}${lv ? ` <span>${NL_GCEFR[lv - 1]}</span>` : ''}</b><span><b>${s.c}/${s.d}</b>${y != null ? ` · trước ${y}%` : ''}</span></div><div class="mt-b"><i style="width:${s.p}%;background:${s.p >= 80 ? '#16A34A' : s.p >= 60 ? '#F59E0B' : '#DC2626'}"></i>${y != null ? `<u style="left:${y}%"></u>` : ''}</div></div>` }).join('')}</div>
      ${b ? '<p class="nl-sub" style="font-size:15px;margin-top:0">Vạch đen là kết quả tháng trước.</p>' : ''}<div class="nl-hc" style="text-align:left">${low.p >= 90 ? '🌟 Bốn phần đều chắc. Tháng tới bạn có thể thử bài nghe, bài đọc ở bậc cao hơn.' : '🎯 ' + MT_G[low.i]}</div>
      <p class="nl-sub">Từ làm sai được hẹn ôn sớm; câu ngữ pháp và câu nghe sai đã vào Sổ câu sai.</p>
      ${A.length > 1 ? `<div class="mt-h">${A.slice(-12).map(y => `<button data-m="${y.m}" class="${y.m === e.m ? 'on' : ''}" aria-label="${mtName(y.m)}: ${mtPct(y)}%"><b>${mtPct(y)}%</b><i style="height:${Math.max(4, mtPct(y) * .7)}px"></i><small>T${+y.m.slice(5)}</small></button>`).join('')}</div>` : ''}
      <button class="nl-go" id="nlGo">🏠 Về trang học</button></div>`;
    $('nlHome').onclick = $('nlGo').onclick = nlBackHome; el.querySelectorAll('.mt-h button').forEach(b => b.onclick = () => mtShow(kd, b.dataset.m));
  }
  function mtTask(kd) { const M = mtOn(kd), t = today(); if (!M || M.x && M.x.d !== t || !M.x && nlOf(kd).mtSk === t) return null;
    return { c: 'rev', t: `📅 Kiểm tra cuối ${mtName(M.m)} · 30 câu`, s: 'Khoảng 12 phút, để so với tháng trước · không tính cúp', b: 'nxMt', g: mtTam(kd) ? '⏯ Làm tiếp' : '▶ Làm bài', d: !!M.x, skip: () => { nlSet(kd, x => { x.mtSk = t }); renderHome() } } }
  document.head.insertAdjacentHTML('beforeend', `<style>
    .mt-vi{font-size:23px;font-weight:800;color:#0F172A;text-align:center;margin:8px 0}.gap.mt-g{white-space:pre;letter-spacing:1px;font-weight:800;color:#0F766E}
    .mt-l{display:grid;gap:12px;margin:14px 0}.mt-n{display:flex;justify-content:space-between;gap:10px;align-items:baseline;font-size:17px;color:#334155}.mt-n>b{font-size:18px;color:#0F172A}.mt-n>b span{font-size:14px;color:#0F766E;background:#CCFBF1;border-radius:8px;padding:1px 7px}
    .mt-b{position:relative;height:14px;border-radius:9px;background:#E2E8F0;margin-top:5px}.mt-b i{display:block;height:100%;border-radius:9px}.mt-b u{position:absolute;top:-4px;bottom:-4px;width:3px;border-radius:2px;background:#0F172A;transform:translateX(-50%)}
    .mt-h{display:flex;gap:6px;align-items:flex-end;overflow-x:auto;padding:6px 0 10px}.mt-h button{font:inherit;flex:1 0 48px;max-width:84px;min-height:44px;border:0;background:transparent;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;color:#475569;cursor:pointer;touch-action:manipulation;font-size:14px;padding:2px 0}.mt-h i{display:block;width:26px;border-radius:7px 7px 3px 3px;background:#99F6E4}.mt-h .on{color:#0F172A}.mt-h .on i{background:#0F766E}.mt-h small{font-size:14px}
  </style>`);

  window.NLX = { mtTask, mtStart, mtShow, mtMonth, mtBuild, done, trung, hq, card, bind, task, start, openBook, due, ready, build, qk, book, lesson, rdOn, rdLv, rdNext, rdPick, rdPickHtml, rdStart, rdQ, rdEnd, look, rdLoad, wOn, wLoad, wStart, wTask, wBuild, wShow, so, loi };
  /* 🔯 Linh Ấn (26/12/2026): vào thẳng một bài ngữ pháp (g), nghe (h), đọc (r) */
  window.nlToi = (k, id) => nlhLoad().then(() => { const x = NLH[{ g: 'gram', h: 'nghe', r: 'doc' }[k]].find(x => x.id === id); if (k === 'g') nlGStart(x); else if (k === 'h') nlHStart(x); else rdStart(x) }).catch(e => console.error(e));
})();
