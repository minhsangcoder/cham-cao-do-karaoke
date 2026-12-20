// Mẫu luyện thanh. steps: [số nửa cung so với nốt gốc, số phách]. Thêm mẫu mới vào cuối danh sách.
export interface Vocalise {
  id: string;
  name: string;
  syllable: string;   // âm để hát
  desc: string;
  steps: [number, number][];
  bpm: number;        // tốc độ gợi ý
}

const each = (semis: number[], beat = 1, last = 2): [number, number][] => semis.map((s, i) => [s, i === semis.length - 1 ? last : beat]);

export const VOCALISES: Vocalise[] = [
  { id: 'nam-not', name: 'Lên xuống 5 nốt', syllable: 'Mi – a', desc: 'Đô Rê Mi Fa Sol Fa Mi Rê Đô. Bài khởi động cơ bản, giữ hơi đều, không đẩy cổ.', steps: each([0, 2, 4, 5, 7, 5, 4, 2, 0]), bpm: 96 },
  { id: 'rai-hop-am', name: 'Rải hợp âm 1-3-5-8', syllable: 'Nô', desc: 'Nhảy quãng theo hợp âm trưởng lên quãng tám rồi về. Luyện bắt nốt chính xác khi nhảy xa.', steps: each([0, 4, 7, 12, 7, 4, 0]), bpm: 88 },
  { id: 'quang-ba', name: 'Quãng 3 nối tiếp', syllable: 'A', desc: '1-3-2-4-3-5-4-2-1. Luyện tai nghe quãng 3 và chuyển nốt mượt.', steps: each([0, 4, 2, 5, 4, 7, 5, 2, 0]), bpm: 92 },
  { id: 'gam-9', name: 'Gam 9 nốt', syllable: 'Rung môi (brr) hoặc U', desc: 'Lên 9 nốt rồi về. Dài hơi, hợp để rung môi giúp thả lỏng thanh quản.', steps: each([0, 2, 4, 5, 7, 9, 11, 12, 14, 12, 11, 9, 7, 5, 4, 2, 0], 0.5, 2), bpm: 84 },
  { id: 'ngan-dai', name: 'Ngân dài 3 nốt', syllable: 'Ô', desc: 'Giữ mỗi nốt 3 phách thật đều: Đô, Mi, Sol. Luyện độ vững cao độ.', steps: each([0, 4, 7], 3, 3), bpm: 80 },
  { id: 'staccato', name: 'Nảy tiếng 1-3-5-3-1', syllable: 'Ha', desc: 'Hát nảy, ngắn, dùng cơ bụng. Mỗi nốt dứt khoát.', steps: each([0, 4, 7, 4, 0], 1, 1), bpm: 104 },
];

export const RANGES = [
  { v: '48,67', label: 'Nam (C3–G4)' }, { v: '55,74', label: 'Nữ (G3–D5)' },
  { v: '43,62', label: 'Nam trầm (G2–D4)' }, { v: '60,79', label: 'Nữ cao (C4–G5)' },
];
