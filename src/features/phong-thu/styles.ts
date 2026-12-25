// Các kiểu có sẵn: bấm một cái là xong cả phần đóng tune, mix và master. Phần làm sạch và âm lượng giữ nguyên theo bản thu.
import type { Master, Mix, Settings, Tune } from './settings.ts';

export interface Style { id: string; label: string; tune: Pick<Tune, 'amount'>; mix: Partial<Mix>; master: Partial<Master> }

const FX: Partial<Mix> = { warm: 0, bright: 0, comp: 40, deess: 40, reverb: 0, room: 'phong', echo: 0, beats: 0.5, double: 0, duck: 30, drive: 0, radio: false, auto: true, on: true };
const OUT: Partial<Master> = { tilt: 0, glue: 30, width: 50, on: true };

export const STYLES: Style[] = [
  { id: 'tu-nhien', label: 'Tự nhiên', tune: { amount: 40 }, mix: { bright: 10, reverb: 22 }, master: {} },
  { id: 'pop', label: 'Pop', tune: { amount: 62 }, mix: { bright: 35, warm: -10, comp: 60, deess: 50, reverb: 30, room: 'tam', echo: 18, double: 20, duck: 40 }, master: { tilt: 15, glue: 45, width: 65 } },
  { id: 'ballad', label: 'Ballad', tune: { amount: 48 }, mix: { warm: 25, bright: 15, comp: 45, reverb: 46, room: 'sanh', echo: 16, beats: 1 }, master: { glue: 25, width: 60 } },
  { id: 'acoustic', label: 'Mộc', tune: { amount: 28 }, mix: { warm: 20, comp: 28, reverb: 14, duck: 15 }, master: { tilt: -10, glue: 15 } },
  { id: 'rap', label: 'Rap', tune: { amount: 45 }, mix: { warm: 10, bright: 30, comp: 80, deess: 55, reverb: 6, echo: 10, beats: 0.25, double: 30, drive: 18, duck: 45 }, master: { glue: 60, tilt: 5 } },
  { id: 'auto-tune', label: 'Auto-tune', tune: { amount: 100 }, mix: { warm: -15, bright: 45, comp: 70, deess: 60, reverb: 28, room: 'tam', echo: 30, double: 35, duck: 40 }, master: { tilt: 15, glue: 50, width: 70 } },
  { id: 'karaoke', label: 'Karaoke', tune: { amount: 40 }, mix: { warm: 15, bright: 15, comp: 55, reverb: 42, room: 'sanh', echo: 55, beats: 0.5, duck: 20 }, master: { glue: 35 } },
  { id: 'radio', label: 'Radio cũ', tune: { amount: 30 }, mix: { comp: 85, reverb: 10, drive: 45, radio: true, deess: 20 }, master: { tilt: -20, glue: 45, width: 20 } },
];

export function applyStyle(s: Settings, y: Style): Settings {
  return { ...s, style: y.id, tune: { ...s.tune, flat: null, speed: null, on: true, ...y.tune }, mix: { ...s.mix, ...FX, ...y.mix }, master: { ...s.master, ...OUT, ...y.master } };
}

/** Kiểu người dùng tự lưu: chỉ giữ phần đóng tune, mix và master, không giữ âm lượng, tông và mức làm sạch vì chúng tùy từng bài. */
export interface OwnStyle { id: string; label: string; tune: Pick<Tune, 'amount' | 'flat' | 'speed'>; mix: Mix; master: Master }
export const toOwn = (s: Settings, label: string): OwnStyle => ({ id: 'rieng-' + Date.now().toString(36), label, tune: { amount: s.tune.amount, flat: s.tune.flat, speed: s.tune.speed }, mix: s.mix, master: s.master });

/** Người dùng đã sửa gì so với kiểu gốc chưa. */
export function isEdited(s: Settings, base: Settings): boolean {
  return (['tune', 'mix', 'master'] as const).some(k => { const a = s[k] as object as Record<string, unknown>, b = base[k] as object as Record<string, unknown>; return Object.keys(a).some(f => JSON.stringify(a[f]) !== JSON.stringify(b[f])); });
}

/** Bộ thông số chuẩn của kiểu đang chọn, giữ âm lượng giọng và nhạc của bài. Dùng để đưa từng thanh trượt về mặc định. */
export function baseOf(s: Settings, own: OwnStyle[]): Settings {
  const y = STYLES.find(x => x.id === s.style), o = own.find(x => x.id === s.style);
  return y ? applyStyle(s, y) : o ? { ...s, tune: { ...s.tune, on: true, ...o.tune }, mix: { ...FX, ...o.mix, voice: s.mix.voice, beat: s.mix.beat } as Mix, master: { ...OUT, ...o.master } as Master } : s;
}
