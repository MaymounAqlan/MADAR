"use client";
import { useState } from 'react';
import { CheckCircle, Clock, XCircle, Calendar, ChevronRight, ChevronLeft, ExternalLink, Building2, MapPin, DollarSign, Trash2, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';

type AppStatus = 'review' | 'interview' | 'accepted' | 'rejected';

interface Application {
  id: number;
  jobTitle: string;
  company: string;
  companyInitial: string;
  companyColor: string;
  location: string;
  salary: string;
  appliedDate: string;
  status: AppStatus;
  matchScore: number;
  interviewDate?: string;
  notes?: string;
}

const applications: Application[] = [
  {
    id: 1, jobTitle: 'Senior Data Scientist', company: 'Saudi Aramco', companyInitial: 'SA', companyColor: '#0891B2',
    location: 'Dhahran, KSA', salary: 'SAR 25K–35K/mo', appliedDate: '2025-06-15',
    status: 'interview', matchScore: 94, interviewDate: '2025-07-02',
    notes: 'Technical interview with the AI team. Review ML system design patterns.',
  },
  {
    id: 2, jobTitle: 'AI Product Manager', company: 'STC', companyInitial: 'STC', companyColor: '#7C3AED',
    location: 'Riyadh, KSA', salary: 'SAR 20K–28K/mo', appliedDate: '2025-06-18',
    status: 'review', matchScore: 88,
    notes: 'Application under review. Expected feedback by next week.',
  },
  {
    id: 3, jobTitle: 'Machine Learning Engineer', company: 'Noon', companyInitial: 'N', companyColor: '#F59E0B',
    location: 'Dubai, UAE', salary: 'AED 22K–30K/mo', appliedDate: '2025-06-10',
    status: 'accepted', matchScore: 82,
    notes: 'Offer received! Salary negotiation pending.',
  },
  {
    id: 4, jobTitle: 'Business Intelligence Analyst', company: 'SABIC', companyInitial: 'SB', companyColor: '#10B981',
    location: 'Riyadh, KSA', salary: 'SAR 15K–22K/mo', appliedDate: '2025-06-05',
    status: 'rejected', matchScore: 76,
    notes: 'Not selected after technical screening. Request feedback.',
  },
  {
    id: 5, jobTitle: 'Data Engineer', company: 'Jarir', companyInitial: 'JR', companyColor: '#EF4444',
    location: 'Jeddah, KSA', salary: 'SAR 18K–25K/mo', appliedDate: '2025-06-20',
    status: 'review', matchScore: 71,
  },
];

const statusConfig: Record<AppStatus, { labelKey: string; color: string; bg: string; icon: React.ElementType }> = {
  review: { labelKey: 'underReview', color: '#00B4D8', bg: 'rgba(29,78,216,0.1)', icon: Clock },
  interview: { labelKey: 'interviewScheduled', color: '#7C3AED', bg: 'rgba(124,58,237,0.1)', icon: Calendar },
  accepted: { labelKey: 'accepted', color: '#10B981', bg: 'rgba(16,185,129,0.1)', icon: CheckCircle },
  rejected: { labelKey: 'notSelected', color: '#EF4444', bg: 'rgba(239,68,68,0.1)', icon: XCircle },
};

const columns: { status: AppStatus; labelKey: string }[] = [
  { status: 'review', labelKey: 'underReview' },
  { status: 'interview', labelKey: 'interviewScheduled' },
  { status: 'accepted', labelKey: 'accepted' },
  { status: 'rejected', labelKey: 'notSelected' },
];

export function ApplicationsScreen() {
  const { t, isRTL } = useLanguage();
  const [apps, setApps] = useState(applications);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [activeFilter, setActiveFilter] = useState<AppStatus | 'all'>('all');

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const filtered = activeFilter === 'all' ? apps : apps.filter(a => a.status === activeFilter);

  const withdraw = (id: number) => {
    setApps(prev => prev.filter(a => a.id !== id));
    setSelectedApp(null);
    toast.error(isRTL ? 'تم سحب الطلب' : 'Application Withdrawn', {
      description: isRTL ? 'تم إزالة الطلب من قائمتك' : 'Application removed from your list',
    });
  };

  const total = apps.length;
  const active = apps.filter(a => a.status === 'review' || a.status === 'interview').length;

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('applicationsTitle')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>{t('aiPoweredCareer')}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(29,78,216,0.08)', border: '1px solid rgba(29,78,216,0.2)' }}>
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          <span style={{ fontSize: '0.75rem', color: '#00B4D8', fontWeight: 600 }}>{active} {t('activeApplications')}</span>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: t('totalApplications'), value: total, color: '#0F2347', bg: '#F8FAFF' },
          { label: t('underReview'), value: apps.filter(a => a.status === 'review').length, color: '#00B4D8', bg: '#EFF6FF' },
          { label: t('interviewScheduled'), value: apps.filter(a => a.status === 'interview').length, color: '#7C3AED', bg: '#F5F3FF' },
          { label: t('accepted'), value: apps.filter(a => a.status === 'accepted').length, color: '#10B981', bg: '#F0FDF4' },
        ].map(s => (
          <div key={s.label} className="rounded-xl p-4 border border-gray-100 bg-white" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ fontWeight: 800, fontSize: '1.75rem', color: s.color, letterSpacing: '-0.04em' }}>{s.value}</div>
            <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[{ id: 'all', label: t('allApplications') }, ...columns.map(c => ({ id: c.status, label: t(c.labelKey as any) }))].map(f => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id as AppStatus | 'all')}
            className="px-4 py-1.5 rounded-full transition-all"
            style={{
              background: activeFilter === f.id ? '#0F2347' : 'white',
              color: activeFilter === f.id ? 'white' : '#374151',
              border: `1px solid ${activeFilter === f.id ? '#0F2347' : '#E5E7EB'}`,
              fontSize: '0.8125rem',
              fontWeight: activeFilter === f.id ? 600 : 400,
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Applications List + Detail Panel */}
      <div className="flex flex-col lg:flex-row gap-5">
        {/* List */}
        <div className="flex-1 space-y-3">
          <AnimatePresence>
            {filtered.length === 0 ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl p-10 text-center border border-gray-100">
                <div style={{ fontSize: '3rem' }}>📭</div>
                <p style={{ fontWeight: 600, color: '#0F2347', marginTop: '12px' }}>{t('noApplications')}</p>
                <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '4px' }}>{t('startApplying')}</p>
              </motion.div>
            ) : (
              filtered.map(app => {
                const cfg = statusConfig[app.status];
                const StatusIcon = cfg.icon;
                const isSelected = selectedApp?.id === app.id;
                return (
                  <motion.div
                    key={app.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelectedApp(isSelected ? null : app)}
                    className="bg-white rounded-2xl p-5 border cursor-pointer transition-all"
                    style={{
                      borderColor: isSelected ? '#00B4D8' : '#E5E7EB',
                      boxShadow: isSelected ? '0 0 0 2px rgba(29,78,216,0.15), 0 4px 16px rgba(0,0,0,0.08)' : '0 2px 8px rgba(0,0,0,0.04)',
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${app.companyColor}15` }}>
                        <span style={{ fontWeight: 800, fontSize: '0.7rem', color: app.companyColor }}>{app.companyInitial}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3 flex-wrap">
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{app.jobTitle}</div>
                            <div style={{ fontSize: '0.8125rem', color: '#6B7280', marginTop: '2px' }}>{app.company}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-1 rounded-full flex items-center gap-1.5"
                              style={{ background: cfg.bg, color: cfg.color, fontSize: '0.75rem', fontWeight: 600 }}>
                              <StatusIcon size={12} />
                              {t(cfg.labelKey as any)}
                            </span>
                            <span className="px-2 py-0.5 rounded-full"
                              style={{ background: app.matchScore >= 80 ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', color: app.matchScore >= 80 ? '#10B981' : '#D97706', fontSize: '0.75rem', fontWeight: 700 }}>
                              {app.matchScore}%
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-3 mt-3">
                          {[
                            { icon: MapPin, text: app.location },
                            { icon: DollarSign, text: app.salary },
                            { icon: Calendar, text: app.appliedDate },
                          ].map(d => (
                            <div key={d.text} className="flex items-center gap-1 text-gray-400" style={{ fontSize: '0.75rem' }}>
                              <d.icon size={11} />
                              <span>{d.text}</span>
                            </div>
                          ))}
                        </div>
                        {app.status === 'interview' && app.interviewDate && (
                          <div className="mt-3 px-3 py-2 rounded-lg flex items-center gap-2"
                            style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.2)' }}>
                            <Calendar size={13} style={{ color: '#7C3AED' }} />
                            <span style={{ fontSize: '0.75rem', color: '#7C3AED', fontWeight: 500 }}>
                              {isRTL ? `موعد المقابلة: ${app.interviewDate}` : `Interview: ${app.interviewDate}`}
                            </span>
                          </div>
                        )}
                      </div>
                      <ChevronIcon size={16} className="text-gray-300 flex-shrink-0 mt-1" />
                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

        {/* Detail Panel */}
        <AnimatePresence>
          {selectedApp && (
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isRTL ? -20 : 20 }}
              className="lg:w-[320px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 overflow-hidden"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)', height: 'fit-content', position: 'sticky', top: '80px' }}
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100"
                style={{ background: 'linear-gradient(135deg, rgba(10,31,68,0.03) 0%, rgba(29,78,216,0.04) 100%)' }}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${selectedApp.companyColor}15` }}>
                    <span style={{ fontWeight: 800, fontSize: '0.7rem', color: selectedApp.companyColor }}>{selectedApp.companyInitial}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }}>{selectedApp.jobTitle}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{selectedApp.company}</div>
                  </div>
                </div>
                {selectedApp.notes && (
                  <div className="p-3 rounded-xl" style={{ background: 'rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.06)' }}>
                    <p style={{ fontSize: '0.8rem', color: '#374151', lineHeight: 1.5 }}>{selectedApp.notes}</p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="p-5 space-y-2.5">
                {selectedApp.status === 'interview' && (
                  <button
                    onClick={() => toast.success(isRTL ? 'تم جدولة المقابلة!' : 'Interview Scheduled!', { description: isRTL ? 'ستصلك رسالة تأكيد قريباً' : 'Confirmation email sent.' })}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)', color: 'white', fontWeight: 600, fontSize: '0.875rem' }}>
                    <Calendar size={15} />
                    {t('scheduleInterview')}
                  </button>
                )}
                <button
                  onClick={() => toast.info(isRTL ? 'جاري فتح التطبيق...' : 'Opening application...', { description: isRTL ? 'سيتم نقلك إلى تفاصيل الطلب' : 'Redirecting to application details' })}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{ color: '#374151', fontWeight: 500, fontSize: '0.875rem' }}>
                  <ExternalLink size={15} />
                  {t('viewApplication')}
                </button>
                {(selectedApp.status === 'review' || selectedApp.status === 'interview') && (
                  <button
                    onClick={() => withdraw(selectedApp.id)}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-xl hover:bg-red-50 transition-colors"
                    style={{ color: '#EF4444', fontSize: '0.875rem', fontWeight: 500 }}>
                    <Trash2 size={14} />
                    {t('withdrawApplication')}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
