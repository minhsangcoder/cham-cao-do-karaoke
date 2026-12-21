// Mẫu tiếng có sẵn. Mỗi mẫu là một hàm tạo ngẫu nhiên trong khoảng hợp lý, nên mỗi lần bấm
// ra một biến thể khác nhau của cùng một kiểu tiếng (nhặt xu, nhảy, nổ...).
// Thêm mẫu mới: thêm một phần tử vào PRESETS, chỉ ghi những thông số khác DEFAULT.
import { DEFAULT, PARAMS, WAVES, normalize, type SfxParams, type Wave } from './params';

const r = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];
const chance = (p: number) => Math.random() < p;

export interface Preset { id: string; label: string; make: () => Partial<SfxParams> }

export const PRESETS: Preset[] = [
  {
    id: 'xu', label: 'Nhặt xu',
    make: () => ({
      wave: pick<Wave>(['square', 'square', 'saw', 'triangle']), duty: r(0.25, 0.5),
      freq: r(700, 1600), hold: r(0.03, 0.09), decay: r(0.12, 0.35), punch: r(0.3, 0.6),
      jump: pick([4, 5, 7, 12]), jumpAt: r(0.04, 0.09),
    }),
  },
  {
    id: 'nhay', label: 'Nhảy',
    make: () => ({
      wave: pick<Wave>(['square', 'square', 'triangle']), duty: r(0.2, 0.5),
      freq: r(180, 480), slide: r(1, 3.5), accel: chance(0.5) ? r(-6, 0) : 0,
      hold: r(0.04, 0.12), decay: r(0.08, 0.25), punch: r(0, 0.3),
      lowpass: chance(0.4) ? r(3000, 9000) : 20000,
    }),
  },
  {
    id: 'ban', label: 'Bắn / laser',
    make: () => ({
      wave: pick<Wave>(['square', 'saw', 'saw', 'sine']), duty: r(0.1, 0.5), dutySweep: r(-0.5, 0.5),
      freq: r(700, 2600), slide: r(-10, -3), accel: r(0, 8),
      hold: r(0.02, 0.1), decay: r(0.08, 0.3), punch: r(0.2, 0.7),
      highpass: chance(0.4) ? r(100, 600) : 0,
      vibDepth: chance(0.25) ? r(0.5, 2) : 0, vibRate: r(15, 35),
    }),
  },
  {
    id: 'no', label: 'Nổ',
    make: () => ({
      wave: chance(0.75) ? 'noise' : 'buzz',
      freq: r(40, 260), slide: r(-1.5, 0.2),
      hold: r(0.05, 0.3), decay: r(0.4, 1.3), punch: r(0.4, 0.9),
      lowpass: r(1500, 9000), lowSweep: r(-2.5, -0.3), resonance: r(0, 0.4),
      drive: r(0, 0.6), crush: chance(0.3) ? r(0.2, 0.6) : 0,
      echo: chance(0.3) ? r(0.08, 0.2) : 0, echoMix: r(0.2, 0.45),
    }),
  },
  {
    id: 'trung', label: 'Trúng đòn',
    make: () => ({
      wave: pick<Wave>(['noise', 'saw', 'square', 'buzz']), duty: r(0.2, 0.5),
      freq: r(120, 700), slide: r(-8, -2),
      hold: r(0, 0.05), decay: r(0.06, 0.22), punch: r(0.4, 1),
      highpass: chance(0.5) ? r(80, 400) : 0, drive: r(0, 0.5),
    }),
  },
  {
    id: 'manh', label: 'Tăng sức mạnh',
    make: () => ({
      wave: pick<Wave>(['square', 'triangle', 'saw']), duty: r(0.25, 0.5),
      freq: r(220, 600), slide: r(0.8, 3),
      hold: r(0.15, 0.4), decay: r(0.15, 0.4),
      repeat: chance(0.6) ? r(6, 14) : 0,
      vibDepth: chance(0.5) ? r(0.2, 1) : 0, vibRate: r(6, 16),
      jump: chance(0.4) ? pick([5, 7, 12]) : 0, jumpAt: r(0.03, 0.06),
    }),
  },
  {
    id: 'menu', label: 'Bấm menu',
    make: () => ({
      wave: pick<Wave>(['square', 'sine', 'triangle']), duty: r(0.25, 0.5),
      freq: r(400, 1400), hold: r(0.01, 0.05), decay: r(0.02, 0.08), punch: r(0, 0.3),
      highpass: chance(0.5) ? r(100, 400) : 0,
    }),
  },
  {
    id: 'thua', label: 'Thua / mất mạng',
    make: () => ({
      wave: pick<Wave>(['square', 'triangle', 'saw']), duty: r(0.3, 0.5),
      freq: r(300, 700), slide: r(-1.6, -0.6),
      hold: r(0.2, 0.5), decay: r(0.3, 0.7),
      vibDepth: r(0.3, 1.5), vibRate: r(5, 10),
      lowpass: chance(0.5) ? r(2000, 6000) : 20000,
    }),
  },
];

/** Tạo tiếng theo mẫu: bắt đầu từ DEFAULT để thông số thừa của tiếng trước không lẫn vào. */
export function fromPreset(pr: Preset): SfxParams {
  return normalize({ ...DEFAULT, ...pr.make() });
}

/** Hoàn toàn ngẫu nhiên, nhưng giữ độ dài và cao độ trong khoảng nghe được. */
export function randomSfx(): SfxParams {
  const p: Partial<SfxParams> = { wave: pick(WAVES).id };
  for (const s of PARAMS) p[s.key] = s.log ? s.min * Math.pow(s.max / s.min, Math.random()) : r(s.min, s.max);
  return normalize({
    ...p,
    attack: r(0, 0.1) * (chance(0.7) ? 0.1 : 1), hold: r(0, 0.3), decay: r(0.05, 0.6),
    freq: r(80, 2000), slide: chance(0.5) ? r(-4, 4) : 0, accel: chance(0.2) ? r(-6, 6) : 0,
    repeat: chance(0.25) ? p.repeat : 0, jumpAt: chance(0.3) ? r(0.03, 0.2) : 0,
    vibDepth: chance(0.3) ? r(0, 1.5) : 0, lowpass: chance(0.5) ? 20000 : p.lowpass,
    resonance: r(0, 0.5), highpass: chance(0.7) ? 0 : r(0, 600),
    drive: chance(0.3) ? r(0, 0.6) : 0, crush: chance(0.2) ? r(0, 0.6) : 0,
    echo: chance(0.15) ? r(0.05, 0.25) : 0, echoMix: r(0.1, 0.5), volume: DEFAULT.volume,
  });
}

/** Biến tấu nhẹ: xê dịch mỗi thông số một chút (khoảng 5% tầm của nó), giữ nguyên kiểu sóng. */
export function mutate(p: SfxParams, amount = 0.05): SfxParams {
  const out = { ...p };
  for (const s of PARAMS) {
    if (s.key === 'volume' || p[s.key] === DEFAULT[s.key] && chance(0.7)) continue;  // phần lớn thông số đang tắt thì để tắt
    out[s.key] = s.log
      ? p[s.key] * Math.pow(s.max / s.min, r(-amount, amount))
      : p[s.key] + (s.max - s.min) * r(-amount, amount);
  }
  return normalize(out);
}
