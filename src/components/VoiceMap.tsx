// Bản đồ giọng: quãng của từng loại giọng trên cùng một trục phím đàn (C2–C6), kèm quãng của bạn nếu có.
// Bấm một loại giọng để xem chi tiết và thấy vùng đó sáng trên đàn piano (bấm phím để nghe).
import { useEffect, useRef, useState } from 'react';
import { VOICE_TYPES, type VoiceType } from '../content/giong-hat';
import { noteName, solName } from '../lib/audio';
import Piano from './Piano';

const LO = 36, HI = 84; // C2 đến C6
const pos = (m: number) => ((m - LO) / (HI - LO)) * 100;
const span = (a: number, b: number) => ({ left: `${pos(a)}%`, width: `${pos(b) - pos(a)}%` });
const nm = (m: number) => `${noteName(m)} (${solName(m)})`;

export interface UserRange { low: number; high: number; label: string }

interface Props {
  user?: UserRange | null; initial?: string;
  live?: number | null;          // nốt đang hát (số MIDI có phần lẻ): vẽ vạch dọc và sáng các loại giọng chứa nốt đó
  only?: 'nam' | 'nu' | null;     // chỉ hiện loại giọng nam hoặc nữ
  live2?: number | null;         // nốt thứ hai (ví dụ của ca sĩ), vạch màu khác
}

export default function VoiceMap({ user, initial, live, only, live2 }: Props) {
  const [sel, setSel] = useState<VoiceType | null>(VOICE_TYPES.find(v => v.id === initial) ?? null);
  const box = useRef<HTMLDivElement>(null), liveN = live == null ? null : Math.round(live);
  useEffect(() => { // trên điện thoại đàn dài phải cuộn ngang: cuộn tới vùng đang chọn
    const wrap = box.current?.querySelector('.piano-wrap'), target = sel ? (sel.comfLow + sel.comfHigh) / 2 : user ? (user.low + user.high) / 2 : null;
    if (wrap && target != null) wrap.scrollLeft = (pos(target) / 100) * wrap.scrollWidth - wrap.clientWidth / 2;
  }, [sel, user, liveN]);
  const lit: number[] = [];
  if (sel) for (let m = sel.comfLow; m <= sel.comfHigh; m++) lit.push(m);
  const marks: Record<number, 'ans' | 'ok'> = {};
  if (sel) { marks[sel.low] = 'ans'; marks[sel.high] = 'ans'; }
  if (user) { marks[user.low] = 'ok'; marks[user.high] = 'ok'; }
  return (
    <div className="stack" ref={box}>
      <div className="vmap" role="list">
        <div className="vmap-axis" aria-hidden="true">
          {[36, 48, 60, 72, 84].map(m => <span key={m} style={{ left: `${pos(m)}%` }}>{noteName(m)}</span>)}
        </div>
        {user && (
          <div className="vmap-row you" role="listitem">
            <span className="vmap-name">{user.label}</span>
            <span className="vmap-track"><i className="full" style={span(user.low, user.high)} /></span>
          </div>
        )}
        {live != null && live >= LO && live <= HI && <div className="vmap-live" style={{ left: `calc(var(--vmap-name) + (100% - var(--vmap-name) - 8px) * ${pos(live) / 100})` }} aria-hidden="true" />}
        {live2 != null && live2 >= LO && live2 <= HI && <div className="vmap-live alt" style={{ left: `calc(var(--vmap-name) + (100% - var(--vmap-name) - 8px) * ${pos(live2) / 100})` }} aria-hidden="true" />}
        {VOICE_TYPES.filter(v => !only || v.gender === only).map(v => (
          <button key={v.id} type="button" role="listitem" className={'vmap-row' + (sel === v ? ' on' : '') + (live != null && Math.round(live) >= v.low && Math.round(live) <= v.high ? ' hit' : '')} onClick={() => setSel(sel === v ? null : v)} aria-pressed={sel === v}>
            <span className="vmap-name">{v.name}<small>{v.en}</small></span>
            <span className="vmap-track">
              <i className="full" style={span(v.low, v.high)} />
              <i className="comf" style={span(v.comfLow, v.comfHigh)} />
            </span>
          </button>
        ))}
      </div>
      <p className="tiny muted">Thanh nhạt: quãng thường gặp. Thanh đậm: vùng hát thoải mái. {user ? 'Thanh trên cùng là quãng của bạn. ' : ''}Bấm vào một loại giọng để xem chi tiết.</p>
      {sel && (
        <div className="stack tight">
          <h3>{sel.name} ({sel.en})</h3>
          <p className="small">Quãng thường gặp: <b>{nm(sel.low)} đến {nm(sel.high)}</b>. Vùng thoải mái: <b>{nm(sel.comfLow)} đến {nm(sel.comfHigh)}</b>.</p>
          <p className="small muted">{sel.sound} Tiêu biểu: {sel.singers}.</p>
          <p className="small muted"><b>Đệm hợp âm:</b> {sel.accomp}</p>
        </div>
      )}
      <Piano from={LO} to={HI} highlight={live != null ? [Math.round(live)] : lit} marks={marks} labels={live != null ? 'sol' : 'none'} />
      <p className="tiny muted">Trên đàn: phím sáng là vùng thoải mái của loại giọng đang chọn, viền cam là hai đầu quãng{user ? ', phím tô cam là hai đầu quãng của bạn' : ''}. Bấm phím để nghe nốt đó cao cỡ nào.</p>
    </div>
  );
}
