/* ===== LUYỆN TƯ DUY TOÁN ITMC LỚP 6 (Thanh Nghị) — bố mẹ yêu cầu 12/12/2026 =====
   Nội dung bám đề mẫu chính thức ITMC khối 6 do ban tổ chức tại Việt Nam công bố (GMaths, đề Thai Talent Training 2019)
   và thể lệ ITMC 2027 (itmc.vn): 30 câu, 90 phút, đề tiếng Anh; kiến thức lớp 6 (SGK Kết nối tri thức): số tự nhiên, chia hết,
   số nguyên tố, ƯCLN – BCNN, phân số, số thập phân, phần trăm, biểu thức, dãy số, góc, chu vi – diện tích, hình tròn (π = 22/7),
   thể tích, xác suất thực nghiệm, đếm, lịch, logic.
   Tệp này được itmc.html tải khi bé là Thanh Nghị; đặt window.ITMC_LV rồi itmc.html khởi động ứng dụng.
   Dạng bài sinh câu: mã t6_…; câu trong đề: s "M6" (theo đề mẫu BTC), "E1", "E2" (đề luyện soạn theo khung). Chỉ NỐI THÊM câu vào cuối mỗi đề. */
(function(){
const {def,G,NAMES,DAYS,THU,ORD}=window.ITMC_GEN;
const T6="t6_";
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const fr=(p,q)=>{if(q<0){p=-p;q=-q}const d=gcd(p,q)||1;p/=d;q/=d;return q==1?String(p):`${p}/${q}`};
const dec=x=>String(Math.round(x*1000)/1000);
const uniq=a=>[...new Set(a.map(String))];
const isP=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i==0)return false;return true};
const divs=n=>{const d=[];for(let i=1;i<=n;i++)if(n%i==0)d.push(i);return d};
const nm=r=>r.pick(NAMES);

/* ===================== N: SỐ TỰ NHIÊN, CHIA HẾT ===================== */
def(T6+"mult","N","Đếm bội số trong một khoảng","Counting multiples",(r,lv)=>{
 if(lv==1){const k=r.pick([3,4,6,7,8,9,11]),hi=r.int(60,200),ans=Math.floor(hi/k);
  return{en:`How many whole numbers from 1 to ${hi} are divisible by ${k}?`,vi:`Từ 1 đến ${hi} có bao nhiêu số chia hết cho ${k}?`,ans,dis:[ans+1,ans-1,Math.ceil(hi/k)+1,hi-ans],sol:[`${hi} : ${k} = ${ans} (dư ${hi%k}).`,`Có ${ans} số: ${k}, ${2*k}, …, ${ans*k}.`]}}
 if(lv==2){const a=r.pick([2,3,4]),b=r.pick([5,7,9].filter(x=>gcd(x,a)==1)),hi=r.int(100,300),A=Math.floor(hi/a),B=Math.floor(hi/b),C=Math.floor(hi/(a*b)),ans=A+B-C;
  return{en:`How many whole numbers from 1 to ${hi} are divisible by ${a} or by ${b}?`,vi:`Từ 1 đến ${hi} có bao nhiêu số chia hết cho ${a} hoặc cho ${b}?`,ans,dis:[A+B,A+B-2*C,ans+1,A],sol:[`Chia hết cho ${a}: ${A} số; cho ${b}: ${B} số.`,`Chia hết cho cả hai (cho ${a*b}): ${C} số, bị đếm hai lần.`,`${A} + ${B} − ${C} = ${ans}.`]}}
 const a=r.pick([3,4,6]),b=r.pick([5,7]),hi=r.int(200,500),A=Math.floor(hi/a),C=Math.floor(hi/lcm(a,b)),ans=A-C;
 return{en:`How many whole numbers from 1 to ${hi} are divisible by ${a} but NOT divisible by ${b}?`,vi:`Từ 1 đến ${hi} có bao nhiêu số chia hết cho ${a} nhưng KHÔNG chia hết cho ${b}?`,ans,dis:[A,ans+1,A-Math.floor(hi/b),ans-1],sol:[`Chia hết cho ${a}: ${A} số.`,`Trong đó chia hết cho cả ${b} (tức cho ${lcm(a,b)}): ${C} số.`,`${A} − ${C} = ${ans}.`]}},"Số bội của k từ 1 đến n = phần nguyên của n : k. “Hoặc” thì cộng rồi trừ phần chung.");

def(T6+"prime","N","Số nguyên tố, hợp số","Primes and composite numbers",(r,lv)=>{
 if(lv==1){const lo=r.int(2,8)*10,ps=[];for(let i=lo;i<lo+20;i++)if(isP(i))ps.push(i);const ans=ps.length;
  return{en:`How many prime numbers are there between ${lo} and ${lo+20}?`,vi:`Có bao nhiêu số nguyên tố nằm giữa ${lo} và ${lo+20}?`,ans,dis:[ans+1,ans-1,ans+2,ans+3],sol:[`Các số nguyên tố: ${ps.join(", ")}.`,`Có ${ans} số.`]}}
 if(lv==2){let n;do{n=r.int(60,400)}while(isP(n));const f=[];let m=n;for(let p=2;m>1;p++)while(m%p==0){f.push(p);m/=p}const s=[...new Set(f)],ans=s.reduce((a,b)=>a+b,0);
  return{en:`What is the sum of all the different prime factors of ${n}?`,vi:`Tổng các ước nguyên tố khác nhau của ${n} bằng bao nhiêu?`,ans,dis:[f.reduce((a,b)=>a+b,0),ans+1,s.length,Math.max(...s)],sol:[`${n} = ${f.join(" × ")}.`,`Các ước nguyên tố khác nhau: ${s.join(", ")} → tổng ${ans}.`]}}
 const p=r.pick([[2,3],[2,5],[3,5],[2,7],[3,7]]),a=r.int(2,4),b=r.int(1,3),n=p[0]**a*p[1]**b,ans=(a+1)*(b+1);
 return{en:`How many positive divisors does ${n} have?`,vi:`Số ${n} có bao nhiêu ước số dương?`,ans,dis:[a*b,a+b+2,ans-1,ans+2,a+b],sol:[`${n} = ${p[0]}${a>1?"^"+a:""} × ${p[1]}${b>1?"^"+b:""}.`,`Số ước = (${a} + 1) × (${b} + 1) = ${ans}.`]}},"Số nguyên tố chỉ có 2 ước: 1 và chính nó. 1 không phải số nguyên tố. n = pᵃ × qᵇ có (a+1)(b+1) ước.");

def(T6+"gcd","N","ƯCLN và BCNN trong bài toán","GCD and LCM word problems",(r,lv)=>{
 if(lv==1){const g=r.int(4,12),a=g*r.pick([2,3,5]),b=g*r.pick([7,4,9].filter(x=>gcd(x,a/g)==1)),ans=gcd(a,b);
  return{en:`There are ${a} red roses and ${b} white roses. A florist makes the greatest possible number of identical bunches using all the roses. How many bunches can she make?`,vi:`Có ${a} bông hồng đỏ và ${b} bông hồng trắng. Người bán hoa bó thành nhiều bó giống hệt nhau nhất có thể, dùng hết hoa. Bó được bao nhiêu bó?`,ans,dis:[ans/2|0,ans*2,a/ans,b/ans,lcm(a,b)].filter(x=>x>0),sol:[`Số bó là ước chung lớn nhất của ${a} và ${b}.`,`ƯCLN(${a}, ${b}) = ${ans}.`]}}
 if(lv==2){const ps=r.shuffle([4,6,8,9,10,12,15]).slice(0,3),L=ps.reduce(lcm),h=r.int(6,8),ans=L;
  return{en:`Three lights flash every ${ps[0]}, ${ps[1]} and ${ps[2]} seconds. They flash together at ${h}:00. After how many seconds will they next flash together?`,vi:`Ba đèn nháy sau mỗi ${ps[0]}, ${ps[1]} và ${ps[2]} giây. Lúc ${h} giờ chúng cùng nháy. Sau ít nhất bao nhiêu giây chúng lại cùng nháy?`,ans,dis:[ps[0]*ps[1]*ps[2],ps[0]+ps[1]+ps[2],L*2,L/2].filter(x=>x%1==0),sol:[`Cần số nhỏ nhất chia hết cho ${ps.join(", ")}.`,`BCNN = ${ans} giây.`]}}
 const g=r.pick([6,8,12,15]),x=r.pick([2,3,5]),y=r.pick([7,4]).valueOf(),a=g*x,b=g*(gcd(x,y)==1?y:y+1),G2=gcd(a,b),L=lcm(a,b),ans=L;
 return{en:`The greatest common divisor of two numbers is ${G2} and their product is ${a*b}. What is their least common multiple?`,vi:`Hai số có ƯCLN là ${G2} và tích là ${a*b}. BCNN của chúng là bao nhiêu?`,ans,dis:[a*b/2,a*b,G2*2,ans+G2],sol:["ƯCLN × BCNN = tích hai số.",`BCNN = ${a*b} : ${G2} = ${ans}.`]}},"Chia đều thành nhiều phần nhất → ƯCLN. Lại gặp nhau, cùng xảy ra → BCNN. ƯCLN × BCNN = tích hai số.");

def(T6+"rem","N","Bài toán số dư","Remainders",(r,lv)=>{
 if(lv==1){const d=r.int(6,13),q=r.int(20,90),m=r.int(1,d-1),n=d*q+m,k=r.int(2,5),ans=(n*k)%d;
  return{en:`When a number N is divided by ${d}, the remainder is ${m}. What is the remainder when ${k}N is divided by ${d}?`,vi:`Số N chia ${d} dư ${m}. Hỏi ${k}N chia ${d} dư bao nhiêu?`,ans,dis:[m*k,m,(m+k)%d,ans+1].filter(x=>x!=ans),sol:[`${k}N chia ${d} có cùng số dư với ${k} × ${m} = ${k*m}.`,`${k*m} : ${d} dư ${ans}.`]}}
 if(lv==2){const a=r.pick([[3,4],[4,5],[3,5],[5,6]]),L=lcm(a[0],a[1]),ans=L*r.int(1,3)+1+ (0);const lo=ans-L+1;
  return{en:`What is the smallest number greater than ${lo-1} that leaves a remainder of 1 when divided by ${a[0]} and also when divided by ${a[1]}?`,vi:`Số nhỏ nhất lớn hơn ${lo-1} mà chia ${a[0]} dư 1 và chia ${a[1]} cũng dư 1 là số nào?`,ans,dis:[ans+L,ans-1,ans+1,L].filter(x=>x>lo-1&&x!=ans),sol:[`Số đó trừ 1 chia hết cho ${a[0]} và ${a[1]}, tức chia hết cho ${L}.`,`Bội của ${L} lớn hơn ${lo-2}: ${ans-1} → số cần tìm ${ans}.`]}}
 const d=r.pick([6,7,8,9]),e=r.int(20,60),b=r.pick([2,3]),cyc=[];let v=1;for(let i=0;i<d*2;i++){v=v*b%d;cyc.push(v)}const ans=(b**1,(()=>{let p=1;for(let i=0;i<e;i++)p=p*b%d;return p})());
 return{en:`What is the remainder when ${b}^${e} is divided by ${d}?`,vi:`${b}^${e} chia cho ${d} dư bao nhiêu?`,ans,dis:[(ans+1)%d,(ans+2)%d,(ans+3)%d,e%d].filter(x=>x!=ans),sol:[`Số dư của ${b}, ${b}², ${b}³, … khi chia ${d}: ${cyc.slice(0,8).join(", ")}, … lặp lại.`,`Theo chu kì, ${b}^${e} chia ${d} dư ${ans}.`]}},"Số dư của tổng, tích = tổng, tích các số dư (rồi lấy dư lần nữa). Lũy thừa: tìm chu kì số dư.");

def(T6+"digits","N","Đếm chữ số, tổng chữ số","Counting digits",(r,lv)=>{
 if(lv==1){const n=r.int(30,99)*1,ans=9+(n-9)*2;
  return{en:`How many digits are used to write all the whole numbers from 1 to ${n}?`,vi:`Viết các số từ 1 đến ${n} cần bao nhiêu chữ số?`,ans,dis:[n*2,ans+1,ans-9,n],sol:["1 đến 9: 9 chữ số.",`10 đến ${n}: ${n-9} số × 2 = ${(n-9)*2} chữ số.`,`Tổng: ${ans}.`]}}
 if(lv==2){const n=r.int(105,300);let c=0;for(let i=1;i<=n;i++)c+=String(i).split("1").length-1;const ans=c;
  return{en:`How many times is the digit 1 written when writing all the whole numbers from 1 to ${n}?`,vi:`Viết các số từ 1 đến ${n}, chữ số 1 xuất hiện bao nhiêu lần?`,ans,dis:[ans-10,ans+1,ans+10,ans-1],sol:["Đếm riêng từng hàng: hàng đơn vị, hàng chục, hàng trăm.",`Cộng lại được ${ans} lần.`]}}
 const k=r.int(3,5),ans=(10**k-10**(k-1))/2*1,low=10**(k-1);let s=0;for(let i=low;i<10**k;i++)if(String(i).split("").reduce((a,b)=>a+ +b,0)%2==0)s++;
 return{en:`How many ${k}-digit numbers have an even sum of digits?`,vi:`Có bao nhiêu số có ${k} chữ số mà tổng các chữ số là số chẵn?`,ans:s,dis:[s*2,s+1,9*10**(k-1),s-1],sol:[`Có ${9*10**(k-1)} số có ${k} chữ số.`,"Cố định các chữ số đầu, chữ số cuối có đúng 5 cách làm tổng chẵn.",`Đúng một nửa: ${s}.`]}},"Đếm theo nhóm số có 1, 2, 3 chữ số. Đếm chữ số 1: tách từng hàng.");

/* ===================== F: PHÂN SỐ, SỐ THẬP PHÂN, PHẦN TRĂM ===================== */
def(T6+"fadd","F","Cộng, trừ, nhân phân số","Operations with fractions",(r,lv)=>{
 if(lv==1){const b=r.pick([3,4,5,6,8]),d=r.pick([2,3,4,6].filter(x=>x!=b)),a=r.int(1,b-1),c=r.int(1,d-1),L=lcm(b,d),ans=fr(a*d+c*b,b*d);
  return{nonum:true,en:`What is ${a}/${b} + ${c}/${d}?`,vi:`Tính ${a}/${b} + ${c}/${d}.`,ans,dis:uniq([fr(a+c,b+d),fr(a*c,b*d),fr(a*d+c*b+1,b*d),fr(a+c,L)]).filter(x=>x!=ans),sol:[`Quy đồng mẫu ${L}: ${a*L/b}/${L} + ${c*L/d}/${L}.`,`= ${(a*L/b)+(c*L/d)}/${L} = ${ans}.`]}}
 if(lv==2){const n=r.int(4,9),terms=[];for(let i=1;i<=n;i++)terms.push(`1/${i*(i+1)}`);const ans=fr(n,n+1);
  return{nonum:true,en:`Calculate: ${terms.slice(0,3).join(" + ")} + … + 1/${n*(n+1)}.`,vi:`Tính: ${terms.slice(0,3).join(" + ")} + … + 1/${n*(n+1)}.`,ans,dis:uniq([fr(n-1,n),fr(1,n+1),fr(n,n+2),fr(n+1,n+2)]).filter(x=>x!=ans),sol:[`1/(k(k+1)) = 1/k − 1/(k+1).`,`Tổng = 1 − 1/${n+1} = ${ans}.`]}}
 const a=r.int(2,5),b=a+1,c=r.int(2,4);const ans=fr((a+1)*c,(b+1)*1);const v=fr(1,1);
 const p=r.int(2,9),q=p+r.int(1,4),n=r.int(3,6);let num=1,den=1;for(let i=0;i<n;i++){num*=p+i;den*=p+i+1}const A2=fr(num,den);
 return{nonum:true,en:`What is the value of (${p}/${p+1}) × (${p+1}/${p+2}) × … × (${p+n-1}/${p+n})?`,vi:`Tính (${p}/${p+1}) × (${p+1}/${p+2}) × … × (${p+n-1}/${p+n}).`,ans:A2,dis:uniq([fr(1,p+n),fr(p,p+n-1),fr(p+1,p+n),fr(n,p+n)]).filter(x=>x!=A2),sol:["Tử số của phân số sau rút gọn với mẫu số của phân số trước.",`Còn lại ${p}/${p+n} = ${A2}.`]}},"Quy đồng trước khi cộng. Dãy nhân phân số: rút gọn chéo. 1/(k(k+1)) = 1/k − 1/(k+1).");

def(T6+"fcmp","F","So sánh phân số","Comparing fractions",(r,lv)=>{
 const n=lv==1?4:5,pool=[];const lim=lv==1?9:lv==2?15:30;while(pool.length<n){const q=r.int(3,lim),p=r.int(1,q-1);if(gcd(p,q)==1&&!pool.some(x=>x[0]*q==p*x[1]))pool.push([p,q])}
 const big=r.ch(.5),best=pool.reduce((m,x)=>(big?x[0]*m[1]>m[0]*x[1]:x[0]*m[1]<m[0]*x[1])?x:m),ans=`${best[0]}/${best[1]}`;
 return{nonum:true,en:`Which of the following fractions is the ${big?"greatest":"smallest"}?`,vi:`Phân số nào ${big?"lớn nhất":"bé nhất"}?`,ans,dis:pool.filter(x=>x!=best).map(x=>`${x[0]}/${x[1]}`),sol:[`Đổi ra số thập phân: ${pool.map(x=>`${x[0]}/${x[1]} ≈ ${dec(x[0]/x[1])}`).join("; ")}.`,`${big?"Lớn":"Bé"} nhất: ${ans}.`]}},"So sánh bằng cách quy đồng tử hoặc mẫu, hoặc so với 1/2, hoặc nhân chéo a/b > c/d ⇔ a × d > b × c.");

def(T6+"dec","F","Tính với số thập phân","Decimals",(r,lv)=>{
 if(lv==1){const a=r.int(101,999)/100,b=r.int(11,99)/10,plus=r.ch(.5),v=plus?a+b:a-b;if(v<0)return G[T6+"dec"].f(r,1);const ans=dec(v);
  return{nonum:true,en:`Calculate: ${a} ${plus?"+":"−"} ${b}.`,vi:`Tính: ${a} ${plus?"+":"−"} ${b}.`,ans,dis:uniq([dec(v+0.1),dec(v-0.1),dec(plus?a+b/10:a-b/10),dec(v+1)]).filter(x=>x!=ans&&+x>=0),sol:["Đặt thẳng dấu phẩy rồi tính như số tự nhiên.",`Kết quả: ${ans}.`]}}
 if(lv==2){const a=r.int(11,99)/10,k=r.pick([0.1,0.01,10,100]),ans=dec(a*k),op=k<1?"×":"×";
  const x=r.int(11,99)/10;const y=r.pick([2,3,4,6,7,8]);
  return{nonum:true,en:`Calculate: ${x} × ${y} + ${x} × ${10-y}.`,vi:`Tính nhanh: ${x} × ${y} + ${x} × ${10-y}.`,ans:dec(x*10),dis:uniq([dec(x*10+1),dec(x),dec(x*100),dec(x*y)]).filter(x2=>x2!=dec(x*10)),sol:[`= ${x} × (${y} + ${10-y}) = ${x} × 10 = ${dec(x*10)}.`]}}
 const a=r.int(2015,2030),b=r.int(1,9),ans=dec(a+b/1000-0.0);const v=a-0.018;const A=dec(a-0.018);
 return{nonum:true,en:`Calculate: ${a} − 0.009 − 0.009.`,vi:`Tính: ${a} − 0,009 − 0,009.`,ans:A,dis:uniq([dec(a-0.18),dec(a-0.009),dec(a-0.0018),dec(a-0.018+1)]).filter(x=>x!=A),sol:[`0,009 + 0,009 = 0,018.`,`${a} − 0,018 = ${A}.`]}},"Đặt thẳng dấu phẩy. Nhân với 10, 100 dời dấu phẩy sang phải; với 0,1, 0,01 dời sang trái. Trong đề tiếng Anh dấu chấm là dấu phẩy thập phân.");

def(T6+"pct","F","Phần trăm","Percentages",(r,lv)=>{
 if(lv==1){const p=r.pick([10,15,20,25,30,40,75]),n=r.int(2,20)*20,ans=n*p/100;
  return{en:`What is ${p}% of ${n}?`,vi:`${p}% của ${n} là bao nhiêu?`,ans,dis:[n*p/10,ans+p,n-ans,ans*2],sol:[`${n} × ${p}/100 = ${ans}.`]}}
 if(lv==2){const price=r.int(4,30)*10000,p=r.pick([10,20,25,30,40]),ans=price*(100-p)/100;
  return{en:`A bag costs ${price.toLocaleString("en")} dong. It is sold at a ${p}% discount. What is the new price, in dong?`,vi:`Một chiếc cặp giá ${price.toLocaleString("vi")} đồng, được giảm ${p}%. Giá mới là bao nhiêu đồng?`,ans,dis:[price*p/100,price-p*1000,ans+price/10,price],sol:[`Giảm ${p}% còn ${100-p}% giá cũ.`,`${price} × ${100-p}% = ${ans} đồng.`]}}
 const a=r.int(2,9)*10,b=r.pick([20,25,50]);const ans=Math.round((a*(100+b)/100-a)/a*100);const up=r.pick([10,20,25,50]),dn=r.pick([10,20,50].filter(x=>x!=up)),res=(100+up)*(100-dn)/100;
 const ch=Math.round((res-100)*100)/100;if(ch%1||ch==0)return G[T6+"pct"].f(r,2);
 return{en:`The price of a toy goes up by ${up}%, and then the new price goes down by ${dn}%. Compared with the original price, by what percent did the price change? (Answer the size of the change.)`,vi:`Giá một món đồ chơi tăng ${up}%, sau đó giá mới lại giảm ${dn}%. So với giá ban đầu, giá đã thay đổi bao nhiêu phần trăm? (Trả lời độ lớn của thay đổi.)`,ans:Math.abs(ch),dis:[Math.abs(up-dn),up+dn,Math.abs(ch)+1,dn],sol:[`Giá sau = 100% × ${(100+up)/100} × ${(100-dn)/100} = ${res}%.`,`${ch>0?"Tăng":"Giảm"} ${Math.abs(ch)}% so với ban đầu.`]}},"p% của n = n × p : 100. Giảm p% còn (100 − p)%. Tăng rồi giảm cùng số % không về giá cũ.");

def(T6+"int","F","Lãi suất, tiền gửi","Interest",(r,lv)=>{
 const P=r.int(2,20)*1000000,p=r.pick([4,5,6,8,10]),y=lv==1?1:lv==2?r.int(2,3):2;
 if(lv<3){const ans=P*p/100*y;
  return{en:`${nm(r)} deposits ${P.toLocaleString("en")} dong in a bank with simple interest of ${p}% per year. How much interest, in dong, does ${y==1?"the deposit":"it"} earn after ${y} year${y>1?"s":""}?`,vi:`Gửi ${P.toLocaleString("vi")} đồng vào ngân hàng, lãi suất ${p}%/năm (lãi đơn, không nhập gốc). Sau ${y} năm được bao nhiêu tiền lãi?`,ans,dis:[P*p/100,ans+P/100,P+ans,ans*2],sol:[`Lãi một năm: ${P} × ${p}% = ${P*p/100}.`,`${y} năm: ${ans} đồng.`]}}
 const A=P*(100+p)/100*(100+p)/100;
 return{en:`${nm(r)} deposits ${P.toLocaleString("en")} dong at ${p}% interest per year. After 1 year the interest is added to the deposit, and the total is kept for one more year at the same rate. What is the total amount, in dong, after 2 years?`,vi:`Gửi ${P.toLocaleString("vi")} đồng, lãi suất ${p}%/năm. Hết năm thứ nhất lãi được nhập vào gốc và gửi tiếp năm thứ hai cùng lãi suất. Sau 2 năm có tất cả bao nhiêu tiền?`,ans:A,dis:[P+P*p/50,A-P,P*(100+p)/100,A+P/100],sol:[`Sau năm 1: ${P} × ${(100+p)/100} = ${P*(100+p)/100}.`,`Sau năm 2: × ${(100+p)/100} = ${A} đồng.`]}},"Lãi đơn: lãi mỗi năm như nhau = gốc × lãi suất. Lãi nhập gốc: nhân với (1 + lãi suất) mỗi năm.");

/* ===================== A: BIỂU THỨC, TÍNH NHANH, TÌM x ===================== */
def(T6+"quick","A","Tính nhanh","Clever calculation",(r,lv)=>{
 if(lv==1){const a=r.int(12,99),b=r.int(11,89),c=100-b,ans=a*100;
  return{en:`Calculate: ${a} × ${b} + ${a} × ${c}.`,vi:`Tính nhanh: ${a} × ${b} + ${a} × ${c}.`,ans,dis:[a*b+c,ans+a,ans-a,a*1000],sol:[`= ${a} × (${b} + ${c}) = ${a} × 100 = ${ans}.`]}}
 if(lv==2){const a=r.int(2010,2030),ans=a;
  return{en:`Calculate: ${a} × ${a+1} − ${a} × ${a}.`,vi:`Tính nhanh: ${a} × ${a+1} − ${a} × ${a}.`,ans,dis:[a+1,1,2*a,a-1],sol:[`= ${a} × (${a+1} − ${a}) = ${a} × 1 = ${a}.`]}}
 const n=r.int(20,60)*2,ans=n/2;
 return{en:`Calculate: 1 − 2 + 3 − 4 + 5 − 6 + … + ${n-1} − ${n}. Give the absolute value of the result.`,vi:`Tính 1 − 2 + 3 − 4 + … + ${n-1} − ${n}. Cho biết giá trị tuyệt đối của kết quả.`,ans,dis:[n,ans+1,ans-1,n*(n+1)/2],sol:[`Ghép cặp (1 − 2) + (3 − 4) + … : có ${n/2} cặp, mỗi cặp bằng −1.`,`Kết quả −${ans}, giá trị tuyệt đối ${ans}.`]}},"Tìm thừa số chung: a × b + a × c = a × (b + c). Ghép cặp các số hạng.");

def(T6+"eq","A","Tìm x","Solving equations",(r,lv)=>{
 if(lv==1){const x=r.int(5,60),a=r.int(2,9),b=r.int(5,90),c=a*x+b;
  return{en:`If ${a}x + ${b} = ${c}, what is the value of x?`,vi:`Biết ${a}x + ${b} = ${c}. Tìm x.`,ans:x,dis:[(c+b)/a,c-b,x+1,x*a].filter(v=>v%1==0),sol:[`${a}x = ${c} − ${b} = ${c-b}.`,`x = ${c-b} : ${a} = ${x}.`]}}
 if(lv==2){let x,a,b,c,rhs;do{x=r.int(3,30);a=r.int(3,9);b=r.int(1,a-1);c=r.int(2,40);rhs=a*x-c-b*x}while(rhs<=0);
  return{en:`Find x if ${a}x − ${c} = ${b}x + ${rhs}.`,vi:`Tìm x biết ${a}x − ${c} = ${b}x + ${rhs}.`,ans:x,dis:[x+1,x-1,(rhs-c)/(a-b),x*2,rhs+c].filter(v=>v%1==0&&v>0),sol:[`Chuyển vế: ${a}x − ${b}x = ${rhs} + ${c}.`,`${a-b}x = ${rhs+c} → x = ${x}.`]}}
 const t=r.pick([2,3,4,6]),x=r.int(2,12)*t,a=r.int(2,5),ans=x;
 return{en:`If x/${t} + x/${t*2} = ${x/t+x/(t*2)}, what is x?`,vi:`Tìm x biết x/${t} + x/${t*2} = ${x/t+x/(t*2)}.`,ans,dis:[ans/2,ans+t,ans*2,(x/t+x/(t*2))*t],sol:[`x/${t} + x/${2*t} = 3x/${2*t}.`,`3x/${2*t} = ${x/t+x/(t*2)} → x = ${ans}.`]}},"Chuyển số hạng sang vế kia thì đổi dấu. Có phân số: nhân cả hai vế với mẫu chung.");

def(T6+"sum","A","Tổng dãy số cách đều","Sums of sequences",(r,lv)=>{
 if(lv==1){const n=r.int(20,100),ans=n*(n+1)/2;
  return{en:`What is the value of 1 + 2 + 3 + … + ${n}?`,vi:`Tính 1 + 2 + 3 + … + ${n}.`,ans,dis:[n*(n+1),n*n/2|0,ans+n,ans-n],sol:[`Ghép số đầu với số cuối: (1 + ${n}) × ${n} : 2 = ${ans}.`]}}
 if(lv==2){const a=r.int(1,9),d=r.int(2,5),n=r.int(15,40),l=a+(n-1)*d,ans=(a+l)*n/2;
  return{en:`Find the sum: ${a} + ${a+d} + ${a+2*d} + … + ${l}.`,vi:`Tính tổng ${a} + ${a+d} + ${a+2*d} + … + ${l}.`,ans,dis:[(a+l)*(n-1)/2,(a+l)*(n+1)/2,ans+l,(a+l)*n],sol:[`Số số hạng: (${l} − ${a}) : ${d} + 1 = ${n}.`,`Tổng: (${a} + ${l}) × ${n} : 2 = ${ans}.`]}}
 const n=r.int(30,99)*2+1,ans=((n+1)/2)**2;
 return{en:`What is the sum of all odd numbers from 1 to ${n}?`,vi:`Tổng các số lẻ từ 1 đến ${n} bằng bao nhiêu?`,ans,dis:[n*(n+1)/2,ans+n,((n-1)/2)**2,ans-1],sol:[`Có ${(n+1)/2} số lẻ.`,`Tổng = (1 + ${n}) × ${(n+1)/2} : 2 = ${ans}.`]}},"Số số hạng = (số cuối − số đầu) : khoảng cách + 1. Tổng = (số đầu + số cuối) × số số hạng : 2.");

def(T6+"order","A","Thứ tự thực hiện phép tính, lũy thừa","Order of operations and powers",(r,lv)=>{
 if(lv==1){const a=r.int(2,9),b=r.int(2,9),c=r.int(2,6),d=r.int(10,40),ans=d+a*b-c*c;if(ans<0)return G[T6+"order"].f(r,1);
  return{en:`Calculate: ${d} + ${a} × ${b} − ${c}².`,vi:`Tính ${d} + ${a} × ${b} − ${c}².`,ans,dis:[(d+a)*b-c*c,d+a*b-2*c,d+a*b+c*c,ans+1].filter(x=>x>=0),sol:[`Lũy thừa trước: ${c}² = ${c*c}; rồi nhân: ${a} × ${b} = ${a*b}.`,`${d} + ${a*b} − ${c*c} = ${ans}.`]}}
 if(lv==2){const a=r.pick([2,3,5]),m=r.int(5,10),n=r.int(2,m-2),ans=a**(m-n);
  return{en:`Calculate: ${a}^${m} ÷ ${a}^${n}.`,vi:`Tính ${a}^${m} : ${a}^${n}.`,ans,dis:[a**(m/n|0),a**(m-n+1),a**(m-n-1),m-n],sol:[`Chia hai lũy thừa cùng cơ số: trừ số mũ.`,`${a}^${m-n} = ${ans}.`]}}
 const n=r.int(5,9),ans=n*(n+1)*(2*n+1)/6;
 return{en:`Calculate: 1² + 2² + 3² + … + ${n}².`,vi:`Tính 1² + 2² + … + ${n}².`,ans,dis:[(n*(n+1)/2)**2,ans+n*n,ans-n*n,n*n*n],sol:[`Cộng lần lượt: ${Array.from({length:n},(_,i)=>(i+1)**2).join(" + ")} = ${ans}.`]}},"Trong ngoặc trước, rồi lũy thừa, rồi nhân chia, cuối cùng cộng trừ (trái sang phải). aᵐ : aⁿ = aᵐ⁻ⁿ.");

/* ===================== P: QUY LUẬT, CHỮ SỐ TẬN CÙNG ===================== */
def(T6+"seq","P","Số hạng thứ n của dãy","The nth term",(r,lv)=>{
 if(lv==1){const a=r.int(2,20),d=r.int(3,9),n=r.int(20,60),ans=a+(n-1)*d;
  return{en:`What is the ${ORD(n)} term of the sequence ${a}, ${a+d}, ${a+2*d}, ${a+3*d}, …?`,vi:`Số hạng thứ ${n} của dãy ${a}, ${a+d}, ${a+2*d}, ${a+3*d}, … là bao nhiêu?`,ans,dis:[a+n*d,ans-d+1,n*d,ans+1],sol:[`Số hạng thứ n = ${a} + (n − 1) × ${d}.`,`= ${a} + ${n-1} × ${d} = ${ans}.`]}}
 if(lv==2){const a=r.int(2,15),d=r.int(3,8),l=a+r.int(30,90)*d,ans=(l-a)/d+1;
  return{en:`How many terms are there in the sequence ${a}, ${a+d}, ${a+2*d}, …, ${l}?`,vi:`Dãy ${a}, ${a+d}, ${a+2*d}, …, ${l} có bao nhiêu số hạng?`,ans,dis:[ans-1,ans+1,(l-a)/d*2,l/d|0],sol:[`(${l} − ${a}) : ${d} + 1 = ${ans}.`]}}
 const a=r.int(1,5),seq=[a];for(let i=1;i<7;i++)seq.push(seq[i-1]+i*r.int(1,1)+ (i>0?0:0));const s=[a];let d=r.int(1,4);for(let i=1;i<8;i++){s.push(s[i-1]+d);d+=2}const ans=s[7];
 return{en:`What is the next number? ${s.slice(0,7).join(", ")}, …`,vi:`Số tiếp theo của dãy ${s.slice(0,7).join(", ")}, … là số nào?`,ans,dis:[s[6]+s[6]-s[5],ans+2,ans-2,ans+1],sol:[`Khoảng cách: ${s.slice(1,7).map((x,i)=>x-s[i]).join(", ")} — mỗi lần tăng 2.`,`Khoảng tiếp theo ${s[7]-s[6]} → ${ans}.`]}},"Dãy cách đều: số hạng thứ n = số đầu + (n − 1) × d; số số hạng = (cuối − đầu) : d + 1. Khoảng cách thay đổi: viết dãy khoảng cách.");

def(T6+"letters","P","Dãy chữ, dãy hình lặp lại","Repeating letters",(r,lv)=>{
 const W=r.pick(lv==1?["MATH","STAR","LOVE"]:lv==2?["ITMCMATH","VIETNAM","HANOI"]:["MATHEMATICS","INTERNATIONAL"]),n=lv==1?r.int(30,99):lv==2?r.int(100,999):r.int(2018,2030),m=W.length,ans=W[(n-1)%m];
 return{nonum:true,en:`The word ${W} is written again and again: ${W}${W}${W}… What is the ${ORD(n)} letter?`,vi:`Viết lặp lại từ ${W}: ${W}${W}${W}… Chữ cái thứ ${n} là chữ gì?`,ans,dis:uniq(W.split("").concat(["Z","Q","X"])).filter(x=>x!=ans),sol:[`Mỗi nhóm có ${m} chữ.`,`${n} : ${m} = ${Math.floor(n/m)} dư ${n%m}.`,n%m?`Dư ${n%m} → chữ thứ ${n%m}: ${ans}.`:`Không dư → chữ cuối: ${ans}.`]}},"Chia vị trí cho số chữ của một nhóm. Dư r → chữ thứ r; dư 0 → chữ cuối nhóm.");

def(T6+"last","P","Chữ số tận cùng","Last digits",(r,lv)=>{
 if(lv==1){const b=r.pick([2,3,7,8]),e=r.int(10,99),cyc=[];let v=1;for(let i=0;i<4;i++){v=v*b%10;cyc.push(v)}const ans=cyc[(e-1)%4];
  return{en:`What is the last digit of ${b}^${e}?`,vi:`Chữ số tận cùng của ${b}^${e} là chữ số nào?`,ans,dis:cyc.filter(x=>x!=ans).concat([b,e%10,0]),sol:[`Tận cùng của ${b}¹, ${b}², ${b}³, ${b}⁴: ${cyc.join(", ")}, lặp lại sau 4.`,`${e} : 4 dư ${e%4} → tận cùng ${ans}.`]}}
 if(lv==2){const n=r.int(5,30),ans=0;const k=r.int(4,9);let s=0,f=1;for(let i=1;i<=k;i++){f*=i;s+=f}const A=s%10;
  return{en:`What is the last digit of 1! + 2! + 3! + … + ${k}! ? (n! = 1 × 2 × … × n)`,vi:`Chữ số tận cùng của 1! + 2! + … + ${k}! là chữ số nào? (n! = 1 × 2 × … × n)`,ans:A,dis:[(A+1)%10,(A+3)%10,(A+5)%10,(A+7)%10],sol:["Từ 5! trở đi tận cùng là 0.","1 + 2 + 6 + 24 = 33 → tận cùng 3."+(k>=5?"":` (cộng đến ${k}!: ${s})`)]}}
 const n=r.int(10,60),ans=Math.floor(n/5)+Math.floor(n/25);
 return{en:`How many zeros are at the end of ${n}! (that is 1 × 2 × 3 × … × ${n})?`,vi:`Số ${n}! = 1 × 2 × … × ${n} có bao nhiêu chữ số 0 tận cùng?`,ans,dis:[Math.floor(n/5),Math.floor(n/10),ans+1,ans-1].filter(x=>x>=0),sol:["Mỗi cặp 2 × 5 tạo một số 0; thừa số 5 ít hơn thừa số 2.",`Số thừa số 5: ${Math.floor(n/5)}${n>=25?` + ${Math.floor(n/25)} (từ ${[25,50].filter(x=>x<=n).join(", ")})`:""} = ${ans}.`]}},"Tận cùng của lũy thừa lặp theo chu kì 4. Số 0 tận cùng của n! = số thừa số 5.");

def(T6+"grow","P","Dãy hình tăng dần","Growing patterns",(r,lv)=>{
 const k=r.int(2,5),b=r.int(1,4),n=lv==1?r.int(8,15):lv==2?r.int(20,50):r.int(60,120),ans=k*n+b;
 const s=[1,2,3].map(i=>k*i+b);
 return{en:`Matchsticks are used to make a pattern. Figure 1 uses ${s[0]} sticks, Figure 2 uses ${s[1]} sticks and Figure 3 uses ${s[2]} sticks. If the pattern continues, how many sticks are used in Figure ${n}?`,vi:`Dùng que diêm xếp hình: hình 1 cần ${s[0]} que, hình 2 cần ${s[1]} que, hình 3 cần ${s[2]} que. Cứ thế, hình ${n} cần bao nhiêu que?`,ans,dis:[s[0]*n,k*n,ans+k,ans-b],sol:[`Mỗi hình thêm ${k} que: hình n cần ${k} × n + ${b} que.`,`Hình ${n}: ${k} × ${n} + ${b} = ${ans}.`]}},"Tìm số thêm vào mỗi lần (d), rồi viết công thức d × n + (số hình 1 − d).");

/* ===================== G: HÌNH HỌC ===================== */
def(T6+"angle","G","Góc trong tam giác, góc ngoài","Angles",(r,lv)=>{
 if(lv==1){const a=r.int(30,80),b=r.int(30,150-a),ans=180-a-b;
  return{en:`In triangle ABC, angle A = ${a}° and angle B = ${b}°. What is angle C, in degrees?`,vi:`Tam giác ABC có góc A = ${a}°, góc B = ${b}°. Góc C bằng bao nhiêu độ?`,ans,dis:[a+b,360-a-b,ans+10,90-a],sol:[`Tổng ba góc tam giác là 180°.`,`C = 180° − ${a}° − ${b}° = ${ans}°.`]}}
 if(lv==2){const a=r.int(30,70),b=r.int(30,100-a+30),ans=a+b;
  return{en:`In triangle ABC, angle A = ${a}° and angle B = ${b}°. Side BC is extended past C to point D. What is the size of angle ACD, in degrees?`,vi:`Tam giác ABC có góc A = ${a}°, góc B = ${b}°. Kéo dài BC về phía C đến D. Góc ACD bằng bao nhiêu độ?`,ans,dis:[180-a-b,180-a,180-b,ans+10],sol:[`Góc ngoài tại C bằng tổng hai góc trong không kề: ${a}° + ${b}° = ${ans}°.`]}}
 const n=r.pick([5,6,8,9,10,12]),ans=(n-2)*180/n;
 return{en:`What is the size of each interior angle of a regular polygon with ${n} sides, in degrees?`,vi:`Mỗi góc trong của đa giác đều ${n} cạnh bằng bao nhiêu độ?`,ans,dis:[360/n,(n-2)*180,180-360/n+10,ans-10],sol:[`Tổng các góc trong: (${n} − 2) × 180° = ${(n-2)*180}°.`,`Mỗi góc: ${(n-2)*180} : ${n} = ${ans}°.`]}},"Tổng 3 góc tam giác 180°; góc ngoài = tổng hai góc trong không kề; đa giác n cạnh: tổng góc (n − 2) × 180°.");

def(T6+"sq","G","Chu vi, diện tích hình vuông, chữ nhật","Squares and rectangles",(r,lv)=>{
 if(lv==1){const s=r.int(5,30),ans=s*s;
  return{en:`A square has a perimeter of ${4*s} cm. What is its area, in cm²?`,vi:`Hình vuông có chu vi ${4*s} cm. Diện tích là bao nhiêu cm²?`,ans,dis:[4*s,s*4*4,ans+s,(4*s/2)**2/4*2],sol:[`Cạnh: ${4*s} : 4 = ${s} cm.`,`Diện tích: ${s} × ${s} = ${ans} cm².`]}}
 if(lv==2){const w=r.int(4,20),l=w+r.int(2,15),ans=l*w;
  return{en:`A rectangle has a perimeter of ${2*(l+w)} cm and its length is ${l-w} cm longer than its width. What is its area, in cm²?`,vi:`Hình chữ nhật có chu vi ${2*(l+w)} cm, chiều dài hơn chiều rộng ${l-w} cm. Diện tích là bao nhiêu cm²?`,ans,dis:[2*(l+w),ans+l,(l+w)**2/4|0,ans-w],sol:[`Dài + rộng = ${l+w} cm.`,`Rộng = (${l+w} − ${l-w}) : 2 = ${w}; dài = ${l}.`,`Diện tích: ${l} × ${w} = ${ans} cm².`]}}
 const s=r.int(4,15),k=r.pick([2,3]),ans=k*k;
 const a=r.int(5,20),b=a*k;return{en:`The side of square B is ${k} times the side of square A. The area of square A is ${a*a} cm². What is the area of square B, in cm²?`,vi:`Cạnh hình vuông B gấp ${k} lần cạnh hình vuông A. Diện tích hình vuông A là ${a*a} cm². Diện tích hình vuông B là bao nhiêu cm²?`,ans:b*b,dis:[a*a*k,b*4,a*a*k*2,b*b+a],sol:[`Cạnh A = ${a} cm → cạnh B = ${b} cm.`,`Diện tích B = ${b*b} cm² (gấp ${k*k} lần).`]}},"Cạnh gấp k lần thì diện tích gấp k × k lần. Biết chu vi và hiệu: dài = (nửa chu vi + hiệu) : 2.");

def(T6+"circle","G","Hình tròn (π = 22/7)","Circles (π = 22/7)",(r,lv)=>{
 const R=7*r.int(1,lv==1?3:6);
 if(lv==1){const ans=2*22*R/7;
  return{en:`Using π = 22/7, what is the circumference of a circle with radius ${R} cm, in cm?`,vi:`Lấy π = 22/7. Chu vi hình tròn bán kính ${R} cm là bao nhiêu cm?`,ans,dis:[22*R/7,22*R*R/7,ans*2,ans+R],sol:[`C = 2 × π × r = 2 × 22/7 × ${R} = ${ans} cm.`]}}
 if(lv==2){const ans=22*R*R/7;
  return{en:`Using π = 22/7, what is the area of a circle with diameter ${2*R} cm, in cm²?`,vi:`Lấy π = 22/7. Diện tích hình tròn đường kính ${2*R} cm là bao nhiêu cm²?`,ans,dis:[22*4*R*R/7,2*22*R/7,ans/2,ans+R],sol:[`Bán kính ${R} cm.`,`S = π × r × r = 22/7 × ${R} × ${R} = ${ans} cm².`]}}
 const s=2*R,ans=s*s-22*R*R/7;
 return{en:`A circle is drawn inside a square of side ${s} cm so that it touches all four sides. Using π = 22/7, what is the area of the part of the square outside the circle, in cm²?`,vi:`Vẽ hình tròn nằm trong hình vuông cạnh ${s} cm, tiếp xúc cả bốn cạnh. Lấy π = 22/7, phần hình vuông nằm ngoài hình tròn có diện tích bao nhiêu cm²?`,ans,dis:[s*s,22*R*R/7,ans*2,ans+s],sol:[`Bán kính = ${s} : 2 = ${R} cm.`,`Diện tích hình vuông ${s*s}, hình tròn ${22*R*R/7}.`,`Phần ngoài: ${s*s} − ${22*R*R/7} = ${ans} cm².`]}},"Chu vi = 2 × π × r = π × d; diện tích = π × r × r. Bán kính là bội của 7 thì π = 22/7 cho kết quả tròn.");

def(T6+"vol","G","Thể tích hình hộp, hình lập phương","Volume",(r,lv)=>{
 if(lv==1){const a=r.int(3,12),b=r.int(3,12),c=r.int(2,10),ans=a*b*c;
  return{en:`A box is ${a} cm long, ${b} cm wide and ${c} cm high. What is its volume, in cm³?`,vi:`Hộp dài ${a} cm, rộng ${b} cm, cao ${c} cm. Thể tích là bao nhiêu cm³?`,ans,dis:[2*(a*b+b*c+a*c),a+b+c,a*b,ans+a*b],sol:[`V = ${a} × ${b} × ${c} = ${ans} cm³.`]}}
 if(lv==2){const s=r.int(2,5),k=r.int(2,4),a=s*k,b=s*r.int(2,4),c=s*r.int(1,3),ans=a*b*c/(s*s*s);
  return{en:`How many cubes with edge ${s} cm can be packed into a box ${a} cm × ${b} cm × ${c} cm?`,vi:`Xếp được bao nhiêu khối lập phương cạnh ${s} cm vào hộp ${a} cm × ${b} cm × ${c} cm (xếp đầy)?`,ans,dis:[a*b*c/s,ans*2,a*b*c,ans+s],sol:[`Mỗi chiều xếp được: ${a/s}, ${b/s}, ${c/s} khối.`,`${a/s} × ${b/s} × ${c/s} = ${ans} khối.`]}}
 const n=r.int(3,6),ans=(n-2)**3;
 return{en:`A ${n} × ${n} × ${n} cube made of small unit cubes is painted on all its outside faces. How many small cubes have no paint at all?`,vi:`Khối lập phương ${n} × ${n} × ${n} ghép từ các khối nhỏ được sơn hết mặt ngoài. Có bao nhiêu khối nhỏ không bị sơn mặt nào?`,ans,dis:[n**3-6*(n-2)**2,(n-1)**3,6*(n-2)**2,8],sol:[`Bỏ lớp ngoài cùng, phần bên trong là khối ${n-2} × ${n-2} × ${n-2}.`,`${n-2}³ = ${ans}.`]}},"Thể tích hộp = dài × rộng × cao. Khối lập phương sơn mặt ngoài: bên trong là khối (n − 2)³.");

def(T6+"tri","G","Diện tích tam giác trong hình chữ nhật","Triangles in rectangles",(r,lv)=>{
 const a=r.int(2,8)*4,b=r.int(2,6)*4;
 if(lv==1){const ans=a*b/2;
  return{en:`A rectangle ABCD is ${a} cm by ${b} cm. What is the area of triangle ABC, in cm²?`,vi:`Hình chữ nhật ABCD có kích thước ${a} cm × ${b} cm. Diện tích tam giác ABC là bao nhiêu cm²?`,ans,dis:[a*b,a+b,ans/2,ans+a],sol:["Đường chéo AC chia hình chữ nhật thành hai tam giác bằng nhau.",`${a} × ${b} : 2 = ${ans} cm².`]}}
 if(lv==2){const ans=50;
  return{en:`Point E is any point on side CD of rectangle ABCD. What percent of the area of the rectangle is the area of triangle ABE?`,vi:`E là một điểm bất kì trên cạnh CD của hình chữ nhật ABCD. Diện tích tam giác ABE bằng bao nhiêu phần trăm diện tích hình chữ nhật?`,ans,dis:[25,33,75,100],sol:["Tam giác ABE có đáy AB và chiều cao bằng chiều rộng hình chữ nhật.","Diện tích = AB × AD : 2 = một nửa hình chữ nhật → 50%."]}}
 const M=a/2,ans=a*b-a*b/4-M*b/2/1-b/2*a/2/1;const A2=a*b-(M*b/2)-(a*(b/2)/2)-(M*(b/2)/2);
 return{en:`ABCD is a rectangle with AB = ${a} cm and BC = ${b} cm. M is the midpoint of AB and N is the midpoint of BC. What is the area of triangle DMN, in cm²?`,vi:`Hình chữ nhật ABCD có AB = ${a} cm, BC = ${b} cm. M là trung điểm AB, N là trung điểm BC. Diện tích tam giác DMN là bao nhiêu cm²?`,ans:A2,dis:[a*b/2,a*b/4,A2+M,a*b/8],sol:[`Lấy hình chữ nhật (${a*b}) trừ ba tam giác ở góc:`,`AMD: ${M} × ${b} : 2 = ${M*b/2}; MBN: ${M} × ${b/2} : 2 = ${M*b/4}; NCD: ${b/2} × ${a} : 2 = ${a*b/4}.`,`${a*b} − ${M*b/2} − ${M*b/4} − ${a*b/4} = ${A2} cm² (= 3/8 hình chữ nhật).`]}},"Tam giác có đáy là một cạnh và đỉnh nằm trên cạnh đối diện của hình chữ nhật luôn bằng nửa hình chữ nhật. Tam giác lạ: lấy hình lớn trừ các phần thừa.");

/* ===================== C: ĐẾM VÀ XÁC SUẤT ===================== */
def(T6+"prob","C","Xác suất","Probability",(r,lv)=>{
 if(lv==1){const R=r.int(2,9),B=r.int(2,9),Gn=r.int(1,6),T=R+B+Gn,ans=fr(R,T);
  return{nonum:true,en:`A bag has ${R} red, ${B} blue and ${Gn} green balls. One ball is picked at random. What is the probability that it is red?`,vi:`Túi có ${R} bi đỏ, ${B} bi xanh dương, ${Gn} bi xanh lá. Lấy ngẫu nhiên một viên. Xác suất lấy được bi đỏ là bao nhiêu?`,ans,dis:uniq([fr(B,T),fr(R,T-R),fr(1,3),fr(R+1,T),fr(Gn,T),fr(T-R,T),fr(R,T+1),fr(1,R)]).filter(x=>x!=ans),sol:[`Tổng số bi: ${T}.`,`Xác suất bi đỏ: ${R}/${T} = ${ans}.`]}}
 if(lv==2){const n=r.pick([10,12,15,20,30]),k=r.pick([2,3,4,5].filter(x=>n%x!=0||true)),c=Math.floor(n/k),ans=fr(c,n);
  return{nonum:true,en:`A card is drawn at random from cards numbered 1 to ${n}. What is the probability that the number is a multiple of ${k}?`,vi:`Rút ngẫu nhiên một thẻ trong các thẻ đánh số 1 đến ${n}. Xác suất rút được số chia hết cho ${k} là bao nhiêu?`,ans,dis:uniq([fr(1,k+1),fr(c+1,n),fr(c,n-c),fr(k,n),fr(c-1,n)]).filter(x=>x!=ans&&x!="0"),sol:[`Các số chia hết cho ${k}: ${c} số.`,`Xác suất: ${c}/${n} = ${ans}.`]}}
 const s=r.pick([5,6,7,8,9,10,11,12]);let c=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b==s)c++;const ans=fr(c,36);
 return{nonum:true,en:`Two dice are rolled. What is the probability that the sum of the two numbers is ${s}?`,vi:`Gieo hai con xúc xắc. Xác suất tổng số chấm bằng ${s} là bao nhiêu?`,ans,dis:uniq([fr(1,6),fr(c,12),fr(c+1,36),fr(1,11),fr(c,6)]).filter(x=>x!=ans),sol:[`Có 6 × 6 = 36 kết quả.`,`Tổng bằng ${s}: ${c} cách.`,`Xác suất: ${c}/36 = ${ans}.`]}},"Xác suất = số kết quả thuận lợi : số kết quả có thể. Hai xúc xắc có 36 kết quả.");

def(T6+"count","C","Đếm số cách, bắt tay","Counting",(r,lv)=>{
 if(lv==1){const n=r.int(6,15),ans=n*(n-1)/2;
  return{en:`${n} students are at a party. Each student shakes hands with every other student exactly once. How many handshakes are there?`,vi:`${n} bạn dự tiệc, mỗi bạn bắt tay mỗi bạn khác đúng một lần. Có bao nhiêu cái bắt tay?`,ans,dis:[n*(n-1),n*n,ans+n,ans-1],sol:[`Mỗi bạn bắt tay ${n-1} bạn: ${n} × ${n-1} = ${n*(n-1)}, mỗi cái bắt tay đếm 2 lần.`,`${n*(n-1)} : 2 = ${ans}.`]}}
 if(lv==2){const ds=r.shuffle([1,2,3,4,5,6,7,8,9]).slice(0,r.int(4,6)),z=r.ch(.5),D=z?[0,...ds.slice(1)]:ds,n=D.length,ans=z?(n-1)*(n-1)*(n-2):n*(n-1)*(n-2);
  return{en:`How many three-digit numbers with all different digits can be made using the digits ${D.join(", ")}?`,vi:`Từ các chữ số ${D.join(", ")} lập được bao nhiêu số có ba chữ số khác nhau?`,ans,dis:[n*(n-1)*(n-2),n**3,ans/2,(n-1)**3].filter(x=>x!=ans&&x%1==0),sol:z?[`Hàng trăm khác 0: ${n-1} cách; hàng chục: ${n-1} cách; hàng đơn vị: ${n-2} cách.`,`${n-1} × ${n-1} × ${n-2} = ${ans}.`]:[`${n} × ${n-1} × ${n-2} = ${ans}.`]}}
 const n=r.int(4,7),m=r.int(3,6),ans=n*(n-1)/2*m*(m-1)/2;
 return{en:`A grid has ${n} vertical lines and ${m} horizontal lines. How many rectangles can be formed using these lines as sides?`,vi:`Có ${n} đường thẳng đứng và ${m} đường nằm ngang cắt nhau tạo thành lưới. Đếm được bao nhiêu hình chữ nhật có cạnh nằm trên các đường đó?`,ans,dis:[(n-1)*(m-1),n*m,ans+n,ans/2|0].filter(x=>x!=ans),sol:[`Chọn 2 đường dọc: ${n*(n-1)/2} cách; chọn 2 đường ngang: ${m*(m-1)/2} cách.`,`${n*(n-1)/2} × ${m*(m-1)/2} = ${ans}.`]}},"Quy tắc nhân: đếm số lựa chọn từng bước rồi nhân. Chọn 2 trong n (không thứ tự): n × (n − 1) : 2.");

def(T6+"group","C","Chia nhóm, tích bằng nhau","Splitting into groups",(r,lv)=>{
 if(lv<3){const k=lv==1?r.pick([2,3]):r.pick([3,4]),n=k*r.int(4,9),sz=n/k;
  const ans=lv==1?Math.floor(n/2):sz;
  if(lv==1){const N=r.int(40,99),K=r.pick([6,7,8,9]);if(N%K==0)return G[T6+"group"].f(r,1);const A=Math.ceil(N/K);
   return{en:`${N} students go on a trip by minibus. Each minibus can carry at most ${K} students. At least how many minibuses are needed?`,vi:`${N} học sinh đi tham quan bằng xe nhỏ, mỗi xe chở nhiều nhất ${K} bạn. Cần ít nhất bao nhiêu xe?`,ans:A,dis:[A-1,A+1,N%K,K],sol:[`${N} : ${K} = ${Math.floor(N/K)} dư ${N%K}.`,`Còn ${N%K} bạn cần thêm 1 xe: ${A} xe.`]}}
  return   {en:`${n} players are divided into ${k} teams of equal size. Each team plays every other team once. How many matches are played?`,vi:`${n} vận động viên chia thành ${k} đội đều nhau. Mỗi đội gặp mỗi đội khác một trận. Có bao nhiêu trận?`,ans:k*(k-1)/2,dis:[k*(k-1),n,sz,k],sol:[`Số trận chỉ phụ thuộc số đội: ${k} × ${k-1} : 2 = ${k*(k-1)/2}.`]}}
 const sets=[[[1,2,3,4,5,6,7,8,9,10],"no"],[[2,3,4,5,6],"yes"]];
 const S=r.pick([[[2,3,4,9,10,15],[2,9,10],[3,4,15]],[[3,4,6,8,9,16],[3,6,16],[4,8,9]],[[2,3,4,8,9,12],[2,8,9],[3,4,12]]]),A=S[0];const P=A.reduce((a,b)=>a*b,1),q=Math.round(Math.sqrt(P));
 return{en:`The numbers ${A.join(", ")} are split into two groups so that the products of the numbers in the two groups are equal. What is that product?`,vi:`Chia các số ${A.join(", ")} thành hai nhóm sao cho tích các số trong mỗi nhóm bằng nhau. Tích đó bằng bao nhiêu?`,ans:q,dis:[P,q*2,P/2,q+6],sol:[`Tích tất cả: ${P}.`,`Mỗi nhóm có tích bằng căn bậc hai của ${P}: ${q} (vì ${q} × ${q} = ${P}).`,`Cách chia: ${S[1].join(" × ")} = ${S[2].join(" × ")} = ${q}.`]}},"Hai nhóm tích bằng nhau: mỗi nhóm có tích bằng số mà nhân với chính nó ra tích tất cả.");

def(T6+"divs","C","Ước số, tổng các ước","Divisors",(r,lv)=>{
 const n=lv==1?r.pick([12,18,20,24,28,30,36]):lv==2?r.pick([48,60,72,84,90,96,100]):r.pick([120,144,180,200,210,240]),d=divs(n);
 if(lv==1)return{en:`How many divisors does ${n} have?`,vi:`${n} có bao nhiêu ước?`,ans:d.length,dis:[d.length-1,d.length+1,d.length-2,d.length+2],sol:[`Các ước của ${n}: ${d.join(", ")}.`,`Có ${d.length} ước.`]};
 const s=d.reduce((a,b)=>a+b,0);
 if(lv==2)return{en:`What is the sum of all the divisors of ${n}?`,vi:`Tổng tất cả các ước của ${n} bằng bao nhiêu?`,ans:s,dis:[s-n,s-1,s+n,2*n],sol:[`Các ước: ${d.join(", ")}.`,`Tổng: ${s}.`]};
 const o=d.filter(x=>x%2),so=o.reduce((a,b)=>a+b,0);
 return{en:`What is the sum of all the odd divisors of ${n}?`,vi:`Tổng các ước lẻ của ${n} bằng bao nhiêu?`,ans:so,dis:[s-so,so+1,so-1,o.length],sol:[`Các ước lẻ: ${o.join(", ")}.`,`Tổng: ${so}.`]}},"Liệt kê ước theo cặp (1 và n, 2 và n : 2, …) để không sót.");

/* ===================== L: LOGIC, LỊCH, TUỔI, TRÒ CHƠI ===================== */
def(T6+"cal","L","Lịch, thứ trong tuần","Calendar",(r,lv)=>{
 if(lv==1){const d=r.int(0,6),k=r.int(20,150),ans=DAYS[(d+k)%7];
  return{nonum:true,en:`Today is ${DAYS[d]}. What day of the week will it be ${k} days from today?`,vi:`Hôm nay là ${THU[d]}. ${k} ngày nữa là thứ mấy?`,ans,dis:DAYS.filter(x=>x!=ans),sol:[`${k} = ${Math.floor(k/7)} tuần + ${k%7} ngày.`,`${THU[d]} thêm ${k%7} ngày là ${THU[(d+k)%7]} (${ans}).`]}}
 if(lv==2){const M=[["January",31,"tháng 1"],["March",31,"tháng 3"],["May",31,"tháng 5"],["July",31,"tháng 7"],["August",31,"tháng 8"],["October",31,"tháng 10"],["April",30,"tháng 4"],["June",30,"tháng 6"],["September",30,"tháng 9"],["November",30,"tháng 11"]],m=r.pick(M),d0=r.int(0,6),dd=r.int(1,28),ans=DAYS[(d0+m[1])%7];
  return{nonum:true,en:`The ${ORD(dd)} of ${m[0]} is a ${DAYS[d0]}. What day of the week is the ${ORD(dd)} of the next month? (${m[0]} has ${m[1]} days.)`,vi:`Ngày ${dd} ${m[2]} là ${THU[d0]}. Ngày ${dd} tháng sau là thứ mấy? (Tháng đó có ${m[1]} ngày.)`,ans,dis:DAYS.filter(x=>x!=ans),sol:[`Cách nhau ${m[1]} ngày = 4 tuần + ${m[1]-28} ngày.`,`${THU[d0]} thêm ${m[1]-28} ngày: ${THU[(d0+m[1])%7]}.`]}}
 const y=r.int(2026,2035),d0=r.int(0,6),days=y%4==0?366:365,ans=DAYS[(d0+days)%7];
 return{nonum:true,en:`The 1st of January ${y} is a ${DAYS[d0]}. What day of the week is the 1st of January ${y+1}?`,vi:`Ngày 1/1/${y} là ${THU[d0]}. Ngày 1/1/${y+1} là thứ mấy?`,ans,dis:DAYS.filter(x=>x!=ans),sol:[`Năm ${y} có ${days} ngày${days==366?" (năm nhuận, chia hết cho 4)":""}.`,`${days} = 52 tuần + ${days-364} ngày → ${THU[d0]} thêm ${days-364} ngày: ${THU[(d0+days)%7]}.`]}},"Cứ 7 ngày lặp lại thứ cũ: lấy số ngày chia 7, nhìn số dư. Năm thường 365 ngày = 52 tuần + 1 ngày, năm nhuận 366 ngày.");

def(T6+"age","L","Bài toán tuổi","Ages",(r,lv)=>{
 if(lv==1){const c=r.int(8,14),k=r.int(3,4),f=c*k,y=r.int(2,10);
  return{en:`A father is ${k} times as old as his son. The son is ${c} years old. How old will the father be in ${y} years?`,vi:`Bố gấp ${k} lần tuổi con, con ${c} tuổi. ${y} năm nữa bố bao nhiêu tuổi?`,ans:f+y,dis:[f,(c+y)*k,f-y,f+2*y],sol:[`Bố: ${c} × ${k} = ${f} tuổi.`,`${y} năm nữa: ${f+y} tuổi.`]}}
 if(lv==2){const c=r.int(5,12),k=r.int(3,5),f=c*k,diff=f-c,y=r.int(2,8);const m=k-1;let t=0;while(f+t!=2*(c+t)&&t<100)t++;
  return{en:`A mother is ${f} years old and her daughter is ${c}. In how many years will the mother be twice as old as her daughter?`,vi:`Mẹ ${f} tuổi, con ${c} tuổi. Sau bao nhiêu năm nữa tuổi mẹ gấp đôi tuổi con?`,ans:t,dis:[diff,t+2,t-1,c],sol:[`Hiệu số tuổi không đổi: ${diff}.`,`Khi mẹ gấp đôi con thì con bằng ${diff} tuổi.`,`${diff} − ${c} = ${t} năm.`]}}
 const a=r.int(8,14),b=a+r.int(2,6),c=b+r.int(20,30),s=a+b+c,y=r.int(3,8);
 return{en:`The total age of three people is ${s}. What will their total age be in ${y} years?`,vi:`Tổng số tuổi của ba người là ${s}. ${y} năm nữa tổng số tuổi của họ là bao nhiêu?`,ans:s+3*y,dis:[s+y,s+2*y,s+4*y,s*2],sol:[`Mỗi người thêm ${y} tuổi: thêm 3 × ${y} = ${3*y}.`,`${s} + ${3*y} = ${s+3*y}.`]}},"Hiệu số tuổi không bao giờ đổi. Khi A gấp k lần B: hiệu = (k − 1) phần tuổi B.");

def(T6+"game","L","Trò chơi chiến thuật","Strategy games",(r,lv)=>{
 const m=lv==1?r.pick([2,3]):lv==2?r.pick([3,4,5]):r.pick([4,5,6]),n=r.int(15,lv==3?60:30)+0;let N=n;if(N%(m+1)==0)N++;const ans=N%(m+1);
 return{en:`There are ${N} stones on a table. Two players take turns removing ${m==2?"1 or 2":"1 to "+m} stones. The player who takes the last stone wins. How many stones should the first player take on the first turn to be sure to win?`,vi:`Trên bàn có ${N} viên sỏi. Hai người lần lượt bốc từ 1 đến ${m} viên. Ai bốc viên cuối cùng thì thắng. Người đi trước phải bốc bao nhiêu viên ở lượt đầu để chắc thắng?`,ans,dis:[1,2,3,m,m+1].filter(x=>x!=ans&&x<=m+1),sol:[`Luôn để lại cho bạn số sỏi chia hết cho ${m+1}.`,`${N} : ${m+1} dư ${ans} → bốc ${ans} viên, sau đó bạn bốc a viên thì mình bốc ${m+1} − a viên.`]}},"Bốc 1 đến m viên, ai bốc cuối thắng: luôn để lại bội của (m + 1). Ai bốc cuối thua: để lại số chia (m + 1) dư 1.");

def(T6+"league","L","Bảng điểm bóng đá","Football tables",(r,lv)=>{
 const n=lv==1?4:lv==2?r.pick([4,5]):r.pick([5,6]),M=n*(n-1)/2,t=r.int(0,Math.min(M,lv==1?2:4)),tot=3*M-t;
 if(lv==1)return{en:`In a group of ${n} teams, each team plays every other team once. A win gets 3 points, a draw gets 1 point for each team and a loss gets 0. There were ${t} draw${t==1?"":"s"}. What is the total number of points of all teams?`,vi:`Bảng ${n} đội đá vòng tròn một lượt: thắng 3 điểm, hoà mỗi đội 1 điểm, thua 0 điểm. Có ${t} trận hoà. Tổng điểm của các đội là bao nhiêu?`,ans:tot,dis:[3*M,2*M,tot+t,tot-1].filter(x=>x!=tot),sol:[`Số trận: ${n} × ${n-1} : 2 = ${M}.`,`Trận có kết quả thắng thua cho 3 điểm, trận hoà cho 2 điểm.`,`Tổng: 3 × ${M} − ${t} = ${tot}.`]};
 return{en:`In a group of ${n} teams, each team plays every other team once. A win gets 3 points, a draw gets 1 point for each team and a loss gets 0. The total number of points of all teams is ${tot}. How many matches were draws?`,vi:`Bảng ${n} đội đá vòng tròn một lượt: thắng 3 điểm, hoà 1 điểm, thua 0 điểm. Tổng điểm các đội là ${tot}. Có bao nhiêu trận hoà?`,ans:t,dis:[M-t,t+1,t+2,3*M-tot+1].filter(x=>x!=t),sol:[`Số trận: ${M}; nếu không hoà, tổng điểm 3 × ${M} = ${3*M}.`,`Mỗi trận hoà làm tổng giảm 1: ${3*M} − ${tot} = ${t} trận hoà.`]}},"n đội đá vòng tròn: n × (n − 1) : 2 trận. Mỗi trận thắng thua cho 3 điểm, hoà cho 2 điểm.");

def(T6+"logic","L","Suy luận, xếp hàng","Logic puzzles",(r,lv)=>{
 if(lv==1){const L=r.int(5,15),R=r.int(5,15),ans=L+R-1;
  return{en:`In a line of students, ${nm(r)} is the ${ORD(L)} from the front and the ${ORD(R)} from the back. How many students are in the line?`,vi:`Trong một hàng, bạn ấy đứng thứ ${L} từ đầu và thứ ${R} từ cuối. Hàng có bao nhiêu bạn?`,ans,dis:[L+R,L+R+1,ans-1,Math.abs(L-R)],sol:[`Bạn ấy được đếm hai lần: ${L} + ${R} − 1 = ${ans}.`]}}
 if(lv==2){const a=r.int(3,8),b=r.int(2,6),c=a+b,ans=c*2;const T=r.int(20,40)*2,x=r.int(4,T/2-4);const legs=x*4+(T-x)*2;
  return{en:`A farm has chickens and rabbits. There are ${T} heads and ${legs} legs. How many rabbits are there?`,vi:`Trang trại có gà và thỏ, tất cả ${T} con với ${legs} chân. Có bao nhiêu con thỏ?`,ans:x,dis:[T-x,legs/4|0,x+2,legs/2-T+1],sol:[`Giả sử tất cả là gà: ${T*2} chân, thiếu ${legs-T*2} chân.`,`Mỗi thỏ thêm 2 chân: ${legs-T*2} : 2 = ${x} con thỏ.`]}}
 const n=r.int(10,25),k=r.int(2,4);const ans=n-Math.floor(n/k);
 return{en:`${n} lockers are numbered 1 to ${n} and all are closed. A student opens every locker, then a second student closes every 2nd locker. How many lockers are open at the end?`,vi:`Có ${n} tủ đánh số 1 đến ${n}, đều đóng. Bạn thứ nhất mở tất cả, bạn thứ hai đóng các tủ số chẵn. Cuối cùng còn bao nhiêu tủ mở?`,ans:n-Math.floor(n/2),dis:[Math.floor(n/2),n,n-Math.floor(n/2)+1,n-1],sol:[`Tủ số chẵn bị đóng: ${Math.floor(n/2)} tủ.`,`Còn mở: ${n} − ${Math.floor(n/2)} = ${n-Math.floor(n/2)}.`]}},"Đứng thứ a từ đầu, thứ b từ cuối: hàng có a + b − 1 người. Gà – thỏ: giả sử tất cả là gà.");

/* ===================== CHỦ ĐỀ, BÀI HỌC ===================== */
const g=(...a)=>a.map(x=>T6+x);
const TOPICS=[
{id:"N",c:"c1",vi:"Số tự nhiên và chia hết",en:"Whole numbers & divisibility",gens:g("mult","prime","gcd","rem","digits"),
 core:"Dấu hiệu chia hết: cho 2, 5 nhìn chữ số tận cùng; cho 3, 9 nhìn <b>tổng các chữ số</b>. <b>Số nguyên tố</b> chỉ có hai ước (1 và chính nó). Chia đều thành nhiều phần nhất dùng <b>ƯCLN</b>; lại cùng xảy ra dùng <b>BCNN</b>. Số dư của tổng, tích bằng tổng, tích các số dư.",
 tips:["Từ 1 đến n có [n : k] số chia hết cho k.","“Chia hết cho a hoặc b” = (cho a) + (cho b) − (cho cả hai).","ƯCLN × BCNN = tích hai số."],
 traps:["1 không phải số nguyên tố; 2 là số nguyên tố chẵn duy nhất.","Chia hết cho 2 và 3 thì chia hết cho 6, nhưng chia hết cho 2 và 4 chưa chắc chia hết cho 8.","Đếm chữ số: số có 2 chữ số đếm 2, có 3 chữ số đếm 3."],
 ex:["M6-8","M6-7","E1-1"],
 words:[["divisible by","chia hết cho"],["prime number","số nguyên tố"],["composite number","hợp số"],["factor / divisor","ước"],["multiple","bội"],["greatest common divisor (GCD)","ƯCLN"],["least common multiple (LCM)","BCNN"],["remainder","số dư"]]},
{id:"F",c:"c2",vi:"Phân số, số thập phân, phần trăm",en:"Fractions, decimals & percentages",gens:g("fadd","fcmp","dec","pct","int"),
 core:"Cộng trừ phân số phải <b>quy đồng mẫu</b>. Nhân phân số: tử nhân tử, mẫu nhân mẫu, rút gọn chéo trước. Trong đề tiếng Anh <b>dấu chấm là dấu phẩy thập phân</b> (2015.982 = 2015,982). <b>p%</b> của n = n × p : 100. Giảm p% còn (100 − p)%.",
 tips:["1/(k(k+1)) = 1/k − 1/(k + 1): tổng dãy rút gọn còn số đầu và số cuối.","So sánh phân số: nhân chéo a/b > c/d khi a × d > b × c.","Lãi nhập gốc: mỗi năm nhân với (1 + lãi suất)."],
 traps:["1/2 + 1/3 không bằng 2/5.","Tăng 20% rồi giảm 20% không về giá cũ (còn 96%).","Lãi đơn: lãi mỗi năm tính trên tiền gốc ban đầu."],
 ex:["M6-1","M6-2","M6-25"],
 words:[["fraction","phân số"],["numerator / denominator","tử số / mẫu số"],["decimal","số thập phân"],["percent","phần trăm"],["discount","giảm giá"],["interest rate","lãi suất"],["deposit","gửi tiền"],["simplest form","phân số tối giản"]]},
{id:"A",c:"c3",vi:"Biểu thức, tính nhanh, tìm x",en:"Expressions & equations",gens:g("quick","eq","sum","order"),
 core:"Thứ tự: <b>ngoặc → lũy thừa → nhân chia → cộng trừ</b>. Tính nhanh nhờ <b>đặt thừa số chung</b>: a × b + a × c = a × (b + c). Tìm x: chuyển vế đổi dấu, rồi chia hai vế cho hệ số. Tổng dãy cách đều = (số đầu + số cuối) × số số hạng : 2.",
 tips:["2,02 × 37 + 2,02 × 63 = 2,02 × 100 = 202.","2 + 4 + … + 2018 − (1 + 3 + … + 2017): ghép cặp, mỗi cặp hơn 1.","aᵐ × aⁿ = aᵐ⁺ⁿ, aᵐ : aⁿ = aᵐ⁻ⁿ."],
 traps:["10 + 2 × 3 = 16, không phải 36.","Chuyển vế quên đổi dấu.","Số số hạng = (cuối − đầu) : khoảng cách + 1 (đừng quên + 1)."],
 ex:["M6-3","M6-14","M6-15"],
 words:[["expression","biểu thức"],["equation","phương trình"],["solve for x","tìm x"],["value","giá trị"],["power / exponent","lũy thừa / số mũ"],["sum / product","tổng / tích"],["consecutive","liên tiếp"],["calculate","tính"]]},
{id:"P",c:"c4",vi:"Quy luật, chữ số tận cùng",en:"Patterns & last digits",gens:g("seq","letters","last","grow"),
 core:"Dãy cách đều: số hạng thứ n = số đầu + (n − 1) × d. Dãy chữ lặp lại: chia vị trí cho độ dài nhóm, nhìn <b>số dư</b>. Chữ số tận cùng của lũy thừa lặp theo <b>chu kì 4</b> (2: 2, 4, 8, 6). Số chữ số 0 tận cùng của n! bằng số thừa số 5.",
 tips:["Chữ thứ 2018 của MATHEMATICS (11 chữ): 2018 : 11 dư 5 → chữ E.","3 mũ 2027: 2027 : 4 dư 3 → tận cùng 7.","30! có 30 : 5 + 30 : 25 = 6 + 1 = 7 chữ số 0 tận cùng."],
 traps:["Dư 0 nghĩa là phần tử cuối nhóm, không phải phần tử đầu.","Từ số thứ 1 đến số thứ n chỉ có n − 1 bước."],
 ex:["M6-20","E1-6","E1-15"],
 words:[["sequence","dãy"],["term","số hạng"],["pattern","quy luật"],["repeated","lặp lại"],["last digit","chữ số tận cùng"],["factorial (n!)","giai thừa"],["figure","hình (thứ …)"],["2018th","thứ 2018"]]},
{id:"G",c:"c5",vi:"Hình học",en:"Geometry",gens:g("angle","sq","circle","vol","tri"),
 core:"Tổng ba góc tam giác 180°; <b>góc ngoài</b> bằng tổng hai góc trong không kề. Hai đường song song bị cắt: góc so le trong bằng nhau, góc trong cùng phía bù nhau. Hình tròn (π = 22/7): chu vi 2πr, diện tích πr². Hộp chữ nhật: thể tích = dài × rộng × cao.",
 tips:["Bán kính là bội của 7 thì π = 22/7 cho số tròn: r = 7 → diện tích 154.","Tam giác có đáy là cạnh hình chữ nhật, đỉnh trên cạnh đối diện = nửa hình chữ nhật.","Khối lập phương n × n × n sơn mặt ngoài: (n − 2)³ khối không sơn."],
 traps:["Đường kính gấp đôi bán kính: diện tích dùng bán kính.","Chu vi (cm) khác diện tích (cm²), thể tích (cm³).","Cạnh gấp 2 thì diện tích gấp 4, thể tích gấp 8."],
 ex:["M6-17","M6-16","M6-18"],
 words:[["angle","góc"],["triangle","tam giác"],["parallel lines","đường thẳng song song"],["circumference","chu vi hình tròn"],["radius / diameter","bán kính / đường kính"],["volume","thể tích"],["cube / cuboid","hình lập phương / hình hộp chữ nhật"],["midpoint","trung điểm"]]},
{id:"C",c:"c6",vi:"Đếm và xác suất",en:"Counting & probability",gens:g("prob","count","group","divs"),
 core:"<b>Quy tắc nhân</b>: đếm số lựa chọn từng bước rồi nhân. Chọn 2 trong n (không kể thứ tự): n × (n − 1) : 2. <b>Xác suất</b> = số kết quả thuận lợi : số kết quả có thể. Hai con xúc xắc có 36 kết quả. Liệt kê ước theo cặp để không sót.",
 tips:["Số có 3 chữ số khác nhau từ 0, 1, 2, 3: hàng trăm 3 cách, rồi 3, rồi 2 → 18.","Lưới 5 đường dọc, 4 đường ngang: (5 × 4 : 2) × (4 × 3 : 2) = 60 hình chữ nhật.","Tổng hai xúc xắc bằng 7 có 6 cách → xác suất 1/6."],
 traps:["Chữ số 0 không đứng đầu.","Bắt tay: mỗi cái bị đếm hai lần nếu lấy n × (n − 1)."],
 ex:["M6-10","M6-19","M6-30"],
 words:[["probability","xác suất"],["at random","ngẫu nhiên"],["dice (die)","xúc xắc"],["outcome","kết quả"],["arrangement","cách sắp xếp"],["handshake","cái bắt tay"],["rectangle","hình chữ nhật"],["divisor","ước"]]},
{id:"L",c:"c7",vi:"Logic, lịch, tuổi, trò chơi",en:"Logic, calendar, ages & games",gens:g("cal","age","game","league","logic"),
 core:"Lịch: cứ <b>7 ngày</b> về thứ cũ; năm thường 365 ngày = 52 tuần + 1 ngày, năm nhuận 366. Tuổi: <b>hiệu số tuổi không đổi</b>. Bảng đấu vòng tròn n đội: n × (n − 1) : 2 trận; trận thắng thua cho 3 điểm, trận hoà cho 2 điểm. Trò chơi bốc sỏi 1 đến m viên, ai bốc cuối thắng: để lại bội của (m + 1).",
 tips:["1/1/2027 là thứ Sáu → 1/3/2027 cách 59 ngày = 8 tuần + 3 ngày → thứ Hai.","Tổng điểm bảng 4 đội = 18 − số trận hoà.","41 viên, bốc 1 đến 5: 41 : 6 dư 5 → bốc 5 viên trước."],
 traps:["Tháng 2 năm thường có 28 ngày.","Mỗi năm tổng tuổi của k người tăng k tuổi.","Trận hoà cho mỗi đội 1 điểm (cả trận 2 điểm)."],
 ex:["M6-11","M6-23","M6-29"],
 words:[["leap year","năm nhuận"],["day of the week","thứ trong tuần"],["years old","tuổi"],["twice as old","gấp đôi tuổi"],["draw / tie","hoà"],["take turns","lần lượt"],["the last stone","viên cuối cùng"],["guarantee a win","chắc chắn thắng"]]}
];
/* bài học tiếng Anh (chạm từ gạch chấm để xem nghĩa) + thẻ "Đọc đề thế nào" */
const E={
N:{core:"Divisibility rules: by 2 and 5 look at the <b>last digit</b>; by 3 and 9 look at the <b>sum of the digits</b>. A <b>prime number</b> has exactly two divisors. Sharing into the greatest number of equal groups uses the <b>GCD</b>; things happening together again use the <b>LCM</b>.",
 tips:["From 1 to n there are [n ÷ k] multiples of k.","“Divisible by a or b” = (by a) + (by b) − (by both).","GCD × LCM = product of the two numbers."],traps:["1 is not a prime number; 2 is the only even prime.","Divisible by 2 and 4 does not mean divisible by 8."],
 read:{q:"Which of the following numbers is NOT divisible by 3?",parts:[["Which of the following numbers","Số nào trong các số sau"],["is NOT","KHÔNG"],["divisible by 3?","chia hết cho 3?"]],key:"<b>NOT</b> viết hoa: tìm số <b>không</b> chia hết. Cộng các chữ số của từng số rồi xem có chia hết cho 3 không."}},
F:{core:"To add fractions, use a <b>common denominator</b>. In English the decimal point is a dot: 2015.982. <b>p% of n</b> = n × p ÷ 100. A discount of p% leaves (100 − p)% of the price.",
 tips:["1/(k(k+1)) = 1/k − 1/(k+1).","Cross-multiply to compare: a/b > c/d when a × d > b × c.","Interest added to the deposit: multiply by (1 + rate) each year."],traps:["1/2 + 1/3 is not 2/5.","Up 20% then down 20% is 96% of the original."],
 read:{q:"A bank pays 7% interest per year. How much interest does a deposit of 1 400 000 dong earn after one year?",parts:[["A bank pays 7% interest per year.","Ngân hàng trả lãi 7% mỗi năm"],["How much interest","Bao nhiêu tiền lãi"],["does a deposit of 1 400 000 dong earn","khoản gửi 1 400 000 đồng nhận được"],["after one year?","sau một năm?"]],key:"<b>interest</b> = tiền lãi, <b>deposit</b> = tiền gửi. Lãi = 1 400 000 × 7% = 98 000 đồng."}},
A:{core:"Order of operations: <b>brackets → powers → × ÷ → + −</b>. Take out a <b>common factor</b>: a × b + a × c = a × (b + c). Solving an equation: move terms to the other side and change the sign.",
 tips:["2.02 × 37 + 2.02 × 63 = 2.02 × 100.","Pair up terms in long sums.","aᵐ ÷ aⁿ = aᵐ⁻ⁿ."],traps:["10 + 2 × 3 = 16, not 36.","Number of terms = (last − first) ÷ gap + 1."],
 read:{q:"If 3x − 7 = 2x + 2, what is the value of x?",parts:[["If 3x − 7 = 2x + 2,","Nếu 3x − 7 = 2x + 2"],["what is the value of x?","thì x bằng bao nhiêu?"]],key:"Chuyển vế: 3x − 2x = 2 + 7 → <b>x = 9</b>."}},
P:{core:"Arithmetic sequence: nth term = first + (n − 1) × gap. Repeating letters: divide the position by the length of the group and look at the <b>remainder</b>. Last digits of powers repeat every <b>4</b>.",
 tips:["2018th letter of MATHEMATICS: 2018 ÷ 11 has remainder 5 → E.","3²⁰²⁷: 2027 ÷ 4 has remainder 3 → last digit 7.","Zeros at the end of n! = number of factors 5."],traps:["Remainder 0 means the last letter of the group."],
 read:{q:"The word MATHEMATICS is written again and again. What is the 2018th letter?",parts:[["The word MATHEMATICS","Từ MATHEMATICS"],["is written again and again.","được viết lặp đi lặp lại"],["What is the 2018th letter?","Chữ cái thứ 2018 là chữ gì?"]],key:"<b>again and again</b> = lặp lại mãi. 11 chữ một nhóm: 2018 : 11 dư 5 → chữ thứ 5: <b>E</b>."}},
G:{core:"Angles of a triangle add up to 180°; an <b>exterior angle</b> equals the sum of the two opposite interior angles. Circle with π = 22/7: circumference 2πr, area πr². Cuboid volume = length × width × height.",
 tips:["Radius a multiple of 7 → nice answers: r = 7 gives area 154.","A triangle with base on one side of a rectangle and top on the opposite side is half the rectangle.","Painted n × n × n cube: (n − 2)³ cubes have no paint."],traps:["Use the radius, not the diameter, for the area.","Double the side → 4 times the area, 8 times the volume."],
 read:{q:"Using π = 22/7, find the circumference of a wheel with radius 49 mm.",parts:[["Using π = 22/7,","Lấy π = 22/7"],["find the circumference","tìm chu vi"],["of a wheel with radius 49 mm.","của bánh xe bán kính 49 mm"]],key:"<b>circumference</b> = chu vi hình tròn = 2 × 22/7 × 49 = <b>308 mm</b>."}},
C:{core:"<b>Multiplication rule</b>: count the choices at each step and multiply. Choosing 2 from n: n × (n − 1) ÷ 2. <b>Probability</b> = favourable outcomes ÷ all outcomes. Two dice give 36 outcomes.",
 tips:["3-digit numbers from 0, 1, 2, 3 with different digits: 3 × 3 × 2 = 18.","5 vertical and 4 horizontal lines: 10 × 6 = 60 rectangles.","Sum 7 with two dice: 6 ways → 1/6."],traps:["0 cannot be the first digit.","Handshakes: n × (n − 1) counts each one twice."],
 read:{q:"A card is drawn at random from cards numbered 1 to 20. What is the probability that the number is a multiple of 5?",parts:[["A card is drawn at random","Rút ngẫu nhiên một thẻ"],["from cards numbered 1 to 20.","từ các thẻ đánh số 1 đến 20"],["What is the probability","Xác suất là bao nhiêu"],["that the number is a multiple of 5?","để số đó là bội của 5?"]],key:"<b>multiple of 5</b> = bội của 5: 5, 10, 15, 20 → 4/20 = <b>1/5</b>."}},
L:{core:"Calendar: every <b>7 days</b> it is the same day; a normal year has 365 days = 52 weeks + 1 day. Ages: <b>the difference never changes</b>. A league of n teams has n × (n − 1) ÷ 2 matches; a win gives 3 points in total, a draw gives 2.",
 tips:["1 Jan 2027 is Friday → 1 Mar 2027 is 59 days later → Monday.","Total points of 4 teams = 18 − number of draws.","Take 1 to m stones, last stone wins: leave a multiple of (m + 1)."],traps:["February has 28 days in a normal year.","In a draw each team gets 1 point."],
 read:{q:"There are 41 stones. Two players take turns removing 1 to 5 stones. The player who takes the last stone wins. How many stones should the first player take to be sure to win?",parts:[["Two players take turns","Hai người lần lượt"],["removing 1 to 5 stones.","bốc 1 đến 5 viên"],["The player who takes the last stone wins.","Ai bốc viên cuối thì thắng"],["to be sure to win?","để chắc chắn thắng?"]],key:"Để lại bội của 6: 41 : 6 dư 5 → bốc <b>5</b> viên trước."}}
};
TOPICS.forEach(t=>{const x=E[t.id];t.core_en=x.core;t.tips_en=x.tips;t.traps_en=x.traps;t.read=x.read});

const VOCAB=[
["Số và chia hết",[["divisible by","chia hết cho"],["prime / composite","số nguyên tố / hợp số"],["factor / divisor","ước"],["multiple","bội"],["GCD / LCM","ƯCLN / BCNN"],["remainder","số dư"],["even / odd","chẵn / lẻ"],["consecutive numbers","các số liên tiếp"],["digit / sum of digits","chữ số / tổng các chữ số"]]],
["Phân số, phần trăm",[["fraction","phân số"],["numerator / denominator","tử số / mẫu số"],["decimal point","dấu phẩy thập phân (dấu chấm)"],["percent (%)","phần trăm"],["discount","giảm giá"],["interest rate","lãi suất"],["per year","mỗi năm"],["ratio","tỉ số"]]],
["Câu hỏi thường gặp",[["Which of the following …?","Cái nào trong các đáp án sau …?"],["What is the value of …?","Giá trị của … là bao nhiêu?"],["Find …","Tìm …"],["is NOT","KHÔNG phải (chú ý chữ viết hoa)"],["at least / at most","ít nhất / nhiều nhất"],["the greatest / the smallest","lớn nhất / nhỏ nhất"],["exactly","đúng (bằng)"],["respectively","lần lượt tương ứng"]]],
["Hình học",[["angle","góc"],["parallel","song song"],["perpendicular","vuông góc"],["exterior angle","góc ngoài"],["regular polygon","đa giác đều"],["circumference","chu vi hình tròn"],["radius / diameter","bán kính / đường kính"],["volume / surface","thể tích / bề mặt"],["midpoint","trung điểm"]]],
["Đếm, xác suất, logic",[["probability","xác suất"],["at random","ngẫu nhiên"],["outcome","kết quả"],["arrangement","cách sắp xếp"],["leap year","năm nhuận"],["draw / tie","hoà"],["take turns","lần lượt"],["guarantee a win","chắc chắn thắng"],["twice as old as","gấp đôi tuổi"]]]
];

const KW=[["divisible","chia hết"],["prime numbers|prime number|primes|prime","số nguyên tố"],["composite","hợp số"],["divisors|divisor","ước"],["factors|factor","thừa số, ước"],["multiples|multiple","bội"],["greatest common divisor","ước chung lớn nhất"],["least common multiple","bội chung nhỏ nhất"],["remainder","số dư"],["consecutive","liên tiếp"],["fractions|fraction","phân số"],["numerator","tử số"],["denominator","mẫu số"],["decimal","thập phân"],["percent","phần trăm"],["discount","giảm giá"],["interest","tiền lãi"],["deposits|deposit","gửi (tiền)"],["expression","biểu thức"],["equation","phương trình"],["value","giá trị"],["sequence","dãy"],["term","số hạng"],["pattern","quy luật"],["last digit","chữ số tận cùng"],["triangle","tam giác"],["exterior","bên ngoài"],["interior","bên trong"],["parallel","song song"],["regular polygon","đa giác đều"],["circumference","chu vi hình tròn"],["radius","bán kính"],["diameter","đường kính"],["volume","thể tích"],["cuboid","hình hộp chữ nhật"],["cube","hình lập phương"],["midpoint","trung điểm"],["probability","xác suất"],["at random","ngẫu nhiên"],["dice","xúc xắc"],["handshakes|handshake","cái bắt tay"],["rectangles|rectangle","hình chữ nhật"],["leap year","năm nhuận"],["draws|draw","trận hoà"],["take turns","lần lượt"],["guarantee","đảm bảo, chắc chắn"],["twice","gấp đôi"],["respectively","lần lượt tương ứng"],["the following","sau đây"],["statement","câu (khẳng định)"]];

/* ===================== ĐỀ (30 câu theo khung ITMC) ===================== */
const Q=(s,n,t,en,vi,o,a,sol,x)=>Object.assign({s,n,t,en,vi,o,a,sol},x||{}),
      NQ=(s,n,t,en,vi,a,sol)=>({s,n,t,k:"num",en,vi,a,sol});
const IQ=[
// ===== THEO ĐỀ MẪU BTC: mỗi câu cùng dạng, cùng chủ đề với câu tương ứng của đề mẫu khối 6 (Thai Talent Training 2019), số liệu soạn lại =====
Q("M6",1,"F","Calculate: 2016 − 0.009 − 0.009.","Tính: 2016 − 0,009 − 0,009.",["2015.18","2015.991","2015.0982","2015.982","2016.018"],3,["0,009 + 0,009 = 0,018.","2016 − 0,018 = 2015,982."]),
Q("M6",2,"F","What is the value of 1/2 + 1/3 + 1/6?","Tính 1/2 + 1/3 + 1/6.",["3/11","5/6","1","1/36","2"],2,["Quy đồng mẫu 6: 3/6 + 2/6 + 1/6 = 6/6 = 1."]),
Q("M6",3,"A","If 3x − 7 = 2x + 2, what is the value of x?","Biết 3x − 7 = 2x + 2. Tìm x.",["5","9","−5","1","−9"],1,["Chuyển vế: 3x − 2x = 2 + 7.","x = 9."]),
Q("M6",4,"G","The three angles of a triangle are a°, b° and c°. At each corner one exterior angle is drawn. What is the sum of the three exterior angles?","Ba góc của một tam giác là a°, b°, c°. Tại mỗi đỉnh vẽ một góc ngoài. Tổng ba góc ngoài bằng bao nhiêu?",["180°","270°","360°","540°","a + b + c"],2,["Mỗi góc ngoài = 180° − góc trong.","Tổng = 3 × 180° − (a + b + c) = 540° − 180° = 360°."]),
Q("M6",5,"G","A square has a perimeter of 28 cm. What is its area?","Hình vuông có chu vi 28 cm. Diện tích là bao nhiêu?",["28 cm²","56 cm²","196 cm²","49 cm²","14 cm²"],3,["Cạnh: 28 : 4 = 7 cm.","Diện tích: 7 × 7 = 49 cm²."]),
Q("M6",6,"G","Two parallel lines are cut by a third line. One of the angles formed is 152°. What is the size of each acute angle formed?","Hai đường thẳng song song bị một đường thẳng thứ ba cắt. Một góc tạo thành bằng 152°. Mỗi góc nhọn tạo thành bằng bao nhiêu?",["38°","62°","28°","152°","48°"],2,["Góc nhọn và góc tù tạo thành bù nhau.","180° − 152° = 28°."],{note:"Câu 6 của đề gốc có hình vẽ; ở đây viết lại bằng lời, cùng dạng."}),
Q("M6",7,"N","What is the least common multiple of 18 and 27?","BCNN của 18 và 27 là bao nhiêu?",["9","54","108","486","27"],1,["18 = 2 × 3², 27 = 3³.","BCNN = 2 × 3³ = 54."]),
Q("M6",8,"N","Which of the following numbers is NOT divisible by 3?","Số nào KHÔNG chia hết cho 3?",["123456","234567","345678","456789","23456789"],4,["Tổng chữ số: 21, 27, 33, 39, 44.","Chỉ 44 không chia hết cho 3 → 23456789."]),
Q("M6",9,"N","What is the smallest whole number that is divisible by 4 and leaves a remainder of 2 when divided by 5?","Số tự nhiên nhỏ nhất chia hết cho 4 và chia 5 dư 2 là số nào?",["8","22","12","2","32"],2,["Thử các bội của 4: 4, 8, 12, …","12 chia 5 dư 2 ✓."]),
Q("M6",10,"C","A card is drawn at random from 20 cards numbered 1 to 20. What is the probability that the number is a multiple of 5?","Rút ngẫu nhiên một thẻ trong 20 thẻ số 1 đến 20. Xác suất được số chia hết cho 5 là bao nhiêu?",["1/4","1/20","1/10","1/5","4/5"],3,["Các số chia hết cho 5: 5, 10, 15, 20 → 4 số.","4/20 = 1/5."]),
Q("M6",11,"L","The 1st of January 2027 is a Friday. What day of the week is the 1st of March 2027?","Ngày 1/1/2027 là thứ Sáu. Ngày 1/3/2027 là thứ mấy?",["Monday","Sunday","Tuesday","Friday","Thursday"],0,["Tháng 1 có 31 ngày, tháng 2 năm 2027 có 28 ngày: cách 59 ngày.","59 = 8 tuần + 3 ngày → thứ Sáu thêm 3 ngày là thứ Hai."]),
Q("M6",12,"N","How many two-digit numbers have a sum of digits equal to 10?","Có bao nhiêu số có hai chữ số mà tổng hai chữ số bằng 10?",["8","9","10","11","5"],1,["19, 28, 37, 46, 55, 64, 73, 82, 91 → 9 số."]),
Q("M6",13,"A","If a × b = 24 and a × c = 8, what is b ÷ c?","Biết a × b = 24 và a × c = 8. Tính b : c.",["2","16","1/3","3","192"],3,["(a × b) : (a × c) = b : c.","24 : 8 = 3."]),
Q("M6",14,"A","Calculate: 2.02 × 37 + 2.02 × 63.","Tính nhanh: 2,02 × 37 + 2,02 × 63.",["20.2","2020","202","200","204"],2,["= 2,02 × (37 + 63) = 2,02 × 100 = 202."]),
Q("M6",15,"A","What is (2 + 4 + 6 + … + 2018) − (1 + 3 + 5 + … + 2017)?","Tính (2 + 4 + 6 + … + 2018) − (1 + 3 + 5 + … + 2017).",["1","1009","2018","1008","2017"],1,["Có 1009 số chẵn và 1009 số lẻ.","Ghép cặp (2 − 1) + (4 − 3) + … : 1009 cặp, mỗi cặp bằng 1 → 1009."]),
Q("M6",16,"G","ABCD is a rectangle. M is the midpoint of AB and N is the midpoint of BC. What percent of the area of the rectangle is the area of triangle DMN?","ABCD là hình chữ nhật, M là trung điểm AB, N là trung điểm BC. Diện tích tam giác DMN bằng bao nhiêu phần trăm diện tích hình chữ nhật?",["25%","37.5%","50%","12.5%","40%"],1,["Gọi diện tích hình chữ nhật là S.","Ba tam giác góc: AMD = S/4, MBN = S/8, NCD = S/4.","DMN = S − S/4 − S/8 − S/4 = 3S/8 = 37,5%."]),
Q("M6",17,"G","Using π = 22/7, what is the circumference of a wheel with radius 49 mm?","Lấy π = 22/7. Chu vi bánh xe bán kính 49 mm là bao nhiêu?",["154 mm","7546 mm","98 mm","616 mm","308 mm"],4,["C = 2 × 22/7 × 49 = 2 × 22 × 7 = 308 mm."]),
Q("M6",18,"G","How many cubes with edges of 3 cm can be packed into a box 6 cm long, 6 cm wide and 3 cm high?","Xếp được bao nhiêu khối lập phương cạnh 3 cm vào hộp dài 6 cm, rộng 6 cm, cao 3 cm?",["4","6","8","12","36"],0,["Mỗi chiều: 2, 2, 1 khối.","2 × 2 × 1 = 4."]),
Q("M6",19,"C","In how many different ways can 6 students stand in a line?","6 bạn đứng thành một hàng. Có bao nhiêu cách sắp xếp?",["36","120","21","720","6"],3,["Vị trí đầu 6 cách, rồi 5, 4, 3, 2, 1.","6 × 5 × 4 × 3 × 2 × 1 = 720."]),
Q("M6",20,"P","The word MATHEMATICS is written again and again: MATHEMATICSMATHEMATICS… What is the 2018th letter?","Viết lặp lại từ MATHEMATICS. Chữ cái thứ 2018 là chữ gì?",["M","A","T","H","E"],4,["Mỗi nhóm 11 chữ: 2018 = 11 × 183 + 5.","Chữ thứ 5 của MATHEMATICS: E."]),
Q("M6",21,"N","How many prime numbers are there among 4, 9, 15, 21, 25 and 27?","Trong các số 4, 9, 15, 21, 25, 27 có bao nhiêu số nguyên tố?",["4","3","2","1","0"],4,["4 = 2 × 2, 9 = 3 × 3, 15 = 3 × 5, 21 = 3 × 7, 25 = 5 × 5, 27 = 3 × 9.","Không có số nguyên tố nào."]),
Q("M6",22,"N","What is the largest prime factor of 2023?","Ước nguyên tố lớn nhất của 2023 là số nào?",["7","13","119","289","17"],4,["2023 = 7 × 289 = 7 × 17 × 17.","Lớn nhất: 17."]),
Q("M6",23,"L","In a group of 4 teams, each team plays every other team once. A win gets 3 points, a draw 1 point and a loss 0. The total number of points of all teams is 16. How many matches were draws?","Bảng 4 đội đá vòng tròn một lượt: thắng 3, hoà 1, thua 0 điểm. Tổng điểm các đội là 16. Có bao nhiêu trận hoà?",["0","1","2","3","4"],2,["6 trận, không hoà thì 18 điểm.","Mỗi trận hoà bớt 1 điểm: 18 − 16 = 2."]),
Q("M6",24,"L","A team played 3 matches, lost none and got 5 points (win 3, draw 1). How many matches did the team draw?","Một đội đá 3 trận, không thua trận nào, được 5 điểm (thắng 3, hoà 1). Đội hoà mấy trận?",["0","1","2","3","5"],2,["Gọi số trận thắng là t: 3t + (3 − t) = 5 → t = 1.","Hoà 3 − 1 = 2 trận."]),
NQ("M6",25,"F","A bank pays 7% interest per year. How much interest, in thousand dong, does a deposit of 1 400 000 dong earn after one year?","Ngân hàng trả lãi 7%/năm. Gửi 1 400 000 đồng, sau một năm được bao nhiêu nghìn đồng tiền lãi?","98",["1 400 000 × 7% = 98 000 đồng = 98 nghìn đồng."]),
NQ("M6",26,"N","How many times is the digit 1 written when writing all the whole numbers from 1 to 231?","Viết các số từ 1 đến 231, chữ số 1 được viết bao nhiêu lần?","154",["Hàng đơn vị: 1, 11, 21, …, 231 → 24 lần.","Hàng chục: 10–19, 110–119, 210–219 → 30 lần.","Hàng trăm: 100–199 → 100 lần.","Tổng: 24 + 30 + 100 = 154."]),
NQ("M6",27,"A","The sum of 7 consecutive whole numbers is 5467. What is the largest of these numbers?","Tổng của 7 số tự nhiên liên tiếp là 5467. Số lớn nhất là số nào?","784",["Số ở giữa: 5467 : 7 = 781.","Số lớn nhất: 781 + 3 = 784."]),
NQ("M6",28,"G","Using π = 22/7, what is the area, in cm², of a circle with radius 14 cm?","Lấy π = 22/7. Diện tích hình tròn bán kính 14 cm là bao nhiêu cm²?","616",["S = 22/7 × 14 × 14 = 22 × 2 × 14 = 616 cm²."]),
NQ("M6",29,"L","There are 41 stones. Two players take turns removing 1 to 5 stones. The player who takes the last stone wins. How many stones should the first player take on the first turn to be sure to win?","Có 41 viên sỏi, hai người lần lượt bốc 1 đến 5 viên, ai bốc viên cuối thì thắng. Người đi trước phải bốc mấy viên ở lượt đầu để chắc thắng?","5",["Luôn để lại bội của 6: 41 = 6 × 6 + 5.","Bốc 5 viên; sau đó bạn bốc a viên thì mình bốc 6 − a viên."]),
NQ("M6",30,"C","The numbers 1 to 9 are written in a 3 × 3 grid: 1 2 3 in the first row, 4 5 6 in the second row and 7 8 9 in the third row. How many rectangles made of whole cells (squares included) have a sum of numbers divisible by 3?","Các số 1 đến 9 viết vào bảng 3 × 3: hàng 1 là 1 2 3, hàng 2 là 4 5 6, hàng 3 là 7 8 9. Có bao nhiêu hình chữ nhật gồm các ô nguyên (kể cả hình vuông, kể cả 1 ô) có tổng các số chia hết cho 3?","21",["Có tất cả 6 × 6 = 36 hình chữ nhật; đếm theo kích thước (hàng × cột).","1 × 1: 3 (ô 3, 6, 9); 1 × 2: 3; 1 × 3: 3; 2 × 1: 2; 2 × 2: 2; 2 × 3: 2; 3 × 1: 3; 3 × 2: 2; 3 × 3: 1.","Tổng: 21 hình."]),
// ===== ĐỀ LUYỆN 1 (soạn theo khung đề ITMC lớp 6) =====
Q("E1",1,"N","Which of the following numbers is divisible by both 2 and 9?","Số nào chia hết cho cả 2 và 9?",["1234","2346","3456","4567","5679"],2,["Chia hết cho 2: chữ số tận cùng chẵn; cho 9: tổng chữ số chia hết cho 9.","3456: tận cùng 6, tổng 18 ✓."]),
Q("E1",2,"F","What is 3/4 − 1/6?","Tính 3/4 − 1/6.",["1","7/12","1/2","1/5","5/12"],1,["Quy đồng mẫu 12: 9/12 − 2/12 = 7/12."]),
Q("E1",3,"F","Calculate: 0.25 × 48.","Tính 0,25 × 48.",["1.2","12","120","0.12","24"],1,["0,25 = 1/4 → 48 : 4 = 12."]),
Q("E1",4,"A","What is the value of 2⁵ − 5²?","Tính 2⁵ − 5².",["7","0","10","3","57"],0,["2⁵ = 32, 5² = 25.","32 − 25 = 7."]),
Q("E1",5,"G","Two angles of a triangle are 47° and 68°. What is the third angle?","Tam giác có hai góc 47° và 68°. Góc thứ ba bằng bao nhiêu?",["65°","75°","115°","55°","85°"],0,["180° − 47° − 68° = 65°."]),
Q("E1",6,"P","What is the next number? 2, 6, 12, 20, 30, …","Số tiếp theo: 2, 6, 12, 20, 30, …",["40","42","36","44","48"],1,["Khoảng cách: 4, 6, 8, 10 → tiếp theo 12.","30 + 12 = 42 (= 6 × 7)."]),
Q("E1",7,"N","What is the greatest common divisor of 84 and 126?","ƯCLN của 84 và 126 là bao nhiêu?",["6","14","21","42","252"],3,["84 = 2² × 3 × 7, 126 = 2 × 3² × 7.","ƯCLN = 2 × 3 × 7 = 42."]),
Q("E1",8,"F","What is 30% of 250?","30% của 250 là bao nhiêu?",["7.5","75","83","175","25"],1,["250 × 30 : 100 = 75."]),
Q("E1",9,"G","A rectangle has a perimeter of 34 cm and a width of 7 cm. What is its area?","Hình chữ nhật có chu vi 34 cm, chiều rộng 7 cm. Diện tích là bao nhiêu?",["70 cm²","34 cm²","84 cm²","49 cm²","60 cm²"],0,["Dài + rộng = 17 → dài = 10 cm.","Diện tích: 10 × 7 = 70 cm²."]),
Q("E1",10,"C","A bag has 3 red, 5 blue and 2 yellow balls. One ball is picked at random. What is the probability that it is blue?","Túi có 3 bi đỏ, 5 bi xanh, 2 bi vàng. Lấy ngẫu nhiên một viên. Xác suất được bi xanh là bao nhiêu?",["1/2","1/5","5/8","1/3","3/10"],0,["Tổng 10 viên, 5 viên xanh.","5/10 = 1/2."]),
Q("E1",11,"L","Today is Wednesday. What day of the week will it be 100 days from today?","Hôm nay là thứ Tư. 100 ngày nữa là thứ mấy?",["Thursday","Friday","Saturday","Wednesday","Monday"],1,["100 = 14 tuần + 2 ngày.","Thứ Tư thêm 2 ngày là thứ Sáu."]),
Q("E1",12,"A","If 3x + 8 = 35, what is x?","Biết 3x + 8 = 35. Tìm x.",["9","27","14","11","7"],0,["3x = 27 → x = 9."]),
Q("E1",13,"N","How many prime numbers are less than 30?","Có bao nhiêu số nguyên tố nhỏ hơn 30?",["8","9","10","11","12"],2,["2, 3, 5, 7, 11, 13, 17, 19, 23, 29 → 10 số."]),
Q("E1",14,"A","Calculate: 47 × 36 + 47 × 64.","Tính nhanh: 47 × 36 + 47 × 64.",["4700","470","47000","4600","3700"],0,["= 47 × (36 + 64) = 47 × 100 = 4700."]),
Q("E1",15,"P","What is the last digit of 3²⁰²⁷?","Chữ số tận cùng của 3²⁰²⁷ là chữ số nào?",["1","3","7","9","0"],2,["Tận cùng của 3, 3², 3³, 3⁴: 3, 9, 7, 1 (lặp lại sau 4).","2027 : 4 dư 3 → tận cùng 7."]),
Q("E1",16,"G","Using π = 22/7, what is the circumference of a circle with radius 21 cm?","Lấy π = 22/7. Chu vi hình tròn bán kính 21 cm là bao nhiêu?",["66 cm","132 cm","1386 cm","264 cm","126 cm"],1,["C = 2 × 22/7 × 21 = 132 cm."]),
Q("E1",17,"G","A 4 × 4 × 4 cube made of small unit cubes is painted on the outside. How many small cubes have no paint?","Khối lập phương 4 × 4 × 4 ghép từ khối nhỏ được sơn mặt ngoài. Có bao nhiêu khối nhỏ không bị sơn?",["8","24","27","0","16"],0,["Phần bên trong là khối 2 × 2 × 2.","2³ = 8."]),
Q("E1",18,"C","8 people meet and each person shakes hands with every other person once. How many handshakes are there?","8 người gặp nhau, mỗi người bắt tay mỗi người khác một lần. Có bao nhiêu cái bắt tay?",["56","28","64","16","36"],1,["8 × 7 : 2 = 28."]),
Q("E1",19,"F","A toy costs 200 000 dong and is sold at a 15% discount. What is the new price?","Món đồ chơi giá 200 000 đồng, được giảm 15%. Giá mới là bao nhiêu?",["185 000 dong","170 000 dong","30 000 dong","150 000 dong","175 000 dong"],1,["Còn 85% giá: 200 000 × 85% = 170 000 đồng."]),
Q("E1",20,"L","A farm has chickens and rabbits: 20 heads and 56 legs. How many rabbits are there?","Trang trại có gà và thỏ: 20 đầu, 56 chân. Có bao nhiêu con thỏ?",["8","12","6","10","14"],0,["Giả sử toàn gà: 40 chân, thiếu 16 chân.","Mỗi thỏ thêm 2 chân: 16 : 2 = 8 con thỏ."]),
Q("E1",21,"N","What is the remainder when 2¹⁰ is divided by 7?","2¹⁰ chia 7 dư bao nhiêu?",["1","2","3","4","0"],1,["2¹⁰ = 1024 = 7 × 146 + 2.","Dư 2."]),
Q("E1",22,"P","How many terms are there in the sequence 5, 9, 13, …, 201?","Dãy 5, 9, 13, …, 201 có bao nhiêu số hạng?",["49","50","51","40","196"],1,["(201 − 5) : 4 + 1 = 50."]),
Q("E1",23,"L","In a group of 4 teams, each team plays every other team once (win 3, draw 1, loss 0). There was exactly 1 draw. What is the total number of points?","Bảng 4 đội đá vòng tròn một lượt (thắng 3, hoà 1, thua 0). Có đúng 1 trận hoà. Tổng điểm các đội là bao nhiêu?",["16","17","18","12","24"],1,["6 trận: 5 trận thắng thua (15 điểm) và 1 trận hoà (2 điểm).","15 + 2 = 17."]),
Q("E1",24,"C","How many three-digit numbers with different digits can be made from the digits 0, 1, 2, 3?","Từ các chữ số 0, 1, 2, 3 lập được bao nhiêu số có ba chữ số khác nhau?",["24","18","27","12","64"],1,["Hàng trăm khác 0: 3 cách; hàng chục 3 cách; hàng đơn vị 2 cách.","3 × 3 × 2 = 18."]),
NQ("E1",25,"A","What is the value of 1 + 2 + 3 + … + 50?","Tính 1 + 2 + 3 + … + 50.","1275",["(1 + 50) × 50 : 2 = 1275."]),
NQ("E1",26,"N","Three bells ring every 12, 18 and 30 minutes. They ring together at 8:00. After how many minutes will they next ring together?","Ba chuông reo sau mỗi 12, 18 và 30 phút. Lúc 8:00 chúng cùng reo. Sau ít nhất bao nhiêu phút chúng lại cùng reo?","180",["Cần BCNN(12, 18, 30).","12 = 2² × 3, 18 = 2 × 3², 30 = 2 × 3 × 5 → BCNN = 2² × 3² × 5 = 180."]),
NQ("E1",27,"A","What is the sum of all odd numbers from 1 to 99?","Tổng các số lẻ từ 1 đến 99 bằng bao nhiêu?","2500",["Có 50 số lẻ.","(1 + 99) × 50 : 2 = 2500."]),
NQ("E1",28,"P","How many zeros are at the end of 30! = 1 × 2 × 3 × … × 30?","30! = 1 × 2 × … × 30 có bao nhiêu chữ số 0 tận cùng?","7",["Số thừa số 5: 30 : 5 = 6, thêm 1 từ 25.","6 + 1 = 7."]),
NQ("E1",29,"L","A mother is 34 years old and her daughter is 10. In how many years will the mother be twice as old as her daughter?","Mẹ 34 tuổi, con 10 tuổi. Sau bao nhiêu năm nữa tuổi mẹ gấp đôi tuổi con?","14",["Hiệu số tuổi luôn là 24.","Khi mẹ gấp đôi con thì con 24 tuổi: 24 − 10 = 14 năm."]),
NQ("E1",30,"C","A grid is made of 5 vertical lines and 4 horizontal lines. How many rectangles have their sides on these lines?","Lưới gồm 5 đường thẳng đứng và 4 đường nằm ngang. Có bao nhiêu hình chữ nhật có cạnh nằm trên các đường đó?","60",["Chọn 2 đường dọc: 5 × 4 : 2 = 10 cách; 2 đường ngang: 4 × 3 : 2 = 6 cách.","10 × 6 = 60."]),
// ===== ĐỀ LUYỆN 2 (mức khó hơn) =====
Q("E2",1,"N","How many positive divisors does 72 have?","72 có bao nhiêu ước số dương?",["10","11","12","6","8"],2,["72 = 2³ × 3².","Số ước: (3 + 1) × (2 + 1) = 12."]),
Q("E2",2,"F","Calculate: 1/2 + 1/6 + 1/12 + 1/20 + 1/30.","Tính 1/2 + 1/6 + 1/12 + 1/20 + 1/30.",["5/6","1/6","6/7","4/5","1"],0,["1/(k(k + 1)) = 1/k − 1/(k + 1).","Tổng = 1 − 1/6 = 5/6."]),
Q("E2",3,"F","Calculate: 1.25 × 3.2.","Tính 1,25 × 3,2.",["0.4","4","40","4.25","3.45"],1,["1,25 × 3,2 = 1,25 × 8 × 0,4 = 10 × 0,4 = 4."]),
Q("E2",4,"A","Calculate: 2027 × 2028 − 2027 × 2027.","Tính nhanh 2027 × 2028 − 2027 × 2027.",["1","2027","2028","4055","0"],1,["= 2027 × (2028 − 2027) = 2027."]),
Q("E2",5,"G","In triangle ABC, angle A = 55° and angle B = 65°. BC is extended past C to D. What is angle ACD?","Tam giác ABC có góc A = 55°, góc B = 65°. Kéo dài BC về phía C đến D. Góc ACD bằng bao nhiêu?",["60°","110°","120°","125°","180°"],2,["Góc ngoài tại C = 55° + 65° = 120°."]),
Q("E2",6,"P","The word MATH is written again and again: MATHMATHMATH… What is the 2027th letter?","Viết lặp lại từ MATH. Chữ cái thứ 2027 là chữ gì?",["M","A","T","H","cannot tell"],2,["2027 : 4 = 506 dư 3.","Chữ thứ 3 của MATH: T."]),
Q("E2",7,"N","What is the smallest whole number greater than 1 that leaves a remainder of 1 when divided by each of 2, 3, 4, 5 and 6?","Số tự nhiên nhỏ nhất lớn hơn 1 chia cho 2, 3, 4, 5, 6 đều dư 1 là số nào?",["31","61","121","60","59"],1,["Số đó trừ 1 chia hết cho BCNN(2, 3, 4, 5, 6) = 60.","60 + 1 = 61."]),
Q("E2",8,"F","The price of a book goes up by 20%, and then the new price goes down by 20%. Compared with the original price, the final price…","Giá một quyển sách tăng 20%, rồi giá mới giảm 20%. So với giá ban đầu, giá cuối cùng…",["has no change","decreases by 4%","increases by 4%","decreases by 2%","decreases by 20%"],1,["Giá cuối = 100% × 1,2 × 0,8 = 96%.","Giảm 4%."]),
Q("E2",9,"G","A circle is drawn inside a square of side 14 cm, touching all four sides. Using π = 22/7, what is the area of the part of the square outside the circle?","Hình tròn nằm trong hình vuông cạnh 14 cm, tiếp xúc bốn cạnh. Lấy π = 22/7, phần hình vuông ngoài hình tròn có diện tích bao nhiêu?",["42 cm²","154 cm²","196 cm²","56 cm²","28 cm²"],0,["Bán kính 7 cm, diện tích hình tròn 154 cm².","196 − 154 = 42 cm²."]),
Q("E2",10,"C","Two dice are rolled. What is the probability that the sum of the two numbers is 7?","Gieo hai con xúc xắc. Xác suất tổng số chấm bằng 7 là bao nhiêu?",["1/6","7/36","1/12","1/7","5/36"],0,["36 kết quả; tổng 7 có 6 cách (1–6, 2–5, 3–4, 4–3, 5–2, 6–1).","6/36 = 1/6."]),
Q("E2",11,"L","The 1st of January 2028 is a Saturday. 2028 is a leap year. What day of the week is the 1st of January 2029?","Ngày 1/1/2028 là thứ Bảy, năm 2028 là năm nhuận. Ngày 1/1/2029 là thứ mấy?",["Saturday","Sunday","Monday","Tuesday","Friday"],2,["Năm nhuận 366 ngày = 52 tuần + 2 ngày.","Thứ Bảy thêm 2 ngày là thứ Hai."]),
Q("E2",12,"A","Find the sum: 2 + 5 + 8 + … + 59.","Tính tổng 2 + 5 + 8 + … + 59.",["600","610","620","590","305"],1,["Số số hạng: (59 − 2) : 3 + 1 = 20.","Tổng: (2 + 59) × 20 : 2 = 610."]),
Q("E2",13,"N","What is the largest prime factor of 2023?","Ước nguyên tố lớn nhất của 2023 là số nào?",["7","13","17","19","119"],2,["2023 = 7 × 17 × 17.","Lớn nhất: 17."]),
Q("E2",14,"A","Find x if x/3 + x/6 = 12.","Tìm x biết x/3 + x/6 = 12.",["12","24","36","72","18"],1,["x/3 + x/6 = 2x/6 + x/6 = x/2.","x/2 = 12 → x = 24."]),
Q("E2",15,"P","What is the last digit of 7²⁰²⁶?","Chữ số tận cùng của 7²⁰²⁶ là chữ số nào?",["1","3","7","9","0"],3,["Tận cùng của 7, 7², 7³, 7⁴: 7, 9, 3, 1.","2026 : 4 dư 2 → tận cùng 9."]),
Q("E2",16,"G","What is the size of each interior angle of a regular hexagon?","Mỗi góc trong của lục giác đều bằng bao nhiêu?",["60°","108°","120°","135°","720°"],2,["Tổng các góc: (6 − 2) × 180° = 720°.","720° : 6 = 120°."]),
Q("E2",17,"G","How many cubes with edges of 2 cm can be packed into a box 10 cm × 6 cm × 4 cm?","Xếp được bao nhiêu khối lập phương cạnh 2 cm vào hộp 10 cm × 6 cm × 4 cm?",["30","60","240","120","24"],0,["Mỗi chiều: 5, 3, 2 khối.","5 × 3 × 2 = 30."]),
Q("E2",18,"C","How many three-digit numbers with different digits can be made from the digits 0, 2, 4, 6, 8?","Từ các chữ số 0, 2, 4, 6, 8 lập được bao nhiêu số có ba chữ số khác nhau?",["48","60","64","100","125"],0,["Hàng trăm khác 0: 4 cách; hàng chục: 4 cách; hàng đơn vị: 3 cách.","4 × 4 × 3 = 48."]),
Q("E2",19,"F","10 000 000 dong is deposited at 6% per year. After 1 year the interest is added to the deposit and kept for another year at the same rate. What is the total after 2 years?","Gửi 10 000 000 đồng, lãi suất 6%/năm. Hết năm thứ nhất lãi nhập vào gốc và gửi tiếp năm thứ hai. Sau 2 năm có tất cả bao nhiêu tiền?",["11 200 000 dong","11 236 000 dong","1 236 000 dong","10 600 000 dong","11 360 000 dong"],1,["Sau năm 1: 10 600 000.","Sau năm 2: 10 600 000 × 1,06 = 11 236 000 đồng."]),
Q("E2",20,"L","In a line, Lan is the 12th from the front and the 15th from the back. How many people are in the line?","Trong một hàng, Lan đứng thứ 12 từ đầu và thứ 15 từ cuối. Hàng có bao nhiêu người?",["26","27","25","28","3"],0,["Lan được đếm hai lần: 12 + 15 − 1 = 26."]),
Q("E2",21,"N","How many whole numbers from 1 to 100 are divisible by 3 or by 5?","Từ 1 đến 100 có bao nhiêu số chia hết cho 3 hoặc cho 5?",["53","47","46","48","41"],1,["Chia hết cho 3: 33 số; cho 5: 20 số; cho cả hai (cho 15): 6 số.","33 + 20 − 6 = 47."]),
Q("E2",22,"C","What is the sum of all the divisors of 36?","Tổng tất cả các ước của 36 bằng bao nhiêu?",["55","90","91","92","81"],2,["Các ước: 1, 2, 3, 4, 6, 9, 12, 18, 36.","Tổng: 91."]),
Q("E2",23,"L","In a group of 5 teams, each team plays every other team once (win 3, draw 1, loss 0). The total number of points is 27. How many matches were draws?","Bảng 5 đội đá vòng tròn một lượt (thắng 3, hoà 1, thua 0). Tổng điểm các đội là 27. Có bao nhiêu trận hoà?",["2","3","4","7","5"],1,["Số trận: 5 × 4 : 2 = 10; không hoà thì 30 điểm.","30 − 27 = 3 trận hoà."]),
Q("E2",24,"L","There are 38 stones. Two players take turns removing 1 to 4 stones. The player who takes the last stone wins. How many stones should the first player take on the first turn to be sure to win?","Có 38 viên sỏi, hai người lần lượt bốc 1 đến 4 viên, ai bốc viên cuối thì thắng. Người đi trước phải bốc mấy viên ở lượt đầu để chắc thắng?",["1","2","3","4","cannot be sure"],2,["Luôn để lại bội của 5: 38 = 35 + 3.","Bốc 3 viên; sau đó bạn bốc a thì mình bốc 5 − a."]),
NQ("E2",25,"N","How many digits are used to write all the whole numbers from 1 to 150?","Viết các số từ 1 đến 150 cần bao nhiêu chữ số?","342",["1–9: 9 chữ số; 10–99: 90 × 2 = 180; 100–150: 51 × 3 = 153.","9 + 180 + 153 = 342."]),
NQ("E2",26,"C","What is the sum of all the divisors of 60?","Tổng tất cả các ước của 60 bằng bao nhiêu?","168",["Các ước: 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60.","Tổng: 168."]),
NQ("E2",27,"P","How many zeros are at the end of 100! = 1 × 2 × … × 100?","100! có bao nhiêu chữ số 0 tận cùng?","24",["Thừa số 5: 100 : 5 = 20, thêm 100 : 25 = 4 (từ 25, 50, 75, 100).","20 + 4 = 24."]),
NQ("E2",28,"G","ABCD is a rectangle with AB = 16 cm and BC = 10 cm. M is the midpoint of AB and N is the midpoint of BC. What is the area of triangle DMN, in cm²?","Hình chữ nhật ABCD có AB = 16 cm, BC = 10 cm. M là trung điểm AB, N là trung điểm BC. Diện tích tam giác DMN là bao nhiêu cm²?","60",["Hình chữ nhật 160 cm².","AMD = 8 × 10 : 2 = 40; MBN = 8 × 5 : 2 = 20; NCD = 5 × 16 : 2 = 40.","160 − 40 − 20 − 40 = 60 cm²."]),
NQ("E2",29,"P","Matchsticks are used to make a row of squares. 1 square needs 4 sticks, 2 squares need 7 sticks, 3 squares need 10 sticks. How many sticks are needed for 50 squares?","Xếp que diêm thành hàng ô vuông: 1 ô cần 4 que, 2 ô cần 7 que, 3 ô cần 10 que. 50 ô cần bao nhiêu que?","151",["Mỗi ô thêm 3 que: n ô cần 3n + 1 que.","3 × 50 + 1 = 151."]),
NQ("E2",30,"N","How many whole numbers from 1 to 1000 are divisible by none of 2, 3 and 5?","Từ 1 đến 1000 có bao nhiêu số không chia hết cho số nào trong 2, 3, 5?","266",["Chia hết cho 2, 3, 5: 500, 333, 200. Cho 6, 10, 15: 166, 100, 66. Cho 30: 33.","Chia hết cho ít nhất một số: 500 + 333 + 200 − 166 − 100 − 66 + 33 = 734.","1000 − 734 = 266."])
];

const SETS=[
 {id:"M6",name:"ĐỀ THEO MẪU BTC",sub:"Cùng dạng từng câu của đề mẫu khối 6",min:90,kind:"itmc",info:"Mỗi câu cùng dạng, cùng chủ đề với câu tương ứng trong đề mẫu khối 6 ban tổ chức ITMC Việt Nam công bố (đề Thai Talent Training 2019), số liệu soạn lại. 24 câu trắc nghiệm A–E, 5 câu điền đáp án, 1 câu bonus. 90 phút, chấm điểm như đề thật."},
 {id:"E1",name:"ĐỀ LUYỆN 1",sub:"Đề 30 câu theo khung ITMC lớp 6",min:90,kind:"itmc",info:"Đề soạn theo khung và dạng bài của đề mẫu: chia hết, phân số, phần trăm, biểu thức, quy luật, hình học, xác suất, logic. Chấm điểm như đề thật."},
 {id:"E2",name:"ĐỀ LUYỆN 2",sub:"Đề 30 câu, mức khó hơn",min:90,kind:"itmc",info:"Nhiều câu tư duy hơn: tổng phân số rút gọn, lãi nhập gốc, chữ số tận cùng, đếm chữ số, nguyên lý bù trừ. Chấm điểm như đề thật."}];

window.ITMC_LV={grade:6,IQ,TOPICS,VOCAB,SETS,KW,
 HARD:g("rem","digits","fadd","int","sum","last","tri","circle","group","league","game"),
 setsTitle:"Đề thi thử ITMC lớp 6",
 foot:"Bài học và câu hỏi theo thể lệ ITMC 2027 (itmc.vn) và đề mẫu khối 6 do ban tổ chức tại Việt Nam công bố (GMaths, đề Thai Talent Training), kiến thức lớp 6 sách Kết nối tri thức. 90 câu trong 3 đề (có lời giải) và bộ sinh câu hỏi 32 dạng."};
})();
