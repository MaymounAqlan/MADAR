"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle, XCircle, Calendar, Clock, Search, Filter } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

type Status = "pending" | "interview" | "accepted" | "rejected";

const apps = [
  { id: 1, nameAr: "أحمد حسن", nameEn: "Ahmed Hassan", jobAr: "عالم بيانات أول", jobEn: "Senior Data Scientist", date: "2025-06-15", match: 94, status: "pending" as Status, avatar: "AH", color: "#1D4ED8" },
  { id: 2, nameAr: "سارة المطيري", nameEn: "Sara Al-Mutairi", jobAr: "مهندس تعلم آلي", jobEn: "ML Engineer", date: "2025-06-14", match: 91, status: "interview" as Status, avatar: "SM", color: "#7C3AED" },
  { id: 3, nameAr: "محمد خالد", nameEn: "Mohammed Khalid", jobAr: "عالم بيانات أول", jobEn: "Senior Data Scientist", date: "2025-06-13", match: 84, status: "accepted" as Status, avatar: "MK", color: "#0891B2" },
  { id: 4, nameAr: "فاطمة الراشدي", nameEn: "Fatima Al-Rashidi", jobAr: "محلل بيانات", jobEn: "Data Analyst", date: "2025-06-12", match: 78, status: "rejected" as Status, avatar: "FR", color: "#10B981" },
  { id: 5, nameAr: "عمر الزهراني", nameEn: "Omar Al-Zahrani", jobAr: "مهندس بيانات", jobEn: "Data Engineer", date: "2025-06-11", match: 71, status: "pending" as Status, avatar: "OZ", color: "#F59E0B" },
  { id: 6, nameAr: "ريم العتيبي", nameEn: "Reem Al-Otaibi", jobAr: "محلل بيانات", jobEn: "Data Analyst", date: "2025-06-10", match: 88, status: "interview" as Status, avatar: "RO", color: "#EC4899" },
];

const statusCfg: Record<Status, { ar: string; en: string; color: string; bg: string }> = {
  pending: { ar: "قيد المراجعة", en: "Pending Review", color: "#1D4ED8", bg: "rgba(29,78,216,0.1)" },
  interview: { ar: "مقابلة مجدولة", en: "Interview Scheduled", color: "#7C3AED", bg: "rgba(124,58,237,0.1)" },
  accepted: { ar: "مقبول", en: "Accepted", color: "#10B981", bg: "rgba(16,185,129,0.1)" },
  rejected: { ar: "مرفوض", en: "Rejected", color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
};

export default function ApplicationsReviewPage() {
  const { isRTL, lang } = useLanguage();
  const [statuses, setStatuses] = useState<Record<number, Status>>(Object.fromEntries(apps.map(a => [a.id, a.status])));
  const [filter, setFilter] = useState<Status | "all">("all");
  const [q, setQ] = useState("");

  const update = (id: number, status: Status) => {
    setStatuses(p => ({ ...p, [id]: status }));
    const msgs: Record<Status, [string, string]> = {
      accepted: [isRTL ? "تم القبول!" : "Application Accepted!", isRTL ? "تمت إضافة المرشح لقائمة الموافق عليهم" : "Candidate moved to accepted list"],
      rejected: [isRTL ? "تم الرفض" : "Application Rejected", isRTL ? "تم أرشفة الطلب" : "Application archived"],
      interview: [isRTL ? "تم طلب المقابلة!" : "Interview Requested!", isRTL ? "ستُرسَل دعوة تقويم للمرشح" : "Calendar invite sent to candidate"],
      pending: ["", ""],
    };
    const [title, desc] = msgs[status];
    if (status === "accepted" || status === "interview") toast.success(title, { description: desc });
    else if (status === "rejected") toast.error(title, { description: desc });
  };

  const filtered = apps.filter(a => {
    const name = lang === "ar" ? a.nameAr : a.nameEn;
    const job = lang === "ar" ? a.jobAr : a.jobEn;
    return (filter === "all" || statuses[a.id] === filter) && (name.toLowerCase().includes(q.toLowerCase()) || job.toLowerCase().includes(q.toLowerCase()));
  });

  const counts = { all: apps.length, pending: apps.filter(a => statuses[a.id] === "pending").length, interview: apps.filter(a => statuses[a.id] === "interview").length, accepted: apps.filter(a => statuses[a.id] === "accepted").length, rejected: apps.filter(a => statuses[a.id] === "rejected").length };

  return (
    <div className="p-4 md:p-6 max-w-5xl mx-auto">
      <div className="mb-5">
        <h1 style={{ fontWeight: 700, fontSize: "1.5rem", color: "#0A1F44" }}>{isRTL ? "مراجعة الطلبات" : "Application Review"}</h1>
        <p style={{ fontSize: "0.875rem", color: "#6B7280", marginTop: "2px" }}>{isRTL ? "إدارة واتخاذ قرار بشأن طلبات المرشحين" : "Manage and decide on candidate applications"}</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {(["pending", "interview", "accepted", "rejected"] as Status[]).map(s => {
          const cfg = statusCfg[s];
          return (
            <div key={s} onClick={() => setFilter(filter === s ? "all" : s)} className="bg-white rounded-xl p-3 border cursor-pointer hover:shadow-md transition-all"
              style={{ borderColor: filter === s ? cfg.color : "#E5E7EB", boxShadow: filter === s ? `0 0 0 2px ${cfg.color}30` : "0 1px 4px rgba(0,0,0,0.04)" }}>
              <div style={{ fontWeight: 800, fontSize: "1.5rem", color: cfg.color }}>{counts[s]}</div>
              <div style={{ fontSize: "0.75rem", color: "#6B7280" }}>{lang === "ar" ? cfg.ar : cfg.en}</div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? "right" : "left"]: "14px" }} />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder={isRTL ? "ابحث بالاسم أو الوظيفة..." : "Search by name or job..."}
            className="w-full rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            style={{ [isRTL ? "paddingRight" : "paddingLeft"]: "40px", [isRTL ? "paddingLeft" : "paddingRight"]: "14px", paddingTop: "10px", paddingBottom: "10px", fontSize: "0.875rem" }} />
        </div>
      </div>

      {/* Applications */}
      <div className="space-y-3">
        {filtered.map((app, i) => {
          const name = lang === "ar" ? app.nameAr : app.nameEn;
          const job = lang === "ar" ? app.jobAr : app.jobEn;
          const status = statuses[app.id];
          const cfg = statusCfg[status];

          return (
            <motion.div key={app.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <div className="flex items-center gap-4 flex-wrap">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${app.color}18`, border: `2px solid ${app.color}40` }}>
                  <span style={{ fontWeight: 700, fontSize: "0.75rem", color: app.color }}>{app.avatar}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-[150px]">
                  <div style={{ fontWeight: 600, fontSize: "0.9375rem", color: "#0A1F44" }}>{name}</div>
                  <div style={{ fontSize: "0.8rem", color: "#6B7280" }}>{job} · <Clock size={11} className="inline me-1" />{app.date}</div>
                </div>

                {/* Match */}
                <div className="text-center flex-shrink-0">
                  <div style={{ fontWeight: 700, fontSize: "1.1rem", color: app.match >= 85 ? "#10B981" : app.match >= 70 ? "#F59E0B" : "#EF4444" }}>{app.match}%</div>
                  <div style={{ fontSize: "0.65rem", color: "#9CA3AF" }}>{isRTL ? "تطابق" : "Match"}</div>
                </div>

                {/* Status badge */}
                <span className="px-2.5 py-1 rounded-full flex-shrink-0" style={{ background: cfg.bg, color: cfg.color, fontSize: "0.75rem", fontWeight: 600 }}>
                  {lang === "ar" ? cfg.ar : cfg.en}
                </span>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button onClick={() => update(app.id, "accepted")} disabled={status === "accepted"}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all hover:opacity-90"
                    style={{ background: status === "accepted" ? "rgba(16,185,129,0.1)" : "linear-gradient(135deg,#059669,#10B981)", color: status === "accepted" ? "#10B981" : "white", fontSize: "0.8rem", fontWeight: 500 }}>
                    <CheckCircle size={13} /> {isRTL ? "قبول" : "Accept"}
                  </button>
                  <button onClick={() => update(app.id, "interview")} disabled={status === "interview" || status === "accepted"}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all hover:opacity-90"
                    style={{ background: status === "interview" ? "rgba(29,78,216,0.1)" : "rgba(29,78,216,0.85)", color: status === "interview" ? "#1D4ED8" : "white", fontSize: "0.8rem", fontWeight: 500 }}>
                    <Calendar size={13} /> {isRTL ? "مقابلة" : "Interview"}
                  </button>
                  <button onClick={() => update(app.id, "rejected")} disabled={status === "rejected"}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
                    style={{ color: "#EF4444", fontSize: "0.8rem", fontWeight: 500 }}>
                    <XCircle size={13} /> {isRTL ? "رفض" : "Reject"}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
