// Trang Luyện thanh: ghép cài đặt, khung vẽ, kết quả và lịch sử. Logic buổi luyện ở useVocalSession.ts.
import { useEffect, useRef, useState } from 'react';
import { newBus, noteName, playNote } from '../../lib/audio';
import { KEYS, useStored, useStoredList } from '../../lib/storage';
import { LUYEN_THANH } from '../../content/huong-dan';
import { burst } from '../../lib/fx';
import { IconPlay } from '../../components/Icons';
import Legend from '../../components/Legend';
import PageHead from '../../components/PageHead';
import { RecordToggle, TakeList } from '../../components/Recorder';
import { buildPlan } from './score';
import { defaultSettings, derive, type VocalSettings } from './settings';
import { drawVocal } from './draw';
import { useVocalSession, type VocalResult } from './useVocalSession';
import SettingsPanel from './SettingsPanel';
import ResultCard from './ResultCard';
import ReviewCard from '../../components/ReviewCard';
import { promptFor, reviewFor } from './review';
import HistoryTable, { type HistItem } from './HistoryTable';
import css from './LuyenThanh.module.css';

/** Nhận xét chi tiết sau buổi luyện. */
function VocalReview({ sum, name }: { sum: VocalResult; name: string }) {
  const rv = reviewFor(sum);
  return <ReviewCard rv={rv} prompt={() => promptFor(sum, name, rv)} />;
}

export default function VocalPage() {
  const [range, setRange] = useStored(KEYS.voice, { v: '48,67' });
  const [settings, setSettings] = useState<VocalSettings>(() => defaultSettings(+range.v.split(',')[0]));
  const cfg = derive(settings, range.v);
  const [sum, setSum] = useState<VocalResult | null>(null);
  const [hist, setHist] = useStoredList<HistItem>(KEYS.vocal);
  const canvas = useRef<HTMLCanvasElement>(null), done = useRef<HTMLParagraphElement>(null);
  const { running, live, err, start, stop } = useVocalSession(canvas, (res, c) => {
    setSum(res); if (res.percent >= 70) setTimeout(() => burst(done.current, 14), 60);
    setHist([{ name: c.v.name, date: new Date().toLocaleDateString('vi-VN'), percent: res.percent, hit: res.hit, total: res.total, avgCents: res.avgCents }, ...hist].slice(0, 50));
  });

  // Khi không hát: vẽ kết quả vừa xong, hoặc xem trước đầu bài theo cài đặt hiện tại.
  useEffect(() => {
    if (running || !canvas.current) return;
    if (sum) drawVocal(canvas.current, sum.plan, -1, [], sum.scores, true, cfg.anyOct);
    else drawVocal(canvas.current, buildPlan(cfg.v, cfg.root, cfg.nReps, cfg.bpm, cfg.descend && !cfg.adapt, cfg.lyrics));
  });

  function preview() {
    const bus = newBus(), beat = 60 / cfg.bpm;
    let t = 0;
    playNote(cfg.root, t, 0.9, bus); t += 2 * beat;
    for (const [s, b] of cfg.v.steps) { playNote(cfg.root + s, t, Math.max(0.3, b * beat), bus); t += b * beat; }
  }

  return (
    <div className="page">
      <PageHead title="Luyện thanh" guide={LUYEN_THANH} />

      <div className="card stack">
        <div className="row between">
          <div><h2>{cfg.v.name}</h2><p className="small muted">Hát “{cfg.lyrics.join(' ')}” · {cfg.adapt ? 'tự điều chỉnh' : `${cfg.nReps} lượt`} từ {noteName(cfg.root)} · {cfg.bpm} BPM</p></div>
          <div className="row">
            <RecordToggle from="luyen-thanh" />
            <button type="button" className="btn-play" aria-label="Nghe mẫu" onClick={preview} disabled={running}><IconPlay /></button>
            {running ? <button type="button" className="btn-outline" onClick={stop}>Dừng</button>
              : <button type="button" className="btn-primary" onClick={() => { setSum(null); start(cfg); }}>Bắt đầu</button>}
          </div>
        </div>
        <canvas ref={canvas} className={`chart ${css.canvas}`} aria-label="Các nốt cần hát và đường cao độ giọng của bạn" />
        <Legend items={[['you', 'Hát đúng'], ['bad', 'Lệch'], ['lineAlt', 'Giọng bạn']]} />
        <p ref={done} key={sum && !running ? 'xong' : 'hat'} className={'msg' + (sum && !running ? ' good' : '')} aria-live="polite">{running ? live : sum ? `Xong! Đạt ${sum.percent}%` : 'Nhớ đeo tai nghe'}</p>
        {err && <p className="error">{err}</p>}
      </div>

      <TakeList from="luyen-thanh" />
      {sum && <ResultCard sum={sum} />}
      {sum && <VocalReview sum={sum} name={cfg.v.name} />}
      <SettingsPanel cfg={cfg} range={range.v} disabled={running} set={p => setSettings(s => ({ ...s, ...p }))} setRange={v => setRange({ v })} />
      <HistoryTable hist={hist} />
    </div>
  );
}
