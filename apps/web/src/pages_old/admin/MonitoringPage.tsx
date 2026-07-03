"use client";
import { motion } from "motion/react";
import {
  AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from "recharts";
import { Server, Cpu, HardDrive, Wifi, AlertTriangle, CheckCircle, Clock, Activity, RefreshCw, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const B   = { teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", navy: "#0F2347", silver: "#94A3B8" };

const responseData = [
  { t: "00:00", ms: 82  }, { t: "03:00", ms: 68  }, { t: "06:00", ms: 71  },
  { t: "09:00", ms: 145 }, { t: "12:00", ms: 198 }, { t: "15:00", ms: 172 },
  { t: "18:00", ms: 134 }, { t: "21:00", ms: 108 }, { t: "Now",   ms: 89  },
];

const requestsData = [
  { h: "00", v: 1200 }, { h: "03", v: 850 },  { h: "06", v: 1100 }, { h: "09", v: 3400 },
  { h: "12", v: 4800 }, { h: "15", v: 4200 }, { h: "18", v: 3800 }, { h: "21", v: 2900 }, { h: "Now", v: 3100 },
];

const services = [
  { nameAr: "خادم API الرئيسي",          nameEn: "Main API Server",     status: "ok",      uptime: "99.98%", load: 78, region: "Riyadh, KSA",    icon: Server    },
  { nameAr: "محرك الذكاء الاصطناعي",    nameEn: "AI Engine",           status: "warning", uptime: "99.95%", load: 91, region: "Riyadh, KSA",    icon: Cpu       },
  { nameAr: "قاعدة البيانات الرئيسية",  nameEn: "Primary Database",    status: "ok",      uptime: "99.99%", load: 45, region: "Dubai, UAE",     icon: HardDrive },
  { nameAr: "قاعدة البيانات الاحتياطية",nameEn: "Backup Database",     status: "ok",      uptime: "100%",   load: 12, region: "Frankfurt, DE",  icon: HardDrive },
  { nameAr: "خدمة البريد الإلكتروني",   nameEn: "Email Service",       status: "warning", uptime: "98.2%",  load: 65, region: "Global",          icon: Wifi      },
  { nameAr: "شبكة توصيل المحتوى",       nameEn: "CDN Network",         status: "ok",      uptime: "99.97%", load: 31, region: "Global",          icon: Wifi      },
];

const alerts = [
  { level: "critical", ar: "محرك AI: استخدام CPU بلغ 91% — قريب من الحد الأقصى",         en: "AI Engine: CPU usage 91% — near threshold" },
  { level: "warning",  ar: "خدمة البريد: تأخير في التوصيل 3-5 ثوانٍ",                    en: "Email service: 3-5s delivery delay" },
  { level: "info",     ar: "تحديث قاعدة البيانات اكتمل بنجاح في 04:15 ص",               en: "Database patch completed successfully at 04:15 AM" },
  { level: "info",     ar: "نسخ احتياطي تلقائي مكتمل — 2.4TB محفوظة",                    en: "Automated backup complete — 2.4TB saved" },
];

const alertColor = { critical: "#EF4444", warning: "#F59E0B", info: B.teal };
const alertBg    = { critical: "rgba(239,68,68,0.08)", warning: "rgba(245,158,11,0.08)", info: "rgba(0,180,216,0.06)" };

const CT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-3 py-2.5" style={{ background: "var(--card)", border: "1px solid var(--border)", fontSize: "0.8125rem", boxShadow: "0 8px 24px rgba(15,35,71,0.08)" }}>
      <p style={{ fontWeight: 600, color: "var(--foreground)", marginBottom: "4px" }}>{label}</p>
      {payload.map((p: any) => <p key={p.name} style={{ color: p.stroke || p.fill }}>{p.value} ms</p>)}
    </div>
  );
};

export default function SystemMonitoringPage() {
  const { isRTL, lang } = useLanguage();

  const metrics = [
    { ar: "وقت الاستجابة",  en: "Avg Response Time",  value: "89ms",  icon: Clock,  color: B.teal,   change: "−12ms", good: true  },
    { ar: "استخدام المعالج", en: "CPU Usage",          value: "78%",   icon: Cpu,    color: "#F59E0B", change: "+3%",   good: false },
    { ar: "استخدام الذاكرة", en: "Memory Usage",       value: "62%",   icon: HardDrive, color: B.green, change: "−5%",  good: true  },
    { ar: "طلبات/ثانية",   en: "Requests/sec",       value: "4,280", icon: Wifi,   color: B.purple, change: "+8%",   good: true  },
  ];

  return (
    <div className="p-5 md:p-7 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.03em", marginBottom: "4px" }}>
            {lang === "ar" ? "مراقبة النظام" : "System Monitoring"}
          </h1>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: B.green }} />
            <span style={{ fontSize: "0.875rem", color: B.green, fontWeight: 500 }}>
              {lang === "ar" ? "جميع الأنظمة الأساسية تعمل" : "Core systems operational"}
            </span>
          </div>
        </div>
        <button onClick={() => toast.success(lang === "ar" ? "تم تحديث البيانات" : "Data refreshed")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
          style={{ fontSize: "0.875rem", borderColor: "var(--border)" }}>
          <RefreshCw size={14} /> {lang === "ar" ? "تحديث" : "Refresh"}
        </button>
      </div>

      {/* Metric KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl p-5" style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
              <div className="flex items-center justify-between mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${m.color}15` }}>
                  <Icon size={17} style={{ color: m.color }} />
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ background: m.good ? "rgba(15,168,120,0.1)" : "rgba(245,158,11,0.1)" }}>
                  <ArrowUpRight size={11} style={{ color: m.good ? B.green : "#F59E0B", transform: m.good ? "none" : "rotate(90deg)" }} />
                  <span style={{ fontSize: "0.65rem", color: m.good ? B.green : "#F59E0B", fontWeight: 700 }}>{m.change}</span>
                </div>
              </div>
              <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--foreground)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "4px" }}>{m.value}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? m.ar : m.en}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">

        {/* Response Time */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)", marginBottom: "4px" }}>{lang === "ar" ? "وقت الاستجابة (مللي ثانية)" : "Response Time (ms)"}</div>
          <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "16px" }}>
            {lang === "ar" ? "آخر 24 ساعة" : "Last 24 hours"}
          </p>
          <div style={{ height: "180px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={responseData}>
                <defs>
                  <linearGradient id="rt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={B.teal} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={B.teal} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} vertical={false} />
                <XAxis dataKey="t" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}ms`} />
                <Tooltip content={<CT />} />
                <Area type="monotone" dataKey="ms" stroke={B.teal} fill="url(#rt)" strokeWidth={2.5} dot={false} name={lang === "ar" ? "وقت الاستجابة" : "Response"} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Requests */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          className="rounded-2xl p-5" style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)", marginBottom: "4px" }}>{lang === "ar" ? "حجم الطلبات" : "Request Volume"}</div>
          <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "16px" }}>
            {lang === "ar" ? "الطلبات في الساعة" : "Requests per hour"}
          </p>
          <div style={{ height: "180px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={requestsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.5} vertical={false} />
                <XAxis dataKey="h" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000).toFixed(1)}K`} />
                <Tooltip content={<CT />} />
                <Line type="monotone" dataKey="v" stroke={B.purple} strokeWidth={2.5} dot={false} name={lang === "ar" ? "طلبات" : "Requests"} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Services + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

        {/* Services Table */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="px-5 py-4 flex items-center justify-between border-b" style={{ borderColor: "var(--border)" }}>
            <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? "حالة الخدمات" : "Services Status"}</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: B.green }} />
              <span style={{ fontSize: "0.75rem", color: B.green, fontWeight: 600 }}>5/{services.length} {lang === "ar" ? "يعمل" : "OK"}</span>
            </div>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-slate-800">
            {services.map((s, i) => {
              const Icon = s.icon;
              const isOk = s.status === "ok";
              const barColor = s.load > 85 ? "#EF4444" : s.load > 70 ? "#F59E0B" : B.green;
              return (
                <div key={i} className="flex items-center gap-4 px-5 py-3.5 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: isOk ? "rgba(15,168,120,0.1)" : "rgba(245,158,11,0.1)" }}>
                    <Icon size={14} style={{ color: isOk ? B.green : "#F59E0B" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ fontSize: "0.8125rem", color: "var(--foreground)", fontWeight: 500 }}>
                        {lang === "ar" ? s.nameAr : s.nameEn}
                      </span>
                      <span style={{ fontSize: "0.65rem", color: "var(--muted-foreground)", opacity: 0.8 }}>{s.region}</span>
                    </div>
                    <div className="h-1 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${s.load}%`, background: barColor }} />
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div style={{ fontWeight: 700, fontSize: "0.875rem", color: isOk ? B.green : "#F59E0B" }}>{s.uptime}</div>
                    <div style={{ fontSize: "0.7rem", color: barColor }}>{s.load}% load</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Alerts */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <div className="px-5 py-4 flex items-center justify-between border-b" style={{ borderColor: "var(--border)" }}>
            <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? "التنبيهات الأخيرة" : "Recent Alerts"}</span>
            <span className="px-2.5 py-1 rounded-full" style={{ background: "rgba(239,68,68,0.1)", color: "#FCA5A5", fontSize: "0.7rem", fontWeight: 700 }}>
              2 {lang === "ar" ? "يتطلب انتباهاً" : "attention needed"}
            </span>
          </div>
          <div className="p-4 space-y-3">
            {alerts.map((a, i) => {
              const color = alertColor[a.level as keyof typeof alertColor];
              const bg    = alertBg[a.level as keyof typeof alertBg];
              const Icon  = a.level === "critical" ? AlertTriangle : a.level === "warning" ? AlertTriangle : CheckCircle;
              return (
                <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.07 }}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{ background: bg, border: `1px solid ${color}20` }}>
                  <Icon size={15} style={{ color, flexShrink: 0, marginTop: "2px" }} />
                  <p style={{ fontSize: "0.8125rem", color: "var(--foreground)", opacity: 0.9, lineHeight: 1.5 }}>
                    {lang === "ar" ? a.ar : a.en}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
