import { Link } from 'react-router-dom';
import { COURSE, LESSONS } from '../content';
import { getProgress } from '../lib/progress';
import { useRemoteVersion } from '../lib/storage';

export default function CoursesPage() {
  useRemoteVersion();
  const p = getProgress();
  const done = LESSONS.filter(l => p[l.id]?.done).length;
  const next = LESSONS.find(l => !p[l.id]?.done) ?? LESSONS[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted">Khóa học</p>
        <h1>{COURSE.title}</h1>
        <p className="muted">{COURSE.summary}</p>
      </header>
      <div className="card row between">
        <div className="row" style={{ gap: 14 }}>
          <div className="progress-ring" style={{ ['--p' as string]: (done / LESSONS.length) * 100 }} />
          <div><b>{done}/{LESSONS.length} bài đã đạt</b><p className="small muted">Đạt khi bài kiểm tra đúng từ 70% trở lên. Tiến độ lưu trên máy này.</p></div>
        </div>
        <Link className="btn btn-primary" to={`/hoc/${next.id}`}>{done ? 'Học tiếp' : 'Bắt đầu học'}</Link>
      </div>
      <div className="grid-cards">
        {LESSONS.map((l, i) => {
          const s = p[l.id];
          return (
            <Link key={l.id} to={`/hoc/${l.id}`} className="card hover stack" style={{ textDecoration: 'none', gap: 10 }}>
              <div className="row between"><span className="small muted">Bài {i + 1} · {l.minutes} phút</span>
                {s && <span className={'badge' + (s.done ? ' done' : '')}>{s.done ? 'Đã đạt' : 'Chưa đạt'} {s.best}/{s.total}</span>}</div>
              <h3>{l.title}</h3>
              <p className="small muted">{l.summary}</p>
            </Link>
          );
        })}
      </div>
      <p className="small muted">Bài mới sẽ được bổ sung dần.</p>
    </div>
  );
}
