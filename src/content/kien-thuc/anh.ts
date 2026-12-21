import type { Region } from './types';

const region: Region = {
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
      id: 'british-invasion', name: 'Merseybeat và British Invasion', period: '1962–1966', start: 1962,
      summary: 'Các ban nhạc trẻ Anh chơi rock and roll và R&B, mở đầu bằng The Beatles ở Liverpool. Năm 1964 The Beatles sang Mỹ, mở ra làn sóng ban nhạc Anh chiếm lĩnh thị trường Mỹ.',
      sound: 'Ban nhạc 4–5 người (guitar, bass, trống), hòa giọng nhiều bè, bài ngắn và sôi động.',
      people: 'The Beatles, The Rolling Stones, The Who, The Kinks, The Animals.',
      songs: [['I Want to Hold Your Hand', 'The Beatles'], ['Hey Jude', 'The Beatles'], ["(I Can't Get No) Satisfaction", 'The Rolling Stones'], ['My Generation', 'The Who'], ['You Really Got Me', 'The Kinks'], ['The House of the Rising Sun', 'The Animals']],
    },
    {
      id: 'rock-uk', name: 'Hard rock, progressive rock và heavy metal', period: 'cuối thập niên 1960–1970', start: 1968,
      summary: 'Rock Anh trở nên nặng hơn, dài hơn và tham vọng hơn. Heavy metal ra đời ở Birmingham với Black Sabbath; progressive rock mang cấu trúc dài kiểu nhạc cổ điển.',
      sound: 'Guitar riff méo tiếng, trống dày; prog rock dùng nhịp lạ, bài 7–20 phút, synthesizer.',
      people: 'Led Zeppelin, Black Sabbath, Deep Purple, Pink Floyd, Queen.',
      songs: [['Stairway to Heaven', 'Led Zeppelin'], ['Paranoid', 'Black Sabbath'], ['Smoke on the Water', 'Deep Purple'], ['Wish You Were Here', 'Pink Floyd'], ['Bohemian Rhapsody', 'Queen']],
    },
    {
      id: 'punk', name: 'Punk', period: '1976–1979', start: 1976,
      summary: 'Phản ứng lại rock cầu kỳ thời đó: bài ngắn, nhanh, thô, tự làm (DIY). Ở London, Sex Pistols và The Clash biến punk thành phong trào văn hóa của giới trẻ.',
      sound: 'Ba hợp âm, nhịp nhanh, giọng hét; bài thường dưới 3 phút.',
      themes: 'Chống đối, thất nghiệp, bất mãn xã hội.',
      people: 'Sex Pistols, The Clash, The Damned, Buzzcocks.',
      songs: [['Anarchy in the U.K.', 'Sex Pistols'], ['God Save the Queen', 'Sex Pistols'], ['London Calling', 'The Clash'], ['New Rose', 'The Damned']],
    },
    {
      id: 'new-wave', name: 'New wave và synth-pop', period: 'cuối thập niên 1970–1980', start: 1978,
      summary: 'Sau punk, nhạc Anh chuyển sang pop dùng synthesizer và trống máy, gắn với kênh MTV và thời trang.',
      sound: 'Synthesizer, trống điện tử, giọng hát lạnh hoặc lãng mạn; nhịp dance.',
      people: 'Depeche Mode, Duran Duran, Eurythmics, Tears for Fears, The Police, The Smiths, Wham!.',
      songs: [['Sweet Dreams (Are Made of This)', 'Eurythmics'], ['Every Breath You Take', 'The Police'], ['Everybody Wants to Rule the World', 'Tears for Fears'], ['Just Can\'t Get Enough', 'Depeche Mode'], ['Last Christmas', 'Wham!']],
    },
    {
      id: 'britpop', name: 'Britpop', period: 'khoảng 1993–1997', start: 1993,
      summary: 'Rock Anh tự hào "chất Anh", đối lập với grunge Mỹ. Cuộc đua Blur và Oasis năm 1995 là đỉnh điểm của trào lưu.',
      sound: 'Guitar rock giai điệu sáng, ảnh hưởng The Beatles, The Kinks; lời về đời sống Anh.',
      people: 'Oasis, Blur, Pulp, Suede; sau đó là Radiohead, Coldplay (post-Britpop).',
      songs: [['Wonderwall', 'Oasis'], ["Don't Look Back in Anger", 'Oasis'], ['Song 2', 'Blur'], ['Common People', 'Pulp'], ['Yellow', 'Coldplay']],
    },
    {
      id: 'electronic-uk', name: 'Rave, drum and bass, trip hop', period: 'cuối thập niên 1980–1990', start: 1988,
      summary: 'House từ Chicago sang Anh thành các bữa tiệc rave khổng lồ. Từ đó Anh sinh ra jungle/drum and bass (London) và trip hop (Bristol).',
      sound: 'Drum and bass: 160–180 BPM, trống breakbeat cắt nhỏ, bass trầm. Trip hop: chậm, u tối, sample jazz và hip-hop.',
      people: 'Goldie, The Prodigy, Massive Attack, Portishead, Fatboy Slim.',
      songs: [['Inner City Life', 'Goldie'], ['Firestarter', 'The Prodigy'], ['Teardrop', 'Massive Attack'], ['Glory Box', 'Portishead'], ['Praise You', 'Fatboy Slim']],
    },
    {
      id: 'grime', name: 'Grime và UK rap', period: 'đầu thập niên 2000, Đông London', start: 2002,
      summary: 'Thể loại rap điện tử riêng của Anh, ra đời từ UK garage và các đài radio "lậu" ở Đông London. Album "Boy in da Corner" (2003) của Dizzee Rascal là cột mốc.',
      sound: 'Khoảng 140 BPM, bass điện tử gắt, rap nhanh giọng Anh.',
      people: 'Dizzee Rascal, Wiley, Skepta, Stormzy, Dave, Little Simz.',
      songs: [['I Luv U', 'Dizzee Rascal'], ['Wot Do U Call It?', 'Wiley'], ['Shutdown', 'Skepta'], ['Shut Up', 'Stormzy']],
    },
    {
      id: 'pop-uk', name: 'Pop và soul Anh hiện đại', period: 'thập niên 1990 đến nay', start: 1990,
      summary: 'Anh có nhiều ngôi sao pop toàn cầu, nổi bật là dòng ca sĩ – nhạc sĩ hát giọng soul.',
      people: 'Spice Girls, Amy Winehouse, Adele, Ed Sheeran, Sam Smith, Dua Lipa, Harry Styles.',
      songs: [['Wannabe', 'Spice Girls'], ['Rehab', 'Amy Winehouse'], ['Someone Like You', 'Adele'], ['Shape of You', 'Ed Sheeran'], ['Levitating', 'Dua Lipa'], ['As It Was', 'Harry Styles']],
    },
  ],
};
export default region;
