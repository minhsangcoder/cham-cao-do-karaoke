// Chạy: node test/core.test.mjs <giong.f32> <karaoke.f32> <giây bắt đầu>
// File .f32: âm thanh mono 22050 Hz float32, tạo bằng: ffmpeg -i in.mp4 -ac 1 -ar 22050 -f f32le out.f32
import fs from 'node:fs';
import { PitchCore } from '../src/lib/pitchCore.js';
const rd = f => { const b = fs.readFileSync(f); return new Float32Array(b.buffer, b.byteOffset, b.length / 4); };
const [sing, beat, start] = process.argv.slice(2);
const r = await PitchCore.analyze(rd(sing), beat && beat !== '-' ? rd(beat) : null, start ? +start : null);
const { rows, curve, ...rest } = r;
console.log(rest);
console.table(rows);
