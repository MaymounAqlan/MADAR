"use client";
import Link from 'next/link';
import { useState } from "react";
import { GraduationCap, Bell, Users, Save, CreditCard, Link as LinkIcon } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
  <button onClick={onChange} className="relative w-11 h-6 rounded-full transition-all" style={{ background: checked ? "#7C3AED" : "#D1D5DB" }}>
    <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all" style={{ left: checked ? "22px" : "2px" }} />
  </button>
);

export default function UniversitySettingsPage() {
  const { isRTL, lang } = useLanguage();
  const [notifs, setNotifs] = useState({ newJobs: true, applications: true, reports: false, alerts: true });
  const toggle = (k: string) => setNotifs(p => ({ ...p, [k]: !(p as any)[k] }));

  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#111827" }}>{isRTL ? "إعدادات الجامعة" : "University Settings"}</h1>
      </div>
      <div className="space-y-4">
        {/* University Profile */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <GraduationCap size={17} style={{ color: "#7C3AED" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#111827" }}>{isRTL ? "ملف الجامعة" : "University Profile"}</h2>
          </div>
          <div className="space-y-3">
            {[{ labelAr: "اسم الجامعة", labelEn: "University Name", val: isRTL ? "جامعة الملك سعود" : "King Saud University" },
              { labelAr: "الموقع الإلكتروني", labelEn: "Website", val: "www.ksu.edu.sa" },
              { labelAr: "النوع", labelEn: "Type", val: isRTL ? "جامعة حكومية" : "Public University" },
            ].map(f => (
              <div key={f.labelEn}>
                <label style={{ fontSize: "0.875rem", fontWeight: 600, color: "#374151", display: "block", marginBottom: "5px" }}>{lang === "ar" ? f.labelAr : f.labelEn}</label>
                <input defaultValue={f.val} className="w-full rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-purple-500 px-4" style={{ paddingTop: "10px", paddingBottom: "10px", fontSize: "0.9rem" }} />
              </div>
            ))}
            <button onClick={() => toast.success(isRTL ? "تم حفظ ملف الجامعة" : "University profile saved")} className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all mt-4" style={{ background: "linear-gradient(135deg,#7C3AED,#8B5CF6)", color: "white", fontSize: "0.875rem", fontWeight: 500 }}>
              <Save size={14} /> {isRTL ? "حفظ" : "Save Changes"}
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Bell size={17} style={{ color: "#EC4899" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#111827" }}>{isRTL ? "الإشعارات" : "Notifications"}</h2>
          </div>
          <div className="space-y-4">
            {[
              { key: "newJobs", ar: "فرص وظيفية جديدة", en: "New Job Opportunities", descAr: "عند توفر فرص لطلابك", descEn: "When jobs are available for students" },
              { key: "applications", ar: "حالة طلبات التوظيف", en: "Application Status", descAr: "تحديثات على طلبات خريجيك", descEn: "Updates on graduate applications" },
              { key: "reports", ar: "تقارير توظيف أسبوعية", en: "Weekly Employment Reports", descAr: "تقارير مفصلة عن توظيف الطلاب", descEn: "Detailed reports on student hiring" },
              { key: "alerts", ar: "تنبيهات النظام", en: "System Alerts", descAr: "تحديثات وإعلانات منصة مدار", descEn: "Updates and announcements from MADAR" },
            ].map(n => (
              <div key={n.key} className="flex items-center justify-between">
                <div>
                  <div style={{ fontWeight: 500, fontSize: "0.9rem", color: "#111827" }}>{lang === "ar" ? n.ar : n.en}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{lang === "ar" ? n.descAr : n.descEn}</div>
                </div>
                <ToggleSwitch checked={(notifs as any)[n.key]} onChange={() => toggle(n.key)} />
              </div>
            ))}
          </div>
        </div>

        {/* Integration */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <LinkIcon size={17} style={{ color: "#3B82F6" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#111827" }}>{isRTL ? "الربط مع نظام الجامعة" : "LMS & SIS Integration"}</h2>
          </div>
          <div className="p-4 rounded-xl mb-4" style={{ background: "rgba(243,244,246,0.5)", border: "1px dashed #D1D5DB" }}>
            <div className="flex items-center justify-between">
              <div>
                <div style={{ fontWeight: 500, fontSize: "0.9375rem", color: "#1F2937" }}>Blackboard / Canvas API</div>
                <div style={{ fontSize: "0.8125rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "غير متصل حالياً" : "Not connected currently"}</div>
              </div>
              <button onClick={() => toast.info(isRTL ? "جاري فتح إعدادات الربط..." : "Opening integration settings...")} className="px-4 py-1.5 rounded-lg border border-gray-300 hover:bg-white transition-colors" style={{ fontSize: "0.8125rem", color: "#374151", fontWeight: 600 }}>
                {isRTL ? "إعداد الربط" : "Setup Integration"}
              </button>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
          <div className="flex items-center gap-2 mb-4">
            <Users size={17} style={{ color: "#10B981" }} />
            <h2 style={{ fontWeight: 600, fontSize: "1rem", color: "#111827" }}>{isRTL ? "الفريق والصلاحيات" : "Team & Permissions"}</h2>
          </div>
          <div className="space-y-3">
            {[
              { name: isRTL ? "د. أحمد العتيبي" : "Dr. Ahmed Alotaibi", role: isRTL ? "عميد شؤون الطلاب" : "Dean of Students", status: "admin" },
              { name: isRTL ? "نورة السالم" : "Noura Al-Salem", role: isRTL ? "منسقة تدريب" : "Training Coordinator", status: "member" },
            ].map(m => (
              <div key={m.name} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "#F9FAFB" }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(124,58,237,0.1)" }}>
                    <span style={{ fontWeight: 700, fontSize: "0.7rem", color: "#7C3AED" }}>{m.name[0]}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "#111827" }}>{m.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "#6B7280" }}>{m.role}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full" style={{ background: m.status === "admin" ? "rgba(16,185,129,0.1)" : "rgba(107,114,128,0.1)", color: m.status === "admin" ? "#10B981" : "#6B7280", fontSize: "0.7rem", fontWeight: 600 }}>
                  {m.status === "admin" ? (isRTL ? "مسؤول" : "Admin") : (isRTL ? "عضو" : "Member")}
                </span>
              </div>
            ))}
            <button onClick={() => toast.info(isRTL ? "جاري إرسال الدعوة..." : "Sending invitation...")} className="w-full py-2.5 rounded-xl border-2 border-dashed border-gray-300 hover:border-purple-400 transition-colors" style={{ fontSize: "0.875rem", color: "#6B7280" }}>
              + {isRTL ? "دعوة منسق جديد" : "Invite New Coordinator"}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
