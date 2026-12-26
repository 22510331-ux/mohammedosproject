import { NextResponse } from 'next/server';
import pool from '@/lib/db';

async function ensureUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

export async function POST(request: Request) {
  try {
    await ensureUsersTable();
    const { action, username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json({ error: 'يرجى إدخال اسم المستخدم وكلمة المرور' }, { status: 400 });
    }

    if (action === 'register') {
      const existing = await pool.query('SELECT id FROM users WHERE username = $1', [username.trim()]);
      if (existing.rows.length > 0) {
        return NextResponse.json({ error: 'اسم المستخدم مسجل مسبقاً' }, { status: 400 });
      }
      await pool.query(
        'INSERT INTO users (username, password) VALUES ($1, $2)',
        [username.trim(), password]
      );
      return NextResponse.json({ success: true, message: 'تم إنشاء الحساب في قاعدة البيانات بنجاح' });
    }

    const user = await pool.query(
      'SELECT id, username FROM users WHERE username = $1 AND password = $2',
      [username.trim(), password]
    );

    if (user.rows.length === 0) {
      return NextResponse.json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة في قاعدة البيانات' }, { status: 401 });
    }

    return NextResponse.json({ success: true, user: user.rows[0] });
  } catch (error) {
    return NextResponse.json({ error: 'خطأ في الاتصال بقاعدة البيانات' }, { status: 500 });
  }
}
