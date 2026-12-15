# ⚠️ CHỈ ĐƯA LÊN BẢN THỬ, CHƯA ĐƯA LÊN TRANG CHÍNH THỨC

**Anh Định dặn (15/12/2026):** trò Săn boss chỉ đưa vào **bản thử nghiệm** để anh chơi thử chi tiết và đánh giá độ cân bằng. **Chưa đưa lên trang chính thức** cho tới khi anh duyệt lại lần nữa sau khi thử. Khi nhận nhánh này: soát, sửa chỗ lệch quy tắc, đưa lên bản thử, rồi dừng và báo anh; không gộp vào nhánh của trang thật.

(Hướng dẫn Duet chưa có dấu riêng cho việc "chỉ lên bản thử", nên ghi rõ ở đây.)

---

# Săn boss (nhánh `duet/san-boss`)

Trò mới trong Nuôi thú: boss có 100 thanh máu, mỗi thanh là một cấp, 10 hình thái (mỗi 10 cấp đổi hình). Thú tự đánh bằng **chỉ số riêng** của mình (máu, công, thủ, tốc, bạo kích, né, hút máu, hồi máu, hồi sinh…), không dùng tổng lực chiến như Thủ thành hay Phi đội. Mỗi ngày 2 lượt, tính riêng với các trò khác; đánh tới đâu ghi lại tới đó, lượt sau đánh tiếp từ cấp chưa qua. Phương án anh Định đã duyệt ngày 15/12/2026.

## Con số anh đã duyệt

- Độ khó: cấp 30 cần khoảng 3.000 lực chiến, cấp 50 khoảng 8.000, cấp 100 khoảng 20.000 (`bsNeed`).
- Mỗi lượt qua tối đa 5 cấp mới; mỗi cấp tối đa 20 vòng; đầy 3 vạch nộ thì bấm Tuyệt chiêu, trả lời 1 từ tiếng Anh (như Đấu trường), không bấm sau 6 giây thì thú tự tung đòn yếu.
- Quà **lần đầu** qua mỗi cấp (đánh lại cấp đã qua không có quà):
  - Xu: `10 + floor(4k/5)` → cấp 1: 10, cấp 50: 50, cấp 100: 90. Cộng dồn tới cấp 50 là 1.500 xu, tới cấp 100 là 5.000 xu.
  - Mảnh rèn: `1 + floor((k-1)/20)` mỗi cấp, cấp 100 thêm 10.
  - Rương ở mọi cấp chẵn (25 rương tới cấp 50, 50 rương tới cấp 100), độ hiếm tăng dần (`bsChestR`): cấp 2–20 Thường–Hiếm (tròn chục: Hiếm), 22–40 Hiếm–Sử thi (tròn chục: Sử thi), 42–60 Sử thi (tròn chục: Sử thi, 30% ra Huyền thoại), từ 62 Sử thi, 30% ra Huyền thoại (tròn chục: chắc Huyền thoại).
- Xu qua `nbX` như các trò khác, cộng vào `S.xuWin`; mảnh cộng `S.shard`; rương qua `giveItem(...,'bs')`.

## Tệp đã sửa

- `nuoithu.html`
  - CSS khối "👹 Săn boss"; lưới nút trong chuồng thêm cột cho nút mới (máy tính, iPad).
  - Nút `#ntBSBtn` và màn `#ntBS` (giới thiệu, trận đấu, bảng kết thúc `.bs-end`).
  - Bộ máy trận đấu nằm giữa `/* BS-ENGINE-START */` và `/* BS-ENGINE-END */` (`BSC`, `bsNeed`, `bsBoss`, `bsBar`, `bsAct`). Phần giao diện ngay sau đó (`renderBS`, `bsStart`, `bsTick`, `bsBarEnd`, `bsEnd`, `bsQuit`…).
  - `show()` thêm `ntBS`; `playsUsed` không tính `bs` (lượt riêng); `render()` gọi `bsBtn()`; nút Quay lại giữa trận hỏi "Dừng lượt này?" (lượt đã tính, cấp đã qua vẫn giữ).
  - `MG_MAX` thêm `bsc` (cấp đã qua lấy số lớn nhất khi gộp hai máy).
  - Nhãn rương "Rương Săn boss", dòng Săn boss trong bảng cách kiếm xu.
- `thidua.js`: dòng Săn boss trong bảng cách kiếm xu; ghi chú "Thủ thành, Phi đội, Săn boss mỗi trò 2 lượt".
- `index.html`: Góc bố mẹ hiện số lượt Săn boss trong ngày.
- `img/pd/boss_khi.webp` (Khỉ đột dung nham, cấp 61–70) và `img/pd/boss_ma.webp` (Hồn ma vương, cấp 71–80): **ảnh mới, Gemini vẽ theo phong cách 8 hình boss của Phi đội**, 480×410 nền trong. 8 hình còn lại dùng lại `img/pd/boss3…boss20.webp` và nền `bg0–bg3`. Mã vẫn giữ đường lùi (hình trùm khác đổi màu) nếu ảnh mới chưa tải được.

## Dữ liệu lưu thêm (không đổi khoá cũ)

Trong bản thú `thu-cung/<bé>`: `bsc` (cấp đã qua, 0–100), `bsr` {xu, sh} (tổng quà đã nhận từ Săn boss), `play[ngày].bs` (số lượt trong ngày). Không đổi khoá hay cách lưu nào đã có.

## Tự thử

- `python3 -I tools/hoctap.py kiemtra`: đạt hết.
- `python3 tools/hoctap.py trinhduyet`: mọi màn mở được, không lỗi JavaScript (69 màn hình, chạy không có Firebase).
- Chơi thử bằng Playwright trên bản sao (tắt điều kiện "học xong mới chơi" chỉ trong bản sao) ở Android 360 px, iPhone, iPad ngang, iPad dọc, máy tính: vào trận, bấm Tuyệt chiêu trả lời từ, tăng tốc ×2, qua đủ 5 cấp, nhận đúng xu/mảnh/rương (cấp 1–5: 60 xu, 5 mảnh, 2 rương; cấp 11–15: 100 xu), thua ở cấp cao, dừng giữa trận, Quay lại, lượt thứ hai đánh tiếp đúng cấp, hết 2 lượt nút báo "mai chơi tiếp". Đã sửa: bảng kết thúc sai phông chữ, thẻ thú bị bóp ở 360 px, Dừng đúng lúc vừa vỡ thanh máu có thể chạy trận hai lần.
- Cân bằng (mô phỏng 80 trận mỗi mức, thú 4 loài, trả lời đúng 85% tuyệt chiêu): lực chiến tới 3.000 thì qua trung bình cấp 28,5 (mục tiêu 28,4); 8.000 qua cấp 45,5 (mục tiêu 45,5); 19.000 qua cấp 92,6 (mục tiêu 90,8). Lệch giữa các loài khoảng ±0,5 cấp; cùng lực chiến nhưng đồ khác nhau có thể lệch khoảng ±10 cấp ở mức cao.

## Chỗ chưa chắc, nhờ soát khi đưa lên bản thử

1. Độ cân bằng là việc anh Định sẽ thử trên bản thử; các hệ số nằm ở đầu khối engine (`BSC`, `bsNeed`, `bsBoss`) để chỉnh nhanh.
2. Hai máy cùng qua một cấp khi đều ngoại tuyến thì xu có thể được cộng hai lần khi gộp (giống các trò khác cộng `xuWin`); `bsc` lấy số lớn nhất nên không lùi cấp.
3. Rương cấp cao dùng `tdItem(seed, lo, hi, p4)` với p4 = 0,3 cho cơ hội Huyền thoại; nhờ xem có hợp với cách chia độ hiếm hiện hành không.
4. Bé mầm non (Sam, Soo): tên cấp, tên boss, kết quả được đọc to qua `GIONG.say`; nút 🔊 ở màn giới thiệu và bảng kết thúc. Nhờ nghe thử trên máy thật.
