/* ===== TOÁN NÂNG CAO LỚP 2 (Anh Phong) — anh chốt 19/12/2026 =====
   13 chuyên đề bồi dưỡng theo vòng. Mỗi chuyên đề: bài giảng nằm ở giang-tnc2.js, các dạng sinh câu (gens: mã trong tnc-goc.js và dạng mới n2_ ở dưới).
   Dạng mới trả thêm steps: [[chữ trước ô, đáp án, chữ sau ô], …] để bé điền từng bước (Nâng cao, Học sinh giỏi).
   Chỉ NỐI THÊM chuyên đề / dạng vào cuối, không đổi mã đã có (tiến độ lưu theo mã chuyên đề). */
(function(){
const {def,G}=window.TNC_GEN;
const TEN=["An","Bình","Mai","Lan","Nam","Hà","Minh","Hoa","Tùng","Linh","Khoa","Ngọc","Dũng","Thảo","Hùng","Cúc"];
const two=r=>{const a=r.pick(TEN);let b=r.pick(TEN);while(b===a)b=r.pick(TEN);return [a,b]};
const DS=(r,stm,ok,why)=>{const o=r.ch(.5)?["Đúng","Sai"]:["Đúng","Sai"];return {vi:stm+" Đúng hay sai?",ans:ok?"Đúng":"Sai",dis:[ok?"Sai":"Đúng"],nonum:true,sol:why}};

/* ---------- Dạng mới: Toán khoảng cách ---------- */
def("n2_cay","K","Trồng cây, cắm cờ trên đường thẳng","Planting trees",(r,lv)=>{
 const d0=r.pick([2,5,10]),k=r.int(3,lv==1?6:9),vat=r.pick([["cây","trồng cây"],["lá cờ","cắm cờ"],["cột đèn","dựng cột đèn"]]),d=vat[0]==="cột đèn"?10:d0,L=d*k;/* cột đèn không dựng cách nhau 2 m */
 if(lv==1)return{vi:`Một con đường dài ${L} m. Người ta ${vat[1]} dọc đường, hai đầu đường đều có ${vat[0]}, hai ${vat[0]} liền nhau cách nhau ${d} m. Có tất cả bao nhiêu ${vat[0]}?`,ans:k+1,u:vat[0],
  sol:[`Số khoảng cách: ${L} : ${d} = ${k} khoảng.`,`Hai đầu đều có ${vat[0]} nên số ${vat[0]} nhiều hơn số khoảng 1: ${k} + 1 = ${k+1} ${vat[0]}.`],
  steps:[["Số khoảng: ",k," khoảng"],[`Số ${vat[0]}: `,k+1,` ${vat[0]}`]]};
 if(lv==2){const t=r.pick([0,1]);return t?{vi:`Một con đường dài ${L} m. Người ta ${vat[1]} dọc đường, hai ${vat[0]} liền nhau cách nhau ${d} m, nhưng KHÔNG ${vat[1].split(" ")[0]} ở hai đầu đường. Có bao nhiêu ${vat[0]}?`,ans:k-1,u:vat[0],
   sol:[`Số khoảng cách: ${L} : ${d} = ${k} khoảng.`,`Hai đầu không có ${vat[0]} nên số ${vat[0]} ít hơn số khoảng 1: ${k} − 1 = ${k-1}.`],steps:[["Số khoảng: ",k," khoảng"],[`Số ${vat[0]}: `,k-1,` ${vat[0]}`]]}
  :{vi:`Có ${k+1} ${vat[0]} ${vat[1].split(" ")[0]} thẳng hàng, ${vat[0]} đầu ở đầu đường, ${vat[0]} cuối ở cuối đường. Hai ${vat[0]} liền nhau cách nhau ${d} m. Con đường dài bao nhiêu mét?`,ans:L,u:"m",
   sol:[`${k+1} ${vat[0]} tạo ra ${k+1} − 1 = ${k} khoảng.`,`Độ dài: ${k} × ${d} = ${L} m.`],steps:[["Số khoảng: ",k," khoảng"],["Độ dài đường: ",L," m"]]}}
 const t=r.pick([0,1]);if(t)return{vi:`Một con đường dài ${L} m được trồng cây ở hai bên. Mỗi bên trồng một hàng cây, hai đầu đường đều có cây, hai cây liền nhau cách nhau ${d} m. Cả hai bên đường trồng bao nhiêu cây?`,ans:2*(k+1),u:"cây",
  sol:[`Một bên: ${L} : ${d} = ${k} khoảng → ${k} + 1 = ${k+1} cây.`,`Hai bên: ${k+1} + ${k+1} = ${2*(k+1)} cây.`],steps:[["Số khoảng một bên: ",k," khoảng"],["Số cây một bên: ",k+1," cây"],["Cả hai bên: ",2*(k+1)," cây"]]};
 return{vi:`Con đường vòng quanh một cái ao hình tròn dài ${L} m. Người ta trồng cây dọc con đường đó, hai cây liền nhau cách nhau ${d} m. Trồng được bao nhiêu cây?`,ans:k,u:"cây",
  sol:[`Số khoảng: ${L} : ${d} = ${k} khoảng.`,`Đường khép kín (vòng tròn) thì cây đầu cũng là cây cuối, nên số cây BẰNG số khoảng: ${k} cây.`],steps:[["Số khoảng: ",k," khoảng"],["Số cây: ",k," cây"]]}},
 "Đường thẳng, hai đầu có cây: cây = khoảng + 1. Không trồng hai đầu: cây = khoảng − 1. Đường vòng tròn: cây = khoảng.");
def("n2_cua","K","Cưa gỗ, cắt dây: số nhát và thời gian","Cutting",(r,lv)=>{
 const n=r.int(3,lv==1?8:10),t=r.pick([2,5]),vat0=r.pick([["khúc gỗ","cưa","nhát cưa","đoạn"],["sợi dây","cắt","nhát cắt","đoạn"],["thanh sắt","cưa","nhát cưa","đoạn"]]),vat=lv>1&&vat0[1]==="cắt"?["cây tre","cưa","nhát cưa","đoạn"]:vat0;/* cắt một nhát dây không thể mất mấy phút */
 if(lv==1){if(r.ch(.35)){const ok=r.ch(.5),m=ok?n-1:n;return DS(r,`“${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} thì cần ${m} ${vat[2]}.”`,ok,[`Mỗi ${vat[2]} chỉ tạo thêm 1 ${vat[3]}: 1 nhát → 2 ${vat[3]}, 2 nhát → 3 ${vat[3]}…`,`${n} ${vat[3]} cần ${n} − 1 = ${n-1} nhát. Câu này ${ok?"đúng":"sai"}.`])}
  return{vi:`Bố ${vat[1]} một ${vat[0]} thành ${n} ${vat[3]}. Bố phải ${vat[1]} bao nhiêu ${vat[2]}?`,ans:n-1,u:"nhát",sol:[`1 nhát được 2 ${vat[3]}, 2 nhát được 3 ${vat[3]}: số ${vat[3]} luôn hơn số nhát 1.`,`Số nhát: ${n} − 1 = ${n-1} nhát.`]}}
 if(lv==2)return{vi:`Mỗi ${vat[2]} mất ${t} phút. ${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} mất bao nhiêu phút?`,ans:(n-1)*t,u:"phút",
  sol:[`Số nhát: ${n} − 1 = ${n-1} nhát.`,`Thời gian: ${n-1} × ${t} = ${(n-1)*t} phút.`],steps:[["Số nhát: ",n-1," nhát"],["Thời gian: ",(n-1)*t," phút"]]};
 const rr=r.pick([1,2]);return{vi:`Mỗi ${vat[2]} mất ${t} phút, giữa hai nhát bố nghỉ ${rr} phút. ${vat[1][0].toUpperCase()+vat[1].slice(1)} một ${vat[0]} thành ${n} ${vat[3]} mất bao nhiêu phút (tính từ nhát đầu đến hết nhát cuối)?`,ans:(n-1)*t+(n-2)*rr,u:"phút",
  sol:[`Số nhát: ${n} − 1 = ${n-1}. Thời gian cưa: ${n-1} × ${t} = ${(n-1)*t} phút.`,`Số lần nghỉ (nằm GIỮA các nhát): ${n-1} − 1 = ${n-2} lần → ${n-2} × ${rr} = ${(n-2)*rr} phút.`,`Tổng: ${(n-1)*t} + ${(n-2)*rr} = ${(n-1)*t+(n-2)*rr} phút.`],
  steps:[["Số nhát: ",n-1," nhát"],["Thời gian cưa: ",(n-1)*t," phút"],["Số lần nghỉ: ",n-2," lần"],["Tổng thời gian: ",(n-1)*t+(n-2)*rr," phút"]]}},
 "Số nhát = số đoạn − 1. Số lần nghỉ giữa các nhát = số nhát − 1.");
def("n2_tang","K","Leo cầu thang, đánh trống, đồng hồ điểm","Stairs",(r,lv)=>{
 if(lv==1){const b=r.int(3,6),s=r.pick([10,12,20]);return{vi:`Mỗi tầng cầu thang có ${s} bậc. Từ tầng 1 lên tầng ${b}, bạn phải leo bao nhiêu bậc?`,ans:(b-1)*s,u:"bậc",sol:[`Từ tầng 1 lên tầng ${b} chỉ phải leo ${b} − 1 = ${b-1} đoạn cầu thang (tầng 1 đã đứng sẵn).`,`Số bậc: ${b-1} × ${s} = ${(b-1)*s} bậc.`]}}
 if(lv==2){const p=r.pick([2,5]),a=1,b=a+p,per=r.pick([5,10,20]),T=p*per,c=r.int(2,4),dd=c+r.pick([2,3,4]);
  return{vi:`Bạn Hà đi bộ từ tầng 1 lên tầng ${b} hết ${T} giây. Đi đều như vậy, từ tầng ${c} lên tầng ${dd} hết bao nhiêu giây?`,ans:(dd-c)*per,u:"giây",
   sol:[`Từ tầng 1 lên tầng ${b} có ${b} − 1 = ${p} đoạn cầu thang. Mỗi đoạn: ${T} : ${p} = ${per} giây.`,`Từ tầng ${c} lên tầng ${dd}: ${dd} − ${c} = ${dd-c} đoạn → ${dd-c} × ${per} = ${(dd-c)*per} giây.`],steps:[["Số đoạn từ tầng 1 lên tầng "+b+": ",p," đoạn"],["Mỗi đoạn hết: ",per," giây"],[`Từ tầng ${c} lên tầng ${dd}: `,(dd-c)*per," giây"]]}}
 const n=r.pick([3,6]),g=r.pick([2,5]),T=(n-1)*g,m=r.int(n+1,n+5);
 return{vi:`Đồng hồ điểm ${n} tiếng chuông hết ${T} giây (hai tiếng liền nhau cách đều nhau). Đồng hồ điểm ${m} tiếng chuông hết bao nhiêu giây?`,ans:(m-1)*g,u:"giây",
  sol:[`${n} tiếng chuông có ${n} − 1 = ${n-1} khoảng nghỉ giữa các tiếng. Mỗi khoảng: ${T} : ${n-1} = ${g} giây.`,`${m} tiếng có ${m-1} khoảng: ${m-1} × ${g} = ${(m-1)*g} giây.`],steps:[["Số khoảng khi điểm "+n+" tiếng: ",n-1," khoảng"],["Mỗi khoảng: ",g," giây"],[`Điểm ${m} tiếng hết: `,(m-1)*g," giây"]]}},
 "Đếm KHOẢNG chứ không đếm điểm: lên tầng 4 từ tầng 1 chỉ có 3 đoạn cầu thang.");

/* ---------- Dạng mới 22/12/2026: đường gấp khúc (có hình) ---------- */
def("n2_gk","G","Độ dài đường gấp khúc","Broken lines",(r,lv)=>{
 const X=[24,96,186,262],Y=r.pick([[96,30,92,34],[34,96,40,90],[90,44,98,28]]),N="ABCD";
 const ve=(L,n)=>{let s=`<path d="M${X.slice(0,n+1).map((x,i)=>x+" "+Y[i]).join("L")}" class="ln" style="fill:none;stroke-width:4"/>`;
  for(let i=0;i<=n;i++)s+=`<circle cx="${X[i]}" cy="${Y[i]}" r="5" class="pt"/><text x="${X[i]+(i===n?15:0)}" y="${Y[i]+(i===n?0:Y[i]>60?20:-14)}" class="tx" text-anchor="middle" dominant-baseline="middle">${N[i]}</text>`;
  for(let i=0;i<n;i++){const mx=(X[i]+X[i+1])/2,my=(Y[i]+Y[i+1])/2,len=Math.hypot(X[i+1]-X[i],Y[i+1]-Y[i]),z=(i?-1:1)*(Y[0]>Y[1]?1:-1),dx=z*(Y[i+1]-Y[i])/len,dy=-z*(X[i+1]-X[i])/len;s+=`<text x="${(mx+dx*30).toFixed(1)}" y="${(my+dy*16).toFixed(1)}" class="tx" style="font-size:13.5px" text-anchor="middle" dominant-baseline="middle">${L[i]}</text>`}
  return `<svg class="qfig" viewBox="-6 0 304 128" style="max-width:340px" role="img" aria-label="Hình đường gấp khúc">${s}</svg>`};
 if(lv==1){const L=[r.int(2,9),r.int(2,9),r.int(2,9)],S=L[0]+L[1]+L[2];return{u:"cm",figd:{k:"svg",s:ve(L.map(x=>x+" cm"),3)},vi:"Đường gấp khúc ABCD dài bao nhiêu xăng-ti-mét?",ans:S,dis:[L[0]+L[1],S+1,S-1,S+10],sol:["Đường gấp khúc có 3 đoạn: AB, BC, CD.",`${L.join(" + ")} = ${S} cm.`]}}
 if(lv==2){const L=[r.int(5,25),r.int(5,25),r.int(5,25)],S=L[0]+L[1]+L[2],k=r.int(0,2),D=["AB","BC","CD"],o=[0,1,2].filter(i=>i!==k);
  return{u:"cm",figd:{k:"svg",s:ve(L.map((x,i)=>i===k?"?":x+" cm"),3)},vi:`Đường gấp khúc ABCD dài ${S} cm. Đoạn ${D[k]} dài bao nhiêu xăng-ti-mét?`,ans:L[k],dis:[S-L[o[0]],S-L[o[1]],L[k]+10,L[k]+1],sol:[`Hai đoạn đã biết: ${L[o[0]]} + ${L[o[1]]} = ${L[o[0]]+L[o[1]]} cm.`,`Đoạn ${D[k]}: ${S} − ${L[o[0]]+L[o[1]]} = ${L[k]} cm.`],steps:[["Hai đoạn đã biết: ",L[o[0]]+L[o[1]]," cm"],[`Đoạn ${D[k]}: `,L[k]," cm"]]}}
 const a=r.int(8,20),b=a+r.int(2,6),c=b+r.int(2,6),S=a+b+c;/* đoạn sau dài hơn đoạn trước */
 return{u:"cm",figd:{k:"svg",s:ve([a+" cm","?","?"],3)},vi:`Đường gấp khúc ABCD có đoạn AB dài ${a} cm. Đoạn BC dài hơn đoạn AB ${b-a} cm. Đoạn CD dài hơn đoạn BC ${c-b} cm. Đường gấp khúc dài bao nhiêu xăng-ti-mét?`,ans:S,dis:[a+b,a+(b-a)+(c-b),S-a,S+10],
  sol:[`Đoạn BC: ${a} + ${b-a} = ${b} cm.`,`Đoạn CD: ${b} + ${c-b} = ${c} cm.`,`Cả đường: ${a} + ${b} + ${c} = ${S} cm.`],steps:[["Đoạn BC: ",b," cm"],["Đoạn CD: ",c," cm"],["Cả đường: ",S," cm"]]}},
 "Cộng tất cả các đoạn. Thiếu một đoạn thì lấy cả đường trừ đi các đoạn đã biết.");

/* ---------- Dạng mới: Bài toán về tuổi ---------- */
def("n2_tuoi","T","Hiệu số tuổi không đổi","Age difference",(r,lv)=>{
 const [a,b]=two(r),x=r.int(5,9),h=r.int(2,6);
 if(lv==1){const n=r.int(2,9);return{vi:`Năm nay ${a} ${x} tuổi, anh của ${a} ${x+h} tuổi. Hỏi ${n} năm nữa anh hơn ${a} bao nhiêu tuổi?`,ans:h,u:"tuổi",
  sol:[`Năm nay anh hơn ${a}: ${x+h} − ${x} = ${h} tuổi.`,`Mỗi năm cả hai cùng thêm 1 tuổi, nên anh luôn hơn ${a} đúng ${h} tuổi, ${n} năm nữa cũng vậy.`]}}
 if(lv==2){const c={Nam:"Nga",Tùng:"Thu",Khoa:"Vân",Dũng:"Yến",Hùng:"Hương"}[b]||b;return{vi:`Năm nay ${a} ${x} tuổi, chị ${c} ${x+h} tuổi. Khi ${a} bằng tuổi chị ${c} hiện nay thì chị ${c} bao nhiêu tuổi?`,ans:x+2*h,u:"tuổi",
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
  sol:[`Cho để hai bạn bằng nhau trước: ${H} : 2 = ${H/2} ${vat}.`,`Từ lúc bằng nhau, muốn ${b} hơn ${z} thì cho thêm ${z} : 2 = ${z/2} ${vat}.`,`Tổng số đã cho: ${H/2} + ${z/2} = ${x} ${vat}.`],
  steps:[["Cho để bằng nhau: ",H/2," "+vat],[`Cho thêm để ${b} hơn ${z}: `,z/2," "+vat],["Tổng số đã cho: ",x," "+vat]]}},
 "Cho đi 1 thì khoảng cách giữa hai bạn thay đổi 2 (người cho bớt 1, người nhận thêm 1).");
def("n2_hon","W","Nhiều hơn, ít hơn qua nhiều bước","More or less",(r,lv)=>{
 const [a,b]=two(r),vat=r.pick(["quả táo","con tem","cái bút","viên bi"]),x=r.int(20,60),h=r.int(5,19);
 if(lv==1)return r.ch(.5)?{vi:`${a} có ${x} ${vat}, ${b} có nhiều hơn ${a} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x+h,u:vat,sol:[`“Nhiều hơn” thì cộng: ${x} + ${h} = ${x+h} ${vat}.`]}:{vi:`${a} có ${x+h} ${vat}, ${a} có nhiều hơn ${b} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x,u:vat,sol:[`${a} nhiều hơn ${b} nghĩa là ${b} ít hơn ${a} ${h}.`,`${b}: ${x+h} − ${h} = ${x} ${vat}. (Bẫy: thấy chữ “nhiều hơn” mà cộng là sai!)`]};
 if(lv==2){return{vi:`${a} có ${x} ${vat}, ${b} có ít hơn ${a} ${h} ${vat}. Hỏi cả hai bạn có bao nhiêu ${vat}?`,ans:2*x-h,u:vat,sol:[`${b}: ${x} − ${h} = ${x-h} ${vat}.`,`Cả hai: ${x} + ${x-h} = ${2*x-h} ${vat}.`],steps:[[`${b} có: `,x-h," "+vat],["Cả hai có: ",2*x-h," "+vat]]}}
 const k=r.int(4,12);if(x-k-h<3)return G.n2_hon.f(r,lv);return{vi:`${a} có ${x} ${vat}. ${a} cho em trai ${k} ${vat} thì ${a} còn nhiều hơn ${b} ${h} ${vat}. Hỏi ${b} có bao nhiêu ${vat}?`,ans:x-k-h,u:vat,sol:[`Sau khi cho, ${a} còn: ${x} − ${k} = ${x-k} ${vat}.`,`${b} ít hơn số đó ${h}: ${x-k} − ${h} = ${x-k-h} ${vat}.`],steps:[[`${a} còn: `,x-k," "+vat],[`${b} có: `,x-k-h," "+vat]]}},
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
 if(lv==2){const a=r.int(2,9),b0=r.int(11,95),b=b0===a*10?b0+5:b0;const big=a*100>b*10;return{vi:`Đoạn dây thứ nhất dài ${a} m, đoạn dây thứ hai dài ${b} dm. Đoạn dây nào dài hơn và dài hơn bao nhiêu xăng-ti-mét?`,ans:Math.abs(a*100-b*10),u:"cm",
  sol:[`Đổi cùng đơn vị cm: ${a} m = ${a*100} cm; ${b} dm = ${b*10} cm.`,`${big?"Đoạn thứ nhất":"Đoạn thứ hai"} dài hơn: ${Math.max(a*100,b*10)} − ${Math.min(a*100,b*10)} = ${Math.abs(a*100-b*10)} cm.`],steps:[[`${a} m = `,a*100," cm"],[`${b} dm = `,b*10," cm"],["Dài hơn: ",Math.abs(a*100-b*10)," cm"]]}}
 const p=r.int(2,5),q=r.int(11,p*10-4);return{vi:`Một sợi dây dài ${p} m. Bạn Lan cắt đi ${q} dm. Sợi dây còn lại dài bao nhiêu đề-xi-mét?`,ans:p*10-q,u:"dm",sol:[`Đổi: ${p} m = ${p*10} dm.`,`Còn lại: ${p*10} − ${q} = ${p*10-q} dm.`],steps:[[`${p} m = `,p*10," dm"],["Còn lại: ",p*10-q," dm"]]}},
 "1 m = 10 dm = 100 cm; 1 dm = 10 cm. Muốn so sánh hay cộng trừ phải đổi về cùng một đơn vị.");

/* ---------- Dạng mới: Điền dấu, tính nhanh ---------- */
def("n2_dau","C","Điền dấu + hoặc − cho đúng","Signs",(r,lv)=>{
 const n=lv==1?3:4,ns=Array.from({length:n},()=>r.int(lv==1?2:5,lv==3?60:30));const ops=[];for(let i=1;i<n;i++)ops.push(r.ch(.5)?"+":"−");
 let v=ns[0];ops.forEach((o,i)=>v=v<0?v:o=="+"?v+ns[i+1]:v-ns[i+1]);if(v<0)return G.n2_dau.f(r,lv);/* bước giữa cũng không âm */
 const all=[];const rec=(i,cur,acc)=>{if(i==n){all.push([acc.slice(),cur]);return}["+","−"].forEach(o=>{acc.push(o);rec(i+1,o=="+"?cur+ns[i]:cur-ns[i],acc);acc.pop()})};rec(1,ns[0],[]);
 if(all.filter(x=>x[1]===v).length>1)return G.n2_dau.f(r,lv);
 const fmt=o=>ns.map((x,i)=>i?o[i-1]+" "+x:String(x)).join(" ");
 const dis=all.filter(x=>x[1]!==v).map(x=>x[0].join("  "));
 return{vi:`Điền dấu + hoặc − vào chỗ trống cho đúng: ${ns.join(" ☐ ")} = ${v}. Chọn các dấu theo thứ tự từ trái sang phải.`,ans:ops.join("  "),dis:r.shuffle(dis).slice(0,3),nonum:true,
  sol:[`Thử: ${fmt(ops)} = ${v} ✓.`,"Mẹo: kết quả bé hơn số đầu thì phải có dấu trừ; lớn hơn số đầu thì phải có dấu cộng."]}},"Thử từng cách, tính từ trái sang phải. Kết quả nhỏ thì có dấu trừ.");
def("n2_tron","C","Tính nhanh bằng cách thêm bớt cho tròn","Round numbers",(r,lv)=>{
 if(lv==1){const a=r.int(2,8)*10+9,b=r.int(11,59);return{vi:`Tính nhanh: ${a} + ${b}`,ans:a+b,sol:[`${a} gần ${a+1}: ${a} + ${b} = ${a+1} + ${b} − 1.`,`= ${a+1+b} − 1 = ${a+b}.`]}}
 if(lv==2){const a=r.int(1,7)*100+99,b=r.int(101,Math.min(399,1000-a));/* tổng không quá 1000 */return{vi:`Tính nhanh: ${a} + ${b}`,ans:a+b,sol:[`Lấy 1 từ ${b} cho ${a}: ${a} + 1 = ${a+1}; ${b} − 1 = ${b-1}.`,`${a+1} + ${b-1} = ${a+b}.`],steps:[[`${a} + 1 = `,a+1,""],[`${b} − 1 = `,b-1,""],["Kết quả: ",a+b,""]]}}
 const k=r.int(3,6),base=r.int(2,5)*10;const L=Array.from({length:k},(_,i)=>base+(i%2?-(i+1):i+1));const s=L.reduce((x,y)=>x+y,0),tg=A=>A.length>1?`${A.join(" + ")} = ${A.reduce((x,y)=>x+y,0)}`:A[0],du=L.filter(x=>x>base).map(x=>x-base),th=L.filter(x=>x<base).map(x=>base-x);
 return{vi:`Tính nhanh: ${L.join(" + ")}`,ans:s,sol:[`Các số đều gần ${base}: ${L.map(x=>x>base?`${base} + ${x-base}`:x<base?`${base} − ${base-x}`:base).join("; ")}.`,`${k} lần ${base} là ${k*base}. Phần thừa: ${tg(du)}. Phần thiếu: ${tg(th)}.`,`${k*base} + ${du.reduce((x,y)=>x+y,0)} − ${th.reduce((x,y)=>x+y,0)} = ${s}.`]}},
 "Số gần tròn chục, tròn trăm (19, 99, 199…): thêm cho tròn rồi bớt lại đúng phần đã thêm.");
const T=[
{id:"cauto",hk2:1,ic:"🔢",ten:"Cấu tạo số, so sánh, chẵn lẻ",mo:"Trăm, chục, đơn vị · lập số · số chẵn lẻ · đếm chữ số",gens:["n_place","n_value","n_order","n_form","n_digitsum","n_cmpdigit","n_oddeven","n_tensones","n_between","n_digitcount","n_special","n_plus8","n_hasdigit","n_reverse","n_missdig"]},
{id:"tinhnhanh",ic:"⚡",ten:"Tính nhanh, tính nhẩm",mo:"Gom tròn chục, tròn trăm · thêm bớt cho tròn · tổng dãy",gens:["c_comp","c_pair","c_chain","c_consec","c_sumchange","c_diffchange","n2_tron"]},
{id:"timso",ic:"🧩",ten:"Tìm số chưa biết, điền dấu, ô số kì diệu",mo:"Tìm số trong ô trống · tính ngược · điền dấu · ô vuông kì diệu",gens:["c_missing","c_backward","c_sumdiff","c_shapes","c_cards","c_magic","c_sumdiff2","n2_dau"]},
{id:"quyluat",ic:"🔁",ten:"Dãy số và quy luật",mo:"Dãy cộng trừ đều · dãy lặp lại · que diêm, dãy hình",gens:["p_arith","p_mult","p_letters","p_cycle","p_sticks","p_cyclecount","p_cyclecount2"]},
{id:"honkem",ic:"⚖️",ten:"Nhiều hơn, ít hơn, cho và bớt",mo:"Hơn kém · cho để bằng nhau · mỗi tuần thêm bao giờ bằng",gens:["w_chain","w_give","w_remove","w_catch","w_give2","w_ratio","n2_cho","n2_hon"]},
{id:"tuoi",ic:"🎂",ten:"Bài toán về tuổi",mo:"Hiệu số tuổi không đổi · tổng tuổi tăng theo năm",gens:["w_age","n2_tuoi","n2_tuoi2"]},
{id:"thoigian",ic:"⏰",ten:"Thời gian: giờ, ngày, tuần, lịch",mo:"Xem đồng hồ · khoảng thời gian · thứ trong tuần · tờ lịch",gens:["w_dur","w_clock","w_cal","w_cal2","w_clock2"]},
{id:"doluong",hk2:1,ic:"📏",ten:"Đo lường và tiền Việt Nam",mo:"m, dm, cm · kg, lít · trả tiền, tiền thừa",gens:["w_units","w_money","w_steps","g_rope","n2_tien","n2_do"]},
{id:"nhanchia",hk2:1,ic:"✖️",ten:"Phép nhân, phép chia, chia nhóm",mo:"Bảng 2, 5 · chia đều · đếm chân con vật · đổi vỏ chai",gens:["m_groups","m_legs","m_pack","m_exchange","m_share","w_trips"]},
{id:"khoangcach",hk2:1,ic:"🪚",ten:"Toán khoảng cách",mo:"Trồng cây · cưa gỗ · leo cầu thang · đồng hồ điểm chuông",gens:["n2_cay","n2_cua","n2_tang","m_interval","g_cuts","w_updown"]},
{id:"hinhhoc",ic:"📐",ten:"Hình học: đếm hình, đường gấp khúc, lưới ô",mo:"Đếm hình tam giác, chữ nhật · chu vi · đường đi trên lưới",gens:["g_rect","g_square","g_fan","g_rects","g_dir","g_area","g_lshape","g_paths","g_sqgrid","n2_gk"],gl:{1:["n2_gk","g_fan","g_rects","g_dir","g_paths","g_sqgrid"]}/* 22/12/2026: chu vi, diện tích để từ mức Nâng cao (lớp 3 mới học) */},
{id:"logic",ic:"🕵️",ten:"Suy luận logic",mo:"Xếp thứ tự · ai ở đâu · chắc chắn, có thể · bốc ít nhất",gens:["l_order","l_row","l_colors","l_fit","l_order2","l_pick","l_seats","l_sure","w_score"]},
{id:"demdulieu",ic:"📊",ten:"Đếm, tổ hợp và dữ liệu",mo:"Lập số từ thẻ · bắt tay · số cách chọn · biểu đồ tranh",gens:["l_count","l_games","l_count2","l_tiles","l_league","l_race","l_coins","w_picto","w_award"]}
];
/* 31/12/2026 (anh chọn): dau = học trước hết; hk2 = "học trước", phần lớp 2 học ở kì 2 hoặc lớp 3 (số có ba chữ số, mét, nhân chia), xếp sau cùng */
window.TNC_LV={grade:2,TOPICS:T,dau:["logic","honkem","quyluat"]};
})();
