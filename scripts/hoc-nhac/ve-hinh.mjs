// Vẽ 24 hình minh họa của sổ tay ra public/hoc-nhac/anh/*.svg và ghi cỡ, vị trí số đánh dấu vào scripts/hoc-nhac/hinh.json.
// Chạy từ thư mục gốc repo: node scripts/hoc-nhac/ve-hinh.mjs && python3 scripts/hoc-nhac/thay_hinh.py
import { writeFileSync } from 'node:fs';
import { ABLETON } from './hinh/ableton.mjs';
import { LY_THUYET } from './hinh/ly-thuyet.mjs';
import { hinh } from './hinh/ve.mjs';

const ghi = nhom => Object.fromEntries(Object.entries(nhom).map(([ma, [ten, [w, h, trong, so = []]]]) => {
  writeFileSync(`public/hoc-nhac/anh/${ma}.svg`, hinh(w, h, trong, ten));
  return [ma, { src: `anh/${ma}.svg`, w, h, calls: so.map(([k, x, y]) => [k, +(100 * x / w).toFixed(1), +(100 * y / h).toFixed(1)]) }];
}));
writeFileSync('scripts/hoc-nhac/hinh.json', JSON.stringify({ 'data-frames': ghi(ABLETON), 'data-docs': ghi(LY_THUYET) }, null, 1) + '\n');
