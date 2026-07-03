"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, AlertTriangle, CheckCircle, Plus, Search, Sparkles, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const courses = [
  { id: 1, codeAr: "CS401", codeEn: "CS401", nameAr: "تعلم الآلة", nameEn: "Machine Learning", creditHours: 3, semesterAr: "الثامن", semesterEn: "8th", status: "strong", demandScore: 94, marketAlignment: 88 },
  { id: 2, codeAr: "CS302", codeEn: "CS302", nameAr: "قواعد البيانات", nameEn: "Database Systems", creditHours: 3, semesterAr: "السادس", semesterEn: "6th", status: "strong", demandScore: 82, marketAlignment: 85 },
  { id: 3, codeAr: "CS450", codeEn: "CS450", nameAr: "أمن المعلومات", nameEn: "Information Security", creditHours: 3, semesterAr: "الثامن", semesterEn: "8th", status: "gap", demandScore: 91, marketAlignment: 58 },
  { id: 4, codeAr: "CS501", codeEn: "CS501", nameAr: "الحوسبة السحابية", nameEn: "Cloud Computing", creditHours: 3, semesterAr: "التاسع", semesterEn: "9th", status: "critical", demandScore: 96, marketAlignment: 42 },
  { id: 5, codeAr: "CS402", codeEn: "CS402", nameAr: "تعلم عميق", nameEn: "Deep Learning", creditHours: 3, semesterAr: "التاسع", semesterEn: "9th", status: "gap", demandScore: 94, marketAlignment: 61 },
  { id: 6, codeAr: "CS201", codeEn: "CS201", nameAr: "هياكل البيانات", nameEn: "Data Structures", creditHours: 3, semesterAr: "الثالث", semesterEn: "3rd", status: "strong", demandScore: 78, marketAlignment: 90 },
  { id: 7, codeAr: "CS601", codeEn: "CS601", nameAr: "MLOps وهندسة النماذج", nameEn: "MLOps & Model Engineering", creditHours: 3, semesterAr: "مقترح", semesterEn: "Proposed", status: "missing", demandScore: 98, marketAlignment: 0 },
];

const statusConfig = {
  strong: { ar: "قوي", en: "Strong", color: "#10B981", bg: "rgba(16,185,129,0.1)", icon: CheckCircle },
  gap: { ar: "فجوة", en: "Gap", color: "#F59E0B", bg: "rgba(245,158,11,0.1)", icon: AlertTriangle },
  critical: { ar: "حرج", en: "Critical", color: "#EF4444", bg: "rgba(239,68,68,0.1)", icon: AlertTriangle },
  missing: { ar: "مفقود", en: "Missing", color: "#6B7280", bg: "rgba(107,114,128,0.1)", icon: Plus },
};

export default function CurriculumPage() {
  const { isRTL, lang } = useLanguage();
  const [q, setQ] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered = courses.filter(c => {
    const name = lang === "ar" ? c.nameAr : c.nameEn;
    return (filterStatus === "all" || c.status === filterStatus) && name.toLowerCase().includes(q.toLowerCase());
  });

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "إدارة المناهج الدراسية" : "Curriculum Management"}</h1>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "تحليل توافق المقررات مع متطلبات سوق العمل" : "Analyze course alignment with job market requirements"}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { toast.success(isRTL ? "جاري تشغيل تحليل الذكاء الاصطناعي..." : "Running AI analysis...", { description: isRTL ? "سيستغرق التحليل بضع ثوانٍ" : "Analysis will take a few seconds" }); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#7C3AED,#8B5CF6)", color: "white", fontSize: "0.875rem", fontWeight: 600 }}>
            <Sparkles size={15} /> {isRTL ? "تحليل AI" : "AI Analysis"}
          </button>
          <button onClick={() => toast.info(isRTL ? "جاري فتح نموذج إضافة مقرر..." : "Opening course form...")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
            <Plus size={15} /> {isRTL ? "إضافة مقرر" : "Add Course"}
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {Object.entries(statusConfig).map(([key, cfg]) => {
          const count = courses.filter(c => c.status === key).length;
          const Icon = cfg.icon;
          return (
            <div key={key} onClick={() => setFilterStatus(filterStatus === key ? "all" : key)}
              className="bg-white rounded-xl p-4 border cursor-pointer hover:shadow-md transition-all"
              style={{ borderColor: filterStatus === key ? cfg.color : "#E5E7EB", boxShadow: filterStatus === key ? `0 0 0 2px ${cfg.color}30` : "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: cfg.bg }}>
                <Icon size={15} style={{ color: cfg.color }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.5rem", color: "#0A1F44" }}>{count}</div>
              <div style={{ fontSize: "0.75rem", color: "#6B7280" }}>{lang === "ar" ? cfg.ar : cfg.en}</div>
            </div>
          );
        })}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "14px" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isRTL ? "ابحث عن مقرر..." : "Search course..."}
            className="w-full rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "40px", [isRTL ? "paddingLeft" : "paddingRight"]: "14px", paddingTop: "10px", paddingBottom: "10px", fontSize: "0.875rem" }} />
        </div>
      </div>

      {/* Courses Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F9FAFB" }}>
                {[isRTL ? "الكود" : "Code", isRTL ? "اسم المقرر" : "Course Name", isRTL ? "الساعات" : "Hours", isRTL ? "الفصل" : "Semester", isRTL ? "طلب السوق" : "Market Demand", isRTL ? "التوافق" : "Alignment", isRTL ? "الحالة" : "Status", ""].map(h => (
                  <th key={h} className="px-4 py-3 text-left rtl:text-right whitespace-nowrap" style={{ fontSize: "0.7rem", fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((c, i) => {
                const cfg = statusConfig[c.status as keyof typeof statusConfig];
                const Icon = cfg.icon;
                return (
                  <motion.tr key={c.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded" style={{ background: "#F3F4F6", color: "#374151", fontSize: "0.75rem", fontWeight: 600 }}>{lang === "ar" ? c.codeAr : c.codeEn}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span style={{ fontWeight: 500, fontSize: "0.875rem", color: "#0A1F44" }}>{lang === "ar" ? c.nameAr : c.nameEn}</span>
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <span style={{ fontSize: "0.875rem", color: "#374151" }}>{c.creditHours}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span style={{ fontSize: "0.875rem", color: "#6B7280" }}>{lang === "ar" ? c.semesterAr : c.semesterEn}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${c.demandScore}%`, background: c.demandScore >= 90 ? "#EF4444" : c.demandScore >= 75 ? "#F59E0B" : "#10B981" }} />
                        </div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", minWidth: "32px" }}>{c.demandScore}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${c.marketAlignment}%`, background: c.marketAlignment >= 80 ? "#10B981" : c.marketAlignment >= 60 ? "#F59E0B" : c.marketAlignment === 0 ? "#D1D5DB" : "#EF4444" }} />
                        </div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "#374151", minWidth: "32px" }}>{c.marketAlignment}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1.5 px-2 py-1 rounded-full w-fit" style={{ background: cfg.bg, color: cfg.color, fontSize: "0.75rem", fontWeight: 600 }}>
                        <Icon size={11} /> {lang === "ar" ? cfg.ar : cfg.en}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => toast.info(isRTL ? "جاري فتح تفاصيل المقرر..." : "Opening course details...")}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.75rem", color: "#374151" }}>
                        {isRTL ? "تفاصيل" : "Details"}
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
