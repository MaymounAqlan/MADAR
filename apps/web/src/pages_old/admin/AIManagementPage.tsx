"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { BrainCircuit, RefreshCw, Settings, TrendingUp, CheckCircle, Zap, ArrowUpRight, BarChart3, Target } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const B   = { teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", navy: "#0F2347", silver: "#94A3B8" };

const models = [
  {
    id: "match",
    nameAr: "نموذج مطابقة الوظائف",
    nameEn: "Job Matching Model",
    descAr: "يطابق ملفات الطلاب بمتطلبات الوظائف باستخدام تعلم عميق متخصص",
    descEn: "Matches student profiles with job requirements using specialized deep learning",
    version: "v4.2.1", accuracy: 94, status: "active",
    trained: "2025-06-20", requests: "1.2M/day", icon: Target, color: B.teal,
    improvements: ["+2.3% accuracy vs v4.1", "40% faster inference", "Arabic language improved"],
  },
  {
    id: "cv",
    nameAr: "نموذج تحليل السيرة الذاتية",
    nameEn: "CV Analysis Model",
    descAr: "يستخرج أكثر من 50 نقطة بيانات من السيرة الذاتية في ثوانٍ",
    descEn: "Extracts 50+ data points from CVs in seconds with high precision",
    version: "v3.8.0", accuracy: 91, status: "active",
    trained: "2025-06-15", requests: "840K/day", icon: BrainCircuit, color: B.purple,
    improvements: ["+1.8% accuracy", "Arabic CV parsing improved", "PDF extraction enhanced"],
  },
  {
    id: "predict",
    nameAr: "نموذج توقع القبول",
    nameEn: "Acceptance Prediction",
    descAr: "يتوقع احتمالية قبول الطالب في الوظيفة قبل التقديم",
    descEn: "Predicts student acceptance probability before applying",
    version: "v2.5.3", accuracy: 87, status: "active",
    trained: "2025-06-10", requests: "320K/day", icon: TrendingUp, color: B.green,
    improvements: ["+3.1% accuracy", "New company-specific fine-tuning", "Confidence scores added"],
  },
  {
    id: "curriculum",
    nameAr: "نموذج تحليل المناهج",
    nameEn: "Curriculum Gap Analysis",
    descAr: "يقارن محتوى المناهج الجامعية بمتطلبات سوق العمل",
    descEn: "Compares university curriculum with job market requirements",
    version: "v1.9.2", accuracy: 89, status: "training",
    trained: "2025-06-25", requests: "45K/day", icon: BarChart3, color: "#F59E0B",
    improvements: ["New KSA market data", "Department-level analysis", "Trend forecasting added"],
  },
  {
    id: "jdgen",
    nameAr: "نموذج توليد الأوصاف الوظيفية",
    nameEn: "Job Description Generator",
    descAr: "يولّد أوصافاً وظيفية احترافية بالعربية والإنجليزية",
    descEn: "Generates professional job descriptions in Arabic and English",
    version: "v2.1.0", accuracy: 92, status: "active",
    trained: "2025-06-12", requests: "160K/day", icon: Zap, color: B.purple,
    improvements: ["Arabic quality improved", "Industry-specific templates", "Tone adjustment feature"],
  },
];

const statusCfg: Record<string, { ar: string; en: string; color: string; bg: string }> = {
  active:   { ar: "نشط",        en: "Active",    color: B.green,   bg: "rgba(15,168,120,0.12)"  },
  training: { ar: "قيد التدريب", en: "Training",  color: "#F59E0B", bg: "rgba(245,158,11,0.12)"  },
};

export default function AIManagementPage() {
  const { isRTL, lang } = useLanguage();
  const [training, setTraining] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>("match");

  const handleRetrain = async (id: string, name: string) => {
    setTraining(id);
    await new Promise(r => setTimeout(r, 2200));
    setTraining(null);
    toast.success(lang === "ar" ? "تم إعادة تدريب النموذج بنجاح! ✓" : "Model retrained successfully! ✓", {
      description: lang === "ar" ? `نموذج "${name}" محدّث وجاهز للنشر` : `"${name}" is updated and ready to deploy`,
    });
  };

  const totalRequests = models.reduce((a, m) => {
    const num = parseFloat(m.requests.replace(/[^0-9.]/g, "")) * (m.requests.includes("M") ? 1_000_000 : m.requests.includes("K") ? 1_000 : 1);
    return a + num;
  }, 0);

  return (
    <div className="p-5 md:p-7 max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-6">
        <h1 style={{ fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.03em", marginBottom: "4px" }}>
          {lang === "ar" ? "إدارة نماذج الذكاء الاصطناعي" : "AI Model Management"}
        </h1>
        <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
          {lang === "ar" ? "مراقبة وتحديث نماذج الذكاء الاصطناعي التي تشغّل منصة مدار" : "Monitor and update the AI models powering MADAR platform"}
        </p>
      </div>

      {/* Overview KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { ar: "نماذج نشطة",      en: "Active Models",   value: models.filter(m => m.status === "active").length,  color: B.green,  icon: CheckCircle  },
          { ar: "متوسط الدقة",     en: "Avg. Accuracy",   value: `${Math.round(models.reduce((a, m) => a + m.accuracy, 0) / models.length)}%`, color: B.teal, icon: TrendingUp },
          { ar: "طلبات/يوم",       en: "Requests / Day",  value: `${(totalRequests / 1_000_000).toFixed(1)}M`,       color: B.purple, icon: BarChart3    },
          { ar: "في التدريب الآن", en: "In Training",      value: models.filter(m => m.status === "training").length + (training ? 1 : 0), color: "#F59E0B", icon: RefreshCw },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="rounded-2xl p-5" style={{ background: "var(--card)", border: `1px solid var(--border)`, boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: `${s.color}15` }}>
                <Icon size={17} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 900, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.04em", lineHeight: 1, marginBottom: "4px" }}>{s.value}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? s.ar : s.en}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Models List */}
      <div className="space-y-3">
        {models.map((model, i) => {
          const Icon = model.icon;
          const sCfg = statusCfg[model.status];
          const isTraining = training === model.id || model.status === "training";
          const isExpanded = expanded === model.id;

          return (
            <motion.div key={model.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: `1px solid ${isExpanded ? model.color + "30" : "var(--border)"}`, boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>

              {/* Row */}
              <div className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-black/5 dark:hover:bg-white/[0.02] transition-colors"
                onClick={() => setExpanded(isExpanded ? null : model.id)}>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${model.color}12`, border: `1px solid ${model.color}25` }}>
                  {isTraining ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }}>
                      <RefreshCw size={22} style={{ color: "#F59E0B" }} />
                    </motion.div>
                  ) : (
                    <Icon size={22} style={{ color: model.color }} />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1 flex-wrap">
                    <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{lang === "ar" ? model.nameAr : model.nameEn}</span>
                    <span className="px-2 py-0.5 rounded" style={{ background: "var(--muted)", color: "var(--muted-foreground)", fontSize: "0.7rem", fontFamily: "monospace" }}>
                      {model.version}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full flex items-center gap-1.5"
                      style={{ background: sCfg.bg, color: sCfg.color, fontSize: "0.7rem", fontWeight: 700 }}>
                      {isTraining && <motion.span animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>●</motion.span>}
                      {isTraining ? (lang === "ar" ? "قيد التدريب" : "Training...") : (lang === "ar" ? sCfg.ar : sCfg.en)}
                    </span>
                  </div>
                  <p style={{ fontSize: "0.8125rem", color: "var(--muted-foreground)", lineHeight: 1.4 }}>{lang === "ar" ? model.descAr : model.descEn}</p>
                </div>

                {/* Accuracy */}
                <div className="text-center flex-shrink-0 hidden md:block">
                  <div style={{ fontWeight: 800, fontSize: "1.5rem", color: model.color, letterSpacing: "-0.04em", lineHeight: 1 }}>{model.accuracy}%</div>
                  <div style={{ fontSize: "0.65rem", color: "var(--muted-foreground)", marginTop: "2px" }}>{lang === "ar" ? "دقة" : "Accuracy"}</div>
                </div>

                {/* Meta */}
                <div className="hidden lg:block flex-shrink-0 text-right rtl:text-left">
                  <div style={{ fontSize: "0.75rem", color: model.color, fontWeight: 600 }}>{model.requests}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--muted-foreground)", marginTop: "2px" }}>{lang === "ar" ? "آخر تدريب:" : "Trained:"} {model.trained}</div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0" onClick={e => e.stopPropagation()}>
                  <motion.button
                    onClick={() => handleRetrain(model.id, lang === "ar" ? model.nameAr : model.nameEn)}
                    disabled={!!training}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all cursor-pointer"
                    style={{
                      background: training ? "var(--muted)" : `${model.color}15`,
                      color: training ? "var(--muted-foreground)" : model.color,
                      border: `1px solid ${training ? "var(--border)" : model.color + "30"}`,
                      fontSize: "0.8rem", cursor: training ? "not-allowed" : "pointer",
                    }}>
                    {training === model.id ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}><RefreshCw size={13} /></motion.div>
                    ) : <RefreshCw size={13} />}
                    {lang === "ar" ? "إعادة تدريب" : "Retrain"}
                  </motion.button>
                  <button onClick={() => toast.info(lang === "ar" ? "جاري فتح إعدادات النموذج..." : "Opening model settings...")}
                    className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 dark:text-gray-400 cursor-pointer">
                    <Settings size={15} />
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {isExpanded && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0 }}
                  className="border-t px-5 py-4" style={{ borderColor: "var(--border)" }}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Accuracy bar */}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--foreground)", marginBottom: "10px" }}>
                        {lang === "ar" ? "مقاييس الأداء" : "Performance Metrics"}
                      </div>
                      <div className="space-y-3">
                        {[
                          { label: lang === "ar" ? "الدقة الإجمالية" : "Overall Accuracy", val: model.accuracy, color: model.color },
                          { label: lang === "ar" ? "الثقة بالنتيجة" : "Confidence Score",  val: model.accuracy - 3, color: B.purple },
                          { label: lang === "ar" ? "سرعة الاستنتاج" : "Inference Speed",  val: 88, color: B.green },
                        ].map(m => (
                          <div key={m.label}>
                            <div className="flex justify-between mb-1">
                              <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>{m.label}</span>
                              <span style={{ fontSize: "0.8rem", fontWeight: 700, color: m.color }}>{m.val}%</span>
                            </div>
                            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                              <motion.div initial={{ width: 0 }} animate={{ width: `${m.val}%` }} transition={{ duration: 1 }}
                                className="h-full rounded-full" style={{ background: m.color }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Improvements */}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--foreground)", marginBottom: "10px" }}>
                        {lang === "ar" ? "التحسينات في هذا الإصدار" : "Improvements in this version"}
                      </div>
                      <div className="space-y-2">
                        {model.improvements.map(imp => (
                          <div key={imp} className="flex items-center gap-2.5">
                            <ArrowUpRight size={13} style={{ color: model.color, flexShrink: 0 }} />
                            <span style={{ fontSize: "0.8125rem", color: "var(--foreground)", opacity: 0.85 }}>{imp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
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
