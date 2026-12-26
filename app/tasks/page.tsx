'use client';
import { useState, useEffect } from 'react';

interface Task {
  id: number;
  title: string;
  created_at: string;
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadTasks = async () => {
    try {
      const res = await fetch('/api/tasks');
      const data = await res.json();
      if (Array.isArray(data)) {
        setTasks(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim() || saving) return;
    setSaving(true);
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask }),
      });
      if (res.ok) {
        setNewTask('');
        await loadTasks();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTask = async (id: number) => {
    await fetch(`/api/tasks?id=${id}`, { method: 'DELETE' });
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <main className="min-h-screen bg-slate-900 text-white p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-cyan-400">
            سجل مهام وصيانة السيرفر
          </h1>
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-xs">
            متصل بـ Render PostgreSQL
          </span>
        </div>
        <p className="text-slate-400 mb-8">
          إضافة وقراءة وحذف السجلات مباشرة من قاعدة البيانات السحابية
        </p>

        <form onSubmit={handleAddTask} className="flex gap-3 mb-8">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="اكتب مهمة صيانة أو ملاحظة جديدة للسيرفر..."
            className="flex-1 p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-cyan-400"
            required
          />
          <button
            type="submit"
            disabled={saving}
            className="bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition cursor-pointer"
          >
            {saving ? 'جاري الحفظ...' : '+ إضافة'}
          </button>
        </form>

        {loading ? (
          <p className="text-slate-400">جاري جلب البيانات من قاعدة البيانات...</p>
        ) : tasks.length === 0 ? (
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center text-slate-400">
            لا توجد مهام مسجلة حالياً. أضف أول مهمة من الأعلى!
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <div
                key={task.id}
                className="bg-slate-800 p-4 rounded-xl border border-slate-700 flex justify-between items-center transition hover:border-cyan-500/50"
              >
                <div>
                  <p className="font-semibold text-lg">{task.title}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    رقم السجل: #{task.id} • {new Date(task.created_at).toLocaleString('ar-EG')}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="bg-red-500/15 hover:bg-red-500/25 text-red-400 border border-red-500/30 px-3 py-1.5 rounded-lg text-sm transition cursor-pointer"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
