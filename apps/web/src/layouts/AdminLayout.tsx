"use client";
import Link from 'next/link';
import { useState } from "react";
import { useNavigate, useLocation } from '@/hooks/useRouterHooks';

;
import {
  LayoutDashboard, Users, Eye, Zap, Menu, Globe, LogOut,
  ShieldCheck, Settings, Bell, ChevronRight, Activity, Sun, Moon,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useTheme } from "../theme/ThemeContext";
import { MadarLogo } from "../components/MadarLogo";
import { Toaster } from "../components/ui/sonner";

// ── Brand ────────────────────────────────────────────────────────────────────
const B = { navy: "#0F2347", teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", silver: "#94A3B8" };

const navItems = [
  { path: "/admin",            id: "dashboard",  ar: "لوحة التحكم",               en: "Dashboard",      icon: LayoutDashboard, color: B.teal   },
  { path: "/admin/users",      id: "users",      ar: "إدارة المستخدمين",          en: "Users",          icon: Users,           color: B.purple },
  { path: "/admin/monitoring", id: "monitoring", ar: "مراقبة النظام",              en: "Monitoring",     icon: Eye,             color: B.green  },
  { path: "/admin/ai",         id: "ai",         ar: "إدارة الذكاء الاصطناعي",    en: "AI Management",  icon: Zap,             color: B.teal   },
  { path: "/admin/settings",   id: "settings",   ar: "إعدادات المنصة",            en: "Platform Settings", icon: Settings,     color: B.silver },
];

function NavItem({ item, active, onClick, isRTL, lang }: any) {
  const Icon = item.icon;
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ x: isRTL ? -4 : 4 }}
      transition={{ duration: 0.15 }}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-1 transition-all text-left rtl:text-right relative overflow-hidden cursor-pointer"
      style={{
        background: active ? `linear-gradient(90deg, ${item.color}20, ${item.color}08)` : "transparent",
        color: active ? item.color : "var(--muted-foreground)",
        borderLeft: active && !isRTL ? `2px solid ${item.color}` : `2px solid transparent`,
        borderRight: active && isRTL ? `2px solid ${item.color}` : `2px solid transparent`,
      }}
    >
      {active && (
        <motion.div
          layoutId="admin-active"
          className="absolute inset-0 rounded-xl"
          style={{ background: `linear-gradient(90deg, ${item.color}12, transparent)` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <div className="relative w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
        style={{ background: active ? `${item.color}20` : "rgba(148,163,184,0.06)" }}>
        <Icon size={16} style={{ color: active ? item.color : "var(--muted-foreground)" }} />
      </div>
      <span className="relative" style={{ fontSize: "0.875rem", fontWeight: active ? 600 : 400 }}>
        {lang === "ar" ? item.ar : item.en}
      </span>
      {active && <ChevronRight size={14} className="ms-auto relative" style={{ color: item.color, opacity: 0.6 }} />}
    </motion.button>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isRTL, lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifCount] = useState(3);

  const isActive = (path: string) =>
    path === "/admin"
      ? location.pathname === "/admin"
      : location.pathname.startsWith(path);

  const activeItem = navItems.find(n => isActive(n.path));

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="min-h-screen flex transition-colors duration-300"
      style={{ fontFamily: isRTL ? "'Cairo', sans-serif" : "'Inter', sans-serif", background: "var(--background)" }}
    >
      <Toaster position="top-right" richColors />

      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-20 lg:hidden"
              style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
              onClick={() => setSidebarOpen(false)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            />
            <motion.aside
              initial={{ x: isRTL ? 280 : -280 }} animate={{ x: 0 }} exit={{ x: isRTL ? 280 : -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="fixed top-0 z-30 h-full flex flex-col overflow-hidden"
              style={{
                width: "260px",
                [isRTL ? "right" : "left"]: 0,
                background: "var(--card)",
                borderRight: isRTL ? "none" : `1px solid var(--border)`,
                borderLeft: isRTL ? `1px solid var(--border)` : "none",
                boxShadow: theme === "light" ? "0 4px 20px rgba(15,35,71,0.05)" : "none",
              }}
            >
              {/* Subtle top glow */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${B.teal}60, transparent)` }} />

              {/* Logo */}
              <div className="px-5 py-5 border-b" style={{ borderColor: "var(--border)" }}>
                <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                  <MadarLogo size={38} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "0.875rem", color: "var(--foreground)", letterSpacing: "-0.01em" }}>
                      {lang === "ar" ? "لوحة الإدارة" : "Admin Panel"}
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: B.green }} />
                      <span style={{ fontSize: "0.65rem", color: B.teal, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        {lang === "ar" ? "نشط" : "LIVE"}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Admin Role Badge */}
              <div className="mx-4 mt-4 mb-1 px-3 py-2.5 rounded-xl flex items-center gap-2.5" style={{ background: "rgba(0,180,216,0.08)", border: `1px solid ${B.teal}25` }}>
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `linear-gradient(135deg, ${B.teal}, ${B.purple})` }}>
                  <ShieldCheck size={14} className="text-white" />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.8.rem", color: "var(--foreground)" }}>{lang === "ar" ? "مسؤول النظام" : "System Admin"}</div>
                  <div style={{ fontSize: "0.65rem", color: B.teal }}>admin@madar.ai</div>
                </div>
              </div>

              {/* Nav Items */}
              <div className="flex-1 overflow-y-auto px-3 py-3">
                <div style={{ fontSize: "0.6rem", fontWeight: 700, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "10px", paddingLeft: isRTL ? 0 : "10px", paddingRight: isRTL ? "10px" : 0 }}>
                  {lang === "ar" ? "التنقل" : "NAVIGATION"}
                </div>
                {navItems.map(item => (
                  <NavItem
                    key={item.id}
                    item={item}
                    active={isActive(item.path)}
                    onClick={() => { navigate(item.path); if (window.innerWidth < 1024) setSidebarOpen(false); }}
                    isRTL={isRTL}
                    lang={lang}
                  />
                ))}
              </div>

              {/* Stats strip */}
              <div className="mx-3 mb-3 p-3 rounded-xl" style={{ background: "rgba(0,180,216,0.04)", border: `1px solid var(--border)` }}>
                <div style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--muted-foreground)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>
                  {lang === "ar" ? "إحصائيات سريعة" : "QUICK STATS"}
                </div>
                {[
                  { label: lang === "ar" ? "مستخدمون نشطون" : "Active Users", value: "2.4M+", color: B.teal },
                  { label: lang === "ar" ? "طلبات/دقيقة" : "Requests/min", value: "4,280", color: B.green },
                  { label: lang === "ar" ? "وقت التشغيل" : "Uptime", value: "99.97%", color: B.purple },
                ].map(s => (
                  <div key={s.label} className="flex items-center justify-between mb-2 last:mb-0">
                    <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{s.label}</span>
                    <span style={{ fontSize: "0.75rem", fontWeight: 700, color: s.color }}>{s.value}</span>
                  </div>
                ))}
              </div>

              {/* Logout */}
              <div className="px-3 pb-4 border-t pt-3" style={{ borderColor: "var(--border)" }}>
                <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "rgba(239,68,68,0.1)" }}>
                    <LogOut size={13} style={{ color: "#FCA5A5" }} />
                  </div>
                  <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>{lang === "ar" ? "الخروج من الإدارة" : "Exit Admin"}</span>
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Main Content ─────────────────────────────────────────────────────── */}
      <div
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOpen && !isRTL ? "260px" : 0, marginRight: sidebarOpen && isRTL ? "260px" : 0 }}
      >
        {/* Top Bar */}
        <header
          className="flex items-center justify-between px-6 h-16 flex-shrink-0 sticky top-0 z-10"
          style={{ background: "var(--card)", borderBottom: `1px solid var(--border)`, boxShadow: theme === "light" ? "0 1px 8px rgba(15,35,71,0.04)" : "none" }}
        >
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              style={{ color: "var(--muted-foreground)" }}>
              <Menu size={18} />
            </button>
            {/* Breadcrumb */}
            <div className="hidden sm:flex items-center gap-2">
              <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)", opacity: 0.8 }}>
                {lang === "ar" ? "الإدارة" : "Admin"}
              </span>
              <ChevronRight size={13} style={{ color: "var(--muted-foreground)", opacity: 0.5 }} />
              <span style={{ fontSize: "0.8rem", color: activeItem?.color || B.teal, fontWeight: 600 }}>
                {activeItem ? (lang === "ar" ? activeItem.ar : activeItem.en) : "Dashboard"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Status pill */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: "rgba(15,168,120,0.1)", border: "1px solid rgba(15,168,120,0.2)" }}>
              <Activity size={12} style={{ color: B.green }} />
              <span style={{ fontSize: "0.7rem", color: B.green, fontWeight: 600 }}>
                {lang === "ar" ? "النظام يعمل" : "All Systems OK"}
              </span>
            </div>

            {/* Notification */}
            <div className="relative">
              <button className="relative p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 dark:text-gray-400 cursor-pointer">
                <Bell size={17} />
                {notifCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center animate-pulse"
                    style={{ background: B.teal, fontSize: "0.55rem", fontWeight: 700, color: "white" }}>
                    {notifCount}
                  </span>
                )}
              </button>
            </div>

            {/* Theme Toggle */}
            <button onClick={toggleTheme}
              className="flex items-center justify-center p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-500 dark:text-gray-400 cursor-pointer"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}>
              {theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
            </button>

            {/* Language */}
            <button onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
              style={{ fontSize: "0.75rem", color: "var(--foreground)" }}>
              <Globe size={13} />
              {isRTL ? "EN" : "عربي"}
            </button>

            {/* Avatar */}
            <div className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: `linear-gradient(135deg, ${B.teal}, ${B.purple})`, boxShadow: `0 2px 8px ${B.teal}40` }}>
              <span style={{ fontWeight: 700, fontSize: "0.65rem", color: "white" }}>SA</span>
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-y-auto" style={{ background: "var(--background)" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
