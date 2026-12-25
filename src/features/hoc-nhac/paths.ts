// Đường dẫn trong mục Học nhạc, gom một chỗ để các trang link đúng.
import { LESSONS } from '../../content/nhac-ly';

/** Trang chọn khóa học (Sổ tay hoặc Nhạc lý căn bản). */
export const HOME = '/hoc-nhac';
/** Khóa Sổ tay nhạc lí: 7 phần, 30 bài. Trang phần là /hoc-nhac/<phần>, bài là /hoc-nhac/<phần>/<bài>. */
export const SO_TAY = '/hoc-nhac/so-tay';
/** Ôn tập: câu hỏi trộn từ nhiều bài (Sổ tay và Nhạc lý căn bản). */
export const ON_TAP = '/hoc-nhac/on-tap';
export const SO_TAY_INFO = { title: 'Sổ tay nhạc lí cho người làm nhạc', short: 'Sổ tay nhạc lí' };
/** Khóa "Nhạc lý căn bản": 4 bài ngắn có câu hỏi cuối bài (đường dẫn cũ giữ là kiem-tra). */
export const QUIZ = '/hoc-nhac/kiem-tra';
export const quizPath = (id: string) => `${QUIZ}/${id}`;
export const QUIZ_GROUP = { title: 'Nhạc lý căn bản', desc: 'Nốt, quãng, gam và hợp âm, có ví dụ nghe ngay và bài kiểm tra cuối mỗi bài.', count: LESSONS.length };
/** Khóa Làm beat: trang khóa, bài ở /hoc-nhac/lam-beat/<bài>. */
export const LAM_BEAT_PATH = '/hoc-nhac/lam-beat';
/** Khóa Tự làm beat từ trang trống: thực hành từng bước trong Phối nhạc. */
export const HAND_BEAT_PATH = '/hoc-nhac/tu-lam-beat';
