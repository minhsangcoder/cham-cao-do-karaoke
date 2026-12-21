// /hoc-nhac/on-tap: ôn tập bằng câu hỏi trộn ngẫu nhiên từ nhiều bài, chọn phạm vi và số câu; cuối bài gợi ý bài nên đọc lại.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HOME } from './paths';
import { buildReview, SCOPES, type PoolItem } from './reviewPool';
import QuizRunner from './QuizRunner';
import css from './HocNhac.module.css';

const COUNTS = [10, 20, 30];

export default function OnTapPage() {
  const [scope, setScope] = useState('all');
  const [count, setCount] = useState(10);
  const [run, setRun] = useState<{ items: PoolItem[]; n: number } | null>(null);
  const [empty, setEmpty] = useState(false);

  function start() {
    const items = buildReview(scope, count);
    setEmpty(!items.length);
    setRun(items.length ? { items, n: (run?.n ?? 0) + 1 } : null);
  }

  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học nhạc</Link> · Ôn tập</p>
        <h1>Ôn tập</h1>
        <p className="muted">Câu hỏi lấy ngẫu nhiên từ bài tập của các bài, mỗi lần một bộ khác nhau. Làm xong sẽ thấy bài nào nên đọc lại.</p>
      </header>
      <div className="card stack">
        <div>
          <label htmlFor="ontap-scope">Ôn phần nào?</label>
          <select id="ontap-scope" value={scope} onChange={e => setScope(e.target.value)}>
            {SCOPES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>
        <div>
          <label>Số câu</label>
          <div className="seg">{COUNTS.map(c => <button key={c} type="button" aria-pressed={count === c} onClick={() => setCount(c)}>{c} câu</button>)}</div>
        </div>
        <div><button type="button" className="btn-primary" onClick={start}>{run ? 'Làm bộ câu mới' : 'Bắt đầu ôn tập'}</button></div>
        {empty && <p className="error small">Chưa có câu hỏi cho phạm vi này. Nếu chọn “Chỉ bài đã học”, hãy học và đánh dấu vài bài trước.</p>}
      </div>
      {run && (
        <QuizRunner key={run.n} questions={run.items.map(i => i.q)} shuffle
          review={wrong => <ReviewList items={wrong.map(i => run.items[i])} />} />
      )}
    </div>
  );
}

/** Danh sách bài có câu trả lời sai, mỗi bài một dòng, bấm để đọc lại. */
function ReviewList({ items }: { items: PoolItem[] }) {
  const lessons = [...new Map(items.map(i => [i.link, i])).values()];
  if (!lessons.length) return <p className="muted">Không sai câu nào, giỏi lắm!</p>;
  return (
    <div className={`stack tight ${css.reviewList}`}>
      <p className="muted">Nên đọc lại:</p>
      {lessons.map(l => <Link key={l.link} to={l.link}>{l.lesson}</Link>)}
    </div>
  );
}
