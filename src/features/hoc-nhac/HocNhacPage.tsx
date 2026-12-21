// /hoc-nhac: trang tổng (các nhóm bài + nhóm Kiểm tra nhạc lý). /hoc-nhac/:nhom: các bài trong một nhóm sổ tay.
import { Link, useParams } from 'react-router-dom';
import { GROUPS, ITEMS, itemsOf, lessonPath, type HocNhacGroup } from '../../content/hoc-nhac';
import { LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress, getReadProgress, type ReadProgressMap } from './progress';
import { HOME, QUIZ, QUIZ_GROUP } from './paths';
import ProgressCard from './ProgressCard';
import css from './HocNhac.module.css';

export default function HocNhacPage() {
  useRemoteVersion();
  const { nhom } = useParams();
  const read = getReadProgress();
  const group = GROUPS.find(g => g.slug === nhom);
  return group ? <GroupView group={group} read={read} /> : <Overview read={read} />;
}

function GroupCard({ to, num, title, desc, n, total }: { to: string; num: string | number; title: string; desc: string; n: number; total: number }) {
  return (
    <Link to={to} className={`card hover stack ${css.group} ${n === total ? css.done : ''}`}>
      <div className={css.groupHead}><span className={css.num}>{num}</span><h3>{title}</h3></div>
      <p className="small muted">{desc}</p>
      <div className="bar"><i style={{ width: (n / total) * 100 + '%' }} /></div>
      <span className="tiny muted">{total} bài · đã xong {n}</span>
    </Link>
  );
}

function Overview({ read }: { read: ReadProgressMap }) {
  const quiz = getQuizProgress();
  const quizDone = LESSONS.filter(l => quiz[l.id]?.done).length;
  const done = ITEMS.filter(i => read[i.id]?.done).length + quizDone;
  const next = ITEMS.find(i => !read[i.id]?.done) ?? ITEMS[0];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted">Sổ tay nhạc lí</p>
        <h1>Học nhạc</h1>
        <p className="muted">Từ nốt nhạc đến mix, master và Ableton, dành cho người tự làm nhạc. Mỗi bài có ví dụ bài Việt, nút nghe và giọng mẫu hát. Muốn tự kiểm tra thì vào nhóm Kiểm tra nhạc lý.</p>
      </header>
      <ProgressCard done={done} total={ITEMS.length + LESSONS.length} label="bài đã xong" next={lessonPath(next)}
        note="Bài đọc: bấm “Đánh dấu đã học” cuối bài. Bài kiểm tra: đúng từ 70% là xong. Đăng nhập thì tiến độ được lưu vào tài khoản." />
      <div className={css.groups}>
        {GROUPS.map((g, i) => {
          const items = itemsOf(g);
          return <GroupCard key={g.slug} to={`${HOME}/${g.slug}`} num={i + 1} title={g.title} desc={g.desc} n={items.filter(it => read[it.id]?.done).length} total={items.length} />;
        })}
        <GroupCard to={QUIZ} num="✓" title={QUIZ_GROUP.title} desc={QUIZ_GROUP.desc} n={quizDone} total={QUIZ_GROUP.count} />
      </div>
    </div>
  );
}

function GroupView({ group, read }: { group: HocNhacGroup; read: ReadProgressMap }) {
  const gi = GROUPS.indexOf(group), items = itemsOf(group), prev = GROUPS[gi - 1], next = GROUPS[gi + 1];
  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học nhạc</Link> · Phần {gi + 1}/{GROUPS.length}</p>
        <h1>{group.title}</h1>
        <p className="muted">{group.desc}</p>
      </header>
      <div className={css.list}>
        {items.map(it => (
          <Link key={it.id} to={lessonPath(it)} className={`card hover ${css.item} ${read[it.id]?.done ? css.done : ''}`}>
            <span className={css.num}>{it.num}</span>
            <div>
              <h3>{it.title} {read[it.id]?.done && <span className="badge done">Đã học</span>}</h3>
              <p className="small muted">{it.summary}</p>
            </div>
          </Link>
        ))}
      </div>
      <div className="row">
        {prev && <Link className="btn" to={`${HOME}/${prev.slug}`}>← {prev.title}</Link>}
        {next ? <Link className="btn" to={`${HOME}/${next.slug}`}>{next.title} →</Link> : <Link className="btn" to={QUIZ}>{QUIZ_GROUP.title} →</Link>}
      </div>
    </div>
  );
}
