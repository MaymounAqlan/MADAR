"use client";
import Link from 'next/link';
import { MadarLogo } from "../../components/MadarLogo";
import { motion } from "motion/react";
import { GraduationCap, Building2, BookOpen, ArrowLeft, ArrowRight, Globe } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const roles = [
  {
    id: "student",
    path: "/auth/register/student",
    iconEl: GraduationCap,
    color: "#1D4ED8",
    bg: "rgba(29,78,216,0.06)",
    border: "rgba(29,78,216,0.2)",
    titleAr: "طالب أو خريج",
    titleEn: "Student or Graduate",
    descAr: "ابحث عن فرص وظيفية مثالية وطوّر مهاراتك بمساعدة الذكاء الاصطناعي.",
    descEn: "Find perfect job opportunities and develop your skills with AI assistance.",
    statsAr: ["تحليل ذكي للسيرة الذاتية", "مطابقة فورية للوظائف", "تقرير فجوة المهارات"],
    statsEn: ["AI CV Analysis", "Instant Job Matching", "Skill Gap Report"],
    emoji: "🎓",
  },
  {
    id: "company",
    path: "/auth/register/company",
    iconEl: Building2,
    color: "#0891B2",
    bg: "rgba(8,145,178,0.06)",
    border: "rgba(8,145,178,0.2)",
    titleAr: "شركة أو صاحب عمل",
    titleEn: "Company or Employer",
    descAr: "اعثر على المواهب المثالية باستخدام خوارزميات الذكاء الاصطناعي المتقدمة.",
    descEn: "Find perfect talent using advanced AI algorithms.",
    statsAr: ["تصنيف المرشحين تلقائياً", "تحليل توافق المهارات", "توقع الأداء الوظيفي"],
    statsEn: ["Auto Candidate Ranking", "Skill Fit Analysis", "Performance Prediction"],
    emoji: "🏢",
  },
  {
    id: "university",
    path: "/auth/register/university",
    iconEl: BookOpen,
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.06)",
    border: "rgba(124,58,237,0.2)",
    titleAr: "جامعة أو مؤسسة أكاديمية",
    titleEn: "University or Academic Institution",
    descAr: "حلّل فجوات المناهج وتتبّع نتائج خريجيك بدقة.",
    descEn: "Analyze curriculum gaps and track graduate outcomes precisely.",
    statsAr: ["تحليل فجوات المناهج", "تتبع نتائج الخريجين", "شراكات صناعية"],
    statsEn: ["Curriculum Gap Analysis", "Graduate Tracking", "Industry Partnerships"],
    emoji: "🏛️",
  },
];

export default function RegisterPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen"
      style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif", background: "#F8FAFC" }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-8 py-6 bg-white border-b border-gray-100 z-10 relative">
        <Link href="/auth/login" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium" style={{ fontSize: "0.9375rem" }}>
          <Arrow size={20} strokeWidth={2.5} />
          {isRTL ? "تسجيل الدخول" : "Sign In"}
        </Link>
        <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
          <MadarLogo size={44} showWordmark />
        </Link>
        <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors font-medium text-gray-700" style={{ fontSize: "0.9375rem" }}>
          <Globe size={18} strokeWidth={2.5} />
          {isRTL ? "English" : "عربي"}
        </button>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 md:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 style={{ fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#111827", letterSpacing: "-0.02em", marginBottom: "16px" }}>
            {isRTL ? "من أنت في منظومة مدار؟" : "Who are you in the MADAR ecosystem?"}
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "600px", margin: "0 auto" }}>
            {isRTL ? "اختر دورك لننشئ لك تجربة مخصصة تماماً" : "Choose your role to create a fully personalized experience"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {roles.map((role, i) => {
            const Icon = role.iconEl;
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Link href={role.path}
                  className="block bg-white rounded-[2.5rem] p-10 border border-gray-100 hover:border-transparent transition-all group h-full flex flex-col"
                  style={{ boxShadow: "0 12px 40px rgba(0,0,0,0.04)" }}
                >
                  <div className="w-20 h-20 rounded-[1.25rem] flex items-center justify-center mb-8 transition-transform group-hover:scale-110" style={{ background: role.bg }}>
                    <Icon size={40} style={{ color: role.color }} />
                  </div>
                  <h3 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#111827", marginBottom: "12px", letterSpacing: "-0.01em" }}>
                    {lang === "ar" ? role.titleAr : role.titleEn}
                  </h3>
                  <p style={{ fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.65, marginBottom: "32px" }}>
                    {lang === "ar" ? role.descAr : role.descEn}
                  </p>
                  <div className="space-y-4 mb-10">
                    {(lang === "ar" ? role.statsAr : role.statsEn).map((s) => (
                      <div key={s} className="flex items-center gap-3">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: role.color }} />
                        <span style={{ fontSize: "1rem", color: "#374151", fontWeight: 600 }}>{s}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto py-4 rounded-2xl text-center transition-all group-hover:opacity-90 shadow-sm" style={{ background: role.bg, color: role.color, fontWeight: 700, fontSize: "1.125rem" }}>
                    {isRTL ? "ابدأ كـ " + role.titleAr : "Start as " + role.titleEn}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center mt-12" style={{ fontSize: "1rem", color: "#6B7280" }}>
          {isRTL ? "لديك حساب؟ " : "Already have an account? "}
          <Link href="/auth/login" className="font-bold hover:underline" style={{ color: "#1D4ED8" }}>
            {isRTL ? "سجل الدخول" : "Sign In"}
          </Link>
        </p>
      </div>
    </div>
  );
}
