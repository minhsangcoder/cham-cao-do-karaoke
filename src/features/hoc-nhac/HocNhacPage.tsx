// /hoc-nhac: chọn 1 trong 4 khóa học. /hoc-nhac/so-tay: các phần của Sổ tay. /hoc-nhac/:nhom: các bài trong một phần.
import { Link, useParams } from 'react-router-dom';
import { GROUPS, ITEMS } from '../../content/hoc-nhac';
import { LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress, getReadProgress } from './progress';
import { LAM_BEAT_INFO } from '../../content/lam-beat/info';
import { HAND_BEAT_INFO } from '../../content/tu-lam-beat/info';
import { getScores } from './courseScores';
import { HAND_BEAT_PATH, LAM_BEAT_PATH, ON_TAP, QUIZ, QUIZ_GROUP, SO_TAY, SO_TAY_INFO } from './paths';
import SoTayOverview from './SoTayOverview';
import GroupView from './GroupView';
import { HOC_NHAC } from '../../content/huong-dan';
import PageHead from '../../components/PageHead';
import css from './HocNhac.module.css';

export default function HocNhacPage() {
  useRemoteVersion();
  const { nhom } = useParams();
  if (nhom === 'so-tay') return <SoTayOverview />;
  const group = GROUPS.find(g => g.slug === nhom);
  return group ? <GroupView group={group} /> : <Chooser />;
}

function CourseCard({ to, title, meta, desc, n, total }: { to: string; title: string; meta: string; desc: string; n: number; total: number }) {
  return (
    <Link to={to} className={`card hover stack ${css.course}`}>
      <span className="small muted">{meta}</span>
      <h2>{title}</h2>
      <p className="muted">{desc}</p>
      <div className="bar"><i style={{ width: (n / total) * 100 + '%' }} /></div>
      <span className="small muted">Đã xong {n}/{total} bài</span>
      <span className="btn btn-primary">{n ? 'Học tiếp' : 'Vào học'}</span>
    </Link>
  );
}

function Chooser() {
  const read = getReadProgress(), quiz = getQuizProgress(), scores = Object.entries(getScores()), passed = (khoa: string) => scores.filter(([id, s]) => id.startsWith(khoa + '/') && s.done).length;
  return (
    <div className="page">
      <PageHead title="Học nhạc" guide={HOC_NHAC} />
      <div className={css.courses}>
        <CourseCard to={SO_TAY} title={SO_TAY_INFO.title} meta={`${GROUPS.length} phần · ${ITEMS.length} bài`}
          desc="Từ nốt nhạc, hợp âm đến sáng tác, mix, master và Ableton."
          n={ITEMS.filter(i => read[i.id]?.done).length} total={ITEMS.length} />
        <CourseCard to={QUIZ} title={QUIZ_GROUP.title} meta={`${LESSONS.length} bài ngắn · có kiểm tra`}
          desc="Khóa ngắn cho người mới: tên nốt, quãng, gam và hợp âm."
          n={LESSONS.filter(l => quiz[l.id]?.done).length} total={LESSONS.length} />
        <CourseCard to={HAND_BEAT_PATH} title={HAND_BEAT_INFO.title} meta={`${HAND_BEAT_INFO.total} bài · làm theo từng bước`} desc={HAND_BEAT_INFO.summary} n={passed(HAND_BEAT_INFO.id)} total={HAND_BEAT_INFO.total} />
        <CourseCard to={LAM_BEAT_PATH} title={LAM_BEAT_INFO.title} meta={`${LAM_BEAT_INFO.total} bài · có kiểm tra`} desc={LAM_BEAT_INFO.summary} n={passed(LAM_BEAT_INFO.id)} total={LAM_BEAT_INFO.total} />
      </div>
      <Link to={ON_TAP} className={`card hover row between ${css.reviewCard}`}>
        <div><b>Ôn tập</b><p className="small muted">Câu hỏi trộn ngẫu nhiên từ nhiều bài.</p></div>
        <span className="btn">Ôn tập</span>
      </Link>
    </div>
  );
}
