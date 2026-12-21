// So sánh các bài đã chấm (lưu trên máy, đồng bộ khi đăng nhập).
import { bestOf, type HistItem } from './advice';

export default function HistoryTable({ hist, setHist }: { hist: HistItem[]; setHist: (h: HistItem[]) => void }) {
  const best = bestOf(hist);
  return (
    <section className="card stack">
      <h2>So sánh các bài đã chấm</h2>
      <p className="small muted">Chỉ lưu trên trình duyệt này, người khác không xem được. Bài lệch ít và giữ nốt đều nhất thường là bài hợp giọng nhất.</p>
      {hist.length === 0 ? <p className="muted">Chưa chấm bài nào trên máy này.</p> : (
        <div className="scroll">
          <table className="rtable">
            <thead><tr><th>Bài</th><th>Ngày</th><th>Lệch tông</th><th>Giữ nốt đều</th><th>Tầm giọng</th><th></th></tr></thead>
            <tbody>
              {hist.map((x, i) => (
                <tr key={i}>
                  <td data-l="Bài">{x.name}</td><td data-l="Ngày">{x.date}</td>
                  <td data-l="Lệch tông" className={Math.abs(x.lech) > 35 ? 'bad' : ''}>{x.lech > 0 ? '+' : ''}{x.lech} cent</td>
                  <td data-l="Giữ nốt đều">{x.even}%</td><td data-l="Tầm giọng">{x.low}–{x.high}</td>
                  <td data-l=""><button type="button" className="btn-outline" onClick={() => setHist(hist.filter((_, j) => j !== i))}>Xóa</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {best && <p className="small">Hợp giọng nhất hiện tại: <strong>{best.name}</strong></p>}
    </section>
  );
}
