/// <reference lib="webworker" />
// Tách bài nhạc thành 4 lớp (giọng, trống, bass, còn lại) bằng htdemucs (Meta, MIT) qua onnxruntime-web, chạy trong Web Worker để không đơ giao diện.
import * as ort from 'onnxruntime-web/webgpu';
import { DemucsProcessor } from 'demucs-web';

export const MODEL_URL = 'https://huggingface.co/timcsy/demucs-web-onnx/resolve/main/htdemucs_embedded.onnx';
const CACHE = 'tach-giong-v1';

type In = { left: Float32Array; right: Float32Array; modelUrl?: string; cpu?: boolean; all?: boolean; karaoke?: boolean };
const STEMS = ['vocals', 'drums', 'bass', 'other'] as const;
const post = (m: object, t?: Transferable[]) => (self as unknown as DedicatedWorkerGlobalScope).postMessage(m, t || []);

/** Tải mô hình một lần rồi giữ trong Cache Storage của trình duyệt. */
async function getModel(url: string): Promise<ArrayBuffer> {
  const cache = 'caches' in self ? await caches.open(CACHE) : null;
  const hit = cache && await cache.match(url);
  if (hit) { post({ type: 'log', msg: 'Đã có mô hình trong máy' }); return hit.arrayBuffer(); }
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error('Không tải được mô hình (' + res.status + ')');
  const total = +(res.headers.get('content-length') || 0);
  const reader = res.body.getReader(); const parts: Uint8Array[] = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    parts.push(value); got += value.length;
    post({ type: 'download', got, total });
  }
  const buf = new Uint8Array(got); let o = 0;
  for (const p of parts) { buf.set(p, o); o += p.length; }
  if (cache) { try { await cache.put(url, new Response(buf.slice().buffer, { headers: { 'content-type': 'application/octet-stream' } })); } catch { /* hết chỗ thì thôi, lần sau tải lại */ } }
  return buf.buffer;
}

let proc: DemucsProcessor | null = null;
let backend = '';

self.onmessage = async (e: MessageEvent<In>) => {
  try {
    const { left, right, modelUrl, cpu, all, karaoke } = e.data;
    if (!proc) {
      const model = await getModel(modelUrl || MODEL_URL);
      ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
      const hasGpu = !cpu && 'gpu' in navigator && !!(await (navigator as unknown as { gpu: { requestAdapter(): Promise<unknown> } }).gpu.requestAdapter().catch(() => null));
      backend = hasGpu ? 'webgpu' : 'wasm';
      post({ type: 'log', msg: hasGpu ? 'Dùng card đồ họa (WebGPU)' : 'Máy không có WebGPU, dùng CPU nên sẽ chậm' });
      proc = new DemucsProcessor({ ort, sessionOptions: { executionProviders: [backend] } });
      await proc.loadModel(model);
    }
    // Chia bài thành đoạn ~60 giây (chồng 2 giây) để không ngốn RAM trên điện thoại.
    const SR = 44100, CH = 60 * SR, OV = 2 * SR, n = left.length;
    const names = all ? STEMS : STEMS.slice(0, 1);
    const out = Object.fromEntries(names.map(s => [s, new Float32Array(n)])) as Record<string, Float32Array>;
    if (karaoke) { out.restL = new Float32Array(n); out.restR = new Float32Array(n); } // nhạc còn lại: lấy bản gốc trừ giọng, giữ stereo
    const starts: number[] = [];
    for (let s = 0; s < n; s += CH) starts.push(s);
    for (let k = 0; k < starts.length; k++) {
      const a = Math.max(0, starts[k] - OV), b = Math.min(n, starts[k] + CH + OV);
      proc.onProgress = i => post({ type: 'progress', p: (k + i.progress) / starts.length });
      const r = await proc.separate(left.subarray(a, b), right.subarray(a, b));
      const end = Math.min(n, starts[k] + CH);
      for (const s of names) { // gộp về mono cho nhẹ
        const v = r[s], o = out[s];
        for (let i = starts[k]; i < end; i++) o[i] = 0.5 * (v.left[i - a] + v.right[i - a]);
      }
      if (karaoke) for (let i = starts[k]; i < end; i++) { out.restL[i] = left[i] - r.vocals.left[i - a]; out.restR[i] = right[i] - r.vocals.right[i - a]; }
    }
    post({ type: 'done', stems: out, backend }, Object.values(out).map(x => x.buffer));
  } catch (err) {
    post({ type: 'error', msg: (err as Error).message || String(err) });
  }
};
