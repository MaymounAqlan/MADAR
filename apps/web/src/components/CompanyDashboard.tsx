"use client";
import { useState } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip, Legend,
} from 'recharts';
import { CheckCircle, XCircle, Calendar, AlertTriangle, ChevronRight, ChevronLeft, Users, Briefcase, TrendingUp, Star, Search, Filter, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';
import { JobPostingsScreen } from './JobPostingsScreen';

interface Applicant {
  id: number; name: string; nameAr: string; university: string; universityAr: string;
  degree: string; degreeAr: string; gpa: string; experience: string; experienceAr: string;
  avatar: string; avatarColor: string; matchScore: number;
  status: 'new' | 'reviewed' | 'shortlisted';
  missingSkills: string[]; missingSkillsAr: string[];
  skills: { subject: string; candidate: number; requirement: number }[];
}

const applicants: Applicant[] = [
  {
    id: 1, name: 'Ahmed Hassan', nameAr: 'أحمد حسن',
    university: 'KFUPM', universityAr: 'جامعة الملك فهد للبترول',
    degree: 'BS Computer Science', degreeAr: 'بكالوريوس علوم الحاسب',
    gpa: '3.8/4.0', experience: '2 internships', experienceAr: 'تدريبان',
    avatar: 'AH', avatarColor: '#00B4D8', matchScore: 94, status: 'new',
    missingSkills: ['TensorFlow Certification', 'AWS SageMaker', 'Production Deployment'],
    missingSkillsAr: ['شهادة TensorFlow', 'AWS SageMaker', 'نشر الإنتاج'],
    skills: [
      { subject: 'Python', candidate: 90, requirement: 95 },
      { subject: 'ML', candidate: 85, requirement: 90 },
      { subject: 'Data Analysis', candidate: 88, requirement: 85 },
      { subject: 'SQL', candidate: 92, requirement: 80 },
      { subject: 'Comm.', candidate: 78, requirement: 85 },
      { subject: 'Leadership', candidate: 65, requirement: 80 },
    ],
  },
  {
    id: 2, name: 'Sara Al-Otaibi', nameAr: 'سارة العتيبي',
    university: 'KAU', universityAr: 'جامعة الملك عبدالعزيز',
    degree: 'MS Data Science', degreeAr: 'ماجستير علوم البيانات',
    gpa: '3.9/4.0', experience: 'Research Assistant', experienceAr: 'مساعدة بحثية',
    avatar: 'SO', avatarColor: '#7C3AED', matchScore: 91, status: 'shortlisted',
    missingSkills: ['Industry Experience', 'Client-Facing Communication'],
    missingSkillsAr: ['خبرة صناعية', 'التواصل مع العملاء'],
    skills: [
      { subject: 'Python', candidate: 95, requirement: 95 },
      { subject: 'ML', candidate: 92, requirement: 90 },
      { subject: 'Data Analysis', candidate: 90, requirement: 85 },
      { subject: 'SQL', candidate: 75, requirement: 80 },
      { subject: 'Comm.', candidate: 70, requirement: 85 },
      { subject: 'Leadership', candidate: 72, requirement: 80 },
    ],
  },
  {
    id: 3, name: 'Mohammed Khalid', nameAr: 'محمد خالد',
    university: 'KSU', universityAr: 'جامعة الملك سعود',
    degree: 'BS Software Engineering', degreeAr: 'بكالوريوس هندسة البرمجيات',
    gpa: '3.6/4.0', experience: '1 internship, freelance', experienceAr: 'تدريب، عمل حر',
    avatar: 'MK', avatarColor: '#0891B2', matchScore: 84, status: 'reviewed',
    missingSkills: ['Statistical Modeling', 'R Programming', 'Research Methodology'],
    missingSkillsAr: ['النمذجة الإحصائية', 'لغة R', 'منهجية البحث'],
    skills: [
      { subject: 'Python', candidate: 88, requirement: 95 },
      { subject: 'ML', candidate: 79, requirement: 90 },
      { subject: 'Data Analysis', candidate: 82, requirement: 85 },
      { subject: 'SQL', candidate: 88, requirement: 80 },
      { subject: 'Comm.', candidate: 85, requirement: 85 },
      { subject: 'Leadership', candidate: 78, requirement: 80 },
    ],
  },
  {
    id: 4, name: 'Fatima Al-Rashidi', nameAr: 'فاطمة الراشدي',
    university: 'UQU', universityAr: 'جامعة أم القرى',
    degree: 'BS Mathematics', degreeAr: 'بكالوريوس رياضيات',
    gpa: '3.7/4.0', experience: 'Teaching Assistant', experienceAr: 'معيدة',
    avatar: 'FR', avatarColor: '#10B981', matchScore: 78, status: 'new',
    missingSkills: ['Python Advanced Libraries', 'ML Frameworks', 'Cloud Platforms'],
    missingSkillsAr: ['مكتبات Python المتقدمة', 'أطر التعلم الآلي', 'المنصات السحابية'],
    skills: [
      { subject: 'Python', candidate: 72, requirement: 95 },
      { subject: 'ML', candidate: 68, requirement: 90 },
      { subject: 'Data Analysis', candidate: 85, requirement: 85 },
      { subject: 'SQL', candidate: 70, requirement: 80 },
      { subject: 'Comm.', candidate: 90, requirement: 85 },
      { subject: 'Leadership', candidate: 88, requirement: 80 },
    ],
  },
  {
    id: 5, name: 'Omar Al-Zahrani', nameAr: 'عمر الزهراني',
    university: 'NU', universityAr: 'جامعة نيوم',
    degree: 'BS AI & Robotics', degreeAr: 'بكالوريوس ذكاء اصطناعي وروبوتات',
    gpa: '3.5/4.0', experience: 'Startup co-founder', experienceAr: 'مؤسس مشارك لشركة ناشئة',
    avatar: 'OZ', avatarColor: '#F59E0B', matchScore: 71, status: 'reviewed',
    missingSkills: ['Statistical Methods', 'SQL Proficiency', 'Business Analytics'],
    missingSkillsAr: ['الأساليب الإحصائية', 'إتقان SQL', 'تحليل الأعمال'],
    skills: [
      { subject: 'Python', candidate: 85, requirement: 95 },
      { subject: 'ML', candidate: 80, requirement: 90 },
      { subject: 'Data Analysis', candidate: 62, requirement: 85 },
      { subject: 'SQL', candidate: 55, requirement: 80 },
      { subject: 'Comm.', candidate: 88, requirement: 85 },
      { subject: 'Leadership', candidate: 92, requirement: 80 },
    ],
  },
];

const scoreColor = (s: number) => s >= 85 ? '#10B981' : s >= 70 ? '#F59E0B' : '#EF4444';
const scoreBg = (s: number) => s >= 85 ? 'rgba(16,185,129,0.1)' : s >= 70 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)';

const statusCfg = {
  new: { en: 'New', ar: 'جديد', color: '#00B4D8', bg: 'rgba(29,78,216,0.1)' },
  reviewed: { en: 'Reviewed', ar: 'مراجَع', color: '#6B7280', bg: 'rgba(107,114,128,0.1)' },
  shortlisted: { en: 'Shortlisted', ar: 'مختصَر', color: '#10B981', bg: 'rgba(16,185,129,0.1)' },
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-3" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)', fontSize: '0.8125rem' }}>
        <p style={{ fontWeight: 600, color: '#0F2347', marginBottom: '4px' }}>{payload[0]?.payload?.subject}</p>
        {payload.map((p: any) => <p key={p.name} style={{ color: p.color }}>{p.name}: <strong>{p.value}%</strong></p>)}
      </div>
    );
  }
  return null;
};

export function CompanyDashboard({ subScreen }: { subScreen: string }) {
  if (subScreen === 'jobPostings') return <JobPostingsScreen />;
  return <RecruitmentDashboard subScreen={subScreen} />;
}

function RecruitmentDashboard({ subScreen }: { subScreen: string }) {
  const { t, isRTL, lang } = useLanguage();
  const [selectedId, setSelectedId] = useState(1);
  const selected = applicants.find(a => a.id === selectedId)!;
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const handleAction = (action: 'accept' | 'reject' | 'interview') => {
    const name = isRTL ? selected.nameAr : selected.name;
    if (action === 'accept') {
      toast.success(t('applicationAccepted'), { description: `${name} ${t('movedToInterview')}` });
    } else if (action === 'interview') {
      toast.success(t('interviewRequested'), { description: `${t('calendarInvite')} ${name}.` });
    } else {
      toast.error(t('applicationRejected'), { description: `${name}'s ${t('applicationArchived')}` });
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-5 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('recruitmentDashboard')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>
            {isRTL ? 'عالم بيانات أول ·' : 'Senior Data Scientist ·'} {t('postedDaysAgo')} · {t('applicantsTotal')}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            style={{ fontSize: '0.875rem', color: '#374151' }}>
            <Filter size={15} />{t('filter')}
          </button>
          <button
            onClick={() => toast.info(isRTL ? 'جاري فتح محرر الإعلان...' : 'Opening job editor...', { description: isRTL ? 'يمكنك تعديل تفاصيل الوظيفة' : 'Edit job posting details' })}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-all"
            style={{ background: 'linear-gradient(135deg, #0F2347, #00B4D8)', color: 'white', fontSize: '0.875rem' }}>
            <Briefcase size={15} />{t('editPosting')}
          </button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-5">
        {[
          { label: t('totalApplicants'), value: '48', icon: Users, color: '#00B4D8', bg: '#EFF6FF' },
          { label: t('avgMatchScore'), value: '76%', icon: Star, color: '#10B981', bg: '#F0FDF4' },
          { label: t('shortlisted'), value: '12', icon: CheckCircle, color: '#7C3AED', bg: '#F5F3FF' },
          { label: t('interviews'), value: '4', icon: Calendar, color: '#F59E0B', bg: '#FFFBEB' },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                <Icon size={16} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 700, fontSize: '1.375rem', color: '#0F2347' }}>{s.value}</div>
              <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Split Pane */}
      <div className="flex flex-col lg:flex-row gap-5">
        {/* Left: Applicant List */}
        <div className="lg:w-[340px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div className="px-4 py-4 border-b border-gray-100">
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '10px' }}>
              {t('shortlistedCandidates')} <span style={{ color: '#6B7280' }}>({applicants.length})</span>
            </div>
            <div className="relative">
              <Search size={14} className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ [isRTL ? 'right' : 'left']: '12px' }} />
              <input placeholder={t('searchCandidates')}
                className="w-full rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                style={{ [isRTL ? 'paddingRight' : 'paddingLeft']: '2rem', [isRTL ? 'paddingLeft' : 'paddingRight']: '0.75rem', paddingTop: '0.45rem', paddingBottom: '0.45rem', fontSize: '0.8125rem' }}
              />
            </div>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: '600px' }}>
            {applicants.map(applicant => {
              const isSelected = applicant.id === selectedId;
              const cfg = statusCfg[applicant.status];
              return (
                <motion.button key={applicant.id} onClick={() => setSelectedId(applicant.id)}
                  className="w-full text-left rtl:text-right px-4 py-4 border-b border-gray-50 transition-colors"
                  style={{ background: isSelected ? 'rgba(29,78,216,0.04)' : 'white' }}
                  whileHover={{ backgroundColor: isSelected ? 'rgba(29,78,216,0.06)' : 'rgba(249,250,251,1)' }}>
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: `${applicant.avatarColor}18`, border: `2px solid ${isSelected ? applicant.avatarColor : 'transparent'}` }}>
                        <span style={{ fontWeight: 700, fontSize: '0.6875rem', color: applicant.avatarColor }}>{applicant.avatar}</span>
                      </div>
                      {applicant.status === 'shortlisted' && <div className="absolute -right-0.5 -top-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0F2347' }} className="truncate">
                          {isRTL ? applicant.nameAr : applicant.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full flex-shrink-0"
                          style={{ background: scoreBg(applicant.matchScore), color: scoreColor(applicant.matchScore), fontSize: '0.7rem', fontWeight: 700 }}>
                          {applicant.matchScore}%
                        </span>
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }} className="truncate">
                        {isRTL ? applicant.universityAr : applicant.university} · {applicant.gpa}
                      </div>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="px-1.5 py-0.5 rounded"
                          style={{ background: cfg.bg, color: cfg.color, fontSize: '0.6rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                          {isRTL ? cfg.ar : cfg.en}
                        </span>
                        <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{isRTL ? applicant.experienceAr : applicant.experience}</span>
                      </div>
                    </div>
                    {isSelected && <ChevronIcon size={16} style={{ color: '#00B4D8', flexShrink: 0 }} />}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Detail Pane */}
        <AnimatePresence mode="wait">
          <motion.div key={selectedId} initial={{ opacity: 0, x: isRTL ? -20 : 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="flex-1 bg-white rounded-2xl border border-gray-100 overflow-hidden"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            {/* Candidate Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between flex-wrap gap-3"
              style={{ background: 'linear-gradient(135deg, rgba(10,31,68,0.02), rgba(29,78,216,0.03))' }}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                  style={{ background: `${selected.avatarColor}18`, border: `2px solid ${selected.avatarColor}40` }}>
                  <span style={{ fontWeight: 800, fontSize: '0.9375rem', color: selected.avatarColor }}>{selected.avatar}</span>
                </div>
                <div>
                  <h2 style={{ fontWeight: 700, fontSize: '1.125rem', color: '#0F2347' }}>{isRTL ? selected.nameAr : selected.name}</h2>
                  <p style={{ fontSize: '0.8125rem', color: '#6B7280' }}>
                    {isRTL ? selected.degreeAr : selected.degree} · {isRTL ? selected.universityAr : selected.university}
                  </p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span style={{ fontSize: '0.75rem', color: '#374151' }}>GPA: <strong>{selected.gpa}</strong></span>
                    <span style={{ fontSize: '0.75rem', color: '#374151' }}>{isRTL ? selected.experienceAr : selected.experience}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-center px-4 py-2 rounded-xl"
                  style={{ background: scoreBg(selected.matchScore), border: `1px solid ${scoreColor(selected.matchScore)}30` }}>
                  <div style={{ fontWeight: 800, fontSize: '1.75rem', color: scoreColor(selected.matchScore), letterSpacing: '-0.04em', lineHeight: 1 }}>{selected.matchScore}%</div>
                  <div style={{ fontSize: '0.65rem', color: '#6B7280', marginTop: '2px' }}>{isRTL ? 'تطابق AI' : 'AI Match'}</div>
                </div>
                <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-400"><MoreVertical size={18} /></button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 xl:grid-cols-2 gap-6">
              {/* Radar Chart */}
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '16px' }}>{t('skillOverlap')}</div>
                <div style={{ height: '280px' }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={selected.skills}>
                      <PolarGrid stroke="#E5E7EB" />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6B7280' }} />
                      <Radar name={isRTL ? t('candidateLabel') : 'Candidate'} dataKey="candidate" stroke="#00B4D8" fill="#00B4D8" fillOpacity={0.15} strokeWidth={2} />
                      <Radar name={isRTL ? t('jobRequirement') : 'Job Requirement'} dataKey="requirement" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} strokeDasharray="4 2" />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend formatter={(v) => <span style={{ fontSize: '0.75rem', color: '#374151' }}>{v}</span>} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Skills + Missing */}
              <div className="space-y-5">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '12px' }}>{t('skillScores')}</div>
                  <div className="space-y-3">
                    {selected.skills.map(skill => {
                      const gap = skill.candidate - skill.requirement;
                      const barColor = gap >= 0 ? '#10B981' : gap >= -10 ? '#F59E0B' : '#EF4444';
                      return (
                        <div key={skill.subject}>
                          <div className="flex justify-between items-center mb-1.5">
                            <span style={{ fontSize: '0.8rem', color: '#374151', fontWeight: 500 }}>{skill.subject}</span>
                            <div className="flex items-center gap-2">
                              <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{t('required')}: {skill.requirement}%</span>
                              <span className="px-1.5 py-0.5 rounded" style={{ background: `${barColor}15`, color: barColor, fontSize: '0.7rem', fontWeight: 700 }}>{skill.candidate}%</span>
                            </div>
                          </div>
                          <div className="relative h-2 rounded-full bg-gray-100 overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${skill.candidate}%` }} transition={{ duration: 0.8, delay: 0.1 }}
                              className="absolute top-0 h-full rounded-full" style={{ background: barColor, [isRTL ? 'right' : 'left']: 0 }} />
                            <div className="absolute top-0 h-full w-0.5" style={{ [isRTL ? 'right' : 'left']: `${skill.requirement}%`, background: 'rgba(0,0,0,0.2)' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Missing Skills */}
                {selected.missingSkills.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle size={15} style={{ color: '#EF4444' }} />
                      <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347' }}>{t('missingRequirements')}</span>
                    </div>
                    <div className="space-y-1.5">
                      {(isRTL ? selected.missingSkillsAr : selected.missingSkills).map(skill => (
                        <div key={skill} className="flex items-center gap-2.5 px-3 py-2 rounded-lg"
                          style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)' }}>
                          <XCircle size={13} style={{ color: '#EF4444', flexShrink: 0 }} />
                          <span style={{ fontSize: '0.8125rem', color: '#374151' }}>{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="px-6 py-5 border-t border-gray-100 flex flex-wrap gap-3">
              <button onClick={() => handleAction('accept')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all"
                style={{ background: 'linear-gradient(135deg, #059669, #10B981)', color: 'white', fontWeight: 600, fontSize: '0.875rem', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}>
                <CheckCircle size={16} />{t('accept')}
              </button>
              <button onClick={() => handleAction('interview')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl hover:opacity-90 active:scale-[0.98] transition-all"
                style={{ background: 'linear-gradient(135deg, #00B4D8, #2563EB)', color: 'white', fontWeight: 600, fontSize: '0.875rem', boxShadow: '0 4px 12px rgba(29,78,216,0.3)' }}>
                <Calendar size={16} />{t('requestInterview')}
              </button>
              <button onClick={() => handleAction('reject')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-red-200 hover:bg-red-50 transition-colors"
                style={{ color: '#EF4444', fontWeight: 600, fontSize: '0.875rem' }}>
                <XCircle size={16} />{t('reject')}
              </button>
              <button
                onClick={() => toast.info(isRTL ? 'جاري فتح الملف الكامل...' : 'Opening full profile...', { description: isRTL ? 'عرض تفاصيل المرشح الكاملة' : 'Viewing complete candidate profile' })}
                className="ml-auto px-5 py-2.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
                style={{ color: '#374151', fontWeight: 500, fontSize: '0.875rem' }}>
                {t('viewFullProfile')}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
