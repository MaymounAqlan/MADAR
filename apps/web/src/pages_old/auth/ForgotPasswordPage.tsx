"use client";
import { useState } from "react";
import Link from 'next/link';
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowLeft, ArrowRight, CheckCircle, Globe } from "lucide-react";
import { MadarLogo } from "../../components/MadarLogo";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ForgotPasswordPage() {
  const { isRTL, toggleLang } = useLanguage();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  const handleSend = async () => {
    if (!email.includes("@")) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen flex items-center justify-center bg-gray-50 px-4"
      style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      <div className="w-full max-w-[560px]">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <Link href="/auth/login" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium" style={{ fontSize: "0.9375rem" }}>
            <Arrow size={20} strokeWidth={2.5} /> {isRTL ? "تسجيل الدخول" : "Back to Login"}
          </Link>
          <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors font-medium text-gray-700" style={{ fontSize: "0.9375rem" }}>
            <Globe size={18} strokeWidth={2.5} /> {isRTL ? "English" : "عربي"}
          </button>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-[2rem] p-12" style={{ boxShadow: "0 20px 80px rgba(0,0,0,0.06)" }}>
          {/* Logo */}
          <div className="mb-10 text-center flex justify-center">
            <MadarLogo size={52} showWordmark />
          </div>

          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto" style={{ background: "rgba(29,78,216,0.08)" }}>
                  <Mail size={32} style={{ color: "#1D4ED8" }} />
                </div>
                <h2 className="text-center" style={{ fontWeight: 800, fontSize: "2rem", color: "#111827", marginBottom: "12px", letterSpacing: "-0.02em" }}>
                  {isRTL ? "نسيت كلمة المرور؟" : "Forgot Your Password?"}
                </h2>
                <p className="text-center" style={{ fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.65, marginBottom: "36px" }}>
                  {isRTL
                    ? "أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة مرورك."
                    : "Enter your email and we'll send you a link to reset your password."}
                </p>
                <div className="space-y-6">
                  <div>
                    <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>
                      {isRTL ? "البريد الإلكتروني" : "Email Address"}
                    </label>
                    <div className="relative">
                      <Mail size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                      <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                        placeholder={isRTL ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                        onKeyDown={e => e.key === "Enter" && handleSend()}
                        className="w-full rounded-2xl border border-gray-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-900 placeholder:text-gray-400"
                        style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", fontWeight: 500 }} />
                    </div>
                  </div>
                  <button onClick={handleSend} disabled={loading || !email.includes("@")}
                    className="w-full py-5 rounded-2xl hover:opacity-90 flex items-center justify-center gap-2 transition-all shadow-[0_8px_30px_rgba(29,78,216,0.2)]"
                    style={{ background: loading || !email.includes("@") ? "#9CA3AF" : "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 800, fontSize: "1.125rem", cursor: loading || !email.includes("@") ? "not-allowed" : "pointer" }}>
                    {loading ? (
                      <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white" />
                        {isRTL ? "جاري الإرسال..." : "Sending..."}</>
                    ) : isRTL ? "إرسال رابط إعادة التعيين" : "Send Reset Link"}
                  </button>
                  <p className="text-center mt-6" style={{ fontSize: "1rem", color: "#6B7280" }}>
                    {isRTL ? "تذكرت كلمة المرور؟ " : "Remember your password? "}
                    <Link href="/auth/login" className="font-bold hover:underline" style={{ color: "#1D4ED8" }}>{isRTL ? "تسجيل الدخول" : "Sign In"}</Link>
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(16,185,129,0.1)" }}>
                  <CheckCircle size={40} style={{ color: "#10B981" }} />
                </motion.div>
                <h3 style={{ fontWeight: 800, fontSize: "1.75rem", color: "#111827", marginBottom: "12px", letterSpacing: "-0.02em" }}>
                  {isRTL ? "تم إرسال الرابط!" : "Link Sent!"}
                </h3>
                <p style={{ fontSize: "1.0625rem", color: "#6B7280", lineHeight: 1.65, marginBottom: "36px" }}>
                  {isRTL ? `أرسلنا رابط إعادة التعيين إلى ${email}. تحقق من بريدك الإلكتروني.` : `We sent a reset link to ${email}. Check your inbox.`}
                </p>
                <div className="space-y-4">
                  <button onClick={() => setSent(false)} className="w-full py-5 rounded-2xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "1.0625rem", color: "#374151", fontWeight: 700 }}>
                    {isRTL ? "إعادة الإرسال" : "Resend Email"}
                  </button>
                  <Link href="/auth/login" className="block w-full py-5 rounded-2xl text-center transition-all hover:opacity-90 shadow-[0_8px_30px_rgba(29,78,216,0.2)]"
                    style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 800, fontSize: "1.125rem" }}>
                    {isRTL ? "العودة لتسجيل الدخول" : "Back to Sign In"}
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
