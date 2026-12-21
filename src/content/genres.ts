// Kiến thức âm nhạc: các dòng nhạc, thể loại của Việt Nam và 5 nền âm nhạc lớn.
// Thêm dòng nhạc: thêm một mục vào mảng `genres` của vùng tương ứng. Thêm vùng: thêm một mục vào REGIONS.

export interface Genre {
  id: string;
  name: string;
  period: string;            // thời kỳ ra đời, ví dụ "1938–1954"
  summary: string;           // một hai câu: dòng nhạc là gì
  sound?: string;            // đặc điểm âm nhạc
  themes?: string;           // chủ đề lời
  people?: string;           // tác giả, nghệ sĩ tiêu biểu
  more?: string;             // ghi chú thêm
  table?: { head: string[]; rows: string[][] }; // bảng phụ (ví dụ di sản UNESCO)
  songs: [string, string][]; // [tên bài, tác giả / nghệ sĩ]
}

export interface Region {
  id: string;
  name: string;
  intro: string;
  sources: { label: string; url: string }[];
  genres: Genre[];
}

const VN: Region = {
  id: 'viet-nam',
  name: 'Việt Nam',
  intro: 'Nhạc Việt thường được chia theo thời kỳ và bối cảnh ra đời. Các tên "nhạc vàng", "nhạc đỏ", "nhạc xanh" là cách gọi theo lịch sử, không phải thể loại theo kỹ thuật âm nhạc, nên một bài có thể thuộc nhiều nhóm, ví dụ vừa là nhạc tiền chiến vừa là nhạc thính phòng.',
  sources: [
    { label: 'Tân nhạc Việt Nam (Wikipedia)', url: 'https://vi.wikipedia.org/wiki/T%C3%A2n_nh%E1%BA%A1c_Vi%E1%BB%87t_Nam' },
    { label: 'Nhạc vàng (Wikipedia)', url: 'https://vi.wikipedia.org/wiki/Nh%E1%BA%A1c_v%C3%A0ng' },
    { label: 'Nhạc đỏ (Wikipedia)', url: 'https://vi.wikipedia.org/wiki/Nh%E1%BA%A1c_%C4%91%E1%BB%8F' },
    { label: 'Di sản phi vật thể của Việt Nam (UNESCO)', url: 'https://ich.unesco.org/en/state/viet-nam-VN' },
  ],
  genres: [
    {
      id: 'tien-chien', name: 'Nhạc tiền chiến', period: 'khoảng 1938–1954',
      summary: 'Những ca khúc tân nhạc đầu tiên của Việt Nam, viết theo ký âm phương Tây thay cho ngũ cung truyền thống. Phong trào bắt đầu cuối thập niên 1930 ở Hà Nội, Huế, Sài Gòn, gắn với phong trào Thơ mới.',
      sound: 'Chịu ảnh hưởng nhạc Pháp (chanson), tango, valse; giai điệu mềm, nhiều quãng rộng, vẫn giữ chút âm hưởng ngũ cung.',
      themes: 'Tình yêu lãng mạn, mùa thu, cảnh đẹp, nỗi buồn mơ hồ; lời giàu chất thơ.',
      people: 'Đặng Thế Phong, Văn Cao, Đoàn Chuẩn – Từ Linh, Dương Thiệu Tước, Lê Thương, Hoàng Quý, Nguyễn Văn Tý, Hoàng Dương, Nguyễn Văn Thương.',
      songs: [['Con thuyền không bến', 'Đặng Thế Phong'], ['Giọt mưa thu', 'Đặng Thế Phong'], ['Thiên Thai', 'Văn Cao'], ['Trương Chi', 'Văn Cao'], ['Buồn tàn thu', 'Văn Cao'], ['Gửi gió cho mây ngàn bay', 'Đoàn Chuẩn – Từ Linh'], ['Đêm tàn Bến Ngự', 'Dương Thiệu Tước'], ['Cô láng giềng', 'Hoàng Quý'], ['Đêm đông', 'Nguyễn Văn Thương'], ['Hướng về Hà Nội', 'Hoàng Dương']],
    },
    {
      id: 'nhac-vang', name: 'Nhạc vàng / bolero', period: '1954–1975 ở miền Nam, tiếp tục đến nay',
      summary: 'Dòng tân nhạc trữ tình phổ biến nhất ở miền Nam giai đoạn 1954–1975, hát mộc mạc, dễ nghe. Ngày nay thường gọi chung là "bolero" hoặc "nhạc trữ tình".',
      sound: 'Tiết tấu chậm, phổ biến nhất là điệu bolero (4/4, nhịp đệm đặc trưng của guitar và trống), ngoài ra có slow, rumba, tango, chachacha. Giai điệu đơn giản, giọng hát nhiều luyến láy.',
      themes: 'Tình yêu dang dở, chia ly, nỗi nhớ quê, cảnh nghèo, đời người lính và hậu phương.',
      people: 'Nhạc sĩ: Trúc Phương, Lam Phương, Trần Thiện Thanh, Nguyễn Văn Đông, Vinh Sử, Giao Tiên, Mạnh Phát, Minh Kỳ, Hoài Linh. Ca sĩ: Thanh Thúy, Chế Linh, Duy Khánh, Hùng Cường, Thanh Tuyền, Giao Linh, Phương Dung; sau này có Như Quỳnh, Quang Lê, Đan Nguyên.',
      more: 'Tên "nhạc vàng" ban đầu được dùng ở miền Bắc để chỉ nhạc tình cảm bị xem là ủy mị. Trong miền Nam, nhánh bình dân còn bị gọi là "nhạc sến", phân biệt với "nhạc sang". Sau 1975 dòng nhạc bị hạn chế trong nước và phát triển ở hải ngoại; từ những năm 2000 nhiều bài được cấp phép trở lại và bùng nổ qua các cuộc thi truyền hình như "Solo cùng Bolero", "Thần tượng Bolero".',
      songs: [['Chiều mưa biên giới', 'Nguyễn Văn Đông'], ['Hai lối mộng', 'Trúc Phương'], ['Nửa đêm ngoài phố', 'Trúc Phương'], ['Thành phố buồn', 'Lam Phương'], ['Duyên kiếp', 'Lam Phương'], ['Rừng lá thấp', 'Trần Thiện Thanh'], ['Hoa trinh nữ', 'Trần Thiện Thanh'], ['Nỗi buồn gác trọ', 'Mạnh Phát – Hoài Linh'], ['Chuyến tàu hoàng hôn', 'Minh Kỳ – Hoài Linh'], ['Lại nhớ người yêu', 'Giao Tiên'], ['Đắp mộ cuộc tình', 'Vinh Sử']],
    },
    {
      id: 'nhac-do', name: 'Nhạc đỏ / ca khúc cách mạng', period: '1945 đến nay',
      summary: '"Nhạc đỏ" là cách gọi dân gian, tên chính thức là ca khúc cách mạng. Dòng nhạc ra đời trong hai cuộc kháng chiến, chủ yếu ở miền Bắc và vùng kháng chiến, và vẫn được sáng tác, biểu diễn trong các dịp lễ lớn.',
      sound: 'Nhiều hành khúc nhịp 2/4 hoặc 4/4, giai điệu khỏe, dễ hát đồng ca; bên cạnh đó có nhiều bài trữ tình đậm chất dân ca các vùng miền.',
      themes: 'Tổ quốc, lãnh tụ, người lính, tinh thần chiến đấu, xây dựng đất nước, tình yêu gắn với nghĩa vụ.',
      people: 'Nhạc sĩ: Văn Cao, Lưu Hữu Phước, Phạm Tuyên, Hoàng Hiệp, Hoàng Việt, Xuân Hồng, Phan Huỳnh Điểu, Phạm Minh Tuấn, Doãn Nho, Hoàng Hà. Ca sĩ: Quý Dương, Trung Kiên, Thu Hiền, Anh Thơ, Trọng Tấn.',
      songs: [['Tiến quân ca', 'Văn Cao'], ['Giải phóng miền Nam', 'Lưu Hữu Phước'], ['Tình ca', 'Hoàng Việt'], ['Câu hò bên bờ Hiền Lương', 'Hoàng Hiệp – Đằng Giao'], ['Hà Nội – Điện Biên Phủ', 'Phạm Tuyên'], ['Như có Bác trong ngày đại thắng', 'Phạm Tuyên'], ['Cô gái mở đường', 'Xuân Giao'], ['Năm anh em trên một chiếc xe tăng', 'Doãn Nho'], ['Mùa xuân trên thành phố Hồ Chí Minh', 'Xuân Hồng'], ['Bài ca không quên', 'Phạm Minh Tuấn'], ['Đất nước trọn niềm vui', 'Hoàng Hà']],
    },
    {
      id: 'nhac-xanh', name: 'Nhạc xanh / nhạc trẻ Sài Gòn', period: 'khoảng 1965–1975',
      summary: 'Phong trào nhạc trẻ Sài Gòn cuối thập niên 1960, đầu 1970, đối lập với nhạc vàng chậm buồn. Gắn với các ban nhạc trẻ chơi pop, rock, soul ở phòng trà, vũ trường, đại nhạc hội.',
      sound: 'Guitar điện, trống, organ; tiết tấu nhanh, chịu ảnh hưởng The Beatles, Elvis Presley và nhạc Pháp yé-yé. Rất nhiều bài là nhạc ngoại đặt lời Việt.',
      themes: 'Tình yêu tuổi trẻ, sự hồn nhiên, khao khát tự do, đôi khi có nỗi bất an thời chiến.',
      people: 'Lê Hựu Hà và Nguyễn Trung Cang (ban Phượng Hoàng), ban CBC, ban Shotguns, ban The Uptight; người đặt lời Việt như Phạm Duy, Nam Lộc. Ca sĩ: Elvis Phương, Thanh Lan, Jo Marcel, Carol Kim.',
      songs: [['Tôi muốn', 'Lê Hựu Hà'], ['Hãy yêu như chưa yêu lần nào', 'Lê Hựu Hà'], ['Ai đưa em về', 'Nguyễn Trung Cang'], ['Một mai em đi', 'Nguyễn Trung Cang'], ['Khi xưa ta bé (từ "Bang Bang")', 'Sonny Bono, lời Việt Phạm Duy']],
    },
    {
      id: 'nhac-trinh', name: 'Nhạc Trịnh', period: 'khoảng 1958–2001',
      summary: 'Toàn bộ ca khúc của Trịnh Công Sơn (1939–2001), được xem là một dòng riêng vì phong cách lời và nhạc không lẫn với ai. Ông để lại khoảng 600 ca khúc.',
      sound: 'Giai điệu đơn giản, nhiều điệu slow, blues, boston; phần lớn hát mộc với guitar. Lời là trọng tâm, giàu hình ảnh siêu thực và lối nói nghịch lý.',
      themes: 'Tình yêu, thân phận con người, sự vô thường (ảnh hưởng tư tưởng Phật giáo). Nhóm "ca khúc da vàng" thập niên 1960 nói về chiến tranh và khát vọng hòa bình.',
      people: 'Ca sĩ gắn bó: Khánh Ly, Hồng Nhung, Trịnh Vĩnh Trinh, Quang Dũng, Cẩm Vân.',
      songs: [['Diễm xưa', 'Trịnh Công Sơn'], ['Hạ trắng', 'Trịnh Công Sơn'], ['Biển nhớ', 'Trịnh Công Sơn'], ['Mưa hồng', 'Trịnh Công Sơn'], ['Ướt mi', 'Trịnh Công Sơn'], ['Cát bụi', 'Trịnh Công Sơn'], ['Một cõi đi về', 'Trịnh Công Sơn'], ['Gia tài của mẹ', 'Trịnh Công Sơn'], ['Nối vòng tay lớn', 'Trịnh Công Sơn'], ['Phôi pha', 'Trịnh Công Sơn']],
    },
    {
      id: 'nhac-sang', name: 'Nhạc thính phòng / nhạc sang', period: 'khoảng 1950–1975, tiếp tục ở hải ngoại',
      summary: 'Tình ca có hòa âm và lời trau chuốt, hát theo lối bán cổ điển, khác lối hát mộc mạc của bolero. Phổ biến trong giới trí thức, sinh viên và phòng trà Sài Gòn trước 1975; gần với "nhạc tình học trò".',
      sound: 'Hòa âm phong phú, nhiều chuyển điệu, quãng giọng rộng; thường có piano hoặc dàn dây đệm; ca sĩ hát kỹ thuật, ít luyến láy.',
      themes: 'Tình yêu học trò, tình yêu tuyệt vọng, mùa thu, nỗi cô đơn; nhiều bài phổ thơ.',
      people: 'Nhạc sĩ: Phạm Duy, Ngô Thụy Miên, Từ Công Phụng, Vũ Thành An, Cung Tiến, Nguyễn Ánh 9. Ca sĩ: Thái Thanh, Lệ Thu, Duy Trác, Sĩ Phú, Ý Lan, Khánh Hà.',
      songs: [['Ngày xưa Hoàng Thị', 'Phạm Duy, thơ Phạm Thiên Thư'], ['Nghìn trùng xa cách', 'Phạm Duy'], ['Riêng một góc trời', 'Ngô Thụy Miên'], ['Niệm khúc cuối', 'Ngô Thụy Miên'], ['Mắt lệ cho người', 'Từ Công Phụng'], ['Bây giờ tháng mấy', 'Từ Công Phụng, thơ Du Tử Lê'], ['Bài không tên cuối cùng', 'Vũ Thành An'], ['Hoài cảm', 'Cung Tiến'], ['Không', 'Nguyễn Ánh 9'], ['Buồn ơi chào mi', 'Nguyễn Ánh 9']],
    },
    {
      id: 'que-huong', name: 'Nhạc trữ tình quê hương', period: 'từ thập niên 1950 đến nay',
      summary: 'Ca khúc tân nhạc viết về làng quê, vùng miền, mang âm hưởng dân ca, có ở cả hai miền trước và sau 1975. Đây là nhóm theo chủ đề, nên nhiều bài cũng thuộc nhạc vàng hoặc ca khúc cách mạng.',
      sound: 'Giai điệu ngũ cung hoặc mượn làn điệu dân ca (lý, hò, quan họ, ví dặm); hay dùng sáo trúc, đàn bầu, đàn tranh.',
      themes: 'Cánh đồng, dòng sông, mẹ, tuổi thơ, nỗi nhớ quê của người xa xứ.',
      people: 'Nhạc sĩ: Hoàng Thi Thơ, Duy Khánh, Nguyễn Văn Tý, Phó Đức Phương, Ngọc Khuê, Hàn Châu, Từ Huy, Giáp Văn Thạch. Ca sĩ: Duy Khánh, Phi Nhung, Thu Hiền, Anh Thơ, Việt Hoàn.',
      songs: [['Đường xưa lối cũ', 'Hoàng Thi Thơ'], ['Thương về miền Trung', 'Duy Khánh'], ['Mẹ yêu con', 'Nguyễn Văn Tý'], ['Về quê', 'Phó Đức Phương'], ['Mùa xuân làng Lúa làng Hoa', 'Ngọc Khuê'], ['Về quê ngoại', 'Hàn Châu'], ['Quê hương tuổi thơ tôi', 'Từ Huy'], ['Quê hương', 'Giáp Văn Thạch, thơ Đỗ Trung Quân']],
    },
    {
      id: 'dan-ca', name: 'Dân ca và nhạc truyền thống', period: 'hàng trăm năm, đến nay',
      summary: 'Phần âm nhạc có trước tân nhạc, truyền miệng qua nhiều thế hệ, chủ yếu dùng thang âm ngũ cung và nhạc cụ dân tộc. UNESCO đã ghi danh nhiều loại hình là di sản văn hóa phi vật thể.',
      table: {
        head: ['Loại hình', 'Vùng', 'Đặc điểm', 'UNESCO'],
        rows: [
          ['Nhã nhạc cung đình Huế', 'Huế', 'Nhạc nghi lễ triều Nguyễn, dàn nhạc lớn', '2003'],
          ['Cồng chiêng Tây Nguyên', 'Tây Nguyên', 'Nhạc nghi lễ của các dân tộc bản địa', '2005'],
          ['Quan họ Bắc Ninh', 'Bắc Ninh, Bắc Giang', 'Hát đối đáp nam nữ, không nhạc đệm', '2009'],
          ['Ca trù', 'Miền Bắc', 'Đào nương hát, gõ phách, đàn đáy đệm', '2009'],
          ['Hát xoan', 'Phú Thọ', 'Hát nghi lễ mùa xuân thờ Hùng Vương', '2011'],
          ['Đờn ca tài tử Nam Bộ', 'Nam Bộ', 'Hòa đàn và hát ngẫu hứng theo bài bản', '2013'],
          ['Ví, giặm Nghệ Tĩnh', 'Nghệ An, Hà Tĩnh', 'Hát mộc, gắn với lao động', '2014'],
          ['Hát văn (tín ngưỡng thờ Mẫu)', 'Miền Bắc', 'Hát nghi lễ khi hầu đồng', '2016'],
          ['Bài chòi', 'Trung Bộ', 'Hát kết hợp trò chơi dân gian', '2017'],
          ['Hát then', 'Tày, Nùng, Thái', 'Hát nghi lễ với đàn tính', '2019'],
        ],
      },
      more: 'Ngoài ra có ba loại sân khấu ca kịch: chèo (đồng bằng Bắc Bộ, vở "Quan Âm Thị Kính"), tuồng hay hát bội (vở "Sơn Hậu"), và cải lương (Nam Bộ, từ khoảng 1918) lấy bản vọng cổ làm trung tâm; vọng cổ phát triển từ bài "Dạ cổ hoài lang" của Cao Văn Lầu.',
      songs: [['Người ơi người ở đừng về', 'Quan họ Bắc Ninh'], ['Bèo dạt mây trôi', 'Dân ca Bắc Bộ'], ['Trống cơm', 'Dân ca Bắc Bộ'], ['Lý ngựa ô', 'Dân ca Nam Bộ'], ['Lý cây bông', 'Dân ca Nam Bộ'], ['Inh lả ơi', 'Dân ca Thái, Tây Bắc'], ['Dạ cổ hoài lang', 'Cao Văn Lầu']],
    },
    {
      id: 'hai-ngoai', name: 'Nhạc hải ngoại', period: '1975 đến nay',
      summary: 'Âm nhạc của cộng đồng người Việt ở nước ngoài sau 1975, chủ yếu ở Mỹ, Pháp, Úc, Canada. Nối tiếp nhạc vàng, nhạc sang, nhạc trẻ Sài Gòn và sinh ra nhiều ca khúc mới.',
      sound: 'Đa dạng, từ bolero, tình ca thính phòng đến pop, disco, nhạc ngoại lời Việt; sản xuất chuyên nghiệp qua các trung tâm băng nhạc.',
      themes: 'Nỗi nhớ quê hương, cuộc sống ly hương, tình yêu, lưu giữ ca khúc cũ.',
      people: 'Trung tâm Thúy Nga (Paris By Night, từ 1983), Asia, Vân Sơn. Nghệ sĩ: Khánh Ly, Elvis Phương, Tuấn Ngọc, Ý Lan, Như Quỳnh, Nguyễn Hưng. Nhạc sĩ: Nam Lộc, Việt Dzũng, Đức Huy, Anh Bằng, Trúc Hồ.',
      songs: [['Sài Gòn ơi! Vĩnh biệt', 'Nam Lộc'], ['Người di tản buồn', 'Nam Lộc'], ['Một chút quà cho quê hương', 'Việt Dzũng'], ['Bởi vì anh yêu em', 'Đức Huy'], ['Anh còn nợ em', 'Anh Bằng, thơ Phạm Thành Tài']],
    },
    {
      id: 'v-pop', name: 'V-Pop', period: 'cuối thập niên 1980 đến nay',
      summary: 'Nhạc pop đại chúng trong nước sau Đổi Mới, lúc đầu gọi là "nhạc nhẹ" rồi "nhạc trẻ". Đây là dòng có lượng nghe lớn nhất hiện nay.',
      sound: 'Ballad, dance-pop, R&B, ngày càng trộn rap, EDM và chất liệu dân gian; cấu trúc verse – pre-chorus – chorus, chú trọng hook và MV.',
      themes: 'Tình yêu, tuổi trẻ, chữa lành, bản sắc cá nhân.',
      people: 'Cuối 1980–1990: Thanh Tùng, Bảo Chấn, Trần Tiến, Trương Quý Hải. Thập niên 2000: Mỹ Tâm, Đàm Vĩnh Hưng, Lam Trường, Hồ Ngọc Hà. Từ 2015: Sơn Tùng M-TP, Hoàng Thùy Linh, Phương Ly, Đức Phúc.',
      songs: [['Giọt nắng bên thềm', 'Thanh Tùng'], ['Tình thôi xót xa', 'Bảo Chấn'], ['Hà Nội mùa vắng những cơn mưa', 'Trương Quý Hải, thơ Bùi Thanh Tuấn'], ['Như những phút ban đầu', 'Hoài An'], ['Ước gì', 'Võ Thiện Thanh, ca sĩ Mỹ Tâm'], ['Nơi tình yêu bắt đầu', 'Tiến Minh'], ['Có chàng trai viết lên cây', 'Phan Mạnh Quỳnh'], ['Lạc trôi', 'Sơn Tùng M-TP'], ['Thằng điên', 'JustaTee, Phương Ly'], ['Để Mị nói cho mà nghe', 'Hoàng Thùy Linh']],
    },
    {
      id: 'indie', name: 'Indie Việt', period: 'khoảng 2010 đến nay',
      summary: 'Nhạc của nghệ sĩ độc lập, tự sáng tác và tự sản xuất ngoài các công ty giải trí lớn. Lớn mạnh nhờ YouTube, Spotify và các sân khấu nhỏ ở Hà Nội, Sài Gòn, Đà Lạt.',
      sound: 'Indie pop, indie rock, folk, dream pop; phối khí tối giản, giọng hát tự nhiên, không khí "chill".',
      themes: 'Cảm xúc cá nhân, cô đơn đô thị, tình yêu đã qua; lời đời thường, đôi khi hài hước.',
      people: 'Ngọt, Vũ., Chillies, Cá Hồi Hoang, Da LAB, Thịnh Suy, Hoàng Dũng.',
      songs: [['Em dạo này', 'Ngọt'], ['Lần cuối (đi bên em xót xa người ơi)', 'Ngọt'], ['Lạ lùng', 'Vũ.'], ['Đông kiếm em', 'Vũ.'], ['Bước qua nhau', 'Vũ.'], ['Mascara', 'Chillies'], ['Thanh xuân', 'Da LAB'], ['Một đêm say', 'Thịnh Suy'], ['Nàng thơ', 'Hoàng Dũng']],
    },
    {
      id: 'rap-viet', name: 'Rap / Hip-hop Việt', period: 'đầu thập niên 2000 đến nay',
      summary: 'Bắt đầu từ giới underground trên các diễn đàn mạng, rồi bước ra dòng chính. Năm 2020, hai chương trình "Rap Việt" và "King of Rap" đưa rap thành dòng nhạc được giới trẻ nghe nhiều nhất.',
      sound: 'Đọc lời có vần theo beat; các nhánh boom bap, trap, melodic rap, drill. Tiếng Việt có 6 thanh nên rapper phải xử lý thanh điệu khéo để lời không bị lệch nghĩa.',
      themes: 'Đời sống đô thị, gia đình, khát vọng thành công, tình yêu, phản biện xã hội.',
      people: 'Đen (Đen Vâu), Suboi, Karik, Binz, Rhymastic, Wowy, HIEUTHUHAI, RPT MCK, Low G.',
      songs: [['Đi về nhà', 'Đen, JustaTee'], ['Mang tiền về cho mẹ', 'Đen, Nguyên Thảo'], ['N-Sao?', 'Suboi'], ['Người lạ ơi', 'Karik, Orange'], ['Yêu 5', 'Rhymastic'], ['Bigcityboi', 'Binz, Touliver'], ['Chìm sâu', 'RPT MCK, Trung Trần'], ['Không thể say', 'HIEUTHUHAI']],
    },
    {
      id: 'vinahouse', name: 'Remix / nhạc sàn / vinahouse', period: 'khoảng 2010 đến nay',
      summary: 'Phong cách remix điện tử riêng của Việt Nam, phát triển trong quán bar, vũ trường rồi lan rộng trên TikTok. Hiếm khi là bài gốc: DJ lấy ca khúc V-Pop, bolero hoặc nhạc Trung Quốc rồi phối lại.',
      sound: 'Gốc từ house và progressive house, khoảng 130–140 BPM; bass dày, giật liên tục ("bass đập"); giọng ca sĩ thường được nâng tone và tăng tốc; hay phát dạng nonstop dài hàng giờ. Nhánh gần: "chill/lofi remix" (chậm lại, thêm tiếng mưa, tiếng vọng).',
      people: 'K-ICM, Masew, Jack (J97), Đình Dũng, Hòa Minzy, cùng rất nhiều DJ remix.',
      songs: [['Sóng gió', 'Jack, K-ICM'], ['Bạc phận', 'Jack, K-ICM'], ['Hoa nở không màu', 'Hoài Lâm'], ['Đế vương', 'Đình Dũng'], ['Túy âm', 'Xesi, Masew, Nhatnguyen'], ['Bắc Bling (Bắc Ninh)', 'Hòa Minzy, sáng tác Tuấn Cry']],
    },
  ],
};

const US: Region = {
  id: 'my',
  name: 'Mỹ (US)',
  intro: 'Mỹ là nơi sinh ra phần lớn các thể loại nhạc đại chúng hiện đại. Gốc chung là blues của cộng đồng người Mỹ gốc Phi: từ đó có jazz, rock and roll, R&B, soul, rồi hip-hop.',
  sources: [
    { label: 'Music of the United States (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Music_of_the_United_States' },
    { label: 'Blues (Britannica)', url: 'https://www.britannica.com/art/blues-music' },
    { label: 'Jazz (Britannica)', url: 'https://www.britannica.com/art/jazz' },
    { label: 'Hip-hop (Britannica)', url: 'https://www.britannica.com/art/hip-hop' },
  ],
  genres: [
    {
      id: 'blues', name: 'Blues', period: 'cuối thế kỷ 19, miền Nam nước Mỹ',
      summary: 'Ra đời trong cộng đồng người Mỹ gốc Phi ở vùng châu thổ Mississippi, từ các bài hát lao động và nhạc tâm linh (spiritual).',
      sound: 'Cấu trúc 12 ô nhịp, hợp âm I – IV – V; "blue notes" (nốt hạ nửa cung ở bậc 3, 5, 7) tạo cảm giác buồn; lối hát hỏi – đáp với guitar.',
      themes: 'Khổ đau, tình yêu, cuộc sống nghèo, sự cô đơn.',
      people: 'Robert Johnson, Muddy Waters, B.B. King, John Lee Hooker, Etta James.',
      songs: [['Cross Road Blues', 'Robert Johnson'], ['Hoochie Coochie Man', 'Muddy Waters'], ['The Thrill Is Gone', 'B.B. King'], ['Boom Boom', 'John Lee Hooker'], ["I'd Rather Go Blind", 'Etta James']],
    },
    {
      id: 'jazz', name: 'Jazz', period: 'đầu thế kỷ 20, New Orleans',
      summary: 'Kết hợp blues, ragtime và nhạc kèn đồng ở New Orleans, rồi lan lên Chicago, New York. Là thể loại đầu tiên của Mỹ có ảnh hưởng toàn thế giới.',
      sound: 'Ứng tác (improvisation), nhịp swing, hòa âm phức tạp. Các nhánh: swing, bebop, cool jazz, fusion.',
      people: 'Louis Armstrong, Duke Ellington, Ella Fitzgerald, Miles Davis, John Coltrane.',
      songs: [['What a Wonderful World', 'Louis Armstrong'], ['Take the "A" Train', 'Duke Ellington (sáng tác Billy Strayhorn)'], ['So What', 'Miles Davis'], ['Take Five', 'Dave Brubeck Quartet (sáng tác Paul Desmond)'], ['Giant Steps', 'John Coltrane']],
    },
    {
      id: 'country', name: 'Country', period: 'thập niên 1920, nông thôn miền Nam',
      summary: 'Nhạc của người da trắng vùng Appalachia và miền Nam, lấy Nashville làm trung tâm (chương trình radio Grand Ole Opry từ 1925).',
      sound: 'Guitar acoustic, banjo, fiddle, steel guitar; giọng hát mộc, lời kể chuyện.',
      themes: 'Đời thường, quê hương, tình yêu, gia đình.',
      people: 'Johnny Cash, Dolly Parton, John Denver, Kenny Rogers, Shania Twain, Taylor Swift (giai đoạn đầu).',
      songs: [['I Walk the Line', 'Johnny Cash'], ['Jolene', 'Dolly Parton'], ['Take Me Home, Country Roads', 'John Denver'], ['The Gambler', 'Kenny Rogers'], ["You're Still the One", 'Shania Twain']],
    },
    {
      id: 'rock', name: 'Rock and roll và rock', period: 'thập niên 1950 đến nay',
      summary: 'Rock and roll trộn R&B với country giữa thập niên 1950, bùng nổ với Elvis Presley và Chuck Berry. Sau đó rock tách thành nhiều nhánh: hard rock, punk, metal, grunge (Seattle cuối 1980s), alternative.',
      sound: 'Guitar điện, bass, trống mạnh; nhịp 4/4 nhấn phách 2 và 4.',
      people: 'Elvis Presley, Chuck Berry, Little Richard, Eagles, Nirvana, Metallica.',
      songs: [['Johnny B. Goode', 'Chuck Berry'], ['Heartbreak Hotel', 'Elvis Presley'], ['Tutti Frutti', 'Little Richard'], ['Hotel California', 'Eagles'], ['Smells Like Teen Spirit', 'Nirvana'], ['Enter Sandman', 'Metallica']],
    },
    {
      id: 'soul', name: 'R&B, soul và Motown', period: 'thập niên 1940–1960',
      summary: 'Nhạc đại chúng của người Mỹ gốc Phi, kết hợp blues, gospel và jazz. Hãng Motown (Detroit, 1959) đưa soul thành nhạc pop đại chúng; R&B hiện đại pha thêm hip-hop và điện tử.',
      sound: 'Giọng hát giàu cảm xúc, nhiều luyến láy (melisma); bè bè (backing vocal) và kèn đồng.',
      people: 'Ray Charles, Aretha Franklin, Marvin Gaye, Stevie Wonder, The Supremes, Whitney Houston, Beyoncé.',
      songs: [["What'd I Say", 'Ray Charles'], ['Respect', 'Aretha Franklin'], ["What's Going On", 'Marvin Gaye'], ['Superstition', 'Stevie Wonder'], ['I Will Always Love You', 'Whitney Houston'], ['Crazy in Love', 'Beyoncé']],
    },
    {
      id: 'hiphop-us', name: 'Hip-hop / Rap', period: 'từ 1973, Bronx (New York)',
      summary: 'Ra đời từ các bữa tiệc khu phố của DJ Kool Herc ở Bronx, gắn với văn hóa DJ, breakdance, graffiti. Từ cuối thập niên 2010 là thể loại được nghe nhiều nhất ở Mỹ.',
      sound: 'Đọc lời có vần theo beat; dùng sample từ bản thu cũ, trống máy; nhánh trap (Atlanta, 2000s) có hi-hat dồn và bass 808.',
      people: 'Grandmaster Flash, Run-DMC, The Notorious B.I.G., 2Pac, Eminem, Jay-Z, Kendrick Lamar, Drake.',
      songs: [["Rapper's Delight", 'The Sugarhill Gang'], ['The Message', 'Grandmaster Flash and the Furious Five'], ['Juicy', 'The Notorious B.I.G.'], ['California Love', '2Pac'], ['Lose Yourself', 'Eminem'], ['HUMBLE.', 'Kendrick Lamar']],
    },
    {
      id: 'edm-us', name: 'House, techno và EDM', period: 'đầu thập niên 1980',
      summary: 'House ra đời ở Chicago, techno ở Detroit, từ nhạc disco và máy trống. Sang Anh và châu Âu thành văn hóa rave; tên "EDM" phổ biến ở Mỹ thập niên 2010.',
      sound: 'Nhịp đều 4/4 (kick mỗi phách), synthesizer, cấu trúc build-up và drop; 120–130 BPM với house.',
      people: 'Frankie Knuckles, Juan Atkins, Daft Punk (Pháp), Avicii (Thụy Điển), Skrillex, Calvin Harris (Anh).',
      songs: [['Your Love', 'Frankie Knuckles'], ['One More Time', 'Daft Punk'], ['Levels', 'Avicii'], ['Scary Monsters and Nice Sprites', 'Skrillex']],
    },
    {
      id: 'pop-us', name: 'Pop', period: 'thập niên 1950–1960 đến nay',
      summary: 'Nhạc đại chúng dễ nghe, vay mượn từ mọi thể loại khác. Mỹ là trung tâm pop thế giới với các "ông hoàng, bà hoàng" từng thời kỳ.',
      sound: 'Giai điệu dễ nhớ, điệp khúc lặp lại, bài dài 3–4 phút.',
      people: 'Michael Jackson, Madonna, Whitney Houston, Britney Spears, Taylor Swift, The Weeknd, Billie Eilish.',
      songs: [['Billie Jean', 'Michael Jackson'], ['Like a Prayer', 'Madonna'], ['...Baby One More Time', 'Britney Spears'], ['Shake It Off', 'Taylor Swift'], ['Blinding Lights', 'The Weeknd'], ['bad guy', 'Billie Eilish']],
    },
  ],
};

const UK: Region = {
  id: 'anh',
  name: 'Anh (UK)',
  intro: 'Anh nhận rock and roll và blues từ Mỹ rồi "xuất khẩu" ngược lại từ năm 1964 với British Invasion. Sau đó nước Anh liên tục sinh ra các trào lưu riêng: punk, new wave, Britpop, nhạc rave, grime.',
  sources: [
    { label: 'British Invasion (Wikipedia)', url: 'https://en.wikipedia.org/wiki/British_Invasion' },
    { label: 'Britpop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Britpop' },
    { label: 'London’s grime stars (London Museum)', url: 'https://www.londonmuseum.org.uk/collections/london-stories/londons-grime-stars/' },
    { label: 'Punk (Britannica)', url: 'https://www.britannica.com/art/punk' },
  ],
  genres: [
    {
      id: 'british-invasion', name: 'Merseybeat và British Invasion', period: '1962–1966',
      summary: 'Các ban nhạc trẻ Anh chơi rock and roll và R&B, mở đầu bằng The Beatles ở Liverpool. Năm 1964 The Beatles sang Mỹ, mở ra làn sóng ban nhạc Anh chiếm lĩnh thị trường Mỹ.',
      sound: 'Ban nhạc 4–5 người (guitar, bass, trống), hòa giọng nhiều bè, bài ngắn và sôi động.',
      people: 'The Beatles, The Rolling Stones, The Who, The Kinks, The Animals.',
      songs: [['I Want to Hold Your Hand', 'The Beatles'], ['Hey Jude', 'The Beatles'], ["(I Can't Get No) Satisfaction", 'The Rolling Stones'], ['My Generation', 'The Who'], ['You Really Got Me', 'The Kinks'], ['The House of the Rising Sun', 'The Animals']],
    },
    {
      id: 'rock-uk', name: 'Hard rock, progressive rock và heavy metal', period: 'cuối thập niên 1960–1970',
      summary: 'Rock Anh trở nên nặng hơn, dài hơn và tham vọng hơn. Heavy metal ra đời ở Birmingham với Black Sabbath; progressive rock mang cấu trúc dài kiểu nhạc cổ điển.',
      sound: 'Guitar riff méo tiếng, trống dày; prog rock dùng nhịp lạ, bài 7–20 phút, synthesizer.',
      people: 'Led Zeppelin, Black Sabbath, Deep Purple, Pink Floyd, Queen.',
      songs: [['Stairway to Heaven', 'Led Zeppelin'], ['Paranoid', 'Black Sabbath'], ['Smoke on the Water', 'Deep Purple'], ['Wish You Were Here', 'Pink Floyd'], ['Bohemian Rhapsody', 'Queen']],
    },
    {
      id: 'punk', name: 'Punk', period: '1976–1979',
      summary: 'Phản ứng lại rock cầu kỳ thời đó: bài ngắn, nhanh, thô, tự làm (DIY). Ở London, Sex Pistols và The Clash biến punk thành phong trào văn hóa của giới trẻ.',
      sound: 'Ba hợp âm, nhịp nhanh, giọng hét; bài thường dưới 3 phút.',
      themes: 'Chống đối, thất nghiệp, bất mãn xã hội.',
      people: 'Sex Pistols, The Clash, The Damned, Buzzcocks.',
      songs: [['Anarchy in the U.K.', 'Sex Pistols'], ['God Save the Queen', 'Sex Pistols'], ['London Calling', 'The Clash'], ['New Rose', 'The Damned']],
    },
    {
      id: 'new-wave', name: 'New wave và synth-pop', period: 'cuối thập niên 1970–1980',
      summary: 'Sau punk, nhạc Anh chuyển sang pop dùng synthesizer và trống máy, gắn với kênh MTV và thời trang.',
      sound: 'Synthesizer, trống điện tử, giọng hát lạnh hoặc lãng mạn; nhịp dance.',
      people: 'Depeche Mode, Duran Duran, Eurythmics, Tears for Fears, The Police, The Smiths, Wham!.',
      songs: [['Sweet Dreams (Are Made of This)', 'Eurythmics'], ['Every Breath You Take', 'The Police'], ['Everybody Wants to Rule the World', 'Tears for Fears'], ['Just Can\'t Get Enough', 'Depeche Mode'], ['Last Christmas', 'Wham!']],
    },
    {
      id: 'britpop', name: 'Britpop', period: 'khoảng 1993–1997',
      summary: 'Rock Anh tự hào "chất Anh", đối lập với grunge Mỹ. Cuộc đua Blur và Oasis năm 1995 là đỉnh điểm của trào lưu.',
      sound: 'Guitar rock giai điệu sáng, ảnh hưởng The Beatles, The Kinks; lời về đời sống Anh.',
      people: 'Oasis, Blur, Pulp, Suede; sau đó là Radiohead, Coldplay (post-Britpop).',
      songs: [['Wonderwall', 'Oasis'], ["Don't Look Back in Anger", 'Oasis'], ['Song 2', 'Blur'], ['Common People', 'Pulp'], ['Yellow', 'Coldplay']],
    },
    {
      id: 'electronic-uk', name: 'Rave, drum and bass, trip hop', period: 'cuối thập niên 1980–1990',
      summary: 'House từ Chicago sang Anh thành các bữa tiệc rave khổng lồ. Từ đó Anh sinh ra jungle/drum and bass (London) và trip hop (Bristol).',
      sound: 'Drum and bass: 160–180 BPM, trống breakbeat cắt nhỏ, bass trầm. Trip hop: chậm, u tối, sample jazz và hip-hop.',
      people: 'Goldie, The Prodigy, Massive Attack, Portishead, Fatboy Slim.',
      songs: [['Inner City Life', 'Goldie'], ['Firestarter', 'The Prodigy'], ['Teardrop', 'Massive Attack'], ['Glory Box', 'Portishead'], ['Praise You', 'Fatboy Slim']],
    },
    {
      id: 'grime', name: 'Grime và UK rap', period: 'đầu thập niên 2000, Đông London',
      summary: 'Thể loại rap điện tử riêng của Anh, ra đời từ UK garage và các đài radio "lậu" ở Đông London. Album "Boy in da Corner" (2003) của Dizzee Rascal là cột mốc.',
      sound: 'Khoảng 140 BPM, bass điện tử gắt, rap nhanh giọng Anh.',
      people: 'Dizzee Rascal, Wiley, Skepta, Stormzy, Dave, Little Simz.',
      songs: [['I Luv U', 'Dizzee Rascal'], ['Wot Do U Call It?', 'Wiley'], ['Shutdown', 'Skepta'], ['Shut Up', 'Stormzy']],
    },
    {
      id: 'pop-uk', name: 'Pop và soul Anh hiện đại', period: 'thập niên 1990 đến nay',
      summary: 'Anh có nhiều ngôi sao pop toàn cầu, nổi bật là dòng ca sĩ – nhạc sĩ hát giọng soul.',
      people: 'Spice Girls, Amy Winehouse, Adele, Ed Sheeran, Sam Smith, Dua Lipa, Harry Styles.',
      songs: [['Wannabe', 'Spice Girls'], ['Rehab', 'Amy Winehouse'], ['Someone Like You', 'Adele'], ['Shape of You', 'Ed Sheeran'], ['Levitating', 'Dua Lipa'], ['As It Was', 'Harry Styles']],
    },
  ],
};

const KR: Region = {
  id: 'han-quoc',
  name: 'Hàn Quốc',
  intro: 'Nhạc đại chúng Hàn bắt đầu với trot thời Nhật chiếm đóng, qua folk và rock thập niên 1970, ballad thập niên 1980, rồi K-pop thần tượng từ 1992. Bên cạnh đó là nhạc truyền thống gugak với pansori và Arirang.',
  sources: [
    { label: 'Trot (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Trot_music' },
    { label: 'Tears of Mokpo (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Tears_of_Mokpo' },
    { label: 'K-pop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/K-pop' },
    { label: 'Pansori (UNESCO)', url: 'https://ich.unesco.org/en/RL/pansori-epic-chant-00070' },
  ],
  genres: [
    {
      id: 'gugak', name: 'Nhạc truyền thống (gugak)', period: 'hàng trăm năm, đến nay',
      summary: 'Gồm nhạc cung đình, nhạc nghi lễ và nhạc dân gian. Pansori (một người hát kể chuyện cùng một người đánh trống) được UNESCO ghi danh năm 2003; dân ca Arirang năm 2012.',
      sound: 'Nhạc cụ: gayageum (đàn tranh 12 dây), haegeum (nhị), daegeum (sáo lớn), janggu (trống đồng hồ cát); nhịp chậm 3 phách là phổ biến.',
      songs: [['Arirang', 'Dân ca'], ['Jindo Arirang', 'Dân ca vùng Jindo'], ['Chunhyangga', 'Pansori'], ['Sujecheon', 'Nhạc cung đình']],
    },
    {
      id: 'trot', name: 'Trot (teuroteu)', period: 'thập niên 1920–1930 đến nay',
      summary: 'Dòng pop lâu đời nhất của Hàn, hình thành thời Nhật chiếm đóng, chịu ảnh hưởng enka Nhật. "Nước mắt Mokpo" (1935) của Lee Nan-young là bài tiêu biểu đầu tiên. Gần giống bolero ở Việt Nam: từng bị xem là "nhạc của người lớn tuổi", rồi bùng nổ lại nhờ show "Mr. Trot" (2020).',
      sound: 'Nhịp hai phách "ppong-jjak"; giọng hát nhiều luyến láy (kkeokk-ki); ban đầu dùng thang âm ngũ cung, giọng thứ.',
      themes: 'Tình yêu, chia ly, nỗi nhớ quê.',
      people: 'Lee Nan-young, Lee Mi-ja, Nam Jin, Na Hun-a, Joo Hyun-mi, Jang Yoon-jeong, Lim Young-woong.',
      songs: [['Mokpo-ui nunmul (Nước mắt Mokpo)', 'Lee Nan-young'], ['Dongbaek agassi (Cô gái hoa trà)', 'Lee Mi-ja'], ['Doraowara Busanhang-e (Trở về cảng Busan)', 'Cho Yong-pil'], ['Bi naerineun Yeongdonggyo (Cầu Yeongdong mưa rơi)', 'Joo Hyun-mi'], ['Eomeona', 'Jang Yoon-jeong'], ['Sarang-eun neul domangga (Tình yêu luôn chạy trốn)', 'Lim Young-woong']],
    },
    {
      id: 'folk-kr', name: 'Folk và rock Hàn', period: 'thập niên 1960–1970',
      summary: 'Giới sinh viên hát folk với guitar mộc trong quán cà phê nhạc; cùng lúc Shin Jung-hyeon đặt nền cho rock Hàn. Nhiều bài bị cấm dưới chính quyền quân sự thập niên 1970.',
      sound: 'Guitar acoustic, giọng hát mộc; rock thì có guitar điện psychedelic.',
      people: 'Kim Min-ki, Yang Hee-eun, Song Chang-sik, Shin Jung-hyeon, Cho Yong-pil, Kim Kwang-seok (thập niên 1990).',
      songs: [['Achim iseul (Sương sớm)', 'Yang Hee-eun, sáng tác Kim Min-ki'], ['Mi-in (Người đẹp)', 'Shin Jung-hyeon & Yup Juns'], ['Goraesanyang (Săn cá voi)', 'Song Chang-sik'], ['Seoreun jeumeumeseo (Tuổi ba mươi)', 'Kim Kwang-seok']],
    },
    {
      id: 'ballad-kr', name: 'Ballad Hàn', period: 'thập niên 1980 đến nay',
      summary: 'Bản tình ca chậm, cao trào mạnh ở điệp khúc, là "xương sống" của nhạc Hàn và nhạc phim (OST).',
      sound: 'Piano và dàn dây, giọng hát kỹ thuật, thường lên cao và đổi tông (key change) ở cuối bài.',
      people: 'Lee Moon-sae, Yoo Jae-ha, Shin Seung-hun, Baek Ji-young, Sung Si-kyung, IU, Paul Kim.',
      songs: [['Gwanghwamun yeonga', 'Lee Moon-sae'], ['Saranghagi ttaemune (Vì yêu)', 'Yoo Jae-ha'], ['I Believe', 'Shin Seung-hun'], ['Like Being Hit by a Bullet', 'Baek Ji-young'], ['Through the Night (Bam pyeonji)', 'IU'], ['Every Day, Every Moment', 'Paul Kim']],
    },
    {
      id: 'k-pop', name: 'K-pop thần tượng', period: 'từ 1992 đến nay',
      summary: 'K-pop hiện đại bắt đầu với Seo Taiji and Boys ("Nan Arayo", 1992), rồi các công ty SM, YG, JYP đào tạo thực tập sinh nhiều năm. Thường chia theo "thế hệ": 1 (H.O.T., S.E.S.), 2 (TVXQ, BIGBANG, Wonder Girls, Girls\' Generation), 3 (BTS, BLACKPINK, TWICE), 4 (Stray Kids, aespa, NewJeans).',
      sound: 'Trộn pop, hip-hop, EDM, R&B; một bài có nhiều đoạn đổi nhạc, có phần rap; chú trọng vũ đạo đồng đều, MV và cộng đồng fan.',
      songs: [['Nan Arayo (Tôi biết)', 'Seo Taiji and Boys'], ['Candy', 'H.O.T.'], ['Gee', "Girls' Generation"], ['Fantastic Baby', 'BIGBANG'], ['Gangnam Style', 'PSY'], ['Dynamite', 'BTS'], ['DDU-DU DDU-DU', 'BLACKPINK'], ['Hype Boy', 'NewJeans'], ['APT.', 'ROSÉ, Bruno Mars']],
    },
    {
      id: 'hiphop-kr', name: 'Hip-hop và R&B Hàn', period: 'cuối thập niên 1990 đến nay',
      summary: 'Từ underground cuối thập niên 1990, hip-hop Hàn bước ra dòng chính nhờ show "Show Me the Money" (từ 2012). Nhiều idol cũng xuất thân từ rapper underground.',
      people: 'Drunken Tiger, Epik High, Dynamic Duo, Jay Park, Zico, Crush, DEAN.',
      songs: [['Fly', 'Epik High'], ['Mommae', 'Jay Park'], ['Any Song', 'Zico'], ['Beautiful', 'Crush']],
    },
  ],
};

const CN: Region = {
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
      id: 'truyen-thong-cn', name: 'Nhạc truyền thống và hí khúc', period: 'hàng nghìn năm, đến nay',
      summary: 'Nhạc cổ dùng thang ngũ cung với các nhạc cụ như cổ cầm (guqin), tì bà, nhị hồ, sáo trúc, cổ tranh. Hí khúc (kịch hát) có Côn khúc (UNESCO 2001) và Kinh kịch (UNESCO 2010).',
      sound: 'Giai điệu ngũ cung, nhiều nốt trang trí; độc tấu nhạc cụ là phổ biến.',
      songs: [['Cao sơn lưu thủy', 'Cổ cầm, cổ tranh'], ['Thập diện mai phục', 'Tì bà'], ['Nhị tuyền ánh nguyệt', 'Hoa Ngạn Quân (A Bính), nhị hồ'], ['Lương Chúc (Hồ điệp)', 'Hà Chiếm Hào, Trần Cương, concerto violin 1959'], ['Hoa nhài (Mạt lỵ hoa)', 'Dân ca Giang Tô']],
    },
    {
      id: 'thoi-dai-khuc', name: 'Thời đại khúc Thượng Hải', period: '1920s–1940s, sang Hồng Kông 1950s–1960s',
      summary: 'Nhạc pop đầu tiên của Trung Quốc, ra đời ở Thượng Hải, trộn dân ca Trung Hoa với jazz Mỹ và nhạc phim Hollywood. Lê Cẩm Huy được gọi là "cha đẻ nhạc pop Trung Quốc" với bài "Mao mao vũ" (khoảng 1927). Sau 1952 hãng đĩa chuyển sang Hồng Kông.',
      sound: 'Dàn nhạc jazz, giọng nữ cao trong, giai điệu ngũ cung pha hòa âm phương Tây.',
      people: 'Lê Cẩm Huy, Châu Tuyền, Bạch Quang, Lý Hương Lan, Diêu Lỵ.',
      songs: [['Mao mao vũ (Mưa phùn)', 'Lê Cẩm Huy, ca sĩ Lê Minh Huy'], ['Thiên nhai ca nữ', 'Châu Tuyền'], ['Dạ Thượng Hải', 'Châu Tuyền'], ['Dạ lai hương', 'Lý Hương Lan'], ['Rose, Rose, I Love You (Mai khôi mai khôi ngã ái nhĩ)', 'Diêu Lỵ']],
    },
    {
      id: 'mandopop', name: 'Mandopop Đài Loan', period: 'thập niên 1970 đến nay',
      summary: 'Từ thập niên 1970 Đài Bắc thành trung tâm nhạc tiếng Hoa, với phong trào "dân ca vườn trường" (campus folk) của sinh viên và Đặng Lệ Quân. Từ năm 2000, Châu Kiệt Luân phổ biến "Trung Quốc phong": R&B và rap trộn chất liệu cổ.',
      sound: 'Ballad piano, folk guitar; về sau có R&B, rock band, nhạc cụ dân tộc trong phối khí.',
      people: 'Đặng Lệ Quân, La Đại Hựu, Tề Dự, Trương Huệ Muội, Châu Kiệt Luân, Thái Y Lâm, Mayday (Ngũ Nguyệt Thiên).',
      songs: [['Ánh trăng nói hộ lòng tôi (Nguyệt lượng đại biểu ngã đích tâm)', 'Đặng Lệ Quân'], ['Điềm mật mật', 'Đặng Lệ Quân'], ['Đồng niên (Tuổi thơ)', 'La Đại Hựu'], ['Ngày mai sẽ tốt hơn', 'La Đại Hựu và 60 ca sĩ'], ['Đông phong phá', 'Châu Kiệt Luân'], ['Thanh hoa từ', 'Châu Kiệt Luân'], ['Đột nhiên rất nhớ em', 'Mayday']],
    },
    {
      id: 'cantopop', name: 'Cantopop Hồng Kông', period: 'thập niên 1970 đến nay',
      summary: 'Nhạc pop tiếng Quảng Đông, bùng nổ giữa thập niên 1970 với Hứa Quán Kiệt và nhạc phim, nhạc phim truyền hình TVB. Đỉnh cao là thập niên 1980–1990 với Trương Quốc Vinh, Mai Diễm Phương và "Tứ đại thiên vương". Nhiều bài là bản cover nhạc Nhật.',
      sound: 'Pop ballad và dance; lời tiếng Quảng Đông phải khớp 6–9 thanh với giai điệu.',
      people: 'Hứa Quán Kiệt, Đàm Vịnh Lân, Trương Quốc Vinh, Mai Diễm Phương, Beyond, Tứ đại thiên vương (Trương Học Hữu, Lưu Đức Hoa, Lê Minh, Quách Phú Thành), Vương Phi.',
      songs: [['Quỷ mã song tinh', 'Hứa Quán Kiệt'], ['Monica', 'Trương Quốc Vinh'], ['Tịch dương chi ca', 'Mai Diễm Phương'], ['Hải khoát thiên không', 'Beyond'], ['Vẫn biệt (Nụ hôn biệt ly)', 'Trương Học Hữu'], ['Vong tình thủy', 'Lưu Đức Hoa']],
    },
    {
      id: 'dai-luc', name: 'Rock và pop đại lục', period: 'từ 1980 đến nay',
      summary: 'Sau cải cách mở cửa, "Hương luyến" (1980) của Lý Cốc Nhất được xem là bài pop đầu tiên của đại lục, và "Nhất vô sở hữu" (1986) của Thôi Kiện khai sinh rock Trung Quốc. Ngày nay nhạc đại lục lan nhanh qua Douyin (TikTok Trung Quốc) và nhạc phim, nhiều bài được remix ở Việt Nam.',
      people: 'Lý Cốc Nhất, Thôi Kiện, Hắc Báo, Na Anh, Châu Thâm, Mao Bất Dịch.',
      songs: [['Hương luyến', 'Lý Cốc Nhất'], ['Nhất vô sở hữu', 'Thôi Kiện'], ["Don't Break My Heart", 'Hắc Báo'], ['Đại ngư', 'Châu Thâm'], ['Tiêu sầu', 'Mao Bất Dịch']],
    },
  ],
};

const JP: Region = {
  id: 'nhat-ban',
  name: 'Nhật Bản',
  intro: 'Nhật là thị trường nhạc lớn thứ hai thế giới. Dòng chảy chính: ryūkōka đầu thế kỷ 20, enka và kayōkyoku sau chiến tranh, folk và city pop thập niên 1970–1980, rồi J-pop từ thập niên 1990. Anime và Vocaloid đưa nhạc Nhật ra toàn cầu.',
  sources: [
    { label: 'J-pop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/J-pop' },
    { label: 'Kayōkyoku (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Kay%C5%8Dkyoku' },
    { label: 'City pop (Wikipedia)', url: 'https://en.wikipedia.org/wiki/City_pop' },
    { label: 'Gagaku (UNESCO)', url: 'https://ich.unesco.org/en/RL/gagaku-00265' },
  ],
  genres: [
    {
      id: 'hogaku', name: 'Nhạc truyền thống (hōgaku)', period: 'hàng trăm năm, đến nay',
      summary: 'Gồm nhã nhạc cung đình gagaku (UNESCO 2009), kịch Nō (2008), kabuki, và nhạc cho đàn koto, shamisen, sáo shakuhachi.',
      sound: 'Thang âm ngũ cung kiểu Nhật (như thang in, yo), nhịp tự do, nhiều khoảng lặng.',
      songs: [['Sakura Sakura', 'Dân ca'], ['Rokudan no shirabe', 'Yatsuhashi Kengyō, đàn koto'], ['Etenraku', 'Gagaku'], ['Kōjō no tsuki (Trăng trên thành hoang)', 'Taki Rentarō, 1901']],
    },
    {
      id: 'enka', name: 'Ryūkōka và enka', period: 'thập niên 1920 đến nay',
      summary: 'Ryūkōka là nhạc pop Nhật đầu tiên (thời Taishō – Shōwa). Enka tách ra thành dòng trữ tình sau chiến tranh, rất giống bolero ở Việt Nam và trot ở Hàn.',
      sound: 'Nhịp chậm, giọng thứ, ngũ cung; kỹ thuật rung giọng kobushi; dàn dây và kèn.',
      themes: 'Tình yêu dang dở, biển, rượu, mùa đông, nỗi nhớ quê.',
      people: 'Misora Hibari, Kitajima Saburō, Itsuki Hiroshi, Ishikawa Sayuri.',
      songs: [['Kawa no nagare no yō ni (Như dòng sông chảy)', 'Misora Hibari'], ['Ringo oiwake', 'Misora Hibari'], ['Tsugaru kaikyō fuyugeshiki', 'Ishikawa Sayuri'], ['Matsuri', 'Kitajima Saburō']],
    },
    {
      id: 'kayokyoku', name: 'Kayōkyoku và idol', period: 'thập niên 1960–1980',
      summary: 'Nhạc pop Nhật thời hậu chiến, vay mượn nhạc phương Tây. "Ue o muite arukō" (1961) lên số 1 ở Mỹ năm 1963 với tên "Sukiyaki". Thập niên 1970–1980 là thời hoàng kim của thần tượng (idol).',
      sound: 'Pop dàn nhạc, giai điệu dễ hát; idol hát nhạc vui, vũ đạo đơn giản.',
      people: 'Sakamoto Kyū, Yamaguchi Momoe, Pink Lady, Matsuda Seiko, Nakamori Akina.',
      songs: [['Ue o muite arukō (Sukiyaki)', 'Sakamoto Kyū'], ['Ii hi tabidachi', 'Yamaguchi Momoe'], ['UFO', 'Pink Lady'], ['Akai Sweet Pea', 'Matsuda Seiko'], ['Shōjo A', 'Nakamori Akina']],
    },
    {
      id: 'city-pop', name: 'Folk, new music và city pop', period: 'thập niên 1970–1980',
      summary: 'Ca sĩ – nhạc sĩ tự sáng tác ("new music") thay thế dần kayōkyoku. Đầu thập niên 1980 city pop mang không khí đô thị giàu có thời kinh tế bong bóng, được giới trẻ thế giới nghe lại qua YouTube từ cuối 2010s. Yellow Magic Orchestra tiên phong synth-pop.',
      sound: 'City pop: funk, soft rock, jazz, bass slap, kèn đồng, hòa âm hợp âm 7.',
      people: 'Happy End, Inoue Yōsui, Yamashita Tatsurō, Takeuchi Mariya, Matsubara Miki, Yellow Magic Orchestra.',
      songs: [['Kaze wo atsumete', 'Happy End'], ['Yume no naka e', 'Inoue Yōsui'], ['Ride on Time', 'Yamashita Tatsurō'], ['Plastic Love', 'Takeuchi Mariya'], ['Mayonaka no door (Stay With Me)', 'Matsubara Miki'], ['Rydeen', 'Yellow Magic Orchestra']],
    },
    {
      id: 'j-pop', name: 'J-pop', period: 'từ khoảng 1990 đến nay',
      summary: 'Tên "J-pop" phổ biến khoảng năm 1990 cho nhạc pop Nhật kiểu phương Tây, rồi bao trùm gần hết nhạc Nhật trừ enka. Thập niên 1990 là thời bán đĩa kỷ lục: album "First Love" (1999) của Utada Hikaru bán hơn 7,6 triệu bản.',
      sound: 'Giai điệu nhiều nốt, nhiều chuyển hợp âm và đổi tông; cấu trúc A – B – sabi (điệp khúc).',
      people: 'Komuro Tetsuya, B\'z, Mr.Children, Amuro Namie, Utada Hikaru, SMAP, Arashi, Yonezu Kenshi, Official HIGE DANdism, YOASOBI.',
      songs: [['Tomorrow Never Knows', 'Mr.Children'], ['First Love', 'Utada Hikaru'], ['Sekai ni hitotsu dake no hana', 'SMAP'], ['Lemon', 'Yonezu Kenshi'], ['Pretender', 'Official HIGE DANdism'], ['Idol', 'YOASOBI'], ['Bling-Bang-Bang-Born', 'Creepy Nuts']],
    },
    {
      id: 'anime', name: 'J-rock, nhạc anime và Vocaloid', period: 'thập niên 1980 đến nay',
      summary: 'Rock Nhật có visual kei (trang điểm, trang phục cầu kỳ) từ cuối 1980s. Nhạc mở đầu (OP) và kết thúc (ED) anime thành một dòng riêng; Vocaloid (giọng hát phần mềm, nổi tiếng nhất là Hatsune Miku từ 2007) sinh ra thế hệ nhạc sĩ mạng.',
      sound: 'Rock nhanh, guitar dày, giọng cao; bài anime thường bản 90 giây cho TV.',
      people: 'X Japan, L\'Arc~en~Ciel, ONE OK ROCK, LiSA, Aimer, Kenshi Yonezu (từng là "Hachi" trong Vocaloid).',
      songs: [['Kurenai', 'X Japan'], ['Zankoku na tenshi no tēze', 'Takahashi Yōko (Evangelion)'], ['unravel', 'TK from Ling tosite sigure (Tokyo Ghoul)'], ['Gurenge', 'LiSA (Kimetsu no Yaiba)'], ['Senbonzakura', 'Kurousa-P, Hatsune Miku']],
    },
  ],
};

export const REGIONS: Region[] = [VN, US, UK, KR, CN, JP];
