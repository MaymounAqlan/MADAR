"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, FileText, CheckCircle, Zap, Download, Eye, Trash2, Plus, Sparkles, AlertTriangle, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const cvVersions = [
  { id: 1, nameAr: "السيرة الذاتية الرئيسية — بيانات وذكاء اصطناعي", nameEn: "Main CV — Data & AI", date: "2025-06-15", score: 78, active: true },
  { id: 2, nameAr: "نسخة الشركات التقنية", nameEn: "Tech Companies Version", date: "2025-05-20", score: 72, active: false },
];

const extractedSkills = ["Python", "Machine Learning", "TensorFlow", "SQL", "Data Analysis", "NumPy", "Pandas", "Deep Learning", "Statistics", "Scikit-learn", "Tableau", "Git"];
const missingSkills = ["AWS / Azure", "Docker / Kubernetes", "Spark / Kafka", "MLOps"];

const aiInsights = [
  { type: "success", textAr: "سيرتك الذاتية قوية في قسم المشاريع — اذكر التأثير بأرقام أكثر", textEn: "Your CV is strong in Projects — mention impact with more numbers", icon: CheckCircle, color: "#10B981" },
  { type: "warning", textAr: "أضف ملخصاً مهنياً مخصصاً لكل وظيفة تتقدم لها", textEn: "Add a tailored professional summary for each job you apply for", icon: AlertTriangle, color: "#F59E0B" },
  { type: "info", textAr: "المهارات السحابية مطلوبة في 83% من وظائف علوم البيانات — أضفها للأولوية", textEn: "Cloud skills required in 83% of Data Science jobs — prioritize adding them", icon: TrendingUp, color: "#1D4ED8" },
];

export default function StudentCVPage() {
  const { isRTL, lang } = useLanguage();
  const fileRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const [processed, setProcessed] = useState(false);
  const [activeCV, setActiveCV] = useState(1);

  const handleUpload = async (file?: File) => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2500));
    setProcessing(false);
    setProcessed(true);
    toast.success(isRTL ? "تم تحليل السيرة الذاتية بنجاح!" : "CV analyzed successfully!", {
      description: isRTL ? "استُخرجت 47 نقطة بيانات بنجاح" : "47 data points extracted",
    });
  };

  return (
    <div className="p-4 md:p-6 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "إدارة السيرة الذاتية" : "CV Management"}</h1>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "رفع وتحليل وإدارة سيرتك الذاتية بالذكاء الاصطناعي" : "Upload, analyze, and manage your CV with AI"}</p>
        </div>
        <button onClick={() => toast.info(isRTL ? "جاري تحميل قالب السيرة الذاتية..." : "Downloading CV template...")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
          <Download size={15} /> {isRTL ? "تحميل قالب" : "Download Template"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: CV Versions */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "16px" }}>{isRTL ? "نسخ السيرة الذاتية" : "CV Versions"}</div>
            <div className="space-y-3">
              {cvVersions.map(cv => (
                <div key={cv.id} onClick={() => setActiveCV(cv.id)}
                  className="p-3 rounded-xl border cursor-pointer transition-all"
                  style={{ borderColor: activeCV === cv.id ? "#1D4ED8" : "#E5E7EB", background: activeCV === cv.id ? "rgba(29,78,216,0.03)" : "white" }}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <FileText size={14} style={{ color: "#1D4ED8" }} />
                        <span style={{ fontWeight: 500, fontSize: "0.8125rem", color: "#0A1F44" }}>{lang === "ar" ? cv.nameAr : cv.nameEn}</span>
                      </div>
                      <div style={{ fontSize: "0.75rem", color: "#9CA3AF", marginTop: "4px" }}>{cv.date}</div>
                    </div>
                    <div className="text-center">
                      <div style={{ fontWeight: 700, fontSize: "1rem", color: cv.score >= 75 ? "#10B981" : "#F59E0B" }}>{cv.score}%</div>
                      <div style={{ fontSize: "0.6rem", color: "#9CA3AF" }}>Score</div>
                    </div>
                  </div>
                  {cv.active && (
                    <div className="mt-2 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      <span style={{ fontSize: "0.7rem", color: "#10B981", fontWeight: 500 }}>{isRTL ? "السيرة النشطة" : "Active CV"}</span>
                    </div>
                  )}
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => toast.info(isRTL ? "جاري فتح السيرة الذاتية..." : "Opening CV...")} className="flex-1 py-1.5 rounded-lg text-center hover:bg-blue-50 transition-colors" style={{ fontSize: "0.75rem", color: "#1D4ED8", border: "1px solid rgba(29,78,216,0.2)" }}>
                      <Eye size={11} className="inline me-1" /> {isRTL ? "عرض" : "View"}
                    </button>
                    <button onClick={() => toast.error(isRTL ? "تم حذف النسخة" : "Version deleted")} className="p-1.5 rounded-lg hover:bg-red-50 transition-colors" style={{ color: "#EF4444" }}>
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Upload new */}
            <div onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleUpload(e.dataTransfer.files[0]); }}
              onClick={() => fileRef.current?.click()}
              className="mt-3 p-4 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-400 cursor-pointer transition-all text-center"
              style={{ background: "#FAFAFA" }}>
              <input ref={fileRef} type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={e => handleUpload(e.target.files?.[0])} />
              <Plus size={20} className="mx-auto mb-2 text-gray-400" />
              <p style={{ fontSize: "0.8125rem", color: "#6B7280" }}>{isRTL ? "رفع نسخة جديدة" : "Upload New Version"}</p>
            </div>
          </div>
        </div>

        {/* Right: Analysis */}
        <div className="lg:col-span-2 space-y-4">
          {/* Processing state */}
          <AnimatePresence>
            {processing && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                className="bg-white rounded-2xl p-6 border border-blue-200 text-center" style={{ boxShadow: "0 4px 16px rgba(29,78,216,0.1)" }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(29,78,216,0.1)" }}>
                  <Sparkles size={28} style={{ color: "#1D4ED8" }} className="animate-pulse" />
                </div>
                <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "محرك الذكاء الاصطناعي يعمل..." : "AI Engine Processing..."}</div>
                <p style={{ fontSize: "0.875rem", color: "#6B7280" }}>{isRTL ? "جاري استخراج المهارات والتحليل..." : "Extracting skills and analyzing..."}</p>
                <div className="mt-4 h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div animate={{ width: ["0%", "100%"] }} transition={{ duration: 2.5, ease: "easeInOut" }} className="h-full rounded-full" style={{ background: "linear-gradient(90deg,#1D4ED8,#7C3AED)" }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* AI Score */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Zap size={17} style={{ color: "#1D4ED8" }} />
              <span style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "تقييم السيرة الذاتية بالذكاء الاصطناعي" : "AI CV Score"}</span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: isRTL ? "النتيجة الإجمالية" : "Overall", value: "78%", color: "#1D4ED8", bg: "#EFF6FF" },
                { label: isRTL ? "المهارات" : "Skills", value: "85%", color: "#10B981", bg: "#F0FDF4" },
                { label: isRTL ? "الخبرات" : "Experience", value: "72%", color: "#F59E0B", bg: "#FFFBEB" },
                { label: isRTL ? "التعليم" : "Education", value: "90%", color: "#7C3AED", bg: "#F5F3FF" },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-3 text-center" style={{ background: s.bg }}>
                  <div style={{ fontWeight: 800, fontSize: "1.4rem", color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: "0.7rem", color: "#6B7280", marginTop: "2px" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Extracted skills */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "12px" }}>{isRTL ? "المهارات المستخرجة" : "Extracted Skills"}</div>
            <div className="flex flex-wrap gap-2 mb-4">
              {extractedSkills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-full flex items-center gap-1.5" style={{ background: "rgba(16,185,129,0.08)", color: "#059669", fontSize: "0.8rem", fontWeight: 500, border: "1px solid rgba(16,185,129,0.2)" }}>
                  <CheckCircle size={11} /> {s}
                </span>
              ))}
            </div>
            <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44", marginBottom: "10px" }}>{isRTL ? "مهارات مفقودة (مطلوبة في السوق)" : "Missing Skills (Market Demanded)"}</div>
            <div className="flex flex-wrap gap-2">
              {missingSkills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-full" style={{ background: "rgba(239,68,68,0.08)", color: "#DC2626", fontSize: "0.8rem", fontWeight: 500, border: "1px solid rgba(239,68,68,0.2)" }}>
                  + {s}
                </span>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles size={17} style={{ color: "#7C3AED" }} />
              <span style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "توصيات الذكاء الاصطناعي" : "AI Recommendations"}</span>
            </div>
            <div className="space-y-3">
              {aiInsights.map((insight, i) => {
                const Icon = insight.icon;
                return (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: `${insight.color}08`, border: `1px solid ${insight.color}20` }}>
                    <Icon size={15} style={{ color: insight.color, flexShrink: 0, marginTop: "2px" }} />
                    <p style={{ fontSize: "0.8125rem", color: "#374151", lineHeight: 1.5 }}>{lang === "ar" ? insight.textAr : insight.textEn}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
