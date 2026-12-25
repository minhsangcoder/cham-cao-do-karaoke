// Chạy kiểm tra tiếng: xuất thử một đoạn Lời và một đoạn Điệp khúc rồi đo. Tự chạy khi beat vừa dựng hoặc vừa sửa xong và không đang phát.
import { useEffect, useState } from 'react';
import { RATE, renderSong } from '../render.ts';
import { setBars, songParts, type Part, type Song } from '../song.ts';
import { usePlaying } from '../store.ts';
import { checks, measure, type Check } from './health.ts';

const done = new WeakMap<Song, Check[]>();
async function part(s: Song, p: Part | undefined) { if (!p) return null; const one = { ...s, order: [p.id] }, cut = p.bars > 4 ? setBars(one, p.id, 4) : one; return measure(await renderSong(cut), RATE); }
/** stop: trả về true thì bỏ dở, để nhường máy cho việc phát nhạc. */
export async function runHealth(s: Song, stop = () => false): Promise<Check[]> {
  const old = done.get(s); if (old) return old; const halt = () => { if (stop()) throw new Error('bỏ dở'); }, parts = songParts(s), last = (kind: string) => parts.findLast(p => p.kind === kind), verse = await part(s, last('verse')); halt(); const chorus = await part(s, last('chorus')), out = checks(verse, chorus ?? (verse ? null : await part(s, parts[0]))); halt(); done.set(s, out); return out;
}
/** null: chưa đo xong lần nào. */
export function useHealth(song: Song): { list: Check[] | null; busy: boolean } {
  const on = usePlaying(), [got, setGot] = useState<{ song: Song; list: Check[] } | null>(null), ready = got?.song === song;
  useEffect(() => { if (on || ready) return; let live = true; const id = setTimeout(() => { runHealth(song, () => !live).then(list => { if (live) setGot({ song, list }); }, () => { /* chưa tải được tiếng nhạc cụ, lần sửa sau đo lại */ }); }, 1200); return () => { live = false; clearTimeout(id); }; }, [song, on, ready]);
  return { list: got?.song.id === song.id ? got.list : null, busy: !ready };
}
