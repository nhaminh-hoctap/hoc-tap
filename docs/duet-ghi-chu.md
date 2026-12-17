# Ghi chú nhánh duet/dot1-itmc-cap-toc (17/12/2026)

Đợt 1 theo phương án sửa 26 điểm (bố mẹ duyệt 17/12). Không đổi con số sao, xu, cúp; không đổi cách lưu dữ liệu; không thêm lượt đọc/ghi Firestore.

## Đã làm
- itmc.html: ô "Hôm nay làm gì" 3 bước (bài 20 câu → luyện 10 câu 5 dạng hay sai → bài 20 câu nữa) khi đang luyện cấp tốc; lối vào khác gom vào "Xem thêm". Bài luyện 5 dạng (2 câu mỗi dạng, dễ trước, dùng chế độ luyện sẵn có, nhật ký t:"f5"). Màn kết quả bài 20 câu có dòng điểm như thi thật (Phần 1 đúng 4, trống 1; Phần 2 đúng 6, trống 1,5; tối đa 96). Nộp bài còn câu trống: liệt kê số câu trống; làm dưới 10 phút thì nhắc xem lại.
- words.json: sửa nghĩa counter, original tại chỗ; thêm "rope" vào cuối (Anh Phong, Thanh Nghị). cau-vd.json: câu ví dụ toán cho trẻ (có nghĩa tiếng Việt).
- thidua.js: lời thú nhắc việc theo luật cúp 16/12 (từ mới, Luyện thêm, nghe, Toán, TV/Văn, rương hằng ngày), không dùng số của Mầm non cho bé khác. Cảnh báo Góc bố mẹ: bé mầm non nhắc theo trạm học; bé khác gộp tiếng Anh và môn lớp vào một dòng; người lớn không còn dòng "chưa làm bài đủ 4 việc tiếng Anh".
- lop6.html: nút "Câu tiếp theo" khoá đến khi trả lời; sửa lời giải hình bình hành (các cạnh đối bằng nhau từng đôi một) và 2 chỗ cùng chủ đề.
- lop1/2/3/5/7: mục Xem lại ghi đáp án dạng hình bằng chữ (thay "(hình em chọn)"). lop1 "Tiếng nào có vần …": có hình thì cả 4 phương án đều có hình, không thì không hình (thử 2.080 câu sinh ra: 0 câu lẫn).

## Tự thử
- kiemtra đạt. Playwright với kho giả: ITMC iPad 820 và điện thoại 360 (không tràn ngang), làm trọn bài 5 dạng, nộp bài 20 câu còn trống, màn kết quả; lớp 6 khoá nút; lời thú và cảnh báo của các bé. Không lỗi JS.

## Chưa chắc
- Nộp bài 20 câu (kể cả 0 câu đúng) vẫn được tính "xong việc lộ trình hôm nay" như trước; không đổi trong đợt này.
