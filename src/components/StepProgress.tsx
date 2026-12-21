// Thanh tiến trình khi đang xử lý file: thanh chạy + dòng chữ đang làm gì.
export default function StepProgress({ text, p, width }: { text: string; p: number; width?: number }) {
  const w = width ?? Math.round(Math.min(1, p) * 100);
  return (
    <div className="stack tight">
      <div className="bar"><i style={{ width: w + '%' }} /></div>
      <p className="small muted">{text}{p > 0 && p < 1 ? ' ' + Math.round(p * 100) + '%' : ''}</p>
    </div>
  );
}
