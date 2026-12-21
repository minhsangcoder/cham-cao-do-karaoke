import type { Region } from './types';

const region: Region = {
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
      id: 'blues', name: 'Blues', period: 'cuối thế kỷ 19, miền Nam nước Mỹ', start: 1890,
      summary: 'Ra đời trong cộng đồng người Mỹ gốc Phi ở vùng châu thổ Mississippi, từ các bài hát lao động và nhạc tâm linh (spiritual).',
      sound: 'Cấu trúc 12 ô nhịp, hợp âm I – IV – V; "blue notes" (nốt hạ nửa cung ở bậc 3, 5, 7) tạo cảm giác buồn; lối hát hỏi – đáp với guitar.',
      themes: 'Khổ đau, tình yêu, cuộc sống nghèo, sự cô đơn.',
      people: 'Robert Johnson, Muddy Waters, B.B. King, John Lee Hooker, Etta James.',
      songs: [['Cross Road Blues', 'Robert Johnson'], ['Hoochie Coochie Man', 'Muddy Waters'], ['The Thrill Is Gone', 'B.B. King'], ['Boom Boom', 'John Lee Hooker'], ["I'd Rather Go Blind", 'Etta James']],
    },
    {
      id: 'jazz', name: 'Jazz', period: 'đầu thế kỷ 20, New Orleans', start: 1910,
      summary: 'Kết hợp blues, ragtime và nhạc kèn đồng ở New Orleans, rồi lan lên Chicago, New York. Là thể loại đầu tiên của Mỹ có ảnh hưởng toàn thế giới.',
      sound: 'Ứng tác (improvisation), nhịp swing, hòa âm phức tạp. Các nhánh: swing, bebop, cool jazz, fusion.',
      people: 'Louis Armstrong, Duke Ellington, Ella Fitzgerald, Miles Davis, John Coltrane.',
      songs: [['What a Wonderful World', 'Louis Armstrong'], ['Take the "A" Train', 'Duke Ellington (sáng tác Billy Strayhorn)'], ['So What', 'Miles Davis'], ['Take Five', 'Dave Brubeck Quartet (sáng tác Paul Desmond)'], ['Giant Steps', 'John Coltrane']],
    },
    {
      id: 'country', name: 'Country', period: 'thập niên 1920, nông thôn miền Nam', start: 1920,
      summary: 'Nhạc của người da trắng vùng Appalachia và miền Nam, lấy Nashville làm trung tâm (chương trình radio Grand Ole Opry từ 1925).',
      sound: 'Guitar acoustic, banjo, fiddle, steel guitar; giọng hát mộc, lời kể chuyện.',
      themes: 'Đời thường, quê hương, tình yêu, gia đình.',
      people: 'Johnny Cash, Dolly Parton, John Denver, Kenny Rogers, Shania Twain, Taylor Swift (giai đoạn đầu).',
      songs: [['I Walk the Line', 'Johnny Cash'], ['Jolene', 'Dolly Parton'], ['Take Me Home, Country Roads', 'John Denver'], ['The Gambler', 'Kenny Rogers'], ["You're Still the One", 'Shania Twain']],
    },
    {
      id: 'rock', name: 'Rock and roll và rock', period: 'thập niên 1950 đến nay', start: 1954,
      summary: 'Rock and roll trộn R&B với country giữa thập niên 1950, bùng nổ với Elvis Presley và Chuck Berry. Sau đó rock tách thành nhiều nhánh: hard rock, punk, metal, grunge (Seattle cuối 1980s), alternative.',
      sound: 'Guitar điện, bass, trống mạnh; nhịp 4/4 nhấn phách 2 và 4.',
      people: 'Elvis Presley, Chuck Berry, Little Richard, Eagles, Nirvana, Metallica.',
      songs: [['Johnny B. Goode', 'Chuck Berry'], ['Heartbreak Hotel', 'Elvis Presley'], ['Tutti Frutti', 'Little Richard'], ['Hotel California', 'Eagles'], ['Smells Like Teen Spirit', 'Nirvana'], ['Enter Sandman', 'Metallica']],
    },
    {
      id: 'soul', name: 'R&B, soul và Motown', period: 'thập niên 1940–1960', start: 1945,
      summary: 'Nhạc đại chúng của người Mỹ gốc Phi, kết hợp blues, gospel và jazz. Hãng Motown (Detroit, 1959) đưa soul thành nhạc pop đại chúng; R&B hiện đại pha thêm hip-hop và điện tử.',
      sound: 'Giọng hát giàu cảm xúc, nhiều luyến láy (melisma); bè bè (backing vocal) và kèn đồng.',
      people: 'Ray Charles, Aretha Franklin, Marvin Gaye, Stevie Wonder, The Supremes, Whitney Houston, Beyoncé.',
      songs: [["What'd I Say", 'Ray Charles'], ['Respect', 'Aretha Franklin'], ["What's Going On", 'Marvin Gaye'], ['Superstition', 'Stevie Wonder'], ['I Will Always Love You', 'Whitney Houston'], ['Crazy in Love', 'Beyoncé']],
    },
    {
      id: 'hiphop-us', name: 'Hip-hop / Rap', period: 'từ 1973, Bronx (New York)', start: 1973,
      summary: 'Ra đời từ các bữa tiệc khu phố của DJ Kool Herc ở Bronx, gắn với văn hóa DJ, breakdance, graffiti. Từ cuối thập niên 2010 là thể loại được nghe nhiều nhất ở Mỹ.',
      sound: 'Đọc lời có vần theo beat; dùng sample từ bản thu cũ, trống máy; nhánh trap (Atlanta, 2000s) có hi-hat dồn và bass 808.',
      people: 'Grandmaster Flash, Run-DMC, The Notorious B.I.G., 2Pac, Eminem, Jay-Z, Kendrick Lamar, Drake.',
      songs: [["Rapper's Delight", 'The Sugarhill Gang'], ['The Message', 'Grandmaster Flash and the Furious Five'], ['Juicy', 'The Notorious B.I.G.'], ['California Love', '2Pac'], ['Lose Yourself', 'Eminem'], ['HUMBLE.', 'Kendrick Lamar']],
    },
    {
      id: 'edm-us', name: 'House, techno và EDM', period: 'đầu thập niên 1980', start: 1981,
      summary: 'House ra đời ở Chicago, techno ở Detroit, từ nhạc disco và máy trống. Sang Anh và châu Âu thành văn hóa rave; tên "EDM" phổ biến ở Mỹ thập niên 2010.',
      sound: 'Nhịp đều 4/4 (kick mỗi phách), synthesizer, cấu trúc build-up và drop; 120–130 BPM với house.',
      people: 'Frankie Knuckles, Juan Atkins, Daft Punk (Pháp), Avicii (Thụy Điển), Skrillex, Calvin Harris (Anh).',
      songs: [['Your Love', 'Frankie Knuckles'], ['One More Time', 'Daft Punk'], ['Levels', 'Avicii'], ['Scary Monsters and Nice Sprites', 'Skrillex']],
    },
    {
      id: 'pop-us', name: 'Pop', period: 'thập niên 1950–1960 đến nay', start: 1955,
      summary: 'Nhạc đại chúng dễ nghe, vay mượn từ mọi thể loại khác. Mỹ là trung tâm pop thế giới với các "ông hoàng, bà hoàng" từng thời kỳ.',
      sound: 'Giai điệu dễ nhớ, điệp khúc lặp lại, bài dài 3–4 phút.',
      people: 'Michael Jackson, Madonna, Whitney Houston, Britney Spears, Taylor Swift, The Weeknd, Billie Eilish.',
      songs: [['Billie Jean', 'Michael Jackson'], ['Like a Prayer', 'Madonna'], ['...Baby One More Time', 'Britney Spears'], ['Shake It Off', 'Taylor Swift'], ['Blinding Lights', 'The Weeknd'], ['bad guy', 'Billie Eilish']],
    },
  ],
};
export default region;
