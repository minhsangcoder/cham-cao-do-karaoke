import type { Lesson } from './types';
import notNhac from './lessons/01-not-nhac';
import quang from './lessons/02-quang';
import gam from './lessons/03-gam';
import hopAm from './lessons/04-hop-am';

/** Thứ tự bài trong khóa học. Thêm bài mới vào cuối danh sách. */
export const LESSONS: Lesson[] = [notNhac, quang, gam, hopAm];
export const COURSE = { title: 'Nhạc lý căn bản', summary: 'Từ tên nốt đến hợp âm, có ví dụ nghe ngay và bài kiểm tra cuối mỗi bài.' };
