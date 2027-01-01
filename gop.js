/* ============================================================
   gop.js: gộp bài học giữa các máy và gửi bài lên kho (31/12/2026, đợt kiểm thử nhiều máy)
   1. Phép gộp dùng chung cho ứng dụng và trang chính (Từ vựng, năm môn nhỏ; lớp 1/2/3/5/7 và lớp 6 là bản chép của lop-chung.js, lop6.html: sửa ở đó thì chép lại đây).
   2. GOP.tx: đọc, gộp, ghi trong một lần chốt trên máy chủ. Hai máy ghi cùng lúc thì máy sau tự đọc lại rồi gộp; mất mạng thì KHÔNG ghi (trước đây bản ghi nằm chờ trong máy rồi đè mất bài máy khác).
   3. GOP.may: năm môn nhỏ lưu lên kho bằng cách đó, chưa gửi được thì thử lại.
   4. GOP.bu: trang chính gửi bù bài còn nằm trên máy (học lúc mất mạng, tắt ngang) mà không cần mở lại đúng môn.
   5. GOP.soTom, GOP.soLech: đối soát sổ mỗi ngày (index.html autoSnap gọi).
   ============================================================ */
(function(){'use strict';
const G=window.GOP={};
const p2=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return ymd(new Date(y,m-1,d+n))},today=()=>ymd(new Date()),addD=addDays;
const weekStart=d=>{const [y,m,dd]=d.split('-').map(Number);return addDays(d,-((new Date(y,m-1,dd).getDay()+6)%7))};
const J=s=>{try{return typeof s==='string'?JSON.parse(s):null}catch(e){return null}},clone=o=>o==null?o:JSON.parse(JSON.stringify(o));
const stable=x=>x===null||typeof x!=='object'?JSON.stringify(x):Array.isArray(x)?'['+x.map(stable).join(',')+']':'{'+Object.keys(x).sort().filter(k=>x[k]!==undefined).map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}';
G.same=(a,b)=>stable(a)===stable(b);

/* ===== 1a. Từ vựng ===== */
const LED_MAX=3000,LED_K=Date.parse('2026-12-17T00:00:00+07:00'),ledKeep=e=>e.t<LED_K||/^🏆 Thuộc chắc/.test(String(e.r)),ledSum=a=>(a||[]).reduce((x,e)=>x+(+e.v||0),0);
function ledCut(s){if(s.led.length<=LED_MAX)return s;const ct=s.led[LED_MAX].t,d=s.led.filter(e=>e.t<=ct&&!ledKeep(e));s.led=s.led.filter(e=>e.t>ct||ledKeep(e));s.cv=(+s.cv||0)+ledSum(d);s.ct=Math.max(+s.ct||0,ct);return s}
/* nhật ký luyện: giữ đủ 300 bài gần nhất, bài cũ hơn bỏ phần từ sai cho nhẹ */
const plogCut=l=>l.slice(0,6000).map((e,i)=>{if(i<300||!e.wrong)return e;const r=Object.assign({},e);delete r.wrong;return r});
const strHash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)+':'+t.length};
const TV_GOP=new Set(['vocab_daily_v1','vocab_practice_log_v1','vocab_stars_v1','vocab_badges_v1','vocab_bstat_v1','vocab_title_v1',
  'vocab_srs_v1','vocab_progress_v1','vocab_pstat_v1','vocab_speak_v1','vocab_nl_v1']);   // sửa 0062 (kiểm thử 4 tuần): lịch ôn, số từ đã học, thống kê luyện/nói cũng gộp, hai máy học cùng ngày không đè nhau
function mRec(o,n){ // gộp một bản ghi: số lấy lớn hơn, đúng/sai lấy "có", mảng lấy dài hơn, đối tượng gộp sâu
  if(o==null)return n;if(n==null)return o;
  if(Array.isArray(o)||Array.isArray(n))return (Array.isArray(n)?n:[]).length>=(Array.isArray(o)?o:[]).length?n:o;
  if(typeof o==='object'&&typeof n==='object'){const r=Object.assign({},o);Object.keys(n).forEach(k=>{r[k]=mRec(o[k],n[k])});return r}
  if(typeof o==='number'&&typeof n==='number')return Math.max(o,n);
  if(typeof o==='boolean'||typeof n==='boolean')return !!(o||n);
  return n}
const ONE_LINE=/^(📌 Số sao chuyển|🏆 Thuộc chắc \d+ từ|🎁 Rương báu ngày|📌 Bố mẹ điều chỉnh số sao)/;
/* 25/12/2026: từ 26/12 các dòng mỗi ngày (mỗi tuần) một lần chỉ giữ một, hai máy cùng ghi thì lấy dòng ghi trước */
const ONE_DAY=/^(📘 Học xong từ mới hôm nay|📘 Học thêm từ mới|🔁 Hoàn thành ôn tập hôm nay|🔥 Chuỗi \d+ ngày)/,ONE_WEEK=/^🎯 Đạt mục tiêu tuần/,ONE_FROM=Date.parse('2026-12-26T00:00:00+07:00');
function ledKey(e){const r=String(e.r);if(ONE_LINE.test(r))return 'r|'+r.replace(/\s*\(.*$/,'');
  if(e.t>=ONE_FROM){const d=ymd(new Date(e.t));if(ONE_DAY.test(r))return 'r|'+d+'|'+r;if(ONE_WEEK.test(r))return 'r|'+weekStart(d)+'|'+r}return e.t+'|'+e.r+'|'+e.v}
function mergeKidVal(k,o,n){ // o: bản cũ hơn, n: bản mới hơn (cùng một bé)
  if(k==='vocab_progress_v1'&&o!=null&&n!=null)return Math.max(+o||0,+n||0);   // số từ đã học: lấy số lớn hơn
  if(o==null||typeof o!=='object')return n;if(n==null||typeof n!=='object')return o;
  if(k==='vocab_daily_v1'){const r=Object.assign({},o,n);if((+o.perAt||0)>(+n.perAt||0)){r.per=o.per;r.perAt=o.perAt}   // sửa 0064: số từ mới mỗi ngày lấy theo lần bố mẹ đổi gần nhất (trước đây máy bé đang học dở gửi lên đè mất số bố mẹ vừa đổi)
    r.days=Object.assign({},o.days||{});Object.keys(n.days||{}).forEach(d=>{r.days[d]=mRec((o.days||{})[d],n.days[d])});if(o.wk||n.wk){r.wk=Object.assign({},o.wk,n.wk);Object.keys(o.wk||{}).forEach(w=>{r.wk[w]=Math.max(+o.wk[w]||1,+r.wk[w]||1)})}return r}   /* wk: dấu đã thưởng mục tiêu tuần, gộp cả hai máy */
  if(k==='vocab_practice_log_v1'&&Array.isArray(o)&&Array.isArray(n)){const m=new Map();[...o,...n].forEach(e=>{if(!e||e.t==null)return;const id=e.t+'|'+(e.type||'')+'|'+(e.src||''),p=m.get(id);if(!p||(+e.done||0)>=(+p.done||0))m.set(id,e)});/* 28/12/2026: cùng một bài thì giữ dòng làm được nhiều câu hơn (trước đây làm dở rồi làm tiếp cho xong, dòng làm dở trên kho đè mất dòng đã xong) */const V=window.THIDUA&&THIDUA.vaLt,L=[...m.values()].sort((a,b)=>b.t-a.t);return plogCut(V?V(L):L)}
  if(k==='vocab_stars_v1'){const del=new Set([...(o.del||[]),...(n.del||[])]),m=new Map();
    [...(o.led||[])].concat(n.led||[]).forEach(e=>{if(!e)return;const key=ledKey(e);if(del.has(e.t+'|'+e.r+'|'+e.v))return;const p=m.get(key);if(!p||(key.startsWith('r|')?e.t<p.t:true))m.set(key,e)});
    const c=(+o.ct||0)>(+n.ct||0)?o:n,ct=+c.ct||0,r=Object.assign({},o,n,{led:[...m.values()].filter(e=>e.t>ct||ledKeep(e)).sort((a,b)=>b.t-a.t)});
    if(ct){r.cv=+c.cv||0;r.ct=ct}ledCut(r);r.bal=ledSum(r.led)+(+r.cv||0);if(del.size)r.del=[...del].slice(-300);['paidM','paidB'].forEach(f=>{if(o[f]!=null||n[f]!=null)r[f]=Math.max(+o[f]||0,+n[f]||0)});return r}
  if(k==='vocab_srs_v1'){ // lịch ôn: từng từ lấy bản đã trả lời nhiều lần hơn (x), bằng nhau thì lấy bản ôn gần hơn; giữ dấu đã thưởng thuộc chắc
    const r=Object.assign({},o);Object.keys(n).forEach(w=>{const a=o[w],b=n[w];if(!a||typeof a!=='object'){r[w]=b;return}if(!b||typeof b!=='object')return;
      const xa=+a.x||0,xb=+b.x||0,k0=z=>!!z.k0&&!z.kt,c=Object.assign({},k0(a)!==k0(b)&&!(a.k0&&b.k0)?(k0(a)?b:a):xb>xa?b:xa>xb?a:(String(b.r||'')+String(b.d||''))>=(String(a.r||'')+String(a.d||''))?b:a);
      ['ty','ng','nv'].forEach(f=>{if(a[f]||b[f])c[f]=1});if(a.m||b.m){c.m=1;c.ma=[a.ma,b.ma].filter(Boolean).sort()[0]||c.ma}r[w]=c});return r}
  if(k==='vocab_nl_v1'){ /* 17/12/2026: người lớn học trên 2 máy cùng lúc không đè nhau: bài đã làm (ngữ pháp, nghe hiểu, nâng cao) lấy lần làm nhiều/điểm cao hơn, Học từ sâu lấy số lần đúng lớn hơn; phần khác theo bản mới hơn */
    const r=Object.assign({},o,n);
    ['gd','hd','nc','dd'].forEach(f=>{const A=o[f]||{},B=n[f]||{};if(!o[f]&&!n[f])return;const m=Object.assign({},A);Object.keys(B).forEach(id=>{const a=A[id],b=B[id];
      m[id]=!a||typeof a!=='object'?b:!b||typeof b!=='object'?a:Object.assign({},a,b,{n:Math.max(+a.n||0,+b.n||0),b:Math.max(+a.b||0,+b.b||0),d:String(a.d||'')>String(b.d||'')?a.d:b.d})});r[f]=m});
    if(o.sd||n.sd){const A=o.sd||{},B=n.sd||{},m=Object.assign({},A);Object.keys(B).forEach(w=>{const a=Array.isArray(A[w])?A[w]:[],b=Array.isArray(B[w])?B[w]:[];m[w]=[0,1,2,3].map(i=>Math.max(+a[i]||0,+b[i]||0))});r.sd=m}
    if(o.no||n.no)r.no=Object.assign({},o.no||{},n.no||{});
    ['rv','sc'].forEach(f=>{if(!o[f]&&!n[f])return;const m=Object.assign({},o[f]||{});Object.keys(n[f]||{}).forEach(k=>{const a=m[k],b=n[f][k];if(!a||(+b[2]||0)>=(+a[2]||0))m[k]=b});r[f]=m});   /* 23/12/2026: lịch ôn trộn, sổ câu sai: lần ghi gần nhất của từng câu */
    if(o.lg&&n.lg){const m=new Map();o.lg.concat(n.lg).forEach(e=>m.set(e.t,e));r.lg=[...m.values()].sort((a,b)=>b.t-a.t).slice(0,80)}
    if(o.mt&&n.mt){const m=new Map();o.mt.concat(n.mt).forEach(e=>{const a=m.get(e.m);if(!a||(+e.at||0)<(+a.at||0))m.set(e.m,e)});r.mt=[...m.values()].sort((a,b)=>a.m<b.m?-1:1)}   /* kiểm tra cuối tháng: mỗi tháng một kết quả, lấy lần làm trước */
    if(o.ot&&n.ot&&o.ot.d>n.ot.d)r.ot=o.ot;if(o.wt&&n.wt&&o.wt.d>n.wt.d)r.wt=o.wt;
    if(o.otn||n.otn)r.otn=Math.max(+o.otn||0,+n.otn||0);
    if(o.wr||n.wr){const m=Object.assign({},o.wr||{});Object.keys(n.wr||{}).forEach(k=>{const a=m[k],b=n.wr[k];if(!a||(+b[3]||0)>=(+a[3]||0))m[k]=b});r.wr=m}if(o.wn||n.wn)r.wn=Math.max(+o.wn||0,+n.wn||0);if((+o.wlt||0)>(+n.wlt||0)){r.wl=o.wl;r.wlt=o.wlt}
    ['sdn','sdp'].forEach(f=>{if(o[f]!=null||n[f]!=null)r[f]=Math.max(+o[f]||0,+n[f]||0)});
    if((+o.hlt||0)>(+n.hlt||0)){r.hl=o.hl;r.hs=o.hs;r.hlt=o.hlt}if((+o.dlt||0)>(+n.dlt||0)){r.dl=o.dl;r.ds=o.ds;r.dlt=o.dlt}   /* bậc nghe, bậc đọc theo lần tự chọn gần nhất */
    if(o.st&&n.st&&(+o.st.at||0)>(+n.st.at||0))r.st=o.st;
    /* 22/12/2026: máy mới lỡ làm lại bài kiểm tra đầu vào khi chưa nhận đủ dữ liệu: giữ kết quả có trước; chỉ lần kiểm tra lại đúng hạn (cách ít nhất 30 ngày) mới thay */
    {const a=o.res,b=n.res;if(a&&b&&a.at!==b.at){const [x,y]=(+a.at||0)<(+b.at||0)?[o,n]:[n,o],k=y.res.at-x.res.at>=29*864e5?y:x;r.res=k.res;r.goal=k.goal||r.goal;r.lv=k.lv||r.lv}
      if(r.res&&r.st&&(+r.st.at||0)<(+r.res.at||0)+29*864e5)delete r.st;
      if(o.hist&&n.hist){const z=new Set();r.hist=o.hist.concat(n.hist).filter(h=>{const q=h.d+'|'+h.est;return !z.has(q)&&!!z.add(q)}).sort((p,q)=>p.d<q.d?-1:p.d>q.d?1:0)}
      if(o.ub||n.ub){r.ub=Object.assign({},o.ub||{});Object.keys(n.ub||{}).forEach(b=>r.ub[b]=Math.max(+r.ub[b]||0,+n.ub[b]||0))}}
    return r}
  if(k==='vocab_pstat_v1'){const r=mRec(o,n);Object.keys(r).forEach(w=>{const x=(o[w]||{}).d,y=(n[w]||{}).d;if(x&&y&&x>y)r[w].d=x});return r}   /* 31/12/2026: ngày luyện gần nhất của từng từ không bị máy cũ kéo lùi */
  if(k==='vocab_title_v1'){const r=mRec(o,n),p=(+o.rank||0)>(+n.rank||0)?o:n,q=(+o.selAt||0)>(+n.selAt||0)?o:n,z=p===o&&(+n.rank||0)<(+o.rank||0)?o:q;   /* 31/12/2026: danh hiệu theo bậc cao hơn, tên và khung bé tự chọn theo lần chọn gần nhất */
    ['rn','re'].forEach(f=>{if(p[f])r[f]=p[f]});if(z.show)r.show=z.show;if((+o.selAt||0)!==(+n.selAt||0)){if(q.sel)r.sel=q.sel;else delete r.sel}return r}
  return mRec(o,n)}
Object.assign(G,{ledCut,plogCut,strHash,mRec,mergeKidVal,TV_GOP});

/* ===== 1b. Năm môn nhỏ ===== */
const NHO=G.NHO={};
NHO.toannc=(()=>{const DEF=()=>({v:1,upd:0,vong:1,tp:{},kt:{},seen:{},gf:{},dg:{},yeu:null,hn:null,sai:{},log:[],days:{},pend:[],nho:{},nhoA:{},oc:{},dc:{}});
function mergeS(a,b){const n=DEF(),mx=(x,y)=>Math.max(+x||0,+y||0),mn=(x,y)=>!x?y:!y?x:(x<y?x:y);n.upd=mx(a.upd,b.upd);n.vong=mx(a.vong,b.vong)||1;
 [a,b].forEach(z=>{
  for(const k in z.tp||{}){const x=n.tp[k]||(n.tp[k]={}),y=z.tp[k];for(const l in y){const p=x[l]||(x[l]={b:0,n:0,ok:""}),q=y[l];p.b=mx(p.b,q.b);p.n=mx(p.n,q.n);p.ok=mn(p.ok,q.ok)}}
  for(const k in z.kt||{}){const x=n.kt[k]||(n.kt[k]={b:0,n:0,ok:""}),q=z.kt[k];x.b=mx(x.b,q.b);x.n=mx(x.n,q.n);x.ok=mn(x.ok,q.ok)}
  for(const k in z.seen||{})n.seen[k]=mn(n.seen[k],z.seen[k]);
  for(const k in z.gf||{})n.gf[k]=1;
  for(const k in z.nho||{})n.nho[k]=mn(n.nho[k],z.nho[k]);
  ["oc","dc"].forEach(f=>{for(const k in z[f]||{})n[f][k]=mn(n[f][k],z[f][k])});
  for(const k in z.nhoA||{}){const x=n.nhoA[k]||"",y=z.nhoA[k];n.nhoA[k]=x>y?x:y}
  for(const k in z.dg||{})n.dg[k]=mn(n.dg[k],z.dg[k]);
  if(z.yeu&&!n.yeu)n.yeu=z.yeu;
  if(z.hn&&z.hn.d&&(!n.hn||z.hn.d>n.hn.d||(z.hn.d===n.hn.d&&(z.hn.at||0)<(n.hn.at||0))))n.hn=Object.assign({},z.hn);
  for(const k in z.sai||{}){const x=n.sai[k],y=z.sai[k];if(!x||(y.t||0)>(x.t||0))n.sai[k]=Object.assign({},y)}
  for(const d in z.days||{}){const x=n.days[d]||[0,0,0],y=z.days[d];n.days[d]=[mx(x[0],y[0]),mx(x[1],y[1]),mx(x[2],y[2])]}
  (z.pend||[]).forEach(p=>{if(!n.pend.some(q=>q.key===p.key))n.pend.push(p)})});
 if(n.hn&&[a,b].some(z=>z.hn&&z.hn.kd&&z.hn.d===n.hn.d))n.hn.kd=1;   /* đã làm mấy câu khởi động */
 const seen={};n.log=[...(a.log||[]),...(b.log||[])].filter(e=>e&&e.id&&!seen[e.id]&&(seen[e.id]=1)).sort((x,y)=>x.t-y.t).slice(-300);
 return n}
return {k:"tnc-v1-",p:"tnc-",gop:mergeS}})();
NHO.tusach=(()=>{const DEF=()=>({v:1,upd:0,cur:"",u:{},log:[],cfg:{wpm:0,t:0},fs:0,pend:[],tu:{},rd:{},dd:{}});
function mergeS(a,b){const n=DEF(),mx=(x,y)=>Math.max(+x||0,+y||0),mn=(x,y)=>!x?y:!y?x:(x<y?x:y);n.upd=mx(a.upd,b.upd);
 const nw=(a.upd||0)>=(b.upd||0)?a:b;n.cur=nw.cur||a.cur||b.cur;n.fs=nw.fs||0;
 n.cfg=(+(a.cfg||{}).t||0)>=(+(b.cfg||{}).t||0)?Object.assign({},a.cfg):Object.assign({},b.cfg);
 [a,b].forEach(z=>{for(const k in z.u||{}){const x=n.u[k]||(n.u[k]={ok:"",best:0,n:0,tr:0,rt:0,used:[]}),y=z.u[k];
   x.ok=mn(x.ok,y.ok);x.best=mx(x.best,y.best);x.n=mx(x.n,y.n);x.tr=mx(x.tr,y.tr);x.rt=mx(x.rt,y.rt);if(x.w||y.w)x.w=mx(x.w,y.w);x.used=Array.from(new Set([...(x.used||[]),...(y.used||[])])).slice(-60)}
  (z.pend||[]).forEach(p=>{if(!n.pend.some(q=>q.key===p.key))n.pend.push(p)});
  for(const k in z.tu||{})if(!n.tu[k]||(z.tu[k].t||0)>(n.tu[k].t||0))n.tu[k]=z.tu[k];
  for(const k in z.rd||{})if(!n.rd[k]||(z.rd[k].t||0)>(n.rd[k].t||0))n.rd[k]=z.rd[k];
  for(const d in z.dd||{}){const x=n.dd[d]||(n.dd[d]={}),y=z.dd[d];for(const k in y)if(!x[k]||(y[k].t||0)>(x[k].t||0))x[k]=y[k]}});
 const seen={};n.log=[...(a.log||[]),...(b.log||[])].filter(e=>e&&e.id&&!seen[e.id]&&(seen[e.id]=1)).sort((x,y)=>x.t-y.t).slice(-200);
 return n}
return {k:"tusach-v1-",p:"tusach-",gop:mergeS}})();
NHO.lichsu=(()=>{const DEF=()=>({v:1,upd:0,b:{},p:{},dk:{},last:""});
function laCu(z){if(z.la0!=null)return +z.la0||0;const c=(o,f)=>Object.keys(o||{}).filter(k=>o[k]&&f(o[k])).length,d=(Math.min(1,c(z.p,x=>+x.tier>=3)/16)+Math.min(1,c(z.dk,x=>+x.lvl>=1)/5)+Math.min(1,c(z.b,x=>+x.rp>0)/37))/3*100+1e-6;return [6,15,30,50,75,100].filter(m=>d>=m).length}
function mergeS(a,b){const n=DEF(),mx=(x,y)=>Math.max(+x||0,+y||0);n.upd=mx(a.upd,b.upd);n.last=(a.upd||0)>=(b.upd||0)?a.last:b.last;n.la0=mx(laCu(a),laCu(b));
  [a,b].forEach(z=>{for(const k in z.b||{}){const x=n.b[k],y=z.b[k];n.b[k]=x?{ok:mx(x.ok,y.ok),at:Math.min(x.at||9e15,y.at||9e15),best:mx(x.best,y.best)}:Object.assign({},y);if(x)["ra","rp"].forEach(f=>{const m=mx(x[f],y[f]);if(m)n.b[k][f]=m});if(x&&(x.rl||y.rl))n.b[k].rl=[...new Set((x.rl||[]).concat(y.rl||[]))].sort((p,q)=>p-q)}   /* ra: lần ôn gần nhất, rp: ôn đạt sau một tháng, rl: các lần ôn được tính vào tuần */
    for(const k in z.p||{}){const x=n.p[k],y=z.p[k];if(!x){n.p[k]=JSON.parse(JSON.stringify(y));continue}
      x.best=mx(x.best,y.best);x.tier=mx(x.tier,y.tier);x.n=mx(x.n,y.n);x.gold=x.gold&&y.gold?Math.min(x.gold,y.gold):(x.gold||y.gold||0);x.day=x.day||{};for(const d in y.day||{})x.day[d]=mx(x.day[d],y.day[d])}});
  [a,b].forEach(z=>{for(const k in z.dk||{}){const x=n.dk[k],y=z.dk[k];if(!x){n.dk[k]=JSON.parse(JSON.stringify(y));continue}
      x.best=mx(x.best,y.best);x.lvl=mx(x.lvl,y.lvl);x.n=mx(x.n,y.n);if((+y.sat||0)>(+x.sat||0)){x.seen=(y.seen||[]).slice();x.sat=y.sat}x.day=x.day||{};for(const d in y.day||{})x.day[d]=mx(x.day[d],y.day[d])}});
  for(const k in n.dk){const dd=n.dk[k].day||{};Object.keys(dd).sort().slice(0,-7).forEach(d=>delete dd[d])}
  for(const k in n.p){const dd=n.p[k].day||{};Object.keys(dd).sort().slice(0,-7).forEach(d=>delete dd[d])}
  return n}
return {k:"lichsu-v1-",p:"lichsu-",gop:mergeS,laCu}})();
NHO.vuatv=(()=>{const DEF=()=>({v:1,upd:0,seen:{},d:{},x:{},best:0,n:0});
function prune(s){const lim=addD(today(),-70);Object.keys(s.d).forEach(d=>{if(d<lim)delete s.d[d]});Object.keys(s.x).forEach(d=>{if(d<lim)delete s.x[d]});const lim2=addD(today(),-120);Object.keys(s.seen).forEach(k=>{if(s.seen[k]<lim2)delete s.seen[k]});return s}
function mergeS(a,b){const n=DEF(),mx=(x,y)=>Math.max(+x||0,+y||0);n.upd=mx(a.upd,b.upd);n.best=mx(a.best,b.best);n.n=mx(a.n,b.n);
  [a,b].forEach(z=>{for(const k in z.seen||{}){if(!n.seen[k]||n.seen[k]<z.seen[k])n.seen[k]=z.seen[k]}
    for(const d in z.d||{}){const x=n.d[d]||(n.d[d]={}),y=z.d[d]||{};for(const k in y){if(!x[k]||(+y[k].s||0)>(+x[k].s||0))x[k]=Object.assign({},y[k])}}
    for(const d in z.x||{})n.x[d]=Object.assign(n.x[d]||{},z.x[d])});
  return prune(n)}
return {k:"vuatv-v1-",p:"vuatv-",gop:mergeS}})();
NHO.mamnon=(()=>{const DEF=()=>({v:1,upd:0,d:{},L:{},N:{},W:{},wi:0,kp:{},m:{},tc:{},tcd:{},H:{},K:{},R:{},Ra:{},TT:{},TM:{},TTs:{},TMs:{}});   /* H: hình đã nhận đúng; K: ngày bắt đầu thuộc; R, Ra: ngày nhớ lại được, ngày hỏi gần nhất chưa nhớ (26/12/2026) */
function mergeS(a,b){const n=DEF(),mx=(x,y)=>Math.max(+x||0,+y||0);n.upd=mx(a.upd,b.upd);n.wi=mx(a.wi,b.wi);
  {const p=(+a.perAt||0)>=(+b.perAt||0)?a:b,q=p===a?b:a,w=p.per?p:q;if(w.per){n.per=w.per;n.perAt=+w.perAt||0}}   /* 📘 số từ mới mỗi ngày: lấy lần chọn mới nhất (15/12/2026) */
  [a,b].forEach(z=>{
    for(const d in z.d||{}){const x=n.d[d]||(n.d[d]={}),y=z.d[d];for(const k in y)x[k]=k==="w"?(x.w||y.w):mx(x[k],y[k])}
    ["L","N","kp","m","tc","tcd","H","TT","TM","TTs","TMs"].forEach(f=>{for(const k in z[f]||{})n[f][k]=mx(n[f][k],z[f][k])});
    for(const k in z.K||{})n.K[k]=n.K[k]&&n.K[k]<z.K[k]?n.K[k]:z.K[k];["R","Ra"].forEach(f=>{for(const k in z[f]||{})n[f][k]=(n[f][k]||"")>z[f][k]?n[f][k]:z[f][k]});
    for(const k in z.W||{}){const x=n.W[k],y=z.W[k];if(!x){n.W[k]=Object.assign({},y);continue}x.n=mx(x.n,y.n);x.dd=mx(x.dd,y.dd);x.s=x.s&&y.s?(x.s<y.s?x.s:y.s):(x.s||y.s);x.ld=(x.ld||"")>(y.ld||"")?x.ld:y.ld}});
  return n}
return {k:"mamnon-v1-",p:"mamnon-",gop:mergeS}})();

/* ===== 1c. Các lớp ===== */
  /* lớp 1/2/3/5/7: chép nguyên mergeDoc, applyRounds, applyDrills của lop-chung.js */
  var emptyL=function(){return {rounds:[],tests:[],drills:[],pref:{},resetAt:0}};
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
  if(rounds.length>4500){const old=rounds.splice(0,rounds.length-4200);base=applyRounds(clone(base),old);folded=old[old.length-1][0];base.at=Math.max(+base.at||0,folded);}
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
  /* --- lớp 6: chép merge của lop6.html (gộp như hai máy gộp nhau) --- */
  function norm6(o){o=clone(o)||{};['items','lessons','days','fixed','writings','devs'].forEach(function(k){if(!o[k]||typeof o[k]!=='object')o[k]={}});['tests','mistakes'].forEach(function(k){if(!Array.isArray(o[k]))o[k]=[]});return o}
  function mergeMap(a,b,better){var r={},k;for(k in a)r[k]=a[k];for(k in b)if(!(k in r)||better(b[k],r[k]))r[k]=b[k];return r}
  function byAt(x,y){return (x.at||0)-(y.at||0)}
  function mergeWrit(a,b){var r={},k;a=a||{};b=b||{};for(k in a)r[k]=a[k];
    for(k in b){var x=b[k],y=r[k];if(!y){r[k]=x;continue}var o=Object.assign({},(x.at||0)>(y.at||0)?x:y),gx=x.g,gy=y.g;
      var g=gx&&gy?(((gx.v||0)>(gy.v||0)||((gx.v||0)===(gy.v||0)&&(gx.at||0)>(gy.at||0)))?gx:gy):(gx||gy);if(g)o.g=g;else delete o.g;r[k]=o}return r}
  function trim6(X){if(X.mistakes.length>100)X.mistakes=X.mistakes.slice(-100);if(X.tests.length>600)X.tests=X.tests.slice(-600);
    var dk=Object.keys(X.days).sort();if(dk.length>800)dk.slice(0,dk.length-800).forEach(function(k){delete X.days[k]});
    var fx=Object.keys(X.fixed);if(fx.length>300)fx.sort(function(a,b){return X.fixed[a]-X.fixed[b]}).slice(0,fx.length-300).forEach(function(k){delete X.fixed[k]});return X}
  function merge6(A,B){A=norm6(A);B=norm6(B);var C={v:2,items:{},lessons:{},days:{},tests:[],mistakes:[],fixed:{},writings:{},devs:{}};
    var newer=(A.updatedAt||0)>=(B.updatedAt||0)?A:B;C.updatedAt=Math.max(A.updatedAt||0,B.updatedAt||0);C.last=newer.last||null;
    var cf=(A.cfgAt||0)>=(B.cfgAt||0)?A:B;C.name=cf.name;C.cfg=cf.cfg;C.cfgAt=cf.cfgAt||0;
    C.items=mergeMap(A.items,B.items,function(x,y){return (x.u||0)>(y.u||0)||((x.u||0)===(y.u||0)&&(x.n||0)>(y.n||0))});
    C.lessons=mergeMap(A.lessons,B.lessons,function(x,y){return (x.u||0)>(y.u||0)||((x.u||0)===(y.u||0)&&(x.h||'').length>(y.h||'').length)});
    var days={},k;for(k in A.days)days[k]=1;for(k in B.days)days[k]=1;
    for(k in days)C.days[k]=mergeMap(A.days[k]||{},B.days[k]||{},function(x,y){return (x.q||0)>(y.q||0)||((x.q||0)===(y.q||0)&&(x.s||0)>(y.s||0))});
    var seen={};C.tests=A.tests.concat(B.tests).filter(function(t){if(seen[t.id])return false;seen[t.id]=1;return true}).sort(byAt);
    C.fixed=mergeMap(A.fixed,B.fixed,function(x,y){return x>y});
    var toMap=function(arr){var m={};arr.forEach(function(x){m[x.sid]=x});return m};
    var ms=mergeMap(toMap(A.mistakes),toMap(B.mistakes),function(x,y){return (x.at||0)>(y.at||0)});
    C.mistakes=Object.keys(ms).map(function(s){return ms[s]}).filter(function(m){return !(C.fixed[m.sid]>=m.at)}).sort(byAt);
    C.writings=mergeWrit(A.writings,B.writings);C.devs=mergeMap(A.devs,B.devs,function(x,y){return (x.s||0)>(y.s||0)});
    var ea=+A.epoch||0,eb=+B.epoch||0;C.epoch=ea===eb?ea:Math.max(ea,eb)+1;   // hai bản khác epoch (đã xoá tiến độ sau lúc sao lưu): gộp rồi tăng epoch để máy khác nhận bản gộp
    return trim6(C)}
Object.assign(G,{mergeDoc,merge6});

/* ===== 1d. Nuôi thú: gộp ba bên (chuyển từ nuoithu.html) ===== */
/* ---------- gộp ba bên (sửa 0064, kiểm thử 60 ngày): bs = bản trên mạng lần đồng bộ trước của máy này, m = bản trên máy, t = bản trên mạng bây giờ.
   Số đếm (điểm lớn, xu đã tiêu, xu thắng, trận, thức ăn, mảnh rèn, cấp rèn, lượt chơi…) cộng phần tăng/giảm của cả hai bên;
   thời điểm lấy mới nhất; tên, phông, đồ đang đeo… bên nào đổi thì lấy bên đó; danh sách gộp không trùng. ---------- */
var MG_MAX={rv:1,ux:1,us:1,rkSh:1,t:1,fAt:1,hAt:1,dropT:1,seen:1,aws:1,hap:1,full:1,bsc:1,ba:1,laf:1},MG_MINE={lc:1,pity:1,xu0:1,sp:1,name:1,rs1121:1},MG_POS={n:1,s:1,shard:1};
/* 31/12/2026: hai máy cùng ghi một việc (cùng trao một rương, cùng đạt sao một cửa) thì lấy số lớn hơn, không cộng. mg: sổ các lần đã trao mảnh rèn {mã thưởng: số mảnh}, ruong.js ghi */
var MG_LON={mg:1,dropDay:1,bu:1,tds:1,pds:1,rkGot:1,g5:1};
function sameO(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function isO(x){return !!x&&typeof x==='object'&&!Array.isArray(x)}
function merge3(b,m,t){if(sameO(m,b))return t;if(sameO(t,b))return m;
  if(!isO(m)||!isO(t))return m;b=isO(b)?b:{};var o={},ks={};[b,m,t].forEach(function(z){Object.keys(z).forEach(function(k){ks[k]=1})});
  Object.keys(ks).forEach(function(k){var bv=b[k],mv=m[k],tv=t[k];
    if(k==='gw'){o[k]=Object.assign({},mv);Object.keys(tv||{}).forEach(function(d){o[k][d]=Math.max(+o[k][d]||0,+tv[d]||0)});return}   // dấu lần gửi của từng máy
    if(MG_LON[k]&&isO(mv)&&isO(tv)){o[k]=lonNhat(bv,mv,tv);return}
    if(sameO(mv,bv)){if(tv!==undefined)o[k]=tv;return}
    if(sameO(tv,bv)){if(mv!==undefined)o[k]=mv;return}
    if(typeof mv==='number'&&typeof tv==='number'){if(MG_MAX[k])o[k]=Math.max(mv,tv);else if(MG_MINE[k])o[k]=mv;else{var v=tv+mv-(typeof bv==='number'?bv:0);o[k]=MG_POS[k]?Math.max(0,v):v}return}
    if(Array.isArray(mv)&&Array.isArray(tv)){var seen={},u=[];tv.concat(mv).forEach(function(x){var j=JSON.stringify(x);if(!seen[j]){seen[j]=1;u.push(x)}});
      if(u.length&&Array.isArray(u[0])&&typeof u[0][0]==='number')u.sort(function(p,q){return p[0]-q[0]});o[k]=u.slice(-240);return}
    if(isO(mv)&&isO(tv)){o[k]=merge3(bv,mv,tv);return}
    if(mv!==undefined)o[k]=mv;else if(tv!==undefined&&!MG_MINE[k])o[k]=tv});
  return o}
/* 31/12/2026: máy tắt hay rớt mạng ngay sau khi kho đã nhận bản gửi thì máy chưa biết là đã nhận, lần sau cộng phần đó hai lần (điểm lớn, xu đã tiêu).
   Nay mỗi lần gửi đóng dấu gw[máy] = số lần gửi và giữ các bản vừa gửi: thấy dấu đó trên kho thì lấy bản đó làm mốc. rv: số lần bản thú được gửi lên, để biết bản nào mới hơn. */
G.thuGoc=(kid,r)=>{const b=(ls('thu_base_v1')||{})[kid]||null,g=((ls('thu_gui_v1')||{})[kid]||[]).find(x=>r&&r.gw&&r.gw[x.d]===x.w&&!(b&&b.gw&&b.gw[x.d]>=x.w));if(!g)return b;
  const a=ls('thu_base_v1')||{};a[kid]=J(g.js);ghiLs('thu_base_v1',a);return a[kid]};
G.thuDau=(kid,S,dev)=>{const w=Math.max(Date.now(),(+(S.gw||{})[dev]||0)+1);S.gw=Object.assign({},S.gw);S.gw[dev]=w;S.rv=(+S.rv||0)+1;const js=JSON.stringify(S),a=ls('thu_gui_v1')||{};a[kid]=[{d:dev,w,js}].concat(a[kid]||[]).slice(0,3);ghiLs('thu_gui_v1',a);return js};   /* giữ 3 bản: trang tải lại khi lần gửi trước còn trên đường */
G.thuCu=(r,b)=>((+r.adj||0)-(+b.adj||0))||((+r.rv||0)-(+b.rv||0));   /* >0: r mới hơn b (bố mẹ chỉnh hay khôi phục thì adj cao hơn) */
/* khoá bên nào vừa bỏ (sổ cắt bớt dòng cũ) thì bỏ luôn */
function lonNhat(b,m,t){var o={};b=isO(b)?b:{};Object.keys(t).concat(Object.keys(m)).forEach(function(k){if(o[k]!==undefined||(b[k]!==undefined&&(m[k]===undefined||t[k]===undefined)))return;
  o[k]=isO(m[k])&&isO(t[k])?lonNhat(b[k],m[k],t[k]):typeof m[k]==='number'&&typeof t[k]==='number'?Math.max(m[k],t[k]):m[k]!==undefined?m[k]:t[k]});return o}
/* 31/12/2026: hai máy cùng mở Nuôi thú khi có rương chờ thì cùng trao một phần mảnh rèn; gộp lại chỉ tính một lần (trước đây cộng đôi) */
function manhTrung(b,m,t,o){if(!isO(o)||typeof o.shard!=='number')return o;b=isO(b)?b:{};var x=0,bg=b.mg||{},mg=m.mg||{},tg=t.mg||{};
  Object.keys(mg).forEach(function(k){if(tg[k]&&!bg[k])x+=Math.min(mg[k],tg[k])});
  var h=Math.max(7,+b.rkSh||0),r=Math.min(+m.rkSh||0,+t.rkSh||0);if(r>h)x+=(r-h)*2;   /* thưởng lên cấp danh hiệu: 2 mảnh một cấp (rankShards, nuoithu.html) */
  if(x)o.shard=Math.max(0,o.shard-x);return o}
G.merge3=(b,m,t)=>sameO(m,t)?t:sameO(m,b)||sameO(t,b)?merge3(b,m,t):manhTrung(b,m,t,merge3(b,m,t));

/* ===== 2. Đọc, gộp, ghi trong một lần chốt ===== */
let nha=null;
/* kho và mã người dùng của kho; chưa có (mất mạng lúc mở) thì lần sau hỏi lại */
G.nha=async()=>{if(nha)return nha;const C=window.claude;if(!C||!C.use)return null;const [db,u]=await Promise.all([C.use('db'),C.use('user')]);if(!db||!u)return null;const uid=await u.id();return uid?nha={db,uid}:null};
const loiMang=()=>{const e=new Error('chưa nối được kho');e.code='unavailable';return e};
/* f(t): t.get(chỗ), t.set(chỗ, dữ liệu); đọc hết rồi mới ghi; f có thể được gọi lại khi máy khác vừa ghi chen */
G.tx=async(db,f)=>{if(!db){const h=await G.nha();if(!h)throw loiMang();db=h.db}if(navigator.onLine===false)throw loiMang();
  let run;if(db.tx)run=db.tx(f);
  else run=(async()=>{   /* bản thử: kho không có lệnh chốt một lần → đọc thẳng máy chủ rồi ghi */
    const W=[],R=x=>typeof x==='string'?db.doc(x):x,kq=await f({get:async x=>{let s=await R(x).get();if(s&&s.metadata&&s.metadata.fromCache)s=await R(x).get({source:'server'});if(s&&s.metadata&&s.metadata.fromCache)throw loiMang();return s},set:(x,v)=>W.push([R(x),v])});
    for(const [r,v] of W)await r.set(v);return kq})();
  let h;return Promise.race([run,new Promise((_,x)=>{h=setTimeout(()=>x(loiMang()),20000)})]).finally(()=>clearTimeout(h))};

/* dấu đã gửi của từng sổ trên máy này: khoá lưu → lúc sửa (upd) của bản đã nằm trên kho */
const DK='gop_gui_v1',dau=()=>{try{return JSON.parse(localStorage.getItem(DK)||'{}')||{}}catch(e){return {}}};
G.da=(k,u)=>{const a=dau();if(a[k]===u)return;a[k]=u;try{localStorage.setItem(DK,JSON.stringify(a))}catch(e){}};
G.chua=(k,u)=>!!u&&dau()[k]!==u;

/* ===== 3. Năm môn nhỏ ===== */
const nhoGui=async(mon,kid,S)=>{const M=NHO[mon],h=await G.nha();if(!h)throw loiMang();const u=S.upd,p='data/users/'+h.uid+'/'+M.p+kid;
  await G.tx(h.db,async t=>{const s=await t.get(p),d=s.exists?s.data()||{}:{},R=J(d.json),P=R?M.gop(S,R):S;if(R&&G.same(P,R))return;t.set(p,{upd:P.upd,json:JSON.stringify(P),t:Date.now()})});G.da(M.k+kid,u)};
/* hen(1) = gửi ngay; ve() = bấm 🏠: gửi nốt phần chưa gửi */
/* 31/12/2026: một máy mở hai thẻ (ứng dụng ngoài màn hình chính và Chrome dùng chung bộ nhớ): khac = phần thẻ kia vừa lưu; mỗi lần lưu, gửi thì gộp thêm phần đó, không đè mất */
G.may=(mon,kid,lay0,ms)=>{let T=null,ban=null,nua=false,khac=null;const K=NHO[mon].k+kid,lay=()=>khac?NHO[mon].gop(khac,lay0()):lay0(),con=()=>!!kid&&G.chua(K,lay().upd);
  if(kid)window.addEventListener('storage',e=>{const r=e.key===K&&J(e.newValue);if(r)khac=khac?NHO[mon].gop(khac,r):r});
  const gui=()=>{clearTimeout(T);T=null;if(ban){nua=true;return ban}
    ban=nhoGui(mon,kid,lay()).then(()=>true,()=>false).then(ok=>{ban=null;const n=nua;nua=false;if(ok&&n&&con())return gui();if(!ok&&!T)T=setTimeout(gui,20000)});return ban};
  window.addEventListener('online',()=>{if(con())gui()});
  return {hen:n=>{if(!kid)return;if(khac)try{localStorage.setItem(K,JSON.stringify(lay()))}catch(e){}clearTimeout(T);T=setTimeout(gui,n?200:ms||1500)},ve:()=>ban||con()?gui():Promise.resolve()}};

/* ===== Từ vựng: gửi một sổ (một loại dữ liệu của một bé), trả về bản trên kho sau khi gộp ===== */
const PHAN=60000;
/* 01/01/2027: máy tắt giữa lúc gửi (cách gửi cũ, từng phần một) để lại các phần khác giờ nhau mãi mãi, từ đó không máy nào gửi được nữa (lịch ôn của Thanh Nghị từ 27/12).
   Khác giờ mà vừa ghi trong 2 phút thì chờ máy kia ghi xong; lâu hơn mà ghép lại vẫn đọc được thì gộp như thường, lần ghi này chữa lại cả tài liệu. */
G.tvGui=(db,k,id,str,dev)=>G.tx(db,async t=>{const g='sync/'+id,s=await t.get(g);let cv=null,out=str,n=0,lech=false;
  if(s.exists){const d=s.data()||{};if(typeof d.v==='string')cv=d.v;else if(d.c){cv='';for(let i=0;i<d.c;i++){const x=await t.get(g+'~'+i),y=x.exists?x.data()||{}:{};if(typeof y.p!=='string')throw loiMang();if(d.t&&y.t&&y.t!==d.t){lech=true;if(Math.abs(Date.now()-Math.max(d.t,y.t))<120000)throw loiMang()}cv+=y.p}n=d.c}
    if(cv==null)throw loiMang();
    if(cv!==str){const a=J(cv),b=J(str);if(a==null||b==null)throw loiMang();const m=mergeKidVal(k,a,b);out=G.same(m,a)?cv:JSON.stringify(m)}}
  if(out!==cv||lech){const now=Date.now();n=0;if(out.length<=PHAN)t.set(g,{v:out,t:now,d:dev});
    else{n=Math.ceil(out.length/PHAN);for(let i=0;i<n;i++)t.set(g+'~'+i,{p:out.slice(i*PHAN,(i+1)*PHAN),t:now,d:dev});t.set(g,{c:n,t:now,d:dev})}}
  return {out,n}});
/* đưa bản đã gộp về máy; trong lúc gửi bé vừa làm thêm (bản trên máy đã khác bản đem gửi) thì gộp tiếp, không đè mất */
G.tvVe=(L,k,kid,gui,out)=>{const c=J(L.getItem(k))||{},m=JSON.stringify(c[kid]);if(m===out)return;c[kid]=m===gui||m===undefined?J(out):mergeKidVal(k,J(out),c[kid]);try{L.setItem(k,JSON.stringify(c))}catch(e){}};

/* ===== 4. Trang chính gửi bù ===== */
const ls=k=>{try{return J(localStorage.getItem(k))}catch(e){return null}},ghiLs=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const tep=()=>{try{const P=window.PORTAL;return P&&P.app?P.tep(P.app):''}catch(e){return ''}};   /* môn đang mở thì môn đó tự gửi */
const ids=()=>window.BANK&&BANK.KIDS?BANK.KIDS.map(k=>k.id):[];
/* danh sách sổ còn phần chưa gửi: [tệp của môn, việc gửi]. Chỉ so trên máy, không đọc kho */
function tim(){const L=[],K=ids(),B=window.BANK||{};
  const lh=ls('vocab_sync_lh')||{};
  TV_GOP.forEach(k=>{const o=ls(k);if(!o||typeof o!=='object')return;Object.keys(o).forEach(kid=>{if(!K.includes(kid)||o[kid]==null)return;const id=k+'.'+kid,s=JSON.stringify(o[kid]);if(strHash(s)===lh[id])return;
    L.push(['tuvung.html',async h=>{const r=await G.tvGui(h.db,k,id,s,'bu');if(tep()==='tuvung.html')return;G.tvVe(localStorage,k,kid,s,r.out);const m=ls('vocab_sync_lh')||{};m[id]=strHash(r.out);ghiLs('vocab_sync_lh',m)}])})});
  Object.keys(NHO).forEach(f=>K.forEach(kid=>{const S=ls(NHO[f].k+kid);if(S&&G.chua(NHO[f].k+kid,S.upd))L.push([f+'.html',()=>nhoGui(f,kid,S)])}));
  const lop=Object.assign({},B.PROG);['tinhnhanh','tinhnhanh-zin'].forEach(x=>lop[x]=[x,'vovui-'+x+'-sync-v4']);
  Object.keys(lop).forEach(a=>{const [doc,key]=lop[a],f=a.replace(/-.*/,'').replace('tinhnhanh','lop7')+'.html',S=ls(key),l=S&&S.L;if(!l||!((l.rounds||[]).length||(l.tests||[]).length||(l.drills||[]).length||l.resetAt||l.pref&&(l.pref.nameAt||l.pref.setAt)))return;
    L.push([f,async h=>{const N=await G.tx(h.db,async t=>{const p='data/users/'+h.uid+'/'+doc,s=await t.get(p),R=s.exists?J((s.data()||{}).json):null;if(!R||R.v!==4)return null;   /* chưa có bản mới trên kho: để môn đó tự chuyển đổi khi mở */
        const N=mergeDoc(R,l,null);t.set(p,{json:JSON.stringify(N),t:Date.now()});return N});
      if(!N||tep()===f)return;const c=ls(key);if(!c||!c.L)return;['rounds','tests','drills'].forEach(x=>{const co=new Set((l[x]||[]).map(r=>r[0]+'|'+r[1]));c.L[x]=(c.L[x]||[]).filter(r=>!co.has(r[0]+'|'+r[1]))});
      const q=c.L.pref||{},g=l.pref||{};if(q.nameAt&&q.nameAt<=(+g.nameAt||0)){delete q.name;delete q.nameAt}if(q.setAt&&q.setAt<=(+g.setAt||0)){delete q.settings;delete q.setAt}if(c.L.resetAt&&c.L.resetAt<=(+l.resetAt||0))c.L.resetAt=0;c.D=N;ghiLs(key,c)}])});
  ['lop6'].concat(B.PROG6||[]).forEach(x=>{const key='vo-on-luyen-'+x+'-v1',S=ls(key);if(!S||!G.chua(key,S.updatedAt))return;
    L.push(['lop6.html',async h=>{await G.tx(h.db,async t=>{const p='tien-do/'+(x==='lop6'?'hoc-sinh':x),s=await t.get(p),d=s.exists?s.data()||{}:{},R=J(d.json);let M=S;
        if(R){const a=+S.epoch||0,b=+R.epoch||0;if(b>a)return;M=a>b?S:merge6(S,R);if(G.same(Object.assign({},M,{updatedAt:0,last:0}),Object.assign(norm6(R),{updatedAt:0,last:0})))return}
        t.set(p,{json:JSON.stringify(M),at:Date.now(),by:'gui-bu'})});G.da(key,S.updatedAt)}])});
  const T=ls('thu_cung_v1')||{},TB=ls('thu_base_v1')||{};
  K.forEach(kid=>{const S=T[kid];if(!S||!S.sp||!TB[kid]||JSON.stringify(S)===JSON.stringify(TB[kid]))return;
    L.push(['nuoithu.html',async h=>{let M=null,js=null;await G.tx(h.db,async t=>{const p='thu-cung/'+kid,s=await t.get(p),r=s.exists?J((s.data()||{}).json):null;M=js=null;if(!r)return;const b=G.thuGoc(kid,r);if(sameO(S,r)){M=r;return}
        M=clone(sameO(r,b)?S:merge3(b,S,r));js=G.thuDau(kid,M,B.dev);t.set(p,{json:js,t:Date.now()})});
      if(!M||tep()==='nuoithu.html')return;const c=ls('thu_cung_v1')||{},b=ls('thu_base_v1')||{};c[kid]=sameO(c[kid],S)?M:merge3(S,c[kid],M);b[kid]=js?J(js):M;ghiLs('thu_cung_v1',c);ghiLs('thu_base_v1',b)}])});
  return L}
let chay=false,hen=0,lui=30000;
G.bu=async()=>{clearTimeout(hen);if(chay||navigator.onLine===false)return;chay=true;let hong=0;
  try{const L=tim().filter(x=>x[0]!==tep());if(L.length){const h=await G.nha();if(!h)hong=1;else for(const x of L){if(x[0]===tep())continue;try{await x[1](h)}catch(e){hong++;if(e&&e.code==='unavailable')break;console.warn('gửi bù',x[0],e)}}}}catch(e){hong++}
  chay=false;if(hong){hen=setTimeout(G.bu,lui);lui=Math.min(lui*2,600000)}else lui=30000};
G.tim=tim;
window.addEventListener('load',()=>{setTimeout(G.bu,2500)});
window.addEventListener('online',()=>{lui=30000;clearTimeout(hen);hen=setTimeout(G.bu,1500)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){clearTimeout(hen);hen=setTimeout(G.bu,3000)}});

/* ===== 5. Đối soát mỗi ngày (anh chọn 30/12/2026): bản chụp tự động đã đọc sẵn cả kho nên không tốn thêm lượt đọc =====
   soTom: các con số chỉ có tăng của từng bạn, điểm các tuần đã chốt. soLech: so với lần chụp trước, trả về những chỗ bị giảm, bị đổi, bị thưởng trùng. */
const MUC={dongK:'số dòng thưởng một lần trong sổ sao, xu',tu:'số từ đã học',on:'số từ trong lịch ôn',ngay:'số ngày có học tiếng Anh',lt:'số bài Luyện thêm',lop:'số lượt học môn lớp',thi:'số bài kiểm tra môn lớp',tnc:'số câu Toán nâng cao đã gặp',ts:'số bài Tủ sách',ls:'số bài Lịch sử',vt:'số ván Vua tiếng Việt',mn:'số từ, chữ, số ở Vườn ươm',lon:'điểm lớn của thú',tieu:'xu thú đã tiêu'};
G.soTom=(D,at)=>{const B=window.BANK,R={at,k:{},w:{}},u='data/users/gia-dinh/',co=x=>Object.keys(x||{}).length,jd=p=>J((D[p]||{}).json);
  const tv=(k,kid)=>{const p='sync/'+k+'.'+kid,x=D[p];if(!x)return null;let s=x.v;if(typeof s!=='string'){s='';for(let i=0;i<(+x.c||0);i++){const y=D[p+'~'+i];if(!y)return null;s+=y.p}}return J(s)};
  const so={};Object.keys(D).forEach(p=>{const m=/^bankx\/([^/]+)\/e\//.exec(p);if(m)(so[m[1]]=so[m[1]]||[]).push(D[p]);const w=/^league\/(\d{4}-\d\d-\d\d)$/.exec(p);if(w&&D[p].s){R.w[w[1]]=D[p].s;if(D[p].lai)(R.lai=R.lai||{})[w[1]]=D[p].lai}});
  B.KIDS.forEach(k=>{const id=k.id,o=R.k[id]={},E=(so[id]||[]).filter(e=>e&&!e.vo);const E0=E.filter(e=>!e.key);o.dong=E0.length;o.cu=E0.map(e=>+e.t||0);o.dongK=E.length-E0.length;   /* dòng có key: mã cố định, máy cũ ghi lại thì chỉ đổi giờ nên đếm theo tổng */
    const key={};E.forEach(e=>{if(e.key&&!e.void)(key[e.key]=key[e.key]||[]).push(e)});o.trung=Object.keys(key).filter(x=>key[x].length>1).map(x=>[Math.max(...key[x].map(e=>+e.t||0)),String(key[x][0].r||x).slice(0,80)]);
    const st=tv('vocab_stars_v1',id);if(st&&Array.isArray(st.led)){o.sao=ledSum(st.led)+(+st.cv||0);o.led=st.led.map(e=>[+e.t||0,+e.v||0]);o.xoa=(st.del||[]).length}
    const t=tv('vocab_progress_v1',id),on=tv('vocab_srs_v1',id),da=tv('vocab_daily_v1',id),lt=tv('vocab_practice_log_v1',id);if(t!=null)o.tu=+t||0;if(on)o.on=co(on);if(da)o.ngay=co(da.days);if(lt)o.lt=Math.min(lt.length,5900);
    if(k.app==='lop6'){const x=jd('tien-do/'+(k.store||'hoc-sinh'));if(x){o.lop=co(x.lessons);o.moc=+x.epoch||0}}
    else{const g=B.PROG[k.store||k.app],x=g&&jd(u+g[0]);if(x&&x.v===4){const b=x.base||{};o.lop=(+b.rounds||0)+(x.rounds||[]).length;if(!x.testsFoldedUpTo)o.thi=(x.tests||[]).length;o.moc=+x.resetAt||0}}
    const a=jd(u+'tnc-'+id),b=jd(u+'tusach-'+id),c=jd(u+'lichsu-'+id),v=jd(u+'vuatv-'+id),m=jd(u+'mamnon-'+id),h=jd('thu-cung/'+id);
    if(a)o.tnc=co(a.seen);if(b)o.ts=co(b.u);if(c)o.ls=co(c.b);if(v)o.vt=+v.n||0;if(m)o.mn=co(m.L)+co(m.N)+co(m.W);if(h&&h.sp){o.lon=(+h.base||0)+(+h.grow||0);o.tieu=+h.xuSpent||0;o.adj=+h.adj||0}});return R};
G.soLech=(T,N)=>{const L=[],ten=w=>{const a=w.split('-');return +a[2]+'/'+ +a[1]};
  Object.keys(T.k).forEach(id=>{const a=T.k[id],b=N.k[id];if(!b)return;const bao=x=>L.push([id,x]);
    Object.keys(MUC).forEach(m=>{if(a[m]==null)return;if((m==='lop'||m==='thi')&&a.moc!==b.moc)return;if((m==='lon'||m==='tieu')&&a.adj!==b.adj)return;const y=b[m]==null?0:b[m];if(y<a[m])bao(MUC[m]+' giảm từ '+a[m]+' còn '+y)});
    const cu=b.cu.filter(t=>t<=T.at).length;if(cu<a.dong)bao('số dòng cũ trong sổ sao, xu giảm từ '+a.dong+' còn '+cu);
    if(a.sao!=null&&b.sao!=null&&a.xoa===b.xoa){const them=b.led.reduce((x,e)=>e[0]>T.at?x+e[1]:x,0);if(b.sao<a.sao+them)bao('sao Từ vựng hụt '+(a.sao+them-b.sao)+' (đáng lẽ '+(a.sao+them)+', nay '+b.sao+')')}
    b.trung.forEach(x=>{if(x[0]>T.at)bao('một phần thưởng ghi hai lần: '+x[1])})});
  Object.keys(T.w).forEach(w=>{const a=T.w[w],b=N.w[w]||{};const lai=(N.lai||{})[w]||{};   /* lai: bài gửi muộn nên tính lại, điểm tăng là đúng (thidua.js tinhLai) */
    Object.keys(a).forEach(id=>{if((+a[id]||0)!==(+b[id]||0)&&!(lai[id]!=null&&+b[id]>+a[id]))L.push([id,'điểm cúp tuần '+ten(w)+' đã chốt bị đổi từ '+(+a[id]||0)+' thành '+(+b[id]||0)])})});return L};
/* phần cất lại cho lần sau: bỏ danh sách dài */
G.soGon=R=>{const o=clone(R);Object.values(o.k).forEach(x=>{delete x.cu;delete x.led;delete x.trung});return o};
})();
