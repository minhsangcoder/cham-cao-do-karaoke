// Chữ hiện trên trang: tên tông, độ dài bài, mức căng.
import type { Level, Song } from './song.ts';

const KEYS = ['Đô', 'Đô♯', 'Rê', 'Mi♭', 'Mi', 'Fa', 'Fa♯', 'Sol', 'La♭', 'La', 'Si♭', 'Si'], ABC = ['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'];
export const keyName = (key: number, minor: boolean) => `${KEYS[key]} ${minor ? 'thứ' : 'trưởng'} (${ABC[key]}${minor ? 'm' : ''})`;
export const shortKey = (s: Pick<Song, 'key' | 'minor'>) => ABC[s.key] + (s.minor ? 'm' : '');
export const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
export const LEVELS: [Level, string][] = [[1, 'Nhẹ'], [2, 'Vừa'], [3, 'Căng']];
