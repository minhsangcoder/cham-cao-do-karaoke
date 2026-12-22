// Bảng chấm từng câu của bài vừa chấm, có nút chép kết quả.
import { useState } from 'react';
import type { Analysis } from '../../lib/pitchCore.js';
import { fmt } from '../../lib/time';
import CardHead from '../../components/CardHead';
import DevBar from '../../components/DevBar';
import { resultText, rowNote } from './advice';

export default function PhraseTable({ res }: { res: Analysis & { name: string } }) {
  const [copied, setCopied] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(resultText(res)); setCopied('Đã chép'); } catch { setCopied('Không chép được'); }
    setTimeout(() => setCopied(''), 1800);
  }
  return (
    <section className="card stack">
      <CardHead title="Chấm từng câu" info="Mỗi dòng là một câu, tách theo chỗ bạn ngắt hơi. Thanh lệch: giữa là đúng tông, trái là thấp, phải là cao (đầy thanh là 100 cent, tức một phím đàn).">
        <button type="button" className="btn-outline" onClick={copy}>{copied || 'Chép kết quả'}</button>
      </CardHead>
      <div className="scroll">
        <table className="rtable">
          <thead><tr><th>Giờ karaoke</th><th>Giây trong video</th><th>Lệch (cent)</th><th></th><th>Giữ nốt đều</th><th>Hợp hợp âm</th><th>Tầm nốt</th><th>Nhận xét</th></tr></thead>
          <tbody>
            {res.rows.map(x => (
              <tr key={x.ts}>
                <td data-l="Giờ karaoke">{fmt(x.t)}</td><td data-l="Giây trong video">{x.ts.toFixed(1)}s</td>
                <td data-l="Lệch (cent)" className={Math.abs(x.cents) > 35 ? 'bad' : ''}>{x.cents > 0 ? '+' : ''}{x.cents}</td>
                <td data-l=""><DevBar cents={x.cents} /></td>
                <td data-l="Giữ nốt đều">{x.even}%</td><td data-l="Hợp hợp âm">{x.fit == null ? '–' : x.fit + '%'}</td>
                <td data-l="Tầm nốt">{x.lo}–{x.hi}</td><td data-l="Nhận xét">{rowNote(x, res)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
