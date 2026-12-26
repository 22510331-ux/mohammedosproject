import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-8">
            <div className="bg-slate-900 p-5 rounded-2xl border border-slate-700 flex items-center justify-center">
              <Image
                src="/globe.svg"
                alt="شعار النظام"
                width={72}
                height={72}
                className="invert"
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-cyan-400 mb-2">
                حول نظام الإدارة والمراقبة
              </h1>
              <p className="text-slate-400 leading-relaxed">
                منصة ويب متكاملة مبنية باستخدام إطار العمل Next.js، تجمع بين مراقبة موارد السيرفر الحية وإدارة سجلات الصيانة عبر قاعدة بيانات سحابية.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
              <p className="text-2xl mb-2">⚡</p>
              <h2 className="font-bold text-cyan-400 mb-1">Next.js App Router</h2>
              <p className="text-sm text-slate-400">
                تنقل سريع بين الصفحات مع واجهات برمجية مدمجة (API Routes).
              </p>
            </div>

            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
              <p className="text-2xl mb-2">🖥️</p>
              <h2 className="font-bold text-cyan-400 mb-1">مراقبة النظام</h2>
              <p className="text-sm text-slate-400">
                قراءة حية لمواصفات المعالج، الذاكرة العشوائية، ووقت تشغيل النظام.
              </p>
            </div>

            <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
              <p className="text-2xl mb-2">🗄️</p>
              <h2 className="font-bold text-cyan-400 mb-1">Render PostgreSQL</h2>
              <p className="text-sm text-slate-400">
                تخزين واسترجاع وحذف البيانات بشكل دائم من قاعدة بيانات سحابية.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-700">
            <Link
              href="/"
              className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold px-5 py-2.5 rounded-lg transition"
            >
              الانتقال لمراقب النظام
            </Link>
            <Link
              href="/tasks"
              className="bg-slate-700 hover:bg-slate-600 text-white font-medium px-5 py-2.5 rounded-lg transition"
            >
              فتح سجل المهام
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
