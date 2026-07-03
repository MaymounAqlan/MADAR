"use client";
import { useState } from "react";
import Link from 'next/link';
import { motion, AnimatePresence } from "motion/react";

import {
  Menu,
  X,
  Globe,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Building2,
  BookOpen,
  CheckCircle,
  Shield,
  Users,
  Star,
  Target,
  BrainCircuit,
  Layers,
  FileSearch,
  Sparkles,
  LineChart,
  BarChart3,
  Twitter,
  Linkedin,
  Instagram,
  Mail,
  Sun,
  Moon,
} from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useTheme } from "../theme/ThemeContext";
import { MadarLogo, madarLogo } from "../components/MadarLogo";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { DevelopersSection } from "../components/DevelopersSection";
import WorldMapDemo from "../components/world-map-demo";
import { WorldMap } from "../components/ui/world-map";

// ألوان الهوية الثابتة والمسجلة
const B = {
  navy: "#0F2347",
  teal: "#00B4D8",
  purple: "#7040B0",
  green: "#0FA878",
  silver: "#94A3B8",
};

const C = {
  ar: {
    nav: {
      howItWorks: "كيف يعمل",
      features: "المميزات",
      about: "عن الفريق",
      contact: "اتصل بنا",
      login: "تسجيل الدخول",
      start: "ابدأ مجاناً",
    },
    hero: {
      badge: "مدعوم بالذكاء الاصطناعي · اكتشف فرصتك الآن",
      title1: "سد الفجوة بين التعليم",
      title2: "والتوظيف بقوة الذكاء الاصطناعي",
      sub: "منصة مدار تستخدم أحدث تقنيات الذكاء الاصطناعي لربط الطلاب بالفرص المثالية، ومساعدة الشركات في اكتشاف أفضل المواهب، وتمكين الجامعات من تقديم تعليم متوافق مع سوق العمل.",
      cta1: "ابدأ مجاناً الآن",
      cta2: "شاهد كيف يعمل",
    },
    stats: [
      { value: "2.4M+", label: "خريج نشط" },
      { value: "18K+", label: "شركة شريكة" },
      { value: "340+", label: "جامعة" },
      { value: "94%", label: "نسبة التوظيف" },
    ],
    valueTitle: "مصمم لثلاثة أطراف في منظومة واحدة",
    valueSub:
      "سواء كنت طالباً يبحث عن فرصته، أو شركة تبحث عن موهبة، أو جامعة تسعى للتميز — مدار يخدمك.",
    howTitle: "كيف يعمل مدار في ثلاث خطوات؟",
    howSub:
      "من التسجيل إلى الفرصة المثالية — رحلتك معنا بسيطة وسريعة",
    featTitle: "مزايا مدار التي تجعلها منصة بلا منافس",
    featSub:
      "تقنيات متقدمة مصممة لتغيير طريقة تفكيرك في التوظيف والتعليم",
    testTitle: "ماذا يقول مستخدمو مدار؟",
    ctaTitle: "جاهز لتغيير مسيرتك المهنية؟",
    ctaSub:
      "انضم إلى أكثر من 2.4 مليون مستخدم يثقون في مدار لبناء مستقبلهم.",
    ctaBtn: "ابدأ رحلتك مجاناً",
    ctaSecBtn: "تحدث مع فريقنا",
  },
  en: {
    nav: {
      howItWorks: "How it Works",
      features: "Features",
      about: "Team",
      contact: "Contact",
      login: "Login",
      start: "Get Started",
    },
    hero: {
      badge: "Powered by AI · Discover your opportunity now",
      title1: "Bridging the Gap Between",
      title2: "Education & Employment with AI",
      sub: "MADAR uses cutting-edge AI to connect students with perfect opportunities, help companies discover top talent, and enable universities to deliver market-relevant education.",
      cta1: "Get Started Free",
      cta2: "See How it Works",
    },
    stats: [
      { value: "2.4M+", label: "Active Graduates" },
      { value: "18K+", label: "Partner Companies" },
      { value: "340+", label: "Universities" },
      { value: "94%", label: "Placement Rate" },
    ],
    valueTitle: "Designed for three parties in one ecosystem",
    valueSub:
      "Whether you're a student seeking opportunity, a company seeking talent, or a university striving for excellence — MADAR serves you.",
    howTitle: "How MADAR Works in Three Steps",
    howSub:
      "From registration to your perfect opportunity — simple and fast",
    featTitle: "MADAR Features That Make It Unmatched",
    featSub:
      "Advanced technologies designed to change how you think about employment and education",
    testTitle: "What MADAR Users Say",
    ctaTitle: "Ready to Transform Your Career?",
    ctaSub:
      "Join over 2.4 million users who trust MADAR to build their future.",
    ctaBtn: "Start Your Journey Free",
    ctaSecBtn: "Talk to Our Team",
  },
};

const roles = {
  ar: [
    {
      id: "student",
      icon: GraduationCap,
      title: "للطلاب والخريجين",
      sub: "اكتشف إمكاناتك المهنية",
      desc: "احصل على تحليل ذكي لمهاراتك ومطابقة فورية مع الوظائف المثالية.",
      features: [
        "تحليل ذكي للسيرة الذاتية",
        "مطابقة الوظائف فورياً",
        "تقرير فجوة المهارات",
      ],
      stat: { value: "+34%", label: "تحسن في المطابقة" },
      color: B.teal,
      bg: "rgba(0,180,216,0.07)",
      border: "rgba(0,180,216,0.2)",
      cta: "ابدأ كطالب",
    },
    {
      id: "company",
      icon: Building2,
      title: "للشركات وأصحاب العمل",
      sub: "اعثر على المواهب المثالية",
      desc: "تصنيف المرشحين بالذكاء الاصطناعي وتحليل التوافق قبل المقابلة.",
      features: [
        "تصنيف المرشحين تلقائياً",
        "تحليل توافق المهارات",
        "توقع الأداء الوظيفي",
      ],
      stat: { value: "-40%", label: "تكلفة التوظيف" },
      color: B.purple,
      bg: "rgba(112,64,176,0.07)",
      border: "rgba(112,64,176,0.2)",
      cta: "ابدأ كشركة",
    },
    {
      id: "university",
      icon: BookOpen,
      title: "للجامعات والمؤسسات",
      sub: "حوّل مناهجك لسوق العمل",
      desc: "حلّف فجوات المناهج وتتبّع نتائج خريجيك بالبيانات.",
      features: [
        "تحليل فجوات المناهج",
        "تتبع نتائج الخريجين",
        "شراكات صناعية",
      ],
      stat: { value: "+28%", label: "معدل التوظيف" },
      color: B.green,
      bg: "rgba(15,168,120,0.07)",
      border: "rgba(15,168,120,0.2)",
      cta: "ابدأ كجامعة",
    },
  ],
  en: [
    {
      id: "student",
      icon: GraduationCap,
      title: "For Students & Graduates",
      sub: "Discover your career potential",
      desc: "AI skill analysis and instant job matching tailored to your profile.",
      features: [
        "AI CV Analysis",
        "Instant Job Matching",
        "Skill Gap Report",
      ],
      stat: { value: "+34%", label: "Match Improvement" },
      color: B.teal,
      bg: "rgba(0,180,216,0.07)",
      border: "rgba(0,180,216,0.2)",
      cta: "Start as Student",
    },
    {
      id: "company",
      icon: Building2,
      title: "For Companies & Employers",
      sub: "Find perfect talent instantly",
      desc: "AI candidate ranking and fit analysis before the interview.",
      features: [
        "Auto AI Candidate Ranking",
        "Skill Fit Analysis",
        "Performance Prediction",
      ],
      stat: { value: "-40%", label: "Hiring Cost" },
      color: B.purple,
      bg: "rgba(112,64,176,0.07)",
      border: "rgba(112,64,176,0.2)",
      cta: "Start as Company",
    },
    {
      id: "university",
      icon: BookOpen,
      title: "For Universities",
      sub: "Align curriculum with market",
      desc: "Analyze curriculum gaps and track graduate outcomes with data.",
      features: [
        "Curriculum Gap Analysis",
        "Graduate Tracking",
        "Industry Partnerships",
      ],
      stat: { value: "+28%", label: "Employment Rate" },
      color: B.green,
      bg: "rgba(15,168,120,0.07)",
      border: "rgba(15,168,120,0.2)",
      cta: "Start as University",
    },
  ],
};

const features = {
  ar: [
    {
      icon: BrainCircuit,
      title: "تحليل السيرة الذاتية بالذكاء الاصطناعي",
      desc: "نستخلص أكثر من 50 نقطة بيانات في ثوانٍ.",
      color: B.teal,
    },
    {
      icon: Target,
      title: "مطابقة الوظائف الذكية",
      desc: "خوارزمية متطورة تحلل ملفك وتقارنه بآلاف الوظائف.",
      color: B.purple,
    },
    {
      icon: Layers,
      title: "تقرير فجوة المهارات",
      desc: "اعرف بالضبط ما تحتاجه لتحسين فرصك.",
      color: B.teal,
    },
    {
      icon: LineChart,
      title: "اتجاهات سوق العمل الحية",
      desc: "بيانات محدَّثة لحظياً من آلاف الشركات.",
      color: B.green,
    },
    {
      icon: BarChart3,
      title: "لوحات تحليلية متقدمة",
      desc: "تصورات بيانية شاملة لاتخاذ قرارات مستنيرة.",
      color: B.purple,
    },
    {
      icon: Shield,
      title: "خصوصية وأمان معلوماتك",
      desc: "بياناتك مشفرة ومحمية. لن نشاركها مطلقاً.",
      color: B.green,
    },
  ],
  en: [
    {
      icon: BrainCircuit,
      title: "AI CV Analysis",
      desc: "Extract 50+ data points from your CV in seconds.",
      color: B.teal,
    },
    {
      icon: Target,
      title: "Smart Job Matching",
      desc: "Algorithm analyzes your profile against thousands of jobs.",
      color: B.purple,
    },
    {
      icon: Layers,
      title: "Skill Gap Report",
      desc: "Know exactly what you need to improve your chances.",
      color: B.teal,
    },
    {
      icon: LineChart,
      title: "Live Job Market Trends",
      desc: "Real-time data from thousands of companies.",
      color: B.green,
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      desc: "Comprehensive dashboards for informed decisions.",
      color: B.purple,
    },
    {
      icon: Shield,
      title: "Privacy & Security",
      desc: "Bank-grade encryption. We never share your data.",
      color: B.green,
    },
  ],
};

const steps = {
  ar: [
    {
      n: "01",
      icon: FileSearch,
      title: "أنشئ حسابك",
      desc: "سجل في دقائق واختر دورك. لا تحتاج لبطاقة ائتمان.",
    },
    {
      n: "02",
      icon: BrainCircuit,
      title: "أدخل بياناتك",
      desc: "ارفع سيرتك الذاتية أو أضف متمتطلبات وظيفتك. محرك الذكاء الاصطناعي يبدأ العمل فوراً.",
    },
    {
      n: "03",
      icon: Sparkles,
      title: "احصل على النتائج",
      desc: "تقارير تفصيلية، مطابقات ذكية، وتوصيات مخصصة — في لحظات.",
    },
  ],
  en: [
    {
      n: "01",
      icon: FileSearch,
      title: "Create Your Account",
      desc: "Register in minutes and choose your role. No credit card needed.",
    },
    {
      n: "02",
      icon: BrainCircuit,
      title: "Enter Your Data",
      desc: "Upload your CV or add job requirements. AI starts immediately.",
    },
    {
      n: "03",
      icon: Sparkles,
      title: "Get Your Results",
      desc: "Detailed reports, smart matches, and personalized recommendations.",
    },
  ],
};

const testimonials = {
  ar: [
    {
      quote:
        "مدار ساعدني في الحصول على عمل أحلامي في أرامكو خلال أسبوعين فقط!",
      name: "أحمد خالد العنزي",
      role: "مهندس بيانات، أرامكو السعودية",
      avatar: "AK",
      color: B.teal,
    },
    {
      quote:
        "وفّرنا 60% من وقت التوظيف واكتشفنا مواهب لم نكن لنجدها.",
      name: "سارة المطيري",
      role: "مدير الموارد البشرية، STC",
      avatar: "SM",
      color: B.purple,
    },
    {
      quote:
        "أعدنا هيكلة 30% من مناهجنا وارتفعت نسبة توظيف خريجينا من 62% إلى 91%.",
      name: "د. محمد العتيبي",
      role: "جامعة الملك عبدالعزيز",
      avatar: "ME",
      color: B.green,
    },
  ],
  en: [
    {
      quote:
        "MADAR helped me land my dream job at Aramco in just two weeks!",
      name: "Ahmed Khalid Al-Anzi",
      role: "Data Engineer, Saudi Aramco",
      avatar: "AK",
      color: B.teal,
    },
    {
      quote:
        "We saved 60% of recruitment time and discovered talents we'd never find.",
      name: "Sara Al-Mutairi",
      role: "HR Director, STC",
      avatar: "SM",
      color: B.purple,
    },
    {
      quote:
        "We restructured 30% of our curriculum and graduate employment rose from 62% to 91%.",
      name: "Dr. Mohammed Al-Otaibi",
      role: "King Abdulaziz University",
      avatar: "ME",
      color: B.green,
    },
  ],
};

function MosaicParticle({ x, y, color, size, delay }: any) {
  return (
    <motion.div
      className="absolute rotate-45 rounded-sm pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        left: `${x}%`,
        top: `${y}%`,
        opacity: 0.15,
      }}
      animate={{ y: [0, -14, 0], opacity: [0.1, 0.25, 0.1] }}
      transition={{
        duration: 3 + delay,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function Navbar() {
  const { isRTL, toggleLang, lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const c = C[lang].nav;

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <Link href="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <MadarLogo size={44} showWordmark />
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {[
            { label: c.howItWorks, href: "#how-it-works" },
            { label: c.features, href: "#features" },
            { label: c.about, href: "#team" },
            { label: c.contact, href: "/contact" },
          ].map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#00B4D8] dark:hover:text-[#00B4D8] hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
            title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>

          <button
            onClick={toggleLang}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-xs font-semibold text-slate-500 dark:text-slate-400 transition-colors"
          >
            <Globe size={14} /> {isRTL ? "English" : "عربي"}
          </button>

          <Link href="/auth/login"
            className="hidden sm:block px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
          >
            {c.login}
          </Link>

          <Link href="/auth/login"
            className="flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold text-white shadow-md shadow-[#0F2347]/10 hover:opacity-95 active:scale-[0.98] transition-all bg-gradient-to-r from-[#0F2347] to-[#00B4D8]"
          >
            {c.start}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-slate-100 bg-white px-5 py-4 space-y-1 shadow-lg"
          >
            {[
              { label: c.howItWorks, href: "#how-it-works" },
              { label: c.features, href: "#features" },
              { label: c.about, href: "#team" },
              { label: c.contact, href: "/contact" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-4 flex gap-2 border-t border-slate-100 mt-2">
              <Link href="/auth/login"
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-center text-sm font-semibold text-slate-700"
              >
                {c.login}
              </Link>
              <Link href="/auth/login"
                className="flex-1 py-2.5 rounded-xl text-center text-sm font-bold text-white bg-gradient-to-r from-[#0F2347] to-[#00B4D8]"
              >
                {c.start}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function HeroSection() {
  const { isRTL, lang } = useLanguage();
  const c = C[lang].hero;
  const Arrow = isRTL ? ArrowLeft : ArrowRight;
  const particles = Array.from({ length: 22 }, (_, i) => ({
    x: (i * 37) % 92,
    y: (i * 53) % 85,
    color: [B.teal, B.purple, B.green, B.silver][i % 4],
    size: 6 + (i % 4) * 4,
    delay: (i * 0.3) % 3,
  }));

  const heroDots = [
    {
      start: { lat: 24.7136, lng: 46.6753, label: lang === "ar" ? "الرياض 🇸🇦" : "Riyadh 🇸🇦" },
      end: { lat: 51.5074, lng: -0.1278, label: lang === "ar" ? "لندن 🇬🇧" : "London 🇬🇧" },
    },
    {
      start: { lat: 24.7136, lng: 46.6753, label: lang === "ar" ? "الرياض 🇸🇦" : "Riyadh 🇸🇦" },
      end: { lat: 1.3521, lng: 103.8198, label: lang === "ar" ? "سنغافورة 🇸🇬" : "Singapore 🇸🇬" },
    },
    {
      start: { lat: 21.5433, lng: 39.1728, label: lang === "ar" ? "جدة 🇸🇦" : "Jeddah 🇸🇦" },
      end: { lat: 40.7128, lng: -74.006, label: lang === "ar" ? "نيويورك 🇺🇸" : "New York 🇺🇸" },
    },
  ];

  return (
    <section className="relative flex items-center overflow-hidden pt-16 min-h-screen bg-gradient-to-b from-[#060D1C] via-[#0F2347] to-[#0D1E3C]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute inset-0 opacity-45 dark:opacity-30">
          <WorldMap dots={heroDots} lineColor="#00B4D8" />
        </div>
        {particles.map((p, i) => (
          <MosaicParticle key={i} {...p} />
        ))}
        <div className="absolute top-1/4 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] opacity-25 bg-[#00B4D8]" />
        <div className="absolute bottom-1/4 -left-40 w-[400px] h-[400px] rounded-full blur-[120px] opacity-20 bg-[#7040B0]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative w-full max-w-6xl mx-auto px-5 py-20 text-center z-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-black tracking-tight text-white leading-[1.15] mb-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {c.title1}
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00B4D8] via-[#7040B0] to-[#0FA878]">
            {c.title2}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/70 font-medium max-w-2xl mx-auto mb-10 leading-relaxed text-sm sm:text-base md:text-lg"
        >
          {c.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-4 flex-wrap mb-16"
        >
          <Link href="/auth/login"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm text-white shadow-xl shadow-[#00B4D8]/30 hover:opacity-95 active:scale-[0.98] transition-all bg-gradient-to-r from-[#00B4D8] to-[#0091AD]"
          >
            {c.cta1} <Arrow size={16} />
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm text-white/90 border border-white/20 hover:bg-white/10 backdrop-blur-sm transition-all"
          >
            {c.cta2}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl p-1"
        >
          {C[lang].stats.map((s, i) => (
            <div
              key={i}
              className={`flex flex-col items-center px-8 py-4 ${i < 3 ? "border-r border-white/10" : ""}`}
            >
              <span className="font-black text-2xl sm:text-3xl text-white tracking-tight">
                {s.value}
              </span>
              <span className="text-[11px] font-semibold text-white/50 mt-1 whitespace-nowrap">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-12 block"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  );
}

function ValueProposition() {
  const { isRTL, lang } = useLanguage();
  const c = C[lang];
  const roleList = roles[lang];
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-24 px-5 bg-[#F8FAFC] dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 border border-[#00B4D8]/20 bg-[#00B4D8]/10">
            <Users size={14} className="text-[#00B4D8]" />
            <span className="text-xs font-bold text-[#00B4D8]">
              {lang === "ar" ? "للجميع" : "For Everyone"}
            </span>
          </div>
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl text-[#0F2347] dark:text-white tracking-tight mb-4">
            {c.valueTitle}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium max-w-2xl mx-auto leading-relaxed">
            {c.valueSub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roleList.map((role, i) => {
            const Icon = role.icon;
            const isH = hovered === i;
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="relative bg-white dark:bg-slate-950 rounded-3xl p-6 border transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm"
                style={{
                  borderColor: isH ? role.color : "rgba(148,163,184,0.15)",
                  boxShadow: isH
                    ? `0 20px 40px ${role.color}15`
                    : "",
                }}
              >
                <div>
                  <div
                    className={`absolute top-4 px-3 py-1 rounded-full text-xs font-bold`}
                    style={{
                      [isRTL ? "left" : "right"]: "16px",
                      background: role.bg,
                      color: role.color,
                    }}
                  >
                    <span>{role.stat.value}</span>
                    <span className="mx-1 text-[10px] opacity-80">
                      {role.stat.label}
                    </span>
                  </div>

                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border"
                    style={{
                      background: role.bg,
                      borderColor: role.border,
                    }}
                  >
                    <Icon
                      size={22}
                      style={{ color: role.color }}
                    />
                  </div>

                  <h3 className="font-bold text-lg text-[#0F2347] mb-1">
                    {role.title}
                  </h3>
                  <div
                    className="text-xs font-bold mb-4"
                    style={{ color: role.color }}
                  >
                    {role.sub}
                  </div>
                  <p className="text-slate-500 text-xs sm:text-sm font-medium leading-relaxed mb-6">
                    {role.desc}
                  </p>

                  <div className="space-y-3 mb-6">
                    {role.features.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle
                          size={14}
                          style={{ color: role.color }}
                          className="flex-shrink-0"
                        />
                        <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                          {f}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href="/auth/register"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-xs border transition-all duration-300"
                  style={{
                    background: isH ? role.color : role.bg,
                    color: isH ? "white" : role.color,
                    borderColor: role.border,
                  }}
                >
                  {role.cta}{" "}
                  {isRTL ? (
                    <ArrowLeft size={14} />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const { lang, isRTL } = useLanguage();
  const c = C[lang];
  const stepList = steps[lang];
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="how-it-works" className="py-24 px-5 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl text-[#0F2347] dark:text-white tracking-tight mb-4">
            {c.howTitle}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium max-w-md mx-auto leading-relaxed">
            {c.howSub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative mb-12">
          <div className="hidden md:block absolute top-10 left-[16.6%] right-[16.6%] h-[1px] bg-slate-100 dark:bg-slate-800 z-0" />
          {stepList.map((step, i) => {
            const Icon = step.icon;
            const color = [B.teal, B.purple, B.green][i];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center z-10"
              >
                <div className="relative mb-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                      boxShadow: `0 8px 20px ${color}30`,
                    }}
                  >
                    <Icon size={24} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center bg-green-50 dark:bg-green-950 border border-[#0FA878]">
                    <span className="font-bold text-[10px] text-[#0FA878]">
                      {step.n}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-base text-[#0F2347] dark:text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/auth/login"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-[#0F2347] to-[#00B4D8] shadow-lg shadow-[#0F2347]/10 hover:opacity-95 transition-all"
          >
            {lang === "ar"
              ? "جرّب مدار الآن مجاناً"
              : "Try MADAR Now for Free"}{" "}
            <Arrow size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const { lang } = useLanguage();
  const c = C[lang];
  const featList = features[lang];

  return (
    <section id="features" className="py-24 px-5 bg-[#F8FAFC] dark:bg-slate-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl text-[#0F2347] dark:text-white tracking-tight mb-4">
            {c.featTitle}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed">
            {c.featSub}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featList.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{
                  y: -4,
                  boxShadow: `0 12px 25px ${feat.color}15`,
                }}
                className="bg-white dark:bg-slate-950 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm transition-all duration-300"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 border"
                  style={{
                    background: `${feat.color}10`,
                    borderColor: `${feat.color}20`,
                  }}
                >
                  <Icon
                    size={20}
                    style={{ color: feat.color }}
                  />
                </div>
                <h3 className="font-bold text-sm sm:text-base text-[#0F2347] dark:text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-medium leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const { lang } = useLanguage();
  const testList = testimonials[lang];

  return (
    <section className="py-24 px-5 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-black text-3xl sm:text-4xl lg:text-5xl text-[#0F2347] dark:text-white tracking-tight">
            {C[lang].testTitle}
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testList.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, si) => (
                    <Star
                      key={si}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}AA)`,
                  }}
                >
                  <span>{t.avatar}</span>
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#0F2347] dark:text-white">
                    {t.name}
                  </h4>
                  <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 mt-0.5">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { lang, isRTL } = useLanguage();
  const c = C[lang];
  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="py-20 px-5 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-8 sm:p-12 text-center overflow-hidden bg-gradient-to-br from-[#0F2347] via-[#0D2040] to-[#1A0B30] shadow-2xl"
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            {Array.from({ length: 12 }, (_, i) => ({
              x: (i * 41) % 90,
              y: (i * 57) % 85,
              color: [B.teal, B.purple, B.green][i % 3],
              size: 8 + (i % 3) * 4,
              delay: i * 0.2,
            })).map((p, i) => (
              <MosaicParticle key={i} {...p} />
            ))}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:24px_24px]" />
          </div>

          <div className="relative z-10">
            <motion.div
              className="flex justify-center mb-5"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ImageWithFallback
                src={madarLogo}
                alt="MADAR"
                className="w-16 h-16 object-contain filter drop-shadow-[0_0_15px_rgba(0,180,216,0.5)]"
              />
            </motion.div>
            <h2 className="font-black text-2xl sm:text-4xl text-white tracking-tight mb-4 leading-tight">
              {c.ctaTitle}
            </h2>
            <p className="text-white/70 font-medium text-xs sm:text-base max-w-md mx-auto mb-8 leading-relaxed">
              {c.ctaSub}
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link href="/auth/login"
                className="flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm text-white shadow-xl shadow-[#00B4D8]/30 hover:opacity-95 active:scale-[0.98] transition-all bg-gradient-to-r from-[#00B4D8] to-[#0091AD]"
              >
                {c.ctaBtn} <Arrow size={16} />
              </Link>
              <Link href="/contact"
                className="px-8 py-3.5 rounded-2xl font-semibold text-sm text-white/90 border border-white/20 hover:bg-white/10 transition-all"
              >
                {c.ctaSecBtn}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  const { lang, isRTL, toggleLang } = useLanguage();
  const footerLinks = {
    ar: {
      product: [
        "لوحة الطالب",
        "بوابة الشركات",
        "بوابة الجامعات",
        "الأسعار",
      ],
      company: [
        "عن مدار",
        "فريق التطوير",
        "اتصل بنا",
        "المدونة",
      ],
      legal: ["الشروط والأحكام", "سياسة الخصوصية"],
    },
    en: {
      product: [
        "Student Dashboard",
        "Company Portal",
        "University Portal",
        "Pricing",
      ],
      company: [
        "About MADAR",
        "Dev Team",
        "Contact Us",
        "Blog",
      ],
      legal: ["Terms & Conditions", "Privacy Policy"],
    },
  };
  const fl = footerLinks[lang];

  return (
    <footer className="bg-[#0F2347] text-white border-t border-white/5">
      <div className="max-w-6xl mx-auto px-5 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="mb-4">
              <MadarLogo
                size={48}
                showWordmark
                wordmarkColor="white"
              />
            </div>
            <p className="text-xs sm:text-sm text-white/50 leading-relaxed mb-5">
              {lang === "ar"
                ? "منصة الذكاء الاصطناعي الرائدة لربط التعليم بسوق العمل."
                : "The leading AI platform connecting education to the job market."}
            </p>
            <div className="flex gap-2.5">
              {[Twitter, Linkedin, Instagram, Mail].map(
                (Icon, i) => (
                  <button
                    key={i}
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 border border-white/10 hover:bg-white/10 text-white/70 hover:text-white transition-all"
                  >
                    <Icon size={14} />
                  </button>
                ),
              )}
            </div>
          </div>
          {[
            {
              title: lang === "ar" ? "المنتج" : "Product",
              links: fl.product,
            },
            {
              title: lang === "ar" ? "الشركة" : "Company",
              links: fl.company,
            },
            {
              title: lang === "ar" ? "قانوني" : "Legal",
              links: fl.legal,
            },
          ].map((section) => (
            <div key={section.title}>
              <h4 className="font-bold text-xs sm:text-sm text-white/90 mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs font-medium text-white/50 hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[11px] font-semibold text-white/40">
            © 2026 MADAR مدار.{" "}
            {lang === "ar"
              ? "جميع الحقوق محفوظة."
              : "All rights reserved."}
          </span>
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold text-white/50 border border-white/10 hover:bg-white/5 transition-colors"
          >
            <Globe size={13} /> {isRTL ? "English" : "عربي"}
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  const { lang, isRTL } = useLanguage();
  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-white antialiased transition-colors duration-300"
      style={{
        fontFamily: isRTL
          ? "'Cairo', sans-serif"
          : "'Inter', sans-serif",
      }}
    >
      <Navbar />
      <HeroSection />
      <ValueProposition />
      <HowItWorks />
      <Features />
      <WorldMapDemo />
      <Testimonials />
      <div id="team">
        <DevelopersSection />
      </div>
      <CTASection />
      <Footer />
    </div>
  );
}