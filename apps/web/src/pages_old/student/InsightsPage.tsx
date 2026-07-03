"use client";
import { motion } from "motion/react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Flame, DollarSign, Briefcase, Target, BookOpen } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const salaryData = [
  { role: "Data Analyst", roleAr: "محلل بيانات", avg: 18, max: 24 },
  { role: "Data Scientist", roleAr: "عالم بيانات", avg: 28, max: 38 },
  { role: "ML Engineer", roleAr: "مهندس ML", avg: 25, max: 35 },
  { role: "Data Engineer", roleAr: "مهندس بيانات", avg: 22, max: 30 },
  { role: "AI Researcher", roleAr: "باحث ذكاء اصطناعي", avg: 35, max: 50 },
];

const trendData = [
  { month: "Jan", demand: 62, supply: 78 }, { month: "Feb", demand: 68, supply: 76 },
  { month: "Mar", demand: 74, supply: 74 }, { month: "Apr", demand: 80, supply: 71 },
  { month: "May", demand: 86, supply: 70 }, { month: "Jun", demand: 94, supply: 68 },
];

const topSkills = [
  { nameAr: "الذكاء الاصطناعي التوليدي", nameEn: "Generative AI", growth: "+340%", jobs: "4.2K", hot: true },
  { nameAr: "هندسة MLOps", nameEn: "MLOps Engineering", growth: "+210%", jobs: "2.8K", hot: true },
  { nameAr: "قواعد البيانات المتجهة", nameEn: "Vector Databases", growth: "+180%", jobs: "1.9K", hot: true },
  { nameAr: "الحوسبة السحابية", nameEn: "Cloud Computing", growth: "+95%", jobs: "6.1K", hot: false },
  { nameAr: "الأمن السيبراني للذكاء الاصطناعي", nameEn: "AI Security", growth: "+120%", jobs: "1.4K", hot: false },
];

const careerPaths = [
  { titleAr: "مهندس ML أول", titleEn: "Senior ML Engineer", timeAr: "2-3 سنوات", timeEn: "2-3 years", salaryRange: "SAR 30K–45K", match: 92 },
  { titleAr: "عالم بيانات متخصص", titleEn: "Staff Data Scientist", timeAr: "3-5 سنوات", timeEn: "3-5 years", salaryRange: "SAR 40K–60K", match: 87 },
  { titleAr: "رئيس تقنية الذكاء الاصطناعي", titleEn: "Head of AI", timeAr: "5-8 سنوات", timeEn: "5-8 years", salaryRange: "SAR 60K–100K+", match: 74 },
];

const CT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3" style={{ boxShadow: "0 8px 24px rgba(0,0,0,0.12)", fontSize: "0.8125rem" }}>
      <p style={{ fontWeight: 600, color: "#0A1F44", marginBottom: "6px" }}>{label}</p>
      {payload.map((p: any) => <div key={p.name} style={{ color: p.fill || p.stroke }}>{p.name}: <strong>{p.value}K SAR</strong></div>)}
    </div>
  );
};

export default function InsightsPage() {
  const { isRTL, lang } = useLanguage();

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "رؤى سوق العمل" : "Job Market Insights"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "بيانات حية من سوق العمل السعودي والخليجي" : "Live data from Saudi and Gulf job market"}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { labelAr: "وظائف متاحة في مجالك", labelEn: "Jobs in Your Field", value: "12,483", icon: Briefcase, color: "#1D4ED8", bg: "#EFF6FF" },
          { labelAr: "متوسط الراتب", labelEn: "Avg. Salary", value: "SAR 28K", icon: DollarSign, color: "#10B981", bg: "#F0FDF4" },
          { labelAr: "نسبة التوظيف في التخصص", labelEn: "Field Employment Rate", value: "89%", icon: Target, color: "#7C3AED", bg: "#F5F3FF" },
          { labelAr: "مهارات رائجة جديدة", labelEn: "New Trending Skills", value: "14", icon: Flame, color: "#F59E0B", bg: "#FFFBEB" },
        ].map(s => {
          const Icon = s.icon;
          return (
            <motion.div key={s.labelEn} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                <Icon size={16} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.4rem", color: "#0A1F44" }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "#6B7280", marginTop: "2px" }}>{lang === "ar" ? s.labelAr : s.labelEn}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        {/* Salary Chart */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "مقارنة الرواتب بالوظيفة (SAR/شهر)" : "Salary Comparison by Role (SAR K/mo)"}</div>
          <p style={{ fontSize: "0.75rem", color: "#6B7280", marginBottom: "16px" }}>{isRTL ? "المتوسط والحد الأقصى في المملكة العربية السعودية" : "Average and Maximum in Saudi Arabia"}</p>
          <div style={{ height: "240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey={lang === "ar" ? "roleAr" : "role"} tick={{ fontSize: 10, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}K`} />
                <Tooltip content={<CT />} />
                <Legend formatter={v => <span style={{ fontSize: "0.75rem", color: "#374151" }}>{v === "avg" ? (isRTL ? "المتوسط" : "Average") : (isRTL ? "الحد الأقصى" : "Maximum")}</span>} />
                <Bar dataKey="avg" name="avg" fill="#1D4ED8" radius={[4, 4, 0, 0]} maxBarSize={24} opacity={0.85} />
                <Bar dataKey="max" name="max" fill="#93C5FD" radius={[4, 4, 0, 0]} maxBarSize={24} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demand vs Supply */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "الطلب مقابل العرض في سوق الذكاء الاصطناعي" : "AI Job Market: Demand vs Supply"}</div>
          <p style={{ fontSize: "0.75rem", color: "#6B7280", marginBottom: "16px" }}>{isRTL ? "الفجوة تتسع — فرصة ذهبية للدخول الآن" : "Gap is widening — golden opportunity to enter now"}</p>
          <div style={{ height: "240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "#9CA3AF" }} axisLine={false} tickLine={false} domain={[50, 110]} />
                <Tooltip />
                <Legend formatter={v => <span style={{ fontSize: "0.75rem", color: "#374151" }}>{v === "demand" ? (isRTL ? "الطلب" : "Demand") : (isRTL ? "العرض" : "Supply")}</span>} />
                <Line type="monotone" dataKey="demand" stroke="#EF4444" strokeWidth={2.5} dot={{ fill: "#EF4444", r: 3 }} name="demand" />
                <Line type="monotone" dataKey="supply" stroke="#1D4ED8" strokeWidth={2.5} dot={{ fill: "#1D4ED8", r: 3 }} name="supply" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Trending Skills + Career Path */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={17} style={{ color: "#1D4ED8" }} />
            <span style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "أبرز المهارات الرائجة" : "Top Trending Skills"}</span>
          </div>
          <div className="space-y-4">
            {topSkills.map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: s.hot ? "rgba(239,68,68,0.1)" : "rgba(29,78,216,0.08)" }}>
                  {s.hot ? <Flame size={14} style={{ color: "#EF4444" }} /> : <TrendingUp size={14} style={{ color: "#1D4ED8" }} />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontWeight: 500, fontSize: "0.875rem", color: "#0A1F44" }}>{lang === "ar" ? s.nameAr : s.nameEn}</span>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{s.jobs} {isRTL ? "وظيفة" : "jobs"}</span>
                      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "#10B981" }}>{s.growth}</span>
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${70 + i * 6}%` }} transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full" style={{ background: s.hot ? "linear-gradient(90deg,#F59E0B,#EF4444)" : "#1D4ED8" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Target size={17} style={{ color: "#7C3AED" }} />
            <span style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "مسارات مهنية مقترحة" : "Suggested Career Paths"}</span>
          </div>
          <div className="space-y-4">
            {careerPaths.map((path, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-100 hover:border-purple-200 hover:bg-purple-50/30 transition-all cursor-default">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }}>{lang === "ar" ? path.titleAr : path.titleEn}</div>
                    <div style={{ fontSize: "0.8rem", color: "#6B7280", marginTop: "4px" }}>
                      {isRTL ? `⏱ ${path.timeAr}` : `⏱ ${path.timeEn}`} · {path.salaryRange}
                    </div>
                  </div>
                  <div className="text-center flex-shrink-0">
                    <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "#7C3AED" }}>{path.match}%</div>
                    <div style={{ fontSize: "0.65rem", color: "#9CA3AF" }}>{isRTL ? "توافق" : "Fit"}</div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${path.match}%` }} transition={{ duration: 1, delay: i * 0.15 }}
                    className="h-full rounded-full" style={{ background: "linear-gradient(90deg,#7C3AED,#8B5CF6)" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
