// /hoc-nhac/lam-beat: danh sách bài của khóa Làm beat.
import { HOC_NHAC } from '../../content/huong-dan';
import { LAM_BEAT } from '../../content/lam-beat';
import CourseView from '../hoc-nhac/CourseView';
import { HOME, LAM_BEAT_PATH } from '../hoc-nhac/paths';

export default function LamBeatPage() {
  return <CourseView course={LAM_BEAT} back={[[HOME, 'Học nhạc']]} path={LAM_BEAT_PATH} guide={HOC_NHAC} />;
}
