// Khối "Tùy chọn thêm": giấu các lựa chọn ít dùng, bấm mới mở ra.
import type { ReactNode } from 'react';
import { IconChevron } from './Icons';
import css from './More.module.css';

export default function More({ label = 'Tùy chọn thêm', children }: { label?: string; children: ReactNode }) {
  return (
    <details className={css.more}>
      <summary><IconChevron />{label}</summary>
      <div className={css.body}>{children}</div>
    </details>
  );
}
