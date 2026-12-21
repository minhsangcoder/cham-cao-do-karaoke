// /hoc-nhac/so-tay: khóa Sổ tay nhạc lí, gồm tiến độ chung và 7 phần.
import { Link } from 'react-router-dom';
import { GROUPS, ITEMS, itemsOf, lessonPath } from '../../content/hoc-nhac';
import { getReadProgress } from './progress';
import { HOME, ON_TAP, SO_TAY_INFO } from './paths';
import ProgressCard from './ProgressCard';
import css from './HocNhac.module.css';

export default function SoTayOverview() {
  const read = getReadProgress();
  const done = ITEMS.filter(i => read[i.id]?.done).length;
  const next = ITEMS.find(i => !read[i.id]?.done) ?? ITEMS[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học nhạc</Link> · {SO_TAY_INFO.short}</p>
        <h1>{SO_TAY_INFO.title}</h1>
        <p className="muted">Từ nốt nhạc đến mix, master và Ableton, dành cho người tự làm nhạc. Mỗi bài có ví dụ bài Việt, nút nghe và giọng mẫu hát.</p>
      </header>
      <ProgressCard done={done} total={ITEMS.length} label="bài đã học" next={lessonPath(next)}
        note="Bấm “Đánh dấu đã học” cuối mỗi bài. Đăng nhập thì tiến độ được lưu vào tài khoản." />
      <div className={css.groups}>
        {GROUPS.map((g, i) => {
          const items = itemsOf(g), n = items.filter(it => read[it.id]?.done).length;
          return (
            <Link key={g.slug} to={`${HOME}/${g.slug}`} className={`card hover stack ${css.group} ${n === items.length ? css.done : ''}`}>
              <div className={css.groupHead}><span className={css.num}>{i + 1}</span><h3>{g.title}</h3></div>
              <p className="small muted">{g.desc}</p>
              <div className="bar"><i style={{ width: (n / items.length) * 100 + '%' }} /></div>
              <span className="tiny muted">{items.length} bài · đã học {n}</span>
            </Link>
          );
        })}
      </div>
      <Link to={ON_TAP} className={`card hover row between ${css.reviewCard}`}>
        <div><b>Ôn tập</b><p className="small muted">Câu hỏi trộn ngẫu nhiên từ bài tập của các bài, chọn phần muốn ôn và số câu.</p></div>
        <span className="btn">Ôn tập</span>
      </Link>
    </div>
  );
}
