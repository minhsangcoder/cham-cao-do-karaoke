// Kiểm tra phần dựng nốt của mục Phối nhạc. Chạy: npm run test:beat
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';

const at = p => import('../src/' + p);
const S = await at('features/phoi-nhac/song.ts'), H = await at('features/phoi-nhac/chords.ts'), { notesOf } = await at('features/phoi-nhac/arrange.ts'), { buildSong, readProg } = await at('features/phoi-nhac/build.ts');
const { STYLES, PROGS } = await at('content/phoi-nhac/the-loai.ts'), { BEATS } = await at('content/phoi-nhac/beat-mau.ts'), { DRUM, BASS, CHORD, LEAD, PLAYS } = await at('content/phoi-nhac/kieu.ts'), { INSTRUMENTS } = await at('content/phoi-nhac/nhac-cu.ts'), { ZONES } = await at('content/phoi-nhac/tieng.gen.ts');
const ok = t => console.log('✓ ' + t);

// Mẫu chép tay: đúng độ dài, đúng ký hiệu, đúng mã
for (const p of DRUM) for (const m of [p.lanes, p.low ?? {}, p.high ?? {}]) for (const [lane, s] of Object.entries(m)) { assert(S.LANES.includes(lane), lane); if (s) { assert.equal(s.length % p.spb, 0, `${p.id} ${lane} dài ${s.length}`); assert.match(s, /^[Xxo\-.234]+$/, p.id); } }
for (const p of BASS) for (const s of [p.pat, p.calm ?? p.pat]) { assert.equal(s.length % p.spb, 0, `bass ${p.id} ${s.length}`); assert.match(s, /^[13578as._]+$/); }
for (const p of CHORD) for (const s of [...p.pat, ...(p.calm ?? []), ...(p.full ?? [])]) { assert.equal(s.length % p.spb, 0, `chord ${p.id} ${s} ${s.length}`); assert.match(s, /^[XxolhDUduc0-9._]+$/); }
for (const p of LEAD) for (const [t, d] of p.notes) assert(t + d <= p.bars * p.spb, `lead ${p.id} ${t}`);
ok('các mẫu kiểu chơi viết đúng');
for (const s of STYLES) {
  for (const t of s.tracks) { const pl = [t.play, ...Object.values(t.by ?? {})]; for (const id of pl) assert.equal(PLAYS[t.kind].find(x => x.id === id)?.spb, s.spb, `${s.id} ${t.id} ${id}`); const ins = INSTRUMENTS.find(x => x.id === t.inst); assert(ins?.kinds.includes(t.kind), `${s.id} ${t.inst}`); }
  for (const pr of [s.verse, s.pre, s.chorus]) assert(readProg(pr, s.minor).filter((_, i) => i % 2 === 0).every(Boolean), `${s.id}: ${pr}`);
}
for (const p of PROGS) assert(readProg(p.text, p.minor).filter((_, i) => i % 2 === 0).every(Boolean), p.text);
assert.equal(new Set(INSTRUMENTS.map(i => i.id)).size, INSTRUMENTS.length);
for (const i of INSTRUMENTS) { assert.equal(!!i.file, i.id in ZONES, i.id); assert(!i.file || existsSync(new URL(`../public/phoi-nhac/${i.id}.mp3`, import.meta.url)), i.id); }
for (const id of Object.keys(ZONES)) assert(id === 'bo-go' || INSTRUMENTS.some(i => i.id === id), `${id} có file mà không có trong danh sách`);
for (const s of STYLES) for (const t of s.tracks) assert(!INSTRUMENTS.find(i => i.id === t.inst).pro, `${s.id} dùng nhạc cụ chỉ dành cho Dân chuyên`);
ok('15 thể loại dùng đúng nhạc cụ, kiểu chơi và hợp âm');

assert.deepEqual(H.parseChord('F#m7', 0), { r: 6, q: 'm7' }); assert.deepEqual(H.parseChord('G/B', 0), { r: 7, q: '', b: 11 }); assert.equal(H.parseChord('H'), null); assert.equal(H.chordName({ r: 7, q: '7' }, 9, true), 'E7'); assert.equal(H.chordName({ r: 8, q: '' }, 2, true), 'Bb'); assert.equal(H.roman({ r: 9, q: 'm' }, false), 'vi'); assert.equal(H.roman({ r: 8, q: '' }, true), 'VI');
const v = H.voicing({ r: 5, q: '' }, 0, 62, H.voicing({ r: 0, q: '' }, 0)); assert(v.every(m => [5, 9, 0].includes(m % 12)) && Math.abs(v[1] - 62) < 7);
ok('đọc, viết và xếp hợp âm');

for (const b of BEATS) {
  const s = buildSong(b), sec = S.songSec(s); assert(sec > 90 && sec < 330, `${b.id} ${sec}`); let out = 0, total = 0;
  for (const p of s.parts) for (const t of s.tracks) {
    const ns = notesOf(s, p, t); assert.deepEqual(ns, notesOf(buildSong(b), s.parts.find(x => x.id === p.id), t)); if (p.tr[t.id].on) assert(ns.length, `${b.id} ${p.id} ${t.id} không có nốt`);
    const scale = s.minor ? [0, 2, 3, 5, 7, 8, 10] : [0, 2, 4, 5, 7, 9, 11];
    for (const n of ns) { assert(n[0] >= 0 && n[0] < p.bars * s.spb && n[1] > 0 && n[3] > 0 && n[3] <= 1, `${b.id} ${t.id} ${n}`); if (t.kind !== 'drum') { assert(n[2] >= 24 && n[2] <= 103, `${b.id} ${t.id} ${n}`); if (t.kind === 'lead') { total++; if (!scale.includes((n[2] - s.key + 24) % 12)) out++; } } }
    if (t.kind === 'bass') for (const n of ns) if (n[0] === 0) assert.equal(n[2] % 12, H.bassOf(p.chords[0], s.key), `${b.id} bass vào sai gốc`);
  }
  assert(out / total < 0.12, `${b.id}: ${out}/${total} nốt giai điệu ngoài tông`);
}
ok('15 beat mẫu: đủ nốt, trong tầm đàn, bass vào đúng gốc hợp âm');

let s = buildSong({ name: 'x', style: 'vpop' }); const drum = s.tracks.find(t => t.kind === 'drum'), piano = s.tracks.find(t => t.id === 'piano'), pc = s.parts.find(p => p.kind === 'chorus');
const before = notesOf(s, pc, piano); s = S.editLane(s, pc.id, 'piano', { notes: before }); s = S.editLane(s, pc.id, drum.id, { notes: notesOf(s, pc, drum) });
const up = S.setKey(s, (s.key + 2) % 12), q = up.parts.find(p => p.id === pc.id); assert.deepEqual(notesOf(up, q, piano).map(n => n[2]), before.map(n => n[2] + 2)); assert.deepEqual(notesOf(up, q, drum), notesOf(s, s.parts.find(p => p.id === pc.id), drum));
const long = S.setBars(s, pc.id, 16).parts.find(p => p.id === pc.id); assert.equal(long.chords.length, 32); assert.equal(long.tr.piano.notes.length, before.length * 2);
assert.equal(S.dropPart(S.repeatPart(s, 3, true), 4).order.length, s.order.length); assert(Math.abs(S.swung(1, { swing: 100, spb: 16 }) - 4 / 3) < 1e-9);
assert.notDeepEqual(notesOf(S.editLane(up, pc.id, drum.id, { notes: undefined, seed: 3 }), S.editLane(up, pc.id, drum.id, { notes: undefined, seed: 3 }).parts.find(p => p.id === pc.id), drum), notesOf(S.editLane(up, pc.id, drum.id, { notes: undefined }), S.editLane(up, pc.id, drum.id, { notes: undefined }).parts.find(p => p.id === pc.id), drum));
ok('đổi tông, đổi số ô nhịp, tách đoạn, biến thể');

// Khóa Làm beat và khóa Tự làm beat
const { LAM_BEAT } = await at('content/lam-beat/index.ts'), { LAM_BEAT_INFO } = await at('content/lam-beat/info.ts'), { clipSong, gridSong, gridNotes } = await at('features/lam-beat/song.ts');
const { HAND_BEAT } = await at('content/tu-lam-beat/index.ts'), { HAND_BEAT_INFO } = await at('content/tu-lam-beat/info.ts'), { stepOf } = await at('features/phoi-nhac/tap-lam/steps.ts'), { recipeSong, sampleSong } = await at('features/phoi-nhac/tap-lam/recipe.ts');
assert.equal(HAND_BEAT.lessons.length, HAND_BEAT_INFO.total); assert.equal(new Set(HAND_BEAT.lessons.map(l => l.id)).size, HAND_BEAT_INFO.total);
assert.equal(LAM_BEAT.lessons.length, LAM_BEAT_INFO.total); assert.equal(new Set(LAM_BEAT.lessons.map(l => l.id)).size, LAM_BEAT_INFO.total); let clips = 0, grids = 0;
for (const l of [...LAM_BEAT.lessons, ...HAND_BEAT.lessons]) {
  assert(l.quiz.length >= 5, l.id); for (const q of l.quiz) if (q.type === 'choice') assert.equal(new Set(q.options).size, q.options.length, q.q);
  for (const b of l.blocks) {
    if (b.type === 'practice') assert(stepOf(b.step), b.step); if (b.type === 'recipe') assert(recipeSong(b.id), b.id); if (b.type === 'image') assert(existsSync(new URL('../public/' + b.src, import.meta.url)), b.src);
    if (b.type === 'board') { const g = sampleSong(b.song), p = g.parts[0], t = g.tracks.find(x => x.kind === b.kind); assert(t && INSTRUMENTS.find(i => i.id === t.inst)?.kinds.includes(b.kind), `${l.id} ${b.song}`); const ns = notesOf(g, p, t); assert(ns.length && ns.every(n => n[0] + n[1] <= p.bars * g.spb + 1e-9), `${l.id} ${b.song} ${b.kind}`); }
    if (b.type === 'open') assert(BEATS.some(x => x.id === b.beat), b.beat);
    if (b.type === 'table') for (const r of b.rows) assert.equal(r.length, b.head.length, `${l.id}: ${r[0]}`);
    if (b.type === 'text') assert.equal(b.md.split('**').length % 2, 1, `${l.id}: dấu ** lẻ`);
    if (b.type === 'grid') { grids++; assert(INSTRUMENTS.find(i => i.id === b.kit)?.kinds.includes('drum')); for (const [lane, s] of b.rows) { assert(S.LANES.includes(lane)); assert.equal(s.length, b.rows[0][1].length, `${l.id} ${lane}`); assert.equal(s.length % 16, 0, `${l.id} ${lane}`); assert.match(s, /^[Xxo\-.234]+$/); } const g = gridSong('g', b, b.rows); assert.deepEqual(notesOf(g, g.parts[0], g.tracks[0]), gridNotes(b.rows)); }
    if (b.type === 'clips') for (const c of b.items) {
      clips++; const g = clipSong('c', c), p = g.parts[0]; assert(p.chords.filter((_, i) => i % 2 === 0).every(Boolean), `${l.id} ${c.label}`);
      for (const t of g.tracks) { assert(INSTRUMENTS.find(i => i.id === t.inst)?.kinds.includes(t.kind), `${l.id} ${c.label} ${t.inst}`); assert.equal(PLAYS[t.kind].find(x => x.id === t.play)?.spb, g.spb, `${l.id} ${c.label} ${t.play}`); assert(notesOf(g, p, t).length, `${l.id} ${c.label} ${t.inst} không có nốt`); }
    }
  }
}
ok(`khóa Làm beat và Tự làm beat: ${LAM_BEAT.lessons.length + HAND_BEAT.lessons.length} bài, ${clips} đoạn nghe, ${grids} lưới trống đều dựng được`);

// Tự làm từ trang trống và hướng dẫn từng bước
const { blankSong, addTrack, addPart, loopNotes, stack, scaleFrom } = await at('features/phoi-nhac/hand.ts'), { STEPS, apply, isDone, songAt, progress } = await at('features/phoi-nhac/tap-lam/steps.ts');
{
  let b = blankSong(); assert.equal(b.tracks.length, 0); b = addTrack(b, b.parts[0].id, 'chord', true, 'dan'); assert.deepEqual(notesOf(b, b.parts[0], b.tracks[0]), []);
  b = addPart(b, 0); assert.equal(b.order.length, 2); assert.deepEqual(b.parts[1].tr.dan, { on: true, seed: 0, notes: [] });
  const tay = addTrack(b, b.parts[0].id, 'bass', false, 'b2'); assert(notesOf(tay, tay.parts[0], tay.tracks[1]).length); assert.equal(tay.parts[1].tr.b2.on, false);
  assert.deepEqual(loopNotes([[0, 1, 36, 1], [14, 8, 36, 1], [20, 1, 36, 1]], 16, 32).map(n => [n[0], n[1]]), [[0, 1], [14, 2], [16, 1], [30, 2]]);
  assert.deepEqual(stack({ r: 0, q: 'm' }, 9, 56), [57, 60, 64]); assert.deepEqual(stack({ r: 0, q: 'm7' }, 9, 60), [60, 64, 67, 69]); assert(scaleFrom({ key: 9, minor: true }, 69, 10).every(m => [9, 11, 0, 2, 4, 5, 7].includes(m % 12)));
  for (const minor of [true, false]) assert(blankSong({ minor }).parts[0].chords.filter(Boolean).length === 4);
}
assert.equal(new Set(STEPS.map(x => x.id)).size, STEPS.length); for (const x of STEPS) assert(HAND_BEAT.lessons.some(l => l.id === x.lesson), `bước ${x.id} trỏ tới bài không có`);
for (const [i, x] of STEPS.entries()) {
  const s = songAt(x.id); for (const y of STEPS.slice(0, i)) assert(isDone(s, y), `mở ở bước ${x.id} mà bước ${y.id} chưa xong`);
  if (!x.want && !x.check) continue; assert(!isDone(s, x), `bước ${x.id} chưa làm mà đã xong`); assert(isDone(apply(s, x), x), `làm hộ bước ${x.id} không xong`);
  if (x.want) { const up = S.setKey(s, 2); assert(!isDone(up, x)); assert(isDone(apply(up, x), x)); assert(isDone(S.setKey(apply(s, x), 2), x), `${x.id} đổi tông`); assert.equal(progress(s, x)[1], x.want.length); }
}
ok(`trang trống, và ${STEPS.length} bước hướng dẫn đều làm được`);

// File của người dùng làm một lớp
const C = await at('features/phoi-nhac/file-rieng/clip.ts'), { fitClip } = await at('features/phoi-nhac/file-rieng/fit.ts'), { fineTempo } = await at('features/phoi-nhac/file-rieng/tempo.ts');
{
  const k = C.newClip('f', 'Trong hay_100bpm.wav', 9.62, 0, 1, 90); assert.equal(k.mode, 'lap'); assert(Math.abs(k.bpm - 100) < 0.01 && Math.abs(k.to - 9.6) < 0.01); assert.equal(C.clipBars(k, 90), 4); assert(C.isTight(k));
  assert.equal(C.newClip('f', 'vo tay.m4a', 0.4, 0.05, 1, 90).mode, 'tieng'); const g = C.newClip('f', 'guitar.wav', 5, 0, 1, 90); assert.equal(C.clipBars(g, 90), 2); assert.equal(C.newClip('f', 'hat ca bai.wav', 200, 0, 1, 90).bpm, undefined);
  let b = blankSong(); const p1 = b.parts[0].id; b = addPart(b, 0); b = C.addClip(b, p1, k, 'x'); const t = b.tracks[0]; assert.deepEqual(notesOf(b, b.parts[0], t), []); assert.equal(b.parts[1].tr.x.on, false); assert.deepEqual(C.pieces(b, t, 'bai', 0), [{ t: 0, d: 64, skip: 0, more: false }]);
  const len = (bars, to = b) => C.addClip({ ...to, tracks: [] }, p1, { ...k, bpm: C.bpmFor(k, bars) }, 'x'), two = len(2); assert.deepEqual(C.pieces(two, two.tracks[0], 'doan', 0).map(x => [x.t, x.d, x.skip]), [[0, 32, 0], [32, 32, 0]]); assert.deepEqual(C.pieces(two, two.tracks[0], 'doan', 1), []);
  const six = len(6); assert.deepEqual(C.pieces(six, six.tracks[0], 'bai', 0), [{ t: 0, d: 64, skip: 0, more: true }, { t: 64, d: 32, skip: 64, more: false }, { t: 96, d: 32, skip: 0, more: true }]); // dài hơn đoạn thì chạy nối tiếp
  assert.deepEqual(C.pieces(six, six.tracks[0], 'doan', 1).map(x => x.t), [0, 32]); assert(addPart(two, 0).parts.at(-1).tr.x.on === false);
  // Kéo vòng lặp có tiếng gõ mỗi phách: gõ vẫn rơi đúng phách mới, cao độ giữ nguyên hoặc đổi đúng
  const sr = 48000, beat = (n, bpm, hz) => Float32Array.from({ length: Math.round(n * 60 / bpm * sr) }, (_, i) => { const s = i / sr, u = s % (60 / bpm); return Math.sin(2 * Math.PI * hz * s) * Math.exp(-u * 18); }), src = beat(8, 100, 440);
  for (const bpm of [84, 90, 100, 118]) for (const semi of [0, 3]) {
    const total = Math.round(8 * 60 / bpm * sr), [y, z] = fitClip([src, src.map(v => v * 0.5)], { sr, total, semi, loop: true }); assert.equal(y.length, total); for (let i = 0; i < total; i += 997) assert(Math.abs(y[i] * 0.5 - z[i]) < 1e-5);
    for (let q = 0; q < 8; q++) { const a = Math.round(q * 60 / bpm * sr), e = (from, n) => { let s = 0; for (let i = from; i < from + n; i++) s += (y[(i + total) % total] ?? 0) ** 2; return Math.sqrt(s / n); }; assert(e(a + 480, 960) > 3 * e(a - 2400, 960), `phách ${q} ở ${bpm} BPM`); }
    let up = 0; const w = y.subarray(0, 4800); for (let i = 1; i < w.length; i++) if (w[i - 1] < 0 && w[i] >= 0) up++; assert(Math.abs(12 * Math.log2(up * 10 / 440) - semi) < 0.6, `cao độ ${up * 10}`);
  }
  const hop = 512 / 22050, on = new Float32Array(4000); for (let i = 0; 0.31 + i * 60 / 93.4 < 90; i++) on[Math.round((0.31 + i * 60 / 93.4) / hop)] = 1; const f = fineTempo(on, hop); assert(Math.abs(f.bpm - 93.4) < 0.1 && Math.abs(f.first - 0.31) < 0.04, JSON.stringify(f));
}
ok('file của người dùng: đoán cách dùng, xếp khúc, kéo khớp tốc độ, dò tốc độ');

// Thử với giọng hát: giọng dẫn hợp tông, nằm trong ô nhịp, bài gốc không đổi; đo tiếng và chọn tông hợp giọng
{
  const G = await at('features/phoi-nhac/kiem-tra/guide.ts'), T = await at('features/phoi-nhac/kiem-tra/health.ts');
  for (const b of BEATS) {
    const s = buildSong(b), before = JSON.stringify(s), w = G.withGuide(s, 57); assert.equal(JSON.stringify(s), before); assert.equal(w.tracks.length, s.tracks.length + 1);
    for (const p of w.parts) { const n = p.tr[G.GUIDE], end = p.bars * s.spb; assert.equal(n.on, p.kind !== 'intro' && p.kind !== 'outro'); assert(n.notes.length >= p.bars * 2); for (const [t, d, m] of n.notes) assert(t >= 0 && d > 0 && t + d <= end && m >= 50 && m <= 67, `${b.id} ${p.kind} ${t} ${m}`); }
    assert.equal(G.withGuide(s, 57).parts[1], w.parts[1]);
  }
  const sr = 48000, tone = (hz, a, spike = 0) => { const x = Float32Array.from({ length: sr * 2 }, (_, i) => a * Math.sin(2 * Math.PI * hz * i / sr)); if (spike) for (let i = 0; i < x.length; i += sr / 2) x[i] = spike; return [x, x]; };
  const see = async (v, c) => T.checks(v && await T.measure(v, sr), c && await T.measure(c, sr)).filter(x => !x.ok).map(x => x.id).join();
  const mid = tone(400, 0.2);
  assert.equal(await see(mid, mid), ''); assert.equal(await see(tone(60, 0.5), tone(60, 0.5)), 'tram'); assert.equal(await see(tone(2000, 0.2), tone(2000, 0.2)), 'giong');
  assert.equal(await see(tone(400, 0.05, 1), mid), 'vo,lech'); assert.equal(await see(mid, tone(400, 0.1)), 'lech'); assert.deepEqual(T.checks(null, null), []);
  const box = new Map(); globalThis.localStorage = { getItem: k => box.get(k) ?? null, setItem: (k, v) => box.set(k, String(v)), removeItem: k => box.delete(k) };
  const F = await at('features/phoi-nhac/kiem-tra/voiceFit.ts'), { KEYS } = await at('lib/storage.ts');
  assert.equal(F.myVoice(), null);
  box.set(KEYS.history, JSON.stringify([{ low: 'A2', high: 'E4' }, {}])); assert.deepEqual(F.myVoice(), { low: 45, high: 64, from: 'cham' });
  box.set(KEYS.range, JSON.stringify({ low: 45, high: 67 })); const v = F.myVoice(); assert.equal(v.from, 'do');
  for (let k = 0; k < 12; k++) { const d = F.shiftFor(v, k); assert(d >= -6 && d < 6 && (k + d + 12) % 12 === F.bestKey(v)); assert(F.fitsVoice(v, F.bestKey(v))); }
}
ok('giọng dẫn, đo tiếng và tông hợp giọng');
