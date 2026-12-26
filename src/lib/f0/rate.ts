// Hai con số AI dò cao độ dùng chung. Tách riêng để trang chính không phải kéo theo thư viện chạy AI.
export const RATE = 16000; // tần số mẫu mô hình cần
export const STEP = 256;   // số mẫu mỗi khung (16 ms)

/** midi: cao độ (số MIDI có phần lẻ), khung i nằm ở giây i * STEP / RATE. sure: 0..1, từ 0,5 trở lên là có giọng. */
export interface Guide { midi: Float32Array; sure: Float32Array }
