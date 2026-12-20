import { Fragment, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LESSONS } from '../content';
import type { Block, Question } from '../content/types';
import Piano from '../components/Piano';
import { IconPlay } from '../components/Icons';
import { pc, playSeq } from '../lib/audio';
import { getProgress, recordQuiz } from '../lib/progress';

// Định dạng tối giản: **đậm**, đoạn cách nhau một dòng trống, dòng "- " là gạch đầu dòng.
function inline(s: string): ReactNode[] {
  return s.split(/(\*\*[^*]+\*\*)/g).map((p, i) => p.startsWith('**') ? <strong key={i}>{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>);
}
function Md({ md }: { md: string }) {
  return <>{md.trim().split(/\n\s*\n/).map((para, i) => {
    const lines = para.split('\n');
    if (lines.every(l => l.trim().startsWith('- '))) return <ul key={i}>{lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(para.replace(/\n/g, ' '))}</p>;
  })}</>;
}

function BlockView({ b }: { b: Block }) {
  if (b.type === 'text') return <div className="stack" style={{ gap: 12 }}><Md md={b.md} /></div>;
  if (b.type === 'piano') return <div className="example"><Piano from={b.from} to={b.to} highlight={b.highlight} />{b.caption && <p className="small muted">{b.caption}</p>}</div>;
  if (b.type === 'listen') return (
    <div className="example">
      <div className="row">{b.items.map(it => <button key={it.label} type="button" onClick={() => playSeq(it.seq, it.gap)}><IconPlay />{it.label}</button>)}</div>
      {b.caption && <p className="small muted">{b.caption}</p>}
    </div>
  );
  return (
    <div className="example scroll">
      <table>
        <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}{b.play && <th />}</tr></thead>
        <tbody>{b.rows.map((r, i) => (
          <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}
            {b.play && <td><button type="button" className="btn-play" style={{ width: 40, height: 40 }} aria-label={'Nghe ' + r[1]} onClick={() => playSeq(b.play![i])}><IconPlay /></button></td>}</tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function QuestionView({ q, n, onAnswer, picked }: { q: Question; n: number; onAnswer: (right: boolean, pick: number) => void; picked?: { right: boolean; pick: number } }) {
  return (
    <div className="card stack">
      <p className="small muted">Câu {n}</p>
      <h3>{q.q}</h3>
      {q.play && <div><button type="button" onClick={() => playSeq(q.play!, q.type === 'choice' ? q.gap : undefined)}><IconPlay />Nghe</button></div>}
      {q.type === 'choice' ? (
        <div className="choice">
          {q.options.map((o, i) => (
            <button key={i} type="button" disabled={!!picked}
              className={picked ? (i === q.answer ? 'right' : i === picked.pick ? 'wrong' : '') : ''}
              onClick={() => onAnswer(i === q.answer, i)}>{o}</button>
          ))}
        </div>
      ) : (
        <Piano from={q.from} to={q.to}
          marks={picked ? { [picked.pick]: picked.right ? 'ok' : 'no' } : {}}
          highlight={picked && !picked.right ? Array.from({ length: q.to - q.from + 1 }, (_, i) => q.from + i).filter(m => q.answer.includes(pc(m))) : []}
          onPress={m => { if (!picked) onAnswer(q.answer.includes(pc(m)), m); }} />
      )}
      {picked && <p className={picked.right ? '' : 'error'} style={{ fontWeight: 600 }}>{picked.right ? 'Đúng! ' : 'Chưa đúng. '}<span className="muted" style={{ fontWeight: 400 }}>{q.explain}</span></p>}
    </div>
  );
}

export default function LessonPage() {
  const { id } = useParams();
  return <LessonView key={id} id={id} />;
}

function LessonView({ id }: { id?: string }) {
  const idx = LESSONS.findIndex(l => l.id === id);
  const lesson = LESSONS[idx];
  const [quiz, setQuiz] = useState(false);
  const [answers, setAnswers] = useState<Record<number, { right: boolean; pick: number }>>({});
  const [result, setResult] = useState<{ score: number; total: number; done: boolean } | null>(null);
  const prev = lesson && result !== undefined ? getProgress()[lesson.id] : undefined;
  if (!lesson) return <div className="page"><h1>Không tìm thấy bài học</h1><Link className="btn" to="/hoc">Về khóa học</Link></div>;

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
        <p className="small muted"><Link to="/hoc">Nhạc lý căn bản</Link> · Bài {idx + 1}/{LESSONS.length} · {lesson.minutes} phút</p>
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
            {lesson.quiz.map((q, i) => <QuestionView key={i + '-' + (result ? 'r' : '')} q={q} n={i + 1} picked={answers[i]} onAnswer={(r, p) => answer(i, r, p)} />)}
            {result && (
              <div className="card stack" style={{ textAlign: 'center' }}>
                <p className="big-note" style={{ fontSize: 64 }}>{result.score}/{result.total}</p>
                <h2>{result.score / result.total >= 0.7 ? 'Đạt rồi!' : 'Chưa đạt, ôn lại rồi thử lần nữa nhé'}</h2>
                <div className="row" style={{ justifyContent: 'center' }}>
                  <button type="button" onClick={restart}>Làm lại</button>
                  {next ? <Link className="btn btn-primary" to={`/hoc/${next.id}`}>Bài tiếp: {next.title}</Link>
                    : <Link className="btn btn-primary" to="/hoc">Về khóa học</Link>}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
