'use client';
import { useState, useEffect } from 'react';

interface SystemInfo {
  platform: string;
  osType: string;
  release: string;
  hostname: string;
  cpuModel: string;
  cpuCores: number;
  totalMem: string;
  usedMem: string;
  freeMem: string;
  uptime: string;
}

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState('');
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loadingAuth, setLoadingAuth] = useState(false);
  const [info, setInfo] = useState<SystemInfo | null>(null);
  const [darkMode, setDarkMode] = useState(true);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoadingAuth(true);

    try {
      const res = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: isRegisterMode ? 'register' : 'login',
          username,
          password,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'حدث خطأ');
      } else if (isRegisterMode) {
        setSuccessMsg('تم إنشاء حسابك في قاعدة البيانات! يمكنك تسجيل الدخول الآن.');
        setIsRegisterMode(false);
        setPassword('');
      } else {
        setCurrentUser(data.user.username);
        setIsLoggedIn(true);
      }
    } catch {
      setError('تعذر الاتصال بالسيرفر');
    } finally {
      setLoadingAuth(false);
    }
  };

  const fetchSystemInfo = async () => {
    const res = await fetch('/api/system');
    const data = await res.json();
    setInfo(data);
  };

  useEffect(() => {
    if (!isLoggedIn) return;
    fetchSystemInfo();
    const interval = setInterval(fetchSystemInfo, 3000);
    return () => clearInterval(interval);
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <main
        className={`min-h-screen flex items-center justify-center p-4 font-sans transition-colors duration-300 ${
          darkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'
        }`}
        dir="rtl"
      >
        <div
          className={`p-8 rounded-2xl border w-full max-w-md shadow-xl transition-colors duration-300 ${
            darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
          }`}
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              متصل بقاعدة البيانات
            </span>
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${
                darkMode
                  ? 'bg-slate-700 border-slate-600 text-amber-300 hover:bg-slate-600'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي'}
            </button>
          </div>

          <h1 className={`text-2xl font-bold text-center mb-2 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
            {isRegisterMode ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
          </h1>
          <p className={`text-sm text-center mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            نظام مراقبة موارد السيرفر
          </p>

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className={`block text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                اسم المستخدم
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="أدخل اسم المستخدم"
                className={`w-full p-3 rounded-lg border focus:outline-none focus:border-cyan-400 ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
                required
              />
            </div>

            <div>
              <label className={`block text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                كلمة المرور
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="أدخل كلمة المرور"
                className={`w-full p-3 rounded-lg border focus:outline-none focus:border-cyan-400 ${
                  darkMode
                    ? 'bg-slate-900 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-300 text-slate-900'
                }`}
                required
              />
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}
            {successMsg && <p className="text-emerald-400 text-sm text-center">{successMsg}</p>}

            <button
              type="submit"
              disabled={loadingAuth}
              className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-slate-950 font-bold py-3 rounded-lg transition cursor-pointer"
            >
              {loadingAuth ? 'جاري التحقق...' : isRegisterMode ? 'حفظ الحساب في قاعدة البيانات' : 'دخول للنظام'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setIsRegisterMode(!isRegisterMode);
                setError('');
                setSuccessMsg('');
              }}
              className="text-sm text-cyan-400 hover:underline cursor-pointer"
            >
              {isRegisterMode ? 'لديك حساب بالفعل؟ سجل الدخول' : 'ليس لديك حساب؟ أنشئ حساباً جديداً الآن'}
            </button>
          </div>
        </div>
      </main>
    );
  }

  const cardStyle = darkMode
    ? 'bg-slate-800 p-5 rounded-xl border border-slate-700 transition-all duration-300 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer'
    : 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm transition-all duration-300 ease-out hover:scale-[1.03] hover:-translate-y-1 hover:border-cyan-500 hover:shadow-md cursor-pointer';

  const labelStyle = darkMode ? 'text-slate-400 text-sm' : 'text-slate-500 text-sm';

  return (
    <main
      className={`min-h-screen p-8 font-sans transition-colors duration-300 ${
        darkMode ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-900'
      }`}
      dir="rtl"
    >
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-wrap justify-between items-center gap-4 mb-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className={`text-3xl font-bold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
              مراقب موارد النظام
            </h1>

            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border ${
                darkMode
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              السيرفر متصل ({currentUser})
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-3 py-2 rounded-lg text-sm font-medium border transition cursor-pointer ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
            >
              {darkMode ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي'}
            </button>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="bg-red-500/20 hover:bg-red-500/30 text-red-500 border border-red-500/40 px-4 py-2 rounded-lg text-sm font-medium transition cursor-pointer"
            >
              تسجيل خروج
            </button>
          </div>
        </div>

        <p className={`mb-8 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          بيانات حية من نظام التشغيل (يتم التحديث كل 3 ثوانٍ)
        </p>

        {!info ? (
          <p className="text-lg">جاري تحميل بيانات النظام...</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={cardStyle}>
              <p className={labelStyle}>نظام التشغيل</p>
              <p className="text-xl font-semibold mt-1">
                {info.osType} ({info.platform})
              </p>
            </div>

            <div className={cardStyle}>
              <p className={labelStyle}>اسم الجهاز / السيرفر</p>
              <p className="text-xl font-semibold mt-1">{info.hostname}</p>
            </div>

            <div className={cardStyle}>
              <p className={labelStyle}>المعالج (CPU)</p>
              <p className="text-lg font-semibold mt-1">{info.cpuModel}</p>
              <p className={`text-sm mt-1 ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                عدد الأنوية: {info.cpuCores}
              </p>
            </div>

            <div className={cardStyle}>
              <p className={labelStyle}>الذاكرة العشوائية (RAM)</p>
              <p className="text-xl font-semibold mt-1">
                المستخدم: {info.usedMem} / {info.totalMem}
              </p>
              <p className={`text-sm mt-1 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                المتاح: {info.freeMem}
              </p>
            </div>

            <div className={`${cardStyle} md:col-span-2`}>
              <p className={labelStyle}>مدة تشغيل النظام (Uptime)</p>
              <p className="text-xl font-semibold mt-1">{info.uptime}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
