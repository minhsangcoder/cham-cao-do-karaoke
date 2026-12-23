// Cấu hình đóng gói web thành app Android (Capacitor). Xem docs ở ANDROID.md.
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Tên gói: không đổi được sau khi đã đăng lên Google Play.
  appId: 'io.github.minhsangcoder.mvgym',
  appName: 'MV Gym',
  webDir: 'dist',
  backgroundColor: '#121212',
  plugins: { SystemBars: { insetsHandling: 'native', initialViewportFitValueHint: 'cover', style: 'DARK' } },
};

export default config;
