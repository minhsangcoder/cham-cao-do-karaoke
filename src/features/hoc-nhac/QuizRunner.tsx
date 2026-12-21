// Làm một bộ câu hỏi: thanh tiến độ, từng câu, kết quả cuối và nút làm lại (dùng chung cho bài kiểm tra, bài tập và ôn tập).
import { useState, type ReactNode } from 'react';
import type { Question } from '../../content/nhac-ly/types';
import QuizQuestion, { type Picked } from './QuizQuestion';
import { PASS } from './progress';
import { shuffleOptions } from './shuffle';
import css from './HocNhac.module.css';

interface Props {
  questions: Question[];
  /** Xáo thứ tự đáp án mỗi lần làm (bài sổ tay soạn đáp án đúng ở đầu nên cần xáo). */
  shuffle?: boolean;
  onFinish?: (score: number, total: number, wrong: number[]) => void;
  /** Nút hiện dưới kết quả, ví dụ "Bài tiếp". */
  actions?: ReactNode;
  /** Thêm nội dung dưới kết quả (ví dụ danh sách bài nên ôn lại), nhận vị trí các câu sai. */
  review?: (wrong: number[]) => ReactNode;
}

export default function QuizRunner({ questions, shuffle, onFinish, actions, review }: Props) {
  const prep = () => (shuffle ? questions.map(shuffleOptions) : questions);
  const [qs, setQs] = useState(prep);
  const [round, setRound] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Picked>>({});
  const total = qs.length, answered = Object.keys(answers).length;
  const score = Object.values(answers).filter(a => a.right).length;
  const finished = answered === total && total > 0;
  const wrong = qs.map((_, i) => i).filter(i => answers[i] && !answers[i].right);

  function answer(i: number, right: boolean, pick: number) {
    const a = { ...answers, [i]: { right, pick } };
    setAnswers(a);
    if (Object.keys(a).length === total) {
      const s = Object.values(a).filter(x => x.right).length;
      onFinish?.(s, total, qs.map((_, k) => k).filter(k => !a[k].right));
    }
  }
  function restart() { setAnswers({}); setQs(prep()); setRound(r => r + 1); }

  return (
    <section className="stack">
      <div className="row between"><span className="small muted">{answered}/{total} câu · đúng {score}</span></div>
      <div className="bar"><i style={{ width: (answered / total) * 100 + '%' }} /></div>
      {qs.map((q, i) => <QuizQuestion key={round + '-' + i} q={q} n={i + 1} picked={answers[i]} onAnswer={(r, p) => answer(i, r, p)} />)}
      {finished && (
        <div className="card stack center">
          <p className={`big-note ${css.score}`}>{score}/{total}</p>
          <h2>{score / total >= PASS ? 'Đạt rồi!' : 'Chưa đạt, ôn lại rồi thử lần nữa nhé'}</h2>
          {review?.(wrong)}
          <div className="row center">
            <button type="button" onClick={restart}>Làm lại</button>
            {actions}
          </div>
        </div>
      )}
    </section>
  );
}
