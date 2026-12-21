// /hoc-nhac/kiem-tra: danh sách bài Nhạc lý căn bản có bài kiểm tra.
import { Link } from 'react-router-dom';
import { COURSE, LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress } from './progress';
import { HOME, QUIZ_GROUP, quizPath } from './paths';
import ProgressCard from './ProgressCard';
import css from './HocNhac.module.css';

export default function KiemTraPage() {
  useRemoteVersion();
  const p = getQuizProgress();
  const done = LESSONS.filter(l => p[l.id]?.done).length;
  const next = LESSONS.find(l => !p[l.id]?.done) ?? LESSONS[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học nhạc</Link> · {QUIZ_GROUP.title}</p>
        <h1>{COURSE.title}</h1>
        <p className="muted">{COURSE.summary}</p>
      </header>
      <ProgressCard done={done} total={LESSONS.length} label="bài đã đạt" next={quizPath(next.id)}
        note="Đạt khi bài kiểm tra đúng từ 70% trở lên. Đăng nhập thì tiến độ được lưu vào tài khoản." />
      <div className="grid-cards">
        {LESSONS.map((l, i) => {
          const s = p[l.id];
          return (
            <Link key={l.id} to={quizPath(l.id)} className={`card hover stack ${css.group}`}>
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
