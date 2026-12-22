// Đầu trang dùng chung: đường dẫn quay lại (nếu có), tên mục và nút Hướng dẫn mở ngăn kéo.
// Trang không tự viết đoạn giải thích dài; chữ hướng dẫn để trong src/content/huong-dan/.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Guide } from '../content/huong-dan/types';
import { KEYS, useStored } from '../lib/storage';
import GuidePanel from './GuidePanel';
import { IconHelp } from './Icons';
import css from './PageHead.module.css';

interface Props {
  title: string;
  guide?: Guide;
  back?: [string, string][];  // [đường dẫn, tên] các trang cha
  meta?: ReactNode;           // dòng nhỏ dưới tên trang, ví dụ "Bài 2/8 · 12 phút"
}

export default function PageHead({ title, guide, back, meta }: Props) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useStored<Record<string, { done?: boolean }>>(KEYS.guide, {});
  const fresh = guide && !seen[guide.id]?.done; // chưa đọc lần nào thì nút có chấm báo
  function show() {
    setOpen(true);
    if (fresh) setSeen({ ...seen, [guide.id]: { done: true } });
  }
  return (
    <header className="page-head">
      {back && <nav className={`small muted ${css.back}`} aria-label="Trang cha">{back.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</nav>}
      <div className={css.line}>
        <h1>{title}</h1>
        {guide && <button type="button" className={`btn-outline ${css.guide}`} onClick={show} aria-label={`Hướng dẫn: ${title}`}><IconHelp /><span>Hướng dẫn</span>{fresh && <i className={css.dot} aria-hidden="true" />}</button>}
      </div>
      {meta && <p className="small muted">{meta}</p>}
      {guide && <GuidePanel guide={guide} title={title} open={open} onClose={() => setOpen(false)} />}
    </header>
  );
}
