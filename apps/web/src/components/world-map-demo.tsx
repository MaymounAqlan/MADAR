"use client";

import { WorldMap, MapLink } from "./ui/world-map";
import { useLanguage } from "../i18n/LanguageContext";

export default function WorldMapDemo() {
  const { lang, isRTL } = useLanguage();

  const dots: MapLink[] = [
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
    {
      start: { lat: 51.5074, lng: -0.1278, label: lang === "ar" ? "لندن 🇬🇧" : "London 🇬🇧" },
      end: { lat: 40.7128, lng: -74.006, label: lang === "ar" ? "نيويورك 🇺🇸" : "New York 🇺🇸" },
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-transparent to-slate-900/10 dark:to-slate-950/20 border-t border-gray-100 dark:border-slate-800/50" dir={isRTL ? "rtl" : "ltr"}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title / Description */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <span className="text-xs md:text-sm font-semibold tracking-wider text-[#00B4D8] uppercase bg-[#00B4D8]/10 px-3 py-1.5 rounded-full inline-block mb-4 shadow-sm">
            {lang === "ar" ? "مدى وصولنا العالمي" : "Our Global Reach"}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F2347] dark:text-white mb-4 tracking-tight leading-tight">
            {lang === "ar" 
              ? "نربط مهاراتك بأسواق العمل المحلية والعالمية" 
              : "Connecting Your Skills to Local & Global Job Markets"}
          </h2>
          <p className="text-sm md:text-base text-gray-500 dark:text-slate-400 leading-relaxed">
            {lang === "ar"
              ? "منصة مدار تعمل كجسر ذكي يربط الكفاءات والكوادر السعودية الواعدة بأكبر المؤسسات والشركات في المملكة وخارجها عبر شبكة اتصال وتقييم متكاملة."
              : "MADAR platform acts as a smart bridge connecting promising Saudi talents with top institutions and companies inside the Kingdom and abroad through an integrated network."}
          </p>
        </div>

        {/* World Map Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100 dark:border-slate-800 bg-white/40 dark:bg-slate-900/5 backdrop-blur-md p-2 md:p-4">
          <WorldMap dots={dots} lineColor="#00B4D8" />
        </div>

        {/* Global Hub Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 max-w-5xl mx-auto">
          {[
            { cityAr: "الرياض", cityEn: "Riyadh", descAr: "مركز الابتكار الرئيسي", descEn: "Primary Innovation Hub" },
            { cityAr: "نيويورك", cityEn: "New York", descAr: "بوابتنا لفرص أمريكا الشمالية", descEn: "Gateway to North America" },
            { cityAr: "لندن", cityEn: "London", descAr: "شريك التدريب والأبحاث الأوروبية", descEn: "European Research Partner" },
            { cityAr: "سنغافورة", cityEn: "Singapore", descAr: "توسعنا التقني لشرق آسيا", descEn: "East Asia Expansion Hub" }
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white/60 dark:bg-slate-900/10 border border-gray-100 dark:border-slate-800/40 text-center hover:shadow-md transition-all duration-300">
              <h3 className="font-bold text-sm md:text-base text-[#0F2347] dark:text-white mb-1">
                {lang === "ar" ? item.cityAr : item.cityEn}
              </h3>
              <p className="text-[11px] md:text-xs text-gray-500 dark:text-slate-400">
                {lang === "ar" ? item.descAr : item.descEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
