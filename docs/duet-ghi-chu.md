# Ghi chú bàn giao: duet/itmc-phong-luu-tuc-thoi

## Việc được giao
Riêng các bài ITMC của Anh Phong (`anhphong`): lưu lịch sử lên mạng tức thời trên mỗi câu bé làm, kể cả việc chọn hay bỏ từ chưa biết.

Lý do: tối 17/12 nhật ký ghi bài 20 câu cấp tốc thứ ba (14/20, +30 xu) lúc 22:53 trên iPad, nhưng tài liệu ITMC trên mạng của Phong chỉ có 2 bài 20 câu ngày 17/12. Trước đây `save()` chỉ hẹn ghi lên mạng sau 2,5 giây yên lặng (bé làm liên tục thì cứ lùi mãi), và chỉ ghi ngay khi bé bấm về trang chủ; đóng ứng dụng hay tắt màn hình iPad trước đó là mất phần chưa ghi.

## Đã sửa (chỉ `itmc.html`, khối "Trạng thái & lưu" và dòng sau `visibilitychange`)
- Thêm `NOWSYNC = KID=="anhphong"`.
- `queueSync()`: với Phong, lần lưu đầu hẹn ghi sau 0,8 giây và **không lùi hẹn** khi có lần lưu mới (gom các lần gõ từng chữ số thành một lần ghi). Các bé khác giữ nguyên 2,5 giây như cũ.
- Hẹn ghi chạy xong thì đặt `wT=null`; `flushNow()` cũng đặt `wT=null` (để biết còn phần chờ ghi hay không). Không đổi gì khác cho các bé khác.
- Với Phong: trang bị ẩn (`visibilitychange` hidden, sau khi `pauseExam` đã lưu thời gian) hoặc `pagehide` thì ghi ngay phần còn chờ (`flushNow`).
- Không đổi cách lưu dữ liệu: bài đang làm dở `S.cur` (đáp án từng câu, từ chưa biết `S.cur.tw`) vốn đã nằm trong bản lưu đồng bộ; nay chỉ lên mạng nhanh hơn. Từ chưa biết `S.uw`, nhật ký `S.fl` (luyện 10 câu ghi từng câu), bài nộp `S.ex` cũng vậy.
- Đọc bản trên mạng để gộp (`doWrite`) vẫn cách nhau từ 20 giây như bản 16/12, nên không đọc lại mỗi câu.
- Không nâng số phiên bản, không sửa NHAT-KY.md (để Claude làm khi đưa lên). Không đổi con số sao, xu nào.

## Lượt ghi, đọc Firestore ước tính
- Mỗi câu Phong làm: khoảng 1 lần ghi (các chữ số gõ trong 0,8 giây gom một lần); bấm sang câu sau hay đổi đáp án sau đó thêm 0–1 lần. Nộp bài: 1 lần.
- Một ngày Phong học ITMC khoảng 80–100 câu (3 bài 20 câu, 10 câu theo lỗi đề giấy, luyện thêm): khoảng **100–200 lần ghi**, đọc thêm tối đa 1 lần mỗi 20 giây đang ghi (khoảng **60–180 lần đọc**). Rất xa hạn gói miễn phí (20.000 ghi, 50.000 đọc mỗi ngày). Không có trang nào nghe (`onSnapshot`) tài liệu ITMC nên không phát sinh lượt đọc kèm.

## Đã tự thử
- `python3 -I tools/hoctap.py kiemtra`: mọi kiểm tra đạt (cú pháp JS 58 khối, v271, không lộ mã).
- Chạy thử bằng node khối "Trạng thái & lưu" với tài liệu giả (không mạng): bài 20 câu, mỗi câu gõ 2 chữ số cách 0,15 giây, sang câu sau 1,5 giây.
  - Phong: 21 lần ghi (mỗi câu một lần, câu 20 có trên mạng), 1 lần đọc; chọn từ chưa biết lên mạng sau dưới 1 giây; ẩn trang thì ghi ngay; sau đó hẹn ghi tiếp vẫn chạy.
  - Mun (bé khác): như cũ, làm liên tục thì chưa ghi lần nào cho tới khi dừng 2,5 giây.
- **Chưa chạy** `hoctap.py trinhduyet`: máy này không tải được Chromium cho Playwright. Cần thử trên bản thử ở iPad: Phong làm vài câu bài 20 câu rồi tắt ứng dụng ngay, mở lại trên máy khác thấy đáp án các câu đã làm.

## Chỗ chưa chắc
- Khi trang bị ẩn mà lần đọc gộp 20 giây đã tới hạn, `doWrite` đọc bản trên mạng trước (tối đa 8 giây) rồi mới ghi; iPad có thể dừng trang trong lúc đó. Vì Phong ghi gần như mỗi câu nên lần đọc thường còn mới và ít khi rơi vào lúc ẩn trang.
- Ở chế độ luyện (không phải bài thi), câu đang làm mà chưa bấm kiểm tra thì không lưu (như cũ); câu đã kiểm tra lưu ngay vào nhật ký.
- Có thể mở rộng việc ghi ngay khi ẩn trang cho mọi bé nếu bố mẹ muốn (hiện chỉ Phong theo đúng việc giao).
