// Trang hướng dẫn xóa tài khoản MV Gym. Link này được khai trên Google Play nên phải mở được khi chưa đăng nhập.
import { Link } from 'react-router-dom';

export default function DeleteAccountPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Xóa tài khoản MV Gym</h1>
      </header>
      <article className="card stack prose">
        <h2>Cách xóa</h2>
        <ol className="steps">
          <li>Bấm <b>Đăng nhập</b> ở góc trên bên phải trang này, chọn đúng tài khoản Google bạn đã dùng.</li>
          <li>Bấm vào ảnh đại diện của bạn ở góc đó.</li>
          <li>Chọn <b>Xóa tài khoản và dữ liệu</b> rồi xác nhận. Google có thể hỏi bạn đăng nhập lại một lần.</li>
        </ol>
        <h2>Những gì bị xóa</h2>
        <p>Tài khoản đăng nhập (tên, email, ảnh đại diện) và mọi kết quả luyện tập đã đồng bộ. Việc xóa diễn ra ngay và không khôi phục được. Google có thể giữ bản sao lưu thêm tối đa 180 ngày rồi xóa hẳn.</p>
        <h2>Những gì còn lại</h2>
        <p>Kết quả lưu trên máy bạn vẫn còn. Muốn xóa nốt thì xóa dữ liệu duyệt web của trang này, hoặc gỡ app.</p>
        <h2>Không đăng nhập được?</h2>
        <p>Nhắn tại <a href="https://github.com/minhsangcoder/vocal-gym/issues" target="_blank" rel="noreferrer">trang góp ý của dự án</a> để được hướng dẫn. Trang đó ai cũng đọc được, nên đừng ghi email hay thông tin riêng.</p>
        <p><Link to="/rieng-tu">Chính sách quyền riêng tư</Link></p>
      </article>
    </div>
  );
}
