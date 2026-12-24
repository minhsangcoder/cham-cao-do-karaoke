# App Android

Web được đóng gói nguyên vẹn vào app bằng Capacitor. Thư mục `android/` là dự án Android, cấu hình ở `capacitor.config.ts`, phần code chỉ chạy trong app ở `src/lib/native.ts`.

## Lấy bản cài thử
Mỗi PR và mỗi lần đẩy lên `main`, GitHub Actions (App Android) dựng `mv-gym-thu.apk`, cài lên máy Android ảo, mở từng mục và chụp ảnh. Tải thẳng file APK mới nhất: https://github.com/minhsangcoder/vocal-gym/releases/download/ban-thu/mv-gym-thu.apk

Bản thử có tên **MV Gym thử** và tên gói riêng (`...mvgym.thu`), nên nằm cạnh bản Google Play được. `android/app/thu-nghiem.keystore` chỉ dùng cho bản thử.

## Tự dựng trên máy
Cần Android Studio (có SDK 37), JDK 21 và Node 24: `npm run app:sync`, rồi `cd android && ./gradlew assembleDebug`.

## Lưu ý
- Tên gói `io.github.minhsangcoder.mvgym` không đổi được sau khi đăng lên Google Play.
- Khóa ký bản Google Play là bí mật, **không đưa vào repo** (repo công khai).
- Sửa web thì phải dựng và cập nhật app lại, app không tự lấy bản web mới.
- App không có đăng nhập, dữ liệu chỉ nằm trên máy. Trang xóa tài khoản cũ mở bằng trình duyệt, vì Google chặn đăng nhập trong WebView.
