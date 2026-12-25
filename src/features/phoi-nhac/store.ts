// Bộ não của mục Phối nhạc: bài đang mở, đoạn đang chọn, hoàn tác, tự lưu trên máy, và trình phát.
// Nằm ngoài React nên chuyển mục rồi quay lại vẫn còn bài đang làm.
import { useEffect, useRef, useSyncExternalStore, type RefObject } from 'react';
import { BEATS } from '../../content/phoi-nhac/beat-mau.ts';
import { KEYS, load, loadList, save } from '../../lib/storage';
import { notesOf } from './arrange.ts';
import { buildSong } from './build.ts';
import { prepare, sweep } from './file-rieng/bank.ts';
import { Player, type Mode } from './player.ts';
import { editLane, newId, partSteps, songParts, type Note, type Part, type Song, type Track } from './song.ts';
import { isReady, load as loadTone, loadSong } from './sounds.ts';

/** at: đoạn đang chọn (vị trí trong thứ tự bài). open: nhạc cụ đang mở bảng sửa. trial: beat mẫu đang nghe thử. pro: chế độ Dân chuyên. rec: đang bật ghi khi chơi tay. metro: gõ nhịp. fitting: đang kéo file riêng cho khớp nhịp. spot: khúc đang nghe thử. guide: đang bật giọng dẫn. */
interface State { pro: boolean; song: Song | null; at: number; open: string | null; mode: Mode; loading: number | null; err: string; trial: string | null; rec: boolean; metro: boolean; fitting: boolean; spot: Spot; guide: boolean; undo: boolean; redo: boolean; list: Song[] }
const MAX = 30, UNDO = 80;

/** Khúc nghe thử của beat mẫu. chuyen: hai ô cuối Chuẩn bị rồi vào Điệp khúc. */
export type Spot = 'loi' | 'diep-khuc' | 'chuyen';

class Store {
  state: State = { pro: load(KEYS.beatMode, { pro: false }).pro, song: null, at: 0, open: null, mode: 'doan', loading: null, err: '', trial: null, rec: false, metro: false, fitting: false, spot: 'diep-khuc', guide: false, undo: false, redo: false, list: loadList<Song>(KEYS.beat).filter(s => s?.v === 1) };
  readonly player = new Player(); private subs = new Set<() => void>(); private past: Song[] = []; private future: Song[] = []; private last = { key: '', t: 0 }; private timer = 0; private turn = 0; private fitTimer = 0;
  subscribe = (f: () => void) => { this.subs.add(f); return () => { this.subs.delete(f); }; };
  get = () => this.state;
  set(c: Partial<State>) { this.state = { ...this.state, ...c, undo: this.past.length > 0, redo: this.future.length > 0 }; this.subs.forEach(f => f()); }

  // Mở, đóng, lưu
  open(song: Song) { this.stop(); this.noGuide(); this.keep(); this.past = []; this.future = []; this.set({ song, at: Math.max(0, song.order.findIndex(id => song.parts.find(p => p.id === id)?.kind === 'chorus')), open: null, trial: null, rec: false, mode: 'doan' }); this.player.set(song, this.state.at); void this.need(); this.fit(0); }
  /** key: tông muốn mở, không có thì tông gốc của beat. */
  openSample(id: string, key?: number) { const b = BEATS.find(x => x.id === id); if (b) this.open({ ...buildSong({ ...b, key: key ?? b.key }), id: newId() }); }
  /** Mở bài vừa dựng và cất luôn vào danh sách của người dùng. */
  create(song: Song) { this.open(song); this.keep(true); }
  close() { this.stop(); this.noGuide(); this.keep(); this.set({ song: null }); void sweep(); }
  remove(id: string) { const list = this.state.list.filter(s => s.id !== id); this.set({ list }); save(KEYS.beat, list); }
  private keep = (always = false) => { clearTimeout(this.timer); const { song, list } = this.state; if (!song || (!always && !this.past.length && !list.some(s => s.id === song.id))) return; const next = [song, ...list.filter(s => s.id !== song.id)].slice(0, MAX); this.set({ list: next }); save(KEYS.beat, next); };

  /** Sửa bài. key: các lần sửa liền nhau cùng key (kéo một thanh trượt) gộp thành một bước hoàn tác. */
  edit(f: (s: Song) => Song, key = '') {
    const { song } = this.state; if (!song) return; const next = f(song); if (next === song) return;
    const now = Date.now(); if (!key || key !== this.last.key || now - this.last.t > 900) { this.past.push(song); if (this.past.length > UNDO) this.past.shift(); } this.last = { key, t: now }; this.future = []; this.put(next);
  }
  private put(song: Song) { const at = Math.min(this.state.at, song.order.length - 1); this.set({ song, at }); this.player.set(song, at); if (!isReady(song)) void this.need(); this.fit(200); clearTimeout(this.timer); this.timer = window.setTimeout(() => this.keep(), 700); }
  undo = () => { const { song } = this.state, s = this.past.pop(); if (s && song) { this.future.push(song); this.last.key = ''; this.put(s); } };
  redo = () => { const { song } = this.state, s = this.future.pop(); if (s && song) { this.past.push(song); this.last.key = ''; this.put(s); } };
  /** Sửa nốt của một nhạc cụ trong đoạn đang chọn. Từ lúc này nốt do người dùng giữ, web không tự dựng lại nữa. */
  notes(t: Track, f: (n: Note[]) => Note[], key = '') { const p = this.part; if (p) this.edit(s => editLane(s, p.id, t.id, { on: true, notes: f(notesOf(s, { ...p, tr: { ...p.tr, [t.id]: { ...(p.tr[t.id] ?? { seed: 0 }), on: true } } }, t)).sort((a, b) => a[0] - b[0]) }), key); }
  get part(): Part | null { const { song, at } = this.state; return song ? songParts(song)[at] ?? null : null; }

  setPro(pro: boolean) { this.set({ pro }); save(KEYS.beatMode, { pro }); }

  // Chơi tay và ghi (PlayPad)
  setMetro(metro: boolean) { this.player.metro = metro; this.set({ metro }); }
  /** Bật ghi thì cho đoạn chạy lặp luôn, chơi lúc nào ghi lúc đó. */
  setRec(rec: boolean) { this.set({ rec }); if (!rec) return; if (this.state.mode !== 'doan') this.setMode('doan'); if (!this.player.playing) void this.play(); }

  /** Bật tắt lớp giọng dẫn khi nghe, bài đang sửa giữ nguyên. */
  async setGuide(f: ((s: Song) => Song) | null) {
    const id = this.state.song?.id; this.set({ guide: !!f }); if (f) try { await loadTone('giong-dan'); } catch { this.set({ guide: false }); return; }
    if (!this.state.song || this.state.song.id !== id || this.state.guide !== !!f) return; this.player.dress = f ?? (s => s); this.player.set(this.state.song, this.state.at);
  }
  private noGuide() { this.player.dress = s => s; if (this.state.guide) this.set({ guide: false }); }

  // Phát
  /** Nghe thử tiếng của một nhạc cụ vừa đổi. Đang phát thì thôi, vì đã nghe được ngay trong bài. */
  async hear(id: string) {
    if (!await this.need() || this.player.playing) return; const { song } = this.state, t = song?.tracks.find(x => x.id === id); if (!song || !t) return;
    const inst = t.inst, notes: [number, Note][] = t.kind === 'drum' ? [0, 4, 1, 4].map((l, i) => [i * 180, [0, 1, l, 0.9]]) : (t.kind === 'bass' ? [36, 43, 48] : [60, 64, 67]).map((m, i) => [i * 220, [0, 4, m + song.key % 12 - (song.key > 6 ? 12 : 0), 0.85]]);
    for (const [ms, n] of notes) setTimeout(() => { const now = this.state.song, x = now?.tracks.find(y => y.id === id); if (now && x?.inst === inst && !this.player.playing) this.player.tap(now, x, n); }, ms);
  }
  private async need(song = this.state.song): Promise<boolean> {
    if (!song || isReady(song)) return !!song; const turn = ++this.turn; this.set({ loading: 0, err: '' });
    try { await loadSong(song, p => { if (turn === this.turn) this.set({ loading: p }); }); if (turn === this.turn) this.set({ loading: null }); return true; } catch (e) { if (turn === this.turn) this.set({ loading: null, err: (e as Error).message || String(e) }); return false; }
  }
  /** Kéo các file riêng cho khớp tốc độ mới, đợi người dùng thôi kéo rồi mới làm. */
  private fit(ms: number) {
    clearTimeout(this.fitTimer); if (!this.state.song?.tracks.some(t => t.clip)) return;
    this.fitTimer = window.setTimeout(() => { const s = this.state.song; if (!s) return; this.set({ fitting: true }); void prepare(s).finally(() => { if (this.state.song !== s) { if (!this.state.song) this.set({ fitting: false }); return; } this.set({ fitting: false }); this.player.set(s, this.state.at); }); }, ms);
  }
  async play() {
    const { song, mode, at } = this.state; if (!song) return; if (this.player.playing) { this.player.stop(); return; }
    if (!await this.need()) return; await prepare(song); if (this.state.song?.id !== song.id) return; this.player.set(this.state.song, this.state.at); const { step, abs } = this.player.place(); this.player.play(mode, mode === 'doan' ? (this.state.at === at ? step : 0) : abs);
  }
  stop() { this.player.stop(); if (this.state.trial) this.set({ trial: null }); }
  setMode(mode: Mode) { const { song, at } = this.state; if (!song) return; const pl = this.player.place(), was = this.player.playing, i = mode === 'doan' && this.player.mode === 'bai' && was ? pl.at : at; this.player.stop(); this.set({ mode, at: i }); this.player.set(song, i); const from = mode === 'doan' ? pl.step : this.startOf(i) + pl.step; if (was) this.player.play(mode, from); else { this.player.mode = mode; this.player.jump(from); } }
  private startOf(i: number) { const s = this.state.song!; return songParts(s).slice(0, i).reduce((n, p) => n + partSteps(s, p), 0); }
  /** Chọn một đoạn. Đang nghe cả bài thì nhảy tới đoạn đó. */
  pick(at: number) { const { song, mode } = this.state; if (!song) return; this.set({ at }); if (mode === 'bai') { this.player.set(song, at); this.player.jump(this.startOf(at)); } else if (this.player.playing) this.player.set(song, at); else { this.player.set(song, at); this.player.jump(0); } }
  /** Nghe thử beat mẫu ở trang chọn. Không nói khúc nào thì bấm lại là dừng. */
  async trial(id: string, key?: number, spot?: Spot) {
    if (!spot && this.state.trial === id && (this.player.playing || this.state.loading != null)) { this.stop(); return; } const where = spot ?? (this.state.trial === id ? this.state.spot : 'diep-khuc');
    this.stop(); const b = BEATS.find(x => x.id === id); if (!b) return; const song = buildSong({ ...b, key: key ?? b.key }); this.set({ trial: id, spot: where });
    if (!await this.need(song) || this.state.trial !== id || this.state.spot !== where || this.player.playing) return;
    const at = song.order.indexOf(where === 'loi' ? 'loi-1' : 'diep-khuc'); this.player.set(song, at); if (where !== 'chuyen') { this.player.play('doan'); return; }
    this.player.play('bai', songParts(song).slice(0, at).reduce((n, p) => n + partSteps(song, p), 0) - 2 * song.spb);
  }
}

let one: Store | null = null;
export const beatStore = () => one ??= new Store();
export function useBeat() { const st = beatStore(); return { st, ...useSyncExternalStore(st.subscribe, st.get) }; }
/** Đang phát hay không. */
export function usePlaying() { const { player } = beatStore(); return useSyncExternalStore(f => player.on(f), () => player.playing); }
/** Vẽ lại canvas mỗi khung hình khi đang phát, khi khung đổi cỡ và khi trang vẽ lại. */
export function useLiveCanvas(ref: RefObject<HTMLCanvasElement | null>, draw: (cv: HTMLCanvasElement) => void) {
  const { player } = beatStore(), last = useRef(draw);
  useEffect(() => { last.current = draw; if (ref.current) draw(ref.current); });
  useEffect(() => { const cv = ref.current; if (!cv) return; const f = () => last.current(cv), ro = new ResizeObserver(f); ro.observe(cv); const off = player.on(f); return () => { ro.disconnect(); off(); }; }, [ref, player]);
}
