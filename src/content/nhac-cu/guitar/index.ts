// Khóa Guitar cơ bản: thứ tự bài. Thêm bài mới: tạo file trong thư mục này rồi thêm vào LESSONS. Thế bấm hợp âm ở hop-am.ts.
import type { Course } from '../types';
import lamQuen from './01-lam-quen';
import tuThe from './02-tu-the';
import lenDay from './03-len-day';
import docTab from './04-doc-tab';
import hopAm from './05-hop-am';
import quat from './06-quat';
import rai from './07-rai';
import hopAmChan from './08-hop-am-chan';

export const GUITAR: Course = {
  id: 'guitar',
  title: 'Guitar cơ bản',
  summary: 'Từ ôm đàn, lên dây, đọc tab, sáu hợp âm đầu tiên đến quạt chả, rải ngón và hợp âm chặn để đệm hát.',
  intro: 'Khóa dành cho người chưa từng cầm đàn, dùng được cho guitar classic và acoustic. Mỗi bài có sơ đồ hợp âm bấm nghe được, tab, ví dụ nhịp và bài kiểm tra cuối bài.',
  lessons: [lamQuen, tuThe, lenDay, docTab, hopAm, quat, rai, hopAmChan],
};
