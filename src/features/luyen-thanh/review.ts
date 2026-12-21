// Nhận xét chi tiết sau một buổi luyện thanh, viết bằng luật (không cần AI, chạy trên máy).
import { noteName } from '../../lib/audio';
import { AI_ASK, type Review } from '../../lib/review';
import type { VocalResult } from './useVocalSession';

interface Sung { midi: number; rep: number; cents: number | null; hit: boolean; first: boolean }
const rate = (a: Sung[]) => a.length ? a.filter(x => x.hit).length / a.length : 0;
const meanC = (a: Sung[]) => { const c = a.map(x => x.cents).filter((v): v is number => v != null && Math.abs(v) < 100); return c.length ? Math.round(c.reduce((x, y) => x + y, 0) / c.length) : null; };
const dir = (c: number) => c < 0 ? 'non (thấp hơn)' : 'phô (cao hơn)';

/** Lấy các nốt đã hát (bỏ nốt mồi) kèm điểm. */
function sungNotes(sum: VocalResult): Sung[] {
  const out: Sung[] = [];
  sum.plan.notes.forEach((n, i) => {
    const s = sum.scores[i]; if (n.cue || !s) return;
    const prev = sum.plan.notes[i - 1];
    out.push({ midi: n.midi, rep: n.rep, cents: s.cents, hit: s.hit, first: !!prev?.cue });
  });
  return out;
}

/** Nốt thấp nhất mà từ đó trở lên bạn đúng dưới một nửa (chỗ giọng bắt đầu hụt khi lên cao). */
function highLimit(xs: Sung[]): number | null {
  const ms = [...new Set(xs.map(x => x.midi))].sort((a, b) => a - b);
  for (const m of ms) { const up = xs.filter(x => x.midi >= m); if (up.length >= 3 && rate(up) < 0.5 && m > ms[0]) return m; }
  return null;
}
/** Nốt cao nhất mà từ đó trở xuống bạn đúng dưới một nửa (chỗ giọng hụt khi xuống trầm). */
function lowLimit(xs: Sung[]): number | null {
  const ms = [...new Set(xs.map(x => x.midi))].sort((a, b) => b - a);
  for (const m of ms) { const dn = xs.filter(x => x.midi <= m); if (dn.length >= 3 && rate(dn) < 0.5 && m < ms[0]) return m; }
  return null;
}

export function reviewFor(sum: VocalResult): Review {
  const warnings: string[] = [], good: string[] = [], fix: string[] = [], practice: string[] = [];
  const xs = sungNotes(sum);
  const heard = xs.filter(x => x.cents != null).length / Math.max(1, xs.length);
  if (xs.length < 5 || heard < 0.4) {
    warnings.push(xs.length < 5 ? 'Buổi luyện quá ngắn, chưa đủ nốt để nhận xét.' : `Micro chỉ nghe được giọng ở ${Math.round(heard * 100)}% số nốt. Hát to hơn, để điện thoại gần miệng, hoặc đeo tai nghe để micro không bắt tiếng đàn.`);
    return { reliable: false, verdict: 'Chưa đủ dữ liệu để nhận xét, thử luyện lại.', warnings, good, fix, practice };
  }

  if (sum.percent >= 85) good.push(`Rất chuẩn: ${sum.percent}% nốt hát đúng.`);
  else if (sum.percent < 50) fix.push(`Mới ${sum.percent}% nốt hát đúng.`);
  if (heard < 0.75) warnings.push(`Có ${Math.round((1 - heard) * 100)}% nốt micro không nghe thấy giọng, các nốt đó bị tính là trượt.`);

  // Hay non hay phô
  const all = meanC(xs);
  if (all != null && Math.abs(all) > 15) fix.push(`Nhìn chung bạn hát ${dir(all)} nốt đàn khoảng ${Math.abs(all)} cent.`);
  else if (all != null) good.push('Trung bình bạn hát sát nốt đàn, không bị non hay phô.');

  // Ngưỡng cao và ngưỡng trầm
  const hiL = highLimit(xs), loL = lowLimit(xs);
  if (hiL != null) {
    const c = meanC(xs.filter(x => x.midi >= hiL));
    fix.push(`Từ nốt ${noteName(hiL)} trở lên bạn bắt đầu hụt (chỉ đúng ${Math.round(rate(xs.filter(x => x.midi >= hiL)) * 100)}%)${c != null && Math.abs(c) > 20 ? `, thường ${dir(c)}` : ''}. Đây là chỗ giọng bắt đầu căng.`);
    practice.push(`Luyện quanh ${noteName(hiL - 2)}–${noteName(hiL)}: bật "Tự điều chỉnh" để bài tự quay xuống khi hụt, hát nhẹ, mở khẩu hình, đừng đẩy cổ.`);
  } else if (xs.length) good.push(`Lên tới ${noteName(Math.max(...xs.map(x => x.midi)))} vẫn giữ được nốt.`);
  if (loL != null) {
    fix.push(`Từ nốt ${noteName(loL)} trở xuống bạn hụt (chỉ đúng ${Math.round(rate(xs.filter(x => x.midi <= loL)) * 100)}%). Nốt trầm cần thả lỏng và đủ hơi; nếu quá trầm so với giọng thì chọn tầm giọng cao hơn.`);
  }

  // Nốt đầu mỗi lượt (vào nốt) so với các nốt sau
  const first = xs.filter(x => x.first), rest = xs.filter(x => !x.first);
  if (first.length >= 3 && rate(first) + 0.2 < rate(rest)) {
    fix.push(`Nốt đầu mỗi lượt bạn hay trượt (đúng ${Math.round(rate(first) * 100)}%). Nghe kỹ nốt mồi rồi mới vào, đừng vội.`);
  }

  // Mệt giọng: các lượt sau kém hẳn lượt đầu
  const n = sum.perRep.length;
  if (n >= 4) {
    const h = Math.floor(n / 2), a = sum.perRep.slice(0, h), b = sum.perRep.slice(-h);
    const ma = a.reduce((x, y) => x + y, 0) / a.length, mb = b.reduce((x, y) => x + y, 0) / b.length;
    if (ma - mb > 20 && hiL == null) { fix.push(`Nửa sau buổi tập kém hẳn nửa đầu (${Math.round(mb)}% so với ${Math.round(ma)}%), có thể giọng đã mệt.`); practice.push('Nghỉ 1–2 phút, uống nước, và chia buổi tập ngắn hơn.'); }
  }

  // Gợi ý bước tiếp theo
  if (sum.percent >= 85 && hiL == null && loL == null) practice.push('Bài này đã vững: tăng tốc độ lên Nhanh, chọn độ khắt khe Khó (±20 cent), hoặc thêm lượt cao hơn.');
  else if (sum.percent < 50) practice.push('Chọn tốc độ Chậm (0,75) và bật "Đàn hát cùng" để bám nốt dễ hơn, rồi tăng dần.');

  const verdict = sum.percent >= 85 ? 'Buổi luyện rất tốt, giọng bám nốt chắc.'
    : sum.percent >= 65 ? 'Khá tốt, còn vài chỗ cần sửa bên dưới.'
      : sum.percent >= 40 ? 'Bạn theo được bài nhưng còn trượt nhiều nốt.'
        : 'Còn trượt nhiều nốt, nên tập chậm lại.';
  return { reliable: true, verdict, warnings, good, fix, practice };
}

/** Đoạn chữ tóm tắt để dán vào Claude/ChatGPT. */
export function promptFor(sum: VocalResult, name: string, rv: Review): string {
  const xs = sungNotes(sum);
  const byNote = [...new Set(xs.map(x => x.midi))].sort((a, b) => a - b).map(m => {
    const g = xs.filter(x => x.midi === m); return `${noteName(m)}: đúng ${g.filter(x => x.hit).length}/${g.length}, lệch TB ${meanC(g) ?? '-'} cent`;
  });
  return [
    `Mình vừa luyện thanh bài "${name}" trên web (hát theo nốt đàn, micro chấm từng nốt). ` + AI_ASK,
    `Nốt đúng: ${sum.percent}% (${sum.hit}/${sum.total}). Lệch trung bình: ${sum.avgCents ?? '-'} cent.`,
    'Điểm từng lượt: ' + sum.perRep.map((p, i) => `lượt ${i + 1}: ${p}%`).join(', '),
    'Theo từng nốt:', ...byNote,
    'Nhận xét tự động của web: ' + [rv.verdict, ...rv.warnings, ...rv.fix].join(' '),
  ].join('\n');
}
