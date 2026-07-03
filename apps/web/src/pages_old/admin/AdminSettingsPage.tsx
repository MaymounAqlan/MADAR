"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Save, Globe, Bell, Shield, Palette, Database, Mail, Zap, CheckCircle, AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const B   = { teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", navy: "#0F2347", silver: "#94A3B8" };

function Section({ icon: Icon, color, title, children }: any) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
      <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon size={16} style={{ color }} />
        </div>
        <span style={{ fontWeight: 600, fontSize: "1rem", color: "var(--foreground)" }}>{title}</span>
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  );
}

function ToggleRow({ labelAr, labelEn, descAr, descEn, defaultOn, color, lang, isRTL }: any) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-3 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
      <div>
        <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "var(--foreground)" }}>{lang === "ar" ? labelAr : labelEn}</div>
        <div style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "2px" }}>{lang === "ar" ? descAr : descEn}</div>
      </div>
      <button onClick={() => setOn(!on)} className="relative w-11 h-6 rounded-full transition-all flex-shrink-0 cursor-pointer"
        style={{ background: on ? color : "var(--muted)" }}>
        <motion.div animate={{ x: on ? (isRTL ? 2 : 22) : (isRTL ? 22 : 2) }}
          className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md" transition={{ type: "spring", stiffness: 400, damping: 25 }} />
      </button>
    </div>
  );
}

function InputRow({ labelAr, labelEn, placeholder, defaultValue, lang }: any) {
  return (
    <div className="mb-4 last:mb-0">
      <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--foreground)", opacity: 0.8, display: "block", marginBottom: "6px" }}>
        {lang === "ar" ? labelAr : labelEn}
      </label>
      <input
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full rounded-xl focus:outline-none transition-all"
        style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--foreground)", padding: "10px 14px", fontSize: "0.875rem" }}
        onFocus={e => (e.target.style.borderColor = `${B.teal}50`)}
        onBlur={e => (e.target.style.borderColor = "var(--border)")}
      />
    </div>
  );
}

export default function AdminSettingsPage() {
  const { isRTL, lang } = useLanguage();
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    setSaving(false);
    toast.success(lang === "ar" ? "تم حفظ الإعدادات بنجاح ✓" : "Settings saved successfully ✓", {
      description: lang === "ar" ? "جاري تطبيق التغييرات على المنصة..." : "Changes are being applied to the platform...",
    });
  };

  return (
    <div className="p-5 md:p-7 max-w-4xl mx-auto">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.03em", marginBottom: "4px" }}>
            {lang === "ar" ? "إعدادات المنصة" : "Platform Settings"}
          </h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
            {lang === "ar" ? "تكوين الإعدادات العامة لمنصة مدار" : "Configure global settings for MADAR platform"}
          </p>
        </div>
        <motion.button onClick={handleSave} disabled={saving} whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl hover:opacity-90 transition-all cursor-pointer"
          style={{ background: saving ? "var(--muted)" : `linear-gradient(135deg, ${B.navy}, ${B.teal})`, color: "white", fontWeight: 600, fontSize: "0.875rem", boxShadow: saving ? "none" : `0 4px 16px ${B.teal}30` }}>
          {saving ? (
            <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white" />
              {lang === "ar" ? "جاري الحفظ..." : "Saving..."}</>
          ) : (
            <><Save size={15} /> {lang === "ar" ? "حفظ التغييرات" : "Save Changes"}</>
          )}
        </motion.button>
      </div>

      <div className="space-y-5">

        {/* General */}
        <Section icon={Globe} color={B.teal} title={lang === "ar" ? "الإعدادات العامة" : "General Settings"}>
          <InputRow labelAr="اسم المنصة" labelEn="Platform Name" defaultValue="MADAR مدار" lang={lang} />
          <InputRow labelAr="رابط المنصة" labelEn="Platform URL" defaultValue="https://madar.ai" lang={lang} />
          <InputRow labelAr="البريد الإلكتروني للدعم" labelEn="Support Email" defaultValue="support@madar.ai" lang={lang} />
          <div className="mt-4">
            <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--foreground)", opacity: 0.8, display: "block", marginBottom: "6px" }}>
              {lang === "ar" ? "اللغة الافتراضية" : "Default Language"}
            </label>
            <select className="w-full rounded-xl focus:outline-none" style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--foreground)", padding: "10px 14px", fontSize: "0.875rem" }}>
              <option value="ar" style={{ background: "var(--card)", color: "var(--foreground)" }}>{lang === "ar" ? "العربية" : "Arabic"}</option>
              <option value="en" style={{ background: "var(--card)", color: "var(--foreground)" }}>{lang === "ar" ? "الإنجليزية" : "English"}</option>
            </select>
          </div>
        </Section>

        {/* Notifications */}
        <Section icon={Bell} color={B.purple} title={lang === "ar" ? "إعدادات الإشعارات" : "Notification Settings"}>
          <ToggleRow labelAr="إشعارات تسجيل المستخدمين الجدد" labelEn="New User Registration Alerts" descAr="إرسال إشعار عند كل تسجيل جديد" descEn="Notify on every new registration" defaultOn={true} color={B.purple} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="تنبيهات أداء النظام" labelEn="System Performance Alerts" descAr="إشعار عند تجاوز الحمل 85%" descEn="Alert when load exceeds 85%" defaultOn={true} color={B.purple} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="تقارير أسبوعية تلقائية" labelEn="Weekly Auto Reports" descAr="إرسال ملخص أسبوعي للنشاط" descEn="Send weekly activity summary" defaultOn={false} color={B.purple} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="إشعارات دورة التدريب" labelEn="AI Training Notifications" descAr="إشعار عند اكتمال تدريب النماذج" descEn="Alert when model training completes" defaultOn={true} color={B.purple} lang={lang} isRTL={isRTL} />
        </Section>

        {/* Security */}
        <Section icon={Shield} color={B.green} title={lang === "ar" ? "الأمان والخصوصية" : "Security & Privacy"}>
          <ToggleRow labelAr="المصادقة الثنائية إلزامية" labelEn="Mandatory Two-Factor Authentication" descAr="إلزام جميع المسؤولين بالـ 2FA" descEn="Require 2FA for all admin accounts" defaultOn={true} color={B.green} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="تسجيل جميع عمليات الإدارة" labelEn="Full Admin Audit Logging" descAr="حفظ سجل كامل بجميع العمليات الإدارية" descEn="Log all administrative operations" defaultOn={true} color={B.green} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="انتهاء صلاحية الجلسة التلقائي" labelEn="Auto Session Expiry" descAr="إنهاء الجلسة بعد 30 دقيقة من الخمول" descEn="End session after 30min of inactivity" defaultOn={true} color={B.green} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="الحماية من هجمات القوة الغاشمة" labelEn="Brute Force Protection" descAr="حظر تلقائي بعد 5 محاولات فاشلة" descEn="Auto-block after 5 failed attempts" defaultOn={true} color={B.green} lang={lang} isRTL={isRTL} />
        </Section>

        {/* AI Engine */}
        <Section icon={Zap} color={B.teal} title={lang === "ar" ? "إعدادات محرك الذكاء الاصطناعي" : "AI Engine Settings"}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--foreground)", opacity: 0.8, display: "block", marginBottom: "6px" }}>
                {lang === "ar" ? "الحد الأقصى للطلبات/دقيقة" : "Max Requests / Minute"}
              </label>
              <input type="number" defaultValue={500} className="w-full rounded-xl focus:outline-none"
                style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--foreground)", padding: "10px 14px", fontSize: "0.875rem" }} />
            </div>
            <div>
              <label style={{ fontSize: "0.8125rem", fontWeight: 600, color: "var(--foreground)", opacity: 0.8, display: "block", marginBottom: "6px" }}>
                {lang === "ar" ? "الحد الأدنى لدقة النموذج" : "Min Model Accuracy Threshold"}
              </label>
              <input type="number" defaultValue={85} className="w-full rounded-xl focus:outline-none"
                style={{ background: "var(--background)", border: "1px solid var(--border)", color: "var(--foreground)", padding: "10px 14px", fontSize: "0.875rem" }} />
            </div>
          </div>
          <ToggleRow labelAr="إعادة تدريب تلقائية أسبوعية" labelEn="Weekly Auto-Retraining" descAr="إعادة تدريب النماذج تلقائياً كل أسبوع" descEn="Automatically retrain models weekly" defaultOn={false} color={B.teal} lang={lang} isRTL={isRTL} />
          <ToggleRow labelAr="وضع التطوير التجريبي" labelEn="Experimental Development Mode" descAr="تفعيل اختبار نماذج جديدة غير منشورة" descEn="Enable testing of unreleased models" defaultOn={false} color={B.teal} lang={lang} isRTL={isRTL} />
        </Section>

        {/* Email */}
        <Section icon={Mail} color={B.purple} title={lang === "ar" ? "إعدادات البريد الإلكتروني" : "Email Configuration"}>
          <InputRow labelAr="خادم SMTP" labelEn="SMTP Server" defaultValue="smtp.madar.ai" lang={lang} />
          <InputRow labelAr="المنفذ" labelEn="SMTP Port" defaultValue="587" lang={lang} />
          <InputRow labelAr="من: اسم المُرسِل" labelEn="From Name" defaultValue="MADAR مدار" lang={lang} />
          <InputRow labelAr="من: عنوان البريد" labelEn="From Email" defaultValue="noreply@madar.ai" lang={lang} />
          <button onClick={() => toast.success(lang === "ar" ? "تم إرسال بريد تجريبي ✓" : "Test email sent ✓", { description: lang === "ar" ? "تحقق من صندوق الوارد" : "Check your inbox" })}
            className="mt-2 flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer text-gray-600 dark:text-gray-300"
            style={{ border: "1px solid var(--border)", fontSize: "0.8125rem" }}>
            <Mail size={14} /> {lang === "ar" ? "إرسال بريد تجريبي" : "Send Test Email"}
          </button>
        </Section>

        {/* Danger Zone */}
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl overflow-hidden" style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.2)", boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
          <div className="flex items-center gap-3 px-6 py-4 border-b" style={{ borderColor: "rgba(239,68,68,0.2)" }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(239,68,68,0.15)" }}>
              <AlertTriangle size={16} style={{ color: "#EF4444" }} />
            </div>
            <span style={{ fontWeight: 600, fontSize: "1rem", color: "#FCA5A5" }}>{lang === "ar" ? "منطقة الخطر" : "Danger Zone"}</span>
          </div>
          <div className="px-6 py-5 space-y-3">
            {[
              { ar: "مسح ذاكرة التخزين المؤقت", en: "Clear Platform Cache", desc: { ar: "مسح جميع ملفات التخزين المؤقت — لا يؤثر على البيانات", en: "Clear all cached files — data will not be affected" }, action: "cache" },
              { ar: "إيقاف تشغيل المنصة مؤقتاً", en: "Maintenance Mode", desc: { ar: "تفعيل وضع الصيانة لجميع المستخدمين", en: "Enable maintenance mode for all users" }, action: "maintenance" },
            ].map(d => (
              <div key={d.action} className="flex items-center justify-between p-4 rounded-xl" style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)" }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "var(--foreground)" }}>{lang === "ar" ? d.ar : d.en}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", marginTop: "2px" }}>{lang === "ar" ? d.desc.ar : d.desc.en}</div>
                </div>
                <button onClick={() => toast.error(lang === "ar" ? "يتطلب تأكيداً إضافياً" : "Additional confirmation required", { description: lang === "ar" ? "هذا الإجراء يؤثر على جميع المستخدمين" : "This action affects all users" })}
                  className="px-4 py-2 rounded-lg hover:bg-red-900/30 transition-colors flex-shrink-0 cursor-pointer"
                  style={{ color: "#EF4444", fontSize: "0.8125rem", fontWeight: 600, border: "1px solid rgba(239,68,68,0.3)" }}>
                  {lang === "ar" ? "تنفيذ" : "Execute"}
                </button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
