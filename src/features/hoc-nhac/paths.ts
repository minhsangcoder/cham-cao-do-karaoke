// Đường dẫn trong mục Học nhạc, gom một chỗ để các trang link đúng.
import { LESSONS } from '../../content/nhac-ly';

export const HOME = '/hoc-nhac';
/** Nhóm "Kiểm tra nhạc lý": 4 bài Nhạc lý căn bản có câu hỏi cuối bài. */
export const QUIZ = '/hoc-nhac/kiem-tra';
export const quizPath = (id: string) => `${QUIZ}/${id}`;
export const QUIZ_GROUP = { title: 'Kiểm tra nhạc lý', desc: 'Nốt, quãng, gam và hợp âm, có ví dụ nghe ngay và bài kiểm tra cuối mỗi bài.', count: LESSONS.length };
