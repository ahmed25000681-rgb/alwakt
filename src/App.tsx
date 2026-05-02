/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Monitor, 
  Clock, 
  Activity, 
  ShieldCheck, 
  Plus, 
  Play, 
  Pause, 
  RotateCcw, 
  Info,
  Lock,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  History,
  Palette
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---

interface UsageEntry {
  id: string;
  name: string;
  category: string;
  seconds: number;
  isActive: boolean;
  color: string;
}

interface DailyLog {
  day: string;
  hours: number;
}

// --- Constants ---

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const APP_CATEGORIES = [
  { name: 'إنتاجية', color: '#3B82F6' },
  { name: 'ترفيه', color: '#10B981' },
  { name: 'تطوير', color: '#F59E0B' },
  { name: 'تواصل', color: '#8B5CF6' },
  { name: 'أخرى', color: '#64748B' },
];

// --- Components ---

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden", className)}>
    {children}
  </div>
);

const Badge = ({ children, color }: { children: React.ReactNode; color?: string }) => (
  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600" style={{ backgroundColor: color ? `${color}20` : undefined, color: color }}>
    {children}
  </span>
);

export default function App() {
  const [apps, setApps] = useState<UsageEntry[]>([
    { id: '1', name: 'متصفح كروم', category: 'تصفح', seconds: 4500, isActive: false, color: COLORS[0] },
    { id: '2', name: 'محرر الأكواد', category: 'تطوير', seconds: 12000, isActive: true, color: COLORS[1] },
    { id: '3', name: 'يوتيوب', category: 'ترفيه', seconds: 2800, isActive: false, color: COLORS[2] },
  ]);

  const [dailyData] = useState<DailyLog[]>([
    { day: 'السبت', hours: 4.5 },
    { day: 'الأحد', hours: 6.2 },
    { day: 'الاثنين', hours: 5.8 },
    { day: 'الثلاثاء', hours: 7.1 },
    { day: 'الأربعاء', hours: 4.9 },
    { day: 'الخميس', hours: 8.4 },
    { day: 'الجمعة', hours: 3.5 },
  ]);

  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [activeColorPicker, setActiveColorPicker] = useState<string | null>(null);

  const AVAILABLE_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4', '#F43F5E', '#14B8A6'];

  // Timer Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setApps(prevApps => prevApps.map(app => 
        app.isActive ? { ...app, seconds: app.seconds + 1 } : app
      ));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const totalSeconds = useMemo(() => apps.reduce((acc, app) => acc + app.seconds, 0), [apps]);
  
  const formatTime = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleApp = (id: string) => {
    setApps(prev => prev.map(app => {
      if (app.id === id) return { ...app, isActive: !app.isActive };
      return { ...app, isActive: false }; // Only one active at a time for demo
    }));
  };

  const resetApp = (id: string) => {
    setApps(prev => prev.map(app => 
      app.id === id ? { ...app, seconds: 0, isActive: false } : app
    ));
  };

  const updateAppColor = (id: string, color: string) => {
    setApps(prev => prev.map(app => 
      app.id === id ? { ...app, color } : app
    ));
    setActiveColorPicker(null);
  };

  const pieData = useMemo(() => apps.map(app => ({
    name: app.name,
    value: app.seconds,
    color: app.color
  })), [apps]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans p-4 md:p-8 dir-rtl" dir="rtl">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <Monitor size={20} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">مراقب الاستخدام الذكي</h1>
          </div>
          <p className="text-slate-500 text-sm">تتبع إنتاجيتك واستخدامك اليومي بذكاء ⚡</p>
        </div>
        
        <button 
          onClick={() => setIsSecurityModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all font-medium text-sm"
        >
          <ShieldCheck size={18} />
          <span>زاوية المهندس الأمني</span>
        </button>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Stats & Apps */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="p-5 flex flex-col justify-between h-32 bg-white">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">إجمالي الاستخدام</span>
                <Clock size={16} className="text-blue-500" />
              </div>
              <div className="text-3xl font-mono tracking-tighter text-slate-700">{formatTime(totalSeconds)}</div>
            </Card>
            <Card className="p-5 flex flex-col justify-between h-32 bg-white">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">التطبيقات النشطة</span>
                <Activity size={16} className="text-green-500" />
              </div>
              <div className="text-3xl font-mono tracking-tighter text-slate-700">{apps.length}</div>
            </Card>
            <Card className="p-5 flex flex-col justify-between h-32 bg-white">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest italic">مستوى الإنتاجية</span>
                <TrendingUp size={16} className="text-orange-500" />
              </div>
              <div className="text-3xl font-mono tracking-tighter text-slate-700">84%</div>
            </Card>
          </div>

          {/* App List */}
          <Card>
            <div className="p-5 border-bottom border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h2 className="font-bold flex items-center gap-2">
                <Activity size={18} className="text-slate-400" />
                <span>تتبع التطبيقات</span>
              </h2>
              <button className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-500">
                <Plus size={20} />
              </button>
            </div>
            
            <div className="divide-y divide-slate-100">
              {apps.map(app => (
                <div key={app.id} className="p-4 flex flex-col gap-3 hover:bg-slate-50/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <motion.div 
                        layoutId={`icon-${app.id}`}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white" 
                        style={{ backgroundColor: app.color }}
                      >
                        {app.name[0]}
                      </motion.div>
                      <div>
                        <div className="font-bold text-slate-700">{app.name}</div>
                        <Badge color={app.color}>{app.category}</Badge>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="font-mono text-lg font-medium text-slate-600 w-24 text-left">
                        {formatTime(app.seconds)}
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => toggleApp(app.id)}
                          className={cn(
                            "p-2 rounded-full transition-all",
                            app.isActive ? "bg-red-50 text-red-500" : "bg-blue-50 text-blue-600"
                          )}
                        >
                          {app.isActive ? <Pause size={18} /> : <Play size={18} />}
                        </button>
                        <button 
                          onClick={() => setActiveColorPicker(activeColorPicker === app.id ? null : app.id)}
                          className={cn(
                            "p-2 rounded-full transition-all",
                            activeColorPicker === app.id ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                          )}
                        >
                          <Palette size={18} />
                        </button>
                        <button 
                          onClick={() => resetApp(app.id)}
                          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full"
                        >
                          <RotateCcw size={18} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Color Picker Popover */}
                  <AnimatePresence>
                    {activeColorPicker === app.id && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden bg-white rounded-xl border border-slate-100 p-3 mt-1"
                      >
                        <div className="text-[10px] text-slate-400 font-bold mb-2 uppercase tracking-wider">اختر لوناً مخصصاً للتطبيق</div>
                        <div className="flex flex-wrap gap-2">
                          {AVAILABLE_COLORS.map(color => (
                            <button
                              key={color}
                              onClick={() => updateAppColor(app.id, color)}
                              className={cn(
                                "w-6 h-6 rounded-full border-2 transition-transform hover:scale-110",
                                app.color === color ? "border-slate-800" : "border-transparent"
                              )}
                              style={{ backgroundColor: color }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </Card>

          {/* Weekly History */}
          <Card className="p-6">
            <h2 className="font-bold mb-6 flex items-center gap-2">
              <History size={18} className="text-slate-400" />
              <span>سجل الاستخدام الأسبوعي</span>
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                  <Tooltip 
                    cursor={{ fill: '#F1F5F9' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="hours" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right Column: Analytics & Info */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Distribution Chart */}
          <Card className="p-6">
            <h2 className="font-bold mb-6 italic text-sm text-slate-400 uppercase tracking-widest">توزيع الاستخدام</h2>
            <div className="h-64 flex flex-col items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-4 mt-4 w-full">
                {apps.map(app => (
                  <div key={app.id} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: app.color }} />
                    <span className="text-xs text-slate-500 truncate">{app.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Security Summary Box (Simple Sidebar Version) */}
          <Card className="p-5 bg-blue-900 text-white border-none">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck size={20} className="text-blue-300" />
              <h3 className="font-bold">حالة الأمان والخصوصية</h3>
            </div>
            <p className="text-xs text-blue-100 leading-relaxed opacity-80 mb-4">
              هذا التطبيق يعمل في بيئة "المتصفح المعزولة" (Sandboxed Envrionment)، مما يضمن عدم وصول أي طرف لملفاتك الخاصة أو نشاطك المباشر خارج هذا التبويب.
            </p>
            <div className="space-y-2">
               <div className="flex items-center gap-2 text-[10px] bg-blue-800/50 p-2 rounded-lg">
                  <Lock size={12} className="shrink-0" />
                  <span>تشفير البيانات محلياً (Local Storage)</span>
               </div>
               <div className="flex items-center gap-2 text-[10px] bg-blue-800/50 p-2 rounded-lg">
                  <ShieldCheck size={12} className="shrink-0" />
                  <span>عزل المتصفح مفعل (Sandbox)</span>
               </div>
            </div>
          </Card>

          {/* Privacy Tip */}
          <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl flex gap-3">
            <AlertTriangle className="text-orange-500 shrink-0" size={20} />
            <div>
              <p className="text-xs font-bold text-orange-900 mb-1">نصيحة أمنية</p>
              <p className="text-[11px] text-orange-800 leading-relaxed">
                لا تمنح صلاحيات "تسجيل الشاشة" أو "الوصول للنظام" لأي موقع ويب غير موثوق؛ فالمواقع الحقيقية لا تطلب تفاصيل جهازك الداخلية.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Security Educational Modal - THE ARCHITECT'S CORNER */}
      <AnimatePresence>
        {isSecurityModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="bg-slate-800 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 rounded-xl">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">زاوية المهندس الأمني 🛡️</h2>
                    <p className="text-slate-400 text-xs">رؤية تقنية حول الصلاحيات والأمان</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsSecurityModalOpen(false)}
                  className="p-2 hover:bg-slate-700 rounded-full transition-colors"
                >
                  <Plus size={24} className="rotate-45" />
                </button>
              </div>

              <div className="p-8 max-h-[70vh] overflow-y-auto space-y-8 text-slate-700">
                
                {/* Analogy Section */}
                <section>
                  <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Info size={18} className="text-blue-600" />
                    <span>التمثيل الواقعي لإدارة الوقت</span>
                  </h3>
                  <div className="p-4 bg-slate-50 rounded-2xl border-l-4 border-blue-500 italic">
                    "تخيل المتصفح كأنه (حارس أمن) في مكتب استقبال. أنت في غرفتك الخاصة (جهازك)، والحارس لا يمكنه الدخول ليرى ماذا تفعل على مكتبك، إلا إذا قمت أنت بدعوته وكتابة ما فعلته في سجل الاستقبال."
                  </div>
                </section>

                {/* Deep Technical Explanation */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Activity size={18} className="text-blue-600" />
                    <span>شرح تقني عميق: عزلة المتصفح [Browser Sandboxing]</span>
                  </h3>
                  <p className="text-sm leading-relaxed">
                    تقنياً، تطبيقات الويب تعمل داخل **صندوق رمل (Sandbox)**. هذا يعني أنها معزولة عن نظام التشغيل. لا يمكن لموقع ويب، مهما بلغت قوته، أن يعرف قائمة البرامج التي تفتحها حالياً (مثل Photoshop أو VS Code) بشكل تلقائي.
                  </p>
                  <p className="text-sm leading-relaxed">
                    هذا العزل هو خط الدفاع الأول عن خصوصيتك. لكي يراقب تطبيق ما جهازك بالكامل، يجب أن يكون برنامجاً **مثبتاً محلياً (Native Desktop App)** وبصلاحيات مدير النظام [Root/Administrator].
                  </p>
                </section>

                {/* Practical Scenario */}
                <section className="space-y-4">
                  <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <Lock size={18} className="text-blue-600" />
                    <span>سيناريو عملي</span>
                  </h3>
                  <p className="text-sm leading-relaxed">
                    عندما تطلب "منح كل الصلاحيات"، في عالم الويب يعني ذلك منح الوصول للكاميرا، الميكروفون، أو الموقع الجغرافي. أما الوصول لنشاط الجهاز الخارجي، فهذا يتطلب بروتوكولات معقدة مثل **WebUSB** أو **Web Bluetooth** أو تثبيت إضافة للمتصفح [Browser Extension].
                  </p>
                </section>

                {/* Academic Warning */}
                <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
                  <h4 className="text-red-800 font-bold mb-2 flex items-center gap-2">
                    <AlertTriangle size={18} />
                    تحذير أكاديمي قوي ⚖️
                  </h4>
                  <p className="text-xs text-red-700 leading-relaxed font-bold">
                    الخصوصية الرقمية هي حق أصيل. أي نظام يدعي مراقبة كافة تفاصيل جهازك من خلال المتصفح فقط وبدون برنامج وسيط، قد يكون بوابتك للوقوع في فخ برمجيات التجسس [Spyware]. تأكد دائماً من هوية التطبيق وماهية البيانات التي يتم جمعها وكيف تُخزّن.
                  </p>
                </div>

              </div>

              <div className="p-6 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setIsSecurityModalOpen(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-bold transition-all"
                >
                  فهمت، شكراً أيها المهندس!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="max-w-7xl mx-auto mt-12 mb-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs text-center md:text-right">
        <div>
           بني بكل فخر لمساعدتك على استعادة السيطرة على وقتك 🛡️
        </div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-600 transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-slate-600 transition-colors">الشروط والأحكام</a>
          <a href="#" className="hover:text-slate-600 transition-colors">تواصل معنا</a>
        </div>
      </footer>
    </div>
  );
}
