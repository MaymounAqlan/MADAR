"use client";
import Link from 'next/link';
import { useState } from "react";
import { useNavigate, useLocation } from '@/hooks/useRouterHooks';

;
import { motion } from "motion/react";
import { Globe, ArrowLeft, ArrowRight, GraduationCap, Mail, Lock, Eye, EyeOff, CheckCircle } from "lucide-react";
import { MadarLogo } from "../../components/MadarLogo";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const types = {
  ar: ["جامعة حكومية", "جامعة خاصة", "كلية تقنية", "معهد تدريب", "أخرى"],
  en: ["Public University", "Private University", "Technical College", "Training Institute", "Other"],
};

const sizes = {
  ar: ["أقل من 5,000 طالب", "5,000 - 15,000 طالب", "15,000 - 30,000 طالب", "أكثر من 30,000 طالب"],
  en: ["Less than 5,000 Students", "5,000 - 15,000 Students", "15,000 - 30,000 Students", "30,000+ Students"],
};

export default function RegisterUniversityPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const navigate = useNavigate();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  const [form, setForm] = useState({ university: "", type: "", size: "", website: "", firstName: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const f = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    toast.success(isRTL ? "تم إنشاء حساب الجامعة بنجاح! 🎓" : "University account created! 🎓");
    setTimeout(() => navigate("/university"), 700);
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen flex" style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[42%] p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg,#2E1065 0%,#4C1D95 50%,#5B21B6 100%)" }}>
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <Link href="/" className="relative">
          <MadarLogo size={44} showWordmark wordmarkColor="white" />
        </Link>
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6" style={{ background: "rgba(167,139,250,0.2)", border: "1px solid rgba(167,139,250,0.4)" }}>
            <GraduationCap size={32} style={{ color: "#C4B5FD" }} />
          </div>
          <h2 style={{ fontWeight: 800, fontSize: "1.8rem", color: "white", lineHeight: 1.2, marginBottom: "16px" }}>
            {isRTL ? "قم بتمكين خريجيك" : "Empower Your Graduates"}
          </h2>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9375rem", lineHeight: 1.7, marginBottom: "24px" }}>
            {isRTL ? "اربط طلابك بأفضل الفرص الوظيفية وتتبع نجاحهم المهني من خلال منصة واحدة متكاملة." : "Connect your students with top career opportunities and track their professional success in one unified platform."}
          </p>
          {(isRTL
            ? ["تتبع توظيف الخريجين لحظياً", "تحليل الفجوة المهارية مع سوق العمل", "توجيه مهني مدعوم بالذكاء الاصطناعي", "بناء شراكات استراتيجية مع الشركات"]
            : ["Real-time Graduate Employment Tracking", "Market Skill Gap Analysis", "AI-Powered Career Guidance", "Build Strategic Corporate Partnerships"]
          ).map((feature) => (
            <div key={feature} className="flex items-center gap-3 mb-3">
              <CheckCircle size={15} style={{ color: "#A78BFA", flexShrink: 0 }} />
              <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.75)" }}>{feature}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-6">
          {[{ v: "+45%", l: isRTL ? "معدل توظيف الخريجين" : "Graduate Employment Rate" }, { v: "100%", l: isRTL ? "مواءمة المناهج" : "Curriculum Alignment" }].map(s => (
            <div key={s.l}>
              <div style={{ fontWeight: 800, fontSize: "1.5rem", color: "white" }}>{s.v}</div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="flex items-center justify-between px-8 py-6 z-10">
          <Link href="/auth/register" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium" style={{ fontSize: "0.9375rem" }}>
            <Arrow size={20} strokeWidth={2.5} /> {isRTL ? "اختيار الدور" : "Choose Role"}
          </Link>
          <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors font-medium text-gray-700" style={{ fontSize: "0.9375rem" }}>
            <Globe size={18} strokeWidth={2.5} /> {isRTL ? "English" : "عربي"}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-8 sm:px-16 md:px-24 lg:px-32 py-12">
          <div className="w-full max-w-[680px] relative">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h2 style={{ fontWeight: 800, fontSize: "2.5rem", color: "#111827", letterSpacing: "-0.02em", marginBottom: "12px" }}>
                {isRTL ? "إنشاء حساب جامعة" : "Create University Account"}
              </h2>
              <p style={{ fontSize: "1.125rem", color: "#6B7280", marginBottom: "40px", lineHeight: 1.5 }}>
                {isRTL ? "خطوة " + step + " من 2" : "Step " + step + " of 2"}
              </p>

              <div className="flex gap-2 mb-8">
                {[1, 2].map(s => <div key={s} className="flex-1 h-1.5 rounded-full" style={{ background: s <= step ? "#8B5CF6" : "#E5E7EB", transition: "background 0.3s" }} />)}
              </div>

              <div className="space-y-4">
                {step === 1 && (
                  <>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "اسم الجامعة" : "University Name"}</label>
                      <div className="relative">
                        <GraduationCap size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input value={form.university} onChange={e => f("university", e.target.value)} placeholder={isRTL ? "جامعة الملك سعود" : "King Saud University"}
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "نوع المؤسسة التعليمية" : "Institution Type"}</label>
                      <select value={form.type} onChange={e => f("type", e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 px-5 transition-all text-gray-900"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }}>
                        <option value="">{isRTL ? "اختر النوع" : "Select type"}</option>
                        {types[lang].map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "عدد الطلاب" : "Number of Students"}</label>
                      <select value={form.size} onChange={e => f("size", e.target.value)} className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 px-5 transition-all text-gray-900"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }}>
                        <option value="">{isRTL ? "اختر العدد" : "Select range"}</option>
                        {sizes[lang].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "اسم مسؤول الحساب" : "Account Manager Name"}</label>
                      <input value={form.firstName} onChange={e => f("firstName", e.target.value)} placeholder={isRTL ? "د. أحمد العتيبي" : "Dr. Ahmed Alotaibi"}
                        className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 px-5 transition-all text-gray-900 placeholder:text-gray-400"
                        style={{ paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "البريد الجامعي الرسمي" : "Official University Email"}</label>
                      <div className="relative">
                        <Mail size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input type="email" value={form.email} onChange={e => f("email", e.target.value)} placeholder="careers@university.edu.sa"
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-gray-900 placeholder:text-gray-400"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "كلمة المرور" : "Password"}</label>
                      <div className="relative">
                        <Lock size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                        <input type={showPass ? "text" : "password"} value={form.password} onChange={e => f("password", e.target.value)}
                          className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-gray-900"
                          style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "52px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                        <button type="button" onClick={() => setShowPass(!showPass)} className="absolute top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors" style={{ [isRTL ? "left" : "right"]: "18px" }}>
                          {showPass ? <EyeOff size={22} /> : <Eye size={22} />}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                <div className="flex gap-4 mt-8">
                  {step > 1 && (
                    <button onClick={() => setStep(1)} className="flex-1 py-5 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "1.0625rem", color: "#374151", fontWeight: 700 }}>
                      {isRTL ? "السابق" : "Back"}
                    </button>
                  )}
                  {step === 1 ? (
                    <button onClick={() => setStep(2)} className="flex-1 py-5 rounded-2xl hover:opacity-90 transition-all shadow-[0_8px_30px_rgba(139,92,246,0.2)]"
                      style={{ background: "linear-gradient(135deg,#7C3AED,#8B5CF6)", color: "white", fontWeight: 800, fontSize: "1.125rem" }}>
                      {isRTL ? "التالي" : "Next"}
                    </button>
                  ) : (
                    <button onClick={handleSubmit} disabled={loading} className="flex-1 py-5 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(139,92,246,0.2)]"
                      style={{ background: loading ? "#9CA3AF" : "linear-gradient(135deg,#7C3AED,#8B5CF6)", color: "white", fontWeight: 800, fontSize: "1.125rem" }}>
                      {loading ? (<><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white" />{isRTL ? "جاري..." : "Creating..."}</>) : isRTL ? "إنشاء الحساب" : "Create Account"}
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
