import type { Region } from './types';

const region: Region = {
  id: 'trung-quoc',
  name: 'Trung Quốc',
  intro: 'Nhạc pop tiếng Hoa (C-pop) có ba trung tâm lần lượt: Thượng Hải (1920s–1940s), Hồng Kông (1950s–1990s) và Đài Loan (từ 1970s), rồi đại lục từ 1980s. Gồm Mandopop (tiếng Quan Thoại) và Cantopop (tiếng Quảng Đông). Nhiều bài Hoa quen thuộc ở Việt Nam qua các bản lời Việt.',
  sources: [
    { label: 'Shidaiqu (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Shidaiqu' },
    { label: 'Mandopop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Mandopop' },
    { label: 'Cantopop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Cantopop' },
    { label: 'Kinh kịch (UNESCO)', url: 'https://ich.unesco.org/en/RL/peking-opera-00418' },
  ],
  genres: [
    {
      id: 'truyen-thong-cn', name: 'Nhạc truyền thống và hí khúc', period: 'hàng nghìn năm, đến nay', start: -500,
      summary: 'Nhạc cổ dùng thang ngũ cung với các nhạc cụ như cổ cầm (guqin), tì bà, nhị hồ, sáo trúc, cổ tranh. Hí khúc (kịch hát) có Côn khúc (UNESCO 2001) và Kinh kịch (UNESCO 2010).',
      sound: 'Giai điệu ngũ cung, nhiều nốt trang trí; độc tấu nhạc cụ là phổ biến.',
      songs: [['Cao sơn lưu thủy', 'Cổ cầm, cổ tranh'], ['Thập diện mai phục', 'Tì bà'], ['Nhị tuyền ánh nguyệt', 'Hoa Ngạn Quân (A Bính), nhị hồ'], ['Lương Chúc (Hồ điệp)', 'Hà Chiếm Hào, Trần Cương, concerto violin 1959'], ['Hoa nhài (Mạt lỵ hoa)', 'Dân ca Giang Tô']],
    },
    {
      id: 'thoi-dai-khuc', name: 'Thời đại khúc Thượng Hải', period: '1920s–1940s, sang Hồng Kông 1950s–1960s', start: 1927,
      summary: 'Nhạc pop đầu tiên của Trung Quốc, ra đời ở Thượng Hải, trộn dân ca Trung Hoa với jazz Mỹ và nhạc phim Hollywood. Lê Cẩm Huy được gọi là "cha đẻ nhạc pop Trung Quốc" với bài "Mao mao vũ" (khoảng 1927). Sau 1952 hãng đĩa chuyển sang Hồng Kông.',
      sound: 'Dàn nhạc jazz, giọng nữ cao trong, giai điệu ngũ cung pha hòa âm phương Tây.',
      people: 'Lê Cẩm Huy, Châu Tuyền, Bạch Quang, Lý Hương Lan, Diêu Lỵ.',
      songs: [['Mao mao vũ (Mưa phùn)', 'Lê Cẩm Huy, ca sĩ Lê Minh Huy'], ['Thiên nhai ca nữ', 'Châu Tuyền'], ['Dạ Thượng Hải', 'Châu Tuyền'], ['Dạ lai hương', 'Lý Hương Lan'], ['Rose, Rose, I Love You (Mai khôi mai khôi ngã ái nhĩ)', 'Diêu Lỵ']],
    },
    {
      id: 'mandopop', name: 'Mandopop Đài Loan', period: 'thập niên 1970 đến nay', start: 1975,
      summary: 'Từ thập niên 1970 Đài Bắc thành trung tâm nhạc tiếng Hoa, với phong trào "dân ca vườn trường" (campus folk) của sinh viên và Đặng Lệ Quân. Từ năm 2000, Châu Kiệt Luân phổ biến "Trung Quốc phong": R&B và rap trộn chất liệu cổ.',
      sound: 'Ballad piano, folk guitar; về sau có R&B, rock band, nhạc cụ dân tộc trong phối khí.',
      people: 'Đặng Lệ Quân, La Đại Hựu, Tề Dự, Trương Huệ Muội, Châu Kiệt Luân, Thái Y Lâm, Mayday (Ngũ Nguyệt Thiên).',
      songs: [['Ánh trăng nói hộ lòng tôi (Nguyệt lượng đại biểu ngã đích tâm)', 'Đặng Lệ Quân'], ['Điềm mật mật', 'Đặng Lệ Quân'], ['Đồng niên (Tuổi thơ)', 'La Đại Hựu'], ['Ngày mai sẽ tốt hơn', 'La Đại Hựu và 60 ca sĩ'], ['Đông phong phá', 'Châu Kiệt Luân'], ['Thanh hoa từ', 'Châu Kiệt Luân'], ['Đột nhiên rất nhớ em', 'Mayday']],
    },
    {
      id: 'cantopop', name: 'Cantopop Hồng Kông', period: 'thập niên 1970 đến nay', start: 1974,
      summary: 'Nhạc pop tiếng Quảng Đông, bùng nổ giữa thập niên 1970 với Hứa Quán Kiệt và nhạc phim, nhạc phim truyền hình TVB. Đỉnh cao là thập niên 1980–1990 với Trương Quốc Vinh, Mai Diễm Phương và "Tứ đại thiên vương". Nhiều bài là bản cover nhạc Nhật.',
      sound: 'Pop ballad và dance; lời tiếng Quảng Đông phải khớp 6–9 thanh với giai điệu.',
      people: 'Hứa Quán Kiệt, Đàm Vịnh Lân, Trương Quốc Vinh, Mai Diễm Phương, Beyond, Tứ đại thiên vương (Trương Học Hữu, Lưu Đức Hoa, Lê Minh, Quách Phú Thành), Vương Phi.',
      songs: [['Quỷ mã song tinh', 'Hứa Quán Kiệt'], ['Monica', 'Trương Quốc Vinh'], ['Tịch dương chi ca', 'Mai Diễm Phương'], ['Hải khoát thiên không', 'Beyond'], ['Vẫn biệt (Nụ hôn biệt ly)', 'Trương Học Hữu'], ['Vong tình thủy', 'Lưu Đức Hoa']],
    },
    {
      id: 'dai-luc', name: 'Rock và pop đại lục', period: 'từ 1980 đến nay', start: 1980,
      summary: 'Sau cải cách mở cửa, "Hương luyến" (1980) của Lý Cốc Nhất được xem là bài pop đầu tiên của đại lục, và "Nhất vô sở hữu" (1986) của Thôi Kiện khai sinh rock Trung Quốc. Ngày nay nhạc đại lục lan nhanh qua Douyin (TikTok Trung Quốc) và nhạc phim, nhiều bài được remix ở Việt Nam.',
      people: 'Lý Cốc Nhất, Thôi Kiện, Hắc Báo, Na Anh, Châu Thâm, Mao Bất Dịch.',
      songs: [['Hương luyến', 'Lý Cốc Nhất'], ['Nhất vô sở hữu', 'Thôi Kiện'], ["Don't Break My Heart", 'Hắc Báo'], ['Đại ngư', 'Châu Thâm'], ['Tiêu sầu', 'Mao Bất Dịch']],
    },
  ],
};
export default region;
