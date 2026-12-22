// Kết quả sau một buổi luyện thanh: điểm, nốt đạt, lệch trung bình và điểm từng lượt (nhận xét ở review.ts).
import CountUp from '../../components/CountUp';
import { noteName } from '../../lib/audio';
import type { VocalResult } from './useVocalSession';
import css from './LuyenThanh.module.css';

const avgLabel = (c: number | null) => c == null ? 'chưa đo được' : c < -15 ? 'thường hát thấp' : c > 15 ? 'thường hát cao' : 'lệch trung bình';

export default function ResultCard({ sum }: { sum: VocalResult }) {
  return (
    <section className="card stack">
      <h2>Kết quả</h2>
      <div className="stats">
        <div className="stat key"><b><CountUp to={sum.percent} suffix="%" /></b><span>nốt hát đúng</span></div>
        <div className="stat"><b>{sum.hit}/{sum.total}</b><span>nốt đạt</span></div>
        <div className="stat"><b>{sum.avgCents == null ? '–' : (sum.avgCents > 0 ? '+' : '') + sum.avgCents + ' cent'}</b><span>{avgLabel(sum.avgCents)}</span></div>
      </div>
      <div className="stack tight">
        {sum.perRep.map((p, r) => {
          const root = sum.plan.notes.find(n => n.rep === r && n.cue)!.midi;
          return (
            <div key={r} className={css.repRow}>
              <span className="small">Lượt {r + 1} ({noteName(root)})</span>
              <div className="bar"><i style={{ width: p + '%' }} /></div>
              <span className="small">{p}%</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
