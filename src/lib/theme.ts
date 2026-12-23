// Chế độ sáng/tối: lưu trên máy này (không đồng bộ), gắn data-theme lên thẻ <html> để index.css đổi bảng màu.
import { useEffect, useState } from 'react';
import { setBars } from './native';

export type ThemeChoice = 'dark' | 'light' | 'system';
const KEY = 'giao-dien';
const media = () => window.matchMedia('(prefers-color-scheme: light)');

export function getTheme(): ThemeChoice {
  try { const v = localStorage.getItem(KEY); return v === 'light' || v === 'system' ? v : 'dark'; } catch { return 'dark'; }
}

/** Áp chế độ đang chọn lên trang. "Theo máy" đọc cài đặt sáng/tối của hệ điều hành. */
export function applyTheme(choice = getTheme()) {
  const light = choice === 'light' || (choice === 'system' && media().matches);
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#f4f4f5' : '#121212');
  setBars(light);
}

/** Gọi một lần khi mở web: áp chế độ đã lưu và đổi theo máy nếu chọn "Theo máy". */
export function initTheme() {
  applyTheme();
  media().addEventListener('change', () => { if (getTheme() === 'system') applyTheme(); });
}

/** Hook cho ô cài đặt: trả về chế độ đang chọn và hàm đổi. */
export function useTheme(): [ThemeChoice, (t: ThemeChoice) => void] {
  const [theme, setTheme] = useState(getTheme);
  useEffect(() => {
    try { localStorage.setItem(KEY, theme); } catch { /* bỏ qua */ }
    applyTheme(theme);
  }, [theme]);
  return [theme, setTheme];
}
