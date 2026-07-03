"use client";
import type { ComponentType } from 'react';
import {
  LayoutDashboard, Briefcase, GraduationCap, Building2,
  BookOpen, Settings, HelpCircle,
  ChevronRight, ChevronLeft, Sparkles,
  X, Layers, ClipboardList, BookMarked,
  UserCheck, PieChart, Handshake, FileBarChart,
  User, FileText, Search, TrendingUp,
  BarChart3, ShieldAlert, BrainCircuit, Users,
  Eye, Plus,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Screen } from '../types';

type SubScreen = string;

interface SidebarProps {
  isOpen: boolean;
  currentScreen: Screen;
  subScreen: SubScreen;
  onNavigate: (screen: Screen) => void;
  onSubNavigate: (sub: SubScreen) => void;
  onClose: () => void;
}

type NavItem = { id: string; labelAr: string; labelEn: string; icon: ComponentType<{ size?: number }> };

const navGroups: Record<string, NavItem[]> = {
  student: [
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', labelAr: 'ملفي الشخصي', labelEn: 'My Profile', icon: User },
    { id: 'cv', labelAr: 'السيرة الذاتية', labelEn: 'My CV', icon: FileText },
    { id: 'jobs', labelAr: 'بحث الوظائف', labelEn: 'Job Search', icon: Search },
    { id: 'skills', labelAr: 'تحليل المهارات', labelEn: 'Skill Analysis', icon: Layers },
    { id: 'applications', labelAr: 'طلباتي', labelEn: 'Applications', icon: ClipboardList },
    { id: 'insights', labelAr: 'رؤى السوق', labelEn: 'Market Insights', icon: TrendingUp },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', icon: Settings },
  ],
  company: [
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'candidates', labelAr: 'البحث عن مرشحين', labelEn: 'Find Candidates', icon: UserCheck },
    { id: 'jobPostings', labelAr: 'إعلانات الوظائف', labelEn: 'Job Postings', icon: Briefcase },
    { id: 'create-job', labelAr: 'إنشاء وظيفة جديدة', labelEn: 'Create Job', icon: Plus },
    { id: 'applications', labelAr: 'مراجعة الطلبات', labelEn: 'Review Applications', icon: ClipboardList },
    { id: 'analytics', labelAr: 'التحليلات', labelEn: 'Analytics', icon: PieChart },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', icon: Settings },
  ],
  university: [
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'structure', labelAr: 'الهيكل التنظيمي', labelEn: 'Faculties & Depts', icon: Building2 },
    { id: 'curriculum', labelAr: 'إدارة المناهج', labelEn: 'Curriculum', icon: BookOpen },
    { id: 'students', labelAr: 'الطلاب والخريجون', labelEn: 'Students & Alumni', icon: GraduationCap },
    { id: 'reports', labelAr: 'التقارير', labelEn: 'Reports', icon: FileBarChart },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', icon: Settings },
  ],
  admin: [
    { id: 'dashboard', labelAr: 'لوحة التحكم', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'users', labelAr: 'إدارة المستخدمين', labelEn: 'Users', icon: Users },
    { id: 'monitoring', labelAr: 'مراقبة النظام', labelEn: 'Monitoring', icon: Eye },
    { id: 'ai', labelAr: 'إدارة الذكاء الاصطناعي', labelEn: 'AI Management', icon: BrainCircuit },
    { id: 'settings', labelAr: 'الإعدادات', labelEn: 'Settings', icon: Settings },
  ],
};

const portalRoles: { id: Screen; labelAr: string; labelEn: string; icon: ComponentType<{ size?: number }> }[] = [
  { id: 'student', labelAr: 'بوابة الطالب', labelEn: 'Student Portal', icon: GraduationCap },
  { id: 'company', labelAr: 'بوابة الشركة', labelEn: 'Company Portal', icon: Building2 },
  { id: 'university', labelAr: 'بوابة الجامعة', labelEn: 'University Portal', icon: BookOpen },
  { id: 'admin', labelAr: 'بوابة الإدارة', labelEn: 'Admin Portal', icon: ShieldAlert } as any,
];

export function Sidebar({ isOpen, currentScreen, subScreen, onNavigate, onSubNavigate, onClose }: SidebarProps) {
  const { isRTL, lang } = useLanguage();
  const items = navGroups[currentScreen] ?? navGroups.student;

  const hiddenX = isRTL ? 260 : -260;
  const sideStyle: React.CSSProperties = {
    width: '240px',
    height: 'calc(100vh - 64px)',
    background: 'linear-gradient(180deg, #0A1F44 0%, #0C2552 60%, #0F2A5E 100%)',
    borderRight: isRTL ? 'none' : '1px solid rgba(255,255,255,0.06)',
    borderLeft: isRTL ? '1px solid rgba(255,255,255,0.06)' : 'none',
    [isRTL ? 'right' : 'left']: 0,
  };

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const label = (item: NavItem) => lang === 'ar' ? item.labelAr : item.labelEn;
  const portalLabel = (role: typeof portalRoles[0]) => lang === 'ar' ? role.labelAr : role.labelEn;

  const isActive = (itemId: string) => {
    if (itemId === 'dashboard') return subScreen === 'dashboard';
    if (itemId === 'jobPostings') return subScreen === 'jobPostings';
    if (itemId === 'create-job') return subScreen === 'create-job';
    return subScreen === itemId;
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div key="overlay"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 lg:hidden"
            style={{ background: 'rgba(0,0,0,0.45)', top: '64px' }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : hiddenX }}
        transition={{ type: 'spring', stiffness: 320, damping: 32 }}
        className="fixed top-16 z-40 flex flex-col overflow-hidden"
        style={{ ...sideStyle, background: 'linear-gradient(180deg, #0A1A35 0%, #0D2040 60%, #0F2347 100%)' }}
      >
        {/* Mobile close */}
        <button onClick={onClose} className="lg:hidden absolute top-3 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-10"
          style={{ [isRTL ? 'left' : 'right']: '12px' }}>
          <X size={16} />
        </button>

        {/* Portal Switcher */}
        <div className="px-3 pt-4 pb-3 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#60A5FA', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', paddingLeft: isRTL ? 0 : '8px', paddingRight: isRTL ? '8px' : 0 }}>
            {lang === 'ar' ? 'البوابة النشطة' : 'ACTIVE PORTAL'}
          </div>
          <div className="space-y-1">
            {portalRoles.map(role => {
              const Icon = role.icon;
              const active = currentScreen === role.id;
              return (
                <button key={role.id} onClick={() => { onNavigate(role.id as Screen); onClose(); }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all"
                  style={{
                    background: active ? 'linear-gradient(90deg, #00B4D8 0%, #0091AD 100%)' : 'transparent',
                    color: active ? 'white' : 'rgba(148,163,184,1)',
                    boxShadow: active ? '0 2px 8px rgba(29,78,216,0.4)' : 'none',
                    textAlign: isRTL ? 'right' : 'left',
                  }}
                  onMouseEnter={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)'; }}
                  onMouseLeave={e => { if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent'; }}>
                  <Icon size={15} />
                  <span style={{ fontSize: '0.8125rem', fontWeight: active ? 600 : 400 }}>{portalLabel(role)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nav Items */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <div style={{ fontSize: '0.6rem', fontWeight: 700, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px', paddingLeft: isRTL ? 0 : '8px', paddingRight: isRTL ? '8px' : 0 }}>
            {lang === 'ar' ? 'التنقل' : 'NAVIGATION'}
          </div>
          <div className="space-y-0.5">
            {items.map(item => {
              const Icon = item.icon;
              const active = isActive(item.id);
              return (
                <button key={item.id}
                  onClick={() => {
                    if (item.id === 'create-job') {
                      onSubNavigate('jobs/create');
                    } else {
                      onSubNavigate(item.id);
                    }
                    onClose();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all"
                  style={{
                    background: active ? 'rgba(255,255,255,0.12)' : 'transparent',
                    color: active ? 'white' : 'rgba(148,163,184,1)',
                    textAlign: isRTL ? 'right' : 'left',
                    borderLeft: active && !isRTL ? '3px solid #00B4D8' : 'none',
                    borderRight: active && isRTL ? '3px solid #00B4D8' : 'none',
                  }}
                  onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = 'white'; } }}
                  onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(148,163,184,1)'; } }}>
                  <Icon size={16} />
                  <span style={{ fontSize: '0.875rem', fontWeight: active ? 600 : 400, flex: 1 }}>{label(item)}</span>
                  {active && <ChevronIcon size={13} className="opacity-50 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="my-4" style={{ height: '1px', background: 'rgba(255,255,255,0.06)' }} />
          <div className="space-y-0.5">
            {[{ labelAr: 'المساعدة', labelEn: 'Help', icon: HelpCircle }].map(item => {
              const Icon = item.icon;
              return (
                <button key={item.labelEn}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all"
                  style={{ color: 'rgba(100,116,139,1)', textAlign: isRTL ? 'right' : 'left' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLElement).style.color = 'rgba(148,163,184,1)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = 'rgba(100,116,139,1)'; }}>
                  <Icon size={15} />
                  <span style={{ fontSize: '0.875rem' }}>{lang === 'ar' ? item.labelAr : item.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* AI Promo */}
        <div className="p-3 border-t" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <div className="p-3 rounded-xl"
            style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.25) 0%, rgba(59,130,246,0.15) 100%)', border: '1px solid rgba(59,130,246,0.3)' }}>
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles size={13} style={{ color: '#60A5FA' }} />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#93C5FD' }}>
                {lang === 'ar' ? 'مساعد مدار الذكي' : 'MADAR AI Assistant'}
              </span>
            </div>
            <p style={{ fontSize: '0.7rem', color: 'rgba(148,163,184,0.8)', lineHeight: 1.4 }}>
              {lang === 'ar' ? 'احصل على توجيه مهني مخصص' : 'Get personalized career guidance'}
            </p>
            <button className="mt-2.5 w-full py-1.5 rounded-lg hover:opacity-90 transition-opacity"
              style={{ background: 'linear-gradient(90deg, #00B4D8 0%, #0091AD 100%)', color: 'white', fontSize: '0.75rem', fontWeight: 500 }}>
              {lang === 'ar' ? 'الدردشة مع الذكاء الاصطناعي' : 'Chat with AI →'}
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
