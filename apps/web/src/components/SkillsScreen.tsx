"use client";
import { useState } from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import { Layers, TrendingUp, BookMarked, Download, ChevronRight, ChevronLeft, Flame, CheckCircle, Clock, Star, Zap, Target, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';

const skillRadar = [
  { subject: 'Python', score: 90, market: 95 },
  { subject: 'ML/AI', score: 78, market: 90 },
  { subject: 'SQL', score: 85, market: 80 },
  { subject: 'Statistics', score: 68, market: 82 },
  { subject: 'Cloud', score: 35, market: 75 },
  { subject: 'Comm.', score: 80, market: 85 },
];

const skillBars = [
  { name: 'Python', score: 90, required: 95, category: 'strong' },
  { name: 'SQL', score: 85, required: 80, category: 'strong' },
  { name: 'Machine Learning', score: 78, required: 85, category: 'developing' },
  { name: 'Communication', score: 80, required: 85, category: 'developing' },
  { name: 'Statistics', score: 68, required: 82, category: 'developing' },
  { name: 'Data Visualization', score: 72, required: 78, category: 'developing' },
  { name: 'Cloud Platforms', score: 35, required: 75, category: 'missing' },
  { name: 'TensorFlow', score: 28, required: 70, category: 'missing' },
  { name: 'MLOps', score: 20, required: 65, category: 'missing' },
];

const courses = [
  {
    id: 1, title: 'AWS Machine Learning Specialty', provider: 'Amazon Web Services',
    hours: 40, level: 'intermediate', status: 'recommended', price: 'Free',
    skills: ['Cloud ML', 'SageMaker', 'AWS'], color: '#F59E0B', icon: '☁️',
    impact: 'Fills Cloud Platforms gap — boosts score by +12%',
  },
  {
    id: 2, title: 'Deep Learning Specialization', provider: 'Coursera · DeepLearning.AI',
    hours: 80, level: 'intermediate', status: 'recommended', price: 'Free Audit',
    skills: ['TensorFlow', 'Neural Networks', 'Deep Learning'], color: '#00B4D8', icon: '🧠',
    impact: 'Covers TensorFlow & MLOps gaps — boosts score by +10%',
  },
  {
    id: 3, title: 'Advanced Statistics for Data Science', provider: 'edX · MIT',
    hours: 35, level: 'advanced', status: 'inProgress', price: 'Free',
    skills: ['Bayesian Statistics', 'Hypothesis Testing'], color: '#7C3AED', icon: '📊',
    impact: 'Closes Statistics gap — boosts score by +8%',
  },
  {
    id: 4, title: 'MLOps: Machine Learning Operations', provider: 'Google Cloud Skills Boost',
    hours: 25, level: 'intermediate', status: 'recommended', price: 'Free',
    skills: ['Kubernetes', 'Docker', 'CI/CD', 'MLflow'], color: '#10B981', icon: '⚙️',
    impact: 'Addresses MLOps gap — boosts score by +7%',
  },
];

const trendingSkills = [
  { name: 'LLM Fine-tuning', growth: '+340%', demand: 96, hot: true },
  { name: 'RAG Systems', growth: '+280%', demand: 92, hot: true },
  { name: 'Vector Databases', growth: '+210%', demand: 88, hot: true },
  { name: 'MLOps & Kubeflow', growth: '+145%', demand: 85, hot: false },
  { name: 'Reinforcement Learning', growth: '+120%', demand: 79, hot: false },
  { name: 'Responsible AI', growth: '+98%', demand: 76, hot: false },
];

const categoryColor = (cat: string) =>
  cat === 'strong' ? '#10B981' : cat === 'developing' ? '#F59E0B' : '#EF4444';
const categoryBg = (cat: string) =>
  cat === 'strong' ? 'rgba(16,185,129,0.1)' : cat === 'developing' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.08)';

export function SkillsScreen() {
  const { t, isRTL } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'trending'>('overview');

  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  const strong = skillBars.filter(s => s.category === 'strong').length;
  const developing = skillBars.filter(s => s.category === 'developing').length;
  const missing = skillBars.filter(s => s.category === 'missing').length;

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('skillsAnalysis')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>{t('aiPoweredCareer')}</p>
        </div>
        <button
          onClick={() => toast.success(isRTL ? 'جاري تحميل التقرير...' : 'Downloading skills report...', { description: isRTL ? 'سيبدأ التنزيل قريباً' : 'Your PDF will be ready shortly' })}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
          style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}
        >
          <Download size={15} />
          {t('downloadReport')}
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: t('marketAlignment'), value: '73%', icon: Target, color: '#00B4D8', bg: '#EFF6FF' },
          { label: t('strongSkills'), value: `${strong}`, icon: CheckCircle, color: '#10B981', bg: '#F0FDF4' },
          { label: t('developingSkills'), value: `${developing}`, icon: TrendingUp, color: '#F59E0B', bg: '#FFFBEB' },
          { label: t('missingSkills'), value: `${missing}`, icon: AlertTriangle, color: '#EF4444', bg: '#FEF2F2' },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-xl p-4 border border-gray-100" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: s.bg }}>
                <Icon size={16} style={{ color: s.color }} />
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.5rem', color: '#0F2347' }}>{s.value}</div>
              <div style={{ fontSize: '0.7rem', color: '#6B7280', marginTop: '2px' }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 p-1 bg-gray-100 rounded-xl w-fit">
        {([
          { id: 'overview', label: t('yourSkillProfile') },
          { id: 'courses', label: t('learningPath') },
          { id: 'trending', label: t('trendingSkills') },
        ] as const).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="px-4 py-2 rounded-lg transition-all"
            style={{
              background: activeTab === tab.id ? 'white' : 'transparent',
              color: activeTab === tab.id ? '#0F2347' : '#6B7280',
              fontWeight: activeTab === tab.id ? 600 : 400,
              fontSize: '0.8125rem',
              boxShadow: activeTab === tab.id ? '0 1px 4px rgba(0,0,0,0.08)' : 'none',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          {/* Radar Chart */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '16px' }}>{t('yourSkillProfile')}</div>
            <div style={{ height: '280px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillRadar}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#6B7280' }} />
                  <Radar name={isRTL ? 'مهاراتك' : 'Your Skills'} dataKey="score" stroke="#00B4D8" fill="#00B4D8" fillOpacity={0.18} strokeWidth={2} />
                  <Radar name={isRTL ? 'متطلبات السوق' : 'Market Demand'} dataKey="market" stroke="#10B981" fill="#10B981" fillOpacity={0.1} strokeWidth={2} strokeDasharray="4 2" />
                  <Tooltip formatter={(v) => [`${v}%`]} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Skill Breakdown */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '16px' }}>{t('skillsOverview')}</div>
            <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
              {skillBars.map((skill) => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: categoryColor(skill.category) }} />
                      <span style={{ fontSize: '0.8rem', color: '#374151', fontWeight: 500 }}>{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>{t('required')}: {skill.required}%</span>
                      <span className="px-1.5 py-0.5 rounded" style={{ background: categoryBg(skill.category), color: categoryColor(skill.category), fontSize: '0.7rem', fontWeight: 700 }}>
                        {skill.score}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-2 rounded-full bg-gray-100 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.score}%` }}
                      transition={{ duration: 0.9, delay: 0.1 }}
                      className="absolute top-0 h-full rounded-full"
                      style={{ background: categoryColor(skill.category), [isRTL ? 'right' : 'left']: 0 }}
                    />
                    <div className="absolute top-0 h-full w-0.5 bg-gray-400/40" style={{ [isRTL ? 'right' : 'left']: `${skill.required}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COURSES TAB */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((course) => (
            <motion.div key={course.id} whileHover={{ y: -3 }} transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl p-5 border border-gray-100"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${course.color}15` }}>
                  {course.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', lineHeight: 1.3 }}>{course.title}</div>
                    <span className="px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: course.status === 'inProgress' ? 'rgba(16,185,129,0.1)' : 'rgba(29,78,216,0.1)', color: course.status === 'inProgress' ? '#10B981' : '#00B4D8', fontSize: '0.65rem', fontWeight: 700 }}>
                      {course.status === 'inProgress' ? t('inProgress') : t('recommended')}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>{course.provider}</div>
                </div>
              </div>

              {/* Impact Banner */}
              <div className="mb-4 px-3 py-2.5 rounded-xl flex items-start gap-2"
                style={{ background: 'rgba(29,78,216,0.05)', border: '1px solid rgba(29,78,216,0.12)' }}>
                <Zap size={14} style={{ color: '#00B4D8', flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '0.75rem', color: '#00B4D8', fontWeight: 500, lineHeight: 1.4 }}>{course.impact}</span>
              </div>

              {/* Meta */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 text-gray-500" style={{ fontSize: '0.75rem' }}>
                  <Clock size={12} />
                  <span>{course.hours} {t('hoursEstimate')}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-500" style={{ fontSize: '0.75rem' }}>
                  <Star size={12} />
                  <span>{isRTL ? (course.level === 'intermediate' ? 'متوسط' : 'متقدم') : course.level}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full" style={{ background: '#F0FDF4', color: '#10B981', fontSize: '0.65rem', fontWeight: 600 }}>
                  {course.price}
                </span>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {course.skills.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-full" style={{ background: '#F3F4F6', color: '#374151', fontSize: '0.7rem' }}>{s}</span>
                ))}
              </div>

              {/* Action */}
              <button
                onClick={() => toast.success(
                  isRTL ? 'تم التسجيل في الدورة!' : 'Enrolled in course!',
                  { description: isRTL ? `سيتم إرسال رابط الدورة "${course.title}" إلى بريدك الإلكتروني` : `"${course.title}" link sent to your email` }
                )}
                className="w-full py-2.5 rounded-xl transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ background: course.status === 'inProgress' ? `linear-gradient(135deg, #10B981, #059669)` : `linear-gradient(135deg, ${course.color}, ${course.color}CC)`, color: 'white', fontWeight: 600, fontSize: '0.875rem' }}
              >
                {course.status === 'inProgress' ? t('continueLearning') : t('startLearning')}
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* TRENDING TAB */}
      {activeTab === 'trending' && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '16px' }}>{t('trendingSkills')}</div>
            <div className="space-y-4">
              {trendingSkills.map((skill, i) => (
                <motion.div key={skill.name} initial={{ opacity: 0, x: isRTL ? 20 : -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: skill.hot ? 'rgba(239,68,68,0.1)' : 'rgba(29,78,216,0.08)' }}>
                    {skill.hot ? <Flame size={15} style={{ color: '#EF4444' }} /> : <TrendingUp size={15} style={{ color: '#00B4D8' }} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontWeight: 500, fontSize: '0.875rem', color: '#0F2347' }}>{skill.name}</span>
                      <div className="flex items-center gap-2">
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#10B981' }}>{skill.growth}</span>
                        {skill.hot && (
                          <span className="px-1.5 py-0.5 rounded" style={{ background: '#FEE2E2', color: '#DC2626', fontSize: '0.6rem', fontWeight: 700 }}>
                            {isRTL ? 'رائج' : 'HOT'}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.demand}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: skill.hot ? 'linear-gradient(90deg, #F59E0B, #EF4444)' : 'linear-gradient(90deg, #00B4D8, #3B82F6)' }}
                      />
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#9CA3AF', marginTop: '4px' }}>{isRTL ? 'الطلب في السوق:' : 'Market demand:'} {skill.demand}%</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bar chart of demand */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: '#0F2347', marginBottom: '4px' }}>{isRTL ? 'نمو الطلب على المهارات' : 'Skills Demand Growth'}</div>
            <p style={{ fontSize: '0.75rem', color: '#6B7280', marginBottom: '16px' }}>{isRTL ? 'معدل النمو السنوي في سوق العمل' : 'Year-over-year demand growth in the job market'}</p>
            <div style={{ height: '280px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendingSkills} margin={{ top: 5, right: 10, left: -10, bottom: 5 }} layout={isRTL ? 'vertical' : 'horizontal'}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                  {isRTL ? (
                    <>
                      <XAxis type="number" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={v => `${v}%`} />
                      <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: '#6B7280' }} width={100} />
                    </>
                  ) : (
                    <>
                      <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#6B7280' }} />
                      <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} tickFormatter={v => `${v}%`} />
                    </>
                  )}
                  <Tooltip formatter={(v) => [`${v}%`, isRTL ? 'الطلب' : 'Demand']} />
                  <Bar dataKey="demand" fill="#00B4D8" radius={[4, 4, 0, 0]} maxBarSize={30} opacity={0.85} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
