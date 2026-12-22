// Phần Loại giọng trong Kiến thức âm nhạc: bản đồ giọng trên piano, bảng quãng từng loại, cách chọn tông và đệm hợp âm theo giọng.
import { VOICE_NOTE, VOICE_TYPES } from '../../content/giong-hat';
import { noteName, solName } from '../../lib/audio';
import VoiceMap from '../../components/VoiceMap';

const nm = (m: number) => `${noteName(m)} (${solName(m)})`;

export default function VoiceTypes() {
  return (
    <section className="stack">
      <p className="muted">Giọng hát thường chia thành 3 loại giọng nữ và 3 loại giọng nam theo quãng (từ nốt thấp nhất đến cao nhất hát được) và vùng hát thoải mái. Nốt viết kiểu C4 = Đô giữa đàn piano.</p>
      <div className="card"><VoiceMap /></div>
      <div className="card stack">
        <h2>Bảng các loại giọng</h2>
        <div className="scroll"><table>
          <thead><tr><th>Loại giọng</th><th>Quãng thường gặp</th><th>Vùng thoải mái</th><th>Nghe ra sao</th><th>Tiêu biểu</th></tr></thead>
          <tbody>{VOICE_TYPES.map(v => (
            <tr key={v.id}>
              <td><b>{v.name}</b><br /><span className="tiny muted">{v.en}</span></td>
              <td>{nm(v.low)} – {nm(v.high)}</td>
              <td>{nm(v.comfLow)} – {nm(v.comfHigh)}</td>
              <td className="small">{v.sound}</td>
              <td className="small">{v.singers}</td>
            </tr>
          ))}</tbody>
        </table></div>
        <p className="small muted">{VOICE_NOTE}</p>
      </div>
      <div className="card stack">
        <h2>Quãng giọng, tông và hợp âm</h2>
        <ul className="bullets">
          <li><b>Hợp âm đi theo tông, không theo loại giọng.</b> Bài ở tông Đô trưởng thì nam hay nữ đều đệm C, Am, F, G. Đổi sang tông khác thì cả giai điệu và hợp âm cùng dời một khoảng như nhau.</li>
          <li><b>Quãng giọng quyết định tông nào hát vừa sức.</b> Lấy nốt cao nhất và thấp nhất của bài, dời tông sao cho cả bài nằm gần vùng thoải mái của giọng mình. Nốt cao nhất nên chạm tới đầu trên vùng thoải mái, không vượt quá 2–3 nửa cung.</li>
          <li><b>Nam và nữ hát cùng bài thường cách nhau khoảng 4 đến 7 nửa cung</b> (ví dụ nam hát Đô trưởng thì nữ hay hát Fa hoặc Sol trưởng), hoặc cùng tông nhưng nữ hát cao hơn một quãng 8.</li>
          <li><b>Đặt hợp âm đệm tránh vùng giọng.</b> Giọng trầm thì đàn hợp âm cao lên, giọng cao thì đàn hợp âm thấp xuống, để giọng hát không bị lấp.</li>
        </ul>
        <div className="scroll"><table>
          <thead><tr><th>Loại giọng</th><th>Đệm hợp âm cho hợp</th></tr></thead>
          <tbody>{VOICE_TYPES.map(v => <tr key={v.id}><td><b>{v.name}</b></td><td className="small">{v.accomp}</td></tr>)}</tbody>
        </table></div>
      </div>
    </section>
  );
}
