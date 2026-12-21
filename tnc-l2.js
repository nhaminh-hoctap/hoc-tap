/* ===== TOÁN NÂNG CAO LỚP 2 (Anh Phong) — anh chốt 19/12/2026 =====
   13 chuyên đề bồi dưỡng theo vòng. Mỗi chuyên đề: bài giảng 6 bước (bai), các dạng sinh câu (gens: mã trong tnc-goc.js và dạng mới n2_ ở dưới).
   Dạng mới trả thêm steps: [[chữ trước ô, đáp án, chữ sau ô], …] để bé điền từng bước (Nâng cao, Học sinh giỏi).
   Chỉ NỐI THÊM chuyên đề / dạng vào cuối, không đổi mã đã có (tiến độ lưu theo mã chuyên đề). */
(function(){
const {def,G}=window.TNC_GEN;
const TEN=["An","Bình","Mai","Lan","Nam","Hà","Minh","Hoa","Tùng","Linh","Khoa","Ngọc","Dũng","Thảo","Hùng","Cúc"];
const two=r=>{const a=r.pick(TEN);let b=r.pick(TEN);while(b===a)b=r.pick(TEN);return [a,b]};
const DS=(r,stm,ok,why)=>{const o=r.ch(.5)?["Đúng","Sai"]:["Đúng","Sai"];return {vi:stm+" Đúng hay sai?",ans:ok?"Đúng":"Sai",dis:[ok?"Sai":"Đúng"],nonum:true,sol:why}};

/* ---------- Dạng mới: Toán khoảng cách ---------- */
def("n2_cay","K","Trồng cây, cắm cờ trên đường thẳng","Planting trees",(r,lv)=>{
 const d=r.pick([2,5,10]),k=r.int(3,lv==1?6:9),L=d*k,vat=r.pick([["cây","trồng cây"],["lá cờ","cắm cờ"],["cột đèn","dựng cột đèn"]]);
 if(lv==1)return{vi:`Một con đường dài ${L} m. Người ta ${vat[1]} ở cả hai đầu đường, hai ${vat[0]} liền nhau cách nhau ${d} m. Có tất cả bao nhiêu ${vat[0]}?`,ans:k+1,u:vat[0],
  sol:[`Số khoảng cách: ${L} : ${d} = ${k} khoảng.`,`Hai đầu đều có ${vat[0]} nên số ${vat[0]} nhiều hơn số khoảng 1: ${k} + 1 = ${k+1} ${vat[0]}.`],
  steps:[["Số khoảng: ",k," khoảng"],[`Số ${vat[0]}: `,k+1,` ${vat[0]}`]]};
 if(lv==2){const t=r.pick([0,1]);return t?{vi:`Một con đường dài ${L} m. Người ta ${vat[1]} dọc đường, hai ${vat[0]} liền nhau cách nhau ${d} m, nhưng KHÔNG ${vat[1].split(" ")[0]} ở hai đầu đường. Có bao nhiêu ${vat[0]}?`,ans:k-1,u:vat[0],
   sol:[`Số khoảng cách: ${L} : ${d} = ${k} khoảng.`,`Hai đầu không có ${vat[0]} nên số ${vat[0]} ít hơn số khoảng 1: ${k} − 1 = ${k-1}.`],steps:[["Số khoảng: ",k," khoảng"],[`Số ${vat[0]}: `,k-1,` ${vat[0]}`]]}
  :{vi:`Có ${k+1} ${vat[0]} trồng thẳng hàng, ${vat[0]} đầu ở đầu đường, ${vat[0]} cuối ở cuối đường. Hai ${vat[0]} liền nhau cách nhau ${d} m. Con đường dài bao nhiêu mét?`,ans:L,u:"m",
   sol:[`${k+1} ${vat[0]} tạo ra ${k+1} − 1 = ${k} khoảng.`,`Độ dài: ${k} × ${d} = ${L} m.`],steps:[["Số khoảng: ",k," khoảng"],["Độ dài đường: ",L," m"]]}}
 const t=r.pick([0,1]);if(t)return{vi:`Hai bên một con đường dài ${L} m, mỗi bên đều trồng cây ở cả hai đầu, hai cây liền nhau cách nhau ${d} m. Cả hai bên đường trồng bao nhiêu cây?`,ans:2*(k+1),u:"cây",
  sol:[`Một bên: ${L} : ${d} = ${k} khoảng → ${k} + 1 = ${k+1} cây.`,`Hai bên: ${k+1} + ${k+1} = ${2*(k+1)} cây.`],steps:[["Số khoảng một bên: ",k," khoảng"],["Số cây một bên: ",k+1," cây"],["Cả hai bên: ",2*(k+1)," cây"]]};
 return{vi:`Quanh một cái ao hình tròn dài ${L} m, người ta trồng cây, hai cây liền nhau cách nhau ${d} m. Trồng được bao nhiêu cây?`,ans:k,u:"cây",
  sol:[`Số khoảng: ${L} : ${d} = ${k} khoảng.`,`Đường khép kín (vòng tròn) thì cây đầu cũng là cây cuối, nên số cây BẰNG số khoảng: ${k} cây.`],steps:[["Số khoảng: ",k," khoảng"],["Số cây: ",k," cây"]]}},
 "Đường thẳng, hai đầu có cây: cây = khoảng + 1. Không trồng hai đầu: cây = khoảng − 1. Đường vòng tròn: cây = khoảng.");
def("n2_cua","K","Cưa gỗ, cắt dây: số nhát và thời gian","Cutting",(r,lv)=>{
 const n=r.int(3,lv==1?8:10),t=r.pick([2,5]),vat=r.pick([["khúc gỗ","cưa","nhát cưa","đoạn"],["sợi dây","cắt","nhát cắt","đoạn"],["thanh sắt","cưa","nhát cưa","đoạn"]]);
 if(lv==1){if(r.ch(.35)){const ok=r.ch(.5),m=ok?n-1:n;return DS(r,`“${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} thì cần ${m} ${vat[2]}.”`,ok,[`Mỗi ${vat[2]} chỉ tạo thêm 1 ${vat[3]}: 1 nhát → 2 ${vat[3]}, 2 nhát → 3 ${vat[3]}…`,`${n} ${vat[3]} cần ${n} − 1 = ${n-1} nhát. Câu này ${ok?"đúng":"sai"}.`])}
  return{vi:`Bố ${vat[1]} một ${vat[0]} thành ${n} ${vat[3]}. Bố phải ${vat[1]} bao nhiêu ${vat[2]}?`,ans:n-1,u:"nhát",sol:[`1 nhát được 2 ${vat[3]}, 2 nhát được 3 ${vat[3]}: số ${vat[3]} luôn hơn số nhát 1.`,`Số nhát: ${n} − 1 = ${n-1} nhát.`]}}
 if(lv==2)return{vi:`Mỗi ${vat[2]} mất ${t} phút. ${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} mất bao nhiêu phút?`,ans:(n-1)*t,u:"phút",
  sol:[`Số nhát: ${n} − 1 = ${n-1} nhát.`,`Thời gian: ${n-1} × ${t} = ${(n-1)*t} phút.`],steps:[["Số nhát: ",n-1," nhát"],["Thời gian: ",(n-1)*t," phút"]]};
 const rr=r.pick([1,2]);return{vi:`Mỗi ${vat[2]} mất ${t} phút, giữa hai nhát bố nghỉ ${rr} phút. ${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} mất bao nhiêu phút (tính từ nhát đầu đến hết nhát cuối)?`,ans:(n-1)*t+(n-2)*rr,u:"phút",
  sol:[`Số nhát: ${n} − 1 = ${n-1}. Thời gian cưa: ${n-1} × ${t} = ${(n-1)*t} phút.`,`Số lần nghỉ (nằm GIỮA các nhát): ${n-1} − 1 = ${n-2} lần → ${n-2} × ${rr} = ${(n-2)*rr} phút.`,`Tổng: ${(n-1)*t} + ${(n-2)*rr} = ${(n-1)*t+(n-2)*rr} phút.`],
  steps:[["Số nhát: ",n-1," nhát"],["Thời gian cưa: ",(n-1)*t," phút"],["Số lần nghỉ: ",n-2," lần"],["Tổng thời gian: ",(n-1)*t+(n-2)*rr," phút"]]}},
 "Số nhát = số đoạn − 1. Số lần nghỉ giữa các nhát = số nhát − 1.");
def("n2_tang","K","Leo cầu thang, đánh trống, đồng hồ điểm","Stairs",(r,lv)=>{
 if(lv==1){const b=r.int(3,6),s=r.pick([2,5,10]);return{vi:`Mỗi tầng cầu thang có ${s} bậc. Từ tầng 1 lên tầng ${b}, bạn phải leo bao nhiêu bậc?`,ans:(b-1)*s,u:"bậc",sol:[`Từ tầng 1 lên tầng ${b} chỉ phải leo ${b} − 1 = ${b-1} đoạn cầu thang (tầng 1 đã đứng sẵn).`,`Số bậc: ${b-1} × ${s} = ${(b-1)*s} bậc.`]}}
 if(lv==2){const p=r.pick([2,5]),a=1,b=a+p,per=r.pick([2,5,10]),T=p*per,c=r.int(2,4),dd=c+r.pick([2,3,4]);
  return{vi:`Bạn Hà đi bộ từ tầng 1 lên tầng ${b} hết ${T} giây. Đi đều như vậy, từ tầng ${c} lên tầng ${dd} hết bao nhiêu giây?`,ans:(dd-c)*per,u:"giây",
   sol:[`Từ tầng 1 lên tầng ${b} có ${b} − 1 = ${p} đoạn cầu thang. Mỗi đoạn: ${T} : ${p} = ${per} giây.`,`Từ tầng ${c} lên tầng ${dd}: ${dd} − ${c} = ${dd-c} đoạn → ${dd-c} × ${per} = ${(dd-c)*per} giây.`],steps:[["Số đoạn từ tầng 1 lên tầng "+b+": ",p," đoạn"],["Mỗi đoạn hết: ",per," giây"],[`Từ tầng ${c} lên tầng ${dd}: `,(dd-c)*per," giây"]]}}
 const n=r.pick([3,6]),g=r.pick([2,5]),T=(n-1)*g,m=r.int(n+1,n+5);
 return{vi:`Đồng hồ điểm ${n} tiếng chuông hết ${T} giây (hai tiếng liền nhau cách đều nhau). Đồng hồ điểm ${m} tiếng chuông hết bao nhiêu giây?`,ans:(m-1)*g,u:"giây",
  sol:[`${n} tiếng chuông có ${n} − 1 = ${n-1} khoảng nghỉ giữa các tiếng. Mỗi khoảng: ${T} : ${n-1} = ${g} giây.`,`${m} tiếng có ${m-1} khoảng: ${m-1} × ${g} = ${(m-1)*g} giây.`],steps:[["Số khoảng khi điểm "+n+" tiếng: ",n-1," khoảng"],["Mỗi khoảng: ",g," giây"],[`Điểm ${m} tiếng hết: `,(m-1)*g," giây"]]}},
 "Đếm KHOẢNG chứ không đếm điểm: lên tầng 4 từ tầng 1 chỉ có 3 đoạn cầu thang.");

/* ---------- Dạng mới: Bài toán về tuổi ---------- */
def("n2_tuoi","T","Hiệu số tuổi không đổi","Age difference",(r,lv)=>{
 const [a,b]=two(r),x=r.int(5,9),h=r.int(2,6);
 if(lv==1){const n=r.int(2,9);return{vi:`Năm nay ${a} ${x} tuổi, anh của ${a} ${x+h} tuổi. Hỏi ${n} năm nữa anh hơn ${a} bao nhiêu tuổi?`,ans:h,u:"tuổi",
  sol:[`Năm nay anh hơn ${a}: ${x+h} − ${x} = ${h} tuổi.`,`Mỗi năm cả hai cùng thêm 1 tuổi, nên anh luôn hơn ${a} đúng ${h} tuổi, ${n} năm nữa cũng vậy.`]}}
 if(lv==2){return{vi:`Năm nay ${a} ${x} tuổi, chị ${b} ${x+h} tuổi. Khi ${a} bằng tuổi chị ${b} hiện nay thì chị ${b} bao nhiêu tuổi?`,ans:x+2*h,u:"tuổi",
  sol:[`Chị hơn ${a}: ${x+h} − ${x} = ${h} tuổi (hiệu này không bao giờ đổi).`,`Khi ${a} ${x+h} tuổi thì chị: ${x+h} + ${h} = ${x+2*h} tuổi.`],steps:[["Chị hơn "+a+": ",h," tuổi"],["Lúc đó chị: ",x+2*h," tuổi"]]}}
 const t=r.pick([0,1]);if(t){const S=x+x+h,n=r.int(2,6);return{vi:`Tổng số tuổi của hai anh em hiện nay là ${S} tuổi. Hỏi ${n} năm nữa tổng số tuổi của hai anh em là bao nhiêu?`,ans:S+2*n,u:"tuổi",
  sol:[`Sau ${n} năm, anh thêm ${n} tuổi, em cũng thêm ${n} tuổi.`,`Tổng thêm: ${n} + ${n} = ${2*n} tuổi. Tổng mới: ${S} + ${2*n} = ${S+2*n} tuổi.`],steps:[["Mỗi người thêm: ",n," tuổi"],["Tổng thêm: ",2*n," tuổi"],["Tổng mới: ",S+2*n," tuổi"]]}}
 const H=r.int(24,32),n=r.int(2,5),cx=r.int(4,9);return{vi:`Bố hơn ${a} ${H} tuổi. ${n} năm trước bố ${cx+H-n} tuổi. Hỏi năm nay ${a} bao nhiêu tuổi?`,ans:cx,u:"tuổi",
  sol:[`Năm nay bố: ${cx+H-n} + ${n} = ${cx+H} tuổi.`,`${a} năm nay: ${cx+H} − ${H} = ${cx} tuổi.`],steps:[["Năm nay bố: ",cx+H," tuổi"],[`Năm nay ${a}: `,cx," tuổi"]]}},
 "Hai người cùng thêm tuổi mỗi năm nên HIỆU số tuổi không bao giờ thay đổi; tổng số tuổi mỗi năm tăng bằng số người.");
def("n2_tuoi2","T","Tìm tuổi qua các năm trước, năm sau","Ages over time",(r,lv)=>{
 const [a,b]=two(r),x=r.int(6,9);
 if(lv==1){const n=r.int(2,5);return r.ch(.5)?{vi:`Năm nay ${a} ${x} tuổi. Hỏi ${n} năm nữa ${a} bao nhiêu tuổi?`,ans:x+n,u:"tuổi",sol:[`${n} năm nữa: ${x} + ${n} = ${x+n} tuổi.`]}:{vi:`${n} năm nữa ${a} ${x+n} tuổi. Hỏi năm nay ${a} bao nhiêu tuổi?`,ans:x,u:"tuổi",sol:[`Năm nay: ${x+n} − ${n} = ${x} tuổi.`]}}
 if(lv==2){const n=r.int(2,4),h=r.int(2,5);return{vi:`${n} năm nữa ${a} ${x+n} tuổi. ${b} kém ${a} ${h} tuổi. Hỏi năm nay ${b} bao nhiêu tuổi?`,ans:x-h,u:"tuổi",
  sol:[`Năm nay ${a}: ${x+n} − ${n} = ${x} tuổi.`,`${b} kém ${a} ${h} tuổi: ${x} − ${h} = ${x-h} tuổi.`],steps:[[`Năm nay ${a}: `,x," tuổi"],[`Năm nay ${b}: `,x-h," tuổi"]]}}
 const M=r.int(28,36),n=r.int(2,4);return{vi:`Năm nay mẹ ${M} tuổi, ${a} ${x} tuổi. Hỏi ${n} năm nữa tổng số tuổi của hai mẹ con là bao nhiêu?`,ans:M+x+2*n,u:"tuổi",
  sol:[`Tổng hiện nay: ${M} + ${x} = ${M+x} tuổi.`,`Sau ${n} năm mỗi người thêm ${n} tuổi: tổng thêm ${2*n}. Tổng: ${M+x} + ${2*n} = ${M+x+2*n} tuổi.`],steps:[["Tổng hiện nay: ",M+x," tuổi"],["Tổng thêm sau "+n+" năm: ",2*n," tuổi"],["Tổng lúc đó: ",M+x+2*n," tuổi"]]}},
 "Năm sau thì CỘNG, năm trước thì TRỪ. Tính tuổi năm nay trước rồi mới so sánh.");

/* ---------- Dạng mới: Cho và bớt cho bằng nhau ---------- */
def("n2_cho","W","Cho để bằng nhau, cho rồi hơn kém","Giving",(r,lv)=>{
 const [a,b]=two(r),vat=r.pick(["viên bi","quyển truyện","cái kẹo","tấm thẻ","bông hoa"]),y=r.int(10,40);
 if(lv==1){const h=2*r.int(2,9);if(r.ch(.3)){const ok=r.ch(.5);return DS(r,`${a} có ${y+h} ${vat}, ${b} có ${y} ${vat}. “${a} cho ${b} ${ok?h/2:h} ${vat} thì hai bạn bằng nhau.”`,ok,[`${a} hơn ${b}: ${h} ${vat}.`,`Cho đi thì ${a} bớt, ${b} thêm, nên chỉ cần cho một nửa phần hơn: ${h} : 2 = ${h/2}. Câu này ${ok?"đúng":"sai"}.`])}
  return{vi:`${a} có ${y+h} ${vat}, ${b} có ${y} ${vat}. ${a} phải cho ${b} bao nhiêu ${vat} để hai bạn có số ${vat} bằng nhau?`,ans:h/2,u:vat,
   sol:[`${a} hơn ${b}: ${y+h} − ${y} = ${h} ${vat}.`,`Mỗi ${vat} ${a} cho đi: ${a} bớt 1 và ${b} thêm 1, khoảng cách giảm 2. Nên chỉ cần cho một nửa phần hơn: ${h} : 2 = ${h/2}.`,`Thử lại: ${y+h} − ${h/2} = ${y+h/2}; ${y} + ${h/2} = ${y+h/2}. Bằng nhau ✓.`]}}
 if(lv==2){const x=r.int(2,9);return{vi:`${a} cho ${b} ${x} ${vat} thì số ${vat} của hai bạn bằng nhau. Hỏi lúc đầu ${a} có nhiều hơn ${b} bao nhiêu ${vat}?`,ans:2*x,u:vat,
  sol:[`${a} cho ${x}: ${a} bớt ${x}, ${b} thêm ${x}.`,`Để bằng nhau thì lúc đầu ${a} phải hơn ${b}: ${x} + ${x} = ${2*x} ${vat}.`],steps:[[`${a} bớt đi: `,x," "+vat],[`${b} thêm vào: `,x," "+vat],["Lúc đầu "+a+" hơn "+b+": ",2*x," "+vat]]}}
 const x=r.int(3,9),z=2*r.int(1,x-1);const H=2*x-z;if(H<=0)return G.n2_cho.f(r,2);
 return{vi:`Lúc đầu ${a} có nhiều hơn ${b} ${H} ${vat}. Sau khi ${a} cho ${b} một số ${vat} thì ${b} lại nhiều hơn ${a} ${z} ${vat}. Hỏi ${a} đã cho ${b} bao nhiêu ${vat}?`,ans:x,u:vat,
  sol:[`Cho để bằng nhau: ${H} : 2 = ${H/2} ${vat}... nhưng còn phải cho thêm để ${b} hơn ${z}.`,`Từ lúc bằng nhau, muốn ${b} hơn ${z} thì cho thêm ${z} : 2 = ${z/2} ${vat}.`,`Tổng số đã cho: ${H/2} + ${z/2} = ${x} ${vat}.`],
  steps:[["Cho để bằng nhau: ",H/2," "+vat],[`Cho thêm để ${b} hơn ${z}: `,z/2," "+vat],["Tổng số đã cho: ",x," "+vat]]}},
 "Cho đi 1 thì khoảng cách giữa hai bạn thay đổi 2 (người cho bớt 1, người nhận thêm 1).");
def("n2_hon","W","Nhiều hơn, ít hơn qua nhiều bước","More or less",(r,lv)=>{
 const [a,b]=two(r),vat=r.pick(["quả táo","con tem","cái bút","viên bi"]),x=r.int(20,60),h=r.int(5,19);
 if(lv==1)return r.ch(.5)?{vi:`${a} có ${x} ${vat}, ${b} có nhiều hơn ${a} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x+h,u:vat,sol:[`“Nhiều hơn” thì cộng: ${x} + ${h} = ${x+h} ${vat}.`]}:{vi:`${a} có ${x+h} ${vat}, ${a} có nhiều hơn ${b} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x,u:vat,sol:[`${a} nhiều hơn ${b} nghĩa là ${b} ít hơn ${a} ${h}.`,`${b}: ${x+h} − ${h} = ${x} ${vat}. (Bẫy: thấy chữ “nhiều hơn” mà cộng là sai!)`]};
 if(lv==2){return{vi:`${a} có ${x} ${vat}, ${b} có ít hơn ${a} ${h} ${vat}. Hỏi cả hai bạn có bao nhiêu ${vat}?`,ans:2*x-h,u:vat,sol:[`${b}: ${x} − ${h} = ${x-h} ${vat}.`,`Cả hai: ${x} + ${x-h} = ${2*x-h} ${vat}.`],steps:[[`${b} có: `,x-h," "+vat],["Cả hai có: ",2*x-h," "+vat]]}}
 const k=r.int(4,12);if(x-k-h<3)return G.n2_hon.f(r,lv);return{vi:`${a} có ${x} ${vat}. ${a} cho bạn ${k} ${vat} thì ${a} còn nhiều hơn ${b} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x-k-h,u:vat,sol:[`Sau khi cho, ${a} còn: ${x} − ${k} = ${x-k} ${vat}.`,`${b} ít hơn số đó ${h}: ${x-k} − ${h} = ${x-k-h} ${vat}.`],steps:[[`${a} còn: `,x-k," "+vat],[`${b} có: `,x-k-h," "+vat]]}},
 "Đọc kĩ AI nhiều hơn AI. “A nhiều hơn B” mà hỏi B thì phải trừ.");

/* ---------- Dạng mới: Tiền Việt Nam, đo lường ---------- */
def("n2_tien","D","Tiền Việt Nam: trả tiền, tiền thừa","Money",(r,lv)=>{
 const mon=r.pick([["quyển vở",r.int(5,9)],["cái bút",r.int(3,8)],["hộp màu",r.int(12,19)],["quả bóng",r.int(15,25)],["gói bánh",r.int(6,9)]]);
 if(lv==1){const tra=mon[1]<10?10:mon[1]<20?20:50;return{vi:`Một ${mon[0]} giá ${mon[1]} nghìn đồng. Mẹ đưa cô bán hàng tờ ${tra} nghìn đồng. Cô phải trả lại bao nhiêu nghìn đồng?`,ans:tra-mon[1],u:"nghìn đồng",sol:[`Tiền trả lại = tiền đưa − giá: ${tra} − ${mon[1]} = ${tra-mon[1]} nghìn đồng.`]}}
 if(lv==2){const m2=r.pick([["cái thước",r.int(2,5)],["cục tẩy",r.int(2,4)]]),tot=mon[1]+m2[1],tra=tot<20?20:50;return{vi:`${r.pick(TEN)} mua một ${mon[0]} giá ${mon[1]} nghìn đồng và một ${m2[0]} giá ${m2[1]} nghìn đồng, đưa tờ ${tra} nghìn đồng. Bạn được trả lại bao nhiêu nghìn đồng?`,ans:tra-tot,u:"nghìn đồng",
  sol:[`Tiền mua: ${mon[1]} + ${m2[1]} = ${tot} nghìn đồng.`,`Trả lại: ${tra} − ${tot} = ${tra-tot} nghìn đồng.`],steps:[["Tiền mua hai món: ",tot," nghìn đồng"],["Tiền trả lại: ",tra-tot," nghìn đồng"]]}}
 const S=r.pick([10,12,15,20]);let c=0,L=[];for(let f=0;f*5<=S;f++){const rest=S-5*f;if(rest%2===0){c++;L.push(`${f} tờ 5 nghìn + ${rest/2} tờ 2 nghìn`)}}
 return{vi:`Có rất nhiều tờ 2 nghìn đồng và tờ 5 nghìn đồng. Có bao nhiêu cách lấy ra đúng ${S} nghìn đồng (chỉ dùng hai loại tờ này)?`,ans:c,u:"cách",sol:[`Thử số tờ 5 nghìn từ 0 trở lên, phần còn lại phải chia hết cho 2:`,...L.map(x=>"• "+x),`Có ${c} cách.`]}},
 "Tiền trả lại = tiền đưa − tiền mua. Mua nhiều món thì cộng giá các món trước.");
def("n2_do","D","Đổi và so sánh đơn vị đo độ dài","Length units",(r,lv)=>{
 if(lv==1){const a=r.int(1,9),b=r.int(1,9);return r.ch(.5)?{vi:`${a} dm ${b} cm = ? cm`,ans:a*10+b,u:"cm",sol:[`1 dm = 10 cm nên ${a} dm = ${a*10} cm.`,`${a*10} + ${b} = ${a*10+b} cm.`]}:{vi:`${a} m = ? dm`,ans:a*10,u:"dm",sol:[`1 m = 10 dm nên ${a} m = ${a*10} dm.`]}}
 if(lv==2){const a=r.int(2,9),b=r.int(11,95);const big=a*100>b*10;return{vi:`Đoạn dây thứ nhất dài ${a} m, đoạn dây thứ hai dài ${b} dm. Đoạn dây nào dài hơn và dài hơn bao nhiêu xăng-ti-mét?`,ans:Math.abs(a*100-b*10),u:"cm",
  sol:[`Đổi cùng đơn vị cm: ${a} m = ${a*100} cm; ${b} dm = ${b*10} cm.`,`${big?"Đoạn thứ nhất":"Đoạn thứ hai"} dài hơn: ${Math.max(a*100,b*10)} − ${Math.min(a*100,b*10)} = ${Math.abs(a*100-b*10)} cm.`],steps:[[`${a} m = `,a*100," cm"],[`${b} dm = `,b*10," cm"],["Dài hơn: ",Math.abs(a*100-b*10)," cm"]]}}
 const p=r.int(2,5),q=r.int(11,p*10-4);return{vi:`Một sợi dây dài ${p} m. Bạn Lan cắt đi ${q} dm. Sợi dây còn lại dài bao nhiêu đề-xi-mét?`,ans:p*10-q,u:"dm",sol:[`Đổi: ${p} m = ${p*10} dm.`,`Còn lại: ${p*10} − ${q} = ${p*10-q} dm.`],steps:[[`${p} m = `,p*10," dm"],["Còn lại: ",p*10-q," dm"]]}},
 "1 m = 10 dm = 100 cm; 1 dm = 10 cm. Muốn so sánh hay cộng trừ phải đổi về cùng một đơn vị.");

/* ---------- Dạng mới: Điền dấu, tính nhanh ---------- */
def("n2_dau","C","Điền dấu + hoặc − cho đúng","Signs",(r,lv)=>{
 const n=lv==1?3:4,ns=Array.from({length:n},()=>r.int(lv==1?2:5,lv==3?60:30));const ops=[];for(let i=1;i<n;i++)ops.push(r.ch(.5)?"+":"−");
 let v=ns[0];ops.forEach((o,i)=>v=o=="+"?v+ns[i+1]:v-ns[i+1]);if(v<0)return G.n2_dau.f(r,lv);
 const all=[];const rec=(i,cur,acc)=>{if(i==n){all.push([acc.slice(),cur]);return}["+","−"].forEach(o=>{acc.push(o);rec(i+1,o=="+"?cur+ns[i]:cur-ns[i],acc);acc.pop()})};rec(1,ns[0],[]);
 if(all.filter(x=>x[1]===v).length>1)return G.n2_dau.f(r,lv);
 const fmt=o=>ns.map((x,i)=>i?o[i-1]+" "+x:String(x)).join(" ");
 const dis=all.filter(x=>x[1]!==v).map(x=>x[0].join("  "));
 return{vi:`Điền dấu + hoặc − vào chỗ trống cho đúng: ${ns.join(" ☐ ")} = ${v}. Chọn các dấu theo thứ tự từ trái sang phải.`,ans:ops.join("  "),dis:r.shuffle(dis).slice(0,3),nonum:true,
  sol:[`Thử: ${fmt(ops)} = ${v} ✓.`,"Mẹo: kết quả nhỏ hơn số đầu nhiều thì phải có dấu trừ; lớn hơn thì nhiều dấu cộng."]}},"Thử từng cách, tính từ trái sang phải. Kết quả nhỏ thì có dấu trừ.");
def("n2_tron","C","Tính nhanh bằng cách thêm bớt cho tròn","Round numbers",(r,lv)=>{
 if(lv==1){const a=r.int(2,8)*10+9,b=r.int(11,59);return{vi:`Tính nhanh: ${a} + ${b}`,ans:a+b,sol:[`${a} gần ${a+1}: ${a} + ${b} = ${a+1} + ${b} − 1.`,`= ${a+1+b} − 1 = ${a+b}.`]}}
 if(lv==2){const a=r.int(1,8)*100+99,b=r.int(101,399);return{vi:`Tính nhanh: ${a} + ${b}`,ans:a+b,sol:[`Lấy 1 từ ${b} cho ${a}: ${a} + 1 = ${a+1}; ${b} − 1 = ${b-1}.`,`${a+1} + ${b-1} = ${a+b}.`],steps:[[`${a} + 1 = `,a+1,""],[`${b} − 1 = `,b-1,""],["Kết quả: ",a+b,""]]}}
 const k=r.int(3,6),base=r.int(2,5)*10;const L=Array.from({length:k},(_,i)=>base+(i%2?-(i+1):i+1));const s=L.reduce((x,y)=>x+y,0);
 return{vi:`Tính nhanh: ${L.join(" + ")}`,ans:s,sol:[`Các số đều gần ${base}: ${L.map(x=>x>base?`${base} + ${x-base}`:x<base?`${base} − ${base-x}`:base).join("; ")}.`,`${k} lần ${base} là ${k*base}; phần thêm bớt: ${s-k*base>=0?"+":""}${s-k*base}.`,`Kết quả: ${s}.`]}},
 "Số gần tròn chục, tròn trăm (19, 99, 199…): thêm cho tròn rồi bớt lại đúng phần đã thêm.");
const T=[
{id:"cauto",ic:"🔢",ten:"Cấu tạo số, so sánh, chẵn lẻ",mo:"Trăm, chục, đơn vị · lập số · số chẵn lẻ · đếm chữ số",gens:["n_place","n_value","n_order","n_form","n_digitsum","n_cmpdigit","n_oddeven","n_tensones","n_between","n_digitcount","n_special","n_plus8","n_hasdigit","n_reverse","n_missdig"],
 bai:{nd:"Đề hỏi về <b>chữ số</b> của một số: số gồm mấy trăm, mấy chục, mấy đơn vị; giá trị của một chữ số; lập số lớn nhất, bé nhất; số chẵn, số lẻ; đếm có bao nhiêu số.",
  bc:"Mỗi chữ số đứng ở một <b>hàng</b>. Cùng là chữ số 3 nhưng ở hàng trăm là 300, ở hàng chục là 30, ở hàng đơn vị là 3. Vì thế số nào có chữ số lớn ở hàng cao hơn thì lớn hơn. Số chẵn là số có chữ số tận cùng 0, 2, 4, 6, 8.",
  cl:["Kẻ ba ô <b>Trăm | Chục | Đơn vị</b>, điền từng chữ số vào đúng hàng.","Muốn số <b>lớn nhất</b>: đặt chữ số lớn nhất ở hàng trăm, rồi giảm dần. Muốn <b>bé nhất</b>: chữ số bé nhất (khác 0) ở hàng trăm.","So sánh hai số: so hàng trăm trước; bằng nhau mới so hàng chục, rồi hàng đơn vị.","Đếm các số trong một khoảng: <b>số cuối − số đầu + 1</b> (nếu tính cả hai đầu)."],
  vd:[{de:"Dùng ba chữ số 0, 5, 2 (mỗi chữ số một lần), lập số bé nhất có ba chữ số.",giai:["Chữ số 0 không đứng đầu được, nên hàng trăm lấy chữ số bé nhất khác 0 là 2.","Hàng chục lấy chữ số bé nhất còn lại: 0. Hàng đơn vị: 5.","Số cần tìm: <b>205</b>."]},
   {de:"Từ 15 đến 40 có bao nhiêu số?",giai:["Số cuối − số đầu + 1 = 40 − 15 + 1 = <b>26</b> số.","Vì sao +1? Từ 15 đến 16 có 2 số nhưng 16 − 15 chỉ bằng 1."]}],
  loi:["Để chữ số 0 đứng đầu: 025 không phải số có ba chữ số.","Đếm số trong khoảng quên cộng 1.","Nhầm giá trị chữ số (chữ số 7 trong 572 có giá trị 70, không phải 7)."],
  thu:"Lập xong số, đọc to lên và chỉ từng chữ số ở hàng nào. Đếm xong, thử liệt kê vài số đầu để kiểm tra."}},
{id:"tinhnhanh",ic:"⚡",ten:"Tính nhanh, tính nhẩm",mo:"Gom tròn chục, tròn trăm · thêm bớt cho tròn · tổng dãy",gens:["c_comp","c_pair","c_chain","c_consec","c_sumchange","c_diffchange","n2_tron"],
 bai:{nd:"Đề có chữ <b>“tính nhanh”</b>, hoặc dãy nhiều số cộng trừ, hoặc các số gần tròn chục, tròn trăm như 9, 19, 99, 199.",
  bc:"Trong phép cộng, đổi chỗ và nhóm các số tùy ý thì tổng không đổi. Vì vậy ta <b>ghép những cặp có tổng tròn chục, tròn trăm</b> (như 37 + 63 = 100) để tính nhẩm dễ hơn. Số 99 chỉ kém 100 có 1, nên cộng 99 bằng cộng 100 rồi bớt 1.",
  cl:["Tìm các cặp có <b>hàng đơn vị cộng lại bằng 10</b> (3 và 7, 4 và 6, 5 và 5…), ghép chúng lại trước.","Số gần tròn: <b>a + 99 = a + 100 − 1</b>; <b>a − 99 = a − 100 + 1</b>.","Trừ nhiều số liên tiếp: cộng các số trừ lại rồi trừ một lần."],
  vd:[{de:"Tính nhanh: 26 + 45 + 74 + 55",giai:["Ghép (26 + 74) + (45 + 55).","= 100 + 100 = <b>200</b>."]},{de:"Tính nhanh: 347 + 99",giai:["347 + 99 = 347 + 100 − 1.","= 447 − 1 = <b>446</b>."]}],
  loi:["a − 99 lại làm thành a − 100 − 1 (đúng phải là + 1, vì bớt quá 1).","Ghép cặp xong quên số còn lẻ ra."],
  thu:"Tính lại theo cách bình thường từ trái sang phải, hai kết quả phải bằng nhau."}},
{id:"timso",ic:"🧩",ten:"Tìm số chưa biết, điền dấu, ô số kì diệu",mo:"Tìm số trong ô trống · tính ngược · điền dấu · ô vuông kì diệu",gens:["c_missing","c_backward","c_sumdiff","c_shapes","c_cards","c_magic","c_sumdiff2","n2_dau"],
 bai:{nd:"Đề có <b>ô trống □</b>, hình thay cho số, hoặc “nghĩ ra một số rồi cộng, trừ… được kết quả”, hoặc bảng ô vuông có tổng các hàng bằng nhau.",
  bc:"Phép cộng và phép trừ là <b>hai phép ngược nhau</b>. Biết kết quả thì đi ngược lại: cộng thì đổi thành trừ, trừ thì đổi thành cộng. Số hạng = Tổng − số hạng kia; Số bị trừ = Hiệu + Số trừ; Số trừ = Số bị trừ − Hiệu.",
  cl:["Xác định ô trống là <b>số hạng, số bị trừ hay số trừ</b>.","Dùng phép ngược để tìm.","Bài “nghĩ một số”: đi ngược từ kết quả, làm ngược từng bước từ cuối lên đầu.","Ô vuông kì diệu: tìm hàng hoặc cột đã đủ số để biết tổng chung trước."],
  vd:[{de:"□ − 25 = 48. Tìm số trong ô.",giai:["□ là số bị trừ.","Số bị trừ = Hiệu + Số trừ = 48 + 25 = <b>73</b>."]},{de:"Lan nghĩ một số, cộng thêm 15 rồi trừ đi 8 thì được 30. Lan nghĩ số nào?",giai:["Đi ngược: trước khi trừ 8 là 30 + 8 = 38.","Trước khi cộng 15 là 38 − 15 = <b>23</b>."]}],
  loi:["Tìm số bị trừ lại lấy hiệu trừ số trừ.","Đi ngược mà vẫn giữ nguyên phép tính (đúng phải đổi + thành −, − thành +)."],
  thu:"Thay số tìm được vào ô trống, tính lại xem có đúng kết quả đề cho không."}},
{id:"quyluat",ic:"🔁",ten:"Dãy số và quy luật",mo:"Dãy cộng trừ đều · dãy lặp lại · que diêm, dãy hình",gens:["p_arith","p_mult","p_letters","p_cycle","p_sticks","p_cyclecount","p_cyclecount2"],
 bai:{nd:"Đề cho một dãy số, dãy chữ, dãy hình và hỏi <b>số tiếp theo</b>, số còn thiếu, hoặc hình thứ bao nhiêu.",
  bc:"Mỗi dãy có một <b>quy luật</b> lặp đi lặp lại: cộng thêm cùng một số, trừ đi cùng một số, gấp đôi, hoặc một nhóm lặp lại. Tìm được quy luật thì đoán được mọi số trong dãy.",
  cl:["Viết <b>hiệu</b> của hai số liền nhau dưới dãy. Hiệu bằng nhau → dãy cộng đều.","Hiệu tăng dần (1, 2, 3…) → mỗi lần cộng thêm nhiều hơn 1.","Dãy lặp lại một nhóm (đỏ, xanh, vàng, đỏ…): đếm số phần tử trong một nhóm, rồi đếm theo nhóm.","Que diêm: đếm số que của hình 1, hình 2, hình 3 để thấy mỗi hình thêm bao nhiêu que."],
  vd:[{de:"Số tiếp theo của dãy 3, 7, 11, 15, … là số nào?",giai:["Hiệu: 7 − 3 = 4, 11 − 7 = 4, 15 − 11 = 4. Mỗi số hơn số trước 4.","Số tiếp theo: 15 + 4 = <b>19</b>."]},{de:"Hạt xâu theo thứ tự đỏ, xanh, vàng, đỏ, xanh, vàng… Hạt thứ 10 màu gì?",giai:["Mỗi nhóm có 3 hạt. 9 hạt đầu là đúng 3 nhóm, hạt thứ 9 là vàng.","Hạt thứ 10 bắt đầu nhóm mới: màu <b>đỏ</b>."]}],
  loi:["Chỉ nhìn hai số đầu đã kết luận quy luật.","Dãy lặp: đếm nhầm số phần tử trong một nhóm."],
  thu:"Dùng quy luật tìm được để tính lại các số đã cho trong dãy, phải khớp hết."}},
{id:"honkem",ic:"⚖️",ten:"Nhiều hơn, ít hơn, cho và bớt",mo:"Hơn kém · cho để bằng nhau · mỗi tuần thêm bao giờ bằng",gens:["w_chain","w_give","w_remove","w_catch","w_give2","w_ratio","n2_cho","n2_hon"],
 bai:{nd:"Đề có chữ <b>nhiều hơn, ít hơn, cho, chuyển, bớt đi để bằng nhau</b>.",
  bc:"Khi bạn A cho bạn B một viên bi: A <b>mất 1</b> và B <b>được thêm 1</b>, nên khoảng cách giữa hai bạn thay đổi <b>2</b>. Vì vậy muốn hai bạn bằng nhau, A chỉ cần cho B <b>một nửa</b> số A hơn B.",
  cl:["Tìm A hơn B bao nhiêu (lấy số lớn trừ số bé).","Cho để bằng nhau: lấy phần hơn chia 2.","Bài ngược “A cho B x thì bằng nhau”: lúc đầu A hơn B là x + x.","Vẽ <b>sơ đồ đoạn thẳng</b>: đoạn của A dài hơn đoạn của B, phần dư ra chia đôi."],
  vd:[{de:"An có 30 viên bi, Bình có 18 viên. An phải cho Bình mấy viên để hai bạn bằng nhau?",giai:["An hơn Bình: 30 − 18 = 12 viên.","An cho Bình: 12 : 2 = <b>6</b> viên.","Thử lại: An còn 24, Bình có 24 ✓."]},{de:"Mai cho Lan 5 bông hoa thì hai bạn có số hoa bằng nhau. Lúc đầu Mai hơn Lan mấy bông?",giai:["Mai bớt 5, Lan thêm 5 thì bằng nhau.","Lúc đầu Mai hơn Lan: 5 + 5 = <b>10</b> bông."]}],
  loi:["Cho để bằng nhau mà cho cả phần hơn (12 thay vì 6).","Thấy chữ “nhiều hơn” là cộng, không đọc kĩ ai hơn ai."],
  thu:"Làm lại việc cho: trừ ở người cho, cộng ở người nhận, xem hai số có đúng như đề nói không."}},
{id:"tuoi",ic:"🎂",ten:"Bài toán về tuổi",mo:"Hiệu số tuổi không đổi · tổng tuổi tăng theo năm",gens:["w_age","n2_tuoi","n2_tuoi2"],
 bai:{nd:"Đề hỏi tuổi của ai đó <b>năm nay, mấy năm trước, mấy năm sau</b>, hoặc hơn kém nhau bao nhiêu tuổi.",
  bc:"Mỗi năm <b>ai cũng thêm 1 tuổi</b>. Vì hai người cùng thêm như nhau nên <b>hiệu số tuổi không bao giờ thay đổi</b>: anh hơn em 3 tuổi thì 10 năm nữa anh vẫn hơn em 3 tuổi. Còn tổng số tuổi của 2 người thì mỗi năm tăng 2.",
  cl:["Đưa hết về <b>tuổi năm nay</b>: năm sau thì cộng, năm trước thì trừ.","Hiệu số tuổi tính một lần, dùng cho mọi năm.","Tổng tuổi sau n năm = tổng hiện nay + (số người × n)."],
  vd:[{de:"Năm nay em 6 tuổi, anh 10 tuổi. Khi em bằng tuổi anh hiện nay thì anh bao nhiêu tuổi?",giai:["Anh hơn em: 10 − 6 = 4 tuổi, mãi mãi như vậy.","Khi em 10 tuổi, anh: 10 + 4 = <b>14</b> tuổi."]},{de:"Tổng tuổi hai mẹ con năm nay là 40. Hỏi 3 năm nữa tổng tuổi hai mẹ con là bao nhiêu?",giai:["Mỗi người thêm 3 tuổi, hai người thêm 3 + 3 = 6 tuổi.","Tổng: 40 + 6 = <b>46</b> tuổi."]}],
  loi:["Nghĩ rằng sau nhiều năm thì anh hơn em nhiều hơn.","Tổng tuổi sau 3 năm chỉ cộng thêm 3 (quên là có 2 người)."],
  thu:"Tính lại tuổi từng người ở năm đề hỏi, rồi kiểm tra điều kiện đề cho."}},
{id:"thoigian",ic:"⏰",ten:"Thời gian: giờ, ngày, tuần, lịch",mo:"Xem đồng hồ · khoảng thời gian · thứ trong tuần · tờ lịch",gens:["w_dur","w_clock","w_cal","w_cal2","w_clock2"],
 bai:{nd:"Đề hỏi <b>mấy giờ, bao nhiêu phút, thứ mấy, ngày bao nhiêu</b>.",
  bc:"Thời gian lặp lại theo vòng: <b>1 giờ = 60 phút</b>, <b>1 ngày = 24 giờ</b>, <b>1 tuần = 7 ngày</b>. Cứ sau 7 ngày lại đến đúng thứ cũ, nên muốn biết thứ của ngày xa, ta bỏ đi các tuần trọn vẹn và chỉ đếm số ngày lẻ.",
  cl:["Giờ kết thúc = giờ bắt đầu + thời gian làm. Đủ 60 phút thì đổi thành 1 giờ.","Thời gian làm = giờ kết thúc − giờ bắt đầu.","Thứ của n ngày sau: bỏ các nhóm 7 ngày, đếm tiếp số ngày còn lại."],
  vd:[{de:"Hôm nay thứ Ba. 10 ngày nữa là thứ mấy?",giai:["10 ngày = 1 tuần (7 ngày) và 3 ngày.","Sau 1 tuần vẫn là thứ Ba; đếm thêm 3 ngày: thứ Tư, thứ Năm, <b>thứ Sáu</b>."]},{de:"Phim bắt đầu lúc 8 giờ 40 phút, dài 30 phút. Phim kết thúc lúc mấy giờ?",giai:["40 phút + 30 phút = 70 phút = 1 giờ 10 phút.","8 giờ + 1 giờ 10 phút = <b>9 giờ 10 phút</b>."]}],
  loi:["Cộng phút quá 60 mà không đổi sang giờ (8 giờ 70 phút).","Đếm thứ tính cả ngày hôm nay."],
  thu:"Đếm lại trên đầu ngón tay hoặc vẽ mặt đồng hồ để kiểm tra."}},
{id:"doluong",ic:"📏",ten:"Đo lường và tiền Việt Nam",mo:"m, dm, cm · kg, lít · trả tiền, tiền thừa",gens:["w_units","w_money","w_steps","g_rope","n2_tien","n2_do"],
 bai:{nd:"Đề có đơn vị đo (<b>m, dm, cm, kg, lít</b>) hoặc tiền (<b>nghìn đồng</b>).",
  bc:"Muốn cộng, trừ, so sánh hai số đo thì <b>phải cùng một đơn vị</b>, giống như không thể cộng 2 quả táo với 3 cái bút. Nhớ: 1 m = 10 dm = 100 cm; 1 dm = 10 cm.",
  cl:["Đổi tất cả về <b>cùng một đơn vị</b> (thường là đơn vị bé hơn).","Tính như số bình thường, rồi viết đơn vị vào kết quả.","Tiền: tiền trả lại = tiền đưa − tiền phải trả; mua nhiều món thì cộng giá trước."],
  vd:[{de:"Dây đỏ dài 2 m, dây xanh dài 15 dm. Dây nào dài hơn, dài hơn bao nhiêu đề-xi-mét?",giai:["Đổi 2 m = 20 dm.","Dây đỏ dài hơn: 20 − 15 = <b>5 dm</b>."]},{de:"Mua bút 7 nghìn đồng và thước 3 nghìn đồng, đưa 20 nghìn đồng. Được trả lại bao nhiêu?",giai:["Tiền mua: 7 + 3 = 10 nghìn đồng.","Trả lại: 20 − 10 = <b>10 nghìn đồng</b>."]}],
  loi:["Cộng 2 m + 15 dm = 17 (không đổi đơn vị).","Quên viết đơn vị ở kết quả."],
  thu:"Đổi kết quả sang đơn vị khác rồi tính lại theo cách thứ hai."}},
{id:"nhanchia",ic:"✖️",ten:"Phép nhân, phép chia, chia nhóm",mo:"Bảng 2, 5 · chia đều · đếm chân con vật · đổi vỏ chai",gens:["m_groups","m_legs","m_pack","m_exchange","m_share","w_trips"],
 bai:{nd:"Đề nói về <b>các nhóm bằng nhau</b>: mỗi hộp có mấy cái, mỗi con có mấy chân, chia đều cho mấy bạn.",
  bc:"Phép nhân là <b>cộng nhiều lần cùng một số</b>: 3 nhóm, mỗi nhóm 5 cái là 5 + 5 + 5 = 5 × 3. Phép chia là <b>chia đều</b> thành các phần bằng nhau, hoặc xem có bao nhiêu nhóm.",
  cl:["Có “mỗi … có …” và hỏi tất cả → nhân.","Có tất cả, chia đều → chia.","Chia còn dư (xếp hộp): số hộp cần = thương, còn dư thì cần thêm 1 hộp nữa.","Đếm chân gà, chó: thử giả sử tất cả đều là gà, rồi điều chỉnh dần."],
  vd:[{de:"Có 5 con gà và 3 con chó. Có tất cả bao nhiêu cái chân?",giai:["Chân gà: 2 × 5 = 10.","Chân chó: 4 × 3 = 12 (4 + 4 + 4).","Tất cả: 10 + 12 = <b>22</b> chân."]},{de:"Có 17 cái bánh, mỗi hộp xếp 5 cái. Cần ít nhất mấy hộp để xếp hết?",giai:["3 hộp xếp được 15 cái, còn dư 2 cái.","2 cái còn lại cần thêm 1 hộp: 3 + 1 = <b>4</b> hộp."]}],
  loi:["Xếp hộp quên hộp cho phần dư.","Nhân nhầm số nhóm với số trong mỗi nhóm khi viết đơn vị."],
  thu:"Phép nhân thử bằng cộng lặp lại; phép chia thử bằng nhân ngược lại."}},
{id:"khoangcach",ic:"🪚",ten:"Toán khoảng cách",mo:"Trồng cây · cưa gỗ · leo cầu thang · đồng hồ điểm chuông",gens:["n2_cay","n2_cua","n2_tang","m_interval","g_cuts","w_updown"],
 bai:{nd:"Đề có <b>trồng cây, cắm cờ, cưa gỗ, cắt dây, leo cầu thang, đánh trống, đồng hồ điểm chuông</b>: những vật đứng thành hàng và có khoảng cách giữa chúng.",
  bc:"Hãy để ý <b>điểm</b> và <b>khoảng</b>. 4 cây trồng thẳng hàng chỉ tạo ra <b>3 khoảng</b> ở giữa. Cưa gỗ thành 4 đoạn chỉ cần <b>3 nhát</b>. Đi từ tầng 1 lên tầng 4 chỉ qua <b>3 đoạn cầu thang</b>. Ta luôn tính theo số khoảng, rồi mới suy ra số điểm.",
  cl:["Tính <b>số khoảng</b> = độ dài : khoảng cách.","Đường thẳng, hai đầu có cây: số cây = số khoảng + 1.","Không trồng ở hai đầu: số cây = số khoảng − 1. Đường vòng tròn: số cây = số khoảng.","Cưa gỗ: số nhát = số đoạn − 1. Cầu thang: số đoạn = tầng trên − tầng dưới."],
  vd:[{de:"Đường dài 20 m, trồng cây hai đầu, cứ 5 m một cây. Trồng bao nhiêu cây?",giai:["Số khoảng: 20 : 5 = 4 khoảng.","Hai đầu có cây: 4 + 1 = <b>5</b> cây.","Vẽ: 🌳—🌳—🌳—🌳—🌳 có 5 cây, 4 khoảng."]},{de:"Cưa khúc gỗ thành 5 đoạn, mỗi nhát mất 2 phút. Mất bao lâu?",giai:["5 đoạn cần 5 − 1 = 4 nhát.","4 × 2 = <b>8 phút</b>."]}],
  loi:["Quên cây ở hai đầu (lấy luôn số khoảng làm số cây).","Cưa 5 đoạn mà tính 5 nhát.","Từ tầng 1 lên tầng 4 tính là 4 đoạn cầu thang."],
  thu:"Vẽ nhanh hình nhỏ (cây là chấm, khoảng là gạch) với số nhỏ để kiểm tra quy tắc."}},
{id:"hinhhoc",ic:"📐",ten:"Hình học: đếm hình, đường gấp khúc, lưới ô",mo:"Đếm hình tam giác, chữ nhật · chu vi · đường đi trên lưới",gens:["g_rect","g_square","g_fan","g_rects","g_dir","g_area","g_lshape","g_paths","g_sqgrid"],
 bai:{nd:"Đề cho <b>hình vẽ</b> và hỏi có bao nhiêu hình, độ dài đường gấp khúc, chu vi, hoặc có bao nhiêu đường đi.",
  bc:"Đếm hình dễ bị sót hoặc đếm trùng. Cách chắc chắn là <b>đếm có thứ tự</b>: đếm các hình đơn (1 mảnh) trước, rồi hình ghép 2 mảnh, 3 mảnh… Độ dài đường gấp khúc là tổng độ dài các đoạn thẳng.",
  cl:["Đánh số các mảnh nhỏ trong hình.","Đếm hình tạo bởi 1 mảnh, rồi 2 mảnh liền nhau, rồi 3 mảnh… cộng lại.","Hình quạt có n đoạn chia từ một đỉnh: số tam giác = 1 + 2 + … + n.","Chu vi = tổng độ dài các cạnh."],
  vd:[{de:"Một tam giác được chia bởi 2 đoạn thẳng từ đỉnh xuống đáy thành 3 tam giác nhỏ. Có tất cả bao nhiêu tam giác?",giai:["Tam giác 1 mảnh: 3.","Tam giác 2 mảnh: 2. Tam giác 3 mảnh: 1.","Tất cả: 3 + 2 + 1 = <b>6</b> tam giác."]},{de:"Đường gấp khúc gồm 3 đoạn dài 5 cm, 7 cm, 8 cm. Đường gấp khúc dài bao nhiêu?",giai:["5 + 7 + 8 = <b>20 cm</b>."]}],
  loi:["Chỉ đếm hình nhỏ, quên hình to ghép lại.","Đếm một hình hai lần."],
  thu:"Đếm lại theo một thứ tự khác (từ phải sang trái), hai lần phải ra cùng kết quả."}},
{id:"logic",ic:"🕵️",ten:"Suy luận logic",mo:"Xếp thứ tự · ai ở đâu · chắc chắn, có thể · bốc ít nhất",gens:["l_order","l_row","l_colors","l_fit","l_order2","l_pick","l_seats","l_sure","w_score"],
 bai:{nd:"Đề cho nhiều <b>câu gợi ý</b> (A cao hơn B, C không mặc áo xanh…) và hỏi ai, cái nào, thứ tự thế nào.",
  bc:"Mỗi gợi ý giúp <b>loại bỏ</b> một số khả năng. Cái gì chắc chắn trước thì điền trước, rồi dùng nó để suy ra cái tiếp theo, như giải ô chữ.",
  cl:["Kẻ <b>bảng</b> (người × màu, người × vị trí), đánh ✗ vào chỗ không thể.","Hàng nào chỉ còn một ô trống thì điền ✓, rồi gạch cột đó ở hàng khác.","Xếp thứ tự cao thấp: vẽ một cột, đặt từng người lên theo từng gợi ý.","Bốc ít nhất để chắc chắn: nghĩ đến trường hợp <b>xui nhất</b>."],
  vd:[{de:"An cao hơn Bình, Chi thấp hơn Bình. Ai thấp nhất?",giai:["Vẽ cột: An ở trên Bình.","Chi ở dưới Bình. Thứ tự: An, Bình, Chi.","Thấp nhất: <b>Chi</b>."]},{de:"Hộp có 3 bi đỏ và 3 bi xanh. Không nhìn, phải lấy ít nhất mấy viên để chắc chắn có 1 bi đỏ?",giai:["Xui nhất: 3 viên đầu đều là bi xanh.","Viên thứ 4 chắc chắn là đỏ: <b>4</b> viên."]}],
  loi:["Đoán ngay mà không kiểm tra hết các gợi ý.","Bài “chắc chắn” chỉ nghĩ trường hợp may mắn."],
  thu:"Đọc lại từng gợi ý, kiểm tra đáp án có đúng với tất cả không."}},
{id:"demdulieu",ic:"📊",ten:"Đếm, tổ hợp và dữ liệu",mo:"Lập số từ thẻ · bắt tay · số cách chọn · biểu đồ tranh",gens:["l_count","l_games","l_count2","l_tiles","l_league","l_race","l_coins","w_picto","w_award"],
 bai:{nd:"Đề hỏi <b>có bao nhiêu cách</b> (lập số, mặc đồ, xếp hàng, bắt tay), hoặc đọc <b>biểu đồ tranh, bảng số liệu</b>.",
  bc:"Muốn không sót không trùng, phải <b>liệt kê có thứ tự</b>. Ví dụ 3 áo và 2 quần: mỗi áo đi được với 2 quần, nên có 2 + 2 + 2 = 6 cách. Bắt tay: mỗi cặp chỉ bắt tay một lần.",
  cl:["Liệt kê theo thứ tự (chữ số hàng trăm bé đến lớn, hoặc áo 1, áo 2, áo 3…).","Chọn một áo và một quần: số cách = số áo × số quần.","Bắt tay n bạn: người thứ nhất bắt n − 1 cái, người thứ hai thêm n − 2 cái… cộng lại.","Biểu đồ tranh: đếm số hình, nhân với số mỗi hình biểu thị."],
  vd:[{de:"Có 4 bạn, mỗi bạn bắt tay mỗi bạn khác một lần. Có bao nhiêu cái bắt tay?",giai:["Bạn 1 bắt tay 3 bạn còn lại: 3.","Bạn 2 bắt tay thêm 2 bạn (đã bắt với bạn 1): 2. Bạn 3 thêm 1.","3 + 2 + 1 = <b>6</b> cái bắt tay."]},{de:"Dùng các thẻ 1, 2, 3 lập được bao nhiêu số có hai chữ số khác nhau?",giai:["Chục là 1: 12, 13. Chục là 2: 21, 23. Chục là 3: 31, 32.","Có <b>6</b> số."]}],
  loi:["Đếm bắt tay hai lần cho mỗi cặp (A với B và B với A).","Liệt kê lộn xộn nên sót."],
  thu:"Liệt kê lại bằng một thứ tự khác, đếm lại."}}
];
window.TNC_LV={grade:2,TOPICS:T};
})();
