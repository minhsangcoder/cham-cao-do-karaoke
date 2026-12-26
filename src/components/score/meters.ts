// Các loại nhịp: mỗi phách nhỏ mạnh nhẹ ra sao và gom nhóm thế nào. Dùng cho khối nghe nhịp, gõ nhịp và nối đuôi nốt.

export interface Meter {
  sig: string;
  beats: number[];      // độ mạnh từng phách: 3 mạnh, 2 mạnh vừa, 1 nhẹ
  unit: number;         // độ dài một phách, đơn vị là 1/48 nốt đen
  group: number[];      // nhóm nối đuôi nốt móc, cùng đơn vị
  count: string[];      // cách đếm
  speed: number;        // số phách mỗi phút khi nghe thử
}

export const Q = 48; // một nốt đen
const E = Q / 2;     // một nốt móc đơn
const so = (n: number) => ['Một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai'].slice(0, n);
const quarter = (sig: string, beats: number[], speed = 96): Meter => ({ sig, beats, unit: Q, group: beats.map(() => Q), count: so(beats.length), speed });
const eighth = (sig: string, beats: number[], group: number[], speed = 200, count = so(beats.length)): Meter => ({ sig, beats, unit: E, group: group.map(g => g * E), count, speed });

/** Nhịp hỗn hợp có hai cách ghép thì mã thêm phần sau dấu gạch, ví dụ '5/4-23' là 2+3. */
export const METERS: Record<string, Meter> = {
  '2/4': quarter('2/4', [3, 1]),
  '3/4': quarter('3/4', [3, 1, 1], 112),
  '4/4': quarter('4/4', [3, 1, 2, 1]),
  '5/4': quarter('5/4', [3, 1, 1, 2, 1], 120),
  '5/4-23': quarter('5/4', [3, 1, 2, 1, 1], 120),
  '7/4': quarter('7/4', [3, 1, 2, 1, 2, 1, 1], 120),
  '2/2': { ...quarter('2/2', [3, 1], 80), unit: 2 * Q, group: [Q, Q, Q, Q] },
  '3/8': eighth('3/8', [3, 1, 1], [3]),
  '6/8': eighth('6/8', [3, 1, 1, 2, 1, 1], [3, 3]),
  '9/8': eighth('9/8', [3, 1, 1, 2, 1, 1, 2, 1, 1], [3, 3, 3]),
  '12/8': eighth('12/8', [3, 1, 1, 2, 1, 1, 2, 1, 1, 2, 1, 1], [3, 3, 3, 3]),
  '5/8': eighth('5/8', [3, 1, 1, 2, 1], [3, 2]),
  '7/8': eighth('7/8', [3, 1, 2, 1, 2, 1, 1], [2, 2, 3]),
};

/** Độ dài một ô nhịp. */
export const barLength = (m: Meter) => m.unit * m.beats.length;
