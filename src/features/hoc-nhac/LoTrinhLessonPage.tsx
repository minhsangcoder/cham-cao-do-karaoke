// /hoc-nhac/kiem-tra/:id: một bài của lộ trình nhạc lý 7 bậc, đọc bản đầy đủ hoặc bản gọn, xong làm kiểm tra, lưu điểm cao nhất.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHead from '../../components/PageHead';
import { stopScore } from '../../components/score/play';
import { LESSONS, STAGES, stageOf } from '../../content/nhac-ly';
import { useRemoteVersion } from '../../lib/storage';
import BlockView from './LessonBlocks';
import ModeSwitch from './ModeSwitch';
import QuizRunner from './QuizRunner';
import { HOME, QUIZ, QUIZ_GROUP, quizPath } from './paths';
import { getQuizProgress, recordQuiz } from './progress';
import { useTheoryMode } from './theoryMode';
import css from './LoTrinh.module.css';

export default function LoTrinhLessonPage() {
  const { id } = useParams();
  return <LessonView key={id} id={id} />;
}

function LessonView({ id }: { id?: string }) {
  useRemoteVersion();
  const idx = LESSONS.findIndex(l => l.id === id), lesson = LESSONS[idx];
  const [brief, setBrief] = useTheoryMode(), [quiz, setQuiz] = useState(false), [, rerender] = useState(0);
  useEffect(() => stopScore, []);
  if (!lesson) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to={QUIZ}>Về {QUIZ_GROUP.title}</Link></div>;
  const best = getQuizProgress()[lesson.id], before = LESSONS[idx - 1], next = LESSONS[idx + 1];
  const st = stageOf(lesson), stage = STAGES[st], newStage = next && stageOf(next) !== st;
  const nextLabel = newStage ? `Lên bậc ${st + 2}: ${STAGES[st + 1].title}` : next && `Bài tiếp: ${next.title}`;

  return (
    <div className="page">
      <PageHead title={lesson.title} back={[[HOME, 'Học nhạc'], [QUIZ, QUIZ_GROUP.title]]}
        meta={`Bậc ${st + 1}: ${stage.title} · Bài ${stage.lessons.indexOf(lesson) + 1}/${stage.lessons.length}${brief ? '' : ` · ${lesson.minutes} phút`}${best ? ` · Điểm cao nhất ${best.best}/${best.total}` : ''}`} />
      <ModeSwitch brief={brief} onChange={b => { stopScore(); setBrief(b); }} />
      <div className={`lesson-body ${css.body}`}>
        {(brief ? lesson.brief : lesson.blocks).map((b, i) => <BlockView key={(brief ? 'g' : 'd') + i} b={b} />)}
        {lesson.more && <div className="stack tight"><b>Học thêm</b><div className="row">{lesson.more.map(([to, label]) => <Link key={to + label} className="btn" to={to}>{label}</Link>)}</div></div>}
        {!quiz ? (
          <div className="card row between">
            <div><b>Kiểm tra cuối bài</b><p className="small muted">{lesson.quiz.length} câu, đúng từ 70% là đạt.</p></div>
            <button type="button" className="btn-primary" onClick={() => { stopScore(); setQuiz(true); }}>Làm bài kiểm tra</button>
          </div>
        ) : (
          <>
            <h2>Kiểm tra</h2>
            <QuizRunner questions={lesson.quiz} shuffle onFinish={(s, t) => { recordQuiz(lesson.id, s, t); rerender(x => x + 1); }}
              actions={next ? <Link className="btn btn-primary" to={quizPath(next.id)}>{nextLabel}</Link>
                : <Link className="btn btn-primary" to={QUIZ}>Về {QUIZ_GROUP.title}</Link>} />
          </>
        )}
        <div className="row between">
          {before ? <Link className="btn" to={quizPath(before.id)}>Bài trước</Link> : <span />}
          {next && <Link className="btn" to={quizPath(next.id)}>Bài sau</Link>}
        </div>
      </div>
    </div>
  );
}
