// Kiểm tra mục Đệm guitar bằng tiếng đàn tự tạo (dây gảy Karplus-Strong) có sẵn đáp án: bắt nhát quạt, đo độ trễ, chấm hợp âm, capo, bản đệm.
// Chạy: npm run test:guitar
import assert from 'node:assert/strict';

const at = p => import('../src/features/dem-guitar/' + p), ok = t => console.log('✓ ' + t);
const { OnsetEar, clickDelay } = await at('onset.ts'), { ChordEar, judgeChord } = await at('chroma.ts'), { matchStrums, bestShift } = await at('match.ts'), S = await at('shapes.ts'), C = await at('chart.ts'), J = await at('job.ts'), R = await at('result.ts');
const { STRUMS, LOOPS, strumOf } = await import('../src/content/dem-guitar/dieu.ts'), { QUALITY } = await import('../src/features/phoi-nhac/chords.ts');

const SR = 48000; let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647, gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
const strings = new Map();
/** Một dây gảy: vòng trễ có lọc, tắt dần như dây thật. */
function pluck(m) {
  const old = strings.get(m); if (old) return old; const p = SR / (440 * 2 ** ((m - 69) / 12)) - 0.5, n = Math.floor(p), fr = p - n, x = new Float32Array(SR * 2), d = Float32Array.from({ length: n + 2 }, () => rnd() * 2 - 1); let a = 0, last = 0;
  for (let i = 0; i < x.length; i++) { const L = n + 2, i0 = (a + 2) % L, v = d[i0] * (1 - fr) + d[(i0 + L - 1) % L] * fr, y = 0.996 * 0.5 * (v + last); last = v; d[a] = y; a = (a + 1) % L; x[i] = v; }
  strings.set(m, x); return x;
}
/** Người chơi theo lịch: lag là độ trễ của máy, jit là run tay, edit(i) trả về lệch thêm (giây) hoặc null nếu bỏ nhát, swap đổi hợp âm. */
function perform(job, { lag = 0, jit = 0.01, edit = () => 0, swap = n => n, noise = 0.0005, gain = 0.2 } = {}) {
  const lead = 1, x = new Float32Array(Math.ceil((lead + job.end + lag + 1.5) * SR)), hit = job.strokes.map((s, i) => { const e = edit(i); return e == null ? null : lead + s.t + lag + e + jit * gauss(); });
  job.strokes.forEach((s, i) => {
    if (hit[i] == null) return; const stop = hit.slice(i + 1).find(t => t != null) ?? hit[i] + 1.4, part = job.parts.find(p => s.t >= p.t0 - 0.01 && s.t < p.t1 - 0.01); let ns = S.notesOf(S.shapeOf(swap(part.name))); if (s.up) ns = ns.slice(-4).reverse();
    ns.forEach((m, k) => { const src = pluck(m), o = Math.round((hit[i] + k * 0.005) * SR), n = Math.min(src.length, Math.round((stop - hit[i]) * SR)), v = gain * (s.up ? 0.6 : 1); for (let j = 0; j < n && o + j < x.length; j++) x[o + j] += v * src[j] * Math.min(1, (n - j) / 500); });
  });
  for (let i = 0; i < x.length; i++) x[i] += noise * gauss(); return { x, lead };
}
const hearAll = x => { const e = new OnsetEar(SR), c = new ChordEar(SR); for (let i = 0; i < x.length; i += 2048) { e.push(x.subarray(i, i + 2048), i); c.push(x.subarray(i, i + 2048), i); } return { e, c }; };
const grade = (job, p, shift) => { const { e, c } = hearAll(p.x), t0 = p.lead + shift; return R.summarize(job, matchStrums(job.strokes.map(s => s.t), e.found.map(o => ({ t: o.t - t0, s: o.s })), 0.06), job.parts.map(q => judgeChord(c.mean(t0 + q.t0 + 0.1, t0 + q.t1 - 0.03), q.notes)), { tuning: c.tuning(), delay: 0, synced: true, bleed: false }); };

// Dữ liệu các điệu và vòng hợp âm
for (const s of STRUMS) { assert.equal(s.pat.length % (s.meter * s.div), 0, s.id); assert(/^[DU-]+$/.test(s.pat) && s.pat[0] === 'D', s.id); }
for (const l of LOOPS) for (const n of l.split(' ')) assert(S.shapeOf(n), n);
ok(`${STRUMS.length} điệu, ${LOOPS.length} vòng hợp âm`);

// Thế bấm: mọi hợp âm phải ra đúng nốt, bấm được bằng tay
const simple = { 6: '', add9: '', 9: '7', maj9: 'maj7', m9: 'm7' };
for (const r of ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']) for (const q of Object.keys(QUALITY)) {
  const s = S.shapeOf(r + q); assert(s, r + q); const root = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'].indexOf(r), want = new Set(QUALITY[simple[q] ?? q].notes.map(n => (n + root) % 12)), got = new Set(S.notesOf(s).map(m => m % 12));
  assert([...got].every(n => want.has(n)) && [...want].every(n => got.has(n) || (want.size > 3 && n === (root + 7) % 12)), `${r + q}: ${s.frets}`); /* hợp âm bốn nốt được bỏ quãng năm */ const f = s.frets.filter(v => v); assert(Math.max(...f) - Math.min(...f) <= 3, `${r + q} giãn quá`); assert(s.frets.length === 6 && (!s.fingers || s.fingers.length === 6));
}
const top = S.capoPicks(['Bb', 'F', 'Gm', 'Eb'].map(name => ({ name, dur: 1 })))[0]; assert.deepEqual([top.capo, top.names.join(' '), top.barre], [3, 'G D Em C', 0]); assert(S.capoPicks([{ name: 'F#m', dur: 1 }]).some(p => p.capo === 0));
ok('thế bấm 12 gốc × 16 loại, gợi ý capo');

// Bắt nhát quạt ở mọi điệu
let miss = 0, extra = 0, all = 0, off = 0;
for (const st of STRUMS) { const job = J.drillJob(st, ['G', 'D', 'Em', 'C'], st.bpm, 4), r = grade(job, perform(job), 0); all += r.hits.length; miss += r.count.miss; off += r.hits.reduce((s, h) => s + Math.abs(h.d ?? 0), 0); assert(r.percent >= 85, `${st.id} ${r.percent}%`); extra += r.extra.length; assert.equal(r.chordPercent, 100, st.id); }
console.log(`  sót ${miss}/${all} nhát, thừa ${extra}, lệch trung bình ${(off / (all - miss) * 1000).toFixed(0)} ms`); assert(miss <= all * 0.05 && extra <= all * 0.03); ok('bắt nhát quạt ở mọi điệu');

// Lỗi cố ý: một ô luôn sớm, một nhát bị bỏ, một hợp âm bấm nhầm
const pop = J.drillJob(strumOf('pop'), ['G', 'D', 'Em', 'C'], 84, 8), bad = grade(pop, perform(pop, { edit: i => (i % 6 === 2 ? -0.09 : i === 24 ? null : 0), swap: n => (n === 'C' ? 'Am' : n) }), 0);
assert(bad.slots.find(s => s.slot === 3).ok <= 1 && bad.count.early >= 7, 'nhát sớm'); assert.equal(bad.hits[24].mark, 'miss'); assert.deepEqual(bad.chords.find(c => c.name === 'C'), { name: 'C', ok: 0, n: 2, heard: 'Am' }); assert(R.reviewOf(bad, 2, 4).fix.some(t => t.includes('giữa phách 2')));
ok('chỉ ra nhát sớm, nhát thiếu, hợp âm bấm nhầm');

// Độ trễ: đo từ tiếng gõ lọt vào micro, hoặc tự dời khi đeo tai nghe
const x = new Float32Array(SR * 4), clicks = [0.5, 1.2, 1.9, 2.6]; for (let i = 0; i < x.length; i++) x[i] = 0.0005 * gauss();
for (const t of clicks) { let a = 0, b = 0; for (let i = 0; i < SR * 0.04; i++) { const n = gauss(), h = n - 2 * a + b; b = a; a = n; x[Math.round((t + 0.15) * SR) + i] += 0.01 * h * Math.exp(-i / 500); } }
const d = clickDelay(hearAll(x).e, clicks); assert(d != null && Math.abs(d - 0.15) < 0.02, `trễ ${d}`); assert.equal(clickDelay(hearAll(x.map(() => 0.0005 * gauss())).e, clicks), null);
for (const lag of [0, 0.08, 0.2]) { const { x: y, lead } = perform(pop, { lag }), s = bestShift(pop.strokes.map(q => q.t), hearAll(y).e.found.map(o => o.t - lead)); assert(Math.abs(s - lag) < 0.03, `dời ${s} khi trễ ${lag}`); }
ok('đo độ trễ từ tiếng gõ và khi đeo tai nghe');

// Bản đệm: chia ô, sửa hợp âm, dời phách, đổi nhịp, phách không đều
const beats = [0.3]; while (beats.length < 65) beats.push(beats.at(-1) + 0.6 + 0.01 * gauss()); const loop = ['G', 'Dsus4', 'Em7', 'C'], chords = Array.from({ length: 16 }, (_, b) => ({ t0: beats[b * 4 + 1], t1: beats[Math.min(64, b * 4 + 5)], name: loop[b % 4] }));
let c = C.chartOf({ dur: beats[64] + 0.5, key: '', bpm: 100, beats, chords, triplet: false }); assert.equal(c.starts[0], 1); let bars = C.barsOf(c); assert.equal(bars[0].beats.length, 1); assert.deepEqual(bars.slice(1, 5).map(b => b.ch[0][1]), loop); assert.equal(C.suggest(c), 'pop');
c = C.setBar(c, bars[2], 'am f'); assert.deepEqual(C.barsOf(c)[2].ch, [[0, 'Am'], [2, 'F']]); assert.equal(C.setBar(c, bars[2], 'xyz'), null); assert.equal(C.slide(c).starts[0], 2); assert.equal(C.setMeter(c, 3).starts[1] - C.setMeter(c, 3).starts[0], 3);
const fast = C.setPace(c, true); assert(Math.abs(fast.bpm / c.bpm - 2) < 0.05); assert(Math.abs(C.setPace(fast, false).bpm - c.bpm) <= 3);
const down = C.chartOf({ dur: 40, key: '', bpm: 100, beats, chords, triplet: false, meter: 3, downbeats: [beats[2], beats[5], beats[8]] }); assert.deepEqual([down.meter, down.starts[0]], [3, 2]); assert.equal(C.suggest(down), 'valse');
bars = C.barsOf(c); const seg = bars.slice(1, 5); for (const step of ['doi', 'phach', 'cham', 'du']) { const j = J.songJob(seg, 1, strumOf('pop'), step, 0.75, 2); assert.equal(j.strokes.length, { doi: 5, phach: 16, cham: 24, du: 24 }[step], step); assert(Math.abs(j.end - (seg[3].end - seg[0].beats[0]) / 0.75) < 1e-6); assert(j.strokes.every((s, i) => !i || s.t > j.strokes[i - 1].t)); assert.equal(j.parts[0].name, 'F'); assert.deepEqual(new Set(j.parts[0].notes.map(m => m % 12)), new Set([7, 11, 2])); }
ok('bản đệm theo ô nhịp và 4 bước tập');
