// Thẻ kết quả So với ca sĩ: điểm, biểu đồ và nghe giọng đã tách (nhận xét ở ReviewCard).
import { fmt } from '../../lib/time';
import { timingText } from '../../lib/compare';
import CompareChart from '../../components/CompareChart';
import type { CompareOutput } from './runCompare';
import css from './SoVoiCaSi.module.css';

export default function ResultCard({ out }: { out: CompareOutput }) {
  const r = out.res, off = out.offset, weak = r.match < 0.3 || r.notes.length < 15;
  return (
    <div className="card stack">
      <h2>Kết quả</h2>
      <p className="small muted">Bản bạn bắt đầu ở {fmt(r.lag + off)} của bản ca sĩ{r.lagAuto ? ' (tự dò)' : ''} · {r.notes.length} nốt · độ khớp khi căn {Math.round(r.match * 100)}%</p>
      {weak && <p className="review-verdict warn">Căn chưa khớp, các con số dưới đây chưa đáng tin. Xem phần Nhận xét để biết cách sửa.</p>}
      <div className="stats">
        <div className="stat key"><b>{r.pct}%</b><span>nốt đúng như ca sĩ</span></div>
        <div className="stat"><b>{r.meanCents == null ? '–' : (r.meanCents > 0 ? '+' : '') + r.meanCents + ' cent'}</b><span>lệch trung bình</span></div>
        <div className="stat"><b>{timingText(r.meanTiming)}</b><span>vào nốt</span></div>
        <div className="stat"><b>{r.shift === 0 ? 'cùng tông' : (r.shift > 0 ? '+' : '') + r.shift + ' nửa cung'}</b><span>so với tông ca sĩ</span></div>
      </div>
      <CompareChart res={r} singer={out.singer} user={out.user} off={off} />
      <p className="small muted">Thanh là nốt của ca sĩ (cam: bạn hát đúng, đỏ: lệch, xám: bạn không hát chỗ đó). Đường xám mờ là giọng ca sĩ, đường xanh là giọng bạn đã dời về cùng thời gian{r.shift || r.octave ? ' và cùng tông' : ''}.{r.lagAuto ? ' Khi tự dò, nếu bạn trễ đều cả bài thì trang coi như đã căn, nên chỉ thấy chỗ trễ/sớm khác thường.' : ''}</p>
      {out.wav && <div><label>Nghe giọng ca sĩ đã tách</label><audio controls src={out.wav} className={css.audio} /></div>}
    </div>
  );
}
