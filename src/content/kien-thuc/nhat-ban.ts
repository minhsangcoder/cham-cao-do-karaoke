import type { Region } from './types';

const region: Region = {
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
      id: 'hogaku', name: 'Nhạc truyền thống (hōgaku)', period: 'hàng trăm năm, đến nay', start: 700,
      summary: 'Gồm nhã nhạc cung đình gagaku (UNESCO 2009), kịch Nō (2008), kabuki, và nhạc cho đàn koto, shamisen, sáo shakuhachi.',
      sound: 'Thang âm ngũ cung kiểu Nhật (như thang in, yo), nhịp tự do, nhiều khoảng lặng.',
      songs: [['Sakura Sakura', 'Dân ca'], ['Rokudan no shirabe', 'Yatsuhashi Kengyō, đàn koto'], ['Etenraku', 'Gagaku'], ['Kōjō no tsuki (Trăng trên thành hoang)', 'Taki Rentarō, 1901']],
    },
    {
      id: 'enka', name: 'Ryūkōka và enka', period: 'thập niên 1920 đến nay', start: 1920,
      summary: 'Ryūkōka là nhạc pop Nhật đầu tiên (thời Taishō – Shōwa). Enka tách ra thành dòng trữ tình sau chiến tranh, rất giống bolero ở Việt Nam và trot ở Hàn.',
      sound: 'Nhịp chậm, giọng thứ, ngũ cung; kỹ thuật rung giọng kobushi; dàn dây và kèn.',
      themes: 'Tình yêu dang dở, biển, rượu, mùa đông, nỗi nhớ quê.',
      people: 'Misora Hibari, Kitajima Saburō, Itsuki Hiroshi, Ishikawa Sayuri.',
      songs: [['Kawa no nagare no yō ni (Như dòng sông chảy)', 'Misora Hibari'], ['Ringo oiwake', 'Misora Hibari'], ['Tsugaru kaikyō fuyugeshiki', 'Ishikawa Sayuri'], ['Matsuri', 'Kitajima Saburō']],
    },
    {
      id: 'kayokyoku', name: 'Kayōkyoku và idol', period: 'thập niên 1960–1980', start: 1960,
      summary: 'Nhạc pop Nhật thời hậu chiến, vay mượn nhạc phương Tây. "Ue o muite arukō" (1961) lên số 1 ở Mỹ năm 1963 với tên "Sukiyaki". Thập niên 1970–1980 là thời hoàng kim của thần tượng (idol).',
      sound: 'Pop dàn nhạc, giai điệu dễ hát; idol hát nhạc vui, vũ đạo đơn giản.',
      people: 'Sakamoto Kyū, Yamaguchi Momoe, Pink Lady, Matsuda Seiko, Nakamori Akina.',
      songs: [['Ue o muite arukō (Sukiyaki)', 'Sakamoto Kyū'], ['Ii hi tabidachi', 'Yamaguchi Momoe'], ['UFO', 'Pink Lady'], ['Akai Sweet Pea', 'Matsuda Seiko'], ['Shōjo A', 'Nakamori Akina']],
    },
    {
      id: 'city-pop', name: 'Folk, new music và city pop', period: 'thập niên 1970–1980', start: 1970,
      summary: 'Ca sĩ – nhạc sĩ tự sáng tác ("new music") thay thế dần kayōkyoku. Đầu thập niên 1980 city pop mang không khí đô thị giàu có thời kinh tế bong bóng, được giới trẻ thế giới nghe lại qua YouTube từ cuối 2010s. Yellow Magic Orchestra tiên phong synth-pop.',
      sound: 'City pop: funk, soft rock, jazz, bass slap, kèn đồng, hòa âm hợp âm 7.',
      people: 'Happy End, Inoue Yōsui, Yamashita Tatsurō, Takeuchi Mariya, Matsubara Miki, Yellow Magic Orchestra.',
      songs: [['Kaze wo atsumete', 'Happy End'], ['Yume no naka e', 'Inoue Yōsui'], ['Ride on Time', 'Yamashita Tatsurō'], ['Plastic Love', 'Takeuchi Mariya'], ['Mayonaka no door (Stay With Me)', 'Matsubara Miki'], ['Rydeen', 'Yellow Magic Orchestra']],
    },
    {
      id: 'j-pop', name: 'J-pop', period: 'từ khoảng 1990 đến nay', start: 1990,
      summary: 'Tên "J-pop" phổ biến khoảng năm 1990 cho nhạc pop Nhật kiểu phương Tây, rồi bao trùm gần hết nhạc Nhật trừ enka. Thập niên 1990 là thời bán đĩa kỷ lục: album "First Love" (1999) của Utada Hikaru bán hơn 7,6 triệu bản.',
      sound: 'Giai điệu nhiều nốt, nhiều chuyển hợp âm và đổi tông; cấu trúc A – B – sabi (điệp khúc).',
      people: 'Komuro Tetsuya, B\'z, Mr.Children, Amuro Namie, Utada Hikaru, SMAP, Arashi, Yonezu Kenshi, Official HIGE DANdism, YOASOBI.',
      songs: [['Tomorrow Never Knows', 'Mr.Children'], ['First Love', 'Utada Hikaru'], ['Sekai ni hitotsu dake no hana', 'SMAP'], ['Lemon', 'Yonezu Kenshi'], ['Pretender', 'Official HIGE DANdism'], ['Idol', 'YOASOBI'], ['Bling-Bang-Bang-Born', 'Creepy Nuts']],
    },
    {
      id: 'anime', name: 'J-rock, nhạc anime và Vocaloid', period: 'thập niên 1980 đến nay', start: 1985,
      summary: 'Rock Nhật có visual kei (trang điểm, trang phục cầu kỳ) từ cuối 1980s. Nhạc mở đầu (OP) và kết thúc (ED) anime thành một dòng riêng; Vocaloid (giọng hát phần mềm, nổi tiếng nhất là Hatsune Miku từ 2007) sinh ra thế hệ nhạc sĩ mạng.',
      sound: 'Rock nhanh, guitar dày, giọng cao; bài anime thường bản 90 giây cho TV.',
      people: 'X Japan, L\'Arc~en~Ciel, ONE OK ROCK, LiSA, Aimer, Kenshi Yonezu (từng là "Hachi" trong Vocaloid).',
      songs: [['Kurenai', 'X Japan'], ['Zankoku na tenshi no tēze', 'Takahashi Yōko (Evangelion)'], ['unravel', 'TK from Ling tosite sigure (Tokyo Ghoul)'], ['Gurenge', 'LiSA (Kimetsu no Yaiba)'], ['Senbonzakura', 'Kurousa-P, Hatsune Miku']],
    },
  ],
};
export default region;
