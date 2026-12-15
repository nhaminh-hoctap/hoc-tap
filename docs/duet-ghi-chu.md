# Các mục còn để bố mẹ xem (rà soát chuyên môn Góc học tập)

**Nhánh này chỉ có ghi chú, không sửa mã. Không có gì cần đưa lên trang.**

- Tách từ `main` mới nhất (ae64a0d), tức là sau bản sửa 0216 (sửa lỗi chuyên môn) và 0217 (tranh tiếng Anh). Số dòng dưới đây theo bản đó.
- Mục 1–14: các lỗi mức thấp chưa sửa (đúng danh sách 14 mục đã gửi anh, cùng số thứ tự).
- Mục 15–19: phần còn lại của đợt mức trung bình, chưa nằm trong danh sách 14 mục. Gộp lại để anh xem một lần.
- Các tệp `.json` chỉ có một dòng, nên ghi vị trí theo mục trong tệp thay cho số dòng.

## Tiếng Anh

### 1. Lời giải hai câu ngữ pháp nói quá chắc (EN-N-17)
- **Lỗi:** "She said that she ___ tired." lời giải coi "is" là sai hẳn, nhưng tiếng Anh hiện đại vẫn chấp nhận khi điều được kể vẫn còn đúng. "The man ___ by the window is my boss." lời giải nói "sat… thường mang nghĩa bị động", lý do này sai.
- **Ở đâu:** `words-nl.json`, mục `gram`, vị trí 56 và 86 (đếm từ 0).
- **Đề xuất:** giữ đáp án. Câu 56, lời giải "is" → "is chưa lùi thì; trong bài thi, sau said thường lùi thì." Câu 86, lời giải "sat" → "sat là quá khứ đơn, không dùng làm dạng rút gọn chủ động trong văn chuẩn; cần sitting."

### 2. Từ vựng người lớn có từ lạ hoặc nghĩa lệch gói (EN-N-18, phần còn lại)
- **Lỗi:** "rose" nằm trong gói Công việc nhưng nghĩa là "hoa hồng"; trong văn bản kinh doanh "rose" gần như luôn là quá khứ của "rise". Từ "outdate" không có mục riêng trong Oxford (chỉ có tính từ "outdated"). "housekeep" rất hiếm dùng. (Câu ví dụ "headquarter" và câu ví dụ "outdate" đã sửa ở bản 0216.)
- **Ở đâu:** `words-nl.json`, mục `words`, từ số 3709 rose, 4907 outdate, 5269 housekeep (đếm từ 1, cũng là khoá câu ví dụ trong `nl-cau.json`).
- **Đề xuất:** 3709 → nghĩa "tăng (quá khứ của rise); hoa hồng", câu ví dụ "Sales rose by ten percent last quarter." / "Doanh số tăng mười phần trăm trong quý trước." 4907 → đổi từ thành "outdated", nghĩa "lỗi thời". 5269 → giữ, hoặc đổi thành "housekeeping" (việc dọn dẹp nhà cửa) nếu anh muốn.

### 3. Ba câu có thêm đáp án chấp nhận được (EN-G-23)
- **Lỗi:** "They ___ any children." có "haven't" (kiểu Anh cũ, trang trọng) vẫn gặp. "Excuse me, how do I ___ to the museum?" có "go" cũng đúng ngữ pháp. "We are a small company. ___, we can respond quickly." có người hiểu được "However".
- **Ở đâu:** `nl-hoc.json` bài g12 (`gram[11].q[2]`); `nl-nangcao.json` bài b03 (`units[6].q[2]`); `nl-hoc.json` bài w06 (`gram[73].q[7]`).
- **Đề xuất:** g12 thay phương án "haven't" bằng "hasn't got" (sửa tại chỗ, giữ thứ tự). b03 thay phương án "go" bằng "reach to". w06 giữ nguyên, hoặc bỏ gợi ý "(Tuy nhiên/Vì vậy)".

## Vườn ươm (mầm non)

### 4. Biểu tượng truyện không đúng vật (MN-09, phần còn lại)
- **Lỗi:** hình trong câu hỏi đã thay bằng tranh (vung, củ cải, chiếc hài ở bản 0216, 0217). Còn hai biểu tượng truyện: "Củ cải khổng lồ" dùng 🥕 (cà rốt), "Cáo mời Cò ăn" dùng 🦩 (hồng hạc).
- **Ở đâu:** `mamnon.html` dòng 783, truyện `tc44` (`"em":"🥕"`) và `tc48` (`"em":"🦩"`).
- **Đề xuất:** dùng tranh `img:sam/mn/cu-cai` cho tc44 nếu biểu tượng truyện nhận tranh, nếu không thì dùng 🌱 hoặc ⚪. Cò: vẽ thêm tranh con cò, hoặc tạm dùng 🕊️.

### 5. "boy, girl" dịch là "bạn trai, bạn gái" (MN-10)
- **Lỗi:** "bạn trai, bạn gái" thường hiểu là người yêu; máy còn đọc to nghĩa này cho bé.
- **Ở đâu:** `mamnon.html` dòng 169, danh sách `WL`: `boy|bạn trai`, `girl|bạn gái`.
- **Đề xuất:** `boy|cậu bé`, `girl|cô bé` (hoặc "bé trai", "bé gái"). Sửa tại chỗ, không đổi thứ tự từ.

### 6. Truyện "Sự tích ngày Tết và con Niên" (MN-12)
- **Lỗi:** con Niên là truyền thuyết của người Trung Hoa, không phải sự tích Tết của người Việt. Tên truyện dễ làm bé hiểu là nguồn gốc Tết Việt.
- **Ở đâu:** `mamnon.html` dòng 783, truyện `tc58`.
- **Đề xuất:** đổi tên thành "Truyện con Niên (truyện của người Trung Hoa)" và mở đầu "Người Trung Hoa kể rằng…"; hoặc thay bằng một tục Tết Việt như gói bánh chưng. Giữ mã `tc58` và số câu hỏi.

## Lớp 1

### 7. Tiếng ghép vô nghĩa trong kho ghép tiếng (L1-10)
- **Lỗi:** "đũ", "hỏ" không phải tiếng có nghĩa; "ngư" chỉ có trong từ Hán Việt; "cu" có nghĩa thông tục. Các tiếng này có thể thành đáp án câu "Ghép: đ + u + dấu ngã = ?". Chữ "hè" bị lặp hai lần.
- **Ở đâu:** `lop1.html` dòng 1206, chuỗi `SIMPLE1`.
- **Đề xuất:** bỏ "đũ", "hỏ", "ngư", "cu" và một chữ "hè" khỏi chuỗi. Đây là kho chọn ngẫu nhiên, không phải câu nhớ theo vị trí, nên bỏ được.

### 8. Gọi "vần" ở các bài học âm (L1-09, phần còn lại)
- **Lỗi:** các bài học âm a, e, ê, o, ô, ơ, i, u, ư (Bài 1–13) hỏi "Tiếng nào có **vần** a". SGK gọi đây là âm/chữ, "vần" chỉ dùng từ Bài 31. (Phần "Tiếng nào" hay "Từ nào" đã sửa.)
- **Ở đâu:** `lop1.html` dòng 1220 (`SPNAME`: `v:` luôn ra "vần"), dùng ở dòng 1229.
- **Đề xuất:** với bài số 30 trở xuống, `SPNAME` ghi "âm" thay "vần". Em chưa đối chiếu được trang SGK gốc, anh xem giúp.

### 9. "Tay cầm bút là tay phải" (L1-12, phần còn lại)
- **Lỗi:** sai với trẻ thuận tay trái. (Phần "ăn hết" → "ăn mất" đã sửa.)
- **Ở đâu:** `lop1.html` dòng 674, bài Toán 15.
- **Đề xuất:** "Tay phải là tay mà phần lớn các bạn dùng để cầm bút, cầm thìa."

## Lớp 2

### 10. Tên chữ "s" ghi "ét-sì" (L2-12)
- **Lỗi:** SGK thường ghi "ét-xì". Em chưa xác minh được vì bảng chữ trong sách chỉ có ở dạng ảnh.
- **Ở đâu:** `lop2.html` dòng 1593, `ALPHA` `['s','ét-sì']`.
- **Đề xuất:** đổi thành `'ét-xì'` nếu SGK Tiếng Việt 2 tập 1, trang 28–29 ghi như vậy.

### 11. "Chữ hoa cỡ vừa cao 5 li (2,5 ô vuông)" (L2-13)
- **Lỗi:** mẫu chữ của Bộ GD&ĐT ghi chữ hoa cao 2,5 **đơn vị** (1 đơn vị = 2 li). 2,5 ô vuông (1 ô = 4 li) là 10 li, không khớp với 5 li.
- **Ở đâu:** `lop2.html` dòng 1063, `LOP2_TV.hoa()`.
- **Đề xuất:** "Chữ hoa cỡ vừa cao 5 li (2,5 đơn vị)."

### 12. "Chiều cao cái bàn khoảng 1 mét" (L2-16)
- **Lỗi:** bàn học thực tế cao khoảng 6–8 dm.
- **Ở đâu:** `lop2.html` dòng 925, bài 55 (Đề-xi-mét, mét, ki-lô-mét).
- **Đề xuất:** "chiều dài cái bàn học khoảng 1 mét" (khớp câu "Chiếc bàn học dài khoảng 10 dm" ở ngân hàng ước lượng).

## Lớp 3

### 13. Viết và đọc số lớn không thống nhất (L3-18)
- **Lỗi:** phần "Tính:" viết liền "54265 + 3868", chỗ khác tách lớp "12 013". Số dưới 1000 đọc 104 là "một trăm linh tư", nhưng số có nghìn đọc 8 204 là "tám nghìn hai trăm linh bốn".
- **Ở đâu:** `lop3.html` dòng 1030–1031 (`calcQ`), 1408 (`mulQ`), 1414 (`divQ`) viết số liền; dòng 959 (`words`, đọc "linh tư") so với dòng 1477–1483 (`w3`, `words5`, đọc "linh bốn").
- **Đề xuất:** dùng `N5()` để tách lớp trong ba hàm "Tính"; chọn một cách đọc cho cả hai hàm. Cần anh chọn "linh bốn" hay "linh tư" theo SGK Toán 3.

## Lịch sử

### 14. "Vị tổ trung hưng" gán cho cả Lê Văn Hưu (LS-11)
- **Lỗi:** cách gọi Ngô Quyền là "tổ trung hưng" là của Phan Bội Châu; Lê Văn Hưu ca ngợi chiến công nhưng không dùng chữ này.
- **Ở đâu:** `lichsu-data.js` dòng 226, bài Ngô Quyền, đoạn lv3.
- **Đề xuất:** "Nhà sử học Lê Văn Hưu hết lời ca ngợi chiến công của ông; sau này Phan Bội Châu tôn ông là **vị tổ trung hưng** của dân tộc."

## Phần còn lại của đợt mức trung bình

### 15. Câu sắp xếp tiếng Anh chỉ nhận một thứ tự (EN-G-10, phần a)
- **Lỗi:** máy lấy câu ví dụ làm câu sắp xếp rồi chấm khớp nguyên văn, nên thứ tự khác vẫn đúng bị chấm sai. Ví dụ "They are at home now." (cũng đúng "They are now at home"), "If it rains, we will stay at home." (cũng đúng "We will stay at home if it rains"). (Phần b, câu có "→" hay ngoặc kép, đã sửa.)
- **Ở đâu:** `tuvung.html` dòng 3360 (`nlGItems` chọn câu sắp xếp) và phần chấm câu dạng `o`.
- **Đề xuất:** chỉ lấy câu ví dụ không có trạng ngữ đổi chỗ được, hoặc thêm trường "thứ tự khác chấp nhận" cho từng câu ví dụ.

### 16. Từ "Left" của Anh Phong chưa có nghĩa "còn lại" (EN-B-06, phần còn lại)
- **Lỗi:** đề Toán ITMC hay hỏi "how many are left" (còn lại bao nhiêu), nhưng từ chỉ có nghĩa "Bên trái".
- **Ở đâu:** `words.json`, danh sách `anhphong`, từ số 398 `["Left","Bên trái",0]`.
- **Đề xuất:** "Bên trái / còn lại". Sửa tại chỗ.

### 17. "Cộng trừ nhanh" của Lớp 1 còn các mức của lớp 2 (L1-02, phần còn lại)
- **Lỗi:** mức chọn sẵn đã là L1 và các mức L2, L4, L5 đã ghi "Nâng cao – học ở lớp 2". Còn lại một câu hỏi: có ẩn hẳn ba mức này với bé lớp 1 không.
- **Ở đâu:** `lop1.html` dòng 1927–1932 (`SPEED_LV`).
- **Đề xuất:** em khuyên giữ như hiện nay (đã ghi rõ nâng cao). Muốn ẩn thì chỉ để L1 và L3.

### 18. Lớp 5 Bài 63 ra biểu đồ hình quạt của Bài 64 (L5-18, phần còn lại)
- **Lỗi:** Bài 63 "Thu thập, phân loại, sắp xếp các số liệu" đang dùng `g5_pie` (biểu đồ hình quạt) và `g5_percent`, là dạng của bài sau.
- **Ở đâu:** `lop5.html` dòng 1169, `L(63,…,[g5_pie,g5_percent])`.
- **Đề xuất:** soạn một dạng câu mới về thu thập, phân loại, sắp xếp số liệu (bảng kiểm đếm, sắp xếp từ bé đến lớn) cho Bài 63.

### 19. Lớp 7 còn ba bài ra câu của bài sau (L7-14, phần còn lại)
- **Lỗi:** Bài 9 (dấu hiệu nhận biết hai đường thẳng song song) dùng `g7_parallel`, hỏi tính chất của Bài 10. Bài 13 (chỉ trường hợp c.c.c) dùng `g7_congr`, có cả c.g.c và g.c.g của Bài 14. Bài 36 không có câu nào về hình lập phương.
- **Ở đâu:** `lop7.html` dòng 1126 (Bài 9), 1127 (Bài 13), 1134 (Bài 36).
- **Đề xuất:** Bài 9 thêm dạng "cặp góc so le trong bằng nhau thì a và b có song song không"; Bài 13 chỉ hỏi c.c.c; Bài 36 thêm câu về hình lập phương. Cả ba cần soạn dạng câu mới.

## Đã làm
- Đối chiếu từng mục với bản `main` mới nhất, bỏ những phần đã sửa ở bản 0216, 0217.
- Không sửa mã, không đổi số phiên bản, không sửa `docs/NHAT-KY.md`.
