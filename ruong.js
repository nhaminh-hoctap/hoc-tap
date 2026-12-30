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
  var RAR = ['Thường', 'Hiếm', 'Sử thi', 'Huyền thoại', 'Thần thánh'], RCOL = ['#94A3B8', '#3B82F6', '#A855F7', '#F59E0B', '#E11D48'];   // Thần thánh (28/12/2026): chỉ rèn từ 3 món Huyền thoại giống nhau, không rương nào ra
  function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1274126177);h^=h>>>16;return (h>>>0)/4294967296}
  function itId(g,l,r){return g+'_'+l+'_'+r}
  function itParse(id){var p=String(id).split('_');return{g:p[0],l:p[1],r:+p[2]}}
  function itName(id){var x=itParse(id);return (NAMES[x.g]||[])[LK.indexOf(x.l)]+(x.r>1?' '+RAR[x.r-1]:'')}
  function bagOf(o){if(!o.bag)o.bag={};if(!o.eqp)o.eqp={};if(!o.col)o.col={};if(o.shard==null)o.shard=0;return o}
  /* cộng mảnh rèn của một phần thưởng, ghi mã vào o.mg để hai máy cùng trao thì gộp lại chỉ tính một lần (gop.js manhTrung, 31/12/2026); giữ 80 mã gần nhất */
  function themManh(o,key,n){bagOf(o).shard+=n;var g=o.mg||(o.mg={});g[key]=(+g[key]||0)+n;Object.keys(g).slice(0,-80).forEach(function(k){delete g[k]})}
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
    var MMU={},SEED='';
    function quayMM(seed,a,b){SEED=seed;var id=rollItem(seed,a,b),m=window.LINHAN?LINHAN.ruong(KID,S.la,id,seed):id;if(m!==id)MMU[m]=1;return m}
    function giveItem(id,cup){var x=give0(id,cup,SEED);if(MMU[id]&&x){x.mm=1;delete MMU[id]}return x}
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
      L.forEach(function(x){if(rg[x.wk]||x.r>10)return;rg[x.wk]=x.r;var seed=KID+'|rk'+x.wk,it=giveItem(rkRoll(seed,x.wk,x.r),'r'+x.r),sh=rkNew(x.wk)&&x.r===1?3:DROP.rkShard;themManh(S,'rk'+x.wk,sh);it.bsh=sh;got.push(it)});
      if(got.length)save()}catch(e){}rankShards();return got}
    /* 📜 rương Lịch sử Việt Nam (lichsu.html): dòng BANK src 'ls', k 'lsr<thấp nhất><cao nhất>' (0 = không chặn trên); mỗi key mở một lần (S.lsGot) */
    /* 👑 rương Bảng vàng Vua tiếng Việt (vuatv.html, anh chốt 15/12/2026): dòng BANK src 'vt', k 'vtk<hạng>' (độ hiếm như rương hạng đua tuần mới), k 'vts<số>' mảnh rèn */
    function vtRoll(seed,r){var u=hash(seed+'q')*100,R=r===1?4:r===2?(u<40?4:3):r===3?3:r<=6?(u<40?3:2):2;return quayMM(seed,R,R)}
    function lsDrops(){var got=[],sh=0,vsh=0;try{var gt=S.lsGot||(S.lsGot={});(B&&B.extList?B.extList(KID):[]).forEach(function(e){
      /* 🎁 rương học thêm theo mốc (28/12/2026): dòng src 'mc', k 'mcr', key 'mc|<thang>|<mốc>' */
      if(e&&e.src==='mc'){var mq=e.k==='mcr'&&/^mc\|(\w+)\|(\d+)$/.exec(e.key||'');if(!mq||gt[e.key])return;var mt=mocLoai(+mq[2]);if(mt.chon){lsChoose(e,4);return}
        gt[e.key]=1;var ms=KID+'|'+e.key,mr=hash(ms+'q')*100<mt.p?mt.b:mt.a;got.push(giveItem(quayMM(ms,mr,mr),'mc|'+mq[1]+'|'+mq[2]));return}
      if(e&&e.src==='mn'&&e.key&&!gt[e.key]){var q=/^mnr(\d)(\d)$/.exec(e.k||'');if(q){gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+q[1],+q[2]),'tc'))}return}   /* 📚 rương Truyện cổ tích của Sam (mamnon.html, 13/12/2026) */
      if(e&&e.src==='px'&&e.key&&!gt[e.key]){var pr=/^pxr(\d)(\d)$/.exec(e.k||'');if(pr){gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+pr[1],+pr[2]),'g'))}return}   // 🎁 rương bố mẹ thưởng (k 'pxr<thấp nhất><cao nhất>', 14/12/2026)
      if(e&&e.src==='vt'&&e.key&&!gt[e.key]){var vk=/^vtk(\d+)$/.exec(e.k||''),vs=/^vts(\d+)$/.exec(e.k||'');if(vk){gt[e.key]=1;got.push(giveItem(vtRoll(KID+'|'+e.key,+vk[1]),'vt'))}else if(vs){gt[e.key]=1;vsh+=+vs[1];themManh(S,e.key,+vs[1])}return}   // 👑 Bảng vàng Vua tiếng Việt
      if(!e||e.src!=='ls'||!e.key||gt[e.key])return;
      var s=/^lsm(\d+)$/.exec(e.k||'');if(s){gt[e.key]=1;sh+=+s[1];themManh(S,e.key,+s[1]);return}   // 🔩 mảnh rèn khi đạt huy chương Vàng (bố mẹ đổi 07/12/2026)
      var c=/^lsc(\d)$/.exec(e.k||'');if(c){lsChoose(e,+c[1]);return}   // 👑 rương tự chọn món (Đại khảo 4.000 năm lần đầu đạt 95%, bố mẹ chốt 08/12/2026): đánh dấu nhận khi con chọn xong
      var m=/^lsr(\d)(\d)$/.exec(e.k||'');if(!m)return;gt[e.key]=1;got.push(giveItem(quayMM(KID+'|'+e.key,+m[1],+m[2]),'ls'))});
      if(sh){nk('do','🔩 Lịch sử: huy chương Vàng +'+sh+' mảnh rèn');dlgLater('<div class="big">🔩</div>Con đạt <b>huy chương Vàng Lịch sử</b>!<br>Thưởng <b>+'+sh+' mảnh rèn</b> để cường hoá đồ cho thú.',[['Tuyệt quá!',null,'ok']])}
      if(vsh){nk('do','🔩 Bảng vàng Vua tiếng Việt hạng 1: +'+vsh+' mảnh rèn');dlgLater('<div class="big">🔩</div>'+(NL_ME?'Bạn':'Con')+' đứng <b>hạng 1 Bảng vàng Vua tiếng Việt</b>!<br>Thưởng <b>+'+vsh+' mảnh rèn</b> để cường hoá đồ cho thú.',[['Tuyệt quá!',null,'ok']])}
      if(got.length||sh||vsh)save()}catch(e){}return got}
    function checkDrops(){bagOf(S);if(!S.sp)return[];var E=learnEvents();
      if(S.dropT==null){S.dropT=E.length?E[E.length-1].t:Date.now();S.dropK=E.filter(function(e){return e.t===S.dropT}).map(function(e){return e.key});S.pity=0;S.dropDay={};save();return rankDrops().concat(lsDrops(),giftDrops())}   // lần đầu mở: chỉ tính các bài từ nay về sau
      var got=[],dd=S.dropDay||(S.dropDay={});
      var dk=S.dropK||(S.dropK=[]),ch=false;
      E.forEach(function(e){if(e.t<S.dropT||(e.t===S.dropT&&dk.indexOf(e.key)>=0))return;if(e.t>S.dropT){S.dropT=e.t;dk.length=0}dk.push(e.key);ch=true;var seed=KID+'|'+e.key,id=null;
        if(e.cup)id=quayMM(seed,DROP.cupMin);
        else{var dt=new Date(e.t),day=dt.getFullYear()+'-'+pad(dt.getMonth()+1)+'-'+pad(dt.getDate());/* 31/12/2026: ngày theo giờ máy, trước đây theo giờ quốc tế nên 7 giờ sáng mới sang ngày mới */if((dd[day]||0)>=DROP.perDay)return;S.pity=(+S.pity||0)+1;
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
  function title(x,kid){var B=window.BANK,mc=/^mc\|(\w+)\|(\d+)$/.exec(x.cup||'');if(mc&&MTH[mc[1]])return MTH[mc[1]].e+' Rương '+MTH[mc[1]].n+', mốc '+mc[2]+'!';return x.cup==='r1'?'🏆 Quà vô địch đấu trường tuần!':x.cup==='r2'?'🥈 Quà hạng nhì đấu trường tuần!':x.cup==='r3'?'🥉 Quà hạng ba đấu trường tuần!':x.cup==='ls'?'📜 Quà Lịch sử Việt Nam! Con giỏi quá!':x.cup==='vt'?'👑 Quà Bảng vàng Vua tiếng Việt! Giỏi quá!':x.cup==='tc'?'📚 Quà Truyện cổ tích! Con nghe truyện giỏi quá!':x.cup==='td'?'🏰 Rương Thủ thành 3 sao! Con giữ thành giỏi quá!':x.cup==='pd'?'✈️ Rương Phi đội thú 3 sao! Con bay giỏi quá!':x.cup==='pdb'?'👑 Trùm trên trời rơi đồ! Con hạ trùm giỏi quá!':x.cup==='bs'?'👹 Rương Săn boss! Con hạ boss giỏi quá!':x.cup==='tdb'?'👑 Trùm rơi đồ! Con hạ trùm giỏi quá!':x.cup==='wc'?((B&&B.newKid&&(B.newKid(kid)||{}).back)?'🎉 Quà bắt đầu lại! Con quay lại học giỏi quá!':'🌸 Quà chào mừng bạn mới! Chúc con học vui nhé!'):/^r[4-7]$/.test(x.cup)?'🎖️ Quà hạng '+x.cup.slice(1)+' đấu trường tuần! Cố lên con nhé!':x.cup?'🏆 Quà cúp vô địch tuần!':'🎁 Con học tốt nên nhận được rương!'}

  /* ===== 🎁 RƯƠNG HỌC THÊM THEO MỐC (anh chốt 28/12/2026) =====
     Mỗi lứa tuổi hai phần học khó, mỗi phần một thang riêng; đủ một mốc là được rương ngay, không giới hạn số rương một tuần.
     Vòng 5 mốc: 1 Hiếm · 2 Hiếm hoặc Sử thi (40%) · 3 Sử thi · 4 Sử thi hoặc Huyền thoại (30%) · 5 Huyền thoại; mốc 10, 20, 30… Huyền thoại TỰ CHỌN. May Mắn của Đại Ấn vẫn cộng, cao nhất Huyền thoại.
     Đếm thẳng từ sổ BANK nên máy nào cũng ra như nhau, không đọc thêm kho: Toán 'tnc|kt|<vòng>|<chuyên đề>', sách 'ts|<sách>|<phần>' (số chữ ghi ở cuối lời), Học nâng cao 'nc|<bài>|5',
     còn truyện, buổi Chữ và Số, từ Hiểu sâu là dòng src 'mc', k 'mcu', key 'mcu|<thang>|<mã>[,<mã>…]'. Rương: dòng src 'mc', k 'mcr', key 'mc|<thang>|<mốc>'. */
  var MOC_FROM='';   // để trống = tính cả bài cũ; ghi ngày yyyy-mm-dd = chỉ tính bài làm từ ngày đó (truyện mầm non không theo số này)
  /* số chữ thật của các phần sách đọc trước khi sổ ghi số chữ (28/12/2026) */
  var CU_CHU={'ck|ck01':795,'tt|tt03':478,'pino|pi01':280,'lc|lc01':767,'lc|lc02':559,'lc|lc03':1840,'lc|lc04':1205,'lc|lc05':687,'lc|lc05b':729,'lc|lc06':761,'tho|tho01':401,'tho|tho02':386,'tho|tho03':394,'tho|tho04':428,'tho|tho05':406,'tho|tho06':393};
  var MTH={toan:{n:'Toán nâng cao',e:'🧠',dv:'chuyên đề',lam:'đạt kiểm tra',app:'toannc',c:'#7C3AED'},doc:{n:'Đọc sách',e:'📚',dv:'chữ',lam:'đọc',app:'tusach',c:'#C2410C'},
    buoi:{n:'Chữ và Số nâng cao',e:'🔤',dv:'buổi',lam:'học',app:'mamnon',c:'#0369A1'},truyen:{n:'Truyện cổ tích',e:'📖',dv:'truyện',lam:'nghe hết',app:'truyen',c:'#BE185D'},
    nc:{n:'Học nâng cao',e:'🚀',dv:'bài',lam:'đạt',app:'nangcao',c:'#0F766E'},sau:{n:'Học từ sâu',e:'💎',dv:'từ',lam:'hiểu sâu',app:'tusau',c:'#1D4ED8'}};
  var SOV=null;function soV(n){try{SOV=SOV||new Intl.NumberFormat('vi-VN');return SOV.format(+n||0)}catch(e){return String(+n||0)}}
  function mocBuoc(kid,th){return th==='toan'?1:th==='doc'?(kid==='hung'?1500:/^(thanhnghi|zin|bi|khoi)$/.test(kid)?10000:6000):th==='buoi'?20:th==='truyen'?15:th==='nc'?20:50}
  function mocThang(kid){var B=window.BANK,k=B&&B.kid&&B.kid(kid);return !k?[]:k.mn?['buoi','truyen']:k.nl?['nc','sau']:['toan','doc']}
  /* loại rương của mốc n: a, b là bậc thấp, cao; p là % ra bậc cao */
  function mocLoai(n){var m=(n-1)%5;return n%10===0?{a:4,b:4,p:0,chon:1,t:'Huyền thoại tự chọn'}:m===0?{a:2,b:2,p:0,t:'Hiếm'}:m===1?{a:2,b:3,p:40,t:'Hiếm hoặc Sử thi'}:m===2?{a:3,b:3,p:0,t:'Sử thi'}:m===3?{a:3,b:4,p:30,t:'Sử thi hoặc Huyền thoại'}:{a:4,b:4,p:0,t:'Huyền thoại'}}
  /* số chữ của một phần sách đã đọc: ghi ở cuối lời dòng sổ; dòng cũ chưa ghi thì ước theo xu */
  function chuOf(kid,e){var m=/ · ([\d.]+) chữ$/.exec(e.r||'');return m?+m[1].replace(/\./g,''):CU_CHU[String(e.key).slice(3)]?CU_CHU[String(e.key).slice(3)]:/^(thanhnghi|zin|bi|khoi)$/.test(kid)?(+String(e.k).slice(3)||4)/4*300:kid==='hung'?80:(+String(e.k).slice(3)||4)/4*150}
  function ngay(t){var d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  /* số đã học của từng thang + các rương đã đạt: {<thang>: {n, r: {<mốc>: lúc đạt}}} */
  function mocDem(kid){var B=window.BANK,o={},A={},cu=0;mocThang(kid).forEach(function(t){o[t]={n:0,r:{}};A[t]={}});
    (B&&B.extList?B.extList(kid):[]).forEach(function(e){var k=e&&e.key,m;if(!k)return;
      if(e.src==='mc'){if((m=/^mc\|(\w+)\|(\d+)$/.exec(k))&&o[m[1]])o[m[1]].r[m[2]]=e.t;else if((m=/^mcu\|(\w+)\|(.+)$/.exec(k))&&A[m[1]])m[2].split(',').forEach(function(x){A[m[1]][x]=1});return}
      if(o.truyen){if((m=/^mn\|tc\|(.+)$/.exec(k)))A.truyen[m[1]]=1;else if((m=/^mn\|tr\|(\d+)$/.exec(k)))cu=Math.max(cu,+m[1]);return}
      if(ngay(e.t)<MOC_FROM)return;
      if(o.toan&&/^tnc\|kt\|/.test(k))A.toan[k]=1;
      else if(o.nc&&/^nc\|[^|]+\|5$/.test(k)&&!/^nc\|m\|/.test(k))A.nc[k]=1;
      else if(o.doc&&/^ts\|/.test(k))A.doc[k]=chuOf(kid,e)});
    Object.keys(o).forEach(function(t){Object.keys(A[t]).forEach(function(k){o[t].n+=t==='doc'?A[t][k]:1})});
    if(o.truyen)o.truyen.n=Math.max(0,o.truyen.n-cu);   // truyện đã đổi rương cũ (mn|tr|10, 20…) thì thôi, truyện lẻ được tính tiếp
    return o}
  /* ghi rương cho các mốc đã đạt; trả về số rương mới */
  function mocNhan(kid){var B=window.BANK,c=0;if(!B||!B.add||!B.extHas||!B.extHas(kid)||(window.PORTAL&&PORTAL.parent))return 0;var D=mocDem(kid);
    mocThang(kid).forEach(function(t){var n=Math.floor(D[t].n/mocBuoc(kid,t)+1e-9);for(var i=1;i<=n;i++)if(!D[t].r[i]&&B.add(kid,{v:0,src:'mc',k:'mcr',key:'mc|'+t+'|'+i,r:'🎁 '+MTH[t].n+' đạt mốc '+i+': rương '+mocLoai(i).t}))c++});return c}
  /* ghi phần vừa học của thang không có dòng sổ riêng */
  function mocGhi(kid,t,ma,r){var B=window.BANK;if(!B||!B.add||mocThang(kid).indexOf(t)<0||(window.PORTAL&&PORTAL.parent))return;try{B.add(kid,{v:0,src:'mc',k:'mcu',key:'mcu|'+t+'|'+ma,r:r})}catch(e){}}
  var CHO=null;
  function choChon(kid){var T=window.THIDUA,o=T&&T.tcOf?T.tcOf(kid):null,gt=(o&&o.lsGot)||{},n=0,D=mocDem(kid);Object.keys(D).forEach(function(t){Object.keys(D[t].r).forEach(function(i){if(mocLoai(+i).chon&&!gt['mc|'+t+'|'+i])n++})});return n}
  function chonNhac(kid){if(!CHO)return;var key=CHO.key+'|'+today(),K='ruong_chon_'+kid;if(lsGet(K,'')===key)return;var Q=window.POPQ;if(Q&&Q.free&&!Q.free()){poke(3000);return}lsSet(K,key);
    var m=/^mc\|(\w+)\|(\d+)$/.exec(CHO.key),x=xung(kid);css();var w=document.createElement('div');w.className='nt-dlg rg-ov';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML='<div class="rg-card" style="--rc:'+RCOL[3]+';--rb:'+RCOL[3]+'55"><div class="rg-t">👑 '+MTH[m[1]].n+' mốc '+m[2]+'!</div><div class="rg-box">'+BOX('r4')+'</div><div class="rg-kn" style="background:#B45309">Rương Huyền thoại tự chọn</div><div class="rg-why">'+x[1]+' được chọn một trong 20 món Huyền thoại. Rương đang chờ ở Nuôi thú.</div><button class="rg-btn" type="button">Vào chọn món</button><br><button class="mc-sau" type="button">Để sau</button></div>';
    document.body.appendChild(w);var b=w.querySelectorAll('button');b[0].onclick=function(){w.remove();if(window.PORTAL&&PORTAL.open)PORTAL.open('thu')};b[1].onclick=function(){w.remove()};readMn(kid,'Rương Huyền thoại tự chọn! Con được chọn một món mình thích.')}
  function xung(kid){var B=window.BANK;return B&&B.nl&&B.nl(kid)?['bạn','Bạn']:['con','Con']}
  /* tình trạng một thang, dùng cho mọi chỗ hiện tiến độ */
  function mocTinh(kid,t,D){D=D||mocDem(kid);var b=mocBuoc(kid,t),n=D[t].n,xong=Math.floor(n/b+1e-9),ke=xong+1,co=n-xong*b;return{t:t,x:MTH[t],b:b,n:n,xong:xong,ke:ke,co:co,con:b-co,loai:mocLoai(ke),r:D[t].r,pc:Math.min(100,Math.round(co/b*100))}}
  function mocLoi(s,kid){return 'Còn '+soV(s.con)+' '+s.x.dv+' nữa là được rương '+s.loai.t}
  function cung(kid,t){var B=window.BANK;return (B&&B.activeKids?B.activeKids():[]).filter(function(k){return mocThang(k.id).indexOf(t)>=0&&B.bm(k.id)===B.bm(kid)})}
  /* % lộ trình: 100% là đủ 10 rương theo mức của từng bé, nên lớp nào cũng so được với nhau (đọc sách mỗi lớp một mức chữ, anh chốt 28/12) */
  function mocPt(v,kid,t){return v/(mocBuoc(kid,t)*10)*100}
  function ptN(p){return (p>0&&p<10?Math.max(.1,Math.round(p*10)/10):Math.round(p)).toLocaleString('vi-VN')+'%'}
  function hangL(kid,t){return cung(kid,t).map(function(k){var v=mocDem(k.id)[t].n;return{k:k,v:v,n:Math.floor(v/mocBuoc(k.id,t)+1e-9),p:mocPt(v,k.id,t)}}).sort(function(a,b){return b.p-a.p})}
  function hangD(z,i,kid,t){return '<div class="mc-r'+(z.k.id===kid?' me':'')+'"><b>'+(i<3&&z.v?['🥇','🥈','🥉'][i]:i+1)+'</b><span>'+esc(z.k.av||'')+' '+esc(z.k.name)+(z.k.id===kid?' ('+xung(kid)[0]+')':'')+'<u><i style="width:'+Math.min(100,z.p)+'%"></i></u></span><em>'+(t==='doc'?ptN(z.p):z.n+' rương · '+soV(z.v)+' '+MTH[t].dv)+'</em></div>'}
  /* 🏁 bảng xếp hạng theo % lộ trình: 5 bạn đầu và chính bé */
  function mocHang(kid,t){if(mocThang(kid).indexOf(t)<0)return '';mcss();var L=hangL(kid,t),h='',me=-1;if(L.length<2)return '';L.forEach(function(z,i){if(z.k.id===kid)me=i});
    if(!L[0].v)h='<span class="mc-d" style="display:block">Chưa ai xuất phát. '+xung(kid)[1]+' đọc xong một bài là dẫn đầu ngay!</span>';
    else L.forEach(function(z,i){if((i<5&&z.v)||i===me)h+=hangD(z,i,kid,t)});
    return '<button type="button" class="mc" onclick="RUONG.MOC.mo(\''+kid+'\',\''+t+'\')"><span class="mc-h"><b>🏁 Đua '+MTH[t].n.toLowerCase()+'</b><small>tính theo % lộ trình ›</small></span>'+h+'</button>'}
  function rImg(n,mo){return '<img alt="" draggable="false" src="img/ruong/r'+mocLoai(n).b+(mo?'-mo':'-dong')+'.webp">'}
  var MCSS='.mc{--mc:#7C3AED;display:block;width:100%;box-sizing:border-box;text-align:left;margin:12px 0;padding:12px 14px;border:0;border-radius:20px;background:radial-gradient(120% 160% at 100% 0,#FFF3C4,#FFFDF5 55%);box-shadow:inset 0 0 0 2px #F6D365;color:#3B2F0B;font:700 16px/1.35 Nunito,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}'+
    '.mc-h{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:baseline;justify-content:space-between}.mc-h b{font-size:18px;font-weight:900}.mc-h small{font-size:14.5px;font-weight:800;color:#7A5B00}'+
    '.mc-l{display:flex;gap:2px;margin:8px 0 6px}.mc-o{position:relative;flex:1 1 0;min-width:0;text-align:center;font-size:12px;font-weight:900;color:#75590F}.mc-o img{display:block;width:100%;max-width:58px;margin:0 auto;aspect-ratio:1/1;object-fit:contain;pointer-events:none}.mc-o:not(.x,.k) img{opacity:.62}.mc-o.x{color:#15803D}.mc-o.k{color:#B45309}.mc-o.k img{animation:mcL 2.2s ease-in-out infinite}.mc-o.v::before{content:"👑";position:absolute;left:0;right:0;top:-9px;font-size:13px;z-index:1}'+
    '@keyframes mcL{0%,70%,100%{transform:none}76%{transform:rotate(-7deg) scale(1.08)}84%{transform:rotate(7deg) scale(1.08)}92%{transform:rotate(-3deg)}}'+
    '.mc-b{height:14px;border-radius:8px;background:#F3E3AE;overflow:hidden}.mc-b i{display:block;height:100%;min-width:0;border-radius:8px;background:linear-gradient(90deg,#F59E0B,#EF4444)}.mc-n{margin-top:6px;font-size:16px;font-weight:900}.mc-n em{font-style:normal;font-weight:800;color:#7A5B00;font-size:14.5px}.mc-d{margin-top:3px;font-size:14.5px;color:#6B5310}'+
    '.mc-c{display:inline-block;margin-top:6px;padding:4px 12px;border-radius:999px;background:#B45309;color:#fff;font-weight:900;font-size:15px}'+
    '.mc-w{position:fixed;inset:0;z-index:9450;background:rgba(15,23,42,.6);display:grid;place-items:center;padding:max(12px,env(safe-area-inset-top)) 12px max(12px,env(safe-area-inset-bottom));font-family:Nunito,system-ui,sans-serif}.mc-w>div{position:relative;background:#fff;color:#1E293B;border-radius:24px;width:100%;max-width:560px;max-height:calc(100dvh - 24px);overflow:auto;padding:18px 16px;font-size:16px;font-weight:700;line-height:1.4}.mc-w h3{margin:0 52px 4px 0;font-size:22px;font-weight:900}.mc-w h4{margin:14px 0 6px;font-size:17px;font-weight:900}'+
    '.mc-x{position:absolute;right:10px;top:10px;width:46px;height:46px;border-radius:50%;border:0;background:#F1F5F9;font-size:20px;font-weight:900;color:#334155;cursor:pointer}.mc-t{display:grid;gap:5px}.mc-t div{display:flex;align-items:center;gap:10px;padding:5px 10px;border-radius:14px;background:#F8FAFC}.mc-t img{width:40px;height:40px;object-fit:contain;flex:none}.mc-t span{flex:1;min-width:0}.mc-t em{font-style:normal;font-weight:900;color:#64748B;font-size:15px;text-align:right}.mc-t .x{background:#ECFDF3}.mc-t .x em{color:#15803D}.mc-t .k{background:#FFF7DB;box-shadow:inset 0 0 0 2px #F6C945}.mc-t .k em{color:#B45309}.mc-t .me{background:#FFF7DB}'+
    '.mc-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px}.mc.mc-s{display:flex;align-items:center;gap:12px;margin:0;padding:10px 14px 10px 10px}.mc-s>img{width:62px;height:62px;object-fit:contain;flex:none}.mc-s>span{flex:1;min-width:0}.mc-s .mc-h b{font-size:17px}@media(max-width:520px){.mc-s .mc-h small{flex-basis:100%}}.mc-s .mc-b{height:12px;margin-top:4px}'+
    '.mc-r{display:flex;align-items:center;gap:10px;padding:5px 8px;margin-top:5px;border-radius:12px;background:#ffffffb8}.mc-r.me{background:#FFE9A8}.mc-r b{width:26px;text-align:center;font-weight:900}.mc-r span{flex:1;min-width:0;line-height:1.25}.mc-r u{display:block;height:8px;margin-top:3px;border-radius:5px;background:#F3E3AE;overflow:hidden;text-decoration:none}.mc-r u i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#F59E0B,#EF4444)}.mc-r em{font-style:normal;font-weight:900;color:#9A4708}'+
    '.mc-sau{margin-top:8px;min-height:46px;padding:0 18px;border:0;background:none;font:800 16px Nunito,sans-serif;color:#64748B;cursor:pointer}'+
    '@media(max-width:560px){.mc{padding:11px 10px}.mc-l{flex-wrap:wrap;row-gap:8px}.mc-o{flex:0 0 calc(20% - 2px)}.mc-o img{max-width:46px}.mc-l.g .mc-o:not(.g5){display:none}}@media(prefers-reduced-motion:reduce){.mc-o.k img{animation:none}}';
  function mcss(){if(document.getElementById('mcCss'))return;var s=document.createElement('style');s.id='mcCss';s.textContent=MCSS;(document.head||document.documentElement).appendChild(s)}
  /* thẻ tiến độ 10 rương; chạm vào xem chi tiết */
  function mocThe(kid,t){if(mocThang(kid).indexOf(t)<0)return '';mcss();var s=mocTinh(kid,t),d=Math.floor(s.xong/10)*10,h='',half=s.xong%10>=5?1:0;
    for(var i=d+1;i<=d+10;i++){var x=i<=s.xong,k=i===s.ke;h+='<span class="mc-o'+(x?' x':k?' k':'')+(mocLoai(i).chon?' v':'')+((i-d>5)===!!half?' g5':'')+'">'+rImg(i,x)+(x?'✓':i)+'</span>'}
    var L=hangL(kid,t).filter(function(z){return z.v>0}),f=L[0],c=choChon(kid);
    return '<button type="button" class="mc" onclick="RUONG.MOC.mo(\''+kid+'\',\''+t+'\')"><span class="mc-h"><b>🎁 Rương '+s.x.n+'</b><small>'+(s.xong?'đã được '+s.xong+' rương':'rương đầu tiên đang chờ')+' ›</small></span><span class="mc-l g">'+h+'</span>'+
      '<span class="mc-b" style="display:block"><i style="width:'+s.pc+'%"></i></span><span class="mc-n" style="display:block">'+mocLoi(s,kid)+(s.b>1?' <em>('+soV(s.co)+'/'+soV(s.b)+')</em>':'')+'</span>'+
      (t!=='doc'&&f&&L.length>1?'<span class="mc-d" style="display:block">🏁 '+(f.k.id===kid?xung(kid)[1]+' đang dẫn đầu, cố giữ nhé!':esc(f.k.name)+' đang dẫn đầu với '+(f.n?f.n+' rương':soV(f.v)+' '+s.x.dv)+', đuổi theo nào!')+'</span>':'')+
      (c?'<span class="mc-c">👑 '+c+' rương tự chọn đang chờ ở Nuôi thú</span>':'')+'</button>'}
  /* hai thanh nhỏ ở trang của bé; chạm vào xem chi tiết */
  function mocNho(kid){var L=mocThang(kid);if(!L.length)return '';mcss();var D=mocDem(kid),c=choChon(kid),tong=0;L.forEach(function(t){tong+=mocTinh(kid,t,D).xong});
    return '<div class="mc-2">'+L.map(function(t){var s=mocTinh(kid,t,D);return '<button type="button" class="mc mc-s" onclick="RUONG.MOC.mo(\''+kid+'\',\''+t+'\')">'+rImg(s.ke)+'<span><span class="mc-h"><b>'+s.x.e+' '+s.x.n+'</b><small>mốc '+s.ke+' · '+s.loai.t+'</small></span><span class="mc-b" style="display:block"><i style="width:'+s.pc+'%"></i></span><span class="mc-d" style="display:block">'+mocLoi(s,kid).replace(/ là được.*/,'')+(s.xong?' · đã được '+s.xong+' rương':'')+'</span></span></button>'}).join('')+'</div>'+(c?'<div style="text-align:center"><span class="mc-c">👑 '+c+' rương tự chọn đang chờ ở Nuôi thú</span></div>':'')}
  /* còn học được bao nhiêu mốc nữa thì hết bài (thêm sách, truyện, bài thì sửa số ở đây; Toán nâng cao và Học từ sâu có vòng mới nên không tính) */
  var KHO={doc:function(k){return k==='hung'?32201:k==='bi'?863158:/^(thanhnghi|zin|khoi)$/.test(k)?859292:283492},truyen:function(){return 271},nc:function(){return 192}};
  function mocCon(kid,t){if(!KHO[t])return null;var B=window.BANK,h={},n=0,re={doc:/^ts\|/,truyen:/^mn\|tc\|/,nc:/^nc\|(?!m\|)[^|]+\|5$/}[t];(B&&B.extList?B.extList(kid):[]).forEach(function(e){if(e&&e.key&&re.test(e.key)&&!h[e.key]){h[e.key]=1;n+=t==='doc'?chuOf(kid,e):1}});return Math.max(0,Math.floor((KHO[t](kid)-n)/mocBuoc(kid,t)))}
  /* bảng cho Góc bố mẹ */
  function mocBang(kid){var L=mocThang(kid),D=mocDem(kid),T=window.THIDUA,o=(T&&T.tcOf&&T.tcOf(kid))||{},gt=o.lsGot||{};return L.map(function(t){var s=mocTinh(kid,t,D),con=mocCon(kid,t),lo=[0,0,0,0],R=Object.keys(s.r).map(Number).sort(function(a,b){return b-a});
    var mon={};(o.dlog||[]).forEach(function(r){var m=/^mc\|(\w+)\|(\d+)$/.exec(r[2]||'');if(m&&m[1]===t)mon[m[2]]=r[1]});
    var ds=R.map(function(n){var id=mon[n],k=id?itParse(id).r:mocLoai(n).a===mocLoai(n).b?mocLoai(n).a:0;if(k)lo[k-1]++;var d=new Date(s.r[n]);return '<div class="ln">Mốc '+n+' · '+d.getDate()+'/'+(d.getMonth()+1)+' · <b>'+(id?esc(itName(id)):mocLoai(n).t)+'</b>'+(id?'':gt['mc|'+t+'|'+n]?'':' (chưa mở)')+'</div>'});
    return '<div class="tk-day"><b>'+s.x.e+' '+s.x.n+'</b><div class="ln">Đã học <b>'+soV(s.n)+' '+s.x.dv+'</b> · được <b>'+s.xong+' rương</b>'+(s.xong?' ('+[1,2,3].filter(function(i){return lo[i]}).map(function(i){return lo[i]+' '+RAR[i]}).join(', ')+')':'')+'</div><i class="tk-pb"><s style="width:'+s.pc+'%"></s></i><div class="ln">Rương kế, mốc '+s.ke+': '+s.loai.t+', còn '+soV(s.con)+' '+s.x.dv+'</div>'+
      (con!=null&&con<3?'<div class="ln" style="color:#B45309"><b>⚠️ Bài còn lại chỉ đủ '+con+' mốc nữa, cần thêm nội dung.</b></div>':'')+ds.join('')+'</div>'}).join('')}
  function mocDoc(kid,t){var s=mocTinh(kid,t);return s.x.n+'. '+xung(kid)[1]+' đã được '+s.xong+' rương. '+mocLoi(s,kid)+'.'}
  function mocMo(kid,t){mcss();var s=mocTinh(kid,t),d=Math.floor(s.xong/10)*10,h='',B=window.BANK,x=xung(kid);
    for(var i=d+1;i<=d+10;i++){var L=mocLoai(i),z=i<=s.xong,k=i===s.ke;h+='<div class="'+(z?'x':k?'k':'')+'">'+rImg(i,z)+'<span>Mốc '+i+' · <b style="color:'+(L.b===4?'#B45309':L.b===3?'#7E22CE':'#1D4ED8')+'">'+L.t+'</b>'+(L.p?'<br><small>'+L.p+'% ra '+RAR[L.b-1]+'</small>':'')+'</span><em>'+(z?'✓ '+(s.r[i]?new Date(s.r[i]).getDate()+'/'+(new Date(s.r[i]).getMonth()+1):'đã đạt'):soV(i*s.b)+' '+s.x.dv)+'</em></div>'}
    var R=hangL(kid,t);
    var w=document.createElement('div');w.className='mc-w';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
    w.innerHTML='<div><button class="mc-x" type="button" aria-label="Đóng">✕</button><h3>'+s.x.e+' Rương '+s.x.n+'</h3><div>'+(s.b>1?'Cứ '+s.x.lam+' thêm '+soV(s.b)+' '+s.x.dv+' là được một rương. ':'Cứ đạt kiểm tra thêm một chuyên đề (đúng từ 8/10) là được một rương. ')+mocLoi(s,kid)+'.</div><div class="mc-b" style="margin-top:8px"><i style="width:'+s.pc+'%"></i></div>'+
      '<h4>Mốc '+(d+1)+' đến '+(d+10)+'</h4><div class="mc-t">'+h+'</div><div style="margin-top:8px;font-size:15px;color:#475569">Hết mốc '+(d+10)+' lại có vòng mới. Mỗi bài chỉ tính một lần. 3 món Huyền thoại giống nhau rèn được một món Thần thánh.</div>'+
      (R.length>1?'<h4>🏁 Cùng đua'+(t==='doc'?' theo % lộ trình':'')+'</h4>'+(t==='doc'?'<div style="font-size:15px;color:#475569;margin-bottom:4px">Đủ 10 rương là 100%. Mỗi bạn có mức chữ riêng hợp với lớp mình, nên ai chăm hơn thì đi được xa hơn.</div>':'')+R.map(function(z,i){return hangD(z,i,kid,t)}).join(''):'')+'</div>';
    document.body.appendChild(w);var close=function(){w.remove();document.removeEventListener('keydown',ky)},ky=function(e){if(e.key==='Escape')close()};document.addEventListener('keydown',ky);w.onclick=function(e){if(e.target===w||e.target.closest('.mc-x'))close()};try{w.querySelector('.mc-x').focus({preventScroll:true})}catch(e){}readMn(kid,mocDoc(kid,t))}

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
  function why(x,kid){var c=x.cup,B=window.BANK,m,mc=/^mc\|(\w+)\|(\d+)$/.exec(c||'');
    var s=mc&&MTH[mc[1]]?'Con đã '+MTH[mc[1]].lam+' đủ '+soV(mocBuoc(kid,mc[1])*mc[2])+' '+MTH[mc[1]].dv+'. Giỏi quá!':c==='td'?'Lần đầu con đạt 3 sao ở cửa có rương của Thủ thành.':c==='pd'?'Lần đầu con đạt 3 sao ở cửa có rương của Phi đội thú.':c==='tdb'?'Con hạ được trùm trong Thủ thành, trùm rơi rương.':c==='pdb'?'Con hạ được trùm trên trời trong Phi đội thú.':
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
          (x.mm?'<div class="rg-d" style="color:#15803D">🍀 May Mắn của Đại Ấn: rương lên một bậc!</div>':'')+(x.co?'<div class="rg-d" style="color:#BE123C">🔥 '+(x.co>=3?'Đủ 3 món giống nhau! Vào Túi đồ để rèn Thần thánh.':'Đang có '+x.co+' món giống nhau, còn thiếu '+(3-x.co)+' món nữa là rèn được Thần thánh!')+'</div>':'')+(x.dup?'<div class="rg-d">Con đã có '+(r===4?'bản Thần thánh của món này':'món này rồi')+' → đổi thành <b>'+x.sh+' 🔩 mảnh rèn</b></div>':'')+(x.bsh?'<div class="rg-d">Kèm theo <b>+'+x.bsh+' 🔩 mảnh rèn</b></div>':'')+(opt.note?'<div class="rg-n">'+opt.note+'</div>':'')+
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
    var give=function(id,cup,key){return nhanDo(S,id,cup,key)};
    try{return drops({S:S,kid:kid,B:B,T:T,adm:admin(),give:give,nl:B.nl&&B.nl(kid),lsChoose:function(e){if(e.src==='mc')CHO=e}})}catch(e){return[]}}
  var GET=null,PT=0;
  /* bỏ một món vào túi (Nuôi thú và bản xem trước dùng chung). Từ 28/12/2026 món Huyền thoại trùng KHÔNG đổi thành mảnh: giữ đủ từng món ở o.hn[món] = {<mã rương>: 'co' | 'ren'}
     ('co' còn trong túi, 'ren' đã dùng để rèn Thần thánh; chữ chứ không phải số để gộp hai máy không cộng đôi). Đã có bản Thần thánh thì món Huyền thoại đó mới đổi thành mảnh. */
  function hnOf(o,id){var h=o.hn||(o.hn={});if(!h[id]&&o.bag[id]!=null)h[id]={cu:'co'};return h[id]||(h[id]={})}
  function soMon(o,id){bagOf(o);if(o.bag[id]==null)return 0;var h=(o.hn||{})[id];if(!h)return 1;return Math.max(1,Object.keys(h).filter(function(k){return h[k]==='co'}).length)}
  function ttId(id){var p=itParse(id);return itId(p.g,p.l,5)}
  function nhanDo(o,id,cup,key){bagOf(o);var p=itParse(id),r=p.r,had=o.bag[id]!=null,out={id:id,cup:cup||0,dup:had,sh:0};o.col[id]=1;
    if(r===4){if(o.bag[ttId(id)]!=null&&!had)out.dup=true;else{hnOf(o,id)[String(key||(cup||'x')+'@'+Date.now())]='co';out.dup=false;if(had)out.co=soMon(o,id)}}
    if(out.dup){out.sh=DROP.dupShard[r-1];if(key)themManh(o,'d|'+key,out.sh);else o.shard+=out.sh}
    else if(!had){o.bag[id]=0;if(!o.eqp[p.g])o.eqp[p.g]=id}
    return out}
  function busy(){return [].some.call(document.querySelectorAll('.rg-ov,.nt-dlg,[role="dialog"]'),function(e){var r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'})}   // cửa sổ khác đang mở (báo sao, chat…) thì chờ
  function poke(ms){clearTimeout(PT);PT=setTimeout(run,ms==null?1500:ms)}
  function run(){var kid=GET&&GET();if(!kid)return;if(document.hidden){poke(3000);return}if(busy()){poke(1500);return}
    if(mocNhan(kid)){poke(400);return}   // vừa đạt mốc: ghi rương rồi hiện
    CHO=null;var L=unseen(kid,peek(kid));if(!L.length){chonNhac(kid);return}
    var Q=window.POPQ;if(Q&&Q.free&&!Q.free()){poke(Q.ok()?1500:3000);return}   // 🪟 17/12/2026 (mục 7): chỉ hiện ở màn kết quả / khi về trang chính, mỗi lần một cửa sổ (hàng chờ POPQ ở index.html)
    show(L,function(){poke(800)},{kid:kid,note:'🎒 Đồ đã cất vào túi đồ trong 🐾 Nuôi thú',onOpen:function(x){seenAdd(kid,x)}})}
  /* trang chính gọi một lần: getKid() trả về bé đang dùng màn hiện tại (null = không hiện rương ở đây) */
  function watch(getKid){GET=getKid;var B=window.BANK;if(B&&B.onChange)B.onChange(function(){poke()});document.addEventListener('visibilitychange',function(){if(!document.hidden)poke()});poke(2500)}

  window.RUONG = { DROP: DROP, NAMES: NAMES, RAR: RAR, RCOL: RCOL, hash: hash, rollItem: rollItem, itName: itName, drops: drops, title: title, show: show, showXu: showXu, unseen: unseen, peek: peek, watch: watch, poke: poke,
    nhanDo: nhanDo, soMon: soMon, hnOf: hnOf, ttId: ttId, MOC: { FROM: MOC_FROM, TH: MTH, thang: mocThang, buoc: mocBuoc, loai: mocLoai, dem: mocDem, tinh: mocTinh, nhan: mocNhan, ghi: mocGhi, loi: mocLoi, doc: mocDoc, the: mocThe, hang: mocHang, mo: mocMo, nho: mocNho, bang: mocBang, con: mocCon, choChon: choChon } };
})();
