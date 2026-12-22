// Khung xem nốt trực tiếp dùng chung (Khám phá giọng, Chấm bài hát, So với ca sĩ, Phân tích bài hát, Song ca):
// chọn xem bằng đàn piano C2–C7 hoặc bảng quãng giọng; phím sáng theo nốt đang hát (tối đa 2 giọng, 2 màu) và nốt hợp âm.
import { useEffect, useRef, useState } from 'react';
import { noteName, solName } from '../lib/audio';
import Piano from './Piano';
import VoiceMap from './VoiceMap';

const LO = 36, HI = 96; // C2 đến C7
type Labels = 'sol' | 'abc' | 'both' | 'none';

export interface LiveVoice { label: string; midi: number | null }
interface Props {
  voices: LiveVoice[];                 // giọng thứ nhất màu cam, giọng thứ hai màu xanh
  sung?: number[];                     // các nốt đã hát (sáng nhạt)
  chord?: { name: string; notes: number[] } | null; // hợp âm đang vang (sáng nhạt, ghi rõ là nốt hợp âm)
  keyName?: string | null;             // tên tông, hiện khi bật "Hiện tông"
  tonic?: number | null;               // nốt chủ 0..11 (viền trên đàn)
  only?: 'nam' | 'nu' | null;
  hint?: string;
  range?: { low: number; high: number } | null;   // quãng đã hát, vẽ thành thanh trên bảng quãng giọng
  alt?: boolean;                       // chỉ một giọng mà muốn vẽ màu xanh (ví dụ bảng của ca sĩ trong Song ca)
}

export default function LiveNotes({ voices, sung = [], chord, keyName, tonic, only, hint, range, alt }: Props) {
  const [view, setView] = useState<'piano' | 'map'>('piano');
  const [labels, setLabels] = useState<Labels>('both');
  const [showKey, setShowKey] = useState(true);
  const box = useRef<HTMLDivElement>(null);
  const v0 = voices[0]?.midi == null ? null : Math.round(voices[0].midi), v1 = voices[1]?.midi == null ? null : Math.round(voices[1].midi);
  const [a, b] = alt ? [v1, v0] : [v0, v1]; // a: phím cam, b: phím xanh
  const focus = a ?? b ?? (chord?.notes[0] ?? null);
  useEffect(() => { // cuộn ngang để phím đang sáng nằm giữa khung
    const wrap = box.current?.querySelector('.piano-wrap');
    if (wrap && focus != null && view === 'piano') wrap.scrollLeft = ((focus - LO) / (HI - LO)) * wrap.scrollWidth - wrap.clientWidth / 2;
  }, [focus, view]);
  const nm = (m: number) => (labels === 'abc' ? noteName(m) : labels === 'sol' ? solName(m) : `${solName(m)} ${noteName(m)}`);
  const marks: Record<number, 'ok' | 'alt' | 'ans'> = {};
  if (showKey && tonic != null) for (let m = LO; m <= HI; m++) if (m % 12 === tonic) marks[m] = 'ans';
  if (b != null) marks[b] = 'alt';
  if (a != null) marks[a] = 'ok';
  const lit = [...sung, ...(chord?.notes ?? [])];
  return (
    <div className="stack" ref={box}>
      <div className="seg" role="group" aria-label="Cách hiển thị">
        <button type="button" aria-pressed={view === 'piano'} onClick={() => setView('piano')}>Đàn piano</button>
        <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')}>Bảng quãng giọng</button>
      </div>
      <div className="live-opts">
        <label className="check">Tên nốt
          <select value={labels} onChange={e => setLabels(e.target.value as Labels)}>
            <option value="both">Đô Rê Mi + C D E</option><option value="sol">Đô Rê Mi</option><option value="abc">C D E</option><option value="none">Ẩn</option>
          </select>
        </label>
        {keyName !== undefined && <label className="check"><input type="checkbox" checked={showKey} onChange={e => setShowKey(e.target.checked)} />Hiện tông</label>}
      </div>
      <p className="live-now">
        {voices.map((v, i) => <span key={v.label} className={(i > 0) !== !!alt ? 'b' : 'a'}>{v.label}: <b>{v.midi == null ? '–' : nm(Math.round(v.midi))}</b></span>)}
        {chord && <span>Hợp âm: <b>{chord.name}</b></span>}
        {showKey && keyName !== undefined && <span className="muted">Tông: {keyName ? <b>{keyName}</b> : 'chưa đoán được'}</span>}
      </p>
      {view === 'piano'
        ? <div className="live-piano"><Piano from={LO} to={HI} highlight={lit} marks={marks} labels={labels} /></div>
        : <VoiceMap live={a} live2={b} only={only} user={range ? { ...range, label: 'Đã hát' } : null} />}
      <p className="tiny muted">
        {voices.length > 1 ? `Cam: ${voices[0].label.toLowerCase()}. Xanh: ${voices[1].label.toLowerCase()}. ` : voices.length ? `Phím ${alt ? 'xanh' : 'cam'}: nốt đang hát. ` : ''}
        {chord ? 'Phím nhạt: nốt của hợp âm đang vang. ' : sung.length ? 'Phím nhạt: các nốt đã hát. ' : ''}
        {showKey && tonic != null ? 'Viền cam: nốt chủ của tông. ' : ''}{hint}
      </p>
    </div>
  );
}
