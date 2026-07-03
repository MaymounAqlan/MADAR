"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Building2, Users, GraduationCap, ChevronDown, ChevronRight, Plus, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const faculties = [
  {
    id: 1, nameAr: "كلية علوم الحاسب والمعلومات", nameEn: "College of Computer Science & IT",
    color: "#1D4ED8", deptCount: 4, students: 2840, employment: 91, trend: "up",
    depts: [
      { nameAr: "قسم علوم الحاسب", nameEn: "Computer Science", students: 820, employment: 94, trend: "up" },
      { nameAr: "قسم الذكاء الاصطناعي", nameEn: "Artificial Intelligence", students: 540, employment: 96, trend: "up" },
      { nameAr: "قسم نظم المعلومات", nameEn: "Information Systems", students: 680, employment: 88, trend: "up" },
      { nameAr: "قسم الأمن السيبراني", nameEn: "Cybersecurity", students: 800, employment: 90, trend: "up" },
    ],
  },
  {
    id: 2, nameAr: "كلية الهندسة", nameEn: "College of Engineering",
    color: "#0891B2", deptCount: 5, students: 3250, employment: 84, trend: "up",
    depts: [
      { nameAr: "الهندسة الكيميائية", nameEn: "Chemical Engineering", students: 720, employment: 86, trend: "up" },
      { nameAr: "الهندسة الكهربائية", nameEn: "Electrical Engineering", students: 890, employment: 88, trend: "up" },
      { nameAr: "هندسة البرمجيات", nameEn: "Software Engineering", students: 640, employment: 82, trend: "down" },
      { nameAr: "الهندسة الميكانيكية", nameEn: "Mechanical Engineering", students: 560, employment: 79, trend: "down" },
      { nameAr: "الهندسة المدنية", nameEn: "Civil Engineering", students: 440, employment: 81, trend: "up" },
    ],
  },
  {
    id: 3, nameAr: "كلية إدارة الأعمال", nameEn: "College of Business Administration",
    color: "#7C3AED", deptCount: 3, students: 2180, employment: 73, trend: "down",
    depts: [
      { nameAr: "إدارة الأعمال", nameEn: "Business Administration", students: 980, employment: 71, trend: "down" },
      { nameAr: "المحاسبة والمالية", nameEn: "Accounting & Finance", students: 740, employment: 76, trend: "up" },
      { nameAr: "التسويق والتجارة", nameEn: "Marketing & Commerce", students: 460, employment: 69, trend: "down" },
    ],
  },
  {
    id: 4, nameAr: "كلية العلوم", nameEn: "College of Sciences",
    color: "#10B981", deptCount: 3, students: 1620, employment: 62, trend: "down",
    depts: [
      { nameAr: "الرياضيات والإحصاء", nameEn: "Mathematics & Statistics", students: 580, employment: 65, trend: "up" },
      { nameAr: "الفيزياء", nameEn: "Physics", students: 420, employment: 60, trend: "down" },
      { nameAr: "الكيمياء", nameEn: "Chemistry", students: 620, employment: 61, trend: "down" },
    ],
  },
];

export default function UniversityStructurePage() {
  const { isRTL, lang } = useLanguage();
  const [expanded, setExpanded] = useState<Set<number>>(new Set([1]));

  const toggle = (id: number) => setExpanded(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });

  const rateColor = (r: number) => r >= 80 ? "#10B981" : r >= 65 ? "#F59E0B" : "#EF4444";

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "الهيكل التنظيمي" : "Faculties & Departments"}</h1>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "إدارة الكليات والأقسام الأكاديمية" : "Manage academic colleges and departments"}</p>
        </div>
        <button onClick={() => toast.info(isRTL ? "جاري فتح نموذج إضافة كلية..." : "Opening college form...")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontSize: "0.875rem", fontWeight: 600 }}>
          <Plus size={15} /> {isRTL ? "إضافة كلية" : "Add College"}
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { labelAr: "عدد الكليات", labelEn: "Colleges", value: faculties.length, icon: Building2, color: "#1D4ED8", bg: "#EFF6FF" },
          { labelAr: "إجمالي الأقسام", labelEn: "Departments", value: faculties.reduce((a, f) => a + f.deptCount, 0), icon: Users, color: "#7C3AED", bg: "#F5F3FF" },
          { labelAr: "إجمالي الطلاب", labelEn: "Total Students", value: faculties.reduce((a, f) => a + f.students, 0).toLocaleString(), icon: GraduationCap, color: "#10B981", bg: "#F0FDF4" },
          { labelAr: "متوسط التوظيف", labelEn: "Avg. Employment", value: `${Math.round(faculties.reduce((a, f) => a + f.employment, 0) / faculties.length)}%`, icon: TrendingUp, color: "#F59E0B", bg: "#FFFBEB" },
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

      {/* Accordion Faculties */}
      <div className="space-y-3">
        {faculties.map((fac, i) => {
          const isExp = expanded.has(fac.id);
          return (
            <motion.div key={fac.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
              <button onClick={() => toggle(fac.id)} className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${fac.color}15` }}>
                    <Building2 size={20} style={{ color: fac.color }} />
                  </div>
                  <div className="text-left rtl:text-right">
                    <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{lang === "ar" ? fac.nameAr : fac.nameEn}</div>
                    <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>
                      {fac.deptCount} {isRTL ? "أقسام" : "depts"} · {fac.students.toLocaleString()} {isRTL ? "طالب" : "students"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center hidden md:block">
                    <div style={{ fontWeight: 700, fontSize: "1.1rem", color: rateColor(fac.employment) }}>{fac.employment}%</div>
                    <div style={{ fontSize: "0.65rem", color: "#9CA3AF" }}>{isRTL ? "توظيف" : "Employment"}</div>
                  </div>
                  <div className="flex items-center gap-1" style={{ color: fac.trend === "up" ? "#10B981" : "#EF4444" }}>
                    {fac.trend === "up" ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
                  </div>
                  {isExp ? <ChevronDown size={18} className="text-gray-400" /> : <ChevronRight size={18} className="text-gray-400" />}
                </div>
              </button>

              {isExp && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0 }}
                  className="border-t border-gray-100">
                  <div className="p-4 space-y-2">
                    {fac.depts.map(dept => (
                      <div key={dept.nameEn} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-default"
                        style={{ borderLeft: isRTL ? "none" : `3px solid ${fac.color}30`, borderRight: isRTL ? `3px solid ${fac.color}30` : "none" }}>
                        <div className="flex items-center gap-3">
                          <Users size={14} style={{ color: fac.color }} />
                          <div>
                            <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "#0A1F44" }}>{lang === "ar" ? dept.nameAr : dept.nameEn}</div>
                            <div style={{ fontSize: "0.75rem", color: "#9CA3AF" }}>{dept.students.toLocaleString()} {isRTL ? "طالب" : "students"}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-center">
                            <div style={{ fontWeight: 600, fontSize: "0.9rem", color: rateColor(dept.employment) }}>{dept.employment}%</div>
                            <div style={{ fontSize: "0.6rem", color: "#9CA3AF" }}>{isRTL ? "توظيف" : "Employ."}</div>
                          </div>
                          <div style={{ color: dept.trend === "up" ? "#10B981" : "#EF4444" }}>
                            {dept.trend === "up" ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
                          </div>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => toast.info(isRTL ? "جاري إضافة قسم جديد..." : "Adding new department...")}
                      className="w-full py-2 rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 transition-colors text-center" style={{ fontSize: "0.8125rem", color: "#9CA3AF" }}>
                      + {isRTL ? "إضافة قسم" : "Add Department"}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
