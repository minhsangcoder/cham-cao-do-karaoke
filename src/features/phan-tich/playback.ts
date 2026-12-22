// Đàn lại giai điệu kèm hợp âm gợi ý bằng tiếng piano, để nghe khung bài có xuôi tai không.
import { newBus, playNote } from '../../lib/audio';
import { voicing, type Chord } from './chords';
import type { MNote } from './melody';

/** Lên lịch phát (tối đa `max` giây đầu). Trả về hàm dừng và thời lượng. */
export function playAlong(notes: MNote[], chords: Chord[], max = 90) {
  const bus = newBus(), t0 = Math.min(notes[0]?.t0 ?? 0, chords[0]?.t0 ?? 0);
  let end = 0;
  for (const n of notes) {
    const a = n.t0 - t0; if (a > max) break;
    playNote(n.midi, a, Math.min(1.5, Math.max(0.25, n.t1 - n.t0 + 0.1)), bus, 0.45); end = Math.max(end, a + n.t1 - n.t0);
  }
  for (const c of chords) {
    const a = c.t0 - t0; if (a > max) break;
    // đàn lại hợp âm mỗi 2 giây cho đỡ tắt tiếng khi hợp âm kéo dài
    for (let s = a; s < Math.min(max, c.t1 - t0); s += 2) voicing(c).forEach(m => playNote(m - 12, s, Math.min(2, c.t1 - t0 - s), bus, 0.16));
  }
  return { stop: () => bus.disconnect(), dur: Math.min(max, end) };
}
