"use client";
import Link from 'next/link';
import { useState } from "react";
import { useNavigate, useLocation } from '@/hooks/useRouterHooks';

;
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Mail, Lock, ArrowLeft, ArrowRight, CheckCircle, Globe, AlertCircle, GraduationCap, Building2, BookOpen, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../i18n/LanguageContext";
import { MadarLogo, madarLogo } from "../components/MadarLogo";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import dynamic from 'next/dynamic';
const World = dynamic(() => import('../components/ui/globe').then(m => m.World), { ssr: false });
const B = { navy: "#0F2347", teal: "#00B4D8", purple: "#7040B0", green: "#0FA878" };

const demoRoles = [
  { role: "student" as const, icon: GraduationCap, color: B.teal, bg: "rgba(0,180,216,0.1)", labelAr: "دخول كطالب", labelEn: "Sign in as Student" },
  { role: "company" as const, icon: Building2, color: B.purple, bg: "rgba(112,64,176,0.1)", labelAr: "دخول كشركة", labelEn: "Sign in as Company" },
  { role: "university" as const, icon: BookOpen, color: B.green, bg: "rgba(15,168,120,0.1)", labelAr: "دخول كجامعة", labelEn: "Sign in as University" },
];

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zM20.45 20.45h-3.56v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.15 1.46-2.15 2.96v5.7h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.84 3.36-1.84 3.59 0 4.25 2.36 4.25 5.43v6.3z" fill="#0A66C2"/>
  </svg>
);

export default function LoginPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const navigate = useNavigate();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<string | null>(null);
  const [emailErr, setEmailErr] = useState("");
  const [passErr, setPassErr] = useState("");

  const validate = () => {
    let ok = true;
    if (!email.includes("@")) { setEmailErr(isRTL ? "يرجى إدخال بريد إلكتروني صحيح" : "Please enter a valid email"); ok = false; } else setEmailErr("");
    if (password.length < 6) { setPassErr(isRTL ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل" : "Password must be at least 6 characters"); ok = false; } else setPassErr("");
    return ok;
  };

  const handleLogin = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    toast.success(isRTL ? "تم تسجيل الدخول بنجاح!" : "Signed in successfully!", { description: isRTL ? "جاري نقلك..." : "Redirecting..." });
    setTimeout(() => navigate("/student"), 600);
  };

  const handleDemoLogin = async (role: "student" | "company" | "university") => {
    setDemoLoading(role);
    await new Promise(r => setTimeout(r, 900));
    setDemoLoading(null);
    toast.success(isRTL ? "مرحباً بك!" : "Welcome!", { description: isRTL ? `جاري فتح بوابة ${role === "student" ? "الطالب" : role === "company" ? "الشركة" : "الجامعة"}...` : `Opening ${role} portal...` });
    setTimeout(() => navigate(`/${role}`), 400);
  };

  const feats = isRTL
    ? ["تحليل السيرة الذاتية بالذكاء الاصطناعي", "مطابقة الوظائف الفورية", "تقرير فجوة المهارات", "اتجاهات سوق العمل الحية"]
    : ["AI CV Analysis", "Instant Job Matching", "Personal Skill Gap Report", "Live Market Trends"];

  const colors = ["#00B4D8", "#7040B0", "#0FA878"];
  const loginArcs = [
    { order: 1, startLat: 24.7136, startLng: 46.6753, endLat: 51.5074, endLng: -0.1278, arcAlt: 0.22, color: colors[0] },
    { order: 2, startLat: 24.7136, startLng: 46.6753, endLat: 1.3521, endLng: 103.8198, arcAlt: 0.22, color: colors[1] },
    { order: 3, startLat: 21.5433, startLng: 39.1728, endLat: 40.7128, endLng: -74.006, arcAlt: 0.35, color: colors[0] },
    { order: 4, startLat: 51.5074, startLng: -0.1278, endLat: 40.7128, endLng: -74.006, arcAlt: 0.25, color: colors[2] },
    { order: 5, startLat: 1.3521, startLng: 103.8198, endLat: 35.6762, endLng: 139.6503, arcAlt: 0.2, color: colors[0] },
  ];

  const globeConfig = {
    pointSize: 4,
    globeColor: "#051226",
    showAtmosphere: true,
    atmosphereColor: "#38bdf8",
    autoRotate: true,
    autoRotateSpeed: 0.3,
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen flex" style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      {/* ── Left Branding Panel ──────────────────────────────────────────────── */}
      <div className="hidden lg:flex flex-col justify-between w-[52%] flex-shrink-0 p-12 relative overflow-hidden"
        style={{ background: `linear-gradient(145deg, #040C1C 0%, ${B.navy} 50%, #0D1E3C 100%)` }}>
        {/* Globe 3D Background */}
        <div className="absolute inset-0 overflow-hidden z-0 pointer-events-none opacity-45 dark:opacity-30">
          <World data={loginArcs} globeConfig={globeConfig} />
        </div>

        {/* Mosaic bg particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {Array.from({ length: 12 }, (_, i) => ({ x: (i * 41) % 92, y: (i * 57) % 88, color: [B.teal, B.purple, B.green, "#94A3B8"][i % 4], size: 6 + (i % 4) * 3, delay: (i * 0.28) % 3 })).map((p, i) => (
            <motion.div key={i} style={{ position: "absolute", width: p.size, height: p.size, background: p.color, rotate: 45, borderRadius: "2px", left: `${p.x}%`, top: `${p.y}%`, opacity: 0.1 }}
              animate={{ y: [0, -14, 0], opacity: [0.08, 0.2, 0.08] }}
              transition={{ duration: 4 + p.delay, delay: p.delay, repeat: Infinity, ease: "easeInOut" }} />
          ))}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full blur-3xl opacity-30" style={{ background: `radial-gradient(circle, ${B.teal}25, transparent 70%)` }} />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full blur-3xl opacity-30" style={{ background: `radial-gradient(circle, ${B.purple}20, transparent 70%)` }} />
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        </div>

        {/* Main content */}
        <div className="relative flex-1 flex flex-col justify-center py-10 z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

            <h1 style={{ fontWeight: 900, fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "white", lineHeight: 1.15, letterSpacing: "-0.03em", marginBottom: "20px" }}>
              {isRTL ? "بوابتك إلى مستقبل مهني أفضل" : "Your Gateway to a Better Professional Future"}
            </h1>
            <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "1rem", lineHeight: 1.75, marginBottom: "36px", maxWidth: "420px" }}>
              {isRTL ? "انضم إلى أكثر من 2.4 مليون مستخدم يستخدمون مدار لبناء مساراتهم المهنية." : "Join over 2.4 million users who use MADAR to build their career paths."}
            </p>

            <div className="space-y-3.5">
              {feats.map((f, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(15,168,120,0.2)", border: `1px solid ${B.green}40` }}>
                    <CheckCircle size={13} style={{ color: B.green }} />
                  </div>
                  <span style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.75)" }}>{f}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom stats */}
        <div className="relative flex gap-8 z-10">
          {[{ value: "2.4M+", label: isRTL ? "مستخدم" : "Users" }, { value: "94%", label: isRTL ? "نسبة التوظيف" : "Placement" }, { value: "18K+", label: isRTL ? "شركة" : "Companies" }].map((s, i) => (
            <div key={i}>
              <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "white", letterSpacing: "-0.04em", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.4)", marginTop: "4px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Form Panel ─────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-h-screen bg-white">
        {/* Top bar */}
        <div className="flex items-center justify-between px-8 py-6 z-10">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors font-medium" style={{ fontSize: "0.9375rem" }}>
            <Arrow size={20} strokeWidth={2.5} /> {isRTL ? "الرئيسية" : "Home"}
          </Link>
          <button onClick={toggleLang} className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 transition-colors font-medium text-gray-700" style={{ fontSize: "0.9375rem" }}>
            <Globe size={18} strokeWidth={2.5} /> {isRTL ? "English" : "عربي"}
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-8 sm:px-16 md:px-24 lg:px-32 py-12">
          <div className="w-full max-w-[680px] relative">

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <h2 style={{ fontWeight: 800, fontSize: "2.5rem", color: "#111827", letterSpacing: "-0.02em", marginBottom: "12px" }}>
                {isRTL ? "تسجيل الدخول لحسابك" : "Sign in to your account"}
              </h2>
              <p style={{ fontSize: "1.125rem", color: "#6B7280", marginBottom: "48px", lineHeight: 1.5 }}>
                {isRTL ? "أهلاً بك مجدداً في مدار، يرجى إدخال بياناتك للمتابعة" : "Welcome back to MADAR, please enter your details to continue"}
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="space-y-6">
              {/* Email */}
              <div>
                <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "البريد الإلكتروني" : "Email Address"}</label>
                <div className="relative">
                  <Mail size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                  <input type="email" value={email} onChange={e => { setEmail(e.target.value); setEmailErr(""); }}
                    placeholder={isRTL ? "أدخل بريدك الإلكتروني" : "Enter your email"}
                    className="w-full rounded-2xl border bg-slate-50 focus:bg-white focus:outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "20px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", borderColor: emailErr ? "#EF4444" : "#E5E7EB", outline: "none", fontWeight: 500 }}
                    onFocus={e => { e.target.style.boxShadow = `0 0 0 4px ${B.teal}25`; e.target.style.borderColor = B.teal; }}
                    onBlur={e => { e.target.style.boxShadow = "none"; e.target.style.borderColor = emailErr ? "#EF4444" : "#E5E7EB"; }} />
                </div>
                <AnimatePresence>{emailErr && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-1.5 mt-2"><AlertCircle size={16} style={{ color: "#EF4444" }} /><span style={{ fontSize: "0.875rem", color: "#EF4444", fontWeight: 500 }}>{emailErr}</span></motion.div>}</AnimatePresence>
              </div>

              {/* Password */}
              <div>
                <label style={{ fontSize: "0.9375rem", fontWeight: 700, color: "#1F2937", display: "block", marginBottom: "10px" }}>{isRTL ? "كلمة المرور" : "Password"}</label>
                <div className="relative">
                  <Lock size={22} className="absolute top-1/2 -translate-y-1/2 text-gray-500" style={{ [isRTL ? "right" : "left"]: "18px" }} />
                  <input type={showPass ? "text" : "password"} value={password} onChange={e => { setPassword(e.target.value); setPassErr(""); }}
                    placeholder={isRTL ? "أدخل كلمة المرور" : "Enter your password"}
                    onKeyDown={e => e.key === "Enter" && handleLogin()}
                    className="w-full rounded-2xl border bg-slate-50 focus:bg-white focus:outline-none transition-all text-gray-900 placeholder:text-gray-400"
                    style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "52px", [isRTL ? "paddingLeft" : "paddingRight"]: "52px", paddingTop: "18px", paddingBottom: "18px", fontSize: "1.0625rem", borderColor: passErr ? "#EF4444" : "#E5E7EB", outline: "none", fontWeight: 500 }}
                    onFocus={e => { e.target.style.boxShadow = `0 0 0 4px ${B.teal}25`; e.target.style.borderColor = B.teal; }}
                    onBlur={e => { e.target.style.boxShadow = "none"; e.target.style.borderColor = passErr ? "#EF4444" : "#E5E7EB"; }} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors" style={{ [isRTL ? "left" : "right"]: "18px" }}>
                    {showPass ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
                <AnimatePresence>{passErr && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-1.5 mt-2"><AlertCircle size={16} style={{ color: "#EF4444" }} /><span style={{ fontSize: "0.875rem", color: "#EF4444", fontWeight: 500 }}>{passErr}</span></motion.div>}</AnimatePresence>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="w-4 h-4 rounded cursor-pointer" />
                  <span style={{ fontSize: "0.875rem", color: "#374151" }}>{isRTL ? "تذكرني" : "Remember me"}</span>
                </label>
                <Link href="/auth/forgot-password" style={{ fontSize: "0.875rem", color: B.teal, fontWeight: 500 }}>
                  {isRTL ? "نسيت كلمة المرور؟" : "Forgot password?"}
                </Link>
              </div>

              {/* Login Button */}
              <motion.button onClick={handleLogin} disabled={loading} whileTap={{ scale: 0.97 }}
                className="w-full py-5 mt-4 rounded-2xl flex items-center justify-center gap-2 transition-all"
                style={{ background: loading ? "#9CA3AF" : `linear-gradient(135deg, ${B.navy} 0%, ${B.teal} 100%)`, color: "white", fontWeight: 800, fontSize: "1.125rem", boxShadow: loading ? "none" : `0 8px 30px ${B.teal}35`, cursor: loading ? "not-allowed" : "pointer" }}>
                {loading ? (
                  <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 rounded-full border-2 border-white/30 border-t-white" />
                    {isRTL ? "جاري تسجيل الدخول..." : "Signing in..."}</>
                ) : isRTL ? "تسجيل الدخول" : "Sign In"}
              </motion.button>

              {/* Divider */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-gray-200" />
                <span style={{ fontSize: "0.8rem", color: "#9CA3AF" }}>{isRTL ? "أو" : "or"}</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-2 gap-4">
                {[{ label: "Google", icon: <GoogleIcon /> }, { label: "LinkedIn", icon: <LinkedInIcon /> }].map(s => (
                  <button key={s.label} onClick={() => toast.info(isRTL ? `جاري تسجيل الدخول بـ ${s.label}...` : `Signing in with ${s.label}...`)}
                    className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 active:scale-[0.98] transition-all shadow-sm"
                    style={{ fontSize: "1.0625rem", color: "#374151", fontWeight: 700 }}>
                    {s.icon} <span>{isRTL ? `المتابعة بـ ${s.label}` : `Continue with ${s.label}`}</span>
                  </button>
                ))}
              </div>

              {/* Register link */}
              <p className="text-center" style={{ fontSize: "0.875rem", color: "#6B7280" }}>
                {isRTL ? "ليس لديك حساب؟ " : "Don't have an account? "}
                <Link href="/auth/register" style={{ color: B.teal, fontWeight: 600 }}>{isRTL ? "أنشئ حساباً مجاناً" : "Create Free Account"}</Link>
              </p>
            </motion.div>

            {/* Demo Login */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-12 pt-8 border-t border-gray-100">
              <div className="flex flex-col items-center gap-1.5 mb-6 text-center">
                <span style={{ fontWeight: 800, fontSize: "1.0625rem", color: "#374151" }}>{isRTL ? "دخول سريع للتجربة" : "Quick Demo Login"}</span>
                <span style={{ fontSize: "0.9375rem", color: "#6B7280" }}>{isRTL ? "اختر أحد الأدوار للدخول الفوري" : "Select a role for instant access"}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {demoRoles.map(r => {
                  const Icon = r.icon;
                  const isLoading = demoLoading === r.role;
                  return (
                    <button key={r.role} onClick={() => handleDemoLogin(r.role)} disabled={!!demoLoading}
                      className="group flex flex-col items-center gap-3 py-5 px-3 rounded-2xl bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md active:scale-[0.98] transition-all"
                      style={{ cursor: demoLoading ? "not-allowed" : "pointer" }}>
                      <div className="w-14 h-14 rounded-full flex items-center justify-center transition-colors group-hover:bg-gray-50" style={{ color: r.color, background: `${r.color}15` }}>
                        {isLoading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-6 h-6 rounded-full border-[2.5px]" style={{ borderColor: `${r.color}40`, borderTopColor: r.color }} /> : <Icon size={26} strokeWidth={2.2} />}
                      </div>
                      <span style={{ fontSize: "0.9375rem", color: "#374151", fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>{lang === "ar" ? r.labelAr : r.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
