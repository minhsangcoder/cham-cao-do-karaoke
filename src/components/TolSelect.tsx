// Ô chọn độ khắt khe khi chấm nốt (bao nhiêu cent thì tính là đúng).
export default function TolSelect({ id, value, onChange, disabled }: { id: string; value: number; onChange: (v: number) => void; disabled?: boolean }) {
  return (
    <div>
      <label htmlFor={id}>Độ khắt khe</label>
      <select id={id} value={value} disabled={disabled} onChange={e => onChange(+e.target.value)}>
        <option value={50}>Dễ (±50 cent)</option><option value={30}>Vừa (±30 cent)</option><option value={20}>Khó (±20 cent)</option>
      </select>
    </div>
  );
}
