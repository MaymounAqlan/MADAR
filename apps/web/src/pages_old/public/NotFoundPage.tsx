"use client";
import Link from 'next/link';
import { motion } from "motion/react";
import { AlertCircle, ArrowLeft, ArrowRight, Home } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";
import { MadarLogo } from "../../components/MadarLogo";

export default function NotFoundPage() {
  const { isRTL } = useLanguage();
  const Arrow = isRTL ? ArrowRight : ArrowLeft;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4"
      style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif" }}>
      
      <div className="absolute top-8 left-8">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <MadarLogo size={44} showWordmark />
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-lg w-full">
        <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8" style={{ background: "rgba(239,68,68,0.1)" }}>
          <AlertCircle size={48} style={{ color: "#EF4444" }} />
        </div>
        
        <h1 style={{ fontWeight: 800, fontSize: "clamp(3rem, 8vw, 5rem)", color: "#111827", lineHeight: 1, marginBottom: "16px", letterSpacing: "-0.02em" }}>
          404
        </h1>
        
        <h2 style={{ fontWeight: 800, fontSize: "1.75rem", color: "#111827", marginBottom: "16px", letterSpacing: "-0.01em" }}>
          {isRTL ? "الصفحة غير موجودة" : "Page Not Found"}
        </h2>
        
        <p style={{ fontSize: "1.125rem", color: "#6B7280", lineHeight: 1.65, marginBottom: "40px" }}>
          {isRTL 
            ? "عذراً، لم نتمكن من العثور على الصفحة التي تبحث عنها. قد تكون انتقلت إلى مسار مختلف أو تم حذفها." 
            : "Sorry, we couldn't find the page you're looking for. It might have been moved or deleted."}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => window.history.back()} className="w-full sm:w-auto px-8 py-4 rounded-2xl border border-gray-200 hover:bg-white hover:shadow-sm transition-all flex items-center justify-center gap-2 text-gray-700 font-bold" style={{ fontSize: "1.0625rem" }}>
            <Arrow size={20} />
            {isRTL ? "الرجوع للسابق" : "Go Back"}
          </button>
          
          <Link href="/" className="w-full sm:w-auto px-8 py-4 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(29,78,216,0.2)]"
            style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontWeight: 800, fontSize: "1.0625rem" }}>
            <Home size={20} />
            {isRTL ? "الرئيسية" : "Home"}
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
