// Chính sách quyền riêng tư: web lưu gì, ở đâu, ai chịu trách nhiệm và cách xóa.
import { Link } from 'react-router-dom';
import { IS_APP } from '../../lib/native';

const CONTACT = 'https://github.com/minhsangcoder/vocal-gym/issues';
const DELETE_URL = 'https://minhsangcoder.github.io/vocal-gym/#/xoa-tai-khoan'; // trong app thì mở bằng trình duyệt, vì Google chặn đăng nhập trong WebView
const UPDATED = '26/12/2026';

export default function PrivacyPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Chính sách quyền riêng tư</h1>
        <p className="muted">Cập nhật ngày {UPDATED}. Trang này nói rõ web lưu gì về bạn, lưu ở đâu và bạn xóa thế nào.</p>
      </header>
      <article className="card stack prose">
        <h2>Tóm tắt</h2>
        <ul>
          <li>Web miễn phí, không có tài khoản, không chạy quảng cáo và không bán hay chia sẻ dữ liệu của bạn cho ai.</li>
          <li>Mọi kết quả chỉ nằm trên thiết bị bạn đang dùng. Người làm web không xem được.</li>
          <li>Âm thanh từ micro và các file video, nhạc bạn đưa vào đều được xử lý ngay trên máy bạn. Chúng <b>không được tải lên</b> bất kỳ máy chủ nào.</li>
        </ul>

        <h2>1. Dữ liệu lưu trên máy bạn</h2>
        <p>Web dùng bộ nhớ của trình duyệt (localStorage) để lưu: lịch sử chấm bài hát, kết quả luyện thanh, các lượt tập đệm guitar, thống kê hát theo nốt và đoán nốt, tầm giọng bạn chọn, quãng giọng đo bằng micro (chỉ nốt thấp nhất và cao nhất), tiến độ học nhạc và nhạc cụ, tiếng hiệu ứng bạn đã lưu, những hướng dẫn bạn đã đọc và cài đặt giao diện. Bản ghi âm, nếu bạn bật ghi âm, nằm trong bộ nhớ IndexedDB của trình duyệt. Kết quả chi tiết của 50 bài hát chấm gần nhất, kèm tiếng bạn hát để nghe lại, cũng nằm ở đó và mất khi bạn bấm Xóa bài đó. Bài bạn đưa vào mục Đệm guitar được cất kèm tiếng nhạc và hợp âm để mở lại, tới khi bạn xóa bài đó khỏi danh sách. Mục Phân tích bài hát giữ 20 bài gần nhất theo cách tương tự: kết quả, tiếng của bài và các lớp nhạc đã tách.</p>
        <p>Dữ liệu này không tự chuyển sang máy khác. Xóa dữ liệu duyệt web hoặc bấm "Xóa" ở từng mục là mất hẳn, không khôi phục được.</p>

        <h2>2. Micro, video và file nhạc</h2>
        <p>Khi bạn hát vào micro, chấm bài hay so với ca sĩ, âm thanh được phân tích ngay trong trình duyệt trên máy bạn. Web không gửi âm thanh, video hay file nhạc đi đâu.</p>
        <p>Web chỉ ghi âm khi bạn tự bật công tắc Ghi âm, bấm Hát và ghi âm ở mục Hát với YouTube, hoặc bấm nút thu trong Phòng thu, Phối nhạc. File giọng bạn đưa vào Phối nhạc để dựng beat cũng được cất như một bản ghi. File bạn thêm làm một lớp trong beat được cất trên máy cùng beat đó, và được dọn đi sau khi không còn beat nào dùng. Bản ghi nằm trên thiết bị đang dùng, bạn nghe lại, tải về hoặc xóa từng bản ngay ở mục đó. Xóa dữ liệu trang web là mất hết bản ghi. Bạn có thể tắt quyền micro trong cài đặt trình duyệt bất cứ lúc nào.</p>

        <h2>3. Nếu bạn từng đăng nhập bằng Google</h2>
        <p>Từ 21/12/2026 đến khi bỏ đăng nhập, web có tùy chọn đồng bộ bằng tài khoản Google. Ai đã dùng thì tên, email, ảnh đại diện và kết quả luyện tập (không có âm thanh) còn nằm trên Firebase, máy chủ của Google ở nước ngoài. Web không gửi thêm gì lên đó nữa, và không dùng dữ liệu này vào việc nào khác ngoài trả lại cho bạn.</p>
        <p>Khi bạn mở web trên máy đang đăng nhập sẵn, kết quả được tải về máy đó. Để lấy về máy khác hoặc xóa tài khoản, vào trang {IS_APP ? <a href={DELETE_URL} target="_blank" rel="noreferrer">Xóa tài khoản MV Gym</a> : <Link to="/xoa-tai-khoan">Xóa tài khoản MV Gym</Link>}. Sau khi xóa, Google có thể giữ bản sao lưu thêm tối đa 180 ngày.</p>

        <h2>4. Dịch vụ bên ngoài web có kết nối tới</h2>
        <ul>
          <li><b>GitHub Pages:</b> nơi chứa web.</li>
          <li><b>Google Fonts:</b> tải font chữ.</li>
          <li><b>YouTube (Google):</b> chỉ khi bạn mở một video ở mục Hát với YouTube. Mục này dùng YouTube API Services để phát video. YouTube biết bạn xem video nào, có thể hiện quảng cáo và đặt cookie, theo <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">Điều khoản YouTube</a> và <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Chính sách quyền riêng tư của Google</a>. Dùng mục này là bạn đồng ý với Điều khoản YouTube. Bản ghi giọng bạn không được gửi cho YouTube.</li>
          <li><b>Hugging Face:</b> tải mô hình AI tách giọng (chỉ khi bạn dùng tính năng này, tải một lần).</li>
          <li><b>jsDelivr:</b> tải bộ chuyển đổi định dạng âm thanh (chỉ khi tệp bạn chọn là định dạng trình duyệt không tự đọc được, ví dụ ghi âm Lossless của iPhone, hoặc khi Phòng thu cần ghép tiếng vào video, nén M4A). Tệp của bạn vẫn được chuyển ngay trên máy, không gửi đi.</li>
          <li><b>Firebase (Google):</b> chỉ khi bạn từng đăng nhập, để tải kết quả cũ về hoặc xóa tài khoản.</li>
        </ul>
        <p>Như mọi trang web, các dịch vụ này có thể ghi nhận địa chỉ IP và loại trình duyệt khi tải tài nguyên, theo chính sách riêng của họ. Bản thân web không đặt cookie quảng cáo hay công cụ theo dõi nào.</p>

        <h2>5. Quyền của bạn</h2>
        <p>Dữ liệu trên máy bạn thì bạn tự xem và xóa. Với tài khoản cũ, bạn có quyền xem, sửa, yêu cầu xóa và rút lại sự đồng ý bất cứ lúc nào, theo quy định về bảo vệ dữ liệu cá nhân của Việt Nam.</p>

        <h2>6. Người chịu trách nhiệm, thay đổi và liên hệ</h2>
        <p>MV Gym do một cá nhân làm: chủ dự án <a href="https://github.com/minhsangcoder" target="_blank" rel="noreferrer">minhsangcoder</a> trên GitHub. Khi chính sách thay đổi, ngày cập nhật ở đầu trang sẽ đổi theo.</p>
        <p>Có câu hỏi hoặc yêu cầu về dữ liệu, bạn gửi tại <a href={CONTACT} target="_blank" rel="noreferrer">trang góp ý của dự án trên GitHub</a>. Trang góp ý ai cũng đọc được, nên đừng ghi email hay thông tin riêng vào đó.</p>
      </article>
    </div>
  );
}
