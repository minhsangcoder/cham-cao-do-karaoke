// Trang Chấm bài hát: nhận file giọng hát (+ karaoke), gọi lõi pitchCore để chấm, rồi hiện kết quả.
import { useRef, useState } from 'react';
import { PitchCore, type Analysis } from '../../lib/pitchCore.js';
import { decodeFile } from '../../lib/audio';
import { KEYS, useStoredList } from '../../lib/storage';
import { fmt, parseStart } from '../../lib/time';
import FileDrop from '../../components/FileDrop';
import StepProgress from '../../components/StepProgress';
import { lechText, type HistItem } from './advice';
import { promptFor, reviewFor } from './review';
import ReviewCard from '../../components/ReviewCard';
import PitchChart from './PitchChart';
import ListenCard from './ListenCard';
import PhraseTable from './PhraseTable';
import HistoryTable from './HistoryTable';
import css from './ChamBai.module.css';

interface Result extends Analysis { name: string; date: string }

const STEPS = ['Đọc âm thanh', 'Đo cao độ giọng hát', 'Tìm đoạn bạn hát trên karaoke', 'Đọc hòa âm của beat', 'So tông và chấm từng câu', 'Xong'];

/** Nhận xét chi tiết cho kết quả chấm. */
function ScoreReview({ res }: { res: Result }) {
  const rv = reviewFor(res);
  return <ReviewCard rv={rv} prompt={() => promptFor(res, rv)} />;
}

export default function ScorePage() {
  const [mode, setMode] = useState<1 | 2>(2);
  const [sing, setSing] = useState<File | null>(null);
  const [kar, setKar] = useState<File | null>(null);
  const [start, setStart] = useState('');
  const [song, setSong] = useState('');
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [res, setRes] = useState<Result | null>(null);
  const [resFile, setResFile] = useState<File | null>(null); // file giọng của kết quả đang hiện, để nghe lại
  const [hist, setHist] = useStoredList<HistItem>(KEYS.history);
  const resRef = useRef<HTMLDivElement>(null);

  const step = (text: string, p: number) => setProg({ text, p });
  const stepIdx = prog ? Math.max(0, STEPS.findIndex(s => prog.text.startsWith(s))) : 0;

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const st = mode === 2 ? parseStart(start) : null;
    if (!sing) return setErr('Chọn file giọng hát trước đã.');
    if (mode === 2 && !kar) return setErr('Chọn file karaoke, hoặc chuyển sang "Một video có cả hai".');
    if (Number.isNaN(st)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 2:35.');
    setBusy(true);
    try {
      step('Đọc âm thanh từ file giọng hát', 0);
      const a = await decodeFile(sing, PitchCore.SR, t => step(t, 0));
      let b: Float32Array | null = null;
      if (mode === 2 && kar) { step('Đọc âm thanh từ file karaoke', 0); b = await decodeFile(kar, PitchCore.SR, t => step(t, 0)); }
      const r = await PitchCore.analyze(a, b, st, step);
      const out: Result = { ...r, name: song.trim() || sing.name.replace(/\.[^.]+$/, ''), date: new Date().toLocaleDateString('vi-VN') };
      setRes(out); setResFile(sing);
      setHist([{ name: out.name, date: out.date, lech: out.lech, even: out.even, low: out.low, high: out.high }, ...hist].slice(0, 50));
      setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <div className="page">
      <header className="page-head">
        <h1>Chấm bài hát</h1>
        <p className="muted">Thả video bạn hát và video karaoke vào. Trang đo cao độ, so với tông của beat rồi chấm từng câu. File được xử lý ngay trên máy bạn.</p>
      </header>

      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Số file">
            <button type="button" aria-pressed={mode === 2} onClick={() => setMode(2)}>Giọng và karaoke riêng</button>
            <button type="button" aria-pressed={mode === 1} onClick={() => setMode(1)}>Một video có cả hai</button>
          </div>
          <FileDrop id="fs" label={mode === 2 ? 'Video hoặc file thu giọng bạn hát' : 'Video có cả giọng bạn và tiếng beat'} file={sing} setFile={setSing} />
          {mode === 2 && <FileDrop id="fk" label="Video hoặc file karaoke" file={kar} setFile={setKar} />}
          {mode === 2 && (
            <div>
              <label htmlFor="start">Chữ đầu tiên bạn hát nằm ở phút nào của karaoke?</label>
              <input id="start" type="text" inputMode="decimal" placeholder="ví dụ 2:35" value={start} onChange={e => setStart(e.target.value)} />
              <p className="hint">Nên điền để căn chính xác. Bỏ trống thì trang tự dò, nhưng có thể dò sai chỗ.</p>
            </div>
          )}
          <div>
            <label htmlFor="song">Tên bài</label>
            <input id="song" type="text" placeholder="ví dụ Xa" value={song} onChange={e => setSong(e.target.value)} />
          </div>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang chấm…' : 'Chấm điểm'}</button>
          {prog && busy && <StepProgress text={prog.text} p={prog.p} width={Math.min(100, (stepIdx + Math.min(1, prog.p)) / (STEPS.length - 1) * 100)} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {!res ? (
            <div className="card stack">
              <h2>Kết quả sẽ hiện ở đây</h2>
              <ol className="muted steps">
                <li>Video bạn hát: quay bằng điện thoại, có hay không có tiếng beat đều được.</li>
                <li>Video karaoke: đúng bản bạn đã hát theo.</li>
                <li>Phút bắt đầu: lúc chữ đầu tiên bạn hát bắt đầu chạy màu trên karaoke.</li>
              </ol>
            </div>
          ) : (
            <>
              <div className={css.summary}>
                <p className="small muted">{res.name} · {res.duration} giây hát · {res.mixed ? 'giọng và beat chung file' : `căn ${res.alignHow}, chữ đầu ở ${fmt(res.offset + res.tFirst)}`}</p>
                <h2 className={css.verdict}>{lechText(res.lech)}</h2>
              </div>
              <div className="stats">
                <div className="stat key"><b>{res.lech > 0 ? '+' : ''}{res.lech}</b><span>cent so với beat</span></div>
                <div className="stat"><b>{res.even}%</b><span>nốt giữ đều</span></div>
                <div className="stat"><b>{res.low}–{res.high}</b><span>tầm giọng</span></div>
                <div className="stat"><b>{res.wobble} cent</b><span>độ rung trong nốt</span></div>
              </div>
              <PitchChart r={res} />
              <p className="small muted">{res.mixed ? 'Chế độ một file chỉ dùng tiếng bass của beat làm mốc nên là ước lượng. ' : ''}Đường cam là cao độ giọng bạn, vạch ngang là các nốt theo tông của beat. Karaoke không có giọng mẫu nên đây là so với tông và hợp âm, không so từng nốt với ca sĩ.</p>
            </>
          )}
        </div>
      </div>

      {res && resFile && <ListenCard r={res} file={resFile} />}
      {res && <ScoreReview res={res} />}
      {res && <PhraseTable res={res} />}
      <HistoryTable hist={hist} setHist={setHist} />
    </div>
  );
}
