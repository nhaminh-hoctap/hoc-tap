/* 📖 Bài giảng Tiếng Việt lớp 2 (22/12/2026, anh yêu cầu viết lại cho dễ hiểu). Cần giang.js nạp trước.
   window.LOP2_TV: spell = mỗi cặp âm, vần (cách nhận ra + bảng từ có hình + con thử), skill = Luyện từ và câu, read = cách đọc hiểu, hoa = chữ hoa.
   lectureFor trong lop2.html ghép các mẩu này theo từng tuần. */
(function(){
const {bang,chuoi,tho,vd,thu,nho}=window.GI,P=s=>`<p>${s}</p>`;
const S={};
/* bỏ dấu thanh từng chữ để tìm vần trong từ rồi tô đậm */
const bo=c=>c.normalize("NFD").replace(/[\u0300\u0301\u0303\u0309\u0323]/g,"").normalize("NFC");
const to=(w,k)=>{const m=w.match(/^(\S+ )?(.*)$/),em=/^[^\p{L}]/u.test(w)?m[1]:"",t=em?m[2]:w,a=[...t],b=a.map(bo).join(""),i=k==="?"||k==="~"?a.findIndex(c=>c.normalize("NFD").includes(k==="?"?"\u0309":"\u0303")):b.indexOf(k),n=k==="?"||k==="~"?1:k.length;return (em||"")+(i<0?t:a.slice(0,i).join("")+`<b style="color:#e8590c">${a.slice(i,i+n).join("")}</b>`+a.slice(i+n).join(""))};
/* C(mã, cách nhận ra, [[đầu cột, khoá tô, [từ…]], …], [câu hỏi, đáp án, lời giải]) */
const C=(id,r,K,q)=>{const n=Math.max(...K.map(k=>k[2].length)),R=[K.map(k=>k[0])];for(let i=0;i<n;i++)R.push(K.map(k=>k[2][i]?to(k[2][i],k[1]):""));S[id]=P(r)+bang(R)+thu(q[0],q[1],q[2])};
const NG="Con đọc to rồi dừng ở cuối tiếng. <b>n</b>: đầu lưỡi chạm răng trên. <b>ng</b>: miệng mở, đầu lưỡi không chạm răng.",
 TC="Con đọc to rồi dừng ở cuối tiếng. <b>t</b>: đầu lưỡi chạm răng trên. <b>c</b>: đầu lưỡi nằm im, hơi bị chặn ở trong.",
 MAT="Con nhìn kĩ từ, che lại rồi viết. Viết xong mở ra so.",BA="chỉ chơi với ba bạn <b>i, e, ê</b>. Gặp chữ khác thì viết ";

C("c/k",`<b>k</b> ${BA}<b>c</b>.`,[["k","k",["🐜 kiến","🍬 kẹo","📖 kể"]],["c","c",["🐟 cá","🦀 cua","👩‍🏫 cô"]]],["Con …iến",["k","c"],"Sau nó là chữ i nên viết k."]);
C("g/gh",`<b>gh</b> ${BA}<b>g</b>.`,[["gh","gh",["🪑 ghế","✏️ ghi","ghé thăm"]],["g","g",["🐔 gà","🐻 gấu","gỗ"]]],["Cái …ế",["gh","g"],"Sau nó là chữ ê nên viết gh."]);
C("ng/ngh",`<b>ngh</b> ${BA}<b>ng</b>.`,[["ngh","ngh",["👂 nghe","nghỉ ngơi","con nghé"]],["ng","ng",["🌽 ngô","😴 ngủ","🐴 ngựa"]]],["…ỉ hè",["ngh","ng"],"Sau nó là chữ i nên viết ngh."]);
C("ch/tr","Đồ trong nhà và người trong nhà thường viết <b>ch</b>: chăn, chiếu, chổi, chén; cha, chú, chị, cháu.",[["ch","ch",["🧹 chổi","🐶 chó","🍌 chuối"]],["tr","tr",["🥚 trứng","🎋 tre","⛅ trời"]]],["Cái …ổi quét nhà",["ch","tr"],"Chổi là đồ trong nhà, viết ch."]);
C("tr/ch","Từ chỉ chỗ như <b>trên, trong, trước</b> viết <b>tr</b>. Đồ trong nhà thường viết <b>ch</b>. Từ khác thì con nhìn kĩ và nhớ mặt chữ.",[["tr","tr",["🐃 trâu","🥁 trống","🏫 trường"]],["ch","ch",["🐦 chim","🐭 chuột","🍋 chanh"]]],["Con …âu cày ruộng",["tr","ch"],"Con trâu viết tr."]);
C("v/d","Con soi gương. Đọc <b>v</b> thì răng trên chạm môi dưới. Đọc <b>d</b> thì môi không chạm răng.",[["v","v",["🐘 voi","🦆 vịt","📒 vở"]],["d","d",["🐐 dê","🍉 dưa","🥥 dừa"]]],["Quả …ưa hấu",["d","v"],"Đọc dưa, răng không chạm môi."]);
C("d/gi","Hai âm này đọc giống nhau, tai không giúp được. "+MAT,[["gi","gi",["👟 giày","🛏️ giường","📄 giấy"]],["d","d",["🐐 dê","🔪 dao","🍓 dâu"]]],["Đôi …ày",["gi","d"],"Đôi giày viết gi."]);
C("r/d/gi","<b>r</b> thì lưỡi cong lên. <b>d</b> và <b>gi</b> đọc giống nhau, con nhớ bằng mắt. "+MAT,[["r","r",["🐢 rùa","🥬 rau"]],["d","d",["🦗 dế","🥥 dừa"]],["gi","gi",["🌬️ gió","📄 giấy"]]],["Con …ùa đi chậm",["r","d","gi"],"Con rùa viết r."]);
C("s/x","Nhiều con vật và cây cối viết <b>s</b>: sói, sóc, sư tử, hoa sen, cây sung. Còn lại con nhớ bằng mắt.",[["s","s",["🐿️ sóc","🦁 sư tử","⭐ sao"]],["x","x",["🚲 xe","🟢 xanh","cái xô"]]],["Hoa …en",["s","x"],"Sen là tên cây, viết s."]);
C("l/n","Con thử bịt mũi. Đọc <b>l</b> vẫn được. Đọc <b>n</b> thì bị nghẹt, vì hơi của n đi ra mũi.",[["l","l",["🍃 lá","🌾 lúa","🐷 lợn"]],["n","n",["🍄 nấm","💧 nước","👒 nón"]]],["Chiếc …ón che nắng",["n","l"],"Bịt mũi đọc nón thấy nghẹt, là n."]);
C("hoi/nga","Từ có hai tiếng na ná nhau thì con nhìn dấu của tiếng kia. Tiếng kia không dấu hoặc dấu sắc: chọn <b>dấu hỏi</b>. Tiếng kia dấu huyền hoặc dấu nặng: chọn <b>dấu ngã</b>.",[["dấu hỏi","?",["🐯 hổ","vui vẻ","mát mẻ"]],["dấu ngã","~",["🥛 sữa","sạch sẽ","buồn bã"]]],["Bạn Lan ăn mặc sạch …",["sẽ","sẻ"],"Tiếng sạch có dấu nặng nên chọn dấu ngã."]);
C("an/ang",NG,[["an","an",["🎸 đàn","đan len","cái bàn"]],["ang","ang",["🥇 vàng","cái bảng","🏡 làng"]]],["Lá mùa thu màu …",["vàng","vàn"],"Đọc vàng, lưỡi không chạm răng: ng."]);
C("ăn/ăng",NG,[["ăn","ăn",["🧣 khăn","🐍 rắn","cái chăn"]],["ăng","ăng",["🌙 trăng","🦷 răng","măng tre"]]],["Mặt … tròn vành vạnh",["trăng","trăn"],"Đọc trăng, lưỡi không chạm răng: ng."]);
C("ân/âng",NG,[["ân","ân",["🦶 chân","⚖️ cân","cái sân"]],["âng","âng",["🏢 tầng","nâng lên","vâng lời"]]],["Nhà em có hai …",["tầng","tần"],"Nhà hai tầng, có ng."]);
C("en/eng",NG,[["en","en",["💡 đèn","🎺 kèn","🌸 sen"]],["eng","eng",["🔔 leng keng","cái xẻng","cái kẻng"]]],["Chuông kêu leng …",["keng","ken"],"Leng keng, cả hai tiếng đều có ng."]);
C("iêu/ươu","Rất ít từ có vần <b>ươu</b>, hay gặp nhất: hươu, khướu, bướu, rượu. Gần như các từ khác viết <b>iêu</b>.",[["iêu","iêu",["🪁 diều","🌇 chiều","nhiều"]],["ươu","ươu",["🦌 hươu","🐦 khướu","🍶 rượu"]]],["Con … cao cổ",["hươu","hiêu"],"Hươu là từ hay gặp có vần ươu."]);
C("iu/ưu","Con soi gương. <b>iu</b> bắt đầu bằng môi cười như chữ i. <b>ưu</b> bắt đầu như chữ ư.",[["iu","iu",["🪓 rìu","nhỏ xíu","địu em"]],["ưu","ưu",["🐑 cừu","🚒 cứu hoả","quả lựu"]]],["Con … cho ta len",["cừu","cìu"],"Con cừu có vần ưu."]);
C("iên/iêng",NG,[["iên","iên",["🌊 biển","🧚 tiên","🐜 kiến"]],["iêng","iêng",["👄 miệng","cái giếng","sầu riêng"]]],["Bé há … ăn cơm",["miệng","miện"],"Đọc miệng, lưỡi không chạm răng: ng."]);
C("uôn/uông",NG,[["uôn","uôn",["😢 buồn","📕 cuốn sách","chuồn chuồn"]],["uông","uông",["🔔 chuông","🥤 uống","chuồng gà"]]],["Em … nước cam",["uống","uốn"],"Uống nước, có ng."]);
C("ươn/ương",NG,[["ươn","ươn",["🌳 vườn","con lươn","vươn vai"]],["ương","ương",["🛣️ đường","🛏️ giường","cái gương"]]],["Bà trồng rau trong …",["vườn","vường"],"Đọc vườn, lưỡi chạm răng: n."]);
C("iên/yên/uyên","Trước đó <b>không có chữ nào</b>: viết <b>yên</b>. Trước đó có chữ <b>u</b>: viết <b>uyên</b>. Trước đó là chữ khác: viết <b>iên</b>.",[["iên","iên",["🌊 biển","💵 tiền"]],["yên","yên",["🤫 yên lặng","yên xe"]],["uyên","uyên",["⛵ thuyền","khuyên bảo"]]],["Cả lớp ngồi … lặng",["yên","iên","uyên"],"Không có chữ nào đứng trước nên viết yên."]);
C("ai/ay","Đọc chậm. <b>ai</b> kéo dài được: aaa-i. <b>ay</b> đọc nhanh, gọn.",[["ai","ai",["👂 tai","🍎 trái cây","mái nhà"]],["ay","ay",["✋ tay","✈️ máy bay","👟 giày"]]],["Bàn … có năm ngón",["tay","tai"],"Tay đọc nhanh, gọn. Tai là để nghe."]);
C("ao/au","Đọc chậm. <b>ao</b> miệng mở to, kéo dài. <b>au</b> đọc nhanh, môi chúm lại.",[["ao","ao",["⭐ sao","🔪 dao","🦊 cáo"]],["au","au",["🥬 rau","🚂 tàu","cây cau"]]],["Đêm nay trời nhiều …",["sao","sau"],"Sao trên trời, miệng mở to. Sau là phía sau."]);
C("ac/at",TC,[["ac","ac",["🎵 nhạc","🥜 lạc","bác Hồ"]],["at","at",["🎤 hát","🏖️ cát","mát"]]],["Cô dạy em ca …",["hát","hác"],"Đọc hát, lưỡi chạm răng: t."]);
C("ăt/ăc",TC,[["ăt","ăt",["👁️ mắt","✂️ cắt","☀️ mặt trời"]],["ăc","ăc",["👕 mặc áo","🎨 màu sắc","lắc đầu"]]],["Em … áo ấm",["mặc","mặt"],"Mặc áo, có c. Mặt là khuôn mặt."]);
C("ât/âc",TC,[["ât","ât",["🍯 mật ong","trái đất","đồ vật"]],["âc","âc",["😴 giấc ngủ","bậc thang","nhấc lên"]]],["Con ong làm …",["mật","mậc"],"Đọc mật, lưỡi chạm răng: t."]);
C("uc/ut",TC,[["uc","uc",["🌼 hoa cúc","🎉 chúc mừng","xúc cơm"]],["ut","ut",["🖊️ bút","⏱️ phút","⚽ sút bóng"]]],["Em viết bằng … chì",["bút","búc"],"Đọc bút, lưỡi chạm răng: t."]);
C("ưc/ưt",TC,[["ưc","ưc",["🦑 mực","💪 sức khoẻ","⏰ thức dậy"]],["ưt","ưt",["🗑️ vứt rác","mứt Tết","đứt dây"]]],["Ngày Tết, mẹ làm … dừa",["mứt","mức"],"Đọc mứt, lưỡi chạm răng: t."]);
C("iêt/iêc",TC,[["iêt","iêt",["✍️ viết","🌦️ thời tiết","hiểu biết"]],["iêc","iêc",["🎪 xiếc","🍃 chiếc lá","công việc"]]],["Cả nhà đi xem …",["xiếc","xiết"],"Rạp xiếc, có c."]);
C("uôt/uôc",TC,[["uôt","uôt",["🐭 chuột","🌾 tuốt lúa","🥶 rét buốt"]],["uôc","uôc",["💊 thuốc","🔥 đuốc","cái cuốc"]]],["Bé ốm phải uống …",["thuốc","thuốt"],"Uống thuốc, có c."]);
C("ươc/ươt",TC,[["ươc","ươc",["💧 nước","📏 thước","👣 bước"]],["ươt","ươt",["🏄 lướt ván","ướt áo","vượt qua"]]],["Trời mưa làm … áo",["ướt","ước"],"Đọc ướt, lưỡi chạm răng: t. Ước là mong ước."]);
C("êt/êch","Đọc to. <b>êt</b> đầu lưỡi chạm răng. <b>êch</b> mặt lưỡi áp lên trên.",[["êt","êt",["🧧 Tết","😫 mệt","hết giờ"]],["êch","êch",["🐸 ếch","đội mũ lệch","trắng bệch"]]],["Con … kêu ộp ộp",["ếch","ết"],"Con ếch có vần êch."]);
C("uynh/uych","Vần này rất ít từ, con thuộc mấy từ trong bảng là đủ.",[["uynh","uynh",["👨‍👩‍👧 phụ huynh","🌸 hoa quỳnh"]],["uych","uych",["💥 ngã huỵch","🏃 chạy huỳnh huỵch"]]],["Mẹ đi họp phụ …",["huynh","huych"],"Phụ huynh là bố mẹ của học sinh."]);
C("uya/uyu","Vần này rất ít từ, con thuộc mấy từ trong bảng là đủ.",[["uya","uya",["🌙 đêm khuya","thức khuya"]],["uyu","uyu",["💪 khuỷu tay","⛰️ khúc khuỷu"]]],["Đêm đã …",["khuya","khuyu"],"Đêm khuya là đêm muộn."]);
C("oanh/oach","Đọc to. <b>oanh</b> ngân dài được. <b>oach</b> bị tắt ngay.",[["oanh","oanh",["⭕ khoanh tròn","đi loanh quanh","doanh trại"]],["oach","oach",["🌾 thu hoạch","🗓️ kế hoạch","loạch xoạch"]]],["Bác nông dân thu … lúa",["hoạch","hoạnh"],"Thu hoạch là gặt lúa mang về."]);
C("eo/oe","Con xem chữ nào đọc trước. <b>eo</b>: e trước, môi chúm sau. <b>oe</b>: môi tròn trước, e sau.",[["eo","eo",["🐱 mèo","🍬 kẹo","bánh xèo"]],["oe","oe",["💪 khoẻ","☂️ xoè ô","khoe áo mới"]]],["Bé tập thể dục cho …",["khoẻ","khẻo"],"Khoẻ có môi tròn trước: oe."]);
C("ên/ênh","Đọc to. <b>ên</b> đầu lưỡi chạm răng. <b>ênh</b> mặt lưỡi áp lên trên.",[["ên","ên",["🕯️ nến","⛰️ lên dốc","tên em"]],["ênh","ênh",["🏥 bệnh viện","☁️ bồng bềnh","con kênh"]]],["Bác sĩ khám …",["bệnh","bện"],"Khám bệnh có vần ênh."]);
C("ip/iêp","Đọc chậm. <b>ip</b> ngắn, môi khép ngay. <b>iêp</b> miệng mở thêm chữ ê rồi mới khép.",[["ip","ip",["⏰ kịp giờ","🥁 nhịp trống","🌉 nhịp cầu"]],["iêp","iêp",["💌 tấm thiệp","🏃 tiếp sức","nghề nghiệp"]]],["Em tặng cô tấm …",["thiệp","thịp"],"Đọc thiệp nghe có ê ở giữa."]);
C("im/iêm","Đọc chậm. <b>im</b> ngắn, môi khép ngay. <b>iêm</b> miệng mở thêm chữ ê rồi mới khép.",[["im","im",["🐦 chim","❤️ tim","cái kim"]],["iêm","iêm",["💯 điểm mười","💉 tiêm","thanh kiếm"]]],["Bạn Nam được … mười",["điểm","đỉm"],"Đọc điểm nghe có ê ở giữa."]);
C("iu/iêu","Đọc chậm. <b>iu</b> ngắn. <b>iêu</b> nghe có thêm chữ ê ở giữa.",[["iu","iu",["🪓 rìu","nhỏ xíu","địu em"]],["iêu","iêu",["🪁 diều","🌇 chiều","nhiều"]]],["Chiều chiều em đi thả …",["diều","dìu"],"Đọc diều nghe có ê ở giữa."]);
C("it/uyt","<b>uyt</b> có môi tròn lúc đầu. Rất ít từ có uyt, con thuộc mấy từ trong bảng là đủ.",[["it","it",["🦆 vịt","🥩 thịt","quả mít"]],["uyt","uyt",["🚌 xe buýt","huýt sáo","suýt ngã"]]],["Em đi học bằng xe …",["buýt","bít"],"Xe buýt có vần uyt."]);
C("in/inh","Đọc to. <b>in</b> đầu lưỡi chạm răng. <b>inh</b> mặt lưỡi áp lên trên.",[["in","in",["👀 nhìn","🔋 pin","xin lỗi"]],["inh","inh",["👓 kính","➕ tính","bình hoa"]]],["Ông đeo … đọc báo",["kính","kín"],"Đeo kính có vần inh. Kín là đóng kín."]);
C("ươu/iêu","Rất ít từ có vần <b>ươu</b>, hay gặp nhất: hươu, khướu, bướu, rượu. Gần như các từ khác viết <b>iêu</b>.",[["ươu","ươu",["🦌 hươu","🐦 khướu","🍶 rượu"]],["iêu","iêu",["🪁 diều","🌇 chiều","nhiều"]]],["Buổi … mát mẻ",["chiều","chươu"],"Chiều có vần iêu."]);

/* ===== Vốn từ: mỗi chủ điểm 3 nhóm từ + tìm từ lạc nhóm ===== */
const VT=[
 [/thể thao/,["⚽ bóng đá","🏸 cầu lông","🏊 bơi lội","💪 kéo co"],["bơi","bút chì","chạy"],"bút chì"],
 [/đồ dùng học tập/,["📏 thước kẻ","✏️ bút chì","📒 vở","🎒 cặp sách"],["thước","tẩy","cái nồi"],"cái nồi"],
 [/bạn bè/,["🤝 giúp đỡ","🥰 thân thiết","👫 gắn bó","🎁 chia sẻ"],["quý mến","thân thiết","cái ghế"],"cái ghế"],
 [/đồ chơi/,["🧸 gấu bông","🪁 diều","🪀 con quay","🧩 xếp hình"],["búp bê","chong chóng","cái chảo"],"cái chảo"],
 [/tình cảm gia đình/,["❤️ yêu thương","🤗 chăm sóc","🙏 hiếu thảo","👵 kính trọng"],["yêu thương","chăm sóc","xe đạp"],"xe đạp"],
 [/gia đình/,["👴 ông bà","👨‍👩‍👧 bố mẹ","👧 chị gái","👦 em trai"],["cô","chú","cái bàn"],"cái bàn"],
 [/các mùa/,["🌸 mùa xuân","☀️ mùa hè","🍂 mùa thu","❄️ mùa đông"],["nóng nực","se lạnh","quyển sách"],"quyển sách"],
 [/ngày Tết/,["🌼 hoa mai, hoa đào","🧧 lì xì","🍱 bánh chưng","🏠 dọn nhà"],["bánh chưng","mứt Tết","bánh trung thu"],"bánh trung thu"],
 [/cây cối/,["🌱 rễ, gốc","🌳 thân, cành","🍃 lá, hoa","🍎 quả, hạt"],["rễ","cành","cánh chim"],"cánh chim"],
 [/thiên nhiên/,["⛰️ núi đồi","🌊 sông biển","🌾 cánh đồng","🌧️ mưa gió"],["dòng sông","ngọn núi","ti vi"],"ti vi"],
 [/dưới biển/,["🐬 cá heo","🐙 bạch tuộc","🦀 cua","🐢 rùa biển"],["cá heo","con mực","con gà"],"con gà"],
 [/loài vật nhỏ bé/,["🐜 kiến","🐝 ong","🐞 bọ rùa","🐌 ốc sên"],["kiến","ong","voi"],"voi"],
 [/muông thú/,["🐯 hổ","🐒 khỉ","🐻 gấu","🐘 voi"],["hổ","gấu","cây tre"],"cây tre"],
 [/vật nuôi/,["🐶 chó","🐱 mèo","🐔 gà","🐷 lợn"],["mèo","gà","sư tử"],"sư tử"],
 [/môi trường/,["🗑️ nhặt rác","🌱 trồng cây","🚰 tiết kiệm nước","🧹 quét dọn"],["trồng cây","nhặt rác","bẻ cành"],"bẻ cành"],
 [/giao tiếp/,["📞 điện thoại","✉️ thư","💻 máy tính","👋 chào hỏi"],["gọi điện","viết thư","ngủ trưa"],"ngủ trưa"],
 [/nghề nghiệp/,["👩‍⚕️ bác sĩ","👩‍🏫 giáo viên","👩‍🌾 nông dân","👷 thợ xây"],["bác sĩ","công nhân","con đường"],"con đường"],
 [/Bác Hồ/,["❤️ kính yêu","🤗 thương dân","🌿 giản dị","🙏 biết ơn"],["kính yêu","biết ơn","lười biếng"],"lười biếng"],
 [/sản phẩm truyền thống/,["🏺 đồ gốm","👒 nón lá","🧵 lụa","🍜 phở"],["nón lá","áo dài","rô-bốt"],"rô-bốt"]];
const vonTu=x=>{const v=VT.find(r=>r[0].test(x));let s=P("Từ cũng có gia đình. Từ nào <b>cùng nói về một chuyện</b> thì ở chung một nhà.");if(!v)return s;const A=[v[3],...v[2].filter(w=>w!==v[3])];
 return s+chuoi(v[1].map(w=>{const i=w.indexOf(" ");return [w.slice(0,i),w.slice(i+1)]}),{so:0})+thu("Từ nào đi lạc, không ở nhà này?",A,`“${v[3][0].toUpperCase()+v[3].slice(1)}” không cùng nhóm với hai từ kia.`)+P("Muốn nhớ từ mới, con đọc to rồi đặt một câu có từ đó.")};
/* Dấu cuối câu: chỉ nêu những dấu tuần này học */
const dauCau=x=>{const R=[["Dấu","Khi nào","Ví dụ"],["*.","kể chuyện","Em đi học."],["*?","hỏi","Bạn tên là gì?"]];if(/chấm than/i.test(x))R.push(["*!","vui, ngạc nhiên, nhờ, khuyên","Ôi, đẹp quá!"]);
 return P("Con đọc to câu lên. Giọng của con sẽ mách phải đặt dấu gì.")+bang(R)+vd("Đặt dấu gì: “Mấy giờ rồi □”",["Câu này kể hay hỏi? Có từ <b>mấy</b>: đang hỏi.","Người nghe có phải trả lời không? Có.","Vậy đặt <b>dấu chấm hỏi</b>: Mấy giờ rồi<b>?</b>"])+(/chấm than/i.test(x)?thu("“Ôi, bông hoa đẹp quá □”",["dấu chấm than","dấu chấm hỏi"],"Đang khen, giọng vui, ngạc nhiên."):thu("“Hôm nay trời mưa □”",["dấu chấm","dấu chấm hỏi"],"Câu này đang kể nên dùng dấu chấm."))+nho("Kể thì chấm. Hỏi thì chấm hỏi."+(/chấm than/i.test(x)?" Reo lên thì chấm than.":""))};

const skill=[
 [/Bảng chữ cái/,"🔤 Bảng chữ cái",P("29 chữ cái xếp hàng, chữ nào cũng có chỗ của mình:")+tho("a ă â b c d đ e ê g h i k l m","n o ô ơ p q r s t u ư v x y")+vd("Xếp tên theo thứ tự: Lan, An, Hà, Bình",["Nhìn chữ đầu của mỗi tên: L, A, H, B.","Chữ nào đứng trước nhất trong hàng? A, rồi B, rồi H, rồi L.","<b>An, Bình, Hà, Lan</b>"])+thu("Tên nào đứng trước?",["Cúc","Dũng","Mai"],"C đứng trước D và M.")],
 [/ừ ngữ chỉ[^·]*sự vật/,"📦 Từ chỉ sự vật",P("Từ gọi tên <b>người, con vật, đồ vật, cây cối</b>. Thứ gì con <b>chỉ tay vào được</b> thì là sự vật.")+chuoi([["👩‍🏫","cô giáo"],["🐱","con mèo"],["🪑","cái ghế"],["🌳","cây bàng"]],{so:0})+vd("Tìm từ chỉ sự vật: “Bạn Lan ôm con mèo.”",["Hỏi <b>Ai?</b> Bạn Lan.","Hỏi <b>Con gì?</b> Con mèo.","“Ôm” là việc làm, không phải sự vật.","Vậy có hai từ: <b>bạn Lan, con mèo</b>."])+thu("Từ nào chỉ sự vật?",["quyển vở","chạy","đẹp"],"Quyển vở là đồ vật, con chỉ tay vào được.")],
 [/ừ ngữ chỉ[^·]*hoạt động/,"🏃 Từ chỉ hoạt động",P("Từ cho biết đang <b>làm gì</b>. Từ nào con <b>làm động tác diễn được</b> thì là hoạt động.")+chuoi([["🏃","chạy"],["📖","đọc"],["🧹","quét"],["🏊","bơi"]],{so:0})+vd("Tìm từ chỉ hoạt động: “Bé quét nhà.”",["Hỏi: Bé <b>làm gì</b>?","Bé quét nhà.","Từ chỉ hoạt động là <b>quét</b>. Con diễn thử xem!"])+thu("Từ nào chỉ hoạt động?",["nhảy dây","cái bàn","màu đỏ"],"Nhảy dây thì con diễn được ngay.")],
 [/ừ ngữ chỉ[^·]*đặc điểm/,"🎨 Từ chỉ đặc điểm",P("Từ cho biết trông <b>thế nào</b>, tính <b>thế nào</b>. Con thử thêm chữ <b>rất</b> ở trước, nghe hợp thì đúng.")+chuoi([["🍎","đỏ"],["🦒","cao"],["🍬","ngọt"],["🐢","chậm"]],{so:0})+vd("“ngoan” có phải từ chỉ đặc điểm không?",["Thêm chữ rất: <b>rất ngoan</b>. Nghe hợp.","Ngoan trả lời câu hỏi “Bạn ấy <b>thế nào</b>?”","Vậy <b>ngoan</b> là từ chỉ đặc điểm."])+thu("Từ nào chỉ đặc điểm?",["trắng tinh","con thỏ","nhảy"],"Trắng tinh cho biết trông thế nào.")],
 [/Câu giới thiệu/,"🙋 Câu giới thiệu",P("Khi giới thiệu, ta dùng chữ <b>là</b>.")+bang([["Ai? Cái gì?","là","Là gì?"],["Em","*là","học sinh lớp 2A."],["Đây","*là","cô giáo của em."],["Hà Nội","*là","thủ đô nước ta."]])+vd("Giới thiệu bạn Minh ngồi cạnh con",["Bắt đầu bằng tên: Bạn Minh…","Thêm chữ <b>là</b>: Bạn Minh là…","Bạn ấy là gì của con? <b>“Bạn Minh là bạn cùng bàn của em.”</b>"])+thu("Câu nào là câu giới thiệu?",["Bố em là bộ đội.","Bố em rất cao.","Bố em đọc báo."],"Có chữ là, nói bố là ai.")],
 [/Câu nêu hoạt động/,"🏃 Câu nêu hoạt động",P("Câu cho biết ai đang <b>làm gì</b>.")+bang([["Ai? Con gì?","Làm gì?"],["🧒 Bạn Nam","đá bóng."],["🐦 Đàn chim","bay về tổ."]])+vd("Đặt câu có “mẹ” và “nấu cơm”",["Ai? <b>Mẹ</b>.","Làm gì? <b>nấu cơm</b>.","Ghép lại, viết hoa đầu câu, chấm cuối câu: <b>“Mẹ nấu cơm.”</b>"])+thu("Câu nào nêu hoạt động?",["Em bé tập đi.","Em bé rất xinh.","Em bé là em của Lan."],"Tập đi là việc em bé đang làm.")],
 [/Câu nêu đặc điểm/,"🎨 Câu nêu đặc điểm",P("Câu cho biết ai, cái gì <b>thế nào</b>.")+bang([["Cái gì? Con gì? Ai?","Thế nào?"],["🌹 Bông hoa","rất đỏ."],["🐱 Chú mèo","tinh nghịch."]])+vd("Đặt câu nêu đặc điểm của con thỏ",["Con gì? <b>Con thỏ</b>.","Con thỏ trông thế nào? Lông trắng, tai dài.","Ghép lại: <b>“Bộ lông của con thỏ trắng muốt.”</b>"])+thu("Câu nào nêu đặc điểm?",["Bầu trời xanh ngắt.","Bé nhìn bầu trời.","Đây là bầu trời."],"Xanh ngắt cho biết bầu trời thế nào.")],
 [/Viết hoa tên người/,"✍️ Viết hoa tên người",P("Tên người rất quý, nên chữ đầu của <b>mỗi tiếng</b> đều được đội mũ, tức là viết hoa.")+tho("<u>N</u>guyễn <u>V</u>ăn <u>A</u>n","<u>T</u>rần <u>T</u>hị <u>M</u>ai")+vd("Sửa cho đúng: lê minh khang",["Tên này có mấy tiếng? Ba tiếng: lê, minh, khang.","Viết hoa chữ đầu của cả ba tiếng.","<b>Lê Minh Khang</b>"])+thu("Tên nào viết đúng?",["Phạm Thu Hà","Phạm thu Hà","phạm Thu Hà"],"Cả ba tiếng đều viết hoa chữ đầu.")],
 [/tên riêng địa lí/,"🗺️ Viết hoa tên địa lí",P("Tên riêng của tỉnh, thành phố, sông, núi, làng, xã cũng viết hoa chữ đầu <b>mỗi tiếng</b>.")+tho("<u>H</u>à <u>N</u>ội","sông <u>H</u>ồng","<u>Đ</u>à <u>L</u>ạt")+vd("Vì sao “sông Hồng” chỉ viết hoa chữ H?",["“sông” là từ chung, sông nào cũng gọi là sông.","“Hồng” là <b>tên riêng</b> của con sông này.","Vậy chỉ viết hoa tên riêng: <b>sông Hồng</b>."])+thu("Tên nào viết đúng?",["Hải Phòng","Hải phòng","hải phòng"],"Hai tiếng đều viết hoa chữ đầu.")],
 [/Vốn từ/,"📚 Gia đình của từ",vonTu],
 [/Dấu chấm/,"❗ Dấu câu cuối câu",dauCau],
 [/dấu phẩy/i,"🔸 Dấu phẩy",P("Kể nhiều thứ một lúc thì phải nghỉ lấy hơi. Chỗ nghỉ đó là <b>dấu phẩy</b>.")+tho("Vườn nhà em có cam<u>,</u> bưởi<u>,</u> xoài và chuối.")+vd("Đặt dấu phẩy: “Lan mua bút thước và vở.”",["Lan mua mấy thứ? Ba thứ: bút, thước, vở.","Giữa bút và thước chưa có gì ngăn: đặt dấu phẩy.","Giữa thước và vở đã có chữ <b>và</b>: không cần dấu phẩy.","<b>“Lan mua bút, thước và vở.”</b>"])+thu("Câu nào đặt dấu phẩy đúng?",["Em thích táo, lê và nho.","Em, thích táo lê và nho.","Em thích táo lê, và nho."],"Dấu phẩy ngăn táo với lê.")]
];

/* Cách đọc hiểu: mỗi tuần một mẩu ngắn khác nhau để con tập tìm câu trả lời trong bài */
const DOC=[
 ["Sáng nay, Thỏ dậy sớm hái hoa. Thỏ mang bó hoa về tặng mẹ.","Thỏ hái hoa để làm gì?",["Câu hỏi có chữ “hái hoa”. Con tìm chữ đó trong bài.","Đọc câu ngay sau: “Thỏ mang bó hoa về tặng mẹ.”","Trả lời: <b>Thỏ hái hoa để tặng mẹ.</b>"]],
 ["Trời mưa to. Nam che ô cho em bé. Vai áo Nam ướt hết.","Vì sao áo Nam bị ướt?",["Con tìm chữ “áo Nam” trong bài.","Đọc lại câu trước: Nam che ô cho em bé.","Trả lời: <b>Vì Nam nhường ô cho em bé.</b>"]],
 ["Chiều chiều, ông tưới cây. Bé Na xách bình nước nhỏ đi theo ông.","Bé Na giúp ông vào lúc nào?",["Câu hỏi “lúc nào” là hỏi về thời gian.","Tìm từ chỉ thời gian trong bài: “Chiều chiều”.","Trả lời: <b>Bé Na giúp ông vào buổi chiều.</b>"]],
 ["Gà con lạc mẹ. Vịt con dắt Gà con về nhà. Gà con cảm ơn bạn.","Vịt con là người bạn thế nào?",["Vịt con đã làm gì? Dắt Gà con về nhà.","Làm như vậy là tốt hay chưa tốt? Rất tốt.","Trả lời: <b>Vịt con tốt bụng, biết giúp bạn.</b>"]]];
const read=n=>{const d=DOC[(n||0)%DOC.length];return chuoi([["🖼️","Đọc tên bài, đoán bài kể gì"],["🔊","Đọc to cả bài"],["🙋","Hỏi: Ai? Ở đâu? Làm gì?"],["🔎","Quay lại bài tìm câu trả lời"]])+P("Con tập thử với một mẩu ngắn nhé:")+tho(d[0])+vd(d[1],d[2])};
const hoa=h=>P(`Tuần này con ${/^Ôn /.test(h)?'ôn':'viết'} <b>chữ hoa ${h.replace(/^Ôn /,'')}</b>. Chữ hoa cỡ vừa cao <b>5 li</b>${/[GY]/.test(h)?`, riêng chữ ${/G/.test(h)?"G":"Y"} cao <b>8 li</b>`:""}. Con nhìn chữ mẫu, dùng ngón tay viết trong không khí một lần, rồi mới viết chậm vào vở.`)+P("Dùng chữ hoa ở <b>đầu câu</b> và <b>tên riêng</b>.");
window.LOP2_TV={spell:S,skill,read,hoa};
})();
