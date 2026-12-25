// Gom câu hỏi cho trang Ôn tập: lấy từ bài tập Sổ tay, bài kiểm tra Nhạc lý căn bản và khóa Làm beat, lọc theo phạm vi người học chọn.
import type { Question } from '../../content/nhac-ly/types';
import { GROUPS, ITEMS, lessonPath } from '../../content/hoc-nhac';
import { BAI_TAP } from '../../content/hoc-nhac/bai-tap';
import { LESSONS } from '../../content/nhac-ly';
import { LAM_BEAT } from '../../content/lam-beat';
import { getScores, scoreId } from './courseScores';
import { getQuizProgress, getReadProgress } from './progress';
import { LAM_BEAT_PATH, QUIZ_GROUP, quizPath } from './paths';
import { shuffled } from './shuffle';

export interface PoolItem { q: Question; lesson: string; link: string; group: string }

/** Phạm vi ôn: tất cả, bài đã học, một phần Sổ tay (slug), khóa Nhạc lý căn bản hoặc khóa Làm beat. */
export const SCOPES: { id: string; label: string }[] = [
  { id: 'all', label: 'Tất cả các bài' },
  { id: 'da-hoc', label: 'Chỉ bài đã học' },
  ...GROUPS.map(g => ({ id: g.slug, label: 'Sổ tay: ' + g.title })),
  { id: 'can-ban', label: QUIZ_GROUP.title },
  { id: LAM_BEAT.id, label: LAM_BEAT.title },
];

const beatPath = (id: string) => `${LAM_BEAT_PATH}/${id}`;
function allItems(): PoolItem[] {
  const soTay = ITEMS.flatMap(it => (BAI_TAP[it.id] ?? []).map(q => ({ q, lesson: it.title, link: lessonPath(it), group: GROUPS.find(g => g.grp === it.group)?.slug ?? '' })));
  const canBan = LESSONS.flatMap(l => l.quiz.map(q => ({ q, lesson: l.title, link: quizPath(l.id), group: 'can-ban' })));
  const beat = LAM_BEAT.lessons.flatMap(l => l.quiz.map(q => ({ q, lesson: l.title, link: beatPath(l.id), group: LAM_BEAT.id })));
  return [...soTay, ...canBan, ...beat];
}

export function buildReview(scope: string, count: number): PoolItem[] {
  const read = getReadProgress(), quiz = getQuizProgress(), scores = getScores();
  const learned = (p: PoolItem) => {
    const it = ITEMS.find(i => lessonPath(i) === p.link);
    if (it) return !!read[it.id]?.done;
    const l = LESSONS.find(x => quizPath(x.id) === p.link);
    if (l) return !!quiz[l.id]?.done;
    const b = LAM_BEAT.lessons.find(x => beatPath(x.id) === p.link);
    return !!(b && scores[scoreId(LAM_BEAT.id, b.id)]?.done);
  };
  const pool = allItems().filter(p => scope === 'all' || (scope === 'da-hoc' ? learned(p) : p.group === scope));
  return shuffled(pool).slice(0, count);
}
