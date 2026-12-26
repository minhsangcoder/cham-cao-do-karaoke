// Thẻ Nghe lại bản bạn hát: phát file giọng hát, đàn piano / bảng quãng giọng sáng theo nốt bạn đang hát ở giây đó.
import { useCallback, useEffect, useMemo } from 'react';
import type { Analysis } from '../../lib/pitchCore.js';
import { notesUntil, pitchAt } from '../../lib/notes';
import PlaybackNotes from '../../components/PlaybackNotes';

export default function ListenCard({ r, file }: { r: Analysis; file: Blob }) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  const voicesAt = useCallback((t: number) => [{ label: 'Bạn', midi: pitchAt(r.curve, r.curveHop, t) }], [r]);
  const sungAt = useCallback((t: number) => notesUntil(r.curve, r.curveHop, t), [r]);
  return (
    <PlaybackNotes title="Nghe lại và xem nốt bạn hát" src={url} voicesAt={voicesAt} sungAt={sungAt}
      hint={r.mixed ? 'File có cả beat nên đôi khi đàn sáng theo tiếng nhạc thay vì giọng.' : 'Nốt đã chỉnh theo độ lệch dây của beat.'} />
  );
}
