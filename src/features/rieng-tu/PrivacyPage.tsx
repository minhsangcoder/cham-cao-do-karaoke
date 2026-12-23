// Chính sách quyền riêng tư: web lưu gì, ở đâu, ai chịu trách nhiệm và cách xóa.
import { Link } from 'react-router-dom';
import { firebaseConfig } from '../../lib/firebaseConfig';

const CONTACT = 'https://github.com/minhsangcoder/vocal-gym/issues';
const UPDATED = '23/12/2026';

export default function PrivacyPage() {
  const login = !!firebaseConfig;
  return (
    <div className="page">
      <header className="page-head">
        <h1>Chính sách quyền riêng tư</h1>
        <p className="muted">Cập nhật ngày {UPDATED}. Trang này nói rõ web lưu gì về bạn, lưu ở đâu và bạn xóa thế nào.</p>
      </header>
      <article className="card stack prose">
        <h2>Tóm tắt</h2>
        <ul>
          <li>Web miễn phí, không bán gì, không chạy quảng cáo và không bán hay chia sẻ dữ liệu của bạn cho ai.</li>
          <li>Âm thanh từ micro và các file video, nhạc bạn đưa vào đều được xử lý ngay trên máy bạn. Chúng <b>không được tải lên</b> bất kỳ máy chủ nào.</li>
          <li>Không đăng nhập thì mọi kết quả chỉ nằm trong trình duyệt trên máy bạn.</li>
          <li>Đăng nhập bằng Google để đồng bộ thì web lưu thêm tên, email và kết quả luyện tập của bạn trên Firebase, máy chủ của Google ở nước ngoài. Web hỏi bạn đồng ý trước, và bạn xóa được bất cứ lúc nào.</li>
        </ul>

        <h2>1. Dữ liệu lưu trên máy bạn</h2>
        <p>Web dùng bộ nhớ của trình duyệt (localStorage) để lưu: lịch sử chấm bài hát, kết quả luyện thanh, thống kê hát theo nốt và đoán nốt, tầm giọng bạn chọn, quãng giọng đo bằng micro (chỉ nốt thấp nhất và cao nhất), tiến độ học nhạc và nhạc cụ, tiếng hiệu ứng bạn đã lưu, và những hướng dẫn bạn đã đọc. Dữ liệu này chỉ nằm trên trình duyệt đó, người khác dùng web không xem được. Xóa dữ liệu duyệt web hoặc bấm "Xóa" ở từng mục là xóa.</p>

        <h2>2. Micro, video và file nhạc</h2>
        <p>Khi bạn hát vào micro, chấm bài hay so với ca sĩ, âm thanh được phân tích ngay trong trình duyệt trên máy bạn. Web không ghi âm lại, không lưu và không gửi âm thanh, video hay file nhạc đi đâu. Bạn có thể tắt quyền micro trong cài đặt trình duyệt bất cứ lúc nào.</p>

        <h2>3. Khi bạn đăng nhập để đồng bộ</h2>
        {!login && <p className="muted">Hiện web chưa bật đăng nhập. Phần này áp dụng khi tính năng được bật.</p>}
        <p>Đăng nhập là tùy chọn và dùng tài khoản Google qua dịch vụ Firebase của Google. Khi đó web lưu:</p>
        <ul>
          <li><b>Thông tin tài khoản:</b> tên hiển thị, email, ảnh đại diện Google và một mã định danh. Dùng để nhận ra bạn khi đăng nhập ở máy khác. Google cũng ghi lại địa chỉ IP và loại trình duyệt lúc đăng nhập trong vài tuần để bảo mật.</li>
          <li><b>Kết quả luyện tập:</b> đúng những mục ở phần 1 (điểm, lịch sử, quãng giọng, tiến độ học, thông số tiếng hiệu ứng), không có bản ghi âm. Dùng để đồng bộ giữa điện thoại và máy tính.</li>
          <li><b>Lần bạn đồng ý:</b> nội dung bạn đã đồng ý và thời điểm bấm. Dùng làm bằng chứng.</li>
        </ul>
        <p>Web chỉ bắt đầu đồng bộ sau khi bạn tự đánh dấu đồng ý. Không đồng ý thì bạn vẫn dùng được mọi mục, kết quả chỉ nằm trên máy.</p>
        <p>Dữ liệu được lưu trên Google Cloud Firestore, máy chủ của Google nằm ngoài Việt Nam. Quy tắc truy cập chỉ cho chính tài khoản của bạn đọc và ghi dữ liệu của bạn. Người khác dùng web, kể cả người làm web, không xem được kết quả của bạn qua web. Chủ dự án có quyền quản trị Firebase nên về kỹ thuật có thể truy cập cơ sở dữ liệu, nhưng cam kết chỉ làm vậy khi cần sửa lỗi hoặc khi bạn yêu cầu.</p>
        <p>Web không dùng dữ liệu này để quảng cáo, không phân tích hành vi và không chia sẻ cho bên thứ ba, trừ Google với vai trò đơn vị lưu trữ.</p>

        <h2>4. Dịch vụ bên ngoài web có kết nối tới</h2>
        <ul>
          <li><b>GitHub Pages:</b> nơi chứa web.</li>
          <li><b>Google Fonts:</b> tải font chữ.</li>
          <li><b>Hugging Face:</b> tải mô hình AI tách giọng (chỉ khi bạn dùng tính năng này, tải một lần).</li>
          <li><b>jsDelivr:</b> tải bộ chuyển đổi định dạng âm thanh (chỉ khi tệp bạn chọn là định dạng trình duyệt không tự đọc được, ví dụ ghi âm Lossless của iPhone). Tệp của bạn vẫn được chuyển ngay trên máy, không gửi đi.</li>
          <li><b>Firebase (Google):</b> đăng nhập và đồng bộ (chỉ khi bạn đăng nhập).</li>
        </ul>
        <p>Như mọi trang web, các dịch vụ này có thể ghi nhận địa chỉ IP và loại trình duyệt khi tải tài nguyên, theo chính sách riêng của họ. Web không đặt cookie quảng cáo hay công cụ theo dõi nào.</p>

        <h2>5. Lưu bao lâu và cách xóa</h2>
        <p>Dữ liệu đồng bộ được giữ đến khi bạn xóa. Để xóa: bấm vào ảnh đại diện ở góc trên, chọn <b>Xóa tài khoản và dữ liệu</b>. Web sẽ xóa hết dữ liệu của bạn trên Firebase và xóa tài khoản đăng nhập. Google có thể giữ bản sao lưu thêm tối đa 180 ngày rồi xóa hẳn. Các bước có ở trang <Link to="/xoa-tai-khoan">Xóa tài khoản MV Gym</Link>. Dữ liệu trên máy đang dùng vẫn còn, bạn xóa thêm bằng cách xóa dữ liệu duyệt web. Chỉ đăng xuất thì dữ liệu trên tài khoản vẫn còn.</p>

        <h2>6. Quyền của bạn</h2>
        <p>Bạn có quyền biết web lưu gì về mình, xem, sửa, yêu cầu xóa và rút lại sự đồng ý bất cứ lúc nào, theo quy định về bảo vệ dữ liệu cá nhân của Việt Nam. Rút lại sự đồng ý bằng cách xóa tài khoản như ở phần 5.</p>
        <p>Nếu bạn gửi yêu cầu, chủ dự án phản hồi trong 2 ngày làm việc. Yêu cầu xem hoặc sửa dữ liệu được làm xong trong 10 ngày, rút lại đồng ý trong 15 ngày, xóa dữ liệu trong 20 ngày. Bạn cũng có quyền khiếu nại tới cơ quan bảo vệ dữ liệu cá nhân thuộc Bộ Công an.</p>

        <h2>7. Trẻ em</h2>
        <p>Nếu bạn dưới 16 tuổi, bố mẹ hoặc người giám hộ cần đồng ý trước khi bạn đăng nhập. Các mục luyện tập vẫn dùng được mà không cần đăng nhập.</p>

        <h2>8. Người chịu trách nhiệm, thay đổi và liên hệ</h2>
        <p>MV Gym do một cá nhân làm và chịu trách nhiệm về dữ liệu: chủ dự án <a href="https://github.com/minhsangcoder" target="_blank" rel="noreferrer">minhsangcoder</a> trên GitHub.</p>
        <p>Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo. Có câu hỏi hoặc yêu cầu về dữ liệu, bạn gửi tại <a href={CONTACT} target="_blank" rel="noreferrer">trang góp ý của dự án trên GitHub</a>. Trang góp ý ai cũng đọc được, nên đừng ghi email hay thông tin riêng vào đó.</p>
      </article>
    </div>
  );
}
