// Tiếng gõ nhịp phát trong tai nghe lúc thu, nhấn ở phách đầu mỗi ô.
export function clickTrack(bpm: number, sec: number): AudioBuffer {
  const sr = 8000, b = new AudioBuffer({ length: sec * sr, numberOfChannels: 1, sampleRate: sr }), x = b.getChannelData(0), gap = 60 / bpm;
  for (let k = 0; k * gap < sec - 0.1; k++) { const o = Math.round(k * gap * sr), f = k % 4 ? 1100 : 1650; for (let i = 0; i < sr * 0.05; i++) x[o + i] = Math.sin(2 * Math.PI * f * i / sr) * Math.exp(-i / sr * 90) * (k % 4 ? 0.5 : 0.8); }
  return b;
}
