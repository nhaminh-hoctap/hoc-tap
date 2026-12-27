/* 📖 Bài giảng Toán lớp 2 (22/12/2026, anh yêu cầu viết lại cho dễ hiểu). Cần giang.js nạp trước.
   Mỗi bài: y = cùng nhìn (chuyện + hình, chỉ một ý), v = làm từng bước (bấm mới hiện), u = con thử một câu, l = dễ sai, n = nhớ một câu.
   m = [tên, mẹo làm nhanh], chỉ hiện khi con đã qua Mức 2 (xem lectureFor trong lop2.html). Không ghi mẹo vào y, v, u.
   Bài "Luyện tập chung" không có ở đây: lectureFor tự ghép câu nhớ (.on) của các bài vừa học. */
window.LOP2_GIANG={};
(function(G){
const {que,tia,doan,cham,nhom,gio,dat,bang,hang,svg,txt,hinh,vd,thu,nho,loi}=window.GI,P=s=>`<p>${s}</p>`;
function B(n,o){const a=[["👀 Cùng nhìn",o.y]];if(o.v)a.push(["✍️ Làm từng bước",o.v]);if(o.u)a.push(["🙋 Con thử nhé",o.u]);
 a.push(["💡 Nhớ nhé",nho(o.n)+(o.l?loi("<b>Dễ sai:</b> "+o.l):"")]);a.on=nho(o.n)+(o.u||"");if(o.m)a.meo=o.m;G["t"+n]=a}
/* thước: thuoc(độ dài thước, từ vạch, đến vạch, "chữ") */
const thuoc=(n,a,b,chu)=>{const k=30,X=v=>18+v*k;let s=`<path d="M${X(a)} 16H${X(b)}" stroke="#e03131" stroke-width="7" stroke-linecap="round"/><rect x="4" y="30" width="${n*k+28}" height="44" rx="6" fill="#fff3bf" stroke="#1c2147" stroke-width="2"/>`;for(let i=0;i<=n;i++)s+=`<path d="M${X(i)} 30v13" stroke="#1c2147" stroke-width="2"/>`+txt(X(i),63,i,{s:15});return hinh(svg(n*k+36,78,s),chu)};
/* cân thăng bằng: can("trái","phải","chữ") */
const can=(a,b,chu)=>hinh(svg(300,120,`<path d="M150 34v66M112 104h76M46 40h208" stroke="#1c2147" stroke-width="5" stroke-linecap="round"/><path d="M12 62h76M212 62h76" stroke="#2f6fe4" stroke-width="6" stroke-linecap="round"/><path d="M50 40v20M250 40v20" stroke="#1c2147" stroke-width="3"/>`+txt(50,34,a,{s:21})+txt(250,34,b,{s:21})),chu);

B(1,{y:P("Que tính lẻ thì khó đếm. Cứ <b>10 que bó thành 1 bó</b>, gọi là 1 chục.")+que([[0,4,7,"47"]],"4 bó và 7 que lẻ: bốn mươi bảy")+P("Chữ số bên trái đếm <b>số bó</b> (chục). Chữ số bên phải đếm <b>số que lẻ</b> (đơn vị)."),
 v:vd("So sánh 38 và 52",["Nhìn số bó trước. 38 có 3 bó, 52 có 5 bó.","3 bó ít hơn 5 bó.","Vậy <b>38 &lt; 52</b>. Không cần nhìn que lẻ nữa."],que([[0,3,8,"38"],[0,5,2,"52"]]))+vd("Viết 47 thành tổng",["4 bó là 40.","7 que lẻ là 7.","<b>47 = 40 + 7</b>"]),
 u:thu("Số nào gồm 6 chục và 3 đơn vị?",["63","36","9"],"6 bó và 3 que lẻ là 63.")+thu("Số nào lớn hơn?",["71","69"],"7 bó nhiều hơn 6 bó."),
 l:"thấy 8 lớn hơn 2 nên nói 38 lớn hơn 52. Phải so số bó trước.",n:"Bên trái là chục, bên phải là đơn vị. So chục trước, bằng nhau mới so đơn vị.",
 m:["Đọc đúng số có 1, 5","Hàng chục từ 2 trở lên: 1 đọc là <b>mốt</b> (51: năm mươi mốt). Hàng chục từ 1 trở lên: 5 đọc là <b>lăm</b> (15: mười lăm, 55: năm mươi lăm)."]});
B(2,{y:P("Các số xếp hàng trên một con đường gọi là <b>tia số</b>. Càng đi sang phải, số càng lớn.")+tia(36,42,1,[[39,40,"+1"],[39,38,"−1","l"]],[38,39,40],"Bạn đứng ngay trước 39 là 38. Bạn đứng ngay sau 39 là 40"),
 v:vd("Tìm số liền trước và số liền sau của 70",["Liền trước là lùi 1 bước: 70 − 1 = <b>69</b>.","Liền sau là tiến 1 bước: 70 + 1 = <b>71</b>."],tia(67,73,1,[],[70])),
 u:thu("Số liền sau của 59 là số nào?",["60","58","69"],"59 tiến 1 bước là 60."),
 l:"nhầm trước với sau. Con chỉ tay vào tia số: trước ở bên trái, sau ở bên phải.",n:"Liền trước thì bớt 1. Liền sau thì thêm 1."});
B(3,{y:P("Mỗi số trong phép tính có một cái tên, như các bạn trong lớp.")+bang([["*25","+","*13","=","*38"],["số hạng","","số hạng","","tổng"]],{hd:0})+bang([["*38","−","*13","=","*25"],["số bị trừ","","số trừ","","hiệu"]],{hd:0})+P("Mẹ có 38 quả cam rồi cho bớt đi. Số <b>bị</b> lấy bớt là <b>số bị trừ</b>, nó đứng trước."),
 v:vd("Số bị trừ là 48, số trừ là 6. Tìm hiệu.",["Số bị trừ viết trước: 48.","Hiệu là kết quả phép trừ: 48 − 6.","48 − 6 = <b>42</b>"]),
 u:thu("Trong 20 + 9 = 29, số 29 gọi là gì?",["tổng","số hạng","hiệu"],"Kết quả phép cộng là tổng."),
 l:"gọi kết quả phép trừ là tổng.",n:"Cộng ra tổng. Trừ ra hiệu."});
B(4,{y:P("Muốn biết hơn nhau mấy cái thì <b>xếp thẳng hàng</b>, ghép từng đôi một. Phần không có đôi chính là phần hơn.")+hang(["🍎","🍎","🍎","🍎","🍎","🍎","🍎"],{so:0})+hang(["🍐","🍐","🍐","🍐","▫️","▫️","▫️"],{so:0,chu:"7 táo, 4 lê. Còn 3 quả táo không có đôi"}),
 v:vd("Mai có 7 nhãn vở, Nam có 4 nhãn vở. Mai hơn Nam mấy nhãn vở?",["Bỏ đi phần giống nhau: 4 nhãn.","7 − 4 = <b>3</b> nhãn vở.","Mai hơn Nam 3, cũng là Nam kém Mai 3."]),
 u:thu("Có 9 con gà và 6 con vịt. Gà nhiều hơn vịt mấy con?",["3","15","6"],"9 − 6 = 3."),
 l:"thấy chữ “hơn” là cộng ngay. Hỏi “hơn <b>bao nhiêu</b>” thì phải trừ.",n:"Hỏi hơn, kém bao nhiêu: lấy số lớn trừ số bé."});
B(5,{y:P("Cộng thì gộp que lẻ với que lẻ, bó với bó.")+que([[0,3,2,"32"],"+",[0,2,5,"25"],"=",[0,5,7,"57"]]),
 v:vd("Đặt tính rồi tính 32 + 25",["Viết thẳng cột: que lẻ dưới que lẻ, bó dưới bó.","Que lẻ: 2 + 5 = 7, viết 7.","Bó: 3 + 2 = 5, viết 5. Được <b>57</b>."],hinh(dat("+",["32","25"],"57")))+vd("Tính 68 − 24",["Que lẻ: 8 − 4 = 4.","Bó: 6 − 2 = 4.","Được <b>44</b>."],hinh(dat("−",["68","24"],"44"))),
 u:thu("41 + 6 bằng bao nhiêu?",["47","101","65"],"Số 6 là 6 que lẻ: 1 + 6 = 7, vẫn 4 bó."),
 l:"viết 41 + 6 mà đặt số 6 dưới số 4. Số 6 là que lẻ, phải đặt dưới số 1.",n:"Thẳng cột, tính từ phải sang trái."});
B(7,{y:P("Khay trứng có 10 ô. Có 9 quả trong khay và 5 quả để ngoài. Lấy <b>1 quả</b> ở ngoài lấp cho đầy khay.")+hinh(svg(330,82,[...Array(10)].map((_,i)=>`<rect x="${6+(i%5)*32}" y="${6+Math.floor(i/5)*34}" width="30" height="32" rx="7" fill="#fff" stroke="#1c2147" stroke-width="2"/><ellipse cx="${21+(i%5)*32}" cy="${22+Math.floor(i/5)*34}" rx="9" ry="11" fill="${i===9?"#ff922b":"#ffe8cc"}" stroke="#b08968" stroke-width="1.5"/>`).join("")+[0,1,2,3].map(i=>`<ellipse cx="${212+i*28}" cy="40" rx="9" ry="11" fill="#ff922b" stroke="#b08968" stroke-width="1.5"/>`).join("")),"Khay đầy 10 quả, bên ngoài còn 4 quả: 14 quả"),
 v:vd("9 + 5",["9 còn thiếu 1 là đủ 10.","Tách 5 thành 1 và 4.","9 + 1 = 10, rồi 10 + 4 = <b>14</b>."])+vd("7 + ? = 12",["Từ 7 đến 10 thêm 3.","Từ 10 đến 12 thêm 2.","Thêm tất cả 3 + 2 = <b>5</b>."],tia(6,13,1,[[7,10,"+3"],[10,12,"+2","l"]],[7,10,12])),
 u:thu("8 + 5 bằng bao nhiêu?",["13","12","14"],"8 thêm 2 là 10, còn 3 nữa là 13."),
 l:"lấy 1 quả lấp khay rồi vẫn cộng đủ 5. Đã lấy 1 thì chỉ còn 4.",n:"Lấp cho đầy 10 trước, rồi cộng phần còn lại.",
 m:["Cộng với 9","Cộng 9 thì <b>cộng 10 rồi bớt 1</b>. 6 + 9: 6 + 10 = 16, bớt 1 còn 15."]});
B(8,{y:P("Bảng cộng qua 10 nhìn dài nhưng chỉ cần nhớ một nửa, vì <b>đổi chỗ hai số thì tổng vẫn thế</b>. 8 + 3 cũng bằng 3 + 8.")+bang([["9 + 2 = 11","8 + 3 = 11"],["9 + 3 = 12","8 + 4 = 12"],["9 + 4 = 13","8 + 5 = 13"],["9 + 5 = 14","8 + 6 = 14"],["9 + 6 = 15","8 + 7 = 15"],["9 + 7 = 16","8 + 8 = 16"],["9 + 8 = 17","7 + 4 = 11"],["9 + 9 = 18","7 + 5 = 12"],["6 + 5 = 11","7 + 6 = 13"],["6 + 6 = 12","7 + 7 = 14"]],{hd:0}),
 v:vd("Phép tính nào có kết quả 13: 9 + 4 hay 7 + 5?",["9 + 4: lấy 1 lấp đầy 10, còn 3. Được 13.","7 + 5: lấy 3 lấp đầy 10, còn 2. Được 12.","Chọn <b>9 + 4</b>."]),
 u:thu("4 + 9 bằng bao nhiêu?",["13","14","12"],"Đổi chỗ thành 9 + 4 = 13."),
 l:"quên một phép tính rồi đoán. Con lấp cho đầy 10 là tính lại được ngay.",n:"Đổi chỗ để số lớn đứng trước cho dễ tính.",
 m:["Hai số gần bằng nhau","Nhớ 6 + 6 = 12, 7 + 7 = 14, 8 + 8 = 16. Khi đó 7 + 8 là 14 <b>thêm 1</b>, bằng 15."]});
B(9,{y:P("Đọc đề như xem một câu chuyện. Cuối chuyện, số đồ vật <b>nhiều lên</b> hay <b>ít đi</b>?")+bang([["Chuyện kể","Làm tính"],["thêm, mua, được cho, bay đến","cộng"],["bớt, cho đi, ăn, bay đi","trừ"]]),
 v:vd("Trên cành có 8 con chim, bay đến thêm 5 con. Có tất cả mấy con chim?",["Kể lại: có 8 con, thêm 5 con. Nhiều lên.","Phép tính: 8 + 5 = 13.","Trả lời: Có tất cả <b>13 con chim</b>."])+vd("Có 12 cái bánh, đã ăn 4 cái. Còn lại mấy cái bánh?",["Kể lại: có 12 cái, ăn mất 4 cái. Ít đi.","12 − 4 = <b>8 cái bánh</b>."]),
 u:thu("Lan có 9 bông hoa, tặng bạn 3 bông. Lan còn mấy bông?",["6","12","9"],"Tặng đi thì ít đi: 9 − 3 = 6."),
 l:"thấy chữ “thêm” là cộng ngay. Đề hỏi <b>lúc đầu</b> thì làm ngược lại: bỏ phần đã thêm ra, hoặc gộp lại phần đã bớt.",n:"Hỏi lúc sau: nhiều lên thì cộng, ít đi thì trừ."});
B(11,{y:P("Có 13 quả trứng: một khay đầy 10 quả và 3 quả ở ngoài. Cần lấy 5 quả. Lấy hết <b>3 quả ở ngoài trước</b>, rồi mới lấy trong khay.")+tia(7,14,1,[[13,10,"−3"],[10,8,"−2","l"]],[8,10,13]),
 v:vd("13 − 5",["Lấy 3 quả ở ngoài: 13 − 3 = 10.","5 gồm 3 và 2, còn phải lấy thêm 2.","10 − 2 = <b>8</b>."])+vd("? + 6 = 14",["Bỏ 6 ra khỏi 14 thì còn số cần tìm.","14 − 4 = 10, rồi 10 − 2 = 8. Số đó là <b>8</b>.","Thử lại: 8 + 6 = 14."]),
 u:thu("12 − 5 bằng bao nhiêu?",["7","8","17"],"12 − 2 = 10, rồi 10 − 3 = 7."),
 l:"trừ về 10 rồi quên trừ phần còn lại.",n:"Trừ về 10 trước, rồi trừ nốt.",
 m:["Trừ đi 9","Trừ 9 thì <b>trừ 10 rồi thêm lại 1</b>. 15 − 9: 15 − 10 = 5, thêm 1 là 6."]});
B(12,{y:P("Mỗi ngôi nhà có ba số sống chung: 8, 5 và 13. Biết hai số là tìm được số thứ ba.")+hinh(svg(220,130,'<path d="M20 60L110 10L200 60z" fill="#ffc9c9" stroke="#1c2147" stroke-width="3"/><rect x="34" y="60" width="152" height="60" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M110 60v60" stroke="#1c2147" stroke-width="2"/>'+txt(110,48,"13",{s:24})+txt(72,100,"8",{s:26,c:"#2f6fe4"})+txt(148,100,"5",{s:26,c:"#e8590c"})),"8 + 5 = 13, vậy 13 − 5 = 8 và 13 − 8 = 5"),
 v:vd("14 − 6",["Hỏi: 6 cộng mấy thì được 14?","6 + 8 = 14.","Vậy 14 − 6 = <b>8</b>."]),
 u:thu("Biết 9 + 7 = 16. Vậy 16 − 9 bằng bao nhiêu?",["7","9","8"],"Trong nhà có 9, 7, 16. Bỏ 9 thì còn 7."),
 l:"quên một phép trừ rồi đoán. Con nhớ lại phép cộng trong cùng ngôi nhà là tìm ra ngay.",n:"Quên phép trừ thì hỏi: số bé cộng mấy ra số lớn?"});
B(13,{y:P("Vẽ hai đoạn thẳng. Ai có nhiều hơn thì đoạn dài hơn.")+doan([["Hà",[[8,"8 bông"]]],["Mai",[[8,"8"],[3,"3","c"]],""]],"Mai có bằng Hà, lại thêm 3 bông nữa"),
 v:vd("Hà có 8 bông hoa. Mai nhiều hơn Hà 3 bông. Mai có mấy bông?",["Đoạn của Mai dài hơn.","Lấy bằng Hà rồi thêm 3: 8 + 3 = <b>11 bông</b>."])+vd("Tổ 1 trồng 12 cây. Tổ 2 trồng ít hơn tổ 1 là 4 cây. Tổ 2 trồng mấy cây?",["Đoạn của tổ 2 ngắn hơn.","Lấy bằng tổ 1 rồi bớt 4: 12 − 4 = <b>8 cây</b>."],doan([["Tổ 1",[[12,"12 cây"]]],["Tổ 2",[[8,"?"],[4,"ít hơn 4","-"]]]])),
 u:thu("An có 7 viên bi. Bình ít hơn An 2 viên. Bình có mấy viên?",["5","9","2"],"Bình ít hơn: 7 − 2 = 5."),
 l:"không xem ai nhiều hơn ai. Trước khi tính, hỏi: người cần tìm có nhiều hơn hay ít hơn?",n:"Người cần tìm nhiều hơn thì cộng, ít hơn thì trừ."});
B(15,{y:P("Hai bên cân nặng bằng nhau thì cân <b>thăng bằng</b>. Ki-lô-gam, viết tắt là <b>kg</b>, cho biết vật nặng bao nhiêu.")+can("🍉","1kg 2kg","Quả dưa nặng bằng 1 kg và 2 kg, tức là 3 kg"),
 v:vd("Bao gạo 10 kg, bao ngô 7 kg. Bao gạo nặng hơn bao ngô mấy ki-lô-gam?",["Hỏi hơn bao nhiêu thì trừ.","10 kg − 7 kg = <b>3 kg</b>. Nhớ viết kg."])+vd("5 kg + 3 kg − 2 kg",["Tính từ trái sang: 5 + 3 = 8.","8 − 2 = 6. Được <b>6 kg</b>."]),
 u:thu("Con gà cân thăng bằng với hai quả cân 2 kg và 1 kg. Con gà nặng mấy ki-lô-gam?",["3","2","1"],"2 + 1 = 3 kg."),
 l:"quên viết kg sau kết quả.",n:"Bên nào chìm xuống thì bên đó nặng hơn."});
B(16,{y:P("Đổ đầy nước vào can rồi rót ra các ca. Lít cho biết bình, chai, can chứa được <b>bao nhiêu nước</b>. Lít viết tắt là <b>l</b>.")+hang(["🥛","🥛","🥛"],{so:0,chu:"Can nước rót đầy 3 ca, mỗi ca 1 l. Can chứa 3 l"}),
 v:vd("Can có 12 l dầu, rót ra 5 l. Còn lại mấy lít?",["Rót ra thì ít đi.","12 l − 5 l = <b>7 l</b>."]),
 u:thu("Muốn biết xô chứa bao nhiêu nước thì dùng đơn vị nào?",["lít","ki-lô-gam","xăng-ti-mét"],"Lít đo lượng nước chứa được."),
 l:"nhầm lít với ki-lô-gam. Nặng bao nhiêu là kg, chứa bao nhiêu nước là l.",n:"Nước, sữa, dầu đo bằng lít."});
B(17,{y:P("Nhà khoa học nhỏ <b>đoán trước, đo sau</b>. Con so với những vật đã biết:")+bang([["Vật","Khoảng"],["gói đường to","1 kg"],["con gà","2 kg"],["chai nước to","1 l"],["xô nước","10 l"]]),
 v:vd("Con mèo nặng khoảng 4 kg hay 40 kg?",["Con bế được con mèo không? Được, hơi nặng.","40 kg nặng như một người lớn gầy, con không bế được.","Con mèo nặng khoảng <b>4 kg</b>."]),
 u:thu("Quả trứng gà nặng thế nào?",["nhẹ hơn 1 kg","đúng 1 kg","nặng hơn 1 kg"],"Hơn chục quả trứng mới được 1 kg."),
 l:"chọn số to cho oai mà không tưởng tượng vật thật.",n:"Đoán trước, đo sau, rồi xem mình đoán gần đúng chưa."});
B(19,{y:P("Có 38 que, thêm 5 que. Que lẻ được 8 + 5 = 13 que. Đủ 10 que thì <b>bó lại thành 1 bó mới</b>.")+que([[0,3,8,"38"],"+",[0,0,5,"5"],"=",[0,4,3,"43"]],"Bó mới được thêm vào chỗ các bó: 4 bó và 3 que lẻ")+P("Bó mới ấy chính là số <b>1 phải nhớ</b>."),
 v:vd("Đặt tính rồi tính 38 + 5",["Que lẻ: 8 + 5 = 13. Viết 3, nhớ 1 bó.","Bó: 3 thêm 1 bó đã nhớ là 4, viết 4.","Được <b>43</b>."],hinh(dat("+",["38","5"],"43","1 "))),
 u:thu("27 + 6 bằng bao nhiêu?",["33","23","213"],"7 + 6 = 13, viết 3 nhớ 1. 2 thêm 1 là 3."),
 l:"quên bó mới nên ra 33 thay vì 43. Viết số 1 nhỏ trên đầu hàng chục cho khỏi quên.",n:"Que lẻ đủ 10 thì bó lại, nhớ 1 sang hàng chục.",
 m:["Mượn cho tròn chục","38 + 5: cho 38 mượn 2 để thành 40, số 5 còn 3. <b>40 + 3 = 43</b>, không cần đặt tính."]});
B(20,{y:P("Giống bài trước, nhưng lần này cả hai số đều có bó.")+que([[0,4,7,"47"],"+",[0,3,6,"36"]],"Que lẻ 7 + 6 = 13: bó được 1 bó, còn 3 que")+P("Số bó: 4 bó, 3 bó và <b>1 bó mới</b>."),
 v:vd("Đặt tính rồi tính 47 + 36",["Que lẻ: 7 + 6 = 13. Viết 3, nhớ 1.","Bó: 4 + 3 = 7, thêm 1 đã nhớ là 8, viết 8.","Được <b>83</b>."],hinh(dat("+",["47","36"],"83","1 "))),
 u:thu("25 + 48 bằng bao nhiêu?",["73","63","613"],"5 + 8 = 13, viết 3 nhớ 1. 2 + 4 + 1 = 7."),
 l:"viết cả 13 xuống hàng đơn vị, ra 713. Mỗi hàng chỉ viết một chữ số.",n:"Cộng xong hai số chục, hỏi lại: mình có nhớ 1 không?",
 m:["Làm tròn rồi bớt","47 + 29: 29 gần bằng 30. Tính <b>47 + 30 = 77, bớt 1 còn 76</b>."]});
B(22,{y:P("Có 4 bó và 2 que lẻ. Cần lấy 7 que mà chỉ có 2 que lẻ. Làm thế nào? <b>Tháo 1 bó ra</b> thành 10 que lẻ!")+que([[0,4,2,"42"],"→",[0,3,12,"3 bó và 12 que"]],"Vẫn là 42 que, chỉ tháo 1 bó"),
 v:vd("Đặt tính rồi tính 42 − 7",["2 không trừ được 7. Tháo 1 bó: có 12 que lẻ.","12 − 7 = 5, viết 5.","4 bó đã tháo 1 bó, còn 3 bó, viết 3. Được <b>35</b>."],hinh(dat("−",["42","7"],"35"))),
 u:thu("53 − 8 bằng bao nhiêu?",["45","55","51"],"13 − 8 = 5, 5 bó còn 4 bó."),
 l:"tính 52 − 8 mà lấy 8 − 2 = 6 cho dễ. Phải tháo 1 bó rồi lấy 12 − 8 = 4, được 44.",n:"Thiếu que lẻ thì tháo 1 bó, nhớ bớt 1 ở hàng chục.",
 m:["Trừ về tròn chục","42 − 7: trừ 2 trước còn 40, rồi trừ nốt 5 còn <b>35</b>."]});
B(23,{y:P("Vẫn tháo 1 bó như bài trước, rồi lấy bó trừ bó.")+que([[0,6,3,"63"],"→",[0,5,13,"5 bó và 13 que"]],"Cần lấy 2 bó và 8 que: lấy được rồi!"),
 v:vd("Đặt tính rồi tính 63 − 28",["3 không trừ được 8. Tháo 1 bó: 13 − 8 = 5, viết 5.","6 bó đã tháo 1, còn 5 bó. 5 − 2 = 3, viết 3.","Được <b>35</b>.","Ở lớp cô hay nói “2 thêm 1 là 3, 6 trừ 3 bằng 3”. Hai cách nói cho cùng kết quả."],hinh(dat("−",["63","28"],"35"))),
 u:thu("72 − 38 bằng bao nhiêu?",["34","46","44"],"12 − 8 = 4. 7 bó còn 6, 6 − 3 = 3."),
 l:"quên là đã tháo 1 bó, ra 45. Gạch số 6, viết số 5 nhỏ ở trên.",n:"Làm xong thử lại bằng phép cộng: 35 + 28 = 63.",
 m:["Trừ số tròn rồi thêm","63 − 28: 28 gần bằng 30. Tính <b>63 − 30 = 33</b>. Đã trừ quá 2 nên thêm lại 2: 35."]});
B(25,{y:hinh(svg(330,170,'<circle cx="40" cy="26" r="5" fill="#e03131"/>'+txt(40,50,"điểm A",{s:14})+'<path d="M130 26H290" stroke="#2f6fe4" stroke-width="4"/><circle cx="130" cy="26" r="5" fill="#e03131"/><circle cx="290" cy="26" r="5" fill="#e03131"/>'+txt(210,50,"đoạn thẳng: có hai đầu",{s:14})+'<path d="M20 86H310" stroke="#2f6fe4" stroke-width="4" stroke-dasharray="14 0"/><path d="M2 86H18M312 86H328" stroke="#2f6fe4" stroke-width="4" stroke-dasharray="4 4"/>'+txt(165,110,"đường thẳng: kéo dài mãi hai phía",{s:14})+'<path d="M90 156q40-44 80 0t80 0" fill="none" stroke="#e8590c" stroke-width="4"/>'+txt(290,152,"đường cong",{s:14}))),
 v:vd("Ba điểm A, B, C có thẳng hàng không?",["Đặt mép thước qua A và C.","B nằm đúng trên mép thước.","A, B, C <b>thẳng hàng</b>, giống ba bạn xếp hàng ngay ngắn."],hinh(svg(260,70,'<rect x="10" y="34" width="240" height="26" fill="#fff3bf" stroke="#1c2147" stroke-width="2"/>'+[[40,"A"],[120,"B"],[220,"C"]].map(p=>`<circle cx="${p[0]}" cy="33" r="6" fill="#e03131"/>`+txt(p[0],20,p[1])).join("")))),
 u:thu("Đường nào có hai đầu?",["đoạn thẳng","đường thẳng","tia số"],"Đoạn thẳng có hai đầu, đo được bằng thước."),
 l:"nhìn bằng mắt rồi nói thẳng hàng. Con đặt thước mới chắc.",n:"Đoạn thẳng có hai đầu. Đường thẳng kéo dài mãi."});
B(26,{y:P("Con kiến bò từ A đến B, rẽ sang C, rồi tới D. Đường đi ấy là <b>đường gấp khúc</b> ABCD.")+hinh(svg(320,130,'<path d="M20 100L90 29L145 87L255 39" fill="none" stroke="#e8590c" stroke-width="5" stroke-linejoin="round"/>'+[[20,100,"A",0,24],[90,29,"B",0,-10],[145,87,"C",0,26],[255,39,"D",0,-10]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#1c2147"/>`+txt(p[0]+p[3],p[1]+p[4],p[2])).join("")+txt(32,60,"5 cm",{s:14,c:"#2f6fe4"})+txt(142,56,"4 cm",{s:14,c:"#2f6fe4"})+txt(216,84,"6 cm",{s:14,c:"#2f6fe4"}))),
 v:vd("Con kiến đã bò bao xa?",["Đi 5 cm, rồi 4 cm, rồi 6 cm.","5 + 4 + 6 = <b>15 cm</b>.","Đó là độ dài đường gấp khúc ABCD."])+vd("Hình nào là hình tứ giác?",["“Tứ” nghĩa là bốn. Hình tứ giác có <b>4 cạnh</b>.","Đếm cạnh từng hình: hình tam giác 3 cạnh, không phải.","Hình vuông, hình chữ nhật có 4 cạnh nên cũng là hình tứ giác."],hinh(svg(300,80,'<path d="M20 66L50 12L84 66z" fill="#ffc9c9" stroke="#1c2147" stroke-width="3"/><path d="M112 66L122 16L180 24L172 66z" fill="#b2f2bb" stroke="#1c2147" stroke-width="3"/><rect x="215" y="16" width="70" height="50" fill="#b2f2bb" stroke="#1c2147" stroke-width="3"/>'))),
 u:thu("Đường gấp khúc có hai đoạn 7 cm và 5 cm. Dài bao nhiêu?",["12 cm","2 cm","7 cm"],"7 + 5 = 12."),
 l:"đếm số điểm thay vì số đoạn. Bốn điểm A, B, C, D chỉ có 3 đoạn.",n:"Độ dài đường gấp khúc là cộng tất cả các đoạn."});
B(27,{y:P("Đo hay vẽ đoạn thẳng, dễ nhất là bắt đầu từ <b>vạch số 0</b>.")+thuoc(9,0,6,"Đoạn thẳng từ vạch 0 đến vạch 6 dài 6 cm"),
 v:vd("Vẽ đoạn thẳng MN dài 8 cm",["Chấm điểm M ở vạch 0.","Chấm điểm N ở vạch 8.","Nối M với N theo mép thước."])+vd("Đoạn thẳng nằm từ vạch 2 đến vạch 7. Dài bao nhiêu?",["Nó không bắt đầu từ vạch 0.","Đếm số khoảng từ 2 đến 7: 7 − 2 = <b>5 cm</b>."],thuoc(9,2,7)),
 u:thu("Đoạn thẳng từ vạch 0 đến vạch 4 dài bao nhiêu?",["4 cm","5 cm","3 cm"],"Từ 0 đến 4 có 4 khoảng."),
 l:"lấy mép nhựa của thước làm vạch 0. Hoặc bắt đầu từ vạch 1 mà vẫn đọc luôn số cuối.",n:"Từ vạch 0 thì đọc luôn số cuối. Không từ vạch 0 thì lấy số cuối trừ số đầu."});
B(29,{y:P("Kim <b>ngắn</b> đi chậm, chỉ <b>giờ</b>. Kim <b>dài</b> đi nhanh, chỉ <b>phút</b>.")+gio([[8,0,"8 giờ"],[8,15,"8 giờ 15"],[8,30,"8 giờ 30"]])+P("Một ngày có <b>24 giờ</b>. Kim ngắn quay hai vòng: vòng đầu từ đêm đến trưa, vòng sau từ trưa đến đêm. Sau 12 giờ trưa, đếm tiếp 13, 14, 15…"),
 v:vd("5 giờ chiều còn gọi là mấy giờ?",["12 giờ trưa rồi đếm tiếp 5 giờ nữa.","12 + 5 = <b>17 giờ</b>. Đổi ngược lại thì bớt 12: 17 − 12 = 5, là 5 giờ chiều."])+vd("Đồng hồ này chỉ mấy giờ?",["Kim ngắn chỉ số 3.","Kim dài chỉ số 12, là giờ đúng.","<b>3 giờ</b>."],gio([[3,0]])),
 u:thu("Kim dài chỉ số 6 là bao nhiêu phút?",["30 phút","6 phút","15 phút"],"Kim dài đi nửa vòng là 30 phút.")+thu("8 giờ tối là mấy giờ?",["20 giờ","18 giờ","8 giờ sáng"],"12 + 8 = 20."),
 l:"thấy kim dài chỉ số 3 rồi đọc 3 phút. Số 3 của kim dài là 15 phút.",n:"Kim ngắn chỉ giờ, kim dài chỉ phút. 1 giờ = 60 phút."});
B(30,{y:P("Trên tờ lịch, mỗi cột là một thứ. Các ngày trong cùng một cột <b>hơn nhau 7</b>.")+bang([["T2","T3","T4","T5","T6","T7","CN"],["1","*2","3","4","5","6","7"],["8","*9","10","11","12","13","14"],["15","*16","17","18","19","20","21"]],{chu:"Các ngày thứ Ba: 2, 9, 16"}),
 v:vd("Thứ Ba tuần này là ngày 10. Thứ Ba tuần sau là ngày mấy?",["Một tuần có 7 ngày.","10 + 7 = <b>17</b>. Là ngày 17."])+vd("Tháng nào có 31 ngày? Nắm tay lại mà xem!",["Đếm trên các đốt tay: chỗ nhô lên là tháng 1, chỗ lõm là tháng 2, nhô lên là tháng 3…","Đến tháng 7 ở đốt nhô cuối cùng, tháng 8 quay lại đốt nhô đầu tiên.","Nhô lên là 31 ngày: tháng 1, 3, 5, 7, 8, 10, 12. Lõm là 30 ngày. Riêng tháng 2 có 28 hoặc 29 ngày."]),
 u:thu("Hôm nay thứ Hai ngày 5. Thứ Hai tuần sau là ngày mấy?",["12","6","15"],"5 + 7 = 12."),
 l:"tưởng tháng nào cũng có 30 ngày.",n:"Cùng thứ, tuần sau thì cộng 7."});
B(31,{y:P("Đồng hồ điện tử viết giờ trước, phút sau. 7:30 là 7 giờ 30 phút, giống đồng hồ kim này:")+gio([[7,30,"7:30"]])+P("Để ý: lúc 7 giờ 30, kim ngắn ở <b>giữa số 7 và số 8</b>, vì đã đi được nửa đường tới số 8."),
 v:vd("Đồng hồ này chỉ mấy giờ?",["Nhìn kim ngắn trước: đã qua số 9, chưa tới số 10. Là 9 giờ.","Kim dài chỉ số 3 là 15 phút.","<b>9 giờ 15 phút</b>."],gio([[9,15]]))+vd("Con vào học lúc 7 giờ, tan học lúc 11 giờ. Con ở trường bao nhiêu giờ?",["Đếm từ 7: 8, 9, 10, 11. Được 4 giờ.","11 − 7 = <b>4 giờ</b>."]),
 u:thu("Kim ngắn ở giữa số 4 và số 5, kim dài chỉ số 6. Mấy giờ?",["4 giờ 30","5 giờ 30","6 giờ 20"],"Kim ngắn chưa tới số 5 nên vẫn là 4 giờ."),
 l:"thấy kim ngắn gần số 8 rồi đọc 8 giờ 30. Chưa tới số 8 thì vẫn là 7 giờ.",n:"Kim ngắn vừa đi qua số nào thì là giờ đó."});
B(33,{y:P("Các bài con đã học đều dựa vào hai việc: <b>lấp cho đầy 10</b> và <b>bó, tháo bó que tính</b>.")+bang([["Gặp phép tính","Con làm"],["9 + 5","lấp đầy 10"],["13 − 5","trừ về 10 trước"],["47 + 36","đủ 10 que thì bó lại, nhớ 1"],["63 − 28","thiếu que thì tháo 1 bó"]]),
 v:vd("56 + 27",["6 + 7 = 13, viết 3, nhớ 1.","5 + 2 = 7, thêm 1 là 8.","Được <b>83</b>."])+vd("Hoa có 45 nhãn vở. Lan ít hơn Hoa 18 nhãn vở. Lan có mấy nhãn vở?",["Lan ít hơn thì trừ: 45 − 18.","15 − 8 = 7. 4 bó còn 3, 3 − 1 = 2.","Lan có <b>27 nhãn vở</b>."]),
 u:thu("80 − 36 bằng bao nhiêu?",["44","54","56"],"10 − 6 = 4, 8 bó còn 7, 7 − 3 = 4."),
 l:"làm nhanh nên quên nhớ 1.",n:"Làm xong thử lại: trừ thì cộng lại, cộng thì trừ lại."});
B(34,{y:bang([["Tên","Đặc điểm"],["đoạn thẳng","có hai đầu"],["đường thẳng","kéo dài mãi"],["đường gấp khúc","nhiều đoạn thẳng nối nhau"],["hình tam giác","3 cạnh"],["hình tứ giác","4 cạnh"]]),
 v:vd("Đường gấp khúc có 3 đoạn: 3 cm, 4 cm, 5 cm. Dài bao nhiêu?",["Cộng tất cả các đoạn.","3 + 4 + 5 = <b>12 cm</b>."]),
 u:thu("Hình chữ nhật có phải là hình tứ giác không?",["có","không"],"Hình chữ nhật có 4 cạnh nên là hình tứ giác."),
 l:"đếm hình mà bỏ sót hình to ghép từ các hình nhỏ.",n:"Đếm cạnh là biết tên hình."});
B(35,{y:bang([["Muốn biết","Dùng"],["nặng bao nhiêu","kg"],["chứa bao nhiêu nước","l"],["mấy giờ","đồng hồ"],["ngày mấy, thứ mấy","tờ lịch"]])+gio([[2,30,"2 giờ 30"]]),
 v:vd("3 giờ chiều là mấy giờ?",["12 giờ trưa đếm thêm 3 giờ.","12 + 3 = <b>15 giờ</b>."]),
 u:thu("20 l − 6 l bằng bao nhiêu?",["14 l","26 l","14 kg"],"20 − 6 = 14, đơn vị là lít."),
 l:"viết nhầm đơn vị. Đề cho lít thì trả lời bằng lít.",n:"Tính xong nhìn lại: con đã viết đơn vị chưa?"});
B(36,{y:P("Bài này trộn tất cả những gì con đã học. Mỗi câu con làm theo ba việc:")+bang([["1. Đọc","Đề cho gì? Hỏi gì?"],["2. Vẽ hoặc kể lại","Nhiều lên hay ít đi?"],["3. Tính, thử lại","Đúng đơn vị chưa?"]],{hd:0,cot:1}),
 v:vd("Lớp 2A có 35 bạn, lớp 2B có nhiều hơn lớp 2A 8 bạn. Lớp 2B có mấy bạn?",["Lớp 2B nhiều hơn thì cộng.","35 + 8: 5 + 8 = 13, viết 3 nhớ 1. 3 thêm 1 là 4.","Lớp 2B có <b>43 bạn</b>."]),
 u:thu("Số liền trước của 100 là số nào?",["99","101","90"],"Lùi 1 bước: 100 − 1 = 99."),
 l:"vội vàng, đọc chưa hết đề đã tính.",n:"Câu khó để lại sau, làm câu dễ trước."});

/* ===== Tập hai ===== */
B(37,{y:P("Có 3 đĩa, <b>mỗi đĩa 2 quả</b> táo.")+nhom([2,2,2],"🍎","2 + 2 + 2 = 6")+P("Cộng mãi một số thì viết dài, nên người ta viết gọn: <b>2 × 3 = 6</b>. Đọc là “hai nhân ba bằng sáu”: 2 quả, lấy 3 lần."),
 v:vd("Viết 5 + 5 + 5 + 5 thành phép nhân",["Số nào lặp lại? Số 5.","Lặp lại mấy lần? 4 lần.","<b>5 × 4 = 20</b>"],nhom([5,5,5,5],"⭐")),
 u:thu("4 + 4 + 4 viết thành phép nhân nào?",["4 × 3","3 × 3","4 × 4"],"Số 4 lấy 3 lần."),
 l:"lấy 2 + 3 = 5. Dấu × nghĩa là lấy nhiều lần, không phải thêm vào.",n:"Số trước là mỗi nhóm có mấy, số sau là có mấy nhóm."});
B(38,{y:bang([["*5","×","*3","=","*15"],["thừa số","","thừa số","","tích"]],{hd:0})+P("Phép cộng ra <b>tổng</b>, phép trừ ra <b>hiệu</b>, phép nhân ra <b>tích</b>."),
 v:vd("Hai thừa số là 2 và 6. Tìm tích.",["Tích là kết quả phép nhân.","2 × 6 là 2 lấy 6 lần: 2, 4, 6, 8, 10, 12.","Tích là <b>12</b>."]),
 u:thu("Trong 2 × 7 = 14, số 7 gọi là gì?",["thừa số","tích","tổng"],"Hai số nhân với nhau đều là thừa số."),
 l:"thấy chữ “tích” mà lại cộng.",n:"Thừa số nhân thừa số ra tích."});
B(39,{y:P("Mỗi bạn đi 2 chiếc giày. Thêm một bạn là thêm 2 chiếc.")+tia(0,20,2,[[0,2,"","c"],[2,4,"","c"],[4,6,"","c"],[6,8,"","c"],[8,10,"","c"]],[10],"5 bạn: nhảy 5 bước, mỗi bước 2, đến số 10. Vậy 2 × 5 = 10"),
 v:vd("7 con gà có mấy chân?",["Mỗi con 2 chân, có 7 con: 2 × 7.","Đếm cách 2, bảy lần: 2, 4, 6, 8, 10, 12, 14.","Có <b>14 chân</b>."])+vd("Quên 2 × 6 thì làm thế nào?",["Con nhớ 2 × 5 = 10.","2 × 6 là thêm một lần 2 nữa.","10 + 2 = <b>12</b>."]),
 u:thu("2 × 8 bằng bao nhiêu?",["16","10","18"],"Đếm cách 2, tám lần được 16."),
 l:"nhầm 2 × 8 thành 2 + 8.",n:"Nhân 2 là đếm cách 2: 2, 4, 6, 8, 10…",
 m:["Nhân 2 là gấp đôi","2 × 8 chính là 8 + 8. Con thuộc 8 + 8 = 16 là có ngay kết quả."]});
B(40,{y:P("Mỗi bàn tay có 5 ngón. Giơ thêm một bàn tay là thêm 5.")+hang(["✋","✋","✋","✋"],{g:52,s:34,so:0,chu:"5, 10, 15, 20: 4 bàn tay có 20 ngón. 5 × 4 = 20"})+P("Kết quả luôn tận cùng là <b>0 hoặc 5</b>."),
 v:vd("6 hộp bánh, mỗi hộp 5 cái. Có mấy cái bánh?",["Mỗi hộp 5, có 6 hộp: 5 × 6.","Đếm cách 5, sáu lần: 5, 10, 15, 20, 25, 30.","Có <b>30 cái bánh</b>."]),
 u:thu("5 × 7 bằng bao nhiêu?",["35","30","12"],"5 × 6 = 30, thêm 5 là 35."),
 l:"đếm cách 5 mà lỡ một nhịp. Con giơ ngón tay để đếm số lần.",n:"Nhân 5 là đếm cách 5: 5, 10, 15, 20…",
 m:["Nhìn kim đồng hồ","Kim dài chỉ số 3 là 15 phút, vì <b>5 × 3 = 15</b>. Chỉ số 6 là 30 phút, vì <b>5 × 6 = 30</b>. Mặt đồng hồ chính là bảng nhân 5!"]});
B(41,{y:P("Có 6 cái kẹo chia cho 2 bạn. Phát lần lượt mỗi bạn một cái, cho đến hết. Ai cũng được <b>bằng nhau</b>.")+nhom([3,3],"🍬","6 : 2 = 3, mỗi bạn 3 cái"),
 v:vd("10 quả cam xếp đều vào 5 đĩa. Mỗi đĩa mấy quả?",["Đặt mỗi đĩa 1 quả: hết 5 quả.","Đặt thêm mỗi đĩa 1 quả nữa: hết 10 quả.","Mỗi đĩa <b>2 quả</b>. Viết 10 : 5 = 2."],nhom([2,2,2,2,2],"🍊"))+vd("8 cái bánh, xếp mỗi hộp 2 cái. Được mấy hộp?",["Lấy ra từng nhóm 2 cái.","Được 4 nhóm. 8 : 2 = <b>4 hộp</b>."],nhom([2,2,2,2],"🧁")),
 u:thu("Chia đều 8 viên bi cho 2 bạn. Mỗi bạn mấy viên?",["4","6","2"],"4 và 4 là 8."),
 l:"chia không đều. Phép chia là phải công bằng.",n:"Chia đều thì dùng phép chia. Thử lại bằng phép nhân: 3 × 2 = 6."});
B(42,{y:bang([["*10",":","*2","=","*5"],["số bị chia","","số chia","","thương"]],{hd:0})+P("10 cái kẹo <b>bị</b> đem chia, nên 10 là <b>số bị chia</b>. Nó luôn đứng đầu."),
 v:vd("Số bị chia là 15, số chia là 5. Tìm thương.",["Viết số bị chia trước: 15 : 5.","5 lấy mấy lần thì được 15? 3 lần.","Thương là <b>3</b>."]),
 u:thu("Trong 14 : 2 = 7, số 7 gọi là gì?",["thương","tích","số chia"],"Kết quả phép chia là thương."),
 l:"nhầm số chia với số bị chia.",n:"Nhân ra tích. Chia ra thương."});
B(43,{y:P("Chia 2 là <b>chia đôi</b>, mỗi bên một nửa.")+nhom([4,4],"🌼","8 : 2 = 4 vì 4 và 4 là 8")+P("Biết bảng nhân 2 là biết luôn bảng chia 2: 2 × 4 = 8 thì 8 : 2 = 4."),
 v:vd("14 bông hoa cắm đều vào 2 lọ. Mỗi lọ mấy bông?",["Hỏi: 2 nhân mấy bằng 14?","2 × 7 = 14.","Mỗi lọ <b>7 bông</b>."]),
 u:thu("18 : 2 bằng bao nhiêu?",["9","8","16"],"2 × 9 = 18."),
 l:"lấy 14 − 2 = 12. Chia 2 là chia thành hai phần, không phải bớt 2.",n:"Quên thì hỏi: 2 nhân mấy bằng số này?",
 m:["Chia đôi từng phần","16 : 2: tách 16 thành 10 và 6. Một nửa của 10 là 5, một nửa của 6 là 3. <b>5 + 3 = 8</b>."]});
B(44,{y:P("Có 15 cái kẹo chia cho 5 bạn. Mỗi vòng phát hết 5 cái. Phát được <b>mấy vòng</b> thì mỗi bạn được bấy nhiêu cái.")+nhom([3,3,3,3,3],"🍬","15 : 5 = 3"),
 v:vd("35 bạn xếp thành 5 hàng đều nhau. Mỗi hàng mấy bạn?",["Hỏi: 5 nhân mấy bằng 35?","Đếm cách 5: 5, 10, 15, 20, 25, 30, 35. Đếm 7 lần.","Mỗi hàng <b>7 bạn</b>."]),
 u:thu("40 : 5 bằng bao nhiêu?",["8","9","35"],"5 × 8 = 40."),
 l:"đếm nhầm số lần. Con gập ngón tay mỗi lần đếm.",n:"Quên thì hỏi: 5 nhân mấy bằng số này?",
 m:["Mỗi chục có hai số 5","30 : 5: 30 có 3 chục, mỗi chục có hai số 5. Vậy <b>3 × 2 = 6</b>."]});
B(46,{y:hinh(svg(280,130,'<path d="M20 30V96a40 12 0 0 0 80 0V30" fill="#a5d8ff" stroke="#1c2147" stroke-width="3"/><ellipse cx="60" cy="30" rx="40" ry="12" fill="#d0ebff" stroke="#1c2147" stroke-width="3"/><circle cx="210" cy="64" r="44" fill="#ffd8a8" stroke="#1c2147" stroke-width="3"/><path d="M168 70q42 22 84 0" fill="none" stroke="#1c2147" stroke-width="1.5" stroke-dasharray="5 5"/>'+txt(60,126,"khối trụ",{s:15})+txt(210,126,"khối cầu",{s:15})))+P("Khối trụ như <b>lon sữa</b>: có hai mặt tròn phẳng, đứng được, nằm thì lăn được. Khối cầu như <b>quả bóng</b>: tròn mọi phía, lăn đi đâu cũng được."),
 v:vd("Viên bi là khối gì?",["Viên bi có mặt phẳng nào để đứng yên không? Không.","Nó tròn mọi phía.","Viên bi là <b>khối cầu</b>."]),
 u:thu("Cái trống có dạng khối gì?",["khối trụ","khối cầu"],"Trống có hai mặt tròn phẳng."),
 l:"thấy tròn là nói khối cầu. Xem có mặt phẳng để đặt đứng không đã.",n:"Đứng được, có hai mặt tròn phẳng là khối trụ. Tròn mọi phía là khối cầu."});
B(48,{y:P("Cứ gom đủ 10 thì đổi thành một hàng lớn hơn.")+que([[0,0,1,"1"],[0,1,0,"10"],[1,0,0,"100"]],"10 ô nhỏ thành 1 thanh. 10 thanh thành 1 tấm")+P("10 tấm một trăm xếp chồng lên nhau là <b>1 nghìn</b>, viết là 1000."),
 v:vd("Có mấy ô vuông?",["2 tấm là 2 trăm: 200.","3 thanh là 3 chục: 30.","4 ô lẻ. Tất cả <b>234</b> ô."],que([[2,3,4]])),
 u:thu("10 chục bằng bao nhiêu?",["100","1000","20"],"10 thanh ghép thành 1 tấm một trăm."),
 l:"nhầm 10 trăm với 100. 10 trăm là 1000.",n:"10 đơn vị là 1 chục, 10 chục là 1 trăm, 10 trăm là 1 nghìn."});
B(49,{y:P("Số chỉ gồm các tấm một trăm gọi là <b>tròn trăm</b>: 100, 200, 300… Số không có que lẻ nào gọi là <b>tròn chục</b>: 110, 250, 370…")+que([[3,0,0,"300: tròn trăm"],[2,5,0,"250: tròn chục"]]),
 v:vd("Số tròn chục liền sau 270 là số nào?",["Tròn chục thì mỗi bước nhảy là 10.","270 + 10 = <b>280</b>."],tia(250,300,10,[[270,280,"+10"]],[270,280])),
 u:thu("Số tròn trăm liền sau 500 là số nào?",["600","510","501"],"Tròn trăm thì nhảy mỗi bước 100."),
 l:"tròn chục mà chỉ thêm 1.",n:"Tròn chục có chữ số 0 ở hàng đơn vị. Tròn trăm có chữ số 0 ở cả hàng chục và hàng đơn vị."});
B(50,{y:P("Nhà nào có nhiều <b>tấm một trăm</b> hơn thì nhiều hơn.")+que([[3,4,0,"340"],[3,7,0,"370"]],"Số tấm bằng nhau thì so số thanh"),
 v:vd("So sánh 340 và 370",["Hàng trăm: 3 bằng 3.","Hàng chục: 4 nhỏ hơn 7.","<b>340 &lt; 370</b>"]),
 u:thu("Số nào lớn nhất?",["510","490","500"],"510 và 500 cùng 5 trăm, 510 có thêm 1 chục."),
 l:"thấy 490 có số 9 to nên nói lớn hơn 500. Phải so hàng trăm trước.",n:"Số có nhiều chữ số hơn thì lớn hơn: 1000 &gt; 800. Cùng ba chữ số thì so trăm trước, bằng nhau mới so chục."});
B(51,{y:P("Mỗi chữ số ngồi một ghế: ghế trăm, ghế chục, ghế đơn vị.")+que([[2,4,3]])+bang([["Trăm","Chục","Đơn vị"],["*2","*4","*3"]],{chu:"243: hai trăm bốn mươi ba"}),
 v:vd("Viết số “bảy trăm linh tư”",["Ghế trăm: 7.","“Linh” nghĩa là ghế chục không có ai: viết 0.","Ghế đơn vị: 4. Được <b>704</b>."])+vd("Đọc số 315",["3 trăm, 1 chục, 5 đơn vị.","1 chục đọc là “mười”, 5 đọc là “lăm”.","<b>Ba trăm mười lăm</b>."]),
 u:thu("“Năm trăm linh sáu” viết là gì?",["506","56","560"],"Ghế chục trống nên viết 0."),
 l:"quên chữ số 0, viết 704 thành 74. Ghế trống vẫn phải viết 0.",n:"Đọc từ trái sang: trăm, chục, đơn vị."});
B(52,{y:P("Tháo số ra thành các tấm, các thanh và ô lẻ.")+que([[4,5,6,"456"]],"400 + 50 + 6"),
 v:vd("Viết 382 thành tổng",["3 trăm là 300.","8 chục là 80.","<b>382 = 300 + 80 + 2</b>"])+vd("708 viết thành tổng thế nào?",["7 trăm là 700. Hàng chục là 0, không có gì.","<b>708 = 700 + 8</b>"]),
 u:thu("600 + 9 là số nào?",["609","690","69"],"6 trăm, 0 chục, 9 đơn vị."),
 l:"viết 382 = 3 + 8 + 2. Số 3 đứng ở ghế trăm nên là 300.",n:"Đứng ở ghế nào thì có giá trị của ghế đó."});
B(53,{y:P("So từ <b>ghế to nhất</b>. Khác nhau ở đâu thì dừng ở đó.")+bang([["","Trăm","Chục","Đơn vị"],["527","5","*2","7"],["572","5","*7","2"]],{cot:1,chu:"Trăm bằng nhau, chục 2 nhỏ hơn 7, dừng! 527 < 572"}),
 v:vd("Xếp từ bé đến lớn: 431, 398, 413",["Hàng trăm: 398 chỉ có 3 trăm, bé nhất.","431 và 413 cùng 4 trăm. So chục: 1 nhỏ hơn 3, nên 413 bé hơn.","<b>398, 413, 431</b>"]),
 u:thu("Số nào lớn hơn?",["901","899"],"9 trăm nhiều hơn 8 trăm."),
 l:"thấy 899 có nhiều số 9 nên nghĩ nó lớn hơn 901.",n:"So trăm, rồi chục, rồi đơn vị."});
B(55,{y:P("Dùng chính cơ thể con để nhớ:")+bang([["Đơn vị","Khoảng bằng"],["1 cm","bề ngang ngón tay út"],["1 dm = 10 cm","một gang tay ngắn"],["1 m = 10 dm = 100 cm","một sải chân dài của bố"],["1 km = 1000 m","đi bộ khoảng 15 phút"]]),
 v:vd("3 m bằng bao nhiêu xăng-ti-mét?",["1 m là 100 cm.","3 m là 100 + 100 + 100.","<b>300 cm</b>"])+vd("Cái bút chì dài 15 cm hay 15 m?",["15 m dài hơn cả lớp học.","Bút chì dài <b>15 cm</b>."]),
 u:thu("2 dm bằng bao nhiêu xăng-ti-mét?",["20","200","12"],"1 dm là 10 cm, 2 dm là 20 cm."),
 l:"cộng 2 dm với 5 cm thành 7. Phải đổi về cùng đơn vị: 20 cm + 5 cm = 25 cm.",n:"1 dm = 10 cm, 1 m = 100 cm, 1 km = 1000 m."});
B(56,{y:P("Tiền cũng gom như que tính: nhiều tờ nhỏ đổi được một tờ to.")+hinh('<span class="gi-the v">500 đồng</span> + <span class="gi-the v">500 đồng</span> = <span class="gi-the x">1000 đồng</span>')+hinh('<span class="gi-the v">200</span><span class="gi-the v">200</span><span class="gi-the v">200</span><span class="gi-the v">200</span><span class="gi-the v">200</span> = <span class="gi-the x">1000 đồng</span>'),
 v:vd("Mua bút chì 500 đồng và cục tẩy 200 đồng. Hết bao nhiêu tiền?",["5 trăm thêm 2 trăm là 7 trăm.","<b>700 đồng</b>"])+vd("Đưa cô bán hàng 1000 đồng, mua kẹo 600 đồng. Được trả lại bao nhiêu?",["1000 là 10 trăm, bớt 6 trăm còn 4 trăm.","<b>400 đồng</b>"]),
 u:thu("Hai tờ 200 đồng và một tờ 100 đồng là bao nhiêu?",["500 đồng","300 đồng","400 đồng"],"200 + 200 + 100 = 500."),
 l:"đếm số tờ thay vì cộng số tiền. 3 tờ 200 đồng là 600 đồng.",n:"Cộng số ghi trên tờ tiền, không đếm số tờ."});
B(57,{y:P("Trước khi đo, con <b>đoán</b> đã. Rồi đặt thước sao cho vạch 0 trùng một đầu vật.")+thuoc(9,0,8,"Cái bút sáp dài 8 cm")+P("Vật dài hơn thước thì đo nhiều lần, đánh dấu chỗ dừng, rồi cộng lại."),
 v:vd("Bàn dài 1 m và thêm 20 cm nữa. Dài bao nhiêu xăng-ti-mét?",["1 m là 100 cm.","100 + 20 = <b>120 cm</b>."]),
 u:thu("Chiều cao của bạn lớp 2 khoảng bao nhiêu?",["125 cm","25 cm","12 m"],"125 cm là hơn 1 m một chút. 25 cm chỉ dài hơn hai gang tay, còn 12 m cao bằng nhà ba, bốn tầng."),
 l:"xê dịch thước khi đang đo.",n:"Vạch 0 ở đầu này, đọc số ở đầu kia."});
B(59,{y:P("Ô lẻ cộng ô lẻ, thanh cộng thanh, tấm cộng tấm.")+que([[3,5,2,"352"],"+",[2,1,4,"214"]]),
 v:vd("Đặt tính rồi tính 352 + 214",["Đơn vị: 2 + 4 = 6.","Chục: 5 + 1 = 6.","Trăm: 3 + 2 = 5. Được <b>566</b>."],hinh(dat("+",["352","214"],"566")))+vd("Tính nhẩm 300 + 400",["3 trăm thêm 4 trăm là 7 trăm.","<b>700</b>"]),
 u:thu("423 + 35 bằng bao nhiêu?",["458","773","428"],"35 không có hàng trăm, đặt 5 dưới 3, đặt 3 dưới 2."),
 l:"viết 35 thẳng với hàng trăm. Phải thẳng từ bên phải.",n:"Thẳng cột từ bên phải, cộng từ phải sang trái."});
B(60,{y:P("Đủ 10 ô lẻ thì ghép thành 1 thanh. Đủ 10 thanh thì ghép thành 1 tấm. Mỗi lần ghép là một lần <b>nhớ 1</b>.")+que([[0,0,13,"13 ô lẻ"],"→",[0,1,3,"1 thanh và 3 ô"]]),
 v:vd("Đặt tính rồi tính 465 + 218",["Đơn vị: 5 + 8 = 13. Viết 3, nhớ 1.","Chục: 6 + 1 = 7, thêm 1 là 8. Viết 8.","Trăm: 4 + 2 = 6. Được <b>683</b>."],hinh(dat("+",["465","218"],"683"," 1 ")))+vd("Đặt tính rồi tính 273 + 164",["Đơn vị: 3 + 4 = 7. Viết 7.","Chục: 7 + 6 = 13. Viết 3, nhớ 1 sang hàng trăm.","Trăm: 2 + 1 = 3, thêm 1 là 4. Được <b>437</b>."],hinh(dat("+",["273","164"],"437","1  "))),
 u:thu("256 + 128 bằng bao nhiêu?",["384","374","3714"],"6 + 8 = 14, viết 4 nhớ 1. 5 + 2 + 1 = 8. 2 + 1 = 3."),
 l:"nhớ 1 ở hàng nào cũng thêm, kể cả hàng không có nhớ. Chỉ nhớ khi được từ 10 trở lên.",n:"Hàng nào đủ 10 thì nhớ 1 sang hàng bên trái."});
B(61,{y:P("Lấy bớt ô lẻ, rồi thanh, rồi tấm.")+hinh(dat("−",["786","352"],"434")),
 v:vd("786 − 352",["Đơn vị: 6 − 2 = 4.","Chục: 8 − 5 = 3.","Trăm: 7 − 3 = 4. Được <b>434</b>.","Thử lại: 434 + 352 = 786, đúng."])+vd("Tính nhẩm 900 − 500",["9 trăm bớt 5 trăm còn 4 trăm.","<b>400</b>"]),
 u:thu("578 − 46 bằng bao nhiêu?",["532","118","574"],"8 − 6 = 2, 7 − 4 = 3, còn 5 trăm."),
 l:"đặt lệch cột khi số dưới chỉ có hai chữ số.",n:"Trừ xong thử lại bằng phép cộng."});
B(62,{y:P("Thiếu ô lẻ thì <b>tháo 1 thanh</b> thành 10 ô. Thiếu thanh thì <b>tháo 1 tấm</b> thành 10 thanh.")+que([[0,3,2,"3 thanh, 2 ô"],"→",[0,2,12,"2 thanh, 12 ô"]]),
 v:vd("Đặt tính rồi tính 532 − 118",["2 không trừ được 8. Tháo 1 thanh: 12 − 8 = 4, viết 4.","Hàng chục còn 2: 2 − 1 = 1, viết 1.","Hàng trăm: 5 − 1 = 4. Được <b>414</b>."],hinh(dat("−",["532","118"],"414")))+vd("Đặt tính rồi tính 638 − 253",["Đơn vị: 8 − 3 = 5, viết 5.","3 không trừ được 5. Tháo 1 tấm: 13 − 5 = 8, viết 8.","Hàng trăm còn 5: 5 − 2 = 3. Được <b>385</b>."],hinh(dat("−",["638","253"],"385"))),
 u:thu("341 − 125 bằng bao nhiêu?",["216","226","224"],"11 − 5 = 6. 4 thanh còn 3, 3 − 2 = 1. 3 − 1 = 2."),
 l:"tháo rồi mà quên bớt 1. Gạch chữ số cũ, viết số mới nhỏ ở trên.",n:"Thiếu ở hàng nào thì tháo 1 ở hàng bên trái."});
B(64,{y:P("Đếm nhiều thứ lẫn lộn rất dễ sót. Con đếm đến đâu <b>gạch một vạch</b> đến đó. Đủ 5 vạch thành một nhóm cho dễ đếm.")+hinh(svg(260,60,[0,1,2,3].map(i=>`<path d="M${20+i*14} 12v36" stroke="#1c2147" stroke-width="4" stroke-linecap="round"/>`).join("")+'<path d="M12 44L74 16" stroke="#e03131" stroke-width="4" stroke-linecap="round"/><path d="M110 12v36M124 12v36" stroke="#1c2147" stroke-width="4" stroke-linecap="round"/>'+txt(195,38,"5 + 2 = 7",{s:20})),"Một nhóm 5 vạch và 2 vạch lẻ là 7"),
 v:vd("Đếm số quả mỗi loại: 🍎🍊🍎🍎🍊🍎",["Đếm riêng táo trước: 4 quả.","Rồi đếm cam: 2 quả.","Cộng lại 4 + 2 = 6, đúng bằng số quả có trong hàng."]),
 u:thu("Hai nhóm 5 vạch và 3 vạch lẻ là bao nhiêu?",["13","8","53"],"5 + 5 + 3 = 13."),
 l:"đếm hai loại cùng một lúc.",n:"Đếm từng loại một, đếm xong gạch đi."});
B(65,{y:P("Biểu đồ tranh dùng hình vẽ thay cho số. Đếm hình ở mỗi hàng là biết số lượng.")+bang([["Ngày","Số hoa nở"],["Thứ Hai","🌼🌼🌼"],["Thứ Ba","🌼🌼🌼🌼🌼"],["Thứ Tư","🌼🌼"]],{chu:"Mỗi 🌼 là 1 bông hoa"}),
 v:vd("Thứ Ba nở nhiều hơn thứ Hai mấy bông?",["Thứ Ba: 5 bông. Thứ Hai: 3 bông.","5 − 3 = <b>2 bông</b>."])+vd("Cả ba ngày nở mấy bông?",["3 + 5 + 2 = <b>10 bông</b>."]),
 u:thu("Nhìn bảng trên, ngày nào nở ít nhất?",["Thứ Tư","Thứ Hai","Thứ Ba"],"Thứ Tư chỉ có 2 bông."),
 l:"không đọc ghi chú. Nếu ghi mỗi 🌼 là 2 bông thì 3 hình là 2 × 3 = 6 bông, không phải 3 bông.",n:"Đọc ghi chú trước, rồi đếm hình."});
B(66,{y:P("Nhắm mắt lấy một viên bi trong hộp:")+bang([["Trong hộp","Lấy được bi đỏ"],["🔴🔴🔴","chắc chắn"],["🔴🔵🔵","có thể"],["🔵🔵🔵","không thể"]]),
 v:vd("Hộp có 2 bi đỏ và 1 bi vàng. Lấy một viên, được bi xanh không?",["Trong hộp có bi xanh không? Không có viên nào.","<b>Không thể</b> lấy được bi xanh."]),
 u:thu("“Con mèo biết bay” là chuyện thế nào?",["không thể","có thể","chắc chắn"],"Mèo không có cánh, không bao giờ bay được."),
 l:"thấy bi đỏ nhiều hơn thì nói “chắc chắn”. Còn lẫn dù chỉ một viên khác màu thì vẫn chỉ là “có thể”.",n:"Luôn luôn đúng là chắc chắn. Lúc có lúc không là có thể. Không bao giờ là không thể."});
B(67,{y:P("Con làm phóng viên nhỏ: hỏi cả nhà thích món gì nhất.")+bang([["Việc 1","Hỏi từng người"],["Việc 2","Mỗi người gạch một vạch"],["Việc 3","Đếm vạch, ghi số"],["Việc 4","Xem món nào nhiều nhất, ít nhất"]],{hd:0,cot:1}),
 v:vd("Nhà có 6 người. 3 người thích phở, 2 người thích bún, còn lại thích cơm. Mấy người thích cơm?",["Đã có 3 + 2 = 5 người.","6 − 5 = <b>1 người</b>."]),
 u:thu("Phở 3 người, bún 2 người, cơm 1 người. Món nào nhiều người thích nhất?",["phở","bún","cơm"],"3 là số lớn nhất."),
 l:"một người trả lời hai lần. Mỗi người chỉ gạch một vạch.",n:"Hỏi xong cộng các số lại, phải bằng số người đã hỏi."});
B(68,{y:que([[3,0,7,"307"]],"3 tấm, không có thanh nào, 7 ô lẻ: ba trăm linh bảy")+P("Đọc, viết, so sánh số có ba chữ số đều nhìn từ hàng trăm."),
 v:vd("Điền dấu: 640 … 604",["Trăm bằng nhau: 6 và 6.","Chục: 4 lớn hơn 0.","<b>640 &gt; 604</b>"]),
 u:thu("Số 850 gồm mấy trăm, mấy chục?",["8 trăm 5 chục","8 chục 5 đơn vị","5 trăm 8 chục"],"8 ở hàng trăm, 5 ở hàng chục."),
 l:"quên viết số 0 ở hàng trống.",n:"307 là ba trăm linh bảy: hàng chục trống thì viết 0."});
B(69,{y:que([[0,4,7,"47"],"+",[0,3,6,"36"],"=",[0,8,3,"83"]],"Đủ 10 que thì bó lại")+que([[0,4,2,"42"],"→",[0,3,12,"tháo 1 bó"]],"Thiếu que thì tháo 1 bó"),
 v:vd("91 − 47",["11 − 7 = 4, viết 4.","9 bó còn 8, 8 − 4 = 4, viết 4.","Được <b>44</b>."]),
 u:thu("38 + 57 bằng bao nhiêu?",["95","85","815"],"8 + 7 = 15, viết 5 nhớ 1. 3 + 5 + 1 = 9."),
 l:"quên nhớ 1.",n:"Cộng: đủ 10 thì bó. Trừ: thiếu thì tháo."});
B(70,{y:P("Ba hàng đứng thẳng cột: trăm, chục, đơn vị. Làm từ phải sang trái.")+hinh(dat("+",["465","218"],"683"," 1 ")+dat("−",["532","118"],"414")),
 v:vd("Trường có 325 bạn nam, số bạn nữ nhiều hơn 48 bạn. Có mấy bạn nữ?",["Nữ nhiều hơn thì cộng: 325 + 48.","5 + 8 = 13, viết 3 nhớ 1. 2 + 4 + 1 = 7. Còn 3 trăm.","Có <b>373 bạn nữ</b>."]),
 u:thu("600 − 200 + 50 bằng bao nhiêu?",["450","350","850"],"600 − 200 = 400, thêm 50 là 450."),
 l:"đặt lệch cột.",n:"Thẳng cột, từ phải sang trái, nhớ thì viết số nhỏ lên trên."});
B(71,{y:P("Một bức tranh, đọc được cả nhân lẫn chia.")+cham(2,5)+P("2 hàng, mỗi hàng 5 chấm: <b>5 × 2 = 10</b>. Chia 10 chấm thành 2 hàng: <b>10 : 2 = 5</b>."),
 v:vd("Mỗi bàn có 2 bạn. 16 bạn ngồi mấy bàn?",["Chia 16 bạn thành từng nhóm 2: 16 : 2.","2 nhân mấy bằng 16? 2 × 8.","Ngồi <b>8 bàn</b>."])+vd("Mỗi túi 5 quả, có 9 túi. Có mấy quả?",["5 lấy 9 lần: 5 × 9.","<b>45 quả</b>."]),
 u:thu("Có 20 cái bút chia đều vào 5 hộp. Mỗi hộp mấy cái?",["4","15","25"],"5 × 4 = 20."),
 l:"không biết nhân hay chia. Biết mỗi nhóm có mấy, hỏi tất cả thì nhân. Biết tất cả, đem chia đều thì chia.",n:"Gộp các nhóm bằng nhau thì nhân. Tách ra thành nhóm bằng nhau thì chia."});
B(72,{y:bang([["Hình phẳng (vẽ trên giấy)","Hình khối (cầm được)"],["tam giác: 3 cạnh","khối trụ: lon sữa"],["tứ giác: 4 cạnh","khối cầu: quả bóng"]]),
 v:vd("Đường gấp khúc ABCD có AB = 12 cm, BC = 8 cm, CD = 10 cm. Dài bao nhiêu?",["12 + 8 = 20.","20 + 10 = <b>30 cm</b>."]),
 u:thu("Cục pin tròn dài có dạng khối gì?",["khối trụ","khối cầu"],"Có hai mặt tròn phẳng, đứng được."),
 l:"bỏ sót hình to khi đếm hình.",n:"Đường gấp khúc: cộng tất cả các đoạn."});
B(73,{y:bang([["Đổi","Bằng"],["1 dm","10 cm"],["1 m","100 cm"],["1 km","1000 m"],["1 giờ","60 phút"],["1 ngày","24 giờ"],["1 tuần","7 ngày"]]),
 v:vd("Dây dài 1 m, cắt đi 30 cm. Còn bao nhiêu xăng-ti-mét?",["Đổi 1 m = 100 cm cho cùng đơn vị.","100 − 30 = <b>70 cm</b>."]),
 u:thu("Đi ngủ lúc 9 giờ tối là mấy giờ?",["21 giờ","19 giờ","9 giờ sáng"],"12 + 9 = 21."),
 l:"cộng trừ khi chưa đổi về cùng đơn vị.",n:"Khác đơn vị thì đổi trước, tính sau."});
B(74,{y:bang([["Con vật","Số lượng"],["🐔","⭐⭐⭐⭐"],["🐶","⭐⭐"],["🐱","⭐⭐⭐"]],{chu:"Mỗi ⭐ là 1 con"}),
 v:vd("Gà nhiều hơn chó mấy con?",["Gà 4 con, chó 2 con.","4 − 2 = <b>2 con</b>."])+vd("Tung một đồng xu có hai mặt, ra mặt sấp là chuyện thế nào?",["Có khi ra mặt sấp, có khi ra mặt ngửa.","Đó là <b>có thể</b>."]),
 u:thu("Hộp chỉ có bút xanh. Lấy được bút xanh là chuyện thế nào?",["chắc chắn","có thể","không thể"],"Trong hộp toàn bút xanh."),
 l:"đếm hình mà không đọc ghi chú.",n:"Đọc ghi chú trước, đếm từng loại, rồi mới trả lời."});
B(75,{y:P("Con đã đi hết một năm học! Bài này trộn tất cả. Con cứ làm theo ba việc quen thuộc:")+bang([["1. Đọc","Đề cho gì? Hỏi gì?"],["2. Vẽ hoặc kể lại","Nhiều lên, ít đi, gộp nhóm hay chia đều?"],["3. Tính, thử lại","Đúng đơn vị chưa?"]],{hd:0,cot:1}),
 v:vd("Có 5 hộp, mỗi hộp 5 cái bánh. Đã ăn 7 cái. Còn mấy cái?",["Các hộp bằng nhau thì nhân: 5 × 5 = 25 cái.","Ăn đi thì trừ: 25 − 7 = <b>18 cái</b>."]),
 u:thu("Số lớn nhất có hai chữ số là số nào?",["99","90","100"],"Sau 99 là 100, có ba chữ số."),
 l:"làm vội một bước rồi dừng, trong khi đề cần hai bước.",n:"Câu dễ làm trước, câu khó làm sau, xong thì xem lại."});
})(window.LOP2_GIANG);
