// test/khong_gui_kenh_log_that.test.js
//
// Khoá lỗi 01/12/2026: chạy test trên máy có `.env` đã gửi 72 tin giả vào kênh log Discord thật.
// `npm test` nạp `scripts/chan-webhook-khi-test.js` trước để `LOG_WEBHOOK_URL` luôn rỗng. Test này
// nạp `.env` giống các test khác rồi kiểm biến vẫn rỗng — bỏ `--require` khỏi script là đỏ
// (trên máy có `.env`).
const { test } = require('node:test');
const assert = require('node:assert');

test('chạy test: LOG_WEBHOOK_URL vẫn rỗng sau khi nạp .env', () => {
    require('dotenv').config({ quiet: true });
    assert.ok(!process.env.LOG_WEBHOOK_URL,
        'LOG_WEBHOOK_URL có giá trị trong lúc test — tin sẽ tới kênh log thật. ' +
        'Chạy qua `npm test` (có --require ./scripts/chan-webhook-khi-test.js).');
});
