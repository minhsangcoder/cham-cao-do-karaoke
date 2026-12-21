// Bộ thông số của một tiếng SFX. Mỗi thông số khai báo một lần ở PARAMS: giao diện (thanh trượt),
// biến tấu ngẫu nhiên và giới hạn giá trị đều đọc từ đây, nên thêm thông số mới chỉ cần thêm một dòng
// rồi dùng nó trong synth.ts.

export type Wave = 'square' | 'saw' | 'triangle' | 'sine' | 'noise' | 'buzz' | 'bell' | 'pluck';

export const WAVES: { id: Wave; label: string }[] = [
  { id: 'square', label: 'Vuông' },
  { id: 'saw', label: 'Răng cưa' },
  { id: 'triangle', label: 'Tam giác' },
  { id: 'sine', label: 'Sin' },
  { id: 'noise', label: 'Nhiễu' },
  { id: 'buzz', label: 'Nhiễu 8-bit' },
  { id: 'bell', label: 'Chuông' },
  { id: 'pluck', label: 'Mộc cầm' },
];

export interface SfxParams {
  wave: Wave;
  attack: number; hold: number; decay: number; punch: number;          // bao âm (giây, punch 0–1)
  freq: number; slide: number; accel: number;                          // cao độ (Hz, quãng tám/giây, quãng tám/giây²)
  jump: number; jumpAt: number;                                        // nhảy cao độ (nửa cung, giây)
  vibDepth: number; vibRate: number; repeat: number;                   // rung (nửa cung, Hz), lặp lại (lần/giây)
  duty: number; dutySweep: number;                                     // độ rộng xung của sóng vuông
  lowpass: number; lowSweep: number; resonance: number; highpass: number; // bộ lọc
  drive: number; crush: number; echo: number; echoMix: number;        // hiệu ứng
  volume: number;
}

export type NumKey = Exclude<keyof SfxParams, 'wave'>;
export type Group = 'env' | 'pitch' | 'mod' | 'filter' | 'fx';

export interface ParamSpec {
  key: NumKey;
  label: string;
  group: Group;
  min: number; max: number; step: number;
  unit?: string;
  log?: boolean;     // thanh trượt chia theo log (tần số)
  hint: string;      // giải thích ngắn hiện khi rê chuột
}

export const GROUPS: { id: Group; label: string }[] = [
  { id: 'env', label: 'Độ dài và độ to (bao âm)' },
  { id: 'pitch', label: 'Cao độ' },
  { id: 'mod', label: 'Rung, lặp và độ rộng xung' },
  { id: 'filter', label: 'Bộ lọc' },
  { id: 'fx', label: 'Hiệu ứng' },
];

export const PARAMS: ParamSpec[] = [
  { key: 'attack', label: 'Vào tiếng', group: 'env', min: 0, max: 1, step: 0.005, unit: 's', hint: 'Thời gian tiếng to dần từ im lặng.' },
  { key: 'hold', label: 'Giữ', group: 'env', min: 0, max: 1.5, step: 0.005, unit: 's', hint: 'Thời gian tiếng giữ ở mức to nhất.' },
  { key: 'decay', label: 'Tắt dần', group: 'env', min: 0, max: 2, step: 0.005, unit: 's', hint: 'Thời gian tiếng nhỏ dần về im lặng.' },
  { key: 'punch', label: 'Lực đầu', group: 'env', min: 0, max: 1, step: 0.01, hint: 'Làm đoạn đầu to và gắt hơn, nghe "chắc" hơn.' },
  { key: 'volume', label: 'Âm lượng', group: 'env', min: 0, max: 1, step: 0.01, hint: 'Độ to của file xuất ra.' },

  { key: 'freq', label: 'Tần số đầu', group: 'pitch', min: 30, max: 4000, step: 1, unit: 'Hz', log: true, hint: 'Cao độ lúc bắt đầu. Nhỏ là trầm, lớn là cao.' },
  { key: 'slide', label: 'Trượt', group: 'pitch', min: -10, max: 10, step: 0.05, unit: 'qt/s', hint: 'Cao độ đi lên (dương) hay đi xuống (âm), tính bằng quãng tám mỗi giây.' },
  { key: 'accel', label: 'Tăng tốc trượt', group: 'pitch', min: -30, max: 30, step: 0.1, hint: 'Làm độ trượt nhanh dần hoặc chậm dần.' },
  { key: 'jump', label: 'Nhảy nốt', group: 'pitch', min: -24, max: 24, step: 1, unit: 'nc', hint: 'Đổi cao độ đột ngột (tính bằng nửa cung), như tiếng nhặt xu "ting ting".' },
  { key: 'jumpAt', label: 'Lúc nhảy', group: 'pitch', min: 0, max: 1, step: 0.005, unit: 's', hint: 'Thời điểm nhảy nốt. 0 là không nhảy.' },

  { key: 'vibDepth', label: 'Độ rung', group: 'mod', min: 0, max: 3, step: 0.01, unit: 'nc', hint: 'Cao độ rung lên xuống bao nhiêu nửa cung.' },
  { key: 'vibRate', label: 'Tốc độ rung', group: 'mod', min: 0, max: 40, step: 0.1, unit: 'Hz', hint: 'Số lần rung mỗi giây.' },
  { key: 'repeat', label: 'Lặp lại', group: 'mod', min: 0, max: 25, step: 0.1, unit: 'lần/s', hint: 'Bắt đầu lại cao độ và nhảy nốt nhiều lần, như tiếng power-up.' },
  { key: 'duty', label: 'Độ rộng xung', group: 'mod', min: 0.05, max: 0.5, step: 0.005, hint: 'Chỉ cho sóng vuông: nhỏ thì tiếng mỏng, 0.5 thì tròn.' },
  { key: 'dutySweep', label: 'Quét độ rộng', group: 'mod', min: -1, max: 1, step: 0.01, unit: '/s', hint: 'Độ rộng xung thay đổi theo thời gian.' },

  { key: 'lowpass', label: 'Lọc cao (cắt trên)', group: 'filter', min: 100, max: 20000, step: 1, unit: 'Hz', log: true, hint: 'Cắt bớt âm cao phía trên mức này. Kéo thấp cho tiếng đục, xa.' },
  { key: 'lowSweep', label: 'Quét bộ lọc', group: 'filter', min: -6, max: 6, step: 0.05, unit: 'qt/s', hint: 'Mức cắt di chuyển theo thời gian, như tiếng "wah".' },
  { key: 'resonance', label: 'Cộng hưởng', group: 'filter', min: 0, max: 0.95, step: 0.01, hint: 'Nhấn mạnh quanh mức cắt, tiếng rít hơn.' },
  { key: 'highpass', label: 'Lọc trầm (cắt dưới)', group: 'filter', min: 0, max: 3000, step: 1, unit: 'Hz', hint: 'Cắt bớt âm trầm dưới mức này. Kéo lên cho tiếng mỏng, nhỏ.' },

  { key: 'drive', label: 'Méo tiếng', group: 'fx', min: 0, max: 1, step: 0.01, hint: 'Làm tiếng rè, dày và gắt hơn.' },
  { key: 'crush', label: 'Giảm chất lượng (8-bit)', group: 'fx', min: 0, max: 1, step: 0.01, hint: 'Giảm số bit và tần số lấy mẫu, nghe như máy chơi game cũ.' },
  { key: 'echo', label: 'Độ trễ vọng', group: 'fx', min: 0, max: 0.5, step: 0.005, unit: 's', hint: 'Khoảng cách giữa các tiếng vọng. 0 là không vọng.' },
  { key: 'echoMix', label: 'Độ to tiếng vọng', group: 'fx', min: 0, max: 0.9, step: 0.01, hint: 'Tiếng vọng to bao nhiêu và kéo dài bao lâu.' },
];

/** Tiếng mặc định: một tiếng "bíp" ngắn. */
export const DEFAULT: SfxParams = {
  wave: 'square',
  attack: 0, hold: 0.08, decay: 0.15, punch: 0.2,
  freq: 660, slide: 0, accel: 0, jump: 0, jumpAt: 0,
  vibDepth: 0, vibRate: 0, repeat: 0, duty: 0.5, dutySweep: 0,
  lowpass: 20000, lowSweep: 0, resonance: 0, highpass: 0,
  drive: 0, crush: 0, echo: 0, echoMix: 0,
  volume: 0.6,
};

export const clamp = (v: number, s: ParamSpec) => Math.min(s.max, Math.max(s.min, v));

/** Bổ sung thông số thiếu và kẹp giá trị vào giới hạn (dùng khi đọc tiếng đã lưu hoặc dán vào). */
export function normalize(p: Partial<SfxParams>): SfxParams {
  const out = { ...DEFAULT, ...p };
  if (!WAVES.some(w => w.id === out.wave)) out.wave = DEFAULT.wave;
  for (const s of PARAMS) out[s.key] = Number.isFinite(out[s.key]) ? clamp(out[s.key], s) : DEFAULT[s.key];
  return out;
}
