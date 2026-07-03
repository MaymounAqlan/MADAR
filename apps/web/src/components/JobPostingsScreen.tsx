"use client";
import { useState } from 'react';
import { Plus, Users, TrendingUp, Edit3, XCircle, Eye, Briefcase, MapPin, Calendar, ChevronDown, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';

type PostingStatus = 'active' | 'draft' | 'closed';

interface JobPosting {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  postedDate: string;
  expiryDate: string;
  applicants: number;
  avgMatch: number;
  status: PostingStatus;
  color: string;
}

const postings: JobPosting[] = [
  { id: 1, title: 'Senior Data Scientist', department: 'AI & Analytics', location: 'Dhahran', type: 'Full-time', postedDate: '2025-06-01', expiryDate: '2025-07-15', applicants: 48, avgMatch: 76, status: 'active', color: '#00B4D8' },
  { id: 2, title: 'Machine Learning Engineer', department: 'Engineering', location: 'Riyadh', type: 'Full-time', postedDate: '2025-06-05', expiryDate: '2025-07-20', applicants: 32, avgMatch: 71, status: 'active', color: '#7C3AED' },
  { id: 3, title: 'Data Engineer', department: 'Infrastructure', location: 'Jeddah', type: 'Full-time', postedDate: '2025-06-10', expiryDate: '2025-07-25', applicants: 19, avgMatch: 68, status: 'active', color: '#0891B2' },
  { id: 4, title: 'AI Product Manager', department: 'Product', location: 'Riyadh', type: 'Full-time', postedDate: '2025-05-20', expiryDate: '2025-06-30', applicants: 61, avgMatch: 73, status: 'closed', color: '#6B7280' },
  { id: 5, title: 'NLP Research Scientist', department: 'AI Research', location: 'Riyadh', type: 'Full-time', postedDate: '', expiryDate: '', applicants: 0, avgMatch: 0, status: 'draft', color: '#F59E0B' },
  { id: 6, title: 'Computer Vision Engineer', department: 'AI & Analytics', location: 'Dhahran', type: 'Contract', postedDate: '', expiryDate: '', applicants: 0, avgMatch: 0, status: 'draft', color: '#10B981' },
];

const statusConfig: Record<PostingStatus, { color: string; bg: string }> = {
  active: { color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
  draft: { color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
  closed: { color: '#6B7280', bg: 'rgba(107,114,128,0.1)' },
};

export function JobPostingsScreen() {
  const { t, isRTL } = useLanguage();
  const [filter, setFilter] = useState<PostingStatus | 'all'>('all');
  const [search, setSearch] = useState('');

  const filtered = postings.filter(p =>
    (filter === 'all' || p.status === filter) &&
    (p.title.toLowerCase().includes(search.toLowerCase()) || p.department.toLowerCase().includes(search.toLowerCase()))
  );

  const activeCount = postings.filter(p => p.status === 'active').length;
  const draftCount = postings.filter(p => p.status === 'draft').length;
  const totalApplicants = postings.filter(p => p.status === 'active').reduce((a, b) => a + b.applicants, 0);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('jobPostingsTitle')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>
            {activeCount} {isRTL ? 'وظائف نشطة' : 'active postings'} · {totalApplicants} {isRTL ? 'متقدم' : 'applicants'}
          </p>
        </div>
        <button
          onClick={() => toast.success(isRTL ? 'جاري فتح نموذج الإعلان الجديد...' : 'Opening new posting form...', { description: isRTL ? 'سيتم توجيهك إلى محرر الإعلانات' : 'Redirecting to job editor' })}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all hover:opacity-90 active:scale-[0.98]"
          style={{ background: 'linear-gradient(135deg, #0F2347 0%, #00B4D8 100%)', color: 'white', fontWeight: 600, fontSize: '0.875rem' }}
        >
          <Plus size={16} />
          {t('createPosting')}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: t('activePostings'), value: activeCount, color: '#10B981', bg: '#F0FDF4', icon: Briefcase },
          { label: t('draftPostings'), value: draftCount, color: '#F59E0B', bg: '#FFFBEB', icon: Edit3 },
          { label: t('applicantsCount'), value: totalApplicants, color: '#00B4D8', bg: '#EFF6FF', icon: Users },
          { label: t('avgMatch'), value: `${Math.round(postings.filter(p => p.status === 'active').reduce((a, b) => a + b.avgMatch, 0) / activeCount)}%`, color: '#7C3AED', bg: '#F5F3FF', icon: TrendingUp },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                <Icon size={15} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.5rem', color: '#0F2347' }}>{s.value}</div>
              <div style={{ fontSize: '0.7rem', color: '#6B7280', marginTop: '2px' }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? 'right' : 'left']: '12px' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={isRTL ? 'البحث عن وظيفة...' : 'Search postings...'}
            className="w-full rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            style={{ [isRTL ? 'paddingRight' : 'paddingLeft']: '2rem', [isRTL ? 'paddingLeft' : 'paddingRight']: '1rem', paddingTop: '0.5rem', paddingBottom: '0.5rem', fontSize: '0.8125rem' }}
          />
        </div>
        <div className="flex gap-1.5">
          {([
            { id: 'all', label: isRTL ? 'الكل' : 'All' },
            { id: 'active', label: isRTL ? 'نشط' : 'Active' },
            { id: 'draft', label: isRTL ? 'مسودة' : 'Draft' },
            { id: 'closed', label: isRTL ? 'مغلق' : 'Closed' },
          ] as const).map(f => (
            <button key={f.id} onClick={() => setFilter(f.id as any)}
              className="px-3 py-2 rounded-lg transition-all"
              style={{
                background: filter === f.id ? '#0F2347' : 'white',
                color: filter === f.id ? 'white' : '#374151',
                border: `1px solid ${filter === f.id ? '#0F2347' : '#E5E7EB'}`,
                fontSize: '0.8125rem',
                fontWeight: filter === f.id ? 600 : 400,
              }}
            >{f.label}</button>
          ))}
        </div>
      </div>

      {/* Postings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(posting => {
          const cfg = statusConfig[posting.status];
          return (
            <motion.div key={posting.id} whileHover={{ y: -4, boxShadow: '0 12px 30px rgba(0,0,0,0.1)' }} transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl p-5 border border-gray-100"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${posting.color}15` }}>
                    <Briefcase size={18} style={{ color: posting.color }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }}>{posting.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#6B7280' }}>{posting.department}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full" style={{ background: cfg.bg, color: cfg.color, fontSize: '0.7rem', fontWeight: 700, flexShrink: 0 }}>
                  {isRTL ? (posting.status === 'active' ? 'نشط' : posting.status === 'draft' ? 'مسودة' : 'مغلق') : posting.status}
                </span>
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  { icon: MapPin, text: posting.location },
                  { icon: Briefcase, text: posting.type },
                  ...(posting.postedDate ? [{ icon: Calendar, text: posting.postedDate }] : []),
                ].map(d => (
                  <div key={d.text} className="flex items-center gap-1 text-gray-400" style={{ fontSize: '0.75rem' }}>
                    <d.icon size={11} />
                    <span>{d.text}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              {posting.status === 'active' && (
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="p-2.5 rounded-xl" style={{ background: '#F8FAFF' }}>
                    <div style={{ fontWeight: 700, fontSize: '1.125rem', color: '#00B4D8' }}>{posting.applicants}</div>
                    <div style={{ fontSize: '0.65rem', color: '#6B7280' }}>{t('applicantsCount')}</div>
                  </div>
                  <div className="p-2.5 rounded-xl" style={{ background: '#F0FDF4' }}>
                    <div style={{ fontWeight: 700, fontSize: '1.125rem', color: '#10B981' }}>{posting.avgMatch}%</div>
                    <div style={{ fontSize: '0.65rem', color: '#6B7280' }}>{t('avgMatch')}</div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                {posting.status === 'active' && (
                  <button
                    onClick={() => toast.info(isRTL ? 'جاري فتح قائمة المتقدمين...' : 'Opening applicants list...', { description: isRTL ? `${posting.applicants} متقدم على ${posting.title}` : `${posting.applicants} applicants for ${posting.title}` })}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #00B4D8, #2563EB)', color: 'white', fontSize: '0.8125rem', fontWeight: 500 }}>
                    <Eye size={13} />
                    {t('viewApplicants')}
                  </button>
                )}
                {posting.status === 'draft' && (
                  <button
                    onClick={() => toast.success(isRTL ? 'تم نشر الإعلان!' : 'Posting Published!', { description: isRTL ? `تم نشر "${posting.title}" بنجاح` : `"${posting.title}" is now live` })}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #10B981, #059669)', color: 'white', fontSize: '0.8125rem', fontWeight: 500 }}>
                    <Plus size={13} />
                    {isRTL ? 'نشر الإعلان' : 'Publish'}
                  </button>
                )}
                <button
                  onClick={() => toast.info(isRTL ? 'جاري فتح محرر الإعلان...' : 'Opening job editor...', { description: isRTL ? `تعديل "${posting.title}"` : `Editing "${posting.title}"` })}
                  className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                  style={{ color: '#374151', fontSize: '0.8125rem' }}>
                  <Edit3 size={13} />
                </button>
                {posting.status === 'active' && (
                  <button
                    onClick={() => toast.error(isRTL ? 'تم إغلاق الإعلان' : 'Posting Closed', { description: isRTL ? `تم إغلاق "${posting.title}"` : `"${posting.title}" is now closed` })}
                    className="px-3 py-2 rounded-lg border border-gray-200 hover:bg-red-50 hover:border-red-200 transition-colors"
                    style={{ color: '#EF4444', fontSize: '0.8125rem' }}>
                  <XCircle size={13} />
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
