/* 🎁 RƯƠNG ĐỒ dùng chung (16/12/2026, anh yêu cầu): bé được rương đồ thì hiện ngay một cái rương, bé chạm vào rương mới mở ra đồ.
   - Cách quay đồ rơi (tỉ lệ, độ hiếm, rương hạng tuần, Lịch sử, Vua tiếng Việt, Truyện cổ tích, bố mẹ tặng, quà bạn mới) chuyển nguyên văn từ nuoithu.html sang đây
     để trang chính và Nuôi thú dùng CHUNG một bản: con số không đổi. Nuôi thú vẫn là nơi trao đồ vào túi (RUONG.drops với S thật).
   - Ở các màn khác (trang của bé, vừa học xong bài…): RUONG.watch tính thử trên bản sao dữ liệu thú (không ghi gì), có rương chưa xem thì hiện rương cho bé mở.
     Món đã mở ở đây ghi vào máy (ruong_seen_v1); lần sau vào Nuôi thú, đồ vào túi mà không mở lại lần nữa.
   - RUONG.show: cửa sổ rương đóng → chạm → nắp bật, toả sáng màu độ hiếm → hiện món đồ. Thủ thành, Phi đội, Săn boss, Nuôi thú đều dùng. */
(function () {
  'use strict';
  var DROP = { rate: .08, perDay: 2, pity: 10, rar: [60, 28, 10, 2], cupMin: 2, dupShard: [1, 2, 4, 8], rkShard: 2, tdShard: 1 };   // 02/12/2026: thêm mảnh rèn: rương hạng tuần kèm 2 mảnh, thắng Thủ thành giữ từ 8 tim +1 mảnh (mỗi ngày 1 lần)
  /* thứ tự loại đồ và lối phải đúng thứ tự GRP, LOI trong nuoithu.html (mã món đồ quay theo vị trí) */
  var GK = ['vk', 'gi', 'gy', 'bu'], LK = ['cong', 'bao', 'trau', 'toc', 'hoi'];
  var NAMES = { vk: ['Đại kiếm lửa', 'Song đao sấm sét', 'Búa đá khổng lồ', 'Thương gió', 'Gậy phép rừng xanh'],
    gi: ['Giáp gai lửa', 'Giáp tia chớp', 'Giáp đá núi', 'Giáp lông vũ', 'Giáp lá rừng'],
    gy: ['Giày lửa gai', 'Giày sấm sét', 'Giày đá tảng', 'Giày có cánh', 'Giày hoa lá'],
    bu: ['Bùa nanh lửa', 'Bùa sao sét', 'Bùa khiên đá', 'Bùa lông gió', 'Bùa tim ngọc'] };
  var RAR = ['Thường', 'Hiếm', 'Sử thi', 'Huyền thoại'], RCOL = ['#94A3B8', '#3B82F6', '#A855F7', '#F59E0B'];
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1274126177);h^=h>>>16;return (h>>>0)/4294967296}
  function itId(g,l,r){return g+'_'+l+'_'+r}
  function itParse(id){var p=String(id).split('_');return{g:p[0],l:p[1],r:+p[2]}}
  function itName(id){var x=itParse(id);return (NAMES[x.g]||[])[LK.indexOf(x.l)]+(x.r>1?' '+RAR[x.r-1]:'')}
  function bagOf(o){if(!o.bag)o.bag={};if(!o.eqp)o.eqp={};if(!o.col)o.col={};if(o.shard==null)o.shard=0;return o}
  function rollItem(seed,minR,maxR){var u=hash(seed+'r')*100,acc=0,r=1;for(var i=0;i<4;i++){acc+=DROP.rar[i];if(u<acc){r=i+1;break}}if(minR&&r<minR)r=minR;if(maxR&&r>maxR)r=maxR;
    return itId(GK[Math.floor(hash(seed+'g')*4)],LK[Math.floor(hash(seed+'l')*5)],r)}
  function pad(n){return n<10?'0'+n:''+n}
  function today(){var d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function nop(){}
  function lsGet(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
  function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

  /* quét mọi nguồn rương của một bé trên S (S thật trong Nuôi thú; bản sao khi chỉ xem trước). env: {S, kid, B, T, adm, give, save, nk, dlgLater, lsChoose, rankShards, nl, src} */
  function drops(env){
    var S=env.S,KID=env.kid,B=env.B,T=env.T,ADM=env.adm||{},give0=env.give,save=env.save||nop,nk=env.nk||nop,dlgLater=env.dlgLater||nop,
      lsChoose=env.lsChoose||nop,rankShards=env.rankShards||nop,NL_ME=!!env.nl,setSrc=env.src||nop;
    /* 🍀 May Mắn của Đại Ấn (linhan.js, 26/12/2026): món quay ra có thể lên một bậc hiếm; mm để màn rương báo cho con biết */
    var MMU={};
    function quayMM(seed,a,b){var id=rollItem(seed,a,b),m=window.LINHAN?LINHAN.ruong(KID,S.la,id,seed):id;if(m!==id)MMU[m]=1;return m}
    function giveItem(id,cup){var x=give0(id,cup);if(MMU[id]&&x){x.mm=1;delete MMU[id]}return x}
    function learnEvents(){var E=[];
      try{B.vocabLed(KID).forEach(function(e){if(e&&e.v>0&&(!e.k||e.k==='auto')&&!/^📌/.test(String(e.r)))E.push({key:'v'+e.t+String(e.r).slice(0,20),t:+e.t})})}catch(e){}
      try{B.extList(KID).forEach(function(e){if(!e||!(e.v>0))return;if(e.k==='cup'&&/^🏆/.test(String(e.r))){if(!(String(e.id).replace('cup-','')>=RK_FROM()))E.push({key:'x'+e.id,t:+e.t,cup:1})}   // từ tuần RK_FROM rương cúp thay bằng rương theo hạng (rankDrops)
        else if(/^(toan|tv|van)$/.test(e.src)&&e.k!=='cup')E.push({key:'x'+e.id,t:+e.t})})}catch(e){}
      return E.sort(function(a,b){return a.t-b.t||(a.key<b.key?-1:1)})}
    function RK_FROM(){return (T&&T.RULE&&T.RULE.RK_FROM)||'2026-11-16'}
    function RK_NEW(){return (T&&T.RULE&&T.RULE.RK_NEW)||'2026-11-23'}
    /* rương theo hạng đấu trường tuần (cả 6 bạn), mỗi tuần một lần (S.rkGot). Độ hiếm [thấp nhất, cao nhất] (0 = không chặn trên):
       từ tuần 23/11 (bố mẹ chốt 29/11): hạng 1 Sử thi–Huyền thoại, hạng 2–3 Hiếm–Huyền thoại, hạng 4–6 Thường–Hiếm; tuần 16/11: hạng 1 từ Hiếm, hạng 2 Thường. 12/12/2026 thêm Su (7 bạn): hạng 7 cũng Thường–Hiếm (bố mẹ chọn) */
    function rkRange(wk,r){if(wk<RK_NEW())return r===1?[2,0]:[1,1];return r===1?[3,0]:r<=3?[2,0]:[1,2]}
    /* 🏆 rương hạng tuần mới của các bé (anh chốt 15/12/2026, từ tuần 14/12): hạng 1 Huyền thoại (kèm 3 mảnh rèn), hạng 2 Sử thi–Huyền thoại (40%), hạng 3 Sử thi,
       hạng 4–6 Hiếm hoặc Sử thi (40% Sử thi), hạng 7–10 Hiếm. Cả người lớn; các tuần trước giữ rkRange. */
    function RKA_FROM(){return (T&&T.RULE&&T.RULE.RKA_FROM)||'2026-12-14'}
    function rkNew(wk){return wk>=RKA_FROM()}   /* người lớn cũng áp dụng (anh chốt 15/12) */
    function rkRoll(seed,wk,r){if(!rkNew(wk)){var q=rkRange(wk,r);return quayMM(seed,q[0],q[1])}
      var u=hash(seed+'q')*100,R=r===1?4:r===2?(u<40?4:3):r===3?3:r<=6?(u<40?3:2):2;   /* anh sửa 15/12 10:46: hạng 2 Sử thi–Huyền thoại (40% HT) */return quayMM(seed,R,R)}
    function welcomeDrop(){var N=B&&B.newKid&&B.newKid(KID),f=N&&B.nkStart?B.nkStart(KID):null;if(!N||!N.chest||S.wcGot||!f||today()<f)return null;S.wcGot=Date.now();
      var it=giveItem(quayMM(KID+'|welcome',N.chest[0],N.chest[1]),'wc');return it}
    function rankDrops(){var got=[];try{var wc=welcomeDrop();if(wc)got.push(wc);var L=T&&T.rankChests?T.rankChests(KID):[],rg=S.rkGot||(S.rkGot={});
      L.forEach(function(x){if(rg[x.wk]||x.r>10)return;rg[x.wk]=x.r;var seed=KID+'|rk'+x.wk,it=giveItem(rkRoll(seed,x.wk,x.r),'r'+x.r),sh=rkNew(x.wk)&&x.r===1?3:DROP.rkShard;bagOf(S).shard+=sh;it.bsh=sh;got.push(it)});
      if(got.length)save()}catch(e){}rankShards();return got}
    /* 📜 rương Lịch sử Việt Nam (lichsu.html): dòng BANK src 'ls', k 'lsr<thấp nhất><cao nhất>' (0 = không chặn trên); mỗi key mở một lần (S.lsGot) */
    /* 👑 rương Bảng vàng Vua tiếng Việt (vuatv.html, anh chốt 15/12/2026): dòng BANK src 'vt', k 'vtk<hạng>' (độ hiếm như rương hạng đua tuần mới), k 'vts<số>' mảnh rèn */
    function vtRoll(seed,r){var u=hash(seed+'q')*100,R=r===1?4:r===2?(u<40?4:3):r===3?3:r<=6?(u<40?3:2):2;return quayMM(seed,R,R)}
    function lsDrops(){var got=[],sh=0,vsh=0;try{var gt=S.lsGot||(S.lsGot={});(B&&B.extList?B.extList(KID):[]).forEach(function(e){if(e&&e.src==='mn'&&e.key&&!gt[e.key]){var q=/^mnr(\d)(\d)$/.exec(e.k||'');if(q){gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+q[1],+q[2]),'tc'))}return}   /* 📚 rương Truyện cổ tích của Sam (mamnon.html, 13/12/2026) */
      if(e&&e.src==='px'&&e.key&&!gt[e.key]){var pr=/^pxr(\d)(\d)$/.exec(e.k||'');if(pr){gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+pr[1],+pr[2]),'g'))}return}   // 🎁 rương bố mẹ thưởng (k 'pxr<thấp nhất><cao nhất>', 14/12/2026)
      if(e&&e.src==='vt'&&e.key&&!gt[e.key]){var vk=/^vtk(\d+)$/.exec(e.k||''),vs=/^vts(\d+)$/.exec(e.k||'');if(vk){gt[e.key]=1;got.push(giveItem(vtRoll(KID+'|'+e.key,+vk[1]),'vt'))}else if(vs){gt[e.key]=1;vsh+=+vs[1]}return}   // 👑 Bảng vàng Vua tiếng Việt
      if(!e||e.src!=='ls'||!e.key||gt[e.key])return;
      var s=/^lsm(\d+)$/.exec(e.k||'');if(s){gt[e.key]=1;sh+=+s[1];return}   // 🔩 mảnh rèn khi đạt huy chương Vàng (bố mẹ đổi 07/12/2026)
      var c=/^lsc(\d)$/.exec(e.k||'');if(c){lsChoose(e,+c[1]);return}   // 👑 rương tự chọn món (Đại khảo 4.000 năm lần đầu đạt 95%, bố mẹ chốt 08/12/2026): đánh dấu nhận khi con chọn xong
      var m=/^lsr(\d)(\d)$/.exec(e.k||'');if(!m)return;gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+m[1],+m[2]),'ls'))});
      if(sh){bagOf(S).shard+=sh;nk('do','🔩 Lịch sử: huy chương Vàng +'+sh+' mảnh rèn');dlgLater('<div class="big">🔩</div>Con đạt <b>huy chương Vàng Lịch sử</b>!<br>Thưởng <b>+'+sh+' mảnh rèn</b> để cường hoá đồ cho thú.',[['Tuyệt quá!',null,'ok']])}
      if(vsh){bagOf(S).shard+=vsh;nk('do','🔩 Bảng vàng Vua tiếng Việt hạng 1: +'+vsh+' mảnh rèn');dlgLater('<div class="big">🔩</div>'+(NL_ME?'Bạn':'Con')+' đứng <b>hạng 1 Bảng vàng Vua tiếng Việt</b>!<br>Thưởng <b>+'+vsh+' mảnh rèn</b> để cường hoá đồ cho thú.',[['Tuyệt quá!',null,'ok']])}
      if(got.length||sh||vsh)save()}catch(e){}return got}
    function checkDrops(){bagOf(S);if(!S.sp)return[];var E=learnEvents();
      if(S.dropT==null){S.dropT=E.length?E[E.length-1].t:Date.now();S.dropK=E.filter(function(e){return e.t===S.dropT}).map(function(e){return e.key});S.pity=0;S.dropDay={};save();return rankDrops().concat(lsDrops(),giftDrops())}   // lần đầu mở: chỉ tính các bài từ nay về sau
      var got=[],dd=S.dropDay||(S.dropDay={});
      var dk=S.dropK||(S.dropK=[]),ch=false;
      E.forEach(function(e){if(e.t<S.dropT||(e.t===S.dropT&&dk.indexOf(e.key)>=0))return;if(e.t>S.dropT){S.dropT=e.t;dk.length=0}dk.push(e.key);ch=true;var seed=KID+'|'+e.key,id=null;
        if(e.cup)id=quayMM(seed,DROP.cupMin);
        else{var day=new Date(e.t).toISOString().slice(0,10);if((dd[day]||0)>=DROP.perDay)return;S.pity=(+S.pity||0)+1;
          if(hash(seed)<DROP.rate||S.pity>=DROP.pity){id=buffItem(quayMM(seed),seed);dd[day]=(dd[day]||0)+1;S.pity=0}}
        if(id)got.push(giveItem(id,e.cup))});
      Object.keys(dd).sort().slice(0,-14).forEach(function(k){delete dd[k]});
      if(ch)save();return rankDrops().concat(lsDrops(),got,giftDrops())}
    /* BUFF ẨN của bố mẹ (Góc bố mẹ → ⚔️ Quản lý đấu thú → 🎁 Cân bằng đồ): ADM.buff[bé]={id,n,minR,g,l,fresh,gift}.
       n rương học tốt kế tiếp theo kiểu đồ bố mẹ chọn; gift = số rương tặng thêm (hiện như rương học tốt bình thường). Đã dùng lưu ở S.bu[id]. Con không thấy gì khác. */
    function buffNow(){var b=ADM&&ADM.buff&&ADM.buff[KID];if(!b||!b.id)return null;var bu=S.bu||(S.bu={});Object.keys(bu).forEach(function(k){if(k!==String(b.id))delete bu[k]});
      var x=bu[b.id]||(bu[b.id]={n:0,g:0});return{b:b,x:x}}
    function buffPick(seed,b){var r=Math.max(itParse(quayMM(seed)).r,Math.min(4,+b.minR||1)),gs=b.g?[b.g]:GK.slice(),ls=b.l?[b.l]:LK.slice(),C=[];
      gs.forEach(function(g){ls.forEach(function(l){C.push(itId(g,l,r))})});var col=bagOf(S).col;
      if(b.fresh){var F=C.filter(function(id){return !col[id]});if(F.length)C=F}
      return C[Math.floor(hash(seed+'b')*C.length)]}
    function buffItem(id,seed){var z=buffNow();if(!z||z.x.n>=(+z.b.n||0))return id;z.x.n++;setSrc('b');return buffPick(seed,z.b)}
    function giftDrops(){var z=buffNow(),got=[];if(!z)return got;var n=+z.b.gift||0;
      while(z.x.g<n){z.x.g++;var seed=KID+'|gift'+z.b.id+'_'+z.x.g;var it=buffPick(seed,z.b);setSrc('g');got.push(giveItem(it,0))}
      if(got.length)save();return got}
    return checkDrops();
  }

  /* lời chào trên rương (trước đây nằm trong showChests của nuoithu.html) */
  function title(x,kid){var B=window.BANK;return x.cup==='r1'?'🏆 Quà vô địch đấu trường tuần!':x.cup==='r2'?'🥈 Quà hạng nhì đấu trường tuần!':x.cup==='r3'?'🥉 Quà hạng ba đấu trường tuần!':x.cup==='ls'?'📜 Quà Lịch sử Việt Nam! Con giỏi quá!':x.cup==='vt'?'👑 Quà Bảng vàng Vua tiếng Việt! Giỏi quá!':x.cup==='tc'?'📚 Quà Truyện cổ tích! Con nghe truyện giỏi quá!':x.cup==='td'?'🏰 Rương Thủ thành 3 sao! Con giữ thành giỏi quá!':x.cup==='pd'?'✈️ Rương Phi đội thú 3 sao! Con bay giỏi quá!':x.cup==='pdb'?'👑 Trùm trên trời rơi đồ! Con hạ trùm giỏi quá!':x.cup==='bs'?'👹 Rương Săn boss! Con hạ boss giỏi quá!':x.cup==='tdb'?'👑 Trùm rơi đồ! Con hạ trùm giỏi quá!':x.cup==='wc'?((B&&B.newKid&&(B.newKid(kid)||{}).back)?'🎉 Quà bắt đầu lại! Con quay lại học giỏi quá!':'🌸 Quà chào mừng bạn mới! Chúc con học vui nhé!'):/^r[4-7]$/.test(x.cup)?'🎖️ Quà hạng '+x.cup.slice(1)+' đấu trường tuần! Cố lên con nhé!':x.cup?'🏆 Quà cúp vô địch tuần!':'🎁 Con học tốt nên nhận được rương!'}

  /* ---------- món đã mở ở màn khác (mỗi máy): Nuôi thú bỏ qua khi trao, không mở lại lần nữa ---------- */
  var SEEN='ruong_seen_v1',KEEP=7*864e5;
  function sig(x){return x.id+'|'+(x.cup||0)}
  function seenL(kid){var a=lsGet(SEEN,{})||{},n=Date.now();return (a[kid]||[]).filter(function(z){return z&&n-z[1]<KEEP})}
  function seenAdd(kid,x){var a=lsGet(SEEN,{})||{},L=seenL(kid);L.push([sig(x),Date.now()]);a[kid]=L.slice(-40);lsSet(SEEN,a)}
  /* bỏ khỏi list các món đã mở ở màn khác; take = Nuôi thú đã trao thì xoá dấu */
  function unseen(kid,list,take){var L=seenL(kid),out=[],hit=0;list.forEach(function(x){var i=-1;for(var j=0;j<L.length;j++)if(L[j][0]===sig(x)){i=j;break}
    if(i>=0){L.splice(i,1);hit++}else out.push(x)});
    if(take&&hit){var a=lsGet(SEEN,{})||{};a[kid]=L;lsSet(SEEN,a)}out.hit=hit;return out}

  /* ---------- giao diện rương ---------- */
  var CSS='.rg-ov{position:fixed;inset:0;background:rgba(15,23,42,.55);display:grid;place-items:center;z-index:9500;padding:max(12px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));font-family:Nunito,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1E293B;touch-action:manipulation}'+
    '.rg-ov>.rg-card{position:relative;background:#fff;border-radius:24px;padding:20px 18px;max-width:440px;width:100%;text-align:center;font-size:18px;font-weight:700;line-height:1.45;max-height:calc(100dvh - 24px);overflow-x:hidden;overflow-y:auto;box-shadow:0 20px 50px rgba(0,0,0,.3)}'+
    '.rg-t{font-weight:900;font-size:21px}.rg-n{color:#4F5D73;font-size:15px;margin-top:4px}'+
    '.rg-box{position:relative;display:block;margin:6px auto 0;width:240px;max-width:72vw;aspect-ratio:1/1;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}'+
    '.rg-box img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:1;-webkit-user-drag:none;user-select:none}'+
    '.rg-box .rg-c{animation:rgWob 1.6s ease-in-out infinite;transform-origin:50% 92%}.rg-box .rg-o{opacity:0}'+
    '.rg-box.op .rg-c{animation:none;opacity:0}.rg-box.op .rg-o{opacity:1;animation:rgPop .45s cubic-bezier(.3,1.6,.5,1)}'+
    '.rg-sp{position:absolute;font-size:26px;animation:rgTw 1.4s ease-in-out infinite;z-index:2;pointer-events:none}'+
    '.rg-kn{display:inline-block;margin-top:4px;padding:4px 16px;border-radius:999px;color:#fff;font-weight:900;font-size:19px;box-shadow:0 3px 0 rgba(0,0,0,.18)}.rg-why{margin:6px auto 0;max-width:340px;font-size:16px;font-weight:700;color:#475569}'+
    '.rg-hint{margin-top:6px;font-size:20px;font-weight:900;color:#B45309;animation:rgBob 1s ease-in-out infinite}'+
    '.rg-rays{position:absolute;left:50%;top:44%;width:340px;height:340px;margin:-170px 0 0 -170px;border-radius:50%;background:repeating-conic-gradient(var(--rc) 0 10deg,transparent 10deg 24deg);opacity:0;pointer-events:none;-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%)}'+
    '.rg-card.op .rg-rays,.rg-card.op1 .rg-rays{animation:rgRay 6s linear infinite,rgIn .4s ease-out forwards}'+
    '.rg-it{position:relative;z-index:1;margin:6px auto;width:190px;height:190px;max-width:56vw;max-height:56vw;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,var(--rb),#fff 70%);animation:rgPop .6s cubic-bezier(.3,1.6,.5,1)}'+
    '.rg-it img{width:86%;height:86%;object-fit:contain;animation:rgSpin 1.1s ease-out}'+
    '.rg-r{position:relative;z-index:1;font-weight:900;font-size:19px;margin-top:2px}.rg-nm{position:relative;z-index:1;font-weight:900;font-size:23px}.rg-st{color:#4F5D73;font-size:16px}.rg-d{margin-top:8px;font-weight:700}'+
    '.rg-btn{position:relative;z-index:1;margin:14px auto 0;min-height:56px;min-width:190px;padding:0 26px;border-radius:16px;border:2px solid #16A34A;background:#15803D;color:#fff;font:inherit;font-size:20px;font-weight:900;box-shadow:0 4px 0 #15803D;cursor:pointer;touch-action:manipulation}'+
    '.rg-btn:active{transform:translateY(3px);box-shadow:0 1px 0 #15803D}'+
    '@keyframes rgWob{0%,62%,100%{transform:none}68%{transform:rotate(-5deg) scale(1.03)}74%{transform:rotate(5deg) scale(1.03)}80%{transform:rotate(-3deg)}86%{transform:rotate(2deg)}}'+
    '@keyframes rgTw{0%,100%{transform:scale(.6);opacity:.3}50%{transform:scale(1.1);opacity:1}}@keyframes rgBob{0%,100%{transform:none}50%{transform:translateY(-4px)}}'+
    '@keyframes rgRay{to{transform:rotate(360deg)}}@keyframes rgIn{to{opacity:.55}}@keyframes rgPop{0%{transform:scale(.2)}100%{transform:scale(1)}}@keyframes rgSpin{0%{transform:rotate(-25deg) scale(.6);filter:brightness(3)}100%{transform:none;filter:none}}'+
    '@media (max-height:560px){.rg-box{width:170px}.rg-it{width:130px;height:130px}.rg-ov>.rg-card{padding:12px 16px}.rg-btn{margin-top:8px}}'+
    '@media (prefers-reduced-motion:reduce){.rg-box .rg-c,.rg-sp,.rg-hint,.rg-card.op .rg-rays{animation:none}}';
  function css(){if(document.getElementById('rgCss'))return;var s=document.createElement('style');s.id='rgCss';s.textContent=CSS;(document.head||document.documentElement).appendChild(s)}
  /* ảnh rương vẽ bằng Gemini (16/12/2026): rương gỗ cho đồ Thường/Hiếm, rương tím hoàng gia cho đồ Sử thi/Huyền thoại */
  /* 5 loại rương, ảnh vẽ bằng Gemini (16/12/2026, anh chọn): r1 Thường (gỗ, đai sắt), r2 Hiếm (xanh, bạc), r3 Sử thi (tím hoàng gia), r4 Huyền thoại (vàng), ngay = rương báu hàng ngày (xu) */
  var KCOL={ngay:'#F97316'};
  function BOX(k){return '<img class="rg-c" alt="" draggable="false" src="img/ruong/'+k+'-dong.webp"><img class="rg-o" alt="" draggable="false" src="img/ruong/'+k+'-mo.webp">'}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  /* vì sao con được rương này */
  function why(x,kid){var c=x.cup,B=window.BANK,m;
    var s=c==='td'?'Lần đầu con đạt 3 sao ở cửa 5, 10, 15 hoặc 20 của Thủ thành.':c==='pd'?'Lần đầu con đạt 3 sao ở cửa 5, 10, 15 hoặc 20 của Phi đội thú.':c==='tdb'?'Con hạ được trùm trong Thủ thành, trùm rơi rương.':c==='pdb'?'Con hạ được trùm trên trời trong Phi đội thú.':
      c==='bs'?'Cứ qua 5 cấp Săn boss con được một rương.':c==='ls'?'Con học Lịch sử Việt Nam chăm và giỏi.':c==='vt'?'Con có tên trên Bảng vàng Vua tiếng Việt của tuần.':c==='tc'?'Con nghe đủ 10 truyện cổ tích và trả lời giỏi.':
      c==='g'?'Bố mẹ tặng con vì con cố gắng.':c==='wc'?((B&&B.newKid&&(B.newKid(kid)||{}).back)?'Quà mừng con quay lại học.':'Quà chào mừng bạn mới vào Góc học tập.'):(m=/^r(\d+)$/.exec(c||''))?'Con đứng hạng '+m[1]+' đấu trường tuần.':
      c?'Con giành cúp vô địch tuần.':'Con làm bài tốt, được sao nên may mắn trúng rương.';
    return B&&B.nl&&B.nl(kid)?s.replace(/\bcon\b/g,'bạn').replace(/^Con/,'Bạn'):s}
  var AC=null;
  function chime(k){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var t=AC.currentTime,f=k==='level'?[523,659,784,1047]:[523,659,784];
    f.forEach(function(hz,i){var o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t+i*.09);g.gain.exponentialRampToValueAtTime(.18,t+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+.35);o.connect(g);g.connect(AC.destination);o.start(t+i*.09);o.stop(t+i*.09+.4)})}catch(e){}}
  function readMn(kid,txt){try{if(window.BANK&&BANK.mn&&BANK.mn(kid)&&window.GIONG&&GIONG.say)GIONG.say([[txt,'vi']],{rate:{vi:.92}})}catch(e){}}
  /* khung chung: rương đóng có tên loại rương và lý do; chạm → nắp mở → reveal() trả về phần hiện sau khi mở. o: {k, col, t, name, why, more, kid, snd, onOpen, reveal, after} */
  function chest(o){css();var snd=o.snd||chime;
    var w=document.createElement('div');w.className='nt-dlg rg-ov';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML='<div class="rg-card" style="--rc:'+o.col+';--rb:'+o.col+'55"><div class="rg-rays"></div><div class="rg-t">'+esc(o.t)+'</div>'+
      '<div class="rg-s1"><button class="rg-box" type="button" aria-label="Chạm để mở '+esc(o.name)+'">'+BOX(o.k)+'<span class="rg-sp" style="left:4%;top:8%">✨</span><span class="rg-sp" style="right:2%;top:30%;animation-delay:.5s">✨</span><span class="rg-sp" style="left:12%;bottom:6%;animation-delay:.9s">⭐</span></button>'+
      '<div class="rg-kn" style="background:linear-gradient(rgba(0,0,0,.42),rgba(0,0,0,.42)),'+o.col+'">'+esc(o.name)+'</div><div class="rg-why">'+esc(o.why)+'</div>'+
      '<div class="rg-hint">👆 Chạm vào rương để mở!</div>'+(o.more?'<div class="rg-n">Còn '+o.more+' rương nữa đang chờ con</div>':'')+'</div></div>';
    document.body.appendChild(w);readMn(o.kid,o.name+'! '+o.why+' Chạm vào rương để mở nhé!');
    var card=w.firstChild,box=w.querySelector('.rg-box'),opened=false;
    box.onclick=function(){if(opened)return;opened=true;box.classList.add('op');card.classList.add('op1');snd('win');try{o.onOpen&&o.onOpen()}catch(e){}
      setTimeout(function(){card.classList.add('op');w.querySelector('.rg-s1').outerHTML=o.reveal();
        var b=w.querySelector('.rg-btn');b.onclick=function(){w.remove();o.after&&o.after()};try{b.focus({preventScroll:true})}catch(e){}o.shown&&o.shown(snd)},700)}}
  /* rương đồ. list: [{id, cup, dup, sh, bsh}]; opt: {kid, snd(k), stats(x) → chữ chỉ số, note: dòng dưới món, onOpen(x): lúc bé chạm mở} */
  function show(list,done,opt){opt=opt||{};if(!list.length){done&&done();return}
    var x=list.shift(),r=itParse(x.id).r||1,kid=opt.kid;
    chest({k:'r'+r,col:RCOL[r-1],t:title(x,kid),name:'Rương '+RAR[r-1],why:why(x,kid),more:list.length,kid:kid,snd:opt.snd,onOpen:function(){opt.onOpen&&opt.onOpen(x)},
      reveal:function(){var st=opt.stats?opt.stats(x):'';return '<div class="rg-it"><img alt="" draggable="false" src="img/do/'+esc(x.id)+'.webp"></div><div class="rg-r" style="color:'+RCOL[r-1]+'">'+RAR[r-1]+'</div><div class="rg-nm">'+esc(itName(x.id))+'</div>'+(st?'<div class="rg-st">'+st+'</div>':'')+
          (x.mm?'<div class="rg-d" style="color:#15803D">🍀 May Mắn của Đại Ấn: rương lên một bậc!</div>':'')+(x.dup?'<div class="rg-d">Con đã có món này rồi → đổi thành <b>'+x.sh+' 🔩 mảnh rèn</b></div>':'')+(x.bsh?'<div class="rg-d">Kèm theo <b>+'+x.bsh+' 🔩 mảnh rèn</b></div>':'')+(opt.note?'<div class="rg-n">'+opt.note+'</div>':'')+
          '<button class="rg-btn nt-btn ok" type="button">'+(list.length?'Mở rương tiếp ('+list.length+')':'Tuyệt vời!')+'</button>'},
      shown:function(snd){snd(r>=3?'level':'win');readMn(kid,'Con nhận được '+itName(x.id)+'!')},after:function(){show(list,done,opt)}})}
  /* 🎁 rương báu hàng ngày (xu): o = {kid, xu, why, note, done} */
  function showXu(o){chest({k:'ngay',col:KCOL.ngay,t:'🎁 Rương báu hôm nay!',name:'Rương báu hàng ngày',why:o.why||'Con đạt đủ 10/15 cúp hôm nay.',kid:o.kid,
    reveal:function(){return '<div class="rg-it"><img alt="" draggable="false" src="img/ruong/ngay-mo.webp"></div><div class="rg-nm">+'+(+o.xu||0)+' 🪙 xu</div>'+(o.note?'<div class="rg-n">'+o.note+'</div>':'')+'<button class="rg-btn nt-btn ok" type="button">Tuyệt vời!</button>'},
    shown:function(snd){snd('level');readMn(o.kid,'Con nhận được '+o.xu+' xu!')},after:o.done})}

  /* ---------- xem trước ở các màn khác: tính trên bản sao, không ghi dữ liệu thú ---------- */
  function admin(){var a=lsGet('thu_admin_v1',null),B=window.BANK,t=+lsGet('ruong_adm_t',0)||0;
    if(B&&B.db&&Date.now()-t>30*6e4){lsSet('ruong_adm_t',Date.now());try{B.db.doc('thu-cung/_admin').get().then(function(sa){if(sa.exists){var xa=sa.data()||{};lsSet('thu_admin_v1',typeof xa.json==='string'?JSON.parse(xa.json):{})}}).catch(nop)}catch(e){}}
    return a||{}}
  function peek(kid){var B=window.BANK,T=window.THIDUA;if(!B||!T||!T.tcOf)return[];var o=T.tcOf(kid);if(!o||!o.sp)return[];
    var S=JSON.parse(JSON.stringify(o));bagOf(S);
    var give=function(id,cup){var b=bagOf(S),dup=b.bag[id]!=null,r=itParse(id).r;b.col[id]=1;if(dup)b.shard+=DROP.dupShard[r-1];else{b.bag[id]=0;var g=itParse(id).g;if(!b.eqp[g])b.eqp[g]=id}return{id:id,dup:dup,cup:cup||0,sh:dup?DROP.dupShard[r-1]:0}};
    try{return drops({S:S,kid:kid,B:B,T:T,adm:admin(),give:give,nl:B.nl&&B.nl(kid)})}catch(e){return[]}}
  var GET=null,PT=0;
  function busy(){return [].some.call(document.querySelectorAll('.rg-ov,.nt-dlg,[role="dialog"]'),function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'})}   // cửa sổ khác đang mở (báo sao, chat…) thì chờ
  function poke(ms){clearTimeout(PT);PT=setTimeout(run,ms==null?1500:ms)}
  function run(){var kid=GET&&GET();if(!kid)return;if(document.hidden){poke(3000);return}if(busy()){poke(1500);return}
    var L=unseen(kid,peek(kid));if(!L.length)return;
    var Q=window.POPQ;if(Q&&Q.free&&!Q.free()){poke(Q.ok()?1500:3000);return}   // 🪟 17/12/2026 (mục 7): chỉ hiện ở màn kết quả / khi về trang chính, mỗi lần một cửa sổ (hàng chờ POPQ ở index.html)
    show(L,function(){poke(800)},{kid:kid,note:'🎒 Đồ đã cất vào túi đồ trong 🐾 Nuôi thú',onOpen:function(x){seenAdd(kid,x)}})}
  /* trang chính gọi một lần: getKid() trả về bé đang dùng màn hiện tại (null = không hiện rương ở đây) */
  function watch(getKid){GET=getKid;var B=window.BANK;if(B&&B.onChange)B.onChange(function(){poke()});document.addEventListener('visibilitychange',function(){if(!document.hidden)poke()});poke(2500)}

  window.RUONG = { DROP: DROP, NAMES: NAMES, RAR: RAR, RCOL: RCOL, hash: hash, rollItem: rollItem, itName: itName, drops: drops, title: title, show: show, showXu: showXu, unseen: unseen, peek: peek, watch: watch, poke: poke };
})();
