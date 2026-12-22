// Kiểu dữ liệu của phần Hướng dẫn mỗi mục (hiện trong ngăn kéo components/GuidePanel).

export interface Guide {
  id: string;                 // mã để nhớ người dùng đã đọc chưa, đừng đổi khi đã đưa lên web
  intro: string;              // mục này dùng để làm gì, 1–2 câu
  steps: string[];            // cách dùng theo thứ tự
  groups?: { title: string; items: [string, string][] }[]; // giải thích: [tên lựa chọn hoặc con số, nghĩa là gì]
  tips?: string[];            // mẹo và lưu ý
}
