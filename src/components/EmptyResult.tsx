// Chỗ trống trước khi có kết quả: hình mô phỏng biểu đồ nốt nhạc. Đứng yên khi chờ, chạy lặp khi đang xử lý file.
import css from './EmptyResult.module.css';

// Mỗi nốt: x, y, độ dài (khung 400 x 200)
const NOTES = [[16, 128, 44], [66, 108, 34], [106, 88, 52], [164, 108, 30], [200, 68, 60], [266, 88, 34], [306, 48, 44], [356, 88, 28]];
const CURVE = 'M16 134C32 124 50 130 62 128S84 108 100 112s14-24 30-22 26 2 32 4 10 20 26 18 12-42 32-40 30-4 42 0 10 20 24 18 14-40 34-38 20 2 26 14 14 26 30 24';

export default function EmptyResult({ busy, text = 'Kết quả hiện ở đây' }: { busy?: boolean; text?: string }) {
  return (
    <div className={`card ${css.empty}`} data-busy={!!busy}>
      <svg viewBox="0 0 400 200" aria-hidden="true">
        {[28, 48, 68, 88, 108, 128, 148].map(y => <line key={y} x1="0" x2="400" y1={y + 5} y2={y + 5} />)}
        {NOTES.map(([x, y, w], i) => <rect key={x} x={x} y={y} width={w} height="10" rx="5" style={{ animationDelay: `${i * 0.09}s` }} />)}
        <path d={CURVE} pathLength="1" />
      </svg>
      <p className="muted">{busy ? 'Đang xử lý…' : text}</p>
    </div>
  );
}
