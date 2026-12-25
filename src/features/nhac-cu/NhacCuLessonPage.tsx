// /nhac-cu/:khoa/:bai: một bài Piano hoặc Guitar.
import { Link, useParams } from 'react-router-dom';
import { COURSES } from '../../content/nhac-cu';
import LessonView from '../hoc-nhac/LessonView';
import InstrumentBlock from './InstrumentBlocks';
import { HOME, coursePath } from './paths';

export default function NhacCuLessonPage() {
  const { khoa, bai } = useParams(), course = COURSES.find(c => c.id === khoa);
  if (!course) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={HOME}>Về Học nhạc cụ</Link></div>;
  return <LessonView key={`${khoa}/${bai}`} course={course} bai={bai} back={[[HOME, 'Học nhạc cụ']]} path={coursePath(course.id)} block={b => <InstrumentBlock b={b} />} />;
}
