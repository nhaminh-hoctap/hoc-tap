/* ===== TOÁN NÂNG CAO LỚP 1 (Hưng) — 26/12/2026 =====
   10 chuyên đề theo vòng, cùng cách học với tnc-l2.js (bài giảng ở giang-tnc1.js, dạng câu h1_…).
   Phạm vi Toán 1 Kết nối tri thức: số đến 100, cộng trừ không nhớ, hình phẳng, khối, xăng-ti-mét, giờ đúng, ngày trong tuần. Câu ngắn vì bé mới biết đọc; trang có nút 🔊 đọc to.
   Chỉ NỐI THÊM chuyên đề / dạng vào cuối, không đổi mã đã có (tiến độ lưu theo mã chuyên đề). */
(function(){
const {def,G,THU}=window.TNC_GEN,{sv,T:TX}=window.TNC_FIG;
const TEN=["Nam","Lan","Minh","Hoa","An","Mai","Bình","Hà","Tùng","Linh","Khoa","Ngọc"];
const hai=r=>r.shuffle(TEN).slice(0,2),ba=r=>r.shuffle(TEN).slice(0,3);
/* đồ vật: [hình, tên có loại từ] */
const DO=[["🍎","quả táo"],["🍬","cái kẹo"],["🎈","quả bóng"],["🌸","bông hoa"],["📕","quyển vở"],["✏️","cái bút"],["🍓","quả dâu"],["🍃","chiếc lá"],["🚗","ô tô đồ chơi"],["⭐","ngôi sao giấy"]];
const loai=d=>/^(quả|cái|bông|quyển|chiếc|ngôi)/.test(d[1])?d[1].split(" ")[0]:"chiếc";
const svg=(w,h,s,m)=>({k:"svg",s:sv(`0 0 ${w} ${h}`,s,m||w)});
const em=(x,y,e,z)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${z||26}">${e}</text>`;
const nc=(x,y)=>x%10+y%10<=10;   /* lớp 1 chưa học cộng có nhớ: hàng đơn vị cộng lại không quá 10 */
const again=(id,r,lv)=>G[id].f(r,lv);

/* ---------- 1. Số có hai chữ số ---------- */
def("h1_ctao","N","Chục và đơn vị","",(r,lv)=>{
 const a=r.int(1,9),b=r.int(1,9),n=a*10+b;
 if(lv==1)return r.ch(.5)?{vi:`Số nào gồm ${a} chục và ${b} đơn vị?`,ans:n,sol:[`${a} chục là ${a*10}.`,`${a*10} và ${b} là ${n}.`]}:{vi:`Số ${n} gồm mấy chục?`,ans:a,u:"chục",sol:[`Số ${n} có chữ số ${a} ở hàng chục.`,`Vậy có ${a} chục.`]};
 if(lv==2){const s=r.ch(.5);return{vi:`Số ${s?"liền sau":"liền trước"} của số gồm ${a} chục và ${b} đơn vị là số nào?`,ans:s?n+1:n-1,sol:[`${a} chục và ${b} đơn vị là ${n}.`,`Số ${s?"liền sau":"liền trước"} của ${n} là ${s?n+1:n-1}.`],steps:[["Số đó là ",n,""],[s?"Số liền sau là ":"Số liền trước là ",s?n+1:n-1,""]]}}
 const c=r.int(1,8),k=r.int(1,9-c),hon=r.ch(.5),x=hon?c*10+c+k:(c+k)*10+c;return{vi:`Một số có hai chữ số. Chữ số hàng ${hon?"chục":"đơn vị"} là ${c}. Chữ số hàng ${hon?"đơn vị":"chục"} hơn chữ số kia ${k}. Đó là số nào?`,ans:x,sol:[`Chữ số còn lại: ${c} + ${k} = ${c+k}.`,`Hàng chục là ${hon?c:c+k}, hàng đơn vị là ${hon?c+k:c}. Số đó là ${x}.`],steps:[["Chữ số còn lại: ",c+k,""],["Số đó là ",x,""]]}},
 "Chữ số đứng trước là chục. Chữ số đứng sau là đơn vị.");
def("h1_lapso","N","Ghép thẻ thành số","",(r,lv)=>{
 if(lv==1){const [a,b]=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,2),L=r.ch(.5),x=Math.max(a,b)*10+Math.min(a,b),y=Math.min(a,b)*10+Math.max(a,b);return{vi:`Có hai thẻ số ${a} và ${b}. Ghép hai thẻ lại. Số ${L?"lớn":"bé"} hơn là số nào?`,ans:L?x:y,sol:[`Ghép được hai số: ${y} và ${x}.`,`Số ${L?"lớn":"bé"} hơn là ${L?x:y}.`]}}
 const dem=lv==3&&r.ch(.5),co0=lv==3&&(!dem||r.ch(.5)),d=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,co0?2:3);if(co0)d.push(0);const D=r.shuffle(d),s=d.slice().sort((a,b)=>a-b);
 if(lv<3){const L=r.ch(.5),x=L?s[2]*10+s[1]:s[0]*10+s[1];return{vi:`Có ba thẻ số ${D.join(", ")}. Lấy hai thẻ ghép thành một số. Số ${L?"lớn":"bé"} nhất là số nào?`,ans:x,sol:[`Chữ số đứng trước chọn ${L?"số lớn":"số bé"} nhất: ${L?s[2]:s[0]}.`,`Chữ số đứng sau chọn trong hai thẻ còn lại: ${s[1]}. Được ${x}.`],steps:[["Chữ số đứng trước: ",L?s[2]:s[0],""],["Số cần tìm: ",x,""]]}}
 if(!dem)return{vi:`Có ba thẻ số ${D.join(", ")}. Lấy hai thẻ ghép thành số có hai chữ số. Số bé nhất là số nào?`,ans:s[1]*10,sol:["Số 0 không được đứng trước.",`Chữ số đứng trước là ${s[1]}. Chữ số đứng sau là 0.`,`Số bé nhất là ${s[1]*10}.`]};
 const L=[];s.forEach(x=>s.forEach(y=>{if(x&&x!==y)L.push(x*10+y)}));return{vi:`Có ba thẻ số ${D.join(", ")}. Lấy hai thẻ ghép thành số có hai chữ số. Ghép được tất cả mấy số?`,ans:L.length,u:"số",sol:[co0?"Số 0 không được đứng trước.":"Thẻ nào cũng đứng trước được.",`Các số là: ${L.join(", ")}.`,`Có tất cả ${L.length} số.`]}},
 "Muốn số lớn thì thẻ lớn đứng trước. Số 0 không đứng trước.");
def("h1_lien","N","Số liền trước, liền sau, số ở giữa","",(r,lv)=>{
 if(lv==1){const n=r.int(11,98),s=r.ch(.5);return{vi:`Số ${s?"liền sau":"liền trước"} của ${n} là số nào?`,ans:s?n+1:n-1,sol:[s?`Đếm thêm 1: ${n}, ${n+1}.`:`Đếm lùi 1: ${n}, ${n-1}.`]}}
 if(lv==2){const n=r.int(12,97);return{vi:`Số nào ở giữa số ${n-1} và số ${n+1}?`,ans:n,sol:[`Đếm: ${n-1}, ${n}, ${n+1}.`,`Ở giữa là ${n}.`]}}
 const n=r.int(12,97),s=r.ch(.5);return{vi:`Số liền ${s?"sau":"trước"} của số bí mật là ${s?n+1:n-1}. Hỏi số liền ${s?"trước":"sau"} của số bí mật là số nào?`,ans:s?n-1:n+1,sol:[`Số bí mật là ${n}.`,`Số liền ${s?"trước":"sau"} của ${n} là ${s?n-1:n+1}.`],steps:[["Số bí mật là ",n,""],[`Số liền ${s?"trước":"sau"} là `,s?n-1:n+1,""]]}},
 "Liền sau là đếm thêm 1. Liền trước là đếm lùi 1.");
def("h1_dem","N","Có bao nhiêu số?","",(r,lv)=>{
 const a=lv==1?r.int(1,20):r.int(11,70),k=lv==1?r.int(3,6):lv==2?r.int(4,8):r.int(9,15),b=a+k,day=Array.from({length:k+1},(_,i)=>a+i);
 if(lv==2)return{vi:`Có bao nhiêu số lớn hơn ${a} và bé hơn ${b}?`,ans:k-1,u:"số",sol:[`Không lấy số ${a} và số ${b}.`,`Các số là: ${day.slice(1,-1).join(", ")}.`,`Có ${k-1} số.`]};
 return{vi:`Từ số ${a} đến số ${b} có bao nhiêu số?`,ans:k+1,u:"số",sol:[`Viết ra: ${day.join(", ")}.`,`Đếm được ${k+1} số.`]}},
 "Viết hết các số ra nháp rồi đếm. Đừng quên số đầu.");
def("h1_tongcs","N","Tổng hai chữ số","",(r,lv)=>{
 if(lv==1){const a=r.int(1,8),b=r.int(1,9-a);return{vi:`Số ${a*10+b} có hai chữ số. Cộng hai chữ số đó lại được mấy?`,ans:a+b,sol:[`Hai chữ số là ${a} và ${b}.`,`${a} + ${b} = ${a+b}.`]}}
 if(lv==2){const a=r.int(1,8),b=r.int(1,9-a);return{vi:`Một số có hai chữ số. Chữ số hàng chục là ${a}. Cộng hai chữ số được ${a+b}. Đó là số nào?`,ans:a*10+b,sol:[`Chữ số hàng đơn vị: ${a+b} − ${a} = ${b}.`,`Số đó là ${a*10+b}.`],steps:[["Chữ số hàng đơn vị: ",b,""],["Số đó là ",a*10+b,""]]}}
 const s=r.int(2,9),L=Array.from({length:s},(_,i)=>(i+1)*10+s-i-1),k=r.int(0,2);
 if(k==0)return{vi:`Có bao nhiêu số có hai chữ số mà cộng hai chữ số lại được ${s}?`,ans:s,u:"số",sol:[`Các số là: ${L.join(", ")}.`,`Có ${s} số.`]};
 return{vi:`Tìm số ${k==1?"lớn":"bé"} nhất có hai chữ số mà cộng hai chữ số lại được ${s}.`,ans:k==1?s*10:10+s-1,sol:[k==1?`Hàng chục lớn nhất là ${s}. Hàng đơn vị là 0.`:`Hàng chục bé nhất là 1. Hàng đơn vị là ${s} − 1 = ${s-1}.`,`Số đó là ${k==1?s*10:10+s-1}.`]}},
 "Tách số thành hai chữ số rồi mới tính.");

/* ---------- 2. Tính nhẩm khéo ---------- */
def("h1_gop10","C","Gộp cho đủ 10","",(r,lv)=>{
 if(lv==1){const a=r.int(1,9),c=r.int(1,9),L=[a,10-a,c],M=r.ch(.5)?L:[a,c,10-a];return{vi:`Tính: ${M.join(" + ")}`,ans:10+c,sol:[`${a} và ${10-a} là đôi bạn đủ 10.`,`10 + ${c} = ${10+c}.`]}}
 if(lv==2){if(r.ch(.5)){const a=r.int(1,4),c=r.int(1,8),d=r.int(1,9-c);return{vi:`Tính nhanh: ${r.shuffle([a,10-a,c,d]).join(" + ")}`,ans:10+c+d,sol:[`${a} và ${10-a} là đôi bạn đủ 10.`,`Hai số còn lại: ${c} + ${d} = ${c+d}.`,`10 + ${c+d} = ${10+c+d}.`],steps:[[`${a} + ${10-a} = `,10,""],[`${c} + ${d} = `,c+d,""],["Tất cả: ",10+c+d,""]]}}
 let a=r.int(1,4),b=r.int(1,4);if(a==b)b=a%4+1;const M=r.shuffle([a,10-a,b,10-b]);return{vi:`Tính nhanh: ${M.join(" + ")}`,ans:20,dis:[18,19,21,30],sol:[`Đôi bạn thứ nhất: ${a} + ${10-a} = 10.`,`Đôi bạn thứ hai: ${b} + ${10-b} = 10.`,"10 + 10 = 20."],steps:[[`${a} + ${10-a} = `,10,""],[`${b} + ${10-b} = `,10,""],["Tất cả: ",20,""]]}}
 const a=r.int(1,4),b=r.int(1,4),c=r.int(1,9);const M=r.shuffle([a,10-a,b,10-b,c]);return{vi:`Tính nhanh: ${M.join(" + ")}`,ans:20+c,sol:[`Ghép đôi đủ 10: ${a} + ${10-a} và ${b} + ${10-b}.`,`Còn lẻ số ${c}. 10 + 10 + ${c} = ${20+c}.`],steps:[["Hai đôi bạn được ",20,""],["Cộng số còn lẻ được ",20+c,""]]}},
 "Tìm hai số đi với nhau đủ 10 rồi cộng trước.");
def("h1_tron","C","Cộng trừ số tròn chục","",(r,lv)=>{
 if(lv==1){const a=r.int(1,8),b=r.int(1,9-a);return r.ch(.5)?{vi:`Tính: ${a*10} + ${b*10}`,ans:(a+b)*10,sol:[`${a} chục cộng ${b} chục là ${a+b} chục.`,`Kết quả: ${(a+b)*10}.`]}:{vi:`Tính: ${(a+b)*10} − ${b*10}`,ans:a*10,sol:[`${a+b} chục bớt ${b} chục còn ${a} chục.`,`Kết quả: ${a*10}.`]}}
 if(lv==2){const a=r.int(1,6),b=r.int(1,9),c=r.int(1,8-a);return{vi:`Tính nhanh: ${a*10+b} + ${c*10} + ${10-b}`,ans:(a+c+1)*10,sol:[`${a*10+b} + ${10-b} = ${(a+1)*10} (${b} và ${10-b} đủ 10).`,`${(a+1)*10} + ${c*10} = ${(a+c+1)*10}.`],steps:[[`${a*10+b} + ${10-b} = `,(a+1)*10,""],["Cộng số tròn chục được ",(a+c+1)*10,""]]}}
 const n=r.int(5,9),x=r.int(1,n-3),y=r.int(1,n-x-1),b=r.int(1,9);return{vi:`Tính nhanh: ${n*10+b} − ${b} − ${x*10} − ${y*10}`,ans:(n-x-y)*10,sol:[`${n*10+b} − ${b} = ${n*10}.`,`${n} chục bớt ${x} chục, bớt ${y} chục còn ${n-x-y} chục.`,`Kết quả: ${(n-x-y)*10}.`],steps:[[`${n*10+b} − ${b} = `,n*10,""],["Còn lại: ",(n-x-y)*10,""]]}},
 "Số tròn chục thì tính bằng chục: 3 chục cộng 4 chục là 7 chục.");
def("h1_day","C","Dãy tính dài","",(r,lv)=>{
 if(lv==1){const a=r.int(3,9),b=r.int(1,a-1),c=r.int(1,10-a+b);return{vi:`Tính: ${a} − ${b} + ${c}`,ans:a-b+c,sol:[`${a} − ${b} = ${a-b}.`,`${a-b} + ${c} = ${a-b+c}.`]}}
 if(lv==2){const a=r.int(11,69),b=r.int(2,9);return r.ch(.5)?{vi:`Tính nhanh: ${a} + ${b} − ${b}`,ans:a,sol:[`Thêm ${b} rồi lại bớt ${b} thì như cũ.`,`Kết quả là ${a}.`]}:{vi:`Tính nhanh: ${a} − ${Math.min(b,a%10||1)} + ${Math.min(b,a%10||1)}`,ans:a,sol:[`Bớt đi rồi thêm lại đúng số đó thì như cũ.`,`Kết quả là ${a}.`]}}
 const P=r.pick([[1,2,3,4],[1,2,3,7,8,9],[2,3,4,5,6,7,8],[3,4,5,6,7],[4,5,6],[1,3,5,7,9],[2,4,6,8],[1,2,3,4,5,6,7,8,9],[1,2,5,8,9],[1,4,5,6,9]]),n=P.length,t=P[0]+P[n-1],s=P.reduce((x,y)=>x+y,0),L=r.ch(.5)?P:r.shuffle(P),D=Array.from({length:Math.floor(n/2)},()=>t);
 const C=D.map((_,i)=>`${P[i]} + ${P[n-1-i]} = ${t}`);if(n%2)D.push(P[(n-1)/2]);return{vi:`Tính nhanh: ${L.join(" + ")}`,ans:s,sol:[`Ghép số bé nhất với số lớn nhất: ${C.join("; ")}.`,`${D.join(" + ")} = ${s}.`]}},
 "Tính từ trái sang phải. Thêm rồi lại bớt đúng số đó thì như cũ.");
def("h1_khongnho","C","Cộng trừ số có hai chữ số","",(r,lv)=>{
 const a=r.int(1,6),b=r.int(1,7),c=r.int(1,9-a-1),d=r.int(1,9-b),x=a*10+b,y=c*10+d;
 if(lv==1)return r.ch(.5)?{vi:`Tính: ${x} + ${d}`,ans:x+d,sol:[`${b} + ${d} = ${b+d}, giữ ${a} chục.`,`Kết quả: ${x+d}.`]}:{vi:`Tính: ${x+d} − ${d}`,ans:x,sol:[`${b+d} − ${d} = ${b}, giữ ${a} chục.`,`Kết quả: ${x}.`]};
 if(lv==2)return r.ch(.5)?{vi:`Tính: ${x} + ${y}`,ans:x+y,sol:[`Đơn vị: ${b} + ${d} = ${b+d}. Chục: ${a} + ${c} = ${a+c}.`,`Kết quả: ${x+y}.`]}:{vi:`Tính: ${x+y} − ${y}`,ans:x,sol:[`Đơn vị: ${b+d} − ${d} = ${b}. Chục: ${a+c} − ${c} = ${a}.`,`Kết quả: ${x}.`]};
 return{vi:`Lấy số gồm ${a} chục ${b} đơn vị cộng với số gồm ${c} chục ${d} đơn vị. Được bao nhiêu?`,ans:x+y,sol:[`Hai số là ${x} và ${y}.`,`${x} + ${y} = ${x+y}.`],steps:[["Số thứ nhất: ",x,""],["Số thứ hai: ",y,""],["Cộng lại: ",x+y,""]]}},
 "Đơn vị tính với đơn vị, chục tính với chục.");

/* ---------- 3. Ô trống bí mật ---------- */
def("h1_ot","C","Tìm số trong ô trống","",(r,lv)=>{
 if(lv==1){const a=r.int(1,9),b=r.int(1,10-a),k=r.int(0,2);return k==0?{vi:`□ + ${a} = ${a+b}. Số trong ô trống là mấy?`,ans:b,sol:[`Lấy ${a+b} − ${a} = ${b}.`,`Thử lại: ${b} + ${a} = ${a+b}.`]}:k==1?{vi:`${a+b} − □ = ${a}. Số trong ô trống là mấy?`,ans:b,sol:[`Lấy ${a+b} − ${a} = ${b}.`,`Thử lại: ${a+b} − ${b} = ${a}.`]}:{vi:`□ − ${a} = ${b}. Số trong ô trống là mấy?`,ans:a+b,sol:[`Lấy ${b} + ${a} = ${a+b}.`,`Thử lại: ${a+b} − ${a} = ${b}.`]}}
 if(lv==2){const a=r.int(1,5),b=r.int(1,4),c=r.int(1,3),x=r.int(1,5);const s=x+b;return s-c>=0?{vi:`□ + ${b} − ${c} = ${s-c}. Số trong ô trống là mấy?`,ans:x,sol:[`Trước khi bớt ${c} là ${s-c} + ${c} = ${s}.`,`Trước khi thêm ${b} là ${s} − ${b} = ${x}.`],steps:[[`Trước khi bớt ${c} là `,s,""],["Số trong ô trống là ",x,""]]}:again("h1_ot",r,lv)}
 const a=r.int(2,9),b=r.int(1,10-a),c=r.int(1,a+b-1);return{vi:`${a} + ${b} = □ + ${c}. Số trong ô trống là mấy?`,ans:a+b-c,sol:[`Bên trái: ${a} + ${b} = ${a+b}.`,`Ô trống: ${a+b} − ${c} = ${a+b-c}.`],steps:[["Bên trái được ",a+b,""],["Ô trống là ",a+b-c,""]]}},
 "Đi ngược lại: thêm thì bớt, bớt thì thêm. Riêng 9 − □ = 5 thì lấy 9 − 5.");
def("h1_dau","C","Điền dấu >, <, =","",(r,lv)=>{
 let L,R,l,q;if(lv==1){const a=r.int(1,8),b=r.int(1,9-a),c=r.int(Math.max(1,a+b-1),Math.min(10,a+b+1));L=`${a} + ${b}`;l=a+b;R=`${c}`;q=c}
 else if(lv==2){const a=r.int(1,5),b=r.int(1,5),c=r.int(1,5),t=Math.max(1,Math.min(10-c,a+b-c+r.int(-1,1)));L=`${a} + ${b}`;l=a+b;R=`${c} + ${t}`;q=c+t}
 else{const a=r.int(2,7)*10+r.int(4,6),x=r.int(1,4),y=r.int(1,4);const g=r.ch(.5);L=g?`${a} − ${x}`:`${a} + ${x-1}`;l=g?a-x:a+x-1;R=g?`${a} − ${y}`:`${a} + ${y-1}`;q=g?a-y:a+y-1}
 const d=l>q?">":l<q?"<":"=";return{vi:`${L} … ${R}. Chọn dấu đúng để điền vào chỗ chấm.`,ans:d,dis:[">","<","="].filter(x=>x!==d),nonum:true,sol:[`Bên trái: ${L} = ${l}.${/[+−]/.test(R)?` Bên phải: ${R} = ${q}.`:""}`,`${l} ${d} ${q}.`]}},
 "Tính hai bên trước rồi mới so sánh. Miệng dấu mở về phía số lớn.");
def("h1_hinh","C","Mỗi hình là một số","",(r,lv)=>{
 const [x,y]=r.shuffle(["🍎","🍌","🍓","🍇","🍊"]).slice(0,2),a=r.int(1,5),b=r.int(1,5);
 if(lv==1)return{vi:`Hai ${x} giống nhau thì là cùng một số. ${x} là số mấy?`,eqs:[`${x} + ${x} = ${2*a}`],ans:a,sol:[`Hai số giống nhau cộng lại được ${2*a}.`,`${a} + ${a} = ${2*a} nên mỗi hình là ${a}.`]};
 if(lv==2)return{vi:`Hình giống nhau là số giống nhau. ${y} là số mấy?`,eqs:[`${x} + ${x} = ${2*a}`,`${x} + ${y} = ${a+b}`],ans:b,sol:[`Từ dòng một: ${x} là ${a}, vì ${a} + ${a} = ${2*a}.`,`Dòng hai: ${a+b} − ${a} = ${b}. Vậy ${y} là ${b}.`],steps:[[`${x} là `,a,""],[`${y} là `,b,""]]};
 return{vi:`Hình giống nhau là số giống nhau. Dòng cuối được bao nhiêu?`,eqs:[`${x} + ${x} = ${2*a}`,`${x} + ${y} = ${a+b}`,`${y} + ${y} = ?`],ans:2*b,sol:[`${x} là ${a}.`,`${y} là ${a+b} − ${a} = ${b}.`,`${b} + ${b} = ${2*b}.`],steps:[[`${x} là `,a,""],[`${y} là `,b,""],["Dòng cuối: ",2*b,""]]}},
 "Tìm dòng chỉ có một loại hình để tính trước.");
def("h1_nghi","C","Bạn nghĩ ra số nào?","",(r,lv)=>{
 const t=r.pick(TEN);if(lv==1){const x=r.int(1,8),a=r.int(1,9-x);return{vi:`${t} nghĩ một số. Lấy số đó cộng ${a} thì được ${x+a}. ${t} nghĩ số mấy?`,ans:x,sol:[`Đi ngược lại: ${x+a} − ${a} = ${x}.`]}}
 if(lv==2){const x=r.int(3,9),a=r.int(1,x-1),b=r.int(1,Math.min(6,10-x+a));return{vi:`${t} nghĩ một số. Bớt ${a} rồi thêm ${b} thì được ${x-a+b}. ${t} nghĩ số mấy?`,ans:x,sol:[`Trước khi thêm ${b}: ${x-a+b} − ${b} = ${x-a}.`,`Trước khi bớt ${a}: ${x-a} + ${a} = ${x}.`],steps:[[`Trước khi thêm ${b} là `,x-a,""],[`Số ${t} nghĩ là `,x,""]]}}
 const x=r.int(2,7),a=r.int(1,4)*10,b=r.int(1,8-x+1);return{vi:`${t} nghĩ một số. Thêm ${b}, rồi thêm ${a} thì được ${x+a+b}. ${t} nghĩ số mấy?`,ans:x,sol:[`Trước khi thêm ${a}: ${x+a+b} − ${a} = ${x+b}.`,`Trước khi thêm ${b}: ${x+b} − ${b} = ${x}.`],steps:[[`Trước khi thêm ${a} là `,x+b,""],[`Số ${t} nghĩ là `,x,""]]}},
 "Đi ngược từ kết quả về đầu.");

/* ---------- 4. Dãy số, dãy hình ---------- */
def("h1_daydeu","P","Dãy số đếm thêm, đếm lùi","",(r,lv)=>{
 const k=lv==1?r.pick([1,2,10]):lv==2?r.pick([2,5,3]):r.pick([3,4,5]),lui=lv>1&&r.ch(.5);let a=k==10?r.int(1,4)*10+(lv==1?r.int(0,5):0):r.int(1,lv==1?9:12);const L=Array.from({length:5},(_,i)=>a+i*k);if(lui)L.reverse();
 const h=lv==3?r.int(1,3):4,s=L.map((x,i)=>i==h?"?":x);return{vi:"Số nào ở chỗ dấu hỏi?",seq:s,ans:L[h],sol:[`Mỗi lần ${lui?"bớt":"thêm"} ${k}.`,`${L[h-1]} ${lui?"−":"+"} ${k} = ${L[h]}.`]}},
 "Xem từ số trước sang số sau thêm mấy hay bớt mấy.");
def("h1_lap","P","Dãy hình lặp lại","",(r,lv)=>{
 const C=r.shuffle(["🔴","🔵","🟡","🟢","⭐","🌙"]),pt=lv==1?[C.slice(0,2),C.slice(0,3)][r.int(0,1)]:lv==2?[[C[0],C[0],C[1]],[C[0],C[1],C[1]],[C[0],C[1],C[2]]][r.int(0,2)]:[[C[0],C[1],C[1]],[C[0],C[1],C[2]],[C[0],C[0],C[1],C[1]]][r.int(0,2)];
 const n=pt.length,m=lv==1?n*2+r.int(0,1):lv==2?n*2+r.int(0,2):n*2;const at=i=>pt[i%n];
 if(lv<3)return{vi:"Hình tiếp theo là hình nào?",seq:Array.from({length:m},(_,i)=>at(i)).concat(["?"]),ans:at(m),dis:r.shuffle(C.filter(x=>x!==at(m)&&pt.includes(x)).concat(C.filter(x=>x!==at(m)&&!pt.includes(x)).slice(0,2))),nonum:true,sol:[`Nhóm lặp lại là ${pt.join("")}.`,`Hình tiếp theo là ${at(m)}.`]};
 const k=r.int(n*2+1,n*2+6);return{vi:`Dãy hình cứ lặp lại như thế. Hình thứ ${k} là hình nào?`,seq:Array.from({length:m},(_,i)=>at(i)).concat(["…"]),ans:at(k-1),dis:C.filter(x=>x!==at(k-1)).slice(0,3),nonum:true,sol:[`Nhóm lặp lại là ${pt.join("")}, có ${n} hình.`,`Vẽ tiếp cho đến hình thứ ${k}: ${at(k-1)}.`]}},
 "Khoanh một nhóm hình lặp lại rồi vẽ tiếp.");
def("h1_daytang","P","Dãy số nhảy dài dần","",(r,lv)=>{
 if(lv==1){const a=r.int(1,4),b=r.int(1,4),L=[a,b,a,b,a];return a==b?again("h1_daytang",r,lv):{vi:"Số nào ở chỗ dấu hỏi?",seq:L.concat(["?"]),ans:b,sol:[`Hai số ${a} và ${b} thay nhau.`,`Sau ${a} là ${b}.`]}}
 if(lv==2){const a=r.int(0,9);const L=[a,a+1,a+3,a+6];return{vi:"Mỗi bước nhảy dài thêm 1. Số nào ở chỗ dấu hỏi?",seq:L.concat(["?"]),ans:a+10,sol:["Các bước nhảy: thêm 1, thêm 2, thêm 3. Bước sau thêm 4.",`${a+6} + 4 = ${a+10}.`]}}
 const a=r.int(1,6),b=r.int(1,5),L=[a,b];while(L.length<4)L.push(L[L.length-1]+L[L.length-2]);if(!nc(a,b)||!nc(b,a+b)||!nc(a+b,a+2*b))return again("h1_daytang",r,lv);return{vi:"Hai số đứng cạnh nhau cộng lại thì được số tiếp theo. Số nào ở chỗ dấu hỏi?",seq:L.concat(["?"]),ans:L[2]+L[3],sol:[`${a} + ${b} = ${a+b}; ${b} + ${a+b} = ${a+2*b}.`,`${L[2]} + ${L[3]} = ${L[2]+L[3]}.`]}},
 "Ghi bước nhảy dưới mỗi khoảng rồi nhìn xem nó thay đổi thế nào.");
def("h1_thap","P","Tháp số","",(r,lv)=>{
 const o=(x,y,v)=>`<rect x="${x}" y="${y}" width="64" height="44" rx="8" class="ln${v==="?"?" fb":" fa"}"/>`+TX(x+32,y+23,v,v==="?"?"lg ac":"lg");
 if(lv<3){const a=r.int(1,5),b=r.int(1,4),t=lv==2;return{vi:"Hai ô dưới cộng lại thì được ô trên. Số nào ở ô dấu hỏi?",figd:svg(150,110,o(43,6,t?a+b:"?")+o(8,54,t?"?":a)+o(78,54,b),190),ans:t?a:a+b,sol:t?[`Ô trên là ${a+b}, một ô dưới là ${b}.`,`${a+b} − ${b} = ${a}.`]:[`${a} + ${b} = ${a+b}.`]}}
 const a=r.int(1,5),b=r.int(1,4),c=r.int(1,5);if(!nc(a+b,b+c))return again("h1_thap",r,lv);return{vi:"Hai ô dưới cộng lại thì được ô trên. Số ở ô trên cùng là mấy?",figd:svg(220,160,o(78,6,"?")+o(43,54,"")+o(113,54,"")+o(8,102,a)+o(78,102,b)+o(148,102,c),260),ans:a+2*b+c,sol:[`Hàng giữa: ${a} + ${b} = ${a+b}; ${b} + ${c} = ${b+c}.`,`Ô trên cùng: ${a+b} + ${b+c} = ${a+2*b+c}.`],steps:[["Ô giữa bên trái: ",a+b,""],["Ô giữa bên phải: ",b+c,""],["Ô trên cùng: ",a+2*b+c,""]]}},
 "Tính từ dưới lên. Biết ô trên thì lấy ô trên trừ ô dưới.");

/* ---------- 5. Toán có lời văn ---------- */
def("h1_gop","W","Thêm vào, gộp lại","",(r,lv)=>{
 const [A,B]=hai(r),d=r.pick(DO);if(lv==1){const a=r.int(2,7),b=r.int(1,10-a);return{vi:`${A} có ${a} ${d[1]}. Mẹ cho thêm ${b} ${loai(d)}. ${A} có tất cả mấy ${loai(d)}?`,ans:a+b,u:loai(d),sol:[`Thêm thì làm phép cộng.`,`${a} + ${b} = ${a+b} (${loai(d)}).`]}}
 if(lv==2){const a=r.int(1,5)*10+r.int(1,5),b=r.int(1,3)*10+r.int(1,4);return{vi:`${A} có ${a} ${d[1]}. ${B} có ${b} ${loai(d)}. Hai bạn có tất cả bao nhiêu ${loai(d)}?`,ans:a+b,u:loai(d),sol:["Gộp lại thì làm phép cộng.",`${a} + ${b} = ${a+b} (${loai(d)}).`]}}
 const x=r.int(1,4),y=r.int(1,3),a=r.int(1,4)*10+x,b=r.int(1,3)*10+y,c=r.int(2,9-x-y),t=a+b+c;return{vi:`Có ${a} ${d[1]} trong hộp đỏ, ${b} ${loai(d)} trong hộp xanh. Hộp vàng có ${c} ${loai(d)}. Cả ba hộp có bao nhiêu ${loai(d)}?`,ans:t,u:loai(d),sol:[`${a} + ${b} = ${a+b}.`,`${a+b} + ${c} = ${t} (${loai(d)}).`],steps:[["Hộp đỏ và hộp xanh: ",a+b,""],["Cả ba hộp: ",t,""]]}},
 "Thêm vào, gộp lại, tất cả: làm phép cộng.");
def("h1_bot","W","Bớt đi, còn lại","",(r,lv)=>{
 const [A,B]=hai(r),d=r.pick(DO);if(lv==1){const a=r.int(4,10),b=r.int(1,a-1);return{vi:`${A} có ${a} ${d[1]}. ${A} cho bạn ${b} ${loai(d)}. ${A} còn mấy ${loai(d)}?`,ans:a-b,u:loai(d),sol:["Cho đi thì làm phép trừ.",`${a} − ${b} = ${a-b} (${loai(d)}).`]}}
 if(lv==2){const x=r.int(2,7),b=r.int(2,10-x);return{vi:`${A} có một số ${d[1]}. Sau khi cho bạn ${b} ${loai(d)} thì còn ${x} ${loai(d)}. Lúc đầu ${A} có mấy ${loai(d)}?`,ans:x+b,u:loai(d),sol:["Lúc đầu gồm phần đã cho và phần còn lại.",`${b} + ${x} = ${x+b} (${loai(d)}).`]}}
 const a=r.int(2,8)*10+r.int(5,9),b=r.int(1,3),c=r.int(1,a%10-b);return{vi:`${A} có ${a} ${d[1]}. Buổi sáng cho ${B} ${b} ${loai(d)}, buổi chiều cho thêm ${c} ${loai(d)}. ${A} còn bao nhiêu ${loai(d)}?`,ans:a-b-c,u:loai(d),sol:[`Buổi sáng còn: ${a} − ${b} = ${a-b}.`,`Buổi chiều còn: ${a-b} − ${c} = ${a-b-c} (${loai(d)}).`],steps:[["Buổi sáng còn ",a-b,""],["Buổi chiều còn ",a-b-c,""]]}},
 "Cho đi, ăn mất, bay đi: làm phép trừ. Hỏi lúc đầu thì cộng lại.");
def("h1_hon","W","Nhiều hơn, ít hơn mấy","",(r,lv)=>{
 const [A,B]=hai(r),d=r.pick(DO),l=loai(d);if(lv==1){const a=r.int(4,10),b=r.int(1,a-1),h=r.ch(.5);return{vi:`${A} có ${h?a:b} ${d[1]}. ${B} có ${h?b:a} ${l}. ${A} ${h?"nhiều":"ít"} hơn ${B} mấy ${l}?`,ans:a-b,u:l,sol:["Lấy số nhiều trừ số ít.",`${a} − ${b} = ${a-b} (${l}).`]}}
 const a=r.int(3,9),k=r.int(1,Math.min(a-1,5)),h=r.ch(.5),b=h?a+k:a-k;if(!nc(a,k)&&h||lv==3&&!nc(a,b))return again("h1_hon",r,lv);
 if(lv==2)return{vi:`${A} có ${a} ${d[1]}. ${B} có ${h?"nhiều":"ít"} hơn ${A} ${k} ${l}. ${B} có mấy ${l}?`,ans:b,u:l,sol:[h?`Nhiều hơn thì cộng: ${a} + ${k} = ${b}.`:`Ít hơn thì trừ: ${a} − ${k} = ${b}.`]};
 return{vi:`${A} có ${a} ${d[1]}. ${B} có ${h?"nhiều":"ít"} hơn ${A} ${k} ${l}. Cả hai bạn có bao nhiêu ${l}?`,ans:a+b,u:l,sol:[`${B} có: ${a} ${h?"+":"−"} ${k} = ${b}.`,`Cả hai bạn: ${a} + ${b} = ${a+b} (${l}).`],steps:[[`${B} có `,b,""],["Cả hai bạn có ",a+b,""]]}},
 "Vẽ mỗi thứ một chấm tròn, bạn này một hàng, bạn kia một hàng rồi so.");
def("h1_thua","W","Đọc kĩ: số nào không cần?","",(r,lv)=>{
 const [A,B]=hai(r),d=r.pick(DO),l=loai(d),a=r.int(3,7),b=r.int(1,3),c=r.int(2,9);
 if(lv==1)return{vi:`${A} ${c<6?6:c} tuổi. ${A} có ${a} ${d[1]}, được cho thêm ${b} ${l}. ${A} có mấy ${l}?`,ans:a+b,u:l,sol:["Số tuổi không cần dùng.",`${a} + ${b} = ${a+b} (${l}).`]};
 if(lv==2)return{vi:`Trên cây có ${a+3} con chim. Dưới đất có ${c} con gà. ${b} con chim bay đi. Trên cây còn mấy con chim?`,ans:a+3-b,u:"con",sol:["Hỏi về chim nên không cần số gà.",`${a+3} − ${b} = ${a+3-b} con chim.`]};
 const x=r.int(2,5),y=r.int(1,x-1),z=r.int(1,4);return{vi:`Trên xe buýt số ${c} có ${a+3} người. Đến bến, ${x} người xuống và ${y} người lên. Trên xe còn mấy người?`,ans:a+3-x+y,u:"người",sol:["Số của xe buýt không cần dùng.",`${x} người xuống: ${a+3} − ${x} = ${a+3-x}.`,`${y} người lên: ${a+3-x} + ${y} = ${a+3-x+y} (người).`],steps:[["Sau khi có người xuống: ",a+3-x,""],["Sau khi có người lên: ",a+3-x+y,""]]}},
 "Đọc câu hỏi trước, rồi chỉ lấy những số cần dùng.");

/* ---------- 6. Xếp hàng ---------- */
const hangH=(n,k,t)=>svg(n*30+20,62,Array.from({length:n},(_,i)=>em(25+i*30,30,i==k?"🧒":"🙂",24)+(i==k?TX(25+i*30,50,t,"sm"):"")).join(""),Math.min(420,n*36+20));
def("h1_hang","L","Hàng có mấy bạn?","",(r,lv)=>{
 const t=r.pick(TEN),a=r.int(1,lv==1?4:6),b=r.int(1,lv==1?4:3);
 if(lv<3)return Object.assign({vi:`Các bạn xếp hàng. Trước ${t} có ${a} bạn. Sau ${t} có ${b} bạn. Cả hàng có mấy bạn?`,ans:a+b+1,u:"bạn",sol:[`Đừng quên đếm cả ${t}.`,`${a} + 1 + ${b} = ${a+b+1} (bạn).`]},lv==1?{figd:hangH(a+b+1,a,t)}:{});
 const p=r.int(2,6),q=r.int(2,5);return{vi:`${t} đứng trong hàng. Đếm từ đầu hàng, ${t} đứng thứ ${p}. Đếm từ cuối hàng, ${t} đứng thứ ${q}. Cả hàng có mấy bạn?`,ans:p+q-1,u:"bạn",sol:[`Trước ${t} có ${p-1} bạn. Sau ${t} có ${q-1} bạn.`,`${p-1} + 1 + ${q-1} = ${p+q-1} (bạn).`],steps:[[`Trước ${t} có `,p-1," bạn"],[`Sau ${t} có `,q-1," bạn"],["Cả hàng có ",p+q-1," bạn"]]}},
 "Vẽ mỗi bạn một chấm tròn. Nhớ đếm cả bạn đứng giữa.");
def("h1_thu","L","Đứng thứ mấy?","",(r,lv)=>{
 const [A,B]=hai(r);if(lv==1){const a=r.int(1,8);return r.ch(.5)?{vi:`Trước ${A} có ${a} bạn. ${A} đứng thứ mấy trong hàng?`,ans:a+1,sol:[`${a} bạn đứng trước, rồi đến ${A}.`,`${a} + 1 = ${a+1}. ${A} đứng thứ ${a+1}.`]}:{vi:`${A} đứng thứ ${a+1} trong hàng. Trước ${A} có mấy bạn?`,ans:a,u:"bạn",sol:[`Đếm đến ${A} là ${a+1}.`,`Trước ${A} có ${a+1} − 1 = ${a} bạn.`]}}
 if(lv==2){const p=r.int(1,4),k=r.int(1,5),q=p+k+1;return{vi:`${A} đứng thứ ${p==1?"nhất":p}. ${B} đứng thứ ${q}. Giữa hai bạn có mấy bạn?`,ans:k,u:"bạn",sol:[`Các bạn ở giữa đứng thứ ${Array.from({length:k},(_,i)=>p+1+i).join(", ")}.`,`Có ${k} bạn.`]}}
 const n=r.int(7,10),p=r.int(2,n-1);return{vi:`Hàng có ${n} bạn. Đếm từ đầu hàng, ${A} đứng thứ ${p}. Đếm từ cuối hàng, ${A} đứng thứ mấy?`,ans:n-p+1,sol:[`Sau ${A} có ${n} − ${p} = ${n-p} bạn.`,`Đếm từ cuối thì ${A} đứng thứ ${n-p} + 1 = ${n-p+1}.`],steps:[[`Sau ${A} có `,n-p," bạn"],["Đếm từ cuối, đứng thứ ",n-p+1,""]]}},
 "Vẽ hàng ra, đánh số 1, 2, 3 từ đầu hàng.");
def("h1_cay","L","Cây, khoảng cách, sợi dây","",(r,lv)=>{
 if(lv==1){const n=r.int(3,7);return{vi:`Có ${n} cây trồng thành một hàng. Giữa hai cây cạnh nhau đặt 1 cái ghế. Cần mấy cái ghế?`,figd:svg(n*46+10,60,Array.from({length:n},(_,i)=>em(25+i*46,40,"🌳",30)).join(""),Math.min(400,n*56)),ans:n-1,u:"cái",sol:[`${n} cây thì ở giữa có ${n-1} chỗ trống.`,`Cần ${n-1} cái ghế.`]}}
 if(lv==2){const k=r.int(1,5);return r.ch(.5)?{vi:`Cắt một sợi dây ${k} lần thì được mấy đoạn?`,ans:k+1,u:"đoạn",sol:["Cắt 1 lần được 2 đoạn. Mỗi lần cắt thêm 1 đoạn.",`Cắt ${k} lần được ${k+1} đoạn.`]}:{vi:`Muốn cắt một sợi dây thành ${k+1} đoạn thì cắt mấy lần?`,ans:k,u:"lần",sol:["Cắt 1 lần được 2 đoạn. Mỗi lần cắt thêm 1 đoạn.",`Được ${k+1} đoạn thì cắt ${k} lần.`]}}
 const n=r.int(3,5),t=r.pick([["bạn trai","bạn gái"],["cờ đỏ","cờ xanh"],["hoa hồng","hoa cúc"],["quả cam","quả táo"],["hạt đỏ","hạt vàng"]]);return{vi:`Có ${n} ${t[0]} xếp thành hàng. Cứ giữa hai ${t[0]} lại xếp một ${t[1]}. Hỏi cả ${t[0]} và ${t[1]} có bao nhiêu?`,ans:2*n-1,sol:[`Giữa ${n} ${t[0]} có ${n-1} chỗ, nên có ${n-1} ${t[1]}.`,`${n} + ${n-1} = ${2*n-1}.`],steps:[[`Số ${t[1]}: `,n-1,""],["Tất cả: ",2*n-1,""]]}},
 "Vẽ ra rồi đếm chỗ trống ở giữa: ít hơn số cây 1.");

/* ---------- 7. Tuổi, cho và nhận ---------- */
def("h1_tuoi","W","Mấy tuổi?","",(r,lv)=>{
 const [A,B]=hai(r),a=r.int(5,8),k=r.int(1,4);if(lv==1){const s=r.ch(.5),m=r.int(1,s?10-a:4);return{vi:`Năm nay ${A} ${a} tuổi. ${s?m+" năm nữa":m+" năm trước"} ${A} mấy tuổi?`,ans:s?a+m:a-m,u:"tuổi",sol:[s?`Mỗi năm thêm 1 tuổi: ${a} + ${m} = ${a+m}.`:`Mỗi năm trước bớt 1 tuổi: ${a} − ${m} = ${a-m}.`]}}
 if(lv==2){const m=r.int(1,5);return{vi:`${A} ${a} tuổi. ${B} hơn ${A} ${k} tuổi. ${m} năm nữa, ${B} hơn ${A} mấy tuổi?`,ans:k,u:"tuổi",sol:["Mỗi năm cả hai bạn cùng thêm 1 tuổi.",`Vì thế ${B} vẫn hơn ${A} ${k} tuổi.`]}}
 const m=r.int(1,Math.min(3,10-a));return{vi:`Năm nay ${A} ${a} tuổi, em Bống ${a-k} tuổi. Khi em Bống ${a-k+m} tuổi thì ${A} mấy tuổi?`,ans:a+m,u:"tuổi",sol:[`Em Bống thêm ${a-k+m} − ${a-k} = ${m} tuổi, tức là ${m} năm nữa.`,`${A}: ${a} + ${m} = ${a+m} (tuổi).`],steps:[["Em Bống thêm ",m," tuổi"],[`Khi đó ${A} `,a+m," tuổi"]]}},
 "Mỗi năm ai cũng thêm 1 tuổi. Hơn kém nhau mấy tuổi thì mãi như thế.");
def("h1_cho","W","Cho để hai bạn bằng nhau","",(r,lv)=>{
 const [A,B]=hai(r),d=r.pick(DO),l=loai(d),b=r.int(1,4),k=r.int(1,3);
 if(lv==1){const m=r.int(1,4);return{vi:`${A} có ${b+m} ${d[1]}. ${B} có ${b} ${l}. Mẹ cho ${B} thêm mấy ${l} thì hai bạn bằng nhau?`,ans:m,u:l,sol:[`${A} hơn ${B}: ${b+m} − ${b} = ${m} (${l}).`,`Mẹ cho ${B} thêm ${m} ${l} là bằng nhau.`]}}
 if(lv==2)return{vi:`${A} có ${b+2*k} ${d[1]}. ${B} có ${b} ${l}. ${A} cho ${B} mấy ${l} thì hai bạn bằng nhau?`,ans:k,dis:[2*k,k+1],u:l,sol:[`${A} hơn ${B} ${2*k} ${l}.`,`${A} cho đi một nửa phần hơn là ${k} ${l}.`,`Khi đó mỗi bạn có ${b+k} ${l}.`],steps:[[`${A} hơn ${B} `,2*k,""],[`${A} cho `,k,""]]};
 return{vi:`${A} và ${B} có số ${d[1]} bằng nhau. ${A} cho ${B} ${k} ${l}. Bây giờ ${B} nhiều hơn ${A} mấy ${l}?`,ans:2*k,dis:[k,k+1],u:l,sol:[`${A} bớt ${k} ${l}, ${B} thêm ${k} ${l}.`,`${B} nhiều hơn ${A}: ${k} + ${k} = ${2*k} (${l}).`]}},
 "Bạn này cho thì mất đi, bạn kia nhận thì thêm vào. Vẽ chấm tròn ra để thử.");
def("h1_chia","W","Chia đều bằng cách phát từng cái","",(r,lv)=>{
 const d=r.pick(DO.slice(0,3)),l=loai(d);if(lv==1){const k=r.int(1,5);return{vi:`Chia ${2*k} ${d[1]} cho 2 bạn bằng nhau. Mỗi bạn được mấy ${l}?`,ans:k,u:l,figd:svg(2*k*30+10,44,Array.from({length:2*k},(_,i)=>em(20+i*30,32,d[0],24)).join(""),Math.min(400,2*k*34)),sol:[`${k} + ${k} = ${2*k}.`,`Mỗi bạn được ${k} ${l}.`]}}
 if(lv==2){const k=r.int(1,3);return{vi:`Có 3 bạn, mỗi bạn được ${k} ${d[1]}. Cả ba bạn được mấy ${l}?`,ans:3*k,u:l,sol:[`${k} + ${k} = ${2*k}.`,`${2*k} + ${k} = ${3*k} (${l}).`]}}
 const c=r.int(2,3),k=c==2?r.int(2,5):r.int(1,2),x=r.int(1,c-1),n=c*k+x;return{vi:`Chia ${n} ${d[1]} cho ${c} bạn bằng nhau, mỗi bạn được nhiều nhất. Còn thừa mấy ${l}?`,ans:x,dis:[x+1,k,0],u:l,sol:[`Mỗi bạn được ${k} ${l}: ${Array(c).fill(k).join(" + ")} = ${c*k}.`,`${n} − ${c*k} = ${x}. Còn thừa ${x} ${l}.`],steps:[["Mỗi bạn được ",k,""],["Còn thừa ",x,""]]}},
 "Phát mỗi bạn một cái, hết lượt lại phát tiếp.");

/* ---------- 8. Giờ và ngày ---------- */
const dongho=(h,m)=>{let s=`<circle cx="80" cy="80" r="72" class="ln"/>`;for(let k=1;k<=12;k++){const a=k*Math.PI/6;s+=TX((80+Math.sin(a)*58).toFixed(1),(80-Math.cos(a)*58).toFixed(1),k)}const p=(g,l,w,c)=>{const a=g*Math.PI/180;return `<path d="M80 80L${(80+Math.sin(a)*l).toFixed(1)} ${(80-Math.cos(a)*l).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`};return svg(160,160,s+p(h%12*30+m/2,30,7,"#1c2147")+p(m*6,46,4,"#e8590c")+`<circle cx="80" cy="80" r="5" fill="#1c2147"/>`,190)};
def("h1_gio","W","Đồng hồ chỉ mấy giờ","",(r,lv)=>{
 const h=r.int(1,12);if(lv==1)return{vi:"Đồng hồ chỉ mấy giờ?",figd:dongho(h,0),ans:h,u:"giờ",sol:["Kim dài chỉ số 12 là giờ đúng.",`Kim ngắn chỉ số ${h}. Đồng hồ chỉ ${h} giờ.`]};
 const k=r.int(1,3),a=r.int(1,9);if(lv==2)return{vi:`Con nhìn đồng hồ. ${k} giờ nữa là mấy giờ?`,figd:dongho(a,0),ans:a+k,u:"giờ",sol:[`Bây giờ là ${a} giờ.`,`Đếm tiếp ${k} giờ: ${Array.from({length:k},(_,j)=>a+1+j+" giờ").join(", ")}.`],steps:[["Bây giờ là ",a," giờ"],[`${k} giờ nữa là `,a+k," giờ"]]};
 const s=r.int(6,9),e=s+r.int(1,3),v=r.pick(["Lớp em học bơi","Nhà em đi công viên","Bé ngủ","Bố làm vườn"]);return{vi:`Con nhìn đồng hồ. ${v} từ lúc đó đến ${e} giờ. Việc đó kéo dài mấy giờ?`,figd:dongho(s,0),ans:e-s,u:"giờ",sol:[`Bắt đầu lúc ${s} giờ.`,`Đếm tiếp đến ${e} giờ: ${Array.from({length:e-s},(_,j)=>s+1+j+" giờ").join(", ")}.`,`Kéo dài ${e-s} giờ.`],steps:[["Bắt đầu lúc ",s," giờ"],["Kéo dài ",e-s," giờ"]]}},
 "Kim ngắn chỉ giờ. Kim dài chỉ số 12 là giờ đúng.");
def("h1_thungay","W","Hôm nay là thứ mấy?","",(r,lv)=>{
 const i=r.int(0,6),at=k=>THU[(k%7+7)%7],q=(v,k,sol)=>({vi:v,ans:at(k),dis:[at(k+1),at(k-1),at(k+2)],nonum:true,sol});
 if(lv==1){const s=r.ch(.5);return q(`Hôm nay là ${at(i)}. ${s?"Ngày mai":"Hôm qua"} là thứ mấy?`,s?i+1:i-1,[`${s?"Ngày mai là ngày sau":"Hôm qua là ngày trước"} ${at(i)}.`,`Đó là ${at(s?i+1:i-1)}.`])}
 if(lv==2){const k=r.int(2,4);return q(`Hôm nay là ${at(i)}. ${k} ngày nữa là thứ mấy?`,i+k,[`Đếm tiếp: ${Array.from({length:k},(_,j)=>at(i+1+j)).join(", ")}.`,`Đó là ${at(i+k)}.`])}
 const k=r.int(0,2);return k==0?q(`Hôm qua là ${at(i-1)}. Ngày mai là thứ mấy?`,i+1,[`Hôm nay là ${at(i)}.`,`Ngày mai là ${at(i+1)}.`]):k==1?q(`Ngày mai là ${at(i+1)}. Hôm qua là thứ mấy?`,i-1,[`Hôm nay là ${at(i)}.`,`Hôm qua là ${at(i-1)}.`]):q(`Hôm nay là ${at(i)}. 7 ngày nữa là thứ mấy?`,i,["Một tuần có 7 ngày.",`Sau đúng một tuần lại đến ${at(i)}.`])},
 "Đọc các ngày trong tuần theo thứ tự rồi đếm trên ngón tay.");
def("h1_ngay","W","Ngày trên tờ lịch","",(r,lv)=>{
 const a=r.int(1,20),i=r.int(0,6);if(lv==1){const k=r.int(1,3),s=r.ch(.5)||a<4;return{vi:`Hôm nay là ngày ${a}. ${s?k+" ngày nữa":k+" ngày trước"} là ngày mấy?`,ans:s?a+k:a-k,sol:[s?`Đếm tiếp: ${Array.from({length:k},(_,j)=>a+1+j).join(", ")}.`:`Đếm lùi: ${Array.from({length:k},(_,j)=>a-1-j).join(", ")}.`,`Đó là ngày ${s?a+k:a-k}.`]}}
 if(lv==2)return{vi:`${THU[i][0].toUpperCase()+THU[i].slice(1)} tuần này là ngày ${a}. ${THU[i][0].toUpperCase()+THU[i].slice(1)} tuần sau là ngày mấy?`,ans:a+7,sol:["Tuần sau là 7 ngày nữa.",`Đếm tiếp 7 ngày: ${Array.from({length:7},(_,j)=>a+1+j).join(", ")}.`]};
 const k=r.int(3,7),b=a+k-1;return{vi:`Nhà em đi biển từ ngày ${a} đến hết ngày ${b}. Nhà em đi mấy ngày?`,ans:k,u:"ngày",sol:[`Các ngày: ${Array.from({length:k},(_,j)=>a+j).join(", ")}.`,`Có ${k} ngày.`]}},
 "Viết các ngày ra rồi đếm. Một tuần có 7 ngày.");

/* ---------- 9. Hình, khối, đo dài ---------- */
def("h1_tamgiac","G","Đếm hình tam giác","",(r,lv)=>{
 const n=lv==1?2:lv==2?3:4,A=r.ch(.5);let s=`<path d="M160 15L20 190L300 190Z" class="ln fa"/>`;for(let i=1;i<n;i++)s+=`<path d="M160 15L${(20+i*280/n).toFixed(1)} 190" class="ln"/>`;
 for(let i=0;i<n;i++)s+=TX((160+((i+.5)*280/n-140)*.857).toFixed(1),165,i+1);const L=[];for(let k=1;k<=n;k++)L.push(`${k==1?"Hình 1 mảnh":"Hình ghép "+k+" mảnh"}: ${n-k+1}`);
 if(lv==1&&A){const m=r.int(3,6),c=r.int(2,4),S=r.shuffle([...Array(m).fill("t"),...Array(c).fill("v")]),W=52;return{vi:"Trong hình có mấy hình tam giác?",figd:svg(S.length*W+8,56,S.map((x,i)=>x==="t"?`<path d="M${i*W+27} 8L${i*W+48} 46L${i*W+6} 46Z" class="ln fa"/>`:`<rect x="${i*W+9}" y="9" width="36" height="36" class="ln fb"/>`).join(""),Math.min(440,S.length*W+8)),ans:m,u:"hình",sol:["Hình tam giác có 3 cạnh.",`Đếm được ${m} hình tam giác.`]}}
 const E=lv==1?0:lv==2?r.int(0,1):r.int(0,2)*2,hv=(w,h,p,so,ans,sol)=>({vi:"Trong hình có tất cả mấy hình tam giác?",figd:svg(w,h,`<path d="${p[0]}" class="ln fa"/><path d="${p[1]}" class="ln"/>`+so.map((x,i)=>TX(x[0],x[1],i+1)).join(""),w),ans,u:"hình",sol});
 if(E==1)return hv(320,204,["M160 15L20 190L300 190Z","M90 102.5L230 102.5L160 190Z"],[[160,75],[160,130],[90,165],[230,165]],5,["Hình nhỏ: 4.","Hình to ghép cả 4 mảnh: 1.","Tất cả: 4 + 1 = 5 (hình)."]);
 if(E==2)return hv(212,212,["M16 16H196V196H16Z","M16 16L196 196M196 16L16 196"],[[106,48],[164,106],[106,164],[48,106]],8,["Hình 1 mảnh: 4.","Hình ghép 2 mảnh cạnh nhau: 4.","Tất cả: 4 + 4 = 8 (hình)."]);
 if(E==4)return hv(320,204,["M160 15L20 190L300 190Z","M160 15V190M78 117.5H242"],[[136,92],[184,92],[108,155],[212,155]],6,["Phần trên có hình 1, hình 2 và hình ghép 1 với 2: 3 hình.","Hình 1 ghép 3, hình 2 ghép 4 và cả hình to: 3 hình.","Tất cả: 3 + 3 = 6 (hình)."]);
 return{vi:"Trong hình có tất cả mấy hình tam giác?",figd:svg(320,204,s,320),ans:n*(n+1)/2,dis:[n,n+1],u:"hình",sol:[L.join(". ")+".",`Tất cả: ${Array.from({length:n},(_,i)=>n-i).join(" + ")} = ${n*(n+1)/2} (hình).`]}},
 "Đánh số từng mảnh. Đếm hình một mảnh trước, rồi đến hình ghép.");
def("h1_vuong","G","Đếm hình vuông trong lưới","",(r,lv)=>{
 const [R,c]=r.pick(lv==2?[[2,2],[2,3],[3,2]]:[[2,4],[3,3],[3,4]]),k=40;let s="";for(let i=0;i<R;i++)for(let j=0;j<c;j++)s+=`<rect x="${6+j*k}" y="${6+i*k}" width="${k}" height="${k}" class="ln fa"/>`;const n1=R*c,n2=(R-1)*(c-1),n3=R==3?c-2:0;
 if(lv==1){const m=r.int(2,5),t=r.int(2,4),S=r.shuffle([...Array(m).fill("v"),...Array(t).fill("n")]);let x=6,h="";S.forEach(z=>{const w=z==="v"?34:58;h+=`<rect x="${x}" y="8" width="${w}" height="34" class="ln ${z==="v"?"fa":"fb"}"/>`;x+=w+12});return{vi:"Trong hình có mấy hình vuông?",figd:svg(x,50,h,Math.min(460,x)),ans:m,u:"hình",sol:["Hình vuông có 4 cạnh dài bằng nhau.",`Hình dài hơn là hình chữ nhật. Đếm được ${m} hình vuông.`]}}
 return{vi:"Trong hình có tất cả mấy hình vuông, kể cả hình vuông to?",figd:svg(c*k+12,R*k+12,s,c*56),ans:n1+n2+n3,dis:[n1,n1+1],u:"hình",sol:[`Hình vuông 1 ô: ${n1}.`,`Hình vuông 4 ô: ${n2}.${n3?` Hình vuông 9 ô: ${n3}.`:""}`,`Tất cả: ${[n1,n2].concat(n3?[n3]:[]).join(" + ")} = ${n1+n2+n3} (hình).`]}},
 "Đếm hình vuông 1 ô trước, rồi hình vuông ghép 4 ô.");
const khoi=H=>{const a=30,dx=13,dy=11,m=Math.max(...H),W=H.length*a+dx+12,Y=m*a+dy+10;let s="";H.forEach((h,i)=>{for(let j=0;j<h;j++){const x=6+i*a,y=Y-4-(j+1)*a;s+=`<path d="M${x+a} ${y}l${dx} ${-dy}v${a}l${-dx} ${dy}Z" fill="#c3cdf0" stroke="#1c2147" stroke-width="2"/>`;if(j==h-1)s+=`<path d="M${x} ${y}l${dx} ${-dy}h${a}l${-dx} ${dy}Z" fill="#fff" stroke="#1c2147" stroke-width="2"/>`;s+=`<rect x="${x}" y="${y}" width="${a}" height="${a}" fill="#fff"/><rect x="${x}" y="${y}" width="${a}" height="${a}" class="ln fa"/>`}});return svg(W,Y,s,W*1.5)};
def("h1_khoi","G","Đếm khối lập phương","",(r,lv)=>{
 const n=lv==1?3:4,H=Array.from({length:n},()=>r.int(1,lv==1?3:4)),t=H.reduce((a,b)=>a+b,0);
 if(lv<3)return{vi:"Các khối xếp thành từng cột. Có mấy khối lập phương?",figd:khoi(H),ans:t,u:"khối",sol:[`Đếm từng cột: ${H.join(", ")}.`,`${H.join(" + ")} = ${t} (khối).`]};
 const m=Math.max(...H),th=m*n-t;return th?{vi:`Xếp thêm mấy khối để cả ${n} cột cao bằng cột cao nhất?`,figd:khoi(H),ans:th,u:"khối",sol:[`Cột cao nhất có ${m} khối.`,`Các cột cần thêm: ${H.map(h=>m-h).join(", ")}.`,`${H.map(h=>m-h).join(" + ")} = ${th} (khối).`]}:again("h1_khoi",r,lv)},
 "Đếm từng cột rồi cộng lại.");
def("h1_cm","G","Đo dài bằng xăng-ti-mét","",(r,lv)=>{
 const a=r.int(2,7),b=r.int(1,9-a),o=(L)=>{let s="",x=14;const k=26;s+=`<rect x="6" y="40" width="${L*k+16}" height="34" rx="4" class="ln fb"/>`;for(let i=0;i<=L;i++)s+=`<path d="M${x+i*k} 40v10" class="ln"/>`+TX(x+i*k,62,i,"sm");return[s,k,x,L*k+30]};
 if(lv==1){const [s,k,x,w]=o(10),st=0;return{vi:"Bút chì dài mấy xăng-ti-mét?",figd:svg(w,80,s+`<path d="M${x} 24H${x+a*k}" stroke="#e8590c" stroke-width="10"/>`,360),ans:a,u:"cm",sol:["Đầu bút chì ở vạch 0.",`Đầu kia ở vạch ${a}. Bút chì dài ${a} cm.`]}}
 if(lv==2){const [s,k,x,w]=o(10);return{vi:"Bút chì này không đặt ở vạch 0. Bút chì dài mấy xăng-ti-mét?",figd:svg(w,80,s+`<path d="M${x+b*k} 24H${x+(a+b)*k}" stroke="#e8590c" stroke-width="10"/>`,360),ans:a,dis:[a+b,b],u:"cm",sol:[`Bút chì từ vạch ${b} đến vạch ${a+b}.`,`${a+b} − ${b} = ${a} (cm).`]}}
 const p=r.int(11,14),q=r.int(1,5),h=r.ch(.5);return{vi:`Băng giấy đỏ dài ${p} cm. Băng giấy xanh ${h?"dài":"ngắn"} hơn băng giấy đỏ ${h?q:Math.min(q,p-10)} cm. Băng giấy xanh dài bao nhiêu xăng-ti-mét?`,ans:h?p+q:p-Math.min(q,p-10),u:"cm",sol:[h?`Dài hơn thì cộng: ${p} + ${q} = ${p+q} (cm).`:`Ngắn hơn thì trừ: ${p} − ${Math.min(q,p-10)} = ${p-Math.min(q,p-10)} (cm).`]}},
 "Đặt một đầu ở vạch 0. Không ở vạch 0 thì lấy số cuối trừ số đầu.");

/* ---------- 10. Suy luận ---------- */
def("h1_cao","L","Ai cao nhất, ai thấp nhất","",(r,lv)=>{
 const [a,b,c]=ba(r),W=r.pick([["cao hơn","cao","thấp"],["nặng hơn","nặng","nhẹ"],["chạy nhanh hơn","chạy nhanh","chạy chậm"]]);
 if(lv==1){const k=r.ch(.5);return{vi:`${a} ${W[0]} ${b}. ${b} ${W[0]} ${c}. Ai ${W[k?1:2]} nhất?`,ans:k?a:c,dis:[k?c:a,b],nonum:true,sol:[`Xếp hàng: ${a}, ${b}, ${c}.`,`${k?a:c} ${W[k?1:2]} nhất.`]}}
 if(lv==2){const k=r.int(0,2),L=[a,b,c],q=[`Ai ${W[1]} nhất?`,`Ai ${W[1]} thứ hai?`,`Ai ${W[2]} nhất?`][k];return{vi:`${b} ${W[0]} ${c}. ${a} ${W[0]} ${b}. ${q}`,ans:L[k],dis:L.filter(x=>x!==L[k]),nonum:true,sol:[`Từ câu hai rồi câu một: ${a}, ${b}, ${c}.`,`Đáp án là ${L[k]}.`]}}
 const d=r.pick(TEN.filter(x=>![a,b,c].includes(x))),L=[a,b,c,d],k=r.int(0,3),q=[`Ai ${W[1]} nhất?`,`Ai ${W[1]} thứ hai?`,`Ai ${W[1]} thứ ba?`,`Ai ${W[2]} nhất?`][k];
 return{vi:`${b} ${W[0]} ${c}. ${c} ${W[0]} ${d}. ${a} ${W[0]} ${b}. ${q}`,ans:L[k],dis:L.filter(x=>x!==L[k]),nonum:true,sol:[`Xếp thành hàng: ${L.join(", ")}.`,`Đáp án là ${L[k]}.`]}},
 "Viết tên các bạn thành một hàng, bạn hơn đứng trước.");
def("h1_loai","L","Đồ của ai?","",(r,lv)=>{
 const [a,b,c]=ba(r),M=r.shuffle([["🔴","đỏ"],["🔵","xanh"],["🟡","vàng"]]).map(x=>x[1]);
 let i;if(lv==1)return{vi:`${a} và ${b} có hai quả bóng: một quả ${M[0]}, một quả ${M[1]}. Bóng của ${a} không phải màu ${M[1]}. Bóng của ${[a,b][i=r.int(0,1)]} màu gì?`,ans:M[i],dis:[M[1-i],M[2]],nonum:true,sol:[`Bóng của ${a} màu ${M[0]}.`,`Vậy bóng của ${b} màu ${M[1]}.`]};
 if(lv==2){const k=r.int(0,1);return{vi:`${a}, ${b}, ${c} có ba quả bóng đỏ, xanh, vàng, mỗi bạn một quả. ${a} có bóng ${M[0]}. ${b} không có bóng ${M[2]}. Bóng của ${k?b:c} màu gì?`,ans:k?M[1]:M[2],dis:M.filter(x=>x!==(k?M[1]:M[2])),nonum:true,sol:[`Màu ${M[0]} của ${a} rồi. ${b} không có màu ${M[2]} nên có màu ${M[1]}.`,`${c} có màu ${M[2]}.`]}}
 const k=r.int(0,2),O=[[a,M[0]],[b,M[1]],[c,M[2]]];return{vi:`${a}, ${b}, ${c} có ba quả bóng đỏ, xanh, vàng, mỗi bạn một quả. ${a} không có bóng ${M[1]} và không có bóng ${M[2]}. ${b} không có bóng ${M[2]}. Bóng của ${O[k][0]} màu gì?`,ans:O[k][1],dis:M.filter(x=>x!==O[k][1]),nonum:true,sol:[`${a} chỉ còn màu ${M[0]}.`,`${b} không có màu ${M[2]}, màu ${M[0]} đã của ${a}, nên ${b} có màu ${M[1]}.`,`${c} có màu ${M[2]}.`]}},
 "Gạch bỏ màu không đúng, màu còn lại là đáp án.");
def("h1_chan","L","Đếm chân, đếm tai","",(r,lv)=>{
 const H=r.pick([["gà","🐔"],["vịt","🦆"],["chim","🐦"]]),B=r.pick([["mèo","🐱"],["chó","🐶"],["thỏ","🐰"],["bò","🐮"]]),ve=(n,e)=>svg(n*56+10,50,Array.from({length:n},(_,i)=>em(32+i*56,38,e,34)).join(""),n*70);
 if(lv==1){const m=r.ch(.5),g=r.int(2,m?3:5),k=m?4:2,X=m?B:H;return{vi:`${g} con ${X[0]} có mấy cái chân?`,figd:ve(g,X[1]),ans:k*g,u:"chân",sol:[`Mỗi con ${X[0]} có ${k} chân.`,g>1?`${Array(g).fill(k).join(" + ")} = ${k*g} (chân).`:`Có ${k} chân.`]}}
 const [g,c]=r.pick([[1,1],[2,1],[3,1],[1,2],[5,1]]);
 if(lv==2)return{vi:`Có ${g} con ${H[0]} và ${c} con ${B[0]}. Tất cả có mấy cái chân?`,ans:2*g+4*c,u:"chân",sol:[`Chân ${H[0]}: ${2*g}. Chân ${B[0]}: ${4*c}.`,`${2*g} + ${4*c} = ${2*g+4*c} (chân).`],steps:[[`Chân ${H[0]}: `,2*g,""],[`Chân ${B[0]}: `,4*c,""],["Tất cả: ",2*g+4*c,""]]};
 const t=2*g+4*c;return{vi:`Trong sân có mấy con ${H[0]} và ${c} con ${B[0]}. Đếm được tất cả ${t} cái chân. Có mấy con ${H[0]}?`,ans:g,u:"con",sol:[`${c} con ${B[0]} có ${4*c} chân.`,`Chân ${H[0]}: ${t} − ${4*c} = ${2*g}.`,`Mỗi con ${H[0]} 2 chân nên có ${g} con ${H[0]}.`],steps:[[`Chân ${B[0]}: `,4*c,""],[`Chân ${H[0]}: `,2*g,""],[`Số con ${H[0]}: `,g,""]]}},
 "Gà, vịt, chim có 2 chân. Chó, mèo, thỏ, bò có 4 chân. Tính từng loại rồi gộp.");
def("h1_cach","L","Có mấy cách chọn?","",(r,lv)=>{
 const A=["áo đỏ","áo xanh","áo vàng"],Q=["quần đen","quần trắng"];
 if(lv==1){const [a,b,c]=ba(r);const n=r.int(2,3);return n==2?{vi:`${a} và ${b} chụp ảnh, đứng cạnh nhau. Có mấy cách đứng khác nhau?`,ans:2,u:"cách",sol:[`Cách 1: ${a}, ${b}. Cách 2: ${b}, ${a}.`,"Có 2 cách."]}:{vi:`Ba bạn ${a}, ${b}, ${c}. Chọn 2 bạn đi tưới cây. Có mấy cách chọn?`,ans:3,u:"cách",sol:[`Các cách: ${a} và ${b}; ${a} và ${c}; ${b} và ${c}.`,"Có 3 cách."]}}
 if(lv==2){const [a,b,c]=ba(r),n=r.int(0,1);const D=r.pick(["bánh mì","phở","xôi"]);return n?{vi:`Có 2 cái áo và 2 cái quần. ${a} chọn một áo và một quần. Có mấy cách mặc?`,ans:4,u:"cách",sol:["Mỗi cái áo đi với 2 cái quần, được 2 cách.","2 + 2 = 4 (cách)."]}:{vi:`${a}, ${b}, ${c} gặp nhau. Hai bạn bất kì đều bắt tay nhau một lần. Có mấy cái bắt tay?`,ans:3,u:"cái",sol:[`${a} với ${b}; ${a} với ${c}; ${b} với ${c}.`,"Có 3 cái bắt tay."]}}
 const [a,b,c]=ba(r),n=r.int(0,2);return n==0?{vi:`Có 3 cái áo và 2 cái quần. ${a} chọn một áo và một quần. Có mấy cách mặc?`,ans:6,u:"cách",sol:["Mỗi cái áo đi với 2 cái quần, được 2 cách.","2 + 2 + 2 = 6 (cách)."]}:n==1?{vi:`${a}, ${b}, ${c} xếp thành một hàng. ${a} luôn đứng đầu. Có mấy cách xếp?`,ans:2,u:"cách",sol:[`${a}, ${b}, ${c} hoặc ${a}, ${c}, ${b}.`,"Có 2 cách."]}:{vi:`${a}, ${b}, ${c} xếp thành một hàng. Có mấy cách xếp?`,ans:6,u:"cách",sol:["Mỗi bạn đứng đầu thì có 2 cách xếp hai bạn còn lại.","2 + 2 + 2 = 6 (cách)."]}},
 "Viết từng cách ra nháp theo thứ tự để không sót.");
def("h1_boc","L","Chắc chắn, có thể, không thể","",(r,lv)=>{
 const [x,y]=r.shuffle([["đỏ"],["xanh"],["vàng"]]).map(z=>z[0]),a=r.int(2,5),b=r.int(1,4);
 if(lv==1){const k=r.int(0,2),n=["chắc chắn","có thể","không thể"][k];return{vi:k==0?`Hộp chỉ có bi ${x}. Nhắm mắt lấy 1 viên. Lấy được bi ${x} là chuyện gì?`:k==1?`Hộp có ${a} viên bi ${x} và ${b} viên bi ${y}. Nhắm mắt lấy 1 viên. Lấy được bi ${x} là chuyện gì?`:`Hộp chỉ có bi ${x}. Nhắm mắt lấy 1 viên. Lấy được bi ${y} là chuyện gì?`,ans:n,dis:["chắc chắn","có thể","không thể"].filter(z=>z!==n),nonum:true,sol:[k==0?`Viên nào cũng ${x} nên chắc chắn.`:k==1?`Có cả hai màu nên có thể được ${x}, cũng có thể được ${y}.`:`Trong hộp không có bi ${y} nên không thể.`]}}
 if(lv==2)return{vi:`Hộp có ${a} viên bi ${x} và ${b} viên bi ${y}. Nhắm mắt lấy ít nhất mấy viên để chắc chắn có bi ${x}?`,ans:b+1,dis:[1,a,b],u:"viên",sol:[`Lúc xui nhất, lấy ra hết ${b} viên bi ${y} trước.`,`Lấy thêm 1 viên nữa là bi ${x}: ${b} + 1 = ${b+1}.`]};
 if(r.ch(.5)){const nh=Math.max(a+1,b+2);return{vi:`Ngăn kéo có ${a+1} chiếc tất ${x} và ${b+2} chiếc tất ${y}. Nhắm mắt lấy ít nhất mấy chiếc để chắc chắn có đủ cả hai màu?`,ans:nh+1,dis:[2,3,nh],u:"chiếc",sol:[`Lúc xui nhất, ${nh} chiếc đầu đều cùng một màu.`,`Lấy thêm 1 chiếc nữa thì có màu kia: ${nh} + 1 = ${nh+1}.`]}}
 return{vi:`Ngăn kéo có ${a+1} chiếc tất ${x} và ${b+2} chiếc tất ${y}. Nhắm mắt lấy ít nhất mấy chiếc để chắc chắn có 2 chiếc cùng màu?`,ans:3,dis:[2,4,a+1],u:"chiếc",sol:[`Lúc xui nhất, 2 chiếc đầu khác màu: một ${x}, một ${y}.`,"Chiếc thứ 3 chắc chắn cùng màu với một chiếc đã lấy.","Cần 3 chiếc."]}},
 "Tưởng tượng lúc xui nhất: toàn lấy phải màu khác.");

const T=[
{id:"so",ic:"🔢",ten:"Số có hai chữ số",mo:"Chục, đơn vị · ghép thẻ số · liền trước, liền sau · đếm số",gens:["h1_ctao","h1_lapso","h1_lien","h1_dem","h1_tongcs"]},
{id:"nham",ic:"⚡",ten:"Tính nhẩm khéo",mo:"Đôi bạn đủ 10 · số tròn chục · dãy tính dài",gens:["h1_gop10","h1_tron","h1_day","h1_khongnho"]},
{id:"otrong",ic:"❓",ten:"Ô trống bí mật",mo:"Tìm số còn thiếu · điền dấu · mỗi hình là một số",gens:["h1_ot","h1_dau","h1_hinh","h1_nghi"]},
{id:"day",ic:"🔁",ten:"Dãy số, dãy hình",mo:"Đếm thêm, đếm lùi · hình lặp lại · tháp số",gens:["h1_daydeu","h1_lap","h1_daytang","h1_thap"]},
{id:"loivan",ic:"📝",ten:"Toán có lời văn",mo:"Thêm, bớt · nhiều hơn, ít hơn · đọc kĩ đề",gens:["h1_gop","h1_bot","h1_hon","h1_thua"]},
{id:"xephang",ic:"🧍",ten:"Xếp hàng",mo:"Hàng có mấy bạn · đứng thứ mấy · cây và ghế",gens:["h1_hang","h1_thu","h1_cay"]},
{id:"chonhan",ic:"🎂",ten:"Tuổi, cho và nhận",mo:"Mấy năm nữa · cho để bằng nhau · chia đều",gens:["h1_tuoi","h1_cho","h1_chia"]},
{id:"giongay",ic:"⏰",ten:"Giờ và ngày",mo:"Xem đồng hồ · thứ trong tuần · tờ lịch",gens:["h1_gio","h1_thungay","h1_ngay"]},
{id:"hinhkhoi",ic:"📐",ten:"Hình, khối và đo dài",mo:"Đếm hình tam giác, hình vuông · khối lập phương · thước kẻ",gens:["h1_tamgiac","h1_vuong","h1_khoi","h1_cm"]},
{id:"suyluan",ic:"🕵️",ten:"Em làm thám tử",mo:"Ai cao nhất · đồ của ai · đếm chân · có mấy cách",gens:["h1_cao","h1_loai","h1_chan","h1_cach","h1_boc"]}
];
window.TNC_LV={grade:1,TOPICS:T};
})();
