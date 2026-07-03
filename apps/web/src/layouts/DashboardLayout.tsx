"use client";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from '@/hooks/useRouterHooks';

;
import { useLanguage } from "../i18n/LanguageContext";
import { TopNav } from "../components/TopNav";
import { Sidebar } from "../components/Sidebar";
import type { Screen } from "../types";

interface DashboardLayoutProps {
  role: "student" | "company" | "university";
  children?: React.ReactNode;
}

function getSubFromPath(pathname: string, role: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length < 2) return "dashboard";
  // map path segments to subScreen IDs
  const seg = parts[1];
  const map: Record<string, string> = {
    profile: "profile",
    cv: "cv",
    jobs: "jobs", // matches student jobs
    skills: "skills",
    applications: "applications",
    insights: "insights",
    courses: "courses",
    settings: "settings",
    candidates: "candidates",
    "job-postings": "jobPostings",
    analytics: "analytics",
    structure: "structure",
    curriculum: "curriculum",
    students: "students",
    reports: "reports",
    users: "users",
    monitoring: "monitoring",
    "ai-management": "ai",
  };
  
  let mapped = map[seg] ?? "dashboard";
  
  // Special case: company jobs should map to jobPostings for sidebar highlight
  if (role === "company" && seg === "jobs") {
    mapped = "jobPostings";
  }

  return mapped;
}

export function DashboardLayout({ role, children }: DashboardLayoutProps) {
  const { isRTL } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const subScreen = getSubFromPath(location.pathname, role);

  const marginClass = sidebarOpen
    ? isRTL ? "lg:mr-[240px]" : "lg:ml-[240px]"
    : "";

  const handleNavigate = (screen: Screen) => {
    if (screen === "landing") navigate("/");
    else navigate(`/${screen}`);
  };

  const handleSubNavigate = (sub: string) => {
    let path = `/${role}/${sub}`;
    if (sub === "dashboard") path = `/${role}`;
    if (sub === "jobPostings") path = `/${role}/jobs`;
    if (sub === "ai") path = `/${role}/ai-management`;
    navigate(path);
  };

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      style={{
        fontFamily: isRTL
          ? "'Cairo', 'Segoe UI', sans-serif"
          : "'Inter', 'Segoe UI', sans-serif",
        minHeight: "100vh",
        background: "var(--background, #F8FAFC)",
      }}
    >
      <TopNav
        currentScreen={role as Screen}
        onMenuToggle={() => setSidebarOpen((p) => !p)}
        sidebarOpen={sidebarOpen}
        onNavigate={handleNavigate}
      />
      <Sidebar
        isOpen={sidebarOpen}
        currentScreen={role as Screen}
        subScreen={subScreen}
        onNavigate={handleNavigate}
        onSubNavigate={handleSubNavigate}
        onClose={() => setSidebarOpen(false)}
      />
      <main
        className={`min-h-[calc(100vh-64px)] transition-all duration-300 ${marginClass}`}
      >
        {children}
      </main>
    </div>
  );
}
