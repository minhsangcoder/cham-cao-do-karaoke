// Khóa Piano cơ bản: thứ tự bài. Thêm bài mới: tạo file trong thư mục này rồi thêm vào LESSONS.
import type { Course } from '../types';
import banPhim from './01-ban-phim';
import tuThe from './02-tu-the';
import namNgon from './03-nam-ngon';
import docNot from './04-doc-not';
import nhip from './05-nhip';
import gam from './06-gam';
import hopAm from './07-hop-am';
import haiTay from './08-hai-tay';

export const PIANO: Course = {
  id: 'piano',
  title: 'Piano cơ bản',
  summary: 'Từ nhận mặt phím đàn, tư thế, đọc nốt, giữ nhịp đến gam, hợp âm và đệm hát bằng hai tay.',
  intro: 'Khóa dành cho người chưa từng học đàn. Dùng được cho piano cơ, đàn điện và organ. Mỗi bài có bàn phím bấm thử, ví dụ nghe ngay và bài kiểm tra cuối bài.',
  lessons: [banPhim, tuThe, namNgon, docNot, nhip, gam, hopAm, haiTay],
};
