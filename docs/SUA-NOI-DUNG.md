# Sửa nội dung học và quy tắc sao

Tài liệu tra cứu khi cần thêm từ, thêm bài, sửa câu hỏi, đổi quy tắc sao / thi đua. Luôn kèm `docs/QUY-TRINH-SUA.md` (cách kiểm tra và đẩy bản sửa).

## ⚠️ Ba quy tắc không được phá (để không mất tiến độ của các con)

1. **Từ vựng: thứ tự trong `words.json` là thứ tự học, và lịch ôn lưu theo số thứ tự từ.** Chỉ được *thêm vào cuối* hoặc *sửa chữ / nghĩa tại chỗ*. Không chèn, không xoá, không đảo từ ở giữa danh sách — làm vậy các từ đã học sẽ bị gán nhầm lịch ôn, sao thuộc chắc theo khối cũng lệch.
2. **Lớp 6: câu hỏi được nhớ theo vị trí** (`<mã bài>:s<số thứ tự>` cho `qs`, `:g<số>` cho `gen`, `:c<số>` cho `cards`). Chỉ *thêm vào cuối* mảng; sửa lời câu hỏi tại chỗ được, nhưng không chèn / xoá / đảo.
3. **Mã bài là khoá của tiến độ**: Lớp 2 `t<số bài>`, `w<số tuần>`, `c<số chủ đề>`, `r<mã chủ điểm>`; Lớp 6 `t1`, `t2`…, `v1d`, `v1w`…. Không đổi số / mã của bài đã có.

## 1. Học từ vựng (`words.json`, `tuvung.html`)

`words.json` là danh sách 2 bé theo thứ tự `anhphong`, `thanhnghi`:

```json
{"id": "anhphong", "name": "Anh Phong", "note": "Lớp 2",
 "words": [["Red", "Màu đỏ", 0], ["Grey (Gray)", "Màu xám", 0], …]}
```

- Mỗi từ: `["tiếng Anh", "nghĩa tiếng Việt", mức]`. Mức `0` là danh sách gốc của bé (Thanh Nghị giữ nguyên thứ tự 1–700, Anh Phong 1–500), `1`→`5` là phần bổ sung xếp từ dễ đến khó. Ứng dụng hiện chưa dùng trường mức.
- Cách viết khác đặt trong ngoặc, cách nhau bởi `/` hoặc `,`: `"Grey (Gray)"` — bé nói hay gõ cách nào cũng được chấm đúng.
- Mỗi bé có 3.000 từ. Một số chữ trùng nhau có chủ ý vì khác nghĩa (`watch`: xem / đồng hồ).
- Hình minh hoạ: bảng `EMOJI` (mục `pictures & example sentences` trong `tuvung.html`). Bố mẹ có thể tự sửa nghĩa và hình ngay trong ứng dụng; phần sửa đó lưu ở `vocab_enrich_v1`, không cần sửa mã.
- Mặc định mỗi bé học **5 từ mới/ngày** (Hưng 3; `l.per`); mỗi ngày đưa thêm tối đa `l.old` từ cũ chưa có lịch ôn vào bài ôn (đã chỉnh còn 10). **Chỉ bố mẹ đổi** (chốt 23/11/2026): Góc bố mẹ → Học từ vựng → Cài đặt (`renderSetPer`); màn Từ vựng của bé chỉ hiện số từ. Nhiệm vụ "Học N từ mới" và rương báu tính theo **số từ được giao hôm nay** (học xong bài từ mới là xong phần này; ngày nhiều từ cần ôn ứng dụng tự giảm còn 2 từ vẫn xong) — `chestState` (tuvung) và `chestCheck` (thidua).
- **Đổi cài đặt đã lưu sẵn trên máy các con** (không chỉ giá trị mặc định): thêm một khối chạy một lần trong phần `INIT` của `tuvung.html` với cờ mới, theo mẫu `vocab_cfg_20261119`, và thêm tên cờ vào `SYNC_KEYS` để máy khác không chạy lại.
- **Âm thanh thu sẵn (từ bản 0253):** mỗi từ có sẵn tệp đọc bằng giọng cô Lessac / thầy Daniel trong `am/` (`am/ds.json` danh sách khoá từ, 100 từ một gói `am/enf|enm/<gói>.json`). Thêm hay sửa từ: chạy lại công cụ thu sẵn (`/mnt/project-files/cong-cu/am-thu-san/`: `gen.js` rồi `pack.py`; chỉ **nối cuối** `texts.json` để số gói cũ không đổi). Từ chưa có tệp vẫn đọc được bằng giọng tải về như trước.
- **Phiên âm, lưu ý khi đọc, khi hiểu:** trẻ ở `pa.json`, người lớn ở `nl-the.json`. Thêm từ thì chạy lại `cong-cu/phien-am/dung.py` (từ thiếu trong đó chỉ là không hiện phiên âm, không lỗi).
- **Học trước một nhóm từ (ưu tiên có hạn ngày)**: `PRI_W` trong `tuvung.html` (cạnh `newPlan`). Không đảo `words.json`; khi học từ mới, máy chọn trước các từ trong danh sách (chưa học) đến hết ngày `until`, rồi mới theo thứ tự. Từ học trước vẫn là từ đã học (`knownW`: Ôn tập, Luyện thêm, Luyện nghe); mốc "đã học đến" tự bỏ qua chúng (`advLearned`). Có thể có `from` (ngày bắt đầu). Hiện có: **từ Toán thi ITMC của Anh Phong đến hết 20/12/2026**; **Mun và Thanh Nghị từ 13/12/2026, không hết hạn** (bố mẹ yêu cầu 12/12; 15 từ nối cuối danh sách Anh Phong 3028–3042, 42 từ cuối danh sách Thanh Nghị 3001–3042) (bố mẹ yêu cầu 09/12; 27 từ mới thêm cuối danh sách 3001–3027, sửa nghĩa toán học của `add`, `difference`, `odd`).
- **Từ theo dịp lễ (`LE_PRI`, cạnh `PRI_W`)**: danh sách học trước từ ngày `from`, đứng trên cả `PRI_OFF`; hiện có Giáng sinh và Tết của Anh Phong từ 28/12/2026. Từ nối thêm vào danh sách Anh Phong không được làm lệch Hưng (`easyFirst` xếp lại theo độ dài và hình `EMOJI`): giữ `EASY_N`, không thêm hình cho từ cũ vào `EMOJI` mà dùng `PIC_IMG`, không đổi chữ tiếng Anh của từ cũ.
- **Từ theo sách học trước (`SGK_PRI`)**: Phong (lớp 2), Mun và Su (lớp 3, từ 27/12/2026), Thanh Nghị và Zin (lớp 6). Bạn nằm trong `SGK_ONLY` chỉ học trước từ sách, không lấy từ ITMC trong `PRI_W` nữa; giữ nguyên `PRI_W` và `priN` vì từ ITMC đã học được tính qua đó.
- **Từ người lớn**: thứ tự gói mục tiêu nằm ở `packs` trong `words-nl.json` (gói `cv` có cả từ của kho chung), đổi thứ tự gói không ảnh hưởng lịch ôn. `ez` là chuỗi mỗi từ một chữ số (1 = A1, 2 = A2, 0 = khác, theo CEFR-J): thêm từ vào `words` thì phải nối thêm chữ số vào `ez`. Thêm từ công sở: mẫu ở `/mnt/project-files/nguoi-lon/tu-cong-so-27-12/dung.py`.
- Lịch ôn: `INTERVALS = [1, 3, 7, 14, 30, 60]` ngày. Từ "thuộc chắc" khi đi hết lịch (`srs[n].m`).
- Bốn bước của Từ vựng: ① Học từ mới ② Ôn tập ③ Luyện thêm 50 câu (từ 08/12/2026 không chọn khoảng từ: máy tự chọn trong tất cả từ đã học — từ hay sai, đến hạn ôn, chưa thuộc chắc, kèm ~15% từ đã thuộc để giữ nhớ, tránh lặp với bài trước; `smartPick`) ④ Luyện nghe (từ 06/12/2026 bỏ hẳn bài nói; từ 08/12/2026 chỉ còn 2 nút **🙂 Dễ / 🔥 Khó**, `lsPlan` trong `tuvung.html`). Mỗi bài 10 từ máy tự chọn (`lsPickWords`: từ nghe hay nhầm, chưa nghe, hay sai, đến hạn ôn, mới học; bài Dễ trộn 3 từ đã nghe tốt), mỗi từ nghe 3 lần ở 3 dạng khó dần theo vòng = 30 câu. Dạng theo lớp: lớp 1–2 Dễ = nghe chọn hình/nghĩa → nghe chọn đúng từ → nghe chọn hình/nghĩa (chỉ 3 lựa chọn), Khó = chọn đúng từ → phân biệt gần âm → điền 1 chữ; lớp 3–4 Dễ = hình/nghĩa → chọn từ → gần âm, Khó = gần âm → điền chữ → chọn cách viết đúng; lớp 5–7 Dễ = chọn từ → gần âm → chọn cách viết đúng, Khó = gần âm → nghe câu/chuỗi 3 từ → tự gõ cả từ. Thưởng (bố mẹ chốt 08/12/2026, bản 0094): bài Dễ +2 / +4 ⭐ (đúng 80–90% / từ 91%), bài Khó +3 / +6 ⭐ (`STAR.lsHardGood`, `lsHardPerfect`), vẫn tối đa 2 bài có sao mỗi ngày; xu bài làm tốt: Dễ +2, Khó +3 🪙 (`XU.hardLs` trong `thidua.js`, vẫn trong giới hạn 3 bài tiếng Anh/ngày). Học từ mới và Ôn tập cũng có các dạng nghe này (`reviewType`). Anh Phong có thêm Phonics.

## 2. Vở Vui Lớp 2 (`lop2.html`)

Các khối chính (tìm theo tiêu đề chú thích `/* ===== … ===== */`):

| Khối | Nội dung |
|---|---|
| `LOP2_GIANG` (đầu tệp) | Bài giảng Toán: `B(số bài, [[tiêu đề, html], …])`. Dùng `eg('…')` cho ví dụ, `nho('…')` cho ô "Nhớ nhé". Mục "💡 Nhớ nhé" được tự lấy lại cho bài *Luyện tập chung*. |
| `LOP2_TV` | Phần giảng Tiếng Việt: `read` (cách đọc), `spell[cặp]` = `[quy tắc, ví dụ]`, `skill` = `[[biểu thức, tiêu đề, html]]` ghép theo mô tả tuần, `hoa(chữ)` cho chữ hoa. |
| `TIỆN ÍCH`, `các dạng câu hỏi` | Hàm dựng câu hỏi: `Q_choice`, `Q_number`, `Q_order`, `Q_match`, `Q_sort`, `Q_multi`, `Q_gaps` (điền dấu phẩy), `Q_pay` (trả tiền), `Q_clockset` (chỉnh kim đồng hồ). |
| `TOÁN`, `TIẾNG VIỆT` | Các hàm sinh câu `g_…` (mỗi lần gọi ra một câu ngẫu nhiên). `key` dùng để tránh lặp câu trong một lượt. |
| `BÀI ĐỌC` | `STORIES[s1…]` = `{theme, title, text, qs:[[câu hỏi, đáp án đúng, [đáp án sai…]], …]}`. |
| `DANH MỤC THEO SGK` | `CHAPTERS` (Toán, 14 chủ đề) và `UNITS` (Tiếng Việt, 35 tuần). |
| `GIAI ĐOẠN` | `PERIODS`: Giữa kì 1 · Học kì 1 · Giữa kì 2 · Học kì 2. |
| `LUYỆN TÍNH NHANH & BẢNG CỬU CHƯƠNG` | Cộng trừ nhanh, bảng nhân / chia 2–9, kỉ lục. |
| `lop5.html`, `lop7.html` → `NC_LV` (mã `T1`…`T9`) | Tính nhanh nền tảng lớp 5–7 (Pi, Khôi; Thanh Nghị dùng `lop7.html` chế độ `TNM`, ô `tinhnhanh` trong `index.html`). |
| `bank.js` → `TN` | Xu tính nhanh (Anh Phong, Mun): làm tốt +2, rất tốt +4, phá kỉ lục +2, trần 10/ngày; thuộc chắc bảng +10, đủ 8 bảng +30, vượt mức/chặng +10. |
| `lop3.html` → `NC_LV` (trong khối trên) | Nhân chia nhanh lớp 3: 9 chặng, mục tiêu câu/phút (`target`), bài luyện hôm nay (`ncTodayGen`). Thêm chặng: chỉ nối vào cuối, giữ mã `N1`…`N9`. |
| `GÓC PHỤ HUYNH` | Số câu mỗi lượt (10 / 20 / 30), tự đọc đề, kết quả. |

**Thêm một bài Toán**: trong `CHAPTERS`, thêm `L(số bài, 'Tên bài', [g_a, g_b, () => g_c(tham số)])` vào `lessons` của chủ đề. Bài ôn: `L(số, 'Ôn tập …', {from: [các số bài]})`. Rồi thêm bài giảng `B(số bài, [...])` vào `LOP2_GIANG`.

**Thêm một tuần Tiếng Việt**: `W(tuần, [số bài SGK], ['Bài đọc 1', 'Bài đọc 2'], 'Chữ hoa', ['cặp chính tả', …], 'Mô tả kĩ năng', [hàm sinh câu…])`. Mô tả kĩ năng được so với `LOP2_TV.skill` để tự ghép phần giảng.

**Thêm một dạng câu mới**: viết hàm `g_ten()` trả về một trong các `Q_…` ở trên, có `explain` (lời giải thích dễ hiểu cho bé lớp 2) và `speak` nếu cần đọc đề khác chữ hiện trên màn hình.

## 3. Vở ôn luyện lớp 6 (`lop6.html`)

Dữ liệu bài học nằm trong `DATA.toan` (Toán 6, chương I–IX) và `DATA.van` (Ngữ văn 6, bài 1–10), mỗi chương:

```js
C.push({ title: 'Chương I. …', vol: 1, lessons: [
  { id: 't1', no: 'Bài 1', vol: 1, title: 'Tập hợp',
    goal: 'mục tiêu của bài',
    sum: ['ý chính 1 (có thể dùng <b>…</b>)', …],
    tip: 'mẹo nhớ',
    ex: [['đề ví dụ', 'lời giải'], …],
    cards: [['câu hỏi thẻ', 'đáp án'], …],
    qs: [
      ['m', 'câu trắc nghiệm', ['đúng', 'sai 1', 'sai 2', 'sai 3'], 0, 'giải thích'],   // chỉ số đáp án đúng; thêm true ở cuối để giữ nguyên thứ tự phương án
      ['t', 'câu đúng / sai', true, 'giải thích'],
      ['i', 'câu điền số', 42, 'giải thích', 'gợi ý ô nhập']
    ],
    gen: [ function () { return inNum('…', đáp_số, 'giải thích'); }, … ]
  }, … ] });
```

- Hàm hỗ trợ khi viết `gen`: `ri(a,b)`, `pick`, `shuffle`, `gcd`, `lcm`, `isPrime`, `fmt` (viết số có dấu cách như SGK), `dec`, `F(tử, mẫu)` (phân số HTML), `Fr`, `mNum(câu, đáp án, [phương án nhiễu], giải thích)`, `inNum(câu, đáp án, giải thích, gợi ý)`.
- **`LOP6_PLUS`** (các khối `<script>` ở đầu tệp) bổ sung nội dung soạn sẵn cho từng mã bài mà không đụng vào dữ liệu gốc:
  - `g`: bài giảng `[[tiêu đề, html], …]` (🎒 Bắt đầu từ chuyện quen thuộc · 📖 Hiểu bài · ✍️ Làm mẫu từng bước · ⚠️ Lỗi hay gặp …)
  - `h`: Hỏi thầy `[[câu hỏi của bé, lời thầy], …]` · `k`: tự kiểm tra `[[câu, đáp án], …]`
  - `e`: giải thích bổ sung cho câu `qs` chưa có giải thích `{số thứ tự: 'giải thích'}`
  - `q`: câu hỏi thêm (được nối vào **cuối** `qs`) · `c`: thẻ thêm · `w`: bài mẫu, bảng chấm cho bố mẹ ở bài Viết
- Người dùng muốn bài giảng **chi tiết nhưng dễ hiểu**; đã bỏ gia sư AI của Thanh Nghị.
- **Câu Mức 2, 3 của lớp 1, 2 (Toán bài 1–75), 5, 7**: `muc-l1.js`, `muc-l2c.js`, `muc-l5.js`, `muc-l7.js`, `muc-v7.js`, bài giảng `giang-l1/l5/l7/v7.js` đều ghép từ nguồn trong thư mục dự án `cong-cu/soat-muc/lop1, lop2, lop5, lop7` (sửa `p*.js`, `g*.js` rồi `bash dung.sh <kho>`; sửa thẳng tệp trong kho thì nhớ chép lại vào nguồn). Bảng cuối mỗi tệp ghi bài nào có dạng nào; thêm dạng thì nối cuối mảng.
- **Câu Mức 2, 3 của lớp 6** (`MUC6_DATA[<bài>] = {2: [hàm…], 3: [hàm…]}`): `muc-l6.js` (Toán bài 20–28, Tiếng Việt Bài 5, 6, phần Đọc), `muc-l6b.js` (Toán bài 1–19, 29–43, câu có hình bài 20–22, thêm dạng bài 23–28), `muc-l6c.js` (Tiếng Việt, Viết). `them('t5', 2, [hàm…])` chỉ nối cuối; `MUC6_GEN` nối câu tự sinh vào Mức 1.
  - **Kho câu dày của Ngữ văn 6** (cuối `muc-l6c.js`, 24/12/2026): `B('v1d', {m1: […], qs: […], m2: […], m3: […]})` nối dạng tự sinh vào Mức 1 (`MUC6_GEN`), câu viết sẵn vào Mức 1 (`MUC6_QS`), dạng vào Mức 2, 3. Câu viết sẵn có thêm mã `s` (xếp thứ tự), `n` (chọn hết ý đúng), `c` (chạm từ trong `[ ]`), đọc ở `normStatic`. Nguồn: thư mục dự án `cong-cu/soat-muc/v6m1`, sửa ở đó rồi `bash ghep.sh <kho>`. Đo làm lại có gặp câu cũ không: `cong-cu/soat-muc/ra/lapthat6.js`; soát câu viết sẵn: `soatqs6.js`.
  - Kiểu câu: `i` gõ, `m` chọn một, `t` đúng sai, `s` xếp thứ tự, và hai kiểu thêm 24/12/2026: `n` chọn hết ô đúng (`o` các ô, `a: '0,2'` thứ tự ô đúng, `w: 1` ô ngắn xếp thành hàng để chạm từ trong câu, `x: '5'` xuống dòng sau ô số 5); `g` xếp từng ý vào nhóm (`G` tên nhóm, `o` các ý, `a: '0,1,0'` nhóm của từng ý, `g1: 1` mỗi nhãn chỉ dùng một lần).
  - Hàm viết nhanh ở đầu `muc-l6.js` (`window.M6H`): `nhieu`, `cham`, `nhom`, `loai`, `ghep`, `nhieuT`; Toán dùng `chonN`, `chiaN` (tự tách nghìn). Quy tắc anh chốt 21/12: câu chọn một đáp án không quá 25% ở mỗi mức, máy chạy thử mọi dạng.
- **Lịch tuần học, tuần nghỉ, ngày có đề thi thử** (lớp 2, 3, 6): `LICH` trong `bank.js` (`nghi`: thứ Hai của tuần nghỉ, `thi`: các tuần có đề, `toan`/`tv`: thứ mấy). Đổi ngày nghỉ Tết hay lịch thi thì sửa ở đây.
- **Trần câu chọn một đáp án (lớp 1, 2, 3, 5, 7)**: `tranChon` trong `muc.js` giữ mỗi lượt Mức 2, Mức 3, Kiểm tra bài nhiều nhất 30% câu `choice`; câu dư được thay bằng dạng khác của cùng bài, nên mỗi mức nên có ít nhất 4 dạng không phải câu chọn cho đỡ lặp. Đo lại bằng `cong-cu/soat-muc/ra/vongthat.js`.
- **Tiếng Việt 2, 3** (`muc-tv.js`, dữ liệu ở `muc-tv2.js`, `muc-tv3.js`): bảng `Y` mỗi bài đọc 3 ý đúng, 3 ý sai kèm lời sửa (ý sai dài gần bằng ý đúng); `NGAT` là số câu trong đoạn cần đặt dấu chấm ở Mức 2, Mức 3; `DINH` là chữ đầu câu dễ bị hiểu là nối tiếp câu trước, máy không ngắt ở đó. Thêm bài đọc vào `lop2.html`, `lop3.html` thì thêm một dòng `Y` cùng mã.
- **Câu xếp từ có hơn một cách đúng**: bảng `XEP2` trong `muc.js` (câu gốc | cách khác), `ORD` trong `lop2.html`, `muc-l2.js`.

## 4. Sao thưởng

Sao của mọi môn dồn vào một kho chung (xem `KIEN-TRUC.md`). Các nơi đặt quy tắc:

| Quy tắc | Nằm ở | Giá trị hiện tại |
|---|---|---|
| Sao Toán / Tiếng Việt lớp 2 | `bank.js` → `RULES.anhphong` | Luyện 1 bài từ 10 câu: đúng hết +2, từ 90% +1 (tối đa 4 lần/ngày) · Lần đầu đạt từ 90% ở một bài +2 · Kiểm tra: từ 95% +5, từ 90% +3, từ 80% +1 (tối đa 1/ngày, chốt 22/11) · Phá kỉ lục tính nhẩm / cửu chương +1 (tối đa 2/ngày) |
| Sao Toán / Ngữ văn lớp 6 | `bank.js` → `RULES.thanhnghi` | Luyện 10 câu: 100% +2, từ 90% +1 (4/ngày) · Ôn đến hạn từ 10 câu, từ 90% +2 (1/ngày) · Sửa đúng từ 5 câu Sổ lỗi sai +1 (1/ngày) · Hoàn thành bài học lần đầu +3 · Kiểm tra từ 20 câu: từ 98% +5, 94% +3, 90% +1 (1/ngày, chốt 22/11) · Bài viết bố mẹ chấm +2 đến +10 |
| Sao Từ vựng hằng ngày | `tuvung.html` → `STAR`, `STAR2` | Học từ mới xong +2 (1 lần/ngày; đã bỏ "Học thêm" — mỗi ngày học đúng số từ quy định) · Ôn xong +1, đúng ngay từ 90% +1 · Chuỗi theo vòng 28 ngày: ngày 7, 14, 21 +10, ngày 28 +50 · Luyện thêm 50 câu (từ 20 từ khác nhau, 4 bài/ngày): 45–46 đúng +1, 47–48 +2, 49–50 +3 (bé lớp 2 bài 30 câu: 27/28/29–30); bài 3–4 chỉ +3 khi đúng 49–50 (29–30) · Luyện nghe (2 bài có sao/ngày, chung Dễ và Khó): Dễ +1/+2, Khó +2/+4 (80–90% / từ 91%) · Mục tiêu tuần +5 khi học đủ 7/7 ngày (`wkStarDays`, từ tuần 28/12/2026; huy hiệu vẫn tính 5 ngày). Đã bỏ "Kiểm tra từ cũ" (từ cũ vào dần bài Ôn tập theo cài đặt `l.old`) và Phonics (`PHON_ON = false`). |
| Thưởng thuộc chắc | `tuvung.html` → `BLOCK_SPLIT`, `payMilestones`, `mileStars`, `STAR.blockLow`, `STAR.blockStars`; số mốc đã thưởng ở `vocab_stars_v1[bé].paidM` | (Đổi 22/11/2026) Tính theo **tổng số từ thuộc chắc**, không cần cùng khối: cứ đủ thêm 50 từ là một mốc. **Bố mẹ chốt 23/11/2026**: mốc đến 400 từ (Anh Phong) / 600 từ (Thanh Nghị) **không thưởng sao, không thưởng xu** (`STAR.blockLow = 0`; các mốc đã thưởng trước đó giữ nguyên); từ 400 / 600 từ trở đi mỗi mốc 50 từ = 150 sao + 150 xu; các bạn học cùng mỗi 50 từ = 150 xu. Mỗi mốc thưởng một lần; mở Từ vựng là tự trả các mốc đã đủ (sau khi tải xong dữ liệu kho). |
| Luyện thi Toán ITMC (Anh Phong từ 0080, bố mẹ chọn mức vừa; **Mun và Thanh Nghị từ 0134**) | `bank.js` → `ITMC` (`kids`, `stars`, `ends`, `starEnds`, `round`, `exam`, `plan`, `xu`; `BANK.itmcOn`, `BANK.itmcStar`); xu cộng trong `thidua.js` → `itmcXu` | **Tính riêng, cộng thêm**, không ăn vào giới hạn của Toán / Tiếng Việt lớp 2. Luyện 10 câu (đề tài liệu, chủ đề, luyện thông minh, sổ câu sai): đúng 10/10 +2 ⭐, 9/10 +1 ⭐ (tối đa 4 lượt có sao/ngày) · Thi thử ITMC 90 phút: từ 70% điểm +5 ⭐, từ 60% +3, từ 50% +1 (1 lần/ngày) · Xong lộ trình ngày (mọi việc tự động đánh dấu) +2 ⭐ (1 lần/ngày). **Xu (bố mẹ chọn phương án A "Cố gắng là có xu" 09/12/2026, `xr`/`xe`/`xp`)**: lượt 10 câu đúng 6–7 câu +8, 8 câu +12, 9 câu +16, 10 câu +20 🪙 (tối đa `xrCap` = 4 lượt có xu/ngày, đếm riêng với lượt có sao) · thi thử từ 30% điểm +23, từ 50% +45, từ 70% +75 🪙 (một mức/ngày; lần sau cao hơn thì bù phần chênh) · xong lộ trình **mỗi ngày** +30 🪙 (bố mẹ tăng 11/12/2026, bản 0116; trước đó +4/+6/+8/+10, +15/+30/+50, +20). Xu là dòng riêng `k: 'ix<xu>'`, `v: 0`; trước 09/12 xu tính theo `xuOld` (+2/+10/+10) trên dòng sao. **12/12/2026 (bản 0134)**: `kids` = Anh Phong, Mun, Thanh Nghị; `stars` = Anh Phong, Thanh Nghị (Mun chỉ xu, cùng mức xu); **không còn ngày dừng thưởng** (bố mẹ chọn Anh Phong vẫn được thưởng sau 20/12; muốn dừng cho bé nào thì ghi `ends[bé] = 'ngày'`, chỉ bỏ sao thì `starEnds`). `end` chỉ còn là ngày thi của Anh Phong. Dòng sổ sao `src: 'itmc'`, `k`: `ir` lượt 10 câu, `it` thi thử, `ip` lộ trình. Không tính vào điểm đấu trường tuần. |
| Quy tắc gia đình (việc nhà, phạt, đổi quà) | `tuvung.html` → `FAMILY` | Theo tệp "Quy tắc tích sao – V3" trên NotebookLM. `earn` thưởng, `pen` phạt (`both` trừ cả hai anh em), `spend` tiêu sao (1 sao = 1.000đ; game/TV 1 sao = 3 phút, không giới hạn phút/ngày từ 22/11/2026; được tiêu cả khi đang âm sao — ghi nợ). Thưởng thêm, Phạt khác, Tiêu khác tự nhập tối đa 100 sao/lần (`custom`). |

Muốn đổi một mức thưởng: sửa đúng con số trong bảng trên; phần hiển thị quy tắc cho bé (`BANK.rulesHtml`, bảng quy tắc trong Sao thưởng, trang Cách chơi) tự lấy theo số mới. Kiểm tra lại câu chữ trong `THIDUA.howHtml` nếu quy tắc được nhắc bằng lời.

## 5. Thi đua (`thidua.js`)

Hằng số ở đầu tệp:

| Hằng số | Giá trị | Ý nghĩa |
|---|---|---|
| `START` | `2026-11-16` | Tuần đầu tiên tính đấu trường |
| điểm ngày | tối đa 15 | Tiếng Anh xong bài ngày +5 · Môn lớp đạt mục tiêu câu +4 · gấp đôi mục tiêu +2 · độ chính xác (từ 20 câu): từ 90% +2, từ 80% +1 · Rương báu +2 |
| `CUP` | 30 | Sao cho bé vô địch tuần (cần từ `WIN_MIN` = 50 điểm; hoà thì cả hai cùng nhận) |
| `GOOD`, `GOOD_MIN` | 15, 60 | Bé không vô địch nhưng đạt từ 60 điểm được +15 sao |
| `SHIELD_MIN`, `SHIELD_MAX` | 75, 2 | Tuần đạt từ 75 điểm được 1 khiên (nhận thứ Hai tuần sau, giữ tối đa 2); khiên giữ chuỗi khi lỡ một ngày |
| `RK_FROM`, `RK_NEW`, `rankChests` | 2026-11-16, 2026-11-23 | Rương đồ theo hạng đấu trường tuần của tất cả các bạn (từ 50 điểm, bằng điểm cùng hạng). Từ tuần `RK_NEW` (chốt 29/11): hạng 1 → Sử thi–Huyền thoại, hạng 2–3 → Hiếm–Huyền thoại, hạng 4–7 → Thường–Hiếm (hạng 7 thêm 12/12/2026 khi có Su); trước đó (tuần 16/11) chỉ hạng 1 → từ Hiếm, hạng 2 → Thường. Khoảng độ hiếm ở `rkRange` (`nuoithu.html`); Nuôi thú trao qua `rankDrops`, đã nhận lưu `S.rkGot[tuần]` |
| `BANK.NEWKID` (`bank.js`), `BANK.xuMul(bé, ngày)` | `su: {from: '2026-12-12', x2: 7, x15: 7, gift: 500, chest: [2, 3]}` | 🌱 Bạn mới (bố mẹ chốt 12/12/2026): 7 ngày đầu mọi xu ×2, 7 ngày sau ×1,5 (`thidua.js` `xpParts` phần `nb` tính theo từng ngày, xu tuần theo ngày Chủ nhật chốt tuần; `nuoithu.html` `nbX` nhân xu thắng trận); quà chào mừng `gift` xu (`o.gift`) + 1 rương độ hiếm `chest` (2 Hiếm – 3 Sử thi, `welcomeDrop`, đã nhận `S.wcGot`). Thêm bạn mới khác: thêm một dòng vào `NEWKID`. **Học lại** (0138): `hung`, `bi`, `khoi` có `after: '2026-12-12', back: true` thay cho `from`: bắt đầu từ ngày đầu tiên bé học lại (`BANK.nkStart`; `thidua.js` `BANK._nkAuto`: xong tiếng Anh, môn lớp hoặc có bài làm tốt); chữ hiện "Quà bắt đầu lại". **Không còn quà bắt đầu lại** (0211, bố mẹ chốt 15/12/2026): ba bạn có `until: '2026-12-15'`, ai bắt đầu học lại đến ngày đó giữ trọn quà và xu ×2 / ×1,5 của lần này; bắt đầu sau đó thì `BANK.nkStart` trả `null` (không quà, không nhân xu, Cách chơi không ghi). Không thêm bạn học lại mới vào `NEWKID`, chỉ bạn mới học lần đầu. |
| `BANK.REST` (`bank.js`), `THIDUA.restCalc` | `days: 10, base: '2026-12-12', never: [anhphong, thanhnghi], init: {hung, bi, khoi: '2026-12-12'}` | 😴 Các bạn đang nghỉ ngơi (bố mẹ chọn A 12/12/2026): bạn đang nghỉ không hiện ở màn chính, Đấu trường, báo cáo tuần, Sân chơi, thăm thú/đấu thú. Tự vào nghỉ khi `days` ngày liền không học (đếm từ ngày học gần nhất / ngày bấm quay lại / `base`, lấy ngày muộn nhất); học là tiếng Anh, môn lớp, ITMC, Lịch sử, tính nhanh, Vườn ươm (mở trang, chơi thú không tính). Bé bấm "Con học lại!" ở màn chính, bố mẹ chỉnh ở Theo dõi học tập. Bạn đang nghỉ mà học (ngày sau ngày vào nghỉ) thì tự ra. Thưởng xu theo hạng tuần không đổi (bạn nghỉ 0 điểm không chen hạng) |
| `NEWW` | 5 | Rương báu: học xong bài từ mới được giao hôm nay (mặc định 5 từ, Hưng 3) (cả bước kiểm tra từ mới) + ôn tập + 2 bài luyện thêm trọn vẹn + 1 bài nghe & nói trọn vẹn → ngẫu nhiên 5–10 sao |
| `SPECIES`, `PNAMES` | 9 cấp | Linh vật = thú trong 🐾 Nuôi thú. Học được **xu** (= năng lượng cũ: ngày xong tiếng Anh +10, đạt mục tiêu môn lớp +5, rương báu +3, mỗi cúp +20; `THIDUA.xu`). Thú lớn theo **điểm lớn** từ việc cho ăn (`base`+`grow` trong `thu-cung/<bé>`), mốc 0, 40, 100, 200, 350, 550, 800, 1100, 1500. |

Danh hiệu và khung tên (12 cấp từ bản 0079, khung `f1`→`f12`; cấp 8–12 cần 300/350/400/440/470 điểm kèm 3 KC/5 KC/2 HT/3 HT/4 HT; cấp 11–12 là khung ảnh `img/np/khung11|12.webp`) do Từ vựng tính từ điểm huy hiệu và lưu ở `vocab_title_v1`; `bank.js` chỉ vẽ (`BANK.nameplate`). Từ bản 0074 (bố mẹ yêu cầu 30/11/2026) chữ tên cùng màu với viền khung: `f1` xám, `f2` đồng, `f3` bạc ánh kim, `f4` vàng lấp lánh chạy, `f5` vàng sáng viền nâu, `f6` xanh–tím chạy, `f7` cầu vồng chạy (CSS `.np.fN .npN>b` trong `NP_CSS`).

## 6. Nuôi thú (`nuoithu.html`)

Bố mẹ chốt 20/11/2026 (số ở `CFG` đầu khối script):
- **Thức ăn** (đổi 02/12/2026, bản 0075: `CFG.priceN` 5 xu cho giai đoạn 1–6, `CFG.priceN7` 10 xu từ giai đoạn 7 `CFG.fromN7`; Thức tỉnh ở khối `AWK`, xu đấu ở `FIGHT.win`/`far`/`sameMax`, mảnh rèn ở `DROP.rkShard`/`tdShard`): mua bằng xu (phần ăn 5 xu, món đặc biệt 15 xu) hoặc bằng sao (3 ⭐ / 10 ⭐, tối đa 3 lần mua bằng sao/ngày). Ăn: phần ăn +5 điểm lớn, no bụng +20; món đặc biệt +15 điểm lớn, no bụng +35. No đầy 100 thì chờ đói bớt mới ăn tiếp; no bụng giảm 4/giờ, vui vẻ giảm 15/ngày. Thú không bao giờ lùi cấp.
- **Chuyển đổi lần đầu**: toàn bộ năng lượng các con đã có trở thành xu; thú bắt đầu lại từ trứng (`xu0 = 0`, `base = 0`).
- **🔒 Khoá Nuôi thú (chốt 02/12/2026)**: chưa xong 4 việc tiếng Anh hôm nay (học từ mới, ôn, 2 luyện thêm, 1 luyện nghe) thì cả Nuôi thú hiện màn khoá (không cho ăn, chơi, đấu, Thủ thành, mở rương). Toán, Tiếng Việt / Ngữ văn không bắt buộc.
- **Trò chơi**: chỉ mở khi xong 4 việc tiếng Anh hôm nay (từ 02/12/2026; trước đó cần xong cả Nhiệm vụ hôm nay); tổng **3 lượt/ngày** (bố mẹ chốt 10/12/2026, trước là 5) cho cả 5 trò (Hứng sao, Thú trốn ở đâu, Bắn bóng màu, Lật hình ghép đôi, Đào vàng); **chỉ tính lượt khi chơi hết ván** (thoát giữa chừng không mất lượt). Đào vàng: Anh Phong 50 giây, móc lắc chậm hơn; Thanh Nghị 45 giây; vàng to 50, vừa 25, nhỏ 10, kim cương 100, túi bí mật 20–80, đá 2–5 điểm (đá nặng kéo chậm). Bắn bóng: Anh Phong 4 màu, có vòng chỉ chỗ bóng dính, bóng cầu vồng mỗi 5 lượt; Thanh Nghị 5 màu, cầu vồng mỗi 9 lượt. Chơi chỉ làm thú vui.
- **🪙 Bố mẹ thêm xu** (bản 0110, 10/12/2026): Góc bố mẹ → Quản lý đấu thú, thẻ từng bạn: thêm xu (cả 6 bạn; +5/+10/+20 hoặc tự nhập, tối đa 1000), dòng sổ src `px`. **🔄 Đổi sao lấy xu đã bỏ hẳn** (bản 0112, 10/12/2026, bố mẹ yêu cầu): không còn nút đổi ở đâu; các lần đổi trước đó (src `sx`) vẫn giữ, sao và xu đã có không đổi.
- **Thức tỉnh và rèn đồ (bản 0114, 11/12/2026)**: `AWK.need` ★1–★5 = 500/1000/1500/2000/2500 điểm lớn; thú vẫn lên cấp Lv 62–100 trải đều trên tổng 7.500 điểm Thức tỉnh (`FIGHT.lvAw` 61, `lvMax` 100, `lvOf`/`gAtLv` trong `nuoithu.html`, `THIDUA.lvOf`). Rèn tối đa +10 (`UPMAX`): xu `UPXU` 10/20/35/55/80/100/130/160/200/250 × `UPMUL` độ hiếm; mảnh `UPSH` chỉ từ +5 (3/3/4/4/5/6) × độ hiếm, lẻ làm tròn lên (bản 0123: tổng lên +10 = 25/39/50/75); chỉ số `UPP` +15%/lần đến +5, +25%/lần +6…+10. **Hạ về +0** (bản 0123, `upDown`): hoàn 90% xu và mảnh đã trả, lẻ làm tròn lên (`UPREF`; sổ `S.upLog`; cấp rèn trước 12/12 ước theo giá thấp hơn giữa bảng cũ `UPXU0`/`UPSH0` và bảng mới). Thủ thành/Phi đội: lực chiến đề nghị cửa 12–20 = 2750/3150/3700/4250/4950/5750/6700/8600/10000 (bản 0123: khoảng 10.000 là qua cửa 20; Phi đội nới cửa 12–20 bằng `PDC.lvE`).
- **Giọng đọc (bản 0117, bố mẹ yêu cầu 11/12)**: trả về như trước bản 0114, không còn chọn giọng chung. Mỗi môn tự lấy giọng của máy như cũ: Từ vựng chọn nguồn giọng, giọng tiếng Anh, tốc độ ở ⚙️ Cài đặt của Từ vựng; các môn khác tự dùng giọng tiếng Việt có sẵn của máy. Góc bố mẹ → ⚙️ Cài đặt còn 4 nhóm (bỏ nhóm Giọng đọc).
- **🏰 Thủ thành 20 cửa ải** (bản 0109, 10/12/2026, thay hẳn Thủ thành 3 bản đồ cũ): 20 cửa, 4 vùng, mỗi cửa 3 sao theo ❤️ còn giữ (thắng ★, còn từ 5 ★★, còn từ 9 ★★★); xu lần đầu đạt mỗi mức sao ★ 2, ★★ 4, ★★★ 8, cửa đã 3 sao đánh lại được 3 sao +3; trùm nhỏ rơi đồ 15%, trùm lớn 25% (cửa đã thắng chỉ Thường–Hiếm); rương lần đầu 3 sao cửa 5/10/15/20; **2 lượt/ngày**, học xong tiếng Anh mới chơi. Chi tiết con số ở `TDC` trong `nuoithu.html`.
- **✈️ Phi đội thú** (bản 0109, 10/12/2026): trò bắn quái trên trời, thú tự bắn, bé kéo ngón tay để né. 20 cửa, 4 vùng trời, 5 tim; thắng ★, còn từ 3 tim ★★, không mất tim ★★★; xu như Thủ thành (2/4/8 lần đầu, đánh lại 3 sao +3); tuyệt chiêu hỏi 1 từ tiếng Anh; **2 lượt/ngày tính riêng**; đồ trùm rơi (1 món/ngày) và mảnh rèn (+1 khi thắng không mất tim, 1 lần/ngày) tính chung giới hạn ngày với Thủ thành. Con số ở `PDC`, ảnh `img/pd/`.
- **Phông nền** (`DECO.bg`): cần đủ cả số huy hiệu `b` và cấp danh hiệu `r` (Bãi biển 2/2, Rừng nấm 4/2, Vương quốc băng 6/3, Núi lửa 9/4, Đền trên mây 12/5, Vũ trụ 16/6, Lâu đài hoàng gia 20/7; từ bản 0079: Vịnh rồng kỳ ảo 30/8, Đài thiên văn 40/9, Rừng cổ tích 50/10, Thiên hà tri thức 60/11, Đền tri thức trên mây 70/12, số huy hiệu tính cả huy chương môn học; 5 phông này tăng chỉ số thú theo `BGFX`).
- **Huy chương môn học** (`monhoc.js`, bản 0079): mỗi bạn 85 = tiếng Anh 45 + Toán 20 + Tiếng Việt/Ngữ văn 20. Mỗi huy chương mới trả xu một lần (Đồng 3, Bạc 6, Vàng 12, Kim cương 25, Huyền thoại 50), lưu `mxu` trong `vocab_title_v1`; huy chương đã có sẵn lúc bật (`got._m0`) không trả xu. Lên mỗi cấp 8–12: +2 mảnh rèn (`S.rkSh`). 16 viền đặc biệt (`XFRAMES` `xbt`…`xte`, thêm ✈️ `xpd` Phi Công Át Chủ Bài = 3 sao cả 20 cửa Phi đội thú, bản 0121) chỉ để sưu tầm, không sao/xu. Danh hiệu 🏰 Người Giữ Thành Bất Bại (từ bản 0121): thắng Thủ thành còn đủ 10 tim ở 10 cửa khác nhau (`S.tdr.pg`). Huy hiệu bí mật đổi điều kiện bản 0121: 🍀 Ham Học Hỏi = 5 ngày làm đủ 4 bài luyện thêm; 🕵️ Thám Tử Từ Cũ = thuộc chắc cả 300 từ đầu (điểm huy hiệu tối đa 478, cấp 12 cần 470; từ bản 0123 cộng 11 huy chương Lịch sử `lsDefs` trong `tuvung.html` = 73 điểm, tối đa 551: Đồng 5 bài / Đồng đầu tiên / 4 giai đoạn Đồng; Bạc 20 bài / Vàng đầu tiên / 4 giai đoạn Vàng; Vàng Đạt 1 Đại khảo chặng / Xuất sắc 1 chặng; Kim cương Xuất sắc cả 4 chặng / Đạt Đại khảo 4.000 năm; Huyền thoại Xuất sắc Đại khảo 4.000 năm; đọc từ dòng sổ `ls|…`, không thêm xu). Khung cấp 7–10 và 8 viền Lửa Xanh, Tường Thành, ★1–★4, Quán Quân, Phi Công vẽ bằng ảnh từ bản 0123 (`img/np/`, lề trên dưới đo theo nền tối giữa ảnh trong `bank.js`). Viền 👑 Quán Quân Tuần (`xqq`, chốt 07/12/2026, bản 0088): chỉ bạn hạng 1 đấu trường tuần vừa chốt (cả 6 bạn, từ 50 điểm, bằng điểm thì cùng hạng 1) được đeo trong tuần này; sang tuần mới không còn hạng 1 thì tự về khung cấp cao nhất của bé, giành lại hạng 1 thì viền tự quay lại nếu bé vẫn chọn nó (`BANK.weekChamp`, kiểm lại mỗi lần vẽ thẻ tên ở mọi máy). Đồ Sử thi / Huyền thoại tính theo % chỉ số gốc của thú (mốc thú chuẩn Lv 31), lấy số lớn hơn với cách cũ.
- **Không cộng sao hay điểm đấu trường.**
