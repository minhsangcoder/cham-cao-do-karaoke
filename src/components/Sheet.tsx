// Ngăn kéo dùng chung (Hướng dẫn, menu trên điện thoại): trượt từ bên phải trên máy tính, từ dưới lên trên điện thoại.
// Dùng thẻ <dialog> của trình duyệt nên có sẵn: bấm Esc để đóng, giữ con trỏ bàn phím bên trong.
import { useEffect, useRef, type ReactNode } from 'react';
import { IconClose } from './Icons';
import css from './Sheet.module.css';

interface Props { open: boolean; onClose: () => void; title: string; children: ReactNode }

export default function Sheet({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={css.sheet} aria-label={title} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={css.inner}>
        <div className={css.head}>
          <h2>{title}</h2>
          <button type="button" className={css.close} aria-label="Đóng" onClick={onClose}><IconClose /></button>
        </div>
        <div className={css.body}>{children}</div>
      </div>
    </dialog>
  );
}
