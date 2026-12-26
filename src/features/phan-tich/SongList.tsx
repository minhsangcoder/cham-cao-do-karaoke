// Các bài đã phân tích (lưu trên máy), bấm Mở lại để xem ngay mà không phải chọn file và chờ AI.
import CardHead from '../../components/CardHead';
import { fmt } from '../../lib/time';
import type { SongRow } from '../../lib/songs';
import css from './PhanTich.module.css';

const KIND: Record<string, string> = { 'ca-si': 'Bản ca sĩ', karaoke: 'Karaoke', giong: 'Giọng mộc' };
interface Props { songs: SongRow[]; busy: boolean; onOpen: (x: SongRow) => void; onRemove: (x: SongRow) => void }

export default function SongList({ songs, busy, onOpen, onRemove }: Props) {
  if (!songs.length) return null;
  return (
    <section className="card stack">
      <CardHead title="Bài đã phân tích" info="Kết quả và tiếng của 20 bài gần nhất nằm trên máy này, không gửi đi đâu. Xóa dữ liệu trình duyệt thì các bài này cũng mất." />
      <div className="scroll">
        <table className="rtable">
          <thead><tr><th>Bài</th><th>Loại</th><th>Tông</th><th>Nhịp</th><th>Dài</th><th>Ngày</th><th></th></tr></thead>
          <tbody>
            {songs.map(x => (
              <tr key={x.id}>
                <td data-l="Bài">{x.name}</td><td data-l="Loại">{KIND[x.kind] ?? ''}</td><td data-l="Tông">{x.key}</td><td data-l="Nhịp">{x.bpm} BPM</td>
                <td data-l="Dài">{fmt(Math.round(x.dur)).replace(/\.\d$/, '')}</td><td data-l="Ngày">{x.date}</td>
                <td data-l="">
                  <div className={css.actions}>
                    <button type="button" className="btn-outline" disabled={busy} aria-label={`Mở lại ${x.name}`} onClick={() => onOpen(x)}>Mở lại</button>
                    <button type="button" className="btn-outline" aria-label={`Xóa ${x.name}`} onClick={() => onRemove(x)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
