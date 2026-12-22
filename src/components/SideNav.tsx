// Menu bên trái trên máy tính: Trang chủ và các nhóm mục. Ô sáng trượt tới mục đang mở.
import { NavLink } from 'react-router-dom';
import { GROUPS, HOME } from '../sections';
import css from './SideNav.module.css';

export default function SideNav() {
  return (
    <aside className={css.side}>
      <div className={css.brand} title="Music-Voice Gym"><i>♪</i>MV Gym</div>
      <nav className={css.nav} aria-label="Menu chính">
        <NavLink to={HOME.path} end>{HOME.icon}{HOME.label}</NavLink>
        {GROUPS.map(g => (
          <div key={g.id} role="group" aria-label={g.label}>
            <p>{g.label}</p>
            {g.items.map(s => <NavLink key={s.path} to={s.path}>{s.icon}{s.label}</NavLink>)}
          </div>
        ))}
      </nav>
    </aside>
  );
}
