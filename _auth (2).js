import { timingSafeEqual } from 'node:crypto';

// Mật khẩu chủ trang. Chỉ nằm ở server, KHÔNG đưa vào index.html.
// Chỉ dùng mật khẩu này, bỏ qua biến môi trường ADMIN_PASSWORD trên Vercel.
const PASSWORD = '特鲁_TRUE_vulaerADMIN_PASSWORD请为自己而活而不是为了别人不要做那些连自己都不知道意义何在的事情';

export function okPw(given) {
  const norm = (x) => String(x || '').normalize('NFC').trim();
  const a = Buffer.from(norm(given));
  const b = Buffer.from(norm(PASSWORD));
  return a.length === b.length && timingSafeEqual(a, b);
}

// Header HTTP không chứa được chữ Hán, nên client gửi dạng encodeURIComponent.
export function fromHeader(v) {
  try { return decodeURIComponent(String(v || '')); } catch (e) { return ''; }
}
