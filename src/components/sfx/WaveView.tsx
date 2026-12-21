// Vẽ hình dạng sóng của tiếng vừa tạo (mỗi cột điểm ảnh là đoạn cao nhất và thấp nhất).
import { useEffect, useRef } from 'react';
import css from '../../pages/Sfx.module.css';

export default function WaveView({ x, sr }: { x: Float32Array; sr: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const dpr = window.devicePixelRatio || 1, w = cv.clientWidth * dpr, h = cv.clientHeight * dpr;
    cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); if (!g) return;
    const style = getComputedStyle(cv);
    g.clearRect(0, 0, w, h);
    g.fillStyle = style.getPropertyValue('--border'); g.fillRect(0, h / 2, w, dpr);
    g.fillStyle = style.getPropertyValue('--accent');
    const per = x.length / w;
    for (let i = 0; i < w; i++) {
      let lo = 0, hi = 0;
      for (let j = Math.floor(i * per); j < Math.floor((i + 1) * per); j++) { lo = Math.min(lo, x[j]); hi = Math.max(hi, x[j]); }
      g.fillRect(i, (1 - hi) * h / 2, 1, Math.max(dpr, (hi - lo) * h / 2));
    }
  }, [x]);

  return (
    <div className={css.waveBox}>
      <canvas ref={ref} className={css.wave} aria-label="Hình dạng sóng của tiếng" />
      <span className={`tiny muted ${css.len}`}>{(x.length / sr).toFixed(2)} giây</span>
    </div>
  );
}
