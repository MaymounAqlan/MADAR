"use client";
import { useState } from 'react';
import { Bell, Search, Menu, ChevronDown, Zap, Globe, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { MadarLogo } from './MadarLogo';
import type { Screen } from '../types';

interface TopNavProps {
  currentScreen: Screen;
  onMenuToggle: () => void;
  sidebarOpen: boolean;
  onNavigate: (screen: Screen) => void;
}

const roleLabel: Record<Screen, Record<'en' | 'ar', string>> = {
  landing: { en: 'Guest', ar: 'ضيف' },
  student: { en: 'Student', ar: 'طالب' },
  company: { en: 'Recruiter', ar: 'مجنّد' },
  university: { en: 'Academic Admin', ar: 'إداري أكاديمي' },
  coordinator: { en: 'Coordinator', ar: 'منسق' },
};

export function TopNav({ currentScreen, onMenuToggle, onNavigate }: TopNavProps) {
  const { t, lang, toggleLang, isRTL } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [hasNotif, setHasNotif] = useState(true);

  const notifTitles: Record<string, string[]> = {
    en: ['New AI Match Found', 'Readiness Score Improved', 'Skill Gap Alert', 'Interview Request'],
    ar: ['تم العثور على تطابق جديد', 'تحسين درجة الجاهزية', 'تنبيه فجوة مهارات', 'طلب مقابلة'],
  };
  const notifDescs: Record<string, string[]> = {
    en: ['3 jobs match your profile at 90%+', 'Score increased by 5 points', 'Cloud Computing is trending', 'TechVentures Arabia requested interview'],
    ar: ['3 وظائف تطابق ملفك بنسبة 90%+', 'ارتفعت درجتك بمقدار 5 نقاط', 'الحوسبة السحابية في ازدياد', 'تك فنتشرز طلبت مقابلة'],
  };

  const dropdownSide = isRTL ? { left: 0 } : { right: 0 };

  return (
    <header
      className="sticky top-0 z-50 flex items-center gap-3 px-4 bg-white border-b border-gray-200"
      style={{ height: '64px', boxShadow: '0 1px 8px rgba(15,35,71,0.08)' }}
    >
      {/* Hamburger */}
      <button onClick={onMenuToggle} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors flex-shrink-0">
        <Menu size={20} />
      </button>

      {/* Logo — actual image */}
      <button onClick={() => onNavigate('landing')} className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0">
        <MadarLogo size={42} showWordmark />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? 'right' : 'left']: '12px' }} />
          <input type="text" placeholder={t('searchPlaceholder')}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 transition-all"
            style={{ [isRTL ? 'paddingRight' : 'paddingLeft']: '2rem', [isRTL ? 'paddingLeft' : 'paddingRight']: '1rem', paddingTop: '0.45rem', paddingBottom: '0.45rem', fontSize: '0.8125rem', '--tw-ring-color': '#00B4D8' } as any}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 ml-auto rtl:ml-0 rtl:mr-auto">
        {/* AI Active Badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0"
          style={{ background: 'rgba(0,180,216,0.1)', border: '1px solid rgba(0,180,216,0.25)' }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: '#00B4D8' }} />
          <Zap size={11} style={{ color: '#00B4D8' }} />
          <span style={{ fontSize: '0.7rem', color: '#00B4D8', fontWeight: 700, letterSpacing: '0.03em' }}>{t('aiActive')}</span>
        </div>

        {/* Theme Toggle */}
        <button onClick={toggleTheme}
          className="flex items-center justify-center p-2 rounded-lg border border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-500 dark:text-gray-400"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}>
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>

        {/* Language Toggle */}
        <button onClick={toggleLang}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          title="Switch Language">
          <Globe size={14} className="text-gray-500" />
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#374151' }}>{t('switchToArabic')}</span>
        </button>

        {/* Notification Bell */}
        <div className="relative">
          <button onClick={() => { setNotifOpen(!notifOpen); setHasNotif(false); }}
            className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors">
            <Bell size={20} />
            {hasNotif && <span className="absolute top-1.5 right-1.5 rtl:right-auto rtl:left-1.5 w-2 h-2 rounded-full ring-2 ring-white" style={{ background: '#EF4444' }} />}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }} transition={{ duration: 0.15 }}
                  className="absolute top-12 bg-white rounded-xl border border-gray-200 overflow-hidden z-50"
                  style={{ width: '340px', boxShadow: '0 20px 40px rgba(15,35,71,0.15)', ...dropdownSide }}>
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MadarLogo size={20} />
                      <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F2347' }}>{t('aiNotifications')}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(0,180,216,0.1)', color: '#00B4D8', fontSize: '0.7rem', fontWeight: 700 }}>{t('newNotifs')}</span>
                  </div>
                  <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                    {['🤖', '📈', '⚠️', '✉️'].map((em, i) => (
                      <div key={i} className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors">
                        <div className="flex gap-3 items-start">
                          <span className="text-base flex-shrink-0 mt-0.5">{em}</span>
                          <div className="flex-1 min-w-0">
                            <p style={{ fontWeight: 500, fontSize: '0.8125rem', color: '#0F2347' }}>{notifTitles[lang][i]}</p>
                            <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>{notifDescs[lang][i]}</p>
                            <p style={{ fontSize: '0.6875rem', color: '#9CA3AF', marginTop: '4px' }}>{['2m', '1h', '3h', '5h'][i]} {isRTL ? 'مضت' : 'ago'}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 text-center">
                    <button style={{ fontSize: '0.8125rem', color: '#00B4D8', fontWeight: 500 }}>{t('viewAllNotifications')}</button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative">
          <button onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-1.5 pr-2 rtl:pl-2 rtl:pr-1.5 py-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #0F2347 0%, #00B4D8 100%)' }}>
              <span style={{ color: 'white', fontSize: '0.6875rem', fontWeight: 700 }}>AH</span>
            </div>
            <div className="hidden sm:block text-left rtl:text-right">
              <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#0F2347', lineHeight: 1.2 }}>{isRTL ? 'أحمد حسن' : 'Ahmed Hassan'}</div>
              <div style={{ fontSize: '0.6875rem', color: '#6B7280', lineHeight: 1.2 }}>{roleLabel[currentScreen][lang]}</div>
            </div>
            <ChevronDown size={13} className="text-gray-400 hidden sm:block" />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
                <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.95 }} transition={{ duration: 0.15 }}
                  className="absolute top-12 bg-white rounded-xl border border-gray-200 overflow-hidden z-50"
                  style={{ width: '210px', boxShadow: '0 20px 40px rgba(15,35,71,0.15)', ...dropdownSide }}>
                  <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                    <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F2347' }}>{isRTL ? 'أحمد حسن' : 'Ahmed Hassan'}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>ahmed.hassan@ku.edu.sa</div>
                  </div>
                  {[t('myProfile'), t('accountSettings'), t('privacyData'), t('helpSupport')].map(item => (
                    <button key={item} className="w-full text-left rtl:text-right px-4 py-2.5 hover:bg-gray-50 transition-colors border-b border-gray-50"
                      style={{ fontSize: '0.875rem', color: '#374151' }}>{item}</button>
                  ))}
                  <button className="w-full text-left rtl:text-right px-4 py-2.5 hover:bg-red-50 transition-colors" style={{ fontSize: '0.875rem', color: '#EF4444' }}>
                    {t('signOut')}
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
