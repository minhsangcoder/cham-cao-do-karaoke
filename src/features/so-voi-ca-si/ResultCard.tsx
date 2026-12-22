// Thẻ kết quả So với ca sĩ: điểm, biểu đồ và nghe giọng đã tách (nhận xét ở ReviewCard).
import { fmt } from '../../lib/time';
import { timingText } from '../../lib/compare';
import CardHead from '../../components/CardHead';
import CompareChart, { CompareLegend } from '../../components/CompareChart';
import CountUp from '../../components/CountUp';
import type { CompareOutput } from './runCompare';
import css from './SoVoiCaSi.module.css';

export default function ResultCard({ out }: { out: CompareOutput }) {
  const r = out.res, off = out.offset, weak = r.match < 0.3 || r.notes.length < 15;
  return (
    <div className="card stack">
      <CardHead title="Kết quả" info={r.lagAuto ? 'Trang tự dò chỗ bạn bắt đầu hát. Nếu bạn trễ đều cả bài thì trang coi như đã căn, nên chỉ thấy chỗ trễ hoặc sớm khác thường.' : undefined} />
      <p className="small muted">Bản bạn bắt đầu ở {fmt(r.lag + off)} của bản ca sĩ{r.lagAuto ? ' (tự dò)' : ''} · {r.notes.length} nốt · độ khớp khi căn {Math.round(r.match * 100)}%</p>
      {weak && <p className="review-verdict warn">Căn chưa khớp, các con số dưới đây chưa đáng tin. Xem phần Nhận xét để biết cách sửa.</p>}
      <div className="stats">
        <div className="stat key"><b><CountUp to={r.pct} suffix="%" /></b><span>nốt đúng như ca sĩ</span></div>
        <div className="stat"><b>{r.meanCents == null ? '–' : (r.meanCents > 0 ? '+' : '') + r.meanCents + ' cent'}</b><span>lệch trung bình</span></div>
        <div className="stat"><b>{timingText(r.meanTiming)}</b><span>vào nốt</span></div>
        <div className="stat"><b>{r.shift === 0 ? 'cùng tông' : (r.shift > 0 ? '+' : '') + r.shift + ' nửa cung'}</b><span>so với tông ca sĩ</span></div>
      </div>
      <CompareChart res={r} singer={out.singer} user={out.user} off={off} />
      <CompareLegend />
      {out.wav && <div><label>Nghe giọng ca sĩ đã tách</label><audio controls src={out.wav} className={css.audio} /></div>}
    </div>
  );
}
