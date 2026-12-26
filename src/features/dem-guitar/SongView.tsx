// Một bài đang mở: capo, điệu nên đệm, 4 bước tập, chỗ tập theo nhạc, bảng hợp âm và thế bấm.
import { useCallback, useMemo, useRef, useState } from 'react';
import { IconCheck } from '../../components/Icons';
import More from '../../components/More';
import { TakeList } from '../../components/Recorder';
import { STEPS, STRUMS, strumOf, type StepId } from '../../content/dem-guitar/dieu';
import { audioCtx } from '../../lib/audio';
import { decodeAudio } from '../../lib/decode';
import { barsOf, suggest, usage, type Chart } from './chart';
import ChordSheet from './ChordSheet';
import { Shapes, SoundPrefs } from './Common';
import { addLog, optsOf, type Prefs } from './prefs';
import { songJob } from './job';
import PatternRow from './PatternRow';
import type { StrumResult } from './result';
import ResultView from './ResultView';
import { patchSong, type Song } from './saved';
import { capoPicks, shiftName } from './shapes';
import { section } from './sound';
import StrumStage from './StrumStage';
import css from './DemGuitar.module.css';

const PASS = 80; // phần trăm đúng để coi như xong một bước

export default function SongView({ s, p, set, onBack }: { s: Song; p: Prefs; set: (x: Partial<Prefs>) => void; onBack: () => void }) {
  const [step, setStep] = useState<StepId>(() => STEPS.find(x => (s.best[x.id] ?? 0) < PASS)?.id ?? 'du');
  const [from, setFrom] = useState(0), [len, setLen] = useState(8), [now, setNow] = useState(-1), [busy, setBusy] = useState(false), [res, setRes] = useState<StrumResult | null>(null);
  const raw = useRef<Promise<AudioBuffer> | null>(null), cut = useRef<{ key: string; buf: AudioBuffer } | null>(null);
  const c = s.chart, { bars, picks, best } = useMemo(() => { const b = barsOf(c); return { bars: b, picks: capoPicks(usage(b)), best: suggest(c) }; }, [c]);
  const st = strumOf(s.strum), start = Math.min(from, Math.max(0, bars.length - 2)), use = useMemo(() => bars.slice(start, start + len), [bars, start, len]);
  const { name, speed } = STEPS.find(x => x.id === step)!, job = useMemo(() => songJob(use, start, st, step, speed, s.capo), [use, start, st, step, speed, s.capo]);

  async function make() {
    const m = job.music!, key = [m.from, m.to, m.speed].join();
    if (!s.audio) return { job, music: null };
    raw.current ??= decodeAudio(new File([s.audio], s.name, { type: s.audio.type }), audioCtx().sampleRate, 2).catch(e => { raw.current = null; throw e; });
    if (cut.current?.key !== key) cut.current = { key, buf: await section(await raw.current, m.from, m.to, m.speed) };
    return { job, music: cut.current.buf };
  }
  const finish = useCallback((r: StrumResult | null) => {
    setRes(r); if (!r) return;
    addLog({ name: `${s.name} · ${name}`, bpm: Math.round(c.bpm * speed), percent: r.percent, chord: r.chordPercent });
    if (r.percent > (s.best[step] ?? 0)) patchSong(s.id, { best: { ...s.best, [step]: r.percent } });
  }, [s, c.bpm, name, speed, step]);
  const reset = (f: () => void) => { setRes(null); f(); };
  const patch = (x: Partial<Song>) => reset(() => patchSong(s.id, x));
  const change = (chart: Chart) => reset(() => { patchSong(s.id, { chart, ...(chart.meter !== c.meter ? { strum: suggest(chart) } : {}) }); });

  return (
    <>
      <section className="card stack">
        <div className="row between">
          <div><h2>{s.name}</h2><p className="small muted">{c.key} · {c.bpm} BPM · nhịp {c.meter}/4</p></div>
          <button type="button" className="btn-outline" disabled={busy} onClick={onBack}>Chọn bài khác</button>
        </div>
        <fieldset className={`stack ${css.plain}`} disabled={busy}>
          <div className={css.capos} role="group" aria-label="Kẹp capo">
            {picks.map((x, i) => (
              <button key={x.capo} type="button" aria-pressed={x.capo === s.capo} onClick={() => patch({ capo: x.capo })}>
                <span>{x.capo ? `Capo ngăn ${x.capo}` : 'Không capo'}{i === 0 && <i className="badge">Dễ nhất</i>}</span><b>{x.names.slice(0, 5).join(' ')}</b><span className="small">{x.barre ? `${x.barre} hợp âm phải chặn` : 'không phải chặn'}</span>
              </button>
            ))}
          </div>
          <div className={css.fields}>
            <div><label htmlFor="g-sst">Điệu</label><select id="g-sst" value={st.id} onChange={e => patch({ strum: e.target.value })}>{STRUMS.filter(x => x.meter === c.meter).map(x => <option key={x.id} value={x.id}>{x.name}{x.id === best ? ' (nên dùng)' : ''}</option>)}</select></div>
            <div><label htmlFor="g-len">Tập mấy ô nhịp</label><select id="g-len" value={len} onChange={e => reset(() => setLen(+e.target.value))}>{[4, 8, 16, 32, 999].map(x => <option key={x} value={x}>{x > 99 ? 'Tới hết bài' : x}</option>)}</select></div>
          </div>
        </fieldset>
        <ol className={css.steps}>
          {STEPS.map((x, i) => { const b = s.best[x.id]; return <li key={x.id}><button type="button" disabled={busy} aria-pressed={x.id === step} onClick={() => reset(() => setStep(x.id))}><span className={css.stepNo}>{b != null && b >= PASS ? <IconCheck /> : i + 1}</span><b>{x.name}</b><span className="small">{b != null ? `tốt nhất ${b}%` : 'chưa tập'}</span></button></li>; })}
        </ol>
        <More><SoundPrefs p={p} set={set} music /></More>
      </section>
      <StrumStage title={name} sub={`Ô ${start + 1} đến ${start + use.length}${speed < 1 ? ` · chậm còn ${speed * 100}%` : ''}`} preview={job} make={make} opts={optsOf(p)} res={res} onResult={finish} onBar={setNow} onBusy={setBusy} headphones>
        {step !== 'doi' && step !== 'phach' && <PatternRow st={st} />}
      </StrumStage>
      {res && <ResultView r={res} st={st} title={`${s.name}, bước ${name}`} />}
      <TakeList from="dem-guitar" />
      <ChordSheet chart={c} bars={bars} capo={s.capo} from={start} len={len} now={now < 0 ? -1 : start + now} busy={busy} pick={i => reset(() => setFrom(i))} change={change} />
      <Shapes names={picks.find(x => x.capo === s.capo)?.names ?? [...new Set(usage(bars).map(u => shiftName(u.name, -s.capo)))]} capo={s.capo} />
    </>
  );
}
