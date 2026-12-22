// Nhận xét cho chế độ Giọng hát mộc và đoạn chữ chép để hỏi AI xem khung giai điệu có làm thành bài được không.
import { noteName } from '../../lib/audio';
import type { Review } from '../../lib/review';
import { fmt } from '../../lib/time';
import { guessFromNotes, voiceTypeLines } from '../../lib/voiceType';
import type { AnalyzeOutput } from './runAnalyze';

const t = (s: number) => fmt(s).replace(/\.\d$/, '');

function facts(r: AnalyzeOutput) {
  const m = r.melody!, span = m.high - m.low;
  const out = m.notes.filter(n => !r.key.scale.includes(((n.midi % 12) + 12) % 12));
  const outPct = Math.round(100 * out.reduce((s, n) => s + n.t1 - n.t0, 0) / (m.notes.reduce((s, n) => s + n.t1 - n.t0, 0) || 1));
  const tonicEnds = m.phrases.filter(p => ((p.notes[p.notes.length - 1].midi % 12) + 12) % 12 === r.key.tonic).length;
  return { m, span, outPct, tonicEnds };
}

export function voiceReview(r: AnalyzeOutput): Review {
  const { m, span, outPct, tonicEnds } = facts(r);
  const rv: Review = { reliable: m.notes.length >= 15 && m.inTune >= 50, verdict: '', warnings: [], good: [], fix: [], practice: [] };
  rv.verdict = `Khung giai điệu của bạn ở tông ${r.key.name}, đi từ ${noteName(m.low)} đến ${noteName(m.high)} (${span} nửa cung), ${m.phrases.length} câu.`;
  if (m.notes.length < 15) rv.warnings.push('Trang chỉ nghe được ít nốt, tông có thể đoán sai. Hát dài hơn (ít nhất 2–3 câu) để chắc hơn.');
  if (m.inTune < 50) rv.warnings.push('Nhiều nốt nằm giữa hai phím đàn (luyến, trượt nốt hoặc hát chưa vững), nên nốt chép ra có thể lệch. Hát rõ từng nốt, bớt luyến thì chép chuẩn hơn.');
  rv.warnings.push(`Nhịp ${r.tempo.bpm} BPM và hợp âm chỉ là gợi ý: giọng mộc không có trống hay đàn nên trang suy ra từ chỗ bạn vào nốt.`);
  if (span >= 5 && span <= 15) rv.good.push(`Tầm giai điệu ${span} nửa cung, vừa sức hát với đa số người nghe.`);
  if (outPct <= 10) rv.good.push('Giai điệu bám sát tông, gần như không có nốt lạc, dễ đệm hợp âm.');
  if (m.inTune >= 70) rv.good.push(`${m.inTune}% nốt nằm gọn trên phím đàn: bạn giữ nốt khá vững.`);
  if (tonicEnds >= Math.max(1, m.phrases.length / 3)) rv.good.push(`${tonicEnds}/${m.phrases.length} câu kết ở nốt chủ, nghe có cảm giác "về nhà", tròn câu.`);
  if (span > 16) rv.fix.push(`Tầm giai điệu rộng ${span} nửa cung, người nghe khó hát theo. Cân nhắc hạ nốt cao nhất hoặc đưa đoạn trầm lên.`);
  if (span < 5) rv.fix.push('Giai điệu đi trong khoảng hẹp, dễ nghe đều đều. Thử cho điệp khúc lên cao hơn đoạn đầu vài nốt.');
  if (outPct > 15) rv.fix.push(`${outPct}% thời lượng là nốt ngoài tông ${r.key.short}. Nếu không cố ý thì có thể bạn đang trôi tông, hãy hát lại kèm hợp âm chủ để giữ tông.`);
  if (Math.abs(m.tuning) > 25) rv.fix.push(`Cả đoạn ${m.tuning > 0 ? 'cao' : 'thấp'} hơn đàn chuẩn ${Math.abs(m.tuning)} cent. Khi thu kèm beat, hãy nghe nốt chủ trên đàn trước khi hát để khỏi bị chênh.`);
  if (m.phrases.length < 2) rv.fix.push('Mới có một câu liền. Nghỉ lấy hơi giữa các câu để chia rõ câu hỏi, câu đáp.');
  rv.practice.push('Bấm "Đàn thử giai điệu kèm hợp âm" ở phần Gợi ý hợp âm để nghe giai điệu với hợp âm gợi ý, chỗ nào nghe chỏi thì sửa nốt hoặc đổi hợp âm.');
  rv.practice.push(`Tải file MIDI, mở trong FL Studio hoặc GarageBand, đặt nhịp ${r.tempo.bpm} BPM rồi dựng beat theo vòng hợp âm.`);
  return rv;
}

export function voicePrompt(r: AnalyzeOutput, rv: Review): string {
  const { m, span } = facts(r);
  const lines = [
    'Bạn là nhạc sĩ, đang giúp mình (người mới học sáng tác) đánh giá một khung giai điệu mình tự hát mộc, chưa có nhạc. Trả lời bằng tiếng Việt, ngắn gọn:',
    '1) Giai điệu này có hợp lý để làm thành bài hát không? Chỗ nào nên sửa (nốt, câu, tầm cao)?',
    '2) Gợi ý vòng hợp âm, nhịp (BPM) và thể loại hợp với giai điệu.',
    '3) Nên phát triển thành verse, pre-chorus, chorus thế nào?',
    '',
    `Tông đoán được: ${r.key.name} (hoặc ${r.altKey.name}). Nhịp gợi ý: ${r.tempo.bpm} BPM (chưa chắc).`,
    `Tầm giai điệu: ${noteName(m.low)} đến ${noteName(m.high)} (${span} nửa cung). Lệch đàn chuẩn: ${m.tuning} cent. Nốt nằm gọn trên phím: ${m.inTune}%.`,
    ...voiceLines(r),
    'Các câu (giây bắt đầu: nốt, tên nốt kiểu C4 = Đô giữa):',
    ...m.phrases.slice(0, 24).map((p, i) => `Câu ${i + 1} (${t(p.t0 + r.offset)}): ${p.notes.map(n => noteName(n.midi) + (n.t1 - n.t0 >= 0.6 ? '-' : '')).join(' ')}`),
    '(dấu - sau nốt là nốt ngân dài)',
    `Hợp âm web gợi ý mỗi ô nhịp: ${r.chords.map(c => c.name).join(' ')}`,
    '',
    'Nhận xét tự động của web: ' + [rv.verdict, ...rv.good, ...rv.fix].join(' '),
  ];
  return lines.join('\n');
}

/** Dòng loại giọng cho đoạn chép hỏi AI. */
function voiceLines(r: AnalyzeOutput): string[] {
  const g = guessFromNotes(r.melody!.notes);
  if (!g) return [];
  return [`Loại giọng web đoán: gần ${g.best.name} (${g.best.en})${g.other ? `, nếu là ${g.other.gender === 'nu' ? 'nữ' : 'nam'} thì gần ${g.other.name} (${g.other.en})` : ''}${g.sure ? '' : ', chưa chắc'}.`, ...voiceTypeLines(g, 'Mình')];
}
