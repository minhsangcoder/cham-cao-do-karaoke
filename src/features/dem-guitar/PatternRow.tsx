// Một ô nhịp của điệu, viết bằng mũi tên quạt xuống, quạt lên. Có kết quả thì mỗi mũi tên kèm tỉ lệ đúng.
import type { CSSProperties } from 'react';
import type { Strum } from '../../content/dem-guitar/dieu';
import type { SlotStat } from './result';
import css from './DemGuitar.module.css';

const LABEL: Record<number, string[]> = { 2: ['', 'và'], 3: ['', '·', '·'], 4: ['', '·', 'và', '·'] };

export default function PatternRow({ st, stats }: { st: Strum; stats?: SlotStat[] }) {
  const bar = st.meter * st.div;
  return (
    <div className={css.patterns}>
      {Array.from({ length: st.pat.length / bar }, (_, b) => (
        <ol key={b} className={css.pattern} style={{ '--n': bar } as CSSProperties} aria-label="Cách quạt một ô nhịp">
          {[...st.pat.slice(b * bar, (b + 1) * bar)].map((c, i) => {
            const s = stats?.find(x => x.slot === b * bar + i), p = s ? Math.round(s.ok / s.n * 100) : null;
            return (
              <li key={i} data-hit={c} data-low={p != null && p < 70} data-beat={i % st.div === 0}>
                <b aria-label={c === 'D' ? 'xuống' : c === 'U' ? 'lên' : 'không chạm dây'}>{c === 'D' ? '↓' : c === 'U' ? '↑' : ''}</b>
                <span>{i % st.div === 0 ? i / st.div + 1 : LABEL[st.div][i % st.div]}</span>
                {stats && <em>{p == null ? '' : p + '%'}</em>}
              </li>
            );
          })}
        </ol>
      ))}
    </div>
  );
}
