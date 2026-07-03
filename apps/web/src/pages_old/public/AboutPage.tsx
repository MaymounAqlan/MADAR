"use client";
import Link from 'next/link';
import { motion } from "motion/react";
import { Globe, ArrowLeft, ArrowRight, Target, Zap, Award, Users } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { MadarLogo, madarLogo } from "../../components/MadarLogo";
import { ImageWithFallback } from "../../components/figma/ImageWithFallback";
import { DevelopersSection } from "../../components/DevelopersSection";

const B = { navy: "#0F2347", teal: "#00B4D8", purple: "#7040B0", green: "#0FA878" };

export default function AboutPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100" style={{ boxShadow: "0 1px 6px rgba(15,35,71,0.08)" }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <MadarLogo size={42} showWordmark />
          </Link>
          <div className="flex items-center gap-3">
            <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.8rem", color: "#6B7280" }}>
              <Globe size={13} /> {isRTL ? "English" : "عربي"}
            </button>
            <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
              <Arrow size={14} /> {isRTL ? "الرئيسية" : "Home"}
            </Link>
            <Link href="/auth/login" className="px-4 py-2 rounded-lg hover:opacity-90 transition-all" style={{ background: `linear-gradient(135deg, ${B.navy}, ${B.teal})`, color: "white", fontSize: "0.875rem", fontWeight: 600 }}>
              {isRTL ? "تسجيل الدخول" : "Sign In"}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="py-20 px-5 text-center relative overflow-hidden" style={{ background: `linear-gradient(160deg, #F0F9FF 0%, #EEF2FF 100%)` }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${B.teal}12 1px, transparent 1px)`, backgroundSize: "36px 36px" }} />
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="flex justify-center mb-8">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <ImageWithFallback src={madarLogo} alt="MADAR Logo"
              style={{ width: 96, height: 96, objectFit: "contain", filter: `drop-shadow(0 8px 24px ${B.teal}40)` }} />
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5" style={{ background: `rgba(0,180,216,0.1)`, border: `1px solid rgba(0,180,216,0.25)` }}>
            <span style={{ fontSize: "0.8rem", color: B.teal, fontWeight: 700 }}>{isRTL ? "قصتنا" : "Our Story"}</span>
          </div>
          <h1 style={{ fontWeight: 900, fontSize: "clamp(2rem,5vw,3.5rem)", color: B.navy, letterSpacing: "-0.03em", marginBottom: "16px" }}>
            {isRTL ? "نؤمن بأن كل طالب يستحق فرصته" : "We Believe Every Student Deserves Their Chance"}
          </h1>
          <p style={{ fontSize: "clamp(1rem,2vw,1.125rem)", color: "#6B7280", lineHeight: 1.7, maxWidth: "600px", margin: "0 auto" }}>
            {isRTL
              ? "بدأت مدار كفكرة بسيطة: كيف يمكن للذكاء الاصطناعي أن يسد الفجوة بين الجامعات وسوق العمل؟ اليوم، نخدم أكثر من 2.4 مليون مستخدم في منطقة الخليج."
              : "MADAR started as a simple idea: how can AI bridge the gap between universities and the job market? Today, we serve 2.4M+ users across the Gulf region."}
          </p>
        </motion.div>
      </div>

      {/* Mission / Vision / Values */}
      <div className="py-16 px-5 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Target, titleAr: "مهمتنا", titleEn: "Our Mission", descAr: "تمكين كل طالب وخريج من الوصول إلى فرص مهنية حقيقية باستخدام الذكاء الاصطناعي الأخلاقي والشفاف.", descEn: "Empowering every student and graduate to access real career opportunities using ethical and transparent AI.", color: B.teal },
            { icon: Zap, titleAr: "رؤيتنا", titleEn: "Our Vision", descAr: "أن نكون المنصة الرائدة للذكاء الاصطناعي المهني في العالم العربي، حيث لا يكون هناك فجوة بين التعليم والتوظيف.", descEn: "To be the leading AI career platform in the Arab world, where no gap exists between education and employment.", color: B.purple },
            { icon: Award, titleAr: "قيمنا", titleEn: "Our Values", descAr: "الشفافية، الابتكار، التمكين، والمساواة في الفرص. نؤمن بأن التكنولوجيا يجب أن تخدم الإنسان.", descEn: "Transparency, innovation, empowerment, and equal opportunity. Technology must serve humanity.", color: B.green },
          ].map((v, i) => {
            const Icon = v.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }} className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: `${v.color}12` }}>
                  <Icon size={22} style={{ color: v.color }} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: B.navy, marginBottom: "8px" }}>{lang === "ar" ? v.titleAr : v.titleEn}</h3>
                <p style={{ fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.7 }}>{lang === "ar" ? v.descAr : v.descEn}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="py-14 px-5" style={{ background: `linear-gradient(135deg, ${B.navy} 0%, #0D1E3C 100%)` }}>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "2.4M+", ar: "مستخدم نشط", en: "Active Users" },
            { value: "2021", ar: "سنة التأسيس", en: "Founded" },
            { value: "340+", ar: "جامعة شريكة", en: "Partner Universities" },
            { value: "94%", ar: "رضا العملاء", en: "Satisfaction Rate" },
          ].map(s => (
            <div key={s.value}>
              <motion.div initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                style={{ fontWeight: 900, fontSize: "2.2rem", letterSpacing: "-0.04em", marginBottom: "6px" }}
                className="bg-clip-text"
                // Gradient text for stats
              >
                <span style={{ background: `linear-gradient(135deg, ${B.teal}, ${B.purple})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{s.value}</span>
              </motion.div>
              <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.55)" }}>{lang === "ar" ? s.ar : s.en}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── DEVELOPERS SECTION ──────────────────────────────────────────────── */}
      <DevelopersSection />

      {/* CTA */}
      <div className="py-14 px-5" style={{ background: "#F8FAFC" }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="flex justify-center mb-6">
            <ImageWithFallback src={madarLogo} alt="MADAR"
              style={{ width: 64, height: 64, objectFit: "contain", filter: `drop-shadow(0 4px 12px ${B.teal}40)` }} />
          </motion.div>
          <h2 style={{ fontWeight: 900, fontSize: "1.75rem", color: B.navy, marginBottom: "12px" }}>{isRTL ? "انضم إلى مسيرة مدار" : "Join the MADAR Journey"}</h2>
          <p style={{ fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, marginBottom: "28px" }}>
            {isRTL ? "ساعدنا في بناء مستقبل أفضل للتعليم والتوظيف في العالم العربي." : "Help us build a better future for education and employment in the Arab world."}
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/auth/register" className="px-6 py-3 rounded-xl hover:opacity-90 transition-all" style={{ background: `linear-gradient(135deg, ${B.navy}, ${B.teal})`, color: "white", fontWeight: 600, fontSize: "0.9375rem" }}>
              {isRTL ? "ابدأ مجاناً" : "Get Started Free"}
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl border border-gray-200 hover:bg-white transition-all" style={{ color: "#374151", fontWeight: 500, fontSize: "0.9375rem" }}>
              {isRTL ? "تواصل معنا" : "Contact Us"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
