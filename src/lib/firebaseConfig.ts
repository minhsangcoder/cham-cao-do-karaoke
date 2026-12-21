// Cấu hình web của project Firebase (không phải mật khẩu: dữ liệu được khóa bằng Firestore Rules).
// Để null thì web ẩn nút đăng nhập và chỉ lưu trên máy như cũ.
// Không bật Google Analytics (measurementId) để đúng với chính sách quyền riêng tư.
import type { FirebaseOptions } from 'firebase/app';

export const firebaseConfig: FirebaseOptions | null = {
  apiKey: 'AIzaSyAq5JlnWAdDX1DjYgzvnOYOaJl5rmLAb1E',
  authDomain: 'vocal-gym-126c0.firebaseapp.com',
  projectId: 'vocal-gym-126c0',
  storageBucket: 'vocal-gym-126c0.firebasestorage.app',
  messagingSenderId: '1032211129973',
  appId: '1:1032211129973:web:fc864f509a591ebd1efa3c',
};
