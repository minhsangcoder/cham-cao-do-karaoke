// /hoc-nhac/tu-lam-beat: danh sách bài của khóa Tự làm beat từ trang trống.
import { HOC_NHAC } from '../../content/huong-dan';
import { HAND_BEAT } from '../../content/tu-lam-beat';
import CourseView from '../hoc-nhac/CourseView';
import { HAND_BEAT_PATH, HOME } from '../hoc-nhac/paths';

export default function HandBeatPage() {
  return <CourseView course={HAND_BEAT} back={[[HOME, 'Học nhạc']]} path={HAND_BEAT_PATH} guide={HOC_NHAC} />;
}
