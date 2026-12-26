// Trang Chấm bài hát: nhận file giọng hát (+ karaoke), gọi lõi pitchCore để chấm, rồi hiện kết quả.
import { useCallback, useRef, useState } from 'react';
import { voicePitch } from '../../lib/f0';
import { PitchCore } from '../../lib/pitchCore.js';
import { decodeFile } from '../../lib/audio';
import { KEYS, loadList, useStoredList } from '../../lib/storage';
import { parseStart } from '../../lib/time';
import { useTakeParam } from '../../lib/useTakeParam';
import { CHAM_BAI } from '../../content/huong-dan';
import EmptyResult from '../../components/EmptyResult';
import FileDrop from '../../components/FileDrop';
import PageHead from '../../components/PageHead';
import StepProgress from '../../components/StepProgress';
import type { HistItem } from './advice';
import { promptFor, reviewFor } from './review';
import ReviewCard from '../../components/ReviewCard';
import { dropResult, openResult, saveResult, type Result } from './saved';
import ScoreSummary, { BriefSummary } from './ScoreSummary';
import ListenCard from './ListenCard';
import PhraseTable from './PhraseTable';
import HistoryTable from './HistoryTable';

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
  const [resFile, setResFile] = useState<Blob | null>(null); // tiếng hát của kết quả đang hiện, để nghe lại
  const [brief, setBrief] = useState<HistItem | null>(null); // bài cũ đang xem lại mà chỉ còn các số trong bảng
  const [shown, setShown] = useState(0); // tăng mỗi lần hiện một kết quả, để số và biểu đồ chạy lại từ đầu
  const [hist, setHist] = useStoredList<HistItem>(KEYS.history);
  const resRef = useRef<HTMLDivElement>(null);

  // Mở từ Hát với YouTube: giọng có sẵn, chỉ còn chọn file karaoke
  useTakeParam(useCallback((f, q) => { setMode(2); setSing(f); setStart(q.get('vao') ?? ''); }, []));

  /** Hiện một kết quả (vừa chấm hoặc mở lại) rồi cuộn tới đó. */
  function show(r: Result | null, audio: Blob | null, old: HistItem | null = null) {
    setRes(r); setResFile(audio); setBrief(old); setShown(n => n + 1);
    setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
  }
  const asked = useRef<HistItem | null>(null); // bài bấm sau cùng, để bài mở chậm hơn không đè lên
  async function reopen(x: HistItem) {
    asked.current = x;
    const old = x.id ? await openResult(x.id) : undefined;
    if (asked.current !== x) return;
    if (old) show(old.res, old.audio ?? null); else show(null, null, x);
  }
  function remove(x: HistItem) {
    if (x.id) void dropResult(x.id);
    setHist(hist.filter(h => h !== x));
  }

  const step = (text: string, p: number) => setProg({ text, p });
  const stepIdx = prog ? Math.max(0, STEPS.findIndex(s => prog.text.startsWith(s))) : 0;

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const st = mode === 2 ? parseStart(start) : null;
    if (!sing) return setErr('Chọn file giọng hát trước đã.');
    if (mode === 2 && !kar) return setErr('Chọn file karaoke, hoặc chuyển sang "Một video có cả hai".');
    if (Number.isNaN(st)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 2:35.');
    setBusy(true); asked.current = null;
    try {
      step('Đọc âm thanh từ file giọng hát', 0);
      const a = await decodeFile(sing, PitchCore.SR, t => step(t, 0));
      let b: Float32Array | null = null;
      if (mode === 2 && kar) { step('Đọc âm thanh từ file karaoke', 0); b = await decodeFile(kar, PitchCore.SR, t => step(t, 0)); }
      const r = await PitchCore.analyze(a, b, st, step, voicePitch);
      const out: Result = { ...r, name: song.trim() || sing.name.replace(/\.[^.]+$/, ''), date: new Date().toLocaleDateString('vi-VN') };
      const id = await saveResult(out, sing, a);
      const all = [{ id, name: out.name, date: out.date, lech: out.lech, even: out.even, low: out.low, high: out.high }, ...loadList<HistItem>(KEYS.history)]; // đọc lại từ máy, vì có thể đã xóa bớt bài trong lúc chờ chấm
      all.slice(50).forEach(x => { if (x.id) void dropResult(x.id); });
      setHist(all.slice(0, 50));
      show(out, sing);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  return (
    <div className="page">
      <PageHead title="Chấm bài hát" guide={CHAM_BAI} />

      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Số file">
            <button type="button" aria-pressed={mode === 2} onClick={() => setMode(2)}>Hai file riêng</button>
            <button type="button" aria-pressed={mode === 1} onClick={() => setMode(1)}>Một video có cả hai</button>
          </div>
          <FileDrop id="fs" label={mode === 2 ? 'Giọng bạn hát' : 'Video có cả giọng và nhạc'} file={sing} setFile={setSing} />
          {mode === 2 && <FileDrop id="fk" label="Karaoke" file={kar} setFile={setKar} />}
          <div className="fields2">
            {mode === 2 && <div>
              <label htmlFor="start">Vào hát ở phút</label>
              <input id="start" type="text" inputMode="decimal" placeholder="ví dụ 2:35" value={start} onChange={e => setStart(e.target.value)} />
            </div>}
            <div>
              <label htmlFor="song">Tên bài</label>
              <input id="song" type="text" placeholder="Lấy theo tên file" value={song} onChange={e => setSong(e.target.value)} />
            </div>
          </div>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang chấm…' : 'Chấm điểm'}</button>
          {prog && busy && <StepProgress text={prog.text} p={prog.p} width={Math.min(100, (stepIdx + Math.min(1, prog.p)) / (STEPS.length - 1) * 100)} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {busy || (!res && !brief) ? <EmptyResult busy={busy} /> : res ? <ScoreSummary key={shown} res={res} /> : brief && <BriefSummary key={shown} item={brief} />}
        </div>
      </div>

      {res && resFile && <ListenCard key={`nghe-${shown}`} r={res} file={resFile} />}
      {res && <ScoreReview res={res} />}
      {res && <PhraseTable res={res} />}
      <HistoryTable hist={hist} busy={busy} onOpen={x => void reopen(x)} onRemove={remove} />
    </div>
  );
}
