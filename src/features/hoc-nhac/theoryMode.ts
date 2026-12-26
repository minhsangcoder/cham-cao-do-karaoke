// Chế độ đọc của lộ trình nhạc lý, nhớ trên máy.
import { KEYS, useStored } from '../../lib/storage';

export function useTheoryMode() {
  const [m, set] = useStored(KEYS.theoryMode, { brief: false });
  return [m.brief, (brief: boolean) => set({ brief })] as const;
}
