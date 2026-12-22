/* ===== TOÁN NÂNG CAO LỚP 6 (Thanh Nghị) — anh chốt 19/12/2026 =====
   14 chuyên đề bồi dưỡng theo vòng, bám SGK Toán 6 Kết nối tri thức (chuyên đề HK2 ghi "học trước").
   Mỗi chuyên đề: bài giảng 6 bước (bai), các dạng sinh câu (gens: mã t6_ trong tnc-goc.js và dạng mới n6_ ở dưới).
   steps: [[chữ trước ô, đáp án, chữ sau ô], …] để điền lời giải từng bước (Nâng cao, Học sinh giỏi).
   Chỉ NỐI THÊM chuyên đề / dạng vào cuối, không đổi mã đã có. */
(function(){
const {def,G}=window.TNC_GEN;
const TEN=["An","Bình","Mai","Lan","Nam","Hà","Minh","Hoa","Tùng","Linh","Khoa","Ngọc","Dũng","Thảo","Hùng","Quân","Vy","Phúc"];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const d=gcd(p,q)||1;p/=d;q/=d;return q==1?String(p):`${p}/${q}`};
const sup=n=>String(n).replace(/\d/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[d]);
const ng=n=>n<0?"(−"+(-n)+")":String(n);           /* số âm trong biểu thức có ngoặc */
const sn=n=>n<0?"−"+(-n):String(n);
const DS=(stm,ok,why)=>({vi:stm+" Đúng hay sai?",ans:ok?"Đúng":"Sai",dis:[ok?"Sai":"Đúng"],nonum:true,sol:why});
const dsum=n=>String(n).split("").reduce((s,d)=>s+ +d,0);

/* ---------- Tập hợp, số tự nhiên ---------- */
def("n6_tap","N","Số phần tử của tập hợp","Sets",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const a=r.int(3,40),b=a+r.int(8,40);return{vi:`Cho tập hợp A = {x ∈ ℕ | ${a} ≤ x < ${b}}. Tập hợp A có bao nhiêu phần tử?`,ans:b-a,sol:[`A gồm các số ${a}, ${a+1}, …, ${b-1} (không lấy ${b} vì x < ${b}).`,`Số phần tử: ${b-1} − ${a} + 1 = ${b-a}.`]}}
  const a=2*r.int(2,20),b=a+2*r.int(6,30);return{vi:`Tập hợp B gồm các số tự nhiên chẵn từ ${a} đến ${b}. B có bao nhiêu phần tử?`,ans:(b-a)/2+1,sol:[`Các số chẵn liền nhau cách nhau 2 đơn vị.`,`Số phần tử: (${b} − ${a}) : 2 + 1 = ${(b-a)/2+1}.`]}}
 if(lv==2){const k=r.pick([3,4,6,7,8,9,11,12,13]),dg=r.pick([2,3]);const lo=dg==2?10:100,hi=dg==2?99:999;const f=Math.ceil(lo/k)*k,l=Math.floor(hi/k)*k,n=(l-f)/k+1;
  return{vi:`Tập hợp C gồm các số tự nhiên có ${dg} chữ số và chia hết cho ${k}. C có bao nhiêu phần tử?`,ans:n,sol:[`Số nhỏ nhất có ${dg} chữ số chia hết cho ${k}: ${f}. Số lớn nhất: ${l}.`,`Các số cách đều ${k} đơn vị nên có (${l} − ${f}) : ${k} + 1 = ${n} số.`],steps:[["Số nhỏ nhất: ",f,""],["Số lớn nhất: ",l,""],["Số phần tử: ",n,""]]}}
 const s=r.int(4,15),L=[];for(let x=10;x<=99;x++)if(dsum(x)===s)L.push(x);
 if(r.ch(.5))return{vi:`Tập hợp D gồm các số tự nhiên có hai chữ số mà tổng hai chữ số bằng ${s}. D có bao nhiêu phần tử?`,ans:L.length,sol:[`Chữ số hàng chục a từ 1 đến 9, chữ số hàng đơn vị b = ${s} − a phải từ 0 đến 9.`,`Liệt kê: ${L.join(", ")}.`,`Có ${L.length} phần tử.`]};
 const d=r.int(1,6),M=[];for(let x=10;x<=99;x++){const a=Math.floor(x/10),b=x%10;if(a-b===d)M.push(x)}
 return{vi:`Tập hợp E gồm các số có hai chữ số mà chữ số hàng chục lớn hơn chữ số hàng đơn vị đúng ${d} đơn vị. E có bao nhiêu phần tử?`,ans:M.length,sol:[`Hàng đơn vị b từ 0, hàng chục a = b + ${d} phải không quá 9.`,`Liệt kê: ${M.join(", ")}.`,`Có ${M.length} phần tử.`]}},
 "Đếm phần tử của dãy cách đều: (số cuối − số đầu) : khoảng cách + 1. Chú ý dấu < hay ≤ ở hai đầu.");
const ROM=n=>{const v=[[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];let s="";for(const [a,c] of v)while(n>=a){s+=c;n-=a}return s};
def("n6_so","N","Ghi số tự nhiên, số La Mã, lập số","Numbers",(r,lv)=>{
 if(lv==1){const t=r.int(0,2);if(t==0){const n=r.int(3,5),big=r.ch(.5);const ds=big?[9,8,7,6,5].slice(0,n):[1,0,2,3,4].slice(0,n);const ans=+ds.join("");
   return{vi:`Số tự nhiên ${big?"lớn":"nhỏ"} nhất có ${n} chữ số khác nhau là số nào?`,ans,sol:big?[`Các chữ số khác nhau, muốn lớn nhất thì xếp chữ số lớn nhất ở hàng cao nhất: ${ds.join(", ")}.`,`Số cần tìm: ${ans}.`]:[`Chữ số đầu nhỏ nhất khác 0 là 1, sau đó là 0, rồi 2, 3, 4 …`,`Số cần tìm: ${ans}.`]}}
  if(t==1){const n=r.int(4,29);return{vi:`Số La Mã ${ROM(n)} có giá trị là bao nhiêu?`,ans:n,sol:[`I = 1, V = 5, X = 10. Chữ số nhỏ đứng TRƯỚC chữ số lớn thì trừ (IV = 4, IX = 9), đứng sau thì cộng.`,`${ROM(n)} = ${n}.`]}}
  const a=r.int(100,9000);return{vi:`Số tự nhiên liền sau của ${a} cộng với số tự nhiên liền trước của ${a} bằng bao nhiêu?`,ans:2*a,sol:[`Liền sau: ${a+1}; liền trước: ${a-1}.`,`${a+1} + ${a-1} = ${2*a}.`]}}
 if(lv==2){const t=r.int(0,1);if(t==0){const n=r.int(4,8);const ds=r.shuffle([0,1,2,3,4,5,6,7,8,9]).slice(0,4);const ok=ds.filter(d=>d).length;const mx=+ds.slice().sort((a,b)=>b-a).join(""),srt=ds.slice().sort((a,b)=>a-b);const mnD=srt[0]===0?[srt[1],0,srt[2],srt[3]]:srt;const mn=+mnD.join("");
   return{vi:`Dùng cả bốn chữ số ${ds.join(", ")} (mỗi chữ số một lần), hiệu của số lớn nhất và số nhỏ nhất có bốn chữ số lập được là bao nhiêu?`,ans:mx-mn,sol:[`Số lớn nhất: ${mx}.`,`Số nhỏ nhất: ${mn}${srt[0]===0?" (chữ số 0 không đứng đầu)":""}.`,`Hiệu: ${mx} − ${mn} = ${mx-mn}.`],steps:[["Số lớn nhất: ",mx,""],["Số nhỏ nhất: ",mn,""],["Hiệu: ",mx-mn,""]]}}
  const n=r.int(11,39);return{vi:`Viết số ${n} bằng số La Mã thì cần dùng bao nhiêu kí tự (I, V, X)?`,ans:ROM(n).length,sol:[`${n} = ${ROM(n)}.`,`Đếm kí tự: ${ROM(n).length}.`]}}
 const x=r.int(12,98),c=r.int(0,9),D=10*x+c-x;
 return{vi:`Viết thêm chữ số ${c} vào bên phải một số tự nhiên có hai chữ số thì được số mới lớn hơn số cũ ${D} đơn vị. Tìm số cũ.`,ans:x,sol:[`Gọi số cũ là A. Viết thêm ${c} bên phải được 10 × A + ${c}.`,`Số mới hơn số cũ: 10 × A + ${c} − A = 9 × A + ${c} = ${D}.`,`9 × A = ${D-c}, A = ${x}.`],steps:[["9 × A = ",D-c,""],["A = ",x,""]]}},
 "Viết thêm chữ số c vào bên phải số A thì được 10 × A + c. Số La Mã: I = 1, V = 5, X = 10.");

/* ---------- Lũy thừa, thứ tự phép tính ---------- */
def("n6_lt","A","Lũy thừa: nhân, chia, tìm số mũ, so sánh","Powers",(r,lv)=>{
 if(lv==1){const t=r.int(0,2),a=r.pick([2,3,5,7,10]);if(t==0){const m=r.int(2,9),n=r.int(2,9);return{vi:`Viết kết quả dưới dạng một lũy thừa: ${a}${sup(m)} · ${a}${sup(n)} = ${a}^? . Số mũ bằng bao nhiêu?`,ans:m+n,sol:[`Nhân hai lũy thừa cùng cơ số: giữ cơ số, CỘNG số mũ.`,`${m} + ${n} = ${m+n}, nên kết quả là ${a}${sup(m+n)}.`]}}
  if(t==1){const n=r.int(2,7),m=n+r.int(2,8);return{vi:`Viết kết quả dưới dạng một lũy thừa: ${a}${sup(m)} : ${a}${sup(n)} = ${a}^? . Số mũ bằng bao nhiêu?`,ans:m-n,sol:[`Chia hai lũy thừa cùng cơ số: giữ cơ số, TRỪ số mũ.`,`${m} − ${n} = ${m-n}, nên kết quả là ${a}${sup(m-n)}.`]}}
  const b=r.pick([[2,r.int(4,10)],[3,r.int(2,5)],[4,r.int(2,4)],[5,r.int(2,4)],[10,r.int(2,6)]]);const v=Math.pow(b[0],b[1]);return{vi:`Tính ${b[0]}${sup(b[1])}.`,ans:v,sol:[`${b[0]}${sup(b[1])} là tích của ${b[1]} thừa số ${b[0]}: ${Array(b[1]).fill(b[0]).join(" · ")} = ${v}.`]}}
 if(lv==2){const a=r.pick([2,3,5]),k=r.int(1,3),n=r.int(2,a==2?6:3);const P=Math.pow(a,k),V=Math.pow(a,n+k);const t=r.ch(.5);
  if(t)return{vi:`Tìm số tự nhiên n, biết ${a}${sup("n")} · ${P} = ${V}.`.replace(sup("n"),"ⁿ"),ans:n,sol:[`${P} = ${a}${sup(k)}, ${V} = ${a}${sup(n+k)}.`,`${a}ⁿ · ${a}${sup(k)} = ${a}${sup(n+k)} nên n + ${k} = ${n+k}, n = ${n}.`],steps:[[`${V} = ${a} mũ `,n+k,""],["n = ",n,""]]};
  const q=r.int(1,3),W=Math.pow(a,n+q);return{vi:`Tìm số tự nhiên n, biết ${a} mũ (n + ${q}) bằng ${W}.`,ans:n,sol:[`${W} = ${a}${sup(n+q)}.`,`n + ${q} = ${n+q}, nên n = ${n}.`],steps:[[`${W} = ${a} mũ `,n+q,""],["n = ",n,""]]}}
 const k=r.int(5,30),t=r.int(0,1);
 if(t==0){const o=["2"+sup(3*k)+" lớn hơn","3"+sup(2*k)+" lớn hơn","Hai số bằng nhau"];return{vi:`So sánh 2${sup(3*k)} và 3${sup(2*k)}.`,ans:o[1],dis:[o[0],o[2]],nonum:true,sol:[`2${sup(3*k)} = (2³)${sup(k)} = 8${sup(k)}; 3${sup(2*k)} = (3²)${sup(k)} = 9${sup(k)}.`,`Cùng số mũ ${k}, cơ số 8 < 9 nên 2${sup(3*k)} < 3${sup(2*k)}.`]}}
 const n=r.int(3,9),S=Math.pow(2,n+1)-1;return{vi:`Tính tổng 1 + 2 + 2² + 2³ + … + 2${sup(n)}.`,ans:S,sol:[`Đặt A = 1 + 2 + … + 2${sup(n)}. Nhân 2: 2A = 2 + 2² + … + 2${sup(n+1)}.`,`Lấy 2A − A: A = 2${sup(n+1)} − 1 = ${Math.pow(2,n+1)} − 1 = ${S}.`],steps:[[`2${sup(n+1)} = `,Math.pow(2,n+1),""],["A = ",S,""]]}},
 "aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ : aⁿ = aᵐ⁻ⁿ. So sánh lũy thừa: đưa về cùng cơ số hoặc cùng số mũ.");
def("n6_bt","A","Thứ tự thực hiện phép tính","Order of operations",(r,lv)=>{
 if(lv==1){const b=r.int(3,15),c=r.int(3,12),e=r.int(2,9),d=e*r.int(2,12),a=r.int(10,99);const v=a+b*c-d/e;
  return{vi:`Tính: ${a} + ${b} × ${c} − ${d} : ${e}`,ans:v,sol:[`Nhân, chia trước; cộng, trừ sau.`,`${b} × ${c} = ${b*c}; ${d} : ${e} = ${d/e}.`,`${a} + ${b*c} − ${d/e} = ${v}.`]}}
 if(lv==2){const a=r.int(2,9),b=r.int(1,9),c=r.int(2,9),d=r.int(2,9);const s=(a+b)*(a+b);if(s-c*d<0)return G.n6_bt.f(r,lv);const v=s-c*d;
  return{vi:`Tính: (${a} + ${b})² − ${c} × ${d}`,ans:v,sol:[`Trong ngoặc trước: ${a} + ${b} = ${a+b}.`,`Lũy thừa: ${a+b}² = ${s}. Nhân: ${c} × ${d} = ${c*d}.`,`${s} − ${c*d} = ${v}.`],steps:[["Trong ngoặc: ",a+b,""],["Bình phương: ",s,""],["Kết quả: ",v,""]]}}
 const c=r.int(2,6),d=r.int(1,c-1),q=(c-d)*(c-d),e=r.pick([2,3,4,5]),b=q+e*r.int(2,9),inner=b-q;if(inner%e)return G.n6_bt.f(r,lv);const a=inner/e+r.int(5,80),v=a-inner/e;
 return{vi:`Tính: ${a} − [${b} − (${c} − ${d})²] : ${e}`,ans:v,sol:[`Ngoặc tròn trước: ${c} − ${d} = ${c-d}; ${c-d}² = ${q}.`,`Ngoặc vuông: ${b} − ${q} = ${inner}.`,`Chia: ${inner} : ${e} = ${inner/e}. Cuối cùng ${a} − ${inner/e} = ${v}.`],steps:[["( ) ² = ",q,""],["[ ] = ",inner,""],["Kết quả: ",v,""]]}},
 "Thứ tự: ngoặc tròn ( ) → ngoặc vuông [ ] → ngoặc nhọn { }. Không ngoặc: lũy thừa → nhân, chia → cộng, trừ (từ trái sang phải).");

/* ---------- Tính nhanh ---------- */
def("n6_tn","A","Tính nhanh: tính chất phân phối, kết hợp","Smart calculation",(r,lv)=>{
 if(lv==1){const a=r.int(12,99),b=r.int(11,89),c=100-b;return{vi:`Tính nhanh: ${a} × ${b} + ${a} × ${c}`,ans:a*100,sol:[`Đặt ${a} làm thừa số chung: ${a} × (${b} + ${c}).`,`= ${a} × 100 = ${a*100}.`],steps:[["Trong ngoặc: ",100,""],["Kết quả: ",a*100,""]]}}
 if(lv==2){if(r.ch(.5)){const a=r.int(12,99),c=r.int(11,60),b=c+100;return{vi:`Tính nhanh: ${a} × ${b} − ${a} × ${c}`,ans:a*100,sol:[`${a} × (${b} − ${c}) = ${a} × 100 = ${a*100}.`],steps:[["Trong ngoặc: ",100,""],["Kết quả: ",a*100,""]]}}
  const m=r.int(3,40),k=r.int(3,30);return{vi:`Tính nhanh: 25 × ${m} × 4 × ${k}`,ans:100*m*k,sol:[`Đổi chỗ, nhóm 25 với 4: (25 × 4) × (${m} × ${k}).`,`= 100 × ${m*k} = ${100*m*k}.`],steps:[["25 × 4 = ",100,""],[`${m} × ${k} = `,m*k,""],["Kết quả: ",100*m*k,""]]}}
 const b=r.int(12,99),a=r.int(20,80),c=r.int(20,60),d=a+c-100;if(d<1)return G.n6_tn.f(r,lv);
 if(r.ch(.5))return{vi:`Tính nhanh: ${a} × ${b} + ${b} × ${c} − ${b} × ${d}`,ans:100*b,sol:[`Thừa số chung ${b}: ${b} × (${a} + ${c} − ${d}).`,`${a} + ${c} − ${d} = 100, nên kết quả là ${100*b}.`],steps:[["Trong ngoặc: ",100,""],["Kết quả: ",100*b,""]]};
 const n=r.int(10,40),s=n*(n+1)/2;return{vi:`Tính nhanh: (1 + 2 + 3 + … + ${n}) × (36 × 333 − 108 × 111)`,ans:0,sol:[`Xét ngoặc thứ hai: 108 × 111 = 36 × 3 × 111 = 36 × 333.`,`Nên 36 × 333 − 108 × 111 = 0, cả tích bằng 0 (không cần tính ngoặc đầu).`]}},
 "a × b + a × c = a × (b + c). Tìm cặp số cộng lại tròn chục, tròn trăm; nhóm 25 với 4, 125 với 8.");

/* ---------- Dãy số cách đều ---------- */
def("n6_day","P","Dãy cách đều: số số hạng, số hạng thứ n, tổng","Arithmetic sequences",(r,lv)=>{
 const d=r.int(2,9),a=r.int(1,30),n=r.int(10,60),L=a+(n-1)*d;
 if(lv==1)return r.ch(.5)?{vi:`Dãy số ${a}, ${a+d}, ${a+2*d}, …, ${L} có bao nhiêu số hạng?`,ans:n,sol:[`Khoảng cách giữa hai số liền nhau: ${d}.`,`Số số hạng: (${L} − ${a}) : ${d} + 1 = ${n}.`],steps:[["Khoảng cách: ",d,""],["Số số hạng: ",n,""]]}
  :{vi:`Số hạng thứ ${n} của dãy ${a}, ${a+d}, ${a+2*d}, … là số nào?`,ans:L,sol:[`Từ số hạng đầu đến số hạng thứ ${n} có ${n-1} khoảng, mỗi khoảng ${d}.`,`Số hạng thứ ${n}: ${a} + (${n} − 1) × ${d} = ${L}.`],steps:[["Số khoảng: ",n-1,""],["Số hạng thứ n: ",L,""]]};
 if(lv==2){const n2=n%2?n+1:n,L2=a+(n2-1)*d,S=(a+L2)*n2/2;return{vi:`Tính tổng ${a} + ${a+d} + ${a+2*d} + … + ${L2}.`,ans:S,sol:[`Số số hạng: (${L2} − ${a}) : ${d} + 1 = ${n2}.`,`Tổng = (số đầu + số cuối) × số số hạng : 2 = (${a} + ${L2}) × ${n2} : 2 = ${S}.`],steps:[["Số số hạng: ",n2,""],["Số đầu + số cuối: ",a+L2,""],["Tổng: ",S,""]]}}
 const N=r.int(100,600);const D=9+180+3*(N-99);
 if(r.ch(.5))return{vi:`Một quyển sách dày ${N} trang, đánh số trang từ 1. Phải dùng tất cả bao nhiêu chữ số?`,ans:D,sol:[`Trang 1–9: 9 chữ số.`,`Trang 10–99: 90 trang × 2 = 180 chữ số.`,`Trang 100–${N}: ${N-99} trang × 3 = ${3*(N-99)} chữ số.`,`Tổng: 9 + 180 + ${3*(N-99)} = ${D}.`],steps:[["Trang 1–9: ",9," chữ số"],["Trang 10–99: ",180," chữ số"],[`Trang 100–${N}: `,3*(N-99)," chữ số"],["Tổng: ",D," chữ số"]]};
 return{vi:`Để đánh số trang một quyển sách (bắt đầu từ trang 1) người ta dùng hết ${D} chữ số. Quyển sách dày bao nhiêu trang?`,ans:N,sol:[`Trang 1–99 dùng 9 + 180 = 189 chữ số.`,`Còn ${D} − 189 = ${D-189} chữ số cho các trang có 3 chữ số: ${D-189} : 3 = ${N-99} trang.`,`Số trang: 99 + ${N-99} = ${N}.`],steps:[["Chữ số cho trang 1–99: ",189,""],["Số trang có 3 chữ số: ",N-99,""],["Số trang: ",N,""]]}},
 "Số số hạng = (số cuối − số đầu) : khoảng cách + 1. Số hạng thứ n = số đầu + (n − 1) × khoảng cách. Tổng = (đầu + cuối) × số số hạng : 2.");

/* ---------- Chữ số tận cùng ---------- */
const CYC={2:[2,4,8,6],3:[3,9,7,1],4:[4,6,4,6],7:[7,9,3,1],8:[8,4,2,6],9:[9,1,9,1]};
def("n6_tc","P","Chữ số tận cùng của tích, lũy thừa","Last digit",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const a=r.int(11,99)*10+r.pick([0,1,5,6]),n=r.int(10,99);const d=a%10;return{vi:`Chữ số tận cùng của ${a}${sup(n)} là chữ số nào?`,ans:d,sol:[`Số tận cùng ${d} nâng lên lũy thừa bất kì (khác 0) vẫn tận cùng ${d} (vì ${d} × ${d} tận cùng ${d}).`,`Đáp số: ${d}.`]}}
  const a=r.int(101,999),b=r.int(101,999),c=r.int(11,99);const d=(a%10)*(b%10)*(c%10)%10;return{vi:`Chữ số tận cùng của tích ${a} × ${b} × ${c} là chữ số nào?`,ans:d,sol:[`Chỉ cần nhân các chữ số tận cùng: ${a%10} × ${b%10} × ${c%10} = ${(a%10)*(b%10)*(c%10)}.`,`Tận cùng: ${d}.`]}}
 const base=r.pick([2,3,7,8,4,9]),n=r.int(13,2026),cy=CYC[base],m=n%4,d=cy[(m+3)%4];const B=r.int(1,9)*10+base;
 if(lv==2)return{vi:`Chữ số tận cùng của ${B}${sup(n)} là chữ số nào?`,ans:d,sol:[`Chỉ xét chữ số tận cùng ${base}. Lũy thừa của ${base} có tận cùng lặp theo chu kì 4: ${cy.join(", ")}.`,`${n} : 4 dư ${m}${m==0?" (dư 0 thì lấy số thứ 4 của chu kì)":""}.`,`Tận cùng: ${d}.`],steps:[[`${n} chia 4 dư `,m,""],["Chữ số tận cùng: ",d,""]]};
 const b2=r.pick([2,3,7,8].filter(x=>x!=base)),n2=r.int(13,999),d2=CYC[b2][(n2%4+3)%4];const S=(d+d2)%10;
 return{vi:`Chữ số tận cùng của tổng ${base}${sup(n)} + ${b2}${sup(n2)} là chữ số nào?`,ans:S,sol:[`${base}${sup(n)}: ${n} chia 4 dư ${n%4}, tận cùng ${d}.`,`${b2}${sup(n2)}: ${n2} chia 4 dư ${n2%4}, tận cùng ${d2}.`,`Tổng tận cùng: ${d} + ${d2} = ${d+d2} → chữ số ${S}.`],steps:[[`Tận cùng của ${base}${sup(n)}: `,d,""],[`Tận cùng của ${b2}${sup(n2)}: `,d2,""],["Tận cùng của tổng: ",S,""]]}},
 "Tận cùng 0, 1, 5, 6: lũy thừa giữ nguyên. Tận cùng 2, 3, 7, 8: chu kì 4 (lấy số mũ chia 4). Tận cùng 4, 9: chu kì 2.");

/* ---------- Chia hết ---------- */
def("n6_ch","N","Dấu hiệu chia hết cho 2, 3, 5, 9","Divisibility",(r,lv)=>{
 if(lv==1){const t=r.int(0,2);if(t==0){const a=r.int(1,9),b=r.int(0,9),c=r.int(0,9);const s=a+b+c;const x=(9-s%9)%9;const ans=x==0?9:x;
   return{vi:`Tìm chữ số * LỚN NHẤT để số ${a}${b}*${c} chia hết cho 9.`,ans,sol:[`Tổng các chữ số: ${a} + ${b} + ${c} + * = ${s} + *.`,`${s} + * chia hết cho 9 ⇒ * = ${x}${x==0?" hoặc 9":""}.`,`Chữ số lớn nhất: ${ans}.`]}}
  if(t==1){const n=r.int(100,9999),k=r.pick([2,3,5,9]);const ok=n%k===0;const why=k==2?`Chữ số tận cùng của ${n} là ${n%10}.`:k==5?`Chữ số tận cùng của ${n} là ${n%10}.`:`Tổng các chữ số của ${n} là ${dsum(n)}.`;return DS(`“Số ${n} chia hết cho ${k}.”`,ok,[why,ok?`Vậy ${n} chia hết cho ${k}.`:`Vậy ${n} không chia hết cho ${k}.`])}
  const a=r.int(10,99),b=r.int(10,99),k=r.pick([3,9]);const ok=(a*b)%k===0;return DS(`“Tích ${a} × ${b} chia hết cho ${k}.”`,ok,[`Tích chia hết cho ${k} khi có thừa số chia hết cho ${k}${k==9?" hoặc cả hai thừa số cùng chia hết cho 3":""}.`,`${a} × ${b} = ${a*b}, tổng chữ số ${dsum(a*b)}: ${ok?"chia hết":"không chia hết"} cho ${k}.`])}
 if(lv==2){const a=r.int(1,9),b=r.int(0,9);const s=a+b;if(s%9==0)return G.n6_ch.f(r,lv);const x=(9-s%9)%9;const ans=+(`${a}${b}${x}0`);
  return{vi:`Tìm các chữ số x, y để số ${a}${b}xy chia hết cho cả 2, 5 và 9. Viết số tìm được.`,ans,sol:[`Chia hết cho 2 và 5 ⇒ tận cùng là 0, nên y = 0.`,`Chia hết cho 9 ⇒ ${a} + ${b} + x + 0 = ${s} + x chia hết cho 9 ⇒ x = ${x}.`,`Số cần tìm: ${ans}.`],steps:[["y = ",0,""],["x = ",x,""],["Số đó: ",ans,""]]}}
 const P=r.pick([[2,5],[2,3],[3,5],[2,9],[5,9],[4,5]]),L=lcm(P[0],P[1]),lo=r.int(100,400),hi=lo+r.int(200,600);const f=Math.ceil(lo/L)*L,l=Math.floor(hi/L)*L,n=(l-f)/L+1;
 return{vi:`Từ ${lo} đến ${hi} có bao nhiêu số chia hết cho cả ${P[0]} và ${P[1]}?`,ans:n,sol:[`Chia hết cho cả ${P[0]} và ${P[1]} ⇔ chia hết cho ${L}.`,`Số đầu: ${f}; số cuối: ${l}.`,`Số các số: (${l} − ${f}) : ${L} + 1 = ${n}.`],steps:[["Chia hết cho ",L,""],["Số đầu: ",f,""],["Số cuối: ",l,""],["Có tất cả: ",n," số"]]}},
 "Chia hết cho 2: tận cùng chẵn; cho 5: tận cùng 0 hoặc 5; cho 3 (cho 9): tổng các chữ số chia hết cho 3 (cho 9).");

/* ---------- ƯCLN, BCNN ---------- */
def("n6_uc","N","Bài toán ƯCLN, BCNN","GCD and LCM problems",(r,lv)=>{
 if(lv==1){const g=r.int(2,15),a=g*r.int(2,9),b=g*r.int(2,9);const G2=gcd(a,b),L=lcm(a,b);return r.ch(.5)?{vi:`Tìm ƯCLN(${a}, ${b}).`,ans:G2,sol:[`Phân tích ra thừa số nguyên tố, lấy thừa số CHUNG với số mũ NHỎ nhất.`,`ƯCLN(${a}, ${b}) = ${G2}.`]}:{vi:`Tìm BCNN(${a}, ${b}).`,ans:L,sol:[`Lấy TẤT CẢ thừa số nguyên tố với số mũ LỚN nhất.`,`BCNN(${a}, ${b}) = ${L}. (Kiểm tra: ${L} : ${a} = ${L/a}, ${L} : ${b} = ${L/b}.)`]}}
 if(lv==2){const g=r.int(4,18),p=r.int(2,7),q=r.int(2,7);if(gcd(p,q)!=1||p==q)return G.n6_uc.f(r,lv);const a=g*p,b=g*q;
  if(r.ch(.5))return{vi:`Cô có ${a} quyển vở và ${b} chiếc bút, muốn chia đều thành các phần quà như nhau (mỗi phần có cả vở và bút). Chia được nhiều nhất bao nhiêu phần?`,ans:g,sol:[`Số phần quà phải là ước chung của ${a} và ${b}; nhiều nhất là ƯCLN.`,`ƯCLN(${a}, ${b}) = ${g}. Chia được ${g} phần (mỗi phần ${p} vở, ${q} bút).`],steps:[["ƯCLN = ",g,""],["Mỗi phần có số vở: ",p,""]]};
  const x=r.int(6,15),y=x+r.int(2,10),L=lcm(x,y);return{vi:`Hai xe buýt cùng xuất phát lúc 6 giờ sáng. Xe thứ nhất cứ ${x} phút quay lại bến một lần, xe thứ hai ${y} phút. Sau ít nhất bao nhiêu phút hai xe lại cùng ở bến?`,ans:L,sol:[`Thời gian cần tìm là bội chung nhỏ nhất của ${x} và ${y}.`,`BCNN(${x}, ${y}) = ${L} phút.`]}}
 const S=r.pick([[2,3,4],[3,4,5],[2,3,5],[4,5,6],[3,4,6],[2,5,6]]),L=S.reduce(lcm),k=r.int(2,Math.max(2,Math.floor(500/L))),lo=k*L,hi=(k+1)*L,thua=r.int(1,Math.min(...S)-1);const ans=lo+thua;
 return{vi:`Số học sinh khối 6 của một trường trong khoảng từ ${lo} đến ${hi-1}. Khi xếp hàng ${S.join(", hàng ")} đều thừa ${thua} bạn. Khối 6 có bao nhiêu học sinh?`,ans,sol:[`Bớt ${thua} bạn thì số học sinh chia hết cho ${S.join(", ")}, tức là bội của BCNN(${S.join(", ")}) = ${L}.`,`Bội của ${L} trong khoảng từ ${lo-thua} đến ${hi-1-thua}: ${lo}.`,`Số học sinh: ${lo} + ${thua} = ${ans}.`],steps:[["BCNN = ",L,""],["Bội chung phù hợp: ",lo,""],["Số học sinh: ",ans,""]]}},
 "Chia đều nhiều nhất, cắt thành phần lớn nhất → ƯCLN. Cùng gặp lại, xếp hàng vừa đủ → BCNN. Thừa r bạn: bớt r rồi tìm bội chung.");

/* ---------- Số nguyên ---------- */
def("n6_sn","Z","Số nguyên: tính, nhiệt độ, độ cao, tổng","Integers",(r,lv)=>{
 if(lv==1){const t=r.int(0,2);if(t==0){const a=-r.int(1,12),b=r.int(3,20);return{vi:`Nhiệt độ buổi sáng ở Sa Pa là ${sn(a)}°C, đến trưa tăng thêm ${b}°C. Nhiệt độ buổi trưa là bao nhiêu độ C?`,ans:a+b,sol:[`Tăng thêm ${b} độ: ${sn(a)} + ${b} = ${sn(a+b)}°C.`]}}
  if(t==1){const a=-r.int(20,90),b=r.int(5,60);return{vi:`Một tàu ngầm đang ở độ cao ${sn(a)} m (dưới mực nước biển). Tàu nổi lên ${b} m. Độ cao mới của tàu là bao nhiêu mét?`,ans:a+b,sol:[`Nổi lên là cộng: ${sn(a)} + ${b} = ${sn(a+b)} m.`]}}
  const a=r.int(-30,30),b=r.int(-30,30);return{vi:`Tính: ${sn(a)} − ${ng(b)}`,ans:a-b,sol:[`Trừ một số là cộng với số đối: ${sn(a)} − ${ng(b)} = ${sn(a)} + ${ng(-b)} = ${sn(a-b)}.`]}}
 if(lv==2){const n=r.int(3,20),m=n+r.int(1,15);let S=0;for(let x=n+1;x<=m;x++)S+=x;
  return{vi:`Tính tổng tất cả các số nguyên x thỏa mãn −${n} ≤ x ≤ ${m}.`,ans:S,sol:[`Các cặp số đối −1 và 1, −2 và 2, …, −${n} và ${n} có tổng 0; số 0 cũng không làm đổi tổng.`,`Còn lại: ${n+1} + … + ${m} = ${S}.`],steps:[["Tổng các cặp số đối: ",0,""],["Tổng còn lại: ",S,""]]}}
 const k=r.int(10,60);if(r.ch(.5))return{vi:`Tính S = 1 − 2 + 3 − 4 + … + ${2*k-1} − ${2*k}.`,ans:-k,sol:[`Ghép từng cặp: (1 − 2) + (3 − 4) + … + (${2*k-1} − ${2*k}).`,`Có ${k} cặp, mỗi cặp bằng −1.`,`S = ${k} × (−1) = −${k}.`],steps:[["Số cặp: ",k,""],["Mỗi cặp bằng: ",-1,""],["S = ",-k,""]]};
 return{vi:`Tính S = 1 − 2 + 3 − 4 + … − ${2*k} + ${2*k+1}.`,ans:k+1,sol:[`Ghép ${k} cặp đầu: (1 − 2) + … + (${2*k-1} − ${2*k}) = ${k} × (−1) = −${k}.`,`Cộng số cuối: −${k} + ${2*k+1} = ${k+1}.`],steps:[["Tổng các cặp: ",-k,""],["S = ",k+1,""]]}},
 "Cộng hai số nguyên cùng dấu: cộng phần số, giữ dấu. Khác dấu: lấy số lớn trừ số bé, dấu của số có phần số lớn hơn. a − b = a + (−b).");
def("n6_sn2","Z","Tìm x trong số nguyên, so sánh, sắp xếp","Integer equations",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const x=r.int(-30,30),a=r.int(-25,25);return{vi:`Tìm số nguyên x, biết x + ${ng(a)} = ${sn(x+a)}.`,ans:x,sol:[`x = ${sn(x+a)} − ${ng(a)} = ${sn(x)}.`]}}
  const L=r.shuffle([r.int(-20,-1),r.int(-20,-1),0,r.int(1,20),r.int(-9,9)].filter((v,i,A)=>A.indexOf(v)==i));const m=Math.min(...L);return{vi:`Số nhỏ nhất trong các số ${L.map(sn).join("; ")} là số nào?`,ans:m,sol:[`Số âm luôn nhỏ hơn 0 và số dương. Trong các số âm, số nào có phần số lớn hơn thì nhỏ hơn.`,`Số nhỏ nhất: ${sn(m)}.`]}}
 if(lv==2){const x=r.int(-15,15),a=r.int(2,9),b=r.int(-30,30);return{vi:`Tìm số nguyên x, biết ${a} · x − ${ng(b)} = ${sn(a*x-b)}.`,ans:x,sol:[`${a} · x = ${sn(a*x-b)} + ${ng(b)} = ${sn(a*x)}.`,`x = ${sn(a*x)} : ${a} = ${sn(x)}.`],steps:[[`${a} · x = `,a*x,""],["x = ",x,""]]}}
 const a=r.int(2,9),c=r.int(1,6),b=r.int(-20,20);const L=[];for(let x=-50;x<=50;x++)if(b-c<=a*x&&a*x<=b+c)L.push(x);if(!L.length)return G.n6_sn2.f(r,lv);
 return{vi:`Có bao nhiêu số nguyên x thỏa mãn ${sn(b-c)} ≤ ${a} · x ≤ ${sn(b+c)}?`,ans:L.length,sol:[`${a} · x là bội của ${a} nằm trong đoạn từ ${sn(b-c)} đến ${sn(b+c)}.`,`Các giá trị của x: ${L.map(sn).join("; ")}.`,`Có ${L.length} số.`]}},
 "Chuyển vế phải đổi dấu. Trên trục số, số bên trái nhỏ hơn số bên phải.");

/* ---------- Hình phẳng ---------- */
def("n6_hp","G","Chu vi, diện tích hình chữ nhật, hình thoi, hình bình hành, hình thang cân","Plane figures",(r,lv)=>{
 if(lv==1){const t=r.int(0,2);if(t==0){const d1=2*r.int(3,15),d2=r.int(4,20);return{vi:`Hình thoi có hai đường chéo dài ${d1} cm và ${d2} cm. Diện tích hình thoi là bao nhiêu xăng-ti-mét vuông?`,ans:d1*d2/2,u:"cm²",sol:[`Diện tích hình thoi = tích hai đường chéo : 2.`,`${d1} × ${d2} : 2 = ${d1*d2/2} cm².`]}}
  if(t==1){const a=r.int(5,30),h=r.int(3,20);return{vi:`Hình bình hành có một cạnh dài ${a} m, chiều cao ứng với cạnh đó là ${h} m. Diện tích là bao nhiêu mét vuông?`,ans:a*h,u:"m²",sol:[`Diện tích hình bình hành = cạnh đáy × chiều cao = ${a} × ${h} = ${a*h} m².`]}}
  const a=r.int(3,25);return{vi:`Một hình vuông có chu vi ${4*a} cm. Diện tích hình vuông là bao nhiêu xăng-ti-mét vuông?`,ans:a*a,u:"cm²",sol:[`Cạnh: ${4*a} : 4 = ${a} cm.`,`Diện tích: ${a} × ${a} = ${a*a} cm².`],steps:[["Cạnh: ",a," cm"],["Diện tích: ",a*a," cm²"]]}}
 if(lv==2){if(r.ch(.5)){const a=r.int(4,20),b=a+r.int(2,16),h=2*r.int(2,10);return{vi:`Hình thang cân có hai đáy dài ${a} m và ${b} m, chiều cao ${h} m. Diện tích là bao nhiêu mét vuông?`,ans:(a+b)*h/2,u:"m²",sol:[`Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.`,`(${a} + ${b}) × ${h} : 2 = ${(a+b)*h/2} m².`],steps:[["Tổng hai đáy: ",a+b," m"],["Diện tích: ",(a+b)*h/2," m²"]]}}
  const D=r.int(15,40),R=r.int(8,D-3),w=r.pick([1,2]);const S=(D-w)*(R-w);return{vi:`Một mảnh vườn hình chữ nhật dài ${D} m, rộng ${R} m. Người ta làm hai lối đi rộng ${w} m cắt ngang qua vườn (một lối song song chiều dài, một lối song song chiều rộng). Diện tích phần còn lại để trồng rau là bao nhiêu mét vuông?`,ans:S,u:"m²",sol:[`Dồn các phần trồng rau lại thành một hình chữ nhật: dài ${D} − ${w} = ${D-w} m, rộng ${R} − ${w} = ${R-w} m.`,`Diện tích: ${D-w} × ${R-w} = ${S} m².`],steps:[["Chiều dài mới: ",D-w," m"],["Chiều rộng mới: ",R-w," m"],["Diện tích trồng rau: ",S," m²"]]}}
 const w=r.int(4,25),d=r.int(2,15),l=w+d,P=2*(l+w);
 return{vi:`Một hình chữ nhật có chu vi ${P} m, chiều dài hơn chiều rộng ${d} m. Tính diện tích hình chữ nhật.`,ans:l*w,u:"m²",sol:[`Nửa chu vi (dài + rộng): ${P} : 2 = ${P/2} m.`,`Chiều rộng: (${P/2} − ${d}) : 2 = ${w} m; chiều dài: ${w} + ${d} = ${l} m.`,`Diện tích: ${l} × ${w} = ${l*w} m².`],steps:[["Nửa chu vi: ",P/2," m"],["Chiều rộng: ",w," m"],["Chiều dài: ",l," m"],["Diện tích: ",l*w," m²"]]}},
 "Hình thoi: S = d₁ × d₂ : 2. Bình hành: S = đáy × cao. Hình thang: S = (a + b) × h : 2. Biết tổng và hiệu: số bé = (tổng − hiệu) : 2.");
const HINH=[["hình vuông",4],["hình chữ nhật",2],["tam giác đều",3],["lục giác đều",6],["hình thoi",2],["hình thang cân",1],["hình bình hành",0]];
def("n6_dx","G","Hình có trục đối xứng, tâm đối xứng","Symmetry",(r,lv)=>{
 const h=r.pick(HINH);
 if(lv==1)return{vi:`${h[0][0].toUpperCase()+h[0].slice(1)} có bao nhiêu trục đối xứng?`,ans:h[1],sol:[`Trục đối xứng là đường thẳng chia hình thành hai nửa chồng khít khi gấp lại.`,`${h[0][0].toUpperCase()+h[0].slice(1)} có ${h[1]} trục đối xứng.`]};
 if(lv==2){const tam={"hình vuông":1,"hình chữ nhật":1,"lục giác đều":1,"hình thoi":1,"hình bình hành":1,"tam giác đều":0,"hình thang cân":0};const ok=r.ch(.5);const v=!!tam[h[0]];return DS(`“${h[0][0].toUpperCase()+h[0].slice(1)} ${ok?"có":"không có"} tâm đối xứng.”`,ok===v,[`Hình có tâm đối xứng khi quay nửa vòng (180°) quanh tâm thì trùng với chính nó.`,`${h[0][0].toUpperCase()+h[0].slice(1)} ${v?"có":"không có"} tâm đối xứng.`])}
 const A=r.shuffle(HINH).slice(0,3);const s=A.reduce((t,x)=>t+x[1],0);
 return{vi:`Tổng số trục đối xứng của ${A[0][0]}, ${A[1][0]} và ${A[2][0]} là bao nhiêu?`,ans:s,sol:[A.map(x=>`${x[0]}: ${x[1]}`).join("; ")+".",`Tổng: ${A.map(x=>x[1]).join(" + ")} = ${s}.`],steps:A.map(x=>[`Số trục của ${x[0]}: `,x[1],""]).concat([["Tổng: ",s,""]])}},
 "Hình vuông 4 trục, chữ nhật 2, tam giác đều 3, lục giác đều 6, hình thoi 2, thang cân 1, bình hành 0 trục (nhưng có tâm đối xứng).");

/* ---------- Phân số ---------- */
def("n6_ps","F","Phân số của một số, tìm một số, bài toán phần còn lại","Fractions problems",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const m=r.pick([3,4,5,6,7,8]),k=r.int(1,m-1),N=m*r.int(3,25);if(gcd(k,m)!=1)return G.n6_ps.f(r,lv);return{vi:`Lớp có ${N} học sinh, trong đó ${k}/${m} số học sinh là nữ. Lớp có bao nhiêu học sinh nữ?`,ans:N*k/m,sol:[`Tìm ${k}/${m} của ${N}: ${N} × ${k}/${m} = ${N} : ${m} × ${k} = ${N*k/m}.`]}}
  const g=r.int(2,9),p=r.int(1,9),q=r.int(p+1,12);if(gcd(p,q)!=1)return G.n6_ps.f(r,lv);return{vi:`Rút gọn phân số ${p*g}/${q*g} về phân số tối giản.`,ans:fr(p,q),sol:[`ƯCLN(${p*g}, ${q*g}) = ${g}.`,`Chia cả tử và mẫu cho ${g}: ${p}/${q}.`]}}
 if(lv==2){const m=r.pick([3,4,5,7,8]),k=r.int(1,m-1);if(gcd(k,m)!=1)return G.n6_ps.f(r,lv);const N=m*r.int(4,30),X=N*k/m;return{vi:`${k}/${m} quãng đường dài ${X} km. Cả quãng đường dài bao nhiêu ki-lô-mét?`,ans:N,sol:[`Tìm một số biết ${k}/${m} của nó là ${X}: lấy ${X} : ${k}/${m} = ${X} × ${m}/${k}.`,`= ${X} : ${k} × ${m} = ${N} km.`],steps:[["1/"+m+" quãng đường: ",X/k," km"],["Cả quãng đường: ",N," km"]]}}
 const a=r.pick([[1,3],[1,4],[2,5],[1,5],[3,8],[1,2]]),b=r.pick([[1,2],[1,3],[2,5],[1,4],[3,5]]);
 const rem1=[a[1]-a[0],a[1]],rem2=[rem1[0]*(b[1]-b[0]),rem1[1]*b[1]];const d=gcd(rem2[0],rem2[1]);const R=[rem2[0]/d,rem2[1]/d];const N=R[1]*r.int(2,Math.max(2,Math.floor(400/R[1])));const X=N*R[0]/R[1];
 const d1=N*a[0]/a[1],c1=N-d1,d2=c1*b[0]/b[1];
 return{vi:`Bạn ${r.pick(TEN)} đọc một cuốn sách. Ngày thứ nhất đọc ${a[0]}/${a[1]} cuốn sách, ngày thứ hai đọc ${b[0]}/${b[1]} số trang còn lại, ngày thứ ba đọc nốt ${X} trang. Cuốn sách có bao nhiêu trang?`,ans:N,
  sol:[`Sau ngày 1 còn 1 − ${a[0]}/${a[1]} = ${fr(rem1[0],rem1[1])} cuốn sách.`,`Ngày 2 đọc ${b[0]}/${b[1]} phần đó, còn lại ${fr(b[1]-b[0],b[1])} × ${fr(rem1[0],rem1[1])} = ${fr(R[0],R[1])} cuốn sách.`,`${fr(R[0],R[1])} cuốn sách là ${X} trang, nên cả cuốn: ${X} : ${fr(R[0],R[1])} = ${N} trang. (Thử lại: ngày 1 đọc ${d1}, ngày 2 đọc ${d2}, ngày 3 đọc ${X}.)`],
  steps:[["Phân số chỉ số trang đọc ngày 3 (tối giản): ",fr(R[0],R[1])," cuốn sách"],["Số trang của cuốn sách: ",N," trang"]]}},
 "Tìm m/n của a: a × m/n. Tìm một số biết m/n của nó bằng a: a : m/n. Bài phần còn lại: tính phân số ứng với số trang đã biết.");

/* ---------- Số thập phân, phần trăm ---------- */
def("n6_pt","F","Tỉ số phần trăm, giảm giá, tăng giảm liên tiếp","Percent problems",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const p=r.pick([5,10,15,20,25,30,40,50,75]),N=r.pick([20,40,60,80,120,200,240,400]);if(N*p%100)return G.n6_pt.f(r,lv);return{vi:`Tính ${p}% của ${N}.`,ans:N*p/100,sol:[`${p}% của ${N} = ${N} × ${p} : 100 = ${N*p/100}.`]}}
  const b=r.pick([20,25,40,50]),p=r.pick([10,20,25,40,50,60,75,80].filter(x=>b*x%100==0)),a=b*p/100;return{vi:`Lớp có ${b} học sinh, ${a} bạn đạt điểm giỏi. Số học sinh giỏi chiếm bao nhiêu phần trăm số học sinh cả lớp?`,ans:p,u:"%",sol:[`Tỉ số phần trăm: ${a} : ${b} × 100% = ${a*100/b}%.`]}}
 if(lv==2){const N=r.pick([80,120,150,200,250,300,450,500]),p=r.pick([10,20,25,30,40]);if(N*p%100)return G.n6_pt.f(r,lv);const g=N*p/100;return{vi:`Một chiếc áo giá ${N} nghìn đồng, cửa hàng giảm giá ${p}%. Giá chiếc áo sau khi giảm là bao nhiêu nghìn đồng?`,ans:N-g,u:"nghìn đồng",sol:[`Số tiền giảm: ${N} × ${p}% = ${g} nghìn đồng.`,`Giá mới: ${N} − ${g} = ${N-g} nghìn đồng. (Hoặc tính nhanh: ${N} × ${100-p}% = ${N-g}.)`],steps:[["Số tiền giảm: ",g," nghìn đồng"],["Giá sau giảm: ",N-g," nghìn đồng"]]}}
 const N=r.pick([400,800,1200,1600]),p=r.pick([10,20,25,50]);const up=N*(100+p)/100,fin=up*(100-p)/100;
 return{vi:`Một món hàng giá ${N} nghìn đồng. Tháng 1 giá tăng ${p}%, tháng 2 giá lại giảm ${p}% so với tháng 1. Giá cuối cùng là bao nhiêu nghìn đồng?`,ans:fin,u:"nghìn đồng",sol:[`Sau khi tăng: ${N} × ${100+p}% = ${up}.`,`Sau khi giảm: ${up} × ${100-p}% = ${fin} nghìn đồng.`,`Bẫy: tăng ${p}% rồi giảm ${p}% KHÔNG về giá cũ, vì ${p}% lần sau tính trên số lớn hơn.`],steps:[["Giá sau khi tăng: ",up,""],["Giá cuối: ",fin,""]]}},
 "a% của N = N × a : 100. Tỉ số phần trăm của a và b = a : b × 100%. Giảm p% thì còn (100 − p)%.");

/* ---------- Điểm, đoạn thẳng, góc ---------- */
def("n6_dg","G","Điểm, đoạn thẳng, trung điểm, góc","Points, segments, angles",(r,lv)=>{
 if(lv==1){const t=r.int(0,1);if(t==0){const n=r.int(4,15);return{vi:`Cho ${n} điểm, trong đó không có ba điểm nào thẳng hàng. Cứ qua hai điểm vẽ một đoạn thẳng. Vẽ được bao nhiêu đoạn thẳng?`,ans:n*(n-1)/2,sol:[`Mỗi điểm nối với ${n-1} điểm còn lại: ${n} × ${n-1} = ${n*(n-1)}.`,`Mỗi đoạn được đếm 2 lần nên số đoạn: ${n*(n-1)} : 2 = ${n*(n-1)/2}.`]}}
  const a=2*r.int(3,20);return{vi:`Đoạn thẳng AB dài ${a} cm, M là trung điểm của AB. Độ dài đoạn AM là bao nhiêu xăng-ti-mét?`,ans:a/2,u:"cm",sol:[`Trung điểm chia đoạn thẳng thành hai đoạn bằng nhau: AM = AB : 2 = ${a/2} cm.`]}}
 if(lv==2){if(r.ch(.5)){const n=r.int(4,12);const G2=n*(n-1)/2;return{vi:`Vẽ ${n} tia chung gốc O (không có hai tia nào trùng nhau hay đối nhau). Có bao nhiêu góc đỉnh O được tạo thành?`,ans:G2,sol:[`Mỗi góc ứng với một cặp tia. Số cặp: ${n} × ${n-1} : 2 = ${G2}.`]}}
  const a=r.int(2,20),b=r.int(2,20);if((a+b)%2)return G.n6_dg.f(r,lv);return{vi:`Điểm C nằm giữa A và B, AC = ${a} cm, CB = ${b} cm. M là trung điểm của AC, N là trung điểm của CB. Tính độ dài MN.`,ans:(a+b)/2,u:"cm",sol:[`MC = ${a} : 2 = ${a/2} cm; CN = ${b} : 2 = ${b/2} cm.`,`C nằm giữa M và N nên MN = MC + CN = ${(a+b)/2} cm (bằng nửa AB).`],steps:[["MC = ",a/2," cm"],["CN = ",b/2," cm"],["MN = ",(a+b)/2," cm"]]}}
 if(r.ch(.5)){const h=r.int(1,11),half=r.ch(.5);let ang=half?Math.abs(30*h+15-180):30*h;if(ang>180)ang=360-ang;return{vi:`Lúc ${h} giờ ${half?"30 phút":"đúng"}, góc nhỏ tạo bởi kim giờ và kim phút là bao nhiêu độ?`,ans:ang,u:"độ",sol:half?[`Lúc ${h} giờ 30, kim phút chỉ số 6 (180°), kim giờ nằm giữa số ${h} và ${h+1}: ${30*h} + 15 = ${30*h+15}°.`,`Góc: ${ang}°.`]:[`Mỗi số trên mặt đồng hồ cách nhau 360° : 12 = 30°.`,`Lúc ${h} giờ, hai kim cách nhau ${Math.min(h,12-h)} khoảng: ${ang}°.`]}}
 const G2=r.int(5,20),n=G2;const S=n*(n-1)/2;return{vi:`Cho một số điểm, không có ba điểm nào thẳng hàng. Vẽ tất cả các đoạn thẳng nối hai điểm thì được ${S} đoạn. Có bao nhiêu điểm?`,ans:n,sol:[`Với n điểm có n × (n − 1) : 2 đoạn, nên n × (n − 1) = ${2*S}.`,`Hai số tự nhiên liên tiếp có tích ${2*S} là ${n-1} và ${n}, vậy n = ${n}.`],steps:[["n × (n − 1) = ",2*S,""],["n = ",n,""]]}},
 "n điểm (không 3 điểm thẳng hàng) cho n × (n − 1) : 2 đoạn thẳng. n tia chung gốc cho n × (n − 1) : 2 góc. Trung điểm chia đôi đoạn thẳng.");

/* ---------- Xác suất, Dirichlet ---------- */
def("n6_dir","C","Nguyên lí Dirichlet: lấy ít nhất bao nhiêu để chắc chắn","Pigeonhole",(r,lv)=>{
 const M=["đỏ","xanh","vàng","trắng","đen"];
 if(lv==1){const k=r.int(2,4),c=M.slice(0,k),q=c.map(()=>r.int(4,12));if(r.ch(.5))return{vi:`Trong hộp có ${c.map((x,i)=>q[i]+" viên bi "+x).join(", ")}. Không nhìn, phải lấy ra ít nhất bao nhiêu viên để chắc chắn có 2 viên cùng màu?`,ans:k+1,sol:[`Trường hợp xấu nhất: ${k} viên đầu đều khác màu (mỗi màu 1 viên).`,`Viên thứ ${k+1} chắc chắn trùng màu với một viên đã lấy. Đáp số: ${k+1}.`]};
  const s=q.slice(1).reduce((a,b)=>a+b,0);return{vi:`Trong hộp có ${c.map((x,i)=>q[i]+" viên bi "+x).join(", ")}. Không nhìn, phải lấy ra ít nhất bao nhiêu viên để chắc chắn có 1 viên màu ${c[0]}?`,ans:s+1,sol:[`Xấu nhất: lấy hết các viên không phải màu ${c[0]}: ${q.slice(1).join(" + ")} = ${s} viên.`,`Viên tiếp theo chắc chắn màu ${c[0]}: ${s} + 1 = ${s+1}.`]}}
 if(lv==2){const k=r.int(2,5),m=r.int(3,6),N=r.int(m+2,15);return{vi:`Trong túi có ${k} màu kẹo, mỗi màu ${N} viên. Không nhìn, phải lấy ít nhất bao nhiêu viên để chắc chắn có ${m} viên cùng màu?`,ans:k*(m-1)+1,sol:[`Xấu nhất: mỗi màu lấy ${m-1} viên mà chưa màu nào đủ ${m}: ${k} × ${m-1} = ${k*(m-1)} viên.`,`Lấy thêm 1 viên thì chắc chắn có màu đủ ${m}: ${k*(m-1)+1}.`],steps:[["Xấu nhất lấy: ",k*(m-1)," viên"],["Đáp số: ",k*(m-1)+1," viên"]]}}
 if(r.ch(.5)){const N=r.int(25,46);return{vi:`Lớp 6A có ${N} học sinh. Chắc chắn có ít nhất bao nhiêu bạn sinh cùng một tháng?`,ans:Math.ceil(N/12),sol:[`Có 12 tháng. Chia đều ${N} bạn vào 12 tháng: ${N} = 12 × ${Math.floor(N/12)} + ${N%12}.`,`${N%12?`Còn dư ${N%12} bạn nên có tháng có ít nhất ${Math.floor(N/12)} + 1 = ${Math.ceil(N/12)} bạn.`:`Vừa đủ, mỗi tháng ít nhất ${N/12} bạn.`}`],steps:[["Thương khi chia cho 12: ",Math.floor(N/12),""],["Ít nhất: ",Math.ceil(N/12)," bạn"]]}}
 const a=r.int(5,12),b=r.int(5,12);return{vi:`Hộp có ${a} chiếc tất đỏ và ${b} chiếc tất xanh. Không nhìn, phải lấy ít nhất bao nhiêu chiếc để chắc chắn có đủ hai màu?`,ans:Math.max(a,b)+1,sol:[`Xấu nhất: lấy hết màu nhiều hơn trước (${Math.max(a,b)} chiếc).`,`Chiếc tiếp theo chắc chắn là màu kia: ${Math.max(a,b)+1}.`]}},
 "Luôn nghĩ TRƯỜNG HỢP XẤU NHẤT (không may nhất) rồi cộng thêm 1.");
def("n6_xs","C","Xác suất thực nghiệm, khả năng xảy ra","Experimental probability",(r,lv)=>{
 if(lv==1){const n=r.pick([20,25,30,40,50]),k=r.int(3,n-3);return{vi:`Tung một đồng xu ${n} lần, có ${k} lần xuất hiện mặt sấp. Xác suất thực nghiệm của sự kiện “mặt sấp” là bao nhiêu? (Viết phân số tối giản.)`,ans:fr(k,n),sol:[`Xác suất thực nghiệm = số lần sự kiện xảy ra : tổng số lần thử = ${k}/${n}.`,...(fr(k,n)!==k+"/"+n?[`Rút gọn: ${fr(k,n)}.`]:[])]}}
 if(lv==2){const c=[r.int(2,9),r.int(2,9),r.int(2,9)],i=r.int(0,2),T=c[0]+c[1]+c[2],M=["đỏ","xanh","vàng"];return{vi:`Lấy ngẫu nhiên một quả bóng, ghi màu rồi trả lại, làm ${T} lần: ${c.map((x,j)=>x+" lần màu "+M[j]).join(", ")}. Xác suất thực nghiệm của sự kiện “lấy được bóng ${M[i]}” là bao nhiêu? (Phân số tối giản.)`,ans:fr(c[i],T),sol:[`Tổng số lần: ${c.join(" + ")} = ${T}.`,`Xác suất thực nghiệm: ${c[i]}/${T}${fr(c[i],T)!==c[i]+"/"+T?" = "+fr(c[i],T):""}.`],steps:[["Tổng số lần thử: ",T,""],[`Số lần màu ${M[i]}: `,c[i],""]]}}
 const S=r.pick([["số chẵn",[2,4,6]],["số nguyên tố",[2,3,5]],["số lớn hơn 4",[5,6]],["số chia hết cho 3",[3,6]]]),n=r.pick([30,40,50,60]);const k=Math.round(n*S[1].length/6)+r.int(-3,3);
 return{vi:`Gieo một con xúc xắc ${n} lần, số lần xuất hiện ${S[0]} là ${k}. Xác suất thực nghiệm của sự kiện “xuất hiện ${S[0]}” là bao nhiêu? (Phân số tối giản.)`,ans:fr(k,n),sol:[`Các mặt là ${S[0]}: ${S[1].join(", ")}.`,`Xác suất thực nghiệm: ${k}/${n}${fr(k,n)!==k+"/"+n?" = "+fr(k,n):""}.`]}},
 "Xác suất thực nghiệm = số lần sự kiện xảy ra : tổng số lần thử. Nhớ rút gọn phân số.");

/* ---------- Chuyển động, tuổi ---------- */
def("n6_cd","L","Toán chuyển động: gặp nhau, đuổi kịp","Motion",(r,lv)=>{
 if(lv==1){const v=r.pick([4,5,12,15,30,40,45,50,60]),t=r.int(2,6);return r.ch(.5)?{vi:`Một người đi với vận tốc ${v} km/giờ trong ${t} giờ. Người đó đi được bao nhiêu ki-lô-mét?`,ans:v*t,u:"km",sol:[`Quãng đường = vận tốc × thời gian = ${v} × ${t} = ${v*t} km.`]}:{vi:`Một ô tô đi quãng đường ${v*t} km với vận tốc ${v} km/giờ. Ô tô đi hết bao nhiêu giờ?`,ans:t,u:"giờ",sol:[`Thời gian = quãng đường : vận tốc = ${v*t} : ${v} = ${t} giờ.`]}}
 if(lv==2){const v1=r.pick([30,35,40,45]),v2=r.pick([40,50,55,60]),t=r.int(2,5),S=(v1+v2)*t;return{vi:`Hai thành phố cách nhau ${S} km. Một xe máy đi từ thành phố A với vận tốc ${v1} km/giờ, cùng lúc đó một ô tô đi từ thành phố B với vận tốc ${v2} km/giờ, đi ngược chiều nhau. Sau bao nhiêu giờ hai xe gặp nhau?`,ans:t,u:"giờ",sol:[`Mỗi giờ hai xe gần nhau thêm: ${v1} + ${v2} = ${v1+v2} km.`,`Thời gian gặp nhau: ${S} : ${v1+v2} = ${t} giờ.`],steps:[["Tổng vận tốc: ",v1+v2," km/giờ"],["Thời gian: ",t," giờ"]]}}
 const v1=r.pick([30,35,40]),v2=v1+r.pick([10,15,20,25]),t=r.int(2,5),d=(v2-v1)*t;return{vi:`Một xe máy đi từ A với vận tốc ${v1} km/giờ. Khi xe máy đã đi được ${d} km thì một ô tô cũng đi từ A cùng chiều với vận tốc ${v2} km/giờ. Từ lúc ô tô xuất phát, ô tô đi được bao nhiêu ki-lô-mét thì đuổi kịp xe máy?`,ans:v2*t,u:"km",sol:[`Mỗi giờ ô tô gần xe máy thêm ${v2} − ${v1} = ${v2-v1} km.`,`Thời gian đuổi kịp: ${d} : ${v2-v1} = ${t} giờ.`,`Quãng đường ô tô đi: ${v2} × ${t} = ${v2*t} km.`],steps:[["Hiệu vận tốc: ",v2-v1," km/giờ"],["Thời gian đuổi kịp: ",t," giờ"],["Quãng đường ô tô: ",v2*t," km"]]}},
 "s = v × t. Ngược chiều gặp nhau: t = khoảng cách : (v₁ + v₂). Cùng chiều đuổi kịp: t = khoảng cách : (v₂ − v₁).");
def("n6_tuoi","L","Bài toán tuổi: tổng hiệu, gấp lần","Age problems",(r,lv)=>{
 const c=r.int(5,14),D=r.int(20,32),m=c+D;
 if(lv==1)return{vi:`Tổng số tuổi của mẹ và con là ${m+c}, mẹ hơn con ${D} tuổi. Con bao nhiêu tuổi?`,ans:c,sol:[`Tuổi con = (tổng − hiệu) : 2 = (${m+c} − ${D}) : 2 = ${c}.`],steps:[["Tổng − hiệu = ",m+c-D,""],["Tuổi con: ",c,""]]};
 if(lv==2){const k=r.int(3,6),cc=r.int(4,12),mm=k*cc;if(mm<26||mm>50)return G.n6_tuoi.f(r,lv);return{vi:`Năm nay tuổi bố gấp ${k} lần tuổi con, bố hơn con ${mm-cc} tuổi. Con bao nhiêu tuổi?`,ans:cc,sol:[`Coi tuổi con là 1 phần thì tuổi bố là ${k} phần; bố hơn con ${k} − 1 = ${k-1} phần.`,`${k-1} phần = ${mm-cc} tuổi, nên 1 phần = ${mm-cc} : ${k-1} = ${cc} tuổi.`],steps:[["Hiệu số phần: ",k-1,""],["Tuổi con: ",cc,""]]}}
 for(let i=0;i<30;i++){const k=r.pick([2,3]),cc=r.int(3,12),mm=cc+r.int(22,32);const n=(mm-k*cc)/(k-1);if(n>0&&n%1==0&&n<=25)return{vi:`Hiện nay mẹ ${mm} tuổi, con ${cc} tuổi. Sau bao nhiêu năm nữa thì tuổi mẹ gấp ${k} lần tuổi con?`,ans:n,u:"năm",sol:[`Hiệu số tuổi luôn bằng ${mm-cc}.`,`Khi tuổi mẹ gấp ${k} lần tuổi con, hiệu ứng với ${k-1} phần, nên tuổi con lúc đó: ${mm-cc} : ${k-1} = ${(mm-cc)/(k-1)}.`,`Số năm nữa: ${(mm-cc)/(k-1)} − ${cc} = ${n} năm.`],steps:[["Hiệu số tuổi: ",mm-cc,""],["Tuổi con lúc đó: ",(mm-cc)/(k-1),""],["Số năm: ",n,""]]}}
 return G.n6_tuoi.f(r,2)},
 "Hiệu số tuổi không đổi theo thời gian. Tổng – hiệu: số bé = (tổng − hiệu) : 2. Gấp k lần: hiệu ứng với k − 1 phần.");

/* ===== DẠNG THÊM 22/12/2026 (rà soát: các chuyên đề ít dạng) ===== */
def("n6_goc","G","Số đo góc: hai góc kề, kim đồng hồ, góc nhọn, vuông, tù","Angles",(r,lv)=>{
 if(lv==1){if(r.ch(.5)){const a=5*r.int(3,33),L=a<90?"Góc nhọn":a==90?"Góc vuông":"Góc tù";return{vi:`Góc có số đo ${a}° là góc gì?`,ans:L,dis:["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"].filter(x=>x!=L),nonum:true,sol:[`Góc nhọn nhỏ hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và nhỏ hơn 180°, góc bẹt bằng 180°.`,`${a}°: ${L.toLowerCase()}.`]}}
  const h=r.int(1,6);return{vi:`Lúc ${h} giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc bao nhiêu độ?`,ans:30*h,sol:[`Mặt đồng hồ chia thành 12 khoảng bằng nhau, mỗi khoảng 360° : 12 = 30°.`,`Lúc ${h} giờ hai kim cách nhau ${h} khoảng: ${h} × 30° = ${30*h}°.`]}}
 if(lv==2){const x=r.int(20,150),a=r.int(8,x-8);if(r.ch(.5))return{vi:`Tia Oz nằm giữa hai tia Ox và Oy. Biết góc xOy bằng ${x}°, góc xOz bằng ${a}°. Góc zOy bằng bao nhiêu độ?`,ans:x-a,sol:[`Oz nằm giữa Ox và Oy nên góc xOz + góc zOy = góc xOy.`,`Góc zOy = ${x}° − ${a}° = ${x-a}°.`]};
  const b=r.int(20,160);return{vi:`Hai tia Ox và Oy đối nhau. Tia Oz tạo với tia Ox một góc ${b}°. Góc yOz bằng bao nhiêu độ?`,ans:180-b,sol:[`Hai tia đối nhau tạo thành góc bẹt: góc xOy = 180°.`,`Góc yOz = 180° − ${b}° = ${180-b}°.`]}}
 if(r.ch(.5)){const k=r.int(2,5),s=r.pick([60,90,120,150,180].filter(v=>v%(k+1)==0));const m=s/(k+1);return{vi:`Tia Oz nằm giữa hai tia Ox và Oy, góc xOy bằng ${s}°. Biết góc xOz gấp ${k} lần góc zOy. Góc xOz bằng bao nhiêu độ?`,ans:k*m,sol:[`Coi góc zOy là 1 phần thì góc xOz là ${k} phần, cả góc xOy là ${k+1} phần.`,`1 phần: ${s}° : ${k+1} = ${m}°. Góc xOz = ${k} × ${m}° = ${k*m}°.`],steps:[["Tổng số phần: ",k+1,""],["1 phần (độ): ",m,""],["Góc xOz (độ): ",k*m,""]]}}
 const h=r.int(1,5);return{vi:`Lúc ${h} giờ 30 phút, góc nhỏ hơn 180° giữa kim giờ và kim phút là bao nhiêu độ?`,ans:180-(30*h+15),sol:[`Lúc 30 phút, kim phút chỉ số 6, tức là đã quay 180° từ số 12.`,`Kim giờ đi ${h} giờ rưỡi, mỗi giờ 30°: ${30*h}° + 15° = ${30*h+15}°.`,`Góc giữa hai kim: 180° − ${30*h+15}° = ${165-30*h}°.`],steps:[["Kim phút (độ): ",180,""],["Kim giờ (độ): ",30*h+15,""],["Góc: ",165-30*h,""]]}},
 "Tia Oz nằm giữa Ox và Oy thì góc xOz + góc zOy = góc xOy. Mỗi giờ kim giờ quay 30°, mỗi phút kim phút quay 6°.");
def("n6_doan","G","Điểm nằm giữa, trung điểm, độ dài đoạn thẳng","Segments",(r,lv)=>{
 if(lv==1){const x=r.int(3,25),y=r.int(2,25);return r.ch(.5)?{vi:`Điểm C nằm giữa hai điểm A và B. Biết AC = ${x} cm, CB = ${y} cm. Đoạn thẳng AB dài bao nhiêu xăng-ti-mét?`,ans:x+y,u:"cm",sol:[`C nằm giữa A và B nên AB = AC + CB = ${x} + ${y} = ${x+y} cm.`]}
  :{vi:`Điểm C nằm giữa hai điểm A và B. Biết AB = ${x+y} cm, AC = ${x} cm. Đoạn thẳng CB dài bao nhiêu xăng-ti-mét?`,ans:y,u:"cm",sol:[`AC + CB = AB nên CB = ${x+y} − ${x} = ${y} cm.`]}}
 if(lv==2){const p=r.int(2,12),q=r.int(2,12);if(p==q)return G.n6_doan.f(r,lv);if(r.ch(.5))return{vi:`Điểm C nằm giữa A và B, AC = ${2*p} cm, CB = ${2*q} cm. Gọi M là trung điểm của AC, N là trung điểm của CB. Đoạn thẳng MN dài bao nhiêu xăng-ti-mét?`,ans:p+q,u:"cm",sol:[`MC = ${2*p} : 2 = ${p} cm; CN = ${2*q} : 2 = ${q} cm.`,`C nằm giữa M và N nên MN = ${p} + ${q} = ${p+q} cm (bằng nửa AB).`],steps:[["MC = ",p," cm"],["CN = ",q," cm"],["MN = ",p+q," cm"]]};
  const a=Math.min(p,q),b=a+2*r.int(1,8);return{vi:`Trên tia Ox lấy hai điểm A và B sao cho OA = ${a} cm, OB = ${b} cm. Gọi M là trung điểm của AB. Đoạn thẳng OM dài bao nhiêu xăng-ti-mét?`,ans:(a+b)/2,u:"cm",sol:[`A nằm giữa O và B nên AB = ${b} − ${a} = ${b-a} cm; AM = ${(b-a)/2} cm.`,`OM = OA + AM = ${a} + ${(b-a)/2} = ${(a+b)/2} cm.`],steps:[["AB = ",b-a," cm"],["AM = ",(b-a)/2," cm"],["OM = ",(a+b)/2," cm"]]}}
 if(r.ch(.5)){const n=r.int(3,7),A=r.int(1,6)*Math.pow(2,n);return{vi:`Đoạn thẳng AB dài ${A} cm. Gọi M₁ là trung điểm của AB, M₂ là trung điểm của AM₁, M₃ là trung điểm của AM₂, … Đoạn thẳng AM${String(n).replace(/\d/g,d=>"₀₁₂₃₄₅₆₇₈₉"[d])} dài bao nhiêu xăng-ti-mét?`,ans:A/Math.pow(2,n),u:"cm",sol:[`Mỗi lần lấy trung điểm, độ dài giảm một nửa.`,`Sau ${n} lần: ${A} : 2${sup(n)} = ${A} : ${Math.pow(2,n)} = ${A/Math.pow(2,n)} cm.`],steps:[[`2${sup(n)} = `,Math.pow(2,n),""],["Kết quả: ",A/Math.pow(2,n)," cm"]]}}
 const c=r.int(2,9),k=r.int(2,4),d=k*c;return{vi:`Điểm C nằm giữa A và B, AB = ${c+d} cm và CB = ${k} × AC. Trên tia đối của tia AB lấy điểm D sao cho AD = AC. Đoạn thẳng DB dài bao nhiêu xăng-ti-mét?`,ans:2*c+d,u:"cm",sol:[`AC là 1 phần, CB là ${k} phần: AC = ${c+d} : ${k+1} = ${c} cm.`,`D nằm trên tia đối của tia AB nên A nằm giữa D và B: DB = DA + AB = ${c} + ${c+d} = ${2*c+d} cm.`],steps:[["AC = ",c," cm"],["DB = ",2*c+d," cm"]]}},
 "C nằm giữa A và B thì AC + CB = AB. M là trung điểm của AB thì AM = MB = AB : 2.");
def("n6_dem","G","Đếm đường thẳng, đoạn thẳng, tam giác, giao điểm","Counting figures",(r,lv)=>{
 if(lv==1){const n=r.int(4,12);if(r.ch(.5))return{vi:`Trên một đường thẳng lấy ${n} điểm phân biệt. Có tất cả bao nhiêu đoạn thẳng có hai đầu là các điểm đó?`,ans:n*(n-1)/2,sol:[`Mỗi đoạn thẳng ứng với một cặp điểm: ${n} × ${n-1} : 2 = ${n*(n-1)/2}.`]};
  return{vi:`Trên một đường thẳng lấy ${n} điểm phân biệt. Có tất cả bao nhiêu tia gốc là các điểm đó (hai tia trùng nhau chỉ tính một)?`,ans:2*n,sol:[`Mỗi điểm là gốc chung của hai tia đối nhau.`,`Số tia: ${n} × 2 = ${2*n}.`]}}
 if(lv==2){const n=r.int(5,14);if(r.ch(.5))return{vi:`Vẽ ${n} đường thẳng, trong đó hai đường nào cũng cắt nhau và không có ba đường nào cùng đi qua một điểm. Có bao nhiêu giao điểm?`,ans:n*(n-1)/2,sol:[`Mỗi đường cắt ${n-1} đường còn lại: ${n} × ${n-1} = ${n*(n-1)}, mỗi giao điểm được đếm 2 lần.`,`Số giao điểm: ${n*(n-1)} : 2 = ${n*(n-1)/2}.`]};
  const S=n*(n-1)/2;return{vi:`Cho một số điểm, không có ba điểm nào thẳng hàng. Nối từng cặp điểm được tất cả ${S} đoạn thẳng. Có bao nhiêu điểm?`,ans:n,sol:[`Gọi số điểm là n: n × (n − 1) : 2 = ${S}, nên n × (n − 1) = ${2*S}.`,`${2*S} = ${n} × ${n-1}, vậy có ${n} điểm.`],steps:[["n × (n − 1) = ",2*S,""],["n = ",n,""]]}}
 const n=r.int(7,15),k=r.int(3,5),T=n*(n-1)/2,K=k*(k-1)/2;if(r.ch(.5))return{vi:`Cho ${n} điểm, trong đó có đúng ${k} điểm thẳng hàng, ngoài ra không có ba điểm nào thẳng hàng. Kẻ các đường thẳng đi qua từng cặp điểm. Có bao nhiêu đường thẳng?`,ans:T-K+1,sol:[`Nếu không có ba điểm nào thẳng hàng: ${n} × ${n-1} : 2 = ${T} đường thẳng.`,`${k} điểm thẳng hàng đáng lẽ cho ${K} đường, nay chỉ còn 1 đường.`,`Số đường thẳng: ${T} − ${K} + 1 = ${T-K+1}.`],steps:[["Không thẳng hàng: ",T,""],["Số đường bị trùng tính: ",K,""],["Kết quả: ",T-K+1,""]]};
 const m=r.int(4,12);return{vi:`Trên cạnh BC của tam giác ABC lấy thêm ${m} điểm (khác B và C) rồi nối từng điểm với đỉnh A. Trong hình có tất cả bao nhiêu tam giác?`,ans:(m+2)*(m+1)/2,sol:[`Trên BC có ${m} + 2 = ${m+2} điểm. Mỗi tam giác ứng với một đoạn thẳng trên BC và đỉnh A.`,`Số tam giác: ${m+2} × ${m+1} : 2 = ${(m+2)*(m+1)/2}.`],steps:[["Số điểm trên BC: ",m+2,""],["Số tam giác: ",(m+2)*(m+1)/2,""]]}},
 "Đếm theo cặp: n điểm (đường, tia) cho n × (n − 1) : 2 cặp.");
def("n6_sn3","Z","Nhân, chia số nguyên, dấu của tích, lũy thừa","Integer products",(r,lv)=>{
 const z=(a,b)=>r.int(a,b)*(r.ch(.5)?1:-1);
 if(lv==1){const a=z(2,15),b=z(2,12);if(a>0&&b>0)return G.n6_sn3.f(r,lv);return r.ch(.5)?{vi:`Tính: ${ng(a)} · ${ng(b)}`,ans:a*b,sol:[`Cùng dấu thì tích dương, khác dấu thì tích âm.`,`${Math.abs(a)} · ${Math.abs(b)} = ${Math.abs(a*b)}, nên kết quả là ${sn(a*b)}.`]}:{vi:`Tính: ${ng(a*b)} : ${ng(a)}`,ans:b,sol:[`Chia hai số nguyên: cùng dấu thì thương dương, khác dấu thì thương âm.`,`Kết quả: ${sn(b)}.`]}}
 if(lv==2){if(r.ch(.5)){const a=r.int(2,5),n=r.int(2,a<3?7:4),v=Math.pow(-a,n);return{vi:`Tính (−${a})${sup(n)}.`,ans:v,sol:[`Có ${n} thừa số âm. ${n%2?"Số lẻ thừa số âm thì tích âm":"Số chẵn thừa số âm thì tích dương"}.`,`${a}${sup(n)} = ${Math.pow(a,n)}, nên kết quả là ${sn(v)}.`]}}
  const a=z(11,60),b=r.int(12,88),c=100-b;return{vi:`Tính nhanh: ${ng(a)} · ${b} + ${ng(a)} · ${c}`,ans:100*a,sol:[`Đặt ${ng(a)} làm thừa số chung: ${ng(a)} · (${b} + ${c}).`,`= ${ng(a)} · 100 = ${sn(100*a)}.`],steps:[["Trong ngoặc: ",100,""],["Kết quả: ",100*a,""]]}}
 if(r.ch(.5)){const n=r.int(15,99);return{vi:`Tính tích P = (−1) · (−1)² · (−1)³ · … · (−1)${sup(n)}.`,ans:(n*(n+1)/2)%2?-1:1,sol:[`(−1) mũ lẻ bằng −1, mũ chẵn bằng 1. Chỉ cần đếm số mũ lẻ từ 1 đến ${n}.`,`Có ${Math.ceil(n/2)} số mũ lẻ, tức là ${Math.ceil(n/2)} thừa số −1.`,`${Math.ceil(n/2)} là số ${Math.ceil(n/2)%2?"lẻ nên P = −1":"chẵn nên P = 1"}.`],steps:[["Số thừa số −1: ",Math.ceil(n/2),""],["P = ",(n*(n+1)/2)%2?-1:1,""]]}}
 const a=z(2,9),b=z(2,9),c=z(2,9),v=a*b-c*c;return{vi:`Tính giá trị của biểu thức x · y − z² khi x = ${sn(a)}, y = ${sn(b)}, z = ${sn(c)}.`,ans:v,sol:[`x · y = ${ng(a)} · ${ng(b)} = ${sn(a*b)}.`,`z² = ${ng(c)}² = ${c*c}.`,`${sn(a*b)} − ${c*c} = ${sn(v)}.`],steps:[["x · y = ",a*b,""],["z² = ",c*c,""],["Kết quả: ",v,""]]}},
 "Tích có số chẵn thừa số âm thì dương, số lẻ thừa số âm thì âm.");
def("n6_sn4","Z","Bỏ ngoặc, chuyển vế, tính hợp lí","Brackets and signs",(r,lv)=>{
 if(lv==1){const a=r.int(100,999),b=r.int(11,99);return{vi:`Bỏ ngoặc rồi tính: ${a} − (${a} − ${b})`,ans:b,sol:[`Trước ngoặc có dấu trừ: đổi dấu mọi số trong ngoặc.`,`${a} − ${a} + ${b} = ${b}.`]}}
 if(lv==2){const a=r.int(100,999),b=r.int(20,99),c=r.int(20,99),v=b-c;return{vi:`Tính hợp lí: (${a} + ${b}) − (${a} + ${c})`,ans:v,sol:[`Bỏ ngoặc: ${a} + ${b} − ${a} − ${c}.`,`Nhóm ${a} − ${a} = 0, còn ${b} − ${c} = ${sn(v)}.`],steps:[["Phần triệt tiêu: ",0,""],["Kết quả: ",v,""]]}}
 if(r.ch(.5)){const x=r.int(-20,20),a=r.int(3,40),b=r.int(3,40);return{vi:`Tìm số nguyên x, biết ${a} − (x − ${b}) = ${sn(a+b-x)}.`,ans:x,sol:[`Bỏ ngoặc: ${a} − x + ${b} = ${sn(a+b-x)}, tức là ${a+b} − x = ${sn(a+b-x)}.`,`x = ${a+b} − ${ng(a+b-x)} = ${sn(x)}.`],steps:[[`${a} + ${b} = `,a+b,""],["x = ",x,""]]}}
 const k=r.int(5,25),n=4*k;return{vi:`Tính S = 1 − 2 − 3 + 4 + 5 − 6 − 7 + 8 + … + ${n-3} − ${n-2} − ${n-1} + ${n}.`,ans:0,sol:[`Nhóm 4 số liên tiếp: (1 − 2 − 3 + 4) = 0, (5 − 6 − 7 + 8) = 0, …`,`Có ${n} : 4 = ${k} nhóm, nhóm nào cũng bằng 0 nên S = 0.`],steps:[["Mỗi nhóm bằng: ",0,""],["S = ",0,""]]}},
 "Bỏ ngoặc có dấu − đằng trước: đổi dấu tất cả các số hạng trong ngoặc.");
def("n6_sn5","Z","Ước, bội của số nguyên, tìm cặp số nguyên","Integer divisors",(r,lv)=>{
 const divs=n=>{const L=[];for(let i=1;i<=n;i++)if(n%i==0)L.push(i);return L};const n=r.pick([4,6,8,9,10,12,14,15,16,18,20,24]);const D=divs(n);
 if(lv==1)return{vi:`Số ${n} có tất cả bao nhiêu ước nguyên (tính cả ước âm)?`,ans:2*D.length,sol:[`Ước dương của ${n}: ${D.join("; ")} (${D.length} số).`,`Thêm các ước âm tương ứng: ${D.length} × 2 = ${2*D.length}.`]};
 if(lv==2){const p=r.pick([2,3,5,7,11,13]),a=r.int(1,9);const L=[-p-a,-1-a,1-a,p-a];const s=L.reduce((x,y)=>x+y,0);return{vi:`Tìm các số nguyên n để n + ${a} là ước của ${p}. Tổng các giá trị n tìm được bằng bao nhiêu?`,ans:s,sol:[`Ước của ${p}: −${p}; −1; 1; ${p}.`,`n + ${a} lần lượt bằng các số đó nên n = ${L.map(sn).join("; ")}.`,`Tổng: ${sn(s)}.`],steps:[["Số giá trị của n: ",4,""],["Tổng: ",s,""]]}}
 const a=r.int(1,6),b=r.int(1,6);if(r.ch(.5))return{vi:`Có bao nhiêu cặp số nguyên (x; y) thỏa mãn (x − ${a}) · (y + ${b}) = ${n}?`,ans:2*D.length,sol:[`x − ${a} phải là ước của ${n}. Số ${n} có ${2*D.length} ước nguyên.`,`Mỗi ước cho đúng một giá trị x và một giá trị y, nên có ${2*D.length} cặp.`]};
 const p=r.pick([2,3,5,7,11]),c=r.int(1,8);return{vi:`Tìm số nguyên n lớn nhất để n + ${p} chia hết cho n − ${c}.`,ans:p+2*c,sol:[`n + ${p} = (n − ${c}) + ${p+c}, nên n − ${c} phải là ước của ${p+c}.`,`n lớn nhất khi n − ${c} = ${p+c}, vậy n = ${p+2*c}.`],steps:[[`(n + ${p}) − (n − ${c}) = `,p+c,""],["n = ",p+2*c,""]]}},
 "Số nguyên a ≠ 0 có số ước nguyên gấp đôi số ước dương. n + a chia hết cho n + b khi a − b chia hết cho n + b.");
def("n6_tc2","P","Số chữ số 0 tận cùng, hai chữ số tận cùng","Trailing zeros",(r,lv)=>{
 const z5=n=>{let s=0;while(n>=5){n=Math.floor(n/5);s+=n}return s};
 if(lv==1){if(r.ch(.5)){const a=r.int(2,6),b=r.int(2,6),m=Math.min(a,b);return{vi:`Tích 2${sup(a)} · 5${sup(b)} có tận cùng là bao nhiêu chữ số 0?`,ans:m,sol:[`Mỗi cặp (2 · 5) = 10 cho một chữ số 0.`,`Ghép được ${m} cặp nên có ${m} chữ số 0.`]}}
  const n=r.int(10,24);return{vi:`Tích 1 · 2 · 3 · … · ${n} có tận cùng là bao nhiêu chữ số 0?`,ans:z5(n),sol:[`Trong tích, thừa số 2 nhiều hơn thừa số 5, nên đếm thừa số 5.`,`Các số chia hết cho 5: ${Array.from({length:Math.floor(n/5)},(_,i)=>5*(i+1)).join(", ")}, mỗi số cho một thừa số 5.`,`Có ${z5(n)} chữ số 0.`]}}
 if(lv==2){const n=r.int(26,99),a=Math.floor(n/5),b=Math.floor(n/25);return{vi:`Tích 1 · 2 · 3 · … · ${n} có tận cùng là bao nhiêu chữ số 0?`,ans:a+b,sol:[`Số các số chia hết cho 5: ${a}.`,`Các số chia hết cho 25 cho thêm một thừa số 5 nữa: ${b} số.`,`Tổng: ${a} + ${b} = ${a+b} chữ số 0.`],steps:[["Chia hết cho 5: ",a," số"],["Chia hết cho 25: ",b," số"],["Số chữ số 0: ",a+b,""]]}}
 if(r.ch(.5)){const n=r.int(20,400),c=["01","07","49","43"][n%4];return{vi:`Hai chữ số tận cùng của 7${sup(n)} là số nào? (viết đủ hai chữ số)`,ans:c,dis:["01","07","49","43"].filter(x=>x!=c),nonum:true,sol:[`7⁴ = 2401 có tận cùng 01, nên 7 mũ chia hết cho 4 có tận cùng 01.`,n%4?`${n} chia 4 dư ${n%4}, nên hai chữ số tận cùng giống 7${sup(n%4)} = ${Math.pow(7,n%4)}.`:`${n} chia hết cho 4.`,`Hai chữ số tận cùng: ${c}.`]}}
 const a=r.int(1,20)*5+1,b=a+r.int(4,12)*5;const f=Math.ceil(a/5),l=Math.floor(b/5);let s=0;for(let i=a;i<=b;i++){let x=i;while(x%5==0){s++;x/=5}}return{vi:`Tích ${a} · ${a+1} · ${a+2} · … · ${b} có tận cùng là bao nhiêu chữ số 0?`,ans:s,sol:[`Thừa số 2 nhiều hơn thừa số 5 nên chỉ đếm thừa số 5.`,`Các số chia hết cho 5: ${Array.from({length:l-f+1},(_,i)=>5*(f+i)).join(", ")} (${l-f+1} số).`,`${s-(l-f+1)?`Số chia hết cho 25, 125 cho thêm ${s-(l-f+1)} thừa số 5.`:"Không có số nào chia hết cho 25."} Tổng: ${s}.`]}},
 "Mỗi chữ số 0 tận cùng cần một cặp 2 · 5. Trong tích các số liên tiếp, chỉ cần đếm thừa số 5 (số chia hết cho 25 tính 2 lần).");
def("n6_tc3","P","Dùng chữ số tận cùng để tìm số dư, xét chia hết","Last digit and remainder",(r,lv)=>{
 const ld=(b,n)=>{const c=CYC[b];return c?c[(n%4+3)%4]:b%10};const b=r.pick([2,3,7,8]),n=r.int(10,300),d=ld(b,n);
 if(lv==1){const a=r.int(100,9999),k=r.pick([2,5,10]);return{vi:`Không đặt tính, hãy cho biết ${a} chia cho ${k} dư bao nhiêu.`,ans:a%k,sol:[`Khi chia cho ${k}, chỉ cần xét chữ số tận cùng là ${a%10}.`,`${a%10} chia ${k} dư ${a%k}.`]}}
 if(lv==2)return{vi:`Số ${b}${sup(n)} chia cho 5 dư bao nhiêu?`,ans:d%5,sol:[`${n} chia 4 dư ${n%4} nên ${b}${sup(n)} có chữ số tận cùng là ${d}.`,`Số tận cùng ${d} chia 5 dư ${d%5}.`],steps:[["Chữ số tận cùng: ",d,""],["Số dư: ",d%5,""]]};
 const b2=r.pick([2,3,7,8,4,9].filter(x=>x!=b)),n2=r.int(10,300),d2=ld(b2,n2);if(r.ch(.5)){const c=(10-(d+d2)%10)%10;return{vi:`Tìm chữ số a để tổng ${b}${sup(n)} + ${b2}${sup(n2)} + a chia hết cho 10.`,ans:c,sol:[`${b}${sup(n)} tận cùng ${d}; ${b2}${sup(n2)} tận cùng ${d2}.`,`Tổng hai số tận cùng ${(d+d2)%10}, nên cần a = ${c} để tận cùng là 0.`],steps:[["Tận cùng của tổng hai lũy thừa: ",(d+d2)%10,""],["a = ",c,""]]}}
 const ok=(d+d2)%5==0;return DS(`“Tổng ${b}${sup(n)} + ${b2}${sup(n2)} chia hết cho 5.”`,ok,[`${b}${sup(n)} tận cùng ${d}; ${b2}${sup(n2)} tận cùng ${d2}.`,`Tổng tận cùng ${(d+d2)%10}, ${ok?"là 0 hoặc 5 nên chia hết cho 5":"không phải 0 hay 5 nên không chia hết cho 5"}.`])},
 "Chia cho 2, 5, 10: chỉ cần biết chữ số tận cùng.");
def("n6_tap2","N","Biểu đồ Ven: số phần tử chung, riêng","Venn diagrams",(r,lv)=>{
 const c=r.int(3,12),a=r.int(4,18),b=r.int(4,18),o=r.int(1,8);const A=a+c,B=b+c;
 if(lv==1)return{vi:`Lớp 6A có ${A} bạn thích bóng đá, ${B} bạn thích cầu lông, trong đó ${c} bạn thích cả hai môn. Có bao nhiêu bạn thích ít nhất một trong hai môn?`,ans:a+b+c,sol:[`Cộng ${A} + ${B} thì ${c} bạn thích cả hai bị tính 2 lần.`,`${A} + ${B} − ${c} = ${a+b+c} bạn.`]};
 if(lv==2)return{vi:`Lớp có ${a+b+c+o} học sinh: ${A} bạn thích Toán, ${B} bạn thích Văn, ${o} bạn không thích môn nào trong hai môn. Có bao nhiêu bạn thích cả hai môn?`,ans:c,sol:[`Số bạn thích ít nhất một môn: ${a+b+c+o} − ${o} = ${a+b+c}.`,`Số bạn thích cả hai: ${A} + ${B} − ${a+b+c} = ${c}.`],steps:[["Thích ít nhất một môn: ",a+b+c,""],["Thích cả hai: ",c,""]]};
 const N=r.pick([100,120,150,200,300]),p=r.pick([[2,3],[2,5],[3,5],[3,4],[4,5]]),L=lcm(p[0],p[1]);const x=Math.floor(N/p[0]),y=Math.floor(N/p[1]),z=Math.floor(N/L);
 return{vi:`Từ 1 đến ${N} có bao nhiêu số chia hết cho ít nhất một trong hai số ${p[0]} và ${p[1]}?`,ans:x+y-z,sol:[`Chia hết cho ${p[0]}: ${x} số; chia hết cho ${p[1]}: ${y} số.`,`Chia hết cho cả hai (chia hết cho ${L}): ${z} số.`,`${x} + ${y} − ${z} = ${x+y-z} số.`],steps:[[`Chia hết cho ${p[0]}: `,x,""],[`Chia hết cho ${p[1]}: `,y,""],["Chia hết cho cả hai: ",z,""],["Kết quả: ",x+y-z,""]]}},
 "Số phần tử của ít nhất một tập = tập thứ nhất + tập thứ hai − phần chung.");
def("n6_lt2","A","Tìm x trong lũy thừa, so sánh lũy thừa","Power equations",(r,lv)=>{
 if(lv==1){const x=r.int(2,12),k=x>5?2:r.pick([2,3]);return{vi:`Tìm số tự nhiên x, biết x${sup(k)} = ${Math.pow(x,k)}.`,ans:x,sol:[`${Math.pow(x,k)} = ${x}${sup(k)}, nên x = ${x}.`]}}
 if(lv==2){const m=r.int(2,9),a=r.int(1,9),k=r.pick([2,2,3]);if(m+a>12)return G.n6_lt2.f(r,lv);if(r.ch(.5)){return{vi:`Tìm số tự nhiên x, biết (x + ${a})${sup(k)} = ${Math.pow(m+a,k)}.`,ans:m,sol:[`${Math.pow(m+a,k)} = ${m+a}${sup(k)} nên x + ${a} = ${m+a}.`,`x = ${m}.`],steps:[[`x + ${a} = `,m+a,""],["x = ",m,""]]}}
  return{vi:`Tìm số tự nhiên x, biết 2 · x${sup(k)} − ${a} = ${2*Math.pow(m,k)-a}.`,ans:m,sol:[`2 · x${sup(k)} = ${2*Math.pow(m,k)}, nên x${sup(k)} = ${Math.pow(m,k)} = ${m}${sup(k)}.`,`x = ${m}.`],steps:[[`x${sup(k)} = `,Math.pow(m,k),""],["x = ",m,""]]}}
 const P=r.pick([[4,2,8,3,2],[9,2,27,3,3],[25,2,125,3,5],[8,3,16,4,2]]),k=r.int(4,12);let m=r.int(3,11);const e1=P[1]*k,e2=P[3]*m;if(e1==e2)return G.n6_lt2.f(r,lv);const s1=P[0]+sup(k),s2=P[2]+sup(m),big=e1>e2?s1:s2;
 return{vi:`Trong hai số ${s1} và ${s2}, số nào lớn hơn?`,ans:big,dis:[e1>e2?s2:s1,"Hai số bằng nhau"],nonum:true,sol:[`Đưa về cùng cơ số ${P[4]}: ${s1} = ${P[4]}${sup(e1)}; ${s2} = ${P[4]}${sup(e2)}.`,`Cùng cơ số, số mũ ${Math.max(e1,e2)} > ${Math.min(e1,e2)} nên ${big} lớn hơn.`]}},
 "Hai lũy thừa bằng nhau, cùng số mũ thì cơ số bằng nhau (số tự nhiên). So sánh: đưa về cùng cơ số.");
def("n6_ch2","N","Số dư của tổng, tìm n để chia hết","Remainders",(r,lv)=>{
 if(lv==1){const k=r.pick([3,4,5,6,7,8,9]),p=r.int(1,k-1),q=r.int(1,k-1);return{vi:`Số a chia cho ${k} dư ${p}, số b chia cho ${k} dư ${q}. Tổng a + b chia cho ${k} dư bao nhiêu?`,ans:(p+q)%k,sol:[`Số dư của tổng bằng số dư của tổng hai số dư: ${p} + ${q} = ${p+q}.`,`${p+q} chia ${k} dư ${(p+q)%k}.`]}}
 if(lv==2){const p=r.pick([[3,"3"],[9,"9"]]),a=r.int(1,9),b=r.int(1,9),c=r.int(0,9);const L=[];for(let x=0;x<=9;x++)if((a+b+c+x)%p[0]==0)L.push(x);const n=L.length;return{vi:`Có bao nhiêu chữ số * để số ${a}*${b}${c} chia hết cho ${p[1]}?`,ans:n,sol:[`Tổng các chữ số: ${a} + * + ${b} + ${c} = ${a+b+c} + *.`,`Phải chia hết cho ${p[1]}: * ∈ {${L.join("; ")}}.`,`Có ${n} chữ số.`],steps:[["Tổng các chữ số đã biết: ",a+b+c,""],["Số chữ số thỏa mãn: ",n,""]]}}
 const b=r.int(1,4),k=r.pick([6,8,9,10,12,15,16,18,20]),a=b+k;const D=[];for(let i=1;i<=k;i++)if(k%i==0&&i-b>=0)D.push(i-b);if(!D.length)return G.n6_ch2.f(r,lv);
 return{vi:`Có bao nhiêu số tự nhiên n để n + ${a} chia hết cho n + ${b}?`,ans:D.length,sol:[`n + ${a} = (n + ${b}) + ${k}, nên n + ${b} phải là ước của ${k}.`,`n + ${b} ≥ ${b} nên n ∈ {${D.join("; ")}}.`,`Có ${D.length} số.`],steps:[[`(n + ${a}) − (n + ${b}) = `,k,""],["Có tất cả: ",D.length," số"]]}},
 "Tổng chia hết khi tổng các số dư chia hết. Tách n + a = (n + b) + phần còn lại.");
def("n6_uc2","N","Tìm hai số biết ƯCLN, BCNN, tích hoặc tổng","Numbers from GCD",(r,lv)=>{
 if(lv==1){const g=r.int(2,9),p=r.int(2,7),q=r.int(2,7);if(gcd(p,q)!=1)return G.n6_uc2.f(r,lv);const a=g*p,b=g*q;return{vi:`Hai số có ƯCLN bằng ${g} và BCNN bằng ${g*p*q}. Một số là ${a}. Tìm số kia.`,ans:b,sol:[`Tích hai số = ƯCLN × BCNN = ${g} × ${g*p*q} = ${g*g*p*q}.`,`Số kia: ${g*g*p*q} : ${a} = ${b}.`],steps:[["Tích hai số: ",g*g*p*q,""],["Số kia: ",b,""]]}}
 if(lv==2){const g=r.int(3,15),k=r.pick([3,4,6]);const c=k==3?[1,2]:k==4?[1,3]:[1,5];return{vi:`Hai số tự nhiên có tổng bằng ${g*k} và ƯCLN bằng ${g}. Tìm số lớn.`,ans:g*c[1],sol:[`Đặt hai số là ${g} × m và ${g} × n, m và n nguyên tố cùng nhau.`,`m + n = ${g*k} : ${g} = ${k}, chỉ có cặp ${c[0]} và ${c[1]} nguyên tố cùng nhau.`,`Số lớn: ${g} × ${c[1]} = ${g*c[1]}.`],steps:[["m + n = ",k,""],["Số lớn: ",g*c[1],""]]}}
 const g=r.int(6,20),p=r.int(2,7),q=r.int(2,7),u=r.int(1,5),v=r.int(1,5);if(gcd(p,q)!=1||p==q)return G.n6_uc2.f(r,lv);const A=g*p+u,B=g*q+v;
 return{vi:`Tìm số tự nhiên lớn nhất sao cho ${A} chia cho số đó dư ${u} và ${B} chia cho số đó dư ${v}.`,ans:g,sol:[`${A} − ${u} = ${A-u} và ${B} − ${v} = ${B-v} đều chia hết cho số cần tìm.`,`Số lớn nhất là ƯCLN(${A-u}, ${B-v}) = ${g} (lớn hơn các số dư, thỏa mãn).`],steps:[["Số thứ nhất bớt dư: ",A-u,""],["Số thứ hai bớt dư: ",B-v,""],["ƯCLN: ",g,""]]}},
 "Tích hai số = ƯCLN × BCNN. Đặt a = ƯCLN × m, b = ƯCLN × n với m, n nguyên tố cùng nhau.");
def("n6_ps2","F","Tổng phân số theo quy luật, so sánh phân số","Fraction sums",(r,lv)=>{
 if(lv==1){const n=r.int(3,30);return{vi:`Viết hiệu 1/${n} − 1/${n+1} dưới dạng một phân số tối giản.`,ans:`1/${n*(n+1)}`,sol:[`Quy đồng mẫu ${n} × ${n+1} = ${n*(n+1)}: ${n+1}/${n*(n+1)} − ${n}/${n*(n+1)}.`,`= 1/${n*(n+1)}.`]}}
 if(lv==2){const n=r.int(5,99);return{vi:`Tính tổng: 1/(1·2) + 1/(2·3) + 1/(3·4) + … + 1/(${n}·${n+1}).`,ans:`${n}/${n+1}`,sol:[`Tách 1/(1·2) = 1 − 1/2; 1/(2·3) = 1/2 − 1/3; …`,`Các phân số ở giữa triệt tiêu, còn 1 − 1/${n+1} = ${n}/${n+1}.`]}}
 const d=r.pick([2,3,4,5]),a=r.pick([1,2,3].filter(x=>gcd(x,d)==1)),n=r.int(5,15),e=a+n*d;return{vi:`Tính tổng: ${d}/(${a}·${a+d}) + ${d}/(${a+d}·${a+2*d}) + … + ${d}/(${e-d}·${e}).`,ans:fr(e-a,a*e),sol:[`Hai thừa số ở mẫu hơn kém nhau ${d}, đúng bằng tử, nên ${d}/(${a}·${a+d}) = 1/${a} − 1/${a+d}; …`,`Còn lại 1/${a} − 1/${e} = ${e-a}/${a*e}${gcd(e-a,a*e)>1?" = "+fr(e-a,a*e):""}.`]}},
 "1/(n·(n + 1)) = 1/n − 1/(n + 1). Cộng nhiều hiệu liên tiếp thì phần giữa triệt tiêu.");
def("n6_ps3","F","Bài toán làm chung công việc, vòi nước","Work problems",(r,lv)=>{
 const P=r.pick([[3,6,2],[4,12,3],[6,12,4],[10,15,6],[12,6,4],[20,30,12],[8,24,6],[5,20,4],[15,30,10],[12,24,8]]);const [a,b,t]=P;
 if(lv==1){const n=r.int(3,12),k=r.int(2,n-1);return{vi:`Một người làm xong một công việc trong ${n} giờ. Trong ${k} giờ, người đó làm được mấy phần công việc? (viết phân số tối giản)`,ans:fr(k,n),sol:[`Mỗi giờ làm được 1/${n} công việc.`,`${k} giờ: ${k} × 1/${n} = ${k}/${n}${gcd(k,n)>1?" = "+fr(k,n):""}.`]}}
 if(lv==2)return{vi:`Vòi thứ nhất chảy một mình đầy bể trong ${a} giờ, vòi thứ hai trong ${b} giờ. Mở cả hai vòi cùng lúc thì sau bao nhiêu giờ đầy bể?`,ans:t,sol:[`Mỗi giờ hai vòi chảy được 1/${a} + 1/${b} = 1/${t} bể.`,`Thời gian đầy bể: 1 : 1/${t} = ${t} giờ.`]};
 return{vi:`Hai đội cùng làm thì xong công việc trong ${t} ngày. Đội thứ nhất làm một mình thì xong trong ${a} ngày. Đội thứ hai làm một mình thì xong trong bao nhiêu ngày?`,ans:b,sol:[`Mỗi ngày cả hai đội làm được 1/${t} công việc, đội thứ nhất làm được 1/${a}.`,`Đội thứ hai mỗi ngày làm được 1/${t} − 1/${a} = 1/${b} công việc.`,`Đội thứ hai làm một mình: ${b} ngày.`]}},
 "Coi cả công việc là 1. Làm xong trong n giờ thì mỗi giờ làm được 1/n công việc.");

/* ===================== 14 CHUYÊN ĐỀ ===================== */
const T=[
{id:"taphop",ic:"🔢",ten:"Tập hợp, số tự nhiên",mo:"Số phần tử · ghi số, số La Mã · lập số · viết thêm chữ số",gens:["n6_tap","n6_so","t6_digits","n6_tap2"],
 bai:{nd:"Đề hỏi tập hợp có <b>bao nhiêu phần tử</b>, cách ghi số (số La Mã, số lớn nhất, nhỏ nhất), hoặc bài <b>viết thêm chữ số</b> vào một số.",
  bc:"Một tập hợp cho bởi tính chất (ví dụ x ∈ ℕ, 5 ≤ x &lt; 20) thực chất là một <b>dãy số cách đều</b>, nên đếm như đếm dãy. Trong hệ thập phân, mỗi chữ số đứng ở hàng cao hơn một bậc thì giá trị gấp 10 lần: viết thêm chữ số c vào bên phải số A được <b>10 × A + c</b>.",
  cl:["Liệt kê vài phần tử đầu, vài phần tử cuối để thấy quy luật.","Đếm: (số cuối − số đầu) : khoảng cách + 1. Xem kĩ dấu &lt; hay ≤ ở hai đầu.","Bài viết thêm chữ số: gọi số cần tìm là A, viết số mới theo A rồi lập đẳng thức.","Số La Mã: I = 1, V = 5, X = 10; chữ nhỏ đứng trước chữ lớn thì trừ."],
  vd:[{de:"A = {x ∈ ℕ | 12 ≤ x &lt; 40}. A có bao nhiêu phần tử?",giai:["A gồm 12, 13, …, 39 (không lấy 40).","Số phần tử: 39 − 12 + 1 = <b>28</b>."]},
   {de:"Viết thêm chữ số 7 vào bên phải một số có hai chữ số thì số đó tăng thêm 448 đơn vị. Tìm số đó.",giai:["Gọi số đó là A. Số mới: 10 × A + 7.","10 × A + 7 − A = 9 × A + 7 = 448 ⇒ 9 × A = 441.","A = <b>49</b>. Thử lại: 497 − 49 = 448 ✓."]}],
  loi:["Quên +1 khi đếm các số từ a đến b.","Đếm cả số ở đầu có dấu &lt; (không được lấy).","Viết số lớn nhất có các chữ số khác nhau mà lặp chữ số."],
  thu:"Đếm xong, thử liệt kê 3 số đầu và 3 số cuối xem đã đúng chưa. Bài tìm số thì thay số tìm được vào đề để kiểm tra."}},
{id:"luythua",ic:"⚡",ten:"Lũy thừa, thứ tự phép tính",mo:"Nhân chia lũy thừa · tìm số mũ · so sánh lũy thừa · biểu thức có ngoặc",gens:["n6_lt","n6_bt","t6_order","n6_lt2"],
 bai:{nd:"Đề có <b>lũy thừa</b> (aⁿ): tính, viết gọn, tìm số mũ, so sánh hai lũy thừa; hoặc tính biểu thức nhiều phép tính, nhiều ngoặc.",
  bc:"aⁿ là tích của n thừa số a. Nhân aᵐ · aⁿ là ghép hai dãy thừa số nên có <b>m + n</b> thừa số; chia thì bớt đi nên số mũ <b>trừ</b>. Muốn so sánh hai lũy thừa khác cơ số và khác số mũ, ta biến đổi cho <b>cùng số mũ</b> (so cơ số) hoặc <b>cùng cơ số</b> (so số mũ).",
  cl:["Viết gọn: cùng cơ số thì cộng (nhân) hoặc trừ (chia) số mũ.","Tìm n: đưa hai vế về cùng cơ số rồi cho số mũ bằng nhau.","So sánh: tìm ước chung của hai số mũ, ví dụ 2³⁰ = 8¹⁰ và 3²⁰ = 9¹⁰.","Thứ tự phép tính: ( ) → [ ] → { }; trong mỗi ngoặc: lũy thừa → nhân, chia → cộng, trừ."],
  vd:[{de:"Tìm n biết 3ⁿ · 9 = 243.",giai:["9 = 3², 243 = 3⁵.","3ⁿ · 3² = 3ⁿ⁺² = 3⁵ ⇒ n + 2 = 5.","n = <b>3</b>."]},
   {de:"So sánh 2³⁰⁰ và 3²⁰⁰.",giai:["2³⁰⁰ = (2³)¹⁰⁰ = 8¹⁰⁰; 3²⁰⁰ = (3²)¹⁰⁰ = 9¹⁰⁰.","8 &lt; 9 nên <b>2³⁰⁰ &lt; 3²⁰⁰</b>."]}],
  loi:["Nhân lũy thừa mà nhân luôn số mũ (2³ · 2⁴ = 2¹² là SAI, đúng là 2⁷).","Nghĩ 2³ = 6 (đúng là 8).","Làm phép cộng trước phép nhân khi không có ngoặc."],
  thu:"Tính lại bằng cách khác (ví dụ tính giá trị thật của lũy thừa nhỏ) để kiểm tra. Đánh dấu thứ tự từng phép tính bằng số 1, 2, 3."}},
{id:"tinhnhanh",ic:"🧮",ten:"Tính nhanh, tính hợp lí",mo:"Đặt thừa số chung · nhóm tròn trăm · 25 × 4 · biểu thức bằng 0",gens:["n6_tn","t6_quick","t6_eq"],
 bai:{nd:"Đề yêu cầu <b>tính nhanh, tính hợp lí</b> hoặc tìm x trong biểu thức có nhiều số lớn.",
  bc:"Phép nhân có <b>tính chất phân phối</b>: a × b + a × c = a × (b + c). Nếu b + c tròn chục, tròn trăm thì tính rất nhanh. Phép nhân, phép cộng có tính <b>giao hoán, kết hợp</b> nên ta được đổi chỗ, nhóm các số “đẹp” với nhau (25 với 4, 125 với 8, 5 với 2).",
  cl:["Tìm thừa số giống nhau ở các tích rồi đặt ra ngoài ngoặc.","Tìm cặp số cộng lại tròn chục, tròn trăm.","Nhóm 25 × 4 = 100, 125 × 8 = 1000, 5 × 2 = 10.","Nếu có một thừa số bằng 0 thì cả tích bằng 0, không cần tính phần còn lại."],
  vd:[{de:"Tính nhanh: 37 × 64 + 37 × 36.",giai:["Thừa số chung 37: 37 × (64 + 36).","= 37 × 100 = <b>3700</b>."]},
   {de:"Tính nhanh: 4 × 125 × 25 × 8.",giai:["Nhóm: (4 × 25) × (125 × 8).","= 100 × 1000 = <b>100 000</b>."]}],
  loi:["Đặt thừa số chung nhưng quên một số hạng.","Tính lần lượt từ trái sang phải nên rất lâu, dễ sai."],
  thu:"Ước lượng kết quả trước (khoảng bao nhiêu), tính xong so lại. Hoặc tính thử theo cách thường một lần."}},
{id:"dayso",ic:"🪜",ten:"Dãy cách đều, tính tổng",mo:"Số số hạng · số hạng thứ n · tổng dãy · đánh số trang sách",gens:["n6_day","t6_sum","t6_seq","t6_letters","t6_grow"],
 bai:{nd:"Đề cho một <b>dãy số cách đều</b> (hai số liền nhau hơn kém nhau cùng một số), hỏi số số hạng, số hạng thứ n, tổng; hoặc bài đánh số trang sách.",
  bc:"Dãy cách đều giống hàng cây trồng cách đều: <b>số khoảng = số hạng − 1</b>. Ghép số đầu với số cuối, số thứ hai với số áp cuối… các cặp có tổng bằng nhau, nên tổng = (đầu + cuối) × số số hạng : 2.",
  cl:["Tìm khoảng cách d giữa hai số liền nhau.","Số số hạng = (cuối − đầu) : d + 1.","Số hạng thứ n = đầu + (n − 1) × d.","Tổng = (đầu + cuối) × số số hạng : 2.","Đánh số trang: chia ra trang có 1, 2, 3 chữ số (9 trang, 90 trang, …)."],
  vd:[{de:"Tính 2 + 5 + 8 + … + 92.",giai:["d = 3. Số số hạng: (92 − 2) : 3 + 1 = 31.","Tổng: (2 + 92) × 31 : 2 = <b>1457</b>."]},
   {de:"Đánh số trang một quyển sách dày 150 trang cần bao nhiêu chữ số?",giai:["Trang 1–9: 9 chữ số. Trang 10–99: 90 × 2 = 180.","Trang 100–150: 51 × 3 = 153.","Tổng: 9 + 180 + 153 = <b>342</b>."]}],
  loi:["Quên +1 khi đếm số số hạng.","Trang 10–99 là 90 trang (không phải 89).","Số hạng thứ n lấy n × d thay vì (n − 1) × d."],
  thu:"Thử với dãy ngắn (ví dụ 3 số hạng) xem công thức có đúng không."}},
{id:"tancung",ic:"🔚",ten:"Chữ số tận cùng",mo:"Tận cùng của tích · chu kì lũy thừa · tận cùng của tổng",gens:["n6_tc","t6_last","n6_tc2","n6_tc3"],
 bai:{nd:"Đề hỏi <b>chữ số tận cùng</b> của một tích, một lũy thừa rất lớn (như 7²⁰²⁶), hoặc của một tổng các lũy thừa.",
  bc:"Chữ số tận cùng của tích <b>chỉ phụ thuộc chữ số tận cùng</b> của các thừa số. Nhân liên tục một chữ số với chính nó, chữ số tận cùng lặp lại theo chu kì: 2 → 4 → 8 → 6 → 2…; 3 → 9 → 7 → 1 → 3…; 7 → 9 → 3 → 1…; 8 → 4 → 2 → 6…",
  cl:["Chỉ giữ chữ số tận cùng của cơ số.","Tận cùng 0, 1, 5, 6: giữ nguyên. Tận cùng 4, 9: chu kì 2 (mũ lẻ giữ nguyên, mũ chẵn ra 6 hoặc 1).","Tận cùng 2, 3, 7, 8: lấy số mũ chia 4, xem số dư để chọn vị trí trong chu kì (dư 0 lấy vị trí thứ 4).","Tổng: tìm tận cùng từng số rồi cộng."],
  vd:[{de:"Tìm chữ số tận cùng của 7²⁰²⁶.",giai:["Chu kì của 7: 7, 9, 3, 1.","2026 : 4 dư 2 → vị trí thứ 2.","Tận cùng: <b>9</b>."]},
   {de:"Tận cùng của 2¹⁰⁰ + 3¹⁰⁰?",giai:["100 chia hết cho 4 → vị trí thứ 4: 2¹⁰⁰ tận cùng 6, 3¹⁰⁰ tận cùng 1.","6 + 1 = 7. Đáp số: <b>7</b>."]}],
  loi:["Số mũ chia hết cho 4 mà lấy vị trí thứ nhất (phải là thứ 4).","Xét cả cơ số mà không chỉ chữ số tận cùng."],
  thu:"Kiểm tra với số mũ nhỏ: ví dụ 7² = 49 tận cùng 9 (vị trí 2)."}},
{id:"chiahet",ic:"➗",ten:"Dấu hiệu chia hết",mo:"Chia hết cho 2, 3, 5, 9 · tìm chữ số · đếm số chia hết · số dư",gens:["n6_ch","t6_rem","t6_mult","n6_ch2"],
 bai:{nd:"Đề hỏi một số có <b>chia hết</b> cho 2, 3, 5, 9 không; tìm chữ số còn thiếu; đếm số chia hết; hoặc bài toán <b>số dư</b>.",
  bc:"10, 100, 1000… đều chia hết cho 2 và 5 nên chỉ cần xét chữ số tận cùng. Còn 10 = 9 + 1, 100 = 99 + 1… nên một số và <b>tổng các chữ số</b> của nó có cùng số dư khi chia cho 3 và cho 9.",
  cl:["Chia hết cho cả 2 và 5 ⇒ tận cùng là 0.","Chia hết cho 9 ⇒ tổng các chữ số chia hết cho 9 (cho 3 cũng vậy).","Tìm chữ số: tính tổng các chữ số đã biết, thêm chữ số cần tìm cho đủ bội của 9 (hoặc 3).","Chia hết cho cả a và b (a, b không có ước chung) ⇔ chia hết cho a × b."],
  vd:[{de:"Tìm x, y để 37xy chia hết cho cả 2, 5 và 9.",giai:["Chia hết cho 2 và 5 ⇒ y = 0.","3 + 7 + x + 0 = 10 + x chia hết cho 9 ⇒ x = 8.","Số cần tìm: <b>3780</b>."]},
   {de:"Từ 1 đến 100 có bao nhiêu số chia hết cho cả 2 và 3?",giai:["Chia hết cho 2 và 3 ⇔ chia hết cho 6.","100 : 6 = 16 dư 4 ⇒ có <b>16</b> số."]}],
  loi:["Chia hết cho 3 thì nghĩ là chia hết cho 9 (ngược lại mới đúng).","Chia hết cho 4 và 6 ⇒ nghĩ là chia hết cho 24 (thật ra chỉ chắc chia hết cho 12)."],
  thu:"Thay chữ số tìm được vào, cộng lại các chữ số để kiểm tra."}},
{id:"nguyento",ic:"🧱",ten:"Số nguyên tố, ƯCLN, BCNN",mo:"Số nguyên tố · ước, số ước · bài toán chia đều, xếp hàng",gens:["n6_uc","t6_prime","t6_gcd","t6_divs","n6_uc2"],
 bai:{nd:"Đề hỏi số nguyên tố, phân tích ra thừa số nguyên tố, số ước; hoặc bài toán thực tế: <b>chia đều nhiều nhất</b> (ƯCLN), <b>gặp lại, xếp hàng vừa đủ</b> (BCNN).",
  bc:"Mọi số tự nhiên lớn hơn 1 đều viết được thành tích các số nguyên tố, như “mã gen” của số đó. ƯCLN lấy phần <b>chung</b> của hai mã gen (số mũ nhỏ nhất), BCNN lấy <b>tất cả</b> (số mũ lớn nhất).",
  cl:["Phân tích mỗi số ra thừa số nguyên tố.","ƯCLN: thừa số chung, mũ nhỏ nhất. BCNN: mọi thừa số, mũ lớn nhất.","Nhận dạng: “nhiều nhất, lớn nhất, chia đều” → ƯCLN; “ít nhất, cùng lúc, lại gặp, xếp hàng đều đủ” → BCNN.","Xếp hàng thừa r: bớt r rồi tìm bội chung trong khoảng cho trước."],
  vd:[{de:"Có 24 bút và 36 vở chia đều thành nhiều phần nhất. Mỗi phần có mấy bút, mấy vở?",giai:["Số phần = ƯCLN(24, 36) = 12.","Mỗi phần: 24 : 12 = <b>2 bút</b>, 36 : 12 = <b>3 vở</b>."]},
   {de:"Số học sinh khoảng 100 đến 150, xếp hàng 4, 5, 6 đều thừa 1. Tìm số học sinh.",giai:["Bớt 1 thì chia hết cho 4, 5, 6 ⇒ là bội của BCNN = 60.","Bội của 60 trong khoảng 99 đến 149: 120.","Số học sinh: <b>121</b>."]}],
  loi:["Nhầm ƯCLN với BCNN.","Coi 1 là số nguyên tố (1 không phải số nguyên tố).","Xếp hàng thừa 1 nhưng quên cộng 1 vào kết quả."],
  thu:"Kiểm tra: BCNN chia hết cho cả hai số; ƯCLN là ước của cả hai số."}},
{id:"songuyen",ic:"🌡️",ten:"Số nguyên",mo:"Nhiệt độ, độ cao · cộng trừ số nguyên · tổng dãy đan dấu · tìm x",gens:["n6_sn","n6_sn2","n6_sn3","n6_sn4","n6_sn5"],
 bai:{nd:"Đề có <b>số âm</b>: nhiệt độ dưới 0°C, độ sâu dưới mực nước biển, tiền nợ; tính tổng, tìm x, so sánh số nguyên.",
  bc:"Trên trục số, cộng một số dương là đi sang phải, cộng một số âm là đi sang trái. Trừ một số chính là <b>cộng với số đối</b> của nó. Hai số đối nhau cộng lại bằng 0 nên trong một tổng dài, hãy tìm các cặp đối nhau để triệt tiêu.",
  cl:["Cùng dấu: cộng phần số, giữ dấu chung.","Khác dấu: lấy phần số lớn trừ phần số bé, lấy dấu của số có phần số lớn hơn.","a − b = a + (−b). Chuyển vế phải đổi dấu.","Tổng dãy đan dấu 1 − 2 + 3 − 4 …: ghép từng cặp, mỗi cặp bằng −1."],
  vd:[{de:"Tính tổng các số nguyên x với −5 ≤ x ≤ 7.",giai:["Các cặp (−5; 5), (−4; 4), … có tổng 0.","Còn lại 6 + 7 = <b>13</b>."]},
   {de:"Tính 1 − 2 + 3 − 4 + … + 99 − 100.",giai:["Ghép 50 cặp (1 − 2), (3 − 4), …, mỗi cặp bằng −1.","Tổng: 50 × (−1) = <b>−50</b>."]}],
  loi:["Quên đổi dấu khi chuyển vế.","Nghĩ −8 lớn hơn −3 (vì 8 lớn hơn 3).","Trừ số âm mà không đổi thành cộng."],
  thu:"Vẽ trục số nhỏ để kiểm tra phép cộng, trừ. Thay x tìm được vào đề."}},
{id:"hinhphang",ic:"🔷",ten:"Hình phẳng, đối xứng",mo:"Hình thoi, bình hành, thang cân · lối đi trong vườn · trục và tâm đối xứng",gens:["n6_hp","n6_dx","t6_sq","t6_tri"],
 bai:{nd:"Đề hỏi <b>chu vi, diện tích</b> các hình trong SGK lớp 6 (vuông, chữ nhật, thoi, bình hành, thang cân), bài lối đi trong vườn, hoặc <b>trục, tâm đối xứng</b>.",
  bc:"Diện tích hình bình hành bằng hình chữ nhật cùng đáy, cùng chiều cao (cắt một tam giác ở bên này ghép sang bên kia). Hình thoi là nửa hình chữ nhật có hai cạnh bằng hai đường chéo. Bài lối đi: <b>dồn các mảnh lại</b> thành một hình chữ nhật nhỏ hơn.",
  cl:["Chữ nhật: P = (dài + rộng) × 2, S = dài × rộng. Vuông: P = cạnh × 4, S = cạnh × cạnh.","Thoi: S = d₁ × d₂ : 2. Bình hành: S = đáy × cao. Thang: S = (đáy lớn + đáy bé) × cao : 2.","Biết chu vi và hiệu hai cạnh: nửa chu vi là tổng, rồi dùng tổng – hiệu.","Lối đi cắt ngang: chiều dài và chiều rộng mỗi chiều bớt đi bề rộng lối đi."],
  vd:[{de:"Hình chữ nhật có chu vi 54 m, dài hơn rộng 7 m. Tính diện tích.",giai:["Nửa chu vi: 27 m. Rộng: (27 − 7) : 2 = 10 m, dài 17 m.","Diện tích: 17 × 10 = <b>170 m²</b>."]},
   {de:"Hình thoi có hai đường chéo 10 cm và 6 cm. Tính diện tích.",giai:["S = 10 × 6 : 2 = <b>30 cm²</b>."]}],
  loi:["Hình thoi quên chia 2.","Dùng cạnh bên của hình bình hành làm chiều cao.","Nghĩ hình bình hành có trục đối xứng (nó chỉ có tâm đối xứng)."],
  thu:"Kiểm tra đơn vị (cm hay cm², m hay m²). Vẽ hình nháp, ghi số đo lên hình."}},
{id:"phanso",ic:"🍕",ten:"Phân số (học trước)",mo:"Rút gọn, so sánh · phân số của một số · tìm một số · phần còn lại",gens:["n6_ps","t6_fadd","t6_fcmp","n6_ps2","n6_ps3"],
 bai:{nd:"Đề có <b>phân số</b>: rút gọn, so sánh, cộng trừ; tìm m/n của một số; tìm một số biết m/n của nó; bài toán “phần còn lại” nhiều ngày.",
  bc:"Phân số m/n của một lượng là chia lượng đó thành n phần bằng nhau rồi lấy m phần. Nên muốn tìm <b>cả lượng</b> khi biết m phần, ta tìm 1 phần (chia m) rồi nhân n. Bài nhiều ngày: “phần còn lại” thay đổi mỗi ngày, phải tính phân số so với <b>cả cuốn sách</b>.",
  cl:["Rút gọn: chia tử và mẫu cho ƯCLN.","m/n của a = a × m/n. Một số mà m/n của nó là a: a : m/n.","Bài phần còn lại: sau mỗi ngày tính phần còn lại so với cả cuốn sách.","Tìm phân số ứng với số trang đã biết rồi chia."],
  vd:[{de:"3/5 quãng đường là 45 km. Cả quãng đường dài bao nhiêu?",giai:["1/5 quãng đường: 45 : 3 = 15 km.","Cả quãng đường: 15 × 5 = <b>75 km</b>."]},
   {de:"Ngày 1 đọc 1/3 cuốn sách, ngày 2 đọc 1/2 số trang còn lại, ngày 3 đọc nốt 40 trang. Cuốn sách có mấy trang?",giai:["Sau ngày 1 còn 2/3 cuốn. Ngày 2 đọc một nửa, còn 1/3 cuốn.","1/3 cuốn = 40 trang ⇒ cả cuốn <b>120 trang</b>."]}],
  loi:["Ngày 2 đọc 1/2 “số còn lại” mà tính 1/2 cả cuốn.","Kết quả phân số chưa rút gọn."],
  thu:"Thử lại: tính số trang đọc từng ngày, cộng lại phải bằng cả cuốn."}},
{id:"thapphan",ic:"💯",ten:"Số thập phân, phần trăm (học trước)",mo:"Tính với số thập phân · tỉ số phần trăm · giảm giá · tăng rồi giảm",gens:["n6_pt","t6_dec","t6_pct","t6_int"],
 bai:{nd:"Đề có <b>số thập phân</b> hoặc <b>phần trăm</b>: tính a% của một số, tỉ số phần trăm, giảm giá, tiền lãi, tăng rồi giảm.",
  bc:"Phần trăm là phân số có mẫu 100: 25% = 25/100. “Giảm 20%” nghĩa là chỉ còn phải trả <b>80%</b>. Tăng rồi giảm cùng một số phần trăm KHÔNG về giá cũ, vì lần thứ hai tính trên số khác.",
  cl:["a% của N = N × a : 100.","Tỉ số phần trăm của a và b = a : b × 100%.","Giá sau giảm p% = giá × (100 − p)%. Sau tăng p% = giá × (100 + p)%.","Nhiều lần thay đổi: tính lần lượt, mỗi lần trên kết quả của lần trước."],
  vd:[{de:"Áo giá 250 nghìn đồng, giảm 20%. Giá mới?",giai:["Còn phải trả 80%: 250 × 80 : 100 = <b>200 nghìn đồng</b>."]},
   {de:"Giá 400, tăng 10% rồi giảm 10%. Giá cuối?",giai:["Sau tăng: 400 × 110% = 440.","Sau giảm: 440 × 90% = <b>396</b> (thấp hơn giá cũ)."]}],
  loi:["Tăng 10% rồi giảm 10% nghĩ là về giá cũ.","Tỉ số phần trăm quên nhân 100.","Đặt dấu phẩy sai khi nhân số thập phân."],
  thu:"Ước lượng: giảm giá thì giá mới phải nhỏ hơn giá cũ; 50% là một nửa, 25% là một phần tư."}},
{id:"diemgoc",ic:"📐",ten:"Điểm, đoạn thẳng, góc (học trước)",mo:"Đếm đoạn thẳng · trung điểm · đếm góc · góc giữa hai kim đồng hồ",gens:["n6_dg","n6_goc","n6_doan","n6_dem"],
 bai:{nd:"Đề hỏi <b>đếm số đoạn thẳng, số góc</b>; tính độ dài khi có <b>trung điểm</b>; hoặc góc tạo bởi hai kim đồng hồ.",
  bc:"Mỗi đoạn thẳng ứng với <b>một cặp điểm</b>, mỗi góc ứng với <b>một cặp tia</b>. Từ n điểm, mỗi điểm nối được n − 1 điểm khác, nhưng mỗi đoạn bị đếm hai lần, nên có n × (n − 1) : 2 đoạn. Mặt đồng hồ chia 360° thành 12 phần, mỗi phần 30°.",
  cl:["Đếm đoạn thẳng (không 3 điểm thẳng hàng): n × (n − 1) : 2.","Đếm góc từ n tia chung gốc: n × (n − 1) : 2.","Trung điểm M của AB: AM = MB = AB : 2.","Kim đồng hồ: mỗi khoảng giữa hai số là 30°; mỗi 30 phút kim giờ đi thêm 15°."],
  vd:[{de:"Có 6 điểm, không có 3 điểm nào thẳng hàng. Vẽ được bao nhiêu đoạn thẳng?",giai:["6 × 5 : 2 = <b>15</b> đoạn."]},
   {de:"C nằm giữa A và B, AC = 6 cm, CB = 10 cm. M, N là trung điểm AC, CB. Tính MN.",giai:["MC = 3 cm, CN = 5 cm.","MN = 3 + 5 = <b>8 cm</b> (bằng nửa AB)."]}],
  loi:["Quên chia 2 khi đếm đoạn thẳng, góc.","Lúc 3 giờ 30 nghĩ kim giờ vẫn chỉ đúng số 3."],
  thu:"Với số điểm nhỏ (3, 4 điểm), vẽ ra đếm thử để kiểm tra công thức."}},
{id:"xacsuat",ic:"🎲",ten:"Xác suất, Dirichlet (học trước)",mo:"Xác suất thực nghiệm · chắc chắn có · đếm số cách · chia nhóm",gens:["n6_dir","n6_xs","t6_prob","t6_count","t6_group"],
 bai:{nd:"Đề hỏi <b>xác suất thực nghiệm</b> (sau nhiều lần thử), bài “lấy ít nhất bao nhiêu để <b>chắc chắn</b>” (nguyên lí Dirichlet), hoặc đếm số cách.",
  bc:"“Chắc chắn” nghĩa là kể cả khi <b>không may nhất</b> cũng phải đạt. Vì vậy ta tưởng tượng trường hợp xấu nhất, đếm số lần lấy mà vẫn chưa đạt, rồi cộng thêm 1. Xác suất thực nghiệm là tỉ số giữa số lần sự kiện xảy ra và tổng số lần thử.",
  cl:["Dirichlet: tính trường hợp xấu nhất rồi + 1.","Có k màu, muốn chắc m viên cùng màu: k × (m − 1) + 1.","Xác suất thực nghiệm = số lần xảy ra : tổng số lần thử (rút gọn).","Đếm số cách: liệt kê có thứ tự, hoặc nhân số lựa chọn ở mỗi bước."],
  vd:[{de:"Hộp có 5 bi đỏ, 7 bi xanh. Lấy ít nhất bao nhiêu viên để chắc chắn có 1 viên đỏ?",giai:["Xấu nhất: lấy hết 7 viên xanh trước.","Viên thứ 8 chắc chắn đỏ. Đáp số: <b>8</b>."]},
   {de:"Tung xúc xắc 40 lần, mặt 6 xuất hiện 8 lần. Xác suất thực nghiệm của mặt 6?",giai:["8/40 = <b>1/5</b>."]}],
  loi:["Bài “chắc chắn” chỉ nghĩ trường hợp may mắn.","Xác suất thực nghiệm không rút gọn."],
  thu:"Hỏi lại: nếu lấy ít hơn 1 viên thì có trường hợp nào chưa đạt không? Có thì đáp số đúng."}},
{id:"logic",ic:"🧠",ten:"Logic, tuổi, chuyển động",mo:"Bài toán tuổi · gặp nhau, đuổi kịp · lịch · suy luận · trò chơi",gens:["n6_cd","n6_tuoi","t6_age","t6_logic","t6_cal","t6_game","t6_league"],
 bai:{nd:"Đề kể một <b>câu chuyện</b>: tuổi của các người trong gia đình, hai xe chuyển động, ngày tháng, bảng điểm thi đấu, hoặc câu đố suy luận.",
  bc:"Mỗi dạng có một <b>đại lượng không đổi</b>: hiệu số tuổi không đổi theo năm; hai xe ngược chiều thì mỗi giờ gần nhau thêm tổng vận tốc, cùng chiều thì gần thêm hiệu vận tốc; một tuần luôn có 7 ngày.",
  cl:["Tuổi: vẽ sơ đồ đoạn thẳng, dùng hiệu số tuổi không đổi.","Chuyển động: s = v × t; gặp nhau dùng tổng vận tốc; đuổi kịp dùng hiệu vận tốc.","Lịch: số ngày chia 7 lấy số dư để đếm thứ.","Suy luận: kẻ bảng, đánh dấu ✗ những khả năng bị loại."],
  vd:[{de:"Mẹ 36 tuổi, con 8 tuổi. Sau mấy năm tuổi mẹ gấp 3 tuổi con?",giai:["Hiệu số tuổi: 28 (không đổi).","Lúc đó con = 28 : (3 − 1) = 14 tuổi.","Số năm: 14 − 8 = <b>6 năm</b>."]},
   {de:"Hai xe cách nhau 180 km, đi ngược chiều, vận tốc 40 và 50 km/giờ. Sau bao lâu gặp nhau?",giai:["Mỗi giờ gần nhau 90 km.","180 : 90 = <b>2 giờ</b>."]}],
  loi:["Bài tuổi quên rằng cả hai người cùng thêm tuổi.","Đuổi kịp mà dùng tổng vận tốc."],
  thu:"Thay đáp số vào câu chuyện, kiểm tra từng điều kiện của đề."}}
];
window.TNC_LV={grade:6,TOPICS:T};
})();
