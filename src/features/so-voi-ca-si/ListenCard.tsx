// Thẻ Nghe lại và so nốt: phát bản bạn hát, đàn sáng hai màu cùng lúc: cam là nốt bạn, xanh là nốt ca sĩ ở cùng chỗ trong bài.
import { useCallback, useEffect, useMemo } from 'react';
import { notesUntil, pitchAt } from '../../lib/notes';
import PlaybackNotes from '../../components/PlaybackNotes';
import { HOP, type CompareOutput } from './runCompare';

export default function ListenCard({ out, file }: { out: CompareOutput; file: File }) {
  const url = useMemo(() => URL.createObjectURL(file), [file]);
  useEffect(() => () => URL.revokeObjectURL(url), [url]);
  const lag = out.res.lag;
  // giây t của bản bạn ứng với giây t + lag của bản ca sĩ (đã căn ở bước so)
  const voicesAt = useCallback((t: number) => [
    { label: 'Bạn', midi: pitchAt(out.user, HOP, t) },
    { label: 'Ca sĩ', midi: pitchAt(out.singer, HOP, t + lag) },
  ], [out, lag]);
  const sungAt = useCallback((t: number) => notesUntil(out.user, HOP, t), [out]);
  const shifted = out.res.shift || out.res.octave;
  return (
    <PlaybackNotes title="Nghe lại và so nốt với ca sĩ" src={url} voicesAt={voicesAt} sungAt={sungAt}
      hint={`Hai phím trùng nhau là bạn hát đúng nốt ca sĩ.${shifted ? ' Bạn hát khác tông ca sĩ nên hai màu thường lệch nhau một khoảng cố định, đó không phải lỗi.' : ''}`} />
  );
}
