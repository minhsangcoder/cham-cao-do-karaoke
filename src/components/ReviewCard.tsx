// Thẻ "Nhận xét" dùng chung: lời nhận xét viết bằng luật và nút chép kết quả để hỏi thêm AI.
import { useState } from 'react';
import type { Review } from '../lib/review';

function Group({ title, items, warn }: { title: string; items: string[]; warn?: boolean }) {
  if (!items.length) return null;
  return (
    <div className={warn ? 'review-warn' : undefined}>
      <h3>{title}</h3>
      <ul className="bullets">{items.map(x => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

/** prompt: đoạn chữ tóm tắt số liệu, được chép khi bấm nút. */
export default function ReviewCard({ rv, prompt }: { rv: Review; prompt: () => string }) {
  const [copied, setCopied] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(prompt()); setCopied('Đã chép. Dán vào Claude hoặc ChatGPT để hỏi thêm.'); }
    catch { setCopied('Trình duyệt không cho chép, thử lại trên máy khác.'); }
    setTimeout(() => setCopied(''), 4000);
  }
  return (
    <section className="card stack">
      <h2>Nhận xét</h2>
      <p className={rv.reliable ? 'review-verdict' : 'review-verdict warn'}>{rv.verdict}</p>
      <Group title="Vì sao kết quả có thể chưa đúng" items={rv.warnings} warn />
      <Group title="Điểm tốt" items={rv.good} />
      <Group title="Cần sửa" items={rv.fix} />
      <Group title="Nên tập" items={rv.practice} />
      <div className="row">
        <button type="button" className="btn-outline" onClick={copy}>Chép kết quả để hỏi AI</button>
      </div>
      <p className="hint">{copied || 'Nhận xét trên do web tự viết từ số liệu, chạy ngay trên máy bạn. Muốn hỏi sâu hơn, bấm nút để chép kết quả rồi dán vào Claude hoặc ChatGPT.'}</p>
    </section>
  );
}
