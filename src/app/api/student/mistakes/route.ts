import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { getDb } from '@/lib/db';
export const runtime = 'nodejs';
export async function GET() {
  const user = requireRole('student');
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const mistakes = getDb().prepare(`
    SELECT id, topic, question, wrong_answer AS wrongAnswer,
           correct_answer AS correctAnswer, date, academic_year AS year, note
    FROM mistakes WHERE user_id = ? ORDER BY date DESC, rowid DESC
  `).all(user.id);
  return NextResponse.json({ mistakes });
}
