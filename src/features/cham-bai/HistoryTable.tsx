// So sánh các bài đã chấm (lưu trên máy), bấm Xem lại để mở kết quả của một bài.
import CardHead from '../../components/CardHead';
import { bestOf, type HistItem } from './advice';
import css from './ChamBai.module.css';

interface Props { hist: HistItem[]; busy: boolean; onOpen: (x: HistItem) => void; onRemove: (x: HistItem) => void }

export default function HistoryTable({ hist, busy, onOpen, onRemove }: Props) {
  const best = bestOf(hist);
  if (!hist.length) return null;
  return (
    <section className="card stack">
      <CardHead title="Các bài đã chấm" info="Chỉ bạn xem được. Bài lệch ít và giữ nốt đều nhất thường là bài hợp giọng nhất." />
      <div className="scroll">
        <table className="rtable">
          <thead><tr><th>Bài</th><th>Ngày</th><th>Lệch tông</th><th>Giữ nốt đều</th><th>Tầm giọng</th><th></th></tr></thead>
          <tbody>
            {hist.map((x, i) => (
              <tr key={i}>
                <td data-l="Bài">{x.name}</td><td data-l="Ngày">{x.date}</td>
                <td data-l="Lệch tông" className={Math.abs(x.lech) > 35 ? 'bad' : ''}>{x.lech > 0 ? '+' : ''}{x.lech} cent</td>
                <td data-l="Giữ nốt đều">{x.even}%</td><td data-l="Tầm giọng">{x.low}–{x.high}</td>
                <td data-l="">
                  <div className={css.actions}>
                    <button type="button" className="btn-outline" disabled={busy} aria-label={`Xem lại ${x.name}`} onClick={() => onOpen(x)}>Xem lại</button>
                    <button type="button" className="btn-outline" aria-label={`Xóa ${x.name}`} onClick={() => onRemove(x)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {best && <p className="small">Hợp giọng nhất hiện tại: <strong>{best.name}</strong></p>}
    </section>
  );
}
