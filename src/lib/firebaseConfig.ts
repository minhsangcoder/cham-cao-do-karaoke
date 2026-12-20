// Cấu hình web của project Firebase (không phải mật khẩu: dữ liệu được khóa bằng Firestore Rules).
// Để null thì web ẩn nút đăng nhập và chỉ lưu trên máy như cũ.
import type { FirebaseOptions } from 'firebase/app';

export const firebaseConfig: FirebaseOptions | null = null;
