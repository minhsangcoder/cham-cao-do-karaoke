// Đường dẫn trong mục Học chơi nhạc cụ, gom một chỗ để các trang link đúng.
export const HOME = '/nhac-cu';
export const coursePath = (khoa: string) => `${HOME}/${khoa}`;
export const lessonPath = (khoa: string, bai: string) => `${HOME}/${khoa}/${bai}`;
