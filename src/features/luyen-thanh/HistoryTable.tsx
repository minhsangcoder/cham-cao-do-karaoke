// Bảng lịch sử các buổi luyện thanh (lưu trên máy, đồng bộ khi đăng nhập).
export interface HistItem { name: string; date: string; percent: number; hit: number; total: number; avgCents: number | null }

export default function HistoryTable({ hist }: { hist: HistItem[] }) {
  return (
    <section className="card stack">
      <h2>Lịch sử luyện thanh</h2>
      {hist.length === 0 ? <p className="muted">Chưa có buổi nào trên máy này.</p> : (
        <div className="scroll"><table className="rtable">
          <thead><tr><th>Mẫu</th><th>Ngày</th><th>Đạt</th><th>Nốt đúng</th><th>Lệch TB</th></tr></thead>
          <tbody>{hist.map((h, i) => <tr key={i}><td data-l="Mẫu">{h.name}</td><td data-l="Ngày">{h.date}</td><td data-l="Đạt" className={h.percent < 50 ? 'bad' : ''}>{h.percent}%</td><td data-l="Nốt đúng">{h.hit}/{h.total}</td><td data-l="Lệch TB">{h.avgCents == null ? '–' : h.avgCents + ' cent'}</td></tr>)}</tbody>
        </table></div>
      )}
    </section>
  );
}
