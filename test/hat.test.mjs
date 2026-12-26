// Kiểm tra phần tự phối beat từ giọng hát. Tạo giai điệu có sẵn đáp án (nhịp, tông, hợp âm), hát hơi lệch nhịp như người thật, rồi xem web đoán lại được không.
// Chạy: npm run test:hat
import assert from 'node:assert/strict';

const at = p => import('../src/features/phoi-nhac/' + p), ok = t => console.log('✓ ' + t);
const { deriveSong, redo } = await at('giong-hat/derive.ts'), { hear } = await at('giong-hat/hear.ts'), { fitVoice, stretch } = await at('giong-hat/warp.ts'), B = await at('giong-hat/beat.ts'), { notesOf, random } = await at('arrange.ts'), S = await at('song.ts');
const { STYLES } = await import('../src/content/phoi-nhac/the-loai.ts');

const BEATS = ['x.x.x.x.x...x...', 'x...x.x.x...x.x.', 'x..x..x.x..x..x.', 'x...x...x.x.x...', 'x.xxx.x.x.x.x...', 'x...x.x.x.......', 'x.x.x...........'], LOOPS = [[0, 7, 9, 5], [9, 5, 0, 7], [0, 9, 5, 7], [5, 7, 4, 9]], SCALE = [0, 2, 4, 5, 7, 9, 11];
/** Một người hát `bars` ô nhịp, nhanh chậm chừng 3%, vào nốt lệch chừng 25 ms. */
function sing(seed, bars = 16) {
  const r = random('hat' + seed), g = () => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(2 * Math.PI * r()), bpm = 64 + r() * 80, key = Math.floor(r() * 12), loop = LOOPS[Math.floor(r() * 4)], pats = [0, 1, 2, 3].map(() => BEATS[Math.floor(r() * BEATS.length)]); pats[2] = pats[0];
  let t = 1 + r() * 2, pace = 1, p = 7; const notes = [], beats = [];
  for (let b = 0; b < bars; b++) {
    const c = loop[b % 4], tri = [c, c + ([4, 9].includes(c) ? 3 : 4), c + 7].map(v => v % 12), hit = [...pats[b % 4]].flatMap((x, i) => (x === 'x' ? [i] : [])); pace = Math.max(0.97, Math.min(1.03, pace + g() * 0.008)); const st = 15 / bpm / pace;
    hit.forEach((i, j) => {
      const next = hit[j + 1] ?? 16, strong = i % 4 === 0 || next - i >= 3; let best = p, low = 1e9; for (let q = -2; q < 13; q++) { const d = SCALE[((q % 7) + 7) % 7], s = Math.abs(q - p) * 0.5 + Math.abs(q - 5) * 0.12 + r() * 2.2 + (strong && !tri.includes(d) ? 3.5 : 0); if (s < low) { low = s; best = q; } } p = best;
      const a = t + i * st + g() * 0.025; notes.push([a, Math.max(a + 0.07, t + next * st - 0.05), 48 + key + 12 * Math.floor(p / 7) + SCALE[((p % 7) + 7) % 7], 0.6 + 0.3 * r()]);
    });
    for (let i = 0; i < 4; i++) beats.push(t + i * 4 * st); t += 16 * st;
  }
  notes.sort((a, b) => a[0] - b[0]); return { bpm, key, beats, heard: { dur: t + 1, cents: 0, notes, hits: notes.map((n, i) => [n[0], Math.sqrt(Math.min(1.2, Math.max(0.06, (notes[i + 1]?.[0] ?? n[0] + 1) - n[0])))]) } };
}

let tempo = 0, key = 0, on = 0, first = 0; const N = 60;
for (let i = 0; i < N; i++) {
  const x = sing(i), st = STYLES.filter(s => s.spb === 16).sort((a, b) => Math.abs(Math.log(a.bpm / x.bpm)) - Math.abs(Math.log(b.bpm / x.bpm)))[0], s = deriveSong(x.heard, st.id, 't'); assert(S.songSec(s) > 10);
  if ([0.5, 1, 2].some(k => Math.abs(s.bpm * k / x.bpm - 1) < 0.04)) tempo++; if (s.sing.major === x.key) key++;
  const off = x.beats.slice(2, -2).map(b => { const u = B.beatOf(s.sing.pins, b) - s.sing.zero; return [Math.abs(u - Math.round(u)), ((Math.round(u) % 4) + 4) % 4]; }); if (off.filter(o => o[0] < 0.2).length > off.length * 0.9) on++; if (off[2][1] === 0 && Math.abs(s.bpm / x.bpm - 1) < 0.04) first++;
}
console.log(`  đúng tốc độ ${tempo}/${N}, đúng tông ${key}/${N}, bám phách ${on}/${N}, đúng phách đầu ô ${first}/${N}`);
assert(tempo >= N * 0.93 && key >= N * 0.88 && on >= N * 0.88 && first >= N * 0.5); ok('đoán nhịp, tông, phách từ giọng hát mộc');

const one = sing(3); let s = deriveSong(one.heard, 'vpop', 't');
for (const st of STYLES) {
  const c = redo(s, { style: st.id }); assert.equal(c.id, s.id); assert.equal(c.spb, st.spb); assert.deepEqual(c.order, c.parts.map(p => p.id)); assert.equal(c.sing.home.reduce((t, h) => t + h[2], 0) / 4, c.parts.reduce((t, p) => t + p.bars, 0));
  for (const p of c.parts) { assert(p.bars <= 16 && p.chords.length === p.bars * 2 && p.chords[0], `${st.id} ${p.id}`); for (const t of c.tracks) if (p.tr[t.id].on) assert(notesOf(c, p, t).length, `${st.id} ${p.id} ${t.id}`); }
}
const twice = redo(s, { fix: { bpm: s.sing.tempo * 2 } }); assert(Math.abs(twice.bpm / s.bpm - 2) < 0.06); assert.equal(redo(s, { fix: { shift: 2 } }).sing.shift, 2); assert.equal(redo(s, { fix: { major: 4, minor: true } }).key, 1);
const c = deriveSong(one.heard, 'ballad', 't', { bpm: 90, shift: 0, click: { bpm: 90, at: -0.5 } }); assert.equal(c.bpm, 90); assert(Math.abs(B.beatOf(c.sing.pins, 0.5) - 1.5) < 0.01); assert.throws(() => deriveSong({ dur: 9, cents: 0, notes: [], hits: [] }, 'ballad', 't'));
// File có nhạc nền: đã biết phách và phách đầu ô thì beat phải vào đúng, kể cả khi thể loại chạy nhanh gấp đôi
for (let i = 0; i < 12; i++) {
  const x = sing(i), n = 1 + i % 4, beats = x.beats.slice(4 - n), song = { bpm: x.bpm, beats, downbeats: beats.filter((_, j) => (j - n) % 4 === 0) }, y = deriveSong(x.heard, i % 2 ? 'trap' : 'ballad', 't', { song, major: x.key }), k = Math.round(y.bpm / x.bpm * 2) / 2;
  assert.equal(y.sing.major, x.key); assert([0.5, 1, 2].includes(k), `${y.bpm} ${x.bpm}`); for (const b of x.beats.filter((_, j) => j % 4 === 0)) { const u = (B.beatOf(y.sing.pins, b) - y.sing.zero) / (4 * Math.min(k, 1)); assert(Math.abs(u - Math.round(u)) < 0.05, `bài ${i} phách đầu lệch ${u}`); }
}
ok('đủ 15 thể loại, sửa tốc độ, phách đầu, tông, hát theo gõ nhịp');

// Giọng thật bằng âm thanh: tiếng hát giả hơi phô, chép ra nốt rồi kéo khớp beat
const sr = 48000, off = 0.3, tone = new Float32Array(Math.ceil(one.heard.dur * sr)); let ph = 0;
for (const [a, b, m] of one.heard.notes) { const f = 440 * 2 ** ((m + off - 69) / 12), i0 = Math.round(a * sr), n = Math.round((b - a) * sr); for (let i = 0; i < n && i0 + i < tone.length; i++) { ph += 2 * Math.PI * f / sr; tone[i0 + i] = 0.3 * Math.min(1, i / 480, (n - i) / 960) * (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)); } }
const h = hear(tone, sr); assert(Math.abs(h.cents - 30) <= 4, `cents ${h.cents}`); const hit = one.heard.notes.filter(n => n[1] - n[0] > 0.12), got = hit.filter(n => h.notes.some(q => q[2] === n[2] && Math.min(q[1], n[1]) - Math.max(q[0], n[0]) > 0.5 * (n[1] - n[0]))); assert(got.length > hit.length * 0.95, `${got.length}/${hit.length}`);
s = deriveSong(h, 'vpop', 't'); const v = fitVoice(tone, sr, s, s.sing), back = hear(v, sr); assert(Math.abs(v.length / sr - S.songSec(s)) < 0.01); assert(Math.abs(back.cents) <= 4, `sau khi kéo ${back.cents}`);
const steps = back.notes.filter(n => n[1] - n[0] > 0.15).map(n => { const u = n[0] / (15 / s.bpm); return Math.abs(u - Math.round(u)); }); assert(steps.reduce((a, b) => a + b, 0) / steps.length < 0.25, 'nốt không rơi vào lưới');
const up = S.setKey(s, (s.key + 2) % 12), high = hear(fitVoice(tone, sr, up, up.sing), sr), mean = l => l.reduce((t, n) => t + n[2] * (n[1] - n[0]), 0) / l.reduce((t, n) => t + n[1] - n[0], 0); assert(Math.abs(mean(high.notes) - mean(back.notes) - 2) < 0.2);
const cut = S.dropPart(s, 1); assert(Math.abs(fitVoice(tone, sr, cut, cut.sing).length / sr - S.songSec(cut)) < 0.01); const same = stretch(tone, sr, 48000, t => t + 1); let gap = 0; for (let i = 2000; i < 46000; i++) gap = Math.max(gap, Math.abs(same[i] - tone[i + sr])); assert(gap < 0.01, `nối ${gap}`);
ok('chép nốt từ âm thanh, kéo giọng khớp nhịp và khớp tông');
