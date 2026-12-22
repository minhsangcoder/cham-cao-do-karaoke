// Đầu thẻ: tên thẻ, nút "?" mở lời giải thích ngay tại chỗ (mặc định đóng cho đỡ chữ), và chỗ đặt nút bên phải.
import { useId, useState, type ReactNode } from 'react';
import { IconHelp } from './Icons';
import css from './CardHead.module.css';

export default function CardHead({ title, info, children }: { title: string; info?: ReactNode; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <div className={css.line}>
        <h2>{title}</h2>
        {info && <button type="button" className={css.help} aria-expanded={open} aria-controls={id} aria-label={`Giải thích: ${title}`} onClick={() => setOpen(!open)}><IconHelp /></button>}
        {children && <div className={css.right}>{children}</div>}
      </div>
      {info && <div id={id} className={css.info} data-open={open} inert={!open}><div><p className="small muted">{info}</p></div></div>}
    </div>
  );
}
