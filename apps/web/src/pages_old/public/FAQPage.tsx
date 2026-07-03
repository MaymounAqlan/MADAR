"use client";
import { useState } from "react";
import Link from 'next/link';
import { motion, AnimatePresence } from "motion/react";
import { Globe, ArrowLeft, ArrowRight, ChevronDown, Search } from "lucide-react";
import { MadarLogo } from "../../components/MadarLogo";
import { useLanguage } from "../../i18n/LanguageContext";

const faqs = [
  {
    categoryAr: "عام", categoryEn: "General",
    qAr: "ما هي منصة مدار؟", qEn: "What is MADAR?",
    aAr: "مدار هي منصة ذكاء اصطناعي متخصصة في الربط بين الطلاب وسوق العمل، تساعد الطلاب في إيجاد الوظائف المناسبة، وتساعد الشركات في إيجاد المواهب المثالية، وتساعد الجامعات في تحسين مناهجها.",
    aEn: "MADAR is an AI-powered platform specialized in connecting students with the job market, helping students find suitable jobs, companies find top talent, and universities improve their curricula.",
  },
  {
    categoryAr: "عام", categoryEn: "General",
    qAr: "هل مدار مجانية؟", qEn: "Is MADAR free?",
    aAr: "نعم، خدماتنا الأساسية مجانية تماماً للطلاب. للشركات والجامعات توجد خطط مدفوعة بمزايا متقدمة.",
    aEn: "Yes, our core services are completely free for students. Companies and universities have paid plans with advanced features.",
  },
  {
    categoryAr: "الطلاب", categoryEn: "Students",
    qAr: "كيف يحسب نظام الذكاء الاصطناعي نسبة التطابق مع الوظيفة؟", qEn: "How does the AI calculate job match percentage?",
    aAr: "يحلل محرك الذكاء الاصطناعي أكثر من 50 متغيراً من سيرتك الذاتية ومتطلبات الوظيفة، بما في ذلك المهارات التقنية، الخبرات، التعليم، ومؤشرات الأداء المتوقع.",
    aEn: "Our AI engine analyzes 50+ variables from your CV and job requirements, including technical skills, experience, education, and predicted performance indicators.",
  },
  {
    categoryAr: "الطلاب", categoryEn: "Students",
    qAr: "هل بياناتي آمنة مع مدار؟", qEn: "Is my data safe with MADAR?",
    aAr: "نعم. نستخدم تشفيراً من الدرجة المصرفية لحماية بياناتك. لن نشارك بياناتك مطلقاً مع أي طرف ثالث دون إذنك الصريح. نحن متوافقون مع لوائح GDPR.",
    aEn: "Yes. We use bank-grade encryption to protect your data. We will never share your data with any third party without your explicit consent. We are GDPR compliant.",
  },
  {
    categoryAr: "الشركات", categoryEn: "Companies",
    qAr: "كيف أنشئ إعلاناً وظيفياً؟", qEn: "How do I create a job posting?",
    aAr: "بعد تسجيل حساب شركة، توجه إلى 'إعلانات الوظائف' ثم 'إنشاء وظيفة'. يمكنك استخدام أداة توليد الوصف بالذكاء الاصطناعي لكتابة الوصف الوظيفي تلقائياً.",
    aEn: "After registering a company account, go to 'Job Postings' then 'Create Job'. You can use our AI description generator to automatically write the job description.",
  },
  {
    categoryAr: "الشركات", categoryEn: "Companies",
    qAr: "ما الفرق بين مدار وبوابات التوظيف التقليدية؟", qEn: "What's different about MADAR vs. traditional job boards?",
    aAr: "مدار تستخدم الذكاء الاصطناعي لتصنيف المرشحين تلقائياً وتوقع أدائهم، مما يقلل وقت التوظيف بأكثر من 60% ويحسن جودة التعيينات بشكل ملحوظ.",
    aEn: "MADAR uses AI to automatically rank candidates and predict their performance, reducing hiring time by 60%+ and significantly improving hire quality.",
  },
  {
    categoryAr: "الجامعات", categoryEn: "Universities",
    qAr: "كيف يمكن للجامعة الاستفادة من تحليلات المناهج؟", qEn: "How can universities benefit from curriculum analytics?",
    aAr: "توفر مدار تقارير مفصلة تقارن بين محتوى مناهجك ومتطلبات سوق العمل الفعلية، مما يساعدك على تحديد الفجوات وتحديث البرامج الأكاديمية بناءً على البيانات.",
    aEn: "MADAR provides detailed reports comparing your curriculum content with actual job market requirements, helping you identify gaps and update academic programs based on data.",
  },
  {
    categoryAr: "تقني", categoryEn: "Technical",
    qAr: "ما نماذج الذكاء الاصطناعي المستخدمة؟", qEn: "What AI models does MADAR use?",
    aAr: "نستخدم مزيجاً من نماذج اللغة الكبيرة (LLMs) ونماذج التعلم الآلي المخصصة التي طورها فريقنا. نموذج المطابقة الوظيفية لدينا حقق دقة 94% في اختبارات العالم الحقيقي.",
    aEn: "We use a combination of LLMs and custom machine learning models developed by our team. Our job matching model has achieved 94% accuracy in real-world tests.",
  },
];

export default function FAQPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const [open, setOpen] = useState<number | null>(null);
  const [q, setQ] = useState("");
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  const filtered = faqs.filter(f => {
    const question = lang === "ar" ? f.qAr : f.qEn;
    return question.toLowerCase().includes(q.toLowerCase());
  });

  const categories = [...new Set(faqs.map(f => lang === "ar" ? f.categoryAr : f.categoryEn))];

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100" style={{ boxShadow: "0 1px 6px rgba(0,0,0,0.06)" }}>
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
            <MadarLogo size={40} showWordmark />
          </Link>
          <div className="flex items-center gap-3">
            <button onClick={toggleLang} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50" style={{ fontSize: "0.8rem", color: "#6B7280" }}>
              <Globe size={13} />{isRTL ? "English" : "عربي"}
            </button>
            <Link href="/" className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-gray-50" style={{ fontSize: "0.875rem", color: "#374151" }}>
              <Arrow size={14} />{isRTL ? "الرئيسية" : "Home"}
            </Link>
          </div>
        </div>
      </nav>

      <div className="py-14 px-5 text-center" style={{ background: "linear-gradient(160deg,#F8FAFF 0%,#EEF2FF 100%)" }}>
        <h1 style={{ fontWeight: 900, fontSize: "clamp(2rem,5vw,3rem)", color: "#0A1F44", letterSpacing: "-0.03em", marginBottom: "12px" }}>
          {isRTL ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
        </h1>
        <p style={{ fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto 24px" }}>
          {isRTL ? "إجابات لأكثر الأسئلة شيوعاً حول منصة مدار" : "Answers to the most common questions about MADAR"}
        </p>
        <div className="relative max-w-md mx-auto">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "16px" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isRTL ? "ابحث في الأسئلة..." : "Search questions..."}
            className="w-full rounded-2xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
            style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "44px", [isRTL ? "paddingLeft" : "paddingRight"]: "16px", paddingTop: "12px", paddingBottom: "12px", fontSize: "0.9rem" }} />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-14">
        {categories.map(cat => {
          const catFaqs = filtered.filter(f => (lang === "ar" ? f.categoryAr : f.categoryEn) === cat);
          if (!catFaqs.length) return null;
          return (
            <div key={cat} className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px flex-1 bg-gray-200" />
                <span className="px-3 py-1 rounded-full" style={{ background: "#EFF6FF", color: "#1D4ED8", fontSize: "0.8rem", fontWeight: 600 }}>{cat}</span>
                <div className="h-px flex-1 bg-gray-200" />
              </div>
              <div className="space-y-3">
                {catFaqs.map((faq, i) => {
                  const idx = faqs.indexOf(faq);
                  const isOpen = open === idx;
                  return (
                    <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
                      <button onClick={() => setOpen(isOpen ? null : idx)} className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors text-left rtl:text-right">
                        <span style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }}>{lang === "ar" ? faq.qAr : faq.qEn}</span>
                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0 ms-4">
                          <ChevronDown size={18} style={{ color: "#9CA3AF" }} />
                        </motion.div>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                            <div className="px-5 pb-5 border-t border-gray-100">
                              <p style={{ fontSize: "0.9rem", color: "#6B7280", lineHeight: 1.75, paddingTop: "14px" }}>{lang === "ar" ? faq.aAr : faq.aEn}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <div style={{ fontSize: "3rem", marginBottom: "12px" }}>🔍</div>
            <p style={{ fontSize: "1rem", color: "#6B7280" }}>{isRTL ? "لم يتم العثور على نتائج" : "No results found"}</p>
          </div>
        )}

        <div className="mt-10 text-center p-6 rounded-2xl" style={{ background: "linear-gradient(135deg,rgba(29,78,216,0.06),rgba(124,58,237,0.06))", border: "1px solid rgba(29,78,216,0.15)" }}>
          <p style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "8px" }}>{isRTL ? "لم تجد إجابتك؟" : "Didn't find your answer?"}</p>
          <p style={{ fontSize: "0.875rem", color: "#6B7280", marginBottom: "16px" }}>{isRTL ? "فريقنا جاهز للمساعدة" : "Our team is ready to help"}</p>
          <Link href="/contact" className="inline-block px-5 py-2.5 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 600, fontSize: "0.875rem" }}>
            {isRTL ? "تواصل معنا" : "Contact Us"}
          </Link>
        </div>
      </div>
    </div>
  );
}
