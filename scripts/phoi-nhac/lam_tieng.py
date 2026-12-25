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
# Nhạc cụ cho chế độ Dân chuyên. mã: (dãy, số nhạc cụ trong bộ tiếng, nốt thấp nhất, nốt cao nhất, cách nhau mấy nửa cung, giữ mấy giây, có lặp để ngân dài không)
PRO = {
    'piano-sang': (0, 1, 28, 98, 5, 3.0, False), 'piano-em': (8, 0, 28, 98, 5, 3.0, False), 'piano-dien-co': (0, 2, 28, 98, 5, 3.0, False),
    'piano-quan': (0, 3, 36, 96, 5, 3.0, False), 'dan-dien-fm': (0, 5, 36, 96, 5, 3.0, False), 'dan-dien-rung': (8, 4, 36, 91, 5, 3.0, False),
    'dan-dien-fm-rung': (8, 5, 36, 96, 5, 3.0, False), 'harpsichord': (0, 6, 36, 89, 5, 2.4, False), 'harpsichord-doi': (8, 6, 36, 89, 5, 2.4, False),
    'clavinet': (0, 7, 36, 89, 5, 2.0, False), 'celesta': (0, 8, 60, 103, 5, 2.6, False), 'organ-go': (0, 17, 36, 91, 5, 2.3, True),
    'organ-rock': (0, 18, 36, 91, 5, 2.3, True), 'organ-nha-tho': (0, 19, 36, 91, 5, 2.6, True), 'organ-nha-tho-lon': (8, 19, 36, 91, 5, 2.6, True),
    'organ-dap': (0, 20, 36, 91, 5, 2.3, True), 'organ-rung': (8, 16, 36, 91, 5, 2.3, True), 'organ-go-rung': (8, 17, 36, 91, 5, 2.3, True),
    'harmonica': (0, 22, 55, 91, 4, 2.3, True), 'bandoneon': (0, 23, 48, 88, 5, 2.3, True), 'accordion-y': (8, 21, 48, 88, 5, 2.3, True),
    'guitar-12': (8, 25, 40, 80, 5, 3.0, False), 'guitar-jazz': (0, 26, 40, 84, 5, 3.0, False), 'guitar-funk': (8, 28, 40, 80, 5, 1.6, False),
    'guitar-phe': (0, 29, 40, 84, 5, 3.0, True), 'guitar-hu': (8, 30, 40, 84, 5, 3.0, True), 'guitar-boi': (0, 31, 40, 88, 5, 2.6, False),
    'guitar-hawaii': (8, 26, 45, 84, 5, 3.0, False), 'ukulele': (8, 24, 55, 84, 4, 2.0, False), 'mandolin': (16, 25, 55, 91, 4, 2.2, False),
    'banjo': (0, 105, 48, 88, 5, 2.0, False), 'bass-pick': (0, 34, 28, 57, 4, 2.6, False), 'bass-fretless': (0, 35, 28, 57, 4, 2.6, True),
    'bass-slap': (0, 36, 28, 57, 4, 2.4, False), 'bass-pop': (0, 37, 28, 57, 4, 2.4, False), 'bass-dt-1': (0, 38, 26, 57, 4, 2.3, True),
    'bass-dt-2': (0, 39, 26, 57, 4, 2.3, True), 'bass-dt-3': (8, 38, 26, 57, 4, 2.3, True), 'bass-dt-4': (8, 39, 26, 57, 4, 2.3, True),
    'contrabass': (0, 43, 28, 60, 4, 2.6, True), 'tuba': (0, 58, 28, 60, 4, 2.3, True), 'viola': (0, 41, 48, 88, 5, 2.6, True),
    'violin-cham': (8, 40, 55, 96, 5, 3.0, True), 'fiddle': (0, 110, 55, 93, 5, 2.6, True), 'day-cham': (0, 49, 36, 91, 5, 3.2, True),
    'day-rung': (0, 44, 36, 91, 5, 2.8, True), 'day-dan-nhac': (8, 48, 36, 91, 5, 3.2, True), 'bo-violin': (20, 48, 55, 98, 5, 2.6, True),
    'bo-violin-cham': (20, 49, 55, 98, 5, 3.2, True), 'bo-violin-rung': (20, 44, 55, 98, 5, 2.6, True), 'bo-violin-bung': (20, 45, 55, 98, 5, 1.0, False),
    'bo-viola': (30, 48, 48, 86, 5, 2.6, True), 'bo-cello': (40, 48, 36, 76, 5, 2.6, True), 'bo-cello-bung': (40, 45, 36, 76, 5, 1.0, False),
    'bo-bass': (50, 48, 28, 60, 4, 2.6, True), 'bo-bass-bung': (50, 45, 28, 60, 4, 1.2, False), 'day-dt-1': (0, 50, 36, 91, 5, 2.8, True),
    'day-dt-2': (0, 51, 36, 91, 5, 3.0, True), 'day-dt-3': (8, 50, 36, 91, 5, 2.8, True), 'giong-ooh': (0, 53, 43, 84, 5, 2.8, True),
    'giong-dt': (0, 54, 43, 84, 5, 2.6, True), 'giong-solo': (0, 85, 48, 88, 5, 2.6, True), 'giong-khong-gian': (0, 91, 43, 88, 5, 3.0, True),
    'trumpet': (0, 56, 54, 91, 5, 2.3, True), 'trumpet-bit': (0, 59, 54, 88, 4, 2.3, True), 'trombone': (0, 57, 36, 76, 5, 2.3, True),
    'ken-cor': (0, 60, 36, 79, 5, 2.6, True), 'ken-2': (8, 61, 41, 86, 5, 2.3, True), 'ken-dt-1': (0, 62, 36, 88, 5, 2.3, True),
    'ken-dt-2': (0, 63, 36, 88, 5, 2.6, True), 'ken-dt-3': (8, 62, 36, 88, 5, 2.3, True), 'ken-dt-4': (8, 63, 36, 88, 5, 2.6, True),
    'orchestra-hit': (0, 55, 48, 79, 4, 1.4, False), 'sax-soprano': (0, 64, 56, 88, 4, 2.3, True), 'sax-tenor': (0, 66, 44, 76, 4, 2.3, True),
    'sax-baritone': (0, 67, 36, 69, 4, 2.3, True), 'oboe': (0, 68, 58, 91, 4, 2.3, True), 'ken-anh': (0, 69, 52, 81, 4, 2.3, True),
    'bassoon': (0, 70, 34, 72, 5, 2.3, True), 'clarinet': (0, 71, 50, 91, 5, 2.3, True), 'piccolo': (0, 72, 74, 103, 4, 2.3, True),
    'recorder': (0, 74, 60, 96, 4, 2.3, True), 'sao-quat': (0, 75, 60, 96, 4, 2.3, True), 'thoi-chai': (0, 76, 60, 96, 4, 2.3, True),
    'shakuhachi': (0, 77, 55, 91, 4, 2.6, True), 'huyt-sao': (0, 78, 60, 96, 4, 2.3, True), 'ocarina': (0, 79, 60, 96, 4, 2.3, True),
    'sitar': (0, 104, 48, 84, 4, 3.0, False), 'shamisen': (0, 106, 50, 86, 4, 1.8, False), 'taisho-koto': (8, 107, 52, 90, 5, 2.4, False),
    'kalimba': (0, 108, 48, 91, 5, 1.8, False), 'dulcimer': (0, 15, 48, 91, 5, 2.4, False), 'shenai': (0, 111, 55, 88, 4, 2.3, True),
    'bagpipe': (0, 109, 48, 84, 4, 2.6, True), 'trong-thep': (0, 114, 52, 88, 4, 2.0, False), 'glockenspiel': (0, 9, 72, 108, 4, 2.0, False),
    'marimba': (0, 12, 45, 96, 5, 1.4, False), 'xylophone': (0, 13, 65, 103, 5, 1.0, False), 'chuong-ong': (0, 14, 55, 84, 4, 3.4, False),
    'chuong-nha-tho': (8, 14, 48, 79, 4, 3.6, False), 'tieng-leng-keng': (0, 112, 60, 96, 4, 2.0, False), 'timpani': (0, 47, 36, 60, 4, 2.4, False),
    'taiko': (0, 116, 36, 60, 4, 2.0, False), 'trong-tom': (0, 117, 36, 67, 4, 1.4, False), 'trong-tom-808': (8, 118, 36, 67, 4, 1.4, False),
    'trong-dt': (0, 118, 36, 67, 4, 1.4, False), 'trong-dai': (8, 116, 36, 55, 4, 2.0, False), 'lead-vuong': (0, 80, 48, 96, 5, 2.3, True),
    'lead-rang-cua': (0, 81, 48, 96, 5, 2.3, True), 'lead-rang-cua-doi': (20, 81, 48, 96, 5, 2.3, True), 'lead-sin': (8, 80, 48, 96, 5, 2.3, True),
    'lead-calliope': (0, 82, 48, 96, 5, 2.3, True), 'lead-chiff': (0, 83, 48, 96, 5, 2.3, True), 'lead-charang': (0, 84, 48, 91, 5, 2.6, True),
    'lead-quang-5': (0, 86, 43, 91, 5, 2.3, True), 'lead-bass': (0, 87, 28, 84, 5, 2.3, True), 'pad-fantasia': (0, 88, 40, 91, 5, 3.4, False),
    'pad-am-2': (0, 89, 40, 88, 5, 3.2, True), 'pad-poly': (0, 90, 40, 91, 5, 2.6, True), 'pad-kinh': (0, 92, 43, 88, 5, 3.2, True),
    'pad-kim-loai': (0, 93, 40, 88, 5, 3.2, True), 'pad-halo': (0, 94, 40, 88, 5, 3.2, True), 'pad-quet': (0, 95, 40, 88, 5, 3.4, True),
    'mua-bang': (0, 96, 48, 91, 5, 3.0, False), 'nhac-phim': (0, 97, 40, 88, 5, 3.4, True), 'pha-le': (0, 98, 48, 96, 5, 2.8, False),
    'khong-khi': (0, 99, 40, 88, 5, 3.0, False), 'anh-sang': (0, 100, 40, 91, 5, 3.0, False), 'yeu-tinh': (0, 101, 40, 84, 5, 3.4, True),
    'giot-vong': (0, 102, 43, 91, 5, 3.0, True), 'ngoi-sao': (0, 103, 43, 91, 5, 3.0, True), 'chap-nguoc': (0, 119, 60, 60, 4, 3.0, False),
    'song-bien': (0, 122, 60, 60, 4, 6.0, False), 'chim-hot': (0, 123, 60, 72, 4, 3.0, False), 'dien-thoai': (0, 124, 60, 72, 4, 2.0, False),
    'truc-thang': (0, 125, 60, 60, 4, 4.0, False), 'vo-tay-khan-gia': (0, 126, 60, 60, 4, 5.0, False), 'tieng-sung': (0, 127, 60, 60, 4, 1.5, False),
}
KEYS = {'kick': 36, 'snare': 38, 'rim': 37, 'clap': 39, 'hat': 42, 'ohat': 46, 'ride': 51, 'crash': 49, 'tom1': 48, 'tom2': 45, 'tom3': 41}
PERC = {'tamb': 54, 'shaker': 82, 'conga1': 63, 'conga2': 64, 'bongo1': 60, 'bongo2': 61, 'cowbell': 56, 'clave': 75,
        'maraca': 70, 'cabasa': 69, 'guiro': 73, 'tri': 81, 'timb1': 65, 'timb2': 66, 'agogo1': 67, 'agogo2': 68, 'block1': 76, 'block2': 77, 'casta': 85, 'vibra': 58, 'splash': 55, 'china': 52, 'bell': 53, 'pedal': 44}
LEN = {'kick': 0.7, 'snare': 0.8, 'rim': 0.35, 'clap': 0.6, 'hat': 0.35, 'ohat': 1.0, 'ride': 1.8, 'crash': 2.6, 'tom1': 1.0, 'tom2': 1.1, 'tom3': 1.3, 'tri': 1.6, 'vibra': 1.4, 'splash': 1.4, 'china': 1.8, 'bell': 1.4}
KITS = {'trong-that': (0, KEYS), 'trong-rock': (16, KEYS), 'trong-choi': (40, KEYS), 'bo-go': (0, PERC),
        'trong-phong': (8, KEYS), 'trong-dien-tu': (24, KEYS), 'trong-tr808': (25, KEYS), 'trong-jazz': (32, KEYS), 'trong-dan-nhac': (48, KEYS)}


def vlq(n):
    out = [n & 127]
    while n := n >> 7: out.insert(0, n & 127 | 128)
    return bytes(out)


def render(sf, bank, program, drum, notes):
    """notes: [(giây bắt đầu, giây giữ, nốt)]. Trả về mảng mono."""
    ch = 9 if drum else 0
    ev = [(0, bytes([0xB0 | ch, 91, 0])), (0, bytes([0xB0 | ch, 93, 0])), *([] if drum else [(0, bytes([0xB0, 0, bank]))]), (0, bytes([0xC0 | ch, program]))]
    for t, d, m in notes: ev += [(round(t * 1000), bytes([0x90 | ch, m, 104])), (round((t + d) * 1000), bytes([0x80 | ch, m, 0]))]
    ev.sort(key=lambda e: e[0]); body, last = b'\0\xff\x51\x03' + (500000).to_bytes(3, 'big'), 0
    for t, b in ev: body += vlq(t - last) + b; last = t
    body += vlq(3000) + b'\xff\x2f\0'
    with tempfile.TemporaryDirectory() as d:
        mid, wav = Path(d) / 'a.mid', Path(d) / 'a.raw'
        mid.write_bytes(b'MThd' + struct.pack('>IHHH', 6, 0, 1, 500) + b'MTrk' + struct.pack('>I', len(body)) + body)
        subprocess.run(['fluidsynth', '-ni', '-q', '-o', 'synth.midi-bank-select=gs', '-R', '0', '-C', '0', '-g', '0.5', '-r', str(SR), '-O', 'float', '-T', 'raw', '-F', wav, sf, mid], check=True, capture_output=True)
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
    pro = len(spec) == 7; bank, spec = (spec[0], spec[1:]) if pro else (0, spec)
    if drum: items = [(k, m, LEN.get(k, 0.6), False) for k, m in spec[1].items()]
    else: items = [(m, m, spec[4], spec[5]) for m in range(spec[1], spec[2] + 1, spec[3])]
    t, plan = 0.1, []
    for key, m, d, lp in items: plan.append((t, d, m, key, lp)); t += d + 1.6
    x = render(sf, bank, spec[0], drum, [(a, d, m) for a, d, m, *_ in plan])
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
    subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', *(['-q:a', '5'] if pro else ['-b:a', '112k' if drum else '96k']), str(OUT / f'{name}.mp3')], input=s.astype('<f4').tobytes(), check=True)
    return name, zones


if __name__ == '__main__':
    jobs = [(sys.argv[1], k, v) for k, v in {**NOTES, **PRO, **KITS}.items()]; OUT.mkdir(parents=True, exist_ok=True); GEN.parent.mkdir(parents=True, exist_ok=True)
    with ThreadPoolExecutor(3) as ex: done = dict(ex.map(build, jobs))
    row = lambda z: '{' + ', '.join(f'{k}: {json.dumps(v)}' for k, v in z.items()) + '}'
    GEN.write_text('// File sinh tự động bởi scripts/phoi-nhac/lam_tieng.py, không sửa tay. Vị trí (giây) từng nốt trong public/phoi-nhac/<mã>.mp3.\n'
        '/** k: nốt MIDI hoặc tên tiếng trống; at, len: chỗ nằm trong file; loop: đoạn lặp để ngân dài (tính từ at). */\n'
        'export interface Zone { k: number | string; at: number; len: number; loop?: [number, number] }\n'
        f'/** Tiếng tách đánh dấu ở mẫu thứ {MARK} (44100 Hz) đầu mỗi file. */\nexport const MARK = {MARK};\n'
        'export const ZONES: Record<string, Zone[]> = {\n' + ''.join(f"  '{n}': [{', '.join(map(row, z))}],\n" for n, z in done.items()) + '};\n')
