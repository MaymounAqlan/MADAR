"use client";
import Link from 'next/link';
import { useState } from "react";
import { useNavigate, useLocation } from '@/hooks/useRouterHooks';

;
import { motion } from "motion/react";
import { Globe, ArrowLeft, ArrowRight, User, Mail, Lock, GraduationCap, Eye, EyeOff, CheckCircle } from "lucide-react";
import { MadarLogo } from "../../components/MadarLogo";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const universities = [
  { ar: "جامعة الملك عبدالعزيز", en: "King Abdulaziz University" },
  { ar: "جامعة الملك فهد للبترول والمعادن", en: "KFUPM" },
  { ar: "جامعة الملك سعود", en: "King Saud University" },
  { ar: "جامعة الملك عبدالله", en: "KAUST" },
  { ar: "جامعة الأميرة نورة", en: "Princess Nourah University" },
  { ar: "جامعة نيوم", en: "NEOM University" },
  { ar: "أخرى", en: "Other" },
];

export default function RegisterStudentPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const navigate = useNavigate();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  const [form, setForm] = useState({ name: "", email: "", university: "", major: "", year: "", password: "", confirm: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const f = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success(isRTL ? "تم إنشاء الحساب بنجاح! 🎉" : "Account created successfully! 🎉", {
      description: isRTL ? "مرحباً بك في مدار — جاري الانتقال..." : "Welcome to MADAR — redirecting...",
    });
    setTimeout(() => navigate("/student"), 700);
  };

  const steps = isRTL
    ? ["المعلومات الشخصية", "التفاصيل الأكاديمية", "كلمة المرور"]
    : ["Personal Info", "Academic Details", "Password"];

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen flex" style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[42%] p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg,#060F22 0%,#0A1F44 50%,#0F2F6B 100%)" }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <Link href="/" className="relative">
          <MadarLogo size={44} showWordmark wordmarkColor="white" />
        </Link>
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(29,78,216,0.2)", border: "1px solid rgba(29,78,216,0.4)" }}>
            <GraduationCap size={32} style={{ color: "#60A5FA" }} />
          </div>
          <h2 style={{ fontWeight: 800, fontSize: "1.8rem", color: "white", lineHeight: 1.2, marginBottom: "16px" }}>
            {isRTL ? "انطلق نحو مستقبلك المهني" : "Launch Your Career"}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem", lineHeight: 1.7 }}>
            {isRTL ? "سجّل كطالب واحصل على تحليل ذكي لمهاراتك ومطابقة فورية مع الوظائف المثالية." : "Register as a student and get AI-powered skill analysis and instant job matching."}
          </p>
          <div className="mt-8 space-y-3">
            {(isRTL
              ? ["تحليل السيرة الذاتية بالذكاء الاصطناعي", "مطابقة الوظائف الفورية", "تقرير فجوة المهارات الشخصية", "اتجاهات سوق العمل الحية"]
              : ["AI CV Analysis", "Instant Job Matching", "Personal Skill Gap Report", "Live Market Trends"]
            ).map((f) => (
              <div key={f} className="flex items-center gap-3">
                <CheckCircle size={15} style={{ color: "#34D399", flexShrink: 0 }} />
                <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.3)" }}>© 2025 MADAR. {isRTL ? "جميع الحقوق محفوظة." : "All rights reserved."}</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="flex items-center justify-between px-8 py-6 z-10">
          <Link href="/auth/register" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium" style={{ fontSize: "0.9375rem" }}>
            <Arrow size={20} strokeWidth={2.5} />
            {isRTL ? "اختيار الدور" : "Choose Role"}
          </Link>
          <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors font-medium text-gray-700" style={{ fontSize: "0.9375rem" }}>
            <Globe size={18} strokeWidth={2.5} />
            {isRTL ? "English" : "عربي"}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-8 sm:px-16 md:px-24 lg:px-32 py-12">
          <div className="w-full max-w-[680px] relative">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontWeight: 800, fontSize: "2.5rem", color: "#111827", letterSpacing: "-0.02em", marginBottom: "12px" }}>
                {isRTL ? "إنشاء حساب طالب" : "Create Student Account"}
              </h2>
              <p style={{ fontSize: "1.125rem", color: "#6B7280", marginBottom: "40px", lineHeight: 1.5 }}>
                {isRTL ? "خطوة " + step + " من 3: " + steps[step - 1] : "Step " + step + " of 3: " + steps[step - 1]}
              </p>

              {/* Progress */}
              <div className="flex gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex-1 h-1.5 rounded-full" style={{ background: s <= step ? "#1D4ED8" : "#E5E7EB", transition: "background 0.3s" }} />
                ))}
              </div>

              <div className="space-y-4">
                {step === 1 && (
                  <>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "الاسم الكامل" : "Full Name"}</label>
                      <div className="relative">
                        <User size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input value={form.name} onChange={e => f("name", e.target.value)} placeholder={isRTL ? "أحمد حسن" : "Ahmed Hassan"}
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "البريد الإلكتروني" : "Email Address"}</label>
                      <div className="relative">
                        <Mail size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input type="email" value={form.email} onChange={e => f("email", e.target.value)} placeholder="ahmed@example.com"
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                      </div>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "الجامعة" : "University"}</label>
                      <select value={form.university} onChange={e => f("university", e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-5 transition-all text-gray-900"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }}>
                        <option value="">{isRTL ? "اختر جامعتك" : "Select your university"}</option>
                        {universities.map(u => <option key={u.en} value={u.en}>{lang === "ar" ? u.ar : u.en}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "التخصص" : "Major"}</label>
                      <input value={form.major} onChange={e => f("major", e.target.value)} placeholder={isRTL ? "علوم الحاسب والذكاء الاصطناعي" : "Computer Science & AI"}
                        className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-5 transition-all text-gray-900 placeholder:text-gray-400"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "السنة الدراسية" : "Academic Year"}</label>
                      <select value={form.year} onChange={e => f("year", e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 px-5 transition-all text-gray-900"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }}>
                        <option value="">{isRTL ? "اختر السنة" : "Select year"}</option>
                        {(isRTL ? ["السنة الأولى", "الثانية", "الثالثة", "الرابعة", "خريج"] : ["1st Year", "2nd Year", "3rd Year", "4th Year", "Graduate"]).map(y => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "كلمة المرور" : "Password"}</label>
                      <div className="relative">
                        <Lock size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input type={showPass ? "text" : "password"} value={form.password} onChange={e => f("password", e.target.value)}
                          placeholder={isRTL ? "8 أحرف على الأقل" : "At least 8 characters"}
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "52px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors" style={{ [isRTL ? "left" : "right"]: "18px" }}>
                          {showPass ? <EyeOff size={22} /> : <Eye size={22} />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "تأكيد كلمة المرور" : "Confirm Password"}</label>
                      <div className="relative">
                        <Lock size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input type="password" value={form.confirm} onChange={e => f("confirm", e.target.value)}
                          placeholder={isRTL ? "أعد إدخال كلمة المرور" : "Re-enter password"}
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                      </div>
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer mt-2">
                      <input type="checkbox" className="mt-1 w-4 h-4 rounded accent-blue-600" />
                      <span style={{ fontSize: "0.9375rem", color: "#4B5563", lineHeight: 1.5 }}>
                        {isRTL ? "أوافق على " : "I agree to the "}
                        <a href="#" className="font-semibold" style={{ color: "#1D4ED8" }}>{isRTL ? "الشروط والأحكام" : "Terms & Conditions"}</a>
                        {isRTL ? " وسياسة الخصوصية" : " and Privacy Policy"}
                      </span>
                    </label>
                  </>
                )}

                <div className="flex gap-4 mt-8">
                  {step > 1 && (
                    <button onClick={() => setStep(s => s - 1)} className="flex-1 py-5 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "1.0625rem", color: "#374151", fontWeight: 700 }}>
                      {isRTL ? "السابق" : "Back"}
                    </button>
                  )}
                  {step < 3 ? (
                    <button onClick={() => setStep(s => s + 1)} className="flex-1 py-5 rounded-2xl hover:opacity-90 transition-all shadow-[0_8px_30px_rgba(29,78,216,0.2)]"
                      style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 800, fontSize: "1.125rem" }}>
                      {isRTL ? "التالي" : "Next"}
                    </button>
                  ) : (
                    <button onClick={handleSubmit} disabled={loading} className="flex-1 py-5 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(29,78,216,0.2)]"
                      style={{ background: loading ? "#9CA3AF" : "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 800, fontSize: "1.125rem" }}>
                      {loading ? (
                        <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white" />
                          {isRTL ? "جاري الإنشاء..." : "Creating..."}</>
                      ) : isRTL ? "إنشاء الحساب" : "Create Account"}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
