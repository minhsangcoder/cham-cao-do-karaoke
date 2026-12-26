// Các điệu quạt guitar để đệm hát. Mỗi ký tự là một ô nhỏ trong nhịp: D quạt xuống, U quạt lên, - tay đi qua mà không chạm dây.
export interface Strum {
  id: string;
  name: string;
  meter: 3 | 4;            // số phách mỗi ô nhịp
  div: 2 | 3 | 4;          // mỗi phách chia mấy phần
  pat: string;             // dài meter * div (hoặc gấp đôi nếu điệu kéo dài hai ô nhịp)
  bpm: number;             // tốc độ nên tập
  range: [number, number]; // bài ở khoảng tốc độ này thì hợp điệu
  use: string;             // hợp với bài nào, hiện trong Hướng dẫn
}

export const STRUMS: Strum[] = [
  { id: 'phach', name: 'Mỗi phách một nhát', meter: 4, div: 2, pat: 'D-D-D-D-', bpm: 70, range: [0, 0], use: 'Bài tập đầu tiên: chỉ quạt xuống, tập đều tay và đổi hợp âm.' },
  { id: 'len-xuong', name: 'Lên xuống đều', meter: 4, div: 2, pat: 'DUDUDUDU', bpm: 70, range: [126, 220], use: 'Tập cổ tay đi như con lắc. Dùng được cho bài nhanh, sôi nổi.' },
  { id: 'ballad', name: 'Ballad', meter: 4, div: 4, pat: 'D---D-DU-UDUD---', bpm: 66, range: [40, 82], use: 'Nhạc trẻ chậm, tình cảm.' },
  { id: 'pop', name: 'Pop', meter: 4, div: 2, pat: 'D-DU-UDU', bpm: 84, range: [82, 126], use: 'Nhạc trẻ tốc độ vừa. Điệu dùng được nhiều bài nhất.' },
  { id: 'valse', name: 'Valse', meter: 3, div: 2, pat: 'D-DUDU', bpm: 96, range: [70, 200], use: 'Bài nhịp 3/4, đung đưa. Nhấn vào nhát đầu ô nhịp.' },
  { id: 'slow-rock', name: 'Slow rock', meter: 4, div: 3, pat: 'DDUDDUDDUDDU', bpm: 58, range: [40, 80], use: 'Bài chậm mà mỗi phách chia ba, nghe cuộn đều.' },
  { id: 'blues', name: 'Blues, swing', meter: 4, div: 3, pat: 'D-UD-UD-UD-U', bpm: 88, range: [80, 200], use: 'Nhịp lắc: nhát xuống dài, nhát lên ngắn.' },
  { id: 'bolero', name: 'Bolero', meter: 4, div: 4, pat: 'D-DUD-D-D-D-D-D-', bpm: 70, range: [0, 0], use: 'Nhạc trữ tình, nhạc vàng. Chùm ba nhát nhanh nằm ngay phách đầu.' },
  { id: 'bossa', name: 'Bossa nova', meter: 4, div: 2, pat: 'D--U--D---D--U--', bpm: 110, range: [0, 0], use: 'Nhạc nhẹ kiểu Brazil. Điệu dài hai ô nhịp, nhiều nhát rơi ngoài phách.' },
  { id: 'cha-cha', name: 'Chachacha', meter: 4, div: 2, pat: 'D-D-D-DU', bpm: 108, range: [0, 0], use: 'Nhạc khiêu vũ. Cuối ô nhịp có hai nhát nhanh "cha cha".' },
];
export const strumOf = (id: string) => STRUMS.find(s => s.id === id) ?? STRUMS[0];

/** Vòng hợp âm có sẵn để tập, mỗi hợp âm một ô nhịp. */
export const LOOPS = ['Em', 'Em Am', 'G D Em C', 'C G Am F', 'Am F C G', 'C Am Dm G', 'Am Dm E Am', 'A D E A'];

/** Bốn bước tập một bài, từ dễ tới khó. pat null: chỉ quạt lúc đổi hợp âm hoặc sang ô nhịp mới. */
export const STEPS = [
  { id: 'doi', name: 'Đổi hợp âm', speed: 0.75 },
  { id: 'phach', name: 'Mỗi phách', speed: 0.75 },
  { id: 'cham', name: 'Đúng điệu, chậm', speed: 0.75 },
  { id: 'du', name: 'Đúng điệu', speed: 1 },
] as const;
export type StepId = typeof STEPS[number]['id'];
