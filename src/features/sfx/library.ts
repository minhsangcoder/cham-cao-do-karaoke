// Thư viện tiếng đã lưu: chỉ lưu thông số (rất nhẹ), khi cần thì tạo lại tiếng để nghe hoặc tải WAV.
// Lưu bằng useStoredList nên tự đồng bộ giữa các máy khi đăng nhập.
import { KEYS, useStoredList } from '../../lib/storage';
import type { SfxParams } from './params';

export interface SavedSfx { id: string; name: string; p: SfxParams }

export function useSfxLibrary() {
  const [list, setList] = useStoredList<SavedSfx>(KEYS.sfx);
  return {
    list,
    add: (name: string, p: SfxParams) => setList([{ id: Date.now().toString(36), name, p }, ...list]),
    remove: (id: string) => setList(list.filter(s => s.id !== id)),
  };
}

export type SfxLibrary = ReturnType<typeof useSfxLibrary>;
