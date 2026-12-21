import type { Region } from './types';

const region: Region = {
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
      id: 'gugak', name: 'Nhạc truyền thống (gugak)', period: 'hàng trăm năm, đến nay', start: 1000,
      summary: 'Gồm nhạc cung đình, nhạc nghi lễ và nhạc dân gian. Pansori (một người hát kể chuyện cùng một người đánh trống) được UNESCO ghi danh năm 2003; dân ca Arirang năm 2012.',
      sound: 'Nhạc cụ: gayageum (đàn tranh 12 dây), haegeum (nhị), daegeum (sáo lớn), janggu (trống đồng hồ cát); nhịp chậm 3 phách là phổ biến.',
      songs: [['Arirang', 'Dân ca'], ['Jindo Arirang', 'Dân ca vùng Jindo'], ['Chunhyangga', 'Pansori'], ['Sujecheon', 'Nhạc cung đình']],
    },
    {
      id: 'trot', name: 'Trot (teuroteu)', period: 'thập niên 1920–1930 đến nay', start: 1930,
      summary: 'Dòng pop lâu đời nhất của Hàn, hình thành thời Nhật chiếm đóng, chịu ảnh hưởng enka Nhật. "Nước mắt Mokpo" (1935) của Lee Nan-young là bài tiêu biểu đầu tiên. Gần giống bolero ở Việt Nam: từng bị xem là "nhạc của người lớn tuổi", rồi bùng nổ lại nhờ show "Mr. Trot" (2020).',
      sound: 'Nhịp hai phách "ppong-jjak"; giọng hát nhiều luyến láy (kkeokk-ki); ban đầu dùng thang âm ngũ cung, giọng thứ.',
      themes: 'Tình yêu, chia ly, nỗi nhớ quê.',
      people: 'Lee Nan-young, Lee Mi-ja, Nam Jin, Na Hun-a, Joo Hyun-mi, Jang Yoon-jeong, Lim Young-woong.',
      songs: [['Mokpo-ui nunmul (Nước mắt Mokpo)', 'Lee Nan-young'], ['Dongbaek agassi (Cô gái hoa trà)', 'Lee Mi-ja'], ['Doraowara Busanhang-e (Trở về cảng Busan)', 'Cho Yong-pil'], ['Bi naerineun Yeongdonggyo (Cầu Yeongdong mưa rơi)', 'Joo Hyun-mi'], ['Eomeona', 'Jang Yoon-jeong'], ['Sarang-eun neul domangga (Tình yêu luôn chạy trốn)', 'Lim Young-woong']],
    },
    {
      id: 'folk-kr', name: 'Folk và rock Hàn', period: 'thập niên 1960–1970', start: 1965,
      summary: 'Giới sinh viên hát folk với guitar mộc trong quán cà phê nhạc; cùng lúc Shin Jung-hyeon đặt nền cho rock Hàn. Nhiều bài bị cấm dưới chính quyền quân sự thập niên 1970.',
      sound: 'Guitar acoustic, giọng hát mộc; rock thì có guitar điện psychedelic.',
      people: 'Kim Min-ki, Yang Hee-eun, Song Chang-sik, Shin Jung-hyeon, Cho Yong-pil, Kim Kwang-seok (thập niên 1990).',
      songs: [['Achim iseul (Sương sớm)', 'Yang Hee-eun, sáng tác Kim Min-ki'], ['Mi-in (Người đẹp)', 'Shin Jung-hyeon & Yup Juns'], ['Goraesanyang (Săn cá voi)', 'Song Chang-sik'], ['Seoreun jeumeumeseo (Tuổi ba mươi)', 'Kim Kwang-seok']],
    },
    {
      id: 'ballad-kr', name: 'Ballad Hàn', period: 'thập niên 1980 đến nay', start: 1985,
      summary: 'Bản tình ca chậm, cao trào mạnh ở điệp khúc, là "xương sống" của nhạc Hàn và nhạc phim (OST).',
      sound: 'Piano và dàn dây, giọng hát kỹ thuật, thường lên cao và đổi tông (key change) ở cuối bài.',
      people: 'Lee Moon-sae, Yoo Jae-ha, Shin Seung-hun, Baek Ji-young, Sung Si-kyung, IU, Paul Kim.',
      songs: [['Gwanghwamun yeonga', 'Lee Moon-sae'], ['Saranghagi ttaemune (Vì yêu)', 'Yoo Jae-ha'], ['I Believe', 'Shin Seung-hun'], ['Like Being Hit by a Bullet', 'Baek Ji-young'], ['Through the Night (Bam pyeonji)', 'IU'], ['Every Day, Every Moment', 'Paul Kim']],
    },
    {
      id: 'k-pop', name: 'K-pop thần tượng', period: 'từ 1992 đến nay', start: 1992,
      summary: 'K-pop hiện đại bắt đầu với Seo Taiji and Boys ("Nan Arayo", 1992), rồi các công ty SM, YG, JYP đào tạo thực tập sinh nhiều năm. Thường chia theo "thế hệ": 1 (H.O.T., S.E.S.), 2 (TVXQ, BIGBANG, Wonder Girls, Girls\' Generation), 3 (BTS, BLACKPINK, TWICE), 4 (Stray Kids, aespa, NewJeans).',
      sound: 'Trộn pop, hip-hop, EDM, R&B; một bài có nhiều đoạn đổi nhạc, có phần rap; chú trọng vũ đạo đồng đều, MV và cộng đồng fan.',
      songs: [['Nan Arayo (Tôi biết)', 'Seo Taiji and Boys'], ['Candy', 'H.O.T.'], ['Gee', "Girls' Generation"], ['Fantastic Baby', 'BIGBANG'], ['Gangnam Style', 'PSY'], ['Dynamite', 'BTS'], ['DDU-DU DDU-DU', 'BLACKPINK'], ['Hype Boy', 'NewJeans'], ['APT.', 'ROSÉ, Bruno Mars']],
    },
    {
      id: 'hiphop-kr', name: 'Hip-hop và R&B Hàn', period: 'cuối thập niên 1990 đến nay', start: 1998,
      summary: 'Từ underground cuối thập niên 1990, hip-hop Hàn bước ra dòng chính nhờ show "Show Me the Money" (từ 2012). Nhiều idol cũng xuất thân từ rapper underground.',
      people: 'Drunken Tiger, Epik High, Dynamic Duo, Jay Park, Zico, Crush, DEAN.',
      songs: [['Fly', 'Epik High'], ['Mommae', 'Jay Park'], ['Any Song', 'Zico'], ['Beautiful', 'Crush']],
    },
  ],
};
export default region;
