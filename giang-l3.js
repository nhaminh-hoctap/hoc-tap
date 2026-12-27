/* 📖 Bài giảng Toán lớp 3 (22/12/2026, anh đồng ý làm tiếp cho Mun, Su). Cần giang.js nạp trước.
   Cách viết giống giang-l2.js: y = cùng nhìn, v = làm từng bước, u = con thử, l = dễ sai, n = nhớ một câu, m = mẹo làm nhanh (khoá tới khi qua Mức 2).
   Bài "Luyện tập chung" không có ở đây: lectureFor trong lop3.html tự ghép câu nhớ (.on). Bài "Ôn tập" dùng OT: ghép câu nhớ của các bài liên quan. */
window.LOP3_GIANG={};
(function(G){
const {que,tia,doan,cham,nhom,gio,thanh,dat,bang,luoi,chuoi,tho,svg,txt,hinh,vd,thu,nho,loi}=window.GI,P=s=>`<p>${s}</p>`,K="#1c2147",XANH="#2f6fe4";
/* dính số với dấu phép tính, đơn vị đo và nhóm nghìn để điện thoại không ngắt dòng giữa chừng (không đụng bên trong thẻ) */
const dinh=h=>h.replace(/(<[^>]*>)|([^<]+)/g,(m,t,c)=>t||c.replace(/(\d) (?=\d{3}(?!\d))/g,"$1\u00a0").replace(/([\d?)]) ([×:+−]) (?=[\d?(])/g,"$1\u00a0$2\u00a0").replace(/(\d) (?=(?:mm|cm²?|dm|m|km|g|kg|l|ml)(?![\p{L}\d]))/gu,"$1\u00a0"));
function B(n,o){for(const k of "yvun")if(o[k])o[k]=dinh(o[k]);if(o.l)o.l=dinh(o.l);if(o.m)o.m[1]=dinh(o.m[1]);const a=[["👀 Cùng nhìn",o.y]];if(o.v)a.push(["✍️ Làm từng bước",o.v]);if(o.u)a.push(["🙋 Con thử nhé",o.u]);
 a.push(["💡 Nhớ nhé",nho(o.n)+(o.l?loi("<b>Dễ sai:</b> "+o.l):"")]);a.on=nho(o.n)+(o.u||"");if(o.m)a.meo=o.m;G["t"+n]=a}
/* Ôn tập: OT(số bài, lời dặn, [[số bài cũ, tên ngắn], …]) */
function OT(n,loiDan,L){const a=[["🔁 Bài này ôn lại",P(loiDan)]].concat(L.map(x=>["💡 "+x[1],G["t"+x[0]].on]));a.on=nho("Đọc kĩ đề, làm câu dễ trước, câu khó sau, xong thì thử lại.");G["t"+n]=a}
/* Chia dọc như trong vở: chia(số bị chia, số chia) – các dòng dưới là số còn lại sau mỗi lượt đã hạ thêm chữ số */
const chia=(a,b,chu)=>{const D=String(a).split("").map(Number),w=24,x0=16,R=[];let r=0,q="",i=0,bd=0;while(i<D.length){r=r*10+D[i];if(r<b&&!q&&i<D.length-1){i++;continue}if(q||bd)R.push([String(r),i]);bd=1;q+=Math.floor(r/b);r%=b;i++}R.push([String(r),D.length-1]);
 const lx=x0+D.length*w+4,cot=k=>x0+k*w+w/2;let s=D.map((d,k)=>txt(cot(k),32,d,{s:26})).join("")+`<path d="M${lx} 8V${46+R.length*32}M${lx} 42h${Math.max(2,q.length)*20+22}" stroke="${K}" stroke-width="2.5"/>`+txt(lx+14,32,b,{s:26,a:"start"})+txt(lx+14,70,q,{s:26,a:"start",c:"#2b8a3e"});
 R.forEach((l,j)=>l[0].split("").forEach((d,k)=>{s+=txt(cot(l[1]-l[0].length+1+k),66+j*32,d,{s:24,c:j===R.length-1?"#e8590c":K})}));return hinh(svg(lx+Math.max(2,q.length)*20+30,54+R.length*32,s),chu)};
/* hình chữ nhật có số đo: khung(rộng vẽ, cao vẽ, "dài", "rộng") */
const khung=(w,h,a,b,chu)=>hinh(svg(w+80,h+40,`<rect x="14" y="8" width="${w}" height="${h}" fill="#a5d8ff" fill-opacity=".5" stroke="${K}" stroke-width="3"/>`+txt(14+w/2,h+32,a,{s:17})+txt(w+22,h/2+14,b,{s:17,a:"start"})),chu);
/* góc: goc([[độ,"chữ"],…]) ; 90° có ô vuông nhỏ */
const goc=(L,chu)=>hinh(svg(L.length*105,112,L.map((g,i)=>{const x=22+i*105,a=g[0]*Math.PI/180,X=(g[0]>90?x+26:x);return `<path d="M${X} 80h${g[0]>90?52:66}M${X} 80L${(X+60*Math.cos(a)).toFixed(1)} ${(80-60*Math.sin(a)).toFixed(1)}" stroke="${XANH}" stroke-width="5" stroke-linecap="round" fill="none"/>`+(g[0]===90?`<path d="M${X} 66h14v14" stroke="#e8590c" stroke-width="3" fill="none"/>`:"")+txt(x+34,104,g[1],{s:15})}).join("")),chu);
/* làm tròn: truc(đầu, cuối, số đang xét, chữ) – chỉ ghi đầu, giữa, cuối và số đang xét */
const so=n=>String(n).replace(/(\d)(?=\d{3}$)/,"$1 "),truc=(a,b,x,chu)=>{const X=v=>34+(v-a)/(b-a)*252;return hinh(svg(320,92,`<path d="M12 48H308" stroke="${K}" stroke-width="3"/>`+Array.from({length:11},(_,i)=>`<path d="M${34+i*25.2} ${i%5?43:39}v${i%5?10:18}" stroke="${K}" stroke-width="2"/>`).join("")+[a,(a+b)/2,b].map(v=>txt(X(v),80,so(v),{s:16})).join("")+`<circle cx="${X(x)}" cy="48" r="7" fill="#e03131"/>`+txt(X(x),28,so(x),{s:17,c:"#e03131"})),chu)};
/* bảng nhân gọn: hai hàng năm ô */
const bn=n=>{const R=[];for(const a of [1,6]){const h=[],k=[];for(let i=a;i<a+5;i++){h.push(n+" × "+i);k.push((i===5||i===10?"*":"")+n*i)}R.push(h,k)}return `<div class="gi-hinh"><table class="gi-bang">${R.map((r,i)=>"<tr>"+r.map(c=>i%2?`<td${c[0]==="*"?' class="o"':""}>${c.replace("*","")}</td>`:`<th>${c}</th>`).join("")+"</tr>").join("")}</table></div>`};

/* ===== Chủ đề 1 ===== */
B(1,{y:P("10 ô nhỏ ghép thành 1 thanh. 10 thanh ghép thành 1 tấm.")+que([[2,3,4,"234"]],"2 trăm, 3 chục, 4 đơn vị: hai trăm ba mươi tư")+P("<b>Làm tròn đến hàng chục</b> là tìm số tròn chục ở gần nhất.")+tia(430,440,1,[],[430,437,440],"437 gần 440 hơn"),
 v:vd("So sánh 536 và 528",["Hàng trăm: 5 và 5, bằng nhau. Xem tiếp.","Hàng chục: 3 và 2. 3 lớn hơn.","Vậy <b>536 &gt; 528</b>. Không cần xem hàng đơn vị nữa."])+vd("Làm tròn 432 đến hàng chục",["432 nằm giữa 430 và 440.","Nhìn chữ số đơn vị: 2, chưa đến nửa đường (5).","Quay về <b>430</b>. Còn làm tròn đến hàng trăm thì nhìn chữ số hàng chục: 3, dưới 5, nên về <b>400</b>."]),
 u:thu("Làm tròn 365 đến hàng chục được số nào?",["370","360","300"],"Chữ số đơn vị là 5 thì tiến lên 370."),
 l:"so hàng đơn vị trước. Phải so từ hàng trăm.",n:"So từ trái sang phải. Làm tròn: nhìn chữ số ngay bên phải hàng cần làm tròn, dưới 5 thì giữ, từ 5 thì tiến."});
B(2,{y:P("Cộng trừ như xếp đồ vào ngăn: <b>đơn vị với đơn vị, chục với chục, trăm với trăm</b>. Đủ 10 thì đổi thành 1 ở ngăn bên trái.")+que([[0,0,13,"13 ô lẻ"],"→",[0,1,3,"1 thanh, 3 ô"]]),
 v:vd("Đặt tính rồi tính 358 + 127",["Đơn vị: 8 + 7 = 15. Viết 5, nhớ 1.","Chục: 5 + 2 = 7, thêm 1 là 8.","Trăm: 3 + 1 = 4. Được <b>485</b>."],dat("+",[358,127],485,"1 "))+vd("Đặt tính rồi tính 642 − 318",["Đơn vị: 2 không trừ được 8. Mượn 1 chục thành 12. 12 − 8 = 4, nhớ 1.","Chục: 1 thêm 1 là 2. 4 − 2 = 2.","Trăm: 6 − 3 = 3. Được <b>324</b>."],dat("−",[642,318],324)),
 u:thu("246 + 138 bằng bao nhiêu?",["384","374","3714"],"6 + 8 = 14, viết 4 nhớ 1. 4 + 3 thêm 1 là 8."),
 l:"quên cộng số đã nhớ. Con ghi số nhớ nhỏ ở trên cho chắc.",n:"Tính từ phải sang trái. Có nhớ thì cộng ngay vào hàng bên cạnh.",
 m:["Cộng với số gần tròn trăm","358 + 199: coi 199 là 200 cho dễ. 358 + 200 = 558, bớt 1 còn <b>557</b>."]});
B(3,{y:P("Có một hộp kẹo bị che mất. Con dùng số còn lại để đoán ra.")+doan([["Kẹo",[[35,"?","v"],[25,"25","x"]]]],{chu:"Cả thanh là 60. Muốn biết phần che, lấy 60 bớt 25"})+P("Số hạng, số trừ là <b>một phần</b>: lấy cả thanh <b>trừ</b> phần kia. Số bị trừ là <b>cả thanh</b>: <b>cộng</b> hai phần."),
 v:vd("? + 25 = 60",["Tìm số hạng, tức là tìm một phần. Lấy cả thanh trừ phần kia.","60 − 25 = <b>35</b>","Thử lại: 35 + 25 = 60. Đúng."])+vd("? − 14 = 30",["Có một số, bớt 14 còn 30. Số đó là số bị trừ, là cả thanh.","Gộp lại: 30 + 14 = <b>44</b>","Thử lại: 44 − 14 = 30. Đúng."])+vd("50 − ? = 18",["Tìm số trừ. Cả thanh là 50, còn 18. Bớt đi mấy?","50 − 18 = <b>32</b>"]),
 u:thu("? − 20 = 45. Số cần tìm là số nào?",["65","25","45"],"Gộp lại: 45 + 20 = 65."),
 l:"thấy dấu trừ là làm phép trừ ngay. Hãy hỏi: mình đang tìm một phần hay cả thanh?",n:"Tìm số hạng, số trừ (một phần) thì trừ. Tìm số bị trừ (cả thanh) thì cộng."});
B(4,{y:P("Mỗi con vịt có 2 chân. Mỗi bàn tay có 5 ngón. Đếm nhiều lần cho nhanh thì dùng <b>phép nhân</b>.")+nhom([5,5,5,5],"🍬","5 × 4 = 20: 4 nhóm, mỗi nhóm 5 cái")+P("Chia là làm ngược lại: 20 cái chia mỗi bạn 5 cái thì được 4 bạn. <b>20 : 5 = 4</b>"),
 v:vd("Tính 35 : 5",["Hỏi ngược: 5 nhân mấy bằng 35?","Đếm thêm 5: 5, 10, 15, 20, 25, 30, 35. Đếm 7 lần.","Vậy 35 : 5 = <b>7</b>"]),
 u:thu("18 : 2 bằng mấy?",["9","8","16"],"Vì 2 × 9 = 18."),
 l:"đếm nhầm số lần. Con giơ một ngón tay mỗi lần đếm.",n:"Muốn chia, hỏi ngược: nhân mấy thì bằng số này?"});
B(5,{y:P("Mỗi xe ba bánh có 3 bánh. Thêm một xe là thêm 3 bánh.")+nhom([3,3,3,3],"🛞","3 × 4 = 12")+bn(3),
 v:vd("Quên mất 3 × 7 thì làm sao?",["Nhớ câu dễ: 3 × 5 = 15.","Thiếu 2 lần 3 nữa: 15, 18, 21.","3 × 7 = <b>21</b>"])+vd("Tính 24 : 3",["Hỏi ngược: 3 nhân mấy bằng 24?","3 × 8 = 24.","24 : 3 = <b>8</b>"]),
 u:thu("3 × 6 bằng bao nhiêu?",["18","15","21"],"3 × 5 = 15, thêm 3 là 18."),
 l:"thêm thiếu một lần 3.",n:"Quên câu nào, đi từ câu 3 × 5 = 15 rồi thêm 3."});
B(6,{y:P("Mỗi con chó có 4 chân. Thêm một con là thêm 4 chân.")+nhom([1,1,1],"🐕","3 con: 4 × 3 = 12 chân")+bn(4),
 v:vd("Quên mất 4 × 6",["Nhớ câu dễ: 4 × 5 = 20.","Thêm 1 lần 4: 20 + 4 = <b>24</b>"])+vd("32 chân thì có mấy con chó?",["Mỗi con 4 chân. Tính 32 : 4.","4 nhân mấy bằng 32? 4 × 8 = 32.","Có <b>8 con</b>."]),
 u:thu("4 × 7 bằng bao nhiêu?",["28","24","32"],"4 × 5 = 20, thêm 4, thêm 4 nữa là 28."),
 l:"nhầm 4 × 6 với 4 + 6.",n:"Mỗi lần thêm 4. Quên thì đi từ 4 × 5 = 20.",
 m:["Nhân 4 là gấp đôi hai lần","4 × 7: gấp đôi 7 là 14, gấp đôi 14 là <b>28</b>."]});
B(7,{y:P("Đường đi của bạn kiến gồm nhiều đoạn nối nhau, gọi là <b>đường gấp khúc</b>.")+hinh(svg(300,112,`<path d="M20 90L100 24L190 90L280 34" fill="none" stroke="${XANH}" stroke-width="5" stroke-linejoin="round"/>`+txt(44,48,"3 cm")+txt(160,48,"4 cm")+txt(248,80,"3 cm")),"Kiến đi hết: 3 + 4 + 3 = 10 cm")+bang([["1 m","1 dm","1 km"],["10 dm = 100 cm","10 cm","1000 m"]]),
 v:vd("Đường gấp khúc có ba đoạn 12 cm, 15 cm, 1 dm. Dài bao nhiêu?",["Khác đơn vị rồi! Đổi 1 dm = 10 cm.","Cộng lại: 12 + 15 + 10 = 37.","Dài <b>37 cm</b>."]),
 u:thu("3 m bằng bao nhiêu xăng-ti-mét?",["300 cm","30 cm","3 cm"],"1 m = 100 cm nên 3 m = 300 cm."),
 l:"cộng 12 + 15 + 1 vì quên đổi đơn vị.",n:"Cùng đơn vị rồi mới cộng. Kết quả phải ghi đơn vị."});

/* ===== Chủ đề 2 ===== */
B(9,{y:P("Mỗi hộp có 6 quả trứng. Thêm một hộp là thêm 6 quả.")+nhom([6,6,6],"🥚","6 × 3 = 18")+bn(6)+P("Ô vàng là câu dễ nhớ nhất. Con thuộc hai câu đó trước."),
 v:vd("Quên mất 6 × 7",["Nhớ câu dễ: 6 × 5 = 30.","Thiếu 2 lần 6: 30, 36, 42.","6 × 7 = <b>42</b>"])+vd("Tính 48 : 6",["6 nhân mấy bằng 48?","6 × 8 = 48.","48 : 6 = <b>8</b>"]),
 u:thu("6 × 6 bằng bao nhiêu?",["36","30","42"],"6 × 5 = 30, thêm 6 là 36."),
 l:"nhầm 6 × 7 = 42 với 6 × 8 = 48.",n:"Quên thì đi từ 6 × 5 = 30, mỗi lần thêm 6.",
 m:["Nhân 6 với số chẵn","6 × 8: viết 8 ở cuối, lấy một nửa của 8 là 4 ở đầu: <b>48</b>. Thử 6 × 4: 2 và 4 là 24. Chỉ dùng cho 2, 4, 6, 8."]});
B(10,{y:P("Một tuần có 7 ngày. Thêm một tuần là thêm 7 ngày.")+bang([["1 tuần","2 tuần","3 tuần","4 tuần"],["7 ngày","14 ngày","21 ngày","28 ngày"]])+bn(7),
 v:vd("Quên mất 7 × 8",["Nhớ câu dễ: 7 × 5 = 35.","Thiếu 3 lần 7: 42, 49, 56.","7 × 8 = <b>56</b>"])+vd("42 ngày là mấy tuần?",["Tính 42 : 7.","7 × 6 = 42.","Là <b>6 tuần</b>."]),
 u:thu("7 × 7 bằng bao nhiêu?",["49","42","56"],"7 × 6 = 42, thêm 7 là 49."),
 l:"nhầm 7 × 8 với 7 × 9.",n:"Quên thì đi từ 7 × 5 = 35, mỗi lần thêm 7.",
 m:["Nhớ 7 × 8","Đọc liền bốn số 5, 6, 7, 8: <b>56 = 7 × 8</b>."]});
B(11,{y:P("Bạch tuộc có 8 cái tay. Thêm một con là thêm 8 tay.")+nhom([1,1,1],"🐙","3 con: 8 × 3 = 24 tay")+bn(8),
 v:vd("Quên mất 8 × 6",["Nhớ câu dễ: 8 × 5 = 40.","Thêm 1 lần 8: <b>48</b>"])+vd("Tính 72 : 8",["8 nhân mấy bằng 72?","8 × 9 = 72.","72 : 8 = <b>9</b>"]),
 u:thu("8 × 7 bằng bao nhiêu?",["56","48","64"],"8 × 5 = 40, thêm 8, thêm 8 nữa là 56."),
 l:"nhầm 8 × 7 = 56 với 8 × 8 = 64.",n:"Quên thì đi từ 8 × 5 = 40, mỗi lần thêm 8.",
 m:["Nhân 8 là gấp đôi ba lần","8 × 6: gấp đôi 6 là 12, gấp đôi là 24, gấp đôi nữa là <b>48</b>."]});
B(12,{y:P("9 gần bằng 10. Mua 4 hộp, mỗi hộp 9 cái bánh, gần bằng 4 hộp 10 cái.")+bn(9),
 v:vd("Quên mất 9 × 6",["Nhớ câu dễ: 9 × 5 = 45.","Thêm 1 lần 9: 45 + 9 = <b>54</b>"])+vd("Tính 63 : 9",["9 nhân mấy bằng 63?","9 × 7 = 63.","63 : 9 = <b>7</b>"]),
 u:thu("9 × 8 bằng bao nhiêu?",["72","81","63"],"9 × 10 = 90, bớt 2 lần 9 là 72."),
 l:"nhầm 9 × 7 = 63 với 9 × 6 = 54.",n:"Quên thì đi từ 9 × 5 = 45. Cộng hai chữ số của kết quả luôn được 9.",
 m:["Nhân 9 bằng mười ngón tay","Xoè 10 ngón. Tính 9 × 4 thì gập ngón thứ 4. Bên trái còn 3 ngón, bên phải còn 6 ngón: <b>36</b>."]});
B(13,{y:P("Xếp ghế thành hàng. Biết hai số là tìm ra số thứ ba.")+cham(3,6,"3 hàng, mỗi hàng 6 ghế, tất cả 18 ghế")+bang([["Biết","Tìm","Làm"],["18 ghế, 3 hàng","mỗi hàng mấy ghế","18 : 3 = 6"],["3 hàng, mỗi hàng 6 ghế","tất cả mấy ghế","6 × 3 = 18"]])+P("Tìm <b>tất cả</b> (số bị chia) thì nhân. Tìm <b>một phần</b> (thừa số, số chia) thì chia."),
 v:vd("? × 6 = 42",["Tìm thừa số. Tất cả là 42, tìm một phần nên chia.","42 : 6 = <b>7</b>","Thử lại: 7 × 6 = 42. Đúng."])+vd("? : 4 = 8",["Có một số chia làm 4 phần, mỗi phần 8. Số đó là số bị chia, là tất cả.","Nhân lại: 8 × 4 = <b>32</b>"])+vd("35 : ? = 5",["Tìm số chia. Tất cả là 35, mỗi phần 5. Có mấy phần?","35 : 5 = <b>7</b>"]),
 u:thu("? : 3 = 9. Số cần tìm là số nào?",["27","3","12"],"Tìm tất cả nên nhân: 9 × 3 = 27."),
 l:"thấy dấu chia là làm phép chia ngay. Số bị chia là “tất cả” nên phải nhân.",n:"Tìm số bị chia (tất cả) thì nhân. Tìm thừa số, số chia thì chia. Xong thử lại."});
B(14,{y:P("Cắt bánh thành 4 miếng <b>bằng nhau</b>, lấy 1 miếng. Đó là <b>một phần tư</b>, viết 1/4.")+thanh([[4,1,"1/4"],[2,1,"1/2","c"],[3,1,"1/3","l"]],"Cắt càng nhiều miếng thì mỗi miếng càng nhỏ"),
 v:vd("1/5 của 20 quả cam là mấy quả?",["Chia 20 quả thành 5 phần bằng nhau: 20 : 5 = 4.","Lấy 1 phần: <b>4 quả</b>."],nhom([4,4,4,4,4],"🍊")),
 u:thu("1/3 của 12 cái kẹo là mấy cái?",["4 cái","9 cái","3 cái"],"12 : 3 = 4."),
 l:"thấy hình có 4 phần là nói 1/4. Phải xem 4 phần có bằng nhau không.",n:"Muốn tìm một phần mấy của một số, lấy số đó chia cho số phần."});

/* ===== Chủ đề 3 ===== */
const dt=(L,chu)=>hinh(svg(300,64,`<path d="M20 30H280" stroke="${XANH}" stroke-width="5" stroke-linecap="round"/>`+L.map(p=>`<circle cx="${p[0]}" cy="30" r="6" fill="#e03131"/>`+txt(p[0],16,p[1],{s:17})+(p[2]?txt(p[3],54,p[2],{s:15,c:"#e8590c"}):"")).join("")),chu);
B(16,{y:P("Hai bạn cầm hai đầu dây A và B. Bạn M đứng trên dây, giữa hai bạn: M là <b>điểm ở giữa</b>.")+dt([[20,"A"],[100,"M"],[280,"B"]],"M ở giữa A và B")+P("Nếu M cách đều hai bạn thì M là <b>trung điểm</b>.")+dt([[20,"A","5 cm",85],[150,"M","5 cm",215],[280,"B"]],"M là trung điểm của AB"),
 v:vd("AB dài 10 cm, M là trung điểm. AM dài bao nhiêu?",["Trung điểm chia dây thành 2 phần bằng nhau.","10 : 2 = 5.","AM dài <b>5 cm</b>."]),
 u:thu("AB dài 16 cm, M là trung điểm. MB dài bao nhiêu?",["8 cm","16 cm","4 cm"],"16 : 2 = 8."),
 l:"thấy điểm ở giữa là gọi trung điểm. Hai phần phải dài bằng nhau.",n:"Trung điểm: nằm giữa và cách đều hai đầu."});
B(17,{y:P("Vòng quay ở công viên: cái trục ở chính giữa là <b>tâm</b>, thanh nối từ tâm ra vành là <b>bán kính</b>.")+hinh(svg(240,190,`<circle cx="120" cy="92" r="80" fill="#e7f5ff" stroke="${K}" stroke-width="3"/><path d="M40 92H200" stroke="${XANH}" stroke-width="4"/><path d="M120 92L164 25" stroke="#e8590c" stroke-width="4"/><circle cx="120" cy="92" r="5" fill="#e03131"/>`+txt(112,112,"O",{s:17})+txt(28,98,"A")+txt(212,98,"B")+txt(172,20,"C")),"OA, OB, OC là bán kính. AB đi qua tâm là đường kính"),
 v:vd("Bán kính 4 cm. Đường kính dài bao nhiêu?",["Đường kính AB gồm hai bán kính OA và OB nối nhau.","4 × 2 = <b>8 cm</b>"])+vd("Đường kính 12 cm. Bán kính dài bao nhiêu?",["Bán kính bằng một nửa đường kính.","12 : 2 = <b>6 cm</b>"]),
 u:thu("Bán kính 7 cm thì đường kính dài bao nhiêu?",["14 cm","7 cm","9 cm"],"7 × 2 = 14."),
 l:"nhầm bán kính với đường kính. Bán nghĩa là một nửa.",n:"Đường kính bằng hai lần bán kính."});
B(18,{y:P("Góc giống cái kéo mở ra: có một <b>đỉnh</b> và hai <b>cạnh</b>.")+goc([[90,"góc vuông"],[45,"không vuông"],[125,"không vuông"]])+P("Góc bìa quyển vở là góc vuông. Con có thể lấy nó để thử."),
 v:vd("Kiểm tra một góc có vuông không",["Lấy ê ke (hoặc góc quyển vở).","Đặt góc vuông của ê ke trùng vào đỉnh, một cạnh sát nhau.","Cạnh kia cũng trùng khít: <b>góc vuông</b>. Bị hở hoặc bị che: không vuông."]),
 u:thu("Kim đồng hồ lúc 3 giờ đúng tạo thành góc gì?",["góc vuông","góc không vuông"],"Lúc 3 giờ, hai kim giống góc quyển vở.",gio([[3,0]])),
 l:"nghĩ cạnh vẽ dài thì góc to hơn. Góc chỉ tính độ mở.",n:"Áp ê ke vào, trùng khít là góc vuông."});
B(19,{y:P("Nhìn số cạnh và góc là gọi được tên hình.")+hinh(svg(330,100,`<path d="M10 78L45 14L80 78Z" fill="#ffc9c9" stroke="${K}" stroke-width="3"/><path d="M100 72L112 20L160 12L170 78Z" fill="#ffec99" stroke="${K}" stroke-width="3"/><rect x="190" y="30" width="72" height="44" fill="#a5d8ff" stroke="${K}" stroke-width="3"/><rect x="278" y="28" width="46" height="46" fill="#b2f2bb" stroke="${K}" stroke-width="3"/>`+txt(45,96,"tam giác",{s:13})+txt(135,96,"tứ giác",{s:13})+txt(226,96,"chữ nhật",{s:13})+txt(301,96,"vuông",{s:13})))+bang([["Hình","Góc vuông","Cạnh"],["chữ nhật","4","2 cạnh dài bằng nhau (chiều dài), 2 cạnh ngắn bằng nhau (chiều rộng)"],["vuông","4","4 cạnh bằng nhau"]]),
 v:vd("Hình có 4 góc vuông và 4 cạnh đều 5 cm. Hình gì?",["4 cạnh: là hình tứ giác.","4 góc vuông: là chữ nhật hoặc vuông.","4 cạnh bằng nhau: là <b>hình vuông</b>."]),
 u:thu("Hình tam giác có mấy đỉnh?",["3","4","6"],"3 cạnh thì có 3 đỉnh, 3 góc."),
 l:"thấy 4 góc vuông là nói hình vuông. Phải xem cả 4 cạnh.",n:"4 góc vuông là chữ nhật. Thêm 4 cạnh bằng nhau là hình vuông."});
B(20,{y:P("Hôm nay con làm hoạ sĩ, dùng ê ke và com-pa.")+chuoi([["📐","Ê ke vẽ góc vuông"],["⭕","Com-pa vẽ đường tròn"],["📏","Thước kẻ cạnh thẳng"]],{so:0}),
 v:vd("Vẽ đường tròn bán kính 3 cm",["Mở com-pa: đầu nhọn ở vạch 0, đầu bút ở vạch 3.","Cắm đầu nhọn vào điểm O. Đó là tâm.","Giữ chặt đầu nhọn, quay một vòng."])+vd("Vẽ hình chữ nhật dài 5 ô, rộng 3 ô trên vở",["Kẻ cạnh dài 5 ô.","Từ hai đầu, kẻ xuống 3 ô theo dòng kẻ.","Nối hai điểm cuối lại."],luoi(["xxxxx","xxxxx","xxxxx"],{o:26})),
 u:thu("Muốn vẽ đường tròn, con dùng gì?",["com-pa","ê ke","thước kẻ"],"Com-pa quay một vòng là được đường tròn."),
 l:"đang quay thì com-pa bị mở rộng ra hoặc đầu nhọn bị trượt.",n:"Ê ke vẽ góc vuông. Com-pa mở bằng bán kính."});
const khoi=(w,h,d,c)=>`<path d="M0 ${d}h${w}v${h}h-${w}zM0 ${d}l${d} -${d}h${w}l-${d} ${d}M${w} ${d}l${d} -${d}v${h}l-${d} ${d}" fill="${c}" fill-opacity=".55" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
B(21,{y:P("Con xúc xắc là <b>khối lập phương</b>. Hộp sữa là <b>khối hộp chữ nhật</b>.")+hinh(svg(320,136,`<g transform="translate(20 6)">${khoi(68,68,26,"#74c0fc")}</g><g transform="translate(160 18)">${khoi(108,56,26,"#ffc078")}</g>`+txt(66,126,"lập phương",{s:15})+txt(226,126,"hộp chữ nhật",{s:15})))+bang([["","Mặt","Đỉnh","Cạnh"],["lập phương","6 hình vuông","8","12"],["hộp chữ nhật","6 hình chữ nhật","8","12"]],{cot:1}),
 v:vd("Đếm cạnh cho khỏi sót",["Mặt trên có 4 cạnh.","Mặt dưới có 4 cạnh.","4 cạnh đứng nối trên với dưới.","4 + 4 + 4 = <b>12 cạnh</b>"]),
 u:thu("Khối lập phương có mấy mặt?",["6","8","4"],"Trên, dưới, trước, sau, trái, phải là 6 mặt."),
 l:"chỉ đếm những mặt nhìn thấy. Còn mặt ở phía sau và phía dưới.",n:"6 mặt, 8 đỉnh, 12 cạnh. Mặt vuông hết là lập phương."});

/* ===== Chủ đề 4 ===== */
B(23,{y:P("Có 3 túi, mỗi túi 26 viên bi. 26 là 2 chục và 6 viên lẻ. Nhân phần lẻ trước, rồi nhân phần chục.")+que([[0,2,6,"26"],[0,2,6,"26"],[0,2,6,"26"]]),
 v:vd("Đặt tính rồi tính 26 × 3",["Đơn vị: 3 × 6 = 18. Viết 8, nhớ 1 chục.","Chục: 3 × 2 = 6, thêm 1 là 7. Viết 7.","Được <b>78</b>."],dat("×",[26,3],78,"1 ")),
 u:thu("14 × 6 bằng bao nhiêu?",["84","64","624"],"6 × 4 = 24, viết 4 nhớ 2. 6 × 1 = 6, thêm 2 là 8."),
 l:"cộng số nhớ trước rồi mới nhân. Phải nhân xong mới thêm số nhớ.",n:"Nhân từ phải sang trái. Nhân xong mới cộng số nhớ.",
 m:["Tách ra để nhẩm","26 × 3: lấy 20 × 3 = 60, 6 × 3 = 18, cộng lại <b>78</b>."]});
B(24,{y:P("Em có 6 nhãn vở. Chị có <b>gấp 4 lần</b>. Vẽ phần của em một ô thì chị có 4 ô như thế.")+doan([["Em",[[1,"6"]]],["Chị",[[1,"6","c"],[1,"6","c"],[1,"6","c"],[1,"6","c"]]]]),
 v:vd("Chị có mấy nhãn vở?",["Chị có 4 ô, mỗi ô 6 nhãn.","6 × 4 = <b>24 nhãn vở</b>"])+vd("Gấp 6 lên 4 lần khác gì thêm 4 vào 6?",["Gấp 4 lần: 6 × 4 = 24.","Thêm 4: 6 + 4 = 10.","Có chữ <b>lần</b> thì nhân."]),
 u:thu("Gấp 7 lên 3 lần được bao nhiêu?",["21","10","37"],"7 × 3 = 21."),
 l:"thấy “gấp 3 lần” mà lại cộng 3.",n:"Gấp lên mấy lần thì nhân với mấy."});
B(25,{y:P("Có 14 cái kẹo, chia mỗi bạn 3 cái.")+nhom([3,3,3,3,2],"🍬","4 bạn đủ phần, còn thừa 2 cái")+P("Viết: <b>14 : 3 = 4 (dư 2)</b>. Chia hết không thừa cái nào thì gọi là <b>phép chia hết</b>."),
 v:vd("Tính 23 : 5",["Đếm thêm 5 mà không quá 23: 5, 10, 15, 20. Đếm 4 lần.","Đã chia 20 cái, còn thừa 23 − 20 = 3.","<b>23 : 5 = 4 (dư 3)</b>","Thử lại: 4 × 5 + 3 = 23. Đúng."]),
 u:thu("17 : 5 bằng mấy, dư mấy?",["3 dư 2","2 dư 7","3 dư 1"],"3 × 5 = 15, còn thừa 2."),
 l:"để dư 7 khi chia cho 5. Thừa 7 thì vẫn chia thêm được một phần nữa.",n:"Số dư luôn bé hơn số chia."});
B(26,{y:P("72 que tính chia cho 3 bạn. Chia <b>bó chục</b> trước, còn dư bó nào thì tháo ra chia tiếp.")+que([[0,7,2,"72"]])+P("Mỗi bạn 2 bó, còn thừa 1 bó. Tháo ra, gộp với 2 que lẻ thành 12 que. Mỗi bạn thêm 4 que. Vậy mỗi bạn 24 que."),
 v:vd("Đặt tính rồi tính 72 : 3",["7 chia 3 được 2, viết 2. 2 × 3 = 6, 7 − 6 = 1.","Hạ 2 xuống cạnh 1, được 12.","12 chia 3 được 4, viết 4. 4 × 3 = 12, 12 − 12 = 0.","Được <b>24</b>."],chia(72,3)),
 u:thu("84 : 4 bằng bao nhiêu?",["21","24","12"],"8 : 4 = 2, 4 : 4 = 1."),
 l:"quên hạ chữ số tiếp theo, hoặc quên viết 0 ở thương khi không chia được.",n:"Chia, nhân, trừ, hạ. Chia từ trái sang phải."});
B(27,{y:P("Chị có 24 cái kẹo. Số kẹo của chị <b>giảm đi 3 lần</b> thì bằng số kẹo của em.")+doan([["Chị",[[1,"8","c"],[1,"8","c"],[1,"8","c"]],"24"],["Em",[[1,"8"]]]],{chu:"Cắt 24 thành 3 ô bằng nhau, lấy 1 ô"}),
 v:vd("Giảm 24 đi 3 lần",["Chia thành 3 phần bằng nhau.","24 : 3 = <b>8</b>"])+vd("Giảm 24 đi 3 đơn vị thì sao?",["Không có chữ <b>lần</b>, chỉ bớt 3.","24 − 3 = <b>21</b>"]),
 u:thu("Giảm 35 đi 5 lần được bao nhiêu?",["7","30","40"],"35 : 5 = 7."),
 l:"thấy chữ giảm là trừ. Hãy tìm xem có chữ “lần” không.",n:"Giảm đi mấy lần thì chia cho mấy. Giảm đi mấy đơn vị thì trừ."});
B(28,{y:P("Muốn lên bậc 2 phải bước qua bậc 1. Bài toán hai bước cũng vậy: tìm một số <b>đề chưa cho</b> trước.")+doan([["Thùng 1",[[30,"30 l"]]],["Thùng 2",[[30,"30 l","c"],[8,"5 l","v"]]]],{tong:"? l"}),
 v:vd("Thùng 1 có 30 l, thùng 2 nhiều hơn 5 l. Cả hai thùng có bao nhiêu lít?",["Muốn biết cả hai thùng thì phải biết thùng 2. Đề chưa cho!","Bước 1, thùng 2: 30 + 5 = 35 (l)","Bước 2, cả hai thùng: 30 + 35 = 65 (l)","Đáp số: <b>65 l</b>"]),
 u:thu("Lan có 10 kẹo, Mai có gấp đôi Lan. Cả hai bạn có mấy kẹo?",["30","20","12"],"Mai: 10 × 2 = 20. Cả hai: 10 + 20 = 30."),
 l:"làm một phép tính đã vội ghi đáp số. Đọc lại câu hỏi xem đã trả lời đúng chưa.",n:"Hỏi: muốn trả lời câu này, mình còn thiếu số nào? Tìm số đó trước."});

/* ===== Chủ đề 5 ===== */
B(30,{y:P("Nhìn thước kẻ: từ vạch 0 đến vạch 1 có 10 khoảng nhỏ xíu. Mỗi khoảng là <b>1 mi-li-mét</b> (mm).")+hinh(svg(320,74,`<rect x="6" y="10" width="308" height="54" rx="6" fill="#fff3bf" stroke="${K}" stroke-width="2"/>`+Array.from({length:31},(_,i)=>`<path d="M${16+i*9.6} 10v${i%10===0?24:i%5===0?17:11}" stroke="${K}" stroke-width="${i%10===0?2.5:1.3}"/>`).join("")+[0,1,2,3].map(i=>txt(16+i*96+(i===3?-3:i?0:5),52,i,{s:17})).join("")),"1 cm = 10 mm")+bang([["Đo gì?","Dùng"],["hạt gạo, độ dày quyển sách","mm"],["cái bút","cm"],["cái sân","m"],["đường đi","km"]]),
 v:vd("3 cm 4 mm bằng bao nhiêu mi-li-mét?",["1 cm = 10 mm nên 3 cm = 30 mm.","Thêm 4 mm: 30 + 4 = 34.","<b>34 mm</b>"]),
 u:thu("5 cm bằng bao nhiêu mi-li-mét?",["50 mm","5 mm","500 mm"],"5 × 10 = 50."),
 l:"cộng 3 + 4 = 7 mà quên đổi.",n:"1 cm = 10 mm. 1 m = 1000 mm."});
B(31,{y:P("Con cầm thử một quả trứng, nặng khoảng <b>50 gam</b>. Gói đường nặng <b>1 ki-lô-gam</b>, bằng 1000 gam.")+chuoi([["🍬","kẹo: g"],["🥚","trứng: g"],["🌾","bao gạo: kg"],["🧒","em bé: kg"]],{so:0})+nho("1 kg = 1000 g"),
 v:vd("Túi 1 kg đường, đã dùng 300 g. Còn bao nhiêu gam?",["Khác đơn vị. Đổi 1 kg = 1000 g.","1000 − 300 = 700.","Còn <b>700 g</b>."]),
 u:thu("Một quả táo nặng khoảng bao nhiêu?",["200 g","200 kg","2 g"],"200 kg là nặng hơn cả hai người lớn."),
 l:"lấy 1 trừ 300. Phải đổi ra gam trước.",n:"Vật nhẹ dùng g, vật nặng dùng kg. 1 kg = 1000 g."});
B(32,{y:P("Một thìa nhỏ đựng khoảng <b>5 mi-li-lít</b> (ml). Chai nước to đựng <b>1 lít</b>, bằng 1000 ml.")+chuoi([["🥄","thìa: ml"],["🧃","hộp sữa: ml"],["🚰","xô nước: l"],["🛁","bồn tắm: l"]],{so:0})+nho("1 l = 1000 ml"),
 v:vd("Chai 1 l nước, rót ra cốc 250 ml. Còn bao nhiêu?",["Đổi 1 l = 1000 ml.","1000 − 250 = 750.","Còn <b>750 ml</b>."]),
 u:thu("Hộp sữa nhỏ con uống có khoảng bao nhiêu?",["180 ml","180 l","1 ml"],"180 l là đầy cả bồn nước."),
 l:"quên đổi lít ra mi-li-lít.",n:"Ít nước dùng ml, nhiều nước dùng l. 1 l = 1000 ml."});
const nk=(t,x,chu)=>{const y=v=>150-(v+10)*2.4;let s=`<rect x="${x}" y="14" width="22" height="146" rx="11" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x+11}" cy="166" r="17" fill="#ff6b6b" stroke="${K}" stroke-width="2.5"/><rect x="${x+6}" y="${y(t)}" width="10" height="${160-y(t)}" fill="#ff6b6b"/>`;for(let v=0;v<=40;v+=10)s+=`<path d="M${x+22} ${y(v)}h9" stroke="${K}" stroke-width="2"/>`+txt(x+35,y(v)+5,v,{s:13,a:"start"});return s+txt(x+18,204,chu,{s:15})};
B(33,{y:P("Trời nóng, cột đỏ trong nhiệt kế dâng cao. Trời lạnh, cột đỏ tụt xuống. Đơn vị là <b>độ C</b>, viết °C.")+hinh(svg(300,212,nk(10,40,"10°C lạnh")+nk(35,190,"35°C nóng")))+bang([["Nước đá đang tan","Người khoẻ","Nước sôi"],["0°C","khoảng 37°C","100°C"]]),
 v:vd("Buổi sáng 22°C, buổi trưa 30°C. Trưa nóng hơn mấy độ?",["Tìm phần hơn nên trừ.","30 − 22 = 8.","Nóng hơn <b>8°C</b>."]),
 u:thu("Bé bị sốt thì nhiệt độ khoảng bao nhiêu?",["39°C","15°C","100°C"],"Khoẻ là 37°C, sốt thì cao hơn một chút."),
 l:"nhìn vạch dưới của cột đỏ. Phải nhìn đỉnh cột.",n:"Đỉnh cột đỏ chỉ số nào thì là bấy nhiêu độ. Số càng lớn càng nóng."});
B(34,{y:P("Đi chợ, nấu ăn đều cần đo. Con chọn đúng đơn vị nhé.")+bang([["Đo gì?","Đơn vị nhỏ","Đơn vị to"],["dài bao nhiêu","mm","cm, m"],["nặng bao nhiêu","g","kg"],["đựng bao nhiêu","ml","l"],["nóng lạnh","°C",""]]),
 v:vd("Gói bánh 150 g, gói kẹo 200 g. Mua 1 gói bánh, 2 gói kẹo nặng bao nhiêu?",["2 gói kẹo: 200 × 2 = 400 (g)","Thêm gói bánh: 400 + 150 = 550 (g)","<b>550 g</b>"]),
 u:thu("Độ dày của quyển vở đo bằng gì?",["mm","km","kg"],"Quyển vở mỏng nên dùng mm."),
 l:"chọn nhầm kg để đo nước.",n:"1 cm = 10 mm. 1 kg = 1000 g. 1 l = 1000 ml."});

/* ===== Chủ đề 6 ===== */
B(36,{y:P("Giống nhân số có hai chữ số, chỉ thêm <b>hàng trăm</b>. Đi từ phải sang trái như xe đi qua ba ga: đơn vị, chục, trăm.")+que([[1,2,5,"125"]]),
 v:vd("Đặt tính rồi tính 125 × 4",["Đơn vị: 4 × 5 = 20. Viết 0, nhớ 2.","Chục: 4 × 2 = 8, thêm 2 là 10. Viết 0, nhớ 1.","Trăm: 4 × 1 = 4, thêm 1 là 5.","Được <b>500</b>."],dat("×",[125,4],500,"12 ")),
 u:thu("213 × 3 bằng bao nhiêu?",["639","636","539"],"3 × 3 = 9, 3 × 1 = 3, 3 × 2 = 6."),
 l:"quên số nhớ ở hàng trăm.",n:"Nhân lần lượt đơn vị, chục, trăm. Nhân xong mới thêm số nhớ.",
 m:["Nhân với 5","Lấy một nửa rồi thêm số 0. 124 × 5: một nửa của 124 là 62, thêm 0 được <b>620</b>. Dùng cho số chẵn."]});
B(37,{y:P("Chia tiền: chia <b>tờ to trước</b>, dư thì đổi ra tờ nhỏ chia tiếp. Hàng trăm không đủ chia thì gộp luôn với hàng chục."),
 v:vd("Đặt tính rồi tính 648 : 3",["6 chia 3 được 2, còn 0. Hạ 4.","4 chia 3 được 1, còn 1. Hạ 8 được 18.","18 chia 3 được 6, còn 0.","Được <b>216</b>."],chia(648,3))+vd("Đặt tính rồi tính 256 : 4",["2 bé hơn 4, chưa chia được. Lấy luôn 25.","25 chia 4 được 6, còn 1. Hạ 6 được 16.","16 chia 4 được 4, còn 0.","Được <b>64</b>."],chia(256,4)),
 u:thu("Tính 156 : 3, lượt đầu con lấy số nào để chia?",["15","1","156"],"1 bé hơn 3 nên lấy 15."),
 l:"quên viết 0. 618 : 6 thì 1 chia 6 được 0, phải viết 0 vào thương: 103.",n:"Không đủ chia thì lấy hai chữ số. Rồi chia, nhân, trừ, hạ."});
B(38,{y:P("Mua 1 cái bút 20 nghìn và 3 quyển vở, mỗi quyển 4 nghìn. Phải tính tiền vở <b>trước</b> rồi mới cộng.")+tho("20 + <u>4 × 3</u> = 20 + 12 = 32")+bang([["Thấy gì","Làm gì"],["có ngoặc ( )","trong ngoặc trước"],["có × : và + −","× : trước"],["chỉ có + − hoặc chỉ có × :","từ trái sang phải"]]),
 v:vd("Tính (20 + 4) × 3",["Có ngoặc, làm trong ngoặc: 20 + 4 = 24.","24 × 3 = <b>72</b>"])+vd("Tính 50 − 10 + 5",["Chỉ có cộng, trừ: làm từ trái sang.","50 − 10 = 40.","40 + 5 = <b>45</b>"]),
 u:thu("10 + 2 × 5 bằng bao nhiêu?",["20","60","17"],"Nhân trước: 2 × 5 = 10. Rồi 10 + 10 = 20."),
 l:"cứ làm từ trái sang: 10 + 2 = 12, 12 × 5 = 60. Quên nhân trước rồi.",n:"Ngoặc trước, rồi nhân chia, sau cùng cộng trừ. Gạch chân phần làm trước."});
B(39,{y:P("Dây đỏ dài 18 cm, dây xanh dài 3 cm. Đặt dây xanh vào dây đỏ được mấy lần?")+doan([["Xanh",[[3,"3"]]],["Đỏ",[[3,"3","d"],[3,"3","d"],[3,"3","d"],[3,"3","d"],[3,"3","d"],[3,"3","d"]]]],{chu:"Đặt được 6 lần"}),
 v:vd("18 gấp mấy lần 3?",["Hỏi: 18 có mấy cái 3?","18 : 3 = 6.","<b>18 gấp 6 lần 3</b>"])+vd("18 hơn 3 bao nhiêu đơn vị?",["Hỏi hơn bao nhiêu thì trừ.","18 − 3 = <b>15</b>"]),
 u:thu("Bố 36 tuổi, con 9 tuổi. Tuổi bố gấp mấy lần tuổi con?",["4 lần","27 lần","45 lần"],"36 : 9 = 4."),
 l:"hỏi “gấp mấy lần” mà làm phép trừ.",n:"Gấp mấy lần thì chia số lớn cho số bé. Hơn bao nhiêu thì trừ."});

/* ===== Chủ đề 7. Ôn tập học kì 1 ===== */
OT(41,"Con ôn nhân, chia trong phạm vi 100 và 1 000. Đọc lại câu nhớ và thử mỗi bài một câu.",[[9,"Bảng nhân, bảng chia"],[13,"Tìm số chưa biết"],[36,"Nhân số có ba chữ số"],[37,"Chia số có ba chữ số"],[25,"Phép chia có dư"]]);
OT(42,"Con ôn biểu thức số và cách tìm số chưa biết.",[[38,"Tính giá trị biểu thức"],[3,"Tìm số trong phép cộng, trừ"],[13,"Tìm số trong phép nhân, chia"]]);
OT(43,"Con ôn hình học và đo lường của học kì 1.",[[16,"Trung điểm"],[17,"Hình tròn"],[18,"Góc vuông"],[21,"Khối lập phương, khối hộp"],[34,"Đơn vị đo"]]);
OT(44,"Bài này trộn kiến thức cả học kì 1.",[[1,"Số có ba chữ số"],[2,"Cộng, trừ có nhớ"],[14,"Một phần mấy"],[28,"Bài toán hai bước"],[38,"Biểu thức số"]]);

/* ===== Chủ đề 8 ===== */
B(45,{y:P("10 tấm trăm xếp chồng lên thành <b>1 nghìn</b>. Mỗi chữ số ngồi một ghế.")+bang([["nghìn","trăm","chục","đơn vị"],["4","7","2","5"],["3","*0","*0","5"]])+P("4 725: bốn nghìn bảy trăm hai mươi lăm.<br>3 005: ba nghìn <b>không trăm linh</b> năm.")+P("Đếm 9 999, thêm 1 là <b>10 000</b>: mười nghìn."),
 v:vd("Viết số: hai nghìn không trăm ba mươi mốt",["Kẻ 4 ghế: nghìn, trăm, chục, đơn vị.","Nghìn 2, trăm 0, chục 3, đơn vị 1.","<b>2 031</b>"])+vd("Viết 4 725 thành tổng",["4 nghìn là 4 000, 7 trăm là 700, 2 chục là 20.","<b>4 725 = 4 000 + 700 + 20 + 5</b>"]),
 u:thu("Số “năm nghìn không trăm linh hai” viết thế nào?",["5 002","5 020","502"],"Trăm 0, chục 0, đơn vị 2."),
 l:"ghế trống quên viết số 0: năm nghìn không trăm linh hai lại viết 52.",n:"Bốn ghế: nghìn, trăm, chục, đơn vị. Ghế nào trống thì viết 0."});
B(46,{y:P("Hai bạn thi xem ai nhiều tiền hơn: đếm <b>tờ nghìn</b> trước, bằng nhau mới đếm tờ trăm.")+bang([["nghìn","trăm","chục","đơn vị"],["4","*3","5","2"],["4","*5","2","9"]]),
 v:vd("So sánh 4 352 và 4 529",["Cùng có 4 chữ số.","Hàng nghìn: 4 và 4, bằng nhau.","Hàng trăm: 3 bé hơn 5. Dừng lại!","<b>4 352 &lt; 4 529</b>"])+vd("So sánh 998 và 1 002",["998 có 3 chữ số, 1 002 có 4 chữ số.","Nhiều chữ số hơn thì lớn hơn: <b>998 &lt; 1 002</b>"]),
 u:thu("Số nào lớn nhất?",["6 120","6 102","6 012"],"Hàng nghìn bằng nhau. Trăm: 0 bé hơn 1 nên bỏ 6 012. Chục: 2 lớn hơn 0 nên 6 120 lớn nhất."),
 l:"nhìn chữ số cuối thấy lớn là chọn luôn.",n:"Nhiều chữ số hơn thì lớn hơn. Bằng nhau thì so từ trái sang."});
B(47,{y:P("Trên đồng hồ cổ có chữ số La Mã. Chỉ cần nhớ ba chữ:")+bang([["I","V","X"],["1","5","10"]])+P("Số nhỏ đứng <b>sau</b> thì cộng thêm: VI = 5 + 1 = 6. Số nhỏ đứng <b>trước</b> thì bớt đi: IV = 5 − 1 = 4.")+bang([["I","II","III","IV","V","VI"],["1","2","3","*4","5","6"]])+bang([["VII","VIII","IX","X","XI","XII"],["7","8","*9","10","11","12"]]),
 v:vd("Đọc số XIV",["Tách ra: X và IV.","X là 10. IV là 4.","10 + 4 = <b>14</b>"])+vd("Viết số 19",["19 = 10 + 9.","10 là X, 9 là IX.","<b>XIX</b>. Còn 20 là hai chữ X: <b>XX</b>"]),
 u:thu("IX là số mấy?",["9","11","6"],"I đứng trước X nên bớt 1: 10 − 1 = 9."),
 l:"viết 4 là IIII. Phải viết IV.",n:"Đứng sau thì cộng, đứng trước thì bớt."});
B(48,{y:P("Đi từ 3 400 đến 3 500, đang ở 3 462. Đích nào gần hơn?")+truc(3400,3500,3462,"3 462 đã quá nửa đường (3 450), nên gần 3 500 hơn"),
 v:vd("Làm tròn 3 462 đến hàng trăm",["Tìm chữ số hàng trăm: 4.","Nhìn chữ số <b>ngay bên phải</b> nó: 6.","6 đã từ 5 trở lên: tiến thành 5.","Các số phía sau thành 0: <b>3 500</b>"])+vd("Làm tròn 3 462 đến hàng chục",["Chữ số hàng chục: 6. Bên phải nó là 2.","2 dưới 5: giữ nguyên.","<b>3 460</b>"]),
 u:thu("Làm tròn 7 238 đến hàng trăm được số nào?",["7 200","7 300","7 240"],"Chữ số hàng chục là 3, dưới 5 nên giữ nguyên."),
 l:"nhìn chữ số cuối cùng thay vì chữ số ngay bên phải. Gặp số 9 mà tiến thì thành 10, nhớ 1 sang trái: 2 398 làm tròn đến hàng chục là 2 400.",n:"Nhìn chữ số ngay bên phải. Dưới 5 thì giữ, từ 5 thì tiến."});

/* ===== Chủ đề 9 ===== */
B(50,{y:P("Con kiến bò một vòng quanh mép quyển vở. Quãng đường đó là <b>chu vi</b>.")+khung(180,120,"6 cm","4 cm","Một vòng: 6 + 4 + 6 + 4 = 20 cm"),
 v:vd("Chu vi hình chữ nhật dài 6 cm, rộng 4 cm",["Đi nửa vòng: 6 + 4 = 10 (cm)","Cả vòng là hai lần: 10 × 2 = 20 (cm)","<b>20 cm</b>"])+vd("Chu vi hình vuông cạnh 5 cm",["4 cạnh bằng nhau.","5 × 4 = <b>20 cm</b>"]),
 u:thu("Hình tam giác có ba cạnh 3 cm, 4 cm, 5 cm. Chu vi là bao nhiêu?",["12 cm","7 cm","60 cm"],"3 + 4 + 5 = 12."),
 l:"hình chữ nhật chỉ lấy dài cộng rộng, quên nhân 2. Mới đi được nửa vòng thôi!",n:"Chu vi là đi hết một vòng. Chữ nhật: (dài + rộng) × 2. Vuông: cạnh × 4."});
B(51,{y:P("Lát gạch kín nền nhà. Hết bao nhiêu viên thì <b>diện tích</b> là bấy nhiêu. Viên gạch nhỏ có cạnh 1 cm gọi là <b>1 xăng-ti-mét vuông</b>, viết 1 cm².")+luoi(["xxxx","xxx."],{o:34,chu:"Tô 7 ô: diện tích 7 cm²"}),
 v:vd("Hình nào có diện tích lớn hơn?",["Hình cam: đếm được 6 ô.","Hình xanh: đếm được 5 ô.","Hình cam lớn hơn, hơn <b>1 cm²</b>."],luoi(["ccc_xx_","ccc_xxx"],{o:34})),
 u:thu("Hình gồm 9 ô vuông 1 cm² có diện tích bao nhiêu?",["9 cm²","9 cm","10 cm²"],"9 viên gạch, mỗi viên 1 cm²."),
 l:"viết cm thay cho cm². Đo độ dài mới là cm.",n:"Diện tích là số ô vuông lát kín hình. Đơn vị cm²."});
B(52,{y:P("Đếm từng ô thì lâu. Mỗi hàng 5 ô, có 3 hàng thì <b>nhân</b> cho nhanh.")+luoi(["xxxxx","xxxxx","xxxxx"],{o:32,chu:"5 × 3 = 15 ô, tức là 15 cm²"}),
 v:vd("Diện tích hình chữ nhật dài 8 cm, rộng 5 cm",["Mỗi hàng 8 ô, có 5 hàng.","8 × 5 = 40.","<b>40 cm²</b>"])+vd("Diện tích hình vuông cạnh 5 cm",["Mỗi hàng 5 ô, có 5 hàng.","5 × 5 = <b>25 cm²</b>"]),
 u:thu("Hình vuông cạnh 6 cm có diện tích bao nhiêu?",["36 cm²","24 cm²","12 cm²"],"6 × 6 = 36. Còn 24 cm là chu vi."),
 l:"nhầm chu vi với diện tích. Đi vòng quanh là chu vi, lát gạch là diện tích.",n:"Chữ nhật: dài × rộng. Vuông: cạnh × cạnh. Nhớ ghi cm²."});

/* ===== Chủ đề 10 ===== */
B(54,{y:P("Giống cộng số có ba chữ số, chỉ thêm một ghế <b>nghìn</b>. Xếp thẳng ghế rồi cộng từ phải sang trái."),
 v:vd("Đặt tính rồi tính 3 528 + 2 694",["Đơn vị: 8 + 4 = 12. Viết 2, nhớ 1.","Chục: 2 + 9 = 11, thêm 1 là 12. Viết 2, nhớ 1.","Trăm: 5 + 6 = 11, thêm 1 là 12. Viết 2, nhớ 1.","Nghìn: 3 + 2 = 5, thêm 1 là 6. Được <b>6 222</b>."],dat("+",[3528,2694],6222,"111 "))+vd("Tính nhẩm 4 000 + 3 000",["4 nghìn thêm 3 nghìn là 7 nghìn.","<b>7 000</b>"]),
 u:thu("1 245 + 2 318 bằng bao nhiêu?",["3 563","3 553","3 463"],"5 + 8 = 13, viết 3 nhớ 1. 4 + 1 thêm 1 là 6."),
 l:"đặt lệch hàng khi hai số không dài bằng nhau. Luôn cho đơn vị thẳng đơn vị.",n:"Thẳng cột, từ phải sang trái, nhớ thì thêm vào hàng bên trái.",
 m:["Cộng với số gần tròn nghìn","2 450 + 1 998: coi 1 998 là 2 000. 2 450 + 2 000 = 4 450, bớt 2 còn <b>4 448</b>."]});
B(55,{y:P("Trừ mà thiếu thì sang hàng bên trái <b>mượn 1</b>. Mượn rồi phải trả: thêm 1 vào số trừ ở hàng đó."),
 v:vd("Đặt tính rồi tính 7 312 − 4 586",["Đơn vị: 2 không trừ được 6, lấy 12 − 6 = 6, nhớ 1.","Chục: 8 thêm 1 là 9. 1 không trừ được 9, lấy 11 − 9 = 2, nhớ 1.","Trăm: 5 thêm 1 là 6. 3 không trừ được 6, lấy 13 − 6 = 7, nhớ 1.","Nghìn: 4 thêm 1 là 5. 7 − 5 = 2. Được <b>2 726</b>."],dat("−",[7312,4586],2726)),
 u:thu("5 432 − 1 218 bằng bao nhiêu?",["4 214","4 226","4 224"],"12 − 8 = 4, nhớ 1. 1 thêm 1 là 2, 3 − 2 = 1."),
 l:"lấy số lớn trừ số bé cho dễ: 6 − 2. Phải mượn mới đúng.",n:"Thiếu thì mượn, mượn thì trả. Thử lại: hiệu cộng số trừ bằng số bị trừ.",
 m:["Trừ số gần tròn nghìn","5 300 − 1 997: trừ hẳn 2 000 còn 3 300, trả lại 3 là <b>3 303</b>."]});
B(56,{y:P("Chuyến xe nhân đi qua bốn ga: <b>đơn vị, chục, trăm, nghìn</b>. Mỗi ga nhân xong thì cộng số nhớ mang theo."),
 v:vd("Đặt tính rồi tính 1 215 × 4",["Đơn vị: 4 × 5 = 20. Viết 0, nhớ 2.","Chục: 4 × 1 = 4, thêm 2 là 6. Viết 6.","Trăm: 4 × 2 = 8. Viết 8.","Nghìn: 4 × 1 = 4. Được <b>4 860</b>."],dat("×",[1215,4],4860,"2 ")),
 u:thu("2 103 × 3 bằng bao nhiêu?",["6 309","639","6 339"],"Hàng chục: 3 × 0 = 0, vẫn phải viết 0."),
 l:"gặp số 0 thì bỏ qua. 0 nhân mấy cũng bằng 0 nhưng vẫn phải viết.",n:"Từ phải sang trái, nhân xong mới thêm số nhớ, gặp 0 vẫn viết."});
B(57,{y:P("Vẫn bốn việc quay vòng cho tới khi hết chữ số.")+chuoi([["➗","Chia"],["✖️","Nhân"],["➖","Trừ"],["⬇️","Hạ"]]),
 v:vd("Đặt tính rồi tính 1 548 : 4",["1 bé hơn 4, lấy 15. 15 chia 4 được 3, còn 3.","Hạ 4 được 34. 34 chia 4 được 8, còn 2.","Hạ 8 được 28. 28 chia 4 được 7, còn 0.","Được <b>387</b>."],chia(1548,4))+vd("Đặt tính rồi tính 6 325 : 6",["6 chia 6 được 1, còn 0.","Hạ 3. 3 bé hơn 6, viết <b>0</b> vào thương.","Hạ 2 được 32. 32 chia 6 được 5, còn 2.","Hạ 5 được 25. 25 chia 6 được 4, dư 1.","<b>1 054 (dư 1)</b>"],chia(6325,6)),
 u:thu("8 408 : 4 bằng bao nhiêu?",["2 102","212","2 120"],"8 : 4 = 2, 4 : 4 = 1, 0 : 4 = 0, 8 : 4 = 2."),
 l:"không chia được thì quên viết 0 vào thương.",n:"Chia, nhân, trừ, hạ. Mỗi lần hạ phải viết một chữ số vào thương."});

/* ===== Chủ đề 11, 12 ===== */
B(59,{y:P("Tách số thành hai ngăn: ngăn <b>nghìn</b> và ngăn ba chữ số cuối.")+bang([["chục nghìn","nghìn","trăm","chục","đơn vị"],["*4","*5","3","0","7"]])+P("<b>45</b> nghìn <b>307</b>: bốn mươi lăm nghìn ba trăm linh bảy.")+P("99 999 thêm 1 là <b>100 000</b>: một trăm nghìn."),
 v:vd("Đọc số 60 018",["Che ba chữ số cuối: 60. Đọc “sáu mươi nghìn”.","Ba chữ số cuối: 018. Đọc “không trăm mười tám”.","<b>Sáu mươi nghìn không trăm mười tám</b>"]),
 u:thu("“Hai mươi nghìn năm trăm” viết thế nào?",["20 500","2 500","20 050"],"Ngăn nghìn 20, ba số cuối 500."),
 l:"quên viết 0 trong ba chữ số cuối.",n:"Đọc phần nghìn trước, rồi đọc ba chữ số cuối."});
B(60,{y:P("Vẫn như so tiền: tờ to trước. Viết hai số thẳng hàng rồi dò từ trái sang.")+bang([["5","6","*2","1","3"],["5","6","*1","9","9"]],{hd:0,chu:"Khác nhau đầu tiên ở hàng trăm: 2 lớn hơn 1"}),
 v:vd("So sánh 56 213 và 56 199",["Cùng 5 chữ số.","Chục nghìn 5 = 5. Nghìn 6 = 6.","Trăm: 2 lớn hơn 1. Dừng!","<b>56 213 &gt; 56 199</b>"]),
 u:thu("Số nào bé nhất?",["9 999","10 000","12 345"],"9 999 chỉ có 4 chữ số."),
 l:"thấy 9 999 toàn số 9 nên nghĩ lớn hơn 10 000.",n:"Đếm chữ số trước. Bằng nhau thì dò từ trái, gặp chỗ khác nhau là biết."});
B(61,{y:P("Báo viết “khoảng 44 nghìn người” cho dễ nhớ, thật ra là 43 712 người. Đó là <b>làm tròn</b>.")+truc(43000,44000,43712,"43 712 gần 44 000 hơn"),
 v:vd("Làm tròn 43 712 đến hàng nghìn",["Chữ số hàng nghìn: 3. Bên phải nó: 7.","7 từ 5 trở lên: tiến thành 4.","<b>44 000</b>"])+vd("Làm tròn 43 712 đến hàng chục nghìn",["Chữ số hàng chục nghìn: 4. Bên phải nó: 3.","3 dưới 5: giữ nguyên.","<b>40 000</b>"]),
 u:thu("Làm tròn 26 480 đến hàng nghìn được số nào?",["26 000","27 000","26 500"],"Bên phải hàng nghìn là 4, dưới 5 nên giữ."),
 l:"làm tròn nhầm hàng. Gặp số 9 mà tiến thì nhớ 1 sang trái: 69 835 làm tròn đến hàng nghìn là 70 000.",n:"Gạch chân hàng cần làm tròn, nhìn số bên phải: dưới 5 giữ, từ 5 tiến."});
B(63,{y:P("Số dài hơn nhưng cách làm y như cũ. Bí quyết là <b>viết thẳng cột</b>."),
 v:vd("Đặt tính rồi tính 35 467 + 27 518",["Đơn vị: 7 + 8 = 15. Viết 5, nhớ 1.","Chục: 6 + 1 = 7, thêm 1 là 8.","Trăm: 4 + 5 = 9.","Nghìn: 5 + 7 = 12. Viết 2, nhớ 1.","Chục nghìn: 3 + 2 = 5, thêm 1 là 6. Được <b>62 985</b>."],dat("+",[35467,27518],62985,"1  1 ")),
 u:thu("20 000 + 35 000 bằng bao nhiêu?",["55 000","37 000","5 500"],"20 nghìn thêm 35 nghìn là 55 nghìn."),
 l:"cộng số có 5 chữ số với số có 4 chữ số mà đặt lệch cột.",n:"Đơn vị thẳng đơn vị. Cộng từ phải sang trái, đừng quên số nhớ."});
B(64,{y:P("Trừ số dài vẫn là <b>thiếu thì mượn, mượn thì trả</b>, làm từng cột một."),
 v:vd("Đặt tính rồi tính 84 205 − 36 718",["Đơn vị: 15 − 8 = 7, nhớ 1.","Chục: 1 thêm 1 là 2. 10 − 2 = 8, nhớ 1.","Trăm: 7 thêm 1 là 8. 12 − 8 = 4, nhớ 1.","Nghìn: 6 thêm 1 là 7. 14 − 7 = 7, nhớ 1.","Chục nghìn: 3 thêm 1 là 4. 8 − 4 = 4. Được <b>47 487</b>."],dat("−",[84205,36718],47487))+vd("Thử lại cho chắc",["Lấy kết quả cộng số trừ: 47 487 + 36 718.","Được 84 205, đúng bằng số ban đầu."]),
 u:thu("60 000 − 25 000 bằng bao nhiêu?",["35 000","45 000","85 000"],"60 nghìn bớt 25 nghìn còn 35 nghìn."),
 l:"gặp số 0 ở trên thì bối rối. Cứ mượn thành 10 như thường.",n:"Thiếu thì mượn, mượn thì trả. Thử lại bằng phép cộng."});

/* ===== Chủ đề 13 ===== */
B(66,{y:P("Kim ngắn chỉ giờ. Kim dài chỉ phút: mỗi <b>số</b> là 5 phút, mỗi <b>vạch nhỏ</b> là 1 phút.")+gio([[8,10,"8 giờ 10 phút"],[8,50,"8 giờ 50 phút"]],"8 giờ 50 phút còn gọi là 9 giờ kém 10 phút"),
 v:vd("Đồng hồ này chỉ mấy giờ?",["Kim ngắn đã qua số 7, chưa tới số 8: 7 giờ.","Kim dài chỉ số 4: 5 × 4 = 20 phút.","<b>7 giờ 20 phút</b>"],gio([[7,20]]))+vd("8 giờ 50 phút còn gọi là gì?",["Còn mấy phút nữa đến 9 giờ? 60 − 50 = 10.","<b>9 giờ kém 10 phút</b>"]),
 u:thu("Kim dài chỉ số 7 là bao nhiêu phút?",["35 phút","7 phút","30 phút"],"5 × 7 = 35.")+thu("Tháng 4 có bao nhiêu ngày?",["30 ngày","31 ngày","28 ngày"],"Tháng 4, 6, 9, 11 có 30 ngày. Tháng 2 có 28 hoặc 29. Còn lại 31."),
 l:"8 giờ 50 lại đọc 9 giờ 50 vì kim ngắn gần số 9. Chưa tới số 9 thì vẫn là 8 giờ.",n:"Kim dài: lấy số nhân 5. Quá 30 phút có thể đọc giờ kém.",
 m:["Nắm tay nhớ số ngày","Nắm tay lại, đếm tháng 1 ở đốt lồi, tháng 2 ở khe, cứ thế. Hết 4 đốt thì quay lại đốt đầu. Đốt lồi là 31 ngày."]});
B(67,{y:P("Lịch xếp theo tuần. Đi xuống <b>một ô</b> là qua 7 ngày, vẫn đúng thứ đó.")+bang([["Hai","Ba","Tư","Năm","Sáu","Bảy","CN"],["*5","6","7","8","9","10","11"],["*12","13","14","15","16","17","18"],["*19","20","21","22","23","24","25"]]),
 v:vd("Thứ Hai là ngày 5. Thứ Năm tuần sau là ngày mấy?",["Thứ Hai tuần sau: 5 + 7 = 12.","Từ thứ Hai đến thứ Năm thêm 3 ngày.","12 + 3 = <b>ngày 15</b>"])+vd("Từ 7 giờ 15 đến 7 giờ 40 là bao lâu?",["Cùng là 7 giờ, chỉ tính phút.","40 − 15 = <b>25 phút</b>"]),
 u:thu("Hôm nay là Chủ nhật ngày 11. Chủ nhật tuần sau là ngày mấy?",["18","17","12"],"11 + 7 = 18."),
 l:"cộng 6 hoặc 8 thay vì 7.",n:"Cùng thứ tuần sau thì cộng 7."});
B(68,{y:P("Đi chợ, con cần làm hai việc: <b>cộng</b> tiền các món, rồi <b>trừ</b> để biết tiền thừa.")+chuoi([["🍞","Bánh 12 000 đồng"],["🥛","Sữa 6 000 đồng"],["💵","Đưa 20 000 đồng"]],{so:0}),
 v:vd("Mua bánh và sữa ở trên, được trả lại bao nhiêu?",["Tiền hai món: 12 000 + 6 000 = 18 000 (đồng)","Tiền thừa: 20 000 − 18 000 = 2 000 (đồng)","<b>2 000 đồng</b>"])+vd("Đổi tờ 10 000 đồng thành tờ 2 000 đồng được mấy tờ?",["10 nghìn có mấy cái 2 nghìn?","10 : 2 = <b>5 tờ</b>"]),
 u:thu("Bút 7 000 đồng, con đưa 10 000 đồng. Được trả lại bao nhiêu?",["3 000 đồng","17 000 đồng","7 000 đồng"],"10 000 − 7 000 = 3 000."),
 l:"viết thiếu số 0. Con đọc to “nghìn” rồi viết đủ ba số 0.",n:"Mua nhiều món thì cộng. Tiền thừa thì trừ.",
 m:["Bỏ bớt chữ nghìn","20 000 − 18 000: chỉ tính 20 − 18 = 2, rồi thêm lại nghìn: <b>2 000</b>."]});

/* ===== Chủ đề 14 ===== */
B(70,{y:P("Thêm một ga nữa là <b>chục nghìn</b>. Cách đi vẫn như cũ, từ phải sang trái."),
 v:vd("Đặt tính rồi tính 21 526 × 3",["Đơn vị: 3 × 6 = 18. Viết 8, nhớ 1.","Chục: 3 × 2 = 6, thêm 1 là 7.","Trăm: 3 × 5 = 15. Viết 5, nhớ 1.","Nghìn: 3 × 1 = 3, thêm 1 là 4.","Chục nghìn: 3 × 2 = 6. Được <b>64 578</b>."],dat("×",[21526,3],64578," 1 1 ")),
 u:thu("12 000 × 4 bằng bao nhiêu?",["48 000","4 800","16 000"],"12 nghìn × 4 là 48 nghìn."),
 l:"cộng nhầm số nhớ vào hai hàng. Mỗi số nhớ chỉ dùng một lần.",n:"Nhân từ phải sang trái, nhân xong mới thêm số nhớ."});
B(71,{y:P("Chia số dài cũng chỉ có bốn việc, làm nhiều vòng hơn.")+chuoi([["➗","Chia"],["✖️","Nhân"],["➖","Trừ"],["⬇️","Hạ"]]),
 v:vd("Đặt tính rồi tính 24 685 : 2",["2 chia 2 được 1. Hạ 4: chia 2 được 2.","Hạ 6: chia 2 được 3. Hạ 8: chia 2 được 4.","Hạ 5: chia 2 được 2, dư 1.","<b>12 342 (dư 1)</b>"],chia(24685,2))+vd("Thử lại phép chia có dư",["Lấy thương nhân số chia: 12 342 × 2 = 24 684.","Cộng số dư: 24 684 + 1 = 24 685. Đúng."]),
 u:thu("36 000 : 4 bằng bao nhiêu?",["9 000","900","90 000"],"36 nghìn chia 4 là 9 nghìn."),
 l:"lượt nào không chia được mà quên viết 0.",n:"Chia, nhân, trừ, hạ. Thử lại: thương × số chia + số dư."});

/* ===== Chủ đề 15 ===== */
B(73,{y:P("Hỏi cả tổ thích quả gì, mỗi bạn nói một lần. Gạch từng nét rồi đếm, ghi vào <b>bảng số liệu</b>.")+bang([["Quả","Số bạn"],["🍎 Táo","7"],["🍊 Cam","5"],["🍇 Nho","9"]]),
 v:vd("Quả nào nhiều bạn thích nhất?",["Đọc tên bảng: số bạn thích mỗi loại quả.","So các số 7, 5, 9. Số 9 lớn nhất.","Nhìn sang trái: <b>Nho</b>."])+vd("Có tất cả bao nhiêu bạn?",["Hỏi tất cả thì cộng.","7 + 5 + 9 = <b>21 bạn</b>"]),
 u:thu("9 bạn thích nho, 5 bạn thích cam. Thích nho nhiều hơn thích cam mấy bạn?",["4 bạn","14 bạn","2 bạn"],"9 − 5 = 4."),
 l:"nhìn nhầm hàng. Con lấy ngón tay dò ngang.",n:"Đọc tên hàng, tên cột trước. Tất cả thì cộng, hơn kém thì trừ."});
B(74,{y:P("Nhắm mắt lấy một viên bi trong túi.")+bang([["Túi có","Lấy ra bi đỏ"],["🔴🔴🔴","<b>chắc chắn</b>"],["🔴🔵🔵","<b>có thể</b>"],["🔵🔵🔵","<b>không thể</b>"]]),
 v:vd("Gieo xúc xắc. Có được mặt 7 chấm không?",["Xúc xắc có các mặt 1, 2, 3, 4, 5, 6 chấm.","Không có mặt 7 chấm.","Vậy là <b>không thể</b>."]),
 u:thu("Ngày mai trời mưa. Chuyện này thế nào?",["có thể","chắc chắn","không thể"],"Ngày mai mưa hay nắng đều được."),
 l:"thấy túi có nhiều bi đỏ là nói chắc chắn. Còn viên khác màu thì chỉ là có thể.",n:"Luôn luôn là chắc chắn. Lúc có lúc không là có thể. Không bao giờ là không thể."});
B(75,{y:P("Hôm nay con làm phóng viên: đi hỏi mọi người trong nhà.")+chuoi([["🙋","Chọn câu hỏi"],["✏️","Hỏi và gạch nét"],["🔢","Đếm, ghi vào bảng"],["👀","Nhìn bảng, trả lời"]]),
 v:vd("Hỏi 10 người: 4 người thích phở, 3 người thích bún, còn lại thích cơm. Mấy người thích cơm?",["Có tất cả 10 người.","Phở và bún: 4 + 3 = 7.","Cơm: 10 − 7 = <b>3 người</b>"]),
 u:thu("Ghi xong bảng, làm sao biết đã hỏi đủ người?",["cộng các số lại","lấy số lớn nhất","đếm số hàng"],"Cộng lại phải bằng số người đã hỏi."),
 l:"một người trả lời hai lần, đếm bị thừa.",n:"Hỏi, đếm, ghi bảng, rồi cộng lại để kiểm tra."});

/* ===== Chủ đề 16. Ôn tập cuối năm ===== */
OT(76,"Con ôn đọc, viết, so sánh, làm tròn số và chữ số La Mã.",[[45,"Số có bốn chữ số"],[59,"Số có năm chữ số"],[60,"So sánh số"],[61,"Làm tròn số"],[47,"Chữ số La Mã"]]);
OT(77,"Con ôn cộng, trừ trong phạm vi 100 000.",[[54,"Phép cộng"],[55,"Phép trừ"],[63,"Cộng số có năm chữ số"],[64,"Trừ số có năm chữ số"]]);
OT(78,"Con ôn nhân, chia trong phạm vi 100 000.",[[56,"Phép nhân"],[57,"Phép chia"],[70,"Nhân số có năm chữ số"],[71,"Chia số có năm chữ số"]]);
OT(79,"Con ôn hình học, đo lường, thời gian và tiền.",[[50,"Chu vi"],[52,"Diện tích"],[66,"Xem giờ, tháng"],[68,"Tiền Việt Nam"],[34,"Đơn vị đo"]]);
OT(80,"Con ôn bảng số liệu và khả năng xảy ra.",[[73,"Bảng số liệu"],[74,"Chắc chắn, có thể, không thể"]]);
OT(81,"Bài này trộn kiến thức cả năm lớp 3.",[[28,"Bài toán hai bước"],[38,"Biểu thức số"],[39,"Gấp mấy lần"],[52,"Diện tích"],[57,"Phép chia"]]);
})(window.LOP3_GIANG);
