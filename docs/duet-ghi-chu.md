# Ghi chú bàn giao: duet/sua-loi-itmc

Việc: sửa các lỗi chuyên môn phần Luyện thi ITMC đã nêu trong báo cáo rà soát ngày 15/12/2026 (mã IT-01 đến IT-09). Bố mẹ chọn sửa ITMC trước vì kỳ thi vòng 1 diễn ra ngày 20/12/2026.

Chỉ sửa lời câu hỏi và bộ sinh câu tại chỗ. Không thêm, xoá hay đảo câu nào, không đổi mã câu, không đổi số phiên bản, không đụng sao, xu.

## Đã sửa

| Mã | Tệp | Sửa gì |
| --- | --- | --- |
| IT-01 | itmc-l6.js, `t6_group` mức 3 | Ba bộ số cũ không chia được thành hai nhóm tích bằng nhau. Thay bằng ba bộ chia được: 2,3,4,9,10,15 (180); 3,4,6,8,9,16 (288); 2,3,4,8,9,12 (144). Lời giải thêm dòng "Cách chia". |
| IT-02 | itmc-l3.js, câu M3-28 và `t3_letters` mức 3 | TMC × T × M = 2560 có hai nghiệm (256 và 512). Thêm điều kiện "T < M" (vi: "T nhỏ hơn M") để chỉ còn 263. Lời giải nêu nghiệm 512 khi bỏ điều kiện. |
| IT-03 | itmc.html, `w_dur` mức 2 | Khi giờ đến chưa qua giờ tròn, lời giải cũ đi từ 7:00 "đến" 6:49. Nay ghi "Cùng là 6 giờ: 49 − 33 = 16 phút." |
| IT-04 | itmc-l3.js, câu E2-20 | Phương án E "31 kg 2 000 g" bằng đáp án C (33 kg). Đổi thành "33 kg 200 g". |
| IT-05 | itmc.html, `c_sumchange` mức 3 | Không còn sinh "giảm đi −3" hay "giảm đi 0". |
| IT-06 | itmc.html, `w_cal` mức 3 | Không còn sinh ngày 32–35 trong tháng. |
| IT-07 | itmc.html, `c_pair` mức 3 | Không còn số hạng "− 0". |
| IT-08 | itmc-l3.js, câu M3-26 (bản vi) | "ngũ giác đều" thành "ngũ giác CDEFG có năm cạnh bằng nhau"; "196 đơn vị" thành "196 đơn vị diện tích". |
| IT-09 | itmc-l3.js, itmc-l6.js | E2-22 bản en bỏ dấu cách thừa "4?7"; `t3_money` bản vi dùng tên đồ vật tiếng Việt (cái bút, quyển vở…); `t6_cal` mức 2 bản vi ghi "tháng 10" thay "tháng October"; `t6_last` mức 3 chỉ ghi "(từ 25)" khi n < 50. |

## Tự thử

- `python3 -I tools/hoctap.py kiemtra`: mọi kiểm tra đều đạt.
- Chạy bằng node toàn bộ 111 dạng sinh câu × 3 mức × 800 hạt giống × 2 chế độ (trắc nghiệm, điền số): không lỗi, không "undefined/NaN", không phương án trùng, đáp án luôn có trong phương án.
- Kiểm riêng từng lỗi đã sửa trên 3 000–5 000 câu: IT-01 tích hai nhóm đúng bằng đáp án; IT-03 lời giải luôn cộng/trừ đúng; IT-05 lượng giảm luôn ≥ 1; IT-06 ngày luôn ≤ 31; IT-07 không còn "− 0" và đáp án đúng.
- Chưa chạy `trinhduyet` (máy này chưa cài Playwright). Các sửa chỉ đổi chữ và số liệu, không đổi giao diện, nhưng vẫn cần thử trên bản thử ở iPad, điện thoại, máy tính trước khi đưa lên.

## Chỗ chưa chắc, cần Claude/bố mẹ xem

- IT-02: chưa đối chiếu được lời đề gốc của đề mẫu BTC khối 3. Nếu đề gốc có sẵn điều kiện khác thì nên chép đúng điều kiện đó thay cho "T < M".
- Chưa sửa phần dấu chấm thập phân trong bản vi lớp 6 (`t6_dec`, `t6_eq`): phương án trả lời dùng chung cho hai ngôn ngữ, đổi riêng câu hỏi sang dấu phẩy sẽ lệch với phương án. Cần quyết cách hiển thị trước khi sửa.
