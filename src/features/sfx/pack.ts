// Tạo cả bộ tiếng cho một game rồi gói ZIP: mỗi kiểu tiếng một file, kèm chuỗi combo và nhạc ngắn.
import { PRESETS, fromPreset } from './presets';
import { JINGLES, renderCombo, renderJingle } from './sequence';
import type { SfxParams } from './params';
import { renderSfx } from './synth';
import { wavBytes, type Bits } from './wav';
import { makeZip, type ZipFile } from '../../lib/zip';

export const COMBO_COUNT = 6;

/** Các file từ một tiếng gốc: chuỗi combo (combo-1.wav...) và nhạc ngắn (qua-man.wav...). */
export function seriesFiles(p: SfxParams, sr: number, bits: Bits, prefix = ''): ZipFile[] {
  return [
    ...renderCombo(p, COMBO_COUNT, sr).map((x, i) => ({ name: `${prefix}combo-${i + 1}.wav`, data: wavBytes(x, sr, bits) })),
    ...JINGLES.map(j => ({ name: `${prefix}${j.id}.wav`, data: wavBytes(renderJingle(p, j, sr), sr, bits) })),
  ];
}

/** Bộ tiếng cho game giải đố: mỗi kiểu puzzle một tiếng mới ngẫu nhiên; combo và nhạc ngắn dùng tiếng "Xếp khớp". */
export function puzzlePack(sr: number, bits: Bits): Blob {
  const files: ZipFile[] = [];
  let match: SfxParams | null = null;
  for (const pr of PRESETS.filter(x => x.group === 'puzzle')) {
    const p = fromPreset(pr);
    if (pr.id === 'khop') match = { ...p, jump: 0, jumpAt: 0 };   // nhạc ngắn nghe gọn hơn khi mỗi nốt không tự nhảy
    files.push({ name: `${pr.id}.wav`, data: wavBytes(renderSfx(p, sr), sr, bits) });
  }
  if (match) files.push(...seriesFiles(match, sr, bits));
  return makeZip(files);
}
