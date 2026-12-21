// Kiểu dữ liệu chung cho thẻ Nhận xét (Chấm bài hát, So với ca sĩ, Luyện thanh).

export interface Review {
  reliable: boolean;
  verdict: string;        // một câu tổng kết
  warnings: string[];     // vì sao kết quả có thể chưa đúng, và cách sửa
  good: string[];         // điểm tốt
  fix: string[];          // điểm cần sửa
  practice: string[];     // bài tập gợi ý
}

/** Câu mở đầu chung khi chép kết quả để hỏi AI. */
export const AI_ASK = 'Bạn là giáo viên thanh nhạc. Hãy nhận xét bằng tiếng Việt, ngắn gọn, chỉ ra 3 điều cần sửa nhất và bài tập cụ thể cho từng điều.';
