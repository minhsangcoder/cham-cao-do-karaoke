// /hoc-nhac/:nhom: danh sách bài trong một phần của Sổ tay nhạc lí.
import { Link } from 'react-router-dom';
import { GROUPS, itemsOf, lessonPath, type HocNhacGroup } from '../../content/hoc-nhac';
import { getReadProgress } from './progress';
import { HOME, SO_TAY, SO_TAY_INFO } from './paths';
import PageHead from '../../components/PageHead';
import css from './HocNhac.module.css';

export default function GroupView({ group }: { group: HocNhacGroup }) {
  const read = getReadProgress();
  const gi = GROUPS.indexOf(group), items = itemsOf(group), prev = GROUPS[gi - 1], next = GROUPS[gi + 1];
  return (
    <div className="page">
      <PageHead title={group.title} back={[[HOME, 'Học nhạc'], [SO_TAY, SO_TAY_INFO.short]]} meta={`Phần ${gi + 1}/${GROUPS.length} · ${items.length} bài`} />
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
        {next ? <Link className="btn" to={`${HOME}/${next.slug}`}>{next.title} →</Link> : <Link className="btn" to={SO_TAY}>Về {SO_TAY_INFO.short}</Link>}
      </div>
    </div>
  );
}
