// /nhac-cu: chọn khóa Piano hoặc Guitar. /nhac-cu/:khoa: danh sách bài của một khóa và tiến độ.
import { Link, useParams } from 'react-router-dom';
import { COURSES } from '../../content/nhac-cu';
import type { Course } from '../../content/nhac-cu/types';
import { useRemoteVersion } from '../../lib/storage';
import ProgressCard from '../hoc-nhac/ProgressCard';
import { doneCount, getScores, scoreId } from './progress';
import { HOME, coursePath, lessonPath } from './paths';
import css from './NhacCu.module.css';

export default function NhacCuPage() {
  useRemoteVersion();
  const { khoa } = useParams();
  const course = COURSES.find(c => c.id === khoa);
  return course ? <CourseView course={course} /> : <Chooser />;
}

function Chooser() {
  const p = getScores();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Học chơi nhạc cụ</h1>
        <p className="muted">Chọn một khóa để bắt đầu. Bài viết cho người chưa từng chơi, đi từng bước, có ví dụ bấm nghe ngay và bài kiểm tra cuối mỗi bài.</p>
      </header>
      <div className={css.courses}>
        {COURSES.map(c => {
          const n = doneCount(c.id, c.lessons.map(l => l.id), p), total = c.lessons.length;
          return (
            <Link key={c.id} to={coursePath(c.id)} className={`card hover stack ${css.course}`}>
              <span className="small muted">{total} bài · có kiểm tra</span>
              <h2>{c.title}</h2>
              <p className="muted">{c.summary}</p>
              <div className="bar"><i style={{ width: (n / total) * 100 + '%' }} /></div>
              <span className="small muted">Đã đạt {n}/{total} bài</span>
              <span className="btn btn-primary">{n ? 'Học tiếp' : 'Vào học'}</span>
            </Link>
          );
        })}
      </div>
      <p className="small muted">Bạn không cần có đàn thật để đọc bài, nhưng có đàn (kể cả đàn điện rẻ hoặc guitar cũ) thì tập theo sẽ tiến bộ nhanh hơn nhiều.</p>
    </div>
  );
}

function CourseView({ course }: { course: Course }) {
  const p = getScores();
  const ids = course.lessons.map(l => l.id);
  const next = course.lessons.find(l => !p[scoreId(course.id, l.id)]?.done) ?? course.lessons[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học chơi nhạc cụ</Link> · {course.title}</p>
        <h1>{course.title}</h1>
        <p className="muted">{course.intro}</p>
      </header>
      <ProgressCard done={doneCount(course.id, ids, p)} total={ids.length} label="bài đã đạt" next={lessonPath(course.id, next.id)}
        note="Học theo thứ tự. Đạt khi bài kiểm tra cuối bài đúng từ 70%. Đăng nhập thì tiến độ được lưu vào tài khoản." />
      <div className="grid-cards">
        {course.lessons.map((l, i) => {
          const s = p[scoreId(course.id, l.id)];
          return (
            <Link key={l.id} to={lessonPath(course.id, l.id)} className={`card hover stack ${css.lesson}`}>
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
