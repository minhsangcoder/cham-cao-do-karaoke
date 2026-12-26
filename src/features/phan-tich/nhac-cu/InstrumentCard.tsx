// Thẻ Nhạc cụ trong bài: mỗi nhạc cụ một hàng, thanh màu là đoạn có nhạc cụ đó, bấm vào đoạn thì bài phát từ đó.
import CardHead from '../../../components/CardHead';
import { fmt } from '../../../lib/time';
import type { Found } from './segments';
import css from './NhacCu.module.css';

interface Props { found: Found[] | null; t: number; dur: number; off: number; seek: (t: number) => void }
const clock = (s: number) => fmt(Math.round(s)).replace(/\.\d$/, '');

export default function InstrumentCard({ found, t, dur, off, seek }: Props) {
  const pct = (s: number) => `${Math.min(100, 100 * s / dur)}%`;
  return (
    <div className="card stack">
      <CardHead title="Nhạc cụ trong bài" info="AI nghe từng đoạn 10 giây rồi đoán, nên mốc có thể lệch khoảng 5 giây. Trống, piano, guitar, synth và đàn dây thường đúng. Bass, organ, sáo, accordion dễ sót khi nhiều nhạc cụ chơi cùng lúc. AI chưa biết đàn tranh, đàn bầu và các nhạc cụ dân tộc Việt Nam." />
      {!found && <p className="small muted">Chưa tải được AI nhận diện. Kiểm tra mạng rồi bấm Phân tích lại.</p>}
      {found?.length === 0 && <p className="small muted">AI chưa nghe ra nhạc cụ nào rõ trong đoạn này.</p>}
      {!!found?.length && (
        <div className={css.table}>
          <ul className={css.rows}>
            {found.map(f => {
              const on = f.segs.some(s => s.t0 <= t && t < s.t1);
              return (
                <li key={f.id} className={`${css.row} ${on ? css.on : ''} ${f.sure ? '' : css.maybe}`}>
                  <span className={css.name}><b>{f.name}</b><small>{f.sure ? '' : 'có thể có, '}{Math.max(1, Math.round(f.share * 100))}% bài</small></span>
                  <div className={css.track}>
                    {f.segs.map(s => (
                      <button key={s.t0} type="button" style={{ left: pct(s.t0), width: pct(s.t1 - s.t0) }} onClick={() => seek(s.t0)}
                        title={`${clock(s.t0 + off)} đến ${clock(s.t1 + off)}`} aria-label={`Nghe ${f.name} từ ${clock(s.t0 + off)} đến ${clock(s.t1 + off)}`} />
                    ))}
                    <i className={css.head} style={{ left: pct(Math.max(0, t)) }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <div className={css.axis}>{[0, 0.25, 0.5, 0.75, 1].map(k => <span key={k}>{clock(off + dur * k)}</span>)}</div>
        </div>
      )}
    </div>
  );
}
