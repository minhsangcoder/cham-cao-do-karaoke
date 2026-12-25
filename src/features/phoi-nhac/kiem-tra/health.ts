// Kiểm tra tiếng của beat: có dễ vỡ, dải trầm có quá dày, điệp khúc có nổi hơn lời, có chừa chỗ cho giọng không. Thuần tính toán.
// Các mức chặn đặt cao hơn số đo của 15 beat mẫu và 3 công thức trong khóa Tự làm beat, nên bài phối bình thường không bị báo.
import { Biquad, coef } from '../../../lib/dsp/biquad.ts';
import { lufs } from '../../../lib/dsp/loudness.ts';

/** over: lúc đưa về -14 LUFS thì đỉnh vượt mức -1 dB bao nhiêu dB. low: phần dưới 120 Hz so với độ to tai nghe thấy (dB). vocal: phần 1 đến 4 kHz so với độ to (dB). */
export interface Sound { lufs: number; over: number; low: number; vocal: number }
const db = (e: number) => 10 * Math.log10(Math.max(e, 1e-15));

const rest = () => new Promise(r => setTimeout(r)); // nhả máy ra giữa các bước để trang không khựng
/** Năng lượng trung bình sau khi lọc. */
function power(x: Float32Array, sr: number, band: ['hp' | 'lp', number][]) {
  const f = band.map(([k, hz]) => new Biquad(coef(k, hz, sr))); let e = 0; for (let i = 0; i < x.length; i++) { let v = x[i]; for (const q of f) v = q.run(v); e += v * v; } return e / x.length;
}
export async function measure([l, r]: [Float32Array, Float32Array], sr: number): Promise<Sound | null> {
  await rest(); const loud = lufs([l, r], sr); if (loud == null) return null; await rest(); let peak = 0; const mid = new Float32Array(l.length); for (let i = 0; i < l.length; i++) { peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i])); mid[i] = (l[i] + r[i]) / 2; }
  const low = db(power(mid, sr, [['lp', 120], ['lp', 120]])); await rest(); return { lufs: loud, over: 2 * db(peak) + (-14 - loud) + 1, low: low - loud, vocal: db(power(mid, sr, [['hp', 1000], ['hp', 1000], ['lp', 4000]])) - loud };
}

/** name: tên khi ổn, bad: tên khi có vấn đề, fix: cách sửa. */
export interface Check { id: string; ok: boolean; name: string; bad: string; fix: string }
export const LIMIT = { over: 3.6, low: -1.5, vocal: -12.5, drop: 0.5, jump: 7 };
/** verse, chorus: số đo từng đoạn, null nếu bài không có đoạn đó. */
export function checks(verse: Sound | null, chorus: Sound | null): Check[] {
  const all = [verse, chorus].filter(x => x != null); if (!all.length) return [];
  const top = (k: 'over') => Math.max(...all.map(x => x[k])), out: Check[] = [
    { id: 'vo', ok: top('over') <= LIMIT.over, name: 'Không vỡ tiếng', bad: 'Dễ vỡ tiếng', fix: 'Tiếng đập quá gắt, lúc tải về sẽ bị ép mạnh nên nghe bẹt. Hạ trống hoặc nhạc cụ đang to nhất.' },
    { id: 'tram', ok: (chorus ?? verse)!.low <= LIMIT.low, name: 'Dải trầm vừa', bad: 'Dải trầm quá dày', fix: 'Dải trầm quá dày, dễ ù. Hạ Bass, hoặc tăng Nhún theo trống cái của Bass.' },
    { id: 'giong', ok: (verse ?? chorus)!.vocal <= LIMIT.vocal, name: 'Chừa chỗ cho giọng', bad: 'Lấn chỗ của giọng', fix: 'Nhạc cụ đang chiếm vùng của giọng hát. Tắt giai điệu ở Lời, hoặc kéo Tối, sáng của đàn về phía tối.' },
  ];
  if (verse && chorus) { const d = chorus.lufs - verse.lufs; out.push({ id: 'lech', ok: d >= -LIMIT.drop && d <= LIMIT.jump, name: 'Lời và Điệp khúc cân', bad: 'Lời và Điệp khúc lệch', fix: d < 0 ? 'Điệp khúc đang nhỏ hơn Lời. Thêm nhạc cụ ở Điệp khúc, hoặc bớt ở Lời.' : 'Điệp khúc to hơn Lời quá nhiều. Thêm một lớp nhẹ ở Lời.' }); }
  return out;
}
