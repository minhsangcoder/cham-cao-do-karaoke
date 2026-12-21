// Giao diện chung cho nơi lưu dữ liệu đồng bộ. Đổi Firebase sang dịch vụ khác (Supabase...)
// chỉ cần viết một file mới cài đặt SyncBackend rồi đổi dòng import trong sync.ts.

export interface BackendUser { id: string; name: string; email: string; photo: string | null }
/** Một mục dữ liệu: v là chuỗi JSON của một khóa localStorage, t là thời điểm sửa (ms). */
export interface Entry { v: string; t: number }

export interface SyncBackend {
  /** Báo khi đăng nhập/đăng xuất (kể cả lúc mở trang đã đăng nhập sẵn). */
  onAuth(cb: (u: BackendUser | null) => void): void;
  login(): Promise<void>;
  logout(): Promise<void>;
  /** Nghe dữ liệu của người dùng. Lần gọi đầu nhận toàn bộ, sau đó chỉ nhận mục thay đổi. Trả về hàm hủy. */
  watch(uid: string, cb: (changes: Map<string, Entry>, first: boolean) => void, onErr: (e: Error) => void): () => void;
  put(uid: string, key: string, e: Entry): Promise<void>;
  /** Xóa mọi dữ liệu của người dùng trên server rồi xóa luôn tài khoản đăng nhập. */
  deleteAccount(uid: string): Promise<void>;
}
