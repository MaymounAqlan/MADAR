"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Globe, Code2, BrainCircuit, Palette, Server, Cloud, Mail } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

// ─── Brand Colors ────────────────────────────────────────────────────────────
const BRAND = {
  navy: "#0F2347",
  teal: "#00B4D8",
  purple: "#7040B0",
  green: "#0FA878",
  silver: "#94A3B8",
  tealLt: "#48CAE4",
  purpleLt: "#9B6DD4",
};

// ─── Rotating Gradient Border ─────────────────────────────────────────────────
function AnimatedBorderCard({ children, colors, delay = 0 }: { children: React.ReactNode; colors: string[]; delay?: number }) {
  const [angle, setAngle] = useState(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      setAngle(((ts - start) * 0.06) % 360);
      rafRef.current = requestAnimationFrame(step);
    };
    const timeout = setTimeout(() => { rafRef.current = requestAnimationFrame(step); }, delay);
    return () => { clearTimeout(timeout); cancelAnimationFrame(rafRef.current); };
  }, [delay]);

  const gradient = `conic-gradient(from ${angle}deg, ${colors.join(", ")}, ${colors[0]})`;

  return (
    <div style={{ padding: "2px", borderRadius: "20px", background: gradient, boxShadow: `0 0 24px ${colors[0]}40` }}>
      <div style={{ borderRadius: "18px", background: "white", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

// ─── Floating Mosaic Squares (logo-inspired) ──────────────────────────────────
function MosaicBackground() {
  const squares = Array.from({ length: 28 }, (_, i) => {
    const colors = [BRAND.teal, BRAND.purple, BRAND.green, BRAND.silver, BRAND.tealLt, BRAND.purpleLt, BRAND.navy];
    return {
      id: i,
      color: colors[i % colors.length],
      size: 6 + (i % 5) * 3,
      x: (i * 37 + 11) % 95,
      y: (i * 53 + 7) % 90,
      delay: (i * 0.3) % 4,
      duration: 3 + (i % 4),
    };
  });

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {squares.map((sq) => (
        <motion.div
          key={sq.id}
          style={{
            position: "absolute",
            width: sq.size, height: sq.size,
            background: sq.color,
            opacity: 0.18,
            rotate: 45,
            left: `${sq.x}%`, top: `${sq.y}%`,
            borderRadius: "2px",
          }}
          animate={{ y: [0, -18, 0], opacity: [0.12, 0.28, 0.12] }}
          transition={{ duration: sq.duration, delay: sq.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

// ─── Developer Data ───────────────────────────────────────────────────────────
const developers = [
  {
    id: 1,
    nameAr: "عبدالله الغامدي",
    nameEn: "Abdullah Al-Ghamdi",
    roleAr: "مطور واجهات متكامل — قائد المشروع",
    roleEn: "Full-Stack Developer — Project Lead",
    bioAr: "متخصص في بناء تطبيقات الويب باستخدام React وNode.js. يقود الفريق ويضمن التكامل بين جميع مكونات المنصة.",
    bioEn: "Specializes in web applications with React and Node.js. Leads the team and ensures seamless platform integration.",
    skills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    avatar: "AG",
    icon: Code2,
    colors: [BRAND.teal, BRAND.navy, BRAND.tealLt, BRAND.silver],
    accentColor: BRAND.teal,
    github: "#",
    linkedin: "#",
  },
  {
    id: 2,
    nameAr: "سارة المطيري",
    nameEn: "Sara Al-Mutairi",
    roleAr: "مهندسة ذكاء اصطناعي ونماذج لغوية",
    roleEn: "AI & LLM Engineer",
    bioAr: "خبيرة في نماذج التعلم الآلي وتحليل السيرة الذاتية. صممت محرك المطابقة الذكي الذي يحقق دقة 94%.",
    bioEn: "Expert in ML models and CV analysis. Designed the smart matching engine achieving 94% accuracy.",
    skills: ["Python", "TensorFlow", "LangChain", "RAG"],
    avatar: "SM",
    icon: BrainCircuit,
    colors: [BRAND.purple, BRAND.teal, BRAND.purpleLt, BRAND.green],
    accentColor: BRAND.purple,
    github: "#",
    linkedin: "#",
  },
  {
    id: 3,
    nameAr: "محمد الزهراني",
    nameEn: "Mohammed Al-Zahrani",
    roleAr: "مصمم واجهات مستخدم ومطور Frontend",
    roleEn: "UI/UX Designer & Frontend Developer",
    bioAr: "يجمع بين الإبداع التصميمي والبرمجة. مسؤول عن تجربة المستخدم وهوية مدار البصرية الكاملة.",
    bioEn: "Combines design creativity with programming. Responsible for user experience and MADAR's full visual identity.",
    skills: ["Figma", "Tailwind CSS", "Framer Motion", "React"],
    avatar: "MZ",
    icon: Palette,
    colors: [BRAND.green, BRAND.teal, BRAND.navy, BRAND.tealLt],
    accentColor: BRAND.green,
    github: "#",
    linkedin: "#",
  },
  {
    id: 4,
    nameAr: "فاطمة الراشدي",
    nameEn: "Fatima Al-Rashidi",
    roleAr: "مطورة Backend وقواعد بيانات",
    roleEn: "Backend & Database Developer",
    bioAr: "متخصصة في هندسة الخوادم وتصميم قواعد البيانات. تضمن سرعة المنصة وأمانها وتوافرها على مدار الساعة.",
    bioEn: "Specializes in server architecture and database design. Ensures platform speed, security, and 24/7 availability.",
    skills: ["Supabase", "PostgreSQL", "REST API", "Redis"],
    avatar: "FR",
    icon: Server,
    colors: [BRAND.purple, BRAND.green, BRAND.purpleLt, BRAND.silver],
    accentColor: BRAND.purpleLt,
    github: "#",
    linkedin: "#",
  },
  {
    id: 5,
    nameAr: "عمر الدوسري",
    nameEn: "Omar Al-Dosari",
    roleAr: "مهندس DevOps والبنية التحتية السحابية",
    roleEn: "DevOps & Cloud Infrastructure Engineer",
    bioAr: "يدير البنية التحتية السحابية لمدار. يضمن التوافر العالي والنشر المستمر والأمان للنظام بأكمله.",
    bioEn: "Manages MADAR's cloud infrastructure. Ensures high availability, continuous deployment, and full system security.",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
    avatar: "OD",
    icon: Cloud,
    colors: [BRAND.teal, BRAND.silver, BRAND.navy, BRAND.green],
    accentColor: BRAND.teal,
    github: "#",
    linkedin: "#",
  },
];

// ─── Single Developer Card ────────────────────────────────────────────────────
function DeveloperCard({ dev, index }: { dev: typeof developers[0]; index: number }) {
  const { isRTL, lang } = useLanguage();
  const [hovered, setHovered] = useState(false);
  const Icon = dev.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8 }}
      style={{ height: "100%" }}
    >
      <AnimatedBorderCard colors={dev.colors} delay={index * 600}>
        <div className="p-6 flex flex-col h-full" style={{ minHeight: "420px" }}>
          {/* Top: Avatar + Icon */}
          <div className="flex items-start justify-between mb-5">
            {/* Avatar */}
            <div className="relative">
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center"
                style={{ background: `linear-gradient(135deg, ${dev.colors[0]}, ${dev.colors[1]})`, boxShadow: hovered ? `0 0 24px ${dev.accentColor}60` : `0 4px 16px ${dev.accentColor}30` }}
                animate={{ boxShadow: hovered ? `0 0 32px ${dev.accentColor}70` : `0 4px 16px ${dev.accentColor}25` }}
                transition={{ duration: 0.3 }}
              >
                <span style={{ fontWeight: 900, fontSize: "1.1rem", color: "white" }}>{dev.avatar}</span>
              </motion.div>
              {/* Orbiting dot */}
              <motion.div
                className="absolute w-3 h-3 rounded-full"
                style={{ background: dev.accentColor, top: -4, [isRTL ? "left" : "right"]: -4 }}
                animate={{ scale: [1, 1.4, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            {/* Role Icon */}
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${dev.accentColor}15`, border: `1px solid ${dev.accentColor}30` }}>
              <Icon size={18} style={{ color: dev.accentColor }} />
            </div>
          </div>

          {/* Name & Role */}
          <h3 style={{ fontWeight: 800, fontSize: "1.05rem", color: BRAND.navy, marginBottom: "4px", lineHeight: 1.2 }}>
            {lang === "ar" ? dev.nameAr : dev.nameEn}
          </h3>
          <div style={{ fontWeight: 500, fontSize: "0.8125rem", color: dev.accentColor, marginBottom: "12px", lineHeight: 1.4 }}>
            {lang === "ar" ? dev.roleAr : dev.roleEn}
          </div>

          {/* Bio */}
          <p style={{ fontSize: "0.8125rem", color: "#5A6478", lineHeight: 1.7, marginBottom: "16px", flex: 1 }}>
            {lang === "ar" ? dev.bioAr : dev.bioEn}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {dev.skills.map(s => (
              <span key={s} className="px-2.5 py-1 rounded-full" style={{ background: `${dev.accentColor}12`, color: dev.accentColor, fontSize: "0.7rem", fontWeight: 600, border: `1px solid ${dev.accentColor}25` }}>
                {s}
              </span>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
            {[
              { icon: Github, label: "GitHub", href: dev.github },
              { icon: Linkedin, label: "LinkedIn", href: dev.linkedin },
              { icon: Mail, label: "Email", href: "#" },
            ].map(social => {
              const SIcon = social.icon;
              return (
                <motion.a key={social.label} href={social.href}
                  whileHover={{ scale: 1.15, background: dev.accentColor }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: `${dev.accentColor}12`, color: dev.accentColor }}
                  title={social.label}
                >
                  <SIcon size={14} />
                </motion.a>
              );
            })}
            <div className="ms-auto">
              <motion.div
                className="w-2 h-2 rounded-full"
                style={{ background: BRAND.green }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </div>
          </div>
        </div>
      </AnimatedBorderCard>
    </motion.div>
  );
}

// ─── Section Header with animated mosaic accent ───────────────────────────────
function SectionTitle({ isRTL, lang }: { isRTL: boolean; lang: string }) {
  return (
    <div className="text-center mb-14 relative">
      {/* Animated diamond accents */}
      {[BRAND.teal, BRAND.purple, BRAND.green, BRAND.tealLt].map((color, i) => (
        <motion.div key={i}
          style={{
            position: "absolute",
            width: 10, height: 10,
            background: color,
            rotate: 45,
            borderRadius: "2px",
            opacity: 0.6,
            top: i < 2 ? -20 : 60,
            left: i % 2 === 0 ? `${20 + i * 12}%` : undefined,
            right: i % 2 === 1 ? `${20 + i * 8}%` : undefined,
          }}
          animate={{ y: [0, -10, 0], rotate: [45, 55, 45] }}
          transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.3 }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-5"
        style={{ background: "rgba(0,180,216,0.1)", border: "1px solid rgba(0,180,216,0.3)" }}
      >
        <motion.div className="w-2 h-2 rounded-full" style={{ background: BRAND.teal }}
          animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
        <span style={{ fontSize: "0.8125rem", color: BRAND.teal, fontWeight: 700, letterSpacing: "0.05em" }}>
          {lang === "ar" ? "فريق التطوير" : "DEVELOPMENT TEAM"}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{ fontWeight: 900, fontSize: "clamp(1.75rem, 4vw, 3rem)", color: "white", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: "14px" }}
      >
        {lang === "ar" ? "العقول خلف منصة مدار" : "The Minds Behind MADAR"}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{ fontSize: "clamp(0.9375rem, 2vw, 1.1rem)", color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: "600px", margin: "0 auto" }}
      >
        {lang === "ar"
          ? "فريق متعدد التخصصات يجمع بين خبرة الذكاء الاصطناعي والتصميم والهندسة لبناء مستقبل التوظيف الذكي."
          : "A multidisciplinary team combining AI expertise, design, and engineering to build the future of smart employment."}
      </motion.p>
    </div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export function DevelopersSection() {
  const { isRTL, lang } = useLanguage();

  return (
    <section
      className="relative py-24 px-5 overflow-hidden"
      style={{ background: `linear-gradient(160deg, ${BRAND.navy} 0%, #0D1D3A 50%, #0A1525 100%)` }}
    >
      <MosaicBackground />

      {/* Glowing orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${BRAND.teal}30 0%, transparent 70%)` }} />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${BRAND.purple}25 0%, transparent 70%)` }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${BRAND.green}10 0%, transparent 70%)` }} />
      </div>

      <div className="relative max-w-6xl mx-auto">
        <SectionTitle isRTL={isRTL} lang={lang} />

        {/* Developer Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {developers.slice(0, 3).map((dev, i) => (
            <DeveloperCard key={dev.id} dev={dev} index={i} />
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-2xl mx-auto xl:max-w-none xl:grid-cols-2 xl:px-[16.66%]">
          {developers.slice(3).map((dev, i) => (
            <DeveloperCard key={dev.id} dev={dev} index={i + 3} />
          ))}
        </div>

        {/* Bottom strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-14"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}>
            <motion.div className="w-2 h-2 rounded-full" style={{ background: BRAND.green }}
              animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
            <span style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)" }}>
              {lang === "ar"
                ? "جميع أعضاء الفريق يعملون بشغف على تطوير مدار"
                : "All team members are passionately developing MADAR"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
