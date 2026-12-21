import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { Suspense, useEffect, useRef } from 'react';
import Account from './components/Account';
import { FALLBACK_PAGE as Fallback, HIDDEN_ROUTES, SECTIONS } from './sections';

// Khung web: menu + vùng nội dung. Danh sách mục và trang nằm ở sections.tsx.
const ROUTES = [...SECTIONS.flatMap(s => [[s.path, s.page] as const, ...(s.sub ?? [])]), ...HIDDEN_ROUTES];

export default function App() {
  const main = useRef<HTMLElement>(null);
  const loc = useLocation();
  useEffect(() => { main.current?.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <div className="app">
      <aside className="side">
        <div className="brand" title="Music-Voice Gym"><i>♪</i>MV Gym</div>
        <nav className="nav">
          {SECTIONS.map(s => <NavLink key={s.path} to={s.path} end={s.path === '/'}>{s.icon}{s.label}</NavLink>)}
        </nav>
      </aside>
      <main className="main" ref={main}>
        <Account />
        <Suspense fallback={<div className="page"><p className="muted">Đang tải…</p></div>}>
          <Routes>
            {ROUTES.map(([path, Page]) => <Route key={path} path={path} element={<Page />} />)}
            <Route path="*" element={<Fallback />} />
          </Routes>
        </Suspense>
        <footer className="foot"><Link to="/rieng-tu">Chính sách quyền riêng tư</Link><span>Xử lý âm thanh ngay trên máy bạn</span></footer>
      </main>
    </div>
  );
}
