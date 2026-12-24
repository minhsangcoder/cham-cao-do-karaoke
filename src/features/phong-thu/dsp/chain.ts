// Thông số của bàn mix, dạng số thuần để gửi qua luồng phát nhạc. settings.ts đổi từ thanh trượt trên màn hình ra các số này.

export interface Chain {
  bypass: number;      // 1: nghe bản gốc (giọng chưa xử lý, cùng độ to để so cho công bằng)
  solo: number;        // 1: chỉ nghe giọng
  // Giọng
  rawGain: number; voiceGain: number;                               // rawGain: âm lượng bản gốc khi so; voiceGain: đưa giọng đã xử lý về -20 LUFS trước khi vào EQ, nén
  hp: number; lp: number;                                           // cắt trầm, cắt cao (Hz)
  body: number; mud: number; pres: number; air: number;             // EQ 4 dải (dB): 180, 380, 3500 Hz và từ 10 kHz
  deess: number;                                                    // giảm chói "s", "x" tối đa bao nhiêu dB
  comp: number;                                                     // nén 0–1
  drive: number;                                                    // làm dày tiếng 0–1
  double: number;                                                   // hát đôi 0–1
  reverb: number; room: number; pre: number; damp: number;          // vang: độ lớn 0–1, đuôi (giây), trễ (ms), độ tối 0–1
  echo: number; echoTime: number; echoFb: number;                   // nhại: độ lớn 0–1, khoảng cách (giây), lặp lại 0–1
  level: number;                                                    // âm lượng giọng (tuyến tính)
  // Nhạc
  beat: number; duck: number;                                       // âm lượng nhạc, nhường chỗ cho giọng (dB)
  // Master
  tilt: number; glue: number; width: number; out: number; ceiling: number; // tối/sáng (dB), dán 0–1, rộng 0–2, độ to (tuyến tính), trần
}

export const NEUTRAL: Chain = {
  bypass: 0, solo: 0, rawGain: 1, voiceGain: 1, hp: 80, lp: 20000, body: 0, mud: 0, pres: 0, air: 0, deess: 0, comp: 0, drive: 0, double: 0,
  reverb: 0, room: 1.2, pre: 20, damp: 0.5, echo: 0, echoTime: 0.3, echoFb: 0.3, level: 1, beat: 1, duck: 0, tilt: 0, glue: 0, width: 1, out: 1, ceiling: 0.891,
};
