"use client";
import { useState } from 'react';
import { GraduationCap, Building2, BookOpen, ArrowRight, BrainCircuit, Sparkles, ShieldCheck, TrendingUp, Users, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../i18n/LanguageContext';
import type { Screen } from '../types';

interface LandingScreenProps {
  onNavigate: (screen: Screen) => void;
}

export function LandingScreen({ onNavigate }: LandingScreenProps) {
  const { t, isRTL } = useLanguage();
  const [hoveredCard, setHoveredCard] = useState<Screen | null>(null);

  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  const roleCards = [
    {
      id: 'student' as Screen,
      icon: GraduationCap,
      title: t('iAmStudent'),
      subtitle: t('discoverPotential'),
      description: t('studentDesc'),
      stats: [
        { label: t('avgMatchImprovement'), value: '+34%' },
        { label: t('timeToInterview'), value: '< 3w' },
      ],
      features: [t('aiEmployability'), t('cvIntelligence'), t('personalizedMatches')],
      tag: t('mostPopular'),
      accentColor: '#1D4ED8',
      lightBg: 'rgba(29,78,216,0.06)',
      borderColor: 'rgba(29,78,216,0.15)',
    },
    {
      id: 'company' as Screen,
      icon: Building2,
      title: t('iAmCompany'),
      subtitle: t('findCandidates'),
      description: t('companyDesc'),
      stats: [
        { label: t('hiringEfficiency'), value: '+56%' },
        { label: t('costPerHire'), value: '-40%' },
      ],
      features: [t('aiCandidateRanking'), t('skillOverlapAnalysis'), t('predictivePerformance')],
      tag: t('enterprise'),
      accentColor: '#0891B2',
      lightBg: 'rgba(8,145,178,0.06)',
      borderColor: 'rgba(8,145,178,0.15)',
    },
    {
      id: 'university' as Screen,
      icon: BookOpen,
      title: t('iAmUniversity'),
      subtitle: t('alignEducation'),
      description: t('universityDesc'),
      stats: [
        { label: t('employmentGain'), value: '+28%' },
        { label: t('curriculumRelevance'), value: '94/100' },
      ],
      features: [t('curriculumGap'), t('employmentTracking'), t('industryPartnerships')],
      tag: t('academic'),
      accentColor: '#7C3AED',
      lightBg: 'rgba(124,58,237,0.06)',
      borderColor: 'rgba(124,58,237,0.15)',
    },
  ];

  const statsBar = [
    { value: '2.4M+', label: t('activeGraduates') },
    { value: '18K+', label: t('partnerCompanies') },
    { value: '340+', label: t('universities') },
    { value: '94%', label: t('placementSuccess') },
  ];

  const trustBadges = [
    { icon: ShieldCheck, label: t('gdprCompliant') },
    { icon: BrainCircuit, label: t('poweredBy') },
    { icon: TrendingUp, label: t('realTimeData') },
    { icon: Users, label: t('trustedBy') },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col" style={{ background: 'linear-gradient(160deg, #F8FAFF 0%, #EEF2FF 50%, #F0F9FF 100%)' }}>
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16 text-center">
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{ background: 'rgba(29,78,216,0.08)', border: '1px solid rgba(29,78,216,0.2)' }}>
          <Sparkles size={13} style={{ color: '#1D4ED8' }} />
          <span style={{ fontSize: '0.8125rem', color: '#1D4ED8', fontWeight: 600 }}>{t('heroBadge')}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
        </motion.div>

        {/* Headline */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="max-w-4xl mx-auto mb-6">
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.15, color: '#0A1F44', letterSpacing: '-0.03em' }}>
            {t('heroTitle1')}
            <span className="block" style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #7C3AED 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {t('heroTitle2')}
            </span>
          </h1>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mb-14 text-gray-500"
          style={{ fontSize: 'clamp(1rem, 2vw, 1.125rem)', lineHeight: 1.7 }}>
          {t('heroSubtitle')}
        </motion.p>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-8 mb-14">
          {statsBar.map(s => (
            <div key={s.label} className="text-center">
              <div style={{ fontWeight: 800, fontSize: '1.75rem', color: '#0A1F44', letterSpacing: '-0.04em', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '4px', fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Role Cards */}
        <div className="w-full max-w-5xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {roleCards.map((card, i) => {
              const Icon = card.icon;
              const isHovered = hoveredCard === card.id;
              return (
                <motion.button key={card.id}
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  onClick={() => onNavigate(card.id)}
                  onMouseEnter={() => setHoveredCard(card.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative text-left rtl:text-right p-6 rounded-2xl bg-white flex flex-col overflow-hidden"
                  style={{
                    border: `1px solid ${isHovered ? card.accentColor : '#E5E7EB'}`,
                    boxShadow: isHovered ? `0 20px 40px rgba(0,0,0,0.1), 0 0 0 1px ${card.accentColor}30` : '0 2px 12px rgba(0,0,0,0.05)',
                    transition: 'box-shadow 0.3s, border-color 0.3s',
                  }}
                >
                  {/* Tag */}
                  <div className="absolute top-4 px-2.5 py-1 rounded-full" style={{ [isRTL ? 'left' : 'right']: '16px', background: card.lightBg, color: card.accentColor, fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.05em' }}>
                    {card.tag}
                  </div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: card.lightBg, border: `1px solid ${card.borderColor}` }}>
                    <Icon size={22} style={{ color: card.accentColor }} />
                  </div>

                  <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0A1F44', marginBottom: '4px' }}>{card.title}</div>
                  <div style={{ fontSize: '0.8125rem', color: card.accentColor, fontWeight: 500, marginBottom: '12px' }}>{card.subtitle}</div>
                  <p style={{ fontSize: '0.8125rem', color: '#6B7280', lineHeight: 1.6, marginBottom: '16px' }}>{card.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {card.stats.map(s => (
                      <div key={s.label} className="p-2.5 rounded-lg" style={{ background: card.lightBg }}>
                        <div style={{ fontWeight: 700, fontSize: '1rem', color: card.accentColor }}>{s.value}</div>
                        <div style={{ fontSize: '0.65rem', color: '#6B7280', marginTop: '2px', lineHeight: 1.3 }}>{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="space-y-1.5 mb-5 flex-1">
                    {card.features.map(f => (
                      <div key={f} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: card.accentColor }} />
                        <span style={{ fontSize: '0.8rem', color: '#374151' }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="flex items-center gap-2 mt-auto" style={{ color: card.accentColor, fontWeight: 600, fontSize: '0.875rem' }}>
                    <span>{t('getStarted')}</span>
                    <motion.div animate={{ x: isHovered ? (isRTL ? -4 : 4) : 0 }} transition={{ duration: 0.2 }}>
                      <Arrow size={16} />
                    </motion.div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Trust Badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-14">
          {trustBadges.map(b => {
            const BIcon = b.icon;
            return (
              <div key={b.label} className="flex items-center gap-2 text-gray-400" style={{ fontSize: '0.8rem' }}>
                <BIcon size={14} />
                <span>{b.label}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
