# Làm lại public/nhan-dien/nhac-cu.onnx: lấy mô hình nghe EfficientAT (MIT), dạy lớp phân loại 20 nhạc cụ trên OpenMIC-2018 (CC BY 4.0).
# Cần: pip install numpy scikit-learn onnx onnxruntime pyarrow soundfile
# Tải trước vào một thư mục (khoảng 2,4 GB):
#   efficientat-mn10-as.onnx   từ https://huggingface.co/Chris-Kode/efficientat-mn10-as-onnx
#   shard_train_0.parquet, shard_test_0.parquet   từ https://huggingface.co/datasets/CPJKU/openmic (thư mục data)
# Chạy: python3 scripts/nhan-dien/lam_mo_hinh.py <thư mục đó>   (máy 4 nhân mất khoảng 6 phút)
import io
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import numpy as np
import onnx
import onnxruntime as ort
import pyarrow.parquet as pq
import soundfile as sf
from onnx import TensorProto as TP, helper, numpy_helper as nh
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import average_precision_score

LABELS = ['accordion', 'banjo', 'bass', 'cello', 'clarinet', 'cymbals', 'drums', 'flute', 'guitar', 'mallet', 'mandolin', 'organ',
          'piano', 'sax', 'synth', 'trombone', 'trumpet', 'ukulele', 'violin', 'voice']  # cùng thứ tự với segments.ts
SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parents[2] / 'public/nhan-dien/nhac-cu.onnx'
FEAT, SCORE = 'hardswish_20', 'linear_17'   # đầu vào và đầu ra của lớp phân loại cuối trong mô hình gốc
net = None


def start():
    """Mỗi tiến trình mở mô hình một lần, thêm đầu ra là 1280 đặc trưng trước lớp cuối."""
    global net
    m = onnx.load(SRC / 'efficientat-mn10-as.onnx')
    m.graph.output.append(helper.make_tensor_value_info(FEAT, TP.FLOAT, None))
    o = ort.SessionOptions()
    o.intra_op_num_threads = 1
    net = ort.InferenceSession(m.SerializeToString(), o)


def feature(mp3):
    x = sf.read(io.BytesIO(mp3), dtype='float32', always_2d=True)[0].mean(1)[:320000]
    return net.run([FEAT], {'samples': np.pad(x, (0, 320000 - len(x)))[None]})[0][0]


def load(split):
    t = pq.read_table(SRC / f'shard_{split}_0.parquet')
    with ProcessPoolExecutor(4, initializer=start) as p:
        x = np.stack(list(p.map(feature, (v.as_py() for v in t['mp3_bytes']), chunksize=16)))
    return x, np.array(t['true'].to_pylist()) > 0.5, np.array(t['mask'].to_pylist()) > 0


def fit(x, y, known):
    """Mỗi nhạc cụ một bộ phân loại, chỉ học từ các đoạn đã được người nghe gắn nhãn cho nhạc cụ đó."""
    mu, sd = x.mean(0), x.std(0) + 1e-3
    z, w, b = (x - mu) / sd, [], []
    for c in range(len(LABELS)):
        m = LogisticRegression(C=0.0015, max_iter=300).fit(z[known[:, c]], y[known[:, c], c])
        w.append(m.coef_[0] / sd)
        b.append(m.intercept_[0] - (m.coef_[0] / sd * mu).sum())
    return np.stack(w).astype('f4'), np.array(b, 'f4')


def save(w, b):
    m = onnx.load(SRC / 'efficientat-mn10-as.onnx')
    g = m.graph
    last = next(n for n in g.node if SCORE in n.output)
    old = {i.name: i for i in g.initializer}
    old[last.input[1]].CopyFrom(nh.from_array(w, last.input[1]))
    old[last.input[2]].CopyFrom(nh.from_array(b, last.input[2]))
    # Mô hình gốc ghi cứng 527 nhãn ở bước Reshape cuối, bỏ bước này
    sig = next(n for n in g.node if 'probabilities' in n.output)
    cut = next(n for n in g.node if sig.input[0] in n.output)
    g.initializer.remove(old[cut.input[1]])
    g.node.remove(cut)
    sig.input[0] = SCORE
    del g.output[:], g.value_info[:]
    g.output.append(helper.make_tensor_value_info('probabilities', TP.FLOAT, ['windows', len(LABELS)]))
    # Lưu trọng số 16 bit cho nhẹ một nửa, lúc chạy đổi lại 32 bit
    casts = []
    for i in g.initializer:
        if i.data_type == TP.FLOAT and np.prod(i.dims) > 256:
            name = i.name
            i.CopyFrom(nh.from_array(nh.to_array(i).astype('f2'), name + '.f16'))
            casts.append(helper.make_node('Cast', [name + '.f16'], [name], to=TP.FLOAT))
    nodes = casts + list(g.node)
    del g.node[:], m.metadata_props[:]
    g.node.extend(nodes)
    for n in g.node:
        n.doc_string = ''
        del n.metadata_props[:]
    onnx.checker.check_model(m)
    onnx.save(m, OUT)


if __name__ == '__main__':
    (xa, ya, ka), (xb, yb, kb) = load('train'), load('test')
    w, b = fit(xa, ya, ka)
    ap = [average_precision_score(yb[kb[:, c], c], (xb @ w.T + b)[kb[:, c], c]) for c in range(len(LABELS))]
    print('Điểm AP trên phần kiểm tra (chưa học):', {n: round(v, 2) for n, v in zip(LABELS, ap)}, 'trung bình', round(float(np.mean(ap)), 3))
    save(*fit(np.concatenate([xa, xb]), np.concatenate([ya, yb]), np.concatenate([ka, kb])))   # bản dùng thật học cả hai phần
    print('Đã ghi', OUT, OUT.stat().st_size // 1024, 'KB')
