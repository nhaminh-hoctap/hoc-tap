# Soát độc lập nội dung mới: Tủ sách, Toán nâng cao lớp 1, Ngữ văn 7, mầm non (27/12/2026)

Nhánh `duet/soat-noi-dung-moi`, tách từ `773390e`. Không đụng giao diện, sao, xu, thưởng, cách lưu dữ liệu; không đổi thứ tự hay mã, không xoá câu nào. Phần truyện (`p`, `nhac`) giống hệt `773390e`.

| Phần | Số chỗ sửa | Trong đó nặng | Đã soát |
|---|---|---|---|
| Tủ sách mới | 836 | 138 | Đủ 24 quyển, 1046 bài |
| Toán nâng cao lớp 1 | 34 | 0 | Đủ 39 dạng, 3 mức, 10 bài giảng |
| Ngữ văn 7 | 99 | 19 | Đủ 18 bài mới, 3 mức, 18 bài giảng |
| Mầm non | 43 | 3 | 1.000 từ kèm tranh, Tập tô, Tinh mắt, 80 bài Khám phá tháng 6 đến 9 |

Bảng 2 có 26 dòng cần bố mẹ quyết. Bảng 3 có 36 chỗ nghi sai trong truyện.

## Đã thử thế nào

- **Tủ sách:** mỗi bài được đọc hết và soát từng câu; mọi chỗ sửa được duyệt lại lần hai bởi một lượt đọc khác, chỉnh tiếp 56 chỗ. So bằng máy với `773390e`: chỉ `ds`, `xep`, `vs`, `tk` thay đổi, số câu, số thẻ, số phương án và vị trí đáp án giữ nguyên. Câu có đáp án đúng dài hẳn: từ 339 còn 0. Các sách này không có mục `sai` ("Tìm chỗ sai") nên không có gì để soát ở mục đó.
- **Toán nâng cao lớp 1:** 63.900 câu trên bản đã sửa (500 đến 600 câu mỗi dạng, mỗi mức), giải lại bằng chương trình riêng chỉ đọc lời đề và hình, tất cả đều khớp. Không có NaN, undefined, số âm, số quá 100. Trước khi sửa cũng không có câu nào sai đáp số; lỗi nằm ở số vượt lớp, đáp án không đổi, lời giải và bài giảng.
- **Ngữ văn 7:** đọc từng câu, rồi cho máy sinh 45.450 câu trên bản đã sửa: không trùng phương án, không ô rỗng, không còn chữ `<b>`, `<i>` hiện nguyên trên nút.
- **Mầm non:** 87.529 câu trên bản đã sửa (Trạm Số, Chữ, tiếng Anh, nhớ lâu, Tinh mắt, 1.800 mê cung): luôn đúng một đáp án, mê cung luôn có đường tới đích. Đã xem đủ 1.000 tranh. Từ tiếng Anh giữ nguyên, chỉ sửa nghĩa.
- **`python3 -I tools/hoctap.py kiemtra`:** đạt trước mỗi commit.

## Chưa kiểm được

- **Chưa chạy `trinhduyet`**, máy này không có trình duyệt. Nên xem trên iPad và điện thoại: hình mới của h1_tamgiac mức 2, 3; h1_gio mức 3 (thêm đồng hồ); hình tháp số trong bài giảng "Dãy số"; các tranh `img:sam/…` ở bài Khám phá.
- **Không có SGK Ngữ văn 7** để so (Bảng 2, dòng 11 đến 19), và **chưa so truyện dịch với bản gốc**.
- Mười bài Ngữ văn 7 cũ (w1, w4, w7…) và Khám phá tháng 12, 1 đến 5 không thuộc nội dung mới nên không soát lại.
- Toán lớp 1: h1_tamgiac, h1_chia, h1_boc, h1_lapso, h1_gop10 mức cao có thêm kiểu câu mới vì trước đó đáp án luôn là một số.

## Bảng 1. Các chỗ đã sửa

Số sau `xep`, `ds`, `vs`, `tk` là vị trí câu trong bài, đếm từ 0. Nội dung cũ và mới xem bằng `git diff 773390e`.

### 1a. Tủ sách mới

Lỗi nặng (bé làm đúng vẫn bị chấm sai, hai đáp án đúng, hoặc không trả lời được từ bài):

| Bài, mục | Sửa gì | Vì sao |
|---|---|---|
| hp32 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ tối nghĩa ("bao nhiêu lần mà thế nào?") và trong bài này ông chỉ nhắc xe một lần, không đếm được "nhiều lần". |
| kv0501 xep0 | Thay 2 thẻ | Thẻ 'ngày nào cũng ra ngoài đi dạo' và thẻ 'để ý đoạn tường' là việc lặp lại, bài không nói trước hay sau bữa ăn sáng, nên đổi chỗ vẫn đúng. |
| kv0504 xep0 | Thay 1 thẻ | Martha nói 'Gió đấy' hai lần, trước lúc cửa bật tung và cả sau khi đóng cửa, nên thẻ 'Martha bảo đó là tiếng gió' xếp được ở hai chỗ. |
| kv0504 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này chỉ nói Mary biết 'thương xót một người', không nói là ai (chuyện ông Craven mất vợ ở bài trước), mà cô Betty đau răng lại có trong bài nên bé dễ chọn sai. |
| kv0902 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nhắc gì đến Ấn Độ nên câu cũ không trả lời được từ bài. Thêm dữ kiện vào câu hỏi. |
| kv0905 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Phương án "Bà nghèo hơn mọi người mẹ cô bé từng biết" cũng đúng theo truyện (nhà Martha rất nghèo), bé dễ chọn mà bị chấm sai. |
| kv1001 xep0 | Thay 5 thẻ | Các thẻ cũ (dọn cỏ, tìm mầm, tưởng tượng vườn hoa, thân với bác Ben) đều lặp lại trong cùng một tuần, đổi chỗ vẫn đúng. Xếp lại theo chuỗi trước sau rõ ràng trong bài. |
| kv1003 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi "bà chủ trẻ có thể là ai", nhưng bài này không hề nhắc đến bà Craven hay việc ông Craven mất vợ, bé không suy ra được. Đổi sang câu trả lời được từ bài. |
| kv1205 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Ý nghĩa bức vẽ phải dựa vào câu "an toàn như chim hét" ở bài kv1105, và đến bài kv1301 Mary mới hiểu ra. Chỉ đọc bài này thì "tìm được tổ chim mới" cũng hợp lí. |
| kv1306 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài không hề nhắc tên Dickon nên không trả lời được từ bài. Đổi sang hỏi mục đích có trong lời Mary. |
| kv1401 xep0 | Thay 1 thẻ | Martha nói lo mất việc cả trước lẫn sau khi Mary kể chuyện hát ru, nên hai thẻ 3 và 4 đổi chỗ vẫn đúng. |
| kv1501 xep0 | Thay 5 thẻ | "Trời mưa thêm một tuần" và "trò chuyện hàng giờ mỗi ngày" xảy ra cùng lúc, việc Mary nghĩ về Colin cũng kéo dài suốt tuần, nên không có một thứ tự đúng duy nhất. |
| kv1505 xep0 | Thay 1 thẻ | Hai bạn ngồi im suốt cả đoạn, kể cả sau khi Dickon bảo làm như cỏ cây, nên thẻ 1 và 2 đổi chỗ vẫn hợp lí. Đổi thành lúc ngồi xuống. |
| kv1705 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài không nói Mary đã vào vườn nên không thể biết là "tận mắt thấy". Nêu sẵn điều đó rồi hỏi vì sao cô nói "có lẽ". |
| kv1705 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Hỏi so với đầu chương, mà đầu chương nằm ở bài khác; trong bài này Mary dịu dàng từ đầu đến cuối. |
| kv1907 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi vì sao lời Mary "nghe quen quen", đáp án là lời Dickon ở chương 18. Chỉ đọc bài này thì không trả lời được. |
| kv2105 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi lời bác Ben sai ở đâu, nhưng phải sang bài sau (kv2106) mới biết Colin không tật và bác chỉ nghe đồn. |
| kv2202 xep0 | Thay 5 thẻ | Thẻ cũ xếp theo chuyện xưa bác Ben kể lại, còn trong bài thì bác gặp Colin trước rồi mới kể. Bé xếp theo bài sẽ bị chấm sai. |
| kv2504 xep0 | Thay 1 thẻ | Bài nói Mary đã nhận thấy tấm rèm từ HÔM TRƯỚC, nên thẻ "Mary nhận ra tấm rèm đã được kéo ra" xếp lên đầu vẫn đúng. Thay bằng việc chỉ xảy ra chiều hôm ấy. |
| kv2601 vs0 | Sửa câu hỏi | Bài này không hề nói "đôi mắt khác" là của ai, chỉ đọc bài thì không trả lời được. Thêm một câu gợi ý đúng với truyện. |
| kv2607 xep0 | Thay 2 thẻ | Bà Sowerby nói "ông ấy phải về" cả ở đầu bài lẫn câu cuối cùng (sau khi ôm Colin), nên thẻ 1 xếp cuối cũng đúng. Thẻ 3: bà vào nhà gặp bà Medlock chứ chưa ra về. |
| kv2708 vs0 | Sửa câu hỏi | Bài này không nhắc mắt mẹ Colin, chỉ tả "đôi mắt xám kì lạ", nên bé dễ chọn "chưa thấy mắt ai xám như vậy". Thêm gợi ý đúng với truyện. |
| nd01 xep0 | Thay 4 thẻ | Bài không nói ông đến ở nhà số 7 trước hay vào câu lạc bộ trước, nên hai thẻ đầu xếp cách nào cũng được. Đổi sang chuỗi nguyên nhân, kết quả có rõ trong bài. |
| nd13 vs6 | Sửa câu hỏi, phương án sai | "Chuỗi" cũng là chuỗi hạt đeo cổ, nên phương án "Chiếc vòng cổ quý giá" cũng đúng. Đổi phương án đó và trích đủ câu. |
| nd18 xep0 | Thay 4 thẻ | Bài ghi "Trong lúc đó": Fix nói chuyện, đi tìm Passepartout cùng lúc ông Fogg về tàu, nên các thẻ cũ đổi chỗ vẫn đúng. Chỉ giữ việc của ông Fogg. |
| nd22 xep0 | Thay 3 thẻ | Bài không cho biết ông Fogg tìm được bạn chơi bài trước hay sau ngày 10 tháng 10, nên thẻ đầu cũ không xếp chắc được. |
| nd25 xep0 | Thay 5 thẻ | Fix rời tàu chỉ ít phút sau ông Fogg, còn Passepartout đi mua đồ "trong khi chờ đợi": ba việc diễn ra cùng khoảng thời gian nên không rõ trước sau. |
| nd34 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Phải nhớ chuyện trên tàu ở phần trước mới trả lời được, "Quyết định này" cũng không rõ. Đổi sang hỏi ngay câu nói trong bài. |
| nd37 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Chuyện Passepartout từng làm xiếc, dạy thể dục không có trong bài này, bé chỉ đọc bài này thì không trả lời được. |
| nd38 xep0 | Thay 1 thẻ | Bài kể đám đông nằm rạp xuống trước rồi mới tả "tiểu vương" ngồi dậy, hai việc gần như cùng lúc, bé xếp đúng theo bài lại bị chấm sai. |
| nd42 vs0 | Sửa câu hỏi, đáp án, lời giải | Bài này không nhắc vì sao mất hai ngày ("ta biết là vì sao rồi"), phải nhớ phần trước. Đưa lí do vào câu hỏi. |
| nd43 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không hề có Fix hay chuyện ngôi chùa, bé không thể trả lời. Đổi sang câu có trong bài. |
| nd49 vs1 | Sửa câu hỏi, đáp án, lời giải | Ý định buộc tội bắt cóc nằm ở phần trước, bài này không nhắc nên bé không trả lời được. |
| nd52 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nhắc đến câu lạc bộ, bé không thể biết Passepartout nghĩ đến đó. Đổi sang câu trả lời được bằng bài. |
| nd69 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không hề nhắc việc chưa báo giờ tàu đổi (phần sau mới nói), bé không trả lời được chỉ bằng bài; phương án "chưa trả tiền cho quán" bài cũng không bác. |
| nd73 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nói đồng hồ là kỉ vật gia đình (chuyện ở phần khác) nên bé không trả lời được, cũng không bác được phương án "đồng hồ đã hỏng". |
| nd76 xep0 | Thay 1 thẻ | Sai thứ tự: ba người chạy từ rạp lên tàu ngay, Passepartout kể chuyện và xin lỗi khi đã ở trên tàu (ông Fogg đưa tiền mua quần áo "ở trên tàu"). |
| nd77 ds0 | Sửa câu và lời giải | Câu cũ bị chấm Sai, nhưng kim lệch đúng 12 tiếng thì cả ngày lẫn đêm đều trùng giờ trên tàu, bài cũng nói "khớp với đồng hồ trên tàu", nên bé chọn Đúng vẫn có lí. |
| nd91 xep0 | Thay 2 thẻ | "Cố nói ý kiến" và "không ai để anh nói hết câu" xảy ra cùng lúc (lên tàu rồi anh vẫn còn nói), đổi chỗ hai thẻ vẫn đúng. |
| nd92 vs1 | Sửa câu hỏi, lời giải | "Kế giữ ông Fogg trong toa" là chuyện của bài khác (chương 28), bài này không nói. |
| nd94 xep0 | Thay 4 thẻ | Aouda tự vệ "từ lúc đầu cuộc tấn công" nên xảy ra cùng lúc với thẻ đầu tàu lao đi; tiếng hét và việc nhảy lên tàu cũng cùng lúc. Bé xếp đúng vẫn bị chấm sai. |
| nd97 xep0 | Thay 4 thẻ | Aouda ngồi chờ và Fix tự mắng mình xảy ra cùng lúc, đổi chỗ vẫn đúng. "Ba mươi người lính" cũng không có trong bài này. |
| nd99 xep0 | Thay 3 thẻ | Bài viết "Trong khi đó, vừa đến nơi", nên lúc mọi người reo vui thì Passepartout cũng đang tìm tàu, đổi chỗ hai thẻ vẫn đúng. |
| nd101 xep0 | Thay 5 thẻ | Passepartout hi vọng và nghĩ về ơn ông chủ là ý nghĩ suốt dọc đường, không rõ trước sau với nhau và với lời ông Fogg. |
| nd103 xep0 | Thay 4 thẻ | Ông Fogg xem sách và Passepartout tự trách mình xảy ra cùng tối ấy, bài không nói việc nào trước. |
| nd103 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Chuyện Passepartout cứu đoàn tàu ở bài khác. Trong bài này anh lại tự nghĩ mình chỉ gây trở ngại, nên bé chọn "chưa từng giúp được việc gì" cũng có lí. |
| nd105 xep0 | Thay 4 thẻ | Việc mua chuộc đội tàu được kể lùi: xảy ra trước khi ông Fogg lên đài chỉ huy. Bé xếp theo đúng sự việc thì bị chấm sai. |
| nd109 xep0 | Thay 4 thẻ | Chuyện Passepartout giải thích cho Aouda kể lùi về lúc ông Fogg bị bắt; anh hối hận ở ngoài cùng lúc ông Fogg ngồi trong đồn. Nhiều thẻ đổi chỗ vẫn đúng. |
| nd112 xep0 | Thay 3 thẻ | "Ở trong phòng suốt ngày" kéo dài cả ngày nên trùng với lúc Passepartout nghĩ về Fix, không rõ trước sau. |
| nd114 xep0 | Thay 5 thẻ | Năm người bạn đã ngồi chờ "từ lâu" cùng lúc đám đông tụ ngoài phố; báo chí xôn xao và gửi điện báo cũng trong cùng ba ngày. |
| nd115 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Đáp án "chương trước nói ông Fogg đã thua" phải đọc bài khác mới biết. |
| nd115 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nói ông Fogg đi tàu nào, nên "danh sách in nhầm" hay "dùng tên giả" cũng có thể đúng. |
| nd116 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Hỏi chi tiết ở các bài trước (con voi, tàu Carnatic, đồng hồ), bài này không trả lời được. |
| nd117 xep0 | Thay 3 thẻ | Bài không nói ông chia tiền lúc nào, có thể trước hay sau khi hỏi Aouda, nên hai thẻ đầu đổi chỗ vẫn đúng. |
| oz21 vs5 | Sửa phương án sai | Bù Nhìn đúng là người dẫn Dorothy đi trong đêm nên "Có người dẫn đường" cũng đúng. |
| oz62 vs4 | Sửa câu hỏi, phương án sai, lời giải | Câu cũ hỏi câu Oz đã nói với Dorothy, bài này không kể nên không trả lời được từ bài; đổi sang điều có trong bài. |
| oz72 xep0 | Thay 3 thẻ | Ba tốp khỉ ("mấy con", "mấy con khác", "những con còn lại") làm cùng lúc với Người Thiếc, Bù Nhìn, Sư Tử nên ba thẻ cũ đổi chỗ vẫn đúng. |
| oz86 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài không nói Dorothy đã dùng phép mấy lần, bé không trả lời được chỉ từ bài này. Đổi sang câu có trong lời Khỉ Chúa. |
| oz86 vs2 | Sửa câu hỏi | Câu cũ mở đầu bằng "Vậy", nối vào câu trước, mà trang xáo câu hỏi; bài lại không cho biết đã dùng một lần. Nêu đủ dữ kiện trong câu. |
| oz87 vs3 | Sửa phương án sai, lời giải | Phương án "Oz đã đi chơi xa" cũng là một lời đoán hợp lí, bài không bác được. Thay bằng phương án sai rõ theo bài. |
| oz94 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Kalidah, đồng hoa, cháy ria đều không có trong bài này nên bé không trả lời được; đáp án lại dài hẳn. |
| oz97 vs2 | Sửa câu hỏi, phương án sai, lời giải | "Câu hỏi ấy" nối vào câu trước, mà trang xáo câu nên bé không biết là câu nào. "Sợ bị lừa lần nữa" cũng hợp lí vì Oz từng lừa họ. |
| oz101 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi chuyện ở chương 1, bé không trả lời được từ bài này. |
| oz102 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nhắc chuyện Oz nói dối, nên "Chưa làm sai điều gì" cũng dễ được coi là đúng. |
| oz104 vs0 | Sửa câu hỏi | Bài này không nói tất cả có ba lần, bé thiếu dữ kiện để tính. |
| oz105 vs2 | Sửa câu hỏi, lời giải | "Điều đó" nối vào câu trước, mà trang xáo câu nên bé không biết nói về điều gì. |
| oz116 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ phải nhớ lúc Sư Tử mới gặp Dorothy, bài này không kể; đáp án lại dài hẳn. |
| oz117 vs5 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nói gì về nơi cai trị của Bù Nhìn và Người Thiếc, bé không trả lời được. |
| oz121 vs1 | Sửa câu hỏi | "Điều đó" nối vào câu trước, mà trang xáo câu nên bé không biết nói về điều gì. |
| oz123 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Trong bài, các bạn lại nói nhờ cuộc đi mới có óc, có tim, nên bé khó chọn đáp án cũ "đã có sẵn"; phương án "chỉ Oz mới làm ra được" cũng dễ thấy hợp lí. |
| po04 xep0 | Thay 3 thẻ | Bài nói chú vừa trèo vừa hát, nên hai thẻ "trèo lên cây" và "hát một bài" xảy ra cùng lúc, đổi chỗ vẫn hợp lí. |
| po15 xep0 | Thay 2 thẻ | Thỏ phơi đồ, Christopher Robin đọc sách và Pooh thon dần đều diễn ra trong cùng một tuần nên ba thẻ cũ đổi chỗ vẫn đúng. |
| po29 ds2 | Sửa câu | Câu cũ nói "giữa đêm", nhưng bài nói đêm đang lẻn đi (trời sắp sáng, đúng như câu chọn cùng bài); bé hiểu bài có thể chọn Sai. |
| po31 vs2 | Sửa câu hỏi | Bài này không cho biết Pooh đang ở dưới hố (chuyện ở bài trước), nên chỉ đọc bài này thì bé dễ chọn Voi Vòi. |
| po38 ds2 | Sửa câu và lời giải | Trong bài Pooh nhờ Cú viết trước rồi mới rửa hũ, nên câu cũ "rửa rồi mới nhờ" sai mà lại chấm Đúng. |
| po49 xep0 | Thay 2 thẻ | Piglet nhảy vào túi và Thỏ ôm Roo chạy xảy ra cùng lúc, đổi chỗ vẫn đúng; gộp hai việc và thêm bước Kanga hỏi Thỏ. |
| po51 xep0 | Thay 1 thẻ | Piglet kêu "Cháu là Piglet" cả trước khi tắm lẫn trong lúc bị kì cọ nên thẻ ấy đặt trước hay sau đều được; thay bằng việc chỉ xảy ra một lần. |
| po56 vs5 | Sửa câu hỏi | Pooh đi ngay trước Kanga nên "đi cạnh Kanga" chọn Pooh cũng có lí; hỏi rõ hơn. |
| po62 vs5 | Sửa câu hỏi | Theo bài thì cái cọc chính là Bắc Cực, bé dựa vào bài sẽ chọn cái cọc và bị chấm sai; nói rõ trong câu hỏi. |
| pp0201 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ cần biết đốm sáng đi cùng Peter, chi tiết chỉ có ở bài trước (pp0111), bài này không nhắc. |
| pp0203 xep0 | Thay 2 thẻ | Khi bà Darling bước vào thì Wendy và John đang chơi sẵn, nên hai thẻ ấy đổi chỗ vẫn đúng; thay bằng việc John từ chối Michael, chắc chắn xảy ra sau. |
| pp0207 xep0 | Thay 1 thẻ | Michael uống và ông Darling giấu cốc xảy ra cùng lúc nên hai thẻ đổi chỗ vẫn đúng. |
| pp0409 ds2 | Sửa câu và lời giải | Bài này không nói Michael có trúng đạn hay không (bài sau mới nói), chính lời giải cũ cũng bảo em chưa biết, nên bé không thể chọn Sai chắc chắn. |
| pp0512 ds2 | Sửa câu và lời giải | Bài không nói có hay không có loài chim Wendy, bé không có căn cứ để chọn Sai; chữ "nói thật là" cũng dễ hiểu lầm. |
| pp0513 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi lời cảnh báo nằm ở bài pp0502, bé chỉ đọc bài này thì không trả lời được. |
| pp0603 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi lời báo trước ở chương 3, không trả lời được từ bài này. |
| pp0705 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài không nói ai ở trong cái chuồng (Nana ở bài khác), bé chỉ đọc bài này thì không trả lời được. |
| pp0803 xep0 | Thay 1 thẻ | Wendy đứng canh suốt cả lúc nghe tiếng mái chèo, hai thẻ cuối cũ đổi chỗ vẫn hợp lí. |
| pp0810 xep0 | Thay 2 thẻ | Bài nói Peter đi tìm Hook "suốt lúc ấy", tức cùng lúc với trận đánh, nên thẻ cuối cũ đặt trước hay sau đều được. |
| pp0903 xep0 | Thay 1 thẻ | Bài viết "cùng lúc ấy" con chim xuống mũ ấp trứng, tức là cùng lúc Peter dựng buồm, nên hai thẻ cũ đổi chỗ vẫn đúng. |
| pp1007 xep0 | Thay 3 thẻ | Bài viết họ "hát và nhảy múa", hai việc cùng lúc, nên thẻ hát và thẻ nhảy múa đổi chỗ vẫn đúng. |
| pp1102 xep0 | Thay 4 thẻ | Mẹ để ngỏ cửa sổ suốt thời gian các con đi vắng, nên thẻ cửa sổ và thẻ ở lại nhiều năm đổi chỗ vẫn đúng. |
| pp1103 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không hề nhắc tên Peter hay việc cậu ghét câu chuyện, chỉ nói "có một người", nên bé không thể biết ai rên lên. Thay bằng câu trả lời được từ bài. |
| pp1201 xep0 | Thay 3 thẻ | Trinh sát vừa trườn vừa hú suốt đêm, hai thẻ cũ đổi chỗ vẫn đúng. Tiếng hú rồi tiếng đáp lại thì rõ trước sau. |
| pp1204 xep0 | Thay 4 thẻ | Lau gươm, nheo mắt nhìn và Hook giấu niềm vui là cảnh cùng một lúc, đổi chỗ vẫn đúng. |
| pp1205 xep0 | Thay 3 thẻ | Bài kể lùi ("Trong khi đó…", "trở lại đúng lúc…"): trận đánh ngừng trước, Hook mới tìm tên gầy. Thứ tự cũ ngược với sự việc. |
| pp1304 ds0 | Sửa câu và lời giải | Bài viết thẳng "Hắn là người dũng cảm", nên câu "không hề run sợ" bé chọn Đúng cũng có lí. |
| pp1308 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không kể Peter đã ngủ (chuyện ở bài trước), nên bé không thể biết câu "tớ có ngủ lúc nào đâu" đúng hay sai. |
| pp1401 xep0 | Thay 4 thẻ | Cả bài là cảnh tả cùng một lúc trên tàu (tàu đậu, Smee khâu, bọn cướp nằm), bốn thẻ cũ không có trước sau. |
| pp1406 xep0 | Thay 1 thẻ | Hook ra lệnh "Đưa mẹ chúng nó lên. Chuẩn bị tấm ván." cùng một lúc, hai thẻ "chuẩn bị tấm ván" và "Wendy được đưa lên" đổi chỗ vẫn hợp lí. |
| pp1505 xep0 | Thay 1 thẻ | Bọn cướp nổi loạn hai lần (ngay đầu bài đã bị Hook gọi là nổi loạn), nên thẻ "đòi nổi loạn" xếp đầu cũng hợp lí. |
| pp1506 xep0 | Thay 1 thẻ | Bài viết Peter "đã tìm được" chìa khoá, có thể từ trước khi các cậu bị đẩy vào, nên hai thẻ đầu cũ đổi chỗ vẫn đúng. |
| pp1604 xep0 | Thay 1 thẻ | "Người kể thấy cửa sổ vẫn mở" là chuyện bây giờ, còn ông Darling nhận lỗi và chui vào chuồng là chuyện từ trước, nên thứ tự cũ sai theo sự việc. |
| pp1607 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi chuyện mẹ của Peter đóng cửa sổ, nằm ở chương khác, bài này không có. |
| pp1608 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi chuyện cửa sổ nhà Peter bị cài then, nằm ở chương khác, bài này không có. |
| pp1705 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ dựa vào chuyện Tink cứu Peter ở chương khác, bài này không có. |
| pp1711 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không kể câu Wendy hỏi ngày xưa (ở bài khác), bé chỉ đọc bài này thì không trả lời được. |
| pt09 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Trong bài Peter nói đi dạo cho khoẻ, không hề nói tránh uống trà cúc; bé chỉ đọc bài này không trả lời được, câu "hái hoa cho mẹ" lại nghe hợp lí. |
| pt14 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nói Benjamin đi guốc (chi tiết ở bài pt10), nên bé không tìm được đáp án trong bài. |
| pt29 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nhắc tới Kep; quý ông ria hung cũng hít hít không khí nên bé có thể chọn ông ta mà không có căn cứ để biết là sai. |
| pt35 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Chuyện cá gai đâm nằm ở bài trước (pt34); bài này chỉ nói ngón tay đau, không nói vì sao. |
| pt51 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Riêng bài này Lucie chỉ nhận ra hai cái (cái đầu ở bài pt50), nên bé đếm đúng ra "Hai cái" mà bị chấm sai. |
| pt60 xep0 | Thay 2 thẻ | Vịt xuống ao và tiếng động trên gác là hai chuyện song song, không rõ trước sau, đổi chỗ vẫn đúng. |
| pt63 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này chưa nói giăm bông là đồ giả (bài sau mới rõ), lại có đúng lời "Luộc chưa kĩ, cứng quá", nên bé chọn "luộc chưa chín" là có lí mà bị chấm sai. |
| pt65 xep0 | Thay 4 thẻ | Bài viết "Trong lúc ấy": Tom Thumb trèo ống khói và Hunca Munca xem hộp cùng một lúc, hai thẻ đổi chỗ vẫn đúng. |
| tg03 ds1 | Sửa câu và lời giải | Bài này không hề nhắc tên Manuel, chỉ gọi là 'thằng kia', nên bé chỉ đọc bài này không trả lời được. |
| tg06 xep0 | Thay 2 thẻ | Chó khác bị khuất phục và người lạ đến mua chó diễn ra xen kẽ trong cùng một thời gian, đổi chỗ hai thẻ vẫn đúng. |
| tg10 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Chuyện Buck nằm bên lò sưởi ở nhà cũ chỉ có ở bài 1, bài này không có nên bé không trả lời được từ bài. |
| tg12 xep0 | Thay 3 thẻ | Việc Buck bị phạt và Perrault xem chân xảy ra trong ngày đường, rồi truyện mới kể lại cả ngày ấy từ đầu, nên không rõ trước hay sau lúc vượt đèo. |
| tg14 xep0 | Thay 4 thẻ | Bốn thẻ cũ là bốn thay đổi diễn ra song song, bài không nói cái nào trước cái nào sau. Thay bằng chuỗi có thứ tự rõ ở đoạn đầu. |
| tg16 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi bài học từ cái chết của Curly, chuyện ở bài 8, bài này không nhắc nên không trả lời được từ bài. |
| tg21 xep0 | Thay 4 thẻ | Thấy chó làm việc, hát đêm và nghỉ một tuần diễn ra cùng lúc trong những ngày ở Dawson, đổi chỗ vẫn đúng. |
| tg24 vs1 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ hỏi cảnh ở bài 8 (Curly chết ở bãi Dyea), bài này không nhắc nên không trả lời được từ bài. |
| tg35 xep0 | Thay 1 thẻ | Sau khi Mercedes giằng roi, đàn chó lại kéo hai lần nữa mà xe vẫn không nhúc nhích, nên thẻ đầu xếp thứ hai cũng đúng. Thêm "lần đầu" cho rõ. |
| tg36 xep0 | Thay 1 thẻ | Bài kể lùi "Họ đã tính chuyến đi bằng bút chì", không rõ tính trước hay sau khi mua chó. Thay thẻ cuối bằng việc chắc chắn xảy ra sau. |
| tg38 xep0 | Thay 2 thẻ | Bài viết "Có một lần, họ dùng sức nhấc cô ra", không nói trước hay sau lúc đàn chó ngã gục, nên hai thẻ cuối cũ đổi chỗ vẫn đúng. |
| tg40 xep0 | Thay 3 thẻ | "Cây cối đâm chồi" và "băng nứt vỡ" diễn ra cùng lúc trong mùa xuân, đổi chỗ vẫn đúng. Gộp lại và thêm một bước rõ thứ tự. |
| tg43 xep0 | Thay 3 thẻ | "Dưỡng sức bên sông" và "Skeet liếm vết thương" cùng lúc; "biết đến tình yêu" cũng không rõ trước hay sau lúc chơi đùa. Các bước mới theo đúng thời gian trong bài. |
| tg44 xep0 | Thay 5 thẻ | Các thẻ cũ là những thói quen hằng ngày (ôm, ngậm tay, nằm ngắm, ra cửa lều), không có trước sau. Thay bằng một chuỗi việc nối tiếp có trong bài. |
| tg50 vs1 | Sửa đáp án, lời giải | Đáp án cũ "Họ tin Buck" trái với bài: Thornton đầy nghi ngờ, "không một người nào tin nó làm được". |
| tg52 xep0 | Thay 1 thẻ | Săn bắn, đãi vàng diễn ra suốt dọc đường, xếp trước lúc rẽ sông cũng đúng. Thay bằng bước có thứ tự rõ. |
| tg54 xep0 | Thay 5 thẻ | Các thẻ cũ là những cảnh trong mơ và thói quen lặp lại, không có trước sau. Thay bằng một chuỗi việc nối tiếp ở đoạn cuối bài. |
| tg64 xep0 | Thay 5 thẻ | Các thẻ cũ là những việc lặp lại nhiều năm (kể chuyện, tránh thung lũng, mùa hè, mùa đông), không có trước sau. Thay bằng chuỗi việc nối tiếp ở đoạn giữa bài. |
| qs08 ds2 | Sửa câu | Lời khuyên để bài nghỉ nằm ở "Mẹo mang về", không phải lời bà; trong truyện bà lại cho Hoài sửa ngay khi vừa viết xong nên bé dễ chọn Đúng. |
| tme07 xep0 | Thay 4 thẻ | "Mẹ lạc mất đường về" và "Hai con thức dậy tìm mẹ" xảy ra ở hai nơi ("Trên núi, thằng Nhà và con Gạo đã thức dậy"), không rõ việc nào trước. |
| tme10 ds1 | Sửa câu | Bài chỉ nói Hổ "không vào được chỗ" hai em, không nói nó có tìm ra hay không; bài sau nó còn nhìn thấy hai em. Câu cũ hỏi "tìm được" nên không chắc là sai. |
| tme15 ds1 | Sửa câu và lời giải | Bài chỉ kể mẹ đã tìm khắp nơi mà không gặp, rồi ngày đêm khóc; không nói mẹ còn tìm hay đã thôi, nên câu cũ không kết luận được. |
| tme16 ds0 | Sửa câu và lời giải | Chuyện cắt gan trâu nằm ở bài trước, bài này không nhắc, bé chỉ đọc bài này thì không trả lời được. |

Lỗi vừa và nhẹ, gom theo loại:

| Loại | Các chỗ đã sửa |
|---|---|
| Đáp án đúng dài hẳn, dễ đoán: cân lại độ dài phương án (338 chỗ) | ae01 vs1, ae03 vs3, ae05 vs1, ae08 vs2, ae09 vs1, ae10 vs3, ae13 vs1, ae14 vs1, ae17 vs0, ae18 vs1, ae21 vs1, ae21 vs2, ae25 vs3, ae26 vs3, ae27 vs2, ae36 vs2, ae37 vs1, ae39 vs1, ae39 vs2, hp04 vs0, hp07 vs4, hp08 vs0, hp11 vs0, hp11 vs3, hp12 vs3, hp24 vs4, hp28 vs2, hp32 vs4, hp36 vs1, hp39 vs1, hp40 vs2, hp40 vs3, hp42 vs4, hp44 vs3, hp46 vs3, hp46 vs5, hp48 vs2, kv0504 vs0, kv0803 vs3, kv0903 vs0, kv1006 vs2, kv1007 vs1, kv1308 vs3, kv1906 vs4, kv2005 vs1, kv2005 vs3, kv2601 vs2, kv2603 vs1, kv2603 vs2, kv2705 vs3, nd16 vs3, nd47 vs0, nd52 vs3, nd57 vs4, nd88 vs3, nd93 vs2, nd94 vs3, nd95 vs4, nd101 vs3, oz23 vs3, oz26 vs4, oz31 vs5, oz35 vs1, oz36 vs3, oz36 vs4, oz39 vs5, oz42 vs2, oz42 vs3, oz42 vs4, oz43 vs2, oz44 vs2, oz45 vs0, oz46 vs0, oz48 vs3, oz52 vs2, oz52 vs5, oz62 vs3, oz62 vs5, oz63 vs5, oz65 vs4, oz68 vs2, oz69 vs2, oz72 vs4, oz73 vs3, oz76 vs4, oz77 vs4, oz78 vs2, oz79 vs4, oz81 vs2, oz87 vs0, oz88 vs4, oz90 vs0, oz90 vs1, oz90 vs4, oz92 vs4, oz97 vs1, oz104 vs1, oz107 vs2, oz109 vs1, oz110 vs0, oz112 vs3, oz115 vs1, oz116 vs3, oz122 vs2, po09 vs4, po10 vs1, po11 vs3, po12 vs2, po13 vs4, po17 vs4, po20 vs0, po21 vs0, po27 vs1, po29 vs0, po33 vs2, po38 vs3, po40 vs4, po53 vs5, po54 vs1, po64 vs4, po70 vs4, po71 vs5, po72 vs6, po74 vs4, po76 vs3, po76 vs4, po79 vs1, pp0105 vs4, pp0106 vs1, pp0107 vs1, pp0107 vs2, pp0207 vs4, pp0207 vs5, pp0208 vs8, pp0301 vs4, pp0302 vs0, pp0303 vs4, pp0306 vs1, pp0307 vs5, pp0308 vs4, pp0311 vs1, pp0312 vs4, pp0314 vs4, pp0402 vs4, pp0407 vs4, pp0408 vs3, pp0410 vs0, pp0410 vs4, pp0501 vs0, pp0504 vs0, pp0505 vs1, pp0506 vs3, pp0507 vs5, pp0508 vs1, pp0509 vs1, pp0510 vs0, pp0511 vs2, pp0511 vs4, pp0512 vs4, pp0605 vs0, pp0701 vs5, pp0705 vs0, pp0801 vs3, pp0802 vs0, pp0802 vs5, pp0807 vs3, pp0808 vs5, pp0809 vs0, pp0810 vs0, pp0811 vs2, pp0813 vs2, pp0813 vs4, pp0902 vs2, pp0903 vs4, pp1107 vs4, pp1202 vs2, pp1306 vs3, pp1310 vs3, pp1403 vs4, pp1405 vs4, pp1409 vs0, pp1609 vs4, pp1707 vs5, pt01 vs2, pt02 vs0, pt05 vs3, pt10 vs2, pt15 vs3, pt19 vs1, pt19 vs2, pt22 vs1, pt24 vs3, pt25 vs0, pt26 vs0, pt26 vs1, pt26 vs3, pt30 vs0, pt33 vs2, pt36 vs2, pt37 vs2, pt38 vs2, pt40 vs1, pt41 vs0, pt42 vs2, pt43 vs2, pt45 vs0, pt45 vs1, pt45 vs2, pt47 vs0, pt47 vs2, pt48 vs1, pt52 vs3, pt54 vs0, pt54 vs2, pt55 vs1, pt56 vs1, pt57 vs2, pt58 vs1, pt63 vs0, pt63 vs2, pt66 vs1, tg03 vs0, tg04 vs3, tg05 vs3, tg14 vs1, tg22 vs2, tg25 vs2, tg28 vs1, tg30 vs4, tg31 vs2, tg34 vs1, tg35 vs2, tg36 vs3, tg40 vs2, tg41 vs0, tg42 vs3, tg43 vs0, tg44 vs1, tg53 vs4, tg61 vs2, tg62 vs1, gr02 vs0, gr04 vs0, gr04 vs2, gr05 vs3, gr08 vs1, ngh03 vs0, ngh05 vs2, ngh06 vs3, ngh09 vs2, qs02 vs2, qs05 vs2, qs07 vs2, qs08 vs5, ta04 vs2, ta06 vs2, ta07 vs2, ta07 vs3, ta08 vs0, ta08 vs3, tme02 vs3, tme03 vs0, tme03 vs4, tme04 vs3, tme06 vs3, tme08 vs0, tme08 vs4, tme09 vs3, tme09 vs4, tme09 vs5, tme10 vs2, tme10 vs4, tme12 vs1, tme13 vs2, tme14 vs5, tme15 vs1, tme15 vs4, tme16 vs2, tme16 vs4, tme20 vs6, tme20 vs7, tme21 vs0, tme22 vs0, tme22 vs2, tng04 vs0, tng04 vs2, tng06 vs2, tng08 vs0, vn03 vs0, vn06 vs0, vn06 vs3, vn07 vs3, vn08 vs2, vn09 vs3, vn10 vs2, vn10 vs3, vn12 vs3, cho01 vs1, cho01 vs2, cho02 vs2, cho03 vs2, cho05 vs3, cho09 vs2, cho10 vs2, cho12 vs3, lh03 vs3, lh04 vs1, lh06 vs1, lh07 vs2, lh10 vs3, lh11 vs3, mua02 vs2, mua04 vs3, mua05 vs3, mua08 vs0, mua09 vs1, mua10 vs0, mua10 vs2, mua11 vs3, bt06 vs1, bt06 vs3, bt07 vs3, bt09 vs2, bt11 vs2, bt13 vs0, bt14 vs1, bt15 vs1, tx04 vs1, tx07 vs1, tx09 vs3, tx14 vs2, tx14 vs3, que03 vs2, que06 vs0, que08 vs0, que13 vs1, que14 vs0, que14 vs3 |
| Phải nhớ bài khác mới trả lời được: đổi câu hỏi hoặc thêm chi tiết (42 chỗ) | hp09 vs3, hp35 vs0, kv0802 vs3, kv1704 vs2, kv1704 vs4, kv1801 vs1, kv2203 vs2, kv2705 vs1, kv2707 vs0, nd44 vs2, nd46 vs4, nd49 vs2, nd58 vs3, nd61 ds1, nd81 vs1, nd86 vs1, nd89 vs2, nd105 vs0, nd116 vs2, oz30 vs4, oz70 vs1, oz80 vs4, po13 ds0, po25 vs4, po33 ds2, po42 vs0, po54 vs3, po68 vs4, po71 vs3, pp0506 vs0, pp0511 vs3, pp1402 vs3, pp1605 vs5, pp1611 vs2, pp1709 vs1, tg01 vs4, tg11 vs3, tg18 vs1, tg28 vs0, tg64 vs0, tme16 vs0, tx11 vs0 |
| Câu hỏi không đủ nghĩa khi đứng một mình (bài thi lấy câu ngẫu nhiên) (49 chỗ) | ae17 vs1, kv2003 ds3, kv2003 vs1, kv2304 vs3, kv2501 vs4, nd16 vs0, nd32 vs2, nd44 vs4, nd62 vs3, nd70 vs2, nd73 ds1, nd73 vs2, nd78 vs4, nd84 vs2, nd88 vs2, nd93 vs3, nd96 vs3, nd112 vs0, nd114 vs1, oz32 vs1, oz60 vs1, oz83 vs4, pp0101 vs3, pp0110 ds1, pp0308 vs2, pp0310 vs2, pp0313 vs5, pp0406 ds1, pp0506 vs1, pp0512 vs3, pp0602 vs3, pp0605 vs5, pp0607 vs4, pp0706 vs4, pp0812 vs3, pp1007 vs3, pp1206 vs4, pp1302 vs2, pp1501 vs1, pp1508 vs2, pp1602 vs3, pp1608 ds2, pp1608 vs1, pp1611 vs3, pp1704 vs0, pp1706 vs3, pp1709 vs4, pp1710 vs4, lh06 vs0 |
| Thẻ xếp đổi chỗ vẫn đúng, hoặc thứ tự không rõ (33 chỗ) | ae12 xep0, hp01 xep0, hp11 xep0, hp13 xep0, kv0702 xep0, kv1601 xep0, kv1704 xep0, kv2001 xep0, kv2605 xep0, nd02 xep0, nd04 xep0, nd07 xep0, nd12 xep0, nd14 xep0, nd27 xep0, nd31 xep0, nd39 xep0, nd47 xep0, nd49 xep0, nd52 xep0, nd53 xep0, nd54 xep0, nd71 xep0, nd72 xep0, nd77 xep0, nd80 xep0, nd82 xep0, nd100 xep0, pp1005 xep0, pt66 xep0, pt67 xep0, tg18 xep0, tg58 xep0 |
| Từ khó: nghĩa chưa khớp cách dùng trong bài, hoặc ví dụ gượng (91 chỗ) | hp16 tk1, hp17 tk2, hp21 tk5, hp27 tk4, hp28 tk0, hp37 tk2, hp39 tk1, hp44 tk4, hp46 tk2, kv0302 tk0, kv0702 tk0, kv0903 tk5, kv2709 tk3, nd01 tk5, nd07 tk4, nd14 tk2, nd23 tk2, nd37 tk0, nd37 tk1, nd46 tk0, nd62 tk2, nd62 tk4, nd69 tk2, nd87 tk3, nd94 tk3, nd97 tk1, nd99 tk3, nd108 tk2, nd111 tk4, nd115 tk5, oz08 tk1, oz11 tk3, oz23 tk1, oz26 tk1, oz60 tk3, oz61 tk4, oz63 tk4, oz73 tk1, oz83 tk1, oz106 tk4, oz118 tk3, oz123 tk3, po15 tk1, po16 tk2, po07 tk3, po46 tk2, po47 tk4, po50 tk2, po54 tk3, po55 tk1, po56 tk1, po57 tk3, po65 tk3, po71 tk2, pp0202 tk3, pp0407 tk1, pp0409 tk2, pp0501 tk4, pp0508 tk1, pp0510 tk0, pp0609 tk3, pp0702 tk5, pp0703 tk4, pp0707 tk1, pp0709 tk0, pp0813 tk2, pp0903 tk4, pp1203 tk2, pp0811 tk3, pp1308 tk2, pp1402 tk3, pp1405 tk2, pp1510 tk3, pp1604 tk5, pp1704 tk1, pt03 tk3, pt28 tk1, pt38 tk3, tg09 tk0, tg30 tk2, tg30 tk5, tg38 tk2, tg38 tk4, tg39 tk1, tg40 tk5, tg54 tk3, tg55 tk4, tlcc01 tk2, vn06 tk1, bt13 tk0, tx11 tk1 |

Lỗi vừa và nhẹ khác:

| Bài, mục | Sửa gì | Vì sao |
|---|---|---|
| hp09 vs1 | Sửa phương án sai | Chính tả theo kiểu sách: "doạ" (như bài hp30), không phải "dọa". |
| hp18 vs2 | Sửa câu hỏi | Bài này không hề nhắc Hoạ Mi, bé chỉ đọc bài này khó trả lời. Thêm chi tiết cần thiết vào câu hỏi. |
| hp23 vs5 | Sửa câu hỏi, lời giải | Câu cũ hỏi "trong cả truyện" nhưng bài này không kể lúc ông còn ích kỉ. Thêm chi tiết đầu truyện vào câu hỏi. |
| hp36 vs2 | Sửa câu hỏi | Bài này không kể chuyện anh Hans nên bé không có căn cứ để trả lời. Tóm một câu vào câu hỏi. |
| kv0203 vs0 | Sửa câu hỏi | Bài viết 'từ khi phải sống ở nhà người khác và không còn bà vú', không nói 'sau khi rời Ấn Độ'. |
| kv0205 ds0 | Sửa lời giải | 'Bà nói chắc là không phải' dễ hiểu thành bà chỉ đoán, và 'bà' không rõ là bà nào; trong bài bà Medlock nói chắc nịch. |
| kv0501 vs3 | Sửa phương án sai, lời giải | Lời giải cũ nói 'cố tình không ngó ngàng' là điều bài không kể. |
| kv0701 vs0 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Đáp án và lời giải cũ dựa vào câu 'Tôi ghét nó' ở chương 4, bài này không có. |
| kv0901 vs3 | Sửa phương án sai, lời giải | Phương án "quen sống một mình nên không để ý" nghe cũng hợp lí, bài không bác bỏ. Thay bằng ý sai rõ |
| kv1103 vs3 | Sửa câu hỏi, đáp án, phương án sai | Câu "Dickon nghĩ gì là món quà…" lủng củng, khó hiểu. Viết lại cho rõ, ý và đáp án giữ nguyên. |
| kv1202 vs1 | Sửa câu hỏi | Bài này chỉ gọi là "mẹ chị", không có tên bà Sowerby. |
| kv1202 vs3 | Sửa câu hỏi | Ăn trưa nhanh, chạy lấy mũ cũng là vì nóng lòng ra vườn, dễ bị hiểu là hồi hộp. Nói rõ lúc nào thì chỉ còn một đáp án. |
| kv1205 vs2 | Sửa câu hỏi, phương án sai, lời giải | Bài không nói Mary có nhận ra lỗi sai hay không, nên phương án "Mary không nhận ra lỗi sai" không sai rõ. |
| kv1306 vs0 | Sửa câu hỏi, đáp án, phương án sai | Bài không nói Mary đã vào vườn từ trước, bé chỉ đọc bài này khó biết. Nêu sẵn điều đó trong câu hỏi. |
| kv1307 vs3 | Sửa câu hỏi | "Sự thật" là gì thì bài này không nói rõ. Nêu sẵn để câu hỏi tự đủ nghĩa. |
| kv1308 ds1 | Sửa câu và lời giải | Bài chỉ nói Mary làm như bà vú vẫn làm, không nói đúng bài hát ấy là bài bà vú từng hát; lời giải cũ không giải thích được. |
| kv1404 vs1 | Sửa phương án sai | Phương án "Một người mười tuổi, một người mười hai" là sự thật (Colin mười tuổi, Dickon mười hai), không sai rõ. |
| kv1405 vs0 | Sửa câu hỏi, phương án sai | Câu không nói ai là "tớ"; phương án "Mary muốn cãi nhau với Colin" cũng gần đúng vì Mary đang ngang bướng cãi lại. |
| kv1407 vs4 | Sửa lời giải | Lời giải nói truyện chỉ tả tiếng thở dài để ta tự đoán, nhưng bài viết rõ "trông bác sĩ Craven không vui" và ông "không hiểu nổi". |
| kv1601 vs4 | Sửa đáp án, lời giải | Bài không nói Colin giận suốt buổi chiều, mà đoạn sau kể cậu chỉ "suýt" nổi cơn. Sửa đáp án thành điều đoán được từ bài. |
| kv1604 vs3 | Sửa đáp án | "Nghe lén" là cố ý nghe trộm; bài chỉ nói cậu nghe thấy lời bà thì thầm. |
| kv1801 vs3 | Sửa câu hỏi, phương án sai, lời giải | Bài không kể giấc mơ của những đêm trước nên không so sánh được. |
| kv1802 ds0 | Sửa câu và lời giải | "Dickon thương Colin nhiều hơn Mary" hiểu được hai cách: thương Colin hơn thương Mary, hay thương hơn mức Mary thương. |
| kv1804 ds0 | Sửa câu và lời giải | Trong bài Colin chỉ đáp là tin cậu được, không có câu nào hứa giữ bí mật. Lời giải cũ chỉ nhắc câu hỏi, không nhắc câu trả lời. |
| kv1902 vs4 | Sửa lời giải | Lời giải cũ "gọi vui tính hống hách của Colin" tối nghĩa, dễ đọc thành "vui tính". |
| kv1903 vs2 | Sửa câu hỏi, lời giải | "Câu chuyện ấy" phải nhờ câu hỏi trước mới hiểu. |
| kv1906 vs3 | Sửa câu hỏi | Câu trích sai chữ: trong bài là "chính cậu ấy", không phải "chính cậu bé ấy". |
| kv2104 vs1 | Sửa phương án sai | "Ngủ thật nhiều hơn" sai ngữ pháp. |
| kv2105 vs3 | Sửa câu hỏi | Câu trích không đúng chữ trong bài (bài viết "Cái con ấy thì láo đủ điều"). |
| kv2605 vs0 | Sửa câu hỏi | "Lời mình từng nói" không rõ là lời nào, nói với ai. |
| kv2702 vs0 | Sửa đáp án | Bài này chỉ nói "một nỗi đau khủng khiếp", không nói mất vợ |
| kv2703 ds1 | Sửa câu | Bài không nói đó là ngày Colin "lần đầu" vào vườn, bé dễ chọn Sai. Dùng đúng chi tiết trong bài. |
| kv2705 vs0 | Sửa đáp án, lời giải | Bài này không kể ông mơ thấy gì; dựa vào chi tiết có trong bài (thư nhắc "bà nhà", ông cứ nghĩ mãi đến giấc mơ). |
| kv2706 vs0 | Sửa lời giải | Lời giải ghi "như Dickon từng dặn Colin" là sai: trong truyện chính Colin nói về Phép Màu sai, bài này cũng nhắc Colin. |
| nd05 vs0 | Sửa câu hỏi | Bài nói anh đã làm cho mười nhà, có chủ thích đi đây đi đó. |
| nd05 vs2 | Sửa câu hỏi | Trích "Bám rễ được ở đâu cả" bị cụt mất chữ "không" nên câu tối nghĩa. |
| nd06 vs4 | Sửa câu hỏi, lời giải | Câu cũ hỏi "các ông ấy" mà không nói là ai, nghĩ gì. Câu ra lẻ, bé khó hiểu đề. |
| nd13 vs5 | Sửa câu hỏi | "Tin này" không nói là tin nào. Câu ra lẻ phải tự đủ nghĩa. |
| nd14 vs2 | Sửa đáp án | Bài chỉ nói đến tiền thưởng, không nói Fix muốn danh tiếng. |
| nd15 vs0 | Sửa đáp án, lời giải | Bài không nói Fix muốn nổi tiếng, chỉ nói vụ này là "món hời" ít gặp. |
| nd22 vs2 | Sửa câu hỏi | Thiếu chữ "được": Fix là người bị hỏi, không phải người hỏi. |
| nd32 ds0 | Sửa lời giải | Bài không nói thú ở xa, chỉ nói chúng kêu mà thôi. |
| nd37 vs3 | Sửa phương án sai | Phương án "trông chờ vào may rủi" cũng khá hợp với chữ "cơ may", dễ thành hai đáp án. |
| nd40 ds2 | Sửa lời giải | Bài không nói cô học "từ nhỏ". |
| nd40 vs0 | Sửa phương án sai | "Parsi" là tên một dân tộc, không phải tên người. |
| nd42 vs3 | Sửa lời giải | Trong bài là đám hơi nước trắng, không phải khói. |
| nd42 vs4 | Sửa câu hỏi, đáp án, phương án sai, lời giải | "Hí" là tiếng ngựa, không phải của người, nên gọi là nhân hoá chưa đúng (đúng hơn là ẩn dụ). |
| nd44 vs3 | Sửa câu hỏi | Passepartout kêu lên nhiều câu trong bài, cần nói rõ câu nào. |
| nd45 vs1 | Sửa đáp án | Bài chỉ nói Fix chưa có lệnh bắt, không nói về chứng cứ. |
| nd50 vs0 | Sửa lời giải | Rangoon là tên tàu, không phải nơi đến như Suez, Bombay. |
| nd52 vs4 | Sửa phương án sai | "Đi đêm lắm có ngày gặp ma" cũng có thể hiểu là khuyên Passepartout đừng trêu Fix mãi, dễ thành hai đáp án. |
| nd55 vs2 | Sửa câu hỏi | "Cùng một tin" không nói tin gì, câu chưa đủ nghĩa. |
| nd57 vs0 | Sửa câu hỏi, lời giải | Từ năm giờ sáng mai lên tám giờ tối nay chỉ sớm chín tiếng, không phải mười mấy tiếng. |
| nd65 vs4 | Sửa lời giải | Bài không nói hiểu lầm "giờ giấc"; lời giải cũ thêm chi tiết không có. |
| nd69 vs3 | Sửa đáp án | Bài nói anh bị chuốc say bằng thứ thuốc mê ở tiệm hút, không phải say rượu. |
| nd70 vs3 | Sửa câu hỏi | Hỏi "trong câu này" mà không đưa câu nào ra. |
| nd73 vs1 | Sửa câu hỏi | Hỏi "trong câu này" mà không rõ câu nào, ai nói. |
| nd74 vs4 | Sửa lời giải | Lời giải cũ nói quá lời của anh; sửa cho đúng câu trong bài. |
| nd76 ds0 | Sửa câu | Bài này chỉ nói trả tiền thuê, không nhắc tiền thưởng; bé vừa đọc bài không xác định được. |
| nd77 vs0 | Sửa đáp án | "Hai nơi" không rõ là nơi nào. |
| nd89 vs0 | Sửa câu hỏi, đáp án, lời giải | Bài này không nhắc tên Proctor (chỉ gọi "viên đại tá"), và người rủ ông Fogg chơi bài là Fix chứ không phải ba người. |
| nd99 vs0 | Sửa phương án sai | Bài nói cảm xúc của Fix "thật khó tả", nên "giận vì phải ở lại" cũng có thể hợp lí. |
| nd103 ds2 | Sửa lời giải | Lời giải không cho biết vì sao đúng. |
| nd106 ds0 | Sửa câu và lời giải | Trong bài than mới "sắp hết", chưa hết; lời giải chưa nói rõ vì sao. |
| nd106 vs3 | Sửa câu hỏi | Bài có hai cuộc nói chuyện (với thợ máy và với Fix), câu hỏi chưa nói rõ cuộc nào. |
| nd106 vs4 | Sửa đáp án | Đáp án "Không hoảng, để tìm cách" đọc bị gãy. |
| nd113 ds2 | Sửa lời giải | Lời giải không cho biết vì sao đúng. |
| oz06 vs2 | Sửa câu hỏi, đáp án, lời giải | Bài nói Dorothy đoán cả nhóm đàn ông chừng bằng tuổi chú Henry, vì hai người trong số đó có râu; câu hỏi cũ chỉ nói hai người. |
| oz11 vs4 | Sửa đáp án | Bà cụ dặn "hãy kể chuyện của cháu", bài không nhắc tới "nói thật". |
| oz15 vs5 | Sửa đáp án, lời giải | Bài này không nói người Munchkin thích màu xanh (điều đó ở bài oz13). |
| oz16 vs3 | Sửa câu hỏi | Trong bài Bù Nhìn xin đi trước (thẻ xếp thứ tự cũng ghi vậy), Dorothy chỉ đồng ý, không phải người rủ. |
| oz19 vs0 | Sửa câu hỏi | "Biết thế giới đầu tiên" dễ lẫn với câu "lần đầu tớ thấy thế giới" khi vẽ mắt, bé có thể chọn đôi mắt. |
| oz21 vs3 | Sửa đáp án | Trích lời Bù Nhìn thiếu chữ "này" so với bài. |
| oz23 vs4 | Sửa lời giải | Lời giải chỉ nói im lặng, không khớp đáp án "không nhúc nhích" và cách dùng trong bài (không cựa quậy nổi). |
| oz34 vs2 | Sửa câu hỏi | Hết bài này Sư Tử mới nhận nhảy thử, chưa nhảy. |
| oz41 vs5 | Sửa câu hỏi | Câu hỏi cũ lủng củng, khó hiểu với bé. |
| oz47 vs3 | Sửa câu hỏi, lời giải | Bài chưa nói dây dùng làm gì, câu cũ không gợi ý nên bé dễ chọn trói Sư Tử; thêm dữ kiện của bài để đoán được. |
| oz59 vs0 | Sửa lời giải | Bài này chỉ nói "dấu trên trán", chưa nói là dấu hôn. |
| oz65 vs3 | Sửa đáp án | "Để được ước mơ" sai ngữ pháp, làm lệch ý. |
| oz73 ds2 | Sửa lời giải | Bài này không kể mụ đã dùng ba lần; dùng đúng câu có trong bài. |
| oz73 vs1 | Sửa đáp án, lời giải | Bài này chỉ nói "dấu trên trán", chưa nói là dấu hôn. |
| oz79 vs2 | Sửa câu hỏi, lời giải | Bài viết Sư Tử "trầm ngâm", không phải ai cũng vui; câu cũ cũng không rõ vui lúc nào. |
| oz92 vs0 | Sửa đáp án, lời giải | Bài này không kể Dorothy bị gió lốc đưa đến. Đổi sang điểm giống có ngay trong bài. |
| oz102 vs5 | Sửa câu hỏi | Bài này không nhắc đến Dorothy, phải nêu sự việc trong câu hỏi thì bé mới đoán được. |
| oz120 vs3 | Sửa câu hỏi, phương án sai, lời giải | Bài này không kể Oz bắt chờ, phải nêu trong câu hỏi thì bé mới so sánh được. |
| oz122 vs3 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Bài này không nói mụ Phù Thuỷ miền Tây dùng mũ hại người, bé không so sánh được. |
| oz124 vs2 | Sửa câu hỏi, phương án sai, lời giải | Câu cũ phải nhớ thím Em ở đầu truyện, bài này không kể. |
| po03 ds0 | Sửa lời giải | Bài không nói gấu bị kéo xuống; lời giải nói theo đúng chữ trong bài. |
| po03 vs3 | Sửa câu hỏi | Câu cũ "Thật ra, ai cũng muốn nghe kể chuyện nữa?" tối nghĩa, dễ hiểu là mọi người đều muốn nghe. |
| po12 ds1 | Sửa câu và lời giải | Thỏ giả làm người khác và nói "Cậu ấy đi thăm bạn", không nói mình đi, nên câu cũ "Thỏ bảo mình đi thăm" dễ bị chọn Sai. |
| po17 ds0 | Sửa câu | Câu cũ khẳng định có dấu chân của hai con vật, trái với câu chọn cùng bài (dấu mới là của chính Pooh) |
| po18 vs0 | Sửa câu hỏi | Bài chỉ nói dấu của nó "khác", không nói "nhỏ hơn". |
| po19 ds2 | Sửa câu và lời giải | Bài này không nhắc tuyết và không nói chân Pooh ướm vào thì vừa; sửa cho khớp với bài. |
| po25 vs1 | Sửa câu hỏi | Bài nói "vừa đến", không phải "sắp về đến"; câu cũ tối nghĩa. |
| po30 vs2 | Sửa đáp án, phương án sai | Bài nói bầu trời đã hơi sáng nên đáp án cũ "Trời chưa sáng" không khớp hẳn; lời giải vốn là mặt trời chưa mọc. |
| po52 vs1 | Sửa phương án sai | Phương án "sợ Kanga bắt tắm thêm lần nữa" cũng hợp lí vì Piglet ghét tắm và bài không nói rõ lí do. |
| po56 vs2 | Sửa câu hỏi, lời giải | Bài không nói một tá là bao nhiêu nên bé không tự trả lời được; cho sẵn dữ kiện. |
| po79 vs2 | Sửa câu hỏi, đáp án, phương án sai, lời giải | Câu cũ bắt so với cuối chương 1, bé chỉ vừa đọc bài này nên không so được. |
| pp0203 vs5 | Sửa câu hỏi, lời giải | "Chuyện nhỏ" không nói rõ là chuyện nào nên câu hỏi tối nghĩa. |
| pp0204 vs2 | Sửa đáp án, lời giải | Trong bài chỉ hai ông bà "chết đói", còn điều cuối cùng là các con bị ném ra đường; đáp án cũ "Cả nhà chết đói" không khớp. |
| pp0403 vs4 | Sửa câu hỏi | "Peter nói câu chuyện không rõ ràng" hiểu được hai cách (Peter chê chuyện, hay Peter kể không rõ). |
| pp0404 ds1 | Sửa lời giải | Lời giải lủng củng: "Họ bay sau nhiều tuần trăng mới tới". |
| pp0501 vs4 | Sửa lời giải | Lời giải cũ nói ai cũng đang bị đuổi, nhưng theo bài thì không nhóm nào trong bốn nhóm đi tìm thú rừng. |
| pp0506 ds1 | Sửa câu và lời giải | Bài nói vẫn nghe tiếng họ thở nặng nhọc, nên câu "không gây tiếng động" chung chung dễ bị hiểu là sai. |
| pp0602 vs2 | Sửa đáp án | Bài nói Tootles đang quỳ, không phải "đứng yên". |
| pp0603 ds0 | Sửa câu | Bài này không nói khuy "quả sồi". |
| pp0603 ds1 | Sửa câu và lời giải | Trong bài Slightly nói "Tớ nhớ nụ hôn là gì", nên bé đọc đúng chữ dễ chọn Đúng cho câu cũ. |
| pp0703 vs1 | Sửa phương án sai | Bài cũng ví phòng "không to hơn cái lồng chim", nên phương án "Tổ chim bỏ trống" dễ làm bé lẫn. |
| pp1108 vs3 | Sửa câu hỏi | Peter nói nhiều câu trong bài, cần nói rõ là câu nào. |
| pp1203 vs5 | Sửa câu hỏi | "Lúc cuối" làm bé tìm ở cuối bài, trong khi tiếng hú ấy nằm ngay đoạn đầu. |
| pp1302 vs3 | Sửa câu hỏi | Bài viết "đáng lẽ phải làm cho mình gầy đi", ý này không có trong các phương án nên bé dễ rối. Hỏi rõ là sau khi đã gọt cây. |
| pp1401 ds2 | Sửa câu và lời giải | Bài nói "người ta" khiếp sợ, không nói "mọi tàu khác". |
| pp1503 vs2 | Sửa câu hỏi, lời giải | Câu cũ không nói ai đếm; bài này không kể tên thứ nhất nên lời giải cần nhắc. |
| pp1504 vs1 | Sửa câu hỏi, phương án sai, lời giải | Bài không nhắc tên Peter và không loại được "con gà trống"; thêm gợi ý trong bài và đổi phương án sai để bé loại trừ được. |
| pp1505 ds2 | Sửa câu và lời giải | Đầu bài viết "cả bọn lại ủng hộ hắn", nên câu cũ không nói lúc nào thì bé dễ chọn Đúng. |
| pp1505 vs2 | Sửa câu hỏi, phương án sai, lời giải | Bài không nhắc tên Peter, cũng không có gì để loại "con cá sấu"; đổi sang người bé loại trừ được từ bài. |
| pp1604 vs0 | Sửa lời giải | Lời giải cũ "vì sợ các con về" dễ hiểu ngược là bà không muốn các con về. |
| pt08 ds0 | Sửa câu và lời giải | Bài này không nói bà "đi xa"; chỉ nói bà ngồi xe ngựa, đội mũ đẹp nhất. |
| pt09 vs3 | Sửa lời giải | Lời giải nói "hôm qua chú bị ướt", bài này không có chi tiết đó. |
| pt25 vs2 | Sửa phương án sai | Trong bài ông ta nói "Tôi sẽ dạy cho nó biết lo việc của nó", nên phương án "Muốn dạy gà học" cũng nghe đúng. |
| pt30 ds1 | Sửa câu | Chín quả là ổ trước đã bị ăn mất; bài không nói lần sau có mấy quả. |
| pt30 vs1 | Sửa câu hỏi, lời giải | Bài này không nhắc tới cáo; thêm ý ấy vào câu hỏi để bé trả lời được. |
| pt53 vs0 | Sửa câu hỏi, lời giải | Bài này không nói bà là nhím hay có gai; thêm vào câu hỏi để bé trả lời được. |
| pt59 vs1 | Sửa đáp án, phương án sai | Bài nói các con "chẳng mặc gì cả", không nói lấm lem; đáp án cũ lại không khớp lời giải. |
| pt61 vs3 | Sửa câu hỏi | Bài này nói các món đựng trong hộp, chưa có chiếc bàn nào. |
| pt65 vs0 | Sửa câu hỏi, lời giải | Bài này không nhắc đó là nhà búp bê, bé dễ chọn "Bếp vừa được quét". |
| tg04 vs4 | Sửa lời giải | Lời giải ghi 'chậm rãi bỏ rìu' nhưng bài không kể chậm rãi. |
| tg06 vs4 | Sửa câu hỏi | Cụm từ nằm ở hai câu khác nhau, không phải hai lần trong 'câu cuối'. |
| tg18 vs3 | Sửa câu hỏi | Bài không nói Perrault ít cười (bài 6 anh còn cười toe), và chỉ kể một nụ cười chứ không bật cười. |
| tg51 vs1 | Sửa phương án sai | Câu sai "đang giận ông vua mỏ" dễ cho là đúng vì anh bảo ông ta "cút đi cho khuất mắt". |
| tg51 vs4 | Sửa câu hỏi | Bài này không nhắc tới Hal, câu hỏi cần nói rõ chuyện trước để bé trả lời được. |
| tg52 vs3 | Sửa câu hỏi | Bài này không nhắc tới chuyến đi của Hal, câu hỏi cần nói rõ để bé trả lời được. |
| ngh03 vs3 | Sửa phương án sai | Hai phương án sai gần như trùng nghĩa (buồn và lo lắng, buồn bã). |
| qs05 ds2 | Sửa câu | Lời khuyên này nằm ở phần "Mẹo mang về", bài không nói là lời thầy Bách. |
| ta06 ds1 | Sửa câu và lời giải | Bài không nói gì đến còi xe nên câu cũ không thể kết luận là sai; đổi thành câu sai rõ theo bài. |
| tlcc02 vs4 | Sửa đáp án | Trong bài, ông bắt con xin lỗi rồi mới chìa tay bắt tay bác bán than, nên chữ "trước" không khớp. |
| tlcc09 vs3 | Sửa lời giải | Bài kể đại uý bỏ mũ, không kể ông cúi chào. |
| tng06 vs5 | Sửa lời giải | Sàng có lỗ, dùng để sàng gạo chứ không phải "đồ đan to để đựng". |
| lh04 ds0 | Sửa lời giải | Lời giải cũ không cho biết vì sao câu đúng. |
| mua05 vs2 | Sửa câu hỏi | Bài chỉ nói bé mặc áo phao, chơi gần bố, không nói bé xuống nước. |
| mua07 vs3 | Sửa câu hỏi | Dẻo và thơm không phải là vị nên không hỏi "có vị thế nào". |
| mua12 vs3 | Sửa câu hỏi | Bốn mùa nối nhau thành vòng nên mùa nào cũng có thể gọi là "đến trước"; thêm "ngay" cho chỉ còn một đáp án. |
| tx13 vs2 | Sửa lời giải | Lời giải cũ sai: thước có cái dài, cái ngắn; chỉ vạch chia là giống nhau. |
| tx13 vs3 | Sửa đáp án | "Tay em bé" dễ đọc thành tay của một em bé khác. |
| tx10 ds0 | Sửa lời giải | Lời giải cũ chỉ nói đó là lần trộn đầu tiên, không giải thích vì sao câu đúng. |

### 1b. Toán nâng cao lớp 1

| Tệp | Mã | Vì sao sửa |
|---|---|---|
| tnc-l1.js | h1_lapso mức 3 | Câu “Ghép được tất cả mấy số?” lúc nào cũng có số 0 nên đáp án luôn là 4 (một nửa số câu mức 3), bé chỉ cần nhớ số 4. Nay có lúc không có thẻ 0, đáp án là 4 hoặc 6. (Đi cùng hai chỗ sửa kế tiếp.) |
| tnc-l1.js | h1_lapso mức 3 | Đi cùng chỗ sửa trên: nhánh này là của mức 2. |
| tnc-l1.js | h1_lapso mức 3 | Đi cùng chỗ sửa trên: câu “số bé nhất” luôn có thẻ 0, câu đếm thì có hoặc không. |
| tnc-l1.js | h1_lapso mức 3 | Đi cùng chỗ sửa trên: liệt kê đủ các số ghép được từ hai thẻ khác nhau, không để 0 đứng trước. |
| tnc-l1.js | h1_lapso mức 3 | Đi cùng chỗ sửa trên: đáp án và lời giải theo số lượng đếm được. |
| tnc-l1.js | h1_gop10 mức 2 | 100% câu mức 2 có đáp án 20, bé gõ 20 là đúng mà không cần tính. Nay một nửa số câu là một đôi bạn và hai số lẻ cộng lại không quá 9, đáp án từ 12 đến 19. |
| tnc-l1.js | h1_day mức 3 | 1 + 2 + 3 + 4 + 5 giải bằng 6 + 6 + 3 là cộng có nhớ, lớp 1 chưa học. Thay bằng dãy ghép được ba đôi đủ 10. |
| tnc-l1.js | h1_ot mẹo | Một phần ba câu mức 1 có dạng 9 − □ = 5. Làm theo mẹo “bớt thì thêm” sẽ ra 9 + 5, sai. |
| tnc-l1.js | h1_dau mức 2 | Vế phải có lúc là 5 + 6 = 11, cộng có nhớ, vượt lớp 1. Nay hai vế không quá 10. |
| tnc-l1.js | h1_nghi mức 2 | Kết quả lên đến 14, phải tính ngược 14 − 6 là trừ có nhớ, vượt lớp 1. Nay kết quả không quá 10. |
| tnc-l1.js | h1_daytang mức 3 | Còn sót dãy 6, 5, 11, 16 có 6 + 5 = 11 là cộng có nhớ, các dãy khác đã được loại. |
| tnc-l1.js | h1_gop mức 3 | Mức 3 chỉ cộng trong phạm vi 10 (4 + 3 + 1), dễ hơn mức 2 (23 + 21). Nay hộp đỏ, hộp xanh có số hai chữ số, vẫn không nhớ và dưới 100. |
| tnc-l1.js | h1_gop mức 3 | Đi cùng chỗ sửa trên: số lớn hơn 10 thì hỏi “bao nhiêu” như câu mức 2. |
| tnc-l1.js | h1_hon mức 3 | Đáp án lên đến 19, hỏi “bao nhiêu” mới hợp. |
| tnc-l1.js | h1_thua mức 3 | Có câu 11 − 5, 11 − 3 là trừ có nhớ, vượt lớp 1. Dạng này là “số nào không cần?” nhưng mức 3 lại không có số thừa. Nay có số xe là số thừa, số người không quá 10. |
| giang-tnc1.js | L.so, bài h1_lapso, mẹo | Mức 3 hỏi “Ghép được tất cả mấy số?” mà bài giảng chưa nhắc cách đếm. |
| giang-tnc1.js | L.nham, bài h1_gop10 | Bảng ngay dưới có sáu đôi (có cả 0 và 10), không phải năm. |
| giang-tnc1.js | L.nham, bài h1_day, mẹo | “Dãy số đều nhau” dễ hiểu là các số bằng nhau. |
| giang-tnc1.js | L.otrong, bài h1_ot | Một phần ba câu mức 1 có dạng 9 − □ = 5 mà bài giảng chưa dạy, bé dễ áp dụng nhầm “phép trừ thì cộng”. |
| giang-tnc1.js | L.otrong, bài h1_dau, mẹo | Một nửa câu mức 3 là phép trừ (56 − 4 … 56 − 2). Làm đúng theo mẹo cũ “chỉ so phần còn lại” thì chọn dấu ngược, sai. |
| giang-tnc1.js | L.day, bài h1_thap | Hình minh hoạ có hai ô trên cùng ghi 5 và 5, trong khi tháp chỉ có một ô trên bằng 2 + 3. Vẽ lại ba ô đúng như hình trong câu hỏi. |
| tnc-l1.js | h1_vuong mức 3 (lưới 3 hàng), lời giải | Lời giải hiện nguyên chữ “Hình vuông 9 ô: ${n3}.” thay vì số, vì đặt trong nháy kép thường. Gặp ở một nửa số câu mức 3. |
| tnc-l1.js | h1_vuong mức 2, 3, cỡ lưới | Mức 2 chỉ có đúng 2 câu; mức 3 có một phần tư câu trùng y hệt câu mức 2 (lưới 2 hàng, 3 cột). Tách hẳn: mức 2 thêm lưới 3 hàng 2 cột, mức 3 bỏ lưới của mức 2. |
| tnc-l1.js | h1_tamgiac mức 2, 3, thêm hình | Mức 2 và mức 3 mỗi mức chỉ có đúng một câu, đáp án lúc nào cũng 6 và 10, bé chỉ cần nhớ số. Thêm một hình cho mức 2 (đáp án 5), hai hình cho mức 3 (đáp án 8 và 6). Đã đếm lại bằng máy từ toạ độ. |
| tnc-l1.js | h1_chia mức 3 | Đáp án lúc nào cũng là 1 nên bé gõ 1 là đúng, không cần chia. Thêm trường hợp chia cho 3 bạn, thừa 1 hoặc 2. |
| tnc-l1.js | h1_boc mức 3, thêm câu hỏi thứ hai | Mức 3 đáp án lúc nào cũng là 3. Thêm nửa số câu hỏi “đủ cả hai màu” (đáp án 4 đến 7) để bé phải đọc đề và nghĩ. |
| tnc-l1.js | h1_gio mức 2, lời giải | Có câu giải bằng 8 + 3 = 11, 9 + 3 = 12 là cộng có nhớ, lớp 1 chưa học. Đổi sang đếm tiếp trên mặt đồng hồ. |
| tnc-l1.js | h1_gio mức 3 | Mức 3 dễ hơn mức 2: không phải xem đồng hồ, hai số có sẵn trong đề. Lời giải lại có 11 − 9, 12 − 8 là trừ có nhớ, lớp 1 chưa học. Cho giờ bắt đầu lên mặt đồng hồ, lời giải đếm tiếp từng giờ. |
| tnc-l1.js | h1_ngay mức 2, lời giải | Lời giải chỉ nói kết quả; nhiều câu là 8 + 7, 5 + 7 (cộng có nhớ, lớp 1 chưa học). Viết hẳn các ngày ra như mức 1 và như mẹo của dạng. |
| tnc-l1.js | h1_cao mức 2 | Với “nặng hơn”, “chạy nhanh hơn” thì hỏi “Ai đứng giữa?” khó hiểu, đề không nói ai đứng đâu. Hỏi “Ai nặng thứ hai?” giống cách hỏi ở mức 3. |
| tnc-l1.js | h1_thu mức 2 | Tiếng Việt nói “đứng thứ nhất”, không nói “đứng thứ 1”. |
| giang-tnc1.js | giảng h1_gio, mẹo cho mức 3 | Mức 3 hỏi việc kéo dài mấy giờ mà bài giảng không dạy. Thêm vào trang mẹo (mở sau mức Nâng cao, đúng lúc vào mức 3). |
| giang-tnc1.js | giảng h1_thu, mẹo cho mức 3 | Mức 3 hỏi “đếm từ cuối hàng đứng thứ mấy” mà bài giảng không dạy. |
| giang-tnc1.js | giảng h1_cay, mẹo cho mức 3 | Phần “khi nào dùng” có nhắc xếp xen kẽ và mức 3 hỏi dạng này, nhưng bài giảng chưa có ví dụ. |

### 1c. Ngữ văn 7

| Tệp | Mã | Vì sao sửa |
|---|---|---|
| muc-v7.js | **[NẶNG]** w6 mức 1, xếp phần của đoạn văn | Hai bước giữa (cảm xúc về nội dung, về từ ngữ hình ảnh) đổi chỗ vẫn đúng mà máy chấm sai. Đổi thành dẫn hình ảnh rồi nêu lí do, khớp với bài giảng w6. |
| muc-v7.js | **[NẶNG]** w5 mức 3, xếp tiếng thành dòng thơ | “Ngày xưa bà kể chuyện”, “Hương lúa chín gió đưa” đều là dòng thơ đúng mà bị chấm sai. Nói rõ thẻ viết hoa đứng đầu và nhận thêm một cách xếp. |
| muc-v7.js | **[NẶNG]** w6 mức 2, chọn dòng thơ Chú gà trống choai | Đề không nói phải bắt vần, trong khi có phương án sai đủ số chữ và hợp nghĩa nên cũng chọn được. Thêm điều kiện vần, giống cách ghi ở câu xếp khổ thơ mức 3. |
| muc-v7.js | **[NẶNG]** w6 mức 2, chọn dòng thơ Lá bàng | Đề không nói phải bắt vần, trong khi có phương án sai đủ số chữ và hợp nghĩa nên cũng chọn được. Thêm điều kiện vần, giống cách ghi ở câu xếp khổ thơ mức 3. |
| muc-v7.js | **[NẶNG]** w6 mức 2, chọn dòng thơ Con suối nhỏ | Đề không nói phải bắt vần, trong khi có phương án sai đủ số chữ và hợp nghĩa nên cũng chọn được. Thêm điều kiện vần, giống cách ghi ở câu xếp khổ thơ mức 3. |
| muc-v7.js | **[NẶNG]** w6 mức 2, chọn dòng thơ Bố đi biển | Đề không nói phải bắt vần, trong khi có phương án sai đủ số chữ và hợp nghĩa nên cũng chọn được. Thêm điều kiện vần, giống cách ghi ở câu xếp khổ thơ mức 3. |
| muc-v7.js | w6 mức 2, chọn dòng thơ Hoa cải (câu thêm) | Thêm điều kiện vần cho cùng kiểu với bốn câu trên, vì lời giải có dùng tới vần. |
| muc-v7.js | **[NẶNG]** w3 mức 2, nhóm Rùa và Thỏ | “Rùa thắng, truyện này hay nhất trên đời” vừa thừa ý riêng vừa thiếu ý chính (Thỏ ngủ quên), xếp ô nào cũng có lí. Bổ sung cho đủ ý chính để chỉ còn lỗi thừa ý riêng; hai thẻ bên kia viết dài hơn cho cân. |
| muc-v7.js | **[NẶNG]** w2 mức 2, nối tên truyện với đề tài | “Lá thư từ đảo xa” hợp cả Tình cảm gia đình, “trước cổng trường” gợi Đời sống học đường. Khi sinh thành câu chọn một đáp án thì hai phương án đều có lí. |
| muc-v7.js | **[NẶNG]** w5 mức 2, câu thêm: từ làm câu có nhân hóa | Vế “gọi em dậy” đã là nhân hóa sẵn, nên điền từ nào câu cũng có nhân hóa. |
| muc-v7.js | w6 mức 2, nhóm nêu cảm xúc / kể nội dung | “Có bốn khổ” là hình thức, không phải nội dung bài thơ. |
| muc-v7.js | w3 mức 3, nhóm Tấm Cám | Trong truyện không có chi tiết Cám khen cây; người thấy cây đẹp rồi mắc võng nằm là nhà vua. |
| muc-v7.js | w5 mức 2, nhóm vần liền | “Cau” và “đâu” chỉ là vần gần (au, âu), trong khi lời giải nói “cùng vần”; bé dễ xếp vào ô Không bắt vần. Đổi thành cùng vần au. |
| muc-v7.js | w5 mức 2, nhóm không bắt vần | “Ngõ” và “Gió” cùng vần o, bé nhận ra thì tưởng là có vần. Đổi dòng sau cho không còn tiếng nào cùng vần. |
| muc-v7.js | w5 mức 3, câu thêm: vần bằng | Đang nói về thanh của mọi tiếng, không phải vần; lời giải cũng dùng “thanh bằng”. |
| muc-v7.js | w6 mức 3, nhóm góp ý | Khi sinh thành câu chọn, đáp án dài gấp đôi các phương án sai nên lộ. |
| muc-v7.js | w2 mức 1, nối văn bản với tác giả (lời giải) | Thiếu tên trong danh sách tên riêng nên lời giải hiện “võ Quảng” (chữ v thường). |
| giang-v7.js | w3 bài giảng, câu thử | Gạch chân đúng phần là đáp án nên lộ. |
| muc-v7.js | **[NẶNG]** w2 mức 2, chọn nhiều (Đi lấy mật) | Trên nút trả lời, thẻ chữ nghiêng hiện nguyên chữ “&lt;i>”. Đổi sang ngoặc kép |
| muc-v7.js | **[NẶNG]** w6 mức 2 (câu thêm), câu mở đoạn | Trên nút trả lời, thẻ chữ nghiêng hiện nguyên chữ “&lt;i>”, vừa xấu vừa lộ đáp án. Đổi sang ngoặc kép |
| muc-v7.js | w3 mức 3, câu tóm tắt đoạn văn về nước (lời giải) | Các phương án bị xáo nên “câu thứ hai”, “câu thứ ba” có khi trỏ đúng vào đáp án đúng |
| muc-v7.js | w6 mức 3, câu có dẫn chứng (lời giải) | Các phương án bị xáo nên “câu thứ hai”, “câu thứ ba” có khi trỏ đúng vào đáp án đúng |
| muc-v7.js | **[NẶNG]** câu chọn sinh từ câu xếp nhóm (chonNhom): w8 mức 3 số từ/phó từ, w12 mức 1 nghĩa gốc/chuyển, w12 mức 3 ẩn dụ/hoán dụ | Phương án có chữ in đậm nhưng không bật cờ chữ có thẻ, nên bé thấy nguyên chữ “Bé rửa &lt;b>tay&lt;/b> trước bữa ăn.” trên nút. Thêm cờ h khi phương án có thẻ, hàm H.chon có sẵn. |
| muc-v7.js | **[NẶNG]** w12 mức 3, nối ca dao với biện pháp tu từ | “Mồ hôi thánh thót như mưa” vừa so sánh vừa nói quá, “Khăn thương nhớ ai” vừa nhân hóa vừa điệp ngữ, nên câu nối và câu chọn sinh ra từ nó có hai đáp án đúng. “Dòng thứ ba” trong lời giải cũng sai vì các dòng bị xáo |
| muc-v7.js | **[NẶNG]** w9 mức 2, xếp câu đoạn văn về Mon | Hai câu bằng chứng (trằn trọc, hỏi anh) đổi chỗ vẫn đúng mà máy chấm sai. Thêm “Không sao ngủ lại được” để câu này chỉ đứng sau câu trằn trọc. |
| muc-v7.js | **[NẶNG]** w13 mức 1, xếp phần bài văn biểu cảm | Hai ý của thân bài (ấn tượng, kỉ niệm) đổi chỗ vẫn đúng mà máy chấm sai. Thêm “Từ ấn tượng ấy” để chỉ còn một cách xếp. |
| muc-v7.js | **[NẶNG]** w13 mức 2, chạm phần bộc lộ cảm xúc (tiếng còi tàu) | Bài dạy “nhớ” là từ gọi tên cảm xúc, nên bé chạm cả khúc “nhớ lại” là có lí mà bị chấm sai. |
| muc-v7.js | w13 mức 2, nối cảm xúc với chi tiết (Biết ơn) | Giữ mãi món quà cũng hợp với “Nhớ nhung”. Câu này còn sinh thành câu chọn một đáp án nên mỗi chi tiết phải chỉ hợp một cảm xúc. |
| muc-v7.js | w13 mức 2 (them), câu nhớ ông | Đề nói “không cần chữ nhớ” mà đáp án lại có chữ “nhớ” (sực nhớ). |
| giang-v7.js | bài giảng w13, chuyện mở đầu | Lời giảng nói câu này không có chữ “nhớ” nhưng câu có “sực nhớ”. |
| muc-v7.js | w9 mức 3, câu kết bài phù hợp | Các phương án bị xáo nên “câu thứ ba” có khi trỏ đúng vào đáp án đúng. |
| muc-v7.js | w12 mức 1, nhóm nghĩa gốc, nghĩa chuyển (lời giải) | “Tay trống” (chỉ người đánh trống) chuyển nghĩa theo quan hệ gần gũi, bộ phận chỉ cả người, không phải nét giống nhau. |
| muc-v7.js | w8 mức 2, nhóm Vy và Bà | Trong các thẻ có cả việc làm (chạy sang phòng, chọn len), không chỉ cảm nhận. |
| muc-v7.js | **[NẶNG]** w9 mức 2, câu mở bài đạt yêu cầu | Phương án không dùng được thẻ nghiêng: nút hiện nguyên chữ “&lt;i>”, vừa xấu vừa lộ đáp án. Đổi sang ngoặc kép, đúng cách trình bày bài dạy. |
| muc-v7.js | w23 mức 2 (them), câu Nơi ấy | Trạm Hằng Nga ở trên Mặt Trăng, nơi không có khí quyển nên không có gió. Bài đọc cùng chủ đề đang dạy đúng điều đó, câu cũ sai khoa học. |
| muc-v7.js | w20 mức 2, câu nói quá | “Đẹp như tiên” là so sánh có phóng đại, thường cũng được xếp là nói quá, nên câu cũ có hai cụm đều nói quá. |
| muc-v7.js | w20 mức 2, câu bền bỉ | “Kiến tha lâu đầy tổ” là câu trọn ý, thường xếp là tục ngữ. Mức 1 của bài vừa dạy phân biệt thành ngữ với tục ngữ nên gọi “thành ngữ” dễ gây lẫn. |
| muc-v7.js | w20 mức 3, xếp nhóm gần nghĩa | “Gần bùn mà chẳng hôi tanh mùi bùn” là câu ca dao, không phải tục ngữ. |
| muc-v7.js | w20 mức 2 (them), câu hai năm trước | Câu này hiện ra không kèm đoạn văn, bé chưa đọc truyện thì không có căn cứ để trả lời. Đưa câu dẫn vào lời đề. |
| muc-v7.js | w23 mức 3 (them), câu Bơ hay quên | Câu không kèm đoạn văn, lời đề không nêu tên truyện và không nhắc câu nói cuối mà đáp án dựa vào. |
| muc-v7.js | w23 mức 2 (them), câu nước tưới rơi chậm | Câu không kèm đoạn văn. Phải biết truyện ở Mặt Trăng thì mới biết nước rơi chậm là đúng khoa học. |
| muc-v7.js | w23 mức 3 (them), câu phép thuật | Câu không kèm đoạn văn, chưa nói Bơ là ai, ở truyện nào. |
| muc-v7.js | w21 mức 3, câu kết bài | Đề hỏi câu kết vừa khẳng định vừa gợi hành động, đáp án cũ chỉ gợi hành động, không khẳng định ý kiến. |
| muc-v7.js | w23 mức 1, câu Sơn Đoòng | Từ 1/7/2025 tỉnh Quảng Bình đã sáp nhập với Quảng Trị, tỉnh mới tên Quảng Trị. Chỉ thêm vào lời giải. |
| muc-v7.js | w23 mức 1 (them), câu Phong Nha | Như câu Sơn Đoòng: tên tỉnh đã đổi, đáp án vẫn đúng vì hỏi “theo bài”. |
| muc-v7.js | **[NẶNG]** w27 mức 2, xếp đoạn “Điểm thấp” | Hai câu cuối không có từ nối nên đổi chỗ (kể bạn Hải trước, lí lẽ sau) vẫn thành đoạn hay, mà máy chỉ nhận một cách. Thêm “Bởi vì”, “Chẳng hạn” để chỉ còn một cách xếp. |
| muc-v7.js | **[NẶNG]** w24 mức 2, xếp các bước chuẩn bị | “Kiểm tra lại các mốc lịch sử” có thể làm ngay sau khi tìm tư liệu hoặc trước khi viết, nên có hơn một cách xếp đúng. Ghi rõ là đọc lại bài đã viết thì chỉ còn một cách. |
| muc-v7.js | w26 mức 2, chọn (Bản đồ dẫn đường) | Các bài soạn theo SGK đều ghi chìa khóa ở cạnh cửa ra vào, không phải đánh rơi trong nhà. |
| muc-v7.js | w29 mức 3, chọn (hải) | Hai phương án kia cố ý viết sai dấu (kinh hải, hải hùng) mà đề không báo, bé dễ tưởng đó là từ viết đúng. |
| muc-v7.js | w27 mức 3, chọn nhiều (Toán và con gái) | “Nữ toán học” thiếu chữ “nhà”; tên giải là Fields, phiên “Phi-xơ” không đúng cách đọc và khó tra. |
| muc-v7.js | w30 mức 3, chạm phần mơ hồ | “Bạn đầu hàng” dễ đọc nhầm thành chịu thua. |
| muc-v7.js | 48 chỗ: w6 mức 2, câu thêm: cảm xúc về nghệ thuật; w6 mức 3, câu thêm: góp ý bài thơ đi chợ; w6 mức 3, câu thêm: từ “chợt”; w3 mức 3, câu thêm: tóm tắt văn bản thông tin; w3 mức 2, câu rút gọn (Nam tập chạy); w9 mức 1, câu mở bài; w9 mức 1 (them), câu tên tác phẩm; w9 mức 2 (them), câu nối đặc điểm thứ hai; w12 mức 1, câu bộc lộ tình cảm; w12 mức 2 (them), câu non xanh nước biếc; w12 mức 3 (them), câu bài phân tích thơ; w15 mức 1, câu “cái tôi”; w15 mức 3, câu thay “mô, rứa”; w15 mức 3 (them), câu tiếng rao tan trong sương; w15 mức 3 (them), câu hỏi quan trọng nhất; w16 mức 1 (them), câu nội dung tường trình; w16 mức 2 (them), câu ghi thời gian; w16 mức 2 (them), câu Kính gửi; w16 mức 3, câu lọ hóa chất; w16 mức 3 (them), câu khắc phục; w20 mức 1, câu đặc điểm tục ngữ; w20 mức 3 (them), câu giọt máu đào; w21 mức 1, câu kết bài; w21 mức 1, câu bằng chứng tốt; w21 mức 1 (them), câu đâu là bằng chứng; w21 mức 2 (them), câu học bơi; w21 mức 2 (them), câu lí lẽ thứ hai; w21 mức 3, câu lí lẽ của Phúc; w21 mức 3 (them), câu ngủ đủ giấc; w21 mức 3 (them), câu đọc trên điện thoại; w23 mức 1, câu thời gian trong truyện; w23 mức 1, câu liên kết là gì; w23 mức 3 (them), phương án câu phép thuật; w23 mức 3 (them), câu tương lai; w23 mức 3 (them), phương án câu Bơ hay quên; w24 mức 1, tìm tư liệu; w24 mức 3, câu thêm (20 tuổi); w24 mức 3, câu thêm (kết bài); w26 mức 1, người đồng mình; w27 mức 2, truyện tranh; w27 mức 2, câu thêm (hỏi bài); w27 mức 3, câu thêm (ba lí lẽ); w29 mức 3, câu thêm (thủy tiên); w29 mức 3, câu thêm (lễ hội); w30 mức 1, mở bài; w30 mức 1, câu thêm (luật lệ); w30 mức 3, lưu ý; w30 mức 3, câu thêm (vui nhất) | Đáp án đúng dài hẳn, dễ đoán: kéo dài phương án sai, vẫn sai rõ |

### 1d. Mầm non

| Tệp | Mã | Vì sao sửa |
|---|---|---|
| mamnon.html | từ 'puzzle' | Trùng nghĩa với blocks (đồ xếp hình), bé nghe không phân biệt được; tranh vẽ các mảnh ghép. |
| mamnon.html | từ 'marker' | Tranh là ba cây bút dạ. Ở miền Bắc “bút lông” là bút chấm mực, chấm màu (paintbrush). |
| mamnon.html | từ 'coat' | Tranh là áo khoác dài có cúc; “áo choàng” là cape (từ 963), dễ lẫn. |
| mamnon.html | từ 'apartment' | Tranh vẽ cả toà nhà nhiều tầng, bé gọi là nhà chung cư. |
| mamnon.html | từ 'crib' | Tranh là cũi gỗ có chấn song; crib là cũi, còn nôi là cradle. |
| mamnon.html | từ 'toe' | toe là ngón chân nói chung, không phải riêng ngón cái (big toe). |
| mamnon.html | từ 'toes' | Số nhiều, để bé phân biệt với toe (một ngón chân). |
| mamnon.html | từ 'plant' | plant không phải là cây con; tranh là chậu cây cảnh. “Mầm cây” đã có ở sprout. |
| mamnon.html | từ 'cub' | Tranh là sư tử con; “thú con” nghe lạ tai với bé. |
| mamnon.html | từ 'large' | Tranh là cá voi to bên con thuyền nhỏ; “rộng lớn” dùng cho nơi chốn. |
| mamnon.html | từ 'butter' | butter là bơ nói chung (bơ lạt là unsalted butter); vẫn khác “quả bơ” của avocado. |
| mamnon.html | từ 'bandage' | Tranh là miếng băng dán trên đầu gối, không phải băng gạc. |
| mamnon.html | từ 'glasses' | Danh sách dùng tiếng miền Bắc: “cái kính”; “mắt kính” là cách nói miền Nam. |
| mamnon.html | từ 'fruit' | Danh sách dùng tiếng miền Bắc (quả táo, quả lê…), nên là “hoa quả”. |
| mamnon.html | từ 'broccoli' | Khớp với cauliflower “súp lơ trắng” và tiếng miền Bắc của cả danh sách. |
| mamnon.html | từ 'lemon' | Tranh là quả chanh vàng; lime đã là “chanh xanh”. |
| mamnon.html | từ 'sharpener' | Thiếu “cái” thì nghe như việc làm (gọt bút chì), không phải đồ vật. |
| mamnon.html | từ 'pie' | “bánh nướng nhân” nghe cụt, bé không hiểu. |
| mamnon.html | từ 'merry-go-round' | Tên trò chơi quen dùng là đu quay ngựa gỗ. |
| mamnon.html | **[NẶNG]** CONF (nhóm tranh dễ lẫn, genEn và nhoQ) | Hai tranh nhiễu lấy từ 12 từ đứng trước tới tận từ đang học, nên nhiều câu có hai tranh cùng đúng: one/star (đều một ngôi sao), shoes/sneakers, pants/jeans, table/desk, elephant/big, mouse/small, tree/wind, chicken/feed, boy và các tranh một bé trai… Chỉ nối thêm vào cuối. |
| mamnon.html | **[NẶNG]** Tinh mắt, Ghép tranh (TMG): nose, face | Tranh mũi, khuôn mặt, cái đầu cùng vẽ một cậu bé, nửa trên giống hệt nhau nên hai mảnh cùng ghép được. Giữ head, thay nose và face bằng plane và king (có nét ở đủ bốn góc). |
| mamnon.html | Tinh mắt, Ghép tranh (TMG): hot | Máy đọc “… chỗ trống của hình nóng?”, câu mang nghĩa không hợp với trẻ. Thay bằng ship. |
| mamnon.html | **[NẶNG]** kh9 câu 3 | Nhãn “đường” đi với hình bát cơm. Bé chưa biết chữ nhìn hình sẽ chọn bát cơm (cơm cũng không tan trong nước), thành hai đáp án đúng. Dùng tranh đường có sẵn img/sam/sugar.webp. |
| mamnon.html | ct10 câu 3 | Kẹo (đường) cũng cho sức để chạy nhảy nên không sai rõ ràng; muối và cục đá thì không. |
| mamnon.html | kh8 câu 5 | 🎐 là chuông gió (bài khác trong tệp cũng ghi nhãn “chuông gió”), không phải chong chóng và không quay. Không có hình chong chóng nên dùng tranh cối xay gió có sẵn, vẫn quay nhờ gió. |
| mamnon.html | nb4 câu 2 | Đáp án đúng mà hình là đám mây, bé nhìn hình không nhận ra cái gối. Có sẵn tranh img/sam/pillow.webp. |
| mamnon.html | kh4 câu 3 | Hình là cái giường, nhãn là cái gối; dùng tranh cái gối có sẵn cho khớp. |
| mamnon.html | nb2 câu 1 | Hình cái giường mà nhãn “trong tủ”; dùng tranh tủ có sẵn. |
| mamnon.html | kh17 câu 3 | 🪽 là cánh chim, không phải cánh hoa. |
| mamnon.html | ct19 câu 5 | Hình ô màu nâu mà nhãn “đen xì”. |
| mamnon.html | ct10 câu 1 | 🧋 là cốc trà sữa; các bài khác trong tệp đều dùng 🥤 cho “nước ngọt”. Ở câu này trà sữa còn dễ lẫn với đáp án “sữa”. |
| mamnon.html | ct11 câu 1 | 🧋 là cốc trà sữa; các bài khác trong tệp đều dùng 🥤 cho “nước ngọt”. |
| mamnon.html | ct20 câu 6 | 🧋 là cốc trà sữa; các bài khác trong tệp đều dùng 🥤 cho “nước ngọt”. |
| mamnon.html | ct9 câu 3 | Hình là người xông hơi, không phải khăn tắm; có sẵn tranh khăn tắm. |
| mamnon.html | nb6 câu 5 | 🌀 là hình cơn bão (bài “Khi có bão” dùng đúng nghĩa này); có sẵn tranh quạt điện. |
| mamnon.html | tt2 câu 5 | 🖍️ là bút sáp, các câu khác ghi “bút màu”; có sẵn tranh viên phấn. |
| mamnon.html | tt6 câu 3 | 🧴 là chai sữa tắm, 🍚 là bát cơm (hạt cơm nếp vẫn dán được giấy). Dùng tranh hồ dán và bát canh có sẵn. |
| mamnon.html | tt3 câu 6 | Hình ⛹️ chỉ có một bạn. |
| mamnon.html | kh8 lời kể câu 2 | Tiếng Việt nói “hít vào, thở ra”. |
| mamnon.html | ct18 câu 3 | Ở phần ôn “nhớ lâu”, máy lấy một câu bất kì trong 5 câu đầu của bài để hỏi riêng, không đọc lại lời kể, nên câu phải tự đủ nghĩa. “Sau đó” là sau việc gì thì bé không biết. |
| mamnon.html | tt19 câu 3 | Ở phần ôn “nhớ lâu”, máy lấy một câu bất kì trong 5 câu đầu của bài để hỏi riêng, không đọc lại lời kể, nên câu phải tự đủ nghĩa. |
| mamnon.html | tt19 câu 5 | Ở phần ôn “nhớ lâu”, máy lấy một câu bất kì trong 5 câu đầu của bài để hỏi riêng, không đọc lại lời kể, nên câu phải tự đủ nghĩa. “Cuối truyện” không rõ truyện nào. |
| mamnon.html | nb19 câu 5 | Ở phần ôn “nhớ lâu”, máy lấy một câu bất kì trong 5 câu đầu của bài để hỏi riêng, không đọc lại lời kể, nên câu phải tự đủ nghĩa. |

## Bảng 2. Chỗ cần bố mẹ quyết

| # | Phần | Chỗ cần quyết | Đề nghị | Vì sao chưa sửa |
|---|---|---|---|---|
| 1 | Tủ sách, mọi sách dịch | Lời nhắc (cách đọc tên, giải nghĩa) chỉ hiện ở đầu bài SAU ("Phần trước: …"). Khoảng 80 lời nhắc lại viết cho chữ của chính bài đó, nên bé đọc xong mới thấy. Rõ nhất ở Gấu Pooh po54 ("thán hiểm" viết sai cố ý, Bắc Cực) | Hiện lời nhắc ngay đầu bài có chữ ấy | Thuộc giao diện. Nếu đổi thì chuyển lùi một bài những lời nhắc đang đặt sớm: kv0201, 0202, 0601, 0903, 0904, 1203, 1703; nd27; pp0201, 0301, 1105, 1401, 1402, 1405, 1506, 1507, 1604, 1701 |
| 2 | Lớp 1, tx11 | Thí nghiệm hạt tiêu chưa dặn tay dính tiêu | Thêm: "Em nhớ không dụi tay lên mắt." | Nằm trong phần truyện |
| 3 | Lớp 1, tx02 | Bé cầm đinh sắt nhọn | Đổi thành thìa sắt, hoặc thêm lời dặn | Nằm trong phần truyện |
| 4 | Tủ sách, xếp thẻ | nd33, nd48, tg57: thẻ theo thứ tự kể hay dòng suy nghĩ, không có mốc thời gian rõ | Để nguyên, hoặc sau này soạn thẻ khác | Không sai, chỉ khó |
| 5 | Tủ sách, câu suy luận | ae04 vs1, pt66 vs2, hp23 vs6, nd92, nd114 (câu về chương lùi lại), oz80 vs3, oz81 vs5, oz124 vs3, tg39 vs4: phải đoán, hoặc nhớ thêm bài trước | Giữ | Vẫn loại trừ được, chỉ một đáp án |
| 6 | Tủ sách, pp1507 tk4 | Ví dụ "Dế Trũi muốn báo thù cho bạn" | Nếu không đúng truyện thì thay: "Chàng dũng sĩ đi báo thù cho cha." | Không có sách để so |
| 7 | Toán 1, h1_daydeu, h1_daytang | Khoảng một phần ba số dãy có bước nhảy qua chục (22 − 4, 7 + 4) | Giữ, vì bé đếm trên tia số được | Tuỳ có coi là vượt lớp 1 không |
| 8 | Toán 1, h1_dau mức 3 | Câu có dấu "=" luôn là hai vế giống hệt nhau | Đổi thành hai vế khác nhau mà bằng nhau, như 46 − 2 và 45 − 1 | Không sai, chỉ quá dễ |
| 9 | Toán 1, h1_cach | Mỗi mức chỉ có 2 đến 3 tình huống, bé dễ nhớ đáp số | Soạn thêm vài tình huống | Là soạn mới |
| 10 | Toán 1, h1_vuong mức 3, h1_khoi, h1_chan, h1_thu mức 3 | Có tổng, hiệu qua 10 (8 + 3, 10 − 4) | Giữ | Bé đếm trên hình hay ngón tay được |
| 11 | Văn 7, w29 mức 1 (**nên mở sách xem trước**) | "Thủy tiên tháng Một": tác giả thích cách gọi nào? Đáp án đang là "Sự rối loạn khí hậu toàn cầu" | Nếu sách viết "sự bất thường của Trái Đất" thì đổi đáp án | Có thể sai đáp án, không có SGK |
| 12 | Văn 7, w26 mức 2 | "Hãy cầm lấy và đọc": ý so sánh sách giấy với màn hình | So với sách | Không tìm thấy nguồn ghi ý này |
| 13 | Văn 7, w2 mức 3 | "Vì sao Mên cứ gắt khi trả lời em?" | So với sách | Không có SGK |
| 14 | Văn 7, w8 mức 1 | Thầy Đuy-sen sửa chuồng ngựa cũ thành lớp học | So xem đoạn trích có chi tiết này không | Đúng với toàn truyện, chưa rõ có trong đoạn trích |
| 15 | Văn 7, w12 | "Bài ca dao chỉ có hai dòng" (Đường vô xứ Nghệ) | Giữ, hoặc thêm "bản quen thuộc này" | Có bản dài hơn |
| 16 | Văn 7, w16 mức 1 | Nơi viết, ngày viết đặt dưới tiêu ngữ | So với mẫu tường trình trong SGK | Có mẫu đặt ở cuối |
| 17 | Văn 7, w23 mức 1 | Cách viết A-rôn-nác, Công-xây, Nét Len, Nê-mô, Nau-ti-lúx | So với SGK tập hai | Không có SGK |
| 18 | Văn 7, w24 mức 3; w20 mức 3; w23 mức 2 | Cờ "thêu" sáu chữ, "sàn thuyền"; hai câu hỏi về truyện mà không kèm đoạn văn | Giữ | Không ảnh hưởng đáp án |
| 19 | Văn 7 | Thơ có ghi tên tác giả (Tố Hữu, Nguyễn Khoa Điềm, Thanh Hải, Tế Hanh…) | Không thấy sai, nên so lại một lượt với sách | Mới so theo hiểu biết |
| 20 | Mầm non, Trạm Chữ và câu nhớ lâu | Câu chỉ nghe ("Chữ sờ đâu nhỉ?") đặt s cạnh x, d cạnh r, c cạnh k, i cạnh y: giọng miền Bắc đọc như nhau | Không đặt các cặp này cạnh nhau ở câu chỉ nghe | **Nên làm.** Phải sửa máy sinh câu (genChu, nhoQ), ngoài phạm vi được giao |
| 21 | Mầm non, tranh | snow vẽ người tuyết, wind vẽ cái cây, yard nổi bật là ngôi nhà, hold đang ôm gấu; brother gần như boy, sister gần như girl | Vẽ lại sáu tranh | Phần tranh |
| 22 | Mầm non, nghĩa từ | elf "chú lùn xanh", hamster "chuột hang", roundabout "bùng binh", bottle "cái chai" (tranh là bình nước) | chú yêu tinh; chuột cảnh; vòng xuyến; bình nước | Tuỳ nhà mình quen gọi |
| 23 | Mầm non, từ tiếng Anh | cooker (nồi cơm điện là rice cooker); clown fish, bird house, dog house, ant hill thường viết liền | Giữ | Đổi từ thì mất tranh và tiến độ |
| 24 | Mầm non, ct19 | Tên bài "Gấu con sợ đánh răng" nhưng truyện kể là lười | "Gấu con lười đánh răng" | Tên còn chép ở linhan-bai.js |
| 25 | Mầm non, ct18 (an toàn cơ thể) | "Chỉ có bố mẹ tắm cho bé"; "Người lạ bảo giữ bí mật" | "Bố mẹ hoặc người bố mẹ nhờ"; "Có người bảo bé giữ bí mật" | Lời dạy an toàn, để bố mẹ chọn |
| 26 | Mầm non, Tập tô số 5 | Nét ngang viết sau cùng | So với vở Tập viết lớp 1 | Có nơi dạy nét ngang trước |

## Bảng 3. Chỗ nghi sai trong phần truyện (chưa sửa)

Không mở được bản gốc trên mạng (máy này chặn), nên chỗ nào ghi "theo trí nhớ" thì cần so lại với bản gốc trước khi sửa. Các lời nhắc đặt sớm một bài không tính là lỗi, vì trang hiện lời nhắc ở đầu bài sau (xem Bảng 2, dòng 1).

| Bài | Câu đang có | Đề nghị | Căn cứ, mức chắc |
|---|---|---|---|
| hp01 | Ông viết những truyện này để kể cho hai con trai nghe. (mục NHẮC) | Ông cũng từng kể truyện cổ tích cho hai con trai nghe. | Tập truyện in năm 1888, khi hai con trai ông (sinh 1885 và 1886) mới 2–3 tuổi. Con trai ông về sau kể lại rằng cha hay kể truyện cho nghe, nhưng nói ông "viết để kể cho con" thì chưa có căn cứ rõ. |
| kv1802 | Cô bé thấy rõ cậu thương Colin nhiều hơn mình. | Cô bé thấy rõ cậu thương Colin nhiều hơn cô bé thương cậu ấy. | Câu hiểu được hai cách (thương Colin hơn thương Mary). Theo trí nhớ, bản gốc là "he felt sorrier for Colin than she did", tức là so với lòng thương của Mary. Khá chắc, chưa mở bản gốc để đối chiếu. |
| kv2504 | Hôm trước đã nhận thấy, nhưng không nói gì vì nghĩ có lẽ đó chỉ là tình cờ. Hôm nay cũng không nói gì, chỉ ngồi nhìn chăm chú bức tranh phía trên lò sưởi. Nhìn được là vì tấm rèm đã được kéo sang một bên. | Thêm chủ ngữ: "Hôm trước cô bé đã nhận thấy, nhưng không nói gì… Hôm nay cô bé cũng không nói gì, chỉ ngồi nhìn… Cô bé nhìn được là vì tấm rèm…" | Ba câu liền thiếu chủ ngữ, đọc hơi cụt; không sai nghĩa. Mức nhẹ, khá chắc về ngữ pháp. |
| nd16 | "chắc là muốn xin đóng dấu thị thực của nước Anh" (nd16), còn lời NHẮC giải nghĩa "Thị thực" lại đặt ở nd17. | Chuyển lời nhắc về "thị thực" sang nd15, để hiện ở đầu nd16. | Chữ "thị thực" chỉ có trong truyện ở nd16; các đoạn truyện của nd17 không dùng chữ này. Chắc chắn. |
| nd51 | tàu đi dọc bờ biển Trung Kì và Nam Kì của nước ta | Cân nhắc bỏ "của nước ta" (hoặc chuyển thành chú thích) | Theo trí nhớ, bản Pháp chỉ ghi "les côtes d'Annam et de Cochinchine", không có ý "nước ta". Chắc vừa phải, chưa mở bản gốc để đối chiếu. |
| nd78 | Nhưng đúng hôm ấy, ông ta chạm mặt anh ở mũi tàu. | Cân nhắc ghi rõ ngày: "Nhưng đúng ngày 23 tháng 11 ấy, ông ta chạm mặt anh ở mũi tàu." | Đọc riêng bài này, "hôm ấy" dễ hiểu là hôm lên tàu ở Yokohama (14/11), trong khi cuối bài là "mười một ngày sau, ngày 3 tháng 12". Bản gốc có lẽ chỉ viết "ce jour-là même", nối với ngày 23/11 ở bài trước. |
| nd116 | khoảng hai mươi lăm giờ sau khi mọi người đến Luân Đôn | Giữ nguyên, chỉ ghi để biết. | Đến lúc 20 giờ 50 (nd110) thì 20 giờ 5 hôm sau mới hơn 23 giờ. Theo trí nhớ, bản tiếng Pháp cũng viết "vingt-cinq heures environ", là chỗ tính lệch của tác giả. Mức chắc: vừa (không mở bản gốc). |
| nd102 | lúc mười một giờ mười lăm đêm… Tàu China đi Liverpool đã rời bến được bốn mươi lăm phút! | Giữ nguyên, chỉ ghi để biết. | nd100 nói tàu khởi hành lúc chín giờ tối, ở đây thành 22 giờ 30. Theo trí nhớ, bản tiếng Pháp cũng lệch như vậy. Mức chắc: vừa (không mở bản gốc). |
| oz43 | NHẮC: "Ngoài đời, đi ngang qua cánh hoa như thế không làm ai ngủ mãi." | "đi ngang qua cánh đồng hoa như thế" | Thiếu chữ "đồng": "cánh hoa" là cánh của bông hoa. Chắc. |
| oz77 | "đưa anh về Lâu Đài Vàng" (oz79 cũng dùng) | Có thể viết "Lâu Đài màu Vàng" cho khỏi hiểu là lâu đài bằng vàng | Bản gốc theo trí nhớ là "Yellow Castle" (màu vàng, màu của xứ Winkie), khác "Golden Cap" (Mũ Vàng). Chắc vừa, chưa mở bản gốc để so. |
| oz101 | ông sắp đi thăm một vị Đại Pháp Sư đồng nghề sống trên mây | "cùng nghề" hoặc "đồng nghiệp" | "đồng nghề" là cách nói hiếm, bé khó hiểu; nghĩa không sai (bản gốc theo trí nhớ: "a great brother Wizard"). Mức chắc: thấp, chỉ là câu chữ. |
| pp0305 | "Bây giờ," cậu nói, "tớ tặng lại cậu một nụ hôn nhé?" cô trả lời, hơi làm duyên: "Nếu cậu muốn." | …nụ hôn nhé?" Cô trả lời, hơi làm duyên: "Nếu cậu muốn." | Lời Peter và lời dẫn của Wendy dính liền, đọc như Wendy nói câu trước. Bản gốc (nhớ lại, không có sách đối chiếu): Peter hỏi, and she replied… Khá chắc là lỗi chấm câu. |
| pp0402 | "Cứu em, cứu em với!" Wendy kêu | "Cứu em ấy, cứu em ấy với!" Wendy kêu | Bản gốc theo trí nhớ: "Save him, save him!". "Cứu em" dễ hiểu là Wendy xin cứu chính mình, trong khi người rơi là Michael. Chắc vừa. |
| pp0108 | Wendy tiếc rẻ thừa nhận khi mẹ gặng hỏi. | Wendy thừa nhận với vẻ hơi buồn khi mẹ gặng hỏi. | "Tiếc rẻ" là tiếc vì để mất cái lợi, không hợp chỗ này; bản gốc theo trí nhớ: "admitted with regret". Chắc vừa. |
| pp0708 | Tất nhiên trận đánh đã phải kết thúc ở đó, nếu những người da đỏ thật không thích cách làm của Peter mà đồng ý làm Những cậu bé đi lạc một lần. | Tất nhiên trận đánh đã kết thúc ở đó, nếu như những người da đỏ thật không vì thích cách làm của Peter mà đồng ý làm Những cậu bé đi lạc một lần. | Chữ "không thích" đứng liền dễ bị bé đọc thành họ KHÔNG thích cách của Peter, ngược với ý truyện và với câu ds0 của bài. Mức chắc: vừa (câu tối nghĩa, không phải dịch sai). |
| pp0903 | NHẮC: Đồng moidore và đồng tám là tiền vàng, tiền bạc ngày xưa. | Bỏ câu này trong lời nhắc. | Bài đã dịch thành "tiền vàng", "tiền bạc", không còn chữ moidore hay đồng tám nào. Chắc chắn. |
| pp1706 | NHẮC: "Đau lớn" là cảm giác nhức ở chân tay… | Sửa thành "Đau tuổi lớn" cho khớp chữ trong bài | Trong bài viết "những cơn đau tuổi lớn", không có chữ "đau lớn". Chắc. |
| pt15 | NHẮC: Thomasina Tittlemouse đọc là… | Chuyển sang pt16, để hiện ở đầu pt17. | Tên cô chuột chưa có trong bài pt15, đến pt17 mới xuất hiện. Chắc. |
| pt27 | Ta làm một bữa tiệc riêng nhé! | Thêm dấu ngoặc kép đóng ở cuối đoạn p2. | Đoạn p2 mở ngoặc kép mà không đóng, đoạn p3 lại mở tiếp. Đây là lối in tiếng Anh, có thể cố ý; bé dễ thấy lạ. Chắc vừa. |
| pt55 | Ba chú mèo con… (đây là Moppet)… (đây là Mittens) | Cân nhắc thống nhất cách gọi Moppet, Mittens: pt55, pt56 gọi "chú", pt57 gọi "hai cô". | Bản gốc hai con này là mèo cái. "Ba chú mèo" gọi chung cũng chấp nhận được. Chắc vừa. |
| pt41 | hái những búp xù đỏ trên bụi tầm xuân | Có thể ghi là "cục u xù đỏ" cho giống "cục u tròn trên lá sồi" ở pt40. | Theo trí nhớ, bản gốc là "robin's pin-cushions", tức u do ong gây ra trên cây tầm xuân, không phải búp. Chắc vừa, cần đối chiếu bản gốc. |
| tg06 | NHẮC: Perrault đọc là "Pe-rôn" | Perrault đọc là "Pe-rô" | Tên tiếng Pháp Perrault có đuôi -ault đọc là "ô", không có âm n (như Charles Perrault, thường ghi "Pe-rô"). Mức chắc: cao. |
| tg41 | Nó không còn cảm thấy gì nữa, dù rất khẽ, nó vẫn nghe được tiếng dùi cui nện lên thân mình. | Nó không còn cảm thấy gì nữa, dù vẫn nghe được, rất khẽ, tiếng dùi cui nện lên thân mình. | Chỗ đặt dấu phẩy và chữ "dù" làm câu khó hiểu, nghĩa không sai. Mức chắc: vừa, chỉ là câu chữ. |
| gr03 | Rồi tất cả cùng "hát". Be be, gâu gâu, meo meo, ò ó o! | Đổi "Be be" (tiếng dê, cừu) thành tiếng lừa kêu, ví dụ "Í o". | Bốn con là Lừa, Chó, Mèo, Gà Trống; bản Grimm viết con lừa hí (the donkey brayed). Chắc là "be be" không phải tiếng lừa; cách ghi tiếng lừa trong tiếng Việt thì tuỳ bố mẹ chọn. |
| tlcc01 | En-ri-cô, học sinh lớp bốn | học sinh lớp ba | Lời mở đầu và chương đầu bản tiếng Ý ghi "un alunno di terza", "terza elementare". Theo trí nhớ, khá chắc, chưa mở lại bản gốc. |
| tlcc03 | Giu-li-ô mười hai tuổi, học lớp năm | học lớp bốn | Bản tiếng Ý: "Faceva la quarta elementare". Theo trí nhớ, khá chắc, chưa mở lại bản gốc. |
| tlcc08 | ông thanh tra đến phát huy chương tháng | bỏ chữ "tháng" hoặc "huy chương tuần" | Ngay câu sau ông nói "Huy chương thứ hai, tuần này": hai chỗ không khớp. Bản tiếng Ý cũng là "questa settimana" (tuần này). Khá chắc. |
| tlcc11 | Bốn ngày bốn đêm trên dòng sông | Ba ngày bốn đêm | Bản tiếng Ý: "Tre giorni e quattro notti". Theo trí nhớ, mức vừa, cần đối chiếu bản gốc. |
| tlcc11 | quán có treo ngôi sao đỏ | quán có biển hình ngôi sao, đề "Ngôi sao nước Ý" | Bản tiếng Ý tên quán là "La stella d'Italia"; không nhớ có màu đỏ. Mức thấp, cần đối chiếu (câu vs3 của bài cũng gọi "quán ngôi sao đỏ"). |
| tme09 | nó vươn mình vằn một cái (hai chỗ: "vươn mình vằn một cái rồi biến vào rừng") | đối chiếu bản in: có thể là "vặn" | "Vằn một cái" lạ, nhưng lặp nhiều lần nên có thể đúng nguyên văn. Mức thấp. |
| tme07 | Người mẹ, ra sức chạy cho xa | đối chiếu bản in: có thể thừa dấu phẩy | Dấu phẩy tách chủ ngữ với vị ngữ. Mức thấp, có thể đúng nguyên văn. |
| tme11 | ánh lửa ửng hồng trên trán thằng Nhà trên má con Gạo | đối chiếu bản in: có thể thiếu dấu phẩy sau "thằng Nhà" | Câu sau có dấu phẩy ("trên trán của Nhà, trên má của Gạo"). Mức thấp. |
| tng03 | "Nhanh nhảu đoảng, thật thà hư": vội vàng, hấp tấp nên hỏng việc. | thêm vế sau: "nhanh nhảu quá dễ sơ suất, thật thà quá dễ hỏng việc" | Lời giải mới giảng vế "nhanh nhảu đoảng", chưa giảng "thật thà hư". Không sai với cách dùng trong bài. Mức thấp. |
| vn09 | Chợ Bến Thành cổng có đồng hồ bốn mặt, bên trong bán đủ thứ. | Đổi "đồng hồ bốn mặt" thành "tháp đồng hồ" (hoặc "đồng hồ ba mặt"). | Hai trang giới thiệu chợ (mia.vn, fptshop.com.vn) đều ghi tháp đồng hồ cửa Nam có 3 mặt. Khá chắc; chỉ nói "tháp đồng hồ" là an toàn nhất. Không câu hỏi nào dùng chi tiết này. |
| mua07 | Lá bàng vàng dần rồi rụng xuống sân. | Lá bàng đỏ dần rồi rụng xuống sân (nếu đổi thì sửa theo câu vs1 và lời giải: đáp án Đỏ). Hoặc đổi sang cây khác có lá vàng mùa thu. | Ở miền Bắc, lá bàng thường ngả đỏ, đỏ tía rồi rụng vào cuối thu, mùa đông. Lá bàng cũng có lúc vàng nên không sai hẳn. Mức chắc: khá chắc. |
| tx11 | Em rắc hạt tiêu lên một đĩa nước. | Em rắc tiêu xay lên một đĩa nước (các câu sau vẫn gọi hạt tiêu được). | Thí nghiệm này dùng tiêu xay. Bé rắc hạt tiêu nguyên thì có thể không thấy tiêu chạy dạt ra. Mức chắc: chắc. |
