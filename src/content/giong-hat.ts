// Các loại giọng hát: quãng thường gặp, vùng hát thoải mái, đặc điểm, ca sĩ tiêu biểu, cách đệm hợp âm cho hợp.
// Số nốt là số MIDI (60 = Đô giữa C4). Quãng theo cách chia phổ biến của thanh nhạc cổ điển; giọng từng người có thể rộng hoặc hẹp hơn.

export interface VoiceType {
  id: string;
  name: string;          // tên tiếng Việt
  en: string;            // tên quốc tế
  gender: 'nam' | 'nu';
  low: number; high: number;          // quãng thường gặp
  comfLow: number; comfHigh: number;  // vùng hát thoải mái (tessitura), chỗ giọng đẹp và đỡ mệt nhất
  sound: string;         // nghe ra sao
  singers: string;       // ca sĩ tiêu biểu (thường được xếp vào loại giọng này)
  accomp: string;        // đệm hợp âm thế nào cho không đè giọng
}

export const VOICE_TYPES: VoiceType[] = [
  {
    id: 'soprano', name: 'Nữ cao', en: 'Soprano', gender: 'nu', low: 60, high: 84, comfLow: 64, comfHigh: 79,
    sound: 'Sáng, trong, lên cao nhẹ nhàng. Giọng nữ phổ biến nhất trong hợp xướng.',
    singers: 'Maria Callas (cổ điển), Mariah Carey, Ariana Grande',
    accomp: 'Giọng ở cao nên đàn hợp âm ở quãng C3–C4 và giữ bass sâu; tránh rải nốt dày ở vùng C5 trở lên.',
  },
  {
    id: 'mezzo', name: 'Nữ trung', en: 'Mezzo-soprano', gender: 'nu', low: 57, high: 81, comfLow: 60, comfHigh: 76,
    sound: 'Ấm và đầy hơn nữ cao, vùng giữa dày, vẫn lên cao được.',
    singers: 'Cecilia Bartoli (cổ điển), Adele, Beyoncé',
    accomp: 'Đàn hợp âm quanh C3–C4, để vùng C4–E5 trống cho giọng. Thế đảo hợp âm gọn, ít nốt là đủ.',
  },
  {
    id: 'alto', name: 'Nữ trầm', en: 'Alto / Contralto', gender: 'nu', low: 53, high: 77, comfLow: 55, comfHigh: 72,
    sound: 'Trầm, dày, hơi khàn ấm. Hiếm hơn nữ cao, rất có màu riêng.',
    singers: 'Marian Anderson (cổ điển), Tracy Chapman, Toni Braxton',
    accomp: 'Giọng nằm cùng vùng với tay trái piano, nên để hợp âm cao hơn (C4–C5) hoặc thưa ra, bass đi đơn nốt.',
  },
  {
    id: 'countertenor', name: 'Nam cao phản', en: 'Countertenor', gender: 'nam', low: 55, high: 77, comfLow: 57, comfHigh: 72,
    sound: 'Giọng nam hát ở vùng nữ trầm bằng giọng óc (falsetto) luyện kỹ. Rất hiếm.',
    singers: 'Philippe Jaroussky, Andreas Scholl (cổ điển)',
    accomp: 'Giống nữ trầm: hợp âm ở C4–C5 hoặc thật thưa, không chồng lên vùng G3–C5.',
  },
  {
    id: 'tenor', name: 'Nam cao', en: 'Tenor', gender: 'nam', low: 48, high: 72, comfLow: 50, comfHigh: 67,
    sound: 'Sáng, khỏe ở vùng cao của giọng nam. Hay hát giai điệu chính trong nhạc pop, ballad.',
    singers: 'Luciano Pavarotti (cổ điển), Bruno Mars, Freddie Mercury',
    accomp: 'Đàn hợp âm ở C3–C4 hay mở rộng lên C5 đều được; bass sâu (C2–C3) để giọng nổi ở giữa.',
  },
  {
    id: 'baritone', name: 'Nam trung', en: 'Baritone', gender: 'nam', low: 45, high: 69, comfLow: 47, comfHigh: 64,
    sound: 'Giọng nam phổ biến nhất. Ấm, chắc, vùng giữa dày; lên cao phải dùng kỹ thuật.',
    singers: 'Dmitri Hvorostovsky (cổ điển), Frank Sinatra, Elvis Presley',
    accomp: 'Giọng nằm quanh B2–E4 nên đẩy hợp âm lên C4–C5, tay trái chỉ đánh bass đơn hoặc quãng 8.',
  },
  {
    id: 'bass', name: 'Nam trầm', en: 'Bass', gender: 'nam', low: 40, high: 64, comfLow: 43, comfHigh: 60,
    sound: 'Trầm, sâu, vang. Hay giữ bè thấp trong hợp xướng.',
    singers: 'Feodor Chaliapin (cổ điển), Johnny Cash (bass-baritone), Barry White',
    accomp: 'Để hợp âm ở C4–C5, bass nhạc cụ đừng đi quá dày ở E2–C3 vì trùng vùng giọng, dễ bị đục.',
  },
];

/** Cách đọc: hợp âm không phụ thuộc loại giọng, quãng giọng chỉ giúp chọn tông. */
export const VOICE_NOTE = 'Loại giọng không chỉ do quãng: còn do màu giọng (sáng hay tối) và chỗ chuyển giọng (passaggio). Hai người cùng quãng vẫn có thể khác loại. Hợp âm của bài đi theo tông và giai điệu, không theo loại giọng; quãng giọng giúp bạn chọn tông hát vừa sức, và chọn chỗ đặt hợp âm đệm để không đè lên giọng.';
