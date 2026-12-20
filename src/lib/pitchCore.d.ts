export interface PhraseRow { t: number; ts: number; len: number; cents: number; even: number; fit: number | null; lo: string; hi: string }
export interface Analysis {
  lech: number; conf: number; offset: number; alignHow: string; mixed: boolean; tFirst: number; duration: number; kTun: number;
  even: number; fit: number; low: string; high: string; wobble: number; rows: PhraseRow[]; curve: (number | null)[]; curveHop: number;
}
export const PitchCore: {
  analyze(sing: Float32Array, beat: Float32Array | null, start: number | null, onStep?: (step: string, p: number) => void): Promise<Analysis>;
  SR: number;
  noteName(m: number): string;
  setBand(b: [number, number]): void;
};
