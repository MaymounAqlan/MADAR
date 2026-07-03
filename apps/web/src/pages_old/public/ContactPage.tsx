"use client";
import { useState } from "react";
import Link from 'next/link';
import { motion } from "motion/react";
import { Globe, ArrowLeft, ArrowRight, Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { MadarLogo } from "../../components/MadarLogo";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

export default function ContactPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const f = (k: string, v: string) => setForm(p => ({ ...p, [k]: v }));

  const handleSend = async () => {
    if (!form.name || !form.email || !form.message) { toast.error(isRTL ? "يرجى ملء جميع الحقول" : "Please fill all fields"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success(isRTL ? "تم إرسال رسالتك!" : "Message sent!", { description: isRTL ? "سنرد عليك خلال 24 ساعة" : "We'll reply within 24 hours" });
  };

  const contacts = [
    { icon: Mail, labelAr: "البريد الإلكتروني", labelEn: "Email", value: "hello@madar.ai", color: "#1D4ED8" },
    { icon: Phone, labelAr: "الهاتف", labelEn: "Phone", value: "+966 11 234 5678", color: "#10B981" },
    { icon: MapPin, labelAr: "العنوان", labelEn: "Address", value: isRTL ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia", color: "#7C3AED" },
  ];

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
          {isRTL ? "تواصل مع فريقنا" : "Get in Touch"}
        </h1>
        <p style={{ fontSize: "1rem", color: "#6B7280", lineHeight: 1.7, maxWidth: "500px", margin: "0 auto" }}>
          {isRTL ? "نحن هنا للإجابة على أسئلتك ومساعدتك في البدء مع مدار" : "We're here to answer your questions and help you get started with MADAR"}
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div>
            <div className="space-y-4 mb-8">
              {contacts.map(c => {
                const Icon = c.icon;
                return (
                  <div key={c.labelEn} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${c.color}12` }}>
                      <Icon size={18} style={{ color: c.color }} />
                    </div>
                    <div>
                      <div style={{ fontSize: "0.8rem", color: "#9CA3AF" }}>{lang === "ar" ? c.labelAr : c.labelEn}</div>
                      <div style={{ fontWeight: 500, fontSize: "0.9375rem", color: "#0A1F44" }}>{c.value}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="p-6 rounded-2xl" style={{ background: "linear-gradient(135deg,#0A1F44 0%,#1D4ED8 100%)" }}>
              <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "white", marginBottom: "8px" }}>{isRTL ? "ساعات العمل" : "Working Hours"}</h3>
              <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>
                {isRTL ? "الأحد — الخميس: 9:00 ص — 6:00 م (توقيت الرياض)\nالجمعة والسبت: مغلق" : "Sunday — Thursday: 9:00 AM — 6:00 PM (Riyadh)\nFriday & Saturday: Closed"}
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.07)" }}>
            {sent ? (
              <div className="text-center py-8">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(16,185,129,0.1)" }}>
                  <CheckCircle size={32} style={{ color: "#10B981" }} />
                </motion.div>
                <h3 style={{ fontWeight: 700, fontSize: "1.2rem", color: "#0A1F44", marginBottom: "8px" }}>{isRTL ? "تم الإرسال بنجاح!" : "Message Sent!"}</h3>
                <p style={{ fontSize: "0.9rem", color: "#6B7280", marginBottom: "20px" }}>{isRTL ? "سنتواصل معك خلال 24 ساعة" : "We'll get back to you within 24 hours"}</p>
                <button onClick={() => setSent(false)} className="px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
                  {isRTL ? "إرسال رسالة أخرى" : "Send Another"}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <h3 style={{ fontWeight: 700, fontSize: "1.1rem", color: "#0A1F44", marginBottom: "4px" }}>{isRTL ? "أرسل لنا رسالة" : "Send Us a Message"}</h3>
                {[
                  { key: "name", labelAr: "الاسم الكامل", labelEn: "Full Name", type: "text", placeholder: isRTL ? "أحمد حسن" : "Ahmed Hassan" },
                  { key: "email", labelAr: "البريد الإلكتروني", labelEn: "Email", type: "email", placeholder: "you@example.com" },
                  { key: "subject", labelAr: "الموضوع", labelEn: "Subject", type: "text", placeholder: isRTL ? "كيف يمكننا المساعدة؟" : "How can we help?" },
                ].map(fi => (
                  <div key={fi.key}>
                    <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>{lang === "ar" ? fi.labelAr : fi.labelEn}</label>
                    <input type={fi.type} value={(form as any)[fi.key]} onChange={e => f(fi.key, e.target.value)} placeholder={fi.placeholder}
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4" style={{ paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
                  </div>
                ))}
                <div>
                  <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>{isRTL ? "الرسالة" : "Message"}</label>
                  <textarea value={form.message} onChange={e => f("message", e.target.value)} rows={4} placeholder={isRTL ? "اكتب رسالتك هنا..." : "Write your message here..."}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4 resize-none" style={{ paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
                </div>
                <button onClick={handleSend} disabled={loading} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl hover:opacity-90 transition-all"
                  style={{ background: loading ? "#9CA3AF" : "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 700, fontSize: "0.9375rem" }}>
                  {loading ? (
                    <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white" />
                      {isRTL ? "جاري الإرسال..." : "Sending..."}</>
                  ) : <><Send size={16} />{isRTL ? "إرسال الرسالة" : "Send Message"}</>}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
