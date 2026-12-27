/* 📖 Bài giảng lớp 1: Toán (41 bài) và Tiếng Việt (31 tuần), 23/12/2026. Cần giang.js nạp trước; hình lấy từ muc-l1.js (window.L1VE) nên mỗi bài chỉ dựng khi mở ra.
   Cách viết: y = cùng nhìn, v = làm từng bước, u = con thử, n = nhớ một câu, l = dễ sai, m = mẹo làm nhanh (khoá tới khi qua Mức 2).
   Bé lớp 1 chưa đọc thạo: câu thật ngắn, hình to, mỗi phần có nút loa, mở bước nào máy đọc bước đó (LC_DOC_PHAN trong lop-chung.js, lop1.html). */
window.LOP1_GIANG={};
(function(G){
const {dat,svg,txt,hinh,vd,thu,nho,loi}=window.GI,P=s=>`<p>${s}</p>`,H=(s,chu)=>hinh(s,chu),K="#1c2147";
let V=null;
/* dính số với dấu phép tính và đơn vị đo để điện thoại không ngắt dòng giữa chừng (không đụng bên trong thẻ) */
const dinh=h=>h.replace(/(<[^>]*>)|([^<]+)/g,(m,t,c)=>t||c.replace(/([\d?]) (\+|−|=|&lt;|&gt;) (?=[\d?])/g,"$1\u00a0$2\u00a0").replace(/(\d) (?=cm(?![\p{L}\d]))/gu,"$1\u00a0"));
/* một bài: f trả về {y,v,u,n,l,m}; h: tên riêng của phần đầu */
function B(id,f){let a=null;Object.defineProperty(G,id,{enumerable:true,configurable:true,get(){if(a)return a;V=window.L1VE;if(!V)return undefined;
 const o=f();for(const k of ["y","v","u","n","l"])if(o[k])o[k]=dinh(o[k]);if(o.m)o.m[1]=dinh(o.m[1]);
 a=[[o.h||"👀 Cùng nhìn",o.y]];(o.them||[]).forEach(x=>a.push([x[0],dinh(x[1])]));if(o.v)a.push([o.hv||"✍️ Làm từng bước",o.v]);if(o.sau)o.sau.forEach(x=>a.push([x[0],dinh(x[1])]));if(o.u)a.push(["🙋 Con thử nhé",o.u]);
 a.push(["💡 Nhớ nhé",nho(o.n)+(o.l?loi("<b>Dễ sai:</b> "+o.l):"")]);a.on=nho(o.n)+(o.u||"");if(o.m)a.meo=o.m;return a}})}
/* ôn tập: OT(số bài, lời dặn, [[số bài cũ, tên ngắn], …]) lấy câu nhớ và câu thử của bài cũ */
function OT(n,loiDan,L){Object.defineProperty(G,"t"+n,{enumerable:true,configurable:true,get(){if(!window.L1VE)return undefined;const a=[["🔁 Bài này ôn lại",P(loiDan)]].concat(L.map(x=>["💡 "+x[1],G["t"+x[0]].on]));a.on=nho("Đọc kĩ đề rồi mới làm. Làm xong con xem lại một lượt.");return a}})}

/* ---------- hình riêng của bài giảng ---------- */
/* bảng số từ hàng a đến hàng b (hàng 0 là 1–10); to: {số: màu}; an: các số ghi dấu hỏi */
const bangSo=(a,b,to,an,cot)=>{const c0=cot?cot[0]:0,c1=cot?cot[1]:9,k=36;let s="";for(let r=a;r<=b;r++)for(let c=c0;c<=c1;c++){const v=r*10+c+1,x=3+(c-c0)*k,y=3+(r-a)*k,q=(an||[]).includes(v);s+=`<rect x="${x}" y="${y}" width="${k}" height="${k}" fill="${(to&&to[v])||"#fff"}" stroke="${K}" stroke-width="1.5"/>`+txt(x+k/2,y+24,q?"?":v,{s:v===100?14:17,c:q?"#e03131":K})}const w=(c1-c0+1)*k+6;return svg(w,(b-a+1)*k+6,s,Math.round(w*(cot?1.4:1.15)))};
/* tờ lịch */
const toLich=(th,ng,t)=>svg(150,186,`<rect x="6" y="16" width="138" height="164" rx="14" fill="#fff" stroke="${K}" stroke-width="4"/><path d="M8 62V30q0-12 12-12h110q12 0 12 12v32z" fill="#ff8787"/><path d="M6 62h138" stroke="${K}" stroke-width="3"/><path d="M40 5v20M110 5v20" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`+txt(75,52,"Tháng "+th,{s:20})+txt(75,130,ng,{s:62,c:"#e03131"})+txt(75,166,t,{s:21}),170);
/* so chiều cao: các con vật cùng đứng trên mặt đất, [hình, cỡ, tên] */
const dungCao=L=>{let s="",x=14;L.forEach(z=>{s+=`<text x="${x+z[1]/2}" y="${(134-z[1]*.17).toFixed(0)}" text-anchor="middle" font-size="${z[1]}">${z[0]}</text>`+txt(x+z[1]/2,162,z[2],{s:17});x+=z[1]+44});return svg(x-16,170,s+`<path d="M4 136H${x-20}" stroke="#2b8a3e" stroke-width="5" stroke-linecap="round"/>`,Math.round((x-16)*1.25))};
/* que tính có phần bớt đi bị gạch: c bó, d que rời, bớt xc bó và xd que (vị trí khớp với hàm que trong muc-l1.js) */
const queGach=(c,d,xc,xd)=>{const wc=c?Math.min(5,c)*46+6:0,g=(a,b,p,q)=>`<path d="M${a} ${b}L${p} ${q}" stroke="#e03131" stroke-width="5" stroke-linecap="round"/>`;let s="";for(let i=c-xc;i<c;i++){const x=4+i%5*46,y=6+Math.floor(i/5)*74;s+=g(x,y+58,x+41,y+4)}for(let i=d-xd;i<d;i++){const x=wc+8+i%5*15,y=6+Math.floor(i/5)*74;s+=g(x-3,y+46,x+10,y+16)}return V.que(c,d).replace("</svg>",s+"</svg>")};
/* thước đo bằng gang tay */
const gang=n=>svg(n*62+20,112,`<rect x="8" y="62" width="${n*62+4}" height="22" rx="5" fill="#ffc078" stroke="${K}" stroke-width="3"/>`+Array.from({length:n},(_,i)=>`<text x="${41+i*62}" y="50" text-anchor="middle" font-size="42">🖐️</text>`+txt(41+i*62,106,i+1,{s:18})).join(""),Math.round((n*62+20)*1.2));
const THU=["thứ Hai","thứ Ba","thứ Tư","thứ Năm","thứ Sáu","thứ Bảy","Chủ nhật"],dayThu=to=>`<div class="l1-thu">${THU.map(x=>`<span${(to||[]).includes(x)?' class="o"':""}>${x[0].toUpperCase()+x.slice(1)}</span>`).join("")}</div>`;

/* ================= TOÁN ================= */
/* ----- Các số đến 10 ----- */
B("t1",()=>({y:P("Mẹ đi chợ về. Con đếm táo giúp mẹ nhé!")+H(V.N("🍎",3),"Một, hai, ba. Có 3 quả táo.")+P("Đĩa này không có gì cả. Không có gì thì viết số <b>0</b>.")+H(V.N("",0))+P("Các số từ 0 đến 5:")+`<div class="l1-c3">${V.khungs([0,1,2,3,4,5].map(n=>V.N("🔵",n,{c:3,w:3})),"",[0,1,2,3,4,5])}</div>`,
 v:vd("Có mấy con cá?",["Chạm con cá đầu tiên: <b>một</b>.","Chạm tiếp từng con: hai, ba, bốn.","Số đếm sau cùng là <b>4</b>. Có 4 con cá."],H(V.N("🐟",4))),
 u:thu("Có mấy ngôi sao?",["5","4","3"],"Đếm: một, hai, ba, bốn, năm.",H(V.N("⭐",5))),
 n:"Đếm mỗi thứ một lần. Số đếm sau cùng là số tất cả.",l:"đếm sót một cái, hoặc đếm một cái hai lần. Con chạm tay vào từng cái nhé."}));
B("t2",()=>({y:P("Khay trứng có 10 ô: 5 ô trên, 5 ô dưới. Hàng trên đầy là <b>5</b> quả.")+H(V.khay(10,6,"🥚"),"5 quả, thêm 1 quả là 6 quả.")+P("Đếm tiếp: 5, <b>6, 7, 8, 9, 10</b>."),
 v:vd("Khay có mấy quả trứng?",["Hàng trên đầy: 5 quả.","Đếm tiếp hàng dưới: sáu, bảy, tám.","Có <b>8</b> quả trứng."],H(V.khay(10,8,"🥚"))),
 u:thu("Khay có mấy quả táo?",["7","8","6"],"Hàng trên 5 quả, đếm tiếp: sáu, bảy.",H(V.khay(10,7,"🍎"))),
 n:"Hàng trên đầy là 5. Đếm tiếp: 6, 7, 8, 9, 10.",l:"lẫn số 6 với số 9. Số 6 bụng tròn ở dưới. Số 9 đầu tròn ở trên."}));
B("t3",()=>({y:P("Mỗi bạn thỏ lấy một củ cà rốt.")+H(V.haiHang(4,"🐰",3,"🥕"))+P("Một bạn thỏ chưa có cà rốt. Số thỏ <b>nhiều hơn</b> số cà rốt. Số cà rốt <b>ít hơn</b> số thỏ."),
 v:vd("Số cốc và số thìa, bên nào nhiều hơn?",["Nối mỗi cái cốc với một cái thìa.","Hết cốc rồi mà vẫn còn thìa.","Số thìa <b>nhiều hơn</b> số cốc."],H(V.haiHang(3,"🥛",5,"🥄"))),
 u:thu("Số ong và số hoa thế nào?",["Bằng nhau","Ong nhiều hơn","Hoa nhiều hơn"],"Mỗi con ong có đúng một bông hoa, không thừa cái nào.",H(V.haiHang(4,"🐝",4,"🌸"))),
 n:"Nối từng cặp. Bên nào còn thừa là nhiều hơn. Vừa hết là bằng nhau.",l:"thấy vật to thì nói nhiều hơn. Nhiều hay ít là đếm số cái, không phải xem to nhỏ."}));
B("t4",()=>({y:P("Bạn cá sấu tham ăn. Miệng bạn ấy luôn há về phía <b>nhiều hơn</b>.")+V.khungs([V.N("🐟",5,{c:3}),V.N("🐟",3,{c:3})],"&gt;",["5","3"],1)+P("5 lớn hơn 3, viết là <b>5 &gt; 3</b>. 3 bé hơn 5, viết là <b>3 &lt; 5</b>."),
 v:vd("So sánh 4 và 7",["Đếm: bốn, năm, sáu, bảy. Đếm đến 4 trước rồi mới đến 7.","Số đếm đến sau thì lớn hơn. 4 bé hơn 7.","Viết là <b>4 &lt; 7</b>. Miệng dấu há về phía số 7."]),
 u:thu("Điền dấu nào vào giữa số 6 và số 2?",["&gt;","&lt;","="],"6 lớn hơn 2. Miệng dấu há về phía số 6."),
 n:"Miệng dấu &gt; và dấu &lt; luôn há về phía số lớn hơn. Hai số như nhau thì viết dấu =.",l:"viết ngược dấu. Viết xong con đọc lại: bốn bé hơn bảy."}));
B("t5",()=>({y:P("Con có 5 viên bi, để vào hai hộp. Hộp này 2 viên, hộp kia 3 viên.")+V.khungs([V.N("🔴",2),V.N("🔵",3)],"và",null,1)+H(V.tach(5,2,3),"5 gồm 2 và 3"),
 v:vd("6 gồm 4 và mấy?",["Khay có 6 ô. Đã có 4 quả táo.","Đếm ô còn trống: 2 ô.","Vậy <b>6 gồm 4 và 2</b>."],H(V.khay(6,4,"🍎"))),
 u:thu("5 gồm 4 và mấy?",["1","2","3"],"Xoè 5 ngón tay, gập 4 ngón, còn 1 ngón.",H(V.tach(5,4,"?"))),
 n:"Một số tách được thành hai phần. Gộp hai phần lại thì được số ban đầu.",l:"tách xong quên gộp lại để thử. 4 và 2 gộp lại có đủ 6 không?",
 m:["Dùng 10 ngón tay","10 gồm 7 và mấy? Xoè 10 ngón, gập 7 ngón. Còn 3 ngón. Vậy 10 gồm 7 và 3."]}));
OT(6,"Con ôn lại đếm số, so sánh số và tách số nhé.",[[1,"Đếm từ 0 đến 5"],[2,"Đếm từ 6 đến 10"],[3,"Nhiều hơn, ít hơn, bằng nhau"],[4,"So sánh hai số"],[5,"Mấy và mấy"]]);

/* ----- Hình phẳng ----- */
B("t7",()=>({y:P("Quanh nhà con có nhiều hình lắm. Khăn mùi soa vuông, cái đĩa tròn, miếng bánh tam giác, cánh cửa chữ nhật.")+`<div class="l1-c2">${V.khungs([V.mot("v","#FFD43B",0),V.mot("t","#74C0FC",0),V.mot("g","#FF8787",0),V.mot("c","#8CE99A",0)],"",["Hình vuông","Hình tròn","Hình tam giác","Hình chữ nhật"])}</div>`,
 v:vd("Đây là hình gì?",["Đếm cạnh: một, hai, ba, bốn. Có 4 cạnh.","Nhìn kĩ: hai cạnh dài, hai cạnh ngắn.","Vậy đây là <b>hình chữ nhật</b>."],H(V.mot("c","#8CE99A",1))),
 u:thu("Hình nào là hình vuông?",[V.mot("v","#FFD43B",2),V.mot("g","#FFD43B",0),V.mot("c","#FFD43B",0)],"Hình vuông xoay nghiêng vẫn là hình vuông. Bốn cạnh của nó dài bằng nhau."),
 n:"Hình tam giác có 3 cạnh. Hình vuông có 4 cạnh bằng nhau. Hình tròn thì lăn được.",l:"thấy 4 cạnh là nói ngay hình vuông. Hai cạnh dài, hai cạnh ngắn là hình chữ nhật."}));
B("t8",()=>({y:P("Hộp đồ chơi của con có nhiều miếng hình. Xếp lại là thành ngôi nhà!")+H(V.TRANH[0].svg),
 v:vd("Ngôi nhà ghép từ những hình nào?",["Mái nhà là 1 <b>hình tam giác</b>.","Thân nhà và cửa sổ là 2 <b>hình vuông</b>.","Cửa ra vào là 1 <b>hình chữ nhật</b>. Mặt trời là 1 <b>hình tròn</b>."]),
 u:thu("Ghép hai miếng này lại, được hình gì?",["Hình vuông","Hình tròn","Hình tam giác"],"Hai hình tam giác ấy ghép sát nhau thành một hình vuông.",H(V.SVG(230,110,V.hp("l",6,8,92,92,"#74C0FC")+`<path d="M130 8H222V100Z" fill="#FFD43B" stroke="${K}" stroke-width="3"/>`,240))),
 n:"Đếm từng loại hình một. Xong loại này mới sang loại khác.",l:"đếm một hình hai lần. Đếm đến đâu, con chỉ tay đến đó."}));
OT(9,"Con ôn lại tên các hình và cách ghép hình nhé.",[[7,"Bốn loại hình"],[8,"Ghép hình"]]);

/* ----- Cộng, trừ trong phạm vi 10 ----- */
B("t10",()=>({y:P("Có 3 con gà con. 2 con nữa chạy tới. Bây giờ có mấy con?")+V.khungs([V.N("🐥",3),V.N("🐥",2)],"+",null,1)+P("<b>Thêm vào, gộp lại</b> thì làm phép cộng: <b>3 + 2 = 5</b>."),
 v:vd("4 + 3 bằng mấy?",["Nhớ số 4 trong đầu.","Đếm tiếp 3 số nữa: năm, sáu, bảy.","Vậy <b>4 + 3 = 7</b>."],V.khungs([V.N("🍎",4,{c:2}),V.N("🍎",3,{c:2})],"+",null,1)),
 u:thu("5 + 2 bằng mấy?",["7","6","8"],"Đếm tiếp từ 5: sáu, bảy.",V.khungs([V.N("🌸",5,{c:3}),V.N("🌸",2,{c:3})],"+",null,1)),
 n:"Thêm vào, gộp lại thì cộng. Đổi chỗ hai số, kết quả vẫn thế.",l:"đếm tiếp mà bắt đầu từ chính số 4. Phải đếm từ 5: năm, sáu, bảy.",
 m:["Đếm tiếp từ số lớn","2 + 7: con nhớ số 7, đếm tiếp 2 số: tám, chín. Vậy 2 + 7 = <b>9</b>."]}));
B("t11",()=>({y:P("Con có 5 quả bóng bay. Ôi, 2 quả bay mất rồi! Còn lại mấy quả?")+H(V.N("🎈",5,{x:2}))+P("<b>Bớt đi, bay mất, ăn mất</b> thì làm phép trừ: <b>5 − 2 = 3</b>."),
 v:vd("7 − 3 bằng mấy?",["Có 7 cái bánh.","Gạch đi 3 cái.","Đếm số còn lại: 4 cái. Vậy <b>7 − 3 = 4</b>."],H(V.N("🍪",7,{x:3}))),
 u:thu("6 − 2 bằng mấy?",["4","3","8"],"6 cái kẹo, bớt 2 cái, còn 4 cái.",H(V.N("🍬",6,{x:2}))),
 n:"Bớt đi thì trừ. Đếm số còn lại.",l:"thấy hai số là cộng ngay. Con nghe kĩ: thêm vào hay bớt đi?",
 m:["Đếm lùi","9 − 2: con nhớ số 9, đếm lùi 2 số: tám, bảy. Vậy 9 − 2 = <b>7</b>."]}));
B("t12",()=>({y:P("Có 10 viên kẹo, chia vào hai đĩa. Có nhiều cách chia lắm!")+V.khungs([V.N("🍬",6,{c:3}),V.N("🍬",4,{c:2})],"và",["6","4"],1)+P("<b>6 + 4 = 10</b>. Từ 10 lấy đi 4 thì còn 6: <b>10 − 4 = 6</b>."),
 v:vd("8 + 2 = 10. Vậy 10 − 2 bằng mấy?",["Gộp 8 và 2 thì được 10.","Từ 10 lấy phần 2 đi, còn phần 8.","Vậy <b>10 − 2 = 8</b>."],H(V.tach(10,8,2))),
 u:thu("7 + 3 = 10. Vậy 10 − 3 bằng mấy?",["7","3","6"],"10 gồm 7 và 3. Bớt 3 thì còn 7.",H(V.tach(10,7,3))),
 n:"Phép trừ làm ngược phép cộng. Nhớ 6 + 4 = 10 thì biết luôn 10 − 4 = 6.",l:"lẫn các cặp với nhau. Quên thì con xoè ngón tay ra đếm lại cho chắc.",
 m:["Thêm 1, bớt 1","Thêm 1 là số đếm ngay sau: 8 + 1 = <b>9</b>. Bớt 1 là số đếm ngay trước: 8 − 1 = <b>7</b>."]}));
OT(13,"Con ôn lại phép cộng và phép trừ nhé.",[[10,"Phép cộng"],[11,"Phép trừ"],[12,"Cộng và trừ đi với nhau"]]);

/* ----- Khối, vị trí ----- */
B("t14",()=>({y:P("Con xúc xắc mặt nào cũng vuông. Đó là <b>khối lập phương</b>. Viên gạch, hộp sữa thì dài. Đó là <b>khối hộp chữ nhật</b>.")+`<div class="l1-c2 hai">${V.khungs([V.box(70,70,"#FFD43B"),V.box(126,50,"#74C0FC")],"",["Khối lập phương","Khối hộp chữ nhật"])}</div>`,
 v:vd("Hình này xếp từ mấy khối nhỏ?",["Cột thứ nhất có 2 khối.","Cột thứ hai có 3 khối.","2 khối và 3 khối là <b>5 khối</b>."],H(V.khoi([[2,3]]))),
 u:thu("Vật nào có dạng khối lập phương?",["🎲 Con xúc xắc","🧱 Viên gạch","⚽ Quả bóng"],"Con xúc xắc có các mặt đều là hình vuông."),
 n:"Khối lập phương có các mặt đều vuông. Khối hộp chữ nhật thì dài hơn.",l:"đếm sót khối nằm ở dưới. Con đếm từng cột, từ dưới lên trên."}));
B("t15",()=>({y:P("Phần lớn các bạn cầm bút bằng <b>tay phải</b>. Tay kia là <b>tay trái</b>. Con nhìn lên giá đồ chơi nhé!")+H(V.ke([["🐱"],["⚽"],["🐶"]],1))+P("Con mèo ở <b>bên trái</b>. Con chó ở <b>bên phải</b>. Quả bóng ở <b>giữa</b>."),
 v:vd("Cái mũ ở đâu?",["Cái mũ ở ngăn <b>trên</b>.","Ngay <b>dưới</b> cái mũ là ô tô.","Cái mũ ở bên <b>trái</b> quả táo."],H(V.ke([["🎩"],["🍎"],["🧸"],["🚗"],["📕"],["🥁"]],2)))+vd("Các bạn xếp hàng vào rạp xiếc. Ai đứng trước Gấu?",["Bạn nào gần rạp hơn thì đứng <b>trước</b>.","Thỏ đứng <b>trước</b> Gấu.","Mèo đứng <b>sau</b> Gấu."],H(V.hangSVG([["🐰"],["🐻"],["🐱"]]))),
 u:thu("Con nào ở giữa?",["🐸 Con ếch","🐰 Con thỏ","🐷 Con lợn"],"Con ếch có bạn ở cả hai bên nên ở giữa.",H(V.ke([["🐰"],["🐸"],["🐷"]],1))),
 n:"Nhìn hình: phía tay trái của con là bên trái, phía tay phải của con là bên phải.",l:"lẫn trái với phải. Con nhớ mình cầm bút bằng tay nào, tay ấy là tay gì."}));
OT(16,"Con ôn lại hình khối và vị trí nhé.",[[14,"Hai loại khối"],[15,"Trên, dưới, trái, phải, trước, sau"]]);
OT(17,"Học kì 1 sắp xong rồi! Con ôn lại các số đến 10.",[[1,"Đếm từ 0 đến 5"],[2,"Đếm từ 6 đến 10"],[4,"So sánh hai số"],[5,"Mấy và mấy"]]);
OT(18,"Con ôn lại cộng và trừ trong phạm vi 10.",[[10,"Phép cộng"],[11,"Phép trừ"],[12,"Cộng và trừ đi với nhau"]]);
OT(19,"Con ôn lại hình phẳng, hình khối và vị trí.",[[7,"Bốn loại hình"],[14,"Hai loại khối"],[15,"Vị trí"]]);
OT(20,"Đây là bài ôn cả học kì 1. Con làm từ từ, câu nào cũng làm được!",[[4,"So sánh hai số"],[12,"Cộng và trừ"],[7,"Bốn loại hình"],[15,"Vị trí"]]);

/* ----- Các số đến 100 ----- */
B("t21",()=>({y:P("Cô có nhiều que tính. Cứ đủ 10 que, cô bó lại thành một bó. Một bó là <b>1 chục</b>.")+H(V.que(3,4),"3 bó và 4 que rời")+P("3 chục và 4 đơn vị là số <b>34</b>, đọc là <b>ba mươi tư</b>."),
 v:vd("Có bao nhiêu que tính?",["Đếm bó trước: 2 bó là 2 chục.","Đếm que rời: 5 que là 5 đơn vị.","Viết là <b>25</b>, đọc là <b>hai mươi lăm</b>."],H(V.que(2,5))),
 u:thu("Số 47 gồm mấy chục và mấy đơn vị?",["4 chục và 7 đơn vị","7 chục và 4 đơn vị","4 chục và 4 đơn vị"],"Chữ số bên trái là chục, chữ số bên phải là đơn vị."),
 n:"Chữ số bên trái chỉ số chục. Chữ số bên phải chỉ số đơn vị.",l:"đọc sai mấy số này: 21 đọc là hai mươi <b>mốt</b>, 24 đọc là hai mươi <b>tư</b>, 35 đọc là ba mươi <b>lăm</b>."}));
B("t22",()=>({y:P("An có 3 bó và 5 que. Bình có 2 bó và 8 que. Ai có nhiều hơn?")+V.khungs([V.que(3,5),V.que(2,8)],"",["An: 35","Bình: 28"])+P("3 bó nhiều hơn 2 bó. Vậy <b>35 &gt; 28</b>. An có nhiều hơn."),
 v:vd("So sánh 46 và 43",["Nhìn hàng chục: 4 và 4, bằng nhau.","Nhìn hàng đơn vị: 6 lớn hơn 3.","Vậy <b>46 &gt; 43</b>."],V.khungs([V.que(4,6),V.que(4,3)],"",["46","43"])),
 u:thu("Số nào lớn nhất?",["61","59","16"],"61 có 6 chục, nhiều chục nhất."),
 n:"So hàng chục trước. Số chục bằng nhau thì so hàng đơn vị.",l:"thấy 8 lớn hơn 5 nên nói 28 lớn hơn 35. Phải nhìn hàng chục trước đã."}));
B("t23",()=>({y:P("Bảng số này giống toà nhà 10 tầng. Mỗi tầng có 10 phòng.")+H(bangSo(0,9,{34:"#ffe066",35:"#b2f2bb",44:"#a5d8ff"}))+P("Từ 34 sang <b>phải</b> một ô là 35: <b>thêm 1</b>. Từ 34 xuống <b>dưới</b> một ô là 44: <b>thêm 10</b>."),
 v:vd("Số nào ở ngay dưới số 52?",["Xuống dưới một ô là thêm 1 chục.","5 chục thêm 1 chục là 6 chục.","Ngay dưới 52 là <b>62</b>."],H(bangSo(4,6,{52:"#ffe066"},[62],[0,3]))),
 u:thu("Đếm tiếp: 67, 68, 69, … Số nào đến sau?",["70","60","80"],"Hết 69 là sang chục mới: bảy mươi."),
 n:"Sang phải thêm 1. Xuống dưới thêm 10. Sau 99 là 100, đọc là một trăm.",l:"đếm 38, 39 rồi quay lại 30. Hết 39 là sang 40.",
 m:["Nhìn theo cột","Các số cùng một cột có chữ số đơn vị giống nhau: 5, 15, 25, 35, 45. Con đọc theo cột rất nhanh."]}));
OT(24,"Con ôn lại các số có hai chữ số nhé.",[[21,"Chục và đơn vị"],[22,"So sánh"],[23,"Bảng các số đến 100"]]);

/* ----- Độ dài ----- */
B("t25",()=>({y:P("Hai băng giấy đặt thẳng một đầu. Con nhìn đầu kia xem băng nào thò ra.")+H(V.bang([[V.BG[0],8],[V.BG[1],5]]))+P("Băng đỏ <b>dài hơn</b> băng xanh. Băng xanh <b>ngắn hơn</b> băng đỏ.")+H(dungCao([["🦒",104,"Hươu cao cổ"],["🐕",56,"Chó"]]))+P("Hươu cao cổ <b>cao hơn</b> chó. Chó <b>thấp hơn</b> hươu cao cổ."),
 v:vd("Băng giấy nào dài nhất?",["Ba băng đều bắt đầu ở một vạch.","Nhìn đầu bên phải: băng vàng thò ra xa nhất.","Băng <b>vàng dài nhất</b>. Băng <b>đỏ ngắn nhất</b>."],H(V.bang([[V.BG[0],4],[V.BG[2],9],[V.BG[1],6]]))),
 u:thu("Băng giấy nào ngắn nhất?",["Băng tím","Băng đỏ","Băng vàng"],"Ba băng thẳng một đầu. Băng tím hết trước nên ngắn nhất.",H(V.bang([[V.BG[0],7],[V.BG[4],3],[V.BG[2],9]]))),
 n:"Đặt thẳng một đầu, rồi so đầu kia. Bên nào thò ra thì dài hơn.",l:"hai vật để lệch nhau mà đã so. Con xếp cho thẳng một đầu trước."}));
B("t26",()=>({y:P("Bút chì dài bao nhiêu nhỉ? Mình dùng <b>thước</b> để đo.")+H(V.thuoc([[V.BG[0],0,6]]))+P("Từ vạch 0 đến vạch 1 dài <b>1 xăng-ti-mét</b>, viết là <b>1 cm</b>. Đuôi bút ở vạch 0, đầu bút ở vạch 6. Bút dài <b>6 cm</b>."),
 v:vd("Bút xanh dài mấy xăng-ti-mét?",["Đuôi bút đặt ở vạch 0. Đúng rồi!","Đầu bút ở vạch 8.","Bút dài <b>8 cm</b>, đọc là tám xăng-ti-mét."],H(V.thuoc([[V.BG[1],0,8]]))),
 u:thu("Bút vàng dài mấy xăng-ti-mét?",["5 cm","4 cm","6 cm"],"Đuôi bút ở vạch 0, đầu bút ở vạch 5.",H(V.thuoc([[V.BG[2],0,5]]))),
 n:"Đặt vạch 0 trùng một đầu. Đầu kia chỉ số mấy thì vật dài bấy nhiêu xăng-ti-mét.",l:"bắt đầu đo từ vạch 1. Con nhớ đặt ở vạch 0."}));
B("t27",()=>({y:P("Không có thước, con đo bằng <b>gang tay</b> hoặc <b>bước chân</b> cũng được.")+H(gang(4))+P("Cái bàn dài <b>4 gang tay</b>."),
 v:vd("Bút xanh lá dài khoảng mấy xăng-ti-mét?",["Nhìn kĩ rồi <b>đoán</b>: khoảng 8 cm.","Lấy thước ra <b>đo</b>: 9 cm.","Đoán gần đúng là giỏi rồi! Số đo bằng thước mới là số đúng."],H(V.thuoc([[V.BG[3],0,9]]))),
 u:thu("Đo chiều dài lớp học, dùng gì cho nhanh?",["Bước chân","Cục tẩy","Đốt ngón tay"],"Lớp học dài lắm. Đo bằng bước chân là nhanh nhất."),
 n:"Đoán trước, đo sau. Vật ngắn thì đo bằng thước, mặt bàn thì đo bằng gang tay, đường dài thì đo bằng bước chân.",l:"đặt gang tay cách xa nhau. Các gang tay phải nối liền nhau."}));
OT(28,"Con ôn lại dài ngắn và cách đo nhé.",[[25,"Dài hơn, ngắn hơn"],[26,"Xăng-ti-mét"],[27,"Đoán và đo"]]);

/* ----- Cộng, trừ trong phạm vi 100 ----- */
B("t29",()=>({y:P("Con có 3 bó và 2 que rời. Mẹ cho thêm 5 que rời.")+`<div class="l1-cot">${V.khungs([V.que(3,2),V.que(0,5)],"+",["32","5"])}</div>`+P("Que rời gộp với que rời: 2 và 5 là 7. Ba bó vẫn là ba bó. <b>32 + 5 = 37</b>."),
 v:vd("Đặt tính rồi tính 41 + 6",["Viết 6 thẳng cột với số 1.","Cộng đơn vị: 1 cộng 6 bằng 7, viết 7.","Hạ 4 xuống. Được <b>47</b>."],H(dat("+",[41,6],47))),
 u:thu("23 + 4 bằng mấy?",["27","63","28"],"3 cộng 4 bằng 7. Số chục vẫn là 2."),
 n:"Đơn vị cộng với đơn vị. Số chục giữ nguyên.",l:"viết số 6 thẳng cột với số 4. Số 6 là đơn vị nên phải thẳng cột đơn vị.",
 m:["Đếm tiếp","52 + 3: đếm tiếp 3 số từ 52: năm mươi ba, năm mươi tư, năm mươi lăm. Vậy 52 + 3 = <b>55</b>."]}));
B("t30",()=>({y:P("Bó gộp với bó. Que rời gộp với que rời.")+`<div class="l1-cot">${V.khungs([V.que(2,3),V.que(1,4)],"+",["23","14"])}</div>`+P("2 bó và 1 bó là 3 bó. 3 que và 4 que là 7 que. <b>23 + 14 = 37</b>."),
 v:vd("Đặt tính rồi tính 41 + 25",["Viết thẳng cột: đơn vị dưới đơn vị, chục dưới chục.","Cộng đơn vị: 1 cộng 5 bằng 6.","Cộng chục: 4 cộng 2 bằng 6. Được <b>66</b>."],H(dat("+",[41,25],66))),
 u:thu("32 + 16 bằng mấy?",["48","38","58"],"2 cộng 6 bằng 8. 3 cộng 1 bằng 4."),
 n:"Cộng đơn vị trước, cộng chục sau.",l:"cộng lẫn chục với đơn vị. Con đặt tính thật thẳng cột là không lẫn.",
 m:["Cộng số tròn chục","30 + 45: 3 chục thêm 4 chục là 7 chục, còn 5 đơn vị. Vậy 30 + 45 = <b>75</b>."]}));
B("t31",()=>({y:P("Con có 4 bó và 7 que. Con cho bạn 3 que rời.")+H(queGach(4,7,0,3),"47 que, gạch đi 3 que")+P("7 que bớt 3 que còn 4 que. Bốn bó vẫn là bốn bó. <b>47 − 3 = 44</b>."),
 v:vd("Đặt tính rồi tính 58 − 6",["Viết 6 thẳng cột với số 8.","Trừ đơn vị: 8 trừ 6 bằng 2, viết 2.","Hạ 5 xuống. Được <b>52</b>."],H(dat("−",[58,6],52))),
 u:thu("39 − 5 bằng mấy?",["34","44","35"],"9 trừ 5 bằng 4. Số chục vẫn là 3."),
 n:"Đơn vị trừ đơn vị. Số chục giữ nguyên.",l:"lấy số chục đem trừ. Số 6 chỉ là đơn vị nên chỉ trừ ở cột đơn vị.",
 m:["Đếm lùi","65 − 2: đếm lùi 2 số từ 65: sáu mươi tư, sáu mươi ba. Vậy 65 − 2 = <b>63</b>."]}));
B("t32",()=>({y:P("Con có 3 bó và 6 que. Con cho bạn 1 bó và 2 que.")+H(queGach(3,6,1,2),"36 que, gạch đi 1 bó và 2 que")+P("6 que bớt 2 que còn 4 que. 3 bó bớt 1 bó còn 2 bó. <b>36 − 12 = 24</b>."),
 v:vd("Đặt tính rồi tính 68 − 25",["Viết thẳng cột: đơn vị dưới đơn vị, chục dưới chục.","Trừ đơn vị: 8 trừ 5 bằng 3.","Trừ chục: 6 trừ 2 bằng 4. Được <b>43</b>."],H(dat("−",[68,25],43))),
 u:thu("79 − 34 bằng mấy?",["45","35","43"],"9 trừ 4 bằng 5. 7 trừ 3 bằng 4."),
 n:"Trừ đơn vị trước, trừ chục sau. Lấy số trên trừ số dưới.",l:"quên trừ hàng chục, hoặc cộng nhầm. Con nhìn kĩ dấu trước khi tính.",
 m:["Thử lại bằng phép cộng","68 − 25 = 43. Con lấy 43 + 25 = 68. Ra đúng số ban đầu là con đã tính đúng."]}));
OT(33,"Con ôn lại cộng và trừ các số có hai chữ số.",[[29,"Cộng với số có một chữ số"],[30,"Cộng hai số có hai chữ số"],[31,"Trừ đi số có một chữ số"],[32,"Trừ hai số có hai chữ số"]]);

/* ----- Thời gian ----- */
B("t34",()=>({y:P("7 giờ sáng, con đi học. Con nhìn đồng hồ nhé!")+H(clockSVG(7,0,200))+P("Kim <b>ngắn</b> chỉ giờ. Kim <b>dài</b> chỉ phút. Kim dài chỉ số 12, kim ngắn chỉ số 7: <b>7 giờ</b>."),
 v:vd("Đồng hồ chỉ mấy giờ?",["Nhìn kim dài trước: chỉ số 12, vậy là giờ đúng.","Nhìn kim ngắn: chỉ số 3.","Đồng hồ chỉ <b>3 giờ</b>."],H(clockSVG(3,0,180))),
 u:thu("Đồng hồ chỉ mấy giờ?",["9 giờ","12 giờ","10 giờ"],"Kim dài chỉ số 12, kim ngắn chỉ số 9.",H(clockSVG(9,0,180))),
 n:"Kim dài chỉ số 12, kim ngắn chỉ số nào thì là mấy giờ.",l:"đọc số ở kim dài. Muốn biết giờ, con nhìn kim ngắn.",
 m:["Hai giờ đặc biệt","Hai kim chập vào nhau ở số 12 là <b>12 giờ</b>. Hai kim thẳng thành một hàng là <b>6 giờ</b>."]}));
B("t35",()=>({y:P("Một tuần có <b>7 ngày</b>. Con đọc theo thứ tự nhé:")+dayThu()+P("Hết Chủ nhật lại đến thứ Hai của tuần mới."),
 v:vd("Hôm nay thứ Tư. Ngày mai là thứ mấy?",["Ngày mai là ngày ở ngay sau hôm nay.","Đọc: thứ Hai, thứ Ba, thứ Tư, thứ Năm.","Ngay sau thứ Tư là <b>thứ Năm</b>."],dayThu(["thứ Tư"])),
 u:thu("Hôm nay Chủ nhật. Ngày mai là thứ mấy?",["Thứ Hai","Thứ Bảy","Thứ Ba"],"Hết Chủ nhật là sang tuần mới, bắt đầu bằng thứ Hai."),
 n:"Một tuần có 7 ngày: thứ Hai, thứ Ba, thứ Tư, thứ Năm, thứ Sáu, thứ Bảy, Chủ nhật.",l:"lẫn hôm qua với ngày mai. Hôm qua là ngày đã qua. Ngày mai là ngày chưa tới.",
 m:["Đúng một tuần sau","Hôm nay thứ Ba thì 7 ngày nữa lại là <b>thứ Ba</b>."]}));
B("t36",()=>({y:P("Tờ lịch cho con biết hôm nay là <b>thứ mấy, ngày mấy, tháng mấy</b>.")+H(toLich(9,7,"Thứ Hai"),"Thứ Hai, ngày 7 tháng 9: ngày đầu tiên con đi học."),
 v:vd("Con đọc tờ lịch này nhé!",["Số to ở giữa là <b>ngày</b>: ngày 20.","Dòng trên là <b>tháng</b>: tháng 10.","Dòng dưới là <b>thứ</b>: thứ Ba. Đọc: <b>thứ Ba, ngày 20 tháng 10</b>."],H(toLich(10,20,"Thứ Ba"))),
 u:thu("Hôm nay ngày 14. Ngày mai là ngày mấy?",["Ngày 15","Ngày 13","Ngày 16"],"Ngày mai là ngày ngay sau. Sau 14 là 15.",H(toLich(9,14,"Thứ Hai"))),
 n:"Nhìn lịch để biết ngày. Lịch cả tháng: tìm số ngày, rồi nhìn lên đầu cột để biết thứ. Nhìn đồng hồ để biết giờ.",l:"lẫn thứ với ngày. Thứ Ba là một ngày trong tuần, ngày 20 là số ghi trên lịch."}));
OT(37,"Con ôn lại xem giờ và xem lịch nhé.",[[34,"Xem giờ đúng"],[35,"Các ngày trong tuần"],[36,"Tờ lịch"]]);
OT(38,"Cuối năm rồi! Con ôn lại các số đến 10.",[[4,"So sánh hai số"],[5,"Mấy và mấy"],[12,"Cộng và trừ"]]);
OT(39,"Con ôn lại các số đến 100, cộng và trừ.",[[21,"Chục và đơn vị"],[22,"So sánh"],[30,"Cộng hai số có hai chữ số"],[32,"Trừ hai số có hai chữ số"]]);
OT(40,"Con ôn lại hình, đo độ dài, xem giờ và các ngày trong tuần.",[[7,"Bốn loại hình"],[14,"Hai loại khối"],[26,"Xăng-ti-mét"],[34,"Xem giờ đúng"],[35,"Các ngày trong tuần"]]);
OT(41,"Bài ôn cuối cùng của lớp 1. Con giỏi lắm!",[[22,"So sánh"],[30,"Cộng"],[32,"Trừ"],[34,"Xem giờ đúng"]]);

/* ================= TIẾNG VIỆT ================= */
/* tách bài đọc thành từng câu; lời nói trong ngoặc kép đi cùng câu của nó */
const tachCau=t=>{const L=[];let c="",q=0;for(let i=0;i<t.length;i++){const k=t[i],h=t[i+1],s=h===" "||h===undefined;c+=k;if(k==="“")q=1;if(k==="”")q=0;
 if(s&&((!q&&/[.!?…]/.test(k))||(k==="”"&&/[.!?…]/.test(t[i-1])&&(h===undefined||/[“\p{Lu}]/u.test(t[i+2]||""))))){L.push(c.trim());c=""}}if(c.trim())L.push(c.trim());return L};
/* bài đọc: mỗi câu một dòng, chạm vào câu thì máy đọc câu ấy (data-doc, xử lý trong lop1.html) */
const baiDoc=w=>`<div class="l1-bd">${tachCau((Array.isArray(w)?w:TV1_DOC[w])[1]).map(c=>`<button type="button" data-act="doc" data-doc="${c.replace(/"/g,"&quot;")}">${c}</button>`).join("")}</div>`;
/* thẻ âm, vần: [chữ hiện, lời đọc, từ mẫu, hình] */
const theAm=L=>`<div class="l1-am">${L.map(x=>`<button type="button" data-act="doc" data-doc="${x[1]}. ${x[2]}."><b>${x[0]}</b><span aria-hidden="true">${x[3]||""}</span><i>${x[2]}</i></button>`).join("")}</div>`;
/* cách đọc âm đầu khi đánh vần */
const AD={b:"bờ",c:"cờ",d:"dờ","đ":"đờ",g:"gờ",gh:"gờ kép",gi:"di",h:"hờ",k:"ca",kh:"khờ",l:"lờ",m:"mờ",n:"nờ",ng:"ngờ",ngh:"ngờ kép",nh:"nhờ",ph:"phờ",qu:"quờ",r:"rờ",s:"sờ",t:"tờ",th:"thờ",tr:"trờ",ch:"chờ",v:"vờ",x:"xờ"};
const TEN={"t:huyền":"dấu huyền","t:sắc":"dấu sắc","t:hỏi":"dấu hỏi","t:ngã":"dấu ngã","t:nặng":"dấu nặng"};
const the1=sp=>{const v=sp.slice(2),e=TV1_VD[sp],k=sp[0]==="t"?`<em>${TEN[sp]}</em>`:v.length===1||sp[0]==="o"?cap(v)+"\u00a0"+v:v;return [k,TEN[sp]||AD[v]&&sp[0]==="o"&&AD[v]||v,e[0],e[1]]};
/* đánh vần một tiếng: gh(tiếng, hình, âm đầu, vần, cách đọc vần, tiếng chưa có dấu, dấu) */
const gh=(t,ic,o,v,dv,kd,d)=>{const A=[],D=AD[o];if(dv)A.push(`Vần <b>${v}</b>: ${dv}, <b>${v}</b>.`);
 if(!o)A.push(`Không có âm đầu${d?"":". Đọc luôn là <b>"+t+"</b>"}.`);else if(kd)A.push(`${dv?`Thêm <b>${o}</b> ở đầu`:`<b>${o}</b> ghép với <b>${v}</b>`}: ${D}, ${v}, <b>${kd}</b>.`);
 if(d)A.push(kd?`Thêm dấu ${d}: ${kd}, ${d}, <b>${t}</b>.`:`${o?`Thêm <b>${o}</b> ở đầu và dấu ${d}`:`Thêm dấu ${d}`}: <b>${t}</b>.`);A.push(`Đọc trơn: <b>${t}</b>.`);
 return vd(`Đánh vần tiếng <b>${t}</b>`,A,`<div class="l1-gh"><span aria-hidden="true">${ic}</span>${o?`<b>${o}</b>`:""}<b class="v">${v}</b>${d?`<b class="d">${d}</b>`:""}</div>`)};
/* tìm trong bài đọc các tiếng có âm, vần vừa học: chọn âm, vần có 2–4 tiếng */
const timBai=(w,S)=>{const co={},T=(TV1_DOC[w][1].match(/\p{L}+/gu)||[]).filter(t=>{const k=t.toLowerCase(),c=co[k];co[k]=1;return !c}),L=S.filter(s=>s[0]!=="t").map(s=>[s,T.filter(t=>hasT(t.toLowerCase(),s))]).filter(x=>x[1].length);if(!L.length)return "";
 L.sort((a,b)=>Math.abs(a[1].length-3)-Math.abs(b[1].length-3));const [s,m]=L[0];return vd(`Tìm trong bài các tiếng có ${SPNAME(s)}`,["Đọc chậm từng tiếng, nhìn kĩ từng chữ.",`Con thấy: <b>${m.slice(0,5).join(", ")}</b>.`])};
/* học kì 1: g = hai tiếng để đánh vần, u = [câu hỏi, [đúng, sai, sai], lời giải], n = nhớ, l = dễ sai */
const HK1={
1:{g:[["bà","👵","b","a",0,"ba","huyền"],["cá","🐟","c","a",0,"ca","sắc"]],u:["Tiếng nào có âm <b>ê</b>?",["bê","bé","bà"],"Chữ ê có đội mũ: bê."],n:"Đọc âm đầu, đọc âm sau, rồi thêm dấu.",l:"lẫn <b>e</b> với <b>ê</b>. Con <b>bê</b> có đội mũ. Cái <b>bè</b> không có mũ."},
2:{g:[["bò","🐄","b","o",0,"bo","huyền"],["cọ","🖌️","c","o",0,"co","nặng"]],u:["Tiếng nào có âm <b>đ</b>?",["đỗ","dê","bò"],"Chữ đ có gạch ngang: đỗ."],n:"Chữ <b>ô</b> đội mũ. Chữ <b>ơ</b> có râu. Chữ <b>đ</b> có gạch ngang.",l:"quên gạch ngang của chữ đ. <b>Đá</b> là hòn đá, <b>da</b> là làn da."},
3:{g:[["hổ","🐯","h","ô",0,"hô","hỏi"],["khỉ","🐒","kh","i",0,"khi","hỏi"]],u:["Chữ nào viết đúng? 🦎",["kì đà","cì đà","chì đà"],"Trước chữ i phải viết k: kì đà."],n:"Chữ <b>k</b> chỉ đi với i, e, ê. Còn lại viết <b>c</b>.",l:"tách <b>ch</b>, <b>kh</b> ra làm hai. Hai chữ cái ấy đọc liền thành một âm."},
4:{g:[["gà","🐔","g","a",0,"ga","huyền"],["nho","🍇","nh","o",0,"nho",""]],u:["Chữ nào viết đúng? 🐃",["nghé","ngé","ghé"],"Trước chữ e phải viết ngh: con nghé."],n:"<b>gh</b> và <b>ngh</b> chỉ đi với i, e, ê. Còn lại viết <b>g</b> và <b>ng</b>.",l:"viết thiếu chữ h: cái ghế, con nghé. Trước e, ê, i phải có chữ h."},
5:{g:[["thỏ","🐰","th","o",0,"tho","hỏi"],["cua","🦀","c","ua",0,"cua",""]],u:["Tiếng nào có vần <b>ưa</b>?",["dưa","cua","tía"],"dưa có vần ưa. cua có vần ua. tía có vần ia."],n:"<b>ia, ua, ưa</b> đọc liền một hơi, không tách ra.",l:"đặt dấu sai chỗ. Dấu đặt ở chữ đầu của vần: m<b>í</b>a, r<b>ù</b>a, s<b>ữ</b>a."},
6:{g:[["xe","🚲","x","e",0,"xe",""],["phở","🍜","ph","ơ",0,"phơ","hỏi"]],u:["Chữ nào viết đúng? 🪑",["ghế gỗ","gế gỗ","ghế ghỗ"],"Trước ê viết gh, trước ô viết g."],n:"Viết <b>k, gh, ngh</b> trước i, e, ê. Trước chữ khác thì viết <b>c, g, ng</b>.",l:"viết chữ q một mình. Chữ q luôn đi cùng u: quà, quê, quả."},
7:{g:[["đàn","🎸","đ","an","a, nờ","đan","huyền"],["nấm","🍄","n","âm","ớ, mờ","nâm","sắc"]],u:["Tiếng nào có vần <b>ăn</b>?",["khăn","cân","đàn"],"khăn có vần ăn. cân có vần ân. đàn có vần an."],n:"Đọc vần trước, thêm âm đầu, rồi thêm dấu.",l:"lẫn <b>ăn</b> với <b>ân</b>. Cái khăn viết ăn, bàn chân viết ân."},
8:{g:[["voi","🐘","v","oi","o, i","voi",""],["tôm","🦐","t","ôm","ô, mờ","tôm",""]],u:["Tiếng nào có vần <b>ay</b>?",["tay","tai","mây"],"tay có vần ay. tai có vần ai. mây có vần ây."],n:"Nghe kĩ âm ở cuối rồi mới viết.",l:"lẫn <b>ai</b> với <b>ay</b>. Cái tai viết i, bàn tay viết y."},
9:{g:[["mèo","🐈","m","eo","e, o","meo","huyền"],["cầu","🌉","c","âu","ớ, u","câu","huyền"]],u:["Tiếng nào có vần <b>au</b>?",["rau","cầu","sao"],"rau có vần au. cầu có vần âu. sao có vần ao."],n:"Đọc hai chữ của vần thật liền nhau: e, o, eo.",l:"lẫn <b>ao</b> với <b>au</b>. Ngôi sao viết o, bó rau viết u."},
10:{g:[["mắt","👁️","m","ăt","á, tờ","","sắc"],["sóc","🐿️","s","oc","o, cờ","","sắc"]],u:["Tiếng nào có vần <b>ôc</b>?",["ốc","ớt","cúc"],"ốc có vần ôc. ớt có vần ơt. cúc có vần uc."],n:"Vần có c, t ở cuối thì đọc ngắn, dừng lại ngay.",l:"lẫn c với t ở cuối. Đôi <b>mắt</b> viết t, <b>mặc</b> áo viết c."},
11:{g:[["vịt","🦆","v","it","i, tờ","","nặng"],["hộp","📦","h","ôp","ô, pờ","","nặng"]],u:["Tiếng nào có vần <b>ăp</b>?",["cặp","đạp","tập"],"cặp có vần ăp. đạp có vần ap. tập có vần âp."],n:"Vần có p ở cuối thì hai môi mím lại: hộp, cặp, lớp.",l:"lẫn <b>ut</b> với <b>ưt</b>. Cái bút viết u, mứt Tết viết ư."},
12:{g:[["chanh","🍋","ch","anh","a, nhờ","chanh",""],["trăng","🌙","tr","ăng","á, ngờ","trăng",""]],u:["Tiếng nào có vần <b>êch</b>?",["ếch","sách","lịch"],"ếch có vần êch. sách có vần ach. lịch có vần ich."],n:"<b>nh, ch, ng</b> đứng ở cuối vần vẫn đọc liền một hơi.",l:"lẫn <b>an</b> với <b>ang</b>. Cái bàn viết n, cây bàng viết ng."},
13:{g:[["trứng","🥚","tr","ưng","ư, ngờ","trưng","sắc"],["diều","🪁","d","iêu","iê, u","diêu","huyền"]],u:["Tiếng nào có vần <b>iên</b>?",["biển","miệng","viết"],"biển có vần iên. miệng có vần iêng. viết có vần iêt."],n:"Không có âm đầu thì viết <b>yê</b>: yên, yêu. Có âm đầu thì viết <b>iê</b>: biển, diều.",l:"lẫn <b>iên</b> với <b>iêng</b>. Biển viết n, miệng viết ng."},
14:{g:[["chuối","🍌","ch","uôi","uô, i","chuôi","sắc"],["chuông","🔔","ch","uông","uô, ngờ","chuông",""]],u:["Tiếng nào có vần <b>uôt</b>?",["chuột","thuốc","cuộn"],"chuột có vần uôt. thuốc có vần uôc. cuộn có vần uôn."],n:"<b>uô</b> và <b>ươ</b> đọc liền một hơi, rồi mới thêm âm cuối.",l:"lẫn <b>uôc</b> với <b>uôt</b>. Viên thuốc viết c, con chuột viết t."},
15:{g:[["bướm","🦋","b","ươm","ươ, mờ","bươm","sắc"],["hoa","🌸","h","oa","o, a","hoa",""]],u:["Tiếng nào có vần <b>ương</b>?",["đường","vườn","nước"],"đường có vần ương. vườn có vần ươn. nước có vần ươc."],n:"Vần <b>oa, oe</b>: miệng tròn trước, rồi mở ra.",l:"lẫn <b>ươn</b> với <b>ương</b>. Khu vườn viết n, con đường viết ng."},
16:{g:[["xuân","🌱","x","uân","u, ân","xuân",""],["khuyên","🐦","kh","uyên","u, yên","khuyên",""]],u:["Tiếng nào có vần <b>oan</b>?",["ngoan","ngoài","xuân"],"ngoan có vần oan. ngoài có vần oai. xuân có vần uân."],n:"Vần dài thì đọc chậm từng phần, rồi đọc liền lại.",l:"lẫn <b>uy</b> với <b>ui</b>. Tàu thuỷ viết uy, cái túi viết ui."}
};
for(let w=1;w<=16;w++)B("w"+w,()=>{const o=HK1[w],S=B1.slice((w-1)*5,w*5).filter(x=>x[2]&&!/chính tả/.test(x[1])).flatMap(x=>x[2]);
 return {h:w<7?"👀 Âm mới tuần này":"👀 Vần mới tuần này",y:P("Con chạm vào từng ô để nghe, rồi đọc to theo nhé!")+theAm(S.map(the1)),hv:"✍️ Đánh vần từng bước",v:o.g.map(x=>gh(...x)).join(""),
  sau:[["📖 Bài đọc: "+TV1_DOC[w][0],P("Con đọc to từng câu. Chỗ nào khó, chạm vào câu để nghe.")+baiDoc(w)+timBai(w,S)]],u:thu(...o.u),n:o.n,l:o.l}});
/* học kì 2: v = vần tuần này [vần, từ mẫu, hình], q = câu hỏi làm mẫu và các bước, u = số thứ tự câu hỏi (trong muc-l1.js) để con thử, n = nhớ, l = dễ sai */
const HK2L={
19:{v:[["oa","bông hoa","🌸"],["oe","khoẻ mạnh","💪"],["oay","xoay tròn","🌀"]],q:["Ở lớp, em có thêm ai?",["Câu hỏi có chữ <b>ở lớp</b>. Con tìm chữ ấy trong bài.","Đây rồi: “Ở lớp, em có thêm nhiều bạn mới.”","Trả lời: Em có thêm <b>nhiều bạn mới</b>."]],u:1,n:"Viết <b>k, gh, ngh</b> trước i, e, ê. Trước chữ khác thì viết <b>c, g, ng</b>.",l:"quên viết hoa chữ đầu câu, quên dấu chấm ở cuối câu."},
20:{v:[["uy","tàu thuỷ","🚢"],["uê","hoa huệ","💐"],["uơ","voi huơ vòi","🐘"]],q:["Ai tặng bó hoa?",["Hỏi <b>ai</b> là hỏi tên một bạn.","Con tìm chữ <b>bó hoa</b>. Đây rồi: “Hươu tặng một bó hoa.”","Trả lời: <b>Hươu</b> tặng bó hoa."]],u:1,n:"Tìm chữ của câu hỏi ở trong bài. Câu trả lời ở ngay gần đó.",l:"lẫn <b>uy</b> với <b>ui</b>. Tàu thuỷ viết uy, cái túi viết ui."},
21:{v:[["oan","bé ngoan","😊"],["oat","hoạt hình","📺"],["oanh","khoanh tay","🙇"]],q:["Em nắm tay em bé thế nào?",["Con tìm chữ <b>nắm</b> trong bài.","Đây rồi: “Em nhẹ nhàng nắm bàn tay em bé.”","Trả lời: Em nắm <b>nhẹ nhàng</b>."]],u:3,n:"Hỏi <b>thế nào</b> thì tìm chữ tả người ấy, việc ấy ra sao.",l:"lẫn <b>oan</b> với <b>oanh</b>. Bé ngoan viết n, khoanh tay viết nh."},
22:{v:[["uân","mùa xuân","🌱"],["uyên","kể chuyện","📖"],["uyêt","trăng khuyết","🌙"]],q:["Sau nhà có gì?",["Đọc kĩ câu hỏi: hỏi <b>sau nhà</b>, không phải trước nhà.","Đây rồi: “Trước nhà có cây na, sau nhà có giàn mướp.”","Trả lời: Sau nhà có <b>giàn mướp</b>."]],u:0,n:"Cuối câu kể có dấu chấm. Cuối câu hỏi có dấu chấm hỏi.",l:"đọc lướt câu hỏi rồi trả lời nhầm. Con đọc câu hỏi hai lần nhé."},
23:{v:[["ương","con đường","🛣️"],["ươn","khu vườn","🏡"],["ươi","tươi cười","😄"]],q:["Chim hót ở đâu?",["Hỏi <b>ở đâu</b> là hỏi chỗ.","Con tìm chữ <b>chim hót</b>. Đây rồi: “Chim hót líu lo trên cành.”","Trả lời: Chim hót <b>trên cành</b>."]],u:0,n:"Hỏi <b>ai</b> thì tìm người. Hỏi <b>ở đâu</b> thì tìm chỗ.",l:"lẫn <b>ươn</b> với <b>ương</b>. Khu vườn viết n, con đường viết ng."},
24:{v:[["ung","cái thùng","🪣"],["ưng","quả trứng","🥚"],["ông","cái trống","🥁"]],q:["Bác trống ở đâu?",["Hỏi <b>ở đâu</b> là hỏi chỗ.","Con đọc câu đầu: “Ở góc sân trường có bác trống.”","Trả lời: Bác trống ở <b>góc sân trường</b>."]],u:3,n:"Đọc đến dấu phẩy thì nghỉ một chút. Đọc đến dấu chấm thì nghỉ lâu hơn.",l:"quên dấu ở cuối câu. Viết xong, con nhìn lại cuối câu."},
25:{v:[["anh","bánh ngọt","🍰"],["ach","quyển sách","📖"],["ich","tờ lịch","📅"]],q:["Vì sao cần rửa tay sạch?",["Hỏi <b>vì sao</b> là hỏi lí do.","Con đọc câu cuối: “Tay sạch giúp em không bị ốm.”","Trả lời: Rửa tay sạch để <b>không bị ốm</b>."]],u:1,n:"Viết <b>k, gh, ngh</b> trước i, e, ê: kẽ tay, cái ghế, nghe lời.",l:"viết <b>nghỉ</b> mà thiếu chữ h. Trước chữ i phải viết ngh."},
26:{v:[["ong","quả bóng","⚽"],["oong","cái xoong","🍲"],["eng","leng keng","🔔"]],q:["Nếu bị lạc, em làm gì?",["Con tìm chữ <b>bị lạc</b> trong bài.","Đây rồi: “Nếu bị lạc, em đứng yên một chỗ và nhờ cô chú bảo vệ giúp.”","Trả lời: Em <b>đứng yên một chỗ</b> và nhờ cô chú bảo vệ."]],u:4,n:"Câu hỏi có dấu chấm hỏi ở cuối. Câu kể có dấu chấm ở cuối.",l:"viết <b>oong</b> thiếu một chữ o. Quả bóng một chữ o, cái xoong hai chữ o."},
28:{v:[["uôn","cuộn len","🧶"],["uông","cái chuông","🔔"],["uôi","quả chuối","🍌"]],q:["Rễ hút gì để nuôi cây?",["Con tìm chữ <b>hút</b> trong bài.","Đây rồi: “Rễ hút nước để nuôi cây.”","Trả lời: Rễ hút <b>nước</b>."]],u:0,n:"Tìm đúng câu trong bài rồi mới trả lời, không đoán.",l:"lẫn <b>uôn</b> với <b>uông</b>. Cuộn len viết n, cái chuông viết ng."},
29:{v:[["ươc","cái thước","📏"],["ươt","lướt ván","🏄"],["ươp","giàn mướp","🌿"]],q:["Vì sao mẹ rất vui?",["Hỏi <b>vì sao</b> là hỏi lí do.","Con tìm lời của mẹ: “Con nói thật, mẹ rất vui.”","Trả lời: Mẹ vui vì <b>Bi nói thật</b>."]],u:0,n:"Câu hỏi thì cuối câu có dấu chấm hỏi. Khi đọc, con lên giọng ở cuối câu.",l:"lẫn <b>ươc</b> với <b>ươt</b>. Cái thước viết c, lướt ván viết t."},
30:{v:[["ât","mật ong","🍯"],["âc","bậc thang","🪜"],["âp","tập thể dục","🤸"]],q:["Hải âu sống ở đâu?",["Hỏi <b>ở đâu</b> là hỏi chỗ.","Con đọc câu đầu: “Hải âu là loài chim sống ở biển.”","Trả lời: Hải âu sống <b>ở biển</b>."]],u:1,n:"Đọc kĩ câu đầu tiên. Câu ấy thường cho con biết bài nói về ai, về cái gì.",l:"lẫn <b>âc</b> với <b>ât</b>. Bậc thang viết c, mật ong viết t."},
31:{v:[["iêu","cánh diều","🪁"],["ưu","con cừu","🐑"],["êu","cái lều","⛺"]],q:["Voi phun nước bằng gì?",["Con tìm chữ <b>Voi</b> trong bài.","Đây rồi: “Voi dùng vòi phun nước như mưa.”","Trả lời: Voi phun nước bằng <b>cái vòi</b>."]],u:1,n:"Viết <b>k, gh, ngh</b> trước i, e, ê. Trước chữ khác thì viết <b>c, g, ng</b>.",l:"lẫn <b>iêu</b> với <b>ưu</b>. Cánh diều viết iêu, con cừu viết ưu."},
32:{v:[["ay","bàn tay","✋"],["ây","đám mây","☁️"],["ai","cái tai","👂"]],q:["Khi nào ông mặt trời lại về?",["Hỏi <b>khi nào</b> là hỏi lúc.","Con tìm lời của mẹ: “Sáng mai, ông lại về chào con.”","Trả lời: <b>Sáng mai</b> ông lại về."]],u:2,n:"Hỏi <b>khi nào</b> thì tìm chữ chỉ lúc: sáng mai, tối nay, giờ ra chơi.",l:"lẫn <b>ai</b> với <b>ay</b>. Cái tai viết i, bàn tay viết y."},
33:{v:[["ơi","bơi lội","🏊"],["ôi","cái chổi","🧹"],["ui","ngọn núi","⛰️"]],q:["Chúng em ép gì vào vở?",["Con tìm chữ <b>ép</b> trong bài.","Đây rồi: “Chúng em nhặt cánh phượng ép vào vở.”","Trả lời: Chúng em ép <b>cánh phượng</b>."]],u:2,n:"Câu vui mừng có dấu chấm than ở cuối: Sắp được nghỉ hè rồi!",l:"lẫn <b>ôi</b> với <b>ơi</b>. Cái chổi viết ôi, bơi lội viết ơi."},
34:{v:[["iên","bãi biển","🏖️"],["iêng","cái miệng","👄"],["iêm","thanh kiếm","🗡️"]],q:["Em muốn làm bác sĩ để làm gì?",["Con tìm chữ <b>bác sĩ</b> trong bài.","Đây rồi: “Còn em, em muốn làm bác sĩ để chữa bệnh cho mọi người.”","Trả lời: Để <b>chữa bệnh</b> cho mọi người."]],u:1,n:"Đọc câu hỏi, tìm trong bài, rồi mới chọn câu trả lời.",l:"lẫn <b>iên</b> với <b>iêng</b>. Bãi biển viết n, cái miệng viết ng."}
};
Object.keys(HK2L).forEach(w=>B("w"+w,()=>{const o=HK2L[w],D=V.TV.HK2[w],d=TV1_DOC[w],q=D.d.q[o.u],x=d[1].toLowerCase(),tu=D.tu.filter(t=>x.includes(t[0])).slice(0,3),c=q[3]||V.TV.cauBai({t:d[0],x:d[1]},q);
 return {h:"📖 Bài đọc: "+d[0],y:P("Con đọc to từng câu. Chỗ nào khó, chạm vào câu để nghe.")+baiDoc(w)+(tu.length?`<div class="l1-ngh">${tu.map(t=>`<div><b>${cap(t[0])}</b>: ${t[1]}</div>`).join("")}</div>`:""),
  them:[["🔤 Vần tuần này",P("Con chạm vào từng ô để nghe, rồi đọc to theo nhé!")+theAm(o.v.map(t=>[t[0],t[0],t[1],t[2]]))]],
  hv:"✍️ Tìm câu trả lời từng bước",v:vd(o.q[0],o.q[1]),u:thu(q[0],[q[1],...q[2]],c?"Trong bài có câu: "+c:"Con đọc lại bài để thấy nhé."),n:o.n,l:o.l}}));
/* ----- tuần ôn tập (9, 18, 27, 35): không có mức, làm bài trộn như cũ ----- */
const dongAm=(a,b)=>{let h="";for(let w=a;w<=b;w++){const S=B1.slice((w-1)*5,w*5).filter(x=>x[2]&&!/chính tả/.test(x[1])).flatMap(x=>x[2]).map(the1);h+=`<button type="button" data-act="doc" data-doc="${S.map(x=>x[1]).join(", ")}"><small>Tuần ${w}</small> ${S.map(x=>x[0].replace(/^\p{Lu}\p{L}*\u00a0/u,"").replace(/<\/?em>/g,"")).join(", ")}</button>`}return `<div class="l1-bd">${h}</div>`};
const VIEC=P("Làm bài đọc, con nhớ ba việc:")+`<div class="l1-ngh">${["Đọc cả bài một lượt.","Đọc câu hỏi, xem hỏi gì.","Tìm lại trong bài rồi mới trả lời."].map((x,i)=>`<div><b>${i+1}.</b> ${x}</div>`).join("")}</div>`;
const onTap=(id,f)=>B(id,()=>{const o=f(),d=o.d||TV1_DOC[id];return Object.assign({h:"🔁 Con ôn lại",sau:[["📖 Bài đọc: "+d[0],P("Con đọc to từng câu. Chỗ nào khó, chạm vào câu để nghe.")+baiDoc(d)]]},o)});
onTap("on1",()=>({y:P("Con đã học nhiều âm và vần lắm rồi! Chạm vào từng dòng để nghe lại.")+dongAm(1,8),hv:"✍️ Đánh vần từng bước",v:gh("chổi","🧹","ch","ôi","ô, i","chôi","hỏi"),
 u:thu("Chữ nào viết đúng? 🐃",["nghé","ngé","gé"],"Trước chữ e phải viết ngh: con nghé."),n:"Đọc vần trước, thêm âm đầu, rồi thêm dấu.",l:"đọc vội nên nhầm. Đọc chậm mà đúng là giỏi nhất."}));
onTap("on2",()=>({y:P("Học kì 1 con đã học gần hết các vần rồi! Chạm vào từng dòng để nghe lại.")+dongAm(9,16),hv:"✍️ Đánh vần từng bước",v:gh("thuyền","🚣","th","uyên","u, yên","thuyên","huyền"),
 u:thu("Tiếng nào có vần <b>uông</b>?",["chuông","cuộn","chuối"],"chuông có vần uông. cuộn có vần uôn. chuối có vần uôi."),n:"Vần dài thì đánh vần chậm từng phần, rồi đọc trơn.",l:"lẫn âm cuối n với ng, c với t. Con nghe kĩ rồi mới chọn."}));
onTap("on3",()=>({d:["Chú cún lạc đường","Tan học, Nam thấy một chú cún đứng ở cổng trường. Cún kêu ư ử, trông rất buồn. Nam cho cún uống nước. Bác bảo vệ hỏi: “Cún của ai thế?” Bạn Hoa chạy tới, ôm lấy cún. Hoa cảm ơn Nam rối rít."],y:VIEC,
 v:vd("Điền <b>ng</b> hay <b>ngh</b>: … ỉ ngơi?",["Nhìn chữ đứng ngay sau: chữ i.","Trước i, e, ê phải viết <b>ngh</b>.","Viết đúng là <b>nghỉ ngơi</b>."]),
 u:thu("Câu nào là câu hỏi?",["Cún của ai thế?","Nam cho cún uống nước.","Hoa ôm lấy cún."],"Câu hỏi có dấu chấm hỏi ở cuối."),n:"Đọc bài, đọc câu hỏi, rồi tìm lại trong bài.",l:"nhớ mang máng rồi chọn luôn. Con quay lại bài xem cho chắc."}));
onTap("on4",()=>({d:["Sắp nghỉ hè","Ngày mai em được nghỉ hè. Cô giáo tặng mỗi bạn một quyển truyện. Cô dặn: “Các con nhớ đọc sách mỗi ngày nhé!” Em chào cô, chào các bạn. Hè này, em sẽ về quê thăm ông bà. Em sẽ đọc truyện cho ông bà nghe."],y:P("Con sắp học xong lớp 1 rồi!")+VIEC,
 v:vd("Hè này, em sẽ đi đâu?",["Con tìm chữ <b>hè này</b> trong bài đọc ở dưới.","Đây rồi: “Hè này, em sẽ về quê thăm ông bà.”","Trả lời: Em sẽ <b>về quê thăm ông bà</b>."]),
 u:thu("Cô giáo tặng mỗi bạn cái gì?",["Một quyển truyện","Một cái bút","Một gói kẹo"],"Trong bài có câu: Cô giáo tặng mỗi bạn một quyển truyện."),n:"Đọc bài, đọc câu hỏi, rồi tìm lại trong bài.",l:"bỏ sót dấu câu. Cuối câu kể có dấu chấm, cuối câu hỏi có dấu chấm hỏi."}));
})(window.LOP1_GIANG);
