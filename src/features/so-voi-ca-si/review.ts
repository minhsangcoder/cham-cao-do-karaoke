// Nhận xét chi tiết cho kết quả So với ca sĩ, viết bằng luật (không cần AI, không tốn phí, chạy trên máy).
import { noteName } from '../../lib/audio';
import { fmt } from '../../lib/time';
import type { CompareResult, NoteResult } from './compare';

export interface Review {
  reliable: boolean;
  verdict: string;        // một câu tổng kết
  warnings: string[];     // vì sao kết quả có thể chưa đúng, và cách sửa
  good: string[];         // điểm tốt
  fix: string[];          // điểm cần sửa
  practice: string[];     // bài tập gợi ý
}

const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
const pct = (a: NoteResult[]) => a.length ? Math.round(100 * a.filter(n => n.hit).length / a.length) : 0;
const sung = (a: NoteResult[]) => a.filter(n => n.cents != null);
const meanC = (a: NoteResult[]) => { const s = sung(a); return s.length ? Math.round(avg(s.map(n => n.cents as number))) : null; };
const dir = (c: number) => c < 0 ? 'non (thấp hơn)' : 'phô (cao hơn)';

/** Kết quả có đáng tin không: căn khớp kém hoặc quá ít nốt thì gần như chắc là so sai chỗ. */
function checkReliable(r: CompareResult, warnings: string[]) {
  const sungShare = r.notes.length ? sung(r.notes).length / r.notes.length : 0;
  let ok = true;
  if (r.match < 0.3) {
    ok = false;
    warnings.push(`Độ khớp khi căn chỉ ${Math.round(r.match * 100)}%, nghĩa là trang chưa tìm được chỗ giọng bạn trùng với giọng ca sĩ. Các con số bên dưới vì vậy chưa nói lên bạn hát đúng hay sai.`);
  }
  if (r.notes.length < 15) {
    ok = false;
    warnings.push(`Chỉ nhận ra ${r.notes.length} nốt của ca sĩ trong đoạn so sánh, quá ít để chấm. Thường là do giọng ca sĩ tách ra còn lẫn nhạc, hoặc đoạn so sánh quá ngắn.`);
  }
  if (ok && sungShare < 0.5) warnings.push(`Bạn chỉ hát trùng ${Math.round(sungShare * 100)}% số nốt của ca sĩ. Có thể bạn bỏ câu, hát lời khác, hoặc micro thu nhỏ quá.`);
  if (!ok) {
    warnings.push(r.lagAuto
      ? 'Cách sửa: điền "Bạn bắt đầu hát ở giây nào của bản ca sĩ" (nghe bản ca sĩ, xem câu đầu bạn hát nằm ở phút:giây nào), rồi so lại.'
      : 'Cách sửa: kiểm tra lại giây bắt đầu đã điền, nghe bản ca sĩ xem câu đầu bạn hát có đúng ở đó không.');
    warnings.push('Nếu vẫn thấp: nghe thử "giọng ca sĩ đã tách" bên trên. Nghe còn nhiều nhạc thì nên dùng bản acapella (chỉ có giọng) hoặc cách "Gốc trừ karaoke". Cũng kiểm tra hai bản có cùng một bài, cùng một phiên bản không.');
  }
  return ok;
}

export function reviewFor(r: CompareResult, off: number): Review {
  const warnings: string[] = [], good: string[] = [], fix: string[] = [], practice: string[] = [];
  const reliable = checkReliable(r, warnings);
  if (!reliable) return { reliable, verdict: 'Kết quả lần này chưa đáng tin, nên so lại trước khi đọc điểm.', warnings, good, fix, practice };

  // Tông
  if (r.shift === 0 && r.octave === 0) good.push('Bạn hát cùng tông với ca sĩ.');
  else {
    const parts = [];
    if (r.shift) parts.push(`${r.shift > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(r.shift)} nửa cung`);
    if (r.octave) parts.push(`${r.octave < 0 ? 'thấp' : 'cao'} hơn ${Math.abs(r.octave)} quãng tám`);
    good.push(`Bạn hát ${parts.join(' và ')} so với ca sĩ. Điểm từng nốt đã tính theo tông của bạn, nên chuyện khác tông không bị trừ điểm.`);
  }

  // Cao độ chung
  if (r.pct >= 85) good.push(`Rất chuẩn: ${r.pct}% nốt khớp với ca sĩ.`);
  else if (r.pct >= 65) good.push(`Khá tốt: ${r.pct}% nốt khớp với ca sĩ, còn vài chỗ cần sửa.`);
  else fix.push(`Mới ${r.pct}% nốt khớp với ca sĩ, nên tập lại theo từng câu.`);
  if (r.meanCents != null && Math.abs(r.meanCents) > 25) {
    fix.push(`Nhìn chung bạn hát ${dir(r.meanCents)} ca sĩ khoảng ${Math.abs(r.meanCents)} cent (100 cent là một phím đàn).`);
    practice.push(r.meanCents < 0 ? 'Hay hát non thường do thiếu hơi hoặc chưa mở khẩu hình. Tập "Hát theo nốt" và giữ hơi đều tới cuối nốt.' : 'Hay hát phô thường do đẩy cổ khi lên cao. Thả lỏng cổ, hát nhẹ hơn ở nốt cao.');
  }

  // Nốt cao và nốt trầm
  const ms = r.notes.map(n => n.midi).sort((a, b) => a - b);
  const loCut = ms[Math.floor(ms.length / 3)], hiCut = ms[Math.floor(ms.length * 2 / 3)];
  const hi = r.notes.filter(n => n.midi >= hiCut), lo = r.notes.filter(n => n.midi <= loCut);
  const hiC = meanC(hi), loC = meanC(lo);
  if (pct(hi) + 15 < pct(lo)) {
    fix.push(`Nốt cao (từ ${noteName(Math.round(hiCut + r.shift + 12 * r.octave))} trở lên) bạn mới đúng ${pct(hi)}%, kém hẳn nốt trầm (${pct(lo)}%)${hiC != null && Math.abs(hiC) > 25 ? `, thường hát ${dir(hiC)}` : ''}.`);
    practice.push('Vào Luyện thanh, chọn mẫu đi lên dần và bật "Tự điều chỉnh" để luyện quanh đúng mấy nốt cao này.');
  } else if (pct(lo) + 15 < pct(hi)) {
    fix.push(`Nốt trầm (từ ${noteName(Math.round(loCut + r.shift + 12 * r.octave))} trở xuống) bạn mới đúng ${pct(lo)}%${loC != null && Math.abs(loC) > 25 ? `, thường hát ${dir(loC)}` : ''}. Nốt trầm cần hơi đầy và giọng thả lỏng.`);
  } else if (pct(hi) >= 70) good.push('Nốt cao và nốt trầm đều vững như nhau.');

  // Nốt dài và nốt ngắn
  const long = r.notes.filter(n => n.t1 - n.t0 >= 0.6), short = r.notes.filter(n => n.t1 - n.t0 < 0.3);
  if (long.length >= 4 && pct(long) + 15 < pct(short)) fix.push(`Nốt ngân dài bạn đúng ${pct(long)}%, thấp hơn nốt ngắn. Giọng hay bị tuột khi ngân, cần giữ hơi đều đến hết nốt.`);
  else if (long.length >= 4 && pct(long) >= 80) good.push('Giữ nốt ngân dài rất vững.');

  // Nhịp
  if (r.lateShare > 0.3) { fix.push(`Khoảng ${Math.round(r.lateShare * 100)}% nốt bạn vào trễ. Lấy hơi trước phách và vào câu dứt khoát hơn.`); practice.push('Nghe lại bản ca sĩ, đếm phách to trước mỗi câu rồi hát cùng.'); }
  else if (r.earlyShare > 0.3) fix.push(`Khoảng ${Math.round(r.earlyShare * 100)}% nốt bạn vào sớm. Đợi đúng phách rồi mới vào.`);
  else if (r.meanTiming != null) good.push('Vào nốt đúng nhịp.');

  // Câu cần tập
  const ranked = r.phrases.filter(p => p.notes >= 3).map(p => ({ p, rate: p.hit / p.notes })).sort((a, b) => a.rate - b.rate);
  const weak = ranked.filter(x => x.rate < 0.6).slice(0, 3);
  if (weak.length) fix.push('Câu nên tập lại: ' + weak.map(x => `${fmt(x.p.t0 + off)} (đúng ${x.p.hit}/${x.p.notes}${x.p.cents != null && Math.abs(x.p.cents) > 25 ? `, ${dir(x.p.cents).split(' ')[0]} ${Math.abs(x.p.cents)} cent` : ''})`).join(', ') + ' trên bản ca sĩ.');
  const best = ranked.slice(-1)[0];
  if (best && best.rate >= 0.85 && ranked.length > 2) good.push(`Câu hay nhất: ${fmt(best.p.t0 + off)}, đúng ${best.p.hit}/${best.p.notes} nốt.`);
  if (weak.length) practice.push('Tập từng câu yếu: nghe ca sĩ hát câu đó 2–3 lần, hát chậm theo, rồi so lại chỉ đoạn đó bằng cách điền giây bắt đầu.');

  const verdict = r.pct >= 85 ? 'Bạn bám giai điệu ca sĩ rất tốt.'
    : r.pct >= 65 ? 'Bạn hát khá sát ca sĩ, sửa vài chỗ bên dưới là ổn.'
      : r.pct >= 40 ? 'Bạn nắm được giai điệu nhưng còn lệch nhiều nốt.'
        : 'Còn lệch khá nhiều so với ca sĩ, nên tập chậm từng câu.';
  return { reliable, verdict, warnings, good, fix, practice };
}

/** Đoạn chữ tóm tắt kết quả để dán vào Claude/ChatGPT xin nhận xét thêm. */
export function promptFor(r: CompareResult, off: number, rv: Review): string {
  const lines = [
    'Mình vừa so giọng hát của mình với ca sĩ bằng web luyện hát. Bạn là giáo viên thanh nhạc, hãy nhận xét bằng tiếng Việt, ngắn gọn, chỉ ra 3 điều cần sửa nhất và bài tập cụ thể.',
    `Độ khớp khi căn: ${Math.round(r.match * 100)}% (dưới 30% là căn chưa đúng). Số nốt so: ${r.notes.length}.`,
    `Nốt đúng: ${r.pct}%. Lệch trung bình: ${r.meanCents ?? '?'} cent. Chênh tông: ${r.shift} nửa cung, ${r.octave} quãng tám. Vào nốt trễ: ${Math.round(r.lateShare * 100)}%, sớm: ${Math.round(r.earlyShare * 100)}%.`,
    'Từng câu (giờ trên bản ca sĩ | nốt đúng | lệch cent | vào nốt ms):',
    ...r.phrases.map(p => `${fmt(p.t0 + off)} | ${p.hit}/${p.notes} | ${p.cents ?? '-'} | ${p.timing ?? '-'}`),
    'Nhận xét tự động của web: ' + [rv.verdict, ...rv.warnings, ...rv.fix].join(' '),
  ];
  return lines.join('\n');
}
