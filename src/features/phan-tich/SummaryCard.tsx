// Thẻ tóm tắt: tông, nhịp, tầm giọng, độ chuẩn của ca sĩ, và đàn piano sáng các nốt trong tông.
import { noteName, solName } from '../../lib/audio';
import CardHead from '../../components/CardHead';
import Legend from '../../components/Legend';
import Piano from '../../components/Piano';
import type { AnalyzeOutput } from './runAnalyze';
import { singTips, tempoWord, tuningText } from './summary';

export default function SummaryCard({ r }: { r: AnalyzeOutput }) {
  const m = r.melody && !r.guide ? r.melody : null;
  const lit: number[] = [];
  for (let k = 60; k <= 83; k++) if (r.key.scale.includes(k % 12)) lit.push(k);
  const tonic = 60 + r.key.tonic, tips = r.kind === 'karaoke' ? singTips(r) : r.kind === 'ca-si' ? tuningText(r) : [];
  const alt = r.tempo.bpm < 90 ? Math.round(r.tempo.bpm * 2) : r.tempo.bpm > 130 ? Math.round(r.tempo.bpm / 2) : null;
  return (
    <div className="card stack">
      <CardHead title="Tóm tắt" info={`Tông cũng có thể đọc là ${r.altKey.name}, vì hai tông này dùng chung các nốt. Nhịp và tông là ước lượng từ âm thanh, nên nghe lại để kiểm tra.`} />
      <div className="stats">
        <div className="stat key"><b>{r.key.short}</b><span>{r.key.name}</span></div>
        <div className="stat"><b>{r.tempo.bpm} BPM</b><span>{r.kind === 'giong' ? 'gợi ý, ' : ''}{r.tempo.meter ? `${r.tempo.meter}/4, ` : ''}nhịp {tempoWord(r.tempo.bpm)}{alt ? ` (hoặc đếm ${alt})` : ''}</span></div>
        {m && <div className="stat"><b>{noteName(m.low)}–{noteName(m.high)}</b><span>tầm giọng ({solName(m.low)} đến {solName(m.high)})</span></div>}
        {m && r.vsBeat != null && <div className="stat"><b>{Math.abs(r.vsBeat) <= 25 ? 'Đúng tông' : `${r.vsBeat > 0 ? '+' : ''}${r.vsBeat} cent`}</b><span>giọng so với nhạc nền</span></div>}
      </div>
      {tips.length > 0 && <ul className="bullets">{tips.map((s, i) => <li key={i}>{s}</li>)}</ul>}
      <div className="stack tight">
        <h3>Các nốt trong tông {r.key.short}</h3>
        <Piano from={60} to={83} highlight={lit} marks={{ [tonic]: 'ans', [tonic + 12]: 'ans' }} />
        <Legend items={[['soft', 'Nốt trong tông'], ['ring', `Nốt chủ (${solName(tonic)})`]]} />
      </div>
    </div>
  );
}
