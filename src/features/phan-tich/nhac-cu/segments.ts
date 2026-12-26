// Đổi điểm AI chấm cho từng cửa sổ 10 giây thành danh sách nhạc cụ và các đoạn chúng xuất hiện. Không đụng tới giao diện hay mô hình.

/** Cửa sổ AI nghe mỗi lần và bước nhảy giữa hai cửa sổ (giây). Mỗi ô kết quả dài một bước. */
export const WIN = 10, HOP = 5;
/** Thứ tự 20 nhãn mô hình trả về (bộ dữ liệu OpenMIC-2018), đừng đổi. */
const LABELS = ['accordion', 'banjo', 'bass', 'cello', 'clarinet', 'cymbals', 'drums', 'flute', 'guitar', 'mallet', 'mandolin', 'organ', 'piano', 'sax', 'synth', 'trombone', 'trumpet', 'ukulele', 'violin', 'voice'] as const;
type Label = typeof LABELS[number];

/** hi: điểm cao nhất phải tới mức này mới báo là có. lo: các ô còn trên mức này thì tính là vẫn đang chơi. */
interface Kind { id: string; name: string; from: Label[]; hi: number; lo: number }
const k = (id: string, name: string, from: Label[], hi = 0.5, lo = 0.36): Kind => ({ id, name, from, hi, lo });
// Nhãn gần giống nhau được gộp lại, vì AI hay lẫn giữa chúng.
export const KINDS: Kind[] = [
  k('trong', 'Trống', ['drums', 'cymbals']),
  k('bass', 'Bass', ['bass'], 0.38, 0.26),          // bass hay bị nhạc cụ khác che nên điểm thường thấp
  k('piano', 'Piano, keyboard', ['piano']),
  k('guitar', 'Guitar', ['guitar']),
  k('synth', 'Synth, tiếng điện tử', ['synth'], 0.6, 0.45),
  k('day', 'Đàn dây (violin, cello)', ['violin', 'cello'], 0.55, 0.4),
  k('chuong', 'Chuông, đàn phiến gõ', ['mallet'], 0.6, 0.45),
  k('organ', 'Organ', ['organ'], 0.45, 0.32),
  k('sao', 'Sáo', ['flute'], 0.55, 0.4),
  k('sax', 'Saxophone', ['sax'], 0.45, 0.32),
  k('ken-dong', 'Kèn đồng (trumpet, trombone)', ['trumpet', 'trombone'], 0.45, 0.32),
  k('clarinet', 'Clarinet', ['clarinet'], 0.6, 0.45),
  k('accordion', 'Accordion', ['accordion'], 0.45, 0.32),
  k('ukulele', 'Ukulele', ['ukulele'], 0.55, 0.4),
  k('mandolin', 'Mandolin, banjo', ['mandolin', 'banjo'], 0.6, 0.45),
  k('giong', 'Giọng người', ['voice']),
];

/** Một lớp phải to hơn chừng này so với cả bài mới tính là có tiếng, vì AI tách lớp luôn để lọt một ít tiếng khác. */
const STEM_MIN = 0.15;

export interface Seg { t0: number; t1: number }
export interface Found { id: string; name: string; segs: Seg[]; share: number; sure: boolean } // share: phần bài có nhạc cụ này, 0..1. sure: AI khá chắc

/** Độ to (RMS) của từng khúc `size` mẫu. */
export function levels(x: Float32Array, size: number): number[] {
  const out: number[] = [];
  for (let a = 0; a < x.length; a += size) { const b = Math.min(x.length, a + size); let s = 0; for (let i = a; i < b; i++) s += x[i] * x[i]; out.push(Math.sqrt(s / (b - a))); }
  return out;
}

/** Các ô liền nhau có tiếng thành một đoạn. */
function toSegs(on: boolean[], dur: number): Seg[] {
  const segs: Seg[] = [];
  on.forEach((v, c) => {
    if (!v) return;
    const last = segs.at(-1), t1 = Math.min(dur, (c + 1) * HOP);
    if (last && last.t1 === c * HOP) last.t1 = t1; else segs.push({ t0: c * HOP, t1 });
  });
  return segs;
}
const shareOf = (segs: Seg[], dur: number) => segs.reduce((s, x) => s + x.t1 - x.t0, 0) / dur;

/** `probs[i]` là 20 điểm của cửa sổ bắt đầu ở giây i * HOP. `level[c]` là độ to từng ô, ô gần như im lặng thì bỏ qua. */
export function findInstruments(probs: ArrayLike<number>[], level: ArrayLike<number>, dur: number): Found[] {
  const cells = Math.max(1, Math.ceil(dur / HOP - 0.01)), out: Found[] = [];
  let top = 0; for (let c = 0; c < cells; c++) top = Math.max(top, level[c] ?? 0);
  for (const kind of KINDS) {
    const idx = kind.from.map(l => LABELS.indexOf(l)), score = probs.map(p => Math.max(...idx.map(i => p[i])));
    // Mỗi ô nằm trong hai cửa sổ chồng nhau, lấy trung bình cho đỡ nhấp nháy.
    const cell = Array.from({ length: cells }, (_, c) => {
      if ((level[c] ?? 0) < top * 0.01) return 0;
      const v = [score[c - 1], score[c]].filter(x => x !== undefined); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
    });
    const best = Math.max(...cell); if (best < kind.hi) continue;
    const on = cell.map(v => v >= kind.lo);
    for (let c = 1; c < cells - 1; c++) if (!on[c] && on[c - 1] && on[c + 1]) on[c] = true; // hụt một ô giữa hai ô có thì coi như chơi liền
    const segs = toSegs(on, dur);
    out.push({ id: kind.id, name: kind.name, segs, share: shareOf(segs, dur), sure: best >= kind.hi + 0.15 });
  }
  return out.sort((a, b) => b.share - a.share);
}

/** Khi bài đã tách lớp: trống, bass và giọng xem theo độ to của chính lớp đó, đúng hơn để AI đoán từ bản trộn. */
export function fromStems(found: Found[], stems: { vocals: Float32Array; drums: Float32Array; bass: Float32Array; other: Float32Array }, sr: number, dur: number): Found[] {
  const lv = Object.fromEntries((['vocals', 'drums', 'bass', 'other'] as const).map(n => [n, levels(stems[n], sr * HOP)]));
  const sum = lv.other.map((_, c) => Math.hypot(lv.vocals[c], lv.drums[c], lv.bass[c], lv.other[c])), top = Math.max(...sum);
  const out = found.filter(f => !['trong', 'bass', 'giong'].includes(f.id));
  for (const [id, n] of [['trong', 'drums'], ['bass', 'bass'], ['giong', 'vocals']] as const) {
    const segs = toSegs(lv[n].map((v, c) => v > STEM_MIN * sum[c] && v > top * 0.02), dur);
    if (segs.length) out.push({ id, name: KINDS.find(x => x.id === id)!.name, segs, share: shareOf(segs, dur), sure: true });
  }
  return out.sort((a, b) => b.share - a.share);
}
