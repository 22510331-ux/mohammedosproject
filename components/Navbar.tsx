'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition ${
      pathname === path
        ? 'bg-cyan-500 text-slate-950 font-bold'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <nav className="bg-slate-950 border-b border-slate-800 px-6 py-4" dir="rtl">
      <div className="max-w-4xl mx-auto flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-lg">
          <span>🖥️</span>
          <span>نظام الإدارة والمراقبة</span>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/" className={linkClass('/')}>
            📊 مراقب النظام
          </Link>
          <Link href="/tasks" className={linkClass('/tasks')}>
            🗄️ قاعدة البيانات (المهام)
          </Link>
          <Link href="/about" className={linkClass('/about')}>
            ℹ️ حول المشروع
          </Link>
        </div>
      </div>
    </nav>
  );
}
