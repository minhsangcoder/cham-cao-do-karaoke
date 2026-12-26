// Nút chuyển bản đọc của lộ trình nhạc lý: Người mới (giải thích đầy đủ) hoặc Có nền tảng (chỉ điều cần nhớ). Tiến độ dùng chung.
import css from './LoTrinh.module.css';

export default function ModeSwitch({ brief, onChange }: { brief: boolean; onChange: (brief: boolean) => void }) {
  return (
    <div className={`seg ${css.mode}`} role="group" aria-label="Chế độ học">
      <button type="button" aria-pressed={!brief} onClick={() => onChange(false)}>Người mới</button>
      <button type="button" aria-pressed={brief} onClick={() => onChange(true)}>Có nền tảng</button>
    </div>
  );
}
