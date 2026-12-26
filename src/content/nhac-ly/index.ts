// Lộ trình nhạc lý 7 bậc: thứ tự bậc và bài. Trang chỉ cần số bài thì dùng info.ts cho nhẹ.
import type { Lesson, Stage } from './types';
import amThanh from './bac-1/01-am-thanh';
import tenNot from './bac-1/02-ten-not';
import nuaCung from './bac-1/03-cung-nua-cung';
import khoaSol from './bac-2/01-khuong-khoa-sol';
import khoaFa from './bac-2/02-khoa-fa-khoa-do';
import docNot from './bac-2/03-doc-not';
import hinhNot from './bac-3/01-hinh-not';
import dauLang from './bac-3/02-dau-lang';
import chamNoi from './bac-3/03-cham-noi';
import oNhip from './bac-4/01-o-nhip';
import donPhuc from './bac-4/02-nhip-don-phuc';
import honHop from './bac-4/03-hon-hop-lay-da';
import tempo from './bac-4/04-tempo-dao-phach';
import soQuang from './bac-5/01-so-quang';
import tenQuang from './bac-5/02-ten-quang';
import ngheQuang from './bac-5/03-nghe-quang';
import gamTruong from './bac-6/01-gam-truong';
import gamThu from './bac-6/02-gam-thu';
import hoaBieu from './bac-6/03-hoa-bieu';
import nguCung from './bac-6/04-bac-ngu-cung';
import hopAmBa from './bac-7/01-hop-am-ba';
import daoBay from './bac-7/02-dao-bay';
import vongHopAm from './bac-7/03-vong-hop-am';

export const STAGES: Stage[] = [
  { id: 'not-nhac', title: 'Nốt nhạc', summary: 'Tên nốt, phím đàn, nửa cung', lessons: [amThanh, tenNot, nuaCung] },
  { id: 'khuong-nhac', title: 'Khuông nhạc', summary: 'Khóa Sol, khóa Fa, khóa Đô', lessons: [khoaSol, khoaFa, docNot] },
  { id: 'truong-do', title: 'Trường độ', summary: 'Hình nốt, dấu lặng, chấm, nối', lessons: [hinhNot, dauLang, chamNoi] },
  { id: 'nhip', title: 'Nhịp', summary: 'Nhịp đơn, phức, hỗn hợp, lấy đà', lessons: [oNhip, donPhuc, honHop, tempo] },
  { id: 'quang', title: 'Quãng', summary: 'Khoảng cách giữa hai nốt', lessons: [soQuang, tenQuang, ngheQuang] },
  { id: 'gam', title: 'Gam', summary: 'Trưởng, thứ, hóa biểu, ngũ cung', lessons: [gamTruong, gamThu, hoaBieu, nguCung] },
  { id: 'hop-am', title: 'Hợp âm', summary: 'Hợp âm ba, bảy, vòng hợp âm', lessons: [hopAmBa, daoBay, vongHopAm] },
];

export const LESSONS: Lesson[] = STAGES.flatMap(s => s.lessons);
export const stageOf = (l: Lesson) => STAGES.findIndex(s => s.lessons.includes(l));
