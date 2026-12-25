// Thẻ hướng dẫn từng bước dính ở đáy trang: việc cần làm, đã đúng mấy nốt, làm hộ, và sang bước sau.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { IconClose } from '../../../components/Icons';
import { burst } from '../../../lib/fx';
import { HAND_BEAT_PATH } from '../../hoc-nhac/paths';
import type { Song } from '../song';
import { useBeat } from '../store';
import css from './GuideCard.module.css';
import { apply, isDone, progress, show, stepOf, STEPS } from './steps';

function Card({ song }: { song: Song }) {
  const { st } = useBeat(), box = useRef<HTMLElement>(null), step = stepOf(song.guide)!, i = STEPS.indexOf(step), [have, need] = progress(song, step), done = isDone(song, step), last = i === STEPS.length - 1, was = useRef({ id: step.id, done });
  useEffect(() => { if (was.current.id === step.id && !was.current.done && done && need) burst(box.current); was.current = { id: step.id, done }; }, [step.id, done, need]);
  useEffect(() => { const t = setTimeout(() => document.getElementById(step.at ?? (step.want ? 'pn-luoi' : 'pn-nhac-cu'))?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 60); return () => clearTimeout(t); }, [step]); // cuộn tới đúng chỗ cần bấm
  const go = (k: number) => { const to = STEPS[k]; st.edit(s => ({ ...s, guide: to.id })); show(st, to); };
  return (
    <section ref={box} className={`card ${css.guide}`} aria-label="Hướng dẫn từng bước" data-done={done && need > 0}>
      <div className={css.top}>
        <span className={css.count}>Bước {i + 1}/{STEPS.length}</span><b>{step.title}</b>
        {need > 0 && <span className={css.count} role="status">{done ? 'Đúng rồi' : need > 1 ? `${have}/${need} nốt` : ''}</span>}
        <button type="button" className={css.close} aria-label="Tắt hướng dẫn" onClick={() => st.edit(s => ({ ...s, guide: undefined }))}><IconClose /></button>
      </div>
      <p>{step.how}</p>
      <div className="row">
        {i > 0 && <button type="button" className="btn-outline" onClick={() => go(i - 1)}>Bước trước</button>}
        {!done && <button type="button" className="btn-outline" onClick={() => { st.edit(s => apply(s, step)); show(st, step); }}>Làm hộ tôi</button>}
        <button type="button" className={done ? 'btn-primary' : 'btn-outline'} onClick={() => (last ? st.edit(s => ({ ...s, guide: undefined })) : go(i + 1))}>{last ? 'Xong' : done ? 'Bước tiếp' : 'Bỏ qua'}</button>
        <Link className={css.why} to={`${HAND_BEAT_PATH}/${step.lesson}`}>Vì sao?</Link>
      </div>
    </section>
  );
}

export default function GuideCard() { const { song } = useBeat(); return song && stepOf(song.guide) ? <Card song={song} /> : null; }
