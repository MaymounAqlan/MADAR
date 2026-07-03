"use client";
import { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import { TrendingUp, TrendingDown, GraduationCap, Briefcase, AlertTriangle, BookOpen, BarChart3, ChevronDown, Info, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { useLanguage } from '../i18n/LanguageContext';

const departments = {
  en: ['CS', 'Engineering', 'Business', 'Sciences', 'Arts'],
  ar: ['علوم الحاسب', 'هندسة', 'أعمال', 'علوم', 'فنون'],
};

const skillGapData: { skill: { en: string; ar: string }; gaps: number[] }[] = [
  { skill: { en: 'AI & Machine Learning', ar: 'الذكاء الاصطناعي والتعلم الآلي' }, gaps: [15, 42, 68, 38, 85] },
  { skill: { en: 'Cloud Computing', ar: 'الحوسبة السحابية' }, gaps: [22, 35, 55, 45, 88] },
  { skill: { en: 'Data Science', ar: 'علوم البيانات' }, gaps: [18, 48, 52, 30, 92] },
  { skill: { en: 'Cybersecurity', ar: 'الأمن السيبراني' }, gaps: [28, 38, 60, 42, 78] },
  { skill: { en: 'Programming', ar: 'البرمجة' }, gaps: [12, 25, 72, 50, 95] },
  { skill: { en: 'Business Analysis', ar: 'تحليل الأعمال' }, gaps: [55, 65, 12, 60, 70] },
  { skill: { en: 'Communication', ar: 'التواصل' }, gaps: [42, 38, 22, 35, 18] },
  { skill: { en: 'Project Management', ar: 'إدارة المشاريع' }, gaps: [35, 28, 18, 40, 55] },
];

const departmentData = [
  { dept: { en: 'Computer Science', ar: 'علوم الحاسب' }, rate: 91, readiness: 82, graduates: 428, trend: 'up' },
  { dept: { en: 'Engineering', ar: 'الهندسة' }, rate: 84, readiness: 76, graduates: 612, trend: 'up' },
  { dept: { en: 'Business Admin.', ar: 'إدارة الأعمال' }, rate: 73, readiness: 68, graduates: 895, trend: 'down' },
  { dept: { en: 'Data Science', ar: 'علوم البيانات' }, rate: 96, readiness: 89, graduates: 178, trend: 'up' },
  { dept: { en: 'Sciences', ar: 'العلوم' }, rate: 62, readiness: 61, graduates: 320, trend: 'down' },
  { dept: { en: 'Arts & Humanities', ar: 'الفنون والإنسانيات' }, rate: 45, readiness: 44, graduates: 275, trend: 'down' },
];

const skillDemandData = [
  { name: 'AI & ML', nameAr: 'ذكاء اصطناعي', demand: 94, supply: 52, gap: 42 },
  { name: 'Cloud Ops', nameAr: 'سحابة', demand: 88, supply: 45, gap: 43 },
  { name: 'Data Eng.', nameAr: 'بيانات', demand: 82, supply: 48, gap: 34 },
  { name: 'Cybersec.', nameAr: 'أمن', demand: 79, supply: 51, gap: 28 },
  { name: 'DevOps', nameAr: 'DevOps', demand: 76, supply: 55, gap: 21 },
  { name: 'UX Design', nameAr: 'تصميم', demand: 71, supply: 58, gap: 13 },
  { name: 'Business BI', nameAr: 'تحليل أعمال', demand: 68, supply: 62, gap: 6 },
];

function getGapStyle(gap: number) {
  if (gap >= 75) return { bg: '#FEE2E2', text: '#991B1B', border: '#FECACA' };
  if (gap >= 55) return { bg: '#FEF3C7', text: '#92400E', border: '#FDE68A' };
  if (gap >= 35) return { bg: '#FEF9C3', text: '#713F12', border: '#FEF08A' };
  if (gap >= 20) return { bg: '#DCFCE7', text: '#14532D', border: '#BBF7D0' };
  return { bg: '#F0FDF4', text: '#166534', border: '#BBF7D0' };
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-3" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.12)', minWidth: '160px' }}>
        <p style={{ fontWeight: 600, color: '#0F2347', marginBottom: '6px', fontSize: '0.875rem' }}>{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex justify-between items-center gap-4">
            <span style={{ fontSize: '0.75rem', color: '#6B7280' }}>{p.name}</span>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: p.fill }}>{p.value}%</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export function UniversityDashboard({ subScreen }: { subScreen: string }) {
  const { t, isRTL, lang } = useLanguage();
  const [selectedDept, setSelectedDept] = useState<string | null>(null);

  const overallRate = Math.round(departmentData.reduce((a, b) => a + b.rate, 0) / departmentData.length);
  const avgReadiness = Math.round(departmentData.reduce((a, b) => a + b.readiness, 0) / departmentData.length);
  const totalGrads = departmentData.reduce((a, b) => a + b.graduates, 0);

  const deptLabels = isRTL ? departments.ar : departments.en;

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 style={{ fontWeight: 700, fontSize: '1.5rem', color: '#0F2347' }}>{t('universityAnalytics')}</h1>
          <p style={{ fontSize: '0.875rem', color: '#6B7280', marginTop: '2px' }}>
            {isRTL ? 'جامعة الملك عبدالعزيز ·' : 'King Abdulaziz University ·'} {t('academicYear')}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
            style={{ fontSize: '0.875rem', color: '#374151' }}>
            <ChevronDown size={14} /> {isRTL ? '2024–2025' : '2024–2025'}
          </button>
          <button
            onClick={() => toast.success(isRTL ? 'جاري تصدير التقرير...' : 'Exporting report...', { description: isRTL ? 'سيتم تنزيل ملف PDF' : 'PDF will download shortly' })}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-90 transition-all"
            style={{ background: 'linear-gradient(135deg, #0F2347, #00B4D8)', color: 'white', fontSize: '0.875rem' }}>
            <Download size={14} />{t('exportReport')}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: t('overallEmployment'), value: `${overallRate}%`, sub: '+5.2%', trend: true, icon: Briefcase, color: '#10B981', bg: '#F0FDF4' },
          { label: t('avgStudentReadiness'), value: `${avgReadiness}%`, sub: '+3.1%', trend: true, icon: GraduationCap, color: '#00B4D8', bg: '#EFF6FF' },
          { label: t('totalGraduates'), value: totalGrads.toLocaleString(), sub: `6 ${t('deptsTracked')}`, trend: false, icon: BookOpen, color: '#7C3AED', bg: '#F5F3FF' },
          { label: t('criticalGaps'), value: '3', sub: t('criticalRequiresAction'), trend: false, icon: AlertTriangle, color: '#F59E0B', bg: '#FFFBEB' },
        ].map(card => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-5 border border-gray-100" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.05)' }}>
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: card.bg }}>
                  <Icon size={17} style={{ color: card.color }} />
                </div>
                {card.trend && (
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: 'rgba(16,185,129,0.08)' }}>
                    <TrendingUp size={11} style={{ color: '#10B981' }} />
                    <span style={{ fontSize: '0.65rem', color: '#10B981', fontWeight: 600 }}>{card.sub}</span>
                  </div>
                )}
              </div>
              <div style={{ fontWeight: 800, fontSize: '1.75rem', color: '#0F2347', letterSpacing: '-0.04em', lineHeight: 1 }}>{card.value}</div>
              <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '4px' }}>{card.label}</div>
              {!card.trend && <div style={{ fontSize: '0.7rem', color: '#9CA3AF', marginTop: '4px' }}>{card.sub}</div>}
            </motion.div>
          );
        })}
      </div>

      {/* Department Table */}
      <div className="bg-white rounded-2xl border border-gray-100 mb-6 overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 size={17} style={{ color: '#00B4D8' }} />
            <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('departmentPerformance')}</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#F9FAFB' }}>
                {[isRTL ? 'القسم' : 'Department', t('overallEmployment'), t('avgStudentReadiness'), t('totalGraduates'), isRTL ? 'الاتجاه' : 'Trend', ''].map(h => (
                  <th key={h} className="px-5 py-3 text-left rtl:text-right"
                    style={{ fontSize: '0.7rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {departmentData.map(dept => (
                <tr key={dept.dept.en} className="border-t border-gray-50 hover:bg-blue-50/30 transition-colors cursor-pointer">
                  <td className="px-5 py-3.5">
                    <span style={{ fontWeight: 500, fontSize: '0.875rem', color: '#0F2347' }}>{isRTL ? dept.dept.ar : dept.dept.en}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-gray-100 max-w-[100px]">
                        <div className="h-full rounded-full" style={{ width: `${dept.rate}%`, background: dept.rate >= 80 ? '#10B981' : dept.rate >= 65 ? '#F59E0B' : '#EF4444' }} />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem', color: dept.rate >= 80 ? '#10B981' : dept.rate >= 65 ? '#D97706' : '#EF4444', minWidth: '36px' }}>{dept.rate}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-gray-100 max-w-[100px]">
                        <div className="h-full rounded-full" style={{ width: `${dept.readiness}%`, background: '#00B4D8', opacity: 0.7 }} />
                      </div>
                      <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#00B4D8', minWidth: '36px' }}>{dept.readiness}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span style={{ fontSize: '0.875rem', color: '#374151', fontWeight: 500 }}>{dept.graduates.toLocaleString()}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    {dept.trend === 'up' ? (
                      <div className="flex items-center gap-1" style={{ color: '#10B981' }}>
                        <TrendingUp size={14} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{t('improving')}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1" style={{ color: '#EF4444' }}>
                        <TrendingDown size={14} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{t('declining')}</span>
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => toast.info(isRTL ? 'جاري فتح تفاصيل القسم...' : 'Opening department details...', { description: isRTL ? dept.dept.ar : dept.dept.en })}
                      className="px-3 py-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                      style={{ fontSize: '0.75rem', color: '#374151' }}>
                      {t('viewDetails')}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Heatmap + Bar Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Heatmap */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div className="px-6 py-4 border-b border-gray-100">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('curriculumHeatmap')}</h2>
                <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>{t('skillGapSubtitle')}</p>
              </div>
              <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400"><Info size={15} /></button>
            </div>
          </div>
          <div className="p-5 overflow-x-auto">
            {/* Legend */}
            <div className="flex flex-wrap gap-3 mb-4">
              {[
                { label: t('gapLegendCritical'), bg: '#FEE2E2', text: '#991B1B' },
                { label: t('gapLegendHigh'), bg: '#FEF3C7', text: '#92400E' },
                { label: t('gapLegendMedium'), bg: '#FEF9C3', text: '#713F12' },
                { label: t('gapLegendLow'), bg: '#DCFCE7', text: '#14532D' },
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded" style={{ background: l.bg, border: `1px solid ${l.text}30` }} />
                  <span style={{ fontSize: '0.65rem', color: '#6B7280' }}>{l.label}</span>
                </div>
              ))}
            </div>
            <div style={{ minWidth: '480px' }}>
              <div className="flex gap-1.5 mb-1.5" style={{ paddingLeft: isRTL ? 0 : '150px', paddingRight: isRTL ? '150px' : 0 }}>
                {deptLabels.map(dept => (
                  <div key={dept} className="flex-1 text-center" style={{ fontSize: '0.65rem', color: '#6B7280', fontWeight: 600 }}>{dept}</div>
                ))}
              </div>
              {skillGapData.map(row => (
                <div key={row.skill.en} className="flex items-center gap-1.5 mb-1.5">
                  {isRTL ? (
                    <>
                      {row.gaps.map((gap, di) => {
                        const gs = getGapStyle(gap);
                        return (
                          <div key={di} className="flex-1 rounded-lg flex items-center justify-center h-9 hover:scale-105 transition-transform cursor-default"
                            style={{ background: gs.bg, border: `1px solid ${gs.border}` }} title={`Gap: ${gap}%`}>
                            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: gs.text }}>{gap}%</span>
                          </div>
                        );
                      })}
                      <div className="text-left pl-2 flex-shrink-0" style={{ width: '150px', fontSize: '0.75rem', color: '#374151', fontWeight: 500 }}>{row.skill.ar}</div>
                    </>
                  ) : (
                    <>
                      <div className="text-right pr-2 flex-shrink-0 truncate" style={{ width: '150px', fontSize: '0.75rem', color: '#374151', fontWeight: 500 }}>{row.skill.en}</div>
                      {row.gaps.map((gap, di) => {
                        const gs = getGapStyle(gap);
                        return (
                          <div key={di} className="flex-1 rounded-lg flex items-center justify-center h-9 hover:scale-105 transition-transform cursor-default"
                            style={{ background: gs.bg, border: `1px solid ${gs.border}` }} title={`Gap: ${gap}%`}>
                            <span style={{ fontSize: '0.7rem', fontWeight: 700, color: gs.text }}>{gap}%</span>
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
          <div className="px-6 py-4 border-b border-gray-100">
            <h2 style={{ fontWeight: 600, fontSize: '1rem', color: '#0F2347' }}>{t('topSkillGaps')}</h2>
            <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>{t('supplyGapSubtitle')}</p>
          </div>
          <div className="p-5" style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDemandData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" vertical={false} />
                <XAxis dataKey={isRTL ? 'nameAr' : 'name'} tick={{ fontSize: 10, fill: '#6B7280' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(value) => <span style={{ fontSize: '0.75rem', color: '#374151' }}>{value}</span>} />
                <Bar dataKey="demand" name={t('marketDemand')} fill="#00B4D8" radius={[4, 4, 0, 0]} maxBarSize={28} opacity={0.85} />
                <Bar dataKey="supply" name={t('curriculumSupply')} fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={28} opacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="px-6 pb-5">
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#374151', marginBottom: '8px' }}>{t('criticalGapsAction')}</div>
            <div className="flex flex-wrap gap-2">
              {skillDemandData.filter(s => s.gap >= 30).map(s => (
                <div key={s.name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)' }}>
                  <AlertTriangle size={11} style={{ color: '#EF4444' }} />
                  <span style={{ fontSize: '0.75rem', color: '#374151', fontWeight: 500 }}>{isRTL ? s.nameAr : s.name}</span>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#EF4444' }}>-{s.gap}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
