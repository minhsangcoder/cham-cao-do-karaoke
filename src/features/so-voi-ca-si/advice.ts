// Chữ mô tả nhịp vào nốt cho trang So với ca sĩ (nhận xét đầy đủ ở review.ts).

export function timingText(ms: number | null) {
  if (ms == null) return '–';
  if (Math.abs(ms) <= 60) return 'đúng nhịp';
  return (ms > 0 ? 'trễ ' : 'sớm ') + Math.abs(ms) + ' ms';
}
