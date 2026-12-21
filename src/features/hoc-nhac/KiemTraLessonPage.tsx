// /hoc-nhac/kiem-tra/:id: một bài Nhạc lý căn bản, đọc xong làm bài kiểm tra, lưu điểm cao nhất.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LESSONS } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import { getQuizProgress, recordQuiz } from './progress';
import { HOME, QUIZ, QUIZ_GROUP, quizPath } from './paths';
import BlockView from './LessonBlocks';
import QuizRunner from './QuizRunner';

export default function KiemTraLessonPage() {
  const { id } = useParams();
  return <LessonView key={id} id={id} />;
}

function LessonView({ id }: { id?: string }) {
  useRemoteVersion();
  const idx = LESSONS.findIndex(l => l.id === id);
  const lesson = LESSONS[idx];
  const [quiz, setQuiz] = useState(false);
  const [, rerender] = useState(0);
  if (!lesson) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={QUIZ}>Về {QUIZ_GROUP.title}</Link></div>;
  const prev = getQuizProgress()[lesson.id], next = LESSONS[idx + 1];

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
            <div><b>Kiểm tra cuối bài</b><p className="small muted">{lesson.quiz.length} câu, đúng từ 70% là đạt.</p></div>
            <button type="button" className="btn-primary" onClick={() => setQuiz(true)}>Làm bài kiểm tra</button>
          </div>
        ) : (
          <>
            <h2>Kiểm tra</h2>
            <QuizRunner questions={lesson.quiz} onFinish={(s, t) => { recordQuiz(lesson.id, s, t); rerender(x => x + 1); }}
              actions={next ? <Link className="btn btn-primary" to={quizPath(next.id)}>Bài tiếp: {next.title}</Link>
                : <Link className="btn btn-primary" to={QUIZ}>Về {QUIZ_GROUP.title}</Link>} />
          </>
        )}
      </div>
    </div>
  );
}
