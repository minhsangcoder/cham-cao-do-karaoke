// Xáo thứ tự câu hỏi và đáp án, để người học nhớ kiến thức chứ không nhớ vị trí đáp án.
import type { Question } from '../../content/nhac-ly/types';

export function shuffled<T>(a: readonly T[]): T[] {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

/** Câu chọn đáp án: xáo các đáp án và cập nhật lại vị trí đáp án đúng. Câu bấm đàn giữ nguyên. */
export function shuffleOptions(q: Question): Question {
  if (q.type !== 'choice') return q;
  const order = shuffled(q.options.map((_, i) => i));
  return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
}
