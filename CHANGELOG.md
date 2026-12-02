# Changelog

Mọi thay đổi đáng chú ý của Waguri được ghi ở đây. Định dạng theo [Keep a Changelog](https://keepachangelog.com/vi/1.1.0/), phiên bản theo [SemVer](https://semver.org/lang/vi/).

Các bản trước v2.7.0 xem ở trang [Releases](https://github.com/takeisan24/waguri-bot/releases) và `web/src/data/changelogs.json`.

## [2.7.0] - 2026-12-03

Khoảng 90 commit từ v2.6.0 (24/09/2026). Các commit không có số PR là commit đẩy thẳng lên `master`.

### Thêm
- Cổng thu nhập ngày cho `/work` và `/fish /mine /chop`: thu nhập chủ động trong ngày được trả giảm dần theo dải, kèm trần ngày chung cho các nguồn kiếm lặp lại. Đợt 1 chạy chế độ ghi log, Đợt 2 bật áp dụng thật (#7, #13).
- Nhật ký vòng đời bot gửi về kênh log Discord (khởi động, tắt gọn, crash) (#11).
- Mùa lễ Halloween theo lịch dương: 2 vật phẩm mới, trick-or-treat qua `/crate`, huy hiệu Bí Ngô.
- Thông báo sự kiện Giáng Sinh (24–25/12) có banner riêng thay cho ảnh Waguri ngẫu nhiên (#19).
- Người chơi tự chọn ngôn ngữ, không còn khoá theo ngôn ngữ dùng lần đầu; bổ sung 79 nhãn lựa chọn tiếng Anh, đổi 23 subcommand và 9 option sang tên tiếng Anh (tên lệnh giữ nguyên theo ngôn ngữ).
- Context menu thành lối vào mỏng, thêm "View Inventory".
- Đo lường lệnh được lưu vào DB để theo dõi các cổng nghiệm thu; gửi thống kê bot về web.
- Tách người thật khỏi bot trong thống kê khởi động và `/serverinfo`.
- Banner thông báo dùng ảnh chính thức tỉ lệ 16:9.
- README có link mời bot, server hỗ trợ và tóm tắt tiếng Anh.

### Sửa
- Hàng loạt chỗ "ghi rồi không kiểm kết quả": báo thành công trong khi dữ liệu chưa vào (heo, tiêu, thu hoạch, trao vật phẩm, kỹ năng thú cưng, bản tin, số confession, ticket, kết hôn/ly hôn).
- Thuế tài sản chỉ thu một lần mỗi 24 giờ; đã có công cụ bồi hoàn cho trường hợp thu lặp, sau đó gỡ công cụ.
- Quỹ tín dụng Kikyo (`/loan`): cho vay và trả nợ chạy đúng; chỉ tính khoản vay còn hiệu lực trong số liệu.
- Nút Sổ Sứ Mệnh (Battle Pass) nhận được quà; nút Tiệm Bánh đã hết hạn không còn sáng.
- Tăng độ tin cậy phản hồi tương tác: tính đồng hồ ack từ hạn thật, ack trước khi ghi, tra ngôn ngữ lười, nút `work:again` không tra ngôn ngữ trước ack (#14), dừng khi interaction đã hết hạn, bắt sớm lỗi 429 bất ngờ.
- `/help` nói đúng lệnh, đúng nhóm; nhận cả tên subcommand cũ trong lúc client Discord cập nhật; nhãn tiếng Việt không còn lẫn vào người dùng tiếng Anh.
- `/work` đọc đúng kịch bản nghề; `/bakery` thu không còn lỗi `TypeError`; quiz trivia nói rõ câu trả lời của người bắt đầu không tính điểm.
- Bỏ qua xoay presence khi client đã bị huỷ (#12); dừng vòng hẹn giờ và bắt reject khi crash.
- Tách lỗi mạng khỏi nhãn `[DATABASE ERROR]` trong log.
- Web: ẩn lệnh dành cho chủ bot, sửa avatar dự phòng ở dashboard, làm mới trang landing.

### Bảo mật
- Vá luồng thu nhập `/work`, `/fish /mine /chop` và 3 RPC bán/thu: ghi ví và tính trần ngày trong cùng một transaction (#7).
- Thu hồi quyền đọc ẩn danh (anon) ở `study_shop_catalog` và `bakery_completed_orders`.
- Nâng Next.js 16.2.9 lên 16.4.5 (vá lỗ hổng thực thi mã từ xa), `undici` 6.29.1, `discord.js` 14.27.0.
- `npm audit fix` cho bot và web; bot còn 0 cảnh báo, gói chạy thật của web còn 0 (#10).
- Vá 3 lỗ tiền nằm ngoài phạm vi #7: `/crate` và `/farm box` nhận tiền qua RPC `nhan_tien_lop_b` có kẹp trần ngày và báo đúng số thực nhận; đơn bánh VIP tính vào trần ngày; gỡ RPC `bakery_collect` cũ không còn dùng (migration 0166, 0167) (#8).

### Nội bộ
- CI chạy trên máy bằng `npm run ci:local`, tắt GitHub Actions (#9).
- Gỡ `nodemon` (dùng `node --watch`) (#10) và gỡ SDK `@google/generative-ai` thừa, giữ `@google/genai` (#16).
- Cổng kiểm DB: bù sổ migration 0149-0151, giới hạn kiểm trôi DB theo đối tượng migration khai báo, sinh lại ảnh chụp schema (#15).
- Cập nhật ảnh chụp schema sau khi áp 0166/0167 (#18); smoke test `/eco-admin report` không còn gọi DB thật khi máy có `.env` (#20).
- Cập nhật `AGENTS.md`; đổi link bio ở footer web.
