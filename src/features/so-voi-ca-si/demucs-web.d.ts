declare module 'demucs-web' {
  type Stereo = { left: Float32Array; right: Float32Array };
  export class DemucsProcessor {
    constructor(o: { ort: unknown; sessionOptions?: Record<string, unknown>; onProgress?: (i: { progress: number }) => void });
    onProgress: (i: { progress: number }) => void;
    loadModel(m: ArrayBuffer | string): Promise<unknown>;
    separate(l: Float32Array, r: Float32Array): Promise<{ drums: Stereo; bass: Stereo; other: Stereo; vocals: Stereo }>;
  }
}
