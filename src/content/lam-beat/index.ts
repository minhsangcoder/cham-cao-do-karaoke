// Khóa Làm beat trong mục Học nhạc: thứ tự bài. Thêm bài mới: tạo file trong thư mục này rồi thêm vào lessons.
import type { Course } from './types';
import { LAM_BEAT_INFO } from './info';
import beatLaGi from './01-beat-la-gi';
import nhipVaLuoi from './02-nhip-va-luoi';
import trongCoBan from './03-trong-co-ban';
import trongCoHon from './04-trong-co-hon';
import hopAmChoBeat from './05-hop-am-cho-beat';
import hopAmMau from './06-hop-am-mau';
import bass from './07-bass';
import giaiDieu from './08-giai-dieu';
import chonTieng from './09-chon-tieng';
import cauTruc from './10-cau-truc';
import congThuc from './11-cong-thuc-the-loai';
import mixBeat from './12-mix-beat';
import beatChoGiong from './13-beat-cho-giong-hat';
import banQuyen from './14-ban-quyen';
import thucHanh from './15-thuc-hanh';

export const LAM_BEAT: Course = {
  id: LAM_BEAT_INFO.id, title: LAM_BEAT_INFO.title, summary: LAM_BEAT_INFO.summary,
  intro: 'Khóa dành cho người chưa từng làm beat, học tới đâu nghe và bấm thử tới đó.',
  lessons: [beatLaGi, nhipVaLuoi, trongCoBan, trongCoHon, hopAmChoBeat, hopAmMau, bass, giaiDieu, chonTieng, cauTruc, congThuc, mixBeat, beatChoGiong, banQuyen, thucHanh],
};
