// Beat mẫu có sẵn. Do MV Gym tự soạn nên ai cũng được dùng miễn phí, kể cả để đăng bài hát hay kiếm tiền, không cần ghi nguồn.
// Mở ra là một bài phối đầy đủ, sửa được từng nốt. Hợp âm viết ở Đô trưởng hoặc La thứ rồi web dời sang tông `key` (0 là Đô, 9 là La).
import type { Recipe } from '../../features/phoi-nhac/build.ts';

export interface SampleBeat extends Recipe { id: string; mood: string }
export const BEATS: SampleBeat[] = [
  { id: 'mua-dau-ha', name: 'Mưa đầu hạ', style: 'ballad', mood: 'Buồn, chậm', bpm: 70, key: 0 },
  { id: 'pho-len-den', name: 'Phố lên đèn', style: 'vpop', mood: 'Tươi, bắt tai', bpm: 102, key: 9 },
  { id: 'hien-nha', name: 'Hiên nhà', style: 'acoustic', mood: 'Mộc, ấm', bpm: 92, key: 7, verse: 'C G Am F', pre: 'Dm G Em Am', chorus: 'F G Em Am F G C C7' },
  { id: 'hai-gio-sang', name: 'Hai giờ sáng', style: 'lofi', mood: 'Thư giãn', bpm: 76, key: 2 },
  { id: 'khong-tra-loi', name: 'Không trả lời', style: 'rnb', mood: 'Mượt, đêm', bpm: 74, key: 4 },
  { id: 'so-khong', name: 'Số không', style: 'trap', mood: 'Tối, rap', bpm: 142, key: 5 },
  { id: 'hem-cut', name: 'Hẻm cụt', style: 'drill', mood: 'Gắt, rap', bpm: 142, key: 1 },
  { id: 'bang-cu', name: 'Băng cũ', style: 'boombap', mood: 'Hoài cổ, rap', bpm: 88, key: 0 },
  { id: 'nhay-tiep-di', name: 'Nhảy tiếp đi', style: 'house', mood: 'Sôi động', bpm: 124, key: 6 },
  { id: 'san-gach', name: 'Sân gạch', style: 'dance', mood: 'Vui, nhún', bpm: 120, key: 9 },
  { id: 'ben-song-chieu', name: 'Bến sông chiều', style: 'bolero', mood: 'Trữ tình', bpm: 86, key: 2 },
  { id: 'thu-cho-em', name: 'Thư chờ em', style: 'slowrock', mood: 'Da diết', bpm: 62, key: 7 },
  { id: 'gio-nguoc', name: 'Gió ngược', style: 'rock', mood: 'Mạnh mẽ', bpm: 132, key: 4 },
  { id: 'xe-may-dem', name: 'Xe máy đêm', style: 'citypop', mood: 'Bay, retro', bpm: 110, key: 3 },
  { id: 'trang-ve-lang', name: 'Trăng về làng', style: 'dangian', mood: 'Âm hưởng dân ca', bpm: 82, key: 7 },
];
