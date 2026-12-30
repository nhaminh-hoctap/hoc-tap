/* 📖 Bài giảng Toán nâng cao lớp 6 (22/12/2026): cùng khuôn với giang-tnc2.js (xem đầu tệp đó).
   Cách giảng: thử với số nhỏ trước để tự thấy quy luật, rồi mới dùng cho số lớn. Công thức chỉ đưa ra sau khi đã hiểu vì sao. */
(function(){
const {tia,doan,cham,nhom,gio,thanh,bang,cay,luoi,hang,svg,txt,hinh,vd,thu,ps,nho,choi,xepThu,truot,haiRo,oBam}=window.GI,P=s=>`<p>${s}</p>`;
const L={};
const hop=(a,b,c,x,y)=>hinh(svg(300,168,`<circle cx="112" cy="96" r="64" fill="#4c8dff" fill-opacity=".3" stroke="#1c4fae" stroke-width="3"/><circle cx="188" cy="96" r="64" fill="#ff922b" fill-opacity=".3" stroke="#c2570c" stroke-width="3"/>`+txt(78,104,a,{s:22})+txt(150,104,b,{s:22,c:"#e03131"})+txt(222,104,c,{s:22})+txt(52,18,x,{s:15,c:"#1c4fae"})+txt(248,18,y,{s:15,c:"#c2570c"})));

/* Dùng cho các khung tự tay làm: cộng một dãy, viết số mũ, viết số có dấu phẩy và dấu trừ, chữ to ở giữa */
const cong=A=>A.reduce((a,b)=>a+b,0),mu=n=>String(n).replace(/\d/g,c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[c]),so=v=>String(v).replace(".",",").replace("-","−"),to=x=>`<div style="text-align:center;font-weight:800;font-size:1.15em;line-height:1.6">${x}</div>`;

L.taphop={mo:"Đếm nhanh mà không sót là kĩ năng số một của toán đố. Bí quyết: luôn thử với một dãy ngắn đến mức đếm được bằng tay, rồi mới làm với dãy dài.",d:[
{t:"Đếm số phần tử của dãy cách đều",g:["n6_tap"],k:"đề hỏi tập hợp có bao nhiêu phần tử, từ … đến … có bao nhiêu số chẵn, số chia hết cho 4…",
 y:P("Thử dãy ngắn: các số chẵn từ 4 đến 12 là 4, 6, 8, 10, 12. Có 5 số nhưng chỉ có <b>4 bước nhảy</b>.")+tia(4,12,2,[[4,6,"+2"],[6,8,"+2"],[8,10,"+2"],[10,12,"+2"]],[4,6,8,10,12])+P("Vậy: đếm số bước nhảy trước, rồi cộng thêm 1 cho số đứng đầu.")
  +oBam("Tô mọi số chia hết cho 4 từ 5 đến 24. Đoán trước xem có mấy số nhé!",[".....",".....",".....","....."],{chu:(i,j)=>i*5+j+5,xem:n=>n?`Đã tô ${n} số, giữa chúng có ${n-1} bước nhảy`:"",dung:(n,T)=>T.every((r,i)=>r.every((x,j)=>x===((i*5+j+5)%4===0)))},"Từ 8 đến 24 có (24 − 8) : 4 = 4 bước nhảy, nhưng có 5 số. Số 8 đứng đầu không cần bước nhảy nào mà vẫn có mặt, nên phải cộng 1."),
 v:vd("Có bao nhiêu số chẵn từ 28 đến 44?",["Quãng đường từ 28 đến 44: 44 − 28 = 16.","Mỗi bước nhảy dài 2: 16 : 2 = 8 bước.","Cộng số đầu tiên: 8 + 1 = <b>9</b> số."])+vd("Có bao nhiêu số có 3 chữ số chia hết cho 4?",["Tìm số đầu tiên: 100. Số cuối cùng: 996.","Số bước nhảy, mỗi bước dài 4: (996 − 100) : 4 = 224.","224 + 1 = <b>225</b> số."]),
 u:thu("Có bao nhiêu số lẻ x thỏa mãn 10 < x < 36?",["13","12","14"],"Số đầu là 11, số cuối là 35: (35 − 11) : 2 + 1 = 13."),
 l:"Lấy luôn số đầu, số cuối trong đề mà không kiểm tra chúng có thuộc dãy không. “x < 44” thì không lấy 44, “x ≤ 44” thì có lấy."},
{t:"Viết thêm chữ số, lập số lớn nhất, nhỏ nhất",g:["n6_so"],k:"đề nói liền trước, liền sau, viết thêm chữ số vào bên phải, dùng các chữ số để lập số, hoặc cho số La Mã.",
 y:P("Viết thêm chữ số 0 vào bên phải số 68 thì được 680. Mọi chữ số đều lùi sang trái một hàng, nên số đó <b>gấp lên 10 lần</b>.")+doan([["Số cũ",[[1,"68"]]],["Số mới",[[1,"68"],[9,"hơn 612, tức là 9 lần số cũ","c"]]]])+P("Viết thêm chữ số 4 thì cũng gấp 10 lần, rồi cộng thêm 4 đơn vị."),
 v:vd("Viết thêm chữ số 4 vào bên phải một số thì số đó tăng 580 đơn vị. Tìm số cũ.",["Số mới gồm 10 lần số cũ và thêm 4 đơn vị.","Phần tăng thêm là 9 lần số cũ và 4 đơn vị.","9 lần số cũ là 580 − 4 = 576, vậy số cũ là 576 : 9 = <b>64</b>.","Thử lại: 644 − 64 = 580, đúng."])+vd("Dùng cả bốn chữ số 4, 0, 7, 6, lập số nhỏ nhất có 4 chữ số.",["Hàng nghìn không được là 0, chọn số nhỏ tiếp theo là 4.","Các hàng sau xếp tăng dần: 0, 6, 7.","Được số <b>4067</b>."]),
 u:thu("Viết thêm chữ số 0 vào bên phải một số thì số đó tăng 324 đơn vị. Số cũ là số nào?",["36","32","324"],"Phần tăng thêm là 9 lần số cũ: 324 : 9 = 36. Thử: 360 − 36 = 324."),
 l:"Số mới gấp 10 lần số cũ mà tưởng phần tăng thêm cũng bằng 10 lần số cũ. Thật ra phần tăng thêm chỉ bằng <b>9 lần</b> số cũ.",
 m:"Số La Mã: I = 1, V = 5, X = 10. I đứng trước X thì lấy X trừ I: IX = 9. Đứng sau thì cộng: XI = 11. Vậy XXIX = 10 + 10 + 9 = 29."},
{t:"Đếm chữ số",g:["t6_digits"],k:"đề hỏi viết các số từ 1 đến … cần bao nhiêu chữ số, chữ số 1 xuất hiện mấy lần, có bao nhiêu số mà tổng các chữ số là số chẵn.",
 y:P("Chia các số thành từng nhóm theo số chữ số. Mỗi nhóm tính riêng rồi cộng lại.")+bang([["Nhóm","Có mấy số","Số chữ số"],["1 đến 9","9","9 × 1 = 9"],["10 đến 51","51 − 10 + 1 = 42","42 × 2 = 84"]]),
 v:vd("Viết các số từ 1 đến 51 cần bao nhiêu chữ số?",["Nhóm 1 chữ số: 9 số, cần 9 chữ số.","Nhóm 2 chữ số: có 42 số, cần 84 chữ số.","Tất cả: 9 + 84 = <b>93</b> chữ số."])+vd("Viết từ 1 đến 30, chữ số 1 xuất hiện mấy lần?",["Đếm ở hàng đơn vị: 1, 11, 21. Có 3 lần.","Đếm ở hàng chục: 10, 11, 12, …, 19. Có 10 lần.","Tất cả 3 + 10 = <b>13</b> lần. Số 11 được tính 2 lần là đúng, vì nó có hai chữ số 1."])+vd("Có bao nhiêu số có 3 chữ số mà tổng các chữ số là số chẵn?",["Từ 100 đến 999 có 900 số.","Giữ nguyên hai chữ số đầu, ví dụ 120, 121, …, 129. Chữ số cuối là 1, 3, 5, 7, 9 thì tổng chẵn, là 0, 2, 4, 6, 8 thì tổng lẻ.","Cứ 10 số như thế thì đúng 5 số có tổng chẵn, tức là một nửa: 900 : 2 = <b>450</b> số."]),
 u:thu("Viết các số từ 10 đến 20 cần bao nhiêu chữ số?",["22","20","11"],"Có 11 số, mỗi số 2 chữ số."),
 l:"Từ 10 đến 51 lấy 51 − 10 = 41 số, thiếu mất 1 số.",
 m:"Viết từ 1 đến số N có hai chữ số: cần <b>2 × N − 9</b> chữ số. Số N có ba chữ số: <b>3 × N − 108</b>. Ví dụ N = 51: 2 × 51 − 9 = 93."},
{t:"Hai vòng tròn giao nhau: thích cả hai môn",g:["n6_tap2"],k:"đề cho số bạn thích môn này, số bạn thích môn kia và số bạn thích cả hai.",
 y:P("Vẽ hai vòng tròn. Bạn nào thích cả hai môn thì đứng ở <b>phần chung ở giữa</b>.")+hop("14","9","6","Bóng đá 23","Cầu lông 15")+P("Cộng 23 + 15 thì 9 bạn ở giữa bị đếm hai lần, nên phải bớt đi một lần.")
  +truot("Lớp có 20 bạn, bạn nào cũng thích ít nhất một môn. Kéo số bạn ở giữa cho đủ 20 bạn!",{min:0,max:11,dau:0,ve:v=>hop(14-v,v,11-v,"Bóng đá 14","Cầu lông 11"),xem:v=>`${14-v} + ${v} + ${11-v} = ${25-v} bạn`,dung:v=>v===5},"14 + 11 = 25, thừa 5 so với 20. Chỗ thừa chính là 5 bạn thích cả hai, vì các bạn ấy bị đếm hai lần."),
 v:vd("23 bạn thích bóng đá, 15 bạn thích cầu lông, 9 bạn thích cả hai. Có bao nhiêu bạn thích ít nhất một môn?",["Điền phần chung trước: 9 bạn.","Chỉ thích bóng đá: 23 − 9 = 14. Chỉ thích cầu lông: 15 − 9 = 6.","Cộng ba phần: 14 + 9 + 6 = <b>29</b> bạn."])+vd("Lớp có 23 bạn: 15 bạn thích Toán, 7 bạn thích Văn, 4 bạn không thích môn nào. Bao nhiêu bạn thích cả hai?",["Số bạn đứng trong hai vòng tròn: 23 − 4 = 19.","Cộng 15 + 7 = 22, nhiều hơn 19 là 3.","3 bạn bị đếm hai lần chính là số bạn thích cả hai: <b>3</b> bạn."]),
 u:thu("10 bạn học đàn, 8 bạn học vẽ, 3 bạn học cả hai. Có bao nhiêu bạn?",["15","18","21"],"10 + 8 − 3 = 15."),
 l:"Cộng thẳng hai số mà quên phần chung."}],
 nho:"Chưa chắc chắn thì thử với số thật nhỏ, đếm bằng tay để biết có phải cộng 1 hay không.",
 hs:P("Đề khó thường đếm thẳng thì rất lâu. Hãy đếm <b>phần ngược lại</b>, hoặc đưa dãy lạ về dãy cách đều quen thuộc.")
 +vd("Từ 100 đến 999 có bao nhiêu số có ít nhất một chữ số 5?",["Đếm thẳng dễ bị trùng, vì số 505 có tới hai chữ số 5. Vậy đếm các số <b>không có</b> chữ số 5.","Hàng trăm có 8 cách chọn (bỏ 0 và 5), hàng chục 9 cách, hàng đơn vị 9 cách: 8 × 9 × 9 = 648 số.","Có tất cả 900 số có ba chữ số: 900 − 648 = <b>252</b> số."])
 +vd("Từ 50 đến 150 có bao nhiêu số chia cho 7 dư 3?",["Các số này không chia hết cho 7 nhưng vẫn <b>cách đều 7</b>. Chỉ cần tìm số đầu và số cuối.","50 : 7 dư 1 nên số đầu là 52. 150 : 7 dư 3 nên số cuối là 150.","(150 − 52) : 7 + 1 = <b>15</b> số."])
 +thu("Có bao nhiêu số có hai chữ số mà có ít nhất một chữ số 7?",["18","19","20"],"Có 90 số có hai chữ số. Số không có chữ số 7: 8 × 9 = 72. Vậy 90 − 72 = 18.")
 +nho("Thấy chữ “ít nhất một” thì thử lấy tất cả trừ đi phần không có.")};

L.luythua={mo:"Gấp đôi tờ giấy một lần được 2 lớp, hai lần được 4 lớp, ba lần được 8 lớp. Viết 2 · 2 · 2 thì dài, người ta viết gọn là 2³. Đó là lũy thừa.",d:[
{t:"Hiểu lũy thừa, nhân và chia",g:["n6_lt"],k:"đề có số mũ, tìm số mũ, so sánh hai lũy thừa, hoặc tính tổng 1 + 2 + 2² + 2³ + …",
 y:P("2³ là <b>ba số 2 nhân với nhau</b>. Đừng học thuộc công thức, hãy viết ra và đếm:")+hinh("2³ · 2² = (2 · 2 · 2) · (2 · 2) = 2⁵<br>2⁵ : 2² = 2³ (bớt đi hai số 2)")+P("Nhân là gom thêm nên <b>cộng số mũ</b>. Chia là bớt đi nên <b>trừ số mũ</b>.")
  +truot("Kéo để thêm số hạng cho tới khi tổng bằng 127. Để ý lũy thừa đứng ngay sau nhé!",{min:1,max:8,dau:1,ve:v=>to(Array.from({length:v+1},(_,i)=>i?i>1?"2"+mu(i):"2":"1").join(" + ")),xem:v=>`Tổng là ${2**(v+1)-1}. Lũy thừa tiếp theo: 2${mu(v+1)} = ${2**(v+1)}`,dung:v=>v===6},"127 = 2⁷ − 1. Cộng thêm 1 vào tổng thì 1 + 1 = 2, 2 + 2 = 2², cứ thế dồn lên thành 2⁷. Vì vậy tổng luôn kém lũy thừa tiếp theo đúng 1."),
 v:vd("Tìm n, biết 2ⁿ · 2 = 16.",["16 = 2 · 2 · 2 · 2, tức là có bốn số 2.","Vế trái có n số 2, thêm một số 2 nữa.","n + 1 = 4 nên n = <b>3</b>."])+vd("So sánh 2⁶³ và 3⁴².",["Số quá lớn, không tính được. Hãy tìm cách cho hai số mũ bằng nhau.","63 = 3 · 21, nên 2⁶³ là 21 nhóm (2 · 2 · 2), tức là 8²¹.","42 = 2 · 21, nên 3⁴² là 21 nhóm (3 · 3), tức là 9²¹.","8 < 9 nên 2⁶³ < <b>3⁴²</b>."]),
 u:thu("Tìm n, biết 3ⁿ : 3 = 81.",["5","4","27"],"81 = 3⁴. Bớt đi một số 3 còn bốn số 3, vậy lúc đầu có năm số 3."),
 l:"Tính 4³ = 4 · 3 = 12 là sai. 4³ = 4 · 4 · 4 = 64.",
 m:"Tổng A = 1 + 2 + 2² + … + 2⁵: nhân đôi được 2A = 2 + 2² + … + 2⁶. Lấy 2A bớt A, các số giống nhau mất hết, còn A = <b>2⁶ − 1</b> = 63."},
{t:"Thứ tự tính",g:["n6_bt","t6_order"],k:"một biểu thức dài có ngoặc, lũy thừa, nhân, chia, cộng, trừ.",
 y:P("Ưu tiên giống lên xe buýt: <b>ngoặc</b> lên trước, rồi <b>lũy thừa</b>, rồi <b>nhân chia</b>, cuối cùng <b>cộng trừ</b>. Cùng hạng thì ai đứng trước (bên trái) lên trước.")+bang([["Lượt","Làm gì"],["1","( ) rồi [ ] rồi { }"],["2","Lũy thừa"],["3","Nhân, chia"],["4","Cộng, trừ"]])
  +xepThu("Tính 50 − [30 − (5 − 1)²] : 2. Bấm các bước theo đúng thứ tự!",["5 − 1 = 4","4² = 16","30 − 16 = 14","14 : 2 = 7","50 − 7 = 43"],"Đi từ ngoặc trong cùng ra ngoài. Phép 50 trừ đứng đầu biểu thức mà lại làm sau cùng, vì phải chờ phép chia xong đã."),
 v:vd("Tính: 21 − [31 − (5 − 1)²] : 5",["Ngoặc trong cùng: 5 − 1 = 4.","Lũy thừa: 4² = 16.","Ngoặc vuông: 31 − 16 = 15.","Chia trước: 15 : 5 = 3.","Cuối cùng: 21 − 3 = <b>18</b>."]),
 u:thu("Tính: 30 + 6 × 4 − 5²",["29","119","34"],"5² = 25, 6 × 4 = 24, rồi 30 + 24 − 25 = 29."),
 l:"Làm 24 : 4 × 2 thành 24 : 8. Nhân và chia cùng hạng, phải đi từ trái sang phải: 6 × 2 = 12."},
{t:"Tìm x trong lũy thừa",g:["n6_lt2"],k:"đề có x² = 100 hoặc 2 · x² − 9 = 9.",
 y:P("Bóc từng lớp vỏ bên ngoài cho đến khi chỉ còn x² đứng một mình. Rồi hỏi: <b>số nào nhân với chính nó</b> thì ra số này?")+bang([["1²","2²","3²","4²","5²","6²","7²","8²","9²","10²"].slice(2,10),["9","16","25","36","49","64","81","100"]])
  +oBam("Hình vuông 3 × 3 có 3² ô. Tô thêm để thành hình vuông 4 × 4. Đoán trước cần mấy ô!",["###.","###.","###.","...."],{xem:n=>`Đã tô thêm ${n-9} ô`,dung:n=>n===16},"Thêm 7 ô: một cạnh 3 ô, một cạnh 4 ô. Vậy 4² − 3² = 4 + 3. Hai số chính phương liền nhau luôn hơn nhau bằng tổng hai số ban đầu."),
 v:vd("Tìm số tự nhiên x, biết 2 · x² − 9 = 9.",["Bóc “− 9”: 2 · x² = 9 + 9 = 18.","Bóc “2 ·”: x² = 18 : 2 = 9.","3 · 3 = 9 nên x = <b>3</b>."])+vd("Trong hai số 9¹¹ và 27³, số nào lớn hơn?",["9 và 27 đều là các số 3 nhân nhau: 9 = 3², 27 = 3³.","9¹¹ có 11 nhóm hai số 3, tức là 3²².","27³ có 3 nhóm ba số 3, tức là 3⁹.","22 > 9 nên <b>9¹¹</b> lớn hơn."]),
 u:thu("Tìm số tự nhiên x, biết 3 · x² + 5 = 80.",["5","25","15"],"3 · x² = 75, x² = 25 = 5 · 5."),
 l:"Thấy x² = 100 rồi chia đôi thành 50. Phải tìm số nhân với chính nó."}],
 nho:"Quên công thức thì viết lũy thừa ra thành phép nhân rồi đếm.",
 hs:P("Số lớn quá không tính được thì đưa về <b>cùng cơ số</b> hoặc <b>cùng số mũ</b> rồi mới so.")
 +vd("Trong ba số 2⁴⁰, 3³⁰, 5²⁰, số nào lớn nhất?",["Ba số mũ 40, 30, 20 cùng chia hết cho 10. Vậy gom mỗi số thành 10 nhóm giống nhau.","2⁴⁰ là 10 nhóm 2⁴ = 16. 3³⁰ là 10 nhóm 3³ = 27. 5²⁰ là 10 nhóm 5² = 25.","Cùng 10 nhóm, nhóm nào lớn hơn thì số đó lớn hơn: 27 lớn nhất nên <b>3³⁰</b> lớn nhất."])
 +vd("Tìm n, biết 2ⁿ⁺² − 2ⁿ = 96.",["Hai số đều chứa 2ⁿ. Coi 2ⁿ là một túi.","2ⁿ⁺² = 2ⁿ · 4, tức là 4 túi. Bớt 1 túi còn 3 túi.","3 túi là 96, một túi là 32 = 2⁵. Vậy n = <b>5</b>."])
 +thu("Tìm n, biết 3ⁿ⁺¹ + 3ⁿ = 108.",["3","4","27"],"3ⁿ⁺¹ là 3 túi 3ⁿ, thêm 1 túi là 4 túi. Một túi là 27 = 3³.")
 +nho("Gặp nhiều lũy thừa giống nhau thì coi lũy thừa nhỏ nhất là một túi rồi đếm túi.")};

L.tinhnhanh={mo:"Mua 92 chiếc bút giá 44 nghìn và 92 quyển vở giá 56 nghìn. Tính từng phần thì lâu. Gộp thành 92 bộ, mỗi bộ 100 nghìn, là xong ngay!",d:[
{t:"Gộp phần giống nhau",g:["n6_tn"],k:"hai phép nhân cộng hoặc trừ nhau, và có một thừa số giống nhau.",
 y:P("Tìm số <b>xuất hiện ở cả hai phép nhân</b>. Đó là số bộ. Hai số còn lại gộp thành giá một bộ.")+hinh(svg(330,100,'<rect x="50" y="24" width="112" height="50" fill="#a5c8ff" stroke="#1c2147" stroke-width="2"/><rect x="162" y="24" width="142" height="50" fill="#ffc078" stroke="#1c2147" stroke-width="2"/>'+txt(26,55,"92")+txt(106,92,"44")+txt(233,92,"56")+txt(177,17,"44 + 56 = 100")),"Hai hình chữ nhật cùng cao 92, ghép lại dài 100")
  +haiRo("Chọn các tích ghép lại thành đúng 100 bộ 37. Coi chừng có một tích giấu số 37!",[["37 × 52",52],["37 × 29",29],["74 × 24",48],["37 × 33",33],["37 × 17",17]],{a:"Các tích",b:"Em chọn",xem:(A,B)=>`Em đã chọn ${cong(B)} bộ 37`,dung:(A,B)=>cong(B)===100},"74 × 24 = 37 × 2 × 24 = 37 × 48. Thêm 37 × 52 là đủ 100 bộ, tổng bằng 3700. Thừa số chung có khi trốn trong một số gấp đôi."),
 v:vd("Tính nhanh: 92 × 44 + 92 × 56",["Số giống nhau là 92.","92 lần 44 và 92 lần 56 là 92 lần (44 + 56).","92 × 100 = <b>9200</b>."])+vd("Tính nhanh: (1 + 2 + 3 + … + 15) × (12 × 333 − 36 × 111)",["Nhìn ngoặc sau trước: 36 × 111 = 12 × 3 × 111 = 12 × 333.","Hai tích bằng nhau nên ngoặc sau bằng 0.","Số nào nhân với 0 cũng bằng <b>0</b>, không cần tính ngoặc đầu."]),
 u:thu("Tính nhanh: 38 × 101 − 38",["3800","3838","3762"],"Số 38 đứng một mình là 38 × 1. 101 lần bớt 1 lần còn 100 lần."),
 l:"Thấy 65 × 99 + 65 mà không biết làm. Số 65 đứng một mình chính là 65 × 1, nên bằng 65 × 100.",
 m:"Gặp 25 thì đi tìm 4 (25 × 4 = 100). Gặp 125 thì đi tìm 8 (125 × 8 = 1000). Nhân với 11: 23 × 11 lấy 2 và 3, chen tổng 5 vào giữa, được 253. Nếu tổng từ 10 trở lên thì nhớ 1 sang hàng trăm: 67 × 11 = 737."},
{t:"Ghép từng cặp, bù trừ cho nhau",g:["t6_quick"],k:"dãy dài cộng trừ xen kẽ, hai dãy trừ nhau, hoặc hai tích gần bằng nhau trừ nhau.",
 y:P("Dãy dài trông đáng sợ, nhưng ghép <b>hai số đứng cạnh nhau</b> thì mỗi cặp lại ra cùng một kết quả nhỏ.")+hinh('<span class="gi-the">20 − 19 = 1</span><span class="gi-the">18 − 17 = 1</span><span class="gi-the">16 − 15 = 1</span> …',"Đếm có mấy cặp là xong")+P("Cũng có khi hai số ghép lại thành số tròn trăm. Đổi chỗ các số hạng thì tổng không đổi, nên em cứ chọn cặp dễ mà ghép.")
  +choi("Bấm hai số có tổng bằng 100 để ghép cặp. Rồi nhẩm tổng cả sáu số!",{s:()=>({c:null,x:[],t:""}),ve:s=>`<div class="r">${[36,25,18,64,82,75].map((n,i)=>`<button type="button" class="${s.x.includes(i)||s.c===i?"on":""}" data-ch="${i}">${n}${s.x.includes(i)?" ✓":""}</button>`).join("")}</div>`,bam:(s,x)=>{const A=[36,25,18,64,82,75];x=+x;s.t="";if(s.x.includes(x))return;if(s.c===null)s.c=x;else if(s.c===x)s.c=null;else{const g=A[s.c]+A[x];if(g===100)s.x.push(s.c,x);else s.t=`${A[s.c]} + ${A[x]} = ${g}, chưa tròn 100`;s.c=null}},xem:s=>s.t||`Đã ghép ${s.x.length/2} cặp`,dung:s=>s.x.length===6},"Ba cặp, mỗi cặp 100, tổng là 300. Nhìn chữ số cuối trước: 6 đi với 4, 5 đi với 5, 8 đi với 2 thì mới tròn."),
 v:vd("Tính 1 − 2 + 3 − 4 + … + 19 − 20.",["Ghép từng đôi: (1 − 2), (3 − 4), …, (19 − 20).","Có 20 số nên có 20 : 2 = 10 đôi, mỗi đôi bằng −1.","Kết quả là <b>−10</b>."])+vd("Tính nhanh: 2015 × 2016 − 2015 × 2015",["2015 × 2016 là 2016 lần số 2015.","Bớt đi 2015 lần thì còn đúng 1 lần.","2015 × 1 = <b>2015</b>."]),
 u:thu("Tính nhanh: 50 − 49 + 48 − 47 + … + 2 − 1",["25","50","24"],"50 số ghép thành 25 cặp, mỗi cặp bằng 1."),
 l:"Đếm số cặp bằng số các số. 20 số chỉ ghép được 10 cặp."},
{t:"Tìm x",g:["t6_eq"],k:"đề cho một đẳng thức có x.",
 y:P("Coi dấu bằng là <b>cái cân thăng bằng</b>. Bớt bên này bao nhiêu thì bớt bên kia bấy nhiêu, cân vẫn thăng bằng.")+hinh(svg(320,130,'<path d="M160 40v70M120 112h80M50 46h220" stroke="#1c2147" stroke-width="4" stroke-linecap="round"/>'+[0,1,2,3].map(i=>`<rect x="${18+i*24}" y="22" width="21" height="22" rx="4" fill="#ffd43b" stroke="#1c2147" stroke-width="2"/>`+txt(28.5+i*24,39,"x",{s:14})).join("")+'<rect x="206" y="14" width="78" height="30" rx="5" fill="#a5c8ff" stroke="#1c2147" stroke-width="2"/>'+txt(245,35,"36")),"4x nặng bằng 36 thì mỗi x nặng 9")
  +truot("Kéo x cho tới khi cân thăng bằng!",{min:0,max:8,dau:0,ve:v=>{const a=3*v+2,b=v+10,g=Math.max(-12,Math.min(12,(b-a)*1.5));return hinh(svg(320,150,`<path d="M160 62L138 138H182z" fill="#ced4da" stroke="#1c2147" stroke-width="3"/><g transform="rotate(${g} 160 60)"><path d="M30 60H290" stroke="#1c2147" stroke-width="5" stroke-linecap="round"/><rect x="24" y="26" width="104" height="32" rx="6" fill="#ffd43b" stroke="#1c2147" stroke-width="2"/><rect x="192" y="26" width="104" height="32" rx="6" fill="#a5c8ff" stroke="#1c2147" stroke-width="2"/>`+txt(76,48,"3x + 2")+txt(244,48,"x + 10")+"</g>"))},xem:v=>`x = ${v}: bên trái ${3*v+2}, bên phải ${v+10}`,dung:v=>v===4},"Bớt một x và bớt 2 ở cả hai bên thì cân vẫn thăng bằng, còn lại 2x = 8. Vậy x = 4, không cần thử từng số."),
 v:vd("Tìm x, biết 5x + 30 = 310.",["Bớt 30 ở cả hai bên: 5x = 280.","Năm chữ x nặng 280, một chữ x nặng 280 : 5 = <b>56</b>."])+vd("Tìm x, biết 8x − 29 = 4x + 7.",["Bên phải có 4x, bớt 4x ở cả hai bên: 4x − 29 = 7.","Thêm 29 vào cả hai bên: 4x = 36.","x = 36 : 4 = <b>9</b>.","Thử lại: 8 · 9 − 29 = 43 và 4 · 9 + 7 = 43, đúng."])+vd("Tìm x, biết x/2 + x/4 = 9.",["Nhân cả hai bên với 4 cho hết phân số: 2x + x = 36.","3x = 36, vậy x = <b>12</b>.","Thử lại: 12 : 2 + 12 : 4 = 6 + 3 = 9, đúng."]),
 u:thu("Tìm x, biết 3x − 5 = 16.",["7","21","11"],"Thêm 5: 3x = 21, vậy x = 7."),
 l:"Bớt ở bên này mà quên bớt ở bên kia.",
 m:"Khi đã quen cái cân, em viết nhanh: chuyển một số sang bên kia dấu bằng thì <b>đổi dấu</b> (+ thành −, − thành +)."}],
 nho:"Đừng tính vội. Nhìn cả biểu thức tìm số nào lặp lại trước đã.",
 hs:P("Đề khó giấu mất chỗ tròn trăm. Việc của em là <b>tách một số</b> để chỗ giống nhau hiện ra.")
 +vd("Tính nhanh: 48 × 37 + 24 × 26",["Chưa thấy số nào giống nhau. Nhưng 48 gấp đôi 24, nên thử tách 48 = 24 × 2.","48 × 37 = 24 × 2 × 37 = 24 × 74.","24 × 74 + 24 × 26 = 24 × 100 = <b>2400</b>."])
 +vd("Tính nhanh: 20² − 19² + 18² − 17² + … + 2² − 1²",["Thử một cặp nhỏ: 4² − 3² = 16 − 9 = 7, đúng bằng 4 + 3.","Vì hình vuông cạnh 4 hơn hình vuông cạnh 3 một viền gồm 4 ô và 3 ô. Cặp nào cũng vậy.","Tổng thành 20 + 19 + 18 + … + 2 + 1 = 20 × 21 : 2 = <b>210</b>."])
 +thu("Tính nhanh: 36 × 45 + 18 × 10",["1800","3600","1980"],"36 × 45 = 18 × 90. Vậy 18 × 90 + 18 × 10 = 18 × 100.")
 +nho("Chưa thấy số chung thì tìm số gấp đôi, gấp ba của nhau rồi tách ra.")};

L.dayso={mo:"Cậu bé Gau-xơ được thầy giao cộng các số từ 1 đến 100. Cả lớp cặm cụi, còn cậu làm xong trong một phút. Cậu ghép số đầu với số cuối.",d:[
{t:"Số thứ mấy là số nào",g:["t6_seq"],k:"đề hỏi số hạng thứ 23, dãy có bao nhiêu số hạng, hoặc số tiếp theo.",
 y:P("Đứng ở số thứ nhất. Muốn tới số thứ 4 thì chỉ nhảy <b>3 lần</b>.")+tia(17,38,7,[[17,24,"+7"],[24,31,"+7"],[31,38,"+7"]],[17,38]),
 v:vd("Số hạng thứ 23 của dãy 17, 24, 31, 38, … là số nào?",["Mỗi bước nhảy là 7.","Từ số thứ 1 đến số thứ 23 nhảy 22 lần: 22 × 7 = 154.","17 + 154 = <b>171</b>."])+vd("Số tiếp theo của dãy 3, 4, 7, 12, 19, 28 là số nào?",["Bước nhảy: 1, 3, 5, 7, 9. Mỗi bước dài thêm 2.","Bước tiếp theo là 11: 28 + 11 = <b>39</b>."]),
 u:thu("Dãy 5, 8, 11, … Số thứ 11 là số nào?",["35","38","33"],"Nhảy 10 lần, mỗi lần 3: 5 + 30 = 35."),
 l:"Số thứ 23 mà nhảy 23 lần."},
{t:"Cộng cả dãy cách đều",g:["n6_day","t6_sum"],k:"đề có 1 + 2 + 3 + … + 84, hoặc 30 + 33 + 36 + … + 75.",
 y:P("Viết dãy xuôi, rồi viết dãy ngược ngay bên dưới. Cột nào cũng có tổng bằng nhau!")+bang([["2","4","6","8","10"],["10","8","6","4","2"],["*12","*12","*12","*12","*12"]],{hd:0,chu:"5 cột, mỗi cột 12. Vì viết hai lần nên chia đôi: 12 × 5 : 2 = 30"})
  +oBam("Bậc thang này có 1 + 2 + 3 + 4 ô. Tô nốt cho đầy hình chữ nhật!",["#....","##...","###..","####."],{xem:n=>`Em đã tô ${n-10} ô vàng`,dung:n=>n===20},"Phần vàng cũng là một bậc thang 4 + 3 + 2 + 1, y hệt phần xanh. Hai bậc thang đầy hình 4 × 5 = 20 ô, nên một bậc thang là 20 : 2 = 10."),
 v:vd("Tính 30 + 33 + 36 + … + 75.",["Đếm số các số: (75 − 30) : 3 + 1 = 16 số.","Ghép số đầu với số cuối: 30 + 75 = 105. Cột nào cũng 105.","16 cột: 105 × 16 = 1680. Đã viết hai lần nên chia đôi: <b>840</b>."])+vd("Sách dày 120 trang, đánh số trang cần bao nhiêu chữ số?",["Trang 1 đến 9: 9 chữ số.","Trang 10 đến 99: 90 trang, 180 chữ số.","Trang 100 đến 120: 21 trang, 63 chữ số.","9 + 180 + 63 = <b>252</b> chữ số."]),
 u:thu("Tính 2 + 4 + 6 + … + 40.",["420","840","400"],"Có 20 số, mỗi cột 2 + 40 = 42. Vậy 42 × 20 : 2 = 420."),
 l:"Quên chia đôi, hoặc đếm thiếu số các số.",
 m:"Cộng các <b>số lẻ</b> liên tiếp từ 1: đếm có bao nhiêu số rồi nhân với chính nó. 1 + 3 + 5 + 7 + 9 có 5 số: 5 × 5 = 25."},
{t:"Chữ lặp lại theo nhóm",g:["t6_letters"],k:"viết lặp lại một từ nhiều lần, hỏi chữ thứ 67.",
 y:P("Cứ hết một từ là hết một vòng. Lấy vị trí <b>chia cho số chữ của một vòng</b>, phần dư cho biết đang đứng ở chữ thứ mấy.")+hang("HOCTAPHO".split(""),{g:36,s:22,nhom:[[1,6]]})
  +truot("Kéo tới chữ A xuất hiện lần thứ tư. Đoán vị trí trước nhé!",{min:1,max:30,dau:1,ve:v=>{const d=(v-1)%6+1;return hang("HOCTAP".split(""),{g:44,s:26,nhom:[[d,d]]})},xem:v=>{const d=v%6,c="PHOCTA"[d];return `Vị trí ${v}: ${v} : 6 = ${Math.floor(v/6)} ${d?"dư "+d:"(chia hết)"}, là chữ ${c}`},dung:v=>v===23},"Các chữ A đứng ở vị trí 5, 11, 17, 23. Số nào chia 6 cũng dư 5, vì A là chữ thứ 5 của vòng."),
 v:vd("Viết lặp lại HOCTAPHOCTAP… Chữ thứ 67 là chữ gì?",["Một vòng có 6 chữ.","67 : 6 = 11 dư 1. Đi hết 11 vòng, còn thêm 1 chữ.","Chữ thứ 1 của vòng là <b>H</b>."]),
 u:thu("Viết lặp lại HANOIHANOI… Chữ thứ 20 là chữ gì?",["I","H","O"],"20 chia hết cho 5 nên là chữ cuối của vòng."),
 l:"Phép chia hết thì đứng ở chữ <b>cuối</b> vòng, không phải chữ đầu."},
{t:"Hình lớn dần",g:["t6_grow"],k:"hình 1, 2, 3 dùng số que tăng đều, hỏi hình thứ 92.",
 y:P("Tìm phần <b>thêm mỗi lần</b>. Lùi về trước hình 1 một bước để thấy phần có sẵn từ đầu.")+bang([["Hình","0","1","2","3"],["Số que","*3","7","11","15"]],{cot:1,chu:"Mỗi hình thêm 4 que, lùi một bước còn 3 que"})
  +truot("Có 22 que. Đoán xem xếp được dãy mấy ô vuông, rồi kéo để kiểm tra!",{min:1,max:9,dau:1,ve:v=>hinh(svg(300,56,Array.from({length:v},(_,i)=>`<path d="M${15+i*30} 12h30m0 30h-30" stroke="#e8590c" stroke-width="4" stroke-linecap="round"/>`).join("")+Array.from({length:v+1},(_,i)=>`<path d="M${15+i*30} 13v28" stroke="${i?"#e8590c":"#2f6fe4"}" stroke-width="4" stroke-linecap="round"/>`).join(""))),xem:v=>`${v} ô vuông cần ${3*v+1} que`,dung:v=>v===7},"Mỗi ô thêm 3 que màu cam. Chỉ có 1 que xanh ở đầu là có sẵn. Vậy 22 = 1 + 3 × 7, được 7 ô."),
 v:vd("Hình 1 cần 7 que, hình 2 cần 11 que, hình 3 cần 15 que. Hình 9 cần bao nhiêu que?",["Mỗi hình thêm 4 que.","Từ hình 1 đến hình 9 thêm 8 lần: 8 × 4 = 32.","7 + 32 = <b>39</b> que."]),
 u:thu("Hình 1 có 5 que, mỗi hình thêm 2 que. Hình 10 có mấy que?",["23","25","20"],"5 + 9 × 2 = 23."),
 l:"Thêm 9 lần cho hình 9. Hình 1 có sẵn rồi, chỉ thêm 8 lần.",
 m:"Có hình “số 0” rồi thì tính một phát: số que = <b>3 + 4 × số thứ tự</b>. Hình 92: 3 + 4 × 92 = 371."}],
 nho:"Số bước nhảy luôn ít hơn số các số 1 đơn vị.",
 hs:P("Câu khó thường <b>hỏi ngược</b>: cho kết quả, bắt tìm lúc đầu. Em viết lại cách tính xuôi rồi đi lùi từng bước.")
 +vd("Đánh số trang một cuốn sách hết 342 chữ số. Sách có bao nhiêu trang?",["Đi lùi: bớt dần từng nhóm trang. Trang 1 đến 9 hết 9 chữ số, trang 10 đến 99 hết 180 chữ số.","Còn 342 − 9 − 180 = 153 chữ số cho các trang có ba chữ số.","153 : 3 = 51 trang. Sách có 99 + 51 = <b>150</b> trang."])
 +vd("Tìm n, biết 1 + 2 + 3 + … + n = 210.",["Tính xuôi: n × (n + 1) : 2 = 210. Vậy n × (n + 1) = 420.","Cần hai số liền nhau có tích 420. Vì 20 × 20 = 400 nên thử số quanh 20.","20 × 21 = 420. Vậy n = <b>20</b>."])
 +thu("Dãy 2, 5, 10, 17, 26, … Số thứ 10 là số nào?",["101","100","82"],"Bớt 1 ở mỗi số: 1, 4, 9, 16, 25 là các số nhân với chính nó. Số thứ 10 là 10 × 10 + 1.")
 +nho("Dãy lạ thì xem hiệu hai số liền nhau, hoặc so với 1, 4, 9, 16, 25.")};

L.tancung={mo:"Muốn biết một số tận cùng là gì thì không cần tính cả số. Khi nhân hai số, chữ số cuối cùng chỉ do hai chữ số cuối quyết định.",d:[
{t:"Chữ số tận cùng của tích và lũy thừa",g:["n6_tc"],k:"đề hỏi chữ số tận cùng của 42²³⁰, hoặc của một tích dài.",
 y:P("Nhân liên tiếp số 2 và chỉ nhìn chữ số cuối: 2, 4, 8, 16, 32, 64…")+hang(["2","4","8","6","2","4","8","6"],{nhom:[[1,4],[5,8]],chu:"Cứ 4 lần thì lặp lại: 2, 4, 8, 6"})+P("Vậy đây lại là bài <b>dãy lặp lại</b>: chia số mũ cho 4 và nhìn số dư."),
 v:vd("Chữ số tận cùng của 42²³⁰ là chữ số nào?",["Chỉ cần nhìn chữ số cuối là 2. Vòng lặp: 2, 4, 8, 6.","230 : 4 dư 2.","Chữ số thứ 2 trong vòng là <b>4</b>."])+vd("Chữ số tận cùng của 484 × 369 × 91?",["Chỉ nhân các chữ số cuối: 4 × 9 = 36, giữ số 6.","6 × 1 = 6. Tận cùng là <b>6</b>."]),
 u:thu("Chữ số tận cùng của 12⁴⁰ là chữ số nào?",["6","2","4"],"Vòng của chữ số 2 là 2, 4, 8, 6. Vì 40 chia hết cho 4 nên lấy chữ số cuối vòng."),
 l:"Số mũ chia hết cho 4 thì lấy chữ số <b>cuối</b> vòng, không phải chữ số đầu."},
{t:"Vòng lặp của các chữ số khác",g:["t6_last"],k:"đề có 7⁷⁵, 3ⁿ, hoặc 1! + 2! + 3! + …",
 y:P("Không cần nhớ bảng này. Quên thì nhân thử vài lần là thấy vòng lặp.")+bang([["Tận cùng","Vòng lặp"],["3","3, 9, 7, 1"],["7","7, 9, 3, 1"],["8","8, 4, 2, 6"],["4","4, 6"],["9","9, 1"],["0, 1, 5, 6","đứng yên"]])
  +choi("Đoán chữ số tận cùng của 3¹⁰, rồi bấm “× 3” cho tới 3¹⁰ để kiểm tra!",{s:()=>({n:1}),ve:s=>to("3"+(s.n>1?mu(s.n):""))+hinh([3,9,7,1].map((c,i)=>`<span class="gi-the${(s.n-1)%4===i?" v":""}">${c}</span>`).join(" → "),"Hết vòng thì quay lại chữ số 3")+(s.n<10?`<div class="r"><button type="button" data-ch="1">× 3</button></div>`:""),bam:s=>{s.n++},xem:s=>`Số mũ ${s.n}: tận cùng là ${[1,3,9,7][s.n%4]}`,dung:s=>s.n===10},"Đi hết 2 vòng rồi thêm 2 bước, vì 10 : 4 = 2 dư 2. Chữ số thứ 2 trong vòng là 9."),
 v:vd("Chữ số tận cùng của 7⁷⁵?",["Vòng lặp của 7: 7, 9, 3, 1.","75 : 4 dư 3.","Chữ số thứ 3 trong vòng là <b>3</b>."])+vd("Tìm chữ số tận cùng của 1! + 2! + 3! + … + 7!, với 4! nghĩa là 1 × 2 × 3 × 4.",["1! = 1, 2! = 2, 3! = 6, 4! = 24.","Từ 5! trở đi có cả thừa số 2 và 5 nên tận cùng là 0, không ảnh hưởng.","1 + 2 + 6 + 24 = 33. Tận cùng là <b>3</b>."]),
 u:thu("Chữ số tận cùng của 7²⁰²⁶ là chữ số nào?",["9","7","3"],"2026 : 4 dư 2, chữ số thứ 2 trong vòng 7, 9, 3, 1 là 9."),
 l:"Nhầm thứ tự vòng của 3 và 7. Tự nhân lại: 7, 49, 343, 2401."},
{t:"Có bao nhiêu chữ số 0 ở cuối",g:["n6_tc2"],k:"tích 1 · 2 · 3 · … · 40 tận cùng bằng bao nhiêu chữ số 0; hoặc hai chữ số tận cùng.",
 y:P("Chữ số 0 ở cuối sinh ra từ một cặp <b>2 × 5</b>. Số chẵn thì có rất nhiều, nên chỉ cần đếm xem có bao nhiêu <b>số 5</b>.")+hinh('<span class="gi-the">5</span><span class="gi-the">10</span><span class="gi-the">15</span><span class="gi-the">20</span><span class="gi-the v">25</span><span class="gi-the">30</span><span class="gi-the">35</span><span class="gi-the">40</span>',"25 = 5 · 5 nên cho tới hai số 5")
  +oBam("Tô mọi số có chứa thừa số 5 trong tích 1 · 2 · 3 · … · 30!",Array(6).fill("....."),{chu:(i,j)=>i*5+j+1,xem:(n,T)=>{let k=0,sai=0;T.forEach((r,i)=>r.forEach((x,j)=>{if(x){const m=i*5+j+1;m%5?sai++:k+=m%25?1:2}}));return sai?`Có ${sai} số không chia hết cho 5`:n?`Đã có ${k} thừa số 5`:""},dung:(n,T)=>T.every(r=>r.every((x,j)=>x===(j===4)))},"Chỉ tô 6 số mà được 7 thừa số 5, vì 25 = 5 · 5 góp tới hai. Vậy tích có 7 chữ số 0 ở cuối."),
 v:vd("Tích 1 · 2 · 3 · … · 40 tận cùng có bao nhiêu chữ số 0?",["Các số chia hết cho 5: 5, 10, …, 40. Có 8 số, cho 8 số 5.","Riêng 25 có hai số 5, nên thêm 1.","8 + 1 = <b>9</b> chữ số 0."])+vd("Hai chữ số tận cùng của 7³³⁹?",["Thử vài lần: 7, 49, 343, 2401. Cứ 4 lần thì về 01.","339 : 4 dư 3, nên giống 7³ = 343.","Hai chữ số tận cùng là <b>43</b>."]),
 u:thu("Tích 1 · 2 · 3 · … · 10 tận cùng có mấy chữ số 0?",["2","1","3"],"Có hai số 5 (trong 5 và 10)."),
 l:"Quên rằng 25, 50, 75 cho hai số 5."},
{t:"Dùng chữ số tận cùng để tìm số dư",g:["n6_tc3"],k:"hỏi một số rất lớn chia cho 2, 5 hoặc 10 dư mấy.",
 y:P("Số tròn chục luôn chia hết cho 2, 5 và 10. Vì vậy phần dư chỉ nằm ở <b>chữ số cuối cùng</b>. 1067 = 1060 + 7, chỉ cần chia số 7."),
 v:vd("2²⁹³ chia cho 5 dư mấy?",["Tìm chữ số tận cùng: 293 : 4 dư 1, nên tận cùng là 2.","2 chia cho 5 dư <b>2</b>."])+vd("Tìm chữ số a để 3²⁵⁴ + 2²⁶⁹ + a chia hết cho 10.",["3²⁵⁴: 254 : 4 dư 2, tận cùng 9.","2²⁶⁹: 269 : 4 dư 1, tận cùng 2.","9 + 2 = 11, tận cùng 1. Muốn tròn chục thì thêm a = <b>9</b>."]),
 u:thu("7⁴² chia cho 5 dư mấy?",["4","2","3"],"42 : 4 dư 2 nên 7⁴² tận cùng là 9. Mà 9 chia 5 dư 4."),
 l:"Dùng cách này cho phép chia cho 3 hay 7. Chỉ đúng với 2, 5 và 10."}],
 nho:"Nhân thử vài lần, chỉ nhìn chữ số cuối, chờ nó lặp lại.",
 hs:P("Chữ số tận cùng còn giúp nhận ra <b>số chính phương</b>, tức là số bằng một số tự nhiên nhân với chính nó.")
 +vd("Số A = 7³⁰ + 4²⁵ có phải số chính phương không?",["Không thể tính A, nên hỏi: số chính phương tận cùng bằng gì? Thử 0², 1², …, 9² chỉ thấy 0, 1, 4, 5, 6, 9.","7³⁰: 30 : 4 dư 2 nên tận cùng 9. 4²⁵: số mũ lẻ nên tận cùng 4.","9 + 4 = 13 nên A tận cùng là 3. A <b>không phải</b> số chính phương."])
 +vd("Từ 1 đến 1000 có bao nhiêu số chính phương tận cùng bằng 6?",["Đừng tìm trong 1000 số. Hãy tìm số nào nhân với chính nó thì tận cùng 6: số đó tận cùng 4 hoặc 6.","31² = 961 còn 32² = 1024, nên chỉ xét các số tới 31.","Đó là 4, 6, 14, 16, 24, 26: có <b>6</b> số."])
 +thu("Số nào chắc chắn không phải số chính phương?",["2047","1296","2025"],"2047 tận cùng là 7 nên loại ngay. 1296 = 36², 2025 = 45².")
 +nho("Tận cùng là 2, 3, 7, 8 thì chắc chắn không phải số chính phương.")};

L.chiahet={mo:"Có 21 cái kẹo chia cho 3 bạn thì vừa đủ. Thêm 6 cái nữa vẫn vừa đủ. Chia hết cộng chia hết thì vẫn chia hết: cả chuyên đề bắt đầu từ ý đơn giản ấy.",d:[
{t:"Nhìn chữ số biết chia hết",g:["n6_ch"],k:"đề hỏi chia hết cho 2, 3, 5, 9 hoặc tìm chữ số x, y.",
 y:bang([["Chia hết cho","Nhìn vào"],["2","chữ số cuối là 0, 2, 4, 6, 8"],["5","chữ số cuối là 0 hoặc 5"],["9","tổng các chữ số chia hết cho 9"],["3","tổng các chữ số chia hết cho 3"]])+P("Vì sao 9 lại nhìn tổng? 100 bỏ đi 1 là 99, chia hết cho 9. Vậy mỗi trăm chỉ dư 1, mỗi chục cũng dư 1. Số 423 dư 4 + 2 + 3 = 9, mà 9 thì chia hết.")
  +haiRo("Không chia, chỉ cộng các chữ số. Đưa mọi số chia hết cho 9 sang bên dưới!",[["126",126],["452",452],["801",801],["713",713],["234",234],["558",558]],{a:"Các số",b:"Chia hết cho 9",xem:(A,B)=>B.some(x=>x%9)?"Có số mà tổng các chữ số không chia hết cho 9":B.length?`Đã chọn ${B.length} số`:"",dung:(A,B)=>B.length===4&&B.every(x=>x%9===0)},"Cả 4 số đều có tổng các chữ số là 9 hoặc 18. Đổi chỗ các chữ số thì tổng không đổi, nên 126, 261, 612 cũng chia hết cho 9."),
 v:vd("Tìm x, y để số 21xy chia hết cho cả 2, 5 và 9.",["Chia hết cho 2 và 5 thì chữ số cuối là 0. Vậy y = 0.","Chia hết cho 9: 2 + 1 + x + 0 = 3 + x phải chia hết cho 9.","x = 6. Số cần tìm là <b>2160</b>."])+vd("Từ 102 đến 679 có bao nhiêu số chia hết cho cả 2 và 9?",["Chia hết cho cả 2 và 9 thì chia hết cho 18.","Số đầu tiên: 108. Số cuối cùng: 666.","(666 − 108) : 18 + 1 = <b>32</b> số."]),
 u:thu("Số 5a2 chia hết cho 9. Chữ số a là mấy?",["2","0","9"],"5 + a + 2 = 7 + a. Thêm 2 thì được 9."),
 l:"Nhìn chữ số cuối để xét chia hết cho 3. Số 13 tận cùng là 3 mà không chia hết cho 3."},
{t:"Nhân số dư, tìm số khi biết số dư",g:["t6_rem"],k:"cho số dư của N rồi hỏi số dư của 2N, 5N; tìm số nhỏ nhất chia 3 dư 1, chia 4 dư 1; hỏi 2²⁰ chia 7 dư mấy.",
 y:P("Coi mỗi số gồm <b>các túi đầy</b> và <b>mấy viên lẻ</b>. Gấp số đó lên 3 lần thì túi đầy vẫn là túi đầy, chỉ cần gấp các viên lẻ lên 3 lần.")+doan([["N",[[5,"túi đầy"],[1.6,"lẻ","c"]]],["3N",[[5,"đầy"],[5,"đầy"],[5,"đầy"],[1.6,"","c"],[1.6,"","c"],[1.6,"","c"]]]],"Các viên lẻ gom lại đủ một túi thì gói tiếp")
  +oBam("Từ 1 đến 30, tô mọi số chia 5 dư 3 và chia 3 dư 2!",Array(6).fill("....."),{chu:(i,j)=>i*5+j+1,xem:(n,T)=>{let k=0;T.forEach((r,i)=>r.forEach((x,j)=>{const m=i*5+j+1;if(x&&(m%5!==3||m%3!==2))k++}));return k?`Có ${k} số chưa đúng cả hai điều kiện`:n?`Đã tìm được ${n} số`:""},dung:(n,T)=>T.every((r,i)=>r.every((x,j)=>x===((i*5+j+1)%15===8)))},"Chia 5 dư 3 thì nằm cùng một cột: 3, 8, 13, 18, 23, 28. Trong đó chỉ có 8 và 23 chia 3 dư 2. Chúng cách nhau 15 = 3 × 5."),
 v:vd("2²⁰ chia cho 7 dư mấy?",["Tìm số dư của 2, 2², 2³, 2⁴, … khi chia 7: 2, 4, 1, 2, 4, 1, … Cứ 3 lần thì lặp lại.","20 : 3 dư 2, nên lấy số thứ 2 trong vòng.","Dư <b>4</b>."])+vd("Tìm số nhỏ nhất lớn hơn 13 mà chia 3 dư 1, chia 4 cũng dư 1.",["Bớt 1 đi thì số đó chia hết cho cả 3 và 4, tức là chia hết cho 12.","Số cần tìm lớn hơn 13 nên bớt 1 đi vẫn lớn hơn 12. Số chia hết cho 12 tiếp theo là 24.","Số cần tìm là 24 + 1 = <b>25</b>."]),
 u:thu("Số N chia 7 dư 5. Số 4N chia 7 dư mấy?",["6","5","3"],"Phần lẻ là 4 × 5 = 20. Gói 2 túi 7 là 14, còn 6."),
 l:"Để số dư lớn hơn số chia. Còn đủ một túi thì phải gói tiếp."},
{t:"Số dư của tổng, tìm n để chia hết",g:["n6_ch2"],k:"cho số dư của a và b, hỏi số dư của a + b; tìm chữ số * để chia hết; tìm n để n + 20 chia hết cho n + 2.",
 y:P("Cộng hai số thì túi đầy vẫn là túi đầy. <b>Chỉ cần cộng các viên lẻ.</b>")+doan([["a",[[8,"túi đầy"],[2.6,"lẻ 5","c"]]],["b",[[5,"túi đầy"],[1.4,"1","c"]]]],"a chia 8 dư 5, b chia 8 dư 1. Tổng còn lẻ 5 + 1 = 6")+P("Tìm n cũng vậy: tách riêng phần chắc chắn chia hết, rồi chỉ xét phần còn lại.")
  +truot("n + 7 là một túi n + 1 viên và 6 viên nữa. Kéo tìm n lớn nhất để 6 viên ấy cũng đầy túi!",{min:0,max:9,dau:0,ve:v=>{const t=v+1,q=Math.floor(6/t),r=6%t;return nhom([...Array(q).fill(t),...(r?[r]:[])],"🔵")},xem:v=>{const t=v+1,q=Math.floor(6/t),r=6%t;return `n = ${v}, túi ${t} viên: đầy ${q} túi${r?", túi cuối còn thiếu":", vừa khít"}`},dung:v=>v===5},"Túi to nhất mà 6 viên vẫn đầy là túi 6 viên: n + 1 = 6, n = 5. Túi 7 viên trở lên thì 6 viên không bao giờ đầy được."),
 v:vd("a chia 8 dư 5, b chia 8 dư 6. a + b chia 8 dư mấy?",["Cộng phần lẻ: 5 + 6 = 11.","11 viên gói thêm được một túi 8, còn 3.","Dư <b>3</b>."])+vd("Có bao nhiêu số tự nhiên n để n + 20 chia hết cho n + 2?",["Tách n + 20 thành (n + 2) + 18.","Phần (n + 2) chắc chắn chia hết. Vậy 18 cũng phải chia hết cho n + 2.","Ước của 18: 1, 2, 3, 6, 9, 18. Vì n + 2 ít nhất là 2 nên chọn 2, 3, 6, 9, 18.","Có <b>5</b> số: n = 0, 1, 4, 7, 16."]),
 u:thu("a chia 9 dư 7, b chia 9 dư 5. Tổng a + b chia 9 dư mấy?",["3","12","2"],"7 + 5 = 12, gói một túi 9 còn 3."),
 l:"Quên rằng n là số tự nhiên: n + 2 ít nhất là 2 nên không thể bằng 1.",
 m:"Tìm chữ số * để 2*35 chia hết cho 3: cộng các chữ số đã biết 2 + 3 + 5 = 10, rồi xem thêm mấy thì chia hết cho 3. Thêm 2, 5 hoặc 8."},
{t:"Đếm bội trong một khoảng",g:["t6_mult"],k:"từ 1 đến 162 có bao nhiêu số chia hết cho 8; chia hết cho 2 hoặc 7.",
 y:P("Cứ 8 số thì có 1 số chia hết cho 8. Chia ra xem được mấy nhóm đủ là biết.")+P("Đề có chữ “<b>hoặc</b>” thì vẽ hai vòng tròn, trừ phần chung một lần.")+hop("43","7","7","Cho 2: 50","Cho 7: 14"),
 v:vd("Từ 1 đến 101 có bao nhiêu số chia hết cho 2 hoặc cho 7?",["Chia hết cho 2: 101 : 2 được 50 nhóm, có 50 số.","Chia hết cho 7: 101 : 7 được 14 nhóm, có 14 số.","Chia hết cho cả hai, tức là cho 14: có 7 số, đã bị đếm hai lần.","50 + 14 − 7 = <b>57</b> số."]),
 u:thu("Từ 1 đến 50 có bao nhiêu số chia hết cho 3 nhưng không chia hết cho 6?",["8","16","24"],"Có 16 số chia hết cho 3. Bớt 8 số chia hết cho 6, còn 8 số."),
 l:"“Chia hết cho 3 nhưng không chia hết cho 7” thì phải bớt đi các số chia hết cho 21."}],
 nho:"Tách một số thành phần chắc chắn chia hết và phần còn lại, rồi chỉ xét phần còn lại.",
 hs:P("Số dư khác nhau thì khó, nhưng <b>thêm hoặc bớt</b> một chút có khi mọi phép chia đều hết.")
 +vd("Tìm số tự nhiên nhỏ nhất chia 5 dư 3, chia 7 dư 5.",["Hai số dư khác nhau, nhưng 3 còn thiếu 2 là đủ 5, và 5 cũng thiếu 2 là đủ 7.","Vậy thêm 2 thì số đó chia hết cho cả 5 và 7. Số nhỏ nhất như thế là 35.","Số cần tìm: 35 − 2 = <b>33</b>. Thử lại: 33 = 5 · 6 + 3 và 33 = 7 · 4 + 5."])
 +vd("Số 4a7b chia hết cho 5 và 9 nhưng không chia hết cho 2. Tìm số đó.",["Bắt đầu từ chữ số cuối, vì điều kiện chia hết cho 5 và cho 2 chỉ nhìn chỗ đó: b = 5.","Tổng các chữ số: 4 + a + 7 + 5 = 16 + a phải chia hết cho 9.","16 thêm 2 là 18, nên a = 2. Số đó là <b>4275</b>."])
 +thu("Số nhỏ nhất lớn hơn 1 mà chia cho 4, 5, 6 đều dư 1 là số nào?",["61","121","31"],"Bớt 1 thì chia hết cho 4, 5, 6. Số nhỏ nhất như thế là 60.")
 +nho("Nhiều điều kiện thì bắt đầu từ điều kiện chặt nhất, chỗ còn ít cách chọn nhất.")};

L.nguyento={mo:"Số nguyên tố giống như viên gạch: không tách nhỏ được nữa. Số nào cũng xây từ những viên gạch ấy. 60 = 2 · 2 · 3 · 5.",d:[
{t:"Tách số thành các viên gạch",g:["t6_prime","t6_divs"],k:"đề hỏi số nguyên tố, ước nguyên tố, số ước, tổng các ước.",
 y:P("Tách dần thành hai số nhân nhau cho đến khi không tách được nữa.")+hinh(svg(260,170,'<path d="M130 34L80 66M130 34L180 66M80 86L50 116M80 86L108 116M180 86L160 116M180 86L212 116" stroke="#1c2147" stroke-width="2.5"/>'+[[130,24,"60",0],[80,78,"6",0],[180,78,"10",0],[50,130,"2",1],[108,130,"3",1],[160,130,"2",1],[212,130,"5",1]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="18" fill="${a[3]?"#8ce99a":"#e7f0ff"}" stroke="#1c2147" stroke-width="2"/>`+txt(a[0],a[1]+6,a[2],{s:17})).join("")),"Các số màu xanh là số nguyên tố")
  +oBam("Tô mọi số nguyên tố từ 1 đến 30, rồi nhìn xem chúng đứng ở những cột nào!",Array(5).fill("......"),{chu:(i,j)=>i*6+j+1,xem:(n,T)=>{let k=0;T.forEach((r,i)=>r.forEach((x,j)=>{if(x&&![2,3,5,7,11,13,17,19,23,29].includes(i*6+j+1))k++}));return n?`Đã tô ${n} ô${k?`, có ${k} ô không phải số nguyên tố`:""}`:""},dung:(n,T)=>n===10&&T.every((r,i)=>r.every((x,j)=>x===[2,3,5,7,11,13,17,19,23,29].includes(i*6+j+1)))},"Có 10 số. Từ số 5 trở đi, số nguyên tố chỉ đứng ở cột 1 và cột 5, vì bốn cột kia toàn số chia hết cho 2 hoặc cho 3."),
 v:vd("Số 28 có bao nhiêu ước tự nhiên? Tổng các ước đó là bao nhiêu?",["Tìm ước theo cặp nhân nhau ra 28 để không sót.","1 và 28, 2 và 14, 4 và 7. Có <b>6</b> ước.","Tổng: 1 + 28 + 2 + 14 + 4 + 7 = <b>56</b>."])+vd("Số 61 có phải số nguyên tố không?",["Thử chia cho 2, 3, 5, 7: không chia hết cho số nào.","Dừng ở 7, vì số nguyên tố tiếp theo là 11 mà 11 · 11 = 121 đã lớn hơn 61.","61 là <b>số nguyên tố</b>."]),
 u:thu("Số nào là số nguyên tố?",["97","87","119"],"87 = 3 · 29 và 119 = 7 · 17. Số 97 không chia hết cho 2, 3, 5, 7."),
 l:"Tưởng 51, 57, 91 là số nguyên tố. 51 = 3 · 17, 57 = 3 · 19, 91 = 7 · 13.",
 m:"Đếm số ước không cần liệt kê: viết 72 = 2³ · 3². Lấy từng số mũ cộng 1 rồi nhân: (3 + 1) × (2 + 1) = 12 ước."},
{t:"Chia đều nhiều phần nhất: ƯCLN",g:["t6_gcd"],k:"đề có “chia đều”, “nhiều nhất”, “bó giống nhau”, “cạnh lớn nhất”.",
 y:P("Có 12 vở và 18 bút, chia thành các phần quà giống hệt nhau. Cả 12 và 18 đều phải chia hết cho số phần. Muốn <b>nhiều phần nhất</b> thì lấy số lớn nhất.")+bang([["Ước của 12","1","2","3","4","*6","12"],["Ước của 18","1","2","3","*6","9","18"]],{hd:0,cot:1,chu:"Số chung lớn nhất là 6. Mỗi phần 2 vở và 3 bút"})
  +truot("Tấm bìa 18 × 12 cắt thành các ô vuông bằng nhau. Kéo tìm ô vuông to nhất mà không thừa bìa!",{min:1,max:8,dau:1,ve:v=>{let g="";for(let i=0;(i+1)*v<=12;i++)for(let j=0;(j+1)*v<=18;j++)g+=`<rect x="${8+j*v*14}" y="${8+i*v*14}" width="${v*14}" height="${v*14}" fill="#a5c8ff" stroke="#1c2147" stroke-width="1.5"/>`;return hinh(svg(268,184,`<rect x="8" y="8" width="252" height="168" fill="#ff8787" stroke="#1c2147" stroke-width="2"/>`+g))},xem:v=>`Cạnh ${v}: 18 : ${v} ${18%v?"dư "+18%v:"hết"}, 12 : ${v} ${12%v?"dư "+12%v:"hết"}`,dung:v=>v===6},"6 là số lớn nhất mà cả 18 và 12 đều chia hết. Cạnh dài hơn thì luôn có phần đỏ bị thừa. Đó chính là ƯCLN của 18 và 12."),
 v:vd("Có 33 bông đỏ và 77 bông trắng, bó hết thành các bó giống nhau. Được nhiều nhất mấy bó?",["Cả 33 và 77 đều phải chia hết cho số bó.","33 = 3 · 11, 77 = 7 · 11. Phần chung là 11.","Được <b>11</b> bó, mỗi bó 3 bông đỏ và 7 bông trắng."]),
 u:thu("Cô có 48 quyển vở và 36 cái bút, chia hết thành các phần quà như nhau. Được nhiều nhất mấy phần?",["12","6","144"],"Số lớn nhất mà cả 48 và 36 đều chia hết cho nó là 12."),
 l:"Nhầm ƯCLN với BCNN. Số phần quà không thể nhiều hơn số vở, nên phải là số <b>nhỏ</b>."},
{t:"Cùng gặp lại, xếp hàng vừa đủ: BCNN",g:["n6_uc"],k:"đề có “cùng lúc”, “gặp lại”, “xếp hàng 4, hàng 5 đều vừa đủ” hoặc “đều thừa”.",
 y:P("Đèn đỏ nháy 4 giây một lần, đèn xanh nháy 6 giây một lần. Viết các lúc nháy ra rồi tìm lúc <b>trùng nhau đầu tiên</b>.")+tia(0,24,2,[[0,4,"","d"],[4,8,"","d"],[8,12,"","d"],[0,6,"","l"],[6,12,"","l"]],[12,24]),
 v:vd("Số học sinh từ 120 đến 179. Xếp hàng 4, hàng 5, hàng 6 đều thừa 3 bạn. Có bao nhiêu bạn?",["Cho 3 bạn thừa đứng ra ngoài. Số còn lại xếp hàng 4, 5, 6 đều vừa đủ.","Số nhỏ nhất chia hết cho 4, 5, 6 là 60. Các số tiếp theo: 120, 180…","Cho 3 bạn quay lại: 120 + 3 = 123, nằm trong khoảng 120 đến 179.","Có <b>123</b> bạn."])+vd("Tìm BCNN(70, 56).",["Tách: 70 = 2 · 5 · 7 và 56 = 2 · 2 · 2 · 7.","Số cần tìm phải đủ gạch cho cả hai: ba số 2, một số 5, một số 7.","8 · 5 · 7 = <b>280</b>."]),
 u:thu("Hai xe buýt chạy 6 phút và 9 phút một chuyến. Sau mấy phút lại cùng khởi hành?",["18","15","54"],"Số nhỏ nhất chia hết cho cả 6 và 9 là 18."),
 l:"Nhân luôn hai số 6 × 9 = 54. Đó là một lần gặp, nhưng không phải lần đầu tiên."},
{t:"Tìm hai số khi biết ƯCLN",g:["n6_uc2"],k:"đề cho ƯCLN, BCNN, tích hoặc tổng của hai số, hoặc cho hai phép chia có dư.",
 y:P("ƯCLN là 5 nghĩa là cả hai số đều gồm <b>các túi 5 viên</b>. Chỉ cần tìm mỗi số có mấy túi.")+P("Hai số túi không còn chia chung được nữa, ví dụ 1 và 5, 2 và 3."),
 v:vd("Hai số có tổng 30, ƯCLN là 5. Tìm số lớn (biết hai số khác nhau).",["Tổng 30 là 30 : 5 = 6 túi.","Chia 6 túi thành hai phần: 1 và 5, 2 và 4, 3 và 3.","2 và 4 còn chia chung cho 2 được, 3 và 3 chia chung cho 3 được: loại.","Còn 1 và 5. Số lớn là 5 × 5 = <b>25</b>."])+vd("ƯCLN là 8, BCNN là 80, một số là 40. Tìm số kia.",["Có một điều thú vị: hai số nhân nhau đúng bằng ƯCLN nhân BCNN. Thử với 4 và 6: 4 · 6 = 24 và 2 · 12 = 24.","Vậy tích hai số: 8 · 80 = 640.","Số kia: 640 : 40 = <b>16</b>."])+vd("Tìm số lớn nhất sao cho 50 chia cho số đó dư 2 và 63 chia cho số đó dư 3.",["Bớt phần dư đi: 50 − 2 = 48 và 63 − 3 = 60 đều chia hết cho số đó.","Số lớn nhất là ƯCLN(48, 60) = <b>12</b>.","Thử lại: 50 = 12 · 4 + 2 và 63 = 12 · 5 + 3, đúng."]),
 u:thu("Hai số có ƯCLN là 3, BCNN là 30, một số là 6. Số kia là số nào?",["15","10","5"],"3 · 30 = 90, 90 : 6 = 15."),
 l:"Quên loại những cặp còn chia chung được nữa."}],
 nho:"Chia phần quà thì tìm số lớn nhất mà cả hai số đều chia hết cho nó. Hẹn gặp lại thì tìm số nhỏ nhất chia hết cho cả hai số.",
 hs:P("Tách một số ra <b>viên gạch nguyên tố</b> thì đếm ước không cần liệt kê. Đề hỏi ngược cũng làm được.")
 +vd("Tìm số tự nhiên nhỏ nhất có đúng 6 ước.",["Số ước là tích của các (số mũ + 1). Vậy hỏi: 6 là tích của những số nào? 6 = 6 hoặc 6 = 3 × 2.","6 = 6: một loại gạch, số mũ 5. Nhỏ nhất là 2⁵ = 32.","6 = 3 × 2: hai loại gạch, số mũ 2 và 1. Gạch nhỏ dùng nhiều hơn: 2² · 3 = 12. Số cần tìm là <b>12</b>."])
 +vd("Từ 1 đến 200 có bao nhiêu số có đúng 3 ước?",["Ước thường đi theo cặp. Có 3 ước thì phải có một ước ghép với chính nó, nên số đó là số chính phương.","Chỉ được một loại gạch: đó là bình phương của số nguyên tố.","2², 3², 5², 7², 11², 13² đều không quá 200, còn 17² = 289 thì quá. Có <b>6</b> số."])
 +thu("Số 72 = 2³ · 3² có bao nhiêu ước là số lẻ?",["3","6","12"],"Ước lẻ không được dùng gạch 2, chỉ còn 1, 3, 9.")
 +nho("Đếm ước là đếm cách chọn gạch: mỗi loại gạch được lấy từ 0 viên đến hết.")};

L.songuyen={mo:"Có 5 nghìn mà nợ 8 nghìn thì trong ví là −3 nghìn. Cứ nghĩ số dương là tiền có, số âm là tiền nợ, số nguyên sẽ dễ hẳn.",d:[
{t:"Cộng, trừ, nhiệt độ, tổng dài",g:["n6_sn"],k:"tính −4 − (−12), cộng tất cả các số từ −5 đến 7, hoặc 1 − 2 + 3 − 4 + …",
 y:P("<b>Bớt đi một món nợ</b> thì giống như được thêm tiền. Vì vậy −4 − (−12) = −4 + 12.")+tia(-5,9,1,[[-4,8,"+12","l"]],[-4,8])
  +haiRo("Chia sáu thẻ thành hai nhóm có tổng bằng nhau!",[["−6",-6],["4",4],["−3",-3],["9",9],["2",2],["8",8]],{xem:(A,B)=>`Nhóm 1: ${so(cong(A))}. Nhóm 2: ${so(cong(B))}`,dung:(A,B)=>cong(A)===cong(B)},"Mỗi nhóm được 7, vì cả sáu thẻ cộng lại là 14. Em có thấy không: đưa thẻ −6 sang nhóm kia thì nhóm này lại tăng thêm 6!"),
 v:vd("Tính −4 − (−12).",["Trừ đi số nợ 12 là được thêm 12: −4 + 12.","Có 12, nợ 4, trả xong còn <b>8</b>."])+vd("Tính tổng các số nguyên x, biết −5 ≤ x ≤ 7.",["−5 và 5 cộng lại bằng 0. −4 và 4 cũng vậy, cho đến −1 và 1.","Số 0 không làm thay đổi gì.","Chỉ còn 6 + 7 = <b>13</b>."])+vd("Tính 1 − 2 + 3 − 4 + … + 85 − 86.",["Ghép từng đôi: (1 − 2) + (3 − 4) + … Mỗi đôi bằng −1.","86 số là 43 đôi.","Kết quả: <b>−43</b>."]),
 u:thu("Tính −8 − (−3) + 2.",["−3","−9","−13"],"Bớt nợ 3 là thêm 3: −8 + 3 = −5. Thêm 2 nữa còn −3."),
 l:"Nghĩ −9 + 4 = −13. Nợ 9 mà có 4 để trả thì chỉ còn nợ 5: kết quả là −5."},
{t:"So sánh và tìm x",g:["n6_sn2"],k:"hỏi số nhỏ nhất, tìm x, đếm các giá trị của x.",
 y:P("Nhìn nhiệt kế: −19 °C <b>lạnh hơn</b> −8 °C, nên −19 nhỏ hơn. Số âm nào xa số 0 hơn thì nhỏ hơn.")+tia(-20,15,5,[],[-15,-5,10])
  +xepThu("Xếp từ nhỏ nhất đến lớn nhất!",["−12","−7","−(+2)","0","số đối của −5","−(−9)"],"−12 nhỏ nhất vì nằm xa số 0 nhất về bên trái. Còn −(−9) = 9 lại lớn nhất, vì bớt đi món nợ 9 là được thêm 9.",{noi:"&lt;"}),
 v:vd("Tìm x, biết 9 · x − (−24) = −57.",["Viết lại: 9 · x + 24 = −57.","Bớt 24 ở cả hai bên: 9 · x = −81.","x = −81 : 9 = <b>−9</b>."])+vd("Có bao nhiêu số nguyên x để −26 ≤ 5 · x ≤ −14?",["Trong khoảng đó, các số chia hết cho 5 là −25, −20, −15.","x là −5, −4, −3. Có <b>3</b> số."]),
 u:thu("Có bao nhiêu số nguyên x để −7 < x ≤ 2?",["9","8","10"],"x từ −6 đến 2: có 6 số âm, số 0 và hai số dương."),
 l:"Nghĩ −15 > −5 vì 15 > 5."},
{t:"Nhân, chia và dấu",g:["n6_sn3"],k:"có nhiều số âm nhân nhau, hoặc (−1) mũ nào đó.",
 y:P("Mỗi số âm là một lần <b>quay mặt lại</b>. Quay 2 lần thì lại nhìn về phía cũ (dương). Quay 3 lần thì ngược hướng (âm).")+bang([["Số các số âm","Kết quả"],["chẵn: 0, 2, 4…","dương"],["lẻ: 1, 3, 5…","âm"]]),
 v:vd("Tính P = (−1) · (−1)² · (−1)³ · … · (−1)⁸⁶.",["(−1) mũ chẵn bằng 1, không ảnh hưởng. (−1) mũ lẻ bằng −1.","Từ 1 đến 86 có 43 số lẻ, tức là 43 thừa số −1.","43 là số lẻ nên P = <b>−1</b>."])+vd("Tính 39 : (−13).",["Phần số: 39 : 13 = 3.","Có một số âm nên kết quả âm: <b>−3</b>."]),
 u:thu("(−2) · (−3) · (−1) bằng bao nhiêu?",["−6","6","−5"],"Ba số âm (lẻ) nên âm, phần số là 6."),
 l:"Dùng luật dấu của phép nhân cho phép cộng. (−3) + (−4) = −7, nợ cộng nợ vẫn là nợ."},
{t:"Bỏ ngoặc",g:["n6_sn4"],k:"có dấu trừ đứng trước ngoặc.",
 y:P("Mẹ dặn “bớt đi (bút và thước)” là bớt <b>cả hai</b>. Dấu trừ trước ngoặc làm mọi số trong ngoặc đổi dấu.")+hinh("811 − (811 <b>−</b> 68) = 811 − 811 <b>+</b> 68"),
 v:vd("Tính hợp lí: (278 + 97) − (278 + 27)",["Bỏ ngoặc: 278 + 97 − 278 − 27.","278 và −278 hết nhau.","97 − 27 = <b>70</b>."])+vd("Tìm x, biết 3 − (x − 36) = 25.",["Bỏ ngoặc: 3 − x + 36 = 25, tức là 39 − x = 25.","x = 39 − 25 = <b>14</b>."]),
 u:thu("10 − (4 − 1) bằng cách nào sau đây?",["10 − 4 + 1","10 − 4 − 1","10 + 4 − 1"],"Cả 4 và −1 đều đổi dấu."),
 l:"Chỉ đổi dấu số đầu tiên trong ngoặc."},
{t:"Ước của số nguyên",g:["n6_sn5"],k:"hỏi có bao nhiêu ước nguyên, hoặc tìm n để n + 5 chia hết cho n − 6.",
 y:P("Mỗi ước dương có thêm một bạn âm đi cùng: 3 là ước của 18 thì −3 cũng vậy. Số ước nguyên <b>gấp đôi</b> số ước dương."),
 v:vd("Tìm các số nguyên n để n + 1 là ước của 13. Tính tổng các giá trị n.",["Ước của 13: 1, 13, −1, −13.","n + 1 lần lượt bằng các số đó, nên n = 0, 12, −2, −14.","Tổng: 0 + 12 − 2 − 14 = <b>−4</b>."])+vd("Tìm số nguyên n lớn nhất để n + 5 chia hết cho n − 6.",["Tách n + 5 = (n − 6) + 11.","Vậy 11 phải chia hết cho n − 6. n − 6 lớn nhất là 11.","n = 11 + 6 = <b>17</b>."]),
 u:thu("Số 6 có bao nhiêu ước nguyên?",["8","4","6"],"1, 2, 3, 6 và −1, −2, −3, −6."),
 l:"Quên các ước âm."}],
 nho:"Có tiền là dương, nợ tiền là âm. Rối dấu thì kể lại thành chuyện tiền.",
 hs:P("Tích đã biết là số nhỏ thì <b>liệt kê ước</b>, nhớ cả ước âm. Chỉ biết tích âm hay dương thì <b>xét dấu</b>.")
 +vd("Tìm hai số nguyên x, y để (x − 2)(y + 1) = 7 và x + y lớn nhất.",["7 chỉ là tích của 1 và 7, hoặc −1 và −7. Vậy mỗi ngoặc chỉ có vài khả năng.","Muốn tổng lớn thì chọn hai ngoặc dương: x − 2 = 1, y + 1 = 7 cho x = 3, y = 6.","Đổi ngược lại: x = 9, y = 0. Cả hai cách đều có x + y = <b>9</b>."])
 +vd("Có bao nhiêu số nguyên x để (x − 3)(x + 4) < 0?",["Tích âm thì hai ngoặc trái dấu.","x + 4 luôn lớn hơn x − 3, nên x + 4 dương và x − 3 âm.","Vậy x lớn hơn −4 và nhỏ hơn 3: từ −3 đến 2, có <b>6</b> số."])
 +thu("Có bao nhiêu cặp số nguyên (x, y) để x · y = 5?",["4","2","1"],"(1, 5), (5, 1), (−1, −5), (−5, −1).")
 +nho("Tích bằng một số thì tìm ước. Tích lớn hơn hay nhỏ hơn 0 thì xét dấu.")};

L.hinhphang={mo:"Chu vi là hàng rào bao quanh khu vườn. Diện tích là bãi cỏ phủ kín bên trong. Hai thứ khác hẳn nhau, đừng nhầm.",d:[
{t:"Hình vuông, hình chữ nhật",g:["t6_sq"],k:"biết chu vi hỏi diện tích, biết dài hơn rộng bao nhiêu, cạnh gấp mấy lần.",
 y:P("Chu vi gồm 2 chiều dài và 2 chiều rộng. Vậy <b>nửa chu vi là một dài cộng một rộng</b>. Đến đây là bài tổng và hiệu quen thuộc.")+doan([["Dài",[[6,"6"],[3,"3","c"]]],["Rộng",[[6,"6"]]]],{tong:"15"})
  +truot("Hàng rào dài 20 m. Kéo chiều rộng để khu vườn chữ nhật có diện tích lớn nhất!",{min:1,max:9,dau:1,ve:v=>luoi(Array(v).fill("l".repeat(10-v)),{o:22}),xem:v=>`Rộng ${v} m, dài ${10-v} m, diện tích ${v*(10-v)} m²`,dung:v=>v===5},"Lớn nhất là 25 m², khi khu vườn là hình vuông cạnh 5 m. Hàng rào vẫn 20 m, nhưng vườn càng dẹt thì diện tích càng nhỏ."),
 v:vd("Hình chữ nhật có chu vi 30 cm, dài hơn rộng 3 cm. Tính diện tích.",["Dài + rộng = 30 : 2 = 15 cm.","Cất phần hơn: 15 − 3 = 12, chia đôi được rộng 6 cm.","Dài: 6 + 3 = 9 cm.","Diện tích: 9 × 6 = <b>54 cm²</b>."])+vd("Cạnh hình vuông gấp 2 lần thì diện tích gấp mấy lần?",["Vẽ ra: hình vuông to xếp được 2 hàng, mỗi hàng 2 hình vuông nhỏ.","Diện tích gấp <b>4</b> lần."],luoi(["xc","lt"])),
 u:thu("Hình chữ nhật có chu vi 36 cm, dài gấp đôi rộng. Diện tích là bao nhiêu?",["72 cm²","36 cm²","162 cm²"],"Nửa chu vi 18 cm là 3 phần, rộng 6 cm, dài 12 cm. Diện tích 6 × 12 = 72."),
 l:"Cạnh gấp 2 rồi nói diện tích cũng gấp 2."},
{t:"Hình bình hành, hình thoi, hình thang",g:["n6_hp"],k:"đề có đáy, chiều cao, hai đường chéo, hai đáy.",
 y:P("Cắt một góc của hình bình hành ghép sang bên kia thì thành <b>hình chữ nhật</b>. Vì thế diện tích là đáy nhân chiều cao.")+hinh(svg(320,110,'<path d="M10 90L45 20H145L110 90z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M45 20V90H10z" fill="#ffc078" stroke="#1c2147" stroke-width="2"/>'+txt(162,62,"→",{s:24,c:"#e8590c"})+'<path d="M190 20H290V90H190z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M290 20V90H255z" fill="#ffc078" stroke="#1c2147" stroke-width="2"/>'))+P("Hình thang: ghép hai hình thang giống nhau, lật ngược một hình, thì được một hình bình hành dài bằng <b>hai đáy cộng lại</b>. Vậy một hình thang là một nửa.")+hinh(svg(300,100,'<path d="M40 15H110L150 85H10z" fill="#e7f0ff" stroke="#1c2147" stroke-width="3"/><path d="M110 15H250L220 85H150z" fill="#ffe8cc" stroke="#1c2147" stroke-width="3" stroke-dasharray="7 5"/>')),
 v:vd("Hình thang có hai đáy 5 m và 12 m, cao 10 m. Tính diện tích.",["Hai đáy cộng lại: 5 + 12 = 17 m.","Hai hình thang ghép lại: 17 × 10 = 170 m².","Một hình là một nửa: <b>85 m²</b>."])+vd("Hình thoi có hai đường chéo 6 cm và 8 cm. Tính diện tích.",["Đóng khung hình thoi trong hình chữ nhật 6 × 8 = 48 cm².","Hình thoi chiếm đúng một nửa khung: <b>24 cm²</b>."],hinh(svg(170,120,'<rect x="15" y="12" width="140" height="96" fill="#fff" stroke="#adb5bd" stroke-width="3"/><path d="M85 12L155 60L85 108L15 60z" fill="#a5c8ff" stroke="#1c2147" stroke-width="3"/><path d="M85 12V108M15 60H155" stroke="#1c2147" stroke-width="1.5" stroke-dasharray="5 4"/>'))),
 u:thu("Hình bình hành có đáy 7 cm, chiều cao 4 cm. Diện tích là bao nhiêu?",["28 cm²","14 cm²","22 cm²"],"7 × 4 = 28, bằng hình chữ nhật cùng đáy, cùng cao."),
 l:"Lấy cạnh bên thay cho chiều cao. Chiều cao phải đứng thẳng, vuông góc với đáy."},
{t:"Tam giác nằm trong hình chữ nhật",g:["t6_tri"],k:"đề có hình chữ nhật ABCD và một tam giác bên trong.",
 y:P("Tam giác có đáy là cạnh dưới, đỉnh nằm đâu đó trên cạnh trên thì luôn chiếm <b>đúng một nửa</b> hình chữ nhật.")+hinh(svg(240,130,'<rect x="20" y="15" width="200" height="95" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M20 110L85 15L220 110z" fill="#a5c8ff" stroke="#1c2147" stroke-width="3"/><path d="M85 15V110" stroke="#e8590c" stroke-width="2.5" stroke-dasharray="6 5"/>'),"Kẻ nét đứt: mỗi bên đều được chia đôi")
  +truot("Hình chữ nhật 12 cm × 8 cm. Kéo đỉnh M để mảnh trắng bên trái rộng 36 cm². Để ý phần xanh nhé!",{min:0,max:12,dau:4,ve:v=>{const x=30+v*20;return hinh(svg(300,208,`<rect x="30" y="34" width="240" height="160" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M30 194L${x} 34L270 194z" fill="#a5c8ff" stroke="#1c2147" stroke-width="3"/>`+txt(x,24,"M",{c:"#e03131"})))},xem:v=>`Trái ${4*v}, phải ${48-4*v}, phần xanh 48 cm²`,dung:v=>v===9},"M đứng đâu thì phần xanh vẫn là 48 cm², một nửa hình chữ nhật. Mảnh trái rộng thêm bao nhiêu thì mảnh phải hẹp đi bấy nhiêu."),
 v:vd("Hình chữ nhật ABCD có AB = 16 cm, BC = 24 cm. M là trung điểm AB, N là trung điểm BC. Tính diện tích tam giác DMN.",["Tam giác này nằm chéo, khó tính thẳng. Lấy cả hình trừ ba góc thừa.","Cả hình: 16 × 24 = 384.","Góc A: 8 × 24 : 2 = 96. Góc B: 8 × 12 : 2 = 48. Góc C: 12 × 16 : 2 = 96.","384 − 96 − 48 − 96 = <b>144 cm²</b>."],hinh(svg(180,212,'<rect x="40" y="32" width="100" height="150" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M40 182L90 32L140 107z" fill="#a5c8ff" stroke="#1c2147" stroke-width="3"/>'+txt(26,32,"A")+txt(154,32,"B")+txt(154,196,"C")+txt(26,196,"D")+txt(90,23,"M",{c:"#e03131"})+txt(156,113,"N",{c:"#e03131"})))),
 u:thu("Hình chữ nhật ABCD rộng 60 cm². M là trung điểm của AB. Tam giác AMD rộng bao nhiêu?",["15 cm²","30 cm²","20 cm²"],"Tam giác ABD bằng nửa hình: 30 cm². Đáy AM bằng nửa AB nên còn một nửa nữa: 15 cm²."),
 l:"Quên chia đôi khi tính các tam giác ở góc."},
{t:"Gấp giấy và quay hình: đối xứng",g:["n6_dx"],k:"đề hỏi số trục đối xứng, có tâm đối xứng không.",
 y:P("<b>Trục đối xứng</b>: gấp hình theo đường đó thì hai nửa khít nhau. <b>Tâm đối xứng</b>: quay lộn ngược hình (nửa vòng) mà trông vẫn như cũ.")+bang([["Hình","Trục","Có tâm?"],["Tam giác đều","3","không"],["Hình vuông","4","có"],["Chữ nhật","2","có"],["Hình thoi","2","có"],["Bình hành","0","có"],["Thang cân","1","không"],["Lục giác đều","6","có"]])
  +oBam("Tô thêm 4 ô vàng để quay lộn ngược hình (nửa vòng) mà trông vẫn như cũ!",["##..",".#.#","....","...."],{xem:n=>`Đã tô ${n-4} ô vàng`,dung:(n,T)=>n===8&&T.every((r,i)=>r.every((x,j)=>x===T[3-i][3-j]))},"Mỗi ô có một ô bạn ở phía đối diện qua tâm: góc trên bên trái đi với góc dưới bên phải. Hình này có tâm đối xứng mà không có trục đối xứng nào."),
 v:vd("Vì sao hình chữ nhật chỉ có 2 trục, không phải 4?",["Lấy tờ giấy A4 gấp theo đường chéo.","Hai nửa không khít nhau, bị thò góc ra ngoài.","Vậy đường chéo không phải trục. Chỉ còn đường gấp ngang và gấp dọc: <b>2</b> trục."]),
 u:thu("Chữ in hoa nào có tâm đối xứng nhưng không có trục đối xứng?",["N","A","H"],"Quay chữ N nửa vòng vẫn là chữ N, nhưng gấp kiểu gì cũng không khít. Chữ H có cả trục lẫn tâm."),
 l:"Nghĩ có tâm đối xứng thì phải có trục đối xứng.",
 m:"Hình có các cạnh bằng nhau, các góc bằng nhau (đa giác đều) thì <b>số trục bằng số cạnh</b>: tam giác đều 3, hình vuông 4, lục giác đều 6."}],
 nho:"Vẽ hình ra giấy trước. Hình lạ thì cắt, ghép, hoặc lấy hình to trừ phần thừa.",
 hs:P("Câu khó hay giấu số đo. Đừng tìm mọi độ dài, hãy <b>so các hình với nhau</b> hoặc cắt hình lạ thành hình quen.")
 +vd("Tam giác ABC có diện tích 60 cm². Điểm M trên BC sao cho BM = 2/3 BC. Điểm N trên AM sao cho AN = 1/4 AM. Tính diện tích tam giác ABN.",["Không có độ dài nào, nên so diện tích. ABM và ABC chung đỉnh A nên cao bằng nhau.","BM bằng 2/3 BC, nên ABM rộng 60 × 2/3 = 40 cm².","Nhìn từ đỉnh B: AN bằng 1/4 AM, nên ABN rộng 40 × 1/4 = <b>10 cm²</b>."],hinh(svg(260,180,'<path d="M90 30L25 150H235z" fill="#fff" stroke="#1c2147" stroke-width="3"/><path d="M90 30L25 150L108.75 60z" fill="#a5c8ff" stroke="#1c2147" stroke-width="2"/><path d="M90 30L165 150" stroke="#1c2147" stroke-width="2.5"/>'+txt(90,22,"A")+txt(14,166,"B")+txt(246,166,"C")+txt(165,170,"M",{c:"#e03131"})+txt(107,87,"N",{c:"#e03131"}))))
 +vd("Quanh một vườn hình vuông có lối đi rộng 2 m. Lối đi rộng 96 m². Tính cạnh vườn.",["Lối đi là hình lạ, cắt thành 4 hình chữ nhật bằng nhau.","Mỗi hình: 96 : 4 = 24 m², rộng 2 m nên dài 12 m.","Mỗi hình dài bằng cạnh vườn thêm 2 m: cạnh vườn là 12 − 2 = <b>10 m</b>."],hinh(svg(160,160,'<rect x="10" y="10" width="140" height="140" fill="#ffe8cc" stroke="#1c2147" stroke-width="3"/><rect x="30" y="30" width="100" height="100" fill="#b2f2bb" stroke="#1c2147" stroke-width="3"/><path d="M130 10V30M150 130H130M30 150V130M10 30H30" stroke="#1c2147" stroke-width="2.5"/>'+txt(80,86,"vườn",{s:16}))))
 +thu("Cạnh hình vuông gấp lên 3 lần thì diện tích tăng thêm 72 cm². Cạnh lúc đầu dài bao nhiêu?",["3 cm","9 cm","8 cm"],"Diện tích gấp 9 lần, tức là tăng 8 lần. 72 : 8 = 9 cm², cạnh 3 cm.")
 +nho("Cùng chiều cao thì tỉ số diện tích bằng tỉ số hai đáy.")};

L.phanso={mo:"Cắt bánh thành 4 phần bằng nhau, lấy 3 phần, em có 3/4 cái bánh. Mọi bài phân số đều vẽ được bằng thanh bánh như thế.",d:[
{t:"Biết cả tìm phần, biết phần tìm cả",g:["n6_ps"],k:"“2/5 quãng đường là 14 km”, “đọc 1/2 số trang còn lại”.",
 y:P("Mẫu số cho biết cả thanh chia mấy ô. Tử số là số ô được lấy. Luôn tìm <b>1 ô</b> trước.")+thanh([[5,3,"3/5"]],"3 ô là 45 km, vậy 1 ô là 15 km, cả thanh 5 ô là 75 km")
  +oBam("Ngày 1 đọc 1/5 cuốn sách (ô xanh). Tô vàng đúng một nửa phần <b>còn lại</b>!",["#....","#...."],{xem:n=>`Đã tô ${n-2} ô vàng, còn ${10-n} ô trắng`,dung:n=>n===6},"Còn lại 8 ô, một nửa là 4 ô. 4 ô trong 10 ô chỉ là 2/5 cuốn sách, không phải 1/2 cuốn."),
 v:vd("3/5 quãng đường dài 45 km. Cả quãng đường dài bao nhiêu?",["3 ô dài 45 km, vậy 1 ô dài 45 : 3 = 15 km.","Cả quãng đường có 5 ô: 15 × 5 = <b>75 km</b>."])+vd("Ngày 1 đọc 1/5 cuốn sách, ngày 2 đọc 1/2 số trang còn lại, ngày 3 đọc nốt 52 trang. Sách có mấy trang?",["Vẽ thanh 5 ô. Ngày 1 đọc 1 ô, còn 4 ô.","Ngày 2 đọc một nửa của 4 ô là 2 ô. Còn lại 2 ô.","2 ô là 52 trang, 1 ô là 26 trang.","Cả sách 5 ô: 26 × 5 = <b>130</b> trang."],thanh([[5,1,"Ngày 1"],[5,3,"Hết ngày 2"]])),
 u:thu("Dùng hết 2/5 số nước trong bình thì còn 18 lít. Lúc đầu bình có mấy lít?",["30","45","27"],"Còn lại 3 ô là 18 lít, 1 ô là 6 lít, 5 ô là 30 lít."),
 l:"“1/2 số còn lại” mà lấy một nửa cả cuốn sách.",
 m:"Khi đã quen vẽ ô, em tính thẳng: tìm phần thì <b>nhân</b> với phân số, tìm cả thì <b>chia</b> cho phân số. 45 : 3/5 = 45 × 5/3 = 75."},
{t:"Cộng, trừ, nhân phân số",g:["t6_fadd"],k:"các phân số khác mẫu, hoặc nhân một dãy phân số.",
 y:P("Miếng to và miếng nhỏ không đếm chung được. Phải cắt lại cho <b>các miếng bằng nhau</b> rồi mới cộng.")+thanh([[4,3,"3/4"],[12,9,"9/12","c"]],"3/4 bằng 9/12, chỉ là cắt nhỏ hơn"),
 v:vd("Tính 1/6 + 3/4.",["Tìm số chia hết cho cả 6 và 4: 12.","1/6 = 2/12, 3/4 = 9/12.","2/12 + 9/12 = <b>11/12</b>."])+vd("Tính 6/7 × 7/8 × 8/9.",["Số 7 ở trên và số 7 ở dưới hết nhau. Số 8 cũng vậy.","Còn lại 6/9.","Rút gọn: <b>2/3</b>."]),
 u:thu("Tính 5/6 − 1/4.",["7/12","4/2","1/2"],"5/6 = 10/12, 1/4 = 3/12. Còn 7/12."),
 l:"Cộng tử với tử, mẫu với mẫu: 1/2 + 1/4 = 2/6 là sai, vì 2/6 còn nhỏ hơn cả 1/2."},
{t:"So sánh phân số",g:["t6_fcmp"],k:"đề hỏi phân số nào lớn nhất.",
 y:P("Hỏi ngược lại: mỗi phân số <b>còn thiếu bao nhiêu</b> thì đầy một cái bánh? Thiếu ít hơn là lớn hơn.")+thanh([[4,3,"3/4"],[9,8,"8/9","c"]],"3/4 thiếu một miếng to, 8/9 chỉ thiếu một miếng nhỏ")
  +xepThu("Xếp từ bé đến lớn mà không quy đồng!",[ps(3,8),ps(1,2),ps(5,9),ps(3,4),ps(9,10),ps(12,11)],"Em lấy 1/2 và 1 làm mốc: 3/8 chưa tới một nửa, 5/9 hơn một nửa chút xíu, 12/11 đã quá 1. Còn 3/4 và 9/10 thì so phần còn thiếu.",{noi:"&lt;"}),
 v:vd("So sánh 3/4 và 8/9.",["3/4 thiếu 1/4 là đầy. 8/9 thiếu 1/9 là đầy.","1/9 nhỏ hơn 1/4, nên 8/9 thiếu ít hơn.","<b>8/9</b> lớn hơn."])+vd("So sánh 3/8 và 5/9.",["So với một nửa. 3/8 nhỏ hơn 4/8 nên chưa tới một nửa.","5/9 lớn hơn một nửa, vì một nửa của 9 là 4,5.","<b>5/9</b> lớn hơn."]),
 u:thu("Phân số nào lớn nhất?",["15/16","8/9","5/11"],"5/11 chưa tới một nửa. 15/16 chỉ thiếu 1/16, còn 8/9 thiếu tới 1/9."),
 l:"Thấy mẫu lớn là cho phân số lớn. Mẫu càng lớn thì miếng càng nhỏ.",
 m:"Hai phân số khó so thì <b>nhân chéo</b>: 3/7 và 4/9, lấy 3 × 9 = 27 và 4 × 7 = 28. 27 < 28 nên 3/7 < 4/9."},
{t:"Tổng dài triệt tiêu nhau",g:["n6_ps2"],k:"đề có 1/(1·2) + 1/(2·3) + 1/(3·4) + …",
 y:P("Thử số nhỏ: 1/2 − 1/3 = 3/6 − 2/6 = 1/6, mà 6 = 2 · 3. Vậy 1/(2·3) <b>tách được thành</b> 1/2 − 1/3.")+hinh("(1 − <s>1/2</s>) + (<s>1/2</s> − <s>1/3</s>) + (<s>1/3</s> − 1/4)","Các số ở giữa gạch nhau, chỉ còn đầu và cuối"),
 v:vd("Tính 1/(1·2) + 1/(2·3) + … + 1/(23·24).",["Tách từng phân số thành hiệu: 1 − 1/2, 1/2 − 1/3, …","Các phân số ở giữa hết nhau.","Còn lại số đầu và số cuối: 1 − 1/24 = <b>23/24</b>."])+vd("Tính 3/(2·5) + 3/(5·8) + … + 3/(14·17).",["Hai số ở mẫu hơn nhau 3, đúng bằng tử số. Vậy 3/(2·5) = 1/2 − 1/5.","Còn lại số đầu và số cuối: 1/2 − 1/17.","Quy đồng: 17/34 − 2/34 = <b>15/34</b>."]),
 u:thu("Tính 1/(4·5) + 1/(5·6) + … + 1/(9·10).",["3/20","1/40","9/40"],"Chỉ còn 1/4 − 1/10 = 5/20 − 2/20 = 3/20."),
 l:"Tử số không bằng hiệu hai số ở mẫu mà vẫn tách. Phải kiểm tra trước."},
{t:"Làm chung công việc, vòi nước",g:["n6_ps3"],k:"“vòi thứ nhất chảy đầy bể trong 4 giờ…”.",
 y:P("Hỏi: <b>trong 1 giờ</b> mỗi vòi chảy được bao nhiêu phần bể? Cộng lại là biết cả hai vòi trong 1 giờ.")+thanh([[12,3,"Vòi 1"],[12,1,"Vòi 2","c"]],"Bể chia 12 ô. Mỗi giờ vòi 1 được 3 ô, vòi 2 được 1 ô")
  +truot("Vòi 1 chảy một mình 10 giờ đầy bể, vòi 2 thì 15 giờ. Mở cả hai: đoán rồi kéo tới lúc bể vừa đầy!",{min:0,max:12,dau:0,ve:v=>{const a=Math.min(3*v,18)*4,b=Math.min(2*v,12)*4;return hinh(svg(220,150,`<rect x="30" y="${138-b}" width="160" height="${b}" fill="#ffc078"/><rect x="30" y="${138-b-a}" width="160" height="${a}" fill="#a5c8ff"/><path d="M30 14V138H190V14" fill="none" stroke="#1c2147" stroke-width="4"/><path d="M22 18H198" stroke="#e03131" stroke-width="2" stroke-dasharray="6 4"/>`),"Xanh: vòi 1. Cam: vòi 2. Bể chia 30 ô")},xem:v=>v>6?`${v} giờ: tràn ra ngoài rồi!`:`${v} giờ: ${3*v} + ${2*v} = ${5*v} ô`,dung:v=>v===6},"Mỗi giờ vòi 1 được 3 ô, vòi 2 được 2 ô, cả hai 5 ô. 30 : 5 = 6 giờ. Có thêm vòi thì phải nhanh hơn 10 giờ, không thể cộng 10 với 15."),
 v:vd("Vòi 1 đầy bể trong 4 giờ, vòi 2 trong 12 giờ. Mở cả hai thì mấy giờ đầy?",["Chia bể thành 12 ô (12 chia hết cho cả 4 và 12).","Mỗi giờ vòi 1 chảy 12 : 4 = 3 ô, vòi 2 chảy 1 ô.","Mỗi giờ cả hai chảy 4 ô: 12 : 4 = <b>3 giờ</b>."])+vd("Hai đội cùng làm xong trong 4 ngày. Đội 1 làm một mình 12 ngày. Đội 2 làm một mình mấy ngày?",["Chia công việc thành 12 ô. Mỗi ngày hai đội làm 3 ô, riêng đội 1 làm 1 ô.","Vậy đội 2 mỗi ngày làm 3 − 1 = 2 ô.","12 : 2 = <b>6 ngày</b>."]),
 u:thu("Vòi chảy vào làm đầy bể trong 3 giờ, vòi tháo làm cạn bể đầy trong 6 giờ. Bể đang cạn, mở cả hai thì sau mấy giờ đầy?",["6 giờ","2 giờ","9 giờ"],"Chia bể thành 6 ô. Mỗi giờ vào 2 ô, ra 1 ô, chỉ được thêm 1 ô."),
 l:"Cộng số giờ: 4 + 12 = 16 giờ. Hai vòi cùng chảy thì phải nhanh hơn một vòi."}],
 nho:"Vẽ thanh, chia ô, tìm giá trị của 1 ô.",
 hs:P("Phân số khó thì <b>tách phần nguyên</b> ra, hoặc thay các số lộn xộn bằng một số để so cho dễ.")
 +vd("Tìm số nguyên n lớn nhất để (n + 9)/(n − 2) là số nguyên.",["Tử và mẫu đều có n nên khó nhìn. Tách tử theo mẫu: n + 9 = (n − 2) + 11.","Phân số bằng 1 + 11/(n − 2). Vậy n − 2 phải là ước của 11.","Ước lớn nhất là 11 nên n = <b>13</b>. Thử lại: 22/11 = 2."])
 +vd("Cho S = 1/11 + 1/12 + 1/13 + … + 1/20. So sánh S với 1/2.",["Quy đồng 10 phân số thì quá dài. Thay tất cả bằng phân số <b>bé nhất</b> là 1/20.","Có 10 phân số nên S lớn hơn 10 lần 1/20, tức là lớn hơn 10/20.","10/20 = 1/2. Vậy <b>S > 1/2</b>."])
 +thu("Cộng cùng một số vào tử và mẫu của 3/8 thì được phân số bằng 2/3. Số đó là mấy?",["7","5","2"],"Mẫu luôn hơn tử 5 đơn vị, bằng 1 phần. Tử mới là 2 phần, tức là 10. Vậy cộng 10 − 3 = 7.")
 +nho("Cộng cùng một số vào tử và mẫu thì hiệu của mẫu và tử không đổi.")};

L.thapphan={mo:"Số thập phân giống tiền lẻ: 2,5 nghìn là 2 nghìn rưỡi. Phần trăm chỉ là phân số có mẫu 100.",d:[
{t:"Tính với số thập phân",g:["t6_dec"],k:"cộng, trừ, nhân các số có dấu phẩy.",
 y:P("Cộng trừ thì viết <b>thẳng dấu phẩy</b>, thiếu chữ số thì thêm số 0 vào cuối cho bằng nhau. 6,8 cũng là 6,80.")+hinh(window.GI.dat("+",["8,11","6,80"],"14,91"))
  +choi("Tính 1,25 × 72 mà không đặt tính. Bấm sao cho số bên trái thành 10!",{s:()=>({k:0}),ve:s=>to(`${so(1.25*2**s.k)} × ${72/2**s.k}`)+`<div class="r"><button type="button" data-ch="1">Trái × 2, phải : 2</button><button type="button" data-ch="0">Trái : 2, phải × 2</button></div>`,bam:(s,x)=>{s.k=Math.max(-1,s.k+(+x?1:-1))},xem:s=>`Tích vẫn là ${so(1.25*2**s.k)} × ${72/2**s.k}`,dung:s=>s.k===3},"10 × 9 = 90, nên 1,25 × 72 cũng bằng 90. Một số gấp đôi, số kia còn một nửa thì tích không đổi."),
 v:vd("Tính 2021 − 0,009 − 0,009.",["Gom hai lần bớt: 0,009 + 0,009 = 0,018.","Viết 2021 thành 2021,000 cho dễ trừ.","2021,000 − 0,018 = <b>2020,982</b>."])+vd("Tính nhanh 1,9 × 7 + 1,9 × 3.",["1,9 xuất hiện hai lần: gộp lại 1,9 × (7 + 3).","1,9 × 10 = <b>19</b>."]),
 u:thu("Tính nhanh 4,2 × 3,5 + 4,2 × 6,5.",["42","420","14,7"],"4,2 × (3,5 + 6,5) = 4,2 × 10 = 42."),
 l:"Viết thẳng cột từ bên phải như số tự nhiên. Phải thẳng dấu phẩy."},
{t:"Phần trăm và giảm giá",g:["t6_pct","n6_pt"],k:"“giảm 20%”, “chiếm bao nhiêu phần trăm”, “tăng rồi giảm”.",
 y:P("Tưởng tượng cả món hàng chia thành <b>100 ô</b>. Giảm 20% là bỏ đi 20 ô, em trả tiền 80 ô còn lại.")+doan([["Giá cũ",[[10,"100%","v"]]],["Giá mới",[[8,"80%","l"],[2,"20%","-"]]]])
  +truot("Áo giá 200 nghìn, tăng 25% thành 250 nghìn. Đoán xem phải giảm mấy phần trăm để về giá cũ, rồi kéo!",{min:0,max:40,buoc:5,dau:0,ve:v=>doan([["Giá cũ",[[200,"200","v"]]],["Sau tăng",[[250,"250","c"]]],["Sau giảm",v?[[250-2.5*v,so(250-2.5*v),"l"],[2.5*v,"","-"]]:[[250,"250","l"]]]]),xem:v=>`Giảm ${v}% của 250 là ${so(2.5*v)} nghìn`,dung:v=>v===20},"Tăng 25% mà chỉ cần giảm 20%! Cùng là 50 nghìn, nhưng 50 là 1/4 của 200 và chỉ là 1/5 của 250."),
 v:vd("Áo giá 120 nghìn, giảm 10%. Giá mới là bao nhiêu?",["10% của 120 nghìn là 12 nghìn.","120 − 12 = <b>108 nghìn đồng</b>."])+vd("Giá 1200 nghìn, tăng 10% rồi giảm 10%. Giá cuối là bao nhiêu?",["Sau khi tăng: 1200 + 120 = 1320 nghìn.","10% bây giờ tính trên 1320, tức là 132 nghìn.","1320 − 132 = <b>1188 nghìn</b>. Không về giá cũ, vì lần giảm tính trên giá cao hơn."])+vd("Lớp 25 bạn, có 10 bạn giỏi. Chiếm bao nhiêu phần trăm?",["10/25 cái bánh. Đổi cho mẫu thành 100: nhân cả trên và dưới với 4.","40/100 là <b>40%</b>."]),
 u:thu("Giảm giá 20% thì đôi giày còn 160 nghìn đồng. Giá cũ là bao nhiêu?",["200 nghìn","192 nghìn","180 nghìn"],"160 nghìn là 80 ô, 10 ô là 20 nghìn, 100 ô là 200 nghìn."),
 l:"Giảm 20% rồi trả lời giá mới là 20% giá cũ.",
 m:"Nhẩm từ 10%: lấy số đó chia 10. 5% là một nửa của 10%, 20% là hai lần, 15% là 10% cộng 5%. Và <b>a% của b bằng b% của a</b>: 16% của 25 bằng 25% của 16, là 4."},
{t:"Tiền gửi ngân hàng",g:["t6_int"],k:"đề có lãi suất, gửi mấy năm.",
 y:P("Lãi suất 8% một năm nghĩa là cứ 100 đồng gửi thì sau 1 năm được thêm 8 đồng.")+P("<b>Không nhập gốc</b>: năm nào cũng được lãi như nhau. <b>Nhập gốc</b>: năm sau tính lãi trên số tiền đã nhiều hơn."),
 v:vd("Gửi 9 triệu, lãi 10% một năm, lãi nhập vào gốc. Sau 2 năm có bao nhiêu?",["Năm 1 được lãi 0,9 triệu, có 9,9 triệu.","Năm 2 lãi tính trên 9,9 triệu: được 0,99 triệu.","Tất cả: 9,9 + 0,99 = <b>10,89 triệu đồng</b>."],bang([["","Đầu năm","Lãi"],["Năm 1","9","0,9"],["Năm 2","9,9","0,99"]])),
 u:thu("Gửi 5 triệu, lãi 10% một năm, không nhập gốc. Sau 2 năm được bao nhiêu tiền lãi?",["1 triệu","0,5 triệu","6 triệu"],"Mỗi năm 0,5 triệu, 2 năm là 1 triệu."),
 l:"Đề hỏi tiền lãi mà trả lời cả gốc lẫn lãi."}],
 nho:"Gặp phần trăm thì hỏi: phần trăm của số nào?",
 hs:P("Bài phần trăm khó ở chỗ <b>phần trăm của số nào</b>. Hãy tìm đại lượng đứng yên rồi bám vào đó.")
 +vd("Phơi 100 kg nấm tươi chứa 90% nước. Sau khi phơi, nấm chứa 80% nước. Nấm còn nặng bao nhiêu?",["Nước bay đi, tổng cũng đổi. Chỉ có phần <b>không phải nước</b> đứng yên: 10% của 100 kg là 10 kg.","Sau khi phơi, phần này chiếm 100% − 80% = 20%.","20% là 10 kg thì cả nấm nặng 10 × 5 = <b>50 kg</b>. Nước giảm có 10% mà nấm nhẹ đi một nửa!"])
 +vd("Bán một chiếc xe đạp giá 690 nghìn thì lãi 15% so với giá vốn. Giá vốn là bao nhiêu?",["15% là của giá vốn, không phải của 690. Coi giá vốn là 100 ô.","Giá bán là 115 ô, bằng 690 nghìn. Mỗi ô là 690 : 115 = 6 nghìn.","Giá vốn: 100 × 6 = <b>600 nghìn đồng</b>."])
 +thu("Cạnh hình vuông tăng 20% thì diện tích tăng bao nhiêu phần trăm?",["44%","40%","20%"],"Coi cạnh cũ là 10, diện tích 100. Cạnh mới 12, diện tích 144, tăng 44.")
 +nho("Đi ngược từ giá sau về giá đầu thì chia ô, đừng lấy phần trăm của số đã đổi.")};

L.diemgoc={mo:"Mỗi đoạn thẳng nối hai điểm, giống như mỗi cái bắt tay nối hai người. Đếm đoạn thẳng cũng là đếm bắt tay.",d:[
{t:"Đếm đoạn thẳng, đếm góc",g:["n6_dg","n6_dem"],k:"cho nhiều điểm hoặc nhiều tia, hỏi có bao nhiêu đoạn thẳng, góc, đường thẳng.",
 y:P("4 điểm: mỗi điểm nối tới 3 điểm khác, 4 × 3 = 12. Nhưng đoạn AB và đoạn BA <b>là một</b>, nên đã đếm hai lần. Chia đôi còn 6.")+hinh(svg(200,150,[[40,25],[165,35],[30,130],[150,125]].map((p,i,A)=>A.slice(i+1).map(q=>`<path d="M${p[0]} ${p[1]}L${q[0]} ${q[1]}" stroke="#2f6fe4" stroke-width="2.5"/>`).join("")).join("")+[[40,25,"A",-14,2],[165,35,"B",16,4],[30,130,"C",-14,8],[150,125,"D",16,10]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#e03131"/>`+txt(p[0]+p[3],p[1]+p[4],p[2])).join("")))+P("Giao điểm cũng đếm theo cặp: mỗi <b>cặp đường thẳng</b> cắt nhau cho một giao điểm. Hình tam giác có nhiều đoạn kẻ từ đỉnh A xuống cạnh BC cũng vậy: mỗi <b>cặp điểm</b> trên BC cùng với A cho một tam giác.")
  +choi("Nối mọi cặp trong 5 điểm. Bấm lần lượt từng điểm, thử vẽ một nét không nhấc bút!",{s:()=>({a:-1,E:[]}),ve:s=>{const D=[[150,30],[262,108],[220,226],[80,226],[38,108]];return hinh(svg(300,256,s.E.map(e=>`<path d="M${D[e[0]]}L${D[e[1]]}" stroke="#2f6fe4" stroke-width="4" stroke-linecap="round"/>`).join("")+D.map((p,i)=>`<g data-ch="${i}" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="24" fill="${s.a===i?"#ffd43b":"#fff"}" stroke="#1c2147" stroke-width="3"/>${txt(p[0],p[1]+6,"ABCDE"[i])}</g>`).join("")))},bam:(s,x)=>{x=+x;if(s.a===x){s.a=-1;return}if(s.a>=0){const e=[Math.min(s.a,x),Math.max(s.a,x)];if(!s.E.some(f=>f[0]===e[0]&&f[1]===e[1]))s.E.push(e)}s.a=x},xem:s=>`Đã có ${s.E.length} đoạn thẳng`,dung:s=>s.E.length===10},"Được 10 đoạn. Từ mỗi điểm có 4 đoạn, 5 điểm là 5 × 4 = 20, nhưng đoạn nào cũng có hai đầu nên đếm hai lần: 20 : 2 = 10."),
 v:vd("Có một số điểm, không ba điểm nào thẳng hàng, nối được 10 đoạn. Có mấy điểm?",["Trước khi chia đôi thì có 10 × 2 = 20.","Hai số liền nhau nhân với nhau bằng 20 là 5 × 4.","Có <b>5</b> điểm."])+vd("Có 10 điểm, trong đó 5 điểm thẳng hàng. Kẻ được bao nhiêu đường thẳng?",["Nếu không có ba điểm nào thẳng hàng: 10 × 9 : 2 = 45 đường.","5 điểm thẳng hàng đáng lẽ cho 5 × 4 : 2 = 10 đường, nhưng thật ra chỉ là 1 đường.","45 − 10 + 1 = <b>36</b> đường."]),
 u:thu("Một số tia chung gốc tạo thành 15 góc. Có mấy tia?",["6","5","15"],"15 × 2 = 30 = 6 × 5. Vậy có 6 tia."),
 l:"Quên chia đôi. Riêng đếm <b>tia</b> trên đường thẳng: mỗi điểm cho 2 tia, 11 điểm cho 22 tia."},
{t:"Điểm nằm giữa, trung điểm",g:["n6_doan"],k:"đề cho AC, CB, trung điểm M, N, hỏi độ dài.",
 y:P("Luôn vẽ đoạn thẳng ra và ghi số đo lên hình. Trung điểm là điểm <b>chia đôi</b> đoạn thẳng.")+hinh(svg(330,80,'<path d="M20 40H310" stroke="#1c2147" stroke-width="3"/>'+[[20,"A"],[49,"M"],[78,"C"],[194,"N"],[310,"B"]].map(p=>`<path d="M${p[0]} 32v16" stroke="#e03131" stroke-width="4"/>`+txt(p[0],24,p[1])).join("")+txt(49,68,"4 cm",{s:14,c:"#e8590c"})+txt(194,68,"16 cm",{s:14,c:"#e8590c"})))
  +truot("AB = 20 cm, M và N là trung điểm của AC và CB. Kéo C để AM = 3 cm, và để ý độ dài MN!",{min:2,max:18,buoc:2,dau:14,ve:v=>{const X=c=>20+c*14.5;return hinh(svg(330,84,`<path d="M20 50H310" stroke="#1c2147" stroke-width="3"/><path d="M${X(v/2)} 50H${X((v+20)/2)}" stroke="#ffc078" stroke-width="8"/>`+[[0,"A"],[v/2,"M"],[v,"C"],[(v+20)/2,"N"],[20,"B"]].map((p,i)=>`<path d="M${X(p[0])} 41v18" stroke="${i%2?"#e8590c":"#1c2147"}" stroke-width="4"/>`+txt(X(p[0]),i%2?78:32,p[1],{s:15,c:i%2?"#e8590c":"#1c2147"})).join("")))},xem:v=>`AM = ${v/2} cm, MN = ${v/2} + ${10-v/2} = 10 cm`,dung:v=>v===6},"C đứng đâu thì MN vẫn 10 cm. MC là nửa của AC, CN là nửa của CB, cộng lại luôn bằng nửa của AB."),
 v:vd("C nằm giữa A và B, AC = 4 cm, CB = 16 cm. M, N là trung điểm của AC, CB. Tính MN.",["MC là một nửa của 4 cm: 2 cm.","CN là một nửa của 16 cm: 8 cm.","MN = 2 + 8 = <b>10 cm</b>."])+vd("AB = 512 cm. M₁ là trung điểm AB, M₂ là trung điểm AM₁, cứ thế đến M₇. Tính AM₇.",["Mỗi lần lấy trung điểm thì còn một nửa.","512, 256, 128, 64, 32, 16, 8, 4: chia đôi 7 lần.","AM₇ = <b>4 cm</b>."]),
 u:thu("C nằm giữa A và B, AB = 10 cm, AC = 4 cm. M là trung điểm của CB. AM dài bao nhiêu?",["7 cm","5 cm","3 cm"],"CB = 6 cm, CM = 3 cm. AM = 4 + 3 = 7 cm."),
 l:"Không vẽ hình nên cộng nhầm đoạn. Đề không nói C nằm giữa thì phải xét cả trường hợp C nằm ngoài.",
 m:"C nằm giữa A và B thì đoạn nối hai trung điểm <b>luôn bằng nửa AB</b>: (4 + 16) : 2 = 10."},
{t:"Góc và kim đồng hồ",g:["n6_goc"],k:"tia nằm giữa hai tia, hoặc góc giữa hai kim đồng hồ.",
 y:P("Mặt đồng hồ là một vòng 360°, chia 12 khoảng. Mỗi khoảng giữa hai số là <b>30°</b>.")+gio([[4,0,"4 giờ: 4 khoảng"],[3,30,"3 giờ 30"]])+P("Để ý lúc 3 giờ 30: kim giờ không còn chỉ đúng số 3, nó đã đi thêm nửa khoảng.")+P("Góc nhọn nhỏ hơn 90°, góc vuông bằng 90°, góc tù lớn hơn 90° và nhỏ hơn 180°. Hai tia đối nhau tạo thành <b>góc bẹt</b> 180°.")
  +truot("Đồng hồ đang chỉ 4 giờ. Kéo kim phút để góc giữa hai kim còn 10°!",{min:0,max:55,buoc:5,dau:0,ve:v=>gio([[4,v]]),xem:v=>{let g=Math.abs(120-5.5*v);if(g>180)g=360-g;return `4 giờ ${v} phút: góc ${so(g)}°`},dung:v=>v===20},"4 giờ 20 phút, kim phút chỉ đúng số 4 mà hai kim không trùng nhau. Vì trong 20 phút, kim giờ đã nhích qua số 4 thêm 10°, mỗi phút nửa độ."),
 v:vd("Góc giữa hai kim lúc 3 giờ 30 phút?",["Kim phút chỉ số 6. Kim giờ ở giữa số 3 và số 4.","Từ kim giờ đến số 4 là nửa khoảng: 15°. Từ số 4 đến số 6 là 2 khoảng: 60°.","15° + 60° = <b>75°</b>."])+vd("Oz nằm giữa Ox, Oy. Góc xOy = 60°, góc xOz gấp 5 lần góc zOy. Tính góc xOz.",["zOy là 1 phần, xOz là 5 phần, cả góc là 6 phần.","1 phần: 60° : 6 = 10°.","xOz = 5 × 10° = <b>50°</b>."]),
 u:thu("Lúc 9 giờ 30 phút, góc giữa hai kim là bao nhiêu?",["105°","90°","120°"],"Từ số 6 đến số 9 là 3 khoảng, kim giờ đi thêm nửa khoảng: 3 × 30° + 15° = 105°."),
 l:"Quên rằng kim giờ cũng nhích dần theo từng phút."}],
 nho:"Hình nào cũng vẽ ra. Đếm theo cặp thì nhớ chia đôi.",
 hs:P("Câu khó thường không vẽ sẵn hình, và có khi hình vẽ được <b>nhiều cách</b>. Hãy vẽ đủ các cách rồi mới trả lời.")
 +vd("Ba điểm A, B, C thẳng hàng, AB = 14 cm, BC = 6 cm. M, N là trung điểm của AB, BC. MN dài nhất và ngắn nhất là bao nhiêu?",["Đề không nói điểm nào nằm giữa. C có thể ở hai phía của B, nên vẽ hai hình.","BM = 7 cm, BN = 3 cm, hình nào cũng vậy.","A và C ở hai phía của B: MN = 7 + 3 = <b>10 cm</b>. Cùng một phía: MN = 7 − 3 = <b>4 cm</b>."])
 +vd("Trên một đường thẳng có 8 điểm. Thêm 3 điểm nữa thì có thêm bao nhiêu đoạn thẳng?",["Không cần đếm lại từ đầu, chỉ đếm đoạn <b>mới</b>.","Mỗi điểm mới nối với 8 điểm cũ: 3 × 8 = 24 đoạn. Ba điểm mới nối với nhau: 3 đoạn.","Thêm 24 + 3 = <b>27</b> đoạn."])
 +thu("Thêm 1 điểm vào hình thì có thêm 9 đoạn thẳng nối các điểm. Lúc đầu có mấy điểm?",["9","8","10"],"Điểm mới nối với mỗi điểm cũ đúng một đoạn, nên có 9 điểm cũ.")
 +nho("Đề không nói điểm nào nằm giữa thì phải xét cả hai phía.")};

L.xacsuat={mo:"Trong ngăn kéo tối om có tất đỏ và tất xanh. Lấy ít nhất mấy chiếc để chắc chắn có một đôi cùng màu? Chỉ cần 3 chiếc!",d:[
{t:"Lấy bao nhiêu để chắc chắn",g:["n6_dir"],k:"đề có “ít nhất bao nhiêu” và “chắc chắn”.",
 y:P("Đóng vai người <b>xui xẻo nhất</b>. Lấy mãi mà vẫn chưa được, cho đến khi không thể xui hơn nữa. Viên tiếp theo chắc chắn được.")+hang("🔴🔴🔴🔴🔴🟡🟡🟡🟡🟡".match(/./gu),{g:32,s:24,so:0,chu:"Mỗi màu 5 viên vẫn chưa màu nào đủ 6. Viên thứ 11 thì đủ"})
  +choi("Lấy thật nhiều kẹo mà chưa màu nào đủ 3 viên. Em lấy được nhiều nhất mấy viên?",{s:()=>({d:[0,0,0],t:""}),ve:s=>`<div class="ro" style="font-size:26px;text-align:center;line-height:1.9;overflow-wrap:anywhere">${["🔴","🟡","🔵"].map((c,i)=>c.repeat(s.d[i])).join("")||"<small>Kẹo em lấy sẽ hiện ở đây</small>"}</div><div class="r">${["🔴","🟡","🔵"].map((c,i)=>`<button type="button" data-ch="${i}">Lấy ${c}</button>`).join("")}</div>`,bam:(s,x)=>{if(s.d[x]===2)s.t="Thêm viên này là màu ấy đủ 3 rồi, trả lại nhé!";else{s.d[x]++;s.t=""}},xem:s=>s.t||`Đã lấy ${cong(s.d)} viên`,dung:s=>cong(s.d)===6},"Xui nhất là 3 × 2 = 6 viên, mỗi màu đã có 2. Viên thứ 7 màu gì cũng làm một màu đủ 3, nên lấy 7 viên thì chắc chắn."),
 v:vd("Có 2 màu kẹo. Lấy ít nhất mấy viên để chắc chắn có 6 viên cùng màu?",["Xui nhất: mỗi màu lấy 5 viên, chưa màu nào đủ 6. Đã lấy 2 × 5 = 10 viên.","Viên thứ 11 màu gì cũng làm một màu đủ 6.","Cần <b>11</b> viên."])+vd("Lớp có 43 bạn. Chắc chắn có ít nhất mấy bạn sinh cùng một tháng?",["Chia đều 43 bạn vào 12 tháng: mỗi tháng 3 bạn, còn 7 bạn.","7 bạn còn lại phải chen vào, nên có tháng ít nhất 3 + 1 = <b>4</b> bạn."]),
 u:thu("Túi có rất nhiều bi, 4 màu khác nhau. Lấy ít nhất mấy viên để chắc chắn có 3 viên cùng màu?",["9","8","12"],"Xui nhất là mỗi màu 2 viên: 8 viên. Viên thứ 9 thì chắc chắn."),
 l:"Nghĩ theo trường hợp may mắn: “2 chiếc là đủ rồi”."},
{t:"Xác suất: bao nhiêu phần trong tất cả",g:["n6_xs","t6_prob"],k:"đề hỏi xác suất, xác suất thực nghiệm.",
 y:P("Xác suất là một phân số. <b>Bên dưới</b>: tất cả có bao nhiêu. <b>Bên trên</b>: bao nhiêu cái là điều mình muốn.")+hang("🔴🔴🔴🔵🔵🔵🔵🔵".match(/./gu),{g:34,s:26,so:0,chu:"3 bi đỏ trong 8 viên: xác suất lấy được bi đỏ là 3/8"})
  +truot("Túi có 3 bi đỏ, 5 bi xanh. Thêm mấy bi đỏ để xác suất lấy được bi đỏ là 2/3?",{min:0,max:10,dau:0,ve:v=>`<div style="text-align:center;font-size:22px;line-height:1.4;overflow-wrap:anywhere">${"🔴".repeat(3+v)}${"🔵".repeat(5)}</div>`,xem:v=>`Thêm ${v} bi: ${3+v} bi đỏ trong ${8+v} viên`,dung:v=>v===7},"10/15 = 2/3. Số bi xanh không đổi: 5 viên xanh là 1/3 túi, nên cả túi phải có 15 viên. Thêm bi đỏ thì cả tử và mẫu đều tăng."),
 v:vd("Tung đồng xu 50 lần, 22 lần sấp. Xác suất thực nghiệm của mặt sấp?",["Tất cả 50 lần, muốn mặt sấp có 22 lần: 22/50.","Rút gọn cho 2: <b>11/25</b>."])+vd("Rút một thẻ trong 20 thẻ ghi số từ 1 đến 20. Xác suất rút được số chia hết cho 3?",["Bên dưới: tất cả 20 thẻ.","Bên trên: các thẻ 3, 6, 9, 12, 15, 18. Có 6 thẻ.","6/20 = <b>3/10</b>."]),
 u:thu("Rút một thẻ trong 20 thẻ ghi số từ 1 đến 20. Xác suất rút được số nguyên tố là bao nhiêu?",["2/5","1/2","9/20"],"2, 3, 5, 7, 11, 13, 17, 19 là 8 thẻ: 8/20 = 2/5."),
 l:"Lấy số đỏ chia cho số xanh. Bên dưới phải là <b>tất cả</b>. Nhớ rút gọn."},
{t:"Đếm số cách",g:["t6_count"],k:"bắt tay, lập số, đếm hình chữ nhật trong lưới.",
 y:P("Có 3 áo, 2 quần. Mỗi áo đi được với 2 quần, vậy có 3 × 2 = 6 bộ. Chọn qua <b>từng bước</b> thì nhân các bước với nhau.")+hinh(svg(300,130,[0,1,2].map(i=>`<path d="M150 16L${50+i*100} 52" stroke="#1c2147" stroke-width="2"/><text x="${50+i*100}" y="74" text-anchor="middle" font-size="24">${["👕","👚","🎽"][i]}</text>`+[0,1].map(j=>`<path d="M${50+i*100} 82L${28+i*100+j*44} 100" stroke="#1c2147" stroke-width="2"/><text x="${28+i*100+j*44}" y="122" text-anchor="middle" font-size="20">${["👖","🩳"][j]}</text>`).join("")).join(""))),
 v:vd("Từ 0, 4, 1, 9 lập được bao nhiêu số có ba chữ số khác nhau?",["Hàng trăm: không được là 0, còn 3 cách.","Hàng chục: còn 3 chữ số chưa dùng (có cả 0), 3 cách.","Hàng đơn vị: còn 2 cách. 3 × 3 × 2 = <b>18</b> số."])+vd("Lưới có 7 đường dọc, 3 đường ngang. Có bao nhiêu hình chữ nhật?",["Một hình chữ nhật cần 2 đường dọc và 2 đường ngang.","Chọn 2 đường dọc trong 7: 7 × 6 : 2 = 21 cách.","Chọn 2 đường ngang trong 3: 3 × 2 : 2 = 3 cách.","21 × 3 = <b>63</b> hình."]),
 u:thu("Từ 1, 2, 3, 5 lập được bao nhiêu số chẵn có ba chữ số khác nhau?",["6","24","12"],"Chữ số cuối phải là 2. Hàng trăm còn 3 cách, hàng chục còn 2 cách: 3 × 2 = 6."),
 l:"Bắt tay thì chia đôi (An bắt Bình cũng là Bình bắt An), lập số thì không chia (12 khác 21)."},
{t:"Chia nhóm",g:["t6_group"],k:"cần ít nhất mấy xe, chia đội thi đấu, chia hai nhóm tích bằng nhau.",
 y:P("Còn dư dù chỉ 1 bạn vẫn phải thêm 1 xe. Còn bài <b>chia hai nhóm có tích bằng nhau</b> thì tách các số ra thành viên gạch nguyên tố, rồi chia gạch cho đều.")
  +haiRo("Chia sáu số thành hai nhóm có tích bằng nhau!",[["2",2],["3",3],["4",4],["5",5],["6",6],["20",20]],{xem:(A,B)=>`Tích nhóm 1: ${A.reduce((a,b)=>a*b,1)}. Nhóm 2: ${B.length?B.reduce((a,b)=>a*b,1):"chưa có số"}`,dung:(A,B)=>B.length>0&&A.reduce((a,b)=>a*b,1)===B.reduce((a,b)=>a*b,1)},"Mỗi nhóm có tích 120. Gạch 5 chỉ có trong 5 và 20, nên hai số ấy phải ở hai nhóm khác nhau. Bắt đầu từ viên gạch hiếm là nhanh nhất."),
 v:vd("Chia 2, 3, 4, 8, 9, 12 thành hai nhóm có tích bằng nhau. Tích đó là bao nhiêu?",["Tách gạch: 4 = 2 · 2, 8 = 2 · 2 · 2, 9 = 3 · 3, 12 = 2 · 2 · 3.","Tất cả có 8 số 2 (1 + 2 + 3 + 2) và 4 số 3 (1 + 2 + 1).","Mỗi nhóm được một nửa: bốn số 2 và hai số 3, tích là 16 · 9 = <b>144</b>.","Ví dụ: 2 · 8 · 9 = 144 và 3 · 4 · 12 = 144."])+vd("83 bạn, mỗi xe chở 8 bạn. Cần ít nhất mấy xe?",["83 : 8 = 10 dư 3.","3 bạn còn lại vẫn cần 1 xe: <b>11</b> xe."]),
 u:thu("12 bạn chia thành 3 đội, mỗi đội gặp mỗi đội khác một trận. Có mấy trận?",["3","6","12"],"Chỉ có 3 đội: 3 × 2 : 2 = 3 trận."),
 l:"Bị số 12 bạn đánh lừa. Số trận chỉ phụ thuộc số đội."}],
 nho:"Chắc chắn thì nghĩ đến lúc xui nhất. Xác suất thì đếm tất cả trước.",
 hs:P("Bài “chắc chắn” thì tưởng tượng lúc <b>xui nhất</b>. Bài xác suất thì xem phần nào <b>không đổi</b>, phần nào bị đếm hai lần.")
 +vd("Hộp có 10 bi đỏ, 8 bi xanh, 3 bi vàng. Lấy ít nhất mấy viên để chắc chắn có đủ ba màu?",["Bắt đầu từ lúc xui nhất: lấy rất nhiều mà vẫn thiếu một màu.","Thiếu màu ít nhất là xui nhất. Lấy hết 10 đỏ và 8 xanh, 18 viên mà vẫn chưa có vàng.","Viên thứ 19 chắc chắn màu vàng. Cần <b>19</b> viên."])
 +vd("Rút một thẻ trong 30 thẻ ghi số từ 1 đến 30. Xác suất rút được số chia hết cho 2 hoặc 3?",["Chia hết cho 2 có 15 số, chia hết cho 3 có 10 số.","Các số chia hết cho 6 bị đếm hai lần, có 5 số. Bớt đi một lần: 15 + 10 − 5 = 20 số.","20/30 = <b>2/3</b>."])
 +thu("Hộp có 3 bi đỏ và 6 bi xanh. Thêm mấy bi đỏ để xác suất lấy được bi đỏ là 3/5?",["6","9","3"],"6 bi xanh vẫn thế, bây giờ là 2/5 hộp. Cả hộp 15 viên, đỏ 9 viên, thêm 6 viên.")
 +nho("Chỉ thêm bi đỏ thì số bi xanh đứng yên. Tính từ số bi xanh.")};

L.logic={mo:"Bài toán đố kể một câu chuyện. Bí quyết là tìm ra điều gì trong chuyện đó không bao giờ thay đổi.",d:[
{t:"Bài toán tuổi",g:["n6_tuoi","t6_age"],k:"mẹ gấp mấy lần tuổi con, sau bao nhiêu năm nữa…",
 y:P("Ai cũng thêm tuổi như nhau nên <b>phần hơn không bao giờ đổi</b>. Vẽ tuổi con là 1 ô, mẹ gấp 3 thì mẹ 3 ô, phần hơn là 2 ô.")+doan([["Mẹ",[[1,"12"],[1,"12","c"],[1,"12","c"]]],["Con",[[1,"12"]]]],"Lúc mẹ gấp 3 lần con: phần hơn 24 tuổi là 2 ô")
  +truot("Năm nay mẹ 38 tuổi, con 8 tuổi. Kéo tới năm mẹ gấp đúng 3 lần tuổi con!",{min:0,max:14,dau:0,ve:v=>doan([["Mẹ",[[8+v,String(8+v)],[30,"hơn 30","c"]]],["Con",[[8+v,String(8+v)]]]]),xem:v=>`Sau ${v} năm: mẹ ${38+v}, con ${8+v}, mẹ vẫn hơn 30 tuổi`,dung:v=>v===7},"Con 15, mẹ 45. Phần màu cam luôn là 30 tuổi, đúng bằng 2 lần tuổi con lúc đó. Vậy chỉ cần lấy 30 : 2 = 15."),
 v:vd("Mẹ 32 tuổi, con 8 tuổi. Sau mấy năm nữa mẹ gấp 3 lần tuổi con?",["Mẹ hơn con 32 − 8 = 24 tuổi, mãi mãi như vậy.","Lúc mẹ gấp 3 lần con, phần hơn là 2 ô. 1 ô là 24 : 2 = 12.","Lúc đó con 12 tuổi. Còn 12 − 8 = <b>4 năm</b> nữa.","Thử lại: mẹ 36, con 12, đúng gấp 3."])+vd("Tổng tuổi mẹ và con là 51, mẹ hơn con 29. Con mấy tuổi?",["Cất phần hơn của mẹ: 51 − 29 = 22.","Hai phần bằng nhau, con <b>11</b> tuổi."]),
 u:thu("Bố hơn con 30 tuổi. Khi bố gấp 4 lần con thì con mấy tuổi?",["10","30","7"],"Phần hơn là 3 ô, 1 ô là 10."),
 l:"Gấp 3 lần mà lấy phần hơn chia 3. Phần hơn chỉ có 2 ô."},
{t:"Hai xe gặp nhau, đuổi kịp",g:["n6_cd"],k:"đề có vận tốc, ngược chiều, cùng chiều.",
 y:P("Chỉ hỏi một câu: <b>mỗi giờ khoảng cách ngắn đi bao nhiêu?</b>")+P("Đi ngược chiều: cả hai cùng thu ngắn, nên cộng vận tốc. Đuổi nhau: xe trước vẫn chạy, nên chỉ ngắn đi phần nhanh hơn.")+hinh(svg(330,90,'<path d="M20 60H310" stroke="#1c2147" stroke-width="3"/><text x="40" y="50" font-size="28" text-anchor="middle">🏍️</text><text x="290" y="50" font-size="28" text-anchor="middle">🚗</text><path d="M66 42h52l-9 -7m9 7l-9 7M264 42h-72l9 -7m-9 7l9 7" fill="none" stroke="#e8590c" stroke-width="3"/>'+txt(92,28,"30 km",{s:14,c:"#e8590c"})+txt(228,28,"40 km",{s:14,c:"#e8590c"})+txt(165,82,"210 km")),"Mỗi giờ gần nhau thêm 70 km"),
 v:vd("Hai nơi cách nhau 210 km. Hai xe đi ngược chiều, 30 và 40 km/h. Mấy giờ gặp nhau?",["Mỗi giờ khoảng cách ngắn đi 30 + 40 = 70 km.","210 : 70 = <b>3 giờ</b>."])+vd("Xe máy 35 km/h đã đi trước 50 km. Ô tô 45 km/h đuổi theo. Ô tô đi mấy ki-lô-mét thì kịp?",["Mỗi giờ ô tô gần thêm 45 − 35 = 10 km.","50 : 10 = 5 giờ thì kịp.","Ô tô đi 45 × 5 = <b>225 km</b>."]),
 u:thu("Hai bạn cách nhau 54 km, đạp xe về phía nhau, vận tốc 12 km/h và 15 km/h. Lúc gặp nhau, bạn đi chậm đã đi được bao nhiêu?",["24 km","30 km","27 km"],"Mỗi giờ gần nhau 27 km nên 2 giờ thì gặp. Bạn đi chậm đi được 12 × 2 = 24 km."),
 l:"Tìm được số giờ rồi dừng, trong khi đề hỏi quãng đường."},
{t:"Gà và thỏ, xếp hàng, đóng mở tủ",g:["t6_logic"],k:"“vừa gà vừa thỏ, 64 con, 150 chân”; đứng thứ mấy từ hai đầu.",
 y:P("Bảo tất cả thỏ <b>giơ hai chân trước lên</b>. Bây giờ con nào cũng đứng 2 chân. Số chân bị giơ lên chính là của thỏ, mỗi con 2 chân!")
  +choi("10 tủ đang đóng. Bạn thứ k đổi các tủ số chia hết cho k (đóng thành mở, mở thành đóng). Sau 10 bạn, tủ nào mở?",{s:()=>({k:0,m:Array(10).fill(0)}),ve:s=>`<div class="lu" style="grid-template-columns:repeat(5,minmax(0,56px))">${s.m.map((x,i)=>`<span style="border:3px solid ${x?"#fab005":"#adb5bd"};background:${x?"#fff3bf":"#e9ecef"};border-radius:8px;text-align:center;font-weight:800;padding:6px 0;line-height:1.3">${i+1}<br><small>${x?"mở":"đóng"}</small></span>`).join("")}</div>${s.k<10?`<div class="r"><button type="button" data-ch="1">Bạn thứ ${s.k+1} đi qua</button></div>`:""}`,bam:s=>{s.k++;s.m=s.m.map((x,i)=>(i+1)%s.k?x:1-x)},xem:s=>s.k?`Bạn thứ ${s.k} vừa đổi các tủ chia hết cho ${s.k}`:"",dung:s=>s.k===10},"Tủ 1, 4, 9 còn mở: toàn số chính phương! Tủ bị đổi mỗi lần gặp một ước. Ước đi theo cặp nên số lần là chẵn, riêng 9 = 3 × 3 có một ước đứng lẻ."),
 v:vd("Gà và thỏ có 64 con, 150 chân. Có mấy con thỏ?",["Thỏ giơ hai chân lên: dưới đất còn 64 × 2 = 128 chân.","Số chân đang giơ: 150 − 128 = 22.","Mỗi thỏ giơ 2 chân: 22 : 2 = <b>11</b> con thỏ."])+vd("Có 24 tủ đang đóng. Bạn thứ nhất mở tất cả, bạn thứ hai đóng các tủ số chẵn. Còn mấy tủ mở?",["Thử với 6 tủ: tủ 2, 4, 6 bị đóng, tủ 1, 3, 5 còn mở. Cứ 2 tủ thì 1 tủ bị đóng.","24 tủ thì 24 : 2 = 12 tủ bị đóng, còn <b>12</b> tủ mở."]),
 u:thu("Có 12 xe gồm xe hai bánh và xe ba bánh, tất cả 29 bánh. Có mấy xe ba bánh?",["5","7","6"],"Nếu toàn xe hai bánh thì có 24 bánh. Thừa 5 bánh, mỗi xe ba bánh góp 1 bánh thừa."),
 l:"Lấy số chân thừa chia 4. Mỗi con thỏ chỉ giơ 2 chân.",
 m:"Xếp hàng: đứng thứ 11 từ đầu và thứ 7 từ cuối thì chính bạn ấy bị đếm hai lần. Hàng có 11 + 7 − 1 = 17 bạn."},
{t:"Lịch và thứ trong tuần",g:["t6_cal"],k:"104 ngày nữa là thứ mấy, ngày này sang năm là thứ mấy.",
 y:P("Cứ 7 ngày lại về thứ cũ. Vậy chia số ngày cho 7, <b>chỉ đi phần dư</b>.")+P("Một năm thường 365 ngày = 52 tuần và 1 ngày: cùng ngày này sang năm thì thứ <b>tiến lên 1</b>."),
 v:vd("Hôm nay thứ Bảy. 104 ngày nữa là thứ mấy?",["104 : 7 = 14 dư 6.","Đi tiếp 6 ngày từ thứ Bảy cũng như lùi lại 1 ngày.","Là <b>thứ Sáu</b>."])+vd("Ngày 3 tháng 3 là Chủ nhật. Ngày 3 tháng 4 là thứ mấy?",["Tháng 3 có 31 ngày, đi tiếp 31 ngày.","31 : 7 = 4 dư 3.","Từ Chủ nhật đi 3 ngày: <b>thứ Tư</b>."]),
 u:thu("Hôm nay thứ Tư. 100 ngày nữa là thứ mấy?",["thứ Sáu","thứ Năm","thứ Bảy"],"100 : 7 = 14 dư 2. Từ thứ Tư đi tiếp 2 ngày."),
 l:"Khoảng thời gian có ngày 29 tháng 2 thì năm đó 366 ngày, tiến lên 2 thứ."},
{t:"Trò chơi bốc sỏi",g:["t6_game"],k:"hai người lần lượt bốc sỏi, ai bốc viên cuối thì thắng (hoặc thua), hỏi nên bốc mấy viên.",
 y:P("Mỗi lượt bốc 1 đến 3 viên. Hãy nghĩ từ <b>cuối trò chơi</b>: nếu để lại cho bạn 4 viên thì bạn bốc mấy viên em cũng lấy nốt được. Vậy 4 viên là thế thua của bạn. Rồi 8, 12, 16… cũng vậy.")+hinh('<span class="gi-the d">4</span><span class="gi-the d">8</span><span class="gi-the d">12</span><span class="gi-the d">16</span><span class="gi-the d">20</span><span class="gi-the d">24</span>',"Để lại cho bạn các số này là thắng")
  +choi("Em đi trước. Ai bốc viên cuối cùng thì thắng. Thắng máy nhé!",{s:()=>({n:14,t:"Còn 14 viên",w:0}),ve:s=>`<div class="ro" style="font-size:24px;text-align:center;line-height:1.5;overflow-wrap:anywhere">${"⚫".repeat(s.n)||"<small>Hết sỏi</small>"}</div><div class="r">${[1,2,3].filter(k=>k<=s.n).map(k=>`<button type="button" data-ch="${k}">Bốc ${k}</button>`).join("")}</div>`,bam:(s,x)=>{s.n-=+x;if(!s.n){s.w=1;s.t="Em bốc viên cuối!";return}const m=s.n%4||1;s.n-=m;s.t=s.n?`Em bốc ${x}, máy bốc ${m}, còn ${s.n} viên`:`Máy bốc ${m} viên cuối mất rồi. Bấm “Làm lại từ đầu” nhé!`},xem:s=>s.t,dung:s=>s.n===0&&s.w===1},"Em đã để lại cho máy 12, 8, rồi 4 viên. Máy bốc mấy, em bốc bù cho đủ 4, nên máy không thoát ra được."),
 v:vd("26 viên sỏi, mỗi lượt bốc 1 đến 3 viên, ai bốc cuối thì thắng. Người đi trước bốc mấy viên?",["Muốn để lại một số chia hết cho 4.","26 : 4 dư 2. Bốc <b>2</b> viên, để lại 24.","Sau đó bạn bốc mấy, em bốc thêm cho đủ 4."]),
 u:thu("Còn 17 viên, mỗi lượt bốc 1 đến 4 viên, ai bốc cuối thì thắng. Em nên bốc mấy viên?",["2","1","4"],"Bốc được tới 4 viên thì mỗi vòng bù cho đủ 5. Để lại 15 viên."),
 l:"Bốc 1 đến 4 viên thì phải để lại số chia hết cho 5, không phải 4."},
{t:"Bảng điểm bóng đá",g:["t6_league"],k:"các đội đá vòng tròn, cho tổng điểm hoặc số trận hòa.",
 y:P("Đá vòng tròn một lượt: hai đội bất kì gặp nhau đúng một trận. Đếm trận giống đếm bắt tay: 4 đội có 4 × 3 : 2 = 6 trận.")+P("Đừng nhìn từng đội, hãy nhìn <b>mỗi trận góp vào bao nhiêu điểm</b>.")+bang([["Trận","Điểm cả hai đội"],["Có đội thắng","3 + 0 = 3"],["Hòa","1 + 1 = 2"]])+P("Mỗi trận hòa làm tổng điểm <b>hụt đi 1</b>."),
 v:vd("4 đội đá vòng tròn một lượt, tổng điểm là 16. Có mấy trận hòa?",["Số trận: 4 × 3 : 2 = 6.","Không hòa trận nào thì tổng là 6 × 3 = 18 điểm.","Hụt 18 − 16 = 2, vậy có <b>2</b> trận hòa."]),
 u:thu("5 đội đá vòng tròn một lượt, có 3 trận hòa. Tổng điểm của cả năm đội là bao nhiêu?",["27","30","24"],"Có 5 × 4 : 2 = 10 trận. Nếu không hòa thì 30 điểm, hụt 3 còn 27."),
 l:"Tính trận hòa cũng cho 3 điểm, hoặc quên chia đôi khi đếm số trận."}],
 nho:"Tìm điều không đổi: hiệu số tuổi, 7 ngày một tuần, khoảng cách ngắn đi mỗi giờ.",
 hs:P("Chuyện dài thì hỏi hai câu: cái gì <b>không đổi</b>, và có thể <b>đi ngược từ cuối</b> không?")
 +vd("Ca nô xuôi dòng 60 km hết 3 giờ, ngược dòng 60 km ấy hết 5 giờ. Nước chảy mỗi giờ mấy ki-lô-mét?",["Sức máy không đổi. Xuôi thì được nước đẩy thêm, ngược thì bị đẩy lại.","Mỗi giờ xuôi 60 : 3 = 20 km, ngược 60 : 5 = 12 km.","Hơn nhau 8 km là do một lần đẩy thêm và một lần đẩy lại. Nước chảy 8 : 2 = <b>4 km</b> mỗi giờ."])
 +vd("Bà bán một nửa số trứng và thêm 1 quả, rồi lại bán một nửa số còn lại và thêm 1 quả thì còn 5 quả. Lúc đầu có mấy quả?",["Biết lúc cuối nên đi ngược. Trả lại 1 quả: 5 + 1 = 6 là một nửa, vậy trước lần hai có 12 quả.","Lại trả 1 quả: 12 + 1 = 13 là một nửa. Lúc đầu có <b>26</b> quả."])
 +thu("Còn 6 viên sỏi, mỗi lượt bốc 1 đến 3 viên, ai bốc viên cuối thì <b>thua</b>. Em nên bốc mấy viên?",["1","2","3"],"Để lại 1 viên thì bạn thua. Bù cho đủ 4 nên để lại 5 viên cũng vậy.")
 +nho("Trả ngược từng bước thì đảo phép tính: bớt thành thêm, chia đôi thành gấp đôi.")};

L.chinhphuong={mo:"Bốn dạng hay gặp nhất trong đề học sinh giỏi lớp 6. Dạng nào cũng quay về một việc em đã biết: phân tích ra thừa số và tìm ước.",d:[
{t:"Số chính phương",g:["n6_cp"],k:"đề có chữ “số chính phương”, “bình phương của một số”.",
 y:P("Số chính phương là số bằng một số tự nhiên nhân với chính nó: 0, 1, 4, 9, 16, 25… Phân tích ra thừa số nguyên tố thì <b>mọi số mũ đều chẵn</b>, vì mỗi thừa số luôn có đôi.")
  +choi("60 = 2 · 2 · 3 · 5. Bấm để nhân thêm thừa số sao cho thừa số nào cũng có đôi.",{s:()=>({c:{2:2,3:1,5:1}}),
   ve:s=>`<div class="ro" style="text-align:center;font-weight:800;font-size:1.1em;line-height:1.9">${[2,3,5].map(p=>`${Array(s.c[p]).fill(p).join(" · ")}`).join(" &nbsp;|&nbsp; ")}</div><div class="r">${[2,3,5].map(p=>`<button type="button" data-ch="${p}">Nhân thêm ${p}</button>`).join("")}</div>`,
   bam:(s,x)=>{s.c[x]++},xem:s=>{const n=2**s.c[2]*3**s.c[3]*5**s.c[5],L=[2,3,5].filter(p=>s.c[p]%2);return `Đang có ${n}. `+(L.length?`Số ${L.join(", ")} còn lẻ đôi`:n===900?"":"Thừa số nào cũng có đôi, nhưng em đã nhân thừa. Làm lại để tìm số nhỏ nhất nhé!")},dung:s=>s.c[2]===2&&s.c[3]===2&&s.c[5]===2},"60 · 3 · 5 = 900 = 30². Số nhỏ nhất cần nhân là 3 · 5 = 15."),
 v:vd("Phải nhân 72 với số nhỏ nhất nào để được số chính phương?",["72 = 2³ · 3².","Số mũ của 2 đang lẻ, số mũ của 3 đã chẵn.","Nhân thêm một số 2: 144 = 12². Số cần tìm là <b>2</b>."])
  +vd("Có bao nhiêu số chính phương từ 50 đến 200?",["Số đầu tiên: 8² = 64, vì 7² = 49 chưa tới 50.","Số cuối cùng: 14² = 196, vì 15² = 225 đã quá.","Từ 8 đến 14 có 14 − 8 + 1 = <b>7</b> số."]),
 u:thu("Phải chia 180 cho số nhỏ nhất nào để được số chính phương?",["5","3","20"],"180 = 2² · 3² · 5. Chỉ có 5 lẻ đôi. 180 : 5 = 36 = 6²."),
 l:"Thấy số tận cùng là 1, 4, 5, 6, 9 đã kết luận là số chính phương. Số 14 tận cùng là 4 mà không phải.",
 m:"Số chính phương không bao giờ tận cùng là 2, 3, 7, 8. Gặp các số đó thì loại ngay."},
{t:"Tìm số nguyên khi biết tích",g:["n6_tich"],k:"đề cho (x − 2) · (y + 1) = 7 hoặc x · y + 3x + 2y = 5 và nói x, y là số nguyên.",
 y:P("Tích hai số nguyên bằng 7 thì mỗi thừa số là một <b>ước của 7</b>. Ước có cả số âm: 1, 7, −1, −7. Kẻ bảng ra là không sót.")
  +bang([["x − 2","1","7","−1","−7"],["y + 1","7","1","−7","−1"],["x","3","9","1","−5"],["y","6","0","−8","−2"]])
  +haiRo("(x − 3) phải là ước của 5. Bấm để đưa mọi giá trị x hợp lệ xuống dưới.",[["−2",-2],["0",0],["2",2],["3",3],["4",4],["5",5],["8",8]],{a:"Chưa chọn",b:"x − 3 là ước của 5",xem:(A,B)=>B.length?`x − 3 = ${B.map(x=>so(x-3)).join("; ")}`:"",dung:(A,B)=>B.length===4&&[-2,2,4,8].every(x=>B.includes(x))},"x − 3 là 1, −1, 5, −5 nên x là 4, 2, 8, −2. Bốn ước cho bốn giá trị."),
 v:vd("Tìm các số nguyên x, y biết x · y + 3x + 2y = 1.",["Muốn thành tích thì nhóm x lại: x · (y + 3) + 2y = 1.","2y thiếu 6 mới thành 2 · (y + 3). Thêm 6 vào cả hai vế: x · (y + 3) + 2 · (y + 3) = 7.","Vậy (x + 2) · (y + 3) = 7. x + 2 là 1, 7, −1 hoặc −7.","x là −1, 5, −3 hoặc −9. Có <b>4</b> cặp."]),
 u:thu("Có bao nhiêu cặp số nguyên (x; y) mà (x − 1) · (y + 4) = 6?",["8","4","6"],"6 có 4 ước dương và 4 ước âm. Mỗi ước cho một cặp."),
 l:"Chỉ lấy ước dương nên mất một nửa số nghiệm. Đề nói “số nguyên” thì phải tính cả ước âm.",
 m:"Số cần thêm vào hai vế là tích hai hệ số. Có 3x và 2y thì thêm 3 · 2 = 6."},
{t:"Phân số là số nguyên, phân số tối giản",g:["n6_tg"],k:"tìm n để (n + 5)/(n + 2) là số nguyên; phân số tối giản; phân số bằng 3/7 và có tổng tử, mẫu…",
 y:P("Cả tử và mẫu đều có n thì khó xét. Hãy <b>tách tử số</b> thành mẫu số và phần thừa: n + 5 = (n + 2) + 3. Phân số bằng 1 + 3/(n + 2). Bây giờ chỉ còn xét ước của 3.")
  +truot("Kéo n để (n + 5)/(n + 2) là số nguyên. Tìm số n lớn nhất.",{min:-8,max:6,dau:-8,ve:v=>v===-2?to("n = −2: mẫu bằng 0, không được"):to(`n = ${so(v)}: tử ${so(v+5)}, mẫu ${so(v+2)}`),xem:v=>v===-2?"":(v+5)%(v+2)===0?`${so(v+5)} chia hết cho ${so(v+2)}, được số nguyên ${so((v+5)/(v+2)+0)}${v===1?"":". Còn số n nào lớn hơn không?"}`:`${so(v+5)} không chia hết cho ${so(v+2)}`,dung:v=>v===1},"n + 2 phải là ước của 3: 1, 3, −1, −3. Vậy n là −1, 1, −3, −5. Số lớn nhất là 1."),
 v:vd("Có bao nhiêu số nguyên n để (n + 9)/(n + 4) là số nguyên?",["Tách tử: n + 9 = (n + 4) + 5.","Phân số bằng 1 + 5/(n + 4), nên n + 4 là ước của 5.","5 có các ước 1, 5, −1, −5. Có <b>4</b> số n."])
  +vd("Một phân số bằng 3/7, tổng của tử và mẫu là 60. Tìm phân số đó.",["3/7 tối giản nên tử là 3 phần, mẫu là 7 phần như thế.","Tất cả 10 phần là 60, mỗi phần 6.","Phân số là <b>18/42</b>."]),
 u:thu("Tìm số nguyên n nhỏ nhất để 6/(n − 1) là số nguyên.",["−5","−6","2"],"n − 1 là ước nhỏ nhất của 6, tức là −6. n = −6 + 1 = −5."),
 l:"Rút gọn chữ n ở tử với chữ n ở mẫu. Chỉ được rút gọn thừa số, không được rút gọn số hạng."},
{t:"Tìm dòng sai trong bài làm",g:["n6_tb"],k:"đề cho bài làm của một bạn, hỏi dòng nào sai đầu tiên.",
 y:P("Em làm người chấm bài. Đừng nhìn đáp số trước. Che các dòng dưới lại, <b>tự làm dòng 1 từ đề bài</b>, rồi so. Đúng thì mới mở dòng 2 và làm tiếp từ dòng 1.")
  +choi("Bấm vào dòng sai đầu tiên. Đề: tính 50 − (20 − 8) + 3.",{s:()=>({x:-1}),ve:s=>["= 50 − 20 − 8 + 3","= 30 − 8 + 3","= 25"].map((d,i)=>`<div class="r"><button type="button" class="${s.x===i?"on":""}" data-ch="${i}">Dòng ${i+1}: ${d}</button></div>`).join(""),bam:(s,x)=>{s.x=+x},xem:s=>s.x>0?"Từ dòng trên xuống dòng này thì đúng. Hãy so dòng 1 với đề bài.":"",dung:s=>s.x===0},"Trước ngoặc là dấu trừ, bỏ ngoặc phải đổi dấu: 50 − 20 + 8 + 3 = 41. Các dòng sau tính đúng nhưng bắt đầu từ chỗ sai."),
 v:vd("Lan làm: (x − 2)² = 25. Dòng 1: x − 2 = 5. Dòng 2: x = 7. Dòng nào sai?",["Số nào bình phương lên bằng 25? Có 5 và cả −5.","<b>Dòng 1</b> sai vì thiếu x − 2 = −5.","Làm đúng thì x = 7 hoặc x = −3."])
  +vd("Tính tổng 5 + 8 + 11 + … + 50. Nam viết: số số hạng là (50 − 5) : 3 = 15. Sai ở đâu?",["(50 − 5) : 3 = 15 là số bước nhảy.","Số số hạng nhiều hơn số bước nhảy 1, là <b>16</b>."]),
 u:thu("Hà tính 2³ · 2⁴. Dòng 1: = 2¹². Dòng 2: = 4096. Dòng nào sai đầu tiên?",["Dòng 1","Dòng 2","Không dòng nào sai"],"Nhân hai lũy thừa cùng cơ số thì cộng số mũ: 2⁷ = 128."),
 l:"Thấy đáp số sai thì chọn dòng cuối. Dòng cuối có thể tính đúng từ một dòng đã sai ở trên.",
 m:"Bốn chỗ hay sai nhất: bỏ ngoặc quên đổi dấu, quên trường hợp số âm, quên cộng 1 khi đếm, và phần trăm lần hai tính trên giá cũ."}],
 nho:"Số chính phương: số mũ chẵn. Tích hai số nguyên: xét ước, cả ước âm. Phân số: tách tử. Chấm bài: tự làm từng dòng.",
 hs:P("Đề học sinh giỏi giấu dạng quen dưới một lớp áo khác. Việc của em là <b>đưa nó về tích</b>, vì có tích thì có ước để liệt kê.")
 +vd("Tìm số tự nhiên n để n² + 7 là số chính phương.",["Gọi n² + 7 = m². Vậy m² − n² = 7.","Vẽ hình vuông cạnh m, cắt bỏ hình vuông cạnh n, phần còn lại ghép được hình chữ nhật cạnh m − n và m + n. Vậy (m − n) · (m + n) = 7.","7 chỉ bằng 1 · 7, nên m − n = 1, m + n = 7. Suy ra m = 4, n = <b>3</b>. Thử lại: 9 + 7 = 16."])
 +vd("Số 72 có bao nhiêu ước là số chính phương?",["72 = 2³ · 3². Ước chính phương thì số mũ phải chẵn.","Số mũ của 2 chọn 0 hoặc 2: 2 cách. Số mũ của 3 chọn 0 hoặc 2: 2 cách.","2 · 2 = <b>4</b> ước: 1, 4, 9, 36."])
 +thu("Tổng 1 + 2 + 3 + … + 9 + 100 có phải số chính phương không?",["Không","Có","Không biết được"],"1 + 2 + … + 9 = 45, tổng là 145. Mà 12² = 144 và 13² = 169 nên 145 nằm giữa, không phải.")
 +nho("Muốn chứng tỏ một số không phải số chính phương: xem chữ số tận cùng, hoặc kẹp nó giữa hai số chính phương liền nhau.")};

const TIP={/* 31/12/2026: "dạng|mức" = gợi ý riêng cho mức đó */
"n6_dg|2":"Vẽ hình ra. Trung điểm chia đoạn thẳng thành hai phần bằng nhau. MN gồm những phần nào?",
"n6_dg|3":"Vẽ hình và ghi số đo. Điểm có thể nằm ở mấy phía? Đoạn nào bị tính hai lần?",
"t6_digits|3":"Đếm trực tiếp có dài quá không? Thử đếm phần không thỏa mãn, hoặc cố định chữ số hàng trăm rồi đếm tiếp.",
"t6_seq|3":"Viết hiệu của hai số liền nhau, hoặc so dãy với 1, 4, 9, 16, 25. Dãy viết liền thì chia nhóm theo số chữ số.",
"t6_prime|3":"Phân tích ra thừa số nguyên tố. Mỗi thừa số trong một ước có thể xuất hiện mấy lần, kể cả 0 lần?",
"n6_dir|3":"Chia thật đều vào các nhóm, hoặc nghĩ đến lúc xui nhất mà vẫn chưa được. Thêm 1 nữa thì sao?",
"t6_logic|3":"Thử với số nhỏ trước, hoặc đi ngược từ lúc cuối về lúc đầu.",
"n6_tap|3":"Viết vài phần tử đầu và phần tử cuối ra. Để ý số 0 và dấu < ở hai đầu.",
"n6_lt|3":"So sánh thì đưa về cùng số mũ. Tính tổng thì nhân cả tổng với 2 rồi trừ đi tổng cũ.",
"t6_order|3":"Bắt đầu từ kết quả rồi đi ngược, hoặc tìm mối liên hệ giữa hai biểu thức trước khi tính.",
"n6_lt2|3":"Đưa về cùng số mũ, hoặc đặt lũy thừa bé hơn làm thừa số chung. Tổng các số lẻ thì đếm số số hạng trước.",
"n6_tn|3":"Chưa có thừa số chung thì tự làm ra: có số nào gấp 2, gấp 3 số kia không?",
"t6_quick|3":"Đừng tính từng số. Ghép thành từng cặp rồi xem mỗi cặp hơn kém nhau bao nhiêu.",
"n6_day|3":"Chia các trang thành ba nhóm: số trang có 1, 2, 3 chữ số. Mỗi nhóm dùng bao nhiêu chữ số?",
"t6_sum|3":"Viết công thức tính tổng trước, rồi dùng nó để đi ngược hoặc tìm số đầu, số cuối.",
"t6_grow|3":"Vẽ hình 2 và hình 3 ra. Có cách nào đếm que theo hàng, theo nhóm mà không đếm từng que?",
"t6_last|2":"Lũy thừa: chỉ nhìn chữ số cuối, xem số mũ chẵn hay lẻ. Giai thừa: từ 5! trở đi tận cùng là gì?",
"t6_last|3":"Lập bảng chữ số tận cùng của vài số đầu, xem sau bao nhiêu số thì lặp lại.",
"n6_tc3|3":"Tìm chữ số tận cùng của từng lũy thừa trước, cộng lại rồi xem còn thiếu bao nhiêu.",
"n6_ch|3":"Chia hết cho cả hai số thì chia hết cho số nào? Tìm số đầu và số cuối trong khoảng.",
"t6_rem|3":"Viết số dư của lũy thừa bậc 1, 2, 3, … cho tới khi lặp lại.",
"t6_mult|3":"Đếm hết các số chia hết cho số thứ nhất, rồi bỏ đi những số chia hết cho cả hai.",
"t6_prime|1":"Thử chia lần lượt cho 2, 3, 5, 7. Không chia hết cho số nào thì là số nguyên tố.",
"t6_gcd|3":"Tích của hai số bằng ƯCLN nhân BCNN.",
"t6_divs|3":"Phân tích ra thừa số nguyên tố trước. Các ước đi theo cặp, số nào có một ước tự ghép với chính nó?",
"n6_sn|3":"Ghép từng đôi số đứng cạnh nhau. Mỗi đôi bằng bao nhiêu, có mấy đôi, có thừa số nào không?",
"n6_sn2|3":"Nghĩ về dấu trước, tính sau: hai số đối nhau cộng lại bằng mấy, tích âm hay dương khi nào?",
"n6_sn4|3":"Có dãy dài thì nhóm 4 số một. Có x trong ngoặc thì bỏ ngoặc trước, nhớ đổi dấu.",
"n6_sn5|3":"Tách tử thành phần chia hết và phần còn lại, rồi liệt kê ước, nhớ cả ước âm.",
"n6_hp|3":"Vẽ hình. Tính diện tích theo hai cách khác nhau, hoặc cắt hình thành các phần bằng nhau.",
"t6_sq|3":"Vẽ hình lúc trước và lúc sau. Phần tăng thêm gồm những mảnh nào, hoặc 1 phần ứng với bao nhiêu?",
"t6_tri|2":"Kẻ từ E một đường song song với BC. Tam giác ABE chiếm mấy phần của mỗi hình chữ nhật nhỏ?",
"t6_tri|3":"Hai tam giác chung chiều cao thì so đáy. Không tính ngay được thì lấy cả hình trừ phần thừa.",
"n6_ps|3":"Đọc sách: tính phần còn lại sau mỗi ngày. Cộng cùng một số vào tử và mẫu: cái gì không đổi? Có n ở mẫu: tách tử theo mẫu.",
"t6_fadd|2":"Đổi chỗ, nhóm các phân số cùng mẫu hoặc đặt thừa số chung. Tổng dài thì xem còn thiếu bao nhiêu nữa bằng 1.",
"t6_fadd|3":"Viết ra vài phân số đầu và cuối, rồi gạch số giống nhau ở trên và dưới.",
"t6_fcmp|3":"Phân số nào cũng gần 1 thì so phần còn thiếu hoặc phần hơn 1. Tổng dài thì thay mọi phân số bằng phân số bé nhất hoặc lớn nhất.",
"n6_pt|3":"Tìm cái không đổi (giá mua, lượng muối, phần không phải nước) và xem phần trăm tính trên số nào.",
"t6_dec|3":"Dời dấu phẩy một hàng là gấp hay giảm 10 lần. Vẽ 1 phần và 10 phần ra.",
"t6_pct|3":"Đặt số lúc đầu là 100 rồi tính từng bước. Lần sau tính trên số mới.",
"n6_doan|3":"Vẽ hình, coi đoạn ngắn nhất là 1 phần. Mỗi lần lấy trung điểm thì độ dài còn một nửa.",
"n6_xs|3":"Quy mọi thứ về số lần. Số lần nào không đổi khi tung thêm hoặc gộp lại?",
"t6_prob|3":"Coi cả túi là các phần bằng nhau, xem loại bi nào giữ nguyên. Có chữ “hoặc” thì đừng đếm trùng.",
"t6_count|3":"Chọn từng bước rồi nhân số cách. Nếu đổi thứ tự mà vẫn như cũ thì xem mỗi kết quả bị đếm mấy lần.",
"t6_group|2":"Tìm số đội hoặc số người trước. Xe thì nhớ trừ chỗ của người lái, còn dư vẫn cần thêm xe.",
"t6_group|3":"Tích bằng nhau: tách ra thừa số nguyên tố rồi chia đôi. Xe vừa đủ chỗ: thử lần lượt số xe loại lớn.",
"n6_cd|3":"Đuổi nhau: mỗi giờ gần lại bao nhiêu? Trên sông: xuôi thì cộng, ngược thì trừ vận tốc dòng nước.",
"n6_tuoi|3":"Hiệu số tuổi không bao giờ đổi. So tuổi con ở hai thời điểm với hiệu đó.",
"t6_age|3":"Hiệu số tuổi không đổi. Tuổi trung bình thì tính tổng trước. Vẽ tuổi thành các phần bằng nhau.",
"t6_game|3":"Thử với vài viên sỏi trước: lúc còn bao nhiêu viên thì người sắp bốc chắc chắn thua?",
"t6_league|1":"Thắng 3 điểm, hòa 1 điểm. Đếm số trận thì nhớ mỗi trận có hai đội.",
"t6_league|3":"Giả sử tất cả đều hòa (hoặc không trận nào hòa) rồi xem thiếu, thừa bao nhiêu điểm.",
n6_tap:"Đếm số bước nhảy trước rồi cộng 1. Để ý dấu < hay ≤ ở hai đầu.",n6_so:"Viết thêm chữ số c vào bên phải số A thì được 10 × A + c. Số La Mã: I = 1, V = 5, X = 10.",t6_digits:"Chia nhóm: số có 1, 2, 3 chữ số. Đếm chữ số 1 thì đếm riêng từng hàng.",n6_tap2:"Vẽ hai vòng tròn, điền phần chung ở giữa trước.",
n6_lt:"Viết lũy thừa ra thành phép nhân rồi đếm có bao nhiêu thừa số.",n6_bt:"Ngoặc trước, rồi lũy thừa, rồi nhân chia, cuối cùng cộng trừ.",t6_order:"Ngoặc, lũy thừa, nhân chia, cộng trừ. Cùng hạng thì từ trái sang phải.",n6_lt2:"Bóc từng lớp để x² đứng một mình. So sánh thì đưa về cùng cơ số.",
n6_tn:"Tìm số xuất hiện ở cả hai phép nhân rồi gộp lại.",t6_quick:"Tìm thừa số giống nhau, hoặc ghép từng đôi.",t6_eq:"Coi dấu bằng là cái cân: bớt bên này thì bớt bên kia. Có phân số thì quy đồng.",
n6_day:"Đếm xem dãy có bao nhiêu số trước, rồi ghép số đầu với số cuối.",t6_sum:"Đếm số các số, ghép số đầu với số cuối, nhớ chia đôi.",t6_seq:"Từ số thứ nhất đến số thứ n phải nhảy mấy lần?",t6_letters:"Chia vị trí cho số chữ của một vòng, nhìn số dư.",t6_grow:"Mỗi hình thêm mấy que? Từ hình 1 thêm mấy lần?",
n6_tc:"Chỉ nhìn chữ số cuối. Nhân thử vài lần để tìm vòng lặp.",t6_last:"Viết vòng lặp ra rồi chia số mũ cho độ dài vòng.",n6_tc2:"Mỗi chữ số 0 ở cuối cần một cặp 2 và 5, đếm xem ghép được mấy cặp. Tích các số liên tiếp thì chỉ cần đếm số 5 (25 có hai số 5). Tận cùng của 7ⁿ: tìm vòng lặp.",n6_tc3:"Chia cho 2, 5, 10 thì chỉ cần xét chữ số cuối.",
n6_ch:"Cho 2 và 5: nhìn chữ số cuối. Cho 3 và 9: cộng các chữ số.",t6_rem:"Chỉ làm phép tính với các số dư, còn đủ một nhóm thì gói tiếp.",t6_mult:"Cứ k số thì có một số chia hết cho k. Có chữ “hoặc” thì trừ phần chung.",n6_ch2:"Tách thành phần chắc chắn chia hết và phần còn lại.",
n6_uc:"Chia đều nhiều nhất thì tìm ước chung. Gặp lại, xếp hàng thì tìm bội chung. Thừa mấy bạn thì cho đứng ra ngoài.",t6_prime:"Tách số thành tích các số nguyên tố. Số 1 không phải số nguyên tố.",t6_gcd:"Chia đều nhiều nhất thì tìm ước chung lớn nhất, cùng xảy ra thì tìm bội chung nhỏ nhất.",t6_divs:"Tìm ước theo từng cặp nhân với nhau.",n6_uc2:"Hai số nhân nhau bằng ƯCLN nhân BCNN. Biết tổng thì chia tổng cho ƯCLN. Chia có dư thì bớt phần dư trước.",
n6_sn:"Dương là có tiền, âm là nợ. Bớt nợ là được thêm.",n6_sn2:"Số âm nào xa 0 hơn thì nhỏ hơn. Tìm x: coi như cái cân.",n6_sn3:"Đếm số các số âm: chẵn thì dương, lẻ thì âm.",n6_sn4:"Trước ngoặc có dấu trừ thì mọi số trong ngoặc đổi dấu.",n6_sn5:"Mỗi ước dương có thêm một ước âm đi cùng.",
n6_hp:"Vẽ hình ra, xem nó bằng hình chữ nhật nào hoặc bằng nửa hình nào.",n6_dx:"Tưởng tượng gấp hình lại, hoặc quay lộn ngược hình.",t6_sq:"Nửa chu vi là một chiều dài cộng một chiều rộng.",t6_tri:"Lấy cả hình chữ nhật trừ đi các phần thừa.",
n6_ps:"Vẽ thanh chia ô, tìm giá trị của 1 ô trước.",t6_fadd:"Cắt lại cho các miếng bằng nhau rồi mới cộng. Nhân thì gạch số giống nhau trên và dưới.",t6_fcmp:"So với một nửa để chia nhóm trước, rồi xem phân số nào còn thiếu ít hơn để bằng 1. Chưa chắc thì đổi ra số thập phân.",n6_ps2:"Tách mỗi phân số thành hiệu của hai phân số.",n6_ps3:"Tìm xem trong 1 giờ làm được mấy phần công việc.",
n6_pt:"Tưởng tượng cả món chia thành 100 ô. Phần trăm của số nào?",t6_dec:"Viết thẳng dấu phẩy, thiếu thì thêm số 0 vào cuối.",t6_pct:"Tính 10% trước cho dễ. Đọc kĩ phần trăm tính trên số nào.",t6_int:"Tính lãi từng năm một. Nhập gốc thì năm sau tính trên số tiền mới.",
n6_dg:"Hỏi trung điểm: đoạn thẳng được chia thành hai phần bằng nhau. Đếm đoạn thẳng: mỗi đoạn là một cặp điểm, nhớ đừng đếm hai lần.",n6_goc:"Mỗi khoảng giữa hai số trên đồng hồ là 30°. Kim giờ cũng nhích dần.",n6_doan:"Vẽ đoạn thẳng ra và ghi số đo lên hình.",n6_dem:"Đếm theo cặp rồi chia đôi, vì mỗi cặp bị đếm hai lần.",
n6_dir:"Nghĩ đến lúc xui nhất mà vẫn chưa được, rồi thêm 1.",n6_xs:"Số lần xảy ra trên tổng số lần thử, nhớ rút gọn.",t6_prob:"Bên dưới là tất cả trường hợp, bên trên là trường hợp mình muốn.",t6_count:"Chọn từng bước rồi nhân. Bắt tay thì chia đôi.",t6_group:"Còn dư vẫn cần thêm một xe. Tích bằng nhau thì tách thành số nguyên tố.",
n6_cd:"Mỗi giờ khoảng cách ngắn đi bao nhiêu?",n6_tuoi:"Phần hơn không bao giờ đổi. Vẽ ô ra.",t6_age:"Phần hơn không đổi. Nhớ mỗi người đều thêm tuổi.",t6_logic:"Gà thỏ: cho thỏ giơ hai chân trước lên. Xếp hàng: bạn ấy bị đếm hai lần.",t6_cal:"Chia số ngày cho 7, chỉ đi tiếp phần dư.",t6_game:"Nghĩ ngược từ cuối: để lại bao nhiêu viên thì bạn chắc chắn thua?",t6_league:"Đếm số trận trước. Mỗi trận hòa làm tổng điểm hụt 1.",
n6_cp:"Bình phương của số nào gần nhất? Thử số liền trước và liền sau.","n6_cp|2":"Phân tích ra thừa số nguyên tố, xem số mũ nào đang lẻ.","n6_cp|3":"Đưa về tích hoặc xét số mũ: số chính phương thì mọi số mũ đều chẵn.",n6_tich:"Mỗi thừa số là một ước. Nhớ cả ước âm.","n6_tich|3":"Thêm cùng một số vào hai vế để nhóm được thành tích hai ngoặc.",n6_tg:"Mẫu số phải là ước của tử số.","n6_tg|3":"Tách tử số thành mẫu số và phần thừa, hoặc viết ra vài giá trị n đầu tiên.",n6_tb:"Che các dòng dưới, tự làm lại từng dòng từ dòng ngay trên nó."};
window.GIANG_TNC={L,TIP};
})();
