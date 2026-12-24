// Ô Cài đặt mở bằng nút bánh răng. Hiện có chế độ sáng/tối, thêm cài đặt khác vào đây.
import { useTheme, type ThemeChoice } from '../lib/theme';

const THEMES: [ThemeChoice, string][] = [['dark', 'Tối'], ['light', 'Sáng'], ['system', 'Theo máy']];

export default function Settings({ onBack }: { onBack: () => void }) {
  const [theme, setTheme] = useTheme();
  return (
    <div className="stack">
      <div className="row between">
        <b>Cài đặt</b>
        <button type="button" className="btn-outline acct-small" onClick={onBack}>Quay lại</button>
      </div>
      <div>
        <p className="small muted">Giao diện</p>
        <div className="seg acct-seg">
          {THEMES.map(([v, label]) => <button key={v} type="button" aria-pressed={theme === v} onClick={() => setTheme(v)}>{label}</button>)}
        </div>
      </div>
    </div>
  );
}
