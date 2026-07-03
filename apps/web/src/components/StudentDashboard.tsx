"use client";
import { useState, useCallback, useEffect, useRef } from 'react';
// Brand constants
const B = { navy: "#0F2347", teal: "#00B4D8", purple: "#7040B0", green: "#0FA878", silver: "#94A3B8" };
import { Upload, X, CheckCircle, AlertCircle, Briefcase, MapPin, DollarSign, Clock, ChevronRight, ChevronLeft, Sparkles, Target, ChevronDown, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';
import { SkillsScreen } from './SkillsScreen';
import { ApplicationsScreen } from './ApplicationsScreen';

interface Job {
  id: number; title: string; company: string; companyInitial: string;
  companyColor: string; matchScore: number; acceptanceProbability: number;
  location: string; salary: string; type: string; posted: string;
  strengths: { en: string; ar: string }[]; weaknesses: { en: string; ar: string }[];
  skills: string[];
}

const jobs: Job[] = [
  {
    id: 1, title: 'Senior Data Scientist', company: 'Saudi Aramco', companyInitial: 'SA', companyColor: '#0891B2',
    matchScore: 94, acceptanceProbability: 87, location: 'Dhahran, KSA', salary: 'SAR 25K–35K/mo', type: 'Full-time', posted: '2d ago',
    strengths: [
      { en: 'Strong Python proficiency matching 95% of JD', ar: 'إتقان قوي لـ Python يطابق 95% من الوصف الوظيفي' },
      { en: 'Machine Learning expertise aligns perfectly', ar: 'خبرة التعلم الآلي تتوافق تماماً' },
      { en: 'Data visualization skills match Tableau requirements', ar: 'مهارات تصور البيانات تطابق متطلبات Tableau' },
    ],
    weaknesses: [
      { en: 'Missing 2 years of industry experience required', ar: 'يفتقر إلى سنتين من الخبرة الصناعية المطلوبة' },
      { en: 'No TensorFlow certification listed', ar: 'لا توجد شهادة TensorFlow مدرجة' },
      { en: 'Limited cloud platform exposure (AWS/Azure)', ar: 'خبرة محدودة بمنصات السحابة (AWS/Azure)' },
    ],
    skills: ['Python', 'Machine Learning', 'SQL', 'Tableau', 'Statistics'],
  },
  {
    id: 2, title: 'AI Product Manager', company: 'STC', companyInitial: 'STC', companyColor: '#7C3AED',
    matchScore: 88, acceptanceProbability: 72, location: 'Riyadh, KSA', salary: 'SAR 20K–28K/mo', type: 'Full-time', posted: '1d ago',
    strengths: [
      { en: 'AI background aligns with product vision', ar: 'خلفية الذكاء الاصطناعي تتوافق مع رؤية المنتج' },
      { en: 'Strong analytical skills match role requirements', ar: 'المهارات التحليلية القوية تناسب متطلبات الدور' },
    ],
    weaknesses: [
      { en: 'Limited product management experience', ar: 'خبرة محدودة في إدارة المنتجات' },
      { en: 'No Agile certification', ar: 'لا توجد شهادة Agile' },
    ],
    skills: ['Product Strategy', 'AI/ML', 'Data Analysis', 'Agile'],
  },
  {
    id: 3, title: 'Machine Learning Engineer', company: 'Noon', companyInitial: 'N', companyColor: '#F59E0B',
    matchScore: 82, acceptanceProbability: 65, location: 'Dubai, UAE', salary: 'AED 22K–30K/mo', type: 'Full-time', posted: '3d ago',
    strengths: [
      { en: 'Deep learning knowledge matches 85% of requirements', ar: 'معرفة التعلم العميق تطابق 85% من المتطلبات' },
      { en: 'Strong programming fundamentals', ar: 'أساسيات برمجة قوية' },
    ],
    weaknesses: [
      { en: 'No production ML deployment experience', ar: 'لا توجد خبرة في نشر نماذج ML في الإنتاج' },
      { en: 'E-commerce domain experience missing', ar: 'تجربة مجال التجارة الإلكترونية مفقودة' },
    ],
    skills: ['Deep Learning', 'Python', 'TensorFlow', 'MLOps'],
  },
  {
    id: 4, title: 'Business Intelligence Analyst', company: 'SABIC', companyInitial: 'SB', companyColor: '#10B981',
    matchScore: 76, acceptanceProbability: 58, location: 'Riyadh, KSA', salary: 'SAR 15K–22K/mo', type: 'Full-time', posted: '5d ago',
    strengths: [
      { en: 'Strong SQL and database skills', ar: 'مهارات SQL وقواعد البيانات قوية' },
    ],
    weaknesses: [
      { en: 'No Power BI certification', ar: 'لا توجد شهادة Power BI' },
      { en: 'Limited SAP ERP exposure', ar: 'خبرة محدودة في SAP ERP' },
    ],
    skills: ['SQL', 'Power BI', 'Excel', 'Data Modeling'],
  },
  {
    id: 5, title: 'Data Engineer', company: 'Jarir', companyInitial: 'JR', companyColor: '#EF4444',
    matchScore: 71, acceptanceProbability: 49, location: 'Jeddah, KSA', salary: 'SAR 18K–25K/mo', type: 'Full-time', posted: '1w ago',
    strengths: [
      { en: 'Python programming is strong', ar: 'برمجة Python قوية' },
    ],
    weaknesses: [
      { en: 'No Spark or Kafka experience', ar: 'لا توجد خبرة في Spark أو Kafka' },
      { en: 'Missing cloud data warehouse knowledge', ar: 'معرفة مستودع البيانات السحابية مفقودة' },
    ],
    skills: ['Python', 'Apache Spark', 'Kafka', 'Airflow'],
  },
  {
    id: 6, title: 'Research Scientist – NLP', company: 'SDAIA', companyInitial: 'SD', companyColor: '#8B5CF6',
    matchScore: 68, acceptanceProbability: 41, location: 'Riyadh, KSA', salary: 'SAR 28K–40K/mo', type: 'Full-time', posted: '1w ago',
    strengths: [
      { en: 'Arabic NLP passion is a strong differentiator', ar: 'شغف معالجة اللغة الطبيعية العربية ميزة تنافسية قوية' },
    ],
    weaknesses: [
      { en: 'PhD preferred — currently completing undergrad', ar: 'يُفضَّل الدكتوراه — لا يزال في مرحلة البكالوريوس' },
      { en: 'No published research papers', ar: 'لا توجد أبحاث منشورة' },
    ],
    skills: ['NLP', 'PyTorch', 'Transformers', 'Research'],
  },
];

const skillData = [
  { name: 'Python', level: 90, required: 95 },
  { name: 'Machine Learning', level: 78, required: 85 },
  { name: 'SQL', level: 85, required: 80 },
  { name: 'Statistics', level: 68, required: 80 },
  { name: 'Cloud Platforms', level: 35, required: 70 },
];

function CircularGauge({ value, size = 160, label }: { value: number; size?: number; label: string }) {
  const [animated, setAnimated] = useState(0);
  const sw = 14;
  const radius = (size - sw) / 2;
  const circ = 2 * Math.PI * radius;
  const center = size / 2;

  useEffect(() => { const t = setTimeout(() => setAnimated(value), 200); return () => clearTimeout(t); }, [value]);

  const offset = circ - (animated / 100) * circ;
  const color = value >= 70 ? '#10B981' : value >= 50 ? '#F59E0B' : '#EF4444';
  const trackColor = value >= 70 ? 'rgba(16,185,129,0.12)' : value >= 50 ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.12)';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={center} cy={center} r={radius} fill="none" stroke={trackColor} strokeWidth={sw} />
        <circle cx={center} cy={center} r={radius} fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)' }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span style={{ fontWeight: 800, fontSize: '2rem', color: '#0F2347', letterSpacing: '-0.04em', lineHeight: 1 }}>{animated}%</span>
        <span style={{ fontSize: '0.6rem', color: '#6B7280', marginTop: '4px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
      </div>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 70 ? '#10B981' : score >= 50 ? '#F59E0B' : '#EF4444';
  const bg = score >= 70 ? 'rgba(16,185,129,0.1)' : score >= 50 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)';
  return (
    <span className="px-2 py-0.5 rounded-full" style={{ background: bg, color, fontSize: '0.75rem', fontWeight: 700 }}>
      {score}%
    </span>
  );
}

function JobModal({ job, onClose }: { job: Job; onClose: () => void }) {
  const { t, isRTL } = useLanguage();
  return (
    <AnimatePresence>
      <motion.div key="bd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(4px)' }}
        onClick={onClose} />
      <motion.div key="panel"
        initial={{ x: isRTL ? '-100%' : '100%' }} animate={{ x: 0 }} exit={{ x: isRTL ? '-100%' : '100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 30 }}
        className="fixed top-0 h-full z-50 bg-white overflow-y-auto flex flex-col"
        style={{ width: 'min(480px, 100vw)', boxShadow: isRTL ? '8px 0 40px rgba(0,0,0,0.15)' : '-8px 0 40px rgba(0,0,0,0.15)', [isRTL ? 'left' : 'right']: 0 }}
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-start justify-between">
          <div>
            <div style={{ fontWeight: 700, fontSize: '1.125rem', color: '#0F2347' }}>{job.title}</div>
            <div style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>{job.company} · {job.location}</div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors flex-shrink-0"><X size={18} /></button>
        </div>

        <div className="flex-1 px-6 py-5 space-y-5">
          <div className="p-4 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.04) 0%, rgba(124,58,237,0.04) 100%)', border: '1px solid rgba(29,78,216,0.12)' }}>
            <div className="flex items-center justify-between mb-3">
              <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F2347' }}>{t('aiMatchAnalysis')}</span>
              <Sparkles size={14} style={{ color: '#00B4D8' }} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: t('matchScore'), value: `${job.matchScore}%`, color: job.matchScore >= 70 ? '#10B981' : '#F59E0B' },
                { label: t('acceptanceProbability'), value: `${job.acceptanceProbability}%`, color: '#00B4D8' },
              ].map(m => (
                <div key={m.label} className="p-3 rounded-lg bg-white border border-gray-100 text-center">
                  <div style={{ fontWeight: 800, fontSize: '1.5rem', color: m.color, letterSpacing: '-0.04em' }}>{m.value}</div>
                  <div style={{ fontSize: '0.7rem', color: '#6B7280', marginTop: '2px' }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle size={16} style={{ color: '#10B981' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }}>{t('strengths')}</span>
            </div>
            <div className="space-y-2">
              {job.strengths.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.15)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 mt-1.5" />
                  <span style={{ fontSize: '0.8125rem', color: '#374151', lineHeight: 1.5 }}>{isRTL ? s.ar : s.en}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Weaknesses */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle size={16} style={{ color: '#F59E0B' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }}>{t('areasToImprove')}</span>
            </div>
            <div className="space-y-2">
              {job.weaknesses.map((w, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 12 : -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 + 0.2 }}
                  className="flex items-start gap-3 p-3 rounded-lg"
                  style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)' }}>
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0 mt-1.5" />
                  <span style={{ fontSize: '0.8125rem', color: '#374151', lineHeight: 1.5 }}>{isRTL ? w.ar : w.en}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '10px' }}>{t('keySkills')}</div>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(s => (
                <span key={s} className="px-3 py-1.5 rounded-full" style={{ background: '#EFF6FF', color: '#00B4D8', fontSize: '0.75rem', fontWeight: 500, border: '1px solid rgba(29,78,216,0.2)' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex gap-3">
          <button
            onClick={() => { toast.success(isRTL ? 'تم التقديم بنجاح!' : t('jobApplied'), { description: isRTL ? `تم إرسال طلبك إلى ${job.company}` : `Your application was sent to ${job.company}` }); onClose(); }}
            className="flex-1 py-2.5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all"
            style={{ background: 'linear-gradient(135deg, #00B4D8, #2563EB)', color: 'white', fontWeight: 600, fontSize: '0.875rem' }}>
            {t('applyNow')}
          </button>
          <button
            onClick={() => { toast.success(isRTL ? t('jobSaved') : t('jobSaved')); onClose(); }}
            className="px-4 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
            style={{ color: '#374151', fontWeight: 500, fontSize: '0.875rem' }}>
            {t('saveJob')}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function StudentDashboard({ subScreen, onSubNavigate }: { subScreen: string; onSubNavigate: (s: string) => void }) {
  const { t, isRTL } = useLanguage();

  // Route to sub-screens
  if (subScreen === 'skills') return <SkillsScreen />;
  if (subScreen === 'applications') return <ApplicationsScreen />;
  if (subScreen === 'courses') return <CoursesPlaceholder />;
  if (subScreen === 'jobs') return <JobsFullPage />;

  return <DashboardHome onSubNavigate={onSubNavigate} />;
}

function CoursesPlaceholder() {
  const { t, isRTL } = useLanguage();
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('courses')}</h1>
      </div>
      <div className="bg-white rounded-2xl p-10 text-center border border-gray-100">
        <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📚</div>
        <p style={{ fontWeight: 600, color: '#0F2347', marginBottom: '8px' }}>{isRTL ? 'الدورات الموصى بها' : 'Recommended Courses'}</p>
        <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '16px' }}>{isRTL ? 'اضغط على "تحليل المهارات" لعرض الدورات الموصى بها بناءً على فجوات مهاراتك' : 'Visit Skill Analysis to see course recommendations based on your skill gaps'}</p>
        <button className="px-5 py-2.5 rounded-xl text-white transition-all hover:opacity-90" style={{ background: 'linear-gradient(135deg, #00B4D8, #2563EB)', fontWeight: 600, fontSize: '0.875rem' }}>
          {isRTL ? 'استكشاف الدورات' : 'Explore Courses'}
        </button>
      </div>
    </div>
  );
}

function JobsFullPage() {
  const { t, isRTL } = useLanguage();
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;
  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('jobMatches')}</h1>
        <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>{t('aiPoweredCareer')}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {jobs.map(job => (
          <motion.div key={job.id} whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(0,0,0,0.12)' }} transition={{ duration: 0.2 }}
            onClick={() => setSelectedJob(job)}
            className="bg-white rounded-xl p-5 border border-gray-100 cursor-pointer"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${job.companyColor}15`, border: `1px solid ${job.companyColor}30` }}>
                <span style={{ fontWeight: 700, fontSize: '0.65rem', color: job.companyColor }}>{job.companyInitial}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', lineHeight: 1.3 }} className="truncate">{job.title}</div>
                  <ScoreBadge score={job.matchScore} />
                </div>
                <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '2px' }}>{job.company}</div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {[{ icon: MapPin, text: job.location }, { icon: DollarSign, text: job.salary }, { icon: Clock, text: job.posted }].map(d => (
                <div key={d.text} className="flex items-center gap-1 text-gray-500" style={{ fontSize: '0.75rem' }}>
                  <d.icon size={11} /><span>{d.text}</span>
                </div>
              ))}
            </div>
            <div className="mb-3">
              <div className="flex justify-between items-center mb-1.5">
                <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{t('acceptanceProbability')}</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#00B4D8' }}>{job.acceptanceProbability}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${job.acceptanceProbability}%` }} transition={{ duration: 1, delay: 0.2 }}
                  className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #00B4D8, #3B82F6)' }} />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {job.skills.slice(0, 2).map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full" style={{ background: '#F3F4F6', color: '#374151', fontSize: '0.65rem' }}>{s}</span>
                ))}
              </div>
              <button className="flex items-center gap-1 hover:opacity-80 transition-opacity" style={{ color: '#00B4D8', fontSize: '0.8rem', fontWeight: 500 }}>
                {t('viewReasons')} <ChevronIcon size={13} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      {selectedJob && <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
}

function DashboardHome({ onSubNavigate }: { onSubNavigate: (s: string) => void }) {
  const { t, isRTL } = useLanguage();
  const [cvState, setCvState] = useState<'idle' | 'dragging' | 'processing' | 'done'>('idle');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [processingStep, setProcessingStep] = useState(0);
  const [cvFileName, setCvFileName] = useState('');
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const processingSteps = [t('step1'), t('step2'), t('step3'), t('step4'), t('step5'), t('step6')];

  const startProcessing = () => {
    setCvState('processing');
    setProcessingStep(0);
    let step = 0;
    const interval = setInterval(() => {
      step++;
      setProcessingStep(step);
      if (step >= processingSteps.length - 1) {
        clearInterval(interval);
        setTimeout(() => setCvState('done'), 800);
      }
    }, 600);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) { setCvFileName(file.name); startProcessing(); }
    else setCvState('idle');
  }, []);

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setCvFileName(file.name); startProcessing(); }
  }, []);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('studentDashboard')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>{t('aiPoweredCareer')}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span style={{ fontSize: '0.75rem', color: '#059669', fontWeight: 600 }}>{t('profileUpdated')}</span>
        </div>
      </div>

      {/* Top Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        {/* Score Card */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div className="flex items-center gap-2 mb-5">
            <Target size={18} style={{ color: '#00B4D8' }} />
            <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('employabilityScore')}</h2>
          </div>
          <div className="flex items-center gap-6 flex-wrap">
            <CircularGauge value={78} size={160} label={t('readiness')} />
            <div className="flex-1 space-y-3 min-w-[180px]">
              {skillData.map(skill => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span style={{ fontSize: '0.75rem', color: '#374151', fontWeight: 500 }}>{skill.name}</span>
                    <span style={{ fontSize: '0.7rem', color: skill.level >= skill.required ? '#10B981' : '#F59E0B', fontWeight: 600 }}>
                      {skill.level}/{skill.required}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${skill.level}%` }} transition={{ duration: 1, delay: 0.3 }}
                      className="h-full rounded-full" style={{ background: skill.level >= skill.required ? '#10B981' : skill.level >= 60 ? '#F59E0B' : '#EF4444' }} />
                  </div>
                </div>
              ))}
              <button onClick={() => onSubNavigate('skills')}
                className="flex items-center gap-1.5 mt-2"
                style={{ fontSize: '0.8rem', color: '#00B4D8', fontWeight: 500 }}>
                {t('skillsAnalysis')} <ChevronIcon size={13} />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-gray-100">
            {[
              { label: t('topMatch'), value: '94%', icon: '🎯', color: '#10B981' },
              { label: t('applied'), value: '3', icon: '📝', color: '#00B4D8' },
              { label: t('interviews'), value: '1', icon: '🤝', color: '#7C3AED' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{s.icon}</div>
                <div style={{ fontWeight: 700, fontSize: '1.125rem', color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CV Upload */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div className="flex items-center gap-2 mb-5">
            <Upload size={18} style={{ color: '#00B4D8' }} />
            <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('cvUpload')}</h2>
          </div>

          <AnimatePresence mode="wait">
            {(cvState === 'idle' || cvState === 'dragging') && (
              <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onDragOver={e => { e.preventDefault(); setCvState('dragging'); }}
                onDragLeave={() => setCvState('idle')}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="relative rounded-xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center py-10 transition-all"
                style={{ borderColor: cvState === 'dragging' ? '#00B4D8' : '#D1D5DB', background: cvState === 'dragging' ? 'rgba(29,78,216,0.05)' : '#FAFAFA', minHeight: '220px' }}>
                <input ref={fileInputRef} type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
                <motion.div animate={{ scale: cvState === 'dragging' ? 1.1 : 1 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: cvState === 'dragging' ? 'rgba(29,78,216,0.15)' : '#EEF2FF', border: `2px solid ${cvState === 'dragging' ? '#00B4D8' : '#C7D2FE'}` }}>
                  <Upload size={24} style={{ color: '#00B4D8' }} />
                </motion.div>
                <p style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '6px' }}>
                  {cvState === 'dragging' ? t('dropHere') : t('dragDropCV')}
                </p>
                <p style={{ fontSize: '0.8125rem', color: '#6B7280', marginBottom: '16px' }}>{t('fileFormats')}</p>
                <div className="px-4 py-2 rounded-lg" style={{ background: 'rgba(29,78,216,0.08)', border: '1px solid rgba(29,78,216,0.2)' }}>
                  <span style={{ fontSize: '0.8125rem', color: '#00B4D8', fontWeight: 500 }}>{t('browseFiles')}</span>
                </div>
                <p style={{ fontSize: '0.7rem', color: '#9CA3AF', marginTop: '12px' }}>{t('aiExtracts')}</p>
              </motion.div>
            )}

            {cvState === 'processing' && (
              <motion.div key="proc" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                className="rounded-xl border border-blue-200 flex flex-col items-center justify-center py-10 px-6"
                style={{ background: 'linear-gradient(135deg, rgba(29,78,216,0.04), rgba(124,58,237,0.04))', minHeight: '220px' }}>
                <div className="relative mb-5">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'rgba(29,78,216,0.1)' }}>
                    <Sparkles size={28} style={{ color: '#00B4D8' }} className="animate-pulse" />
                  </div>
                  <div className="absolute -right-1 -top-1 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                      <Zap size={10} className="text-white" />
                    </motion.div>
                  </div>
                </div>
                <p style={{ fontWeight: 700, fontSize: '1rem', color: '#0F2347', marginBottom: '4px' }}>{t('aiProcessing')}</p>
                <p style={{ fontSize: '0.8125rem', color: '#6B7280', marginBottom: '20px' }}>{t('extractingSkills')}</p>
                <div className="w-full space-y-2">
                  {processingSteps.map((step, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: isRTL ? 10 : -10 }} animate={{ opacity: processingStep >= i ? 1 : 0.3, x: 0 }} transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-2.5">
                      <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                        style={{ background: processingStep > i ? '#10B981' : processingStep === i ? '#00B4D8' : '#E5E7EB' }}>
                        {processingStep > i && <CheckCircle size={10} className="text-white" />}
                        {processingStep === i && <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 0.6, repeat: Infinity }}>
                          <div className="w-2 h-2 rounded-full bg-white" />
                        </motion.div>}
                      </div>
                      <span style={{ fontSize: '0.75rem', color: processingStep >= i ? '#374151' : '#9CA3AF' }}>{step}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {cvState === 'done' && (
              <motion.div key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                className="rounded-xl border border-emerald-200 flex flex-col items-center justify-center py-8 px-6"
                style={{ background: 'rgba(16,185,129,0.04)', minHeight: '220px' }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: 'rgba(16,185,129,0.12)' }}>
                  <CheckCircle size={28} style={{ color: '#10B981' }} />
                </motion.div>
                <p style={{ fontWeight: 700, fontSize: '1rem', color: '#0F2347', marginBottom: '4px' }}>{t('cvAnalyzed')}</p>
                <p style={{ fontSize: '0.8125rem', color: '#6B7280', marginBottom: '4px' }}>{cvFileName || 'Ahmed_Hassan_CV.pdf'}</p>
                <p style={{ fontSize: '0.75rem', color: '#10B981', marginBottom: '16px' }}>{t('skillsExtracted')}</p>
                <div className="flex gap-2 flex-wrap justify-center">
                  {['Python ✓', 'ML ✓', 'SQL ✓'].map(s => (
                    <div key={s} className="px-3 py-1.5 rounded-full" style={{ background: 'rgba(29,78,216,0.1)', color: '#00B4D8', fontSize: '0.75rem', fontWeight: 500 }}>{s}</div>
                  ))}
                </div>
                <button onClick={() => setCvState('idle')} className="mt-4" style={{ fontSize: '0.8125rem', color: '#9CA3AF', textDecoration: 'underline' }}>
                  {t('uploadDifferent')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Jobs Grid */}
      <div>
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Briefcase size={18} style={{ color: '#00B4D8' }} />
            <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('topJobs')}</h2>
            <span className="px-2 py-0.5 rounded-full" style={{ background: '#EFF6FF', color: '#00B4D8', fontSize: '0.7rem', fontWeight: 600 }}>{t('aiRanked')}</span>
          </div>
          <button onClick={() => onSubNavigate('jobs')} className="flex items-center gap-1" style={{ fontSize: '0.8125rem', color: '#00B4D8', fontWeight: 500 }}>
            {isRTL ? 'عرض الكل ←' : 'View all →'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {jobs.slice(0, 6).map(job => (
            <motion.div key={job.id} whileHover={{ y: -5, boxShadow: '0 16px 40px rgba(0,0,0,0.12)' }} transition={{ duration: 0.2 }}
              onClick={() => setSelectedJob(job)}
              className="bg-white rounded-xl p-5 border border-gray-100 cursor-pointer"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${job.companyColor}15`, border: `1px solid ${job.companyColor}30` }}>
                  <span style={{ fontWeight: 700, fontSize: '0.65rem', color: job.companyColor }}>{job.companyInitial}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }} className="truncate">{job.title}</div>
                    <ScoreBadge score={job.matchScore} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#6B7280', marginTop: '2px' }}>{job.company}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-3">
                {[{ icon: MapPin, text: job.location }, { icon: DollarSign, text: job.salary }, { icon: Clock, text: job.posted }].map(d => (
                  <div key={d.text} className="flex items-center gap-1 text-gray-500" style={{ fontSize: '0.75rem' }}>
                    <d.icon size={11} /><span>{d.text}</span>
                  </div>
                ))}
              </div>
              <div className="mb-3">
                <div className="flex justify-between items-center mb-1.5">
                  <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{t('acceptanceProbability')}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#00B4D8' }}>{job.acceptanceProbability}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${job.acceptanceProbability}%` }} transition={{ duration: 1, delay: 0.2 }}
                    className="h-full rounded-full" style={{ background: 'linear-gradient(90deg, #00B4D8, #3B82F6)' }} />
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {job.skills.slice(0, 2).map(s => (
                    <span key={s} className="px-2 py-0.5 rounded-full" style={{ background: '#F3F4F6', color: '#374151', fontSize: '0.65rem' }}>{s}</span>
                  ))}
                </div>
                <button className="flex items-center gap-1" style={{ color: '#00B4D8', fontSize: '0.8rem', fontWeight: 500 }}>
                  {t('viewReasons')} <ChevronIcon size={13} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedJob && <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
    </div>
  );
}
