// Hướng dẫn cho nhóm Công cụ: Phòng thu, Phối nhạc.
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

export const PHOI_NHAC: Guide = {
  id: 'phoi-nhac',
  intro: 'Tạo beat từ trống, bass, đàn, dàn dây và nhiều nhạc cụ khác. Để web dựng sẵn cả bài rồi sửa, hoặc tự đặt từng nốt từ trang trống. Xong thì hát lên hoặc tải về.',
  steps: [
    'Chọn Người mới (ít nhạc cụ, dễ dùng) hoặc Dân chuyên (đủ mọi nhạc cụ). Đổi lúc nào cũng được, bài đang làm giữ nguyên.',
    'Bấm nút tròn ở Beat mẫu để nghe thử, bấm tên beat để mở ra sửa. Hoặc chọn thể loại, tông, tốc độ rồi bấm Dựng beat. Có sẵn câu hát trong đầu thì dùng Hát rồi tự phối beat. Muốn tự đặt từng nốt thì dùng Tự làm từ trang trống.',
    'Bấm nút nghe. Lặp đoạn thì nghe đi nghe lại đoạn đang chọn, hợp để sửa. Cả bài thì chạy từ chỗ đang đứng tới hết.',
    'Bấm một đoạn ở thanh trên (Lời, Điệp khúc...) rồi bấm vào hợp âm muốn đổi. Bass, đàn và giai điệu tự chơi theo hợp âm mới.',
    'Ở thẻ Nhạc cụ, gạt công tắc để cho nhạc cụ vào hay ra khỏi đoạn, kéo thanh để to nhỏ.',
    'Bấm tên nhạc cụ để đổi tiếng, đổi Kiểu chơi, bấm Biến thể khác, hoặc sửa từng nốt trong bảng.',
    'Bấm Hát lên beat này để sang Phòng thu với beat đã sẵn, hoặc tải M4A, WAV.',
  ],
  groups: [
    { title: 'Tự làm từ trang trống', items: [
      ['Hướng dẫn từng bước', 'Làm một beat đầu tay qua 21 bước. Khung nét đứt trên bảng nốt là chỗ cần bấm. Bí thì bấm Làm hộ tôi. Bấm Vì sao để đọc bài giảng của bước đó.'],
      ['Mở trang trống', 'Một đoạn 4 ô nhịp, chưa có nhạc cụ nào. Bấm + Trống, + Hợp âm, + Bass hay + Giai điệu để thêm, rồi đặt nốt trong bảng.'],
      ['Tự đặt nốt, Có sẵn mẫu', 'Lúc thêm nhạc cụ: để bảng trống cho bạn đặt, hoặc cho web chơi theo mẫu. Bài nào cũng chọn được. Muốn lấy mẫu sau thì đổi ở ô Kiểu chơi.'],
      ['Chơi tay', 'Hàng phím to để chơi bằng ngón tay, hoặc bằng phím A S D F G H J K L ; trên máy tính. Chỉ có nốt hợp tông nên không sợ chỏi.'],
      ['Ghi, Gõ nhịp', 'Bấm Ghi rồi chơi, web chép vào bảng nốt và tự kéo vào ô lưới. Chơi thêm ở vòng sau thì nốt chồng thêm lên.'],
      ['Sắp xếp bài', 'Mỗi cột một đoạn, mỗi hàng một nhạc cụ, bấm ô để bật tắt. Chép thành đoạn mới là bản riêng, sửa không ảnh hưởng đoạn cũ.'],
      ['Đổi hợp âm', 'Nốt bạn tự đặt thì đứng yên khi đổi hợp âm. Dời lại vào hàng cam nhạt cho khỏi chỏi.'],
    ] },
    { title: 'Hát rồi tự phối beat', items: [
      ['Cách làm', 'Chọn thể loại, bấm nút micro rồi hát không cần nhạc. Hát xong bấm dừng, web nghe ra nốt, tông, tốc độ và mở luôn beat. Dùng bản đã ghi ở mục khác hoặc file có sẵn cũng được.'],
      ['Hát sao cho dễ nghe ra', 'Chỗ yên tĩnh, đều nhịp, rõ chữ, từ 20 giây trở lên. Rap hoặc hát ngẫu hứng thì web dễ đoán sai nhịp hơn.'],
      ['Gõ nhịp trong tai nghe', 'Nằm trong Tùy chọn thêm. Hát theo tiếng gõ thì tốc độ chắc chắn đúng. Tiếng gõ cao là phách đầu ô nhịp. Nên đeo tai nghe để tiếng gõ không lọt vào bản thu.'],
      ['Tốc độ nghe được', 'Beat chạy nhanh hoặc chậm gấp đôi ý bạn thì chọn số khác.'],
      ['Phách đầu', 'Trống và hợp âm vào lệch câu hát thì bấm Sớm hơn hoặc Trễ hơn, mỗi lần dời một phách.'],
      ['Tông', 'Ở thẻ Bản hát của bạn: nói cho web biết bạn hát tông nào nếu hợp âm nghe chỏi. Muốn cả beat lẫn giọng lên hay xuống thì dùng nút Tông ở thanh phát.'],
      ['Mix giọng với beat', 'Đưa giọng đã khớp nhịp cùng beat sang Phòng thu để đóng tune, mix và tải về.'],
    ] },
    { title: 'Người mới, Dân chuyên', items: [
      ['Người mới', 'Hơn 30 nhạc cụ hay dùng nhất, chọn từ danh sách ngắn.'],
      ['Dân chuyên', 'Khoảng 180 nhạc cụ: đủ dàn nhạc giao hưởng, guitar, bass, kèn, nhạc cụ các nước, tiếng điện tử, hiệu ứng. Bấm vào ô Nhạc cụ để mở kho, bấm tên để đổi và nghe thử. Bảng trống có thêm 16 tiếng gõ ở ô Thêm tiếng.'],
    ] },
    { title: 'Thanh phát', items: [
      ['BPM', 'Số phách trong một phút. Ballad khoảng 60 đến 80, V-pop khoảng 90 đến 120, trap khoảng 130 đến 150.'],
      ['Tông', 'Cả bài lên hay xuống nửa cung mỗi lần bấm. Hát bị với thì hạ xuống, hát bị trầm thì nâng lên.'],
      ['Mũi tên cong', 'Hoàn tác và làm lại, lùi được 80 bước.'],
      ['Vạch dưới tên đoạn', 'Vạch mỏng là đoạn nhẹ, vạch dày màu cam là đoạn căng nhất.'],
    ] },
    { title: 'Đoạn', items: [
      ['Nhẹ, Vừa, Căng', 'Nhẹ thì trống thưa, đàn chơi ít nốt. Căng thì thêm chập, thêm tiếng gõ, có câu dồn trống to.'],
      ['Lặp thêm', 'Cho đoạn này chơi thêm một lần nữa. Các lần dùng chung một bản nên sửa một lần là đổi hết.'],
      ['Tách riêng', 'Biến lần này thành bản riêng, sửa mà không ảnh hưởng các lần khác.'],
      ['Chia đôi ô nhịp', 'Một ô nhịp chơi hai hợp âm, mỗi hợp âm hai phách.'],
      ['Chữ nhỏ I, iv, V', 'Số thứ tự của hợp âm trong tông. Chữ thường là hợp âm thứ.'],
    ] },
    { title: 'Nhạc cụ', items: [
      ['M, S', 'M tắt tiếng nhạc cụ đó, S chỉ nghe riêng nó.'],
      ['Kiểu chơi', 'Cách đánh: rải, đập phách, quạt, walking bass, trap, bolero... Đổi kiểu thì nốt được dựng lại.'],
      ['Biến thể khác', 'Vẫn kiểu đó nhưng thêm bớt vài nốt. Chưa ưng thì bấm tiếp.'],
      ['Sửa tay', 'Khi bạn sửa một nốt, nhạc cụ đó trong đoạn đó giữ nguyên nốt của bạn, không tự đổi theo hợp âm nữa. Bấm Về mẫu gốc để web dựng lại.'],
      ['Nhún theo trống cái', 'Mỗi lần trống cái đánh, nhạc cụ này nhỏ xuống rồi nổi lên lại, nghe nhún nhảy như nhạc house.'],
      ['Vang, Nhại, Tối sáng', 'Vang là tiếng ngân căn phòng, nhại là tiếng lặp theo nhịp, tối sáng là bớt hay để nguyên tiếng cao.'],
    ] },
    { title: 'Bảng nốt', items: [
      ['Trống', 'Mỗi hàng là một tiếng, mỗi ô là một phần tư phách. Bấm ô để gõ, bấm lại để bỏ. Rền là gõ dồn nhiều tiếng trong một ô.'],
      ['Nhạc cụ khác', 'Càng lên trên càng cao, càng sang phải càng về sau. Bấm ô trống để thêm nốt, bấm vào nốt để chọn rồi sửa ở hàng nút bên dưới.'],
      ['Từng nốt, Cả hợp âm', 'Cả hợp âm: bấm một lần là đặt đủ các nốt của hợp âm đang vang, nốt bạn bấm là nốt thấp nhất.'],
      ['Lặp nốt', 'Chép 1, 2 hoặc 4 ô nhịp đầu ra hết đoạn, thay cho nốt đang có ở các ô sau.'],
      ['Chuột và bàn phím', 'Kéo nốt để dời, kéo mép phải để dài ngắn. Chọn nốt rồi dùng phím mũi tên hoặc Delete.'],
      ['Ô cam nhạt', 'Nốt thuộc hợp âm đang vang. Đặt nốt dài vào đó thì chắc chắn thuận tai.'],
    ] },
    { title: 'Tải về', items: [
      ['M4A, WAV', 'Cả bài, độ to đã đưa về -14 LUFS như các mạng nghe nhạc.'],
      ['MIDI', 'Bản nốt không có tiếng, để làm tiếp trong FL Studio, Ableton, GarageBand, MuseScore.'],
      ['Từng nhạc cụ', 'Mỗi nhạc cụ một file WAV dài bằng nhau, xếp chồng lên là khớp.'],
    ] },
  ],
  tips: [
    'Làm điệp khúc trước, vì đó là đoạn đầy nhất. Lời và mở đầu chỉ là điệp khúc bớt nhạc cụ đi.',
    'Beat để hát thì chừa chỗ cho giọng: lúc có lời, tắt bớt nhạc cụ giai điệu.',
    'Đeo tai nghe khi chỉnh bass, vì loa điện thoại gần như không phát ra tiếng trầm.',
    'Bài tự lưu trên máy này sau mỗi lần sửa, tối đa 30 bài. Xóa dữ liệu trình duyệt thì mất, nên tải MIDI hoặc WAV về giữ.',
    'Beat bạn làm ở đây là của bạn, được dùng để kiếm tiền. Tiếng nhạc cụ lấy từ bộ MuseScore General (giấy phép MIT), phần còn lại web tự tạo.',
    'Muốn hiểu vì sao phối như vậy, học khóa Làm beat trong mục Học nhạc. Chưa biết gì thì bắt đầu ở khóa Tự làm beat từ trang trống.',
  ],
};
