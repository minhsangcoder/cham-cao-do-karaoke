// Chọn chế độ của mục Phối nhạc: Người mới (nhạc cụ cơ bản) hay Dân chuyên (đủ mọi nhạc cụ). Lưu trên máy.
import { useBeat } from './store';

export default function ModeSwitch() {
  const { st, pro } = useBeat();
  return (
    <div className="seg" role="group" aria-label="Chế độ">
      <button type="button" aria-pressed={!pro} onClick={() => st.setPro(false)}>Người mới</button>
      <button type="button" aria-pressed={pro} onClick={() => st.setPro(true)}>Dân chuyên</button>
    </div>
  );
}
