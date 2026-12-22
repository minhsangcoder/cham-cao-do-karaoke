// Danh sách các mục của web: menu bên trái và đường dẫn trang đều lấy từ đây.
// Thêm mục mới: tạo thư mục src/features/<muc>/ có trang (export default), thêm icon ở components/Icons.tsx (nếu cần),
// rồi thêm một phần tử vào SECTIONS. Trang chỉ được tải khi người dùng mở mục đó (lazy), nên thêm mục không làm web nặng lúc mở.
/* oxlint-disable react/only-export-components -- file khai báo danh sách mục, không phải component */
import { lazy, type ComponentType, type LazyExoticComponent, type ReactNode } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { IconDuet, IconGame, IconGlobe, IconGuitar, IconHeadset, IconKeys, IconMic, IconNotes, IconRange, IconScan, IconVoice, IconWave } from './components/Icons';

type Page = LazyExoticComponent<ComponentType> | ComponentType;

export interface Section {
  path: string;                 // đường dẫn chính, cũng là link trên menu
  label: string;                // tên trên menu
  icon: ReactNode;
  page: Page;                   // trang ở đường dẫn chính
  sub?: [string, Page][];       // trang con: [đường dẫn, trang], ví dụ bài học
}

const ScorePage = lazy(() => import('./features/cham-bai/ScorePage'));
const HocNhacPage = lazy(() => import('./features/hoc-nhac/HocNhacPage'));
const NhacCuPage = lazy(() => import('./features/nhac-cu/NhacCuPage'));

/** Thứ tự ở đây là thứ tự trên menu. */
export const SECTIONS: Section[] = [
  { path: '/', label: 'Chấm bài hát', icon: <IconWave />, page: ScorePage },
  { path: '/ca-si', label: 'So với ca sĩ', icon: <IconDuet />, page: lazy(() => import('./features/so-voi-ca-si/SingerPage')) },
  { path: '/song-ca', label: 'Song ca', icon: <IconHeadset />, page: lazy(() => import('./features/song-ca/SongCaPage')) },
  { path: '/phan-tich', label: 'Phân tích bài hát', icon: <IconScan />, page: lazy(() => import('./features/phan-tich/AnalyzePage')) },
  { path: '/giong', label: 'Giọng của bạn', icon: <IconRange />, page: lazy(() => import('./features/giong/GiongPage')) },
  { path: '/thanh', label: 'Luyện thanh', icon: <IconVoice />, page: lazy(() => import('./features/luyen-thanh/VocalPage')) },
  { path: '/hat', label: 'Hát theo nốt', icon: <IconMic />, page: lazy(() => import('./features/hat-theo-not/SingPage')) },
  { path: '/dan', label: 'Đoán nốt', icon: <IconKeys />, page: lazy(() => import('./features/doan-not/EarPage')) },
  {
    path: '/hoc-nhac', label: 'Học nhạc', icon: <IconNotes />, page: HocNhacPage,
    sub: [
      // Đường dẫn cố định (kiem-tra) được ưu tiên hơn :nhom nên không bị nhầm thành một nhóm sổ tay.
      ['/hoc-nhac/kiem-tra', lazy(() => import('./features/hoc-nhac/KiemTraPage'))],
      ['/hoc-nhac/kiem-tra/:id', lazy(() => import('./features/hoc-nhac/KiemTraLessonPage'))],
      ['/hoc-nhac/on-tap', lazy(() => import('./features/hoc-nhac/OnTapPage'))],
      ['/hoc-nhac/:nhom', HocNhacPage],
      ['/hoc-nhac/:nhom/:bai', lazy(() => import('./features/hoc-nhac/HocNhacLessonPage'))],
    ],
  },
  {
    path: '/nhac-cu', label: 'Học chơi nhạc cụ', icon: <IconGuitar />, page: NhacCuPage,
    sub: [
      ['/nhac-cu/:khoa', NhacCuPage],
      ['/nhac-cu/:khoa/:bai', lazy(() => import('./features/nhac-cu/NhacCuLessonPage'))],
    ],
  },
  { path: '/kien-thuc', label: 'Kiến thức âm nhạc', icon: <IconGlobe />, page: lazy(() => import('./features/kien-thuc/KnowledgePage')) },
  { path: '/sfx', label: 'Tạo SFX', icon: <IconGame />, page: lazy(() => import('./features/sfx/SfxPage')) },
];

/** Link cũ của khóa Nhạc lý (/hoc, /hoc/:id) chuyển sang nhóm Kiểm tra nhạc lý trong Học nhạc. */
const OldCourse = () => <Navigate to="/hoc-nhac/kiem-tra" replace />;
const OldLesson = () => <Navigate to={`/hoc-nhac/kiem-tra/${useParams().id ?? ''}`} replace />;

/** Trang không có trên menu. */
export const HIDDEN_ROUTES: [string, Page][] = [
  ['/rieng-tu', lazy(() => import('./features/rieng-tu/PrivacyPage'))],
  ['/hoc', OldCourse],
  ['/hoc/:id', OldLesson],
];

/** Trang hiện khi đường dẫn không khớp mục nào. */
export const FALLBACK_PAGE: Page = ScorePage;
