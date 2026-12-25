// Ghi âm giọng hát, dùng ở mọi mục có bật micro: công tắc Ghi âm (đặt cạnh nút bật micro) và danh sách bản ghi của mục.
import { useEffect, useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router-dom';
import { arm, CAN_RECORD, useRecorder } from '../lib/recorder';
import { removeTake, useTakes, type Take } from '../lib/takes';
import CardHead from './CardHead';
import { IconDownload, IconMixer, IconNotes, IconTrash } from './Icons';
import css from './Recorder.module.css';

const two = (n: number) => String(n).padStart(2, '0');
const len = (s: number) => `${Math.floor(s / 60)}:${two(Math.floor(s % 60))}`; // phút:giây

/** Đồng hồ đếm giây đang ghi. */
export function RecordClock({ since, held }: { since: number; held: number }) {
  const [now, setNow] = useState(since);
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(id); }, []);
  return <span className={css.clock}><i aria-hidden="true" />{len(Math.max(0, (held || now) - since) / 1000)}</span>;
}

export function RecordToggle({ from }: { from: string }) {
  const r = useRecorder(), on = r.armed === from;
  useEffect(() => () => arm(null), []); // rời trang thì tắt, sang mục khác không tự ghi
  if (!CAN_RECORD) return null;
  return (
    <>
      <label className={`check ${css.toggle}`}><input type="checkbox" checked={on} onChange={e => arm(e.target.checked ? from : null)} />Ghi âm{on && r.since > 0 && <RecordClock since={r.since} held={r.held} />}</label>
      {on && r.err && <p className="error">{r.err}</p>}
    </>
  );
}

const EXT: Record<string, string> = { 'audio/mp4': 'm4a', 'audio/webm': 'webm', 'audio/ogg': 'ogg', 'audio/wav': 'wav' };
function fileName({ from, t, blob }: Take) {
  const d = new Date(t);
  return `ghi-am-${from}-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}-${two(d.getHours())}${two(d.getMinutes())}${two(d.getSeconds())}.${EXT[blob.type] ?? 'webm'}`;
}
/** File vừa ghi thường thiếu độ dài nên thanh tua không chạy: nhảy tới cuối một lần để trình duyệt tự tính. */
function fixLength(e: SyntheticEvent<HTMLAudioElement>) {
  const a = e.currentTarget; if (a.duration !== Infinity) return;
  a.addEventListener('durationchange', () => { a.currentTime = 0; }, { once: true });
  a.currentTime = 1e7;
}

function Row({ take }: { take: Take }) {
  const [sure, setSure] = useState(false); // bấm Xóa lần đầu chỉ hỏi lại, vì xóa là mất hẳn
  const [err, setErr] = useState(false);
  useEffect(() => { if (!sure) return; const id = setTimeout(() => setSure(false), 3000); return () => clearTimeout(id); }, [sure]);
  const when = new Date(take.t).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'numeric' });
  return (
    <li className={css.row}>
      <span className="small"><b>{len(take.dur)}</b> <span className="muted">{when}</span></span>
      <audio controls preload="metadata" src={take.url} onLoadedMetadata={fixLength} aria-label={`Bản ghi lúc ${when}`} />
      <div className={css.acts}>
        <a className="btn btn-outline" href={take.url} download={fileName(take)}><IconDownload />Tải về</a>
        <Link className="btn btn-outline" to={`/phong-thu?ban=${take.id}`}><IconMixer />Chỉnh giọng</Link>
        <Link className="btn btn-outline" to={`/phoi-nhac?giong=${take.id}`}><IconNotes />Phối beat</Link>
        <button type="button" className={`btn-outline ${sure ? 'danger' : ''}`} aria-label={sure ? 'Bấm lần nữa để xóa hẳn' : 'Xóa bản ghi'}
          onClick={async () => { if (!sure) setSure(true); else setErr(!await removeTake(take.id)); }}><IconTrash />{sure && 'Xóa hẳn?'}</button>
      </div>
      {err && <p className="error">Chưa xóa được, thử lại nhé.</p>}
    </li>
  );
}

const FIRST = 3; // số bản hiện sẵn, còn lại bấm mới mở
export function TakeList({ from }: { from: string }) {
  const takes = useTakes(from), [all, setAll] = useState(false);
  if (!takes.length) return null;
  return (
    <section className="card stack">
      <CardHead title="Bản ghi âm" info="Bản ghi chỉ nằm trên máy này, không gửi đi đâu. Xóa dữ liệu trình duyệt hoặc gỡ app là mất, nên hãy tải về bản bạn muốn giữ." />
      <ul className={css.list}>{(all ? takes : takes.slice(0, FIRST)).map(t => <Row key={t.id} take={t} />)}</ul>
      {!all && takes.length > FIRST && <div className="row"><button type="button" className="btn-outline" onClick={() => setAll(true)}>Xem thêm {takes.length - FIRST} bản</button></div>}
    </section>
  );
}
