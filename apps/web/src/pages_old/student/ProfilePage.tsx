"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { User, Mail, Phone, MapPin, GraduationCap, Edit2, Save, X, Plus, Star, Briefcase, Award, Github, Linkedin, Globe } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const skills = ["Python", "Machine Learning", "SQL", "Data Visualization", "TensorFlow", "Statistics", "NumPy", "Pandas", "Scikit-learn", "Deep Learning"];
const projects = [
  { titleAr: "نظام توصية بالوظائف بالذكاء الاصطناعي", titleEn: "AI Job Recommendation System", descAr: "بنيت نموذج تعلم آلي يطابق الطلاب بالوظائف بدقة 92%", descEn: "Built an ML model matching students to jobs with 92% accuracy", tech: ["Python", "TensorFlow", "Flask"], year: "2024" },
  { titleAr: "لوحة تحليل بيانات كوفيد-19", titleEn: "COVID-19 Data Analysis Dashboard", descAr: "لوحة تفاعلية تحلل بيانات الجائحة وتوقع الاتجاهات", descEn: "Interactive dashboard analyzing pandemic data and predicting trends", tech: ["Python", "Plotly", "Pandas"], year: "2023" },
  { titleAr: "روبوت دردشة NLP للدعم الطلابي", titleEn: "NLP Chatbot for Student Support", descAr: "روبوت محادثة يفهم اللغة العربية والإنجليزية لمساعدة الطلاب", descEn: "Bilingual chatbot for student support using BERT", tech: ["BERT", "FastAPI", "React"], year: "2024" },
];
const certs = [
  { nameAr: "شهادة AWS المهندس السحابي المتخصص", nameEn: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024", color: "#F59E0B" },
  { nameAr: "Google Analytics المعتمد", nameEn: "Google Analytics Certified", issuer: "Google", year: "2023", color: "#10B981" },
  { nameAr: "دورة التعلم الآلي — Andrew Ng", nameEn: "Machine Learning Specialization", issuer: "Coursera / Stanford", year: "2023", color: "#1D4ED8" },
];

export default function StudentProfilePage() {
  const { isRTL, lang } = useLanguage();
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState<"info" | "projects" | "certs">("info");
  const [name, setName] = useState(isRTL ? "أحمد حسن العنزي" : "Ahmed Hassan Al-Anzi");
  const [bio, setBio] = useState(isRTL ? "طالب دكتوراه في علوم البيانات والذكاء الاصطناعي. شغوف بتطبيق تقنيات ML لحل المشكلات الواقعية في سوق العمل السعودي." : "Data Science & AI student passionate about applying ML to solve real problems in the Saudi job market.");

  const handleSave = () => {
    setEditing(false);
    toast.success(isRTL ? "تم حفظ الملف الشخصي بنجاح" : "Profile saved successfully");
  };

  const tabs = [
    { id: "info" as const, ar: "المعلومات الشخصية", en: "Personal Info" },
    { id: "projects" as const, ar: "المشاريع", en: "Projects" },
    { id: "certs" as const, ar: "الشهادات", en: "Certifications" },
  ];

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 mb-5" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <div className="h-28 relative" style={{ background: "linear-gradient(135deg,#0A1F44 0%,#1D4ED8 60%,#7C3AED 100%)" }}>
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.2) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        </div>
        <div className="px-6 pb-6">
          <div className="flex items-end justify-between -mt-12 mb-5 flex-wrap gap-3">
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center border-4 border-white"
              style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" }}>
              <span style={{ fontWeight: 800, fontSize: "1.5rem", color: "white" }}>AH</span>
            </div>
            <div className="flex gap-2 mt-2">
              {!editing ? (
                <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.875rem", color: "#374151" }}>
                  <Edit2 size={14} /> {isRTL ? "تعديل الملف" : "Edit Profile"}
                </button>
              ) : (
                <>
                  <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all" style={{ background: "linear-gradient(135deg,#0A1F44,#1D4ED8)", color: "white", fontSize: "0.875rem" }}>
                    <Save size={14} /> {isRTL ? "حفظ" : "Save"}
                  </button>
                  <button onClick={() => setEditing(false)} className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors" style={{ color: "#374151" }}>
                    <X size={14} />
                  </button>
                </>
              )}
            </div>
          </div>

          {editing ? (
            <div className="space-y-3 mb-4">
              <input value={name} onChange={e => setName(e.target.value)} className="w-full rounded-xl border border-blue-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500" style={{ fontSize: "1.2rem", fontWeight: 700, color: "#0A1F44" }} />
              <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} className="w-full rounded-xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" style={{ fontSize: "0.875rem", color: "#374151" }} />
            </div>
          ) : (
            <>
              <h1 style={{ fontWeight: 700, fontSize: "1.4rem", color: "#0A1F44", marginBottom: "4px" }}>{name}</h1>
              <p style={{ fontSize: "0.9375rem", color: "#6B7280", lineHeight: 1.6, marginBottom: "16px" }}>{bio}</p>
            </>
          )}

          <div className="flex flex-wrap gap-4 mb-4">
            {[
              { icon: Mail, text: "ahmed.hassan@ku.edu.sa" },
              { icon: Phone, text: "+966 50 123 4567" },
              { icon: MapPin, text: isRTL ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia" },
              { icon: GraduationCap, text: isRTL ? "جامعة الملك عبدالعزيز • علوم الحاسب" : "King Abdulaziz University • CS" },
            ].map(i => (
              <div key={i.text} className="flex items-center gap-1.5 text-gray-500" style={{ fontSize: "0.8125rem" }}>
                <i.icon size={13} /> <span>{i.text}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            {[{ icon: Github, label: "GitHub" }, { icon: Linkedin, label: "LinkedIn" }, { icon: Globe, label: isRTL ? "الموقع الشخصي" : "Portfolio" }].map(s => (
              <button key={s.label} onClick={() => toast.info(isRTL ? `جاري فتح ${s.label}...` : `Opening ${s.label}...`)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors" style={{ fontSize: "0.8rem", color: "#374151" }}>
                <s.icon size={13} /> {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 p-1 bg-gray-100 rounded-xl w-fit">
        {tabs.map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className="px-4 py-2 rounded-lg transition-all"
            style={{ background: activeTab === tab.id ? "white" : "transparent", color: activeTab === tab.id ? "#0A1F44" : "#6B7280", fontWeight: activeTab === tab.id ? 600 : 400, fontSize: "0.8125rem", boxShadow: activeTab === tab.id ? "0 1px 4px rgba(0,0,0,0.08)" : "none" }}>
            {lang === "ar" ? tab.ar : tab.en}
          </button>
        ))}
      </div>

      {/* Info Tab */}
      {activeTab === "info" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "16px" }}>{isRTL ? "المهارات التقنية" : "Technical Skills"}</div>
            <div className="flex flex-wrap gap-2">
              {skills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-full" style={{ background: "rgba(29,78,216,0.08)", color: "#1D4ED8", fontSize: "0.8rem", fontWeight: 500, border: "1px solid rgba(29,78,216,0.2)" }}>
                  {s}
                </span>
              ))}
              {editing && (
                <button className="px-3 py-1.5 rounded-full border-2 border-dashed border-gray-300 flex items-center gap-1 hover:border-blue-300 transition-colors" style={{ color: "#9CA3AF", fontSize: "0.8rem" }}>
                  <Plus size={12} /> {isRTL ? "إضافة" : "Add"}
                </button>
              )}
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "16px" }}>{isRTL ? "المعلومات الأكاديمية" : "Academic Info"}</div>
            <div className="space-y-3">
              {[
                { label: isRTL ? "الجامعة" : "University", value: isRTL ? "جامعة الملك عبدالعزيز" : "King Abdulaziz University" },
                { label: isRTL ? "التخصص" : "Major", value: isRTL ? "علوم الحاسب والذكاء الاصطناعي" : "CS & AI" },
                { label: isRTL ? "المعدل التراكمي" : "GPA", value: "3.8 / 4.0" },
                { label: isRTL ? "سنة التخرج المتوقعة" : "Expected Graduation", value: "2025" },
              ].map(row => (
                <div key={row.label} className="flex justify-between py-2 border-b border-gray-50">
                  <span style={{ fontSize: "0.8125rem", color: "#6B7280" }}>{row.label}</span>
                  <span style={{ fontSize: "0.8125rem", color: "#0A1F44", fontWeight: 500 }}>{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Projects Tab */}
      {activeTab === "projects" && (
        <div className="space-y-4">
          {projects.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-shadow" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div className="flex-1">
                  <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0A1F44", marginBottom: "6px" }}>{lang === "ar" ? p.titleAr : p.titleEn}</div>
                  <p style={{ fontSize: "0.875rem", color: "#6B7280", lineHeight: 1.6, marginBottom: "12px" }}>{lang === "ar" ? p.descAr : p.descEn}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tech.map(t => <span key={t} className="px-2 py-0.5 rounded-full" style={{ background: "#F3F4F6", color: "#374151", fontSize: "0.75rem" }}>{t}</span>)}
                  </div>
                </div>
                <span style={{ fontSize: "0.8rem", color: "#9CA3AF", whiteSpace: "nowrap" }}>{p.year}</span>
              </div>
            </motion.div>
          ))}
          <button onClick={() => toast.info(isRTL ? "جاري فتح نموذج إضافة مشروع..." : "Opening project form...")}
            className="w-full py-3 rounded-xl border-2 border-dashed border-gray-300 hover:border-blue-300 flex items-center justify-center gap-2 transition-colors"
            style={{ color: "#6B7280", fontSize: "0.875rem" }}>
            <Plus size={16} /> {isRTL ? "إضافة مشروع جديد" : "Add New Project"}
          </button>
        </div>
      )}

      {/* Certs Tab */}
      {activeTab === "certs" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certs.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3 }} className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${c.color}15` }}>
                  <Award size={20} style={{ color: c.color }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }}>{lang === "ar" ? c.nameAr : c.nameEn}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{c.issuer}</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-1 rounded-lg" style={{ background: `${c.color}12`, color: c.color, fontSize: "0.75rem", fontWeight: 600 }}>{isRTL ? "معتمد" : "Certified"}</span>
                <span style={{ fontSize: "0.8rem", color: "#9CA3AF" }}>{c.year}</span>
              </div>
            </motion.div>
          ))}
          <button onClick={() => toast.info(isRTL ? "جاري فتح نموذج إضافة شهادة..." : "Opening certificate form...")}
            className="bg-white rounded-2xl p-5 border-2 border-dashed border-gray-300 hover:border-blue-300 flex items-center justify-center gap-2 transition-colors"
            style={{ color: "#6B7280", fontSize: "0.875rem" }}>
            <Plus size={16} /> {isRTL ? "إضافة شهادة جديدة" : "Add New Certificate"}
          </button>
        </div>
      )}
    </div>
  );
}
