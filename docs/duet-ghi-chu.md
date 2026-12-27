# Duet ghi chú: soát câu hỏi bị lộ đáp án (27/12/2026)

Nhánh `duet/soat-lo-dap-an`, tách từ `b9448c4`. Không chạm sao, xu, thưởng, cách lưu, `sw.js`, số phiên bản, `docs/NHAT-KY.md`. Không thêm, xoá, đảo câu; mọi tệp đã sửa giữ nguyên số dòng. Mỗi ứng dụng một commit.

## Số chỗ đã sửa

| Ứng dụng | Số chỗ | Trong đó câu nghe, lời máy đọc |
|---|---|---|
| Lớp 1 | 85 | 10 |
| Lớp 1, 2, 3 (nút xem chữ) | 5 | 5 |
| Lớp 2 và tệp chung | 185 | 0 |
| Lớp 3 | 209 | 12 |
| Lớp 5 | 248 | 0 |
| Lớp 6 | 128 | 0 |
| Lớp 7 | 390 | 0 |
| Toán nâng cao | 37 | 0 |
| Mầm non | 136 | 9 |
| Vua tiếng Việt | 55 | 2 |
| Lịch sử | 527 | 0 |
| Tủ sách | 235 | 0 |
| Tiếng Anh người lớn | 326 | 58 |
| Tiếng Anh các con | 8 | 4 |
| **Cộng** | **2574** | **100** |

Một "chỗ" là một lần thay chữ. Có câu sửa hai, ba chỗ. Danh sách đủ: `git diff b9448c4 -- <tệp>`.

## Mã hiện câu, mã sinh câu đã đổi (cần thử kỹ trên máy thật)

- `muc-tv.js`, `muc-l1.js`: nút "👀 Không nghe được?", "👀 Nhìn câu", "👀 Nhìn chữ" chỉ còn hiện khi máy không có giọng đọc tiếng Việt (`GIONG.has('vi')`).
- `muc.js`, `muc-tv.js`: dạng chạm từ viết sai bỏ những từ đã in trong lời đề hoặc trùng tên vần.
- `lop-chung.js`: câu gọi tên thành phần phép trừ (`g_m1_parts`) luôn có đủ "Số bị trừ", "Số trừ", "Hiệu".
- `lop1.html`, `muc-l1.js`: câu đọc số, đọc câu chọn tranh có lời đọc riêng, máy không đọc luôn đáp án.
- `mamnon.html`, `vuatv.html` (Vua nhí): câu nghe số, nghe chữ, nghe từ tiếng Anh chỉ hiện "Con nghe rồi chạm vào… đúng nhé". 167 câu Khám phá kiểu "Con chạm vào con vịt" không in tên và không có loa dưới từng hình. Truyện cổ tích câu 2 chọn câu kể khác (bảng `TCD`).
- `lichsu.html`: giấu tên bài, tên giai đoạn tới khi trả lời xong từng câu.
- `tusach.html`: câu xếp thẻ xuống cuối bài kiểm tra, vì thẻ in sẵn đáp án của câu khác. Thứ tự lưu trong tệp không đổi.
- `tuvung.html`, `nl-them.js`: hàm mới `viDe` che từ tiếng Anh nằm trong nghĩa; câu điền từ bỏ câu có từ cần điền hai lần; đầu màn không in tên bài khi tên bài chứa đáp án; Học từ sâu dạng 1, 2, 4 không in từ đang học.
- Toán các lớp và Toán nâng cao: hàm sinh câu bốc phương án sai ở cả hai phía đáp án; dòng dưới không in lại đáp số dòng trên.

## Bảng 1: chỗ đã sửa

### 1a. Câu nghe và lời máy đọc

| Ứng dụng | Tệp | Số chỗ | Dạng câu | Lộ kiểu gì | Sửa gì |
|---|---|---|---|---|---|
| Lớp 1 | lop1.html | 1 | w1–w34 · Mức 1, “Nghe cô đọc rồi chọn đúng chữ” (v1_listen) | lời đề in sẵn “cô”, “chữ” mà đáp án có lúc chính là “cô”, “chữ” | không lấy “cô”, “chữ” làm đáp án |
| Lớp 1 | lop1.html | 1 | w7–w34 · Mức 1, “Đọc câu rồi chọn tranh đúng” (v1_sentPic) | bé phải tự đọc câu, nhưng máy tự đọc luôn cả câu “Bé có quả dưa hấu.” | máy chỉ đọc lời dặn |
| Lớp 1 | lop1.html | 1 | t21… · Mức 1, “Số 97 đọc là:” (g1_tens) | máy đọc to “Số chín mươi bảy đọc là gì?” rồi đọc các ý, nghe là biết | máy không đọc số nữa |
| Lớp 1 | muc-l1.js | 1 | t23 · Mức 1, nhớ bảng số (y23Tram) | máy đọc “từ 1 đến 100” | bỏ hai số ấy khỏi lời đọc |
| Lớp 1 | muc-l1.js | 1 | t12 · Mức 1, y12Nha | máy đọc ba đáp số | bỏ ba số khỏi lời đọc |
| Lớp 1 | muc-l1.js | 2 | t21 · Mức 2, “Số 65 đọc là gì?” (chonDoc), t21 · Mức 2, chonDoc | máy đọc to “Số sáu mươi lăm đọc là gì?” rồi đọc các ý | thêm lời đọc riêng, không đọc số |
| Lớp 1 | muc-l1.js | 2 | t21 · Mức 3, câu nào đúng về một số (cauSo), t21 · Mức 3, cauSo | máy đọc to số, lộ ý “Số 62 đọc là sáu mươi hai” | thêm lời đọc riêng |
| Lớp 1 | muc-l1.js | 1 | w19, w24, w34 · Mức 1, “Nghe cô đọc rồi chọn đúng tiếng”… | lời đề in sẵn “đúng”, “tiếng”, “loa” mà có lúc đó chính là tiếng cần nghe | không đọc ba tiếng ấy |
| Lớp 1, 2, 3 (nút xem chữ) | muc-tv.js | 2 | Lớp 2, 3: câu nghe rồi xếp thẻ thành câu, viết chính tả, Lớp 2, 3: câu nghe, chỗ dựng câu | Nút “👀 Không nghe được?” in nguyên câu cần nghe ra màn hình trước khi con trả lời (được xem 2 lần) | Máy đọc được tiếng Việt thì không hiện nút này; máy không có giọng đọc vẫn hiện như cũ |
| Lớp 1, 2, 3 (nút xem chữ) | muc-l1.js | 3 | Lớp 1: nghe rồi xếp thẻ thành câu; nghe ba tiếng rồi chạm…, Lớp 1: nghe rồi xếp thẻ thành câu, chỗ dựng câu, Lớp 1: nghe ba tiếng, chỗ dựng câu | Nút “👀 Nhìn câu”, “👀 Nhìn chữ” in nguyên câu, nguyên ba tiếng cần nghe trước khi con trả lời (bấm bao nhiêu lần cũng được) | Đi kèm mục trên |
| Lớp 3 | lop3.html | 1 | w5, w12, w20, w25, w30·chính tả, nghe viết | Lời đề câu nghe viết có sẵn chữ “xếp”: “… rồi xếp thành câu”. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | lop3.html | 1 | w19·chính tả, nghe viết | Lời đề câu nghe viết có sẵn chữ “các”: “… chạm các thẻ”. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | lop3.html | 1 | Mức 3 bài ôn, cặp iêt/iêc·chính tả, nghe viết | Lời đề nào cũng in chữ “viết”: “Viết chính tả…”, “từ viết sai…”. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | lop3.html | 1 | w22·chính tả, nghe viết | Lời đề nào cũng in chữ “chính tả”. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | lop3.html | 1 | w7, w14·chính tả, nghe viết | Tên vần in trong lời đề (ăn/ăng) chính là chữ cần tìm. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | lop3.html | 1 | w24·chính tả, nghe viết | Tên vần in trong lời đề (im/iêm) chính là chữ cần tìm. | Đổi sang câu khác cùng cặp vần. Mã câu ghép từ chính câu nên đổi theo. |
| Lớp 3 | muc-tv3.js | 6 | w3·Mức 2 “nghe”, nghe câu rồi xếp thẻ, w1·Mức 3 “câu”, nghe câu rồi xếp thẻ, w8·Mức 3 “chọn”, nghe câu rồi xếp thẻ, w15·Mức 3 “những”, nghe câu rồi xếp thẻ và 2 mã nữa | Lời đề và nút đã in sẵn chữ này (“Con nghe câu rồi chạm các thẻ…”, “chọn những thẻ viết đúng”), bé nhìn đề là biết thẻ nào viết đúng. | Chuyển chữ cần phân biệt sang tiếng khác hoặc bỏ bớt cặp thẻ ấy. |
| Mầm non | mamnon.html | 2 | Trạm Số, dạng nghe số (nhan), Con còn nhớ không?, câu số | Câu nghe số nhưng chữ số cần tìm in sẵn trên màn hình (“Con chạm vào số 7.”), bé chỉ việc dò nét giống nhau | Màn hình chỉ hiện “Con nghe rồi chạm vào số đúng nhé.”, máy vẫn đọc số |
| Mầm non | mamnon.html | 2 | Trạm Chữ cái, dạng nghe, Con còn nhớ không?, câu chữ cái | Câu nghe chữ cái mà in sẵn “Chữ ô đâu nhỉ?”, “Chữ bờ đâu nhỉ?”: chữ cần tìm nằm ngay trong lời đề | Chỉ hiện “Con nghe rồi chạm vào chữ đúng nhé.”, máy vẫn đọc tên chữ |
| Mầm non | mamnon.html | 1 | Trạm Chữ cái, dạng hình | Lời đề in sẵn “Tiếng ong bắt đầu bằng chữ gì?”, bé nhìn chữ đầu của “ong” là chọn được | Màn hình không in tiếng đó nữa, máy vẫn đọc |
| Mầm non | mamnon.html | 1 | Trạm Chữ cái, dạng hình, chữ ô | Máy đọc “Tiếng ô bắt đầu bằng chữ gì?”: tiếng ấy chính là tên chữ cần chọn | Đổi sang con ốc (ốc bắt đầu bằng ô) |
| Mầm non | mamnon.html | 2 | Trạm Tiếng Anh, nghe từ tìm hình, Con còn nhớ không?, câu tiếng Anh | Câu nghe tiếng Anh nhưng từ cần nghe in sẵn (“Con tìm hình: dog”) | Chỉ hiện lời nhắc nghe; từ vẫn hiện ở màn học từ mới trước khi chơi |
| Mầm non | mamnon.html | 1 | Khám phá, 167 câu “Con chạm vào…”, “Đâu là…”, “Cái nào… | Câu bảo tìm hình (“Con chạm vào con vịt nhé.”) mà dưới mỗi hình in sẵn tên và loa đọc luôn tên: bé dò chữ giống hoặc nghe loa trùng lời đề là trúng | Riêng các câu này chỉ hiện hình, không in tên, không có loa từng hình |
| Vua tiếng Việt | vuatv.html | 1 | Vua nhí, “Nghe và chọn chữ” | Câu nghe mà in đậm luôn chữ cần nghe (“Con tìm chữ ô”, “bờ”) | Chỉ hiện lời nhắc nghe, máy vẫn đọc |
| Vua tiếng Việt | vuatv.html | 1 | Vua nhí, “Nghe và chọn số” | Câu nghe mà in đậm luôn số cần nghe bằng chữ (“Con tìm số bảy”) | Chỉ hiện lời nhắc nghe, máy vẫn đọc |
| Tiếng Anh người lớn | nl-hoc.json | 52 | Nghe hiểu h11, tên bài và dòng giới thiệu, Nghe hiểu h12, tên bài và dòng giới thiệu, Nghe hiểu h13, tên bài và dòng giới thiệu, Nghe hiểu h15, tên bài và dòng giới thiệu và 48 mã nữa | Tên bài, dòng giới thiệu hiện trước khi nghe đã nói luôn đáp án của câu hỏi | nói chung chung hơn; mã bài, câu hỏi giữ nguyên |
| Tiếng Anh người lớn | tuvung.html | 1 | sdQ, Học từ sâu Dạng 1, 2, 4 | Đầu màn câu hỏi luôn in từ đang học. Dạng 4 (nghe câu, gõ từ còn thiếu) thì đó chính là đáp án ở mọi câu; Dạng 1 là đáp án ở 3.664/5.292 từ, Dạng 2 ở 1.452/5.292 từ | Dạng 1, 2, 4 ghi “Học từ sâu”, Dạng 3 (câu nào dùng đúng từ này) giữ tên từ |
| Tiếng Anh người lớn | tuvung.html | 1 | dictGap, câu nghe điền từ (Luyện nghe, ôn tập, Học từ sâu… | Câu có từ cần điền hai lần thì chỉ che chỗ đầu, chỗ sau in sẵn, vd “This recipe has been passed down from g___ to generation.” | câu như vậy (21 trong 47.706 câu) không dùng để điền từ: lấy câu khác hoặc chuyển sang xếp chữ như khi không tìm thấy từ |
| Tiếng Anh người lớn | tuvung.html | 1 | nlHItems, câu nghe điền từ còn thiếu của bài Nghe hiểu | Câu cần nghe có thể là câu làm chứng vừa hiện đủ chữ sau câu hỏi trước (“Câu nào cho biết?”) | ưu tiên lấy câu chưa hiện (và chừa câu duy nhất đủ ngắn để chép chính tả), hết mới lấy câu đã hiện |
| Tiếng Anh người lớn | tuvung.html | 1 | nlHItems, câu chép chính tả của bài Nghe hiểu | Câu phải nghe rồi chép có thể chính là câu vừa in ở câu điền từ ngay trước, hoặc câu làm chứng đã hiện | ưu tiên câu chưa in ra ở câu nào trước đó |
| Tiếng Anh người lớn | tuvung.html | 2 | nlHQ, câu nghe điền từ còn thiếu (1/2), nlHQ, câu nghe điền từ còn thiếu (2/2) | Từ cần nghe có hai lần trong câu thì chỗ sau vẫn in | che mọi chỗ của từ đó |
| Tiếng Anh các con | tuvung.html | 4 | Câu nhìn nghĩa chọn từ, gõ từ, nghe viết, chọn cách viết…, Câu nghe rồi viết lại, chỗ hiện nghĩa, Luyện nghe điền chữ còn thiếu, chỗ hiện nghĩa, Luyện nghe chọn cách viết đúng, chỗ hiện nghĩa | Phần ghi chú trong ngoặc của nghĩa có sẵn từ cần tìm, vd violet: “Màu tím (tím xanh, màu hoa violet)”, consecutive: “liên tiếp (consecutive numbers: các số liên tiếp)”, hard: “(hard worker)” | Khi đang hỏi thì chỗ ấy hiện dấu …; trả lời xong vẫn hiện đủ. Không đổi nghĩa trong danh sách từ |

### 1b. Lời đề, phương án, dòng bên cạnh

| Ứng dụng | Tệp | Lộ kiểu gì | Số chỗ | Mã bài hay dạng câu | Ví dụ | Cách sửa thường gặp |
|---|---|---|---|---|---|---|
| Lớp 1 | lop1.html, muc-l1.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 22 | w1–w16, w19–w34 · Mức 1, w1–w34 · Mức 1, “Tiếng nào có âm/vần…?” (v1_pick), w1–w34 · Mức 1, v1_pick, w2, w13… · Mức 1, “Tiếng … có vần gì?” (v1_which), w2–w16 · Mức 1, “Ghép: … = ?” (v1_build), t23 · Mức 1, nhớ bảng số (y23Tram), t12 · Mức 1, ba phép tính cùng ba số (y12Nha), t7, t8 · Mức 3, ghép, cắt, gấp hình, t7, t8 · đồ vật có dạng hình gì, t34 · Mức 3, giờ nào hợp lí, t34 · Mức 2, nối việc với giờ, t34 Mức 2, t36 Mức 1 · việc buổi sáng, buổi tối, w2–w34 · Mức 2, 3, chạm các tiếng có âm, vần (chamTieng), w8–w16, w21–w26 · xếp tiếng vào nhóm vần (xepNhom), w8–w16 · Mức 2, nối phép ghép với tiếng (phanTich), w4–w16 · Mức 2, nối hai tiếng thành từ (ghepTu), w19–w34 · Mức 1, “Tiếng nào có vần…?” (chonVan), w21, w24, w34 · Mức 1, chạm tiếng có vần trong câu (chamVan), w32, w33 · điền tiếng còn thiếu, w32 · Mức 1, chọn tiếng còn thiếu | “Tiếng nào có âm o?” đáp án “có”; “Tiếng nào có vần ong?” đáp án “ong”; “Ghép: yêu = ?” đáp án “yêu”; “Tiếng ô có vần gì?” đáp án “ô” | đổi phần sau của câu |
| Lớp 1 | lop1.html, muc-l1.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 45 | w14, w16 · Mức 1, v1_pick, t14 · mặt khối vẽ ra hình gì, t26, t27 · ước lượng độ dài, t34 · Mức 3, giờ nào hợp lí, w7 · bài đọc Sân nhà bà, w21 · bài đọc Anh trai của Bống, w29 · bài đọc Nói thật, w32 · bài đọc Cái bóng của em, w33 · bài đọc Buổi trưa ở quê, w20–w34 · nối nửa đầu với nửa cuối câu, w29 · nối nửa đầu với nửa cuối câu, w14 · bài đọc hè đi biển, t25 · Mức 1, 2, cái nào cao nhất, xếp thấp đến cao, w20–w34 · nối từ với nghĩa | “Từ nào có vần uât?” chỉ đáp án “nghệ thuật” có hai tiếng, ba phương án kia một tiếng | đổi lời nghĩa, không còn chữ trùng |
| Lớp 1 | lop1.html, muc-l1.js | Đáp án dài hoặc ngắn hẳn | 7 | w12–w16 · Mức 1, v1_which, w8, w14–w16 · Mức 1, v1_listen, w12, w14, w16 · Mức 1, v1_build, t27 · vật dài hơn hay ngắn hơn 10 cm, t26 · Mức 2, đo bằng gì tiện nhất, t29, t31 · Mức 3, bạn tính sai ở đâu | “Tiếng thuyền có vần gì?”: oi, ô, ui, uyên: đáp án dài hẳn (93/100 lần) | rút gọn đáp án |
| Lớp 1 | muc-l1.js | Dòng này in sẵn đáp số dòng kia | 1 | t21 · Mức 1, đếm bó que (y21Que) | dòng dưới in “7 chục viết là …”, lộ số 7 phải điền ở dòng trên | bỏ số chục ở dòng dưới |
| Lớp 2 và tệp chung | muc-l2.js, muc-l2b.js, muc-l2c.js | Dòng này in sẵn đáp số dòng kia | 56 | t29·M3·0 bé ngủ mấy giờ, t29·M3·1, t30·M3·2, t31·M3·1, t33·M3·0, t33·M3·1 tính ngược, t34·M3·1, t35·M3·1, t35·M3·2, t37·M2·0, t37 dạng nhóm vật, t37·M3·1, t39·M3·0, t41·M2·2, t43, t36, t55·M3·0, t65·M3·0, t34·M3·4, t7·M2·2 cộng cho đủ 10, t11·M2·2 trừ cho còn 10, t8 và 30 mã nữa | Dòng dưới in sẵn đáp số dòng trên: “đến 12 giờ đêm: ▢ giờ” rồi “4 + 5 = ▢” | Chỗ dùng lại đáp số dòng trên cũng để ô trống cho bé điền (như dạng “{p} : 2 = {k}” đã có) |
| Lớp 2 và tệp chung | muc.js, muc-tv.js, lop2.html, giang-tv2.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 50 | Mức 1, 2, 3 Tiếng Việt, Mức 2, 3, Mức 1, Mức 2, 3 lớp 2, 3, bài đọc s14 câu 1, vốn từ, bài giảng c/k, bài giảng g/gh, bài giảng ng/ngh, bài giảng ch/tr, bài giảng tr/ch, bài giảng v/d, bài giảng d/gi, bài giảng r/d/gi, bài giảng s/x, bài giảng l/n, bài giảng hoi/nga, bài giảng an/ang, bài giảng ăn/ăng, bài giảng ân/âng, bài giảng en/eng, bài giảng iu/ưu và 22 mã nữa | Chữ cần tìm in sẵn trong lời đề hoặc trong tên vần: “Chạm vào từ viết sai (ăn/ăng): Em ăng cơm…”, “(iu/ưu): …kết quả iu tú”, “chính tả (in/inh): …viết chín tả”, “(dấu hỏi/dấu ngã): Bạn Lan… | Thay từ ấy trong bảng (lời nhắc) bằng từ khác cùng vần, câu thử giữ nguyên |
| Lớp 2 và tệp chung | muc-tv.js, lop2.html, muc-tv2.js, muc-l2c.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 12 | Mức 1 lớp 2, 3, bài đọc s6 câu 2, bài đọc s8 câu 4, bài đọc s20 câu 1, bài đọc s28 câu 2, bài đọc p1 câu 1, bài đọc s9 câu 7, t29·M1 nối việc với giờ, t46, vốn từ | Từ viết sai trùng tên vần hoặc chữ đúng in sẵn trong lời đề: “Chạm vào từ viết sai (iên/yên/uyên): Bé nằm iên…”, “(oanh/oach): Chim oach…”, “Chị viếc thư” (đề có chữ “viết”), “cam đã chính… | Viết lại phương án sai cho dài ngang, cùng kiểu, vẫn sai theo bài |
| Lớp 2 và tệp chung | lop-chung.js, muc-l2c.js, muc-l2b.js, muc-l2.js, lop2.html | Đáp án luôn ở một hạng, một chỗ | 13 | t3, t1·M3·7, t50·M3·2, t53·M3·2, t29·M2·4, t17·M2·5 bể cá nhỏ khoảng bao nhiêu, w2 tìm từ chỉ hoạt động | Có lần chỉ phương án đúng chứa chữ “trừ” của lời đề: “Trong phép trừ 92 − 31 = 61, số 92 gọi là gì?” A Số bị trừ, B Số hạng, C Tổng, D Hiệu | Hỏi ngẫu nhiên một trong ba bạn; lời giải nêu bạn ít nhất, ở giữa, nhiều nhất |
| Lớp 2 và tệp chung | lop2.html, muc-l2b.js, muc-l2c.js | Đáp án dài hoặc ngắn hẳn | 54 | bài đọc s1 câu 3, bài đọc s1 câu 4, bài đọc s2 câu 2, bài đọc s2 câu 4, bài đọc s2 câu 5, bài đọc s4 câu 3, bài đọc s6 câu 4, bài đọc s7 câu 1, bài đọc s7 câu 4, bài đọc s7 câu 5, bài đọc s8 câu 1, bài đọc s8 câu 2, bài đọc s9 câu 5, bài đọc i1 câu 1, bài đọc i1 câu 4, bài đọc i2 câu 1, bài đọc i2 câu 2, bài đọc i2 câu 4, bài đọc i3 câu 4, bài đọc i5 câu 4, bài đọc i6 câu 1, bài đọc i6 câu 3 và 28 mã nữa | Đáp án đúng dài hẳn nên không đọc bài cũng đoán được | Viết lại phương án sai cho dài ngang, cùng kiểu, vẫn sai theo bài |
| Lớp 3 | muc-l3.js, muc-l3b.js | Dòng này in sẵn đáp số dòng kia | 30 | t37·Mức 3, t38·Mức 3, t39·Mức 3, t36·Mức 3, t41·Mức 3, t43·Mức 3, t36, t3·Mức 3, Mức 3 các bài bảng nhân, t13·Mức 3, Mức 3 các bài nhân, t25, t28, t33·Mức 3, t1 và bài ôn bảng nhân·Mức 1, t25·Mức 1, t50·Mức 1 | Dòng dưới in sẵn đáp số của dòng trên: Mỗi xe có 564 : 2 = ▢ ⏎ Mỗi thùng có: 282 : 3 | Đổi số in sẵn thành ô trống để bé điền kết quả dòng trên. Mã câu của dạng này ghép từ các dòng nên đổi theo. |
| Lớp 3 | muc-l3.js, muc-l3b.js, lop3.html | Đáp án dài hoặc ngắn hẳn | 14 | w16·Mức 3, t33·Mức 2, Bài đọc | Phương án đúng luôn dài nhất, phương án sai cụt nghĩa. | Kéo dài phương án sai cho ngang tầm. |
| Lớp 3 | muc-l3b.js, lop3.html, muc-tv3.js, giang-tv3.js, giang-l3.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 26 | t30·Mức 2, t1·Mức 2 và bài có số liền trước, w6 nhà trường, w6 nhà trường·từ cùng chủ điểm, w4 mùa hè·từ cùng chủ điểm, w29 đất nước·từ cùng chủ điểm, w22 núi rừng·từ cùng chủ điểm, w13, t45, Bài đọc, w21, Bài giảng Từ có nghĩa giống nhau, t47 bài giảng chữ số La Mã | Hai dòng ngẫu nhiên có lúc là phép đổi ngược của nhau: “5 cm = ▢ mm ⏎ 50 mm = ▢ cm”. | Thay từ trùng với tên nhóm bằng từ khác cùng chủ điểm. |
| Lớp 3 | muc-l3b.js, lop3.html | Đáp án luôn ở một hạng, một chỗ | 2 | t57, w2 | Số chia bên trái hầu như luôn bé hơn nên đáp án gần như luôn là dấu > (76/100). | Đổi ngẫu nhiên hai vế. |
| Lớp 3 | lop3.html, muc-tv3.js, muc-l3b.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 121 | w15·Mức 1, w20, w13, Bài đọc, t34·Mức 1, w3, w3·Mức 1, w4·Mức 1, w6·Mức 1, w8·Mức 1, w13·Mức 1, w19·Mức 1, w22·Mức 1, w26·Mức 1, w31·Mức 1, w29·Mức 1, w33, w7, w4, w14·Mức 1 | Vế nối chứa sẵn chữ của vế kia: thợ may, may quần áo. | Nói lại bằng từ khác, nghĩa giữ nguyên. |
| Lớp 3 | lop3.html, muc-tv3.js | Phương án sai loại trừ ngay được | 4 | w20, Bài đọc, w33 | Hỏi từ chỉ đặc điểm mà phương án sai là bố, đỉnh, đất nước nên loại được ngay. | Phương án sai lấy cùng loại từ. |
| Lớp 5 | muc-l5.js | Dòng này in sẵn đáp số dòng kia | 9 | t1·M3·4 b1_vietThem, t10·M2·0 b10_honSo, t23·M3·5 b23_nham, t36·M3·4 b36_haiLop, t41·M3·4, t58·M2·2 b58_chiaDoi, t58·M1·4 a58_chia, t17·M1·5 a17_o | Dòng dưới in “: 9 =”, đúng số lần hơn phải điền ở dòng trên. | Giữ nguyên ý và đáp án, chỉ bỏ chỗ lộ. |
| Lớp 5 | muc-l5.js | Đáp án luôn ở một hạng, một chỗ | 2 | t36·M3·4 b36_haiLop | In sẵn số và câu “bạn … cao hơn” lộ luôn dấu cần điền. | Câu kết luận chuyển xuống lời giải. |
| Lớp 5 | muc-l5.js, lop5.html, giang-l5.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 168 | t17·M2·6, t17·M1·3, t63·M1·4, t32·M2·4, t25·M2·3, t50·M1·6, dt_thay2, dn_*, dn_noi, dn_nhom, dn_nhieu, m1_dnDoi, m1_dnThem, dg_noi, dp_tac, m1_dtHoi, m1_ktDien, m1_lkLa1, m1_lkLa2, m1_lkLa3, TN5, VSS và 12 mã nữa | Hai vế cần nối (hay tên nhóm) trùng chữ, không cần hiểu cũng nối được. | Giữ nguyên ý và đáp án, chỉ bỏ chỗ lộ. |
| Lớp 5 | muc-l5.js | Đáp án dài hoặc ngắn hẳn | 13 | tl_co, m1_gnChu | Câu có tính từ luôn dài hơn hẳn câu không có. | Giữ nguyên ý và đáp án, chỉ bỏ chỗ lộ. |
| Lớp 5 | muc-l5.js | Phương án sai loại trừ ngay được | 29 | dt_sua, dp_dien, nv_gop, lk_cho | Phương án sai vô lí, đọc lên là loại được ngay. | Giữ nguyên ý và đáp án, chỉ bỏ chỗ lộ. |
| Lớp 5 | muc-l5.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 27 | TN5, VYK, TU5, m1_ktDien, m1_l2Dien | Đổi tiếng ẩn nên đổi hai tiếng nhiễu. | Giữ nguyên ý và đáp án, chỉ bỏ chỗ lộ. |
| Lớp 6 | lop6.html, muc-l6c.js, muc-l6.js, giang-l6.js, giang-v6.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 36 | t1·câu 4, t42·câu sinh, v2t·câu 4, v4w·câu 7, v4d·câu 7, v4w·câu 3, v5d·câu 9, v6t·câu 4, v7t·câu 10, v2d·phân nhóm chi tiết, v3t·Mức 2, 3, v3t·Mức 2, v6d·Mức 3 nối chi tiết với ý nghĩa, v6t·Mức 2, 3 chọn thành ngữ hợp nghĩa, v6t·nối thành ngữ với nghĩa, v7d·chi tiết nói về nhân vật nào, v7t·đoán nghĩa từ in đậm, v7t·Mức 2, 3 gõ tiếng còn thiếu, v8d·phân nhóm chi tiết, v9d·phân nhóm chi tiết theo văn bản, v10w·Mức 2 bằng chứng cho ý kiến nào, bài giảng t38·câu thử và 1 mã nữa | đề liệt kê sẵn đúng 6 chữ khác nhau, chỉ việc đếm | bỏ chữ trùng |
| Lớp 6 | lop6.html | Đáp án dài hoặc ngắn hẳn | 4 | t21·câu 3, t38·câu 3, t38·câu 6, t41·câu 1 | đáp án dài gấp đôi các phương án khác | viết gọn, nghĩa không đổi |
| Lớp 6 | lop6.html, muc-l6b.js | Đáp án luôn ở một hạng, một chỗ | 7 | t4·câu sinh, t8·câu sinh, t12·câu sinh, t7·Mức 3, t30·Mức 3 | đáp án luôn là số bé thứ hai (94/100 lần) | phương án sai lúc lớn hơn, lúc bé hơn |
| Lớp 6 | lop6.html, muc-l6c.js, muc-l6.js, giang-v6.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 80 | v1w·câu 2, v1w·câu 6, v2d·câu 3, v4d·câu 1, v5w·câu 15, v6t·câu 2, v7t·câu 3, v8t·câu 9, v9d·câu 2, v1d·Mức 3 phân nhóm văn bản, v2d·Mức 3, v2d·phân nhóm chi tiết, v2w·nối ca dao, v3d·Mức 3 phân nhóm chi tiết, v3w·Lời nói hay hành động, v3w·nối câu đơn giản với câu giàu hình ảnh, v4d·phân nhóm ca dao, v4d·Mức 2, v4d·Mức 3 phẩm chất cây tre, v4d·Mức 3, v4t·nối hoán dụ với người được gọi, v4t·Mức 2 nối hoán dụ với người được gọi và 22 mã nữa | chỉ đáp án có chữ “trải nghiệm” của đề | bỏ chữ trùng |
| Lớp 6 | muc-l6c.js | Phương án sai loại trừ ngay được | 1 | v8d·phân nhóm chi tiết | chép tên nhóm “Hai loại khác biệt” | bỏ chữ trùng |
| Lớp 7 | muc-v7.js, lop7.html, giang-v7.js, muc-l7.js | Đáp án dài hoặc ngắn hẳn | 233 | w2·M1·0, w2·M2·4, w3·M1·0, w3·M2·1, w3·M3·1, w3·M3·4, w4·M3·7, w5·M1·0, w5·M3·1, w5·M3·4, w6·M1·0, w6·M2·4, w6·M3·4, w8·M1·0, w8·M2·0, w8·M2·1, w8·M3·0, w8·M3·4, w9·M1·0, w9·M2·3, w9·M2·4, w9·M3·0 và 84 mã nữa | đáp án đúng dài hẳn (40 chữ cái, sai dài nhất 30), chọn câu dài là trúng | kéo dài một phương án sai cho ngang tầm |
| Lớp 7 | lop7.html, muc-v7.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 43 | w4·M1·B2K, w5·M1, w5·M2, w7·M2, w25·M1, w25·M3, w28·M1, w7·M1, w8·M1, w31·M3, w28·M3, w22·M3, w16·M2, w25·M2, w20·M2, w21·M2, w26·M2, w14·M3, w19·M1, w13·M2 | “Thơ bốn chữ là thể thơ mỗi dòng có mấy chữ?”: đáp án nằm ngay trong đề | bỏ chữ trùng |
| Lớp 7 | muc-v7.js, lop7.html, giang-v7.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 48 | w6·M1, w7·M1·B3K, w24·M1, w30·M1, w28·M1, w12·M1, w13·M1, w15·M2, w20·M1, w22·M1·B7K, w23·M1, w27·M1, w29·M1, w29·M2, w29·M3, w5·M2, w5·M3, w6·M3, w9·M1, w7·M1, w22·M1, w31·M1 và 10 mã nữa | “thơ bốn chữ” → “Bốn tiếng” | viết lại đáp án đúng, không lặp chữ của đề |
| Lớp 7 | muc-l7.js | Dòng này in sẵn đáp số dòng kia | 66 | t6·M3, t8·M2, t8·M3, t9·M3, t10·M3, t12·M2, t12·M3, t13·M3, t15·M3, t16·M2, t16·M3, t17·M3, t18·M2, t18·M3, t19·M2, t19·M3, t20·M2, t20·M3, t21·M2, t21·M3, t32·M3, t34·M2 và 4 mã nữa | dòng dưới in sẵn đáp số của dòng trên | gọi tên góc, tên đại lượng thay cho con số đã tính |
| Toán nâng cao | tnc-goc.js, tnc-l3.js, tnc-l1.js, giang-tnc2.js | Đáp án luôn ở một hạng, một chỗ | 24 | w_clock·M1 (lớp 2), w_clock·M2 (lớp 2), w_clock·M3 (lớp 2), w_clock2·M1 (lớp 2), w_clock2·M2 (lớp 2), w_clock2·M3 (lớp 2), n3_thuoc·M1 (lớp 3), n3_thuoc·M2 (lớp 3), n3_gio·M2 (lớp 3), n3_gio·M3 (lớp 3), t6_fadd·M1 (lớp 6), t6_fadd·M3 (lớp 6), t6_dec·M2 (lớp 6), t6_dec·M3 (lớp 6), t6_prob·M2 (lớp 6), t6_prob·M3 (lớp 6), l_colors·M1–M3 (lớp 2), l_colors·M1–M3, lời giải (lớp 2), h1_loai·M1 (lớp 1), h1_loai·M1, khai biến (lớp 1), n_plus8·M1–M3 (lớp 2), n_plus8, lời đề (lớp 2) và 2 mã nữa | Đáp án luôn đứng cùng một hạng khi xếp 4 phương án từ bé đến lớn, chọn theo hạng là trúng 100%: luôn là giờ sớm thứ hai (vd *9 giờ 10*; 9 giờ; 9 giờ 20; 10 giờ 10). | Bốc ngẫu nhiên các phương án sai ở cả hai phía của đáp án, hạng của đáp án đổi theo câu. |
| Toán nâng cao | tnc-l7.js, tnc-l1.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 2 | n7_truonghop·M1, cạnh cạnh cạnh (lớp 7), h1_chan·M1 (lớp 1) | Hỏi điều kiện cho “cạnh, cạnh, cạnh” mà chỉ một phương án là cạnh, ba phương án kia đều là góc: không cần nhìn tam giác cũng chọn được. | Thay hai phương án góc bằng hai cặp cạnh ghép sai đỉnh tương ứng. |
| Toán nâng cao | tnc-l5.js, tnc-l7.js | Dòng này in sẵn đáp số dòng kia | 11 | n5_xep·M3 từng bước (lớp 5), n5_gop·M3 từng bước (lớp 5), n5_dich·M2 phép cộng, từng bước (lớp 5), n5_dich·M2 phép trừ, từng bước (lớp 5), n5_dich·M3 từng bước (lớp 5), n7_tang·M2 từng bước (lớp 7), n7_tang·M3 từng bước (lớp 7), n7_tdx·M2 từng bước, dòng 2 (lớp 7), n7_tdx·M2 từng bước, dòng 3 (lớp 7), n7_tuanhoan·M3 từng bước (lớp 7), n7_psnguyen·M2 từng bước (lớp 7) | Dòng dưới in sẵn đáp số của dòng trên, 100% số câu: “đều thiếu: [3] bạn” rồi “Nếu thêm 3 bạn thì có”. | Nói bằng lời, không in số vừa hỏi. |
| Mầm non | mamnon.html | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 4 | Truyện cổ tích·2 của 50 truyện (bảng chọn câu kể), Truyện cổ tích·2 (mã chọn câu kể), Con còn nhớ không?·truyện cổ tích, Tập tô, lượt nhớ lại cách viết | Câu 2 đọc to một câu kể chứa luôn đáp án câu 3, 4 hoặc 5 của cùng lượt. Ví dụ Chú mèo đi hia: câu 2 đọc “mang làm quà dâng nhà vua”, câu 3 hỏi “Mèo mang quà đến cho ai?” | Bảng chọn câu kể khác của chính truyện đó, đã xem tranh từng truyện cho khớp |
| Mầm non | mamnon.html | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 123 | te1·2, te6·5, te7·6, te8·1, te8·4, te8·5, te10·4, te15·6, mx4·5, mx8·2, mx10·1, mx10·2, mx15·3, mx16·4, cv11·5, cv13·2, cv17·1, cv17·4, nt1·1, nt2·1, nt4·1, nt4·2 và 94 mã nữa | “Trước Tết, mọi người làm gì cho nhà đẹp?” → “dọn dẹp nhà cửa”: chỉ đáp án đúng lặp lại chữ của lời đề | Đổi chữ dưới hình cho hết lặp |
| Vua tiếng Việt | vuatv-data.js | Phương án sai loại trừ ngay được | 49 | 1:572, 1:636, 1:637, 1:638, 1:641, 1:642, 1:643, 1:646, 1:647, 1:652, 1:653, 1:656, 1:657, 1:658, 1:659, 1:662, 1:663, 1:665, 1:666, 1:667, 1:668, 1:670 và 27 mã nữa | “Chị ngã em ___.”: ba phương án sai (bay, hát, ngủ) vô nghĩa trong câu, chỉ còn một lựa chọn | Đổi phương án sai cho cùng kiểu, cùng độ dài, ghép vào câu nghe được |
| Vua tiếng Việt | vuatv-data.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 4 | 2:520, 3:512, 3:540, 3:580 | “Trâu ơi ta bảo trâu này, trâu ra ngoài ruộng trâu cày với ___.”: chỉ đáp án “ta” lặp chữ của câu, hoặc phương án sai lạc hẳn | Đổi phương án sai cho cùng kiểu, cùng độ dài, ghép vào câu nghe được |
| Lịch sử | lichsu.html, lichsu-data.js, lichsu-dk.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 19 | màn câu hỏi (mọi bài, mọi lớp, người lớn), p03b2:11, p09b2:10, p12b1:9, p16b2:5, dk:c1:47, dk:f:17 | dòng tiêu đề trên câu hỏi in tên bài, tên giai đoạn, chính là đáp án: bài “Các Vua Hùng dựng nước Văn Lang” hỏi “Nhà nước đầu tiên tên là gì?”; Đại khảo “Đại Việt Lý – Trần – Hồ – Lê sơ”… | thay phương án sai cùng loại, có thật mà vẫn sai |
| Lịch sử | lichsu-data.js, lichsu-dk.js, lichsu-nl.js | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 163 | p01b1:3, p01b1:13, p01b3:11, p02b1:0, p02b2:2, p02b3:1, p02b4:9, p03b2:5, p04b1:4, p04b1:6, p04b3:8, p05b1:1, p05b1:5, p05b2:6, p05b2:8, p05b3:0, p05b3:3, p05b3:6, p05b3:8, p05b3:13, p06b1:8, p06b1:9 và 81 mã nữa | đáp án nhắc lại chữ của đề (“Hùng Vương” → Các Vua Hùng) | thay phương án sai cùng loại, có thật mà vẫn sai |
| Lịch sử | lichsu-data.js, lichsu-dk.js, lichsu-nl.js | Chỉ đáp án có dấu phẩy, kiểu hai ý | 168 | p01b1:14, p01b2:5, p01b3:5, p01b3:13, p02b1:7, p02b1:11, p02b2:0, p02b2:7, p02b3:6, p02b4:2, p02b4:10, p02b4:11, p03b1:6, p03b2:9, p04b3:11, p04b3:12, p04b3:13, p05b1:12, p05b1:14, p05b2:4, p05b2:15, p05b3:14 và 99 mã nữa | chỉ đáp án có dấu phẩy, kiểu hai ý (cả tệp 122 câu như vậy, chọn theo dấu phẩy là trúng) | viết lại đáp án cho gọn, cùng kiểu với phương án sai |
| Lịch sử | lichsu-data.js, lichsu-dk.js | Phương án sai loại trừ ngay được | 177 | p04b1:13, p05b1:0, p05b3:2, p06b1:1, p06b2:7, p06b2:9, p07b2:0, p07b3:5, p07b3:9, p08b1:17, p09b1:8, p10b1:1, p11b1:20, p12b1:8, p12b2:1, p12b2:10, p12b3:9, p13b1:0, p13b1:2, p13b1:8, p13b1:14, p13b2:0 và 64 mã nữa | phương án sai vô lí hoặc khác hẳn loại, loại trừ ngay không cần học bài (Chuột Mickey, ô tô) | thay phương án sai cùng loại, có thật mà vẫn sai |
| Tủ sách | tusach/*.json | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 168 | ae18·2, ae24·1, ae27·1, an01·2, an01·4, an03·3, an06·0, an10·2, an13·4, cv05·2, cv06·0, dd02·3, dd05·3, dd10·3, dh03·4, dh08·0, hp12·4, hp17·3, hp29·1, hp37·1, hp38·5, hp44·4 và 146 mã nữa | chỉ đáp án “Dụ Gà xuống” lặp chữ của lời đề (gà): “Cáo khen giọng Gà để làm gì?” | đổi chữ của đáp án, nghĩa giữ nguyên |
| Tủ sách | tusach/*.json | Đáp án luôn ở một hạng, một chỗ | 17 | hp18·2, tg13·0, cv07·2, nv10·3, tk09·2, que12·3, tx11·1, pt15·3, pt41·3, tme15·3, po16·4, po78·1, oz63·2, nd32·2, pp0109·3, pp1302·3, pp1304·4 | lời đề nói luôn “Hoạ Mi đã chết để làm nên bông hồng”, đáp án là Hoạ Mi | nói tránh chữ ấy trong lời đề |
| Tủ sách | tusach/*.json | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 9 | hp36·2, kv2306·4, po19·0, po31·2, pt53·0, que09·0, tho03·3, tk11·1, tt01·5 | lời đề kể “Hans cho mãi, ông Chủ chỉ nhận”, đáp án “phải có cho và nhận” | đổi lời đề cho hết lộ |
| Tủ sách | tusach/*.json | Phương án sai loại trừ ngay được | 32 | cv08·0, cv08·2, cv09·2, cv10·1, cv10·3, cv11·2, cv12·0, cv14·3, cv15·1, cv15·2, tn01·0, tn01·2, tn01·3, tn03·0, tn05·3, tn06·2, tn06·3, tn12·2, tn13·2, tn15·1, nv01·2, nv03·0 và 10 mã nữa | hai phương án sai vô lí nên không đọc cũng chọn được: “Cho mát” đúng, còn lại “Để bay”, “Để ngủ” | thay bằng phương án cùng loại, vẫn sai rõ theo bài đọc |
| Tủ sách | tusach/*.json | Đáp án dài hoặc ngắn hẳn | 1 | cv12·1 | hai phương án sai vô lí nên không đọc cũng chọn được: “Chân sau dài và khoẻ” đúng, còn lại “Vì thỏ có cánh”, “Vì thỏ đi giày” | thay bằng phương án cùng loại, vẫn sai rõ theo bài đọc |
| Tủ sách | tusach/*.json, tusach.html | Thẻ xếp thứ tự ghi sẵn thứ tự, hoặc in đáp án câu sau | 8 | ck11·x1, oz110·x0, oz19·x0, nd82·x0, lc01·x0, lc08·x0, buildTest, mọi sách q:1, buildTest, sách ck, lc | thẻ xếp thứ tự ghi sẵn thứ tự: “Quả thứ nhất chát quá”, “Quả thứ hai cứng quá”, “Quả thứ ba có sữa trắng ngọt thơm” | bỏ chữ chỉ thứ tự/mốc thời gian |
| Tiếng Anh người lớn | nl-nangcao.json, nl-hoc.json, nl-np/*.json | Đáp án dài hoặc ngắn hẳn | 188 | c03·4, c04·3, c09·7, c02·1, b04·6, c32·8, c09·3, c30·7, c21·4, e19·8, c10·7, c07·4, c31·4, c02·4, c28·7, c10·3, c27·9, b14·6, d03·7, b27·2, b32·3, b03·1 và 166 mã nữa | Đáp án đúng dài hẳn (49 ký tự, phương án sai dài nhất 18), chọn câu dài nhất là trúng | viết phương án sai dài ngang, vẫn sai rõ |
| Tiếng Anh người lớn | nl-nangcao.json, nl-hoc.json, nl-doc/*.json, nl-np/*.json | Chỉ đáp án trùng chữ với đề (hoặc hai vế nối trùng chữ) | 34 | e14·5, c13·4, f16·6, h11·2, h13·4, q02·1, v038·6, v050·6, v074·2, v090·3, Đọc hiểu r209·2, Đọc hiểu r228·2, i11·123, i11·124, i11·126, i11·127, i11·128, i11·130, i11·131, i11·132, i11·134, i11·135 và 12 mã nữa | Chỉ đáp án đúng lặp lại chữ của câu hỏi | đổi câu đã cho sang cách nói khác hoặc nghĩa tiếng Việt, phương án giữ nguyên. Đổi chữ câu hỏi nên mã băm trong Sổ câu sai của… |
| Tiếng Anh người lớn | nl-nangcao.json, nl-np/*.json, nl-hoc.json, words-nl.json, nl-sau.json, tuvung.html, nl-them.js | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 45 | b05·2, f06·7, f10·7, i05·17, t03·111, t03·118, t03·121, t03·180, t03·182, t06·150, t06·166, w10·161, w10·186, o07·145, o07·146, o07·147, o07·148, o07·149, o07·150, o07·151, o07·152, o07·153 và 23 mã nữa | Lời đề chứa sẵn đáp án “To go, please.” | thay bằng gợi nghĩa hoặc hai, ba lựa chọn, đáp án giữ nguyên. Đổi chữ câu hỏi nên mã băm trong Sổ câu sai của câu này đổi: ai… |
| Tiếng Anh người lớn | words-nl.json | Phương án sai loại trừ ngay được | 1 | từ số 2474 rid | Nghĩa kèm “loại bỏ (get rid of)” in sẵn chính từ phải nhớ | giữ gợi ý cụm nhưng bỏ chính từ đó |
| Tiếng Anh các con | tuvung.html | Đáp án nằm sẵn trong đề, tên bài, gợi ý | 4 | Câu nhìn nghĩa chọn từ, chỗ hiện nghĩa, Câu chọn cách viết đúng, chỗ hiện nghĩa, Câu nhìn nghĩa gõ từ, chỗ hiện nghĩa, Câu điền từ khi ôn tập | Câu có từ cần điền hai lần thì chỗ sau vẫn in, vd “Help! Help me, please!” | Che mọi chỗ có từ ấy |

## Bảng 2: chỗ chưa chắc, bố mẹ quyết

| # | Ứng dụng, mã | Vấn đề | Đề nghị |
|---|---|---|---|
| 1 | Mầm non, 167 câu Khám phá | Đã bỏ tên và loa dưới từng hình ở câu "Con chạm vào…". Nhìn khác trước một chút | Giữ như đã sửa. Muốn như cũ thì bỏ đoạn `if(/^(Con chạm vào…` trong `genKp` |
| 2 | Lớp 1, 2, 3, nút "👀" ở câu nghe | Đã ẩn khi máy có giọng đọc. Phòng khi máy có giọng mà loa tắt, con không còn đường xem chữ | Giữ như đã sửa |
| 3 | Lịch sử, màn câu hỏi | Đã giấu tên bài, tên giai đoạn tới khi trả lời xong | Giữ như đã sửa |
| 4 | Tủ sách, câu xếp thẻ | Đã đưa xuống cuối bài kiểm tra (chỉ đổi lúc hiện, không đổi trong tệp) | Giữ như đã sửa |
| 5 | Tiếng Anh người lớn (khoảng 40 câu ngữ pháp), lớp 7 (6 câu), vài dạng lớp 3 | Mã nhớ câu sinh từ lời đề, nên câu đổi lời được coi là câu mới; câu cũ trong Sổ câu sai có thể rơi ra | Chấp nhận, không ảnh hưởng sao, xu |
| 6 | `lop-chung.js` dòng 199 `toSpeech` (lỗi khác, chưa sửa) | Máy đọc phân số 1/5 thành "15", 2² thành "22", có lúc trùng đáp số (lớp 5 t38, t39; lớp 7 t4) | Sửa riêng: chèn "phần", "mũ" trước khi đọc |
| 7 | Lịch sử dk:c4:60 và p13b1:2 (nội dung) | Một nơi ghi Kim Đồng thuộc Đội Thiếu niên Tiền phong, một nơi coi đó là đáp án sai | Thống nhất: Đội Nhi đồng cứu quốc |
| 8 | Lịch sử dk:c3:70 (nội dung) | Đáp án "Đội Hoàng Sa (đội Bắc Hải)", mà bài p09b2 dạy là hai đội | Bỏ phần trong ngoặc |
| 9 | Học nâng cao f22 câu 3, f27 câu 3 (nội dung) | f22: đang làm gần mười năm mà đáp án ghi "đã từng làm"; f27: hỏi làm từ xa, bài nghe nói giờ linh hoạt | Viết lại đáp án f22, câu hỏi f27 |
| 10 | Ngữ pháp i05 câu 143, 144, 148, 158 (nội dung) | Câu "cùng nghĩa" thêm ý không có ở câu đã cho | Viết lại cho đúng nghĩa |
| 11 | Tiếng Anh, khoảng 20 từ mượn (taxi, pizza, piano, yoga…) | Nghĩa tiếng Việt có chính từ đó, nhìn nghĩa là biết | Để nguyên vì là từ dễ |
| 12 | Ngữ pháp dạng gõ từ, khoảng 335 câu | Đáp án là chính từ trong ngoặc, không phải chia ("can … (open)") | Để nguyên, đó là điều bài dạy |
| 13 | Ngữ pháp i11 câu 125, 129, 133, 137, 141 | Câu đúng chép nguyên câu đã cho | Soạn lại phương án sai |
| 14 | Tiếng Anh người lớn, 146 câu cùng nghĩa, 49 câu nghe | Đáp án còn dài hơn 1,35 đến 1,6 lần | Làm một đợt riêng nếu cần |
| 15 | Câu xếp chữ tiếng Anh; Vua tiếng Việt câu 10 | Thẻ đầu viết hoa, thẻ cuối có dấu chấm nên biết hai đầu câu | Giữ, đổi thì khó hơn hẳn và ảnh hưởng tỉ lệ đạt |
| 16 | Học nâng cao, khoảng 40 câu | Câu đúng trùng một câu mẫu vừa đọc ở trang bài học | Giữ, coi là ôn ngay |
| 17 | Lớp 5 w5, w11, w23 (viết tiếp, mở đoạn, kết đoạn) | Phương án sai khác chủ đề, nhìn chữ trùng là chọn được | Soạn thêm câu sai cùng chủ đề |
| 18 | Lớp 5 `dt_thay2`, nhóm từ biết ơn, nhớ ơn, mang ơn, hàm ơn | Đã đổi dạng nối sang chọn một đáp án; bốn từ có chữ "ơn" không dùng ở dạng nối nữa | Giữ như đã sửa |
| 19 | Lớp 7 w14, nối câu có từ địa phương | Hai câu có chữ chung nên dò chữ là nối được | Soạn lại 10 cặp theo cùng một khung câu |
| 20 | Tủ sách Peter Pan, Tiếng gọi nơi hoang dã, Sống thông minh | Câu Đúng/Sai có khoảng 60% là Sai | Lần sau soạn thêm câu Đúng |
| 21 | Tủ sách ck, Tìm chỗ sai | Đoạn tóm tắt ra trước giúp trả lời 15 câu Đúng/Sai phía sau | Giữ, dạng câu bố mẹ đã chốt |
| 22 | Khám phá, Tủ sách mầm non và lớp 1, Lịch sử mức 1 | Còn phương án sai ngây ngô ("Ong kêu gâu gâu"), câu cư xử có hai ý rõ là hư | Giữ, hợp tuổi |
| 23 | 11 sách chưa lên kệ (ad, dgv, gr, hvd, ng, nld, pino, rbs, sh, tlcc, tom) | Còn khoảng 20 câu chỉ đáp án lặp chữ của đề | Sửa khi đưa lên kệ |
| 24 | Toán nâng cao l_race, g_paths, l_count, t6_tri, t6_last, n7_nto | Đáp số lần nào cũng như nhau, làm lại là nhớ | Thêm biến thể khi rảnh |
| 25 | Toán nâng cao h1_hang M1; gợi ý của n3_doi, n5_capd | Tranh vẽ đủ cả hàng, đếm là ra; nút Gợi ý nhắc đúng đáp số bước 1 | Giữ, là mức cơ bản và phải bấm mới thấy |
| 26 | Lớp 1 t26 M1; lớp 2 t31, t27 M2; lớp 6 t42; Toán nâng cao h1_day, n6_sn4, t6_quick | Đáp số có sẵn trong đề, nhưng đó chính là ý hoặc mẹo cần học | Giữ |
| 27 | Bài giảng lớp 1, 2 (vần hiếm), lớp 3 (bảng nhân) | Câu thử nằm ngay dưới bảng có đáp án | Giữ, câu thử không tính sao |
| 28 | Lớp 2 bài đọc p2, p6, p8, s16, s21, s27, s30 | Tên bài đọc chứa đáp án câu 1 ("Chú lao công") | Giữ, hoặc soạn câu hỏi mới |
| 29 | Lớp 6 v6d câu 14, 17; t5, t33, t34, t38, t40 | Từ cần gõ có ở câu khác cùng bài; câu "chọn tất cả" lần nào cũng đúng 2 ô | Giữ |
| 30 | Truyện cổ tích tc73, tc87 câu 2; tc82 (nội dung) | Câu kể còn hé đáp án câu sau; tranh Aladdin lệch lời ở đoạn 1, 2 | Giữ, hoặc vẽ thêm tranh |

## Đã quét bao nhiêu

| Ứng dụng | Số câu quét trước khi sửa | Quét lại sau khi sửa |
|---|---|---|
| Lớp 1 | 202.305 câu, 2.024 dạng, 100 câu mỗi dạng | 202.308 |
| Lớp 2 | 251.400 câu, 2.514 dạng, 100 câu mỗi dạng | 251.400 |
| Lớp 3 | 276.056 câu, 2.761 dạng, 100 câu mỗi dạng | 276.067 |
| Lớp 5 | 211.565 câu, 2.118 dạng, 100 câu mỗi dạng | 211.578 |
| Lớp 6 | 153.569 câu (hết câu cố định, mỗi hàm sinh 100 câu) | quét lại các dạng đã sửa |
| Lớp 7 | 172.500 câu, 1.725 dạng, 100 câu mỗi dạng | 172.500 |
| Toán nâng cao | 178.490 câu, 441 dạng | 197.700 |
| Mầm non, Vua tiếng Việt | 17.870 câu, 62 dạng | quét lại các dạng đã sửa |
| Lịch sử | 1.276 câu cố định, đọc bằng mắt hết | 2.400 lượt sinh |
| Tủ sách | 11.994 câu cố định | 137.900 bài kiểm tra giả |
| Tiếng Anh người lớn | khoảng 118.000 câu | quét lại các dạng đã sửa |
| Tiếng Anh các con | 5.700 câu (Anh Phong, Thanh Nghị), 19 dạng, 150 câu mỗi dạng | 2.850 câu, thêm 1.520 câu ở bản cuối |

Quét lại không có câu nào làm hỏng mã, không có phương án trùng nhau. `kiemtra`: đạt trước cả 11 commit và ở commit cuối.

## Chưa kiểm được

- Chưa mở trên trình duyệt, iPad, điện thoại: máy này không có trình duyệt thử. Nên xem trước: mầm non Khám phá "Con chạm vào…", câu nghe lớp 1 đến 3, màn câu hỏi Lịch sử, Học từ sâu.
- Chưa nghe giọng đọc thật.
- Phương án mới do Duet soạn, chưa so SGK từng câu.

## Bên nhận cần chép ngược về nguồn

Các tệp này ghép từ nguồn ở dự án khác, không chép thì lần ghép sau mất bản sửa. Số dòng giữ nguyên nên chép theo dòng được.

- `cong-cu/soat-muc/` (tệp nào có nguồn ở đó): `giang-l5.js`, `giang-v7.js`, `muc-l1.js`, `muc-l2.js`, `muc-l2b.js`, `muc-l2c.js`, `muc-l3.js`, `muc-l3b.js`, `muc-l5.js`, `muc-l6.js`, `muc-l6b.js`, `muc-l6c.js`, `muc-l7.js`, `muc-tv.js`, `muc-tv2.js`, `muc-tv3.js`, `muc-v7.js`, `muc.js`.
- `cong-cu/tnc/`: `tnc-l5.js`, `tnc-l7.js`.
- `tu-sach/`: các tệp `tusach/*.json` đã đổi (ae, an, bt1, ck, cv1, dd, dh, hp, ht, kh, kv, lc, lh1, nd, nv1, oz, po, pp, pt, que1, ta, tg, tho, tk1, tme, tn1, tng, tt, tx1, vi, vn).
