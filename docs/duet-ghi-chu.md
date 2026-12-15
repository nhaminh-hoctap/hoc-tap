# Ghi chú Duet: sửa lỗi mức thấp (vòng rà soát chuyên môn, lần 4)

Nhánh này nối tiếp `duet/sua-loi-trung-binh` (đã mang sẵn hai lần sửa ITMC và lỗi mức cao) vì các bản sửa nằm chung những dòng rất dài. Nên đưa nhánh này lên sau, hoặc thay cho ba nhánh trước.

## Đã sửa
- Tiếng Anh, từ vựng (words.json, words-nl.json, nl-cau.json, tuvung.html): EN-B-11 đến 15, EN-N-12, 13, 15, 16, 19; EN-N-14 sửa một phần. Viết lại 41 câu ví dụ, đưa 223 nghĩa về chữ thường, thêm hình "headphones".
- Tiếng Anh, ngữ pháp (nl-hoc.json, nl-nangcao.json): EN-G-19 đến 22, 24, 25; EN-G-18 sửa phần dữ liệu (tuvung.html vẫn chỉ điền chỗ trống đầu).
- Lớp 1, Mầm non: L1-11, MN-07, MN-08, MN-11 (lời ghi chú số trong thidua.js); L1-09 và L1-12 sửa một phần.
- Lớp 2, 3: L2-14, L3-12 đến 17; L2-15 sửa một phần.
- Lớp 5: L5-20 đến 23.
- Lớp 6: T6-07 đến 13 (T6-13 vẽ lại biểu đồ cột đứng, chưa xem trên trình duyệt), V6-08 đến 13.
- Lớp 7: L7-13, 16, 17.
- Lịch sử: LS-10, 12, 13, 15, 16, 17; LS-14 sửa một phần.

## Theo quyết định của anh Định
1. Tên tỉnh trong Lịch sử (LS-08): giữ tên theo SGK, thêm tên tỉnh hiện nay trong ngoặc, ví dụ "(Hải Dương; nay thuộc TP Hải Phòng)": 37 chỗ trong lichsu-data.js, 12 lời giải trong lichsu-dk.js. Phương án trả lời giữ tên SGK.
2. Câu còn tranh cãi ở Lớp 5, 6, 7: sửa tại chỗ thành câu chỉ một cách hiểu (khoá câu đổi nên các con gặp lại như câu mới):
   - L5-13 (lop5.html, đại từ): PRON[1], PRON[5] và dòng bài học "(thế, vậy, đó, này)".
   - L5-16 (lop5.html, kết từ): CONJ5[12] → "Hôm nay em bị ốm ___ phải nghỉ học." (đáp án "nên").
   - V6-05 (lop6.html): phương án "hoàn toàn" → "hoàn thành".
   - V6-06 (lop6.html): câu hỏi về cảnh mặt trời mọc "sau trận bão", sửa phần tóm tắt.
   - V6-13 (lop6.html): sửa lời câu trong genTN2.
   - L7-12 (lop7.html): thay CUM[3]; n7_cum bỏ phương án thứ 4, còn 3 phương án.
3. Hình minh hoạ tiếng Anh: không sửa trong nhánh này. Đã lập danh sách 173 từ hình sai gửi anh để nhờ Gemini vẽ lại.

## Để anh xem (chưa sửa)
EN-N-17, EN-N-18, EN-G-23, L1-10, MN-09, MN-10, MN-12, L2-12, L2-13, L2-16, L3-18, LS-11, phần còn lại của L1-09 và L1-12.

## Đã thử
- `python3 -I tools/hoctap.py kiemtra`: đạt (51 khối JS, v213, không lộ mã gia đình).
- Mọi tệp JSON đọc được, số mục cấp ngoài không đổi; không có `#ma=` trong thay đổi.
- Chạy thử bằng node các hàm sinh câu đã sửa (hàng nghìn lần, 0 lỗi).
- Chưa chạy `trinhduyet` vì máy không có Playwright.
- Không đổi số phiên bản, không chạy nangban, không sửa docs/NHAT-KY.md.
