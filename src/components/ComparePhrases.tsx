// Bảng so từng câu với ca sĩ (So với ca sĩ, Song ca).
import { fmt } from '../lib/time';
import CardHead from './CardHead';
import DevBar from './DevBar';
import { timingText } from '../lib/compare';
import type { CompareResult } from '../lib/compare';

export default function PhraseTable({ r, off, tol }: { r: CompareResult; off: number; tol: number }) {
  return (
    <section className="card stack">
      <CardHead title="Từng câu" info="Câu tách theo chỗ ca sĩ ngắt. Lệch tính bằng cent (100 cent là một phím đàn), âm là thấp hơn ca sĩ." />
      <div className="scroll">
        <table className="rtable">
          <thead><tr><th>Giờ trên bản ca sĩ</th><th>Nốt đúng</th><th>Lệch (cent)</th><th></th><th>Vào nốt</th></tr></thead>
          <tbody>
            {r.phrases.map(p => (
              <tr key={p.t0}>
                <td data-l="Giờ trên bản ca sĩ">{fmt(p.t0 + off)}</td>
                <td data-l="Nốt đúng" className={p.hit / p.notes < 0.6 ? 'bad' : ''}>{p.hit}/{p.notes}</td>
                <td data-l="Lệch (cent)" className={p.cents != null && Math.abs(p.cents) > tol ? 'bad' : ''}>{p.cents == null ? '–' : (p.cents > 0 ? '+' : '') + p.cents}</td>
                <td data-l=""><DevBar cents={p.cents} /></td>
                <td data-l="Vào nốt">{timingText(p.timing)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
