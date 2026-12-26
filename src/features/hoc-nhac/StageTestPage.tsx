// /hoc-nhac/kiem-tra/vuot-bac/:bac: làm chung câu hỏi của mọi bài trong một bậc. Bài nào đúng từ 70% thì bài đó được tính là đạt.
import { Link, useParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { STAGES } from '../../content/nhac-ly';
import type { Stage } from '../../content/nhac-ly/types';
import QuizRunner from './QuizRunner';
import { HOME, QUIZ, QUIZ_GROUP, quizPath, stageTestPath } from './paths';
import { PASS, recordQuiz } from './progress';

/** Số câu sai của từng bài, theo vị trí câu trong bộ câu gộp. */
function perLesson(stage: Stage, wrong: number[]) {
  let from = 0;
  return stage.lessons.map(l => {
    const a = from, total = l.quiz.length;
    from += total;
    return { l, total, score: total - wrong.filter(i => i >= a && i < a + total).length };
  });
}

export default function StageTestPage() {
  const n = Number(useParams().bac), stage = STAGES[n - 1];
  if (!stage) return <div className="page"><h1>Không tìm thấy bậc này</h1><Link className="btn" to={QUIZ}>Về {QUIZ_GROUP.title}</Link></div>;
  const next = STAGES[n];
  return (
    <div className="page">
      <PageHead title={`Vượt bậc ${n}: ${stage.title}`} back={[[HOME, 'Học nhạc'], [QUIZ, QUIZ_GROUP.title]]} meta="Bài nào đúng từ 70% thì được tính là đạt, không cần đọc lại." />
      <QuizRunner key={n} questions={stage.lessons.flatMap(l => l.quiz)} shuffle
        onFinish={(_s, _t, wrong) => perLesson(stage, wrong).forEach(r => recordQuiz(r.l.id, r.score, r.total))}
        review={wrong => (
          <div className="stack tight">
            {perLesson(stage, wrong).map(r => <p key={r.l.id}>{r.score / r.total >= PASS ? 'Đạt' : 'Nên đọc lại'} {r.score}/{r.total}: <Link to={quizPath(r.l.id)}>{r.l.title}</Link></p>)}
          </div>
        )}
        actions={next ? <Link className="btn btn-primary" to={stageTestPath(n + 1)}>Vượt bậc {n + 1}</Link> : <Link className="btn btn-primary" to={QUIZ}>Về lộ trình</Link>} />
    </div>
  );
}
