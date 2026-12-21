// Kiến thức âm nhạc: các dòng nhạc, thể loại của Việt Nam và 5 nền âm nhạc lớn. Mỗi vùng một file.
// Thêm dòng nhạc: thêm một mục vào mảng `genres` trong file của vùng đó. Thêm vùng: tạo file mới theo kiểu Region rồi thêm vào REGIONS.
import VN from './viet-nam';
import US from './my';
import UK from './anh';
import KR from './han-quoc';
import CN from './trung-quoc';
import JP from './nhat-ban';

export type { Genre, Region } from './types';
export const REGIONS = [VN, US, UK, KR, CN, JP];
