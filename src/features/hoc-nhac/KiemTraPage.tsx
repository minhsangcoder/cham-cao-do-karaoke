// /hoc-nhac/kiem-tra: danh sách bài Nhạc lý căn bản có bài kiểm tra.
import { Link } from 'react-router-dom';
import { COURSE, LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress } from './progress';
import { HOME, quizPath } from './paths';
import ProgressCard from './ProgressCard';
import { HOC_NHAC } from '../../content/huong-dan';
import PageHead from '../../components/PageHead';
import css from './HocNhac.module.css';

export default function KiemTraPage() {
  useRemoteVersion();
  const p = getQuizProgress();
  const done = LESSONS.filter(l => p[l.id]?.done).length;
  const next = LESSONS.find(l => !p[l.id]?.done) ?? LESSONS[0];
  return (
    <div className="page">
      <PageHead title={COURSE.title} back={[[HOME, 'Học nhạc']]} guide={HOC_NHAC} />
      <ProgressCard done={done} total={LESSONS.length} label="bài đã đạt" next={quizPath(next.id)} note={next.title} />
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
    </div>
  );
}
