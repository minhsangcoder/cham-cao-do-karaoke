// Thể loại dùng để dựng beat: tốc độ hay gặp, các nhạc cụ, kiểu chơi, đoạn nào có nhạc cụ nào, và vòng hợp âm mặc định.
// Hợp âm viết ở giọng Đô trưởng hoặc La thứ, mỗi từ là một ô nhịp, "C~G" là hai hợp âm trong một ô nhịp.
import type { Kind, PartKind, Track } from '../../features/phoi-nhac/song.ts';

type Mix = Partial<Pick<Track, 'vol' | 'pan' | 'rev' | 'echo' | 'tone' | 'duck'>>;
/** on: các đoạn có chơi, viết tắt i mở đầu, v lời, p chuẩn bị, c điệp khúc, b cầu nối, o kết. by: đoạn nào chơi kiểu khác. */
export interface StyleTrack { id: string; kind: Kind; inst: string; play: string; on: string; mix: Mix; by?: Partial<Record<PartKind, string>> }
export interface BeatStyle { id: string; name: string; spb: 16 | 12; bpm: number; range: [number, number]; swing: number; minor: boolean; vinyl?: number; tracks: StyleTrack[]; verse: string; chorus: string; pre: string }

const t = (id: string, kind: Kind, inst: string, play: string, on: string, mix: Mix = {}, by?: StyleTrack['by']): StyleTrack => ({ id, kind, inst, play, on, mix, by });

export const STYLES: BeatStyle[] = [
  { id: 'ballad', name: 'Ballad', spb: 16, bpm: 72, range: [60, 84], swing: 0, minor: false, verse: 'C G/B Am Em F C/E Dm7 G', pre: 'F G Em Am', chorus: 'F G Em Am Dm7 G C C7', tracks: [
    t('trong', 'drum', 'trong-that', 'ballad', 'pcb', { vol: 58, rev: 22 }), t('bass', 'bass', 'bass', 'ballad', 'vpcb', { vol: 66 }), t('piano', 'chord', 'piano', 'ballad', 'ivpcbo', { vol: 74, rev: 26 }),
    t('guitar', 'chord', 'guitar-go', 'rai', 'vpc', { vol: 53, pan: 35, rev: 22 }), t('day', 'chord', 'day', 'giu', 'pcbo', { vol: 57, rev: 40 }), t('violin', 'lead', 'violin', 'dap', 'ic', { vol: 64, pan: -20, rev: 45, echo: 10 }, { intro: 'tim' })] },
  { id: 'vpop', name: 'V-pop', spb: 16, bpm: 100, range: [88, 120], swing: 0, minor: true, verse: 'Am F C G', pre: 'Dm Em F G', chorus: 'F G Em Am F G C E7', tracks: [
    t('trong', 'drum', 'trong-dance', 'pop', 'vpcb', { vol: 66, rev: 8 }), t('bass', 'bass', 'bass-tong-hop', 'pop', 'vpc', { vol: 60, duck: 35, tone: 70 }), t('pluck', 'chord', 'pluck', 'nhay', 'ivcb', { vol: 58, rev: 25, echo: 25 }),
    t('piano', 'chord', 'piano', 'lech', 'pco', { vol: 56, rev: 18 }), t('pad', 'chord', 'pad', 'giu', 'ipcbo', { vol: 55, rev: 35, duck: 45 }), t('lead', 'lead', 'lead', 'nhun', 'c', { vol: 58, rev: 25, echo: 25 }), t('chuong', 'lead', 'chuong-fm', 'chuong', 'ib', { vol: 56, rev: 45, echo: 30 })] },
  { id: 'acoustic', name: 'Acoustic', spb: 16, bpm: 92, range: [76, 112], swing: 12, minor: false, verse: 'G D Em C', pre: 'Am D Bm Em', chorus: 'C D Bm Em C D G G7', tracks: [
    t('trong', 'drum', 'trong-choi', 'moc', 'vpcb', { vol: 54, rev: 15 }), t('bass', 'bass', 'bass-dung', 'nhun', 'vpc', { vol: 68 }), t('guitar', 'chord', 'guitar-thep', 'quat', 'vpcbo', { vol: 66, pan: -25, rev: 16 }, { intro: 'rai' }),
    t('guitar2', 'chord', 'guitar-go', 'rai', 'ivcbo', { vol: 54, pan: 35, rev: 20 }), t('piano', 'chord', 'piano', 'giu', 'pc', { vol: 51, rev: 25 }), t('sao', 'lead', 'sao', 'dap', 'ic', { vol: 58, rev: 40 }, { intro: 'tim' })] },
  { id: 'lofi', name: 'Lo-fi', spb: 16, bpm: 78, range: [68, 90], swing: 55, minor: true, vinyl: 45, verse: 'Dm9 G9 Cmaj9 Am9', pre: 'Fmaj7 Em7 Dm9 G9', chorus: 'Fmaj9 E7 Am9 Gm7~C9', tracks: [
    t('trong', 'drum', 'trong-lofi', 'lofi', 'vpcb', { vol: 66, rev: 10 }), t('bass', 'bass', 'bass-dung', 'nhun', 'vpcb', { vol: 72, tone: 60 }), t('phim', 'chord', 'dan-dien', 'lofi', 'ivpcbo', { vol: 70, rev: 20, tone: 62 }),
    t('guitar', 'lead', 'guitar-dien', 'dap', 'vc', { vol: 64, pan: 30, rev: 30, echo: 22, tone: 70 }), t('chuong', 'lead', 'chuong', 'chuong', 'icb', { vol: 54, pan: -30, rev: 45, tone: 70 })] },
  { id: 'rnb', name: 'R&B', spb: 16, bpm: 76, range: [62, 96], swing: 28, minor: true, verse: 'Fmaj7 Em7 Am9 Am9', pre: 'Dm9 Em7 Fmaj7 E7', chorus: 'Dm9 G9 Cmaj7 Am9 Dm9 E7 Am9 Gm7~C9', tracks: [
    t('trong', 'drum', 'trong-808', 'rnb', 'vpcb', { vol: 62, rev: 10 }), t('bass', 'bass', 'bass-sub', 'rnb', 'vpcb', { vol: 72 }), t('phim', 'chord', 'dan-dien', 'rnb', 'ivpcbo', { vol: 68, rev: 24, echo: 8 }),
    t('pad', 'chord', 'pad', 'giu', 'ipcbo', { vol: 49, rev: 35 }), t('guitar', 'lead', 'guitar-dien', 'dap', 'vc', { vol: 62, pan: 30, rev: 35, echo: 20 }), t('hopxuong', 'chord', 'hop-xuong', 'giu', 'c', { vol: 43, rev: 45 })] },
  { id: 'trap', name: 'Trap', spb: 16, bpm: 140, range: [126, 160], swing: 0, minor: true, verse: 'Am Am F E', pre: 'Dm Dm F E', chorus: 'Am F Dm E', tracks: [
    t('trong', 'drum', 'trong-808', 'trap', 'vpcb', { vol: 66, rev: 6 }), t('bass', 'bass', 'bass-808', '808', 'vcb', { vol: 74 }), t('chuong', 'lead', 'chuong-fm', 'toi', 'ivcbo', { vol: 70, rev: 35, echo: 25 }),
    t('piano', 'chord', 'piano', 'giu', 'ipcbo', { vol: 57, rev: 35, tone: 65 }), t('day', 'chord', 'day-bung', 'nhay', 'pc', { vol: 55, rev: 25, pan: 25 }), t('hopxuong', 'chord', 'hop-xuong', 'giu', 'c', { vol: 47, rev: 45 })] },
  { id: 'drill', name: 'Drill', spb: 16, bpm: 142, range: [136, 150], swing: 0, minor: true, verse: 'Am Am F Em', pre: 'F F G E', chorus: 'Am F Dm Em', tracks: [
    t('trong', 'drum', 'trong-808', 'drill', 'vpcb', { vol: 66, rev: 6 }), t('bass', 'bass', 'bass-808', 'drill', 'vcb', { vol: 74 }), t('piano', 'lead', 'piano', 'toi', 'ivcbo', { vol: 74, rev: 35, echo: 15 }),
    t('day', 'chord', 'day', 'giu', 'ipcbo', { vol: 53, rev: 40 }), t('violin', 'lead', 'violin', 'ngan', 'c', { vol: 54, rev: 45 }), t('daybat', 'chord', 'day-bung', 'nhay', 'pc', { vol: 53, pan: 30, rev: 25 })] },
  { id: 'boombap', name: 'Boom bap', spb: 16, bpm: 90, range: [80, 98], swing: 38, minor: true, vinyl: 30, verse: 'Am7 Dm7 Am7 E7', pre: 'Fmaj7 Em7 Dm7 E7', chorus: 'Fmaj7 Em7 Am7 Am7', tracks: [
    t('trong', 'drum', 'trong-lofi', 'boombap', 'vpcb', { vol: 70, rev: 8 }), t('bass', 'bass', 'bass-dung', 'boombap', 'vpcb', { vol: 74, tone: 65 }), t('piano', 'chord', 'piano', 'lofi', 'ivpcbo', { vol: 60, rev: 18, tone: 58 }),
    t('ken', 'chord', 'ken', 'house', 'c', { vol: 47, rev: 20, pan: 20 }), t('sax', 'lead', 'sax', 'dap', 'ivc', { vol: 58, rev: 35, echo: 15, tone: 75 })] },
  { id: 'house', name: 'House, EDM', spb: 16, bpm: 124, range: [118, 130], swing: 10, minor: true, verse: 'Am F C G', pre: 'F G Am Am F G E E', chorus: 'F G Am C F G Am G', tracks: [
    t('trong', 'drum', 'trong-dance', 'house', 'ivpcbo', { vol: 64, rev: 5 }), t('bass', 'bass', 'bass-tong-hop', 'ngoai', 'vc', { vol: 80, duck: 50 }), t('phim', 'chord', 'supersaw', 'house', 'c', { vol: 78, rev: 25, duck: 60 }),
    t('piano', 'chord', 'piano', 'house', 'vp', { vol: 56, rev: 18 }), t('pad', 'chord', 'pad', 'giu', 'ivpcbo', { vol: 53, rev: 35, duck: 70 }), t('lead', 'lead', 'pluck', 'nhun', 'cbo', { vol: 68, rev: 30, echo: 30 })] },
  { id: 'dance', name: 'Chachacha', spb: 16, bpm: 118, range: [108, 128], swing: 0, minor: true, verse: 'Am Dm G C F Dm E7 Am', pre: 'Dm G C E7', chorus: 'Am G F E7 Am G F~E7 Am', tracks: [
    t('trong', 'drum', 'trong-that', 'dance', 'ivpcbo', { vol: 58, rev: 10 }), t('bass', 'bass', 'bass', 'dance', 'ivpcbo', { vol: 70 }), t('organ', 'chord', 'organ', 'dance', 'vpc', { vol: 54, rev: 15, pan: 20 }),
    t('guitar', 'chord', 'guitar-dien', 'ngoai', 'vpcb', { vol: 55, pan: -30, rev: 15 }), t('ken', 'lead', 'accordion', 'nhun', 'ic', { vol: 66, rev: 25 }), t('day', 'chord', 'day', 'giu', 'cb', { vol: 47, rev: 30 })] },
  { id: 'bolero', name: 'Bolero', spb: 16, bpm: 88, range: [76, 104], swing: 0, minor: true, verse: 'Am Am Dm Am G F E7 Am', pre: 'Dm G C E7', chorus: 'Dm G C Am F Dm E7 Am', tracks: [
    t('trong', 'drum', 'trong-choi', 'bolero', 'ivpcbo', { vol: 56, rev: 15 }), t('bass', 'bass', 'bass-dung', 'bolero', 'ivpcbo', { vol: 74 }), t('guitar', 'chord', 'guitar-go', 'bolero', 'ivpcbo', { vol: 72, pan: -20, rev: 18 }),
    t('guitar2', 'lead', 'guitar-go', 'tim', 'icbo', { vol: 74, pan: 25, rev: 30, echo: 12 }), t('phongcam', 'chord', 'accordion', 'giu', 'pc', { vol: 43, rev: 30 }), t('day', 'chord', 'day', 'giu', 'cb', { vol: 47, rev: 40 })] },
  { id: 'slowrock', name: 'Slow rock', spb: 12, bpm: 64, range: [54, 80], swing: 0, minor: false, verse: 'C Am F G', pre: 'F G Em Am', chorus: 'C Em F G C Em F~G C', tracks: [
    t('trong', 'drum', 'trong-that', 'chia3', 'vpcb', { vol: 60, rev: 22 }), t('bass', 'bass', 'bass', 'chia3', 'vpcb', { vol: 70 }), t('piano', 'chord', 'piano', 'chia3', 'ivpcbo', { vol: 66, rev: 25 }),
    t('guitar', 'chord', 'guitar-dien', 'rai12', 'ivcb', { vol: 55, pan: 30, rev: 28 }), t('organ', 'chord', 'organ', 'giu12', 'pc', { vol: 43, rev: 25 }), t('sax', 'lead', 'sax', 'bay12', 'icb', { vol: 62, rev: 38, echo: 12 }, { chorus: 'dap12' })] },
  { id: 'rock', name: 'Rock', spb: 16, bpm: 128, range: [104, 160], swing: 0, minor: true, verse: 'Am F C G', pre: 'Dm F G E', chorus: 'F G Am C F G Am Am', tracks: [
    t('trong', 'drum', 'trong-rock', 'rock', 'vpcb', { vol: 70, rev: 15 }), t('bass', 'bass', 'bass', 'moc8', 'vpcb', { vol: 72 }), t('guitar', 'chord', 'guitar-reo', 'phach', 'cb', { vol: 52, pan: -45, rev: 10 }), t('guitar2', 'chord', 'guitar-bit', 'bit', 'vp', { vol: 60, pan: 45, rev: 10 }),
    t('guitar3', 'chord', 'guitar-dien', 'rai', 'ivo', { vol: 54, rev: 28, echo: 20 }), t('lead', 'lead', 'guitar-reo', 'ngan', 'cb', { vol: 54, pan: 25, rev: 30, echo: 20 })] },
  { id: 'citypop', name: 'City pop', spb: 16, bpm: 108, range: [96, 122], swing: 14, minor: false, verse: 'Fmaj7 Em7 Dm7 Cmaj7', pre: 'Dm7 Em7 Fmaj7 G9', chorus: 'Fmaj7 E7 Am7 Gm7~C9 Fmaj7 E7 Am7 G9', tracks: [
    t('trong', 'drum', 'trong-that', 'funk', 'ivpcb', { vol: 64, rev: 12 }), t('bass', 'bass', 'bass', 'funk', 'ivpcb', { vol: 74 }), t('phim', 'chord', 'dan-dien', 'lech', 'ivpcbo', { vol: 62, rev: 18 }), t('guitar', 'chord', 'guitar-dien', 'funk', 'vpc', { vol: 55, pan: 40, rev: 10 }),
    t('ken', 'chord', 'ken', 'house', 'c', { vol: 49, rev: 20, pan: -25 }), t('day', 'chord', 'day', 'giu', 'pcb', { vol: 47, rev: 30 }), t('sax', 'lead', 'sax', 'dap', 'ico', { vol: 60, rev: 32, echo: 14 }, { intro: 'bay' })] },
  { id: 'dangian', name: 'Dân gian mới', spb: 16, bpm: 84, range: [70, 104], swing: 0, minor: true, verse: 'Am C Dm Am G Em Am Am', pre: 'F G Em Am', chorus: 'F G Am Em F G Am Am', tracks: [
    t('trong', 'drum', 'trong-808', 'pop', 'vpcb', { vol: 60, rev: 15 }), t('bass', 'bass', 'bass-sub', 'ballad', 'vpcb', { vol: 72 }), t('tranh', 'chord', 'dan-tranh', 'rai16', 'ivpcbo', { vol: 60, pan: -20, rev: 32 }), t('sao', 'lead', 'sao', 'dan-ca', 'icbo', { vol: 70, rev: 45, echo: 15 }),
    t('day', 'chord', 'day', 'giu', 'pcb', { vol: 51, rev: 40 }), t('tranh2', 'lead', 'dan-tranh', 'dap', 'v', { vol: 70, pan: 25, rev: 35, echo: 12 }), t('pad', 'chord', 'pad', 'giu', 'ivo', { vol: 45, rev: 35 })] },
];
export const styleOf = (id: string) => STYLES.find(s => s.id === id) ?? STYLES[0];

/** Vòng hợp âm hay dùng để chọn nhanh cho một đoạn. */
export const PROGS: { name: string; minor: boolean; text: string }[] = [
  { name: 'Pop quen tai', minor: false, text: 'C G Am F' }, { name: 'Ngọt, hoài niệm', minor: false, text: 'C Am F G' }, { name: 'Canon', minor: false, text: 'C G Am Em F C F G' }, { name: 'Dâng lên', minor: false, text: 'F G Em Am' }, { name: 'Bass đi xuống', minor: false, text: 'C G/B Am G F C/E Dm7 G' }, { name: 'Mơ màng', minor: false, text: 'Cmaj7 Em7 Fmaj7 Fm' }, { name: 'Jazz nhẹ', minor: false, text: 'Dm9 G9 Cmaj9 Am9' }, { name: 'City pop', minor: false, text: 'Fmaj7 E7 Am7 Gm7~C9' },
  { name: 'Buồn quen tai', minor: true, text: 'Am F C G' }, { name: 'Căng dần', minor: true, text: 'Am G F E7' }, { name: 'Điệp khúc V-pop', minor: true, text: 'F G Em Am' }, { name: 'Tối, lạnh', minor: true, text: 'Am Am F E' }, { name: 'Trữ tình', minor: true, text: 'Am Dm G C F Dm E7 Am' }, { name: 'Lặng', minor: true, text: 'Am Em F C' }, { name: 'R&B', minor: true, text: 'Fmaj7 Em7 Am9 Gm7~C9' }, { name: 'Lưng chừng', minor: true, text: 'Dm Am E7 Am' },
];
