// Kiểu dữ liệu của khóa Làm beat: các khối bài học thường, thêm lưới trống bấm được, đoạn beat nghe so sánh và link.
import type { Course as BaseCourse, Lesson as BaseLesson } from '../nhac-cu/types';
import type { Block as BaseBlock } from '../nhac-ly/types';
import type { Kind, LaneId, Level, Track } from '../../features/phoi-nhac/song';

/** Nhạc cụ trong đoạn nghe: [loại, mã nhạc cụ, mã kiểu chơi, chỉnh tiếng]. Mã xem ở content/phoi-nhac. */
export type Voice = [Kind, string, string, Partial<Track>?];
export interface Clip { label: string; bpm: number; prog: string; minor?: boolean; bars?: number; lv?: Level; swing?: number; spb?: 16 | 12; vinyl?: number; voices: Voice[] }

export type Block =
  | BaseBlock
  /** Lưới trống: mỗi hàng một tiếng, chuỗi ký hiệu như trong content/phoi-nhac/kieu.ts. Người học bấm sửa được. */
  | { type: 'grid'; bpm: number; kit: string; swing?: number; rows: [LaneId, string][]; caption?: string }
  | { type: 'clips'; items: Clip[]; caption?: string }              // các nút nghe, để so hai cách phối
  | { type: 'open'; beat: string; text: string }                    // nút mở một beat mẫu trong Phối nhạc
  /** Hình bảng nốt của một nhạc cụ, có nút nghe. song: mã bước (bài sau khi xong bước đó) hoặc mã công thức ở content/tu-lam-beat. bars: chỉ hiện mấy ô nhịp đầu. */
  | { type: 'board'; song: string; kind: Kind; bars?: number; caption?: string }
  | { type: 'practice'; step: string; text: string }                // nút mở Phối nhạc ở đúng bước hướng dẫn
  | { type: 'recipe'; id: string; text: string }                    // nút mở bài đã làm theo công thức
  | { type: 'image'; src: string; w: number; h: number; alt: string; caption?: string } // ảnh trong public/
  | { type: 'links'; items: { name: string; url: string; note: string }[] };

export type Lesson = BaseLesson<Block>;
export type Course = BaseCourse<Block>;
