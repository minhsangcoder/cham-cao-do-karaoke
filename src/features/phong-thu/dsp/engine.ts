// Bàn mix: giọng (EQ, nén, giảm chói, vang, nhại, hát đôi) + nhạc nền (nhường giọng) → master (sáng tối, dán, rộng, chặn đỉnh).
// Cùng một lớp này chạy khi nghe thử (worklet.ts) và khi xuất file (worker.ts), nên file tải về giống hệt lúc nghe.
import { Biquad, coef } from '../../../lib/dsp/biquad.ts';
import { NEUTRAL, type Chain } from './chain.ts';
import { Comp, DeEsser, Limiter } from '../../../lib/dsp/dynamics.ts';
import { Doubler, Echo, Reverb } from './space.ts';

const M = 64; // xử lý từng khối 64 mẫu
const RAMP = ['bypass', 'solo', 'rawGain', 'voiceGain', 'drive', 'double', 'reverb', 'echo', 'level', 'beat', 'duck', 'width', 'out'] as const;
type Ramp = typeof RAMP[number];
type Src = ArrayLike<number> | null;
const buf = () => new Float64Array(M);

export class Engine {
  readonly latency: number; // số mẫu ra trễ hơn vào (do chặn đỉnh nhìn trước)
  peak = 0;                 // đỉnh ra từ lần đọc trước, để vẽ đồng hồ
  private sr: number; private p: Chain = NEUTRAL; private from: Record<Ramp, number>; private to: Record<Ramp, number>; private k: number;
  private eq = Array.from({ length: 7 }, () => new Biquad()); private de: DeEsser; private slow: Comp; private fast: Comp; private makeup = 1; private rv: Reverb; private ec: Echo; private db: Doubler;
  private band: [Biquad, Biquad]; private bus: Comp; private tilt = Array.from({ length: 4 }, () => new Biquad()); private side: Biquad; private lim: Limiter; private e = 0; private up: number; private down: number;
  private x = buf(); private l = buf(); private r = buf(); private ml = buf(); private mr = buf(); private env = buf(); private t = buf(); private u = buf(); private dl = buf(); private dr = buf();

  constructor(sr: number, p: Chain = NEUTRAL) {
    this.sr = sr; this.k = 1 - Math.exp(-M / (sr * 0.02)); this.de = new DeEsser(sr); this.slow = new Comp(sr, 60); this.fast = new Comp(sr, 4); this.rv = new Reverb(sr); this.ec = new Echo(sr); this.db = new Doubler(sr);
    const c = coef('bp', 2300, sr, 0.55); this.band = [new Biquad(c), new Biquad(c)]; this.bus = new Comp(sr, 12); this.side = new Biquad(coef('hp', 160, sr, 0.5)); this.lim = new Limiter(sr); this.latency = this.lim.delay;
    this.up = 1 - Math.exp(-1 / (sr * 0.02)); this.down = 1 - Math.exp(-1 / (sr * 0.22));
    this.from = Object.fromEntries(RAMP.map(s => [s, p[s]])) as Record<Ramp, number>; this.to = { ...this.from }; this.set(p);
  }
  /** Mức chặn đỉnh lớn nhất (dB) từ lần hỏi trước. */
  squash() { const v = -20 * Math.log10(this.lim.low); this.lim.low = 1; return v; }

  set(p: Chain) {
    this.p = p; const { sr } = this;
    [coef('hp', p.hp, sr, 0.54), coef('hp', p.hp, sr, 1.31), coef('low', 180, sr, 0.7, p.body), coef('peak', 380, sr, 0.9, p.mud), coef('peak', 3500, sr, 0.7, p.pres), coef('high', 10000, sr, 0.7, p.air), coef('lp', p.lp, sr)].forEach((c, i) => { this.eq[i].c = c; });
    // Giọng vào ở khoảng -20 LUFS: tầng chậm giữ câu to câu nhỏ đều nhau, tầng nhanh giữ từng chữ
    this.slow.set(-21 - 3 * p.comp, 1 + 1.6 * p.comp, 35, 420, sr, 10); this.fast.set(-17 - 7 * p.comp, 1 + 3.2 * p.comp, 6, 90, sr); this.makeup = Math.pow(10, 6.2 * p.comp / 20);
    this.rv.set(p.room, p.pre, p.damp); this.ec.set(p.echoTime, p.echoFb); this.bus.set(-19 - 5 * p.glue, 1 + 1.4 * p.glue, 22, 160, sr, 10);
    const lo = coef('low', 220, sr, 0.6, -0.6 * p.tilt), hi = coef('high', 4200, sr, 0.6, p.tilt); this.tilt[0].c = this.tilt[1].c = lo; this.tilt[2].c = this.tilt[3].c = hi;
  }

  /** voice: giọng đã xử lý, raw: giọng gốc, bl/br: nhạc nền. Ghi kết quả vào ol, or. */
  process(voice: Src, raw: Src, bl: Src, br: Src, ol: Float32Array, or: Float32Array, n = ol.length) {
    for (let o = 0; o < n; o += M) {
      const m = Math.min(M, n - o);
      for (const s of RAMP) { this.from[s] = this.to[s]; this.to[s] += (this.p[s] - this.to[s]) * this.k; } // kéo thanh trượt không nghe lụp bụp
      this.voice(voice, o, m); this.mix(bl, br, o, m); this.master(raw, o, m);
      const { l, r } = this; let top = this.peak;
      for (let i = 0; i < m; i++) { ol[o + i] = l[i]; or[o + i] = r[i]; const a = Math.max(Math.abs(l[i]), Math.abs(r[i])); if (a > top) top = a; }
      this.peak = top;
    }
  }

  /** Nhân mảng với hệ số đang trượt từ giá trị cũ sang mới. */
  private gain(d: Float64Array, s: Src, o: number, m: number, key: Ramp) { const a = this.from[key], k = (this.to[key] - a) / m; if (!s) d.fill(0, 0, m); else for (let i = 0; i < m; i++) d[i] = s[o + i] * (a + k * i); }

  private voice(voice: Src, o: number, m: number) {
    const { p, x, l, r, env, t, to } = this;
    this.gain(x, voice, o, m, 'voiceGain'); for (let q = 0; q < (p.lp < 19000 ? 7 : 6); q++) this.eq[q].block(x, m);
    if (p.deess > 0) this.de.block(x, m, p.deess);
    if (p.comp > 0) { this.slow.block(x, null, m, 1); this.fast.block(x, null, m, this.makeup); }
    if (to.drive > 0.001) { const d = to.drive, g = 1 + 7 * d, k = 1.25 * d / Math.sqrt(g); for (let i = 0; i < m; i++) x[i] = x[i] * (1 - d) + k * Math.tanh(x[i] * g); }
    this.gain(x, x, 0, m, 'level');
    let e = this.e; const { up, down } = this; for (let i = 0; i < m; i++) { const a = Math.abs(x[i]); e += (a - e) * (a > e ? up : down); env[i] = e; l[i] = r[i] = t[i] = x[i]; } this.e = e;
    if (to.double > 0.001) this.db.block(x, l, r, m, 0.62 * to.double);
    if (to.echo > 0.001) this.ec.block(x, env, l, r, t, m, to.echo);
    if (to.reverb > 0.001) this.rv.block(t, l, r, m, to.reverb);
  }

  /** Nhạc nền: đang hát thì hạ dải 1–5 kHz (chỗ nghe rõ lời) và hạ nhẹ toàn bộ. */
  private mix(bl: Src, br: Src, o: number, m: number) {
    const { l, r, ml, mr, t, u, env, dl, dr } = this, s = 1 - this.to.solo; if (!bl || !br) { dl.fill(0); dr.fill(0); return; }
    this.gain(ml, bl, o, m, 'beat'); this.gain(mr, br, o, m, 'beat'); dl.set(ml); dr.set(mr);
    if (this.to.duck > 0.01) {
      t.set(ml); u.set(mr); this.band[0].block(t, m); this.band[1].block(u, m);
      const on = Math.min(1, env[m - 1] * 9), cut = 1 - Math.pow(10, -this.to.duck * on / 20), all = Math.pow(10, -0.25 * this.to.duck * on / 20);
      for (let i = 0; i < m; i++) { ml[i] = (ml[i] - cut * t[i]) * all; mr[i] = (mr[i] - cut * u[i]) * all; }
    }
    for (let i = 0; i < m; i++) { l[i] += ml[i] * s; r[i] += mr[i] * s; }
  }

  private master(raw: Src, o: number, m: number) {
    const { p, l, r, t, dl, dr, tilt, to } = this;
    if (p.tilt) { tilt[0].block(l, m); tilt[2].block(l, m); tilt[1].block(r, m); tilt[3].block(r, m); }
    if (p.glue > 0) this.bus.block(l, r, m, 1 + 0.22 * p.glue);
    if (Math.abs(to.width - 1) > 0.001) { for (let i = 0; i < m; i++) t[i] = 0.5 * (l[i] - r[i]); this.side.block(t, m); const w = to.width - 1; for (let i = 0; i < m; i++) { l[i] += w * t[i]; r[i] -= w * t[i]; } }
    if (to.bypass > 0.001) { const b = to.bypass, s = 1 - to.solo; this.gain(t, raw, o, m, 'rawGain'); for (let i = 0; i < m; i++) { l[i] = l[i] * (1 - b) + b * (t[i] + dl[i] * s); r[i] = r[i] * (1 - b) + b * (t[i] + dr[i] * s); } }
    this.gain(l, l, 0, m, 'out'); this.gain(r, r, 0, m, 'out'); this.lim.block(l, r, m, p.ceiling);
  }
}
