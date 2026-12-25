// Trình phát: cứ 25 ms lại nhìn trước một chút và hẹn giờ các nốt sắp tới, nên đang nghe mà sửa bài là nghe thấy ngay.
import { audioCtx } from '../../lib/audio.ts';
import { notesOf } from './arrange.ts';
import { loopKey, loopOf } from './file-rieng/bank.ts';
import { isLoop, pieces } from './file-rieng/clip.ts';
import { Mixer } from './mixer.ts';
import { partSteps, songParts, songSteps, stepSec, swung, type Note, type Song, type Track } from './song.ts';

/** doan: lặp một đoạn; bai: chạy hết bài rồi dừng. */
export type Mode = 'doan' | 'bai';
/** Đang ở đâu: lần thứ mấy trong thứ tự bài, bước thứ mấy trong đoạn đó, và bước tính từ đầu bài. */
export interface Place { at: number; step: number; abs: number }

export class Player {
  playing = false; mode: Mode = 'doan'; metro = false; /* gõ nhịp theo phách, chỉ nghe chứ không vào file xuất */ private at = 0; private mix: Mixer | null = null; private song: Song | null = null; private only: string[] | null = null;
  private t0 = 0; private s0 = 0; private next = 0; private rate = 0.125; private timer = 0; private subs = new Set<() => void>(); private frame = 0; private lim: DynamicsCompressorNode | null = null;
  private vox: AudioBuffer | null = null; private voxGain: GainNode | null = null; private voxVol = 1; private singing = new Set<AudioBufferSourceNode>(); private signs = new Map<string, string>();

  /** Bàn mix nối ra loa, có chặn đỉnh để không vỡ tiếng. */
  private mixer() {
    if (this.mix) return this.mix; const c = audioCtx(), lim = c.createDynamicsCompressor(); lim.threshold.value = -3; lim.ratio.value = 20; lim.attack.value = 0.002; lim.release.value = 0.12; lim.knee.value = 2; lim.connect(c.destination); this.lim = lim; return this.mix = new Mixer(c, lim);
  }
  get output() { this.mixer(); return this.lim!; }
  on(f: () => void) { this.subs.add(f); return () => { this.subs.delete(f); }; }
  private tell() { this.subs.forEach(f => f()); }

  /** Khoác thêm lớp chỉ để nghe (giọng dẫn) lên bài trước khi phát, không đụng tới bài đang sửa. */
  dress: (s: Song) => Song = s => s;
  /** Đổi bài đang phát (sau mỗi lần sửa). Đổi tốc độ thì chạy tiếp từ đúng chỗ đang nghe. */
  set(raw: Song, at: number, only: string[] | null = null) {
    const s = this.dress(raw);
    const r = stepSec(s); if (this.playing && r !== this.rate) { const c = audioCtx().currentTime; this.s0 = this.now(); this.t0 = c; this.next = Math.max(this.next, this.s0); this.quiet(); }
    this.rate = r; if (this.playing && this.mode === 'doan' && at !== this.at) { this.song = s; this.at = at; this.jump(0); }
    this.song = s; this.at = at; this.only = only; if (this.mix) this.mix.set(s, only); if (this.playing) this.resync(); else this.tell();
  }
  private now() { return this.playing ? Math.max(this.s0, this.s0 + (audioCtx().currentTime - this.t0) / this.rate) : this.s0; }
  private total() { const s = this.song!; return this.mode === 'bai' ? songSteps(s) : partSteps(s, songParts(s)[this.at] ?? s.parts[0]); }

  place(): Place {
    const s = this.song; if (!s) return { at: 0, step: 0, abs: 0 }; const parts = songParts(s); let abs = this.now();
    if (this.mode === 'doan') { const n = this.total(), step = abs % n; return { at: this.at, step, abs: parts.slice(0, this.at).reduce((a, p) => a + partSteps(s, p), 0) + step }; }
    const all = abs = Math.min(abs, this.total() - 0.001); for (let i = 0; i < parts.length; i++) { const n = partSteps(s, parts[i]); if (abs < n || i === parts.length - 1) return { at: i, step: abs, abs: all }; abs -= n; } return { at: 0, step: 0, abs: 0 };
  }

  play(mode: Mode, from = 0) {
    if (!this.song) return; this.stop(); const c = audioCtx(), m = this.mixer(); m.set(this.song, this.only);
    this.mode = mode; this.s0 = from; this.next = from; this.rate = stepSec(this.song); this.t0 = c.currentTime + 0.08; this.playing = true; if (this.song.vinyl) m.startVinyl(this.t0);
    this.sing(from, this.t0); this.signs.clear(); this.song.tracks.forEach(t => { if (isLoop(t)) { this.signs.set(t.id, this.sign(t)); this.cover(t, from); } });
    this.tick(); this.timer = window.setInterval(() => this.tick(), 25); const loop = () => { if (!this.playing) return; this.tell(); this.frame = requestAnimationFrame(loop); }; loop();
  }
  /** Nhảy tới bước `step` (của đoạn hoặc của cả bài, tùy chế độ). */
  jump(step: number) { if (this.playing) this.play(this.mode, step); else { this.s0 = step; this.tell(); } }
  stop() { if (!this.playing) return; const p = this.now(); this.playing = false; clearInterval(this.timer); this.quiet(); cancelAnimationFrame(this.frame); this.mix?.hush(); this.s0 = this.mode === 'bai' ? p : p % this.total(); this.tell(); }

  // Giọng hát chạy cùng beat (giong-hat/). buf dài bằng cả bài, đã khớp với tốc độ hiện tại
  setVoice(buf: AudioBuffer | null) { this.quiet(); this.vox = buf; if (buf && this.playing) { const t = audioCtx().currentTime + 0.05; this.sing(this.s0 + (t - this.t0) / this.rate, t); } }
  voiceGain(v: number) { this.voxVol = v; this.voxGain?.gain.setTargetAtTime(v, audioCtx().currentTime, 0.02); }
  private quiet() { this.singing.forEach(s => { s.onended = null; s.stop(); s.disconnect(); }); this.singing.clear(); }
  /** Hát từ bước `step` (của đoạn hoặc của cả bài) vào lúc `when`, tới hết đoạn hoặc hết bài. */
  private sing(step: number, when: number) {
    const s = this.song; if (!this.vox || !s) return; const c = audioCtx(); this.mixer(); if (!this.voxGain) { this.voxGain = c.createGain(); this.voxGain.gain.value = this.voxVol; this.voxGain.connect(this.lim!); }
    const end = this.total(), own = this.mode === 'doan', p = own ? step % end : step, from = own ? songParts(s).slice(0, this.at).reduce((a, x) => a + partSteps(s, x), 0) : 0, late = Math.max(0, c.currentTime - when), at = (from + p) * this.rate + late, len = (end - p) * this.rate - late; if (len <= 0.02 || at >= this.vox.duration) return;
    const src = c.createBufferSource(), g = c.createGain(), t = when + late; src.buffer = this.vox; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.008); g.gain.setValueAtTime(1, t + Math.max(0.008, len - 0.008)); g.gain.linearRampToValueAtTime(0, t + len);
    src.connect(g).connect(this.voxGain); src.start(t, at, len); this.singing.add(src); src.onended = () => { this.singing.delete(src); g.disconnect(); };
  }

  // File lặp của người dùng (file-rieng/): mỗi khúc dài cả vòng nên bắt đầu giữa chừng hoặc sửa bài thì phải phát tiếp từ đúng chỗ
  private sign(t: Track) { return [this.rate, loopKey(this.song!, t), !!loopOf(this.song!, t), JSON.stringify(pieces(this.song!, t, this.mode, this.at))].join('|'); }
  private loop(t: Track, p: { d: number; skip: number; more: boolean }, step: number, into = 0) { const buf = loopOf(this.song!, t); if (buf) this.mix!.loop(t.id, buf, this.t0 + (step + into - this.s0) * this.rate, (p.skip + into) * this.rate, (p.d - into) * this.rate, p.more); }
  /** Phát mọi khúc đáng lẽ đang kêu ở bước `now`, và các khúc đã hẹn trước (tới this.next). */
  private cover(t: Track, now: number) {
    const end = this.total(), own = this.mode === 'doan', list = pieces(this.song!, t, this.mode, this.at);
    for (let k = own ? Math.floor(now / end) * end : 0; k <= now || k < this.next; k += end) { for (const p of list) { const a = k + p.t; if (a < now ? now < a + p.d : a < this.next) this.loop(t, p, a, Math.max(0, now - a)); } if (!own) break; }
  }
  private resync() {
    const s = this.song!, now = this.now() + 0.03 / this.rate; for (const id of this.signs.keys()) if (!s.tracks.some(t => t.id === id && isLoop(t))) { this.mix!.cutLoops(id); this.signs.delete(id); }
    for (const t of s.tracks) if (isLoop(t)) { const sign = this.sign(t); if (this.signs.get(t.id) === sign) continue; this.signs.set(t.id, sign); this.mix!.cutLoops(t.id); this.cover(t, now); }
  }

  private tick() {
    const s = this.song!, c = audioCtx(), end = this.total(), ahead = document.hidden ? 1.6 : 0.14, until = (c.currentTime + ahead - this.t0) / this.rate + this.s0;
    if (this.mode === 'bai' && this.now() >= end) { this.stop(); this.s0 = 0; this.tell(); return; }
    while (this.next < until) {
      const a = this.next, k = this.mode === 'doan' ? Math.floor(a / end) * end : 0; if (this.mode === 'bai' && a >= end) break;
      if (this.mode === 'doan' && a === k && a > this.s0) this.sing(a, this.t0 + (a - this.s0) * this.rate); // vòng lặp mới: giọng hát lại từ đầu đoạn
      const b = Math.min(until, this.mode === 'doan' ? k + end : end); this.span(s, a - k, b - k, k); if (this.metro) this.clicks(s, a, b); this.next = b;
    }
  }
  /** Hẹn giờ mọi nốt có bước nằm trong [a, b). base: bước bắt đầu của vòng lặp này. */
  private span(s: Song, a: number, b: number, base: number) {
    for (const t of s.tracks) if (isLoop(t)) for (const p of pieces(s, t, this.mode, this.at)) if (p.t >= a && p.t < b) this.loop(t, p, base + p.t);
    const parts = songParts(s); let start = 0;
    parts.forEach((p, i) => {
      const n = partSteps(s, p), off = this.mode === 'bai' ? start : i === this.at ? 0 : -1; start += n; if (off < 0 || off >= b || off + n <= a) return;
      for (const t of s.tracks) for (const x of notesOf(s, p, t)) { const at = x[0] + off; if (at >= b) break; if (at >= a) this.mix!.play(s, t, x, Math.max(audioCtx().currentTime, this.t0 + (base + off + swung(x[0], s) - this.s0) * this.rate), x[1] * this.rate); }
    });
  }
  private clicks(s: Song, a: number, b: number) {
    const beat = s.spb / 4, c = audioCtx(); for (let t = Math.ceil(a / beat) * beat; t < b; t += beat) {
      const at = Math.max(c.currentTime, this.t0 + (t - this.s0) * this.rate), o = c.createOscillator(), g = c.createGain(); o.frequency.value = t % s.spb ? 1100 : 1650; g.gain.setValueAtTime(t % s.spb ? 0.18 : 0.3, at); g.gain.exponentialRampToValueAtTime(0.001, at + 0.05);
      o.connect(g).connect(this.lim!); o.start(at); o.stop(at + 0.06); o.onended = () => g.disconnect();
    }
  }
  /** Bước người nghe đang nghe thấy, đã trừ độ trễ của loa. Dùng để ghi nốt đúng lúc bấm. */
  heard() { const c = audioCtx(), n = this.total(); return (((this.now() - (c.outputLatency || c.baseLatency || 0) / this.rate) % n) + n) % n; }
  /** Nghe thử một nốt ngay lúc bấm. */
  tap(raw: Song, t: Track, n: Note) { const s = this.dress(raw), m = this.mixer(); this.song = s; m.set(s, this.playing ? this.only : [t.id]); m.play(s, t, n, audioCtx().currentTime + 0.005, Math.max(0.18, n[1] * stepSec(s))); }
}
