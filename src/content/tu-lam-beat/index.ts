// Khóa Tự làm beat từ trang trống: thứ tự bài. Thêm bài mới: tạo file trong thư mục này, thêm vào lessons và sửa số bài ở info.ts.
import type { Course } from '../lam-beat/types';
import baCongThuc from './11-ba-cong-thuc';
import bass from './06-bass';
import chinhTieng from './10-chinh-tieng';
import choiTay from './08-choi-tay';
import docBangNot from './02-doc-bang-not';
import dungBai from './09-dung-bai';
import giaiDieu from './07-giai-dieu';
import fileCuaBan from './12-file-cua-ban';
import goRoi from './13-go-roi';
import hopAm from './05-hop-am';
import { HAND_BEAT_INFO } from './info';
import lamQuen from './01-lam-quen';
import trongCoHon from './04-trong-co-hon';
import trongDauTien from './03-trong-dau-tien';

export const HAND_BEAT: Course = {
  id: HAND_BEAT_INFO.id, title: HAND_BEAT_INFO.title, summary: HAND_BEAT_INFO.summary,
  intro: 'Khóa làm một beat từ trang trống tới khi tải về, dành cho người chưa biết gì.',
  lessons: [lamQuen, docBangNot, trongDauTien, trongCoHon, hopAm, bass, giaiDieu, choiTay, dungBai, chinhTieng, baCongThuc, fileCuaBan, goRoi],
};
