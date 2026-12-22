// Thẻ tiến độ đầu trang: vòng phần trăm, số bài đã xong và nút học tiếp.
import { Link } from 'react-router-dom';
import css from './HocNhac.module.css';

interface Props { done: number; total: number; label: string; note: string; next: string /* note: tên bài tiếp theo */ }

export default function ProgressCard({ done, total, label, note, next }: Props) {
  return (
    <div className="card row between">
      <div className={css.overall}>
        <div className={css.ring} style={{ ['--p' as string]: (done / total) * 100 }} />
        <div><b>{done}/{total} {label}</b><p className="small muted">Bài tiếp theo: {note}</p></div>
      </div>
      <Link className="btn btn-primary" to={next}>{done ? 'Học tiếp' : 'Bắt đầu học'}</Link>
    </div>
  );
}
