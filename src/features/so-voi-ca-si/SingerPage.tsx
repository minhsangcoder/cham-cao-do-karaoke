// Trang So với ca sĩ: form chọn file, chạy runCompare.ts, hiện kết quả.
import { useEffect, useRef, useState } from 'react';
import { parseStart } from '../../lib/time';
import FileDrop from '../../components/FileDrop';
import StepProgress from '../../components/StepProgress';
import TolSelect from '../../components/TolSelect';
import { runCompare, type CompareOutput, type Src } from './runCompare';
import ResultCard from './ResultCard';
import PhraseTable from '../../components/ComparePhrases';
import ListenCard from './ListenCard';
import ReviewCard from '../../components/ReviewCard';
import { promptFor, reviewFor } from '../../lib/compareReview';
import type { CompareResult } from '../../lib/compare';

const SRC_HELP: Record<Src, string> = {
  ai: 'AI (htdemucs của Meta) tách giọng ca sĩ khỏi nhạc. Lần đầu phải tải mô hình khoảng 180 MB, nên dùng Wi-Fi; sau đó trình duyệt giữ lại. Máy có WebGPU (Chrome, Edge, Safari mới) tách nhanh, máy khác sẽ chậm.',
  acapella: 'Dùng file chỉ có giọng ca sĩ (acapella), chính xác và nhanh nhất.',
  minus: 'Đưa bài gốc và bản karaoke của cùng một bản phối. Trang trừ nhạc đi, phần còn lại là giọng. Chỉ chạy tốt khi hai bản khớp nhau từng mẫu (cùng nguồn).',
};

/** Nhận xét cho kết quả: tính một lần rồi đưa vào thẻ dùng chung. */
function SingerReview({ r, off }: { r: CompareResult; off: number }) {
  const rv = reviewFor(r, off);
  return <ReviewCard rv={rv} prompt={() => promptFor(r, off, rv)} />;
}

export default function SingerPage() {
  const [src, setSrc] = useState<Src>('ai');
  const [orig, setOrig] = useState<File | null>(null);
  const [kar, setKar] = useState<File | null>(null);
  const [mine, setMine] = useState<File | null>(null);
  const [mineMixed, setMineMixed] = useState(false);
  const [start, setStart] = useState('');
  const [tol, setTol] = useState(50);
  const [keyFree, setKeyFree] = useState(true);
  const [busy, setBusy] = useState(false);
  const [prog, setProg] = useState<{ text: string; p: number } | null>(null);
  const [err, setErr] = useState('');
  const [out, setOut] = useState<CompareOutput | null>(null);
  const [outFile, setOutFile] = useState<File | null>(null); // bản bạn hát của kết quả đang hiện
  const resRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => { if (out?.wav) URL.revokeObjectURL(out.wav); }, [out]);

  async function run(e: React.FormEvent) {
    e.preventDefault(); setErr('');
    const st = parseStart(start);
    if (!orig) return setErr(src === 'acapella' ? 'Chọn file giọng ca sĩ.' : 'Chọn file bài gốc của ca sĩ.');
    if (src === 'minus' && !kar) return setErr('Chọn file karaoke của đúng bản phối đó.');
    if (!mine) return setErr('Chọn file bạn hát.');
    if (Number.isNaN(st)) return setErr('Mốc thời gian viết dạng phút:giây, ví dụ 0:32.');
    setBusy(true); setOut(null);
    try {
      setOutFile(mine);
      setOut(await runCompare({ src, orig, kar, mine, mineMixed, start: st, tol, keyFree }, (text, p) => setProg({ text, p })));
      setTimeout(() => resRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  }

  const seg = (v: Src, label: string) => <button type="button" aria-pressed={src === v} onClick={() => setSrc(v)}>{label}</button>;
  return (
    <div className="page">
      <header className="page-head">
        <h1>So với ca sĩ</h1>
        <p className="muted">Đưa bài gốc của ca sĩ và bản bạn hát vào. Trang lấy giọng ca sĩ ra, căn thời gian rồi so từng nốt: bạn cao hay thấp hơn ca sĩ bao nhiêu và vào nốt sớm hay trễ. Mọi thứ chạy ngay trên máy bạn, file không gửi đi đâu.</p>
      </header>
      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Lấy giọng ca sĩ bằng cách nào">
            {seg('ai', 'AI tách giọng')}{seg('acapella', 'Đã có giọng riêng')}{seg('minus', 'Gốc trừ karaoke')}
          </div>
          <p className="small muted">{SRC_HELP[src]}</p>
          <FileDrop id="fo" label={src === 'acapella' ? 'Giọng ca sĩ (acapella)' : 'Bài gốc của ca sĩ (mp3, m4a, mp4...)'} file={orig} setFile={setOrig} />
          {src === 'minus' && <FileDrop id="fk2" label="Bản karaoke cùng bản phối" file={kar} setFile={setKar} />}
          <FileDrop id="fm" label="Bản bạn hát" file={mine} setFile={setMine} />
          <label className="check"><input type="checkbox" checked={mineMixed} onChange={e => setMineMixed(e.target.checked)} />Bản của tôi có lẫn tiếng nhạc, tách giọng tôi bằng AI luôn</label>
          <div>
            <label htmlFor="sst">Bạn bắt đầu hát ở giây nào của bản ca sĩ (không bắt buộc)</label>
            <input id="sst" type="text" inputMode="decimal" placeholder="ví dụ 0:32" value={start} onChange={e => setStart(e.target.value)} />
            <p className="hint">Điền thì căn chính xác hơn, và AI chỉ cần tách đúng đoạn đó nên nhanh hơn nhiều. Bỏ trống thì trang tự dò.</p>
          </div>
          <TolSelect id="stol" value={tol} onChange={setTol} />
          <label className="check"><input type="checkbox" checked={keyFree} onChange={e => setKeyFree(e.target.checked)} />Tôi hát khác tông ca sĩ (đã hạ/nâng tông), chấm theo tông của tôi</label>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang so…' : 'So với ca sĩ'}</button>
          {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {!out ? (
            <div className="card stack">
              <h2>Cách dùng</h2>
              <ol className="muted steps">
                <li>Chọn cách lấy giọng ca sĩ. Có sẵn acapella thì tốt nhất, không thì để AI tách.</li>
                <li>Thả bài gốc và bản bạn hát (video quay bằng điện thoại cũng được).</li>
                <li>Điền giây bạn bắt đầu hát trên bản ca sĩ nếu biết, rồi bấm So với ca sĩ.</li>
              </ol>
            </div>
          ) : <ResultCard out={out} />}
        </div>
      </div>

      {out && outFile && <ListenCard out={out} file={outFile} />}
      {out && <SingerReview r={out.res} off={out.offset} />}
      {out && <PhraseTable r={out.res} off={out.offset} tol={tol} />}
    </div>
  );
}
