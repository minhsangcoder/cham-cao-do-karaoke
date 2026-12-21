// Nhận xét chi tiết cho Chấm bài hát, viết bằng luật từ số liệu (không cần AI, chạy trên máy).
import type { Analysis, PhraseRow } from '../../lib/pitchCore.js';
import { AI_ASK, type Review } from '../../lib/review';
import { fmt } from '../../lib/time';
import { rowNote } from './advice';

const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
/** "C#4" -> số MIDI. */
const midiOf = (s: string) => { const m = /^([A-G]#?)(-?\d)$/.exec(s); return m ? NAMES.indexOf(m[1]) + 12 * (+m[2] + 1) : NaN; };
const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const where = (r: PhraseRow, res: Analysis) => fmt(r.t) + (res.mixed ? '' : ' trên karaoke');

function checkReliable(res: Analysis, warnings: string[]) {
  let ok = true;
  if (res.duration < 15) { ok = false; warnings.push(`Bản hát chỉ dài ${res.duration} giây, quá ngắn để chấm chắc chắn. Nên hát ít nhất một đoạn 30 giây.`); }
  if (res.rows.length < 3) { ok = false; warnings.push('Trang chỉ nhận ra rất ít câu hát. Có thể micro thu nhỏ, nhạc nền to át giọng, hoặc tệp không có tiếng hát.'); }
  if (!res.mixed && res.fit < 40) {
    ok = false;
    warnings.push(res.alignHow === 'tự dò'
      ? `Chỉ ${res.fit}% nốt hợp với hợp âm của karaoke ở đoạn trang tự dò, nhiều khả năng trang đặt nhầm chỗ trên karaoke. Hãy điền phút:giây chữ đầu tiên bạn hát trên karaoke rồi chấm lại.`
      : `Chỉ ${res.fit}% nốt hợp với hợp âm của karaoke. Kiểm tra lại mốc phút:giây đã điền và xem có đúng bản karaoke của bài bạn hát (cùng tông) không.`);
  }
  if (Math.abs(res.lech) >= 110) {
    ok = false;
    warnings.push(`Độ lệch ${res.lech} cent chạm giới hạn trang có thể đo (khoảng 120 cent), thường là do dùng nhầm bản karaoke, karaoke đã đổi tông, hoặc đặt nhầm chỗ.`);
  }
  if (res.conf < 0.3) warnings.push('Tông của giọng và tông của beat khớp yếu, nên con số lệch tông chỉ là ước lượng. Kiểm tra lại đúng bản karaoke (cùng tông) đã dùng khi hát.');
  if (res.mixed) warnings.push('Chế độ một tệp có cả giọng và beat chỉ lấy tiếng bass làm mốc, nên kết quả là ước lượng. Thu giọng riêng (đeo tai nghe nghe beat) sẽ chính xác hơn.');
  return ok;
}

export function reviewFor(res: Analysis): Review {
  const warnings: string[] = [], good: string[] = [], fix: string[] = [], practice: string[] = [];
  const reliable = checkReliable(res, warnings);
  if (!reliable) return { reliable, verdict: 'Kết quả lần này chưa đáng tin, nên chấm lại theo hướng dẫn bên dưới.', warnings, good, fix, practice };

  // Tông so với beat
  const a = Math.abs(res.lech);
  if (a <= 15) good.push('Bạn hát đúng tông của beat.');
  else if (a <= 35) fix.push(`Bạn hát hơi ${res.lech < 0 ? 'thấp' : 'cao'} hơn beat ${a} cent (chưa tới nửa phím đàn). Đeo tai nghe để nghe beat rõ hơn.`);
  else {
    const k = Math.round(res.lech / 100);
    fix.push(`Bạn hát ${res.lech < 0 ? 'thấp' : 'cao'} hơn beat ${a} cent${k ? `, gần ${Math.abs(k)} nửa cung` : ''}.`);
    practice.push(k ? `Thử ${k < 0 ? 'hạ' : 'nâng'} tông karaoke ${Math.abs(k)} nấc (${k > 0 ? '+' : ''}${k}) cho vừa giọng, rồi chấm lại.` : 'Nghe kỹ nốt đầu câu trên beat trước khi vào hát.');
  }

  // Tụt hoặc lên dần về cuối bài
  if (res.rows.length >= 6) {
    const n = Math.floor(res.rows.length / 3), first = avg(res.rows.slice(0, n).map(r => r.cents)), last = avg(res.rows.slice(-n).map(r => r.cents));
    if (last - first < -25) { fix.push(`Cao độ tụt dần về cuối bài (cuối bài thấp hơn đầu bài khoảng ${Math.round(first - last)} cent). Thường là do đuối hơi hoặc mệt giọng.`); practice.push('Khởi động giọng 5–10 phút ở mục Luyện thanh trước khi hát, và lấy hơi sâu ở chỗ nghỉ giữa các câu.'); }
    else if (last - first > 25) fix.push(`Càng về cuối bạn càng hát cao lên (khoảng ${Math.round(last - first)} cent). Có thể do hồi hộp hoặc đẩy giọng ở điệp khúc, thả lỏng cổ hơn.`);
    else good.push('Cao độ giữ ổn định từ đầu đến cuối bài, không bị tụt.');
  }

  // Câu lên cao so với phần còn lại
  const top = Math.max(...res.rows.map(r => midiOf(r.hi)).filter(x => !isNaN(x)));
  const high = res.rows.filter(r => midiOf(r.hi) >= top - 2), rest = res.rows.filter(r => midiOf(r.hi) < top - 2);
  if (high.length >= 2 && rest.length >= 2) {
    const d = avg(high.map(r => r.cents)) - avg(rest.map(r => r.cents));
    if (d < -25) { fix.push(`Ở các câu lên cao (tới ${res.high}) bạn hát thấp hơn phần còn lại khoảng ${Math.round(-d)} cent, tức là với chưa tới nốt.`); practice.push(`Vào Luyện thanh, chọn mẫu đi lên và bật "Tự điều chỉnh" để luyện quanh nốt ${res.high}.`); }
    else if (d > 25) fix.push(`Ở các câu lên cao bạn bị phô (cao hơn) khoảng ${Math.round(d)} cent. Đừng đẩy mạnh, hát nhẹ hơn ở nốt cao.`);
  }

  // Giữ nốt, rung, hợp âm
  if (res.even >= 85) good.push(`Giữ nốt rất đều (${res.even}% nốt giữ vững).`);
  else if (res.even < 70) { fix.push(`Mới ${res.even}% nốt giữ được đều, nhiều nốt bị chênh vênh.`); practice.push('Tập "Hát theo nốt": giữ một nốt 4–5 giây cho kim đứng yên, rồi mới hát cả câu.'); }
  if (res.wobble > 60) fix.push(`Giọng rung khá rộng trong mỗi nốt (khoảng ${res.wobble} cent). Rung đẹp thường dưới 50 cent; giữ hơi đều để giọng bớt run.`);
  if (!res.mixed && res.fit >= 70) good.push(`${res.fit}% nốt hợp với hợp âm của beat, bạn bám giai điệu tốt.`);
  else if (!res.mixed && res.fit < 50) fix.push(`Chỉ ${res.fit}% nốt hợp với hợp âm của beat. Có thể có chỗ bạn hát sai giai điệu, nghe lại bản gốc ở các câu bên dưới.`);
  good.push(`Tầm giọng bạn dùng trong bài: ${res.low}–${res.high}.`);

  // Câu tốt nhất và câu cần tập
  const rows = res.rows.filter(r => r.len >= 1);
  const score = (r: PhraseRow) => r.even - Math.abs(r.cents - res.lech) / 2 + (r.fit ?? 50) / 4;
  const sorted = rows.slice().sort((x, y) => score(x) - score(y));
  const weak = sorted.slice(0, 3).filter(r => rowNote(r, res).match(/chênh vênh|sai nốt|tụt|cao hơn/));
  if (weak.length) {
    fix.push('Câu nên tập lại: ' + weak.map(r => `${where(r, res)} (${rowNote(r, res)})`).join('; ') + '.');
    practice.push('Tập riêng từng câu yếu: nghe bản gốc câu đó vài lần, hát chậm, rồi chấm lại đúng đoạn đó.');
  }
  const best = sorted[sorted.length - 1];
  if (best && rows.length > 3 && rowNote(best, res).includes('đều')) good.push(`Câu hay nhất: ${where(best, res)}.`);

  const verdict = a <= 15 && res.even >= 80 ? 'Hát đúng tông và vững, bài này hợp giọng bạn.'
    : a <= 35 && res.even >= 70 ? 'Hát khá ổn, sửa vài chỗ bên dưới là tốt.'
      : a > 35 ? `Bạn đang hát ${res.lech < 0 ? 'thấp' : 'cao'} hơn beat, nên chỉnh tông trước rồi mới sửa từng câu.`
        : 'Nắm được bài nhưng nốt còn chưa vững, cần tập thêm.';
  return { reliable, verdict, warnings, good, fix, practice };
}

/** Đoạn chữ tóm tắt để dán vào Claude/ChatGPT. */
export function promptFor(res: Analysis & { name: string }, rv: Review): string {
  return [
    `Mình vừa chấm bài "${res.name}" bằng web luyện hát (so giọng mình với tông và hợp âm của beat karaoke, không có giọng ca sĩ để so). ` + AI_ASK,
    `Lệch tông so với beat: ${res.lech} cent. Nốt giữ đều: ${res.even}%. Nốt hợp hợp âm: ${res.fit}%. Tầm giọng: ${res.low}–${res.high}. Độ rung trong nốt: ${res.wobble} cent. Dài ${res.duration} giây.`,
    'Từng câu (giờ karaoke | lệch cent | giữ nốt đều | hợp hợp âm | tầm):',
    ...res.rows.map(r => `${fmt(r.t)} | ${r.cents} | ${r.even}% | ${r.fit ?? '-'}% | ${r.lo}-${r.hi}`),
    'Nhận xét tự động của web: ' + [rv.verdict, ...rv.warnings, ...rv.fix].join(' '),
  ].join('\n');
}
