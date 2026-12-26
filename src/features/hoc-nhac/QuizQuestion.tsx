// Một câu hỏi trong bài kiểm tra: chọn đáp án hoặc bấm phím đàn (kiểu Question trong content/nhac-ly/types.ts).
import type { Question } from '../../content/nhac-ly/types';
import Piano from '../../components/Piano';
import Score from '../../components/score/Score';
import { IconPlay } from '../../components/Icons';
import { pc, playSeq } from '../../lib/audio';
import { burst } from '../../lib/fx';
import css from './HocNhac.module.css';

export interface Picked { right: boolean; pick: number }

export default function QuizQuestion({ q, n, onAnswer, picked }: { q: Question; n: number; onAnswer: (right: boolean, pick: number) => void; picked?: Picked }) {
  return (
    <div className="card stack">
      <p className="small muted">Câu {n}</p>
      <h3>{q.q}</h3>
      {q.score && <div className={css.example}><Score score={q.score} label="Nghe" mute={!q.score.click && !picked} /></div>}
      {q.play && <div><button type="button" className={`btn-primary ${css.listen}`} onClick={() => playSeq(q.play!, q.type === 'choice' ? q.gap : undefined)}><IconPlay />Nghe</button></div>}
      {q.type === 'choice' ? (
        <div className={css.choice}>
          {q.options.map((o, i) => (
            <button key={i} type="button" disabled={!!picked}
              className={picked ? (i === q.answer ? css.right : i === picked.pick ? css.wrong : '') : ''}
              onClick={e => { if (i === q.answer) burst(e.currentTarget); onAnswer(i === q.answer, i); }}>{o}</button>
          ))}
        </div>
      ) : (
        <Piano from={q.from} to={q.to}
          marks={picked ? { [picked.pick]: picked.right ? 'ok' : 'no' } : {}}
          highlight={picked && !picked.right ? Array.from({ length: q.to - q.from + 1 }, (_, i) => q.from + i).filter(m => q.answer.includes(pc(m))) : []}
          onPress={m => { if (!picked) onAnswer(q.answer.includes(pc(m)), m); }} />
      )}
      {picked && <p className={`${css.feedback} ${picked.right ? '' : 'error'}`}>{picked.right ? 'Đúng! ' : 'Chưa đúng. '}<span className="muted">{q.explain}</span></p>}
    </div>
  );
}
