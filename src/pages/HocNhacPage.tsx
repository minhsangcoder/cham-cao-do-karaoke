import { Link, useParams } from 'react-router-dom';
import { GROUPS, ITEMS, itemsOf, lessonPath } from '../content/hocNhac';
import { getHocNhac } from '../lib/hocNhacProgress';
import { useRemoteVersion } from '../lib/storage';
import css from './HocNhac.module.css';

/** /hoc-nhac: danh sách nhóm bài. /hoc-nhac/:nhom: các bài trong một nhóm. */
export default function HocNhacPage() {
  useRemoteVersion();
  const { nhom } = useParams();
  const p = getHocNhac();
  const group = GROUPS.find(g => g.slug === nhom);

  if (group) {
    const gi = GROUPS.indexOf(group), items = itemsOf(group);
    return (
      <div className="page">
        <header className="page-head">
          <p className="small muted"><Link to="/hoc-nhac">Học nhạc</Link> · Phần {gi + 1}/{GROUPS.length}</p>
          <h1>{group.title}</h1>
          <p className="muted">{group.desc}</p>
        </header>
        <div className={css.list}>
          {items.map(it => (
            <Link key={it.id} to={lessonPath(it)} className={`card hover ${css.item} ${p[it.id]?.done ? css.done : ''}`}>
              <span className={css.num}>{it.num}</span>
              <div>
                <h3>{it.title} {p[it.id]?.done && <span className="badge done">Đã học</span>}</h3>
                <p className="small muted">{it.summary}</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="row">
          {GROUPS[gi - 1] && <Link className="btn" to={`/hoc-nhac/${GROUPS[gi - 1].slug}`}>← {GROUPS[gi - 1].title}</Link>}
          {GROUPS[gi + 1] && <Link className="btn" to={`/hoc-nhac/${GROUPS[gi + 1].slug}`}>{GROUPS[gi + 1].title} →</Link>}
        </div>
      </div>
    );
  }

  const done = ITEMS.filter(i => p[i.id]?.done).length;
  const next = ITEMS.find(i => !p[i.id]?.done) ?? ITEMS[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted">Sổ tay nhạc lí</p>
        <h1>Học nhạc</h1>
        <p className="muted">Từ nốt nhạc đến mix, master và Ableton, dành cho người tự làm nhạc. Mỗi bài có ví dụ bài Việt, nút nghe và giọng mẫu hát.</p>
      </header>
      <div className="card row between">
        <div className="row" style={{ gap: 14 }}>
          <div className="progress-ring" style={{ ['--p' as string]: (done / ITEMS.length) * 100 }} />
          <div><b>{done}/{ITEMS.length} bài đã học</b><p className="small muted">Bấm “Đánh dấu đã học” cuối mỗi bài. Đăng nhập thì tiến độ được lưu vào tài khoản.</p></div>
        </div>
        <Link className="btn btn-primary" to={lessonPath(next)}>{done ? 'Học tiếp' : 'Bắt đầu học'}</Link>
      </div>
      <div className={css.groups}>
        {GROUPS.map((g, i) => {
          const items = itemsOf(g), n = items.filter(it => p[it.id]?.done).length;
          return (
            <Link key={g.slug} to={`/hoc-nhac/${g.slug}`} className={`card hover stack ${n === items.length ? css.done : ''}`} style={{ textDecoration: 'none', gap: 10 }}>
              <div className="row" style={{ gap: 12 }}><span className={css.num}>{i + 1}</span><h3>{g.title}</h3></div>
              <p className="small muted">{g.desc}</p>
              <div className="bar"><i style={{ width: (n / items.length) * 100 + '%' }} /></div>
              <span className="tiny muted">{items.length} bài · đã học {n}</span>
            </Link>
          );
        })}
      </div>
      <p className="small muted">Muốn tự kiểm tra? Khóa <Link to="/hoc">Nhạc lý căn bản</Link> có bài kiểm tra cuối mỗi bài.</p>
    </div>
  );
}
