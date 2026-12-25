// Máy phát của bài học Làm beat: mỗi lúc chỉ nghe một đoạn, bấm đoạn khác thì chuyển ngay, đoạn nào cũng lặp tới khi bấm dừng.
import { useSyncExternalStore } from 'react';
import { Player } from '../phoi-nhac/player';
import type { Song } from '../phoi-nhac/song';
import { isReady, loadSong } from '../phoi-nhac/sounds';

interface State { id: string | null; wait: boolean; err: string; bad: string | null } // bad: đoạn bị lỗi khi tải tiếng
class LessonSound {
  state: State = { id: null, wait: false, err: '', bad: null };
  private player: Player | null = null; private subs = new Set<() => void>(); private song: Song | null = null;
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  get = () => this.state;
  private set(c: Partial<State>) { this.state = { ...this.state, ...c }; this.subs.forEach(f => f()); }

  /** Bấm nút nghe: đang nghe đúng đoạn này thì dừng. Mã đoạn là song.id. */
  async toggle(song: Song) {
    const was = this.state.id; this.stop(); if (was === song.id) return;
    this.song = song; this.set({ id: song.id, wait: !isReady(song), err: '', bad: null });
    try { await loadSong(song); } catch (e) { if (this.state.id === song.id) this.set({ id: null, wait: false, err: (e as Error).message || String(e), bad: song.id }); return; }
    if (this.state.id !== song.id) return; // trong lúc tải đã bấm đoạn khác
    const p = this.player ??= new Player(); p.set(this.song, 0); p.play('doan'); this.set({ wait: false });
  }
  /** Sửa đoạn đang nghe mà không ngắt tiếng. */
  update(song: Song) { if (this.state.id !== song.id) return; this.song = song; if (this.player?.playing) this.player.set(song, 0); }
  stop() { this.player?.stop(); if (this.state.id) this.set({ id: null, wait: false }); }
  /** Bước đang phát của đoạn `id`, -1 nếu không phát. */
  step = (id: string) => (this.state.id === id && this.player?.playing ? Math.floor(this.player.place().step) : -1);
  /** Báo mỗi khung hình khi đang phát. */
  onFrame = (f: () => void) => { const p = this.player ??= new Player(), off = p.on(f), off2 = this.subscribe(f); return () => { off(); off2(); }; };
}
export const lessonSound = new LessonSound();
export const useLessonSound = () => useSyncExternalStore(lessonSound.subscribe, lessonSound.get);
export const useStep = (id: string) => useSyncExternalStore(lessonSound.onFrame, () => lessonSound.step(id));
