"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, DollarSign, Clock, Bookmark, BookmarkCheck, Filter } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const allJobs = [
  { id: 1, titleAr: "عالم بيانات أول", titleEn: "Senior Data Scientist", company: "Saudi Aramco", logo: "SA", logoColor: "#0891B2", locationAr: "الظهران", locationEn: "Dhahran, KSA", salary: "SAR 25K–35K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ يومين", postedEn: "2d ago", match: 94, tags: ["Python", "ML", "SQL"] },
  { id: 2, titleAr: "مهندس تعلم آلي", titleEn: "Machine Learning Engineer", company: "STC", logo: "STC", logoColor: "#7C3AED", locationAr: "الرياض", locationEn: "Riyadh, KSA", salary: "SAR 20K–28K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ يوم", postedEn: "1d ago", match: 88, tags: ["TensorFlow", "Python", "MLOps"] },
  { id: 3, titleAr: "محلل بيانات أعمال", titleEn: "Business Intelligence Analyst", company: "SABIC", logo: "SB", logoColor: "#10B981", locationAr: "الرياض", locationEn: "Riyadh, KSA", salary: "SAR 15K–22K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ 5 أيام", postedEn: "5d ago", match: 76, tags: ["SQL", "Power BI", "Excel"] },
  { id: 4, titleAr: "مهندس بيانات", titleEn: "Data Engineer", company: "Noon", logo: "N", logoColor: "#F59E0B", locationAr: "دبي", locationEn: "Dubai, UAE", salary: "AED 22K–30K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ 3 أيام", postedEn: "3d ago", match: 82, tags: ["Spark", "Kafka", "Python"] },
  { id: 5, titleAr: "باحث ذكاء اصطناعي", titleEn: "AI Research Scientist", company: "SDAIA", logo: "SD", logoColor: "#8B5CF6", locationAr: "الرياض", locationEn: "Riyadh, KSA", salary: "SAR 28K–40K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ أسبوع", postedEn: "1w ago", match: 68, tags: ["NLP", "PyTorch", "Research"] },
  { id: 6, titleAr: "مدير منتج — الذكاء الاصطناعي", titleEn: "AI Product Manager", company: "Mada", logo: "MA", logoColor: "#0891B2", locationAr: "الرياض", locationEn: "Riyadh, KSA", salary: "SAR 22K–30K", typeAr: "دوام كامل", typeEn: "Full-time", postedAr: "منذ يومين", postedEn: "2d ago", match: 71, tags: ["Product", "AI", "Agile"] },
];

const scoreColor = (s: number) => s >= 80 ? "#10B981" : s >= 65 ? "#F59E0B" : "#EF4444";

export default function JobSearchPage() {
  const { isRTL, lang } = useLanguage();
  const [q, setQ] = useState("");
  const [saved, setSaved] = useState<Set<number>>(new Set([2]));
  const [sortBy, setSortBy] = useState<"match" | "date">("match");

  const filteredJobs = allJobs
    .filter(j => {
      const t = lang === "ar" ? j.titleAr : j.titleEn;
      return t.toLowerCase().includes(q.toLowerCase()) || j.company.toLowerCase().includes(q.toLowerCase());
    })
    .sort((a, b) => sortBy === "match" ? b.match - a.match : 0);

  const toggleSave = (id: number) => {
    setSaved(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); toast.info(isRTL ? "تم إلغاء الحفظ" : "Removed from saved"); }
      else { next.add(id); toast.success(isRTL ? "تم حفظ الوظيفة" : "Job saved!"); }
      return next;
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "البحث عن الوظائف" : "Job Search"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? `${filteredJobs.length} وظيفة مناسبة لملفك الشخصي` : `${filteredJobs.length} jobs matching your profile`}</p>
      </div>

      {/* Search bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-5" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "14px" }} />
            <input value={q} onChange={e => setQ(e.target.value)}
              placeholder={isRTL ? "ابحث عن وظيفة أو شركة..." : "Search job or company..."}
              className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "42px", [isRTL ? "paddingLeft" : "paddingRight"]: "14px", paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
              <Filter size={15} /> {isRTL ? "تصفية" : "Filter"}
            </button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value as any)}
              className="px-3 py-2.5 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ fontSize: "0.875rem", color: "#374151" }}>
              <option value="match">{isRTL ? "الأكثر تطابقاً" : "Best Match"}</option>
              <option value="date">{isRTL ? "الأحدث" : "Newest"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Job Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredJobs.map((job, i) => {
          const title = lang === "ar" ? job.titleAr : job.titleEn;
          const location = lang === "ar" ? job.locationAr : job.locationEn;
          const type = lang === "ar" ? job.typeAr : job.typeEn;
          const posted = lang === "ar" ? job.postedAr : job.postedEn;
          const isSaved = saved.has(job.id);

          return (
            <motion.div key={job.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5, boxShadow: "0 12px 32px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-xl p-5 border border-gray-100 cursor-pointer relative"
              style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
              {/* Save button */}
              <button onClick={() => toggleSave(job.id)} className="absolute top-4 p-1.5 rounded-lg hover:bg-gray-100 transition-colors" style={{ [isRTL ? "left" : "right"]: "16px", color: isSaved ? "#1D4ED8" : "#9CA3AF" }}>
                {isSaved ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
              </button>

              {/* Header */}
              <div className="flex items-start gap-3 mb-4 pe-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${job.logoColor}15`, border: `1px solid ${job.logoColor}30` }}>
                  <span style={{ fontWeight: 800, fontSize: "0.65rem", color: job.logoColor }}>{job.logo}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }} className="truncate">{title}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{job.company}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                {[{ icon: MapPin, t: location }, { icon: DollarSign, t: job.salary }, { icon: Clock, t: posted }].map(d => (
                  <div key={d.t} className="flex items-center gap-1 text-gray-400" style={{ fontSize: "0.75rem" }}>
                    <d.icon size={11} /><span>{d.t}</span>
                  </div>
                ))}
              </div>

              {/* Match */}
              <div className="flex items-center justify-between mb-3">
                <span style={{ fontSize: "0.75rem", color: "#6B7280" }}>{isRTL ? "نسبة التطابق" : "Match Score"}</span>
                <span className="px-2 py-0.5 rounded-full" style={{ background: `${scoreColor(job.match)}15`, color: scoreColor(job.match), fontSize: "0.75rem", fontWeight: 700 }}>{job.match}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden mb-3">
                <motion.div initial={{ width: 0 }} animate={{ width: `${job.match}%` }} transition={{ duration: 1, delay: i * 0.06 }}
                  className="h-full rounded-full" style={{ background: scoreColor(job.match) }} />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {job.tags.map(t => <span key={t} className="px-2 py-0.5 rounded-full" style={{ background: "#F3F4F6", color: "#374151", fontSize: "0.7rem" }}>{t}</span>)}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button onClick={() => toast.success(isRTL ? "تم التقديم بنجاح!" : "Applied successfully!", { description: isRTL ? `تم إرسال طلبك إلى ${job.company}` : `Application sent to ${job.company}` })}
                  className="flex-1 py-2 rounded-lg hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 600, fontSize: "0.8rem" }}>
                  {isRTL ? "تقدم الآن" : "Apply Now"}
                </button>
                <button onClick={() => toggleSave(job.id)} className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ color: isSaved ? "#1D4ED8" : "#374151", fontSize: "0.8rem" }}>
                  {isSaved ? (isRTL ? "محفوظة" : "Saved") : (isRTL ? "حفظ" : "Save")}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
