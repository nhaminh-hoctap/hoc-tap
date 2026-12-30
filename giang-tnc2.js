/* 📖 Bài giảng Toán nâng cao lớp 2 (22/12/2026): mỗi chuyên đề chia thành từng DẠNG đề, mỗi dạng một ý.
   {mo: chuyện mở đầu, d:[{t: tên dạng, g:[mã dạng câu], k: gặp khi nào, y: giải thích + hình, v: ví dụ từng bước, u: con thử, l: lỗi hay gặp, m: mẹo làm nhanh (chỉ mở khi đạt mức Nâng cao)}], nho: nhớ một câu, hs: trang 🏆 Cách nghĩ (mở khi đạt mức Nâng cao)}
   Hình và khối vẽ bằng giang.js. TIP: câu gợi ý ngắn cho từng dạng câu (thay lời "Mẹo" cũ trong tnc-goc.js). */
(function(){
const {que,tia,doan,cham,nhom,gio,dat,bang,cay,luoi,hang,svg,txt,hinh,vd,thu,ps,choi,xepThu,truot,haiRo,oBam,nho}=window.GI,B=s=>`<b>${s}</b>`,P=s=>`<p>${s}</p>`;
const L={},AB="A Ă Â B C D Đ E Ê G H I K L M N O Ô Ơ P Q R S T U Ư V X Y".split(" ");   /* 29 chữ cái tiếng Việt */
/* Đồ dùng cho các khung tự tay làm: nút bấm, hai thanh so độ dài (thước cố định nên kéo là thấy thanh dài ra, ngắn lại) */
const vong=T=>{let n=0;T.forEach((r,i)=>r.forEach((t,j)=>{if(t)[[0,1],[1,0],[0,-1],[-1,0]].forEach(d=>{if(!(T[i+d[0]]||[])[j+d[1]])n++})}));return n};   /* chu vi hình đã tô, tính bằng cạnh ô */
const cong=A=>A.reduce((a,b)=>a+b,0);
const nut=(x,t,on)=>`<button type="button"${on?' class="on"':""} data-ch="${x}">${t}</button>`,day=(...a)=>`<div class="r">${a.join("")}</div>`;
const thanhSo=(H,mx)=>hinh(svg(300,H.length*44+4,H.map((h,i)=>txt(48,28+i*44,h[0],{a:"end",s:16})+`<rect x="56" y="${6+i*44}" width="${Math.max(2,h[1]/mx*200)}" height="32" rx="5" fill="${["#ff922b","#4c8dff"][i%2]}" fill-opacity=".55" stroke="#1c2147" stroke-width="2"/>`+txt(62+h[1]/mx*200,28+i*44,h[2]||h[1],{a:"start",s:16,c:"#e8590c"})).join("")));

L.cauto={mo:"Mỗi chữ số ở trong một ngôi nhà. Có nhà Trăm, nhà Chục và nhà Đơn vị. Cùng là chữ số 3, nhưng ở nhà nào thì đáng giá khác nhau.",d:[
{t:"Số gồm mấy trăm, mấy chục, mấy đơn vị",g:["n_place","n_value","n_tensones"],k:"đề nói “gồm … trăm … chục … đơn vị” hoặc hỏi giá trị của một chữ số.",
 y:P("Nhìn số 243 bằng que tính nhé:")+que([[2,4,3,"2 trăm · 4 chục · 3 đơn vị"]])+P(`Chữ số 2 ở nhà Trăm nên đáng giá ${B("200")}. Chữ số 4 ở nhà Chục nên đáng giá ${B("40")}. Chữ số 3 ở nhà Đơn vị chỉ đáng giá ${B("3")}.`)
  +choi("Số 43 có 4 thẻ chục và 3 thẻ đơn vị. Bấm thẻ chục để đổi ra 10 đơn vị. Làm sao để có đúng 23 thẻ đơn vị?",{s:()=>({c:4}),
   ve:s=>day(...Array.from({length:4},(x,i)=>nut(i,i<s.c?"1 chục":"10 đơn vị",i>=s.c)),"<b style=\"align-self:center\">và 3 đơn vị</b>"),
   bam:(s,x)=>{s.c+=+x<s.c?-1:1},xem:s=>`${s.c} chục và ${43-s.c*10} đơn vị`,dung:s=>s.c===2},"2 chục và 23 đơn vị vẫn là 20 + 23 = 43. Đổi thẻ thì cách viết khác đi, còn số thì không đổi."),
 v:vd("Số gồm 6 chục và 18 đơn vị là số nào?",["6 chục là 60.","18 đơn vị nhiều quá, gom 10 cái thành 1 chục. Vậy 18 đơn vị là 1 chục và 8 đơn vị.","60 + 18 = <b>78</b>."],que([[0,6,0,"6 chục"],"+",[0,1,8,"18 đơn vị"]])),
 u:thu("Chữ số 7 trong số 572 đáng giá bao nhiêu?",["70","7","700"],"Chữ số 7 ở nhà Chục nên là 7 chục, tức là 70."),
 l:"Thấy 18 đơn vị là viết luôn 18 vào sau số 6 thành 618. Phải đổi 10 đơn vị thành 1 chục trước."},
{t:"So sánh, xếp thứ tự các số",g:["n_order","n_cmpdigit"],k:"đề hỏi số lớn nhất, bé nhất, lớn thứ hai, hoặc tìm chữ số thay vào dấu ?.",
 y:P("So sánh hai số giống như so hai tòa nhà: nhìn từ nhà Trăm trước. Nhà Trăm bằng nhau thì mới nhìn sang nhà Chục, rồi tới nhà Đơn vị.")+bang([["","Trăm","Chục","Đơn vị"],["717","7","*1","7"],["771","7","*7","1"]],{cot:1,chu:"Trăm bằng nhau. Chục: 1 bé hơn 7 nên 717 < 771"}),
 v:vd("Tìm chữ số bé nhất thay vào dấu ? để 9?5 > 935.",["Nhà Trăm cùng là 9, nhà Đơn vị cùng là 5. Vậy chỉ cần nhìn nhà Chục.","Nhà Chục cần ? lớn hơn 3.","Số bé nhất mà lớn hơn 3 là <b>4</b>.","Thử lại: 945 > 935, đúng rồi."]),
 u:thu("Tìm chữ số lớn nhất thay vào dấu ? để 4?8 < 465.",["5","6","7"],"458 < 465 thì đúng. Thử 6 thì 468 lại lớn hơn 465, vì nhà Đơn vị 8 lớn hơn 5."),
 l:"So nhà Đơn vị trước nên nghĩ 318 > 381."},
{t:"Ghép thẻ chữ số thành số lớn nhất, bé nhất",g:["n_form","n_special"],k:"đề cho vài chữ số rồi bảo lập số lớn nhất, bé nhất; hoặc hỏi số lớn nhất, bé nhất có hai chữ số.",
 y:P("Muốn số to thì cho chữ số to nhất vào nhà Trăm. Muốn số nhỏ thì cho chữ số nhỏ nhất vào nhà Trăm.")+P(`Nhưng ${B("số 0 không được đứng đầu")}. Viết 025 thì chỉ là 25 thôi.`)+hinh('<span class="gi-the">7</span><span class="gi-the v">9</span><span class="gi-the x">2</span> &nbsp;→ lớn nhất <b>972</b>, bé nhất <b>279</b>')
  +xepThu("Bấm ba thẻ để ghép thành số bé nhất có ba chữ số.",["4","0","7"],"407. Thẻ 0 bé nhất nhưng không được đứng đầu, nên 0 phải nhường chỗ cho 4 rồi đứng ngay sau.",{dau:[1,2,0],moi:"Trăm, Chục, Đơn vị"}),
 v:vd("Dùng ba thẻ 0, 5, 2, mỗi thẻ một lần. Lập số bé nhất có ba chữ số.",["Nhà Trăm: muốn bé nhất thì chọn 0, nhưng 0 không đứng đầu được. Chọn số bé tiếp theo là 2.","Nhà Chục: bây giờ mới dùng số 0.","Nhà Đơn vị: còn thẻ 5.","Số cần tìm là <b>205</b>."]),
 u:thu("Dùng ba thẻ 0, 6, 7. Số bé nhất có ba chữ số là số nào?",["607","067","670"],"Trăm là 6 (vì 0 không đứng đầu), chục là 0, đơn vị là 7."),
 l:"Quên rằng 98 mới là số lớn nhất có hai chữ số <b>khác nhau</b>. Số 99 có hai chữ số giống nhau."},
{t:"Tìm số bí mật",g:["n_digitsum","n_reverse","n_missdig"],k:"đề cho tổng các chữ số, bảo đổi chỗ hai chữ số, hoặc hỏi chữ số nào còn thiếu.",
 y:P("Vẽ ba ô trống. Biết ô nào thì điền ô đó trước, ô còn lại tính sau.")+bang([["Trăm","Chục","Đơn vị"],["9","*?","1"]],{chu:"Tổng ba chữ số là 15"}),
 v:vd("Số có ba chữ số, trăm là 9, đơn vị là 1, tổng ba chữ số là 15. Đó là số nào?",["Hai ô đã biết cộng lại: 9 + 1 = 10.","Cả ba ô là 15, nên ô chục là 15 − 10 = 5.","Số cần tìm là <b>951</b>."])+P(`Bài ${B("đổi chỗ hai chữ số")}: 52 đổi chỗ thành 25. Số mới bé hơn số cũ 52 − 25 = 27.`),
 u:thu("Số có ba chữ số, trăm là 4, chục là 0, tổng ba chữ số là 11. Đơn vị là mấy?",["7","11","15"],"4 + 0 = 4, còn 11 − 4 = 7. Đó là số 407."),
 l:"Bài “chữ số nào không có trên bảng”: hãy viết 0 1 2 3 4 5 6 7 8 9 ra nháp rồi gạch dần, đừng tìm bằng mắt.",
 m:"Đổi chỗ hai chữ số thì số cũ và số mới luôn hơn kém nhau <b>mấy lần 9</b>. Lấy hai chữ số trừ nhau rồi nhân 9. Ví dụ 52: 5 − 2 = 3, và 3 × 9 = 27, đúng bằng 52 − 25."},
{t:"Đếm xem có bao nhiêu số",g:["n_between","n_oddeven","n_plus8","n_hasdigit"],k:"đề hỏi “từ … đến … có bao nhiêu số”, đếm số chẵn, số lẻ, số có chữ số 5…",
 y:P("Thử với dãy ngắn trước. Từ 3 đến 7 có mấy số? Đếm trên tay: 3, 4, 5, 6, 7 là 5 số.")+tia(2,8,1,[],[3,4,5,6,7])+P(`Lấy 7 − 3 chỉ được 4, thiếu mất chính số 3. Vì vậy phải ${B("cộng thêm 1")}.`)
  +oBam("Bảng này có các số từ 41 đến 60. Tô mọi số có chữ số 5.",[".....",".....",".....","....."],{chu:(i,j)=>41+i*5+j,xem:n=>`Đã tô ${n} số`,dung:(n,T)=>T.every((r,i)=>r.every((t,j)=>t===String(41+i*5+j).includes("5")))},"Có 11 số. Số 45 có chữ số 5 ở nhà Đơn vị, từ 50 đến 59 thì ở nhà Chục. Số 55 có hai chữ số 5 nhưng vẫn chỉ là một số."),
 v:vd("Từ 12 đến 30 có bao nhiêu số (tính cả 12 và 30)?",["Lấy số cuối trừ số đầu: 30 − 12 = 18.","Cộng 1 vì tính cả số đầu: 18 + 1 = <b>19</b> số."])+vd("Từ 20 đến 38 có bao nhiêu số lẻ?",["Viết ra: 21, 23, 25, 27, 29, 31, 33, 35, 37.","Đếm được <b>9</b> số. Dãy ngắn thì viết hết ra là chắc nhất."]),
 u:thu("Có bao nhiêu số lớn hơn 5 và bé hơn 10?",["4","5","6"],"Các số là 6, 7, 8, 9. Không lấy số 5 và số 10."),
 l:"“Lớn hơn 8, bé hơn 32” thì không lấy số 8 và số 32. “Từ 8 đến 32” thì lấy cả hai.",
 m:"Từ 1 đến một số chẵn thì số chẵn và số lẻ <b>bằng nhau, mỗi loại một nửa</b>. Từ 1 đến 20 có 10 số chẵn và 10 số lẻ."},
{t:"Đếm xem phải viết bao nhiêu chữ số",g:["n_digitcount"],k:"đề hỏi viết các số từ … đến … cần bao nhiêu chữ số, đánh số trang sách.",
 y:P(`Số ${B("7")} viết mất 1 chữ số. Số ${B("12")} viết mất 2 chữ số. Vậy chia các số thành hai nhóm rồi đếm từng nhóm.`)+bang([["Nhóm","Có mấy số","Mỗi số","Tất cả"],["1 đến 9","9 số","1 chữ số","9"],["10 đến 16","7 số","2 chữ số","14"]]),
 v:vd("Viết các số từ 1 đến 16 cần bao nhiêu chữ số?",["Từ 1 đến 9 có 9 số, cần 9 chữ số.","Từ 10 đến 16 có 16 − 10 + 1 = 7 số, mỗi số 2 chữ số: 7 × 2 = 14 chữ số.","Tất cả: 9 + 14 = <b>23</b> chữ số."]),
 u:thu("Viết các số từ 1 đến 12 cần bao nhiêu chữ số?",["15","12","24"],"9 chữ số cho 1 đến 9, và 6 chữ số cho 10, 11, 12."),
 l:"Đếm được 16 số rồi trả lời luôn là 16, quên rằng mỗi số có hai chữ số phải viết 2 chữ số.",
 m:"Viết từ 1 đến một số có hai chữ số: lấy số đó <b>gấp đôi rồi bớt 9</b>. Từ 1 đến 16: 16 + 16 = 32, bớt 9 còn 23."}],
 nho:"Kẻ ô Trăm, Chục, Đơn vị ra nháp rồi điền từng chữ số vào đúng ô.",
 hs:P("Bài khó hay cho kết quả rồi hỏi ngược lại. Con bắt đầu từ phần biết chắc nhất.")
 +vd("An viết các số 1, 2, 3… liền nhau, dùng hết 29 chữ số. An viết đến số nào?",["Vì sao bắt đầu từ các số bé? Vì từ 1 đến 9 chắc chắn hết 9 chữ số.","Còn lại 29 − 9 = 20 chữ số. Từ số 10, mỗi số cần 2 chữ số.","20 chữ số viết được 10 số: từ 10 đến 19. An viết đến số <b>19</b>."])
 +vd("Có mười thẻ từ 0 đến 9, rơi mất hai thẻ. Các thẻ còn lại cộng được 34. Hai thẻ mất hơn kém nhau 3. Đó là hai thẻ nào?",["Không đi tìm từng thẻ. Nhìn cả mười thẻ trước: 0 + 1 + 2 + … + 9 = 45.","Hai thẻ mất cộng lại là 45 − 34 = 11.","Tổng 11, hơn kém nhau 3: đó là <b>7 và 4</b>."])
 +thu("Từ 1 đến 30 có mấy số <b>không</b> có chữ số 2?",["18","12","20"],"Đếm số có chữ số 2 dễ hơn: 2, 12 và 20 đến 29, tất cả 12 số. Còn lại 30 − 12 = 18 số.")
 +nho("Phần đề hỏi mà khó đếm thì đếm phần kia, rồi lấy tất cả trừ đi.")};

L.tinhnhanh={mo:"Tính nhanh giống như xếp đồ chơi: tìm những bạn hợp nhau để ghép thành đôi tròn chục, tròn trăm, rồi mới đếm.",d:[
{t:"Ghép đôi cho tròn chục, tròn trăm",g:["c_pair"],k:"đề có nhiều số cộng với nhau và có chữ “tính nhanh”.",
 y:P(`Nhìn ${B("chữ số cuối")}. Hai chữ số cuối cộng lại bằng 10 thì là một đôi: 1 với 9, 2 với 8, 3 với 7, 4 với 6, 5 với 5.`)+hinh('<span class="gi-the v">26</span> <span class="gi-the x">45</span> <span class="gi-the v">74</span> <span class="gi-the x">55</span>',"Vàng đi với vàng, xanh đi với xanh")
  +choi("Bấm hai số để ghép thành một đôi tròn 100. Tìm đủ ba đôi nhé!",{s:()=>({x:[],c:-1}),
   ve:s=>day(...[17,38,25,62,83,75].map((v,i)=>s.x.includes(i)?`<span class="gi-the x" style="align-self:center">${v}</span>`:nut(i,v,s.c===i))),
   bam:(s,x)=>{const D=[17,38,25,62,83,75];x=+x;s.b="";if(s.c<0)s.c=x;else if(s.c===x)s.c=-1;else{const t=D[s.c]+D[x];s.b=`${D[s.c]} + ${D[x]} = ${t}`;if(t===100)s.x.push(s.c,x);s.c=-1}},xem:s=>s.b||"",dung:s=>s.x.length===6},"17 với 83, 38 với 62, 25 với 75. Ba đôi, mỗi đôi 100, nên cả sáu số cộng lại là 300."),
 v:vd("Tính nhanh: 26 + 45 + 74 + 55",["26 và 74 là một đôi (6 với 4): 26 + 74 = 100.","45 và 55 là một đôi (5 với 5): 45 + 55 = 100.","100 + 100 = <b>200</b>."])+vd("Tính nhanh: 1000 − 130 − 70 − 200",["Bớt đi 3 lần thì gom lại bớt một lần cho gọn.","130 + 70 + 200 = 400.","1000 − 400 = <b>600</b>."]),
 u:thu("Trong 39 + 25 + 11 + 5, số 39 ghép đôi với số nào?",["11","25","5"],"9 với 1 là đôi: 39 + 11 = 50."),
 l:"Ghép xong hai đôi mà quên số còn đứng một mình."},
{t:"Số gần tròn: 9, 19, 99, 101…",g:["c_comp","n2_tron"],k:"trong phép tính có số chỉ thiếu hoặc thừa một ít là tròn.",
 y:P("Mua món đồ 19 nghìn, con đưa tờ 20 nghìn cho nhanh rồi nhận lại 1 nghìn. Tính nhanh cũng vậy: cộng số tròn trước, rồi trả lại phần đã thêm.")+tia(60,90,5,[[67,87,"+20","l"],[87,86,"−1","d"]],[])
  +truot("Tính 38 + 27. Kéo để chuyển vài hạt từ rổ 27 sang rổ 38, sao cho có một rổ tròn chục.",{min:0,max:10,dau:0,ve:v=>thanhSo([["Rổ 1",38+v],["Rổ 2",27-v]],50),xem:v=>`${38+v} + ${27-v} = 65`,dung:v=>(38+v)%10===0||(27-v)%10===0},"Có một rổ tròn chục nên cộng nhẩm được ngay. Hạt chỉ chuyển chỗ nên tổng vẫn là 65."),
 v:vd("Tính nhanh: 67 + 19",["19 gần 20, thiếu 1. Mình cộng 20 trước: 67 + 20 = 87.","Đã cộng thừa 1 nên bớt 1: 87 − 1 = <b>86</b>."])+vd("Tính nhanh: 199 + 268",["199 chỉ thiếu 1 là thành 200. Mượn 1 của 268.","199 + 1 = 200, còn 268 − 1 = 267.","200 + 267 = <b>467</b>."])+vd("Tính nhanh: 21 + 18 + 23",["Ba số đều gần 20. Coi như có 3 lần 20: 20 + 20 + 20 = 60.","21 thừa 1, 23 thừa 3, thừa tất cả 4. Còn 18 thiếu 2.","60 + 4 − 2 = <b>62</b>."]),
 u:thu("255 + 99 bằng bao nhiêu?",["354","355","356"],"255 + 100 = 355, bớt 1 còn 354."),
 l:"Phép trừ thì ngược lại: 347 − 99 = 347 − 100 + 1, vì mình bớt thừa mất 1 nên phải trả lại 1."},
{t:"Cộng trừ một dãy dài",g:["c_chain"],k:"phép tính vừa có cộng vừa có trừ.",
 y:P("Đi lần lượt từ trái sang phải, như bước từng viên gạch. Viết kết quả từng bước xuống dưới để khỏi quên.")+hinh('25 <b>+ 25</b> → <span class="gi-the">50</span> <b>− 12</b> → <span class="gi-the">38</span> <b>+ 8</b> → <span class="gi-the x">46</span>'),
 v:vd("Tính: 43 + 64 − 20",["43 + 64 = 107.","107 − 20 = <b>87</b>."]),
 u:thu("Tính: 30 + 15 − 15 + 7",["37","30","67"],"Thêm 15 rồi lại bớt 15 thì như chưa làm gì. Còn 30 + 7 = 37."),
 l:"Làm phép cộng ở cuối trước. Phải đi từ trái sang phải.",
 m:"Thấy một số vừa <b>cộng</b> vừa <b>trừ</b> (như + 18 và − 18) thì gạch cả hai, vì thêm vào rồi lại bớt ra là hết."},
{t:"Cộng các số liền nhau",g:["c_consec"],k:"đề có dãy số liền nhau như 13 + 14 + 15 + 16 + 17.",
 y:P("Ghép số đầu với số cuối, số thứ hai với số gần cuối. Đôi nào cũng bằng nhau!")+hinh(svg(330,96,["13","14","15","16","17"].map((x,i)=>`<circle cx="${40+i*62}" cy="66" r="21" fill="${["#a5c8ff","#ffc078","#ffe066","#ffc078","#a5c8ff"][i]}" stroke="#1c2147" stroke-width="2"/>`+txt(40+i*62,72,x,{s:17})).join("")+'<path d="M40 42Q164 -24 288 42M102 42Q164 8 226 42" fill="none" stroke="#e8590c" stroke-width="3"/>'),"13 + 17 = 30 và 14 + 16 = 30, còn số 15 đứng giữa"),
 v:vd("Tính: 13 + 14 + 15 + 16 + 17",["Đôi thứ nhất: 13 + 17 = 30.","Đôi thứ hai: 14 + 16 = 30.","Còn số 15 ở giữa đứng một mình.","30 + 30 + 15 = <b>75</b>."]),
 u:thu("Tính: 1 + 2 + 3 + 4 + 5",["15","10","20"],"1 + 5 = 6, 2 + 4 = 6, còn 3. Vậy 6 + 6 + 3 = 15."),
 l:"Dãy có 5 số thì có một số ở giữa không có đôi, đừng quên cộng nó.",
 m:"Dãy có <b>số ở giữa</b> thì lấy số ở giữa nhân với số các số. 13 + 14 + 15 + 16 + 17 có 5 số, số giữa là 15: 15 × 5 = 75."},
{t:"Tổng, hiệu thay đổi thế nào",g:["c_sumchange","c_diffchange"],k:"đề không cho hai số, chỉ cho tổng (hoặc hiệu) rồi nói số này tăng, số kia giảm.",
 y:P("Hai bạn bỏ kẹo chung vào một lọ, đó là <b>tổng</b>. Ai bỏ thêm bao nhiêu thì lọ nhiều thêm bấy nhiêu.")+P(`Còn <b>hiệu</b> là phần An hơn Bình. Số bị trừ là phần của An, số trừ là phần của Bình. An được thêm thì An hơn nhiều hơn. ${B("Bình được thêm")} thì An hơn ít đi. Bình bị bớt thì An lại hơn nhiều hơn.`)+doan([["An",[[7,""],[3,"hơn","c"]]],["Bình",[[7,""]]]]),
 v:vd("Hiệu hai số là 35. Số bị trừ giảm 12. Hiệu mới là bao nhiêu?",["Số bị trừ giống như phần của An. An mất 12 thì phần hơn cũng mất 12.","35 − 12 = <b>23</b>."])+vd("Hiệu là 105. Cả hai số cùng tăng 16. Hiệu mới là bao nhiêu?",["An thêm 16, Bình cũng thêm 16.","Phần hơn không thay đổi. Hiệu vẫn là <b>105</b>."]),
 u:thu("Hiệu hai số là 40. Số trừ tăng thêm 5. Hiệu mới là bao nhiêu?",["35","45","40"],"Bình được thêm 5 thì An hơn ít đi 5: 40 − 5 = 35."),
 l:"Số trừ tăng mà hiệu cũng tăng là sai. Bớt đi nhiều hơn thì còn lại ít hơn."}],
 nho:"Trước khi tính, dừng lại nhìn cả dãy số: có đôi nào ghép tròn được không?",
 hs:P("Bài khó không bắt con cộng nhanh hơn. Bài muốn con nhìn ra các số đứng cân nhau.")
 +vd("Năm số liền nhau cộng lại được 60. Số bé nhất là số nào?",["Bắt đầu từ số đứng giữa, vì hai bên cân nhau: bên này kém bao nhiêu thì bên kia hơn bấy nhiêu.","Vậy 60 bằng 5 lần số giữa. Số giữa là 60 : 5 = 12.","Lùi lại hai bước: 11, rồi <b>10</b>.","Thử lại: 10 + 11 + 12 + 13 + 14 = 60, đúng."])
 +vd("Tổng 14 + 15 + 16 + 17 + 18 hơn tổng 11 + 12 + 13 + 14 + 15 bao nhiêu?",["Đừng tính hai tổng. Đặt hai dãy thẳng hàng rồi so từng cặp.","14 hơn 11 là 3, 15 hơn 12 là 3… Cặp nào cũng hơn 3.","Có 5 cặp: 5 × 3 = <b>15</b>."])
 +thu("20 − 19 + 18 − 17 + 16 − 15 bằng mấy?",["3","1","6"],"Ghép từng đôi: 20 − 19 = 1, 18 − 17 = 1, 16 − 15 = 1. Ba đôi là 3.")
 +nho("Nhìn cả dãy trước khi tính: tìm số đứng giữa hoặc tìm các cặp giống nhau.")};

L.timso={mo:"Có một số đang trốn trong ô trống. Muốn tìm bạn ấy, con đi ngược đường về, giống như lần theo dấu chân.",d:[
{t:"Tìm số trong ô trống",g:["c_missing"],k:"phép tính có ô □ cần điền.",
 y:P(`Phép cộng là ${B("phần này + phần kia = cả hai")}. Thiếu một phần thì lấy cả hai bớt đi phần đã biết.`)+doan([["Cả hai",[[9,"90","v"]]],["Hai phần",[[2,"19"],[7,"□","-"]]]]),
 v:vd("19 + □ = 90. Tìm số trong ô.",["Cả hai phần là 90, một phần là 19.","Phần còn lại: 90 − 19 = <b>71</b>.","Thử lại: 19 + 71 = 90, đúng."])+vd("□ − 25 = 48. Tìm số trong ô.",["Có một số kẹo, cho đi 25 viên thì còn 48 viên.","Lấy 25 viên về lại thì được số kẹo lúc đầu: 48 + 25 = <b>73</b>."]),
 u:thu("105 − □ = 55. Số trong ô là số nào?",["50","160","60"],"Có 105, bớt đi bao nhiêu thì còn 55? 105 − 55 = 50."),
 l:"Đề có hai vế như 31 + □ = 72 − 19 thì tính vế đã đủ số trước: 72 − 19 = 53."},
{t:"Đi ngược từ kết quả",g:["c_backward"],k:"đề nói “tớ nghĩ một số, cộng thêm…, rồi trừ…, được…”.",
 y:P("Xem phim tua ngược: người đang đi tới sẽ đi lùi. Tính ngược cũng vậy, <b>cộng thành trừ, trừ thành cộng</b>, và làm từ bước cuối về bước đầu.")+hinh('<span class="gi-the v">?</span> → <b>+ 15</b> → <span class="gi-the">38</span> → <b>− 8</b> → <span class="gi-the x">30</span><br><span class="gi-the v">23</span> ← <b>− 15</b> ← <span class="gi-the">38</span> ← <b>+ 8</b> ← <span class="gi-the x">30</span>')
  +xepThu("Bi nghĩ một số, cộng 6, gấp đôi lên, rồi trừ 4 thì được 20. Xếp các bước đi ngược từ số 20.",["cộng 4","chia đôi","trừ 6"],"20 + 4 = 24, chia đôi được 12, 12 − 6 = 6. Bi nghĩ số 6. Bước Bi làm sau cùng thì con tháo ra đầu tiên.",{dau:[2,0,1],noi:"→",moi:"Bắt đầu từ 20, bấm bước cần làm trước"}),
 v:vd("Lan nghĩ một số, cộng thêm 15 rồi trừ đi 8 thì được 30. Lan nghĩ số nào?",["Vẽ đường đi: ? → cộng 15 → trừ 8 → 30.","Đi ngược. Trước khi trừ 8 thì có 30 + 8 = 38.","Trước khi cộng 15 thì có 38 − 15 = <b>23</b>.","Thử lại: 23 + 15 = 38, 38 − 8 = 30, đúng."]),
 u:thu("Một số gấp đôi lên thì được 24. Số đó là số nào?",["12","48","22"],"Ngược của gấp đôi là chia đôi. 12 + 12 = 24."),
 l:"Đi ngược nhưng lại bắt đầu từ bước đầu tiên. Phải tháo bước <b>cuối cùng</b> ra trước."},
{t:"Biết tổng và biết hơn nhau bao nhiêu",g:["c_sumdiff","c_sumdiff2"],k:"đề cho hai bạn có tất cả bao nhiêu và bạn này hơn bạn kia bao nhiêu.",
 y:P("Vẽ hai thanh. Cất phần hơn đi thì hai thanh dài bằng nhau.")+doan([["Dũng",[[15,"?"],[14,"14","c"]]],["Bình",[[15,"?"]]]],{tong:"44"})
  +truot("An và Bi có 20 viên bi, An hơn Bi 6 viên. Đoán số bi của An rồi kéo thử.",{min:10,max:20,dau:10,ve:v=>thanhSo([["An",v],["Bi",20-v]],20),xem:v=>`An hơn Bi ${v-(20-v)} viên`,dung:v=>v===13},"An 13 viên, Bi 7 viên. Cất 6 viên hơn đi còn 14, mỗi bạn 7 viên, rồi An lấy lại 6 viên."),
 v:vd("Dũng và Bình có 44 viên bi. Dũng hơn Bình 14 viên. Mỗi bạn có mấy viên?",["Cất 14 viên hơn của Dũng đi. Còn lại 44 − 14 = 30 viên.","Lúc này hai bạn bằng nhau, chia đôi: mỗi bạn 15 viên. Vậy Bình có <b>15</b> viên.","Trả lại phần hơn cho Dũng: 15 + 14 = <b>29</b> viên.","Thử lại: 29 + 15 = 44, đúng."]),
 u:thu("Hai bạn có 10 quả, An hơn Bi 2 quả. Bi có mấy quả?",["4","5","6"],"10 − 2 = 8, chia đôi được 4."),
 l:"Tính xong một bạn là dừng. Đọc lại xem đề hỏi bạn nào.",
 m:"Tìm ngay <b>số lớn</b>: lấy tổng cộng hiệu rồi chia đôi. (44 + 14) = 58, chia đôi được 29. Đề nói “An cho Bi 4 viên thì hai bạn bằng nhau” thì chia đôi tổng trước, rồi An lấy lại 4 viên. Tổng 30: chia đôi được 15, An có 15 + 4 = 19."},
{t:"Mỗi hình là một số, thẻ có ba số",g:["c_shapes","c_cards"],k:"đề có ■, ▲, ● hoặc các thẻ số có tổng bằng nhau.",
 y:P("Tìm dòng nào chỉ có <b>một loại hình</b> và làm dòng đó trước. Biết một hình rồi thì mang sang dòng khác.")+hinh("■ + ■ = 12<br>■ + ▲ = 10"),
 v:vd("■ + ■ = 12 và ■ + ▲ = 10. Tìm ▲.",["Dòng đầu chỉ có hình vuông. Hai hình vuông là 12, mỗi hình là 6.","Mang số 6 sang dòng hai: 6 + ▲ = 10.","▲ = 10 − 6 = <b>4</b>."]),
 u:thu("● + ● + ● = 15 và ● + ★ = 12. ★ bằng mấy?",["7","5","3"],"Ba hình tròn là 15 nên ● là 5. ★ là 12 − 5 = 7."),
 l:"Thẻ ba số thì phải lấy tổng trừ <b>cả hai</b> số đã biết."},
{t:"Hình vuông kì diệu",g:["c_magic"],k:"bảng 3 hàng 3 cột, hàng nào, cột nào, đường chéo nào cộng lại cũng bằng nhau.",
 y:P("Tìm một hàng, cột hoặc đường chéo đã <b>đủ ba số</b>. Cộng lại là biết tổng chung. Sau đó tìm chỗ nào chỉ thiếu một số để điền.")+bang([["8","3",""],["","*5",""],["x","7",""]],{hd:0,chu:"Cột giữa đã đủ: 3 + 5 + 7 = 15"}),
 v:vd("Nhìn bảng trên. Tìm x.",["Cột giữa đủ số: 3 + 5 + 7 = 15. Vậy tổng chung là 15.","x nằm trên đường chéo có số 5 và ô góc trên bên phải. Ô góc đó còn trống, tìm nó trước.","Hàng đầu có 8 và 3, ô góc là 15 − 8 − 3 = 4.","Đường chéo có 4, 5, x: x = 15 − 4 − 5 = <b>6</b>."]),
 u:thu("Tổng chung là 15. Một hàng có 4 và 9, còn thiếu số nào?",["2","5","13"],"15 − 4 − 9 = 2."),
 l:"Điền bừa ô nào cũng được. Phải tìm hàng chỉ còn thiếu đúng một số.",
 m:"Tổng chung luôn bằng <b>số ở giữa nhân 3</b>. Số giữa là 7 thì tổng chung là 21, không cần tìm hàng đủ số nữa."},
{t:"Điền dấu cộng hay dấu trừ",g:["n2_dau"],k:"đề cho các số và kết quả, bắt điền dấu + hoặc −.",
 y:P("Nhìn kết quả trước. Kết quả <b>bé hơn</b> số đầu thì chắc chắn có dấu trừ. Kết quả <b>lớn hơn</b> thì chắc chắn có dấu cộng.")
  +choi("Bấm vào dấu để đổi cộng thành trừ, sao cho kết quả bằng 8.",{s:()=>({d:[1,1,1]}),
   ve:s=>day(...[9,5,3,1].map((v,i)=>(i?nut(i-1,s.d[i-1]>0?"+":"−",s.d[i-1]<0):"")+`<b style="align-self:center;font-size:1.3em">${v}</b>`)),
   bam:(s,x)=>{s.d[x]*=-1},xem:s=>`Kết quả là ${String(9+5*s.d[0]+3*s.d[1]+s.d[2])}`,dung:s=>9+5*s.d[0]+3*s.d[1]+s.d[2]===8},"9 − 5 + 3 + 1 = 8. Cộng hết được 18, thừa 10. Đổi + 5 thành − 5 thì mất đi hai lần 5, vừa đúng 10."),
 v:vd("Điền dấu: 24 ☐ 20 ☐ 4 = 0",["Kết quả là 0, bé hơn 24 rất nhiều. Vậy thử trừ.","24 − 20 = 4. Còn lại 4 và cần ra 0.","4 − 4 = 0. Vậy điền <b>−</b> và <b>−</b>."]),
 u:thu("Điền dấu: 10 ☐ 5 ☐ 3 = 12",["+ và −","− và +","+ và +"],"10 + 5 = 15, 15 − 3 = 12."),
 l:"Điền xong mà không tính lại từ trái sang phải."}],
 nho:"Tìm được số rồi thì thay vào ô trống tính lại. Đúng kết quả đề cho là yên tâm.",
 hs:P("Bài khó có nhiều ô trống cùng lúc. Con tìm cách bỏ bớt ô trống đi cho nhẹ.")
 +vd("Thẻ thứ nhất có 8, 5, ★. Thẻ thứ hai có 6, ★, □. Hai thẻ có tổng bằng nhau. □ là số nào?",["Không biết ★ là mấy, nhưng thẻ nào cũng có ★. Gạch cả hai ngôi sao đi thì hai thẻ vẫn bằng nhau.","Còn lại: 8 + 5 = 6 + □, tức là 13 = 6 + □.","□ = 13 − 6 = <b>7</b>."])
 +vd("Điền dấu: 8 ☐ 4 ☐ 3 ☐ 2 = 9",["Bắt đầu bằng cách cộng hết: 8 + 4 + 3 + 2 = 17. Thừa 17 − 9 = 8.","Đổi + thành − trước một số thì mất đi hai lần số đó. Cần mất 8, vậy đổi dấu trước số 4.","8 <b>−</b> 4 <b>+</b> 3 <b>+</b> 2 = 9, đúng."])
 +thu("9 ☐ 3 ☐ 2 ☐ 1 = 11, chỉ có một dấu trừ. Dấu trừ đứng trước số nào?",["số 2","số 3","số 1"],"Cộng hết được 15, thừa 4. Một nửa của 4 là 2: 9 + 3 − 2 + 1 = 11.")
 +nho("Có gì giống nhau ở hai bên thì gạch đi. Thừa bao nhiêu thì chia đôi phần thừa.")};

L.quyluat={mo:"Dãy số giống như một điệu nhảy: bước nào cũng theo nhịp. Tìm ra nhịp là đoán được bước tiếp theo.",d:[
{t:"Dãy tăng đều hoặc giảm đều",g:["p_arith"],k:"đề hỏi số tiếp theo của một dãy số.",
 y:P("Viết <b>bước nhảy</b> giữa hai số đứng cạnh nhau. Bước nào cũng giống nhau thì cứ nhảy tiếp như thế.")+tia(3,23,4,[[3,7,"+4"],[7,11,"+4"],[11,15,"+4"],[15,19,"+4","l"]],[]),
 v:vd("Số tiếp theo của dãy 9, 10, 12, 15, 19, 24 là số nào?",["Viết bước nhảy: +1, +2, +3, +4, +5.","Bước nhảy mỗi lần dài thêm 1. Bước tiếp theo là +6.","24 + 6 = <b>30</b>."]),
 u:thu("Số tiếp theo của dãy 62, 54, 46, 38 là số nào?",["30","32","28"],"Mỗi bước lùi 8: 38 − 8 = 30."),
 l:"Mới nhìn hai số đầu đã trả lời. Phải xem hết các bước nhảy, vì có dãy nhảy +1, +6, +1, +6.",
 m:"Hỏi số ở xa thì khỏi viết cả dãy. Dãy 4, 7, 10, 13… hỏi số thứ 10: từ số thứ 1 đến số thứ 10 chỉ có <b>9 bước nhảy</b>. 4 + 9 × 3 = 31."},
{t:"Dãy gấp đôi, dãy cộng hai số trước",g:["p_mult"],k:"các số lớn lên rất nhanh, bước nhảy không đều.",
 y:P("Bước nhảy không đều thì thử hai câu hỏi:")+P("① Số sau có <b>gấp đôi</b> số trước không? Ví dụ 3, 6, 12, 24.")+P("② Số sau có bằng <b>hai số trước cộng lại</b> không? Ví dụ 3, 7, 10, 17: 3 + 7 = 10, 7 + 10 = 17.")+P("Đề nói tuần sau bằng <b>một nửa</b> tuần trước thì cứ chia đôi dần. Ví dụ 40, 20, 10."),
 v:vd("Số tiếp theo của dãy 1, 3, 7, 15, 31 là số nào?",["Thử gấp đôi: 1 + 1 = 2, thêm 1 nữa là 3. Gấp đôi 3 là 6, thêm 1 là 7. Đúng nhịp rồi!","Nhịp là gấp đôi rồi thêm 1.","31 + 31 = 62, thêm 1 là <b>63</b>."]),
 u:thu("Số tiếp theo của dãy 2, 5, 7, 12, 19 là số nào?",["31","26","24"],"Không gấp đôi. Thử cộng hai số trước: 2 + 5 = 7, 5 + 7 = 12, 7 + 12 = 19. Vậy 12 + 19 = 31."),
 l:"Tìm được nhịp ở hai số đầu mà không thử tiếp với các số sau."},
{t:"Dãy chữ cái",g:["p_letters"],k:"đề cho vài chữ cái cách nhau đều đều, hỏi chữ tiếp theo.",
 y:P("Viết bảng chữ cái tiếng Việt ra nháp rồi lấy bút nhảy trên bảng. Nhớ gọi đủ các bạn đội mũ, có râu: Ă, Â, Đ, Ê, Ô, Ơ, Ư.")
  +oBam("Bắt đầu từ Â, mỗi lần nhảy 4 bước. Tô 5 chữ tiếp theo.",["..#....",".......",".......",".......",".______"],{chu:(i,j)=>AB[i*7+j],xem:n=>`Đã tô ${n-1} chữ`,dung:(n,T)=>n===6&&[6,10,14,18,22].every(k=>T[Math.floor(k/7)][k%7])},"Â, Đ, H, M, Ơ, S. Không đếm chữ đang đứng, chỉ đếm số lần nhảy."),
 v:vd("Chữ tiếp theo của dãy A, B, Đ, G là chữ nào?",["Từ A đến B: Ă, Â, B là 3 bước.","Từ B đến Đ: C, D, Đ cũng 3 bước. Từ Đ đến G: E, Ê, G cũng 3 bước.","Từ G đi 3 bước: H, I, <b>K</b>."]),
 u:thu("Chữ tiếp theo của dãy E, G, I, L là chữ nào?",["N","M","O"],"Mỗi lần nhảy 2 bước: từ L đi tới M, rồi N."),
 l:"Viết thiếu Ă, Â, Đ, Ê, hoặc viết thêm F, J, W, Z. Bảng chữ cái tiếng Việt không có bốn chữ này.",
 m:"Bước nhảy có thể <b>xen kẽ</b>. Dãy B, C, Đ, E, G nhảy +1, +2, +1, +2. Bước tiếp theo là +1 nên chữ tiếp theo là H."},
{t:"Dãy lặp lại: hạt thứ mấy màu gì",g:["p_cycle"],k:"các màu, các hình lặp đi lặp lại.",
 y:P("Khoanh từng <b>nhóm</b> giống nhau. Hết một nhóm thì bắt đầu lại từ đầu.")+hang("🔴🔵🟡🔴🔵🟡🔴🔵🟡🔴".match(/./gu),{g:38,nhom:[[1,3],[4,6],[7,9]]})
  +choi("Vòng tay lặp lại theo nhóm đỏ, đỏ, xanh, vàng. Xâu tiếp cho đến hạt thứ 10.",{s:()=>({x:[]}),
   ve:s=>{const X=["🔴","🔴","🔵","🟡","🔴",...s.x];return `<div class="r" style="font-size:24px;gap:4px">${X.map(c=>`<span>${c}</span>`).join("")}</div>`+day(nut("🔴","🔴"),nut("🔵","🔵"),nut("🟡","🟡"),nut("bo","Tháo ra 1 hạt"))},
   bam:(s,x)=>{x==="bo"?s.x.pop():s.x.length<5&&s.x.push(x)},xem:s=>{const k=s.x.findIndex((c,i)=>c!==["🔴","🔵","🟡","🔴","🔴"][i]);return k<0?`Đã có ${5+s.x.length} hạt`:`Hạt thứ ${6+k} chưa đúng nhịp, tháo ra nhé`},dung:s=>s.x.join("")==="🔴🔵🟡🔴🔴"},"Hạt thứ 8 màu vàng là vừa hết hai nhóm. Vì thế hạt thứ 9 và thứ 10 giống hạt thứ 1 và thứ 2: đều màu đỏ."),
 v:vd("Hạt xâu theo thứ tự đỏ, xanh, vàng, đỏ, xanh, vàng… Hạt thứ 11 màu gì?",["Mỗi nhóm có 3 hạt.","3 nhóm là 9 hạt. Hạt thứ 9 là vàng, vừa hết nhóm.","Hạt thứ 10 bắt đầu lại: đỏ. Hạt thứ 11: <b>xanh</b>."]),
 u:thu("Dãy ⭐🌙⭐🌙⭐🌙… Hình thứ 9 là hình gì?",["⭐","🌙"],"Nhóm có 2 hình. 8 hình là vừa hết 4 nhóm, hình thứ 9 bắt đầu lại là ⭐."),
 l:"Đếm nhầm số hạt trong một nhóm. Hãy khoanh hai nhóm đầu để chắc chắn.",
 m:"Lấy số thứ tự <b>chia cho số hạt của nhóm</b> rồi nhìn số dư. Hạt thứ 47, nhóm 4 hạt: 47 = 11 nhóm và dư 3, vậy giống hạt thứ 3. Không dư thì giống hạt cuối nhóm."},
{t:"Đếm một chữ trong dãy lặp lại",g:["p_cyclecount","p_cyclecount2"],k:"đề hỏi trong 20 chữ đầu tiên có bao nhiêu chữ Q.",
 y:P("Đếm trong <b>một nhóm</b> trước, rồi xem có mấy nhóm, cuối cùng nhìn các chữ còn lẻ.")+hang("PQQPQQPQ".split(""),{nhom:[[1,3],[4,6]],chu:"2 nhóm đủ, còn lẻ P và Q"}),
 v:vd("Dãy PQQPQQ… Trong 20 chữ đầu tiên có bao nhiêu chữ Q?",["Một nhóm PQQ có 3 chữ, trong đó có 2 chữ Q.","6 nhóm là 18 chữ, có 6 × 2 = 12 chữ Q.","Còn lẻ 2 chữ là P, Q, thêm 1 chữ Q.","Tất cả: 12 + 1 = <b>13</b> chữ Q."]),
 u:thu("Dãy ABBABB… Trong 7 chữ đầu có mấy chữ B?",["4","5","2"],"2 nhóm có 4 chữ B, chữ thứ 7 là A nên không thêm."),
 l:"Đếm các nhóm đủ rồi quên mấy chữ lẻ ở cuối."},
{t:"Xếp que diêm thành hình",g:["p_sticks"],k:"hình 1, hình 2, hình 3 dùng nhiều que dần; hỏi hình 5, hình 7.",
 y:P("Hình sau chỉ là hình trước <b>thêm vài que</b>. Tìm xem mỗi lần thêm mấy que.")+hinh(svg(330,86,[1,2,3].map((n,k)=>{const x=[10,90,210][k];let s=`<path d="M${x} 20v36" stroke="#e8590c" stroke-width="5" stroke-linecap="round"/>`;for(let i=0;i<n;i++)s+=`<path d="M${x+4+i*36} 18h28M${x+4+i*36} 58h28M${x+36+i*36} 20v36" stroke="#2f6fe4" stroke-width="5" stroke-linecap="round"/>`;return s+txt(x+n*18,80,["4 que","7 que","10 que"][k],{s:14})}).join("")),"Mỗi hình thêm 3 que màu xanh")
  +truot("Con có đúng 19 que. Đoán xem xếp được mấy ô vuông liền nhau, rồi kéo thử.",{min:1,max:8,dau:1,ve:v=>{let s='<path d="M8 10v30" stroke="#e8590c" stroke-width="5" stroke-linecap="round"/>';for(let i=0;i<v;i++)s+=`<path d="M${12+i*34} 8h26M${12+i*34} 42h26M${42+i*34} 10v30" stroke="#2f6fe4" stroke-width="5" stroke-linecap="round"/>`;return hinh(svg(290,50,s))},xem:v=>`${v} ô vuông: ${1+3*v} que`,dung:v=>v===6},"6 ô vuông. Que cam đầu tiên chỉ có 1, còn lại 18 que, cứ 3 que là thêm một ô."),
 v:vd("Hình 1 có 5 que, hình 2 có 8 que, hình 3 có 11 que. Hình 4 có mấy que?",["Mỗi hình thêm 8 − 5 = 3 que.","Hình 4 là hình 3 thêm 3 que: 11 + 3 = <b>14</b> que."]),
 u:thu("Hình 1 có 4 que, mỗi hình sau thêm 3 que. Hình 3 có mấy que?",["10","12","7"],"4, rồi 7, rồi 10."),
 l:"Hỏi hình 5 mà cộng thêm 5 lần. Từ hình 1 đến hình 5 chỉ có 4 lần thêm.",
 m:"Hình ở xa thì khỏi viết từng hình: lấy hình 1 rồi cộng <b>(số thứ tự bớt 1) lần</b> phần thêm. Hình 7: 5 + 6 × 3 = 23."}],
 nho:"Viết bước nhảy ở dưới dãy, khoanh nhóm ở trên dãy. Nhìn thấy nhịp rồi mới trả lời.",
 hs:P("Hạt ở xa quá thì không vẽ hết được. Con nhảy từng nhóm cho nhanh.")
 +vd("Hạt xâu theo nhóm đỏ, đỏ, xanh, vàng, lặp lại mãi. Hạt đỏ thứ 9 đứng ở vị trí thứ mấy?",["Bắt đầu từ một nhóm: 4 hạt, có 2 hạt đỏ.","Đếm theo hạt đỏ: 4 nhóm có 8 hạt đỏ, tất cả 4 × 4 = 16 hạt.","Hạt đỏ thứ 9 mở đầu nhóm tiếp theo, nên đứng thứ 16 + 1 = <b>17</b>."])
 +vd("Viết liền HOAHOAHOA… Từ chữ thứ 8 đến chữ thứ 15 có mấy chữ O?",["Đoạn ở giữa khó đếm. Đếm từ đầu đến chữ thứ 15 trước: 5 nhóm, có 5 chữ O.","Bớt phần không hỏi. Từ chữ thứ 1 đến chữ thứ 7 là 2 nhóm và chữ H, có 2 chữ O.","5 − 2 = <b>3</b> chữ O."])
 +thu("Hạt xâu đỏ, xanh, xanh, lặp lại mãi. Trong 30 hạt đầu, hạt xanh nhiều hơn hạt đỏ mấy hạt?",["10","20","1"],"Mỗi nhóm 3 hạt thì xanh hơn đỏ 1. 30 hạt có 10 nhóm nên hơn 10.")
 +nho("Hiểu rõ một nhóm, rồi mới nhảy qua nhiều nhóm. Cuối cùng nhìn phần còn lẻ.")};

L.honkem={mo:"Hai bạn chơi bi. Khi một bạn cho bạn kia 1 viên, có hai điều xảy ra cùng lúc: một bạn bớt 1, một bạn thêm 1.",d:[
{t:"Ai nhiều hơn, ai ít hơn",g:["w_chain","n2_hon"],k:"đề có “nhiều hơn”, “ít hơn”, “nặng hơn”, “nhẹ hơn”.",
 y:P("Đọc xong thì vẽ hai thanh. Bạn nào nhiều hơn thì thanh dài hơn. Nhìn hình là biết cộng hay trừ.")+doan([["Cừu",[[16,""],[7,"7 kg","c"]],"23 kg"],["Dê",[[16,"?"]]]])
  +xepThu("Chó nặng hơn Thỏ 5 kg. Thỏ nặng hơn Mèo 3 kg. Gà nhẹ hơn Mèo 1 kg. Xếp từ nặng nhất đến nhẹ nhất.",["🐶 Chó","🐰 Thỏ","🐱 Mèo","🐔 Gà"],"Thỏ và Mèo là hai nhịp cầu. Đi hết cầu từ Chó đến Gà: 5 + 3 + 1 = 9, vậy Chó nặng hơn Gà 9 kg.",{dau:[2,0,3,1],noi:"›"}),
 v:vd("Con cừu nặng 23 kg, nặng hơn con dê 7 kg. Con dê nặng bao nhiêu?",["Cừu nặng hơn nên thanh của dê ngắn hơn.","Dê: 23 − 7 = <b>16 kg</b>."])+vd("Minh có 56 quả táo. Minh cho em trai 10 quả thì vẫn còn hơn Thảo 11 quả. Thảo có mấy quả?",["Sau khi cho, Minh còn 56 − 10 = 46 quả.","46 quả này nhiều hơn của Thảo 11 quả.","Thảo: 46 − 11 = <b>35</b> quả."]),
 u:thu("An có 12 cái kẹo, nhiều hơn Bi 4 cái. Bi có mấy cái?",["8","16","12"],"An nhiều hơn, vậy Bi ít hơn: 12 − 4 = 8."),
 l:"Cứ thấy chữ “nhiều hơn” là cộng. Phải hỏi: <b>ai</b> nhiều hơn?"},
{t:"Cho bạn để hai bên bằng nhau",g:["w_give","n2_cho"],k:"đề hỏi phải cho, phải chuyển bao nhiêu để bằng nhau.",
 y:P("An hơn Bi 6 viên. Nếu An cho cả 6 viên thì Bi lại nhiều hơn! Vậy chỉ cho <b>một nửa</b> phần hơn thôi.")+doan([["An",[[5,""],[3,"3 giữ lại","c"],[3,"3 cho Bi","l"]]],["Bi",[[5,""],[3,"","-"]]]],"Phần hơn chia đôi, mỗi bạn một nửa")
  +truot("An có 14 viên, Bi có 6 viên. Đoán xem An cho Bi mấy viên thì bằng nhau, rồi kéo thử.",{min:0,max:8,dau:0,ve:v=>thanhSo([["An",14-v],["Bi",6+v]],16),xem:v=>`An cho ${v} viên: ${8-2*v>0?`An còn hơn ${8-2*v}`:8-2*v<0?`Bi hơn lại ${2*v-8}`:"bằng nhau"}`,dung:v=>v===4},"Hơn 8 viên mà chỉ cần cho 4. Mỗi viên chuyển đi thì An bớt 1, Bi thêm 1, nên khoảng cách ngắn đi 2."),
 v:vd("Ngọc có 45 thẻ, Tùng có 27 thẻ. Ngọc cho Tùng mấy thẻ để bằng nhau?",["Ngọc hơn Tùng: 45 − 27 = 18 thẻ.","Chia đôi phần hơn: 9 và 9. Ngọc cho Tùng <b>9</b> thẻ.","Thử lại: Ngọc còn 36, Tùng có 36, bằng nhau."])+vd("Hộp 1 hơn hộp 2 là 19 hạt. Chuyển mấy hạt để hộp 2 hơn hộp 1 là 3 hạt?",["Mỗi hạt chuyển đi thì khoảng cách thay đổi 2.","Phải xóa 19 hạt hơn, rồi thêm 3 hạt hơn cho hộp 2: thay đổi 19 + 3 = 22.","Chia đôi: chuyển <b>11</b> hạt."]),
 u:thu("Mai có 10 bông hoa, Lan có 4 bông. Mai cho Lan mấy bông thì bằng nhau?",["3","6","2"],"Hơn 6 bông, chia đôi được 3. Mai còn 7, Lan có 7."),
 l:"Cho cả phần hơn. Hãy thử lại: cho xong hai bạn có bằng nhau không?"},
{t:"Biết đã cho, hỏi lúc đầu",g:["w_give2"],k:"đề nói “An cho Bi 5 viên thì …”, hỏi lúc đầu An hơn bao nhiêu.",
 y:P("Làm ngược lại: cho <b>trả lại</b> số bi đã cho. An lấy lại 5, Bi mất 5, khoảng cách thay đổi 5 + 5 = 10."),
 v:vd("Linh cho Khoa 10 thẻ, sau đó Linh vẫn hơn Khoa 5 thẻ. Lúc đầu Linh hơn Khoa mấy thẻ?",["Linh lấy lại 10 thẻ thì Linh hơn thêm 10.","Khoa trả đi 10 thẻ thì Linh hơn thêm 10 nữa.","Lúc đầu Linh hơn: 5 + 10 + 10 = <b>25</b> thẻ."]),
 u:thu("Mai cho Lan 5 bông thì hai bạn bằng nhau. Lúc đầu Mai hơn Lan mấy bông?",["10","5","15"],"Mai bớt 5, Lan thêm 5 mới bằng nhau. Vậy hơn 5 + 5 = 10."),
 l:"Chỉ cộng một lần số đã cho. Nhớ rằng có hai bạn cùng thay đổi.",
 m:"Đếm nhanh: <b>gấp đôi số đã cho</b>, rồi cộng phần vẫn còn hơn (hoặc trừ phần bạn kia hơn lại). Đề cho cả tổng: hai bạn có 30 viên, An cho Bi 5 viên thì Bi hơn An 4 viên. Lúc đó An có 30 − 4 = 26, chia đôi được 13. Lúc đầu An có 13 + 5 = 18 viên."},
{t:"Bớt cho các nhóm bằng nhau",g:["w_remove"],k:"đề chỉ cho bớt đi, không được thêm.",
 y:P("Chỉ được bớt thì mọi nhóm phải xuống bằng nhóm <b>ít nhất</b>. Nhóm ít nhất đứng yên.")+doan([["Nhóm 1",[[5,"5"],[4,"bớt 4","-"]]],["Nhóm 2",[[5,"5","l"]]],["Nhóm 3",[[5,"5"],[5,"bớt 5","-"]]]]),
 v:vd("Ba nhóm có 9, 5, 10 viên. Bớt ít nhất mấy viên để ba nhóm bằng nhau?",["Nhóm ít nhất có 5 viên, giữ nguyên.","Nhóm 9 viên bớt 4. Nhóm 10 viên bớt 5.","Tất cả bớt: 4 + 5 = <b>9</b> viên."]),
 u:thu("Ba đĩa có 9, 6 và 7 quả. Chỉ được bớt, bớt ít nhất mấy quả để bằng nhau?",["4","6","3"],"Đĩa 6 quả đứng yên. Bớt 3 ở đĩa 9 và bớt 1 ở đĩa 7: 3 + 1 = 4."),
 l:"Tìm được còn 5 viên mỗi nhóm rồi trả lời 5. Đề hỏi số viên <b>phải bớt</b>."},
{t:"Đuổi kịp nhau sau mấy tuần",g:["w_catch"],k:"hai nhóm cùng thêm người mỗi tuần, hỏi khi nào bằng nhau.",
 y:P("Bạn gái ít hơn nhưng mỗi tuần thêm nhiều hơn, nên <b>khoảng cách ngắn dần</b>. Cứ kẻ bảng từng tuần là thấy.")+bang([["Tuần","0","1","2","3","4"],["Trai","9","10","11","12","*13"],["Gái","5","7","9","11","*13"]],{cot:1})
  +choi("Lọ đỏ có 3 viên, mỗi ngày thêm 4. Lọ xanh có 12 viên, mỗi ngày thêm 1. Đoán xem mấy ngày thì bằng nhau, rồi bấm thử.",{s:()=>({n:0}),
   ve:s=>thanhSo([["Đỏ",3+4*s.n],["Xanh",12+s.n]],24)+day(nut("-","Lùi 1 ngày"),nut("+","Thêm 1 ngày")),bam:(s,x)=>{s.n=Math.max(0,Math.min(5,s.n+(x==="+"?1:-1)))},xem:s=>`Sau ${s.n} ngày, hai lọ cách nhau ${Math.abs(9-3*s.n)} viên`,dung:s=>s.n===3},"Sau 3 ngày, mỗi lọ có 15 viên. Lúc đầu cách nhau 9, mỗi ngày ngắn đi 3, nên cần 3 ngày."),
 v:vd("Có 9 bạn trai, 5 bạn gái. Mỗi tuần thêm 1 trai, 2 gái. Khi bằng nhau thì có tất cả bao nhiêu bạn?",["Lúc đầu trai hơn gái: 9 − 5 = 4 bạn.","Mỗi tuần khoảng cách ngắn đi 1. Sau 4 tuần thì bằng nhau.","Lúc đó trai: 9 + 4 = 13, gái cũng 13.","Tất cả: 13 + 13 = <b>26</b> bạn."]),
 u:thu("Khoảng cách là 6, mỗi tuần ngắn đi 2. Sau mấy tuần thì bằng nhau?",["3","4","6"],"6, còn 4, còn 2, còn 0: đúng 3 tuần."),
 l:"Tìm ra số tuần rồi quên trả lời câu hỏi: đề hỏi tất cả bao nhiêu bạn."},
{t:"Gấp mấy lần: chia thành các phần",g:["w_ratio"],k:"đề cho tổng và nói số này gấp mấy lần số kia.",
 y:P("Vẽ bạn ít là <b>1 ô</b>. Bạn gấp 2 lần là <b>2 ô</b>. Đếm tất cả mấy ô rồi chia đều.")+doan([["Lọ 1",[[1,"7"],[1,"7"]]],["Lọ 2",[[1,"7","c"]]]],{tong:"21"}),
 v:vd("Hai lọ có 21 cúc áo. Lọ 1 gấp 2 lần lọ 2. Lọ 1 có mấy cúc?",["Lọ 2 là 1 ô, lọ 1 là 2 ô. Tất cả 3 ô.","3 ô là 21 cúc, vậy 1 ô là 21 : 3 = 7 cúc.","Lọ 1 có 2 ô: 7 × 2 = <b>14</b> cúc."]),
 u:thu("Hai bạn có 12 viên, An gấp 2 lần Bi. Bi có mấy viên?",["4","6","8"],"Tất cả 3 ô là 12, một ô là 4."),
 l:"Gấp 2 lần rồi lại chia đôi tổng. Phải đếm đủ 3 ô.",
 m:"Đề nói “thêm 3 cúc vào lọ 1 thì lọ 1 gấp 2 lần lọ 2”: <b>cộng 3 vào tổng trước</b>, chia ô, cuối cùng bớt 3 ở lọ 1. Hai lọ có 18 cúc: 18 + 3 = 21, chia 3 ô được 7. Lọ 1 lúc đầu có 14 − 3 = 11 cúc."}],
 nho:"Vẽ hai thanh ra nháp. Nhìn hình rồi mới chọn cộng hay trừ.",
 hs:P("Bài khó có nhiều bạn cùng thay đổi. Con hãy nhìn khoảng cách hoặc nhìn tất cả gộp lại.")
 +vd("An 20 viên bi, Bi 8 viên. Mỗi ngày An cho Bi 2 viên. Sau mấy ngày hai bạn bằng nhau?",["Bắt đầu từ khoảng cách: 20 − 8 = 12 viên.","Mỗi ngày An bớt 2, Bi thêm 2, nên khoảng cách ngắn đi 4, không phải 2.","12 bớt dần 4: còn 8, còn 4, còn 0. Vậy là <b>3</b> ngày.","Thử lại: An 20 − 6 = 14, Bi 8 + 6 = 14."])
 +vd("Cân từng đôi: An và Bi 50 kg, Bi và Chi 46 kg, An và Chi 48 kg. Chi nặng mấy ki-lô-gam?",["Cộng cả ba lần cân: 50 + 46 + 48 = 144. Bạn nào cũng lên cân 2 lần.","Vậy ba bạn nặng một nửa của 144, là 72 kg.","Bỏ An và Bi ra: 72 − 50 = <b>22 kg</b>."])
 +thu("Lọ A có 30 viên, mỗi ngày bớt 4. Lọ B có 10 viên, mỗi ngày thêm 1. Mấy ngày thì bằng nhau?",["4","5","7"],"Cách nhau 20, mỗi ngày ngắn đi 4 + 1 = 5. 20 : 5 = 4 ngày, mỗi lọ 14 viên.")
 +nho("Nhiều thứ thay đổi thì theo dõi một thứ thôi: khoảng cách giữa hai bên.")};

L.tuoi={mo:"Mỗi năm qua đi, ai cũng thêm 1 tuổi. Anh lớn thêm thì em cũng lớn thêm. Vì vậy em không bao giờ đuổi kịp anh!",d:[
{t:"Tuổi của một người năm trước, năm sau",g:["n2_tuoi2"],k:"đề có “năm nay”, “mấy năm nữa”, “mấy năm trước”.",
 y:P("Vẽ đường thời gian. Đi về phía trước thì <b>cộng</b>, đi về phía sau (ngày xưa) thì <b>trừ</b>.")+tia(5,13,1,[[8,12,"4 năm nữa","l"],[8,6,"2 năm trước","d"]],[8])
  +xepThu("Năm nay Nam 8 tuổi. Xếp các lúc này từ xưa đến sau.",["Lúc Nam 5 tuổi","Năm ngoái","Năm nay","2 năm nữa","Lúc Nam 12 tuổi"],"Nam lần lượt 5, 7, 8, 10, 12 tuổi. Quay về năm trước thì bớt tuổi, đi tới năm sau thì thêm tuổi.",{dau:[3,0,4,2,1]}),
 v:vd("2 năm nữa Nam 10 tuổi. Mai kém Nam 3 tuổi. Năm nay Mai mấy tuổi?",["Đưa về năm nay trước. Nam năm nay: 10 − 2 = 8 tuổi.","Mai kém Nam 3 tuổi: 8 − 3 = <b>5</b> tuổi."]),
 u:thu("3 năm trước Lan 5 tuổi. Năm nay Lan mấy tuổi?",["8","2","5"],"Từ hồi đó đến nay Lan thêm 3 tuổi: 5 + 3 = 8."),
 l:"Thấy “trước” là trừ ngay. Hỏi lại: con đang tính tuổi của lúc nào?"},
{t:"Hơn kém nhau mấy tuổi thì mãi như thế",g:["n2_tuoi"],k:"đề hỏi nhiều năm nữa anh hơn em bao nhiêu, hoặc khi em bằng tuổi anh bây giờ.",
 y:P("Hai thanh cùng dài thêm một đoạn bằng nhau, nên <b>phần hơn không đổi</b>.")+doan([["Anh",[[10,"10 tuổi"],[4,"+ 4","l"]]],["Em",[[6,"6 tuổi"],[4,"+ 4","l"],[4,"hơn 4","-"]]]])
  +truot("Em 3 tuổi, anh 10 tuổi. Đoán xem mấy năm nữa tuổi anh gấp đôi tuổi em, rồi kéo thử.",{min:0,max:10,dau:0,ve:v=>thanhSo([["Anh",10+v],["Em",3+v]],22),xem:v=>`${v} năm nữa: anh ${10+v} tuổi, em ${3+v} tuổi`,dung:v=>v===4},"Em 7 tuổi, anh 14 tuổi. Anh luôn hơn em 7 tuổi, nên anh gấp đôi em đúng lúc tuổi em bằng phần hơn đó."),
 v:vd("Em 6 tuổi, anh 10 tuổi. Khi em bằng tuổi anh hiện nay thì anh mấy tuổi?",["Anh hơn em 10 − 6 = 4 tuổi. Phần hơn này không bao giờ đổi.","Lúc em 10 tuổi, anh vẫn hơn 4 tuổi.","Anh: 10 + 4 = <b>14</b> tuổi."])+vd("Bố hơn Nam 28 tuổi. 3 năm trước bố 32 tuổi. Năm nay Nam mấy tuổi?",["Tính tuổi bố năm nay: 32 + 3 = 35 tuổi.","Năm nay bố vẫn hơn Nam 28 tuổi: 35 − 28 = <b>7</b> tuổi."]),
 u:thu("Chị hơn em 3 tuổi. 10 năm nữa chị hơn em mấy tuổi?",["3","13","10"],"Hai chị em cùng thêm 10 tuổi nên vẫn hơn 3."),
 l:"Nghĩ rằng nhiều năm sau thì hơn nhau nhiều hơn."},
{t:"Tổng số tuổi của cả nhà",g:["w_age"],k:"đề hỏi tổng số tuổi của mấy người sau vài năm.",
 y:P("Sau 1 năm, <b>mỗi người</b> thêm 1 tuổi. Nhà có 4 người thì cả nhà thêm 4 tuổi.")+nhom([3,3,3,3],"🎂","4 bạn, mỗi bạn thêm 3 tuổi: 3 + 3 + 3 + 3 = 12"),
 v:vd("Tổng số tuổi của 4 bạn là 27. Sau 3 năm nữa tổng là bao nhiêu?",["Mỗi bạn thêm 3 tuổi, 4 bạn thêm 3 + 3 + 3 + 3 = 12 tuổi.","27 + 12 = <b>39</b> tuổi."])+vd("Hoa 6 tuổi, Lan 8 tuổi, Mai 7 tuổi. Khi Hoa bằng tuổi Lan hiện nay thì tổng số tuổi của ba bạn là bao nhiêu?",["Hoa từ 6 lên 8 tuổi: phải đợi 2 năm.","Tổng hiện nay: 6 + 8 + 7 = 21 tuổi.","Ba bạn, mỗi bạn thêm 2 tuổi: 2 + 2 + 2 = 6 tuổi.","21 + 6 = <b>27</b> tuổi."]),
 u:thu("Tổng tuổi hai mẹ con là 40. Sau 3 năm nữa tổng là bao nhiêu?",["46","43","49"],"Hai người, mỗi người thêm 3: 40 + 6 = 46."),
 l:"Chỉ cộng 3 một lần mà quên có nhiều người."}],
 nho:"Ai cũng thêm tuổi như nhau, nên hơn kém nhau bao nhiêu thì mãi mãi vẫn thế.",
 hs:P("Bài tuổi khó đến đâu cũng có một điều đứng yên: phần hơn kém nhau.")
 +vd("Anh 13 tuổi, em 5 tuổi. Mấy năm nữa tuổi anh gấp đôi tuổi em?",["Bắt đầu từ điều không đổi: anh luôn hơn em 13 − 5 = 8 tuổi.","Anh gấp đôi em nghĩa là vẽ em 1 ô, anh 2 ô. Phần hơn đúng bằng 1 ô, là tuổi em.","Vậy lúc đó em 8 tuổi. Còn 8 − 5 = <b>3</b> năm nữa.","Thử lại: anh 16, em 8, đúng là gấp đôi."])
 +vd("Bố, mẹ và Nam năm nay có tổng số tuổi là 70. Mấy năm nữa tổng là 82?",["Tổng phải tăng 82 − 70 = 12 tuổi.","Mỗi năm có 3 người thêm tuổi, nên tổng tăng 3, không phải 1.","12 : 3 = <b>4</b> năm nữa."])
 +thu("Năm nay chị Hà 8 tuổi, em Bi 3 tuổi. 5 năm trước, tổng số tuổi của hai chị em là mấy?",["3","1","11"],"5 năm trước Hà 8 − 5 = 3 tuổi. Lúc đó em Bi chưa ra đời, nên chỉ tính tuổi của Hà.")
 +nho("Tìm điều không đổi trước. Rồi hỏi: lúc đó, mọi người đã ra đời hết chưa?")};

L.thoigian={mo:"Một giờ có 60 phút. Đi hết 60 phút thì sang giờ mới, giống như đi hết một vòng sân.",d:[
{t:"Từ lúc này đến lúc kia là bao lâu",g:["w_dur"],k:"đề cho giờ bắt đầu và giờ kết thúc, hỏi hết bao nhiêu phút.",
 y:P("Đi qua <b>giờ tròn</b> như đi qua một cây cầu. Từ 6 giờ 40 đến 7 giờ, rồi từ 7 giờ đi tiếp.")+gio([[6,40,"6 giờ 40"],[7,0,"7 giờ"],[7,10,"7 giờ 10"]],"20 phút rồi 10 phút nữa"),
 v:vd("Lan phải đến trường lúc 6 giờ 40 nhưng 7 giờ 10 mới đến. Lan muộn bao nhiêu phút?",["Từ 6 giờ 40 đến 7 giờ: 60 − 40 = 20 phút.","Từ 7 giờ đến 7 giờ 10: 10 phút.","Tất cả: 20 + 10 = <b>30 phút</b>."]),
 u:thu("Từ 8 giờ 50 đến 9 giờ 15 là bao nhiêu phút?",["25","65","35"],"10 phút đến 9 giờ, rồi 15 phút nữa."),
 l:"Lấy 15 − 50 rồi không trừ được. Hãy đi qua giờ tròn.",
 m:"Đổi 1 giờ thành 60 phút cho dễ trừ: 7 giờ 10 cũng là 6 giờ 70 phút. Từ 6 giờ 40 đến 6 giờ 70 là 70 − 40 = 30 phút."},
{t:"Mấy giờ bắt đầu, mấy giờ xong",g:["w_clock"],k:"đề cho một giờ và cho biết làm trong bao lâu.",
 y:P("Tính <b>giờ</b> trước, <b>phút</b> sau. Phút đủ 60 thì đổi thành 1 giờ. Hỏi lúc bắt đầu thì đi lùi.")
  +truot("Phim bắt đầu lúc 7 giờ 40 phút, dài 35 phút. Kéo kim đến lúc hết phim.",{min:0,max:60,buoc:5,dau:0,ve:v=>gio([[v<20?7:8,(40+v)%60]]),xem:v=>`Đồng hồ chỉ ${v<20?7:8} giờ ${(40+v)%60?(40+v)%60+" phút":"đúng"}`,dung:v=>v===35},"8 giờ 15 phút. Đi 20 phút thì tới 8 giờ, còn 35 − 20 = 15 phút nữa."),
 v:vd("Hội chợ bắt đầu lúc 2 giờ 30 phút, kéo dài 3 giờ 45 phút. Mấy giờ xong?",["Cộng giờ trước: 2 giờ 30 thêm 3 giờ là 5 giờ 30.","Cộng phút: 30 + 45 = 75 phút.","75 phút là 1 giờ và 15 phút.","5 giờ thêm 1 giờ 15 phút là <b>6 giờ 15 phút</b>."],gio([[2,30,"bắt đầu"],[5,30,"thêm 3 giờ"],[6,15,"xong"]]))+vd("Buổi diễn bắt đầu lúc 9 giờ. Phải đến nơi sớm nửa giờ. Đi bộ mất 15 phút. Phải rời nhà lúc mấy giờ?",["Đi lùi từng bước. Nửa giờ là 30 phút.","Lùi 30 phút từ 9 giờ: phải có mặt lúc 8 giờ 30 phút.","Lùi thêm 15 phút: rời nhà lúc <b>8 giờ 15 phút</b>."]),
 u:thu("Trận bóng bắt đầu lúc 6 giờ 50 phút, kéo dài 30 phút. Mấy giờ hết trận?",["7 giờ 20","6 giờ 80","7 giờ 30"],"50 + 30 = 80 phút, tức là 1 giờ và 20 phút. 6 giờ thêm 1 giờ 20 phút."),
 l:"Để nguyên 5 giờ 75 phút. Không có giờ nào như thế, phải đổi 60 phút thành 1 giờ."},
{t:"Nhiều việc nối nhau, có giờ nghỉ",g:["w_clock2"],k:"đề kể làm việc này, nghỉ, rồi làm việc khác.",
 y:P("Xếp các việc thành một đoàn tàu. <b>Toa nghỉ cũng là một toa</b>, đừng bỏ quên.")+doan([["",[[20,"Toán 20"],[5,"5","v"],[15,"Đọc 15","l"]]]],"Toa vàng là 5 phút nghỉ"),
 v:vd("Tùng bắt đầu lúc 3 giờ 45. Làm Toán 20 phút, nghỉ 5 phút, đọc sách 15 phút. Mấy giờ xong?",["Cộng hết các toa: 20 + 5 + 15 = 40 phút.","Từ 3 giờ 45 đến 4 giờ là 15 phút.","Còn 40 − 15 = 25 phút nữa.","Xong lúc <b>4 giờ 25 phút</b>."]),
 u:thu("Có 3 tiết học, giữa hai tiết nghỉ một lần. Có mấy lần nghỉ?",["2","3","4"],"Học, nghỉ, học, nghỉ, học: chỉ 2 lần nghỉ."),
 l:"3 tiết mà tính 3 lần nghỉ. Nghỉ nằm <b>ở giữa</b> các tiết nên ít hơn 1."},
{t:"Hôm đó là thứ mấy",g:["w_cal"],k:"đề hỏi mấy ngày nữa là thứ mấy, hoặc Chủ nhật thứ ba là ngày nào.",
 y:P("Cứ <b>7 ngày</b> là quay lại đúng thứ cũ. Trên tờ lịch, các ngày cùng một cột thì cùng thứ, hơn nhau 7.")+bang([["T2","T3","T4","T5","T6","T7","CN"],["*1","2","3","4","5","6","7"],["*8","9","10","11","12","13","14"],["*15","16","17","18","19","20","21"]],{chu:"1, 8, 15 đều là thứ Hai"})
  +oBam("Tờ lịch này mất hàng ghi tên thứ. Ngày 1 là thứ Tư. Tô tất cả các ngày Chủ nhật.",["__.....",".......",".......",".......",".....__"],{chu:(i,j)=>i*7+j-1,xem:n=>`Đã tô ${n} ngày`,dung:(n,T)=>n===4&&[0,1,2,3].every(i=>T[i][6])},"5, 12, 19, 26. Chỉ cần đếm từ thứ Tư đến Chủ nhật đầu tiên, rồi cứ thêm 7 vì cùng một cột."),
 v:vd("Hôm nay thứ Hai. 9 ngày nữa là thứ mấy?",["7 ngày nữa lại là thứ Hai.","Còn 9 − 7 = 2 ngày.","Từ thứ Hai đi 2 ngày: thứ Ba, <b>thứ Tư</b>."]),
 u:thu("Chủ nhật đầu tiên là ngày 7. Chủ nhật tiếp theo là ngày mấy?",["14","8","21"],"Thêm đúng 7 ngày: 7 + 7 = 14."),
 l:"Đếm cả hôm nay là ngày thứ nhất. “1 ngày nữa” là ngày mai."},
{t:"Đi sang tháng khác",g:["w_cal2"],k:"ngày đầu ở tháng này, ngày hỏi ở tháng sau.",
 y:P("Đi qua hai đoạn: đi đến <b>hết tháng này</b>, rồi đi tiếp vào tháng sau.")+P("Nắm tay lại để nhớ số ngày của tháng: chỗ xương nhô lên là tháng 31 ngày (1, 3, 5, 7, 8, 10, 12), chỗ lõm là tháng 30 ngày. Riêng tháng 2 có 28 hoặc 29 ngày."),
 v:vd("Ngày 27 tháng 4 là thứ Sáu. Ngày 6 tháng 5 là thứ mấy?",["Tháng 4 có 30 ngày. Từ 27 đến 30 là 3 ngày.","Đi tiếp 6 ngày vào tháng 5. Tất cả 3 + 6 = 9 ngày.","9 ngày là 1 tuần và 2 ngày.","Từ thứ Sáu đi 2 ngày: thứ Bảy, <b>Chủ nhật</b>."]),
 u:thu("Ngày 29 tháng 4 là thứ Hai. Ngày 3 tháng 5 là thứ mấy?",["thứ Sáu","thứ Năm","thứ Bảy"],"Tháng 4 có 30 ngày: đi 1 ngày hết tháng, rồi 3 ngày nữa. Từ thứ Hai đi 4 ngày là thứ Sáu."),
 l:"Nghĩ tháng nào cũng có 30 ngày."}],
 nho:"Giờ thì dừng ở giờ tròn. Ngày thì bỏ đi từng tuần 7 ngày.",
 hs:P("Bài lịch khó thường giấu mất hôm nay là thứ mấy. Con không cần biết điều đó vẫn làm được.")
 +vd("5 ngày trước là thứ Ba. Hỏi 10 ngày nữa là thứ mấy?",["Bắt đầu ngay từ thứ Ba đã biết, đi một mạch, không cần dừng ở hôm nay.","Từ ngày đó đến 10 ngày nữa là 5 + 10 = 15 ngày.","15 ngày là 2 tuần và 1 ngày. Hai tuần thì về đúng thứ Ba.","Thêm 1 ngày: <b>thứ Tư</b>."])
 +vd("Trong một tháng có ba ngày Chủ nhật đều là ngày chẵn. Ngày 20 của tháng đó là thứ mấy?",["Hai Chủ nhật liền nhau hơn nhau 7 ngày, nên một chẵn một lẻ xen kẽ.","Ba Chủ nhật chẵn cách nhau 14 ngày. Cả tháng chỉ xếp vừa: ngày 2, 16, 30.","Ngày 16 là Chủ nhật. Đi thêm 4 ngày đến ngày 20: <b>thứ Năm</b>."])
 +thu("Tháng Một có 31 ngày. Ngày 3 là thứ Sáu. Thứ Sáu cuối cùng của tháng là ngày mấy?",["31","24","30"],"Cứ thêm 7: 3, 10, 17, 24, 31. Ngày 31 vẫn còn trong tháng.")
 +nho("Bỏ hết các tuần 7 ngày đi, chỉ nhìn mấy ngày còn lẻ.")};

L.doluong={mo:"Muốn so hai sợi dây, một sợi đo bằng mét, một sợi đo bằng đề-xi-mét, thì phải đổi về cùng một loại đơn vị, giống như phải nói cùng một thứ tiếng.",d:[
{t:"Đổi đơn vị rồi mới tính",g:["w_units","n2_do"],k:"trong đề có hai đơn vị khác nhau: m và cm, dm và cm, lít và ml.",
 y:bang([["Đổi","Bằng"],["1 m","10 dm = 100 cm"],["1 dm","10 cm"],["1 lít","1000 ml"],["1 kg","1000 g"]])+P("Gang tay người lớn dài khoảng 2 dm. Bề ngang ngón tay út của con khoảng 1 cm.")
  +xepThu("Xếp các sợi dây từ ngắn nhất đến dài nhất.",["8 cm","1 dm","25 cm","3 dm","1 m"],"Đổi hết ra xăng-ti-mét: 8, 10, 25, 30, 100. Số 1 bé nhất nhưng 1 m lại dài nhất, vì đơn vị mét lớn hơn.",{dau:[4,2,0,3,1]}),
 v:vd("Dây thứ nhất dài 3 m, dây thứ hai dài 20 dm. Dây nào dài hơn, dài hơn bao nhiêu xăng-ti-mét?",["Đổi hết ra cm: 3 m = 300 cm.","20 dm = 200 cm.","Dây thứ nhất dài hơn: 300 − 200 = <b>100 cm</b>."]),
 u:thu("9 dm 4 cm bằng bao nhiêu xăng-ti-mét?",["94","13","904"],"9 dm là 90 cm, thêm 4 cm là 94 cm."),
 l:"Cộng luôn 1 m với 66 cm thành 67. Phải đổi 1 m = 100 cm trước."},
{t:"Đi mua hàng, nhận tiền thừa",g:["n2_tien","w_money"],k:"đề có giá tiền và tờ tiền đưa cho cô bán hàng.",
 y:P("Tờ tiền con đưa gồm hai phần: <b>tiền mua hàng</b> và <b>tiền cô trả lại</b>.")+doan([["Tiền đưa",[[20,"20 nghìn","v"]]],["Gồm",[[13,"mua 13"],[7,"trả lại ?","-"]]]])
  +choi("Lấy đúng 18 nghìn đồng, dùng ít tờ tiền nhất.",{s:()=>({x:[]}),
   ve:s=>`<div class="r ro">${s.x.length?s.x.map((v,i)=>nut("b"+i,v+" nghìn",1)).join(""):"<small>Bấm tờ tiền bên dưới để lấy, bấm lần nữa để trả lại</small>"}</div>`+day(...[1,2,5,10].map(v=>nut(v,v+" nghìn"))),
   bam:(s,x)=>{x[0]==="b"?s.x.splice(+x.slice(1),1):s.x.length<9&&s.x.push(+x)},xem:s=>{const t=s.x.reduce((a,b)=>a+b,0);return s.x.length?`${s.x.length} tờ, được ${t} nghìn đồng${t===18&&s.x.length>4?". Đủ tiền rồi, có cách nào ít tờ hơn không?":""}`:""},dung:s=>s.x.length===4&&s.x.reduce((a,b)=>a+b,0)===18},"10 + 5 + 2 + 1 = 18, chỉ 4 tờ. Lấy tờ to nhất trước thì phần còn thiếu ít đi nhanh nhất."),
 v:vd("Mua bút 6 nghìn và tẩy 4 nghìn, đưa tờ 20 nghìn. Được trả lại bao nhiêu?",["Cộng tiền mua trước: 6 + 4 = 10 nghìn đồng.","Trả lại: 20 − 10 = <b>10 nghìn đồng</b>."])+vd("Lấy đúng 12 nghìn đồng bằng tờ 2 nghìn và tờ 5 nghìn. Có mấy cách?",["Không dùng tờ 5 nghìn: 6 tờ 2 nghìn là 12. Được.","Dùng 1 tờ 5 nghìn: còn 7 nghìn, không lấy được bằng tờ 2 nghìn.","Dùng 2 tờ 5 nghìn: còn 2 nghìn, lấy 1 tờ 2 nghìn. Được.","Có <b>2</b> cách."]),
 u:thu("Mua 2 quyển vở, mỗi quyển 6 nghìn, đưa tờ 20 nghìn. Được trả lại mấy nghìn?",["8","14","12"],"Hai quyển là 6 + 6 = 12 nghìn. 20 − 12 = 8."),
 l:"Mua 3 cây bút mà chỉ tính tiền 1 cây.",
 m:"Không cần trừ, hãy <b>đếm thêm</b> như cô bán hàng: giá 13 nghìn, đếm thêm 7 nghìn là đủ 20 nghìn. Tiền thừa là 7 nghìn."},
{t:"Bài toán nhiều bước",g:["w_steps"],k:"đề kể một câu chuyện dài: được thêm, cho đi, bán, ăn…",
 y:P("Đọc đến đâu, ghi dấu đến đó. Được thêm, nhập thêm thì ghi <b>+</b>. Cho đi, bán, ăn thì ghi <b>−</b>."),
 v:vd("Cửa hàng có 82 bút chì. Sáng bán 10, chiều bán 17, rồi nhập thêm 25. Bây giờ có bao nhiêu?",["Ghi dấu: 82, − 10, − 17, + 25.","82 − 10 = 72.","72 − 17 = 55.","55 + 25 = <b>80</b> bút chì."]),
 u:thu("Hà có 20 nhãn dán, cho em 5 cái, mẹ mua thêm 10 cái. Hà có mấy cái?",["25","15","35"],"20 − 5 = 15, rồi 15 + 10 = 25."),
 l:"“Mỗi bạn ăn 6 cái” và có 2 bạn thì phải bớt 12 cái, không phải 6."},
{t:"Sợi dây có nút thắt",g:["g_rope"],k:"các sợi dây nhìn dài bằng nhau nhưng có sợi bị thắt nút.",
 y:P("Mỗi nút thắt <b>giấu đi một khúc dây</b>. Tháo nút ra thì dây dài thêm. Dây càng nhiều nút thì thật ra càng dài.")+hinh(svg(300,110,[0,1,3].map((n,i)=>{let s=`<path d="M20 ${22+i*34}H280" stroke="${["#4c8dff","#ff922b","#40c057"][i]}" stroke-width="7" stroke-linecap="round"/>`;for(let k=0;k<n;k++)s+=`<circle cx="${80+k*70}" cy="${22+i*34}" r="10" fill="none" stroke="${["","#e8590c","#2b8a3e"][i]}" stroke-width="6"/>`;return s}).join("")),"Dây xanh lá có 3 nút nên thật ra dài nhất"),
 v:vd("Ba dây trông bằng nhau. Dây A không có nút, dây B có 2 nút, dây C có 1 nút. Xếp từ ngắn đến dài.",["Ít nút nhất là A: ngắn nhất.","Rồi đến C có 1 nút.","B có 2 nút: dài nhất. Thứ tự: <b>A, C, B</b>."]),
 u:thu("Thắt 3 nút thì dây ngắn đi 12 cm. Thắt 5 nút như thế thì dây ngắn đi mấy xăng-ti-mét?",["20","14","17"],"Mỗi nút giấu 12 : 3 = 4 cm. 5 nút giấu 5 × 4 = 20 cm."),
 l:"Thấy có nút tưởng là dây ngắn đi."}],
 nho:"Thấy hai đơn vị khác nhau thì đổi trước, tính sau.",
 hs:P("Bài khó không cho sẵn một nút hay một cái bút là bao nhiêu. Con so hai lần để tự tìm ra.")
 +vd("Sợi dây dài 50 cm. Thắt 3 nút thì còn 38 cm. Nếu thắt 5 nút như thế thì dây còn bao nhiêu xăng-ti-mét?",["Bắt đầu từ phần bị mất: 50 − 38 = 12 cm. Ba nút đã giấu 12 cm.","Vậy một nút giấu 12 : 3 = 4 cm.","5 nút giấu 5 × 4 = 20 cm. Dây còn 50 − 20 = <b>30 cm</b>."])
 +vd("Mua 2 bút và 1 vở hết 17 nghìn. Mua 1 bút và 1 vở hết 12 nghìn. Một quyển vở giá bao nhiêu?",["Đặt hai lần mua cạnh nhau. Chúng chỉ khác nhau đúng 1 cái bút.","Vậy 1 bút giá 17 − 12 = 5 nghìn đồng.","Vở giá 12 − 5 = <b>7 nghìn đồng</b>."])
 +thu("Hai dây dài bằng nhau. Dây A thắt 2 nút, dây B thắt 5 nút, mỗi nút mất 4 cm. Bây giờ dây A dài hơn dây B mấy xăng-ti-mét?",["12","20","28"],"Dây B nhiều hơn 5 − 2 = 3 nút. 3 nút mất thêm 3 × 4 = 12 cm.")
 +nho("Hai lần khác nhau ở chỗ nào thì bắt đầu từ chỗ đó.")};

L.nhanchia={mo:"Phép nhân là cách cộng nhanh những nhóm bằng nhau. Phép chia là cách chia đều cho công bằng.",d:[
{t:"Các nhóm bằng nhau",g:["m_groups"],k:"đề có chữ “mỗi”: mỗi hộp 5 cái, có 4 hộp.",
 y:P("4 hộp, mỗi hộp 5 cái: 5 + 5 + 5 + 5 = 20. Viết gọn là <b>5 × 4 = 20</b>.")+cham(4,5,"4 hàng, mỗi hàng 5"),
 v:vd("6 con mèo có bao nhiêu <b>đôi</b> chân?",["“Đôi” nghĩa là 2 cái.","Mỗi con mèo có 4 chân, tức là 2 đôi chân.","6 con: 2 × 6 = <b>12</b> đôi chân."])+vd("Tích ba số là 40. Hai số là 5 và 2. Số thứ ba là số nào?",["Nhân hai số đã biết: 5 × 2 = 10.","10 nhân mấy thì được 40? Đó là <b>4</b>."]),
 u:thu("4 con mèo có mấy <b>đôi</b> tai?",["4","8","2"],"Mỗi con mèo có 2 tai, tức là 1 đôi. 4 con có 4 đôi tai."),
 l:"Lấy 3 + 5 = 8. Có chữ “mỗi” thì là nhiều nhóm bằng nhau, phải nhân.",
 m:"Nhân với 5 thì lấy <b>một nửa của nhân 10</b>. Tính 8 × 5: 8 × 10 = 80, một nửa của 80 là 40."},
{t:"Đếm chân các con vật",g:["m_legs"],k:"trang trại có gà, chó, nhện…, hỏi có bao nhiêu chân.",
 y:bang([["Con vật","Số chân"],["🐔 gà, vịt, chim, vẹt","2"],["🐶 chó, mèo, bò, rùa","4"],["🕷️ nhện","8"]])+P("Tính chân của từng loại trước, rồi cộng lại.")
  +truot("Có 8 con vừa gà vừa thỏ, tất cả 22 chân. Kéo để đổi dần gà thành thỏ cho đủ chân.",{min:0,max:8,dau:0,ve:v=>`<div class="r" style="font-size:26px;gap:4px">${Array.from({length:8},(x,i)=>`<span>${i<v?"🐰":"🐔"}</span>`).join("")}</div>`,xem:v=>`${v} thỏ, ${8-v} gà: ${16+2*v} chân`,dung:v=>v===3},"3 thỏ và 5 gà. Mỗi lần đổi 1 gà thành 1 thỏ thì thêm 2 chân. 8 gà có 16 chân, thiếu 6 chân, nên đổi 3 lần."),
 v:vd("Có 2 con vẹt và 4 con mèo. Có tất cả bao nhiêu chân?",["Vẹt: 2 × 2 = 4 chân.","Mèo: 4 × 4 = 16 chân.","Tất cả: 4 + 16 = <b>20</b> chân."])+vd("Có 6 con gà và một số con bò, tất cả 48 chân. Có mấy con bò?",["Chân gà: 2 × 6 = 12.","Chân bò: 48 − 12 = 36.","Cứ 4 chân là 1 con bò: 36 : 4 = <b>9</b> con."]),
 u:thu("Có 5 con gà và một số con thỏ, tất cả 22 chân. Có mấy con thỏ?",["3","12","4"],"Chân gà: 2 × 5 = 10. Chân thỏ: 22 − 10 = 12. Cứ 4 chân là 1 con: 12 : 4 = 3."),
 l:"Cộng số con vật mà quên đổi ra số chân."},
{t:"Chia đều và phần còn lại",g:["m_share"],k:"chia kẹo cho các bạn, có thể còn thừa.",
 y:P("Nhớ câu này: <b>phần đã chia + phần còn thừa = lúc đầu</b>.")+nhom([2,2,2,2,2,4],"🍬","5 bạn mỗi bạn 2 viên, còn thừa 4 viên"),
 v:vd("Linh chia kẹo cho 5 bạn, mỗi bạn 2 viên thì còn 4 viên. Lúc đầu có mấy viên?",["Đã chia: 2 × 5 = 10 viên.","Cộng phần thừa: 10 + 4 = <b>14</b> viên."]),
 u:thu("Có 20 viên kẹo, chia mỗi bạn 3 viên thì còn thừa 2 viên. Có mấy bạn?",["6","7","5"],"Đã chia 20 − 2 = 18 viên. Mỗi bạn 3 viên: 18 : 3 = 6 bạn."),
 l:"Tìm được phần đã chia rồi quên cộng phần thừa."},
{t:"Đóng túi, đóng hộp",g:["m_pack"],k:"xếp kẹo vào túi, hỏi được mấy túi đầy hoặc cần thêm mấy viên.",
 y:P("Xếp đầy từng túi một. Phần cuối cùng không đủ một túi là <b>phần dư</b>.")+nhom([5,5,5,2],"🍬","3 túi đầy, dư 2 viên. Túi cuối còn thiếu 3 viên"),
 v:vd("Có 71 viên kẹo, mỗi túi 10 viên. Đóng được mấy túi đầy?",["7 túi là 70 viên, vẫn đủ.","8 túi là 80 viên, không đủ.","Đóng được <b>7</b> túi đầy, thừa 1 viên."])+vd("Có 96 viên, mỗi gói 5 viên. Cần thêm mấy viên để gói cuối đầy?",["Các gói đầy có 95 viên, gói cuối mới có 1 viên.","Gói cuối còn thiếu 5 − 1 = <b>4</b> viên."]),
 u:thu("Có 13 viên, mỗi túi 5 viên. Được mấy túi đầy?",["2","3","4"],"2 túi là 10 viên, còn 3 viên không đủ một túi."),
 l:"Hỏi “túi đầy” thì không tính túi còn dở."},
{t:"Chở hết mọi người cần mấy chuyến",g:["w_trips"],k:"thuyền có 8 chỗ, có 29 bạn chờ, hỏi ít nhất mấy chuyến.",
 y:P("Giống đóng túi, nhưng có một điều khác: <b>không được bỏ ai lại</b>. Còn vài bạn vẫn phải thêm một chuyến.")+nhom([5,5,5,2],"🙂","Nhóm cuối chỉ có 2 bạn vẫn cần một chuyến"),
 v:vd("Có 17 bạn, mỗi thuyền chở 5 bạn. Cần ít nhất mấy chuyến?",["3 chuyến chở được 15 bạn.","Còn 2 bạn, phải thêm 1 chuyến.","Cần <b>4</b> chuyến."])+vd("Thuyền có 8 chỗ, 29 bạn đang chờ. Chuyến đầu chỉ chở đúng 2 bạn. Cần ít nhất tất cả mấy chuyến?",["Sau chuyến đầu còn 29 − 2 = 27 bạn.","3 chuyến đầy chở được 24 bạn, còn 3 bạn, thêm 1 chuyến: 4 chuyến.","Cộng cả chuyến đầu: 4 + 1 = <b>5</b> chuyến."]),
 u:thu("9 bạn, mỗi xe chở 4 bạn. Cần ít nhất mấy xe?",["3","2","4"],"2 xe chở 8 bạn, còn 1 bạn cần thêm 1 xe."),
 l:"Có 17 bạn mà trả lời 3 chuyến, để 2 bạn đứng lại trên bờ."},
{t:"Đổi vỏ lấy kẹo",g:["m_exchange"],k:"cứ mấy vỏ đổi được 1 viên kẹo hoặc 1 cây kem.",
 y:P("Ăn viên kẹo đổi được thì <b>lại có thêm vỏ</b>. Vì vậy đổi tiếp được nữa. Kẻ bảng theo dõi số vỏ.")
  +choi("Con ăn 7 viên kẹo nên có 7 vỏ. Cứ 3 vỏ đổi 1 viên. Đoán xem đổi thêm được mấy viên, rồi bấm đổi đến khi hết đổi được.",{s:()=>({v:7,a:0}),
   ve:s=>`<div class="r" style="font-size:24px;gap:4px">${"🍬".repeat(s.v).match(/./gu).map(c=>`<span>${c}</span>`).join("")}</div>`+day(nut("d","Đổi 3 vỏ lấy 1 viên, ăn luôn")),bam:s=>{if(s.v>2){s.v-=2;s.a++}},xem:s=>`Đang có ${s.v} vỏ, đã đổi được ${s.a} viên`,dung:s=>s.v<3},"Đổi thêm được 3 viên. Trả 3 vỏ nhưng ăn xong lại có 1 vỏ, nên mỗi lần đổi chỉ mất 2 vỏ."),
 v:vd("Có 11 viên kẹo, cứ 4 vỏ đổi 1 viên. Ăn được nhiều nhất mấy viên?",["Ăn 11 viên, có 11 vỏ.","Đổi 8 vỏ được 2 viên, còn 3 vỏ. Ăn 2 viên thêm 2 vỏ, có 5 vỏ.","Đổi 4 vỏ được 1 viên, còn 1 vỏ. Ăn xong có 2 vỏ, không đủ đổi.","Tất cả: 11 + 2 + 1 = <b>14</b> viên."],bang([["Lần","Ăn","Số vỏ đang có"],["1","11","11"],["2","2","3 + 2 = 5"],["3","1","1 + 1 = 2"]])),
 u:thu("Cứ 5 vỏ chai đổi 1 cây kem. Có 17 vỏ thì đổi được mấy cây?",["3","4","5"],"3 cây hết 15 vỏ, còn 2 vỏ không đủ. Kem không có vỏ chai nên dừng ở đây."),
 l:"Đổi một lần rồi dừng, quên rằng kẹo mới cũng có vỏ."}],
 nho:"Thấy chữ “mỗi” thì vẽ các nhóm bằng nhau. Còn dư thì đọc lại xem đề hỏi gì.",
 hs:P("Bài khó hay hỏi “nhiều nhất” và “ít nhất”. Con thử làm cho đầy hết, rồi xem thừa thiếu.")
 +vd("Mỗi thuyền chở được 5 bạn. Cả đoàn phải đi ít nhất 4 chuyến mới hết. Đoàn có ít nhất mấy bạn?",["Thử với 3 chuyến đầy: 3 × 5 = 15 bạn. Nếu chỉ có 15 bạn thì 3 chuyến là đủ rồi.","Phải cần chuyến thứ 4, tức là còn thừa ít nhất 1 bạn.","15 + 1 = <b>16</b> bạn. Còn nhiều nhất thì 4 chuyến đều đầy, là 20 bạn."])
 +vd("Có 7 con vừa gà vừa thỏ, tất cả 20 chân. Có mấy con thỏ?",["Giả vờ cả 7 con đều là gà: 7 × 2 = 14 chân. Thiếu 20 − 14 = 6 chân.","Đổi 1 gà thành 1 thỏ thì thêm 2 chân. Thiếu 6 chân nên đổi 3 lần.","Có <b>3</b> con thỏ. Thử lại: 3 × 4 + 4 × 2 = 20."])
 +thu("Thuyền có 4 chỗ, bác lái ngồi 1 chỗ. Có 10 bạn qua sông. Cần ít nhất mấy chuyến?",["4","3","5"],"Mỗi chuyến chỉ chở 3 bạn. 3 chuyến được 9 bạn, còn 1 bạn nữa nên cần 4 chuyến.")
 +nho("Giả vờ mọi thứ đều đầy hoặc đều giống nhau, rồi sửa phần thừa thiếu.")};

L.khoangcach={mo:"Xòe một bàn tay ra: có 5 ngón tay nhưng chỉ có 4 kẽ tay. Số ngón hơn số kẽ 1. Cả chuyên đề này chỉ cần nhớ bàn tay của con!",d:[
{t:"Trồng cây trên đường: có mấy cây",g:["n2_cay"],k:"đề cho đường dài bao nhiêu, cứ mấy mét một cây, hỏi có mấy cây.",
 y:P("Cây là ngón tay, <b>khoảng cách</b> là kẽ tay. Lúc nào cũng đếm khoảng trước. Đường 20 m, cứ 5 m một cây thì có 4 khoảng.")+cay(4,{d:"5 m",chu:"Trồng ở cả hai đầu: 4 khoảng, 5 cây"})+cay(4,{dau:0,cuoi:0,d:"5 m",chu:"Không trồng ở hai đầu: 4 khoảng, 3 cây"})+P("Trồng <b>quanh ao</b> thì đi hết vòng lại gặp cây đầu tiên, nên số cây bằng số khoảng.")
  +truot("Đường dài 30 m, cứ 5 m một cây, hai đầu đều có cây. Đoán xem cần mấy cây, rồi kéo thử.",{min:1,max:8,dau:1,ve:v=>hinh(svg(320,64,'<path d="M20 50H260" stroke="#b08968" stroke-width="7" stroke-linecap="round"/><path d="M260 36v26" stroke="#e03131" stroke-width="4"/>'+Array.from({length:v},(x,i)=>`<text x="${20+i*40}" y="42" text-anchor="middle" font-size="27">🌳</text>`).join("")),"Vạch đỏ là hết 30 m"),xem:v=>`${v} cây: cây cuối cách cây đầu ${(v-1)*5} m`,dung:v=>v===7},"7 cây. 30 m có 6 khoảng, mà cây đầu tiên đứng sẵn ở đầu đường, nên nhiều hơn số khoảng 1 cây."),
 v:vd("Đường dài 50 m, trồng cây cả hai đầu, cách nhau 10 m. Có bao nhiêu cây?",["Đếm khoảng trước: 50 : 10 = 5 khoảng.","Hai đầu đều có cây nên cây nhiều hơn khoảng 1.","5 + 1 = <b>6</b> cây."])+vd("Cả <b>hai bên</b> đường dài 20 m đều trồng cây, cách nhau 4 m, hai đầu đều có cây. Có bao nhiêu cây?",["Làm một bên trước: 20 : 4 = 5 khoảng, 5 + 1 = 6 cây.","Bên kia cũng 6 cây: 6 + 6 = <b>12</b> cây."]),
 u:thu("Quanh ao dài 24 m, cứ 4 m trồng một cây. Trồng được mấy cây?",["6","7","5"],"24 : 4 = 6 khoảng. Đường khép kín nên số cây bằng số khoảng."),
 l:"Lấy 50 : 10 = 5 rồi trả lời 5 cây. Số 5 mới là số khoảng, chưa phải số cây."},
{t:"Biết số cây, tìm đường dài",g:["m_interval"],k:"đề cho số cây, số cờ hoặc số tầng, hỏi đường dài hoặc đi hết bao lâu.",
 y:P("Bây giờ đi ngược lại: từ <b>ngón tay</b> đổi ra <b>kẽ tay</b>. Có 5 lá cờ thì chỉ có 4 khoảng, nên bớt 1 trước rồi mới nhân.")+cay(4,{ic:"🚩",d:"3 m",chu:"5 lá cờ, 4 khoảng: 4 × 3 = 12 m"})+P("Leo cầu thang cũng thế: tầng là ngón tay, đoạn cầu thang là kẽ tay."),
 v:vd("Có 12 lá cờ cắm đều, cách nhau 5 m, có cờ ở hai đầu. Đường dài mấy mét?",["12 lá cờ có 12 − 1 = 11 khoảng.","11 × 5 = <b>55 m</b>."])+vd("Leo từ tầng 1 lên tầng 4 hết 30 giây. Leo từ tầng 4 lên tầng 9 hết mấy giây?",["Từ tầng 1 lên tầng 4 là 3 đoạn. Mỗi đoạn 30 : 3 = 10 giây.","Từ tầng 4 lên tầng 9 là 9 − 4 = 5 đoạn: 5 × 10 = <b>50 giây</b>."]),
 u:thu("Có 6 cây trồng thành hàng, cách nhau 2 m. Từ cây đầu đến cây cuối dài mấy mét?",["10","12","14"],"6 cây chỉ có 5 khoảng: 5 × 2 = 10."),
 l:"Lấy số cây nhân luôn với khoảng cách. Phải đổi ra số khoảng trước."},
{t:"Cưa gỗ, cắt dây",g:["n2_cua","g_cuts"],k:"đề hỏi cưa mấy nhát, cắt mấy lần, hết bao lâu.",
 y:P("Cắt 1 nhát được 2 đoạn. Cắt 2 nhát được 3 đoạn. Đoạn là ngón tay, nhát cắt là kẽ tay.")+hinh(svg(320,80,[0,1,2,3].map(i=>`<rect x="${10+i*78}" y="24" width="66" height="30" rx="8" fill="#e0b98a" stroke="#8a5a2b" stroke-width="2"/>`).join("")+[0,1,2].map(i=>`<path d="M${82+i*78} 12v54" stroke="#e03131" stroke-width="3" stroke-dasharray="5 4"/>`).join("")),"3 nhát cưa được 4 đoạn")
  +choi("Bấm vào các vạch để cắt sợi dây thành 5 đoạn.",{s:()=>({c:[0,0,0,0,0,0]}),
   ve:s=>`<div class="r" style="gap:0;flex-wrap:nowrap">${s.c.map((c,i)=>`<span style="flex:1 1 0;min-width:0;height:14px;align-self:center;background:#ff922b;border-radius:3px"></span><button type="button" data-ch="${i}" aria-label="Vạch ${i+1}" style="min-width:36px;width:36px;padding:0;border-width:0;background:${c?"none":"linear-gradient(90deg,#ff922b,#ff922b) center/100% 14px no-repeat"}">${c?"✂️":"┊"}</button>`).join("")}<span style="flex:1 1 0;min-width:0;height:14px;align-self:center;background:#ff922b;border-radius:3px"></span></div>`,
   bam:(s,x)=>{s.c[x]^=1},xem:s=>{const n=s.c.reduce((a,b)=>a+b,0);return `${n} nhát cắt, ${n+1} đoạn`},dung:s=>s.c.reduce((a,b)=>a+b,0)===4},"Chỉ 4 nhát mà được 5 đoạn. Chưa cắt đã có sẵn 1 đoạn, mỗi nhát thêm 1 đoạn nữa."),
 v:vd("Mỗi nhát cưa mất 5 phút. Cưa khúc gỗ thành 4 đoạn mất bao nhiêu phút?",["4 đoạn chỉ cần 4 − 1 = 3 nhát.","3 × 5 = <b>15 phút</b>."])+vd("Mỗi nhát cưa 5 phút, giữa hai nhát nghỉ 2 phút. Cưa thành 6 đoạn mất bao lâu?",["6 đoạn cần 5 nhát: 5 × 5 = 25 phút.","5 nhát có 4 lần nghỉ ở giữa: 4 × 2 = 8 phút.","25 + 8 = <b>33 phút</b>."]),
 u:thu("Cắt sợi dây thành 9 đoạn cần mấy nhát?",["8","9","10"],"Nhát ít hơn đoạn 1."),
 l:"Riêng <b>bánh tròn</b> cắt qua giữa thì khác: mỗi nhát được thêm 2 miếng. 8 miếng cần 4 nhát."},
{t:"Leo cầu thang, chuông đồng hồ",g:["n2_tang"],k:"đi từ tầng này lên tầng kia, hoặc đồng hồ điểm mấy tiếng.",
 y:P("Đứng ở tầng 1 rồi, lên tầng 4 chỉ phải leo <b>3 đoạn</b> cầu thang.")+hinh(svg(250,150,[1,2,3,4].map(t=>`<path d="M${20+(t-1)*56} ${140-(t-1)*38}h50" stroke="#1c2147" stroke-width="5" stroke-linecap="round"/>`+txt(45+(t-1)*56,133-(t-1)*38,"Tầng "+t,{s:14})).join("")+[1,2,3].map(t=>`<path d="M${70+(t-1)*56} ${138-(t-1)*38}l6 -36" stroke="#e8590c" stroke-width="4"/>`).join("")),"4 tầng, 3 đoạn cầu thang"),
 v:vd("Đi từ tầng 1 lên tầng 3 hết 10 giây. Từ tầng 2 lên tầng 5 hết bao nhiêu giây?",["Từ tầng 1 lên tầng 3 là 2 đoạn: mỗi đoạn 10 : 2 = 5 giây.","Từ tầng 2 lên tầng 5 là 5 − 2 = 3 đoạn.","3 × 5 = <b>15 giây</b>."])+vd("Đồng hồ điểm 3 tiếng hết 10 giây. Điểm 6 tiếng hết mấy giây?",["3 tiếng có 2 khoảng nghỉ, mỗi khoảng 10 : 2 = 5 giây.","6 tiếng có 5 khoảng: 5 × 5 = <b>25 giây</b>."]),
 u:thu("Mỗi tầng có 10 bậc. Từ tầng 1 lên tầng 3 phải leo mấy bậc?",["20","30","10"],"Chỉ có 2 đoạn cầu thang."),
 l:"Lên tầng 3 mà tính 3 đoạn."},
{t:"Ốc sên leo tường",g:["w_updown"],k:"bò lên rồi trượt xuống, hỏi đang ở đâu hoặc ngày thứ mấy lên tới nơi.",
 y:P("Lên thì cộng, xuống thì trừ. Bài leo giếng thì kẻ bảng từng ngày, và nhớ: <b>ngày cuối tới miệng giếng rồi thì không trượt nữa</b>."),
 v:vd("Giếng sâu 5 m. Ban ngày ốc leo 3 m, ban đêm trượt 1 m. Ngày thứ mấy lên tới miệng giếng?",["Ngày 1 leo tới 3 m, đêm trượt còn 2 m.","Ngày 2 leo tới 2 + 3 = 5 m. Tới miệng giếng rồi!","Vậy là <b>ngày thứ 2</b>."],bang([["Ngày","Leo tới","Đêm còn"],["1","3 m","2 m"],["2","*5 m","tới nơi"]])),
 u:thu("Giếng sâu 4 m. Ban ngày ốc leo 3 m, ban đêm trượt 2 m. Ngày thứ mấy ốc lên tới miệng?",["2","4","3"],"Hết đêm đầu ốc ở 3 − 2 = 1 m. Ngày thứ hai leo tới 1 + 3 = 4 m là tới nơi, không trượt nữa."),
 l:"Lấy 5 m chia đều cho 2 m mỗi ngày rồi nói 3 ngày. Ngày cuối không bị trượt.",
 m:"Bỏ riêng ngày cuối ra. Giếng 15 m, ngày leo 3 m, đêm trượt 1 m: trước ngày cuối phải ở 15 − 3 = 12 m. Mỗi ngày đêm lên được 2 m nên mất 12 : 2 = 6 ngày. Thêm ngày cuối là ngày thứ 7. Nếu chia còn dư thì phải thêm một ngày đêm nữa."}],
 nho:"Trước khi tính, xòe bàn tay ra: 5 ngón, 4 kẽ. Đề đang hỏi ngón hay hỏi kẽ?",
 hs:P("Bài khó có hai lớp ngón và kẽ lồng vào nhau. Con làm từng lớp một.")
 +vd("Khúc gỗ dài 12 m, cưa thành các đoạn 2 m. Mỗi nhát cưa 5 phút, giữa hai nhát nghỉ 1 phút. Hết mấy phút?",["Lớp thứ nhất: 12 : 2 = 6 đoạn. Đoạn là ngón, nhát là kẽ, nên có 5 nhát.","Lớp thứ hai: 5 nhát bây giờ lại là ngón, lần nghỉ là kẽ, nên có 4 lần nghỉ.","Cưa 5 × 5 = 25 phút, nghỉ 4 phút: 25 + 4 = <b>29 phút</b>."])
 +vd("Đường dài 30 m, cứ 5 m trồng một cây, có cây ở hai đầu. Giữa hai cây liền nhau trồng 2 khóm hoa. Có mấy khóm hoa?",["Đề hỏi hoa. Hoa nằm ở kẽ, nên không cần đếm cây.","Số kẽ: 30 : 5 = 6 khoảng.","Mỗi khoảng 2 khóm: 6 × 2 = <b>12</b> khóm hoa."])
 +thu("Giếng sâu 10 m. Ban ngày ốc leo 4 m, ban đêm trượt 2 m. Ngày thứ mấy ốc lên tới miệng giếng?",["4","5","3"],"Ngày cuối leo 4 m, nên trước đó phải ở 10 − 4 = 6 m. Mỗi ngày đêm lên 2 m, mất 3 ngày đêm. Thêm ngày cuối là 4.")
 +nho("Trước mỗi phép tính, hỏi: mình đang đếm ngón hay đếm kẽ?")};

L.hinhhoc={mo:"Con là kiến con đi dạo. Kiến bò theo đường gấp khúc, đếm các hình gặp trên đường, lát gạch kín một hình, rồi đi hết một vòng quanh hình đó.",d:[
{t:"Đi theo đường gấp khúc",g:["n2_gk"],k:"đường đi gồm nhiều đoạn thẳng nối nhau, đề hỏi dài bao nhiêu hoặc đường nào ngắn hơn.",
 y:P("Đường gấp khúc gồm nhiều đoạn thẳng nối với nhau. Muốn biết nó dài bao nhiêu thì <b>cộng tất cả các đoạn</b>.")+hinh(svg(300,130,'<path d="M20 100L95 28L190 92L270 40" fill="none" stroke="#2f6fe4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+[[20,100,"A",0,20],[95,28,"B",0,-9],[190,92,"C",0,24],[270,40,"D",13,4]].map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="#e8590c"/>'+txt(p[0]+p[3],p[1]+p[4],p[2])).join("")+txt(38,56,"4 cm")+txt(158,52,"5 cm")+txt(244,82,"3 cm")),"4 + 5 + 3 = 12 cm"),
 v:vd("Đường gấp khúc ABCD dài 15 cm. Đoạn AB dài 6 cm, đoạn BC dài 4 cm. Đoạn CD dài bao nhiêu?",["Hai đoạn đã biết: 6 + 4 = 10 cm.","Cả đường dài 15 cm, bớt đi 10 cm: 15 − 10 = <b>5 cm</b>."]),
 u:thu("Đường gấp khúc có 3 đoạn, dài 20 cm. Hai đoạn đầu, mỗi đoạn dài 7 cm. Đoạn thứ ba dài bao nhiêu?",["6 cm","13 cm","7 cm"],"Hai đoạn đầu là 7 + 7 = 14 cm. Còn 20 − 14 = 6 cm."),
 l:"Cộng thiếu một đoạn. Con chỉ tay vào từng đoạn, cộng xong đoạn nào thì đánh dấu đoạn đó."},
{t:"Đếm hình tam giác, hình chữ nhật",g:["g_fan","g_rects"],k:"đề hỏi trong hình có bao nhiêu tam giác, bao nhiêu hình chữ nhật.",
 y:P("Đánh số các mảnh nhỏ. Đếm hình <b>1 mảnh</b>, rồi hình ghép <b>2 mảnh</b>, rồi <b>3 mảnh</b>.")+hinh(svg(220,140,'<path d="M110 12L15 120H205z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M110 12L78 120M110 12L142 120" stroke="#1c2147" stroke-width="3"/>'+txt(56,110,"1")+txt(110,110,"2")+txt(164,110,"3"))),
 v:vd("Hình trên có bao nhiêu hình tam giác?",["Tam giác 1 mảnh: 1, 2, 3. Có 3 hình.","Tam giác 2 mảnh cạnh nhau: 1 với 2, 2 với 3. Có 2 hình.","Tam giác 3 mảnh: cả hình lớn. Có 1 hình.","3 + 2 + 1 = <b>6</b> hình."]),
 u:thu("Một dải có 2 ô cạnh nhau. Có mấy hình chữ nhật?",["3","2","4"],"2 hình một ô và 1 hình ghép cả hai ô.",luoi(["xc"])),
 l:"Chỉ đếm các mảnh nhỏ, quên các hình ghép lại và hình to nhất.",
 m:"Các mảnh xếp thành một hàng thì cộng lùi dần về 1. Có 4 mảnh: 4 + 3 + 2 + 1 = 10 hình. Tam giác có thêm một đường kẻ ngang thì đếm các hình ở phía trên đường ngang, đếm các hình xuống tận đáy, rồi cộng lại. Hình có hai hàng ô thì đếm hàng trên, hàng dưới, rồi thêm các hình cao cả hai hàng."},
{t:"Đếm hình vuông trên lưới",g:["g_sqgrid"],k:"lưới ô vuông, hỏi có bao nhiêu hình vuông.",
 y:P("Có hình vuông bé 1 ô, có hình vuông to gồm 4 ô (2 hàng 2 cột), có hình to nữa. Đếm từng cỡ một.")+luoi(["cc.","cc.","..."],{chu:"Một hình vuông cỡ 2 × 2 màu cam. Trượt nó đi để đếm hết"}),
 v:vd("Lưới 3 hàng 3 cột có bao nhiêu hình vuông?",["Cỡ 1 ô: 9 hình.","Cỡ 2 × 2: trượt sang phải, trượt xuống dưới, được 4 hình.","Cỡ 3 × 3: 1 hình, cả lưới.","9 + 4 + 1 = <b>14</b> hình."]),
 u:thu("Lưới 2 hàng 3 cột có mấy hình vuông?",["8","6","7"],"6 ô nhỏ, và 2 hình cỡ 2 × 2 (bên trái, bên phải).",luoi(["...","..."])),
 l:"Chỉ đếm các ô nhỏ.",
 m:"Lưới vuông thì cộng: 1 × 1, 2 × 2, 3 × 3, 4 × 4… Lưới 3: 1 + 4 + 9 = 14. Lưới 4: 1 + 4 + 9 + 16 = 30."},
{t:"Quay theo bốn hướng",g:["g_dir"],k:"đề có Đông, Tây, Nam, Bắc và nói quay mấy góc vuông.",
 y:hinh(svg(204,170,'<circle cx="98" cy="85" r="50" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M98 48v74M61 85h74" stroke="#ced4da" stroke-width="3"/><path d="M134 38a60 60 0 0 1 24 40" fill="none" stroke="#e8590c" stroke-width="4"/><path d="M150 70l8 10 7-11" fill="none" stroke="#e8590c" stroke-width="4"/>'+txt(98,28,"Bắc",{c:"#e03131"})+txt(175,104,"Đông")+txt(98,155,"Nam")+txt(26,90,"Tây")),"Theo chiều kim đồng hồ: Bắc → Đông → Nam → Tây")+P("Quay <b>1 góc vuông</b> là sang hướng bên cạnh. Quay 2 góc vuông là quay lưng lại. Quay 4 góc vuông là đủ một vòng, lại nhìn hướng cũ.")
  +choi("Con đang nhìn hướng Bắc. Bấm quay theo chiều kim đồng hồ, phải quay <b>hơn 4 góc vuông</b>, rồi dừng khi nhìn hướng Đông.",{s:()=>({n:0}),
   ve:s=>hinh(svg(204,130,'<circle cx="102" cy="65" r="38" fill="#fff" stroke="#1c2147" stroke-width="3"/>'+txt(102,20,"Bắc",{c:"#e03131"})+txt(168,70,"Đông")+txt(102,122,"Nam")+txt(40,70,"Tây")+`<g transform="rotate(${s.n*90} 102 65)"><path d="M102 88V46" stroke="#e8590c" stroke-width="6" stroke-linecap="round"/><path d="M92 52l10-14 10 14z" fill="#e8590c"/></g>`))+day(nut("+","Quay 1 góc vuông"),nut("-","Quay lại")),
   bam:(s,x)=>{s.n=Math.max(0,Math.min(9,s.n+(x==="+"?1:-1)))},xem:s=>`Đã quay ${s.n} góc vuông`,dung:s=>s.n>4&&s.n%4===1},"4 góc vuông là một vòng, coi như chưa quay. Con chỉ cần nhìn phần còn lại là 1 góc vuông."),
 v:vd("Quay mặt về hướng Tây, rồi quay theo chiều kim đồng hồ 1 góc vuông. Con nhìn hướng nào?",["Thứ tự: Bắc, Đông, Nam, Tây, rồi lại Bắc.","Sau Tây là <b>Bắc</b>."])+vd("Nam đi 9 bước về hướng Đông, 4 bước về hướng Nam, rồi 9 bước về hướng Tây. Nam cách chỗ cũ mấy bước?",["Đông và Tây ngược nhau. Đi 9 bước rồi về 9 bước thì hết.","Chỉ còn lại 4 bước về hướng Nam. Nam cách chỗ cũ <b>4</b> bước."]),
 u:thu("Đang nhìn hướng Đông, quay <b>ngược</b> chiều kim đồng hồ 1 góc vuông thì nhìn hướng nào?",["Bắc","Nam","Tây"],"Đi ngược thứ tự Bắc, Đông, Nam, Tây: trước Đông là Bắc."),
 l:"Nhầm chiều kim đồng hồ với chiều ngược lại. Nhìn đồng hồ trên tường để nhớ."},
{t:"Đếm đường đi trên lưới",g:["g_paths"],k:"đề cho lưới ô, chỉ được đi sang phải hoặc xuống dưới, hỏi có mấy đường đi.",
 y:P("Đừng vẽ từng đường, dễ sót lắm. Ghi vào mỗi góc: <b>có mấy đường tới được góc đó</b>. Muốn tới một góc thì phải đến từ bên trái hoặc từ bên trên, nên cộng hai số ấy lại.")+hinh(svg(210,116,'<rect x="25" y="28" width="80" height="60" fill="#fff" stroke="#1c2147" stroke-width="3"/><rect x="105" y="28" width="80" height="60" fill="#fff" stroke="#1c2147" stroke-width="3"/>'+[[25,20,1],[105,20,1],[185,20,1],[25,109,1],[105,109,2],[185,109,3]].map(p=>txt(p[0],p[1],p[2],{s:18,c:"#e03131"})).join("")),"1 + 1 = 2, rồi 2 + 1 = 3 đường"),
 v:vd("Lưới 2 hàng 2 cột. Từ góc trên bên trái đến góc dưới bên phải có mấy đường?",["Hàng góc trên cùng và cột góc bên trái: mỗi góc chỉ có 1 đường tới.","Hàng góc thứ hai: 1, rồi 1 + 1 = 2, rồi 2 + 1 = 3.","Hàng góc thứ ba: 1, rồi 1 + 2 = 3, rồi 3 + 3 = 6. Có <b>6</b> đường."],bang([["1","1","1"],["1","2","3"],["1","3","*6"]],{hd:0})),
 u:thu("Có 3 đường tới góc bên trái, 4 đường tới góc bên trên. Có mấy đường tới góc này?",["7","12","4"],"Đến từ bên trái hoặc từ bên trên: 3 + 4 = 7."),
 l:"Đếm số cạnh phải đi rồi trả lời là số đường. Đọc lại: đề hỏi <b>mấy đường đi</b> hay đường <b>dài mấy cạnh</b>?"},
{t:"Đếm ô vuông bên trong",g:["g_area"],k:"đề có hình tô màu trên lưới ô, mỗi ô có số đo.",
 y:luoi(["xx.","x..","..."],{chu:"Có 3 ô tô màu"})+P("Đếm ô trước. Mỗi ô đáng giá mấy đơn vị thì đếm thêm bấy nhiêu cho mỗi ô."),
 v:vd("Mỗi ô là 2 đơn vị vuông. Hình trên có 3 ô tô màu. Phần tô màu rộng bao nhiêu?",["Đếm được 3 ô.","Mỗi ô là 2: 2 + 2 + 2 = <b>6</b> đơn vị vuông."]),
 u:thu("4 ô tô màu rộng 12 đơn vị vuông. Tô 6 ô như thế thì rộng bao nhiêu?",["18","14","24"],"Mỗi ô là 12 : 4 = 3 đơn vị vuông. 6 ô là 6 × 3 = 18."),
 l:"Đếm ô xong là trả lời, quên xem mỗi ô đáng giá mấy. Đọc kĩ đề hỏi phần <b>tô</b> hay <b>không tô</b>."},
{t:"Đi một vòng hình chữ nhật, hình vuông",g:["g_rect","g_square"],k:"đề hỏi chu vi, hoặc cho chu vi hỏi cạnh.",
 y:P("Chu vi là <b>đi hết một vòng</b> theo các cạnh, cộng tất cả các cạnh lại.")+hinh(svg(260,130,'<rect x="50" y="24" width="160" height="80" fill="#e7f0ff" stroke="#2f6fe4" stroke-width="4"/>'+txt(130,17,"14 cm")+txt(130,124,"14 cm")+txt(24,69,"8 cm")+txt(238,69,"8 cm")),"14 + 8 + 14 + 8 = 44 cm")
  +oBam("Tô 12 ô liền nhau sao cho đi một vòng quanh hình chỉ hết 14 cạnh ô.",["......","......","......","......"],{xem:(n,T)=>`${n} ô, đi một vòng hết ${vong(T)} cạnh ô`,dung:(n,T)=>n===12&&vong(T)===14},"Hình 3 hàng 4 cột. Cũng 12 ô mà xếp 2 hàng 6 cột thì đi một vòng hết 16 cạnh. Hình càng dài, càng dẹt thì đi vòng càng xa."),
 v:vd("Hình chữ nhật có chu vi 34 cm, chiều rộng 5 cm. Chiều dài là bao nhiêu?",["Cả vòng gồm 2 chiều dài và 2 chiều rộng.","Bớt 2 chiều rộng: 34 − 5 − 5 = 24 cm. Đó là 2 chiều dài.","Chia đôi: chiều dài là <b>12 cm</b>."])+vd("Hình vuông có chu vi 20 cm. Mỗi cạnh dài mấy xăng-ti-mét?",["Hình vuông có 4 cạnh bằng nhau.","20 : 4 = <b>5 cm</b>."]),
 u:thu("Hình chữ nhật dài 7 cm, rộng 4 cm. Chu vi là bao nhiêu?",["22 cm","11 cm","28 cm"],"7 + 4 = 11 mới là nửa vòng. Cả vòng là 11 + 11 = 22 cm."),
 l:"Chỉ cộng một chiều dài với một chiều rộng, mới đi được nửa vòng.",
 m:"Cộng dài với rộng rồi <b>gấp đôi</b>: (14 + 8) × 2 = 44. Hình vuông thì lấy cạnh <b>nhân 4</b>."},
{t:"Đi một vòng hình chữ L",g:["g_lshape"],k:"hình có góc khuyết, đề chỉ cho hai cạnh dài.",
 y:P("Đẩy hai cạnh ở chỗ khuyết ra ngoài. Hình chữ L biến thành hình chữ nhật mà <b>quãng đường đi không đổi</b>.")+hinh(svg(330,120,'<path d="M20 20h60v40h50v40H20z" fill="#e7f0ff" stroke="#2f6fe4" stroke-width="4"/>'+txt(152,68,"→",{s:26,c:"#e8590c"})+'<rect x="180" y="20" width="110" height="80" fill="#e7f0ff" stroke="#2f6fe4" stroke-width="4"/><path d="M240 24v36h46" fill="none" stroke="#adb5bd" stroke-width="3" stroke-dasharray="6 5"/>')),
 v:vd("Hình chữ L có đáy dài 4 cm, cạnh trái dài 3 cm. Kiến đi hết một vòng là bao nhiêu?",["Đẩy cạnh khuyết ra, được hình chữ nhật dài 4 cm, rộng 3 cm.","4 + 3 + 4 + 3 = <b>14 cm</b>."]),
 u:thu("Hình chữ L có đáy 5 cm, cạnh trái 2 cm. Chu vi là bao nhiêu?",["14 cm","7 cm","10 cm"],"5 + 2 + 5 + 2 = 14."),
 l:"Tưởng thiếu số đo nên không làm được. Hai cạnh dài là đủ rồi."}],
 nho:"Đếm hình theo thứ tự từ bé đến lớn, đếm đến đâu ghi số đến đó.",
 hs:P("Bài hình khó thường cho thiếu số đo. Con tìm xem điều gì không thay đổi.")
 +vd("Tờ giấy hình chữ nhật có chu vi 30 cm. Cắt bỏ ở một góc một mảnh chữ nhật nhỏ dài 3 cm, rộng 2 cm. Hình còn lại có chu vi bao nhiêu?",["Đừng tìm cạnh tờ giấy. Nhìn chỗ bị cắt thôi.","Cắt góc thì mất hai đoạn 3 cm và 2 cm ở ngoài, nhưng lại hiện ra hai đoạn mới cũng 3 cm và 2 cm.","Mất bao nhiêu, thêm bấy nhiêu. Chu vi vẫn là <b>30 cm</b>."])
 +vd("5 ô tô màu rộng 15 đơn vị vuông. Muốn phần tô màu rộng 24 thì tô thêm mấy ô?",["Bắt đầu từ một ô: 15 : 5 = 3 đơn vị vuông.","Còn thiếu 24 − 15 = 9 đơn vị vuông.","Mỗi ô được 3, nên tô thêm 9 : 3 = <b>3</b> ô."])
 +thu("Đang nhìn hướng Bắc, quay theo chiều kim đồng hồ 10 góc vuông. Con nhìn hướng nào?",["Nam","Đông","Tây"],"4 góc vuông là một vòng. 10 góc là 2 vòng và 2 góc vuông: quay lưng lại hướng Bắc là hướng Nam.")
 +nho("Phần nào mất đi rồi lại hiện ra thì bỏ qua, chỉ tính phần thật sự thay đổi.")};

L.logic={mo:"Con sẽ làm thám tử! Thám tử không đoán mò. Thám tử đọc từng manh mối, ghi ra giấy, và gạch những điều không thể.",d:[
{t:"Ai cao nhất, ai thấp nhất",g:["l_order","l_order2"],k:"đề có nhiều câu “A cao hơn B”, “C nhẹ hơn D”.",
 y:P("Kẻ một đường. Bạn cao đứng bên trái, bạn thấp đứng bên phải. Mỗi câu xếp thêm một bạn vào đường đó.")+hinh('<span class="gi-the v">Minh</span> › <span class="gi-the">Linh</span> › <span class="gi-the">Mai</span> › <span class="gi-the x">Dũng</span>',"cao nhất ← → thấp nhất"),
 v:vd("Mai thấp hơn Linh. Mai cao hơn Dũng. Minh cao hơn Linh. Ai cao thứ hai?",["Mai thấp hơn Linh: Linh › Mai.","Mai cao hơn Dũng: Linh › Mai › Dũng.","Minh cao hơn Linh: Minh › Linh › Mai › Dũng.","Cao thứ hai là <b>Linh</b>."]),
 u:thu("Hoa nhẹ hơn Lan. Hoa nặng hơn Mai. Tú nặng hơn Lan. Ai nhẹ thứ hai?",["Hoa","Mai","Lan"],"Xếp từ nhẹ đến nặng: Mai, Hoa, Lan, Tú. Nhẹ thứ hai là Hoa."),
 l:"Đọc “nhẹ hơn” mà xếp như “nặng hơn”. Đọc chậm từng câu.",
 m:"Chỉ hỏi ai cao nhất thì khỏi xếp cả hàng: gạch tên mọi bạn <b>bị thấp hơn</b> ai đó. Bạn duy nhất không bị gạch là cao nhất."},
{t:"Đứng thứ mấy trong hàng",g:["l_row"],k:"đề nói bạn đứng thứ mấy từ đầu, thứ mấy từ cuối.",
 y:P("Đếm từ trái có bạn Dũng, đếm từ phải cũng có bạn Dũng. Vậy Dũng <b>bị đếm hai lần</b>, phải bớt 1.")+hang("🙂🙂🙂😎🙂🙂".match(/./gu),{chu:"😎 đứng thứ 4 từ trái, thứ 3 từ phải: 4 + 3 − 1 = 6 bạn"}),
 v:vd("Dũng đứng thứ 7 từ trái và thứ 5 từ phải. Hàng có mấy bạn?",["Cộng lại: 7 + 5 = 12.","Dũng bị đếm hai lần nên bớt 1: 12 − 1 = <b>11</b> bạn."])+vd("Linh đứng thứ 2, Tùng đứng thứ 11. Giữa hai bạn có mấy bạn?",["Các bạn ở giữa đứng thứ 3, 4, 5, 6, 7, 8, 9, 10.","Đếm được <b>8</b> bạn."])+vd("Có 15 bạn xếp hàng. Mai đứng thứ 4 từ đầu hàng. Mai đứng thứ mấy từ cuối hàng?",["Sau Mai có 15 − 4 = 11 bạn.","Đếm từ cuối lên, hết 11 bạn đó mới tới Mai: Mai đứng thứ 11 + 1 = <b>12</b>."]),
 u:thu("Hà đứng thứ 3 từ đầu và thứ 3 từ cuối. Hàng có mấy bạn?",["5","6","4"],"3 + 3 − 1 = 5: Hà đứng chính giữa."),
 l:"Cộng xong quên bớt 1. Hãy vẽ hàng ngắn ra để kiểm tra."},
{t:"Ai mặc áo màu gì: kẻ bảng rồi gạch",g:["l_colors"],k:"mỗi bạn một màu, đề cho các câu “không phải màu…”.",
 y:P("Kẻ bảng bạn và màu. Manh mối nói “không” thì ghi ✗. Hàng nào chỉ còn một ô trống thì đó là đáp án, ghi ✓.")+bang([["","xanh","đỏ","vàng"],["Bích","✗","✗","*✓"],["Đào","*✓","✗","✗"],["An","✗","*✓","✗"]],{cot:1})
  +choi("An không mặc áo đỏ. Chi không mặc áo đỏ, không mặc áo xanh. Ba bạn mặc ba màu khác nhau. Bấm vào áo để đổi màu.",{s:()=>({x:[0,0,0]}),
   ve:s=>`<div class="r">${["An","Bi","Chi"].map((t,i)=>`<div style="text-align:center;font-weight:800">${t}<br><button type="button" data-ch="${i}" style="background:${["#ffa8a8","#a5c8ff","#ffe066"][s.x[i]]};min-width:72px">${["đỏ","xanh","vàng"][s.x[i]]}</button></div>`).join("")}</div>`,
   bam:(s,x)=>{s.x[x]=(s.x[x]+1)%3},xem:s=>s.x[0]===0?"An không mặc áo đỏ mà!":s.x[2]<2?"Xem lại manh mối về Chi nhé":new Set(s.x).size<3?"Có hai bạn mặc trùng màu":"",dung:s=>s.x.join("")==="102"},"Chi bị gạch hai màu nên chỉ còn vàng: bắt đầu từ bạn bị gạch nhiều nhất. An không đỏ, vàng đã có Chi mặc, nên An mặc xanh. Bi mặc đỏ."),
 v:vd("Ba bạn Bích, Đào, An mặc xanh, đỏ, vàng khác nhau. Bích không mặc xanh, không mặc đỏ. Đào không mặc đỏ. An mặc màu gì?",["Bích chỉ còn màu vàng. Ghi ✓ vàng cho Bích.","Đào không mặc đỏ, vàng thì Bích mặc rồi. Vậy Đào mặc xanh.","Còn màu đỏ là của <b>An</b>."]),
 u:thu("Ba mũ đỏ, xanh, vàng. Chi đội mũ vàng. An không đội mũ đỏ. Bi đội mũ gì?",["đỏ","xanh","vàng"],"Vàng là của Chi. An không đỏ nên An đội mũ xanh. Còn mũ đỏ là của Bi."),
 l:"Tìm được màu của một bạn mà quên gạch màu đó ở các bạn khác."},
{t:"Chọn đồ vật đúng mọi điều kiện",g:["l_fit","l_pick"],k:"đề cho nhiều món và vài điều kiện, có chữ “không”.",
 y:P("Mỗi điều kiện là một cái rây. Rây lần một, bỏ bớt. Rây lần hai, bỏ tiếp. Món còn lại là đáp án."),
 v:vd("Hộp A: to, không xanh. Hộp B: to, xanh. Hộp C: nhỏ, không xanh. Chọn hộp to và không phải màu xanh.",["Điều kiện 1 là to: bỏ hộp C. Còn A, B.","Điều kiện 2 là không xanh: bỏ hộp B.","Còn lại <b>hộp A</b>."]),
 u:thu("Cốc 1: nóng, ngọt. Cốc 2: nóng, không ngọt. Cốc 3: nguội, ngọt. Chọn cốc nóng và không ngọt.",["Cốc 2","Cốc 1","Cốc 3"],"Nóng thì còn cốc 1 và 2, không ngọt thì còn cốc 2."),
 l:"Đọc lướt mất chữ “không”. Khoanh tròn chữ “không” trước khi làm."},
{t:"Bốc bao nhiêu để chắc chắn có",g:["l_sure"],k:"đề có “không nhìn” và “chắc chắn có”.",
 y:P("Tưởng tượng con <b>xui nhất</b>: muốn bi đỏ mà bốc toàn bi xanh. Khi hết sạch bi xanh rồi, viên tiếp theo phải là bi đỏ!")+hang("🔵🔵🔵🔴".match(/./gu),{chu:"Xui ba lần đầu, lần thứ 4 chắc chắn đỏ"})
  +choi("Đóng vai người <b>xui nhất</b>: bấm lấy từng viên, sao cho thật lâu mới lấy phải bi đỏ.",{s:()=>({x:[]}),
   ve:s=>{const D=["🔵","🔴","🟡","🔵","🔴","🔵","🟡"];return `<div class="r ro" style="min-height:62px">${s.x.length?s.x.map(i=>nut(i,D[i],1)).join(""):"<small>Các viên đã lấy ra</small>"}</div>`+day(...D.map((c,i)=>s.x.includes(i)?"":nut(i,c)))},
   bam:(s,x)=>{x=+x;const D=[0,1,0,0,1,0,0];if(s.x.includes(x))s.x.splice(s.x.indexOf(x),1);else if(!s.x.some(i=>D[i]))s.x.push(x)},xem:s=>{const c=s.x.some(i=>i===1||i===4),n=s.x.length;return c?(n<6?"Gặp bi đỏ sớm quá, thế là may rồi! Bấm viên đỏ để trả lại":""):`Đã lấy ${n} viên, chưa có bi đỏ`},dung:s=>s.x.length===6&&s.x.some(i=>i===1||i===4)},"Lấy hết 5 viên không đỏ, viên thứ 6 không thể trốn được nữa. Muốn chắc chắn có bi đỏ thì phải lấy 5 + 1 = 6 viên."),
 v:vd("Túi có 8 hạt xanh, 7 hạt đỏ, 4 hạt vàng. Bốc ít nhất mấy hạt để chắc chắn có 1 hạt đỏ?",["Xui nhất: bốc hết hạt không đỏ: 8 + 4 = 12 hạt.","Bốc thêm 1 hạt nữa thì chắc chắn là đỏ.","12 + 1 = <b>13</b> hạt.","Nếu cần chắc chắn có 2 hạt đỏ thì sau 12 hạt đó phải bốc thêm 2 hạt: 12 + 2 = 14 hạt."]),
 u:thu("Túi có 5 bi xanh, 5 bi đỏ. Bốc ít nhất mấy viên để chắc chắn có bi đỏ?",["6","5","1"],"Xui nhất là 5 viên đầu đều xanh, viên thứ 6 là đỏ."),
 l:"Trả lời 1 vì nghĩ mình may mắn. Đề hỏi “chắc chắn”."},
{t:"Hai bạn ngồi cạnh nhau",g:["l_seats"],k:"đề cho một hàng ghế, hai bạn muốn ngồi cạnh nhau, hỏi có mấy cách.",
 y:P("Đếm số <b>cặp ghế liền nhau</b> trước. Mỗi cặp ghế, hai bạn đổi chỗ cho nhau nên có 2 cách.")+hang(["1","2","3","4","5"],{so:0,nhom:[[1,2],[3,4]],chu:"Các cặp ghế: 1-2, 2-3, 3-4, 4-5. Có 4 cặp"})
  +choi("Gấu và Thỏ ngồi cạnh nhau trên 3 ghế. Bấm một ghế cho Gấu, rồi một ghế cho Thỏ. Tìm đủ mọi cách!",{s:()=>({g:-1,k:[],b:""}),
   ve:s=>day(...[0,1,2].map(i=>nut(i,s.g===i?"🐻":"🪑",s.g===i)))+(s.k.length?`<div class="r">${s.k.map(k=>`<span class="gi-the x">${[0,1,2].map(i=>i===k[0]?"🐻":i===k[1]?"🐰":"▫️").join("")}</span>`).join("")}</div>`:""),
   bam:(s,x)=>{x=+x;s.b="";if(s.g<0)s.g=x;else if(s.g===x)s.g=-1;else{const m=[s.g,x];s.b=Math.abs(x-s.g)>1?"Hai bạn chưa ngồi cạnh nhau":s.k.some(k=>k[0]===m[0]&&k[1]===m[1])?"Cách này có rồi":(s.k.push(m),"");s.g=-1}},
   xem:s=>s.b||(s.g>=0?"Bây giờ chọn ghế cho Thỏ":`Đã tìm được ${s.k.length} cách`),dung:s=>s.k.length===4},"Có 2 cặp ghế liền nhau, mỗi cặp ngồi được 2 cách vì Gấu và Thỏ đổi chỗ: 2 + 2 = 4 cách."),
 v:vd("Có 5 ghế thành hàng. Khoa và Minh ngồi cạnh nhau. Có mấy cách ngồi?",["Có 4 cặp ghế liền nhau.","Mỗi cặp ghế có 2 cách: Khoa bên trái hoặc Minh bên trái.","4 × 2 = <b>8</b> cách."]),
 u:thu("Có 6 ghế thành hàng nhưng ghế đầu đã hỏng. Hai bạn ngồi cạnh nhau có mấy cách?",["8","10","4"],"Còn 5 ghế liền nhau, có 4 cặp ghế. 4 × 2 = 8 cách."),
 l:"Quên rằng hai bạn có thể đổi chỗ cho nhau."},
{t:"Tính điểm bài thi",g:["w_score"],k:"câu đúng được điểm, câu sai bị trừ điểm, câu bỏ trống không được gì.",
 y:P("Chia các câu vào <b>ba rổ</b>: đúng, sai, bỏ trống. Tính điểm từng rổ rồi mới gộp lại.")+bang([["Rổ","Số câu","Mỗi câu","Điểm"],["Đúng","6","+ 5","30"],["Sai","3","− 1","bớt 3"],["Bỏ trống","1","0","0"]],{chu:"30 − 3 = 27 điểm"}),
 v:vd("Câu đúng được 5 điểm, câu sai bị trừ 1 điểm. Đúng 5 câu, sai 3 câu, bỏ trống 2 câu. Được mấy điểm?",["Rổ đúng: 5 × 5 = 25 điểm.","Rổ sai: trừ 3 điểm. Rổ bỏ trống không được, không mất.","25 − 3 = <b>22</b> điểm."]),
 u:thu("Câu đúng được 4 điểm, câu sai bị trừ 1 điểm. Bài có 10 câu: đúng 7 câu, bỏ trống 1 câu, còn lại sai. Được mấy điểm?",["26","28","25"],"Sai 10 − 7 − 1 = 2 câu. 7 × 4 = 28, bớt 2 còn 26."),
 l:"Trừ điểm cả những câu bỏ trống. Bỏ trống thì không được mà cũng không mất."}],
 nho:"Đừng làm trong đầu. Vẽ hàng, kẻ bảng, gạch đi những điều không thể.",
 hs:P("Bài khó giấu một điều. Con giả vờ một chuyện thật dễ, rồi xem sai lệch bao nhiêu.")
 +vd("Bài có 10 câu, câu đúng được 5 điểm, câu sai bị trừ 1 điểm. Nam làm cả 10 câu, được 38 điểm. Nam sai mấy câu?",["Giả vờ Nam đúng hết: 10 × 5 = 50 điểm. Thật ra chỉ 38, kém 12 điểm.","Một câu sai làm mất 5 điểm đáng lẽ được, lại bị trừ thêm 1, tức là kém 6 điểm.","12 : 6 = <b>2</b> câu sai. Thử lại: 8 × 5 − 2 = 38."])
 +vd("Mai đứng thứ 5 từ đầu hàng. Nam đứng sau Mai, thứ 4 từ cuối hàng. Giữa hai bạn có 3 bạn. Hàng có mấy bạn?",["Vẽ hàng ra rồi cắt thành ba khúc, để không ai bị đếm hai lần.","Từ đầu đến Mai: 5 bạn. Ở giữa: 3 bạn. Từ Nam đến cuối: 4 bạn.","5 + 3 + 4 = <b>12</b> bạn."])
 +thu("Hàng có 10 bạn. An đứng thứ 4 từ đầu, Bi đứng thứ 3 từ cuối. Giữa An và Bi có mấy bạn?",["3","2","4"],"Bỏ 4 bạn ở khúc đầu và 3 bạn ở khúc cuối: 10 − 4 − 3 = 3 bạn.")
 +nho("Thử một trường hợp thật dễ trước, rồi sửa dần cho đúng đề.")};

L.demdulieu={mo:"Muốn đếm không sót, không trùng thì phải đếm có thứ tự, giống như điểm danh theo danh sách lớp.",d:[
{t:"Lập được bao nhiêu số",g:["l_count","l_count2"],k:"đề cho vài chữ số, hỏi lập được bao nhiêu số.",
 y:P("Chọn chữ số hàng chục trước, rồi viết hết các số bắt đầu bằng chữ số đó. Xong mới sang chữ số khác. Vẽ như cành cây:")+hinh(svg(320,150,[["1",50,["13","14"]],["3",160,["31","34"]],["4",270,["41","43"]]].map(n=>`<circle cx="${n[1]}" cy="34" r="20" fill="#ffe066" stroke="#1c2147" stroke-width="2"/>`+txt(n[1],41,n[0],{s:20})+n[2].map((x,i)=>`<path d="M${n[1]} 54L${n[1]-24+i*48} 98" stroke="#1c2147" stroke-width="2.5"/>`+txt(n[1]-24+i*48,122,x,{s:20,c:"#2f6fe4"})).join("")).join("")),"3 cành, mỗi cành 2 số"),
 v:vd("Từ 1, 3, 4 lập được bao nhiêu số có hai chữ số khác nhau?",["Chục là 1: 13, 14.","Chục là 3: 31, 34. Chục là 4: 41, 43.","Có <b>6</b> số."])+vd("Từ 0, 5, 8, 9 lập được bao nhiêu số có hai chữ số khác nhau?",["Số 0 không đứng đầu, nên chỉ có 3 cành: 5, 8, 9.","Cành 5: 50, 58, 59. Mỗi cành có 3 số.","3 + 3 + 3 = <b>9</b> số."]),
 u:thu("Từ 2 và 0 lập được mấy số có hai chữ số khác nhau?",["1","2","4"],"Chỉ có 20. Còn 02 không phải số có hai chữ số, 22 thì hai chữ số giống nhau."),
 l:"Viết lung tung nên sót hoặc trùng. Đề có điều kiện (số chẵn, chục lớn hơn đơn vị) thì viết ra rồi gạch số không hợp.",
 m:"Các cành giống nhau thì <b>nhân</b>: 3 cành, mỗi cành 2 số là 3 × 2 = 6 số."},
{t:"Bắt tay, đấu cờ từng đôi",g:["l_games"],k:"cứ hai bạn bắt tay nhau một lần, mỗi đội gặp nhau một trận.",
 y:P("Bạn thứ nhất bắt tay tất cả các bạn khác. Bạn thứ hai chỉ bắt thêm những bạn <b>chưa bắt</b>. Cứ thế ít dần.")
  +choi("Bấm vào hai bạn để hai bạn bắt tay nhau. Làm sao để ai cũng bắt tay với ai?",{s:()=>({g:-1,k:[],b:""}),
   ve:s=>{const V=[[100,22],[172,80],[100,138],[28,80]];return hinh(svg(200,160,s.k.map(k=>`<path d="M${V[k[0]].join(" ")}L${V[k[1]].join(" ")}" stroke="${["#e8590c","#2f6fe4","#2b8a3e"][k[0]]}" stroke-width="3.5"/>`).join("")+V.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="17" fill="${s.g===i?"#ff922b":"#ffe066"}" stroke="#1c2147" stroke-width="2"/>`+txt(p[0],p[1]+6,i+1)).join("")))+day(...[0,1,2,3].map(i=>nut(i,"Bạn "+(i+1),s.g===i)))},
   bam:(s,x)=>{x=+x;s.b="";if(s.g<0)s.g=x;else if(s.g===x)s.g=-1;else{const m=[Math.min(x,s.g),Math.max(x,s.g)];s.k.some(k=>k[0]===m[0]&&k[1]===m[1])?s.b="Hai bạn này bắt tay rồi":s.k.push(m);s.g=-1}},
   xem:s=>s.b||`${s.k.length} cái bắt tay`,dung:s=>s.k.length===6},"Có 6 cái bắt tay. Bạn 1 có 3 vạch cam, bạn 2 thêm 2 vạch xanh dương, bạn 3 thêm 1 vạch xanh lá: 3 + 2 + 1 = 6."),
 v:vd("5 bạn gặp nhau, cứ hai bạn bắt tay một lần. Có mấy cái bắt tay?",["Bạn 1 bắt tay 4 bạn: 4 cái.","Bạn 2 bắt thêm 3 bạn chưa bắt. Bạn 3 bắt thêm 2 bạn. Bạn 4 bắt thêm 1 bạn.","4 + 3 + 2 + 1 = <b>10</b> cái."]),
 u:thu("6 đội bóng, hai đội nào cũng đá với nhau một trận. Có mấy trận?",["15","30","12"],"Đội 1 đá 5 trận, rồi thêm 4, 3, 2, 1: 5 + 4 + 3 + 2 + 1 = 15."),
 l:"Lấy 5 × 4 = 20. Như vậy mỗi cái bắt tay bị đếm hai lần."},
{t:"Về nhất, về nhì: có mấy thứ tự",g:["l_race"],k:"đề hỏi có mấy thứ tự về đích, mấy cách trao giải, mấy cách chọn nhóm trưởng và nhóm phó.",
 y:P("Chọn bạn <b>về nhất</b> trước, rồi mới xếp các bạn còn lại. Bạn nào đã có chỗ thì không chọn nữa.")+bang([["Nhất","Nhì","Ba"],["Ánh","Bích","Cúc"],["Ánh","Cúc","Bích"],["Bích","Ánh","Cúc"],["Bích","Cúc","Ánh"],["Cúc","Ánh","Bích"],["Cúc","Bích","Ánh"]]),
 v:vd("Ba bạn chạy thi, không ai về cùng lúc. Có mấy thứ tự về đích?",["Mỗi bạn đều có thể về nhất: 3 trường hợp.","Mỗi trường hợp, hai bạn còn lại đổi chỗ nhau: 2 cách.","2 + 2 + 2 = <b>6</b> thứ tự."])+vd("Nhóm có 5 bạn. Chọn 1 nhóm trưởng và 1 nhóm phó. Có mấy cách?",["Nhóm trưởng: 5 bạn đều được.","Chọn xong nhóm trưởng thì còn 4 bạn làm nhóm phó.","4 + 4 + 4 + 4 + 4 = <b>20</b> cách."]),
 u:thu("Bốn bạn An, Bi, Chi, Dũng chạy thi. Biết An về nhất. Có mấy thứ tự về đích?",["6","24","3"],"Chỗ của An đã biết. Ba bạn còn lại có 2 + 2 + 2 = 6 thứ tự."),
 l:"Đề đã cho biết một bạn về nhất mà vẫn xếp lại cả bạn đó.",
 m:"Nhân lùi dần: 3 bạn là 3 × 2 × 1 = 6 thứ tự, 4 bạn là 4 × 3 × 2 × 1 = 24 thứ tự."},
{t:"Giải đấu: thắng, thua, hòa",g:["l_league"],k:"mỗi đội gặp mỗi đội khác một trận, hỏi thắng, thua mấy trận hoặc được mấy điểm.",
 y:P("Đội không tự đá với mình. Có 5 đội thì mỗi đội đá <b>4 trận</b>. Bốn trận ấy chia thành thắng, hòa, thua.")+doan([["Đội Sao",[[2,"thắng 2","l"],[1,"hòa 1","v"],[1,"thua ?","d"]]]],"4 trận: 4 − 2 − 1 = 1 trận thua"),
 v:vd("Có 7 đội, hai đội nào cũng gặp nhau một trận. Đội Đỏ thắng 3 trận, hòa 1 trận. Đội Đỏ thua mấy trận?",["Đội Đỏ đá với 6 đội khác: 6 trận.","Thắng và hòa: 3 + 1 = 4 trận.","Thua: 6 − 4 = <b>2</b> trận."])+vd("4 đội, mỗi đội gặp mỗi đội khác một trận, không hòa, số trận thắng đều khác nhau. Đội xếp thứ 3 (từ ít đến nhiều) thắng mấy trận?",["Mỗi đội đá 3 trận, nên thắng 0, 1, 2 hoặc 3 trận.","Bốn đội khác nhau thì vừa đủ: 0, 1, 2, 3.","Đội thứ 3 thắng <b>2</b> trận."]),
 u:thu("Thắng một trận được 3 điểm, hòa được 1 điểm, thua 0 điểm. Đội Cam thắng 4 trận, hòa 2 trận, thua 1 trận. Được mấy điểm?",["14","12","15"],"Thắng: 3 + 3 + 3 + 3 = 12 điểm. Hòa thêm 2 điểm: 12 + 2 = 14."),
 l:"Có 5 đội mà nghĩ mỗi đội đá 5 trận. Đội thắng ít nhất có thể thắng 0 trận, không phải 1 trận."},
{t:"Có mấy cách lấy đủ tiền",g:["l_coins"],k:"đề cho mấy loại tiền, hỏi có mấy cách lấy cho đủ.",
 y:P("Bắt đầu từ tờ tiền <b>to nhất</b>, thử dùng nhiều nhất có thể, rồi bớt dần từng tờ đến 0 tờ. Phần thiếu lấy bằng tờ nhỏ.")+bang([["Phiếu 20","Phiếu 10","Tất cả"],["2","0","40"],["1","2","40"],["0","4","40"]],{chu:"Cột đầu lùi dần 2, 1, 0 nên không sót"}),
 v:vd("Có 2 phiếu 20 và 3 phiếu 10. Lấy đúng 40 có mấy cách?",["2 phiếu 20: vừa đủ 40. Được.","1 phiếu 20: cần thêm 20, lấy 2 phiếu 10. Được.","0 phiếu 20: cần 4 phiếu 10 mà chỉ có 3. Không được.","Có <b>2</b> cách."]),
 u:thu("Có 2 tờ 5 nghìn và 7 tờ 1 nghìn. Lấy đúng 10 nghìn có mấy cách?",["2","3","1"],"2 tờ 5 nghìn; hoặc 1 tờ 5 nghìn và 5 tờ 1 nghìn. Không dùng tờ 5 nghìn thì cần 10 tờ 1 nghìn, không đủ."),
 l:"Quên xem có đủ số tờ không. Có 3 phiếu 10 thì không lấy được 4 phiếu."},
{t:"Ghép thẻ cho hai bên bằng nhau",g:["l_tiles"],k:"đề cho mấy thẻ số, bảo chia thành hai cặp, hai nhóm có tổng bằng nhau.",
 y:P("Thẻ bé nhất đang yếu nhất, cho nó đi với <b>thẻ lớn nhất</b>. Hai thẻ ở giữa đi với nhau. Bằng nhau là xong, chưa bằng thì đổi thử thẻ khác.")
  +haiRo("Chia năm thẻ thành hai nhóm có tổng bằng nhau. Bấm vào thẻ để chuyển nhóm.",[["2",2],["3",3],["4",4],["6",6],["9",9]],{xem:(A,B)=>`Nhóm 1: ${cong(A)} · Nhóm 2: ${cong(B)}`,dung:(A,B)=>cong(A)===cong(B)},"3 + 9 = 12 và 2 + 4 + 6 = 12. Cả năm thẻ cộng lại là 24, nên mỗi nhóm phải bằng một nửa là 12."),
 v:vd("Các thẻ 2, 3, 6, 7, 14. Bỏ một thẻ để bốn thẻ còn lại chia thành hai cặp có tổng bằng nhau. Bỏ thẻ nào?",["Thẻ 14 to quá, thử bỏ nó. Còn 2, 3, 6, 7.","Ghép bé nhất với lớn nhất: 2 + 7 = 9.","Hai thẻ còn lại: 3 + 6 = 9. Bằng nhau rồi, bỏ thẻ <b>14</b>."]),
 u:thu("Các thẻ 1, 3, 4, 6, 10. Bỏ thẻ nào thì bốn thẻ còn lại chia được hai cặp bằng nhau?",["10","1","6"],"Bỏ 10, còn 1 + 6 = 7 và 3 + 4 = 7."),
 l:"Thử một cách không được là bỏ cuộc. Thử lần lượt bỏ từng thẻ, từ thẻ to nhất."},
{t:"Đọc biểu đồ tranh",g:["w_picto"],k:"đề có biểu đồ chấm, mỗi chấm thay cho nhiều đồ vật.",
 y:bang([["Ngày","Số sách"],["Thứ Hai","● ● ● ●"],["Thứ Ba","● ●"]],{chu:"Mỗi ● là 2 quyển sách"})+P("Đọc dòng ghi chú trước! Mỗi chấm có thể là 2, 3 hoặc 5 quyển, không phải 1. Tính bằng <b>chấm</b> cho xong, rồi mới đổi ra quyển."),
 v:vd("Nhìn bảng trên. Cả hai ngày có mấy quyển sách?",["Đếm chấm: 4 + 2 = 6 chấm.","Mỗi chấm 2 quyển: 6 × 2 = <b>12</b> quyển."]),
 u:thu("Mỗi chấm là 5 quả. Thứ Hai có 6 chấm, thứ Ba có 4 chấm. Thứ Hai hơn thứ Ba mấy quả?",["10","2","5"],"Hơn 6 − 4 = 2 chấm. Mỗi chấm 5 quả: 5 + 5 = 10 quả."),
 l:"Đếm chấm rồi trả lời luôn số chấm."},
{t:"Được giải nào: xem điểm trong khoảng",g:["w_award"],k:"đề có bảng giải Vàng, Bạc, Đồng và điểm của các bạn.",
 y:P("Giải Bạc <b>từ 85 đến 92</b> điểm là một cái sân có hai cổng 85 và 92. Đứng đúng ở cổng vẫn là ở trong sân.")
  +haiRo("Giải Bạc từ 85 đến 92 điểm. Bấm để đưa các điểm được giải Bạc xuống dưới.",[["93",93],["85",85],["88",88],["84",84],["92",92]],{a:"Chưa xét, không được giải Bạc",b:"🥈 Được giải Bạc",xem:(A,B)=>B.length?`Đang chọn ${B.length} bạn`:"",dung:(A,B)=>B.length===3&&B.every(x=>x>84&&x<93)},"85 và 92 đứng đúng ở hai cổng nên vẫn được. 84 còn thiếu 1 điểm, 93 thì đã sang giải Vàng."),
 v:vd("Giải Đồng từ 75 đến 84 điểm. Trong các điểm 74, 84, 80, 85, 75, 60 có mấy bạn được giải Đồng?",["Đi lần lượt từ trái sang phải, đánh dấu từng điểm.","74 chưa tới cổng 75. 84 đứng ở cổng, được. 80 được.","85 quá rồi. 75 được. 60 chưa tới. Có <b>3</b> bạn."]),
 u:thu("Giải Vàng từ 93 điểm trở lên. Nam được 89 điểm. Nam còn thiếu mấy điểm để được giải Vàng?",["4","3","5"],"93 − 89 = 4. Được đúng 93 điểm là đủ, không cần hơn."),
 l:"Bỏ mất những điểm đứng đúng ở mép đầu hoặc mép cuối."}],
 nho:"Viết ra theo thứ tự từ bé đến lớn, hết nhóm này mới sang nhóm khác.",
 hs:P("Bài khó không cho viết hết ra. Con đếm theo cách khác, nhẹ hơn.")
 +vd("Trong một nhóm, cứ hai bạn bắt tay nhau một lần. Có tất cả 15 cái bắt tay. Nhóm có mấy bạn?",["Cho các bạn vào phòng lần lượt. Bạn thứ 2 vào bắt tay 1 cái, bạn thứ 3 bắt 2 cái, bạn thứ 4 bắt 3 cái…","Cộng dần đến 15: 1 + 2 + 3 + 4 + 5 = 15.","Cái số 5 là của bạn thứ 6. Nhóm có <b>6</b> bạn."])
 +vd("4 đội đấu với nhau, hai đội nào cũng gặp một trận, không hòa. Đội A thắng 3, đội B thắng 1, đội C thắng 1. Đội D thắng mấy trận?",["Đếm tất cả các trận: 3 + 2 + 1 = 6 trận.","Trận nào cũng có đúng một đội thắng, nên cộng số trận thắng của bốn đội cũng được 6.","Đội D thắng 6 − 3 − 1 − 1 = <b>1</b> trận."])
 +thu("8 bạn đấu cờ, ai thua thì bị loại. Phải đấu mấy ván mới còn đúng một bạn vô địch?",["7","4","8"],"Mỗi ván loại đúng 1 bạn. Phải loại 7 bạn nên cần 7 ván.")
 +nho("Khó đếm thứ đề hỏi thì tìm một thứ khác nhiều đúng bằng nó mà dễ đếm hơn.")};

const {canve,khoive,osove}=window.TNC_VE,lap=(x,n)=>Array(n).fill(x);
L.hinhkhoi={mo:"Bốn trò chơi cho đôi mắt tinh và cái đầu bình tĩnh: cân đồ vật, đếm khối gỗ, tìm số trốn trong ô và gấp giấy.",d:[
{t:"Cân thăng bằng",g:["n2_can"],k:"đề có cái cân hai bên nặng bằng nhau, hỏi quả này nặng bằng mấy quả kia.",
 y:P("Cân đang thăng bằng. Con <b>bớt hai bên như nhau</b> thì cân vẫn thăng bằng. Bớt cho tới khi một bên chỉ còn thứ đề hỏi.")
  +choi("Bớt dần để biết 1 quả dưa nặng bằng mấy quả lê.",{s:()=>({a:2,b:6}),
   ve:s=>hinh(canve(["🍉",...lap("🍐",s.a)],lap("🍐",s.b)))+day(nut("t","Bớt 1 lê bên trái"),nut("p","Bớt 1 lê bên phải"),nut("h","Bớt 1 lê ở cả hai bên")),
   bam:(s,x)=>{s.b0="";if(x==="h"){if(s.a){s.a--;s.b--}}else s.b0=x==="t"?"Chỉ bớt bên trái thì cân lệch ngay, bên phải nặng hơn.":"Chỉ bớt bên phải thì cân lệch ngay, bên trái nặng hơn."},
   xem:s=>s.b0||(s.a?`Bên trái còn ${s.a} quả lê đi cùng quả dưa`:""),dung:s=>s.a===0},"Quả dưa đứng một mình rồi. Bên phải còn 4 quả lê, vậy 1 quả dưa nặng bằng 4 quả lê."),
 v:vd("Cân thăng bằng. Bên trái có 2 quả dứa và 1 quả cam, bên phải có 7 quả cam. 1 quả dứa nặng bằng mấy quả cam?",["Bớt mỗi bên 1 quả cam. Còn 2 quả dứa nặng bằng 6 quả cam.","Chia đều cho 2 quả dứa: 3 + 3 = 6.","1 quả dứa nặng bằng <b>3</b> quả cam."])
  +vd("1 quả dừa nặng bằng 3 quả táo. 1 quả táo nặng bằng 2 quả chanh. 1 quả dừa nặng bằng mấy quả chanh?",["Đổi từng quả táo lấy 2 quả chanh.","3 quả táo đổi được 2 + 2 + 2 = <b>6</b> quả chanh."]),
 u:thu("Bên trái có 1 quả dưa và 3 quả cam, bên phải có 8 quả cam. Cân thăng bằng. 1 quả dưa nặng bằng mấy quả cam?",["5","8","11"],"Bớt mỗi bên 3 quả cam. Bên phải còn 8 − 3 = 5 quả."),
 l:"Thấy bên phải có 8 quả cam thì trả lời luôn là 8, quên mấy quả cam đứng cùng quả dưa."},
{t:"Đếm khối lập phương",g:["n2_khoi"],k:"đề có hình các khối gỗ chồng lên nhau, có khối bị che không nhìn thấy.",
 y:P("Khối ở trên không tự bay được. Bên dưới nó phải có khối đỡ, dù con <b>không nhìn thấy</b>. Vì vậy hãy đếm từng cột rồi cộng lại, hoặc đếm từng tầng.")
  +truot("Kéo để xây từng tầng, từ tầng 1 lên. Mỗi tầng có mấy khối?",{min:1,max:3,dau:1,ve:v=>hinh(khoive([[3,2],[2,1]].map(h=>h.map(x=>Math.min(x,v))))),xem:v=>["Tầng 1 có 4 khối","Thêm tầng 2 có 3 khối: 4 + 3 = 7","Thêm tầng 3 có 1 khối: 4 + 3 + 1 = 8"][v-1],dung:v=>v===3},"Có 8 khối. Khi xây xong thì hai khối ở góc trong cùng bị che mất, nhưng chúng vẫn ở đó."),
 v:vd("Hình này có mấy khối?",["Tầng 1 có 6 khối, tính cả khối bị che.","Tầng 2 có 3 khối.","6 + 3 = <b>9</b> khối."]).replace("</div>",hinh(khoive([[2,2,2],[1,1,1]]))+"</div>"),
 u:thu(hinh(khoive([[3,1],[1,1]]))+"Có mấy khối?",["6","4","5"],"Cột cao ở góc có 3 khối, ba cột kia mỗi cột 1 khối: 3 + 1 + 1 + 1 = 6."),
 l:"Chỉ đếm những khối nhìn thấy, bỏ quên khối nằm dưới và phía sau.",
 m:"Đếm mặt vàng ở trên là biết có mấy cột. Mỗi cột cao mấy khối thì cộng bấy nhiêu."},
{t:"Ô số bí mật",g:["n2_oso"],k:"đề có bảng ô vuông, mỗi hàng, mỗi cột có đủ các số 1, 2, 3 hoặc 1, 2, 3, 4.",
 y:P("Đứng ở ô trống, nhìn <b>ngang</b> và nhìn <b>dọc</b>. Số nào gặp rồi thì ô này không được dùng nữa. Chỉ còn một số thì điền luôn.")
  +choi("Bấm vào ô trống để đổi số. Mỗi hàng, mỗi cột phải có đủ 1, 2, 3.",{s:()=>({g:[[1,0,3],[0,3,0],[3,0,2]]}),
   ve:s=>{const K=[[1,0,1],[0,1,0],[1,0,1]];return `<div class="lu" style="grid-template-columns:repeat(3,56px);justify-content:center">${s.g.map((h,i)=>h.map((v,j)=>`<button type="button" aria-label="Ô hàng ${i+1} cột ${j+1}" style="min-width:0;height:52px;font-size:22px${K[i][j]?";background:#dbe4ff":""}" ${K[i][j]?"disabled":`data-ch="${i},${j}"`}>${v||""}</button>`).join("")).join("")}</div>`},
   bam:(s,x)=>{const[i,j]=x.split(",");s.g[i][j]=(s.g[i][j]+1)%4},
   xem:s=>{const T=[...s.g.map((h,i)=>["Hàng "+(i+1),h]),...[0,1,2].map(j=>["Cột "+(j+1),s.g.map(h=>h[j])])].find(x=>[1,2,3].some(v=>x[1].filter(y=>y===v).length>1));return T?T[0]+" đang có hai số giống nhau":""},
   dung:s=>s.g.join()==="1,2,3,2,3,1,3,1,2"},"Hàng 1 đã có 1 và 3 nên ô trống là 2. Ô nào chỉ còn một số thì làm ô đó trước."),
 v:vd("Bảng này mỗi hàng, mỗi cột, mỗi khung 2 × 2 có đủ 1, 2, 3, 4. Ô có dấu ? là số mấy?",["Nhìn ngang hàng 1: đã có 1 và 2.","Nhìn dọc cột 4: đã có 4.","Trong 1, 2, 3, 4 chỉ còn số <b>3</b>."]).replace("</div>",hinh(osove([[1,2,0,0],[0,0,0,0],[0,0,0,4],[0,0,0,0]],[[0,3]]))+"</div>"),
 u:thu("Bảng có các số 1, 2, 3, 4. Nhìn ngang thấy 2 và 4, nhìn dọc thấy 1. Ô trống là số mấy?",["3","1","4"],"Gạch 2, 4 và 1. Chỉ còn 3."),
 l:"Mới nhìn ngang đã điền, quên nhìn dọc và nhìn khung 2 × 2.",
 m:"Ô có dấu ? còn hai số để chọn thì để đó. Tìm ô khác dễ hơn, điền xong rồi quay lại."},
{t:"Gấp giấy, bấm lỗ",g:["n2_gap"],k:"đề nói gấp đôi tờ giấy, bấm lỗ rồi mở ra.",
 y:P("Gấp đôi thì giấy dày <b>2 lớp</b>. Bấm một cái là thủng cả hai lớp, mở ra có 2 lỗ. Con lấy một tờ giấy làm thử nhé!")
  +truot("Kéo xem gấp đôi mấy lần thì bấm 1 cái được 8 lỗ. Đoán trước nhé!",{min:0,max:3,dau:0,ve:v=>{const n=2**v,w=240/n;let s="";for(let i=0;i<n;i++)s+=`<rect x="${10+i*w}" y="10" width="${w}" height="70" fill="${i%2?"#fff":"#e7f0ff"}" stroke="#5d6390" stroke-width="1.5" stroke-dasharray="${i?"5 4":""}"/><circle cx="${10+(i+.5)*w}" cy="45" r="6" fill="#1c2147"/>`;return hinh(svg(260,90,s),"Tờ giấy lúc mở ra")},xem:v=>`Gấp ${v} lần: giấy dày ${2**v} lớp, bấm 1 cái được ${2**v} lỗ`,dung:v=>v===3},"Gấp 3 lần. Mỗi lần gấp, số lớp lại gấp đôi: 1, 2, 4, 8."),
 v:vd("Gấp đôi tờ giấy 1 lần rồi bấm 5 cái. Mở ra có mấy lỗ?",["Giấy dày 2 lớp nên mỗi cái được 2 lỗ.","2 + 2 + 2 + 2 + 2 = <b>10</b> lỗ."])
  +vd("Gấp đôi tờ giấy 2 lần, bấm vài cái rồi mở ra thấy 12 lỗ. Đã bấm mấy cái?",["Gấp 2 lần thì giấy dày 4 lớp, mỗi cái được 4 lỗ.","4 + 4 + 4 = 12 nên đã bấm <b>3</b> cái."]),
 u:thu("Gấp đôi tờ giấy 2 lần rồi bấm 2 cái. Mở ra có mấy lỗ?",["8","4","6"],"Giấy dày 4 lớp. 4 + 4 = 8 lỗ."),
 l:"Nghĩ gấp 2 lần thì có 2 lớp. Gấp lần thứ hai là gấp đôi cả 2 lớp đang có, thành 4 lớp."}],
 nho:"Cân: bớt hai bên như nhau. Khối: đếm từng tầng. Ô số: nhìn ngang, nhìn dọc. Gấp giấy: đếm số lớp.",
 hs:P("Bài khó thường ghép hai việc. Con làm xong từng việc một, ghi kết quả ra giấy rồi mới sang việc sau.")
 +vd("Cân thăng bằng. Bên trái có 2 quả dưa và 1 quả lê. Bên phải có 1 quả dưa và 4 quả lê. Biết 1 quả lê nặng bằng 2 quả dâu. 1 quả dưa nặng bằng mấy quả dâu?",["Việc 1, bớt như nhau: bớt mỗi bên 1 quả dưa và 1 quả lê. Còn 1 quả dưa nặng bằng 3 quả lê.","Việc 2, đổi: mỗi quả lê lấy 2 quả dâu. 2 + 2 + 2 = <b>6</b> quả dâu."])
 +vd("Có 13 khối xếp trong một cái hộp. Hộp xếp đầy thì có 3 tầng, mỗi tầng 6 khối. Cần thêm mấy khối cho đầy hộp?",["Hộp đầy có 6 + 6 + 6 = 18 khối.","Cần thêm 18 − 13 = <b>5</b> khối. Không phải đếm từng chỗ trống."])
 +thu("Gấp đôi tờ giấy, bấm 3 lỗ. Gấp đôi thêm lần nữa, bấm 1 lỗ ở chỗ khác. Mở ra có mấy lỗ?",["10","8","16"],"Lần đầu giấy 2 lớp: 3 + 3 = 6 lỗ. Lần sau giấy 4 lớp: 4 lỗ. Tất cả 6 + 4 = 10.")
 +nho("Đếm cả hình đầy đủ rồi bớt đi thường nhanh hơn đếm từng chỗ thiếu.")};

/* Câu gợi ý ngắn: chỉ nói bắt đầu từ đâu, không cho công thức nhanh */
const TIP={/* 31/12/2026: "dạng|mức" = gợi ý riêng cho mức đó */"n_plus8|3":"Cộng xong được 10 trở lên mới có hai chữ số. Số nào cộng vừa tới 10?","n_missdig|3":"Mười chữ số 0 đến 9 cộng lại bằng mấy? Hoặc viết đủ 0 đến 9 rồi gạch những số đã có.","n_digitcount|3":"Chín số đầu chỉ có 1 chữ số. Bớt phần đó ra trước, rồi mỗi số sau có 2 chữ số.","n_tensones|3":"1 chục đổi được 10 đơn vị mà số vẫn thế. Hoặc đi ngược từ kết quả về.","n_hasdigit|3":"Đếm ở hàng đơn vị, rồi ở hàng chục. Có khi đếm phần ngược lại dễ hơn.","c_consec|3":"Đừng cộng hết. Tìm số đứng giữa, hoặc ghép từng cặp xem mỗi cặp hơn nhau mấy.","c_comp|3":"Tìm số gần tròn trăm, hoặc hai số cộng lại tròn trăm. Vừa thêm vừa bớt thì chỉ tính phần chênh.","c_pair|3":"Gộp các số phải trừ lại trước, xem có tròn trăm không.","c_chain|3":"Tính từng bạn một, rồi mới cộng hai kết quả. Đọc kĩ dấu trước mỗi số.","c_cards|3":"Tìm tấm thẻ đủ số trước. Chỗ nào giống nhau ở cả hai tấm thì bỏ bớt đi cho gọn.","c_magic|3":"Có đường nào đủ ba số chưa? Chưa có thì tìm hai đường cùng đi qua một ô trống.","n2_dau|3":"Thử cho tất cả là dấu cộng xem thừa bao nhiêu. Hoặc thử lần lượt từng chỗ đặt dấu.","p_letters|3":"Viết bảng chữ cái Việt ra nháp, ghi bước nhảy giữa hai chữ cạnh nhau. Để ý bước nhảy có đổi không.","p_letters|1":"Đọc bảng chữ cái Việt, nhớ cả Ă, Â, Đ, Ê, Ô, Ơ, Ư. Xem đi xuôi hay đi ngược.","p_letters|2":"Viết bảng chữ cái Việt ra nháp, nhớ cả Ă, Â, Đ, Ê, Ô, Ơ, Ư, rồi đếm bước nhảy.","p_mult|2":"Viết khoảng cách giữa các số ra. Khoảng cách tăng dần hay số sau gần gấp đôi số trước?","p_cyclecount|3":"Xem trong một nhóm trước đã. Rồi hỏi: đã qua mấy nhóm đủ, còn lẻ mấy hạt?","p_cyclecount2|3":"Đánh số vị trí của chữ đó. Đếm từ đầu tới cuối rồi bỏ phần không hỏi đi.","w_catch|3":"Kẻ bảng từng ngày. Khoảng cách giữa hai bạn mỗi ngày đổi mấy?","w_remove|3":"Đọc kĩ: chuyển sang nhau thì tổng không đổi, chỉ bớt thì về bằng nhóm ít nhất.","w_give|3":"Chuyển 1 hạt thì khoảng cách đổi 2. Từ hơn thành kém thì phải đổi tất cả bao nhiêu?","w_ratio|3":"Tính tổng sau khi thêm, rồi chia thành các ô bằng nhau.","w_chain|3":"Vẽ thanh cho từng con. Cân từng đôi thì để ý mỗi con được cân mấy lần.","w_age|3":"Mỗi năm tổng tuổi tăng mấy? Hỏi về mấy năm trước thì xem lúc đó ai đã ra đời.","n2_tuoi|3":"Gấp đôi thì phần hơn đúng bằng tuổi người bé. Vẽ 1 ô và 2 ô ra.","n2_tuoi2|3":"Đưa hết về năm nay trước. Phần thêm và phần bớt bù cho nhau còn mấy?","w_cal|3":"Cứ 7 ngày lại về thứ cũ. Viết các ngày cùng một thứ ra thành hàng.","w_trips|3":"Nghĩ xem mỗi chuyến chở được nhiều nhất mấy bạn, và chuyến cuối có ít nhất mấy người.","g_rope|3":"Tính xem một nút tốn mấy xăng-ti-mét từ sợi dây đã biết.","n2_tien|3":"Thử tờ to nhất trước rồi bớt dần. Hoặc so hai lần mua xem khác nhau ở món nào.","m_groups|2":"Tìm xem mỗi nhóm mấy cái, có mấy nhóm. Có hai loại nhóm thì tính từng loại.","m_groups|3":"Nhân hai số đã biết trước, rồi hỏi: lấy mấy lần số đó thì được tích?","m_legs|3":"Tính chân gà trước, bớt ra, phần còn lại là chân bò. Mỗi con bò 4 chân.","m_pack|3":"Xếp đầy các gói, xem gói cuối có mấy viên, còn thiếu mấy viên nữa mới đủ.","m_share|3":"Tính tất cả số miếng, tính số miếng đã chia, rồi lấy số trước trừ số sau.","n2_tang|3":"Đếm khoảng nghỉ giữa các tiếng chuông: 3 tiếng chỉ có 2 khoảng.","g_cuts|3":"Vẽ ra rồi cắt thử 1 nhát, 2 nhát. Nhớ đếm nhát cắt, đừng đếm đoạn.","g_rect|3":"Nửa vòng quanh hình là một chiều dài và một chiều rộng.","g_dir|3":"Quay 4 góc vuông là về chỗ cũ. Đi ngược hướng nhau thì bớt cho nhau. Vẽ mũi tên ra nháp.","g_area|3":"Mỗi ô là mấy đơn vị? Tìm từ phần tô màu trước. Hỏi thêm mấy ô thì đếm cả hình trước.","g_lshape|3":"Đẩy cạnh ở góc khuyết ra ngoài: đi một vòng vẫn dài như hình chữ nhật.","g_sqgrid|1":"Đếm theo cỡ: hình 1 ô trước, rồi hình 4 ô. Có ô tô màu thì chỉ xét hình chứa ô đó.","g_sqgrid|2":"Đếm theo cỡ: 1 ô, 2 × 2, 3 × 3. Không chứa ô tô màu thì lấy tất cả bớt đi hình có chứa.","g_sqgrid|3":"Đếm theo từng cỡ rồi ghi lại. Hỏi hình KHÔNG chứa ô tô màu thì đếm phần ngược lại trước.","l_row|3":"Vẽ hàng ra, đánh dấu từng bạn. Xem bạn nào bị đếm hai lần, đoạn nào chưa đếm.","l_tiles|3":"Tìm tổng chung trước: ghép số bé với số lớn, hoặc cộng hết rồi chia đôi.","w_score|3":"Tưởng tượng làm đúng hết thì được mấy điểm. Sai một câu thì hụt mất bao nhiêu?","w_award|3":"Đọc kĩ khoảng điểm của từng giải, viết các điểm hợp ra nháp rồi mới tính.","l_games|1":"Vẽ mỗi bạn một chấm, nối hai chấm là một lần gặp. Đừng nối hai lần.","l_games|2":"Vẽ các chấm rồi nối. Tặng nhau thì mỗi đôi có 2 tấm, bắt tay thì mỗi đôi chỉ 1 cái.","l_games|3":"Thử với ít bạn trước, viết số cặp ra xem tăng thế nào. Ai không gặp ai thì bớt đi.","l_race|1":"Đặt bạn đề nhắc tới vào chỗ trước, rồi xếp các bạn còn lại.","l_race|2":"Bạn nào đã biết chỗ thì ghi vào trước. Rồi viết hết các cách xếp những bạn còn lại.","l_race|3":"Xếp bạn có điều kiện trước. Hai bạn về liền nhau thì buộc lại thành một nhóm.","l_league|1":"Mỗi đội gặp tất cả các đội khác, trừ chính mình.","l_league|2":"Tính xem mỗi đội đấu mấy trận, cả giải có mấy trận, rồi mới trả lời.","l_league|3":"Trận nào cũng có một đội thắng. Hoặc bắt đầu từ bạn đã đấu nhiều ván nhất.","l_count|1":"Chọn cái thứ nhất, viết hết các cách ghép với nó, rồi mới đổi sang cái khác.",
"c_shapes|3":"So hai dòng đầu: dòng trên có thêm hình gì, kết quả tăng thêm mấy?","p_arith|3":"Viết khoảng cách giữa các số cạnh nhau. Hỏi số thứ mười thì đếm xem phải nhảy mấy bước.",
n_place:"Kẻ ba ô Trăm, Chục, Đơn vị rồi điền từng chữ số.",n_value:"Xem chữ số đó đứng ở nhà nào: Trăm, Chục hay Đơn vị.",n_order:"So hàng trăm trước, bằng nhau mới so hàng chục, rồi hàng đơn vị.",n_form:"Số lớn nhất: chữ số to đứng trước. Số bé nhất: chữ số bé đứng trước, nhưng 0 không đứng đầu.",n_digitsum:"Vẽ ba ô, điền các chữ số đã biết, rồi lấy tổng trừ đi.",n_cmpdigit:"Bỏ qua các hàng giống nhau, chỉ nhìn hàng có dấu ?.",n_oddeven:"Viết các số ra nháp theo thứ tự rồi đếm. Số chẵn tận cùng là 0, 2, 4, 6, 8.",n_tensones:"Đổi chục và đơn vị thành số trước. 10 đơn vị là 1 chục.",n_between:"Đọc kĩ xem có lấy hai số ở đầu và cuối không.",n_digitcount:"Chia hai nhóm: số có 1 chữ số và số có 2 chữ số.",n_special:"Liền trước là bớt 1, liền sau là thêm 1. Viết từng số ra rồi mới tính.",n_plus8:"Lấy từng số trong đề cộng thêm, xem kết quả nào có hai chữ số.",n_hasdigit:"Viết các số có chữ số đó ở hàng đơn vị, rồi ở hàng chục. Đừng đếm trùng.",n_reverse:"Viết số ra, đổi chỗ hai chữ số, rồi mới so sánh.",n_missdig:"Viết 0 1 2 3 4 5 6 7 8 9 ra nháp, thấy số nào trên bảng thì gạch.",
c_comp:"Số nào gần tròn chục, tròn trăm? Cộng số tròn trước rồi bớt hoặc thêm lại.",c_pair:"Nhìn chữ số cuối, tìm hai số cộng lại tròn chục.",c_chain:"Tính từ trái sang phải, viết kết quả từng bước.",c_consec:"Ghép số đầu với số cuối, đôi nào cũng bằng nhau.",c_sumchange:"Một số thêm bao nhiêu thì tổng thêm bấy nhiêu.",c_diffchange:"Hiệu là phần hơn. Số lớn thêm thì hơn nhiều hơn, số bé thêm thì hơn ít đi.",n2_tron:"Số gần tròn: thêm cho tròn rồi bớt lại đúng phần đã thêm.",
c_missing:"Tính vế đã đủ số trước, rồi nghĩ: ô trống là một phần hay là cả hai?",c_backward:"Đi ngược từ kết quả: cộng thành trừ, trừ thành cộng.",c_sumdiff:"Vẽ hai thanh. Cất phần hơn đi rồi chia đôi.",c_shapes:"Tìm dòng chỉ có một loại hình để làm trước.",c_cards:"Mỗi thẻ: lấy tổng trừ đi hai số đã biết.",c_magic:"Tìm hàng, cột hoặc đường chéo đã đủ ba số để biết tổng chung.",c_sumdiff2:"Vẽ hai thanh, cất phần hơn đi rồi chia đôi. Đọc kĩ đề hỏi ai.",n2_dau:"Kết quả bé hơn số đầu thì phải có dấu trừ. Thử rồi tính từ trái sang phải.",
p_arith:"Viết bước nhảy giữa các số đứng cạnh nhau.",p_mult:"Thử xem: số sau gấp đôi số trước? Hay bằng hai số trước cộng lại? Đề nói một nửa thì chia đôi.",p_letters:"Viết bảng chữ cái ra nháp rồi đếm bước nhảy.",p_cycle:"Khoanh từng nhóm lặp lại, xem hạt cần tìm là hạt thứ mấy trong nhóm.",p_sticks:"Tìm xem mỗi hình thêm mấy que.",p_cyclecount:"Đếm trong một nhóm trước, rồi xem có mấy nhóm.",p_cyclecount2:"Đếm các nhóm đủ, rồi nhớ đếm cả mấy chữ lẻ ở cuối.",
w_chain:"Vẽ hai thanh: con nào nặng hơn thì thanh dài hơn.",w_give:"Tìm phần hơn trước. Cho 1 thì bạn này bớt 1, bạn kia thêm 1.",w_remove:"Chỉ được bớt thì mọi nhóm xuống bằng nhóm ít nhất.",w_catch:"Kẻ bảng từng tuần, xem khoảng cách ngắn đi bao nhiêu.",w_give2:"Trả lại số đã cho rồi xem lúc đầu hơn nhau bao nhiêu.",w_ratio:"Vẽ số bé là 1 ô, số lớn gấp mấy lần thì mấy ô.",n2_cho:"Tìm phần hơn trước rồi nghĩ: cho bao nhiêu thì hai bên bằng nhau?",n2_hon:"Đọc kĩ ai nhiều hơn ai, rồi vẽ hai thanh.",
w_age:"Mỗi năm mỗi người thêm 1 tuổi. Đọc kĩ: hỏi tuổi một bạn hay tổng tuổi mấy bạn?",n2_tuoi:"Hơn kém nhau mấy tuổi thì mãi mãi vẫn thế. Hỏi tổng số tuổi thì nhớ cả hai người cùng thêm.",n2_tuoi2:"Tính tuổi năm nay trước.",
w_dur:"Đi đến giờ tròn trước, rồi đi tiếp. 1 giờ có 60 phút.",w_clock:"Tính giờ trước, phút sau. Đủ 60 phút thì đổi thành 1 giờ.",w_cal:"Cứ 7 ngày lại về đúng thứ cũ. Bỏ các tuần đủ đi, đếm ngày còn lẻ.",w_cal2:"Đi đến hết tháng này, rồi đi tiếp sang tháng sau.",w_clock2:"Cộng tất cả các việc, kể cả giờ nghỉ.",
w_units:"Đổi về cùng một đơn vị trước. 1 m = 100 cm, 1 lít = 1000 ml.",w_money:"Tính tiền mua trước. Trả lại = tiền đưa − tiền mua.",w_steps:"Đọc đến đâu ghi dấu + hoặc − đến đó.",n2_gk:"Cộng tất cả các đoạn. Thiếu một đoạn thì lấy cả đường trừ đi các đoạn đã biết.",g_rope:"Nút thắt giấu bớt dây. Dây nhiều nút thì thật ra dài hơn.",n2_tien:"Cộng giá các món trước, rồi lấy tiền đưa trừ đi.",n2_do:"Đổi về cùng một đơn vị. 1 m = 10 dm, 1 dm = 10 cm.",
m_groups:"Có mấy nhóm, mỗi nhóm mấy cái? “Đôi” là 2 cái.",m_legs:"Tính chân của từng loại con vật rồi cộng lại.",m_pack:"Xếp đầy từng túi, xem còn dư mấy cái.",m_exchange:"Đổi lấy kẹo thì ăn xong lại có vỏ để đổi tiếp. Đổi lấy kem thì không có vỏ chai.",m_share:"Phần đã chia cộng phần còn thừa là số lúc đầu.",w_trips:"Còn vài bạn vẫn phải thêm một chuyến.",
n2_cay:"Tính số khoảng trước. Vẽ 3, 4 cây ra xem cây nhiều hơn hay ít hơn khoảng.",n2_cua:"Vẽ khúc gỗ ra: 1 nhát cưa được 2 đoạn.",n2_tang:"Đếm số đoạn cầu thang ở giữa, đừng đếm số tầng.",m_interval:"Đếm khoảng ở giữa: 5 ngón tay chỉ có 4 kẽ tay.",g_cuts:"Vẽ ra rồi cắt thử: 1 nhát, 2 nhát được mấy đoạn?",w_updown:"Lên thì cộng, xuống thì trừ. Ngày cuối tới nơi thì không trượt nữa.",
g_rect:"Đi hết một vòng: cộng cả bốn cạnh.",g_square:"Hình vuông có 4 cạnh bằng nhau.",g_fan:"Đếm hình 1 mảnh, rồi 2 mảnh ghép, 3 mảnh ghép.",g_rects:"Đếm hình 1 ô, rồi 2 ô ghép, 3 ô ghép. Đừng quên hình to nhất.",g_dir:"Theo chiều kim đồng hồ: Bắc, Đông, Nam, Tây.",g_area:"Đếm ô trước, rồi xem mỗi ô là mấy đơn vị.",g_lshape:"Đẩy hai cạnh ở góc khuyết ra ngoài thành hình chữ nhật.",g_paths:"Ghi vào mỗi góc số đường tới được: bên trái cộng bên trên.",g_sqgrid:"Đếm hình vuông 1 ô trước, rồi đến cỡ 2 × 2, 3 × 3.",
l_order:"Kẻ một đường, mỗi câu xếp thêm một bạn.",l_row:"Vẽ hàng ra. Đếm từ hai phía thì bạn đó bị đếm hai lần.",l_colors:"Kẻ bảng bạn và màu, gạch những ô “không”.",l_fit:"Đọc từng điều kiện, gạch bỏ những hộp không hợp.",l_order2:"Viết tên thành một hàng từ cao đến thấp.",l_pick:"Khoanh chữ “không” rồi gạch bỏ từng món.",l_seats:"Đếm số cặp ghế liền nhau. Hai bạn còn đổi chỗ được cho nhau.",l_sure:"Tưởng tượng lúc xui nhất: toàn bốc phải màu khác.",w_score:"Cộng điểm câu đúng, rồi trừ điểm câu sai.",
l_count:"Chọn chữ số đứng đầu trước, viết hết rồi mới đổi. Số 0 không đứng đầu.",l_games:"Bạn thứ hai chỉ bắt tay những bạn chưa bắt.",l_count2:"Viết hết các số theo hàng chục rồi gạch số không hợp.",l_tiles:"Bỏ thử một thẻ, rồi ghép số bé nhất với số lớn nhất.",l_league:"Số trận thắng chỉ có thể là 0, 1, 2… Mỗi đội một số khác nhau.",l_race:"Chọn bạn về nhất trước, rồi đến bạn về nhì.",l_coins:"Bắt đầu từ tờ to nhất: dùng 2 tờ, 1 tờ, 0 tờ.",w_picto:"Đọc xem mỗi chấm là mấy, rồi mới đếm chấm.",w_award:"Điểm ở đúng mép đầu và mép cuối cũng được tính.",
n2_can:"Bớt hai bên như nhau thì cân vẫn thăng bằng.","n2_can|3":"Làm từng việc: bớt hai bên như nhau trước, rồi mới đổi quả này lấy quả kia.",n2_khoi:"Đếm từng tầng từ dưới lên. Nhớ cả khối bị che.","n2_khoi|3":"Viết ra số khối của từng tầng trước đã.",n2_oso:"Nhìn ngang rồi nhìn dọc, số nào gặp rồi thì loại.","n2_oso|3":"Chưa điền được ô cần tìm thì tìm ô khác chỉ còn một số.",n2_gap:"Lúc bấm, giấy đang dày mấy lớp?","n2_gap|3":"Mỗi lần gấp đôi, số lớp cũng gấp đôi. Tính riêng từng lần bấm."};
window.GIANG_TNC={L,TIP};
})();
