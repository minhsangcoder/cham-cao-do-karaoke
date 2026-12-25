// Trang Hát với YouTube: dán link, video hiện suốt lúc hát, web chỉ ghi âm và đo giọng từ micro. Hát xong thì nghe lại, tải về, chỉnh giọng hoặc chấm kỹ.
import { useState, type FormEvent } from 'react';
import EmptyResult from '../../components/EmptyResult';
import PageHead from '../../components/PageHead';
import { TakeList } from '../../components/Recorder';
import { YOUTUBE } from '../../content/huong-dan';
import { parseLink, searchUrl, type YtLink } from './link';
import SingStage from './SingStage';
import css from './Youtube.module.css';

export default function YoutubePage() {
  const [text, setText] = useState('');
  const [video, setVideo] = useState<YtLink | null>(null);
  const link = parseLink(text), song = text.trim(), isUrl = /^\S+\.\S+\/|^https?:/i.test(song); // không phải link thì coi là tên bài để tìm

  function open(e: FormEvent) {
    e.preventDefault();
    if (link) setVideo(link);
    else if (song && !isUrl) window.open(searchUrl(song), '_blank', 'noopener');
  }

  return (
    <div className="page">
      <PageHead title="Hát với YouTube" guide={YOUTUBE} />
      {video
        ? <SingStage key={`${video.id}-${video.at}`} video={video} onBack={() => { setVideo(null); setText(''); }} />
        : (
          <>
            <form className="card stack" onSubmit={open}>
              <div>
                <label htmlFor="ylink">Link YouTube hoặc tên bài</label>
                <div className={css.open}>
                  <input id="ylink" type="text" autoComplete="off" placeholder="Dán link, hoặc gõ tên bài để tìm" value={text} onChange={e => setText(e.target.value)} />
                  <button type="submit" className="btn-primary" disabled={!song || (!link && isUrl)}>{song && !link && !isUrl ? 'Tìm trên YouTube' : 'Mở video'}</button>
                </div>
              </div>
              {!link && isUrl && <p className="error">Đây chưa phải link một video YouTube.</p>}
            </form>
            <EmptyResult text="Video hiện ở đây" />
          </>
        )}
      <TakeList from="youtube" />
    </div>
  );
}
