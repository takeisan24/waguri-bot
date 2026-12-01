// ============================================================
// test/giang_sinh_anh.test.js — Cổng ảnh sự kiện Giáng Sinh (24–25/12).
//
// Cổng chung (#7, #8 trong halloween_mua_le.test.js) đã đối chiếu mọi URL với file thật
// và mọi `ev.image` với khoá có thật. File này thêm phần riêng cho Giáng Sinh:
//   - CẢ HAI ngày 24/12 và 25/12 đều ra sự kiện `giang_sinh` mang đúng khoá ảnh.
//   - CHẠY THẬT `runDecision` với client giả: embed gửi đi mang đúng banner Giáng Sinh.
//   - Ảnh không quá nặng (Discord tải ảnh embed từ raw GitHub mỗi lần hiển thị).
// ============================================================
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const config = require('../src/config');
const { EVENTS, eventForDate } = require('../src/data/events');

const d = (ngay, thang, nam = 2026) => new Date(nam, thang - 1, ngay, 12, 0, 0);
const KHOA = ['CHRISTMAS_BANNER', 'CHRISTMAS_REINDEER', 'CHRISTMAS_SLEEPY', 'CHRISTMAS_SWEATER', 'CHRISTMAS_HOOD'];

test('GS#1 24/12 và 25/12 đều ra giang_sinh với image = CHRISTMAS_BANNER; 23/12 và 26/12 thì không', () => {
    for (const ngay of [24, 25]) {
        const ev = eventForDate(d(ngay, 12));
        assert.ok(ev && ev.id === 'giang_sinh', `${ngay}/12 phải ra sự kiện giang_sinh`);
        assert.strictEqual(ev.image, 'CHRISTMAS_BANNER', `${ngay}/12: sự kiện không mang khoá ảnh Giáng Sinh`);
    }
    for (const ngay of [23, 26]) {
        const ev = eventForDate(d(ngay, 12));
        assert.ok(!ev || ev.id !== 'giang_sinh', `${ngay}/12 không được ra giang_sinh`);
    }
});

test('GS#2 mọi khoá CHRISTMAS_* trỏ tới file JPG có thật, không quá 200 KB', () => {
    const hong = [];
    for (const khoa of KHOA) {
        const url = config.SEASONAL_IMAGES?.[khoa];
        if (!url) { hong.push(`${khoa}: thiếu trong SEASONAL_IMAGES`); continue; }
        const m = String(url).match(/\/master\/(.+)$/);
        const p = m && path.join(ROOT, m[1]);
        if (!p || !fs.existsSync(p)) { hong.push(`${khoa}: không có file ${m ? m[1] : url}`); continue; }
        const buf = fs.readFileSync(p);
        if (buf[0] !== 0xFF || buf[1] !== 0xD8) hong.push(`${khoa}: không phải JPEG`);
        if (buf.length > 200 * 1024) hong.push(`${khoa}: nặng ${Math.round(buf.length / 1024)} KB (> 200 KB)`);
    }
    assert.deepStrictEqual(hong, [], hong.join('\n  · '));
});

test('GS#3 CHẠY THẬT: runDecision ngày Giáng Sinh gửi embed mang đúng banner', async () => {
    const evPath = require.resolve('../src/lib/event');
    const dataPath = require.resolve('../src/data/events');
    const calPath = require.resolve('../src/lib/eventCalendar');
    const luu = { ev: require.cache[evPath], data: require.cache[dataPath], cal: require.cache[calPath] };
    const envCu = process.env.ANNOUNCEMENT_CHANNEL_ID;

    const giangSinh = eventForDate(d(24, 12));
    assert.ok(giangSinh && giangSinh.id === 'giang_sinh');

    let daGui = null;
    try {
        delete require.cache[calPath];
        require.cache[evPath] = { id: evPath, loaded: true, exports: {
            loadEvent: async () => {},
            getEventInfo: () => ({ active: false }),
            setEvent: async () => {},
            clearEvent: async () => {},
        } };
        require.cache[dataPath] = { id: dataPath, loaded: true, exports: {
            EVENTS, eventForDate: () => giangSinh,
        } };
        process.env.ANNOUNCEMENT_CHANNEL_ID = '123456789';

        const { runDecision } = require(calPath);
        await runDecision({
            shard: null,
            channels: { fetch: async () => ({ isTextBased: () => true, send: async p => { daGui = p; } }) },
            user: { username: 'Waguri', displayAvatarURL: () => 'https://cdn.discordapp.com/embed/avatars/0.png' },
        });
    } finally {
        if (envCu === undefined) delete process.env.ANNOUNCEMENT_CHANNEL_ID;
        else process.env.ANNOUNCEMENT_CHANNEL_ID = envCu;
        for (const [p, m] of [[evPath, luu.ev], [dataPath, luu.data], [calPath, luu.cal]]) {
            if (m) require.cache[p] = m; else delete require.cache[p];
        }
    }

    assert.ok(daGui, 'runDecision KHÔNG gửi gì tới kênh thông báo');
    const anh = daGui.embeds?.[0]?.data?.image?.url;
    assert.strictEqual(anh, config.SEASONAL_IMAGES.CHRISTMAS_BANNER,
        `Embed Giáng Sinh mang ảnh "${anh}" chứ không phải banner Giáng Sinh`);
});
