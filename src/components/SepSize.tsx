// Dòng báo AI tách giọng nặng bao nhiêu, kèm nút đổi giữa bản kỹ và bản nhanh (lib/tach/choice.ts).
import { KEYS, useStored } from '../lib/storage';
import { BIG, canBest, SMALL } from '../lib/tach/choice';

/** all: cần cả trống, bass nên bản kỹ phải tải thêm bản nhanh. */
export default function SepSize({ all }: { all?: boolean }) {
  const [c, set] = useStored(KEYS.sep, { fast: false }), can = canBest(), best = can && !c.fast, mb = best ? BIG + (all ? SMALL : 0) : SMALL;
  return (
    <span className="small muted">Lần đầu tải AI khoảng {mb} MB, nên dùng Wi-Fi.{can && <> <button type="button" className="link" onClick={() => set({ fast: best })}>{best ? `Dùng bản nhẹ ${SMALL} MB` : 'Dùng bản tách sạch hơn'}</button></>}</span>
  );
}
