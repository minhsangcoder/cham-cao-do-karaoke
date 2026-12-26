// Kiểm tra phần gom điểm AI thành đoạn nhạc cụ của mục Phân tích bài hát. Chạy: npm run test:nhac-cu
import assert from 'node:assert/strict';
const { findInstruments, fromStems, levels, HOP } = await import('../src/features/phan-tich/nhac-cu/segments.ts');
const ok = t => console.log('✓ ' + t);
const PIANO = 12, GUITAR = 8, DRUMS = 6;
const win = o => { const p = new Array(20).fill(0.02); for (const [i, v] of Object.entries(o)) p[i] = v; return p; };

// Bài 40 giây: 7 cửa sổ 10 giây, bước 5 giây. Piano 4 cửa sổ đầu, guitar lưng chừng, trống ở cuối.
const probs = [0, 1, 2, 3, 4, 5, 6].map(i => win({ [PIANO]: i < 4 ? 0.9 : 0.05, [GUITAR]: 0.3, [DRUMS]: i > 3 ? 0.95 : 0.02 })), loud = new Array(8).fill(0.1);
let r = findInstruments(probs, loud, 40); const by = id => r.find(x => x.id === id);
assert.deepEqual(r.map(x => x.id).sort(), ['piano', 'trong']); assert.deepEqual(by('piano').segs, [{ t0: 0, t1: 25 }]); assert.equal(by('trong').segs.at(-1).t1, 40); assert(by('piano').sure);
ok('báo đúng nhạc cụ, đúng đoạn, bỏ nhạc cụ điểm thấp');

r = findInstruments(probs, [0, 0, ...loud.slice(2)], 38); assert.deepEqual(by('piano').segs, [{ t0: 10, t1: 25 }]); assert.equal(by('trong').segs.at(-1).t1, 38);
ok('bỏ qua chỗ im lặng, không vượt quá cuối bài');

r = findInstruments([win({ [PIANO]: 0.55 })], [0.1, 0.1], 8); assert.deepEqual(by('piano').segs, [{ t0: 0, t1: 8 }]); assert(!by('piano').sure); assert.deepEqual(findInstruments([win({})], [0, 0], 10), []);
ok('bài ngắn một cửa sổ, điểm sát ngưỡng thì ghi chưa chắc');

const sr = 100, tone = (a, b, v) => Float32Array.from({ length: 20 * sr }, (_, i) => (i >= a * sr && i < b * sr ? v * Math.sin(i) : 0));
r = fromStems(findInstruments(probs, loud, 40), { vocals: tone(0, 20, 0.002), drums: tone(0, 10, 0.3), bass: tone(10, 20, 0.3), other: tone(0, 20, 0.3) }, sr, 20);
assert.deepEqual(by('trong').segs, [{ t0: 0, t1: 10 }]); assert.deepEqual(by('bass').segs, [{ t0: 10, t1: 20 }]); assert(!by('giong')); assert(by('piano')); assert.equal(levels(new Float32Array(HOP * 3), HOP).length, 3);
ok('có tách lớp thì trống, bass, giọng xem theo lớp, tiếng lọt nhỏ thì bỏ');
