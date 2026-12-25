// Chọn nguyên liệu: giọng (thu ngay, bản đã ghi, hoặc file) và nhạc nền. Chọn xong thì gọn lại thành hai dòng.
import { useState } from 'react';
import FileDrop from '../../components/FileDrop';
import { IconClose, IconMic, IconNotes } from '../../components/Icons';
import More from '../../components/More';
import { useAllTakes } from '../../lib/takes';
import css from './PhongThu.module.css';
import RecordPanel from './RecordPanel';
import { takeFile } from './sound.ts';
import { useStudio } from './useStudio.ts';

const len = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const TABS = [['thu', 'Thu âm'], ['ban-ghi', 'Bản đã ghi'], ['file', 'Chọn file']] as const;

function TakePick({ onDone }: { onDone: () => void }) {
  const takes = useAllTakes(), { st, work } = useStudio();
  if (!takes.length) return <p className="small muted">Chưa có bản ghi nào trên máy này.</p>;
  return (
    <ul className={css.takes}>{takes.map(t => (
      <li key={t.id}><button type="button" className="btn-outline" disabled={!!work} onClick={() => void st.loadVoice(takeFile(t), t.beat).then(onDone)}><b>{len(t.dur)}</b><span>{takeFile(t).name}</span></button></li>
    ))}</ul>
  );
}

function VoiceSlot() {
  const { st, voice, work } = useStudio(), [tab, setTab] = useState<typeof TABS[number][0]>('thu'), [change, setChange] = useState(false), done = () => setChange(false);
  if (voice && !change) return (
    <div className={css.slot}><i><IconMic /></i><p><b>{voice.name}</b><span>{len(voice.dur)} · {voice.ai ? 'đã lọc bằng AI' : voice.info.snr > 35 ? 'thu khá sạch' : voice.info.snr > 25 ? 'hơi ồn' : 'khá ồn'}</span></p>
      <button type="button" className="btn-outline" disabled={!!work} onClick={() => setChange(true)}>Đổi giọng</button></div>
  );
  return (
    <div className="stack">
      <div className="row between"><h2>Giọng hát</h2>{voice && <button type="button" className={css.x} aria-label="Giữ giọng cũ" onClick={done}><IconClose /></button>}</div>
      <div className={`seg ${css.wide}`} role="group" aria-label="Lấy giọng từ đâu">{TABS.map(([id, label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>)}</div>
      {tab === 'thu' ? <RecordPanel onDone={done} /> : tab === 'ban-ghi' ? <TakePick onDone={done} /> : <FileDrop id="pt-giong" label="File giọng hoặc video đang hát" file={null} setFile={f => { if (f) void st.loadVoice(f).then(done); }} />}
    </div>
  );
}

function BeatSlot() {
  const { st, beat, out, work } = useStudio();
  if (!beat) return <div className="stack"><h2>Nhạc nền</h2><FileDrop id="pt-nhac" label="File karaoke hoặc beat (có thể bỏ trống)" file={null} setFile={f => { if (f) void st.loadBeat(f); }} /></div>;
  return (
    <div className="stack tight">
      <div className={css.slot}><i><IconNotes /></i><p><b>{beat.name}</b><span>{len(beat.dur)}{out?.bpm ? ` · ${Math.round(out.bpm)} BPM` : ''}{beat.ai ? ' · đã bỏ giọng ca sĩ' : ''}</span></p>
        <button type="button" className={css.x} disabled={!!work} aria-label="Bỏ nhạc nền" onClick={() => void st.dropBeat()}><IconClose /></button></div>
      {!beat.ai && <More label="Nhạc còn giọng ca sĩ?"><div className="row"><button type="button" className="btn-outline" disabled={!!work} onClick={() => void st.removeSinger()}>Bỏ giọng ca sĩ bằng AI</button><span className="small muted">Tải 180 MB lần đầu, xử lý vài phút</span></div></More>}
    </div>
  );
}

export default function SourceCard() {
  return <section className={`card ${css.source}`}><VoiceSlot /><BeatSlot /></section>;
}
