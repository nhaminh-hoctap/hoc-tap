/* ============================================================
   🏅 HUY CHƯƠNG MÔN HỌC (bố mẹ chốt 02/12/2026): mỗi bạn 20 huy chương Toán + 20 huy chương Tiếng Việt / Ngữ văn,
   cùng tên, cùng điều kiện cho cả 6 bạn; "chặng" là 1/10 cuốn sách SGK Kết nối tri thức của lớp con học.
   - Xong chặng / học kì 1 / cả năm: mọi bài trong phần đó đã làm tốt (Vở Vui: một lượt từ 10 câu đúng từ 90%,
     Khôi lớp 7 từ 15 câu đúng từ 85%; lớp 6: bài lên "Thành thạo").
   - Làm tốt N bài, ngày có bài làm tốt: đếm các dòng "làm tốt" Toán/TV/Văn trong kho sao (bankx), như Đấu trường tuần.
   - Lần đầu đúng hết: lượt đầu tiên của một bài (từ 10 câu) đúng hết; lớp 6: 10 câu đầu tiên của bài đều đúng.
   - Kiểm tra giỏi: bài kiểm tra môn đó đúng từ 95% (lớp 6: từ 20 câu, đúng từ 98%).
   DANH MỤC (CAT) do Claude tạo tự động từ CHAPTERS / UNITS / DATA của từng ứng dụng lớp; thêm bài mới vào sách thì chạy lại.
   ============================================================ */
(function () {
  'use strict';
  if (window.MONHOC) return;
  var CAT = {"lop1":{"toan":{"st":[["Các số từ 0 đến 10",["t1","t2","t3","t4","t5","t6"]],["Làm quen với một số hình phẳng",["t7","t8","t9"]],["Phép cộng, phép trừ trong phạm vi 10",["t10","t11","t12","t13"]],["Làm quen với một số hình khối",["t14","t15","t16"]],["Ôn tập học kì 1",["t17","t18","t19","t20"]],["Các số đến 100",["t21","t22","t23","t24"]],["Độ dài và đo độ dài",["t25","t26","t27","t28"]],["Phép cộng, phép trừ (không nhớ) trong phạm vi 100",["t29","t30","t31","t32","t33"]],["Thời gian. Giờ và lịch",["t34","t35","t36","t37"]],["Ôn tập cuối năm",["t38","t39","t40","t41"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41"]},"tv":{"st":[["Học âm, chữ (tuần 1–6) (phần đầu)",["w1","w2","w3"]],["Học âm, chữ (tuần 1–6) (phần cuối)",["w4","w5","w6"]],["Học vần (tuần 7–11) (phần đầu)",["w7","w8","w9"]],["Học vần (tuần 7–11) (phần cuối) · Ôn tập giữa học kì 1",["w10","w11","on1"]],["Học vần (tuần 12–16) (phần đầu)",["w12","w13","w14"]],["Học vần (tuần 12–16) (phần cuối) · Ôn tập và đánh giá cuối học kì 1",["w15","w16","on2"]],["Tôi và các bạn · Mái ấm gia đình",["w19","w20","w21","w22"]],["Mái trường mến yêu · Điều em cần biết",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Bài học từ cuộc sống · Thiên nhiên kì thú",["on3","w28","w29","w30","w31"]],["Thế giới trong mắt em · Đất nước và con người · Ôn tập và đánh giá cuối năm học",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","w9","w10","w11","on1","w12","w13","w14","w15","w16","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","w9","w10","w11","on1","w12","w13","w14","w15","w16","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop2":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6"]],["Phép cộng, phép trừ trong phạm vi 20",["t7","t8","t9","t10","t11","t12","t13","t14"]],["Làm quen với khối lượng, dung tích · Phép cộng, phép trừ (có nhớ) trong phạm vi 100 (phần đầu)",["t15","t16","t17","t18","t19","t20","t21"]],["Phép cộng, phép trừ (có nhớ) trong phạm vi 100 (phần cuối) · Làm quen với hình phẳng",["t22","t23","t24","t25","t26","t27","t28"]],["Ngày – giờ, giờ – phút, ngày – tháng · Ôn tập học kì 1",["t29","t30","t31","t32","t33","t34","t35","t36"]],["Phép nhân, phép chia",["t37","t38","t39","t40","t41","t42","t43","t44","t45"]],["Làm quen với hình khối · Các số trong phạm vi 1000 (phần đầu)",["t46","t47","t48","t49","t50","t51"]],["Các số trong phạm vi 1000 (phần cuối) · Độ dài và đơn vị đo độ dài. Tiền Việt Nam",["t52","t53","t54","t55","t56","t57","t58"]],["Phép cộng, phép trừ trong phạm vi 1000 · Làm quen với yếu tố thống kê, xác suất",["t59","t60","t61","t62","t63","t64","t65","t66","t67"]],["Ôn tập cuối năm",["t68","t69","t70","t71","t72","t73","t74","t75"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75"]},"tv":{"st":[["Em lớn lên từng ngày",["w1","w2","w3","w4"]],["Đi học vui sao",["w5","w6","w7","w8"]],["Ôn tập giữa học kì 1",["on1"]],["Niềm vui tuổi thơ",["w10","w11","w12","w13"]],["Mái ấm gia đình",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1 · Vẻ đẹp quanh em",["on2","w19","w20","w21","w22"]],["Hành tinh xanh của em",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Giao tiếp và kết nối",["on3","w28","w29"]],["Con người Việt Nam",["w30","w31"]],["Việt Nam quê hương em · Ôn tập và đánh giá cuối học kì 2",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop3":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6","t7","t8"]],["Bảng nhân, bảng chia",["t9","t10","t11","t12","t13","t14","t15"]],["Làm quen với hình phẳng, hình khối",["t16","t17","t18","t19","t20","t21","t22"]],["Phép nhân, phép chia trong phạm vi 100 · Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ (phần đầu)",["t23","t24","t25","t26","t27","t28","t29","t30","t31"]],["Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ (phần cuối) · Phép nhân, phép chia trong phạm vi 1 000",["t32","t33","t34","t35","t36","t37","t38","t39","t40"]],["Ôn tập học kì 1 · Các số đến 10 000",["t41","t42","t43","t44","t45","t46","t47","t48","t49"]],["Chu vi, diện tích một số hình phẳng · Cộng, trừ, nhân, chia trong phạm vi 10 000",["t50","t51","t52","t53","t54","t55","t56","t57","t58"]],["Các số đến 100 000 · Cộng, trừ trong phạm vi 100 000",["t59","t60","t61","t62","t63","t64","t65"]],["Xem đồng hồ. Tháng – năm. Tiền Việt Nam · Nhân, chia trong phạm vi 100 000",["t66","t67","t68","t69","t70","t71","t72"]],["Làm quen với yếu tố thống kê, xác suất · Ôn tập cuối năm",["t73","t74","t75","t76","t77","t78","t79","t80","t81"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75","t76","t77","t78","t79","t80","t81"]},"tv":{"st":[["Những trải nghiệm thú vị",["w1","w2","w3","w4"]],["Cổng trường rộng mở",["w5","w6","w7","w8"]],["Ôn tập giữa học kì 1",["on1"]],["Mái nhà yêu thương",["w10","w11","w12","w13"]],["Cộng đồng gắn bó",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1",["on2"]],["Những sắc màu thiên nhiên",["w19","w20","w21","w22"]],["Bài học từ cuộc sống",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Đất nước ngàn năm",["on3","w28","w29","w30","w31"]],["Trái Đất của chúng mình · Ôn tập và đánh giá cuối học kì 2",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop5":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6","t7","t8","t9"]],["Số thập phân · Một số đơn vị đo diện tích",["t10","t11","t12","t13","t14","t15","t16","t17","t18"]],["Các phép tính với số thập phân",["t19","t20","t21","t22","t23","t24"]],["Một số hình phẳng · Ôn tập học kì 1 (phần đầu)",["t25","t26","t27","t28","t29","t30","t31","t32"]],["Ôn tập học kì 1 (phần cuối) · Tỉ số và các bài toán liên quan (phần đầu)",["t33","t34","t35","t36","t37","t38","t39","t40"]],["Tỉ số và các bài toán liên quan (phần cuối) · Thể tích. Đơn vị đo thể tích",["t41","t42","t43","t44","t45","t46","t47","t48"]],["Diện tích và thể tích của một số hình khối",["t49","t50","t51","t52","t53","t54","t55"]],["Số đo thời gian. Vận tốc. Các bài toán liên quan đến chuyển động đều",["t56","t57","t58","t59","t60","t61","t62"]],["Một số yếu tố thống kê và xác suất",["t63","t64","t65","t66","t67"]],["Ôn tập cuối năm",["t68","t69","t70","t71","t72","t73","t74","t75"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75"]},"tv":{"st":[["Thế giới tuổi thơ",["w1","w2","w3","w4"]],["Thiên nhiên kì thú",["w5","w6","w7","w8"]],["Ôn tập và đánh giá giữa học kì 1",["on1"]],["Trên con đường học tập",["w10","w11","w12","w13"]],["Nghệ thuật muôn màu",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1",["on2"]],["Vẻ đẹp cuộc sống",["w19","w20","w21","w22"]],["Hương sắc trăm miền",["w23","w24","w25","w26"]],["Ôn tập và đánh giá giữa học kì 2 · Tiếp bước cha ông",["on3","w28","w29","w30","w31"]],["Thế giới của chúng ta · Ôn tập và đánh giá cuối năm học",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop6":{"toan":{"st":[["Chương I. Tập hợp các số tự nhiên (phần đầu)",["t1","t2","t3"]],["Chương I. Tập hợp các số tự nhiên (phần cuối)",["t4","t5","t6","t7"]],["Chương II. Tính chia hết trong tập hợp các số tự nhiên",["t8","t9","t10","t11","t12"]],["Chương III. Số nguyên",["t13","t14","t15","t16","t17"]],["Chương IV. Một số hình phẳng trong thực tiễn",["t18","t19","t20"]],["Chương V. Tính đối xứng của hình phẳng trong tự nhiên",["t21","t22"]],["Chương VI. Phân số",["t23","t24","t25","t26","t27"]],["Chương VII. Số thập phân",["t28","t29","t30","t31"]],["Chương VIII. Những hình hình học cơ bản",["t32","t33","t34","t35","t36","t37"]],["Chương IX. Dữ liệu và xác suất thực nghiệm",["t38","t39","t40","t41","t42","t43"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43"]},"tv":{"st":[["Bài 1. Tôi và các bạn",["v1d","v1t","v1w"]],["Bài 2. Gõ cửa trái tim",["v2d","v2t","v2w"]],["Bài 3. Yêu thương và chia sẻ",["v3d","v3t","v3w"]],["Bài 4. Quê hương yêu dấu",["v4d","v4t","v4w"]],["Bài 5. Những nẻo đường xứ sở",["v5d","v5t","v5w"]],["Bài 6. Chuyện kể về những người anh hùng",["v6d","v6t","v6w"]],["Bài 7. Thế giới cổ tích",["v7d","v7t","v7w"]],["Bài 8. Khác biệt và gần gũi",["v8d","v8t","v8w"]],["Bài 9. Trái Đất – ngôi nhà chung",["v9d","v9t","v9w"]],["Bài 10. Cuốn sách tôi yêu",["v10d","v10w"]]],"hk":["v1d","v1t","v1w","v2d","v2t","v2w","v3d","v3t","v3w","v4d","v4t","v4w","v5d","v5t","v5w"],"all":["v1d","v1t","v1w","v2d","v2t","v2w","v3d","v3t","v3w","v4d","v4t","v4w","v5d","v5t","v5w","v6d","v6t","v6w","v7d","v7t","v7w","v8d","v8t","v8w","v9d","v9t","v9w","v10d","v10w"]}},"lop7":{"toan":{"st":[["Chương I. Số hữu tỉ",["t1","t2","t3","t4"]],["Chương II. Số thực",["t5","t6","t7"]],["Chương III. Góc và đường thẳng song song",["t8","t9","t10","t11"]],["Chương IV. Tam giác bằng nhau",["t12","t13","t14","t15","t16"]],["Chương V. Thu thập và biểu diễn dữ liệu · Ôn tập học kì 1",["t17","t18","t19","tÔ1","tÔ2","tÔ3"]],["Chương VI. Tỉ lệ thức và đại lượng tỉ lệ",["t20","t21","t22","t23"]],["Chương VII. Biểu thức đại số và đa thức một biến",["t24","t25","t26","t27","t28"]],["Chương VIII. Làm quen với biến cố và xác suất của biến cố",["t29","t30"]],["Chương IX. Quan hệ giữa các yếu tố trong một tam giác",["t31","t32","t33","t34","t35"]],["Chương X. Một số hình khối trong thực tiễn · Ôn tập cuối năm",["t36","t37","tÔ4","tÔ5","tÔ6"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","tÔ1","tÔ2","tÔ3"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","tÔ1","tÔ2","tÔ3","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","tÔ4","tÔ5","tÔ6"]},"tv":{"st":[["Bài 1 – Bài 3 (phần đầu)",["w1"]],["Bài 1 – Bài 3 (phần cuối)",["w4","w7"]],["Ôn tập giữa học kì 1",["on1"]],["Bài 4 – Bài 5",["w11","w14"]],["Ôn tập và đánh giá cuối học kì 1",["on2"]],["Bài 6 – Bài 8 (phần đầu)",["w19"]],["Bài 6 – Bài 8 (phần cuối)",["w22","w25"]],["Ôn tập giữa học kì 2",["on3"]],["Bài 9 – Bài 10",["w28","w31"]],["Ôn tập và đánh giá cuối năm học",["on4"]]],"hk":["w1","w4","w7","on1","w11","w14","on2"],"all":["w1","w4","w7","on1","w11","w14","on2","w19","w22","w25","on3","w28","w31","on4"]}}};
  var TIERS = { s: [1, 1, 1, 2, 2, 2, 2, 3, 3, 3] };
  /* [mã, bậc, emoji Toán, tên Toán, emoji TV, tên TV, mô tả] */
  var M = [
    ['hk', 3, '🏅', 'Vượt Ải Học Kì Một', '📘', 'Vượt Ải Tập Một', 'Làm tốt mọi bài của học kì 1'],
    ['all', 5, '👑', 'Trọn Bộ Toán', '👑', 'Trọn Bộ __TV__', 'Làm tốt mọi bài của cả năm học'],
    ['g10', 1, '✏️', 'Bút Chì Chăm Chỉ', '📗', 'Trang Vở Chăm', 'Làm tốt 10 bài'],
    ['g50', 2, '📚', 'Cặp Sách Nặng Trĩu', '📙', 'Chồng Vở Cao', 'Làm tốt 50 bài'],
    ['g200', 4, '🗻', 'Đỉnh Cao Luyện Tập', '🏛️', 'Thư Viện Sống', 'Làm tốt 200 bài'],
    ['f1', 1, '⭐', 'Một Phát Ăn Ngay', '✨', 'Đọc Một Hiểu Mười', 'Lần đầu làm một bài đã đúng hết'],
    ['f20', 3, '💫', 'Thần Tốc Chính Xác', '🧠', 'Trí Tuệ Ngôn Ngữ', '20 bài lần đầu làm đã đúng hết'],
    ['k1', 2, '💯', 'Điểm Mười Đầu Tiên', '💯', 'Điểm Mười __TV__', '1 lần kiểm tra giỏi'],
    ['k10', 4, '🏆', 'Vua Kiểm Tra Toán', '🏆', 'Vua Kiểm Tra __TV__', '10 lần kiểm tra giỏi'],
    ['d50', 2, '🔥', 'Năm Mươi Ngày Số Học', '🔥', 'Năm Mươi Ngày Con Chữ', '50 ngày có bài làm tốt (không cần liền nhau)']];
  var ST = {
    toan: [['🎒', 'Người Mở Đường Số'], ['➕', 'Hiệp Sĩ Phép Tính'], ['⚖️', 'Thợ Đo Tài Ba'], ['🧮', 'Cao Thủ Con Số'], ['📐', 'Kiến Trúc Sư Hình Học'], ['✖️', 'Pháp Sư Biến Hóa'], ['🔢', 'Nhà Thám Hiểm Số Lớn'], ['📏', 'Kỵ Sĩ Đo Lường'], ['🐎', 'Chiến Binh Ngàn Số'], ['🔍', 'Thám Tử Dữ Liệu']],
    tv: [['🌱', 'Mầm Chữ Nảy Mầm'], ['📖', 'Bạn Đọc Nhỏ'], ['🪁', 'Cánh Diều Ngôn Từ'], ['🏠', 'Trái Tim Ấm Áp'], ['🌸', 'Họa Sĩ Ngôn Từ'], ['🌏', 'Sứ Giả Thiên Nhiên'], ['🪶', 'Người Kể Chuyện'], ['📝', 'Nhà Thơ Nhí'], ['🗺️', 'Hướng Dẫn Viên Văn Hóa'], ['📚', 'Mọt Sách Chính Hiệu']] };
  function kidOf(k) { return (window.BANK && BANK.kid && BANK.kid(k)) || null; }
  function appOf(k) { var b = kidOf(k); return b && b.app || null; }
  function lxOf(k) { var b = kidOf(k); return b && (b.store || b.app) || null; }
  function tvName(k) { var a = appOf(k); return a === 'lop6' || a === 'lop7' ? 'Ngữ Văn' : 'Tiếng Việt'; }
  function subOfId(id) { return /^(t|c|pt)/.test(String(id)) ? 'toan' : 'tv'; }
  function ymd(t) { var d = new Date(+t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function blank() { return { best: {}, good: 0, first: 0, test: 0, days: {} }; }
  /* số liệu học của một bé: {toan:{best:{bài:1}, good, first, test, days}, tv:{…}} */
  function stats(kid) {
    var o = { toan: blank(), tv: blank() }, D = window.THIDUA && THIDUA.data && THIDUA.data(), app = appOf(kid), ok = false;
    try {
      if (window.BANK && BANK.extList) BANK.extList(kid).forEach(function (e) {
        if (!e || e.void || !/^(toan|tv|van)$/.test(e.src)) return;
        /* 26/12/2026: từ 21/12 bài học theo các mức, ghi sổ 'ml|<bài>|<mức hoặc k>', 'ml|de|…', 'ml|ky|…'; mỗi lần đạt đầu tiên là một bài làm tốt */
        if (!(e.v > 0 && /^(round|review)$/.test(e.k)) && !/^ml\|(?:(?!kd\|)[^|]+\|[123k]|(?:de|ky)\|[^|]+\|[^|]+)$/.test(String(e.key || ''))) return;
        var s = e.src === 'toan' ? 'toan' : 'tv'; o[s].good++; o[s].days[e.day || ymd(e.t)] = 1;
      });
    } catch (e) { }
    if (D && app === 'lop6') {
      var S6 = THIDUA.l6Of ? THIDUA.l6Of(kid) : D.l6, S = S6 || {}, L = S.lessons || {}; ok = !!S6;   /* Zin (lớp 6) tiến độ riêng, 13/12/2026 */
      Object.keys(L).forEach(function (id) {
        var h = String((L[id] || {}).h || ''), s = /^v/.test(id) ? 'tv' : 'toan', ones = h.split('').filter(function (c) { return c === '1'; }).length;
        if (h.length >= 10 && Math.round(ones / h.length * 20) / 2 >= 8) o[s].best[id] = 1;
        if (h.length >= 10 && h.slice(0, 10) === '1111111111') o[s].first++;
      });
      (S.tests || []).forEach(function (t) { if (t && +t.n >= 20 && +t.c / +t.n >= 0.98) o[t.subj === 'toan' ? 'toan' : 'tv'].test++; });
    } else if (D && app && D.lx && D.lx[lxOf(kid)]) {   /* Su dùng chung lop3.html, tiến độ riêng 'lop3-su' (12/12/2026) */
      var X = D.lx[lxOf(kid)], kh = kid === 'khoi', nMin = kh ? 15 : 10, pMin = kh ? 0.85 : 0.9, seen = {}; ok = true;
      var B = (X.base && X.base.topics) || {};
      Object.keys(B).forEach(function (id) { var b = B[id] || {}; if ((kh ? +b.bp15 : +b.bp) >= pMin) o[subOfId(id)].best[id] = 1; seen[id] = 1; });
      (X.rounds || []).slice().sort(function (a, b) { return a[0] - b[0]; }).forEach(function (r) {
        if (!Array.isArray(r)) return; var id = r[2], c = +r[3] || 0, n = +r[4] || 0, s = subOfId(id);
        if (n >= nMin && c / n >= pMin) o[s].best[id] = 1;
        if (!seen[id]) { seen[id] = 1; if (n >= 10 && c === n) o[s].first++; }
      });
      (X.tests || []).forEach(function (t) { if (!Array.isArray(t)) return; var n = +t[3] || 0, c = +t[4] || 0; if (n >= 10 && c / n >= 0.95) o[t[2] === 'toan' ? 'toan' : 'tv'].test++; });
    }
    o.ok = ok; return o;
  }
  function every(ids, best) { return ids.length > 0 && ids.every(function (id) { return best[id]; }); }
  function cnt(ids, best) { return ids.filter(function (id) { return best[id]; }).length; }
  /* 40 huy chương của một bé, cùng dạng huy hiệu tiếng Anh: {id, g, t, e, n, d, v, goal, ok} */
  function defs(kid) {
    var app = appOf(kid), C = CAT[app] || null, S = stats(kid), out = [], TV = tvName(kid);
    ['toan', 'tv'].forEach(function (s) {
      var c = C && C[s], x = S[s], pre = s === 'toan' ? 'mt_' : 'mv_', subj = s === 'toan' ? 'Toán' : TV;
      var add = function (id, t, e, n, d, v, goal, extra) { var b = { id: pre + id, g: s, t: t, e: e, n: n.replace('__TV__', TV), d: d, v: Math.min(v, goal), goal: goal, ok: v >= goal }; if (extra) for (var k in extra) b[k] = extra[k]; out.push(b); };
      for (var i = 0; i < 10; i++) {
        var stg = c && c.st[i], ids = stg ? stg[1] : [];
        add('s' + (i + 1), TIERS.s[i], ST[s][i][0], ST[s][i][1], 'Xong chặng ' + (i + 1) + ' ' + subj + (stg ? ': ' + stg[0] : ''), cnt(ids, x.best), Math.max(1, ids.length), { st: i + 1 });
      }
      M.forEach(function (m) {
        var e = s === 'toan' ? m[2] : m[4], n = s === 'toan' ? m[3] : m[5], d = m[6] + ' ' + subj, v = 0, goal = 1;
        if (m[0] === 'hk') { var h = c ? c.hk : []; v = cnt(h, x.best); goal = Math.max(1, h.length); }
        else if (m[0] === 'all') { var a = c ? c.all : []; v = cnt(a, x.best); goal = Math.max(1, a.length); }
        else if (m[0] === 'g10' || m[0] === 'g50' || m[0] === 'g200') { goal = +m[0].slice(1); v = x.good; }
        else if (m[0] === 'f1' || m[0] === 'f20') { goal = +m[0].slice(1); v = x.first; }
        else if (m[0] === 'k1' || m[0] === 'k10') { goal = +m[0].slice(1); v = x.test; }
        else if (m[0] === 'd50') { goal = 50; v = Object.keys(x.days).length; }
        add(m[0], m[1], e, n, d, v, goal);
      });
    });
    return out;
  }
  /* đủ dữ liệu để trao huy chương: đã tải xong số liệu học (không thiếu) và sổ sao các môn của cả 6 bạn */
  var EXT = false; try { if (window.BANK && BANK.extReady) BANK.extReady.then(function (r) { EXT = !!r; }); } catch (e) { }
  function ready(kid) { var D = window.THIDUA && THIDUA.data && THIDUA.data(); return !!(EXT && D && !D.partial && stats(kid).ok); }
  /* 🏵️ 4 huy chương đặc biệt (anh chọn 26/12/2026): không xu, không cộng điểm danh hiệu. ta = các ngày đã học đủ tiếng Anh (tuvung.html đưa vào).
     Trạng thái đọc từ dữ liệu sẵn có: sổ BANK (đề Toán nâng cao, Tủ sách, ngày học Toán, Tiếng Việt) và các lượt làm bài đã lưu. */
  var QUYEN = null;
  function dacBiet(kid, ta) {
    var co = 0, sach = {}, tr = 0, ng = { toan: {}, tv: {} }, D = window.THIDUA && THIDUA.data && THIDUA.data(), ph = 0;
    QUYEN = window.LINHAN && LINHAN.SACH || {};
    try { if (window.BANK && BANK.extList) BANK.extList(kid).forEach(function (e) {
      if (!e || e.void) return; var k = String(e.key || ''), m;
      if (/^tnc\|de\|/.test(k)) { if ((m = /\((\d+)\/(\d+)\)/.exec(e.r || '')) && +m[2] >= 20 && m[1] === m[2]) co = 1; }
      else if ((m = /^ts\|([^|]+)\|(.+)$/.exec(k))) (sach[m[1]] = sach[m[1]] || {})[m[2]] = 1;
      if (/^(toan|tv|van)$/.test(e.src)) ng[e.src === 'toan' ? 'toan' : 'tv'][e.day || ymd(e.t)] = 1;
    }); } catch (e) { }
    Object.keys(sach).forEach(function (b) { if (QUYEN[b] && Object.keys(sach[b]).length >= QUYEN[b]) tr++; });
    var gm = (ta || []).filter(function (d) { return ng.toan[d] && ng.tv[d]; }).length;
    try {
      if (D && appOf(kid) === 'lop6') { var L = ((THIDUA.l6Of ? THIDUA.l6Of(kid) : D.l6) || {}).lessons || {};
        Object.keys(L).forEach(function (id) { var h = String((L[id] || {}).h || ''); if (h.length >= 20 && (h.slice(0, 10).match(/1/g) || []).length < 5 && h.slice(-10) === '1111111111') ph++; }); }
      else if (D && D.lx && D.lx[lxOf(kid)]) { var th = {}, xg = {};
        (D.lx[lxOf(kid)].rounds || []).slice().sort(function (a, b) { return a[0] - b[0]; }).forEach(function (r) { if (!Array.isArray(r) || !(+r[4] >= 5)) return; if (+r[3] / +r[4] < 0.5) th[r[2]] = 1; else if (th[r[2]] && +r[3] === +r[4]) xg[r[2]] = 1; });
        ph = Object.keys(xg).length; }
    } catch (e) { }
    return [['co', 3, '🚩', 'Cắm Cờ Đỉnh Núi', 'Làm một đề 20 câu Toán nâng cao đúng cả 20 câu', co, 1],
      ['sach', 3, '⛵', 'Thuyền Trưởng Sách', 'Đọc trọn 3 quyển trong Tủ sách', tr, 3],
      ['mam', 4, '🌾', 'Người Gieo Mầm', '30 ngày học đủ cả tiếng Anh, Toán và ' + tvName(kid), gm, 30],
      ['ph', 4, '🌅', 'Phượng Hoàng Tái Sinh', '5 bài từng dưới 5 điểm, con làm lại và đúng hết', ph, 5]
    ].map(function (x) { return { id: 'db_' + x[0], g: 'db', t: x[1], e: x[2], n: x[3], d: x[4], v: Math.min(x[5], x[6]), goal: x[6], ok: x[5] >= x[6] }; });
  }
  window.MONHOC = { CAT: CAT, dacBiet: dacBiet, defs: defs, stats: stats, ready: ready, XU: { 1: 3, 2: 6, 3: 12, 4: 25, 5: 50 } };
})();
