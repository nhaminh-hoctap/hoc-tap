# Duet ghi chú: soát phiên âm, lưu ý đọc, lưu ý hiểu và cụm từ mới (31/12/2026)

Nhánh `duet/soat-phien-am`, tách từ `53194c2` (main mới nhất lúc bắt đầu, đã có pa.json). Chỉ sửa `pa.json`, `nl-the.json`, `cum.json`. Không thêm, xoá, đảo từ hay câu; khoá, số cột, câu tiếng Anh và cách ghi tệp giữ nguyên.

## Đã đọc hết

- pa.json: 4.223 từ.
- nl-the.json: 5.608 mục.
- cum.json: 429 cụm (các con 133, người lớn 296).

Máy kiểm thêm: số âm tiết, âm nhấn, âm cuối, đuôi -ed, -tion, ch, th trong lời ghi có khớp phiên âm không; phiên âm hai tệp có giống nhau không; trọng âm so với từ điển phát âm Anh-Mỹ CMU.

## Số chỗ đã sửa: 741

69 nặng (dạy sai âm, trọng âm, nghĩa, ngữ pháp), 396 vừa (dễ hiểu lầm, nói quá, thiếu lời nhắc giọng máy đọc khác), 276 nhẹ (câu chữ).

| Tệp | Số chỗ | Gồm |
|---|---|---|
| pa.json | 236 | lưu ý hiểu 126, lưu ý đọc 67, phiên âm 43 |
| nl-the.json | 487 | lưu ý hiểu 252, lưu ý đọc 124, phiên âm 39, nghĩa cụm 29, loại từ 28, cụm 15 |
| cum.json | 18 | nghĩa hiểu nhầm 17, câu dịch 1 |

Trong đó 157 chỗ ở nl-the.json là chép lời đã soát ở nhánh `duet/soat-tu-sau` sang, vì hai tệp dùng chung lưu ý hiểu và loại từ.

## Bên nhận cần làm

- Ba tệp dựng từ nguồn riêng. Phải chép ngược Bảng 1 về nguồn, không thì lần dựng sau mất bản sửa. Bảng 1 ghi trọn ô cũ và ô mới.
- nl-sau.json có phiên âm, loại từ, cụm, lưu ý hiểu của cùng từ. Các mục người lớn sửa thêm ở đây chưa có bên đó, vì việc này không được sửa nl-sau.json. Nên chép sang khi gộp. Phiên âm khác nhau cần xem trước: 1425, 2126, 2620, 3335, 3437, 3446, 3463, 3593, 3644, 3657, 3670, 3673, 3699, 3807, 4020, 4709, 4781, 5017, 5043, 5309.
- Mục nl5317 đến nl5608 chưa có lưu ý hiểu; em không viết thêm.
- Chưa mở thử trên trình duyệt và chưa nghe giọng máy thật. Lời "Máy đọc giọng Mỹ là…" ghi theo cách đọc Anh-Mỹ thông dụng, nên nghe thử vài từ.
- `python3 -I tools/hoctap.py kiemtra` đạt trước mỗi commit. Lúc đẩy nhánh, main có bản 0390 mới hơn nhưng không đổi ba tệp này.

## Bảng 2: chỗ chưa chắc, để bố mẹ quyết (chưa sửa)

| Số | Mục | Đang viết | Đề nghị | Vì sao |
|---|---|---|---|---|
| 1 | Cụm nhiều từ ở pa.json, nl-the.json (gần 800 và hơn 100 mục) | Phiên âm ghép từng từ, chưa ghi trọng âm của cả cụm | Thêm dấu nhấn chính cho từng cụm, làm một đợt riêng | Âm không sai, nhưng không cho biết nhấn vào chữ nào. Em chỉ thêm trọng âm ở các cụm có cả trong hai tệp. |
| 2 | at home, at school, at the weekend, at night, at least, at most, at first, at last (pa.json) | at ghi /æt/ | /ət/ | Trong cụm, at thường đọc nhẹ là /ət/. Cả nhóm đang ghi giống nhau nên cần đổi cùng lúc. |
| 3 | drawer (pa.json, nl4758) | /ˈdrɔːə(r)/, 2 âm tiết | /drɔː(r)/, 1 âm tiết | Từ điển lớn ghi một âm tiết cho nghĩa ngăn kéo, bản hai âm tiết ít gặp hơn. |
| 4 | tear (nl1425) | Phiên âm /tɪə(r)/, nghĩa "xé, rách; nước mắt" | Ghi cả hai: /tɪə(r)/ và /teə(r)/, hoặc chỉ dạy một nghĩa | Một ô phiên âm không đủ cho hai nghĩa. Lưu ý hiểu đã nói rõ hai cách đọc. |
| 5 | present, record, object, content, conduct, export, import, increase, decrease, permit, protest, transport, suspect, extract, estimate, graduate, separate (nl-the.json) | Lưu ý đọc chỉ nói một cách nhấn | Chép lời ghi hai cách đọc của pa.json sang | Không sai, nhưng dòng của các con nói rõ hơn. Phần lớn đã có ở lưu ý hiểu. |
| 6 | instead (words.json, nl600) | nghĩa "thay vì" | "thay vào đó" | instead đứng một mình là thay vào đó; instead of mới là thay vì. Ngoài ba tệp được sửa. |
| 7 | mittens (words.json) | nghĩa "găng tay hở ngón" | "găng tay liền ngón" | mittens trùm kín bốn ngón; hở ngón là fingerless gloves. |
| 8 | electric cooker (words.json) | nghĩa "nồi điện" | "bếp điện" | Nồi cơm điện là rice cooker. |
| 9 | motorbike (words.json) | nghĩa có ghi "cách nói ngắn của motorcycle" | "xe máy" | motorbike là cách nói của người Anh, không phải viết ngắn. |
| 10 | cast (nl1675) | nghĩa "diễn viên, ném" | "dàn diễn viên, ném" | cast là cả dàn diễn viên. |
| 11 | hopefully (nl2662) | cụm smile hopefully | cụm khác đúng nghĩa "hy vọng là" | Nghĩa đang dạy là "hy vọng là", cụm lại dùng nghĩa "đầy hy vọng". |
| 12 | reckon (nl2700) | cụm a force to be reckoned with | I reckon so = tôi nghĩ vậy | Nghĩa đang dạy là "cho rằng", cụm là thành ngữ nghĩa khác. |
| 13 | steamed (nl3528) | steamed rice = cơm hấp | cơm trắng | Trong thực đơn, steamed rice là cơm trắng; nhưng "cơm hấp" khớp nghĩa "hấp" đang dạy. |
| 14 | particle (nl4325) | nghĩa "hạt, phân tử nhỏ" | "hạt, mảnh rất nhỏ" | Phân tử là molecule (nl4386), dễ lẫn. |
| 15 | wear out (cum.json nl224) | nghĩa "làm mòn, kiệt sức" | "làm mòn, làm kiệt sức" | wear out là làm ai kiệt sức; kiệt sức là worn out. Ô nghĩa phải khớp words-nl.json nên chưa sửa. |
| 16 | get better (cum.json tre53, câu 2) | I get better at English. | I get better at English every day. | Câu trơ hơi gượng; đổi câu thì phải xem lại giọng đọc. |
| 17 | cum.json tre50, nl51, nl77, nl91, nl181, nl207, nl216 | Dòng "Đừng hiểu nhầm là": chạy ra khỏi, nhìn vào trong… | Đổi lời dẫn thành "Ở đây không phải là" | Nghĩa đen ấy vẫn dùng được ở câu khác, nên chữ "đừng hiểu nhầm" hơi quá. Lời dẫn nằm trong mã trang. |

## Bảng 1: chỗ đã sửa

pa.json: khoá là từ. nl-the.json: số là mã mục (đếm từ 1). cum.json: số là vị trí trong danh sách `tre` hoặc `nl` (đếm từ 0).

### pa.json (236)

| Từ | Ô | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|---|
| white | lưu ý hiểu | Đừng bỏ quên âm gió /w/ ở đầu ("white" /waɪt/), tránh đọc giống "why" hay "wide". | Đọc rõ âm cuối /t/ ("white" /waɪt/), tránh đọc giống "why" hay "wide". | why, wide cũng có /w/; khác nhau ở âm cuối, và /w/ không phải âm gió | vừa |
| cat | lưu ý hiểu | Nguyên âm là /æ/ bẹt (/ˈkæt/), không đọc thành /e/ như "ket". | Nguyên âm là /æ/ bẹt (/kæt/), không đọc thành /e/ như "ket". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| monkey | lưu ý hiểu | Số nhiều thêm -s: monkeys; đọc /ˈmʌŋki/ | Số nhiều chỉ thêm -s: "monkeys", đọc /ˈmʌŋkiz/ | lời cũ dễ hiểu là monkeys đọc /ˈmʌŋki/ | nhẹ |
| squirrel | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈskwɜːrəl/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| strawberry | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈstrɔːberi/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| avocado | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Có 4 âm tiết, nhấn âm thứ ba | giọng Mỹ là /ˌævəˈkɑːdoʊ/, giữ /ɑː/, không thành /æ/ | nặng |
| cantaloupe | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkæntələʊp/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| ear | lưu ý hiểu | Phát âm /ˈɪə/ có âm nguyên âm đôi, khác với "year" /jɪə/ có âm /j/. | Phát âm /ɪə/ có âm nguyên âm đôi, khác với "year" /jɪə/ có âm /j/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| nose | lưu ý hiểu | Nguyên âm đôi /əʊ/ (/ˈnəʊz/), cụm "blow your nose" nghĩa là xì mũi. | Nguyên âm đôi /əʊ/ (/nəʊz/), cụm "blow your nose" nghĩa là xì mũi. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| lip | lưu ý hiểu | Nguyên âm ngắn /ɪ/ (/ˈlɪp/), khác với /iː/ dài trong "leap" (nhảy vọt). | Nguyên âm ngắn /ɪ/ (/lɪp/), khác với /iː/ dài trong "leap" (nhảy vọt). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| family | lưu ý hiểu | Từ "family" có 3 âm tiết /ˈfæməli/, nhiều người đọc nhầm thành 2 âm tiết. | Đọc rõ là 3 âm tiết /ˈfæməli/; đọc nhanh 2 âm tiết /ˈfæmli/ cũng đúng. | đọc 2 âm tiết không phải lỗi, từ điển có ghi | vừa |
| grandfather | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Chữ d không đọc. Có 3 âm tiết, nhấn âm đầu | giọng Mỹ vẫn đọc father là /ˈfɑːðər/, không có /æ/ ở âm này; ghi như grandmother | nặng |
| dress | lưu ý hiểu | Số nhiều thêm "-es" thành "dresses"; mặc quần áo là "get dressed" (không "dress"). | Số nhiều thêm "-es" thành "dresses"; mặc quần áo là "get dressed", không nói "get dress". | động từ dress (mặc đồ) vẫn đúng; ghi như dòng người lớn | vừa |
| egg | lưu ý hiểu | Món trứng bác luôn dùng dạng số nhiều "scrambled eggs", không dùng số ít. | Món trứng bác thường gọi là "scrambled eggs"; người Anh cũng nói "scrambled egg" (không đếm được). | scrambled egg vẫn đúng; ghi như dòng người lớn | vừa |
| ice cream | phiên âm | aɪs kriːm | ˌaɪs ˈkriːm | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| ball | lưu ý hiểu | Phát âm nguyên âm dài /ɔː/, tránh đọc ngắn giống "bowl" (/bəʊl/). | Đọc nguyên âm dài /ɔː/, tránh nhầm với "bowl" (cái bát) đọc là /bəʊl/. | bowl là nguyên âm đôi, không phải đọc ngắn | vừa |
| pool | lưu ý hiểu | Nguyên âm là /uː/ dài (/ˈpuːl/), khác với /ʊ/ ngắn trong "pull" (kéo). | Nguyên âm là /uː/ dài (/puːl/), khác với /ʊ/ ngắn trong "pull" (kéo). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| bus stop | phiên âm | bʌs stɒp | ˈbʌs stɒp | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| clean | lưu ý hiểu | Dùng "clean the room" (dọn phòng), không nói "clean the room's floor" rườm rà. | Phân biệt "clean" (làm cho sạch) với "tidy" (dọn cho gọn gàng, ngăn nắp). | clean the floor vẫn nói bình thường; cho khớp dòng người lớn đã soát | vừa |
| next to | phiên âm | nekst tuː | ˈnekst tuː | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| calendar | lưu ý hiểu | Chú ý chính tả kết thúc bằng "-ar", không viết "-er" như "calendar" | Chú ý chính tả kết thúc bằng "-ar", không viết "-er" (sai: "calender") | ví dụ sai lại viết đúng chính tả, tự mâu thuẫn | nặng |
| branch | lưu ý hiểu | Nguyên âm giọng Anh là /ɑː/ dài (/ˈbrɑːntʃ/), số nhiều thêm "-es": "branches". | Nguyên âm giọng Anh là /ɑː/ dài (/brɑːntʃ/), số nhiều thêm "-es": "branches". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| seed | lưu ý hiểu | Nguyên âm dài /iː/ (/ˈsiːd/), không nhầm với "sit" /sɪt/. | Nguyên âm dài /iː/ (/siːd/), không nhầm với "sit" /sɪt/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| climb | lưu ý hiểu | Chữ "b" cuối từ là âm câm, đọc là /ˈklaɪm/, không đọc /klaɪmb/. | Chữ "b" cuối từ là âm câm, đọc là /klaɪm/, không đọc /klaɪmb/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| weekend | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈwiːkend/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| near | lưu ý hiểu | "Near" đi trực tiếp với địa điểm ("near the station"), không dùng "near to the station". | "Near" đi trực tiếp với địa điểm ("near the station"), không dùng "near from the station". | near to vẫn đúng ở Anh-Anh; ghi như dòng người lớn | vừa |
| thick | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθɪk/), không đọc thành /t/ như "tick" (dấu tích). | Âm đầu là /θ/ vô thanh (/θɪk/), không đọc thành /t/ như "tick" (dấu tích). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| thin | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθɪn/), không đọc thành /t/ như "tin" (thiếc). | Âm đầu là /θ/ vô thanh (/θɪn/), không đọc thành /t/ như "tin" (thiếc). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| nice to meet you | phiên âm | naɪs tə miːt juː | ˌnaɪs tə ˈmiːt juː | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| calf | lưu ý đọc | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/ | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | giọng Mỹ đọc /æ/, thiếu lời so giọng như half, class | vừa |
| hill | lưu ý hiểu | Nguyên âm là /ɪ/ ngắn (/ˈhɪl/), không đọc dài thành /hiːl/ như "heel" (gót chân). | Nguyên âm là /ɪ/ ngắn (/hɪl/), không đọc dài thành /hiːl/ như "heel" (gót chân). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| hamburger | lưu ý hiểu | Hamburger là danh từ đếm được, cần a hoặc an thích hợp khi ở số ít. | Hamburger là danh từ đếm được, số ít cần mạo từ a (a hamburger). | hamburger không bao giờ đi với an | nhẹ |
| bottle | lưu ý hiểu | Âm cuối là âm tiết /tl/ (/ˈbɒtl/), không đọc thành /ˈbɒt-tồ/. | Âm cuối là âm tiết /tl/ (/ˈbɒtl/), không đọc thành /bɒt-tồ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| sentence | lưu ý hiểu | Đọc 2 âm tiết /ˈsentəns/, nuốt âm giữa; "sentence" vừa là câu văn vừa là bản án. | Đọc 2 âm tiết /ˈsentəns/; "sentence" vừa là câu văn vừa là bản án. | từ có 2 âm tiết, không có âm giữa để nuốt | vừa |
| question | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 2 âm tiết, nhấn âm đầu | Đuôi -tion đọc là /tʃən/. Có 2 âm tiết, nhấn âm đầu | question đọc /ˈkwestʃən/, đuôi là /tʃən/ chứ không phải /ʃn/ | nặng |
| student | lưu ý hiểu | Anh-Anh dùng "pupil" cho học sinh phổ thông, còn "student" cho sinh viên đại học. | Student gọi chung học sinh, sinh viên; người Anh thường gọi học sinh tiểu học là "pupil". | lời cũ bảo student chỉ là sinh viên, trái nghĩa học sinh app dạy | vừa |
| without | lưu ý hiểu | Sau giới từ "without" luôn dùng V-ing ("left without saying goodbye"), không dùng "to V". | Sau "without" dùng danh từ hoặc V-ing ("left without saying goodbye"), không dùng "to V". | nói luôn V-ing là sai: without doubt, without water | vừa |
| princess | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nhấn âm đầu: /ˈprɪnses/ | lời ghi nhấn âm hai nhưng máy nhấn âm đầu | vừa |
| ticket | lưu ý hiểu | Dùng "book a ticket" hoặc "buy a ticket", không dùng "order a ticket". | Dùng "book a ticket" (đặt vé) hoặc "buy a ticket" (mua vé), không dùng "do a ticket". | order tickets vẫn dùng; khớp dòng người lớn đã sửa | vừa |
| street food | phiên âm | striːt fuːd | ˈstriːt fuːd | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| take off | phiên âm | teɪk‿ɒf | ˌteɪk‿ˈɒf | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| water the plants | phiên âm | ˈwɔːtə(r) ðə plænts | ˈwɔːtə(r) ðə plɑːnts | plants ghi giọng Mỹ, các dòng plant khác ghi /plɑːnt/ | vừa |
| world | lưu ý hiểu | Luôn dùng mạo từ "the" trước "world" ("around the world", không nói "around world"). | Nói về thế giới này thì dùng "the world" ("around the world", không nói "around world"). | không phải luôn có the: world peace, a better world | vừa |
| east | lưu ý hiểu | Dùng "in the east" (chỉ hướng/vùng), tính từ trước danh từ dùng "eastern". | Ở phía đông là "in the east". Trước danh từ dùng "eastern" hoặc "east" ("the east coast"). | east vẫn đứng trước danh từ | vừa |
| palace | lưu ý hiểu | Chú ý âm cuối /ɪs/ (/ˈpæləs/), không đọc là /eɪs/ | Chú ý âm cuối /əs/ (/ˈpæləs/), không đọc là /eɪs/ | ghi /ɪs/ trái với chính phiên âm | vừa |
| sandcastle | lưu ý đọc | Chữ t không đọc. Có 3 âm tiết, nhấn âm đầu | Chữ t không đọc. Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | thiếu lời so giọng, dòng castle đã có | vừa |
| weather forecast | phiên âm | ˈweðə(r) ˈfɔːkɑːst | ˈweðə fɔːkɑːst | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| degree | lưu ý hiểu | Có bằng gì dùng "a degree in + ngành học" (a degree in law), không dùng "of". | Nói nhiệt độ từ hai độ trở lên thì thêm s: "30 degrees". Degree còn nghĩa là bằng đại học. | app dạy nghĩa "độ" mà lời chỉ nói về bằng cấp | vừa |
| half | lưu ý đọc | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/ | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | thiếu lời so giọng như class, last, bath | vừa |
| twice | lưu ý hiểu | Nói "twice a week", không nói "two times a week" trong văn chuẩn. | Thường nói "twice a week"; "two times a week" ít trang trọng hơn. | two times a week không sai; khớp dòng người lớn đã sửa | nhẹ |
| well done | phiên âm | wel dʌn | ˌwel ˈdʌn | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| well done | lưu ý hiểu | Dùng well-done trước danh từ, well done sau động từ khi nói độ chín. | Well done là lời khen "làm tốt lắm". Nói về món thịt thì well done nghĩa là chín kỹ. | app dạy lời khen mà lời chỉ nói độ chín của thịt | vừa |
| each | lưu ý hiểu | Each đứng trước danh từ số ít; each of đứng trước danh từ số nhiều. | Each đứng trước danh từ số ít (each student); each of đi với the, my… và danh từ số nhiều (each of the students). | thiếu the/my dễ nói sai "each of students" | nhẹ |
| eggplant | phiên âm | ˈeɡplænt | ˈeɡplɑːnt | ghi giọng Mỹ, Anh-Anh là /ˈeɡplɑːnt/ (giống plant) | vừa |
| eggplant | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | đi kèm phiên âm Anh-Anh | vừa |
| cream | lưu ý hiểu | Kem sữa hoặc kem bôi da đều không đếm được; dùng "a tube/tub of cream". | Kem sữa không đếm được: nói "some cream", không nói "a cream"; kem bôi da thì có thể đếm ("a skin cream"). | kem bôi vẫn đếm được; khớp dòng người lớn đã sửa | vừa |
| chewing gum | phiên âm | tʃˈjuːɪŋ ɡʌm | ˈtʃuːɪŋ ɡʌm | dấu nhấn nằm giữa âm /tʃ/ và thừa /j/ | nặng |
| recipe | lưu ý hiểu | Đếm được; phát âm /ˈresəpi/, không đọc thành /rɪˈsiːp/ như "receipt" | Đếm được; phát âm /ˈresəpi/ (3 âm tiết), không nhầm với "receipt" /rɪˈsiːt/ (biên lai) | receipt đọc /rɪˈsiːt/, không phải /rɪˈsiːp/ | nặng |
| dictionary | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi; phiên âm ghi /ʃən/ | nhẹ |
| dictionary | lưu ý hiểu | Đếm được, số nhiều là "dictionaries"; dùng giới từ "in" ("look up in a dictionary"). | Đếm được, số nhiều là "dictionaries"; dùng giới từ "in" ("look a word up in a dictionary"). | câu mẫu thiếu tân ngữ của look up | nhẹ |
| headteacher | phiên âm | ˈhedtiːtʃə(r) | ˌhedˈtiːtʃə(r) | từ điển Anh-Anh nhấn vào teach | vừa |
| headteacher | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm thứ hai | theo phiên âm mới | vừa |
| dive | lưu ý hiểu | Quá khứ phân từ là "dived" (hoặc "dove" trong Anh-Mỹ); có nghĩa bóng "lao xuống/giảm mạnh" | Quá khứ là "dived" (Anh-Mỹ còn dùng "dove"), quá khứ phân từ là "dived"; có nghĩa bóng "lao xuống/giảm mạnh" | dove không phải quá khứ phân từ | vừa |
| surf | lưu ý hiểu | Lướt sóng là "surf the waves", không dùng "surf to" khi lướt mạng | Đi lướt sóng là "go surfing" hoặc "surf the waves"; lướt mạng là "surf the Internet". | lời cũ rối, trộn hai nghĩa | vừa |
| guitar | lưu ý hiểu | Dùng mạo từ "the" khi nói chơi nhạc cụ: "play the guitar", không bỏ "the". | Thường nói "play the guitar"; Anh-Mỹ cũng hay bỏ "the": "play guitar". | Anh-Mỹ vẫn nói play guitar | nhẹ |
| piano | lưu ý hiểu | Luôn có "the" khi nói chơi nhạc cụ ("play the piano"), không bỏ "the". | Thường có "the" khi nói chơi nhạc cụ ("play the piano"); Anh-Mỹ có khi bỏ "the". | không phải luôn có the | nhẹ |
| lantern | phiên âm | ˈlɑːntən | ˈlæntən | Anh-Anh đọc /ˈlæntən/, không phải /ɑː/ | nặng |
| lantern | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Có 2 âm tiết, nhấn âm đầu | Anh và Mỹ đều đọc /æ/, bỏ lời so giọng | nặng |
| celebrate | lưu ý hiểu | Không dùng "celebrate" cho người (nói "congratulate someone", không "celebrate someone"). | Celebrate là ăn mừng một dịp ("celebrate a birthday"). Chúc mừng ai thì dùng "congratulate someone on something". | celebrate someone vẫn có; cho khớp dòng người lớn | vừa |
| card | lưu ý hiểu | Trả bằng thẻ dùng "pay by card" (không có "the"), không dùng "pay with card". | Trả bằng thẻ dùng "pay by card" (không có "the") hoặc "pay with a card". | pay with a card vẫn đúng | vừa |
| moustache | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈmʌstæʃ/, nhấn âm đầu | giọng Mỹ đổi cả trọng âm và âm đầu, không chỉ đổi /ɑː/ | nặng |
| plastic | lưu ý hiểu | Không nhầm "plastic surgery" là phẫu thuật thẩm mỹ, không phải phẫu thuật nhựa. | "Plastic surgery" là phẫu thuật thẩm mỹ (tạo hình), không phải "phẫu thuật nhựa". | câu cũ lủng củng, đọc thành nghĩa ngược | vừa |
| bath | lưu ý hiểu | Phân biệt danh từ "bath" /ˈbɑːθ/ (tắm bồn) và động từ "bathe" /ˈbeɪð/ (tắm biển/rửa). | Phân biệt danh từ "bath" /bɑːθ/ (tắm bồn) và động từ "bathe" /beɪð/ (tắm biển/rửa). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| vitamin | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈvaɪtəmɪn/ | Anh và Mỹ đọc khác hẳn mà chưa ghi | vừa |
| born | lưu ý hiểu | Luôn dùng thì quá khứ "was/were born" khi nói về việc ai đó được sinh ra | Nói ai sinh khi nào, ở đâu thì dùng "was/were born" ("I was born in Hanoi"), không nói "I born". | không phải luôn quá khứ: babies are born every day | vừa |
| repair | lưu ý hiểu | Dùng cụm "under repair" (đang được sửa chữa), không dùng "in repair". | Dùng cụm "under repair" (đang được sửa chữa), không nói "in repair" với nghĩa này. | in repair vẫn có (in good repair) | nhẹ |
| environment | lưu ý hiểu | Chú ý chữ "n" câm ở giữa (environ-ment), hay viết thiếu thành "enviroment". | Chú ý chữ "n" ở giữa (environ-ment), hay đọc lướt nên viết thiếu thành "enviroment". | chữ n không câm, phiên âm có /n/ | nặng |
| solar | lưu ý hiểu | Luôn đi với các danh từ như "power", "energy", "panel", "system" | Hay đi trước các danh từ như "power", "energy", "panel", "system" | không phải luôn: solar eclipse, solar heating | nhẹ |
| flood | lưu ý hiểu | Chữ "oo" đọc là /ʌ/ như "blood" (/ˈflʌd/), không đọc là /uː/. | Chữ "oo" đọc là /ʌ/ như "blood" (/flʌd/), không đọc là /uː/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| donate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nhấn âm đầu: /ˈdəʊneɪt/ | lời ghi nhấn âm hai nhưng máy nhấn âm đầu | vừa |
| mobile phone | lưu ý đọc | (để trống) | Máy đọc giọng Mỹ: mobile là /ˈməʊbl/ | Anh và Mỹ đọc khác hẳn | nhẹ |
| rush hour | phiên âm | rʌʃ‿ˈaʊə(r) | ˈrʌʃ‿aʊə(r) | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| zebra crossing | lưu ý đọc | (để trống) | Máy đọc giọng Mỹ: zebra là /ˈziːbrə/ | dòng zebra đã ghi, dòng này thiếu | nhẹ |
| seat belt | phiên âm | siːt belt | ˈsiːt belt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| police station | phiên âm | pəˈliːs ˈsteɪʃən | pəˈliːs steɪʃn | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| rule | lưu ý hiểu | Dùng "follow/obey the rules" (tuân thủ quy tắc), không nói "keep the rules" ở nghĩa này. | Dùng "follow/obey the rules" (tuân thủ quy tắc), không nói "do the rules". | keep the rules vẫn đúng | vừa |
| tour guide | phiên âm | tʊə(r) ɡaɪd | ˈtʊə ɡaɪd | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| tour guide | lưu ý hiểu | Không nói "tourist guide" mà chuẩn tự nhiên là "tour guide". | "Tour guide" là cách gọi phổ biến nhất; "tourist guide" cũng có nhưng ít gặp hơn. | tourist guide là từ có thật | vừa |
| sightseeing | lưu ý hiểu | Dùng cụm "go sightseeing", không nói "go to sightseeing" hay "do sightseeing". | Dùng cụm "go sightseeing" hoặc "do some sightseeing", không nói "go to sightseeing". | do some sightseeing rất phổ biến | vừa |
| traditional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi; phiên âm ghi /ʃən/ | nhẹ |
| sore throat | phiên âm | sɔː(r) θrəʊt | ˌsɔː ˈθrəʊt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| worried | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 2 âm tiết, nhấn âm đầu | Đuôi -ied ở đây đọc là /ɪd/. Có 2 âm tiết, nhấn âm đầu | worry + ed: -ed chỉ đọc /d/, /ɪ/ là của chữ y đổi thành i | vừa |
| nervous | lưu ý hiểu | Đi với giới từ "about" hoặc "of" (nervous about speaking), không dùng "nervous for". | Đi với giới từ "about" hoặc "of" (nervous about speaking); "nervous for someone" là lo thay cho ai. | nervous for someone vẫn đúng | vừa |
| calm | lưu ý hiểu | Chữ "l" là âm câm, đọc là /ˈkɑːm/, không đọc thành /kɑːlm/. | Chữ "l" là âm câm, đọc là /kɑːm/, không đọc thành /kɑːlm/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| fear | lưu ý hiểu | Sợ cái gì dùng "fear of something", không dùng "fear about". | Sợ cái gì dùng "fear of something", không dùng "fear from something". | fears about vẫn dùng được; theo lời người lớn đã sửa | vừa |
| relationship | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | relationship không kết thúc bằng -tion | nhẹ |
| secret | lưu ý hiểu | Dùng "keep a secret" (giữ bí mật), không dùng "hold a secret". | Dùng "keep a secret" (giữ bí mật), không dùng "save a secret". | hold a secret vẫn có dùng; theo lời người lớn đã sửa | nhẹ |
| invitation | lưu ý hiểu | Dùng giới từ "to" ("an invitation to a party"), không dùng "invitation for". | Dùng giới từ "to" khi nói mời dự sự kiện ("an invitation to a party"), không dùng "at" hay "of". | invitation for (dinner, coffee) vẫn đúng; theo lời người lớn đã sửa | vừa |
| knowledge | lưu ý hiểu | "Knowledge" là danh từ không đếm được, không thêm "s" hay dùng "a". | "Knowledge" không đếm được, không thêm "s"; chỉ dùng "a" khi có tính từ và "of" ("a good knowledge of English"). | a good knowledge of vẫn đúng | vừa |
| talent | lưu ý hiểu | Đi với giới từ "for" ("a talent for painting"), không dùng "talent in". | Thường đi với giới từ "for" ("a talent for painting"), không dùng "a talent to painting". | talent in vẫn có dùng; theo lời người lớn đã sửa | nhẹ |
| presentation | lưu ý hiểu | Nói "give a presentation" hoặc "make a presentation", không nói "do". | Nói "give a presentation" hoặc "make a presentation" (thuyết trình), không nói "say a presentation". | do a presentation vẫn dùng ở Anh; theo lời người lớn đã sửa | vừa |
| progress | lưu ý đọc | Nghĩa "sự tiến bộ" nhấn âm đầu | Nghĩa "sự tiến bộ" nhấn âm đầu. Máy đọc giọng Mỹ là /ˈprɑːɡres/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| creative | lưu ý hiểu | Trọng âm rơi vào âm hai /kriˈeɪtɪv/, khác với "create" /kriˈeɪt/. | Trọng âm rơi vào âm hai /kriˈeɪtɪv/, giống động từ "create" /kriˈeɪt/. | create cũng nhấn âm hai, không khác | nặng |
| universe | lưu ý hiểu | Luôn đi với mạo từ "the" ("the universe") và bắt đầu bằng phụ âm /j/ nên dùng "a". | Thường đi với "the" ("the universe"); bắt đầu bằng âm /j/ nên dùng "a universe", không dùng "an". | vừa nói luôn đi với the vừa bảo dùng a; theo lời người lớn đã sửa | vừa |
| satellite | lưu ý hiểu | Chú ý chính tả: một chữ "t" và hai chữ "l" (satellite). | Chú ý chính tả: một chữ "t" sau "sa", rồi hai chữ "l" ("sa-t-e-ll-ite"). | satellite có hai chữ t, lời cũ nói một | vừa |
| measure | lưu ý hiểu | Measure là động từ đo lường, measurement là danh từ chỉ phép đo. | Measure là đo lường (động từ) hoặc biện pháp (danh từ); measurement là phép đo, số đo. | measure cũng là danh từ; cho khớp dòng người lớn đã soát | vừa |
| kilometre | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /kɪˈlɑːmɪtər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| plus | lưu ý hiểu | Trong văn nói trang trọng, dùng "and" thay vì "plus" để nối hai mệnh đề. | Trong văn viết trang trọng, dùng "and" thay vì "plus" để nối hai mệnh đề. | phải là văn viết trang trọng; theo lời người lớn đã sửa | vừa |
| pair | lưu ý hiểu | Đồ vật gồm hai phần đối xứng (shoes, jeans, scissors) luôn đi với "a pair of". | Muốn đếm đồ gồm hai phần (shoes, jeans, scissors), dùng "a pair of", không nói "a jeans". | không phải luôn đi với a pair of (my shoes, these jeans) | vừa |
| root | lưu ý hiểu | Đồng âm với "route" (tuyến đường) trong Anh-Mỹ; Anh-Anh "route" đọc là /ruːt/ giống hệt. | Đồng âm với "route" (tuyến đường) trong Anh-Anh, đều đọc /ruːt/; ở Mỹ có người đọc "route" là /raʊt/. | lời cũ tự mâu thuẫn về Anh-Anh, Anh-Mỹ; theo lời người lớn đã sửa | vừa |
| national | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | national không kết thúc bằng -tion | nhẹ |
| general | lưu ý hiểu | Từ "general" thường đọc 3 âm tiết /ˈdʒenrəl/, không đọc 4 âm tiết. | Từ "general" thường đọc 2 âm tiết /ˈdʒenrəl/, đọc chậm rõ là 3 âm tiết /ˈdʒenərəl/. | /ˈdʒenrəl/ chỉ có 2 âm tiết; theo lời người lớn đã sửa | nặng |
| pasta | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈpɑːstə/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| zebu | phiên âm | ˈzebuː | ˈziːbuː | từ điển ghi /ˈziːbuː/, âm iː dài, không phải /e/ | nặng |
| cover | lưu ý hiểu | Dùng "be covered with/in" (được phủ đầy bởi), không dùng "covered by" cho tuyết/bụi. | Dùng "be covered with/in" (được phủ đầy bởi), không dùng "be covered of". | covered by snow vẫn đúng; theo lời người lớn đã sửa | vừa |
| figure | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈfɪɡjər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| nearly | lưu ý hiểu | Không dùng "nearly" trước danh từ số ít có mạo từ; hãy dùng "almost a...". | "Nearly" nghĩa là gần như, suýt; nói về khoảng cách ở gần thì dùng "near", không dùng "nearly". | nearly a year vẫn đúng; theo lời người lớn đã sửa | nặng |
| mobile | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈməʊbl/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| adult | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ thường nhấn âm hai: /əˈdʌlt/ | giọng Mỹ nhấn khác lời ghi | vừa |
| lucky | lưu ý hiểu | Nguyên âm ngắn /ʌ/ (/ˈlʌki/), không đọc thành /uː/ như "look". | Nguyên âm ngắn /ʌ/ (/ˈlʌki/), không đọc thành /ʊ/ như "look". | look đọc /ʊ/, không phải /uː/; theo lời người lớn đã sửa | nặng |
| guard | lưu ý hiểu | Chữ "u" là âm câm, đọc là /ˈɡɑːd/, không đọc thành /ɡwɑːd/. | Chữ "u" là âm câm, đọc là /ɡɑːd/, không đọc thành /ɡwɑːd/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| cycle | lưu ý hiểu | Danh từ chỉ người đi xe đạp là "cyclist" (/ˈsaɪklɪst/), không dùng "cycler". | Danh từ chỉ người đi xe đạp là "cyclist" (/ˈsaɪklɪst/), hiếm khi dùng "cycler". | cycler hiếm chứ không phải không có; theo lời người lớn đã sửa | nhẹ |
| row | lưu ý hiểu | Đọc /ˈrəʊ/ khi là "hàng / chèo thuyền", khác /raʊ/ khi nghĩa là "cãi vã". | Đọc /rəʊ/ khi là "hàng / chèo thuyền", khác /raʊ/ khi nghĩa là "cãi vã". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| excuse me | phiên âm | ɪkˈskjuːs miː | ɪkˈskjuːz miː | đuôi se của excuse (động từ) đọc /z/ | nặng |
| blind | lưu ý hiểu | Nguyên âm "i" đọc là /aɪ/ (/ˈblaɪnd/), không đọc là /ɪ/. | Nguyên âm "i" đọc là /aɪ/ (/blaɪnd/), không đọc là /ɪ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| paint | lưu ý hiểu | Paint là vẽ, sơn bằng màu nước. Vẽ bằng bút là draw | Paint là vẽ hoặc sơn bằng cọ và màu. Vẽ bằng bút là draw | paint không chỉ dùng màu nước | nhẹ |
| wheel | lưu ý hiểu | Chữ "h" là âm câm, đọc là /ˈwiːl/, cụm "behind the wheel" nghĩa là đang lái xe. | Chữ "h" là âm câm, đọc là /wiːl/, cụm "behind the wheel" nghĩa là đang lái xe. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| colouring book | phiên âm | ˈkʌlɜːrɪŋ bʊk | ˈkʌlərɪŋ bʊk | colouring đọc /ˈkʌlərɪŋ/, không có /ɜː/ | vừa |
| mystery | lưu ý hiểu | Đọc là /ˈmɪstri/ (hai âm tiết chính, nuốt âm "e" ở giữa), không đọc ba âm tiết. | Thường đọc 2 âm tiết /ˈmɪstri/ (nuốt âm "e" ở giữa), đọc rõ là 3 âm tiết /ˈmɪstəri/. | đọc ba âm tiết vẫn đúng, máy giọng Mỹ cũng đọc ba | vừa |
| ceremony | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈserəməʊni/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| ordinary | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈɔːrdneri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| entrance | lưu ý hiểu | Đi với giới từ "to" (entrance to the building), tránh dùng "entrance of". | Thường đi với giới từ "to" (entrance to the building); đừng nhầm với động từ "enter" (đi vào). | entrance of vẫn có dùng; theo lời người lớn đã sửa | nhẹ |
| knock | lưu ý đọc | Chữ k không đọc. Nhớ đọc rõ âm cuối /k/ | Chữ k đầu từ không đọc. Nhớ đọc rõ âm cuối /k/ | từ có hai chữ ấy, chữ kia vẫn đọc | vừa |
| café | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /kæˈfeɪ/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| alarm | lưu ý hiểu | Không dùng "alarm" một mình cho đồng hồ báo thức; phải nói "alarm clock". | Đặt báo thức nói "set an alarm"; còn chiếc đồng hồ báo thức là "alarm clock". | set an alarm vẫn đúng; theo lời người lớn đã sửa | nặng |
| petrol station | phiên âm | ˈpetrəl ˈsteɪʃən | ˈpetrəl steɪʃn | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| exam | lưu ý hiểu | Dùng "take/sit an exam" (đi thi), không dùng "make an exam" hay "do an exam". | Dùng "take/sit/do an exam" (dự thi), không dùng "make an exam". | do an exam vẫn đúng ở Anh; theo lời người lớn đã sửa | vừa |
| translate | lưu ý hiểu | Dùng "translate from X into Y", không dùng giới từ "to" (translate to). | Dùng "translate from X into Y"; "translate to" cũng gặp nhưng "into" là cách dùng chuẩn. | translate to vẫn gặp; theo lời người lớn đã sửa | vừa |
| zookeeper | phiên âm | ˈzʊkiːpə(r) | ˈzuːkiːpə(r) | zoo đọc /zuː/, không phải /zʊ/ | nặng |
| host | lưu ý hiểu | Phát âm nguyên âm đôi /əʊ/ (/ˈhəʊst/), không đọc thành /hɒt/ hay /hɔːst/. | Phát âm nguyên âm đôi /əʊ/ (/həʊst/), không đọc thành /hɒt/ hay /hɔːst/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| appreciate | lưu ý hiểu | Theo sau là danh từ/V-ing ("I appreciate your help"), không dùng "appreciate you". | Theo sau là danh từ hoặc V-ing ("I appreciate your help"), không dùng "appreciate to V". | I appreciate you vẫn đúng; theo lời người lớn đã sửa | vừa |
| awesome | phiên âm | ˈɔːsʌm | ˈɔːsəm | âm tiết sau là /ə/, không phải /ʌ/ | vừa |
| theme | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθiːm/), không đọc thành /t/ như "team". | Âm đầu là /θ/ vô thanh (/θiːm/), không đọc thành /t/ như "team". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| how much is it? | phiên âm | haʊ mʌtʃ‿ɪz‿ɪt | ˌhaʊ ˈmʌtʃ‿ɪz‿ɪt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| see you later | phiên âm | siː ju ˈleɪtə(r) | ˌsiː ju ˈleɪtə(r) | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| chart | lưu ý hiểu | Âm đầu là /tʃ/ và nguyên âm /ɑː/ (/ˈtʃɑːt/), không nhầm với "chat" /tʃæt/. | Âm đầu là /tʃ/ và nguyên âm /ɑː/ (/tʃɑːt/), không nhầm với "chat" /tʃæt/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| breakfast | lưu ý hiểu | Không dùng mạo từ trước tên bữa ăn ("have breakfast", không nói "have a breakfast"). | Nói "have breakfast", không thêm "a", trừ khi có tính từ đứng trước ("a big breakfast"). | a big breakfast vẫn đúng | nhẹ |
| lunch | lưu ý hiểu | Nói "have lunch" hoặc "eat lunch", không thêm mạo từ "a" trước bữa ăn. | Nói "have lunch", không thêm "a", trừ khi có tính từ đứng trước ("a light lunch"). | a light lunch vẫn đúng (lấy lời đã sửa ở nl1371) | nhẹ |
| air conditioner | phiên âm | eə(r) kənˈdɪʃənə(r) | ˈeə kəndɪʃənə(r) | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| underground | lưu ý hiểu | The Underground chỉ hệ thống tàu điện ngầm, đặc biệt tại London. | The Underground (tàu điện ngầm, nhất là ở London) nhấn âm đầu /ˈʌndəɡraʊnd/; trạng từ "dưới lòng đất" nhấn âm cuối. | app dạy cả nghĩa tàu điện ngầm, nghĩa ấy nhấn âm đầu | vừa |
| life jacket | phiên âm | laɪf ˈdʒækɪt | ˈlaɪf dʒækɪt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| folk | lưu ý hiểu | Chữ "l" là âm câm, đọc là /ˈfəʊk/, không đọc thành /fɒlk/. | Chữ "l" là âm câm, đọc là /fəʊk/, không đọc thành /fɒlk/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| pleasant | lưu ý hiểu | Viết có chữ "a" ở giữa ("pleasant"), khác với động từ "please". | Chữ "ea" đọc là /e/ (/ˈpleznt/), khác động từ "please" /pliːz/. | please cũng có chữ a ở giữa, lời cũ sai | vừa |
| wrap | lưu ý hiểu | Chữ "w" đầu từ câm (/ˈræp/), đồng âm với nhạc "rap". | Chữ "w" đầu từ câm (/ræp/), đồng âm với nhạc "rap". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| rival | lưu ý hiểu | "Rival" đi với giới từ "for" (cạnh tranh giành cái gì), không dùng "to". | Tranh giành cái gì thì dùng "rival for" ("rivals for the title"); đối thủ của ai thì dùng "rival to/of". | rival to/of someone vẫn đúng (lấy lời đã sửa ở nl2401) | vừa |
| install | lưu ý hiểu | Viết hai chữ "l" ở cuối ("install"), danh từ chỉ viết một chữ "l" ("installation"). | Viết hai chữ "l" ở cả động từ "install" và danh từ "installation". | installation cũng có hai chữ l, lời cũ dạy sai chính tả (lấy lời đã sửa ở nl1949) | nặng |
| turn left | phiên âm | tɜːn left | ˌtɜːn ˈleft | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| turn right | phiên âm | tɜːn raɪt | ˌtɜːn ˈraɪt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| hurricane | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈhɜːrəkeɪn/ | giọng Mỹ đọc âm cuối /keɪn/ | nhẹ |
| frustrated | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm thứ hai | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈfrʌstreɪtɪd/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| rhythm | lưu ý đọc | Chữ h không đọc. Có 2 âm tiết, nhấn âm đầu | Chữ h đầu tiên không đọc. Có 2 âm tiết, nhấn âm đầu | từ có hai chữ ấy, chữ kia vẫn đọc | vừa |
| on time | phiên âm | ɒn taɪm | ˌɒn ˈtaɪm | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| vocabulary | lưu ý đọc | Có 5 âm tiết, nhấn âm thứ hai | Có 5 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /vəʊˈkæbjəleri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| nationality | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ ti ở giữa đọc là /ʃ/. Có 5 âm tiết, nhấn âm thứ ba | từ không có đuôi -tion, phiên âm là /ʃə/ | vừa |
| confuse | lưu ý hiểu | Dùng "confuse A with B" (nhầm A với B), không dùng "confuse A and B" trong văn chuẩn. | Dùng "confuse A with B" hoặc "confuse A and B" (nhầm lẫn A và B), không dùng "confuse A to B". | confuse A and B vẫn đúng (lấy lời đã sửa ở nl2068) | vừa |
| even | lưu ý hiểu | Even though đi với mệnh đề, despite đi với danh từ hoặc V-ing. | "Even number" là số chẵn, trái nghĩa với "odd number" (số lẻ). | trẻ học nghĩa số chẵn, lời cũ nói về even though | vừa |
| ones | phiên âm | wɒnz | wʌnz | one đọc /wʌn/, ones là /wʌnz/; /wɒnz/ không phải âm chuẩn | nặng |
| stick | lưu ý hiểu | Quá khứ và phân từ hai là "stuck" /stʌk/, không viết "sticked"; dùng "stick to". | Ở đây "stick" là danh từ: cái que. Động từ "stick" nghĩa là dán, dính, quá khứ là "stuck". | trẻ học nghĩa que, lời cũ chỉ nói về động từ mà không nêu nghĩa | vừa |
| of course | phiên âm | ɒv kɔːs | əv kɔːs | of ở đây luôn đọc yếu /əv/ như mọi cụm khác trong app | vừa |
| no problem | phiên âm | nəʊ ˈprɒbləm | ˌnəʊ ˈprɒbləm | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| set up | phiên âm | set‿ʌp | ˌset‿ˈʌp | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| for example | phiên âm | fɔː(r)‿ɪɡˈzɑːmpl | fər‿ɪɡˈzɑːmpl | for đứng trước nguyên âm đọc yếu /fər/, nối sang example | nhẹ |
| as soon as | phiên âm | æz suːn‿æz | əz suːn‿əz | as trong cụm này đọc yếu /əz/ | nhẹ |
| anus | phiên âm | ˈeɪnʌs | ˈeɪnəs | âm cuối là /nəs/, không phải /nʌs/ | nặng |
| trachea | lưu ý đọc | Ch ở đây đọc là /k/. Có 3 âm tiết, nhấn âm thứ hai | Ch ở đây đọc là /k/. Có 3 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈtreɪkiə/ | giọng Mỹ nhấn âm đầu, khác hẳn phiên âm ghi | vừa |
| horrified | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm đầu | Đuôi -ed đọc là /d/. Có 3 âm tiết, nhấn âm đầu | -ed sau nguyên âm đọc /d/, phiên âm cũng kết thúc bằng /d/; /ɪd/ là sai | nặng |
| thorough | lưu ý đọc | Gh không đọc. Có 2 âm tiết, nhấn âm đầu | Gh không đọc. Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈθɜːrəʊ/ | giọng Mỹ đọc âm cuối /rəʊ/ | nhẹ |
| middle-aged | phiên âm | ˈmɪdl‿ˈeɪdʒɪd | ˌmɪdl‿ˈeɪdʒd | aged ở đây đọc một âm tiết /eɪdʒd/ | nặng |
| capillary | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ hai | Có 4 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈkæpəleri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| annoyed | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 2 âm tiết, nhấn âm thứ hai | Đuôi -ed đọc là /d/. Có 2 âm tiết, nhấn âm thứ hai | -ed sau nguyên âm đọc /d/, phiên âm cũng kết thúc bằng /d/; /ɪd/ là sai | nặng |
| satisfied | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm đầu | Đuôi -ed đọc là /d/. Có 3 âm tiết, nhấn âm đầu | -ed sau nguyên âm đọc /d/, phiên âm cũng kết thúc bằng /d/; /ɪd/ là sai | nặng |
| dismayed | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 2 âm tiết, nhấn âm thứ hai | Đuôi -ed đọc là /d/. Có 2 âm tiết, nhấn âm thứ hai | -ed sau nguyên âm đọc /d/, phiên âm cũng kết thúc bằng /d/; /ɪd/ là sai | nặng |
| hostile | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈhɑːstl/ | giọng Mỹ đọc đuôi /tl/, không phải /taɪl/ | nhẹ |
| perfume | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /pərˈfjuːm/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| ceiling | lưu ý hiểu | Quy tắc i trước e sau c: viết "ceiling", không viết "cieling" | Sau chữ c viết "ei": viết "ceiling", không viết "cieling". | quy tắc ghi ngược: "i trước e sau c" lại thành cie | nặng |
| programmer | lưu ý hiểu | Giọng Anh-Anh viết hai chữ m và r (programmer) | Viết hai chữ m (programmer), không viết "programer" | lời cũ tối nghĩa ("hai chữ m và r") (lấy lời đã sửa ở nl4963) | vừa |
| flight attendant | phiên âm | flaɪt‿əˈtendənt | ˈflaɪt‿ətendənt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| international | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| either | lưu ý đọc | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈiːðər/ | giọng Mỹ đọc âm đầu /iː/, khác phiên âm ghi | vừa |
| major | lưu ý hiểu | Sau "the majority of" dùng danh từ số nhiều ("the majority of students are"). | Major thường đứng trước danh từ ("a major problem"); "majority" là danh từ, nghĩa là đa số. | lời cũ nói về majority, không phải major | nhẹ |
| treatment | lưu ý hiểu | Dùng "treatment for a disease" (điều trị bệnh gì), không dùng "treatment of". | Nói được cả "treatment for a disease" và "treatment of a disease" (điều trị bệnh), không dùng "treatment to". | treatment of a disease vẫn đúng (lấy lời đã sửa ở nl755) | vừa |
| battle | lưu ý hiểu | Âm cuối là âm tiết /tl/ (/ˈbætl/), không phát âm thành /ˈbæt-tồ/. | Âm cuối là âm tiết /tl/ (/ˈbætl/), không phát âm thành /bæt-tồ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| cash | lưu ý hiểu | Danh từ không đếm được; nói "pay in cash" hoặc "pay cash", không dùng "by cash". | Danh từ không đếm được; nên nói "pay in cash" hoặc "pay cash", ít nói "by cash". | by cash vẫn có người dùng (lấy lời đã sửa ở nl1252) | nhẹ |
| necessary | lưu ý hiểu | Chính tả có một chữ "c" và hai chữ "s" (necessary), không dùng cho người. | Chính tả có một chữ "c" và hai chữ "s". Nói "It is necessary to go", không nói "I am necessary to go". | "không dùng cho người" gây hiểu lầm: necessary for you vẫn đúng | nhẹ |
| necessary | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈnesəseri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| solution | lưu ý hiểu | Dùng solution to a problem, không dùng solution of a problem. | Dùng solution to a problem (giải pháp cho một vấn đề), không dùng solution about a problem. | solution of vẫn gặp, lỗi thật là about (lấy lời đã sửa ở nl807) | vừa |
| method | lưu ý hiểu | Dùng "method of/for + V-ing" (method of teaching), không dùng "method to V". | Thường dùng "method of/for + V-ing" (method of teaching), ít dùng "method to V". | method to V vẫn gặp, nói quá | nhẹ |
| extremely | lưu ý hiểu | Chỉ dùng trước tính từ thường, không dùng với tính từ cực hạn (freezing). | Hay dùng trước tính từ thường ("extremely cold"), ít dùng với tính từ cực hạn như "freezing". | nói quá (lấy lời đã sửa ở nl1357) | nhẹ |
| threat | lưu ý hiểu | Nguyên âm là /e/ ngắn (/ˈθret/), không đọc thành /iː/ như "treat". | Nguyên âm là /e/ ngắn (/θret/), không đọc thành /iː/ như "treat". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| typical | lưu ý hiểu | Đi với giới từ "of" ("It's typical of him to be late"), không dùng "for". | Nói tính cách của ai thì dùng "typical of" ("It's typical of him to be late"). | typical for vẫn dùng được (lấy lời đã sửa ở nl1616) | vừa |
| rent | lưu ý hiểu | Danh từ "rent" (tiền thuê nhà) không đếm được ("pay rent", không dùng "a rent"). | Danh từ "rent" (tiền thuê nhà) thường không đếm được: nói "pay rent", không nói "pay a rent". | nói quá: a rent of … vẫn đúng (lấy lời đã sửa ở nl1644) | nhẹ |
| harm | lưu ý hiểu | Đi với động từ "do" ("do harm to"), ngược với "make a decision". | Danh từ đi với động từ "do": "do harm to", không nói "make harm to". | "ngược với make a decision" khó hiểu | vừa |
| suggestion | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm thứ hai | Đuôi -tion đọc là /tʃən/. Có 3 âm tiết, nhấn âm thứ hai | -stion đọc /stʃən/, không phải /ʃn/ | nặng |
| communicate | lưu ý hiểu | Dùng "communicate with sb" (giao tiếp với ai), không dùng "communicate to sb". | Dùng "communicate with sb" (giao tiếp với ai); "communicate sth to sb" là truyền đạt điều gì cho ai. | communicate sth to sb vẫn đúng; đồng bộ với dòng người lớn | vừa |
| process | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈprɑːses/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| military | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈmɪləteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| economic | phiên âm | iːkəˈnɒmɪk | ˌiːkəˈnɒmɪk | thiếu dấu nhấn phụ đầu từ | nhẹ |
| neither | lưu ý đọc | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈniːðər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| connection | lưu ý hiểu | Mạng chập chờn là "poor/weak internet connection", không dùng "bad connection" khi viết trang trọng. | Mạng chập chờn nói "a poor/bad internet connection"; "kết nối với" là "connection to/with". | bad connection là cách nói chuẩn, không sai | vừa |
| profit | lưu ý hiểu | Kiếm lời dùng "make a profit" (không dùng "do" hay "earn a profit"). | Kiếm lời dùng "make a profit" (cũng nói "earn/turn a profit"), không dùng "do a profit". | earn a profit vẫn đúng; đồng bộ với dòng người lớn | nặng |
| emotional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| essential | lưu ý hiểu | Tính từ tuyệt đối, không dùng "very essential" (dùng "absolutely essential"). | Mang nghĩa tuyệt đối nên hay nói "absolutely essential", ít nói "very essential". | very essential vẫn gặp, nói quá; đồng bộ với dòng người lớn | nhẹ |
| bomb | lưu ý đọc | Chữ b không đọc | Chữ b cuối không đọc | từ có hai chữ b, chữ b đầu vẫn đọc | vừa |
| bomb | lưu ý hiểu | Chữ "b" cuối từ là âm câm, đọc là /ˈbɒm/, không đọc /bɒmb/. | Chữ "b" cuối từ là âm câm, đọc là /bɒm/, không đọc /bɒmb/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| extreme | lưu ý hiểu | Không dùng "very" trước "extreme" vì bản thân từ đã mang nghĩa mức độ cao nhất. | Nghĩa đã rất mạnh nên ít khi cần thêm "very"; trạng từ là "extremely" (extremely cold). | "không dùng very" là nói quá | nhẹ |
| territory | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈterətɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| accurate | lưu ý hiểu | Tính từ chỉ sự chính xác của số liệu, thông tin, không dùng cho người. | Chỉ sự chính xác của số liệu, thông tin, dụng cụ đo; trạng từ là "accurately". | accurate vẫn dùng cho người được; đồng bộ với dòng người lớn | vừa |
| category | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkætəɡɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| shift | lưu ý hiểu | Dùng "on the night shift" hoặc "work a shift", không dùng "do a shift". | Dùng "on the night shift"; nói "work a shift" hoặc "do a shift", không dùng "make a shift". | do a shift vẫn đúng; đồng bộ với dòng người lớn | nặng |
| tone | lưu ý hiểu | Nguyên âm là âm đôi /əʊ/ (/ˈtəʊn/), không đọc thành /tɒn/ (tấn). | Nguyên âm là âm đôi /əʊ/ (/təʊn/), khác với "ton" /tʌn/ (tấn). | ton đọc /tʌn/, không phải /tɒn/ | nặng |
| temporary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈtempəreri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| qualified | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm đầu | Đuôi -ed đọc là /d/. Có 3 âm tiết, nhấn âm đầu | qualified kết thúc /faɪd/, -ed đọc /d/ | nặng |
| behalf | lưu ý đọc | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | giọng Mỹ đọc /æ/, thiếu lời so giọng như half, class | vừa |
| evolution | phiên âm | iːvəˈluːʃn | ˌiːvəˈluːʃn | thiếu dấu nhấn phụ đầu từ, như revolution /ˌrevəˈluːʃn/ | nhẹ |
| evolution | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌevəˈluːʃn/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| conclusion | lưu ý hiểu | Đi đến kết luận dùng "reach/draw/come to a conclusion", không dùng "make". | Đi đến kết luận dùng "reach/draw/come to a conclusion", không dùng "do". | đồng bộ với dòng người lớn đã soát | nhẹ |
| resource | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈriːsɔːrs/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| invest | lưu ý hiểu | Luôn dùng giới từ "in" sau "invest" (invest in stocks/education), không dùng "into". | Sau "invest" dùng giới từ "in" (invest in stocks/education), không dùng "to" hay "for". | "luôn dùng in" là nói quá; đồng bộ với dòng người lớn | nhẹ |
| burden | lưu ý hiểu | Đi với giới từ "on" ("a burden on someone"), không dùng "burden for". | Thường đi với giới từ "on" ("a burden on someone"); ít khi dùng "burden for". | burden for vẫn dùng được; đồng bộ với dòng người lớn | vừa |
| vulnerable | lưu ý hiểu | Luôn đi với giới từ "to" ("vulnerable to cyberattacks"), viết có chữ "l" ở giữa. | Hay đi với giới từ "to" ("vulnerable to cyberattacks"), viết có chữ "l" ở giữa. | vulnerable không luôn đi với to; đồng bộ với dòng người lớn | vừa |
| wealthy | lưu ý hiểu | "Wealthy" trang trọng hơn "rich" và chỉ dùng cho người hoặc quốc gia, không dùng cho đồ ăn. | "Wealthy" trang trọng hơn "rich", dùng cho người, gia đình, vùng, quốc gia; không dùng cho đồ ăn (nói "rich food"). | "chỉ dùng cho người hoặc quốc gia" trái với wealthy family, wealthy area | nhẹ |
| scholarship | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 3 âm tiết, nhấn âm đầu | Ch ở đây đọc là /k/. Có 3 âm tiết, nhấn âm đầu | sch ở đây đọc /sk/, ch là /k/ | nặng |
| composite | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /kəmˈpɑːzɪt/ | giọng Mỹ nhấn âm hai, trái với lời "nhấn âm đầu" | vừa |
| educational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| check out | phiên âm | tʃek‿aʊt | ˌtʃek‿ˈaʊt | thêm trọng âm của cả cụm, cho giống nl-the.json | nhẹ |
| check out | lưu ý hiểu | Dùng giới từ "of" khi nêu tên nơi rời đi: "check out of the hotel". | Nghĩa "xem thử": "check out this app" hoặc "check it out". Còn "check out of the hotel" là trả phòng khách sạn. | lời cũ nói về trả phòng, app dạy nghĩa xem thử | vừa |

### nl-the.json (487)

| Từ | Ô | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|---|
| 24 will | cụm | will power | will help | will power (ý chí) là danh từ, không phải will = sẽ | nặng |
| 24 will | nghĩa cụm | ý chí | sẽ giúp | theo cụm mới | nặng |
| 67 no | loại từ | int | det,int | no problem, nghĩa không có: no là từ hạn định | nhẹ |
| 72 use | phiên âm | /ˈjuːz/ | /juːz/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 151 put | nghĩa cụm | đặt thứ gì lên | mặc / đeo thứ gì vào | put something on là cụm mặc, đeo vào người | vừa |
| 152 point | loại từ | n | n,v | nghĩa app dạy có chỉ vào (động từ) | nhẹ |
| 155 each | lưu ý hiểu | Each đứng trước danh từ số ít; each of đứng trước danh từ số nhiều. | Each đứng trước danh từ số ít (each student); each of đi với the, my… và danh từ số nhiều (each of the students). | thiếu the/my dễ nói sai "each of students" | nhẹ |
| 167 live | phiên âm | /ˈlɪv/ | /lɪv/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 169 world | lưu ý hiểu | Luôn dùng mạo từ "the" trước "world" ("around the world", không nói "around world"). | Nói về thế giới này thì dùng "the world" ("around the world", không nói "around world"). | không phải luôn có the: world peace, a better world | vừa |
| 175 kind | lưu ý hiểu | "All kinds of" đi với danh từ số nhiều ("all kinds of books"), không dùng danh từ số ít. | "All kinds of" đi với danh từ số nhiều ("all kinds of books") hoặc không đếm được ("all kinds of food"). | all kinds of food, music vẫn đúng | vừa |
| 178 house | phiên âm | /ˈhaʊs/ | /haʊs/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 189 family | lưu ý hiểu | Từ "family" có 3 âm tiết /ˈfæməli/, nhiều người đọc nhầm thành 2 âm tiết. | Số nhiều là "families" (đổi "y" thành "ies"), không viết "familys". | đọc 2 âm tiết /ˈfæmli/ vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 198 question | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 2 âm tiết, nhấn âm đầu | Đuôi -tion đọc là /tʃən/. Có 2 âm tiết, nhấn âm đầu | question đọc /ˈkwestʃən/, đuôi là /tʃən/ chứ không phải /ʃn/ | nặng |
| 229 read | phiên âm | /ˈriːd/ | /riːd/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 236 without | lưu ý hiểu | Sau giới từ "without" luôn dùng V-ing ("left without saying goodbye"), không dùng "to V". | Sau "without" dùng danh từ hoặc V-ing ("left without saying goodbye"), không dùng "to V". | nói luôn V-ing là sai: without doubt, without water | vừa |
| 253 second | loại từ | num,adj | num,adj,n | nghĩa giây là danh từ | nhẹ |
| 255 student | lưu ý hiểu | Anh-Anh dùng "pupil" cho học sinh phổ thông, còn "student" cho sinh viên đại học. | Student gọi chung học sinh, sinh viên; người Anh thường gọi học sinh tiểu học là "pupil". | lời cũ bảo student chỉ là sinh viên, trái nghĩa học sinh app dạy | vừa |
| 258 lead | phiên âm | /ˈliːd/ | /liːd/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 260 close | phiên âm | /ˈkləʊz/ | /kləʊz/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 273 present | loại từ | n,adj | n,adj,v | nghĩa app dạy có trình bày (động từ) | vừa |
| 280 process | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈprɑːses/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 302 train | loại từ | n | n,v | nghĩa dạy có "đào tạo" (động từ) (theo bản soát Học từ sâu) | vừa |
| 334 center | cụm | city centre | city center | thẻ dạy chữ center, cụm lại viết centre | nhẹ |
| 387 figure | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈfɪɡjər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 406 half | lưu ý đọc | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/ | Chữ l không đọc. Nhớ đọc rõ âm cuối /f/. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | thiếu lời so giọng như class, last, bath | vừa |
| 413 either | lưu ý đọc | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈiːðər/ | giọng Mỹ đọc âm đầu /iː/, khác phiên âm ghi | vừa |
| 418 rule | lưu ý hiểu | Dùng "follow/obey the rules" (tuân thủ quy tắc), không nói "keep the rules" ở nghĩa này. | Dùng "follow/obey the rules" (tuân thủ quy tắc), không nói "do the rules". | keep the rules vẫn có dùng (theo bản soát Học từ sâu) | vừa |
| 431 general | lưu ý hiểu | Từ "general" thường đọc 3 âm tiết /ˈdʒenrəl/, không đọc 4 âm tiết. | Từ "general" thường đọc 2 âm tiết /ˈdʒenrəl/, đọc chậm rõ là 3 âm tiết /ˈdʒenərəl/. | /ˈdʒenrəl/ chỉ có 2 âm tiết (theo bản soát Học từ sâu) | vừa |
| 453 near | lưu ý hiểu | "Near" đi trực tiếp với địa điểm ("near the station"), không dùng "near to the station". | "Near" đi trực tiếp với địa điểm ("near the station"), không dùng "near from the station". | near to vẫn đúng ở Anh-Anh (theo bản soát Học từ sâu) | vừa |
| 463 cover | lưu ý hiểu | Dùng "be covered with/in" (được phủ đầy bởi), không dùng "covered by" cho tuyết/bụi. | Dùng "be covered with/in" (được phủ đầy bởi), không dùng "be covered of". | covered by snow vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 464 major | lưu ý hiểu | Sau "the majority of" dùng danh từ số nhiều ("the majority of students are"). | Major thường đứng trước danh từ ("a major problem"); "majority" là danh từ, nghĩa là đa số. | lời cũ nói về majority, không phải major | nhẹ |
| 467 bear | loại từ | n | v,n | nghĩa app dạy có động từ chịu (theo bản soát Học từ sâu) | vừa |
| 505 happy | lưu ý hiểu | Dùng "happy with/about" ("happy with the result"), không dùng "happy for the result". | Dùng "happy with/about" ("happy with the result"), không dùng "happy of the result". | happy for the result vẫn có người nói (theo bản soát Học từ sâu) | vừa |
| 507 economic | phiên âm | /iːkəˈnɒmɪk/ | /ˌiːkəˈnɒmɪk/ | thiếu dấu nhấn phụ đầu từ | nhẹ |
| 513 investment | lưu ý hiểu | Dùng "invest in" (đầu tư vào) và "make an investment in", không dùng "invest into". | Dùng "invest in" (đầu tư vào) và "make an investment in", không dùng "invest on". | invest into vẫn có dùng (theo bản soát Học từ sâu) | vừa |
| 514 white | lưu ý hiểu | Đừng bỏ quên âm gió /w/ ở đầu ("white" /waɪt/), tránh đọc giống "why" hay "wide". | Đọc rõ âm cuối /t/ ("white" /waɪt/), tránh đọc giống "why" hay "wide". | why, wide cũng có /w/; khác nhau ở âm cuối, và /w/ không phải âm gió | vừa |
| 517 round | loại từ | adj,adv,prep | adj,adv,prep,n | nghĩa vòng đấu là danh từ (theo bản soát Học từ sâu) | vừa |
| 521 patient | loại từ | adj | adj,n | nghĩa bệnh nhân là danh từ (theo bản soát Học từ sâu) | vừa |
| 530 measure | loại từ | v | v,n | nghĩa biện pháp là danh từ (theo bản soát Học từ sâu) | vừa |
| 530 measure | lưu ý hiểu | Measure là động từ đo lường, measurement là danh từ chỉ phép đo. | Measure là đo lường (động từ) hoặc biện pháp (danh từ); measurement là phép đo, số đo. | measure cũng là danh từ, nghĩa app dạy (theo bản soát Học từ sâu) | vừa |
| 538 relationship | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | relationship không kết thúc bằng -tion | nhẹ |
| 546 sign | loại từ | n | v,n | nghĩa app dạy có động từ ký tên (theo bản soát Học từ sâu) | nhẹ |
| 552 national | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | national không kết thúc bằng -tion | nhẹ |
| 632 pretty | loại từ | adj | adv,adj | nghĩa khá, tương đối là trạng từ (theo bản soát Học từ sâu) | nhẹ |
| 641 park | loại từ | n | n,v | nghĩa app dạy có đỗ xe (động từ) (theo bản soát Học từ sâu) | nhẹ |
| 643 knowledge | lưu ý hiểu | "Knowledge" là danh từ không đếm được, không thêm "s" hay dùng "a". | "Knowledge" không đếm được, không thêm "s"; chỉ dùng "a" khi có tính từ và "of" ("a good knowledge of English"). | a good knowledge of vẫn đúng | vừa |
| 650 management | lưu ý hiểu | Khi chỉ ban giám đốc, "management" thường không dùng mạo từ "the". | Chỉ ban giám đốc thì nói management hay the management đều được; manager là một người quản lý. | the management vẫn dùng phổ biến (theo bản soát Học từ sâu) | vừa |
| 655 fine | loại từ | adj | adj,n | nghĩa tiền phạt là danh từ (theo bản soát Học từ sâu) | nhẹ |
| 661 fire | loại từ | n | n,v | nghĩa sa thải là động từ (theo bản soát Học từ sâu) | nhẹ |
| 685 method | lưu ý hiểu | Dùng "method of/for + V-ing" (method of teaching), không dùng "method to V". | Thường dùng "method of/for + V-ing" (method of teaching), ít dùng "method to V". | method to V vẫn gặp, nói quá | nhẹ |
| 688 international | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 717 necessary | lưu ý hiểu | Chính tả có một chữ "c" và hai chữ "s" (necessary), không dùng cho người. | Chính tả có một chữ "c" và hai chữ "s". Nói "It is necessary to go", không nói "I am necessary to go". | "không dùng cho người" gây hiểu lầm: necessary for you vẫn đúng | nhẹ |
| 717 necessary | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈnesəseri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 732 military | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈmɪləteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 742 environment | lưu ý hiểu | Chú ý chữ "n" câm ở giữa (environ-ment), hay viết thiếu thành "enviroment". | Chú ý chữ "n" ở giữa (environ-ment), hay đọc lướt nên viết thiếu thành "enviroment". | chữ n không câm, phiên âm có /n/ (theo bản soát Học từ sâu) | vừa |
| 755 treatment | lưu ý hiểu | Dùng "treatment for a disease" (điều trị bệnh gì), không dùng "treatment of". | Nói được cả "treatment for a disease" và "treatment of a disease" (điều trị bệnh), không dùng "treatment to". | treatment of vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 806 board | loại từ | n | n,v | nghĩa "lên tàu, máy bay" là động từ (theo bản soát Học từ sâu) | vừa |
| 807 solution | lưu ý hiểu | Dùng solution to a problem, không dùng solution of a problem. | Dùng solution to a problem (giải pháp cho một vấn đề), không dùng solution about a problem. | solution of không hẳn sai (theo bản soát Học từ sâu) | vừa |
| 828 card | lưu ý hiểu | Trả bằng thẻ dùng "pay by card" (không có "the"), không dùng "pay with card". | Trả bằng thẻ dùng "pay by card" (không có "the") hoặc "pay with a card". | pay with card không sai (theo bản soát Học từ sâu) | vừa |
| 834 nearly | lưu ý hiểu | Không dùng "nearly" trước danh từ số ít có mạo từ; hãy dùng "almost a...". | "Nearly" nghĩa là gần như, suýt; nói về khoảng cách ở gần thì dùng "near", không dùng "nearly". | nearly a year, nearly an hour vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 840 fear | lưu ý hiểu | Sợ cái gì dùng "fear of something", không dùng "fear about". | Sợ cái gì dùng "fear of something", không dùng "fear from something". | fear about không hẳn sai (theo bản soát Học từ sâu) | vừa |
| 866 conclusion | lưu ý hiểu | Đi đến kết luận dùng "reach/draw/come to a conclusion", không dùng "make". | Đi đến kết luận dùng "reach/draw/come to a conclusion", không dùng "do". | make a conclusion không hẳn sai (theo bản soát Học từ sâu) | vừa |
| 882 adult | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ thường nhấn âm hai: /əˈdʌlt/ | giọng Mỹ nhấn khác lời ghi | vừa |
| 888 dress | loại từ | n | n,v | nghĩa "mặc đồ" là động từ (theo bản soát Học từ sâu) | vừa |
| 888 dress | lưu ý hiểu | Số nhiều thêm "-es" thành "dresses"; mặc quần áo là "get dressed" (không "dress"). | Số nhiều thêm "-es" thành "dresses"; mặc quần áo là "get dressed", không nói "get dress". | động từ dress (mặc đồ) vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 890 clean | lưu ý hiểu | Dùng "clean the room" (dọn phòng), không nói "clean the room's floor" rườm rà. | Phân biệt "clean" (làm cho sạch) với "tidy" (dọn cho gọn gàng, ngăn nắp). | clean the room's floor không sai ngữ pháp (theo bản soát Học từ sâu) | vừa |
| 893 profit | lưu ý hiểu | Kiếm lời dùng "make a profit" (không dùng "do" hay "earn a profit"). | Kiếm lời dùng "make a profit" (cũng nói "earn/turn a profit"), không dùng "do a profit". | "earn a profit" là đúng (theo bản soát Học từ sâu) | vừa |
| 896 bar | lưu ý hiểu | Đếm sô-cô-la hay xà phòng dùng "a bar of" (a bar of soap), không dùng "a piece". | Một thanh sô-cô-la hay một bánh xà phòng là "a bar of"; "a piece of chocolate" chỉ là một miếng nhỏ. | "a piece of chocolate" vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 901 cold | lưu ý hiểu | Bị cảm lạnh nói "have/catch a cold" (có mạo từ "a"), không nói "catch cold". | Bị cảm lạnh nói "have/catch a cold" (nhớ mạo từ "a"), không nói "have cold". | "catch cold" vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 913 match | loại từ | n | v,n | nghĩa có cả động từ "khớp, hợp với" | vừa |
| 928 resource | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈriːsɔːrs/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 952 ring | loại từ | n | n,v | nghĩa dạy có gọi điện, đổ chuông (động từ) | vừa |
| 959 weekend | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈwiːkend/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1013 additional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 1018 traditional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi; phiên âm ghi /ʃən/ | nhẹ |
| 1046 invest | lưu ý hiểu | Luôn dùng giới từ "in" sau "invest" (invest in stocks/education), không dùng "into". | Sau "invest" dùng giới từ "in" (invest in stocks/education), không dùng "to" hay "for". | invest into vẫn có dùng (theo bản soát Học từ sâu) | vừa |
| 1059 percentage | lưu ý hiểu | Dùng "a high/low percentage of" (không dùng "big/small" thay cho "high/low" khi trang trọng). | Dùng "a high/large/small percentage of"; sau con số dùng "percent" (twenty percent), không dùng "percentage". | mâu thuẫn: a small percentage là đúng (theo bản soát Học từ sâu) | vừa |
| 1088 politics | lưu ý hiểu | Có đuôi "-s" nhưng luôn chia động từ số ít (Politics is an interesting subject). | Có đuôi "-s" nhưng khi chỉ môn học hay lĩnh vực chính trị thì chia động từ số ít (Politics is an interesting subject). | không phải luôn số ít (her politics are...) (theo bản soát Học từ sâu) | nhẹ |
| 1091 directly | lưu ý hiểu | Có thể đọc /dəˈrektli/ hoặc /daɪˈrektli/; không cần giới từ trước tân ngữ nếu dùng với động từ. | Có thể đọc /dəˈrektli/ hoặc /daɪˈrektli/; trước danh từ dùng tính từ "direct" (a direct flight), không dùng "directly". | lời cũ về giới từ khó hiểu, không đúng (theo bản soát Học từ sâu) | nhẹ |
| 1107 connection | lưu ý hiểu | Mạng chập chờn là "poor/weak internet connection", không dùng "bad connection" khi viết trang trọng. | Mạng chập chờn nói "a poor/bad internet connection"; "kết nối với" là "connection to/with". | bad connection là cách nói chuẩn, không sai | vừa |
| 1126 cry | cụm | burst into tears/crying | cry out | không nói burst into crying (theo bản soát Học từ sâu) | vừa |
| 1126 cry | nghĩa cụm | bật khóc | kêu lên | không nói burst into crying (theo bản soát Học từ sâu) | vừa |
| 1127 pair | lưu ý hiểu | Đồ vật gồm hai phần đối xứng (shoes, jeans, scissors) luôn đi với "a pair of". | Muốn đếm đồ gồm hai phần (shoes, jeans, scissors), dùng "a pair of", không nói "a jeans". | không phải luôn đi với a pair of (my shoes, these jeans) | vừa |
| 1136 sentence | lưu ý hiểu | Đọc 2 âm tiết /ˈsentəns/, nuốt âm giữa; "sentence" vừa là câu văn vừa là bản án. | Đọc 2 âm tiết /ˈsentəns/; "sentence" vừa là câu văn vừa là bản án. | từ có 2 âm tiết, không có âm giữa để nuốt | vừa |
| 1153 category | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkætəɡɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1163 wave | loại từ | v | n,v | nghĩa dạy có cả danh từ "sóng" (theo bản soát Học từ sâu) | vừa |
| 1167 progress | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈprɑːɡres/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1196 secretary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈsekrəteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1205 suggestion | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm thứ hai | Đuôi -tion đọc là /tʃən/. Có 3 âm tiết, nhấn âm thứ hai | -stion đọc /stʃən/, không phải /ʃn/ | nặng |
| 1209 lift | loại từ | n | n,v | nghĩa dạy có cả động từ "nâng lên" (theo bản soát Học từ sâu) | vừa |
| 1248 shift | lưu ý hiểu | Dùng "on the night shift" hoặc "work a shift", không dùng "do a shift". | Dùng "on the night shift"; nói "work a shift" hoặc "do a shift", không dùng "make a shift". | do a shift vẫn đúng, trái với giải thích (theo bản soát Học từ sâu) | vừa |
| 1251 ball | lưu ý hiểu | Phát âm nguyên âm dài /ɔː/, tránh đọc ngắn giống "bowl" (/bəʊl/). | Phát âm nguyên âm dài /ɔː/, tránh nhầm với "bowl" (cái bát) đọc là /bəʊl/. | bowl không phải âm ngắn (theo bản soát Học từ sâu) | nhẹ |
| 1252 cash | lưu ý hiểu | Danh từ không đếm được; nói "pay in cash" hoặc "pay cash", không dùng "by cash". | Danh từ không đếm được; nên nói "pay in cash" hoặc "pay cash", ít nói "by cash". | by cash vẫn có người dùng (theo bản soát Học từ sâu) | nhẹ |
| 1277 variable | lưu ý hiểu | Đọc 3 âm tiết /ˈveəriəbl/, không đọc là /vəˈraɪəbl/. | Đọc 4 âm tiết /ˈveəriəbl/, nhấn âm đầu, không đọc là /vəˈraɪəbl/. | /ˈveəriəbl/ có 4 âm tiết (veə-ri-ə-bl), không phải 3 | nặng |
| 1283 neither | lưu ý đọc | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu | Âm /ð/ (th): đặt lưỡi giữa hai hàm răng, rung cổ họng, khác "d". Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈniːðər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1306 essential | lưu ý hiểu | Tính từ tuyệt đối, không dùng "very essential" (dùng "absolutely essential"). | Mang nghĩa tuyệt đối nên hay nói "absolutely essential", ít nói "very essential". | very essential không hẳn sai (theo bản soát Học từ sâu) | nhẹ |
| 1308 ticket | lưu ý hiểu | Dùng "book a ticket" hoặc "buy a ticket", không dùng "order a ticket". | Dùng "book a ticket" (đặt vé) hoặc "buy a ticket" (mua vé), không dùng "do a ticket". | order a ticket vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 1314 egg | lưu ý hiểu | Món trứng bác luôn dùng dạng số nhiều "scrambled eggs", không dùng số ít. | Món trứng bác thường gọi là "scrambled eggs"; người Anh cũng nói "scrambled egg" (không đếm được). | scrambled egg vẫn đúng ở Anh (theo bản soát Học từ sâu) | vừa |
| 1318 plus | lưu ý hiểu | Trong văn nói trang trọng, dùng "and" thay vì "plus" để nối hai mệnh đề. | Trong văn viết trang trọng, dùng "and" thay vì "plus" để nối hai mệnh đề. | "văn nói trang trọng" là nhầm (theo bản soát Học từ sâu) | nhẹ |
| 1326 appreciate | lưu ý hiểu | Theo sau là danh từ/V-ing ("I appreciate your help"), không dùng "appreciate you". | Theo sau là danh từ hoặc V-ing ("I appreciate your help"), không dùng "appreciate to V". | I appreciate you vẫn đúng ở Mỹ (theo bản soát Học từ sâu) | vừa |
| 1327 plane | lưu ý hiểu | Dùng giới từ "on" khi ở trên máy bay ("on a plane"), không dùng "in a plane". | Khi ở trên máy bay thường dùng "on" ("on a plane"), ít nói "in a plane". | in a plane vẫn có người dùng | nhẹ |
| 1332 secret | lưu ý hiểu | Dùng "keep a secret" (giữ bí mật), không dùng "hold a secret". | Dùng "keep a secret" (giữ bí mật), không dùng "save a secret". | hold a secret không hẳn sai (theo bản soát Học từ sâu) | nhẹ |
| 1354 component | lưu ý hiểu | Thường đi với giới từ "of" ("a key component of success"), không dùng "in". | Thường đi với giới từ "of" ("a key component of success"), không dùng "with". | component in vẫn có người dùng (theo bản soát Học từ sâu) | nhẹ |
| 1357 extremely | lưu ý hiểu | Chỉ dùng trước tính từ thường, không dùng với tính từ cực hạn (freezing). | Hay dùng trước tính từ thường ("extremely cold"), ít dùng với tính từ cực hạn như "freezing". | extremely freezing không hẳn sai (theo bản soát Học từ sâu) | nhẹ |
| 1371 lunch | lưu ý hiểu | Nói "have lunch" hoặc "eat lunch", không thêm mạo từ "a" trước bữa ăn. | Nói "have lunch", không thêm "a", trừ khi có tính từ đứng trước ("a light lunch"). | trái với cụm a light lunch (theo bản soát Học từ sâu) | vừa |
| 1374 whereas | lưu ý hiểu | "Whereas" nối hai mệnh đề tương phản, luôn có dấu phẩy đứng trước. | "Whereas" nối hai mệnh đề tương phản, thường có dấu phẩy ngăn cách hai mệnh đề. | whereas cũng đứng đầu câu được (theo bản soát Học từ sâu) | nhẹ |
| 1374 whereas | cụm | whereas in contrast | whereas others | whereas in contrast lặp ý, không tự nhiên (theo bản soát Học từ sâu) | vừa |
| 1374 whereas | nghĩa cụm | trong khi ngược lại | trong khi những người khác | whereas in contrast lặp ý, không tự nhiên (theo bản soát Học từ sâu) | vừa |
| 1375 battle | lưu ý hiểu | Âm cuối là âm tiết /tl/ (/ˈbætl/), không phát âm thành /ˈbæt-tồ/. | Âm cuối là âm tiết /tl/ (/ˈbætl/), không phát âm thành /bæt-tồ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1391 host | lưu ý hiểu | Phát âm nguyên âm đôi /əʊ/ (/ˈhəʊst/), không đọc thành /hɒt/ hay /hɔːst/. | Phát âm nguyên âm đôi /əʊ/ (/həʊst/), không đọc thành /hɒt/ hay /hɔːst/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1403 threat | lưu ý hiểu | Nguyên âm là /e/ ngắn (/ˈθret/), không đọc thành /iː/ như "treat". | Nguyên âm là /e/ ngắn (/θret/), không đọc thành /iː/ như "treat". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1405 bomb | lưu ý đọc | Chữ b không đọc | Chữ b cuối không đọc | từ có hai chữ b, chữ b đầu vẫn đọc | vừa |
| 1405 bomb | lưu ý hiểu | Chữ "b" cuối từ là âm câm, đọc là /ˈbɒm/, không đọc /bɒmb/. | Chữ "b" cuối từ là âm câm, đọc là /bɒm/, không đọc /bɒmb/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1419 cycle | lưu ý hiểu | Danh từ chỉ người đi xe đạp là "cyclist" (/ˈsaɪklɪst/), không dùng "cycler". | Danh từ chỉ người đi xe đạp là "cyclist" (/ˈsaɪklɪst/), hiếm khi dùng "cycler". | cycler có trong từ điển Mỹ (theo bản soát Học từ sâu) | nhẹ |
| 1425 tear | phiên âm | /ˈtɪə/ | /tɪə(r)/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 1425 tear | loại từ | n | v,n | nghĩa có cả động từ "xé, rách" | vừa |
| 1429 corporate | lưu ý hiểu | Phát âm /ˈkɔːpərət/ chỉ có ba âm tiết, nuốt âm "o" thứ hai. | Phát âm /ˈkɔːpərət/ có ba âm tiết; đuôi "-ate" đọc /ət/, không đọc /eɪt/. | đã đếm 3 âm tiết thì âm o thứ hai không bị nuốt mà đọc /ə/ | vừa |
| 1430 twice | lưu ý hiểu | Nói "twice a week", không nói "two times a week" trong văn chuẩn. | Thường nói "twice a week"; "two times a week" ít trang trọng hơn. | two times a week không sai (theo bản soát Học từ sâu) | nhẹ |
| 1434 pool | lưu ý hiểu | Nguyên âm là /uː/ dài (/ˈpuːl/), khác với /ʊ/ ngắn trong "pull" (kéo). | Nguyên âm là /uː/ dài (/puːl/), khác với /ʊ/ ngắn trong "pull" (kéo). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1458 possibly | cụm | as soon as possibly | could possibly | as soon as possibly sai, phải possible (theo bản soát Học từ sâu) | vừa |
| 1458 possibly | nghĩa cụm | càng sớm càng tốt - dùng trong câu hỏi | có thể | as soon as possibly sai, phải possible (theo bản soát Học từ sâu) | vừa |
| 1463 climb | lưu ý hiểu | Chữ "b" cuối từ là âm câm, đọc là /ˈklaɪm/, không đọc /klaɪmb/. | Chữ "b" cuối từ là âm câm, đọc là /klaɪm/, không đọc /klaɪmb/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1471 locate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈləʊkeɪt/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1478 branch | lưu ý hiểu | Nguyên âm giọng Anh là /ɑː/ dài (/ˈbrɑːntʃ/), số nhiều thêm "-es": "branches". | Nguyên âm giọng Anh là /ɑː/ dài (/brɑːntʃ/), số nhiều thêm "-es": "branches". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1485 theater | lưu ý hiểu | Anh-Anh viết "theatre", Anh-Mỹ viết "theater", đều đọc là /ˈθɪətə/. | Anh-Anh viết "theatre", đọc /ˈθɪətə/; Anh-Mỹ viết "theater", đọc /ˈθiːətər/. | Anh và Mỹ không đọc giống nhau; máy đọc giọng Mỹ | vừa |
| 1523 mobile | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈməʊbl/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1559 wed | lưu ý đọc | Đuôi -ed đọc là /d/ | Nhớ đọc rõ âm cuối /d/ | wed không có đuôi -ed, chữ e đọc /e/ bình thường | vừa |
| 1593 root | lưu ý hiểu | Đồng âm với "route" (tuyến đường) trong Anh-Mỹ; Anh-Anh "route" đọc là /ruːt/ giống hệt. | Đồng âm với "route" (tuyến đường) trong Anh-Anh, đều đọc /ruːt/; ở Mỹ có người đọc "route" là /raʊt/. | lời cũ nói ngược Anh và Mỹ (theo bản soát Học từ sâu) | vừa |
| 1595 elect | lưu ý hiểu | Cấu trúc "elect someone (as) + chức danh" ("elect her president"), không dùng "elect to". | Cấu trúc "elect someone (as) + chức danh" ("elect her president"), không nói "elect her to president". | elect someone to the board/to Parliament vẫn đúng, cấm "elect to" là quá | vừa |
| 1616 typical | lưu ý hiểu | Đi với giới từ "of" ("It's typical of him to be late"), không dùng "for". | Nói tính cách của ai thì dùng "typical of" ("It's typical of him to be late"). | typical for vẫn có trong tiếng Anh (theo bản soát Học từ sâu) | nhẹ |
| 1644 rent | lưu ý hiểu | Danh từ "rent" (tiền thuê nhà) không đếm được ("pay rent", không dùng "a rent"). | Danh từ "rent" (tiền thuê nhà) thường không đếm được: nói "pay rent", không nói "pay a rent". | a rent of $500 vẫn đúng (theo bản soát Học từ sâu) | nhẹ |
| 1659 bottle | lưu ý hiểu | Âm cuối là âm tiết /tl/ (/ˈbɒtl/), không đọc thành /ˈbɒt-tồ/. | Âm cuối là âm tiết /tl/ (/ˈbɒtl/), không đọc thành /bɒt-tồ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1663 presentation | lưu ý hiểu | Nói "give a presentation" hoặc "make a presentation", không nói "do". | Nói "give a presentation" hoặc "make a presentation" (thuyết trình), không nói "say a presentation". | do a presentation người Anh vẫn nói (theo bản soát Học từ sâu) | vừa |
| 1664 theme | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθiːm/), không đọc thành /t/ như "team". | Âm đầu là /θ/ vô thanh (/θiːm/), không đọc thành /t/ như "team". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1671 nowadays | cụm | nowadays people | people nowadays | nowadays people không tự nhiên | vừa |
| 1671 nowadays | nghĩa cụm | ngày nay mọi người | người ta ngày nay | đi với cụm people nowadays | vừa |
| 1677 folk | lưu ý hiểu | Chữ "l" là âm câm, đọc là /ˈfəʊk/, không đọc thành /fɒlk/. | Chữ "l" là âm câm, đọc là /fəʊk/, không đọc thành /fɒlk/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1679 sheet | lưu ý hiểu | Nguyên âm là /iː/ dài (/ˈʃiːt/), tránh đọc ngắn thành từ thô tục /ʃɪt/. | Nguyên âm là /iː/ dài (/ʃiːt/), tránh đọc ngắn thành từ thô tục /ʃɪt/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1680 ear | lưu ý hiểu | Phát âm /ˈɪə/ có âm nguyên âm đôi, khác với "year" /jɪə/ có âm /j/. | Phát âm /ɪə/ có âm nguyên âm đôi, khác với "year" /jɪə/ có âm /j/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1695 celebrate | lưu ý hiểu | Không dùng "celebrate" cho người (nói "congratulate someone", không "celebrate someone"). | Chúc mừng ai thì dùng "congratulate someone on sth", không dùng "celebrate someone on sth". | celebrate someone (tôn vinh ai) vẫn đúng (theo bản soát Học từ sâu) | nhẹ |
| 1700 row | phiên âm | /ˈrəʊ/ | /rəʊ/ | từ một âm tiết không ghi dấu trọng âm, cho giống pa.json | nhẹ |
| 1700 row | lưu ý hiểu | Đọc /ˈrəʊ/ khi là "hàng / chèo thuyền", khác /raʊ/ khi nghĩa là "cãi vã". | Đọc /rəʊ/ khi là "hàng / chèo thuyền", khác /raʊ/ khi nghĩa là "cãi vã". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1709 tone | lưu ý hiểu | Nguyên âm là âm đôi /əʊ/ (/ˈtəʊn/), không đọc thành /tɒn/ (tấn). | Nguyên âm là âm đôi /əʊ/ (/təʊn/), khác với "ton" /tʌn/ (tấn). | ton đọc /tʌn/, không phải /tɒn/ (theo bản soát Học từ sâu); từ một âm tiết không ghi dấu ˈ | vừa |
| 1719 hill | lưu ý hiểu | Nguyên âm là /ɪ/ ngắn (/ˈhɪl/), không đọc dài thành /hiːl/ như "heel" (gót chân). | Nguyên âm là /ɪ/ ngắn (/hɪl/), không đọc dài thành /hiːl/ như "heel" (gót chân). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1722 guard | lưu ý hiểu | Chữ "u" là âm câm, đọc là /ˈɡɑːd/, không đọc thành /ɡwɑːd/. | Chữ "u" là âm câm, đọc là /ɡɑːd/, không đọc thành /ɡwɑːd/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1729 thin | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθɪn/), không đọc thành /t/ như "tin" (thiếc). | Âm đầu là /θ/ vô thanh (/θɪn/), không đọc thành /t/ như "tin" (thiếc). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1733 verb | lưu ý hiểu | Nguyên âm dài /ɜː/ (/ˈvɜːb/), không đọc thành /e/ như "web". | Nguyên âm dài /ɜː/ (/vɜːb/), không đọc thành /e/ như "web". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1737 seed | lưu ý hiểu | Nguyên âm dài /iː/ (/ˈsiːd/), không nhầm với "sit" /sɪt/. | Nguyên âm dài /iː/ (/siːd/), không nhầm với "sit" /sɪt/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1740 chart | lưu ý hiểu | Âm đầu là /tʃ/ và nguyên âm /ɑː/ (/ˈtʃɑːt/), không nhầm với "chat" /tʃæt/. | Âm đầu là /tʃ/ và nguyên âm /ɑː/ (/tʃɑːt/), không nhầm với "chat" /tʃæt/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1744 east | lưu ý hiểu | Dùng "in the east" (chỉ hướng/vùng), tính từ trước danh từ dùng "eastern". | Ở phía đông là "in the east". Trước danh từ dùng "eastern" hoặc "east" ("the east coast"). | east vẫn đứng trước danh từ | vừa |
| 1746 ordinary | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈɔːrdneri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1749 gene | lưu ý hiểu | Phát âm /ˈdʒiːn/ giống với quần "jeans", tính từ là "genetic". | Phát âm /dʒiːn/ giống phần đầu của "jeans" /dʒiːnz/, tính từ là "genetic". | gene không có /z/ cuối như jeans; bỏ dấu ˈ thừa | vừa |
| 1750 anywhere | lưu ý hiểu | Dùng "anywhere" trong câu phủ định và nghi vấn thay cho "somewhere". | Câu phủ định và câu hỏi thường dùng "anywhere" thay cho "somewhere"; trong câu khẳng định, "anywhere" là bất cứ đâu. | nghĩa và cụm đang dạy (go anywhere = đi bất cứ đâu) là câu khẳng định | vừa |
| 1758 cat | lưu ý hiểu | Nguyên âm là /æ/ bẹt (/ˈkæt/), không đọc thành /e/ như "ket". | Nguyên âm là /æ/ bẹt (/kæt/), không đọc thành /e/ như "ket". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1759 lip | lưu ý hiểu | Nguyên âm ngắn /ɪ/ (/ˈlɪp/), khác với /iː/ dài trong "leap" (nhảy vọt). | Nguyên âm ngắn /ɪ/ (/lɪp/), khác với /iː/ dài trong "leap" (nhảy vọt). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 1789 temporary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈtempəreri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1847 properly | lưu ý hiểu | Nhầm giữa tính từ "proper" và trạng từ "properly". | Không nhầm tính từ "proper" với trạng từ "properly". | câu thiếu chữ Không, đọc không ra lời khuyên | vừa |
| 1854 primarily | lưu ý hiểu | Trọng âm Anh-Anh nhấn âm hai /praɪˈmerəli/, Anh-Mỹ nhấn âm đầu /ˈpraɪmerəli/. | Anh-Anh và Anh-Mỹ đều thường nhấn âm hai /praɪˈmerəli/; người Anh còn có cách nhấn âm đầu /ˈpraɪmərəli/. | ghi ngược cách đọc Anh và Mỹ (theo bản soát Học từ sâu) | vừa |
| 1872 knock | lưu ý đọc | Chữ k không đọc. Nhớ đọc rõ âm cuối /k/ | Chữ k đầu từ không đọc. Nhớ đọc rõ âm cuối /k/ | từ có hai chữ ấy, chữ kia vẫn đọc | vừa |
| 1882 talent | lưu ý hiểu | Đi với giới từ "for" ("a talent for painting"), không dùng "talent in". | Thường đi với giới từ "for" ("a talent for painting"), không dùng "a talent to painting". | talent in có dùng, không cấm được (theo bản soát Học từ sâu) | vừa |
| 1883 breakfast | lưu ý hiểu | Không dùng mạo từ trước tên bữa ăn ("have breakfast", không nói "have a breakfast"). | Nói "have breakfast", không thêm "a", trừ khi có tính từ đứng trước ("a big breakfast"). | a big breakfast vẫn đúng | nhẹ |
| 1885 emotional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 1909 communicate | lưu ý hiểu | Dùng "communicate with sb" (giao tiếp với ai), không dùng "communicate to sb". | Dùng "communicate with sb" (giao tiếp với ai); "communicate sth to sb" là truyền đạt điều gì cho ai. | communicate sth to sb là đúng (theo bản soát Học từ sâu) | vừa |
| 1913 origin | lưu ý hiểu | Trọng âm từ "origin" và "original" đều rơi vào âm hai /əˈrɪdʒənl/ (riêng "origin" /ˈɒrɪdʒɪn/ âm đầu). | "Origin" nhấn âm đầu /ˈɒrɪdʒɪn/, còn "original" nhấn âm hai /əˈrɪdʒənl/. | câu cũ tự mâu thuẫn về trọng âm (theo bản soát Học từ sâu) | vừa |
| 1935 contemporary | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ hai | Có 4 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /kənˈtempəreri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 1945 exam | lưu ý hiểu | Dùng "take/sit an exam" (đi thi), không dùng "make an exam" hay "do an exam". | Dùng "take/sit/do an exam" (dự thi), không dùng "make an exam". | do an exam người Anh vẫn dùng (theo bản soát Học từ sâu) | vừa |
| 1949 install | lưu ý hiểu | Viết hai chữ "l" ở cuối ("install"), danh từ chỉ viết một chữ "l" ("installation"). | Viết hai chữ "l" ở cả động từ "install" và danh từ "installation". | installation có hai chữ l (theo bản soát Học từ sâu) | vừa |
| 1961 formation | nghĩa cụm | sự hình thành đá | khối đá có hình thù tự nhiên | rock formation là khối đá (theo bản soát Học từ sâu) | vừa |
| 1979 creation | lưu ý hiểu | Trọng âm rơi vào âm tiết thứ hai /kriˈeɪʃn/, khác với "create" cũng âm hai. | Trọng âm rơi vào âm tiết thứ hai /kriˈeɪʃn/, giống động từ "create" /kriˈeɪt/. | "khác với... cũng âm hai" tự mâu thuẫn (theo bản soát Học từ sâu) | vừa |
| 1983 extreme | lưu ý hiểu | Không dùng "very" trước "extreme" vì bản thân từ đã mang nghĩa mức độ cao nhất. | Nghĩa đã rất mạnh nên ít khi cần thêm "very"; trạng từ là "extremely" (extremely cold). | "không dùng very" là nói quá | nhẹ |
| 1987 lucky | lưu ý hiểu | Nguyên âm ngắn /ʌ/ (/ˈlʌki/), không đọc thành /uː/ như "look". | Nguyên âm ngắn /ʌ/ (/ˈlʌki/), không đọc thành /ʊ/ như "look". | look là /ʊ/, không phải /uː/ (theo bản soát Học từ sâu) | vừa |
| 1990 educational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 1995 plastic | lưu ý hiểu | Không nhầm "plastic surgery" là phẫu thuật thẩm mỹ, không phải phẫu thuật nhựa. | "Plastic surgery" là phẫu thuật thẩm mỹ (tạo hình), không phải "phẫu thuật nhựa". | câu cũ viết ngược, khó hiểu (theo bản soát Học từ sâu) | vừa |
| 1997 peer | lưu ý hiểu | Phát âm /ˈpɪə/ giống "pier" (bến tàu), cụm "peer pressure" rất hay gặp. | Phát âm /pɪə/ giống "pier" (bến tàu), cụm "peer pressure" rất hay gặp. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2016 thick | lưu ý hiểu | Âm đầu là /θ/ vô thanh (/ˈθɪk/), không đọc thành /t/ như "tick" (dấu tích). | Âm đầu là /θ/ vô thanh (/θɪk/), không đọc thành /t/ như "tick" (dấu tích). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2018 invitation | lưu ý hiểu | Dùng giới từ "to" ("an invitation to a party"), không dùng "invitation for". | Dùng giới từ "to" khi nói mời dự sự kiện ("an invitation to a party"), không dùng "at" hay "of". | invitation for dinner vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 2025 calm | lưu ý hiểu | Chữ "l" là âm câm, đọc là /ˈkɑːm/, không đọc thành /kɑːlm/. | Chữ "l" là âm câm, đọc là /kɑːm/, không đọc thành /kɑːlm/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2035 repair | lưu ý hiểu | Dùng cụm "under repair" (đang được sửa chữa), không dùng "in repair". | Dùng cụm "under repair" (đang được sửa chữa), không nói "in repair" với nghĩa này. | in good repair vẫn đúng (theo bản soát Học từ sâu) | nhẹ |
| 2068 confuse | lưu ý hiểu | Dùng "confuse A with B" (nhầm A với B), không dùng "confuse A and B" trong văn chuẩn. | Dùng "confuse A with B" hoặc "confuse A and B" (nhầm lẫn A và B), không dùng "confuse A to B". | confuse A and B đúng chuẩn (theo bản soát Học từ sâu) | vừa |
| 2069 wheel | lưu ý hiểu | Chữ "h" là âm câm, đọc là /ˈwiːl/, cụm "behind the wheel" nghĩa là đang lái xe. | Chữ "h" là âm câm, đọc là /wiːl/, cụm "behind the wheel" nghĩa là đang lái xe. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2077 port | lưu ý hiểu | Nguyên âm dài /ɔː/ (/ˈpɔːt/), vừa nghĩa là "cảng biển", vừa là "cổng kết nối". | Nguyên âm dài /ɔː/ (/pɔːt/), vừa nghĩa là "cảng biển", vừa là "cổng kết nối". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2079 nose | lưu ý hiểu | Nguyên âm đôi /əʊ/ (/ˈnəʊz/), cụm "blow your nose" nghĩa là xì mũi. | Nguyên âm đôi /əʊ/ (/nəʊz/), cụm "blow your nose" nghĩa là xì mũi. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2126 upset | phiên âm | /ʌpˈset/ | /ˌʌpˈset/ | cho giống pa.json | nhẹ |
| 2154 solid | loại từ | n | n,adj | rắn chắc là tính từ, các cụm đều dùng tính từ (theo bản soát Học từ sâu) | nhẹ |
| 2193 territory | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈterətɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2195 nervous | lưu ý hiểu | Đi với giới từ "about" hoặc "of" (nervous about speaking), không dùng "nervous for". | Đi với giới từ "about" hoặc "of" (nervous about speaking); "nervous for someone" là lo thay cho ai. | nervous for someone vẫn đúng (theo bản soát Học từ sâu) | nhẹ |
| 2202 transform | lưu ý hiểu | Thường dùng cấu trúc "transform A into B", không dùng "transform A to B". | Thường dùng cấu trúc "transform A into B" (biến A thành B). | transform to vẫn có người dùng (theo bản soát Học từ sâu) | nhẹ |
| 2221 entrance | lưu ý hiểu | Đi với giới từ "to" (entrance to the building), tránh dùng "entrance of". | Thường đi với giới từ "to" (entrance to the building); đừng nhầm với động từ "enter" (đi vào). | entrance of không sai, Dạng 1 cũng dùng (theo bản soát Học từ sâu) | vừa |
| 2231 constitute | lưu ý hiểu | Không dùng ở thì tiếp diễn ("is constituting") và không chia bị động. | Với nghĩa "cấu thành", không dùng ở thì tiếp diễn ("is constituting") và không chia bị động. | be constituted vẫn có ở nghĩa được thành lập; giới hạn lời cấm theo nghĩa đang dạy | nhẹ |
| 2259 portion | nghĩa cụm | khẩu phần hào phóng | khẩu phần đầy đặn | generous portion là suất ăn nhiều, không nói khẩu phần hào phóng | nhẹ |
| 2263 resistance | lưu ý hiểu | Đi với giới từ "to" ("resistance to change"), không dùng "resistance against". | Thường đi với giới từ "to" ("resistance to change" = sự phản đối thay đổi). | resistance against vẫn dùng được (theo bản soát Học từ sâu) | vừa |
| 2269 tune | lưu ý hiểu | Cụm "in tune" (đúng nhịp/hòa hợp) trái nghĩa với "out of tune" (lạc điệu). | Cụm "in tune" (đúng cao độ/hòa hợp) trái nghĩa với "out of tune" (lạc điệu). | in tune là đúng cao độ, không phải đúng nhịp (in time); trái với chính nghĩa cụm | vừa |
| 2280 conventional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 2294 approval | lưu ý hiểu | Động từ "approve of + N" cần "of", nhưng danh từ "approval" không cần. | Động từ "approve of" nghĩa là tán thành; "approve + N" nghĩa là phê duyệt chính thức. | approval vẫn đi với of, lời cũ sai (theo bản soát Học từ sâu) | vừa |
| 2295 evaluation | lưu ý hiểu | Đuôi "-ation" nhận trọng âm ngay trước nó: /ɪˌvæljuˈeɪʃn/. | Từ có đuôi "-ation" nhấn vào chính âm /eɪ/ của đuôi: /ɪˌvæljuˈeɪʃn/. | trọng âm rơi vào /eɪ/ trong đuôi, không phải ngay trước đuôi -ation | nặng |
| 2308 gaze | nghĩa cụm | nhìn chằm chằm vào | nhìn chăm chú vào | lời ghi nói gaze nhẹ nhàng hơn stare, không dịch nhìn chằm chằm | nhẹ |
| 2313 creative | lưu ý hiểu | Trọng âm rơi vào âm hai /kriˈeɪtɪv/, khác với "create" /kriˈeɪt/. | Trọng âm rơi vào âm hai /kriˈeɪtɪv/, giống động từ "create" /kriˈeɪt/. | create cũng nhấn âm hai, không khác | nặng |
| 2321 steel | lưu ý hiểu | Đồng âm với "steal" (ăn trộm) /ˈstiːl/, cần phân biệt rõ chính tả. | Đồng âm với "steal" (ăn trộm) /stiːl/, cần phân biệt rõ chính tả. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2325 pleasant | lưu ý hiểu | Viết có chữ "a" ở giữa ("pleasant"), khác với động từ "please". | Chữ "ea" đọc là /e/ (/ˈpleznt/), khác động từ "please" /pliːz/. | please cũng có chữ a ở giữa, lời cũ sai | vừa |
| 2340 league | lưu ý hiểu | Đọc một âm tiết /ˈliːɡ/, chữ "-ue" ở cuối hoàn toàn câm. | Đọc một âm tiết /liːɡ/, chữ "-ue" ở cuối hoàn toàn câm. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2343 flood | lưu ý hiểu | Chữ "oo" đọc là /ʌ/ như "blood" (/ˈflʌd/), không đọc là /uː/. | Chữ "oo" đọc là /ʌ/ như "blood" (/flʌd/), không đọc là /uː/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2355 bath | lưu ý hiểu | Phân biệt danh từ "bath" /ˈbɑːθ/ (tắm bồn) và động từ "bathe" /ˈbeɪð/ (tắm biển/rửa). | Phân biệt danh từ "bath" /bɑːθ/ (tắm bồn) và động từ "bathe" /beɪð/ (tắm biển/rửa). | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2356 blind | lưu ý hiểu | Nguyên âm "i" đọc là /aɪ/ (/ˈblaɪnd/), không đọc là /ɪ/. | Nguyên âm "i" đọc là /aɪ/ (/blaɪnd/), không đọc là /ɪ/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2364 burden | lưu ý hiểu | Đi với giới từ "on" ("a burden on someone"), không dùng "burden for". | Thường đi với giới từ "on" ("a burden on someone"); ít khi dùng "burden for". | burden for vẫn có người dùng (theo bản soát Học từ sâu) | nhẹ |
| 2368 alarm | lưu ý hiểu | Không dùng "alarm" một mình cho đồng hồ báo thức; phải nói "alarm clock". | Đặt báo thức nói "set an alarm"; còn chiếc đồng hồ báo thức là "alarm clock". | alarm một mình vẫn dùng được (theo bản soát Học từ sâu) | vừa |
| 2378 cigarette | lưu ý đọc | Có 3 âm tiết, nhấn âm thứ ba | Có 3 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˈsɪɡəret/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2380 bowl | lưu ý hiểu | Đọc là /ˈbəʊl/ (giống "goal"), không đọc là /baʊl/. | Đọc là /bəʊl/ (giống "goal"), không đọc là /baʊl/. | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2385 jury | cụm | reach a verdict | the jury reached a verdict | cụm cũ thiếu từ jury, dịch lại có bồi thẩm đoàn | vừa |
| 2385 jury | nghĩa cụm | bồi thẩm đoàn ra phán quyết | bồi thẩm đoàn đã ra phán quyết | theo cụm mới | vừa |
| 2390 wrap | lưu ý hiểu | Chữ "w" đầu từ câm (/ˈræp/), đồng âm với nhạc "rap". | Chữ "w" đầu từ câm (/ræp/), đồng âm với nhạc "rap". | từ một âm tiết không ghi dấu ˈ | nhẹ |
| 2391 harm | lưu ý hiểu | Đi với động từ "do" ("do harm to"), ngược với "make a decision". | Danh từ đi với động từ "do": "do harm to", không nói "make harm to". | "ngược với make a decision" khó hiểu | vừa |
| 2398 accurate | lưu ý hiểu | Tính từ chỉ sự chính xác của số liệu, thông tin, không dùng cho người. | Chỉ sự chính xác của số liệu, thông tin, dụng cụ đo; trạng từ là "accurately". | accurate vẫn dùng cho người (theo bản soát Học từ sâu) | vừa |
| 2401 rival | lưu ý hiểu | "Rival" đi với giới từ "for" (cạnh tranh giành cái gì), không dùng "to". | Tranh giành cái gì thì dùng "rival for" ("rivals for the title"); đối thủ của ai thì dùng "rival to/of". | rival to vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 2427 literary | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈlɪtəreri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2433 evolution | phiên âm | /iːvəˈluːʃn/ | /ˌiːvəˈluːʃn/ | thiếu dấu nhấn phụ đầu từ, như revolution /ˌrevəˈluːʃn/ | nhẹ |
| 2433 evolution | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌevəˈluːʃn/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2438 translate | lưu ý hiểu | Dùng "translate from X into Y", không dùng giới từ "to" (translate to). | Dùng "translate from X into Y"; "translate to" cũng gặp nhưng "into" là cách dùng chuẩn. | translate to không sai (theo bản soát Học từ sâu) | vừa |
| 2459 wealthy | lưu ý hiểu | "Wealthy" trang trọng hơn "rich" và chỉ dùng cho người hoặc quốc gia, không dùng cho đồ ăn. | "Wealthy" trang trọng hơn "rich", dùng cho người, gia đình, vùng, quốc gia; không dùng cho đồ ăn (nói "rich food"). | "chỉ dùng cho người hoặc quốc gia" trái với wealthy family, wealthy area | nhẹ |
| 2468 promotion | lưu ý hiểu | Dùng "get a promotion" (được thăng chức), không dùng "take a promotion". | Được thăng chức nói "get a promotion" hoặc "be promoted"; lên chức gì thì dùng "promotion to + chức vụ". | take a promotion vẫn có (nhận lời thăng chức) (theo bản soát Học từ sâu) | nhẹ |
| 2473 cream | lưu ý hiểu | Kem sữa hoặc kem bôi da đều không đếm được; dùng "a tube/tub of cream". | Kem sữa không đếm được: nói "some cream", không nói "a cream"; kem bôi da thì có thể đếm ("a skin cream"). | kem bôi da đếm được (theo bản soát Học từ sâu) | vừa |
| 2510 institutional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 2514 functional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi | nhẹ |
| 2579 excess | cụm | excess weight | in excess of | trong excess weight, excess là tính từ đọc /ˈekses/, lệch phiên âm danh từ | vừa |
| 2579 excess | nghĩa cụm | cân nặng dư thừa | vượt quá, hơn (một mức) | đi với cụm in excess of | vừa |
| 2607 guitar | lưu ý hiểu | Dùng mạo từ "the" khi nói chơi nhạc cụ: "play the guitar", không bỏ "the". | Thường nói "play the guitar"; Anh-Mỹ cũng hay bỏ "the": "play guitar". | play guitar cũng đúng (theo bản soát Học từ sâu) | vừa |
| 2620 strengthen | phiên âm | /streŋθn/ | /ˈstreŋkθn/ | thiếu dấu trọng âm | vừa |
| 2636 rear | lưu ý hiểu | Dùng cụm "at the rear of" (ở phía sau của), không dùng "on the rear of". | Cụm "at the rear of" nghĩa là ở phía sau của; "rear" trang trọng hơn "back". | on the rear of (the car) vẫn đúng, cấm là quá | vừa |
| 2643 adjustment | lưu ý hiểu | Đọc âm đầu là /ə/ và âm hai là /dʒʌst/, chữ "d" là âm câm (/əˈdʒʌstmənt/). | Hai chữ "dj" đọc chung thành một âm /dʒ/ (/əˈdʒʌstmənt/), không đọc tách thêm âm /d/. | gọi d là âm câm dễ nhầm với phiên âm /dʒ/ | vừa |
| 2647 scan | lưu ý hiểu | Gấp đôi chữ "n" khi chia: "scanned", "scanning"; trong đọc hiểu là đọc lướt tìm ý. | Gấp đôi chữ "n" khi chia: "scanned", "scanning"; trong đọc hiểu là đọc lướt để tìm một thông tin cụ thể. | đọc lướt nắm ý là skim (theo bản soát Học từ sâu) | vừa |
| 2653 resign | lưu ý hiểu | Chữ "g" là âm câm (/rɪˈzaɪn/); dùng "resign from a job", không dùng "resign a job". | Chữ "g" là âm câm (/rɪˈzaɪn/); dùng "resign from a job" hoặc "resign your post", không dùng "resign to a job". | resign one's post là đúng (theo bản soát Học từ sâu) | vừa |
| 2655 bunch | lưu ý hiểu | Dùng cho hoa, chìa khóa, chuối, nho; không dùng cho sách hay quần áo (dùng "pile"). | Dùng cho hoa, chìa khóa, chuối, nho; trong văn nói, "a bunch of" còn có nghĩa là "nhiều" (a bunch of people). | a bunch of books vẫn nói được (theo bản soát Học từ sâu) | vừa |
| 2658 ceremony | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈserəməʊni/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2677 mystery | lưu ý hiểu | Đọc là /ˈmɪstri/ (hai âm tiết chính, nuốt âm "e" ở giữa), không đọc ba âm tiết. | Thường đọc 2 âm tiết /ˈmɪstri/ (nuốt âm "e" ở giữa), đọc rõ là 3 âm tiết /ˈmɪstəri/. | đọc ba âm tiết vẫn đúng, máy giọng Mỹ cũng đọc ba | vừa |
| 2719 piano | lưu ý hiểu | Luôn có "the" khi nói chơi nhạc cụ ("play the piano"), không bỏ "the". | Thường có "the" khi nói chơi nhạc cụ ("play the piano"); Anh-Mỹ có khi bỏ "the". | người bản ngữ vẫn nói play piano (theo bản soát Học từ sâu) | vừa |
| 2726 pregnancy | nghĩa cụm | thai kỳ đầu | giai đoạn đầu thai kỳ | thai kỳ đầu dễ hiểu là lần mang thai đầu tiên | vừa |
| 2761 universe | lưu ý hiểu | Luôn đi với mạo từ "the" ("the universe") và bắt đầu bằng phụ âm /j/ nên dùng "a". | Thường đi với "the" ("the universe"); bắt đầu bằng âm /j/ nên dùng "a universe", không dùng "an". | câu cũ tự mâu thuẫn (luôn the, lại dùng a) (theo bản soát Học từ sâu) | vừa |
| 2763 empire | lưu ý hiểu | Âm cuối đọc là /ˈempaɪə/ (3 âm tiết), không đọc gọn thành 2 âm. | Đuôi "-pire" đọc /paɪə/, giống đuôi của "inspire"; nhấn âm đầu /ˈempaɪə/. | nhiều từ điển tính empire hai âm tiết, đọc gọn không sai | vừa |
| 2777 voluntary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈvɑːlənteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2790 substitute | lưu ý hiểu | "Substitute A for B" là dùng A thay cho B (ngược với "replace B with A"). | "Substitute A for B" là dùng A thay cho B, cùng nghĩa với "replace B with A". | hai cách nói cùng nghĩa, ghi "ngược với" là sai | nặng |
| 2809 abolish | lưu ý hiểu | Chỉ dùng cho luật lệ, chế độ ("abolish a tax"), không dùng cho vật thể hay cuộc họp. | Dùng cho luật lệ, chế độ, tục lệ ("abolish a tax"), không dùng cho vật thể (phá cầu, nhà là "demolish"). | abolish a meeting không hẳn sai (theo bản soát Học từ sâu) | vừa |
| 2818 adjacent | lưu ý hiểu | Luôn đi với giới từ "to" ("adjacent to the park"), không dùng "adjacent with". | Khi nói liền kề với cái gì thì dùng "to" ("adjacent to the park"), không dùng "adjacent with". | không phải luôn đi với to (adjacent rooms) (theo bản soát Học từ sâu) | nhẹ |
| 2828 amend | lưu ý hiểu | "Amend" dùng sửa văn bản luật/hợp đồng; sửa lỗi sai nhỏ dùng "correct" hoặc "mend". | "Amend" dùng sửa văn bản luật/hợp đồng; sửa lỗi sai nhỏ dùng "correct". | mend là vá, sửa đồ vật, không dùng cho lỗi sai | vừa |
| 2829 ample | lưu ý hiểu | "Ample" đứng trước danh từ không đếm được hoặc số ít (ample time), không cần "of". | Đứng ngay trước danh từ không đếm được hoặc số nhiều ("ample time", "ample opportunities"), không cần "of". | ample đi được với danh từ số nhiều (theo bản soát Học từ sâu) | vừa |
| 2835 arbitrary | lưu ý hiểu | Tiếng Anh-Anh đọc 4 âm tiết /ˈɑːbɪtrəri/, không đọc thành /ˈɑːbɪtreri/. | Anh-Anh đọc /ˈɑːbɪtrəri/, Anh-Mỹ đọc /ˈɑːrbətreri/; cả hai đều 4 âm tiết, nhấn âm đầu. | /treri/ là cách đọc Mỹ đúng, máy cũng đọc vậy | vừa |
| 2857 cautious | lưu ý hiểu | Dùng giới từ "about": "cautious about spending money", không dùng "cautious in". | Dùng giới từ "about": "cautious about spending money" (thận trọng khi tiêu tiền). | cautious in doing something vẫn đúng | vừa |
| 2881 condemn | lưu ý đọc | Chữ n không đọc. Có 2 âm tiết, nhấn âm thứ hai | Chữ n cuối không đọc. Có 2 âm tiết, nhấn âm thứ hai | từ có hai chữ ấy, chữ kia vẫn đọc | vừa |
| 2893 controversy | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkɑːntrəvɜːrsi/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 2896 cordial | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkɔːrdʒəl/ | Mỹ đọc 2 âm tiết, máy đọc khác lời ghi | nhẹ |
| 2907 debris | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /dəˈbriː/ | Mỹ nhấn âm thứ hai, máy đọc khác lời ghi | nhẹ |
| 2945 donate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nhấn âm đầu: /ˈdəʊneɪt/ | lời ghi nhấn âm hai nhưng máy nhấn âm đầu | vừa |
| 2964 endure | lưu ý hiểu | Theo sau là danh từ hoặc V-ing ("endure waiting"), không dùng "to V". | Theo sau thường là danh từ hoặc V-ing ("endure waiting"), ít dùng "to V". | từ điển vẫn có endure to do something | nhẹ |
| 2969 eradicate | nghĩa cụm | xóa đói giảm nghèo | xóa bỏ hoàn toàn nghèo đói | eradicate không phải "giảm" (theo bản soát Học từ sâu) | vừa |
| 3000 frustrate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈfrʌstreɪt/ | Mỹ nhấn âm đầu, máy đọc khác lời ghi | nhẹ |
| 3011 hostile | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈhɑːstl/ | giọng Mỹ đọc đuôi /tl/, không phải /taɪl/ | nhẹ |
| 3045 interrupt | lưu ý hiểu | Chính tả có hai chữ "r" ("interrupt"), trực tiếp theo sau là tân ngữ chỉ người. | Chính tả có hai chữ "r" ("interrupt"), theo sau trực tiếp là tân ngữ chỉ người hoặc việc, không có "to". | tân ngữ còn chỉ việc (theo bản soát Học từ sâu) | nhẹ |
| 3051 irony | lưu ý hiểu | Đọc là /ˈaɪrəni/ (âm đầu /aɪə/, chữ "r" đọc nhẹ), không đọc /ˈaɪrɒni/. | Đọc là /ˈaɪrəni/ (âm đầu /aɪ/, chữ "r" đọc rõ), không đọc /ˈaɪrɒni/. | lời cũ ghi /aɪə/ và r đọc nhẹ, trái phiên âm | vừa |
| 3054 justification | lưu ý hiểu | Đi với giới từ "for" ("no justification for violence"), không dùng "justification of". | Thường đi với giới từ "for" ("no justification for violence"); cụm "in justification of" nghĩa là để biện minh cho. | justification of vẫn có thật (theo bản soát Học từ sâu) | vừa |
| 3062 leverage | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈlevərɪdʒ/ | Mỹ đọc âm đầu khác hẳn, máy đọc khác lời ghi | nhẹ |
| 3069 mandatory | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈmændətɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3073 migrate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈmaɪɡreɪt/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3103 paradox | nghĩa cụm | nghịch lý hiển nhiên | điều có vẻ là nghịch lý | apparent ở đây là có vẻ, không phải hiển nhiên (theo bản soát Học từ sâu) | vừa |
| 3106 patent | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈpætnt/ | Mỹ đọc âm đầu khác hẳn, máy đọc khác lời ghi | nhẹ |
| 3118 practitioner | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3122 predecessor | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈpredəsesər/ | Mỹ đọc âm đầu khác hẳn, máy đọc khác lời ghi | nhẹ |
| 3124 preliminary | lưu ý đọc | Có 5 âm tiết, nhấn âm thứ hai | Có 5 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /prɪˈlɪmɪneri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3125 premature | lưu ý đọc | Đuôi -ture đọc là /tʃə(r)/. Có 3 âm tiết, nhấn âm đầu | Đuôi -ture đọc là /tʃə(r)/. Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˌpriːməˈtʃʊr/ | Mỹ nhấn âm thứ ba, máy đọc khác lời ghi | nhẹ |
| 3141 rational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 2 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 2 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3157 reproduce | lưu ý hiểu | Động từ nhấn âm cuối /ˌriːprəˈdjuːs/, danh từ "reproduction" nhấn âm bốn. | Động từ nhấn âm cuối /ˌriːprəˈdjuːs/, danh từ "reproduction" nhấn âm ba. | re-pro-duc-tion nhấn âm ba, không phải âm bốn (theo bản soát Học từ sâu) | vừa |
| 3166 sabotage | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Có 3 âm tiết, nhấn âm đầu | giọng Mỹ vẫn đọc /ˈsæbətɑːʒ/, không thành /æ/ | nặng |
| 3171 sheer | lưu ý hiểu | Chỉ đứng trước danh từ ("sheer luck"), không đứng sau động từ "be". | Nghĩa "hoàn toàn" chỉ đứng trước danh từ ("sheer luck"), không đứng sau động từ "be". | nghĩa dốc đứng vẫn đứng sau be được (theo bản soát Học từ sâu) | vừa |
| 3173 simultaneous | lưu ý hiểu | Trạng từ "simultaneously" có 5 âm tiết, trọng âm rơi vào âm thứ ba /-ˈteɪ-/. | Trạng từ "simultaneously" có 6 âm tiết, trọng âm rơi vào âm thứ ba /-ˈteɪ-/. | si-mul-ta-ne-ous-ly có 6 âm tiết (theo bản soát Học từ sâu) | vừa |
| 3173 simultaneous | lưu ý đọc | Có 5 âm tiết, nhấn âm thứ ba | Có 5 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌsaɪmlˈteɪniəs/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3196 surveillance | lưu ý hiểu | Danh từ không đếm được; viết "ei" rồi "ll" ("surveillance"), không có động từ cùng gốc. | Danh từ không đếm được; viết "ei" rồi "ll" ("surveillance"); động từ "surveil" hiếm gặp, thường dùng "monitor" hoặc "watch". | động từ surveil có thật (theo bản soát Học từ sâu) | vừa |
| 3205 testimony | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈtestɪməʊni/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3206 thorough | lưu ý đọc | Gh không đọc. Có 2 âm tiết, nhấn âm đầu | Gh không đọc. Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈθɜːrəʊ/ | giọng Mỹ đọc âm cuối /rəʊ/ | nhẹ |
| 3212 turmoil | lưu ý hiểu | Danh từ không đếm được; cụm chuẩn là "in turmoil" (không có mạo từ "a"). | Danh từ không đếm được; cụm hay dùng là "in turmoil" (đang hỗn loạn), "throw into turmoil". | in a turmoil vẫn có trong từ điển (theo bản soát Học từ sâu) | vừa |
| 3225 vulnerable | lưu ý hiểu | Luôn đi với giới từ "to" ("vulnerable to cyberattacks"), viết có chữ "l" ở giữa. | Hay đi với giới từ "to" ("vulnerable to cyberattacks"), viết có chữ "l" ở giữa. | không phải luôn có "to" (feel vulnerable) (theo bản soát Học từ sâu) | nhẹ |
| 3231 absurd | lưu ý hiểu | Chữ "s" đọc là /s/ (/əbˈsɜːd/), không đọc là /z/. | Anh-Anh đọc chữ "s" là /s/ (/əbˈsɜːd/); cũng có người đọc là /z/, nhất là người Mỹ. | từ điển nhận cả /z/ | nhẹ |
| 3257 backlash | lưu ý hiểu | Dùng giới từ "against": "a backlash against the new policy", không dùng "to". | Hay đi với giới từ "against": "a backlash against the new policy" (phản ứng dữ dội chống lại chính sách mới). | backlash to vẫn hay dùng (theo bản soát Học từ sâu) | vừa |
| 3264 brochure | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 2 âm tiết, nhấn âm đầu | Ch ở đây đọc là /ʃ/. Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /brəʊˈʃʊr/ | Mỹ nhấn âm thứ hai, máy đọc khác lời ghi | nhẹ |
| 3267 cater | lưu ý hiểu | Anh-Anh dùng "cater for someone/needs" (đáp ứng nhu cầu); Anh-Mỹ hay bỏ "for". | Đáp ứng nhu cầu: Anh-Anh hay dùng "cater for", Anh-Mỹ hay dùng "cater to". Nấu tiệc: "cater for a party" (Anh), "cater a party" (Mỹ). | thiếu cater to của Anh-Mỹ, gây hiểu sai (theo bản soát Học từ sâu) | vừa |
| 3270 clientele | lưu ý đọc | Có 3 âm tiết, nhấn âm thứ ba | Có 3 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌklaɪənˈtel/ | Mỹ đọc âm đầu khác hẳn, máy đọc khác lời ghi | nhẹ |
| 3279 congestion | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm thứ hai | Đuôi -tion ở đây đọc là /tʃən/ vì đứng sau chữ s. Có 3 âm tiết, nhấn âm thứ hai | congestion đọc /tʃən/, không phải /ʃn/ | nặng |
| 3289 culminate | lưu ý hiểu | Luôn đi với giới từ "in": "culminate in a grand ceremony", không dùng "with". | Hay đi với giới từ "in": "culminate in a grand ceremony"; cũng gặp "with", nhưng không dùng "to". | culminate with có trong từ điển (theo bản soát Học từ sâu) | vừa |
| 3302 detrimental | lưu ý hiểu | Luôn đi với giới từ "to": "detrimental to your health", không dùng "for". | Khi nói có hại cho ai/cái gì thì dùng giới từ "to": "detrimental to your health", không dùng "for". | không phải luôn có "to" (detrimental effect) (theo bản soát Học từ sâu) | nhẹ |
| 3316 embed | lưu ý đọc | Đuôi -ed đọc là /d/. Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai | embed không có đuôi -ed, đọc trọn /bed/ | nặng |
| 3325 exceptional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3335 fragmented | phiên âm | /ˈfræɡmentɪd/ | /fræɡˈmentɪd/ | Anh-Anh nhấn âm hai (như động từ fragment, đúng lời lưu ý hiểu của mục) | nặng |
| 3335 fragmented | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm đầu | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈfræɡmentɪd/ | đi theo phiên âm mới; giọng Mỹ nhấn âm đầu | nặng |
| 3339 glimpse | lưu ý hiểu | Đi với động từ "catch" và giới từ "of": "catch a glimpse of someone", không dùng "take". | Đi với động từ "catch" (hoặc "get") và giới từ "of": "catch a glimpse of someone". | take a glimpse vẫn có người dùng (theo bản soát Học từ sâu) | vừa |
| 3358 installment | lưu ý hiểu | Anh-Anh viết "instalment" (1 l), Mỹ viết "installment" (2 l); dùng "in installments". | Anh-Anh viết "instalment" (1 l), Mỹ viết "installment" (2 l); hay dùng "in installments", cũng gặp "by installments". | by instalments cũng đúng (theo bản soát Học từ sâu) | vừa |
| 3371 negligence | lưu ý hiểu | Danh từ không đếm được; dễ nhầm với "negligibility" (tính không đáng kể). | Danh từ không đếm được; dễ nhầm với tính từ "negligible" (không đáng kể). | negligibility hiếm gặp, d3 cũng nói negligible (theo bản soát Học từ sâu) | nhẹ |
| 3372 niche | lưu ý hiểu | Phát âm Anh-Anh chuẩn là /niːʃ/, tránh đọc nhầm thành /nɪtʃ/ như tiếng Mỹ. | Anh-Anh đọc /niːʃ/; Anh-Mỹ đọc /nɪtʃ/ hoặc /niːʃ/, cả hai đều đúng. | /nɪtʃ/ không phải đọc nhầm (theo bản soát Học từ sâu) | vừa |
| 3403 relocate | lưu ý đọc | Có 3 âm tiết, nhấn âm thứ ba | Có 3 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌriːˈləʊkeɪt/ | Mỹ nhấn âm thứ hai, máy đọc khác lời ghi | nhẹ |
| 3408 scenario | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ hai | Có 4 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | Mỹ đọc /səˈnæriəʊ/ | nhẹ |
| 3437 check out | phiên âm | /ˈtʃek aʊt/ | /ˌtʃek‿ˈaʊt/ | cụm động từ nhấn vào chữ sau; cho giống pa.json | vừa |
| 3442 arrivals hall | lưu ý hiểu | Chữ "arrivals" luôn có "s" ở cuối (arrivals hall, không viết arrival hall). | Tiếng Anh-Anh thường viết "arrivals" có "s" ở cuối (arrivals hall). | arrival hall vẫn được dùng nhiều nơi (theo bản soát Học từ sâu) | vừa |
| 3446 flight attendant | phiên âm | /ˈflaɪt ətendənt/ | /ˈflaɪt‿ətendənt/ | cho giống pa.json | nhẹ |
| 3449 direct flight | lưu ý hiểu | Về kỹ thuật, "non-stop" không dừng, còn "direct" có thể dừng ngắn không đổi tàu. | Về kỹ thuật, "non-stop" không dừng, còn "direct" có thể dừng ngắn nhưng không đổi máy bay. | "đổi tàu" dễ hiểu lầm là tàu hỏa | vừa |
| 3463 take off | phiên âm | /ˈteɪk ɒf/ | /ˌteɪk‿ˈɒf/ | cụm động từ nhấn vào chữ sau; cho giống pa.json | vừa |
| 3470 delayed | lưu ý hiểu | Dùng cho chuyến bay/tàu xe bị trễ; không dùng "delayed" để nói người đi học muộn. | Dùng cho chuyến bay/tàu xe bị trễ; người đi học muộn thường nói "late" (I was late for class). | người vẫn có thể be delayed (theo bản soát Học từ sâu) | vừa |
| 3470 delayed | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 2 âm tiết, nhấn âm thứ hai | Đuôi -ed đọc là /d/. Có 2 âm tiết, nhấn âm thứ hai | delayed đọc /dɪˈleɪd/, đuôi là /d/ | nặng |
| 3474 tour guide | lưu ý hiểu | Không nói "tourist guide" mà chuẩn tự nhiên là "tour guide". | "Tour guide" là cách gọi phổ biến nhất; "tourist guide" cũng có nhưng ít gặp hơn. | tourist guide là từ có thật (theo bản soát Học từ sâu) | vừa |
| 3476 sightseeing | lưu ý hiểu | Dùng cụm "go sightseeing", không nói "go to sightseeing" hay "do sightseeing". | Dùng cụm "go sightseeing" hoặc "do some sightseeing", không nói "go to sightseeing". | do some sightseeing rất phổ biến (theo bản soát Học từ sâu) | vừa |
| 3488 fully booked | cụm | completely fully booked | hotel is fully booked | completely fully booked thừa từ (theo bản soát Học từ sâu) | vừa |
| 3488 fully booked | nghĩa cụm | kín chỗ hoàn toàn | khách sạn hết phòng | completely fully booked thừa từ (theo bản soát Học từ sâu) | vừa |
| 3494 receptionist | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3593 rush hour | phiên âm | /ˈrʌʃ aʊə(r)/ | /ˈrʌʃ‿aʊə(r)/ | cho giống pa.json | nhẹ |
| 3613 scuba diving | lưu ý hiểu | Dùng "go scuba diving", không dùng "do scuba diving" | Thường nói "go scuba diving", không nói "play scuba diving" | do scuba diving vẫn được dùng (theo bản soát Học từ sâu) | vừa |
| 3623 palace | lưu ý hiểu | Chú ý âm cuối /ɪs/ (/ˈpæləs/), không đọc là /eɪs/ | Chú ý âm cuối /əs/ (/ˈpæləs/), không đọc là /eɪs/ | ghi /ɪs/ trái với chính phiên âm | vừa |
| 3644 How much is it? | phiên âm | /ˌhaʊ ˈmʌtʃ ɪz ɪt/ | /ˌhaʊ ˈmʌtʃ‿ɪz‿ɪt/ | cho giống pa.json | nhẹ |
| 3657 See you later | nghĩa cụm | gặp bạn sau nhé | hẹn gặp bạn lát nữa trong hôm nay | dịch thiếu "hôm nay" (theo bản soát Học từ sâu) | nhẹ |
| 3657 See you later | phiên âm | /ˌsiː juː ˈleɪtə(r)/ | /ˌsiː ju ˈleɪtə(r)/ | cho giống pa.json | nhẹ |
| 3662 What do you recommend? | lưu ý hiểu | Không dùng giới từ "to" sau "recommend" (recommend something) | Nói "recommend something to someone", không nói "recommend someone something" | recommend sth to sb mới đúng, lời cũ gây hiểu sai (theo bản soát Học từ sâu) | vừa |
| 3668 It's too expensive | nghĩa cụm | quá đắt | đắt quá mức | far too không phải "đắt hơn nhiều" (theo bản soát Học từ sâu) | vừa |
| 3670 I have a reservation | phiên âm | /aɪ ˈhæv ə rezəveɪʃn/ | /aɪ ˌhæv ə ˌrezəˈveɪʃn/ | reservation thiếu trọng âm, dấu nhấn chính lại đặt ở have | vừa |
| 3672 Can you call a taxi? | lưu ý hiểu | Dùng "call a taxi", không dùng "phone a taxi" | Nói "call a taxi" hoặc "phone for a taxi" | phone a taxi: Anh vẫn nói (theo bản soát Học từ sâu) | vừa |
| 3673 I need a doctor | phiên âm | /aɪ ˈniːd ə dɒktə(r)/ | /aɪ ˌniːd ə ˈdɒktə(r)/ | doctor thiếu trọng âm, dấu nhấn chính lại đặt ở need | vừa |
| 3675 goods | lưu ý hiểu | Luôn ở dạng số nhiều "goods" và chia động từ số nhiều (không có "a good") | Nghĩa hàng hoá thường dùng số nhiều "goods" và chia động từ số nhiều | "a good" có trong kinh tế học (theo bản soát Học từ sâu) | vừa |
| 3678 inventory | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈɪnvəntɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3695 depreciation | lưu ý hiểu | Trái nghĩa với "appreciation" (sự tăng giá), không phải "depreciate" | Trái nghĩa là "appreciation" (sự tăng giá); động từ là "depreciate" (mất giá, khấu hao). | câu cũ rối: "trái nghĩa với..., không phải depreciate" | vừa |
| 3699 overhead | phiên âm | /ˌəʊvəˈhed/ | /ˈəʊvəhed/ | danh từ, tính từ (overhead costs) nhấn âm đầu; phiên âm cũ là của trạng từ | nặng |
| 3699 overhead | lưu ý đọc | Có 3 âm tiết, nhấn âm thứ ba | Có 3 âm tiết, nhấn âm đầu | theo phiên âm danh từ, tính từ | nặng |
| 3699 overhead | lưu ý hiểu | Trong kinh doanh, "overheads" hoặc "overhead costs" chỉ chi phí vận hành cố định | Danh từ, tính từ (chi phí chung) nhấn âm đầu; trạng từ nghĩa "trên đầu" nhấn âm thứ ba /ˌəʊvəˈhed/. | nêu rõ trọng âm đổi theo loại từ | vừa |
| 3700 organizational | lưu ý hiểu | Tính từ chỉ đứng trước danh từ (attributive adjective), không dùng sau "be" | Thường đứng trước danh từ: "organizational skills" (kỹ năng tổ chức). | nói quá: vẫn dùng được sau be | vừa |
| 3700 organizational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 6 âm tiết, nhấn âm thứ tư | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 6 âm tiết, nhấn âm thứ tư | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3701 monetary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈmɑːnɪteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3715 equilibrium | lưu ý hiểu | Danh từ không đếm được; chú ý chính tả với chữ "u" sau "q" và "i" | Thường dùng số ít (an equilibrium), số nhiều là equilibria; chú ý chính tả với chữ "u" sau "q" và "i" | đếm được, câu mẫu cũng dùng an equilibrium (theo bản soát Học từ sâu) | vừa |
| 3718 annuity | lưu ý hiểu | Số nhiều là "annuities" (đổi y thành ies); chỉ khoản thanh toán định kỳ hàng năm | Số nhiều là "annuities" (đổi y thành ies); chỉ khoản tiền trả định kỳ (hằng tháng, hằng năm...) | không chỉ trả hằng năm (theo bản soát Học từ sâu) | vừa |
| 3733 conference | lưu ý hiểu | Trọng âm rơi vào âm tiết đầu /ˈkɒnfərəns/ (3 âm tiết, không đọc là con-fe-rence) | Trọng âm rơi vào âm tiết đầu /ˈkɒnfərəns/ (3 âm tiết), âm giữa đọc lướt, không nhấn. | câu cũ tự mâu thuẫn: con-fe-rence cũng là 3 âm tiết | vừa |
| 3753 regulatory | lưu ý đọc | Có 5 âm tiết, nhấn âm đầu | Có 5 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈreɡjələtɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3779 contractor | lưu ý đọc | Có 3 âm tiết, nhấn âm thứ hai | Có 3 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈkɑːntræktər/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3782 born | lưu ý hiểu | Luôn dùng thì quá khứ "was/were born" khi nói về việc ai đó được sinh ra | Nói ai sinh khi nào, ở đâu thì dùng "was/were born" ("I was born in Hanoi"), không nói "I born". | không phải luôn quá khứ: babies are born every day | vừa |
| 3783 restructure | lưu ý hiểu | Không dùng "restructure again" vì tiền tố "re-" đã mang nghĩa "làm lại" | Là ngoại động từ: tân ngữ đi liền sau, không thêm giới từ (restructure the team) | restructure again không sai (theo bản soát Học từ sâu) | vừa |
| 3783 restructure | loại từ | v,n | v | restructure chỉ là động từ, danh từ là restructuring | nhẹ |
| 3801 behalf | lưu ý đọc | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | giọng Mỹ đọc /æ/, thiếu lời so giọng như half, class | vừa |
| 3807 sophisticate | lưu ý hiểu | Khi là danh từ chỉ người (/səˈfɪstɪkeɪt/), âm cuối đọc là /-kət/. | Danh từ chỉ người: âm cuối đọc nhẹ là /-kət/; tính từ "sophisticated" đọc /-keɪtɪd/. | lời cũ tự mâu thuẫn (theo bản soát Học từ sâu) | vừa |
| 3807 sophisticate | phiên âm | /səˈfɪstɪkeɪt/ | /səˈfɪstɪkət/ | danh từ -ate đọc /ət/, đang trái với chính lưu ý hiểu của dòng | vừa |
| 3815 multinational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3823 operational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3834 satellite | lưu ý hiểu | Chú ý chính tả: một chữ "t" và hai chữ "l" (satellite). | Chú ý chính tả: một chữ "t" sau "sa", rồi hai chữ "l" ("sa-t-e-ll-ite"). | satellite có hai chữ t, lời cũ nói một | vừa |
| 3880 constitutional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3963 traditionally | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 3976 frontier | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /frʌnˈtɪr/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 3991 trademark | lưu ý hiểu | Danh từ đếm được, không dùng giới từ "for" khi nói sở hữu nhãn hiệu | Trademark bảo hộ nhãn hiệu, copyright bảo hộ quyền tác giả, patent bảo hộ sáng chế. | lời cũ sai: a trademark for vẫn dùng (theo bản soát Học từ sâu) | vừa |
| 3997 affiliate | lưu ý hiểu | Danh từ đọc /əˈfɪliət/, động từ đọc /əˈfɪlieɪteɪt/ | Danh từ đọc /əˈfɪliət/, động từ đọc /əˈfɪlieɪt/ | phiên âm động từ ghi thừa âm tiết (theo bản soát Học từ sâu) | vừa |
| 3997 affiliate | phiên âm | /əˈfɪlieɪt/ | /əˈfɪliət/ | app dạy danh từ (chi nhánh) mà ghi phiên âm động từ | nặng |
| 4004 slump | lưu ý hiểu | Dùng "a slump in + N" khi chỉ sự sụt giảm kéo dài | Dùng "a slump in + N" khi nói sự sụt giảm mạnh, đột ngột: "a slump in sales". | slump là giảm mạnh, đột ngột, không phải nhất thiết kéo dài | vừa |
| 4020 amortization | phiên âm | /əˌmɔːtəˈzeɪʃn/ | /əˌmɔːtaɪˈzeɪʃn/ | Anh-Anh đọc /taɪ/, như các từ -ization khác trong app | nhẹ |
| 4024 nationalist | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4040 opt | lưu ý hiểu | Nội động từ, PHẢI đi kèm giới từ "for" hoặc "to + V" (không nói "opt a plan") | Nội động từ: đi với "for", "to + V" hoặc "in/out" (opt out of a scheme), không nói "opt a plan". | nói quá "PHẢI đi kèm for hoặc to V", còn opt in/out | vừa |
| 4053 repurchase | lưu ý hiểu | Nhấn âm ba /ˌriːˈpɜːtʃəs/, nghĩa là mua lại chính thứ đã bán/phát hành | Nhấn âm hai /ˌriːˈpɜːtʃəs/, nghĩa là mua lại chính thứ đã bán/phát hành | trọng âm ở âm hai, không phải âm ba (theo bản soát Học từ sâu) | vừa |
| 4095 virtue | lưu ý hiểu | Đọc /ˈvɜːtʃuː/, không đọc /ˈvɜːtjuː/ | Đuôi "-tue" ở đây đọc là /tʃuː/: /ˈvɜːtʃuː/. | /ˈvɜːtjuː/ vẫn được từ điển nhận, không nên cấm | vừa |
| 4096 flee | lưu ý hiểu | Động từ bất quy tắc: flee - fled - fled (không dùng "flee from" quá rườm rà khi có tân ngữ trực tiếp) | Động từ bất quy tắc: flee - fled - fled; dùng được cả "flee the city" và "flee from the city" | flee from vẫn đúng, lời cũ sai (theo bản soát Học từ sâu) | vừa |
| 4097 timely | loại từ | adj,adv | adj | bài dạy chỉ là tính từ (theo bản soát Học từ sâu) | nhẹ |
| 4103 unemployed | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 3 âm tiết, nhấn âm thứ ba | Đuôi -ed đọc là /d/. Có 3 âm tiết, nhấn âm thứ ba | unemployed kết thúc /ɔɪd/, đuôi -ed là /d/ không phải /ɪd/ | nặng |
| 4129 generic | lưu ý hiểu | Trong y tế/dược, "generic" là thuốc gốc cùng hoạt chất với biệt dược giá rẻ hơn | "Generic drug" có cùng hoạt chất với biệt dược nhưng thường rẻ hơn và không mang tên hãng gốc. | câu cũ dễ hiểu thành biệt dược rẻ hơn | vừa |
| 4130 questionnaire | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm thứ ba | Chữ "ti" ở đây đọc là /tʃ/, như trong "question". Có 3 âm tiết, nhấn âm thứ ba | questionnaire đọc /tʃə/, không có /ʃn/ | nặng |
| 4135 unchanged | lưu ý hiểu | Thường đứng sau các động từ liên kết như "remain", "stay", "keep" | Thường đứng sau "remain", "stay" (remain unchanged) hoặc trong "keep something unchanged". | keep cần tân ngữ, không phải động từ liên kết ở đây | nhẹ |
| 4158 calendar | lưu ý hiểu | Chú ý chính tả kết thúc bằng "-ar", không viết "-er" như "calendar" | Chú ý chính tả kết thúc bằng "-ar", không viết "-er" (sai: "calender") | viết nhầm chính từ đúng (theo bản soát Học từ sâu) | vừa |
| 4174 solar | lưu ý hiểu | Luôn đi với các danh từ như "power", "energy", "panel", "system" | Hay đi trước các danh từ như "power", "energy", "panel", "system" | không phải luôn: solar eclipse, solar heating | nhẹ |
| 4196 shed | lưu ý đọc | Đuôi -ed đọc là /d/ | Nhớ đọc rõ âm cuối /d/ | shed không có đuôi -ed, đây là từ gốc | vừa |
| 4227 conditional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4231 prescribe | lưu ý hiểu | Cấu trúc "prescribe something for someone" hoặc "prescribe to V", không nói "prescribe drug". | Cấu trúc "prescribe something for someone" hoặc "prescribe someone something", không nói "prescribe someone to V". | prescribe to V không phải cấu trúc đúng (theo bản soát Học từ sâu) | vừa |
| 4232 explicitly | lưu ý hiểu | Trái nghĩa là "implicitly" (ngầm hiểu); tránh nhầm với "explicitly" và "exclusively". | Trái nghĩa là "implicitly" (ngầm hiểu); tránh nhầm với "exclusively" (dành riêng, chỉ riêng). | bảo tránh nhầm với chính từ đó (theo bản soát Học từ sâu) | vừa |
| 4236 sacrifice | nghĩa cụm | sự hy sinh | chịu hy sinh | nghĩa thiếu động từ (theo bản soát Học từ sâu) | nhẹ |
| 4241 tier | lưu ý hiểu | Phát âm Anh-Anh chuẩn là /tɪə(r)/ (1 âm tiết dài), tránh nhầm với "tear" (nước mắt/xé). | Đọc giống hệt "tear" (nước mắt) /tɪə(r)/, khác "tear" (xé) /teə(r)/; đừng viết nhầm. | câu cũ làm tưởng tear (nước mắt) đọc khác tier | vừa |
| 4243 acre | nghĩa cụm | trang trại rộng hàng trăm mẫu Anh | trang trại rộng một trăm mẫu Anh | hundred-acre là một trăm, không phải hàng trăm (theo bản soát Học từ sâu) | nhẹ |
| 4302 vocabulary | lưu ý đọc | Có 5 âm tiết, nhấn âm thứ hai | Có 5 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /vəʊˈkæbjəleri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4326 dictionary | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi; phiên âm ghi /ʃən/ | nhẹ |
| 4326 dictionary | lưu ý hiểu | Đếm được, số nhiều là "dictionaries"; dùng giới từ "in" ("look up in a dictionary"). | Đếm được, số nhiều là "dictionaries"; dùng giới từ "in" ("look a word up in a dictionary"). | câu mẫu thiếu tân ngữ của look up | nhẹ |
| 4333 rhythm | lưu ý đọc | Chữ h không đọc. Có 2 âm tiết, nhấn âm đầu | Chữ h đầu tiên không đọc. Có 2 âm tiết, nhấn âm đầu | từ có hai chữ ấy, chữ kia vẫn đọc | vừa |
| 4351 separation | lưu ý hiểu | Dùng "separation from" hoặc "separation between" (không dùng "of") | Dùng "separation from" hoặc "separation between A and B"; "separation of" dùng khi nói tách các phần với nhau (separation of powers). | separation of powers vẫn đúng (theo bản soát Học từ sâu) | vừa |
| 4357 scholarship | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 3 âm tiết, nhấn âm đầu | Ch ở đây đọc là /k/. Có 3 âm tiết, nhấn âm đầu | sch ở đây đọc /sk/, ch là /k/ | nặng |
| 4366 outer | lưu ý hiểu | Trái nghĩa với "inner" (bên trong); không dùng cho vị trí đứng một mình | Trái nghĩa với "inner" (bên trong); chỉ đứng trước danh từ: "the outer layer". | câu cũ tối nghĩa | nhẹ |
| 4367 recipe | lưu ý hiểu | Đếm được; phát âm /ˈresəpi/, không đọc thành /rɪˈsiːp/ như "receipt" | Đếm được; phát âm /ˈresəpi/ (3 âm tiết), không nhầm với "receipt" /rɪˈsiːt/ (biên lai) | receipt đọc /rɪˈsiːt/, không phải /rɪˈsiːp/ | nặng |
| 4381 swell | cụm | ankle swell | ankles swell | ankle swell sai ngữ pháp (thiếu chia) | vừa |
| 4381 swell | nghĩa cụm | mắt cá chân sưng | mắt cá chân sưng lên | theo cụm mới | nhẹ |
| 4389 revolutionary | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌrevəˈluːʃəneri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm; -tion ở giữa từ, không phải đuôi | vừa |
| 4406 flesh | cụm | fresh flesh | flesh and blood | fresh flesh không tự nhiên (theo bản soát Học từ sâu) | vừa |
| 4406 flesh | nghĩa cụm | thịt tươi / phần thịt | người bằng xương bằng thịt, ruột thịt | fresh flesh không tự nhiên (theo bản soát Học từ sâu) | vừa |
| 4429 bleed | cụm | nose bleed / bleed from the nose | bleed from the nose | cụm cũ ghép hai cụm bằng "/", nose bleed là danh từ viết liền nosebleed | nhẹ |
| 4434 monkey | lưu ý hiểu | Số nhiều thêm -s: monkeys; đọc /ˈmʌŋki/ | Số nhiều chỉ thêm -s: "monkeys", đọc /ˈmʌŋkiz/ | lời cũ dễ hiểu là monkeys đọc /ˈmʌŋki/ | nhẹ |
| 4451 commentary | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈkɑːmənteri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4459 diagnose | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˌdaɪəɡˈnəʊs/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4466 hormone | lưu ý hiểu | Đếm được; nhấn âm đầu /ˈhɔːməʊn/, viết đúng chính tả có "o" ở cuối | Đếm được; nhấn âm đầu /ˈhɔːməʊn/, viết đúng chính tả có "e" ở cuối | chữ cuối là e, không phải o (theo bản soát Học từ sâu) | vừa |
| 4475 dictate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈdɪkteɪt/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4487 vein | cụm | blood vein | varicose vein | blood vein không tự nhiên trong tiếng Anh | nhẹ |
| 4487 vein | nghĩa cụm | tĩnh mạch | tĩnh mạch bị giãn | theo cụm mới | nhẹ |
| 4488 vitamin | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈvaɪtəmɪn/ | Anh và Mỹ đọc khác hẳn mà chưa ghi | vừa |
| 4519 halfway | lưu ý đọc | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai | Chữ l không đọc. Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ nên nghe hơi khác: âm /ɑː/ thành /æ/, như chữ a trong cat | giọng Mỹ đọc /æ/, thiếu lời so giọng như half, class | vừa |
| 4568 aluminum | lưu ý hiểu | Chính tả Anh-Anh chuẩn là "aluminum" theo danh sách hoặc "aluminium" tùy từ điển; không đếm được | Anh-Mỹ viết "aluminum" và đọc /əˈluːmɪnəm/; Anh-Anh viết "aluminium" và đọc /ˌæljəˈmɪniəm/; không đếm được | nói sai: Anh-Anh chuẩn là aluminium (theo bản soát Học từ sâu) | vừa |
| 4586 vowel | lưu ý hiểu | Trong tiếng Anh, nguyên âm là a, e, i, o, u (và đôi khi y); phân biệt với "consonant" (phụ âm) | Các chữ cái nguyên âm là a, e, i, o, u (đôi khi cả y); phân biệt với "consonant" (phụ âm) | a, e, i, o, u là chữ cái, còn âm nguyên âm tiếng Anh nhiều hơn | nhẹ |
| 4588 composite | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /kəmˈpɑːzɪt/ | giọng Mỹ nhấn âm hai, trái với lời "nhấn âm đầu" | vừa |
| 4590 rotate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈrəʊteɪt/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4611 evolutionary | phiên âm | /iːvəˈluːʃənəri/ | /ˌiːvəˈluːʃənəri/ | thiếu dấu nhấn phụ, lệch với lưu ý hiểu | nhẹ |
| 4611 evolutionary | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 6 âm tiết, nhấn âm thứ ba | Đuôi -tion đọc là /ʃn/. Có 6 âm tiết, nhấn âm thứ ba. Máy đọc giọng Mỹ là /ˌevəˈluːʃəneri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4628 optical | nghĩa cụm | ảo giác quang học | ảo ảnh quang học | illusion ở đây là ảo ảnh (theo bản soát Học từ sâu) | nhẹ |
| 4645 ecological | phiên âm | /iːkəˈlɒdʒɪkl/ | /ˌiːkəˈlɒdʒɪkl/ | thiếu dấu nhấn phụ, lệch với lưu ý hiểu | nhẹ |
| 4646 rainfall | lưu ý hiểu | Danh từ không đếm được hoặc đếm được; trái nghĩa trong khí hậu là "drought" (hạn hán) | Thường không đếm được; "drought" (hạn hán) là khi lượng mưa quá ít trong thời gian dài | drought không phải từ trái nghĩa của lượng mưa | nhẹ |
| 4655 nationalism | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 4 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4672 lever | lưu ý hiểu | Giọng Anh-Anh đọc /ˈliːvə(r)/, khác với "leave" và "level" | Giọng Anh-Anh đọc /ˈliːvə(r)/, giọng Mỹ (giọng máy) đọc /ˈlevər/ | âm đầu giống hệt leave nên ghi "khác leave" gây nhầm; nói rõ giọng Mỹ | vừa |
| 4676 whichever | loại từ | pron | det,pron | cụm whichever way dùng như từ hạn định | nhẹ |
| 4685 characterization | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 6 âm tiết, nhấn âm thứ năm | Ch ở đây đọc là /k/. Có 6 âm tiết, nhấn âm thứ năm | ch trong character đọc /k/, không phải /ʃ/ | nặng |
| 4703 enclose | lưu ý hiểu | Thường dùng cho thư/tài liệu gửi kèm; không nhầm với "enclose" và "disclose" | Thường dùng cho thư/tài liệu gửi kèm; không nhầm với "disclose" (tiết lộ) | tự nhắc nhầm với chính enclose (theo bản soát Học từ sâu) | vừa |
| 4704 technician | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 3 âm tiết, nhấn âm thứ hai | Ch ở đây đọc là /k/. Có 3 âm tiết, nhấn âm thứ hai | technician đọc /tekˈnɪʃn/, ch là /k/ | nặng |
| 4709 cafeteria | phiên âm | /ˌkæfəˈtɪərɪə/ | /ˌkæfəˈtɪəriə/ | đuôi -ria đọc /riə/ | nhẹ |
| 4709 cafeteria | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ ba | Có 5 âm tiết, nhấn âm thứ ba | đếm sai số âm tiết | vừa |
| 4715 oval | loại từ | adj | adj,n | nghĩa hình bầu dục là danh từ | nhẹ |
| 4721 reschedule | lưu ý hiểu | Trọng âm rơi vào âm tiết thứ ba "-dule"; giọng Anh-Anh đọc /ˈʃedjuːl/ | Trọng âm chính rơi vào âm tiết thứ hai "-sched-"; giọng Anh-Anh đọc /ˌriːˈʃedjuːl/ | ghi sai vị trí trọng âm (theo bản soát Học từ sâu) | vừa |
| 4721 reschedule | lưu ý đọc | Ch ở đây đọc là /ʃ/. Có 3 âm tiết, nhấn âm thứ hai | Cụm chữ sch ở đây đọc là /ʃ/. Có 3 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˌriːˈskedʒuːl/ | cả sch đọc /ʃ/, và giọng máy (Mỹ) đọc /sk/, giống lời ghi ở schedule | vừa |
| 4727 explanatory | lưu ý đọc | Có 4 âm tiết, nhấn âm thứ hai | Có 4 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ɪkˈsplænətɔːri/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4734 café | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /kæˈfeɪ/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4738 fitness | lưu ý hiểu | Danh từ không đếm được; không nhầm với "fitness" và "fit" (vừa vặn/khỏe) | Danh từ không đếm được; không nhầm với tính từ "fit" (khỏe, vừa vặn) | tự nhắc nhầm với chính fitness (theo bản soát Học từ sâu) | vừa |
| 4742 unreal | lưu ý hiểu | Nhấn trọng âm vào "-real", không đọc nhầm với "unreal" như "unlike" | Nhấn trọng âm vào "-real"; "unreal" là như không có thật, khác "fake" (đồ giả) | câu cũ vô nghĩa (theo bản soát Học từ sâu) | vừa |
| 4781 stationery | phiên âm | /ˈsteɪʃnri/ | /ˈsteɪʃənri/ | từ có 3 âm tiết, từ điển ghi /ˈsteɪʃənri/ | vừa |
| 4781 stationery | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 2 âm tiết, nhấn âm đầu | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈsteɪʃəneri/ | sta-tion-ery có 3 âm tiết, không phải 2; giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | nặng |
| 4787 affordable | lưu ý hiểu | Không dùng "can afford" lặp lại cùng nghĩa một cách thừa | Affordable là tính từ; động từ là "afford", hay dùng "can afford something" (đủ tiền mua gì) | lời cũ khó hiểu | nhẹ |
| 4793 hike | nghĩa cụm | đi leo núi | đi bộ đường dài | prices hike sai, hike không phải leo núi (theo bản soát Học từ sâu) | vừa |
| 4796 trainee | lưu ý hiểu | Nhấn âm cuối /ˌtreɪniː/, chỉ người học việc | Nhấn âm cuối /ˌtreɪˈniː/, chỉ người học việc | thiếu dấu trọng âm chính ở âm cuối (theo bản soát Học từ sâu) | vừa |
| 4796 trainee | phiên âm | /ˌtreɪniː/ | /ˌtreɪˈniː/ | thiếu dấu trọng âm chính ở âm cuối | nặng |
| 4796 trainee | lưu ý đọc | (để trống) | Có 2 âm tiết, nhấn âm thứ hai | thiếu lời nhắc nhấn âm cuối | vừa |
| 4803 lately | cụm | have you seen lately | have you seen her lately | cụm thiếu tân ngữ, sai ngữ pháp | vừa |
| 4803 lately | nghĩa cụm | gần đây bạn có gặp | gần đây bạn có gặp cô ấy không | theo cụm đã sửa, dịch đủ câu | vừa |
| 4816 spite | lưu ý hiểu | Không nhầm cấu trúc "in spite of + N/V-ing" với "despite" | "In spite of" và "despite" cùng nghĩa, đều đi với N/V-ing; "despite" không có "of" | lời cũ khiến tưởng hai cấu trúc khác nghĩa | vừa |
| 4823 buffet | loại từ | n,adj | n | buffet không phải tính từ (theo bản soát Học từ sâu) | vừa |
| 4823 buffet | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /bəˈfeɪ/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4830 delete | lưu ý hiểu | Viết một chữ "t" sau "e", không viết "dellete" | Viết một chữ "l" (delete), không viết "dellete" | ghi nhầm chữ t (theo bản soát Học từ sâu) | vừa |
| 4835 intern | lưu ý hiểu | Nhấn âm một /ˈɪntɜːn/ khi là danh từ, âm hai khi là động từ | Nghĩa thực tập thì nhấn âm một /ˈɪntɜːn/; động từ nghĩa "giam giữ" mới nhấn âm hai | động từ "thực tập" vẫn nhấn âm một (theo bản soát Học từ sâu) | vừa |
| 4840 optional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 3 âm tiết, nhấn âm đầu | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 3 âm tiết, nhấn âm đầu | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4862 conditioner | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4867 economical | phiên âm | /iːkəˈnɒmɪkl/ | /ˌiːkəˈnɒmɪkl/ | thiếu dấu nhấn phụ | nhẹ |
| 4867 economical | lưu ý hiểu | Khác với "economic" (thuộc về kinh tế vĩ mô) | Economical là tiết kiệm, ít tốn kém; "economic" là thuộc về kinh tế. | economic là thuộc về kinh tế nói chung, không riêng vĩ mô | vừa |
| 4889 vacuum | loại từ | n | n,v | câu dùng đúng dạy cả động từ (theo bản soát Học từ sâu) | vừa |
| 4897 promotional | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 4 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 4899 temporarily | lưu ý đọc | Có 4 âm tiết, nhấn âm đầu | Có 4 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˌtempəˈrerəli/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 4919 inexperience | cụm | lack of experience | due to inexperience | cụm cũ không chứa từ inexperience | vừa |
| 4919 inexperience | nghĩa cụm | sự thiếu kinh nghiệm | do thiếu kinh nghiệm | theo cụm đã sửa | vừa |
| 4930 alternate | lưu ý hiểu | Alternate đọc /ˈɔːltənət/ khi là tính từ; dùng alternate between A and B. | Khi là tính từ, giọng Anh đọc /ɔːlˈtɜːnət/, giọng Mỹ đọc /ˈɔːltərnət/; động từ dùng alternate between A and B. | cách đọc tính từ ghi trước đây là của giọng Mỹ, Anh-Anh nhấn âm hai | nặng |
| 4950 remodel | lưu ý hiểu | Giọng Anh-Anh viết một chữ l (remodel), dạng V-ing là remodeling | Anh-Mỹ viết remodeling, remodeled (một chữ l); Anh-Anh viết remodelling, remodelled (hai chữ l) | Anh-Anh viết hai chữ l (theo bản soát Học từ sâu) | vừa |
| 4963 programmer | lưu ý hiểu | Giọng Anh-Anh viết hai chữ m và r (programmer) | Viết hai chữ m (programmer), không viết "programer" | giải thích chính tả khó hiểu (theo bản soát Học từ sâu) | nhẹ |
| 4974 unsure | lưu ý hiểu | Thường đi với "about" hoặc "whether", ít dùng "of" tự nhiên bằng sure | Thường đi với "about", "of" hoặc "whether" (unsure about/of something) | unsure of vẫn rất thường dùng, lời cũ khó hiểu | vừa |
| 4978 ceiling | lưu ý hiểu | Quy tắc i trước e sau c: viết "ceiling", không viết "cieling" | Sau chữ c viết "ei": viết "ceiling", không viết "cieling". | quy tắc ghi ngược: "i trước e sau c" lại thành cie | nặng |
| 4979 colorful | lưu ý hiểu | Giọng Anh-Anh bỏ chữ u của colour khi thêm -ful (colorful) | Anh-Mỹ viết "colorful", Anh-Anh viết "colourful"; đuôi -ful chỉ có một chữ l | Anh-Anh vẫn giữ chữ u (theo bản soát Học từ sâu) | vừa |
| 4986 safely | lưu ý hiểu | Thêm -ly vào "safe" (safely), không viết "safely" thành "safe-ly" | Thêm -ly vào "safe", giữ nguyên chữ e: "safely" | lời cũ luẩn quẩn | nhẹ |
| 4987 unspecified | lưu ý hiểu | Tiền tố un- đứng trước "specified", không viết "non-specified" | Nghĩa là "không được nêu rõ", khác "unspecific" (chung chung, không cụ thể) | non-specified vẫn có dùng (theo bản soát Học từ sâu) | nhẹ |
| 4987 unspecified | lưu ý đọc | Đuôi -ed đọc là /ɪd/. Có 4 âm tiết, nhấn âm thứ hai | Đuôi -ed đọc là /d/. Có 4 âm tiết, nhấn âm thứ hai | unspecified kết thúc bằng /faɪd/, đuôi -ed đọc /d/ | nặng |
| 5000 recreational | lưu ý hiểu | Nhấn trọng âm ở -a- (recreational), không đọc giống "recreation" | Trọng âm ở -a- (/ˌrekriˈeɪʃnl/) giống "recreation"; đầu từ đọc /ˌrekri/, không đọc /ˌriːkri/ | recreation cũng nhấn ở -a- (theo bản soát Học từ sâu) | vừa |
| 5000 recreational | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 4 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 5 âm tiết (re-cre-a-tion-al), nhấn âm thứ ba | recreational có 5 âm tiết, không phải 4; -tion ở giữa từ, không phải đuôi | nặng |
| 5001 rehearse | lưu ý hiểu | Chữ h đứng sau r vẫn phát âm là /rɪˈhɜːs/, không đọc /riː-hɜːs/ | Chữ h ở giữa từ vẫn đọc rõ: /rɪˈhɜːs/ | h đứng sau e, không phải sau r | nhẹ |
| 5004 seasonal | lưu ý hiểu | Thêm -al vào "season", đọc là /ˈsiːzənl/ (hai âm tiết cuối) | Dễ nhầm "seasonal" (theo mùa) với "seasonable" (đúng với thời tiết của mùa) | "hai âm tiết cuối" vô nghĩa (theo bản soát Học từ sâu) | nhẹ |
| 5012 massage | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /məˈsɑːʒ/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 5016 referee | lưu ý hiểu | Trọng âm rơi vào âm tiết cuối (-ree), viết hai chữ f và hai chữ e | Trọng âm rơi vào âm tiết cuối (-ree); viết một chữ f, cuối từ có hai chữ e | referee chỉ có một chữ f | nặng |
| 5017 referral | phiên âm | /rɪˈfɜːrl/ | /rɪˈfɜːrəl/ | thiếu âm ə, đủ ba âm tiết | vừa |
| 5017 referral | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 3 âm tiết, nhấn âm thứ hai | đếm sai số âm tiết | vừa |
| 5019 runner | lưu ý hiểu | Có hai chữ n (runner), không dùng cho người chạy bộ thay "jogger" khi chỉ đi bộ nhanh | Viết hai chữ n ở giữa (runner); "jogger" là người chạy chậm để tập thể dục | lời cũ rối, sai về jogger (theo bản soát Học từ sâu) | nhẹ |
| 5022 surf | lưu ý hiểu | Lướt sóng là "surf the waves", không dùng "surf to" khi lướt mạng | Đi lướt sóng là "go surfing" hoặc "surf the waves"; lướt mạng là "surf the Internet". | lời cũ rối, trộn hai nghĩa | vừa |
| 5043 sauna | phiên âm | /ˈsɑːnə/ | /ˈsɔːnə/ | Anh-Anh đọc /ˈsɔːnə/ (hoặc /ˈsaʊnə/), không đọc /ˈsɑːnə/ | nặng |
| 5043 sauna | lưu ý hiểu | Phát âm là /ˈsɑːnə/, đi với "in a sauna" hoặc "to the sauna" | Phát âm là /ˈsɔːnə/ hoặc /ˈsaʊnə/, đi với "in a sauna" hoặc "to the sauna" | theo phiên âm đã sửa | nặng |
| 5047 translator | lưu ý hiểu | Nhấn trọng âm ở -late-, không đọc là /ˈtrænsleɪtə/ | Giọng Anh nhấn trọng âm ở -late-; giọng Mỹ có khi nhấn âm đầu | giọng Mỹ vẫn có cách nhấn âm đầu | nhẹ |
| 5055 discontinue | lưu ý hiểu | Trang trọng hơn "stop", không dùng "discontinue to V" phổ biến bằng "discontinue V-ing" | Trang trọng hơn "stop"; sau "discontinue" dùng danh từ hoặc V-ing, không dùng "to V" | lời cũ khiến tưởng discontinue to V dùng được | vừa |
| 5064 ideally | nghĩa cụm | lý tưởng phù hợp | cực kỳ phù hợp | "lý tưởng phù hợp" không tự nhiên trong tiếng Việt | nhẹ |
| 5067 introductory | lưu ý hiểu | Nhấn trọng âm âm tiết thứ hai "-trod-"; dễ đọc thiếu âm tiết | Trọng âm chính ở âm tiết thứ ba "-duc-" (/ˌɪntrəˈdʌktəri/); đọc đủ năm âm tiết | trọng âm không ở âm tiết thứ hai (theo bản soát Học từ sâu) | vừa |
| 5071 pasta | lưu ý đọc | Có 2 âm tiết, nhấn âm đầu | Có 2 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈpɑːstə/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 5097 enjoyable | lưu ý hiểu | Dễ viết sai chính tả thiếu chữ "e" trước "-able" | Viết thẳng "enjoy" + "-able", không thêm chữ e ở giữa ("enjoyeable" là sai) | enjoyable không có e trước -able (theo bản soát Học từ sâu) | vừa |
| 5105 nationwide | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 2 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 3 âm tiết, nhấn âm thứ ba | đếm sai số âm tiết (na-tion-wide); -tion ở giữa từ, không phải đuôi | vừa |
| 5120 urgently | lưu ý hiểu | Nhấn trọng âm âm tiết đầu /ˈɜːdʒəntli/; không viết nhầm thành "urgently" -> "urgentlly" | Nhấn trọng âm âm tiết đầu /ˈɜːdʒəntli/; tính từ là "urgent", danh từ là "urgency" | lời cũ ghi từ đúng là viết nhầm (theo bản soát Học từ sâu) | nhẹ |
| 5122 bean | nghĩa cụm | đậu xanh/đậu cô-ve | đậu cô-ve | đậu xanh là mung bean (theo bản soát Học từ sâu) | vừa |
| 5128 dive | lưu ý hiểu | Quá khứ phân từ là "dived" (hoặc "dove" trong Anh-Mỹ); có nghĩa bóng "lao xuống/giảm mạnh" | Quá khứ là "dived" (Anh-Mỹ còn dùng "dove"), quá khứ phân từ là "dived"; có nghĩa bóng "lao xuống/giảm mạnh" | dove không phải quá khứ phân từ (theo bản soát Học từ sâu) | vừa |
| 5142 uncomfortable | lưu ý hiểu | Thường rút gọn âm khi nói thành /ʌnˈkʌmftəbl/ (ba hoặc bốn âm tiết) | Thường đọc rút gọn /ʌnˈkʌmftəbl/ (bốn âm tiết) | un-comf-ta-ble có 4 âm tiết, không thể là 3 | vừa |
| 5158 internationally | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 5166 vacate | lưu ý đọc | Có 2 âm tiết, nhấn âm thứ hai | Có 2 âm tiết, nhấn âm thứ hai. Máy đọc giọng Mỹ là /ˈveɪkeɪt/ | giọng Mỹ (giọng máy) đọc khác hẳn phiên âm và lời đếm âm | vừa |
| 5171 anew | lưu ý hiểu | Trạng thái trang trọng hoặc văn chương hơn "again" hay "afresh" | Sắc thái trang trọng hoặc văn chương hơn "again" | "Trạng thái" sai chữ; afresh cũng trang trọng (theo bản soát Học từ sâu) | nhẹ |
| 5176 circuit | lưu ý hiểu | Đọc là /ˈsɜːkɪt/, âm "ui" đọc như /ɜː/; không nhầm với "circle" | Đọc là /ˈsɜːkɪt/, chữ "ir" đọc /ɜː/, chữ "ui" đọc /ɪ/; không nhầm với "circle" | "ui" không đọc /ɜː/ (theo bản soát Học từ sâu) | vừa |
| 5188 hamburger | lưu ý hiểu | Hamburger là danh từ đếm được, cần a hoặc an thích hợp khi ở số ít. | Hamburger là danh từ đếm được, số ít cần mạo từ a (a hamburger). | không bao giờ dùng an hamburger (theo bản soát Học từ sâu) | vừa |
| 5210 waive | nghĩa cụm | miễn phí | miễn một khoản phí | "miễn phí" dễ hiểu thành free | vừa |
| 5211 additionally | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ hai | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ hai | -tion ở giữa từ, không phải đuôi | nhẹ |
| 5248 revolutionize | lưu ý đọc | Đuôi -tion đọc là /ʃn/. Có 5 âm tiết, nhấn âm thứ ba | Chữ -tion- ở giữa từ đọc là /ʃən/. Có 5 âm tiết, nhấn âm thứ ba | -tion ở giữa từ, không phải đuôi | nhẹ |
| 5270 hurricane | lưu ý đọc | Có 3 âm tiết, nhấn âm đầu | Có 3 âm tiết, nhấn âm đầu. Máy đọc giọng Mỹ là /ˈhɜːrəkeɪn/ | giọng Mỹ đọc âm cuối /keɪn/ | nhẹ |
| 5283 underground | lưu ý hiểu | The Underground chỉ hệ thống tàu điện ngầm, đặc biệt tại London. | The Underground (tàu điện ngầm, nhất là ở London) nhấn âm đầu /ˈʌndəɡraʊnd/; trạng từ "dưới lòng đất" nhấn âm cuối. | app dạy cả nghĩa tàu điện ngầm, nghĩa ấy nhấn âm đầu | vừa |
| 5299 part-time | lưu ý hiểu | Nói "a part-time job", không nói "a half-time job". | Đứng trước danh từ (a part-time job) hoặc sau động từ work (work part-time). | half-time job có thật (làm nửa thời gian) (theo bản soát Học từ sâu) | vừa |
| 5309 set up | phiên âm | /ˌset ˈʌp/ | /ˌset‿ˈʌp/ | cụm động từ nhấn vào chữ sau; cho giống pa.json | nhẹ |
| 5354 of course | phiên âm | /ɒv kɔːs/ | /əv kɔːs/ | of ở đây luôn đọc yếu /əv/ như mọi cụm khác trong app | vừa |
| 5355 for example | phiên âm | /fɔː(r)‿ɪɡˈzɑːmpl/ | /fər‿ɪɡˈzɑːmpl/ | for đứng trước nguyên âm đọc yếu /fər/, nối sang example | nhẹ |
| 5461 as soon as | phiên âm | /æz suːn‿æz/ | /əz suːn‿əz/ | as trong cụm này đọc yếu /əz/ | nhẹ |
| 5462 as well as | phiên âm | /æz wel‿æz/ | /æz wel‿əz/ | as thứ hai luôn đọc yếu /əz/, như dòng as far as I know | nhẹ |
| 5538 wind down | phiên âm | /wɪnd daʊn/ | /waɪnd daʊn/ | wind down (thư giãn dần) là động từ wind /waɪnd/, không phải gió /wɪnd/ | nặng |

### cum.json (18)

| Từ | Ô | Cũ | Mới | Lí do | Mức |
|---|---|---|---|---|---|
| tre27 make a wish | nghĩa hiểu nhầm | làm ra điều ước | biến điều ước thành thật | "làm ra điều ước" gần trùng đáp án "ước một điều" | vừa |
| tre42 excuse me | nghĩa hiểu nhầm | tha tội cho tôi | cái cớ của tôi | "tha tội cho tôi" gần trùng đáp án "xin lỗi" | vừa |
| tre60 make friends | nghĩa hiểu nhầm | tạo ra người bạn | chế tạo người bạn | "tạo ra người bạn" gần trùng đáp án "kết bạn"; dùng như dòng người lớn | vừa |
| tre62 make sure | nghĩa hiểu nhầm | làm ra sự chắc chắn | chắc là đã làm rồi | "làm ra sự chắc chắn" gần trùng đáp án "kiểm tra cho chắc" | vừa |
| tre99 pick out | nghĩa hiểu nhầm | nhặt ra ngoài | hái ở bên ngoài | "nhặt ra" gần trùng đáp án "chọn ra" | vừa |
| tre113 do your best | nghĩa hiểu nhầm | làm điều tốt nhất của bạn thân | làm bạn thân nhất | "làm điều tốt nhất" gần trùng đáp án; câu cũ còn tối nghĩa | vừa |
| nl4 turn off | nghĩa hiểu nhầm | rẽ ra ngoài | xoay ra ngoài | turn off có nghĩa thật là rẽ khỏi đường; đổi cho giống dòng của các con | vừa |
| nl12 pick up | nghĩa hiểu nhầm | nhấc lên cao | chọn cái ở trên | pick up đúng là có nghĩa nhấc lên (tre10 dạy "nhặt lên"), không được làm đáp án sai | nặng |
| nl94 hang up | nghĩa hiểu nhầm | treo lên cao | treo mình trên cao | hang up có nghĩa thật là treo lên (hang up your coat), không được làm đáp án sai | nặng |
| nl107 hand in | câu dịch | Bạn phải nộp báo cáo trước thứ Sáu. | Bạn phải nộp báo cáo chậm nhất vào thứ Sáu. | by Friday là hạn tính cả thứ Sáu, không phải trước thứ Sáu | vừa |
| nl127 have a look | nghĩa hiểu nhầm | có một cái nhìn | có một vẻ ngoài | "có một cái nhìn" gần trùng đáp án "xem qua" | vừa |
| nl135 fall in love | nghĩa hiểu nhầm | ngã vào tình yêu | yêu mùa thu | "ngã vào tình yêu" gần trùng đáp án "phải lòng, yêu" | vừa |
| nl149 as well as | nghĩa hiểu nhầm | tốt như là | như một cái giếng | as well as cũng có nghĩa thật là tốt như, giỏi bằng, không được làm đáp án sai | nặng |
| nl188 go ahead | nghĩa hiểu nhầm | đi ở phía trước đầu | đi bằng đầu | go ahead có nghĩa thật là đi trước; "phía trước đầu" tối nghĩa | nhẹ |
| nl208 run over | nghĩa hiểu nhầm | chạy hết giờ | chạy lên phía trên | run over có nghĩa thật là kéo dài quá giờ, dễ lẫn với "chạy hết giờ" | vừa |
| nl213 stick to | nghĩa hiểu nhầm | dính vào | cây gậy hướng tới | stick to có nghĩa thật là dính vào, lại gần nghĩa đáp án "bám theo" | vừa |
| nl248 keep in mind | nghĩa hiểu nhầm | giữ trong bộ não | giữ kín trong lòng | "giữ trong bộ não" gần trùng đáp án "ghi nhớ" | vừa |
| nl271 embark on | nghĩa hiểu nhầm | lên tàu | ôm lấy ai đó | embark có nghĩa thật là lên tàu, không nên làm đáp án sai | nhẹ |
