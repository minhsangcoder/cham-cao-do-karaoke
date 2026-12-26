// Kiểm tra phần nghe nhịp, tông, hợp âm (lib/nghe), chạy hai mô hình AI thật trên một đoạn nhạc tự tạo đã biết đáp án. Chạy: npm run test:nghe
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as ort from 'onnxruntime-web/wasm';
const at = p => import('../src/lib/nghe/' + p), ok = t => console.log('✓ ' + t);
const F = await at('features.ts'), W = await at('windows.ts'), { decodeBeats } = await at('beats.ts'), { decodeChords } = await at('chords.ts');

// Cắt cửa sổ rồi ghép lại phải ra đúng dãy ban đầu, bài ngắn hay dài đều vậy
for (const n of [200, 1488, 1500, 1501, 4000]) {
  const mel = new Float32Array(n * F.MELS); for (let i = 0; i < n; i++) mel[i * F.MELS] = i + 1;
  const ws = W.windows(n), back = W.join(ws.map(w => W.cut(mel, w).filter((_, i) => i % F.MELS === 0)), ws, n);
  assert(ws.every(w => w.len <= 1500)); back.forEach((v, i) => assert.equal(v, i + 1, `${n} khung, khung ${i}`));
}
ok('cắt và ghép cửa sổ không mất khung nào');

/** Điểm giả như AI trả về: cao ở phách, cao ở phách đầu ô. */
const fake = (times, n) => { const x = new Float32Array(n).fill(-5); for (const t of times) { const i = Math.round(t * F.FPS); if (i < n) x[i] = 4; } return x; };
const near = (a, b, tol = 0.03) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) < tol);
{ // bài trôi nhịp dần từ 90 lên 100 BPM, bắt đầu ở phách thứ 3 của ô
  const beats = []; for (let t = 1, i = 0; i < 80; i++) { beats.push(t); t += 60 / (90 + i / 8); }
  const n = Math.ceil(beats.at(-1) * F.FPS) + 60, downs = beats.filter((_, i) => i % 4 === 2), r = decodeBeats(fake(beats, n), fake(downs, n));
  assert(near(r.beats, beats)); assert(near(r.downbeats, downs)); assert.equal(r.meter, 4); assert(Math.abs(r.bpm - 95) <= 2, r.bpm);
  const waltz = Array.from({ length: 60 }, (_, i) => 0.5 + i * 0.5), w = decodeBeats(fake(waltz, 1600), fake(waltz.filter((_, i) => i % 3 === 0), 1600)); assert.equal(w.meter, 3); assert.equal(w.bpm, 120);
  assert.equal(decodeBeats(new Float32Array(1500).fill(-6), new Float32Array(1500).fill(-6)), null);
}
ok('dãy phách bám được bài trôi nhịp, nhịp 3, và biết khi không có nhịp');

// Đoạn nhạc 24 giây, 100 BPM: vòng G Em C D7, mỗi ô một hợp âm, có bass, trống và một tiếng lấy đà
const SR = F.SR, beat = 0.6, lead = 0.4, dur = 24, x = new Float32Array(SR * dur), LOOP = [[7, [7, 11, 2], 'G'], [4, [4, 7, 11], 'Em'], [0, [0, 4, 7], 'C'], [2, [2, 6, 9, 0], 'D7']];
const add = (t, len, f) => { const a = Math.round(t * SR), n = Math.min(x.length - a, Math.round(len * SR)); for (let i = 0; i < n; i++) x[a + i] += f(i / SR); };
const tone = (m, g, fall) => { const w = 2 * Math.PI * 440 * 2 ** ((m - 69) / 12); return t => g * Math.exp(-t * fall) * Math.min(1, t * 200) * (Math.sin(w * t) + 0.5 * Math.sin(2 * w * t) + 0.25 * Math.sin(3 * w * t)); };
let seed = 7; const noise = () => (seed = seed * 16807 % 2147483647) / 1073741823.5 - 1;
for (let b = 0; lead + b * beat < dur - 0.7; b++) {
  const t = lead + b * beat, [root, notes] = LOOP[Math.floor(b / 4) % 4];
  if (b % 2 === 0) { add(t, 1.1, tone(36 + root, 0.25, 2)); add(t, 0.2, s => 0.5 * Math.exp(-s * 25) * Math.sin(2 * Math.PI * (50 * s + 3 * (1 - Math.exp(-s * 40))))); } else add(t, 0.15, s => 0.3 * Math.exp(-s * 30) * noise());
  for (const n of notes) add(t, 0.6, tone(60 + n, 0.08, 3)); for (const h of [0, 0.3]) add(t + h, 0.05, s => 0.08 * Math.exp(-s * 80) * noise());
}
ort.env.wasm.numThreads = 1; ort.env.logLevel = 'error';
const open = f => ort.InferenceSession.create(new Uint8Array(readFileSync(new URL(`../public/nhan-dien/${f}.onnx`, import.meta.url))), { executionProviders: ['wasm'] });
const mel = F.logMel(x), n = mel.length / F.MELS, ws = W.windows(n), bs = [], ds = [], net = await open('nhip');
for (const w of ws) { const r = await net.run({ spect: new ort.Tensor('float32', W.cut(mel, w), [1, w.len, F.MELS]) }); bs.push(r.beat.data.slice()); ds.push(r.downbeat.data.slice()); }
const tempo = decodeBeats(W.join(bs, ws, n), W.join(ds, ws, n)); assert(tempo); assert.equal(tempo.bpm, 100);
assert(tempo.beats.every(b => { const u = (b - lead) / beat; return Math.abs(u - Math.round(u)) < 0.08; }), 'phách lệch');
ok(`AI dò phách: ${tempo.beats.length} phách đúng chỗ, ${tempo.bpm} BPM`);

const mean = -2.2279879, std = 1.7191329, cqt = F.logCqt(x), net2 = await open('hop-am'), logits = [];
for (const y of cqt) logits.push((await net2.run({ feature: new ort.Tensor('float32', y.map(v => (v - mean) / std), [1, F.FRAMES, F.BINS]) })).logits.data.slice());
const { chords, keys } = decodeChords(logits, F.bassOf(cqt), tempo, dur); let hit = 0, all = 0;
for (let t = lead + 0.1; t < dur - 1; t += 0.1) { all++; const c = chords.find(c => c.t0 <= t && t < c.t1), want = LOOP[Math.floor((t - lead) / beat / 4) % 4]; if (c && c.root === want[0] && c.minor === (want[2] === 'Em')) hit++; }
assert(hit / all > 0.9, `hợp âm đúng ${hit}/${all}: ${chords.map(c => c.name)}`); assert(['G', 'Em'].includes(keys[0].short), keys[0].short); // vòng này đọc là Sol trưởng hay Mi thứ đều được
for (const c of chords) { assert.equal(c.notes[0], c.root); assert(c.name.endsWith(c.q)); }
ok(`AI dò hợp âm: đúng ${Math.round(100 * hit / all)}% thời gian, tông ${keys[0].name}`);
