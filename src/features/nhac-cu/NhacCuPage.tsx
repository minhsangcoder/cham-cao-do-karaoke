// /nhac-cu: chọn khóa Piano hoặc Guitar. /nhac-cu/:khoa: danh sách bài của một khóa và tiến độ.
import { Link, useParams } from 'react-router-dom';
import { COURSES } from '../../content/nhac-cu';
import { useRemoteVersion } from '../../lib/storage';
import CourseView from '../hoc-nhac/CourseView';
import { doneCount, getScores } from '../hoc-nhac/courseScores';
import { HOME, coursePath } from './paths';
import { NHAC_CU } from '../../content/huong-dan';
import PageHead from '../../components/PageHead';
import css from './NhacCu.module.css';

export default function NhacCuPage() {
  useRemoteVersion();
  const { khoa } = useParams();
  const course = COURSES.find(c => c.id === khoa);
  return course ? <CourseView course={course} back={[[HOME, 'Học nhạc cụ']]} path={coursePath(course.id)} guide={NHAC_CU} /> : <Chooser />;
}

function Chooser() {
  const p = getScores();
  return (
    <div className="page">
      <PageHead title="Học nhạc cụ" guide={NHAC_CU} />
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
    </div>
  );
}
