// Thanh trượt dùng chung (Phòng thu, Phối nhạc): tên bên trái, con số bên phải (bấm vào để về mức của kiểu đang chọn).
import { useId, type CSSProperties } from 'react';
import css from './Slider.module.css';

interface Props { label: string; value: number; set: (v: number) => void; def?: number; min?: number; max?: number; step?: number; show?: (v: number) => string; ends?: [string, string] }

export default function Slider({ label, value, set, def, min = 0, max = 100, step = 1, show = v => String(Math.round(v)), ends }: Props) {
  const id = useId(), at = (v: number) => (v - min) / (max - min) * 100, zero = min < 0 && max > 0 ? at(0) : 0, p = at(value);
  return (
    <div className={css.slider}>
      <label htmlFor={id}>{label}</label>
      <button type="button" className={css.value} disabled={def == null || def === value} onClick={() => def != null && set(def)} aria-label={`${label}: ${show(value)}. Bấm để về mặc định`}>{show(value)}</button>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={show(value)} onChange={e => set(+e.target.value)}
        style={{ '--a': Math.min(p, zero) + '%', '--b': Math.max(p, zero) + '%' } as CSSProperties} />
      {ends && <p className={`tiny muted ${css.ends}`}><span>{ends[0]}</span><span>{ends[1]}</span></p>}
    </div>
  );
}
