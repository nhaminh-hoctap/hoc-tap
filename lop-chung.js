/* Phần chung của các môn lớp 1, 2, 3, 5, 7 (16/12/2026, Đợt 3 "gom phần chung").
   Các hàm dưới đây trước đây chép y hệt trong cả năm tệp lop1/2/3/5/7.html; nay để một chỗ.
   Hàm dùng biến riêng của từng lớp (LS, KID2, st, REG, PERIODS…) do tệp lớp khai báo; chỉ gọi sau khi trang lớp đã chạy.
   Sửa hàm ở đây là sửa cho cả năm lớp. Hàm nào cần khác nhau giữa các lớp thì chép về tệp lớp và xoá khỏi đây. */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function uniq(a){const s=new Set();return a.filter(x=>{const k=String(x);if(s.has(k))return false;s.add(k);return true;});}
function Q_choice(o){
  let opts,ans;
  if(o.options){opts=o.options.slice();ans=o.answer;}
  else{const w=uniq(o.wrong.filter(x=>String(x)!==String(o.correct)));opts=shuffle([o.correct,...w.slice(0,(o.max||4)-1)]);ans=opts.findIndex(x=>String(x)===String(o.correct));}
  return {type:'choice',prompt:o.prompt,visual:o.visual||'',passage:o.passage||null,options:opts,answer:ans,correctText:o.correctText,optHtml:!!o.optHtml,layout:o.layout||'grid',explain:o.explain||'',speak:o.speak,key:o.key||o.prompt};
}
function words(n){
  if(n===1000)return 'một nghìn';
  if(n<10)return DIG[n];
  if(n<100){const t=Math.floor(n/10),u=n%10;const s=t===1?'mười':DIG[t]+' mươi';
    if(u===0)return s;if(u===1)return s+(t===1?' một':' mốt');if(u===4)return s+(t===1?' bốn':' tư');if(u===5)return s+' lăm';return s+' '+DIG[u];}
  const h=Math.floor(n/100),r=n%100;const s=DIG[h]+' trăm';
  if(r===0)return s;if(r<10)return s+' linh '+(r===4?'tư':DIG[r]);return s+' '+words(r);
}
function starSVG(on){return `<svg viewBox="0 0 24 24" class="star${on?' on':''}" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.2 1.2-6.5-4.8-4.6 6.6-.9z"/></svg>`;}
function clockSVG(h,m,size,face){
  size=size||220;const c=100;
  let s=`<svg viewBox="0 0 200 200" width="${size}" height="${size}" role="img" aria-label="Đồng hồ"><circle cx="100" cy="100" r="94" fill="${face||'#FFF6D6'}" stroke="currentColor" stroke-width="7"/><circle cx="100" cy="100" r="84" fill="#fff"/>`;
  for(let i=0;i<60;i++){const a=i*6*Math.PI/180,r1=i%5===0?73:78,r2=82;s+=`<line x1="${fx(c+r1*Math.sin(a))}" y1="${fx(c-r1*Math.cos(a))}" x2="${fx(c+r2*Math.sin(a))}" y2="${fx(c-r2*Math.cos(a))}" stroke="currentColor" stroke-width="${i%5===0?3:1.2}"/>`;}
  for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;s+=`<text x="${fx(c+60*Math.sin(a))}" y="${fx(c-60*Math.cos(a)+8)}" text-anchor="middle" font-size="22" font-weight="800">${i}</text>`;}
  const ha=((h%12)+m/60)*30*Math.PI/180,ma=m*6*Math.PI/180;
  s+=`<line x1="100" y1="100" x2="${fx(c+40*Math.sin(ha))}" y2="${fx(c-40*Math.cos(ha))}" stroke="#E63946" stroke-width="10" stroke-linecap="round"/>`;
  s+=`<line x1="100" y1="100" x2="${fx(c+66*Math.sin(ma))}" y2="${fx(c-66*Math.cos(ma))}" stroke="#1C7ED6" stroke-width="6" stroke-linecap="round"/>`;
  return s+`<circle cx="100" cy="100" r="8" fill="currentColor"/></svg>`;
}
function billSVG(v,w){w=w||150;return `<svg viewBox="0 0 160 76" width="${w}" role="img" aria-label="Tờ ${v} đồng"><rect x="2" y="2" width="156" height="72" rx="9" fill="${BILL_COL[v]}" stroke="#2D2A5C" stroke-width="2.5"/><rect x="10" y="10" width="140" height="56" rx="6" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><circle cx="30" cy="38" r="12" fill="#fff" fill-opacity=".28"/><text x="90" y="45" text-anchor="middle" font-size="27" font-weight="800" style="fill:#fff">${v}</text><text x="90" y="62" text-anchor="middle" font-size="13" style="fill:#fff">đồng</text></svg>`;}
function noCarry2(){const ta=rnd(1,8),tb=rnd(1,9-ta),ua=rnd(0,9),ub=rnd(0,9-ua);return [ta*10+ua,tb*10+ub];}
function noBorrow2(){const ta=rnd(2,9),tb=rnd(1,ta-1),ua=rnd(0,9),ub=rnd(0,ua);return [ta*10+ua,tb*10+ub];}
function g_m1_parts(){
  if(Math.random()<0.6){
    if(Math.random()<0.5){const [a,b]=noCarry2(),c=a+b,w=rnd(0,2),num=[a,b,c][w],cor=w<2?'Số hạng':'Tổng';
      return Q_choice({prompt:`Trong phép cộng <b>${a} + ${b} = ${c}</b>, số <b>${num}</b> gọi là gì?`,correct:cor,wrong:shuffle(['Số hạng','Tổng','Hiệu','Số trừ','Số bị trừ']),explain:`Trong phép cộng ${a} + ${b} = ${c}: ${a} và ${b} là các số hạng, ${c} là tổng.`,key:'pa'+a+b+w});}
    const [a,b]=noBorrow2(),c=a-b,w=rnd(0,2),num=[a,b,c][w],cor=['Số bị trừ','Số trừ','Hiệu'][w];
    if((w===0&&(a===b||a===c))||(w===1&&b===c)||(w===2&&c===b))return g_m1_parts();
    return Q_choice({prompt:`Trong phép trừ <b>${a} ${MINUS} ${b} = ${c}</b>, số <b>${num}</b> gọi là gì?`,correct:cor,wrong:['Số bị trừ','Số trừ','Hiệu',pick(['Tổng','Số hạng'])],explain:`Trong phép trừ ${a} ${MINUS} ${b} = ${c}: ${a} là số bị trừ, ${b} là số trừ, ${c} là hiệu.`,key:'ps'+a+b+w});}
  if(Math.random()<0.5){const [a,b]=noCarry2();return Q_number({prompt:`Hai số hạng là <b>${a}</b> và <b>${b}</b>. Tổng là bao nhiêu?`,answer:a+b,explain:`Tổng = số hạng + số hạng: ${a} + ${b} = ${a+b}.`,key:'pt'+a+b});}
  const [a,b]=noBorrow2();return Q_number({prompt:`Số bị trừ là <b>${a}</b>, số trừ là <b>${b}</b>. Hiệu là bao nhiêu?`,answer:a-b,explain:`Hiệu = số bị trừ ${MINUS} số trừ: ${a} ${MINUS} ${b} = ${a-b}.`,key:'ph'+a+b});}
function g_spell(pairs){const p=pick(pairs);
  if(LETTER_SETS[p]){const [list,pr,soft,hard]=LETTER_SETS[p];const it=pick(list);const word=it[0].replace('_',it[1]);
    return Q_choice({prompt:`Điền <b>${pr[0]}</b> hay <b>${pr[1]}</b>?<br><span class="cmp">${it[0].replace('_',BLE)}</span>`,options:pr,answer:pr.indexOf(it[1]),layout:'sym',explain:`Viết đúng là “${word}”. Ghi nhớ: viết ${soft} trước i, e, ê; viết ${hard} trước các chữ cái khác.`,key:'ck'+it[0],speak:`Điền ${pr[0]} hay ${pr[1]}?`});}
  const it=pick(SP[p]);
  return Q_choice({prompt:`Chọn từ viết đúng (<b>${PAIR_LABEL(p)}</b>):<br>${it[0].replace('___',BLE)}`,options:shuffle(it.slice(1)),answer:-1,correctText:it[1],explain:`Câu viết đúng: ${it[0].replace('___','<b>'+it[1]+'</b>')}`,key:'sp'+it[0]});}
function g_ckRule(){const r=pick([['k','c'],['gh','g'],['ngh','ng']]);
  return Q_choice({prompt:`Chữ <b>${r[0]}</b> được viết trước những chữ cái nào?`,correct:'i, e, ê',wrong:['a, o, u','ô, ơ, ư','a, ă, â'],explain:`Viết ${r[0]} trước i, e, ê; viết ${r[1]} trước các chữ cái còn lại.`,key:'rl'+r[0]});}
function readingQ(id,i){const p=STORIES[id],q=p.qs[i];return Q_choice({prompt:q[0],passage:{...p,id},correct:q[1],wrong:q[2],explain:q[3]||`${window.LC_GOI_CON?'Con':'Em'} đọc lại bài “${p.title}” để tìm chi tiết này nhé.`,key:'rq'+id+i});}
function g_readAny(ids){return ()=>{const id=pick(ids);return readingQ(id,rnd(0,STORIES[id].qs.length-1));};}
function finalizeQ(q){if(q.type==='choice'&&q.answer===-1)q.answer=q.options.indexOf(q.correctText);
  return q;}
function buildRound(id,n){const t=REG[id];
  if(t.reading){const qs=[];for(const pid of shuffle(t.reading)){const p=STORIES[pid];for(let i=0;i<p.qs.length;i++)qs.push(readingQ(pid,i));if(qs.length>=n-2)break;}
    if(qs.length>n)qs.length=n;
    if(qs.length<n&&t.fill&&t.fill.length){const keys=new Set(qs.map(q=>q.key));let bag=[],g2=0;while(qs.length<n&&g2++<600){if(!bag.length)bag=shuffle(t.fill);let q;try{q=bag.pop()();}catch(e){continue;}if(!q||keys.has(q.key))continue;keys.add(q.key);qs.push(q);}}
    return qs.map(finalizeQ);}
  const out=[],keys=new Set();let bag=[],guard=0;
  const loc=!!window.LC_LOC_TRUNG,gOf=new WeakMap();   /* gOf: câu nào do hàm sinh nào tạo (để xếp câu cùng dạng xa nhau) */
  if(loc){const tps=new Set(),spare=[];let miss=0,ga=0;   /* 17/12/2026 (mục 18): lấy trước các câu khác mẫu; câu cùng mẫu để dành, chỉ dùng khi thiếu */
    while(out.length<n&&ga++<800&&miss<20+3*t.gens.length){if(!bag.length)bag=shuffle(t.gens);const g=bag.pop();let q;try{q=g();}catch(e){console.error(e);continue;}
      if(!q||keys.has(q.key)){miss++;continue;}const tp=qTpl(q);gOf.set(q,g);if(tps.has(tp)){miss++;if(spare.length<n&&!spare.some(x=>x.key===q.key))spare.push(q);continue;}
      miss=0;keys.add(q.key);tps.add(tp);out.push(finalizeQ(q));}
    for(const q of spare){if(out.length>=n)break;if(keys.has(q.key))continue;keys.add(q.key);out.push(finalizeQ(q));}}
  while(out.length<n&&guard++<800){if(!bag.length)bag=shuffle(t.gens);const g=bag.pop();let q;try{q=g();}catch(e){console.error(e);continue;}if(!q||keys.has(q.key))continue;keys.add(q.key);if(loc)gOf.set(q,g);out.push(finalizeQ(q));}
  if(out.length&&out.length<n){const rep={};guard=0;   /* 16/12/2026: bài ít câu khác nhau thì cho lặp lại (mỗi câu thêm tối đa 1 lần, không liền nhau) để lượt đủ số câu đã chọn, bài vẫn được tính "làm tốt" */
    while(out.length<n&&guard++<800){if(!bag.length)bag=shuffle(t.gens);const g=bag.pop();let q;try{q=g();}catch(e){continue;}if(!q||rep[q.key]||out[out.length-1].key===q.key)continue;rep[q.key]=1;if(loc)gOf.set(q,g);out.push(finalizeQ(q));}}
  return loc?spreadQs(out,out.map(q=>gOf.get(q))):out;}
/* ===== 17/12/2026 (mục 18, bố mẹ duyệt): tránh lặp trong một lượt — chỉ bật ở lớp 2, 3, 5, 7 (trang lớp đặt window.LC_LOC_TRUNG); lớp 1 giữ như cũ =====
   Chỉ lọc lúc chọn câu, không đụng mảng câu hỏi hay mã câu. "Cùng mẫu" = lời câu giống nhau khi bỏ số, dấu câu.
   Bài ít mẫu câu thì vẫn đủ số câu như cũ, nhưng câu lặp lại, câu cùng mẫu, câu cùng một dạng (cùng hàm sinh) được đặt xa nhau. */
function qTpl(q){return String(q.prompt||'').replace(/<[^>]*>/g,' ').replace(/&[a-z]+;|&#\d+;/gi,' ').toLowerCase().replace(/[0-9]+/g,' ').replace(/[^a-z\u00c0-\u024f\u0300-\u036f\u1e00-\u1eff ]+/g,' ').replace(/\s+/g,' ').trim();}
function spreadQs(qs,gs){const n=qs.length;if(n<3)return qs;const tp=qs.map(qTpl),W=[];let any=false;
  for(let i=0;i<n;i++){W[i]=[];for(let j=0;j<n;j++){W[i][j]=i===j?0:qs[i].key===qs[j].key?3:tp[i]===tp[j]?2:gs&&gs[i]&&gs[i]===gs[j]?1:0;if(W[i][j])any=true;}}
  if(!any)return qs;
  const cost=p=>{let c=0;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(W[p[a]][p[b]])c+=W[p[a]][p[b]]/(b-a);return c;};
  let best=qs.map((_,i)=>i),bc=cost(best);
  for(let r=0,R=n>20?6:n>12?12:40;r<R;r++){const p=shuffle(best);let c=cost(p),imp=true,pass=0;   /* thử nhiều cách xếp, đổi chỗ từng cặp cho câu giống nhau cách xa nhau nhất */
    while(imp&&pass++<4){imp=false;for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){[p[a],p[b]]=[p[b],p[a]];const c2=cost(p);if(c2<c-1e-9){c=c2;imp=true;}else[p[a],p[b]]=[p[b],p[a]];}}
    if(c<bc-1e-9){bc=c;best=p.slice();}}
  return best.map(i=>qs[i]);}
function mascot(mood){
  const eyes=mood==='happy'?`<path d="M42 50q6-7 12 0M66 50q6-7 12 0" fill="none" stroke="${K}" stroke-width="4" stroke-linecap="round"/>`:mood==='think'?`<circle cx="48" cy="51" r="6.5" fill="${K}"/><circle cx="72" cy="51" r="6.5" fill="${K}"/><circle cx="50" cy="48.5" r="2.3" fill="#fff"/><circle cx="74" cy="48.5" r="2.3" fill="#fff"/><path d="M41 41q5-5 11-4M79 41q-5-5-11-4" stroke="${K}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="48" cy="50" r="7" fill="${K}"/><circle cx="72" cy="50" r="7" fill="${K}"/><circle cx="50" cy="47" r="2.5" fill="#fff"/><circle cx="74" cy="47" r="2.5" fill="#fff"/>`;
  const beak=mood==='happy'?`<path d="M52 62h16l-8 12z" fill="#FF922B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`:`<path d="M53 62h14l-7 9z" fill="#FF922B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 120 120" class="mascot" aria-hidden="true"><path d="M54 18q4-14 10-2q4-10 8 2" fill="#FFD43B" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="60" cy="68" rx="44" ry="42" fill="#FFD43B" stroke="${K}" stroke-width="4"/><path d="M18 74q-12-6-8 10q6 6 14 2" fill="#FCC419" stroke="${K}" stroke-width="3"/><path d="M102 74q12-6 8 10q-6 6-14 2" fill="#FCC419" stroke="${K}" stroke-width="3"/>${eyes}<circle cx="36" cy="64" r="6" fill="#FF8FAB" opacity=".7"/><circle cx="84" cy="64" r="6" fill="#FF8FAB" opacity=".7"/>${beak}<path d="M48 108v8M72 108v8" stroke="#FF922B" stroke-width="5" stroke-linecap="round"/></svg>`;
}
function normalize(p){const d=DEF();p=p&&typeof p==='object'?p:{};const st={...d.settings,...(p.settings||{})};if((p.v||1)<3&&st.n===10)st.n=20;return {...d,...p,v:3,settings:normSettings(st),topics:p.topics&&typeof p.topics==='object'?p.topics:{},history:Array.isArray(p.history)?p.history:[]};}
function lsGet(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function devLabel(){const u=navigator.userAgent||'';if(/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))return 'iPad';if(/iPhone/.test(u))return 'iPhone';if(/Android/.test(u))return /Mobile/.test(u)?'Điện thoại Android':'Máy tính bảng Android';if(/Macintosh/.test(u))return 'Máy Mac';if(/Windows/.test(u))return 'Máy tính Windows';return 'Máy khác';}
function applyRounds(b,rs){b=b||{topics:{},totalStars:0,rounds:0,history:[]};b.topics=b.topics||{};b.history=b.history||[];
  for(const r of rs){const [ts,,id,c,n,s]=r;const st=b.topics[id]||{plays:0,best:0,correct:0,total:0,last:0,bp:-1,bp15:-1};const o3=st.best>=3?1:-1,p0=st.bp??o3,p1=st.bp15??o3,rr=n?c/n:0;
    b.topics[id]={plays:st.plays+1,best:Math.max(st.best||0,s),correct:(st.correct||0)+c,total:(st.total||0)+n,last:Math.max(st.last||0,ts),bp:n>=10?Math.max(p0,rr):p0,bp15:n>=15?Math.max(p1,rr):p1};
    b.totalStars=(b.totalStars||0)+s;b.rounds=(b.rounds||0)+1;b.history.push({t:ts,id,c,n,s});}
  b.history=b.history.sort((x,y)=>y.t-x.t).slice(0,40);return b;}
function mergeDoc(R,L,dv){R=R&&typeof R==='object'?R:{};L=L||emptyL();
  const resetAt=Math.max(+R.resetAt||0,+L.resetAt||0);
  let base=R.base&&(+R.base.at||0)>resetAt?R.base:null,folded=+R.foldedUpTo||0;
  const seen=new Set(),rounds=[];
  for(const r of [...(Array.isArray(R.rounds)?R.rounds:[]),...(L.rounds||[])]){if(!Array.isArray(r)||r.length<6)continue;const k=r[0]+'|'+r[1];if(seen.has(k))continue;seen.add(k);if(r[0]<=resetAt||r[0]<=folded)continue;rounds.push(r);}
  rounds.sort((a,b)=>a[0]-b[0]);
  const rp=R.pref||{},lp=L.pref||{};const pref={name:rp.name||'',nameAt:+rp.nameAt||0,settings:rp.settings||null,setAt:+rp.setAt||0};
  if((+lp.nameAt||0)>pref.nameAt){pref.name=lp.name||'';pref.nameAt=+lp.nameAt;}
  if((+lp.setAt||0)>pref.setAt){pref.settings=lp.settings;pref.setAt=+lp.setAt;}
  let devs={...(R.devs||{})};if(dv){const o=devs[dv.id];devs[dv.id]={label:dv.label,first:(o&&o.first)||dv.seen,seen:dv.seen};}
  const dk=Object.keys(devs);if(dk.length>12)devs=Object.fromEntries(dk.sort((a,b)=>(devs[b].seen||0)-(devs[a].seen||0)).slice(0,12).map(k=>[k,devs[k]]));
  /* 25/12/2026: xu, cúp ngày cũ tính lại từ các lượt này nên giữ thật dài */if(rounds.length>4500){const old=rounds.splice(0,rounds.length-4200);base=applyRounds(clone(base),old);folded=old[old.length-1][0];base.at=Math.max(+base.at||0,folded);}
  let tf=+R.testsFoldedUpTo||0;const tseen=new Set(),tests=[];
  for(const r of [...(Array.isArray(R.tests)?R.tests:[]),...(L.tests||[])]){if(!Array.isArray(r)||r.length<6)continue;const k=r[0]+'|'+r[1];if(tseen.has(k))continue;tseen.add(k);if(r[0]<=resetAt||r[0]<=tf)continue;tests.push(r);}
  tests.sort((a,b)=>a[0]-b[0]);
  if(tests.length>1500){const old=tests.splice(0,tests.length-1400);base=base?clone(base):{topics:{},totalStars:0,rounds:0,history:[]};base.testStars=(+base.testStars||0)+old.reduce((a,r)=>a+(+r[5]||0),0);tf=old[old.length-1][0];base.at=Math.max(+base.at||0,tf);}
  let df=+R.drillsFoldedUpTo||0;const dseen=new Set(),drills=[];
  for(const r of [...(Array.isArray(R.drills)?R.drills:[]),...(L.drills||[])]){if(!Array.isArray(r)||r.length<10)continue;const k=r[0]+'|'+r[1];if(dseen.has(k))continue;dseen.add(k);if(r[0]<=resetAt||r[0]<=df)continue;drills.push(r);}
  drills.sort((a,b)=>a[0]-b[0]);
  if(drills.length>120){const old=drills.splice(0,drills.length-80);base=base?clone(base):{topics:{},totalStars:0,rounds:0,history:[]};const ag=applyDrills(base,old);base.facts=ag.facts;base.dbest=ag.best;base.drillStars=ag.stars;base.fmiss=ag.miss;df=old[old.length-1][0];base.at=Math.max(+base.at||0,df);}
  return {v:4,base,rounds,foldedUpTo:folded,tests,testsFoldedUpTo:tf,drills,drillsFoldedUpTo:df,pref,resetAt,devs};}
function applyDrills(base,list){const facts=clone((base&&base.facts)||{}),best=clone((base&&base.dbest)||{}),miss=clone((base&&base.fmiss)||{});let stars=+(base&&base.drillStars)||0;
  for(const r of list){const [,,kind,cfg,mode,c,n,ms,sm,fs,st]=r;stars+=+st||0;const k=`${kind}|${cfg}|${mode}`;
    if(mode==='c60')best[k]=Math.max(best[k]||0,+c||0);else if(mode==='q20'&&+c>=Math.ceil((+n||20)*0.9))best[k]=best[k]?Math.min(best[k],+ms):+ms;
    best['streak|'+kind]=Math.max(best['streak|'+kind]||0,+sm||0);
    if(fs)String(fs).split(';').forEach(e=>{const m=/^(.+)=(\d+)\.(\d+)([+-])$/.exec(e);if(!m)return;const key=m[1],rr=+m[2],w=+m[3];let lv=facts[key]??0;if(w>0){lv=Math.max(0,lv-2*w);miss[key]=(miss[key]||0)+w;}if(m[4]==='+')lv=Math.min(5,lv+Math.min(rr,2));facts[key]=lv;});}
  return {facts,best,stars,miss};}
function viewDoc(){let D=S.D;if(!D&&S.legacy){const g=S.legacy;D={base:g.rounds>0?{...legacyBase(g),at:+g.updatedAt||1}:null,pref:{name:g.name||'',nameAt:1,settings:g.settings,setAt:1}};}return mergeDoc(D,S.L,null);}
function derive(){const M=viewDoc();const b=applyRounds(clone(M.base),M.rounds);const p=DEF();p.name=M.pref.name||'';p.settings=normSettings(M.pref.settings);p.topics=b.topics;p.rounds=b.rounds;p.history=b.history;
  p.tests=M.tests.slice().reverse().map(r=>({t:r[0],subj:r[2],n:+r[3]||0,c:+r[4]||0,s:+r[5]||0,sec:+r[6]||0,label:r[7]||'',score:Math.round((+r[4]||0)/Math.max(1,+r[3]||0)*10)}));
  const ag=applyDrills(b,M.drills);p.facts=ag.facts;p.dbest=ag.best;p.fmiss=ag.miss;
  p.drills=M.drills.slice().reverse().map(r=>({t:r[0],kind:r[2],cfg:r[3],mode:r[4],c:+r[5]||0,n:+r[6]||0,ms:+r[7]||0,sm:+r[8]||0,s:+r[10]||0}));
  p.totalStars=(b.totalStars||0)+(+b.testStars||0)+p.tests.reduce((a,t)=>a+t.s,0)+ag.stars;
  /* số câu đã làm theo ngày (cho Góc phụ huynh) */
  const dk=t=>{const d=new Date(+t);return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate());};p.days={};
  const addD=(t,q,c)=>{if(!t)return;const k=dk(t);const o=p.days[k]||(p.days[k]={q:0,c:0});o.q+=+q||0;o.c+=+c||0;};
  (M.rounds||[]).forEach(r=>addD(r[0],r[4],r[3]));(M.tests||[]).forEach(r=>addD(r[0],r[3],r[4]));(M.drills||[]).forEach(r=>addD(r[0],r[6]||r[5],r[5]));
  return p;}
function saveS(){lsSet(LS2,S);}
/* 31/12/2026: một máy mở hai thẻ (ứng dụng ngoài màn hình chính và Chrome dùng chung bộ nhớ): lượt thẻ kia làm mà chưa gửi thì nhận vào đây, lần lưu sau không đè mất; lượt đã có trên kho (S.D) thì bỏ qua, không thì hai thẻ gửi qua gửi lại mãi */
window.addEventListener('storage',e=>{if(e.key!==LS2||!e.newValue)return;let L=null;try{L=JSON.parse(e.newValue).L}catch(x){}if(!L)return;let n=0;
  ['rounds','tests','drills'].forEach(k=>{const D=S.D||{},h=new Set(S.L[k].concat(D[k]||[]).map(r=>r[0]+'|'+r[1]));(L[k]||[]).forEach(r=>{if(!h.has(r[0]+'|'+r[1])&&r[0]>(+D.resetAt||0)){S.L[k].push(r);n++}})});if(n){P=derive();scheduleFlush(1200)}});
function commit(){P=derive();saveS();renderSyncChip();scheduleFlush(250);}
function lcKn(){try{return window.MUC&&MUC.on()&&MUC.knTom?MUC.knTom():''}catch(e){return ''}}   /* 30/12/2026: điểm từng kỹ năng Tiếng Việt của lượt (muc.js knTom) */
function addRound(id,c,n,s,lv){const r=[uts(),S.dev,id,c,n,lv==='v'?0:s];if(lv!=null){r.push(lv);const k=lcKn();if(k)r.push(k);}S.L.rounds.push(r);commit();}   /* 21/12/2026: lv = mức của lượt (muc.js: 1, 2, 3, 'k' kiểm tra bài, 'd' đề chặng) */
function addTest(subj,n,c,s,sec,label){const r=[uts(),S.dev,subj,n,c,s,sec,label],k=subj==='tv'?lcKn():'';if(k)r.push(k);S.L.tests.push(r);commit();}
function addDrill(r){S.L.drills.push([uts(),S.dev,...r]);commit();}
function setName(nm){S.L.pref.name=nm;S.L.pref.nameAt=Date.now();commit();}
function setSetting(k,v){S.L.pref.settings=normSettings({...P.settings,[k]:v});S.L.pref.setAt=Date.now();commit();}
function resetAll(){S.L.resetAt=Date.now();S.L.rounds=[];S.L.tests=[];S.L.drills=[];commit();}
function setSync(st){sync.state=st;renderSyncChip();}
function scheduleFlush(ms){if(!sync.ref)return;clearTimeout(sync.timer);sync.timer=setTimeout(flush,ms);}
async function migrateBase(){const cand=[];try{const s=await sync.legacyRef.get();if(s.exists)cand.push(normalize(clone(decDoc(s.data()))));}catch(e){}
  if(S.legacy)cand.push(S.legacy);const p=cand.filter(x=>x.rounds>0||x.name).sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0))[0];
  if(!p)return null;return {v:4,base:p.rounds>0?{...legacyBase(p),at:+p.updatedAt||1}:null,rounds:[],foldedUpTo:0,pref:{name:p.name||'',nameAt:1,settings:normSettings(p.settings),setAt:1},resetAt:0,devs:{}};}
async function flush(){if(!sync.ref||sync.busy||!hasPending())return;
  sync.busy=true;setSync('syncing');const sent=clone(S.L),reg=sync.needReg;let retry=0,leased=false;
  try{
    try{const a=await sync.ref.acquire({holder:S.dev,ttlMs:6000});if(a&&a.acquired!==false)leased=true;if(a&&a.acquired===false){retry=a.expiresAt?Math.max(400,Date.parse(a.expiresAt)-Date.now()):1500;}}
    catch(e){if(e&&(e.code==='unavailable'||e.code==='resource_exhausted'||e.code==='revoked'))throw e;}
    if(!retry){
      /* 31/12/2026: đọc, gộp, ghi trong một lần chốt (gop.js): hai máy gửi cùng lúc không đè nhau; mất mạng thì chưa gửi, chờ đọc được bản trên mạng (sửa 0064) */
      const N=await GOP.tx(null,async t=>{const snap=await t.get(sync.ref);let R=snap.exists?clone(decDoc(snap.data())):null;if(!R||R.v!==4)R=await migrateBase();
        const N=mergeDoc(R,sent,(LS_OK||sent.rounds.length||sent.tests.length||(sent.drills||[]).length)?{id:S.dev,label:devLabel(),seen:Date.now()}:null);
        t.set(sync.ref,encDoc(N));return N});
      if(leased)sync.ref.acquire({holder:S.dev,ttlMs:1000}).catch(()=>{});
      const ids=new Set(sent.rounds.map(r=>r[0]+'|'+r[1]));S.L.rounds=S.L.rounds.filter(r=>!ids.has(r[0]+'|'+r[1]));
      const tids=new Set((sent.tests||[]).map(r=>r[0]+'|'+r[1]));S.L.tests=S.L.tests.filter(r=>!tids.has(r[0]+'|'+r[1]));
      const dids=new Set((sent.drills||[]).map(r=>r[0]+'|'+r[1]));S.L.drills=S.L.drills.filter(r=>!dids.has(r[0]+'|'+r[1]));
      if(S.L.pref.nameAt&&S.L.pref.nameAt<=(+sent.pref.nameAt||0)){delete S.L.pref.name;delete S.L.pref.nameAt;}
      if(S.L.pref.setAt&&S.L.pref.setAt<=(+sent.pref.setAt||0)){delete S.L.pref.settings;delete S.L.pref.setAt;}
      if(S.L.resetAt&&S.L.resetAt<=(+sent.resetAt||0))S.L.resetAt=0;
      if(reg)sync.needReg=false;
      S.D=N;S.legacy=null;sync.fails=0;sync.last=Date.now();saveS();
      const before=sig();P=derive();sync.busy=false;setSync('ok');if(sig()!==before)softRender();}
  }catch(e){sync.fails++;sync.busy=false;const c=e&&e.code;
    setSync(c==='revoked'?'local':c==='quota_exceeded'?'full':(navigator.onLine===false||c==='unavailable'||c==='resource_exhausted'||!c)?'offline':'error');
    if(c!=='revoked'&&c!=='quota_exceeded'&&c!=='invalid_argument')scheduleFlush(Math.min(60000,2500*2**Math.min(sync.fails,5))+Math.random()*1000);return;}
  sync.busy=false;
  if(retry){scheduleFlush(retry+Math.random()*700);return;}
  if(hasPending())scheduleFlush(300);}
function applySnap(snap,live){const cached=!!(snap.metadata&&snap.metadata.fromCache);
  if(!cached)clearTimeout(sync.loadTimer);
  if(snap.exists){const d=decDoc(snap.data());if(d&&d.v===4){S.D=clone(d);S.legacy=null;}}else if(cached)return;
  const first=!sync.got&&!cached;if(first){sync.got=true;sync.last=Date.now();const me=S.D&&S.D.devs&&S.D.devs[S.dev];
    if(LS_OK&&(!me||me.label!==devLabel()||Date.now()-(me.seen||0)>12*3600e3))sync.needReg=true;
    if(!S.D&&S.legacy)sync.needReg=true;}
  else if(!cached)sync.last=Date.now();
  saveS();const before=sig();P=derive();
  if(!sync.busy&&!cached&&sync.state!=='ok')setSync(hasPending()?'syncing':'ok');else renderSyncChip();
  if(sig()!==before)softRender();
  if(hasPending())scheduleFlush(first?400:1200);}
function softRender(){if(['home','toan','chapter','tv','parent','tsetup','tresult','speed','mul','mtable'].includes(view.name)&&!modal){const a=document.activeElement;if(a&&a.tagName==='INPUT')return renderSyncChip();const y=window.scrollY,op=dOpen();render();dOpen(op);window.scrollTo({top:y});}else renderSyncChip();}
function syncNow(){if(!sync.ref)return;if(hasPending())return scheduleFlush(0);setSync('syncing');sync.ref.get().then(s=>{applySnap(s);setSync('ok');},e=>setSync(navigator.onLine===false?'offline':'error'));}
function syncChipHTML(){const [k,t]=SYNC_TXT[sync.state]||SYNC_TXT.local;const txt=sync.state==='offline'&&!hasPending()?'Đang ngoại tuyến':t;
  return `<button class="sync-chip sc-${k}" data-act="sync-now" aria-label="Trạng thái đồng bộ: ${txt}. Chạm để đồng bộ ngay">${icon('cloud')}<span>${txt}</span></button>`;}
function renderSyncChip(){document.querySelectorAll('[data-sync-chip]').forEach(el=>{el.innerHTML=syncChipHTML();});const d=document.getElementById('syncDetail');if(d)d.innerHTML=syncDetailHTML();}
function ago(t){if(!t)return '—';const m=Math.round((Date.now()-t)/60000);if(m<1)return 'vừa xong';if(m<60)return m+' phút trước';const h=Math.round(m/60);if(h<24)return h+' giờ trước';const d=new Date(t);return d.toLocaleDateString('vi-VN');}
function syncDetailHTML(){const devs=S.D&&S.D.devs?Object.entries(S.D.devs).sort((a,b)=>(b[1].seen||0)-(a[1].seen||0)):[];
  const n=S.L.rounds.length+S.L.tests.length+S.L.drills.length;
  const status=sync.state==='local'?'Máy này chưa kết nối được với tài khoản Claude nên tiến độ chỉ lưu trên trình duyệt này.'
   :sync.state==='full'?'Kho đồng bộ đã đầy, các lượt mới vẫn được giữ trên máy này.'
   :`Lần đồng bộ gần nhất: ${ago(sync.last)}.${n?` Còn ${n} kết quả chưa gửi lên, app sẽ tự gửi khi có mạng.`:''}`;
  return `<p class="muted" style="margin:0 0 10px">${status}</p>${devs.length?`<div class="devs">${devs.map(([id,d])=>`<div class="dev${id===S.dev?' me':''}">${icon(/iPad|bảng/.test(d.label)?'tablet':/iPhone|thoại/.test(d.label)?'phone':'laptop')}<div><b>${esc(d.label||'Máy khác')}${id===S.dev?' · máy này':''}</b><span>Dùng gần nhất: ${ago(d.seen)}</span></div></div>`).join('')}</div>`:''}`;}
function loadVoices(){try{const vs=window.speechSynthesis?speechSynthesis.getVoices():[];viVoice=vs.find(v=>/^vi(-|_|$)/i.test(v.lang))||null;}catch(e){viVoice=null;}document.body.classList.toggle('has-voice',!!(viVoice||claudeTts||window.GIONG));}
function toSpeech(html){const d=document.createElement('div');d.innerHTML=String(html).replace(/<br\s*\/?>/g,'. ');
  /* phân số đọc "3 phần 4", hỗn số "2 và 1 phần 3" (trước đọc dính thành "34"), như giang.js */
  d.querySelectorAll('.frac').forEach(e=>{const t=e.previousSibling;e.replaceWith((t&&/\d$/.test(t.textContent)?' và ':'')+[...e.children].map(x=>x.textContent.trim()).join(' phần '))});
  d.querySelectorAll('sup').forEach(e=>e.replaceWith(' mũ '+e.textContent.trim()));
  let s=d.textContent||'';
  /* đơn vị viết tắt (giang.js), dấu so sánh, số âm: đọc thành lời */
  s=(window.GI&&GI.dv?GI.dv(s):s).replace(/\s*°C/g,' độ C').replace(/°/g,' độ').replace(/▢/g,' ô trống ')
    .replace(/≤/g,' bé hơn hoặc bằng ').replace(/≥/g,' lớn hơn hoặc bằng ').replace(/</g,' bé hơn ').replace(/>/g,' lớn hơn ').replace(/(^|[\s(|])−(?=[\d(a-z])(?!\s)/g,'$1âm ').replace(/([\d)a-z])\s·\s(?=[\d(âa-z…])/g,'$1 nhân ').replace(/ ?(hoặc|,) =/g,'$1 bằng').replace(/hoặc −/g,'hoặc trừ')
    .replace(/\|([^|]{1,20})\|/g,' giá trị tuyệt đối của $1 ').replace(/−?√/g,x=>(x[1]?' âm':'')+' căn ').replace(/⊥/g,' vuông góc với ').replace(/\s\/\/\s/g,' song song với ').replace(/÷/g,' chia ').replace(/▲/g,' tam giác ').replace(/■/g,' hình vuông ');
  s=s.replace(/(\d)\s*\+\s*(?=\d|\?)/g,'$1 cộng ').replace(/(\d)\s*−\s*(?=\d|\?)/g,'$1 trừ ').replace(/(\d)\s*×\s*(?=\d|\?)/g,'$1 nhân ').replace(/(\d)\s*:\s*(?=\d|\?)/g,'$1 chia ').replace(/=\s*\?/g,' bằng mấy').replace(/\s=\s/g,' bằng ').replace(/\s−\s/g,' trừ ').replace(/\s\+\s/g,' cộng ').replace(/\s×\s/g,' nhân ').replace(/(mấy|\))\s:\s(?=\d|mấy|\()/g,'$1 chia ').replace(/(\d)\s:\s(?=mấy|\()/g,'$1 chia ').replace(/\bkg\b/g,'ki-lô-gam').replace(/\bdm\b/g,'đề-xi-mét').replace(/\bcm\b/g,'xăng-ti-mét').replace(/\bkm\b/g,'ki-lô-mét').replace(/ +(?=[,.:;)])/g,'');
  return s.replace(/\s+/g,' ').trim();}
function speak(text){if(!text)return;
  // giọng đọc chung cho mọi máy (giongdoc.js, bản 0120): đúng giọng tiếng Việt, máy thiếu giọng thì đọc qua mạng
  if(window.GIONG){GIONG.say(text,{lang:'vi',rate:0.9});return;}
  stopSpeak();if(!viVoice)loadVoices();
  if(viVoice){try{const u=new SpeechSynthesisUtterance(text);u.voice=viVoice;u.lang=viVoice.lang;u.rate=0.9;speechSynthesis.speak(u);return;}catch(e){}}
  if(claudeTts)claudeTts.speak(text.slice(0,1900),{language:'vi',rate:0.92}).catch(()=>{});}
function stopSpeak(){if(window.GIONG){GIONG.stop();return;}try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}try{if(claudeTts)claudeTts.stop();}catch(e){}}
function chime(ok){if(!P.settings.sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime;(ok?[659,880,1175]:[330,247]).forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=ok?'triangle':'sine';o.frequency.value=f;const st=t+i*0.1;g.gain.setValueAtTime(0.0001,st);g.gain.exponentialRampToValueAtTime(0.22,st+0.02);g.gain.exponentialRampToValueAtTime(0.0001,st+0.28);o.connect(g).connect(actx.destination);o.start(st);o.stop(st+0.3);});}catch(e){}}
function starsFor(c,n){const r=n?c/n:0;return r>=1?3:r>=0.8?2:r>=0.6?1:0;}
function schoolWeek(){const w=window.BANK&&BANK.tuan?BANK.tuan():Math.floor((Date.now()-SCHOOL_START.getTime())/(7*864e5))+1;return w>=1&&w<=35?w:null;}   /* 22/12/2026: tuần nghỉ (bank.js LICH) thì số tuần đứng yên */
function allToanLessons(){return CHAPTERS.flatMap(c=>c.lessons);}
function allWeeks(){return UNITS.filter(u=>!u.review).flatMap(u=>u.weeks);}
function go(v){view=v;render();window.scrollTo({top:0});}
function dOpen(op){const ds=[...document.querySelectorAll('details')];if(!op)return ds.map(d=>d.open);if(op.length===ds.length)ds.forEach((d,i)=>{if(op[i])d.open=true});}
function renderLearn(){const id=view.t,t=REG[id];if(!t){go({name:'home'});return;}const L=lectureFor(id);if(!L){startTopic(id);return;}
  $app.className='app s-'+t.subj;
  const title=(t.b?`Bài ${t.b}. `:'')+t.title;
  $app.innerHTML=`<div class="pagehead"><button class="icon-btn" data-act="back-learn" aria-label="Quay lại">${UI.back}</button><h1 style="font-size:28px">${esc(title)}</h1></div>
   <div class="g-top"><button class="btn" data-act="read-learn">🔊 Đọc cho con nghe</button><button class="btn primary" data-act="start" data-t="${id}">▶ Bắt đầu luyện tập</button></div>
   <div class="g-wrap">${L.map(x=>`<section class="g-sec">${window.LC_DOC_PHAN?`<div class="g-h"><h2>${x[0]}</h2><button class="g-doc" data-act="read-sec" aria-label="Nghe phần này">${UI.speaker}</button></div>`:`<h2>${x[0]}</h2>`}<div class="g-body">${x[1]}</div></section>`).join('')}</div>
   <div class="actions" style="margin-top:18px"><button class="btn primary" data-act="start" data-t="${id}">▶ Con hiểu rồi, bắt đầu luyện tập</button></div>`;}
function learnBack(){const t=REG[view.t];if(t&&t.subj==='toan'&&t.chapter)return {name:'chapter',c:t.chapter};if(t&&t.subj==='tv')return {name:'tv'};return {name:'home'};}
function bankNote(kind){if(!window.BANK)return '';const R=BANK.RULES[KID2]&&BANK.RULES[KID2][kind];if(!R)return '';
  if(BANK.capLeft(KID2,kind)===0)return 'Hôm nay con đã nhận đủ lượt sao thưởng phần này rồi. Luyện thêm vẫn giỏi lắm!';
  if(R.steps)return `Đúng từ ${R.steps[R.steps.length-1][0]}% để nhận sao thưởng nhé (bài từ ${R.min} câu).`;return '';}
function perStatus(i){const w=schoolWeek(),p=PERIODS[i];let s;if(!w)s=Date.now()<SCHOOL_START.getTime()?'next':'done';else s=w<p.weeks[0]?'next':w>p.weeks[1]?'done':'cur';return {cls:s,txt:s==='cur'?'Đang học':s==='done'?'Đã qua':'Sắp tới'};}
function perItems(s,i){const p=PERIODS[i];
  if(s==='toan')return CHAPTERS.filter(c=>p.toan.includes(c.no)).flatMap(c=>c.lessons.map(l=>l.id));
  return UNITS.filter(u=>p.tv.includes(u.id)).flatMap(u=>u.review?[u.id]:[...u.weeks.map(w=>w.id),'r'+u.id]);}
function goodNP(){return [typeof GOOD_N!=='undefined'?GOOD_N:10,typeof GOOD_P!=='undefined'?GOOD_P:0.9];}
function bestPct(id){const s=stat(id),gn=goodNP()[0];const v=gn>=15?(s.bp15??(s.best>=3?1:-1)):(s.bp??(s.best>=3?1:-1));return v;}
function isGood(id){return bestPct(id)>=goodNP()[1]-1e-9;}
function nextUp(s,k){const ids=PERIODS.flatMap((p,i)=>perItems(s,i));return ids.filter(id=>REG[id]&&!isGood(id)).slice(0,k||3);}
function nextPer(s){const id=nextUp(s,1)[0];if(!id)return null;const i=PERIODS.findIndex((p,j)=>perItems(s,j).includes(id));return i<0?null:i;}
function nextBand(s){const ids=nextUp(s,3);if(!ids.length)return `<section class="nx-band"><div class="nx-h">🎉 Con đã làm tốt tất cả các bài! Ôn lại bài nào cũng được nhé.</div></section>`;
  const lab=id=>{const t=REG[id]||{};if(s==='toan')return (t.b?'Bài '+t.b+'. ':'')+(t.title||'');if(/^r/.test(id))return '📖 Đọc hiểu: '+(t.title||'');return (t.tuan?'Tuần '+t.tuan+'. ':'')+(t.titles?t.titles.join(' · '):t.title||'');};
  const btn=(id,i)=>{const st=stat(id),bp=bestPct(id),act=/^(t|w)\d+$/.test(id)?'learn':'start';const tag=!st.plays?'<span class="nx-tag new">Chưa học</span>':`<span class="nx-tag">Cố thêm chút nữa · ${bp>=0?'đạt '+Math.round(bp*100)+'%':'làm bài từ '+goodNP()[0]+' câu'}</span>`;
    return `<button class="nx-item${i?'':' first'}" data-act="${act}" data-t="${id}"><span class="nx-go">${i?'':'▶'}</span><span class="nx-t">${esc(lab(id))}</span>${tag}</button>`;};
  return `<section class="nx-band"><div class="nx-h">⭐ Học tiếp nhé</div><div class="nx-list">${ids.map(btn).join('')}</div></section>`;}
function perStats(s,i){const ids=perItems(s,i);const got=ids.reduce((a,id)=>a+stat(id).best,0);return {got,max:ids.length*3,done:ids.filter(id=>stat(id).plays>0).length,total:ids.length};}
function lastTestFor(s,label){return P.tests.find(t=>t.subj===s&&t.label===label);}
function perTabs(s,pi){return `<div class="ptabs" role="group" aria-label="Chọn giai đoạn">${PERIODS.map((p,i)=>{const st=perStatus(i);return `<button data-act="per" data-s="${s}" data-p="${i}" aria-pressed="${i===pi}"><b>${p.short}</b><small>Tuần ${p.weeks[0]}–${p.weeks[1]}${st.cls==='cur'?' · đang học':''}</small></button>`;}).join('')}</div>`;}
function perHead(s,pi){const p=PERIODS[pi],st=perStatus(pi),a=perStats(s,pi),pct=a.max?Math.round(a.got/a.max*100):0,lt=lastTestFor(s,p.short);
  const pid=s==='toan'?p.ptoan:p.ptv;
  return `<section class="per-head" style="${cv(PCOL[pi])}"><div class="ph-t"><span class="pc-st st-${st.cls}">${st.txt}</span><h2>${p.short}</h2><p>${p.name} · ${esc(perScope(s,pi))}</p></div>
   <div class="ph-p"><div class="mbar big"><i style="width:${pct}%"></i></div><p><b>${a.got}/${a.max} sao</b> · đã luyện ${a.done}/${a.total} ${s==='toan'?'bài':'mục'}${lt?` · kiểm tra gần nhất: <b class="pt">${lt.score} điểm</b>`:''}</p></div>
   <div class="ph-a"><button class="btn" data-act="start" data-t="${pid}">Ôn tập ${p.short.toLowerCase()}</button><button class="btn primary" data-act="tper" data-s="${s}" data-k="${p.key}">${icon('test',30)}Kiểm tra ${p.short.toLowerCase()}</button></div></section>`;}
function perCards(){const cur=curPerIdx(),rest=PERIODS.map((p,i)=>i).filter(i=>i!==cur);
  return `<div class="pers one">${perCardsOf([cur])}</div><details class="pers-more"><summary>Xem các giai đoạn khác (${rest.length})</summary><div class="pers">${perCardsOf(rest)}</div></details>`;}
function nxLab(s,id){const t=REG[id]||{};if(s==='toan')return (t.b?'Bài '+t.b+'. ':'')+(t.title||'');if(/^r/.test(id))return '📖 Đọc hiểu: '+(t.title||'');return (t.tuan?'Tuần '+t.tuan+'. ':'')+(t.titles?t.titles.join(' · '):t.title||'');}
/* 16/12/2026 bố mẹ chọn A "Bài hôm nay": màn đầu là 2 thẻ to (bài Toán, bài Tiếng Việt/Ngữ văn nên học), bấm "Chọn bài khác" mới vào danh sách bài */
const TC_CSS=`.tc-wrap{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:0 0 20px}
@media (max-width:760px){.tc-wrap{grid-template-columns:1fr;gap:14px}}
.tc-note{grid-column:1/-1;background:#fff;border:2.5px solid var(--ink);border-radius:18px;padding:10px 16px;font-weight:800;font-size:17px;display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.tc-note .ok{color:#1b6b30}
.tc{position:relative;border:3.5px solid var(--ink);border-radius:26px;padding:18px 18px 14px;color:#fff;box-shadow:0 6px 0 var(--ink);display:flex;flex-direction:column;min-width:0}
.tc.toan{background:linear-gradient(135deg,#1F55CC,#2A67DA)}.tc.tv{background:linear-gradient(135deg,#A82656,#CC2F66)}.tc.van{background:linear-gradient(135deg,#5B36CC,#7048E8)}
.tc .tc-ic{position:absolute;right:14px;top:12px;font-size:46px;line-height:1}
.tc .tc-chip{align-self:flex-start;background:rgba(0,0,0,.22);border-radius:12px;padding:3px 11px;font-size:13px;font-weight:800;letter-spacing:.3px}
.tc h3{margin:8px 58px 2px 0;font-size:25px;line-height:1.18;font-weight:800;overflow-wrap:anywhere}
.tc .tc-sub{font-size:15px;font-weight:600}
.tc .tc-st{margin:auto 0 12px;padding-top:8px;display:flex;align-items:center;gap:4px;min-height:30px}
.tc .tc-st svg{width:28px;height:28px}.tc .tc-st small{font-size:14px;font-weight:700;margin-left:6px}
.tc .tc-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:58px;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:18px;font:inherit;font-size:21px;font-weight:800;box-shadow:0 4px 0 var(--ink);cursor:pointer;touch-action:manipulation}
.tc .tc-go:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ink)}
.tc .tc-other{margin-top:10px;align-self:center;background:none;border:0;color:#fff;font:inherit;font-size:16px;font-weight:800;text-decoration:underline;padding:8px 14px;min-height:44px;cursor:pointer;touch-action:manipulation}
.tc.done{filter:saturate(.85)}
.tc-wrap.nu .tc,.tc-wrap.nu .tc .tc-other{color:#5A0F35}.tc-wrap.nu .tc .tc-chip{background:rgba(255,255,255,.55)}.tc-wrap.nu .tc{border-color:#BE185D;box-shadow:0 6px 0 #BE185D;overflow:hidden}.tc-wrap.nu .tc.toan{background:linear-gradient(135deg,#A78BFA,#C4B5FD)}.tc-wrap.nu .tc.tv{background:linear-gradient(135deg,#F472B6,#FBA4CF)}.tc-wrap.nu .tc.van{background:linear-gradient(135deg,#FB7185,#FDA4AF)}
.tc-wrap.nu .tc::after{content:"🌸";position:absolute;right:-8px;bottom:-10px;font-size:70px;opacity:.3;transform:rotate(18deg);pointer-events:none}.tc-wrap.nu .tc>*{position:relative;z-index:1}.tc-wrap.nu .tc .tc-ic{position:absolute}
.tc-wrap.nu .tc .tc-go{color:#9D174D;border-color:#BE185D;box-shadow:0 4px 0 #BE185D;background:linear-gradient(180deg,#fff,#FFE4F1)}.tc-wrap.nu .tc-note{border-color:#F9A8D4;border-style:dashed;background:linear-gradient(135deg,#FFF1F7,#F5EDFF)}`;
function tcToday(){const d=new Date();return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();}
function tcDone(s){let rs=[];try{rs=viewDoc().rounds||[];}catch(e){rs=[];}const td=tcToday(),gn=Math.min(10,goodNP()[0]);
  return rs.some(r=>{const d=new Date(r[0]),t=REG[r[2]];return t&&t.subj===s&&(d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate())===td&&r[4]>=gn&&r[3]>=r[4]*0.8;});}
/* 16/12/2026 anh chốt: mỗi môn đề xuất bài đúng tuần đang học trên lớp (nếu con chưa làm tốt); làm tốt rồi thì đề xuất dần các bài từ đầu năm chưa làm tốt.
   Tiếng Việt theo số tuần của bài; Toán chưa có tuần nên chia đều các bài của mỗi giai đoạn (giữa kì, cuối kì) theo số tuần của giai đoạn đó */
function weekIds(s){const wk=schoolWeek();if(!wk||typeof PERIODS==='undefined')return [];const i=PERIODS.findIndex(p=>wk>=p.weeks[0]&&wk<=p.weeks[1]);if(i<0)return [];
  const ids=perItems(s,i).filter(id=>REG[id]);if(s!=='toan'){const W=[];(typeof UNITS!=='undefined'?UNITS:[]).forEach(u=>{if(u.review&&u.tuan===wk)W.push(u.id);(u.weeks||[]).forEach(w=>{if(w.tuan===wk)W.push(w.id);});});
    if(!W.length){let best=0;(typeof UNITS!=='undefined'?UNITS:[]).forEach(u=>(u.weeks||[]).forEach(w=>{if(w.tuan<=wk&&w.tuan>best)best=w.tuan;}));if(best)UNITS.forEach(u=>(u.weeks||[]).forEach(w=>{if(w.tuan===best)W.push(w.id);}));}   /* lớp 7: một bài học nhiều tuần, lấy bài bắt đầu gần nhất */
    return W.filter(id=>REG[id]);}
  const p=PERIODS[i],W=p.weeks[1]-p.weeks[0]+1,n=ids.length,a=Math.floor((wk-p.weeks[0])/W*n),b=Math.max(a+1,Math.floor((wk-p.weeks[0]+1)/W*n));return ids.slice(a,b);}
/* 16/12/2026 tối anh chốt: lượt từ 10 câu đúng từ 80% là qua bài. Đề xuất: bài tuần này nếu chưa qua → bài từ đầu năm đến tuần này chưa qua → (đã qua hết) bài từ đầu năm chưa đạt 90% → bài sau tuần này chưa qua.
   Bài đề xuất giữ nguyên trong ngày (qua bài thì hôm sau mới đổi). */
function p80(id){return bestPct(id)>=0.8-1e-9;}
function p90(id){return bestPct(id)>=0.9-1e-9;}
function tcPinK(s){return 'tc_pin_'+((window.PORTAL&&PORTAL.kid)||'')+'_'+(typeof KID2!=='undefined'?KID2:'')+'_'+s;}
function suggestCalc(s){const all=PERIODS.flatMap((p,i)=>perItems(s,i)).filter(id=>REG[id]),W=weekIds(s),last=W.length?Math.max(...W.map(id=>all.indexOf(id))):all.length-1,up=all.slice(0,last+1);
  return W.find(id=>!p80(id))||up.find(id=>!p80(id))||up.find(id=>!p90(id))||all.slice(last+1).find(id=>!p80(id))||nextUp(s,1)[0];}
function suggestId(s){const td=tcToday();let o=null;try{o=JSON.parse(localStorage.getItem(tcPinK(s))||'null');}catch(e){}
  if(o&&o.d===td&&REG[o.id])return o.id;const id=suggestCalc(s);try{if(id)localStorage.setItem(tcPinK(s),JSON.stringify({d:td,id}));}catch(e){}return id;}
function sugWhy(s,id){return weekIds(s).includes(id)?'Bài tuần này trên lớp':p80(id)?'Làm lại cho điểm cao hơn':'Ôn bài cũ chưa đạt 80%';}
/* 16/12/2026: lưu bài gợi ý hôm nay trên máy để trang của bé (khối Toán, Tiếng Việt) ghi đúng tên bài */
function tcSug(s){const id=suggestId(s);if(!id)return null;const t=REG[id]||{};if(s==='toan')return {t:(t.b?'Bài '+t.b+' · ':'')+(t.title||''),s:sugWhy(s,id)};
  return {t:/^r/.test(id)?'Đọc hiểu: '+(t.title||''):(t.tuan?'Tuần '+t.tuan+' · ':'')+(t.titles?t.titles.join(' · '):(t.title||'')),s:sugWhy(s,id)};}
function tcSave(hasTV){try{const k=window.PORTAL&&PORTAL.kid;if(k)localStorage.setItem('tc_sug_'+k,JSON.stringify({toan:tcSug('toan'),tv:hasTV?tcSug('tv'):null}));}catch(e){}}
function todayCards(tvName){if(!document.getElementById('tc-css')){const st=document.createElement('style');st.id='tc-css';st.textContent=TC_CSS;document.head.appendChild(st);}
  tvName=tvName||'Tiếng Việt';const hasTV=(typeof HAS_TV==='undefined'||HAS_TV);const N=(P.settings&&P.settings.n)||10;
  const card=(s,cls,ic,name)=>{const done=tcDone(s),id=suggestId(s),wkNow=weekIds(s).includes(id);
    if(!id)return `<section class="tc ${cls}"><span class="tc-ic">🎉</span><span class="tc-chip">${name.toUpperCase()}</span><h3>Con đã làm tốt tất cả các bài!</h3><div class="tc-sub">Ôn lại bài nào cũng được nhé.</div><div class="tc-st"></div><button class="tc-go" data-act="${s}">📚 Chọn bài để ôn</button></section>`;
    const t=REG[id]||{},st=stat(id),bp=bestPct(id);let title,sub;
    if(s==='toan'){title=t.title||'';const ch=typeof CHAPTERS!=='undefined'&&t.chapter?CHAPTERS.find(c=>c.no===t.chapter):null;sub=(t.b?'Bài '+t.b:'')+(ch?(/^Chương/.test(ch.title)?' · '+ch.title:' · Chủ đề '+ch.no+': '+ch.title):'');}
    else if(/^r/.test(id)){title='Đọc hiểu: '+(t.title||'');sub='Đọc bài rồi trả lời câu hỏi';}
    else{title=t.titles?t.titles.join(' · '):(t.title||'');sub=t.tuan?'Tuần '+t.tuan:'';}
    const fresh=!st.plays,lect=fresh&&/^(t|w)\d+$/.test(id)&&typeof lectureFor==='function'&&lectureFor(id);
    const stars=`${starRow(st.best||0)}<small>${sugWhy(s,id)} · ${fresh?'Bài mới':bp>=0?'Lần trước đúng '+Math.round(bp*100)+'%':'Cố thêm chút nữa'}</small>`;
    return `<section class="tc ${cls}${done?' done':''}"><span class="tc-ic">${done?'✅':ic}</span><span class="tc-chip">${name.toUpperCase()} · ${done?'XONG HÔM NAY':'BÀI HÔM NAY'}</span><h3>${esc(title)}</h3><div class="tc-sub">${esc(sub)}</div><div class="tc-st" aria-label="Bài này được ${st.best||0} sao">${stars}</div>`+
      `<button class="tc-go" data-act="${lect?'learn':'start'}" data-t="${id}">${done?'▶ Học thêm bài này':lect?'▶ Học bài mới':'▶ Bắt đầu · '+N+' câu'}</button><button class="tc-other" data-act="${s}">Chọn bài khác ›</button></section>`;};
  const dT=tcDone('toan'),dV=hasTV&&tcDone('tv');
  const note=`<div class="tc-note">${dT&&(dV||!hasTV)?'🎉 Con đã học xong bài hôm nay. Giỏi quá!':'⭐ Hôm nay con học 1 bài Toán'+(hasTV?' và 1 bài '+tvName:'')+(window.BANK?' · xong được +10 🪙':'')}<span class="${dT?'ok':''}">${dT?'✅':'⬜'} Toán</span>${hasTV?`<span class="${dV?'ok':''}">${dV?'✅':'⬜'} ${tvName}</span>`:''}</div>`;
  tcSave(hasTV);
  const nu=!!(window.BANK&&BANK.girl&&typeof KID2!=='undefined'&&BANK.girl(KID2));   /* 🌸 bé gái: tông hồng pastel (16/12/2026 anh chọn A) */
  return `<div class="tc-wrap${nu?' nu':''}" aria-label="Bài hôm nay">${note}${card('toan','toan','🧮','Toán')}${hasTV?card('tv',tvName==='Ngữ văn'?'van':'tv','📖',tvName):''}</div>`;}
/* 📌 17/12/2026 (mục 22): con chạm "Bố mẹ giao: ôn bài …" ở trang chính → mở thẳng lượt luyện bài đó (trang chính ghi portal_want vào sessionStorage) */
function lcGiao(){try{const w=JSON.parse(sessionStorage.getItem('portal_want')||'null');const Q=window.PORTAL;if(!w||!Q||w.kid!==Q.kid||w.app!==Q.app||Date.now()-w.t>120000)return;
  sessionStorage.removeItem('portal_want');if(typeof REG!=='undefined'&&REG[w.lid])setTimeout(()=>startTopic(w.lid),60)}catch(e){}}
/* câu sắp xếp có hàm nối chữ (finish): lưu chữ nối, dựng lại hàm */
const ddQs=(L,f)=>L.map(q=>q&&q.finish?Object.assign({},q,{finish:f(q.finish)}):q),
  ddFin=s=>{const m=s.split(/[\u0001\u0002]/);return m[1]===' '&&m[2]==='.'&&typeof toSentence==='function'?toSentence:a=>m[0]+a.join(m[1])+m[2]};
/* 💾 22/12/2026: trang tải lại giữa bài thì làm tiếp (index.html giuBai). topic có hàm sinh câu nên lưu mã bài, dựng lại từ REG */
if(window.PORTAL&&PORTAL.giuBai)PORTAL.giuBai(()=>{if(view.name!=='quiz'||!round||round.summary)return null;const r=Object.assign({},round,{topic:null,qs:ddQs(round.qs,f=>f(['\u0001','\u0002']))});if(r.test)r.state=null;return {r,s:round.topic.subj,ti:round.topic.title}},
  (o,ms)=>{const r=o.r,T=r.test;r.qs=ddQs(r.qs,ddFin);r.topic=Object.assign({},REG[r.id],{subj:o.s,title:o.ti});if(T){r.state=T.states[r.i];T.t0+=ms;if(T.limit){T.deadline+=ms;clearInterval(tTimer);tTimer=setInterval(tickTest,1000)}}
    round=r;modal=null;go({name:'quiz'})},
  o=>{const r=o.r,T=r.test;return T&&T.done?null:{ten:o.ti||'Bài làm dở',i:T?T.states.filter((x,i)=>x&&isAnswered(r.qs[i],x)).length:r.results.filter(Boolean).length,n:r.qs.length}});
const lcXong=()=>{if(window.PORTAL&&PORTAL.giuXong)PORTAL.giuXong()};
function startTopic(id){const qs=buildRound(id,P.settings.n||10);if(!qs.length)return;
  round={id,topic:REG[id],qs,i:0,results:[],state:freshState(qs[0])};go({name:'quiz'});if(P.settings.autoRead)setTimeout(speakCurrent,300);}
function freshState(q){return {answered:false,num:'',sel:[],pick:null,links:{},lsel:null,placed:{},isel:null,on:[],gaps:[],tray:[],h:12,m:0};}
function renderPassage(p){const body=p.html?p.html:p.text.split('\n').map(x=>`<p>${esc(x)}</p>`).join('');
  setTimeout(psXem,0);
  return `<section class="passage" aria-label="Bài đọc"><div class="passage-h"><div><div class="theme">${esc(p.theme)}</div><h3>${esc(p.title)}</h3></div><button class="icon-btn speak" data-act="speak-passage" aria-label="Nghe đọc bài">${UI.speaker}</button></div>${body}<i class="ps-het"></i><div class="ps-them" aria-hidden="true"><span>⌄ Kéo lên để đọc tiếp</span></div></section>`;}
/* 📜 31/12/2026: bài đọc bị co trên điện thoại thì hiện dòng nhắc còn chữ ở dưới; đọc tới cuối thì ẩn. Vẽ lại câu hỏi (chọn đáp án) vẫn giữ chỗ đang đọc */
let psCuon=0,psKey='';
function psXem(){const s=document.querySelector('.has-passage .passage');if(!s||s.dataset.ps||!window.IntersectionObserver)return;s.dataset.ps=1;
  const q=curQ(),k=q&&q.passage?q.passage.title:'';if(k!==psKey){psKey=k;psCuon=0;}if(psCuon)s.scrollTop=psCuon;s.addEventListener('scroll',()=>{psCuon=s.scrollTop},{passive:true});
  new IntersectionObserver(m=>{s.classList.toggle('con-nua',!m[m.length-1].isIntersecting)},{root:s,rootMargin:'0px 0px 12px 0px'}).observe(s.querySelector('.ps-het'));}
{const c=document.createElement('style');c.textContent='.ps-het{display:block;height:1px}.ps-them{position:sticky;bottom:0;height:0;display:none;pointer-events:none}.con-nua>.ps-them{display:block}.ps-them span{position:absolute;left:-12px;right:-12px;bottom:-20px;padding:24px 0 14px;text-align:center;font:700 15px/1.3 Nunito,sans-serif;color:#9A3412;background:linear-gradient(rgba(255,251,234,0),#FFFBEA 55%)}';document.head.appendChild(c);}
function cauHinh(v){if(!v)return'';const m=/aria-label="([^"]+)"/.exec(v),t=m?m[1]:String(v).replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();return t&&t.length<=90?' ['+t+']':' [hình]'}   /* phần hình của câu, rút thành chữ */
function cauLop(q,ok,yours,bai){try{const t=REG[q.tid]||round.topic||{};BANK.cau(window.PORTAL&&PORTAL.kid,t.subj==='tv'?'tv':'toan',(bai||'')+(t.b?'Bài '+t.b+'. ':'')+(t.title||''),(q.passage?'(Bài đọc: '+q.passage.title+') ':'')+q.prompt+cauHinh(q.visual),yours,correctLabel(q),ok)}catch(e){}}   /* 📝 28/12/2026: từng câu cho bố mẹ xem */
function settle(ok,yours){const q=curQ(),st=round.state;st.answered=true;st.ok=ok;cauLop(q,ok,yours);round.results[round.i]={ok,prompt:q.prompt,yours,right:correctLabel(q),explain:q.explain,passage:q.passage?q.passage.title:''};chime(ok);render();}
function nextQ(){if(round.i<round.qs.length-1){round.i++;round.state=freshState(curQ());render();window.scrollTo({top:0});if(P.settings.autoRead)speakCurrent();}else finishRound();}
function backTarget(){if(round&&round.test)return {name:'tsetup'};const t=round&&round.topic;if(!t)return {name:'home'};if(t.subj==='toan'){if(t.chapter){uiPer.toan=perOfChapter(t.chapter);return {name:'chapter',c:t.chapter};}return {name:'toan'};}const u=UNITS.find(x=>x.id===t.unit||x.id===t.id);if(u)uiPer.tv=perOfUnit(u.id);return {name:'tv'};}
function renderResult(){const {c,n,s}=round.summary;const t=round.topic;$app.className='app s-'+t.subj;
  const comment=c===n?'Tuyệt vời! Đúng hết!':s===2?'Giỏi lắm!':s===1?'Khá lắm, cố thêm chút nữa nhé!':'Mình cùng ôn lại nhé!';
  const wrong=round.results.filter(r=>r&&!r.ok);
  $app.innerHTML=`<section class="result"><p class="qtopic">${subjName(t.subj)} · ${esc(t.title)}</p><h1>Hoàn thành lượt học!</h1>
   <div class="res-top"><div style="width:140px;height:140px">${mascot(s>=1?'happy':'think')}</div><div class="score" aria-label="Đúng ${c} trên ${n} câu">${c}<small>/ ${n} câu</small></div></div>
   <div class="rstars" aria-label="Được ${s} sao">${starRow(s)}</div><p class="comment">${comment}${s?` Con được ${s} sao.`:''}</p>${starBoxHTML(round.earned,round.bankNote)}
   <div class="actions"><button class="btn primary" data-act="start" data-t="${round.id}">Làm lượt mới</button><button class="btn" data-act="back">Chọn bài khác</button><button class="btn" data-act="home">Trang chủ</button></div>
   ${wrong.length?`<div class="review"><h2 style="font-size:26px;font-weight:800">Xem lại câu chưa đúng</h2>${wrong.map(r=>`<div class="rv"><div class="rq">${r.passage?`<span class="muted">Bài “${esc(r.passage)}”: </span>`:''}${r.prompt}</div><div class="ra">${window.LC_GOI_CON?'Con':'Em'} trả lời: ${esc(r.yours||'—')} · Đáp án: <b>${esc(r.right)}</b></div><div class="rx">${r.explain}</div></div>`).join('')}</div>`:''}</section>`;}
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.id='confetti';document.body.appendChild(c);const x=c.getContext('2d');const W=c.width=innerWidth,H=c.height=innerHeight;
  const ps=Array.from({length:120},()=>({x:Math.random()*W,y:-20-Math.random()*H*.4,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,r:4+Math.random()*6,c:pick(['#FF6B6B','#4DABF7','#51CF66','#FCC419','#9775FA','#F06595']),a:Math.random()*6}));let t=0;
  (function f(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.a+=.1;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*1.6);x.restore();});if(++t<150)requestAnimationFrame(f);else c.remove();})();}
function phe(sc){const E=window.LC_GOI_CON?'Con':'Em';return sc>=10?`Tuyệt vời! ${E} làm đúng hết cả bài.`:sc>=9?`Rất giỏi! ${E} chỉ sai một chút thôi.`:sc>=8?'Giỏi lắm! Cố thêm chút nữa là được điểm 10.':sc>=7?`Khá lắm! ${E} xem lại các câu sai nhé.`:sc>=6?`${E} cần cẩn thận hơn và ôn lại vài bài.`:sc>=5?'Cố gắng lên! Mình cùng ôn lại nhé.':'Mình cùng ôn lại các bài bên dưới rồi làm lại nhé!';}
function quickSel(s,k){const it=scopeItems(s),w=schoolWeek();
  const f=k==='all'?()=>true:k==='gk1'?x=>x.per===0:k==='hk1'?x=>x.per<=1:k==='gk2'?x=>x.per===2:k==='hk2'?x=>x.per>=2:k==='played'?x=>x.played:k==='week'?x=>w&&x.start<=w:()=>false;
  return new Set(it.filter(f).map(x=>x.id));}
function ensureSel(s){if(testCfg.sel[s])return;let st=quickSel(s,'played');if(!st.size)st=s==='tv'&&schoolWeek()?quickSel(s,'week'):quickSel(s,PERIODS[curPerIdx()].key);if(!st.size)st=quickSel(s,'gk1');testCfg.sel[s]=st;}
function buildTest(s,sel,n){const out=[],keys=new Set();
  let groups;
  if(s==='toan'){groups=CHAPTERS.filter(c=>!c.review&&sel.has(String(c.no))).flatMap(c=>c.lessons.filter(l=>Array.isArray(l.gens)&&l.gens.length).map(l=>({tid:l.id,gens:l.gens,ord:l.b})));}
  else{const us=UNITS.filter(u=>!u.review&&sel.has(u.id));
    const reads=shuffle(us.flatMap(u=>u.read.map(r=>({sid:r,tid:'r'+u.id}))));const nRead=Math.min(n<=10?4:n<=20?6:12,Math.floor(n/2));
    for(const r of reads){const left=nRead-out.length;if(left<3)break;const st=STORIES[r.sid];const idx=shuffle(st.qs.map((_,i)=>i)).slice(0,Math.min(st.qs.length,left)).sort((a,b)=>a-b);
      for(const i of idx){const q=readingQ(r.sid,i);q.tid=r.tid;q._ord=-1;keys.add(q.key);out.push(q);}}
    groups=us.flatMap(u=>u.weeks.map(w=>({tid:w.id,gens:REG[w.id].gens,ord:w.tuan})));}
  if(!groups.length)return out.map(finalizeQ);
  const gs=shuffle(groups);let k=0,guard=0;
  while(out.length<n&&guard++<4000){const g=gs[k%gs.length];k++;let q;try{q=pick(g.gens)();}catch(e){continue;}if(!q||keys.has(q.key))continue;keys.add(q.key);q.tid=g.tid;q._ord=g.ord;out.push(q);}
  return out.map((q,i)=>[q,i]).sort((a,b)=>(a[0]._ord-b[0]._ord)||(a[1]-b[1])).map(x=>finalizeQ(x[0]));}
function isAnswered(q,st){if(!st)return false;switch(q.type){case 'choice':return st.pick!==null&&st.pick!==undefined;case 'number':return st.num!=='';case 'order':return st.sel.length>0;case 'match':return Object.keys(st.links).length>0;case 'sort':return Object.keys(st.placed).length>0;case 'multi':return st.on.length>0;case 'gaps':return st.gaps.length>0;case 'pay':return st.tray.length>0;case 'clockset':return !!st.touched;}return false;}
function startTest(){const s=testCfg.subj;ensureSel(s);const sel=testCfg.sel[s];if(!sel.size)return;
  const qs=buildTest(s,sel,testCfg.n);if(!qs.length)return;
  const states=qs.map(q=>freshState(q));const limit=testCfg.timed?testCfg.n*2*60:0;
  round={id:'test',topic:{subj:s,title:'Bài kiểm tra'},qs,i:0,results:[],state:states[0],
    test:{subj:s,label:scopeLabel(s,sel),states,limit,t0:Date.now(),deadline:limit?Date.now()+limit*1000:0,done:false}};
  clearInterval(tTimer);if(limit)tTimer=setInterval(tickTest,1000);
  go({name:'quiz'});if(P.settings.autoRead)setTimeout(speakCurrent,300);}
function tickTest(){const T=round&&round.test;if(!T||T.done||T.aborted){clearInterval(tTimer);return;}
  const left=T.deadline-Date.now(),el=document.getElementById('tclock');
  if(el){el.textContent=mmss(left);el.classList.toggle('warn',left<=60000);}
  if(left<=0){clearInterval(tTimer);modal=null;submitTest(true);}}
function tGo(j){if(!round||!round.test)return;j=Math.max(0,Math.min(round.qs.length-1,j));round.i=j;round.state=round.test.states[j];render();window.scrollTo({top:0});if(P.settings.autoRead&&!round.test.done)speakCurrent();}
function testTable(list){return `<div class="tablewrap"><table class="stat-table"><thead><tr><th>Ngày</th><th>Môn</th><th>Phần kiểm tra</th><th>Đúng</th><th>Điểm</th><th>Thời gian</th><th>Sao</th></tr></thead><tbody>${list.map(t=>{const d=new Date(t.t);return `<tr><td class="num">${d.toLocaleDateString('vi-VN')} ${pad2t(d.getHours())}:${pad2t(d.getMinutes())}</td><td>${subjName(t.subj)}</td><td>${esc(t.label)}</td><td class="num">${t.c}/${t.n}</td><td class="num"><b class="pt">${t.score}</b></td><td class="num">${dur(t.sec)}</td><td class="t-st">${starRow(t.s)}</td></tr>`;}).join('')}</tbody></table></div>`;}
function renderTResult(){const T=round.test,{c,n,score,stars,sec}=round.summary;$app.className='app s-'+T.subj;
  const by={};round.results.forEach((r,i)=>{if(!r.ok){const tid=round.qs[i].tid;(by[tid]=by[tid]||[]).push(i+1);}});
  const weak=Object.entries(by).map(([tid,arr])=>({tid,arr,t:REG[tid]})).filter(x=>x.t).sort((a,b)=>b.arr.length-a.arr.length);
  const yeu=round.yeu||[],tren=yeu.length?yeu.map(id=>weak.find(w=>w.tid===id)).filter(Boolean):weak,duoi=yeu.length?weak.filter(w=>!yeu.includes(w.tid)):[];   /* 30/12/2026: tối đa 3 bài sai nhiều nhất hiện trước (muc.js yeuGhi) */
  const theW=w=>`<div class="weak"><div class="wk"><b>${esc(subjName(w.t.subj)+' · '+topicName(w.t))}</b><span>Sai ${w.arr.length} câu: câu ${w.arr.join(', ')}</span></div><button class="btn go" data-act="start" data-t="${w.tid}">Luyện bài này</button></div>`;
  $app.innerHTML=`<section class="result tresult"><p class="qtopic">Bài kiểm tra ${subjName(T.subj)} · ${esc(T.label)} · ${n} câu</p><h1>${T.auto?'Hết giờ! Bài đã được nộp':(window.LC_GOI_CON?'Con':'Em')+' đã nộp bài!'}</h1>
   <div class="res-top"><div style="width:140px;height:140px">${mascot(score>=6?'happy':'think')}</div><div class="score" aria-label="${score} điểm">${score}<small>điểm</small></div></div>
   <p class="phe">${phe(score)}</p><p class="tmeta">Đúng ${c}/${n} câu · Làm trong ${dur(sec)}</p>
   <div class="rstars" aria-hidden="true">${starRow(stars)}</div>${stars?'':'<p class="comment">Cố lên nhé!</p>'}
   ${starBoxHTML(round.earned,round.bankNote)}<div class="actions"><button class="btn primary" data-act="treview">Xem lại bài làm</button><button class="btn" data-act="tsetup">Làm đề khác</button><button class="btn" data-act="home">Trang chủ</button></div>
   ${weak.length?`<div class="review"><h2 style="font-size:26px;font-weight:800">${yeu.length?'📌 Bài cần học lại trước':'Bài cần ôn lại'}</h2>${yeu.length?`<p class="yeu-n">${yeu.length>1?'Mấy bài này':'Bài này'} sẽ vào <b>Bài hôm nay</b> trong những ngày tới. ${window.LC_GOI_CON?'Con':'Em'} làm đúng từ 8/10 câu là xong.</p>`:''}${tren.map(theW).join('')}${duoi.length?`<details class="yeu-k"><summary>Các phần khác còn sai (${duoi.length})</summary>${duoi.map(theW).join('')}</details>`:''}</div>`:''}</section>`;}
function mkFact(a,b,op){const ans=op==='+'?a+b:op==='-'?a-b:op==='x'?a*b:a/b;return {a,b,op,ans,key:`${a}${op}${b}`};}
function parseKey(k){const m=/^(\d+)([+\-x:])(\d+)$/.exec(k);return m?mkFact(+m[1],+m[3],m[2]):typeof nc6Parse==='function'?nc6Parse(k):null;}
function asFactSet(level,ops){const F=[],A=ops.includes('a'),S=ops.includes('s');
  if(level==='L1'){if(A)for(let a=1;a<=9;a++)for(let b=1;a+b<=10;b++)F.push(mkFact(a,b,'+'));if(S)for(let a=2;a<=10;a++)for(let b=1;b<a;b++)F.push(mkFact(a,b,'-'));}
  if(level==='L2'){if(A)for(let a=2;a<=9;a++)for(let b=2;b<=9;b++)if(a+b>10)F.push(mkFact(a,b,'+'));if(S)for(let a=11;a<=18;a++)for(let b=2;b<=9;b++)if(a-b<=9)F.push(mkFact(a,b,'-'));}
  return F.length?F:null;}
function asRandom(level,ops){const op=ops==='as'?pick(['+','-']):ops==='a'?'+':'-';
  for(let g=0;g<300;g++){let a,b;
    if(level==='L3'){if(Math.random()<0.35){a=rnd(1,9)*10;b=rnd(1,9)*10;if(op==='+'&&a+b>100)continue;if(op==='-'&&b>=a)continue;}
      else{a=rnd(11,98);const at=Math.floor(a/10),au=a%10;
        if(op==='+'){b=rnd(0,9-at)*10+rnd(0,9-au);if(b<2)continue;}else{b=rnd(0,at)*10+rnd(0,au);if(b<2||b>=a)continue;}}}
    else if(level==='L4'){const two=Math.random()<0.55;
      if(op==='+'){a=rnd(11,89);const au=a%10;if(au<2)continue;if(two){if(99-a<11)continue;b=rnd(11,99-a);if(b%10===0||au+b%10<10)continue;}else{b=rnd(10-au,9);if(b<2)continue;}if(a+b>100)continue;}
      else{a=rnd(21,99);const au=a%10;if(au>8)continue;if(two){b=rnd(11,a-10);if(b%10<=au)continue;}else b=rnd(au+1,9);}}
    else{const t=rnd(1,3);
      if(t===1){a=rnd(1,9)*100;b=rnd(1,9)*100;if(op==='+'&&a+b>1000)continue;if(op==='-'&&b>=a)continue;}
      else if(t===2){if(op==='+'){a=rnd(1,9)*100;b=rnd(1,9)*10;}else{a=rnd(1,9)*100+rnd(1,9)*10;b=a%100;}}
      else{a=rnd(1,9)*100+rnd(0,8)*10+rnd(0,9);const at=Math.floor(a/10)%10;
        if(op==='+'){b=rnd(1,9-at)*10;}else{if(at<1)continue;b=rnd(1,at)*10;}}}
    return mkFact(a,b,op);}
  return mkFact(10,5,'+');}
function mtFactSet(tables,ops){const F=[];for(const n of tables)for(let b=1;b<=10;b++){if(ops.includes('m'))F.push(mkFact(n,b,'x'));}
  if(ops.includes('d'))for(const n of tables)for(let b=1;b<=10;b++)F.push(mkFact(n*b,n,':'));return F;}
function tableMastery(n){let m=0,d=0;for(let b=1;b<=10;b++){if((P.facts[`${n}x${b}`]??-1)>=3)m++;if((P.facts[`${n*b}:${n}`]??-1)>=3)d++;}return {m,d};}
function factSetMastery(F){return F?F.filter(f=>(P.facts[f.key]??-1)>=3).length:0;}
function bestTxt(mode,v){return v===undefined?'':mode==='c60'?`${v} câu`:dur(v/1000);}
function tickDrill(){const D=drill;if(!D||D.done||view.name!=='drill'){if(!D||D.done)clearInterval(dTimer);return;}
  if(D.mode==='c60'){const left=D.deadline-Date.now();const b=document.getElementById('dbar'),s=document.getElementById('dsec');if(b)b.style.width=Math.max(0,left/600)+'%';if(s)s.textContent=Math.max(0,Math.ceil(left/1000))+' giây';if(left<=0)finishDrill();}
  else{const c=document.getElementById('dclock');if(c)c.textContent=mmss(Date.now()-D.t0);}}
function dKey(k){const D=drill;if(!D||D.done)return;
  if(D.lock){if(k==='ok'&&D.waitTap)nextDrillQ();return;}
  if(k==='del'){D.input=D.input.slice(0,-1);render();return;}
  if(k==='neg'){if(!D.q.neg)return;D.input=D.input[0]==='-'?D.input.slice(1):'-'+D.input;render();return;}   /* 22/12/2026: số âm (Tính nhanh, Toán 6) */
  if(k==='ok'){if(/\d/.test(D.input))answerDrill();return;}
  const am=D.input[0]==='-'?'-':'',so=am?D.input.slice(1):D.input;if(so.length>=4)return;D.input=am+(so==='0'?'':so)+k;
  if(D.input.length-am.length>=String(Math.abs(D.q.ans)).length)answerDrill();else render();}
function nextDrillQ(){const D=drill;if(!D||D.done)return;D.q=present(nextFact(D),D);D.input='';D.flash=null;D.lock=false;D.waitTap=false;D.hint='';render();}
function tnAward(D){if(!window.BANK||!BANK.tnAdd||!BANK.TN)return [];const T=BANK.TN,out=[],push=e=>{if(e)out.push(e);};
  const acc=D.count?D.correct/D.count:0,R=D.result||{},kn=tnKind(D.kind);let tgt=15;
  if(D.kind==='as'&&!D.cfg.weak){const L=SPEED_LV.find(x=>x.id===D.cfg.level);if(L)tgt=L.target;}
  else if(D.kind==='nc'&&!D.cfg.weak&&!D.cfg.today&&typeof ncLv==='function'){const L=ncLv(D.cfg.level);if(L)tgt=L.target;}
  const great=(D.mode==='q20'&&R.full&&D.correct>=D.total)||(D.mode==='c60'&&D.correct>=tgt&&acc>=0.8),good=D.count>=20&&acc>=0.9;
  if(great||good||R.newBest)D.tnFull=BANK.tnToday(KID2)>=T.cap;
  if(great)push(BANK.tnAdd(KID2,'d',T.great,`🌟 Rất tốt · ${kn}: ${D.label}`));else if(good)push(BANK.tnAdd(KID2,'d',T.good,`👍 Làm tốt · ${kn}: ${D.label}`));
  if(R.newBest)push(BANK.tnAdd(KID2,'d',T.rec,`🏆 Phá kỉ lục · ${kn}: ${D.label}`));
  try{return out.concat(tnMiles());}catch(e){return out;}}
function tnBoxHTML(D){const L=D.xu||[];if(!L.length)return D.tnFull?`<div class="bank-box off"><div class="bb-l">🪙 Hôm nay em đã nhận đủ ${BANK.TN.cap} xu tính nhanh rồi. Vẫn giỏi lắm!</div></div>`:'';
  const tot=L.reduce((a,e)=>a+(+(/(\d+)$/.exec(e.k)||[0,0])[1]),0);
  return `<div class="bank-box"><div class="bb-big">🪙 +${tot} xu nuôi thú</div>${L.map(e=>`<div class="bb-l">${esc(e.r)}</div>`).join('')}</div>`;}
function renderSpeed(){$app.className='app s-toan';const c=spCfg;
  const lv=SPEED_LV.map(L=>{const F=asFactSet(L.id,'as');const b=bestFor('as',`${L.id}|${c.ops}`,'c60');
    return `<button class="lvl-card" style="${cv(L.col)}" data-act="splv" data-l="${L.id}" aria-pressed="${c.level===L.id}"><span class="lv-n">${L.name}</span><span class="lv-ex">${L.ex}</span><span class="lv-note">${L.note}</span>${F?`<span class="lv-m"><span class="mbar"><i style="width:${Math.round(factSetMastery(F)/F.length*100)}%"></i></span>thuộc ${factSetMastery(F)}/${F.length}</span>`:''}${b!==undefined?`<span class="lv-rec">Kỉ lục 1 phút: <b>${b} câu</b></span>`:''}</button>`;}).join('');
  const md=['c60','q20','free'].map(m=>{const b=bestFor('as',`${c.level}|${c.ops}`,m);return `<button class="mode-card" data-act="spmode" data-m="${m}" aria-pressed="${c.mode===m}">${icon(DMODES[m].ic,44)}<span><b>${DMODES[m].name}</b><small>${DMODES[m].desc}</small>${b!==undefined&&m!=='free'?`<small class="rec">Kỉ lục: ${bestTxt(m,b)}</small>`:''}</span></button>`;}).join('');
  const wk=weakFacts('as');
  $app.innerHTML=`<div class="pagehead"><button class="icon-btn" data-act="home" aria-label="Về trang chủ">${UI.back}</button><h1>Cộng trừ nhanh</h1></div>
  <section class="tsetup">
   <div class="t-intro"><div class="mini-mascot">${mascot('happy')}</div><p>Tính nhẩm thật nhanh và thật đúng! Câu sai sẽ được hỏi lại, phép nào hay sai sẽ xuất hiện nhiều hơn để em nhớ.</p></div>
   <div class="tfield"><h2><span class="stepn">1</span>Chọn mức</h2><div class="lvls">${lv}</div></div>
   <div class="tfield"><h2><span class="stepn">2</span>Phép tính</h2><div class="tabs" role="group" aria-label="Phép tính">${Object.entries(OPS_AS).map(([k,l])=>`<button data-act="spops" data-o="${k}" aria-pressed="${c.ops===k}">${l}</button>`).join('')}</div></div>
   <div class="tfield"><h2><span class="stepn">3</span>Cách luyện</h2><div class="modes">${md}</div></div>
   <div class="actions"><button class="btn primary go-test go-green" data-act="spstart">${icon('play',40)} Bắt đầu</button></div>
   ${wk.length>=3?`<div class="tfield"><h2>Phép tính hay sai</h2><div class="wchips">${wk.slice(0,16).map(f=>`<span class="wchip">${f.a} ${opSym(f.op)} ${f.b} = ${f.ans}</span>`).join('')}</div><div class="actions" style="justify-content:flex-start;margin-top:12px"><button class="btn go" data-act="spweak">Ôn ${wk.length} phép hay sai</button></div></div>`:''}
  </section>`;}
function dotsVisual(n,b){return `<div class="grps">${Array.from({length:b},(_,g)=>`<span class="grp" style="--cols:${n<=5?n:Math.ceil(n/2)}">${'<i></i>'.repeat(n)}</span>`).join('')}</div>`;}
function openGate(){const a=rnd(6,9),b=rnd(6,9);modal={kind:'gate',a,b,err:''};renderModal();setTimeout(()=>{const i=document.getElementById('gateIn');if(i)i.focus();},30);}
function renderModal(){let el=document.getElementById('ovl');if(el)el.remove();if(!modal)return;let inner='';
  if(modal.kind==='exit')inner=`<h2>Dừng lượt học?</h2><p>Phần đã làm được giữ trên máy này. Lần sau vào lại, bấm <b>Làm tiếp</b> là học nốt.</p><div class="actions"><button class="btn" data-act="m-exit">Dừng lại</button><button class="btn primary" data-act="m-close">▶ Học tiếp</button></div>`;
  else if(modal.kind==='gate')inner=`<h2>Dành cho bố mẹ</h2><p>Nhập kết quả phép tính để vào Góc phụ huynh:</p><form class="gate" data-form="gate"><span class="eq">${modal.a} ${TIMES} ${modal.b} =</span><input id="gateIn" inputmode="numeric" autocomplete="off" aria-label="Kết quả"></form><p class="err">${modal.err}</p><div class="actions"><button class="btn" data-act="m-close">Hủy</button><button class="btn primary" data-act="gate-ok">Vào</button></div>`;
  else if(modal.kind==='dexit')inner=`<h2>Dừng bài luyện?</h2><p>Lượt này sẽ không được tính sao và kỉ lục. Các phép em đã làm vẫn được ghi lại.</p><div class="actions"><button class="btn" data-act="m-close">Làm tiếp</button><button class="btn primary" data-act="dstop-ok">Dừng lại</button></div>`;
  else if(modal.kind==='texit')inner=`<h2>Dừng bài kiểm tra?</h2><p>Bài chưa được chấm. Phần đã làm giữ trên máy này, lần sau bấm Làm tiếp là làm nốt.</p><div class="actions"><button class="btn" data-act="m-close">Làm tiếp</button><button class="btn primary" data-act="m-exit">Dừng lại</button></div>`;
  else if(modal.kind==='tsubmit'){const T=round.test;const miss=round.qs.map((q,i)=>isAnswered(q,T.states[i])?0:i+1).filter(Boolean);const tb=(Date.now()-T.t0)/1000/round.qs.length,voi=tb<15&&round.qs.length>=10,C=window.LC_GOI_CON?'Con':'Em';   /* 30/12/2026: làm dưới 15 giây một câu thì mời xem lại; vẫn nộp được, không phạt */
    inner=voi?`<h2>🔍 ${C} xem lại một lượt nhé?</h2><p>${C} làm rất nhanh, trung bình ${Math.max(1,Math.round(tb))} giây một câu.${miss.length?` Còn <b>${miss.length} câu</b> chưa làm: câu ${miss.join(', ')}.`:''} Thời gian còn nhiều, ${C.toLowerCase()} đọc lại từng câu, tính lại câu khó rồi nộp sẽ được điểm cao hơn.</p><div class="actions"><button class="btn primary" data-act="m-close" data-dau="1">Xem lại từ câu 1</button><button class="btn" data-act="tsubmit-ok">Nộp luôn</button></div>`:`<h2>Nộp bài nhé?</h2><p>${miss.length?`${window.LC_GOI_CON?'Con':'Em'} còn <b>${miss.length} câu</b> chưa làm: câu ${miss.join(', ')}.`:`${window.LC_GOI_CON?'Con đã làm hết '+round.qs.length+' câu. Con':'Em đã làm hết '+round.qs.length+' câu. Em'} có muốn xem lại trước khi nộp không?`}</p><div class="actions"><button class="btn" data-act="m-close">${miss.length?'Làm tiếp':'Xem lại'}</button><button class="btn primary" data-act="tsubmit-ok">Nộp bài</button></div>`;}
  else if(modal.kind==='reset')inner=`<h2>Xóa toàn bộ tiến độ?</h2><p>Tất cả sao và kết quả của bé sẽ bị xóa trên mọi máy đang đồng bộ, không lấy lại được.</p><div class="actions"><button class="btn" data-act="m-close">Giữ lại</button><button class="btn primary" data-act="reset-ok">Xóa hết</button></div>`;
  el=document.createElement('div');el.id='ovl';el.className='overlay';el.innerHTML=`<div class="modal" role="dialog" aria-modal="true">${inner}</div>`;document.body.appendChild(el);}
function gateCheck(){const i=document.getElementById('gateIn');const v=parseInt(i&&i.value,10);if(v===modal.a*modal.b){modal=null;go({name:'parent'});}else{modal.err='Chưa đúng, bố mẹ thử lại nhé.';renderModal();setTimeout(()=>{const j=document.getElementById('gateIn');if(j)j.focus();},20);}}
function placeItem(i,bin){const st=round.state;if(st.answered)return;st.placed[i]=bin;st.isel=null;render();}
function endDrag(e,cancel){if(!drag)return;const d=drag;drag=null;
  if(d.moved){d.ghost.remove();d.el.classList.remove('dragging');if(d.over)d.over.classList.remove('over');if(!cancel){const t=document.elementFromPoint(e.clientX,e.clientY);const bin=t&&t.closest('[data-bin]');if(bin){placeItem(d.id,+bin.dataset.bin);return;}}render();}
  else if(!cancel){const st=round.state;if(st.placed[d.id]!==undefined){delete st.placed[d.id];st.isel=d.id;}else st.isel=st.isel===d.id?null:d.id;render();}}
/* 23/12/2026: phép so sánh dài (chữ .cmp không xuống dòng) tự thu nhỏ cho vừa khung câu hỏi, màn điện thoại hẹp không tràn ngang; .cmp là câu chữ thì cho xuống dòng */
(function(){const A=document.getElementById('app');if(!A||!window.MutationObserver)return;
new MutationObserver(()=>A.querySelectorAll('.prompt .cmp').forEach(e=>{const p=e.closest('.prompt'),c=p.closest('.qcard');if(c)c.style.minWidth='0';const r=p.clientWidth/e.getBoundingClientRect().width;if(r>=1)return;
  if(/\d/.test(e.textContent))e.style.fontSize=Math.max(15,parseFloat(getComputedStyle(e).fontSize)*r*.97)+'px';else{e.style.whiteSpace='normal';e.style.fontSize='30px';}})).observe(A,{childList:true});})();
