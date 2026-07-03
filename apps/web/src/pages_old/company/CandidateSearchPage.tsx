"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter, Bookmark, BookmarkCheck, Mail, Star, GraduationCap, MapPin, Briefcase } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const candidates = [
  { id: 1, nameAr: "أحمد حسن العنزي", nameEn: "Ahmed Hassan Al-Anzi", univAr: "KFUPM", univEn: "KFUPM", degreeAr: "علوم الحاسب", degreeEn: "Computer Science", gpa: "3.8", locationAr: "الرياض", locationEn: "Riyadh", score: 94, skills: ["Python", "ML", "TensorFlow", "SQL"], avatar: "AH", color: "#1D4ED8" },
  { id: 2, nameAr: "سارة المطيري", nameEn: "Sara Al-Mutairi", univAr: "KAU", univEn: "KAU", degreeAr: "علوم البيانات", degreeEn: "Data Science", gpa: "3.9", locationAr: "جدة", locationEn: "Jeddah", score: 91, skills: ["Python", "ML", "R", "Statistics"], avatar: "SM", color: "#7C3AED" },
  { id: 3, nameAr: "محمد خالد", nameEn: "Mohammed Khalid", univAr: "KSU", univEn: "KSU", degreeAr: "هندسة برمجيات", degreeEn: "Software Engineering", gpa: "3.6", locationAr: "الرياض", locationEn: "Riyadh", score: 84, skills: ["Python", "React", "SQL", "Docker"], avatar: "MK", color: "#0891B2" },
  { id: 4, nameAr: "فاطمة الراشدي", nameEn: "Fatima Al-Rashidi", univAr: "UQU", univEn: "UQU", degreeAr: "رياضيات", degreeEn: "Mathematics", gpa: "3.7", locationAr: "مكة", locationEn: "Mecca", score: 78, skills: ["Statistics", "R", "MATLAB", "SQL"], avatar: "FR", color: "#10B981" },
  { id: 5, nameAr: "عمر الزهراني", nameEn: "Omar Al-Zahrani", univAr: "NU", univEn: "NU", degreeAr: "ذكاء اصطناعي", degreeEn: "Artificial Intelligence", gpa: "3.5", locationAr: "نيوم", locationEn: "NEOM", score: 71, skills: ["AI", "Python", "Leadership", "Communication"], avatar: "OZ", color: "#F59E0B" },
  { id: 6, nameAr: "ريم العتيبي", nameEn: "Reem Al-Otaibi", univAr: "PSAU", univEn: "PSAU", degreeAr: "نظم المعلومات", degreeEn: "Information Systems", gpa: "3.8", locationAr: "الرياض", locationEn: "Riyadh", score: 88, skills: ["SQL", "Power BI", "Python", "Tableau"], avatar: "RO", color: "#EC4899" },
];

const scoreColor = (s: number) => s >= 85 ? "#10B981" : s >= 70 ? "#F59E0B" : "#EF4444";

export default function CandidateSearchPage() {
  const { isRTL, lang } = useLanguage();
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState<Set<number>>(new Set());
  const [sortBy, setSortBy] = useState<"score" | "gpa">("score");

  const filtered = candidates
    .filter(c => {
      const name = lang === "ar" ? c.nameAr : c.nameEn;
      return name.toLowerCase().includes(q.toLowerCase()) || c.skills.some(s => s.toLowerCase().includes(q.toLowerCase()));
    })
    .sort((a, b) => sortBy === "score" ? b.score - a.score : parseFloat(b.gpa) - parseFloat(a.gpa));

  const toggleSave = (id: number) => {
    setSaved(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast.info(isRTL ? "تمت إزالة المرشح من المحفوظين" : "Removed from saved"); }
      else { next.add(id); toast.success(isRTL ? "تم حفظ المرشح!" : "Candidate saved!"); }
      return next;
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "البحث عن المرشحين" : "Find Candidates"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? `${filtered.length} مرشح يطابق معايير البحث` : `${filtered.length} candidates matching your criteria`}</p>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-5 flex flex-wrap gap-3" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
        <div className="relative flex-1 min-w-[200px]">
          <Search size={15} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "14px" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isRTL ? "ابحث بالاسم أو المهارة..." : "Search by name or skill..."}
            className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "40px", [isRTL ? "paddingLeft" : "paddingRight"]: "14px", paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
          <Filter size={14} /> {isRTL ? "فلترة" : "Filter"}
        </button>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none" style={{ fontSize: "0.875rem", color: "#374151" }}>
          <option value="score">{isRTL ? "الأعلى تطابقاً" : "Best Match"}</option>
          <option value="gpa">{isRTL ? "الأعلى معدلاً" : "Highest GPA"}</option>
        </select>
      </div>

      {/* Candidates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c, i) => {
          const name = lang === "ar" ? c.nameAr : c.nameEn;
          const univ = lang === "ar" ? c.univAr : c.univEn;
          const degree = lang === "ar" ? c.degreeAr : c.degreeEn;
          const location = lang === "ar" ? c.locationAr : c.locationEn;
          const isSaved = saved.has(c.id);

          return (
            <motion.div key={c.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl p-5 border border-gray-100 relative" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              <button onClick={() => toggleSave(c.id)} className="absolute top-4 p-1.5 rounded-lg hover:bg-gray-100 transition-colors" style={{ [isRTL ? "left" : "right"]: "16px", color: isSaved ? "#1D4ED8" : "#9CA3AF" }}>
                {isSaved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}18`, border: `2px solid ${c.color}40` }}>
                  <span style={{ fontWeight: 800, fontSize: "0.8125rem", color: c.color }}>{c.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }}>{name}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{degree} · {univ}</div>
                </div>
                <div className="text-center flex-shrink-0">
                  <div style={{ fontWeight: 800, fontSize: "1.1rem", color: scoreColor(c.score) }}>{c.score}%</div>
                  <div style={{ fontSize: "0.6rem", color: "#9CA3AF" }}>{isRTL ? "تطابق" : "Match"}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {[{ icon: MapPin, t: location }, { icon: GraduationCap, t: `GPA ${c.gpa}` }].map(d => (
                  <div key={d.t} className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.75rem" }}>
                    <d.icon size={11} /><span>{d.t}</span>
                  </div>
                ))}
              </div>

              <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden mb-3">
                <motion.div initial={{ width: 0 }} animate={{ width: `${c.score}%` }} transition={{ duration: 1, delay: i * 0.06 }}
                  className="h-full rounded-full" style={{ background: scoreColor(c.score) }} />
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {c.skills.slice(0, 3).map(s => <span key={s} className="px-2 py-0.5 rounded-full" style={{ background: "#F3F4F6", color: "#374151", fontSize: "0.7rem" }}>{s}</span>)}
                {c.skills.length > 3 && <span style={{ fontSize: "0.7rem", color: "#9CA3AF" }}>+{c.skills.length - 3}</span>}
              </div>

              <div className="flex gap-2">
                <button onClick={() => toast.success(isRTL ? "تمت إضافة المرشح لقائمة المختصرين" : "Added to shortlist!")}
                  className="flex-1 py-2 rounded-lg hover:opacity-90 transition-all text-center" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 600, fontSize: "0.8rem" }}>
                  {isRTL ? "اختصار" : "Shortlist"}
                </button>
                <button onClick={() => toast.info(isRTL ? "جاري فتح الملف الكامل..." : "Opening full profile...")}
                  className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.8rem", color: "#374151" }}>
                  <Star size={13} />
                </button>
                <button onClick={() => toast.info(isRTL ? "جاري فتح البريد الإلكتروني..." : "Opening email...")}
                  className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.8rem", color: "#374151" }}>
                  <Mail size={13} />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
