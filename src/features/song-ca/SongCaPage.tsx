// Trang Song ca: chọn bản ca sĩ, chuẩn bị (lấy giọng ca sĩ, đo nốt), rồi hát cùng lúc với file và so nốt, tông với ca sĩ.
import { useEffect, useState } from 'react';
import FileDrop from '../../components/FileDrop';
import StepProgress from '../../components/StepProgress';
import TolSelect from '../../components/TolSelect';
import { parseStart } from '../../lib/time';
import DuetSession from './DuetSession';
import type { Mode } from './DuetLive';
import { prepare, type Prepared, type Src } from './prepare';

const SRC_HELP: Record<Src, string> = {
  ai: 'AI (htdemucs) tách giọng ca sĩ khỏi nhạc để biết ca sĩ hát nốt nào. Lần đầu tải mô hình khoảng 180 MB. Tách khá lâu, nên chọn một đoạn (ví dụ một điệp khúc) thay vì cả bài.',
  acapella: 'File chỉ có giọng ca sĩ (acapella): nhanh và chính xác nhất. Lúc hát bạn sẽ nghe đúng file này.',
};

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
      <header className="page-head">
        <h1>Song ca</h1>
        <p className="muted">Hát cùng lúc với bản ca sĩ. Một bảng hiện nốt và tông của ca sĩ theo giây đang phát, một bảng hiện nốt và tông bạn đang hát vào micro. Hát xong (hoặc bấm Hết bài) trang so xem hai bên trùng nốt, trùng tông bao nhiêu phần trăm và nhận xét chi tiết. Mọi thứ chạy trên máy bạn, không ghi âm gửi đi đâu.</p>
      </header>
      {prep ? (
        <DuetSession p={prep.p} name={prep.name} mode={mode} setMode={setMode} opts={{ tol, keyFree, echo }} onBack={() => setPrep(null)} />
      ) : (
        <div className="grid2">
          <form className="card stack" onSubmit={run}>
            <div className="seg" role="group" aria-label="Cách so sánh">{seg(mode, setMode, 'live', 'Vừa hát vừa so sánh')}{seg(mode, setMode, 'after', 'Hát xong so sánh')}</div>
            <div className="seg" role="group" aria-label="Lấy giọng ca sĩ bằng cách nào">{seg(src, setSrc, 'ai', 'Bản ca sĩ có nhạc')}{seg(src, setSrc, 'acapella', 'Chỉ có giọng ca sĩ')}</div>
            <p className="small muted">{SRC_HELP[src]}</p>
            <FileDrop id="dfile" label={src === 'ai' ? 'Bản ca sĩ hát (mp3, m4a, mp4...)' : 'Giọng ca sĩ (acapella)'} file={file} setFile={setFile} />
            <div className="grid2">
              <div><label htmlFor="dfrom">Hát từ giây</label><input id="dfrom" type="text" inputMode="decimal" placeholder="ví dụ 0:32" value={from} onChange={e => setFrom(e.target.value)} /></div>
              <div><label htmlFor="dto">Đến giây</label><input id="dto" type="text" inputMode="decimal" placeholder="ví dụ 1:10" value={to} onChange={e => setTo(e.target.value)} /></div>
            </div>
            <p className="hint">Không bắt buộc. Bỏ trống là cả bài. Chọn một đoạn thì chuẩn bị nhanh hơn nhiều.</p>
            <TolSelect id="dtol" value={tol} onChange={setTol} />
            <label className="check"><input type="checkbox" checked={keyFree} onChange={e => setKeyFree(e.target.checked)} />Tôi hát khác tông ca sĩ (đã hạ/nâng tông), chấm theo tông của tôi</label>
            <label className="check"><input type="checkbox" checked={echo} onChange={e => setEcho(e.target.checked)} />Tôi không đeo tai nghe (bật lọc tiếng vang của trình duyệt, đo kém chính xác hơn)</label>
            <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang chuẩn bị…' : 'Chuẩn bị bài'}</button>
            {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
            {err && <p className="error">{err}</p>}
          </form>
          <div className="card stack">
            <h2>Cách dùng</h2>
            <ol className="muted steps">
              <li>Chọn cách so: <b>Vừa hát vừa so sánh</b> báo trùng hay lệch ngay lúc hát; <b>Hát xong so sánh</b> để bạn hát tự nhiên, cuối bài mới chấm.</li>
              <li>Thả bản ca sĩ hát vào, chọn đoạn muốn hát rồi bấm Chuẩn bị bài.</li>
              <li>Đeo tai nghe, bấm Bắt đầu hát và hát cùng ca sĩ. Hết đoạn trang tự so, hoặc bấm Hết bài.</li>
            </ol>
            <p className="small muted">Kết quả gồm: phần trăm nốt trùng, phần trăm thời gian trùng tên nốt và trùng cả quãng tám, tông của ca sĩ và tông bạn hát, lệch bao nhiêu cent, vào nốt sớm hay trễ, từng câu và lời nhận xét.</p>
          </div>
        </div>
      )}
    </div>
  );
}
