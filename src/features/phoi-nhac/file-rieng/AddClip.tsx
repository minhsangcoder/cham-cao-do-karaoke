// Khung thêm file âm thanh của người dùng thành một lớp mới: chọn file trên máy hoặc lấy một bản đã ghi ở mục khác.
import { useState } from 'react';
import FileDrop from '../../../components/FileDrop';
import StepProgress from '../../../components/StepProgress';
import { useAllTakes } from '../../../lib/takes';
import { takeFile } from '../../phong-thu/sound.ts';
import { clock } from '../names';
import { editTrack, newId, type Track } from '../song';
import { useBeat } from '../store';
import { importFile } from './bank.ts';
import { addClip, isLoop } from './clip.ts';

/** t: có thì chọn lại file cho lớp đó thay vì thêm lớp mới. */
export default function AddClip({ t, onDone }: { t?: Track; onDone?: () => void }) {
  const { st } = useBeat(), takes = useAllTakes(), [step, setStep] = useState(''), [err, setErr] = useState('');
  async function take(file: File) {
    const song = st.state.song, part = st.part; if (!song || !part) return; setErr(''); setStep('Đang đọc file');
    try {
      const { clip, kept, cut } = await importFile(file, song.bpm, setStep); if (st.state.song?.id !== song.id) return;
      if (t) st.edit(s => editTrack(s, t.id, { clip: { ...clip, ...(isLoop(t) && clip.mode === 'tieng' ? {} : { mode: t.clip!.mode }) } }));
      else { const id = newId(); st.edit(s => addClip(s, s.parts.some(p => p.id === part.id) ? part.id : s.parts[0].id, clip, id)); st.set({ open: id }); }
      if (!kept) st.set({ err: 'Trình duyệt không cho cất file này. Bạn vẫn dùng được, nhưng đóng trang là mất.' }); else if (cut) st.set({ err: 'File dài hơn 5 phút nên chỉ lấy 5 phút đầu.' }); else st.set({ err: '' }); onDone?.();
    } catch (e) { setErr((e as Error).message || String(e)); }
    setStep('');
  }
  return (
    <div className="stack tight">
      {step ? <StepProgress text={step} p={0.5} /> : <>
        <FileDrop id="pn-file-rieng" label="File âm thanh hoặc video" file={null} setFile={f => { if (f) void take(f); }} />
        {takes.length > 0 && <select aria-label="Lấy từ bản đã ghi" value="" onChange={e => { const x = takes.find(k => k.id === e.target.value); if (x) void take(takeFile(x)); }}><option value="">Lấy từ bản đã ghi</option>{takes.map(x => <option key={x.id} value={x.id}>{clock(x.dur)} · {new Date(x.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}</option>)}</select>}
      </>}
      {err && <p className="error" role="alert">{err}</p>}
    </div>
  );
}
