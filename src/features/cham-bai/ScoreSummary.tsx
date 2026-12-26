// Phần đầu của kết quả chấm: câu kết luận, các con số chính và biểu đồ.
import { fmt } from '../../lib/time';
import CountUp from '../../components/CountUp';
import Legend from '../../components/Legend';
import { lechText, type HistItem } from './advice';
import type { Result } from './saved';
import PitchChart from './PitchChart';
import css from './ChamBai.module.css';

export default function ScoreSummary({ res }: { res: Result }) {
  return (
    <>
      <div className={css.summary}>
        <p className="small muted">{res.name} · {res.duration} giây hát · {res.mixed ? 'giọng và beat chung file' : `căn ${res.alignHow}, chữ đầu ở ${fmt(res.offset + res.tFirst)}`}</p>
        <h2 className={css.verdict}>{lechText(res.lech)}</h2>
      </div>
      <div className="stats">
        <div className="stat key"><b><CountUp to={res.lech} sign /></b><span>cent so với beat</span></div>
        <div className="stat"><b><CountUp to={res.even} suffix="%" /></b><span>nốt giữ đều</span></div>
        <div className="stat"><b>{res.low}–{res.high}</b><span>tầm giọng</span></div>
        <div className="stat"><b>{res.wobble} cent</b><span>độ rung trong nốt</span></div>
      </div>
      <PitchChart r={res} />
      <Legend items={[['line', 'Giọng bạn'], ['lineOff', 'Nốt đúng tông của nhạc']]} />
      {res.mixed && <p className="small muted">Giọng và nhạc chung một file nên kết quả là ước lượng.</p>}
    </>
  );
}

/** Bài trong lịch sử không còn kết quả chi tiết (chấm từ bản web cũ): chỉ hiện được các số đã lưu trong bảng. */
export function BriefSummary({ item }: { item: HistItem }) {
  return (
    <>
      <div className={css.summary}>
        <p className="small muted">{item.name} · {item.date}</p>
        <h2 className={css.verdict}>{lechText(item.lech)}</h2>
      </div>
      <div className="stats">
        <div className="stat key"><b><CountUp to={item.lech} sign /></b><span>cent so với beat</span></div>
        <div className="stat"><b><CountUp to={item.even} suffix="%" /></b><span>nốt giữ đều</span></div>
        <div className="stat"><b>{item.low}–{item.high}</b><span>tầm giọng</span></div>
      </div>
      <p className="small muted">Bài này không có biểu đồ và điểm từng câu được lưu. Chấm lại bài để xem đủ.</p>
    </>
  );
}
