// Thẻ "Nhận xét" dùng chung: lời nhận xét viết bằng luật và nút chép kết quả để hỏi thêm AI.
import { useState } from 'react';
import CardHead from './CardHead';
import type { Review } from '../lib/review';

/** Một nhóm nhận xét, bấm tên nhóm để mở. Chỉ mở sẵn nhóm quan trọng nhất cho đỡ chữ. */
function Group({ title, items, open }: { title: string; items: string[]; open?: boolean }) {
  if (!items.length) return null;
  return (
    <details className="review-group" open={open}>
      <summary><h3>{title}</h3><span className="badge">{items.length}</span></summary>
      <ul className="bullets">{items.map(x => <li key={x}>{x}</li>)}</ul>
    </details>
  );
}

/** prompt: đoạn chữ tóm tắt số liệu, được chép khi bấm nút. */
export default function ReviewCard({ rv, prompt }: { rv: Review; prompt: () => string }) {
  const [copied, setCopied] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(prompt()); setCopied('Đã chép'); }
    catch { setCopied('Không chép được'); }
    setTimeout(() => setCopied(''), 2000);
  }
  return (
    <section className="card stack">
      <CardHead title="Nhận xét" info="Nhận xét do web tự viết từ số liệu, chạy ngay trên máy bạn. Muốn hỏi sâu hơn thì chép kết quả rồi dán vào Claude hoặc ChatGPT.">
        <button type="button" className="btn-outline" onClick={copy}>{copied || 'Chép để hỏi AI'}</button>
      </CardHead>
      <p className={rv.reliable ? 'review-verdict' : 'review-verdict warn'}>{rv.verdict}</p>
      {rv.warnings.length > 0 && <div className="review-warn"><h3>Vì sao kết quả có thể chưa đúng</h3><ul className="bullets">{rv.warnings.map(x => <li key={x}>{x}</li>)}</ul></div>}
      <div>
        <Group title="Cần sửa" items={rv.fix} open />
        <Group title="Nên tập" items={rv.practice} />
        <Group title="Điểm tốt" items={rv.good} open={!rv.fix.length} />
      </div>
    </section>
  );
}
