// Trang danh sách bài của một khóa có kiểm tra cuối bài (Piano, Guitar, Làm beat): tiến độ, bài học tiếp, thẻ từng bài.
import { Link } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import type { Guide } from '../../content/huong-dan/types';
import type { Course } from '../../content/nhac-cu/types';
import { useRemoteVersion } from '../../lib/storage';
import { doneCount, getScores, scoreId } from './courseScores';
import ProgressCard from './ProgressCard';
import css from './HocNhac.module.css';

/** back: các trang cha. path: đường dẫn trang khóa, bài nằm ở <path>/<mã bài>. */
export default function CourseView({ course, back, path, guide }: { course: Course<unknown>; back: [string, string][]; path: string; guide: Guide }) {
  useRemoteVersion();
  const p = getScores(), ids = course.lessons.map(l => l.id);
  const next = course.lessons.find(l => !p[scoreId(course.id, l.id)]?.done) ?? course.lessons[0];
  return (
    <div className="page">
      <PageHead title={course.title} back={back} guide={guide} />
      <ProgressCard done={doneCount(course.id, ids, p)} total={ids.length} label="bài đã đạt" next={`${path}/${next.id}`} note={next.title} />
      <div className="grid-cards">
        {course.lessons.map((l, i) => {
          const s = p[scoreId(course.id, l.id)];
          return (
            <Link key={l.id} to={`${path}/${l.id}`} className={`card hover stack ${css.lesson}`}>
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
