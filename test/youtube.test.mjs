// Kiểm tra mục Hát với YouTube: đọc link và nhận xét giọng. Chạy: npm run test:youtube
import assert from 'node:assert/strict';
import { parseLink } from '../src/features/youtube/link.ts';
import { HOP, summarize } from '../src/features/youtube/summary.ts';

const ID = 'dQw4w9WgXcQ';
for (const [s, at] of [
  [`https://www.youtube.com/watch?v=${ID}`, 0], [`https://youtu.be/${ID}?si=abc&t=75`, 75], [`m.youtube.com/watch?app=desktop&v=${ID}&t=1m30s`, 90],
  [`https://www.youtube.com/shorts/${ID}`, 0], [`https://music.youtube.com/watch?v=${ID}&list=x`, 0], [`Xa karaoke https://youtu.be/${ID}`, 0], [`https://www.youtube.com/live/${ID}?start=5`, 5],
]) assert.deepEqual(parseLink(s), { id: ID, at }, s);
for (const s of ['', 'Xa Đông Hùng', 'https://vimeo.com/123', `https://youtube.com.xau.vn/watch?v=${ID}`, `https://xauyoutube.com/watch?v=${ID}`, 'https://www.youtube.com/@kenh', 'https://youtu.be/ngan']) assert.equal(parseLink(s), null, s);

// Hát gam Đô trưởng, mỗi nốt 0,6 giây, lệch cao 20 cent; bad: nốt trôi mạnh
const song = drift => { const t = []; for (let k = 0; k < 50; k++) t.push(NaN); for (const n of [60, 64, 67, 65, 62, 60, 71, 72, 67, 64, 60, 60]) { for (let i = 0; i < 0.6 / HOP; i++) t.push(n + 0.2 + drift * Math.sin(i / 3)); for (let i = 0; i < 5; i++) t.push(NaN); } return Float32Array.from(t); };
const good = summarize(song(0));
assert.equal(good.steady, 100); assert.equal(good.off, 20); assert.equal(good.low, 60); assert.equal(good.high, 72);
assert.equal(good.key.short, 'C'); assert.ok(Math.abs(good.first - 1) < 0.05);
assert.ok(summarize(song(0.55)).steady < 50);
assert.equal(summarize(new Float32Array(500).fill(NaN)), null);
console.log('Đạt: đọc link, nhận xét giọng');
