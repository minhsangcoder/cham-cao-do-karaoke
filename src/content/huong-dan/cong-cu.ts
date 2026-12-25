// Hướng dẫn cho nhóm Công cụ: Phòng thu.
import type { Guide } from './types';

export const PHONG_THU: Guide = {
  id: 'phong-thu',
  intro: 'Biến bản hát thô thành bản nghe được: bỏ ồn, đóng tune, trộn với nhạc nền, rồi tải về đăng lên TikTok hay YouTube.',
  steps: [
    'Chọn nhạc nền trước nếu muốn hát theo: file karaoke hoặc beat. Không có nhạc thì bỏ trống.',
    'Lấy giọng: bấm nút tròn để thu ngay, chọn Bản đã ghi, hoặc chọn file (cả video đang hát cũng được).',
    'Bấm một Kiểu, bấm nút nghe, rồi chuyển qua lại giữa Gốc và Đã chỉnh để so.',
    'Muốn chỉnh thêm thì đi lần lượt bốn bước: Làm sạch, Đóng tune, Mix, Master. Kéo thanh nào nghe ngay thanh đó.',
    'Bấm Tải về. File giọng là video thì có thêm nút tải video đã thay tiếng.',
  ],
  groups: [
    { title: 'Trình phát', items: [
      ['Gốc, Đã chỉnh', 'Hai bản được đưa về cùng độ to, nên bản nào hay hơn là do chỉnh chứ không phải do to hơn.'],
      ['Chỉ giọng', 'Tắt nhạc để nghe rõ giọng còn ồn hay méo không.'],
      ['Hình sóng', 'Bấm để tua. Hàng trên là giọng, hàng dưới là nhạc. Kéo khối giọng sang trái hay phải để dời chỗ vào hát.'],
    ] },
    { title: 'Bước 1: Làm sạch', items: [
      ['Giảm ồn', 'Bỏ tiếng quạt, máy lạnh, tiếng xì. Web tự chọn mức theo bản thu. Kéo quá tay thì giọng nghe như dưới nước.'],
      ['Tiếng lặt vặt', 'Bỏ tiếng lách cách, tiếng chép miệng, tiếng chạm micro, và làm êm khoảng nghỉ.'],
      ['Tiếng thở', 'Hạ nhỏ tiếng lấy hơi giữa các câu. Nên chừa lại một chút cho tự nhiên.'],
      ['Chỉ giữ giọng bằng AI', 'Dùng khi bản thu lẫn nhạc hoặc tiếng người khác. Lần đầu phải tải mô hình khoảng 180 MB.'],
    ] },
    { title: 'Bước 2: Đóng tune', items: [
      ['Độ mạnh', 'Khoảng 30 đến 60 là sửa cho chuẩn mà không ai nhận ra. Gần 100 là tiếng máy kiểu auto-tune.'],
      ['Tông', 'Web tự dò theo nhạc nền. Nếu nhiều nốt bị kéo sai chỗ thì chọn lại đúng tông của bài.'],
      ['Bảng nốt', 'Bấm một nốt rồi dùng mũi tên để nâng hạ nửa cung, hoặc chọn Để như gốc với chỗ bạn cố ý luyến láy.'],
      ['Làm phẳng nốt', 'Càng cao thì rung giọng càng ít, nốt càng thẳng.'],
      ['Tốc độ kéo', '0 ms là kéo tức thì, nghe rõ tiếng máy. Từ 50 ms trở lên thì mềm.'],
      ['Nốt được dùng', 'Tắt nốt nào thì giọng không bị kéo về nốt đó nữa.'],
    ] },
    { title: 'Bước 3: Mix', items: [
      ['Vang', 'Tiếng ngân của căn phòng. Nhiều quá thì lời bị nhòe.'],
      ['Nhại', 'Tiếng lặp lại theo nhịp bài, như dàn karaoke.'],
      ['Đều giọng', 'Kéo câu to và câu nhỏ lại gần nhau để không bị nhạc nuốt lời (dân làm nhạc gọi là nén, compressor).'],
      ['Sáng, Ấm', 'Sáng thì rõ lời, Ấm thì dày giọng.'],
      ['Nhạc nhường giọng', 'Lúc bạn hát, nhạc tự nhỏ xuống một chút ở vùng tiếng của lời.'],
      ['Vào hát ở phút, Tự căn', 'Chỉnh khi giọng nghe sớm hay trễ hơn nhạc. Mỗi nút dời 10 hoặc 100 phần nghìn giây.'],
    ] },
    { title: 'Bước 4: Master', items: [
      ['Độ to', 'Để -14 LUFS là hợp TikTok, YouTube, Spotify. Kéo to hơn thì tiếng bị ép.'],
      ['Tối, sáng', 'Chỉnh màu cả bài, cả giọng lẫn nhạc.'],
      ['Dán giọng với nhạc', 'Nén nhẹ cả bài để giọng và nhạc nghe như thu cùng một chỗ.'],
      ['Độ rộng', 'Nhạc mở rộng ra hai tai. Giọng vẫn ở giữa.'],
    ] },
  ],
  tips: [
    'Bản thu tốt vẫn quan trọng nhất: phòng kín, tắt quạt, micro cách miệng khoảng một gang tay, đeo tai nghe.',
    'Nên dùng tai nghe có dây khi thu theo nhạc. Tai nghe Bluetooth làm nhạc tới trễ, giọng sẽ bị trễ theo, lúc đó dùng Tự căn hoặc nút dời.',
    'Web không cứu được bản thu bị vỡ tiếng do hát sát micro quá to.',
    'Bài đang làm mất khi đóng trang, nên tải về trước. Bản thu gốc thì vẫn còn trong Bản đã ghi.',
    'Mọi thứ xử lý ngay trên máy bạn, không gửi giọng hát đi đâu.',
  ],
};
