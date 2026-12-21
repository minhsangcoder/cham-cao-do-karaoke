// /hoc-nhac: chọn 1 trong 2 khóa học. /hoc-nhac/so-tay: các phần của Sổ tay. /hoc-nhac/:nhom: các bài trong một phần.
import { Link, useParams } from 'react-router-dom';
import { GROUPS, ITEMS } from '../../content/hoc-nhac';
import { LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress, getReadProgress } from './progress';
import { ON_TAP, QUIZ, QUIZ_GROUP, SO_TAY, SO_TAY_INFO } from './paths';
import SoTayOverview from './SoTayOverview';
import GroupView from './GroupView';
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
  const read = getReadProgress(), quiz = getQuizProgress();
  return (
    <div className="page">
      <header className="page-head">
        <h1>Học nhạc</h1>
        <p className="muted">Chọn một khóa để bắt đầu. Hai khóa độc lập, tiến độ tính riêng và được lưu vào tài khoản khi đăng nhập.</p>
      </header>
      <div className={css.courses}>
        <CourseCard to={SO_TAY} title={SO_TAY_INFO.title} meta={`${GROUPS.length} phần · ${ITEMS.length} bài`}
          desc="Từ âm thanh, nốt nhạc, quãng, hợp âm đến sáng tác, mix, master và dạy dùng Ableton. Mỗi bài có ví dụ bài Việt, nút nghe, giọng mẫu hát."
          n={ITEMS.filter(i => read[i.id]?.done).length} total={ITEMS.length} />
        <CourseCard to={QUIZ} title={QUIZ_GROUP.title} meta={`${LESSONS.length} bài ngắn · có kiểm tra`}
          desc="Khóa ngắn cho người mới: tên nốt, quãng, gam và hợp âm. Mỗi bài có ví dụ nghe ngay và bài kiểm tra, đúng từ 70% là đạt."
          n={LESSONS.filter(l => quiz[l.id]?.done).length} total={LESSONS.length} />
      </div>
      <Link to={ON_TAP} className={`card hover row between ${css.reviewCard}`}>
        <div><b>Ôn tập</b><p className="small muted">Câu hỏi trộn ngẫu nhiên từ bài tập của các bài, chọn phần muốn ôn và số câu.</p></div>
        <span className="btn">Ôn tập</span>
      </Link>
    </div>
  );
}
