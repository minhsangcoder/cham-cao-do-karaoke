// Thẻ "Nhận xét": lời nhận xét viết bằng luật và nút chép kết quả để hỏi thêm AI.
import { useState } from 'react';
import type { CompareResult } from './compare';
import { promptFor, reviewFor } from './review';
import css from './SoVoiCaSi.module.css';

function Group({ title, items, cls }: { title: string; items: string[]; cls?: string }) {
  if (!items.length) return null;
  return (
    <div className={cls}>
      <h3>{title}</h3>
      <ul className="bullets">{items.map(x => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}

export default function ReviewCard({ r, off }: { r: CompareResult; off: number }) {
  const rv = reviewFor(r, off);
  const [copied, setCopied] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(promptFor(r, off, rv)); setCopied('Đã chép. Dán vào Claude hoặc ChatGPT để hỏi thêm.'); }
    catch { setCopied('Trình duyệt không cho chép, thử lại trên máy khác.'); }
    setTimeout(() => setCopied(''), 4000);
  }
  return (
    <section className="card stack">
      <h2>Nhận xét</h2>
      <p className={rv.reliable ? css.verdict : css.verdictWarn}>{rv.verdict}</p>
      <Group title="Vì sao kết quả có thể chưa đúng" items={rv.warnings} cls={css.warnBox} />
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
