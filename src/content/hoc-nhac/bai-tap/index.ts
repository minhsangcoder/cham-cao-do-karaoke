// Bài tập và câu hỏi cuối mỗi bài Sổ tay, theo id bài (id của mục trong muc.gen.ts).
// Thêm câu: mở file của phần đó và thêm vào mảng của bài. Đáp án đúng đặt đầu tiên, lúc hiện sẽ được xáo.
import type { Question } from '../../nhac-ly/types';
import { NEN_TANG } from './nen-tang';
import { HOA_AM } from './hoa-am';
import { SANG_TAC } from './sang-tac';
import { SAN_XUAT } from './san-xuat';
import { ABLETON_THUC_HANH } from './ableton-thuc-hanh';

export const BAI_TAP: Record<string, Question[]> = { ...NEN_TANG, ...HOA_AM, ...SANG_TAC, ...SAN_XUAT, ...ABLETON_THUC_HANH };
