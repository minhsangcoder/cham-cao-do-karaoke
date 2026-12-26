// Lựa chọn của mục Đệm guitar và nhật ký các lượt đã tập (lưu trên máy).
import { KEYS, loadList, save } from '../../lib/storage';

export interface Prefs { strum: string; bpm: number; loop: string; own: string; bars: number; tol: number; click: number; music: number }
export const PREFS: Prefs = { strum: 'pop', bpm: 84, loop: 'G D Em C', own: '', bars: 8, tol: 60, click: 70, music: 80 };
/** Độ to 0..100 trên thanh trượt thành hệ số, 100 là to hơn mức thường một chút. */
export const optsOf = (p: Prefs) => ({ tol: p.tol / 1000, click: (p.click / 100) ** 2 * 1.6, music: (p.music / 100) ** 2 });

export interface Log { name: string; date: string; bpm: number; percent: number; chord: number | null }
export const addLog = (x: Omit<Log, 'date'>) => save(KEYS.strum, [{ ...x, date: new Date().toLocaleDateString('vi-VN') }, ...loadList<Log>(KEYS.strum)].slice(0, 50));
