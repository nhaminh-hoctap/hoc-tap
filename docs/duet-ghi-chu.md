# Soát độc lập Toán nâng cao và Tủ sách của Phong, Nghị (25/12/2026)

Nhánh `duet/soat-tnc-tusach`, tách từ `main` ở `f2e8ab7` (v358). Không đổi sao, xu, thưởng, cách lưu dữ liệu, thứ tự hay mã; không xoá câu nào. Phần truyện (`p`, `nhac`) giống hệt `main`.

| Phần | Số chỗ sửa | Trong đó nặng | Soát được |
|---|---|---|---|
| Toán nâng cao lớp 2 | 92 | 5 | Đủ 99 dạng, 293 cặp dạng và mức |
| Toán nâng cao lớp 6 | 65 | 5 | Đủ 63 dạng, 189 cặp dạng và mức |
| Tủ sách Phong | 105 | 6 | Đủ 9 quyển |
| Tủ sách Nghị | 196 | 18 | Đủ 13 quyển |

Bảng 2 có 19 dòng cần bố mẹ quyết. Bảng 3 có 55 chỗ nghi sai trong truyện.

## Đã thử thế nào

- **Giải lại độc lập:** mỗi dạng, mỗi mức chạy ít nhất 300 câu bằng node, ghép các phần xong lại chạy lại. Đáp án tính lại từ lời đề bằng chương trình riêng, không đọc đáp án của máy. Sau khi sửa: lớp 2 là 117.200 câu, lớp 6 là 97.200 câu, tất cả đều khớp. Không có dạng nào tính sai đáp số; lỗi nằm ở lời đề, ô điền bước, phương án và bài giảng.
- **Quét tự động sau khi ghép:** lớp 2 117.200 câu, lớp 6 75.600 câu. Không có NaN, undefined, số âm ở lớp 2, phân số chưa rút gọn hay phương án trùng.
- **Lớp 3, 5, 7** dùng chung `tnc-goc.js`: quét tự động 92.000, 96.000 và 99.600 câu, không phát sinh lỗi mới.
- **Tủ sách:** so bằng máy với `main`, chỉ `sai`, `xep`, `ds`, `vs`, `tk` thay đổi, số câu mỗi bài giữ nguyên.
- **`python3 -I tools/hoctap.py kiemtra`:** đạt trước mỗi commit.

Câu có đáp án đúng dài nhất, trước và sau khi sửa: ng 24 còn 7 trên 48; rbs 22 còn 9 trên 36; tom 21 còn 7 trên 42; ad 15 còn 9 trên 41; tt 28 còn 16 trên 79; dgv 18 còn 9 trên 47; pino 12 còn 6 trên 40. Không còn câu nào có đáp án đúng dài hẳn (hơn một phần tư và từ 6 chữ cái trở lên) so với phương án sai.

## Chưa kiểm được

- **Chưa chạy `trinhduyet`**, chưa xem hình vẽ và bài giảng trên iPad hay điện thoại: máy này không có Chromium. Hình mới chỉ đọc qua mã. Nên xem kĩ w_picto, g_dir (chữ trên hình đổi sang tiếng Việt), g_rope mức 3 (tới 5 nút) và g_rect mức 2.
- **Truyện lc và gl** chưa đối chiếu được với bản in. Một số chỗ ở Bảng 3 dựa vào hiểu biết chung, cột Căn cứ ghi rõ mức chắc.

## Bảng 1. Các chỗ đã sửa

Dòng có **[NẶNG]** là chỗ bé làm đúng mà bị chấm sai, hoặc đề không giải được. Số sau `sai`, `xep`, `ds`, `vs`, `tk` là vị trí câu trong bài, đếm từ 0. Nội dung cũ và mới xem bằng `git diff`.

### 1a. Toán nâng cao lớp 2

| Tệp | Dạng câu | Mức | Sửa gì | Vì sao |
|---|---|---|---|---|
| tnc-l2.js | n2_tron | 2 | Giới hạn hai số để tổng không quá 1000 (số thứ nhất đến 799) | Khoảng 1/4 số câu vượt 1000, ví dụ 899 + 342 = 1241; lớp 2 chỉ học đến 1000 |
| tnc-l2.js | n2_tron | 3 | Lời giải ghi riêng phần thừa, phần thiếu rồi tính, ví dụ 200 + 4 − 6 = 198 | Lời giải cũ hiện số âm, ví dụ “phần thêm bớt: -2”; lớp 2 chưa học số âm |
| tnc-goc.js | c_comp | 2 | Giới hạn số bị trừ không quá 1000 | Có câu vượt 1000, ví dụ 1003 − 98 |
| tnc-goc.js | n_special | 2, 3 | Đổi lời đề: luôn nêu số lớn trước, số bé sau | Khoảng một nửa số câu hỏi hiệu ngược, ví dụ “hiệu của số bé nhất có hai chữ số và số liền sau 26” (10 và 27) trong khi đáp án là 27 − 10 |
| tnc-goc.js | n_plus8 | tất cả | Lời đề mới: “Cộng thêm 6 vào từng số có một chữ số. Có bao nhiêu kết quả là số có hai chữ số?” Đáp án giữ nguyên | Câu cũ “lớn hơn một số có một chữ số đúng 6 đơn vị” đọc được hai nghĩa (hơn đúng 6 đơn vị, hoặc số có một chữ số đúng 6 đơn vị) |
| tnc-goc.js | c_consec | tất cả | Lời giải ghép đủ các cặp rồi cộng số ở giữa, ví dụ 28 + 28 + 14 = 70 | Lời giải cũ dùng “trung bình mỗi số” và 22 × 9, vượt lớp 2 và lệch cách giảng ghép đôi; dấu “…” sau khi đã hết cặp ở mức 1 |
| tnc-goc.js | n_hasdigit | tất cả | Dòng đầu lời giải viết bằng tiếng Việt: “Số nằm giữa 10 và 25 là các số từ 11 đến 24 (không lấy 10 và 25)”; chỉ nhắc “số 33 chỉ đếm một lần” khi số đó có trong dãy | Dòng cũ có chữ between nên bị lọc mất, bé không thấy vì sao không lấy hai đầu; nhắc cả số 11 khi dãy chỉ có 41, 51 |
| tnc-goc.js | n_value | 2 | Khi bốc trùng thì sinh lại câu cùng mức, không lấy câu mức 1 | Khoảng 13% câu Nâng cao lại là câu Cơ bản, ví dụ “Chữ số 2 trong số 926 có giá trị là bao nhiêu?” |
| tnc-goc.js | n_form | 3 | Khi bốc không hợp thì sinh lại câu cùng mức, không lấy câu mức 2 | Khoảng 13% câu HSG lại là câu Nâng cao, ví dụ “Dùng mỗi chữ số 0, 9, 5 đúng một lần, số bé nhất” |
| tnc-goc.js | n_digitcount | 2, 3 | Khi dãy bắt đầu từ 9, lời giải ghi “chỉ có số 9” | Lời giải cũ ghi “từ 9 đến 9 có 1 số” |
| giang-tnc2.js | cauto (n_digitcount) | bài giảng | Sửa lỗi hay gặp: “quên rằng mỗi số có hai chữ số phải viết 2 chữ số” | Câu cũ “số hai chữ số phải viết hai lần” là sai nghĩa |
| giang-tnc2.js | tinhnhanh (c_diffchange) | bài giảng | Thêm: số bị trừ là phần của An, số trừ là phần của Bình; Bình bị bớt thì An hơn nhiều hơn | Bài giảng thiếu trường hợp số trừ giảm, trong khi mức 2, 3 hỏi nhiều |
| giang-tnc2.js | tinhnhanh (n2_tron) | bài giảng | Thêm ví dụ 21 + 18 + 23 = 62 | Dạng HSG cộng nhiều số cùng gần một số tròn chưa được giảng |
| giang-tnc2.js | tinhnhanh (c_comp) | bài giảng | “chỉ thiếu 1 hoặc thừa 1” thành “chỉ thiếu hoặc thừa một ít” | Dạng câu có cả số 98 (thiếu 2) và các số gần 20 như 18, 23 |
| tnc-l2.js | **[NẶNG]** n2_dau | tất cả | Bỏ các câu mà tính từ trái sang phải ra số âm ở bước giữa | Khoảng 19–20% câu Nâng cao, HSG và 12% câu Cơ bản phải qua số âm, bé lớp 2 không tính được nên sẽ gạch bỏ đúng đáp án đúng. Ví dụ: 21 ☐ 24 ☐ 14 = 11, đáp án − + (21 − 24 không trừ được). |
| tnc-l2.js | n2_dau | tất cả | Câu mẹo trong lời giải: “kết quả bé hơn số đầu thì phải có dấu trừ; lớn hơn số đầu thì phải có dấu cộng” | Câu cũ “lớn hơn thì nhiều dấu cộng” sai trong nhiều trường hợp: 23 − 16 + 21 = 28 chỉ có một dấu cộng. |
| tnc-l2.js, giang-tnc2.js | n2_hon | bài giảng | “cho bạn k …” đổi thành “cho em trai k …” | Đọc được hai nghĩa: “Thảo cho bạn 4 con tem thì Thảo còn nhiều hơn An 18 con tem”, “bạn” có thể là An, khi đó số tem của An lúc đầu và lúc sau khác nhau. |
| tnc-goc.js | p_arith | 2 | Không ra dãy có hai bước nhảy bằng nhau | Khi hai bước bằng nhau (khoảng 9% câu) dãy thành cộng đều, dễ như mức Cơ bản, mà lời giải vẫn ghi “+3, +3, +3… (xen kẽ)”. Có thể gặp ở lớp 3, chỉ bớt loại câu này. |
| tnc-goc.js | p_cycle | tất cả | Lời giải chỉ ghi tên màu một lần | Trước đây hiện “là hạt thứ 1 của nhóm: vàng (vàng)” vì chữ tiếng Anh được dịch lại trùng. |
| tnc-goc.js | w_chain | 3 | Thêm đơn vị kg cạnh ô đáp án | Mức 1, 2 có kg cạnh ô, mức 3 cùng hỏi ki-lô-gam mà để trống. |
| tnc-goc.js | c_sumdiff2 | 3 | Phần hơn kém ở mức HSG luôn là số chẵn | Trước đây gặp số lẻ thì quay về câu mức Nâng cao, nên khoảng một nửa số câu HSG giống hệt mức Nâng cao. Khoảng số không đổi. |
| tnc-goc.js | w_give2 | 1, 2 | Lời giải: “Thử:” đổi thành “Thử với số ví dụ:” | Dòng thử dùng số tự chọn (Hoa có 39, An có 20) không có trong đề, bé dễ tưởng là số của đề. |
| giang-tnc2.js | timso, c_magic | bài giảng | Ví dụ đổi sang bảng 8 3 _ / _ 5 _ / x 7 _, phải tìm ô góc trên bên phải trước rồi mới ra x = 6 | Bảng cũ cho sẵn đường chéo 8, 5, x nên chỉ cần một bước. Câu luyện ở cả ba mức luôn phải tìm một ô trung gian trước. |
| giang-tnc2.js | timso, c_sumdiff2 | bài giảng | Thêm vào mẹo cách làm khi đề nói “cho 4 viên thì bằng nhau” | Đây là kiểu câu HSG của c_sumdiff2, bài giảng chưa có. |
| giang-tnc2.js | quyluat, p_arith | bài giảng | Thêm mẹo tìm số thứ 10 của dãy | Khoảng nửa số câu HSG hỏi “số thứ 10, 12, 15 là số nào”, bài giảng chưa có. |
| giang-tnc2.js | quyluat, p_mult và TIP | bài giảng | Thêm một câu về “một nửa thì chia đôi dần” | Khoảng nửa số câu Cơ bản là chuyện mỗi tuần dùng một nửa tuần trước, bài giảng và gợi ý chỉ nói gấp đôi. |
| giang-tnc2.js | quyluat, p_letters | bài giảng | Thêm mẹo dãy chữ nhảy xen kẽ +1, +2 | Mọi câu HSG là dãy xen kẽ, bài giảng chỉ có dãy nhảy đều. |
| giang-tnc2.js | honkem, w_give2 | bài giảng | Thêm vào mẹo cách làm khi biết tổng của hai bạn | Mọi câu HSG cho tổng và hỏi lúc đầu một bạn có bao nhiêu, bài giảng chưa có. |
| giang-tnc2.js | honkem, w_ratio | bài giảng | Thêm mẹo “thêm mấy cúc thì mới gấp mấy lần” | Mọi câu HSG là kiểu này, bài giảng chưa có. |
| tnc-goc.js | **[NẶNG]** w_clock | 2 | “Phải có mặt trước 1 giờ/nửa giờ” → “Phải đến nơi sớm 1 giờ/nửa giờ” | Hai nghĩa: “Buổi diễu hành bắt đầu lúc 11 giờ. Phải có mặt trước 1 giờ” đọc thành phải có mặt trước lúc 1 giờ. |
| tnc-l2.js | **[NẶNG]** n2_do | 2 | Khi số dm bằng đúng số m × 10 thì cộng thêm 5 dm | Khoảng 1% số câu hai dây bằng nhau, ví dụ 5 m và 50 dm, mà vẫn hỏi “dây nào dài hơn, dài hơn bao nhiêu” (đáp án 0). |
| tnc-goc.js | w_units | 3 | Đổi câu “3 lít + 600 ml = ? ml” thành: bình có 1 lít nước, rót ra hai cốc … ml, còn lại bao nhiêu ml. Đáp án 200–800 | Mọi câu cũ có đáp án 2100–5900, trong khi lớp 2 chỉ học đến 1000. |
| tnc-goc.js | m_pack | 3 | Số kẹo giảm từ 301–1203 xuống 34–123 | Câu cũ có số trên 1000 (tới 1203) và phải chia số có ba chữ số cho 3, 4 (829 viên, gói 4 viên): lớp 2 chưa làm được, bài giảng cũng không dạy. |
| tnc-goc.js | w_cal | 2, 3 | Xáo thứ tự các phương án sai trước khi lấy 3 phương án | Phương án sai luôn chỉ là thứ Hai, Ba, Tư, Năm. Hễ có thứ Sáu, thứ Bảy hay Chủ nhật thì đó chắc chắn là đáp án: lộ đáp án. |
| tnc-goc.js | w_cal2 | tất cả | Như w_cal: xáo các phương án sai | Lộ đáp án: thứ Sáu, thứ Bảy, Chủ nhật chưa bao giờ là phương án sai (0 lần trong 1200 câu thử). |
| tnc-goc.js | g_rope | tất cả | Xáo các phương án sai | Lộ đáp án: phương án bắt đầu bằng C không bao giờ là phương án sai, thấy “C, …” là đúng. |
| tnc-goc.js | w_money | 3 | Khi tiền mua bằng hoặc quá 50 nghìn thì trả bằng tờ 100 nghìn; bỏ nhánh rơi về câu mức 1 | Có câu trả lại 0 đồng (5 bút × 10 nghìn, đưa tờ 50), và có câu HSG lại là câu Cơ bản “đồ chơi giá 32 nghìn, trả tờ 50”. |
| tnc-goc.js | w_steps | 3 | Đổi chữ “each” trong lời giải thành “MỖI bạn ăn … cái, có 2 bạn” | Dòng cuối lời giải chứa chữ tiếng Anh nên bị trang lọc bỏ: bé không thấy phép tính cuối ra đáp án. |
| tnc-goc.js | m_share | 3 | Giới hạn số bạn để luôn còn thừa ít nhất 2 miếng | Khoảng 20% số câu có đáp án 0 (3 pizza × 6 miếng, 9 bạn × 2 miếng) mà đề hỏi “Còn thừa bao nhiêu miếng?”. |
| giang-tnc2.js | TIP m_exchange | tất cả | Mẹo thêm: “Đổi lấy kem thì không có vỏ chai” | Mẹo cũ “Kẹo đổi được ăn xong lại có vỏ để đổi tiếp” hiện cả ở câu đổi vỏ chai lấy kem (mức 1, 2), khiến bé đổi tiếp và ra sai. |
| giang-tnc2.js | nhanchia (w_trips) | bài giảng | Thêm ví dụ chuyến đầu chỉ chở đúng 2 bạn (8 chỗ, 29 bạn: 5 chuyến) | Mức 2, 3 đều hỏi kiểu này mà bài giảng chưa có. Sửa câu “Hay nhầm” cho rõ là nói về 17 bạn. |
| giang-tnc2.js | thoigian (w_clock) | bài giảng | Thêm ví dụ tính lùi: 9 giờ, đến sớm nửa giờ, đi bộ 15 phút, rời nhà 8 giờ 15 | Mức 2 toàn câu tính lùi hai bước, bài giảng chỉ có ví dụ tính tới. |
| giang-tnc2.js | tuoi (w_age, n2_tuoi) | bài giảng | Thêm ví dụ “khi Hoa bằng tuổi Lan thì tổng tuổi ba bạn” và ví dụ “bố hơn Nam 28 tuổi, 3 năm trước bố 32 tuổi”; sửa dòng nhận biết dạng | Câu w_age mức 2 và n2_tuoi mức 3 chưa có trong bài giảng. |
| giang-tnc2.js | TIP w_age, n2_tuoi | tất cả | Sửa hai mẹo cho khớp mọi mức | Mẹo w_age “đếm có mấy người” lệch với câu mức 3 hỏi tuổi một bạn; mẹo n2_tuoi chỉ nói hiệu, lệch với câu hỏi tổng tuổi ở mức 3. |
| tnc-l2.js | n2_tuoi | 2 | “chị Nam, Tùng, Khoa, Dũng, Hùng” → “chị Nga, Thu, Vân, Yến, Hương” | Tên con trai đi với “chị”, ví dụ “chị Hùng 14 tuổi”: bé dễ rối ai là chị. |
| tnc-goc.js | w_dur | 2 | Giờ phải đến trường lấy tròn 5 phút; lời giải khi đến đúng giờ tròn gọn lại | “Phải đến trường lúc 6 giờ 41 phút” không hợp đời thường; lời giải cũ có đoạn “7 giờ → 7 giờ là 0 phút”. |
| tnc-goc.js | w_dur | 3 | Độ dài buổi học tròn 5 phút; lời giải ghi cả phép cộng, bỏ “2 giờ 0 phút” | “Buổi học kết thúc lúc 11 giờ 13 phút” không hợp đời thường; lời giải thiếu phép tính cuối. |
| tnc-goc.js | w_clock | 3 | “Buổi học piano” → “Hội chợ của trường”, sửa cả ví dụ trong bài giảng (số giữ nguyên) | Buổi học đàn dài tới 3 giờ 55 phút là vô lí với trẻ con. |
| tnc-goc.js | w_clock2 | 3 | Lời giải “Lùi lại từ 4:10: 4 giờ 10 phút − …” → “Lùi lại: 4 giờ 10 phút − …” | Còn sót kiểu viết 4:10, lặp hai lần. |
| tnc-goc.js | w_cal | 1, 2, 3 | Lời giải mức 1 viết 2 + 7 + 7 + 7 thay cho 2 + 3 × 7; câu 14, 21 ngày viết “không lẻ ngày nào” | Lớp 2 chưa học bảng 7 và thứ tự nhân trước cộng sau; “thêm 0 ngày” khó hiểu. |
| tnc-goc.js | w_money | 2, 3 | “thối lại” → “trả lại” | Tiếng miền Nam, bài giảng và các dạng khác đều dùng “trả lại”. |
| tnc-goc.js | w_steps | 2 | Câu hỏi thêm “Bây giờ” | “Cửa hàng có 84 bút chì … Cửa hàng có bao nhiêu bút chì?” không rõ hỏi lúc nào. |
| tnc-goc.js | m_pack, m_exchange | 1, 2, 3 | Lời giải bỏ dấu ≤ và chữ “chia hết cho 3, 4”, viết “vẫn đủ / không đủ” | Lớp 2 chưa học dấu ≤. |
| tnc-goc.js | m_groups, m_legs, m_pack, m_exchange, m_share, w_money, w_clock2 | bài giảng | Viết phép nhân theo thứ tự “số mỗi nhóm × số nhóm” (5 con gà: 2 × 5 chứ không 5 × 2); m_legs ghi đủ phép cộng cuối | Bài giảng dạng 1 và sách lớp 2 dạy “mỗi hộp 5 cái, 4 hộp: 5 × 4”, lời giải và hai ví dụ lại viết ngược. |
| tnc-goc.js | **[NẶNG]** l_colors | 1, 2 | Thêm danh sách màu vào lời đề: “mặc váy 3 màu khác nhau: xanh dương, đỏ, vàng” | Đề không nói 3 màu nào mà phương án có 4 màu, nên không giải được. Vd: “An, Bích, Cúc mặc váy 3 màu khác nhau. Váy của An không xanh dương, không đỏ. Váy của Bích không đỏ. |
| tnc-goc.js | **[NẶNG]** l_count | 2 | “số có hai chữ số khác nhau?” → “số có hai chữ số? (Hai chữ số trong một số phải khác nhau.)” | Hai nghĩa: hiểu là “các số khác nhau” thì từ 0, 1, 3, 4 lập được 12 số (tính cả 11, 33, 44), máy chấm 9 |
| tnc-goc.js | w_picto | tất cả | Nhãn dòng của biểu đồ: Mon, Tue, Wed, Thu → Thứ Hai … Thứ Năm | Hình còn tiếng Anh, lời hỏi lại nói “thứ Ba”: bé lớp 2 không ghép được dòng nào với ngày nào |
| tnc-goc.js | g_dir | tất cả | Chữ trên la bàn: N, E, S, W → Bắc, Đông, Nam, Tây (vẽ từ hình compass sẵn có) | Hình tiếng Anh, lời hỏi và phương án tiếng Việt |
| tnc-goc.js | m_interval | 2 | “Leo đều như vậy” → “Cứ leo đều như vậy” | Chữ “Leo” đầu câu bị bảng đổi tên người (NMAP) đổi thành “Lộc”: bé thấy “Lộc đều như vậy, từ tầng 4 lên tầng 7…” |
| tnc-goc.js | m_interval | 1 | Khoảng cách chọn trong 2, 3, 4, 5, 10 m (trước: 2 đến 9 m) | Mức Cơ bản lại ra 11 × 9, 11 × 7 trong khi mức sau chỉ có bảng 2, 5, 10: lệch lớp, ngược độ khó |
| tnc-goc.js | g_rect | 2 | Hình ghi “?” ở chiều dài thay cho số | Đề bắt tính chiều dài (rộng 5 cm, dài gấp đôi) nhưng hình ghi sẵn “10 cm”: lộ bước giữa |
| tnc-goc.js | g_lshape | 2, 3 | Cạnh đáy luôn không ngắn hơn cạnh trái; mức 3 dùng số 9 đến 20 | Hình luôn vẽ đáy dài hơn, vd đề “đáy 4 cm, trái 8 cm” trái với hình; mức 2 và 3 trước đây giống hệt nhau |
| tnc-goc.js | l_tiles | tất cả | Xáo các phương án sai; mức 1 thẻ 1–9, mức 2 thẻ 2–15, mức 3 thẻ 9–22 | “Thẻ E” chỉ hiện khi nó là đáp án (504/504 lần): lộ đáp án. Ba mức trước đây giống hệt nhau |
| tnc-goc.js | l_pick | 3 | Xáo các phương án sai | Món E chỉ hiện khi nó là đáp án (362/362 lần): lộ đáp án |
| tnc-goc.js | l_pick | tất cả | Lời giải ghi điều kiện bằng tiếng Việt | Dòng “sweet” bị bộ lọc tiếng Anh bỏ hết, lời giải chỉ còn “Chỉ Áo A hợp mọi điều kiện”, không có bước loại |
| tnc-goc.js | l_fit | 3 | Mức 3 có ba điều kiện “không có” | Ba mức trước đây giống hệt nhau |
| tnc-goc.js | l_sure | 3 | Mức 3 hỏi chắc chắn có 3 hạt (dạng này lớp 3 cũng dùng, đã chạy thử không lỗi) | Mức 2 và 3 giống hệt nhau (đều 2 hạt) |
| tnc-goc.js | w_score | 2, 3 | Mức 3 trừ 2 điểm mỗi câu sai; mức 2, 3 luôn có ít nhất 1 câu sai | Mức 2 và 3 giống hệt nhau; có đề “sai 0 câu… bị trừ 1 điểm”, lời giải “45 − 0 = 45” |
| tnc-goc.js | l_count2 | 3 | Mức 3 cho 5 chữ số (trước 4) | Mức 2 và 3 giống hệt nhau |
| tnc-goc.js | l_coins | 2, 3 | Mức 2 có 2 phiếu 20; mức 3 có 3–4 phiếu 20 | Mức 2 và 3 giống hệt nhau |
| tnc-goc.js | g_paths | 3 | Lưới 2 × 4 hoặc 3 × 3 (trước 2 × 3 hoặc 2 × 4) | Một nửa câu mức 3 trùng y câu mức 2 (lưới 2 × 3, đáp án 10) |
| tnc-goc.js | g_rects | 1, 2 | Lời giải liệt kê đủ từng cỡ hình | “hình 1 ô: 3; 2 ô: 2; …; 3 ô: 1”: dấu … đứng ở chỗ không thiếu gì |
| tnc-goc.js | w_updown | 3 | “Cần đạt 5 m trước ngày cuối: sau 3 ngày đêm lên được 6 m” → “Trước ngày cuối phải lên được ít nhất 5 m: … là đủ” (lớp 3 cũng dùng) | Khi chia có dư thì hai số lệch nhau, bé khó hiểu |
| tnc-l2.js | n2_cay | 1, 3 | “trồng cây ở cả hai đầu đường” → “trồng cây dọc đường, hai đầu đường đều có cây” | Đọc được thành chỉ trồng ở hai đầu đường (2 cây) |
| tnc-l2.js | n2_cay | 1, 2 | Cột đèn luôn cách nhau 10 m | Có đề dựng cột đèn cách nhau 2 m: vô lí |
| tnc-l2.js | n2_cay | 2 | “lá cờ trồng thẳng hàng”, “cột đèn trồng” → cắm, dựng | Sai động từ |
| tnc-l2.js | n2_cay | 3 | “Quanh một cái ao hình tròn dài 16 m” → “Con đường vòng quanh một cái ao hình tròn dài 16 m” | Hiểu nhầm 16 m là bề ngang cái ao |
| tnc-l2.js | n2_cua | 2, 3 | “sợi dây” → “cây tre” ở các câu tính thời gian | “Mỗi nhát cắt mất 5 phút. Cắt một sợi dây…”: vô lí; bước giữa lại ghi “Thời gian cưa” |
| tnc-l2.js | n2_tang | 1 | Mỗi tầng 10, 12 hoặc 20 bậc (trước 2, 5, 10) | “Mỗi tầng cầu thang có 2 bậc”: vô lí |
| tnc-l2.js | n2_tang | 2 | Mỗi tầng 5, 10 hoặc 20 giây (trước 2, 5, 10) | Đi bộ một tầng hết 2 giây: vô lí |
| giang-tnc2.js | khoangcach | bài giảng | Thêm ý trồng quanh ao (cây = khoảng) và cầu thang; mẹo ốc sên thêm “chia còn dư thì thêm một ngày đêm”; ví dụ 11 × 6 = 66 đổi thành 11 × 5 = 55 | Câu HSG n2_cay (quanh ao) và m_interval mức 2 (cầu thang) mở bài giảng này mà không thấy cách làm; mẹo ốc sên sai khi chia có dư (giếng 9 m, lên 4, trượt 2) |
| giang-tnc2.js | hinhhoc | bài giảng | Mẹo thêm cách đếm tam giác có đường kẻ ngang và hình hai hàng ô | g_fan, g_rects mức 3 hỏi các hình này nhưng bài giảng chưa dạy |
| giang-tnc2.js | logic | bài giảng | Thêm ví dụ “thứ mấy từ cuối hàng”; thêm bước “chắc chắn có 2 hạt đỏ: 12 + 2 = 14” | l_row mức 2, l_sure mức 2–3 hỏi mà bài giảng chưa dạy |
| giang-tnc2.js | demdulieu | bài giảng | Lời giải câu “Từ 2 và 0…”: nói rõ 22 có hai chữ số giống nhau | Bé tính 20 và 22 ra 2, lời cũ không giải thích được |
| tnc-goc.js | w_clock | 2 | Phương án sai nằm cả trước và sau giờ đúng | Khoảng 92% số câu đáp án là giờ sớm nhất, chọn giờ sớm nhất là đúng |
| tnc-goc.js | w_clock2 | 1 | Thêm phương án sai muộn hơn giờ đúng | Khoảng 84% số câu đáp án là giờ muộn nhất |
| tnc-goc.js | n_cmpdigit | 1 | Mức Cơ bản dùng số có hai chữ số | Mức 1 và mức 2 giống hệt nhau |
| tnc-goc.js | n_special | 2, 3 | Mức 2 hỏi số lớn nhất, bé nhất, số khác chữ số; mức 3 thêm số chẵn, số lẻ | Mức 2 và mức 3 giống hệt nhau |
| tnc-goc.js | w_trips | 2 | Thuyền 5 đến 10 chỗ (mức 3 vẫn 8 đến 20) | Mức 2 và mức 3 giống hệt nhau |
| tnc-goc.js | g_rope | 3 | Dây có 1 đến 5 nút | Mức 2 và mức 3 giống hệt nhau |
| tnc-goc.js | l_colors | 1 | Mức Cơ bản còn 2 bạn, 2 màu | Mức 1 và mức 2 giống hệt nhau |
| tnc-goc.js | l_fit | 1 | Mức Cơ bản còn một điều kiện | Mức 1 và mức 2 giống hệt nhau |

### 1b. Toán nâng cao lớp 6

| Tệp | Dạng câu | Mức | Sửa gì | Vì sao |
|---|---|---|---|---|
| tnc-l6.js | n6_lt | 3 | Câu so sánh lũy thừa dùng 4 cặp thay vì 1 cặp: 2³ᵏ và 3²ᵏ; 2⁵ᵏ và 5²ᵏ; 5²ᵏ và 3³ᵏ; 2⁵ᵏ và 3³ᵏ (chọn theo k, không thêm lần gọi ngẫu nhiên). Lời giải tính theo cặp. | Lộ đáp án: 1533/1533 câu so sánh đều có đáp án “3… lớn hơn” (So sánh 2⁶⁰ và 3⁴⁰; 2³⁰ và 3²⁰…), chỉ cần chọn số có cơ số 3 là đúng. |
| tnc-l6.js | n6_lt | 3 | Tổng 1 + 2 + 2² + … lấy n từ 5 đến 9 (trước từ 3). | Đề vô lí khi n = 3: “1 + 2 + 2² + 2³ + … + 2³”; n = 4: “2³ + … + 2⁴” không có gì ở giữa. |
| tnc-l6.js | n6_lt | 1 | “Viết kết quả dưới dạng một lũy thừa: 7⁵ · 7⁴ = 7^? . Số mũ…” thành “Viết 7⁵ · 7⁴ dưới dạng một lũy thừa của 7. Số mũ bằng bao nhiêu?” (cả câu nhân và câu chia). | Màn hình hiện nguyên “7^? .”; dấu ^ không có trong sách lớp 6. |
| tnc-l6.js | n6_tap2 | 1 | Số bạn thích ít nhất một môn không quá 45. | Có câu 30 bạn thích bóng đá, 29 bạn cầu lông, 12 bạn cả hai, tức lớp 6A có ít nhất 47 học sinh; mức 2 đã giới hạn 45, mức 1 thì chưa. |
| tnc-goc.js | t6_eq | 2 | Hệ số 1 viết là x, không viết 1x (đề và lời giải). | “4x − 13 = 1x + 62”; lời giải “4x − 1x”, “1x = 62 → x = 62”. |
| tnc-goc.js | t6_eq | 3 | Lời giải rút gọn 3x/6 = x/2, 3x/12 = x/4 và ghi phép tính ra x. | Lời giải để phân số chưa tối giản và nhảy bước: “3x/6 = 15 → x = 30”. |
| tnc-goc.js | t6_order | 2 | Bỏ các câu có kết quả trên 7000. | Số quá lớn để tính tay: 5¹⁰ : 5² = 390625, 5⁹ : 5² = 78125. |
| tnc-goc.js | t6_digits | 2 | Lời giải ghi rõ số lần ở hàng đơn vị, hàng chục, hàng trăm rồi cộng. | Lời giải cũ chỉ có “Đếm riêng từng hàng… Cộng lại được 156 lần”, không cho biết mỗi hàng mấy lần. |
| tnc-goc.js | t6_rem | 3 | Lời giải ghi chu kì dài bao nhiêu, số mũ chia chu kì dư mấy, lấy số thứ mấy; câu 2ⁿ chia 8, 3ⁿ chia 9, 3ⁿ chia 6 ghi “từ … trở đi số dư luôn là …”. | Lời giải cũ “Theo chu kì, 2²¹ chia 9 dư 8” không chỉ cách; với 3ⁿ chia 9 (3, 0, 0, 0…) lại ghi “lặp lại” là sai. |
| tnc-goc.js | t6_last | 3 | n! lấy n từ 25 đến 60 (trước từ 10). | n từ 10 đến 24 ở mức HSG trùng hẳn câu mức Cơ bản của n6_tc2; lời giải thành “Số thừa số 5: 4 = 4”. |
| giang-tnc6.js | TIP n6_tc2 | bài giảng | Thành “đếm xem ghép được mấy cặp 2 và 5; tích các số liên tiếp thì chỉ cần đếm số 5 (25 có hai số 5); tận cùng của 7ⁿ: tìm vòng lặp”. | Gợi ý cũ “Đếm số 5” làm sai câu 2² · 5⁴ (đếm số 5 ra 4, đáp án 2) và không dùng được cho câu hai chữ số tận cùng của 7ⁿ. |
| giang-tnc6.js | TIP n6_so | bài giảng | Thành “Viết thêm chữ số c vào bên phải số A thì được 10 × A + c”. | Gợi ý cũ “số cũ gấp lên 10 lần” chỉ đúng khi thêm chữ số 0; câu mức 3 thêm chữ số 0 đến 9 (thêm 4 thì hơn 580, tìm số cũ). |
| giang-tnc6.js | taphop (Viết thêm chữ số) | bài giảng | Viết lại dòng Dễ sai: số mới gấp 10 lần số cũ, phần tăng thêm chỉ bằng 9 lần số cũ. | Câu cũ “Tưởng viết thêm chữ số 0 là số tăng gấp 10 lần số cũ” chê đúng điều phần trên vừa dạy (“gấp lên 10 lần”). |
| giang-tnc6.js | taphop (n6_so) | bài giảng | Thêm 2 ví dụ vào cuối: thêm chữ số 4 (hơn 580, số cũ 64) và đọc số La Mã XXIX; thêm “số La Mã” vào dòng Gặp khi. | Bài giảng không nhắc số La Mã dù dạng có câu La Mã ở mức 1 và mức 2; ví dụ chỉ có trường hợp thêm chữ số 0. |
| giang-tnc6.js | taphop (t6_digits) | bài giảng | Thêm ví dụ đếm số có 3 chữ số có tổng các chữ số chẵn (450). | Toàn bộ câu mức 3 là loại này mà bài giảng chưa dạy. |
| giang-tnc6.js | luythua (n6_lt) | bài giảng | Thêm ví dụ tính 1 + 2 + 2² + … + 2⁵ = 63 bằng cách nhân đôi rồi trừ. | Nửa số câu mức 3 là loại này mà bài giảng chưa dạy. |
| giang-tnc6.js | tinhnhanh (n6_tn, t6_quick) | bài giảng | Thêm ví dụ 1 − 2 + 3 − 4 + … + 19 − 20 = −10 và ví dụ có ngoặc bằng 0. | Mức 3 của t6_quick toàn là tổng đan dấu, nửa mức 3 của n6_tn là tích có ngoặc bằng 0; bài giảng chưa có. |
| giang-tnc6.js | tinhnhanh (mẹo nhân 11) | bài giảng | Thêm “tổng từ 10 trở lên thì nhớ 1 sang hàng trăm: 67 × 11 = 737”. | Mẹo cũ chỉ đúng khi tổng hai chữ số dưới 10; 67 × 11 làm theo sẽ ra 6137. |
| giang-tnc6.js | tinhnhanh (t6_eq) | bài giảng | Thêm ví dụ x/2 + x/4 = 9, x = 12. | Toàn bộ câu mức 3 có dạng x/a + x/b mà bài giảng chưa có. |
| giang-tnc6.js | chiahet (t6_rem) | bài giảng | Thêm ví dụ 2²⁰ chia 7 dư 4 và ví dụ số nhỏ nhất lớn hơn 13 chia 3, chia 4 đều dư 1 (25). | Toàn bộ câu mức 2, mức 3 của t6_rem là hai loại này mà bài giảng chưa dạy. |
| tnc-l6.js | n6_uc | 1 | Bốc lại khi hai số bằng nhau | Khoảng 1/8 số câu ra kiểu “Tìm ƯCLN(42, 42)”, không còn gì để tìm. |
| tnc-l6.js | n6_uc | 3 | Số học sinh khối 6 luôn từ 100 trở lên | Có câu “khối 6 của một trường trong khoảng từ 24 đến 35” học sinh, vô lí với cả một khối. |
| tnc-l6.js | n6_sn | 1 | Tàu ngầm nổi lên không quá độ sâu đang có | Tàu ở −20 m nổi lên 60 m thì “độ cao mới” là +40 m, tàu ngầm bay trên mặt biển. |
| tnc-l6.js | n6_sn | 2 | Lời giải: còn 1 đến 3 số thì viết đủ, không dùng “…” | Ví dụ −4 ≤ x ≤ 5 lời giải ghi “Còn lại: 5 + … + 5 = 5”, sai nghĩa. |
| tnc-l6.js | **[NẶNG]** n6_sn | 3 | Nhãn ô “Tổng các cặp” ghi rõ (1 − 2) + (3 − 4) + … = | Bé ghép 1 + (−2 + 3) + (−4 + 5) + … cũng đúng nhưng tổng các cặp là k chứ không phải −k, sẽ bị chấm sai. |
| tnc-l6.js | **[NẶNG]** n6_sn4 | 2 | Nhãn ô “Phần triệt tiêu” đổi thành phép tính “376 − 376 =” | “Phần triệt tiêu” có thể hiểu là 376, bé điền 376 bị chấm sai (đáp án là 0). |
| tnc-l6.js | n6_sn4 | 3 | Nhãn ô “Mỗi nhóm bằng” đổi thành “1 − 2 − 3 + 4 =” | Đề không nói nhóm thế nào; bé nhóm kiểu khác (−2 − 3 + 4 + 5 = 4) sẽ bị chấm sai. |
| tnc-l6.js | n6_uc2 | 2 | Nhãn ô “m + n =” đổi thành “45 : 15 =” | Đề không hề nói m, n là gì, bé không biết phải điền gì. |
| tnc-l6.js | n6_hp | 2 | “hai lối đi rộng 2 m” thành “hai lối đi, mỗi lối rộng 2 m,” | Có thể hiểu cả hai lối cộng lại rộng 2 m, ra đáp án khác. |
| tnc-l6.js | n6_ps | 3 | Cuốn sách tối đa khoảng 200 trang (trước là 400) | Có câu một ngày đọc nốt 240 trang của cuốn 400 trang, không hợp đời thường. |
| tnc-l6.js | n6_pt | 3 | Thêm đơn vị “nghìn đồng” cạnh hai ô điền | Ô điền không có đơn vị, trong khi mức 2 có. |
| tnc-goc.js | t6_gcd | 1 | “bó thành nhiều bó giống hệt nhau nhất có thể… Bó được bao nhiêu bó?” thành “bó thành các bó giống hệt nhau. Bó được nhiều nhất bao nhiêu bó?” | Câu cũ đọc thành “giống nhau nhất có thể”, không rõ là hỏi nhiều bó nhất. |
| tnc-goc.js | t6_divs | 1/2/3 | “ước” thành “ước tự nhiên”; mức 3 thành “Trong các ước tự nhiên của 120, tổng các ước là số lẻ…” | Lớp 6 học cả ước âm (dạng n6_sn5). “12 có bao nhiêu ước?” có thể là 6 hay 12, “tổng tất cả các ước của 48” có thể là 0. |
| tnc-goc.js | t6_fadd | 1 | Phân số trong đề luôn tối giản | Đề ra 2/4 + 1/2, 3/6 + 2/3. |
| tnc-goc.js | t6_fadd | 2 | Dãy có ít nhất 5 phân số (trước 4 đến 9, nay 5 đến 12) | “1/2 + 1/6 + 1/12 + … + 1/20”: dấu … không giấu số nào, bé tưởng còn số ở giữa. |
| tnc-goc.js | t6_fadd | 3 | Tích có ít nhất 4 thừa số (trước 3 đến 6, nay 4 đến 7) | “(2/3) × (3/4) × … × (4/5)”: dấu … không giấu thừa số nào. |
| tnc-goc.js | t6_fcmp | 2/3 | Sinh đúng 4 phân số bằng số phương án | Lời giải so sánh cả phân số thứ năm không có trên màn hình, ví dụ phương án 10/13, 3/7, 3/4, 5/13 mà lời giải có thêm 3/8. |
| tnc-goc.js | t6_fcmp | tất cả | Lời giải dùng dấu = khi đổi ra đúng, dấu ≈ khi làm tròn | Ghi “4/5 ≈ 0,8”, “1/4 ≈ 0,25” là dùng sai dấu. |
| tnc-goc.js | t6_dec | 2 | Bốc lại khi thừa số chung là số tự nhiên | Có câu “2 × 3 + 2 × 7” trong bài số thập phân. |
| tnc-goc.js | t6_pct | 3 | Khi số không đẹp thì bốc lại đúng mức 3 | Khoảng 1/4 số câu HSG bị rơi về câu mức 2 (“cặp giá 210 000 đồng giảm 25%”). |
| tnc-goc.js | **[NẶNG]** t6_int | 1/2/3 | Hỏi rõ “bao nhiêu đồng” | Câu cũ hỏi “được bao nhiêu tiền lãi?”, bé gõ 1,12 (triệu) hay 1120 (nghìn) là đúng mà bị chấm sai; bài giảng lại tính bằng triệu. |
| giang-tnc6.js | **[NẶNG]** nguyento | bài giảng | Sửa bốn chỗ “số phần chia hết cả 12 lẫn 18” thành “cả 12 và 18 đều phải chia hết cho số phần” (kể cả phần nhớ) | Nói ngược chiều chia hết: 6 không chia hết cho 12. Trong cùng bài “chia hết cho cả hai” lại dùng cho bội. |
| giang-tnc6.js | nguyento | bài giảng | Sửa đề ví dụ 33 và 77 bông (“Được nhiều nhất mấy bó?”) và ví dụ số 28 (“ước tự nhiên”) | Cho khớp với lời đề t6_gcd, t6_divs đã sửa. |
| giang-tnc6.js | nguyento, TIP n6_uc2 | bài giảng | Thêm một ví dụ hai phép chia có dư (50 dư 2, 63 dư 3, đáp án 12) và bổ sung gợi ý | Câu mức 3 của n6_uc2 là chia có dư, câu mức 2 cho tổng; bài giảng không dạy kiểu chia có dư, gợi ý “hai số nhân nhau bằng ƯCLN nhân BCNN” không dùng được cho cả hai. |
| giang-tnc6.js | hinhphang | bài giảng | Ví dụ t6_tri: thêm “Hình chữ nhật” và đơn vị cm | Đề ghi “AB = 16, BC = 24” không đơn vị, không nói hình gì, mà kết quả là cm². |
| giang-tnc6.js | phanso | bài giảng | Ví dụ đọc sách: 152 trang, 380 trang đổi thành 52 trang, 130 trang | Đọc 152 trang mỗi ngày không hợp đời thường. |
| giang-tnc6.js | phanso | bài giảng | Nhãn thanh hình “Ngày 2” đổi thành “Hết ngày 2” | Hình tô 3 ô ở dòng “Ngày 2” mà lời giải nói ngày 2 đọc 2 ô. |
| giang-tnc6.js | phanso | bài giảng | Câu thử 1/2 + 1/4: phương án 1/3 đổi thành 1/8 | 2/6 và 1/3 là hai phương án cùng một giá trị. |
| tnc-l6.js | **[NẶNG]** n6_dem | 3 | Đổi nhãn các ô điền bước | Ô “Số đường bị trùng tính” với 3 điểm thẳng hàng: máy đòi 3, nhưng bé nghĩ 3 đường chập thành 1 nên thừa 2 đường, điền 2 thì bị chấm sai |
| tnc-l6.js | n6_xs | 2 | Thêm ô cuối “Xác suất thực nghiệm (phân số tối giản)” | Bài điền bước chỉ hỏi tổng số lần và số lần ra màu, không có ô cho chính đáp án mà đề hỏi |
| tnc-l6.js | n6_dg | 3 | Câu kim đồng hồ luôn là “h giờ 30 phút”; lời giải ghi rõ phép trừ | “Lúc 2 giờ đúng, góc giữa hai kim” ở mức HSG trùng đúng câu mức Cơ bản của n6_goc; lời giải “Góc: 105°” không nói tính từ đâu |
| tnc-l6.js | n6_goc | 3 | Nhãn ô: “Từ số 12 đến kim phút (độ)”, “Từ số 12 đến kim giờ (độ)”, “Góc giữa hai kim (độ)” | Nhãn cũ “Kim phút (độ): [180]” không nói đo từ đâu, bé không biết điền gì |
| tnc-l6.js | n6_dir | 1 | Lời giải bỏ phép tính thừa khi chỉ có 2 màu | Trước ghi “9 = 9 viên” |
| tnc-l6.js | n6_dir | 3 | Sửa lời giải lớp có 36 bạn | Ghi “Vừa đủ, mỗi tháng ít nhất 3 bạn” là sai: có thể có tháng không có bạn nào; đúng là luôn có tháng từ 3 bạn trở lên |
| tnc-l6.js | n6_dir | 3 | Lời giải riêng khi số tất hai màu bằng nhau | 6 đỏ, 6 xanh mà lời giải ghi “lấy hết màu nhiều hơn trước” |
| tnc-l6.js | n6_xs | 1 | Số lần sấp nằm trong khoảng 30% đến 70% số lần tung | Trước có câu vô lí như tung 50 lần chỉ 3 lần sấp |
| tnc-goc.js | t6_cal | 1/2/3 | Trộn ngẫu nhiên các thứ làm phương án sai | Phương án sai luôn là các thứ đầu tuần: khoảng một nửa số câu có đủ thứ Hai, thứ Ba, thứ Tư và đáp án là thứ còn lại, bé đoán được không cần tính (đo 2000 câu mỗi mức: 1174, 1126, 994 câu; sau sửa còn khoảng 50) |
| tnc-goc.js | t6_cal | 2 | “(Tháng đó có 30 ngày.)” thành “(Tháng 4 có 30 ngày.)” | “Ngày 20 tháng sau là thứ mấy? (Tháng đó có 30 ngày.)”: “tháng đó” đọc thành tháng sau, tức tháng 5, là sai |
| tnc-goc.js | t6_group | 3 | Lời giải tách thừa số nguyên tố, mỗi nhóm lấy một nửa | Lời giải cũ dùng “căn bậc hai của 82944”, lớp 6 chưa học và khác cách của bài giảng |
| tnc-goc.js | t6_logic | 1 | “bạn ấy đứng thứ…” thành “có một bạn đứng thứ… tính từ đầu…” | “Bạn ấy” không biết là ai |
| tnc-goc.js | t6_count | 3 | Thêm “(tính cả hình vuông, nếu có)” | Lưới kẻ đều thì có hình vuông, bé có thể không đếm và ra số khác |
| tnc-goc.js | t6_prob | 1/2/3 | Lời giải không lặp phân số đã tối giản | Trước ghi “7/19 = 7/19”, “1/36 = 1/36” |
| giang-tnc6.js | diemgoc | bài giảng | Dạng 1: “không có điểm nào thẳng hàng” thành “không có ba điểm nào thẳng hàng”; thêm một đoạn về đếm giao điểm và đếm tam giác | Câu cũ sai về toán (hai điểm luôn thẳng hàng); n6_dem hỏi giao điểm, tam giác mà bài giảng không nhắc |
| giang-tnc6.js | diemgoc | bài giảng | Dạng 3: thêm góc nhọn, vuông, tù, bẹt và hai tia đối nhau 180° | n6_goc mức 1 hỏi “góc 165° là góc gì”, mức 2 hỏi hai tia đối nhau mà bài giảng không dạy |
| tnc-goc.js | t6_fadd | 2 | Phương án sai có số lớn hơn và số bé hơn đáp án | Đáp án luôn là phân số lớn nhất |

### 1c. Tủ sách của Phong

| Sách | Bài và mục | Vì sao sửa |
|---|---|---|
| ck | ck01 xep0 | Anh chiếm nhà cửa và em được chia túp lều là cùng một lần chia, đổi chỗ hai thẻ vẫn đúng. Gộp lại, nối thêm bước chim đến. |
| ck | ck01 ds7 | Câu cũ hỏi người em có nhét vàng vào túi áo không: truyện không nói thẳng nên bé chọn Truyện không nói cũng có lí. Hỏi ai nhét thì rõ là Sai. |
| ck | **[NẶNG]** ck02 sai1 | Câu cũ 'Cô chị cả hiền lành, đối đãi tử tế' hiểu hai cách: sai ở tên cô chị hay sai ở chữ hiền lành. Bé chạm 'hiền lành' là có lí mà bị tính chạm nhầm. |
| ck | **[NẶNG]** ck02 sai2 | Câu cũ 'Hai cô chị tỏ ý bằng lòng' hiểu hai cách: sai ở hai cô chị hay sai ở bằng lòng (hai chị chê bai). Bé chạm 'tỏ ý bằng lòng' bị tính chạm nhầm. |
| ck | ck03 sai2 | 'Lấy đá đốt cháy cửa hang' là câu vô lí, lộ chỗ sai không cần nhớ truyện. |
| ck | ck05 ds8 | Truyện chỉ nói vua cho gọi về, không nói về bằng gì, nên câu 'tự chèo thuyền về đất liền' chọn Truyện không nói cũng có lí. |
| ck | ck05 tk5 | Trong bài, cả nhà An Tiêm cùng ở đảo hoang cô quạnh, nên nghĩa 'chỉ có một mình' không đúng với bài. |
| ck | ck06 sai0 | 'Con gái út' chưa chắc sai: truyện chỉ nói phú ông có một cô con gái chưa gả chồng. |
| ck | ck06 xep0 | Truyện viết phú ông 'đã nhận lời gả con' cho nhà giàu, không rõ trước hay sau lúc anh làm việc, nên hai thẻ đổi chỗ được. Bỏ bước ấy, nối thêm bước anh ngồi khóc. |
| ck | ck07 xep1 | 'Cuội cứu sống nhiều người' là việc kéo dài, gồm cả lần cứu con gái phú ông, không có chỗ đứng trước sau rõ ràng. |
| ck | ck08 sai0 | Truyện chỉ gọi 'cụ già', không nói là ông hay bà, nên 'bà cụ' không hẳn là sai. |
| ck | ck08 ds6 | Truyện không nói chàng có đi nhờ dân làng hay không, chọn Truyện không nói cũng có lí. Hỏi ai lặn tìm thì rõ là Sai. |
| ck | ck08 ds8 | 'Đem đi bán lấy nhà mới' là câu lủng củng. |
| ck | ck09 xep0 | Truyện viết các con vật 'đều xin đi theo', không phải Cóc rủ. |
| ck | **[NẶNG]** ck09 xep3 | Truyện: 'Cóc về đến trần gian thì nước đã ngập cả ruộng đồng', tức nước ngập trước khi Cóc về tới. Thứ tự cũ (Cóc về rồi nước mới ngập) là sai. |
| ck | ck09 ds10 | Lời giải cũ ghi 'Truyện chỉ nói đi một quãng xa', nhưng truyện không có câu ấy. |
| ck | ck10 sai0 | 'Bố mẹ mất sớm, ở với mẹ' tự mâu thuẫn, lộ chỗ sai không cần nhớ truyện. |
| ck | ck10 xep1 | Bà hóa chim lúc Tích Chu đang về hay đã về tới, truyện không tách rõ, hai thẻ đầu đổi chỗ được. Nói theo điều Tích Chu nhìn thấy thì chỉ còn một thứ tự. |
| ck | ck11 sai0 | 'Ngồi trên cổng làng' là câu vô lí, lộ chỗ sai. |
| ck | ck11 xep0 | 'Mẹ ngày ngày ngóng con' kéo dài suốt lúc cậu bé đi, xảy ra cùng lúc với việc cậu lang thang, nên không có chỗ đứng rõ ràng. |
| ck | **[NẶNG]** ck14 sai1 | Câu cũ đổi bộ phận voi ('Thầy sờ tai bảo ... như con đỉa'): sửa chỗ 'tai' hay sửa chỗ 'con đỉa' đều đúng, bé chạm vế sau bị tính chạm nhầm. |
| ck | ck15 sai0 | Mục từ khó giảng nhạc là 'quả chuông nhỏ', nên 'chuông lớn' gần đúng, bé khó biết là chỗ sai. |
| ck | ck16 sai1 | Ngay sau 'cây đa' lại viết 'bóng tre', lộ đáp án. |
| ck | ck16 sai2 | 'Ra tận trên núi' không xuôi, lộ chỗ sai. |
| ck | ck18 sai0 | Câu sau ghi 'Con gái ông Lưu', lộ luôn chỗ sai 'họ Lý'. |
| ck | ck18 sai2 | Truyện viết 'Vua bảo thử', không nói chính vua nhai. Câu cũ có thêm một chỗ không đúng truyện ngoài hai chỗ sai. |
| ck | ck18 ds4 | Câu cũ ghi vua Hùng là người nhai thử, truyện chỉ nói vua bảo thử, đáp án Đúng không chắc. |
| ck | ck18 ds8 | Truyện không tả màu nước lúc nhai, chỉ nói nhổ vào tảng đá thì nước biến thành màu đỏ. Câu cũ chọn Truyện không nói cũng có lí. |
| ck | **[NẶNG]** ck18 ds9 | 'Đá vôi được dùng để xây nhà' là điều đúng ngoài đời, còn truyện không nhắc xây nhà, nên đáp án Sai không đứng được. |
| ck | ck18 ds11 | Truyện viết ông Lưu 'có một cô con gái', nên câu 'có ba người con' chọn Sai cũng có lí. |
| ck | ck19 sai2 | Đòn gánh cầm để đuổi cũng là một thứ gậy, nên 'gậy gộc' không hẳn sai. |
| ck | ck20 ds13 | Truyện nói bó đũa, không có 'đôi đũa' nào. |
| vi | vi03 xep0 | Hai thẻ đầu cũ (rễ hút nước, lá lấy khí / diệp lục đón ánh nắng) xảy ra cùng lúc, đổi chỗ vẫn đúng. Gộp hai thẻ đó, tách phần lá đổi màu thành bước rõ trước sau. |
| vi | vi03 vs0 | Đáp án đúng 30 kí tự, hai phương án sai chỉ khoảng 20: đáp án lộ vì dài hẳn. |
| vi | vi07 vs4 | Câu hỏi thiếu chữ "không" trong cụm "có ... không", đọc bị cụt. |
| vi | vi09 xep0 | Truyện chỉ nói "Thế là nước biển mặn". "Ngày càng mặn" sai thực tế: độ mặn của biển nay gần như ổn định. |
| vi | vi09 vs1 | Lời giải cũ nói "biển ngày càng mặn": truyện không nói, thực tế độ mặn của biển gần như ổn định. |
| vi | vi10 xep0 | Truyện nói "Khi nước chảy qua, mang giữ lấy khí ô-xi": hai thẻ cũ xảy ra cùng lúc; truyện lại kể nước thoát ra trước khi nói tới giữ khí ô-xi nên bé dễ xếp khác mà vẫn có lí. |
| vi | vi13 vs0 | Phương án sai cũ "quạt nan nhỏ quá" cũng đúng một phần trong thực tế (cánh quá nhỏ so với người), dễ thành hai đáp án. |
| an | an01 ds0 | Câu cũ "lấy bánh ăn lần đầu" khó hiểu: lần đầu Tùng mới với tay lấy, chưa ăn. |
| an | an10 vs2 | Trong truyện việc đầu tiên là cô rửa tay mình (vs3 cũng hỏi việc đó), câu cũ hỏi "việc đầu tiên" mà đáp án là rửa vết trầy nên lệch. |
| tt | tt01 vs1, tt03 vs5, tt06 vs4, tt06 vs6, tt07 vs4, tt07 vs6, tt10 vs0, tt10 vs4, tt10 vs5, tt10 vs6, tt11 vs0, tt11 vs5 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| tt | tt05 vs2 | Hỏi "nhận lời" nhưng truyện kể chính Tiên Dung chủ động kết duyên, không ai ngỏ lời với nàng. |
| tt | tt07 ds3 | "Hai mẹ con" mà "một mình" là vô lí. |
| tt | tt07 vs5 | Lời giải nói "Hai mẹ con nghèo" nhưng truyện không nói hai mẹ con nghèo. |
| dd | **[NẶNG]** dd02 vs0 | "trời" và "chơi" cùng vần ơi (ngay trong bài: "Dắt trẻ đi chơi / Đến cửa nhà trời") nên phương án sai này cũng đúng; lại có ba tiếng trong khi câu hỏi "hai tiếng nào". |
| dd | dd02 vs2 | Vần của bài là tiếng cuối câu trên với tiếng thứ hai câu dưới (dẻ/trẻ, quê/dê, nhà/gà), không phải các tiếng cuối câu với nhau. |
| dd | dd06 ds3 | Câu cũ lủng củng: "Thơ lục bát có câu nào cũng sáu tiếng". |
| dd | dd12 ds3 | Bé không xem lại bài khi làm, hỏi "Bài 3" thì phải nhớ số thứ tự chứ không phải nội dung. |
| ng | ng01 vs0, ng02 vs2, ng04 vs0, ng04 vs1, ng04 vs2, ng07 vs0, ng09 vs0, ng11 vs0, ng11 vs1, ng12 vs1, ng12 vs2, ng15 vs1, ng16 vs0, ng16 vs1 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| ng | ng04 ds0 | Câu cũ "hét lên là có sói thật" hiểu được hai nghĩa: chú hét rằng có sói (đúng) hay lúc đó có sói (sai). |
| ng | ng05 vs2 | "Con làm giống Kiến thì sao?" nghe như hỏi kết quả, trong khi các phương án là việc cần làm. |
| ng | ng07 vs1 | Truyện chỉ kể họ mất trứng vàng mỗi ngày, không kể mất nhà, mất ruộng, nên "mất cả những gì đang có" là quá lời. Đáp án cũ cũng dài nhất. |
| ng | ng10 vs0 | "Thích nịnh" nghĩa là thích đi nịnh người khác, ngược ý truyện; "cảnh giác" khó với lớp 2. Đáp án cũ cũng dài hơn hẳn. |
| ng | ng11 xep0 | "Trèo cây" và "nằm giả vờ chết" gần như cùng lúc, đổi chỗ vẫn nghe đúng; thay bằng việc rõ trước sau. |
| ng | ng13 vs2 | Cất đồ chơi cho gọn trước khi bạn đến cũng là việc tốt, bé có thể chọn; đổi thành việc rõ ràng không nên. Đáp án cũ cũng dài nhất. |
| ng | ng15 tk3 | "Làng quê sống yên ổn" dùng chưa đúng: người sống, không phải làng quê sống. |
| ad | ad01 vs1, ad02 vs2, ad04 vs3, ad06 vs3, ad10 vs3 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| ad | ad03 vs0 | Đáp án thiếu chữ "không" nên câu cụt; đáp án cũng dài nhất. |
| ad | ad04 tk2 | Nghĩa cũ "đoàn người đi theo hàng" là nghĩa của "đám rước"; "lễ rước" là buổi lễ. |
| ad | ad06 tk1 | Bánh mì đen thường làm từ lúa mạch đen, là loại cây khác với lúa mạch. |
| ad | ad07 vs0 | Trong truyện én đúng là đang bay đi tránh rét (và vs3 lấy đó làm đáp án đúng), nên phương án này dễ bị coi là đúng. |
| pino | pi02 vs2, pi04 vs1, pi04 vs2, pi08 vs2, pi09 vs0, pi09 vs1 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| pino | pi03 vs2 | Lời trích trong ngoặc kép không đúng nguyên văn truyện (thiếu "hôm nay đi nghe sáo"). |
| pino | pi06 vs2 | Câu hỏi gộp hai ý, ý "mấy lần?" không có phương án nào trả lời, bé dễ lúng túng; đổi thành một ý. |
| pino | pi07 ds3 | "cho chú ăn không" dễ đọc thành câu hỏi hoặc "không cho ăn"; nói rõ nghĩa. |
| pino | pi07 xep0 | Trong truyện bác nông dân bắt chồn, Pi-nô-ki-ô chỉ sủa báo. |
| pino | pi09 vs2 | Lời giải dùng sai từ: "lỡ hứa" nghĩa là trót hứa, ý đúng là không giữ lời hứa. |
| nld | nl03 vs1 | Lời giải nói ông "thấy chàng rơi xuống biển", truyện không kể điều đó; chỉ kể chàng không kịp lên thuyền. |
| nld | nl04 xep0 | Truyện kể chim đáp xuống thung lũng mang theo chàng, chàng không "rơi". |
| nld | nl09 vs0 | Lời giải "lão không biết đèn ở đâu" không có trong truyện, lại trái với việc lão biết đèn ở chỗ A-la-đanh. |
| nld | nl15 tk0 | "lấy từ con trai dưới nước": bé lớp 2 dễ hiểu "con trai" là bạn nam; nói rõ là loài vật có vỏ. |

### 1d. Tủ sách của Nghị

| Sách | Bài và mục | Vì sao sửa |
|---|---|---|
| lc | lc01 xep1 | Đề bảo xếp theo thứ tự xảy ra, nhưng các thẻ 3, 4, 5 là chuyện nhớ lại (xảy ra trước khi giụi mắt), thẻ chú khuyên không ghi là nhớ lại nên xếp lên đầu cũng đúng. |
| lc | lc01 vs0 | Phương án "sợ Hốt Tất Liệt sang đánh" gần trùng nghĩa với "không muốn xảy ra chuyện can qua" (chiến tranh), bé dễ thấy hai đáp án. |
| lc | lc01 vs5 | Phương án "bị bỏ lại một mình" cũng đúng một phần với cảnh nội điện vắng ngắt. |
| lc | lc02 xep0 | Hai thẻ đầu là lời tả (tuổi, khuôn mặt), không phải việc xảy ra trước sau, đổi chỗ vẫn đúng. |
| lc | lc02 xep1 | Hai thẻ đầu là lời tả áo quần và điều chàng ao ước, không phải việc xảy ra trước sau, đổi chỗ vẫn đúng. |
| lc | lc03 sai1 | Câu ngoài chỗ sai lại lệch truyện: vua ra mui vì cuộc họp tạm nghỉ, sau đó mới nghe tiếng ồn. Bé chạm vào đây là có lí mà bị tính sai. |
| lc | lc03 xep1 | "Đợi từ sớm đến trưa" bao trùm cả hai thẻ trước nên khó định trước sau; nói rõ mốc đến trưa. |
| lc | lc03 xep2 | Việc để chàng đứng từ sáng diễn ra cùng lúc với thẻ 2, truyện lại kể sau thẻ 2, nên hai thẻ đổi chỗ được. Thay bằng việc mở đầu chương. |
| lc | lc03 vs9 | Vua có bảo chàng về quê khi chú đứng cạnh, nên phương án này gần đúng, dễ thành hai đáp án. |
| lc | lc03 vs10 | "Khoe được vua trọng dụng" gần nghĩa với nói liều cho đỡ ngượng, dễ thành hai đáp án. |
| lc | lc04 vs0 | Lệch truyện: phu nhân xuýt xoa vì rét, không phải vì con; trán chàng ướt mồ hôi chứ không phải áo. |
| lc | lc05 vs2 | Quốc Toản là con của phu nhân, phương án gọi là "cháu" (chép theo lời nói với chú) gây hiểu nhầm. |
| lc | **[NẶNG]** lc05 vs6 | Hai đáp án đúng: truyện kể Vương phóng ngựa, "chỉ quay đầu lại, giương cung lắp tên" và bắn trúng, nên phương án này cũng đúng. |
| lc | lc05 vs7 | Truyện viết hố "dài đến hai trượng", lời giải cũng ghi dài. |
| lc | lc06 sai0 | Võ Ninh (Vũ Ninh, Bắc Ninh) thuộc vùng Kinh Bắc nên chữ "Kinh Bắc" không hẳn là sai. |
| lc | lc06 xep1 | Lúc ấy chữ mới viết trên giấy, chưa thêu vàng; Hoài Văn nhờ mẹ trước rồi mới gục đầu. |
| lc | lc06 vs0 | "Chú chàng" còn là tiếng gọi đùa một người, đọc dễ hiểu nhầm. |
| lc | lc07 xep0 | Truyện không nói phu nhân sắm quần áo, khí giới trước hay sau khi người tướng già xếp cơ đội, hai bước đổi chỗ vẫn có lí. Thay bằng việc chắc chắn xảy ra sau khi đã có cơ đội. |
| lc | lc07 xep1 | Việc Quốc Toản tập luyện cùng quân sĩ và việc dân Võ Ninh góp ngựa, gạo, rèn dao kiếm diễn ra cùng thời gian, đổi chỗ vẫn đúng. Thay bằng hai bước nối nhau rõ ràng. |
| lc | lc07 vs3 | Đáp án đúng ngắn hẳn (46 so với 65 đến 76 kí tự) nên dễ đoán; viết gọn các phương án sai. |
| lc | lc08 sai0 | Ghép chữ đúng vào thì thành "quyến luyến và phu nhân cũng không sa nước mắt", câu không xuôi, không rõ ai quyến luyến (truyện: phu nhân quyến luyến). |
| lc | lc09 sai2 | Lí do đi tìm giặc trong truyện là "quan quân lại đuổi về thôi", không phải vì không biết quan quân ở đâu; phần không đánh dấu phải đúng với truyện. |
| lc | lc09 sai3 | Truyện: chàng đã tuốt gươm, chỉ là "toan chém"; hòn đá "vỡ", không nói "vỡ đôi". Bé đọc kĩ có thể chạm vào chỗ này và bị tính nhầm. |
| lc | lc09 xep1 | Truyện: Hoài Văn cho quân nghỉ rồi theo Thế Lộc lên núi, không phải cả đoàn quân vào động; thẻ này còn mâu thuẫn với thẻ ngay trước. |
| lc | lc09 xep6 | Thẻ 1 "kể tình hình giặc" bao trùm luôn thẻ 2 "cho biết đại quân Thoát Hoan đóng khắp Lạng Giang", hai thẻ là một việc. |
| lc | lc09 vs9 | Câu hỏi đọc thành hai ý: hỏi vì sao không cười hay vì sao gật đầu. Tách ra cho rõ. |
| lc | lc09 vs12 | Phương án "biết rõ nơi đóng quân của Thoát Hoan" gần đúng với truyện (Thế Lộc vừa kể đại quân Thoát Hoan đóng khắp Lạng Giang, Hoài Văn nói "Ông biết giặc ở đâu, ta cùng đi đánh giặc"), dễ thành hai đáp án. |
| lc | lc10 sai1 | Chữ "Đức" viết hoa giữa câu, khác chữ đúng "đức Thánh Chèm", làm lộ chỗ sai. |
| lc | lc11 sai0 | "Súng thần công rúc lên" không xuôi, chữ "rúc" để ngoài làm lộ chỗ sai. |
| lc | lc11 sai1 | Truyện: tiếng trống vang lên rồi viên tướng mới quay ngựa chạy; đoạn tóm tắt đảo thứ tự ở phần không đánh dấu. |
| lc | lc11 xep1, lc11 xep2 | "Nhảy xuống yên ngựa" thành nhảy lên yên; truyện: "từ trên yên ngựa nhảy xuống". |
| lc | lc11 vs0 | Hỏi gộp "run bắn lên" (lúc mới thấy giặc kéo vào rất đông) với "tim đập đến vỡ ngực" (lúc lo giặc biết thần tướng giả) nên phương án "sợ giặc quá đông" cũng có lí. Chỉ hỏi chi tiết truyện nói rõ nguyên nhân. |
| lc | lc11 tk4 | "Áo quan" còn có nghĩa là quan tài, bé dễ hiểu sai. |
| lc | lc12 vs0 | Đáp án đúng ngắn hẳn (27 so với 35 đến 49 kí tự) và là câu duy nhất mở đầu bằng "Để" nên lộ. |
| lc | lc12 vs6 | Phương án "không muốn Thế Lộc bỏ lại đội quân" trùng ý câu "Mày chết thì chúng tao sống với ai?", thành hai đáp án cùng có lí. |
| lc | lc13 sai1 | Đoạn tóm tắt kể ngược: trong truyện Vương khen "Hậu sinh khả úy" trước, Hoài Văn mới giới thiệu Thế Lộc (xep2 cũng xếp như vậy); bé dễ chạm câu này là chỗ sai |
| lc | lc13 vs3 | Phương án "nghe tiếng hò hét của giặc vọng sang từ đỉnh đồi" gần trùng ý đáp án (Vương nghe reo hò và tưởng là giặc), dễ thành hai đáp án |
| lc | lc13 tk7 | Trong bài từ này tả tiếng kêu ("những tiếng kêu man rợ"), nghĩa và ví dụ cũ chỉ nói về tội ác |
| lc | lc14 sai0 | Cụm sai "đưa cung tên cho, bảo chàng" cụt nghĩa, lộ ngay là chỗ sai; Vương mới nói "sẽ dâng sớ" chứ chưa dâng |
| lc | **[NẶNG]** lc14 xep0 | Hai thẻ "trao đổi kỉ vật" và "Hoài Văn đi bộ bên Thế Lộc" cùng diễn ra trong buổi chia tay, truyện không nói việc nào trước; bé xếp đổi chỗ vẫn hợp lí mà bị chấm sai |
| lc | lc14 xep1 | Thẻ "sáu trăm hào kiệt nhìn lại bẫy đá, cây đa" có thể cùng lúc với cuộc trò chuyện của Thế Lộc và Quốc Toản; thay bằng việc đứng rõ trước lời dặn dò |
| lc | lc14 vs4 | Truyện không nói "bận việc ở triều đình"; Thế Lộc nói "Mày về kinh, vui dưới ấy, chả nhớ Thế Lộc đâu" |
| lc | **[NẶNG]** lc15 xep0 | Thẻ 1 là cảnh chung, không rõ trước hay sau việc dâng khí giới; thẻ 5 ghi đọc "suốt đêm" và thẻ 6 các chiến sĩ thích chữ có thể diễn ra cùng lúc |
| lc | lc15 xep1 | Trại dựng trên đỉnh đồi chỉ là tả cảnh, truyện không nói dựng trại trước hay sau khi dâng chiến lợi phẩm |
| lc | **[NẶNG]** lc15 xep2 | Thẻ lá cờ đua vẫy là tả cảnh, không có trước sau; trống canh hai, tiếng mài gươm và việc rót dầu đọc sách diễn ra cùng lúc nên đổi chỗ vẫn đúng |
| lc | lc15 xep3 | Thẻ 1 (thái độ của các vương hầu) là trạng thái kéo dài, thẻ 6 (máu ứa ra) cùng lúc với thẻ 5; thay bằng việc có thứ tự rõ |
| lc | **[NẶNG]** lc15 vs8 | Truyện có kể trước đó Hoài Văn thấy "chỗ kia đánh vật" nên phương án "vừa thấy tốp khác đang đánh vật" cũng hợp lí, thành hai đáp án |
| lc | lc15 vs10 | "Bởi vì sao?" là một câu, không phải "chữ"; truyện cũng không kể "không khí" đổi khác ở câu này, hỏi thẳng vào lời hịch cho rõ |
| lc | **[NẶNG]** lc16 xep0 | Cánh quân Toa Đô ở phía nam đánh cùng thời gian với cánh Thoát Hoan ở phía bắc, truyện không nói việc này xảy ra sau khi rước vua vào Thanh Hóa |
| lc | **[NẶNG]** lc16 xep1 | Hoa gạo nở, chim tu hú gọi hè, quân sĩ sốt ruột và "đã nhiều lần" Hoài Văn xin đi đánh là những việc song song, không xếp trước sau được |
| lc | lc17 vs11 | Câu đáp án "Vì để ngày mai..." lủng củng |
| lc | **[NẶNG]** lc18a xep4 | Tiếng loa (thẻ 2) chính là lời Triệu Trung loan tin và gọi hàng (thẻ 5, 6), vang lên cùng lúc Toa Đô hoang mang, nhảy thuyền; không có một thứ tự duy nhất |
| lc | lc18a vs7 | Chỉ ở lần giao đấu đầu Hoài Văn mới lùi thuyền; lần sau chàng áp sát mũi thuyền giặc, không lùi, nên "ở hai hiệp đầu" sai với truyện |
| lc | lc18b sai1 | Ghép chữ sai vào thành "tự trầm xuống sông mình bằng con dao", câu hỏng nên lộ ngay chỗ sai |
| lc | lc18b xep0, lc18b xep5 | Thẻ 5 là tả cảnh (mặt sông, khoang thuyền), kéo dài cùng lúc với các việc khác; thay bằng việc xảy ra ngay sau khi người Tống ra hàng |
| lc | **[NẶNG]** lc18b xep3 | Phu nhân nghe đồn từ trước, "hôm nay" mới có trận Hàm Tử và trai tráng ra giúp; thẻ cũ xếp trai tráng ra giúp trước là ngược thời gian. Thẻ 5 và 6 cũ cũng cùng lúc |
| lc | lc18b xep4 | Thẻ 2 (người ốm nằm la liệt trong khoang) là trạng thái có sẵn, thẻ 5 (lá cờ căng phồng) kéo dài suốt cuộc đuổi giặc; không có trước sau rõ ràng |
| lc | **[NẶNG]** lc18b xep8 | Trai tráng ra giúp, ông bà già gánh gạo ra mừng, mẹ Hoài Văn ra cửa sông diễn ra cùng lúc, truyện không nói ai trước ai sau |
| lc | lc18b xep9 | Mặt nước đỏ là cảnh kéo dài suốt trận, không rõ trước hay sau việc giằng con dao |
| lc | lc18b vs12 | Truyện có tả "bụi mù", "bóng chiều đổ xuống" và người mẹ mệt quá ngồi bệt xuống bờ đê, nên hai phương án sai cũ đúng một phần |
| lc | lc18b vs17 | Phương án "lá cờ ở quá xa, mắt kém" gần với truyện (phu nhân chỉ thấy loa lóa, cố đến gần để xem cho rõ), dễ thành hai đáp án |
| lc | lc18b vs18 | Truyện có tả mẹ già chống gậy lò dò bước nên phương án "tuổi cao, chống gậy đi chậm" cũng nghe đúng |
| dh | dh01 vs12 | Câu hỏi ghi “Trong câu…” nhưng câu trích không đúng nguyên văn truyện. |
| dh | dh02 vs15 | Giải thích nói đoạn trích bắt đầu từ lúc hai thần tới Phong Châu, nhưng ba khổ đầu giới thiệu Mỵ Nương và lòng yêu con của vua. |
| dh | dh07 vs1 | Câu trong ngoặc kép không đúng nguyên văn bài. |
| dh | dh07 tk3 | “ở phía nam cùng của Trái Đất” không xuôi tiếng Việt, dễ vấp khi đọc. |
| kh | kh02 vs1, kh02 vs3, kh03 vs1, kh04 vs2, kh05 vs1, kh07 vs2, kh09 vs1, kh10 vs3, kh11 vs1, kh13 vs0, kh13 vs1, kh15 vs1, kh16 vs2, kh16 vs3 | Đáp án đúng ngắn hẳn nên dễ đoán; rút gọn một phương án sai |
| kh | **[NẶNG]** kh12 vs1 | "Để xe đạp nhẹ hơn" đọc được thành "để đạp xe nhẹ hơn", mà bôi dầu xích đúng là làm xe đạp nhẹ hơn, nên thành hai đáp án đúng. Rút gọn thêm một phương án để đáp án đúng không ngắn nhất. |
| kh | **[NẶNG]** kh12 xep0 | Chuỗi cũ ghép từ hai đoạn khác nhau (lốp xe nói chung và đi xe đạp ngày mưa); "bóp nhẹ cả hai phanh" có thể xếp trước hay sau "rãnh lốp giúp nước thoát ra" đều hợp lí, truyện không nói thứ tự, cũng không kể xe dừng lại. |
| kh | kh08 ds0 | "học cách đánh mầm bệnh trước" dễ hiểu thành ra tay đánh trước. |
| kh | kh04 tk3 | "Khí ta thở ra" chưa đúng: hơi thở ra phần lớn là nitrogen; trong bài từ này chỉ khí sinh ra khi đốt than, củi. |
| kh | kh10 tk2 | "mọc thành cây mới" gộp cả nấm vào cây, trái với bài ("Nấm không phải là cây"). |
| st | st01 vs0, st01 vs1, st02 vs0, st02 vs1, st02 vs3, st03 vs2, st04 vs1, st04 vs3, st05 vs0, st05 vs1, st10 vs2, st10 vs3, st14 vs3 | Đáp án đúng ngắn hẳn nên dễ đoán; rút gọn một phương án sai |
| st | st06 vs3 | Phương án sai cũ quá gần lời mẹ "Nếu lỡ có mất tiền, con cũng cứ kể. Bố mẹ cần con hơn cần tiền", bé có thể thấy cũng đúng |
| st | st11 vs0 | Bài không nói lúc ấy có đông người hay không, lần sau lại nhấn mạnh "không có ai khác ở đó", nên phương án cũ có thể bị hiểu là đúng. Phương án mới sai rõ: Kiên kể chiều hôm trước, sáng sau đã nói xin lỗi |
| st | **[NẶNG]** st05 xep0 | Hai thẻ cuối đổi chỗ vẫn đúng, trong bài nhờ bố mẹ cất mật khẩu (đoạn 4) lại được nói trước xác nhận hai bước (đoạn 6). Bé xếp theo bài sẽ bị chấm sai. Đổi sang các việc xảy ra trong bài |
| st | st08 xep0 | Thẻ "tự sửa" và "kiểm tra" đổi chỗ vẫn đúng, bài không nói cái nào trước. Viết lại cho chỉ một thứ tự hợp lí: kiểm tra góp ý rồi mới sửa theo |
| st | **[NẶNG]** st09 xep0 | Không bấm thích, chụp màn hình, đến bên bạn đổi chỗ nhau vẫn đúng, bài nêu là "có nhiều cách" chứ không phải thứ tự. Đổi sang các việc xảy ra trong bài |
| st | st11 xep0 | "Cho bạn thời gian" và "Giữ đúng lời đã hứa" diễn ra cùng lúc, đổi chỗ vẫn đúng |
| st | st09 ds2 | Câu cũ sai ngữ pháp ("Người bị bắt nạt là do họ có lỗi") |
| vqt | vqt01 vs2, vqt02 vs0, vqt03 vs2, vqt04 vs1 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| vqt | vqt04 vs0 | Lời trích trong ngoặc kép chưa đúng nguyên văn truyện |
| ht | ht02 vs0 | Trong truyện vua đoán ra ngay khi nhìn, trước khi nghe câu trả lời; câu trả lời chỉ làm vua tin chắc. Hỏi "đoán ngay" thì đáp án lệch với truyện. |
| ht | ht03 xep0 | Chuyện vứt mũi sắt ở gậy là đoạn kể riêng, truyện không nói xảy ra trước hay sau chuyện hỏi các con. Thay bằng việc có thứ tự rõ. |
| ht | ht05 xep0 | Truyện kể chuyện Yết Kiêu xảy ra "trong lúc rút lui", tức cùng lúc với việc lui khỏi Chi Lăng, nên hai thẻ đầu không rõ trước sau. Thay thẻ đầu bằng việc chắc chắn xảy ra trước. |
| ht | ht08 xep0 | Truyện viết Hưng Đạo Vương "biết trước" giặc rút theo đường này, nên đóng cọc có thể trước khi giặc quyết định rút. Thay thẻ đóng cọc bằng việc có thứ tự rõ. |
| gl | gl01 tk0 | Trong bài là "nắng ấm và hanh", còn nóng bức chảy mồ hôi, nên nghĩa "hơi lạnh" trái với cách dùng trong bài. |
| gl | gl02 vs5 | "Không để lại chiếc áo bông" đọc được thành hai nghĩa (không giữ lại / không cho Hiên); "giúp bạn" không rõ bạn của ai; "lấy tiền khác" tối nghĩa. |
| gl | gl03 xep0 | Hai anh em nằm trong chăn nói chuyện cả trước lẫn sau khi mưa rào nổi lên, nên thẻ 1 và 2 đổi chỗ vẫn đúng. |
| gl | gl03 vs5 | Trong truyện, hai anh em nghĩ là chim vì nghe tiếng chiêm chiếp; nhớ câu chuyện cũ là lí do làm hai anh em thương và muốn cứu chim. Câu hỏi cũ không khớp đáp án. |
| gl | gl04 vs2 | Ông Bá chưa xuất hiện ở phần 1, bé chưa biết là ai. |
| gl | gl04 vs5 | "Người chồng cũ" dễ hiểu là đã bỏ nhau; truyện chỉ nói Hy giống bố như đúc. |
| gl | gl04 vs7 | Truyện viết "phẩm xanh", không phải thuốc; khớp với lời giải thích. |
| tho | tho01 tk1 | Nghĩa ghi "tiếng khóc" nhưng câu ví dụ lại nói tiếng dế, nghĩa và ví dụ không khớp nhau; đổi ví dụ cho đúng cách dùng trong bài |
| tho | tho07 vs4 | Đề đã nói rõ việc ấy "mình thấy không đúng" mà đáp án lại là hỏi rõ rồi mới quyết định: dạy lệch, không khớp tình huống; bài học của chó rừng là từ chối |
| tho | tho08 ds3 | Để "Đội nhà" trong ngoặc kép như trích lời Rùa, nhưng lời Rùa trong bài là "nhà cũng đội đi" |
| tho | tho08 vs2 | Giải thích nghĩa tục ngữ chưa đúng: "Chưa đỗ ông nghè đã đe hàng tổng" cười người chưa nên việc đã vội lên mặt |
| tho | tho09 vs1, tho13 vs1 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| tho | tho12 vs1 | Bài kể "Tờ báo nhỏ, in đơn sơ" nên phương án "không đủ chỗ cho bài dài" nghe cũng có lí, dễ thành hai đáp án; thay bằng phương án sai rõ (báo dành cho bà con vùng núi) |
| tho | tho12 vs3 | Tên bài trong truyện là "Hòn đá to" |
| dgv | dgv01 vs1, dgv02 vs2, dgv02 vs3, dgv03 vs4, dgv04 vs2, dgv04 vs4, dgv06 vs4, dgv09 vs1 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| dgv | dgv03 vs1 | "Chiếc nạng gỗ" cũng là dấu hiệu gã một chân mà lão Bin-li sợ, tức cũng liên quan bọn Phlin: bé chọn có lí mà bị chấm sai |
| dgv | dgv05 vs0 | lời giải trích "bạn tốt nhất đời" không đúng nguyên văn chương 3 ("người bạn đi biển tốt nhất đời") |
| dgv | dgv05 vs2 | "chung quanh trống trải" không có trong bài; bài chỉ nói mạch nước ngọt và hàng rào cọc cao |
| dgv | dgv08 vs4 | chỉ riêng đáp án đúng có chữ "Có lẽ" nên lộ |
| dgv | dgv09 vs5 | ba phương án sai đều mở bằng "Vì hắn", chỉ đáp án đúng không có chữ "Vì" nên lộ |
| hvd | hvd01 vs0, hvd06 vs3 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| hvd | hvd03 vs3 | năm 1869 đã có bộ đồ lặn mang bình khí (Rouquayrol và Denayrouze, 1864-1865), nên không phải điều tác giả tưởng tượng ra; giữ lại tàu ngầm chạy điện, khớp với bài |
| hvd | hvd05 ds2 | bài nói ông tìm ra đường ngầm "nhờ suy luận", thả cá là để kiểm tra; câu cũ dễ bị hiểu là Sai |
| hvd | hvd05 vs2 | chữ trong ngoặc kép không đúng nguyên văn; phương án "sinh ra ở đảo Xây-lan" cũng có thể đúng khi ông nói mình "vẫn là người của xứ sở ấy" |
| hvd | hvd06 vs4 | câu cũ không trả lời được bằng bài: trong bài tàu tới sát Cực Nam rồi lên bờ, bé làm theo bài sẽ chọn "ngay sát mép biển" và bị chấm sai. Nêu luôn sự thật trong câu hỏi, để bé tìm chi tiết tưởng tượng |
| hvd | hvd07 vs0 | món nợ là chuyện ở chương 5, chương này không nhắc; cần báo cho bé nhớ lại chương trước |
| rbs | rbs01 vs0, rbs02 vs0, rbs03 vs2, rbs04 vs0, rbs05 vs1, rbs05 vs2, rbs06 vs0, rbs06 vs3, rbs07 vs2, rbs07 vs3, rbs07 vs4 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| rbs | rbs03 vs4 | Phương án "gieo lúa đúng ngày" gần như đúng, vì chính phần giải thích nói biết ngày tháng giúp chàng gieo trồng: hai đáp án. Đáp án đúng cũng dài nhất. |
| rbs | rbs06 vs5 | Lời hỏi sai với truyện: hai người không gọi nhau như vậy, truyện không có chữ "người hầu", chỉ có Thứ Sáu được dạy gọi "Ông chủ". Bỏ phương án nói về màu da vì không hợp lứa tuổi. Đáp án đúng dài nhất. |
| rbs | rbs07 vs0 | Phương án cũ "ngủ quên hết trong rừng" đúng một nửa: truyện có kể bọn thuỷ thủ tản vào rừng ngủ nên bị đánh bất ngờ. |
| rbs | rbs04 ds3 | Câu cũ nói tiếng gọi ở "trong lều", nhưng theo truyện con vẹt đậu trên hàng rào, còn người ngủ trong lều là Rô-bin-xơn. |
| tom | tom01 vs0, tom02 vs2, tom02 vs3, tom02 vs4, tom03 vs1, tom03 vs2, tom03 vs3, tom03 vs4, tom04 vs2, tom04 vs3, tom05 vs2, tom05 vs3, tom06 vs3, tom07 vs2 | Đáp án đúng dài nhất nên dễ đoán; viết lại phương án sai cho dài tương đương, vẫn sai rõ theo truyện |
| tom | tom02 vs0 | Truyện không kể Tom "trồng cây chuối", cũng không nói Béc-ki "mới đến"; chỉ kể cậu làm đủ trò nhào lộn ngoài hàng rào để cô bé trong vườn chú ý. |
| tom | tom02 vs1 | Phương án cũ "hỏi một câu quá khó" dễ bị coi là đúng, vì Tom không trả lời nổi câu hỏi. Đáp án đúng cũng dài nhất. |
| tom | **[NẶNG]** tom04 vs1 | Phương án cũ "để các bạn ngủ ngoài trời khi mưa bão" có thật trong truyện và cũng là điều không nên: hai đáp án. |
| tom | tom04 vs5 | Đáp án cũ "không nỡ ăn trộm" sai với truyện: các cậu đã ăn trộm thịt rồi mới áy náy, khó ngủ. |
| tom | tom07 vs3 | Đáp án cũ có ý "biết giữ sức" nhưng truyện không kể; truyện kể Tom thà đi tìm đường còn hơn ngồi chờ, vừa đi vừa thả dây. |
| tom | **[NẶNG]** tom05 ds3 | Hai cách hiểu: trong truyện, người duy nhất luật sư của bác Pót-tơ gọi tên là Tom, mà Tom nói giúp bác, nên câu cũ có thể hiểu là Đúng. |
| tom | **[NẶNG]** tom06 xep0 | Chuyện trong hang được kể ngược lại từ "Hôm đi chơi", truyện không cho biết mẩu nến tắt trước hay sau lúc làng biết tin: hai thẻ cuối đổi chỗ vẫn hợp lí. |
| sh | **[NẶNG]** sh02 xep0 | Thẻ đầu cũ 'Hôm đoán đúng về ông khách tóc đỏ' xảy ra hôm nay, sau cả bốn việc kia (ông khách kể lại chuyện hai tháng trước). Bé xếp theo thời gian thật là đúng mà bị chấm sai. |
| sh | sh02 vs0 | Trích trong ngoặc kép thiếu chữ "khỏi" so với truyện. |
| sh | sh02 tk1 | "Có tiền triệu" theo tiền Việt chỉ là vài triệu đồng, dễ hiểu sai; trong truyện là nhà triệu phú người Mĩ. |
| sh | sh02 tk3 | Trong truyện là một hội không còn hoạt động; ví dụ cũ "Đám đông giải tán" dùng nghĩa khác (tản ra), không khớp phần nghĩa "không còn tổ chức". |
| sh | sh04 xep0 | Vợ bác mới là người tìm thấy viên ngọc, và lúc tìm thấy có thể trùng lúc Hôm đang suy luận về chiếc mũ. Đổi thành việc bác mang ngọc đến thì đúng truyện và rõ trước sau. |
| sh | sh04 vs0 | Câu trong ngoặc kép cũ không đúng nguyên văn truyện. |
| sh | sh05 vs0 | Câu hỏi cũ lủng củng, đọc thành "con ngỗng cũ cho biết điều gì". |
| sh | sh06 vs0 | Hai phương án cũ (người đi rất nhẹ; người mang nhiều thức ăn ngon) cũng là cách giải thích hợp lí vì sao chó im lặng, bài này chưa loại trừ được. Thay bằng hai phương án trái hẳn với việc chó không sủa. |
| sh | sh09 xep0 | Trong truyện bức tượng đã vỡ rồi Hôm mới lao ra bắt, không phải khi đang đập. |

## Bảng 2. Chỗ cần bố mẹ quyết

| Nhóm | Ở đâu | Chỗ cần quyết | Đề nghị |
|---|---|---|---|
| Toán 2, mức khó | p_mult 2 và 3, c_backward 3, w_age 3, w_cal 3, n2_do 3, m_share 2, g_cuts 3, l_row 3, n_digitsum 2, c_chain 2, n_plus8 | Mức trên chưa khó hơn mức dưới | Cho phép soạn câu mới ở mức cao, hoặc đổi câu giữa hai mức |
| Toán 6, mức khó | t6_order 2 và 3, n6_so 2, t6_seq 3, t6_sq 3, t6_gcd 3, t6_divs 3, t6_fadd 3, t6_dec 3, t6_rem 3, t6_age 3, t6_logic 3, t6_group 2, n6_xs 3, n6_dir 3, t6_league 1 | Mức HSG chưa khó hơn Nâng cao | Cho phép soạn câu HSG mới |
| Toán 2, ít câu | n_order 1 và 2, n_special 1, n_plus8, n_reverse 3, n_oddeven 1, n_hasdigit 1, p_mult 2, w_ratio 1, c_magic 1, m_groups 2, n2_tien 3, g_rope 1, g_fan, g_rects, g_sqgrid, g_paths, g_cuts, l_games, l_race, l_league | Mỗi mức chỉ có vài câu khác nhau, bé dễ nhớ đáp án | Mở rộng khoảng số, thêm hình, khi có dịp |
| Toán 6, ít câu | t6_order 3, n6_lt2 1, t6_last 2, t6_group 3, t6_league 1, t6_prob 3, t6_prime 1, t6_cal 3, n6_ps3 2 và 3, n6_pt 3, t6_pct 3 | Như trên | Như trên |
| Toán, đáp án không đổi | l_count 1 và l_count2 1 (luôn là 6), t6_tri 2 (luôn 50), t6_last 2 (luôn 3), n6_sn4 3 và nửa số câu n6_tn 3 (luôn 0) | Làm lần hai là nhớ đáp án | Đổi cách hỏi |
| Toán 6, Đúng hay sai | n6_ch 1, n6_tc3 3 | Khoảng 67% và 75% số câu là "Sai", chọn Sai thường đúng | Cho hai đáp án ngang nhau |
| Toán 6, trùng dạng | n6_hp và t6_sq; n6_tap2 và t6_mult; t6_last và n6_tc2; n6_dg với n6_doan, n6_dem; t6_age và n6_tuoi | Cùng một loại bài nhưng xếp ở hai mức khác nhau | Giữ để ôn lặp, hoặc thay câu của một bên |
| Toán 6, chương trình | t6_prob, "tia nằm giữa hai tia" ở n6_goc 2 và 3; tổng ra số âm ở t6_quick 3 | Có thể chưa học tới; chưa mở được sách giáo khoa để đối chiếu | Giữ như phần bồi dưỡng |
| Toán 2, chương trình | w_ratio (gấp mấy lần, chia cho 3, 4, 5), m_groups 3 (12 × 9) | Vượt sách lớp 2, tính được bằng cộng lặp | Giữ, hoặc giảm số |
| Toán 2, lời đề | p_mult 1 (tới 80 thìa đường một lần làm bánh), w_award 1 (đáp số có khi là 0 bạn) | Đúng toán nhưng hơi lạ | Giữ |
| Toán 6, cách trả lời | t6_dec, t6_fadd | Đang chọn đáp án, bàn phím đã gõ được dấu phẩy và phân số | Đổi sang gõ nếu muốn khó hơn |
| Bài giảng | Phần cấu tạo số (n_value 2, n_form 3, n_special); hinhphang, songuyen (n6_hp 2, n6_sn5 3, n6_sn4 3) | Còn vài kiểu câu chưa có ví dụ mẫu, lời giải từng câu đã đủ | Thêm mỗi kiểu một ví dụ ngắn |
| Lá cờ thêu sáu chữ vàng | lc09 vs4 và 13, vs8 và 12; lc10 vs0 và 7, 1 và 8, 2 và 9, 3 và 10, 4 và 11, 6 và 13; lc11 vs1 và 7, 2 và 9; lc17 vs4 và 9, 6 và 11; lc18b vs2 và 13, 12 và 18, 9 và 15 | 15 cặp câu gần trùng ý, lời giải câu trước lộ đáp án câu sau | Cho phép thay câu thứ hai của mỗi cặp |
| Câu dựa vào phần trước | rbs05 vs4, rbs06 vs3, tom07 vs4 | Nhắc lại chi tiết của bài trước | Giữ nếu bé đọc lần lượt |
| Câu ngoài truyện | gl05 vs8 (bị chó cắn phải làm gì) | Đúng và có ích nhưng không có trong truyện | Giữ |
| Số khẩn cấp | an07, an08, an12, an15 | 113, 114, 115 đang được gộp dần về 113 | Giữ, xem lại trong năm 2027 |
| Đồng dao | dd03 ("Bắt dế đi tìm"), dd04 (đoạn cuối) | Có nhiều dị bản, chưa rõ nguồn của bản đang dùng | Giữ |
| Thơ | tho08 (hai bài), tho10 ("sẽ đưa vèo", "ôm cần"), tho13 ("Ngọn giáo non sông") | Bản chép khác bản hay gặp, chưa mở được bản in | Đối chiếu với sách của nhà |
| Hai vạn dặm | hvd06 p6 và p9 | Không khí "đủ hai ngày" nhưng "ngày thứ sáu" mới cạn | Giữ, hoặc thêm một ý về bình khí lặn |

## Bảng 3. Chỗ nghi sai trong phần truyện (chưa sửa)

| Sách, bài | Câu đang có | Đề nghị | Căn cứ |
|---|---|---|---|
| ck, ck02 | Cô út lấy dao khoét bụng cá chui ra, lấy hai hòn đá cọ mạnh vào nhau cho bật lửa | Bố mẹ đối chiếu với bản sách; nếu bản sách không viết vậy thì đổi thành lấy hòn đá lửa chồng đưa để đánh lửa | Đoạn p10 kể chồng đưa một hòn đá lửa để phòng khi dùng đến, p12 lại cọ hai hòn đá, chi tiết không khớp trong bài. Chưa mở được nguyên văn để so, chắc vừa. |
| ck, ck09 | Trời núng thế, đành mời Cóc vào. | Trời túng thế, đành mời Cóc vào. | Theo trí nhớ, bài Cóc kiện Trời (Tiếng Việt 3 tập 2) viết 'túng thế'. Hai từ đều có nghĩa hợp câu. Chưa mở được bản sách để kiểm, chắc vừa. Nếu đổi thì phải đổi cả từ khó 'núng thế'. |
| vi, vi03 | "Lúc ấy, các màu vàng, màu đỏ mới hiện ra." (p5) | Có thể để nguyên vì là cách nói đơn giản. Muốn thật đúng: "Lúc ấy, màu vàng mới hiện ra, lá còn tạo thêm màu đỏ." | Kiến thức sinh học phổ thông (chắc về nguyên lí, mức nhẹ): sắc tố vàng có sẵn trong lá, lộ ra khi diệp lục mất; sắc tố đỏ (anthocyanin) phần lớn được tạo mới khi lá sắp rụng. |
| dd, dd02 | Các tiếng cuối câu gọi nhau: dẻ với trẻ, quê với dê, nhà với gà, nống với trống. Đó là vần. | Tiếng cuối câu trên gọi một tiếng ở câu dưới: dẻ với trẻ, quê với dê, nhà với gà, nống với trống. Đó là vần. | Chắc. Theo chính bài in ở trên: trẻ, dê, gà, trống là tiếng thứ hai của câu dưới, không phải tiếng cuối câu (vần lưng). |
| dd, dd10 | tiếng cuối câu sáu cùng vần với tiếng thứ sáu của câu tám: mưa với đưa, đông với trong, ra với bà. | Bỏ cặp "đông với trong", chỉ giữ "mưa với đưa, ra với bà" (hoặc ghi "đông với trong gần vần nhau"). | Chắc. "đông" có vần ông, "trong" có vần ong: chỉ là vần gần giống, bé lớp 2 học vần sẽ thấy khác nhau. |
| dd, dd07 | Tên mỗi con chim lại cùng vần với tiếng gọi họ hàng đứng cạnh | Tên nhiều con chim lại cùng vần với tiếng gọi họ hàng đứng cạnh | Chắc, lỗi nhẹ. "Sáo đen là em": đen vần en, em vần em, không cùng vần; bài cũng chỉ nêu bốn cặp. |
| ng, ng14 | Cây sồi to khoẻ thì gãy đổ, còn đám sậy mềm mại vẫn nguyên vẹn. (p5) | Có thể đổi "gãy đổ" thành "bật gốc" cho khớp đoạn trên. | Đoạn p4 kể cây sồi "bật cả gốc rễ, đổ nằm giữa đám sậy", không gãy thân. Lệch nhỏ trong chính bài, không sai cốt truyện (mức chắc: vừa). |
| pino, pi08 | Một tuần có sáu ngày thứ bảy và một ngày chủ nhật! | Bản gốc: "sáu ngày thứ năm và một ngày chủ nhật". Giữ như cũ cũng được vì dễ hiểu với bé; chỉ sửa nếu bố mẹ muốn sát nguyên văn (khi đó sửa cả câu hỏi vs2). | Nguyên văn tiếng Ý của Collodi, chương 30: "ogni settimana è composta di sei giovedì e di una domenica" (thời ấy trẻ em Ý nghỉ học thứ năm). Nhớ chắc, chưa mở lại bản gốc để đối chiếu. |
| lc, lc05 | Vương bảo Hoài Văn: - Chú mong cháu khôn lớn, trở thành người tôi hiền tướng giỏi. (p20) | Ngắt dòng trước "- Chú mong cháu khôn lớn" như các lời thoại khác. | Lỗi trình bày: mọi lời thoại khác trong chương đều xuống dòng riêng, chỉ chỗ này dính vào đoạn kể. Chắc về cách trình bày, chưa đối chiếu bản in. |
| lc, lc07 | ra đi không bận thê noa (nghĩa là: Vợ con). | Bỏ phần "(nghĩa là: Vợ con)" khỏi lời nhân vật, chuyển "thê noa" sang mục từ khó. | Lời chú chen giữa lời thoại của người tướng già, gần như chắc là chú thích của người gõ, không phải nguyên văn. Chưa đối chiếu được bản in. |
| lc, lc08 | thái tử nhà Nguyên là Trần Nam Vương Thoát Hoan | Trấn Nam Vương | Tước của Thoát Hoan là Trấn Nam Vương; chính quyển này ở lc12 viết "vài trăm quân của Trấn Nam Vương mất xác", "ra mắt Trấn Nam Vương". Chắc. |
| lc, lc11 | Viên tướng giặc nhìn lên trên dốc hắn giật mình vì lại trông thấy một lá cờ đề sáu chữ | Thêm dấu phẩy: "nhìn lên trên dốc, hắn giật mình" | Thiếu dấu phẩy giữa hai vế, có thể lỗi gõ; chưa đối chiếu được bản in. |
| lc, lc12 | Nghe Thế Lộc kể lại chuyên bắt hụt Trần Ích Tắc | kể lại chuyện bắt hụt Trần Ích Tắc | Lỗi gõ thiếu dấu nặng, chắc. |
| lc, lc13 | Vương nắm chắc đuôi kiếm trong tay và nói | chuôi kiếm | Kiếm cầm ở chuôi, nghi lỗi gõ. Suy từ ngữ cảnh, chưa đối chiếu được bản in |
| lc, lc13 | chống giữ với giặc suốt từ sáng đến chiều tối | Xem lại bản in, có thể là "từ trưa đến chiều tối" | Không chắc, có thể do nguyên tác. Nguyễn Lĩnh ở chương XII nói "Từ trưa hôm qua, đại vương nó đánh nhau với giặc"; chương XIII cũng viết Vương gặp Nguyễn Lĩnh "trưa hôm qua" |
| lc, lc15 | giặc Nguyên với ta là cái thù không đợi trời chung | không đội trời chung | Khá chắc: cùng bài, đoạn trích hịch phía trên viết "không đội trời chung" |
| lc, lc16 | tôi quyết phá tan giặc giữ | giặc dữ | Khá chắc là lỗi chính tả; chương IV viết "chém đầu giặc dữ" |
| lc, lc17 | say sưa ngắm cảnh vật huyền huyền ảo ảo: - Cơ đồ này há lại để vào tay kẻ khác ư? | Xuống dòng trước lời thoại "- Cơ đồ này..." | Các lời thoại khác đều đứng riêng một đoạn, chỗ này bị dính đoạn |
| lc, lc18a | hai bên là một lũ tướng hậu vệ | tướng hộ vệ | Đoạn sau trong cùng bài viết "Lũ tướng hộ vệ", "Bọn tướng hộ vệ". Suy từ ngữ cảnh, chưa đối chiếu được bản in |
| lc, lc18a | Hai lần ta không đánh được nó rồi? Làm thế nào? | Hai lần ta không đánh được nó rồi! (hoặc dấu chấm) | Câu kể, không phải câu hỏi, nghi lỗi dấu câu. Suy từ ngữ cảnh, chưa đối chiếu được bản in |
| lc, lc18b | lưỡi cứng lại không nói lên lời | không nói nên lời | Lỗi chính tả: cùng bài, đoạn người mẹ viết đúng "không nói nên lời" |
| lc, lc15 | hai chữ SÁT THÁT . Mắt Hoài Văn hoa lên (lc17 cũng có "cửa Hàm Tử .") | Bỏ dấu cách thừa trước dấu chấm | Lỗi trình bày |
| dh, dh05 | Hôm nay là ngày khai giảng đầu tiên ở nước Việt Nam Dân chủ Cộng hoà. | Ngày hôm nay là ngày khai trường đầu tiên ở nước Việt Nam Dân chủ Cộng hoà. (Nếu sửa thì sửa theo câu trích trong giải thích vs1.) | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | cái cảnh nhộn nhịp tưng bừng ở khắp các nơi | cái cảnh nhộn nhịp tưng bừng của ngày tựu trường ở khắp các nơi | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | Các em đều hết thảy vui vẻ | Các em hết thảy đều vui vẻ | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | từ giờ phút này giở đi, các em được nhận một nền giáo dục hoàn toàn Việt Nam | từ giờ phút này giở đi, các em bắt đầu được nhận một nền giáo dục hoàn toàn Việt Nam (sửa thì sửa theo câu trích trong giải thích vs9) | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | Các em được nhận sự may mắn đó là nhờ… | Các em được hưởng sự may mắn đó là nhờ… (sửa thì sửa theo câu trích trong giải thích vs2) | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | siêng năng học tập, nghe thầy, yêu bạn | siêng năng học tập, ngoan ngoãn, nghe thầy, yêu bạn (sửa thì sửa theo câu trích trong giải thích vs7) | Đối chiếu bản thư trên Báo Nhân Dân điện tử (nhandan.vn, “Thư Bác Hồ gửi các học sinh năm 1945”) và bản trong SGK Tiếng Việt 5 Kết nối tri thức (vietjack.com chép): hai nguồn khớp nhau ở chỗ này. Chắc. |
| dh, dh05 | theo kịp các nước trên hoàn cầu | theo kịp các nước khác trên hoàn cầu | Báo Nhân Dân: “các nước khác trên hoàn cầu”; trang chép SGK Tiếng Việt 5 KNTT: “các nước khác trên toàn cầu”. Cả hai đều có chữ “khác”. Khá chắc. |
| dh, dh05 | Hà Nội, ngày 4 tháng 9 năm 1945 | Kiểm lại nguồn của ngày 4; nếu không có thì ghi “Tháng 9 năm 1945”. (Giải thích vs8 có nhắc “đầu thư có ngày tháng”, đáp án vs8 có “ngày viết”: nếu bỏ hẳn dòng này thì phải sửa vs8.) | Báo Nhân Dân ghi “(Tháng 9-1945)” ở cuối thư; trang chuyên đề của báo ghi 5/9/1945; SGK không ghi dòng này. Không tìm thấy nguồn nào ghi ngày 4. Mức chắc: vừa. |
| dh, dh02 | Nhà lớn, đồi con lổm ngổm bò | Đối chiếu bản in; có thể là “lổm cổm bò”. Nếu sửa thì sửa theo vs4 (câu hỏi, giải thích) và vs13; đáp án “từ láy” vẫn đúng. | Trang loigiaihay.com chép văn bản trong SGK Ngữ văn 9 Chân trời sáng tạo ghi “lổm cổm bò”. Chỉ một nguồn, chưa đối chiếu được bản in. Mức chắc: vừa. |
| dh, dh02 | Trừ có ai ngang vì thần nhân. / Dậm chân rung khắp làng gần quanh. | Đối chiếu bản in: “ngang vị thần nhân”, “Giậm chân” (đúng chính tả ngày nay là “giậm”). | Cùng trang loigiaihay.com nói trên. Trang này cũng ghi “hộ mây”, có vẻ là lỗi gõ của họ, nên không coi là căn cứ chắc. Mức chắc: thấp đến vừa. |
| dh, dh01 | Bác McGregor đang quay lưng xới hành, và phía sau bác chính là cánh cổng! | …và phía trước bác, xa hơn một chút, chính là cánh cổng! | Nguyên bản: “His back was turned towards Peter, and beyond him was the gate!”. Bác quay lưng về phía Peter, cổng ở phía bên kia bác (trước mặt bác), không phải sau lưng. Chắc về nghĩa câu gốc; bản kể lại nên chỉ lệch nhẹ, không ảnh hưởng câu hỏi. |
| dh, dh08 | Đến năm 2013, cả 63 tỉnh, thành phố đều tham gia, và lượng điện bớt dùng đã lên tới 401 000 số. | …và cả nước bớt dùng 401 000 số điện. (bỏ “đã lên tới”) | Theo bài về Giờ Trái Đất ở Việt Nam trên communities.springernature.com: 2010 là 500 000, 2011 là 400 000, 2012 là 546 000, 2013 là 401 000 kWh, nên 2013 thấp hơn 2012; “đã lên tới” dễ hiểu là tăng dần. |
| kh, kh16 | Theo luật, các gia đình ở nước ta phải phân loại rác sinh hoạt. | Hiện vẫn đúng, chưa cần sửa. Sau ngày 1/3/2027 nên xem lại, có thể thêm "theo cách và lộ trình của từng tỉnh, thành phố". | Luật Bảo vệ môi trường 2020 bắt buộc hộ gia đình phân loại. Luật 46/2026/QH16 sửa đổi, hiệu lực 1/3/2027 (văn bản hợp nhất 181/VBHN-VPQH). Dự thảo khi Quốc hội bàn (VietnamPlus 6/11/2026) giao UBND cấp tỉnh quyết định phương thức, lộ trình. |
| vqt, vqt06 | Mỗi tấm do hai mươi người lính khoẻ khiêng đi trước, lưng giắt dao ngắn. Hai mươi người khác cầm vũ khí theo sau. | Không bắt buộc sửa. Nếu muốn khớp bản dịch Hoàng Lê nhất thống chí (hồi 14) thường in trong sách giáo khoa thì là "mười người khiêng một bức"; hoặc thêm "có sách chép là mười người". | Theo trí nhớ của người soát (mức chắc: khá, chưa mở được bản gốc): Hoàng Lê nhất thống chí chép mười người khiêng một bức, hai mươi người cầm binh khí theo sau; Việt Nam sử lược chép hai mươi người khiêng một mảnh, hai mươi người theo sau. |
| ht, ht02 | Vua Mông Cổ Hốt Tất Liệt diệt xong nhà Tống, chiếm cả Trung Quốc, đặt tên nước là Nguyên. | Đảo lại: Hốt Tất Liệt đặt tên nước là Nguyên, rồi diệt xong nhà Tống, chiếm cả Trung Quốc. | Quốc hiệu Nguyên đặt năm 1271, nhà Nam Tống mất năm 1279. Chắc (kiến thức chung, chưa mở nguồn đối chiếu). |
| ht, ht02 | Tháng 10 âm lịch năm 1282, tin báo về: giặc lấy cớ mượn đường đi đánh Chiêm Thành | Tháng 8 âm lịch năm 1282 tin báo về; tháng 10 vua họp ở bến Bình Than. | Đại Việt sử ký toàn thư (dẫn trong Toàn tập Trần Nhân Tông, Lê Mạnh Thát): Lương Uất báo tin tháng 8, hội nghị Bình Than tháng 10. Chắc. |
| ht, ht06 | Ông vốn thuộc dòng dõi vua Lê Đại Hành, vì có công nên được mang họ nhà vua. | Ông vốn thuộc dòng dõi vua Lê Đại Hành, từ đời ông cha làm quan đã được ban họ nhà vua. | Theo trí nhớ, Toàn thư ghi ông, cha làm quan đời Thái Tông, được ban quốc tính; Wikipedia tiếng Anh lại nêu lí do ông lấy công chúa Thuỵ Bảo. Chắc vừa: không thấy nguồn nào ghi "vì có công". |
| gl, gl02 | Thằng Cúc, con Xuân, con Tý, con Túc sán gần... / Thằng Xuân đến mó vào chiếc áo của Sơn | Hai câu gọi Xuân khác nhau (con / thằng); có thể câu đầu là "thằng Xuân". Đối chiếu sách in. | Bản trên hoatieu.vn cũng có đúng chỗ lệch này, nên có thể lỗi từ bản chép trên mạng. Chưa có sách in để so. |
| gl, gl02 | em Duyên ngày trước vẫn cùng nói với Hiên đùa nghịch ở vườn nhà | Có thể là "vẫn cùng chơi với Hiên, đùa nghịch ở vườn nhà". Đối chiếu sách in. | Câu không xuôi nghĩa; bản trên hoatieu.vn cũng chép "cùng nói với Hiên". Chưa có sách in để so. |
| gl, gl03 | đã thấy chị Hai đứng phích nước ở đầu bàn | Có thể là "đứng pha nước ở đầu bàn". Đối chiếu sách in. | "Đứng phích nước" không thành nghĩa. Không tìm được bản khác trên mạng để so. |
| gl, gl03 | Chúng tôi lại nghe thấy tiếng vẫn cái tiếng chiêm chiếp ban nãy bây giờ hình như yếu ớt hơn. | Có thể thừa chữ "tiếng" hoặc thiếu dấu phẩy: "lại nghe thấy tiếng, vẫn cái tiếng chiêm chiếp ban nãy". Đối chiếu sách in. | Câu không xuôi. Không tìm được bản khác để so. |
| gl, gl05 | Cái đói kém đến chen lần trong các phố chợ. | Có thể là "chen lấn" hoặc "len lần". Đối chiếu sách in. | "Chen lần" lạ nghĩa. Các bản trích trên mạng đã mở không có câu này để so. |
| tho, tho12 | Năm 1942, nước ta còn bị Pháp và Nhật chiếm đóng. Ở Cao Bằng, Bác Hồ ra tờ báo Việt Nam độc lập. | Năm 1941, ... Ở Cao Bằng, Bác Hồ ra tờ báo Việt Nam độc lập. (rồi nói năm 1942 báo đăng ba bài thơ này; nhớ giữ khớp câu "Ba năm sau, tháng Tám năm 1945" ở đoạn cuối) | Chắc: báo ra số đầu ngày 1/8/1941 (ussh.vnu.edu.vn, bài Nguyễn Ái Quốc với báo Thanh niên và báo Việt Nam độc lập). Năm 1942 là năm in các bài thơ, không phải năm lập báo |
| tho, tho04 | Bẻ cây làm gậy nhắm làng xông vô. | Bẻ cây làm gậy nhằm làng xông vô. | Khá chắc: văn bản "Lục Vân Tiên cứu Kiều Nguyệt Nga" trên loigiaihay chép theo sách học là "nhằm làng"; "nhắm" là cách ghi khác, nghĩa như nhau |
| tho, tho13 | Phan Kế Bính dịch như sau: ... Non nước ấy nghìn thu. | Hoặc ghi "Trần Trọng Kim dịch" và giữ "ấy"; hoặc giữ Phan Kế Bính và chép "Non nước đấy nghìn thu". Nếu đổi tên người dịch thì phải đổi cả thẻ cuối của câu xếp thứ tự (tho13, xep 0) | Khá chắc: "Hưng Đạo vương" của Phan Kế Bính, hồi 8 (Wikisource) chép "Non nước đấy nghìn thu"; bản có chữ "ấy" thì Thi viện (và SGK Ngữ văn 7 cũ, theo trí nhớ) ghi Trần Trọng Kim dịch |
| tho, tho13 | Ba bài thơ của ba con người, cách nhau hàng trăm năm, cùng chung một lòng yêu nước. | Ba bài thơ ở hai triều đại, cách nhau hai trăm năm, cùng chung một lòng yêu nước. | Chắc: Trần Quang Khải và Phạm Ngũ Lão cùng thời, cùng đánh quân Nguyên; chỉ bài thứ nhất (1077) cách hai bài sau khoảng hai trăm năm. Bài thứ nhất cũng không rõ tác giả |
| tho, tho06 | CON NHÁI MUỐN TO BẰNG CON BÒ (chép tới "vỡ ra chết liền") | Thêm "(trích)" ở tên bài, hoặc chép đủ bốn câu kết ("Ở đời lắm kẻ thật điên..." đến "...cơ nghiệp tan tành") | Chắc: bản Nguyễn Văn Vĩnh trên Wikisource còn bốn câu kết; các bài trích khác trong quyển đều có ghi "(trích)" hoặc dấu "…". Phần đã chép thì đúng chữ |
| dgv, dgv05 | Trong lúc vượt sang bờ, ông Rét-rút, người gác rừng già của ông Tri-lô-ni, trúng đạn mất. | Vừa tới ngôi nhà gỗ, ông Rét-rút, người gác rừng già của ông Tri-lô-ni, trúng đạn mất. | Nguyên tác chương 18: Redruth bị bắn từ bụi cây khi cả nhóm đã lên bờ, đang đi bên ngoài hàng rào cọc, không phải lúc đi xuồng (đã đối chiếu bản tiếng Anh trên mạng). Chắc. |
| hvd, hvd01 | dài hình thoi | dài, hình con thoi (thuôn nhọn hai đầu) | Nguyên tác: "un objet long, fusiforme" (đã đối chiếu bản tiếng Pháp). Lớp 6 học "hình thoi" là hình bốn cạnh bằng nhau nên dễ hiểu sai. Chắc. |
| hvd, hvd06 | Chim cánh cụt, hải cẩu, hải mã nhiều vô kể | Bỏ "hải mã", hoặc đổi thành "voi biển" | Hải mã (con moóc) chỉ sống ở vùng Bắc Cực, không có ở Nam Cực: chắc. Theo trí nhớ thì chính Véc-nơ viết "morses" (sai từ nguyên tác), chưa mở lại được chương này để đối chiếu. |
| hvd, hvd06 | "Biển trống trải!" | "Biển thoáng rồi!" (biển không còn băng phủ) | Theo trí nhớ, nguyên tác là "La mer libre !", nghĩa là mặt biển không bị băng phủ; "trống trải" gợi sự vắng vẻ. Khá chắc, chưa mở lại được bản gốc chương này. |
| rbs, rbs07 | Ngày 19 tháng Mười hai năm 1686, tôi rời đảo, sau hai mươi tám năm, hai tháng và mười chín ngày. | Nên giữ nguyên. Nếu muốn thì thêm lời chú: tính từ 30/9/1659 (bài rbs03) chỉ được hai mươi bảy năm, chỗ lệch này có sẵn trong nguyên tác. | Nguyên tác của Đi-phô ghi đúng như vậy ("eight-and-twenty years, two months, and nineteen days"); theo trí nhớ, khá chắc, chưa mở lại bản gốc. |
| sh, sh06 | Nhưng cột điện báo ở đây cách nhau sáu mươi thước. | "sáu mươi thước Anh" (khoảng 55 mét). Nếu sửa thì sửa cả giải thích ds0 của sh06. | Nguyên văn "Silver Blaze": "the telegraph posts upon this line are sixty yards apart". "Thước" không ghi rõ thì dễ hiểu là mét. Chắc về nguyên văn; mức nhẹ, không ảnh hưởng cốt truyện. |
