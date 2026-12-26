// Bộ não của Phòng thu: giữ giọng, nhạc nền và mọi lựa chọn, gọi phần tính nặng (bridge.ts) rồi đưa kết quả sang trình phát (player.ts).
// Nằm ngoài React nên chuyển sang mục khác rồi quay lại vẫn còn bài đang làm.
import { MODEL } from '../../lib/f0';
import { separate } from '../../lib/tach/separate';
import { Dsp } from './bridge.ts';
import type { Pins } from './dsp/pipeline.ts';
import { Player } from './player.ts';
import { DEFAULTS, FLAT_LEVELS, toChain, type Levels, type Settings } from './settings.ts';
import { channels, hasPicture, mono, peaks, pickWindows, readFile, resample, slice, SR, toBuffer } from './sound.ts';
import type { Processed, VoiceInfo } from './worker.ts';

export interface Voice { name: string; x: Float32Array; dur: number; wave: Float32Array; info: VoiceInfo; video: File | null; ai: boolean }
export interface Beat { name: string; buf: AudioBuffer; dur: number; wave: Float32Array; ai: boolean }
/** how: biết chỗ giọng vào nhạc nhờ đâu (tu: tự căn, thu: thu trên beat, tay: người dùng đặt, chua: chưa biết). */
export interface State {
  voice: Voice | null; beat: Beat | null; at: number; how: 'tu' | 'thu' | 'tay' | 'chua';
  s: Settings; pins: Pins; out: Omit<Processed, 'wet'> | null; lv: Levels;
  work: { text: string; p: number } | null; busy: boolean; err: string; raw: boolean; solo: boolean;
}
type Step = (text: string, p?: number) => void;
const EMPTY: State = { voice: null, beat: null, at: 0, how: 'chua', s: DEFAULTS, pins: {}, out: null, lv: FLAT_LEVELS, work: null, busy: false, err: '', raw: false, solo: false };

export class Studio {
  state = EMPTY;
  readonly player = new Player();
  readonly dsp = new Dsp();
  private subs = new Set<() => void>(); private line = Promise.resolve(); private running = false; private done = { wet: '', bal: '' }; private gen = 0; private timer = 0;

  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  get = () => this.state;
  set(p: Partial<State>) { this.state = { ...this.state, ...p }; this.subs.forEach(f => f()); }

  /** Chạy một việc dài có thanh tiến trình, lỗi thì báo lên trang. Bấm việc khác khi việc trước chưa xong thì xếp hàng. */
  private task(text: string, f: (step: Step) => Promise<void>): Promise<void> {
    return this.line = this.line.then(async () => {
      this.set({ work: { text, p: 0 }, err: '' });
      try { await f((t, p = 0) => this.set({ work: { text: t, p } })); } catch (e) { this.set({ err: (e as Error).message || String(e) }); }
      this.set({ work: null });
    });
  }

  // Nguồn: giọng và nhạc nền
  loadVoice = (file: File, on?: { name: string; at: number }) => this.task('Đang đọc file giọng', async step => {
    const b = await readFile(file, step); await this.hear(mono(b), { name: file.name, video: await hasPicture(file) ? file : null }, on && on.name === this.state.beat?.name ? on.at : null, step);
  });
  putRecording = (x: Float32Array, sr: number, at: number | null, name: string) => this.task('Đang chuẩn bị bản thu', async step => { await this.hear(await resample(x, sr), { name, video: null }, at, step); });
  loadBeat = (file: File) => this.task('Đang đọc nhạc nền', async step => {
    const buf = await readFile(file, step); await this.putBeat({ name: file.name, buf, dur: buf.duration, wave: peaks(channels(buf)[0]), ai: false });
    if (this.state.voice) { await this.fit(null, step); await this.refresh(step); }
  });
  dropBeat = async () => { await this.dsp.call('beat', { x: null }); this.player.set('beat', null); this.set({ beat: null, at: 0, how: 'chua' }); this.sync(); this.reset(); void this.refresh(); };

  private async putBeat(beat: Beat) { this.player.pause(); this.player.set('beat', beat.buf); this.set({ beat }); this.sync(); this.reset(); const x = mono(beat.buf); await this.dsp.call('beat', { x }, [x.buffer]); }
  /** Nghe giọng một lượt, chọn mức giảm ồn hợp với bản thu, rồi xử lý. at null: tự căn với nhạc. */
  private async hear(x: Float32Array, v: { name: string; video: File | null; ai?: boolean }, at: number | null, step: Step) {
    if (x.length < SR) throw new Error('Bản thu ngắn quá, cần ít nhất 1 giây.');
    this.player.pause(); const copy = x.slice(), info = await this.dsp.call('voice', { x: copy, model: MODEL() }, [copy.buffer], p => step('Đang nghe giọng của bạn', p));
    if (!info.notes.length) throw new Error('Không nghe thấy tiếng hát trong bản này. Thử file khác hoặc thu to hơn.');
    this.reset(); const raw = toBuffer(x); this.player.set('raw', raw); this.player.set('wet', null);
    const noise = info.snr > 45 ? 15 : info.snr > 35 ? 35 : info.snr > 25 ? 55 : 70, { s } = this.state;
    this.set({ voice: { ...v, ai: !!v.ai, x: raw.getChannelData(0), dur: x.length / SR, wave: peaks(x), info }, pins: {}, out: null, s: { ...s, clean: { ...s.clean, noise: v.ai ? 0 : noise } }, ...(at == null ? {} : { at, how: 'thu' as const }) });
    if (at == null || this.state.beat) await this.fit(at, step);
    this.sync(); this.player.seek(this.state.at - 1); await this.refresh(step);
  }
  /** Dò chỗ giọng khớp nhạc. hint: chỗ đã biết khoảng chừng (thu ngay trên beat). */
  private async fit(hint: number | null, step?: Step, tol = 0.4) {
    if (!this.state.beat) { this.set({ at: 0, how: 'chua' }); return; }
    step?.('Đang căn giọng khớp với nhạc', 0); const r = await this.dsp.call('align', { hint }, [], p => step?.('Đang căn giọng khớp với nhạc', p));
    if (r && (hint == null || Math.abs(r.at - hint) < tol)) this.set({ at: r.at, how: 'tu' }); else if (hint == null) this.set({ at: 0, how: 'chua' });
    this.sync();
  }
  autoFit = () => this.task('Đang căn giọng khớp với nhạc', async step => { const { at, how } = this.state; if (how !== 'chua') await this.fit(at, step, 2.5); if (how === 'chua' || this.state.how !== 'tu') await this.fit(null, step); if (this.state.how === 'chua') this.set({ at, how, err: 'Chưa tự căn được, vì bản thu không lọt chút tiếng nhạc nào. Hãy kéo khối giọng hoặc nhập phút vào hát.' }); this.sync(); await this.refresh(step); });
  /** Người dùng dời giọng. */
  moveTo(at: number) { const { voice, beat } = this.state; if (!voice || !beat) return; this.set({ at: Math.max(1 - voice.dur, Math.min(beat.dur - 1, at)), how: 'tay' }); this.sync(); this.later(400); }

  // AI htdemucs: chỉ giữ giọng trong bản thu, hoặc bỏ giọng ca sĩ khỏi bài nhạc
  isolateVoice = () => this.task('Đang chuẩn bị AI', async step => {
    const { voice: v, at, how } = this.state; if (!v) return; const y = await resample(v.x, SR, 44100), { vocals } = await separate(y.slice(), y.slice(), step);
    await this.hear((await resample(vocals!, 44100)).slice(0, v.x.length), { name: v.name, video: v.video, ai: true }, at, step); this.set({ how });
  });
  removeSinger = () => this.task('Đang chuẩn bị AI', async step => {
    const { beat: b } = this.state; if (!b) return; const [l, r] = await Promise.all(channels(b.buf).map(c => resample(c.slice(), SR, 44100))), out = await separate(l.slice(), r.slice(), step, false, true);
    const buf = toBuffer(...await Promise.all([out.restL!, out.restR!].map(c => resample(c, 44100)))); await this.putBeat({ ...b, buf, wave: peaks(channels(buf)[0]), ai: true }); if (this.state.voice) await this.refresh(step);
  });

  // Lựa chọn
  edit(f: (s: Settings) => Settings) { this.set({ s: f(this.state.s) }); this.push(); this.later(250); }
  pin(i: number, v: number | 'giu' | null) { const pins = { ...this.state.pins }; if (v == null) delete pins[i]; else pins[i] = v; this.set({ pins }); this.later(120); }
  unpin() { this.set({ pins: {} }); this.later(50); }
  async play() { try { await this.player.play(); } catch { this.set({ err: 'Trình duyệt này chưa nghe thử được. Hãy cập nhật trình duyệt rồi mở lại trang.' }); } }
  listen(v: { raw?: boolean; solo?: boolean }) { this.set(v); this.push(); }

  /** Đưa thông số hiện tại vào bàn mix đang phát. */
  private push() { const { s, out, lv, raw, solo, voice } = this.state; if (voice) this.player.mix(toChain(s, voice.info.tone, out?.bpm ?? null, lv, { raw, solo })); }
  private sync() { const { voice, beat, at } = this.state; this.player.end = Math.max(beat?.dur ?? 0, voice ? at + voice.dur : 0); this.player.move(at); }
  /** Đổi giọng hoặc nhạc: bỏ mọi kết quả cũ, kể cả phần đang tính dở. */
  private reset() { this.done = { wet: '', bal: '' }; this.gen++; }
  private later(ms: number) { clearTimeout(this.timer); this.timer = window.setTimeout(() => void this.refresh(), ms); }

  /** Tính lại phần cần tính. Đang tính mà người dùng đổi tiếp thì tính thêm lượt nữa với lựa chọn mới nhất. */
  private async refresh(step?: Step) {
    if (this.running) return; this.running = true;
    try {
      for (;;) {
        const { voice, beat, s, pins, at } = this.state, { gen } = this; if (!voice) break;
        const clean = s.clean.on ? { noise: s.clean.noise, click: s.clean.click, breath: s.clean.breath } : null, wet = JSON.stringify([clean, s.tune, pins, beat ? Math.round(at * 10) : 0]), bal = JSON.stringify([wet, s.mix, s.master, Math.round(at)]);
        if (wet !== this.done.wet) {
          this.set({ busy: true }); const { wet: y, ...out } = await this.dsp.call('process', { at, clean, tune: s.tune, pins }, [], p => step?.('Đang chỉnh giọng', p)); if (gen !== this.gen) continue;
          this.player.set('wet', toBuffer(y)); this.done.wet = wet; this.set({ out });
        } else if (bal !== this.done.bal) {
          this.set({ busy: true }); const wins = pickWindows(voice.info.notes, voice.x.length), n = 3 * SR, bs = beat && channels(beat.buf).map(c => { const o = new Float32Array(wins.length * n); wins.forEach((w, i) => o.set(slice(c, w + Math.round(at * SR), n), i * n)); return o; });
          const lv = await this.dsp.call('balance', { s, wins, bl: bs?.[0] ?? null, br: bs?.[1] ?? null }); if (gen !== this.gen) continue; this.done.bal = bal; this.set({ lv }); this.push();
        } else break;
      }
    } catch (e) { this.set({ err: 'Chưa xử lý được: ' + ((e as Error).message || e) }); this.reset(); }
    this.running = false; this.set({ busy: false });
  }
}
