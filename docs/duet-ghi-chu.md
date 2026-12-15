# Ghi chú Duet: trạm Tiếng Anh 10 câu khi học 5 từ (15/12/2026)

## Việc

Anh chốt ngày 15/12/2026: khi Sam, Soo chọn học 5 từ tiếng Anh mới mỗi ngày thì trạm Tiếng Anh của Vườn ươm có 10 câu (mỗi từ mới gặp 2 lần), đúng từ 7 câu là qua. Ngày học 2 từ vẫn như cũ: 6 câu, đúng 4 là qua.

## Phụ thuộc nhánh khác

Nhánh này đi cùng nhánh `duet/chon-so-tu-trang-hoc` (nút 📘 chọn 2 hoặc 5 từ, lưu `S.per`, `enToday()` giao 5 từ). Nhánh này tách từ `main` nên tự nó chưa có tác dụng: `enToday()` trên main luôn giao 2 từ, nên trạm vẫn 6 câu. Nên đưa lên **cùng lượt hoặc sau** nhánh `duet/chon-so-tu-trang-hoc`. Đã thử ghép hai nhánh với `main` mới nhất (76ec1a8): không vướng chỗ nào.

## Tệp đã sửa

- `mamnon.html`
  - Thêm `EN_QN=10, EN_PASS=7`, `enQN(n)` (5 từ mới trở lên thì 10 câu), `passOf(Q)` (ôn tập 9, trạm Tiếng Anh 10 câu thì 7, còn lại 4), `stQ(đúng)` (số câu của lượt đã qua), `enBig()` (hôm nay trạm Tiếng Anh có 10 câu không).
  - `genEn()`: số câu theo `enQN(số từ mới hôm nay)`. Với 5 từ: 10 câu đều là từ mới, mỗi từ 2 lần, không còn chỗ cho từ ôn; dạng "nghe 2 từ" vẫn tối đa 2 câu.
  - `endHtml()` và `finish()` dùng `passOf(Q)`. Trượt lượt 10 câu thì bé nghe "Con cần đúng 7 câu…".
  - `payAll()`: key sổ `mn|t|<ngày>|<trạm>|<đúng>|<số câu>` nay ghi số câu thật (10 cho lượt 10 câu). Lượt 10 câu qua thì đúng ít nhất 7, lớn hơn 6, nên `stQ` suy ra được 10 mà không cần lưu thêm gì. Các ngày cũ (đúng ≤ 6) giữ nguyên key cũ `…|6`, không trả xu lần hai.
  - Lời chào trang Vườn ươm thêm "Trạm Tiếng Anh 10 câu, đúng 7 câu là qua" khi hôm nay là ngày 10 câu.
  - Chú thích đầu tệp và phần thưởng cập nhật.

## Xu, sao, điểm

- Không đổi con số xu nào: qua trạm vẫn +8, chuyên cần +5, đủ 4 trạm +10, rương như cũ.
- Điểm ngày trong `thidua.js` đọc số câu từ key: nay tổng câu trong ngày là 28 thay vì 24 khi học 5 từ. Điểm "đúng từ 90%" vẫn tính theo tỉ lệ nên không lệch. Không sửa `thidua.js`.
- Không đổi cách lưu dữ liệu: không thêm trường mới vào `S` hay Firebase.

## Tự thử

- `python3 -I tools/hoctap.py kiemtra`: đạt hết.
- Thử logic bằng Node trên tệp đã ghép với nhánh `duet/chon-so-tu-trang-hoc` (14 phép thử đạt): 2 từ ra 6 câu, qua 4; 5 từ ra 10 câu, mỗi từ đúng 2 lần, qua 7; trạm Số 4, ôn tập 9 không đổi; `stQ(6)=6`, `stQ(7)=10`; hôm nay đã giao 2 từ rồi mới chọn 5 thì vẫn 6 câu; đã giao 5 từ rồi đổi về 2 thì hôm nay vẫn 10 câu.
- Chưa xem màn hình được: máy Duet không tải được trình duyệt cho Playwright. Nhờ Claude xem trạm Tiếng Anh 10 câu và lời chào trên bản thử ở iPad, iPhone, Android 360 px.

## Chỗ chưa chắc

- Ngày học 5 từ, trạm Tiếng Anh không còn câu ôn từ cũ (10 câu đều là từ mới). Từ cũ vẫn được ôn ở bài Ôn tập (4 câu tiếng Anh). Nếu bố mẹ muốn có ôn từ cũ trong trạm thì cần thêm câu (quá 10) hay giảm lần lặp từ mới, cần hỏi bố mẹ.
