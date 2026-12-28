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
  var CAT = {"lop1":{"toan":{"st":[["Các số từ 0 đến 10",["t1","t2","t3","t4","t5","t6"]],["Làm quen với một số hình phẳng",["t7","t8","t9"]],["Phép cộng, phép trừ trong phạm vi 10",["t10","t11","t12","t13"]],["Làm quen với một số hình khối",["t14","t15","t16"]],["Ôn tập học kì 1",["t17","t18","t19","t20"]],["Các số đến 100",["t21","t22","t23","t24"]],["Độ dài và đo độ dài",["t25","t26","t27","t28"]],["Phép cộng, phép trừ (không nhớ) trong phạm vi 100",["t29","t30","t31","t32","t33"]],["Thời gian. Giờ và lịch",["t34","t35","t36","t37"]],["Ôn tập cuối năm",["t38","t39","t40","t41"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41"]},"tv":{"st":[["Học âm, chữ (tuần 1–6) (phần đầu)",["w1","w2","w3"]],["Học âm, chữ (tuần 1–6) (phần cuối)",["w4","w5","w6"]],["Học vần (tuần 7–11) (phần đầu)",["w7","w8","w9"]],["Học vần (tuần 7–11) (phần cuối) · Ôn tập giữa học kì 1",["w10","w11","on1"]],["Học vần (tuần 12–16) (phần đầu)",["w12","w13","w14"]],["Học vần (tuần 12–16) (phần cuối) · Ôn tập và đánh giá cuối học kì 1",["w15","w16","on2"]],["Tôi và các bạn · Mái ấm gia đình",["w19","w20","w21","w22"]],["Mái trường mến yêu · Điều em cần biết",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Bài học từ cuộc sống · Thiên nhiên kì thú",["on3","w28","w29","w30","w31"]],["Thế giới trong mắt em · Đất nước và con người · Ôn tập và đánh giá cuối năm học",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","w9","w10","w11","on1","w12","w13","w14","w15","w16","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","w9","w10","w11","on1","w12","w13","w14","w15","w16","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop2":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6"]],["Phép cộng, phép trừ trong phạm vi 20",["t7","t8","t9","t10","t11","t12","t13","t14"]],["Làm quen với khối lượng, dung tích · Phép cộng, phép trừ (có nhớ) trong phạm vi 100 (phần đầu)",["t15","t16","t17","t18","t19","t20","t21"]],["Phép cộng, phép trừ (có nhớ) trong phạm vi 100 (phần cuối) · Làm quen với hình phẳng",["t22","t23","t24","t25","t26","t27","t28"]],["Ngày – giờ, giờ – phút, ngày – tháng · Ôn tập học kì 1",["t29","t30","t31","t32","t33","t34","t35","t36"]],["Phép nhân, phép chia",["t37","t38","t39","t40","t41","t42","t43","t44","t45"]],["Làm quen với hình khối · Các số trong phạm vi 1000 (phần đầu)",["t46","t47","t48","t49","t50","t51"]],["Các số trong phạm vi 1000 (phần cuối) · Độ dài và đơn vị đo độ dài. Tiền Việt Nam",["t52","t53","t54","t55","t56","t57","t58"]],["Phép cộng, phép trừ trong phạm vi 1000 · Làm quen với yếu tố thống kê, xác suất",["t59","t60","t61","t62","t63","t64","t65","t66","t67"]],["Ôn tập cuối năm",["t68","t69","t70","t71","t72","t73","t74","t75"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75"]},"tv":{"st":[["Em lớn lên từng ngày",["w1","w2","w3","w4"]],["Đi học vui sao",["w5","w6","w7","w8"]],["Ôn tập giữa học kì 1",["on1"]],["Niềm vui tuổi thơ",["w10","w11","w12","w13"]],["Mái ấm gia đình",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1 · Vẻ đẹp quanh em",["on2","w19","w20","w21","w22"]],["Hành tinh xanh của em",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Giao tiếp và kết nối",["on3","w28","w29"]],["Con người Việt Nam",["w30","w31"]],["Việt Nam quê hương em · Ôn tập và đánh giá cuối học kì 2",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop3":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6","t7","t8"]],["Bảng nhân, bảng chia",["t9","t10","t11","t12","t13","t14","t15"]],["Làm quen với hình phẳng, hình khối",["t16","t17","t18","t19","t20","t21","t22"]],["Phép nhân, phép chia trong phạm vi 100 · Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ (phần đầu)",["t23","t24","t25","t26","t27","t28","t29","t30","t31"]],["Một số đơn vị đo độ dài, khối lượng, dung tích, nhiệt độ (phần cuối) · Phép nhân, phép chia trong phạm vi 1 000",["t32","t33","t34","t35","t36","t37","t38","t39","t40"]],["Ôn tập học kì 1 · Các số đến 10 000",["t41","t42","t43","t44","t45","t46","t47","t48","t49"]],["Chu vi, diện tích một số hình phẳng · Cộng, trừ, nhân, chia trong phạm vi 10 000",["t50","t51","t52","t53","t54","t55","t56","t57","t58"]],["Các số đến 100 000 · Cộng, trừ trong phạm vi 100 000",["t59","t60","t61","t62","t63","t64","t65"]],["Xem đồng hồ. Tháng – năm. Tiền Việt Nam · Nhân, chia trong phạm vi 100 000",["t66","t67","t68","t69","t70","t71","t72"]],["Làm quen với yếu tố thống kê, xác suất · Ôn tập cuối năm",["t73","t74","t75","t76","t77","t78","t79","t80","t81"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75","t76","t77","t78","t79","t80","t81"]},"tv":{"st":[["Những trải nghiệm thú vị",["w1","w2","w3","w4"]],["Cổng trường rộng mở",["w5","w6","w7","w8"]],["Ôn tập giữa học kì 1",["on1"]],["Mái nhà yêu thương",["w10","w11","w12","w13"]],["Cộng đồng gắn bó",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1",["on2"]],["Những sắc màu thiên nhiên",["w19","w20","w21","w22"]],["Bài học từ cuộc sống",["w23","w24","w25","w26"]],["Ôn tập giữa học kì 2 · Đất nước ngàn năm",["on3","w28","w29","w30","w31"]],["Trái Đất của chúng mình · Ôn tập và đánh giá cuối học kì 2",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop5":{"toan":{"st":[["Ôn tập và bổ sung",["t1","t2","t3","t4","t5","t6","t7","t8","t9"]],["Số thập phân · Một số đơn vị đo diện tích",["t10","t11","t12","t13","t14","t15","t16","t17","t18"]],["Các phép tính với số thập phân",["t19","t20","t21","t22","t23","t24"]],["Một số hình phẳng · Ôn tập học kì 1 (phần đầu)",["t25","t26","t27","t28","t29","t30","t31","t32"]],["Ôn tập học kì 1 (phần cuối) · Tỉ số và các bài toán liên quan (phần đầu)",["t33","t34","t35","t36","t37","t38","t39","t40"]],["Tỉ số và các bài toán liên quan (phần cuối) · Thể tích. Đơn vị đo thể tích",["t41","t42","t43","t44","t45","t46","t47","t48"]],["Diện tích và thể tích của một số hình khối",["t49","t50","t51","t52","t53","t54","t55"]],["Số đo thời gian. Vận tốc. Các bài toán liên quan đến chuyển động đều",["t56","t57","t58","t59","t60","t61","t62"]],["Một số yếu tố thống kê và xác suất",["t63","t64","t65","t66","t67"]],["Ôn tập cuối năm",["t68","t69","t70","t71","t72","t73","t74","t75"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43","t44","t45","t46","t47","t48","t49","t50","t51","t52","t53","t54","t55","t56","t57","t58","t59","t60","t61","t62","t63","t64","t65","t66","t67","t68","t69","t70","t71","t72","t73","t74","t75"]},"tv":{"st":[["Thế giới tuổi thơ",["w1","w2","w3","w4"]],["Thiên nhiên kì thú",["w5","w6","w7","w8"]],["Ôn tập và đánh giá giữa học kì 1",["on1"]],["Trên con đường học tập",["w10","w11","w12","w13"]],["Nghệ thuật muôn màu",["w14","w15","w16","w17"]],["Ôn tập và đánh giá cuối học kì 1",["on2"]],["Vẻ đẹp cuộc sống",["w19","w20","w21","w22"]],["Hương sắc trăm miền",["w23","w24","w25","w26"]],["Ôn tập và đánh giá giữa học kì 2 · Tiếp bước cha ông",["on3","w28","w29","w30","w31"]],["Thế giới của chúng ta · Ôn tập và đánh giá cuối năm học",["w32","w33","w34","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","on1","w10","w11","w12","w13","w14","w15","w16","w17","on2","w19","w20","w21","w22","w23","w24","w25","w26","on3","w28","w29","w30","w31","w32","w33","w34","on4"]}},"lop6":{"toan":{"st":[["Chương I. Tập hợp các số tự nhiên (phần đầu)",["t1","t2","t3"]],["Chương I. Tập hợp các số tự nhiên (phần cuối)",["t4","t5","t6","t7"]],["Chương II. Tính chia hết trong tập hợp các số tự nhiên",["t8","t9","t10","t11","t12"]],["Chương III. Số nguyên",["t13","t14","t15","t16","t17"]],["Chương IV. Một số hình phẳng trong thực tiễn",["t18","t19","t20"]],["Chương V. Tính đối xứng của hình phẳng trong tự nhiên",["t21","t22"]],["Chương VI. Phân số",["t23","t24","t25","t26","t27"]],["Chương VII. Số thập phân",["t28","t29","t30","t31"]],["Chương VIII. Những hình hình học cơ bản",["t32","t33","t34","t35","t36","t37"]],["Chương IX. Dữ liệu và xác suất thực nghiệm",["t38","t39","t40","t41","t42","t43"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","t38","t39","t40","t41","t42","t43"]},"tv":{"st":[["Bài 1. Tôi và các bạn",["v1d","v1t","v1w"]],["Bài 2. Gõ cửa trái tim",["v2d","v2t","v2w"]],["Bài 3. Yêu thương và chia sẻ",["v3d","v3t","v3w"]],["Bài 4. Quê hương yêu dấu",["v4d","v4t","v4w"]],["Bài 5. Những nẻo đường xứ sở",["v5d","v5t","v5w"]],["Bài 6. Chuyện kể về những người anh hùng",["v6d","v6t","v6w"]],["Bài 7. Thế giới cổ tích",["v7d","v7t","v7w"]],["Bài 8. Khác biệt và gần gũi",["v8d","v8t","v8w"]],["Bài 9. Trái Đất – ngôi nhà chung",["v9d","v9t","v9w"]],["Bài 10. Cuốn sách tôi yêu",["v10d","v10w"]]],"hk":["v1d","v1t","v1w","v2d","v2t","v2w","v3d","v3t","v3w","v4d","v4t","v4w","v5d","v5t","v5w"],"all":["v1d","v1t","v1w","v2d","v2t","v2w","v3d","v3t","v3w","v4d","v4t","v4w","v5d","v5t","v5w","v6d","v6t","v6w","v7d","v7t","v7w","v8d","v8t","v8w","v9d","v9t","v9w","v10d","v10w"]}},"lop7":{"toan":{"st":[["Chương I. Số hữu tỉ",["t1","t2","t3","t4"]],["Chương II. Số thực",["t5","t6","t7"]],["Chương III. Góc và đường thẳng song song",["t8","t9","t10","t11"]],["Chương IV. Tam giác bằng nhau",["t12","t13","t14","t15","t16"]],["Chương V. Thu thập và biểu diễn dữ liệu · Ôn tập học kì 1",["t17","t18","t19","tÔ1","tÔ2","tÔ3"]],["Chương VI. Tỉ lệ thức và đại lượng tỉ lệ",["t20","t21","t22","t23"]],["Chương VII. Biểu thức đại số và đa thức một biến",["t24","t25","t26","t27","t28"]],["Chương VIII. Làm quen với biến cố và xác suất của biến cố",["t29","t30"]],["Chương IX. Quan hệ giữa các yếu tố trong một tam giác",["t31","t32","t33","t34","t35"]],["Chương X. Một số hình khối trong thực tiễn · Ôn tập cuối năm",["t36","t37","tÔ4","tÔ5","tÔ6"]]],"hk":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","tÔ1","tÔ2","tÔ3"],"all":["t1","t2","t3","t4","t5","t6","t7","t8","t9","t10","t11","t12","t13","t14","t15","t16","t17","t18","t19","tÔ1","tÔ2","tÔ3","t20","t21","t22","t23","t24","t25","t26","t27","t28","t29","t30","t31","t32","t33","t34","t35","t36","t37","tÔ4","tÔ5","tÔ6"]},"tv":{"st":[["Bài 1. Bầu trời tuổi thơ",["w1","w2","w3"]],["Bài 2. Khúc nhạc tâm hồn",["w4","w5","w6"]],["Bài 3. Cội nguồn yêu thương",["w7","w8","w9","on1"]],["Bài 4. Giai điệu đất nước",["w11","w12","w13"]],["Bài 5. Màu sắc trăm miền",["w14","w15","w16","on2"]],["Bài 6. Bài học cuộc sống",["w19","w20","w21"]],["Bài 7. Thế giới viễn tưởng",["w22","w23","w24"]],["Bài 8. Trải nghiệm để trưởng thành",["w25","w26","w27","on3"]],["Bài 9. Hòa điệu với tự nhiên",["w28","w29","w30"]],["Bài 10. Trang sách và cuộc sống",["w31","on4"]]],"hk":["w1","w2","w3","w4","w5","w6","w7","w8","w9","on1","w11","w12","w13","w14","w15","w16","on2"],"all":["w1","w2","w3","w4","w5","w6","w7","w8","w9","on1","w11","w12","w13","w14","w15","w16","on2","w19","w20","w21","w22","w23","w24","w25","w26","w27","on3","w28","w29","w30","w31","on4"]}}};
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
        var s = e.src === 'toan' ? 'toan' : 'tv'; o[s].good++; o[s].days[e.day || ymd(e.t)] = 1; var mk = /^ml\|((?:t|c|w|v|on)[^|]*)\|k$/.exec(String(e.key || '')); if (mk) o[s].best[mk[1]] = 1;   /* đạt Kiểm tra bài (đã thuộc) là đã làm tốt bài đó, tính vào chặng */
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
  /* 🏅 huy hiệu mới cho mọi tính năng học (anh chốt 26/12/2026): mã 'hm_…', xu theo hạng như huy chương môn học, đạt sẵn lúc mở thì không xu;
     không sao; có cộng điểm danh hiệu và tính vào số huy hiệu mở phông nền (anh chốt 28/12/2026; x: 1 = không xét danh hiệu đặc biệt). Mốc nào cũng phải có đủ bài thật để đạt: thêm, bớt bài thì chạy cong-cu/huy-hieu/soat.js.
     c = số liệu tiếng Anh (bctx trong tuvung.html), h = LINHAN.giaTri(kid).hh (Toán nâng cao, Tủ sách, mầm non, người lớn; gộp máy và kho), n = {tr: số mảng Học nâng cao, c1: số bài đọc C1 từ 85%} */
  function so(kid, f) { var s = {}, n = 0; try { BANK.extList(kid).forEach(function (e) { if (!e || e.void) return; var k = f(e, String(e.key || '')); if (k && !s[k]) { s[k] = 1; n++; } }); } catch (x) { } return n; }
  function key(rx) { return function (e, k) { return rx.test(k) && k; }; }
  function them(kid, c, h, n) {
    var K = kidOf(kid) || {}, app = appOf(kid), B = [], g = '', sq = 0; c = c || {}; h = h || {}; n = n || {};
    var nhom = function (x) { g = x; sq = 0; };
    /* bậc, hình, tên, mô tả, đang có, mốc */
    var a = function (t, e, ten, d, v, goal) { v = Math.floor(+v || 0); B.push({ id: 'hm_' + g + (++sq), g: 'h' + g, t: t, e: e, n: ten, d: d, v: Math.min(v, goal), goal: goal, ok: v >= goal, secret: false, x: 1 }); };
    var day = function (f) { return so(kid, function (e, k) { return f(e, k) && (e.day || ymd(e.t)); }); };
    var vtv = so(kid, key(/^vt\|d\|/)), vtd = so(kid, function (e, k) { return e.k === 'vtk1' && k; });
    var vua = function () { nhom('vt');
      a(1, '🎤', 'Bước Lên Sân Khấu', 'Qua 5 ván Vua tiếng Việt', vtv, 5); a(1, '🔤', 'Tay Ghép Chữ', 'Qua 20 ván Vua tiếng Việt', vtv, 20); a(2, '🧩', 'Thợ Giải Đố Chữ', 'Qua 60 ván Vua tiếng Việt', vtv, 60);
      a(2, '🥇', 'Đầu Bảng Vàng', 'Một lần đứng hạng 1 Bảng vàng tuần Vua tiếng Việt', vtd, 1); a(3, '🎩', 'Bậc Thầy Câu Chữ', 'Qua 150 ván Vua tiếng Việt', vtv, 150); a(4, '👑', 'Vương Miện Tiếng Việt', 'Qua 300 ván Vua tiếng Việt', vtv, 300); };
    if (K.mn) {
      nhom('ct'); a(1, '🧸', 'Truyện Đầu Tiên', 'Nghe xong 1 truyện cổ tích', h.ct, 1); a(1, '🍪', 'Năm Truyện Ngọt Ngào', 'Nghe xong 5 truyện cổ tích', h.ct, 5); a(2, '🏕️', 'Lều Truyện Nhỏ', 'Nghe xong 15 truyện cổ tích', h.ct, 15);
      a(2, '🦉', 'Cú Con Nhớ Truyện', '10 truyện trả lời đúng cả 5 câu', h.ct5, 10); a(2, '🎑', 'Đêm Trăng Kể Chuyện', 'Nghe xong 30 truyện cổ tích', h.ct, 30); a(3, '🪞', 'Gương Thần Cổ Tích', '50 truyện trả lời đúng cả 5 câu', h.ct5, 50);
      a(3, '🏰', 'Lâu Đài Cổ Tích', 'Nghe xong 60 truyện cổ tích', h.ct, 60); a(4, '📚', 'Kho Truyện Của Bé', 'Nghe xong cả 90 truyện cổ tích', h.ct, 90);
      nhom('to'); a(1, '🖍️', 'Nét Bút Đầu Tiên', 'Tô xong 5 bài Tập tô', h.to, 5); a(1, '✏️', 'Bàn Tay Khéo Léo', 'Tô xong 15 bài Tập tô', h.to, 15); a(2, '📝', 'Tự Viết Được Rồi', '10 bài con tự viết được', h.toG, 10);
      a(2, '🎨', 'Hộp Màu Đầy Ắp', 'Tô xong 30 bài Tập tô', h.to, 30); a(3, '🖌️', 'Nét Chữ Thật Đẹp', '40 bài con tự viết được', h.toG, 40); a(4, '🏅', 'Nghệ Sĩ Nét Chữ', 'Tô xong cả 60 bài Tập tô', h.to, 60);
      nhom('tm'); a(1, '🔍', 'Kính Lúp Bé Xíu', 'Xong 5 chặng Tinh mắt', h.tm, 5); a(1, '🐞', 'Mắt Tinh Như Bọ Rùa', 'Xong 15 chặng Tinh mắt', h.tm, 15); a(2, '🎯', 'Nhìn Là Thấy', '10 chặng Tinh mắt đúng ngay', h.tmG, 10);
      a(2, '🦅', 'Mắt Đại Bàng Con', 'Xong 30 chặng Tinh mắt', h.tm, 30); a(3, '🔭', 'Kính Viễn Vọng', '40 chặng Tinh mắt đúng ngay', h.tmG, 40); a(4, '💎', 'Đôi Mắt Kim Cương', 'Xong cả 60 chặng Tinh mắt', h.tm, 60);
      nhom('tu'); a(3, '🎡', 'Ba Trăm Từ Tíu Tít', 'Thuộc 300 từ tiếng Anh', h.tu, 300); a(4, '🚀', 'Năm Trăm Từ Bay Cao', 'Thuộc 500 từ tiếng Anh', h.tu, 500); a(4, '🌈', 'Cầu Vồng Từ Vựng', 'Thuộc 750 từ tiếng Anh', h.tu, 750); a(5, '🌟', 'Nghìn Từ Lấp Lánh', 'Thuộc 1.000 từ tiếng Anh', h.tu, 1000);
      nhom('nl'); a(1, '🌰', 'Sóc Nhỏ Cất Hạt', '10 điều con còn nhớ sau một tháng', h.nho, 10); a(2, '🐘', 'Voi Con Nhớ Dai', '50 điều con còn nhớ sau một tháng', h.nho, 50); a(3, '🗝️', 'Chìa Khóa Trí Nhớ', '200 điều con còn nhớ sau một tháng', h.nho, 200); a(5, '🏛️', 'Kho Báu Trí Nhớ', '500 điều con còn nhớ sau một tháng', h.nho, 500);
      vua(); return B; }
    if (K.nl) {
      nhom('doc'); a(1, '📖', 'Trang Đọc Đầu Tiên', 'Qua 1 bài đọc hiểu', h.doc, 1); a(1, '🔎', 'Đọc Là Hiểu', '1 bài đọc đúng từ 90%', h.docG, 1); a(1, '💯', 'Đọc Không Sót Ý', '1 bài đọc đúng hết', h.docP, 1);
      a(2, '📰', 'Độc Giả Đều Đặn', 'Qua 10 bài đọc hiểu', h.doc, 10); a(2, '🗞️', 'Bạn Của Trang Báo', 'Qua 30 bài đọc hiểu', h.doc, 30); a(2, '🎯', 'Đọc Trúng Ý', '10 bài đọc đúng từ 90%', h.docG, 10); a(2, '🌟', 'Mười Bài Trọn Ý', '10 bài đọc đúng hết', h.docP, 10);
      a(3, '📚', 'Tủ Bài Đọc', 'Qua 70 bài đọc hiểu', h.doc, 70); a(3, '🦉', 'Đọc Kĩ Hiểu Sâu', '40 bài đọc đúng từ 90%', h.docG, 40); a(3, '🧗', 'Chạm Đỉnh C1', '3 bài đọc bậc C1 đúng từ 85%', n.c1, 3);
      a(4, '🏛️', 'Học Giả Bền Bỉ', 'Qua 140 bài đọc hiểu', h.doc, 140); a(5, '👑', 'Bậc Thầy Đọc Hiểu', '90 bài đọc đúng từ 90%', h.docG, 90);
      nhom('viet'); a(1, '✍️', 'Câu Viết Đầu Tay', 'Viết đạt 3 câu dịch', h.cau, 3); a(1, '📨', 'Lá Thư Đầu Tiên', 'Viết đạt 1 email', h.thu, 1); a(2, '🖋️', 'Cây Bút Chăm Chỉ', 'Viết đạt 30 câu dịch', h.cau, 30); a(2, '📬', 'Hộp Thư Mười Lá', 'Viết đạt 10 email', h.thu, 10);
      a(2, '✅', 'Chuẩn Từng Chữ', '20 câu viết khớp từ 95%', h.chuan, 20); a(2, '📜', 'Trăm Câu Lưu Loát', 'Viết đạt 100 câu dịch', h.cau, 100); a(3, '💌', 'Người Viết Thư Duyên Dáng', 'Viết đạt 30 email', h.thu, 30); a(3, '💠', 'Ngòi Bút Không Lỗi', '150 câu viết khớp từ 95%', h.chuan, 150);
      a(4, '🗃️', 'Chuyên Gia Email', 'Viết đạt 56 email', h.thu, 56); a(5, '👑', 'Bậc Thầy Ngòi Bút', 'Viết đạt 280 câu dịch', h.cau, 280);
      nhom('nc'); a(1, '🚀', 'Cất Cánh', 'Qua 1 bài Học nâng cao', h.nc, 1); a(1, '🧭', 'Năm Bài Khám Phá', 'Qua 5 bài Học nâng cao', h.nc, 5); a(2, '🎯', 'Nâng Cao Chuẩn Xác', '5 bài Học nâng cao từ 90%', h.ncG, 5); a(2, '🛰️', 'Bay Xa Hơn', 'Qua 15 bài Học nâng cao', h.nc, 15);
      a(3, '🧩', 'Trọn Một Mảng', 'Xong mọi bài của 1 mảng Học nâng cao', n.tr, 1); a(3, '💫', 'Hai Mươi Bài Sáng', '20 bài Học nâng cao từ 90%', h.ncG, 20); a(4, '🌌', 'Giữa Các Vì Sao', 'Qua 30 bài Học nâng cao', h.nc, 30); a(5, '👑', 'Chinh Phục Mọi Mảng', 'Xong cả 6 mảng Học nâng cao', n.tr, 6);
      nhom('on'); a(1, '🔁', 'Tuần Ôn Trộn', 'Làm Ôn trộn 7 ngày', h.on, 7); a(2, '📅', 'Tháng Đạt Chuẩn', '1 lần Kiểm tra cuối tháng đúng từ 80%', h.kt, 1); a(2, '🧠', 'Ôn Đều Nhớ Lâu', 'Làm Ôn trộn 30 ngày', h.on, 30); a(3, '🗓️', 'Bốn Tháng Vững Vàng', '4 lần Kiểm tra cuối tháng đúng từ 80%', h.kt, 4);
      a(3, '🛡️', 'Trăm Ngày Ôn Luyện', 'Làm Ôn trộn 100 ngày', h.on, 100); a(4, '🏆', 'Mười Tháng Bền Chí', '10 lần Kiểm tra cuối tháng đúng từ 80%', h.kt, 10);
    } else {
      var chu = (window.LINHAN && LINHAN.CHU && (LINHAN.CHU[app] || LINHAN.CHU.lop2)) || [0, 0, 30000, 0, 75000, 100000], vn = function (x) { return (+x).toLocaleString('vi'); }, dSach = day(key(/^ts\|/));
      nhom('ts'); a(1, '📗', 'Mở Trang Sách Đầu', 'Đọc đạt 1 phần trong Tủ sách', h.phan, 1); a(1, '💯', 'Đọc Là Nhớ', '1 phần trả lời đúng hết', h.dung, 1); a(1, '🌙', 'Bảy Ngày Bên Sách', '7 ngày có đọc đạt sách', dSach, 7);
      a(2, '📚', 'Mười Phần Sách', 'Đọc đạt 10 phần trong Tủ sách', h.phan, 10); a(2, '🔖', 'Dấu Trang Bền Bỉ', 'Đọc đạt 30 phần trong Tủ sách', h.phan, 30); a(2, '🎯', 'Mười Phần Trọn Vẹn', '10 phần trả lời đúng hết', h.dung, 10); a(2, '🛋️', 'Góc Đọc Quen Thuộc', '30 ngày có đọc đạt sách', dSach, 30);
      a(3, '🗺️', 'Nhà Du Hành Trang Sách', 'Đọc đạt ' + vn(chu[2]) + ' chữ', h.chu, chu[2]); a(3, '🦉', 'Mọt Sách Tinh Tường', '50 phần trả lời đúng hết', h.dung, 50); a(3, '📅', 'Trăm Ngày Đọc Sách', '100 ngày có đọc đạt sách', dSach, 100);
      a(4, '🏛️', 'Thư Viện Di Động', 'Đọc đạt ' + vn(chu[4]) + ' chữ', h.chu, chu[4]); a(5, '👑', 'Nhà Thông Thái Ngàn Trang', 'Đọc đạt ' + vn(chu[5]) + ' chữ', h.chu, chu[5]);
      var cd = (window.LINHAN && LINHAN.LOP && LINHAN.LOP[app] || [0, 0, 0, 13])[3], nua = Math.ceil(cd / 2), dTnc = so(kid, key(/^tnc\|de\|[^|]*$/));
      nhom('tn'); a(1, '🧠', 'Chuyên Đề Đầu Tiên', 'Thuộc 1 chuyên đề Toán nâng cao', h.cd, 1); a(1, '🔟', 'Mười Trên Mười', 'Đúng cả 10 câu trong một lượt Toán nâng cao', h.muoi, 1); a(1, '📝', 'Đề Chặng Đầu Tay', 'Đạt 1 đề chặng Toán nâng cao', dTnc, 1);
      a(2, '🧩', 'Ba Chuyên Đề Vững', 'Thuộc 3 chuyên đề Toán nâng cao', h.cd, 3); a(2, '🏅', 'Chạm Mức Học Sinh Giỏi', 'Qua mức Học sinh giỏi của 1 chuyên đề', h.hsg, 1); a(2, '📋', 'Ba Đề Chắc Tay', 'Đạt 3 đề chặng Toán nâng cao', dTnc, 3); a(2, '💫', 'Năm Lượt Trọn Điểm', '5 lượt Toán nâng cao đúng cả 10 câu', h.muoi, 5);
      a(3, '⛰️', 'Nửa Đường Lên Đỉnh', 'Thuộc ' + nua + ' chuyên đề Toán nâng cao', h.cd, nua); a(3, '🥇', 'Nửa Chặng Học Sinh Giỏi', 'Qua mức Học sinh giỏi của ' + nua + ' chuyên đề', h.hsg, nua); a(3, '🗂️', 'Mười Đề Vững Vàng', 'Đạt 10 đề chặng Toán nâng cao', dTnc, 10);
      a(4, '🏔️', 'Chinh Phục Mọi Chuyên Đề', 'Thuộc cả ' + cd + ' chuyên đề Toán nâng cao', h.cd, cd); a(5, '👑', 'Trạng Nguyên Toán Học', 'Qua mức Học sinh giỏi của cả ' + cd + ' chuyên đề', h.hsg, cd);
      /* 🧠 nhớ lâu (26/12/2026): làm lại đúng sau hơn một tháng; xem muc.js, lop6.html, toannc.html */
      a(2, '🌰', 'Hạt Nhớ Đầu Tiên', 'Nhớ lâu 1 chuyên đề Toán nâng cao (làm lại vẫn đạt sau một tháng)', h.tnNho, 1); a(3, '🐘', 'Trí Nhớ Chuyên Gia', 'Nhớ lâu ' + nua + ' chuyên đề Toán nâng cao', h.tnNho, nua); a(4, '💎', 'Khắc Sâu Mọi Chuyên Đề', 'Nhớ lâu cả ' + cd + ' chuyên đề Toán nâng cao', h.tnNho, cd);
      if (app === 'lop6') { var kd = so(kid, key(/^ml\|kd\|/));   /* lớp 6 không có Tính nhanh riêng: thay bằng Khởi động đầu giờ */
        nhom('kd'); a(1, '⚡', 'Khởi Động Đầu Tiên', 'Làm Khởi động 3 ngày', kd, 3); a(1, '🔋', 'Nạp Đầy Năng Lượng', 'Làm Khởi động 10 ngày', kd, 10); a(2, '🏃', 'Vào Guồng', 'Làm Khởi động 25 ngày', kd, 25); a(2, '🚴', 'Giữ Nhịp Đều', 'Làm Khởi động 50 ngày', kd, 50); a(3, '🏎️', 'Tăng Tốc', 'Làm Khởi động 90 ngày', kd, 90); a(4, '🚀', 'Động Cơ Bất Tận', 'Làm Khởi động 150 ngày', kd, 150);
      } else { var l1 = app === 'lop1', tm = so(kid, key(l1 ? /^tn\|ct\|/ : /^tn\|(bn|bc)\|/)), td = day(function (e) { return e.src === 'tn' && /^tnd\d/.test(e.k || ''); }), T = l1 ? [1, 3, 5] : [1, 4, 8], mo = function (x) { return l1 ? 'Vượt ' + x + ' mức Cộng trừ nhanh' : 'Thuộc chắc ' + x + ' bảng nhân, bảng chia'; };   /* lớp 1 chưa học bảng nhân */
        nhom('kd'); a(1, '⚡', 'Tia Chớp Nhỏ', mo(T[0]), tm, T[0]); a(1, '⏱️', 'Đồng Hồ Tí Tách', '5 ngày Tính nhanh làm tốt', td, 5); a(2, '🧮', 'Bàn Tính Nhanh Tay', mo(T[1]), tm, T[1]); a(2, '🌩️', 'Tia Chớp Đều Đặn', '20 ngày Tính nhanh làm tốt', td, 20); a(3, '🏎️', 'Tay Đua Con Số', mo(T[2]), tm, T[2]); a(4, '🚀', 'Tốc Độ Ánh Sáng', '60 ngày Tính nhanh làm tốt', td, 60); }
      ['toan', 'tv'].forEach(function (s, i) { var ts = i ? tvName(kid) : 'Toán', id = i ? '[wv][^|]*' : 't[^|]*', th = so(kid, key(new RegExp('^ml\\|' + id + '\\|k$'))), m3 = so(kid, key(new RegExp('^ml\\|' + id + '\\|3$'))), de = so(kid, key(i ? /^ml\|de\|(tv|van)\|[^|]+$/ : /^ml\|de\|toan\|[^|]+$/)), x = !i ? 30 : app === 'lop6' ? 15 : 25;   /* chỉ 19 bài Văn 6 có Mức 3; Tiếng Việt, Văn 7 có 28–31 bài */ 
        nhom(i ? 'mv' : 'mt'); a(1, i ? '🌼' : '🔑', i ? 'Năm Bài Nằm Lòng' : 'Năm Bài Nắm Chắc', 'Thuộc 5 bài ' + ts, th, 5); a(2, i ? '🪶' : '🧗', i ? 'Ngòi Bút Thử Thách' : 'Người Leo Dốc', 'Qua Mức 3 Thử thách của 10 bài ' + ts, m3, 10); a(2, i ? '📃' : '📐', i ? 'Ba Đề Lưu Loát' : 'Ba Đề Gọn Gàng', 'Đạt 3 đề chặng ' + ts, de, 3);
        a(3, i ? '🌳' : '🏗️', i ? 'Cây Chữ Vững Rễ' : 'Nền Toán Vững Chãi', 'Thuộc 20 bài ' + ts, th, 20); a(3, i ? '🦚' : '🦾', i ? 'Bút Lực Phi Thường' : 'Sức Mạnh Mức Ba', 'Qua Mức 3 Thử thách của ' + x + ' bài ' + ts, m3, x); a(4, i ? '🏮' : '🏆', i ? 'Mười Đề Rạng Rỡ' : 'Mười Đề Vô Địch', 'Đạt 10 đề chặng ' + ts, de, 10);
        var nl = so(kid, key(new RegExp('^ml\\|' + id + '\\|n$'))), M = i ? [3, 10, 20] : [5, 15, 30];
        a(2, i ? '🍯' : '🐿️', i ? 'Hũ Mật Ghi Lòng' : 'Sóc Cất Con Số', 'Nhớ lâu ' + M[0] + ' bài ' + ts + ' (Khởi động vẫn làm đúng sau một tháng)', nl, M[0]); a(3, i ? '📜' : '🧠', i ? 'Trang Sách Trong Tim' : 'Bộ Não Vững Vàng', 'Nhớ lâu ' + M[1] + ' bài ' + ts, nl, M[1]); a(4, i ? '🪷' : '🗿', i ? 'Sen Thơm Chẳng Phai' : 'Khắc Vào Đá', 'Nhớ lâu ' + M[2] + ' bài ' + ts, nl, M[2]); });
    }
    vua();
    nhom('tai'); a(2, '🎙️', 'Tai Nghe Khó', 'Làm tốt 10 bài nghe Khó (đúng từ 90%)', c.lsK, 10); a(3, '🎼', 'Hai Mươi Lần Tinh Tường', '20 lần Luyện nghe đúng từ 95%', c.lsTop, 20); a(3, '📡', 'Bắt Trọn Sóng Khó', 'Làm tốt 40 bài nghe Khó (đúng từ 90%)', c.lsK, 40);
    a(4, '💽', 'Trăm Bài Nghe', 'Làm 100 bài Luyện nghe', c.ls, 100); a(4, '🎻', 'Tai Nhạc Trưởng', '60 lần Luyện nghe đúng từ 95%', c.lsTop, 60); a(4, '🛰️', 'Trạm Thu Tín Hiệu', 'Làm 200 bài Luyện nghe', c.ls, 200); a(5, '🦇', 'Thính Giác Phi Phàm', 'Làm 400 bài Luyện nghe', c.ls, 400);
    nhom('xa'); a(2, '🥋', 'Võ Sĩ Chăm Luyện', 'Hoàn thành 60 bài Luyện thêm', c.prac, 60); a(3, '🏋️‍♀️', 'Ý Chí Thép', 'Hoàn thành 200 bài Luyện thêm', c.prac, 200); a(3, '🎪', 'Hai Trăm Lần Vững Tay', '200 bài Luyện thêm đúng từ 90%', c.p45, 200);
    a(4, '🏟️', 'Đấu Sĩ Bền Bỉ', 'Hoàn thành 400 bài Luyện thêm', c.prac, 400); a(4, '💠', 'Hai Mươi Bài Hoàn Hảo', '20 bài Luyện thêm đúng trọn cả bài', c.p50, 20); a(4, '🧲', 'Trí Nhớ Siêu Nam Châm', '30 lần Ôn tập đúng hết ngay lần đầu', c.revPerfect, 30); a(5, '🌠', 'Năm Mươi Bài Hoàn Hảo', '50 bài Luyện thêm đúng trọn cả bài', c.p50, 50);
    nhom('deu'); a(3, '🌓', 'Hai Mươi Tuần Đều Đặn', 'Đạt mục tiêu 20 tuần', c.weeks, 20); a(3, '🔷', 'Bốn Tuần Hoàn Hảo', '4 tuần học đủ bài cả 7 ngày', c.perfWeek, 4); a(4, '🌕', 'Trọn Năm Kỷ Luật', 'Đạt mục tiêu 36 tuần', c.weeks, 36);
    a(4, '💎', 'Mười Hai Tuần Hoàn Hảo', '12 tuần học đủ bài cả 7 ngày', c.perfWeek, 12); a(5, '🏆', 'Hai Trăm Ngày Học', 'Tổng cộng 200 ngày học đủ bài', c.days, 200); a(5, '🌞', 'Ngọn Lửa Vĩnh Cửu', 'Học đủ bài 200 ngày liền', c.streak, 200);
    nhom('nho'); a(2, '🌰', 'Nhớ Lâu Trăm Từ', '100 từ còn nhớ lâu (qua 5 lần ôn cách xa dần)', c.nho, 100); a(3, '🏞️', 'Bảy Trăm Rưỡi Từ', 'Thuộc chắc 750 từ', c.mast, 750); a(3, '🐘', 'Trí Nhớ Voi', '300 từ còn nhớ lâu (qua 5 lần ôn cách xa dần)', c.nho, 300);
    a(4, '🗼', 'Tháp Từ Vựng', 'Thuộc chắc 1.500 từ', c.mast, 1500); a(4, '🗄️', 'Kho Nhớ Vững Bền', '600 từ còn nhớ lâu (qua 5 lần ôn cách xa dần)', c.nho, 600); a(5, '🌍', 'Ba Nghìn Từ Lừng Lẫy', 'Thuộc chắc 3.000 từ', c.mast, 3000);
    nhom('su'); a(2, '🔁', 'Người Giữ Ký Ức', 'Ôn đạt 10 bài Lịch sử sau một tháng', h.suOn, 10); a(3, '🏺', 'Bảo Tàng Trong Tim', 'Ôn đạt 25 bài Lịch sử sau một tháng', h.suOn, 25); a(4, '🐉', 'Dòng Sử Chảy Mãi', 'Ôn đạt cả 37 bài Lịch sử sau một tháng', h.suOn, 37);
    return B;
  }
  window.MONHOC = { CAT: CAT, them: them, ext: function () { return EXT; }, dacBiet: dacBiet, defs: defs, stats: stats, ready: ready, XU: { 1: 3, 2: 6, 3: 12, 4: 25, 5: 50 } };
})();
