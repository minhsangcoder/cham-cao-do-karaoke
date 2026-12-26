// /hoc-nhac/kiem-tra: lộ trình nhạc lý 7 bậc. Cầu thang 7 bậc, chọn chế độ, rồi các bài trong từng bậc.
import { Link } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { NHAC_LY } from '../../content/huong-dan';
import { LESSONS, STAGES } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import ModeSwitch from './ModeSwitch';
import ProgressCard from './ProgressCard';
import { HOME, QUIZ_GROUP, quizPath, stageTestPath } from './paths';
import { getQuizProgress } from './progress';
import { useTheoryMode } from './theoryMode';
import css from './LoTrinh.module.css';

export default function LoTrinhPage() {
  useRemoteVersion();
  const [brief, setBrief] = useTheoryMode(), p = getQuizProgress();
  const done = LESSONS.filter(l => p[l.id]?.done).length, next = LESSONS.find(l => !p[l.id]?.done) ?? LESSONS[0];
  const go = (id: string) => document.getElementById('bac-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="page">
      <PageHead title={QUIZ_GROUP.title} back={[[HOME, 'Học nhạc']]} guide={NHAC_LY} />
      <ModeSwitch brief={brief} onChange={setBrief} />
      <ol className={css.stairs}>
        {STAGES.map((s, i) => {
          const n = s.lessons.filter(l => p[l.id]?.done).length;
          return (
            <li key={s.id} style={{ ['--h' as string]: i, ['--p' as string]: n / s.lessons.length }}>
              <button type="button" className={n === s.lessons.length ? css.full : ''} onClick={() => go(s.id)} aria-label={`Bậc ${i + 1}: ${s.title}, đã đạt ${n}/${s.lessons.length} bài`}>
                <b>{i + 1}</b><span>{s.title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <ProgressCard done={done} total={LESSONS.length} label="bài đã đạt" next={quizPath(next.id)} note={next.title} />
      {STAGES.map((s, i) => {
        const n = s.lessons.filter(l => p[l.id]?.done).length;
        return (
          <section key={s.id} id={'bac-' + s.id} className={`card stack ${css.stage}`}>
            <div className="row between">
              <div className={css.head}><span className={`${css.num} ${n === s.lessons.length ? css.ok : ''}`}>{i + 1}</span><div><h2>{s.title}</h2><p className="small muted">{s.summary}</p></div></div>
              {brief && n < s.lessons.length && <Link className="btn" to={stageTestPath(i + 1)}>Kiểm tra vượt bậc</Link>}
            </div>
            <div className={css.lessons}>
              {s.lessons.map(l => {
                const r = p[l.id];
                return (
                  <Link key={l.id} to={quizPath(l.id)} className={`${css.lesson} fx-press`}>
                    <div><b>{l.title}</b><p className="small muted">{l.summary}</p></div>
                    {r ? <span className={'badge' + (r.done ? ' done' : '')}>{r.done ? 'Đã đạt' : 'Chưa đạt'} {r.best}/{r.total}</span>
                      : <span className="small muted">{brief ? 'Bản gọn' : `${l.minutes} phút`}</span>}
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
