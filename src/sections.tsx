// Danh sách các mục của web: menu, trang chủ và đường dẫn trang đều lấy từ đây.
// Thêm mục mới: tạo thư mục src/features/<muc>/ có trang (export default), thêm icon ở components/Icons.tsx (nếu cần),
// rồi thêm một phần tử vào nhóm hợp nhất trong GROUPS. Trang chỉ được tải khi người dùng mở mục đó (lazy), nên thêm mục không làm web nặng lúc mở.
/* oxlint-disable react/only-export-components -- file khai báo danh sách mục, không phải component */
import { lazy, type ComponentType, type LazyExoticComponent, type ReactNode } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { IconBeat, IconDuet, IconGame, IconGlobe, IconGuitar, IconHeadset, IconHome, IconKeys, IconMic, IconMixer, IconNotes, IconRange, IconScan, IconStrum, IconTools, IconVoice, IconWave, IconYoutube } from './components/Icons';

type Page = LazyExoticComponent<ComponentType> | ComponentType;

export interface Section {
  path: string;                 // đường dẫn chính, cũng là link trên menu
  label: string;                // tên trên menu
  short: string;                // vài chữ nói mục này để làm gì, hiện ở trang chủ
  icon: ReactNode;
  page: Page;                   // trang ở đường dẫn chính
  sub?: [string, Page][];       // trang con: [đường dẫn, trang], ví dụ bài học
}

export interface SectionGroup { id: string; label: string; icon: ReactNode; items: Section[] }

const HomePage = lazy(() => import('./features/trang-chu/HomePage'));
const HocNhacPage = lazy(() => import('./features/hoc-nhac/HocNhacPage'));
const NhacCuPage = lazy(() => import('./features/nhac-cu/NhacCuPage'));

export const HOME = { path: '/', label: 'Trang chủ', icon: <IconHome />, page: HomePage };

/** Các nhóm mục. Thứ tự ở đây là thứ tự trên menu, trang chủ và thanh dưới đáy điện thoại (nên giữ tối đa 4 nhóm). */
export const GROUPS: SectionGroup[] = [
  { id: 'bai-hat', label: 'Bài hát', icon: <IconWave />, items: [
    { path: '/cham-bai', label: 'Chấm bài hát', short: 'Bạn hát lệch bao nhiêu', icon: <IconWave />, page: lazy(() => import('./features/cham-bai/ScorePage')) },
    { path: '/ca-si', label: 'So với ca sĩ', short: 'So từng nốt với bản gốc', icon: <IconDuet />, page: lazy(() => import('./features/so-voi-ca-si/SingerPage')) },
    { path: '/song-ca', label: 'Song ca', short: 'Hát cùng ca sĩ, chấm ngay', icon: <IconHeadset />, page: lazy(() => import('./features/song-ca/SongCaPage')) },
    { path: '/youtube', label: 'Hát với YouTube', short: 'Dán link, hát và ghi âm', icon: <IconYoutube />, page: lazy(() => import('./features/youtube/YoutubePage')) },
    { path: '/phan-tich', label: 'Phân tích bài hát', short: 'Tông, nhịp, hợp âm, nốt', icon: <IconScan />, page: lazy(() => import('./features/phan-tich/AnalyzePage')) },
  ] },
  { id: 'luyen-tap', label: 'Luyện tập', icon: <IconMic />, items: [
    { path: '/thanh', label: 'Luyện thanh', short: 'Khởi động giọng mỗi ngày', icon: <IconVoice />, page: lazy(() => import('./features/luyen-thanh/VocalPage')) },
    { path: '/hat', label: 'Hát theo nốt', short: 'Nghe một nốt rồi hát lại', icon: <IconMic />, page: lazy(() => import('./features/hat-theo-not/SingPage')) },
    { path: '/dan', label: 'Đoán nốt', short: 'Luyện tai trên phím đàn', icon: <IconKeys />, page: lazy(() => import('./features/doan-not/EarPage')) },
    { path: '/giong', label: 'Giọng của bạn', short: 'Loại giọng, tông hợp giọng', icon: <IconRange />, page: lazy(() => import('./features/giong/GiongPage')) },
    { path: '/guitar', label: 'Đệm guitar', short: 'Quạt đúng nhịp, tìm hợp âm', icon: <IconStrum />, page: lazy(() => import('./features/dem-guitar/GuitarPage')) },
  ] },
  { id: 'hoc', label: 'Học', icon: <IconNotes />, items: [
    {
      path: '/hoc-nhac', label: 'Học nhạc', short: 'Nhạc lý, sáng tác, làm beat', icon: <IconNotes />, page: HocNhacPage,
      sub: [
        // Đường dẫn cố định (kiem-tra, lam-beat) được ưu tiên hơn :nhom nên không bị nhầm thành một nhóm sổ tay.
        ['/hoc-nhac/kiem-tra', lazy(() => import('./features/hoc-nhac/LoTrinhPage'))],
        ['/hoc-nhac/kiem-tra/:id', lazy(() => import('./features/hoc-nhac/LoTrinhLessonPage'))],
        ['/hoc-nhac/kiem-tra/vuot-bac/:bac', lazy(() => import('./features/hoc-nhac/StageTestPage'))],
        ['/hoc-nhac/on-tap', lazy(() => import('./features/hoc-nhac/OnTapPage'))],
        ['/hoc-nhac/lam-beat', lazy(() => import('./features/lam-beat/LamBeatPage'))],
        ['/hoc-nhac/lam-beat/:bai', lazy(() => import('./features/lam-beat/LamBeatLessonPage'))],
        ['/hoc-nhac/tu-lam-beat', lazy(() => import('./features/tu-lam-beat/HandBeatPage'))],
        ['/hoc-nhac/tu-lam-beat/:bai', lazy(() => import('./features/tu-lam-beat/HandBeatLessonPage'))],
        ['/hoc-nhac/:nhom', HocNhacPage],
        ['/hoc-nhac/:nhom/:bai', lazy(() => import('./features/hoc-nhac/HocNhacLessonPage'))],
      ],
    },
    {
      path: '/nhac-cu', label: 'Học nhạc cụ', short: 'Piano và guitar từ đầu', icon: <IconGuitar />, page: NhacCuPage,
      sub: [
        ['/nhac-cu/:khoa', NhacCuPage],
        ['/nhac-cu/:khoa/:bai', lazy(() => import('./features/nhac-cu/NhacCuLessonPage'))],
      ],
    },
    { path: '/kien-thuc', label: 'Kiến thức âm nhạc', short: 'Dòng nhạc, loại giọng', icon: <IconGlobe />, page: lazy(() => import('./features/kien-thuc/KnowledgePage')) },
  ] },
  { id: 'cong-cu', label: 'Công cụ', icon: <IconTools />, items: [
    { path: '/phoi-nhac', label: 'Phối nhạc', short: 'Tạo beat từ nhiều nhạc cụ', icon: <IconBeat />, page: lazy(() => import('./features/phoi-nhac/PhoiNhacPage')) },
    { path: '/phong-thu', label: 'Phòng thu', short: 'Bỏ ồn, đóng tune, mix', icon: <IconMixer />, page: lazy(() => import('./features/phong-thu/PhongThuPage')) },
    { path: '/sfx', label: 'Tạo SFX', short: 'Tiếng hiệu ứng cho game', icon: <IconGame />, page: lazy(() => import('./features/sfx/SfxPage')) },
  ] },
];

export const SECTIONS: Section[] = GROUPS.flatMap(g => g.items);

/** Mục đang mở theo đường dẫn, kể cả khi đang ở trang con (/hoc-nhac/so-tay/... thuộc /hoc-nhac). */
export const sectionAt = (path: string) => SECTIONS.find(s => path === s.path || path.startsWith(s.path + '/'));

/** Link cũ của khóa Nhạc lý (/hoc, /hoc/:id) chuyển sang lộ trình nhạc lý 7 bậc. */
const OldCourse = () => <Navigate to="/hoc-nhac/kiem-tra" replace />;
const OldLesson = () => <Navigate to={`/hoc-nhac/kiem-tra/${useParams().id ?? ''}`} replace />;

/** Trang không có trên menu. */
export const HIDDEN_ROUTES: [string, Page][] = [
  ['/rieng-tu', lazy(() => import('./features/rieng-tu/PrivacyPage'))],
  ['/xoa-tai-khoan', lazy(() => import('./features/rieng-tu/DeleteAccountPage'))],
  ['/hoc', OldCourse],
  ['/hoc/:id', OldLesson],
  // Bài Thư viện video đã bỏ (video chỉ có trên máy riêng): đưa link cũ về phần Ableton
  ['/hoc-nhac/ableton/video', () => <Navigate to="/hoc-nhac/ableton" replace />],
];

/** Trang hiện khi đường dẫn không khớp mục nào. */
export const FALLBACK_PAGE: Page = HomePage;
