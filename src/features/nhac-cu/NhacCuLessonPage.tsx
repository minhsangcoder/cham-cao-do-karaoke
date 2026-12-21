// /nhac-cu/:khoa/:bai: một bài Piano hoặc Guitar, đọc xong làm bài kiểm tra, lưu điểm cao nhất.
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { COURSES } from '../../content/nhac-cu';
import { useRemoteVersion } from '../../lib/storage';
import QuizRunner from '../hoc-nhac/QuizRunner';
import InstrumentBlock from './InstrumentBlocks';
import { getScores, recordScore, scoreId } from './progress';
import { HOME, coursePath, lessonPath } from './paths';
import css from './NhacCu.module.css';

export default function NhacCuLessonPage() {
  const { khoa, bai } = useParams();
  return <LessonView key={`${khoa}/${bai}`} khoa={khoa} bai={bai} />;
}

function LessonView({ khoa, bai }: { khoa?: string; bai?: string }) {
  useRemoteVersion();
  const [quiz, setQuiz] = useState(false);
  const [, rerender] = useState(0);
  const course = COURSES.find(c => c.id === khoa);
  const idx = course ? course.lessons.findIndex(l => l.id === bai) : -1;
  if (!course || idx < 0) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={HOME}>Về Học chơi nhạc cụ</Link></div>;
  const lesson = course.lessons[idx], next = course.lessons[idx + 1], prevLesson = course.lessons[idx - 1];
  const id = scoreId(course.id, lesson.id), prev = getScores()[id];

  return (
    <div className="page">
      <header className="page-head">
        <p className="small muted"><Link to={HOME}>Học chơi nhạc cụ</Link> · <Link to={coursePath(course.id)}>{course.title}</Link> · Bài {idx + 1}/{course.lessons.length} · {lesson.minutes} phút</p>
        <h1>{lesson.title}</h1>
        <p className="muted">{lesson.summary}{prev ? ` · Điểm cao nhất ${prev.best}/${prev.total}` : ''}</p>
      </header>
      <div className={`lesson-body ${css.body}`}>
        {lesson.blocks.map((b, i) => <InstrumentBlock key={i} b={b} />)}
        {!quiz ? (
          <div className="card row between">
            <div><b>Kiểm tra cuối bài</b><p className="small muted">{lesson.quiz.length} câu, đúng từ 70% là đạt.</p></div>
            <button type="button" className="btn-primary" onClick={() => setQuiz(true)}>Làm bài kiểm tra</button>
          </div>
        ) : (
          <>
            <h2>Kiểm tra</h2>
            <QuizRunner questions={lesson.quiz} shuffle onFinish={(s, t) => { recordScore(id, s, t); rerender(x => x + 1); }}
              actions={next ? <Link className="btn btn-primary" to={lessonPath(course.id, next.id)}>Bài tiếp: {next.title}</Link>
                : <Link className="btn btn-primary" to={coursePath(course.id)}>Về {course.title}</Link>} />
          </>
        )}
        <div className="row between">
          {prevLesson ? <Link className="btn" to={lessonPath(course.id, prevLesson.id)}>Bài trước</Link> : <span />}
          {next && <Link className="btn" to={lessonPath(course.id, next.id)}>Bài sau</Link>}
        </div>
      </div>
    </div>
  );
}
