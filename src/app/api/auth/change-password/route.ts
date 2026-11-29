import { NextResponse } from 'next/server';
import { currentUser } from '@/lib/auth';
import { getDb, hashPassword, verifyPassword } from '@/lib/db';
export const runtime = 'nodejs';
export async function POST(req: Request) {
  const user = currentUser();
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json().catch(() => null);
  const currentPassword = String(body?.currentPassword || '');
  const newPassword = String(body?.newPassword || '');
  const confirmPassword = String(body?.confirmPassword || '');
  if (newPassword.length < 8) return NextResponse.json({ error: 'كلمة المرور الجديدة يجب ألا تقل عن 8 أحرف.' }, { status: 400 });
  if (newPassword !== confirmPassword) return NextResponse.json({ error: 'تأكيد كلمة المرور غير مطابق.' }, { status: 400 });
  const db = getDb();
  const row = db.prepare('SELECT password_hash FROM users WHERE id = ?').get(user.id) as { password_hash: string } | undefined;
  if (!row || !verifyPassword(currentPassword, row.password_hash)) return NextResponse.json({ error: 'كلمة المرور الحالية غير صحيحة.' }, { status: 400 });
  db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(hashPassword(newPassword), user.id);
  return NextResponse.json({ ok: true, message: 'تم تغيير كلمة المرور بنجاح.' });
}
