// Trang Song ca: chọn bản ca sĩ, chuẩn bị (lấy giọng ca sĩ, đo nốt), rồi hát cùng lúc với file và so nốt, tông với ca sĩ.
import { useEffect, useState } from 'react';
import { SONG_CA } from '../../content/huong-dan';
import EmptyResult from '../../components/EmptyResult';
import FileDrop from '../../components/FileDrop';
import More from '../../components/More';
import PageHead from '../../components/PageHead';
import StepProgress from '../../components/StepProgress';
import TolSelect from '../../components/TolSelect';
import { parseStart } from '../../lib/time';
import DuetSession from './DuetSession';
import type { Mode } from './DuetLive';
import { prepare, type Prepared, type Src } from './prepare';

export default function SongCaPage() {
  const [src, setSrc] = useState<Src>('ai');
  const [file, setFile] = useState<File | null>(null);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [mode, setMode] = useState<Mode>('live');
  const [tol, setTol] = useState(50);
  const [keyFree, setKeyFree] = useState(false);
  const [echo, setEcho] = useState(false);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [prep, setPrep] = useState<{ p: Prepared; name: string } | null>(null);

  useEffect(() => () => { if (prep) URL.revokeObjectURL(prep.p.url); }, [prep]);

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const a = parseStart(from), b = parseStart(to);
    if (!file) return setErr('Chọn file bản ca sĩ hát.');
    if (Number.isNaN(a) || Number.isNaN(b)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 0:32.');
    if (a != null && b != null && b - a < 5) return setErr('Đoạn hát nên dài ít nhất 5 giây.');
    setBusy(true);
    try { setPrep({ p: await prepare(src, file, a, b, (text, p) => setProg({ text, p })), name: file.name.replace(/\.[^.]+$/, '') }); }
    catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const seg = <T extends string>(cur: T, set: (v: T) => void, v: T, label: string) => <button type="button" aria-pressed={cur === v} onClick={() => set(v)}>{label}</button>;
  return (
    <div className="page">
      <PageHead title="Song ca" guide={SONG_CA} />
      {prep ? (
        <DuetSession p={prep.p} name={prep.name} mode={mode} setMode={setMode} opts={{ tol, keyFree, echo }} onBack={() => setPrep(null)} />
      ) : (
        <div className="grid2">
          <form className="card stack" onSubmit={run}>
            <div className="seg" role="group" aria-label="Cách so sánh">{seg(mode, setMode, 'live', 'Vừa hát vừa so')}{seg(mode, setMode, 'after', 'Hát xong mới so')}</div>
            <div className="seg" role="group" aria-label="Lấy giọng ca sĩ bằng cách nào">{seg(src, setSrc, 'ai', 'Bản có nhạc')}{seg(src, setSrc, 'acapella', 'Chỉ có giọng')}</div>
            <FileDrop id="dfile" label={src === 'ai' ? 'Bản ca sĩ hát' : 'Giọng ca sĩ (acapella)'} file={file} setFile={setFile} />
            <div className="fields2">
              <div><label htmlFor="dfrom">Hát từ</label><input id="dfrom" type="text" inputMode="decimal" placeholder="đầu bài" value={from} onChange={e => setFrom(e.target.value)} /></div>
              <div><label htmlFor="dto">Đến</label><input id="dto" type="text" inputMode="decimal" placeholder="hết bài" value={to} onChange={e => setTo(e.target.value)} /></div>
            </div>
            <More>
              <TolSelect id="dtol" value={tol} onChange={setTol} />
              <label className="check"><input type="checkbox" checked={keyFree} onChange={e => setKeyFree(e.target.checked)} />Tôi hát khác tông ca sĩ</label>
              <label className="check"><input type="checkbox" checked={echo} onChange={e => setEcho(e.target.checked)} />Tôi không đeo tai nghe</label>
            </More>
            <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang chuẩn bị…' : 'Chuẩn bị bài'}</button>
            {src === 'ai' && !busy && <p className="tiny muted center">Chọn một đoạn ngắn thì nhanh hơn. Lần đầu tải AI khoảng 180 MB.</p>}
            {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
            {err && <p className="error">{err}</p>}
          </form>
          <EmptyResult busy={busy} text="Hai bảng nốt hiện ở đây" />
        </div>
      )}
    </div>
  );
}
