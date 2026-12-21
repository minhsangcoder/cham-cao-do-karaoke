// Cách sắp xếp danh sách dòng nhạc: theo năm ra đời (mới trước hoặc cũ trước) hoặc theo tên.
import type { Genre } from '../../content/kien-thuc';

export const SORTS = [
  { id: 'moi', label: 'Mới ra đời trước' },
  { id: 'cu', label: 'Lâu đời nhất trước' },
  { id: 'ten', label: 'Tên A–Z' },
] as const;
export type SortId = typeof SORTS[number]['id'];

export const isSort = (s: string | null): s is SortId => SORTS.some(o => o.id === s);

/** Trả về mảng mới đã sắp xếp, giữ nguyên thứ tự gốc khi hai dòng cùng năm. */
export function sortGenres<T extends { g: Genre }>(list: T[], by: SortId): T[] {
  const out = [...list];
  if (by === 'moi') out.sort((a, b) => b.g.start - a.g.start);
  else if (by === 'cu') out.sort((a, b) => a.g.start - b.g.start);
  else out.sort((a, b) => a.g.name.localeCompare(b.g.name, 'vi'));
  return out;
}
