// Nhận xét kết quả Song ca: dùng nhận xét so với ca sĩ có sẵn, thêm phần tông và trùng nốt theo từng khung, đổi lời khuyên cho hợp cách hát cùng lúc.
import { fmt } from '../../lib/time';
import { promptFor, reviewFor } from '../../lib/compareReview';
import type { Review } from '../../lib/review';
import type { Prepared } from './prepare';
import type { DuetResult } from './useDuet';

export function duetReview(o: DuetResult, p: Prepared, keyFree: boolean): Review {
  const rv = reviewFor(o.res, p.start), r = o.res;
  // lời khuyên "điền giây bắt đầu" không hợp với song ca (thời gian đã biết sẵn), thay bằng cách sửa đúng cho song ca
  const warnings = rv.warnings.filter(w => !w.startsWith('Cách sửa') && !w.startsWith('Nếu vẫn thấp'));
  if (!rv.reliable) warnings.push('Cách sửa: đeo tai nghe để micro chỉ thu giọng bạn, để micro gần miệng, hát to rõ và hát đúng lời theo ca sĩ. Nếu dùng cách AI tách giọng, chọn đoạn ca sĩ hát rõ, ít nhạc dày.');
  // câu về tông của nhận xét chung giả định đã chấm theo tông của bạn; ở đây viết lại theo lựa chọn thật
  const good = rv.good.filter(g => !g.startsWith('Bạn hát cùng tông') && !g.includes('so với ca sĩ. Điểm từng nốt')), fix = [...rv.fix];
  const practice = rv.practice.map(x => x.replace('rồi so lại chỉ đoạn đó bằng cách điền giây bắt đầu', 'rồi song ca lại chỉ đoạn đó (điền giây bắt đầu và kết thúc)'));
  if (r.shift || r.octave) {
    const parts = [];
    if (r.shift) parts.push(`${r.shift > 0 ? 'cao' : 'thấp'} hơn ${Math.abs(r.shift)} nửa cung`);
    if (r.octave) parts.push(`${r.octave < 0 ? 'thấp' : 'cao'} hơn ${Math.abs(r.octave)} quãng tám`);
    const msg = `Cả đoạn bạn hát ${parts.join(' và ')} so với ca sĩ.`;
    if (keyFree || !r.shift) good.push(msg + ' Điểm từng nốt đã tính theo tông của bạn nên phần này không bị trừ.');
    else fix.unshift(msg + ' Nếu bạn cố ý hát tông khác, bật ô "Tôi hát khác tông ca sĩ" rồi hát lại để chấm theo tông của bạn.');
  }
  if (p.key && o.userKey) {
    if (p.key.short === o.userKey.short) good.unshift(`Tông bạn hát (${o.userKey.name}) trùng tông ca sĩ.`);
    else fix.unshift(`Tông ca sĩ là ${p.key.name}, phần bạn hát nghe ra ${o.userKey.name}. ${r.shift === 0 ? 'Hai tông này dùng chung nhiều nốt nên có thể chỉ do bạn hát lệch vài nốt.' : 'Nếu bạn cố ý hạ/nâng tông thì không sao, còn không thì bạn đang bị trôi tông.'}`);
  }
  if (o.frames.both) {
    const f = o.frames;
    (f.name >= 70 ? good : fix).push(`Tính theo từng khoảnh khắc cùng hát: ${f.name}% thời gian bạn trùng tên nốt với ca sĩ, ${f.oct}% trùng cả quãng tám.${f.name - f.oct > 30 ? ' Bạn hát đúng nốt nhưng khác quãng tám (thường gặp khi nam hát bài nữ hoặc ngược lại), vậy là bình thường.' : ''}`);
  }
  return { ...rv, warnings, good, fix, practice };
}

export function duetPrompt(o: DuetResult, p: Prepared, rv: Review): string {
  const head = [
    `Mình vừa hát song ca cùng bản ca sĩ (đoạn ${fmt(p.start)} đến ${fmt(p.end)}), web nghe micro và so cùng lúc.`,
    `Tông ca sĩ: ${p.key?.name ?? 'chưa rõ'}. Tông mình hát: ${o.userKey?.name ?? 'chưa rõ'}.`,
    `Theo từng khoảnh khắc cùng hát: trùng tên nốt ${o.frames.name}%, trùng cả quãng tám ${o.frames.oct}%.`,
  ];
  return head.join('\n') + '\n' + promptFor(o.res, p.start, rv);
}
