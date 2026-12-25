// Gọi phần tính nặng trong worker.ts như gọi hàm thường: await dsp.call('process', {...}).
import type { Api } from './worker.ts';

type Prog = (p: number) => void;
interface Wait { ok: (v: never) => void; fail: (e: Error) => void; prog?: Prog }

export class Dsp {
  private w = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  private n = 0;
  private wait = new Map<number, Wait>();

  constructor() {
    this.w.onmessage = e => {
      const { id, p, out, err } = e.data, q = this.wait.get(id); if (!q) return;
      if (p != null) { q.prog?.(p); return; }
      this.wait.delete(id); if (err != null) q.fail(new Error(err)); else q.ok(out as never);
    };
    this.w.onerror = e => { for (const q of this.wait.values()) q.fail(new Error(e.message || 'Phần xử lý âm thanh bị dừng')); this.wait.clear(); };
  }
  call<K extends keyof Api>(name: K, arg: Parameters<Api[K]>[0], move: Transferable[] = [], prog?: Prog): Promise<Awaited<ReturnType<Api[K]>>> {
    return new Promise((ok, fail) => { const id = ++this.n; this.wait.set(id, { ok, fail, prog }); this.w.postMessage({ id, name, arg }, move); });
  }
}
