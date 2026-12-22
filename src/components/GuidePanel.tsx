// Nội dung ngăn kéo Hướng dẫn: mục này làm gì, các bước, giải thích lựa chọn và con số, mẹo.
import type { Guide } from '../content/huong-dan/types';
import Sheet from './Sheet';
import css from './GuidePanel.module.css';

export default function GuidePanel({ guide, title, open, onClose }: { guide: Guide; title: string; open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <div className={css.guide}>
        <p className={css.intro}>{guide.intro}</p>
        <section>
          <h3>Cách dùng</h3>
          <ol className={css.steps}>{guide.steps.map(s => <li key={s}><span>{s}</span></li>)}</ol>
        </section>
        {guide.groups?.map(g => (
          <section key={g.title}>
            <h3>{g.title}</h3>
            <dl className={css.terms}>{g.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </section>
        ))}
        {guide.tips && <section><h3>Lưu ý</h3><ul className={css.tips}>{guide.tips.map(t => <li key={t}>{t}</li>)}</ul></section>}
      </div>
    </Sheet>
  );
}
