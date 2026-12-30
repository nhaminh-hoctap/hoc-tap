/* 📱 26/12/2026: vừa mọi màn hình. Một chỗ cho cả trang (index.html nạp, chạy với mọi ứng dụng mở trong trang).
   html[data-f] = tệp đang mở (lop2, toannc…). html.mh-bai = đang ở màn làm bài.
   Màn làm bài không đủ chỗ thì tự thu khoảng trống theo hai nấc html.mh-g1, html.mh-g2 (đo trước khi vẽ nên không nháy);
   còn dài nữa (đoạn đọc) thì cuộn, nút chính vẫn dính ở đáy màn. */
(function(){
var LOP='html:is([data-f=lop1],[data-f=lop2],[data-f=lop3],[data-f=lop5],[data-f=lop7])';
var CSS=`
html.mh-bai .app,html.mh-bai #app{padding-bottom:calc(14px + env(safe-area-inset-bottom))}
/* ===== lớp 1, 2, 3, 5, 7 ===== */
LOP .tnav{bottom:calc(6px + env(safe-area-inset-bottom));padding:6px;gap:8px;margin-top:12px;border-radius:18px;box-shadow:0 3px 0 var(--ink)}
LOP .tnav .btn{min-height:50px;font-size:18px;padding:6px 10px;border-radius:14px}
LOP .qcard .actions-row,LOP .qcard .fb .row{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom));z-index:4}
LOP.mh-g1 .app{padding-top:8px}
LOP.mh-g1 .quizbar{margin-bottom:4px;gap:8px}
LOP.mh-g1 .dot{height:10px;border-width:1.5px}
LOP.mh-g1 .qcount{font-size:20px;min-width:50px}
LOP.mh-g1 .qtopic{font-size:14px;margin:0 0 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
LOP.mh-g1 .qcard{padding:14px 16px;border-radius:22px;border-width:3px;box-shadow:0 4px 0 var(--ink)}
LOP.mh-g1 .prompt{font-size:23px;line-height:1.35}
LOP.mh-g1 .prompt .big{font-size:52px}LOP.mh-g1 .prompt .emo{font-size:34px}
LOP.mh-g1 .prompt .cmp{margin-top:8px;margin-bottom:0}
LOP.mh-g1 .visual{margin:8px 0 0}
LOP.mh-g1 .visual svg{max-height:34dvh}
LOP.mh-g1 .answers{margin-top:12px}
LOP.mh-g1 .answers.grid,LOP.mh-g1 .answers.list,LOP.mh-g1 .answers.pics,LOP.mh-g1 .multi{gap:9px}
LOP.mh-g1 .multi,LOP.mh-g1 .match,LOP.mh-g1 .slots,LOP.mh-g1 .sentence,LOP.mh-g1 .bank,LOP.mh-g1 .wallet,LOP.mh-g1 .numwrap,LOP.mh-g1 .clockset{margin-top:10px}
LOP.mh-g1 .opt{min-height:56px;font-size:20px;padding:8px 14px;border-radius:16px}
LOP.mh-g1 .answers.sym .opt{height:84px;min-width:84px;font-size:38px}
LOP.mh-g1 .answers.pics .opt{min-height:96px;padding:6px}
LOP.mh-g1 .numwrap{gap:10px 20px}
LOP.mh-g1 .numbox{height:58px;font-size:38px;min-width:130px;border-radius:16px}
LOP.mh-g1 .keypad:not(.dkeys){gap:8px;grid-template-columns:repeat(3,78px)}
LOP.mh-g1 .keypad:not(.dkeys) .key{height:52px;font-size:28px;border-radius:14px}
LOP.mh-g1 .pool{margin:10px 0;gap:8px}LOP.mh-g1 .slots{min-height:64px;padding:8px;gap:8px}
LOP.mh-g1 .chip{font-size:20px;min-height:48px;padding:6px 13px}LOP.mh-g1 .chip.big{font-size:27px;min-width:58px}
LOP.mh-g1 .match{gap:8px 16px}LOP.mh-g1 .mcol{gap:8px}
LOP.mh-g1 .mbtn{min-height:52px;font-size:19px;padding-top:6px;padding-bottom:6px}LOP.mh-g1 .mbtn.bigl{font-size:29px}
LOP.mh-g1 .mbtn svg{max-height:15dvh;max-width:100%;width:auto}
LOP.mh-g1 .sortpool{margin:10px 0;min-height:54px;padding:6px;gap:8px}
LOP.mh-g1 .bins{gap:9px}LOP.mh-g1 .bin{min-height:92px;padding:7px;border-radius:17px}LOP.mh-g1 .bin h3{font-size:18px;padding:2px 6px}
LOP.mh-g1 .bin .chip{font-size:18px;min-height:44px;padding:4px 10px}
LOP.mh-g1 .sentence,LOP.mh-g1 .word{font-size:23px}LOP.mh-g1 .word{padding:4px 2px}LOP.mh-g1 .sentence{gap:6px}
LOP.mh-g1 .tok{font-size:22px;min-height:48px;padding:5px 11px}LOP.mh-g1 .gap{width:44px;height:46px;font-size:32px}
LOP.mh-g1 .wallet{min-height:70px;padding:8px}LOP.mh-g1 .billbtn svg{width:118px;height:auto}LOP.mh-g1 .wallet svg{width:84px;height:auto}
LOP.mh-g1 .clockset svg{max-height:32dvh;width:auto}LOP.mh-g1 .ctrls{gap:8px}
LOP.mh-g1 .hint{font-size:14px;margin-top:6px;line-height:1.3}
LOP.mh-g1 .actions-row{margin-top:8px}LOP.mh-g1 .actions-row .btn,LOP.mh-g1 .fb .row .btn{min-height:50px;padding:8px 18px;font-size:19px}
LOP.mh-g1 .fb{margin-top:10px;padding:10px 12px;border-radius:18px;gap:10px}LOP.mh-g1 .fb .mascot{width:52px;height:52px}
LOP.mh-g1 .fb h3{font-size:25px}LOP.mh-g1 .fb .exp{font-size:17px;line-height:1.45}LOP.mh-g1 .fb .row{margin-top:6px}
LOP.mh-g1 .passage p{font-size:19px;line-height:1.6}LOP.mh-g1 .passage h3{font-size:22px}LOP.mh-g1 .passage{padding:10px 14px}
/* nấc hai: bàn phím số hai hàng, hình nhỏ hơn */
LOP.mh-g2 .app{padding-top:4px}
LOP.mh-g2 .qtopic{display:none}
LOP.mh-g2 .qcard{padding:10px 12px}
LOP.mh-g2 .prompt{font-size:20px}
LOP.mh-g2 .icon-btn.speak{width:44px;height:44px;min-width:44px;min-height:44px}
LOP.mh-g2 .visual svg{max-height:26dvh}
LOP.mh-g2 .opt{min-height:48px;font-size:18px;padding:5px 12px}
LOP.mh-g2 .answers.sym .opt{height:64px;min-width:72px;font-size:32px}
LOP.mh-g2 .numbox{height:48px;font-size:32px}
LOP.mh-g2 .keypad:not(.dkeys){grid-template-columns:repeat(6,minmax(44px,64px));gap:6px}
LOP.mh-g2 .keypad:not(.dkeys) .key{height:50px;font-size:25px}
LOP.mh-g2 .chip{font-size:18px;min-height:44px;padding:4px 10px}LOP.mh-g2 .chip.big{font-size:23px;min-width:50px}
LOP.mh-g2 .mbtn{min-height:46px;font-size:17px;padding:4px 8px 4px 36px}LOP.mh-g2 .mbtn .tagc{width:22px;height:22px;left:7px}LOP.mh-g2 .mbtn.bigl{font-size:25px}
LOP.mh-g2 .bin{min-height:64px;padding:5px}LOP.mh-g2 .bin h3{font-size:16px}LOP.mh-g2 .bin .chip{font-size:17px}
LOP.mh-g2 .match~.hint,LOP.mh-g2 .bins~.hint{display:none}
LOP.mh-g1 .st-lines{gap:5px;margin:6px 0 8px;font-size:19px;line-height:1.7}LOP.mh-g1 .st-line{padding:2px 10px}
LOP.mh-g1 .st-keys{gap:6px}LOP.mh-g1 .st-keys .btn{min-height:48px}
LOP.mh-g2 .st-lines{gap:3px;margin:4px 0 6px;font-size:18px;line-height:1.55}LOP.mh-g2 .sbox{min-width:48px;min-height:38px;font-size:19px}
LOP.mh-g2 .st-keys{grid-template-columns:repeat(6,minmax(0,1fr));max-width:480px}LOP.mh-g2 .st-keys .btn{grid-column:auto!important;min-height:46px;font-size:22px}LOP.mh-g2 .st-keys .kdau{grid-column:span 1!important}
LOP.mh-g2 .st-keys~.hint{display:none}
LOP.mh-g2 .sortpool .chip svg,LOP.mh-g2 .bin .chip svg{max-height:52px;width:auto}
LOP.mh-g2 .sortpool~.bins{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom));z-index:3}
LOP.mh-g2:has(.tnav) .sortpool~.bins{bottom:calc(72px + env(safe-area-inset-bottom))}LOP.mh-g2 .sortpool~.actions-row{position:static}
LOP.mh-g2 .bin{flex-direction:row;flex-wrap:wrap;align-items:center;min-height:50px}LOP.mh-g2 .bin h3{flex:none}LOP.mh-g2 .bin .inner{flex:1 1 min(100%,170px)}
LOP.mh-g2 .fb .mascot{display:none}LOP.mh-g2 .fb h3{font-size:22px}
@media (max-width:720px){LOP.mh-g2 .answers.grid:not(:has(.opt>*)){grid-template-columns:1fr 1fr}LOP.mh-g2 .answers.grid.mh-dai{grid-template-columns:1fr}}
/* màn thấp mà rộng (máy tính xách tay, iPad ngang, điện thoại ngang): đề, hình bên trái; chỗ trả lời bên phải */
@media (min-width:640px) and (max-height:800px) and (orientation:landscape){
 LOP.mh-g1 .qwrap:not(.has-passage) .qcard:has(>.numwrap,>.visual,>.st-keys,>.bins,>.match,>.slots){--tr:48%;display:flow-root}
 LOP.mh-g1 .qwrap:not(.has-passage) .qcard:has(>.match){--tr:30%}
 LOP.mh-g1 .qwrap:not(.has-passage) .qcard:has(>.numwrap,>.visual,>.st-keys,>.bins,>.match,>.slots)>:is(.prompt-row,.visual,.st-lines,.sortpool,.slots){float:left;clear:left;width:var(--tr);box-sizing:border-box}
 LOP.mh-g1 .qwrap:not(.has-passage) .qcard:has(>.numwrap,>.visual,>.st-keys,>.bins,>.match,>.slots)>*:not(.prompt-row,.visual,.st-lines,.sortpool,.slots,.fb){margin-left:calc(var(--tr) + 2%);margin-right:0}
 LOP.mh-g1 .qwrap:not(.has-passage) .qcard:has(>.numwrap,>.visual,>.st-keys,>.bins,>.match,>.slots)>:is(.numwrap,.answers,.bins,.match,.pool,.st-keys,.multi){margin-top:0}
 LOP.mh-g1 .qcard>.fb{clear:both}
 LOP.mh-g1 .qwrap.has-passage .passage{max-height:calc(100dvh - 130px)}
}
/* đoạn đọc trên điện thoại dọc và iPad dọc: phần đọc cuộn riêng, câu hỏi luôn thấy */
@media (max-width:980px) and (orientation:portrait){
 LOP.mh-g1 .qwrap.has-passage{grid-template-columns:minmax(0,1fr);gap:8px}
 LOP.mh-g1 .has-passage .passage{position:static;max-height:34dvh;overflow:auto;-webkit-overflow-scrolling:touch}
}
@media (min-width:640px) and (max-width:980px) and (orientation:landscape){
 LOP.mh-g1 .qwrap.has-passage{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:10px}
 LOP.mh-g1 .has-passage .passage{position:sticky;top:60px;max-height:calc(100dvh - 110px);overflow:auto}
}
@media (max-width:480px){LOP .tnav{gap:6px}LOP .tnav .btn{font-size:15px;padding:4px;white-space:nowrap}}
/* điện thoại nằm ngang: mọi thanh thấp nhất có thể */
@media (max-height:500px) and (orientation:landscape){
 html.mh-bai #pbar{min-height:46px;padding-top:calc(1px + env(safe-area-inset-top));padding-bottom:1px}html.mh-bai #pbar .pb-back,html.mh-bai #pbar .pb-home{height:42px;box-shadow:none}
 LOP.mh-bai .app{padding-top:3px;padding-bottom:4px}LOP.mh-bai .quizbar{margin-bottom:3px}LOP.mh-bai .tclock{font-size:17px;padding:2px 10px;min-width:72px;border-width:2px}LOP.mh-bai .qcount{font-size:17px}
 LOP .tnav{padding:3px;bottom:2px;margin-top:6px;border-width:2px}LOP .tnav .btn{min-height:44px;padding:2px 10px;font-size:16px;box-shadow:none}
 LOP.mh-g2 .prompt{font-size:18px;line-height:1.3}LOP.mh-g2 .qcard{padding:7px 10px}LOP.mh-g2 .visual{margin-top:4px}LOP.mh-g2 .visual svg{max-height:38dvh}
 LOP.mh-g2 .answers.grid{gap:6px}LOP.mh-g2 .has-passage .opt{font-size:16px;line-height:1.2;min-height:44px;padding:3px 10px}LOP.mh-g2 .has-passage .answers{margin-top:5px}LOP.mh-g2 .has-passage .answers.grid{grid-template-columns:1fr}
 LOP.mh-g2 .has-passage .prompt{font-size:17px}LOP.mh-g2 .has-passage .passage p{font-size:17px;line-height:1.5}
 LOP.mh-g2 .match,LOP.mh-g2 .mcol{gap:5px}LOP.mh-g2 .mbtn{min-height:44px;font-size:16px}LOP.mh-g2 .mbtn svg{max-height:38px}
 LOP.mh-g2 .sortpool~.bins{position:static}LOP.mh-g2 .bins{grid-template-columns:1fr;gap:6px}LOP.mh-g2 .slots{min-height:52px}
 LOP.mh-g2 .st-keys .btn{min-height:44px}
}
/* ===== lớp 6 ===== */
html[data-f=lop6].mh-bai .nav{display:none}
html[data-f=lop6].mh-bai main,html[data-f=lop6].mh-bai .wrap,html[data-f=lop6].mh-bai .main{padding-bottom:12px}
html[data-f=lop6].mh-bai .btnrow{position:sticky;bottom:0;z-index:4;background:linear-gradient(transparent,var(--bg,#fff) 22%);padding:10px 0 calc(8px + env(safe-area-inset-bottom));margin-bottom:0}
html[data-f=lop6].mh-g1 .qhead{margin-bottom:4px}html[data-f=lop6].mh-g1 .crumb{display:none}
html[data-f=lop6].mh-g1 .qtext{margin:4px 0 8px;line-height:1.45;font-size:18px}
html[data-f=lop6].mh-g1 .opts{gap:7px}html[data-f=lop6].mh-g1 .opt{padding:7px 12px;min-height:46px;align-items:center}
html[data-f=lop6].mh-g1 .fb{margin-top:8px;padding:8px 12px}
html[data-f=lop6].mh-g1 .qtext svg{max-height:30dvh}
html[data-f=lop6].mh-bai .page{padding-top:10px;padding-bottom:6px;min-height:0}html[data-f=lop6].mh-bai .btnrow{flex-wrap:nowrap;align-items:center;gap:8px;margin-top:6px}html[data-f=lop6].mh-bai .btnrow .btn{white-space:nowrap}html[data-f=lop6].mh-bai .btnrow p{width:auto!important;margin:0!important}
@media (max-width:480px){html[data-f=lop6].mh-bai .btnrow .btn{flex:1 1 0;min-width:0;white-space:normal;line-height:1.2;padding:6px;font-size:15.5px}html[data-f=lop6].mh-bai .btnrow:has(>p) .btn{flex:0 0 auto;white-space:nowrap;padding:6px 14px}}
html[data-f=lop6].mh-g2 .page{padding-top:4px}html[data-f=lop6].mh-g2 .sess>p.small{display:none}html[data-f=lop6].mh-g2 .opt{min-height:44px;padding:4px 10px;font-size:16px;line-height:1.35}html[data-f=lop6].mh-g2 .btnrow{padding-top:4px}html[data-f=lop6].mh-g2 .qtext{font-size:17px;margin:2px 0 5px}
@media (min-width:640px) and (orientation:landscape){html[data-f=lop6].mh-g2 .opts:not(.tu){grid-template-columns:1fr 1fr}}
@media (min-width:900px) and (max-height:800px){html[data-f=lop6].mh-g1 .opts:not(.tu){grid-template-columns:1fr 1fr}}
/* ===== Toán nâng cao ===== */
html[data-f=toannc].mh-bai .big[data-act=chk],html[data-f=toannc].mh-bai .row2:has([data-act=nextq]){position:sticky;bottom:calc(6px + env(safe-area-inset-bottom));z-index:4}
html[data-f=toannc].mh-g1 .top{padding:0 0 4px}html[data-f=toannc].mh-g1 .dots{margin-bottom:5px}html[data-f=toannc].mh-g1 .dots i{width:12px;height:12px}
html[data-f=toannc].mh-g1 #app{padding-top:5px}
html[data-f=toannc].mh-g1 .q{padding:10px 14px;font-size:18.5px;line-height:1.4}
html[data-f=toannc].mh-g1 .qfig{max-height:28dvh;margin:2px auto}html[data-f=toannc].mh-g1 .qbody{margin:6px 0 0}
html[data-f=toannc].mh-g1 .ans{margin:8px auto 6px;min-height:50px;font-size:26px}
html[data-f=toannc].mh-g1 .kp{gap:6px;margin-bottom:6px}html[data-f=toannc].mh-g1 .kp>button{min-height:48px;font-size:24px}
html[data-f=toannc].mh-g1 .chs{margin:8px 0;gap:7px}html[data-f=toannc].mh-g1 .chs>button{min-height:50px;padding:5px 10px;font-size:18px}
html[data-f=toannc].mh-g1 .big{margin:6px 0;min-height:50px}html[data-f=toannc].mh-g1 .stp{margin:8px 0;padding:6px 12px}html[data-f=toannc].mh-g1 .stp .r{padding:4px 0}
html[data-f=toannc].mh-g1 .row2{margin-top:6px!important}
html[data-f=toannc].mh-g2 .kp:not(.k4){grid-template-columns:repeat(6,1fr)}html[data-f=toannc].mh-g2 .kp.k4>button{min-height:46px}@media (min-width:640px){html[data-f=toannc].mh-g2 .kp.k4>button{grid-column:auto!important;white-space:nowrap}html[data-f=toannc].mh-g2 .kp.k4>button:last-child{grid-column:span 2!important}}
html[data-f=toannc].mh-g2 .kp{max-width:640px}@media (min-width:640px){html[data-f=toannc].mh-g2 .kp.k4{grid-template-columns:repeat(8,1fr)}}html[data-f=toannc].mh-g2 .q .loa{min-height:44px;margin:0;padding:3px 12px}
html[data-f=toannc].mh-g2 .chs~.tip{display:none}html[data-f=toannc].mh-g2 .qfig{max-height:22dvh}
/* ===== Tủ sách ===== */
html[data-f=tusach].mh-bai [data-act=nextq].big{position:sticky;bottom:calc(6px + env(safe-area-inset-bottom));z-index:4}
html[data-f=tusach].mh-g1 .top{padding:0 0 4px}html[data-f=tusach].mh-g1 .q{padding:9px 13px;font-size:18px;line-height:1.4;margin-bottom:7px}
html[data-f=tusach].mh-g1 .opts{gap:7px}html[data-f=tusach].mh-g1 .opts>button{min-height:48px;padding:5px 12px}html[data-f=tusach].mh-g1 .big{margin:6px 0;min-height:50px}html[data-f=tusach].mh-g1 .fb{margin:6px 0;padding:7px 12px}
/* ===== Lịch sử ===== */
html[data-f=lichsu].mh-bai .next{position:sticky;bottom:calc(6px + env(safe-area-inset-bottom));z-index:4}
html[data-f=lichsu].mh-g1 #app{padding-top:6px}html[data-f=lichsu].mh-g1 .qtop{margin-bottom:5px}
html[data-f=lichsu].mh-g1 .qcard{padding:10px 14px}html[data-f=lichsu].mh-g1 .qq{margin-top:5px;margin-bottom:8px;font-size:20px;line-height:1.35}
html[data-f=lichsu].mh-g1 .opts{gap:7px}html[data-f=lichsu].mh-g1 .opt{min-height:50px;padding:5px 12px;font-size:18px;line-height:1.3}html[data-f=lichsu].mh-g1 .opt .L{width:30px;height:30px}
html[data-f=lichsu].mh-g1 .fb{margin-top:8px;padding:8px 12px;font-size:17px;line-height:1.4}html[data-f=lichsu].mh-g1 .next{margin-top:8px;min-height:50px}
@media (min-width:640px) and (max-height:800px){html[data-f=lichsu].mh-g1 .opts{grid-template-columns:1fr 1fr}}
/* ===== Vua tiếng Việt ===== */
html[data-f=vuatv].mh-bai .qcard .btn[data-act=next]{position:sticky;bottom:calc(6px + env(safe-area-inset-bottom));z-index:4}
html[data-f=vuatv].mh-g1 #app{padding-top:5px}html[data-f=vuatv].mh-g1 .qbar{margin-bottom:5px}html[data-f=vuatv].mh-g1 .dots,html[data-f=vuatv].mh-g1 .timer{margin-bottom:6px}
html[data-f=vuatv].mh-g1 .qcard{padding:10px 12px}html[data-f=vuatv].mh-g1 .ans{margin:7px 0;min-height:56px;padding:6px}html[data-f=vuatv].mh-g1 .qt{margin:2px 0}
html[data-f=vuatv].mh-g1 .opt{min-height:50px;padding:6px 10px;font-size:19px}html[data-f=vuatv].mh-g1 .qtools,html[data-f=vuatv].mh-g1 .fb{margin-top:7px}html[data-f=vuatv].mh-g1 .fb{padding:7px 12px}
html[data-f=vuatv].mh-g1 .btn.wide{margin-top:7px!important;min-height:50px}html[data-f=vuatv].mh-g1 .tile{min-height:46px}
/* ===== Từ vựng ===== */
html[data-f=tuvung].mh-bai #fb #qNext,html[data-f=tuvung].mh-bai #flash #fRow{position:sticky;bottom:calc(6px + env(safe-area-inset-bottom));z-index:4}
@media (max-width:600px){html[data-f=tuvung] #quiz #fb.ok,html[data-f=tuvung] #quiz #fb.bad{flex-direction:column;align-items:stretch}html[data-f=tuvung] #fb #qNext{width:100%}}
html[data-f=tuvung].mh-g1 #quiz .card,html[data-f=tuvung].mh-g1 #flash .card{padding:10px 14px 12px;min-height:0}
html[data-f=tuvung].mh-g1 #quiz .top,html[data-f=tuvung].mh-g1 #flash .top{margin-bottom:2px}html[data-f=tuvung].mh-g1 .qrw{margin:3px 0 0;padding:4px 10px;font-size:14px}
html[data-f=tuvung].mh-g1 .kidline{display:none}
html[data-f=tuvung].mh-g1 .spk:not(.xs){width:58px;height:58px;font-size:1.6rem}html[data-f=tuvung].mh-g1 .spk.s{width:46px;height:46px;font-size:1.15rem}
html[data-f=tuvung].mh-g1 .opts{gap:9px;margin-top:9px}html[data-f=tuvung].mh-g1 .opt{min-height:56px;font-size:1.15rem;padding:6px 10px;border-radius:15px}html[data-f=tuvung].mh-g1 .opts.emo3 .opt{font-size:2.3rem;padding:4px}
html[data-f=tuvung].mh-g1 .hintb{margin-top:7px;padding:5px 14px}html[data-f=tuvung].mh-g1 #fb{margin-top:8px;padding:7px 12px;font-size:1.02rem}
html[data-f=tuvung].mh-g1 .flashbox{min-height:0;gap:3px}html[data-f=tuvung].mh-g1 .flashbox .emo{font-size:3rem;line-height:1.1}
html[data-f=tuvung].mh-g2 .qrw{display:none}html[data-f=tuvung].mh-g2 .opt{min-height:48px;font-size:1.05rem}html[data-f=tuvung].mh-g2 .spk:not(.xs){width:48px;height:48px;font-size:1.3rem}html[data-f=tuvung].mh-g2 .spk.s{width:44px;height:44px}
html[data-f=tuvung].mh-g2 #app,html[data-f=tuvung].mh-g2 .wrap{padding-top:4px}
html[data-f=tuvung].mh-g1 #quizCard:has(#fb.ok,#fb.bad) :is(.hintb,.qrw){display:none}
@media (max-height:500px) and (orientation:landscape){html[data-f=tuvung].mh-g2 #quiz .card{padding:4px 14px 8px;border-top-width:3px}html[data-f=tuvung].mh-g2 .opts:not(.sm){grid-template-columns:repeat(4,minmax(0,1fr))}html[data-f=tuvung].mh-g2 .opts.three{grid-template-columns:repeat(3,minmax(0,1fr))}html[data-f=tuvung].mh-g2 .opts.sm{grid-template-columns:1fr 1fr}html[data-f=tuvung].mh-g2 #qBody{justify-content:flex-start}}
/* ===== máy tính có chuột: số nhỏ ở góc đáp án nhắc phím bấm ===== */
@media (hover:hover) and (pointer:fine) and (min-width:1000px){
 html:not([data-f=lop6],[data-f=mamnon]).mh-bai :is(.answers .opt,.opts .opt,.opts>button){position:relative}
 html:not([data-f=lop6],[data-f=mamnon]).mh-bai :is(.answers,.opts){counter-reset:mhp}
 html:not([data-f=lop6],[data-f=mamnon]).mh-bai :is(.answers .opt,.opts .opt,.opts>button):not(:has(.L)){counter-increment:mhp}
 html:not([data-f=lop6],[data-f=mamnon]).mh-bai :is(.answers .opt,.opts .opt,.opts>button):not(:has(.L))::after{content:counter(mhp);position:absolute;top:5px;left:9px;font:800 13px/1 Nunito,sans-serif;color:#64748B}
}
/* màn rất rộng (máy tính để bàn): phóng cả màn học lên 1,2 lần cho dễ đọc, bớt trống hai bên */
@media (min-width:1500px) and (min-height:800px){html:is([data-f=lop1],[data-f=lop2],[data-f=lop3],[data-f=lop5],[data-f=lop7],[data-f=toannc],[data-f=tusach],[data-f=lichsu],[data-f=vuatv]) #app,html[data-f=tuvung] .wrap{zoom:1.2}
 html:is([data-f=toannc],[data-f=tusach],[data-f=lichsu],[data-f=vuatv]) #app,html[data-f=tuvung] .wrap{max-width:1060px}}
/* bài giảng nhiều bước: nút Bước tiếp luôn trong tầm tay */
.gi-vd:has(.gi-b:not(.an)) [data-gi=buoc]{position:sticky;bottom:calc(8px + env(safe-area-inset-bottom));z-index:3}
/* ===== mỗi màn một nút quay lại: thanh trên đã có ⬅ thì ẩn nút trùng trong trang (nút ✕ Thoát khi đang làm bài vẫn giữ) ===== */
body:has(#pbar.has-back) #app>.back,html[data-f=tuvung] body:has(#pbar.has-back) .nl-card>.nl-link#nlHome{display:none}
html:is([data-f=toannc],[data-f=tusach]) body:has(#pbar.has-back) #app .top .bk:not([data-act=quit]){visibility:hidden}
@media (max-width:480px){html[data-f=lichsu] .les{flex-wrap:wrap;gap:6px 12px}html[data-f=lichsu] .les>span:not(.ic,.ck){flex:1 1 60%;min-width:0}html[data-f=lichsu] .les .ck{margin-left:64px}html[data-f=toannc] #app .top .bk:not([data-act=quit]),html[data-f=tusach] #app .top .bk:not([data-act=quit]){display:none}}
/* ===== 30/12/2026: chữ và nút thẳng hàng (mọi môn) ===== */
/* tên, nút, dòng chú thích dài hơn một dòng: chia đều các dòng, không để rơi một chữ xuống cuối */
body{text-wrap-style:pretty}:is(h1,h2,h3,h4,b,button,summary,small,.btn,.big,.go,.t,.s,.sb,.sub){text-wrap-style:balance}
@media (min-width:640px){LOP .tools:has(>:nth-child(4)) .btn{font-size:16px;white-space:nowrap;padding-left:6px;padding-right:6px}}
LOP .tools:not(:has(>:nth-child(3))){grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}LOP .foot:not(:has(p)){background:none;border:0;box-shadow:none}
/* danh sách "Học tiếp nhé" trên điện thoại: nhãn xuống dưới tên bài (trước nằm cạnh, ép tên thành 5–6 dòng) */
@media (max-width:520px){.nx-item{display:grid!important;grid-template-columns:22px minmax(0,1fr);gap:5px 10px!important}.nx-item .nx-tag{grid-column:2;justify-self:start}.nx-item .nx-t{grid-column:2}.nx-item .nx-go{grid-row:1/3;align-self:center}}
/* ===== thanh trên cùng thấp lại khi làm bài trên màn thấp ===== */
@media (max-height:800px){html.mh-g1 #pbar{min-height:52px;padding-top:calc(3px + env(safe-area-inset-top));padding-bottom:3px}html.mh-g1 #pbar .pb-back,html.mh-g1 #pbar .pb-home{height:44px}}
`.replace(/LOP/g,LOP);
var D=document.documentElement,st=document.createElement('style');st.id='mhCss';st.textContent=CSS;
var BAI='#app .quizbar,#app .qcard,.qhead,#quiz:not(.hide) #quizCard,#flash:not(.hide) .card,#app .top [data-act="quit"],#app .q,#nlt:not(.hide) .nl-bar';
function dai(){return D.scrollHeight>innerHeight+2}
/* phần được cuộn tới khi cần (bảng số câu dưới bài kiểm tra) không tính là thiếu chỗ */
function thieu(){var n=document.querySelector('.tnav');if(!n)return dai();
  var c=document.querySelector('.qwrap');return c?c.getBoundingClientRect().bottom+scrollY+n.offsetHeight+14>innerHeight:dai()}
function vua(){if(!st.parentNode||st.nextSibling&&st.nextElementSibling)document.head.appendChild(st);
  var b=!!document.querySelector(BAI);D.classList.toggle('mh-bai',b);D.classList.remove('mh-g1','mh-g2');if(!b)return;
  var g=document.querySelector('.answers.grid');if(g&&[].some.call(g.children,function(o){return o.textContent.trim().length>12}))g.classList.add('mh-dai');
  if(!thieu())return;D.classList.add('mh-g1');if(!thieu())return;D.classList.add('mh-g2');
  /* đoạn đọc nằm trên câu hỏi: bớt chiều cao ô đọc (cuộn riêng) cho đủ chỗ đáp án */
  var q=document.querySelector('.has-passage .passage');if(q&&innerWidth<981&&innerHeight>innerWidth){q.style.maxHeight='';for(var i=0,h=q.offsetHeight;i<8&&h>120&&thieu();i++){h=Math.max(120,h-24);q.style.maxHeight=h+'px'}}}
/* vừa trả lời xong: nút đi tiếp còn nằm dưới mép màn thì cuộn vừa đủ để thấy lời giải và nút (mỗi nút một lần) */
var TIEP='#app #nextBtn,#app .next,#app [data-act=nextq],#app .qcard [data-act=next],#quizCard .fb:is(.ok,.bad) #qNext',cu=null,ck='';
function toiNut(){var n=document.querySelector(TIEP),k=n&&n.offsetParent?document.querySelectorAll('.dot.ok,.dot.no,.dots .ok,.dots .no').length+'|'+((document.querySelector('#qTag,.qcount,.qtop b')||{}).textContent||''):'';
  if(!k){cu=null;return}if(n===cu&&k===ck)return;cu=n;ck=k;var f=n.closest('.fb')||n.parentElement;if(f.getBoundingClientRect().bottom>innerHeight)f.scrollIntoView({block:f.offsetHeight>innerHeight-80?'start':'end'})}
var ch=0;function hen(){if(ch)return;ch=1;Promise.resolve().then(function(){ch=0;try{vua();toiNut()}catch(e){}})}
/* ⌨️ bàn phím máy tính, chung mọi môn: 1–9 hoặc A–H chọn đáp án, gõ số vào bàn phím Toán nâng cao, Enter bấm nút chính.
   Ứng dụng đã tự xử lý phím nào (preventDefault) hoặc tự có phím (lớp 6) thì thôi. */
var CHON='#app .answers .opt,#quizCard .opts .opt,#app .opts .opt,#app .opts>button,#app .chs>button,#app .opts .op',
 CHINH='#app [data-act=chk],#app [data-act=chkx],'+TIEP+',#app .big[data-act=next],#app .big-btn[data-act=go],#app .qcard .actions-row .btn,[data-gi=buoc]',
 BANG='.modal,.sheet,.dialog,[role=dialog],.nt-dlg,.rg-ov,.gc-pan';
function hien(e){return e.offsetParent&&!e.disabled&&getComputedStyle(e).visibility!=='hidden'}
function phim(e){if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat||D.dataset.f==='lop6')return;var a=document.activeElement,k=e.key;
  if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||[].some.call(document.querySelectorAll(BANG),function(x){return x.getBoundingClientRect().height>0&&getComputedStyle(x).display!=='none'}))return;
  var kp=document.querySelector('#app .kp [data-act=key]');
  if(kp){k=k==='Backspace'?'⌫':k==='Enter'?'ok':k==='-'?'−':k==='.'?',':k;var n=[].find.call(document.querySelectorAll('#app .kp [data-act=key]'),function(b){return b.dataset.v===k&&hien(b)});if(n){e.preventDefault();n.click()}return}
  var L=[].filter.call(document.querySelectorAll(CHON),function(b){return b.offsetParent}),i=/^[1-9]$/.test(k)?+k-1:/^[a-hA-H]$/.test(k)?k.toLowerCase().charCodeAt(0)-97:-1;
  if(i>=0){if(L[i]&&hien(L[i])){e.preventDefault();L[i].click()}return}
  if(k==='Enter'){if(a&&a!==document.body&&a.matches('button,a,summary,[tabindex]')&&L.indexOf(a)<0&&a.offsetParent&&a.matches(':focus-visible'))return;
    var c=[].find.call(document.querySelectorAll(CHINH),hien);if(c){e.preventDefault();c.click()}}}
window.MANHINH={mo:function(f){D.dataset.f=f.replace('.html','');addEventListener('keydown',phim);
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var t=ms[i].target;if(ms[i].type==='attributes'?/^(quiz|flash|nlt)$/.test(t.id):!(t.closest&&t.closest('#pbar,#gcCloud,.tclock,#timer,.timer,#ntTD,#ntPD'))){hen();return}}}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  addEventListener('resize',hen);addEventListener('load',hen,true);hen()}};
})();
