// Thẻ Xem nốt theo bài: đàn piano / bảng quãng giọng sáng theo giây đang phát ở trình nghe phía trên.
// Có giai điệu thì phím cam là nốt đang hát; luôn kèm nốt của hợp âm đang vang (phím nhạt).
import LiveNotes from '../../components/LiveNotes';
import { voicing } from './chords';
import { noteAt } from './draw';
import type { AnalyzeOutput } from './runAnalyze';

export default function LiveCard({ r, t }: { r: AnalyzeOutput; t: number }) {
  const who = r.kind === 'giong' ? 'Bạn' : r.guide ? 'Đàn dẫn' : 'Ca sĩ';
  const n = r.melody ? noteAt(r.melody.notes, t) : null;
  const c = r.chords.find(x => x.t0 <= t && t < x.t1) ?? null;
  return (
    <div className="card stack">
      <h2>Xem nốt theo bài</h2>
      <LiveNotes voices={r.melody ? [{ label: who, midi: n?.midi ?? null }] : []}
        chord={c ? { name: c.name, notes: voicing(c) } : null} keyName={r.key.name} tonic={r.key.tonic}
        hint={r.melody ? '' : 'Karaoke không có giọng: đàn sáng nốt của hợp âm, không phải nốt phải hát.'} />
    </div>
  );
}
