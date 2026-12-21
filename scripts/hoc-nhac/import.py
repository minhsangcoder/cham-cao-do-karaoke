#!/usr/bin/env python3
"""Chuyển web học nhạc 1 file (Sổ tay Nhạc lí) thành mục "Học nhạc" của Cảm âm.

Cách dùng (chạy từ thư mục gốc repo):
    python3 scripts/hoc-nhac/import.py duong/dan/index.html [thu-muc-hat-theo]

Script làm 4 việc:
  1. Tách ảnh và giọng hát mẫu đang nhúng base64 ra file riêng ở public/hoc-nhac/anh, giong
     (trang nhẹ hơn ~4 MB, ảnh chỉ tải khi mở đúng bài).
  2. Sửa vài câu chữ chỉ đúng khi mở file trên máy (thanh bên trái, thư mục video...).
  3. Thêm chế độ nhúng: mở với ?muc=<id> thì chỉ hiện một mục, để trang React nhúng bằng iframe.
  4. Sinh src/content/hoc-nhac/muc.gen.ts: danh sách mục (id, số, tên, nhóm, tóm tắt) cho trang React.
Nếu đưa thêm thư mục hat-theo thì chép 8 video MP4 vào public/hoc-nhac/hat-theo.
Sửa nội dung bài: sửa file HTML gốc rồi chạy lại script này.
"""
import base64
import html
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'public' / 'hoc-nhac'
GEN = ROOT / 'src' / 'content' / 'hoc-nhac' / 'muc.gen.ts'
EMBED = Path(__file__).resolve().parent / 'embed.html'


def replace_once(s: str, old: str, new: str) -> str:
    if s.count(old) != 1:
        sys.exit(f'Không tìm thấy đúng 1 chỗ cần sửa: {old[:60]!r}')
    return s.replace(old, new)


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1]).read_text(encoding='utf-8')
    (OUT / 'anh').mkdir(parents=True, exist_ok=True)
    (OUT / 'giong').mkdir(parents=True, exist_ok=True)

    # 1. Tách media nhúng trong các khối JSON: "key":{"src":"data:...;base64,..."
    def extract(block_id: str, folder: str, ext: str) -> None:
        nonlocal src
        m = re.search(r'(<script type="application/json" id="%s">)(.*?)(</script>)' % block_id, src, re.S)
        if not m:
            sys.exit('Không thấy khối ' + block_id)
        data = json.loads(m.group(2))
        for key, item in data.items():
            if item.get('src', '').startswith('data:'):
                raw = base64.b64decode(item['src'].split(',', 1)[1])
                (OUT / folder / f'{key}.{ext}').write_bytes(raw)
                item['src'] = f'{folder}/{key}.{ext}'
        body = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
        src = src[:m.start(2)] + body + src[m.end(2):]

    extract('data-frames', 'anh', 'jpg')
    extract('data-docs', 'anh', 'jpg')
    extract('data-voice', 'giong', 'mp3')
    if 'base64,' in src:
        sys.exit('Vẫn còn dữ liệu base64 chưa tách')

    # giọng mẫu giờ là file mp3 riêng: tải bằng fetch thay vì giải base64
    src = replace_once(
        src,
        "const b=atob(V.src.slice(V.src.indexOf(',')+1)); const u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i);",
        "const u=new Uint8Array(await (await fetch(V.src)).arrayBuffer());",
    )

    # 2. Câu chữ cho bản web
    src = replace_once(src, '(chọn giọng Nam/Nữ ở thanh bên trái). Tick “Đã học” ở mỗi bài để theo dõi tiến độ (lưu trong trình duyệt).',
                       '(chọn giọng Nam/Nữ ở đầu bài). Bấm “Đánh dấu đã học” ở mỗi bài để theo dõi tiến độ; đăng nhập thì tiến độ được lưu vào tài khoản.')
    src = replace_once(src, 'Giọng mẫu và Đô cố định/di động: chọn ở thanh bên trái.', 'Giọng mẫu và Đô cố định/di động: chọn ở đầu bài.')
    src = replace_once(src, 'Các file nằm trong thư mục <code>hat-theo</code> cạnh file trang này. Có thể chép sang điện thoại để luyện mọi lúc.',
                       'Mở toàn màn hình để hát theo, hoặc bấm ⋮ trên video để tải về điện thoại luyện mọi lúc.')
    src = re.sub(r'<div class="tip"><b>Không phát được video\?</b>.*?</div>',
                 '<div class="tip"><b>Xem video ở đâu?</b>Video bài giảng thuộc bản quyền của JMC và Cymatics nên không đăng kèm web. '
                 'Nếu bạn có các file MP4 trên máy, bấm “Chọn thư mục video” (hoặc “Chọn từng file”) để phát ngay tại đây; video chỉ phát trên máy bạn, '
                 'không tải lên đâu cả. Không có file thì vẫn học được bằng tóm tắt, mục lục thời gian và mục “Ableton từng bước bằng ảnh”.</div>',
                 src, count=1, flags=re.S)
    src = replace_once(src, "status.innerHTML='⚠️ Không mở được video ở đường dẫn mặc định. Bấm <b>📁 Chọn thư mục video</b> và chọn thư mục “Tài Liệu Ableton” chứa 9 file MP4.';",
                       "status.innerHTML='Video không đăng kèm web. Nếu có file trên máy, bấm <b>📁 Chọn thư mục video</b> và chọn thư mục “Tài Liệu Ableton” chứa 9 file MP4.';")

    # 3. Chế độ nhúng
    src = replace_once(src, '</body>', EMBED.read_text(encoding='utf-8') + '\n</body>')
    (OUT / 'index.html').write_text(src, encoding='utf-8')

    # 4. Danh sách mục cho trang React
    main_html = src[src.index('<main>'):src.index('</main>')]
    items = []
    for m in re.finditer(r'<section id="([^"]+)" data-grp="([^"]+)">(.*?)</section>', main_html, re.S):
        sid, grp, body = m.groups()
        h = re.search(r'<h2><span class="num">(\d+)</span>\s*(.*?)</h2>', body, re.S)
        p = re.search(r'<p[^>]*>(.*?)</p>', body, re.S)
        text = lambda x: html.unescape(re.sub(r'<[^>]+>', '', x)).strip()
        summary = text(p.group(1)) if p else ''
        if len(summary) > 160:
            summary = summary[:157].rsplit(' ', 1)[0] + '…'
        items.append({'id': sid, 'num': int(h.group(1)), 'title': text(h.group(2)), 'group': grp, 'summary': summary})
    GEN.write_text(
        '// File sinh tự động bởi scripts/hoc-nhac/import.py. Đừng sửa tay: sửa web gốc rồi chạy lại script.\n'
        'export const HOC_NHAC_ITEMS = ' + json.dumps(items, ensure_ascii=False, indent=1) + ' as const;\n',
        encoding='utf-8')

    if len(sys.argv) > 2:
        dst = OUT / 'hat-theo'
        dst.mkdir(exist_ok=True)
        for f in sorted(Path(sys.argv[2]).glob('*.mp4')):
            shutil.copyfile(f, dst / f.name)
    print(f'Xong: {len(items)} mục → {OUT.relative_to(ROOT)}, {GEN.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
