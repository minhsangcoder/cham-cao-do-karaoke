// Kiểm tra lộ trình nhạc lý: mã bài, câu hỏi, bản nhạc đọc được, mỗi ô nhịp đủ phách, bản nhạc không tràn khung.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const at = p => import(new URL('../src/' + p, import.meta.url));
const { STAGES, LESSONS } = await at('content/nhac-ly/index.ts'), { THEORY_INFO } = await at('content/nhac-ly/info.ts');
const { parseScore } = await at('components/score/parse.ts'), { METERS, barLength } = await at('components/score/meters.ts');
const { layoutScore } = await at('components/score/layout.ts'), { scoreTimeline } = await at('components/score/play.ts');

assert.equal(STAGES.length, THEORY_INFO.stages);
assert.deepEqual(THEORY_INFO.ids, LESSONS.map(l => l.id), 'info.ts phải khớp danh sách bài');
assert.equal(new Set(THEORY_INFO.ids).size, LESSONS.length, 'mã bài bị trùng');
for (const old of ['not-nhac', 'quang', 'gam', 'hop-am']) assert(THEORY_INFO.ids.includes(old), 'mất mã bài cũ ' + old);

const routes = readFileSync(new URL('../src/sections.tsx', import.meta.url), 'utf8');
let scores = 0, quiz = 0;
function checkScore(s, where) {
  scores++;
  const bars = parseScore(s), cap = s.time && barLength(METERS[s.time] ?? assert.fail(where + ': không có nhịp ' + s.time));
  if (cap) bars.forEach((b, i) => {
    if (!b.end) return; // đoạn ví dụ cố ý chưa đủ ô
    const pickup = i === 0 && b.ticks < cap && bars.length > 1, tail = i === bars.length - 1 && bars[0].ticks < cap && Math.abs(b.ticks + bars[0].ticks - cap) < 0.01;
    assert(pickup || tail || Math.abs(b.ticks - cap) < 0.01, `${where}: ô ${i + 1} có ${b.ticks / 48} nốt đen, cần ${cap / 48} (${s.v})`);
  });
  for (const w of [215, 500]) for (const sys of layoutScore(s, w)) for (const n of sys.notes) assert(n.x >= 0 && n.x < sys.width && Number.isFinite(sys.top + sys.bottom), where + ': nốt ra ngoài khung');
  const tl = scoreTimeline(s);
  assert(tl.length > 0 && tl.sounds.every(x => x.dur > 0 && x.t >= 0), where + ': không phát được');
}
for (const l of LESSONS) {
  for (const mode of ['blocks', 'brief']) {
    assert(l[mode].length, `${l.id}: thiếu bản ${mode}`);
    for (const b of l[mode]) {
      if (b.type === 'score') b.items.forEach(i => checkScore(i.score, l.id));
      if (b.type === 'meter') b.meters.forEach(m => assert(METERS[m], `${l.id}: không có nhịp ${m}`));
      if (b.type === 'table') { for (const r of b.rows) assert.equal(r.length, b.head.length, `${l.id}: bảng lệch cột ${r}`); if (b.play) assert.equal(b.play.length, b.rows.length, `${l.id}: bảng thiếu âm thanh`); }
    }
  }
  assert(JSON.stringify(l.brief).length < JSON.stringify(l.blocks).length, l.id + ': bản gọn phải ngắn hơn bản đầy đủ');
  assert(l.quiz.length >= 6, l.id + ': cần ít nhất 6 câu hỏi');
  for (const q of l.quiz) {
    quiz++;
    if (q.score) checkScore(q.score, l.id + ' câu hỏi');
    if (q.type === 'choice') assert(q.options[q.answer] && new Set(q.options).size === q.options.length, `${l.id}: đáp án trùng, ${q.q}`);
    else assert(q.answer.every(a => a >= 0 && a < 12));
  }
  for (const [to] of l.more ?? []) assert(routes.includes(`'${to.split('?')[0].split('/').slice(0, 2).join('/')}'`), `${l.id}: link hỏng ${to}`);
}
// Vài phép kiểm tra cách đọc bản nhạc
const tie = scoreTimeline({ v: 'C5:2~ | C5:2', bpm: 60 });
assert.equal(tie.sounds.length, 1); assert.equal(tie.sounds[0].dur, 4);
assert.equal(scoreTimeline({ v: '|: C4 D4 :|', bpm: 60 }).length, 4);
const marks = s => layoutScore(s, 900)[0].notes.flatMap(n => n.shapes).filter(x => ['sharp', 'natural', 'flat'].includes(x.g)).map(x => x.g);
assert.deepEqual(marks({ v: 'F#4 F#4 F4 | F4 |' }), ['sharp', 'natural']);
assert.deepEqual(marks({ v: 'F#4 G4 F4 |', key: 1 }), ['natural']);
console.log(`Đạt: ${LESSONS.length} bài, ${scores} bản nhạc, ${quiz} câu hỏi.`);
