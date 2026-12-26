// Đường dẫn trong mục Học nhạc, gom một chỗ để các trang link đúng.
import { THEORY_INFO } from '../../content/nhac-ly/info';

/** Trang chọn khóa học (Sổ tay, lộ trình nhạc lý, làm beat). */
export const HOME = '/hoc-nhac';
/** Khóa Sổ tay nhạc lí: 7 phần, 30 bài. Trang phần là /hoc-nhac/<phần>, bài là /hoc-nhac/<phần>/<bài>. */
export const SO_TAY = '/hoc-nhac/so-tay';
/** Ôn tập: câu hỏi trộn từ nhiều bài (Sổ tay, lộ trình nhạc lý, làm beat). */
export const ON_TAP = '/hoc-nhac/on-tap';
export const SO_TAY_INFO = { title: 'Sổ tay nhạc lí cho người làm nhạc', short: 'Sổ tay nhạc lí' };
/** Lộ trình nhạc lý 7 bậc (trước là khóa Nhạc lý căn bản 4 bài, đường dẫn cũ giữ là kiem-tra). */
export const QUIZ = '/hoc-nhac/kiem-tra';
export const quizPath = (id: string) => `${QUIZ}/${id}`;
/** Kiểm tra gộp cả một bậc, bậc đếm từ 1. */
export const stageTestPath = (bac: number) => `${QUIZ}/vuot-bac/${bac}`;
export const QUIZ_GROUP = { title: THEORY_INFO.title };
/** Khóa Làm beat: trang khóa, bài ở /hoc-nhac/lam-beat/<bài>. */
export const LAM_BEAT_PATH = '/hoc-nhac/lam-beat';
/** Khóa Tự làm beat từ trang trống: thực hành từng bước trong Phối nhạc. */
export const HAND_BEAT_PATH = '/hoc-nhac/tu-lam-beat';
