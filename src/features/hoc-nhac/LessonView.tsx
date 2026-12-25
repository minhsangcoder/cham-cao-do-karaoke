// Trang một bài của khóa có kiểm tra cuối bài (Piano, Guitar, Làm beat): đọc xong làm kiểm tra, lưu điểm cao nhất.
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import type { Course } from '../../content/nhac-cu/types';
import { useRemoteVersion } from '../../lib/storage';
import { getScores, recordScore, scoreId } from './courseScores';
import QuizRunner from './QuizRunner';
import css from './HocNhac.module.css';

/** back: các trang cha (không gồm trang khóa). path: đường dẫn trang khóa. block: cách hiện một khối nội dung. onQuiz: gọi khi bắt đầu làm kiểm tra. */
interface Props<B> { course: Course<B>; bai?: string; back: [string, string][]; path: string; block: (b: B) => ReactNode; onQuiz?: () => void }

export default function LessonView<B>({ course, bai, back, path, block, onQuiz }: Props<B>) {
  useRemoteVersion();
  const [quiz, setQuiz] = useState(false), [, rerender] = useState(0);
  const idx = course.lessons.findIndex(l => l.id === bai);
  if (idx < 0) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={path}>Về {course.title}</Link></div>;
  const lesson = course.lessons[idx], next = course.lessons[idx + 1], prevLesson = course.lessons[idx - 1];
  const id = scoreId(course.id, lesson.id), prev = getScores()[id];

  return (
    <div className="page">
      <PageHead title={lesson.title} back={[...back, [path, course.title]]}
        meta={`Bài ${idx + 1}/${course.lessons.length} · ${lesson.minutes} phút${prev ? ` · Điểm cao nhất ${prev.best}/${prev.total}` : ''}`} />
      <div className={`lesson-body ${css.lessonBody}`}>
        {lesson.blocks.map((b, i) => <div key={i}>{block(b)}</div>)}
        {!quiz ? (
          <div className="card row between">
            <div><b>Kiểm tra cuối bài</b><p className="small muted">{lesson.quiz.length} câu, đúng từ 70% là đạt.</p></div>
            <button type="button" className="btn-primary" onClick={() => { onQuiz?.(); setQuiz(true); }}>Làm bài kiểm tra</button>
          </div>
        ) : (
          <>
            <h2>Kiểm tra</h2>
            <QuizRunner questions={lesson.quiz} shuffle onFinish={(s, t) => { recordScore(id, s, t); rerender(x => x + 1); }}
              actions={next ? <Link className="btn btn-primary" to={`${path}/${next.id}`}>Bài tiếp: {next.title}</Link>
                : <Link className="btn btn-primary" to={path}>Về {course.title}</Link>} />
          </>
        )}
        <div className="row between">
          {prevLesson ? <Link className="btn" to={`${path}/${prevLesson.id}`}>Bài trước</Link> : <span />}
          {next && <Link className="btn" to={`${path}/${next.id}`}>Bài sau</Link>}
        </div>
      </div>
    </div>
  );
}
