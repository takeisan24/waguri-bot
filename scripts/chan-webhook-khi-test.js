// scripts/chan-webhook-khi-test.js — nạp trước mọi file test (`node --require … --test`).
//
// Nhiều test gọi `require('dotenv').config()`. Máy có `.env` thật thì `logError(...)` và cảnh báo
// ANTI-NUKE trong lúc test sẽ POST lên kênh log Discord thật — 01/12/2026 một lần chạy test sinh
// 72 tin giả. Đặt biến thành chuỗi rỗng (không xoá): dotenv không ghi đè biến đã tồn tại, nên
// URL thật không bao giờ được nạp lại. Test cần kiểm payload tự đặt URL giả và thay `fetch`.
process.env.LOG_WEBHOOK_URL = '';
