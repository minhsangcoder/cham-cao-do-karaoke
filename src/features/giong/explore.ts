// Suy ra từ các nốt đã hát trong lúc khám phá giọng: quãng đã chạm, tông đoán được, loại giọng gần nhất, lời giải thích.
import { VOICE_TYPES } from '../../content/giong-hat';
import { detectKeys } from '../../lib/key';
import { guessFromNotes, type Gender } from '../../lib/voiceType';
import type { HeldNote } from './useVoiceExplorer';

export function exploreSummary(notes: HeldNote[], gender: Gender) {
  const dur = notes.reduce((s, n) => s + n.t1 - n.t0, 0);
  if (notes.length < 6 || dur < 3) return null;
  const ms = notes.map(n => n.midi);
  const w = new Array(12).fill(0);
  for (const n of notes) w[((n.midi % 12) + 12) % 12] += n.t1 - n.t0;
  const used = w.filter(x => x > 0.2).length;
  const keys = used >= 4 ? detectKeys(w) : null;    // dưới 4 nốt khác nhau thì chưa nói được tông
  return {
    low: Math.min(...ms), high: Math.max(...ms), count: notes.length,
    key: keys?.[0] ?? null, alt: keys?.[1] ?? null, keySure: !!keys && notes.length >= 20 && keys[0].score - keys[1].score > 0.05,
    guess: guessFromNotes(notes.map(n => ({ ...n })), gender),
  };
}

/** Khi đã chọn nam/nữ mà nốt nằm ngoài mọi quãng của giới đó: giải thích, không coi là lỗi. */
export function outsideNote(m: number, gender: Gender): string | null {
  if (!gender) return null;
  const mine = VOICE_TYPES.filter(v => v.gender === gender && v.id !== 'countertenor');
  const lo = Math.min(...mine.map(v => v.low)), hi = Math.max(...mine.map(v => v.high));
  if (m > hi) return gender === 'nam'
    ? 'Nốt này cao hơn quãng giọng nam thường gặp. Nam hát giọng óc (falsetto) lên được vùng của nữ, đây không phải lỗi; giọng óc nghe mỏng và nhẹ hơn giọng nữ thật.'
    : 'Nốt này cao hơn quãng nữ cao thường gặp, thuộc vùng giọng huýt (whistle) hoặc micro bắt nhầm.';
  if (m < lo) return gender === 'nu'
    ? 'Nốt này thấp hơn quãng giọng nữ thường gặp. Một số giọng nữ trầm xuống được tới đây, hoặc micro đang bắt nhầm tiếng ồn.'
    : 'Nốt này thấp hơn quãng nam trầm thường gặp (vùng giọng rè, vocal fry), hoặc micro đang bắt nhầm tiếng ồn.';
  return null;
}
