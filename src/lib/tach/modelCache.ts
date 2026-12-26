// Tải mô hình tách giọng một lần rồi giữ trong Cache Storage của trình duyệt. Chạy trong Web Worker.
const CACHE = 'tach-giong-v1';
export const post = (m: object, t?: Transferable[]) => (self as unknown as { postMessage(m: object, t: Transferable[]): void }).postMessage(m, t || []);

export async function getModel(url: string): Promise<ArrayBuffer> {
  const cache = 'caches' in self ? await caches.open(CACHE) : null, hit = cache && await cache.match(url);
  if (hit) { post({ type: 'log', msg: 'Đã có mô hình trong máy' }); return hit.arrayBuffer(); }
  const res = await fetch(url);
  if (!res.ok || !res.body) throw new Error('Không tải được mô hình (' + res.status + ')');
  const total = +(res.headers.get('content-length') || 0), reader = res.body.getReader(), parts: Uint8Array<ArrayBuffer>[] = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    parts.push(value); got += value.length; post({ type: 'download', got, total });
  }
  const file = new Blob(parts); parts.length = 0;
  if (cache) { try { await cache.put(url, new Response(file, { headers: { 'content-type': 'application/octet-stream' } })); } catch { /* hết chỗ thì thôi, lần sau tải lại */ } }
  return file.arrayBuffer();
}
