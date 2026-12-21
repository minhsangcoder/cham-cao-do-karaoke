// Tìm dòng nhạc theo chữ, không phân biệt dấu.
import type { Genre } from '../../content/kien-thuc';

// Bỏ dấu để tìm "bolero", "trinh", "kpop" vẫn ra.
export const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
export const text = (g: Genre) => fold([g.name, g.period, g.summary, g.sound, g.themes, g.people, g.more, ...g.songs.flat()].join(' '));

