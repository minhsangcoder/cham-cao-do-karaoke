/// <reference lib="webworker" />
// Lấy giọng hát bằng AI Mel-Band RoFormer (Kimberley Jensen, MIT) trên card đồ họa, chạy trong Web Worker. Sạch hơn htdemucs nhưng nặng hơn nhiều.
import * as ort from 'onnxruntime-web/webgpu';
import { getModel, post } from './modelCache.ts';
import { SHAPE, vocalsOf } from './roformer.ts';

const URL_ = 'https://huggingface.co/audiojs/mel-roformer/resolve/main/mel-roformer.fp16.onnx';
type Gpu = { gpu?: { requestAdapter(): Promise<unknown> } };

self.onmessage = async (e: MessageEvent<{ left: Float32Array; right: Float32Array; cpu?: boolean; modelUrl?: string }>) => {
  try {
    const { left, right, cpu, modelUrl } = e.data;
    if (!cpu && !await (navigator as Gpu).gpu?.requestAdapter().catch(() => null)) throw new Error('máy không có WebGPU');
    ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    const model = await getModel(modelUrl || URL_); post({ type: 'log', msg: 'Đang mở AI tách giọng' });
    const s = await ort.InferenceSession.create(model, { executionProviders: [cpu ? 'wasm' : 'webgpu'] });
    post({ type: 'progress', p: 0 });
    const [l, r] = await vocalsOf(left, right, async spec => {
      const x = new ort.Tensor('float32', spec, [...SHAPE]), out = (await s.run({ mix_spec: x })).stems_spec, y = await out.getData() as Float32Array;
      x.dispose(); out.dispose(); return y;
    }, p => post({ type: 'progress', p }));
    if (!isFinite(l[l.length >> 1])) throw new Error('kết quả hỏng'); // card đồ họa tính sai thì để htdemucs làm lại
    post({ type: 'done', stems: { l, r } }, [l.buffer, r.buffer]);
  } catch (err) { post({ type: 'error', msg: (err as Error).message || String(err) }); }
};
