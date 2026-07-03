"use client";
import { motion } from "motion/react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import {
  Users, Briefcase, GraduationCap, Building2, TrendingUp, Activity,
  Zap, AlertTriangle, ArrowUpRight, Brain, Globe2, Clock,
} from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const B   = { navy: "#0F2347", teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", silver: "#94A3B8" };

// ─── Mock Data ────────────────────────────────────────────────────────────────
const growthData = [
  { m: "Jan", users: 18400, jobs: 2100 }, { m: "Feb", users: 21000, jobs: 2400 },
  { m: "Mar", users: 24500, jobs: 2800 }, { m: "Apr", users: 28000, jobs: 3100 },
  { m: "May", users: 32000, jobs: 3600 }, { m: "Jun", users: 38500, jobs: 4200 },
];

const recentActivity = [
  { emoji: "🎓", ar: "أحمد حسن سجّل كطالب في علوم الحاسب",             en: "Ahmed Hassan registered as CS student",              role: "student", time: "2m" },
  { emoji: "🏢", ar: "أرامكو السعودية نشرت وظيفة عالم بيانات أول",       en: "Saudi Aramco posted Senior Data Scientist job",       role: "company",    time: "7m" },
  { emoji: "🤖", ar: "محرك AI حلّل 128 سيرة ذاتية بنجاح",               en: "AI Engine analyzed 128 CVs successfully",             role: "ai",         time: "15m" },
  { emoji: "🏛️", ar: "جامعة الملك عبدالعزيز انضمت للمنصة",              en: "King Abdulaziz University joined the platform",       role: "university", time: "1h" },
  { emoji: "💼", ar: "تمت 47 مطابقة وظيفية ناجحة في آخر ساعة",          en: "47 successful job matches in the last hour",          role: "ai",         time: "1h" },
  { emoji: "⚠️", ar: "استخدام محرك AI وصل 91% — مراقبة جارية",          en: "AI Engine CPU reached 91% — monitoring active",       role: "alert",      time: "2h" },
];

const topStats = [
  { ar: "مجموع المستخدمين", en: "Total Users",           value: "2,412,845", change: "+12.4%", up: true, icon: Users,         color: B.teal   },
  { ar: "وظائف نشطة",      en: "Active Jobs",           value: "18,429",     change: "+8.2%",  up: true, icon: Briefcase,      color: B.purple },
  { ar: "طلاب مسجلون",     en: "Registered Students",   value: "1,840,200",  change: "+15.1%", up: true, icon: GraduationCap,  color: B.green  },
  { ar: "شركات شريكة",     en: "Partner Companies",     value: "18,432",     change: "+5.6%",  up: true, icon: Building2,      color: B.silver },
];

const platformHealth = [
  { ar: "API Servers",         en: "API Servers",         pct: 78, color: B.teal   },
  { ar: "محرك AI",             en: "AI Engine",           pct: 91, color: "#F59E0B" },
  { ar: "قاعدة البيانات",     en: "Database Cluster",    pct: 45, color: B.green  },
  { ar: "شبكة CDN",           en: "CDN Network",         pct: 31, color: B.purple },
];

const roleColor: Record<string, string> = { student: B.teal, company: B.purple, university: B.green, ai: "#A78BFA", alert: "#F59E0B" };

// ─── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-4 py-3" style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: `0 8px 24px rgba(15,35,71,0.08)`, fontSize: "0.8125rem" }}>
      <p style={{ fontWeight: 600, color: "var(--foreground)", marginBottom: "6px" }}>{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.stroke || p.fill }}>{p.name}: <strong>{p.value?.toLocaleString()}</strong></p>
      ))}
    </div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const { isRTL, lang } = useLanguage();

  return (
    <div className="p-5 md:p-7 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-7 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.03em", marginBottom: "4px" }}>
            {lang === "ar" ? "لوحة تحكم المنصة" : "Platform Control Center"}
          </h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
            {lang === "ar" ? "نظرة شاملة على أداء مدار في الوقت الفعلي" : "Real-time overview of MADAR platform performance"}
          </p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ background: "rgba(15,168,120,0.1)", border: "1px solid rgba(15,168,120,0.2)" }}>
          <Activity size={14} style={{ color: B.green }} />
          <span style={{ fontSize: "0.75rem", color: B.green, fontWeight: 600 }}>
            {lang === "ar" ? "جميع الخدمات تعمل" : "All Services Operational"}
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {topStats.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3, boxShadow: `0 8px 24px ${s.color}15` }}
              className="rounded-2xl p-5 relative overflow-hidden"
              style={{ background: "var(--card)", border: `1px solid var(--border)` }}>
              {/* Glow */}
              <div className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl pointer-events-none" style={{ background: `${s.color}08` }} />
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}10`, border: `1px solid ${s.color}20` }}>
                  <Icon size={18} style={{ color: s.color }} />
                </div>
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: "rgba(15,168,120,0.1)" }}>
                  <ArrowUpRight size={12} style={{ color: B.green }} />
                  <span style={{ fontSize: "0.7rem", color: B.green, fontWeight: 700 }}>{s.change}</span>
                </div>
              </div>
              <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--foreground)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "4px" }}>{s.value}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? s.ar : s.en}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">

        {/* Area Chart — 2/3 width */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="xl:col-span-2 rounded-2xl p-5"
          style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 20px rgba(15,35,71,0.02)" }}>
          <div className="flex items-center justify-between mb-5">
            <div>
              <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? "نمو المنصة" : "Platform Growth"}</div>
              <div style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "2px" }}>{lang === "ar" ? "آخر 6 أشهر" : "Last 6 months"}</div>
            </div>
            <div className="flex items-center gap-4">
              {[{ color: B.teal, ar: "المستخدمون", en: "Users" }, { color: B.purple, ar: "الوظائف", en: "Jobs" }].map(l => (
                <div key={l.en} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                  <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? l.ar : l.en}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: "200px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="ug" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={B.teal} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={B.teal} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="jg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={B.purple} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={B.purple} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} vertical={false} />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="users" name={lang === "ar" ? "المستخدمون" : "Users"} stroke={B.teal} fill="url(#ug)" strokeWidth={2.5} dot={false} />
                <Area type="monotone" dataKey="jobs" name={lang === "ar" ? "الوظائف" : "Jobs"} stroke={B.purple} fill="url(#jg)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Platform Health — 1/3 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="rounded-2xl p-5"
          style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 20px rgba(15,35,71,0.02)" }}>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(15,168,120,0.1)" }}>
              <Activity size={14} style={{ color: B.green }} />
            </div>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? "صحة النظام" : "System Health"}</div>
            <span className="ms-auto px-2 py-0.5 rounded-full" style={{ background: "rgba(15,168,120,0.1)", color: B.green, fontSize: "0.65rem", fontWeight: 700 }}>
              {lang === "ar" ? "نشط" : "OK"}
            </span>
          </div>
          <div className="space-y-4">
            {platformHealth.map((s, i) => {
              const warn = s.pct > 85;
              return (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 + i * 0.08 }}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span style={{ fontSize: "0.8rem", color: "var(--foreground)" }}>{lang === "ar" ? s.ar : s.en}</span>
                    <span style={{ fontSize: "0.8rem", fontWeight: 700, color: warn ? "#F59E0B" : s.color }}>{s.pct}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.pct}%` }} transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: warn ? `linear-gradient(90deg, ${s.color}, #F59E0B)` : s.color }} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Response time */}
          <div className="mt-5 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock size={13} style={{ color: B.teal }} />
                <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? "وقت الاستجابة" : "Avg Response"}</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: "0.9rem", color: B.teal }}>89ms</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Row: Activity + Quick Stats */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

        {/* Activity Feed — 2/3 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="xl:col-span-2 rounded-2xl p-5"
          style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 20px rgba(15,35,71,0.02)" }}>
          <div className="flex items-center justify-between mb-4">
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? "النشاط الأخير" : "Recent Activity"}</div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg" style={{ background: "rgba(0,180,216,0.08)" }}>
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: B.teal }} />
              <span style={{ fontSize: "0.7rem", color: B.teal, fontWeight: 600 }}>{lang === "ar" ? "مباشر" : "LIVE"}</span>
            </div>
          </div>
          <div className="space-y-2">
            {recentActivity.map((a, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 16 : -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 + i * 0.06 }}
                className="flex items-start gap-3 p-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/[0.03] transition-colors">
                <span className="text-base flex-shrink-0">{a.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p style={{ fontSize: "0.8125rem", color: "var(--foreground)", opacity: 0.85, lineHeight: 1.4 }}>{lang === "ar" ? a.ar : a.en}</p>
                </div>
                <span style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", opacity: 0.8, flexShrink: 0, marginTop: "2px" }}>
                  {a.time} {lang === "ar" ? "مضت" : "ago"}
                </span>
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ background: roleColor[a.role] || B.silver }} />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions — 1/3 */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="rounded-2xl p-5"
          style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 20px rgba(15,35,71,0.02)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)", marginBottom: "16px" }}>{lang === "ar" ? "إجراءات سريعة" : "Quick Actions"}</div>
          <div className="space-y-2.5">
            {[
              { ar: "إرسال إعلان للمستخدمين", en: "Broadcast Notification", icon: Brain, color: B.teal, bg: "rgba(0,180,216,0.08)" },
              { ar: "إعادة تدريب نموذج AI", en: "Retrain AI Model", icon: Zap, color: B.purple, bg: "rgba(112,64,176,0.08)" },
              { ar: "تصدير تقرير شامل", en: "Export Full Report", icon: Globe2, color: B.green, bg: "rgba(15,168,120,0.08)" },
              { ar: "مراجعة التنبيهات", en: "Review Alerts", icon: AlertTriangle, color: "#F59E0B", bg: "rgba(245,158,11,0.08)" },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <motion.button key={i} whileHover={{ x: isRTL ? -3 : 3 }} whileTap={{ scale: 0.97 }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left rtl:text-right hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                  style={{ background: action.bg, border: `1px solid ${action.color}20` }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${action.color}20` }}>
                    <Icon size={15} style={{ color: action.color }} />
                  </div>
                  <span style={{ fontSize: "0.8125rem", color: "var(--foreground)", opacity: 0.9, fontWeight: 500 }}>
                    {lang === "ar" ? action.ar : action.en}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Requests Bar Chart */}
          <div className="mt-5 pt-4 border-t" style={{ borderColor: "var(--border)" }}>
            <div style={{ fontWeight: 500, fontSize: "0.8rem", color: "var(--muted-foreground)", marginBottom: "10px" }}>
              {lang === "ar" ? "طلبات API (اليوم)" : "API Requests (Today)"}
            </div>
            <div style={{ height: "80px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[4100, 5200, 4800, 6100, 5800, 7200, 6400].map((v, i) => ({ h: i, v }))}>
                  <Bar dataKey="v" fill={B.teal} opacity={0.7} radius={[2, 2, 0, 0]} maxBarSize={14} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
