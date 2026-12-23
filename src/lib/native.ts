// Phần chỉ chạy trong app Android (đóng gói bằng Capacitor): lưu file, nút quay lại, màu thanh trạng thái.
// Trên web thường thì IS_APP = false và các hàm ở đây không làm gì.
import { Capacitor } from '@capacitor/core';

export const IS_APP = Capacitor.isNativePlatform();

const toBase64 = (blob: Blob) => new Promise<string>((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok((r.result as string).split(',')[1]);
  r.onerror = () => fail(r.error);
  r.readAsDataURL(blob);
});

/** WebView không tải được link blob:, nên ghi ra file tạm rồi mở bảng chia sẻ để người dùng chọn nơi lưu. */
export async function shareFile(blob: Blob, name: string) {
  const [{ Directory, Filesystem }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')]);
  const path = name.replace(/[\\/:*?"<>|]/g, '-');
  const { uri } = await Filesystem.writeFile({ path, data: await toBase64(blob), directory: Directory.Cache });
  try { await Share.share({ files: [uri] }); } catch { /* người dùng đóng bảng chia sẻ */ }
}

/** Đổi màu chữ và biểu tượng của thanh trạng thái theo chế độ sáng/tối của web. */
export async function setBars(light: boolean) {
  if (!IS_APP) return;
  const { SystemBars, SystemBarsStyle } = await import('@capacitor/core');
  await SystemBars.setStyle({ style: light ? SystemBarsStyle.Light : SystemBarsStyle.Dark });
}

/** Gọi một lần khi mở app. */
export async function initNative() {
  if (!IS_APP) return;
  // Mọi thẻ <a download href="blob:..."> trong trang đều đi qua bảng chia sẻ.
  document.addEventListener('click', async e => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[download]');
    if (!a?.href.startsWith('blob:')) return;
    e.preventDefault();
    try { await shareFile(await (await fetch(a.href)).blob(), a.download); }
    catch (err) { alert('Chưa lưu được tệp: ' + (err as Error).message); }
  }, true);
  const { App } = await import('@capacitor/app');
  // Nút quay lại: đóng ngăn kéo đang mở, rồi lùi trang, hết trang thì thoát app.
  App.addListener('backButton', ({ canGoBack }) => {
    const open = document.querySelector<HTMLDialogElement>('dialog[open]');
    if (open) { if (open.dispatchEvent(new Event('cancel', { cancelable: true }))) open.close(); }
    else if (canGoBack) history.back();
    else App.exitApp();
  });
}
