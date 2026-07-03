"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { GraduationCap, Search, Filter, TrendingUp, Briefcase, Star, Download } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const students = [
  { id: 1, nameAr: "أحمد حسن", nameEn: "Ahmed Hassan", deptAr: "علوم الحاسب", deptEn: "Computer Science", year: "2025", gpa: "3.8", readiness: 78, status: "active", jobStatus: "searching", avatar: "AH", color: "#1D4ED8" },
  { id: 2, nameAr: "سارة المطيري", nameEn: "Sara Al-Mutairi", deptAr: "الذكاء الاصطناعي", deptEn: "Artificial Intelligence", year: "2024", gpa: "3.9", readiness: 91, status: "graduated", jobStatus: "employed", avatar: "SM", color: "#7C3AED" },
  { id: 3, nameAr: "محمد خالد", nameEn: "Mohammed Khalid", deptAr: "هندسة برمجيات", deptEn: "Software Engineering", year: "2025", gpa: "3.6", readiness: 65, status: "active", jobStatus: "not-started", avatar: "MK", color: "#0891B2" },
  { id: 4, nameAr: "فاطمة الراشدي", nameEn: "Fatima Al-Rashidi", deptAr: "الرياضيات", deptEn: "Mathematics", year: "2024", gpa: "3.7", readiness: 72, status: "graduated", jobStatus: "employed", avatar: "FR", color: "#10B981" },
  { id: 5, nameAr: "عمر الزهراني", nameEn: "Omar Al-Zahrani", deptAr: "الذكاء الاصطناعي", deptEn: "Artificial Intelligence", year: "2025", gpa: "3.5", readiness: 58, status: "active", jobStatus: "searching", avatar: "OZ", color: "#F59E0B" },
  { id: 6, nameAr: "ريم العتيبي", nameEn: "Reem Al-Otaibi", deptAr: "نظم المعلومات", deptEn: "Information Systems", year: "2024", gpa: "3.8", readiness: 84, status: "graduated", jobStatus: "employed", avatar: "RO", color: "#EC4899" },
];

const jobStatusCfg = {
  employed: { ar: "موظف", en: "Employed", color: "#10B981", bg: "rgba(16,185,129,0.1)" },
  searching: { ar: "يبحث", en: "Job Seeking", color: "#1D4ED8", bg: "rgba(29,78,216,0.1)" },
  "not-started": { ar: "لم يبدأ", en: "Not Started", color: "#9CA3AF", bg: "rgba(156,163,175,0.1)" },
};

const readinessColor = (r: number) => r >= 80 ? "#10B981" : r >= 60 ? "#F59E0B" : "#EF4444";

export default function UniversityStudentsPage() {
  const { isRTL, lang } = useLanguage();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "graduated">("all");

  const filtered = students.filter(s => {
    const name = lang === "ar" ? s.nameAr : s.nameEn;
    return (filter === "all" || s.status === filter) && name.toLowerCase().includes(q.toLowerCase());
  });

  const employed = students.filter(s => s.jobStatus === "employed").length;
  const avgReadiness = Math.round(students.reduce((a, s) => a + s.readiness, 0) / students.length);

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "الطلاب والخريجون" : "Students & Alumni"}</h1>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "متابعة جاهزية الطلاب ونتائج التوظيف" : "Track student readiness and employment outcomes"}</p>
        </div>
        <button onClick={() => toast.info(isRTL ? "جاري تصدير بيانات الطلاب..." : "Exporting student data...")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
          <Download size={14} /> {isRTL ? "تصدير" : "Export"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { labelAr: "إجمالي الطلاب", labelEn: "Total Students", value: students.length, icon: GraduationCap, color: "#1D4ED8", bg: "#EFF6FF" },
          { labelAr: "خريجون موظفون", labelEn: "Employed Alumni", value: employed, icon: Briefcase, color: "#10B981", bg: "#F0FDF4" },
          { labelAr: "متوسط الجاهزية", labelEn: "Avg. Readiness", value: `${avgReadiness}%`, icon: TrendingUp, color: "#7C3AED", bg: "#F5F3FF" },
          { labelAr: "طلاب نشطون", labelEn: "Active Students", value: students.filter(s => s.status === "active").length, icon: Star, color: "#F59E0B", bg: "#FFFBEB" },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.labelEn} className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                <Icon size={16} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: "1.4rem", color: "#0A1F44" }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "#6B7280", marginTop: "2px" }}>{lang === "ar" ? s.labelAr : s.labelEn}</div>
            </div>
          );
        })}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "14px" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isRTL ? "ابحث عن طالب..." : "Search student..."}
            className="w-full rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "40px", [isRTL ? "paddingLeft" : "paddingRight"]: "14px", paddingTop: "10px", paddingBottom: "10px", fontSize: "0.875rem" }} />
        </div>
        <div className="flex gap-1.5">
          {[{ id: "all" as const, ar: "الكل", en: "All" }, { id: "active" as const, ar: "نشط", en: "Active" }, { id: "graduated" as const, ar: "خريج", en: "Graduated" }].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} className="px-3 py-2 rounded-lg transition-all"
              style={{ background: filter === f.id ? "#0A1F44" : "white", color: filter === f.id ? "white" : "#374151", border: `1px solid ${filter === f.id ? "#0A1F44" : "#E5E7EB"}`, fontSize: "0.8125rem", fontWeight: filter === f.id ? 600 : 400 }}>
              {lang === "ar" ? f.ar : f.en}
            </button>
          ))}
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: "#F9FAFB" }}>
                {[isRTL ? "الطالب" : "Student", isRTL ? "القسم" : "Department", "GPA", isRTL ? "سنة التخرج" : "Grad. Year", isRTL ? "الجاهزية" : "Readiness", isRTL ? "حالة التوظيف" : "Job Status", ""].map(h => (
                  <th key={h} className="px-4 py-3 text-left rtl:text-right" style={{ fontSize: "0.7rem", fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((s, i) => {
                const name = lang === "ar" ? s.nameAr : s.nameEn;
                const dept = lang === "ar" ? s.deptAr : s.deptEn;
                const jsCfg = jobStatusCfg[s.jobStatus as keyof typeof jobStatusCfg];
                return (
                  <motion.tr key={s.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                    className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${s.color}18`, border: `2px solid ${s.color}40` }}>
                          <span style={{ fontWeight: 700, fontSize: "0.7rem", color: s.color }}>{s.avatar}</span>
                        </div>
                        <span style={{ fontWeight: 500, fontSize: "0.875rem", color: "#0A1F44" }}>{name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span style={{ fontSize: "0.8125rem", color: "#6B7280" }}>{dept}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span style={{ fontWeight: 600, fontSize: "0.875rem", color: parseFloat(s.gpa) >= 3.7 ? "#10B981" : "#374151" }}>{s.gpa}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span style={{ fontSize: "0.875rem", color: "#374151" }}>{s.year}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${s.readiness}%`, background: readinessColor(s.readiness) }} />
                        </div>
                        <span style={{ fontSize: "0.8rem", fontWeight: 600, color: readinessColor(s.readiness) }}>{s.readiness}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-1 rounded-full" style={{ background: jsCfg.bg, color: jsCfg.color, fontSize: "0.75rem", fontWeight: 600 }}>
                        {lang === "ar" ? jsCfg.ar : jsCfg.en}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button onClick={() => toast.info(isRTL ? "جاري فتح ملف الطالب..." : "Opening student profile...")}
                        className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.75rem", color: "#374151" }}>
                        {isRTL ? "عرض" : "View"}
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
