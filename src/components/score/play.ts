// Phát bản nhạc và gõ nhịp. Mỗi lúc chỉ một đoạn kêu; React đọc `state()` để biết đoạn nào và nốt nào đang sáng.
import { useSyncExternalStore } from 'react';
import type { ScoreSpec } from '../../content/nhac-ly/types';
import { audioCtx, newBus, playNote } from '../../lib/audio';
import { METERS, Q, barLength, type Meter } from './meters';
import { parseScore, type Bar } from './parse';

export interface Sound { t: number; dur: number; midi: number[]; vol: number } // giây
export interface Mark { t: number; id: number }                                  // lúc t thì nốt id sáng, -1 là tắt
export interface Timeline { sounds: Sound[]; marks: Mark[]; length: number }

/** Thứ tự ô nhịp thật sự phát, đã tính dấu nhắc lại. */
function playOrder(bars: Bar[]): Bar[] {
  const out: Bar[] = []; let from = 0;
  bars.forEach((b, i) => {
    if (b.start) from = i;
    out.push(b);
    if (b.end === ':|') { out.push(...bars.slice(from, i + 1)); from = i + 1; }
  });
  return out;
}

export function scoreTimeline(spec: ScoreSpec): Timeline {
  const sec = 60 / (spec.bpm ?? 90) / Q, meter = spec.time ? METERS[spec.time] : undefined;
  const sounds: Sound[] = [], marks: Mark[] = [];
  let t = 0, tied: Sound | null = null;
  playOrder(parseScore(spec)).forEach((bar, bi) => {
    if (spec.click && meter) {
      const lead = bi === 0 && bar.ticks < barLength(meter) ? barLength(meter) - bar.ticks : 0;
      meter.beats.forEach((s, i) => { const at = i * meter.unit - lead; if (at >= 0) sounds.push({ t: t + at * sec, dur: 0.07, midi: [s === 3 ? 100 : 93], vol: s === 3 ? 0.3 : s === 2 ? 0.16 : 0.1 }); });
    }
    let stretch = 0;
    for (const n of bar.notes) {
      const at = t + stretch + n.at * sec, long = n.fermata ? 1.8 : 1, dur = n.ticks * sec * long;
      marks.push({ t: at, id: n.id });
      if (n.pitches.length) {
        if (tied) tied.dur += dur;
        else { tied = { t: at, dur, midi: n.pitches.map(p => p.midi), vol: n.accent ? 0.5 : 0.32 }; sounds.push(tied); }
        if (!n.tie) tied = null;
      } else tied = null;
      stretch += dur - n.ticks * sec;
    }
    t += bar.ticks * sec + stretch;
  });
  return { sounds, marks, length: t };
}

/** Một ô nhịp mẫu: phách mạnh trầm và to, phách nhẹ cao và nhỏ. */
export function meterTimeline(m: Meter): Timeline {
  const sec = 60 / m.speed;
  return {
    sounds: m.beats.map((s, i) => ({ t: i * sec, dur: s === 3 ? 0.5 : 0.22, midi: s === 3 ? [48, 60] : s === 2 ? [55, 60] : [72], vol: s === 3 ? 0.42 : s === 2 ? 0.26 : 0.12 })),
    marks: m.beats.map((_, i) => ({ t: i * sec, id: i })), length: m.beats.length * sec,
  };
}

interface State { key: string; note: number }
const IDLE: State = { key: '', note: -1 };
let now = IDLE, bus: GainNode | null = null, timer = 0;
const subs = new Set<() => void>();
const set = (s: State) => { if (s.key !== now.key || s.note !== now.note) { now = s; subs.forEach(f => f()); } };

export function stopScore() {
  clearInterval(timer);
  if (bus) { const b = bus, c = audioCtx(); b.gain.setTargetAtTime(0, c.currentTime, 0.02); setTimeout(() => b.disconnect(), 200); bus = null; }
  set(IDLE);
}

/** Phát một đoạn; đang phát chính đoạn đó thì dừng. loop: lặp tới khi bấm dừng. */
export function toggleScore(key: string, tl: Timeline, loop = false) {
  const same = now.key === key;
  stopScore();
  if (same) return;
  const c = audioCtx(), out = bus = newBus();
  let start = c.currentTime + 0.08, ready = 0; // ready: số vòng đã hẹn giờ
  const queue = () => { for (const s of tl.sounds) for (const m of s.midi) playNote(m, start + ready * tl.length + s.t - c.currentTime, Math.max(0.06, s.dur * 1.05), out, s.vol / Math.sqrt(s.midi.length)); ready++; };
  queue(); set({ key, note: -1 });
  timer = window.setInterval(() => {
    let t = c.currentTime - start;
    if (loop && t > ready * tl.length - 0.4) queue();
    if (loop && t >= tl.length) { start += tl.length; ready--; t -= tl.length; }
    if (!loop && t > tl.length + 0.15) { stopScore(); return; }
    let id = -1;
    for (const m of tl.marks) if (m.t <= t + 0.01) id = m.id; else break;
    set({ key, note: id });
  }, 30);
}

const sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
/** Nốt đang kêu của đoạn `key`; null nếu đoạn này không phát. */
export const usePlaying = (key: string): number | null => useSyncExternalStore(sub, () => (now.key === key ? now.note : null));
