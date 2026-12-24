// Cấu hình web của project Firebase (không phải mật khẩu: dữ liệu được khóa bằng Firestore Rules).
// Web đã bỏ đăng nhập. Cấu hình này chỉ còn dùng để tải kết quả cũ về máy và xóa tài khoản cũ (oldAccount.ts).
// Không bật Google Analytics (measurementId) để đúng với chính sách quyền riêng tư.
import type { FirebaseOptions } from 'firebase/app';

export const firebaseConfig: FirebaseOptions = {
  apiKey: 'AIzaSyAq5JlnWAdDX1DjYgzvnOYOaJl5rmLAb1E',
  authDomain: 'vocal-gym-126c0.firebaseapp.com',
  projectId: 'vocal-gym-126c0',
  storageBucket: 'vocal-gym-126c0.firebasestorage.app',
  messagingSenderId: '1032211129973',
  appId: '1:1032211129973:web:fc864f509a591ebd1efa3c',
};
