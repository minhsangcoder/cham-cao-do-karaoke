// Trình phát của Phòng thu: phát cùng lúc giọng đã chỉnh, giọng gốc và nhạc nền qua bàn mix (worklet.ts), đổi thông số nghe được ngay.
import { audioCtx } from '../../lib/audio';
import type { Chain } from './dsp/chain.ts';
import workletUrl from './worklet.ts?worker&url';

let ready: Promise<void> | null = null;
/** Nạp worklet.ts vào AudioContext dùng chung (một lần). */
export function loadWorklet(): Promise<void> {
  ready ??= audioCtx().audioWorklet.addModule(workletUrl).catch(e => { ready = null; throw e; });
  return ready;
}

type Slot = 'wet' | 'raw' | 'beat';
const INPUT: Record<Slot, number> = { wet: 0, raw: 1, beat: 2 };
interface Live { src: AudioBufferSourceNode; g: GainNode }

export class Player {
  at = 0;                    // giây giọng bắt đầu trên nhạc
  end = 0;                   // giây hết bài
  /** Giây bắt đầu của bài: âm khi giọng vào trước cả nhạc. */
  get begin() { return Math.min(0, this.at); }
  playing = false;
  meter = { peak: 0, squash: 0 };
  private subs = new Set<() => void>();
  private node: AudioWorkletNode | null = null; private chain: Chain | null = null;
  private bufs: Record<Slot, AudioBuffer | null> = { wet: null, raw: null, beat: null };
  private live: Partial<Record<Slot, Live>> = {};
  private pos = 0; private t0 = 0; // pos: giây của bài ở thời điểm t0 (đồng hồ của AudioContext)

  set(slot: Slot, b: AudioBuffer | null) { this.bufs[slot] = b; if (this.playing) this.start(slot); }
  /** Dời chỗ bắt đầu của giọng. */
  move(at: number) { this.at = at; if (this.playing) { this.start('wet'); this.start('raw'); } }
  mix(c: Chain) { this.chain = c; this.node?.port.postMessage(c); }

  /** Gọi f mỗi khung hình khi đang phát, và khi bấm phát, dừng, tua. */
  on = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  private emit() { this.subs.forEach(f => f()); }
  private loop = () => { if (!this.playing) return; if (this.time >= this.end - 0.02) { this.pause(); this.pos = this.end; } this.emit(); requestAnimationFrame(this.loop); };

  get time(): number {
    if (!this.playing) return this.pos;
    const c = audioCtx(); return Math.max(this.pos, Math.min(this.end, this.pos + c.currentTime - this.t0 - (c.outputLatency || 0)));
  }
  private async open() {
    if (this.node) return;
    await loadWorklet(); const n = new AudioWorkletNode(audioCtx(), 'phong-thu-mix', { numberOfInputs: 3, outputChannelCount: [2] });
    n.port.onmessage = e => { this.meter = e.data; }; n.connect(audioCtx().destination); this.node = n; if (this.chain) n.port.postMessage(this.chain);
  }
  async play() {
    if (this.playing) return;
    await this.open(); if (this.pos >= this.end - 0.05) this.pos = Math.max(this.begin, this.at - 1);
    this.t0 = audioCtx().currentTime + 0.05; this.playing = true; (Object.keys(INPUT) as Slot[]).forEach(s => this.start(s)); this.loop();
  }
  pause() { if (!this.playing) return; this.pos = this.time; this.playing = false; (Object.keys(INPUT) as Slot[]).forEach(s => this.stop(s)); this.emit(); }
  seek(t: number) {
    this.pos = Math.max(this.begin, Math.min(this.end, t));
    if (this.playing) { this.t0 = audioCtx().currentTime + 0.03; (Object.keys(INPUT) as Slot[]).forEach(s => this.start(s)); }
    this.emit();
  }

  private stop(s: Slot) {
    const v = this.live[s]; if (!v) return; delete this.live[s];
    const t = audioCtx().currentTime; v.g.gain.setValueAtTime(1, t); v.g.gain.linearRampToValueAtTime(0, t + 0.03); v.src.stop(t + 0.04);
  }
  /** Phát một lớp từ đúng chỗ đang nghe. Lớp cũ nhỏ dần, lớp mới to dần nên đổi giữa chừng không nghe lụp bụp. */
  private start(s: Slot) {
    this.stop(s); const b = this.bufs[s], c = audioCtx(); if (!b || !this.node) return;
    const when = Math.max(c.currentTime + 0.005, this.t0), now = this.pos + when - this.t0, off = now - (s === 'beat' ? 0 : this.at); if (off >= b.duration) return;
    const src = c.createBufferSource(), g = c.createGain(); src.buffer = b; src.connect(g); g.connect(this.node, 0, INPUT[s]);
    g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime(1, when + 0.03); src.start(when + Math.max(0, -off), Math.max(0, off)); this.live[s] = { src, g };
  }
}
