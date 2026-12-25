// Tải về: video đã thay tiếng, M4A, WAV, hoặc riêng giọng đã chỉnh. Xuất xong có thể nghe lại, tải lại, gửi thẳng sang app khác.
import { useEffect, useRef, useState } from 'react';
import CardHead from '../../components/CardHead';
import { IconDownload, IconShare } from '../../components/Icons';
import StepProgress from '../../components/StepProgress';
import { burst } from '../../lib/fx';
import { safeName } from '../../lib/audioFile';
import { exportFile, type Kind, type Made } from './export.ts';
import css from './PhongThu.module.css';
import { useStudio } from './useStudio.ts';

const size = (n: number) => `${(n / 1e6).toFixed(1).replace('.', ',')} MB`, num = (v: number) => (Math.abs(v) < 0.05 ? 0 : v).toFixed(1).replace('-', '−').replace('.', ',');
const asFile = (m: Made) => new File([m.blob], m.name, { type: m.blob.type });

function Row({ m }: { m: Made }) {
  const share = !!navigator.canShare?.({ files: [asFile(m)] });
  return (
    <li className={css.made}>
      <p><b>{m.name}</b><span>{size(m.blob.size)}{m.lufs != null && ` · ${num(m.lufs)} LUFS · đỉnh ${num(m.peak)} dB`}</span></p>
      {m.blob.type.startsWith('video/') ? <video controls playsInline preload="metadata" src={m.url} /> : <audio controls preload="metadata" src={m.url} />}
      <div className="row"><a className="btn btn-outline" href={m.url} download={m.name}><IconDownload />Tải về</a>
        {share && <button type="button" className="btn-outline" onClick={() => { void navigator.share({ files: [asFile(m)] }).catch(() => {}); }}><IconShare />Gửi đi</button>}</div>
    </li>
  );
}

export default function ExportCard() {
  const { st, voice, beat, busy, work } = useStudio(), [name, setName] = useState<string | null>(null), [whole, setWhole] = useState(false), [step, setStep] = useState<{ text: string; p: number } | null>(null), [err, setErr] = useState(''), [made, setMade] = useState<Made[]>([]);
  const list = useRef<HTMLUListElement>(null), all = useRef<Made[]>([]);
  useEffect(() => () => all.current.forEach(m => URL.revokeObjectURL(m.url)), []);
  useEffect(() => { if (!made.length) return; const row = list.current?.firstElementChild; row?.querySelector<HTMLAnchorElement>('a[download]')?.click(); burst(row ?? null); }, [made]); // vừa xuất xong thì bấm hộ nút Tải về; máy nào chặn thì người dùng bấm lại
  if (!voice) return null;
  const title = name ?? `${safeName(beat ? beat.name : voice.name)}-mix`, off = !!step || busy || !!work;

  async function make(kind: Kind) {
    setErr(''); setStep({ text: 'Đang xuất', p: 0 });
    try {
      const m = await exportFile(st, kind, whole, title, (text, p = 0) => setStep({ text, p })); all.current = [m, ...all.current]; setMade(all.current);
    } catch (e) { setErr((e as Error).message || String(e)); }
    setStep(null);
  }
  return (
    <section className="card stack">
      <CardHead title="Tải về" info="M4A nhẹ, mở được ở mọi máy và app dựng video. WAV giữ nguyên chất lượng để làm tiếp trong phần mềm khác. Riêng giọng là giọng đã chỉnh, không có nhạc, dài đúng bằng bản thu nên đặt lại lên nhạc là khớp." />
      <div className={css.exportRow}>
        <div><label htmlFor="pt-ten">Tên file</label><input id="pt-ten" type="text" value={title} onChange={e => setName(e.target.value)} /></div>
        {beat && <div className="seg" role="group" aria-label="Xuất đoạn nào"><button type="button" aria-pressed={!whole} onClick={() => setWhole(false)}>Đoạn có giọng</button><button type="button" aria-pressed={whole} onClick={() => setWhole(true)}>Cả bài nhạc</button></div>}
      </div>
      <div className="row">
        {voice.video && <button type="button" className="btn-primary" disabled={off} onClick={() => void make('video')}><IconDownload />Video đã thay tiếng</button>}
        <button type="button" className={voice.video ? '' : 'btn-primary'} disabled={off} onClick={() => void make('m4a')}><IconDownload />M4A</button>
        <button type="button" disabled={off} onClick={() => void make('wav')}><IconDownload />WAV</button>
        <button type="button" disabled={off} onClick={() => void make('giong')}><IconDownload />Riêng giọng</button>
      </div>
      {step && <StepProgress text={step.text} p={step.p} />}
      {err && <p className="error" role="alert">{err}</p>}
      {made.length > 0 && <ul ref={list} className={css.takes}>{made.map(m => <Row key={m.id} m={m} />)}</ul>}
    </section>
  );
}
