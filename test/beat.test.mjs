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
