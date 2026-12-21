// Kiểu dữ liệu cho mục Kiến thức âm nhạc.
export interface Genre {
  id: string;
  name: string;
  period: string;            // thời kỳ ra đời, ví dụ "1938–1954"
  start: number;             // năm bắt đầu (ước lượng) để sắp xếp; nhạc truyền thống lâu đời dùng số nhỏ như 1000
  summary: string;           // một hai câu: dòng nhạc là gì
  sound?: string;            // đặc điểm âm nhạc
  themes?: string;           // chủ đề lời
  people?: string;           // tác giả, nghệ sĩ tiêu biểu
  more?: string;             // ghi chú thêm
  table?: { head: string[]; rows: string[][] }; // bảng phụ (ví dụ di sản UNESCO)
  songs: [string, string][]; // [tên bài, tác giả / nghệ sĩ]
}

export interface Region {
  id: string;
  name: string;
  intro: string;
  sources: { label: string; url: string }[];
  genres: Genre[];
}
