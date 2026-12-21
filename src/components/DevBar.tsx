// Thanh lệch cent trong bảng: giữa là đúng, lệch trái là thấp, lệch phải là cao. Đầy nửa thanh = 100 cent.
export default function DevBar({ cents }: { cents: number | null }) {
  const c = cents ?? 0, w = Math.min(50, Math.abs(c) / 2);
  return <div className="devbar"><i style={{ left: `${c < 0 ? 50 - w : 50}%`, width: `${w}%` }} /></div>;
}
