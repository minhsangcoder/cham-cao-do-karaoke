// Trang chủ: các mục vừa dùng gần đây và toàn bộ tính năng xếp theo 4 nhóm, bấm là vào.
import { Link } from 'react-router-dom';
import { getRecent } from '../../lib/recent';
import { GROUPS, SECTIONS } from '../../sections';
import css from './TrangChu.module.css';

export default function HomePage() {
  const recent = getRecent().map(p => SECTIONS.find(s => s.path === p)).filter(s => !!s);
  return (
    <div className="page">
      <header className="page-head"><h1>Hôm nay luyện gì?</h1></header>
      {recent.length > 0 && (
        <nav className={css.recent} aria-label="Vừa dùng gần đây">
          {recent.map(s => <Link key={s.path} to={s.path} className="btn">{s.icon}{s.label}</Link>)}
        </nav>
      )}
      <div className={css.groups}>
        {GROUPS.map(g => (
          <section key={g.id} className={css.group} style={{ ['--n' as string]: g.items.length }}>
            <h2>{g.label}</h2>
            <div className={css.tiles}>
              {g.items.map(s => (
                <Link key={s.path} to={s.path} className={`card hover ${css.tile}`}>
                  <i>{s.icon}</i>
                  <span><b>{s.label}</b><small>{s.short}</small></span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
