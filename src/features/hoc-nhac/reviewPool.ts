// Gom câu hỏi cho trang Ôn tập: lấy từ bài tập Sổ tay và bài kiểm tra Nhạc lý căn bản, lọc theo phạm vi người học chọn.
import type { Question } from '../../content/nhac-ly/types';
import { GROUPS, ITEMS, lessonPath } from '../../content/hoc-nhac';
import { BAI_TAP } from '../../content/hoc-nhac/bai-tap';
import { LESSONS } from '../../content/nhac-ly';
import { getQuizProgress, getReadProgress } from './progress';
import { QUIZ_GROUP, quizPath } from './paths';
import { shuffled } from './shuffle';

export interface PoolItem { q: Question; lesson: string; link: string; group: string }

/** Phạm vi ôn: tất cả, bài đã học, một phần Sổ tay (slug) hoặc khóa Nhạc lý căn bản. */
export const SCOPES: { id: string; label: string }[] = [
  { id: 'all', label: 'Tất cả các bài' },
  { id: 'da-hoc', label: 'Chỉ bài đã học' },
  ...GROUPS.map(g => ({ id: g.slug, label: 'Sổ tay: ' + g.title })),
  { id: 'can-ban', label: QUIZ_GROUP.title },
];

function allItems(): PoolItem[] {
  const soTay = ITEMS.flatMap(it => (BAI_TAP[it.id] ?? []).map(q => ({ q, lesson: it.title, link: lessonPath(it), group: GROUPS.find(g => g.grp === it.group)?.slug ?? '' })));
  const canBan = LESSONS.flatMap(l => l.quiz.map(q => ({ q, lesson: l.title, link: quizPath(l.id), group: 'can-ban' })));
  return [...soTay, ...canBan];
}

export function buildReview(scope: string, count: number): PoolItem[] {
  const read = getReadProgress(), quiz = getQuizProgress();
  const learned = (p: PoolItem) => {
    const it = ITEMS.find(i => lessonPath(i) === p.link);
    if (it) return !!read[it.id]?.done;
    const l = LESSONS.find(x => quizPath(x.id) === p.link);
    return !!(l && quiz[l.id]?.done);
  };
  const pool = allItems().filter(p => scope === 'all' || (scope === 'da-hoc' ? learned(p) : p.group === scope));
  return shuffled(pool).slice(0, count);
}
