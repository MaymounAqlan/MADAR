"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search, UserCheck, UserX, Lock, Unlock, MoreHorizontal,
  GraduationCap, Building2, BookOpen, ShieldAlert,
  Download, UserPlus, Eye,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "../../i18n/LanguageContext";

const B   = { teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", navy: "#0F2347", silver: "#94A3B8" };

type Role = "student" | "company" | "university" | "admin";
type Status = "active" | "suspended" | "pending";

const users = [
  { id: 1, nameAr: "أحمد حسن العنزي",        nameEn: "Ahmed Hassan Al-Anzi",      email: "ahmed@ku.edu.sa",           role: "student"    as Role, status: "active"    as Status, joined: "2025-01-15", lastActive: "2025-06-26", country: "🇸🇦" },
  { id: 2, nameAr: "سارة المطيري (HR)",       nameEn: "Sara Al-Mutairi (HR)",      email: "sara@aramco.com",           role: "company"    as Role, status: "active"    as Status, joined: "2024-11-20", lastActive: "2025-06-25", country: "🇸🇦" },
  { id: 3, nameAr: "د. محمد العتيبي",        nameEn: "Dr. Mohammed Al-Otaibi",    email: "m.otaibi@kau.edu.sa",       role: "university" as Role, status: "active"    as Status, joined: "2024-09-01", lastActive: "2025-06-24", country: "🇸🇦" },
  { id: 4, nameAr: "فاطمة الراشدي",          nameEn: "Fatima Al-Rashidi",         email: "fatima@student.uqu.edu.sa", role: "student"    as Role, status: "suspended" as Status, joined: "2025-03-10", lastActive: "2025-05-12", country: "🇸🇦" },
  { id: 5, nameAr: "عمر الزهراني",           nameEn: "Omar Al-Zahrani",           email: "omar@gmail.com",            role: "student"    as Role, status: "pending"   as Status, joined: "2025-06-20", lastActive: "2025-06-20", country: "🇸🇦" },
  { id: 6, nameAr: "ريم العتيبي",            nameEn: "Reem Al-Otaibi",            email: "reem@psau.edu.sa",          role: "student"    as Role, status: "active"    as Status, joined: "2025-04-18", lastActive: "2025-06-25", country: "🇸🇦" },
  { id: 7, nameAr: "مسؤول النظام الرئيسي",   nameEn: "System Administrator",      email: "admin@madar.ai",            role: "admin"      as Role, status: "active"    as Status, joined: "2024-01-01", lastActive: "2025-06-26", country: "🌐" },
];

const roleIcon: Record<Role, React.ElementType> = { student: GraduationCap, company: Building2, university: BookOpen, admin: ShieldAlert };
const roleColor: Record<Role, string>           = { student: B.teal, company: B.purple, university: B.green, admin: "#EF4444" };
const roleLabelAr: Record<Role, string>         = { student: "طالب", company: "شركة", university: "جامعة", admin: "مسؤول" };
const roleLabelEn: Record<Role, string>         = { student: "Student", company: "Company", university: "University", admin: "Admin" };
const statusCfg: Record<Status, { ar: string; en: string; color: string; bg: string; dot: string }> = {
  active:    { ar: "نشط",     en: "Active",    color: B.green,   bg: "rgba(15,168,120,0.12)",  dot: B.green   },
  suspended: { ar: "موقوف",   en: "Suspended", color: "#EF4444", bg: "rgba(239,68,68,0.12)",   dot: "#EF4444" },
  pending:   { ar: "معلق",    en: "Pending",   color: "#F59E0B", bg: "rgba(245,158,11,0.12)",  dot: "#F59E0B" },
};

export default function UsersManagementPage() {
  const { isRTL, lang } = useLanguage();
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState<Role | "all">("all");
  const [statuses, setStatuses] = useState<Record<number, Status>>(Object.fromEntries(users.map(u => [u.id, u.status])));

  const filtered = users.filter(u => {
    const name = lang === "ar" ? u.nameAr : u.nameEn;
    const matchQ = name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase());
    const matchR = roleFilter === "all" || u.role === roleFilter;
    return matchQ && matchR;
  });

  const toggleStatus = (id: number) => {
    setStatuses(p => {
      const next = p[id] === "suspended" ? "active" : "suspended";
      toast.success(next === "active"
        ? (isRTL ? "تم تفعيل الحساب ✓" : "Account Activated ✓")
        : (isRTL ? "تم تعليق الحساب" : "Account Suspended"),
        { description: isRTL ? "تم تحديث حالة المستخدم" : "User status updated" });
      return { ...p, [id]: next };
    });
  };

  const counts = {
    all: users.length,
    student: users.filter(u => u.role === "student").length,
    company: users.filter(u => u.role === "company").length,
    university: users.filter(u => u.role === "university").length,
    admin: users.filter(u => u.role === "admin").length,
  };

  return (
    <div className="p-5 md:p-7 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-6 flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 800, fontSize: "1.6rem", color: "var(--foreground)", letterSpacing: "-0.03em", marginBottom: "4px" }}>
            {lang === "ar" ? "إدارة المستخدمين" : "Users Management"}
          </h1>
          <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
            {lang === "ar" ? `${users.length} مستخدم مسجل · ${users.filter(u => statuses[u.id] === "active").length} نشط` : `${users.length} registered · ${users.filter(u => statuses[u.id] === "active").length} active`}
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => toast.info(isRTL ? "جاري التصدير..." : "Exporting...")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
            style={{ fontSize: "0.875rem", color: "var(--foreground)", borderColor: "var(--border)" }}>
            <Download size={14} /> {lang === "ar" ? "تصدير" : "Export"}
          </button>
          <button onClick={() => toast.info(isRTL ? "جاري فتح نموذج إضافة مستخدم..." : "Opening user form...")}
            className="flex items-center gap-2 px-4 py-2 rounded-xl hover:opacity-90 transition-all cursor-pointer"
            style={{ background: `linear-gradient(135deg, ${B.navy}, ${B.teal})`, color: "white", fontSize: "0.875rem", fontWeight: 600 }}>
            <UserPlus size={14} /> {lang === "ar" ? "إضافة مستخدم" : "Add User"}
          </button>
        </div>
      </div>

      {/* Role Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {([
          { id: "all",        ar: "الكل",     en: "All",          count: counts.all },
          { id: "student",    ar: "طلاب",     en: "Students",     count: counts.student },
          { id: "company",    ar: "شركات",    en: "Companies",    count: counts.company },
          { id: "university", ar: "جامعات",   en: "Universities", count: counts.university },
          { id: "admin",      ar: "مسؤولون",  en: "Admins",       count: counts.admin },
        ] as const).map(f => {
          const active = roleFilter === f.id;
          const color = f.id === "all" ? B.teal : roleColor[f.id as Role] || B.teal;
          return (
            <button key={f.id} onClick={() => setRoleFilter(f.id as any)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer"
              style={{
                background: active ? `${color}18` : "var(--card)",
                border: `1px solid ${active ? color + "40" : "var(--border)"}`,
                color: active ? color : "var(--muted-foreground)",
                fontWeight: active ? 600 : 400,
                fontSize: "0.8125rem",
              }}>
              {lang === "ar" ? f.ar : f.en}
              <span className="px-1.5 py-0.5 rounded-full" style={{ background: active ? `${color}20` : "var(--muted)", fontSize: "0.65rem", fontWeight: 700, color: active ? color : "var(--muted-foreground)" }}>
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <Search size={15} className="absolute top-1/2 -translate-y-1/2" style={{ [isRTL ? "right" : "left"]: "14px", color: "var(--muted-foreground)" }} />
        <input value={q} onChange={e => setQ(e.target.value)}
          placeholder={lang === "ar" ? "ابحث بالاسم أو البريد الإلكتروني..." : "Search by name or email..."}
          className="w-full rounded-xl focus:outline-none transition-all"
          style={{
            [isRTL ? "paddingRight" : "paddingLeft"]: "42px",
            [isRTL ? "paddingLeft" : "paddingRight"]: "16px",
            paddingTop: "11px", paddingBottom: "11px", fontSize: "0.875rem",
            background: "var(--card)", border: "1px solid var(--border)", color: "var(--foreground)",
          }}
          onFocus={e => (e.target.style.borderColor = `${B.teal}50`)}
          onBlur={e => (e.target.style.borderColor = "var(--border)")}
        />
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "0 4px 12px rgba(15,35,71,0.02)" }}>
        {/* Head */}
        <div className="grid gap-4 px-5 py-3" style={{ gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr auto", borderBottom: "1px solid var(--border)", background: "var(--muted)", opacity: 0.9 }}>
          {[lang === "ar" ? "المستخدم" : "User", lang === "ar" ? "الدور" : "Role", lang === "ar" ? "الحالة" : "Status", lang === "ar" ? "الانضمام" : "Joined", lang === "ar" ? "آخر نشاط" : "Last Active", ""].map(h => (
            <div key={h} style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.07em" }}>{h}</div>
          ))}
        </div>

        {/* Rows */}
        <AnimatePresence>
          {filtered.map((u, i) => {
            const RoleIcon = roleIcon[u.role];
            const rColor = roleColor[u.role];
            const status = statuses[u.id];
            const sCfg = statusCfg[status];
            return (
              <motion.div key={u.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: i * 0.04 }}
                className="grid gap-4 px-5 py-4 items-center hover:bg-black/[0.02] dark:hover:bg-white/[0.025] transition-colors"
                style={{ gridTemplateColumns: "2fr 1.5fr 1fr 1fr 1fr auto", borderBottom: "1px solid var(--border)" }}>

                {/* User */}
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${rColor}18`, border: `1px solid ${rColor}30` }}>
                      <span style={{ fontWeight: 700, fontSize: "0.7rem", color: rColor }}>{u.nameEn.split(" ").map(w => w[0]).slice(0, 2).join("")}</span>
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 text-xs">{u.country}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "var(--foreground)" }}>{lang === "ar" ? u.nameAr : u.nameEn}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{u.email}</div>
                  </div>
                </div>

                {/* Role */}
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: `${rColor}15` }}>
                    <RoleIcon size={12} style={{ color: rColor }} />
                  </div>
                  <span style={{ fontSize: "0.8125rem", color: rColor, fontWeight: 500 }}>{lang === "ar" ? roleLabelAr[u.role] : roleLabelEn[u.role]}</span>
                </div>

                {/* Status */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg w-fit"
                  style={{ background: sCfg.bg }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: sCfg.dot }} />
                  <span style={{ fontSize: "0.7rem", color: sCfg.color, fontWeight: 600 }}>{lang === "ar" ? sCfg.ar : sCfg.en}</span>
                </div>

                <div style={{ fontSize: "0.8125rem", color: "var(--muted-foreground)" }}>{u.joined}</div>
                <div style={{ fontSize: "0.8125rem", color: "var(--muted-foreground)" }}>{u.lastActive}</div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <button onClick={() => toast.info(isRTL ? "جاري فتح ملف المستخدم..." : "Opening profile...")}
                    className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 cursor-pointer" title="View">
                    <Eye size={14} style={{ color: B.teal }} />
                  </button>
                  <button onClick={() => toggleStatus(u.id)}
                    className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 cursor-pointer"
                    title={status === "suspended" ? "Activate" : "Suspend"}>
                    {status === "suspended"
                      ? <Unlock size={14} style={{ color: B.green }} />
                      : <Lock size={14} style={{ color: "#F59E0B" }} />}
                  </button>
                  <button onClick={() => toast.info(isRTL ? "المزيد من الخيارات..." : "More options...")}
                    className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 cursor-pointer">
                    <MoreHorizontal size={14} style={{ color: "var(--muted-foreground)" }} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <UserX size={32} className="mx-auto mb-3" style={{ color: "var(--muted-foreground)", opacity: 0.5 }} />
            <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
              {lang === "ar" ? "لا توجد نتائج" : "No results found"}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 px-1">
        <span style={{ fontSize: "0.8125rem", color: "var(--muted-foreground)" }}>
          {lang === "ar" ? `عرض ${filtered.length} من ${users.length} مستخدم` : `Showing ${filtered.length} of ${users.length} users`}
        </span>
        <div className="flex gap-2">
          {[lang === "ar" ? "السابق" : "Previous", lang === "ar" ? "التالي" : "Next"].map(label => (
            <button key={label} className="px-3 py-1.5 rounded-lg border hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
              style={{ fontSize: "0.8125rem", color: "var(--muted-foreground)", borderColor: "var(--border)" }}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
