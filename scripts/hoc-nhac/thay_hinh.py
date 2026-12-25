#!/usr/bin/env python3
"""Thay ảnh trong sổ tay Học nhạc bằng hình tự vẽ (public/hoc-nhac/anh/*.svg, do ve-hinh.mjs tạo).

import.py tự gọi các hàm ở đây. Sửa hình rồi muốn cập nhật ngay trang đang có, chạy từ thư mục gốc repo:
    node scripts/hoc-nhac/ve-hinh.mjs && python3 scripts/hoc-nhac/thay_hinh.py
Chạy nhiều lần vẫn ra cùng một kết quả.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TRANG = HERE.parents[1] / 'public' / 'hoc-nhac' / 'index.html'

CAU = [
    ('Ableton từng bước bằng ảnh', 'Ableton từng bước bằng hình'),
    ('Xem ảnh từng bước', 'Xem hình từng bước'),
    (' Info View ở góc trái giải thích Predelay.', ''),
    ('Số trên ảnh khớp với chú thích bên dưới, bấm vào ảnh để phóng to.', 'Số trên hình khớp với chú thích bên dưới, bấm vào hình để phóng to.'),
    ('Ảnh chụp Ableton bản cũ trên macOS. Trên Windows', 'Hình vẽ đơn giản cho dễ nhìn, Ableton thật có nhiều nút hơn. Phím tắt ghi theo macOS: trên Windows'),
    ('Ảnh stereo của Strobe minh họa điều này:', 'Hình ở cuối bài minh họa điều này:'),
    ('Ảnh stereo của bài Strobe (deadmau5): phần trầm tụ thành cột hẹp ở giữa, phần cao tỏa rộng sang hai bên.',
     'Bản đồ một bản mix: phần trầm tụ thành cột hẹp ở giữa, phần cao tỏa rộng sang hai bên.'),
    ('Quãng âm của các nhạc cụ trên bàn phím (biểu đồ của ADAM Muzic, chú thích tiếng Việt).',
     'Quãng âm thường gặp của nhạc cụ và giọng hát trên bàn phím. Vạch cam là Đô giữa (C4).'),
    ('<li>Biểu đồ quãng nhạc cụ: ADAM Muzic.</li>\n', ''),
    ('<li>Ảnh trong mục Ableton từng bước: video bài giảng của JMC (Jammin Maniacs Community) và Cymatics.</li>\n', ''),
]


def doi_hinh(s: str) -> str:
    """Thay hai khối dữ liệu ảnh bằng danh sách hình vẽ trong hinh.json."""
    for khoi, hinh in json.loads((HERE / 'hinh.json').read_text(encoding='utf-8')).items():
        m = re.search(r'<script type="application/json" id="%s">(.*?)</script>' % khoi, s, re.S)
        if not m:
            sys.exit('Không thấy khối ' + khoi)
        thieu = set(json.loads(m.group(1))) - set(hinh)
        if thieu:
            sys.exit(f'Chưa có hình vẽ cho: {sorted(thieu)}')
        s = s[:m.start(1)] + json.dumps(hinh, ensure_ascii=False, separators=(',', ':')) + s[m.end(1):]
    return s


def doi_chu(s: str) -> str:
    """Sửa câu chữ nhắc tới ảnh cũ. Câu đã sửa từ lần trước thì bỏ qua."""
    for cu, moi in CAU:
        if cu in s:
            s = s.replace(cu, moi)
        elif moi and moi not in s:
            sys.exit(f'Không thấy câu cần sửa: {cu[:60]!r}')
    return s


if __name__ == '__main__':
    TRANG.write_text(doi_chu(doi_hinh(TRANG.read_text(encoding='utf-8'))), encoding='utf-8')
    print('Đã cập nhật hình trong', TRANG.name)
