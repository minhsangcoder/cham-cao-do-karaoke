// Thanh dưới đáy trên điện thoại: Trang chủ và 4 nhóm. Bấm một nhóm thì mở ngăn kéo chọn mục (nhóm chỉ có một mục thì vào thẳng).
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { GROUPS, HOME, sectionAt, type SectionGroup } from '../sections';
import Sheet from './Sheet';
import css from './MobileNav.module.css';

export default function MobileNav() {
  const { pathname } = useLocation();
  const here = sectionAt(pathname);
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<SectionGroup>(GROUPS[0]);
  const on = (g: SectionGroup) => (here && g.items.includes(here) ? css.on : undefined);
  return (
    <>
      <nav className={css.bar} aria-label="Menu chính">
        <Link to={HOME.path} className={pathname === HOME.path ? css.on : undefined}>{HOME.icon}{HOME.label}</Link>
        {GROUPS.map(g => g.items.length === 1
          ? <Link key={g.id} to={g.items[0].path} className={on(g)}>{g.icon}{g.items[0].label}</Link>
          : <button key={g.id} type="button" className={on(g)} aria-haspopup="dialog" onClick={() => { setGroup(g); setOpen(true); }}>{g.icon}{g.label}</button>)}
      </nav>
      <Sheet open={open} onClose={() => setOpen(false)} title={group.label}>
        <nav className={css.list}>
          {group.items.map(s => (
            <NavLink key={s.path} to={s.path} onClick={() => setOpen(false)}>
              <i>{s.icon}</i><span><b>{s.label}</b><small>{s.short}</small></span>
            </NavLink>
          ))}
        </nav>
      </Sheet>
    </>
  );
}
