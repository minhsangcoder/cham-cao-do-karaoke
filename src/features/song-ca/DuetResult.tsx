// Thẻ kết quả Song ca: phần trăm trùng nốt, tông hai bên, độ lệch, nhịp và biểu đồ so với ca sĩ.
import CardHead from '../../components/CardHead';
import CompareChart, { CompareLegend } from '../../components/CompareChart';
import CountUp from '../../components/CountUp';
import { timingText } from '../../lib/compare';
import type { Prepared } from './prepare';
import type { DuetResult as Out } from './useDuet';

export default function DuetResult({ o, p }: { o: Out; p: Prepared }) {
  const r = o.res, weak = r.match < 0.3 || r.notes.length < 15;
  const sameKey = p.key && o.userKey && p.key.short === o.userKey.short;
  return (
    <section className="card stack">
      <CardHead title="Kết quả song ca" info={'"Nốt trùng" chấm theo độ khắt khe đã chọn và không tính quãng tám. Khác quãng tám là bình thường khi nam hát bài nữ hoặc ngược lại.'} />
      <p className="small muted">{r.notes.length} nốt của ca sĩ · độ khớp khi căn {Math.round(r.match * 100)}% · đã bù độ trễ {Math.abs(Math.round(r.lag * 1000))} ms</p>
      {weak && <p className="review-verdict warn">Căn chưa khớp, các con số dưới đây chưa đáng tin. Xem phần Nhận xét để biết cách sửa.</p>}
      <div className="stats">
        <div className="stat key"><b><CountUp to={r.pct} suffix="%" /></b><span>nốt trùng với ca sĩ</span></div>
        <div className="stat"><b><CountUp to={o.frames.name} suffix="%" /></b><span>thời gian trùng tên nốt</span></div>
        <div className="stat"><b><CountUp to={o.frames.oct} suffix="%" /></b><span>trùng cả quãng tám</span></div>
        <div className="stat"><b>{r.meanCents == null ? '–' : (r.meanCents > 0 ? '+' : '') + r.meanCents + ' cent'}</b><span>lệch trung bình</span></div>
        <div className="stat"><b>{timingText(r.meanTiming)}</b><span>vào nốt</span></div>
        <div className="stat"><b>{r.shift === 0 ? 'cùng tông' : (r.shift > 0 ? '+' : '') + r.shift + ' nửa cung'}</b><span>so với tông ca sĩ</span></div>
      </div>
      <p>Tông ca sĩ: <b>{p.key?.name ?? 'chưa rõ'}</b> · Tông bạn hát: <b>{o.userKey?.name ?? 'chưa rõ'}</b>{p.key && o.userKey ? (sameKey ? ' (trùng)' : ' (khác)') : ''}</p>
      <CompareChart res={r} singer={p.singer} user={o.user} off={p.start} />
      <CompareLegend />
    </section>
  );
}
