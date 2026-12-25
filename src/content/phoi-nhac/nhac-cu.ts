// Danh sách nhạc cụ của mục Phối nhạc: bộ cơ bản ở đây, bộ đầy đủ cho Dân chuyên ở nhac-cu-chuyen.ts. file: có bản thu trong public/phoi-nhac/<mã>.mp3; không có thì web tự tạo tiếng (features/phoi-nhac/synth.ts).
import type { Kind } from '../../features/phoi-nhac/song.ts';
import { PRO } from './nhac-cu-chuyen.ts';

export interface Instrument {
  id: string; name: string; group: string; kinds: Kind[];
  file?: boolean;
  gain: number;       // cân cho các nhạc cụ to ngang nhau
  rel: number;        // nhả phím xong ngân thêm mấy giây
  program: number;    // số nhạc cụ khi xuất MIDI
  pro?: boolean;      // chỉ hiện ở chế độ Dân chuyên
}
const i = (id: string, name: string, group: string, kinds: Kind[], gain: number, rel: number, program: number, file = true): Instrument => ({ id, name, group, kinds, gain, rel, program, file });
const HL: Kind[] = ['chord', 'lead'];

const BASIC: Instrument[] = [
  i('trong-that', 'Trống thật', 'Trống', ['drum'], 2.5, 0.05, 0), i('trong-rock', 'Trống rock', 'Trống', ['drum'], 1.67, 0.05, 16), i('trong-choi', 'Trống chổi', 'Trống', ['drum'], 2.53, 0.05, 40),
  i('trong-808', 'Trống 808', 'Trống', ['drum'], 1.27, 0.05, 25, false), i('trong-dance', 'Trống dance', 'Trống', ['drum'], 1.07, 0.05, 24, false), i('trong-lofi', 'Trống lo-fi', 'Trống', ['drum'], 1.44, 0.05, 0, false),
  i('bass', 'Bass điện', 'Bass', ['bass'], 1.54, 0.08, 33), i('bass-dung', 'Bass đứng', 'Bass', ['bass'], 1.65, 0.1, 32), i('bass-808', 'Bass 808', 'Bass', ['bass'], 0.73, 0.06, 38, false), i('bass-tong-hop', 'Bass điện tử', 'Bass', ['bass'], 0.83, 0.06, 38, false), i('bass-sub', 'Bass trầm mịn', 'Bass', ['bass'], 0.93, 0.06, 39, false),
  i('piano', 'Piano', 'Phím', HL, 1.54, 0.3, 0), i('dan-dien', 'Piano điện', 'Phím', HL, 0.51, 0.25, 4), i('organ', 'Organ', 'Phím', HL, 0.81, 0.08, 16), i('accordion', 'Phong cầm', 'Phím', HL, 0.97, 0.1, 21), i('hop-nhac', 'Hộp nhạc', 'Phím', HL, 1.4, 1, 10), i('chuong', 'Chuông rung', 'Phím', HL, 0.84, 0.8, 11),
  i('guitar-go', 'Guitar thùng', 'Dây gảy', HL, 0.95, 0.2, 24), i('guitar-thep', 'Guitar dây thép', 'Dây gảy', HL, 1.16, 0.2, 25), i('guitar-dien', 'Guitar điện', 'Dây gảy', HL, 1.41, 0.15, 27), i('guitar-bit', 'Guitar chặn dây', 'Dây gảy', HL, 2.03, 0.1, 28), i('guitar-reo', 'Guitar rè', 'Dây gảy', HL, 0.74, 0.1, 30),
  i('dan-tranh', 'Đàn koto (gần đàn tranh)', 'Dây gảy', HL, 1.7, 0.6, 107), i('harp', 'Đàn hạc', 'Dây gảy', HL, 1.19, 0.8, 46),
  i('day', 'Dàn dây', 'Dây kéo, hơi', HL, 1.14, 0.35, 48), i('day-bung', 'Dàn dây bật', 'Dây kéo, hơi', HL, 2.16, 0.3, 45), i('violin', 'Violin', 'Dây kéo, hơi', HL, 0.71, 0.2, 40), i('cello', 'Cello', 'Dây kéo, hơi', HL, 0.58, 0.25, 42),
  i('sao', 'Sáo', 'Dây kéo, hơi', HL, 0.67, 0.15, 73), i('sax', 'Saxophone', 'Dây kéo, hơi', HL, 0.61, 0.12, 65), i('ken', 'Dàn kèn', 'Dây kéo, hơi', HL, 1.03, 0.12, 61), i('hop-xuong', 'Hợp xướng', 'Dây kéo, hơi', HL, 0.96, 0.4, 52),
  i('pad', 'Pad ấm', 'Điện tử', HL, 0.7, 0.7, 89, false), i('supersaw', 'Supersaw', 'Điện tử', HL, 1.03, 0.15, 81, false), i('pluck', 'Pluck', 'Điện tử', HL, 1.05, 0.25, 90, false), i('lead', 'Lead điện tử', 'Điện tử', HL, 0.4, 0.1, 80, false), i('chuong-fm', 'Chuông điện tử', 'Điện tử', HL, 0.67, 0.8, 98, false),
];
export const INSTRUMENTS: Instrument[] = [...BASIC, ...Object.entries(PRO).flatMap(([group, rows]) => rows.map(([id, name, gain, rel, program, kinds]): Instrument => ({ id, name, group, kinds, gain, rel, program, file: true, pro: true })))];
/** Giữ chỗ cho lớp lấy tiếng từ file của người dùng (features/phoi-nhac/file-rieng/), không hiện trong danh sách chọn. */
export const FILE_INST = i('file-rieng', 'File của bạn', 'File', [], 1, 0.02, 0, false);
/** Giọng dẫn máy hát để thử beat (features/phoi-nhac/kiem-tra/), không hiện trong danh sách chọn. */
export const GUIDE_INST = i('giong-dan', 'Giọng dẫn', 'Giọng', [], 1.7, 0.08, 53, false);
const BY_ID = new Map([...INSTRUMENTS, FILE_INST, GUIDE_INST].map(i => [i.id, i]));
export const instOf = (id: string) => BY_ID.get(id) ?? INSTRUMENTS[0];
export const KIND_NAME: Record<Kind, string> = { drum: 'Trống', bass: 'Bass', chord: 'Hợp âm', lead: 'Giai điệu' };
