# Hướng dẫn cho Duet (và mọi công cụ viết mã khác ngoài Claude)

Đọc hết tệp này trước khi sửa bất cứ thứ gì trong kho. Kho này là trang học "Góc học tập" của một gia đình: các con học hằng ngày trên đó, dữ liệu học thật nằm trên Firebase. Sai một chỗ là các con mất tiến độ hoặc mất sao.

## 1. Chia việc: Duet làm trên nhánh, Claude đưa lên trang

- **Không bao giờ đẩy lên `main`**, không mở PR rồi tự gộp vào `main`, không đẩy gì vào thư mục `patches/`. Chỉ Claude (trong project của bố mẹ) đưa bản sửa lên trang thật, qua bản thử trước.
- Mỗi việc một nhánh mới tách từ `main` mới nhất: `git fetch origin && git checkout -b duet/<ten-viec-khong-dau> origin/main` (ví dụ `duet/cau-hoi-toan6-chuong3`).
- Commit thẳng các tệp nguồn đã sửa trên nhánh đó (không cần tạo patch). Lời nhắn commit tiếng Việt, ngắn.
- **Không** chạy `python3 tools/hoctap.py nangban`, **không** sửa số phiên bản (`?v=N`, `hoc-tap-vN` trong `sw.js`), **không** sửa `docs/NHAT-KY.md`: Claude làm khi đưa lên, để không đè lên bản khác.
- Làm xong: đẩy nhánh lên (`git push -u origin duet/...`), và **bước cuối cùng** mới thêm tệp `docs/duet-ghi-chu.md` (đã làm gì, tệp nào, tự thử ra sao, chỗ nào chưa chắc) rồi đẩy lên. Tệp này là tín hiệu "đã xong": Claude tự kiểm kho vài giờ một lần (7h–22h), thấy nhánh `duet/` có tệp này là tự nhận việc, soát, sửa chỗ lệch quy tắc, thử trên bản thử ở iPad, điện thoại, máy tính rồi mới đưa lên trang thật. Không cần nhắn ai. Chưa xong thì đừng thêm tệp này.
- Đã có `docs/duet-ghi-chu.md` thì coi như đã giao: muốn sửa thêm thì làm nhánh mới.

**Cho đỡ tốn:** tự làm trên máy của Duet (git, python, Playwright), **đừng mở phiên Claude Code** để làm hộ (phiên đó không trừ vào tín dụng Duet mà trừ vào hạn mức chung). Hợp nhất với Duet là việc soạn nhiều: bộ câu hỏi, từ vựng, bài giảng, trò chơi hay màn mới. Việc sửa nhỏ một hai dòng thì để Claude làm luôn.

## 2. Kho có gì

Trang web tĩnh (GitHub Pages) + Firebase Firestore. **Không có bước build, không npm, không thư viện ngoài.** Sửa tệp nào trang chạy đúng tệp đó.

- `index.html`: khung chung (chọn bé, trang của bé, Góc bố mẹ, thanh trên cùng `#pbar`, nút Quay lại `backTarget()` + `BAR_CSS`). Ứng dụng con được tải vào cùng trang.
- `bank.js` (sao, danh sách các bé `KIDS`, quy tắc sao `RULES`), `thidua.js` (điểm ngày/tuần, Đấu trường, rương, nhiệm vụ), `monhoc.js` (huy chương môn), `giongdoc.js` (giọng đọc, mọi chỗ đọc to phải đi qua `GIONG.say`), `claude-shim.js` (cầu nối Firebase), `chat.js` (nhóm chat).
- Ứng dụng học: `tuvung.html` + `words.json` (tiếng Anh), `lop1/2/3/5/6/7.html` (SGK Kết nối tri thức), `mamnon.html` (bé 5 tuổi, Vườn ươm), `itmc.html` + `itmc-l3.js`/`itmc-l6.js` (Toán ITMC), `lichsu.html` + `lichsu-*.js`, `vuatv.html` + `vuatv-data.js` (Vua tiếng Việt), `nuoithu.html` (Nuôi thú, trò chơi), `sanchoi.html` (quản lý trò chuyện).
- Ảnh: `img/` (webp nhẹ). `sw.js`: chạy như ứng dụng, lưu bộ nhớ đệm theo số phiên bản.
- Tài liệu chi tiết: `docs/KIEN-TRUC.md` (cách trang chạy, dữ liệu), `docs/SUA-NOI-DUNG.md` (thêm từ, bài, câu hỏi, quy tắc sao kèm số), mục "Những điều bố mẹ đã chốt" trong `docs/NHAT-KY.md`.
- Tệp rất lớn (100–570 KB, có dòng dài hàng chục nghìn ký tự): tìm theo tiêu đề `/* ===== … ===== */` hoặc tên hàm, sửa đúng chỗ. **Không chạy công cụ định dạng lại mã** (prettier…), không đổi kiểu xuống dòng, không đổi tên hay dọn mã không liên quan.

## 3. Quy tắc không được phá (để các con không mất tiến độ)

1. `words.json`: thứ tự là thứ tự học, lịch ôn lưu theo số thứ tự. Chỉ thêm vào cuối hoặc sửa chữ/nghĩa tại chỗ.
2. Câu hỏi các lớp, ITMC, Lịch sử, Vườn ươm, Vua tiếng Việt được nhớ theo vị trí (lớp 6: `<bài>:s<i>`, `:g<i>`, `:c<i>`). Chỉ nối vào cuối mảng; sửa lời tại chỗ được; không chèn, xoá, đảo.
3. Không đổi mã bài đã có (lớp 2 `t<số>`, `w<tuần>`, `c<chủ đề>`; lớp 6 `t1`, `v1d`…), không đổi id của các bé.
4. Đổi id/class/`data-act` của nút quay lại hay thanh tiêu đề trong một ứng dụng thì sửa cả `backTarget()` và `BAR_CSS` trong `index.html`.
5. Không đổi cách lưu dữ liệu đã có trên máy các con hay trên Firebase. Nếu việc buộc phải đổi, dừng lại và ghi vào `docs/duet-ghi-chu.md` để Claude hỏi bố mẹ (bố mẹ cần sao lưu trước).
6. Bé mới: khai trong `bank.js` `KIDS` (bé gái `girl: true`; bé mầm non `mn: true`, mọi chữ phải đọc to được).
7. Đổi ảnh mà giữ tên tệp: tăng số `?v=` của ảnh đó.

## 4. Sao, xu, thi đua: không tự đổi con số

Đây là thoả thuận trong gia đình. **Không thêm, bớt hay đổi bất kỳ con số sao, xu, thưởng, phạt, điểm thi đua, danh hiệu, rương nào** nếu việc được giao không ghi rõ con số đó. Thấy cần đổi thì đề xuất trong `docs/duet-ghi-chu.md`.

Tóm tắt luật hiện hành (nguồn đúng là mã trong `bank.js`, `thidua.js` và `docs/SUA-NOI-DUNG.md`):
- **Sao** chỉ có ở hai con: Anh Phong (`anhphong`, lớp 2) và Thanh Nghị (`thanhnghi`, lớp 6); khoảng 47–54 sao/ngày từ bài tập + tới 15 sao ITMC. 1 sao = 3 phút game/TV hoặc 1.000đ.
- **Bạn học cùng và người lớn chỉ có xu**: Mun, Su (lớp 3, bé gái), Zin (lớp 6), Sam, Soo (mầm non, bé gái), Hưng (lớp 1), Pi (lớp 5), Khôi (lớp 7); người lớn học tiếng Anh, Lịch sử.
- **Thi đua**: điểm ngày tối đa 15; Đấu trường tuần chốt Chủ nhật, cúp +30 sao giữa hai con; thưởng hạng tuần +100/+80/+65/+50/+40/+30 xu kèm rương; ai trên 70 điểm/tuần +30 xu.

## 5. Thiết kế và nội dung

- Các con học trên **iPad (ngang, dọc), iPhone, điện thoại Android nhỏ (rộng 360 px) và máy tính Windows**. Không tràn ngang trên điện thoại; nút ≥ 44 px, `touch-action: manipulation`; chữ to; dùng `100dvh` thay `100vh`; tôn trọng tai thỏ (`env(safe-area-inset-*)`); bàn phím ảo không che ô nhập; không dựa vào rê chuột mới thấy nút; máy tính cuộn được bằng bánh xe chuột.
- Chữ tiếng Việt có dấu, lời lẽ khích lệ, dễ hiểu đúng lớp (lớp 2 câu ngắn, từ đơn giản). Chú thích trong mã cũng bằng tiếng Việt.
- Bài giảng và câu hỏi **bám SGK Kết nối tri thức** đúng lớp, đúng bài. Đáp án phải đúng; câu nhiều lựa chọn chỉ có một đáp án đúng.
- Theo phong cách sẵn có của từng tệp. Chỉ làm đúng việc được giao, không thêm tính năng "để sau dùng".

## 6. An toàn dữ liệu

- **Không bao giờ ghi mã gia đình hay đường link có `#ma=`** vào kho, commit, tài liệu (kho công khai).
- **Không chạm vào Firebase thật.** Khi thử, chỉ dùng mã giả và chặn mạng ngoài (công cụ `trinhduyet` dưới đây đã chặn sẵn). Không viết mã ghi, xoá hàng loạt dữ liệu.

## 7. Tự thử trước khi giao

```bash
python3 -I tools/hoctap.py kiemtra                 # cú pháp JS, JSON, lộ mã gia đình (báo lệch số phiên bản thì bỏ qua: Claude lo)
python3 -I tools/hoctap.py trinhduyet | tail -5    # mở 69 màn ở iPad, iPhone, Android, máy tính; bắt lỗi JS; ảnh ở /tmp/hoc-tap-anh
```

Cần Playwright (`pip install playwright && playwright install chromium`). Xem ảnh màn vừa sửa ở cỡ iPad và điện thoại. Ghi kết quả vào `docs/duet-ghi-chu.md`.
