// Phần "Bài tập và câu hỏi" dưới mỗi bài Sổ tay: câu hỏi về kiến thức của bài, bài nghe và bấm đàn.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BAI_TAP } from '../../content/hoc-nhac/bai-tap';
import { lessonPath, type HocNhacItem } from '../../content/hoc-nhac';
import { getExerciseProgress, recordExercise } from './progress';
import { ON_TAP } from './paths';
import QuizRunner from './QuizRunner';

interface Props { item: HocNhacItem; next?: HocNhacItem; onChange: () => void }

export default function ExerciseSection({ item, next, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const questions = BAI_TAP[item.id] ?? [];
  if (!questions.length) return null;
  const best = getExerciseProgress()[item.id];
  return (
    <section className="stack">
      <div className="card row between">
        <div>
          <b>Bài tập và câu hỏi</b>
          <p className="small muted">{questions.length} câu về nội dung bài này. Đúng từ 70% là đạt và bài được tính là đã học.
            {best ? ` Điểm cao nhất: ${best.best}/${best.total}.` : ''}</p>
        </div>
        {!open && <button type="button" className="btn-primary" onClick={() => setOpen(true)}>Làm bài tập</button>}
      </div>
      {open && (
        <QuizRunner questions={questions} shuffle onFinish={(s, t) => { recordExercise(item.id, s, t); onChange(); }}
          actions={<>
            {next && <Link className="btn btn-primary" to={lessonPath(next)}>Bài tiếp: {next.title}</Link>}
            <Link className="btn" to={ON_TAP}>Ôn tập</Link>
          </>} />
      )}
    </section>
  );
}
