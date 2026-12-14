/* ===== 💬 Nhóm chat (Sân chơi chung thành nhóm chat, anh yêu cầu 14/12/2026) =====
   - Đám mây tím nổi ở mọi màn của bé (trang của bé và các ứng dụng học), chấm đỏ đếm tin mới; kéo sang mép khác được, tự né nút học,
     ẩn khi đang chơi Thủ thành / Phi đội / đấu thú và khi bé đang gõ ở ô khác.
   - Bấm đám mây: khung chat mở đè lên màn đang học (không rời bài). Hàng hình tròn: 👥 Cả nhóm + từng bạn (chat riêng).
   - Người lớn và các bé chung một nhóm, chat riêng với nhau được (anh đổi 14/12/2026). Bạn đang nghỉ ngơi không hiện.
   - Đọc lúc nào cũng được; gửi khi xong bài tiếng Anh chính hôm nay (Sam, Soo: xong 4 trạm Vườn ươm; người lớn: từ mới + ôn tập),
     từ 6:00 đến 22:00, 10 câu/ngày tính chung nhóm và riêng. Không còn thách đấu.
   - 📣 Bản tin tự động hiện xen trong Cả nhóm.
   Làm mới hoàn toàn (anh dặn bỏ hết mã Sân chơi cũ); dữ liệu Sân chơi cũ (sanchoi/tin, _cfg, dem_, on, tran, moc_) để nguyên, không dùng nữa.
   Kho (dưới families/<mã>/): sanchoi/cfg_chat (bố mẹ: on, khoa, msg) · sanchoi/nhom_be/m/<mã> (nhóm chung của cả nhà + bản tin + lời nhắn bố mẹ)
     · sanchoi/nhom_nl/m (nhóm người lớn cũ, bỏ từ 14/12) · sanchoi/rg/<bé1-bé2>/<mã> (chat riêng, {k,to,x,t,ty:'rg'})
     · sanchoi/hop/<bé nhận>/<bé gửi> {t} (báo có tin riêng mới) · sanchoi/demc_<bé> (số câu hôm nay) · sanchoi/mo/k/<bé> (đang mở app)
     · sanchoi/mocc_<bé> (mốc bản tin). ===== */
(function(){
'use strict';
if(window.GCHAT)return;
var MAX=10,CLOSE_H=22,OPEN_H=6,BEAT_MS=60000,ONLINE_MS=150000;
var $=function(id){return document.getElementById(id)};
function B(){return window.BANK}
function T(){return window.THIDUA}
function esc(x){return String(x==null?'':x).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function pad(n){return String(n).padStart(2,'0')}
function ymd(d){d=d||new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function today(){return ymd()}
function hm(t){var d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())}
function lsGet(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v==null?d:v}catch(e){return d}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function kid(id){var b=B();return (b&&b.kid&&b.kid(id))||{id:id,name:id,color:'#64748B',soft:'#F1F5F9',av:'🙂'}}
function isNL(id){var b=B();return !!(b&&b.nl&&b.nl(id))}
function isMN(id){var b=B();return !!(b&&b.mn&&b.mn(id))}
function nm(id){return id==='_pm'?'Bố mẹ':kid(id).name}
function picOf(id,sz){if(id==='_pm')return '📢';try{var t=T();if(t&&t.pet){var p=t.pet(id);if(p&&p.i>=1)return t.picOf(p.e,sz||'34px')}}catch(e){}return esc(kid(id).av||'🙂')}
/* người lớn: gọi "bạn" thay "con" */
function vo(x){return isNL(KID)?String(x).replace(/\bCon\b/g,'Bạn').replace(/\bcon\b/g,'bạn'):x}
function grpCol(id){return 'sanchoi/nhom_be/m'}   /* 14/12/2026 anh đổi: người lớn và các bé chung một nhóm */
function pairOf(a,b){return [a,b].sort().join('-')}
/* mọi người cùng một nhóm (người lớn và các bé, anh đổi 14/12/2026); bạn đang nghỉ ngơi không hiện */
function friends(){var b=B(),L=(b&&b.KIDS)||[];return L.filter(function(k){return k.id!==KID&&!(b.resting&&b.resting(k.id))})}

/* ---------- ai đang học trên máy này ---------- */
function who(){var P=window.PORTAL||{};if(P.parent)return null;
  if(P.app)return P.kid||null;
  var pk=$('pKid');if(pk&&!pk.classList.contains('hide')&&P.kid)return P.kid;   /* trang của bé (openKid đặt PORTAL.kid) */
  return null}

/* màn hình chính (chọn người học): đám mây vẫn hiện, bấm thì chọn tên rồi vào trò chuyện (anh yêu cầu 14/12/2026) */
function atHome(){var P=window.PORTAL||{};if(P.parent||P.app)return false;var w=$('pWho');return !!(w&&!w.classList.contains('hide')&&w.offsetParent!==null)}
function homeKids(){return [].slice.call(document.querySelectorAll('#pWho .whoBtn')).filter(function(b){return b.offsetParent!==null}).map(function(b){var id=[].slice.call(b.classList).filter(function(c){return c!=='whoBtn'&&kid(c).name!==c})[0];return id?{id:id,b:b}:null}).filter(Boolean)}
var PEND=null;
function pickOpen(){host();var p=$('gcPan'),L=homeKids();OPEN=false;p.classList.remove('gc-hide');$('gcBack').classList.remove('gc-hide');p.dataset.pick='1';
  p.innerHTML='<div class="gc-ph"><span class="ic">💬</span><b>Trò chuyện</b><button type="button" class="gc-x" id="gcX" aria-label="Đóng">✕</button></div>'+
    '<div class="gc-sub">👋 Ai muốn trò chuyện? Bấm vào tên mình nhé!</div><div class="gc-pick">'+L.map(function(o){return '<button type="button" data-pk="'+esc(o.id)+'" style="--fc:'+esc(kid(o.id).color||'#64748B')+'"><span class="im">'+picOf(o.id,'44px')+'</span>'+esc(kid(o.id).name)+'</button>'}).join('')+'</div>';
  $('gcX').onclick=pickClose;
  p.querySelector('.gc-pick').onclick=function(e){var b=e.target.closest('[data-pk]');if(!b)return;var o=L.filter(function(x){return x.id===b.dataset.pk})[0];pickClose();if(!o)return;PEND={id:o.id,t:Date.now()};o.b.click()}}
function pickClose(){var p=$('gcPan');if(p){p.classList.add('gc-hide');p.innerHTML='';delete p.dataset.pick}var b=$('gcBack');if(b)b.classList.add('gc-hide')}
/* lời nhắc nhỏ cạnh đám mây: thỉnh thoảng "Khung chat đây", có tin mới thì báo */
var TIP={next:Date.now()+4000,n:0};
function tipShow(t){var h=$('gcTip'),b=$('gcBub');if(!h||!b||b.classList.contains('off'))return;h.textContent=t;var left=NOW.x+31>vw()/2;
  h.style.top=(NOW.y+14)+'px';h.style.left=left?'':(NOW.x+70)+'px';h.style.right=left?(vw()-NOW.x+8)+'px':'';h.classList.add('on');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');clearTimeout(TIP.h);TIP.h=setTimeout(function(){h.classList.remove('on')},4500)}
function tipTick(){var b=$('gcBub');if(!b||b.classList.contains('off'))return;var n=KID?unreadAll():0;
  if(n>TIP.n){TIP.n=n;tipShow(n>1?'💬 Có '+n+' tin mới!':'💬 Có tin mới!');TIP.next=Date.now()+240000;return}TIP.n=n;
  if(Date.now()>TIP.next){TIP.next=Date.now()+240000;tipShow('Khung chat đây 💬')}}

/* ---------- điều kiện gửi ---------- */
function hourOpen(){var h=new Date().getHours();return h>=OPEN_H&&h<CLOSE_H}
/* xong bài tiếng Anh chính hôm nay: bé = 4 việc tiếng Anh của Nhiệm vụ; Sam, Soo = 4 trạm Vườn ươm; người lớn = từ mới + ôn tập */
function enOK(id){var t=T(),L=(t&&t.tasks&&t.data&&t.data())?t.tasks(id):[];
  L=L.filter(function(x){return !x.bonus&&(isNL(id)?(x.ic==='📘'||x.ic==='🔁'):isMN(id)?x.app==='mamnon':x.app==='tuvung')});
  return !!L.length&&L.every(function(x){return x.n>=x.of})}
function missionDone(id){var t=T(),L=(t&&t.tasks)?t.tasks(id).filter(function(x){return !x.bonus}):[];return !!L.length&&L.every(function(x){return x.n>=x.of})}

/* ---------- trạng thái ---------- */
var KID=null,DB=null,CFG={},GM=[],PM={},HOP={},ON={},DEM={d:'',n:0},VIEW='g',OPEN=false,UNS=[],PUNS=null,SEEN={},SENDING=false,BEAT=null,ONQ=0;
function seenAll(){return lsGet('gc_seen_v1',{})}
function seenLoad(){var a=seenAll();SEEN=a[KID]||{};
  if(SEEN.g==null)SEEN.g=Date.now()-864e5}   /* lần đầu: tin trong 24 giờ */
function seenSave(){var a=seenAll();a[KID]=SEEN;lsSet('gc_seen_v1',a)}
function grpShown(){return GM.filter(function(m){return !m.an&&m.x&&(m.ty==='tin'||m.ty==='bt'||m.k==='_pm')}).sort(function(a,b){return a.t-b.t})}
function pvShown(f){return (PM[f]||[]).filter(function(m){return !m.an&&m.x}).sort(function(a,b){return a.t-b.t})}
function unreadG(){return GM.filter(function(m){return !m.an&&m.x&&m.k!==KID&&m.t>(SEEN.g||0)}).length}
function unreadP(f){var h=+HOP[f]||0;return h>(+SEEN[f]||0)}
function unreadAll(){var n=unreadG();friends().forEach(function(k){if(unreadP(k.id))n++});return n}
function used(){var d=today(),n=DEM.d===d?+DEM.n||0:0,l=lsGet('gc_dem_v1',{})[KID];if(l&&l.d===d)n=Math.max(n,+l.n||0);
  var mine=GM.filter(function(m){return m.k===KID&&m.ty==='tin'&&ymd(new Date(m.t))===d}).length;
  Object.keys(PM).forEach(function(f){mine+=PM[f].filter(function(m){return m.k===KID&&ymd(new Date(m.t))===d}).length});
  return Math.max(n,mine)}
function left(){return Math.max(0,MAX-used())}
/* lý do chưa gửi được: [chữ, loại] (loại 'en' = chưa xong tiếng Anh, hiện nút vào học) */
function sendLock(){if(CFG.on===false)return ['🔒 Bố mẹ đang tạm đóng phần trò chuyện.'+(CFG.msg?' '+CFG.msg:''),''];
  if(CFG.khoa&&CFG.khoa[KID])return ['🔒 Bố mẹ đang tạm khóa phần trò chuyện của con.',''];
  if(!hourOpen())return ['🌙 Con đọc tin thoải mái nhé! Gửi tin từ 6 giờ sáng đến 22 giờ.',''];
  var t=T();if(!(t&&t.data&&t.data()))return ['⏳ Đang tải dữ liệu học…',''];
  if(!enOK(KID))return [isMN(KID)?'📖 Con xem tin thoải mái nhé! Xong 4 trạm Vườn ươm hôm nay là gửi được '+MAX+' câu.':'📖 Con đọc tin thoải mái nhé! Xong bài tiếng Anh hôm nay là gửi được '+MAX+' câu.','en'];
  if(!left())return ['✅ Con đã gửi đủ '+MAX+' câu hôm nay rồi. Mai trò chuyện tiếp nhé!',''];
  return null}

/* ---------- lọc lời lẽ: chặn từ chưa đẹp, số điện thoại, đường link ---------- */
var BAD=['đm','dm','đmm','dmm','đcm','dcm','đkm','dkm','vcl','vkl','vl','vãi','cc','clgt','cmm','đéo','đếch','địt','dit','lồn','lon me','cặc','buồi','đĩ','điếm','ngu','ngu như','óc chó','chó chết','con chó','thằng chó','đồ chó','khốn','khốn nạn','mẹ mày','bố mày','cha mày','cút','câm mồm','im mồm','ngậm mồm','đồ ngốc','thằng ngốc','đần','đần độn','ngu ngốc','xấu xí','béo ú','ghét mày','đồ điên','thằng điên','mất dạy','láo','chửi','fuck','shit','stupid','idiot','bitch','dumb','loser'];
function norm(s){return ' '+String(s).toLowerCase().replace(/[.,!?;:"'()\[\]{}…*_~\-+=/\\|<>]+/g,' ').replace(/\s+/g,' ').trim()+' '}
function bad(x){var s=norm(x);for(var i=0;i<BAD.length;i++)if(s.indexOf(' '+BAD[i]+' ')>=0)return 'Câu này có từ chưa đẹp. Con sửa lại cho lịch sự nhé! 🌸';
  if(/https?:|www\.|\.com|\.vn|@/i.test(x))return 'Không gửi đường link hay địa chỉ thư nhé.';
  if(/\d[\d\s.\-]{6,}\d/.test(x))return 'Không gửi số điện thoại nhé.';
  return ''}
function clean(x){return String(x||'').replace(/\s+/g,' ').trim().slice(0,100)}
function toast(t,ms){var o=document.querySelector('.gc-toast');if(o)o.remove();var e=document.createElement('div');e.className='gc-toast';e.textContent=vo(t);document.body.appendChild(e);setTimeout(function(){e.remove()},ms||2800)}
function sayIt(x){x=String(x).replace(/[\u{1F300}-\u{1FAFF}☀-➿]/gu,'');if(window.GIONG){GIONG.say(x,{lang:'vi',rate:.95});return}
  try{var v=(speechSynthesis.getVoices()||[]).filter(function(z){return /^vi(-|_|$)/i.test(z.lang)})[0];if(!v)return;var u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.rate=.95;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

/* ---------- gửi ---------- */
async function send(x){x=clean(x);if(!x||SENDING||!KID)return;var lk=sendLock();if(lk){toast(lk[0]);return}
  var b=bad(x);if(b){toast(b,3500);return}
  if(!DB){toast('Chưa kết nối mạng, con thử lại sau nhé.');return}
  SENDING=true;var me=KID,t=Date.now(),id=t+'_'+me,f=VIEW,n=used()+1,m,path;
  if(f==='g'){m={k:me,x:x,t:t,ty:'tin'};path=grpCol(me)+'/'+id;GM.push(Object.assign({id:id},m))}
  else{m={k:me,to:f,x:x,t:t,ty:'rg'};path='sanchoi/rg/'+pairOf(me,f)+'/'+id;(PM[f]=PM[f]||[]).push(Object.assign({id:id},m))}
  DEM={d:today(),n:n};var a=lsGet('gc_dem_v1',{});a[me]=DEM;lsSet('gc_dem_v1',a);
  var inp=$('gcIn');if(inp)inp.value='';renderPanel();
  try{await DB.doc(path).set(m);if(f!=='g')await DB.doc('sanchoi/hop/'+f+'/'+me).set({t:t});await DB.doc('sanchoi/demc_'+me).set(DEM)}catch(e){toast('Gửi chưa được, mạng yếu. Con thử lại nhé.')}
  SENDING=false;try{var bk=B();if(bk&&bk.log)bk.log(me,'chat',f==='g'?'💬 Nhóm chat: '+x:'💬 Riêng với '+nm(f)+': '+x,{app:'sanchoi'})}catch(e){}}

/* ---------- 🎤 nói để chuyển thành chữ ---------- */
var DIC=null,REC=null,MICON=false;
function micSet(on){MICON=on;var b=$('gcMic');if(b){b.classList.toggle('on',on);b.textContent=on?'⏹️':'🎤'}}
function micTip(){toast('🎤 Con bấm vào ô viết, rồi bấm nút micro trên bàn phím (cạnh phím cách) và nói nhé. Nói xong bấm Gửi.',5000);var i=$('gcIn');if(i)i.focus()}
function micStart(){var inp=$('gcIn');if(!inp)return;if(MICON){try{if(REC)REC.stop();if(DIC)DIC.stop().catch(function(){})}catch(e){}micSet(false);return}
  var base=inp.value?inp.value+' ':'',SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(DIC){var p;try{p=DIC.start()}catch(e){p=Promise.reject(e)}micSet(true);Promise.resolve(p).catch(function(){micSet(false);if(SR)srStart(base);else micTip()});return}
  if(SR){srStart(base);return}
  micTip()}
function srStart(base){var inp=$('gcIn'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,fin='';
  try{REC=new SR();REC.lang='vi-VN';REC.interimResults=true;REC.continuous=false;
    REC.onresult=function(ev){var tmp='';for(var i=ev.resultIndex;i<ev.results.length;i++){var r=ev.results[i];if(r.isFinal)fin+=r[0].transcript;else tmp+=r[0].transcript}inp.value=clean(base+fin+tmp)};
    REC.onerror=function(ev){micSet(false);if(ev&&/not-allowed|service-not-allowed|audio-capture/.test(ev.error||''))micTip()};
    REC.onend=function(){micSet(false)};REC.start();micSet(true)}catch(e){micSet(false);micTip()}}
function dicInit(){try{var use=(window.HTC&&HTC.use)||(window.claude&&claude.use);if(!use||DIC)return;Promise.resolve(use('dictation')).then(function(d){DIC=d||null;if(!DIC)return;
  var inp=function(){return $('gcIn')};
  DIC.onPartial(function(o){var i=inp();if(i){if(!i.dataset.b)i.dataset.b=i.value?i.value+' ':'';i.value=clean(i.dataset.b+(o&&o.text||''))}});
  DIC.onFinal(function(o){var i=inp();if(i){var b0=i.dataset.b!=null?i.dataset.b:(i.value?i.value+' ':'');i.value=clean(b0+(o&&o.text||''));i.dataset.b=i.value+' '}});
  DIC.onState(function(o){if(o&&o.state==='listening')micSet(true);else{micSet(false);var i=inp();if(i)delete i.dataset.b}})}).catch(function(){})}catch(e){}}

/* ---------- giao diện ---------- */
var CSS='#gcHost{font-family:Nunito,system-ui,-apple-system,sans-serif;color:#1E293B}#gcHost *{box-sizing:border-box}#gcHost button{font-family:inherit;touch-action:manipulation;cursor:pointer}'+
'.gc-bub{position:fixed;z-index:880;width:62px;height:62px;border:0;padding:0;background:transparent;filter:drop-shadow(0 6px 10px rgba(79,70,229,.45));transition:top .35s ease,left .35s ease,opacity .2s;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}'+
'.gc-bub svg{width:62px;height:62px;display:block}.gc-bub.drag{transition:none;filter:drop-shadow(0 10px 16px rgba(79,70,229,.55));transform:scale(1.08)}.gc-bub.off{opacity:0;pointer-events:none}.gc-bub.hop svg{animation:gcHop .9s ease 2}@keyframes gcHop{30%{transform:translateY(-10px) scale(1.08)}60%{transform:translateY(0) scale(.96)}}'+
'.gc-bub .gc-dot{position:absolute;top:-2px;right:-2px;min-width:24px;height:24px;padding:0 6px;border-radius:12px;background:#EF4444;color:#fff;font-weight:900;font-size:14px;line-height:20px;border:2px solid #fff;text-align:center}.gc-bub .gc-dot:empty{display:none}'+
'.gc-tip{position:fixed;z-index:881;background:#fff;color:#5B21B6;border:2.5px solid #A78BFA;border-radius:16px;padding:7px 12px;font-weight:900;font-size:15px;white-space:nowrap;box-shadow:0 6px 16px rgba(79,70,229,.25);opacity:0;transform:scale(.8);pointer-events:none;transition:opacity .25s,transform .25s}.gc-tip.on{opacity:1;transform:scale(1)}'+
'.gc-pick{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;padding:14px;align-content:start;background:#FAFAFF}'+
'.gc-pick button{min-height:110px;border-radius:20px;border:3px solid var(--fc);background:#fff;font-weight:900;font-size:17px;color:#1E293B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}.gc-pick .im{font-size:40px;line-height:1}.gc-pick .im img{width:52px!important;height:52px!important;object-fit:contain}'+
'.gc-back{position:fixed;inset:0;z-index:899;background:rgba(15,23,42,.35)}'+
'.gc-pan{position:fixed;z-index:900;background:#fff;display:flex;flex-direction:column;overflow:hidden;box-shadow:-8px 0 30px rgba(0,0,0,.25);top:0;right:0;bottom:0;width:min(430px,100vw);border-radius:22px 0 0 22px}'+
'.gc-hide{display:none!important}'+
'.gc-ph{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 12px 8px 14px;background:linear-gradient(135deg,#7C3AED,#6366F1);color:#fff;flex:none}'+
'.gc-ph b{font-size:21px;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.gc-ph .ic{font-size:26px}'+
'.gc-x{flex:none;width:46px;height:46px;border-radius:50%;border:0;background:rgba(255,255,255,.22);color:#fff;font-size:22px;font-weight:900}'+
'.gc-strip{flex:none;display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:10px 8px 6px;background:#F5F3FF;border-bottom:1px solid #E9E5FF;scrollbar-width:thin}'+
'.gc-av{flex:none;width:64px;border:0;background:transparent;padding:0;text-align:center;font-size:12.5px;font-weight:800;color:#475569;position:relative;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.gc-av .im{display:flex;width:52px;height:52px;margin:0 auto 3px;border-radius:50%;align-items:center;justify-content:center;font-size:27px;background:#fff;border:3px solid #E2E8F0;position:relative;overflow:hidden}'+
'.gc-av .im img{width:44px!important;height:44px!important;object-fit:contain}'+
'.gc-av.sel{color:#5B21B6}.gc-av.sel .im{border-color:#7C3AED;box-shadow:0 0 0 3px #DDD6FE}'+
'.gc-av .g{position:absolute;top:38px;left:44px;width:14px;height:14px;border-radius:50%;background:#22C55E;border:2px solid #fff}'+
'.gc-av .d{position:absolute;top:0;left:42px;min-width:20px;height:20px;padding:0 5px;border-radius:10px;background:#EF4444;color:#fff;font-size:11.5px;font-weight:900;line-height:16px;border:2px solid #fff}'+
'.gc-sub{flex:none;font-size:13.5px;font-weight:800;color:#6D28D9;background:#F5F3FF;padding:5px 14px 7px;border-bottom:1px solid #EEE}'+
'.gc-list{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:10px 10px 12px;display:flex;flex-direction:column;gap:8px;background:#FAFAFF}'+
'.gc-list>:first-child{margin-top:auto}'+
'.gc-empty{margin:auto;text-align:center;color:#64748B;font-weight:700;font-size:16.5px;padding:20px}'+
'.gc-day{align-self:center;font-size:12.5px;font-weight:800;color:#64748B;background:#E2E8F0;border-radius:999px;padding:3px 12px}'+
'.gc-m{display:flex;gap:7px;align-items:flex-end;max-width:90%}'+
'.gc-m .a{flex:none;width:38px;height:38px;border-radius:50%;background:#fff;border:2.5px solid var(--fc);display:flex;align-items:center;justify-content:center;font-size:20px;overflow:hidden}.gc-m .a img{width:32px!important;height:32px!important;object-fit:contain}'+
'.gc-m .bx{background:#fff;border:1.5px solid #E5E7EB;border-radius:16px 16px 16px 5px;padding:6px 11px 7px;font-size:17px;line-height:1.35;overflow-wrap:anywhere}'+
'.gc-m .bx small{display:block;font-size:12.5px;font-weight:900;color:var(--fc)}.gc-m .bx time{color:#94A3B8;font-size:11.5px;font-weight:700;margin-left:6px;white-space:nowrap}'+
'.gc-m .say{flex:none;align-self:center;border:0;background:transparent;font-size:19px;min-width:40px;min-height:40px;padding:0;opacity:.75}'+
'.gc-m.me{align-self:flex-end;flex-direction:row-reverse}.gc-m.me .bx{background:#7C3AED;color:#fff;border-color:#7C3AED;border-radius:16px 16px 5px 16px}.gc-m.me .bx time{color:#DDD6FE}'+
'.gc-bt{align-self:center;max-width:94%;display:flex;gap:9px;align-items:center;background:linear-gradient(135deg,#FEF9C3,#FDE68A);border:2px solid #FACC15;border-radius:16px;padding:7px 12px;font-weight:800;font-size:15.5px;line-height:1.35}'+
'.gc-bt .ic{font-size:26px;flex:none;line-height:1}.gc-bt .ic img{width:40px;height:40px;object-fit:contain}.gc-bt time{display:block;font-size:11.5px;color:#92400E;font-weight:700}'+
'.gc-bt.pm{background:linear-gradient(135deg,#E0E7FF,#C7D2FE);border-color:#818CF8}.gc-bt.pm time{color:#3730A3}'+
'.gc-cnt{flex:none;display:flex;justify-content:space-between;gap:8px;padding:6px 12px;font-weight:800;font-size:14px;color:#4338CA;background:#EEF2FF}.gc-cnt span+span{color:#64748B;font-weight:700}'+
'.gc-qk{flex:none;display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch;padding:7px 10px 4px;scrollbar-width:none;background:#fff}.gc-qk::-webkit-scrollbar{display:none}'+
'.gc-qk button{flex:none;min-height:42px;border-radius:999px;border:2px solid #E0E7FF;background:#F8FAFF;color:#3730A3;font-weight:800;font-size:15px;padding:3px 13px;white-space:nowrap}.gc-qk button.em{font-size:21px;padding:2px 11px}'+
'.gc-cmp{flex:none;display:flex;gap:8px;align-items:center;padding:7px 10px calc(10px + env(safe-area-inset-bottom));background:#fff;border-top:1px solid #EEE}'+
'.gc-cmp input{flex:1;min-width:0;min-height:50px;border-radius:999px;border:2.5px solid #E2E8F0;font:inherit;font-size:17px;padding:6px 16px;color:#1E293B;background:#fff}.gc-cmp input:focus{outline:none;border-color:#7C3AED}'+
'.gc-cmp .mic{flex:none;width:50px;height:50px;border-radius:50%;border:0;background:#EEF2FF;font-size:23px}.gc-cmp .mic.on{background:#DB2777;animation:gcPulse 1s infinite}@keyframes gcPulse{50%{transform:scale(1.08)}}'+
'.gc-cmp .go{flex:none;width:50px;height:50px;border-radius:50%;border:0;background:#7C3AED;color:#fff;font-size:22px;font-weight:900}'+
'.gc-lock{flex:none;margin:8px 10px calc(10px + env(safe-area-inset-bottom));border-radius:16px;background:#FFF7ED;border:2px solid #FDBA74;padding:11px 12px;text-align:center}'+
'.gc-lock p{margin:0;font-weight:800;font-size:15.5px;color:#9A3412;line-height:1.4}.gc-lock p button{border:0;background:transparent;font-size:18px;padding:0 4px;min-height:32px}'+
'.gc-lock .go{margin-top:9px;border:0;background:#F97316;color:#fff;font-weight:900;border-radius:999px;padding:11px 20px;font-size:16.5px;min-height:46px;box-shadow:0 3px 0 #C2410C}'+
'.gc-toast{position:fixed;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#1E293B;color:#fff;font-weight:800;font-size:16.5px;padding:12px 18px;border-radius:16px;z-index:960;max-width:90vw;text-align:center;font-family:Nunito,system-ui,-apple-system,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)}'+
'html.gc-lockscroll,html.gc-lockscroll body{overflow:hidden!important}'+
/* điện thoại: khung chat chiếm cả màn */
'@media (max-width:640px){.gc-pan{inset:0;width:auto;border-radius:0;box-shadow:none}.gc-back{display:none}}'+
/* máy tính có chuột: khung nổi góc dưới bên phải, không che cả trang */
'@media (min-width:1100px) and (hover:hover) and (pointer:fine){.gc-pan{top:auto;right:24px;bottom:0;width:400px;height:min(640px,calc(100dvh - 40px));border-radius:18px 18px 0 0}.gc-back{background:transparent}}';
var CLOUD='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="gcG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#A78BFA"/><stop offset="1" stop-color="#6366F1"/></linearGradient></defs>'+
  '<path d="M18 50c-8 0-14-6-14-13.5C4 29.6 9.4 24 16 23.3 17.6 14.6 24.4 8 33 8c8.3 0 15.2 6 16.7 14.2C56.6 22.8 61 28.5 61 35.5 61 43.5 55 50 47 50H30l-9 8c-1 .9-2.5.2-2.4-1.1L19 50z" fill="url(#gcG)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'+
  '<circle cx="22" cy="35" r="3.6" fill="#fff"/><circle cx="33" cy="35" r="3.6" fill="#fff"/><circle cx="44" cy="35" r="3.6" fill="#fff"/></svg>';
var QUICK=['Chào cả nhà! 👋','Tớ học xong rồi! 💪','Cố lên nào! 🔥','Giỏi quá! 👏','Thú tớ vừa lớn thêm! 🐉','Mai học tiếp nhé! 🌙','👍','😂','❤️','🏆','🎉'];

function host(){var h=$('gcHost');if(h&&h.parentNode===document.body)return h;
  if(!$('gcCss')){var s=document.createElement('style');s.id='gcCss';s.textContent=CSS;document.head.appendChild(s)}
  h=document.createElement('div');h.id='gcHost';
  h.innerHTML='<button type="button" class="gc-bub off" id="gcBub" aria-label="Mở trò chuyện">'+CLOUD+'<span class="gc-dot" id="gcDot"></span></button>'+
    '<div class="gc-tip" id="gcTip"></div><div class="gc-back gc-hide" id="gcBack"></div><div class="gc-pan gc-hide" id="gcPan" role="dialog" aria-label="Trò chuyện"></div>';
  document.body.appendChild(h);NOW={x:-999,y:-999};bubBind();
  if(!$('gcCss').parentNode)document.head.appendChild($('gcCss'));
  $('gcBack').onclick=function(){if($('gcPan').dataset.pick)pickClose();else close()};if(OPEN)renderPanel(true);return h}

/* ---------- đám mây: kéo sang mép khác, nhớ chỗ, tự né nút học ---------- */
var POS=lsGet('gc_pos_v1',{s:'r',y:.68}),DRAG=null,NOW={x:0,y:0};
function vw(){return window.innerWidth||document.documentElement.clientWidth}
function vh(){return window.innerHeight||document.documentElement.clientHeight}
function bubPlace(x,y){var b=$('gcBub');if(!b)return;NOW={x:x,y:y};b.style.left=x+'px';b.style.top=y+'px'}
function interactiveAt(x,y){try{var L=document.elementsFromPoint(x,y)||[];for(var i=0;i<L.length;i++){var e=L[i];if(e.closest&&e.closest('#gcHost'))continue;
    if(e.closest&&e.closest('button,a,input,select,textarea,label,[role="button"],[data-act],[onclick],.opt,.tile,.ms-it'))return true;
    try{if(getComputedStyle(e).cursor==='pointer')return true}catch(er){}
    if(e===document.body||e===document.documentElement)return false}}catch(er){}return false}
function bubSpot(){var W=vw(),H=vh(),s=62,m=10,x=POS.s==='l'?m:W-s-m,top0=70,bot=H-s-16-((window.visualViewport&&0)||0);
  var y0=Math.max(top0,Math.min(bot,Math.round(POS.y*H))),tries=[0,-80,80,-160,160,-240,240];
  var best=[x,y0],bn=99;   /* chỗ không đè nút nào; màn kín nút thì chọn chỗ đè ít nhất (giữa đám mây tính gấp đôi) */
  for(var i=0;i<tries.length;i++){var y=y0+tries[i];if(y<top0||y>bot)continue;
    var n=(interactiveAt(x+s/2,y+s/2)?2:0)+(interactiveAt(x+8,y+8)?1:0)+(interactiveAt(x+s-8,y+s-8)?1:0)+(interactiveAt(x+8,y+s-8)?1:0)+(interactiveAt(x+s-8,y+8)?1:0);
    if(!n)return [x,y];if(n<bn){bn=n;best=[x,y]}}
  return best}
function bubBind(){var b=$('gcBub');if(!b)return;
  b.addEventListener('pointerdown',function(e){DRAG={x0:e.clientX,y0:e.clientY,bx:NOW.x,by:NOW.y,mv:false,id:e.pointerId};try{b.setPointerCapture(e.pointerId)}catch(er){}});
  b.addEventListener('pointermove',function(e){if(!DRAG)return;var dx=e.clientX-DRAG.x0,dy=e.clientY-DRAG.y0;if(!DRAG.mv&&Math.abs(dx)+Math.abs(dy)<8)return;DRAG.mv=true;b.classList.add('drag');
    bubPlace(Math.max(0,Math.min(vw()-62,DRAG.bx+dx)),Math.max(0,Math.min(vh()-62,DRAG.by+dy)))});
  var up=function(){if(!DRAG)return;var mv=DRAG.mv;DRAG=null;b.classList.remove('drag');
    if(mv){POS={s:NOW.x+31<vw()/2?'l':'r',y:Math.max(0,Math.min(1,NOW.y/vh()))};lsSet('gc_pos_v1',POS);var p=bubSpot();bubPlace(p[0],p[1])}else bubGo()};
  b.addEventListener('pointerup',up);b.addEventListener('pointercancel',function(){if(DRAG){DRAG.mv=true;up()}});
  b.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();bubGo()}})}
function bubGo(){if(KID)open();else if(atHome())pickOpen()}
function vis(el){el=typeof el==='string'?$(el):el;return !!(el&&el.offsetParent!==null&&!el.classList.contains('hide'))}
function gamesOn(){return vis('tdPlay')||vis('pdPlay')||vis('ntBattle')||!!document.querySelector('.nt-cer')}
function typingElse(){var a=document.activeElement;return !!(a&&a!==document.body&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!(a.closest&&a.closest('#gcHost'))||a&&a.isContentEditable)}
function bubTick(){var b=$('gcBub');if(!b)return;var pk=$('gcPan'),hide=(!KID&&!atHome())||OPEN||!!(pk&&pk.dataset.pick)||gamesOn()||typingElse()||!!document.querySelector('.sc-dlg,.nt-dlg,.gf-sh');
  b.classList.toggle('off',hide);if(hide||DRAG)return;var p=bubSpot();if(Math.abs(p[0]-NOW.x)>1||Math.abs(p[1]-NOW.y)>1)bubPlace(p[0],p[1]);
  var n=KID?unreadAll():0,d=$('gcDot');if(d)d.textContent=n?(n>9?'9+':String(n)):'';tipTick()}

/* ---------- khung chat ---------- */
function msgHtml(m){var k=kid(m.k);
  if(m.ty==='bt'||m.k==='_pm'){var pm=m.k==='_pm',ic=m.img?'<img alt="" src="'+esc(m.img)+'">':esc(m.ic||(pm?'📢':'📣'));
    return '<div class="gc-bt'+(pm?' pm':'')+'"><span class="ic">'+ic+'</span><span>'+(pm?'<b>Bố mẹ nhắn:</b> ':'')+esc(m.x)+'<time>'+(pm?'👨‍👩‍👧 ':'📣 Bản tin · ')+hm(m.t)+'</time></span></div>'}
  var me=m.k===KID;
  return '<div class="gc-m'+(me?' me':'')+'" style="--fc:'+esc(k.color||'#64748B')+'"><span class="a">'+picOf(m.k,'32px')+'</span><div class="bx">'+(me?'':'<small>'+esc(k.name)+'</small>')+esc(m.x)+'<time>'+hm(m.t)+'</time></div>'+(me?'':'<button class="say" data-say="'+esc(m.id)+'" aria-label="Đọc to">🔊</button>')+'</div>'}
function listHtml(L){if(!L.length)return '<div class="gc-empty">'+vo(VIEW==='g'?'👋 Chưa có ai nhắn. Con chào các bạn trước nhé!':'👋 Con và '+esc(nm(VIEW))+' chưa nhắn gì cho nhau. Gửi lời chào nhé!')+'</div>';
  var h='',lastD='',td=today(),yd=ymd(new Date(Date.now()-864e5));
  L.forEach(function(m){var d=ymd(new Date(m.t));if(d!==lastD){lastD=d;h+='<div class="gc-day">'+(d===td?'Hôm nay':d===yd?'Hôm qua':d.split('-').reverse().slice(0,2).join('/'))+'</div>'}h+=msgHtml(m)});return h}
function onlineN(){var n=0;friends().forEach(function(k){if(online(k.id))n++});return n}
function online(id){var v=ON[id];return !!(v&&v.t&&Date.now()-(+v.t)<ONLINE_MS)}
function stripHtml(){var L=[{id:'g',name:'Cả nhóm',im:'👥'}].concat(friends().map(function(k){return {id:k.id,name:k.name,im:picOf(k.id,'44px')}}));
  return L.map(function(o){var d=o.id==='g'?unreadG():(unreadP(o.id)?1:0);if(o.id===VIEW)d=0;
    return '<button type="button" class="gc-av'+(o.id===VIEW?' sel':'')+'" data-v="'+esc(o.id)+'" aria-label="'+(o.id==='g'?'Cả nhóm':'Chat riêng với '+esc(o.name))+'"><span class="im">'+o.im+'</span>'+(o.id!=='g'&&online(o.id)?'<span class="g"></span>':'')+(d?'<span class="d">'+(d>9?'9+':d)+'</span>':'')+esc(String(o.name).replace(/^(Thanh|Anh) /,''))+'</button>'}).join('')}
var LASTN=-1,LASTV='';
function toEnd(box){if(!box)return;var go=function(){box.scrollTop=box.scrollHeight};go();try{requestAnimationFrame(go)}catch(e){}[120,400,1000].forEach(function(ms){setTimeout(go,ms)});
  box.querySelectorAll('img').forEach(function(im){if(!im.complete)im.addEventListener('load',go,{once:true})})}
function seenMark(L){var t=L.length?L[L.length-1].t:0;if(VIEW!=='g')t=Math.max(t,+HOP[VIEW]||0);if(t>(+SEEN[VIEW==='g'?'g':VIEW]||0)){SEEN[VIEW==='g'?'g':VIEW]=t;seenSave()}}
function renderPanel(fresh){var p=$('gcPan');if(!p||!OPEN||!KID)return;
  if(fresh||!p.querySelector('.gc-list')){
    p.innerHTML='<div class="gc-ph"><span class="ic">💬</span><b id="gcTt"></b><button type="button" class="gc-x" id="gcX" aria-label="Đóng">✕</button></div>'+
      '<div class="gc-strip" id="gcStrip"></div><div class="gc-sub" id="gcSub"></div><div class="gc-list" id="gcList"></div><div id="gcComp"></div>';
    $('gcX').onclick=close;LASTN=-1;
    $('gcStrip').onclick=function(e){var b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)};
    $('gcList').onclick=function(e){var b=e.target.closest('[data-say]');if(!b)return;var L=VIEW==='g'?GM:(PM[VIEW]||[]),m=L.filter(function(x){return x.id===b.dataset.say})[0];if(m)sayIt(nm(m.k)+' nói: '+m.x)}}
  $('gcTt').textContent=VIEW==='g'?'Trò chuyện':nm(VIEW);
  var st=$('gcStrip'),sl=st.scrollLeft;st.innerHTML=stripHtml();st.scrollLeft=sl;
  var on=onlineN();$('gcSub').textContent=VIEW==='g'?'👥 Cả nhóm'+(on?' · '+on+' bạn đang mở app':''):'💬 Chat riêng với '+nm(VIEW)+(online(VIEW)?' · đang mở app 🟢':'');
  var box=$('gcList'),L=VIEW==='g'?grpShown():pvShown(VIEW),atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<120;
  if(VIEW!=='g'&&!PM[VIEW])box.innerHTML='<div class="gc-empty">⏳ Đang tải tin nhắn…</div>';else box.innerHTML=listHtml(L);
  if(atEnd||L.length!==LASTN||VIEW!==LASTV)toEnd(box);LASTN=L.length;LASTV=VIEW;if(VIEW==='g'||PM[VIEW])seenMark(L);
  renderComp();bubTick()}
function renderComp(){var c=$('gcComp');if(!c)return;var lk=sendLock();
  if(lk){lk=[vo(lk[0]),lk[1]];var key='L'+lk[0];if(c.dataset.k===key)return;c.dataset.k=key;
    c.innerHTML='<div class="gc-lock"><p>'+esc(lk[0])+'<button type="button" id="gcLkSay" aria-label="Đọc to">🔊</button></p>'+(lk[1]==='en'?'<button type="button" class="go" id="gcLearn">'+(isMN(KID)?'🌷 Vào Vườn ươm ▶':'📘 Học tiếng Anh ngay ▶')+'</button>':'')+'</div>';
    $('gcLkSay').onclick=function(){sayIt(lk[0])};if($('gcLearn'))$('gcLearn').onclick=goLearn;return}
  var l=left(),cnt='<div class="gc-cnt"><span>✏️ Hôm nay còn '+l+'/'+MAX+' câu</span><span>tính cả nhóm và riêng</span></div>';
  if(c.dataset.k!=='S'){c.dataset.k='S';
    c.innerHTML='<div id="gcCnt">'+cnt+'</div><div class="gc-qk" id="gcQk">'+QUICK.map(function(x,i){return '<button type="button" class="'+(x.length<=2?'em':'')+'" data-q="'+i+'">'+esc(x)+'</button>'}).join('')+'</div>'+
      '<div class="gc-cmp"><button type="button" class="mic" id="gcMic" aria-label="Nói để viết">🎤</button><input id="gcIn" maxlength="100" autocomplete="off" enterkeyhint="send" placeholder="Viết lời nhắn…"><button type="button" class="go" id="gcSend" aria-label="Gửi">➤</button></div>';
    $('gcQk').onclick=function(e){var b=e.target.closest('[data-q]');if(b)send(QUICK[+b.dataset.q])};
    $('gcMic').onclick=micStart;$('gcSend').onclick=function(){send($('gcIn').value)};
    $('gcIn').onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();send(this.value)}};dicInit()}
  else $('gcCnt').innerHTML=cnt}
function goLearn(){var app=isMN(KID)?'mamnon':'tuvung',P=window.PORTAL||{};close();
  if(P.app===app)return;
  if(!P.app){var t=document.querySelector('#pTiles [data-app="'+app+'"]');if(t){t.click();return}}
  if(P.open){P.kid=KID;P.open(app)}}
function setView(v){if(v===VIEW&&OPEN)return;VIEW=v;subPV();renderPanel()}
function subPV(){if(PUNS){try{PUNS()}catch(e){}PUNS=null}if(VIEW==='g'||!DB||!KID)return;var f=VIEW,me=KID;
  try{PUNS=DB.collection('sanchoi/rg/'+pairOf(me,f)).orderBy('t','desc').limit(60).onSnapshot(function(qs){if(KID!==me)return;
    var loc=(PM[f]||[]).filter(function(m){return !qs.docs.some(function(x){return x.id===m.id})&&Date.now()-m.t<15000});
    PM[f]=qs.docs.map(function(x){return Object.assign({id:x.id},x.data()||{})}).concat(loc);if(OPEN&&VIEW===f)renderPanel()},function(){})}catch(e){}}
function vvFit(){var p=$('gcPan'),v=window.visualViewport;if(!p)return;if(!OPEN||!v||vw()>640){p.style.height='';p.style.top='';return}
  p.style.top=v.offsetTop+'px';p.style.height=v.height+'px';p.style.bottom='auto'}
function open(){if(!KID)return;host();pickClose();OPEN=true;$('gcPan').classList.remove('gc-hide');$('gcBack').classList.remove('gc-hide');
  if(vw()<=640)document.documentElement.classList.add('gc-lockscroll');
  subPV();renderPanel(true);vvFit();onPeek();bubTick()}
function close(){OPEN=false;var p=$('gcPan');if(p){p.classList.add('gc-hide');p.innerHTML=''}var b=$('gcBack');if(b)b.classList.add('gc-hide');
  document.documentElement.classList.remove('gc-lockscroll');if(MICON)micStart();if(PUNS){try{PUNS()}catch(e){}PUNS=null}bubTick()}

/* ---------- ai đang mở app (chấm xanh): báo mỗi phút; khung chat mở thì hỏi lại mỗi phút ---------- */
function beat(on){if(!DB||!KID)return;DB.doc('sanchoi/mo/k/'+KID).set({k:KID,t:on===false?0:Date.now()}).catch(function(){})}
async function onPeek(){if(!DB||!OPEN||Date.now()-ONQ<20000)return;ONQ=Date.now();
  try{var qs=await DB.collection('sanchoi/mo/k').get();qs.docs.forEach(function(x){ON[x.id]=x.data()||{}});if(OPEN)renderPanel()}catch(e){}}

/* ---------- 📣 BẢN TIN TỰ ĐỘNG: máy nào đang học cũng tính cho cả nhóm; mã tin cố định nên nhiều máy cùng đăng vẫn chỉ một tin.
 ---------- */
var RARN=['Thường','Hiếm','Sử thi','Huyền thoại'],GRPN={vk:'Vũ khí',gi:'Áo giáp',gy:'Giày',bu:'Bùa'},LOIK=['cong','bao','trau','toc','hoi'];
var IN={vk:['Đại kiếm lửa','Song đao sấm sét','Búa đá khổng lồ','Thương gió','Gậy phép rừng xanh'],gi:['Giáp gai lửa','Giáp tia chớp','Giáp đá núi','Giáp lông vũ','Giáp lá rừng'],gy:['Giày lửa gai','Giày sấm sét','Giày đá tảng','Giày có cánh','Giày hoa lá'],bu:['Bùa nanh lửa','Bùa sao sét','Bùa khiên đá','Bùa lông gió','Bùa tim ngọc']};
function itName(id){var p=String(id).split('_'),li=LOIK.indexOf(p[1]);return ((IN[p[0]]||[])[li]||GRPN[p[0]]||'món đồ')+' ('+(RARN[(+p[2]||1)-1]||'')+')'}
var STK=[3,5,7,10,14,21,30,50,75,100,150,200,365];
function tcOf(id){var t=T();return (t&&t.tcOf)?t.tcOf(id)||{}:{}}
async function post(col,id,o){if(!DB)return false;if(col===grpCol(KID)&&GM.some(function(m){return m.id===id}))return false;
  try{var r=DB.doc(col+'/'+id),s=await r.get();if(s&&s.exists)return false;o=Object.assign({ty:'bt',t:Date.now()},o);await r.set(o);if(col===grpCol(KID)&&!GM.some(function(m){return m.id===id}))GM.push(Object.assign({id:id},o));return true}catch(e){return false}}
var NEWS_BUSY=false;
async function news(){var t=T(),b=B();if(NEWS_BUSY||!DB||!KID||!t||!t.data||!t.data()||(b&&b.state!=='ok'))return;NEWS_BUSY=true;
  try{var d=today(),wk=t.monday?t.monday():d,me=KID,col=grpCol(me),ks=((b&&b.KIDS)||[]).filter(function(k){return k.id===me||!(b.resting&&b.resting(k.id))});
    /* dẫn đầu tính riêng: Đấu trường tuần của các bé và Đấu trường bố mẹ */
    var leadOf=function(nl){var sc=ks.filter(function(k){return !k.nl===!nl}).map(function(k){return{k:k.id,p:t.weekPts?t.weekPts(k.id):0}}).sort(function(a,b){return b.p-a.p});return sc[0]&&sc[0].p>=10&&(!sc[1]||sc[0].p>sc[1].p)?sc[0]:null},LEAD={be:leadOf(false),nl:leadOf(true)};
    var nvToday=GM.filter(function(m){return /^bt_nv_/.test(m.id)&&m.id.slice(-10)===d}).length;
    for(var i=0;i<ks.length;i++){if(KID!==me)break;var k=ks[i].id,N=ks[i].name,lead=LEAD[ks[i].nl?'nl':'be'],ref=DB.doc('sanchoi/mocc_'+k),mc=null;
      try{var s=await ref.get();mc=s&&s.exists?s.data()||{}:null}catch(e){continue}
      var p=t.pet(k)||{i:0,xp:0,name:''},lv=Math.min(50,1+Math.floor((+p.xp||0)/30)),lvM=Math.floor(lv/5)*5,st=t.streak?t.streak(k):0,stM=0;STK.forEach(function(x){if(st>=x)stM=x});
      var wp=t.weekPts?t.weekPts(k):0,wM=wp>=100?100:wp>=75?75:wp>=50?50:0,cur={gd:p.i,lv:lvM,st:stM,wk:wk,wM:mc&&mc.wk===wk?Math.max(+mc.wM||0,wM):wM,lead:mc&&mc.wk===wk?mc.lead||0:0,t:Date.now()};
      if(!mc){await ref.set(cur).catch(function(){});continue}   // lần đầu: chỉ ghi mốc, không đăng lại chuyện cũ
      if(p.i>(+mc.gd||0)&&p.i>=1)await post(col,'bt_gd_'+k+'_'+p.i,{k:k,ic:'✨',img:/^sp:/.test(p.e)?'img/thu/'+p.e.split(':')[1]+p.e.split(':')[2]+'.webp':'',x:p.i===1?'🐣 Trứng của '+N+' đã nở!':'Thú của '+N+' tiến hóa thành '+p.name+' (giai đoạn '+(p.i+1)+'/9)!'});
      else if(lvM>(+mc.lv||0)&&lvM>=5)await post(col,'bt_lv_'+k+'_'+lvM,{k:k,ic:'⬆️',x:'Thú của '+N+' đã lên Lv '+lvM+'! 💪'});
      if(stM>(+mc.st||0))await post(col,'bt_st_'+k+'_'+stM+'_'+d,{k:k,ic:'🔥',x:N+' đã học tiếng Anh '+stM+' ngày liên tiếp! Giỏi quá!'});
      if(cur.wM>(mc.wk===wk?+mc.wM||0:0))await post(col,'bt_w_'+k+'_'+wk+'_'+cur.wM,{k:k,ic:'🏆',x:N+' đã có '+cur.wM+' điểm đấu trường tuần này!'});
      if(lead&&lead.k===k&&!cur.lead){await post(col,'bt_lead_'+wk+'_'+k,{k:k,ic:'👑',x:N+' đang dẫn đầu '+(ks[i].nl?'Đấu trường bố mẹ':'đấu trường tuần')+' với '+lead.p+' điểm! Ai đuổi kịp nào?'});cur.lead=1}
      if(missionDone(k)&&!GM.some(function(m){return m.id==='bt_nv_'+k+'_'+d})){if(await post(col,'bt_nv_'+k+'_'+d,{k:k,ic:'✅',x:N+' đã xong 🎯 Nhiệm vụ hôm nay'+(nvToday<3?' — bạn thứ '+(nvToday+1)+' trong nhóm!':'!')}))nvToday++}
      var dl=(tcOf(k).dlog||[]).filter(function(r){return r&&r[0]>Date.now()-36*36e5&&(+String(r[1]).split('_')[2]||1)>=2&&!r[3]});
      for(var j=0;j<dl.length;j++){var r=dl[j];await post(col,'bt_do_'+k+'_'+r[0],{k:k,img:'img/do/'+r[1]+'.webp',x:'🎁 '+N+' vừa nhặt được '+itName(r[1])+'!'})}
      if(cur.gd!==mc.gd||cur.lv!==mc.lv||cur.st!==mc.st||cur.wk!==mc.wk||cur.wM!==mc.wM||cur.lead!==mc.lead){if(cur.gd<(+mc.gd||0))cur.gd=+mc.gd;if(cur.lv<(+mc.lv||0))cur.lv=+mc.lv;await ref.set(cur).catch(function(){})}}
  }catch(e){console.error(e)}NEWS_BUSY=false;if(OPEN)renderPanel();else bubTick()}

/* ---------- đổi người học: nghe tin của nhóm, hộp tin riêng, cài đặt bố mẹ ---------- */
function stop(){UNS.forEach(function(u){try{u&&u()}catch(e){}});UNS=[];if(PUNS){try{PUNS()}catch(e){}PUNS=null}clearInterval(BEAT);BEAT=null;if(KID)beat(false)}
async function start(k){stop();if(OPEN)close();KID=k;GM=[];PM={};HOP={};ON={};VIEW='g';DEM={d:'',n:0};if(!k){bubTick();return}
  seenLoad();host();bubTick();
  var b=B();if(b&&b.ready){try{await b.ready}catch(e){}}if(KID!==k)return;DB=b&&b.db;if(!DB)return;
  var t=T();if(t&&t.load&&!(t.data&&t.data())){try{await t.load()}catch(e){}}if(KID!==k)return;
  try{UNS.push(DB.doc('sanchoi/cfg_chat').onSnapshot(function(s){if(KID!==k)return;CFG=s&&s.exists?s.data()||{}:{};if(OPEN)renderPanel()},function(){}))}catch(e){}
  try{UNS.push(DB.collection(grpCol(k)).orderBy('t','desc').limit(60).onSnapshot(function(qs){if(KID!==k)return;
    var loc=GM.filter(function(m){return !qs.docs.some(function(x){return x.id===m.id})&&Date.now()-m.t<15000});
    GM=qs.docs.map(function(x){return Object.assign({id:x.id},x.data()||{})}).concat(loc);if(OPEN)renderPanel();else bubTick()},function(){}))}catch(e){}
  try{UNS.push(DB.collection('sanchoi/hop/'+k).onSnapshot(function(qs){if(KID!==k)return;qs.docs.forEach(function(x){HOP[x.id]=+((x.data()||{}).t)||0});if(OPEN)renderPanel();else bubTick()},function(){}))}catch(e){}
  try{var sd=await DB.doc('sanchoi/demc_'+k).get();if(KID===k&&sd&&sd.exists)DEM=sd.data()||DEM}catch(e){}
  if(t&&t.onUpdate)t.onUpdate(function(){if(OPEN)renderComp()});
  beat(true);BEAT=setInterval(function(){if(document.hidden||!KID)return;beat(true);if(OPEN){ONQ=0;onPeek()}},BEAT_MS);
  setTimeout(function(){if(KID===k)news()},6000)}
setInterval(function(){if(KID&&!document.hidden)news()},300000);
document.addEventListener('visibilitychange',function(){if(!KID)return;beat(!document.hidden);if(!document.hidden&&OPEN){ONQ=0;onPeek();renderPanel()}});
window.addEventListener('resize',function(){vvFit();bubTick()});
if(window.visualViewport){visualViewport.addEventListener('resize',vvFit);visualViewport.addEventListener('scroll',vvFit)}
document.addEventListener('focusin',function(){setTimeout(bubTick,50)});document.addEventListener('focusout',function(){setTimeout(bubTick,50)});
/* trang thay cả phần thân khi mở ứng dụng: mỗi lúc kiểm lại khung, người học, chỗ đám mây */
function tick(){var k=who();if(k!==KID)start(k);if(KID||atHome())host();if(!KID){var h=$('gcTip');if(h&&!atHome())h.classList.remove('on')}
  if(PEND&&KID===PEND.id){PEND=null;setTimeout(open,600)}else if(PEND&&Date.now()-PEND.t>60000)PEND=null;bubTick();if(OPEN&&!document.hidden&&Date.now()%60000<1600)renderComp()}
setInterval(tick,1500);setTimeout(tick,300);
window.GCHAT={open:function(){tick();open()},close:close,tick:tick};
})();
