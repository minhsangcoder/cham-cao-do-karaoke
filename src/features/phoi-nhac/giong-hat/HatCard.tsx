// Thẻ "Hát rồi tự phối beat" ở trang chọn: chọn thể loại, rồi thu, lấy bản đã ghi hoặc chọn file. Xong là mở luôn beat vừa dựng.
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CardHead from '../../../components/CardHead';
import FileDrop from '../../../components/FileDrop';
import { IconMic, IconStop } from '../../../components/Icons';
import More from '../../../components/More';
import Slider from '../../../components/Slider';
import StepProgress from '../../../components/StepProgress';
import { STYLES } from '../../../content/phoi-nhac/the-loai';
import { MIC_ERROR } from '../../../lib/mic';
import type { Step } from '../../../lib/separate';
import { useAllTakes } from '../../../lib/takes';
import { startRecording, type Session } from '../../phong-thu/record.ts';
import { clock } from '../names';
import { useBeat } from '../store';
import { clickTrack } from './click.ts';
import type { Fix } from './derive.ts';
import css from './Hat.module.css';
import { beatFromFile, beatFromTake, makeBeat } from './singer.ts';

const TABS = [['thu', 'Thu âm'], ['ban-ghi', 'Bản đã ghi'], ['file', 'Chọn file']] as const, MAX = 300;
type Run = (f: (step: Step) => Promise<void>) => Promise<void>;

/** click: tốc độ gõ nhịp trong tai nghe, null là hát tự do. */
function Record({ style, click, run }: { style: string; click: number | null; run: Run }) {
  const { st } = useBeat(), [on, setOn] = useState(false), [err, setErr] = useState(''), [t, setT] = useState(0), ses = useRef<Session | null>(null), busy = useRef(false), bar = useRef<HTMLElement>(null);
  useEffect(() => () => { ses.current?.cancel(); ses.current = null; busy.current = true; }, []); // rời trang giữa chừng thì tắt micro
  useEffect(() => { busy.current = false; }, []);
  useEffect(() => {
    if (!on) return; let id = 0; const f = () => { const s = ses.current; if (!s) return; const now = s.time(); setT(Math.floor(now)); if (bar.current) bar.current.style.width = Math.min(100, s.level() ** 0.6 * 100) + '%'; if (now > MAX) { stop(); return; } id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f); return () => cancelAnimationFrame(id);
  });
  function stop() {
    const s = ses.current; if (!s) return; ses.current = null; setOn(false); const r = s.stop(); if (r.x.length < 5 * r.sr) { setErr('Hát ít nhất 5 giây nhé, càng dài thì đoán nhịp càng đúng.'); return; }
    const fix: Fix | undefined = click ? { click: { bpm: click, at: -r.at }, bpm: click, shift: 0 } : undefined; void run(step => makeBeat({ x: r.x, sr: r.sr, fix }, style, step));
  }
  async function start() {
    if (busy.current) return; busy.current = true; setErr(''); setT(0); st.stop();
    try { const s = await startRecording(click ? clickTrack(click, MAX) : null, 0, stop); if (busy.current) { ses.current = s; setOn(true); } } catch { setErr(MIC_ERROR); } busy.current = false;
  }
  return (
    <div className="stack tight">
      <div className={css.rec}><button type="button" className="btn-play" data-on={on} aria-label={on ? 'Dừng thu' : 'Bắt đầu hát'} onClick={() => (on ? stop() : void start())}>{on ? <IconStop /> : <IconMic />}</button><p><b>{on ? clock(t) : 'Bấm rồi hát'}</b><span>{on ? 'Hát xong thì bấm dừng' : click ? `Đeo tai nghe, gõ nhịp ${click} BPM` : 'Không cần nhạc nền'}</span></p></div>
      {on && <div className="bar" aria-hidden="true"><i ref={bar} /></div>}
      {err && <p className="error" role="alert">{err}</p>}
    </div>
  );
}

export default function HatCard() {
  const takes = useAllTakes(), [q, setQ] = useSearchParams(), want = q.get('giong'), [tab, setTab] = useState<typeof TABS[number][0]>('thu'), [style, setStyle] = useState('ballad'), [picked, setPicked] = useState<string | null>(null), [ai, setAi] = useState(false), [metro, setMetro] = useState(false), [bpm, setBpm] = useState(90);
  const [step, setStep] = useState<{ text: string; p: number } | null>(null), [err, setErr] = useState('');
  const box = useRef<HTMLElement>(null), [came, setCame] = useState<string | null>(null);
  if (want && want !== came) { setCame(want); setTab('ban-ghi'); setPicked(want); } // bấm Phối beat ở một bản ghi
  useEffect(() => { if (came) box.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, [came]);
  const run: Run = async f => { setErr(''); setStep({ text: 'Đang chuẩn bị', p: 0 }); try { await f((text, p) => setStep({ text, p })); } catch (e) { setErr((e as Error).message || String(e)); } setStep(null); };
  const fromTake = (id: string) => { if (want) setQ({}, { replace: true }); void run(s => beatFromTake(id, style, s)); };
  return (
    <section ref={box} className="card stack">
      <CardHead title="Hát rồi tự phối beat" info="Bạn hát không cần nhạc, web nghe ra nốt, tông, tốc độ rồi phối beat theo thể loại bạn chọn. Hát đều nhịp và rõ chữ thì đoán đúng hơn. Đoán lệch thì sửa ngay ở thẻ Bản hát của bạn sau khi dựng xong. Mọi việc làm trên máy này, giọng không gửi đi đâu." />
      <div className={css.chips} role="group" aria-label="Thể loại">{STYLES.map(x => <button key={x.id} type="button" disabled={!!step} aria-pressed={x.id === style} onClick={() => setStyle(x.id)}>{x.name}</button>)}</div>
      {step ? <StepProgress text={step.text} p={step.p} /> : <>
        <div className={`seg ${css.tabs}`} role="group" aria-label="Lấy giọng từ đâu">{TABS.map(([id, label]) => <button key={id} type="button" aria-pressed={tab === id} onClick={() => setTab(id)}>{label}</button>)}</div>
        {tab === 'thu' && <><Record style={style} click={metro ? bpm : null} run={run} /><More><div className={css.metro}><label className="check"><input type="checkbox" checked={metro} onChange={e => setMetro(e.target.checked)} />Gõ nhịp trong tai nghe</label>{metro && <Slider label="Tốc độ" value={bpm} set={setBpm} min={50} max={170} show={v => `${v} BPM`} />}</div></More></>}
        {tab === 'ban-ghi' && (takes.length ? <><ul className={css.takes}>{takes.map(t => <li key={t.id}><button type="button" className="btn-outline" aria-pressed={picked === t.id} onClick={() => setPicked(t.id)}><b>{clock(t.dur)}</b><span>{new Date(t.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' })}</span></button></li>)}</ul>
          <div><button type="button" className="btn-primary" disabled={!takes.some(t => t.id === picked)} onClick={() => fromTake(picked!)}>Phối beat</button></div></> : <p className="small muted">Chưa có bản ghi nào trên máy này.</p>)}
        {tab === 'file' && <><FileDrop id="pn-giong" label="File hoặc video đang hát" file={null} setFile={f => { if (f) void run(s => beatFromFile(f, style, ai, s)); }} /><label className="check"><input type="checkbox" checked={ai} onChange={e => setAi(e.target.checked)} />File có nhạc nền{ai && <span className="small muted">AI tách giọng, tải 180 MB lần đầu</span>}</label></>}
      </>}
      {err && <p className="error" role="alert">{err}</p>}
    </section>
  );
}
