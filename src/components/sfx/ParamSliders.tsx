// Các nhóm thanh trượt chỉnh tiếng SFX. Danh sách thanh trượt lấy từ PARAMS (lib/sfx/params.ts),
// nên thêm thông số mới không cần sửa file này.
import { GROUPS, PARAMS, type NumKey, type ParamSpec, type SfxParams } from '../../lib/sfx/params';
import css from '../../pages/Sfx.module.css';

const STEPS = 1000; // thanh trượt log chạy từ 0 đến 1000

/** Giá trị → vị trí thanh trượt (và ngược lại), để tần số chia đều theo tai nghe. */
const toPos = (s: ParamSpec, v: number) => s.log ? Math.round(STEPS * Math.log(v / s.min) / Math.log(s.max / s.min)) : v;
const fromPos = (s: ParamSpec, x: number) => s.log ? s.min * Math.pow(s.max / s.min, x / STEPS) : x;

function show(s: ParamSpec, v: number) {
  const digits = s.step >= 1 ? 0 : s.step >= 0.05 ? 2 : 3;
  const num = Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('vi-VN') : v.toFixed(digits);
  return s.unit ? `${num} ${s.unit}` : num;
}

interface Props { p: SfxParams; onChange: (key: NumKey, v: number) => void; onReset: (key: NumKey) => void }

export default function ParamSliders({ p, onChange, onReset }: Props) {
  return (
    <div className={css.groups}>
      {GROUPS.map(g => (
        <section key={g.id} className="card stack">
          <h3>{g.label}</h3>
          {PARAMS.filter(s => s.group === g.id).map(s => (
            <div key={s.key} className={css.param} title={s.hint}>
              <div className="row between">
                <label htmlFor={'sfx-' + s.key} className={css.paramLabel}>{s.label}</label>
                <button type="button" className={css.value} onClick={() => onReset(s.key)} title="Bấm để đưa về mặc định">
                  {show(s, p[s.key])}
                </button>
              </div>
              <input
                id={'sfx-' + s.key} type="range" className={css.range}
                min={s.log ? 0 : s.min} max={s.log ? STEPS : s.max} step={s.log ? 1 : s.step}
                value={toPos(s, p[s.key])}
                onChange={e => onChange(s.key, fromPos(s, +e.target.value))}
              />
              <p className="tiny muted">{s.hint}</p>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
