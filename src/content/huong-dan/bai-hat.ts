// Hướng dẫn các mục làm việc với bài hát: Chấm bài hát, So với ca sĩ, Song ca, Hát với YouTube, Phân tích bài hát.
import type { Guide } from './types';
import { GHI_AM } from './ghi-am';

const TOL: [string, string] = ['Độ khắt khe', 'Lệch bao nhiêu cent thì vẫn tính là đúng. 100 cent là một phím đàn. Mới tập nên để Dễ (±50 cent).'];
const PRIVATE = 'Mọi thứ chạy ngay trên máy bạn, file không gửi đi đâu.';
const HEADPHONE = 'Đeo tai nghe để micro chỉ nghe giọng bạn. Phát ra loa thì micro thu luôn tiếng nhạc và kết quả sai.';

export const CHAM_BAI: Guide = {
  id: 'cham-bai',
  intro: 'Đo cao độ giọng bạn, so với tông của nhạc karaoke rồi chấm từng câu.',
  steps: [
    'Thả video hoặc file thu giọng bạn hát. Quay bằng điện thoại cũng được, có hay không có tiếng nhạc đều được.',
    'Thả video karaoke đúng bản bạn đã hát theo.',
    'Điền phút vào hát: lúc chữ đầu tiên bạn hát bắt đầu chạy màu trên karaoke, ví dụ 2:35.',
    'Bấm Chấm điểm và đợi kết quả hiện bên phải.',
  ],
  groups: [
    { title: 'Các lựa chọn', items: [
      ['Hai file riêng', 'Giọng bạn một file, karaoke một file. Chính xác nhất.'],
      ['Một video có cả hai', 'Chỉ có một video lẫn cả giọng và nhạc. Trang dùng tiếng bass làm mốc nên kết quả là ước lượng.'],
      ['Vào hát ở phút', 'Bỏ trống thì trang tự dò, nhưng có thể dò sai chỗ. Nên điền.'],
    ] },
    { title: 'Đọc kết quả', items: [
      ['Cent so với beat', 'Số âm là hát thấp hơn nhạc, số dương là cao hơn. Trong khoảng ±15 là đúng tông, quá 35 là lệch rõ.'],
      ['Nốt giữ đều', 'Bao nhiêu phần trăm nốt bạn giữ vững, không bị trôi.'],
      ['Độ rung trong nốt', 'Giọng dao động nhiều hay ít khi giữ một nốt.'],
      ['Biểu đồ', 'Đường cam là giọng bạn, vạch ngang là các nốt đúng tông của nhạc.'],
      ['Hợp hợp âm', 'Bao nhiêu phần trăm nốt trong câu khớp với hợp âm đang vang.'],
    ] },
    { title: 'Các bài đã chấm', items: [
      ['Xem lại', 'Mở lại kết quả của bài đó: biểu đồ, nhận xét, điểm từng câu và tiếng bạn hát. Bài chấm từ bản web cũ chỉ còn các số trong bảng.'],
      ['Xóa', 'Xóa hẳn bài đó khỏi máy, kể cả tiếng hát. Máy giữ 50 bài mới nhất.'],
    ] },
  ],
  tips: [
    'Karaoke không có giọng mẫu nên trang so với tông và hợp âm, không so từng nốt. Muốn so từng nốt, dùng mục So với ca sĩ.',
    'Bài lệch ít và giữ nốt đều nhất thường là bài hợp giọng bạn nhất.',
    PRIVATE + ' Lịch sử chỉ bạn xem được.',
  ],
};

export const CA_SI: Guide = {
  id: 'ca-si',
  intro: 'Lấy giọng ca sĩ ra khỏi bài gốc rồi so từng nốt với bản bạn hát: cao hay thấp hơn bao nhiêu, vào nốt sớm hay trễ.',
  steps: [
    'Chọn cách lấy giọng ca sĩ. Có sẵn acapella (chỉ có giọng) thì tốt nhất, không thì để AI tách.',
    'Thả bài gốc và bản bạn hát.',
    'Điền phút bạn bắt đầu hát trên bản ca sĩ nếu biết, rồi bấm So với ca sĩ.',
  ],
  groups: [
    { title: 'Cách lấy giọng ca sĩ', items: [
      ['AI tách giọng', 'Máy tính có card đồ họa dùng AI Mel-Band RoFormer (tải 464 MB lần đầu), tách sạch hơn. Điện thoại và máy khác dùng htdemucs của Meta (180 MB). Dòng dưới nút cho đổi sang bản nhẹ khi mạng yếu hoặc máy chạy lâu. Tải xong trình duyệt giữ lại, lần sau không tải nữa.'],
      ['Acapella', 'File chỉ có giọng ca sĩ. Nhanh và chính xác nhất.'],
      ['Trừ karaoke', 'Trang lấy bài gốc trừ đi bản karaoke, phần còn lại là giọng. Chỉ chạy tốt khi hai bản cùng một nguồn, cùng bản phối.'],
    ] },
    { title: 'Tùy chọn thêm', items: [
      ['Vào hát ở phút', 'Điền thì căn chính xác hơn, và AI chỉ tách đúng đoạn đó nên nhanh hơn nhiều. Bỏ trống thì trang tự dò.'],
      TOL,
      ['Hát khác tông ca sĩ', 'Bật khi bạn đã nâng hoặc hạ tông. Trang chấm theo tông của bạn, không trừ điểm.'],
      ['Bản của tôi có lẫn nhạc', 'AI tách luôn giọng bạn trước khi so.'],
    ] },
    { title: 'Đọc kết quả', items: [
      ['Thanh nốt', 'Cam là bạn hát đúng, đỏ là lệch, xám là chỗ bạn không hát.'],
      ['Đường xanh', 'Giọng bạn, đã dời về cùng thời gian và cùng tông với ca sĩ. Đường xám mờ là giọng ca sĩ.'],
      ['Độ khớp khi căn', 'Dưới 30% là trang chưa tìm đúng chỗ, các con số chưa đáng tin. Điền phút bắt đầu rồi so lại.'],
      ['Vào nốt', 'Bạn vào sớm hay trễ hơn ca sĩ bao nhiêu mili giây. Khi trang tự dò, nếu bạn trễ đều cả bài thì chỗ trễ đó đã được bù.'],
    ] },
  ],
  tips: [PRIVATE],
};

export const SONG_CA: Guide = {
  id: 'song-ca',
  intro: 'Hát cùng lúc với bản ca sĩ. Một bảng hiện nốt của ca sĩ, một bảng hiện nốt bạn đang hát vào micro, cuối bài chấm xem hai bên trùng bao nhiêu.',
  steps: [
    'Thả bản ca sĩ hát, chọn đoạn muốn hát rồi bấm Chuẩn bị bài.',
    'Đeo tai nghe, bấm Bắt đầu hát và hát theo.',
    'Hết đoạn trang tự chấm, hoặc bấm Hết bài để chấm ngay.',
  ],
  groups: [
    { title: 'Các lựa chọn', items: [
      ['Vừa hát vừa so', 'Báo trùng hay lệch ngay trong lúc hát.'],
      ['Hát xong mới so', 'Lúc hát chỉ hiện nốt để bạn hát tự nhiên, hết bài mới chấm.'],
      ['Bản có nhạc', 'AI tách giọng ca sĩ để biết ca sĩ hát nốt nào. Lần đầu tải 180 đến 464 MB tùy máy và tách khá lâu, nên chọn một đoạn (ví dụ một điệp khúc).'],
      ['Chỉ có giọng', 'File acapella: nhanh và chính xác nhất. Lúc hát bạn nghe đúng file này.'],
      ['Không đeo tai nghe', 'Bật lọc tiếng vang của trình duyệt. Dùng được nhưng đo kém chính xác hơn.'],
      TOL,
      ['Hát khác tông ca sĩ', 'Bật khi bạn hát nâng hoặc hạ tông, trang chấm theo tông của bạn.'],
    ] },
    { title: 'Đọc kết quả', items: [
      ['Nốt trùng với ca sĩ', 'Chấm từng nốt theo độ khắt khe, không tính quãng tám.'],
      ['Trùng tên nốt', 'Bao nhiêu phần trăm thời gian hai bên hát cùng tên nốt (cùng là Đô, cùng là Rê...).'],
      ['Trùng cả quãng tám', 'Trùng tên nốt và cùng độ cao thật. Nam hát bài nữ thường trùng tên nốt nhưng khác quãng tám, đó là bình thường.'],
      ['Độ trễ', 'Trang cho phép bạn chậm hơn ca sĩ tới 0,35 giây, vì tai nghe và phản xạ luôn có độ trễ.'],
    ] },
  ],
  tips: [HEADPHONE, 'Tông của bạn được đoán dần sau vài giây hát.', GHI_AM + ' Bản ghi chỉ có tiếng micro, không kèm nhạc.', PRIVATE],
};

export const YOUTUBE: Guide = {
  id: 'youtube',
  intro: 'Hát theo video karaoke trên YouTube ngay trong web. Video hiện trên màn hình, web ghi âm và đo giọng bạn qua micro.',
  steps: [
    'Dán link video. Chưa có link thì gõ tên bài để tìm trên YouTube, rồi chép link về đây.',
    'Đeo tai nghe, bấm Hát và ghi âm. Video tự chạy từ chỗ đang dừng.',
    'Hát xong thì nghe lại, tải bản ghi về, hoặc bấm Chỉnh giọng để bỏ ồn và đóng tune.',
    'Muốn chấm kỹ thì bấm Chấm kỹ với file karaoke, rồi thả file nhạc bạn có vào.',
  ],
  groups: [
    { title: 'Trong lúc hát', items: [
      ['Tạm dừng video', 'Ghi âm cũng dừng theo, phát tiếp thì ghi tiếp. Chuyển sang tab hoặc app khác thì video tự dừng.'],
      ['Tua video', 'Bản ghi vẫn chạy nối tiếp nên sẽ lệch với bài gốc. Định chấm kỹ hoặc trộn nhạc thì nên hát một mạch.'],
      ['Tôi không đeo tai nghe', 'Bật lọc tiếng vang để micro bớt thu tiếng nhạc. Giọng ghi được sẽ kém trong hơn.'],
    ] },
    { title: 'Đọc kết quả', items: [
      ['Nốt dài giữ vững', 'Bao nhiêu phần trăm nốt dài bạn giữ được, không bị trôi.'],
      ['Lệch so với phím đàn', 'Trung bình mỗi nốt cách phím đàn gần nhất bao nhiêu cent, cao nhất là 50. Càng nhỏ càng gọn. Hát trúng một phím khác với bài thì số này vẫn nhỏ.'],
      ['Tông', 'Đoán từ các nốt bạn hát, có thể nhầm.'],
    ] },
  ],
  tips: [
    'Web chỉ phát video bằng trình phát của YouTube, không tải và không đọc tiếng của video. Vì vậy bản ghi chỉ có giọng bạn, và muốn so với nhạc thì cần file nhạc riêng.',
    'Có video chủ kênh không cho phát ngoài YouTube. Gặp thì chọn bản karaoke khác. YouTube hỏi có phải robot không thì làm theo khung video rồi hát lại.',
    'Bản ghi chỉ nằm trên máy bạn, không gửi đi đâu. YouTube biết bạn xem video nào, như khi xem trên trang của họ.',
  ],
};

export const PHAN_TICH: Guide = {
  id: 'phan-tich',
  intro: 'Đưa một bài vào để biết bài ở tông gì, nhịp bao nhiêu, hát những nốt nào và đệm hợp âm gì.',
  steps: [
    'Chọn loại file: bản ca sĩ hát, karaoke, hoặc giọng bạn tự thu.',
    'Thả file vào. Chọn một đoạn (ví dụ 0:30 đến 1:30) thì chạy nhanh hơn nhiều.',
    'Bấm Phân tích, rồi bấm phát ở trình nghe để đàn và hợp âm chạy theo bài.',
  ],
  groups: [
    { title: 'Loại file', items: [
      ['Bản ca sĩ', 'AI tách bài thành 4 lớp (giọng, trống, bass, còn lại), chép giai điệu và bass thành nốt, xem ca sĩ hát đúng tông nhạc chưa. Lần đầu tải 180 đến 644 MB tùy máy, nên dùng Wi-Fi. Chọn một đoạn ngắn thì nhanh hơn.'],
      ['Karaoke', 'Đoán tông, nhịp, vòng hợp âm và gợi ý cách lấy tông trước khi hát. Nếu có đàn chạy giai điệu thì trang thử chép luôn nốt.'],
      ['Giọng mộc', 'Bạn tự thu giọng, không có nhạc (hát hay ngân "la la" đều được). Trang chép nốt, đoán tông, gợi ý nhịp và hợp âm đệm, nhận xét khung giai điệu có làm thành bài được không.'],
    ] },
    { title: 'Đọc kết quả', items: [
      ['Tông', 'Luôn có hai tông dùng chung các nốt (ví dụ Đô trưởng và La thứ), nên đôi khi trang chọn tông kia.'],
      ['BPM', 'Số nhịp mỗi phút. AI đếm từng phách nên bài nhanh chậm thất thường vẫn được. Có thể đếm gấp đôi hoặc bằng một nửa, tùy cách cảm nhịp.'],
      ['Hợp âm', 'AI nghe được cả hợp âm bảy (C7, Cmaj7, Dm7), treo (Gsus4) và giảm (Bdim). Chưa quen thì bấm hợp âm ba nốt cùng tên: Cmaj7 thành C, Dm7 thành Dm. Bài có hợp âm nhiều nốt lạ hoặc đổi nhanh vẫn có thể sai.'],
      ['Dãy chấm đếm phách', 'Chấm to là phách đầu ô nhịp, chấm sáng là phách đang vang. AI bám theo nhịp thật của bài nên bài trôi nhịp vẫn đếm đúng.'],
      ['Bài đã phân tích', 'Danh sách cuối trang giữ 20 bài gần nhất trên máy này. Bấm Mở lại là xem được ngay, không cần chọn file lại.'],
      ['Từng câu', 'Nút phát đàn lại câu đó bằng piano, bấm vào giờ để nghe đoạn đó trong bản gốc.'],
      ['Nhạc cụ trong bài', 'AI liệt kê các nhạc cụ nghe được và đoạn chúng xuất hiện, bấm vào đoạn để nghe. Thanh nhạt là AI chưa chắc. AI đoán theo từng đoạn 10 giây nên mốc có thể lệch khoảng 5 giây, và dễ sót khi nhiều nhạc cụ chơi cùng lúc. Bật tách lớp thì trống, bass và giọng chính xác hơn. Lần đầu tải thêm khoảng 24 MB.'],
      ['File MIDI', 'Mở bằng FL Studio, GarageBand, MuseScore... để xem nốt và sửa tiếp.'],
      ['Các lớp đã tách', 'AI chỉ tách được 4 lớp. Piano, guitar, dây, synth nằm chung trong lớp Còn lại.'],
    ] },
  ],
  tips: ['Karaoke không có giọng nên không biết chính xác từng nốt phải hát, đàn chỉ sáng các nốt của hợp âm.', 'Tông, nhịp, hợp âm và nốt đều là ước lượng, nên nghe lại để kiểm tra.', PRIVATE],
};
