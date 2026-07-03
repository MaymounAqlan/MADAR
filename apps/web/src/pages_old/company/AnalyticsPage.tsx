"use client";
import { motion } from "motion/react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { Users, TrendingUp, Clock, Star, Target, DollarSign } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const hiringFunnel = [
  { stageAr: "مشاهدات الإعلان", stageEn: "Job Views", value: 2840 },
  { stageAr: "الطلبات", stageEn: "Applications", value: 184 },
  { stageAr: "المراجعة الأولية", stageEn: "Reviewed", value: 96 },
  { stageAr: "المقابلات", stageEn: "Interviews", value: 28 },
  { stageAr: "العروض المقدمة", stageEn: "Offers Made", value: 8 },
  { stageAr: "التعيينات", stageEn: "Hired", value: 5 },
];

const monthlyData = [
  { month: "يناير", monthEn: "Jan", applications: 42, hired: 2 },
  { month: "فبراير", monthEn: "Feb", applications: 58, hired: 3 },
  { month: "مارس", monthEn: "Mar", applications: 71, hired: 4 },
  { month: "أبريل", monthEn: "Apr", applications: 65, hired: 3 },
  { month: "مايو", monthEn: "May", applications: 88, hired: 5 },
  { month: "يونيو", monthEn: "Jun", applications: 95, hired: 6 },
];

const skillGap = [
  { nameAr: "الذكاء الاصطناعي التوليدي", nameEn: "Generative AI", gap: 78, color: "#EF4444" },
  { nameAr: "MLOps", nameEn: "MLOps", gap: 65, color: "#F59E0B" },
  { nameAr: "Cloud ML", nameEn: "Cloud ML", gap: 54, color: "#F97316" },
  { nameAr: "NLP المتقدم", nameEn: "Advanced NLP", gap: 42, color: "#EAB308" },
  { nameAr: "الحوسبة الكمية", nameEn: "Quantum Computing", gap: 88, color: "#DC2626" },
];

const sourceData = [
  { nameAr: "مدار", nameEn: "MADAR Platform", value: 45, color: "#1D4ED8" },
  { nameAr: "لينكدإن", nameEn: "LinkedIn", value: 25, color: "#0891B2" },
  { nameAr: "إحالات", nameEn: "Referrals", value: 20, color: "#7C3AED" },
  { nameAr: "أخرى", nameEn: "Other", value: 10, color: "#9CA3AF" },
];

export default function CompanyAnalyticsPage() {
  const { isRTL, lang } = useLanguage();

  const kpis = [
    { labelAr: "إجمالي الطلبات", labelEn: "Total Applications", value: "419", trend: "+23%", icon: Users, color: "#1D4ED8", bg: "#EFF6FF" },
    { labelAr: "متوسط وقت التوظيف", labelEn: "Avg. Time to Hire", value: "18 يوم", trend: "-35%", icon: Clock, color: "#10B981", bg: "#F0FDF4" },
    { labelAr: "متوسط التطابق", labelEn: "Avg. Match Score", value: "76%", trend: "+12%", icon: Star, color: "#7C3AED", bg: "#F5F3FF" },
    { labelAr: "تكلفة التوظيف", labelEn: "Cost per Hire", value: "SAR 4.2K", trend: "-40%", icon: DollarSign, color: "#F59E0B", bg: "#FFFBEB" },
  ];

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "تحليلات التوظيف" : "Recruitment Analytics"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "بيانات شاملة عن أداء عمليات التوظيف" : "Comprehensive data on your recruitment performance"}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {kpis.map((k, i) => {
          const Icon = k.icon;
          const isGood = k.trend.startsWith("-") ? k.labelEn.includes("Time") || k.labelEn.includes("Cost") : true;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: k.bg }}><Icon size={16} style={{ color: k.color }} /></div>
                <span className="px-2 py-0.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981", fontSize: "0.7rem", fontWeight: 600 }}>{k.trend}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.4rem", color: "#0A1F44" }}>{k.value}</div>
              <div style={{ fontSize: "0.7rem", color: "#6B7280", marginTop: "2px" }}>{lang === "ar" ? k.labelAr : k.labelEn}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        {/* Monthly Trend */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "الطلبات والتوظيف الشهري" : "Monthly Applications & Hires"}</div>
          <div style={{ height: "240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey={lang === "ar" ? "month" : "monthEn"} tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend formatter={v => <span style={{ fontSize: "0.75rem", color: "#374151" }}>{v === "applications" ? (isRTL ? "الطلبات" : "Applications") : (isRTL ? "التوظيف" : "Hired")}</span>} />
                <Line type="monotone" dataKey="applications" stroke="#1D4ED8" strokeWidth={2.5} name="applications" dot={{ fill: "#1D4ED8", r: 3 }} />
                <Line type="monotone" dataKey="hired" stroke="#10B981" strokeWidth={2.5} name="hired" dot={{ fill: "#10B981", r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sources Pie */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "مصادر التوظيف" : "Hiring Sources"}</div>
          <div style={{ height: "240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sourceData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value" nameKey={lang === "ar" ? "nameAr" : "nameEn"}>
                  {sourceData.map((e, i) => <Cell key={i} fill={e.color} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`]} />
                <Legend formatter={v => <span style={{ fontSize: "0.75rem", color: "#374151" }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Funnel + Skill Gap */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "16px" }}>{isRTL ? "قمع التوظيف" : "Hiring Funnel"}</div>
          <div className="space-y-3">
            {hiringFunnel.map((item, i) => {
              const pct = Math.round((item.value / hiringFunnel[0].value) * 100);
              return (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 500 }}>{lang === "ar" ? item.stageAr : item.stageEn}</span>
                    <span style={{ fontSize: "0.8125rem", color: "#6B7280" }}>{item.value.toLocaleString()} ({pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full" style={{ background: `hsl(${210 + i * 20}, 80%, ${45 + i * 5}%)` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "16px" }}>{isRTL ? "أبرز فجوات المهارات في المرشحين" : "Top Candidate Skill Gaps"}</div>
          <div className="space-y-4">
            {skillGap.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between items-center mb-1.5">
                  <span style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 500 }}>{lang === "ar" ? s.nameAr : s.nameEn}</span>
                  <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: s.color }}>{s.gap}% {isRTL ? "فجوة" : "gap"}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${s.gap}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full" style={{ background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
