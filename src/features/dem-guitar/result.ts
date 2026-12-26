// Gom kết quả một lượt tập: tỉ lệ đúng, từng nhát trong điệu, từng hợp âm, và lời nhận xét viết bằng luật.
import type { Review } from '../../lib/review.ts';
import type { ChordHit } from './chroma.ts';
import type { Job } from './job.ts';
import type { Hit, Mark, Matched } from './match.ts';

export interface SlotStat { slot: number; up: boolean; ok: number; n: number; miss: number; ms: number | null } // ms: thường lệch bao nhiêu
export interface ChordStat { name: string; ok: number; n: number; heard: string | null }                       // heard: hay bị nghe thành hợp âm nào
export interface StrumResult {
  job: Job; hits: Hit[]; extra: number[]; chordHits: ChordHit[];
  percent: number; count: Record<Mark, number>; ms: number | null; steady: number | null; // ms: trung vị độ lệch; steady: độ tản mác
  slots: SlotStat[]; chords: ChordStat[]; chordPercent: number | null;
  tuning: number; delay: number; synced: boolean; bleed: boolean; // synced: đã đo được độ trễ từ tiếng gõ nhịp; bleed: loa lọt vào micro
}

const median = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[v.length >> 1] : null);
const ms = (v: number | null) => (v == null ? null : Math.round(v * 1000));

export function summarize(job: Job, m: Matched, chordHits: ChordHit[], info: Pick<StrumResult, 'tuning' | 'delay' | 'synced' | 'bleed'>): StrumResult {
  const count: Record<Mark, number> = { ok: 0, early: 0, late: 0, miss: 0 }; m.hits.forEach(h => count[h.mark]++);
  const ds = m.hits.flatMap(h => (h.d == null ? [] : [h.d])), mid = median(ds);
  const slots = [...new Set(job.strokes.map(s => s.slot))].filter(s => s >= 0).sort((a, b) => a - b).map(slot => {
    const at = job.strokes.flatMap((s, i) => (s.slot === slot ? [i] : [])), hs = at.map(i => m.hits[i]);
    return { slot, up: job.strokes[at[0]].up, n: hs.length, ok: hs.filter(h => h.mark === 'ok').length, miss: hs.filter(h => h.mark === 'miss').length, ms: ms(median(hs.flatMap(h => (h.d == null ? [] : [h.d])))) };
  });
  const names = [...new Set(job.parts.map(p => p.name))], judged = chordHits.filter(c => c.mark !== 'none');
  const chords = names.flatMap(name => {
    const hs = chordHits.filter((c, i) => job.parts[i].name === name && c.mark !== 'none'); if (!hs.length) return [];
    const bad = hs.flatMap(h => (h.heard ? [h.heard] : [])), heard = bad.sort((a, b) => bad.filter(x => x === b).length - bad.filter(x => x === a).length)[0] ?? null;
    return [{ name, n: hs.length, ok: hs.filter(h => h.mark !== 'wrong').length, heard }];
  });
  return {
    job, hits: m.hits, extra: m.extra, chordHits, count, slots, chords, ...info, percent: Math.round(count.ok / Math.max(1, m.hits.length) * 100), ms: ms(mid), steady: mid == null ? null : ms(median(ds.map(d => Math.abs(d - mid)))),
    chordPercent: judged.length ? Math.round(judged.filter(c => c.mark !== 'wrong').length / judged.length * 100) : null,
  };
}

/** Tên chỗ của một ô trong điệu: "phách 3", "giữa phách 3"... */
export function placeName(slot: number, div: number, meter: number): string {
  const beat = Math.floor(slot / div) % meter + 1, k = slot % div, bar = slot >= div * meter ? ' ô thứ hai' : '';
  return (k === 0 ? `phách ${beat}` : k * 2 === div ? `giữa phách ${beat}` : k === div - 1 ? `cuối phách ${beat}` : `sau phách ${beat}`) + bar;
}

export function reviewOf(r: StrumResult, div: number, meter: number): Review {
  const warnings: string[] = [], good: string[] = [], fix: string[] = [], practice: string[] = [], n = r.hits.length, heard = n - r.count.miss;
  if (r.bleed) warnings.push('Loa đang lọt vào micro nên có thể chấm nhầm. Đeo tai nghe hoặc vặn nhỏ loa.');
  if (Math.abs(r.tuning) >= 30) warnings.push(`Đàn đang ${r.tuning > 0 ? 'cao' : 'thấp'} hơn chuẩn khoảng ${Math.abs(r.tuning)} cent, nên phần chấm hợp âm kém tin hơn. Lên dây lại rồi thử tiếp.`);
  if (heard < n * 0.35) return { reliable: false, verdict: 'Micro nghe được quá ít nhát quạt.', warnings: [...warnings, 'Để máy gần thùng đàn hơn (khoảng 30 đến 50 cm) và quạt rõ tay.'], good, fix, practice };

  const worst = [...r.slots].filter(s => s.n >= 2).sort((a, b) => a.ok / a.n - b.ok / b.n)[0];
  if (r.count.miss > n * 0.12) fix.push(`Thiếu ${r.count.miss} nhát. Giữ cổ tay đi đều như con lắc, kể cả lúc không chạm dây.`);
  if (worst && worst.ok / worst.n < 0.7) fix.push(`Nhát ${worst.up ? 'lên' : 'xuống'} ở ${placeName(worst.slot, div, meter)} hay hỏng nhất: đúng ${worst.ok}/${worst.n}${worst.miss * 2 > worst.n ? ', phần lớn là thiếu' : worst.ms && Math.abs(worst.ms) > 25 ? `, thường ${worst.ms < 0 ? 'sớm' : 'chậm'} ${Math.abs(worst.ms)} ms` : ''}.`);
  if (r.synced && r.ms != null && Math.abs(r.ms) > 25) fix.push(`Nhìn chung bạn quạt ${r.ms < 0 ? 'sớm' : 'chậm'} khoảng ${Math.abs(r.ms)} ms so với nhịp.`);
  if (r.extra.length > n * 0.1) fix.push(`Có ${r.extra.length} nhát thừa. Chỗ tay đi qua mà không chạm dây, nhấc tay ra xa dây một chút.`);
  const bad = r.chords.filter(c => c.ok < c.n * 0.6);
  for (const c of bad.slice(0, 2)) fix.push(`Hợp âm ${c.name} chưa rõ${c.heard ? `, nghe giống ${c.heard}` : ''}. Gảy từng dây xem có dây nào bị câm hoặc bấm nhầm phím.`);

  if (r.percent >= 85) good.push(`Đúng nhịp ${r.percent}% số nhát.`);
  if (r.steady != null && r.steady <= 15) good.push('Tay quạt rất đều.');
  if (r.chordPercent != null && r.chordPercent >= 85 && r.chords.length > 1) good.push('Đổi hợp âm rõ ràng.');
  if (r.percent < 60) practice.push('Giảm tốc độ khoảng 15 BPM, đúng đều rồi mới tăng lại.');
  else if (r.percent >= 85) practice.push('Tăng thêm 5 đến 10 BPM, hoặc chuyển sang điệu khó hơn.');
  if (bad.length) practice.push(`Tập riêng việc đổi qua lại hợp âm ${bad[0].name}, mỗi phách một nhát.`);
  return { reliable: true, verdict: r.percent >= 85 ? 'Quạt chắc nhịp.' : r.percent >= 60 ? 'Đã theo được điệu, còn vài chỗ cần sửa.' : 'Chưa bám được nhịp, nên tập chậm lại.', warnings, good, fix, practice };
}

export function promptOf(r: StrumResult, title: string, rv: Review, div: number, meter: number): string {
  return [
    `Mình vừa tập quạt đệm guitar "${title}" trên web, micro chấm từng nhát. Bạn là giáo viên guitar, hãy nhận xét bằng tiếng Việt, ngắn gọn, chỉ ra 3 điều cần sửa nhất và bài tập cho từng điều.`,
    `Đúng ${r.count.ok}/${r.hits.length} nhát (${r.percent}%), sớm ${r.count.early}, chậm ${r.count.late}, thiếu ${r.count.miss}, thừa ${r.extra.length}. Lệch trung vị ${r.ms ?? '-'} ms.`,
    ...r.slots.map(s => `Nhát ${s.up ? 'lên' : 'xuống'} ở ${placeName(s.slot, div, meter)}: đúng ${s.ok}/${s.n}, thiếu ${s.miss}, lệch ${s.ms ?? '-'} ms`),
    ...r.chords.map(c => `Hợp âm ${c.name}: rõ ${c.ok}/${c.n}${c.heard ? `, nghe giống ${c.heard}` : ''}`),
    'Nhận xét tự động của web: ' + [rv.verdict, ...rv.warnings, ...rv.fix].join(' '),
  ].join('\n');
}
