// Mọi thứ người dùng chỉnh được trong Phòng thu, và cách đổi từ thanh trượt ra thông số bàn mix (dsp/chain.ts).
import type { Chain } from './dsp/chain.ts';
import type { Tone } from './dsp/tone.ts';

export type Room = 'phong' | 'tam' | 'sanh';
export interface Clean { on: boolean; noise: number; click: number; breath: number }
/** tonic -1: tự dò tông. off: các nốt (0–11) người dùng tắt, không cho kéo về. flat, speed null: đi theo Độ mạnh. */
export interface Tune { on: boolean; amount: number; flat: number | null; speed: number | null; tonic: number; minor: boolean; off: number[] }
export interface Mix {
  on: boolean; voice: number; beat: number; auto: boolean; warm: number; bright: number; comp: number; deess: number;
  reverb: number; room: Room; echo: number; beats: number; double: number; duck: number; drive: number; radio: boolean;
}
export interface Master { on: boolean; loud: number; tilt: number; glue: number; width: number }
export interface Settings { style: string; clean: Clean; tune: Tune; mix: Mix; master: Master }

export const DEFAULTS: Settings = {
  style: 'tu-nhien',
  clean: { on: true, noise: 50, click: 40, breath: 40 },
  tune: { on: true, amount: 40, flat: null, speed: null, tonic: -1, minor: false, off: [] },
  mix: { on: true, voice: 0, beat: 0, auto: true, warm: 0, bright: 10, comp: 40, deess: 40, reverb: 22, room: 'phong', echo: 0, beats: 0.5, double: 0, duck: 30, drive: 0, radio: false },
  master: { on: true, loud: -14, tilt: 0, glue: 30, width: 50 },
};

const ROOMS: Record<Room, { room: number; pre: number; damp: number; gain: number }> = {
  phong: { room: 0.7, pre: 8, damp: 0.45, gain: 1 },
  tam: { room: 1.5, pre: 24, damp: 0.25, gain: 0.8 },
  sanh: { room: 2.8, pre: 38, damp: 0.6, gain: 0.7 },
};
const lin = (db: number) => Math.pow(10, db / 20);

/** Số đo của bản nhạc và kết quả cân độ to (worker tính), cần để dựng bàn mix. */
export interface Levels { voice: number; raw: number; beat: number; level: number; out: number }
export const FLAT_LEVELS: Levels = { voice: 1, raw: 1, beat: 1, level: 1, out: 1 };
const BEAT_UNDER = -1.5; // nhạc nhỏ hơn giọng một chút khi cả hai thanh âm lượng để 0

export function toChain(s: Settings, tone: Tone, bpm: number | null, lv: Levels, view: { raw: boolean; solo: boolean }): Chain {
  const m = s.mix, on = m.on, M = s.master, k = on && m.auto ? 1 : 0, r = ROOMS[m.room], beatSec = 60 / (bpm ?? 90);
  return {
    bypass: view.raw ? 1 : 0, solo: view.solo ? 1 : 0,
    rawGain: lv.raw * lin(m.voice), voiceGain: lv.voice,
    hp: on ? (m.radio ? 420 : 85) : 40, lp: on && m.radio ? 3300 : 20000,
    body: k * tone.body + (on ? m.warm / 100 * 5 : 0), mud: k * tone.mud + (on ? -1 + m.warm / 100 * 1.5 : 0),
    pres: k * tone.pres + (on ? m.bright / 100 * 4 : 0), air: k * tone.air + (on ? m.bright / 100 * 6 : 0),
    deess: on ? m.deess / 100 * 14 : 0, comp: on ? m.comp / 100 : 0, drive: on ? m.drive / 100 * 0.8 : 0, double: on ? m.double / 100 : 0,
    reverb: on ? Math.pow(m.reverb / 100, 1.4) * 1.5 * r.gain : 0, room: r.room, pre: r.pre, damp: r.damp,
    echo: on ? Math.pow(m.echo / 100, 1.3) * 0.9 : 0, echoTime: beatSec * m.beats, echoFb: 0.22 + 0.3 * m.echo / 100,
    level: lv.level * lin(m.voice), beat: lv.beat * lin(m.beat + BEAT_UNDER), duck: on ? m.duck / 100 * 7 : 0,
    tilt: M.on ? M.tilt / 100 * 4 : 0, glue: M.on ? M.glue / 100 : 0, width: M.on ? 0.6 + M.width / 100 * 0.8 : 1,
    out: M.on ? lv.out : 1, ceiling: 0.891, // -1 dB
  };
}
