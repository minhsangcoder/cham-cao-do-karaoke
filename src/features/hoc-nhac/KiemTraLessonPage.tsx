// /hoc-nhac/kiem-tra/:id: một bài Nhạc lý căn bản, đọc xong làm bài kiểm tra, lưu điểm cao nhất.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LESSONS } from '../../content/nhac-ly';
import { getQuizProgress, recordQuiz } from './progress';
import { HOME, QUIZ, QUIZ_GROUP, quizPath } from './paths';
import BlockView from './LessonBlocks';
import QuizQuestion, { type Picked } from './QuizQuestion';
import css from './HocNhac.module.css';

export default function KiemTraLessonPage() {
  const { id } = useParams();
  return <LessonView key={id} id={id} />;
}

function LessonView({ id }: { id?: string }) {
  const idx = LESSONS.findIndex(l => l.id === id);
  const lesson = LESSONS[idx];
  const [quiz, setQuiz] = useState(false);
  const [answers, setAnswers] = useState<Record<number, Picked>>({});
  const [result, setResult] = useState<{ score: number; total: number; done: boolean } | null>(null);
  const prev = lesson && result !== undefined ? getQuizProgress()[lesson.id] : undefined;
  if (!lesson) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={QUIZ}>Về {QUIZ_GROUP.title}</Link></div>;

  const total = lesson.quiz.length, answered = Object.keys(answers).length;
  const score = Object.values(answers).filter(a => a.right).length;
  const next = LESSONS[idx + 1];
  function answer(i: number, right: boolean, pick: number) {
    const a = { ...answers, [i]: { right, pick } }; setAnswers(a);
    if (Object.keys(a).length === total) {
      const s = Object.values(a).filter(x => x.right).length;
      const p = recordQuiz(lesson.id, s, total); setResult({ score: s, total, done: p.done });
    }
  }
  function restart() { setAnswers({}); setResult(null); }

  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học nhạc</Link> · <Link to={QUIZ}>{QUIZ_GROUP.title}</Link> · Bài {idx + 1}/{LESSONS.length} · {lesson.minutes} phút</p>
        <h1>{lesson.title}</h1>
        <p className="muted">{lesson.summary}{prev ? ` · Điểm cao nhất ${prev.best}/${prev.total}` : ''}</p>
      </header>
      <div className="lesson-body">
        {lesson.blocks.map((b, i) => <BlockView key={i} b={b} />)}
        {!quiz ? (
          <div className="card row between">
            <div><b>Kiểm tra cuối bài</b><p className="small muted">{total} câu, đúng từ 70% là đạt.</p></div>
            <button type="button" className="btn-primary" onClick={() => setQuiz(true)}>Làm bài kiểm tra</button>
          </div>
        ) : (
          <section className="stack">
            <div className="row between"><h2>Kiểm tra</h2><span className="small muted">{answered}/{total} câu · đúng {score}</span></div>
            <div className="bar"><i style={{ width: answered / total * 100 + '%' }} /></div>
            {lesson.quiz.map((q, i) => <QuizQuestion key={i + '-' + (result ? 'r' : '')} q={q} n={i + 1} picked={answers[i]} onAnswer={(r, p) => answer(i, r, p)} />)}
            {result && (
              <div className="card stack center">
                <p className={`big-note ${css.score}`}>{result.score}/{result.total}</p>
                <h2>{result.score / result.total >= 0.7 ? 'Đạt rồi!' : 'Chưa đạt, ôn lại rồi thử lần nữa nhé'}</h2>
                <div className="row center">
                  <button type="button" onClick={restart}>Làm lại</button>
                  {next ? <Link className="btn btn-primary" to={quizPath(next.id)}>Bài tiếp: {next.title}</Link>
                    : <Link className="btn btn-primary" to={QUIZ}>Về {QUIZ_GROUP.title}</Link>}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
