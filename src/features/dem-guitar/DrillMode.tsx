// Chế độ Luyện điệu: chọn điệu, tốc độ, vòng hợp âm rồi quạt theo nhịp.
import { useCallback, useMemo, useState } from 'react';
import More from '../../components/More';
import { TakeList } from '../../components/Recorder';
import Slider from '../../components/Slider';
import { LOOPS, STRUMS, strumOf } from '../../content/dem-guitar/dieu';
import { History, Shapes, SoundPrefs } from './Common';
import { addLog, optsOf, type Prefs } from './prefs';
import { drillJob } from './job';
import PatternRow from './PatternRow';
import type { StrumResult } from './result';
import ResultView from './ResultView';
import { readable, shiftName } from './shapes';
import StrumStage from './StrumStage';
import css from './DemGuitar.module.css';

export default function DrillMode({ p, set }: { p: Prefs; set: (x: Partial<Prefs>) => void }) {
  const [res, setRes] = useState<StrumResult | null>(null), [busy, setBusy] = useState(false), [n, setN] = useState(0);
  const st = strumOf(p.strum), own = p.own.trim().split(/[\s,–-]+/).filter(Boolean).map(x => x[0].toUpperCase() + x.slice(1)), bad = own.find(x => !readable(x));
  const loop = (own.length && !bad ? own : p.loop.split(' ')).map(x => shiftName(x)).join(' ');
  const job = useMemo(() => drillJob(st, loop.split(' '), p.bpm, p.bars), [st, loop, p.bpm, p.bars]);
  const change = (x: Partial<Prefs>) => { setRes(null); set(x); };
  const title = `${st.name} · ${loop.replaceAll(' ', ' – ')}`;
  const finish = useCallback((r: StrumResult | null) => { setRes(r); if (r) { addLog({ name: title, bpm: p.bpm, percent: r.percent, chord: r.chordPercent }); setN(v => v + 1); } }, [title, p.bpm]);
  return (
    <>
      <StrumStage title={st.name} sub={`${loop.replaceAll(' ', ' – ')} · ${p.bpm} BPM`} preview={job} make={async () => ({ job, music: null })} opts={optsOf(p)} res={res} onResult={finish} onBusy={setBusy}>
        <PatternRow st={st} />
      </StrumStage>
      {res && <ResultView r={res} st={st} title={title} />}
      <TakeList from="dem-guitar" />
      <fieldset className={`card stack ${css.plain}`} disabled={busy}>
        <div className={css.fields}>
          <div><label htmlFor="g-st">Điệu</label><select id="g-st" value={st.id} onChange={e => change({ strum: e.target.value, bpm: strumOf(e.target.value).bpm })}>{STRUMS.map(s => <option key={s.id} value={s.id}>{s.name}{s.meter === 3 ? ' (3/4)' : ''}</option>)}</select></div>
          <div><label htmlFor="g-loop">Vòng hợp âm</label><select id="g-loop" value={p.loop} onChange={e => change({ loop: e.target.value, own: '' })}>{LOOPS.map(l => <option key={l} value={l}>{l.replaceAll(' ', ' – ')}</option>)}</select></div>
          <Slider label="Tốc độ" value={p.bpm} min={40} max={160} set={v => change({ bpm: v })} def={st.bpm} show={v => `${v} BPM`} />
        </div>
        <More>
          <div className={css.fields}>
            <div><label htmlFor="g-own">Tự nhập hợp âm</label><input id="g-own" type="text" placeholder="ví dụ: C Am F G" value={p.own} onChange={e => change({ own: e.target.value })} />{bad && <p className="hint">Chưa đọc được “{bad}”</p>}</div>
            <div><label htmlFor="g-bars">Số ô nhịp</label><select id="g-bars" value={p.bars} onChange={e => change({ bars: +e.target.value })}>{[4, 8, 16, 32].map(x => <option key={x} value={x}>{x}</option>)}</select></div>
          </div>
          <SoundPrefs p={p} set={set} />
        </More>
      </fieldset>
      <Shapes names={loop.split(' ')} />
      <History key={n} />
    </>
  );
}
