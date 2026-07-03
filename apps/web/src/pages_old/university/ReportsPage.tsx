"use client";
import { motion } from "motion/react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { FileBarChart, TrendingUp, GraduationCap, Briefcase, Award, Download } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { toast } from "sonner";

const employmentData = [
  { year: "2020", rate: 68, target: 70 },
  { year: "2021", rate: 72, target: 75 },
  { year: "2022", rate: 78, target: 80 },
  { year: "2023", rate: 85, target: 85 },
  { year: "2024", rate: 91, target: 90 },
];

const industryDistribution = [
  { nameAr: "تقنية المعلومات", nameEn: "IT & Tech", value: 35, color: "#7C3AED" },
  { nameAr: "الهندسة والمقاولات", nameEn: "Engineering", value: 25, color: "#00B4D8" },
  { nameAr: "المال والأعمال", nameEn: "Finance", value: 20, color: "#10B981" },
  { nameAr: "الرعاية الصحية", nameEn: "Healthcare", value: 15, color: "#F59E0B" },
  { nameAr: "أخرى", nameEn: "Other", value: 5, color: "#9CA3AF" },
];

const deptEmployment = [
  { deptAr: "علوم الحاسب", deptEn: "Comp. Science", employed: 85, seeking: 15 },
  { deptAr: "الهندسة", deptEn: "Engineering", employed: 78, seeking: 22 },
  { deptAr: "إدارة الأعمال", deptEn: "Business", employed: 65, seeking: 35 },
  { deptAr: "العلوم", deptEn: "Sciences", employed: 45, seeking: 55 },
  { deptAr: "الفنون", deptEn: "Arts", employed: 30, seeking: 70 },
];

export default function UniversityReportsPage() {
  const { isRTL, lang } = useLanguage();

  const kpis = [
    { labelAr: "معدل توظيف الخريجين", labelEn: "Graduate Employment Rate", value: "91%", trend: "+6%", icon: TrendingUp, color: "#10B981", bg: "#F0FDF4" },
    { labelAr: "متوسط وقت التوظيف", labelEn: "Avg. Time to Hire", value: "3.2 أشهر", valueEn: "3.2 Months", trend: "-1.5%", icon: Briefcase, color: "#00B4D8", bg: "#EFF6FF" },
    { labelAr: "الخريجون المسجلون", labelEn: "Registered Alumni", value: "14,250", trend: "+12%", icon: GraduationCap, color: "#7C3AED", bg: "#F5F3FF" },
    { labelAr: "توافق المهارات", labelEn: "Curriculum Skill Match", value: "84%", trend: "+8%", icon: Award, color: "#F59E0B", bg: "#FFFBEB" },
  ];

  const handleExport = () => {
    toast.success(isRTL ? "تم تصدير التقرير بنجاح" : "Report exported successfully");
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#111827" }}>{isRTL ? "تقارير الجامعة" : "University Reports"}</h1>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "رؤى تحليلية شاملة لأداء خريجيك في سوق العمل" : "Comprehensive analytics on your graduates' labor market performance"}</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all shadow-[0_4px_12px_rgba(124,58,237,0.2)]"
          style={{ background: "linear-gradient(135deg,#7C3AED,#8B5CF6)", color: "white", fontSize: "0.875rem", fontWeight: 600 }}>
          <Download size={16} />
          {isRTL ? "تصدير التقرير (PDF)" : "Export Report (PDF)"}
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {kpis.map((k, i) => {
          const Icon = k.icon;
          const displayValue = lang === "ar" ? ((k as any).valueAr || k.value) : ((k as any).valueEn || k.value);
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: k.bg }}><Icon size={18} style={{ color: k.color }} /></div>
                <span className="px-2.5 py-1 rounded-full" style={{ background: k.trend.startsWith("-") && !k.labelEn.includes("Time") ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)", color: k.trend.startsWith("-") && !k.labelEn.includes("Time") ? "#EF4444" : "#10B981", fontSize: "0.75rem", fontWeight: 700 }}>{k.trend}</span>
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.5rem", color: "#111827" }}>{displayValue}</div>
              <div style={{ fontSize: "0.8125rem", color: "#6B7280", marginTop: "4px", fontWeight: 500 }}>{lang === "ar" ? k.labelAr : k.labelEn}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mb-5">
        {/* Employment Trend */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 700, fontSize: "1.125rem", color: "#111827", marginBottom: "4px" }}>{isRTL ? "معدل التوظيف عبر السنوات" : "Employment Rate YoY"}</div>
          <p style={{ fontSize: "0.8125rem", color: "#6B7280", marginBottom: "20px" }}>{isRTL ? "مقارنة معدلات التوظيف الفعلية بالمستهدفة" : "Actual vs Target employment rates"}</p>
          <div style={{ height: "260px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={employmentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                <Legend formatter={v => <span style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 500 }}>{v === "rate" ? (isRTL ? "الفعلي" : "Actual") : (isRTL ? "المستهدف" : "Target")}</span>} />
                <Line type="monotone" dataKey="rate" stroke="#7C3AED" strokeWidth={3} name="rate" dot={{ fill: "#7C3AED", r: 4, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="target" stroke="#D1D5DB" strokeWidth={2} strokeDasharray="5 5" name="target" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Industry Distribution */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div style={{ fontWeight: 700, fontSize: "1.125rem", color: "#111827", marginBottom: "4px" }}>{isRTL ? "توزيع الخريجين حسب القطاع" : "Alumni Industry Distribution"}</div>
          <p style={{ fontSize: "0.8125rem", color: "#6B7280", marginBottom: "20px" }}>{isRTL ? "أبرز القطاعات التي تستقطب خريجيك" : "Top sectors hiring your graduates"}</p>
          <div style={{ height: "260px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={industryDistribution} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={4} dataKey="value" nameKey={lang === "ar" ? "nameAr" : "nameEn"}>
                  {industryDistribution.map((e, i) => <Cell key={i} fill={e.color} stroke="transparent" />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(v) => [`${v}%`]} />
                <Legend layout="vertical" verticalAlign="middle" align={isRTL ? "left" : "right"}
                  formatter={v => <span style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 500 }}>{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Dept Employment Bar */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
        <div className="flex items-center gap-2 mb-6">
          <FileBarChart size={20} style={{ color: "#00B4D8" }} />
          <h2 style={{ fontWeight: 700, fontSize: "1.125rem", color: "#111827" }}>{isRTL ? "حالة التوظيف حسب الكلية" : "Employment Status by Faculty"}</h2>
        </div>
        <div style={{ height: "300px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deptEmployment} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
              <XAxis dataKey={lang === "ar" ? "deptAr" : "deptEn"} tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
              <Tooltip cursor={{ fill: "#F9FAFB" }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
              <Legend formatter={(v) => <span style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 500 }}>{v === "employed" ? (isRTL ? "موظف" : "Employed") : (isRTL ? "يبحث عن عمل" : "Seeking")}</span>} />
              <Bar dataKey="employed" stackId="a" fill="#10B981" radius={[0, 0, 4, 4]} name="employed" />
              <Bar dataKey="seeking" stackId="a" fill="#FCA5A5" radius={[4, 4, 0, 0]} name="seeking" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
