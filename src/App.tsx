import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';

import { IconBook, IconDuet, IconGlobe, IconKeys, IconNotes, IconMic, IconVoice, IconWave } from './components/Icons';
import ScorePage from './pages/ScorePage';
import SingPage from './pages/SingPage';
import EarPage from './pages/EarPage';
import CoursesPage from './pages/CoursesPage';
import LessonPage from './pages/LessonPage';
import VocalPage from './pages/VocalPage';
import SingerPage from './pages/SingerPage';
import Account from './components/Account';
import PrivacyPage from './pages/PrivacyPage';
import HocNhacPage from './pages/HocNhacPage';
import HocNhacLessonPage from './pages/HocNhacLessonPage';
import KnowledgePage from './pages/KnowledgePage';

const NAV = [
  { to: '/', label: 'Chấm bài hát', icon: <IconWave /> },
  { to: '/ca-si', label: 'So với ca sĩ', icon: <IconDuet /> },
  { to: '/thanh', label: 'Luyện thanh', icon: <IconVoice /> },
  { to: '/hat', label: 'Hát theo nốt', icon: <IconMic /> },
  { to: '/dan', label: 'Đoán nốt', icon: <IconKeys /> },
  { to: '/hoc', label: 'Nhạc lý', icon: <IconBook /> },
  { to: '/hoc-nhac', label: 'Học nhạc', icon: <IconNotes /> },
  { to: '/kien-thuc', label: 'Kiến thức âm nhạc', icon: <IconGlobe /> },
];

export default function App() {
  const main = useRef<HTMLElement>(null);
  const loc = useLocation();
  useEffect(() => { main.current?.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <div className="app">
      <aside className="side">
        <div className="brand"><i>♪</i>Cảm âm</div>
        <nav className="nav">
          {NAV.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'}>{n.icon}{n.label}</NavLink>)}
        </nav>
      </aside>
      <main className="main" ref={main}>
        <Account />
        <Routes>
          <Route path="/" element={<ScorePage />} />
          <Route path="/ca-si" element={<SingerPage />} />
          <Route path="/thanh" element={<VocalPage />} />
          <Route path="/hat" element={<SingPage />} />
          <Route path="/dan" element={<EarPage />} />
          <Route path="/hoc" element={<CoursesPage />} />
          <Route path="/hoc/:id" element={<LessonPage />} />
          <Route path="/hoc-nhac" element={<HocNhacPage />} />
          <Route path="/hoc-nhac/:nhom" element={<HocNhacPage />} />
          <Route path="/hoc-nhac/:nhom/:bai" element={<HocNhacLessonPage />} />
          <Route path="/kien-thuc" element={<KnowledgePage />} />
          <Route path="/rieng-tu" element={<PrivacyPage />} />
          <Route path="*" element={<ScorePage />} />
        </Routes>
        <footer className="foot"><Link to="/rieng-tu">Chính sách quyền riêng tư</Link><span>Xử lý âm thanh ngay trên máy bạn</span></footer>
      </main>
    </div>
  );
}
