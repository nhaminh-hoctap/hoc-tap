/* 📖 Bài giảng Toán lớp 6 (22/12/2026, anh yêu cầu viết lại cho dễ hiểu). Cần giang.js nạp trước; nạp sau các khối LOP6_PLUS, trước mã chính của lop6.html.
   Chỉ thay phần giảng (g) của t1–t43, giữ nguyên hỏi đáp (h) và tự kiểm tra (k) trong lop6.html.
   y = bắt đầu từ chuyện quen thuộc + hình (một ý chính), v = làm từng bước, u = thử một câu, l = dễ sai, n = nhớ một câu.
   m = [tên, mẹo làm nhanh], chỉ hiện khi em đã qua Mức 2 (xem meoSec6 trong lop6.html). */
(function(){
const P0=window.LOP6_PLUS=window.LOP6_PLUS||{};
const {tia,doan,nhom,gio,thanh,dat,bang,luoi,hang,ps,svg,txt,hinh,vd,thu,nho,loi}=window.GI,P=s=>`<p>${s}</p>`;
function B(n,o){const a=[["🎒 Bắt đầu từ chuyện quen thuộc",o.y],["✍️ Làm từng bước",o.v],["🙋 Em thử nhé",o.u],["💡 Nhớ một câu",nho(o.n)+(o.l?loi("<b>Dễ sai:</b> "+o.l):"")]];if(o.m)a.meo=o.m;const k="t"+n;P0[k]=P0[k]||{};P0[k].g=a}
const vong=(L,ten)=>hinh(svg(300,120,`<ellipse cx="130" cy="62" rx="118" ry="52" fill="#e7f0ff" stroke="#2f6fe4" stroke-width="3"/>`+txt(24,18,ten,{s:18,c:"#2f6fe4"})+L.map((x,i)=>txt(58+(i%3)*66,50+Math.floor(i/3)*36,x,{s:19})).join("")));

/* ===== Số tự nhiên ===== */
B(1,{y:P("Mở hộp bút ra: bút chì, thước, tẩy. Gom những thứ đó vào một chỗ và đặt tên là A, em có một <b>tập hợp</b>. Mỗi món bên trong là một <b>phần tử</b>.")+vong(["0","2","4","6","8"],"A")+P("Viết ra giấy thì thay cái vòng bằng ngoặc nhọn: A = {0; 2; 4; 6; 8}.")+bang([["Viết","Nghĩa là"],["4 ∈ A","4 ở trong A"],["5 ∉ A","5 không ở trong A"]]),
 v:vd("Viết B = {x | x ∈ ℕ, 5 < x ≤ 9} bằng cách liệt kê",["Đọc thành lời: B gồm các số tự nhiên x, lớn hơn 5 và nhỏ hơn hoặc bằng 9.","Đầu này có dấu &lt;: không lấy số 5.","Đầu kia có dấu ≤: được lấy số 9.","B = <b>{6; 7; 8; 9}</b>."],tia(4,10,1,[],[6,7,8,9])),
 u:thu("C = {x ∈ ℕ | x < 4}. C có bao nhiêu phần tử?",["4","3","5"],"0; 1; 2; 3. Đừng quên số 0.",""),
 l:"viết một phần tử hai lần, hoặc quên số 0 là số tự nhiên.",n:"Dấu < thì bỏ số ở đầu mút, dấu ≤ thì lấy luôn."});
B(2,{y:P("Trong 2 506 000 đồng, chữ số 5 là năm trăm nghìn. Trong 25 đồng, chữ số 5 chỉ là năm đồng. Cùng một chữ số, <b>ngồi ghế khác thì giá trị khác</b>.")+bang([["nghìn","trăm","chục","đơn vị"],["3","5","7","2"],["3000","500","70","2"]],{chu:"3572 = 3000 + 500 + 70 + 2"})+P("Số La Mã chỉ cần ba chữ: I là 1, V là 5, X là 10. Số nhỏ đứng <b>sau</b> thì cộng (VI = 6), đứng <b>trước</b> thì trừ (IV = 4, IX = 9)."),
 v:vd("Đổi 24 sang số La Mã",["Tách theo chục trước: 24 = 10 + 10 + 4.","10 là X, 10 là X, 4 là IV.","Ghép lại: <b>XXIV</b>."])+vd("Chữ số 7 trong 4 071 215 có giá trị bao nhiêu?",["Đếm ghế từ phải sang: 5 đơn vị, 1 chục, 2 trăm, 1 nghìn, 7 chục nghìn.","Giá trị là <b>70 000</b>."]),
 u:thu("XIX là số nào?",["19","21","11"],"X là 10, IX là 9."),
 l:"viết 4 là IIII, hoặc quên số 0: “năm triệu không trăm linh hai nghìn” là 5 002 000.",n:"Chữ số nhân với giá trị của ghế nó ngồi."});
B(3,{y:P("Các số xếp hàng trên tia số. Ai đứng <b>bên trái</b> thì nhỏ hơn.")+tia(0,8,1,[[4,5,"+1"],[4,3,"−1","l"]],[3,4,5],"Liền trước 4 là 3, liền sau 4 là 5")+P("Số 0 đứng đầu hàng, không có số liền trước trong ℕ."),
 v:vd("So sánh 3 059 và 3 095",["Đếm số chữ số: đều có 4 chữ số.","So từng hàng từ trái: 3 = 3, 0 = 0.","Đến hàng chục: 5 < 9, dừng lại.","<b>3 059 < 3 095</b>"])+vd("Ba số tự nhiên liên tiếp, số ở giữa là n. Hai số kia là gì?",["Trước n một bước: n − 1.","Sau n một bước: n + 1.","Ba số là <b>n − 1; n; n + 1</b>."]),
 u:thu("Số nào lớn hơn?",["1000","999"],"1000 có 4 chữ số, 999 chỉ có 3."),
 l:"chỉ nhìn chữ số đầu tiên. Phải đếm số chữ số trước.",n:"Nhiều chữ số hơn thì lớn hơn. Bằng nhau thì so từ trái sang."});
B(4,{y:P("Đi chợ: rau 37 nghìn, cá 128 nghìn, hoa quả 63 nghìn. Cộng món nào trước cũng được, tổng không đổi. Vậy hãy chọn <b>hai món ghép thành số tròn</b>.")+hinh('<span class="gi-the v">37</span> + <span class="gi-the">128</span> + <span class="gi-the v">63</span>',"37 và 63 là một đôi: tròn 100"),
 v:vd("Tính nhanh 37 + 128 + 63",["Tìm đôi tròn trăm: 37 + 63 = 100.","Đổi chỗ cho chúng đứng cạnh nhau: (37 + 63) + 128.","100 + 128 = <b>228</b>."])+vd("Tìm x, biết 150 − x = 87",["Đọc thành chuyện: có 150, bớt đi x thì còn 87.","Phần bớt đi là 150 − 87.","x = <b>63</b>. Thử lại: 150 − 63 = 87, đúng."],doan([["150",[[8.7,"còn 87"],[6.3,"x","c"]]]])),
 u:thu("Tìm x, biết x − 20 = 35.",["55","15","35"],"Bớt 20 còn 35, vậy lúc đầu có 35 + 20."),
 l:"thấy dấu trừ là làm phép cộng ngay. 150 − x = 87 thì x = 150 − 87, không phải 150 + 87.",n:"Tìm x thì kể lại thành chuyện, xong thay vào thử lại."});
B(5,{y:P("Chia 17 cái kẹo cho 5 bạn: mỗi bạn 3 cái, còn thừa 2 cái không chia đều được nữa.")+nhom([3,3,3,3,3,2],"🍬","17 = 5 · 3 + 2")+P("Số chia · thương + số dư. <b>Số dư luôn nhỏ hơn số chia</b>, vì nếu còn đủ thì đã phát tiếp rồi."),
 v:vd("Tính nhanh 25 · 37 · 4",["Tìm đôi đẹp: 25 · 4 = 100.","100 · 37 = <b>3 700</b>."])+vd("Tính 17 · 101",["101 lần là 100 lần và 1 lần nữa.","17 · 100 + 17 · 1 = 1 700 + 17 = <b>1 717</b>."])+vd("Số nào chia cho 7 được 14, dư 2?",["7 phần, mỗi phần 14: 7 · 14 = 98.","Thêm 2 còn thừa: <b>100</b>."]),
 u:thu("Phép chia cho 6 có thể dư nhiều nhất là bao nhiêu?",["5","6","7"],"Dư 6 thì chia thêm được một lượt nữa."),
 l:"tính 17 · (100 + 1) mà quên nhân 17 với 1.",n:"Tìm các đôi đẹp: 2 với 5, 4 với 25, 8 với 125.",
 m:["Nhân với số gần tròn","Nhân với 99 thì nhân 100 rồi <b>bớt đi một lần</b>: 23 · 99 = 2 300 − 23 = 2 277. Nhân với 101 thì thêm một lần."]});
B(6,{y:P("Gấp đôi một tờ giấy, mỗi lần gấp số lớp giấy tăng gấp đôi.")+bang([["Số lần gấp","1","2","3","4"],["Số lớp","2","2·2","2·2·2","2·2·2·2"],["Viết gọn","2¹","2²","2³","*2⁴"]],{cot:1})+P("2⁴ nghĩa là <b>bốn số 2 nhân với nhau</b>. Số 2 là cơ số, số 4 là số mũ."),
 v:vd("Tính 3⁴",["Viết ra: 3 · 3 · 3 · 3.","9 · 9 = <b>81</b>."])+vd("Viết gọn 5³ · 5⁴",["Đếm: ba số 5, rồi thêm bốn số 5.","Tất cả bảy số 5 nhân nhau: <b>5⁷</b>.","Vì thế nhân hai lũy thừa cùng cơ số thì cộng số mũ."])+vd("Viết gọn 7⁹ : 7⁶",["Có chín số 7, chia bớt đi sáu số 7.","Còn ba số 7: <b>7³</b>. Chia thì trừ số mũ."]),
 u:thu("2³ bằng bao nhiêu?",["8","6","9"],"2 · 2 · 2 = 8."),
 l:"lấy cơ số nhân số mũ: 2³ = 2 · 3 = 6 là sai. Và 2³ + 2² là 8 + 4 = 12, không gộp thành 2⁵.",n:"Quên quy tắc thì viết ra thành tích rồi đếm.",
 m:["Lũy thừa của 10","10 mũ mấy thì có bấy nhiêu số 0: 10⁶ là 1 000 000. Ngược lại 300 000 = <b>3 · 10⁵</b>."]});
B(7,{y:P("Phải đi tất trước rồi mới đi giày. Phép tính cũng có thứ tự. Nhìn thử: mua 1 cái bút 2 nghìn và 3 quyển vở, mỗi quyển 4 nghìn. Hết 2 + 3 · 4 = 2 + 12 = <b>14</b> nghìn, không ai tính (2 + 3) · 4 cả.")+bang([["Lượt","Làm"],["1","trong ngoặc: ( ) rồi [ ] rồi { }"],["2","lũy thừa"],["3","nhân, chia"],["4","cộng, trừ"]]),
 v:vd("Tính 80 − [130 − (12 − 4)²]",["Ngoặc trong cùng: 12 − 4 = 8.","Lũy thừa: 8² = 64.","Ngoặc vuông: 130 − 64 = 66.","80 − 66 = <b>14</b>."])+vd("Tính 24 : 4 · 2",["Nhân và chia ngang hàng nhau: ai đứng trước làm trước.","24 : 4 = 6.","6 · 2 = <b>12</b>."]),
 u:thu("Tính 5 + 2 · 3²",["23","41","63"],"3² = 9, 2 · 9 = 18, 5 + 18 = 23."),
 l:"làm một mạch từ trái sang phải mà không nhìn dấu.",n:"Ngoặc, lũy thừa, nhân chia, cộng trừ. Mỗi dòng chỉ làm một phép."});
B(8,{y:P("12 cái bánh chia đều được cho 1, 2, 3, 4, 6 hoặc 12 người. Các số đó là <b>ước</b> của 12. Còn 12, 24, 36… là <b>bội</b> của 12.")+bang([["1 · 12","2 · 6","3 · 4"]],{hd:0,chu:"Ước đi theo từng cặp nhân nhau ra 12"})+P("12 chia hết cho 4 viết là 12 ⋮ 4."),
 v:vd("Tìm tất cả ước của 18",["Tìm từng cặp: 1 · 18, 2 · 9, 3 · 6.","Thử 4, 5: không chia hết. Đến 6 thì đã gặp rồi, dừng.","Ư(18) = <b>{1; 2; 3; 6; 9; 18}</b>."])+vd("Không tính tổng, 35 + 49 + 15 có chia hết cho 7 không?",["35 cái kẹo chia 7 túi vừa đủ, 49 cũng vừa đủ.","15 thì thừa 1.","Tổng vẫn thừa 1, nên <b>không chia hết</b>."]),
 u:thu("Số nào là bội của 6?",["18","3","20"],"18 = 6 · 3. Còn 3 là ước của 6."),
 l:"nhầm ước với bội. Ước thì không lớn hơn số đó, bội (khác 0) thì không nhỏ hơn.",n:"Tìm ước theo cặp, gặp lại nhau thì dừng."});
B(9,{y:P("Có 243 cái kẹo chia đều cho 9 bạn, liệu có vừa đủ? Lấy từng gói 100: phát 99 cái, <b>thừa 1</b>. Hai gói thừa 2. Từng gói 10: phát 9, thừa 1, bốn gói thừa 4. Còn 3 cái lẻ. Thừa tất cả 2 + 4 + 3 = 9, phát nốt là vừa đủ!")+P("Vậy chỉ cần <b>cộng các chữ số</b> là biết chia hết cho 9 (và cho 3) hay không.")+bang([["Chia hết cho","Nhìn vào"],["2","chữ số cuối: 0, 2, 4, 6, 8"],["5","chữ số cuối: 0, 5"],["3 hoặc 9","tổng các chữ số"]]),
 v:vd("2 457 chia hết cho những số nào trong 2, 3, 5, 9?",["Chữ số cuối là 7: không chia hết cho 2 và 5.","Tổng chữ số: 2 + 4 + 5 + 7 = 18.","18 chia hết cho cả 3 và 9. Vậy số này chia hết cho <b>3 và 9</b>."])+vd("Điền chữ số vào 4*7 để chia hết cho 9",["4 + 7 = 11.","Từ 11 đến 18 (số gần nhất chia hết cho 9) cần thêm 7.","Điền <b>7</b>, được 477."]),
 u:thu("Số nào chia hết cho cả 2 và 5?",["130","135","132"],"Chữ số cuối phải là 0."),
 l:"thấy số 13 tận cùng là 3 nên nói chia hết cho 3. Phải cộng chữ số: 1 + 3 = 4, không chia hết.",n:"2 và 5 nhìn chữ số cuối, 3 và 9 cộng các chữ số.",
 m:["Bỏ bớt số 9 cho nhanh","Khi cộng chữ số để xét chia hết cho 9, gạch bỏ các số 9 và các cặp có tổng 9. Số 9 453 612: gạch 9; 4 và 5; 3 và 6. Còn 1 + 2 = 3, nên không chia hết cho 9 mà chia hết cho 3."]});
B(10,{y:P("Xếp 6 viên gạch thành hình chữ nhật: 1 hàng 6, hoặc 2 hàng 3. Còn 7 viên thì chỉ xếp được 1 hàng 7. Số 7 không tách nhỏ được: đó là <b>số nguyên tố</b>.")+luoi(["xxx.ccccccc".replace(".","_"),"xxx________"],{o:24,chu:"6 = 2 · 3 là hợp số. 7 là số nguyên tố"})+P("Các số nguyên tố nhỏ hơn 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29."),
 v:vd("Phân tích 84 ra thừa số nguyên tố",["Chia cho số nguyên tố nhỏ nhất được: 84 : 2 = 42, 42 : 2 = 21.","21 không chia hết cho 2, thử 3: 21 : 3 = 7.","7 là số nguyên tố rồi, dừng.","84 = 2 · 2 · 3 · 7 = <b>2² · 3 · 7</b>."],bang([["84","2"],["42","2"],["21","3"],["7","7"],["1",""]],{hd:0})),
 u:thu("Số nào là số nguyên tố?",["23","21","1"],"21 = 3 · 7. Số 1 chỉ có một ước nên không tính."),
 l:"tưởng số lẻ nào cũng là nguyên tố. 9 = 3 · 3, 15 = 3 · 5, 51 = 3 · 17.",n:"Số nguyên tố có đúng hai ước: 1 và chính nó."});
B(11,{y:P("Có 24 quyển vở và 36 cái bút, chia thành các phần quà giống hệt nhau. Được nhiều nhất mấy phần? Số phần phải chia hết cả 24 lẫn 36.")+bang([["Ước của 24","1","2","3","4","6","8","*12"],["Ước của 36","1","2","3","4","6","9","*12"]],{hd:0,cot:1,chu:"Số chung lớn nhất là 12. ƯCLN(24, 36) = 12"})+P("12 phần, mỗi phần 2 quyển vở và 3 cái bút."),
 v:vd("Tìm ƯCLN(24, 36) bằng cách tách gạch",["24 = 2 · 2 · 2 · 3 và 36 = 2 · 2 · 3 · 3.","Lấy những viên gạch <b>cả hai cùng có</b>: hai số 2 và một số 3.","2 · 2 · 3 = <b>12</b>."],hinh('24 = <span class="gi-the v">2</span><span class="gi-the v">2</span><span class="gi-the">2</span><span class="gi-the v">3</span><br>36 = <span class="gi-the v">2</span><span class="gi-the v">2</span><span class="gi-the v">3</span><span class="gi-the">3</span>'))+vd("Rút gọn phân số 24/36",["Chia cả tử và mẫu cho ƯCLN là 12.","24 : 12 = 2, 36 : 12 = 3. Được <b>2/3</b>."]),
 u:thu("ƯCLN(8, 12) bằng bao nhiêu?",["4","2","24"],"8 và 12 cùng chia hết cho 4, số lớn hơn 4 thì không."),
 l:"lấy cả những viên gạch chỉ một bên có.",n:"Ước chung lớn nhất: chỉ lấy phần cả hai cùng có.",
 m:["Lấy số lớn trừ số bé","Ước chung của hai số cũng là ước của hiệu. ƯCLN(84, 91): 91 − 84 = 7, mà 84 chia hết cho 7, nên ƯCLN là <b>7</b>."]});
B(12,{y:P("Xe A cứ 10 phút có một chuyến, xe B cứ 15 phút. Lúc 7 giờ hai xe cùng chạy. Bao lâu nữa lại cùng chạy?")+bang([["Xe A","10","20","*30","40","50","*60"],["Xe B","15","*30","45","*60","",""]],{hd:0,cot:1,chu:"Trùng nhau lần đầu ở phút 30. BCNN(10, 15) = 30"}),
 v:vd("Tìm BCNN(12, 18) bằng cách tách gạch",["12 = 2 · 2 · 3 và 18 = 2 · 3 · 3.","Phải <b>đủ gạch để xây được cả hai số</b>: hai số 2, hai số 3.","2 · 2 · 3 · 3 = <b>36</b>."])+vd("Tìm mẫu chung của 1/4 và 1/6",["Mẫu chung là số chia hết cho cả 4 và 6.","BCNN(4, 6) = <b>12</b>."]),
 u:thu("BCNN(6, 8) bằng bao nhiêu?",["24","48","2"],"24 chia hết cho cả 6 và 8, không có số nào nhỏ hơn."),
 l:"cứ nhân luôn hai số. 6 · 8 = 48 là bội chung nhưng chưa phải nhỏ nhất.",n:"Chia quà nhiều phần nhất: ƯCLN. Hẹn gặp lại sớm nhất: BCNN.",
 m:["Thử bội của số lớn","Lấy số lớn nhân 1, 2, 3… tới khi chia hết cho số bé. BCNN(8, 12): 12 không được, 24 được. Xong: <b>24</b>."]});

/* ===== Số nguyên ===== */
B(13,{y:P("Mùa đông ở Sa Pa có hôm −2 °C, tức là dưới 0 độ hai độ. Dưới mốc 0 thì viết thêm dấu trừ ở trước: đó là <b>số nguyên âm</b>.")+tia(-5,5,1,[],[-3,0,3],"−3 và 3 cách đều số 0: hai số đối nhau")+P("Càng sang trái càng nhỏ, giống nhiệt kế càng xuống thấp càng lạnh."),
 v:vd("Sắp xếp từ nhỏ đến lớn: 4; −5; 0; −1; 2",["Số âm đứng trước. −5 lạnh hơn −1 nên −5 đứng đầu.","Rồi đến số 0.","Rồi các số dương: 2, 4.","<b>−5 < −1 < 0 < 2 < 4</b>"]),
 u:thu("Số nào lớn hơn?",["−3","−7"],"−3 độ ấm hơn −7 độ."),
 l:"nghĩ −7 > −3 vì 7 > 3.",n:"So hai số âm thì nghĩ đến nhiệt độ: lạnh hơn là nhỏ hơn."});
B(14,{y:P("Nghĩ về tiền: có tiền là số dương, nợ tiền là số âm.")+bang([["Phép tính","Kể thành chuyện","Kết quả"],["5 + (−8)","có 5, nợ 8","−3"],["(−4) + (−6)","nợ 4, nợ thêm 6","−10"],["2 − (−5)","có 2, được xóa nợ 5","7"]])+P("<b>Bớt đi một món nợ</b> thì cũng như được thêm tiền. Vì vậy trừ số âm thành cộng."),
 v:vd("Tính (−15) + 23",["Nợ 15, có 23.","Trả nợ xong còn 23 − 15 = <b>8</b>."],tia(-15,10,5,[[-15,0,"+15","l"],[0,8,"+8","l"]],[-15,0]))+vd("Tính −6 − (−10)",["Trừ số âm thành cộng: −6 + 10.","Nợ 6, có 10: còn <b>4</b>."]),
 u:thu("(−9) + 4 bằng bao nhiêu?",["−5","−13","5"],"Nợ 9, có 4, còn nợ 5."),
 l:"(−4) + (−6) = 10. Nợ thêm nợ thì vẫn là nợ: −10.",n:"Rối dấu thì kể lại thành chuyện tiền."});
B(15,{y:P("Mẹ dặn: “Bớt (bút và thước) ra khỏi cặp”. Em bớt cả bút, bớt cả thước. Dấu trừ trước ngoặc tác động lên <b>mọi số trong ngoặc</b>.")+bang([["Trước ngoặc","Khi bỏ ngoặc"],["dấu +","giữ nguyên dấu"],["dấu −","đổi hết dấu"]])+P("Thử bằng số: 10 − (5 − 2) = 10 − 3 = 7. Bỏ ngoặc: 10 − 5 + 2 = 7. Khớp!"),
 v:vd("Tính nhanh (87 − 35) − (87 + 15)",["Ngoặc đầu không có dấu trừ: 87 − 35.","Ngoặc sau có dấu trừ, đổi hết dấu: − 87 − 15.","87 và −87 hết nhau. Còn −35 − 15 = <b>−50</b>."]),
 u:thu("a − (b − c) bằng gì?",["a − b + c","a − b − c","a + b − c"],"b và −c đều đổi dấu."),
 l:"chỉ đổi dấu số đầu tiên trong ngoặc.",n:"Trước ngoặc là dấu trừ thì mọi số trong ngoặc đổi dấu."});
B(16,{y:P("Mỗi ngày em nợ thêm 2 nghìn. Sau 3 ngày: 3 · (−2) = −6 nghìn. Vậy còn âm nhân âm? Nhìn dãy này:")+bang([["2 · (−3)","−6"],["1 · (−3)","−3"],["0 · (−3)","0"],["(−1) · (−3)","*3"],["(−2) · (−3)","*6"]],{hd:0,chu:"Mỗi dòng tăng thêm 3, nên đến lượt âm nhân âm thì ra dương"}),
 v:vd("Tính (−2) · 5 · (−3) · (−1)",["Đếm số thừa số âm: có 3 số, là số lẻ. Kết quả âm.","Phần số: 2 · 5 · 3 · 1 = 30.","<b>−30</b>"])+vd("Tính nhanh (−25) · 37 · 4",["Ghép đôi đẹp: (−25) · 4 = −100.","−100 · 37 = <b>−3 700</b>."]),
 u:thu("(−3) · (−4) bằng bao nhiêu?",["12","−12","−7"],"Hai số âm, kết quả dương."),
 l:"dùng luật dấu của phép nhân cho phép cộng: (−3) + (−4) là −7, không phải số dương.",n:"Đếm số thừa số âm: chẵn thì dương, lẻ thì âm."});
B(17,{y:P("12 = 3 · 4, nhưng 12 cũng bằng (−3) · (−4). Vậy −3 và −4 cũng là ước của 12. Mỗi ước dương có <b>một bạn âm</b> đi cùng.")+bang([["Ước dương của 6","1","2","3","6"],["Bạn âm","−1","−2","−3","−6"]],{cot:1,hd:0,chu:"Số 6 có 8 ước nguyên"}),
 v:vd("Tìm các ước của −8",["Tìm ước dương trước: 1, 2, 4, 8.","Thêm các bạn âm.","<b>{±1; ±2; ±4; ±8}</b>"])+vd("Tìm x, biết −5 · x = 35",["Phần số: 35 : 5 = 7.","Âm nhân với số nào ra dương? Số âm.","x = <b>−7</b>. Thử lại: −5 · (−7) = 35."]),
 u:thu("(−20) : (−5) bằng bao nhiêu?",["4","−4","−25"],"Chia cũng theo luật dấu như nhân: hai số âm ra dương."),
 l:"quên các ước âm.",n:"Tìm ước dương trước, rồi thêm dấu ±."});

/* ===== Hình học trực quan ===== */
const dg=(n,cx,cy,r,q)=>Array.from({length:n},(_,i)=>{const a=(q||-90)*Math.PI/180+i*2*Math.PI/n;return [(cx+r*Math.cos(a)).toFixed(1),(cy+r*Math.sin(a)).toFixed(1)]});
const da=(n,cx,cy,r,q,c)=>`<path d="M${dg(n,cx,cy,r,q).map(p=>p.join(" ")).join("L")}z" fill="${c}" stroke="#1c2147" stroke-width="3" stroke-linejoin="round"/>`;
B(18,{y:P("Biển nhường đường, viên gạch lát nền, ô tổ ong: ba hình này có <b>các cạnh bằng nhau và các góc bằng nhau</b>.")+hinh(svg(320,130,da(3,56,68,48,-90,"#ffc9c9")+da(4,160,58,52,-45,"#a5d8ff")+da(6,268,56,46,0,"#ffec99")+txt(56,122,"mỗi góc 60°",{s:14})+txt(160,122,"mỗi góc 90°",{s:14})+txt(268,122,"mỗi góc 120°",{s:14}))),
 v:vd("Vẽ tam giác đều cạnh 4 cm bằng thước và compa",["Vẽ đoạn AB = 4 cm.","Mở compa đúng 4 cm. Cắm vào A quay một cung.","Giữ nguyên compa, cắm vào B quay một cung nữa. Hai cung gặp nhau ở C.","Nối C với A và B. Xong, vì cả ba cạnh đều là 4 cm."],hinh(svg(200,150,'<path d="M40 130H160L100 26z" fill="#ffe3e3" stroke="#1c2147" stroke-width="3"/><path d="M120 41A120 120 0 0 0 77 16M80 41A120 120 0 0 1 123 16" fill="none" stroke="#e8590c" stroke-width="2.5" stroke-dasharray="5 4"/>'+txt(28,140,"A")+txt(172,140,"B")+txt(100,10,"C"))))+vd("Ghép 6 tam giác đều được hình gì?",["Xếp 6 tam giác chung một đỉnh ở giữa.","Mỗi góc 60°, sáu góc là 360°, vừa khít một vòng.","Được một <b>lục giác đều</b>."],hinh(svg(140,120,da(6,70,60,52,0,"#fff3bf")+dg(6,70,60,52,0).map(p=>`<path d="M70 60L${p[0]} ${p[1]}" stroke="#e8590c" stroke-width="2"/>`).join("")))),
 u:thu("Lục giác đều có mấy cạnh?",["6","5","8"],"“Lục” nghĩa là sáu."),
 l:"thấy bốn cạnh bằng nhau là nói hình vuông. Hình thoi cũng có bốn cạnh bằng nhau, nhưng góc không vuông.",n:"Đều nghĩa là cạnh bằng nhau và góc cũng bằng nhau."});
B(19,{y:hinh(svg(330,170,'<rect x="20" y="16" width="110" height="52" fill="#a5d8ff" stroke="#1c2147" stroke-width="3"/><path d="M245 8L300 42L245 76L190 42z" fill="#ffec99" stroke="#1c2147" stroke-width="3"/><path d="M20 146L46 100H146L120 146z" fill="#b2f2bb" stroke="#1c2147" stroke-width="3"/><path d="M190 146L216 100H274L300 146z" fill="#ffc9c9" stroke="#1c2147" stroke-width="3"/>'+txt(75,86,"chữ nhật",{s:14})+txt(245,92,"thoi",{s:14})+txt(75,164,"bình hành",{s:14})+txt(245,164,"thang cân",{s:14})))+P("Hãy tưởng tượng một khung bốn thanh có khớp xoay. Khung chữ nhật <b>đẩy nghiêng</b> đi thành hình bình hành. Khung vuông đẩy nghiêng thành hình thoi. Cạnh không đổi, chỉ góc đổi."),
 v:vd("Tứ giác có 4 cạnh bằng nhau, góc không vuông. Hình gì?",["4 cạnh bằng nhau: là hình vuông hoặc hình thoi.","Góc không vuông nên loại hình vuông.","Là <b>hình thoi</b>."])+vd("Làm sao phân biệt bình hành và thang cân?",["Bình hành có hai cặp cạnh song song.","Thang cân chỉ có một cặp song song (hai đáy), hai đáy dài khác nhau.","Hai cạnh bên của thang cân bằng nhau, như cái thang chụm đầu."]),
 u:thu("Hình nào có hai đường chéo bằng nhau?",["chữ nhật","thoi","bình hành"],"Hình chữ nhật và thang cân có hai đường chéo bằng nhau."),
 l:"gọi hình bình hành là hình thoi. Hình thoi phải có cả 4 cạnh bằng nhau.",n:"Nhìn cạnh trước, rồi nhìn góc, là gọi đúng tên hình."});
B(20,{y:P("Rào quanh vườn thì cần <b>chu vi</b>. Trồng cỏ kín vườn thì cần <b>diện tích</b>.")+P("Mọi công thức diện tích đều từ hình chữ nhật mà ra. Hình bình hành: cắt một góc ghép sang bên là thành hình chữ nhật.")+hinh(svg(320,100,'<path d="M10 84L45 16H145L110 84z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M45 16V84H10z" fill="#ffc078" stroke="#1c2147" stroke-width="2"/>'+txt(166,58,"→",{s:24,c:"#e8590c"})+'<path d="M190 16H290V84H190z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M290 16V84H255z" fill="#ffc078" stroke="#1c2147" stroke-width="2"/>'))+bang([["Hình","Diện tích"],["chữ nhật","dài · rộng"],["bình hành","đáy · chiều cao"],["thoi","chéo · chéo : 2"],["thang","(đáy + đáy) · cao : 2"]]),
 v:vd("Vườn chữ nhật dài 12 m, rộng 8 m. Tính chu vi và diện tích.",["Đi một vòng: 12 + 8 + 12 + 8 = <b>40 m</b>.","Phủ kín: 12 · 8 = <b>96 m²</b>."])+vd("Hình thang có hai đáy 6 cm và 10 cm, cao 5 cm. Tính diện tích.",["Lật ngược một hình thang nữa ghép vào thì thành hình bình hành, đáy dài 6 + 10 = 16 cm.","Hình bình hành: 16 · 5 = 80 cm².","Hình thang là một nửa: <b>40 cm²</b>."],hinh(svg(300,96,'<path d="M40 12H100L150 82H10z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M100 12H240L210 82H150z" fill="#ffe8cc" stroke="#1c2147" stroke-width="3" stroke-dasharray="7 5"/>'))),
 u:thu("Hình thoi có hai đường chéo 6 cm và 4 cm. Diện tích là bao nhiêu?",["12 cm²","24 cm²","10 cm²"],"Khung chữ nhật bao quanh rộng 6 · 4 = 24, hình thoi là một nửa."),
 l:"quên chia 2 ở hình thoi và hình thang, hoặc lấy cạnh bên làm chiều cao.",n:"Quên công thức thì cắt ghép về hình chữ nhật."});
B(21,{y:P("Gấp đôi tờ giấy, cắt nửa con bướm rồi mở ra: hai cánh khít nhau. Nếp gấp chính là <b>trục đối xứng</b>.")+hinh(svg(200,120,'<path d="M100 30Q50 -10 24 30Q14 60 70 66Q30 74 44 104Q70 118 100 78Q130 118 156 104Q170 74 130 66Q186 60 176 30Q150 -10 100 30z" fill="#ffd8a8" stroke="#1c2147" stroke-width="3"/><path d="M100 4V118" stroke="#e03131" stroke-width="3" stroke-dasharray="7 5"/>'))+bang([["Hình","Số trục"],["thang cân","1"],["chữ nhật, thoi","2"],["tam giác đều","3"],["vuông","4"],["lục giác đều","6"],["tròn","vô số"],["bình hành","0"]]),
 v:vd("Đường chéo hình chữ nhật có phải trục đối xứng không?",["Lấy tờ giấy A4, gấp theo đường chéo.","Hai nửa không khít, góc bị thò ra.","<b>Không phải</b>. Chữ nhật chỉ có 2 trục: gấp ngang và gấp dọc."])+vd("Chữ nào có trục đối xứng: A, F, H?",["A: gấp dọc ở giữa, khít.","F: gấp kiểu nào cũng không khít.","H: gấp dọc hay ngang đều khít. Vậy <b>A và H</b> có trục."]),
 u:thu("Hình vuông có mấy trục đối xứng?",["4","2","1"],"Gấp ngang, gấp dọc và gấp theo hai đường chéo."),
 l:"nhìn hình cân đối rồi đoán. Hãy tưởng tượng gấp thật.",n:"Gấp lại mà khít thì nếp gấp là trục đối xứng."});
B(22,{y:P("Quay chong chóng <b>nửa vòng</b>, trông vẫn y như cũ. Điểm ở giữa là <b>tâm đối xứng</b>.")+hinh(svg(320,110,'<path d="M30 80L60 26H140L110 80z" fill="#b2f2bb" stroke="#1c2147" stroke-width="3"/><circle cx="85" cy="53" r="6" fill="#e03131"/><path d="M220 86L260 20L300 86z" fill="#ffc9c9" stroke="#1c2147" stroke-width="3"/>'+txt(85,102,"có tâm",{s:14})+txt(260,104,"không có tâm",{s:14})),"Quay nửa vòng, tam giác bị lộn ngược nên không trùng")+P("Cách thử: xoay ngược tờ giấy lại. Hình vẫn như cũ thì có tâm đối xứng."),
 v:vd("Chữ nào có tâm đối xứng: N, S, A?",["Xoay ngược tờ giấy.","N vẫn là N, S vẫn là S.","A bị lộn đầu xuống. Vậy <b>N và S</b> có tâm đối xứng."]),
 u:thu("Hình nào không có tâm đối xứng?",["tam giác đều","hình vuông","hình bình hành"],"Quay nửa vòng thì tam giác lộn ngược."),
 l:"lẫn trục với tâm. Bình hành có tâm mà không có trục, tam giác đều có trục mà không có tâm.",n:"Trục thì gấp lại. Tâm thì quay ngược lại."});

/* ===== Phân số, số thập phân ===== */
B(23,{y:P("Bánh chia 4 phần ăn 2 phần, hay chia 2 phần ăn 1 phần, cũng là <b>nửa cái bánh</b>.")+thanh([[2,1,"1/2"],[4,2,"2/4"],[6,3,"3/6"]],"Cắt nhỏ hơn, lấy nhiều miếng hơn, phần bánh vẫn thế")+P("Vì vậy nhân hay chia cả tử và mẫu cho cùng một số thì phân số không đổi."),
 v:vd("Rút gọn 18/−24",["Mẫu âm thì đưa dấu trừ lên trên: −18/24.","18 và 24 cùng chia hết cho 6.","Chia cả hai cho 6: <b>−3/4</b>."])+vd("Tìm x, biết x/6 = 10/15",["Rút gọn vế phải: 10/15 = 2/3.","Mẫu 3 thành 6 là nhân 2, tử cũng nhân 2.","x = 2 · 2 = <b>4</b>."]),
 u:thu("Phân số nào bằng 2/3?",["8/12","4/5","3/2"],"2 · 4 = 8, 3 · 4 = 12."),
 l:"chia tử mà quên chia mẫu. Hoặc cộng cùng một số vào tử và mẫu: 2/3 khác 3/4.",n:"Trên làm gì, dưới làm nấy (chỉ nhân hoặc chia).",
 m:["Nhân chéo để kiểm tra","Muốn biết hai phân số có bằng nhau không, nhân chéo: 6/9 và 10/15 có 6 · 15 = 90 và 9 · 10 = 90. <b>Bằng nhau</b>."]});
B(24,{y:P("3/8 cái bánh và 1/3 cái bánh, phần nào nhiều hơn? Miếng to nhỏ khác nhau thì khó so. <b>Cắt lại cho các miếng bằng nhau</b> rồi đếm miếng.")+thanh([[24,9,"3/8"],[24,8,"1/3","c"]],"Cắt thành 24 miếng: 9 miếng và 8 miếng")+P("Hỗn số 2¾ là 2 cái bánh nguyên và thêm 3/4 cái."),
 v:vd("So sánh 3/8 và 1/3",["Số chia hết cho cả 8 và 3 là 24.","3/8 = 9/24, còn 1/3 = 8/24.","9 miếng nhiều hơn 8 miếng: <b>3/8 > 1/3</b>."])+vd("Đổi 3⅖ ra phân số",["Mỗi bánh nguyên cắt 5 miếng: 3 bánh là 15 miếng.","Thêm 2 miếng là 17 miếng.","<b>17/5</b>"],thanh([[5,5,"1"],[5,5,"1"],[5,5,"1"],[5,2,"2/5","c"]])),
 u:thu("Phân số nào lớn hơn?",["3/5","3/7"],"Cùng 3 miếng, bánh cắt 5 thì miếng to hơn."),
 l:"so tử số khi mẫu còn khác nhau. Với số âm thì ngược lại: −1/2 < −1/3.",n:"Cùng cỡ miếng rồi mới đếm miếng.",
 m:["So với một nửa, so với 1","3/7 chưa tới một nửa, 5/9 quá một nửa, vậy 5/9 lớn hơn. Còn 8/9 và 7/8 thì xem ai <b>thiếu ít hơn</b> để đủ 1: 8/9 chỉ thiếu 1/9 nên lớn hơn."]});
B(25,{y:P("Sáng đọc 1/4 cuốn truyện, tối đọc 1/3. Cộng thế nào? Chia cả cuốn thành 12 phần bằng nhau: sáng 3 phần, tối 4 phần.")+thanh([[12,3,"sáng"],[12,4,"tối","c"]],"3/12 + 4/12 = 7/12"),
 v:vd("Tính 5/6 − 3/4",["Cắt cùng cỡ miếng: 12 chia hết cho 6 và 4.","5/6 = 10/12, 3/4 = 9/12.","10 miếng bớt 9 miếng: <b>1/12</b>."])+vd("Tính nhanh 2/7 + 3/5 + 5/7",["2/7 và 5/7 là một đôi: cộng lại bằng 1.","1 + 3/5 = <b>8/5</b>."]),
 u:thu("1/2 + 1/3 bằng bao nhiêu?",["5/6","2/5","1/5"],"3/6 + 2/6 = 5/6."),
 l:"cộng tử với tử, mẫu với mẫu: 1/2 + 1/3 = 2/5. Vô lí, vì 2/5 còn nhỏ hơn 1/2.",n:"Cùng mẫu thì chỉ cộng tử, giữ nguyên mẫu."});
B(26,{y:P("Có 3/4 cái bánh, em ăn <b>một nửa chỗ đó</b>. Cắt đôi từng miếng: cả bánh thành 8 miếng, em ăn 3 miếng.")+thanh([[4,3,"3/4"],[8,3,"3/8","c"]],"1/2 · 3/4 = 3/8: trên nhân trên, dưới nhân dưới")+P("Còn 3 : 1/2 nghĩa là: 3 cái bánh, mỗi phần nửa cái, được mấy phần? 6 phần, bằng 3 · 2. Vì thế chia thì <b>lật ngược số chia rồi nhân</b>."),
 v:vd("Tính 4/9 · 15/8",["Rút gọn trước cho số nhỏ. 4 và 8 cùng chia 4: còn 1 và 2.","15 và 9 cùng chia 3: còn 5 và 3.","1/3 · 5/2 = <b>5/6</b>."])+vd("Tính 3/5 : 9/10",["Lật số chia: 9/10 thành 10/9.","3/5 · 10/9 = 30/45.","Rút gọn: <b>2/3</b>."]),
 u:thu("2 : 1/3 bằng bao nhiêu?",["6","2/3","1/6"],"2 cái bánh, mỗi phần 1/3 cái, được 6 phần."),
 l:"lật nhầm số đứng trước. Chỉ lật số chia, đứng sau dấu chia.",n:"Nhân: trên nhân trên, dưới nhân dưới. Chia: lật số sau rồi nhân."});
B(27,{y:P("Hai câu hỏi hay gặp nhất về phân số:")+thanh([[3,2,"2/3"]],"Cả lớp 36 bạn chia 3 ô, mỗi ô 12 bạn. 2 ô là 24 bạn")+thanh([[5,2,"2/5","c"]],"2 ô là 40 trang, mỗi ô 20 trang. Cả sách 5 ô là 100 trang")+P("Dù hỏi kiểu nào, cũng <b>tìm 1 ô trước</b>."),
 v:vd("2/3 của 36 bạn là bao nhiêu bạn?",["Chia 36 thành 3 ô: mỗi ô 12.","Lấy 2 ô: 12 · 2 = <b>24 bạn</b>."])+vd("Đã đọc 40 trang, bằng 2/5 cuốn sách. Sách dày mấy trang?",["2 ô là 40 trang, 1 ô là 20 trang.","Cả sách có 5 ô: 20 · 5 = <b>100 trang</b>.","Thử lại: 2/5 của 100 là 40, đúng."]),
 u:thu("3/4 số kẹo là 12 viên. Có tất cả mấy viên?",["16","9","48"],"3 ô là 12, 1 ô là 4, 4 ô là 16."),
 l:"không phân biệt số đã cho là cả thanh hay chỉ một phần.",n:"Tìm 1 ô trước, rồi mới tìm cái đề hỏi.",
 m:["Tính một phép","Đã quen vẽ ô thì làm thẳng: biết cả, tìm phần thì <b>nhân</b> (36 · 2/3 = 24). Biết phần, tìm cả thì <b>chia</b> (40 : 2/5 = 40 · 5/2 = 100)."]});
B(28,{y:P("Chia 1 mét thành 10 phần, mỗi phần là 0,1 m. Chia tiếp mỗi phần thành 10 thì được 0,01 m. Số thập phân là phân số có mẫu 10, 100, 1000…")+bang([["đơn vị",",","phần mười","phần trăm"],["3",",","0","8"],["3",",","1","0"]],{chu:"3,08 và 3,1 (viết thêm 0 thành 3,10)"}),
 v:vd("So sánh 3,08 và 3,1",["Viết cho bằng số chữ số: 3,08 và 3,10.","8 phần trăm nhỏ hơn 10 phần trăm.","<b>3,08 < 3,1</b>"])+vd("So sánh −2,7 và −2,65",["Bỏ dấu âm, so như thường: 2,70 > 2,65.","Số âm thì ngược lại, giống nhiệt độ.","<b>−2,7 < −2,65</b>"]),
 u:thu("7/100 viết thành số thập phân nào?",["0,07","0,7","7,00"],"7 ở hàng phần trăm, hàng phần mười là 0."),
 l:"nghĩ 3,08 > 3,1 vì 8 > 1.",n:"Thêm số 0 vào cuối cho hai số dài bằng nhau rồi so."});
B(29,{y:P("Giống tính tiền: 2,5 nghìn thêm 0,35 nghìn. Muốn cộng đúng thì đồng thẳng với đồng, tức là <b>dấu phẩy thẳng dấu phẩy</b>.")+hinh(dat("+",["2,50","0,35"],"2,85")),
 v:vd("Tính 1,25 · 0,4",["Bỏ dấu phẩy, nhân bình thường: 125 · 4 = 500.","Đếm chữ số sau dấu phẩy: 2 và 1, tất cả 3.","Đặt dấu phẩy để có 3 chữ số phía sau: 0,500 = <b>0,5</b>."])+vd("Tính 7,2 : 0,08",["Chia cho số có dấu phẩy thì khó. Nhân cả hai với 100.","7,2 thành 720, 0,08 thành 8. Thương không đổi.","720 : 8 = <b>90</b>."]),
 u:thu("3,45 · 10 bằng bao nhiêu?",["34,5","3,450","345"],"Nhân 10 thì dấu phẩy dời sang phải 1 chữ số."),
 l:"cộng trừ mà viết thẳng từ bên phải, quên dấu phẩy.",n:"Cộng trừ: thẳng dấu phẩy. Nhân: đếm chữ số sau dấu phẩy.",
 m:["Nhân chia với 0,5 và 0,25","Nhân 0,5 là <b>chia đôi</b>, nhân 0,25 là <b>chia 4</b>. Ngược lại, chia cho 0,5 là gấp đôi: 7 : 0,5 = 14."]});
B(30,{y:P("Áo giá 198 500 đồng, mẹ nói “khoảng 200 nghìn”. Làm tròn là tìm <b>số tròn ở gần nhất</b>.")+tia(3.1,3.2,0.01,[],[3.15],"3,1468 nằm giữa 3,14 và 3,15, gần 3,15 hơn")+P("Mẹo nhìn: xem chữ số ngay bên phải hàng cần làm tròn. Từ 5 trở lên là đã quá nửa đường, đi tiếp lên."),
 v:vd("Làm tròn 72 349 đến hàng nghìn",["Hàng nghìn là chữ số 2.","Ngay bên phải là 3, nhỏ hơn 5: chưa được nửa đường, giữ nguyên.","Các chữ số sau thay bằng 0: <b>72 000</b>."])+vd("Làm tròn 3,1468 đến hàng phần trăm",["Hàng phần trăm là chữ số 4.","Ngay bên phải là 6: đã quá nửa đường, thêm 1.","<b>3,15</b>"]),
 u:thu("Làm tròn 4,83 đến hàng phần mười.",["4,8","4,9","5"],"Ngay sau số 8 là 3, nhỏ hơn 5."),
 l:"nhìn chữ số cuối cùng thay vì chữ số ngay bên phải. Hoặc viết 72 thay cho 72 000.",n:"Chỉ nhìn một chữ số ngay bên phải: dưới 5 thì giữ, từ 5 thì thêm 1."});
B(31,{y:P("Lớp có 40 bạn, 14 bạn nữ. Nếu lớp có <b>đúng 100 bạn</b> với tỉ lệ như thế thì có bao nhiêu bạn nữ? 35 bạn. Nói gọn là 35%.")+doan([["Giá cũ",[[10,"100%","v"]]],["Giá mới",[[8,"80%","l"],[2,"20%","-"]]]],"Giảm 20% thì còn trả 80%"),
 v:vd("Áo giá 150 nghìn, giảm 20%. Phải trả bao nhiêu?",["10% của 150 nghìn là 15 nghìn, 20% là 30 nghìn.","150 − 30 = <b>120 nghìn đồng</b>."])+vd("Tỉ số của 30 phút và 2 giờ?",["Đổi cho cùng đơn vị: 2 giờ là 120 phút.","30/120 = <b>1/4</b>."])+vd("Bản đồ tỉ lệ 1 : 100 000. Đo trên bản đồ 3 cm thì ngoài đời bao xa?",["1 cm trên bản đồ là 100 000 cm ngoài đời, tức là 1 km.","3 cm là <b>3 km</b>."]),
 u:thu("Lớp 25 bạn, 5 bạn đeo kính. Chiếm bao nhiêu phần trăm?",["20%","5%","25%"],"5/25 = 20/100."),
 l:"giảm 20% mà tưởng giá mới là 20%. Còn phải trả 80%.",n:"Phần trăm là số phần khi cả thảy có 100.",
 m:["Đổi chỗ phần trăm","a% của b bằng b% của a. 16% của 25 khó nhẩm, đổi thành <b>25% của 16</b>, là một phần tư của 16, bằng 4."]});

/* ===== Hình học cơ bản ===== */
const D=(x,y,t,dx,dy)=>`<circle cx="${x}" cy="${y}" r="5" fill="#e03131"/>`+txt(x+(dx||0),y+(dy==null?-11:dy),t);
B(32,{y:P("Chấm đầu bút xuống giấy là một <b>điểm</b>. Kẻ một nét thẳng rồi tưởng tượng nó dài mãi về hai phía, đó là <b>đường thẳng</b>.")+hinh(svg(300,110,'<path d="M6 84L294 26" stroke="#2f6fe4" stroke-width="3.5"/>'+D(70,71,"A")+D(200,45,"B")+D(150,96,"C",16,6)+txt(286,16,"d",{c:"#2f6fe4"})),"A ∈ d và B ∈ d (nằm trên d). C ∉ d (nằm ngoài d)")+P("Hai đường thẳng: cắt nhau tại một điểm như cái kéo, hoặc song song như hai đường ray."),
 v:vd("Có 4 điểm, không có 3 điểm nào thẳng hàng. Kẻ được mấy đường thẳng qua hai điểm?",["Từ mỗi điểm kẻ tới 3 điểm còn lại: 4 · 3 = 12.","Nhưng đường AB và đường BA là một, nên mỗi đường bị đếm hai lần.","12 : 2 = <b>6</b> đường."],hinh(svg(190,120,[[30,20],[160,28],[20,104],[150,98]].map((p,i,A)=>A.slice(i+1).map(q=>`<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="#2f6fe4" stroke-width="2.5"/>`).join("")+`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e03131"/>`).join("")))),
 u:thu("Qua hai điểm phân biệt kẻ được mấy đường thẳng?",["1","2","vô số"],"Đặt thước qua hai điểm chỉ có một cách."),
 l:"nghĩ đường thẳng có hai đầu. Nét vẽ dừng lại vì hết giấy thôi.",n:"Hai điểm thì chỉ có một đường thẳng đi qua."});
B(33,{y:P("Đèn pin bật lên: ánh sáng bắt đầu từ đèn rồi đi mãi về một phía. Đó là <b>tia</b>. Chỗ bắt đầu gọi là <b>gốc</b>, đọc tên gốc trước.")+hinh(svg(320,84,'<path d="M20 44H300" stroke="#2f6fe4" stroke-width="3.5"/>'+D(70,44,"A")+D(160,44,"B")+D(250,44,"C")+'<path d="M160 58H286l-9 -6m9 6l-9 6M160 58H34l9 -6m-9 6l9 6" fill="none" stroke="#e8590c" stroke-width="2.5"/>'),"Tia BA và tia BC: chung gốc B, đi hai hướng ngược nhau")+P("Chung gốc, ngược hướng và thẳng hàng: <b>hai tia đối nhau</b>. Chung gốc, cùng hướng: <b>hai tia trùng nhau</b>."),
 v:vd("Trên hình, tia AB và tia AC thế nào với nhau?",["Gốc đều là A.","Đứng ở A nhìn về B hay nhìn về C cũng là một hướng.","Hai tia <b>trùng nhau</b>."]),
 u:thu("Tia MN có gốc là điểm nào?",["M","N","cả hai"],"Chữ đứng trước là gốc."),
 l:"cho rằng tia AB và tia BA là một. Gốc khác nhau thì là hai tia khác nhau.",n:"Tia có một đầu. Chữ viết trước là gốc."});
B(34,{y:P("Căng sợi dây giữa hai cọc A và B. Phần dây ở giữa là <b>đoạn thẳng</b> AB. Có hai đầu nên đo được độ dài.")+hinh(svg(320,86,'<path d="M20 40H300" stroke="#2f6fe4" stroke-width="5"/>'+D(20,40,"A")+D(125,40,"M")+D(300,40,"B")+txt(72,68,"3 cm",{s:14,c:"#e8590c"})+txt(212,68,"5 cm",{s:14,c:"#e8590c"})),"M nằm giữa A và B: AM + MB = AB"),
 v:vd("M nằm giữa A và B, AM = 3 cm, AB = 8 cm. Tính MB.",["Vẽ hình, ghi số đo.","Cả đoạn 8 cm, bớt phần AM 3 cm.","MB = 8 − 3 = <b>5 cm</b>."]),
 u:thu("C nằm giữa D và E, DC = 4 cm, CE = 6 cm. DE dài bao nhiêu?",["10 cm","2 cm","6 cm"],"4 + 6 = 10."),
 l:"cộng hai đoạn mà không xem điểm có nằm giữa không.",n:"Vẽ hình trước, ghi số lên hình, rồi mới cộng trừ."});
B(35,{y:P("Muốn bẻ đôi thanh kẹo cho công bằng thì bẻ ở <b>chính giữa</b>. Điểm đó gọi là <b>trung điểm</b>.")+hinh(svg(320,86,'<path d="M20 40H300" stroke="#2f6fe4" stroke-width="5"/>'+D(20,40,"A")+D(160,40,"M")+D(300,40,"B")+txt(90,68,"4,5 cm",{s:14,c:"#e8590c"})+txt(230,68,"4,5 cm",{s:14,c:"#e8590c"}))),
 v:vd("AB = 9 cm, M là trung điểm của AB. Tính MA.",["Chia đôi cả đoạn.","9 : 2 = <b>4,5 cm</b>."])+vd("MA = MB thì M chắc chắn là trung điểm của AB chưa?",["Vẽ thử tam giác có MA = MB, đỉnh M ở trên cao.","M cách đều A và B nhưng không nằm trên đoạn AB.","<b>Chưa chắc</b>. Phải thêm điều kiện M nằm giữa A và B."],hinh(svg(200,100,'<path d="M30 84H170L100 16z" fill="none" stroke="#2f6fe4" stroke-width="3"/>'+D(30,84,"A",-14,6)+D(170,84,"B",14,6)+D(100,16,"M",18,4)))),
 u:thu("I là trung điểm của CD, IC = 7 cm. CD dài bao nhiêu?",["14 cm","3,5 cm","7 cm"],"Hai nửa bằng nhau: 7 + 7."),
 l:"đề cho một nửa mà lại chia đôi tiếp.",n:"Trung điểm: nằm giữa và cách đều hai đầu."});
B(36,{y:P("Mở cái kéo ra: hai lưỡi kéo chung một chốt. Hai tia chung gốc tạo thành một <b>góc</b>. Cái chốt là <b>đỉnh</b>, hai lưỡi là hai <b>cạnh</b>.")+hinh(svg(240,130,'<path d="M40 104L200 104M40 104L160 20" stroke="#2f6fe4" stroke-width="4"/><path d="M84 104A44 44 0 0 0 76 79" fill="none" stroke="#e8590c" stroke-width="4"/>'+D(40,104,"O",-14,8)+txt(212,110,"x")+txt(172,18,"y")),"Góc xOy: chữ O ở giữa, vì O là đỉnh")+P("Hai lưỡi kéo mở thẳng băng ra thì được <b>góc bẹt</b>."),
 v:vd("Ba tia chung gốc Ox, Oy, Oz tạo thành mấy góc?",["Cứ hai tia tạo thành một góc.","Ghép đôi: Ox với Oy, Oy với Oz, Ox với Oz.","Có <b>3 góc</b>."]),
 u:thu("Góc ABC có đỉnh là điểm nào?",["B","A","C"],"Đỉnh luôn viết ở giữa."),
 l:"nghĩ cạnh vẽ dài thì góc lớn. Góc lớn hay nhỏ là do <b>mở rộng</b> hay hẹp.",n:"Chữ ở giữa là đỉnh của góc."});
B(37,{y:P("Đo góc bằng <b>độ</b> (°). Góc của quyển vở là 90°, lấy nó làm mốc.")+hinh(svg(330,110,[[14,40,"nhọn"],[92,90,"vuông"],[196,130,"tù"],[288,180,"bẹt"]].map(g=>{const x=g[0],a=g[1]*Math.PI/180;return `<path d="M${x} 74h40M${x} 74L${(x+40*Math.cos(a)).toFixed(1)} ${(74-40*Math.sin(a)).toFixed(1)}" stroke="#2f6fe4" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="74" r="4" fill="#e03131"/>`+txt(g[1]===180?x:x+18,100,g[2],{s:15})}).join("")),"Nhọn: dưới 90°. Tù: từ trên 90° đến dưới 180°. Bẹt: đúng 180°"),
 v:vd("Đo góc bằng thước đo góc thế nào?",["Đặt tâm thước trùng với đỉnh góc.","Xoay cho một cạnh nằm đúng vạch 0.","Đi từ vạch 0 đó theo cùng vòng số, đọc số ở cạnh kia."])+vd("Lúc 3 giờ, góc giữa hai kim là bao nhiêu?",["Một vòng 360° chia 12 khoảng, mỗi khoảng 30°.","Từ số 12 đến số 3 có 3 khoảng.","3 · 30° = <b>90°</b>."],gio([[3,0]])),
 u:thu("Góc 120° là góc gì?",["góc tù","góc nhọn","góc vuông"],"Lớn hơn 90° và nhỏ hơn 180°."),
 l:"đọc nhầm vòng số. Nhìn góc trước: góc nhọn mà đọc ra 130° là sai ngay.",n:"So với góc quyển vở: hẹp hơn là nhọn, rộng hơn là tù."});

/* ===== Dữ liệu, xác suất ===== */
const cot=(L,mx,b,chu,k2)=>{const H=120,g=k2?74:56;let s="";for(let v=0;v<=mx;v+=b){const y=20+H-v/mx*H;s+=`<path d="M44 ${y}H${60+L.length*g}" stroke="#dbe4ff" stroke-width="1.5"/>`+txt(36,y+5,v,{a:"end",s:13})}L.forEach((r,i)=>{const x=60+i*g;(k2?[r[1],r[2]]:[r[1]]).forEach((v,j)=>{const h=v/mx*H;s+=`<rect x="${x+j*26}" y="${20+H-h}" width="${k2?24:32}" height="${h}" fill="${j?"#ff922b":"#4c8dff"}" stroke="#1c2147" stroke-width="2"/>`});s+=txt(x+(k2?25:16),20+H+20,r[0],{s:14})});s+=`<path d="M44 14V${20+H}H${64+L.length*g}" fill="none" stroke="#1c2147" stroke-width="2.5"/>`;return hinh(svg(70+L.length*g,170,s),chu)};
B(38,{y:P("Lớp sắp đi tham quan, cô phát phiếu hỏi từng bạn thích đi đâu. Các câu trả lời là <b>dữ liệu</b>.")+bang([["Là số (số liệu)","Không phải số"],["chiều cao 145 cm","thích đi biển"],["điểm 8","màu xanh"]])+P("Muốn có dữ liệu thì quan sát, làm thí nghiệm, phát phiếu hỏi, hoặc tra sách."),
 v:vd("Ghi chiều cao các bạn: 142 cm, 150 cm, 5 m, 138 cm. Số nào vô lí?",["Tưởng tượng từng bạn.","5 m cao hơn cả ngôi nhà một tầng.","<b>5 m</b> là vô lí, phải kiểm tra lại."]),
 u:thu("Muốn biết môn thể thao lớp 6A thích, nên hỏi ai?",["các bạn lớp 6A","các bạn lớp 9","thầy hiệu trưởng"],"Hỏi đúng người cần tìm hiểu."),
 l:"cứ nghĩ dữ liệu phải là số. Màu sắc, tên món ăn cũng là dữ liệu.",n:"Hỏi đúng người, ghi đủ, bỏ những số vô lí."});
B(39,{y:P("40 tờ phiếu rời rạc nhìn rất rối. Gom lại thành <b>bảng</b> hoặc vẽ thành <b>biểu đồ tranh</b> thì nhìn là thấy.")+bang([["Lớp","Sách quyên góp"],["6A","📚📚📚"],["6B","📚📚"],["6C","📚📚📚📚"]],{chu:"Mỗi 📚 là 10 quyển"}),
 v:vd("Lớp 6C góp nhiều hơn lớp 6B mấy quyển?",["Đọc ghi chú trước: mỗi hình là 10 quyển.","6C có 4 hình là 40 quyển, 6B có 2 hình là 20 quyển.","40 − 20 = <b>20 quyển</b>."]),
 u:thu("Mỗi 🍎 là 5 quả. 🍎🍎🍎 là bao nhiêu quả?",["15","3","8"],"3 · 5 = 15."),
 l:"đếm hình rồi trả lời luôn số hình. Nửa hình thì tính nửa giá trị.",n:"Đọc ghi chú trước khi đếm."});
B(40,{y:P("Muốn biết tháng nào bán nhiều kem nhất, nhìn <b>cột nào cao nhất</b>.")+cot([["T4",20],["T5",30],["T6",45],["T7",40]],50,10,"Số que kem bán được mỗi ngày"),
 v:vd("Tháng 6 bán nhiều hơn tháng 5 mấy que?",["Từ đỉnh cột T6 gióng ngang sang trục số: ở giữa 40 và 50 là 45.","Cột T5 cao đúng vạch 30.","45 − 30 = <b>15 que</b>."])+vd("Tự vẽ biểu đồ cột thế nào?",["Vẽ hai trục. Trục ngang ghi tên, trục đứng ghi số.","Chia trục đứng thành các vạch đều nhau, bắt đầu từ 0.","Vẽ các cột rộng bằng nhau, cách đều. Nhớ ghi tên biểu đồ."]),
 u:thu("Nhìn biểu đồ trên, tháng nào bán ít nhất?",["T4","T5","T7"],"Cột T4 thấp nhất."),
 l:"không xem mỗi vạch là bao nhiêu. Có biểu đồ mỗi vạch là 5, có biểu đồ mỗi vạch là 100.",n:"Đọc tên biểu đồ, xem mỗi vạch là bao nhiêu, rồi mới đọc cột."});
B(41,{y:P("Muốn so bạn nam và bạn nữ ở từng lớp, đặt <b>hai cột cạnh nhau</b>, mỗi bên một màu. Đó là biểu đồ cột kép.")+cot([["6A",18,22],["6B",20,19],["6C",21,16]],25,5,"Xanh: nam. Cam: nữ",1),
 v:vd("Lớp nào có nhiều nữ hơn nam?",["So hai cột trong cùng một lớp.","6A: cột cam (22) cao hơn cột xanh (18).","Là lớp <b>6A</b>."])+vd("Cả ba lớp có bao nhiêu bạn nữ?",["Chỉ nhìn các cột màu cam: 22, 19, 16.","22 + 19 + 16 = <b>57 bạn</b>."]),
 u:thu("Nhìn biểu đồ, lớp 6C có nam nhiều hơn nữ mấy bạn?",["5","37","3"],"21 − 16 = 5."),
 l:"nhầm màu vì không đọc chú giải.",n:"Xem màu nào là ai trước đã."});
B(42,{y:P("Gieo xúc xắc: trước khi gieo không ai biết ra mặt nào, nhưng biết chắc chỉ có thể là 1, 2, 3, 4, 5 hoặc 6 chấm. Đó là các <b>kết quả có thể</b>.")+bang([["Câu nói","Là chuyện"],["Ra số nhỏ hơn 7","chắc chắn"],["Ra 6 chấm","có thể"],["Ra 8 chấm","không thể"]]),
 v:vd("Hộp có 2 bóng xanh, 1 bóng đỏ. Lấy một quả. Lấy được bóng vàng không? Lấy được bóng xanh hoặc đỏ không?",["Trong hộp không có bóng vàng: <b>không thể</b>.","Quả nào cũng là xanh hoặc đỏ: <b>chắc chắn</b>."])+vd("Tung hai đồng xu. Có những kết quả nào?",["Đồng thứ nhất sấp: đồng thứ hai sấp hoặc ngửa.","Đồng thứ nhất ngửa: đồng thứ hai sấp hoặc ngửa.","Có 4 kết quả: <b>SS, SN, NS, NN</b>."]),
 u:thu("Gieo xúc xắc được số chẵn là chuyện thế nào?",["có thể","chắc chắn","không thể"],"Có khi ra số lẻ."),
 l:"liệt kê thiếu kết quả. Hãy viết ra theo thứ tự.",n:"Viết hết các kết quả ra trước rồi mới trả lời."});
B(43,{y:P("Em tung đồng xu 50 lần, được 27 lần ngửa. Viết thành phân số 27/50: cho biết mặt ngửa <b>hay xuất hiện đến mức nào</b>. Đó là xác suất thực nghiệm.")+hinh("Xác suất thực nghiệm = "+ps("số lần xảy ra","tổng số lần thử")),
 v:vd("Gieo xúc xắc 40 lần, có 8 lần ra mặt 6. Tính xác suất thực nghiệm.",["Bên dưới là tổng số lần thử: 40.","Bên trên là số lần ra mặt 6: 8.","8/40 = <b>1/5</b>, tức là 20%."])+vd("Trong 30 ngày có 12 ngày mưa. Xác suất thực nghiệm của ngày không mưa?",["Ngày không mưa: 30 − 12 = 18 ngày.","18/30 = <b>3/5</b>."]),
 u:thu("Ném bóng 20 lần, vào rổ 5 lần. Xác suất thực nghiệm ném vào là bao nhiêu?",["1/4","4","1/3"],"5/20 = 1/4."),
 l:"chia ngược, ra số lớn hơn 1. Xác suất không bao giờ lớn hơn 1.",n:"Bên trên là số lần được, bên dưới là tất cả số lần thử."});
})();
