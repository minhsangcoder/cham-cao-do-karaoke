// Trang So với ca sĩ: form chọn file, chạy runCompare.ts, hiện kết quả.
import { useCallback, useEffect, useRef, useState } from 'react';
import { parseStart } from '../../lib/time';
import { useTakeParam } from '../../lib/useTakeParam';
import { CA_SI } from '../../content/huong-dan';
import EmptyResult from '../../components/EmptyResult';
import FileDrop from '../../components/FileDrop';
import More from '../../components/More';
import SepSize from '../../components/SepSize';
import PageHead from '../../components/PageHead';
import StepProgress from '../../components/StepProgress';
import TolSelect from '../../components/TolSelect';
import { runCompare, type CompareOutput, type Src } from './runCompare';
import ResultCard from './ResultCard';
import PhraseTable from '../../components/ComparePhrases';
import ListenCard from './ListenCard';
import ReviewCard from '../../components/ReviewCard';
import { promptFor, reviewFor } from '../../lib/compareReview';
import type { CompareResult } from '../../lib/compare';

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

  useTakeParam(useCallback(f => setMine(f), [])); // mở từ Hát với YouTube: có sẵn bản bạn hát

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
      <PageHead title="So với ca sĩ" guide={CA_SI} />
      <div className="grid2">
        <form className="card stack" onSubmit={run}>
          <div className="seg" role="group" aria-label="Lấy giọng ca sĩ bằng cách nào">
            {seg('ai', 'AI tách giọng')}{seg('acapella', 'Acapella')}{seg('minus', 'Trừ karaoke')}
          </div>
          <FileDrop id="fo" label={src === 'acapella' ? 'Giọng ca sĩ (acapella)' : 'Bài gốc của ca sĩ'} file={orig} setFile={setOrig} />
          {src === 'minus' && <FileDrop id="fk2" label="Karaoke cùng bản phối" file={kar} setFile={setKar} />}
          <FileDrop id="fm" label="Bản bạn hát" file={mine} setFile={setMine} />
          <div>
            <label htmlFor="sst">Vào hát ở phút nào của bản ca sĩ</label>
            <input id="sst" type="text" inputMode="decimal" placeholder="Trống là tự dò, ví dụ 0:32" value={start} onChange={e => setStart(e.target.value)} />
          </div>
          <More>
            <TolSelect id="stol" value={tol} onChange={setTol} />
            <label className="check"><input type="checkbox" checked={keyFree} onChange={e => setKeyFree(e.target.checked)} />Tôi hát khác tông ca sĩ</label>
            <label className="check"><input type="checkbox" checked={mineMixed} onChange={e => setMineMixed(e.target.checked)} />Bản của tôi có lẫn nhạc</label>
          </More>
          <button className="btn-primary" type="submit" disabled={busy}>{busy ? 'Đang so…' : 'So với ca sĩ'}</button>
          {src === 'ai' && !busy && <p className="center"><SepSize /></p>}
          {prog && busy && <StepProgress text={prog.text} p={prog.p} />}
          {err && <p className="error">{err}</p>}
        </form>

        <div ref={resRef} className="stack" aria-live="polite">
          {out ? <ResultCard out={out} /> : <EmptyResult busy={busy} />}
        </div>
      </div>

      {out && outFile && <ListenCard out={out} file={outFile} />}
      {out && <SingerReview r={out.res} off={out.offset} />}
      {out && <PhraseTable r={out.res} off={out.offset} tol={tol} />}
    </div>
  );
}
