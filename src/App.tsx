// Khung web: menu trái (máy tính) hoặc thanh dưới đáy (điện thoại) + vùng nội dung. Danh sách mục và trang nằm ở sections.tsx.
import { Suspense, useEffect, useRef } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import MobileNav from './components/MobileNav';
import SettingsButton from './components/SettingsButton';
import SideNav from './components/SideNav';
import { checkOldAccount } from './lib/oldAccount';
import { pushRecent } from './lib/recent';
import { FALLBACK_PAGE as Fallback, HIDDEN_ROUTES, HOME, SECTIONS, sectionAt } from './sections';

const ROUTES = [[HOME.path, HOME.page] as const, ...SECTIONS.flatMap(s => [[s.path, s.page] as const, ...(s.sub ?? [])]), ...HIDDEN_ROUTES];

export default function App() {
  const main = useRef<HTMLElement>(null);
  const { pathname } = useLocation();
  useEffect(() => {
    main.current?.scrollTo(0, 0);
    const s = sectionAt(pathname); if (s) pushRecent(s.path);
  }, [pathname]);
  useEffect(() => { checkOldAccount().catch(() => {}); }, []); // máy từng đăng nhập: tải kết quả cũ về một lần, lỗi mạng thì lần sau thử lại
  return (
    <div className="app">
      <SideNav />
      <main className="main" ref={main}>
        <SettingsButton />
        <Suspense fallback={<div className="page"><p className="muted">Đang tải…</p></div>}>
          <Routes>
            {ROUTES.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
            <Route path="*" element={<Fallback />} />
          </Routes>
        </Suspense>
        <footer className="foot"><Link to="/rieng-tu">Chính sách quyền riêng tư</Link><span>Xử lý âm thanh ngay trên máy bạn</span></footer>
      </main>
      <MobileNav />
    </div>
  );
}
