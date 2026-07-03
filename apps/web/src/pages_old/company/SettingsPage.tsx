"use client";
import { useState } from "react";
import { Building2, Bell, Shield, CreditCard, Users, Save, Globe } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
  <button onClick={onChange} className="relative w-11 h-6 rounded-full transition-all" style={{ background: checked ? "#0891B2" : "#D1D5DB" }}>
    <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all" style={{ left: checked ? "22px" : "2px" }} />
  </button>
);

export default function CompanySettingsPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const [notifs, setNotifs] = useState({ newApplicants: true, interviews: true, reports: false, marketing: true });
  const toggle = (k: string) => setNotifs(p => ({ ...p, [k]: !(p as any)[k] }));

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "إعدادات الشركة" : "Company Settings"}</h1>
      </div>
      <div className="space-y-4">
        {/* Company Profile */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Building2 size={17} style={{ color: "#0891B2" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "ملف الشركة" : "Company Profile"}</h2>
          </div>
          <div className="space-y-3">
            {[{ labelAr: "اسم الشركة", labelEn: "Company Name", val: "Saudi Aramco" },
              { labelAr: "الموقع الإلكتروني", labelEn: "Website", val: "www.aramco.com" },
              { labelAr: "القطاع", labelEn: "Sector", val: isRTL ? "الطاقة والبترول" : "Energy & Oil" },
            ].map(f => (
              <div key={f.labelEn}>
                <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>{lang === "ar" ? f.labelAr : f.labelEn}</label>
                <input defaultValue={f.val} className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 px-4" style={{ paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
              </div>
            ))}
            <button onClick={() => toast.success(isRTL ? "تم حفظ ملف الشركة" : "Company profile saved")} className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0891B2,#0EA5E9)", color: "white", fontSize: "0.875rem", fontWeight: 500 }}>
              <Save size={14} /> {isRTL ? "حفظ" : "Save Changes"}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Bell size={17} style={{ color: "#7C3AED" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "الإشعارات" : "Notifications"}</h2>
          </div>
          <div className="space-y-4">
            {[
              { key: "newApplicants", ar: "مرشحون جدد", en: "New Applicants", descAr: "عند وصول طلبات جديدة", descEn: "When new applications arrive" },
              { key: "interviews", ar: "تذكير بالمقابلات", en: "Interview Reminders", descAr: "قبل المقابلات المجدولة", descEn: "Before scheduled interviews" },
              { key: "reports", ar: "تقارير الأداء", en: "Performance Reports", descAr: "تقارير أسبوعية عن التوظيف", descEn: "Weekly hiring reports" },
              { key: "marketing", ar: "نصائح التوظيف", en: "Hiring Tips", descAr: "نصائح لتحسين عملية التوظيف", descEn: "Tips to improve your hiring" },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between">
                <div>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#0A1F44" }}>{lang === "ar" ? n.ar : n.en}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{lang === "ar" ? n.descAr : n.descEn}</div>
                </div>
                <ToggleSwitch checked={(notifs as any)[n.key]} onChange={() => toggle(n.key)} />
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Users size={17} style={{ color: "#10B981" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "الفريق والصلاحيات" : "Team & Permissions"}</h2>
          </div>
          <div className="space-y-3">
            {[
              { name: isRTL ? "سارة المطيري" : "Sara Al-Mutairi", role: isRTL ? "مدير الموارد البشرية" : "HR Manager", status: "admin" },
              { name: isRTL ? "خالد العمر" : "Khalid Al-Omar", role: isRTL ? "منسق توظيف" : "Recruitment Coordinator", status: "member" },
            ].map(m => (
              <div key={m.name} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "#F9FAFB" }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(8,145,178,0.1)" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.7rem", color: "#0891B2" }}>{m.name[0]}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "#0A1F44" }}>{m.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#6B7280" }}>{m.role}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full" style={{ background: m.status === "admin" ? "rgba(16,185,129,0.1)" : "rgba(107,114,128,0.1)", color: m.status === "admin" ? "#10B981" : "#6B7280", fontSize: "0.7rem", fontWeight: 600 }}>
                  {m.status === "admin" ? (isRTL ? "مسؤول" : "Admin") : (isRTL ? "عضو" : "Member")}
                </span>
              </div>
            ))}
            <button onClick={() => toast.info(isRTL ? "جاري إرسال الدعوة..." : "Sending invitation...")} className="w-full py-2 rounded-xl border-2 border-dashed border-gray-300 hover:border-cyan-400 transition-colors" style={{ fontSize: "0.875rem", color: "#6B7280" }}>
              + {isRTL ? "دعوة عضو جديد" : "Invite New Member"}
            </button>
          </div>
        </div>

        {/* Plan */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <CreditCard size={17} style={{ color: "#F59E0B" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "خطة الاشتراك" : "Subscription Plan"}</h2>
          </div>
          <div className="p-4 rounded-xl mb-4" style={{ background: "linear-gradient(135deg,rgba(8,145,178,0.08),rgba(124,58,237,0.08))", border: "1px solid rgba(8,145,178,0.2)" }}>
            <div className="flex items-center justify-between">
              <div>
                <div style={{ fontWeight: 700, fontSize: "1.1rem", color: "#0A1F44" }}>{isRTL ? "خطة المؤسسات" : "Enterprise Plan"}</div>
                <div style={{ fontSize: "0.875rem", color: "#6B7280" }}>{isRTL ? "وظائف غير محدودة · 10 مستخدمين · تحليلات متقدمة" : "Unlimited jobs · 10 users · Advanced analytics"}</div>
              </div>
              <div className="px-3 py-1.5 rounded-full" style={{ background: "rgba(16,185,129,0.1)", color: "#10B981", fontSize: "0.8rem", fontWeight: 700 }}>
                {isRTL ? "نشط" : "Active"}
              </div>
            </div>
          </div>
          <button onClick={() => toast.info(isRTL ? "جاري توجيهك لصفحة الاشتراك..." : "Redirecting to billing...")} className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
            {isRTL ? "إدارة الاشتراك" : "Manage Subscription"}
          </button>
        </div>
      </div>
    </div>
  );
}
