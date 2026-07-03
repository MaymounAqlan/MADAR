"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Bell, Globe, Lock, Shield, Trash2, Save, Eye, EyeOff, Moon, Sun, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

export default function StudentSettingsPage() {
  const { isRTL, lang, toggleLang } = useLanguage();
  const [notifications, setNotifications] = useState({ email: true, push: true, jobs: true, insights: false, weekly: true });
  const [privacy, setPrivacy] = useState({ profileVisible: true, showScore: true, allowContact: true });
  const [showPass, setShowPass] = useState(false);
  const [pass, setPass] = useState({ current: "", new_: "", confirm: "" });

  const toggle = (obj: any, setter: any, key: string) => setter({ ...obj, [key]: !obj[key] });

  const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
    <button onClick={onChange} className="relative w-11 h-6 rounded-full transition-all" style={{ background: checked ? "#1D4ED8" : "#D1D5DB" }}>
      <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all" style={{ [isRTL ? "right" : "left"]: checked ? (isRTL ? "2px" : "22px") : "2px" }} />
    </button>
  );

  const sections = [
    { id: "notifications", iconEl: Bell, titleAr: "الإشعارات", titleEn: "Notifications" },
    { id: "privacy", iconEl: Shield, titleAr: "الخصوصية", titleEn: "Privacy" },
    { id: "security", iconEl: Lock, titleAr: "الأمان", titleEn: "Security" },
    { id: "preferences", iconEl: Globe, titleAr: "التفضيلات", titleEn: "Preferences" },
    { id: "danger", iconEl: Trash2, titleAr: "منطقة الخطر", titleEn: "Danger Zone" },
  ];

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "الإعدادات" : "Settings"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "إدارة حسابك وتفضيلاتك" : "Manage your account and preferences"}</p>
      </div>

      <div className="space-y-4">
        {/* Notifications */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Bell size={17} style={{ color: "#1D4ED8" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "الإشعارات" : "Notifications"}</h2>
          </div>
          <div className="space-y-4">
            {[
              { key: "email", labelAr: "إشعارات البريد الإلكتروني", labelEn: "Email Notifications", descAr: "استلم الإشعارات على بريدك", descEn: "Receive notifications in your email" },
              { key: "push", labelAr: "إشعارات الجهاز", labelEn: "Push Notifications", descAr: "إشعارات فورية على الجهاز", descEn: "Instant device notifications" },
              { key: "jobs", labelAr: "وظائف جديدة مطابقة", labelEn: "New Matching Jobs", descAr: "عند العثور على وظائف تناسبك", descEn: "When new jobs match your profile" },
              { key: "insights", labelAr: "رؤى سوق العمل", labelEn: "Market Insights", descAr: "تحديثات اتجاهات السوق الأسبوعية", descEn: "Weekly market trend updates" },
              { key: "weekly", labelAr: "ملخص أسبوعي", labelEn: "Weekly Summary", descAr: "ملخص أسبوعي لنشاطك", descEn: "Weekly activity summary" },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#0A1F44" }}>{lang === "ar" ? item.labelAr : item.labelEn}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{lang === "ar" ? item.descAr : item.descEn}</div>
                </div>
                <ToggleSwitch checked={(notifications as any)[item.key]} onChange={() => toggle(notifications, setNotifications, item.key)} />
              </div>
            ))}
          </div>
          <button onClick={() => toast.success(isRTL ? "تم حفظ إعدادات الإشعارات" : "Notification settings saved")}
            className="mt-5 flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontSize: "0.875rem", fontWeight: 500 }}>
            <Save size={14} /> {isRTL ? "حفظ" : "Save"}
          </button>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Shield size={17} style={{ color: "#7C3AED" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "الخصوصية" : "Privacy"}</h2>
          </div>
          <div className="space-y-4">
            {[
              { key: "profileVisible", labelAr: "ملفي الشخصي مرئي للشركات", labelEn: "Profile visible to companies", descAr: "السماح للشركات برؤية ملفك", descEn: "Allow companies to view your profile" },
              { key: "showScore", labelAr: "إظهار درجة القابلية للتوظيف", labelEn: "Show Employability Score", descAr: "أظهر درجتك للشركات", descEn: "Display your score to employers" },
              { key: "allowContact", labelAr: "السماح بالتواصل المباشر", labelEn: "Allow Direct Contact", descAr: "يمكن للشركات التواصل معك مباشرة", descEn: "Companies can contact you directly" },
            ].map(item => (
              <div key={item.key} className="flex items-center justify-between">
                <div>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#0A1F44" }}>{lang === "ar" ? item.labelAr : item.labelEn}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{lang === "ar" ? item.descAr : item.descEn}</div>
                </div>
                <ToggleSwitch checked={(privacy as any)[item.key]} onChange={() => toggle(privacy, setPrivacy, item.key)} />
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Lock size={17} style={{ color: "#10B981" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "الأمان" : "Security"}</h2>
          </div>
          <div className="space-y-3">
            {[
              { label: isRTL ? "كلمة المرور الحالية" : "Current Password", key: "current" },
              { label: isRTL ? "كلمة المرور الجديدة" : "New Password", key: "new_" },
              { label: isRTL ? "تأكيد كلمة المرور" : "Confirm Password", key: "confirm" },
            ].map(f => (
              <div key={f.key}>
                <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>{f.label}</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} value={(pass as any)[f.key]} onChange={e => setPass(p => ({ ...p, [f.key]: e.target.value }))}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 px-4"
                    style={{ paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
                  {f.key === "current" && (
                    <button onClick={() => setShowPass(!showPass)} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "left" : "right"]: "14px" }}>
                      {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button onClick={() => toast.success(isRTL ? "تم تغيير كلمة المرور" : "Password changed successfully")}
              className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all mt-2" style={{ background: "linear-gradient(135deg,#059669,#10B981)", color: "white", fontSize: "0.875rem", fontWeight: 500 }}>
              <Save size={14} /> {isRTL ? "تغيير كلمة المرور" : "Change Password"}
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Globe size={17} style={{ color: "#F59E0B" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44" }}>{isRTL ? "التفضيلات" : "Preferences"}</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#0A1F44" }}>{isRTL ? "اللغة" : "Language"}</div>
                <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{isRTL ? "لغة واجهة المنصة" : "Platform interface language"}</div>
              </div>
              <button onClick={toggleLang} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.8125rem", color: "#374151" }}>
                <Globe size={14} /> {isRTL ? "English" : "عربي"}
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl p-5 border border-red-100" style={{ boxShadow: "0 4px 16px rgba(239,68,68,0.06)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Trash2 size={17} style={{ color: "#EF4444" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#EF4444" }}>{isRTL ? "منطقة الخطر" : "Danger Zone"}</h2>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.15)" }}>
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#0A1F44" }}>{isRTL ? "حذف الحساب نهائياً" : "Delete Account Permanently"}</div>
                <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{isRTL ? "سيتم حذف جميع بياناتك بشكل دائم ولا يمكن التراجع" : "All your data will be permanently deleted. This cannot be undone."}</div>
              </div>
              <button onClick={() => toast.error(isRTL ? "يرجى التواصل مع الدعم لحذف الحساب" : "Please contact support to delete your account")}
                className="flex-shrink-0 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors" style={{ color: "#EF4444", fontSize: "0.875rem", fontWeight: 600, border: "1px solid rgba(239,68,68,0.3)" }}>
                {isRTL ? "حذف الحساب" : "Delete Account"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
