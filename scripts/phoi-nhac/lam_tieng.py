#!/usr/bin/env python3
"""Tạo tiếng nhạc cụ cho mục Phối nhạc: chơi từng nốt của bộ tiếng MuseScore_General bằng fluidsynth, ghép mỗi nhạc cụ thành một file MP3
và ghi vị trí từng nốt vào src/content/phoi-nhac/tieng.gen.ts.

Cần: fluidsynth, ffmpeg, numpy. Bộ tiếng (giấy phép MIT) lấy từ gói Ubuntu musescore-general-soundfont-lossless.
Chạy: python3 scripts/phoi-nhac/lam_tieng.py <MuseScore_General_Full.sf2>
"""
import json, struct, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np

SR, GAP, MARK, LEAD = 44100, 0.12, 2000, 6000   # MARK: vị trí tiếng tách đánh dấu đầu file, để web biết MP3 bị lệch bao nhiêu
ROOT = Path(__file__).resolve().parents[2]
OUT, GEN = ROOT / 'public/phoi-nhac', ROOT / 'src/content/phoi-nhac/tieng.gen.ts'

# mã: (số nhạc cụ GM, nốt thấp nhất, nốt cao nhất, cách nhau mấy nửa cung, giữ mấy giây, có lặp để ngân dài không)
NOTES = {
    'piano': (0, 28, 98, 5, 4.5, False), 'dan-dien': (4, 36, 91, 5, 4.0, False), 'organ': (16, 36, 91, 6, 2.6, True),
    'accordion': (21, 48, 88, 5, 2.6, True), 'guitar-go': (24, 40, 80, 4, 3.6, False), 'guitar-thep': (25, 40, 80, 4, 3.6, False),
    'guitar-dien': (27, 40, 84, 4, 3.6, False), 'guitar-bit': (28, 40, 76, 4, 0.8, False), 'guitar-reo': (30, 40, 80, 4, 3.4, True),
    'bass': (33, 28, 57, 3, 3.0, False), 'bass-dung': (32, 28, 57, 3, 2.4, False),
    'day': (48, 36, 91, 5, 3.6, True), 'day-bung': (45, 36, 91, 5, 1.0, False), 'violin': (40, 55, 96, 5, 3.4, True), 'cello': (42, 36, 72, 4, 3.4, True),
    'hop-xuong': (52, 43, 84, 5, 3.6, True), 'ken': (61, 41, 86, 5, 2.8, True), 'sax': (65, 49, 84, 4, 3.0, True),
    'sao': (73, 60, 96, 4, 3.0, True), 'dan-tranh': (107, 48, 88, 4, 3.2, False), 'harp': (46, 40, 91, 5, 3.2, False),
    'chuong': (11, 53, 91, 5, 3.2, False), 'hop-nhac': (10, 60, 100, 5, 2.6, False),
}
KEYS = {'kick': 36, 'snare': 38, 'rim': 37, 'clap': 39, 'hat': 42, 'ohat': 46, 'ride': 51, 'crash': 49, 'tom1': 48, 'tom2': 45, 'tom3': 41}
PERC = {'tamb': 54, 'shaker': 82, 'conga1': 63, 'conga2': 64, 'bongo1': 60, 'bongo2': 61, 'cowbell': 56, 'clave': 75}
LEN = {'kick': 0.7, 'snare': 0.8, 'rim': 0.35, 'clap': 0.6, 'hat': 0.35, 'ohat': 1.0, 'ride': 1.8, 'crash': 2.6, 'tom1': 1.0, 'tom2': 1.1, 'tom3': 1.3}
KITS = {'trong-that': (0, KEYS), 'trong-rock': (16, KEYS), 'trong-choi': (40, KEYS), 'bo-go': (0, PERC)}


def vlq(n):
    out = [n & 127]
    while n := n >> 7: out.insert(0, n & 127 | 128)
    return bytes(out)


def render(sf, program, drum, notes):
    """notes: [(giây bắt đầu, giây giữ, nốt)]. Trả về mảng mono."""
    ch = 9 if drum else 0
    ev = [(0, bytes([0xB0 | ch, 91, 0])), (0, bytes([0xB0 | ch, 93, 0])), (0, bytes([0xC0 | ch, program]))]
    for t, d, m in notes: ev += [(round(t * 1000), bytes([0x90 | ch, m, 104])), (round((t + d) * 1000), bytes([0x80 | ch, m, 0]))]
    ev.sort(key=lambda e: e[0]); body, last = b'\0\xff\x51\x03' + (500000).to_bytes(3, 'big'), 0
    for t, b in ev: body += vlq(t - last) + b; last = t
    body += vlq(3000) + b'\xff\x2f\0'
    with tempfile.TemporaryDirectory() as d:
        mid, wav = Path(d) / 'a.mid', Path(d) / 'a.raw'
        mid.write_bytes(b'MThd' + struct.pack('>IHHH', 6, 0, 1, 500) + b'MTrk' + struct.pack('>I', len(body)) + body)
        subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '0.5', '-r', str(SR), '-O', 'float', '-T', 'raw', '-F', wav, sf, mid], check=True, capture_output=True)
        x = np.fromfile(wav, '<f4').reshape(-1, 2)
    return x.mean(1)


def loop(x):
    """Trộn chéo cuối vòng lặp vào trước đầu vòng để ngân dài không nghe chỗ nối. Trả về (âm, giây đầu vòng, giây cuối vòng)."""
    a, xf, n = int(1.1 * SR), int(0.35 * SR), len(x); ref = x[a - 2048:a]; best, e = -9, n
    for k in range(n - int(0.12 * SR), n - 8):
        if k % 2 == 0:
            s = x[k - 2048:k]; c = float(ref @ s) / (np.linalg.norm(ref) * np.linalg.norm(s) + 1e-9)
            if c > best: best, e = c, k
    w = np.linspace(0, 1, xf); fade = (1 - w, w) if best > 0.6 else (np.cos(w * np.pi / 2), np.sin(w * np.pi / 2))
    y = x.copy(); y[e - xf:e] = x[e - xf:e] * fade[0] + x[a - xf:a] * fade[1]; tail = min(n - e, 200); y[e:e + tail] = x[a:a + tail]
    return y[:e + tail], a / SR, e / SR


def build(job):
    sf, name, spec = job
    drum = isinstance(spec[1], dict)
    if drum: items = [(k, m, LEN.get(k, 0.6), False) for k, m in spec[1].items()]
    else: items = [(m, m, spec[4], spec[5]) for m in range(spec[1], spec[2] + 1, spec[3])]
    t, plan = 0.1, []
    for key, m, d, lp in items: plan.append((t, d, m, key, lp)); t += d + 1.6
    x = render(sf, spec[0], drum, [(a, d, m) for a, d, m, *_ in plan])
    parts, zones, pos = [np.zeros(LEAD, 'f4')], [], LEAD
    for a, d, m, key, lp in plan:
        i = round(a * SR); y = x[i:i + round(d * SR)].astype('f8'); top = np.abs(y).max()
        i0 = max(0, int(np.argmax(np.abs(y) > top * 0.02)) - 40); y = y[i0:]; info = {}
        if lp: y, la, lb = loop(y); info = {'loop': [round(la, 5), round(lb, 5)]}
        else: n = min(len(y), int(0.08 * SR)); y[-n:] *= np.linspace(1, 0, n)
        zones.append({'k': key, 'at': round(pos / SR, 5), 'len': round(len(y) / SR, 5), **info})
        parts += [y, np.zeros(int(GAP * SR))]; pos += len(y) + int(GAP * SR)
    s = np.concatenate(parts); s *= 0.85 / np.abs(s).max(); s[MARK] = 0.95
    (OUT / f'{name}.mp3').unlink(missing_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '112k' if drum else '96k', str(OUT / f'{name}.mp3')], input=s.astype('<f4').tobytes(), check=True)
    return name, zones


if __name__ == '__main__':
    jobs = [(sys.argv[1], k, v) for k, v in {**NOTES, **KITS}.items()]; OUT.mkdir(parents=True, exist_ok=True); GEN.parent.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(3) as ex: done = dict(ex.map(build, jobs))
    row = lambda z: '{' + ', '.join(f'{k}: {json.dumps(v)}' for k, v in z.items()) + '}'
    GEN.write_text('// File sinh tự động bởi scripts/phoi-nhac/lam_tieng.py, không sửa tay. Vị trí (giây) từng nốt trong public/phoi-nhac/<mã>.mp3.\n'
        '/** k: nốt MIDI hoặc tên tiếng trống; at, len: chỗ nằm trong file; loop: đoạn lặp để ngân dài (tính từ at). */\n'
        'export interface Zone { k: number | string; at: number; len: number; loop?: [number, number] }\n'
        f'/** Tiếng tách đánh dấu ở mẫu thứ {MARK} (44100 Hz) đầu mỗi file. */\nexport const MARK = {MARK};\n'
        'export const ZONES: Record<string, Zone[]> = {\n' + ''.join(f"  '{n}': [{', '.join(map(row, z))}],\n" for n, z in done.items()) + '};\n')
