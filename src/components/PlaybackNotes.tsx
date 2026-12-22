// Thẻ "Nghe lại và xem nốt": trình phát một file, đàn piano / bảng quãng giọng sáng theo nốt ở đúng giây đang phát.
// Mỗi trang tự cho biết nốt ở giây t là gì (voicesAt, chordAt), thẻ này lo phát và vẽ.
import { useMemo, useRef } from 'react';
import { usePlayhead } from '../lib/usePlayhead';
import LiveNotes, { type LiveVoice } from './LiveNotes';

interface Props {
  title: string;
  src: string;                                   // object URL của file
  voicesAt: (t: number) => LiveVoice[];          // t: giây trong file đang phát
  sungAt?: (t: number) => number[];
  chordAt?: (t: number) => { name: string; notes: number[] } | null;
  keyName?: string | null; tonic?: number | null;
  hint?: string;
}

export default function PlaybackNotes({ title, src, voicesAt, sungAt, chordAt, keyName, tonic, hint }: Props) {
  const audio = useRef<HTMLAudioElement>(null);
  const t = usePlayhead(audio, src);
  const coarse = Math.floor(t * 4) / 4; // danh sách nốt đã hát chỉ cần cập nhật mỗi 1/4 giây
  const sung = useMemo(() => sungAt?.(coarse) ?? [], [sungAt, coarse]);
  return (
    <div className="card stack">
      <div>
        <h2>{title}</h2>
        <p className="small muted">Bấm phát, phím đàn sáng theo nốt ở đúng giây đang nghe. Kéo thanh thời gian để nhảy tới đoạn khác.</p>
      </div>
      <audio ref={audio} controls src={src} className="live-audio" />
      <LiveNotes voices={voicesAt(t)} sung={sung} chord={chordAt?.(t) ?? null} keyName={keyName} tonic={tonic} hint={hint} />
    </div>
  );
}
