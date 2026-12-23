"""Đổi nội dung sổ tay từ bản ghi chép riêng sang bản cho mọi người đọc (import.py gọi khi sinh trang).

Web gốc viết cho một người: nhắc tới thư mục, file PDF, video khóa học trên máy người đó. Người khác
không có các thứ này, nên ở đây bỏ mục Thư viện video cùng mọi link tới nó, và viết lại các câu liên quan.
Câu nào không còn trong web gốc thì script dừng và báo, để không lọt câu cũ ra trang.
"""
import re
import sys

XEM_ANH = '<div class="tip"><b>Xem ảnh từng bước</b><a href="#abletonanh">Ableton từng bước bằng ảnh</a>, bước %d.</div>'

# (câu cũ, câu mới): mỗi câu cũ phải có đúng 1 chỗ
CAU = [
    # Lộ trình
    ('Ableton từng bước bằng ảnh, thư viện video bài giảng và phòng hát theo.', 'Ableton từng bước bằng ảnh và phòng hát theo.'),
    ('Xem video 1–5 (giao diện, beat, bass, giai điệu, hợp âm) cùng mục <a href="#abletonanh">Ableton từng bước bằng ảnh</a>. Làm lại theo từng bước.',
     'Giao diện, beat, bass, giai điệu, hợp âm: làm theo bước 1–5 ở mục <a href="#abletonanh">Ableton từng bước bằng ảnh</a>.'),
    ('Video 7–8 (EQ, sidechain, compressor, delay, reverb) và các mục EQ, Compression, Stereo, Mix.',
     'Các mục EQ, Compression, Stereo, Mix, rồi thực hành bước 6–7 ở mục <a href="#abletonanh">Ableton từng bước bằng ảnh</a>.'),
    ('Video 9, mục Mastering, rồi đi hết', 'Mục Mastering, rồi đi hết'),
    # Link tới file hát theo: hiện tên bài, không hiện tên file
    ('<a href="#hattheo">hat-theo/05-12-quang.mp4</a>', '<a href="#hattheo">mở mục Hát theo</a>'),
    ('Video: <a href="#hattheo">hat-theo/04-gam-si-thu…mp4</a> và <a href="#hattheo">08-vong-hop-am-bm-g-d-a.mp4</a>', '<a href="#hattheo">Xem video hát theo</a>'),
    (' <span class="muted">(${x[0]})</span></p></div>`', '</p></div>`'),
    ('Không thấy file: đặt thư mục hat-theo cạnh file trang này.', 'Chưa tải được video. Kiểm tra mạng rồi tải lại trang.'),
    # Sáng tác, mix, master
    ('theo từng bước, kèm các mẹo lấy từ video Cymatics trong thư viện.', 'theo từng bước.'),
    ('Biến tấu phần lặp lại (mẹo từ video Cymatics)', 'Biến tấu phần lặp lại'),
    ('13 vùng EQ có tên gọi (theo tài liệu “EQ ranges”)', '13 vùng EQ có tên gọi'),
    ('Theo tài liệu Compression: attack nhanh', 'Con số tham khảo: attack nhanh'),
    (' (slide song ngữ trong tài liệu của bạn).', '.'),
    ('Bổ sung từ Mixing Handlist và video', 'Mẹo thêm khi mix'),
    ('(Handlist gợi ý ratio khoảng 1,3:1)', '(ratio khoảng 1,3:1)'),
    ('delay, reverb (video 8, 9:36).', 'delay, reverb.'),
    ('làm hay hơn thật không (video 7, 11:28).', 'làm hay hơn thật không.'),
    ('chỉnh gain cả nhóm, như video Cymatics làm với nhóm bass.', 'chỉnh gain cả nhóm.'),
    ('Đọc số đo thật: ví dụ trong tài liệu của bạn', 'Đọc số đo thật: ví dụ một bản master'),
    ('<p>File <code>expose-readings_SPOTIFY…txt</code> đo bản master “SIÊU PHẨM” bằng phần mềm Expose:</p>',
     '<p>Số đo của một bản master pop bằng phần mềm Expose, so với chuẩn của Spotify:</p>'),
    # Ableton
    ('<li>Video bài giảng dùng Live bản cũ trên macOS: giao diện hơi khác nhưng thao tác giống. Trên Windows', '<li>Trên Windows'),
    ('Phím tắt dùng trong các video', 'Phím tắt khi viết nốt và automation'),
    ('<th>Chức năng</th><th>Video</th>', '<th>Chức năng</th>'),
    ('Ảnh cắt từ các video bài giảng trong thư mục của bạn, có số đánh dấu. Bấm vào ảnh để phóng to. Mỗi bước có link tới đúng phút trong video (mục Thư viện video).',
     'Từ mở Ableton lần đầu đến master, làm theo 9 bước. Số trên ảnh khớp với chú thích bên dưới, bấm vào ảnh để phóng to.'),
    ('Video dùng Ableton bản cũ trên macOS. Trên Windows', 'Ảnh chụp Ableton bản cũ trên macOS. Trên Windows'),
    ('Places: thư mục của bạn. Bấm', 'Places: các thư mục sample trên máy. Bấm'),
    ('viết bass theo gam (video dùng La thứ)', 'viết bass theo gam (ví dụ La thứ)'),
    ('Trong video, giai điệu bắt đầu bằng Fa nên chọn', 'Ví dụ giai điệu bắt đầu bằng Fa thì chọn'),
    ('<div class="warn"><b>Đính chính video bài 5</b>Ở khoảng 4:09 video nói hợp âm La thứ có nốt Fa. Thực ra La thứ là La – Đô – Mi. Trong gam La thứ,',
     '<div class="key"><b>Hợp âm nào chứa nốt Fa?</b>Trong gam La thứ,'),
    ('Chuỗi master trong video.', 'Chuỗi master mẫu.'),
    # Bài hát ví dụ
    ('<p>Ví dụ dùng chính bài ballad của bạn để thấy lí thuyết hoạt động thế nào.</p>', '<p>Mổ xẻ một bài ballad giọng Si thứ để thấy lí thuyết hoạt động thế nào.</p>'),
    ("note:'Bài của bạn. Song song với Rê trưởng.'", "note:'Bài phân tích ở mục Áp dụng. Song song với Rê trưởng.'"),
    ("'Bài của bạn; = vi – IV – I – V của Rê trưởng.'", "'Giống vi – IV – I – V của Rê trưởng.'"),
    ('Khi viết lại điệp khúc, thử để', 'Khi tự viết điệp khúc trên vòng này, thử để'),
    ('Bài của bạn ở Bm cũng dùng chung nốt với D trưởng.', 'Vì vậy bài giọng Bm dùng chung nốt với D trưởng.'),
    # Nguồn tham khảo
    ('<h3>Tài liệu trong thư mục của bạn</h3>', '<h3>Sách và tài liệu</h3>'),
    ('<li>Compression.pdf; Dải Tầng EQ.pdf; EQ ranges.pdf.</li>\n', ''),
    ('<li>Slide song ngữ về compressor, dạng sóng, bồi âm, clipping; biểu đồ quãng nhạc cụ ADAM Muzic; ảnh stereo bài Strobe (deadmau5); bản đồ thể loại EDM; số đo Expose.</li>',
     '<li>Biểu đồ quãng nhạc cụ: ADAM Muzic.</li>'),
    ('<li>Video: 8 bài Ableton của JMC; Cymatics “Nuclear Start To Finish Pt 10 – Drop 1 – Bass Arrangement”.</li>',
     '<li>Ảnh trong mục Ableton từng bước: video bài giảng của JMC (Jammin Maniacs Community) và Cymatics.</li>'),
    # Phần xử lý của mục Thư viện video
    (", VIDEOS=J('data-videos')", ''),
    ('.vlib,.mp4grid{', '.mp4grid{'),
]

# Các khối bỏ hẳn: mỗi mẫu phải khớp đúng 1 chỗ
BO = [
    r'<div class="key"><b>Có gì mới trong bản này</b>.*?</ul></div>\n',
    r'<!-- =+ 25 =+ -->\n<section id="video".*?</section>\n\n',
    r'<script type="application/json" id="data-videos">.*?</script>\n',
    r'/\* -+ thư viện video bài giảng -+ \*/\n.*?(?=/\* -+ video MP4 hát theo)',
    r'\.vlib\{[^\n]*\n\.vlist button\{[^\n]*\n\.vlist button\.on\{[^\n]*\n',
    r'\.chap\{[^\n]*\n\.chap:hover\{[^\n]*\n\.chap \.t\{[^\n]*\n',
]

# Không được còn trên trang sau khi sửa
CAM = ['data-vid', '#video"', 'tài liệu của bạn', 'trong thư mục', 'Tài Liệu Ableton', '.pdf', 'Bài của bạn', 'Thư viện video']


def _mot_cho(s: str, pat: str, new: str) -> str:
    s, n = re.subn(pat, lambda _: new, s, flags=re.S)
    if n != 1:
        sys.exit(f'Cần đúng 1 chỗ, thấy {n}: {pat[:70]!r}')
    return s


def ban_cong_khai(s: str) -> str:
    for pat in BO:
        s = _mot_cho(s, pat, '')
    for old, new in CAU:
        s = _mot_cho(s, re.escape(old), new)
    s = s.replace(' Ảnh trong tài liệu của bạn.', '')

    # Hộp "Xem trong video" ở 4 bài kỹ thuật: đổi thành link tới ảnh từng bước
    for bai, buoc in (('7 (Mixing)', 6), ('7', 6), ('8 (Delay, Reverb)', 7), ('9 (Mastering)', 8)):
        s = _mot_cho(s, r'<div class="tip"><b>Xem trong video</b>Bài ' + re.escape(bai) + r': [^\n]*</div>', XEM_ANH % buoc)

    # Link tới phút trong video: cột cuối bảng phím tắt, "(1:22)" cuối câu, "Xem: ..." cuối chú thích ảnh
    vid = r'<a href="#video"[^>]*>[^<]*</a>'
    s = re.sub(r'<td>' + vid + r'</td></tr>', '</tr>', s)
    s = _mot_cho(s, r'<td>Lên/xuống nửa cung</td><td>Bài 3</td>', '<td>Lên/xuống nửa cung</td>')
    s = re.sub(r' \(' + vid + r'(, ' + vid + r')*\)', '', s)
    s = re.sub(r'( ?Video Cymatics \(tiếng Anh\)\.)? ?Xem(?: trong video)?: ' + vid + r'(, ' + vid + r')*\.', '', s)
    s = re.sub(r'(<figcaption>)Video Cymatics \(tiếng Anh\)\.', r'\1', s)
    s = s.replace('<figcaption></figcaption>', '')

    # Đánh số lại các mục sau mục đã bỏ
    s = re.sub(r'(<!-- =+ |<span class="num">)(\d+)(?= =+ -->|</span>)', lambda m: m[1] + str(int(m[2]) - (int(m[2]) > 25)), s)

    for c in CAM:
        if c in s:
            i = s.index(c)
            sys.exit(f'Còn sót câu ghi chép riêng {c!r}: …{s[max(0, i - 80):i + 80]!r}')
    return s
