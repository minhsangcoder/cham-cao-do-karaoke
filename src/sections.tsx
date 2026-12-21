// Danh sách các mục của web: menu bên trái và đường dẫn trang đều lấy từ đây.
// Thêm mục mới: tạo trang trong src/pages/, thêm icon ở components/Icons.tsx (nếu cần), rồi thêm một phần tử vào SECTIONS.
// Trang chỉ được tải khi người dùng mở mục đó (lazy), nên thêm mục không làm web nặng lúc mở.
/* oxlint-disable react/only-export-components -- file khai báo danh sách mục, không phải component */
import { lazy, type ComponentType, type LazyExoticComponent, type ReactNode } from 'react';
import { IconBook, IconDuet, IconGame, IconGlobe, IconKeys, IconMic, IconNotes, IconVoice, IconWave } from './components/Icons';

type Page = LazyExoticComponent<ComponentType>;

export interface Section {
  path: string;                 // đường dẫn chính, cũng là link trên menu
  label: string;                // tên trên menu
  icon: ReactNode;
  page: Page;                   // trang ở đường dẫn chính
  sub?: [string, Page][];       // trang con: [đường dẫn, trang], ví dụ bài học
}

const ScorePage = lazy(() => import('./pages/ScorePage'));
const HocNhacPage = lazy(() => import('./pages/HocNhacPage'));

/** Thứ tự ở đây là thứ tự trên menu. */
export const SECTIONS: Section[] = [
  { path: '/', label: 'Chấm bài hát', icon: <IconWave />, page: ScorePage },
  { path: '/ca-si', label: 'So với ca sĩ', icon: <IconDuet />, page: lazy(() => import('./pages/SingerPage')) },
  { path: '/thanh', label: 'Luyện thanh', icon: <IconVoice />, page: lazy(() => import('./pages/VocalPage')) },
  { path: '/hat', label: 'Hát theo nốt', icon: <IconMic />, page: lazy(() => import('./pages/SingPage')) },
  { path: '/dan', label: 'Đoán nốt', icon: <IconKeys />, page: lazy(() => import('./pages/EarPage')) },
  {
    path: '/hoc', label: 'Nhạc lý', icon: <IconBook />, page: lazy(() => import('./pages/CoursesPage')),
    sub: [['/hoc/:id', lazy(() => import('./pages/LessonPage'))]],
  },
  {
    path: '/hoc-nhac', label: 'Học nhạc', icon: <IconNotes />, page: HocNhacPage,
    sub: [['/hoc-nhac/:nhom', HocNhacPage], ['/hoc-nhac/:nhom/:bai', lazy(() => import('./pages/HocNhacLessonPage'))]],
  },
  { path: '/kien-thuc', label: 'Kiến thức âm nhạc', icon: <IconGlobe />, page: lazy(() => import('./pages/KnowledgePage')) },
  { path: '/sfx', label: 'Tạo SFX', icon: <IconGame />, page: lazy(() => import('./pages/SfxPage')) },
];

/** Trang không có trên menu. */
export const HIDDEN_ROUTES: [string, Page][] = [
  ['/rieng-tu', lazy(() => import('./pages/PrivacyPage'))],
];

/** Trang hiện khi đường dẫn không khớp mục nào. */
export const FALLBACK_PAGE: Page = ScorePage;
